/** Passage des réponses de l'accueil aux entrées du moteur de score (lib/burnout/burnoutScore). */
import {
  END_TIME_MINUTES, FACTOR_MAX, START_DELAY_MINUTES, schoolDayLoads,
  type BurnoutBreakdown, type BurnoutFactorId, type BurnoutInputs, type SchoolDayLoad,
} from '../../../lib/burnout/burnoutScore';
import type { ExtractedPdfSchedule } from '../../../types';
import type { HabitAnswers } from './HabitQuestions';

export type EdtFormat = 'scolaire' | 'lmd';

/** Semaine de cours de l'élève (étape 1) : lue sur la photo, ou horaires moyens saisis sans emploi du temps. */
export type SchoolWeek =
  | { mode: 'photo'; schedule: ExtractedPdfSchedule; format: EdtFormat; chosenClass?: string }
  | { mode: 'manual'; hoursPerDay: number; endMinutes: number };

export const DAY_NAMES = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];

/** Heures de cours par jour (sans emploi du temps : du lundi au vendredi, mêmes horaires chaque jour). */
export function weekLoads(week: SchoolWeek | null): SchoolDayLoad[] {
  if (!week) return [];
  if (week.mode === 'photo') return schoolDayLoads(week.schedule.slots);
  return [0, 1, 2, 3, 4].map((day) => ({
    day,
    hours: week.hoursPerDay,
    endMinutes: week.endMinutes,
    startMinutes: Math.max(0, week.endMinutes - Math.round(week.hoursPerDay * 60) - 120),
  }));
}

/** Heure habituelle de fin des cours (médiane des jours de cours), utile pour placer les révisions. */
export function usualSchoolEnd(loads: SchoolDayLoad[]): number | null {
  if (!loads.length) return null;
  const ends = loads.map((d) => d.endMinutes).sort((a, b) => a - b);
  return ends[Math.floor(ends.length / 2)];
}

/** Sans emploi du temps lu : journée de cours type d'un lycéen (7 h). */
export const DEFAULT_SCHOOL_HOURS = 7;

export function inputsFromAnswers(a: HabitAnswers, schoolHours: number): BurnoutInputs {
  return {
    sleepHours: a.sleepHours,
    endMinutes: END_TIME_MINUTES[a.endTime],
    revisionHours: a.revisionHours,
    schoolHours: schoolHours > 0 ? schoolHours : DEFAULT_SCHOOL_HOURS,
    pauseStyle: a.pauseStyle,
    decompressionMinutes: START_DELAY_MINUTES[a.startDelay],
  };
}

/** 1 ou 2 pistes d'optimisation quand le rythme est déjà sain (facteurs encore non nuls d'abord). */
export function optimisationTips(b: BurnoutBreakdown): string[] {
  const byFactor: Record<BurnoutFactorId, string> = {
    sleep: 'Vise 8 h de sommeil : c’est pendant la nuit que ta mémoire range ce que tu as appris.',
    late: 'Termine tes révisions avant 21 h 30 pour protéger ton sommeil.',
    load: 'Les jours où tu as beaucoup de cours, garde une révision courte et place le gros travail un jour plus léger.',
    pauses: 'Travaille par blocs avec des pauses régulières (25/5 ou 50/10) au lieu d’attendre la fatigue.',
    decompression: 'Fais une vraie pause de 45 min après les cours avant de t’y remettre.',
  };
  const order: BurnoutFactorId[] = (['sleep', 'late', 'load', 'pauses', 'decompression'] as BurnoutFactorId[])
    .filter((f) => b[f] > 0)
    .sort((x, y) => b[y] - b[x] || b[y] / FACTOR_MAX[y] - b[x] / FACTOR_MAX[x]);
  const tips = order.map((f) => byFactor[f]);
  if (tips.length < 2) tips.push('Commence chaque soir par la matière du cours du lendemain : c’est là que ta révision rapporte le plus.');
  return tips.slice(0, 2);
}
