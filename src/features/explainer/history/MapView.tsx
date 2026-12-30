/** La carte : pays coloriés, caméra qui voyage, routes qui se tracent, repères, combats. */
import React, { useMemo } from 'react';
import { ramp } from '../parts/kitBase';
import { textW } from '../stages/measure';
import { BORDER, INK, LAND, SEA, TONE, ease } from './colors';
import type { MapState } from './build';
import type { Frame } from './frame';
import { Glyph } from './glyphs';
import { CAM_S, NAME_FS, PIN_FS, along, blob, camAt, curveOf, layLabels, lengthOf, moves, partOf, pathOf, pointsOf, samples, see, type Pt, type Tag } from './mapGeometry';
import { mapOf } from './maps';
import type { TapSpec, Tone } from './types';

/** Les pays (dessin lourd) : redessinés seulement quand une couleur change. */
const Countries: React.FC<{ id: MapState['id']; fills: MapState['fills']; still?: boolean }> = React.memo(({ id, fills, still }) => (
  <g stroke={BORDER} strokeWidth={0.8} strokeLinejoin="round">
    {Object.entries(mapOf(id)?.countries || {}).map(([code, d]) => (
      <path key={code} d={d} vectorEffect="non-scaling-stroke" style={{ fill: fills[code] ? TONE[fills[code]].land : LAND, transition: still ? undefined : 'fill .9s ease-out' }} />
    ))}
  </g>
));
Countries.displayName = 'Countries';

export const MapBase: React.FC<{ map: MapState; e: number; frame: Frame; still?: boolean }> = ({ map, e, frame, still }) => {
  const c = camAt(map, e, frame);
  const [dx, dy] = see(c, [0, 0]);
  return (
    <g>
      <rect x={-3000} y={-3000} width={6400} height={6400} fill={SEA} />
      <g transform={`translate(${frame.cx} ${frame.cy}) scale(${frame.k}) translate(${dx.toFixed(2)} ${dy.toFixed(2)}) scale(${(c.z / 10).toFixed(5)})`}>
        <Countries id={map.id} fills={map.fills} still={still} />
      </g>
    </g>
  );
};

/** Étiquette blanche, texte de couleur. */
const Chip: React.FC<{ x: number; y: number; w: number; text: string; color: string; fs: number; o?: number }> = ({ x, y, w, text, color, fs, o = 1 }) => (
  <g opacity={o}>
    <rect x={x - w / 2} y={y - 9} width={w} height={18} rx={5} fill="#FFFFFF" stroke={color} strokeOpacity={0.35} strokeWidth={1} />
    <text x={x} y={y + fs * 0.36} fontSize={fs} fontWeight={900} fill={color} textAnchor="middle">{text}</text>
  </g>
);

const BURST = Array.from({ length: 16 }, (_, i) => { const a = (i * Math.PI) / 8; const r = i % 2 ? 7 : 15; return `${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`; }).join(' ');

interface TapProps { spec: TapSpec; hits: string[]; onHit: (name: string, ok: boolean) => void }

export const MapOverlay: React.FC<{ map: MapState; e: number; now: number; frame: Frame; masked?: boolean; tap?: TapProps }> = ({ map, e, now, frame, masked, tap }) => {
  const curves = useMemo(() => map.routes.map((r) => curveOf(map.id, r.v)), [map]);
  const laid = useMemo(() => layLabels(map, frame, curves), [map, frame, curves]);
  const lines = useMemo(() => map.lines.map((l) => samples(pointsOf(map.id, l.v[0]), l.v[0].length === 2 ? 0 : 0.16)), [map]);
  const areas = useMemo(() => map.areas.map((a) => blob(pointsOf(map.id, a.v[0]))), [map]);
  const boom = useMemo(() => pointsOf(map.id, map.boom), [map]);
  const c = camAt(map, e, frame);
  const t0 = moves(map) ? CAM_S - 0.5 : 0.3;
  /** Apparition d'un élément neuf (l'ancien est déjà là). */
  const show = (fresh: boolean, i: number, d = 0.45) => (fresh ? ease(ramp(e, t0 + i * 0.35, t0 + i * 0.35 + d)) : 1);
  const tagAt = (t: Tag): Pt => { const s = see(c, t.m); return [s[0] + t.dx, s[1] + t.dy]; };
  const find = (list: Tag[], key: string) => list.find((t) => t.key === key);
  const nth = <T extends { fresh: boolean }>(list: T[]) => { let n = 0; return list.map((x) => (x.fresh ? n++ : 0)); };
  const iRoute = nth(map.routes), iPin = nth(map.pins), iName = nth(map.names);

  return (
    <g>
      {map.areas.map((a, i) => {
        const o = show(a.fresh, i, 0.8);
        const t = find(laid.areas, `a${i}`);
        const p = areas[i].map((q) => see(c, q));
        return (
          <g key={`a${i}`} opacity={o}>
            <path d={pathOf(p, true)} fill={TONE[a.v[1]].land} fillOpacity={0.8} stroke={TONE[a.v[1]].c} strokeWidth={2} strokeDasharray="6 4" strokeLinejoin="round" />
            {t && !masked && <Halo at={tagAt(t)} text={a.v[2]!} color={TONE[a.v[1]].c} />}
          </g>
        );
      })}
      {map.lines.map((l, i) => {
        const p = partOf(lines[i], l.fresh ? ramp(e, t0, t0 + 1.4) : 1).map((q) => see(c, q));
        const t = find(laid.lines, `l${i}`);
        const [x, y] = t ? tagAt(t) : [0, 0];
        return (
          <g key={`l${i}`}>
            <path d={pathOf(p)} fill="none" stroke="#FFFFFF" strokeWidth={6.5} strokeLinecap="round" strokeLinejoin="round" opacity={0.75} />
            <path d={pathOf(p)} fill="none" stroke={TONE[l.v[1]].c} strokeWidth={3.6} strokeLinecap="round" strokeLinejoin="round" />
            {t && !masked && <Chip x={x} y={y} w={t.w} text={l.v[2]!} color={TONE[l.v[1]].c} fs={11.5} o={show(l.fresh, 3)} />}
          </g>
        );
      })}
      {map.routes.map((r, i) => {
        const v = r.v;
        const color = TONE[v.tone ?? 'bleu'].c;
        const period = Math.max(2.4, Math.min(5.5, (lengthOf(curves[i]) * c.z) / 52));
        const start = t0 + iRoute[i] * 0.7;
        const turn = r.fresh ? (e - start) / period : now / period + 3;
        const done = Math.max(0, Math.min(1, r.fresh ? turn * 1.35 : 1));
        if (done <= 0) return null;
        const p = partOf(curves[i], done).map((q) => see(c, q));
        const tip = p[p.length - 1], back = p[Math.max(0, p.length - 3)];
        const len = Math.hypot(tip[0] - back[0], tip[1] - back[1]) || 1;
        const ux = (tip[0] - back[0]) / len, uy = (tip[1] - back[1]) / len;
        const n = v.n ?? 2;
        const t = find(laid.routes, `r${i}`);
        const [x, y] = t ? tagAt(t) : [0, 0];
        return (
          <g key={`r${i}`}>
            <path d={pathOf(p)} fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
            <path d={pathOf(p)} fill="none" stroke={color} strokeWidth={3.2} strokeLinecap="round" strokeDasharray={v.dash ? '7 6' : undefined} />
            <path d={`M${tip[0] + ux * 5} ${tip[1] + uy * 5}L${tip[0] - ux * 7 - uy * 6.5} ${tip[1] - uy * 7 + ux * 6.5}L${tip[0] - ux * 7 + uy * 6.5} ${tip[1] - uy * 7 - ux * 6.5}Z`} fill={color} stroke="#FFFFFF" strokeWidth={1} />
            {v.by && Array.from({ length: n }, (_, j) => {
              const s = turn - j / n;
              if (s < 0) return null;
              const w = along(curves[i], s % 1);
              const [gx, gy] = see(c, w.at);
              const f = s % 1;
              return <g key={j} opacity={Math.min(1, f * 10, (1 - f) * 10)}><circle cx={gx} cy={gy} r={13.5} fill="#FFFFFF" fillOpacity={0.85} /><Glyph id={v.by!} x={gx} y={gy} k={0.85} flip={w.left} /></g>;
            })}
            {!masked && v.cargo?.map((g, j) => { const [gx, gy] = see(c, laid.cargo[i][j]); return <g key={g} opacity={r.fresh ? ramp(e, start + 1 + j * 0.3, start + 1.4 + j * 0.3) : 1}><circle cx={gx} cy={gy} r={13} fill="#FFFFFF" stroke={color} strokeWidth={1.6} /><Glyph id={g} x={gx} y={gy} k={0.78} /></g>; })}
            {t && !masked && <Chip x={x} y={y} w={t.w} text={v.label!} color={color} fs={11.5} o={r.fresh ? ramp(e, start + 0.9, start + 1.3) : 1} />}
          </g>
        );
      })}
      {!masked && map.names.map((n, i) => { const t = laid.names[i]; return <g key={`n${i}`} opacity={show(n.fresh, iName[i])}><Halo at={tagAt(t)} text={n.v[1]} color={n.v[2] ? TONE[n.v[2]].c : INK} /></g>; })}
      {map.pins.map((p, i) => {
        const t = laid.pins[i];
        const [px, py] = see(c, t.m);
        const o = show(p.fresh, iPin[i]);
        const color = TONE[p.v[2] ?? 'rouge'].c;
        const [x, y] = tagAt(t);
        return (
          <g key={`p${i}`} opacity={o}>
            {p.v[3] ? <><circle cx={px} cy={py} r={14} fill="#FFFFFF" stroke={color} strokeWidth={2} /><Glyph id={p.v[3]} x={px} y={py} k={0.84} /></> : <circle cx={px} cy={py} r={4 + (1 - o) * 8} fill={color} stroke="#FFFFFF" strokeWidth={1.8} />}
            {!masked && t.w > 0 && <Chip x={x} y={y} w={t.w} text={p.v[1]} color={color} fs={PIN_FS} />}
          </g>
        );
      })}
      {boom.map((q, i) => {
        const [x, y] = see(c, q);
        const s = e - t0 - i * 0.45;
        if (s < 0 || s > 4.4) return s < 0 ? null : <Glyph key={`b${i}`} id="feu" x={x} y={y} k={0.8} />;
        const f = (s % 1.1) / 1.1;
        return <g key={`b${i}`} transform={`translate(${x} ${y}) scale(${0.35 + f * 1.25}) rotate(${f * 24})`} opacity={1 - f * 0.85}><polygon points={BURST} fill="#F97316" stroke="#FFFFFF" strokeWidth={1.4} /><circle r={5.5} fill="#FDE047" /></g>;
      })}
      {!masked && (map.legend.length > 0 || map.note) && <Legend items={map.legend} note={map.note} frame={frame} />}
      {tap && <TapSpots map={map} e={e} now={now} frame={frame} {...tap} />}
    </g>
  );
};

/** Nom écrit à même la carte. */
const Halo: React.FC<{ at: Pt; text: string; color: string }> = ({ at: [x, y], text, color }) => (
  <text x={x} y={y + NAME_FS * 0.36} fontSize={NAME_FS} fontWeight={900} fill={color} stroke="#FFFFFF" strokeWidth={3.6} strokeLinejoin="round" paintOrder="stroke" textAnchor="middle">{text}</text>
);

/** Légende des couleurs, en bas de l'image. */
const Legend: React.FC<{ items: [Tone, string][]; note?: string; frame: Frame }> = ({ items, note, frame }) => {
  const w = Math.min(frame.vw - 12, Math.max(0, ...items.map(([, t]) => textW(t, 11.5))) + 32);
  const cols = items.length > 2 && w * 2 < frame.vw ? 2 : 1;
  const rows = Math.ceil(items.length / cols);
  const y0 = frame.vh / 2 - rows * 16 - 8;
  return (
    <g>
      {note && <text x={frame.vw / 2 - 4} y={frame.vh / 2 - 5} fontSize={9.6} fontWeight={700} fill="#334155" stroke="#FFFFFF" strokeWidth={2.4} paintOrder="stroke" textAnchor="end">{note}</text>}
      {rows > 0 && <rect x={-frame.vw / 2 + 2} y={y0} width={w * cols} height={rows * 16 + 6} rx={8} fill="#FFFFFF" fillOpacity={0.94} />}
      {items.map(([tone, t], i) => {
        const x = -frame.vw / 2 + 9 + Math.floor(i / rows) * w, y = y0 + 11 + (i % rows) * 16;
        return <g key={t}><rect x={x} y={y - 5.5} width={13} height={11} rx={3} fill={TONE[tone].land} stroke={TONE[tone].c} strokeWidth={1.2} /><text x={x + 18} y={y + 4} fontSize={11.5} fontWeight={800} fill={INK}>{t}</text></g>;
      })}
    </g>
  );
};

/** « Touche le bon endroit » : un rond « ? » sur chaque lieu proposé. */
const TapSpots: React.FC<{ map: MapState; e: number; now: number; frame: Frame } & TapProps> = ({ map, e, now, frame, spec, hits, onHit }) => {
  const c = camAt(map, e, frame);
  const all = useMemo(() => {
    const list = [{ s: spec.ok, ok: true }, ...spec.no.map((s) => ({ s, ok: false }))];
    // Ordre de haut en bas : la bonne réponse n'est pas toujours la première à la tabulation
    return list.map((x) => ({ ...x, m: pointsOf(map.id, [x.s[0]])[0] })).sort((a, b) => a.m[1] - b.m[1]);
  }, [map, spec]);
  const won = hits.includes(spec.ok[1]);
  return (
    <g>
      {all.map(({ s, ok, m }) => {
        const [x, y] = see(c, m);
        const hit = hits.includes(s[1]);
        const color = hit ? (ok ? '#15803D' : '#DC2626') : '#2563EB';
        const r = hit || won ? 13 : 15 + Math.sin(now * 3.4 + x) * 1.4;
        const go = () => { if (!hit && !won) onHit(s[1], ok); };
        const w = textW(s[1], 12) + 12;
        return (
          <g key={s[1]} role="button" tabIndex={0} aria-label="Un endroit de la carte" onClick={go} onKeyDown={(ev) => { if (ev.key === 'Enter' || ev.key === ' ') go(); }} style={{ cursor: 'pointer', outline: 'none' }} opacity={ramp(e, 0.5, 0.9)}>
            <circle cx={x} cy={y} r={24} fill="transparent" />
            <circle cx={x} cy={y} r={r} fill={color} fillOpacity={won && !hit ? 0.35 : 0.94} stroke="#FFFFFF" strokeWidth={2.4} />
            <text x={x} y={y + 5.4} fontSize={15} fontWeight={900} fill="#FFFFFF" textAnchor="middle">{hit ? (ok ? '✓' : '✗') : '?'}</text>
            {hit && <Chip x={x} y={y - 25} w={w} text={s[1]} color={color} fs={12} />}
          </g>
        );
      })}
    </g>
  );
};
