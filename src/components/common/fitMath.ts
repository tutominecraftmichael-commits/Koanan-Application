/**
 * Les formules tiennent sur l'écran (fondateur 2026-12-30) : sur un téléphone, 1 encadré « Formule » sur 8 dépassait.
 * 1. une longue formule passe à la ligne là où on le ferait dans un cahier (`breakableFormula`) ;
 * 2. ce qui reste trop large rapetisse juste ce qu'il faut (`fitWhenShown`).
 */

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

/** Équation de chimie écrite d'un bloc (\mathrm{A + B \longrightarrow C}) : coupée après un « + » ou une flèche, jamais dans une molécule. */
function splitEquation(inside: string): string {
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
  const last = inside.slice(from).trim();
  return parts.length ? `${parts.join(' ')} ${last ? `\\mathrm{${last}}` : ''}`.trim() : '';
}

/** Mots écrits dans une formule (\text{Courants induits dans une masse…}) : coupés entre deux mots, jamais devant « : » ou « ? ». */
function splitWords(command: string, inside: string): string {
  // La préparation des formules peut mettre un \text dans un \text (« mobile \;\text{(repos ou mouvement)} »)
  let words = inside;
  for (let n = 0; n < 2; n++) words = words.replace(/\s*\\;\\text\{([^{}]*)\}/g, ' $1').replace(/\\text\{([^{}]*)\}/g, '$1');
  if (/[{}$]|\\ /.test(words)) return '';
  const parts = words.length > 14 ? words.split(/(?<=[^\s«\\] )(?=[^\s:;?!%»])/) : [words];
  // « \text{POUR } i \text{ DE } 1 » : aussi après le dernier mot, jamais devant une unité (« 5\text{ m/s} »)
  const after = /[A-Za-zÀ-ÿ,;:.)] $/.test(words) ? '\\allowbreak ' : '';
  return parts.length > 1 || after || words !== inside ? `${parts.map((w) => `${command}{${w}}`).join('\\allowbreak ')}${after}` : '';
}

/** Une longue formule passe à la ligne là où on le ferait dans un cahier. */
export function breakableFormula(latex: string): string {
  if (/\\begin\{/.test(latex)) return latex;
  let out = '';
  let depth = 0;
  let round = 0; // parenthèses ouvertes : jamais de coupure dans « (x ; y) »
  let square = 0; // crochets vus : jamais de coupure dans « ]0 ; 1[ »
  for (let i = 0; i < latex.length; i++) {
    if (depth === 0) {
      const rest = latex.slice(i);
      const group = /^(\\text(?:bf|it)?|\\mathrm)\{/.exec(rest);
      // Argument sans accolades (x_\text{…}, \vec\text{…}) : ne pas le séparer
      if (group && !/(?:[_^]|\\(?:vec|bar|hat|overline|underline|sqrt|frac|mathbf|overrightarrow))\s*$/.test(out)) {
        const start = i + group[0].length;
        const end = closing(latex, start);
        const inside = end < 0 ? '' : latex.slice(start, end);
        const cut = group[1] === '\\mathrm' ? splitEquation(inside) : splitWords(group[1], inside);
        if (cut) { out += cut; i = end; continue; }
      }
      // Après une virgule ou un point-virgule, un « | », un grand espace
      const open = round === 0 && square % 2 === 0;
      const comma = /^[,;](?:\s|\\[ ,;:]|\\q?quad(?![a-zA-Z]))+/.exec(rest)?.[0];
      const gap = open ? /^(?:\|\s*\\;|\\q?quad(?![a-zA-Z]))\s*/ : /^\\;\s*\\;\s*/;
      const sign = comma && (open || rest.startsWith('\\text', comma.length)) ? comma : round ? undefined : gap.exec(rest)?.[0];
      if (sign) { out += `${sign}\\allowbreak `; i += sign.length - 1; continue; }
      if (latex[i] === '(') round++;
      else if (latex[i] === ')') round = Math.max(0, round - 1);
      else if (latex[i] === '[' || latex[i] === ']') square++;
    }
    if (latex[i] === '\\') { out += latex.slice(i, i + 2); i++; continue; }
    if (latex[i] === '{') depth++;
    else if (latex[i] === '}') depth--;
    out += latex[i];
  }
  return out;
}

/** En dessous de 55 %, une formule deviendrait illisible : elle reste à cette taille et défile. */
const SMALLEST = 0.55;
/** Plus étroit que la plus petite case de l'appli (tuile « Relier ») : toujours assez de place. */
const ALWAYS_FITS = 100;

interface Place { room: number; block: HTMLElement | null }

/** Textes à l'écran, et ceux qui attendent d'être réglés. */
const shown = new Set<HTMLElement>();
const waiting = new Set<HTMLElement>();
/** Bloc de chaque texte, et textes de chaque bloc : si le bloc change de largeur, on règle de nouveau. */
const blockOf = new Map<HTMLElement, HTMLElement>();
const inBlock = new Map<Element, { width: number; roots: Set<HTMLElement> }>();
let watcher: ResizeObserver | null = null;
let listening = false;

function schedule(root: HTMLElement): void {
  if (!waiting.size) queueMicrotask(flush);
  waiting.add(root);
}

function leave(root: HTMLElement): void {
  const block = blockOf.get(root);
  if (!block) return;
  blockOf.delete(root);
  const group = inBlock.get(block);
  group?.roots.delete(root);
  if (group && !group.roots.size) { inBlock.delete(block); watcher?.unobserve(block); }
}

function follow(root: HTMLElement, block: HTMLElement, width: number): void {
  if (!watcher || blockOf.get(root) === block) return;
  leave(root);
  blockOf.set(root, block);
  const group = inBlock.get(block);
  if (group) { group.roots.add(root); return; }
  inBlock.set(block, { width, roots: new Set([root]) });
  watcher.observe(block);
}

const sides = (style: CSSStyleDeclaration, name: 'padding' | 'margin'): number => (parseFloat(style[`${name}Left`]) || 0) + (parseFloat(style[`${name}Right`]) || 0);
const roomIn = (el: HTMLElement, style: CSSStyleDeclaration): number => el.clientWidth - sides(style, 'padding');

/** La partie la plus large que la formule ne peut pas couper. */
function widest(math: HTMLElement): number {
  const parts = [...math.querySelectorAll<HTMLElement>(':scope > .katex-html > .katex-base')].map((b) => b.offsetWidth);
  if (math.parentElement?.classList.contains('katex-display') && getComputedStyle(math).whiteSpace === 'nowrap') return parts.reduce((a, b) => a + b, 0);
  // Formule tenue avec sa ponctuation (« (x + 1). ») : elles passent à la ligne ensemble
  return Math.max(0, math.closest<HTMLElement>('[data-held]')?.offsetWidth || 0, ...parts);
}

/** Tout le lot en une fois, avant l'affichage : taille normale partout, puis toutes les mesures, puis les nouvelles tailles. */
function flush(): void {
  const maths = [...waiting].filter((root) => root.isConnected).flatMap((root) => [...root.querySelectorAll<HTMLElement>('.katex')].map((math) => ({ root, math })));
  waiting.clear();
  for (const { math } of maths) if (math.style.fontSize) math.style.fontSize = '';

  // Place disponible : le plus étroit des blocs qui contiennent la formule
  const known = new Map<HTMLElement, Place>();
  const placeIn = (el: HTMLElement | null): Place => {
    if (!el || el === document.body) return { room: Infinity, block: null };
    const seen = known.get(el);
    if (seen) return seen;
    const style = getComputedStyle(el);
    let place: Place;
    if (style.display.startsWith('inline') || style.display === 'contents') place = placeIn(el.parentElement);
    else {
      // Une fenêtre posée par-dessus la page ne dépend pas du bloc où elle est écrite
      const above = style.position === 'fixed' || style.position === 'absolute' ? window.innerWidth : placeIn(el.parentElement).room;
      // Le bloc a pu être élargi par la formule elle-même (tuile « Relier ») : ses bords et ses marges sont pris sur la place d'au-dessus
      const around = el.offsetWidth - el.clientWidth + sides(style, 'margin') + sides(style, 'padding');
      place = { room: el.clientWidth ? Math.min(above - around, roomIn(el, style)) : above, block: el };
    }
    known.set(el, place);
    return place;
  };

  const sizes: [HTMLElement, string][] = [];
  for (const { root, math } of maths) {
    const width = widest(math);
    if (width && width <= ALWAYS_FITS) continue;
    const { block } = placeIn(root.parentElement);
    if (block) follow(root, block, block.clientWidth ? roomIn(block, getComputedStyle(block)) : 0);
    const ratio = width ? placeIn(math.parentElement).room / width : 1;
    if (ratio < 0.995) sizes.push([math, `${(parseFloat(getComputedStyle(math).fontSize) * Math.max(SMALLEST, ratio * 0.985)).toFixed(2)}px`]);
  }
  for (const [math, size] of sizes) math.style.fontSize = size;
}

function listen(): void {
  if (listening) return;
  listening = true;
  const again = () => shown.forEach(schedule);
  window.addEventListener('resize', again); // le téléphone tourne
  document.fonts?.addEventListener?.('loadingdone', again); // les polices des formules arrivent
  if (typeof ResizeObserver === 'undefined') return;
  watcher = new ResizeObserver((entries) => {
    for (const { target, contentRect } of entries) {
      const group = inBlock.get(target);
      if (!group || Math.abs(group.width - contentRect.width) < 1) continue;
      group.width = contentRect.width;
      group.roots.forEach(schedule);
    }
  });
}

/** À appeler quand un texte à formules s'affiche (useLayoutEffect) ; rend la fonction qui arrête de le suivre. */
export function fitWhenShown(root: HTMLElement | null): (() => void) | undefined {
  if (!root) return undefined;
  listen();
  shown.add(root);
  schedule(root);
  return () => { shown.delete(root); waiting.delete(root); leave(root); };
}
