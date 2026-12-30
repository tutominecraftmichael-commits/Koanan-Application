/**
 * Ligue : « X vient de te dépasser ! » (fondateur 2026-12-22 : « quelqu'un se fait dépasser… il faut envoyer un
 * message à la personne… on vient récupérer ta place… motivant, encourageant »).
 *
 * 1. Quand un élève gagne des XP (api/league.js, syncPlayer), le serveur repère les élèves de SON groupe qu'il vient
 *    de dépasser et leur range une alerte : league_alerts/{uid} (qui l'a dépassé, sa nouvelle place).
 * 2. Le cron (api/cron-notifications.js, toutes les 3 minutes) l'envoie, avec ce qu'il faut pour repasser devant (« Il te
 *    manque 8 XP »). Jamais en double, pas plus de 2 par jour et 4 h d'écart au moins, jamais la nuit (22 h – 7 h,
 *    heure du téléphone : elle attend le matin), abandonnée si l'élève a déjà repris sa place, s'il a l'appli
 *    ouverte à ce moment-là (il le voit déjà), ou si elle a plus de 14 h.
 *    Une alerte qui attend note l'heure où la regarder (dueAt) : elle n'est plus relue chaque minute (2026-12-30).
 */
import { DEFAULT_TIMEZONE, hourIn, ymdIn } from './_konanVoice.js';
import { DIVISIONS, ONLINE_WINDOW_MS, PROMOTE_COUNT, leagueCol, weekIdOf } from './_leagueRules.js';
import { takeOnce, unchanged } from './_once.js';

export const OVERTAKE_MIN_GAP_MS = 4 * 60 * 60 * 1000;
export const OVERTAKE_MAX_PER_DAY = 2;
export const OVERTAKE_STALE_MS = 14 * 60 * 60 * 1000;
const NIGHT_START = 22;
const NIGHT_END = 7;

/** Prénom affiché dans la notification (le nom entier est déjà visible dans la ligue). */
export const firstName = (name) => String(name || '').trim().split(/\s+/)[0] || 'Un élève';

/** A est-il devant B au classement (même règle que rankPlayers : XP, puis le premier arrivé à ce total) ? */
function isAhead(a, b) {
  const ax = Number(a.weekXp) || 0;
  const bx = Number(b.weekXp) || 0;
  if (ax !== bx) return ax > bx;
  return (Number(a.xpReachedAt) || 0) < (Number(b.xpReachedAt) || Infinity);
}

/**
 * Élèves que `next` vient de dépasser : devant lui avant ses nouveaux XP, derrière lui après.
 * `ranked` = classement du groupe APRÈS la synchronisation (uid, weekXp, xpReachedAt). Les élèves à 0 XP ne comptent
 * pas (ils n'avaient pas encore commencé la semaine).
 */
export function overtakenBy(prev, next, ranked, weekId) {
  const sameWeek = prev?.weekId === weekId;
  const before = { weekXp: sameWeek ? Number(prev.weekXp) || 0 : 0, xpReachedAt: sameWeek ? Number(prev.xpReachedAt) || Infinity : Infinity };
  const now = Number(next?.weekXp) || 0;
  if (now <= before.weekXp) return [];
  return ranked.filter((p) => p.uid !== next.uid && (Number(p.weekXp) || 0) > 0 && isAhead(p, before) && !isAhead(p, next));
}

/**
 * Ce qu'il faut faire d'une alerte maintenant : 'send' (avec le jour et le compte du jour), 'wait' (plus tard, à `at`), 'drop'.
 * ctx = { nowMs, tz, weekId, ahead: élèves encore devant parmi ceux qui l'ont dépassé, online }
 */
export function overtakePlan(alert, ctx) {
  if (!alert?.pending) return { action: 'none' };
  if (alert.weekId !== ctx.weekId) return { action: 'drop', reason: 'semaine finie' };
  if (ctx.nowMs - (Number(alert.lastAt) || 0) > OVERTAKE_STALE_MS) return { action: 'drop', reason: 'trop ancienne' };
  if (!ctx.ahead.length) return { action: 'drop', reason: 'place déjà reprise' };
  if (ctx.online) return { action: 'drop', reason: 'appli ouverte' };
  const now = new Date(ctx.nowMs);
  const day = ymdIn(now, ctx.tz);
  const sentToday = alert.sentDay === day ? Number(alert.sentCount) || 0 : 0;
  if (sentToday >= OVERTAKE_MAX_PER_DAY) return { action: 'drop', reason: 'déjà 2 aujourd’hui' };
  const nextAt = (Number(alert.lastSentAt) || 0) + OVERTAKE_MIN_GAP_MS;
  if (ctx.nowMs < nextAt) return { action: 'wait', at: nextAt, reason: 'moins de 4 h depuis la dernière' };
  const hour = hourIn(now, ctx.tz);
  if (hour >= NIGHT_START || hour < NIGHT_END) {
    // À 7 h pile, heure du téléphone (fuseaux à l'heure pleine : Afrique de l'Ouest, Europe)
    const hoursLeft = (NIGHT_END - hour + 24) % 24;
    return { action: 'wait', at: ctx.nowMs + hoursLeft * 3600000 - now.getUTCMinutes() * 60000, reason: 'nuit' };
  }
  return { action: 'send', day, count: sentToday + 1 };
}

const pick = (list, seed) => list[Math.abs(seed) % list.length];

/**
 * Le message : qui, sa nouvelle place, et combien d'XP pour repasser devant (le plus proche de ceux qui l'ont
 * dépassé). Toujours positif : on vient récupérer sa place.
 */
export function overtakeMessage({ me, ahead, rank, division, seed = 0 }) {
  const closest = [...ahead].sort((a, b) => (Number(a.weekXp) || 0) - (Number(b.weekXp) || 0))[0];
  // +1 : à égalité, celui qui a atteint le total en premier reste devant
  const gap = Math.max(1, (Number(closest.weekXp) || 0) - (Number(me.weekXp) || 0) + 1);
  const who = firstName(closest.displayName);
  const title = ahead.length === 1
    ? pick([`${who} vient de te dépasser !`, `${who} t’a doublé dans la ligue !`], seed)
    : `${ahead.length} élèves viennent de te dépasser !`;
  const place = rank ? `Te voilà ${rank}e de ta ligue. ` : '';
  const zone = rank === PROMOTE_COUNT + 1 && division < DIVISIONS.length ? 'Tu es juste sous la zone de montée. ' : '';
  const versus = ahead.length === 1 ? '' : ` devant ${who}`;
  let push;
  if (gap <= 15) {
    push = pick([
      `Il te manque seulement ${gap} XP${versus} : une mini-leçon et tu reprends ta place !`,
      `Plus que ${gap} XP pour repasser${versus || ' devant'} : une mini-leçon suffit. Viens récupérer ta place !`,
    ], seed);
  } else if (gap <= 60) {
    push = pick([
      `${gap} XP et tu repasses${versus || ' devant'}. Tu peux le faire aujourd’hui !`,
      `Il te manque ${gap} XP pour reprendre ta place. Deux ou trois mini-leçons et c’est fait !`,
    ], seed);
  } else {
    push = pick([
      'Chaque mini-leçon te rapproche. Viens récupérer ta place !',
      'Rien n’est joué : une leçon après l’autre, tu peux remonter. On y va ?',
    ], seed);
  }
  return { title, body: `${zone || place}${push}`, gap };
}

/**
 * Appelé par syncPlayer après le classement : range une alerte pour chaque élève dépassé.
 * `ranked` = classement du groupe après la synchronisation (avec uid).
 */
export async function recordOvertakes(db, FieldValue, { prev, next, ranked, nowMs }) {
  const weekId = weekIdOf(nowMs);
  const victims = overtakenBy(prev, next, ranked, weekId);
  if (!victims.length) return 0;
  const batch = db.batch();
  for (const v of victims.slice(0, 29)) {
    const rank = ranked.findIndex((p) => p.uid === v.uid) + 1;
    batch.set(leagueCol(db, 'league_alerts').doc(v.uid), {
      uid: v.uid,
      weekId,
      pending: true,
      dueAt: nowMs,
      lastAt: nowMs,
      lastBy: next.uid,
      byUids: FieldValue.arrayUnion(next.uid),
      rank: rank || null,
      division: Number(next.division) || 1,
    }, { merge: true });
  }
  await batch.commit();
  return victims.length;
}

/** Payload de la notification (clic : ouvre KONAN). */
export function overtakePayload(msg) {
  return JSON.stringify({
    title: msg.title,
    body: msg.body,
    icon: '/icons/konan-notif-192.png',
    badge: '/icons/konan-badge-96.png',
    tag: 'konan-ligue-depasse',
    data: { url: '/', kind: 'league_overtaken' },
  });
}

/**
 * Passage du cron : envoie les alertes dues. `h` = outils du cron (loadUsers, subscriptionsOf, sendToDevices,
 * removeDeadSubscriptions, mapWithLimit).
 */
export async function runOvertakeAlerts(db, nowMs, h) {
  const snap = await leagueCol(db, 'league_alerts').where('dueAt', '<=', nowMs).limit(120).get();
  const docs = snap.docs.filter((d) => !d.id.includes('__'));
  if (!docs.length) return null;
  const weekId = weekIdOf(nowMs);
  const uids = new Set();
  for (const d of docs) {
    uids.add(d.id);
    for (const u of (d.get('byUids') || []).slice(-15)) uids.add(u);
  }
  const ids = [...uids];
  const players = new Map();
  for (let i = 0; i < ids.length; i += 200) {
    const part = ids.slice(i, i + 200);
    const snaps = await db.getAll(...part.map((id) => leagueCol(db, 'league_players').doc(id)));
    snaps.forEach((s, j) => { if (s.exists) players.set(part[j], s.data()); });
  }
  const people = await h.loadUsers(db, docs.map((d) => d.id), { goals: false });
  const stats = { due: docs.length, sent: 0, waiting: 0, dropped: 0 };
  await h.mapWithLimit(docs, 8, async (d) => {
    const alert = d.data();
    const me = players.get(d.id);
    const clear = { pending: false, dueAt: null, byUids: [] };
    if (!me || me.weekId !== weekId) { stats.dropped += 1; await d.ref.update(clear); return; }
    const ahead = (alert.byUids || [])
      .map((u) => players.get(u))
      .filter((p) => p && p.weekId === weekId && p.groupId === me.groupId && isAhead(p, me));
    const person = people.get(d.id) || {};
    const tz = person.device?.timezone || DEFAULT_TIMEZONE;
    const online = nowMs - (Date.parse(me.updatedAt || '') || 0) < ONLINE_WINDOW_MS;
    const plan = overtakePlan(alert, { nowMs, tz, weekId, ahead, online });
    if (plan.action === 'wait') { stats.waiting += 1; await d.ref.update({ dueAt: plan.at }); return; }
    if (plan.action !== 'send') { stats.dropped += 1; await d.ref.update(clear); return; }
    // Marquée d'abord : deux passages du cron qui se croisent n'envoient jamais deux fois
    const mark = { ...clear, lastSentAt: nowMs, sentDay: plan.day, sentCount: plan.count };
    if (!(await takeOnce(() => d.ref.update(mark, ...unchanged(d))))) return;
    const subs = h.subscriptionsOf(person.device);
    if (!subs.length) return;
    const msg = overtakeMessage({ me, ahead, rank: Number(alert.rank) || null, division: Number(me.division) || 1, seed: Math.floor(nowMs / 60000) });
    const result = await h.sendToDevices(subs, overtakePayload(msg));
    await h.removeDeadSubscriptions(db, d.id, result.dead);
    if (result.delivered > 0) stats.sent += 1;
  });
  return stats;
}
