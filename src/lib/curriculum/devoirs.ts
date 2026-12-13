/**
 * « Exercice type devoir » (2026-12-13) : outils communs à l'écran (DevoirExerciseView) et au contrôle
 * des cours (scripts/checkDevoirs.ts).
 */
import type { DevoirExercise, DevoirQuestion } from './types';

/** Mélange déterministe des propositions d'une question (la bonne réponse change de place). */
export function shuffledQuestion(q: DevoirQuestion, seed: string): DevoirQuestion {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619) >>> 0;
  const order = q.check.options.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0;
    const j = h % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return { ...q, check: { options: order.map((i) => q.check.options[i]), correct: order.indexOf(q.check.correct) } };
}

const FIGURE_RE = /\b(ci-dessous|ci-contre|ci-dessus|sur la figure|la figure|le schéma|le graphique|le tableau|le document)\b/i;

/** Problèmes de structure d'un exercice type devoir (liste vide = correct). */
export function devoirProblems(d: DevoirExercise, pointId: string): string[] {
  const out: string[] = [];
  if (d.id !== `${pointId}_devoir`) out.push(`identifiant attendu « ${pointId}_devoir »`);
  if (!d.statement?.trim()) out.push('énoncé vide');
  if (d.questions.length < 3 || d.questions.length > 4) out.push(`${d.questions.length} questions (3 ou 4 attendues)`);
  if (FIGURE_RE.test(d.statement)) out.push('l’énoncé renvoie à une figure, un schéma ou un tableau qui n’est pas affiché');
  d.questions.forEach((q, i) => {
    const n = `question ${i + 1}`;
    if (!q.ask?.trim()) out.push(`${n} : consigne vide`);
    if (!q.steps?.length) out.push(`${n} : pas de correction`);
    const opts = q.check?.options || [];
    if (opts.length < 3 || opts.length > 4) out.push(`${n} : ${opts.length} propositions (3 ou 4)`);
    if (new Set(opts.map((o) => o.replace(/\s+/g, ''))).size !== opts.length) out.push(`${n} : deux propositions identiques`);
    if (!(q.check?.correct >= 0 && q.check.correct < opts.length)) out.push(`${n} : index de la bonne réponse invalide`);
    if (FIGURE_RE.test(q.ask)) out.push(`${n} : renvoie à une figure ou un tableau absent`);
  });
  return out;
}
