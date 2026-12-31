/**
 * Schéma animé (leçons du supérieur) : des acteurs reliés par des flèches où circulent pages, argent, courant… et les
 * calculs qui s'écrivent à côté. Les places sont en pourcentage : le même schéma remplit un téléphone debout ou couché.
 */
import React from 'react';
import { ramp } from '../parts/kitBase';
import { textW } from '../stages/measure';
import type { FlowState } from './build';
import { INK, TONE, ease, mix } from './colors';
import { linesOf, type Frame } from './frame';
import { Icon } from './icons';

const MUTED = '#475569';
const HIDDEN = '#CBD5E1';
const LABEL = 12;
const SUB = 10.5;
const CALC = 14;

/** Zone du schéma et de la fiche de calcul (dessous, ou à droite quand l'image est large). */
function layout(s: FlowState, f: Frame) {
  const top = -f.vh / 2 + 36;
  const free = f.vh - 40;
  const wide = f.vw > f.vh * 1.7;
  const calcW = s.calc.length ? Math.max(...s.calc.map((l) => textW(l, CALC))) + 34 : 0;
  const lineH = 23;
  const side = wide && calcW > 0;
  const boxW = Math.min(calcW, side ? f.vw * 0.42 : f.vw - 8);
  const rows = s.calc.flatMap((l, i) => linesOf(l, boxW - 24, CALC).map((t) => ({ t, i })));
  const boxH = rows.length * lineH + 14;
  const gap = s.calc.length ? 8 : 0;
  const w = Math.min(side ? f.vw - boxW - 16 : f.vw - 8, 560);
  const h = Math.min(side ? free : free - (s.calc.length ? boxH + gap : 0), 390);
  const all = side ? w + boxW + 8 : w;
  const tall = side ? h : h + (s.calc.length ? boxH + gap : 0);
  const x0 = -all / 2;
  const y0 = top + (free - tall) / 2;
  return { x0, y0, w, h, lineH, rows, box: s.calc.length ? { x: side ? x0 + w + 8 : -boxW / 2, y: side ? top + (free - boxH) / 2 : y0 + h + gap, w: boxW, h: boxH } : null };
}

interface PickProps { hits: string[]; onHit: (label: string, ok: boolean) => void }

export const FlowView: React.FC<{ s: FlowState; frame: Frame; e: number; now: number; hide?: boolean } & PickProps> = ({ s, frame, e, now, hide, hits, onHit }) => {
  const L = layout(s, frame);
  // Petite image : les ronds rapetissent un peu, les mots gardent leur taille. Peu d'acteurs et de la place : ils grandissent.
  const rows = [...new Set(s.nodes.map((n) => Math.round(n.y / 15)))];
  const widest = Math.max(0, ...rows.map((r) => s.nodes.filter((n) => Math.round(n.y / 15) === r).length));
  const roomy = L.h / (rows.length || 1) > 92 ? (widest <= 2 ? 1.28 : widest === 3 ? 1.12 : 1) : 1;
  const size = Math.max(0.82, Math.min(1.2, L.h / 235)) * roomy;
  const R = 23 * size;
  const labels = new Map(s.nodes.map((n) => {
    const near = s.nodes.filter((o) => o.id !== n.id && Math.abs(o.y - n.y) * L.h < 4200).map((o) => (Math.abs(o.x - n.x) / 100) * (L.w - 76));
    const width = Math.max(58, Math.min(136, ...near.map((d) => d - 8)));
    return [n.id, { head: n.label ? linesOf(n.label, width, LABEL) : [], tail: n.sub ? linesOf(n.sub, width, SUB) : [] }];
  }));
  const beside = new Map(s.nodes.map((n) => {
    const tight = frame.vw > frame.vh * 1.7 && !L.box && (n.x <= 10 || n.x >= 90) && s.nodes.some((o) => o.id !== n.id && Math.abs(o.x - n.x) < 10 && (Math.abs(o.y - n.y) / 100) * (L.h - 70) < R * 2 + 34 && s.nodes.filter((z) => Math.abs(z.x - n.x) < 10).length > 2);
    return [n.id, n.side ?? (tight ? (n.x <= 10 ? 'gauche' as const : 'droite' as const) : undefined)];
  }));
  const tall = (id: string) => { const l = labels.get(id)!; return l.head.length + l.tail.length ? l.head.length * 14 + l.tail.length * 12.4 + 5 : 0; };
  // Rond du haut avec une flèche vers le bas : son nom passe au-dessus, la flèche ne le traverse pas
  const above = new Set(s.nodes.filter((n) => !beside.get(n.id) && n.y <= 40 && s.links.some(({ v }) => { const o = v.from === n.id ? v.to : v.to === n.id ? v.from : null; return o && s.nodes.find((x) => x.id === o)!.y > n.y + 25; })).map((n) => n.id));
  const under = Math.max(0, ...s.nodes.filter((n) => n.y > 60 && !beside.get(n.id)).map((n) => tall(n.id)));
  const over = Math.max(0, ...s.nodes.filter((n) => n.y < 40).map((n) => R * (n.k ?? 1) + (above.has(n.id) ? tall(n.id) + 3 : n.val ? 13 : 0))) + (s.zones.length ? 18 : 0);
  const below = Math.max(0, ...s.nodes.filter((n) => n.y > 60).map((n) => R * (n.k ?? 1)));
  const edge = Math.max(38, ...s.nodes.filter((n) => n.x < 10 || n.x > 90).map((n) => R * (n.k ?? 1) + 5));
  const at = (x: number, y: number): [number, number] => [L.x0 + edge + ((L.w - edge * 2) * x) / 100, L.y0 + over + ((L.h - over - under - below) * y) / 100];
  const move = ease(ramp(e, 0.15, 1.1));
  const nodes = s.nodes.map((n, i) => {
    const order = s.nodes.slice(0, i).filter((o) => o.fresh).length;
    const a = at(n.was?.x ?? n.x, n.was?.y ?? n.y), b = at(n.x, n.y);
    return { n, x: mix(a[0], b[0], move), y: mix(a[1], b[1], move), r: R * mix(n.was?.k ?? n.k ?? 1, n.k ?? 1, move), o: n.fresh ? ease(ramp(e, 0.1 + order * 0.28, 0.5 + order * 0.28)) : 1 };
  });
  const find = (id: string) => nodes.find((n) => n.n.id === id)!;
  const freshNodes = s.nodes.filter((n) => n.fresh).length;
  const links = s.links.map(({ v, fresh }, i) => {
    const a = find(v.from), b = find(v.to);
    const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const ux = (b.x - a.x) / d, uy = (b.y - a.y) / d;
    // Aller et retour entre les deux mêmes : deux flèches côte à côte
    const twin = s.links.some((o) => o.v.from === v.to && o.v.to === v.from) ? 11.5 : 0;
    const nx = -uy * twin, ny = ux * twin;
    const p: [number, number] = [a.x + ux * (a.r + 4) + nx, a.y + uy * (a.r + 4) + ny];
    const end = b.r + 7;
    const q: [number, number] = [b.x - ux * end + nx, b.y - uy * end + ny];
    const start = fresh ? 0.35 + freshNodes * 0.28 + s.links.slice(0, i).filter((o) => o.fresh).length * 0.4 : 0;
    return { v, fresh, p, q, ux, uy, nx, ny, len: Math.hypot(q[0] - p[0], q[1] - p[1]), start };
  });
  const calcSeen = (i: number) => (i < s.calcBefore ? 1 : ease(ramp(e, 0.6 + (i - s.calcBefore) * 0.8, 1.1 + (i - s.calcBefore) * 0.8)));
  const won = s.pick ? hits.includes(s.nodes.find((n) => n.id === s.pick!.ok)?.label ?? '') : false;

  return (
    <g>
      {s.zones.map(([label, xa, ya, xb, yb, tone]) => {
        const [x1, y1] = at(xa, ya), [x2, y2] = at(xb, yb);
        const pad = R + 15;
        const x = Math.max(-frame.vw / 2 + 3, x1 - pad), y = Math.max(L.y0 - 4, y1 - over - 4);
        const w = Math.min(frame.vw / 2 - 3, x2 + pad) - x, h = Math.min(L.y0 + L.h + 4, y2 + pad + 26) - y;
        return <g key={label}><rect x={x} y={y} width={w} height={h} rx={16} fill={TONE[tone].land} fillOpacity={0.35} stroke={TONE[tone].c} strokeWidth={1.6} strokeDasharray="6 5" />{!hide && <text x={x + w / 2} y={y + 15} fontSize={12} fontWeight={900} fill={TONE[tone].c} textAnchor="middle">{label}</text>}</g>;
      })}
      {links.map(({ v, fresh, p, q, ux, uy, start }) => {
        const g = fresh ? ease(ramp(e, start, start + 0.55)) : 1;
        if (g <= 0) return null;
        const color = v.cut ? '#94A3B8' : TONE[v.tone ?? 'bleu'].c;
        const wide = v.w ?? 3;
        const tip: [number, number] = [mix(p[0], q[0], g), mix(p[1], q[1], g)];
        const head = 5 + wide * 1.1;
        return (
          <g key={`${v.from}>${v.to}`}>
            <path d={`M${p[0]} ${p[1]}L${tip[0] - ux * head * 0.8} ${tip[1] - uy * head * 0.8}`} stroke={color} strokeWidth={wide} strokeLinecap="round" strokeDasharray={v.dash || v.cut ? '6 6' : undefined} opacity={0.85} />
            <path d={`M${tip[0]} ${tip[1]}L${tip[0] - ux * head * 1.5 - uy * head} ${tip[1] - uy * head * 1.5 + ux * head}L${tip[0] - ux * head * 1.5 + uy * head} ${tip[1] - uy * head * 1.5 - ux * head}Z`} fill={color} />
          </g>
        );
      })}
      {nodes.map(({ n, x, y, r, o }) => {
        if (o <= 0) return null;
        const color = TONE[n.tone ?? 'bleu'].c;
        const { head, tail } = labels.get(n.id)!;
        const choice = s.pick && (n.id === s.pick.ok || s.pick.no.includes(n.id));
        const hit = choice && hits.includes(n.label ?? '');
        const good = n.id === s.pick?.ok;
        const ring = hit ? (good ? '#15803D' : '#DC2626') : color;
        const go = () => { if (choice && !hit && !won) onHit(n.label ?? '', good); };
        const side = beside.get(n.id);
        const pulse = choice && !hit && !won ? 4 + Math.sin(now * 3.4 + n.x) * 2 : 0;
        const wText = Math.max(0, ...head.map((t) => textW(t, LABEL)), ...tail.map((t) => textW(t, SUB))) + 10;
        const hText = head.length * 14 + tail.length * 12.4 + 3;
        const wall = frame.vw / 2 - 2 - wText / 2;
        const tx = Math.max(-wall, Math.min(wall, side === 'droite' ? x + r + 7 + wText / 2 : side === 'gauche' ? x - r - 7 - wText / 2 : x));
        const ty = side ? y - hText / 2 : above.has(n.id) ? y - r - 6 - hText : y + r + 4;
        const vy = above.has(n.id) ? y + r - 8 : y - r - 11;
        const vw = n.val ? textW(n.val, 12) + 14 : 0;
        return (
          <g
            key={n.id}
            opacity={o * (n.dim && !choice ? 0.38 : 1)}
            {...(choice ? { role: 'button', tabIndex: 0, 'aria-label': n.label, onClick: go, onKeyDown: (ev: React.KeyboardEvent) => { if (ev.key === 'Enter' || ev.key === ' ') go(); }, style: { cursor: 'pointer', outline: 'none' } } : {})}
          >
            {pulse > 0 && <circle cx={x} cy={y} r={r + pulse} fill="none" stroke="#2563EB" strokeWidth={2.4} opacity={0.55} />}
            {n.hot && !choice && <circle cx={x} cy={y} r={r + 5} fill="none" stroke={color} strokeWidth={3} opacity={0.35} />}
            <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(0.6 + o * 0.4).toFixed(3)})`}>
              <circle r={r} fill="#FFFFFF" stroke={ring} strokeWidth={hit ? 4 : 2.6} />
              {n.icon && <Icon id={n.icon} k={(r / 23) * 1.12} />}
              {n.txt && !hide && <text y={r * 0.2} fontSize={r * 0.62} fontWeight={900} fill={color} textAnchor="middle">{n.txt}</text>}
            </g>
            {head.length + tail.length > 0 && (hide ? <rect x={tx - Math.min(wText, 70) / 2} y={ty + 2} width={Math.min(wText, 70)} height={9} rx={3} fill={HIDDEN} /> : (
              <g>
                <rect x={tx - wText / 2} y={ty} width={wText} height={hText} rx={6} fill="#FFFFFF" fillOpacity={0.86} />
                {head.map((t, i) => <text key={t} x={tx} y={ty + 11.4 + i * 14} fontSize={LABEL} fontWeight={900} fill={INK} textAnchor="middle">{t}</text>)}
                {tail.map((t, i) => <text key={t} x={tx} y={ty + head.length * 14 + 10 + i * 12.4} fontSize={SUB} fontWeight={700} fill={MUTED} textAnchor="middle">{t}</text>)}
              </g>
            ))}
            {n.val && !hide && <g><rect x={x - vw / 2} y={vy} width={vw} height={19} rx={9.5} fill={color} stroke="#FFFFFF" strokeWidth={1.6} /><text x={x} y={vy + 13.8} fontSize={12} fontWeight={900} fill="#FFFFFF" textAnchor="middle">{n.val}</text></g>}
            {choice && !hit && !won && <text x={x + r * 0.72} y={y - r * 0.72 + 5} fontSize={15} fontWeight={900} fill="#2563EB" stroke="#FFFFFF" strokeWidth={3} paintOrder="stroke" textAnchor="middle">?</text>}
          </g>
        );
      })}
      {links.map(({ v, fresh, p, q, start, len }) => {
        if (!v.by && (!v.pay || hide)) return null;
        const n = v.n ?? (v.pay ? 1 : 2);
        const period = Math.max(v.pay ? 2.6 : 1.7, len / 62);
        const turn = fresh ? (e - start - 0.35) / period : now / period + 2;
        const pw = v.pay ? textW(v.pay, 11.5) + (v.by ? 32 : 14) : 0;
        return Array.from({ length: n }, (_, j) => {
          const t = turn - j / n;
          if (t < 0 || (v.once && t >= 1)) return null;
          const f = t % 1;
          // Chemin coupé : le voyageur s'arrête au milieu
          const w = v.cut ? Math.min(0.42, f) : f;
          const x = mix(p[0], q[0], w), y = mix(p[1], q[1], w);
          const o = Math.min(1, f * 7, (1 - f) * 7);
          return v.pay && !hide ? (
            <g key={`${v.from}${v.to}${j}`} opacity={o}><rect x={x - pw / 2} y={y - 10.5} width={pw} height={21} rx={10.5} fill="#FFFFFF" stroke={TONE[v.tone ?? 'bleu'].c} strokeWidth={1.8} />{v.by && <Icon id={v.by} x={x - pw / 2 + 13} y={y} k={0.6} />}<text x={x + (v.by ? 10 : 0)} y={y + 4.2} fontSize={11.5} fontWeight={900} fill={INK} textAnchor="middle">{v.pay}</text></g>
          ) : (
            <g key={`${v.from}${v.to}${j}`} opacity={o}><circle cx={x} cy={y} r={11} fill="#FFFFFF" fillOpacity={0.94} stroke={TONE[v.tone ?? 'bleu'].c} strokeWidth={1.2} /><Icon id={v.by ?? 'piece'} x={x} y={y} k={0.62} /></g>
          );
        });
      })}
      {!hide && links.map(({ v, fresh, p, q, ux, uy, nx, ny, start }) => {
        if (!v.label) return null;
        const color = TONE[v.tone ?? 'bleu'].c;
        const lw = textW(v.label, 11.5) + 14;
        const mx = mix(p[0], q[0], v.at ?? 0.5), my = mix(p[1], q[1], v.at ?? 0.5);
        // À côté de la flèche, jamais dessus : dehors s'il y a deux flèches, sinon loin du centre du schéma, sinon au-dessus
        const away = (mx - L.x0 - L.w / 2) * -uy + (my - L.y0 - L.h / 2) * ux;
        const up = ux > 0 ? -1 : 1;
        const s1 = nx || ny ? (nx * -uy + ny * ux > 0 ? 1 : -1) : Math.abs(ux) > 0.97 || Math.abs(away) < 12 ? up : Math.sign(away);
        const off = (Math.abs(uy) * lw) / 2 + Math.abs(ux) * 9 + (v.pay ? 12 : v.by ? 9 : 4) + (v.w ?? 3) / 2;
        const wall = frame.vw / 2 - 3 - lw / 2;
        const x = Math.max(-wall, Math.min(wall, mx - uy * off * s1)), y = my + ux * off * s1;
        return <g key={`l${v.from}${v.to}`} opacity={fresh ? ramp(e, start + 0.5, start + 0.9) : 1}><rect x={x - lw / 2} y={y - 9} width={lw} height={18} rx={9} fill="#FFFFFF" stroke={color} strokeWidth={1.1} /><text x={x} y={y + 4.1} fontSize={11.5} fontWeight={800} fill={color} textAnchor="middle">{v.label}</text></g>;
      })}
      {links.map(({ v, fresh, p, q, start }) => {
        if (!v.cut) return null;
        const x = mix(p[0], q[0], 0.56), y = mix(p[1], q[1], 0.56);
        const o = fresh ? ease(ramp(e, start + 0.6, start + 0.95)) : 1;
        return <g key={`x${v.from}${v.to}`} opacity={o} transform={`translate(${x} ${y}) scale(${0.6 + o * 0.4})`}><circle r={11} fill="#DC2626" stroke="#FFFFFF" strokeWidth={2} /><path d="M-4 -4L4 4M4 -4L-4 4" stroke="#FFFFFF" strokeWidth={2.8} strokeLinecap="round" /></g>;
      })}
      {L.box && !hide && (
        <g opacity={calcSeen(0)}>
          <rect x={L.box.x} y={L.box.y} width={L.box.w} height={L.box.h} rx={12} fill="#FFFFFF" stroke="#7C3AED" strokeWidth={1.8} />
          {L.rows.map(({ t, i }, k) => <text key={`${i}${t}`} opacity={calcSeen(i)} x={L.box!.x + L.box!.w / 2} y={L.box!.y + 7 + L.lineH * (k + 0.5) + 5} fontSize={CALC} fontWeight={900} fill={i === s.calc.length - 1 ? '#7C3AED' : INK} textAnchor="middle">{t}</text>)}
        </g>
      )}
    </g>
  );
};
