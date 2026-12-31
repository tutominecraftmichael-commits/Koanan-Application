/**
 * KONAN AI - Abonnements : lecture et écriture dans Firestore (serveur uniquement).
 *
 * Collections (jamais lisibles ni modifiables par l'application : règle « tout refuser » de firestore.rules) :
 *  - <préfixe>payments/{numéro de transaction normalisé}  → un numéro ne peut exister qu'UNE fois
 *  - <préfixe>subscriptions/{uid}                          → formule réelle, calculée par le serveur
 * Sur l'ordinateur, le préfixe est toujours « zz_test_ » (zone de test) : voir paymentCollectionPrefix.
 */
import {
  FAMILY_ON_SALE, PAYMENT_STATUS, PERIOD_DAYS, PRICES, SELLABLE_TIERS,
  adminDecision, computeEntitlement, expectedAmount, familyOf, isTrustBlocked, paidPlan, paymentCollectionPrefix,
  launchGraceUntil, paymentsEnabled, publicStatus, serverTierFrom, validateDeclaration, validateSaspayStart,
} from './_subscriptionRules.js';
import { prepareFamily } from './_family.js';
import {
  SASPAY_CHECK_WINDOW_MS, SASPAY_FOLLOW_MS, SASPAY_MAX_SESSIONS_PER_DAY, createCheckoutSession, getCheckoutStatus,
  isSaspayId, judgeSaspay, nextSaspayCheck, saspayConfig, saspayPaymentId, verifyPayment,
} from './_saspay.js';

export const isProduction = (env = process.env) => Boolean(env.VERCEL) || env.NODE_ENV === 'production';

/** Paiement par numéro de transaction recopié : fermé (seul SasPay, vérifié automatiquement, active un abonnement). */
export const MANUAL_PAYMENTS_CLOSED = true;

export function payCol(db, name, env = process.env) {
  return db.collection(`${paymentCollectionPrefix(env, isProduction(env))}${name}`);
}

/** Réglages lus dans les variables du serveur (numéros de paiement, prix de test hors production). */
export function paymentConfig(env = process.env) {
  const production = isProduction(env);
  // Paiement « à la main » (numéro de transaction recopié) FERMÉ le 2026-11-30 (choix du fondateur, audit
  // sécurité) : un faux numéro donnait Pro/Plus jusqu'à la vérification. Seul SasPay (vérifié auprès de SasPay)
  // active un abonnement. Aucun numéro de réception n'est plus proposé, même si KONAN_WAVE_NUMBER reste sur Vercel.
  const receivers = {};
  const offers = SELLABLE_TIERS.flatMap((tier) => Object.keys(PERIOD_DAYS).map((period) => ({
    tier, period, days: PERIOD_DAYS[period], amount: expectedAmount(tier, period), normalAmount: PRICES[tier][period],
  })));
  if (FAMILY_ON_SALE) offers.push({ tier: 'famille', period: 'mois', days: PERIOD_DAYS.mois, amount: expectedAmount('famille', 'mois'), normalAmount: expectedAmount('famille', 'mois') });
  const saspay = saspayConfig(env, production);
  return {
    enabled: paymentsEnabled(env),
    production,
    testMode: !production,
    // SasPay configuré (clé API sur le serveur) : paiement automatique, l'élève ne recopie plus de numéro
    saspay: saspay.enabled,
    saspaySandbox: Boolean(saspay.enabled && saspay.sandbox),
    receiverName: String(env.KONAN_PAYMENT_NAME || '').replace(/[<>]/g, '').trim().slice(0, 60),
    receivers,
    offers,
  };
}

const docData = (snap) => ({ id: snap.id, ...snap.data() });

async function paymentsOf(db, uid, tx, env) {
  const q = payCol(db, 'payments', env).where('uid', '==', uid);
  const snap = tx ? await tx.get(q) : await q.get();
  return snap.docs.map(docData);
}

function subscriptionDoc(payments, nowMs, env = process.env) {
  const graceUntilMs = launchGraceUntil(env);
  const ent = graceUntilMs && nowMs < graceUntilMs
    ? computeEntitlement(payments, graceUntilMs, { startAfterMs: graceUntilMs })
    : computeEntitlement(payments, nowMs, { startAfterMs: graceUntilMs });
  return {
    tier: ent.tier,
    endsAt: ent.endsAt ? new Date(ent.endsAt).toISOString() : null,
    provisional: ent.provisional,
    trustBlocked: isTrustBlocked(payments),
    updatedAt: new Date(nowMs).toISOString(),
  };
}

/**
 * Fiche à écrire après un paiement (ou une décision de l'administrateur) : la formule personnelle recalculée, et la
 * place en famille. Toutes les lectures sont faites ici ; `write` écrit ensuite.
 */
async function prepareSubscription(db, tx, uid, { payments, tier, sub, name, nowMs, env }) {
  const doc = subscriptionDoc(payments, nowMs, env);
  const family = tier === 'famille' ? await prepareFamily(db, tx, uid, { payments, ownerSub: sub, name, nowMs, env }) : null;
  const famille = family ? family.famille : sub?.famille;
  if (famille) doc.famille = famille;
  return { doc, write() { family?.write(); tx.set(payCol(db, 'subscriptions', env).doc(uid), doc); } };
}

/** État de l'abonnement d'un élève (ce que voit l'élève). `family` : { active, owner } s'il a une place en Famille. */
export async function getStatus(db, uid, nowMs = Date.now(), env = process.env) {
  const status = publicStatus(await paymentsOf(db, uid, null, env), nowMs, { graceUntilMs: launchGraceUntil(env) });
  const snap = await payCol(db, 'subscriptions', env).doc(uid).get();
  const sub = snap.exists ? snap.data() : null;
  if (!sub?.famille?.id) return status;
  const family = { active: Boolean(familyOf(sub, nowMs)), owner: sub.famille.id === uid };
  if (!family.active || status.tier === 'plus') return { ...status, family };
  return { ...status, tier: 'plus', endsAt: sub.famille.endsAt, provisional: false, grace: false, family };
}

/**
 * Déclaration d'un paiement par l'élève. Tout se passe dans UNE transaction :
 * - le numéro de transaction est l'identifiant du document → « create » échoue s'il a déjà servi
 *   (même depuis un autre compte, même au même instant) ;
 * - la fiche d'abonnement de l'élève est lue puis réécrite → deux déclarations simultanées du même
 *   élève passent l'une après l'autre (la seconde voit la première « en attente » et est refusée).
 */
export async function declarePayment(db, uid, body, who = {}, nowMs = Date.now(), env = process.env) {
  const config = paymentConfig(env);
  if (!config.enabled) return { ok: false, error: 'PAYMENTS_DISABLED' };
  if (MANUAL_PAYMENTS_CLOSED) return { ok: false, error: 'MANUAL_PAYMENT_CLOSED' };
  if (!config.receivers[String(body?.provider || '')]) return { ok: false, error: 'BAD_PROVIDER' };
  const subRef = payCol(db, 'subscriptions', env).doc(uid);
  try {
    return await db.runTransaction(async (tx) => {
      const subSnap = await tx.get(subRef); // verrou : sérialise les déclarations d'un même élève
      const existing = await paymentsOf(db, uid, tx, env);
      const check = validateDeclaration(body, existing, { nowMs });
      if (!check.ok) return { ok: false, error: check.error };
      const { tier, period, provider, ref, payerPhone } = check.clean;
      const payRef = payCol(db, 'payments', env).doc(ref);
      if ((await tx.get(payRef)).exists) return { ok: false, error: 'REF_USED' };
      const payment = {
        id: ref,
        uid,
        tier,
        period,
        provider,
        ref,
        refRaw: String(body.ref).slice(0, 60),
        payerPhone,
        amount: expectedAmount(tier, period),
        receiverNumber: config.receivers[provider].number,
        status: PAYMENT_STATUS.pending,
        declaredAt: new Date(nowMs).toISOString(),
        studentName: String(who.name || '').slice(0, 80),
        studentEmail: String(who.email || '').slice(0, 120),
        testMode: config.testMode,
      };
      const all = [...existing, payment];
      const next = await prepareSubscription(db, tx, uid, { payments: all, tier, sub: subSnap.exists ? subSnap.data() : null, name: who.name, nowMs, env });
      tx.create(payRef, payment);
      next.write();
      return { ok: true, status: publicStatus(all, nowMs, { graceUntilMs: launchGraceUntil(env) }) };
    }, { maxAttempts: 5 });
  } catch (e) {
    // Deux comptes qui déclarent le même numéro au même instant : le second « create » échoue
    if (e?.code === 6 || /ALREADY_EXISTS|already exists/i.test(String(e?.message || ''))) return { ok: false, error: 'REF_USED' };
    throw e;
  }
}

// ---------------------------------------------------------------------------------------------
// SasPay : page de paiement hébergée. Collection <préfixe>saspay_sessions/{id de session SasPay}.
// ---------------------------------------------------------------------------------------------

const SASPAY_OPEN = 'PENDING';

async function saspaySessionsOf(db, uid, env) {
  const snap = await payCol(db, 'saspay_sessions', env).where('uid', '==', uid).get();
  return snap.docs.map(docData);
}

/** Session de paiement encore ouverte, montrée à l'élève (« continuer le paiement »). */
export function saspayPendingView(sessions, nowMs) {
  const open = (sessions || [])
    .filter((s) => s.status === SASPAY_OPEN && nowMs - Date.parse(s.createdAt) < SASPAY_CHECK_WINDOW_MS)
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))[0];
  if (!open) return null;
  const expired = Date.parse(open.expiresAt) <= nowMs;
  return { sessionId: open.id, period: open.period, amount: open.amount, createdAt: open.createdAt, checkoutUrl: expired ? null : open.checkoutUrl };
}

/**
 * L'élève choisit sa formule : on crée la page de paiement SasPay et on la retient dans la base.
 * Le prix vient des règles du serveur. Renvoie { ok, checkoutUrl, sessionId } ou { ok:false, error }.
 */
export async function startSaspayCheckout(db, uid, body, who = {}, { appUrl = '', nowMs = Date.now(), env = process.env, fetchImpl, familyOnSale = FAMILY_ON_SALE } = {}) {
  const config = paymentConfig(env);
  if (!config.enabled) return { ok: false, error: 'PAYMENTS_DISABLED' };
  const sp = saspayConfig(env, config.production);
  if (!sp.enabled) return { ok: false, error: 'SASPAY_NOT_CONFIGURED' };
  const email = String(who.email || '').trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: 'NO_EMAIL' };

  const [payments, sessions, subSnap] = await Promise.all([
    paymentsOf(db, uid, null, env), saspaySessionsOf(db, uid, env), payCol(db, 'subscriptions', env).doc(uid).get(),
  ]);
  const sessionsLast24h = sessions.filter((s) => nowMs - Date.parse(s.createdAt) < 24 * 3600 * 1000).length;
  const check = validateSaspayStart(body, payments, {
    nowMs, sessionsLast24h, maxPerDay: SASPAY_MAX_SESSIONS_PER_DAY, familyOnSale, uid, subscription: subSnap.exists ? subSnap.data() : null,
  });
  if (!check.ok) return { ok: false, error: check.error };
  const { tier, period, amount } = check.clean;

  const base = sp.appUrl || appUrl;
  const created = await createCheckoutSession(sp, {
    amount,
    // La page SasPay affiche la VRAIE formule (avant le 2026-12-01 : « KONAN Pro » même pour un achat de Plus)
    description: `KONAN ${{ pro: 'Pro', plus: 'Plus', famille: 'Famille' }[tier]} · ${period === 'mois' ? '1 mois' : '6 mois'}`,
    email,
    name: who.name,
    returnUrl: base ? `${base}/?paiement=saspay` : '',
    metadata: { app: 'konan', tier, period },
    nowMs,
  }, { fetchImpl });
  if (!created.ok) {
    console.error('[saspay] création de session refusée :', created.status, created.error);
    return { ok: false, error: created.status === 429 ? 'TOO_MANY' : 'SASPAY_UNAVAILABLE' };
  }
  const s = created.data || {};
  if (!isSaspayId(s.id) || !/^https:\/\//.test(String(s.checkout_url || ''))) {
    console.error('[saspay] réponse de création inattendue');
    return { ok: false, error: 'SASPAY_UNAVAILABLE' };
  }
  await payCol(db, 'saspay_sessions', env).doc(s.id).set({
    uid, tier, period, amount,
    status: SASPAY_OPEN,
    checkoutUrl: s.checkout_url,
    createdAt: new Date(nowMs).toISOString(),
    // Le cron vérifie aussi ce paiement, même si l'élève ne revient jamais dans l'appli
    nextCheckAt: nextSaspayCheck(nowMs, 'pending', nowMs),
    expiresAt: s.expires_at || new Date(nowMs + 3600_000).toISOString(),
    studentName: String(who.name || '').slice(0, 80),
    studentEmail: email.slice(0, 120),
    sandbox: sp.sandbox,
  });
  return { ok: true, checkoutUrl: s.checkout_url, sessionId: s.id };
}

/**
 * Vérifie auprès de SasPay une session de l'élève et, SEULEMENT si le paiement est « SUCCESS », active Pro.
 * Livraison unique : le paiement porte l'identifiant de la transaction SasPay (« create » échoue s'il existe déjà).
 */
async function settleSaspaySession(db, session, { nowMs, env, sp, fetchImpl, timeoutMs }) {
  const st = await getCheckoutStatus(sp, session.id, { fetchImpl, timeoutMs });
  if (!st.ok) return { outcome: 'pending', reason: st.error };
  let verify = null;
  if (String(st.data?.status || '').toUpperCase() === 'PAID' && isSaspayId(st.data?.transaction_id)) {
    const v = await verifyPayment(sp, st.data.transaction_id, { fetchImpl, timeoutMs });
    if (!v.ok) return { outcome: 'pending', reason: v.error };
    verify = v.data;
  }
  const decision = judgeSaspay({ session, status: st.data, verify });
  const sessionRef = payCol(db, 'saspay_sessions', env).doc(session.id);
  const at = new Date(nowMs).toISOString();

  if (decision.outcome === 'closed' || decision.outcome === 'failed') {
    await sessionRef.update({
      status: decision.outcome === 'closed' ? String(decision.reason || 'CLOSED') : 'FAILED', checkedAt: at, failReason: decision.reason || null,
      nextCheckAt: nextSaspayCheck(Date.parse(session.createdAt), decision.outcome, nowMs),
    });
    if (decision.outcome === 'failed') console.error('[saspay] paiement non livré :', session.id, decision.reason);
    return decision;
  }
  if (decision.outcome !== 'paid') return decision;

  const paymentId = saspayPaymentId(st.data.transaction_id);
  const payRef = payCol(db, 'payments', env).doc(paymentId);
  const subRef = payCol(db, 'subscriptions', env).doc(session.uid);
  await db.runTransaction(async (tx) => {
    const [sessSnap, paySnap, subSnap] = await Promise.all([tx.get(sessionRef), tx.get(payRef), tx.get(subRef)]);
    if (paySnap.exists) {
      // Déjà livré (deux vérifications au même moment) : on referme seulement la session
      if (sessSnap.exists && sessSnap.data().status !== 'PAID') tx.update(sessionRef, { status: 'PAID', paymentId, checkedAt: at, nextCheckAt: null });
      return;
    }
    const existing = await paymentsOf(db, session.uid, tx, env);
    const payment = {
      id: paymentId,
      uid: session.uid,
      tier: session.tier,
      period: session.period,
      provider: 'saspay',
      ref: String(verify?.reference || st.data.transaction_reference || st.data.transaction_id).slice(0, 60),
      amount: session.amount,
      status: PAYMENT_STATUS.confirmed,
      declaredAt: at,
      checkedAt: at,
      checkedBy: 'saspay',
      saspaySessionId: session.id,
      saspayTransactionId: st.data.transaction_id,
      network: String(verify?.network_code || '').slice(0, 30), // « wave_ci », « orange_ci »…
      netAmount: verify?.net_amount ?? null, // ce qui revient à KONAN
      debitedAmount: verify?.debited_amount ?? null, // ce que l'élève a payé (frais compris)
      fee: verify?.amounts?.fee ?? verify?.client_fee ?? null,
      studentName: session.studentName || '',
      studentEmail: session.studentEmail || '',
      testMode: !isProduction(env) || Boolean(session.sandbox),
    };
    const next = await prepareSubscription(db, tx, session.uid, {
      payments: [...existing, payment], tier: session.tier, sub: subSnap.exists ? subSnap.data() : null, name: session.studentName, nowMs, env,
    });
    tx.create(payRef, payment);
    tx.update(sessionRef, { status: 'PAID', paymentId, checkedAt: at, nextCheckAt: null });
    next.write();
  }, { maxAttempts: 5 });
  return { outcome: 'paid' };
}

/**
 * Vérifie les sessions SasPay encore ouvertes d'un élève (au plus 3, des 30 derniers jours).
 * Appelé à chaque lecture de l'abonnement : l'élève qui revient dans l'appli après avoir payé devient Pro.
 */
export async function checkSaspayForUser(db, uid, { nowMs = Date.now(), env = process.env, fetchImpl } = {}) {
  const sp = saspayConfig(env, isProduction(env));
  if (!sp.enabled) return [];
  const open = (await saspaySessionsOf(db, uid, env))
    .filter((s) => s.status === SASPAY_OPEN && nowMs - Date.parse(s.createdAt) < SASPAY_FOLLOW_MS)
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
    .slice(0, 3);
  const results = [];
  for (const s of open) {
    try {
      results.push({ sessionId: s.id, ...(await settleSaspaySession(db, s, { nowMs, env, sp, fetchImpl })) });
    } catch (e) {
      console.error('[saspay] vérification impossible :', s.id, e?.message || e);
      results.push({ sessionId: s.id, outcome: 'pending', reason: 'error' });
    }
  }
  return results;
}

/** Au plus 10 paiements par passage, 3 à la fois ; SasPay a 6 s pour répondre (le cron entier dure 60 s au plus). */
const FOLLOW_MAX = 10;
const FOLLOW_TIMEOUT_MS = 6000;

/**
 * Cron : conclut les paiements commencés dont l'élève n'a pas attendu la fin (2026-12-30). Avant, un élève qui payait
 * puis ne rouvrait pas KONAN dans les 48 h n'avait jamais son abonnement. Coûte une lecture quand il n'y a rien.
 * `sweep` : reprend aussi les sessions créées avant ce suivi (sans nextCheckAt).
 */
export async function followSaspay(db, { nowMs = Date.now(), env = process.env, fetchImpl, sweep = false, isLate = () => false } = {}) {
  const sp = saspayConfig(env, isProduction(env));
  if (!paymentsEnabled(env) || !sp.enabled) return null;
  const col = payCol(db, 'saspay_sessions', env);
  if (sweep) {
    const open = await col.where('status', '==', SASPAY_OPEN).limit(50).get();
    await Promise.all(open.docs.filter((d) => d.get('nextCheckAt') === undefined).map((d) => d.ref.update({ nextCheckAt: nowMs })));
  }
  const due = await col.where('nextCheckAt', '<=', nowMs).limit(FOLLOW_MAX).get();
  if (!due.docs.length) return null;
  const stats = { checked: 0, paid: 0 };
  const queue = [...due.docs];
  const worker = async () => {
    for (let d = queue.shift(); d && !isLate(); d = queue.shift()) {
      const session = docData(d);
      stats.checked += 1;
      try {
        const { outcome } = await settleSaspaySession(db, session, { nowMs, env, sp, fetchImpl, timeoutMs: FOLLOW_TIMEOUT_MS });
        if (outcome === 'paid') stats.paid += 1;
        if (outcome !== 'pending') continue; // déjà rangée par settleSaspaySession
        const nextCheckAt = nextSaspayCheck(Date.parse(session.createdAt), 'pending', nowMs);
        await d.ref.update({ nextCheckAt, ...(nextCheckAt ? {} : { status: 'ABANDONED' }) });
        if (!nextCheckAt) console.error('[saspay] paiement jamais conclu en 30 jours :', session.id);
      } catch (e) {
        console.error('[saspay] suivi impossible :', session.id, e?.message || e);
        await d.ref.update({ nextCheckAt: nowMs + 3600 * 1000 }).catch(() => {});
      }
    }
  };
  await Promise.all([worker(), worker(), worker()]);
  return stats;
}

/** Session ouverte de l'élève (pour l'écran d'abonnement). */
export async function saspayPendingFor(db, uid, nowMs = Date.now(), env = process.env) {
  return saspayPendingView(await saspaySessionsOf(db, uid, env), nowMs);
}

/** Liste pour l'administrateur : paiements à vérifier d'abord, puis les derniers traités. */
export async function adminList(db, env = process.env) {
  const col = payCol(db, 'payments', env);
  const [pendingSnap, recentSnap] = await Promise.all([
    col.where('status', '==', PAYMENT_STATUS.pending).get(),
    col.orderBy('declaredAt', 'desc').limit(60).get(),
  ]);
  const pending = pendingSnap.docs.map(docData).sort((a, b) => Date.parse(a.declaredAt) - Date.parse(b.declaredAt));
  const recent = recentSnap.docs.map(docData).filter((p) => p.status !== PAYMENT_STATUS.pending);
  return { pending, recent };
}

/** Décision de l'administrateur : « confirm » ou « reject » (avec une raison). */
export async function adminDecide(db, paymentId, action, { reason, adminUid } = {}, nowMs = Date.now(), env = process.env) {
  const id = String(paymentId || '');
  if (!/^[A-Z0-9.]{6,40}$/.test(id)) return { ok: false, error: 'NOT_FOUND' };
  const payRef = payCol(db, 'payments', env).doc(id);
  return db.runTransaction(async (tx) => {
    const snap = await tx.get(payRef);
    if (!snap.exists) return { ok: false, error: 'NOT_FOUND' };
    const payment = docData(snap);
    const subSnap = await tx.get(payCol(db, 'subscriptions', env).doc(payment.uid));
    const others = (await paymentsOf(db, payment.uid, tx, env)).filter((p) => p.id !== id);
    const decision = adminDecision(payment, action, { reason, nowMs, adminUid });
    if (!decision.ok) return decision;
    const all = [...others, { ...payment, ...decision.patch }];
    const next = await prepareSubscription(db, tx, payment.uid, {
      payments: all, tier: payment.tier, sub: subSnap.exists ? subSnap.data() : null, name: payment.studentName, nowMs, env,
    });
    tx.update(payRef, decision.patch);
    next.write();
    return { ok: true, payment: { ...payment, ...decision.patch }, subscription: next.doc };
  }, { maxAttempts: 5 });
}

/** Formule payée ET famille dont elle vient ('' si c'est son propre abonnement) : pour compter la réserve commune. */
export async function serverPlan(db, uid, nowMs = Date.now(), env = process.env) {
  const snap = await payCol(db, 'subscriptions', env).doc(uid).get();
  return paidPlan(snap.exists ? snap.data() : null, nowMs, launchGraceUntil(env));
}

/**
 * Formule réelle d'un élève pour les autres routes du serveur (ligue, devoirs).
 * Paiement activé : fiche d'abonnement écrite par le serveur, jamais la formule de l'application.
 */
export async function serverPlanTier(db, uid, userDoc, nowMs = Date.now(), env = process.env) {
  const enabled = paymentsEnabled(env);
  let subscriptionDoc = null;
  if (enabled) {
    const snap = await payCol(db, 'subscriptions', env).doc(uid).get();
    subscriptionDoc = snap.exists ? snap.data() : null;
  }
  return serverTierFrom({ paymentsEnabled: enabled, subscriptionDoc, userDoc, nowMs, graceUntilMs: launchGraceUntil(env) });
}
