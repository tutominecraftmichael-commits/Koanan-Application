import type { HolidayBankItem } from '../types';
import maths from './maths';
import pc from './pc';
import svt from './svt';
import hg from './hg';
import francais from './francais';
import philo from './philo';

const items: HolidayBankItem[] = [...maths, ...pc, ...svt, ...hg, ...francais, ...philo];
export default items;
