/**
 * D'où viennent les questions de l'Événement (fondateur 2026-12-22 : « un élève qui n'a fait qu'une seule
 * mini-leçon… on va lui poser les mêmes questions à chaque fois ») :
 *  1. CALENDRIER SCOLAIRE par défaut : aux Fêtes, toutes les classes ont fini le début du programme. Les
 *     premiers chapitres de chaque volet (le premier quart, au moins 1) comptent comme « vus en classe »,
 *     sans rien demander à l'élève. Prudent : jamais un chapitre de fin d'année.
 *  2. UNE QUESTION, une fois, avant la première partie : « Jusqu'où ton prof est arrivé ? » par matière.
 *     La réponse règle la vraie position du prof dans l'appli (les chapitres d'avant s'ouvrent) et remplace le
 *     calendrier pour ce volet. « Je ne sais pas » garde le calendrier.
 * Les réponses sont gardées sur ce téléphone (la position du prof, elle, suit le compte).
 */
import type { CurriculumGradeLevel, StemSubCategory, StemSubjectId } from '../../lib/curriculum/types';
import type { SubjectCardModel } from '../../lib/curriculum/mastery';

/** Part du programme vue avant les vacances de Noël (fin du 1er trimestre), arrondie vers le bas. */
const CHRISTMAS_SHARE = 0.25;
export const calendarChapterCount = (chapters: number) => (chapters <= 0 ? 0 : Math.max(1, Math.floor(chapters * CHRISTMAS_SHARE)));

export type ProfAnswer = 'answered' | 'unknown';
interface Stored { asked: boolean; answers: Record<string, ProfAnswer> }
const KEY = 'konan_holiday_prof_v1:';
export const voletKey = (subjectId: StemSubjectId, volet: StemSubCategory) => `${subjectId}:${volet}`;

export function readProfAnswers(uid: string): Stored {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY + uid) || 'null');
    if (raw && typeof raw === 'object') return { asked: raw.asked === true, answers: raw.answers && typeof raw.answers === 'object' ? raw.answers : {} };
  } catch { /* stockage illisible */ }
  return { asked: false, answers: {} };
}

export function saveProfAnswers(uid: string, answers: Record<string, ProfAnswer>): void {
  try {
    const prev = readProfAnswers(uid);
    localStorage.setItem(KEY + uid, JSON.stringify({ asked: true, answers: { ...prev.answers, ...answers } }));
  } catch { /* stockage indisponible : la question reviendra */ }
}

/** Mini-leçons comptées « vues en classe » par le calendrier (volets sans réponse précise de l'élève). */
export function calendarSeenPointIds(uid: string, cards: SubjectCardModel[], _grade: CurriculumGradeLevel): Set<string> {
  const { answers } = readProfAnswers(uid);
  const out = new Set<string>();
  for (const card of cards) {
    for (const track of card.tracks) {
      if (answers[voletKey(card.subjectId, track.volet)] === 'answered') continue;
      for (const ch of track.chapters.slice(0, calendarChapterCount(track.chapters.length))) {
        for (const p of ch.points) out.add(p.id);
      }
    }
  }
  return out;
}
