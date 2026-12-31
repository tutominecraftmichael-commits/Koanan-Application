/**
 * LE VRAI RYTHME DE L'ÉLÈVE (2026-12-31) : combien de minutes lui prend une mini-leçon.
 * Avant, 7 min 30 pour tout le monde : trop de mini-leçons le soir pour un élève lent, pas assez pour un rapide.
 * Médiane des 15 dernières mini-leçons (une leçon laissée ouverte pendant le repas ne compte pas).
 * Sert seulement à la taille du programme du soir, jamais affiché (les statistiques sont en XP).
 */
export const DEFAULT_LESSON_MINUTES = 7.5;
const KEY = (uid: string) => `konan_lesson_pace_v1_${uid}`;
const KEEP = 15;
/** Assez de mini-leçons pour y croire. */
const ENOUGH = 4;
const MIN_SECONDS = 60;
const MAX_SECONDS = 25 * 60;

/** Minutes par mini-leçon, entre 4 et 15. */
export function paceOf(seconds: number[]): number {
  const list = seconds.filter((s) => s >= MIN_SECONDS && s <= MAX_SECONDS).slice(-KEEP).sort((a, b) => a - b);
  if (list.length < ENOUGH) return DEFAULT_LESSON_MINUTES;
  const mid = Math.floor(list.length / 2);
  const median = list.length % 2 ? list[mid] : (list[mid - 1] + list[mid]) / 2;
  return Math.max(4, Math.min(15, Math.round((median / 60) * 2) / 2));
}

function read(uid: string): number[] {
  try {
    const p = JSON.parse(localStorage.getItem(KEY(uid)) || '[]');
    return Array.isArray(p) ? p.filter((n): n is number => typeof n === 'number') : [];
  } catch {
    return [];
  }
}

export function noteLessonPace(uid: string, seconds: number): void {
  if (!(seconds >= MIN_SECONDS && seconds <= MAX_SECONDS)) return;
  try { localStorage.setItem(KEY(uid), JSON.stringify([...read(uid), Math.round(seconds)].slice(-KEEP))); } catch { /* stockage plein */ }
}

export const lessonMinutes = (uid: string): number => paceOf(read(uid));
