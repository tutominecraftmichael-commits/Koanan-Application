/**
 * KONAN V2 — Bougie bleue de la journée et série (jours où la bougie a été allumée).
 *
 * État de la bougie = nombre de matières DIFFÉRENTES où l'élève a validé une mini-leçon aujourd'hui :
 *   0 éteinte (fumée) · 1 étincelle · 2 flamme · 3 et plus grande flamme.
 * Remise à zéro à minuit, ne baisse jamais pendant la journée.
 *
 * Le SERVEUR fait foi (api/_leagueRules.js : bougie, série et XP ×1/×2/×3). Ce téléphone garde une copie
 * pour allumer la bougie tout de suite, même hors ligne ; la réponse de la ligue la corrige ensuite.
 */
import { localYmd } from './curriculum/reviewMemory';

export type CandleLevel = 0 | 1 | 2 | 3;

export interface CandleSnapshot {
  level: CandleLevel;
  subjectsToday: number;
  /** Jours d'affilée avec la bougie allumée (aujourd'hui compris s'il est allumé, sinon jusqu'à hier). */
  streak: number;
  litToday: boolean;
}

type CandleLog = Record<string, string[]>; // AAAA-MM-JJ -> matières du jour

const KEY = (uid: string) => `konan_v2_candle_${uid}`;
export const CANDLE_EVENT = 'konan-candle-changed';

function readLog(uid: string): CandleLog {
  try {
    const raw = localStorage.getItem(KEY(uid));
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

/** Matières validées par jour (AAAA-MM-JJ -> clés de matières), pour l'organisation des séances. */
export function getCandleHistory(uid: string): CandleLog {
  return readLog(uid);
}

function dayBefore(ymd: string): string {
  const [y, m, d] = ymd.split('-').map(Number);
  return localYmd(new Date(y, m - 1, d - 1));
}

/** Bougie renvoyée par le serveur de la ligue (board.candle). */
export interface ServerCandle {
  dayKey: string;
  level: number;
  subjectsToday: number;
  litToday: boolean;
  streak: number;
  bestStreak?: number;
}
const SERVER_KEY = (uid: string) => `konan_v2_candle_server_${uid}`;

function readServer(uid: string): (ServerCandle & { savedDay: string }) | null {
  try {
    const raw = localStorage.getItem(SERVER_KEY(uid));
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && typeof parsed.streak === 'number' ? parsed : null;
  } catch {
    return null;
  }
}

/** Réponse de la ligue : la série et la bougie du serveur deviennent la référence. */
export function adoptServerCandle(uid: string, server: ServerCandle | null | undefined): void {
  if (!server || typeof server.streak !== 'number') return;
  try {
    localStorage.setItem(SERVER_KEY(uid), JSON.stringify({ ...server, savedDay: localYmd() }));
  } catch {
    return;
  }
  try {
    window.dispatchEvent(new CustomEvent(CANDLE_EVENT, { detail: { fromServer: true } }));
  } catch {
    // pas de fenêtre (tests)
  }
}

export function getCandleSnapshot(uid: string): CandleSnapshot {
  const log = readLog(uid);
  const today = localYmd();
  const localSubjects = (log[today] || []).length;
  let localStreak = 0;
  let cursor = localSubjects > 0 ? today : dayBefore(today);
  while ((log[cursor] || []).length > 0) {
    localStreak += 1;
    cursor = dayBefore(cursor);
  }
  // Copie du serveur reçue aujourd'hui : sa série fait foi ; les mini-leçons pas encore envoyées comptent déjà
  const server = readServer(uid);
  const serverToday = server && server.savedDay === today ? server : null;
  const subjectsToday = Math.max(localSubjects, serverToday?.litToday ? serverToday.subjectsToday : 0);
  const litToday = subjectsToday > 0;
  let streak = localStreak;
  if (serverToday) {
    streak = serverToday.streak;
    // Bougie allumée sur ce téléphone mais pas encore comptée par le serveur : la série d'aujourd'hui est acquise
    if (litToday && !serverToday.litToday) streak += 1;
  }
  return { level: Math.min(3, subjectsToday) as CandleLevel, subjectsToday, streak, litToday };
}

/** Record de série (copie du serveur, sinon la série actuelle). */
export function getBestStreak(uid: string): number {
  const server = readServer(uid);
  return Math.max(Number(server?.bestStreak) || 0, getCandleSnapshot(uid).streak);
}

/** Jours où la bougie a été allumée (AAAA-MM-JJ) : historique de ce téléphone + jours de la série en cours. */
export function litDays(uid: string): Set<string> {
  const log = readLog(uid);
  const days = new Set(Object.keys(log).filter((d) => (log[d] || []).length > 0));
  const snap = getCandleSnapshot(uid);
  let cursor = snap.litToday ? localYmd() : dayBefore(localYmd());
  for (let i = 0; i < snap.streak; i++) {
    days.add(cursor);
    cursor = dayBefore(cursor);
  }
  return days;
}

/** Mini-leçon déjà faite aujourd'hui ? (refaite le même jour : bougie seulement, pas d'XP) */
const POINTS_KEY = (uid: string) => `konan_v2_points_today_${uid}`;

/** Mini-leçons validées aujourd'hui (plan de révision d'un devoir : objectif du jour). */
export function pointsDoneToday(uid: string): string[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(POINTS_KEY(uid)) || 'null');
    return parsed && parsed.day === localYmd() && Array.isArray(parsed.ids) ? parsed.ids : [];
  } catch {
    return [];
  }
}
export function markPointDoneToday(uid: string, pointId: string): boolean {
  const today = localYmd();
  let data: { day: string; ids: string[] } = { day: today, ids: [] };
  try {
    const parsed = JSON.parse(localStorage.getItem(POINTS_KEY(uid)) || 'null');
    if (parsed && parsed.day === today && Array.isArray(parsed.ids)) data = parsed;
  } catch {
    // illisible : on repart du jour
  }
  const first = !data.ids.includes(pointId);
  if (first) {
    data.ids = [...data.ids, pointId].slice(-200);
    try { localStorage.setItem(POINTS_KEY(uid), JSON.stringify(data)); } catch { /* stockage plein */ }
  }
  return first;
}

/**
 * Une mini-leçon validée dans cette matière : la bougie monte d'un cran si la matière est nouvelle aujourd'hui.
 * `silent` : pas d'animation (leçon d'essai recopiée dans le nouveau compte, la bougie s'est déjà allumée à l'écran).
 */
export function recordCandleActivity(uid: string, subjectKey: string, silent = false): { before: CandleLevel; after: CandleLevel } {
  const before = getCandleSnapshot(uid).level;
  const log = readLog(uid);
  const today = localYmd();
  const list = log[today] || [];
  if (!list.includes(subjectKey)) log[today] = [...list, subjectKey];
  // On garde un peu plus d'un an d'historique
  const keys = Object.keys(log).sort();
  for (const k of keys.slice(0, Math.max(0, keys.length - 400))) delete log[k];
  try {
    localStorage.setItem(KEY(uid), JSON.stringify(log));
  } catch {
    // stockage plein : la bougie du jour reste affichée jusqu'au rechargement
  }
  const after = getCandleSnapshot(uid).level;
  try {
    window.dispatchEvent(new CustomEvent(CANDLE_EVENT, { detail: silent ? {} : { before, after } }));
  } catch {
    // pas de fenêtre (tests)
  }
  return { before, after };
}
