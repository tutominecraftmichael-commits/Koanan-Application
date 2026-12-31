/** Énoncé d'un cours du supérieur → texte simple : le lecteur des explications n'écrit ni formules LaTeX ni `code`. */
import { latexCommandsToUnicode } from '../../../components/common/MathRenderer';

const digits = (d: string, signs: string) => [...d].map((c) => (c === 'n' ? 'ⁿ' : signs[Number(c)])).join('');
/** Haut ou bas d'une fraction : entre parenthèses s'il contient un calcul. */
const part = (x: string) => (/[+\-−×·]|\\times|\S\s+\S/.test(x.trim()) ? `(${x.trim()})` : x.trim());

export function plainText(t: string): string {
  if (!/[$`\\*_^]/.test(t)) return t;
  const s = t
    .replace(/\{,\}/g, ',').replace(/\\%/g, '%').replace(/\\,/g, ' ').replace(/\\text\{([^{}]*)\}/g, '$1')
    .replace(/_(?:\{(\d+)\}|(\d+))/g, (_, a?: string, b?: string) => digits(a ?? b ?? '', '₀₁₂₃₄₅₆₇₈₉'))
    .replace(/\^(?:\{(\d+|n)\}|(\d+|n))/g, (_, a?: string, b?: string) => digits(a ?? b ?? '', '⁰¹²³⁴⁵⁶⁷⁸⁹'))
    .replace(/\\[dt]?frac\{([^{}]+)\}\{([^{}]+)\}/g, (_, a: string, b: string) => `${part(a)}/${part(b)}`);
  return latexCommandsToUnicode(s)
    // D_{total}, C_max → « D total », « C max »
    .replace(/_\{([^{}]*)\}/g, ' $1')
    .replace(/\b(\p{L})_(\p{Ll}+)/gu, '$1 $2')
    .replace(/[$`]/g, '')
    // *mot* en italique, sans toucher à **mot**
    .replace(/(^|[^*])\*([^*\s][^*]*)\*(?!\*)/g, '$1$2')
    .replace(/ {2,}/g, ' ');
}
/** Sans aucune mise en valeur (réponses, explication). */
export const bare = (t: string): string => plainText(t).replace(/\*\*/g, '');
