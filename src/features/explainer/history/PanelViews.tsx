/**
 * Panneaux blancs : graphiques (barres, courbe, parts, pyramide des âges), cases reliées par des flèches, deux colonnes
 * face à face, citation, frise de dates, fiche « À retenir ». Tout est dessiné autour de (0, 0).
 */
import React from 'react';
import { ramp } from '../parts/kitBase';
import { fmt, textW } from '../stages/measure';
import { INK, TONE, ease } from './colors';
import type { HistoryState } from './build';
import { linesOf, type Frame } from './frame';
import type { ChartPatch, HistoryLesson, QuotePatch, Tone } from './types';

const MUTED = '#475569';
const GRID = '#E2E8F0';
const HIDDEN = '#CBD5E1';

/** 545000 → « 545 000 ». */
const num = (v: number, d = 1) => (v >= 10000 ? Math.round(v).toLocaleString('fr-FR') : fmt(v, d));

interface Area { w: number; h: number; top: number }
/** Place du panneau : sous la date et le titre, jamais étiré. */
const areaOf = (f: Frame, maxH = 320, maxW = 480): Area => {
  const free = f.vh - 38;
  const h = Math.min(free, maxH);
  return { w: Math.min(f.vw - 6, maxW), h, top: -f.vh / 2 + 36 + (free - h) / 2 };
};

const Card: React.FC<{ a: Area }> = ({ a }) => (
  <rect x={-a.w / 2} y={a.top} width={a.w} height={a.h} rx={14} fill="#FFFFFF" stroke="#BFD3EE" strokeWidth={1.2} />
);

const Txt: React.FC<{ x: number; y: number; t: string; fs: number; c?: string; w?: number; anchor?: 'start' | 'middle' | 'end'; hide?: boolean }> = ({ x, y, t, fs, c = INK, w = 800, anchor = 'middle', hide }) => {
  if (hide) {
    const len = Math.min(textW(t, fs), 90);
    return <rect x={anchor === 'middle' ? x - len / 2 : anchor === 'end' ? x - len : x} y={y - fs * 0.75} width={len} height={fs * 0.72} rx={3} fill={HIDDEN} />;
  }
  return <text x={x} y={y} fontSize={fs} fontWeight={w} fill={c} textAnchor={anchor}>{t}</text>;
};
/** Plusieurs lignes, centrées en hauteur sur y. */
const Lines: React.FC<{ x: number; y: number; t: string; width: number; fs: number; c?: string; w?: number; anchor?: 'start' | 'middle'; hide?: boolean }> = ({ x, y, t, width, fs, hide, ...rest }) => {
  const l = linesOf(t, width, fs);
  const lh = fs * 1.22;
  return <>{l.map((s, i) => <Txt key={i} x={x} y={y + fs * 0.36 + (i - (l.length - 1) / 2) * lh} t={s} fs={fs} hide={hide} {...rest} />)}</>;
};

/* ------------------------------------------------------------------ Graphiques */

const Bars: React.FC<{ c: Extract<ChartPatch, { kind: 'barres' }>; a: Area; y0: number; h: number; e: number; hide?: boolean }> = ({ c, a, y0, h, e, hide }) => {
  const n = c.data.length;
  const max = c.max ?? Math.max(...c.data.map((d) => d[1]));
  const labW = Math.min(a.w * 0.36, Math.max(...c.data.map((d) => textW(d[0], 11.5))) + 4);
  const unit = c.unit ? ` ${c.unit}` : '';
  const valW = Math.max(...c.data.map((d) => textW(num(d[1], c.decimals) + unit, 12))) + 8;
  const x0 = -a.w / 2 + 14 + labW + 8;
  const len = a.w / 2 - 12 - valW - x0;
  const row = Math.min(54, h / n);
  const top = y0 + (h - row * n) / 2;
  return (
    <g>
      <path d={`M${x0} ${top}V${top + row * n}`} stroke={GRID} strokeWidth={1.4} />
      {c.data.map(([label, v, tone], i) => {
        const p = ease(ramp(e, 0.4 + i * 0.25, 1.5 + i * 0.25));
        const y = top + row * (i + 0.5);
        const bh = Math.min(26, row - 8);
        const w = Math.max(3, (len * v) / max) * p;
        return (
          <g key={label}>
            <Lines x={x0 - 8 - labW / 2} y={y} t={label} width={labW} fs={11.5} hide={hide} />
            <path d={`M${x0} ${y - bh / 2}h${Math.max(0, w - 4)}q4 0 4 4v${bh - 8}q0 4 -4 4h${-Math.max(0, w - 4)}z`} fill={TONE[tone ?? 'bleu'].c} />
            <g opacity={ramp(p, 0.7, 1)}><Txt x={x0 + w + 6} y={y + 4.4} t={num(v, c.decimals) + unit} fs={12} w={900} anchor="start" hide={hide} /></g>
          </g>
        );
      })}
    </g>
  );
};

const Curve: React.FC<{ c: Extract<ChartPatch, { kind: 'courbe' }>; a: Area; y0: number; h: number; e: number; hide?: boolean }> = ({ c, a, y0, h, e, hide }) => {
  const max = (c.max ?? Math.max(...c.data.map((d) => d[1]))) * 1.08;
  const X0 = -a.w / 2 + 26, X1 = a.w / 2 - 30, Y1 = y0 + h - 20, Y0 = y0 + 14;
  const years = c.data.map((d) => Number(d[0]));
  const timed = years.every((y) => Number.isFinite(y));
  const px = (i: number) => (timed ? X0 + ((X1 - X0) * (years[i] - years[0])) / (years[years.length - 1] - years[0] || 1) : X0 + ((X1 - X0) * i) / (c.data.length - 1));
  const pts = c.data.map((d, i): [number, number] => [px(i), Y1 - ((Y1 - Y0) * d[1]) / max]);
  const t = ramp(e, 0.5, 2.8) * (pts.length - 1);
  const k = Math.min(pts.length - 2, Math.floor(t));
  const tip: [number, number] = [pts[k][0] + (pts[k + 1][0] - pts[k][0]) * (t - k), pts[k][1] + (pts[k + 1][1] - pts[k][1]) * (t - k)];
  const path = [...pts.slice(0, k + 1), tip];
  const color = TONE[c.tone ?? 'bleu'].c;
  const hi = pts.reduce((m, p, i) => (p[1] < pts[m][1] ? i : m), 0);
  const lo = pts.reduce((m, p, i) => (p[1] > pts[m][1] ? i : m), 0);
  const few = pts.length <= 6;
  return (
    <g>
      {[0, 1 / 3, 2 / 3, 1].map((g) => <path key={g} d={`M${X0} ${Y1 - (Y1 - Y0) * g}H${X1}`} stroke={GRID} strokeWidth={1} />)}
      <path d={`M${path.map((p) => p.join(' ')).join('L')}L${tip[0]} ${Y1}L${X0} ${Y1}Z`} fill={color} opacity={0.12} />
      <path d={`M${path.map((p) => p.join(' ')).join('L')}`} stroke={color} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {pts.map(([x, y], i) => {
        const on = t >= i - 0.02;
        const lab = few || i === 0 || i === pts.length - 1 || i === hi || i === lo;
        return (
          <g key={c.data[i][0]}>
            {on && <circle cx={x} cy={y} r={4.4} fill={color} stroke="#FFFFFF" strokeWidth={2} />}
            {on && lab && <Txt x={Math.max(X0 + 6, Math.min(X1 - 2, x))} y={y - 9} t={num(c.data[i][1], c.decimals) + (c.unit ? ` ${c.unit}` : '')} fs={11.5} w={900} hide={hide} />}
            {(pts.length <= 7 || i % 2 === 0 || i === pts.length - 1) && <Txt x={Math.max(-a.w / 2 + 8 + textW(c.data[i][0], 11) / 2, Math.min(a.w / 2 - 8 - textW(c.data[i][0], 11) / 2, x))} y={Y1 + 14} t={c.data[i][0]} fs={11} c={MUTED} />}
          </g>
        );
      })}
    </g>
  );
};

const Pie: React.FC<{ c: Extract<ChartPatch, { kind: 'parts' }>; a: Area; y0: number; h: number; e: number; hide?: boolean }> = ({ c, a, y0, h, e, hide }) => {
  const total = c.data.reduce((s, d) => s + d[1], 0);
  const order: Tone[] = ['bleu', 'orange', 'violet', 'vert', 'gris', 'rose'];
  const r = Math.min(h / 2 - 6, a.w * 0.23, 78);
  const cx = -a.w / 2 + 20 + r, cy = y0 + h / 2;
  const sweep = ease(ramp(e, 0.4, 2)) * Math.PI * 2;
  const ends = c.data.reduce<number[]>((s, d) => [...s, (s[s.length - 1] ?? 0) + (d[1] / total) * Math.PI * 2], []);
  const lx = cx + r + 18;
  const rowH = Math.min(36, (h - 6) / c.data.length);
  return (
    <g>
      {c.data.map(([label, v, tone], i) => {
        const color = TONE[tone ?? order[i % order.length]].c;
        const a0 = Math.min(sweep, i ? ends[i - 1] : 0), a1 = Math.min(sweep, ends[i]);
        const p = (t: number, q: number) => `${(cx + q * Math.sin(t)).toFixed(2)} ${(cy - q * Math.cos(t)).toFixed(2)}`;
        const mid = (a0 + a1) / 2;
        const y = cy + (i - (c.data.length - 1) / 2) * rowH;
        const o = ramp(e, 0.6 + i * 0.3, 1 + i * 0.3);
        return (
          <g key={label}>
            {a1 - a0 > 0.001 && <path d={a1 - a0 > 6.28 ? `M${cx} ${cy - r}A${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r}Z` : `M${p(mid, 0)}L${p(a0, r)}A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p(a1, r)}Z`} fill={color} stroke="#FFFFFF" strokeWidth={2} />}
            <g opacity={o}>
              <rect x={lx} y={y - 7} width={14} height={14} rx={4} fill={color} />
              <Lines x={lx + 21} y={y} t={hide ? label : `${label} : ${fmt((v / total) * 100, c.decimals ?? 0)} %`} width={a.w / 2 - lx - 30} fs={12} anchor="start" hide={hide} />
            </g>
          </g>
        );
      })}
    </g>
  );
};

const Ages: React.FC<{ c: Extract<ChartPatch, { kind: 'pyramide' }>; a: Area; y0: number; h: number; e: number; hide?: boolean }> = ({ c, a, y0, h, e, hide }) => {
  const max = Math.max(...c.data.flatMap((d) => [d[1], d[2]]));
  const row = Math.min(24, (h - 20) / c.data.length);
  const side = a.w / 2 - 58;
  const top = y0 + 18 + (h - 20 - row * c.data.length) / 2;
  return (
    <g>
      <Txt x={-30 - side / 2} y={top - 6} t="Hommes" fs={12} w={900} c={TONE.bleu.c} />
      <Txt x={30 + side / 2} y={top - 6} t="Femmes" fs={12} w={900} c={TONE.rose.c} />
      {c.data.map(([label, m, w], i) => {
        const y = top + row * (c.data.length - 1 - i);
        const p = ease(ramp(e, 0.3 + i * 0.16, 1.1 + i * 0.16));
        return (
          <g key={label} opacity={c.hi && (i < c.hi[0] || i > c.hi[1]) ? 0.28 : 1}>
            <rect x={-28 - (side * m * p) / max} y={y + 1} width={(side * m * p) / max} height={row - 2} rx={2.5} fill={TONE.bleu.c} />
            <rect x={28} y={y + 1} width={(side * w * p) / max} height={row - 2} rx={2.5} fill={TONE.rose.c} />
            <Txt x={0} y={y + row / 2 + 3.8} t={label} fs={10.5} c={MUTED} hide={hide} />
          </g>
        );
      })}
    </g>
  );
};

const ChartView: React.FC<{ c: ChartPatch; frame: Frame; e: number; hide?: boolean }> = ({ c, frame, e, hide }) => {
  const a = areaOf(frame, 290);
  const title = linesOf(c.title, a.w - 28, 13);
  const note = c.note ? linesOf(c.note, a.w - 28, 10.5) : [];
  const y0 = a.top + 14 + title.length * 16;
  const h = a.top + a.h - 8 - note.length * 13 - y0;
  const box = { a, y0, h, e, hide };
  return (
    <g>
      <Card a={a} />
      {title.map((l, i) => <Txt key={l} x={0} y={a.top + 20 + i * 16} t={l} fs={13} w={900} />)}
      {c.kind === 'barres' ? <Bars c={c} {...box} /> : c.kind === 'courbe' ? <Curve c={c} {...box} /> : c.kind === 'parts' ? <Pie c={c} {...box} /> : <Ages c={c} {...box} />}
      {!hide && note.map((l, i) => <Txt key={l} x={0} y={a.top + a.h - 8 - (note.length - 1 - i) * 13} t={l} fs={10.5} w={700} c={MUTED} />)}
    </g>
  );
};

/* ------------------------------------------------------------------ Cases reliées */

const BoxesView: React.FC<{ b: NonNullable<HistoryState['boxes']>; frame: Frame; e: number; hide?: boolean }> = ({ b, frame, e, hide }) => {
  const rows = b.rows || [];
  const all = rows.flat();
  const on = b.on ?? all.length;
  const a = areaOf(frame, 330, 500);
  const y0 = a.top + (b.title ? 24 : 2);
  const gap = b.links?.length ? 24 : 12;
  const widest = Math.max(...rows.map((r) => r.length));
  const room = a.h - (y0 - a.top) - gap * (rows.length - 1);
  const rowH = Math.min(78, room / rows.length);
  const top = y0 + (room - rowH * rows.length) / 2;
  const fs = widest >= 4 ? 11 : 12.5;
  const sub = widest >= 4 ? 10 : 11;
  let n = 0;
  const cells = rows.flatMap((r, ri) => {
    const gx = b.links?.some(([f, t]) => { const s = rows.slice(0, ri).flat().length; return f >= s && f < s + r.length && t >= s && t < s + r.length; }) ? 26 : 10;
    const w = Math.min(r.length === 1 ? 300 : 210, (a.w - gx * (r.length - 1)) / r.length);
    const x0 = -(w * r.length + gx * (r.length - 1)) / 2;
    return r.map(([t, s, tone], i) => ({ i: n++, t, s, tone: tone ?? 'bleu', x: x0 + i * (w + gx), y: top + ri * (rowH + gap), w }));
  });
  const seen = (i: number) => (i >= on ? 0 : i < b.shownBefore ? 1 : ease(ramp(e, 0.2 + (i - b.shownBefore) * 0.45, 0.65 + (i - b.shownBefore) * 0.45)));
  return (
    <g>
      {b.title && <Lines x={0} y={a.top + 11} t={b.title} width={a.w} fs={13.5} w={900} />}
      {b.links?.map(([f, t, label]) => {
        const p = cells[f], q = cells[t];
        const o = Math.min(seen(f), seen(t));
        if (!p || !q || o <= 0) return null;
        const flat = p.y === q.y;
        const down = q.y > p.y;
        const [x1, y1, x2, y2] = flat ? (q.x > p.x ? [p.x + p.w + 2, p.y + rowH / 2, q.x - 3, q.y + rowH / 2] : [p.x - 2, p.y + rowH / 2, q.x + q.w + 3, q.y + rowH / 2]) : [p.x + p.w / 2, down ? p.y + rowH + 2 : p.y - 2, q.x + q.w / 2, down ? q.y - 3 : q.y + rowH + 3];
        const d = Math.hypot(x2 - x1, y2 - y1) || 1;
        const ux = (x2 - x1) / d, uy = (y2 - y1) / d;
        return (
          <g key={`${f}-${t}`} opacity={o}>
            <path d={`M${x1} ${y1}L${x2 - ux * 7} ${y2 - uy * 7}`} stroke={MUTED} strokeWidth={2.6} strokeLinecap="round" />
            <path d={`M${x2} ${y2}L${x2 - ux * 9 - uy * 5.5} ${y2 - uy * 9 + ux * 5.5}L${x2 - ux * 9 + uy * 5.5} ${y2 - uy * 9 - ux * 5.5}Z`} fill={MUTED} />
            {label && !hide && <Txt x={(x1 + x2) / 2 + (flat ? 0 : 8)} y={flat ? y1 - 7 : (y1 + y2) / 2 + 4} t={label} fs={10.5} c={MUTED} anchor={flat ? 'middle' : 'start'} />}
          </g>
        );
      })}
      {cells.map((c) => {
        const o = seen(c.i);
        if (o <= 0) return null;
        const color = TONE[c.tone].c;
        const hot = b.hi === c.i;
        const hasSub = Boolean(c.s);
        const head = linesOf(c.t, c.w - 14, fs).length;
        const tail = c.s ? linesOf(c.s, c.w - 14, sub).length : 0;
        const total = head * fs * 1.22 + tail * sub * 1.22 + (hasSub ? 3 : 0);
        const yh = c.y + rowH / 2 - total / 2 + (head * fs * 1.22) / 2;
        return (
          <g key={c.i} opacity={b.hi !== undefined && !hot ? o * 0.55 : o} transform={`translate(0 ${(1 - o) * 10})`}>
            <rect x={c.x} y={c.y} width={c.w} height={rowH} rx={11} fill="#FFFFFF" stroke={color} strokeWidth={hot ? 3.4 : 2} />
            <rect x={c.x + 1} y={c.y + 9} width={4} height={rowH - 18} rx={2} fill={color} />
            <Lines x={c.x + c.w / 2} y={yh} t={c.t} width={c.w - 14} fs={fs} w={900} hide={hide} />
            {c.s && <Lines x={c.x + c.w / 2} y={yh + (head * fs * 1.22) / 2 + 3 + (tail * sub * 1.22) / 2} t={c.s} width={c.w - 14} fs={sub} w={700} c={MUTED} hide={hide} />}
          </g>
        );
      })}
    </g>
  );
};

/* ------------------------------------------------------------------ Face à face */

const VersusView: React.FC<{ v: NonNullable<HistoryState['versus']>; frame: Frame; e: number; hide?: boolean }> = ({ v, frame, e, hide }) => {
  const a = areaOf(frame, 320, 500);
  const w = (a.w - 10) / 2;
  const most = Math.max(v.a?.rows.length || 0, v.b?.rows.length || 0);
  const on = v.on ?? most;
  const rowH = Math.min(52, (a.h - 40) / most);
  return (
    <g>
      {[v.a, v.b].map((s, k) => {
        if (!s) return null;
        const x = k ? 5 : -5 - w;
        return (
          <g key={s.title}>
            <rect x={x} y={a.top} width={w} height={40 + rowH * most} rx={14} fill="#FFFFFF" stroke={TONE[s.tone].c} strokeWidth={2} />
            <path d={`M${x} ${a.top + 32}V${a.top + 14}Q${x} ${a.top} ${x + 14} ${a.top}H${x + w - 14}Q${x + w} ${a.top} ${x + w} ${a.top + 14}V${a.top + 32}Z`} fill={TONE[s.tone].c} />
            <Lines x={x + w / 2} y={a.top + 16} t={s.title} width={w - 10} fs={13} w={900} c="#FFFFFF" />
            {s.rows.map((r, i) => {
              const o = i >= on ? 0 : i < v.shownBefore ? 1 : ease(ramp(e, 0.3 + (i - v.shownBefore) * 0.7 + k * 0.35, 0.8 + (i - v.shownBefore) * 0.7 + k * 0.35));
              if (!o) return null;
              const y = a.top + 37 + rowH * (i + 0.5);
              return <g key={r} opacity={o}>{i > 0 && <path d={`M${x + 12} ${y - rowH / 2}H${x + w - 12}`} stroke={GRID} strokeWidth={1.2} />}<Lines x={x + w / 2} y={y} t={r} width={w - 18} fs={12} hide={hide} /></g>;
            })}
          </g>
        );
      })}
    </g>
  );
};

/* ------------------------------------------------------------------ Citation, frise, fiche */

const QuoteView: React.FC<{ q: QuotePatch; frame: Frame; e: number; hide?: boolean }> = ({ q, frame, e, hide }) => {
  const paper = q.kind === 'journal';
  const w = Math.min(frame.vw - 20, 380);
  const fs = paper ? 20 : q.text.length < 40 ? 25 : 16;
  const l = linesOf(q.text, w - 44, fs);
  const h = l.length * fs * 1.32 + (paper ? 84 : 58) + (q.who ? 20 : 0);
  const top = 14 - h / 2;
  const o = ease(ramp(e, 0.1, 0.7));
  return (
    <g opacity={o} transform={`rotate(${paper ? -2 + (1 - o) * 14 : 0}) scale(${0.8 + o * 0.2})`}>
      <rect x={-w / 2 + 3} y={top + 4} width={w} height={h} rx={paper ? 3 : 14} fill="#0F172A" opacity={0.18} />
      <rect x={-w / 2} y={top} width={w} height={h} rx={paper ? 3 : 14} fill={paper ? '#FBF9F1' : '#FFFDF5'} stroke={paper ? '#A8A29E' : '#E5C98F'} strokeWidth={1.6} />
      {paper ? <><Txt x={0} y={top + 24} t="LE JOURNAL" fs={15} w={900} /><path d={`M${-w / 2 + 16} ${top + 33}H${w / 2 - 16}M${-w / 2 + 16} ${top + 37}H${w / 2 - 16}`} stroke={INK} strokeWidth={1.2} /></> : <text x={-w / 2 + 16} y={top + 38} fontSize={44} fontWeight={900} fill="#D9A441">“</text>}
      {l.map((t, i) => <Txt key={t} x={0} y={top + (paper ? 62 : 44) + i * fs * 1.32} t={t} fs={fs} w={paper ? 900 : 700} hide={hide} />)}
      {q.who && <Txt x={w / 2 - 18} y={top + h - 14} t={`— ${q.who}`} fs={12.5} c={MUTED} anchor="end" hide={hide} />}
    </g>
  );
};

const YearsView: React.FC<{ y: NonNullable<HistoryState['years']>; frame: Frame; e: number; hide?: boolean }> = ({ y, frame, e, hide }) => {
  const marks = y.marks || [];
  const on = y.on ?? marks.length;
  const a = areaOf(frame, (y.title ? 36 : 14) + marks.length * 48, 420);
  const y0 = a.top + (y.title ? 28 : 6);
  const row = Math.min(48, (a.h - (y0 - a.top) - 6) / marks.length);
  const yearW = Math.max(...marks.map((m) => textW(String(m[0]), 14))) + 8;
  const X = -a.w / 2 + 16 + yearW + 10;
  const lit = Math.min(on, marks.length) - 1;
  const grow = lit <= y.shownBefore - 1 ? lit : Math.max(0, y.shownBefore - 1) + (lit - Math.max(0, y.shownBefore - 1)) * ease(ramp(e, 0.2, 0.4 + (on - y.shownBefore) * 0.6));
  return (
    <g>
      <Card a={a} />
      {y.title && <Lines x={0} y={a.top + 17} t={y.title} width={a.w - 24} fs={13.5} w={900} />}
      <path d={`M${X} ${y0 + row / 2}V${y0 + row * (marks.length - 0.5)}`} stroke={GRID} strokeWidth={5} strokeLinecap="round" />
      {lit >= 0 && <path d={`M${X} ${y0 + row / 2}V${y0 + row * (grow + 0.5)}`} stroke={TONE.bleu.c} strokeWidth={5} strokeLinecap="round" />}
      {marks.map(([year, label, tone], i) => {
        const o = i >= on ? 0 : i < y.shownBefore ? 1 : ease(ramp(e, 0.3 + (i - y.shownBefore) * 0.6, 0.7 + (i - y.shownBefore) * 0.6));
        const cy = y0 + row * (i + 0.5);
        const color = TONE[tone ?? 'bleu'].c;
        return (
          <g key={`${year}${label}`}>
            <circle cx={X} cy={cy} r={o ? 8 : 5} fill={o ? color : HIDDEN} stroke="#FFFFFF" strokeWidth={2.4} />
            {o > 0 && <g opacity={o}><Txt x={X - 16} y={cy + 5} t={String(year)} fs={14} w={900} c={color} anchor="end" hide={hide} /><Lines x={X + 17} y={cy} t={label} width={a.w / 2 - X - 28} fs={12} anchor="start" hide={hide} /></g>}
          </g>
        );
      })}
    </g>
  );
};

const KeepView: React.FC<{ rows: HistoryLesson['keep']; frame: Frame; e: number; hide?: boolean }> = ({ rows, frame, e, hide }) => {
  const a = areaOf({ ...frame, vh: frame.vh + 26 }, 90 + rows.length * 62, 460);
  const row = (a.h - 38) / rows.length;
  const fs = row < 32 ? 11 : 12;
  return (
    <g transform="translate(0 -14)">
      <Card a={a} />
      <Txt x={0} y={a.top + 23} t="À retenir" fs={16} w={900} />
      {rows.map(([key, text, tone], i) => {
        const o = ease(ramp(e, 0.2 + i * 0.4, 0.7 + i * 0.4));
        const y = a.top + 34 + row * i;
        const kw = Math.min(a.w * 0.34, Math.max(...rows.map((r) => textW(r[0], fs))) + 14);
        return (
          <g key={key} opacity={o}>
            <rect x={-a.w / 2 + 9} y={y + 2} width={a.w - 18} height={row - 4} rx={9} fill={i % 2 ? '#F8FAFC' : '#EFF6FF'} />
            <rect x={-a.w / 2 + 9} y={y + 2} width={5} height={row - 4} rx={2.5} fill={TONE[tone].c} />
            <Lines x={-a.w / 2 + 22} y={y + row / 2} t={key} width={kw} fs={fs} w={900} c={TONE[tone].c} anchor="start" hide={hide} />
            <Lines x={-a.w / 2 + 30 + kw} y={y + row / 2} t={text} width={a.w - kw - 52} fs={fs} w={700} anchor="start" hide={hide} />
          </g>
        );
      })}
    </g>
  );
};

/** Le panneau de la phrase en cours. */
export const PanelView: React.FC<{ s: HistoryState; frame: Frame; e: number }> = React.memo(({ s, frame, e }) => {
  const p = { frame, e, hide: s.masked };
  if (s.view === 'chart' && s.chart) return <ChartView c={s.chart} {...p} />;
  if (s.view === 'boxes' && s.boxes) return <BoxesView b={s.boxes} {...p} />;
  if (s.view === 'versus' && s.versus) return <VersusView v={s.versus} {...p} />;
  if (s.view === 'quote' && s.quote) return <QuoteView q={s.quote} {...p} />;
  if (s.view === 'years' && s.years) return <YearsView y={s.years} {...p} />;
  if (s.view === 'keep' && s.keep) return <KeepView rows={s.keep} {...p} />;
  return null;
});
PanelView.displayName = 'PanelView';
