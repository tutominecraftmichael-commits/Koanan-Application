/**
 * Paquet de cours : lmd_entd_l2_environnement (ENTD Licence 2).
 * Matière : Environnement, développement durable et numérique (lmd_environnement_numerique),
 * chapitres 1, 3 et 4 (10 mini-leçons). Le chapitre 2 sera ajouté plus tard (order 2 libre).
 */
import type { CurriculumChapter } from '../../lib/curriculum/types';
import { ENVIRONNEMENT_CH1 } from '../courses/lmd/entd_l2/environnement_ch1';
import { ENVIRONNEMENT_CH3 } from '../courses/lmd/entd_l2/environnement_ch3';
import { ENVIRONNEMENT_CH4 } from '../courses/lmd/entd_l2/environnement_ch4';

export const CHAPTERS: CurriculumChapter[] = [
  ENVIRONNEMENT_CH1,
  ENVIRONNEMENT_CH3,
  ENVIRONNEMENT_CH4,
];
