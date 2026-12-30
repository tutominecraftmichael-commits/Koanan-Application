/**
 * Fonds de carte des explications animées d'histoire-géo (src/features/explainer/history/maps/*.ts).
 * Source : Natural Earth (domaine public), par le paquet npm « world-atlas ». À relancer seulement pour ajouter une carte :
 *   npm pack world-atlas  (dans un dossier à part, puis l'extraire)
 *   node scripts/buildHistoryMaps.mjs <dossier du paquet> <iso-3166-1.json>  [carte…]
 * Chaque pays devient un tracé en dixièmes d'unité du dessin (400 × 300) ; les bords communs restent communs.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const [, , SRC, ISO, ...only] = process.argv;
if (!SRC || !ISO) { console.error('usage : node scripts/buildHistoryMaps.mjs <world-atlas> <iso-3166-1.json> [carte…]'); process.exit(1); }
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src', 'features', 'explainer', 'history', 'maps');

/** nom : [projection, longitude et latitude du centre, échelle, précision des données, tolérance] */
const MAPS = {
  monde: ['ee', 10, 8, 78, '110m', 0.16],
  atlantique: ['merc', -28, 14, 165, '50m', 0.22],
  europe: ['merc', 14, 51.5, 400, '50m', 0.28],
  afrique: ['merc', 17, 3, 172, '50m', 0.2],
  ouest: ['merc', -3, 13.5, 560, '50m', 0.25],
  ci: ['merc', -5.55, 7.55, 1900, '10m', 0.3],
  asie: ['merc', 108, 27, 250, '50m', 0.25],
  indochine: ['merc', 106, 16.2, 940, '50m', 0.3],
  coree: ['merc', 127.8, 37.9, 1150, '10m', 0.35],
  antilles: ['merc', -80, 29, 520, '50m', 0.25],
  mediterranee: ['merc', 9, 38, 470, '50m', 0.25],
  egypte: ['merc', 31.5, 26.8, 1050, '50m', 0.3],
};

const RAD = Math.PI / 180;
/** Projection (la même que dans maps.ts). */
function projector([kind, lon0, lat0, k]) {
  const raw = kind === 'merc'
    ? (lon, lat) => [lon * RAD, Math.log(Math.tan(Math.PI / 4 + (Math.max(-84, Math.min(84, lat)) * RAD) / 2))]
    : (lon, lat) => {
      const t = Math.asin((Math.sqrt(3) / 2) * Math.sin(lat * RAD)), t2 = t * t, t6 = t2 * t2 * t2;
      return [(2 * Math.sqrt(3) * lon * RAD * Math.cos(t)) / (3 * (9 * 0.003796 * t6 * t2 + 7 * 0.000893 * t6 + 3 * -0.081106 * t2 + 1.340264)), t * (0.003796 * t6 * t2 + 0.000893 * t6 - 0.081106 * t2 + 1.340264)];
    };
  const [x0, y0] = raw(kind === 'ee' ? 0 : lon0, lat0);
  const shift = kind === 'ee' ? lon0 : 0;
  return (lon, lat) => { const [x, y] = raw(lon - shift, lat); return [200 + (x - x0) * k, 140 - (y - y0) * k]; };
}

/** Numéros des points à garder. */
function simplify(pts, tol) {
  if (pts.length < 3) return pts.map((_, i) => i);
  const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop(); let max = 0, at = -1;
    const [ax, ay] = pts[a], [bx, by] = pts[b], dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
    for (let i = a + 1; i < b; i++) {
      const [px, py] = pts[i]; const t = l2 ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l2)) : 0;
      const d = Math.hypot(px - ax - t * dx, py - ay - t * dy); if (d > max) { max = d; at = i; }
    }
    if (max > tol) { keep[at] = 1; stack.push([a, at], [at, b]); }
  }
  return pts.map((_, i) => i).filter((i) => keep[i]);
}

/** Longitudes à la suite, sans saut de 180 à −180. */
function unwrap(pts) {
  let add = 0;
  return pts.map(([lon, lat], i) => { if (i) { const d = lon - pts[i - 1][0]; if (d > 180) add -= 360; else if (d < -180) add += 360; } return [lon + add, lat]; });
}

/** Découpe au cadre (le décor déborde du dessin, mais pas à l'infini). */
const BOX = [-300, -260, 700, 560];
function clip(ring) {
  const edges = [[0, BOX[0], 1], [0, BOX[2], -1], [1, BOX[1], 1], [1, BOX[3], -1]];
  let out = ring;
  for (const [axis, v, sign] of edges) {
    const input = out; out = [];
    for (let i = 0; i < input.length; i++) {
      const p = input[i], q = input[(i + 1) % input.length];
      const pin = sign * (p[axis] - v) >= 0, qin = sign * (q[axis] - v) >= 0;
      if (pin) out.push(p);
      if (pin !== qin) { const t = (v - p[axis]) / (q[axis] - p[axis]); out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]); }
    }
    if (!out.length) return out;
  }
  return out;
}
const area = (r) => { let a = 0; for (let i = 0; i < r.length; i++) { const p = r[i], q = r[(i + 1) % r.length]; a += p[0] * q[1] - q[0] * p[1]; } return Math.abs(a / 2); };

const iso = new Map(JSON.parse(fs.readFileSync(ISO, 'utf8')).map((c) => [String(c.numeric).padStart(3, '0'), c.alpha3]));
/** Pays sans code officiel dans Natural Earth. */
const BY_NAME = { Kosovo: 'XKX', Somaliland: 'SOM', 'N. Cyprus': 'CYP' };
fs.mkdirSync(OUT, { recursive: true });
const topos = {};

for (const [name, spec] of Object.entries(MAPS)) {
  if (only.length && !only.includes(name)) continue;
  const topo = (topos[spec[4]] ||= JSON.parse(fs.readFileSync(path.join(SRC, `countries-${spec[4]}.json`), 'utf8')));
  const project = projector(spec);
  const { scale, translate } = topo.transform;
  const arcs = topo.arcs.map((arc) => {
    let x = 0, y = 0;
    const pts = arc.map(([dx, dy]) => { x += dx; y += dy; return [x * scale[0] + translate[0], y * scale[1] + translate[1]]; });
    const flat = unwrap(pts);
    return simplify(flat.map(([lon, lat]) => project(lon, lat)), spec[5]).map((i) => pts[i]);
  });
  const ringOf = (list) => { const out = []; for (const i of list) { const a = i < 0 ? [...arcs[~i]].reverse() : arcs[i]; out.push(...(out.length ? a.slice(1) : a)); } return out; };
  const c = {};
  for (const g of topo.objects.countries.geometries) {
    const code = BY_NAME[g.properties.name] || iso.get(String(g.id).padStart(3, '0'));
    if (!code || code === 'ATA') continue;
    const polys = g.type === 'Polygon' ? [g.arcs] : g.type === 'MultiPolygon' ? g.arcs : [];
    let d = '';
    for (const poly of polys) for (const list of poly) {
      // Le tour entier d'un seul tenant (la Russie passe par 180°), du côté du centre de la carte
      let ring = unwrap(ringOf(list));
      const mid = (Math.min(...ring.map((q) => q[0])) + Math.max(...ring.map((q) => q[0]))) / 2; const turn = Math.round((spec[1] - mid) / 360) * 360;
      ring = clip(ring.slice(0, -1).map(([lon, lat]) => project(lon + turn, lat)));
      if (ring.length < 3 || area(ring) < 0.5) continue;
      const t = ring.map(([x, y]) => [Math.round(x * 10), Math.round(y * 10)]);
      let [px, py] = t[0]; d += `M${px} ${py}l`;
      const seg = [];
      for (let i = 1; i < t.length; i++) { const dx = t[i][0] - px, dy = t[i][1] - py; if (!dx && !dy) continue; seg.push(`${dx} ${dy}`); [px, py] = t[i]; }
      d += `${seg.join(' ').replace(/ -/g, '-')}z`;
    }
    if (d) c[code] = (c[code] || '') + d;
  }
  const body = `// Fait par scripts/buildHistoryMaps.mjs (Natural Earth, domaine public). Ne pas modifier à la main.\nimport type { MapData } from '../maps';\n\nconst map: MapData = {\n  proj: ${JSON.stringify(spec.slice(0, 4)).replace(/"/g, "'")},\n  countries: {\n${Object.entries(c).sort().map(([k, v]) => `    ${k}: '${v}',`).join('\n')}\n  },\n};\nexport default map;\n`;
  fs.writeFileSync(path.join(OUT, `${name}.ts`), body);
  console.log(name, Object.keys(c).length, 'pays', Math.round(body.length / 1024), 'Ko');
}
