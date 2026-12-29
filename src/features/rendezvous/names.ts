/**
 * Le nom exact de ce qu'on travaille (fondateur, 2026-12-29 : « précisez : c'est chimie ou bien c'est physique ? géométrie
 * ou bien numérique ? ») : la matière de l'école, puis la partie.
 */
import type { StemSubCategory } from '../../lib/curriculum/types';
import type { SubjectCardModel } from '../../lib/curriculum/mastery';

const SPOKEN: Record<string, string> = {
  numerique: 'le numérique', geometrie: 'la géométrie', physique: 'la physique', chimie: 'la chimie', svt: 'la SVT',
  francais: 'le français', philosophie: 'la philosophie', histoire: 'l’histoire', geographie: 'la géographie', maths: 'les mathématiques',
};

export interface ExactName {
  /** Matière de l'école, si elle a plusieurs parties : « Mathématiques », « Physique-Chimie ». */
  school?: string;
  /** « Géométrie », « Chimie », « SVT ». */
  name: string;
  /** Dans une phrase : « la géométrie ». */
  spoken: string;
}

/** Matière de l'emploi du temps : « Physique-Chimie » pour les cartes Physique et Chimie. */
export function schoolName(card: Pick<SubjectCardModel, 'subjectId' | 'title'>): string {
  return card.subjectId === 'physique_chimie' ? 'Physique-Chimie' : card.subjectId === 'histoire_geo' ? 'Histoire-Géographie' : card.title;
}

export function exactName(card: SubjectCardModel, volet?: StemSubCategory): ExactName {
  const track = card.tracks.length > 1 ? card.tracks.find((t) => t.volet === volet) : undefined;
  const school = track ? card.title : schoolName(card) !== card.title ? schoolName(card) : undefined;
  const name = track ? track.name : card.title;
  const key = track ? track.volet : card.tracks.length === 1 ? card.tracks[0].volet : card.key;
  return { school, name, spoken: SPOKEN[key] || name };
}
