/**
 * Paquet de cours : lmd_entd_l2_droit_penal (ENTD Licence 2).
 * Matière : Droit pénal des affaires (lmd_droit_penal_affaires).
 * Les chapitres sont ajoutés ici au fur et à mesure (vide = « Cours en préparation »).
 * Chapitres 1 à 8 : 19 mini-leçons ; chapitres 9 à 12 à venir.
 */
import type { CurriculumChapter } from '../../lib/curriculum/types';
import { DROIT_PENAL_CH1, DROIT_PENAL_CH2 } from '../courses/lmd/entd_l2/droit_penal_a';
import { DROIT_PENAL_CH3, DROIT_PENAL_CH4 } from '../courses/lmd/entd_l2/droit_penal_b';
import { DROIT_PENAL_CH5, DROIT_PENAL_CH6, DROIT_PENAL_CH7, DROIT_PENAL_CH8 } from '../courses/lmd/entd_l2/droit_penal_c';

export const CHAPTERS: CurriculumChapter[] = [
  DROIT_PENAL_CH1,
  DROIT_PENAL_CH2,
  DROIT_PENAL_CH3,
  DROIT_PENAL_CH4,
  DROIT_PENAL_CH5,
  DROIT_PENAL_CH6,
  DROIT_PENAL_CH7,
  DROIT_PENAL_CH8,
];
