/**
 * Paquet de cours : lmd_entd_l2_management_grh (ENTD Licence 2).
 * Matière : Management et gestion des ressources humaines (lmd_management_grh),
 * 6 chapitres, 20 mini-leçons (le chapitre 7 du programme, cadre juridique, est un exposé sans contenu).
 */
import type { CurriculumChapter } from '../../lib/curriculum/types';
import { MANAGEMENT_GRH_CH1, MANAGEMENT_GRH_CH2 } from '../courses/lmd/entd_l2/management_grh_a';
import { MANAGEMENT_GRH_CH3, MANAGEMENT_GRH_CH4 } from '../courses/lmd/entd_l2/management_grh_b';
import { MANAGEMENT_GRH_CH5, MANAGEMENT_GRH_CH6 } from '../courses/lmd/entd_l2/management_grh_c';

export const CHAPTERS: CurriculumChapter[] = [
  MANAGEMENT_GRH_CH1,
  MANAGEMENT_GRH_CH2,
  MANAGEMENT_GRH_CH3,
  MANAGEMENT_GRH_CH4,
  MANAGEMENT_GRH_CH5,
  MANAGEMENT_GRH_CH6,
];
