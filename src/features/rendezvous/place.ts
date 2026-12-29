/** Où en est la classe dans une matière : volet, chapitre et leçon exacte. */
import type { CurriculumGradeLevel, StemSubCategory } from '../../lib/curriculum/types';
import type { SubjectCardModel } from '../../lib/curriculum/mastery';
import { initializeSubCategoryPosition, placeAtPoint } from '../../lib/curriculum/studentProgressService';
import { cleanChapterTitle } from '../tutor/lessonCrumbs';

export interface Place { volet: StemSubCategory; chapterId: string; pointId: string }
export type KnownPlace = (volet: StemSubCategory) => { chapterId: string; pointId: string } | undefined;

/** D'après ce que KONAN sait déjà : la dernière réponse de l'élève, sinon la leçon en cours. */
export function guessPlace(card: SubjectCardModel, known: KnownPlace, volet?: StemSubCategory): Place | null {
  const track = card.tracks.find((t) => t.volet === volet) || card.tracks.find((t) => t.positioned) || card.tracks[0];
  if (!track) return null;
  const k = known(track.volet);
  if (k && track.chapters.some((c) => c.id === k.chapterId && c.points.some((p) => p.id === k.pointId))) {
    return { volet: track.volet, chapterId: k.chapterId, pointId: k.pointId };
  }
  const chapter = track.chapters.find((c) => c.status === 'current') || track.chapters[0];
  const point = chapter?.points.find((p) => p.status === 'next') || chapter?.points[0];
  return chapter && point ? { volet: track.volet, chapterId: chapter.id, pointId: point.id } : null;
}

/**
 * La classe est plus loin que ce que KONAN croyait : la position avance (comme « Où en est ton prof ? »).
 * Elle ne recule jamais, et aucun score n'est perdu.
 */
export function openUpTo(userId: string, grade: CurriculumGradeLevel, card: SubjectCardModel, place: Place): boolean {
  const track = card.tracks.find((t) => t.volet === place.volet);
  const point = track?.chapters.find((c) => c.id === place.chapterId)?.points.find((p) => p.id === place.pointId);
  if (!track || !point || (track.positioned && point.status !== 'locked')) return false;
  return placeAtPoint(userId, card.subjectId, grade, place.volet, place.pointId);
}

/** Chapitres d'un devoir : si l'un d'eux est encore fermé, la classe l'a vu, donc il s'ouvre. */
export function openChapters(userId: string, grade: CurriculumGradeLevel, card: SubjectCardModel, chapterIds: string[]): boolean {
  let changed = false;
  for (const t of card.tracks) {
    const last = [...t.chapters].reverse().find((c) => chapterIds.includes(c.id));
    if (!last || (t.positioned && last.status !== 'locked')) continue;
    initializeSubCategoryPosition(userId, card.subjectId, t.volet, grade, last.id);
    changed = true;
  }
  return changed;
}

/** Titre d'un chapitre à côté de son numéro : sans « Leçon 6 : », qui ne suit pas toujours la liste. */
export const chapterName = (c: { title: string; number: number }): string => cleanChapterTitle(c.title, c.number).replace(/^Leçon\s*\d+\s*[:.\-–—]\s*/i, '');
