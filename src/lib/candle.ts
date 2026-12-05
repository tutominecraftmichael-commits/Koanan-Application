/**
 * KONAN V2 — Bougie bleue de la journée et série (jours où la bougie a été allumée).
 *
 * État de la bougie = nombre de matières DIFFÉRENTES où l'élève a validé une mini-leçon aujourd'hui :
 *   0 éteinte (fumée) · 1 étincelle · 2 flamme · 3 et plus grande flamme.
 * Remise à zéro à minuit, ne baisse jamais pendant la journée.
 *
 * Lot A : tenue sur ce téléphone. Lot B : comptée et vérifiée par le serveur (XP ×1/×2/×3).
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

function dayBefore(ymd: string): string {
  const [y, m, d] = ymd.split('-').map(Number);
  return localYmd(new Date(y, m - 1, d - 1));
}

export function getCandleSnapshot(uid: string): CandleSnapshot {
  const log = readLog(uid);
  const today = localYmd();
  const subjectsToday = (log[today] || []).length;
  const litToday = subjectsToday > 0;
  let streak = 0;
  let cursor = litToday ? today : dayBefore(today);
  while ((log[cursor] || []).length > 0) {
    streak += 1;
    cursor = dayBefore(cursor);
  }
  return { level: Math.min(3, subjectsToday) as CandleLevel, subjectsToday, streak, litToday };
}

/** Une mini-leçon validée dans cette matière : la bougie monte d'un cran si la matière est nouvelle aujourd'hui. */
export function recordCandleActivity(uid: string, subjectKey: string): { before: CandleLevel; after: CandleLevel } {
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
    window.dispatchEvent(new CustomEvent(CANDLE_EVENT, { detail: { before, after } }));
  } catch {
    // pas de fenêtre (tests)
  }
  return { before, after };
}
