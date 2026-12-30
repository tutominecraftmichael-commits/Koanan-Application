/**
 * KONAN AI - Envoi des notifications push (rappel, retard, séance manquée, rattrapage).
 * Endpoint : /api/cron-notifications, appelé CHAQUE MINUTE par cron-job.org.
 *
 * Comment ça marche :
 * 1. L'application de l'élève dépose à l'avance, dans la collection `push_queue`, une « enveloppe »
 *    par alerte prévue sur les 14 prochains jours (sans texte : juste la séance, l'heure et la situation).
 *    Si l'élève ne rouvre pas KONAN pendant 6 jours, chaque alerte traitée est reprogrammée la semaine
 *    suivante (jusqu'à 8 semaines) : les rappels continuent sans l'application.
 * 2. Ce travailleur lit UNIQUEMENT les enveloppes arrivées à échéance (sendAt <= maintenant).
 * 3. Pour chacune, il relit la fiche de l'élève (users/{uid}) : séance pas déjà faite, pas déplacée ?
 *    (Notifications pour TOUS les élèves : Gratuit, Pro et Plus.) Puis il construit le contexte de l'élève et demande à Gemini d'écrire le message
 *    (3 secondes maximum, sinon banque de messages locale), et l'envoie sur TOUS ses appareils.
 * 4. Chaque enveloppe est supprimée juste AVANT son envoi (jamais envoyée deux fois, même si un passage est coupé).
 *    Une enveloppe en retard de plus de 20 minutes est jetée sans envoi.
 *
 * Accès : secret CRON_SECRET, dans l'en-tête « X-Cron-Secret », « Authorization: Bearer … » ou « ?key=… ».
 * Outils (même secret) : ?diagnostic=1 (état de la configuration), ?test=<email>&situation=avant|retard|manquee|rattrapage|rappel
 * (envoie une vraie notification à cet élève), &dry=1 (écrit le message sans l'envoyer),
 * ?test=<email>&depasse=1 (exemple de « … vient de te dépasser ! » à cet élève),
 * ?test=<email>&entraide=reaction|commentaire (exemple de notification d'Entraide à cet élève, &dry=1 possible),
 * ?test=<email>&rendezvous=avant|relance (exemple de notification de rendez-vous à cet élève, &dry=1 possible).
 */

import { loadLocalEnvIfPresent, secretsMatch, providedSecret } from './_env.js';
import {
  ALERT_KINDS,
  buildStudentContext,
  DEFAULT_TIMEZONE,
  hourIn,
  isEtudiantUser,
  waveOfAlert,
  ymdIn,
} from './_konanVoice.js';
import { generateKonanMessage, mapWithLimit } from './_konanAI.js';
import { activeGoalOf, savedGoalOf } from './_studyGoal.js';
import { rolloverLeague } from './_leagueRollover.js';
import { leagueCol, candleOf, weekStartMs } from './_leagueRules.js';
import { firstNameOf, nextWeekPourDemain, tomorrowMessage, tomorrowPayload } from './_tomorrowAlert.js';
import { takeOnce, unchanged } from './_once.js';
import { nextWeekRendezvous, rendezvousMessage, rendezvousPayload, rendezvousTtl } from './_rendezvousAlert.js';

// Clé PUBLIQUE utilisée par l'application pour abonner les téléphones (src/services/webPushService.ts).
// Le serveur doit signer avec la clé privée qui lui correspond, sinon les services push refusent l'envoi.
const APP_VAPID_PUBLIC_KEY = 'BFMUUoknQ9de4CCl1wew4j3SGHtMDBRpk9DhE1vAH3OewLXF8m43FhO26yq1X5eeOZ97jNvbScN_41u10gxy4PY';
const STALE_MS = 20 * 60 * 1000;
const MAX_PER_RUN = 150;
/** Vercel coupe la route à 60 s : après 40 s, on ne commence plus rien, le passage suivant (1 min) continue. */
const RUN_BUDGET_MS = 40 * 1000;
/** Service d'envoi qui ne répond pas : abandonné après 8 s (sans limite, un seul appareil bloquait tout le passage). */
const PUSH_TIMEOUT_MS = 8000;
/** Rappel du jour (bougie + quête, « Pour demain ») : encore utile 1 h plus tard si le téléphone était hors connexion. */
const REMINDER_TTL_S = 60 * 60;
/**
 * Alertes de séance (avant, retard, manquée, rattrapage) : coupées le 2026-12-26 (KONAN V2 ne montre plus de séances
 * à heure fixe). Les anciennes enveloppes de séance encore dans la file sont écartées et jamais reprogrammées ;
 * l'appli à jour dépose les rappels « bougie + quête » à la place. Même interrupteur dans src/services/pushQueueService.ts.
 */
const SESSION_ALERTS = false;

let webpush, initializeApp, getApps, cert, getFirestore, FieldValue;
let modulesLoaded = false;

async function loadHeavyModules() {
  if (modulesLoaded) return;
  const [wp, appMod, fsMod] = await Promise.all([
    import('web-push'),
    import('firebase-admin/app'),
    import('firebase-admin/firestore'),
  ]);
  webpush = wp.default;
  ({ initializeApp, getApps, cert } = appMod);
  ({ getFirestore, FieldValue } = fsMod);
  modulesLoaded = true;
}

function getDb() {
  const serviceAccountKey = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
  if (!serviceAccountKey) return { error: 'MISSING_SERVICE_ACCOUNT_KEY' };
  let app = getApps()[0];
  if (!app) {
    try {
      const raw = serviceAccountKey.trim();
      const parsed = raw.startsWith('{') ? JSON.parse(raw) : JSON.parse(Buffer.from(raw, 'base64').toString('utf-8'));
      app = initializeApp({
        credential: cert(parsed),
        projectId: parsed.project_id || process.env.VITE_FIREBASE_PROJECT_ID || 'konanai-ed046',
      });
    } catch (e) {
      return { error: 'INVALID_SERVICE_ACCOUNT_KEY', details: String(e?.message || e).slice(0, 120) };
    }
  }
  return { db: getFirestore(app) };
}

function vapidPublicKey() {
  return String(process.env.VAPID_PUBLIC_KEY || process.env.VITE_VAPID_PUBLIC_KEY || '').trim();
}

function configureVapid() {
  const publicKey = vapidPublicKey();
  const privateKey = String(process.env.VAPID_PRIVATE_KEY || '').trim();
  const subject = String(process.env.VAPID_SUBJECT || 'mailto:contact@konan-ai.com').trim();
  if (!publicKey || !privateKey) return 'VAPID_NOT_CONFIGURED';
  try {
    webpush.setVapidDetails(subject, publicKey, privateKey);
    return null;
  } catch {
    return 'VAPID_INVALID';
  }
}

function queryParams(req) {
  try {
    const url = new URL(req.url, 'http://localhost');
    return url.searchParams;
  } catch {
    return new URLSearchParams();
  }
}

// ---------------------------------------------------------------------------
// Élève et appareils
// ---------------------------------------------------------------------------
function planTierOf(userData, deviceData) {
  const raw = userData
    ? (userData.planTier || userData.userAccount?.planTier || userData.tier)
    : deviceData?.planTier;
  const tier = String(raw || 'free').toLowerCase().trim();
  return tier === 'pro' || tier === 'plus' ? tier : 'free';
}

/** Tous les abonnements push de l'élève (un par appareil), sans doublon. */
function subscriptionsOf(deviceData) {
  const out = [];
  const seen = new Set();
  const add = (key, sub) => {
    if (!sub?.endpoint || !sub?.keys?.p256dh || !sub?.keys?.auth || seen.has(sub.endpoint)) return;
    seen.add(sub.endpoint);
    out.push({ key, subscription: { endpoint: sub.endpoint, keys: sub.keys } });
  };
  const map = deviceData?.subscriptions;
  if (map && typeof map === 'object') {
    for (const [key, entry] of Object.entries(map)) add(key, entry?.subscription);
  }
  add('__legacy__', deviceData?.subscription);
  return out;
}

/** `goals: false` : objectifs non lus (messages qui ne parlent pas de l'objectif) ; ou la liste des élèves à regarder. */
async function loadUsers(db, userIds, { goals: wantGoals = true } = {}) {
  const ids = [...new Set(userIds)].filter(Boolean);
  if (!ids.length) return new Map();
  const userRefs = ids.map((id) => db.collection('users').doc(id));
  const deviceRefs = ids.map((id) => db.collection('push_queue').doc(`device_${id}`));
  const goalIds = !wantGoals ? [] : wantGoals === true ? ids : ids.filter((id) => wantGoals.has(id));
  const [userSnaps, deviceSnaps, goalSnaps] = await Promise.all([
    db.getAll(...userRefs),
    db.getAll(...deviceRefs),
    // objectifs illisibles : notifications au ton habituel
    goalIds.length ? db.getAll(...goalIds.map((id) => db.collection('study_goals').doc(id))).catch(() => []) : [],
  ]);
  // Objectif KONAN Plus (12, 16, major) : seulement si l'élève a encore Plus (abonnement relu pour eux seuls)
  const goalOf = new Map(await Promise.all(goalIds.map(async (id, i) => {
    const snap = goalSnaps[i];
    return [id, await activeGoalOf(db, id, savedGoalOf(snap?.exists ? snap.data() : null))];
  })));
  const map = new Map();
  ids.forEach((id, i) => {
    map.set(id, {
      user: userSnaps[i].exists ? userSnaps[i].data() : null,
      device: deviceSnaps[i].exists ? deviceSnaps[i].data() : null,
      goal: goalOf.get(id) || '',
    });
  });
  return map;
}

/**
 * Relit la séance dans la fiche de l'élève : l'alerte est-elle encore juste ?
 * @returns {{ ok: true, alert: object } | { ok: false, reason: string }}
 */
function checkEnvelope(env, userData) {
  if (!env?.kind || !ALERT_KINDS[env.kind] || !env.sessionId || !env.date) {
    return { ok: false, reason: 'ancienne enveloppe' };
  }
  // Enveloppes d'avant la v3 : déposées sans nettoyage des anciens plannings, elles pouvaient
  // annoncer une matière ou une heure qui n'existe plus. L'application les remplace dès son ouverture.
  if (Number(env.v) !== 3) return { ok: false, reason: 'ancienne enveloppe (v2)' };
  if (!SESSION_ALERTS && env.kind !== 'rappel') return { ok: false, reason: 'alerte de séance (coupée en V2)' };

  // L'enveloppe vient du planning de l'appareil que l'élève utilise (le serveur efface toutes les
  // autres) : c'est elle qui fait foi pour la matière et l'heure. La fiche cloud peut être en retard
  // sur ce planning ; on ne s'en sert que pour savoir si la séance est déjà faite.
  if (env.kind !== 'rappel' && userData?.cycleCompletedDate === env.date) return { ok: false, reason: 'programme du jour terminé' };
  // Étudiant (LMD, BTS) : seulement le rappel « bougie + quête », jamais une alerte de séance (programme du jour).
  // Les anciennes enveloppes de séance d'un étudiant sont écartées ; l'appli à jour dépose le rappel du jour.
  const etudiant = Boolean(env.etudiant) || isEtudiantUser(userData);
  if (etudiant && env.kind !== 'rappel') return { ok: false, reason: 'étudiant : bougie et quête seulement' };
  if (etudiant) return { ok: true, alert: { ...env, etudiant: true, devoir: undefined } };
  const sessions = Array.isArray(userData?.studySessions) ? userData.studySessions : [];
  const s = sessions.find((x) => x && x.id === env.sessionId);
  // « Faite » ne vaut que pour SON jour : la même séance de la semaine suivante doit encore être rappelée
  const sameDay = !s?.date || s.date === env.date;
  if (s?.completed && sameDay && s.subjectId === env.subjectId) return { ok: false, reason: 'séance déjà faite' };
  return { ok: true, alert: env };
}

const DAY_MS = 24 * 60 * 60 * 1000;
/** Au-delà de 6 jours sans planning envoyé par l'application, le serveur prolonge lui-même les alertes. */
const AUTONOMY_AFTER_MS = 6 * DAY_MS;
/** Nombre maximal de semaines prolongées sans que l'élève rouvre KONAN. */
const MAX_AUTO_WEEKS = 8;

function addDaysYmd(ymd, days) {
  const [y, m, d] = String(ymd).split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1, d) + days * DAY_MS);
  return `${t.getUTCFullYear()}-${String(t.getUTCMonth() + 1).padStart(2, '0')}-${String(t.getUTCDate()).padStart(2, '0')}`;
}

/**
 * Même alerte, une semaine plus tard (même jour de la semaine, même heure) : les notifications continuent
 * même si l'élève n'ouvre plus l'application. Dès qu'il la rouvre, son planning remplace ces alertes.
 * Null si l'application a envoyé un planning récent, ou après MAX_AUTO_WEEKS semaines.
 */
export function nextWeekEnvelope(id, env, deviceData, nowMs) {
  if (Number(env?.v) !== 3 || !ALERT_KINDS[env.kind] || !/^\d{4}-\d{2}-\d{2}$/.test(String(env.date || ''))) return null;
  if (!SESSION_ALERTS && env.kind !== 'rappel') return null;
  const lastPlanAt = Number(deviceData?.lastPlanAt) || 0;
  if (nowMs - lastPlanAt < AUTONOMY_AFTER_MS) return null;
  const gen = Number(env.gen) || 0;
  if (gen >= MAX_AUTO_WEEKS) return null;
  const suffix = `_${env.date.replace(/-/g, '')}_${env.kind}`;
  if (!String(id).endsWith(suffix)) return null;
  const date = addDaysYmd(env.date, 7);
  // Le devoir annoncé ne vaut que pour SA semaine : la copie de la semaine suivante est un rappel simple
  const { devoir: _devoir, pourDemain, rendezvous, ...rest } = env;
  // Rendez-vous : le rappel d'avant seulement, sans relance ni devoir
  const nextRdv = rendezvous ? nextWeekRendezvous(rendezvous) : null;
  if (rendezvous && !nextRdv) return null;
  // « Pour demain » : mêmes cours la semaine suivante, mais sans les devoirs (passés)
  const nextPour = pourDemain ? nextWeekPourDemain(pourDemain) : null;
  return {
    id: `${String(id).slice(0, -suffix.length)}_${date.replace(/-/g, '')}_${env.kind}`,
    data: { ...rest, ...(nextPour ? { pourDemain: nextPour } : {}), ...(nextRdv ? { rendezvous: nextRdv } : {}), date, sendAt: Number(env.sendAt) + 7 * DAY_MS, gen: gen + 1 },
  };
}

/**
 * Lecture seule, pour vérifier ce que le serveur enverra à un élève : matières de sa fiche cloud et
 * alertes en attente. Aucune notification n'est envoyée.
 */
async function inspectUser(db, email, now) {
  const userSnap = await db.collection('users').where('email', '==', email).limit(1).get();
  if (userSnap.empty) return { success: false, diagnostic: 'USER_NOT_FOUND' };
  const userId = userSnap.docs[0].id;
  const user = userSnap.docs[0].data() || {};
  const subjects = Array.isArray(user.subjects) ? user.subjects : [];
  const nameOf = (id) => subjects.find((x) => x?.id === id)?.name || '?';
  const days = ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'];
  const queue = await db.collection('push_queue').where('userId', '==', userId).get();
  const envelopes = queue.docs
    .filter((d) => d.id.startsWith(`${userId}_`))
    .map((d) => d.data())
    .sort((a, b) => Number(a.sendAt) - Number(b.sendAt))
    .map((e) => ({
      v: e.v || 2,
      kind: e.kind,
      date: e.date,
      seance: e.startTime,
      matiere: e.subjectName,
      envoi: new Date(Number(e.sendAt)).toISOString().slice(0, 16).replace('T', ' ') + ' UTC',
      echue: Number(e.sendAt) <= now.getTime(),
    }));
  const deviceSnap = await db.collection('push_queue').doc(`device_${userId}`).get();
  const deviceMap = deviceSnap.exists ? deviceSnap.get('subscriptions') || {} : {};
  const appareils = Object.values(deviceMap).map((d) => ({
    appareil: String(d?.device || '').replace(/^Mozilla\/5\.0 \(([^)]*)\).*/, '$1').slice(0, 60),
    inscritLe: d?.updatedAt || null,
  }));
  return {
    success: true,
    inspect: true,
    appareils,
    cloud: {
      lastSyncedAt: user.lastSyncedAt || null,
      matieres: subjects.map((x) => x?.name).filter(Boolean),
      seances: (Array.isArray(user.studySessions) ? user.studySessions : [])
        .map((x) => `${days[x?.dayOfWeek] || '?'} ${x?.startTime}-${x?.endTime} ${nameOf(x?.subjectId)}${x?.completed ? ' (faite)' : ''}`),
    },
    alertesEnAttente: envelopes.length,
    alertes: envelopes.slice(0, 60),
  };
}

/**
 * État réel de la bougie et des quêtes du jour (lu depuis `league_players/{uid}`) pour décider
 * si un rappel doit partir et de quoi il doit parler :
 * - En semaine : 2 quêtes attendues ; le week-end : 3 quêtes attendues.
 * - Si bougie allumée ET toutes les quêtes du jour terminées → on ne dérange plus l'élève.
 * - Si bougie allumée MAIS quêtes restantes → relance ciblée sur la/les quête(s) restante(s).
 * - Si bougie éteinte → relance bougie + quête(s) (et alerte série si série >= 2).
 */
export function dailyReminderProgress(playerData, nowMs, alert = {}, tz = DEFAULT_TIMEZONE) {
  const today = new Date(nowMs).toISOString().slice(0, 10);
  const candle = candleOf(playerData || {}, nowMs);
  const chests = playerData?.questDay === today && playerData?.questChests && typeof playerData.questChests === 'object'
    ? playerData.questChests
    : {};
  const quetesFaites = Object.keys(chests).length;
  const utcDow = (new Date(nowMs).getUTCDay() + 6) % 7; // 0 = lundi, 5-6 = samedi/dimanche
  const quetesAttendues = utcDow >= 5 ? 3 : 2;
  const quetesRestantes = Math.max(0, quetesAttendues - quetesFaites);
  const vague = waveOfAlert(alert, hourIn(new Date(nowMs), tz));
  const shouldSend = !candle.litToday || quetesRestantes > 0;
  return {
    shouldSend,
    progression: {
      bougieAllumee: candle.litToday,
      serieBougie: candle.streak,
      quetesFaites,
      quetesAttendues,
      quetesRestantes,
      vague,
    },
  };
}

/** Derniers messages reçus par l'élève (titres et textes), mémorisés sur sa fiche « appareils ». */
function recentOf(deviceData) {
  return Array.isArray(deviceData?.recentMessages) ? deviceData.recentMessages.map(String).slice(0, 24) : [];
}

async function writeMessage(alert, userData, deviceData, now, recent = recentOf(deviceData), goal = '') {
  const tz = deviceData?.timezone || DEFAULT_TIMEZONE;
  const ctx = buildStudentContext(userData || {}, alert, now, tz);
  if (goal) ctx.objectif = goal; // KONAN Plus : ton selon l'objectif de l'élève
  const message = await generateKonanMessage(ctx, {
    apiKey: String(process.env.GEMINI_API_KEY || '').trim(),
    seed: `${alert.sessionId}|${alert.date}|${alert.kind}`,
    recent,
  });
  return { ctx, message };
}

/** Mémorise les messages envoyés (les 24 derniers = 12 notifs titre+texte) pour ne jamais se répéter. */
async function rememberMessages(db, userId, previous, sentMessages) {
  if (!sentMessages.length) return;
  const recentMessages = [...sentMessages.flatMap((m) => [m.body, m.title]), ...previous].slice(0, 24);
  try {
    await db.collection('push_queue').doc(`device_${userId}`).set({ recentMessages }, { merge: true });
  } catch {
    // non bloquant
  }
}

function pushPayload(message, alert) {
  return JSON.stringify({
    title: message.title,
    body: message.body,
    icon: '/icons/konan-notif-192.png',
    badge: '/icons/konan-badge-96.png',
    tag: `konan-${alert.sessionId}-${alert.kind}`,
    data: {
      url: '/',
      sessionId: alert.sessionId,
      kind: alert.kind,
      alertKey: `${alert.sessionId}_${alert.date}_${alert.kind}`,
      source: message.source,
    },
  });
}

/**
 * Envoie sur tous les appareils ; renvoie le nombre de réussites et les abonnements morts.
 * `ttl` (secondes) : combien de temps le service push garde la notification si le téléphone est hors
 * connexion (données coupées, téléphone éteint). 15 min pour une alerte de séance (après, elle serait fausse) ;
 * plus long pour un rappel du jour (1 h) ou une notification d'Entraide (6 h).
 */
async function sendToDevices(subs, payload, { ttl = 900 } = {}) {
  let delivered = 0;
  const dead = [];
  const errors = [];
  await Promise.all(subs.map(async ({ key, subscription }) => {
    try {
      await webpush.sendNotification(subscription, payload, { TTL: ttl, urgency: 'high', timeout: PUSH_TIMEOUT_MS });
      delivered += 1;
    } catch (err) {
      const code = err?.statusCode;
      if (code === 404 || code === 410) dead.push(key);
      errors.push(code ? `HTTP ${code}${code === 403 ? ' (clés VAPID différentes)' : ''}` : String(err?.message || err).slice(0, 80));
    }
  }));
  return { delivered, dead, errors };
}

/**
 * Prend une enveloppe : la supprime (et dépose, s'il y a lieu, celle de la semaine suivante) dans la même écriture.
 * Faux si un autre passage l'a déjà prise, ou si l'appli vient de la changer ou de l'annuler : on n'envoie rien.
 */
async function takeEnvelope(db, e, next) {
  const batch = db.batch();
  batch.delete(e.ref, ...unchanged(e.snap));
  if (next) batch.set(db.collection('push_queue').doc(next.id), next.data);
  return takeOnce(() => batch.commit());
}

async function removeDeadSubscriptions(db, userId, deadKeys) {
  if (!deadKeys.length) return;
  const update = {};
  for (const key of deadKeys) {
    if (key === '__legacy__') update.subscription = null;
    else update[`subscriptions.${key}`] = FieldValue.delete();
  }
  try {
    await db.collection('push_queue').doc(`device_${userId}`).update(update);
  } catch {
    // appareil déjà supprimé : rien à faire
  }
}

/**
 * Rappels du devoir de 2 h (2026-11-17) : à 30 min et à 5 min de la fin, puis « Temps écoulé ».
 * Seul le dernier rappel dû est envoyé (jamais trois d'un coup si le cron a eu du retard) ; un rappel en
 * retard de plus de 10 min n'est plus envoyé. Chrono : collection exam_timers (voir _examCommon.js).
 */
export const EXAM_REMINDERS = [
  { key: 'm30', beforeEndMs: 30 * 60000, title: 'Devoir : plus que 30 minutes', body: 'Relis tes réponses et garde du temps pour la dernière question.' },
  { key: 'm5', beforeEndMs: 5 * 60000, title: 'Devoir : plus que 5 minutes', body: 'Termine ta phrase et prépare-toi à rendre ta copie.' },
  { key: 'fin', beforeEndMs: 0, title: 'Temps écoulé : pose ton stylo', body: 'Ouvre KONAN et photographie ta copie (tu as 15 minutes pour l’envoyer).' },
];

/** Rappel à envoyer maintenant pour un chrono, ou null. */
export function dueExamReminder(timer, nowMs) {
  const sent = new Set(Array.isArray(timer?.sent) ? timer.sent : []);
  const endsAt = Number(timer?.endsAt) || 0;
  if (!endsAt || timer?.firstSubmitAt) return null; // copie déjà rendue : plus de rappel
  const passed = EXAM_REMINDERS.filter((r) => nowMs >= endsAt - r.beforeEndMs);
  const last = passed[passed.length - 1];
  if (!last || sent.has(last.key) || nowMs - (endsAt - last.beforeEndMs) >= 10 * 60000) return null;
  // Tous les rappels déjà passés sont marqués « faits » : seul le plus récent est envoyé
  return { reminder: last, markSent: passed.map((r) => r.key) };
}

async function examReminders(db, nowMs) {
  const snap = await db.collection('exam_timers')
    .where('endsAt', '>', nowMs - 11 * 60000)
    .where('endsAt', '<', nowMs + 31 * 60000)
    .limit(200)
    .get();
  const due = snap.docs.map((d) => ({ snap: d, ref: d.ref, data: d.data(), plan: dueExamReminder(d.data(), nowMs) })).filter((x) => x.plan);
  if (!due.length) return { sent: 0 };
  const people = await loadUsers(db, due.map((x) => x.data.uid), { goals: false });
  let sent = 0;
  await Promise.all(due.map(async ({ snap: seen, ref, data, plan }) => {
    const subs = subscriptionsOf(people.get(data.uid)?.device);
    // Marqué « envoyé » d'abord : un passage du cron qui se croise avec celui-ci n'envoie pas en double
    if (!(await takeOnce(() => ref.update({ sent: [...new Set([...(data.sent || []), ...plan.markSent])] }, ...unchanged(seen))))) return;
    if (!subs.length) return;
    const payload = JSON.stringify({
      title: plan.reminder.title,
      body: plan.reminder.body,
      icon: '/icons/konan-notif-192.png',
      badge: '/icons/konan-badge-96.png',
      tag: `konan-exam-${data.sessionId}`,
      requireInteraction: plan.reminder.key === 'fin',
      data: { url: '/', sessionId: data.sessionId, kind: `exam_${plan.reminder.key}` },
    });
    const result = await sendToDevices(subs, payload);
    await removeDeadSubscriptions(db, data.uid, result.dead);
    sent += result.delivered > 0 ? 1 : 0;
  }));
  return { sent, due: due.length };
}

/**
 * Événement Fêtes : « Tes vies sont rechargées » (fondateur 2026-12-22). Le serveur de l'événement range
 * l'heure des vies pleines dans holiday_event_2026/{uid}.heartsFullAt. Une seule par jour et par élève ;
 * entre 22 h et 7 h (heure de son téléphone), elle attend 7 h. En retard de plus de 30 min : abandonnée.
 */
const HEARTS_STALE_MS = 30 * 60000;
export function holidayHeartsPlan(doc, tz, nowMs) {
  const fullAt = Number(doc?.heartsFullAt) || 0;
  if (!fullAt || fullAt > nowMs) return { action: 'wait' };
  if (nowMs - fullAt > HEARTS_STALE_MS) return { action: 'drop' };
  const today = ymdIn(new Date(nowMs), tz);
  if (doc?.heartsNotifiedDay === today) return { action: 'drop' };
  const hour = hourIn(new Date(nowMs), tz);
  if (hour >= 22 || hour < 7) {
    // Nuit : reportée à 7 h (heure du téléphone), à la minute près
    const minute = new Date(nowMs).getUTCMinutes(); // fuseaux à l'heure pleine (Afrique de l'Ouest, Europe)
    const hoursLeft = (7 - hour + 24) % 24;
    return { action: 'defer', at: nowMs + hoursLeft * 3600000 - minute * 60000 };
  }
  return { action: 'send', day: today };
}

async function holidayHeartReminders(db, nowMs) {
  const { isEventDay, serverDay } = await import('./_holidayRules.js');
  if (!isEventDay(serverDay(nowMs))) return { sent: 0 };
  const snap = await db.collection('holiday_event_2026')
    .where('heartsFullAt', '<=', nowMs)
    .limit(200)
    .get();
  const docs = snap.docs.filter((d) => !d.id.includes('__')); // jamais l'état simulé de l'admin
  if (!docs.length) return { sent: 0 };
  const people = await loadUsers(db, docs.map((d) => d.id), { goals: false });
  let sent = 0;
  await Promise.all(docs.map(async (d) => {
    const person = people.get(d.id) || {};
    const plan = holidayHeartsPlan(d.data(), person.device?.timezone || DEFAULT_TIMEZONE, nowMs);
    if (plan.action === 'wait') return;
    if (plan.action === 'defer') { await d.ref.update({ heartsFullAt: plan.at }); return; }
    // Marqué d'abord : un passage du cron qui se croise avec celui-ci n'envoie pas en double
    const mark = plan.action === 'send' ? { heartsFullAt: null, heartsNotifiedDay: plan.day } : { heartsFullAt: null };
    if (!(await takeOnce(() => d.ref.update(mark, ...unchanged(d)))) || plan.action !== 'send') return;
    const subs = subscriptionsOf(person.device);
    if (!subs.length) return;
    const payload = JSON.stringify({
      title: 'Tes vies sont rechargées !',
      body: '5 vies sur 5 : reviens finir tes quêtes des Fêtes et allumer ta lanterne du jour.',
      icon: '/icons/konan-notif-192.png',
      badge: '/icons/konan-badge-96.png',
      tag: 'konan-fetes-vies',
      data: { url: '/', kind: 'holiday_hearts' },
    });
    const result = await sendToDevices(subs, payload);
    await removeDeadSubscriptions(db, d.id, result.dead);
    sent += result.delivered > 0 ? 1 : 0;
  }));
  return { sent, due: docs.length };
}

/**
 * Événement Fêtes : vœux à TOUS les élèves inscrits aux notifications, le 25/12 et le 01/01
 * (fondateur 2026-12-22). Une seule fois par compte, à partir de 9 h (heure d'Abidjan), par paquets
 * de GREETING_BATCH à chaque passage du cron. Un marque-page (holiday_event_2026/__voeux) garde où on
 * en est : pris dans une transaction, deux passages qui se croisent n'envoient jamais deux fois.
 * Un téléphone réglé sur un fuseau où il fait nuit (avant 8 h, après 21 h) est sauté.
 */
const GREETING_BATCH = 150;
const GREETING_START_HOUR = 9; // heure d'Abidjan (UTC)
const GREETING_END_HOUR = 21;
export const HOLIDAY_GREETINGS = {
  '2026-12-25': {
    title: 'Joyeux Noël de la part de KONAN !',
    body: 'Ta quête de Noël t’attend dans l’Événement : 10 bonnes réponses = 150 Pièces KONAN. Aujourd’hui seulement !',
  },
  '2027-01-01': {
    title: 'Bonne année 2027 !',
    body: 'KONAN te souhaite une belle année. Quête du Nouvel An : 10 bonnes réponses = 150 Pièces KONAN, aujourd’hui seulement.',
  },
};

/** Vœux à envoyer maintenant (jour de fête et bonne heure), ou null. */
export function holidayGreetingNow(nowMs) {
  const day = ymdIn(new Date(nowMs), DEFAULT_TIMEZONE);
  const g = HOLIDAY_GREETINGS[day];
  if (!g) return null;
  const hour = hourIn(new Date(nowMs), DEFAULT_TIMEZONE);
  if (hour < GREETING_START_HOUR || hour >= GREETING_END_HOUR) return null;
  return { day, ...g };
}

/** Le téléphone de l'élève est-il à une heure raisonnable (8 h – 21 h) ? */
export function greetingHourOk(tz, nowMs) {
  const h = hourIn(new Date(nowMs), tz || DEFAULT_TIMEZONE);
  return h >= 8 && h < 21;
}

function greetingPayload(g) {
  return JSON.stringify({
    title: g.title,
    body: g.body,
    icon: '/icons/konan-notif-192.png',
    badge: '/icons/konan-badge-96.png',
    tag: 'konan-fetes-voeux',
    data: { url: '/', kind: 'holiday_greeting' },
  });
}

async function holidayGreetings(db, nowMs) {
  const g = holidayGreetingNow(nowMs);
  if (!g) return null;
  const cursorRef = db.collection('holiday_event_2026').doc('__voeux');
  // Prend le paquet suivant et avance le marque-page AVANT d'envoyer (jamais deux fois le même compte)
  const docs = await db.runTransaction(async (tx) => {
    const cur = await tx.get(cursorRef);
    const c = cur.exists && cur.data()?.day === g.day ? cur.data() : { day: g.day, lastId: '', done: false, sent: 0 };
    if (c.done) return null;
    let q = db.collection('push_queue').where('type', '==', 'device_sub').orderBy('__name__').limit(GREETING_BATCH);
    if (c.lastId) q = q.startAfter(c.lastId);
    const snap = await tx.get(q);
    tx.set(cursorRef, {
      day: g.day,
      lastId: snap.docs.length ? snap.docs[snap.docs.length - 1].id : c.lastId,
      done: snap.docs.length < GREETING_BATCH,
      sent: Number(c.sent) || 0,
      updatedAt: nowMs,
    });
    return snap.docs;
  });
  if (!docs) return null;
  const payload = greetingPayload(g);
  let sent = 0;
  await mapWithLimit(docs, 10, async (d) => {
    const device = d.data();
    const userId = d.id.replace(/^device_/, '');
    if (!userId || userId.includes('__')) return;
    if (!greetingHourOk(device?.timezone, nowMs)) return;
    const subs = subscriptionsOf(device);
    if (!subs.length) return;
    const result = await sendToDevices(subs, payload);
    await removeDeadSubscriptions(db, userId, result.dead);
    if (result.delivered > 0) sent += 1;
  });
  if (sent) await cursorRef.update({ sent: FieldValue.increment(sent) }).catch(() => {});
  return { day: g.day, batch: docs.length, sent };
}

/** Est-ce le tour d'une tâche qui passe toutes les `minutes` minutes ? (le cron, lui, passe chaque minute) */
export const cronTurn = (nowMs, minutes) => Math.floor(nowMs / 60000) % minutes === 0;

/** Fonctions internes exposées pour les tests à blanc (aucun accès réseau). */
export const __test = { checkEnvelope, subscriptionsOf, planTierOf, nextWeekEnvelope, dueExamReminder, dailyReminderProgress, holidayHeartsPlan, holidayGreetingNow, greetingHourOk, holidayGreetings };

// ---------------------------------------------------------------------------
// Route
// ---------------------------------------------------------------------------
export default async function handler(req, res) {
  if (typeof res.status !== 'function') {
    res.status = (code) => { res.statusCode = code; return res; };
    res.json = (data) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(data)); return res; };
  }
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'GET' && req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ success: false, error: 'METHOD_NOT_ALLOWED' });
  }

  loadLocalEnvIfPresent();
  const params = queryParams(req);
  const expectedSecret = String(process.env.CRON_SECRET || '').trim();
  if (!expectedSecret) return res.status(503).json({ success: false, error: 'CRON_NOT_CONFIGURED' });
  const given = providedSecret(req, 'x-cron-secret') || String(params.get('key') || '').trim();
  if (!secretsMatch(given, expectedSecret)) return res.status(401).json({ success: false, error: 'UNAUTHORIZED' });

  try {
    await loadHeavyModules();
  } catch (loadErr) {
    return res.status(500).json({ success: false, error: 'MODULE_LOAD_FAILED', detail: String(loadErr?.message || loadErr).slice(0, 200), node: process.version });
  }

  const now = new Date();
  const nowMs = now.getTime();

  // ----- Diagnostic de la configuration -----
  if (params.get('diagnostic')) {
    const fb = getDb();
    let dueCount = null;
    let devices = null;
    let firestoreError = fb.error || null;
    if (fb.db) {
      try {
        dueCount = (await fb.db.collection('push_queue').where('sendAt', '<=', nowMs).limit(500).get()).size;
        // Appareils inscrits (sans aucune donnée personnelle) : combien, et la dernière inscription
        const docs = (await fb.db.collection('push_queue').where('type', '==', 'device_sub').get()).docs;
        let withDevice = 0;
        let lastRegistration = '';
        for (const d of docs) {
          const subs = subscriptionsOf(d.data());
          if (subs.length) withDevice += 1;
          for (const entry of Object.values(d.get('subscriptions') || {})) {
            if (entry?.updatedAt && entry.updatedAt > lastRegistration) lastRegistration = entry.updatedAt;
          }
        }
        devices = { comptes: docs.length, comptesAvecAppareil: withDevice, derniereInscription: lastRegistration || null };
      } catch (e) { firestoreError = String(e?.message || e).slice(0, 120); }
    }
    return res.status(200).json({
      success: true,
      serverTime: now.toISOString(),
      abidjanTime: `${ymdIn(now)} ${String(now.getUTCHours()).padStart(2, '0')}:${String(now.getUTCMinutes()).padStart(2, '0')}`,
      vapidConfigured: configureVapid() === null,
      vapidPublicKeyMatchesApp: vapidPublicKey() === APP_VAPID_PUBLIC_KEY,
      geminiKeyPresent: Boolean(String(process.env.GEMINI_API_KEY || '').trim()),
      firestore: firestoreError ? `ERREUR : ${firestoreError}` : 'OK',
      envelopesDueNow: dueCount,
      devices,
    });
  }

  const vapidError = configureVapid();
  if (vapidError) return res.status(503).json({ success: false, error: vapidError });

  const fb = getDb();
  if (fb.error) return res.status(200).json({ success: false, diagnostic: fb.error, details: fb.details });
  const { db } = fb;

  try {
    // ----- Inspection en lecture seule d'un élève -----
    const inspectEmail = String(params.get('inspect') || '').toLowerCase().trim();
    if (inspectEmail) return res.status(200).json(await inspectUser(db, inspectEmail, now));

    // ----- Mode test : vraie notification à un élève (ou message seul avec &dry=1) -----
    const testEmail = String(params.get('test') || '').toLowerCase().trim();
    if (testEmail && params.get('voeux')) {
      // Vœux des Fêtes à CE seul élève (essai avant le jour J) : &voeux=noel ou &voeux=nouvel_an
      const g = HOLIDAY_GREETINGS[params.get('voeux') === 'nouvel_an' ? '2027-01-01' : '2026-12-25'];
      const userSnap = await db.collection('users').where('email', '==', testEmail).limit(1).get();
      if (userSnap.empty) return res.status(200).json({ success: false, testMode: true, diagnostic: 'USER_NOT_FOUND' });
      const userId = userSnap.docs[0].id;
      const { device } = (await loadUsers(db, [userId])).get(userId);
      const subs = subscriptionsOf(device);
      if (!subs.length) return res.status(200).json({ success: false, testMode: true, diagnostic: 'NO_DEVICE', message: g });
      const sent = await sendToDevices(subs, greetingPayload(g));
      await removeDeadSubscriptions(db, userId, sent.dead);
      return res.status(200).json({ success: sent.delivered > 0, testMode: true, message: g, devices: subs.length, delivered: sent.delivered, errors: sent.errors });
    }
    if (testEmail && params.get('depasse')) {
      // « … vient de te dépasser ! » à CE seul élève (message d'exemple, aucune donnée de ligue modifiée)
      const { overtakeMessage, overtakePayload } = await import('./_leagueOvertake.js');
      const userSnap = await db.collection('users').where('email', '==', testEmail).limit(1).get();
      if (userSnap.empty) return res.status(200).json({ success: false, testMode: true, diagnostic: 'USER_NOT_FOUND' });
      const userId = userSnap.docs[0].id;
      const { device } = (await loadUsers(db, [userId])).get(userId);
      const msg = overtakeMessage({ me: { weekXp: 120 }, ahead: [{ displayName: 'Aïcha', weekXp: 127 }], rank: 6, division: 2, seed: Math.floor(nowMs / 60000) });
      const subs = subscriptionsOf(device);
      if (!subs.length) return res.status(200).json({ success: false, testMode: true, diagnostic: 'NO_DEVICE', message: msg });
      const sent = await sendToDevices(subs, overtakePayload(msg));
      await removeDeadSubscriptions(db, userId, sent.dead);
      return res.status(200).json({ success: sent.delivered > 0, testMode: true, message: msg, devices: subs.length, delivered: sent.delivered, errors: sent.errors });
    }
    if (testEmail && params.get('entraide')) {
      // Exemple de notification d'Entraide à CE seul élève (aucun post modifié) : &entraide=reaction|commentaire
      const { communityMessage, communityPayload, COMMUNITY_TTL_S } = await import('./_communityAlerts.js');
      const userSnap = await db.collection('users').where('email', '==', testEmail).limit(1).get();
      if (userSnap.empty) return res.status(200).json({ success: false, testMode: true, diagnostic: 'USER_NOT_FOUND' });
      const userId = userSnap.docs[0].id;
      const { device } = (await loadUsers(db, [userId])).get(userId);
      const sample = params.get('entraide') === 'commentaire'
        ? { exemple: { type: 'checkin', newReactions: 2, newReplies: 1, newAnswers: 0, lastReaction: 'support', totalReactions: 5, lastReply: { name: 'Aïcha', text: 'Courage, demain ça ira mieux ! On est ensemble.' }, at: nowMs } }
        : { exemple: { type: 'checkin', newReactions: 3, newReplies: 0, newAnswers: 0, lastReaction: 'celebrate', totalReactions: 5, at: nowMs } };
      const msg = communityMessage(sample);
      const subs = subscriptionsOf(device);
      if (params.get('dry')) return res.status(200).json({ success: true, testMode: true, dry: true, message: msg, devices: subs.length });
      if (!subs.length) return res.status(200).json({ success: false, testMode: true, diagnostic: 'NO_DEVICE', message: msg });
      const sent = await sendToDevices(subs, communityPayload(msg), { ttl: COMMUNITY_TTL_S });
      await removeDeadSubscriptions(db, userId, sent.dead);
      return res.status(200).json({ success: sent.delivered > 0, testMode: true, message: msg, devices: subs.length, delivered: sent.delivered, errors: sent.errors });
    }
    if (testEmail && params.get('pourdemain')) {
      // « Pour demain » à CE seul élève : sa prochaine notification déposée par l'appli, envoyée tout de suite
      // (&dry=1 : texte seulement). L'enveloppe reste dans la file : elle partira aussi à son heure.
      const userSnap = await db.collection('users').where('email', '==', testEmail).limit(1).get();
      if (userSnap.empty) return res.status(200).json({ success: false, testMode: true, diagnostic: 'USER_NOT_FOUND' });
      const userId = userSnap.docs[0].id;
      const { user, device } = (await loadUsers(db, [userId])).get(userId);
      const queue = await db.collection('push_queue').where('userId', '==', userId).get();
      const next = queue.docs.map((d) => d.data()).filter((e) => e?.pourDemain).sort((a, b) => Number(a.sendAt) - Number(b.sendAt))[0];
      if (!next) return res.status(200).json({ success: false, testMode: true, diagnostic: 'NO_POUR_DEMAIN', instruction: "Ouvre KONAN avec le compte administrateur : l'appli dépose les notifications « Pour demain »." });
      const message = tomorrowMessage(next.pourDemain, { prenom: firstNameOf(user), seed: `${next.date}|${userId}`, recent: recentOf(device) });
      const payload = tomorrowPayload(message, next);
      const subs = subscriptionsOf(device);
      const prevue = new Date(Number(next.sendAt)).toISOString().slice(0, 16).replace('T', ' ') + ' UTC';
      if (params.get('dry')) return res.status(200).json({ success: true, testMode: true, dry: true, prevue, message, url: JSON.parse(payload).data.url, devices: subs.length });
      if (!subs.length) return res.status(200).json({ success: false, testMode: true, diagnostic: 'NO_DEVICE', message });
      const sent = await sendToDevices(subs, payload);
      await removeDeadSubscriptions(db, userId, sent.dead);
      return res.status(200).json({ success: sent.delivered > 0, testMode: true, prevue, message, devices: subs.length, delivered: sent.delivered, errors: sent.errors });
    }
    if (testEmail && params.get('rendezvous')) {
      // Exemple de notification de rendez-vous à CE seul élève : &rendezvous=avant|relance (&devoir=1 : avec un devoir)
      const userSnap = await db.collection('users').where('email', '==', testEmail).limit(1).get();
      if (userSnap.empty) return res.status(200).json({ success: false, testMode: true, diagnostic: 'USER_NOT_FOUND' });
      const userId = userSnap.docs[0].id;
      const { user, device } = (await loadUsers(db, [userId])).get(userId);
      const sample = {
        moment: params.get('rendezvous') === 'relance' ? 'relance' : 'avant',
        heure: '18:30',
        ...(params.get('devoir') ? { devoir: { matiere: 'SVT', type: 'interro', dansJours: 2 } } : {}),
      };
      const message = rendezvousMessage(sample, { prenom: firstNameOf(user), seed: String(Math.floor(nowMs / 60000)), recent: recentOf(device) });
      const subs = subscriptionsOf(device);
      if (params.get('dry')) return res.status(200).json({ success: true, testMode: true, dry: true, message, devices: subs.length });
      if (!subs.length) return res.status(200).json({ success: false, testMode: true, diagnostic: 'NO_DEVICE', message });
      const sent = await sendToDevices(subs, rendezvousPayload(message, { sessionId: 'rendez-vous', date: ymdIn(now), kind: 'rappel' }));
      await removeDeadSubscriptions(db, userId, sent.dead);
      return res.status(200).json({ success: sent.delivered > 0, testMode: true, message, devices: subs.length, delivered: sent.delivered, errors: sent.errors });
    }
    if (testEmail) {
      const kind = ALERT_KINDS[params.get('situation')] ? params.get('situation') : 'avant';
      const userSnap = await db.collection('users').where('email', '==', testEmail).limit(1).get();
      if (userSnap.empty) return res.status(200).json({ success: false, testMode: true, diagnostic: 'USER_NOT_FOUND' });
      const userId = userSnap.docs[0].id;
      const { user, device } = (await loadUsers(db, [userId])).get(userId);
      const sessions = Array.isArray(user?.studySessions) ? user.studySessions : [];
      const s = sessions[0];
      const subject = (user?.subjects || []).find((x) => x.id === s?.subjectId);
      const alert = {
        kind, situation: ALERT_KINDS[kind].situation, sessionId: s?.id || 'test', date: ymdIn(now),
        subjectId: s?.subjectId || '', subjectName: subject?.name || s?.title || 'Mathématiques',
        startTime: s?.startTime || '18:00', durationMinutes: s?.durationMinutes || 30,
        rattrapageA: kind === 'manquee' || kind === 'retard' || kind === 'rattrapage' ? '20:00' : null,
        isRattrapage: kind === 'rattrapage',
      };
      const { ctx, message } = await writeMessage(alert, user, device, now);
      const subs = subscriptionsOf(device);
      if (params.get('dry')) return res.status(200).json({ success: true, testMode: true, dry: true, message, context: ctx, devices: subs.length });
      if (!subs.length) return res.status(200).json({ success: false, testMode: true, diagnostic: 'NO_DEVICE', message, instruction: "L'élève doit ouvrir l'application Pro sur son téléphone et accepter les notifications." });
      const sent = await sendToDevices(subs, pushPayload(message, alert));
      await removeDeadSubscriptions(db, userId, sent.dead);
      return res.status(200).json({ success: sent.delivered > 0, testMode: true, message, devices: subs.length, delivered: sent.delivered, errors: sent.errors });
    }

    // ----- Traitement normal de la file -----
    const snap = await db.collection('push_queue').where('sendAt', '<=', nowMs).limit(MAX_PER_RUN).get();
    const envelopes = snap.docs
      .map((d) => ({ id: d.id, ref: d.ref, data: d.data(), snap: d }))
      .filter((e) => e.data?.type !== 'device_sub' && !e.id.startsWith('device_'));

    // « Pour demain » et les rendez-vous ont leur propre texte : l'objectif n'est pas lu pour eux
    const withGoal = new Set(envelopes.filter((e) => !e.data.pourDemain && !e.data.rendezvous).map((e) => e.data.userId));
    const people = await loadUsers(db, envelopes.map((e) => e.data.userId), { goals: withGoal });
    // Rappels « bougie + quête » : on lit l'état réel de la bougie et des quêtes du jour dans la ligue
    const reminderUids = [...new Set(envelopes.filter((e) => e.data?.kind === 'rappel').map((e) => e.data.userId).filter(Boolean))];
    const playerByUid = new Map();
    if (reminderUids.length) {
      try {
        const snaps = await db.getAll(...reminderUids.map((id) => leagueCol(db, 'league_players').doc(id)));
        snaps.forEach((s, i) => { if (s.exists) playerByUid.set(reminderUids[i], s.data()); });
      } catch {
        // ligue illisible : on envoie le rappel (au pire l'élève a déjà travaillé)
      }
    }
    const stats = { found: envelopes.length, sent: 0, delivered: 0, ai: 0, fallback: 0, skipped: {}, errors: [] };
    const skip = (reason) => { stats.skipped[reason] = (stats.skipped[reason] || 0) + 1; };
    const sentByUser = new Map(); // messages envoyés pendant ce passage, par élève
    const late = () => Date.now() - nowMs > RUN_BUDGET_MS;
    let requeued = 0;

    await mapWithLimit(envelopes, 8, async (e) => {
      if (late()) return skip('passage trop long : au suivant');
      const env = e.data;
      const person = people.get(env.userId) || {};
      // Prise d'abord : envoyée ou écartée, elle quitte la file. Si l'élève n'a pas rouvert KONAN depuis 6 jours, la
      // même alerte est reprogrammée la semaine suivante (notifications autonomes)
      const next = nextWeekEnvelope(e.id, env, person.device, nowMs);
      let taken = false;
      try {
        taken = await takeEnvelope(db, e, next);
      } catch {
        return skip('base indisponible : au passage suivant'); // surtout ne pas envoyer : elle repartirait chaque minute
      }
      if (!taken) return skip('déjà prise ou changée');
      if (next) requeued += 1;
      if (nowMs - Number(env.sendAt) > STALE_MS) return skip('trop tard (plus de 20 min)');
      // Notifications ouvertes à TOUS les élèves (Gratuit, Pro, Plus) : pas de filtre sur la formule
      const subs = subscriptionsOf(person.device);
      if (!subs.length) return skip('aucun appareil abonné');
      const check = checkEnvelope(env, person.user);
      if (!check.ok) return skip(check.reason);
      let alertToSend = check.alert;
      // Rendez-vous avec KONAN (2026-12-29) : l'appli retire elle-même la relance dès que la séance est commencée
      if (env.kind === 'rappel' && env.rendezvous) {
        const already = sentByUser.get(env.userId) || [];
        const recent = [...already.flatMap((m) => [m.body, m.title]), ...recentOf(person.device)];
        const message = rendezvousMessage(env.rendezvous, { prenom: firstNameOf(person.user), seed: `${env.date}|${env.userId}`, recent });
        const ttl = rendezvousTtl(env.rendezvous, env.sendAt, nowMs);
        if (!message || ttl < 60) return skip('rendez-vous : heure passée');
        stats.rendezvous = (stats.rendezvous || 0) + 1;
        const sent = await sendToDevices(subs, rendezvousPayload(message, alertToSend), { ttl });
        if (sent.delivered > 0) sentByUser.set(env.userId, [...already, message]);
        stats.sent += 1;
        stats.delivered += sent.delivered;
        if (sent.errors.length && stats.errors.length < 10) stats.errors.push(...sent.errors);
        await removeDeadSubscriptions(db, env.userId, sent.dead);
        return;
      }
      // « Pour demain » (2026-12-25) : une par soir, pas envoyée si la bougie est déjà allumée (journée réussie) ;
      // texte exact (matières, nombres), le clic ouvre la première mini-leçon
      if (env.kind === 'rappel' && env.pourDemain) {
        const candle = candleOf(playerByUid.get(env.userId) || {}, nowMs);
        if (candle.litToday) return skip('pour demain : bougie déjà allumée');
        const already = sentByUser.get(env.userId) || [];
        const recent = [...already.flatMap((m) => [m.body, m.title]), ...recentOf(person.device)];
        const message = tomorrowMessage(env.pourDemain, { prenom: firstNameOf(person.user), seed: `${env.date}|${env.userId}`, recent });
        stats.pourDemain = (stats.pourDemain || 0) + 1;
        const sent = await sendToDevices(subs, tomorrowPayload(message, alertToSend), { ttl: REMINDER_TTL_S });
        if (sent.delivered > 0) sentByUser.set(env.userId, [...already, message]);
        stats.sent += 1;
        stats.delivered += sent.delivered;
        if (sent.errors.length && stats.errors.length < 10) stats.errors.push(...sent.errors);
        await removeDeadSubscriptions(db, env.userId, sent.dead);
        return;
      }
      if (env.kind === 'rappel') {
        const tz = person.device?.timezone || DEFAULT_TIMEZONE;
        const progressState = dailyReminderProgress(playerByUid.get(env.userId), nowMs, alertToSend, tz);
        if (!progressState.shouldSend) return skip('bougie allumée et quêtes terminées');
        alertToSend = { ...alertToSend, progression: progressState.progression };
      }

      const already = sentByUser.get(env.userId) || [];
      const recent = [...already.flatMap((m) => [m.body, m.title]), ...recentOf(person.device)];
      const { message } = await writeMessage(alertToSend, person.user, person.device, now, recent, person.goal);
      if (message.source === 'ia') stats.ai += 1; else stats.fallback += 1;
      const sent = await sendToDevices(subs, pushPayload(message, alertToSend), { ttl: env.kind === 'rappel' ? REMINDER_TTL_S : 900 });
      if (sent.delivered > 0) sentByUser.set(env.userId, [...already, message]);
      stats.sent += 1;
      stats.delivered += sent.delivered;
      if (sent.errors.length && stats.errors.length < 10) stats.errors.push(...sent.errors);
      await removeDeadSubscriptions(db, env.userId, sent.dead);
    });

    await Promise.all([...sentByUser.entries()].map(([userId, msgs]) =>
      rememberMessages(db, userId, recentOf(people.get(userId)?.device), msgs)));

    stats.requeued = requeued;

    // Le cron passe chaque minute, mais une recherche dans Firestore compte même quand elle ne trouve rien
    // (≈ 13 000 lectures par jour pour rien, avant le 2026-12-30) : chaque tâche a son rythme.
    const every = (minutes) => cronTurn(nowMs, minutes) && !late();

    // Ligue : fin de semaine (montées et descentes de division), une seule fois par semaine
    if (every(5) || (nowMs - weekStartMs(nowMs) < 60 * 60000 && !late())) {
      try {
        const league = await rolloverLeague(db, nowMs);
        if (league) stats.league = league;
      } catch (e) {
        stats.leagueError = String(e?.message || e).slice(0, 120);
      }
    }

    // Devoirs de 2 h en cours : rappels à 30 min et 5 min de la fin, puis « Temps écoulé » (même appli fermée)
    if (every(2)) {
      try {
        const exams = await examReminders(db, nowMs);
        if (exams.sent) stats.examReminders = exams;
      } catch (e) {
        stats.examError = String(e?.message || e).slice(0, 120);
      }
    }

    // Paiements SasPay commencés : vérifiés ici aussi, pour l'élève qui a payé sans revenir dans l'appli
    if (every(5)) {
      try {
        const { followSaspay } = await import('./_subscriptionStore.js');
        const saspay = await followSaspay(db, { nowMs, sweep: cronTurn(nowMs, 360), isLate: late });
        if (saspay) stats.saspay = saspay;
      } catch (e) {
        stats.saspayError = String(e?.message || e).slice(0, 120);
      }
    }

    // Événement Fêtes : « Tes vies sont rechargées » (une par jour au plus, jamais la nuit)
    if (every(5)) {
      try {
        const hearts = await holidayHeartReminders(db, nowMs);
        if (hearts.due) stats.holidayHearts = hearts;
      } catch (e) {
        stats.holidayHeartsError = String(e?.message || e).slice(0, 120);
      }
    }

    // Événement Fêtes : vœux de Noël (25/12) et du Nouvel An (01/01), une fois par élève
    try {
      const voeux = await holidayGreetings(db, nowMs);
      if (voeux) stats.holidayGreetings = voeux;
    } catch (e) {
      stats.holidayGreetingsError = String(e?.message || e).slice(0, 120);
    }

    // Ligue : « … vient de te dépasser ! » (2 par jour au plus, jamais la nuit, abandonnée si place reprise)
    if (every(3)) {
      try {
        const { runOvertakeAlerts } = await import('./_leagueOvertake.js');
        const overtakes = await runOvertakeAlerts(db, nowMs, { loadUsers, subscriptionsOf, sendToDevices, removeDeadSubscriptions, mapWithLimit });
        if (overtakes) stats.leagueOvertakes = overtakes;
      } catch (e) {
        stats.leagueOvertakesError = String(e?.message || e).slice(0, 120);
      }
    }

    // Entraide : réactions, commentaires et réponses au quiz sur les posts de l'élève (nuit : attend 7 h)
    if (every(2)) {
      try {
        const { runCommunityAlerts } = await import('./_communityAlerts.js');
        const community = await runCommunityAlerts(db, nowMs, { loadUsers, subscriptionsOf, sendToDevices, removeDeadSubscriptions, mapWithLimit });
        if (community) stats.community = community;
      } catch (e) {
        stats.communityError = String(e?.message || e).slice(0, 120);
      }
    }

    // Bilan de la semaine aux parents par e-mail (dimanche 18 h, parents qui ont accepté seulement)
    // (dimanche : toutes les 5 min ; les autres jours, seulement les nouveaux essais après une panne)
    if (every(now.getUTCDay() === 0 ? 5 : 30)) {
      try {
        const { runWeeklyReports } = await import('./_parentReport.js');
        const reports = await runWeeklyReports(db, { nowMs });
        if (reports.due) stats.parentReports = reports;
      } catch (e) {
        stats.parentReportError = String(e?.message || e).slice(0, 120);
      }
    }

    return res.status(200).json({ success: true, durationMs: Date.now() - nowMs, stats, timestamp: now.toISOString() });
  } catch (err) {
    const msg = String(err?.message || 'Erreur interne');
    const isQuota = msg.includes('Quota exceeded') || msg.includes('RESOURCE_EXHAUSTED');
    console.error('[cron-notifications]', msg);
    return res.status(200).json({
      success: false,
      diagnostic: isQuota ? 'FIRESTORE_QUOTA_EXCEEDED' : 'GLOBAL_ERROR_CAUGHT',
      error: msg.slice(0, 200),
      timestamp: now.toISOString(),
    });
  }
}
