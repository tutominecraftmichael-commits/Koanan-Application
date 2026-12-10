/**
 * KONAN V2 (lot C) — Test de déblocage d'un chapitre.
 *
 * Pour ouvrir un chapitre verrouillé plus tôt, l'élève prouve qu'il maîtrise ce qu'il saute :
 * les questions viennent des chapitres entre sa position actuelle et le chapitre visé (celui-ci exclu).
 * 10 questions (QCM des mini-leçons, déjà autonomes), réussite à 80 %.
 * Réussi : la position avance au début du chapitre visé (comme « Où en est ton prof »), sans perdre aucun score.
 */
import type { CurriculumChapter, CurriculumGradeLevel, InteractiveExercise, StemSubCategory, StemSubjectId } from './types';
import { getVoletChapters, getVoletFrontier, getVoletProgress, initializeSubCategoryPosition } from './studentProgressService';
import { shuffleExerciseOptions } from './optionShuffle';
import { dependsOnLessonContext } from './contextDependence';

export const UNLOCK_QUESTIONS = 10;
export const UNLOCK_MIN_QUESTIONS = 5;
export const UNLOCK_PASS_RATIO = 0.8;

export interface UnlockTest {
  targetChapterId: string;
  targetNumber: number;
  targetTitle: string;
  /** Chapitres sur lesquels portent les questions. */
  covered: { number: number; title: string }[];
  questions: InteractiveExercise[];
  /** Bonnes réponses nécessaires. */
  passMark: number;
}

function isQcm(e: InteractiveExercise | undefined): e is InteractiveExercise {
  return Boolean(
    e && Array.isArray(e.options) && e.options.length >= 2 && typeof e.correctAnswerIndex === 'number'
      && e.correctAnswerIndex >= 0 && e.correctAnswerIndex < e.options.length && String(e.prompt || '').trim(),
  );
}

function shuffle<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Tirage équilibré : une question par mini-leçon, tour après tour, jusqu'à `count` ;
 * ordre et options mélangés.
 */
export function pickBalancedQuestions(piles: InteractiveExercise[][], count = UNLOCK_QUESTIONS): InteractiveExercise[] {
  const order = shuffle(piles.map((p) => shuffle(p)));
  const picked: InteractiveExercise[] = [];
  const seen = new Set<string>();
  for (let round = 0; picked.length < count; round++) {
    let added = false;
    for (const pile of order) {
      if (picked.length >= count) break;
      const q = pile[round];
      if (!q) continue;
      added = true;
      const key = q.prompt.trim();
      if (seen.has(key)) continue;
      seen.add(key);
      picked.push(q);
    }
    if (!added) break;
  }
  return shuffle(picked).map(shuffleExerciseOptions);
}

/** Questions d'une mini-leçon (étapes puis exercices), sans doublon d'énoncé. */
export function pointQuestions(chapter: CurriculumChapter, pointIdx: number): InteractiveExercise[] {
  const p = chapter.points[pointIdx];
  const raw = [...(p.structuredSteps || []).map((s) => s.exercise), ...(p.exercises || [])];
  const seen = new Set<string>();
  return raw.filter((e): e is InteractiveExercise => {
    if (!isQcm(e)) return false;
    // Hors de sa leçon, une question qui renvoie à « l'exemple » ou à « ce contrat » n'a plus de sens
    if (dependsOnLessonContext(e.prompt)) return false;
    const key = e.prompt.trim();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/**
 * Prépare le test pour ouvrir `targetChapterId`. null : chapitre déjà ouvert, introuvable,
 * ou pas assez de questions pour un test juste.
 */
export function buildUnlockTest(
  userId: string,
  subjectId: StemSubjectId,
  grade: CurriculumGradeLevel,
  volet: StemSubCategory,
  targetChapterId: string,
): UnlockTest | null {
  const chapters = getVoletChapters(subjectId, grade, volet);
  const targetIdx = chapters.findIndex((c) => c.id === targetChapterId);
  const frontier = getVoletFrontier(chapters, getVoletProgress(userId, subjectId, grade, volet));
  if (targetIdx < 0 || !frontier) return null;
  const fromIdx = chapters.indexOf(frontier.chapter);
  if (fromIdx < 0 || targetIdx <= fromIdx) return null;

  // Une pile de questions par mini-leçon sautée (dans le chapitre actuel : à partir de la position)
  const piles: InteractiveExercise[][] = [];
  for (let ci = fromIdx; ci < targetIdx; ci++) {
    const ch = chapters[ci];
    for (let pi = ci === fromIdx ? frontier.index : 0; pi < ch.points.length; pi++) {
      const qs = pointQuestions(ch, pi);
      if (qs.length) piles.push(qs);
    }
  }
  const questions = pickBalancedQuestions(piles);
  if (questions.length < UNLOCK_MIN_QUESTIONS) return null;
  const target = chapters[targetIdx];
  return {
    targetChapterId: target.id,
    targetNumber: targetIdx + 1,
    targetTitle: target.title,
    covered: chapters.slice(fromIdx, targetIdx).map((c, i) => ({ number: fromIdx + i + 1, title: c.title })),
    questions,
    passMark: Math.ceil(questions.length * UNLOCK_PASS_RATIO),
  };
}

/** Test réussi : la position avance au début du chapitre (les chapitres sautés restent ouverts en révision). */
export function applyUnlock(
  userId: string,
  subjectId: StemSubjectId,
  grade: CurriculumGradeLevel,
  volet: StemSubCategory,
  chapterId: string,
): void {
  initializeSubCategoryPosition(userId, subjectId, volet, grade, chapterId);
}
