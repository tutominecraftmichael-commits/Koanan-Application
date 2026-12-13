/**
 * Entraînement du soir (fondateur, 2026-12-13, « option A ») : quand les mini-leçons prévues ce soir sont
 * finies avant la fin du temps de travail, l'élève ne commence PAS de nouvelle leçon. Il s'entraîne sur ce
 * qu'il a vu ce soir, sans la fiche sous les yeux, et refait ses erreurs.
 *
 * - D'abord les questions ratées aujourd'hui, puis les autres questions des mini-leçons de ce soir,
 *   puis les anciennes erreurs des mêmes matières (et, s'il en manque, des autres matières).
 * - Seulement des QCM qui se comprennent seuls (pas de « dans l'exemple ci-dessus »).
 * - Chaque réponse va dans la mémoire des réponses : une question ratée revient dans « Mes erreurs ».
 */
import type { CurriculumGradeLevel, InteractiveExercise, StemSubjectId } from './types';
import { findReviewExercise, getReviewMap, localYmd, type ReviewEntry } from './reviewMemory';
import { dependsOnLessonContext } from './contextDependence';
import { shuffleExerciseOptions } from './optionShuffle';
import type { ErrorQuestion } from './errorTraining';

export const EVENING_PRACTICE_SIZE = 10;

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

/** Ordre des questions : ratées aujourd'hui, réussies aujourd'hui, anciennes erreurs de ces matières, autres erreurs. */
export function orderEveningEntries(entries: ReviewEntry[], grade: CurriculumGradeLevel, subjects: StemSubjectId[], today: string, rand: () => number = Math.random): ReviewEntry[] {
  const allowed = new Set(subjects);
  const mine = entries.filter((e) => e.grade === grade && allowed.has(e.subject));
  const day = (e: ReviewEntry) => e.lastDay ?? localYmd(new Date(e.updatedAt));
  const tonight = mine.filter((e) => day(e) === today);
  const tonightSubjects = new Set(tonight.map((e) => e.subject));
  const oldWrong = mine.filter((e) => day(e) !== today && e.lastResult === 'ko');
  return [
    ...shuffle(tonight.filter((e) => e.lastResult === 'ko'), rand),
    ...shuffle(tonight.filter((e) => e.lastResult === 'ok'), rand),
    ...shuffle(oldWrong.filter((e) => tonightSubjects.has(e.subject)), rand),
    ...shuffle(oldWrong.filter((e) => !tonightSubjects.has(e.subject)), rand),
  ];
}

/**
 * Une série de 10 questions au plus. `titleOf` donne le nom de la matière d'une question (« Physique »,
 * « Histoire »…). Renvoie [] si l'élève n'a encore répondu à rien.
 */
export async function buildEveningPractice(
  userId: string,
  grade: CurriculumGradeLevel,
  subjects: StemSubjectId[],
  titleOf: (entry: ReviewEntry) => string,
  today: string = localYmd(),
): Promise<ErrorQuestion[]> {
  const ordered = orderEveningEntries(Object.values(getReviewMap(userId)), grade, subjects, today);
  if (!ordered.length) return [];
  const { getCurriculumChapters, loadCurriculumFor } = await import('./curriculumRegistry');
  const used = [...new Set(ordered.map((e) => e.subject))];
  await loadCurriculumFor(grade, used);
  const chaptersOf = new Map(used.map((s) => [s, getCurriculumChapters(s, grade)]));
  const out: ErrorQuestion[] = [];
  const seen = new Set<string>();
  for (const entry of ordered) {
    if (out.length >= EVENING_PRACTICE_SIZE) break;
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
