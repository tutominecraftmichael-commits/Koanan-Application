/**
 * Ce que KONE sait avant de répondre (2026-12-31) : où en est la classe dans chaque matière, les devoirs notés,
 * et les leçons de l'appli qui parlent de la question. Tout vient du téléphone : aucune lecture de la base.
 */
import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import type { SubjectCardModel } from '../../lib/curriculum/mastery';
import { dateLabel, homeworkTitle, listHomework, whenLabel, type HomeworkItem } from '../../lib/homework';
import { loadSubjectCards } from '../v2/useSubjectCards';
import { buildLessonIndex, indexSubject, type LessonIndex } from './findLesson';

export interface TutorKnowledge { programme: string[]; devoirs: string[]; index: LessonIndex | null }

/** « Maths, Géométrie : chapitre 3 sur 9, « Vecteurs » » : une ligne par partie de matière déjà commencée. */
export function programmeLines(cards: SubjectCardModel[], max = 9): string[] {
  return cards.flatMap((c) => c.tracks.filter((t) => t.positioned).map((t) => {
    const name = c.tracks.length > 1 ? `${c.title}, ${t.name}` : c.title;
    return t.next ? `${name} : chapitre ${t.next.chapterNumber} sur ${t.chapters.length}, « ${t.next.chapterTitle} »` : `${name} : tous les chapitres ont été vus`;
  })).slice(0, max);
}

export function homeworkLines(items: HomeworkItem[], cards: SubjectCardModel[], today?: string, max = 3): string[] {
  return items.flatMap((h) => {
    const card = cards.find((c) => c.key === h.subjectKey);
    const when = whenLabel(h.date, today);
    if (!card || /hier|Il y a/.test(when)) return [];
    const chapters = card.tracks.flatMap((t) => t.chapters).filter((c) => h.chapterIds.includes(c.id)).map((c) => c.title);
    return [`${homeworkTitle(h.kind, card.title)}, ${dateLabel(h.date)} (${when.toLowerCase()})${chapters.length ? ` : ${chapters.slice(0, 3).join(' ; ')}` : ''}`];
  }).slice(0, max);
}

const breathe = () => new Promise((r) => setTimeout(r, 0));

/** Préparé à l'ouverture de la discussion, matière par matière pour ne pas ralentir le téléphone. */
export async function prepareKnowledge(uid: string, grade: CurriculumGradeLevel | null): Promise<TutorKnowledge> {
  if (!grade) return { programme: [], devoirs: [], index: null };
  const cards = await loadSubjectCards(uid, grade);
  const known: TutorKnowledge = { programme: programmeLines(cards), devoirs: homeworkLines(listHomework(uid), cards), index: null };
  try {
    const [{ loadCurriculumFor }, { subjectIdsToLoad }, { getVoletChapters }] = await Promise.all([
      import('../../lib/curriculum/curriculumRegistry'),
      import('../../lib/curriculum/mastery'),
      import('../../lib/curriculum/studentProgressService'),
    ]);
    await loadCurriculumFor(grade, subjectIdsToLoad(grade));
    const entries: LessonIndex['entries'] = [];
    for (const c of cards) {
      entries.push(...indexSubject(c.title, c.volets.flatMap((v) => getVoletChapters(c.subjectId, grade, v))));
      await breathe();
    }
    known.index = buildLessonIndex(entries);
  } catch { /* cours indisponibles hors ligne : KONE répond avec ses connaissances */ }
  return known;
}
