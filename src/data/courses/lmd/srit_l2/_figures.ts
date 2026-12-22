/**
 * Figures des cours SRIT Licence 2 (dessinées par le code, aucune image IA).
 * Reprend tous les schémas des cours de Licence 2 (entd_l2/_figures) et ajoute ceux des bases de données :
 * - ea(...)      : schéma entités / associations (Merise) avec cardinalités écrites côté entité ;
 * - tables(...)  : schéma relationnel (relations, clé primaire soulignée, clés étrangères #) et flèches vers la clé référencée ;
 * - relation(...) : une relation « en extension » (ses lignes), affichée comme un tableau.
 * Le SVG est posé sur une feuille claire (konan-svg-sheet), lisible en mode jour comme en mode nuit.
 */
import type { PointVisualSchema } from '../../../../lib/curriculum/types';

export * from '../entd_l2/_figures';

type Couleur = 'blue' | 'violet' | 'green' | 'orange' | 'slate' | 'red';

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
const larg = (t: string, size: number) => t.length * size * 0.58;

const svgOpen = (W: number, H: number) =>
  `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" class="w-full max-w-md mx-auto" font-family="sans-serif">` +
  '<defs><marker id="kbd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="#334155"/></marker></defs>';

function texte(x: number, y: number, t: string, color: string, size: number, opts: { bold?: boolean; under?: boolean; anchor?: 'start' | 'middle' | 'end' } = {}): string {
  return (
    `<text x="${n2(x)}" y="${n2(y)}" font-size="${size}" fill="${color}" text-anchor="${opts.anchor || 'middle'}"` +
    `${opts.bold ? ' font-weight="700"' : ''}${opts.under ? ' text-decoration="underline"' : ''}>${esc(t)}</text>`
  );
}

/** Point où le segment centre → (x, y) sort du rectangle centré (cx, cy) de taille w × h. */
function bordRect(cx: number, cy: number, w: number, h: number, x: number, y: number): [number, number] {
  const dx = x - cx;
  const dy = y - cy;
  if (!dx && !dy) return [cx, cy];
  const t = 1 / Math.max(Math.abs(dx) / (w / 2), Math.abs(dy) / (h / 2));
  return [cx + dx * t, cy + dy * t];
}

/** Point où le segment centre → (x, y) sort de l'ellipse centrée (cx, cy) de demi-axes rx, ry. */
function bordEllipse(cx: number, cy: number, rx: number, ry: number, x: number, y: number): [number, number] {
  const dx = x - cx;
  const dy = y - cy;
  const t = 1 / Math.sqrt((dx * dx) / (rx * rx) + (dy * dy) / (ry * ry));
  return [cx + dx * t, cy + dy * t];
}

export interface EaEntite {
  id: string;
  nom: string;
  /** Attributs, l'identifiant en premier (souligné). */
  attrs: string[];
  /** Nombre d'attributs soulignés en tête (identifiant composé) : 1 par défaut, 0 si aucun. */
  ident?: number;
  /** Centre de la boîte. */
  x: number;
  y: number;
  color?: Couleur;
}

export interface EaAssoc {
  id: string;
  nom: string;
  /** Attributs portés par l'association. */
  attrs?: string[];
  x: number;
  y: number;
  /** Une patte par entité reliée ; `card` est écrite près de l'entité (convention Merise). */
  liens: { vers: string; card: string; role?: string; /** décalage de la patte (associations réflexives) */ dx?: number; dy?: number }[];
  color?: Couleur;
}

/** Schéma entités / associations (Merise) : entités en rectangles, associations en ellipses, cardinalités côté entité. */
export function ea(title: string, caption: string, s: { hauteur?: number; entites: EaEntite[]; assocs: EaAssoc[] }): PointVisualSchema {
  const W = 440;
  const H = s.hauteur ?? 300;
  const fs = 10.5;
  const boxes = new Map<string, { x: number; y: number; w: number; h: number }>();
  for (const e of s.entites) {
    const w = Math.max(larg(e.nom, 11.5), ...e.attrs.map((a) => larg(a, fs))) + 18;
    const h = 22 + e.attrs.length * 14 + 6;
    boxes.set(e.id, { x: e.x, y: e.y, w, h });
  }
  const out = [svgOpen(W, H)];
  // Pattes (sous les boîtes)
  const cards: string[] = [];
  for (const a of s.assocs) {
    const lignes = [a.nom, ...(a.attrs || [])];
    const rx = Math.max(...lignes.map((l) => larg(l, fs))) / 2 + 16;
    const ry = 12 + lignes.length * 7;
    for (const l of a.liens) {
      const b = boxes.get(l.vers);
      if (!b) continue;
      const tx = b.x + (l.dx || 0);
      const ty = b.y + (l.dy || 0);
      const [x1, y1] = bordEllipse(a.x, a.y, rx, ry, tx, ty);
      const [x2, y2] = bordRect(b.x, b.y, b.w, b.h, tx === b.x && ty === b.y ? a.x : tx, ty === b.y && tx === b.x ? a.y : ty);
      const [ex, ey] = l.dx || l.dy ? [tx, ty] : [x2, y2];
      out.push(`<line x1="${n2(x1)}" y1="${n2(y1)}" x2="${n2(ex)}" y2="${n2(ey)}" stroke="#64748B" stroke-width="1.8"/>`);
      // Cardinalité près de l'entité, décalée perpendiculairement à la patte
      const L = Math.hypot(ex - x1, ey - y1) || 1;
      const ux = (ex - x1) / L;
      const uy = (ey - y1) / L;
      const px = ex - ux * 16 - uy * 10;
      const py = ey - uy * 16 + ux * 10;
      cards.push(texte(px, py + 4, l.card, '#B45309', 11, { bold: true }));
      if (l.role) cards.push(texte(ex - ux * 40 + uy * 10, ey - uy * 40 - ux * 10 + 4, l.role, '#475569', 9.5, {}));
    }
  }
  for (const e of s.entites) {
    const b = boxes.get(e.id)!;
    const c = e.color || 'blue';
    const x0 = b.x - b.w / 2;
    const y0 = b.y - b.h / 2;
    out.push(`<rect x="${n2(x0)}" y="${n2(y0)}" width="${n2(b.w)}" height="${n2(b.h)}" rx="6" fill="#FFFFFF" stroke="${INK[c]}" stroke-width="2"/>`);
    out.push(`<rect x="${n2(x0)}" y="${n2(y0)}" width="${n2(b.w)}" height="22" rx="6" fill="${FILL[c]}" stroke="${INK[c]}" stroke-width="2"/>`);
    out.push(texte(b.x, y0 + 15.5, e.nom, INK[c], 11.5, { bold: true }));
    const k = e.ident ?? 1;
    e.attrs.forEach((at, i) => out.push(texte(x0 + 8, y0 + 37 + i * 14, at, '#1E293B', fs, { anchor: 'start', under: i < k })));
  }
  for (const a of s.assocs) {
    const c = a.color || 'green';
    const lignes = [a.nom, ...(a.attrs || [])];
    const rx = Math.max(...lignes.map((l) => larg(l, fs))) / 2 + 16;
    const ry = 12 + lignes.length * 7;
    out.push(`<ellipse cx="${n2(a.x)}" cy="${n2(a.y)}" rx="${n2(rx)}" ry="${n2(ry)}" fill="${FILL[c]}" stroke="${INK[c]}" stroke-width="2"/>`);
    const y0 = a.y - ((lignes.length - 1) * 13) / 2 + 4;
    lignes.forEach((l, i) => out.push(texte(a.x, y0 + i * 13, l, i === 0 ? INK[c] : '#1E293B', i === 0 ? 11 : fs, { bold: i === 0 })));
  }
  out.push(...cards);
  out.push('</svg>');
  return { type: 'geometry_svg', title, caption, svgContent: out.join('') };
}

export interface RelBox {
  id: string;
  nom: string;
  /** Attributs ; ceux de la clé primaire en premier (soulignés), les clés étrangères commencent par « # ». */
  attrs: string[];
  /** Nombre d'attributs de la clé primaire (1 par défaut). */
  pk?: number;
  x: number;
  y: number;
  color?: Couleur;
}

/** Schéma relationnel : une boîte par relation, flèche de chaque clé étrangère vers la relation référencée. */
export function tables(title: string, caption: string, s: { hauteur?: number; relations: RelBox[]; liens?: { de: string; attr: string; vers: string }[] }): PointVisualSchema {
  const W = 440;
  const H = s.hauteur ?? 300;
  const fs = 10.5;
  const geo = new Map<string, { x0: number; y0: number; w: number; h: number; r: RelBox }>();
  for (const r of s.relations) {
    const w = Math.max(larg(r.nom, 11.5), ...r.attrs.map((a) => larg(a, fs))) + 18;
    const h = 22 + r.attrs.length * 14 + 6;
    geo.set(r.id, { x0: r.x - w / 2, y0: r.y - h / 2, w, h, r });
  }
  const out = [svgOpen(W, H)];
  for (const l of s.liens || []) {
    const a = geo.get(l.de);
    const b = geo.get(l.vers);
    if (!a || !b) continue;
    const i = a.r.attrs.indexOf(l.attr);
    const ya = a.y0 + 33 + Math.max(0, i) * 14;
    const versDroite = b.x0 > a.x0 + a.w / 2;
    const xa = versDroite ? a.x0 + a.w : a.x0;
    const yb = b.y0 + 33;
    const xb = b.x0 + b.w / 2 < a.x0 + a.w / 2 ? b.x0 + b.w : b.x0;
    const memeColonne = Math.abs(b.x0 + b.w / 2 - (a.x0 + a.w / 2)) < 40;
    if (memeColonne) {
      const xg = Math.min(a.x0, b.x0) - 14;
      out.push(`<polyline points="${n2(a.x0)},${n2(ya)} ${n2(xg)},${n2(ya)} ${n2(xg)},${n2(yb)} ${n2(b.x0 - 1)},${n2(yb)}" fill="none" stroke="#334155" stroke-width="1.6" marker-end="url(#kbd)"/>`);
    } else {
      out.push(`<line x1="${n2(xa)}" y1="${n2(ya)}" x2="${n2(xb)}" y2="${n2(yb)}" stroke="#334155" stroke-width="1.6" marker-end="url(#kbd)"/>`);
    }
  }
  for (const { x0, y0, w, h, r } of geo.values()) {
    const c = r.color || 'violet';
    out.push(`<rect x="${n2(x0)}" y="${n2(y0)}" width="${n2(w)}" height="${n2(h)}" rx="6" fill="#FFFFFF" stroke="${INK[c]}" stroke-width="2"/>`);
    out.push(`<rect x="${n2(x0)}" y="${n2(y0)}" width="${n2(w)}" height="22" rx="6" fill="${FILL[c]}" stroke="${INK[c]}" stroke-width="2"/>`);
    out.push(texte(x0 + w / 2, y0 + 15.5, r.nom, INK[c], 11.5, { bold: true }));
    const k = r.pk ?? 1;
    r.attrs.forEach((at, i) => {
      const fk = at.startsWith('#');
      out.push(texte(x0 + 8, y0 + 37 + i * 14, at, fk ? '#B45309' : '#1E293B', fs, { anchor: 'start', under: i < k, bold: fk }));
    });
  }
  out.push('</svg>');
  return { type: 'geometry_svg', title, caption, svgContent: out.join('') };
}

/** Une relation en extension (ses lignes), affichée en tableau. Pas de « _ » dans les cellules (indice mathématique). */
export const relation = (title: string, caption: string, headers: string[], rows: (string | number)[][]): PointVisualSchema => ({
  type: 'custom_svg',
  title,
  caption,
  tableData: { headers, rows },
});
