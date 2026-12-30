/**
 * « La Positivité » — lien d'encouragement pour les parents (fondateur, étape 3, 2026-12-15).
 *
 * - L'élève crée un lien (jeton long et aléatoire) et choisit ce que ses parents voient : sa série (bougie),
 *   ses leçons de la semaine, et (option) un signal « journée chargée » quand son check-in dit Fatigué / Difficile.
 *   JAMAIS le texte d'un check-in, ni une note, ni une erreur : seulement des efforts positifs.
 * - Le parent ouvre le lien sans compte et envoie un encouragement en 1 clic (phrase écrite par KONAN,
 *   jamais de texte libre), au plus un toutes les 2 heures par lien.
 * - L'élève le reçoit dans la cloche (et en notification sur son téléphone s'il les a activées).
 * Un document par élève : parent_share/{uid}. Écrit par le serveur seulement.
 * Le préfixe « _ » empêche Vercel d'en faire une route (appelé par /api/league).
 */
import { randomBytes } from 'node:crypto';
import { leagueCol } from './_leagueRules.js';
import { firstNameOf } from './_nameRules.js';
import {
  PARENT_MAX_ENCOURAGEMENTS, PARENT_ROLES, PARENT_SEND_COOLDOWN_MS, isParentToken, parentMessage, senderLine,
} from './_parentRules.js';

const col = (db) => leagueCol(db, 'parent_share');
const DAY_MS = 24 * 60 * 60 * 1000;
const newToken = () => randomBytes(18).toString('base64url');
const newId = (nowMs) => `pe_${nowMs.toString(36)}${randomBytes(3).toString('hex')}`;
const ymd = (s) => (/^\d{4}-\d{2}-\d{2}$/.test(String(s || '')) ? String(s) : null);
const int = (v, max) => Math.max(0, Math.min(max, Math.floor(Number(v) || 0)));

function configOf(d) {
  return {
    shareToken: d.shareToken,
    isEnabled: d.isEnabled !== false,
    shareStreak: d.shareStreak !== false,
    shareLessonsCount: d.shareLessonsCount !== false,
    shareEnergyAlert: d.shareEnergyAlert === true,
  };
}

const inboxOf = (d) => (Array.isArray(d?.encouragements) ? d.encouragements : [])
  .map((e) => ({ id: e.id, senderRole: e.senderRole, generatedMessage: e.generatedMessage, createdAt: e.createdAt, isRead: Boolean(e.isRead), test: Boolean(e.test) }));

/** Réglages du lien + encouragements reçus + bilan e-mail du parent (adresse masquée). */
export async function parentState(db, uid) {
  const snap = await col(db).doc(uid).get();
  if (!snap.exists) return { config: null, encouragements: [], report: null };
  const d = snap.data();
  const { reportPublicState } = await import('./_parentReport.js');
  return { config: configOf(d), encouragements: inboxOf(d), report: reportPublicState(d) };
}

/** Crée le lien (s'il n'existe pas) et enregistre les interrupteurs. */
export async function saveParentConfig(db, uid, patch = {}, { name } = {}) {
  const ref = col(db).doc(uid);
  return db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const cur = snap.exists ? snap.data() : {};
    const next = {
      shareToken: isParentToken(cur.shareToken) ? cur.shareToken : newToken(),
      isEnabled: typeof patch.isEnabled === 'boolean' ? patch.isEnabled : cur.isEnabled !== false,
      shareStreak: typeof patch.shareStreak === 'boolean' ? patch.shareStreak : cur.shareStreak !== false,
      shareLessonsCount: typeof patch.shareLessonsCount === 'boolean' ? patch.shareLessonsCount : cur.shareLessonsCount !== false,
      shareEnergyAlert: typeof patch.shareEnergyAlert === 'boolean' ? patch.shareEnergyAlert : cur.shareEnergyAlert === true,
      firstName: firstNameOf(name || cur.firstName),
    };
    // Signal « journée chargée » coupé : on l'efface aussi
    if (!next.shareEnergyAlert) next.energy = null;
    tx.set(ref, { ...cur, ...next, updatedAt: new Date().toISOString() });
    return { config: configOf(next) };
  });
}

/** Nouveau lien : l'ancien ne marche plus (lien partagé par erreur). */
export async function resetParentToken(db, uid) {
  const ref = col(db).doc(uid);
  const snap = await ref.get();
  if (!snap.exists) return { error: 'NOT_FOUND' };
  const shareToken = newToken();
  await ref.update({ shareToken, lastSentAt: 0 });
  return { config: configOf({ ...snap.data(), shareToken }) };
}

/**
 * Efforts envoyés par l'appli (bougie, leçons du jour, jours travaillés sur 7). Le serveur garde les leçons
 * des 8 derniers jours pour le total de la semaine. `energyAlert` : check-in Fatigué / Difficile aujourd'hui.
 */
export async function syncParentStats(db, uid, body = {}, nowMs = Date.now()) {
  const ref = col(db).doc(uid);
  const snap = await ref.get();
  // Lien coupé : on garde quand même les efforts si un parent reçoit le bilan de la semaine par e-mail
  if (!snap.exists || (snap.get('isEnabled') === false && snap.get('report')?.status !== 'confirmed')) return { skipped: true };
  const day = ymd(body.day);
  if (!day) return { error: 'BAD_DAY' };
  const d = snap.data();
  const byDay = { ...(d.lessonsByDay || {}), [day]: Math.max(int(body.lessonsToday, 200), Number(d.lessonsByDay?.[day]) || 0) };
  const keep = Object.keys(byDay).sort().slice(-8);
  const lessonsByDay = Object.fromEntries(keep.map((k) => [k, byDay[k]]));
  // Matières travaillées sur 7 jours (clés courtes, pour le bilan de la semaine)
  const subjects7 = (Array.isArray(body.subjects7) ? body.subjects7 : [])
    .map((s) => String(s || '').replace(/[^\p{L}\p{N}_:' -]/gu, '').slice(0, 40)).filter(Boolean).slice(0, 12);
  const update = {
    stats: { day, streak: int(body.streak, 5000), litToday: Boolean(body.litToday), activeDays7: int(body.activeDays7, 7), subjects7, at: nowMs },
    lessonsByDay,
  };
  if (body.energyAlert === true && d.shareEnergyAlert === true) update.energy = { day, at: nowMs };
  await ref.update(update);
  return { ok: true };
}

/** L'élève a ouvert la cloche : tout est lu. */
export async function markParentRead(db, uid) {
  const ref = col(db).doc(uid);
  return db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    if (!snap.exists) return { ok: true };
    const list = (snap.get('encouragements') || []).map((e) => ({ ...e, isRead: true }));
    tx.update(ref, { encouragements: list });
    return { ok: true };
  });
}

async function pushEncouragement(db, uid, enc) {
  try {
    const { sendPushToUser } = await import('./_pushSend.js');
    await sendPushToUser(db, uid, { title: `💛 ${senderLine(enc.senderRole)}`, body: enc.generatedMessage, tag: 'parent_encouragement', url: '/' });
  } catch {
    // pas de notification sur le téléphone : l'encouragement reste dans la cloche
  }
}

function addEncouragement(list, enc) {
  return [enc, ...(Array.isArray(list) ? list : [])].slice(0, PARENT_MAX_ENCOURAGEMENTS);
}

/** Mode test (administrateur) : un encouragement simulé arrive tout de suite, sans attendre 2 heures. */
export async function testParentEncouragement(db, uid, nowMs = Date.now()) {
  const ref = col(db).doc(uid);
  const snap = await ref.get();
  if (!snap.exists) return { error: 'NOT_FOUND' };
  const enc = {
    id: newId(nowMs), senderRole: 'Maman', intent: 'soutenir', generatedMessage: parentMessage('soutenir', 0),
    createdAt: new Date(nowMs).toISOString(), isRead: false, test: true,
  };
  await ref.update({ encouragements: addEncouragement(snap.get('encouragements'), enc) });
  return { encouragement: { ...enc } };
}

async function byToken(db, token) {
  if (!isParentToken(token)) return null;
  const q = await col(db).where('shareToken', '==', token).limit(1).get();
  return q.empty ? null : q.docs[0];
}

/** Page du parent : prénom et efforts POSITIFS seulement, selon les interrupteurs de l'élève. */
export async function parentPublicView(db, token, nowMs = Date.now()) {
  const doc = await byToken(db, token);
  if (!doc) return { error: 'NOT_FOUND' };
  const d = doc.data();
  if (d.isEnabled === false) return { error: 'DISABLED' };
  const stats = d.stats || null;
  // Série encore valable : mise à jour il y a moins de 2 jours (sinon on ne montre rien plutôt qu'un chiffre faux)
  const fresh = stats && nowMs - (Number(stats.at) || 0) < 2 * DAY_MS;
  const out = { firstName: d.firstName || 'Votre enfant' };
  if (d.shareStreak !== false && fresh && stats.streak > 0) out.streak = { days: stats.streak, litToday: Boolean(stats.litToday) };
  if (d.shareLessonsCount !== false && stats) {
    const days = Object.keys(d.lessonsByDay || {}).sort().slice(-7);
    const lessons7d = days.reduce((s, k) => s + (Number(d.lessonsByDay[k]) || 0), 0);
    if (lessons7d > 0 || stats.activeDays7 > 0) out.engagement = { lessons7d, activeDays7: Number(stats.activeDays7) || 0 };
  }
  if (d.shareEnergyAlert === true && d.energy && nowMs - (Number(d.energy.at) || 0) < 20 * 60 * 60 * 1000) out.intenseDay = true;
  const nextAt = (Number(d.lastSentAt) || 0) + PARENT_SEND_COOLDOWN_MS;
  if (nextAt > nowMs) out.nextSendAt = nextAt;
  return out;
}

/** Le parent envoie un encouragement (phrase de KONAN), au plus un toutes les 2 heures par lien. */
export async function parentPublicSend(db, token, body = {}, nowMs = Date.now()) {
  const role = PARENT_ROLES.includes(body.role) ? body.role : null;
  const message = parentMessage(String(body.intent || ''), Number(body.variant) || 0);
  if (!role || !message) return { error: 'BAD_INPUT' };
  const doc = await byToken(db, token);
  if (!doc) return { error: 'NOT_FOUND' };
  const result = await db.runTransaction(async (tx) => {
    const snap = await tx.get(doc.ref);
    const d = snap.data();
    if (!d || d.isEnabled === false || d.shareToken !== token) return { error: 'DISABLED' };
    const nextAt = (Number(d.lastSentAt) || 0) + PARENT_SEND_COOLDOWN_MS;
    if (nextAt > nowMs) return { error: 'TOO_SOON', nextSendAt: nextAt };
    const enc = {
      id: newId(nowMs), senderRole: role, intent: String(body.intent), generatedMessage: message,
      createdAt: new Date(nowMs).toISOString(), isRead: false,
    };
    tx.update(doc.ref, { encouragements: addEncouragement(d.encouragements, enc), lastSentAt: nowMs });
    return { enc, firstName: d.firstName || 'Votre enfant' };
  });
  if (result.error) return result;
  await pushEncouragement(db, doc.id, result.enc);
  return { sent: true, firstName: result.firstName, message, nextSendAt: nowMs + PARENT_SEND_COOLDOWN_MS };
}
