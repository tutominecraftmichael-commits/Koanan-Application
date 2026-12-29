import type { InteractiveExercise } from './types';

/**
 * MÉLANGE DÉTERMINISTE DES PROPOSITIONS DE QCM
 *
 * Dans les cours historiques, la bonne réponse est presque toujours la proposition A.
 * Un élève peut donc « réussir » sans réfléchir. On mélange l'ordre d'affichage :
 * - de façon DÉTERMINISTE (graine = identifiant + énoncé + numéro de passage) : l'ordre ne bouge pas
 *   pendant que l'élève répond, mais il CHANGE quand la question revient (exerciseForReturn) ;
 * - en recalculant correctAnswerIndex pour que la vérification reste exacte.
 *
 * Ne sont pas mélangés : les Vrai/Faux (2 propositions) et les QCM contenant une
 * proposition de type « Toutes les réponses » / « Aucune » qui doit rester en dernier.
 */

/** Hachage FNV-1a 32 bits d'une chaîne. */
function hashString(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

/** Générateur pseudo-aléatoire reproductible (mulberry32). */
function seededRandom(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const ORDER_DEPENDENT_OPTION = /(toutes? les (r[ée]ponses|propositions)|aucune (des|de ces) (r[ée]ponses|propositions)|les deux|a et b|a, b et c)/i;

/** Peut-on changer l'ordre des propositions ? (pas les Vrai/Faux, pas « Toutes les réponses ») */
function canShuffle(exercise: InteractiveExercise): boolean {
  const options = exercise.options;
  const correct = exercise.correctAnswerIndex;
  if (!options || options.length <= 2 || correct === undefined || correct < 0 || correct >= options.length) return false;
  return !options.some(opt => ORDER_DEPENDENT_OPTION.test(opt));
}

function seededOrder(length: number, seed: string): number[] {
  const random = seededRandom(hashString(seed));
  const order = Array.from({ length }, (_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

function withOrder(exercise: InteractiveExercise, order: number[]): InteractiveExercise {
  const options = exercise.options!;
  const correct = exercise.correctAnswerIndex!;
  return {
    ...exercise,
    options: order.map(i => options[i]),
    correctAnswerIndex: order.indexOf(correct),
    // Les pistes suivent leur proposition
    ...(exercise.wrongHints ? { wrongHints: order.map(i => exercise.wrongHints![i] ?? null) } : {}),
  };
}

export function shuffleExerciseOptions(exercise: InteractiveExercise): InteractiveExercise {
  if (!canShuffle(exercise)) return exercise;
  return withOrder(exercise, seededOrder(exercise.options!.length, `${exercise.id}::${exercise.prompt}`));
}

/** Au-delà, l'ordre recommence (personne ne revoit 40 fois la même question). */
const MAX_PASSAGES = 40;

/**
 * Question qui REVIENT (fondateur, 2026-12-29 : « mélanger les réponses quand une question revient ») : l'élève doit
 * retrouver la réponse, pas se souvenir de sa place. `attempt` = numéro du passage (0 = première fois, même ordre
 * qu'avant). À chaque passage l'ordre change, et la bonne réponse n'est jamais à la même place qu'au passage précédent.
 */
export function exerciseForReturn(exercise: InteractiveExercise, attempt: number): InteractiveExercise {
  const n = Math.max(0, Math.floor(attempt)) % MAX_PASSAGES;
  let shown = shuffleExerciseOptions(exercise);
  let lastPlace = shown.correctAnswerIndex;
  for (let k = 1; k <= n; k++) {
    if (!canShuffle(exercise)) { shown = exercise; lastPlace = exercise.correctAnswerIndex; continue; }
    const seed = `${exercise.id}::${exercise.prompt}::${k}`;
    const order = seededOrder(exercise.options!.length, seed);
    const place = order.indexOf(exercise.correctAnswerIndex!);
    if (place === lastPlace) {
      const other = (place + 1 + (hashString(seed) % (order.length - 1))) % order.length;
      [order[place], order[other]] = [order[other], order[place]];
    }
    shown = withOrder(exercise, order);
    lastPlace = shown.correctAnswerIndex;
  }
  return shown;
}
