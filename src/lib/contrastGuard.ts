/**
 * Garde de contraste (2026-12-21) : plus aucun texte invisible, en mode jour comme en mode nuit.
 *
 * Le « filet de sécurité » du mode clair (src/index.css) devine la couleur du fond d'après les noms de classes.
 * Quand il se trompe (fond posé en style, dégradé, panneau qui reste sombre comme la calculatrice), un texte
 * devient foncé sur foncé ; des écrans écrits sans variante « dark: » donnent l'inverse en mode nuit.
 * Ici on MESURE : pour chaque texte affiché, on calcule la vraie couleur du fond (fonds des parents, calques
 * posés en absolu derrière le texte, transparences, dégradés) et, si le texte est vraiment illisible, on le fonce
 * ou on l'éclaircit juste ce qu'il faut en gardant sa teinte. Les textes lisibles ne sont jamais touchés.
 * Texte sur photo : fond inconnu, on ne touche pas. Désactivable sur un bloc avec l'attribut data-contrast-skip.
 */

type RGBA = [number, number, number, number];
/** Calque de fond : couleur, 'unknown' (photo, image) ou null (aucun fond) */
type Layer = RGBA | 'unknown' | null;

const MIN_RATIO = 2; // en dessous, le texte est jugé illisible
const TARGET_RATIO = 4.5; // on corrige jusqu'à ce niveau (lecture confortable)
const FLAG = 'data-cg';

let probe: CanvasRenderingContext2D | null = null;
const colorCache = new Map<string, RGBA | null>();

/** Toute couleur CSS (rgb, oklch, hex…) → RGBA sRGB. */
function toRGBA(css: string): RGBA | null {
  if (!css) return null;
  const hit = colorCache.get(css);
  if (hit !== undefined) return hit;
  let out: RGBA | null = null;
  const m = css.match(/^rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/);
  if (m) {
    const a = m[4] === undefined ? 1 : m[4].endsWith('%') ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
    out = [+m[1], +m[2], +m[3], a];
  } else if (css === 'transparent') {
    out = [0, 0, 0, 0];
  } else {
    // oklch(), color(srgb …), etc. : le navigateur convertit en dessinant 1 pixel
    try {
      if (!probe) {
        const c = document.createElement('canvas');
        c.width = 1; c.height = 1;
        probe = c.getContext('2d', { willReadFrequently: true });
      }
      if (probe) {
        probe.clearRect(0, 0, 1, 1);
        probe.fillStyle = '#000';
        probe.fillStyle = css;
        probe.fillRect(0, 0, 1, 1);
        const d = probe.getImageData(0, 0, 1, 1).data;
        out = [d[0], d[1], d[2], d[3] / 255];
      }
    } catch { out = null; }
  }
  if (colorCache.size > 2000) colorCache.clear();
  colorCache.set(css, out);
  return out;
}

const over = (top: RGBA, bottom: RGBA): RGBA => {
  const a = top[3] + bottom[3] * (1 - top[3]);
  if (a <= 0) return [0, 0, 0, 0];
  const mix = (i: number) => (top[i] * top[3] + bottom[i] * bottom[3] * (1 - top[3])) / a;
  return [mix(0), mix(1), mix(2), a];
};

const lum = (c: RGBA) => {
  const f = (v: number) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); };
  return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]);
};
const ratio = (a: RGBA, b: RGBA) => { const l1 = lum(a), l2 = lum(b); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); };

/** Moyenne des couleurs d'un dégradé ; 'unknown' si image ; null si aucun. */
function gradientLayer(bgImage: string): Layer {
  if (!bgImage || bgImage === 'none') return null;
  if (bgImage.includes('url(')) return 'unknown';
  const stops = bgImage.match(/(rgba?\([^)]*\)|oklch\([^)]*\)|oklab\([^)]*\)|color\([^)]*\)|#[0-9a-fA-F]{3,8}\b)/g);
  if (!stops || !stops.length) return null;
  const cols = stops.map(toRGBA).filter(Boolean) as RGBA[];
  if (!cols.length) return null;
  const s = cols.reduce((acc, c) => [acc[0] + c[0], acc[1] + c[1], acc[2] + c[2], acc[3] + c[3]] as RGBA, [0, 0, 0, 0] as RGBA);
  return [s[0] / cols.length, s[1] / cols.length, s[2] / cols.length, s[3] / cols.length];
}

/** Fond propre d'un élément (couleur + dégradé), mémorisé pendant un passage. */
function ownLayer(el: Element, memo: Map<Element, Layer>): Layer {
  const hit = memo.get(el);
  if (hit !== undefined) return hit;
  let out: Layer = null;
  const tag = el.tagName;
  if (tag === 'IMG' || tag === 'VIDEO' || tag === 'CANVAS' || tag === 'PICTURE' || tag === 'IFRAME') {
    out = 'unknown';
  } else {
    const cs = getComputedStyle(el);
    if (cs.display !== 'none' && cs.visibility !== 'hidden') {
      const g = gradientLayer(cs.backgroundImage);
      if (g === 'unknown') out = 'unknown';
      else {
        const bg = toRGBA(cs.backgroundColor);
        let l: RGBA | null = bg && bg[3] > 0 ? bg : null;
        if (g) l = l ? over(g, l) : g;
        // L'opacité d'un parent s'applique aussi au texte (le rapport texte/fond ne change pas) : ignorée ici
        out = l && l[3] > 0.01 ? l : null;
      }
    }
  }
  memo.set(el, out);
  return out;
}

/**
 * Fond réellement vu au centre de `el` (null = inconnu).
 * Remonte les parents ET regarde, à chaque étage, les calques posés en absolu derrière (fond décoratif, dégradé).
 */
function backgroundAt(el: HTMLElement, rect: DOMRect, memo: Map<Element, Layer>): RGBA | null {
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const layers: RGBA[] = [];
  // true = fond opaque atteint ; 'stop' = fond inconnu (image)
  const push = (l: Layer): boolean | 'stop' => {
    if (l === 'unknown') return 'stop';
    if (l) { layers.push(l); if (l[3] >= 0.98) return true; }
    return false;
  };
  let node: Element = el;
  for (let depth = 0; depth < 40; depth++) {
    const own = push(ownLayer(node, memo));
    if (own === 'stop') return null;
    if (own) break;
    const parent: Element | null = node.parentElement;
    if (!parent) break;
    // Calques frères positionnés SOUS `node` (avant lui dans le DOM, ou z-index négatif) qui couvrent le texte
    let opaque = false;
    const sibs = parent.children;
    if (sibs.length > 1 && sibs.length < 60) {
      for (let i = sibs.length - 1; i >= 0; i--) {
        const s = sibs[i];
        if (s === node || s.tagName === 'STYLE' || s.tagName === 'SCRIPT') continue;
        const scs = getComputedStyle(s);
        if (scs.position !== 'absolute' && scs.position !== 'fixed') continue;
        const before = !!(s.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING);
        if (!before && !(parseInt(scs.zIndex, 10) < 0)) continue;
        let l = ownLayer(s, memo);
        if (!l) continue;
        const op = parseFloat(scs.opacity);
        if (l !== 'unknown' && op < 1) { if (op < 0.05) continue; l = [l[0], l[1], l[2], l[3] * op]; }
        const sr = s.getBoundingClientRect();
        if (x < sr.left || x > sr.right || y < sr.top || y > sr.bottom) continue;
        const res = push(l);
        if (res === 'stop') return null;
        if (res) { opaque = true; break; }
      }
    }
    if (opaque) break;
    node = parent;
  }
  let c: RGBA = [255, 255, 255, 1]; // toile du navigateur
  for (let i = layers.length - 1; i >= 0; i--) c = over(layers[i], c);
  return c;
}

/** Couleur la plus proche de l'originale qui se lit bien sur ce fond (garde la teinte). */
function fixColor(text: RGBA, bg: RGBA): string {
  const towardDark = lum(bg) > 0.18;
  const target: RGBA = towardDark ? [15, 23, 42, 1] : [255, 255, 255, 1];
  for (let t = 0.2; t < 1; t += 0.1) {
    const c: RGBA = [
      text[0] + (target[0] - text[0]) * t,
      text[1] + (target[1] - text[1]) * t,
      text[2] + (target[2] - text[2]) * t,
      1,
    ];
    if (ratio(c, bg) >= TARGET_RATIO) return `rgb(${Math.round(c[0])}, ${Math.round(c[1])}, ${Math.round(c[2])})`;
  }
  return towardDark ? '#0F172A' : '#FFFFFF';
}

/** La couleur (texte ou fond) est-elle en plein fondu, sur l'élément ou un proche parent ? */
function colorInTransition(el: Element): boolean {
  let node: Element | null = el;
  for (let i = 0; i < 4 && node; i++) {
    for (const a of node.getAnimations?.() || []) {
      const prop = (a as CSSTransition).transitionProperty;
      if (a.playState === 'running' && prop && /color|background|opacity/.test(prop)) return true;
    }
    node = node.parentElement;
  }
  return false;
}

/** Éléments qui portent directement du texte (ou une saisie), dans `root`. */
function textHosts(root: Element): Set<HTMLElement> {
  const hosts = new Set<HTMLElement>();
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.nodeValue && n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
  });
  let n: Node | null = walker.nextNode();
  while (n) {
    const p = n.parentElement;
    if (p instanceof HTMLElement && p.tagName !== 'SCRIPT' && p.tagName !== 'STYLE' && p.tagName !== 'NOSCRIPT') hosts.add(p);
    n = walker.nextNode();
  }
  root
    .querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=hidden]), textarea, select')
    .forEach((e) => hosts.add(e as HTMLElement));
  return hosts;
}

function restore(el: HTMLElement): void {
  if (!el.hasAttribute(FLAG)) return;
  el.style.removeProperty('color');
  const orig = el.getAttribute(FLAG);
  if (orig) el.style.setProperty('color', orig);
  el.removeAttribute(FLAG);
}

/** Vrai si l'élément est à revoir après un fondu (couleur mesurée au milieu du changement). */
function checkElement(el: HTMLElement, memo: Map<Element, Layer>): boolean | void {
  if (!el.isConnected || el.closest('[data-contrast-skip], .katex-mathml, svg')) return;
  restore(el); // on repart toujours de la couleur d'origine (le fond a pu changer)
  const cs = getComputedStyle(el);
  if (cs.visibility === 'hidden' || cs.display === 'none') return;
  if (cs.backgroundClip === 'text' || cs.getPropertyValue('-webkit-background-clip') === 'text') return;
  const fill = toRGBA(cs.getPropertyValue('-webkit-text-fill-color'));
  if (fill && fill[3] === 0) return; // texte en dégradé
  const rect = el.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;
  const raw = toRGBA(cs.color);
  if (!raw || raw[3] < 0.05) return;
  const bg = backgroundAt(el, rect, memo);
  if (!bg) return;
  const text = over(raw, bg);
  const cur = ratio(text, bg);
  // Texte voulu clair (text-white…) que le filet du mode jour a foncé alors que le fond est coloré/sombre
  if (lum(bg) < 0.25 && lum(text) < 0.08 && document.documentElement.classList.contains('light') && intendedLight(el)) {
    const white: RGBA = [255, 255, 255, 1];
    if (ratio(white, bg) >= Math.max(3, cur + 0.5)) {
      el.setAttribute(FLAG, el.style.getPropertyValue('color') || '');
      el.style.setProperty('color', '#FFFFFF', 'important');
      return;
    }
  }
  if (cur >= MIN_RATIO) return;
  // Bouton qui passe de gris à bleu : à mi-chemin le texte paraît illisible, on attend la fin du fondu
  if (colorInTransition(el)) return true;
  el.setAttribute(FLAG, el.style.getPropertyValue('color') || '');
  el.style.setProperty('color', fixColor(text, bg), 'important');
}

const LIGHT_TEXT = /^text-(white|(slate|gray|zinc|neutral|stone|blue|indigo|sky|amber|yellow|rose|red|emerald|green|orange|violet|purple|pink|cyan|teal)-(50|100|200|300))(\/\d+)?$/;
const ANY_TEXT_COLOR = /^text-(white|black|\[#|(slate|gray|zinc|neutral|stone|blue|indigo|sky|amber|yellow|rose|red|emerald|green|orange|violet|purple|pink|cyan|teal|lime|fuchsia)-\d)/;

/** La couleur de texte écrite par le designer (classe sans « dark: », sur l'élément ou un proche parent) est-elle claire ? */
function intendedLight(el: Element): boolean {
  let node: Element | null = el;
  for (let i = 0; i < 4 && node; i++) {
    const cls = node.getAttribute('class');
    if (cls) {
      const tokens = cls.split(/\s+/).filter((t) => t && !t.includes(':')).map((t) => t.replace(/^!/, ''));
      const colorTok = tokens.filter((t) => ANY_TEXT_COLOR.test(t));
      if (colorTok.length) return colorTok.some((t) => LIGHT_TEXT.test(t));
    }
    node = node.parentElement;
  }
  return false;
}

let observer: MutationObserver | null = null;
let pending = new Set<Element>();
let timer = 0;
let fullScan = false;
/** Éléments à revoir après leur fondu. */
const retry = new Set<Element>();
let retryTimer = 0;
function retryLater(el: Element): void {
  retry.add(el);
  if (retryTimer) return;
  retryTimer = window.setTimeout(() => {
    retryTimer = 0;
    retry.forEach((e) => pending.add(e));
    retry.clear();
    schedule();
  }, 250);
}

function scan(): void {
  timer = 0;
  if (!document.body) return;
  const roots = fullScan ? [document.body] : [...pending].filter((r) => r.isConnected);
  fullScan = false;
  pending = new Set();
  if (!roots.length) return;
  observer?.disconnect();
  const t0 = performance.now();
  try {
    const memo = new Map<Element, Layer>();
    const seen = new Set<HTMLElement>();
    for (const root of roots) {
      const hosts = textHosts(root);
      if (root instanceof HTMLElement && [...root.childNodes].some((c) => c.nodeType === 3 && c.nodeValue?.trim())) hosts.add(root);
      for (const h of hosts) {
        if (seen.has(h)) continue;
        seen.add(h);
        if (checkElement(h, memo)) retryLater(h);
      }
    }
  } catch (e) {
    console.warn('[KONAN] garde de contraste :', e);
  } finally {
    if (import.meta.env.DEV) {
      const w = window as Window & { __contrastScans?: number[] };
      (w.__contrastScans ||= []).push(Math.round(performance.now() - t0));
    }
    watch();
  }
}

function schedule(full = false): void {
  if (full) fullScan = true;
  if (timer) return;
  timer = window.setTimeout(scan, full ? 80 : 200);
}

function watch(): void {
  if (!observer) {
    observer = new MutationObserver((list) => {
      let full = false;
      for (const m of list) {
        if (m.type === 'attributes' && (m.target === document.documentElement || m.target === document.body)) {
          full = true; // changement de thème
          continue;
        }
        const t = m.target.nodeType === 1 ? (m.target as Element) : m.target.parentElement;
        // Un fond qui change (classe) peut rendre illisible tout ce qui est dedans : on revérifie le bloc entier
        if (t) pending.add(t);
      }
      schedule(full);
    });
  }
  // Pas d'observation des styles : les animations les changent à chaque image.
  // Les états (désactivé, choisi…) changent les couleurs SANS changer la classe : un bouton « Continuer » qui
  // devenait bleu gardait le texte gris de son état désactivé (2026-12-28).
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'disabled', 'aria-disabled', 'aria-pressed', 'aria-selected', 'aria-checked', 'aria-current', 'data-state'], childList: true, subtree: true, characterData: true });
}

/** Démarre la garde (une seule fois). `?contraste=off` la coupe (pour comparer en développement). */
export function startContrastGuard(): void {
  if (typeof window === 'undefined' || typeof MutationObserver === 'undefined' || observer) return;
  try { if (new URLSearchParams(location.search).get('contraste') === 'off') return; } catch { /* rien */ }
  watch();
  schedule(true);
  // Animations d'entrée, polices chargées : une seconde passe complète un peu plus tard
  window.setTimeout(() => schedule(true), 1500);
  let rt = 0;
  window.addEventListener('resize', () => { window.clearTimeout(rt); rt = window.setTimeout(() => schedule(true), 400); });
}
