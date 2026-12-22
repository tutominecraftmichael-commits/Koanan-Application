/**
 * Paquet de cours : lmd_srit_l2_thermodynamique (SRIT Licence 2).
 * Matière : Thermodynamique (lmd_thermodynamique).
 */
import type { CurriculumChapter } from '../../lib/curriculum/types';
import { THERMO_CH1, THERMO_CH2 } from '../courses/lmd/srit_l2/thermo_a';
import { THERMO_CH3, THERMO_CH4 } from '../courses/lmd/srit_l2/thermo_b';
import { THERMO_CH5 } from '../courses/lmd/srit_l2/thermo_c';

export const CHAPTERS: CurriculumChapter[] = [THERMO_CH1, THERMO_CH2, THERMO_CH3, THERMO_CH4, THERMO_CH5];
