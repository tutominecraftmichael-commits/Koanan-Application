/**
 * Outils d'écriture des cours ENTD Licence 2 : mini-leçon (makePoint) et formats de questions mélangés
 * (QCM, phrase à compléter, vrai/faux, « Relier » en fin de mini-leçon).
 */
import type {
  CurriculumPoint,
  InteractiveExercise,
  StructuredLessonStep,
} from '../../../../lib/curriculum/types';

export const makePoint = (
  p: Omit<CurriculumPoint, 'exercises'> & { structuredSteps: StructuredLessonStep[] },
): CurriculumPoint => ({
  ...p,
  exercises: p.structuredSteps.map((s) => s.exercise),
});

/** QCM : `correct` = index de la bonne proposition. */
export const qcm = (id: string, prompt: string, options: string[], correct: number, explanation: string): InteractiveExercise => ({
  id,
  type: 'mcq',
  prompt,
  options,
  correctAnswerIndex: correct,
  explanation,
});

/** Vrai / Faux (deux gros boutons, jamais mélangés). */
export const vraiFaux = (id: string, prompt: string, vrai: boolean, explanation: string): InteractiveExercise => ({
  id,
  type: 'true_false',
  prompt,
  options: ['Vrai', 'Faux'],
  correctAnswerIndex: vrai ? 0 : 1,
  explanation,
});

/** Phrase à compléter : le prompt contient « ___ » une seule fois ; mots proposés courts (≤ 32 caractères). */
export const trou = (id: string, prompt: string, options: string[], correct: number, explanation: string): InteractiveExercise => ({
  id,
  type: 'fill_words',
  prompt,
  options,
  correctAnswerIndex: correct,
  explanation,
});

/** « Relier » : 4 paires courtes (≤ 60 caractères chacune). */
export const relier = (id: string, prompt: string, pairs: [string, string][], explanation: string): InteractiveExercise => ({
  id,
  type: 'match',
  prompt,
  pairs: pairs.map(([left, right]) => ({ left, right })),
  explanation,
});

/** Étape finale « Retenir : relier » d'une mini-leçon. */
export const relierStep = (
  stepNumber: number,
  theme: string,
  paragraphText: string,
  exercise: InteractiveExercise,
): StructuredLessonStep => ({
  stepNumber,
  stepKind: 'methode',
  stepBadge: 'Retenir',
  stepTheme: theme,
  stepTitle: `Retenir : relier ${theme}`,
  paragraphText,
  exercise,
});
