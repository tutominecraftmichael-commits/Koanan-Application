/**
 * PROGRAMME RACCOURCI LE SOIR (2026-12-31, « la gestion du temps anti-burnout encore plus performante »).
 *
 * Le programme du jour était figé : ouvert à 22 h, il demandait encore 10 mini-leçons. Maintenant il se raccourcit
 * quand il reste peu de temps avant la fin de la soirée, et quand l'élève a répondu « Fatigué » ou « Difficile » à
 * « Comment était ta journée ? ». Il ne fait que diminuer, ce qui est commencé reste, et rien n'est repris.
 * Calcul pur (testé à part) ; branché dans dailyQuests.ts.
 */

/** Sans rythme validé, la soirée de travail finit à 22 h 30. */
export const DEFAULT_EVENING_END = 22 * 60 + 30;
/** Créneau fini tôt (18 h 30) : il n'est pas tard pour autant. */
export const EARLIEST_LATE = 21 * 60;
/** Avant 5 h du matin : la nuit n'est pas finie. */
const NIGHT_END = 5 * 60;

export type LightStep = 'fatigue' | '60' | '30' | 'fin';

/** Il est tard ? Minutes de travail qui restent, et l'étape (chacune ne raccourcit qu'une fois). null : pas tard. */
export function lateStep(minute: number, end: number): { step: LightStep; left: number } | null {
  if (minute < NIGHT_END) return { step: 'fin', left: 0 };
  const left = Math.max(EARLIEST_LATE, end) - minute;
  if (left >= 60) return null;
  return left >= 30 ? { step: '60', left } : left > 0 ? { step: '30', left } : { step: 'fin', left: 0 };
}

/**
 * Ramène les mini-leçons qui restent à `capacity` (1 au moins) : d'abord les plus longues lignes, jusqu'à 1 ; puis on
 * retire les lignes pas commencées, un devoir en dernier. Une ligne finie ou commencée ne disparaît jamais.
 */
export function lightenQuests<T extends { target: number; homework?: unknown }>(quests: T[], doneOf: (q: T) => number, capacity: number): T[] {
  const list = quests.map((q) => ({ q, done: doneOf(q), left: Math.max(0, q.target - doneOf(q)) }));
  const total = () => list.reduce((a, x) => a + x.left, 0);
  const max = Math.max(1, Math.floor(capacity));
  while (total() > max) {
    const longest = Math.max(...list.map((x) => x.left));
    if (longest > 1) {
      // À égalité, la dernière ligne (la moins importante) diminue d'abord
      const k = list.map((x) => x.left).lastIndexOf(longest);
      list[k].left--;
      continue;
    }
    const removable = list.filter((x) => x.done === 0);
    const drop = [...removable].reverse().find((x) => !x.q.homework) || removable[removable.length - 1];
    if (!drop) break;
    list.splice(list.indexOf(drop), 1);
  }
  return list.map(({ q, done, left }) => (left > 0 && done + left < q.target ? { ...q, target: done + left } : q));
}
