/**
 * Paquet de cours : lmd_entd_l2_marketing_digital (ENTD Licence 2).
 * Matière : Marketing digital (lmd_marketing_digital), 4 chapitres, 15 mini-leçons.
 */
import type { CurriculumChapter } from '../../lib/curriculum/types';
import { MARKETING_DIGITAL_CH1 } from '../courses/lmd/entd_l2/marketing_digital_ch1';
import { MARKETING_DIGITAL_CH2 } from '../courses/lmd/entd_l2/marketing_digital_ch2';
import { MARKETING_DIGITAL_CH3 } from '../courses/lmd/entd_l2/marketing_digital_ch3';
import { MARKETING_DIGITAL_CH4 } from '../courses/lmd/entd_l2/marketing_digital_ch4';

export const CHAPTERS: CurriculumChapter[] = [
  MARKETING_DIGITAL_CH1,
  MARKETING_DIGITAL_CH2,
  MARKETING_DIGITAL_CH3,
  MARKETING_DIGITAL_CH4,
];
