/**
 * EDT professionnel (fondateur, 2026-12-09) : calculs de la grille de la semaine.
 * Heures en minutes depuis minuit ; jours 0 = lundi … 6 = dimanche (comme ClassSlot.dayOfWeek).
 */

export interface Interval { start: number; end: number }

export function toMinutes(hhmm: string): number | null {
  const m = /^(\d{1,2}):(\d{2})$/.exec(String(hhmm || '').trim());
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  return h >= 0 && h <= 23 && min >= 0 && min <= 59 ? h * 60 + min : null;
}

export function toHHMM(minutes: number): string {
  const m = Math.max(0, Math.min(24 * 60 - 1, Math.round(minutes)));
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
}

/** Deux créneaux du même jour qui se chevauchent ? */
export function overlaps(a: Interval, b: Interval): boolean {
  return a.start < b.end && b.start < a.end;
}
