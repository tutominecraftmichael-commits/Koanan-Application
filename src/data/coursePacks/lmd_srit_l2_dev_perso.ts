/**
 * Paquet de cours : lmd_srit_l2_dev_perso (SRIT Licence 2).
 * Matière : Développement personnel, leçons de L2 (lmd_dev_perso).
 * Les chapitres sont ajoutés ici au fur et à mesure (vide = « Cours en préparation »).
 */
import type { CurriculumChapter } from '../../lib/curriculum/types';
import { DP_CH1, DP_CH2 } from '../courses/lmd/srit_l2/dev_perso_a';
import { DP_CH3, DP_CH4 } from '../courses/lmd/srit_l2/dev_perso_b';
import { DP_CH5 } from '../courses/lmd/srit_l2/dev_perso_c';

export const CHAPTERS: CurriculumChapter[] = [DP_CH1, DP_CH2, DP_CH3, DP_CH4, DP_CH5];
