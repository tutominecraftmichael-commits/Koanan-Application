/**
 * Paquet de cours : lmd_srit_l2_microcontroleur (SRIT Licence 2).
 * Matière : Microcontrôleur PIC (lmd_microcontroleur).
 */
import type { CurriculumChapter } from '../../lib/curriculum/types';
import { MICRO_CH1 } from '../courses/lmd/srit_l2/micro_a';
import { MICRO_CH2 } from '../courses/lmd/srit_l2/micro_b';
import { MICRO_CH3 } from '../courses/lmd/srit_l2/micro_c';
import { MICRO_CH4, MICRO_CH5 } from '../courses/lmd/srit_l2/micro_d';

export const CHAPTERS: CurriculumChapter[] = [MICRO_CH1, MICRO_CH2, MICRO_CH3, MICRO_CH4, MICRO_CH5];
