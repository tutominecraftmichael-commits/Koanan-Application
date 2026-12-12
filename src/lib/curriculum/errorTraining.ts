/**
 * « Mes erreurs » (fondateur, 2026-12-10) : un bouton d'entraînement où se retrouvent TOUTES les questions que
 * l'élève a ratées, toutes matières confondues. 15 questions tirées au hasard (chapitres et leçons au hasard).
 * Une question réussie sort de la liste (mémoire des réponses : reviewMemory) ; ratée, elle y reste.
 * Seulement des QCM qui se comprennent seuls (pas de « dans l'exemple ci-dessus »).
 */
import type { CurriculumGradeLevel, InteractiveExercise, StemSubjectId } from './types';
import { findReviewExercise, getReviewMap, recordReviewAnswer, type ReviewEntry } from './reviewMemory';
import { dependsOnLessonContext } from './contextDependence';
import { shuffleExerciseOptions } from './optionShuffle';

export const ERROR_TRAINING_SIZE = 15;

/** Questions encore ratées (dernière réponse fausse) de la classe, dans ces matières. */
export function wrongEntries(userId: string, grade: CurriculumGradeLevel, subjects: StemSubjectId[]): ReviewEntry[] {
  const allowed = new Set(subjects);
  return Object.values(getReviewMap(userId)).filter((e) => e.lastResult === 'ko' && e.grade === grade && allowed.has(e.subject));
}

export interface ErrorQuestion {
  exercise: InteractiveExercise;
  entry: ReviewEntry;
  /** « Maths · Chapitre 3 » */
  label: string;
}

const isUsableQcm = (e: InteractiveExercise | undefined): e is InteractiveExercise => Boolean(
  e && Array.isArray(e.options) && e.options.length >= 2 && typeof e.correctAnswerIndex === 'number'
    && e.correctAnswerIndex >= 0 && e.correctAnswerIndex < e.options.length && String(e.prompt || '').trim()
    && !dependsOnLessonContext(e.prompt),
);

function shuffle<T>(list: T[], rand: () => number = Math.random): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Tire au plus 15 questions ratées au hasard. `titleOf` donne le nom de la matière d'une question
 * (carte « Physique », « Histoire »…). Charge les cours des matières concernées.
 */
export async function buildErrorTraining(
  userId: string,
  grade: CurriculumGradeLevel,
  subjects: StemSubjectId[],
  titleOf: (entry: ReviewEntry) => string,
): Promise<ErrorQuestion[]> {
  const entries = wrongEntries(userId, grade, subjects);
  if (!entries.length) return [];
  const { getCurriculumChapters, loadCurriculumFor } = await import('./curriculumRegistry');
  const used = [...new Set(entries.map((e) => e.subject))];
  await loadCurriculumFor(grade, used);
  const chaptersOf = new Map(used.map((s) => [s, getCurriculumChapters(s, grade)]));
  const out: ErrorQuestion[] = [];
  const seen = new Set<string>();
  for (const entry of shuffle(entries)) {
    if (out.length >= ERROR_TRAINING_SIZE) break;
    const chapters = chaptersOf.get(entry.subject) || [];
    const found = findReviewExercise(chapters, entry);
    if (!found || !isUsableQcm(found.exercise)) continue;
    const key = found.exercise.prompt.trim();
    if (seen.has(key)) continue;
    seen.add(key);
    const number = chapters.findIndex((c) => c.id === entry.chapterId) + 1;
    out.push({
      exercise: shuffleExerciseOptions(found.exercise),
      entry,
      label: `${titleOf(entry)}${number > 0 ? ` · Chapitre ${number}` : ''}`,
    });
  }
  return out;
}

/** Réponse donnée pendant l'entraînement : réussie, la question sort de la liste des erreurs. */
export function recordErrorTrainingAnswer(userId: string, q: ErrorQuestion, correct: boolean, picked?: string): void {
  try {
    recordReviewAnswer(
      userId,
      { subject: q.entry.subject, grade: q.entry.grade, subCategory: q.entry.subCategory, chapterId: q.entry.chapterId, pointId: q.entry.pointId },
      q.entry.exerciseId,
      correct,
      undefined,
      undefined,
      { prompt: q.exercise.prompt, wrongAnswer: correct ? undefined : picked, source: q.entry.wrongIn || 'cours' },
    );
  } catch {
    // la mémoire ne doit jamais bloquer l'entraînement
  }
}
