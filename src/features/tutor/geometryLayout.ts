/**
 * Mise en page des figures de géométrie de KONE (points, segments, vecteurs, forces, cercles, angles) :
 * même échelle en largeur et en hauteur, et chaque nom posé là où il ne cache rien.
 * Calcul pur (testé par scripts/testKone.ts), sans React.
 */
import type { TutorFigureData } from './figure';
import { niceStep } from './figure';

export type Spot = [number, number];
export interface PlacedText { text: string; x: number; y: number; w: number; h: number }
export interface Arrow { from: Spot; to: Spot; head: string; name?: string }

export interface GeometryLayout {
  width: number;
  height: number;
  segments: [Spot, Spot][];
  lines: [Spot, Spot][];
  vectors: Arrow[];
  arrows: Arrow[];
  circles: { c: Spot; r: number }[];
  angles: { path: string }[];
  points: { at: Spot }[];
  axes: { x: number; y: number; ticksX: { at: number; text: string }[]; ticksY: { at: number; text: string }[] } | null;
  /** Noms des points, puis longueurs, angles, forces. */
  names: PlacedText[];
  lengths: PlacedText[];
  angleNames: PlacedText[];
  arrowNames: (PlacedText & { index: number })[];
}

const W = 340;
const MAX_H = 270;
const PAD = 32;
const FONT = 13;

const len = (a: Spot, b: Spot) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const fr = (n: number) => String(Math.round(n * 1000) / 1000).replace('.', ',').replace('-', '−');
/** Largeur approximative d'un texte (corps 13). */
export const textWidth = (t: string, font = FONT) => [...t].reduce((s, c) => s + (/[ .,;:'’il°′|]/.test(c) ? 0.32 : /[A-ZMmwÀ-Ý]/.test(c) ? 0.72 : 0.58), 0) * font;

function headOf(from: Spot, to: Spot, size = 10): string {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const side = (d: number): Spot => [to[0] - size * Math.cos(a + d), to[1] - size * Math.sin(a + d)];
  const [p, q] = [side(0.42), side(-0.42)];
  return `M${to[0].toFixed(1)} ${to[1].toFixed(1)} L${p[0].toFixed(1)} ${p[1].toFixed(1)} L${q[0].toFixed(1)} ${q[1].toFixed(1)} Z`;
}

/** Droite (AB) prolongée jusqu'aux bords du cadre. */
function clipLine(a: Spot, b: Spot, w: number, h: number): [Spot, Spot] {
  const d: Spot = [b[0] - a[0], b[1] - a[1]];
  let lo = -Infinity;
  let hi = Infinity;
  for (const [p, v, max] of [[a[0], d[0], w], [a[1], d[1], h]] as const) {
    if (Math.abs(v) < 1e-9) continue;
    const t1 = (6 - p) / v;
    const t2 = (max - 6 - p) / v;
    lo = Math.max(lo, Math.min(t1, t2));
    hi = Math.min(hi, Math.max(t1, t2));
  }
  const at = (t: number): Spot => [a[0] + d[0] * t, a[1] + d[1] * t];
  return [at(Math.min(lo, 0)), at(Math.max(hi, 1))];
}

export function layoutGeometry(fig: TutorFigureData): GeometryLayout | null {
  const pts = (fig.points || []).filter((p) => p.nom);
  const world = new Map<string, Spot>(pts.map((p) => [p.nom, [p.x, p.y]]));
  const all: Spot[] = [
    ...world.values(),
    ...(fig.fleches || []).flatMap((f) => [f.de, f.a] as Spot[]),
    ...(fig.cercles || []).flatMap((c) => [[c.centre[0] - c.rayon, c.centre[1] - c.rayon], [c.centre[0] + c.rayon, c.centre[1] + c.rayon]] as Spot[]),
    ...(fig.repere ? [[0, 0], [1, 1]] as Spot[] : []),
  ];
  if (!all.length) return null;
  let [x0, x1] = [Math.min(...all.map((p) => p[0])), Math.max(...all.map((p) => p[0]))];
  let [y0, y1] = [Math.min(...all.map((p) => p[1])), Math.max(...all.map((p) => p[1]))];
  if (fig.repere) {
    // Une graduation de marge autour des points, pour lire les coordonnées
    const s = niceStep(Math.max(x1 - x0, y1 - y0, 1), 6);
    x0 = Math.floor(x0 / s) * s - s * 0.5; x1 = Math.ceil(x1 / s) * s + s * 0.5;
    y0 = Math.floor(y0 / s) * s - s * 0.5; y1 = Math.ceil(y1 / s) * s + s * 0.5;
  }
  const pad = fig.repere ? 16 : PAD;
  const spanX = Math.max(x1 - x0, 1e-9);
  const spanY = Math.max(y1 - y0, 1e-9);
  const k = Math.min((W - 2 * pad) / spanX, (MAX_H - 2 * pad) / spanY);
  if (!Number.isFinite(k)) return null;
  const height = Math.max(96, Math.round((y1 - y0) * k + 2 * pad));
  const offX = (W - (x1 - x0) * k) / 2;
  const offY = (height - (y1 - y0) * k) / 2;
  const to = ([x, y]: Spot): Spot => [offX + (x - x0) * k, height - offY - (y - y0) * k];
  const at = new Map<string, Spot>([...world].map(([n, p]) => [n, to(p)]));
  const pair = ([a, b]: [string, string]): [Spot, Spot] => [at.get(a)!, at.get(b)!];

  const segments = (fig.segments || []).map(pair);
  const lines = (fig.droites || []).map(pair).map(([a, b]) => clipLine(a, b, W, height));
  const vectors: Arrow[] = (fig.vecteurs || []).map(pair).map(([from, tip]) => ({ from, to: tip, head: headOf(from, tip) }));
  const arrows: Arrow[] = (fig.fleches || []).map((f) => { const [from, tip] = [to(f.de), to(f.a)]; return { from, to: tip, head: headOf(from, tip), name: f.nom || undefined }; });
  const circles = (fig.cercles || []).map((c) => ({ c: to(c.centre), r: c.rayon * k }));

  let axes: GeometryLayout['axes'] = null;
  if (fig.repere) {
    const origin = to([0, 0]);
    const s = niceStep(Math.max(x1 - x0, y1 - y0), 7);
    const ticks = (lo: number, hi: number) => { const out: number[] = []; for (let v = Math.ceil(lo / s) * s; v <= hi + 1e-9; v += s) if (Math.abs(v) > 1e-9) out.push(Math.round(v * 1e6) / 1e6); return out; };
    axes = { x: origin[0], y: origin[1], ticksX: ticks(x0, x1).map((v) => ({ at: to([v, 0])[0], text: fr(v) })), ticksY: ticks(y0, y1).map((v) => ({ at: to([0, v])[1], text: fr(v) })) };
  }

  // ---------- Noms : chacun essaie plusieurs places et prend celle qui ne cache rien
  const ink: Spot[] = [];
  const trace = (a: Spot, b: Spot) => { const n = Math.max(2, Math.ceil(len(a, b) / 5)); for (let i = 0; i <= n; i++) ink.push([a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]); };
  for (const [a, b] of [...segments, ...lines, ...[...vectors, ...arrows].map((v) => [v.from, v.to] as [Spot, Spot])]) trace(a, b);
  for (const { c, r } of circles) for (let i = 0; i < 72; i++) ink.push([c[0] + r * Math.cos((i * Math.PI) / 36), c[1] + r * Math.sin((i * Math.PI) / 36)]);
  if (axes) { trace([0, axes.y], [W, axes.y]); trace([axes.x, 0], [axes.x, height]); }
  const boxes: { x1: number; y1: number; x2: number; y2: number }[] = [];
  if (axes) {
    for (const t of axes.ticksX) boxes.push({ x1: t.at - 9, y1: axes.y + 3, x2: t.at + 9, y2: axes.y + 17 });
    for (const t of axes.ticksY) boxes.push({ x1: axes.x - 22, y1: t.at - 7, x2: axes.x - 3, y2: t.at + 7 });
  }
  const place = (text: string, tries: Spot[], font = FONT): PlacedText => {
    const w = textWidth(text, font) + 2;
    const h = font * 0.95;
    let best: PlacedText | null = null;
    let bestCost = Infinity;
    tries.forEach(([x, y], rank) => {
      const box = { x1: x - w / 2, y1: y - h / 2, x2: x + w / 2, y2: y + h / 2 };
      let cost = rank * 1.2;
      cost += 60 * (Math.max(0, 3 - box.x1) + Math.max(0, box.x2 - W + 3) + Math.max(0, 3 - box.y1) + Math.max(0, box.y2 - height + 3));
      for (const b of boxes) if (box.x1 < b.x2 && box.x2 > b.x1 && box.y1 < b.y2 && box.y2 > b.y1) cost += 400;
      for (const [px, py] of ink) if (px > box.x1 - 2 && px < box.x2 + 2 && py > box.y1 - 2 && py < box.y2 + 2) cost += 14;
      if (cost < bestCost) { bestCost = cost; best = { text, x, y, w, h }; }
    });
    const b = best!;
    boxes.push({ x1: b.x - w / 2, y1: b.y - h / 2, x2: b.x + w / 2, y2: b.y + h / 2 });
    return b;
  };
  /** Places autour d'un point, la meilleure direction d'abord. */
  const around = (p: Spot, dir: number, w: number): Spot[] => {
    const out: Spot[] = [];
    for (const far of [1, 1.55]) for (const turn of [0, 0.6, -0.6, 1.2, -1.2, 1.9, -1.9, 2.6, -2.6, Math.PI]) {
      const a = dir + turn;
      out.push([p[0] + Math.cos(a) * (8 * far + w / 2), p[1] + Math.sin(a) * (7 * far + 7)]);
    }
    return out;
  };

  const center: Spot = [...at.values()].reduce<Spot>((s, p) => [s[0] + p[0] / at.size, s[1] + p[1] / at.size], [0, 0]);
  const links = [...segments, ...vectors.map((v) => [v.from, v.to] as [Spot, Spot]), ...arrows.map((v) => [v.from, v.to] as [Spot, Spot])];
  const names: PlacedText[] = [...at].map(([name, p]) => {
    // À l'opposé des traits qui partent du point ; sinon à l'opposé du centre de la figure
    let [dx, dy] = [0, 0];
    for (const [a, b] of links) {
      const other = len(a, p) < 0.5 ? b : len(b, p) < 0.5 ? a : null;
      const d = other ? len(p, other) : 0;
      if (other && d > 0.5) { dx -= (other[0] - p[0]) / d; dy -= (other[1] - p[1]) / d; }
    }
    if (Math.hypot(dx, dy) < 0.2) [dx, dy] = [p[0] - center[0], p[1] - center[1]];
    if (Math.hypot(dx, dy) < 0.5) [dx, dy] = [0.6, -1];
    return place(name, around(p, Math.atan2(dy, dx), textWidth(name)));
  });

  const angles: GeometryLayout['angles'] = [];
  const angleNames: PlacedText[] = [];
  for (const a of fig.angles || []) {
    const [o, p, q] = [at.get(a.en), at.get(a.de), at.get(a.a)];
    if (!o || !p || !q) continue;
    const [t1, t2] = [Math.atan2(p[1] - o[1], p[0] - o[0]), Math.atan2(q[1] - o[1], q[0] - o[0])];
    let sweep = t2 - t1;
    while (sweep > Math.PI) sweep -= 2 * Math.PI;
    while (sweep < -Math.PI) sweep += 2 * Math.PI;
    const side = Math.min(len(o, p), len(o, q));
    const pt = (t: number, r: number): Spot => [o[0] + r * Math.cos(t), o[1] + r * Math.sin(t)];
    const f = ([x, y]: Spot) => `${x.toFixed(1)} ${y.toFixed(1)}`;
    if (a.droit) {
      const r = Math.min(12, side * 0.3);
      const [u, v] = [pt(t1, r), pt(t2, r)];
      angles.push({ path: `M${f(u)} L${f([u[0] + v[0] - o[0], u[1] + v[1] - o[1]])} L${f(v)}` });
    } else {
      const r = Math.min(24, side * 0.4);
      angles.push({ path: `M${f(pt(t1, r))} A${r.toFixed(1)} ${r.toFixed(1)} 0 0 ${sweep > 0 ? 1 : 0} ${f(pt(t2, r))}` });
      if (a.nom) angleNames.push(place(a.nom, [14, 20, 27, 35].map((d) => pt(t1 + sweep / 2, r + d)), 12));
    }
  }

  const lengths: PlacedText[] = [];
  for (const l of fig.longueurs || []) {
    const [a, b] = pair(l.entre);
    if (!a || !b) continue;
    const m: Spot = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const d = len(a, b) || 1;
    const n: Spot = [-(b[1] - a[1]) / d, (b[0] - a[0]) / d];
    const away = (m[0] - center[0]) * n[0] + (m[1] - center[1]) * n[1] >= 0 ? 1 : -1;
    // Plus le trait est vertical, plus le texte doit s'écarter pour ne pas le toucher
    const gap = 11 + (Math.abs(n[0]) * textWidth(l.nom, 12)) / 2;
    lengths.push(place(l.nom, [1, -1, 1.5, -1.5].map((s) => [m[0] + n[0] * gap * s * away, m[1] + n[1] * gap * s * away] as Spot), 12));
  }

  const arrowNames = arrows.flatMap((v, index) => {
    if (!v.name) return [];
    const dir = Math.atan2(v.to[1] - v.from[1], v.to[0] - v.from[0]);
    const w = textWidth(v.name);
    const mid: Spot = [v.from[0] * 0.3 + v.to[0] * 0.7, v.from[1] * 0.3 + v.to[1] * 0.7];
    const beside = [1, -1].map((s) => [mid[0] - Math.sin(dir) * s * (8 + w / 2), mid[1] + Math.cos(dir) * s * 13] as Spot);
    return [{ ...place(v.name, [beside[0], beside[1], ...around(v.to, dir, w)]), index }];
  });

  return { width: W, height, segments, lines, vectors, arrows, circles, angles, points: [...at.values()].map((p) => ({ at: p })), axes, names, lengths, angleNames, arrowNames };
}
