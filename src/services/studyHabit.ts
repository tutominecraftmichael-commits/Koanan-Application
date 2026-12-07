/**
 * Heure habituelle de travail de l'élève (rappel du mode libre, fondateur 2026-12-07).
 *
 * Les jours sans séance à heure fixe, KONAN envoie un rappel « fais au moins une mini-leçon » : à 18 h au
 * début, puis à l'heure où l'élève travaille vraiment, apprise ici à chaque fin de séance (sur l'appareil).
 */
const KEY = 'konan_study_times_v1';
const MAX_SAMPLES = 14;
/** Il faut quelques séances avant de croire à une habitude. */
const MIN_SAMPLES = 3;
export const DEFAULT_REMINDER_TIME = '18:00';
/** Le rappel reste dans une plage raisonnable (pas à 6 h du matin ni à minuit). */
const EARLIEST = 8 * 60;
const LATEST = 21 * 60;

function readSamples(): number[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(raw) ? raw.filter((m) => typeof m === 'number' && m >= 0 && m < 24 * 60) : [];
  } catch {
    return [];
  }
}

/** Fin d'une séance : on note l'heure (minutes depuis minuit) à laquelle l'élève a travaillé. */
export function rememberStudyMoment(now: Date = new Date()): void {
  try {
    const samples = [...readSamples(), now.getHours() * 60 + now.getMinutes()].slice(-MAX_SAMPLES);
    localStorage.setItem(KEY, JSON.stringify(samples));
  } catch {
    // stockage bloqué : le rappel reste à 18 h
  }
}

/** « HH:MM » du rappel : 18 h tant qu'on ne connaît pas l'élève, puis son heure médiane (au quart d'heure). */
export function usualStudyTime(): string {
  const samples = readSamples();
  if (samples.length < MIN_SAMPLES) return DEFAULT_REMINDER_TIME;
  const sorted = [...samples].sort((a, b) => a - b);
  const median = sorted[Math.floor(sorted.length / 2)];
  const minutes = Math.max(EARLIEST, Math.min(LATEST, Math.round(median / 15) * 15));
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
}
