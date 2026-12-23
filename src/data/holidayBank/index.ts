import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import type { HolidayBankItem } from './types';

export type { HolidayBankItem } from './types';

/** Un fichier par niveau, chargé seulement quand l'élève ouvre une partie de l'Événement. */
const LOADERS: Record<string, () => Promise<{ default: HolidayBankItem[] }>> = {
  terminale: () => import('./terminale'),
  premiere: () => import('./premiere'),
  seconde: () => import('./seconde'),
  lmd_srit_l2: () => import('./lmd_srit_l2'),
  lmd_srit_l1: () => import('./lmd_srit_l1'),
  lmd_entd_l2: () => import('./lmd_entd_l2'),
  lmd_entd_l1: () => import('./lmd_entd_l1'),
};

export function holidayBankLevel(grade: string): string | null {
  for (const level of Object.keys(LOADERS)) if (grade.startsWith(level)) return level;
  return null;
}

/** Questions de la banque pour ce niveau, rangées par chapitre (les identifiants de chapitre sont partagés entre séries). */
export async function loadHolidayBank(grade: CurriculumGradeLevel | string): Promise<Map<string, HolidayBankItem[]>> {
  const out = new Map<string, HolidayBankItem[]>();
  const level = holidayBankLevel(grade);
  if (!level) return out;
  try {
    const items = (await LOADERS[level]()).default;
    for (const q of items) {
      const list = out.get(q.chapterId);
      if (list) list.push(q); else out.set(q.chapterId, [q]);
    }
  } catch { /* hors ligne et pas encore chargé : on garde les questions des leçons */ }
  return out;
}

/** Tous les niveaux d'un coup (contrôles hors appli). */
export async function loadWholeHolidayBank(): Promise<HolidayBankItem[]> {
  const all: HolidayBankItem[] = [];
  for (const load of Object.values(LOADERS)) all.push(...(await load()).default);
  return all;
}
