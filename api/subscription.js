/**
 * KONAN AI - Abonnements KONAN Pro payés par Wave ou Orange Money.
 * Endpoint : POST /api/subscription   (en-tête Authorization: Bearer <jeton Firebase>)
 *
 * Élève :
 *   { action: 'status' }                                         → réglages (prix, numéros) + son abonnement
 *   { action: 'declare', tier, period, provider, ref, payerPhone } → « J'ai payé » : activé tout de suite
 *   { action: 'saspay_start', period, gradeLevel, country }       → page de paiement SasPay (checkoutUrl)
 *   { action: 'saspay_check' }                                    → revérifie auprès de SasPay (Pro si SUCCESS)
 *   { action: 'family_state' }                                    → KONAN Famille : membres, code, réserve du mois
 *   { action: 'family_join', code } / 'family_leave'               → prendre ou rendre sa place
 *   { action: 'family_remove', memberId } / 'family_code_new'      → celui qui paie : libérer une place, changer le code
 *   { action: 'goal_get' } / { action: 'goal_set', goal }         → objectif KONAN Plus (12, 16, major)
 * Administrateur (compte Google avec l'autorisation « admin », connexion de moins de 12 h) :
 *   { action: 'admin_list' }                                     → paiements à vérifier + derniers traités
 *   { action: 'admin_confirm', paymentId }                       → l'argent est bien arrivé
 *   { action: 'admin_reject', paymentId, reason }                → rien reçu : Pro retiré tout de suite
 *   { action: 'admin_tier_set', tier: 'pro' | 'plus' }           → « Mode Pro » / « Mode Plus » du compte admin
 *
 * Interrupteur : rien n'est vendu tant que KONAN_PAYMENTS=on n'est pas défini sur le serveur.
 * Sur l'ordinateur, tout est écrit dans une zone de test séparée (collections « zz_test_… »).
 */
import { getDb, send, readBody, isAllowedOrigin } from './_examCommon.js';
import { loadLocalEnvIfPresent } from './_env.js';
import { isAdminPayload, verifyAdminIdToken, verifyFirebaseIdToken } from './_firebaseToken.js';
import {
  adminDecide, adminList, checkSaspayForUser, declarePayment, getStatus, paymentConfig, saspayPendingFor, startSaspayCheckout,
} from './_subscriptionStore.js';

/** Adresse de l'application pour le retour après paiement : APP_URL, sinon l'origine (déjà contrôlée) de la requête. */
function requestAppUrl(req) {
  const origin = String(req.headers.origin || '');
  if (/^https?:\/\/[^\s/]+$/.test(origin)) return origin;
  const host = String(req.headers['x-forwarded-host'] || req.headers.host || '');
  return /^[a-z0-9.-]+(:\d+)?$/i.test(host) ? `https://${host}` : '';
}

const ADMIN_ACTIONS = new Set(['admin_list', 'admin_confirm', 'admin_reject', 'admin_tier_set']);

/** Abonnement affiché au compte administrateur : la formule de son mode (Pro ou Plus), sans paiement ni date de fin. */
function adminStatus(base, tier) {
  return {
    ...(base || { graceUntil: null, trustBlocked: false, pending: null, lastRejected: null, history: [] }),
    tier, endsAt: null, provisional: false, grace: false, admin: true,
  };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return send(res, 405, { success: false, error: 'METHOD_NOT_ALLOWED' });
  }
  if (!isAllowedOrigin(req)) return send(res, 403, { success: false, error: 'FORBIDDEN_ORIGIN' });
  loadLocalEnvIfPresent();

  const authHeader = String(req.headers.authorization || '');
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  let body;
  try {
    body = (await readBody(req, 20_000)) || {};
  } catch (e) {
    return send(res, e?.code === 413 ? 413 : 400, { success: false, error: 'BAD_BODY' });
  }
  const action = String(body.action || '');

  try {
    // --- Administrateur : jeton Google + autorisation « admin » (jamais l'ancien mot de passe partagé)
    if (ADMIN_ACTIONS.has(action)) {
      const check = await verifyAdminIdToken(token);
      if (!check.ok) return send(res, check.status, { success: false, error: check.error, message: check.message });
      const db = await getDb();
      const config = paymentConfig();
      if (action === 'admin_tier_set') {
        // « Mode Pro » / « Mode Plus » des Paramètres : le compte administrateur essaie une formule sans payer
        const { saveAdminTier } = await import('./_adminMode.js');
        const tier = await saveAdminTier(db, check.payload.sub, body.tier);
        return send(res, 200, { success: true, tier });
      }
      if (action === 'admin_list') {
        return send(res, 200, { success: true, config: { enabled: config.enabled, testMode: config.testMode }, ...(await adminList(db)) });
      }
      const out = await adminDecide(db, body.paymentId, action === 'admin_confirm' ? 'confirm' : 'reject', {
        reason: String(body.reason || ''), adminUid: check.payload.sub,
      });
      return send(res, out.ok ? 200 : 409, { success: out.ok, ...out });
    }

    // --- Élève connecté
    let payload;
    try {
      payload = await verifyFirebaseIdToken(token);
    } catch (e) {
      return send(res, 401, { success: false, error: e?.message === 'TOKEN_EXPIRED' ? 'TOKEN_EXPIRED' : 'UNAUTHORIZED' });
    }
    const uid = payload.sub;
    const config = paymentConfig();
    const publicConfig = {
      enabled: config.enabled, testMode: config.testMode, receiverName: config.receiverName, receivers: config.receivers, offers: config.offers,
      saspay: config.saspay, saspaySandbox: config.saspaySandbox,
    };
    // État de l'abonnement + session SasPay encore ouverte ; vérifie d'abord auprès de SasPay les paiements en cours
    const statusWithSaspay = async (db) => {
      if (config.saspay) await checkSaspayForUser(db, uid);
      const status = await getStatus(db, uid);
      return config.saspay ? { ...status, saspayPending: await saspayPendingFor(db, uid) } : status;
    };

    if (action === 'status' || action === 'saspay_check') {
      // Compte administrateur : sans paiement, KONAN Pro par défaut ou KONAN Plus s'il a choisi « Mode Plus »
      // (choix du fondateur, 2026-11-24 : avant, il avait toujours les avantages de Plus, même affiché Pro)
      if (isAdminPayload(payload)) {
        const db = await getDb();
        const { readAdminTier } = await import('./_adminMode.js');
        const [tier, base] = await Promise.all([readAdminTier(db, uid), config.enabled ? statusWithSaspay(db) : null]);
        return send(res, 200, { success: true, config: publicConfig, status: adminStatus(base, tier) });
      }
      if (!config.enabled) return send(res, 200, { success: true, config: publicConfig, status: null });
      const db = await getDb();
      const status = await statusWithSaspay(db);
      return send(res, 200, { success: true, config: publicConfig, status });
    }
    // --- KONAN Plus : objectif de l'élève (12, 16 / mention, major) — le ton de KONE s'y adapte partout
    if (action === 'goal_get' || action === 'goal_set') {
      const db = await getDb();
      const admin = isAdminPayload(payload);
      const { hasPlusAccess, readStudyGoal, saveStudyGoal } = await import('./_studyGoal.js');
      if (action === 'goal_set') {
        const out = await saveStudyGoal(db, uid, body.goal, { admin });
        if (!out.ok) return send(res, out.error === 'PLUS_REQUIRED' ? 403 : 400, { success: false, error: out.error });
        return send(res, 200, { success: true, goal: out.goal, plus: true });
      }
      const [plus, saved] = await Promise.all([hasPlusAccess(db, uid, { admin }), readStudyGoal(db, uid)]);
      return send(res, 200, { success: true, plus, goal: plus ? saved.goal : '' });
    }
    // --- KONAN Famille : 4 places sous un seul abonnement (les règles sont dans _family.js)
    if (action.startsWith('family_')) {
      const db = await getDb();
      const f = await import('./_family.js');
      let out;
      if (action === 'family_state') out = { family: await f.familyState(db, uid) };
      else if (action === 'family_join') out = await f.joinFamily(db, uid, body.code, { name: payload.name });
      else if (action === 'family_leave') out = await f.freeSeat(db, uid);
      else if (action === 'family_remove') out = body.memberId ? await f.freeSeat(db, uid, String(body.memberId)) : { error: 'NOT_FOUND' };
      else if (action === 'family_code_new') out = await f.renewFamilyCode(db, uid);
      else return send(res, 400, { success: false, error: 'BAD_ACTION' });
      return send(res, out.error ? 409 : 200, { success: !out.error, ...out });
    }
    if (action === 'saspay_start') {
      const db = await getDb();
      const out = await startSaspayCheckout(db, uid, body, { name: payload.name, email: payload.email }, { appUrl: requestAppUrl(req) });
      if (!out.ok) return send(res, out.error === 'SASPAY_UNAVAILABLE' ? 502 : 409, { success: false, error: out.error });
      return send(res, 200, { success: true, checkoutUrl: out.checkoutUrl, sessionId: out.sessionId });
    }
    if (action === 'declare') {
      const db = await getDb();
      const out = await declarePayment(db, uid, body, { name: payload.name, email: payload.email });
      if (!out.ok) return send(res, 409, { success: false, error: out.error });
      return send(res, 200, { success: true, config: publicConfig, status: out.status });
    }
    return send(res, 400, { success: false, error: 'BAD_ACTION' });
  } catch (err) {
    console.error('[subscription]', err?.message || err);
    return send(res, 500, { success: false, error: 'SERVER_ERROR' });
  }
}
