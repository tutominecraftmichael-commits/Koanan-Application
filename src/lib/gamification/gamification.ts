/**
 * GAMIFICATION : XP (document « Vision Globale de KONAN I »)
 *
 * XP d'une séance terminée, selon sa durée prévue :
 *   25 min → +35 XP · 45 min → +50 XP · 75 min → +90 XP · 2 h → +140 XP
 *   (durées intermédiaires : palier le plus proche)
 * La réputation (−5 % par séance manquée) et la ligue gelée sont supprimées depuis le 2026-11-22.
 * Tout est pur (aucun accès au stockage) : App.tsx applique le résultat à l'état de l'élève.
 */
import type { GamificationEvent, GamificationState, LeagueEvent, StudySession } from '../../types';

const MAX_PENDING = 200;
/** Ajoute des gains à envoyer au serveur de la ligue (sans doublon). */
function withPending(g: GamificationState, events: LeagueEvent[]): LeagueEvent[] {
  const byId = new Map((g.pendingEvents || []).map((e) => [e.id, e]));
  for (const e of events) byId.set(e.id, e);
  return [...byId.values()].sort((a, b) => a.at - b.at).slice(-MAX_PENDING);
}
/** Retire les gains que le serveur a traités (acceptés ou refusés). */
export function clearPendingEvents(g0: GamificationState | undefined, ids: string[]): GamificationState {
  const g = gamificationOf(g0);
  const done = new Set(ids);
  return { ...g, pendingEvents: (g.pendingEvents || []).filter((e) => !done.has(e.id)) };
}

// Réputation et ligue gelée supprimées le 2026-11-22 (choix du fondateur : l'appli démarre, on ne pénalise pas
// les nouveaux élèves). Les anciens champs (reputation, reputationCheckedDate…) des sauvegardes sont ignorés.
const MAX_HISTORY = 40;
const MAX_KEYS = 600; // séances déjà récompensées

export function defaultGamification(): GamificationState {
  return { xp: 0, awardedKeys: [], history: [] };
}

/** État complet, même pour un ancien compte sans gamification. */
export function gamificationOf(g?: Partial<GamificationState> | null): GamificationState {
  const base = defaultGamification();
  if (!g) return base;
  return {
    xp: Number.isFinite(g.xp) ? Math.max(0, Math.round(Number(g.xp))) : 0,
    awardedKeys: Array.isArray(g.awardedKeys) ? g.awardedKeys.map(String).filter((k) => !k.startsWith('R_')) : [],
    // Anciennes lignes « réputation » de l'historique : retirées
    history: Array.isArray(g.history) ? g.history.filter((e) => e && typeof e.amount === 'number' && e.kind === 'xp') : [],
    updatedAt: g.updatedAt,
    energy: Number.isFinite(g.energy) ? Math.max(0, Math.min(ENERGY_MAX, Number(g.energy))) : undefined,
    energyAt: g.energyAt,
    seriesChain: g.seriesChain && Number.isFinite(g.seriesChain.count) ? g.seriesChain : undefined,
    pendingEvents: Array.isArray(g.pendingEvents) ? g.pendingEvents.filter((e) => e && e.id && Number.isFinite(e.at)) : [],
    xpBySubject: cleanXpBySubject(g.xpBySubject),
    xpDays: cleanXpDays(g.xpDays),
  };
}

function cleanXpBySubject(raw: unknown): Record<string, number> | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const out: Record<string, number> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    const n = Number(v);
    if (k && Number.isFinite(n) && n > 0) out[k] = Math.round(n);
  }
  return out;
}

/** KONAN V2 : ajoute des XP au total d'une matière (statistiques de la matière). */
export function addSubjectXp(map: Record<string, number> | undefined, subjectKey: string, gained: number): Record<string, number> | undefined {
  if (!subjectKey || !(gained > 0)) return map;
  return { ...(map || {}), [subjectKey]: (map?.[subjectKey] || 0) + Math.round(gained) };
}

/** XP par matière et par jour (statistiques en XP, 2026-12-26) : jours gardés. */
export const XP_DAYS_KEEP = 120;
const YMD_RE = /^\d{4}-\d{2}-\d{2}$/;
export type XpDays = Record<string, Record<string, number>>;

/** Ajoute des XP au jour `now` d'une matière ; retire les jours de plus de XP_DAYS_KEEP jours. */
export function addDayXp(map: XpDays | undefined, subjectKey: string, gained: number, now: Date = new Date()): XpDays | undefined {
  if (!subjectKey || !(gained > 0)) return map;
  const day = ymdLocal(now);
  const cut = ymdLocal(new Date(now.getFullYear(), now.getMonth(), now.getDate() - XP_DAYS_KEEP));
  const out: XpDays = {};
  for (const [key, days] of Object.entries(map || {})) {
    const kept = Object.entries(days).filter(([d]) => d > cut);
    if (kept.length) out[key] = Object.fromEntries(kept);
  }
  out[subjectKey] = { ...(out[subjectKey] || {}), [day]: (out[subjectKey]?.[day] || 0) + Math.round(gained) };
  return out;
}

function cleanXpDays(raw: unknown): XpDays | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const out: XpDays = {};
  for (const [key, days] of Object.entries(raw as Record<string, unknown>)) {
    if (!key || !days || typeof days !== 'object') continue;
    const kept: Record<string, number> = {};
    for (const [d, v] of Object.entries(days as Record<string, unknown>)) {
      const n = Number(v);
      if (YMD_RE.test(d) && Number.isFinite(n) && n > 0) kept[d] = Math.round(n);
    }
    if (Object.keys(kept).length) out[key] = kept;
  }
  return out;
}

/** Deux appareils : pour chaque matière et chaque jour, le plus grand nombre (comme le total d'XP). */
function mergeXpDays(a?: XpDays, b?: XpDays): XpDays | undefined {
  if (!a && !b) return undefined;
  const out: XpDays = {};
  for (const src of [b || {}, a || {}]) {
    for (const [key, days] of Object.entries(src)) {
      const m = (out[key] ||= {});
      for (const [d, v] of Object.entries(days)) m[d] = Math.max(v, m[d] || 0);
    }
  }
  return out;
}

/** XP d'une matière jour par jour, du plus ancien à aujourd'hui (`days` jours). */
export function subjectXpByDay(map: XpDays | undefined, subjectKey: string, days: number, today: Date = new Date()): number[] {
  const m = map?.[subjectKey] || {};
  const out: number[] = [];
  for (let i = days - 1; i >= 0; i--) out.push(m[ymdLocal(new Date(today.getFullYear(), today.getMonth(), today.getDate() - i))] || 0);
  return out;
}

/** XP de chaque matière sur les `days` derniers jours (aujourd'hui compris). */
export function xpBySubjectLastDays(map: XpDays | undefined, days: number, today: Date = new Date()): Record<string, number> {
  const cut = ymdLocal(new Date(today.getFullYear(), today.getMonth(), today.getDate() - days));
  const out: Record<string, number> = {};
  for (const [key, m] of Object.entries(map || {})) {
    let sum = 0;
    for (const [d, v] of Object.entries(m)) if (d > cut) sum += v;
    if (sum > 0) out[key] = sum;
  }
  return out;
}

// ---------------------------------------------------------------------------
// ÉTAPE 2 : ÉNERGIE ⚡ ET SÉRIES D'EXERCICES (icône ronde)
// ---------------------------------------------------------------------------
/** 25 ⚡ au départ ; une série coûte 5 ⚡ en Gratuit ; Pro et Plus : illimité. */
export const ENERGY_MAX = 25;
export const ENERGY_COST = 5;
/** Recharge progressive : 1 ⚡ toutes les 55 min 12 s, donc 5 ⚡ (une série) toutes les 4 h 36 et le plein en 23 h. */
export const ENERGY_FULL_MS = 23 * 60 * 60 * 1000;
export const ENERGY_UNIT_MS = ENERGY_FULL_MS / ENERGY_MAX;
/** XP d'une série de 10 QCM : 15, puis le double à chaque série enchaînée, plafonné à 120. */
export const SERIES_BASE_XP = 15;
export const SERIES_MAX_XP = 120;
/** Au-delà de 30 minutes de pause (ou le lendemain), le doublement repart à 15 XP. */
export const SERIES_CHAIN_GAP_MS = 30 * 60 * 1000;
export const SERIES_LENGTH = 10;

export function hasUnlimitedEnergy(planTier?: string): boolean {
  return planTier === 'pro' || planTier === 'plus';
}

/** Énergie disponible maintenant, et heure du prochain ⚡ et du plein (null si déjà plein). */
export function energyNow(g0: GamificationState | undefined, now: Date = new Date()): { energy: number; nextUnitAt: number | null; fullAt: number | null } {
  const g = gamificationOf(g0);
  if (g.energy === undefined || !g.energyAt) return { energy: ENERGY_MAX, nextUnitAt: null, fullAt: null };
  const at = Date.parse(g.energyAt) || now.getTime();
  const units = Math.max(0, Math.floor((now.getTime() - at) / ENERGY_UNIT_MS));
  const energy = Math.min(ENERGY_MAX, g.energy + units);
  if (energy >= ENERGY_MAX) return { energy, nextUnitAt: null, fullAt: null };
  const nextUnitAt = at + (units + 1) * ENERGY_UNIT_MS;
  return { energy, nextUnitAt, fullAt: nextUnitAt + (ENERGY_MAX - energy - 1) * ENERGY_UNIT_MS };
}

/** Coffre des quêtes du jour : énergie offerte (+N ⚡ ou le plein), même calcul que le serveur. */
export function grantEnergy(g0: GamificationState | undefined, amount: number | 'full', now: Date = new Date()): GamificationState {
  const g = gamificationOf(g0);
  const { energy } = energyNow(g, now);
  const next = amount === 'full' ? ENERGY_MAX : Math.min(ENERGY_MAX, energy + Math.max(0, Math.round(amount)));
  return { ...g, energy: next, energyAt: now.toISOString(), updatedAt: now.toISOString() };
}

/** Dépense l'énergie d'une série (au lancement). Null si pas assez d'énergie. */
export function spendEnergy(g0: GamificationState | undefined, planTier: string | undefined, now: Date = new Date()): GamificationState | null {
  const g = gamificationOf(g0);
  if (hasUnlimitedEnergy(planTier)) return g;
  const { energy } = energyNow(g, now);
  if (energy < ENERGY_COST) return null;
  // On garde la recharge déjà entamée : l'heure de référence avance d'un nombre entier de ⚡
  let energyAt = now.getTime();
  if (g.energy !== undefined && g.energyAt && energy < ENERGY_MAX) {
    const at = Date.parse(g.energyAt) || now.getTime();
    energyAt = at + Math.floor((now.getTime() - at) / ENERGY_UNIT_MS) * ENERGY_UNIT_MS;
  }
  return { ...g, energy: energy - ENERGY_COST, energyAt: new Date(energyAt).toISOString(), updatedAt: now.toISOString() };
}

/**
 * Niveaux des séries enchaînées : plus d'XP, plus de questions, plus difficiles, moins de temps par question.
 * Le temps écoulé avant la fin = série perdue (rien de gagné, retour au niveau 1).
 */
export const SERIES_LEVELS = [
  { level: 1, xp: 15, questions: 10, seconds: 5 * 60 },
  { level: 2, xp: 30, questions: 15, seconds: 7 * 60 },
  { level: 3, xp: 60, questions: 20, seconds: 8 * 60 + 30 },
  { level: 4, xp: 120, questions: 30, seconds: 10 * 60 },
] as const;
export type SeriesLevel = (typeof SERIES_LEVELS)[number];
export function seriesLevelFor(chainIndex: number): SeriesLevel {
  return SERIES_LEVELS[Math.max(0, Math.min(SERIES_LEVELS.length - 1, chainIndex))];
}

/** XP de base et niveau de la prochaine série (selon l'enchaînement en cours). */
export function nextSeriesBaseXp(g0: GamificationState | undefined, startedAt: Date = new Date()): { base: number; chainIndex: number; level: SeriesLevel } {
  const g = gamificationOf(g0);
  const chain = g.seriesChain;
  let chainIndex = 0;
  if (chain?.lastEndAt && chain.count >= 0) {
    const last = new Date(chain.lastEndAt);
    const sameDay = ymdLocal(last) === ymdLocal(startedAt);
    if (sameDay && startedAt.getTime() - last.getTime() <= SERIES_CHAIN_GAP_MS) chainIndex = chain.count + 1;
  }
  const level = seriesLevelFor(chainIndex);
  return { base: level.xp, chainIndex, level };
}

/** Série perdue (temps écoulé ou abandon) : rien de gagné, l'enchaînement repart au niveau 1. */
export function loseSeries(g0: GamificationState | undefined, reason: string, now: Date = new Date()): GamificationState {
  const g = gamificationOf(g0);
  return {
    ...g,
    seriesChain: { count: -1, lastEndAt: now.toISOString() },
    history: pushEvents(g.history, [{ at: now.toISOString(), kind: 'xp', amount: 0, reason }]),
    updatedAt: now.toISOString(),
  };
}

/**
 * Pénalité par faute : elle double avec le niveau, comme les XP (1, 2, 4 puis 8 XP par faute),
 * pour qu'une faute coûte autant au niveau 4 qu'au niveau 1, en proportion.
 */
export function mistakePenalty(chainIndex: number): number {
  return seriesLevelFor(chainIndex).xp / SERIES_LEVELS[0].xp;
}

/**
 * XP déjà comptés PAR LE SERVEUR (ex. victoire à la Course aux Questions, arbitrée et versée côté serveur) :
 * on les ajoute au total de l'élève et à son historique, SANS événement de ligue (sinon ils compteraient deux fois).
 */
export function addServerXp(g0: GamificationState | undefined, amount: number, reason: string, now: Date = new Date()): GamificationState {
  const g = gamificationOf(g0);
  const xp = Math.max(0, Math.round(amount));
  if (!xp) return g;
  return {
    ...g,
    xp: g.xp + xp,
    history: pushEvents(g.history, [{ at: now.toISOString(), kind: 'xp', amount: xp, reason }]),
    updatedAt: now.toISOString(),
  };
}

/** Fin d'une série : XP = base − pénalité par faute (jamais sous 0). */
export function finishSeries(
  g0: GamificationState | undefined,
  mistakes: number,
  startedAt: Date,
  now: Date = new Date(),
  total: number = SERIES_LENGTH,
): { gamification: GamificationState; gained: number; base: number } {
  const g = gamificationOf(g0);
  const { base, chainIndex } = nextSeriesBaseXp(g, startedAt);
  const gained = Math.max(0, base - Math.max(0, Math.round(mistakes)) * mistakePenalty(chainIndex));
  const event: GamificationEvent = {
    at: now.toISOString(), kind: 'xp', amount: gained,
    reason: `Série niveau ${seriesLevelFor(chainIndex).level} (${Math.max(0, total - mistakes)}/${total})`,
  };
  const leagueEvent: LeagueEvent = {
    id: `S_${now.getTime().toString(36)}_${Math.random().toString(36).slice(2, 8)}`,
    kind: 'series', amount: gained, at: now.getTime(),
    level: seriesLevelFor(chainIndex).level, questions: total, mistakes: Math.max(0, Math.round(mistakes)),
    seconds: Math.max(0, Math.round((now.getTime() - startedAt.getTime()) / 1000)),
  };
  return {
    gamification: {
      ...g,
      xp: g.xp + gained,
      pendingEvents: withPending(g, [leagueEvent]),
      seriesChain: { count: Math.min(chainIndex, SERIES_LEVELS.length - 1), lastEndAt: now.toISOString() },
      history: pushEvents(g.history, [event]),
      updatedAt: now.toISOString(),
    },
    gained,
    base,
  };
}

/** KONAN V2 : XP d'une mini-leçon (mêmes valeurs que api/_leagueRules.js). */
export const MINI_LESSON_XP_MIN = 4;
export const MINI_LESSON_XP_MAX = 12;
export function miniLessonBaseXp(firstTry: number, total: number): number {
  if (!total) return MINI_LESSON_XP_MIN;
  return MINI_LESSON_XP_MIN + Math.round(((MINI_LESSON_XP_MAX - MINI_LESSON_XP_MIN) * Math.max(0, Math.min(total, firstTry))) / total);
}

/**
 * XP vraiment comptés pour une mini-leçon (même calcul que api/_leagueRules.js) : 4 à 12 selon les étapes
 * réussies du premier coup, × la bougie (1 à 3 matières aujourd'hui). 0 si elle est déjà faite aujourd'hui
 * ou si elle fait partie d'une séance du planning (la séance donne ses XP à la fin).
 * Fondateur 2026-12-26 : c'est ce chiffre qui s'affiche à la fin de la mini-leçon (« les vrais XP comptés »).
 */
export interface MiniLessonXp {
  gained: number;
  base: number;
  multiplier: number;
  reason: 'counted' | 'already_today' | 'in_session';
}
export function miniLessonXp(info: { total: number; firstTry: number; inSession: boolean; multiplier: number; firstTimeToday: boolean }): MiniLessonXp {
  const multiplier = Math.max(1, Math.min(3, Math.round(info.multiplier) || 1));
  const base = miniLessonBaseXp(info.firstTry, info.total);
  if (info.inSession) return { gained: 0, base, multiplier, reason: 'in_session' };
  if (!info.firstTimeToday) return { gained: 0, base, multiplier, reason: 'already_today' };
  return { gained: base * multiplier, base, multiplier, reason: 'counted' };
}

/**
 * Mini-leçon validée : envoyée au serveur, qui allume la bougie et compte les XP (×1, ×2 ou ×3 selon le
 * nombre de matières différentes du jour). Ici : estimation affichée tout de suite (le serveur fait foi).
 * `inSession` : mini-leçon d'une séance du planning (XP déjà donnés par la séance) → bougie seulement.
 */
export function awardMiniLesson(
  g0: GamificationState | undefined,
  info: { subjectKey: string; pointId: string; total: number; firstTry: number; seconds: number; inSession: boolean; multiplier: number; firstTimeToday: boolean },
  now: Date = new Date(),
): { gamification: GamificationState; gained: number } {
  const g = gamificationOf(g0);
  const { gained, multiplier: mult } = miniLessonXp(info);
  const leagueEvent: LeagueEvent = {
    id: `M_${now.getTime().toString(36)}_${Math.random().toString(36).slice(2, 8)}`,
    kind: 'minilesson',
    amount: gained,
    at: now.getTime(),
    subjectKey: info.subjectKey,
    pointId: info.pointId,
    total: info.total,
    firstTry: info.firstTry,
    seconds: Math.max(0, Math.round(info.seconds)),
    inSession: info.inSession,
  };
  const history = gained > 0
    ? pushEvents(g.history, [{ at: now.toISOString(), kind: 'xp', amount: gained, reason: `Mini-leçon (${info.firstTry}/${info.total})${mult > 1 ? ` · bougie ×${mult}` : ''}` }])
    : g.history;
  return {
    gamification: {
      ...g,
      xp: g.xp + gained,
      history,
      pendingEvents: withPending(g, [leagueEvent]),
      xpBySubject: addSubjectXp(g.xpBySubject, info.subjectKey, gained),
      xpDays: addDayXp(g.xpDays, info.subjectKey, gained, now),
      updatedAt: now.toISOString(),
    },
    gained,
  };
}

/**
 * KONAN V2 : test de déblocage réussi (≥ 80 %). 1 XP par bonne réponse ; le serveur revérifie
 * le score, la durée et enregistre le chapitre débloqué.
 */
export function awardUnlockTest(
  g0: GamificationState | undefined,
  info: { subjectKey: string; chapterId: string; total: number; correct: number; seconds: number },
  now: Date = new Date(),
): { gamification: GamificationState; gained: number } {
  const g = gamificationOf(g0);
  const gained = Math.max(0, Math.round(info.correct));
  const leagueEvent: LeagueEvent = {
    id: `U_${now.getTime().toString(36)}_${Math.random().toString(36).slice(2, 8)}`,
    kind: 'unlock',
    amount: gained,
    at: now.getTime(),
    subjectKey: info.subjectKey,
    chapterId: info.chapterId,
    total: info.total,
    correct: info.correct,
    seconds: Math.max(0, Math.round(info.seconds)),
  };
  return {
    gamification: {
      ...g,
      xp: g.xp + gained,
      history: pushEvents(g.history, [{ at: now.toISOString(), kind: 'xp', amount: gained, reason: `Test de déblocage réussi (${info.correct}/${info.total})` }]),
      pendingEvents: withPending(g, [leagueEvent]),
      xpBySubject: addSubjectXp(g.xpBySubject, info.subjectKey, gained),
      xpDays: addDayXp(g.xpDays, info.subjectKey, gained, now),
      updatedAt: now.toISOString(),
    },
    gained,
  };
}

/** XP d'une séance terminée selon sa durée (palier le plus proche de 25, 45, 75 ou 120 min). */
export function lessonXp(durationMinutes: number): number {
  const m = Number(durationMinutes) || 25;
  if (m < 35) return 35;
  if (m < 60) return 50;
  if (m < 98) return 90;
  return 140;
}

/** Chaque erreur d'une séance (réponse fausse, rattrapage compris) retire 1 XP. */
export const LESSON_MISTAKE_PENALTY = 1;

/** Nombre d'erreurs accepté (entier entre 0 et 500). */
export function cleanMistakes(mistakes: unknown): number {
  const n = Math.round(Number(mistakes));
  return Number.isFinite(n) ? Math.max(0, Math.min(500, n)) : 0;
}

/** XP d'une séance terminée, erreurs déduites (jamais sous 0). Séance au chronomètre : 0 erreur. */
export function lessonXpAfterMistakes(durationMinutes: number, mistakes?: number): number {
  return Math.max(0, lessonXp(durationMinutes) - cleanMistakes(mistakes) * LESSON_MISTAKE_PENALTY);
}

export function ymdLocal(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function pushEvents(history: GamificationEvent[], events: GamificationEvent[]): GamificationEvent[] {
  return [...events.slice().reverse(), ...history].slice(0, MAX_HISTORY);
}

/** Clé d'une séance récompensée : une même séance ne rapporte qu'une fois par jour. */
export function sessionKey(s: Pick<StudySession, 'id' | 'completedAt' | 'date'>): string {
  const day = s.completedAt ? ymdLocal(new Date(s.completedAt)) : s.date;
  return `${s.id}_${day}`;
}

/**
 * Séances terminées récemment (moins de 6 h) et pas encore récompensées : XP gagnés.
 * Renvoie l'état mis à jour et le total gagné (0 si rien de nouveau).
 */
export function awardCompletedSessions(
  g0: GamificationState | undefined,
  sessions: StudySession[],
  now: Date = new Date(),
): { gamification: GamificationState; gained: number; sessions: StudySession[] } {
  const g = gamificationOf(g0);
  const done = new Set(g.awardedKeys);
  const rewarded: StudySession[] = [];
  const events: GamificationEvent[] = [];
  const league: LeagueEvent[] = [];
  let gained = 0;
  for (const s of sessions || []) {
    if (!s?.completed || !s.completedAt) continue;
    const at = Date.parse(s.completedAt);
    if (!Number.isFinite(at) || now.getTime() - at > 6 * 60 * 60 * 1000 || at - now.getTime() > 5 * 60 * 1000) continue;
    const key = sessionKey(s);
    if (done.has(key)) continue;
    done.add(key);
    // Devoir rendu hors temps : la séance compte comme faite, mais ne rapporte aucun XP
    if (s.noXp) {
      rewarded.push(s);
      events.push({ at: now.toISOString(), kind: 'xp', amount: 0, reason: 'Devoir rendu hors temps : pas de XP' });
      continue;
    }
    const mistakes = cleanMistakes(s.mistakes);
    const xp = lessonXpAfterMistakes(s.durationMinutes, mistakes);
    gained += xp;
    rewarded.push(s);
    const errors = mistakes ? `, ${mistakes} erreur${mistakes > 1 ? 's' : ''} : −${mistakes * LESSON_MISTAKE_PENALTY} XP` : '';
    events.push({ at: now.toISOString(), kind: 'xp', amount: xp, reason: `Séance terminée (${s.durationMinutes} min${errors})` });
    league.push({ id: `L_${key}`, kind: 'lesson', amount: xp, at, durationMinutes: s.durationMinutes, mistakes });
  }
  // Séance comptée même à 0 XP (beaucoup d'erreurs) : elle ne doit pas être récompensée une 2e fois
  if (!rewarded.length) return { gamification: g, gained: 0, sessions: [] };
  return {
    gamification: {
      ...g,
      xp: g.xp + gained,
      awardedKeys: [...done].slice(-MAX_KEYS),
      history: pushEvents(g.history, events),
      pendingEvents: withPending(g, league),
      updatedAt: now.toISOString(),
    },
    gained,
    sessions: rewarded,
  };
}

/**
 * Fusion entre deux appareils (ou appareil ↔ compte) :
 * - XP : le plus grand total ; séances récompensées réunies (jamais deux fois les XP d'une même séance) ;
 * - historique : réuni, sans doublon, du plus récent au plus ancien.
 */
export function mergeGamification(local?: Partial<GamificationState> | null, cloud?: Partial<GamificationState> | null): GamificationState | undefined {
  if (!local && !cloud) return undefined;
  if (!cloud) return gamificationOf(local);
  if (!local) return gamificationOf(cloud);
  const a = gamificationOf(local);
  const b = gamificationOf(cloud);
  const time = (iso?: string) => Date.parse(iso || '') || 0;
  const seen = new Set<string>();
  const history = [...a.history, ...b.history]
    .filter((e) => {
      const k = `${e.at}|${e.kind}|${e.amount}|${e.reason}`;
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    })
    .sort((x, y) => time(y.at) - time(x.at))
    .slice(0, MAX_HISTORY);
  return {
    xp: Math.max(a.xp, b.xp),
    awardedKeys: [...new Set([...b.awardedKeys, ...a.awardedKeys])].slice(-MAX_KEYS),
    history,
    updatedAt: time(a.updatedAt) >= time(b.updatedAt) ? a.updatedAt : b.updatedAt,
    // Énergie : la dernière dépense fait foi (jamais de recharge gratuite en changeant d'appareil)
    ...(time(a.energyAt) >= time(b.energyAt)
      ? (a.energyAt ? { energy: a.energy, energyAt: a.energyAt } : {})
      : { energy: b.energy, energyAt: b.energyAt }),
    seriesChain: time(a.seriesChain?.lastEndAt) >= time(b.seriesChain?.lastEndAt) ? a.seriesChain : b.seriesChain,
    // Gains pas encore confirmés par la ligue : réunis (le serveur ignore ceux qu'il a déjà comptés)
    pendingEvents: withPending(a, b.pendingEvents || []),
    // XP par matière : le plus grand total de chaque matière (comme le total d'XP)
    xpBySubject: mergeMax(a.xpBySubject, b.xpBySubject),
    xpDays: mergeXpDays(a.xpDays, b.xpDays),
  };
}

function mergeMax(a?: Record<string, number>, b?: Record<string, number>): Record<string, number> | undefined {
  if (!a && !b) return undefined;
  const out: Record<string, number> = { ...(b || {}) };
  for (const [k, v] of Object.entries(a || {})) out[k] = Math.max(v, out[k] || 0);
  return out;
}
