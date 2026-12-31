/**
 * Questions d'un rendez-vous avec KONAN (2026-12-29) : tirées des mini-leçons, sans la fiche.
 * - les 5 premières cherchent ce qui n'est pas solide : la leçon de la classe, les plus faibles, puis le chapitre d'avant
 *   (2 par leçon au plus, pour garder des questions pour les exercices) ;
 * - les exercices portent surtout sur le cours du jour, avec quelques questions d'avant : celles arrivées à leur date,
 *   sinon des chapitres précédents.
 * Jamais deux fois la même question dans la séance, sauf une question ratée au début quand la leçon n'en a pas
 * d'autres (réponses mélangées, ou autres nombres). Chaque réponse va dans la mémoire des révisions.
 * Dans les exercices, après le cours, une question ratée un autre jour passe avant une question jamais vue (2026-12-31).
 */
import type { CurriculumChapter, CurriculumGradeLevel, InteractiveExercise, StemSubCategory, StemSubjectId } from './types';
import { getVoletChapters } from './studentProgressService';
import { findReviewExercise, getReviewMap, localYmd, recordReviewAnswer, type ReviewEntry } from './reviewMemory';
import { dueEntries } from './dailyRevision';
import { pointQuestions } from './unlockTest';
import { exerciseForReturn } from './optionShuffle';

export interface RdvQuestion {
  exercise: InteractiveExercise;
  /** Énoncé d'origine : la même question avec d'autres nombres garde la même clé. */
  key: string;
  subject: StemSubjectId;
  volet: StemSubCategory;
  chapterId: string;
  pointId: string;
  old: boolean;
}

type Memory = Record<string, ReviewEntry>;

function shuffle<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

interface Pile { volet: StemSubCategory; chapter: CurriculumChapter; index: number }

/** Jamais vue d'abord, puis ratée, puis réussie. */
const order = (memory: Memory, e: InteractiveExercise) => { const m = memory[e.id]; return !m ? 0 : m.lastResult === 'ko' ? 1 : 2; };

/** Une question par leçon, tour après tour, dans l'ordre des piles. */
function draw(piles: Pile[], count: number, asked: Set<string>, memory: Memory, subject: StemSubjectId, old: boolean, opts: { perLesson?: number; first?: string[]; again?: boolean } = {}): RdvQuestion[] {
  const { perLesson = Infinity, first = [], again = false } = opts;
  const rank = (e: InteractiveExercise) => (first.includes(e.id) ? -2 : again && memory[e.id]?.lastResult === 'ko' ? -1 : order(memory, e));
  const lists = piles.map((p) => ({ p, list: shuffle(pointQuestions(p.chapter, p.index)).filter((q) => !asked.has(q.prompt.trim())).sort((a, b) => rank(a) - rank(b)) }));
  const out: RdvQuestion[] = [];
  for (let round = 0; out.length < count && round < perLesson; round++) {
    let added = false;
    for (const { p, list } of lists) {
      if (out.length >= count) break;
      const q = list[round];
      if (!q) continue;
      added = true;
      const key = q.prompt.trim();
      if (asked.has(key)) continue;
      asked.add(key);
      out.push({ exercise: exerciseForReturn(q, memory[q.id]?.seen || 0), key, subject, volet: p.volet, chapterId: p.chapter.id, pointId: p.chapter.points[p.index].id, old });
    }
    if (!added) break;
  }
  return out;
}

export interface QuestionScope {
  userId: string;
  grade: CurriculumGradeLevel;
  subject: StemSubjectId;
  volets: StemSubCategory[];
  chapterIds: string[];
  /** Leçon où en est la classe : rien après elle. Absent (devoir) : tout le chapitre. */
  pointId?: string;
  /** Score de chaque leçon (0-100, null : jamais faite). */
  scoreOf: (pointId: string) => number | null;
}

/** Leçons concernées : celle de la classe d'abord, puis les plus faibles. */
function pilesOf(scope: QuestionScope): Pile[] {
  const piles: Pile[] = [];
  for (const volet of scope.volets) {
    for (const chapter of getVoletChapters(scope.subject, scope.grade, volet)) {
      if (!scope.chapterIds.includes(chapter.id)) continue;
      const last = scope.pointId ? chapter.points.findIndex((p) => p.id === scope.pointId) : -1;
      chapter.points.forEach((_, index) => { if (last < 0 || index <= last) piles.push({ volet, chapter, index }); });
    }
  }
  const idOf = (p: Pile) => p.chapter.points[p.index].id;
  return shuffle(piles).sort((a, b) =>
    Number(idOf(b) === scope.pointId) - Number(idOf(a) === scope.pointId)
    || (scope.scoreOf(idOf(a)) ?? -1) - (scope.scoreOf(idOf(b)) ?? -1));
}

/** Les 5 questions du début : la leçon de la classe d'abord, puis ce qui vient avant. */
export function drawTest(scope: QuestionScope, count: number, asked: Set<string>): RdvQuestion[] {
  const piles = pilesOf(scope);
  const memory = getReviewMap(scope.userId);
  const out = draw(piles, count, asked, memory, scope.subject, false, { perLesson: 2 });
  if (out.length < count) out.push(...draw(pilesBefore(scope), count - out.length, asked, memory, scope.subject, true, { perLesson: 1 }));
  if (out.length < count) out.push(...draw(piles, count - out.length, asked, memory, scope.subject, false));
  return [...out.filter((q) => !q.old), ...out.filter((q) => q.old)];
}

/** Leçons des chapitres juste avant dans le programme (3 au plus). */
function pilesBefore(scope: QuestionScope): Pile[] {
  const before: Pile[] = [];
  for (const volet of scope.volets) {
    const chapters = getVoletChapters(scope.subject, scope.grade, volet);
    const first = chapters.findIndex((c) => scope.chapterIds.includes(c.id));
    for (let c = first - 1; c >= 0 && c >= first - 3; c--) chapters[c].points.forEach((_, index) => before.push({ volet, chapter: chapters[c], index }));
  }
  return shuffle(before);
}

/**
 * Les exercices : `size.chapter` questions du chapitre (les deux tiers sur le cours du jour, `focus` ; les idées pas
 * claires d'abord), `size.old` d'avant. S'il manque des anciennes, le chapitre complète ; s'il manque des questions du
 * chapitre (classe à la première leçon), les ratées du début (`missed`) reviennent, puis d'autres anciennes.
 */
export function drawExercises(scope: QuestionScope, size: { chapter: number; old: number }, asked: Set<string>, opts: { focus?: string[]; unclear?: string[]; missed?: string[]; today?: string } = {}): RdvQuestion[] {
  const { focus = [], unclear = [], missed = [], today = localYmd() } = opts;
  const memory = getReviewMap(scope.userId);
  const old: RdvQuestion[] = [];
  if (size.old > 0) {
    // 1. Questions arrivées à leur date (ratées d'abord)
    for (const entry of dueEntries(Object.values(memory), scope.grade, [scope.subject], today)) {
      if (old.length >= size.old) break;
      if (!scope.volets.includes(entry.subCategory)) continue;
      const chapter = getVoletChapters(scope.subject, scope.grade, entry.subCategory).find((c) => c.id === entry.chapterId);
      const found = chapter ? findReviewExercise([chapter], entry) : null;
      const index = chapter && found ? chapter.points.indexOf(found.point) : -1;
      // Même tri que partout : seulement les QCM qui se comprennent seuls
      const usable = chapter && index >= 0 ? pointQuestions(chapter, index).find((q) => q.id === entry.exerciseId) : undefined;
      if (!chapter || !usable || asked.has(usable.prompt.trim())) continue;
      asked.add(usable.prompt.trim());
      old.push({ exercise: exerciseForReturn(usable, entry.seen || 0), key: usable.prompt.trim(), subject: scope.subject, volet: entry.subCategory, chapterId: chapter.id, pointId: entry.pointId, old: true });
    }
    // 2. Sinon, les chapitres juste avant dans le programme
    if (old.length < size.old) {
      old.push(...draw(pilesBefore(scope), size.old - old.length, asked, memory, scope.subject, true));
    }
  }
  const piles = pilesOf(scope);
  const taught = piles.filter((p) => focus.includes(p.chapter.points[p.index].id));
  const wanted = size.chapter + size.old;
  const fresh = draw(taught, Math.ceil(size.chapter * 0.67), asked, memory, scope.subject, false, { first: unclear, again: true });
  fresh.push(...draw(piles.filter((p) => !taught.includes(p)), size.chapter - fresh.length, asked, memory, scope.subject, false, { perLesson: 2, again: true }));
  fresh.push(...draw(piles, wanted - old.length - fresh.length, asked, memory, scope.subject, false, { again: true }));
  if (fresh.length + old.length < wanted && missed.length) {
    const free = new Set([...asked].filter((k) => !missed.includes(k)));
    fresh.push(...draw(piles, wanted - old.length - fresh.length, free, memory, scope.subject, false));
  }
  if (fresh.length + old.length < wanted) old.push(...draw(pilesBefore(scope), wanted - old.length - fresh.length, asked, memory, scope.subject, true));
  return [...shuffle(fresh), ...shuffle(old)];
}

/** Réponse gardée : juste → elle revient plus tard ; fausse → demain. */
export function recordRdvAnswer(userId: string, grade: CurriculumGradeLevel, q: RdvQuestion, correct: boolean, picked: string): void {
  try {
    recordReviewAnswer(
      userId,
      { subject: q.subject, grade, subCategory: q.volet, chapterId: q.chapterId, pointId: q.pointId },
      q.exercise.id,
      correct,
      undefined,
      undefined,
      { prompt: q.exercise.prompt, wrongAnswer: correct ? undefined : picked, source: 'cours' },
    );
  } catch {
    // la mémoire ne doit jamais bloquer la séance
  }
}

/** Leçons ratées pendant les questions, dans l'ordre du cours. */
export function missedPoints(scope: Pick<QuestionScope, 'subject' | 'grade' | 'volets'>, questions: RdvQuestion[], results: boolean[]): string[] {
  const missed = new Set(questions.filter((_, i) => results[i] === false).map((q) => q.pointId));
  const out: string[] = [];
  for (const volet of scope.volets) for (const c of getVoletChapters(scope.subject, scope.grade, volet)) for (const p of c.points) if (missed.has(p.id)) out.push(p.id);
  return out;
}
