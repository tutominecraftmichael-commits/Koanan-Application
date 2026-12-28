/**
 * Les étapes de la mitose et la cytodiérèse (2nde C, SVT, leçon 9 « La division cellulaire », mini-leçon 1). Fait
 * avec le kit partagé.
 * Une cellule à 4 chromosomes (2n = 4 : deux longs, deux courts, chacun sa couleur) pour bien voir. Son avancée p va
 * de 0 (avant la mitose) à 5 (deux cellules filles) :
 *  - 0 → 1 prophase : le noyau gonfle, la chromatine se condense en chromosomes à deux chromatides, les centrosomes
 *    partent vers les pôles (asters) ou, chez la cellule végétale, des calottes polaires apparaissent ; le fuseau se
 *    construit ; à la fin, l'enveloppe du noyau se fragmente et disparaît ;
 *  - 1 → 2 métaphase : le fuseau s'accroche aux centromères et aligne les chromosomes sur la plaque équatoriale ;
 *  - 2 → 3 anaphase : chaque centromère se coupe, les chromatides sœurs partent vers les deux pôles (bras qui
 *    traînent) ;
 *  - 3 → 4 télophase : les chromosomes se décondensent, le fuseau disparaît, deux noyaux se reforment ;
 *  - 3,6 → 5 cytodiérèse : étranglement (anneau contractile) chez l'animal, phragmoplaste puis nouvelle paroi du
 *    centre vers les bords chez le végétal.
 * Autres vues : « chromo » (un chromosome de près, et son centromère qui se coupe), « order » (les 4 cellules d'oignon
 * du cours rangées dans l'ordre P-M-A-T), « bilan » (2n → 2n), « lab » (l'élève fait avancer la mitose).
 */
import React, { useEffect, useState } from 'react';
import type { StageProps } from '../types';
import { Label, LabPanel, RecapCard, StageShell, Tag, TopCard } from '../parts/kit';
import { COL, T, useSceneClock, type Part } from '../parts/kitBase';

type CardKey =
  | 'cellule'
  | 'mitose'
  | 'prophase'
  | 'chromosome'
  | 'metaphase'
  | 'anaphase'
  | 'cle'
  | 'telophase'
  | 'cytoA'
  | 'vegetal'
  | 'cytoV'
  | 'ordre'
  | 'piege';
type MarkKey = 'chromatine' | 'noyau' | 'centrosome' | 'aster' | 'fuseau' | 'plaque' | 'anneau' | 'calotte' | 'paroi' | 'phragmo';

export interface MitosisState {
  mode: 'cell' | 'chromo' | 'order' | 'bilan' | 'lab';
  /** cell : la mitose est jouée de l'avancée `from` à `to` en `dur` secondes, puis rejouée. */
  from?: number;
  to?: number;
  dur?: number;
  /** cell : avancée montrée dans l'image figée (par défaut `to`). */
  stillP?: number;
  plant?: boolean;
  marks?: MarkKey[];
  /** chromo : le centromère se coupe et les deux chromatides se séparent. */
  split?: boolean;
  card?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, purple: PURPLE, red: RED, ink: INK, muted: MUTED } = COL;
const RAD = Math.PI / 180;
const HOLD = 2.5;
const FADE = 0.4;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (v: number) => {
  const c = clamp01(v);
  return c * c * (3 - 2 * c);
};

const CX = 200;
const CY = 142;
const CYTO_A = '#FFF1F2';
const EDGE_A = '#FB7185';
const CYTO_V = '#F7FEE7';
const WALL = '#4D7C0F';
const NUC_FILL = '#E0E7FF';
const NUC_EDGE = '#6366F1';
const NUCLEOLE = '#4338CA';
const FIBRE = '#94A3B8';

type Pt = [number, number];

/** Les 4 chromosomes : couleur, demi-longueur d'une chromatide, place dans le noyau, place sur la plaque. */
const CHR = [
  { c: '#2563EB', h: 13, x0: 190, y0: 130, a0: 35, yM: 100 },
  { c: '#16A34A', h: 8, x0: 216, y0: 128, a0: 80, yM: 128 },
  { c: '#DC2626', h: 13, x0: 210, y0: 156, a0: -40, yM: 158 },
  { c: '#D97706', h: 8, x0: 184, y0: 158, a0: -15, yM: 186 },
];

/**
 * Tracé d'une chromatide. Centre (le centromère) en (cx, cy), axe d'angle `ang` ; `side` : de quel côté de sa sœur
 * elle est ; `cond` : condensation (0 = fin filament de chromatine, 1 = bâtonnet) ; `bend` : les bras traînent
 * derrière le centromère (anaphase) ; `k` : échelle ; `splay` : écart avec la sœur (0 = chromatide seule).
 */
const chromatidD = (cx: number, cy: number, ang: number, half: number, cond: number, side: number, bend: number, wig: number, k = 1, splay = 1) => {
  const a = ang * RAD;
  const ax = Math.cos(a);
  const ay = Math.sin(a);
  const ox = -Math.sin(a) * side;
  const oy = Math.cos(a) * side;
  const L = half * (1 + 0.9 * (1 - cond)) * k;
  const A = 3.2 * (1 - cond) * k;
  let d = '';
  for (let j = 0; j <= 16; j++) {
    const s = -1 + j / 8;
    const u = s * L;
    const lat = splay * k * cond * (1.4 + 1.6 * Math.abs(s)) - bend * Math.abs(u) * 0.8 + A * Math.sin(4.5 * Math.PI * s + wig);
    d += `${j ? 'L' : 'M'}${(cx + u * ax + lat * ox).toFixed(1)} ${(cy + u * ay + lat * oy).toFixed(1)}`;
  }
  return d;
};

/** Les deux pôles du fuseau (centrosomes qui migrent autour du noyau chez l'animal, calottes fixes chez le végétal). */
const polesAt = (p: number, plant: boolean): [Pt, Pt] => {
  if (plant) return [
    [CX - 96, CY],
    [CX + 96, CY],
  ];
  const t = smooth((p - 0.15) / 0.7);
  if (t < 1) {
    const r = 60 + 28 * t;
    const thL = (-90 - 90 * t) * RAD;
    const thR = (-90 + 90 * t) * RAD;
    return [
      [CX + r * Math.cos(thL), CY + r * Math.sin(thL)],
      [CX + r * Math.cos(thR), CY + r * Math.sin(thR)],
    ];
  }
  const d = 88 + 10 * smooth(p - 2);
  return [
    [CX - d, CY],
    [CX + d, CY],
  ];
};

/** Une chromatide à l'avancée p : où elle est, comment elle est. */
interface ChromatidAt {
  d: string;
  color: string;
  w: number;
  /** son centromère */
  cen: Pt;
  /** le pôle vers lequel elle sera tirée */
  pole: 0 | 1;
  cond: number;
}
const chromatidsAt = (p: number, plant: boolean, wig: number): { list: ChromatidAt[]; joined: { x: number; y: number; r: number; op: number }[] } => {
  const list: ChromatidAt[] = [];
  const joined: { x: number; y: number; r: number; op: number }[] = [];
  const cond = p < 3 ? smooth((p - 0.1) / 0.75) : 1 - smooth((p - 3.15) / 0.7);
  const sw = 1 + 0.15 * smooth(p / 0.4);
  const m = smooth((p - 0.85) / 0.6);
  const sep = smooth((p - 2.05) / 0.8);
  const tel = smooth((p - 3.1) / 0.8);
  const bend = 0.85 * smooth(sep / 0.25) * (1 - tel);
  const D = plant ? 70 : 62 + 10 * smooth(p - 2);
  const k = 1 - 0.45 * tel;
  CHR.forEach((ch, i) => {
    const aM = ch.a0 >= 0 ? 90 : -90;
    const xi = CX + (ch.x0 - CX) * sw;
    const yi = CY + (ch.y0 - CY) * sw;
    const x = xi + (CX - xi) * m;
    const y = yi + (ch.yM - yi) * m;
    const a = ch.a0 + (aM - ch.a0) * m;
    for (const side of [1, -1]) {
      const poleSign = Math.sign(-Math.sin(aM * RAD) * side);
      const nx = CX + poleSign * (plant ? 70 : 72);
      let cx = x + poleSign * sep * D;
      let cy = y + (CY - y) * 0.4 * sep;
      // télophase : chaque lot se resserre dans son nouveau noyau
      cx = nx + (cx - nx) * k;
      cy = CY + (cy - CY) * k;
      const ox = -Math.sin(a * RAD) * side;
      const oy = Math.cos(a * RAD) * side;
      list.push({
        d: chromatidD(cx, cy, a, ch.h, cond, side, bend, wig + i * 1.3, k),
        color: ch.c,
        w: 1.2 + 3.4 * cond,
        cen: [cx + ox * 1.4 * cond * k, cy + oy * 1.4 * cond * k],
        pole: poleSign < 0 ? 0 : 1,
        cond,
      });
    }
    if (p < 2.03) joined.push({ x, y, r: 1.3 + 1.5 * cond, op: smooth((cond - 0.25) / 0.3) });
  });
  return { list, joined };
};

/* ------------------------------------------------------------------ La cellule */

const Cell: React.FC<{ p: number; plant: boolean; wig: number; wk?: number }> = ({ p, plant, wig, wk = 1 }) => {
  const [P0, P1] = polesAt(p, plant);
  const { list, joined } = chromatidsAt(p, plant, wig);
  // corps de la cellule
  let body: React.ReactNode;
  let ring: React.ReactNode = null;
  let phragmo: React.ReactNode = null;
  if (!plant) {
    const g = smooth(p - 2);
    const rx = 100 + 12 * g;
    const ry = 74 - 4 * g;
    const pin = smooth((p - 3.6) / 1.2);
    let d = '';
    for (let j = 0; j < 96; j++) {
      const th = (j / 96) * 2 * Math.PI;
      const x = CX + rx * Math.cos(th);
      const y = CY + ry * Math.sin(th) * (1 - 0.97 * pin * Math.exp(-(((x - CX) / 24) ** 2)));
      d += `${j ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    body = <path d={`${d}Z`} fill={CYTO_A} stroke={EDGE_A} strokeWidth={2} />;
    if (pin > 0.05) {
      const hy = ry * (1 - 0.97 * pin);
      ring = (
        <g>
          <circle cx={CX} cy={CY - hy} r={2.6} fill={RED} />
          <circle cx={CX} cy={CY + hy} r={2.6} fill={RED} />
        </g>
      );
    }
  } else {
    body = (
      <g>
        <rect x={92} y={70} width={216} height={144} rx={8} fill={CYTO_V} stroke={WALL} strokeWidth={4.5} />
        <rect x={95.5} y={73.5} width={209} height={137} rx={6} fill="none" stroke="#A3E635" strokeWidth={1} />
      </g>
    );
    const q = smooth((p - 3.7) / 1.1);
    const h = 70 * q;
    const vOp = smooth((p - 3.45) / 0.25) * (q < 0.97 ? 1 : 0);
    phragmo = (
      <g>
        {q > 0.02 && <line x1={CX} y1={CY - h} x2={CX} y2={CY + h} stroke={WALL} strokeWidth={3.4} strokeLinecap="round" />}
        {vOp > 0.02 &&
          [0, 1, 2].flatMap((j) =>
            [-1, 1].map((sg) => {
              const off = h + 5 + 6 * j;
              if (off > 68) return null;
              return <circle key={`${j}${sg}`} cx={CX + (j % 2 ? 2 : -2)} cy={CY + sg * off} r={2.3} fill="#BEF264" stroke={WALL} strokeWidth={0.8} opacity={vOp} />;
            }),
          )}
      </g>
    );
  }
  // noyau de la cellule mère
  const env = smooth((p - 0.7) / 0.3);
  const sw = 1 + 0.15 * smooth(p / 0.4);
  const nr = 40 * sw;
  const nucOp = 1 - smooth((p - 0.55) / 0.35);
  // noyaux des cellules filles
  const q = smooth((p - 3.3) / 0.6);
  const q2 = smooth((p - 3.7) / 0.3);
  const nxs = [CX - (plant ? 70 : 72), CX + (plant ? 70 : 72)];
  // fuseau
  const sp = smooth((p - 0.45) / 0.45) * (1 - smooth((p - 3.2) / 0.5));
  const kt = smooth((p - 0.95) / 0.3) * (1 - smooth((p - 3) / 0.3));
  const ast = smooth((p - 0.15) / 0.4) * (1 - smooth((p - 3.4) / 0.5));
  const cal = smooth((p - 0.3) / 0.5) * (1 - smooth((p - 3.3) / 0.5));
  const fibres: React.ReactNode[] = [];
  if (sp > 0.02) {
    const dx = P1[0] - P0[0];
    const dy = P1[1] - P0[1];
    const l = Math.hypot(dx, dy) || 1;
    const nx = -dy / l;
    const ny = dx / l;
    const mx = (P0[0] + P1[0]) / 2;
    const my = (P0[1] + P1[1]) / 2;
    for (const dd of [-58, -32, 32, 58]) {
      const s = dd * Math.min(1, l / 150);
      fibres.push(
        <path key={dd} d={`M${P0[0]} ${P0[1]} Q${mx + nx * s} ${my + ny * s} ${P1[0]} ${P1[1]}`} fill="none" stroke={FIBRE} strokeWidth={0.9} opacity={sp} />,
      );
    }
  }
  return (
    <g>
      {body}
      {env < 1 && <circle cx={CX} cy={CY} r={nr} fill={NUC_FILL} opacity={0.9 * (1 - env)} />}
      {q > 0.01 && nxs.map((x) => <circle key={x} cx={x} cy={CY} r={30} fill={NUC_FILL} opacity={0.85 * q} />)}
      {fibres}
      {kt > 0.02 &&
        list.map((c, j) => {
          const P = c.pole ? P1 : P0;
          return <line key={j} x1={c.cen[0]} y1={c.cen[1]} x2={P[0]} y2={P[1]} stroke="#64748B" strokeWidth={0.9} opacity={kt} />;
        })}
      {!plant &&
        [P0, P1].map(([x, y], j) => (
          <g key={j}>
            {ast > 0.02 &&
              Array.from({ length: 12 }, (_, r) => {
                const th = (r / 12) * 2 * Math.PI;
                const L = 5 + 7 * ast;
                return <line key={r} x1={x + 3 * Math.cos(th)} y1={y + 3 * Math.sin(th)} x2={x + L * Math.cos(th)} y2={y + L * Math.sin(th)} stroke={FIBRE} strokeWidth={0.9} opacity={ast} />;
              })}
            <rect x={x - 2.4} y={y - 1} width={4.8} height={2} rx={0.6} fill={INK} />
            <rect x={x - 1} y={y - 2.4} width={2} height={4.8} rx={0.6} fill={INK} />
          </g>
        ))}
      {plant &&
        cal > 0.02 &&
        [P0, P1].map(([x, y], j) => <ellipse key={j} cx={x + (j ? -2 : 2)} cy={y} rx={5} ry={20} fill="#64748B" opacity={0.35 * cal} />)}
      {list.map((c, j) => (
        <path key={j} d={c.d} fill="none" stroke={c.color} strokeWidth={c.w * wk} strokeLinecap="round" strokeLinejoin="round" />
      ))}
      {joined.map((c, j) => c.op > 0.02 && <circle key={j} cx={c.x} cy={c.y} r={c.r * wk} fill={INK} opacity={c.op} />)}
      {p >= 2.03 && list.map((c, j) => c.cond > 0.3 && <circle key={j} cx={c.cen[0]} cy={c.cen[1]} r={1.8 * wk} fill={INK} opacity={smooth((c.cond - 0.3) / 0.3)} />)}
      {env < 1 && (
        <circle
          cx={CX}
          cy={CY}
          r={nr}
          fill="none"
          stroke={NUC_EDGE}
          strokeWidth={1.6}
          strokeDasharray={env > 0.01 ? `${(1 - env) * 14 + 0.5} ${env * 10}` : undefined}
          opacity={1 - env * 0.6}
        />
      )}
      {nucOp > 0.02 && <ellipse cx={CX - 20 * sw} cy={CY + 3 * sw} rx={6.5} ry={5} fill={NUCLEOLE} opacity={0.55 * nucOp} />}
      {q > 0.01 &&
        nxs.map((x) => (
          <g key={x}>
            <circle cx={x} cy={CY} r={30} fill="none" stroke={NUC_EDGE} strokeWidth={1.5} strokeDasharray={q < 0.99 ? `${4 + 40 * q} ${8 * (1 - q) + 0.01}` : undefined} opacity={q} />
            {q2 > 0.02 && <ellipse cx={x - 12} cy={CY + 15} rx={5} ry={4} fill={NUCLEOLE} opacity={0.55 * q2} />}
          </g>
        ))}
      {ring}
      {phragmo}
    </g>
  );
};

/* ------------------------------------------------------------------ Étiquettes, frise */

interface MarkDef {
  text: string;
  x: number;
  y: number;
  to: (p: number) => Pt;
  color: string;
  show: (p: number) => boolean;
}
const MARKS: Record<MarkKey, MarkDef> = {
  chromatine: { text: 'chromatine', x: 52, y: 112, to: () => [176, 122], color: BLUE, show: (p) => p < 0.5 },
  noyau: { text: 'noyau', x: 348, y: 112, to: () => [241, 136], color: NUC_EDGE, show: (p) => p < 0.7 },
  centrosome: { text: 'centrosome', x: 340, y: 66, to: () => [206, 81], color: INK, show: (p) => p < 0.25 },
  aster: { text: 'aster', x: 52, y: 176, to: () => [104, 150], color: MUTED, show: (p) => p > 0.8 && p < 3.3 },
  fuseau: { text: 'fuseau', x: 348, y: 176, to: () => [262, 151], color: MUTED, show: (p) => p > 0.8 && p < 3.2 },
  plaque: { text: 'plaque équatoriale', x: 345, y: 112, to: () => [205, 114], color: ORANGE, show: (p) => p > 1.4 && p < 2.05 },
  anneau: {
    text: 'anneau contractile',
    x: 200,
    y: 62,
    to: (p) => [CX, CY - (74 - 4 * smooth(p - 2)) * (1 - 0.97 * smooth((p - 3.6) / 1.2)) - 4],
    color: RED,
    show: (p) => p > 3.8,
  },
  calotte: { text: 'calotte polaire', x: 52, y: 100, to: () => [104, 124], color: MUTED, show: (p) => p > 0.5 && p < 3.3 },
  paroi: { text: 'paroi', x: 52, y: 66, to: () => [92, 82], color: WALL, show: () => true },
  phragmo: { text: 'phragmoplaste → nouvelle paroi', x: 200, y: 62, to: (p) => [CX, CY - 70 * smooth((p - 3.7) / 1.1) - 3], color: WALL, show: (p) => p > 3.8 },
};

const Marks: React.FC<{ p: number; keys: MarkKey[] }> = ({ p, keys }) => (
  <g>
    {keys.map((k) => {
      const m = MARKS[k];
      if (!m.show(p)) return null;
      const [tx, ty] = m.to(p);
      return (
        <g key={k} className="sp2-fade">
          <line x1={m.x} y1={m.y - 3} x2={tx} y2={ty} stroke={m.color} strokeWidth={0.9} opacity={0.8} />
          <circle cx={tx} cy={ty} r={1.6} fill={m.color} />
          <Label x={m.x} y={m.y} text={m.text} color={m.color} fs={9.2} />
        </g>
      );
    })}
    {keys.includes('plaque') && p > 1.4 && p < 2.05 && <line x1={CX} y1={CY - 66} x2={CX} y2={CY + 66} stroke={ORANGE} strokeWidth={1.2} strokeDasharray="3 3" opacity={0.75} />}
  </g>
);

const PHASES = ['prophase', 'métaphase', 'anaphase', 'télophase', 'cytodiérèse'];
const phaseIndex = (p: number) => (p < 0.08 ? -1 : Math.min(4, Math.floor(p)));

const Frise: React.FC<{ p: number }> = ({ p }) => {
  const cur = phaseIndex(p);
  const W = 348 / 5;
  return (
    <g>
      {PHASES.map((name, j) => {
        const x = 26 + j * W;
        const tone = j === cur ? 'cur' : j < cur ? 'past' : 'next';
        return (
          <g key={name}>
            <rect x={x + 1.5} y={222} width={W - 3} height={12} rx={6} fill={tone === 'cur' ? INK : tone === 'past' ? '#CBD5E1' : '#F1F5F9'} />
            <text x={x + W / 2} y={230.5} fontSize={8.9} fontWeight={900} fill={tone === 'cur' ? '#FFFFFF' : tone === 'past' ? INK : MUTED} textAnchor="middle">
              {name}
            </text>
          </g>
        );
      })}
    </g>
  );
};

/* ------------------------------------------------------------------ Un chromosome de près */

const ChromoZoom: React.FC<{ e: number; still?: boolean; split?: boolean }> = ({ e, still, split }) => {
  const c = split ? (still ? 6.5 : e % 9) : 0;
  const cut = smooth((c - 2.5) / 0.5);
  const sep = smooth((c - 3.1) / 2);
  const bend = 0.85 * smooth(sep / 0.25);
  const K = 3;
  const sides = [1, -1];
  return (
    <g>
      <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      {sides.map((side) => {
        const poleSign = -side;
        const cx = CX + poleSign * sep * 92;
        const ox = -side;
        return (
          <g key={side}>
            <path d={chromatidD(cx, 140, 90, 13, 1, side, bend, 0, K)} fill="none" stroke={side > 0 ? '#2563EB' : '#3B82F6'} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
            {cut > 0.5 && <circle cx={cx + ox * 1.4 * K} cy={140} r={4.5} fill={INK} />}
          </g>
        );
      })}
      {cut <= 0.5 && <circle cx={CX} cy={140} r={6.5} fill={INK} />}
      {sep < 0.1 && (
        <g className="sp2-fade">
          <line x1={108} y1={93} x2={187} y2={104} stroke={BLUE} strokeWidth={0.9} />
          <Label x={98} y={96} text="chromatide" color={BLUE} fs={9.2} />
          <line x1={292} y1={93} x2={213} y2={104} stroke={BLUE} strokeWidth={0.9} />
          <Label x={302} y={96} text="chromatide sœur" color={BLUE} fs={9.2} />
          <line x1={292} y1={175} x2={205} y2={143} stroke={INK} strokeWidth={0.9} />
          <Label x={302} y={178} text="centromère" color={INK} fs={9.2} />
          <Tag x={200} y={224} text="1 chromosome à 2 chromatides" color={BLUE} fs={9.2} />
        </g>
      )}
      {split && sep > 0.05 && sep < 0.97 && (
        <g>
          <text x={44} y={144} fontSize={14} fontWeight={900} fill={ORANGE} textAnchor="middle">
            ←
          </text>
          <text x={356} y={144} fontSize={14} fontWeight={900} fill={ORANGE} textAnchor="middle">
            →
          </text>
          <text x={44} y={160} fontSize={7} fontWeight={900} fill={ORANGE} textAnchor="middle">
            vers un pôle
          </text>
          <text x={356} y={160} fontSize={7} fontWeight={900} fill={ORANGE} textAnchor="middle">
            vers l’autre
          </text>
        </g>
      )}
      {split && sep > 0.6 && (
        <g className="sp2-fade">
          <Label x={CX - 92} y={198} text="chromosome simple" color={BLUE} fs={9.2} />
          <Label x={CX + 92} y={198} text="chromosome simple" color={BLUE} fs={9.2} />
          <Tag x={200} y={224} text="→ 2 chromosomes à 1 chromatide" color={GREEN} fs={9.2} />
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Les 4 cellules d'oignon, dans l'ordre */

const ORDER_X = [56, 152, 248, 344];
const ORDER_CELLS = [
  { n: 1, p: 1.75, to: 1, letter: 'M', name: 'métaphase' },
  { n: 2, p: 2.6, to: 2, letter: 'A', name: 'anaphase' },
  { n: 3, p: 0.98, to: 0, letter: 'P', name: 'prophase' },
  { n: 4, p: 4.25, to: 3, letter: 'T', name: 'télophase' },
];
const ORDER_CYCLE = 12;

const Order: React.FC<{ e: number; still?: boolean }> = ({ e, still }) => {
  const c = still ? 9 : e % ORDER_CYCLE;
  const mv = smooth((c - 2.5) / 2.2);
  const lt = smooth((c - 5) / 0.6);
  const op = still ? 1 : 0.25 + 0.75 * Math.min(1, (ORDER_CYCLE - c) / FADE, e >= ORDER_CYCLE ? c / FADE : 1);
  return (
    <g>
      <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      <g opacity={op}>
        {ORDER_CELLS.map((cell) => {
          const x = ORDER_X[cell.n - 1] + (ORDER_X[cell.to] - ORDER_X[cell.n - 1]) * mv;
          const y = 140 - (cell.n === 3 ? 50 : 0) * Math.sin(Math.PI * mv);
          return (
            <g key={cell.n}>
              <g transform={`translate(${x} ${y}) scale(0.4) translate(${-CX} ${-CY})`}>
                <Cell p={cell.p} plant wig={0} wk={1.5} />
              </g>
              <Label x={x} y={y - 34} text={`cellule ${cell.n}`} color={INK} fs={9.2} />
            </g>
          );
        })}
        {lt > 0.02 &&
          ORDER_CELLS.map((cell) => (
            <g key={cell.n} opacity={lt}>
              <text x={ORDER_X[cell.to]} y={192} fontSize={15} fontWeight={900} fill={ORANGE} textAnchor="middle">
                {cell.letter}
              </text>
              <text x={ORDER_X[cell.to]} y={204} fontSize={9.2} fontWeight={900} fill={MUTED} textAnchor="middle">
                {cell.name}
              </text>
            </g>
          ))}
      </g>
      <Tag x={200} y={228} text="dessin simplifié : 4 chromosomes au lieu de 16" color={MUTED} fs={9.3} />
    </g>
  );
};

/* ------------------------------------------------------------------ 2n → 2n */

const MOTHER: { x: number; y: number; a: number }[] = [
  { x: 76, y: 124, a: 80 },
  { x: 108, y: 114, a: 100 },
  { x: 116, y: 152, a: 70 },
  { x: 80, y: 162, a: 95 },
];
const DAUGHTER: { dx: number; dy: number; a: number }[] = [
  { dx: -14, dy: -6, a: 85 },
  { dx: 2, dy: -16, a: 95 },
  { dx: 14, dy: 2, a: 80 },
  { dx: -6, dy: 16, a: 100 },
];

const Bilan: React.FC = () => (
  <g>
    <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
    <circle cx={96} cy={142} r={56} fill={CYTO_A} stroke={EDGE_A} strokeWidth={2} />
    {MOTHER.map((m, i) =>
      [1, -1].map((side) => (
        <path key={`${i}${side}`} d={chromatidD(m.x, m.y, m.a, CHR[i].h, 1, side, 0, 0)} fill="none" stroke={CHR[i].c} strokeWidth={4.6} strokeLinecap="round" />
      )),
    )}
    {MOTHER.map((m, i) => (
      <circle key={i} cx={m.x} cy={m.y} r={2.6} fill={INK} />
    ))}
    <Label x={96} y={78} text="cellule mère" color={INK} fs={9.2} />
    <Tag x={96} y={214} text="4 chromosomes à 2 chromatides" color={BLUE} fs={9.3} />
    <line x1={160} y1={142} x2={198} y2={142} stroke={ORANGE} strokeWidth={2.2} />
    <path d="M196 137 L205 142 L196 147 Z" fill={ORANGE} />
    <text x={181} y={134} fontSize={9.2} fontWeight={900} fill={ORANGE} textAnchor="middle">
      mitose
    </text>
    {[98, 186].map((yc) => (
      <g key={yc}>
        <circle cx={258} cy={yc} r={38} fill={CYTO_A} stroke={EDGE_A} strokeWidth={2} />
        {DAUGHTER.map((dd, i) => (
          <g key={i}>
            <path d={chromatidD(258 + dd.dx, yc + dd.dy, dd.a, CHR[i].h, 1, 1, 0, 0, 1, 0)} fill="none" stroke={CHR[i].c} strokeWidth={4.6} strokeLinecap="round" />
            <circle cx={258 + dd.dx} cy={yc + dd.dy} r={1.8} fill={INK} />
          </g>
        ))}
        <Tag x={344} y={yc - 4} text="4 chromosomes" color={GREEN} fs={9.3} />
        <text x={344} y={yc + 12} fontSize={9.3} fontWeight={900} fill={MUTED} textAnchor="middle">
          à 1 chromatide
        </text>
      </g>
    ))}
  </g>
);

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'cellule':
      return [T('avant la division : la '), T('chromatine', BLUE)];
    case 'mitose':
      return [T('mitose : 1 cellule → '), T('2 cellules identiques', GREEN)];
    case 'prophase':
      return [T('prophase', ORANGE), T(' : les chromosomes se forment')];
    case 'chromosome':
      return [T('2 chromatides', BLUE), T(' unies par un '), T('centromère', INK)];
    case 'metaphase':
      return [T('métaphase', ORANGE), T(' : la plaque équatoriale')];
    case 'anaphase':
      return [T('anaphase', ORANGE), T(' : les chromatides se séparent')];
    case 'cle':
      return [T('1 chromosome double → '), T('2 simples', GREEN)];
    case 'telophase':
      return [T('télophase', ORANGE), T(' : deux noyaux se reforment')];
    case 'cytoA':
      return [T('cellule animale : un '), T('étranglement', RED)];
    case 'vegetal':
      return [T('végétale : des '), T('calottes polaires', GREEN)];
    case 'cytoV':
      return [T('cellule végétale : une '), T('nouvelle paroi', GREEN)];
    case 'ordre':
      return [T('P', ORANGE), T(' → '), T('M', ORANGE), T(' → '), T('A', ORANGE), T(' → '), T('T', ORANGE), T(' : toujours cet ordre')];
    case 'piege':
      return [T('2n → '), T('2n', GREEN), T(' : on sépare les '), T('chromatides', BLUE)];
  }
};

const RecapMitosis: React.FC = () => (
  <RecapCard
    title="À retenir : la mitose"
    rows={[
      ['Prophase', 'les chromosomes se condensent', BLUE],
      ['Métaphase', 'alignés sur la plaque équatoriale', PURPLE],
      ['Anaphase', 'les chromatides partent aux pôles', ORANGE],
      ['Télophase', 'deux noyaux se reforment', GREEN],
      ['Cytodiérèse', 'étranglement ou nouvelle paroi', RED],
    ]}
    formula={[T('P → M → A → T', ORANGE), T('  ·  '), T('2n → 2n', GREEN)]}
  />
);

/* ------------------------------------------------------------------ Scène */

interface Lab {
  scene: number;
  v: number;
  plant: boolean;
}
const LAB0: Lab = { scene: -1, v: 0, plant: false };

const labKey = (p: number, plant: boolean): string | null => {
  if (p >= 4.6) return plant ? 'Cv' : 'Ca';
  if (p < 0.1 || p >= 4) return null;
  return 'PMAT'[Math.floor(p)];
};

const labResult = (p: number, plant: boolean) => {
  if (p < 0.1) return 'Avant la mitose : l’ADN est en chromatine, dans le noyau.';
  if (p < 1) return 'Prophase : les chromosomes se condensent, le fuseau se forme, l’enveloppe du noyau disparaît.';
  if (p < 2) return 'Métaphase : les chromosomes s’alignent sur la plaque équatoriale.';
  if (p < 3) return 'Anaphase : les chromatides se séparent et partent vers les deux pôles.';
  if (p < 4) return 'Télophase : les chromosomes se décondensent, deux noyaux se reforment.';
  return plant ? 'Cytodiérèse : une nouvelle paroi sépare les deux cellules filles.' : 'Cytodiérèse : un étranglement coupe la cellule en deux.';
};

export const MitosisStage: React.FC<StageProps<MitosisState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<Lab>(LAB0);
  const [seen, setSeen] = useState<{ scene: number; keys: string[] }>({ scene: -1, keys: [] });
  const L = lab.scene === sceneIndex ? lab : LAB0;
  const isLab = state.mode === 'lab';

  /* -------- manipulation : les quatre phases, puis la fin chez l'animal et chez le végétal -------- */
  const labP = L.v / 20;
  const keyNow = isLab ? labKey(labP, L.plant) : null;
  const keys = seen.scene === sceneIndex ? seen.keys : [];
  const allKeys = keyNow && !keys.includes(keyNow) ? [...keys, keyNow] : keys;
  const phasesOk = ['P', 'M', 'A', 'T'].every((k) => allKeys.includes(k));
  const ok = phasesOk && allKeys.includes('Ca') && allKeys.includes('Cv');
  useEffect(() => {
    if (isLab && ok && markDone()) onInteractiveDone();
  }, [isLab, ok, markDone, onInteractiveDone]);
  const labSet = (next: Partial<Lab>) => {
    setSeen({ scene: sceneIndex, keys: allKeys });
    setLab({ ...L, ...next, scene: sceneIndex });
  };

  const controls = interactive && isLab && (
    <LabPanel
      fill={fill}
      title="Fais avancer la mitose"
      sliders={[{ key: 'v', name: 'avancée', value: L.v, min: 0, max: 100, step: 1, unit: '%', tone: 'orange', aria: 'Avancée de la mitose' }]}
      onSlide={(_, v) => labSet({ v })}
      buttons={[{ key: 'type', label: L.plant ? 'Cellule : végétale' : 'Cellule : animale', active: false }]}
      onButton={() => labSet({ plant: !L.plant })}
      result={labResult(labP, L.plant)}
      hint={
        ok
          ? 'Bravo ! P, M, A, T, puis la cytodiérèse : un étranglement chez l’animal, une nouvelle paroi chez le végétal.'
          : !phasesOk
            ? 'Fais glisser le curseur lentement : regarde chaque phase, jusqu’au bout.'
            : 'Maintenant, change de cellule et va jusqu’au bout : comment le cytoplasme se partage-t-il ?'
      }
    />
  );

  let body: React.ReactNode;
  if (state.mode === 'chromo') body = <ChromoZoom e={e} still={still} split={state.split} />;
  else if (state.mode === 'order') body = <Order e={e} still={still} />;
  else if (state.mode === 'bilan') body = <Bilan />;
  else {
    const plant = isLab ? L.plant : !!state.plant;
    let p: number;
    let op = 1;
    if (isLab) p = labP;
    else {
      const from = state.from ?? 0;
      const to = state.to ?? from;
      const dur = state.dur ?? 6;
      if (still) p = state.stillP ?? to;
      else if (to === from) p = from;
      else {
        const cyc = dur + HOLD;
        const c = e % cyc;
        p = from + (to - from) * Math.min(1, c / dur);
        op = 0.25 + 0.75 * Math.min(1, (cyc - c) / FADE, e >= cyc ? c / FADE : 1);
      }
    }
    body = (
      <g>
        <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
        <g opacity={op}>
          <Cell p={p} plant={plant} wig={still ? 0 : e * 0.9} />
          {state.marks && <Marks p={p} keys={state.marks} />}
        </g>
        <Frise p={p} />
      </g>
    );
  }

  return (
    <StageShell
      label="La mitose : une cellule à quatre chromosomes se divise en deux cellules filles identiques"
      fill={fill}
      still={still}
      bg="#E2E8F0"
      controls={controls}
      controlsHost={controlsHost}
      overlay={state.overlay === 'recap' ? <RecapMitosis /> : undefined}
    >
      {body}
      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};
