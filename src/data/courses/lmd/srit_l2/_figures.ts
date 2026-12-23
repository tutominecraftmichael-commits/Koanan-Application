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

// ============================================================================
// Électronique : schémas de circuits et diagrammes de Bode (calculés ici)
// ============================================================================

type Pt = [number, number];

/** Éléments d'un schéma électrique. Les dipôles R, C, L se posent sur un segment horizontal ou vertical a → b. */
export type ElemCircuit =
  | { k: 'fil'; pts: Pt[] }
  | { k: 'R' | 'C' | 'L'; a: Pt; b: Pt; label?: string; /** côté de l'étiquette : 1 = au-dessus / à droite, -1 = en dessous / à gauche */ cote?: 1 | -1 }
  | { k: 'source'; x: number; y: number; label?: string }
  | { k: 'masse'; x: number; y: number }
  | { k: 'noeud'; x: number; y: number }
  | { k: 'borne'; x: number; y: number }
  | { k: 'aop'; x: number; y: number; /** entrée « + » en haut (comparateur, trigger non inverseur) */ plusEnHaut?: boolean }
  | { k: 'tension'; x: number; y1: number; y2: number; label: string; /** étiquette à gauche (défaut) ou à droite */ droite?: boolean }
  | { k: 'courant'; x: number; y: number; dir: 'd' | 'g' | 'h' | 'b'; label: string }
  | { k: 'texte'; x: number; y: number; s: string; color?: Couleur; size?: number; bold?: boolean; anchor?: 'start' | 'middle' | 'end' }
  | { k: 'boite'; x: number; y: number; w: number; h: number; label: string; sub?: string; color?: Couleur }
  /** Flèche (bus, liaison) ; `double` : flèche dans les deux sens ; `epais` : épaisseur du trait (bus). */
  | { k: 'fleche'; a: Pt; b: Pt; label?: string; double?: boolean; color?: Couleur; epais?: number; /** côté de l'étiquette : 1 = au-dessus / à droite, -1 = en dessous / à gauche */ cote?: 1 | -1 };

const FIL = '#1E293B';
const ETQ = '#4338CA';
const VOLT = '#B45309';

const ligne = (x1: number, y1: number, x2: number, y2: number, color = FIL, w = 2) =>
  `<line x1="${n2(x1)}" y1="${n2(y1)}" x2="${n2(x2)}" y2="${n2(y2)}" stroke="${color}" stroke-width="${w}"/>`;

function dipole(e: { k: 'R' | 'C' | 'L'; a: Pt; b: Pt; label?: string; cote?: 1 | -1 }): string {
  const [ax, ay] = e.a;
  const [bx, by] = e.b;
  const horiz = Math.abs(by - ay) < Math.abs(bx - ax);
  const s = horiz ? Math.sign(bx - ax) : Math.sign(by - ay);
  const cx = (ax + bx) / 2;
  const cy = (ay + by) / 2;
  const demi = e.k === 'C' ? 4 : 18;
  const out: string[] = [];
  // fils de part et d'autre du composant
  if (horiz) {
    out.push(ligne(ax, ay, cx - s * demi, ay), ligne(cx + s * demi, ay, bx, by));
  } else {
    out.push(ligne(ax, ay, ax, cy - s * demi), ligne(bx, cy + s * demi, bx, by));
  }
  const c = e.cote ?? 1;
  if (e.k === 'R') {
    out.push(horiz
      ? `<rect x="${n2(cx - 18)}" y="${n2(cy - 7)}" width="36" height="14" fill="#FFFFFF" stroke="${FIL}" stroke-width="2"/>`
      : `<rect x="${n2(cx - 7)}" y="${n2(cy - 18)}" width="14" height="36" fill="#FFFFFF" stroke="${FIL}" stroke-width="2"/>`);
  } else if (e.k === 'C') {
    out.push(horiz
      ? ligne(cx - 4, cy - 12, cx - 4, cy + 12, FIL, 2.6) + ligne(cx + 4, cy - 12, cx + 4, cy + 12, FIL, 2.6)
      : ligne(cx - 12, cy - 4, cx + 12, cy - 4, FIL, 2.6) + ligne(cx - 12, cy + 4, cx + 12, cy + 4, FIL, 2.6));
  } else {
    // bobine : quatre arceaux
    const arcs: string[] = [];
    for (let i = 0; i < 4; i++) {
      if (horiz) {
        const x0 = cx - 18 + i * 9;
        arcs.push(`M${n2(x0)},${n2(cy)} a4.5,4.5 0 0 1 9,0`);
      } else {
        const y0 = cy - 18 + i * 9;
        arcs.push(`M${n2(cx)},${n2(y0)} a4.5,4.5 0 0 1 0,9`);
      }
    }
    out.push(`<path d="${arcs.join(' ')}" fill="none" stroke="${FIL}" stroke-width="2"/>`);
  }
  if (e.label) {
    out.push(horiz
      ? texte(cx, c === 1 ? cy - 15 : cy + 24, e.label, ETQ, 11.5, { bold: true })
      : texte(c === 1 ? cx + 16 : cx - 16, cy + 4, e.label, ETQ, 11.5, { bold: true, anchor: c === 1 ? 'start' : 'end' }));
  }
  return out.join('');
}

/** Schéma électrique dessiné par le code (fils, R, C, L, source, masse, AOP, tensions fléchées). */
export function circuit(title: string, caption: string, s: { largeur?: number; hauteur?: number; elems: ElemCircuit[] }): PointVisualSchema {
  const W = s.largeur ?? 440;
  const H = s.hauteur ?? 200;
  const out = [
    `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" class="w-full max-w-md mx-auto" font-family="sans-serif">` +
      `<defs><marker id="kvt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="${VOLT}"/></marker>` +
      Object.entries({ ...INK, fond: '#334155' })
        .map(([nom, hex]) => `<marker id="kfl-${nom}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${hex}"/></marker>`)
        .join('') +
      '</defs>',
  ];
  for (const e of s.elems) {
    switch (e.k) {
      case 'fil':
        out.push(`<polyline points="${e.pts.map(([x, y]) => `${n2(x)},${n2(y)}`).join(' ')}" fill="none" stroke="${FIL}" stroke-width="2"/>`);
        break;
      case 'R':
      case 'C':
      case 'L':
        out.push(dipole(e));
        break;
      case 'source':
        out.push(`<circle cx="${n2(e.x)}" cy="${n2(e.y)}" r="14" fill="#FFFFFF" stroke="${FIL}" stroke-width="2"/>`);
        out.push(`<path d="M${n2(e.x - 8)},${n2(e.y)} q4,-8 8,0 t8,0" fill="none" stroke="${FIL}" stroke-width="1.8"/>`);
        if (e.label) out.push(texte(e.x - 20, e.y + 4, e.label, VOLT, 11.5, { bold: true, anchor: 'end' }));
        break;
      case 'masse':
        out.push(ligne(e.x - 11, e.y, e.x + 11, e.y, FIL, 2.2), ligne(e.x - 7, e.y + 4, e.x + 7, e.y + 4, FIL, 2), ligne(e.x - 3, e.y + 8, e.x + 3, e.y + 8, FIL, 2));
        break;
      case 'noeud':
        out.push(`<circle cx="${n2(e.x)}" cy="${n2(e.y)}" r="3" fill="${FIL}"/>`);
        break;
      case 'borne':
        out.push(`<circle cx="${n2(e.x)}" cy="${n2(e.y)}" r="4" fill="#FFFFFF" stroke="${FIL}" stroke-width="2"/>`);
        break;
      case 'aop': {
        const { x, y } = e;
        out.push(`<polygon points="${n2(x)},${n2(y - 36)} ${n2(x)},${n2(y + 36)} ${n2(x + 62)},${n2(y)}" fill="#EEF2FF" stroke="${FIL}" stroke-width="2"/>`);
        const haut = e.plusEnHaut ? '+' : '−';
        const bas = e.plusEnHaut ? '−' : '+';
        out.push(texte(x + 10, y - 12, haut, FIL, 15, { bold: true }), texte(x + 10, y + 23, bas, FIL, 15, { bold: true }));
        break;
      }
      case 'tension': {
        out.push(`<line x1="${n2(e.x)}" y1="${n2(e.y1)}" x2="${n2(e.x)}" y2="${n2(e.y2)}" stroke="${VOLT}" stroke-width="1.8" marker-end="url(#kvt)"/>`);
        const ym = (e.y1 + e.y2) / 2 + 4;
        out.push(texte(e.droite ? e.x + 7 : e.x - 7, ym, e.label, VOLT, 12, { bold: true, anchor: e.droite ? 'start' : 'end' }));
        break;
      }
      case 'courant': {
        const d = { d: [1, 0], g: [-1, 0], h: [0, -1], b: [0, 1] }[e.dir];
        const [x1, y1, x2, y2] = [e.x - d[0] * 9, e.y - d[1] * 9, e.x + d[0] * 9, e.y + d[1] * 9];
        out.push(`<line x1="${n2(x1)}" y1="${n2(y1)}" x2="${n2(x2)}" y2="${n2(y2)}" stroke="${VOLT}" stroke-width="2" marker-end="url(#kvt)"/>`);
        out.push(d[0] ? texte(e.x, e.y - 8, e.label, VOLT, 11.5, { bold: true }) : texte(e.x + 9, e.y + 4, e.label, VOLT, 11.5, { bold: true, anchor: 'start' }));
        break;
      }
      case 'texte':
        out.push(texte(e.x, e.y, e.s, e.color ? INK[e.color] : FIL, e.size ?? 11, { bold: e.bold, anchor: e.anchor }));
        break;
      case 'boite': {
        const c = e.color || 'violet';
        out.push(`<rect x="${n2(e.x - e.w / 2)}" y="${n2(e.y - e.h / 2)}" width="${n2(e.w)}" height="${n2(e.h)}" rx="8" fill="${FILL[c]}" stroke="${INK[c]}" stroke-width="2"/>`);
        out.push(texte(e.x, e.sub ? e.y - 2 : e.y + 4, e.label, INK[c], 12, { bold: true }));
        if (e.sub) out.push(texte(e.x, e.y + 14, e.sub, '#334155', 10.5));
        break;
      }
      case 'fleche': {
        const col = e.color ? INK[e.color] : '#334155';
        const mk = `url(#kfl-${e.color ?? 'fond'})`;
        const [ax, ay] = e.a;
        const [bx, by] = e.b;
        out.push(
          `<line x1="${n2(ax)}" y1="${n2(ay)}" x2="${n2(bx)}" y2="${n2(by)}" stroke="${col}" stroke-width="${e.epais ?? 2}" marker-end="${mk}"${e.double ? ` marker-start="${mk}"` : ''}/>`,
        );
        if (e.label) {
          const horiz = Math.abs(by - ay) < Math.abs(bx - ax);
          const c = e.cote ?? 1;
          const mx = (ax + bx) / 2;
          const my = (ay + by) / 2;
          out.push(horiz
            ? texte(mx, c === 1 ? my - 8 - (e.epais ?? 2) / 2 : my + 15 + (e.epais ?? 2) / 2, e.label, col, 10.5, { bold: true })
            : texte(c === 1 ? mx + 8 + (e.epais ?? 2) / 2 : mx - 8 - (e.epais ?? 2) / 2, my + 4, e.label, col, 10.5, { bold: true, anchor: c === 1 ? 'start' : 'end' }));
        }
        break;
      }
    }
  }
  out.push('</svg>');
  return { type: 'geometry_svg', title, caption, svgContent: out.join('') };
}

// ---- Nombres complexes (pour calculer les diagrammes de Bode) ----
export type Cx = [number, number];
export const cx = (re: number, im = 0): Cx => [re, im];
export const cAdd = (a: Cx, b: Cx): Cx => [a[0] + b[0], a[1] + b[1]];
export const cMul = (a: Cx, b: Cx): Cx => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
export const cDiv = (a: Cx, b: Cx): Cx => {
  const d = b[0] * b[0] + b[1] * b[1];
  return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d];
};

/** Fonctions de transfert usuelles en variable réduite x = f / f0. */
export const TRANSFERT = {
  pb1: (x: number): Cx => cDiv(cx(1), cx(1, x)),
  ph1: (x: number): Cx => cDiv(cx(0, x), cx(1, x)),
  pb2: (m: number) => (x: number): Cx => cDiv(cx(1), cx(1 - x * x, 2 * m * x)),
  ph2: (m: number) => (x: number): Cx => cDiv(cx(-x * x), cx(1 - x * x, 2 * m * x)),
  bp2: (Q: number) => (x: number): Cx => cDiv(cx(1), cx(1, Q * (x - 1 / x))),
};

export interface BodeSpec {
  /** H en variable réduite x = f / f0. */
  H: (x: number) => Cx;
  /** Décades affichées, en log10(x) : [-2, 2] par défaut. */
  decades?: [number, number];
  gain?: { min: number; max: number; pas: number };
  /** Phase en degrés ; omise = pas de panneau de phase. */
  phase?: { min: number; max: number; pas: number };
  /** Asymptotes en (log10 x, valeur). */
  asymGain?: Pt[][];
  asymPhase?: Pt[][];
  /** Lignes verticales pointillées (log10 x) avec étiquette. */
  reperes?: { lx: number; label: string }[];
  /** Points remarquables. */
  points?: { lx: number; v: number; label: string; panneau?: 'gain' | 'phase'; dx?: number; dy?: number }[];
  /** Étiquette sous chaque décade entière (par défaut f0/100, f0/10, f0, 10 f0, 100 f0). */
  etiquette?: (d: number) => string;
  /** Décalage de phase (−180 pour un montage inverseur, par exemple). */
  decalagePhase?: number;
  /** Nom de la fréquence de référence dans les étiquettes par défaut. */
  f0?: string;
  /** Autres courbes de gain superposées (comparaisons), avec leur légende. */
  autres?: { H: (x: number) => Cx; color: Couleur; label: string }[];
  /** Légende de la courbe principale (bleue). */
  legende?: string;
}

/** Diagramme de Bode (gain en dB et, si demandé, phase en degrés) calculé à partir de H(x). */
export function bode(title: string, caption: string, s: BodeSpec): PointVisualSchema {
  const W = 440;
  const [d0, d1] = s.decades ?? [-2, 2];
  const g = s.gain ?? { min: -40, max: 5, pas: 10 };
  const ml = 44;
  const mr = 24;
  const hG = 150;
  const hP = s.phase ? 120 : 0;
  const gap = s.phase ? 34 : 0;
  const top = 12;
  const H = top + hG + 26 + gap + hP + (s.phase ? 26 : 0);
  const X = (lx: number) => ml + ((lx - d0) / (d1 - d0)) * (W - ml - mr);
  const f0 = s.f0 ?? 'f₀';
  const etq =
    s.etiquette ??
    ((d: number) => (d === 0 ? f0 : d < 0 ? `${f0}/${10 ** -d}` : `${10 ** d}${f0}`));
  const out = [svgOpen(W, H)];

  const panneau = (y0: number, h: number, min: number, max: number, pas: number, unite: string) => {
    const Y = (v: number) => y0 + ((max - v) / (max - min)) * h;
    out.push(`<rect x="${ml}" y="${y0}" width="${W - ml - mr}" height="${h}" fill="#FFFFFF" stroke="#CBD5E1"/>`);
    for (let d = Math.ceil(d0); d <= d1; d++) {
      for (let k = 2; k <= 9 && d < d1; k++) {
        const lx = d + Math.log10(k);
        if (lx < d1) out.push(ligne(X(lx), y0, X(lx), y0 + h, '#F1F5F9', 1));
      }
      out.push(ligne(X(d), y0, X(d), y0 + h, '#CBD5E1', 1));
    }
    const v0 = Math.ceil(min / pas) * pas;
    for (let v = v0; v <= max + 1e-9; v += pas) {
      out.push(ligne(ml, Y(v), W - mr, Y(v), v === 0 ? '#94A3B8' : '#E2E8F0', 1));
      out.push(texte(ml - 4, Y(v) + 3.5, `${v}`, '#475569', 9.5, { anchor: 'end' }));
    }
    out.push(texte(ml - 4, y0 - 2, unite, '#475569', 9.5, { anchor: 'end', bold: true }));
    for (let d = Math.ceil(d0); d <= d1; d++) out.push(texte(X(d), y0 + h + 13, etq(d), '#475569', 9.5));
    return Y;
  };

  const echant = Array.from({ length: 241 }, (_, i) => d0 + ((d1 - d0) * i) / 240);
  const clip = (y: number, y0: number, h: number) => Math.min(y0 + h, Math.max(y0, y));

  // Gain
  const yG0 = top;
  const YG = panneau(yG0, hG, g.min, g.max, g.pas, 'dB');
  for (const r of s.reperes || []) {
    out.push(`<line x1="${n2(X(r.lx))}" y1="${yG0}" x2="${n2(X(r.lx))}" y2="${yG0 + hG}" stroke="#7C3AED" stroke-width="1.2" stroke-dasharray="4 3"/>`);
  }
  for (const a of s.asymGain || []) {
    out.push(`<polyline points="${a.map(([lx, v]) => `${n2(X(lx))},${n2(clip(YG(v), yG0, hG))}`).join(' ')}" fill="none" stroke="#EA580C" stroke-width="1.6" stroke-dasharray="6 4"/>`);
  }
  const ptsG = echant.map((lx) => {
    const [re, im] = s.H(10 ** lx);
    return `${n2(X(lx))},${n2(clip(YG(20 * Math.log10(Math.hypot(re, im))), yG0, hG))}`;
  });
  out.push(`<polyline points="${ptsG.join(' ')}" fill="none" stroke="#2563EB" stroke-width="2.4"/>`);
  (s.autres || []).forEach((c) => {
    const pts = echant.map((lx) => {
      const [re, im] = c.H(10 ** lx);
      return `${n2(X(lx))},${n2(clip(YG(20 * Math.log10(Math.hypot(re, im))), yG0, hG))}`;
    });
    out.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${INK[c.color]}" stroke-width="2.2"/>`);
  });
  if (s.legende || s.autres?.length) {
    const items = [{ label: s.legende || '', color: '#2563EB' }, ...(s.autres || []).map((c) => ({ label: c.label, color: INK[c.color] }))].filter((it) => it.label);
    items.forEach((it, i) => {
      const y = yG0 + 14 + i * 14;
      out.push(ligne(W - mr - 100, y - 4, W - mr - 86, y - 4, it.color, 2.6));
      out.push(texte(W - mr - 82, y, it.label, it.color, 10, { anchor: 'start', bold: true }));
    });
  }

  // Phase
  let YP: ((v: number) => number) | null = null;
  const yP0 = top + hG + 26 + gap;
  if (s.phase) {
    YP = panneau(yP0, hP, s.phase.min, s.phase.max, s.phase.pas, '°');
    for (const r of s.reperes || []) {
      out.push(`<line x1="${n2(X(r.lx))}" y1="${yP0}" x2="${n2(X(r.lx))}" y2="${yP0 + hP}" stroke="#7C3AED" stroke-width="1.2" stroke-dasharray="4 3"/>`);
    }
    for (const a of s.asymPhase || []) {
      out.push(`<polyline points="${a.map(([lx, v]) => `${n2(X(lx))},${n2(clip(YP!(v), yP0, hP))}`).join(' ')}" fill="none" stroke="#EA580C" stroke-width="1.6" stroke-dasharray="6 4"/>`);
    }
    let prev: number | null = null;
    const ptsP = echant.map((lx) => {
      const [re, im] = s.H(10 ** lx);
      let ph = (Math.atan2(im, re) * 180) / Math.PI + (s.decalagePhase ?? 0);
      if (prev !== null) {
        while (ph - prev > 180) ph -= 360;
        while (ph - prev < -180) ph += 360;
      }
      prev = ph;
      return `${n2(X(lx))},${n2(clip(YP!(ph), yP0, hP))}`;
    });
    out.push(`<polyline points="${ptsP.join(' ')}" fill="none" stroke="#16A34A" stroke-width="2.4"/>`);
  }
  for (const r of s.reperes || []) out.push(texte(X(r.lx) + 4, yG0 + 12, r.label, '#7C3AED', 10, { anchor: 'start', bold: true }));
  for (const p of s.points || []) {
    const Yf = p.panneau === 'phase' && YP ? YP : YG;
    const px = X(p.lx);
    const py = Yf(p.v);
    out.push(`<circle cx="${n2(px)}" cy="${n2(py)}" r="3.6" fill="#DC2626"/>`);
    out.push(texte(px + (p.dx ?? 6), py + (p.dy ?? -6), p.label, '#DC2626', 10, { anchor: 'start', bold: true }));
  }
  out.push('</svg>');
  return { type: 'geometry_svg', title, caption, svgContent: out.join('') };
}

/** Les quatre familles de filtres : gain linéaire (0 à 1) en fonction de f (échelle log), courbe réelle et gabarit idéal. */
export function familles(title: string, caption: string): PointVisualSchema {
  const W = 440;
  const H = 300;
  const out = [svgOpen(W, H)];
  const cases: { nom: string; H: (x: number) => Cx; ideal: Pt[]; color: string }[] = [
    { nom: 'Passe-bas', H: TRANSFERT.pb2(0.707), ideal: [[-1.5, 1], [0, 1], [0, 0], [1.5, 0]], color: '#2563EB' },
    { nom: 'Passe-haut', H: TRANSFERT.ph2(0.707), ideal: [[-1.5, 0], [0, 0], [0, 1], [1.5, 1]], color: '#7C3AED' },
    { nom: 'Passe-bande', H: TRANSFERT.bp2(2), ideal: [[-1.5, 0], [-0.25, 0], [-0.25, 1], [0.25, 1], [0.25, 0], [1.5, 0]], color: '#16A34A' },
    {
      nom: 'Coupe-bande',
      H: (x: number) => cDiv(cx(1 - x * x), cx(1 - x * x, x / 2)),
      ideal: [[-1.5, 1], [-0.25, 1], [-0.25, 0], [0.25, 0], [0.25, 1], [1.5, 1]],
      color: '#EA580C',
    },
  ];
  cases.forEach((c, i) => {
    const ox = i % 2 === 0 ? 30 : 245;
    const oy = i < 2 ? 30 : 170;
    const w = 180;
    const h = 90;
    const X = (lx: number) => ox + ((lx + 1.5) / 3) * w;
    const Y = (v: number) => oy + h - v * h;
    out.push(texte(ox + w / 2, oy - 10, c.nom, c.color, 12, { bold: true }));
    out.push(ligne(ox, oy + h, ox + w + 6, oy + h, '#64748B', 1.4), ligne(ox, oy + h, ox, oy - 4, '#64748B', 1.4));
    out.push(texte(ox - 4, oy + 4, 'G', '#64748B', 10, { anchor: 'end' }), texte(ox + w + 6, oy + h + 12, 'f', '#64748B', 10, { anchor: 'end' }));
    out.push(`<polyline points="${c.ideal.map(([lx, v]) => `${n2(X(lx))},${n2(Y(v * 0.92))}`).join(' ')}" fill="none" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="5 3"/>`);
    const pts = Array.from({ length: 161 }, (_, k) => {
      const lx = -1.5 + (3 * k) / 160;
      const [re, im] = c.H(10 ** lx);
      return `${n2(X(lx))},${n2(Y(Math.min(1.08, Math.hypot(re, im)) * 0.92))}`;
    });
    out.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c.color}" stroke-width="2.4"/>`);
  });
  out.push(texte(W / 2, H - 6, 'pointillés : gabarit idéal ; trait plein : filtre réel', '#475569', 10));
  out.push('</svg>');
  return { type: 'geometry_svg', title, caption, svgContent: out.join('') };
}

// ============================================================================
// Microcontrôleur : registre de 8 bits, boîtier DIP, afficheur 7 segments
// ============================================================================

/** Texte avec barre au-dessus (signal actif à 0) si le nom commence par « ! ». */
function nomBit(x: number, y: number, nom: string, color: string, size: number): string {
  const barre = nom.startsWith('!');
  const t = barre ? nom.slice(1) : nom;
  let s = texte(x, y, t, color, size, { bold: true });
  if (barre) {
    const w = larg(t, size) / 2;
    s += ligne(x - w, y - size + 1, x + w, y - size + 1, color, 1.3);
  }
  return s;
}

/**
 * Registre de 8 bits : numéros b7 → b0 au-dessus, nom de chaque bit dans sa case (« ! » devant = barre, actif à 0),
 * valeurs facultatives sous les cases et remarques (lignes séparées par \n) en dessous.
 */
export function registre(
  title: string,
  caption: string,
  s: { nom: string; bits: string[]; couleurs?: Couleur[]; valeurs?: string[]; notes?: string },
): PointVisualSchema {
  const W = 440;
  const wC = 52;
  const x0 = (W - 8 * wC) / 2;
  const notes = s.notes ? s.notes.split('\n') : [];
  const yCase = 46;
  const yVal = yCase + 44 + 16;
  const H = (s.valeurs ? yVal + 8 : yCase + 52) + notes.length * 15 + (notes.length ? 6 : 0);
  const out = [svgOpen(W, H)];
  out.push(texte(W / 2, 17, s.nom, '#1E293B', 13, { bold: true }));
  s.bits.forEach((b, i) => {
    const c: Couleur = s.couleurs?.[i] ?? 'blue';
    const x = x0 + i * wC;
    out.push(texte(x + wC / 2, yCase - 6, `b${7 - i}`, '#64748B', 10));
    out.push(`<rect x="${n2(x)}" y="${yCase}" width="${wC}" height="36" fill="${FILL[c]}" stroke="${INK[c]}" stroke-width="1.6"/>`);
    out.push(nomBit(x + wC / 2, yCase + 23, b, INK[c], b.replace('!', '').length > 5 ? 9.5 : 11));
    if (s.valeurs) out.push(texte(x + wC / 2, yVal, s.valeurs[i], '#B45309', 13, { bold: true }));
  });
  let y = (s.valeurs ? yVal + 8 : yCase + 52) + 10;
  for (const n of notes) {
    out.push(texte(W / 2, y, n, '#334155', 10.5));
    y += 15;
  }
  out.push('</svg>');
  return { type: 'geometry_svg', title, caption, svgContent: out.join('') };
}

/**
 * Boîtier DIP vu de dessus : broches 1 → n à gauche (de haut en bas), puis n + 1 → 2n à droite (de bas en haut).
 * `droite` est donnée de haut en bas (broche 2n d'abord). `couleur(nom)` choisit la couleur de chaque broche.
 */
export function boitierDip(
  title: string,
  caption: string,
  s: { nom: string; gauche: string[]; droite: string[]; couleur?: (nom: string) => Couleur },
): PointVisualSchema {
  const W = 440;
  const n = s.gauche.length;
  const pas = 24;
  const H = n * pas + 40;
  const cx = W / 2;
  const wB = 150;
  const y0 = 22;
  const out = [svgOpen(W, H)];
  out.push(`<rect x="${n2(cx - wB / 2)}" y="${y0}" width="${wB}" height="${n * pas + 4}" rx="6" fill="#334155" stroke="#1E293B" stroke-width="2"/>`);
  out.push(`<path d="M${n2(cx - 10)},${y0} a10,10 0 0 0 20,0" fill="#F8FAFC" stroke="#1E293B" stroke-width="1.5"/>`);
  out.push(texte(cx, y0 + (n * pas) / 2 + 6, s.nom, '#F8FAFC', 11.5, { bold: true }));
  const coul = (t: string): Couleur => (s.couleur ? s.couleur(t) : 'slate');
  s.gauche.forEach((t, i) => {
    const y = y0 + 14 + i * pas;
    const c = coul(t);
    out.push(`<rect x="${n2(cx - wB / 2 - 14)}" y="${n2(y - 5)}" width="14" height="10" fill="#CBD5E1" stroke="#64748B"/>`);
    out.push(texte(cx - wB / 2 + 10, y + 4, String(i + 1), '#F8FAFC', 10, { anchor: 'start' }));
    out.push(nomBit(cx - wB / 2 - 20 - larg(t.replace('!', ''), 11.5) / 2, y + 4, t, INK[c], 11.5));
  });
  s.droite.forEach((t, i) => {
    const y = y0 + 14 + i * pas;
    const c = coul(t);
    out.push(`<rect x="${n2(cx + wB / 2)}" y="${n2(y - 5)}" width="14" height="10" fill="#CBD5E1" stroke="#64748B"/>`);
    out.push(texte(cx + wB / 2 - 10, y + 4, String(2 * n - i), '#F8FAFC', 10, { anchor: 'end' }));
    out.push(nomBit(cx + wB / 2 + 20 + larg(t.replace('!', ''), 11.5) / 2, y + 4, t, INK[c], 11.5));
  });
  out.push('</svg>');
  return { type: 'geometry_svg', title, caption, svgContent: out.join('') };
}

/**
 * Afficheurs 7 segments : pour chaque chiffre, les segments allumés (lettres « abcdefg », « p » pour le point),
 * une étiquette dessous ; `lettres` écrit le nom des segments sur le premier afficheur.
 */
export function septSegments(
  title: string,
  caption: string,
  chiffres: { segs: string; label?: string }[],
  opts: { lettres?: boolean } = {},
): PointVisualSchema {
  const W = 440;
  const H = 170;
  const w = 44;
  const h = 84;
  const ep = 8;
  const gap = 5;
  const k = chiffres.length;
  const pasX = Math.min(100, (W - 20) / k);
  const out = [svgOpen(W, H)];
  chiffres.forEach((ch, i) => {
    const ox = W / 2 - (k * pasX) / 2 + i * pasX + (pasX - w) / 2 - 4;
    const oy = 22;
    out.push(`<rect x="${n2(ox - 14)}" y="${oy - 14}" width="${w + 36}" height="${h + 28}" rx="6" fill="#1E293B"/>`);
    const seg: Record<string, [number, number, number, number]> = {
      a: [ox, oy, ox + w, oy],
      b: [ox + w, oy, ox + w, oy + h / 2],
      c: [ox + w, oy + h / 2, ox + w, oy + h],
      d: [ox, oy + h, ox + w, oy + h],
      e: [ox, oy + h / 2, ox, oy + h],
      f: [ox, oy, ox, oy + h / 2],
      g: [ox, oy + h / 2, ox + w, oy + h / 2],
    };
    for (const [nom, [x1, y1, x2, y2]] of Object.entries(seg)) {
      const on = ch.segs.includes(nom);
      const horiz = y1 === y2;
      const [a1, b1, a2, b2] = horiz ? [x1 + gap, y1, x2 - gap, y2] : [x1, y1 + gap, x2, y2 - gap];
      out.push(`<line x1="${n2(a1)}" y1="${n2(b1)}" x2="${n2(a2)}" y2="${n2(b2)}" stroke="${on ? '#F87171' : '#475569'}" stroke-width="${ep}" stroke-linecap="round"/>`);
      if (opts.lettres && i === 0) {
        const lx = horiz ? (x1 + x2) / 2 : x1 + (x1 === ox ? 11 : -11);
        const ly = horiz ? y1 + (nom === 'd' ? -7 : 15) : (y1 + y2) / 2 + 4;
        out.push(texte(lx, ly, nom, '#FDE68A', 11, { bold: true }));
      }
    }
    const pOn = ch.segs.includes('p');
    out.push(`<circle cx="${n2(ox + w + 12)}" cy="${n2(oy + h)}" r="4.5" fill="${pOn ? '#F87171' : '#475569'}"/>`);
    if (opts.lettres && i === 0) out.push(texte(ox + w + 12, oy + h - 9, 'dp', '#FDE68A', 9, { bold: true }));
    if (ch.label) out.push(texte(ox + w / 2 + 4, oy + h + 36, ch.label, '#1E293B', 11.5, { bold: true }));
  });
  out.push('</svg>');
  return { type: 'geometry_svg', title, caption, svgContent: out.join('') };
}

/** Un nœud d'organigramme : libellé (\n pour couper), couleur, subordonnés. */
export interface NoeudOrga {
  label: string;
  color?: Couleur;
  enfants?: NoeudOrga[];
}

function boiteOrga(cx: number, cy: number, w: number, h: number, label: string, c: Couleur, size: number): string {
  const lignes = label.split('\n');
  let s = `<rect x="${n2(cx - w / 2)}" y="${n2(cy - h / 2)}" width="${n2(w)}" height="${n2(h)}" rx="6" fill="${FILL[c]}" stroke="${INK[c]}" stroke-width="1.6"/>`;
  const y0 = cy - ((lignes.length - 1) * (size + 2)) / 2 + size * 0.36;
  lignes.forEach((l, i) => (s += texte(cx, y0 + i * (size + 2), l, '#1E293B', size, { bold: i === 0 })));
  return s;
}

/**
 * Organigramme en arbre : chaque niveau sur une ligne, liaisons hiérarchiques à angle droit.
 * `staff` ajoute des boîtes de conseil (état-major) reliées en pointillés à la ligne qui descend de la racine.
 */
export function organigramme(title: string, caption: string, racine: NoeudOrga, opts: { staff?: { label: string; color?: Couleur }[] } = {}): PointVisualSchema {
  const W = 440;
  const feuilles = (n: NoeudOrga): number => (n.enfants?.length ? n.enfants.reduce((t, e) => t + feuilles(e), 0) : 1);
  const prof = (n: NoeudOrga): number => 1 + Math.max(0, ...(n.enfants ?? []).map(prof));
  const L = feuilles(racine);
  const P = prof(racine);
  const slot = (W - 16) / L;
  const maxLignes = (n: NoeudOrga): number => Math.max(n.label.split('\n').length, ...(n.enfants ?? []).map(maxLignes));
  /** Taille du texte d'une boîte : la plus grande (11 au plus) qui tient dans sa largeur. */
  const taille = (label: string, w: number) => {
    const plusLongue = Math.max(...label.split('\n').map((l) => l.length));
    return Math.max(8.5, Math.min(11, (w - 8) / (plusLongue * 0.6)));
  };
  const hB = 14 + maxLignes(racine) * 13;
  const staff = opts.staff ?? [];
  const gap0 = staff.length ? hB + 44 : 30;
  const gap = 30;
  const yNiv = (k: number) => 14 + hB / 2 + (k === 0 ? 0 : gap0 + hB + (k - 1) * (gap + hB));
  const H = yNiv(P - 1) + hB / 2 + 12;
  const out = [svgOpen(W, H)];
  const traits: string[] = [];
  const boites: string[] = [];
  const poser = (n: NoeudOrga, k: number, debut: number): number => {
    const nf = feuilles(n);
    const cx = 8 + (debut + nf / 2) * slot;
    const cy = yNiv(k);
    const w = k === 0 ? Math.min(170, W - 40) : Math.min(k === 1 ? 150 : 120, nf * slot - 6);
    boites.push(boiteOrga(cx, cy, w, hB, n.label, n.color ?? (k === 0 ? 'blue' : k === 1 ? 'violet' : 'green'), taille(n.label, w)));
    if (n.enfants?.length) {
      let d = debut;
      const xs = n.enfants.map((e) => {
        const x = poser(e, k + 1, d);
        d += feuilles(e);
        return x;
      });
      const yMid = yNiv(k + 1) - hB / 2 - gap / 2;
      traits.push(`<line x1="${n2(cx)}" y1="${n2(cy + hB / 2)}" x2="${n2(cx)}" y2="${n2(yMid)}" stroke="#334155" stroke-width="1.4"/>`);
      if (xs.length > 1) traits.push(`<line x1="${n2(xs[0])}" y1="${n2(yMid)}" x2="${n2(xs[xs.length - 1])}" y2="${n2(yMid)}" stroke="#334155" stroke-width="1.4"/>`);
      xs.forEach((x) => traits.push(`<line x1="${n2(x)}" y1="${n2(yMid)}" x2="${n2(x)}" y2="${n2(yNiv(k + 1) - hB / 2)}" stroke="#334155" stroke-width="1.4"/>`));
    }
    return cx;
  };
  poser(racine, 0, 0);
  if (staff.length) {
    const yS = yNiv(0) + hB / 2 + 6 + hB / 2;
    const cx = W / 2;
    staff.forEach((st, i) => {
      const droite = i % 2 === 0;
      const xS = droite ? cx + 100 : cx - 100;
      traits.push(`<line x1="${n2(cx)}" y1="${n2(yS)}" x2="${n2(xS)}" y2="${n2(yS)}" stroke="#64748B" stroke-width="1.4" stroke-dasharray="5 4"/>`);
      boites.push(boiteOrga(xS, yS, 140, hB, st.label, st.color ?? 'orange', taille(st.label, 140)));
    });
  }
  out.push(...traits, ...boites, '</svg>');
  return { type: 'geometry_svg', title, caption, svgContent: out.join('') };
}

/**
 * Structure matricielle : la direction en haut, les fonctions en colonnes (autorité fonctionnelle, bleu),
 * les chefs de projet en lignes (autorité de projet, orange) ; chaque croisement = une équipe à deux chefs.
 */
export function matricielle(title: string, caption: string, s: { direction: string; fonctions: string[]; projets: string[] }): PointVisualSchema {
  const W = 440;
  const nF = s.fonctions.length;
  const nP = s.projets.length;
  const xG = 100;
  const pasF = (W - xG - 16) / nF;
  const yF = 92;
  const yP0 = 150;
  const pasP = 46;
  const H = yP0 + (nP - 1) * pasP + 50;
  const out = [svgOpen(W, H)];
  out.push(`<line x1="${W / 2}" y1="44" x2="${W / 2}" y2="62" stroke="#334155" stroke-width="1.4"/>`);
  out.push(`<line x1="40" y1="62" x2="${n2(xG + (nF - 0.5) * pasF)}" y2="62" stroke="#334155" stroke-width="1.4"/>`);
  out.push(`<line x1="40" y1="62" x2="40" y2="${n2(yP0 + (nP - 1) * pasP)}" stroke="#334155" stroke-width="1.4"/>`);
  s.fonctions.forEach((_, j) => {
    const x = xG + (j + 0.5) * pasF;
    out.push(`<line x1="${n2(x)}" y1="62" x2="${n2(x)}" y2="${yF - 15}" stroke="#334155" stroke-width="1.4"/>`);
    out.push(`<line x1="${n2(x)}" y1="${yF + 15}" x2="${n2(x)}" y2="${n2(yP0 + (nP - 1) * pasP + 14)}" stroke="${INK.blue}" stroke-width="2"/>`);
  });
  s.projets.forEach((_, i) => {
    const y = yP0 + i * pasP;
    out.push(`<line x1="80" y1="${y}" x2="${W - 12}" y2="${y}" stroke="${INK.orange}" stroke-width="2"/>`);
    s.fonctions.forEach((__, j) => out.push(`<circle cx="${n2(xG + (j + 0.5) * pasF)}" cy="${y}" r="6" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.6"/>`));
  });
  out.push(boiteOrga(W / 2, 28, 170, 30, s.direction, 'slate', 11));
  s.fonctions.forEach((f, j) => out.push(boiteOrga(xG + (j + 0.5) * pasF, yF, Math.min(86, pasF - 6), 30, f, 'blue', 10)));
  s.projets.forEach((p, i) => out.push(boiteOrga(46, yP0 + i * pasP, 80, 30, p, 'orange', 10)));
  out.push(texte(W / 2, H - 12, '○ = une équipe qui obéit à un chef fonctionnel ET à un chef de projet', '#334155', 10.5));
  out.push('</svg>');
  return { type: 'geometry_svg', title, caption, svgContent: out.join('') };
}

/** Une zone d'une page : position dans la feuille (largeur 300), lignes de texte (la première en gras). */
export interface ZoneMaquette {
  x: number;
  y: number;
  w: number;
  lignes: string[];
  color?: Couleur;
  align?: 'start' | 'middle' | 'end';
}

/** Maquette d'une page (lettre, CV, note) : une feuille blanche et ses zones colorées, à leur place. */
export function maquette(title: string, caption: string, s: { hauteur?: number; zones: ZoneMaquette[] }): PointVisualSchema {
  const W = 440;
  const wF = 300;
  const x0 = (W - wF) / 2;
  const hF = s.hauteur ?? 400;
  const H = hF + 20;
  const out = [svgOpen(W, H)];
  out.push(`<rect x="${x0}" y="10" width="${wF}" height="${hF}" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>`);
  for (const z of s.zones) {
    const c = z.color ?? 'slate';
    const h = 10 + z.lignes.length * 13;
    const x = x0 + z.x;
    const y = 10 + z.y;
    out.push(`<rect x="${n2(x)}" y="${n2(y)}" width="${n2(z.w)}" height="${h}" rx="4" fill="${FILL[c]}" stroke="${INK[c]}" stroke-width="1.2"/>`);
    const a = z.align ?? 'start';
    const tx = a === 'start' ? x + 6 : a === 'end' ? x + z.w - 6 : x + z.w / 2;
    z.lignes.forEach((l, i) => out.push(texte(tx, y + 15 + i * 13, l, i === 0 ? INK[c] : '#334155', 9.5, { bold: i === 0, anchor: a })));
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
