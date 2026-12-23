/**
 * Paquet de cours : lmd_srit_l2_tef (SRIT Licence 2).
 * Matière : Techniques d'expression française, leçons de L2 (lmd_tef).
 * Les chapitres sont ajoutés ici au fur et à mesure (vide = « Cours en préparation »).
 */
import type { CurriculumChapter } from '../../lib/curriculum/types';
import { TEF_CH1, TEF_CH2 } from '../courses/lmd/srit_l2/tef_a';
import { TEF_CH3, TEF_CH4 } from '../courses/lmd/srit_l2/tef_b';
import { TEF_CH5, TEF_CH6 } from '../courses/lmd/srit_l2/tef_c';

export const CHAPTERS: CurriculumChapter[] = [TEF_CH1, TEF_CH2, TEF_CH3, TEF_CH4, TEF_CH5, TEF_CH6];
