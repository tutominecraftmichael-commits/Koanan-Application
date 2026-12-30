/**
 * LIGUE KONAN — règles (sans accès réseau : testables à blanc).
 *
 * - Semaine de ligue : du lundi 00:00 au dimanche 23:59 (heure d'Abidjan = UTC).
 * - Groupes de 17 élèves au plus, de même division (classes et pays mélangés). Fondateur 2026-12-26.
 * - Fin de semaine : les 10 premiers montent (en Perle, ils restent en Perle) ; les 5 derniers sont en
 *   Zone de relégation et descendent (pas plus bas que Bronze) ; ceux entre les deux (11e, 12e) restent.
 *   Petit groupe : les 10 premiers d'abord, la relégation ne prend que les places après la 10e.
 *   Pour monter, il faut avoir gagné au moins 1 XP dans la semaine.
 * - Plus de réputation ni de division gelée (choix du fondateur, 2026-11-22 : l'appli démarre, on ne pénalise
 *   pas les nouveaux élèves). Tous les XP vérifiés comptent dans le classement de la semaine.
 *
 * Anti-triche : les XP sont recalculés et bornés par le serveur (montants autorisés, durée minimale
 * d'une série, énergie des comptes Gratuit, plafonds par jour). Un gain impossible est refusé.
 */

import { checkStudentName } from './_nameRules.js';

export const DIVISIONS = [
  { id: 1, name: 'Bronze', color: '#92400E' },
  { id: 2, name: 'Argent', color: '#64748B' },
  { id: 3, name: 'Gold', color: '#CA8A04' },
  { id: 4, name: 'Diamant', color: '#2563EB' },
  { id: 5, name: 'Perle', color: '#DB2777' },
];
export const GROUP_SIZE = 17;
export const EXCELLENCE_COUNT = 5;
export const PROMOTE_COUNT = 10;
export const DEMOTE_COUNT = 5;
/**
 * Point vert « en ligne » : fiche de ligue mise à jour il y a moins de 10 minutes. L'appli ouverte se synchronise
 * toutes les 8 minutes (2026-12-30 : moins de lectures Firestore ; avant, toutes les 2 minutes).
 */
export const ONLINE_WINDOW_MS = 10 * 60 * 1000;

// Mêmes valeurs que src/lib/gamification/gamification.ts
export const LESSON_XP = [35, 50, 90, 140];
export const LESSON_MISTAKE_PENALTY = 1;
export const SERIES_LEVELS = [
  { level: 1, xp: 15, questions: 10, seconds: 300 },
  { level: 2, xp: 30, questions: 15, seconds: 420 },
  { level: 3, xp: 60, questions: 20, seconds: 510 },
  { level: 4, xp: 120, questions: 30, seconds: 600 },
];
export const ENERGY_MAX = 25;
export const ENERGY_COST = 5;
export const ENERGY_UNIT_MS = (23 * 60 * 60 * 1000) / ENERGY_MAX;
const MIN_SECONDS_PER_QUESTION = 2;
const MAX_SERIES_PER_DAY = 80;
// KONAN V2 (2026-12-06) : plus de limite de 12 séances par jour, mais un plafond d'XP par jour
// pour les leçons (séances du planning + mini-leçons de la carte). Les séries ont leur propre limite.
export const MAX_DAY_LESSON_XP = 600;
// Mini-leçon de la carte : 4 à 12 XP selon le score réel (réussies du premier coup), × la bougie (1, 2 ou 3)
export const MINI_LESSON_XP_MIN = 4;
export const MINI_LESSON_XP_MAX = 12;
// Seuil anti-robot de la mini-leçon (avant 3 s : trop strict pour un élève qui connaît son cours)
const MIN_SECONDS_PER_STEP = 1;
// Test de déblocage d'un chapitre (KONAN V2, lot C)
export const UNLOCK_MIN_QUESTIONS = 5;
export const UNLOCK_MAX_QUESTIONS = 20;
const MIN_SECONDS_PER_UNLOCK_QUESTION = 1.5;
export const MAX_UNLOCKS_PER_DAY = 10;
const DAY_MS = 24 * 60 * 60 * 1000;
const WEEK_MS = 7 * DAY_MS;

// ---------------------------------------------------------------------------
// Semaines
// ---------------------------------------------------------------------------
/** Lundi 00:00 UTC de la semaine contenant `ms`. */
export function weekStartMs(ms) {
  const d = new Date(ms);
  const day = (d.getUTCDay() + 6) % 7; // lundi = 0
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - day * DAY_MS;
}
/** Identifiant de semaine : date du lundi « AAAA-MM-JJ ». */
export function weekIdOf(ms) {
  return new Date(weekStartMs(ms)).toISOString().slice(0, 10);
}
export function weekEndMs(ms) {
  return weekStartMs(ms) + WEEK_MS;
}
export function previousWeekId(ms) {
  return weekIdOf(weekStartMs(ms) - DAY_MS);
}
const dayKeyOf = (ms) => new Date(ms).toISOString().slice(0, 10);

/** Classes qui ont des cours dans KONAN (Seconde, Première, Terminale, et filières LMD intégrées). */
export function gradeHasCourses(gradeLevel) {
  return /^(seconde|premiere|terminale|lmd)_/.test(String(gradeLevel || ''));
}

/**
 * Classes admises dans la ligue : celles qui ont des cours, et aussi LMD et BTS (choix du fondateur,
 * 2026-11-15). Sans cours, ces élèves gagnent leurs XP avec le chronomètre de leurs séances
 * (pas d'icône d'entraînement). Collège ou classe inconnue : pas de ligue.
 * Le champ enregistré s'appelle toujours `hasCourses` (anciennes fiches) : il veut dire « admis dans la ligue ».
 */
export function gradeInLeague(gradeLevel) {
  return gradeHasCourses(gradeLevel) || /^superieur_(lmd|bts)$/.test(String(gradeLevel || ''));
}

/** L'élève est-il dans le classement (classe admise dans la ligue) ? */
export function isParticipant(player) {
  return Boolean(player) && player.hasCourses !== false;
}

/** Collections de la ligue (préfixe réservé aux tests sur la vraie base : LEAGUE_COLLECTION_PREFIX). */
export function leagueCol(db, name) {
  return db.collection(`${process.env.LEAGUE_COLLECTION_PREFIX || ''}${name}`);
}

/** Photo de profil acceptée dans le classement : lien https, ou petite image (≤ 16 Ko). */
export function cleanAvatar(src) {
  const s = String(src || '');
  if (/^https:\/\/[^\s"'<>]{1,600}$/.test(s)) return s;
  if (/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s) && s.length <= 16_000) return s;
  return '';
}
export function clampDivision(d) {
  return Math.max(1, Math.min(DIVISIONS.length, Math.round(Number(d) || 1)));
}

// ---------------------------------------------------------------------------
// Validation des gains d'XP
// ---------------------------------------------------------------------------
function lessonTierXp(minutes) {
  const m = Number(minutes) || 25;
  if (m < 35) return 35;
  if (m < 60) return 50;
  if (m < 98) return 90;
  return 140;
}

// ---------------------------------------------------------------------------
// Bougie bleue (KONAN V2) : tenue par le serveur
// ---------------------------------------------------------------------------
/**
 * Bougie du jour = nombre de matières DIFFÉRENTES où l'élève a validé une mini-leçon ce jour-là
 * (0 éteinte, 1 étincelle, 2 flamme, 3+ grande flamme) ; elle repart de zéro à minuit et ne baisse jamais
 * pendant la journée. Série = jours d'affilée avec la bougie allumée.
 * Champs du joueur : candleDay, candleSubjects[], streak, streakDay, bestStreak.
 */
export function candleOf(player, nowMs) {
  const today = dayKeyOf(nowMs);
  const subjects = player?.candleDay === today && Array.isArray(player.candleSubjects) ? player.candleSubjects : [];
  const yesterday = dayKeyOf(nowMs - DAY_MS);
  const alive = player?.streakDay === today || player?.streakDay === yesterday;
  return {
    dayKey: today,
    level: Math.min(3, subjects.length),
    subjectsToday: subjects.length,
    litToday: subjects.length > 0,
    streak: alive ? Math.max(0, Number(player?.streak) || 0) : 0,
    bestStreak: Math.max(0, Number(player?.bestStreak) || 0),
  };
}

/** Une mini-leçon validée dans `subjectKey` le jour de `atMs` : la bougie et la série avancent. */
function lightCandle(player, subjectKey, atMs) {
  const day = dayKeyOf(atMs);
  if (player.candleDay !== day) {
    // Un événement d'un jour déjà dépassé (envoyé hors ligne) ne rallume pas une ancienne bougie
    if (player.candleDay && day < player.candleDay) return;
    player.candleDay = day;
    player.candleSubjects = [];
  }
  if (!player.candleSubjects.includes(subjectKey)) player.candleSubjects = [...player.candleSubjects, subjectKey].slice(0, 20);
  if (player.streakDay !== day && (!player.streakDay || day > player.streakDay)) {
    player.streak = player.streakDay === dayKeyOf(Date.parse(`${day}T12:00:00Z`) - DAY_MS) ? (Number(player.streak) || 0) + 1 : 1;
    player.streakDay = day;
    player.bestStreak = Math.max(Number(player.bestStreak) || 0, player.streak);
  }
}

function energyNow(player, nowMs) {
  if (!Number.isFinite(player.energy) || !player.energyAt) return ENERGY_MAX;
  const units = Math.max(0, Math.floor((nowMs - player.energyAt) / ENERGY_UNIT_MS));
  return Math.min(ENERGY_MAX, player.energy + units);
}

/**
 * Applique une liste d'événements d'XP envoyés par l'appli à l'état serveur du joueur.
 * Renvoie le nouvel état, les identifiants acceptés et refusés (avec la raison).
 * `player` : { weekId, weekXp, totalXp, dayKey, dayLessons, daySeries, lastSeriesEndAt, energy, energyAt, seenIds[] }
 */
export function applyXpEvents(player0, events, { nowMs, planTier, enforceEnergy = true }) {
  // enforceEnergy : l'énergie des comptes Gratuit n'est vérifiée que quand la formule est sûre (paiement allumé).
  //   Paiement éteint (Pro offert, formule écrite par l'appli) : les séries d'un élève Pro « offert » vu Gratuit
  //   par le serveur étaient refusées en silence (« plus d'énergie ») → ses XP d'entraînement ne comptaient pas.
  const player = {
    weekXp: 0, totalXp: 0, dayLessons: 0, daySeries: 0, dayXp: 0, dayPoints: [], seenIds: [], lastSeriesEndAt: 0,
    candleSubjects: [], streak: 0, bestStreak: 0,
    ...player0,
  };
  const weekId = weekIdOf(nowMs);
  if (player.weekId !== weekId) {
    player.weekId = weekId;
    player.weekXp = 0;
  }
  const seen = new Set(player.seenIds || []);
  const accepted = [];
  const rejected = [];
  let lessonsCounted = 0;
  let xpGained = 0;
  const unlimited = planTier === 'pro' || planTier === 'plus';
  const sorted = [...(Array.isArray(events) ? events : [])]
    .filter((e) => e && typeof e === 'object')
    .slice(0, 200)
    .sort((a, b) => Number(a.at) - Number(b.at));

  for (const e of sorted) {
    const id = String(e.id || '').slice(0, 120);
    const at = Number(e.at);
    const reject = (reason) => rejected.push({ id, reason });
    if (!id) { reject('sans identifiant'); continue; }
    if (seen.has(id)) { accepted.push(id); continue; } // déjà compté : on confirme sans recompter
    if (!Number.isFinite(at) || at > nowMs + 5 * 60 * 1000) { reject('date invalide'); continue; }
    if (weekIdOf(at) !== weekId) { seen.add(id); accepted.push(id); continue; } // semaine passée : ne compte plus pour la ligue

    const day = dayKeyOf(at);
    if (player.dayKey !== day) {
      // Un événement d'un jour passé (hors ligne) ne remet pas à zéro les compteurs du jour en cours
      if (player.dayKey && day < player.dayKey) { seen.add(id); accepted.push(id); continue; }
      player.dayKey = day; player.dayLessons = 0; player.daySeries = 0; player.dayXp = 0; player.dayPoints = [];
      player.daySubjCount = {};
    }
    // Quêtes du jour : mini-leçons validées par matière dans la journée
    const addSubjectLesson = (key) => {
      const map = player.daySubjCount && typeof player.daySubjCount === 'object' ? { ...player.daySubjCount } : {};
      if (!(key in map) && Object.keys(map).length >= 30) return;
      map[key] = Math.min(500, (Number(map[key]) || 0) + 1);
      player.daySubjCount = map;
    };
    const dayRoom = () => Math.max(0, MAX_DAY_LESSON_XP - (Number(player.dayXp) || 0));

    let xp = 0;
    if (e.kind === 'lesson') {
      // Chaque erreur de la séance retire 1 XP (jamais sous 0) ; séance au chronomètre : 0 erreur
      const mistakes = e.mistakes === undefined ? 0 : Math.round(Number(e.mistakes));
      if (!Number.isFinite(mistakes) || mistakes < 0 || mistakes > 500) { reject('fautes invalides'); continue; }
      const expected = Math.max(0, lessonTierXp(e.durationMinutes) - mistakes * LESSON_MISTAKE_PENALTY);
      if (Number(e.amount) !== expected) { reject('XP de séance incorrects'); continue; }
      player.dayLessons = (Number(player.dayLessons) || 0) + 1;
      lessonsCounted += 1;
      // Plafond d'XP du jour (remplace l'ancienne limite de 12 séances)
      xp = Math.min(expected, dayRoom());
      player.dayXp = (Number(player.dayXp) || 0) + xp;
    } else if (e.kind === 'minilesson') {
      // KONAN V2 : mini-leçon validée (carte de la matière ou séance du planning)
      const subjectKey = String(e.subjectKey || '').slice(0, 60);
      const pointId = String(e.pointId || '').slice(0, 160);
      const total = Math.round(Number(e.total));
      const firstTry = Math.round(Number(e.firstTry));
      const seconds = Number(e.seconds);
      if (!/^[a-z0-9_:\-]{2,60}$/i.test(subjectKey) || !pointId) { reject('mini-leçon inconnue'); continue; }
      if (!Number.isFinite(total) || total < 2 || total > 40 || !Number.isFinite(firstTry) || firstTry < 0 || firstTry > total) { reject('score invalide'); continue; }
      if (!Number.isFinite(seconds) || seconds < 0) { reject('durée invalide'); continue; }
      // Fondateur 2026-12-26 : jamais de refus pour un élève rapide (« durée impossible » après un 6/6 décourageait).
      // Moins d'1 s par étape (robot) : la mini-leçon compte (bougie), avec le minimum d'XP, sans rien dire.
      // Leçon laissée ouverte longtemps (> 6 h) : elle compte normalement.
      const tooFast = seconds < total * MIN_SECONDS_PER_STEP;
      // La bougie s'allume d'abord : le multiplicateur compte la matière de cette mini-leçon
      lightCandle(player, subjectKey, at);
      addSubjectLesson(subjectKey);
      const multiplier = Math.max(1, Math.min(3, (player.candleSubjects || []).length));
      const dayPoints = Array.isArray(player.dayPoints) ? player.dayPoints : [];
      const firstTimeToday = !dayPoints.includes(pointId);
      if (firstTimeToday) player.dayPoints = [...dayPoints, pointId].slice(-200);
      // Mini-leçon d'une séance du planning : XP déjà donnés par la séance (bougie seulement).
      // Même mini-leçon refaite le même jour : bougie seulement.
      const base = e.inSession || !firstTimeToday
        ? 0
        : tooFast
          ? MINI_LESSON_XP_MIN
          : MINI_LESSON_XP_MIN + Math.round(((MINI_LESSON_XP_MAX - MINI_LESSON_XP_MIN) * firstTry) / total);
      xp = Math.min(base * multiplier, dayRoom());
      player.dayXp = (Number(player.dayXp) || 0) + xp;
      lessonsCounted += 1;
    } else if (e.kind === 'unlock') {
      // KONAN V2 : test de déblocage d'un chapitre réussi (≥ 80 %), 1 XP par bonne réponse
      const subjectKey = String(e.subjectKey || '').slice(0, 60);
      const chapterId = String(e.chapterId || '').slice(0, 160);
      const total = Math.round(Number(e.total));
      const correct = Math.round(Number(e.correct));
      const seconds = Number(e.seconds);
      if (!/^[a-z0-9_:\-]{2,60}$/i.test(subjectKey) || !chapterId) { reject('chapitre inconnu'); continue; }
      if (!Number.isFinite(total) || total < UNLOCK_MIN_QUESTIONS || total > UNLOCK_MAX_QUESTIONS
        || !Number.isFinite(correct) || correct > total || correct * 5 < total * 4) { reject('test non réussi'); continue; }
      if (!Number.isFinite(seconds) || seconds < 0) { reject('durée invalide'); continue; }
      // Trop rapide (robot) : le chapitre se débloque quand même, sans XP ; jamais de message (fondateur 2026-12-26)
      const unlockTooFast = seconds < total * MIN_SECONDS_PER_UNLOCK_QUESTION;
      if (Number(e.amount) !== correct) { reject('XP du test incorrects'); continue; }
      const dayUnlocks = player.unlockDay === day ? Number(player.dayUnlocks) || 0 : 0;
      if (dayUnlocks >= MAX_UNLOCKS_PER_DAY) { reject('trop de tests dans la journée'); continue; }
      player.unlockDay = day;
      player.dayUnlocks = dayUnlocks + 1;
      const tag = `${subjectKey}|${chapterId}`;
      const unlocks = Array.isArray(player.unlocks) ? player.unlocks.filter((u) => u !== tag) : [];
      player.unlocks = [...unlocks, tag].slice(-300);
      xp = unlockTooFast ? 0 : Math.min(correct, dayRoom());
      player.dayXp = (Number(player.dayXp) || 0) + xp;
    } else if (e.kind === 'series') {
      const lvl = SERIES_LEVELS.find((l) => l.level === Number(e.level));
      const questions = Math.round(Number(e.questions));
      const mistakes = Math.round(Number(e.mistakes));
      const seconds = Number(e.seconds);
      if (!lvl || !Number.isFinite(questions) || questions < 1 || questions > lvl.questions) { reject('niveau ou questions invalides'); continue; }
      if (!Number.isFinite(mistakes) || mistakes < 0 || mistakes > questions) { reject('fautes invalides'); continue; }
      const maxSeconds = Math.ceil((lvl.seconds * questions) / lvl.questions) + 5;
      if (!Number.isFinite(seconds) || seconds < questions * MIN_SECONDS_PER_QUESTION || seconds > maxSeconds) { reject('durée impossible'); continue; }
      const startedAt = at - seconds * 1000;
      if (startedAt < Number(player.lastSeriesEndAt || 0) - 1000) { reject('séries qui se chevauchent'); continue; }
      const penalty = lvl.xp / SERIES_LEVELS[0].xp;
      const expected = Math.max(0, lvl.xp - mistakes * penalty);
      if (Number(e.amount) !== expected) { reject('XP de série incorrects'); continue; }
      if (player.daySeries >= MAX_SERIES_PER_DAY) { reject('trop de séries dans la journée'); continue; }
      if (!unlimited && enforceEnergy) {
        const energy = energyNow(player, startedAt);
        if (energy < ENERGY_COST) { reject('plus d’énergie'); continue; }
        const base = Number.isFinite(player.energy) && player.energyAt && energy < ENERGY_MAX
          ? player.energyAt + Math.floor((startedAt - player.energyAt) / ENERGY_UNIT_MS) * ENERGY_UNIT_MS
          : startedAt;
        player.energy = energy - ENERGY_COST;
        player.energyAt = base;
      }
      player.daySeries += 1;
      player.lastSeriesEndAt = at;
      xp = expected;
    } else {
      reject('type inconnu');
      continue;
    }
    seen.add(id);
    accepted.push(id);
    player.weekXp += xp;
    player.totalXp += xp;
    xpGained += xp;
  }
  player.seenIds = [...seen].slice(-300);
  if (xpGained > 0) player.xpReachedAt = nowMs;
  return { player, accepted, rejected, lessonsCounted, xpGained };
}

// ---------------------------------------------------------------------------
// Classement et fin de semaine
// ---------------------------------------------------------------------------
/** Classe les joueurs (participants seulement) : plus d'XP d'abord, à égalité celui arrivé le premier. */
export function rankPlayers(players) {
  return [...players].sort((a, b) => (b.weekXp || 0) - (a.weekXp || 0) || (a.xpReachedAt || 0) - (b.xpReachedAt || 0) || String(a.uid).localeCompare(String(b.uid)));
}

/**
 * Montées et descentes d'un groupe à la fin de la semaine. `rank` = place dans le classement.
 * @returns Map uid -> { rank, toDivision, movement: 'up' | 'down' | 'stay' }
 */
export function computeMovements(players, division) {
  const ranked = rankPlayers(players);
  const size = ranked.length;
  const out = new Map();
  ranked.forEach((p, i) => {
    const rank = i + 1;
    const top = rank <= PROMOTE_COUNT;
    // Les 5 derniers du groupe (jamais parmi les 10 premiers)
    const bottom = !top && rank > size - DEMOTE_COUNT;
    let to = division;
    if (division === DIVISIONS.length) {
      // Perle : les 10 premiers gardent leur place, les 5 derniers redescendent, les autres restent
      if (bottom) to = division - 1;
    } else if (top && (p.weekXp || 0) > 0) {
      to = division + 1;
    } else if (bottom && division > 1) {
      to = division - 1;
    }
    out.set(p.uid, { rank, toDivision: to, movement: to > division ? 'up' : to < division ? 'down' : 'stay' });
  });
  return out;
}

/**
 * Nom affiché dans le classement : le nom de l'élève tel qu'il l'a écrit dans son profil (choix du
 * fondateur, 2026-11-14), s'il est correct ; sinon (insulte, numéro, lien…) « Élève KONAN ». Jamais l'e-mail.
 */
export function publicName(name) {
  const check = checkStudentName(name);
  return check.ok ? check.name : 'Élève KONAN';
}
