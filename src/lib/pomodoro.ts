/**
 * Découpage Pomodoro d'une séance (2026-12-01, audit du fondateur : « 75 min de cours, ça n'a aucun sens
 * d'écrire Pomodoro 25 min »). Une séance Pomodoro = des blocs de 25 min de travail séparés par 5 min de pause,
 * DANS la durée prévue au planning :
 *   25 min → 25 de travail ;  45 min → 25 + pause 5 + 15 ;  75 min → 25 + 5 + 25 + 5 + 15.
 * Le dernier bloc garde le reste (30 min au plus).
 */
export const POMODORO_WORK_MIN = 25;
export const POMODORO_BREAK_MIN = 5;

export interface PomodoroPlan {
  /** Minutes de vrai travail sur toute la séance */
  workMinutes: number;
  /** Pauses : déclenchées quand le travail cumulé atteint ces minutes */
  breaksAtWorkMinutes: number[];
}

export function pomodoroPlan(sessionMinutes: number): PomodoroPlan {
  let rest = Math.max(1, Math.round(Number(sessionMinutes) || POMODORO_WORK_MIN));
  let work = 0;
  const breaks: number[] = [];
  while (rest > POMODORO_WORK_MIN + POMODORO_BREAK_MIN) {
    work += POMODORO_WORK_MIN;
    breaks.push(work);
    rest -= POMODORO_WORK_MIN + POMODORO_BREAK_MIN;
  }
  return { workMinutes: work + rest, breaksAtWorkMinutes: breaks };
}
