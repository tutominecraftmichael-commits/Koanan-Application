/**
 * Figures des cours ENTD Licence 2 (fondateur, 2026-12-14 : « pas d'illustration, de dessin, de figures »).
 * Toutes les figures sont DESSINÉES PAR LE CODE à partir de coordonnées exactes (aucune image IA) :
 * - plan(...)      : repère orthonormé avec zones (polygones), segments, droites, cercles et points ;
 * - droiteNum(...) : droite graduée avec intervalles et points (pleins ou vides) ;
 * - courbe(...)    : courbes exactes (type 'function_plot', moteur SketchFigure) ;
 * - processus / cycle / pyramide / matrice / barres : schémas du moteur de KONAN.
 * Le SVG est posé sur une feuille claire (konan-svg-sheet), lisible en mode jour comme en mode nuit.
 */
import type {
  BarChartSpec,
  CycleDiagramSpec,
  FlowchartSpec,
  FunctionPlotSpec,
  LayeredStackSpec,
  Matrix2x2Spec,
  PointVisualSchema,
} from '../../../../lib/curriculum/types';

type Couleur = 'blue' | 'violet' | 'green' | 'orange' | 'slate' | 'red';
type P = [number, number];

const INK: Record<Couleur, string> = {
  blue: '#2563EB',
  violet: '#7C3AED',
  green: '#16A34A',
  orange: '#EA580C',
  slate: '#475569',
  red: '#DC2626',
};
const FILL: Record<Couleur, string> = {
  blue: '#DBEAFE',
  violet: '#EDE9FE',
  green: '#DCFCE7',
  orange: '#FFEDD5',
  slate: '#F1F5F9',
  red: '#FEE2E2',
};

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const n2 = (v: number) => (Math.round(v * 10) / 10).toString();
const fr = (v: number) => (Number.isInteger(v) ? String(v) : String(v).replace('.', ','));

export interface PlanSpec {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  /** Pas des graduations (1 par défaut) ; 0 = pas de graduation. */
  pas?: number;
  /** Axes affichés (vrai par défaut). */
  axes?: boolean;
  /** Hauteur du dessin en pixels (300 par défaut) : plus petite pour une frise. */
  hauteur?: number;
  xLabel?: string;
  yLabel?: string;
  zones?: { pts: P[]; color?: Couleur; label?: string; labelAt?: P; opacity?: number }[];
  droites?: { a: number; b: number; c: number; color?: Couleur; label?: string; labelAt?: P; dashed?: boolean }[];
  segments?: { a: P; b: P; color?: Couleur; dashed?: boolean; arrow?: boolean; label?: string; labelAt?: P; width?: number }[];
  /** Lignes brisées fines (courbes échantillonnées : ellipses, hyperboles, trajectoires). */
  courbes?: { pts: P[]; color?: Couleur; dashed?: boolean; width?: number; label?: string; labelAt?: P }[];
  cercles?: { c: P; r: number; color?: Couleur; fill?: boolean; dashed?: boolean; label?: string; labelAt?: P }[];
  /** r : rayon en pixels (4,5 par défaut) ; un gros point sert de nœud dans un graphe. */
  points?: { at: P; label?: string; color?: Couleur; hollow?: boolean; dx?: number; dy?: number; r?: number }[];
  textes?: { at: P; text: string; color?: Couleur; size?: number; bold?: boolean }[];
}

/** Repère orthonormé (même échelle sur les deux axes) dessiné en SVG. */
export function plan(title: string, caption: string, s: PlanSpec): PointVisualSchema {
  const W = 440;
  const H = s.hauteur ?? 300;
  const m = 30;
  const k = Math.min((W - 2 * m) / (s.xMax - s.xMin), (H - 2 * m) / (s.yMax - s.yMin));
  const ox = (W - k * (s.xMax - s.xMin)) / 2;
  const oy = (H - k * (s.yMax - s.yMin)) / 2;
  const X = (x: number) => ox + (x - s.xMin) * k;
  const Y = (y: number) => H - oy - (y - s.yMin) * k;
  const pt = (p: P) => `${n2(X(p[0]))},${n2(Y(p[1]))}`;
  const out: string[] = [];
  out.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" class="w-full max-w-md mx-auto" font-family="sans-serif">`);
  // Identifiant propre à la figure (plusieurs figures peuvent coexister dans la page)
  let h = 0;
  for (const ch of title) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const clip = `kfc${h.toString(36)}`;
  out.push(
    '<defs><marker id="kfa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#334155"/></marker>' +
      `<clipPath id="${clip}"><rect x="${n2(X(s.xMin) - 2)}" y="${n2(Y(s.yMax) - 2)}" width="${n2((s.xMax - s.xMin) * k + 4)}" height="${n2((s.yMax - s.yMin) * k + 4)}"/></clipPath></defs>`,
  );
  // Quadrillage léger
  const pas = s.pas ?? 1;
  if (pas > 0) {
    for (let x = Math.ceil(s.xMin / pas) * pas; x <= s.xMax + 1e-9; x += pas)
      out.push(`<line x1="${n2(X(x))}" y1="${n2(Y(s.yMin))}" x2="${n2(X(x))}" y2="${n2(Y(s.yMax))}" stroke="#E2E8F0" stroke-width="1"/>`);
    for (let y = Math.ceil(s.yMin / pas) * pas; y <= s.yMax + 1e-9; y += pas)
      out.push(`<line x1="${n2(X(s.xMin))}" y1="${n2(Y(y))}" x2="${n2(X(s.xMax))}" y2="${n2(Y(y))}" stroke="#E2E8F0" stroke-width="1"/>`);
  }
  // Zones
  for (const z of s.zones || []) {
    const c = z.color || 'blue';
    out.push(`<polygon points="${z.pts.map(pt).join(' ')}" fill="${FILL[c]}" fill-opacity="${z.opacity ?? 0.85}" stroke="${INK[c]}" stroke-width="2" stroke-linejoin="round"/>`);
  }
  // Axes
  if (s.axes !== false) {
    const y0 = Math.min(Math.max(0, s.yMin), s.yMax);
    const x0 = Math.min(Math.max(0, s.xMin), s.xMax);
    out.push(`<line x1="${n2(X(s.xMin))}" y1="${n2(Y(y0))}" x2="${n2(X(s.xMax) + 8)}" y2="${n2(Y(y0))}" stroke="#334155" stroke-width="1.5" marker-end="url(#kfa)"/>`);
    out.push(`<line x1="${n2(X(x0))}" y1="${n2(Y(s.yMin))}" x2="${n2(X(x0))}" y2="${n2(Y(s.yMax) - 8)}" stroke="#334155" stroke-width="1.5" marker-end="url(#kfa)"/>`);
    out.push(`<text x="${n2(X(s.xMax) + 12)}" y="${n2(Y(y0) + 4)}" font-size="12" font-weight="700" fill="#334155">${esc(s.xLabel ?? 'x')}</text>`);
    out.push(`<text x="${n2(X(x0) + 6)}" y="${n2(Y(s.yMax) - 2)}" font-size="12" font-weight="700" fill="#334155">${esc(s.yLabel ?? 'y')}</text>`);
    if (pas > 0) {
      const every = Math.max(1, Math.ceil((s.xMax - s.xMin) / pas / 10));
      let i = 0;
      for (let x = Math.ceil(s.xMin / pas) * pas; x <= s.xMax + 1e-9; x += pas, i++) {
        if (Math.abs(x - x0) < 1e-9 || i % every) continue;
        out.push(`<text x="${n2(X(x))}" y="${n2(Y(y0) + 13)}" font-size="10" text-anchor="middle" fill="#64748B">${fr(Math.round(x * 100) / 100)}</text>`);
      }
      i = 0;
      const everyY = Math.max(1, Math.ceil((s.yMax - s.yMin) / pas / 8));
      for (let y = Math.ceil(s.yMin / pas) * pas; y <= s.yMax + 1e-9; y += pas, i++) {
        if (Math.abs(y - y0) < 1e-9 || i % everyY) continue;
        out.push(`<text x="${n2(X(x0) - 5)}" y="${n2(Y(y) + 3.5)}" font-size="10" text-anchor="end" fill="#64748B">${fr(Math.round(y * 100) / 100)}</text>`);
      }
      out.push(`<text x="${n2(X(x0) - 5)}" y="${n2(Y(y0) + 13)}" font-size="10" text-anchor="end" fill="#64748B">0</text>`);
    }
  }
  // Droites ax + by = c, coupées au cadre
  for (const d of s.droites || []) {
    const c = d.color || 'slate';
    const pts: P[] = [];
    if (Math.abs(d.b) > 1e-12) {
      for (const x of [s.xMin, s.xMax]) pts.push([x, (d.c - d.a * x) / d.b]);
    }
    if (Math.abs(d.a) > 1e-12) {
      for (const y of [s.yMin, s.yMax]) pts.push([(d.c - d.b * y) / d.a, y]);
    }
    const inside = pts.filter(([x, y]) => x >= s.xMin - 1e-9 && x <= s.xMax + 1e-9 && y >= s.yMin - 1e-9 && y <= s.yMax + 1e-9);
    if (inside.length >= 2) {
      inside.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
      const [a, b] = [inside[0], inside[inside.length - 1]];
      out.push(`<line x1="${n2(X(a[0]))}" y1="${n2(Y(a[1]))}" x2="${n2(X(b[0]))}" y2="${n2(Y(b[1]))}" stroke="${INK[c]}" stroke-width="2"${d.dashed ? ' stroke-dasharray="6 4"' : ''}/>`);
    }
    if (d.label && d.labelAt) out.push(label(X(d.labelAt[0]), Y(d.labelAt[1]), d.label, INK[c], 11, true));
  }
  // Cercles (coupés au cadre)
  for (const ci of s.cercles || []) {
    const c = ci.color || 'blue';
    out.push(`<circle clip-path="url(#${clip})" cx="${n2(X(ci.c[0]))}" cy="${n2(Y(ci.c[1]))}" r="${n2(ci.r * k)}" fill="${ci.fill ? FILL[c] : 'none'}" fill-opacity="0.85" stroke="${INK[c]}" stroke-width="2"${ci.dashed ? ' stroke-dasharray="6 4"' : ''}/>`);
    if (ci.label && ci.labelAt) out.push(label(X(ci.labelAt[0]), Y(ci.labelAt[1]), ci.label, INK[c], 11, true));
  }
  // Courbes échantillonnées
  for (const cb of s.courbes || []) {
    const c = cb.color || 'blue';
    out.push(`<polyline clip-path="url(#${clip})" points="${cb.pts.map(pt).join(' ')}" fill="none" stroke="${INK[c]}" stroke-width="${cb.width ?? 2}" stroke-linejoin="round" stroke-linecap="round"${cb.dashed ? ' stroke-dasharray="6 4"' : ''}/>`);
    if (cb.label && cb.labelAt) out.push(label(X(cb.labelAt[0]), Y(cb.labelAt[1]), cb.label, INK[c], 11, true));
  }
  // Segments
  for (const g of s.segments || []) {
    const c = g.color || 'slate';
    out.push(`<line x1="${n2(X(g.a[0]))}" y1="${n2(Y(g.a[1]))}" x2="${n2(X(g.b[0]))}" y2="${n2(Y(g.b[1]))}" stroke="${INK[c]}" stroke-width="${g.width ?? 2.5}" stroke-linecap="round"${g.dashed ? ' stroke-dasharray="6 4"' : ''}${g.arrow ? ' marker-end="url(#kfa)"' : ''}/>`);
    if (g.label && g.labelAt) out.push(label(X(g.labelAt[0]), Y(g.labelAt[1]), g.label, INK[c], 11, true));
  }
  // Libellés de zones (au-dessus des traits)
  for (const z of s.zones || []) if (z.label && z.labelAt) out.push(label(X(z.labelAt[0]), Y(z.labelAt[1]), z.label, INK[z.color || 'blue'], 12, true));
  // Points
  for (const p of s.points || []) {
    const c = p.color || 'slate';
    out.push(`<circle cx="${n2(X(p.at[0]))}" cy="${n2(Y(p.at[1]))}" r="${p.r ?? 4.5}" fill="${p.hollow ? '#FFFFFF' : INK[c]}" stroke="${INK[c]}" stroke-width="2"/>`);
    if (p.label) out.push(label(X(p.at[0]) + (p.dx ?? 8), Y(p.at[1]) + (p.dy ?? -8), p.label, INK[c], 11, true, 'start'));
  }
  for (const t of s.textes || []) out.push(label(X(t.at[0]), Y(t.at[1]), t.text, INK[t.color || 'slate'], t.size ?? 11, t.bold ?? false));
  out.push('</svg>');
  return { type: 'geometry_svg', title, caption, svgContent: out.join('') };
}

function label(x: number, y: number, text: string, color: string, size: number, bold: boolean, anchor: 'start' | 'middle' | 'end' = 'middle'): string {
  return `<text x="${n2(x)}" y="${n2(y)}" font-size="${size}"${bold ? ' font-weight="700"' : ''} text-anchor="${anchor}" fill="${color}" stroke="#FFFFFF" stroke-width="3" paint-order="stroke">${esc(text)}</text>`;
}

export interface DroiteNumSpec {
  min: number;
  max: number;
  pas?: number;
  intervalles?: { from: number; to: number; color?: Couleur; label?: string }[];
  points?: { x: number; label?: string; color?: Couleur; hollow?: boolean; below?: string }[];
}

/** Droite graduée avec intervalles colorés et points pleins (inclus) ou vides (exclus). */
export function droiteNum(title: string, caption: string, s: DroiteNumSpec): PointVisualSchema {
  const W = 440;
  const H = 120;
  const m = 28;
  const X = (x: number) => m + ((x - s.min) / (s.max - s.min)) * (W - 2 * m);
  const yA = 70;
  const out: string[] = [];
  out.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" class="w-full max-w-md mx-auto" font-family="sans-serif">`);
  out.push('<defs><marker id="kfb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#334155"/></marker></defs>');
  out.push(`<line x1="${m - 10}" y1="${yA}" x2="${W - m + 14}" y2="${yA}" stroke="#334155" stroke-width="1.5" marker-end="url(#kfb)"/>`);
  const pas = s.pas ?? 1;
  for (let x = Math.ceil(s.min / pas) * pas; x <= s.max + 1e-9; x += pas) {
    out.push(`<line x1="${n2(X(x))}" y1="${yA - 4}" x2="${n2(X(x))}" y2="${yA + 4}" stroke="#334155" stroke-width="1.2"/>`);
    out.push(`<text x="${n2(X(x))}" y="${yA + 18}" font-size="10" text-anchor="middle" fill="#64748B">${fr(Math.round(x * 100) / 100)}</text>`);
  }
  for (const it of s.intervalles || []) {
    const c = it.color || 'blue';
    out.push(`<line x1="${n2(X(it.from))}" y1="${yA}" x2="${n2(X(it.to))}" y2="${yA}" stroke="${INK[c]}" stroke-width="6" stroke-linecap="round" stroke-opacity="0.85"/>`);
    if (it.label) out.push(label((X(it.from) + X(it.to)) / 2, yA - 14, it.label, INK[c], 12, true));
  }
  for (const p of s.points || []) {
    const c = p.color || 'slate';
    out.push(`<circle cx="${n2(X(p.x))}" cy="${yA}" r="5" fill="${p.hollow ? '#FFFFFF' : INK[c]}" stroke="${INK[c]}" stroke-width="2"/>`);
    if (p.label) out.push(label(X(p.x), yA - 14, p.label, INK[c], 11, true));
    if (p.below) out.push(label(X(p.x), yA + 34, p.below, INK[c], 11, true));
  }
  out.push('</svg>');
  return { type: 'geometry_svg', title, caption, svgContent: out.join('') };
}

// --------------------------------------------------------------------------
// Schémas dessinés (matières non mathématiques) : '\n' coupe une étiquette en lignes.
// --------------------------------------------------------------------------
const svgOpen = (W: number, H: number) =>
  `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" class="w-full max-w-md mx-auto" font-family="sans-serif">` +
  '<defs><marker id="kfd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#334155"/></marker></defs>';

/** Texte sur plusieurs lignes, centré verticalement sur y. */
function bloc(x: number, y: number, text: string, color: string, size: number, bold: boolean, anchor: 'start' | 'middle' | 'end' = 'middle'): string {
  const ls = text.split('\n');
  const lh = size + 3;
  const y0 = y - ((ls.length - 1) * lh) / 2 + size * 0.35;
  return ls.map((l, i) => label(x, y0 + i * lh, l, color, size, bold, anchor)).join('');
}
const largeur = (text: string, size: number) => Math.max(...text.split('\n').map((l) => l.length)) * size * 0.56;
const boite = (x: number, y: number, w: number, h: number, c: Couleur, r = 10) =>
  `<rect x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(h)}" rx="${r}" fill="${FILL[c]}" stroke="${INK[c]}" stroke-width="2"/>`;
const fleche = (x1: number, y1: number, x2: number, y2: number, double = false) =>
  `<line x1="${n2(x1)}" y1="${n2(y1)}" x2="${n2(x2)}" y2="${n2(y2)}" stroke="#334155" stroke-width="1.8" marker-end="url(#kfd)"${double ? ' marker-start="url(#kfd)"' : ''}/>`;

/** Étoile : une notion au centre, ses composantes autour. */
export function etoile(title: string, caption: string, centre: string, branches: { label: string; color?: Couleur }[], couleur: Couleur = 'blue'): PointVisualSchema {
  const W = 440;
  const H = 320;
  const cx = 220;
  const cy = 160;
  const out = [svgOpen(W, H)];
  const n = branches.length;
  const pos = branches.map((b, i) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
    const w = Math.max(84, largeur(b.label, 11) + 18);
    const h = b.label.split('\n').length * 14 + 12;
    let x = cx + 158 * Math.cos(a);
    const y = cy + 118 * Math.sin(a);
    x = Math.min(Math.max(x, w / 2 + 4), W - w / 2 - 4);
    return { x, y, w, h };
  });
  for (const p of pos) out.push(`<line x1="${cx}" y1="${cy}" x2="${n2(p.x)}" y2="${n2(p.y)}" stroke="#94A3B8" stroke-width="2"/>`);
  const wc = Math.max(110, largeur(centre, 12) + 24);
  const hc = centre.split('\n').length * 15 + 18;
  out.push(boite(cx - wc / 2, cy - hc / 2, wc, hc, couleur, hc / 2));
  out.push(bloc(cx, cy, centre, INK[couleur], 12, true));
  branches.forEach((b, i) => {
    const p = pos[i];
    const c = b.color || 'slate';
    out.push(boite(p.x - p.w / 2, p.y - p.h / 2, p.w, p.h, c, 8));
    out.push(bloc(p.x, p.y, b.label, INK[c], 11, true));
  });
  out.push('</svg>');
  return { type: 'geometry_svg', title, caption, svgContent: out.join('') };
}

/** Frise chronologique : repères au-dessus de l'axe, descriptions en dessous. */
export function frise(title: string, caption: string, etapes: { date: string; label: string; color?: Couleur }[]): PointVisualSchema {
  const W = 440;
  const maxL = Math.max(...etapes.map((e) => e.label.split('\n').length));
  const H = 96 + maxL * 14;
  const yA = 52;
  const out = [svgOpen(W, H)];
  out.push(fleche(14, yA, W - 10, yA));
  const pasX = (W - 40) / etapes.length;
  etapes.forEach((e, i) => {
    const x = 20 + pasX * (i + 0.5);
    const c = e.color || 'blue';
    out.push(`<circle cx="${n2(x)}" cy="${yA}" r="7" fill="${INK[c]}" stroke="#FFFFFF" stroke-width="2"/>`);
    out.push(bloc(x, yA - 22, e.date, INK[c], 12, true));
    out.push(bloc(x, yA + 26 + ((e.label.split('\n').length - 1) * 14) / 2, e.label, '#334155', 10.5, false));
  });
  out.push('</svg>');
  return { type: 'geometry_svg', title, caption, svgContent: out.join('') };
}

/** Cercles emboîtés : du plus large (premier) au plus étroit (dernier). */
export function emboites(title: string, caption: string, niveaux: { label: string; sub?: string; color?: Couleur }[]): PointVisualSchema {
  const W = 440;
  const H = 300;
  const cx = 220;
  const out = [svgOpen(W, H)];
  const n = niveaux.length;
  const dy = Math.min(46, 250 / (2 * n));
  niveaux.forEach((nv, i) => {
    const c = nv.color || (['slate', 'blue', 'violet', 'orange', 'green'] as Couleur[])[i % 5];
    const ry = 142 - i * dy;
    const rx = 212 - i * (dy * 1.35);
    const cy = H - 8 - ry;
    out.push(`<ellipse cx="${cx}" cy="${n2(cy)}" rx="${n2(rx)}" ry="${n2(ry)}" fill="${FILL[c]}" stroke="${INK[c]}" stroke-width="2"/>`);
  });
  niveaux.forEach((nv, i) => {
    const c = nv.color || (['slate', 'blue', 'violet', 'orange', 'green'] as Couleur[])[i % 5];
    const ry = 142 - i * dy;
    const top = H - 8 - 2 * ry;
    const last = i === n - 1;
    const k = nv.sub ? nv.sub.split('\n').length : 0;
    const y = last ? top + ry - (k * 13) / 2 : top + 18;
    out.push(bloc(cx, y, nv.label, INK[c], 12, true));
    if (nv.sub) out.push(bloc(cx, y + 10 + (k * 13) / 2, nv.sub, '#475569', 10, false));
  });
  out.push('</svg>');
  return { type: 'geometry_svg', title, caption, svgContent: out.join('') };
}

/** Entonnoir : étages de plus en plus étroits, notes à droite entre deux étages. */
export function entonnoir(
  title: string,
  caption: string,
  etages: { label: string; color?: Couleur }[],
  notes: { apres: number; text: string }[] = [],
): PointVisualSchema {
  const W = 440;
  const hE = 44;
  const g = 6;
  const n = etages.length;
  const H = 20 + n * (hE + g);
  const cx = notes.length ? 160 : 220;
  const w0 = notes.length ? 290 : 380;
  const w1 = notes.length ? 110 : 150;
  const wAt = (y: number) => w0 - ((w0 - w1) * y) / (n * (hE + g));
  const out = [svgOpen(W, H)];
  etages.forEach((e, i) => {
    const c = e.color || (['blue', 'violet', 'orange', 'green', 'slate'] as Couleur[])[i % 5];
    const yT = 10 + i * (hE + g);
    const a = wAt(yT - 10) / 2;
    const b = wAt(yT - 10 + hE) / 2;
    out.push(`<polygon points="${n2(cx - a)},${yT} ${n2(cx + a)},${yT} ${n2(cx + b)},${yT + hE} ${n2(cx - b)},${yT + hE}" fill="${FILL[c]}" stroke="${INK[c]}" stroke-width="2" stroke-linejoin="round"/>`);
    out.push(bloc(cx, yT + hE / 2, e.label, INK[c], 12, true));
  });
  for (const nt of notes) {
    const y = 10 + (nt.apres + 1) * (hE + g) - g / 2;
    const xE = cx + wAt(y - 10) / 2;
    out.push(`<line x1="${n2(xE + 4)}" y1="${n2(y)}" x2="${n2(cx + w0 / 2 - 6)}" y2="${n2(y)}" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="4 3"/>`);
    out.push(bloc(cx + w0 / 2, y, nt.text, '#334155', 10.5, true, 'start'));
  }
  out.push('</svg>');
  return { type: 'geometry_svg', title, caption, svgContent: out.join('') };
}

/** Lignes de cases reliées par des flèches (ex. problème → solution → indicateur). */
export function chaines(title: string, caption: string, entetes: string[], lignes: string[][], couleurs: Couleur[] = ['orange', 'blue', 'green']): PointVisualSchema {
  const W = 440;
  const k = entetes.length;
  const gap = 20;
  const wC = (W - 12 - gap * (k - 1)) / k;
  const hs = lignes.map((l) => Math.max(...l.map((t) => t.split('\n').length)) * 13 + 14);
  const H = 34 + hs.reduce((s, h) => s + h + 8, 0);
  const out = [svgOpen(W, H)];
  const xAt = (j: number) => 6 + j * (wC + gap);
  entetes.forEach((e, j) => out.push(bloc(xAt(j) + wC / 2, 16, e, INK[couleurs[j % couleurs.length]], 11.5, true)));
  let y = 32;
  lignes.forEach((l, i) => {
    l.forEach((t, j) => {
      const c = couleurs[j % couleurs.length];
      out.push(boite(xAt(j), y, wC, hs[i], c, 8));
      out.push(bloc(xAt(j) + wC / 2, y + hs[i] / 2, t, '#1E293B', 10.5, false));
      if (j < l.length - 1) out.push(fleche(xAt(j) + wC + 2, y + hs[i] / 2, xAt(j + 1) - 2, y + hs[i] / 2));
    });
    y += hs[i] + 8;
  });
  out.push('</svg>');
  return { type: 'geometry_svg', title, caption, svgContent: out.join('') };
}

/** Deux acteurs (boîtes) et les flèches qui les relient, sur une ou plusieurs rangées. */
export function echanges(
  title: string,
  caption: string,
  rangees: { titre?: string; gauche: string; droite: string; aller?: string; retour?: string; couleurs?: [Couleur, Couleur] }[],
): PointVisualSchema {
  const W = 440;
  const hR = 92;
  const H = rangees.length * hR + 6;
  const out = [svgOpen(W, H)];
  rangees.forEach((r, i) => {
    const y0 = i * hR + 6;
    const [cg, cd] = r.couleurs || (['blue', 'orange'] as [Couleur, Couleur]);
    if (r.titre) out.push(bloc(W / 2, y0 + 8, r.titre, '#334155', 11.5, true));
    const yB = y0 + 22;
    const hB = 52;
    out.push(boite(10, yB, 130, hB, cg));
    out.push(bloc(75, yB + hB / 2, r.gauche, INK[cg], 12, true));
    out.push(boite(W - 140, yB, 130, hB, cd));
    out.push(bloc(W - 75, yB + hB / 2, r.droite, INK[cd], 12, true));
    if (r.retour) {
      out.push(fleche(146, yB + 16, W - 146, yB + 16));
      out.push(fleche(W - 146, yB + 38, 146, yB + 38));
      if (r.aller) out.push(bloc(W / 2, yB + 6, r.aller, '#334155', 10, true));
      out.push(bloc(W / 2, yB + 49, r.retour, '#334155', 10, true));
    } else {
      out.push(fleche(146, yB + hB / 2, W - 146, yB + hB / 2));
      if (r.aller) out.push(bloc(W / 2, yB + hB / 2 - 12, r.aller, '#334155', 10, true));
    }
  });
  out.push('</svg>');
  return { type: 'geometry_svg', title, caption, svgContent: out.join('') };
}

/** Flèche de a vers b, raccourcie de da au départ et db à l'arrivée (pour ne pas entrer dans les nœuds). */
export function lien(a: P, b: P, da = 0.8, db = 0.8): { a: P; b: P } {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const ux = (b[0] - a[0]) / L;
  const uy = (b[1] - a[1]) / L;
  return { a: [a[0] + ux * da, a[1] + uy * da], b: [b[0] - ux * db, b[1] - uy * db] };
}

/** Points d'une ellipse de centre (cx ; cy) et de demi-axes a (horizontal) et b (vertical). */
export function ellipse(cx: number, cy: number, a: number, b: number, n = 72): P[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = (2 * Math.PI * i) / n;
    return [cx + a * Math.cos(t), cy + b * Math.sin(t)] as P;
  });
}

/** Points d'une courbe paramétrée t ↦ (x(t) ; y(t)) pour t de t0 à t1. */
export function param(fx: (t: number) => number, fy: (t: number) => number, t0: number, t1: number, n = 60): P[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = t0 + ((t1 - t0) * i) / n;
    return [fx(t), fy(t)] as P;
  });
}

/** Courbe(s) exacte(s), dessinées par SketchFigure. */
export const courbe = (title: string, caption: string, plot: FunctionPlotSpec): PointVisualSchema => ({
  type: 'function_plot',
  title,
  caption,
  plot,
});

export const processus = (title: string, caption: string, flowchart: FlowchartSpec): PointVisualSchema => ({
  type: 'flowchart',
  title,
  caption,
  flowchart,
});

export const cycle = (title: string, caption: string, spec: CycleDiagramSpec): PointVisualSchema => ({
  type: 'cycle_diagram',
  title,
  caption,
  cycle: spec,
});

export const pyramide = (title: string, caption: string, layeredStack: LayeredStackSpec): PointVisualSchema => ({
  type: 'layered_stack',
  title,
  caption,
  layeredStack,
});

export const matrice = (title: string, caption: string, matrix2x2: Matrix2x2Spec): PointVisualSchema => ({
  type: 'matrix_2x2',
  title,
  caption,
  matrix2x2,
});

export const barres = (title: string, caption: string, barChart: BarChartSpec): PointVisualSchema => ({
  type: 'bar_chart',
  title,
  caption,
  barChart,
});
