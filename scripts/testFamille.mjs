/**
 * KONAN Famille (2026-12-31) : paiement, 4 places, code, renouvellement, départs, compte supprimé.
 * Exécution : node scripts/testFamille.mjs (faux SasPay et fausse base : aucun réseau, aucun argent).
 * La réserve d'IA commune est testée avec les vraies routes dans testAiLimits.mjs.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fakeDb } from './fakeFirestore.mjs';
import { adminDecide, checkSaspayForUser, getStatus, paymentConfig, serverPlan, startSaspayCheckout } from '../api/_subscriptionStore.js';
import { FAMILY_MONTH_LIMITS, FAMILY_JOINS_PER_MONTH, cleanFamilyCode, familyState, forgetFamilyMember, freeSeat, joinFamily, renewFamilyCode } from '../api/_family.js';
import { FAMILY_ON_SALE, FAMILY_PRICES, FAMILY_SEATS } from '../api/_subscriptionRules.js';
import { FAMILY_OPEN, FAMILY_PLAN } from '../src/lib/subscriptionPlans.ts';

const env = { KONAN_PAYMENTS: 'on', SASPAY_API_KEY: 'sk_test_faux', NODE_ENV: 'development', APP_URL: 'https://konan.example' };
const DAY = 86_400_000;
const T0 = Date.parse('2027-01-05T10:00:00Z');
const uuid = (n) => `${String(n).padStart(8, '0')}-aaaa-4bbb-8ccc-${String(n).padStart(12, '0')}`;
let checks = 0;
const eq = (name, a, b) => { assert.deepEqual(a, b, name); checks += 1; };
console.error = () => {};

/** Faux SasPay où toute page de paiement ouverte est payée. */
let next = 0;
const sessions = {};
const fetchImpl = async (url, init) => {
  const reply = (data) => ({ ok: true, status: 200, json: async () => ({ success: true, data }) });
  if (init.method === 'POST') { const id = uuid(next += 1); sessions[id] = JSON.parse(init.body); return reply({ id, checkout_url: `https://pay.example/${id}` }); }
  const [, kind, id] = url.match(/\/(checkout-sessions|payments)\/([^/]+)\//);
  const session = id.replace(/^9/, '0');
  return reply(kind === 'payments' ? { id, status: 'SUCCESS', requested_amount: sessions[session].amount, checkout_session: session } : { status: 'PAID', transaction_id: id.replace(/^0/, '9') });
};
const start = (db, uid, body, nowMs, familyOnSale = true) => startSaspayCheckout(db, uid, { period: 'mois', ...body }, { name: `${uid} Test`, email: `${uid}@example.com` }, { nowMs, env, fetchImpl, familyOnSale });
const buy = async (db, uid, nowMs, body = { tier: 'famille' }) => {
  const r = await start(db, uid, body, nowMs);
  if (!r.ok) return r.error;
  await checkSaspayForUser(db, uid, { nowMs, env, fetchImpl });
  return sessions[r.sessionId].description;
};
const join = async (db, uid, code, nowMs = T0) => (await joinFamily(db, uid, code, { name: `${uid} Test`, nowMs, env })).error || 'ok';
const state = (db, uid, nowMs = T0) => familyState(db, uid, { nowMs, env });
const names = async (db, uid, nowMs) => (await state(db, uid, nowMs))?.members.map((m) => m.name);
const tiers = async (db, nowMs, ...uids) => Promise.all(uids.map(async (u) => (await serverPlan(db, u, nowMs, env)).tier));
/** Une famille payée par Awa, avec les élèves donnés. */
const family = async (...uids) => {
  const db = fakeDb();
  await buy(db, 'Awa', T0);
  const { code } = await state(db, 'Awa');
  for (const u of uids) eq(`${u} entre`, await join(db, u, code), 'ok');
  return { db, code };
};

// 1. Prix, places, et réserve qui ne coûte jamais plus que le prix payé
{
  eq('même prix et mêmes places dans l’application et sur le serveur', [FAMILY_PLAN.monthly, FAMILY_PLAN.seats], [FAMILY_PRICES.mois, FAMILY_SEATS]);
  const page = readFileSync(new URL('../src/features/pro/PlansSheet.tsx', import.meta.url), 'utf8');
  const { sujet, photoCorrection, count, voice } = FAMILY_MONTH_LIMITS;
  eq('mêmes nombres sur la page des formules', [`${sujet} sujets corrigés, ${photoCorrection} devoirs en photo`, `${count} messages à KONE et ${voice} réponses`].filter((t) => !page.includes(t)), []);
  // Coût estimé d'une unité en F (2026-12-31, prix de Google au 2027-01-01) ; la voix comprend ses suites
  const cost = { sujet: 130, correction: 90, photoCorrection: 130, count: 8, voice: 13, voiceSuite: 0, feynman: 8 };
  const total = Object.entries(FAMILY_MONTH_LIMITS).reduce((s, [k, n]) => s + n * cost[k], 0);
  eq(`réserve entièrement utilisée : ${total} F`, total < FAMILY_PRICES.mois, true);
}

// 2. Pas en vente : personne ne peut la payer, même en forçant la demande
{
  const db = fakeDb();
  eq('fermée à la vente, dans l’application comme sur le serveur', [FAMILY_ON_SALE, FAMILY_OPEN, paymentConfig(env).offers.some((o) => o.tier === 'famille')], [false, false, false]);
  eq('demande forcée', (await start(db, 'Awa', { tier: 'famille' }, T0, FAMILY_ON_SALE)).error, 'TIER_NOT_SOLD');
  eq('pas de 6 mois', (await start(db, 'Awa', { tier: 'famille', period: 'semestre' }, T0)).error, 'BAD_PERIOD');
}

// 3. Un paiement, quatre élèves
{
  const db = fakeDb();
  eq('avant', [await state(db, 'Awa'), await tiers(db, T0, 'Awa')], [null, ['free']]);
  eq('page de paiement', await buy(db, 'Awa', T0), 'KONAN Famille · 1 mois');
  const s = await state(db, 'Awa');
  eq('la famille', [s.owner, s.seats, s.active, s.endsAt, s.members.length, cleanFamilyCode(s.code) === s.code], [true, 4, true, new Date(T0 + 30 * DAY).toISOString(), 1, true]);
  eq('mauvais code', [await join(db, 'Koffi', 'ZZZZZZ'), await join(db, 'Koffi', 'abc'), await join(db, 'Koffi', 'O0O0O0')], ['BAD_CODE', 'BAD_CODE', 'BAD_CODE']);
  eq('code tapé en minuscules, avec un tiret', await join(db, 'Koffi', `${s.code.slice(0, 3)}-${s.code.slice(3)}`.toLowerCase()), 'ok');
  eq('tapé deux fois : une seule place', [await join(db, 'Koffi', s.code), (await state(db, 'Awa')).members.length], ['ok', 2]);
  // 5 élèves au même instant pour 2 places
  const five = await Promise.all(['Binta', 'Yao', 'Lina', 'Marc', 'Noé'].map((u) => join(db, u, s.code)));
  eq('jamais plus de 4', [five.filter((r) => r === 'ok').length, five.filter((r) => r === 'FAMILY_FULL').length], [2, 3]);
  eq('tous Plus, les refusés non', await tiers(db, T0, 'Awa', 'Koffi', 'Binta', 'Yao', 'Lina'), ['plus', 'plus', 'plus', 'plus', 'free']);
  const seen = await state(db, 'Koffi');
  eq('un membre voit les prénoms, pas le code', [seen.owner, seen.code, seen.members.map((m) => m.name), JSON.stringify(seen).includes('uid')], [false, null, ['Awa', 'Koffi', 'Binta', 'Yao'], false]);
  const st = await getStatus(db, 'Koffi', T0, env);
  eq('son abonnement affiché', [st.tier, st.family, st.endsAt, st.history.length], ['plus', { active: true, owner: false }, s.endsAt, 0]);
  eq('il ne paie pas pour rien', [await buy(db, 'Koffi', T0, { tier: 'pro' }), await buy(db, 'Koffi', T0, { tier: 'plus' }), await buy(db, 'Koffi', T0)], ['FAMILY_ACTIVE', 'FAMILY_ACTIVE', 'IN_OTHER_FAMILY']);
}

// 4. Fin et renouvellement : tout le monde suit, dans les deux sens
{
  const { db } = await family('Koffi', 'Binta');
  eq('30 jours, pas un de plus', [await tiers(db, T0 + 30 * DAY - 1, 'Awa', 'Koffi'), await tiers(db, T0 + 30 * DAY, 'Awa', 'Koffi')], [['plus', 'plus'], ['free', 'free']]);
  await buy(db, 'Awa', T0 + 20 * DAY);
  eq('payé 10 jours avant la fin : 60 jours', [await tiers(db, T0 + 59 * DAY, 'Awa', 'Koffi', 'Binta'), await tiers(db, T0 + 61 * DAY, 'Awa', 'Koffi', 'Binta')], [['plus', 'plus', 'plus'], ['free', 'free', 'free']]);
  await buy(db, 'Awa', T0 + 90 * DAY);
  eq('payé un mois après la fin : revenus sans retaper le code', await tiers(db, T0 + 119 * DAY, 'Awa', 'Koffi', 'Binta'), ['plus', 'plus', 'plus']);
}

// 5. Partir, retirer, changer le code
{
  const { db, code } = await family('Koffi', 'Binta', 'Yao');
  const list = (await state(db, 'Awa')).members;
  eq('un membre ne retire personne', (await freeSeat(db, 'Koffi', list[2].id, { nowMs: T0, env })).error, 'OWNER_ONLY');
  eq('celui qui paie reste', (await freeSeat(db, 'Awa', '', { nowMs: T0, env })).error, 'OWNER_STAYS');
  await freeSeat(db, 'Koffi', '', { nowMs: T0, env });
  await freeSeat(db, 'Awa', list[2].id, { nowMs: T0, env });
  eq('deux départs', [await names(db, 'Awa'), await tiers(db, T0, 'Koffi', 'Binta', 'Yao'), await state(db, 'Koffi')], [['Awa', 'Yao'], ['free', 'free', 'plus'], null]);
  const fresh = (await renewFamilyCode(db, 'Awa', { nowMs: T0, env })).family.code;
  eq('ancien code mort', [fresh !== code, await join(db, 'Koffi', code), await join(db, 'Koffi', fresh)], [true, 'BAD_CODE', 'ok']);
  eq('un membre ne change pas le code', (await renewFamilyCode(db, 'Yao', { nowMs: T0, env })).error, 'OWNER_ONLY');
}

// 6. Les places ne tournent pas entre vingt élèves ; on ne devine pas un code
{
  const { db, code } = await family();
  const out = [];
  for (let i = 0; i < FAMILY_JOINS_PER_MONTH + 2; i += 1) {
    out.push(await join(db, `E${i}`, code));
    await freeSeat(db, `E${i}`, '', { nowMs: T0, env });
  }
  eq('6 arrivées par mois', [out.filter((r) => r === 'ok').length, out.at(-1)], [6, 'TOO_MANY_CHANGES']);
  await buy(db, 'Awa', T0 + 20 * DAY);
  eq('le mois suivant', await join(db, 'E9', code, T0 + 27 * DAY), 'ok');
  const tries = [];
  for (let i = 0; i < 12; i += 1) tries.push(await join(db, 'Curieux', 'ABCDEF'));
  eq('10 essais par jour', [tries.filter((r) => r === 'BAD_CODE').length, tries.at(-1)], [10, 'TOO_MANY_TRIES']);
  eq('le bon code, le lendemain', await join(db, 'Curieux', code, T0 + 28 * DAY), 'ok');
}

// 7. Changer de famille : seulement quand la première est finie, et elle ne reprend pas l'élève ensuite
{
  const { db } = await family('Koffi');
  const late = T0 + 31 * DAY;
  await buy(db, 'Marc', T0 + 25 * DAY);
  const { code } = await state(db, 'Marc', T0 + 25 * DAY);
  eq('famille en cours', await join(db, 'Koffi', code, T0 + 25 * DAY), 'ALREADY_IN_FAMILY');
  eq('famille finie', await join(db, 'Koffi', code, late), 'ok');
  await buy(db, 'Awa', late);
  eq('Awa paie de nouveau : Koffi reste chez Marc', [await names(db, 'Awa', late), await names(db, 'Marc', late)], [['Awa'], ['Marc', 'Koffi']]);
  // Celui qui payait rejoint une autre famille, puis paie de nouveau la sienne
  const db2 = (await family()).db;
  await buy(db2, 'Marc', T0 + 25 * DAY);
  eq('ancien payeur accueilli', await join(db2, 'Awa', (await state(db2, 'Marc', late)).code, late), 'ok');
  eq('il ne paie pas en double', await buy(db2, 'Awa', late), 'IN_OTHER_FAMILY');
  eq('plus tard, il repaie la sienne', [await buy(db2, 'Awa', T0 + 60 * DAY), await names(db2, 'Awa', T0 + 60 * DAY), (db2.data('zz_test_families/Marc')).members.length], ['KONAN Famille · 1 mois', ['Awa'], 1]);
}

// 8. Abonnement personnel et famille ensemble : rien ne s'efface
{
  const db = fakeDb();
  await buy(db, 'Koffi', T0, { tier: 'plus' });
  await buy(db, 'Awa', T0);
  eq('un abonné Plus peut entrer', await join(db, 'Koffi', (await state(db, 'Awa')).code), 'ok');
  eq('son Plus d’abord : il n’utilise pas la réserve', await serverPlan(db, 'Koffi', T0, env), { tier: 'plus', family: '' });
  await buy(db, 'Awa', T0 + 29 * DAY);
  eq('son Plus fini : la famille prend la suite', await serverPlan(db, 'Koffi', T0 + 40 * DAY, env), { tier: 'plus', family: 'Awa' });
  eq('la fiche garde sa formule', db.data('zz_test_subscriptions/Koffi').tier, 'plus');
  // Un cadeau Pro (paiement confirmé par l'administrateur) ne fait pas sortir de la famille
  await db.collection('zz_test_payments').doc('CADEAU.KOFFI.1').set({ id: 'CADEAU.KOFFI.1', uid: 'Koffi', tier: 'pro', period: 'mois', status: 'pending', declaredAt: new Date(T0 + 41 * DAY).toISOString() });
  eq('cadeau confirmé', (await adminDecide(db, 'CADEAU.KOFFI.1', 'confirm', { adminUid: 'admin' }, T0 + 41 * DAY, env)).ok, true);
  eq('toujours en famille', await serverPlan(db, 'Koffi', T0 + 42 * DAY, env), { tier: 'plus', family: 'Awa' });
}

// 9. Paiement refusé après coup : toute la famille est arrêtée, puis remise si un nouveau paiement est confirmé
{
  const { db } = await family('Koffi');
  const [payment] = [...db.store.keys()].filter((k) => k.startsWith('zz_test_payments/')).map((k) => k.split('/')[1]);
  await adminDecide(db, payment, 'reject', { reason: 'not_received', adminUid: 'admin' }, T0 + DAY, env);
  eq('refusé', [await tiers(db, T0 + DAY, 'Awa', 'Koffi'), (await state(db, 'Koffi', T0 + DAY)).active], [['free', 'free'], false]);
  await buy(db, 'Awa', T0 + 2 * DAY);
  eq('repayé', await tiers(db, T0 + 3 * DAY, 'Awa', 'Koffi'), ['plus', 'plus']);
}

// 10. Comptes supprimés
{
  const { db } = await family('Koffi', 'Binta');
  const forget = async (uid) => { await forgetFamilyMember(db, uid, env); await db.collection('zz_test_subscriptions').doc(uid).delete(); };
  await forget('Koffi');
  eq('un membre : sa place se libère', await names(db, 'Awa'), ['Awa', 'Binta']);
  await forget('Awa');
  eq('celui qui paie : les autres gardent les jours payés', [await tiers(db, T0 + DAY, 'Binta'), await names(db, 'Binta'), db.data('zz_test_families/Awa').code], [['plus'], ['Binta'], '']);
  await forget('Binta');
  eq('plus personne : plus rien', [...db.store.keys()].filter((k) => /famil/.test(k)), []);
}

console.log(`TOUT OK (${checks} vérifications)`);
