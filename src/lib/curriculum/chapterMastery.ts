/**
 * KONAN V2 — Maîtrise d'un chapitre (2026-12-06, demande du fondateur).
 *
 * Chapitre terminé (toutes ses mini-leçons faites) → l'élève peut passer la maîtrise :
 * 40 questions DIFFICILES, réussite à 80 % → le chapitre s'affiche en or (sans animation).
 * Les questions sont nouvelles : le serveur les fait rédiger puis relire par l'IA (api/_mastery.js)
 * et les garde pour tous les élèves. S'il en manque, on complète avec des questions du chapitre,
 * celles que l'élève a ratées d'abord.
 */
import type { CurriculumChapter, CurriculumGradeLevel, InteractiveExercise, StemSubjectId } from './types';
import { pointQuestions, pickBalancedQuestions, type UnlockTest } from './unlockTest';
import { shuffleExerciseOptions } from './optionShuffle';
import { dependsOnLessonContext } from './contextDependence';
import { getReviewMap } from './reviewMemory';

export const MASTERY_QUESTIONS = 40;
export const MASTERY_PASS_RATIO = 0.8;
/** Score à atteindre (en %) pour que le chapitre passe en or. */
export const MASTERY_PASS_PERCENT = Math.round(MASTERY_PASS_RATIO * 100);

/** Or des chapitres maîtrisés (sans animation) : pastille or, icône brun foncé lisible dessus. */
export const MASTERY_GOLD = '#F2C230';
export const MASTERY_GOLD_INK = '#5C3D00';

export const isChapterMastered =(best: number | null | undefined): boolean => typeof best === 'number' && best >= MASTERY_PASS_PERCENT;

const clip = (s: unknown, n: number) => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, n);

function shuffle<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Toutes les questions des mini-leçons du chapitre (celles que l'élève a déjà vues). */
function chapterQuestions(chapter: CurriculumChapter): InteractiveExercise[][] {
  return chapter.points.map((_, i) => pointQuestions(chapter, i)).filter((p) => p.length > 0);
}

/** Corps envoyé au serveur : le contenu du chapitre et les questions déjà vues (à ne pas reprendre). */
export function masteryRequestBody(chapter: CurriculumChapter, grade: CurriculumGradeLevel, classe: string, matiere: string) {
  const lecons = chapter.points.map((p) => ({
    titre: clip(p.title, 200),
    contenu: clip([p.summary, p.keyRule, p.conceptExplanation].filter(Boolean).join(' '), 1600),
  }));
  const dejaVues = chapterQuestions(chapter).flat().map((q) => clip(q.prompt, 220)).slice(0, 90);
  return { action: 'mastery', gradeId: grade, chapterId: chapter.id, classe, matiere, chapitre: chapter.title, lecons, dejaVues };
}

export type MasteryFetchError = 'NETWORK' | 'UNAUTHORIZED' | 'DAILY_LIMIT' | 'AI_QUOTA' | 'AI_UNAVAILABLE';

/** Demande les questions difficiles au serveur (réserve du chapitre, ou nouvelle réserve : jusqu'à 2-3 minutes). */
export async function fetchMasteryQuestions(body: ReturnType<typeof masteryRequestBody>): Promise<InteractiveExercise[]> {
  // Import à la demande : ce module sert aussi aux cartes des matières et aux scripts de contrôle
  const { auth } = await import('../firebase');
  const user = auth?.currentUser;
  if (!user) throw Object.assign(new Error('UNAUTHORIZED'), { code: 'UNAUTHORIZED' as MasteryFetchError });
  const token = await user.getIdToken();
  let res: Response;
  try {
    res = await fetch('/api/exam-sujet', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(body),
    });
  } catch {
    throw Object.assign(new Error('NETWORK'), { code: 'NETWORK' as MasteryFetchError });
  }
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json?.success || !Array.isArray(json.questions)) {
    const code = (['DAILY_LIMIT', 'AI_QUOTA', 'UNAUTHORIZED'].includes(json?.error) ? json.error : 'AI_UNAVAILABLE') as MasteryFetchError;
    throw Object.assign(new Error(code), { code });
  }
  return (json.questions as any[]).map((q, i) => ({
    id: `mastery_${body.chapterId}_${i}`,
    type: 'mcq',
    prompt: String(q?.prompt || ''),
    options: Array.isArray(q?.options) ? q.options.map(String) : [],
    correctAnswerIndex: Number(q?.correctAnswerIndex),
    explanation: String(q?.explanation || ''),
  }));
}

export function masteryErrorMessage(code: string | undefined): string {
  switch (code) {
    case 'NETWORK': return 'Pas de connexion : la maîtrise a besoin d’internet pour préparer tes questions.';
    case 'DAILY_LIMIT': return 'Tu as préparé beaucoup de maîtrises aujourd’hui. Reviens demain pour celle-ci.';
    case 'AI_QUOTA':
    case 'AI_UNAVAILABLE': return 'KONAN n’a pas réussi à préparer tes questions. Réessaie dans quelques minutes.';
    default: return 'Connecte-toi pour passer la maîtrise.';
  }
}

function isQcm(e: InteractiveExercise): boolean {
  return Array.isArray(e.options) && e.options.length >= 2 && typeof e.correctAnswerIndex === 'number'
    && e.correctAnswerIndex >= 0 && e.correctAnswerIndex < e.options.length && Boolean(String(e.prompt || '').trim());
}

/**
 * Test de maîtrise : 40 questions nouvelles et difficiles ; s'il en manque, questions du chapitre
 * (ratées d'abord, puis jamais vues, puis réussies), sans doublon. Réussite à 80 %.
 */
export function buildMasteryTest(
  userId: string,
  subjectId: StemSubjectId,
  chapter: CurriculumChapter,
  chapterNumber: number,
  generated: InteractiveExercise[],
): UnlockTest {
  const seen = new Set<string>();
  const take = (q: InteractiveExercise) => {
    const key = q.prompt.trim().toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  };
  const fresh = shuffle(generated.filter((q) => isQcm(q) && !dependsOnLessonContext(q.prompt))).filter(take).slice(0, MASTERY_QUESTIONS);

  const missing = MASTERY_QUESTIONS - fresh.length;
  let fill: InteractiveExercise[] = [];
  if (missing > 0) {
    const results = new Map<string, 'ok' | 'ko'>();
    try {
      for (const e of Object.values(getReviewMap(userId))) if (e.subject === subjectId && e.chapterId === chapter.id) results.set(e.exerciseId, e.lastResult);
    } catch {
      // mémoire illisible : ordre équilibré seulement
    }
    const rank = (q: InteractiveExercise) => (results.get(q.id) === 'ko' ? 0 : results.has(q.id) ? 2 : 1);
    // Tirage équilibré entre les mini-leçons, puis les questions ratées en tête
    const balanced = pickBalancedQuestions(chapterQuestions(chapter), 400);
    fill = balanced.sort((a, b) => rank(a) - rank(b)).filter(take).slice(0, missing);
  }

  const questions = shuffle([...fresh.map(shuffleExerciseOptions), ...fill]);
  return {
    targetChapterId: chapter.id,
    targetNumber: chapterNumber,
    targetTitle: chapter.title,
    covered: [{ number: chapterNumber, title: chapter.title }],
    questions,
    passMark: Math.ceil(questions.length * MASTERY_PASS_RATIO),
  };
}
