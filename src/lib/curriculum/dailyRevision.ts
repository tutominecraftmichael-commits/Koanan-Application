/**
 * « RÉVISIONS » (fondateur, 2026-12-14 : « les méthodes d'espacement, on ne comprend rien ; est-ce que c'est
 * vraiment appliqué ? »). Un seul endroit pour revoir ce qu'on a déjà vu, sans nom de méthode à l'écran.
 * Remplace « Mes erreurs » (2026-12-10) et l'entraînement du soir (2026-12-13), qui ne regardaient que les
 * erreurs : une question RÉUSSIE ne revenait jamais, alors que la mémoire des réponses calculait bien
 * « à revoir dans 3 jours, 7 jours… » (reviewMemory.ts, boîtes 1 / 3 / 7 / 14 / 30 jours).
 *
 * Ordre des questions (10 au plus) :
 *  1. les questions arrivées à leur date (ratées d'abord, puis les plus en retard, puis les moins bien sues) :
 *     une question ratée revient le lendemain, une question réussie 1, 3, 7, 14 puis 30 jours plus tard ;
 *  2. s'il en manque (le soir, leçons finies) : les questions vues aujourd'hui, ratées d'abord.
 * Chaque réponse repasse par la mémoire des réponses : juste → la question revient plus tard ; fausse → demain.
 * Seulement des QCM qui se comprennent seuls (pas de « dans l'exemple ci-dessus »).
 */
import type { CurriculumGradeLevel, InteractiveExercise, StemSubjectId } from './types';
import { findReviewExercise, getReviewMap, localYmd, recordReviewAnswer, type ReviewEntry } from './reviewMemory';
import { dependsOnLessonContext } from './contextDependence';
import { exerciseForReturn } from './optionShuffle';

export const REVISION_SIZE = 10;

export interface RevisionQuestion {
  exercise: InteractiveExercise;
  entry: ReviewEntry;
  /** « Maths · Chapitre 3 » */
  label: string;
}

const dayOf = (e: ReviewEntry) => e.lastDay ?? localYmd(new Date(e.updatedAt));

function shuffle<T>(list: T[], rand: () => number = Math.random): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const mineOf = (entries: ReviewEntry[], grade: CurriculumGradeLevel, subjects: StemSubjectId[]) => {
  const allowed = new Set(subjects);
  return entries.filter((e) => e.grade === grade && allowed.has(e.subject));
};

/** Questions arrivées à leur date (pas celles déjà répondues aujourd'hui). */
export function dueEntries(entries: ReviewEntry[], grade: CurriculumGradeLevel, subjects: StemSubjectId[], today: string): ReviewEntry[] {
  return mineOf(entries, grade, subjects)
    .filter((e) => e.due <= today && dayOf(e) !== today)
    .sort((a, b) => (a.lastResult === b.lastResult ? 0 : a.lastResult === 'ko' ? -1 : 1) || a.due.localeCompare(b.due) || a.box - b.box);
}

/** Ordre complet : questions dues, puis celles d'aujourd'hui (ratées d'abord). */
export function orderRevisionEntries(entries: ReviewEntry[], grade: CurriculumGradeLevel, subjects: StemSubjectId[], today: string, rand: () => number = Math.random): ReviewEntry[] {
  const tonight = mineOf(entries, grade, subjects).filter((e) => dayOf(e) === today);
  return [
    ...dueEntries(entries, grade, subjects, today),
    ...shuffle(tonight.filter((e) => e.lastResult === 'ko'), rand),
    ...shuffle(tonight.filter((e) => e.lastResult === 'ok'), rand),
  ];
}

/**
 * Nombre de questions à revoir aujourd'hui (pastille « Révisions »), avec le même tri que la série
 * (seulement les QCM qui se comprennent seuls, sans doublon) : le chiffre affiché = ce que l'élève aura.
 */
export async function dueRevisionCount(userId: string, grade: CurriculumGradeLevel, subjects: StemSubjectId[], today: string = localYmd()): Promise<number> {
  const due = dueEntries(Object.values(getReviewMap(userId)), grade, subjects, today);
  if (!due.length) return 0;
  return (await usableQuestions(due, grade, () => '', Infinity)).length;
}

const isUsableQcm = (e: InteractiveExercise | undefined): e is InteractiveExercise => Boolean(
  e && Array.isArray(e.options) && e.options.length >= 2 && typeof e.correctAnswerIndex === 'number'
    && e.correctAnswerIndex >= 0 && e.correctAnswerIndex < e.options.length && String(e.prompt || '').trim()
    && !dependsOnLessonContext(e.prompt),
);

/**
 * La série du jour (10 questions au plus). `titleOf` donne le nom de la matière d'une question
 * (« Physique », « Histoire »…). Renvoie [] s'il n'y a rien à revoir.
 */
export async function buildDailyRevision(
  userId: string,
  grade: CurriculumGradeLevel,
  subjects: StemSubjectId[],
  titleOf: (entry: ReviewEntry) => string,
  today: string = localYmd(),
): Promise<RevisionQuestion[]> {
  const ordered = orderRevisionEntries(Object.values(getReviewMap(userId)), grade, subjects, today);
  if (!ordered.length) return [];
  return usableQuestions(ordered, grade, titleOf, REVISION_SIZE);
}

/** Les fiches → questions affichables (QCM autonomes, sans doublon), dans l'ordre, `max` au plus. */
async function usableQuestions(ordered: ReviewEntry[], grade: CurriculumGradeLevel, titleOf: (entry: ReviewEntry) => string, max: number): Promise<RevisionQuestion[]> {
  const { getCurriculumChapters, loadCurriculumFor } = await import('./curriculumRegistry');
  const used = [...new Set(ordered.map((e) => e.subject))];
  await loadCurriculumFor(grade, used);
  const chaptersOf = new Map(used.map((s) => [s, getCurriculumChapters(s, grade)]));
  const out: RevisionQuestion[] = [];
  const seen = new Set<string>();
  for (const entry of ordered) {
    if (out.length >= max) break;
    const chapters = chaptersOf.get(entry.subject) || [];
    const found = findReviewExercise(chapters, entry);
    if (!found || !isUsableQcm(found.exercise)) continue;
    const key = found.exercise.prompt.trim();
    if (seen.has(key)) continue;
    seen.add(key);
    const number = chapters.findIndex((c) => c.id === entry.chapterId) + 1;
    out.push({
      // Autre ordre des réponses à chaque retour de la question
      exercise: exerciseForReturn(found.exercise, (entry.seen || 0) + 1),
      entry,
      label: `${titleOf(entry)}${number > 0 ? ` · Chapitre ${number}` : ''}`,
    });
  }
  return out;
}

/** Réponse donnée en révision : juste → la question revient plus tard ; fausse → demain. */
export function recordRevisionAnswer(userId: string, q: RevisionQuestion, correct: boolean, picked?: string): void {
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
    // la mémoire ne doit jamais bloquer la révision
  }
}
