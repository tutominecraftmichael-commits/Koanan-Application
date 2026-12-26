import type { ChapterNode, PointNode, SubjectCardModel } from '../../lib/curriculum/mastery';
import { readLastVolet } from './useSubjectCards';

/** Mini-leçon à reprendre (accueil et « Mes matières », fondateur 2026-12-26). */
export type Track = SubjectCardModel['tracks'][number];
export interface ResumeTarget {
  card: SubjectCardModel;
  track: Track;
  chapter: ChapterNode | undefined;
  point: PointNode | undefined;
  /** Une leçon du chapitre est déjà faite : « Continuer » plutôt que « Commencer ». */
  started: boolean;
}

/** Matière à reprendre : la dernière travaillée, sinon la première qui a une leçon à faire. */
export function pickCard(cards: SubjectCardModel[], key: string | null): SubjectCardModel | undefined {
  return cards.find((c) => c.key === key) || cards.find((c) => c.next) || cards[0];
}

/** Leçon à faire dans le chapitre : la prochaine nouvelle, sinon une ouverte, sinon la plus faible. */
export function pickPoint(points: PointNode[]): PointNode | undefined {
  return points.find((p) => p.status === 'next')
    || points.find((p) => p.status === 'open' && p.score === null)
    || [...points].filter((p) => p.status !== 'locked').sort((a, b) => (a.score ?? 0) - (b.score ?? 0))[0];
}

/** Même choix que l'accueil : volet travaillé en dernier (s'il reste des leçons), chapitre en cours, leçon à faire. */
export function resumeTargetOf(cards: SubjectCardModel[], key: string | null): ResumeTarget | null {
  const card = pickCard(cards, key);
  if (!card) return null;
  const lastVolet = readLastVolet(card.key);
  const track = card.tracks.find((t) => t.volet === lastVolet && t.next)
    || card.tracks.find((t) => t.volet === card.next?.volet)
    || card.tracks.find((t) => !t.positioned)
    || card.tracks[0];
  if (!track) return null;
  const chapter = track.chapters.find((c) => c.status === 'current') || track.chapters.find((c) => c.status === 'open') || track.chapters[track.chapters.length - 1];
  const point = chapter ? pickPoint(chapter.points) : undefined;
  return { card, track, chapter, point, started: Boolean(chapter?.points.some((p) => p.status === 'done')) };
}

