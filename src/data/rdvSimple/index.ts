/**
 * « En simple » : ce que KONAN dit d'une leçon pendant un rendez-vous, avant le cours (fondateur, 2026-12-30 :
 * « il doit expliquer ça plus simplement… si on peut avoir des graphiques »). Une image de la vie de tous les jours,
 * et une figure quand elle aide à voir. Écrit à la main, un fichier par niveau, chargé seulement pour une séance.
 * Une leçon absente d'ici : la séance commence directement par le cours.
 */
import type { CurriculumGradeLevel, PointVisualSchema } from '../../lib/curriculum/types';

export interface SimpleView { text: string; figure?: PointVisualSchema }
export type SimpleBank = Record<string, SimpleView>;

const LOADERS: [RegExp, () => Promise<{ default: SimpleBank }>][] = [
  [/^terminale/, () => import('./terminale')],
];

let bank: SimpleBank = {};
const loaded = new Set<string>();

/** Charge les explications du niveau (une seule fois). */
export async function loadSimpleFor(grade: CurriculumGradeLevel): Promise<void> {
  for (const [re, load] of LOADERS) {
    if (!re.test(grade) || loaded.has(re.source)) continue;
    const m = await load();
    bank = { ...bank, ...m.default };
    loaded.add(re.source);
  }
}

export const simpleOf = (pointId: string): SimpleView | undefined => bank[pointId];
