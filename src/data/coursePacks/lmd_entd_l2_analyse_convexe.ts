/**
 * Paquet de cours : lmd_entd_l2_analyse_convexe (ENTD Licence 2).
 * Matière : Analyse convexe et optimisation (lmd_analyse_convexe).
 * Les chapitres sont ajoutés ici au fur et à mesure (vide = « Cours en préparation »).
 * Cours complet : 5 chapitres, 20 mini-leçons.
 */
import type { CurriculumChapter } from '../../lib/curriculum/types';
import { ANALYSE_CONVEXE_CH1 } from '../courses/lmd/entd_l2/analyse_convexe_ch1';
import { ANALYSE_CONVEXE_CH2 } from '../courses/lmd/entd_l2/analyse_convexe_ch2';
import { ANALYSE_CONVEXE_CH3 } from '../courses/lmd/entd_l2/analyse_convexe_ch3';
import { ANALYSE_CONVEXE_CH4 } from '../courses/lmd/entd_l2/analyse_convexe_ch4';
import { ANALYSE_CONVEXE_CH5 } from '../courses/lmd/entd_l2/analyse_convexe_ch5';

export const CHAPTERS: CurriculumChapter[] = [
  ANALYSE_CONVEXE_CH1,
  ANALYSE_CONVEXE_CH2,
  ANALYSE_CONVEXE_CH3,
  ANALYSE_CONVEXE_CH4,
  ANALYSE_CONVEXE_CH5,
];
