/** Fin du groupe ouvert à `from` (juste après l'accolade), ou -1. */
function closing(latex: string, from: number): number {
  let depth = 1;
  for (let i = from; i < latex.length; i++) {
    if (latex[i] === '\\') { i++; continue; }
    if (latex[i] === '{') depth++;
    else if (latex[i] === '}' && --depth === 0) return i;
  }
  return -1;
}

const ARROW = /^\\(?:longrightarrow|rightarrow|to|rightleftharpoons|longleftrightarrow|leftrightarrow|xrightarrow(?:\[[^\]]*\])?\{[^{}]*\}|xrightleftharpoons(?:\[[^\]]*\])?\{[^{}]*\})(?![a-zA-Z])/;

/**
 * Équation de chimie écrite d'un bloc (\mathrm{A + B \longrightarrow C}) : elle peut passer à la ligne après un « + »
 * ou une flèche, jamais au milieu d'une molécule.
 */
function breakableEquation(latex: string): string {
  const t = latex.trim();
  if (!t.startsWith('\\mathrm{')) return latex;
  const end = closing(t, 8);
  if (end < 0) return latex;
  const inside = t.slice(8, end);
  const parts: string[] = [];
  let depth = 0;
  let from = 0;
  const cut = (at: number, sign: string) => { parts.push(`\\mathrm{${inside.slice(from, at).trim()}}`, sign); from = at + sign.length; };
  for (let i = 0; i < inside.length; i++) {
    const arrow = depth === 0 && inside[i] === '\\' ? ARROW.exec(inside.slice(i)) : null;
    if (arrow) { cut(i, arrow[0]); i = from - 1; continue; }
    if (inside[i] === '\\') { i++; continue; }
    if (inside[i] === '{') depth++;
    else if (inside[i] === '}') depth--;
    else if (depth === 0 && inside[i] === '+' && inside[i - 1] === ' ' && inside[i + 1] === ' ') cut(i, '+');
  }
  if (!parts.length) return latex;
  const last = inside.slice(from).trim();
  return `${parts.join(' ')} ${last ? `\\mathrm{${last}}` : ''}${t.slice(end + 1)}`.trim();
}

/** Phrase écrite dans une formule (\text{Courants induits dans une masse…}) : elle passe à la ligne entre deux mots. */
function breakableWords(latex: string): string {
  let out = '';
  let depth = 0;
  for (let i = 0; i < latex.length; i++) {
    if (depth === 0 && latex.startsWith('\\text{', i)) {
      const end = closing(latex, i + 6);
      const words = end < 0 ? '' : latex.slice(i + 6, end);
      if (words.length > 14 && !/[\\{}$]/.test(words)) {
        out += words.split(/(?<=\S )(?=\S)/).map((w) => `\\text{${w}}`).join('\\allowbreak ');
        i = end;
        continue;
      }
    }
    // Entre deux morceaux : « A,\; B » ou « A \;|\; B »
    if (depth === 0 && latex.startsWith('\\; ', i) && /[,;|]\s*$/.test(latex.slice(0, i))) { out += '\\;\\allowbreak '; i += 2; continue; }
    if (latex[i] === '\\') { out += latex.slice(i, i + 2); i++; continue; }
    if (latex[i] === '{') depth++;
    else if (latex[i] === '}') depth--;
    out += latex[i];
  }
  return out;
}

/** Une longue formule passe à la ligne là où on le ferait dans un cahier. */
export const breakableFormula = (latex: string): string => (/\\begin\{/.test(latex) ? latex : breakableWords(breakableEquation(latex)));

/**
 * Une formule encore plus large que la feuille rapetisse pour tenir, au lieu d'être coupée sur un téléphone. En dessous
 * de 55 % elle deviendrait illisible : elle reste à cette taille et défile.
 */
const SMALLEST = 0.55;

/** Place disponible : le plus étroit des blocs qui contiennent la formule. */
function roomFor(math: HTMLElement, root: HTMLElement): number {
  let room = Infinity;
  for (let el = math.parentElement; el; el = el.parentElement) {
    const style = getComputedStyle(el);
    if (!style.display.startsWith('inline') && el.clientWidth) {
      room = Math.min(room, el.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight));
    }
    if (el === root) break;
  }
  return room;
}

export function fitMath(root: HTMLElement | null): void {
  if (!root) return;
  for (const math of root.querySelectorAll<HTMLElement>('.katex')) {
    if (math.style.fontSize) math.style.fontSize = '';
    let width = 0;
    for (const base of math.querySelectorAll<HTMLElement>('.katex-html > .katex-base')) width = Math.max(width, base.getBoundingClientRect().width);
    if (!width) continue;
    const ratio = roomFor(math, root) / width;
    if (ratio < 0.995) math.style.fontSize = `${(parseFloat(getComputedStyle(math).fontSize) * Math.max(SMALLEST, ratio * 0.985)).toFixed(2)}px`;
  }
}
