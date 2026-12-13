/**
 * Interrupteurs de fonctionnalités.
 *
 * EXAM_PREP_PAUSED — interrupteur GÉNÉRAL de la préparation aux devoirs et examens.
 * La préparation est ouverte classe par classe (voir EXAM_PREP_GRADES dans lib/exam/examPrepRules) :
 * aujourd'hui 2nde A, 2nde C, Tle A1 et Tle A2, les classes qui ont des cours et des QCM complets.
 * Pour les autres classes, rien ne change : pas de saisie de date, le planificateur ignore les dates.
 * Les dates déjà saisies restent enregistrées.
 */
import { isExamPrepGrade } from './exam/examPrepRules';

export const EXAM_PREP_PAUSED = false;

/**
 * 2026-12-10 (fondateur : « un truc clean ») : les devoirs se notent dans « Mes devoirs » (EDT ou matière),
 * avec une quête de révision et un devoir blanc. L'ancienne date d'examen des « Réglages des matières »
 * (séances de préparation dans un planning que la V2 n'affiche plus) est retirée : plus de saisie, et le
 * planificateur ne crée plus ces séances.
 */
export const LEGACY_EXAM_DATES_RETIRED = true;

export const EXAM_PREP_PAUSED_TITLE = 'Préparation aux devoirs et examens';
export const EXAM_PREP_PAUSED_MESSAGE = 'Disponible en Seconde, Première, Terminale, Licence 1 (ENTD & SRIT) et Licence 2 ENTD. Les autres filières arrivent bientôt.';

/**
 * La préparation aux devoirs est-elle ouverte pour cette classe ? Tous les pays depuis le 2026-11-22 au soir
 * (hors Côte d'Ivoire, l'Histoire-Géographie du lycée n'a simplement pas de cours : voir subjectVisibility).
 * `country` est gardé pour les appels existants.
 */
export function isExamPrepOpenFor(rawGrade?: string | null, _country?: string | null): boolean {
  return !EXAM_PREP_PAUSED && isExamPrepGrade(rawGrade);
}

type WithExamFields = { examDate?: string; examType?: string; examTime?: string };

/** Copie des matières sans leurs dates d'épreuve quand la préparation n'est pas ouverte pour la classe. */
export function withoutPausedExamPrep<T extends WithExamFields>(subjects: T[], rawGrade?: string | null, country?: string | null): T[] {
  if (isExamPrepOpenFor(rawGrade, country)) return subjects;
  return subjects.map((s) => ({ ...s, examDate: undefined, examType: undefined, examTime: undefined }));
}
