/**
 * CE DONT CHAQUE MATIÈRE A BESOIN (2026-12-31, « quêtes et rendez-vous plus performants »).
 *
 * Avant, les quêtes et les rendez-vous ne regardaient que le temps passé et l'importance de la matière. Ici, trois
 * faits de plus, tous déjà sur le téléphone :
 * - le niveau réel sur ce que la classe a DÉJÀ vu (chapitre du prof et celui d'avant), pas sur le programme de
 *   l'année (en novembre, tout le monde était à moins de 25 %) ;
 * - les questions ratées et pas encore réussies depuis (21 derniers jours) ;
 * - les questions arrivées à leur date de révision.
 */
import type { CurriculumGradeLevel } from './curriculum/types';
import type { SubjectCardModel } from './curriculum/mastery';
import { getReviewMap, type ReviewEntry } from './curriculum/reviewMemory';

export interface SubjectNeed {
  /** Mini-leçons déjà vues en classe (chapitre du prof et celui d'avant). */
  seen: number;
  /** Parmi elles, jamais faites sur KONAN. */
  missing: number;
  /** Score moyen de celles qui sont faites ; null : aucune mesurée. */
  score: number | null;
  /** Questions ratées, pas encore réussies depuis. */
  errors: number;
  /** Questions arrivées à leur date. */
  due: number;
}

const ERROR_DAYS = 21;
const CHAPTERS = 2;

type CardLike = Pick<SubjectCardModel, 'subjectId' | 'volets' | 'tracks'>;

export function needOf(card: CardLike, entries: ReviewEntry[], grade: CurriculumGradeLevel | null, today: string): SubjectNeed {
  const points = (card.tracks || [])
    .filter((t) => t.positioned)
    .flatMap((t) => t.chapters.filter((c) => c.status !== 'locked').slice(-CHAPTERS))
    .flatMap((c) => c.points.filter((p) => p.status === 'done' || p.status === 'open'));
  const scores = points.flatMap((p) => (p.score === null ? [] : [p.score]));
  const [y, m, d] = today.split('-').map(Number);
  const since = new Date(y, m - 1, d - ERROR_DAYS).getTime();
  let errors = 0;
  let due = 0;
  for (const e of entries) {
    if (e.subject !== card.subjectId || (grade && e.grade !== grade) || !card.volets.includes(e.subCategory)) continue;
    if (e.lastResult === 'ko' && (e.wrongAt || e.updatedAt) >= since) errors++;
    if (e.due <= today) due++;
  }
  return {
    seen: points.length,
    missing: points.filter((p) => p.status === 'open' && p.score === null).length,
    score: scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null,
    errors,
    due,
  };
}

/** Niveau (0-100) sur ce que la classe a vu, une leçon jamais faite comptant 0. null : rien de vu, rien à dire. */
export function seenLevel(n: SubjectNeed | undefined): number | null {
  if (!n || !n.seen) return null;
  return Math.round(((n.score ?? 0) * (n.seen - n.missing)) / n.seen);
}

/** Besoin de 0 (tout va bien) à 3, à ajouter à l'importance de la matière (1 à 5). */
export function needScore(n: SubjectNeed | undefined): number {
  if (!n) return 0;
  const level = seenLevel(n);
  return (level === null ? 0.5 : 1.5 * (1 - level / 100)) + Math.min(1, n.errors * 0.2) + Math.min(0.5, n.due * 0.05);
}

/** Matière en difficulté : plusieurs erreurs pas réglées, ou des leçons faites mais mal sues. */
export const isWeak = (n: SubjectNeed | undefined): boolean => Boolean(n && (n.errors >= 3 || (n.score !== null && n.score < 50)));
/** Matière solide : tout ce que la classe a vu est fait, bien su, sans erreur en attente. */
export const isSolid = (n: SubjectNeed | undefined): boolean => Boolean(n && n.seen > 0 && !n.missing && !n.errors && n.score !== null && n.score >= 85);

/** Un calcul par liste de cartes (elles changent après chaque mini-leçon) : la mémoire des réponses n'est lue qu'une fois. */
const cache = new WeakMap<object, { key: string; needs: Record<string, SubjectNeed> }>();

export function readNeeds(uid: string, cards: SubjectCardModel[], grade: CurriculumGradeLevel | null, today: string): Record<string, SubjectNeed> {
  const key = `${uid}|${grade}|${today}`;
  const known = cache.get(cards);
  if (known?.key === key) return known.needs;
  let needs: Record<string, SubjectNeed> = {};
  try {
    const entries = Object.values(getReviewMap(uid));
    needs = Object.fromEntries(cards.map((c) => [c.key, needOf(c, entries, grade, today)]));
  } catch {
    // mémoire illisible : les quêtes se calculent comme avant
  }
  cache.set(cards, { key, needs });
  return needs;
}
