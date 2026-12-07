/**
 * KONAN V2 — Maîtrise des mini-leçons et chapitres en or (fondateur, 2026-12-07).
 *
 * Mini-leçon finie → bouton « Maîtriser » : 30 questions DIFFICILES sur cette mini-leçon, seulement des
 * questions (ni leçon ni indice), réussite à 80 %. Toutes les mini-leçons d'un chapitre maîtrisées → le
 * chapitre passe en or, avec une animation la première fois.
 * Les questions sont nouvelles : le serveur les fait rédiger puis relire par l'IA (api/_mastery.js) et les
 * garde pour tous les élèves. S'il en manque, on complète avec les questions de la mini-leçon, ratées d'abord.
 */
import type { CurriculumChapter, CurriculumGradeLevel, InteractiveExercise, StemSubjectId } from './types';
import { pointQuestions, type UnlockTest } from './unlockTest';
import { shuffleExerciseOptions } from './optionShuffle';
import { dependsOnLessonContext } from './contextDependence';
import { getReviewMap } from './reviewMemory';

export const MASTERY_QUESTIONS = 30;
export const MASTERY_PASS_RATIO = 0.8;
/** Score à atteindre (en %) pour maîtriser une mini-leçon. */
export const MASTERY_PASS_PERCENT = Math.round(MASTERY_PASS_RATIO * 100);

/** Or de la maîtrise : pastille or, icône brun foncé lisible dessus, ombre du bouton façon Duolingo. */
export const MASTERY_GOLD = '#F2C230';
export const MASTERY_GOLD_DARK = '#C9971A';
export const MASTERY_GOLD_INK = '#5C3D00';

export const isMastered = (best: number | null | undefined): boolean => typeof best === 'number' && best >= MASTERY_PASS_PERCENT;

const clip = (s: unknown, n: number) => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, n);

function shuffle<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Corps envoyé au serveur : le contenu de la mini-leçon et ses questions déjà vues (à ne pas reprendre). */
export function masteryRequestBody(chapter: CurriculumChapter, pointIdx: number, grade: CurriculumGradeLevel, classe: string, matiere: string) {
  const p = chapter.points[pointIdx];
  const steps = p.structuredSteps || [];
  const parties = steps.length
    ? steps.map((s) => ({ titre: clip(s.stepTitle, 200), contenu: clip([s.paragraphText, s.keyRule].filter(Boolean).join(' '), 900) }))
    : [{ titre: clip(p.title, 200), contenu: clip([p.conceptExplanation, p.workedExample?.statement, p.workedExample?.conclusion].filter(Boolean).join(' '), 900) }];
  const dejaVues = pointQuestions(chapter, pointIdx).map((q) => clip(q.prompt, 220)).slice(0, 40);
  return {
    action: 'mastery',
    gradeId: grade,
    chapterId: chapter.id,
    pointId: p.id,
    classe,
    matiere,
    chapitre: chapter.title,
    lecon: p.title,
    resume: clip([p.summary, p.keyRule].filter(Boolean).join(' '), 1200),
    parties,
    dejaVues,
  };
}

export type MasteryFetchError = 'NETWORK' | 'UNAUTHORIZED' | 'DAILY_LIMIT' | 'AI_QUOTA' | 'AI_UNAVAILABLE';

/** Demande les questions difficiles au serveur (réserve de la mini-leçon, ou nouvelle réserve : 1 à 3 minutes). */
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
    id: `mastery_${body.pointId}_${i}`,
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
 * Test de maîtrise d'une mini-leçon : 30 questions nouvelles et difficiles ; s'il en manque, questions de la
 * mini-leçon (ratées d'abord, puis jamais vues, puis réussies), sans doublon. Réussite à 80 %.
 */
export function buildMasteryTest(
  userId: string,
  subjectId: StemSubjectId,
  chapter: CurriculumChapter,
  pointIdx: number,
  generated: InteractiveExercise[],
): UnlockTest {
  const point = chapter.points[pointIdx];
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
      for (const e of Object.values(getReviewMap(userId))) if (e.subject === subjectId && e.pointId === point.id) results.set(e.exerciseId, e.lastResult);
    } catch {
      // mémoire illisible : ordre de la leçon seulement
    }
    const rank = (q: InteractiveExercise) => (results.get(q.id) === 'ko' ? 0 : results.has(q.id) ? 2 : 1);
    fill = pointQuestions(chapter, pointIdx)
      .filter((q) => isQcm(q) && !dependsOnLessonContext(q.prompt))
      .sort((a, b) => rank(a) - rank(b))
      .filter(take)
      .slice(0, missing)
      .map(shuffleExerciseOptions);
  }

  const questions = shuffle([...fresh.map(shuffleExerciseOptions), ...fill]);
  return {
    targetChapterId: chapter.id,
    targetNumber: pointIdx + 1,
    targetTitle: point.title,
    covered: [{ number: pointIdx + 1, title: point.title }],
    questions,
    passMark: Math.ceil(questions.length * MASTERY_PASS_RATIO),
  };
}

/* ── Animation « le chapitre devient or » : jouée une seule fois par chapitre ── */

const goldSeenKey = (userId: string) => `konan_gold_seen_v1_${userId}`;

function readGoldSeen(userId: string): string[] {
  try {
    const raw = JSON.parse(localStorage.getItem(goldSeenKey(userId)) || '[]');
    return Array.isArray(raw) ? raw.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

/** Le chapitre a déjà joué son animation d'or sur cet appareil. */
export function goldAnimationSeen(userId: string, chapterId: string): boolean {
  return readGoldSeen(userId).includes(chapterId);
}

export function markGoldAnimationSeen(userId: string, chapterId: string): void {
  try {
    const list = readGoldSeen(userId);
    if (list.includes(chapterId)) return;
    localStorage.setItem(goldSeenKey(userId), JSON.stringify([...list, chapterId].slice(-500)));
  } catch {
    // stockage plein ou bloqué : l'animation pourra rejouer, sans gravité
  }
}
