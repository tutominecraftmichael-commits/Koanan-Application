/**
 * Soirée de travail en minutes réelles (fondateur, 2026-12-13).
 *
 * Problème : une mini-leçon dure 4 à 5 min, donc un élève qui a 50 min de travail ce soir finissait son
 * programme en 25 min, puis enchaînait les nouvelles leçons et avalait un chapitre d'un coup.
 * Règle (« option A ») :
 * - le programme du soir se compte aussi en MINUTES de vrai travail (chrono studyChrono) ;
 * - mini-leçons prévues finies avant la fin du temps : entraînement du soir (ce qui a été vu aujourd'hui,
 *   sans la fiche, et les erreurs). Aucune nouvelle mini-leçon ne s'ouvre ce soir-là ;
 * - une ligne du programme finie : pas de nouvelle leçon dans cette matière, on passe à la ligne suivante.
 * Les mini-leçons déjà faites restent ouvertes (réviser), et la règle ne joue que les soirs de semaine
 * avec un rythme validé (le week-end et sans rythme : rien ne change).
 */
import type { QuestProgress } from './dailyQuests';

/** Ouvre l'entraînement du soir, ou explique pourquoi une nouvelle leçon attend demain (detail : EveningRequest). */
export const EVENING_EVENT = 'konan-evening-practice';

export type EveningPhase = 'none' | 'lessons' | 'practice' | 'finished';

export interface EveningRequest {
  kind: 'practice' | 'blocked';
  /** Leçon refusée : explication montrée à l'élève. */
  text?: string;
  /** Leçon refusée : l'entraînement du soir est proposé (il reste du temps). */
  canPractice?: boolean;
}

/** Où en est la soirée : leçons à faire, entraînement (temps restant), ou soirée finie. */
export function eveningPhase(progress: Pick<QuestProgress, 'completed'>[], goalMinutes: number | null, minutes: number): EveningPhase {
  if (!goalMinutes || !progress.length) return 'none';
  if (progress.some((q) => !q.completed)) return 'lessons';
  return minutes < goalMinutes ? 'practice' : 'finished';
}

/**
 * Nouvelle mini-leçon (jamais faite) dans la matière `cardKey` : refusée ce soir ? Renvoie le message à
 * montrer, ou null si elle peut s'ouvrir. Une matière avec un devoir proche n'est jamais bloquée.
 */
export function blockedNewLesson(
  progress: Pick<QuestProgress, 'completed' | 'subjectKey' | 'title' | 'reason'>[],
  phase: EveningPhase,
  cardKey: string,
  minutesLeft: number,
): EveningRequest | null {
  if (phase === 'none') return null;
  if (progress.some((q) => q.subjectKey === cardKey && q.reason === 'devoir')) return null;
  if (phase === 'practice') {
    return {
      kind: 'blocked',
      canPractice: true,
      text: `Tes mini-leçons de ce soir sont faites. Il te reste ${minutesLeft} min de travail : entraîne-toi sur ce que tu as vu aujourd’hui. Les nouvelles leçons reviennent demain.`,
    };
  }
  if (phase === 'finished') {
    return { kind: 'blocked', text: 'Ta soirée de travail est terminée. Repose-toi : les nouvelles leçons reviennent demain. Tu peux refaire une mini-leçon déjà vue.' };
  }
  const line = progress.find((q) => q.subjectKey === cardKey);
  if (!line || !line.completed) return null;
  const next = progress.find((q) => !q.completed);
  return {
    kind: 'blocked',
    text: next
      ? `Ta ligne de ${line.title} est faite pour ce soir. Passe à ${next.title}, la suite de ton programme.`
      : `Ta ligne de ${line.title} est faite pour ce soir.`,
  };
}

export function requestEvening(detail: EveningRequest): void {
  try { window.dispatchEvent(new CustomEvent(EVENING_EVENT, { detail })); } catch { /* pas de fenêtre */ }
}
