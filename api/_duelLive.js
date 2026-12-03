/**
 * COURSE AUX QUESTIONS — ÉTAPE 2 : LE DIRECT ENTRE DEUX ÉLÈVES (2026-12-03).
 *
 * Le serveur reste l'arbitre : chaque réponse lui est envoyée (+1 / −1), c'est lui qui déplace les pions,
 * refuse les rythmes impossibles et déclare le gagnant. Les deux téléphones suivent la partie en direct
 * (lecture de duel_live/{id}, autorisée aux deux joueurs seulement) ou, à défaut, en demandant l'état au serveur.
 *
 * - Partie rapide : file d'attente de 25 s (duel_queue) ; personne → l'appli bascule sur un fantôme (étape 1).
 * - Défier un ami : invitation (duel_invites) + notification ; 60 s pour accepter.
 * - Fin : arrivée à la case 15, abandon, ou adversaire parti (45 s sans répondre).
 * Collections : duel_live (lecture par les 2 joueurs), duel_queue, duel_invites (serveur seulement).
 */
import { DUEL_CELLS, DUEL_DAILY_REWARDED_WINS, DUEL_MIN_GAP_MS, DUEL_MAX_MS, energyPatch, profileOf, statsRef, writeResult } from './_duel.js';
import { leagueCol } from './_leagueRules.js';
import { uidOfKonanId } from './_friends.js';
import { sendPushToUser } from './_pushSend.js';

export const LIVE = 'duel_live';
export const QUEUE = 'duel_queue';
export const INVITES = 'duel_invites';
export const QUEUE_TTL_MS = 25_000;
/** Temps entre la mise en relation et le départ : visages qui défilent, écran VS, 3-2-1 sur les deux téléphones. */
export const START_DELAY_MS = 9_000;
export const IDLE_MS = 45_000;
export const INVITE_TTL_MS = 60_000;
export const REACTIONS = ['Bien joué !', 'Aïe !', 'Allez !', 'Merci !'];
const MAX_LIVE_MOVES = 400;

const leagueRef = (db, uid) => leagueCol(db, 'league_players').doc(uid);

/** Ce que l'appli reçoit d'une partie en direct (jamais les identifiants de compte). */
export function liveView(m, id, uid, nowMs) {
  const me = (m.players || []).indexOf(uid);
  return {
    matchId: id,
    me,
    kind: m.kind || 'random',
    profiles: m.profiles || [],
    startAt: m.startAt,
    serverNow: nowMs,
    pos: m.pos || [0, 0],
    status: m.status,
    winner: m.winner ?? null,
    reason: m.reason || '',
    reaction: m.reaction || null,
    movesCount: (m.moves || []).length,
    rewards: me >= 0 ? (m.rewards?.[me] || null) : null,
  };
}

/** Crée la partie (transaction déjà ouverte, toutes les lectures faites) et retire les charges des deux joueurs. */
function createLive(tx, db, { players, profiles, kind, nowMs, patches }) {
  const ref = db.collection(LIVE).doc();
  const startAt = nowMs + START_DELAY_MS;
  tx.set(ref, {
    players, profiles, kind, startAt, createdAt: nowMs,
    pos: [0, 0], last: [startAt, startAt], moves: [], status: 'live', winner: null, reason: '', reaction: null, rewards: null,
  });
  patches.forEach((p, i) => { if (p) tx.update(leagueRef(db, players[i]), p); });
  return ref.id;
}

/** Partie rapide : rejoint un élève qui attend, sinon se met en file d'attente. */
export async function searchLive(db, uid, { nowMs = Date.now(), unlimited = false, enforce = true } = {}) {
  const profile = await profileOf(db, uid);
  const myQ = db.collection(QUEUE).doc(uid);
  return db.runTransaction(async (tx) => {
    const [mine, waiting, myLeague] = await Promise.all([
      tx.get(myQ), tx.get(db.collection(QUEUE).where('status', '==', 'waiting').limit(20)), tx.get(leagueRef(db, uid)),
    ]);
    const q = mine.exists ? mine.data() : null;
    if (q?.status === 'matched' && q.matchId && nowMs - Number(q.matchedAt || 0) < 60_000) return { matched: true, matchId: q.matchId };
    const myCharge = energyPatch(myLeague, nowMs, { unlimited, enforce });
    if (!myCharge.ok) return { error: 'NO_ENERGY' };
    const other = waiting.docs.map((d) => d.data())
      .filter((d) => d.uid !== uid && nowMs - Number(d.createdAt || 0) < QUEUE_TTL_MS)
      .sort((a, b) => a.createdAt - b.createdAt)[0];
    if (!other) {
      tx.set(myQ, {
        uid, status: 'waiting', profile, unlimited, enforce,
        createdAt: q?.status === 'waiting' && nowMs - Number(q.createdAt || 0) < QUEUE_TTL_MS ? q.createdAt : nowMs,
      });
      return { waiting: true };
    }
    const otherLeague = await tx.get(leagueRef(db, other.uid));
    const otherCharge = energyPatch(otherLeague, nowMs, { unlimited: other.unlimited, enforce: other.enforce });
    const matchId = createLive(tx, db, {
      players: [other.uid, uid], profiles: [other.profile, profile], kind: 'random', nowMs,
      patches: [otherCharge.ok ? otherCharge.patch : null, myCharge.patch],
    });
    tx.set(db.collection(QUEUE).doc(other.uid), { ...other, status: 'matched', matchId, matchedAt: nowMs });
    tx.set(myQ, { uid, status: 'matched', matchId, matchedAt: nowMs });
    return { matched: true, matchId };
  }, { maxAttempts: 5 });
}

/** Quitte la file d'attente (sauf si un adversaire vient d'être trouvé : on rejoint alors la partie). */
export async function cancelSearch(db, uid, nowMs = Date.now()) {
  const ref = db.collection(QUEUE).doc(uid);
  return db.runTransaction(async (tx) => {
    const s = await tx.get(ref);
    const q = s.exists ? s.data() : null;
    if (q?.status === 'matched' && q.matchId && nowMs - Number(q.matchedAt || 0) < 60_000) return { matched: true, matchId: q.matchId };
    if (q) tx.set(ref, { uid, status: 'cancelled', updatedAt: nowMs });
    return { cancelled: true };
  });
}

/** État d'une partie (pour l'appli qui ne peut pas suivre la partie en direct). */
export async function liveState(db, uid, matchId, nowMs = Date.now()) {
  const id = String(matchId || '');
  if (!/^[A-Za-z0-9]{10,40}$/.test(id)) return { error: 'NOT_FOUND' };
  const s = await db.collection(LIVE).doc(id).get();
  if (!s.exists) return { error: 'NOT_FOUND' };
  const m = s.data();
  if (!(m.players || []).includes(uid)) return { error: 'FORBIDDEN' };
  return liveView(m, id, uid, nowMs);
}

/**
 * Coup d'un joueur : action 'move' (delta +1 / −1), 'forfeit' (abandon) ou 'claim' (l'adversaire ne répond plus).
 * En fin de partie : statistiques des deux joueurs, récompenses du gagnant, fantôme.
 */
export async function playLive(db, uid, { matchId, action = 'move', delta = 0 } = {}, nowMs = Date.now()) {
  const id = String(matchId || '');
  if (!/^[A-Za-z0-9]{10,40}$/.test(id)) return { error: 'NOT_FOUND' };
  const ref = db.collection(LIVE).doc(id);
  return db.runTransaction(async (tx) => {
    const s = await tx.get(ref);
    if (!s.exists) return { error: 'NOT_FOUND' };
    const m = s.data();
    const i = (m.players || []).indexOf(uid);
    if (i < 0) return { error: 'FORBIDDEN' };
    if (m.status !== 'live') return liveView(m, id, uid, nowMs);
    const pos = [...(m.pos || [0, 0])];
    const last = [...(m.last || [m.startAt, m.startAt])];
    const moves = [...(m.moves || [])];
    let winner = null;
    let reason = '';
    if (nowMs - m.startAt > DUEL_MAX_MS) {
      tx.update(ref, { status: 'done', reason: 'EXPIRED', finishedAt: nowMs });
      return { ...liveView({ ...m, status: 'done', reason: 'EXPIRED' }, id, uid, nowMs) };
    }
    if (action === 'forfeit') { winner = 1 - i; reason = 'FORFEIT'; }
    else if (action === 'claim') {
      const lastOpp = Math.max(Number(last[1 - i]) || 0, Number(m.startAt) || 0);
      if (nowMs - lastOpp < IDLE_MS) return { error: 'OPPONENT_ACTIVE', ...liveView(m, id, uid, nowMs) };
      winner = i; reason = 'OPPONENT_LEFT';
    } else {
      const d = Number(delta);
      if (d !== 1 && d !== -1) return { error: 'BAD_MOVE' };
      if (nowMs < m.startAt - 300) return { error: 'NOT_STARTED', ...liveView(m, id, uid, nowMs) };
      if (nowMs - Number(last[i] || 0) < DUEL_MIN_GAP_MS) return { error: 'TOO_FAST', ...liveView(m, id, uid, nowMs) };
      if (moves.length >= MAX_LIVE_MOVES) return { error: 'TOO_MANY_MOVES' };
      pos[i] = Math.max(0, pos[i] + d);
      last[i] = nowMs;
      moves.push([nowMs - m.startAt, d, i]);
      if (pos[i] >= DUEL_CELLS) { winner = i; reason = 'FINISH'; }
    }
    const patch = { pos, last, moves };
    let rewards = null;
    if (winner !== null) {
      // Toutes les lectures AVANT les écritures (règle des transactions Firestore)
      const [s0, u0, p0, s1, u1, p1] = await Promise.all([
        tx.get(statsRef(db, m.players[0])), tx.get(db.collection('users').doc(m.players[0])), tx.get(leagueRef(db, m.players[0])),
        tx.get(statsRef(db, m.players[1])), tx.get(db.collection('users').doc(m.players[1])), tx.get(leagueRef(db, m.players[1])),
      ]);
      const snaps = [[s0, u0, p0], [s1, u1, p1]];
      const winnerMoves = moves.filter((x) => x[2] === winner).map((x) => [x[0], x[1]]);
      rewards = [0, 1].map((k) => {
        const [sSnap, uSnap, pSnap] = snaps[k];
        const won = k === winner;
        // Fantôme seulement pour une vraie arrivée (pas un abandon ni un adversaire parti)
        const ghost = won && reason === 'FINISH' ? { id, moves: winnerMoves, finishMs: winnerMoves[winnerMoves.length - 1]?.[0] } : null;
        const r = writeResult(tx, db, { uid: m.players[k], won, nowMs, sSnap, uSnap, pSnap, ghost });
        return { ...r.rewards, rewardedToday: r.rewardedToday, dailyCap: DUEL_DAILY_REWARDED_WINS, totalWins: r.totalWins, bestRun: r.bestRun, gold: r.gold };
      });
      Object.assign(patch, { status: 'done', winner, reason, finishedAt: nowMs, rewards });
    }
    tx.update(ref, patch);
    return liveView({ ...m, ...patch }, id, uid, nowMs);
  }, { maxAttempts: 6 });
}

/** Réaction toute faite (« Bien joué ! »…), au plus une toutes les 1,5 s par joueur. */
export async function reactLive(db, uid, { matchId, text } = {}, nowMs = Date.now()) {
  const id = String(matchId || '');
  if (!/^[A-Za-z0-9]{10,40}$/.test(id) || !REACTIONS.includes(String(text))) return { error: 'BAD_REACTION' };
  const ref = db.collection(LIVE).doc(id);
  return db.runTransaction(async (tx) => {
    const s = await tx.get(ref);
    if (!s.exists) return { error: 'NOT_FOUND' };
    const m = s.data();
    const i = (m.players || []).indexOf(uid);
    if (i < 0) return { error: 'FORBIDDEN' };
    const prev = (m.reactionsAt || [0, 0])[i] || 0;
    if (m.status !== 'live' || nowMs - prev < 1500) return { ok: true };
    const reactionsAt = [...(m.reactionsAt || [0, 0])];
    reactionsAt[i] = nowMs;
    tx.update(ref, { reaction: { i, text: String(text), at: nowMs }, reactionsAt });
    return { ok: true };
  });
}

/* --------------------------------------------------------------- Défier un ami */
async function areFriends(db, a, b) {
  const s = await leagueCol(db, 'friendships').doc(a).get();
  return s.exists && Array.isArray(s.data().friends) && s.data().friends.includes(b);
}

/** Invitation d'un ami (par son ID KONAN) + notification sur son téléphone. */
export async function inviteFriend(db, uid, konanId, { nowMs = Date.now(), unlimited = false, enforce = true } = {}) {
  const target = await uidOfKonanId(db, konanId);
  if (!target || target === uid) return { error: 'NOT_FOUND' };
  if (!(await areFriends(db, uid, target))) return { error: 'NOT_FRIENDS' };
  const myLeague = await leagueRef(db, uid).get();
  if (!energyPatch(myLeague, nowMs, { unlimited, enforce }).ok) return { error: 'NO_ENERGY' };
  const profile = await profileOf(db, uid);
  const ref = db.collection(INVITES).doc();
  await ref.set({ from: uid, to: target, fromProfile: profile, fromUnlimited: unlimited, fromEnforce: enforce, createdAt: nowMs, status: 'pending' });
  await sendPushToUser(db, target, {
    title: 'Défi : Course aux Questions',
    body: `${profile.name} te défie à la Course aux Questions ! Ouvre les mini-jeux dans les 60 secondes pour accepter.`,
    tag: 'konan-duel-invite',
  });
  return { inviteId: ref.id };
}

/** Où en est mon invitation (en attente, acceptée → partie, refusée, expirée). */
export async function inviteStatus(db, uid, inviteId, nowMs = Date.now()) {
  const id = String(inviteId || '');
  if (!/^[A-Za-z0-9]{10,40}$/.test(id)) return { error: 'NOT_FOUND' };
  const s = await db.collection(INVITES).doc(id).get();
  if (!s.exists || s.data().from !== uid) return { error: 'NOT_FOUND' };
  const v = s.data();
  const expired = v.status === 'pending' && nowMs - v.createdAt > INVITE_TTL_MS;
  return { status: expired ? 'expired' : v.status, matchId: v.matchId || null };
}

/** Annule mon invitation. */
export async function cancelInvite(db, uid, inviteId) {
  const ref = db.collection(INVITES).doc(String(inviteId || 'x'));
  return db.runTransaction(async (tx) => {
    const s = await tx.get(ref);
    if (!s.exists || s.data().from !== uid) return { error: 'NOT_FOUND' };
    if (s.data().status === 'pending') tx.update(ref, { status: 'cancelled' });
    return { cancelled: true, matchId: s.data().matchId || null };
  });
}

/** Invitations reçues encore valables (affichées sur l'accueil du jeu). */
export async function incomingInvites(db, uid, nowMs = Date.now()) {
  const snap = await db.collection(INVITES).where('to', '==', uid).where('status', '==', 'pending').limit(10).get();
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
    .filter((v) => nowMs - v.createdAt < INVITE_TTL_MS)
    .sort((a, b) => b.createdAt - a.createdAt)
    .map((v) => ({ inviteId: v.id, from: v.fromProfile, createdAt: v.createdAt }));
}

/** Accepter ou refuser un défi. Accepter crée la partie en direct (charges retirées aux deux joueurs). */
export async function respondInvite(db, uid, inviteId, accept, { nowMs = Date.now(), unlimited = false, enforce = true } = {}) {
  const ref = db.collection(INVITES).doc(String(inviteId || 'x'));
  const profile = accept ? await profileOf(db, uid) : null;
  return db.runTransaction(async (tx) => {
    const s = await tx.get(ref);
    if (!s.exists || s.data().to !== uid) return { error: 'NOT_FOUND' };
    const v = s.data();
    if (v.status !== 'pending' || nowMs - v.createdAt > INVITE_TTL_MS) return { error: 'INVITE_EXPIRED' };
    if (!accept) { tx.update(ref, { status: 'declined', answeredAt: nowMs }); return { declined: true }; }
    const [fromLeague, myLeague] = await Promise.all([tx.get(leagueRef(db, v.from)), tx.get(leagueRef(db, uid))]);
    const myCharge = energyPatch(myLeague, nowMs, { unlimited, enforce });
    if (!myCharge.ok) return { error: 'NO_ENERGY' };
    const fromCharge = energyPatch(fromLeague, nowMs, { unlimited: v.fromUnlimited, enforce: v.fromEnforce });
    const matchId = createLive(tx, db, {
      players: [v.from, uid], profiles: [v.fromProfile, profile], kind: 'friend', nowMs,
      patches: [fromCharge.ok ? fromCharge.patch : null, myCharge.patch],
    });
    tx.update(ref, { status: 'accepted', matchId, answeredAt: nowMs });
    return { matchId };
  }, { maxAttempts: 5 });
}
