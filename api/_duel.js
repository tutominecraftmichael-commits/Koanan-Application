/**
 * COURSE AUX QUESTIONS (mini-jeu, 2026-12-03) — le serveur est l'arbitre.
 *
 * Course de 15 cases : bonne réponse = +1 case, erreur = −1 (jamais sous 0). Le premier à la case 15 gagne.
 * Étape 1 (cette version) : l'adversaire est le « fantôme » d'une VRAIE partie gagnée par un autre élève
 * (rejouée seconde par seconde), ou, s'il n'y en a pas encore, un adversaire d'entraînement KONAN annoncé
 * comme tel. Étape 2 (plus tard) : le direct entre deux téléphones.
 *
 * - duel_start  : retire 5 charges (comme XP à gogo ; Pro et Plus illimités), choisit l'adversaire, ouvre la partie.
 * - duel_finish : rejoue les déplacements envoyés par l'appli, refuse les rythmes impossibles, décide qui est
 *                 arrivé premier, verse les récompenses du gagnant (+5 pièces, +5 XP ; 5 victoires récompensées
 *                 par jour) et garde la partie gagnée comme futur fantôme.
 * Collections réservées au serveur : duel_matches, duel_ghosts, duel_stats.
 */
import { FieldValue } from 'firebase-admin/firestore';
import { ENERGY_COST, ENERGY_MAX, ENERGY_UNIT_MS, leagueCol, publicName, weekIdOf } from './_leagueRules.js';
import { INITIAL_GOLD } from './_quests.js';
import { sanitizeAvatarConfig } from './_avatar.js';
import { safeClassLabel } from './_classLabels.js';

export const DUEL_CELLS = 15;
export const DUEL_WIN_COINS = 5;
export const DUEL_WIN_XP = 5;
export const DUEL_DAILY_REWARDED_WINS = 5;
/** Écart minimum entre deux réponses (lire la question + toucher + animation du pion). */
export const DUEL_MIN_GAP_MS = 600;
export const DUEL_MAX_MS = 30 * 60 * 1000;
export const DUEL_MAX_MOVES = 300;
const GHOST_MAX_AGE_MS = 14 * 24 * 3600 * 1000;
const dayKeyOf = (ms) => new Date(ms).toISOString().slice(0, 10);

/**
 * Rejoue une liste de déplacements [[ms depuis le départ, +1 | −1], …].
 * Renvoie la case finale, l'instant d'arrivée (ms) s'il a atteint la case 15, ou une erreur si c'est impossible.
 */
export function replayMoves(raw) {
  if (!Array.isArray(raw) || raw.length > DUEL_MAX_MOVES) return { error: 'MOVES_INVALID' };
  let pos = 0;
  let last = -Infinity;
  let finishMs = null;
  const moves = [];
  for (const m of raw) {
    const t = Math.round(Number(Array.isArray(m) ? m[0] : NaN));
    const d = Number(Array.isArray(m) ? m[1] : NaN);
    if (!Number.isFinite(t) || t < 0 || t > DUEL_MAX_MS || (d !== 1 && d !== -1)) return { error: 'MOVES_INVALID' };
    if (t - last < DUEL_MIN_GAP_MS) return { error: 'MOVES_TOO_FAST' };
    if (finishMs !== null) return { error: 'MOVES_AFTER_FINISH' };
    last = t;
    pos = Math.max(0, pos + d);
    moves.push([t, d]);
    if (pos >= DUEL_CELLS) finishMs = t;
  }
  return { pos, finishMs, moves };
}

/** Adversaire d'entraînement : répond toutes les 2,2 à 4,4 s, juste 8 fois sur 10, jusqu'à l'arrivée. */
export function makeTrainingRun(rnd = Math.random) {
  const moves = [];
  let pos = 0;
  let t = 1200;
  while (pos < DUEL_CELLS && moves.length < 200) {
    t += Math.round(2200 + rnd() * 2200);
    const d = rnd() < 0.8 ? 1 : -1;
    pos = Math.max(0, pos + d);
    moves.push([t, d]);
  }
  return { moves, finishMs: t };
}

/** Énergie disponible (mêmes règles que les séries d'XP à gogo). */
function energyAt(player, nowMs) {
  if (!Number.isFinite(player?.energy) || !player?.energyAt) return ENERGY_MAX;
  const units = Math.max(0, Math.floor((nowMs - player.energyAt) / ENERGY_UNIT_MS));
  return Math.min(ENERGY_MAX, player.energy + units);
}

export const statsRef = (db, uid) => db.collection('duel_stats').doc(uid);
const statsToday = (s, nowMs) => (s?.day === dayKeyOf(nowMs) ? Math.max(0, Number(s.rewardedWins) || 0) : 0);

/**
 * Charges d'une partie sur la fiche de ligue (mêmes règles qu'XP à gogo).
 * Renvoie { ok:false } s'il n'y a pas assez de charges, sinon { ok:true, patch } (patch null : rien à retirer).
 */
export function energyPatch(pSnap, nowMs, { unlimited = false, enforce = true } = {}) {
  if (unlimited || !enforce || !pSnap?.exists) return { ok: true, patch: null };
  const p = pSnap.data();
  const energy = energyAt(p, nowMs);
  if (energy < ENERGY_COST) return { ok: false, patch: null };
  const base = Number.isFinite(p.energy) && p.energyAt && energy < ENERGY_MAX
    ? p.energyAt + Math.floor((nowMs - p.energyAt) / ENERGY_UNIT_MS) * ENERGY_UNIT_MS
    : nowMs;
  return { ok: true, patch: { energy: energy - ENERGY_COST, energyAt: base } };
}

/** Ce que les autres voient d'un élève dans la course : prénom, classe, personnage (skins achetés seulement). */
export async function profileOf(db, uid) {
  const [u, p] = await Promise.all([db.collection('users').doc(uid).get(), leagueCol(db, 'league_players').doc(uid).get()]);
  const ud = u.exists ? u.data() : {};
  const pd = p.exists ? p.data() : {};
  return {
    name: publicName(pd.displayName || ud.studentName || ud.userAccount?.name || '') || 'Élève KONAN',
    classLabel: safeClassLabel(pd.classLabel, pd.gradeLevel),
    avatarConfig: sanitizeAvatarConfig(ud.avatarConfig, { owned: ud.unlockedItems || [] }) || pd.avatarConfig || null,
  };
}

/**
 * Écritures de fin de partie pour UN élève (toutes les lectures sont faites avant, comme l'exige Firestore) :
 * statistiques, et pour le gagnant +5 pièces et +5 XP (5 victoires récompensées par jour) et le fantôme.
 */
export function writeResult(tx, db, { uid, won, nowMs, sSnap, uSnap, pSnap, ghost = null }) {
  const stats = sSnap?.exists ? sSnap.data() : {};
  const rewardedToday = statsToday(stats, nowMs);
  const paid = won && rewardedToday < DUEL_DAILY_REWARDED_WINS;
  const run = won ? (Number(stats.run) || 0) + 1 : 0;
  const next = {
    day: dayKeyOf(nowMs),
    rewardedWins: rewardedToday + (paid ? 1 : 0),
    totalWins: (Number(stats.totalWins) || 0) + (won ? 1 : 0),
    totalGames: (Number(stats.totalGames) || 0) + 1,
    run,
    best: Math.max(Number(stats.best) || 0, run),
    updatedAt: nowMs,
  };
  tx.set(statsRef(db, uid), next);
  const userRef = db.collection('users').doc(uid);
  const playerRef = leagueCol(db, 'league_players').doc(uid);
  let gold = null;
  if (paid) {
    const u = uSnap?.exists ? uSnap.data() : {};
    const hasGold = typeof u.gold === 'number' && Number.isFinite(u.gold);
    gold = (hasGold ? Math.max(0, Math.floor(u.gold)) : INITIAL_GOLD) + DUEL_WIN_COINS;
    tx.set(userRef, hasGold
      ? { gold: FieldValue.increment(DUEL_WIN_COINS), goldUpdatedAt: new Date(nowMs).toISOString() }
      : { gold, goldUpdatedAt: new Date(nowMs).toISOString() }, { merge: true });
    // XP de la ligue (même passage à la nouvelle semaine que la synchronisation : nouveau groupe)
    if (pSnap?.exists) {
      const p = pSnap.data();
      const weekId = weekIdOf(nowMs);
      const sameWeek = p.weekId === weekId;
      tx.update(playerRef, {
        weekId,
        weekXp: (sameWeek ? Number(p.weekXp) || 0 : 0) + DUEL_WIN_XP,
        totalXp: (Number(p.totalXp) || 0) + DUEL_WIN_XP,
        xpReachedAt: nowMs,
        ...(sameWeek ? {} : { groupId: null }),
      });
    }
  }
  // La partie gagnée devient un fantôme pour les autres élèves (prénom, classe et personnage seulement)
  if (won && ghost?.id && Array.isArray(ghost.moves) && Number.isFinite(ghost.finishMs)) {
    const p = pSnap?.exists ? pSnap.data() : {};
    const u = uSnap?.exists ? uSnap.data() : {};
    tx.set(db.collection('duel_ghosts').doc(ghost.id), {
      uid,
      name: publicName(p.displayName || u.studentName || u.userAccount?.name || '') || 'Élève KONAN',
      classLabel: safeClassLabel(p.classLabel, p.gradeLevel),
      avatarConfig: sanitizeAvatarConfig(u.avatarConfig, { owned: u.unlockedItems || [] }) || p.avatarConfig || null,
      moves: ghost.moves,
      finishMs: ghost.finishMs,
      createdAt: nowMs,
    });
  }
  return {
    rewards: { xp: paid ? DUEL_WIN_XP : 0, coins: paid ? DUEL_WIN_COINS : 0 },
    gold,
    rewardedToday: next.rewardedWins,
    totalWins: next.totalWins,
    bestRun: next.best,
  };
}

/** Ouvre une partie : charges, choix de l'adversaire. */
export async function startDuel(db, uid, { nowMs = Date.now(), unlimited = false, enforceEnergy = true, rnd = Math.random } = {}) {
  // 1) Adversaire : un fantôme récent d'un AUTRE élève, sinon l'entraînement KONAN
  let opponent = null;
  try {
    const snap = await db.collection('duel_ghosts').orderBy('createdAt', 'desc').limit(40).get();
    const pool = snap.docs.map((d) => ({ id: d.id, ...d.data() }))
      .filter((g) => g.uid !== uid && nowMs - Number(g.createdAt || 0) < GHOST_MAX_AGE_MS && Array.isArray(g.moves) && Number.isFinite(g.finishMs));
    if (pool.length) {
      const g = pool[Math.floor(rnd() * pool.length)];
      opponent = {
        kind: 'ghost', ghostId: g.id, name: g.name || 'Élève KONAN', classLabel: safeClassLabel(g.classLabel), avatarConfig: g.avatarConfig || null,
        playedAt: Number(g.createdAt) || null, moves: g.moves, finishMs: g.finishMs,
      };
    }
  } catch (e) {
    console.error('[duel] fantômes indisponibles', e?.message || e);
  }
  if (!opponent) {
    const run = makeTrainingRun(rnd);
    opponent = { kind: 'training', name: 'Entraînement KONAN', classLabel: '', avatarConfig: null, playedAt: null, ...run };
  }

  // 2) Charges + ouverture de la partie, dans une transaction
  const matchRef = db.collection('duel_matches').doc();
  const playerRef = leagueCol(db, 'league_players').doc(uid);
  const out = await db.runTransaction(async (tx) => {
    const [pSnap, sSnap] = await Promise.all([tx.get(playerRef), tx.get(statsRef(db, uid))]);
    const charge = energyPatch(pSnap, nowMs, { unlimited, enforce: enforceEnergy });
    if (!charge.ok) return { error: 'NO_ENERGY' };
    if (charge.patch) tx.update(playerRef, charge.patch);
    tx.set(matchRef, { uid, startedAt: nowMs, status: 'open', opponent });
    return { rewardedToday: statsToday(sSnap.exists ? sSnap.data() : null, nowMs) };
  });
  if (out.error) return out;
  const { moves, finishMs, ghostId, ...publicOpp } = opponent;
  return {
    matchId: matchRef.id,
    opponent: publicOpp,
    opponentMoves: moves,
    cells: DUEL_CELLS,
    rewardedToday: out.rewardedToday,
    dailyCap: DUEL_DAILY_REWARDED_WINS,
  };
}

/** Termine une partie : arbitrage, récompenses, fantôme. */
export async function finishDuel(db, uid, { matchId, moves: rawMoves, abandoned = false } = {}, nowMs = Date.now()) {
  const id = String(matchId || '');
  if (!/^[A-Za-z0-9]{10,40}$/.test(id)) return { error: 'NOT_FOUND' };
  const matchRef = db.collection('duel_matches').doc(id);
  const userRef = db.collection('users').doc(uid);
  const playerRef = leagueCol(db, 'league_players').doc(uid);

  const result = await db.runTransaction(async (tx) => {
    const [mSnap, sSnap, uSnap, pSnap] = await Promise.all([tx.get(matchRef), tx.get(statsRef(db, uid)), tx.get(userRef), tx.get(playerRef)]);
    if (!mSnap.exists) return { error: 'NOT_FOUND' };
    const match = mSnap.data();
    if (match.uid !== uid) return { error: 'FORBIDDEN' };
    if (match.status !== 'open') return { error: 'ALREADY_FINISHED' };
    const elapsed = nowMs - Number(match.startedAt || 0);
    if (elapsed > DUEL_MAX_MS + 60_000) {
      tx.update(matchRef, { status: 'expired', finishedAt: nowMs });
      return { won: false, reason: 'EXPIRED' };
    }
    const replay = abandoned ? { pos: 0, finishMs: null, moves: [] } : replayMoves(rawMoves);
    const oppFinish = Number(match.opponent?.finishMs);
    let won = false;
    let reason = abandoned ? 'ABANDONED' : '';
    if (replay.error) reason = replay.error;
    else if (replay.finishMs === null) reason = reason || 'NOT_FINISHED';
    // On ne peut pas avoir couru plus vite que le temps réellement écoulé depuis l'ouverture de la partie
    else if (replay.finishMs > elapsed + 2000) reason = 'TIME_MISMATCH';
    else if (Number.isFinite(oppFinish) && replay.finishMs >= oppFinish) reason = 'OPPONENT_FIRST';
    else won = true;

    tx.update(matchRef, { status: 'done', finishedAt: nowMs, won, reason, myFinishMs: replay.finishMs ?? null, movesCount: (replay.moves || []).length });
    const res = writeResult(tx, db, {
      uid, won, nowMs, sSnap, uSnap, pSnap,
      ghost: won ? { id, moves: replay.moves, finishMs: replay.finishMs } : null,
    });
    return {
      won,
      reason,
      myFinishMs: replay.finishMs ?? null,
      opponentFinishMs: Number.isFinite(oppFinish) ? oppFinish : null,
      dailyCap: DUEL_DAILY_REWARDED_WINS,
      ...res,
    };
  }, { maxAttempts: 5 });
  return result;
}

/** Statistiques affichées sur l'écran d'accueil du jeu. */
export async function duelStats(db, uid, nowMs = Date.now()) {
  const s = await statsRef(db, uid).get();
  const d = s.exists ? s.data() : {};
  return {
    rewardedToday: statsToday(d, nowMs),
    dailyCap: DUEL_DAILY_REWARDED_WINS,
    totalWins: Number(d.totalWins) || 0,
    bestRun: Number(d.best) || 0,
  };
}
