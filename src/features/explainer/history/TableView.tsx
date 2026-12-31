/** Tableaux animés (leçons du supérieur) : les lignes (ou les colonnes) arrivent l'une après l'autre, des cases se colorent. */
import React from 'react';
import { ramp } from '../parts/kitBase';
import { textW } from '../stages/measure';
import type { TableState } from './build';
import { INK, TONE, ease } from './colors';
import { linesOf, type Frame } from './frame';
import type { TableSpec } from './types';

const FS = 11.5;
const OP = 26;
const NOTE = 13;
/** Un emploi du temps (colonnes égales) a des lignes plus hautes et des cases plus serrées. */
const rowH = (t: TableSpec) => (t.even ? 27 : 22);

const shape = (t: TableSpec) => {
  const cols = t.head.map((h, c) => Math.max(t.even ? 24 : 34, ...[h, ...t.rows.map((r) => r[c] ?? '')].map((x) => textW(x, FS) + (t.even ? 9 : 14))));
  const even = t.even ? Math.max(...cols.slice(1)) : 0;
  const widths = even ? cols.map((w, i) => (i ? even : w)) : cols;
  return { widths, w: Math.max(widths.reduce((a, b) => a + b, 0), t.title ? textW(t.title, 12) + 16 : 0), h: (t.title ? 20 : 0) + rowH(t) * (t.rows.length + 1) };
};

const Table: React.FC<{ t: TableSpec; before: number; e: number; hide?: boolean }> = ({ t, before, e, hide }) => {
  const { widths, w, h } = shape(t);
  const y0 = t.title ? 20 : 0;
  const ROW = rowH(t);
  const color = TONE[t.tone ?? 'bleu'].c;
  const lefts = widths.map((_, i) => widths.slice(0, i).reduce((a, b) => a + b, 0) + (w - widths.reduce((a, b) => a + b, 0)) / 2);
  // Déjà vu : le tableau est là ; sinon il se remplit ligne par ligne, ou colonne par colonne
  const seen = (r: number, c: number) => {
    if (t.by === 'col') return before > 0 ? 1 : c === 0 ? 1 : ease(ramp(e, 0.3 + (c - 1) * 0.42, 0.6 + (c - 1) * 0.42));
    return r < before ? 1 : ease(ramp(e, 0.3 + (r - before) * 0.38, 0.65 + (r - before) * 0.38));
  };
  return (
    <g>
      {t.title && <text x={w / 2} y={12} fontSize={12} fontWeight={900} fill={color} textAnchor="middle">{t.title}</text>}
      <rect x={0} y={y0} width={w} height={h - y0} rx={9} fill="#FFFFFF" stroke={color} strokeWidth={1.8} />
      <path d={`M0 ${y0 + ROW}V${y0 + 9}Q0 ${y0} 9 ${y0}H${w - 9}Q${w} ${y0} ${w} ${y0 + 9}V${y0 + ROW}Z`} fill={color} />
      {t.head.map((x, c) => <text key={c} x={lefts[c] + widths[c] / 2} y={y0 + ROW / 2 + 4.2} fontSize={FS} fontWeight={900} fill="#FFFFFF" textAnchor="middle">{x}</text>)}
      {t.rows.map((r, i) => {
        const y = y0 + ROW * (i + 1);
        const line = t.mark?.[`${i}`];
        return (
          <g key={i}>
            {i > 0 && <path d={`M5 ${y}H${w - 5}`} stroke="#E2E8F0" strokeWidth={1} />}
            {line && line !== 'gris' && <rect x={2.5} y={y + 2} width={w - 5} height={ROW - 4} rx={5} fill={TONE[line].land} opacity={0.75 * (hide ? 0 : seen(i, 1))} />}
            {r.map((x, c) => {
              const tone = t.mark?.[`${i},${c}`];
              const o = seen(i, c) * (line === 'gris' ? 0.32 : 1);
              if (!x || o <= 0) return null;
              const len = Math.min(textW(x, FS), widths[c] - 12);
              return (
                <g key={c} opacity={o}>
                  {tone && !hide && <rect x={lefts[c] + 1.5} y={y + 2} width={widths[c] - 3} height={ROW - 4} rx={5} fill={TONE[tone].c} />}
                  {hide ? <rect x={lefts[c] + (widths[c] - len) / 2} y={y + ROW / 2 - 4} width={len} height={8} rx={3} fill="#CBD5E1" /> : <text x={lefts[c] + widths[c] / 2} y={y + ROW / 2 + 4.2} fontSize={FS} fontWeight={tone || c === 0 ? 900 : 700} fill={tone ? '#FFFFFF' : INK} textAnchor="middle">{x}</text>}
                </g>
              );
            })}
            {line === 'gris' && !hide && <path d={`M6 ${y + ROW / 2}H${w - 6}`} stroke="#DC2626" strokeWidth={1.6} opacity={0.6 * seen(i, 1)} />}
          </g>
        );
      })}
    </g>
  );
};

export const TableView: React.FC<{ s: TableState; frame: Frame; e: number; hide?: boolean }> = React.memo(({ s, frame, e, hide }) => {
  const rows = s.tables.map((row) => {
    const shapes = row.map(shape);
    return { row, shapes, w: shapes.reduce((a, x) => a + x.w, 0) + OP * (row.length - 1), h: Math.max(...shapes.map((x) => x.h)) };
  });
  const top = -frame.vh / 2 + 36;
  const free = frame.vh - 42;
  // Image large et peu haute : tout sur une ligne, si cela tient
  const across = frame.vw > frame.vh * 1.7 && rows.length > 1;
  // La note est une fiche posée juste sous les tableaux
  const noteLines = s.note ? linesOf(s.note, Math.min(frame.vw - 40, 430), NOTE) : [];
  const noteW = Math.max(0, ...noteLines.map((l) => textW(l, NOTE))) + 26;
  const noteH = noteLines.length ? noteLines.length * 18 + 24 : 0;
  const W = across ? rows.reduce((a, r) => a + r.w, 0) + 34 * (rows.length - 1) : Math.max(...rows.map((r) => r.w));
  const H = across ? Math.max(...rows.map((r) => r.h)) : rows.reduce((a, r) => a + r.h, 0) + 30 * (rows.length - 1);
  const k = Math.min(1.5, (frame.vw - 10) / W, (free - noteH) / H);
  const y0 = top + (free - noteH - H * k) / 2;
  const at = rows.map((_, i) => (across ? { x: -W / 2 + rows.slice(0, i).reduce((a, r) => a + r.w + 34, 0), y: 0 } : { x: -rows[i].w / 2, y: rows.slice(0, i).reduce((a, r) => a + r.h + 30, 0) }));
  return (
    <g>
      <g transform={`translate(0 ${y0.toFixed(1)}) scale(${k.toFixed(3)})`}>
        {rows.map((r, i) => (
          <g key={r.row.map((t) => t.id).join()} transform={`translate(${at[i].x} ${across ? (H - r.h) / 2 : at[i].y})`}>
            {i > 0 && (across ? <path d={`M-28 ${r.h / 2}H-10M-15 ${r.h / 2 - 5.5}L-8 ${r.h / 2}L-15 ${r.h / 2 + 5.5}`} stroke="#475569" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : <path d={`M${r.w / 2} -25V-9M${r.w / 2 - 5.5} -13L${r.w / 2} -6L${r.w / 2 + 5.5} -13`} stroke="#475569" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
            {r.row.map((t, j) => {
              const x = r.shapes.slice(0, j).reduce((a, b) => a + b.w + OP, 0);
              return (
                <g key={t.id} transform={`translate(${x} ${(r.h - r.shapes[j].h) / 2})`}>
                  {j > 0 && s.op && <text x={-OP / 2} y={r.shapes[j].h / 2 + 12} fontSize={19} fontWeight={900} fill="#475569" textAnchor="middle">{s.op}</text>}
                  <Table t={t} before={s.before[t.id] ?? 0} e={e} hide={hide} />
                </g>
              );
            })}
          </g>
        ))}
      </g>
      {!hide && noteLines.length > 0 && (
        <g transform={`translate(0 ${(y0 + H * k + 12).toFixed(1)})`} opacity={ramp(e, 0.8, 1.2)}>
          <rect x={-noteW / 2} width={noteW} height={noteH - 12} rx={11} fill="#FFFFFF" stroke="#7C3AED" strokeWidth={1.8} />
          {noteLines.map((l, i) => <text key={l} y={19 + i * 18} fontSize={NOTE} fontWeight={900} fill="#7C3AED" textAnchor="middle">{l}</text>)}
        </g>
      )}
    </g>
  );
});
TableView.displayName = 'TableView';
