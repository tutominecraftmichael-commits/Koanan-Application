/** Calculs de la carte : caméra, tracé des routes, place des étiquettes (jamais l'une sur l'autre). */
import { textW } from '../stages/measure';
import { ease, mix } from './colors';
import type { Frame } from './frame';
import { mapOf, project, type MapData } from './maps';
import { spotAt } from './places';
import type { MapState } from './build';
import type { Route, Spot } from './types';

export type Pt = [number, number];
/** Caméra ; box : largeur et hauteur à cadrer (vues « auto » et « see »), zoom le plus fort, marges ; le zoom suit alors la place libre de l'écran. */
export interface Cam { x: number; y: number; z: number; box?: [w: number, h: number, max: number, mx: number, my: number] }

/** Centre de l'image un peu sous le milieu : la date et le titre sont en haut. */
export const MAP_DY = 12;
/** Vue « auto » : les lieux au milieu de la place libre, sous la date. */
export const BOX_DY = 17;
export const CAM_S = 1.7;

const at = (proj: MapData['proj'], s: Spot): Pt => { const [lon, lat] = spotAt(s); return project(proj, lon, lat); };
export const pointsOf = (id: MapState['id'], list: Spot[]): Pt[] => { const m = mapOf(id); return m ? list.map((s) => at(m.proj, s)) : []; };

export function camOf(id: MapState['id'], [spot, zoom]: [Spot | null, number]): Cam {
  const m = mapOf(id);
  const [x, y] = m && spot ? at(m.proj, spot) : [200, 140];
  return { x, y, z: zoom };
}

/** Caméra qui cadre tous ces lieux ; labels : garde la place des étiquettes autour (37 de chaque côté, la date en haut). */
export function fitCam(id: MapState['id'], spots: Spot[], labels = true, max = 4): Cam {
  const p = pointsOf(id, spots);
  if (!p.length) return camOf(id, [null, 1]);
  const xs = p.map((q) => q[0]), ys = p.map((q) => q[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  return camIn({ x: (x0 + x1) / 2, y: (y0 + y1) / 2, z: 1, box: [x1 - x0, y1 - y0, max, labels ? 76 : 16, labels ? 94 : 46] }, { vw: 388, vh: 230 });
}
/** Les fonds de carte s'arrêtent là (cadre « BOX » de scripts/buildHistoryMaps.mjs) : la caméra ne montre jamais leur bord. */
const EDGE = [-300, 700];
/** Une vue à cadrer, recadrée pour cet écran. */
export function camIn(c: Cam, f: Pick<Frame, 'vw' | 'vh'>): Cam {
  if (!c.box) return c;
  const [w, h, max, mx, my] = c.box;
  const least = f.vw / 2 / Math.max(120, Math.min(EDGE[1] - c.x, c.x - EDGE[0]));
  return { ...c, z: Math.max(least, Math.min(max, (f.vw - mx) / (w || 1), (f.vh - my) / (h || 1))) };
}

/** Caméra à la seconde e : elle glisse de la vue d'avant à la nouvelle (ou s'approche doucement à l'arrivée). */
export function camAt(m: MapState, e: number, f: Frame): Cam {
  const to = camIn(m.view, f);
  const from = m.before ? camIn(m.before, f) : { ...to, z: to.z * 0.86 };
  const t = ease(Math.min(1, Math.max(0, e / CAM_S)));
  return t >= 1 ? to : { x: mix(from.x, to.x, t), y: mix(from.y, to.y, t), z: from.z * (to.z / from.z) ** t };
}
export const moves = (m: MapState) => Boolean(m.before && (m.before.z !== m.view.z || m.before.x !== m.view.x || m.before.y !== m.view.y));

export const see = (c: Cam, [x, y]: Pt): Pt => [(x - c.x) * c.z, (y - c.y) * c.z + (c.box ? BOX_DY : MAP_DY)];

/** 41 points le long de la route : un arc entre deux lieux, une courbe douce s'il y en a plus. */
export function samples(pts: Pt[], bend = 0.16): Pt[] {
  const N = 40;
  if (pts.length === 2) {
    const [[x0, y0], [x1, y1]] = pts;
    const cx = (x0 + x1) / 2 + (y1 - y0) * bend;
    const cy = (y0 + y1) / 2 - (x1 - x0) * bend;
    return Array.from({ length: N + 1 }, (_, i) => { const t = i / N; const u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; });
  }
  const dense: Pt[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let j = 0; j < 16; j++) {
      const t = j / 16;
      const f = (a: number, b: number, c: number, d: number) => (bend === 0 ? b + (c - b) * t : 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t));
      dense.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  dense.push(pts[pts.length - 1]);
  // Pas égaux : ce qui voyage garde la même vitesse
  const len = [0];
  for (let i = 1; i < dense.length; i++) len.push(len[i - 1] + Math.hypot(dense[i][0] - dense[i - 1][0], dense[i][1] - dense[i - 1][1]));
  const total = len[len.length - 1] || 1;
  let k = 1;
  return Array.from({ length: N + 1 }, (_, i) => {
    const d = (total * i) / N;
    while (k < len.length - 1 && len[k] < d) k++;
    const s = (d - len[k - 1]) / (len[k] - len[k - 1] || 1);
    return [mix(dense[k - 1][0], dense[k][0], s), mix(dense[k - 1][1], dense[k][1], s)];
  });
}
export const lengthOf = (p: Pt[]) => p.reduce((s, q, i) => (i ? s + Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0), 0);

export function along(p: Pt[], t: number): { at: Pt; left: boolean } {
  const f = Math.max(0, Math.min(1, t)) * (p.length - 1);
  const i = Math.min(p.length - 2, Math.floor(f));
  const s = f - i;
  return { at: [mix(p[i][0], p[i + 1][0], s), mix(p[i][1], p[i + 1][1], s)], left: p[i + 1][0] < p[i][0] };
}

/** Le début de la route, jusqu'à t (0 → 1). */
export function partOf(p: Pt[], t: number): Pt[] {
  if (t >= 1) return p;
  const n = Math.floor(t * (p.length - 1));
  return [...p.slice(0, n + 1), along(p, t).at];
}
export const pathOf = (p: Pt[], close = false) => (p.length ? `M${p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}${close ? 'Z' : ''}` : '');

/** Contour arrondi d'une zone. */
export function blob(pts: Pt[]): Pt[] {
  if (pts.length < 3) return pts;
  const n = pts.length;
  return pts.flatMap((p1, i) => {
    const p0 = pts[(i - 1 + n) % n], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    return Array.from({ length: 8 }, (_, j): Pt => {
      const t = j / 8;
      const f = (a: number, b: number, c: number, d: number) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
      return [f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])];
    });
  });
}
export const centreOf = (p: Pt[]): Pt => [p.reduce((s, q) => s + q[0], 0) / (p.length || 1), p.reduce((s, q) => s + q[1], 0) / (p.length || 1)];

/* ------------------------------------------------------------------ Étiquettes */

export const PIN_FS = 12;
export const NAME_FS = 13;
interface Box { x: number; y: number; w: number; h: number }
/** Étiquette : accrochée à un point de la carte (m), décalée de (dx, dy) — centre de l'étiquette. */
export interface Tag { key: string; m: Pt; dx: number; dy: number; w: number }

const over = (a: Box, b: Box) => Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));

export interface Laid { pins: Tag[]; names: Tag[]; routes: Tag[]; lines: Tag[]; areas: Tag[]; cargo: Pt[][] }

export function layLabels(m: MapState, f: Frame, curves: Pt[][]): Laid {
  const cam = camIn(m.view, f);
  const taken: Box[] = [];
  const X = f.vw / 2 - 3, Y0 = -f.vh / 2 + 34, Y1 = f.vh / 2;
  const box = (p: Pt, dx: number, dy: number, w: number, h = 18): Box => ({ x: p[0] + dx - w / 2, y: p[1] + dy - h / 2, w, h });
  const out = (b: Box) => Math.max(0, -X - b.x) * 40 + Math.max(0, b.x + b.w - X) * 40 + Math.max(0, Y0 - b.y) * 40 + Math.max(0, b.y + b.h - Y1) * 40;
  const best = (list: { p: Pt; dx: number; dy: number; m: Pt }[], w: number) => {
    let pick = list[0], cost = Infinity;
    for (const [i, c] of list.entries()) {
      const b = box(c.p, c.dx, c.dy, w);
      const v = out(b) + taken.reduce((s, t) => s + over(b, t), 0) + i * 0.5;
      if (v < cost) { cost = v; pick = c; }
      if (v <= i * 0.5) break;
    }
    // Jamais hors de l'image
    const b = box(pick.p, pick.dx, pick.dy, w);
    if (Math.abs(pick.p[0]) < X + 30) { if (b.x < -X) pick.dx += -X - b.x; else if (b.x + w > X) pick.dx -= b.x + w - X; }
    taken.push(box(pick.p, pick.dx, pick.dy, w));
    return pick;
  };
  const pinPts = pointsOf(m.id, m.pins.map((p) => p.v[0]));
  const pinSee = pinPts.map((p) => see(cam, p));
  m.pins.forEach((p, i) => { const r = p.v[3] ? 14 : 6; taken.push({ x: pinSee[i][0] - r, y: pinSee[i][1] - r, w: r * 2, h: r * 2 }); });
  // Les traits aussi se contournent
  const strokes = [...curves, ...m.lines.map((l) => samples(pointsOf(m.id, l.v[0]), l.v[0].length === 2 ? 0 : 0.16))];
  for (const c of strokes) c.forEach((q, i) => { if (i % 2 === 0) { const s = see(cam, q); taken.push({ x: s[0] - 3.5, y: s[1] - 3.5, w: 7, h: 7 }); } });
  const cargo = m.routes.map((r, i): Pt[] => {
    const n = r.v.cargo?.length || 0;
    const pts = Array.from({ length: n }, (_, j) => along(curves[i], n === 1 ? 0.5 : 0.5 + (j - (n - 1) / 2) * Math.min(0.2, 34 / (lengthOf(curves[i]) * cam.z || 1))).at);
    pts.forEach((q) => { const s = see(cam, q); taken.push({ x: s[0] - 13, y: s[1] - 13, w: 26, h: 26 }); });
    return pts;
  });
  const nameTags = pointsOf(m.id, m.names.map((n) => n.v[0])).map((q, i): Tag => {
    const w = textW(m.names[i].v[1], NAME_FS) + 6;
    const s = see(cam, q);
    const c = best([[0, 0], [0, 14], [0, -14], [w * 0.4, 0], [-w * 0.4, 0], [0, 26], [0, -26], [w * 0.6, 12], [-w * 0.6, 12]].map(([dx, dy]) => ({ p: s, dx, dy, m: q })), w);
    return { key: `n${i}`, m: q, dx: c.dx, dy: c.dy, w };
  });
  const pins = m.pins.map((p, i): Tag => {
    const w = textW(p.v[1], PIN_FS) + 10;
    const g = p.v[3] ? 24 : 17;
    const side = w / 2 + (p.v[3] ? 16 : 9);
    const c = p.v[1] ? best([[0, -g], [0, g], [side, 0], [-side, 0], [side * 0.8, -g], [-side * 0.8, -g], [side * 0.8, g], [-side * 0.8, g], [0, -g - 18], [0, g + 18]].map(([dx, dy]) => ({ p: pinSee[i], dx, dy, m: pinPts[i] })), w) : { dx: 0, dy: 0 };
    return { key: `p${i}`, m: pinPts[i], dx: c.dx, dy: c.dy, w: p.v[1] ? w : 0 };
  });
  const onCurve = (key: string, p: Pt[], text: string, far: number): Tag => {
    const w = textW(text, 11.5) + 10;
    const list = [0.5, 0.38, 0.62, 0.28, 0.72, 0.85, 0.15].flatMap((t) => { const q = along(p, t).at; const s = see(cam, q); return [-far, far, -far - 12, far + 12].map((dy) => ({ p: s, dx: 0, dy, m: q })); });
    const c = best(list, w);
    return { key, m: c.m, dx: c.dx, dy: c.dy, w };
  };
  const routes = m.routes.flatMap((r, i) => (r.v.label ? [onCurve(`r${i}`, curves[i], r.v.label, r.v.cargo?.length ? 24 : 14)] : []));
  const lines = m.lines.flatMap((l, i) => (l.v[2] ? [onCurve(`l${i}`, samples(pointsOf(m.id, l.v[0]), l.v[0].length === 2 ? 0 : 0.16), l.v[2], 13)] : []));
  const areas = m.areas.flatMap((a, i) => {
    if (!a.v[2]) return [];
    const q = centreOf(pointsOf(m.id, a.v[0]));
    const w = textW(a.v[2], NAME_FS) + 8;
    const c = best([[0, 0], [0, 16], [0, -16], [w * 0.35, 0], [-w * 0.35, 0], [0, 30], [0, -30], [w * 0.35, 18], [w * 0.35, -18]].map(([dx, dy]) => ({ p: see(cam, q), dx, dy, m: q })), w);
    return [{ key: `a${i}`, m: q, dx: c.dx, dy: c.dy, w }];
  });
  return { pins, names: nameTags, routes, lines, areas, cargo };
}

export const curveOf = (id: MapState['id'], r: Route) => samples(pointsOf(id, r.via), r.bend);
