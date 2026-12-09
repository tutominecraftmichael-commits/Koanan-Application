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

/** « 8h30 » (affichage). */
export function hourLabel(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h}h${String(m).padStart(2, '0')}` : `${h}h`;
}

/**
 * Place une séance de révision de `duration` minutes dans les heures libres d'un jour :
 * de préférence après `preferAfter` (fin des cours), jamais collée à un cours (`margin`), entre
 * `dayStart` et `dayEnd`. Renvoie null si rien ne tient.
 */
export function placeRevision(
  busy: Interval[],
  duration: number,
  opts: { dayStart?: number; dayEnd?: number; preferAfter?: number; margin?: number; notBefore?: number } = {},
): Interval | null {
  const dayStart = Math.max(opts.dayStart ?? 7 * 60, opts.notBefore ?? 0);
  const dayEnd = opts.dayEnd ?? 21 * 60;
  const margin = opts.margin ?? 15;
  const preferAfter = opts.preferAfter ?? 16 * 60;
  const blocked = busy
    .map((b) => ({ start: b.start - margin, end: b.end + margin }))
    .sort((a, b) => a.start - b.start);
  // Heures libres de la journée
  const free: Interval[] = [];
  let cursor = dayStart;
  for (const b of blocked) {
    if (b.start > cursor) free.push({ start: cursor, end: Math.min(b.start, dayEnd) });
    cursor = Math.max(cursor, b.end);
    if (cursor >= dayEnd) break;
  }
  if (cursor < dayEnd) free.push({ start: cursor, end: dayEnd });
  const roundUp = (m: number) => Math.ceil(m / 5) * 5;
  const fit = (f: Interval, from: number) => {
    const start = roundUp(Math.max(f.start, from));
    return start + duration <= f.end ? { start, end: start + duration } : null;
  };
  for (const f of free) {
    const slot = fit(f, preferAfter);
    if (slot) return slot;
  }
  for (const f of free) {
    const slot = fit(f, f.start);
    if (slot) return slot;
  }
  return null;
}

/** Heures affichées par la grille : de la première heure de cours à la dernière (7 h – 18 h au moins). */
export function gridHours(intervals: Interval[]): { first: number; last: number } {
  let first = 7;
  let last = 18;
  for (const it of intervals) {
    first = Math.min(first, Math.floor(it.start / 60));
    last = Math.max(last, Math.ceil(it.end / 60));
  }
  return { first: Math.max(0, first), last: Math.min(24, last) };
}

/** Deux créneaux du même jour qui se chevauchent ? */
export function overlaps(a: Interval, b: Interval): boolean {
  return a.start < b.end && b.start < a.end;
}
