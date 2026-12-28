/**
 * Le fonctionnement d'une synapse chimique (Tle C, SVT, leçon 1, mini-leçon 6 ; même sujet en Tle D, leçon 2,
 * mini-leçon 7). Fait avec le kit partagé.
 *  - « syn » : une plaque motrice en coupe. En haut le bouton présynaptique (vésicules d'acétylcholine, canaux à
 *    Ca²⁺, transporteurs de la choline), au milieu la fente synaptique (acétylcholinestérase), en bas la fibre
 *    musculaire (récepteurs-canaux à Na⁺) et, dessous, le potentiel de la membrane postsynaptique. Une seule frise de
 *    temps (en secondes) rejoue les huit étapes : influx, entrée de Ca²⁺, exocytose, fixation, entrée de Na⁺,
 *    potentiel d'action, hydrolyse, recapture ; en entier ou une étape à la fois (rejouée en boucle). Variante
 *    « psp » : une synapse entre deux neurones, excitatrice (Na⁺ entre : PPSE) ou inhibitrice (Cl⁻ entre : PPSI) ;
 *  - « types » : les quatre jonctions (axo-axonique, axo-dendritique, axo-somatique, plaque motrice) ;
 *  - « lab » : l'élève choisit l'étape suivante parmi trois ; chaque bon choix joue l'étape.
 */
import React, { useEffect, useState } from 'react';
import type { StageProps } from '../types';
import { Arrow, Label, LabPanel, RecapCard, StageShell, Tag, TopCard } from '../parts/kit';
import { COL, T, useSceneClock, type Part } from '../parts/kitBase';

type Phase = 'idle' | 'all' | 'arrivee' | 'exocytose' | 'fixation' | 'ions' | 'depol' | 'hydrolyse' | 'recapture' | 'psp';
type PlayPhase = Exclude<Phase, 'idle' | 'ions'>;
type CardKey = 'intro' | 'types' | 'film' | 'arrivee' | 'exocytose' | 'fixation' | 'ions' | 'depol' | 'hydrolyse' | 'recapture' | 'ppse' | 'ppsi';

export interface SynapseState {
  mode: 'syn' | 'types' | 'lab';
  /** syn : ce qui est rejoué (en boucle), ou une image fixe (idle : au repos ; ions : les deux entrées d'ions). */
  phase?: Phase;
  /** psp : synapse entre neurones, excitatrice (Na⁺ entre) ou inhibitrice (Cl⁻ entre). */
  variant?: 'excit' | 'inhib';
  /** syn : les noms des parties. */
  marks?: boolean;
  card?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, purple: PURPLE, red: RED, ink: INK, muted: MUTED, amber: AMBER, sky: SKY } = COL;
const PINK = '#DB2777';
const PINK_L = '#FCE7F3';
const PRE_L = '#FEF3C7';
const SKY_L = '#E0F2FE';
const FADE = 0.4;

type Pt = [number, number];
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const ease = (u: number) => 0.5 - 0.5 * Math.cos(Math.PI * clamp01(u));
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const frac = (v: number) => v - Math.floor(v);
const mix = (p: Pt, q: Pt, u: number): Pt => [lerp(p[0], q[0], u), lerp(p[1], q[1], u)];
/** Un trajet par points : pts[0] → pts[1] → … (u de 0 à 1, chaque tronçon a la même durée). */
const along = (pts: Pt[], u: number): Pt => {
  const n = pts.length - 1;
  const s = clamp01(u) * n;
  const i = Math.min(n - 1, Math.floor(s));
  return mix(pts[i], pts[i + 1], s - i);
};
const rotate = <X,>(a: X[], r: number) => a.slice(r).concat(a.slice(0, r));

/* ------------------------------------------------------------------ La frise de temps (secondes) */

/** Les huit étapes : influx, Ca²⁺, exocytose, fixation, Na⁺, potentiel d'action, hydrolyse, recapture. */
const STEPS: [number, number][] = [
  [0, 2],
  [2, 3.6],
  [3.6, 6],
  [6, 7.4],
  [7.4, 9.2],
  [9.2, 10.8],
  [10.8, 12.8],
  [12.8, 14.8],
];
const T_END = 14.8;
const stepAt = (tau: number) => (tau >= T_END ? 7 : STEPS.findIndex(([a, b]) => tau >= a && tau < b));

const WIN: Record<PlayPhase, [number, number]> = {
  all: [0, T_END],
  arrivee: [0, 3.6],
  exocytose: [3.6, 6],
  fixation: [6, 9.2],
  depol: [7.4, 10.8],
  hydrolyse: [10.8, 12.8],
  recapture: [12.8, T_END],
  psp: [5.8, 12.4],
};
const STILL_TAU: Record<Phase, number> = {
  idle: 0,
  all: 8.6,
  arrivee: 3.0,
  exocytose: 5.3,
  fixation: 8.4,
  ions: 8.3,
  depol: 9.75,
  hydrolyse: 11.9,
  recapture: 13.9,
  psp: 9.8,
};

/* ------------------------------------------------------------------ Le dessin */

const PRE_Y = 150;
const POST_Y = 172;
const FIB_B = 214;
const BOUTON = 'M 182 -400 L 182 64 C 182 84 96 84 92 112 L 92 142 Q 92 150 100 150 L 300 150 Q 308 150 308 142 L 308 112 C 304 84 218 84 218 64 L 218 -400 Z';
const CA_X = [112, 288];
const RX = [150, 200, 250];
const UX = [172, 228];
const ENZ_X = [126, 175, 225, 274];
const ENZ_Y = 167;
const DOCK: Pt[] = [
  [160, 128],
  [200, 131],
  [240, 128],
];
const DOCK_Y = 141;
const VES_REST: Pt[] = [
  [140, 100],
  [172, 94],
  [206, 98],
  [240, 94],
  [270, 104],
  [120, 124],
  [280, 124],
];
const ACH_OFF: Pt[] = [
  [-3.2, -2.6],
  [3.2, -2.6],
  [0, 3],
];
const DIFF: Pt[] = [
  [140, 158],
  [176, 160],
  [190, 157],
  [212, 160],
  [226, 157],
  [262, 159],
];
const CA_OUT: Pt[] = [
  [100, 160],
  [112, 165],
  [122, 158],
  [278, 158],
  [288, 165],
  [300, 160],
];
const CA_IN: Pt[] = [
  [104, 141],
  [116, 137],
  [130, 143],
  [270, 143],
  [284, 137],
  [296, 141],
];
const ION_DECOR: Pt[] = [
  [52, 160],
  [70, 166],
  [44, 150],
  [322, 140],
  [340, 133],
  [356, 143],
];
const SIGN_X = [44, 82, 118, 175, 225, 282, 318, 356];
const BOUND_K = 2;

/** Potentiel de la membrane postsynaptique (mV). */
const vPost = (tau: number, neuron: boolean, inhib: boolean) => {
  if (inhib) {
    if (tau < 7.5) return -70;
    if (tau < 9.4) return -70 - 10 * ease((tau - 7.5) / 1.9);
    if (tau < 10.9) return -80;
    return -80 + 10 * ease((tau - 10.9) / 1.4);
  }
  if (neuron) {
    if (tau < 7.5) return -70;
    if (tau < 9.4) return -70 + 13 * ease((tau - 7.5) / 1.9);
    if (tau < 10.9) return -57;
    return -57 - 13 * ease((tau - 10.9) / 1.4);
  }
  // plaque motrice : dépolarisation jusqu'au seuil, puis potentiel d'action musculaire
  if (tau < 7.5) return -70;
  if (tau < 9.2) return -70 + 20 * ease((tau - 7.5) / 1.7);
  if (tau < 9.6) return -50 + 80 * ease((tau - 9.2) / 0.4);
  if (tau < 10.3) return 30 - 105 * ease((tau - 9.6) / 0.7);
  if (tau < 11.3) return -75 + 5 * ease((tau - 10.3) / 1.0);
  return -70;
};

const caPos = (k: number, tau: number): Pt => {
  const cx = CA_X[k < 3 ? 0 : 1];
  const u = ease((tau - 2.15 - 0.16 * (k % 3)) / 0.9);
  return along([CA_OUT[k], [cx, 158], [cx, 142], CA_IN[k]], u);
};

const vesFrame = (d: number, tau: number) => {
  const [x, y0] = DOCK[d];
  if (tau >= 13.9) return { x, y: y0, fuse: 0, op: clamp01((tau - 13.9) / 0.7) };
  const move = ease((tau - 3.6 - 0.12 * d) / 0.8);
  const fuse = ease((tau - 4.45 - 0.12 * d) / 0.55);
  const gone = clamp01((tau - 5.1 - 0.12 * d) / 0.6);
  return { x, y: lerp(y0, DOCK_Y, move) + 3 * fuse, fuse, op: 1 - gone };
};

const cutTime = (j: number) => {
  const d = Math.floor(j / 3);
  const k = j % 3;
  return k === BOUND_K ? 11.0 + 0.3 * d : 11.15 + 0.2 * (d * 2 + k);
};
const boundFrom = (d: number) => 7.24 + 0.15 * d;

interface MolFrame {
  ch: Pt;
  ac: Pt;
  opC: number;
  opA: number;
  split: boolean;
}

/** Une molécule d'acétylcholine (ou de neurotransmetteur) : vésicule → fente → récepteur ou fente → coupée → choline recapturée. */
const molAt = (j: number, tau: number, neuron: boolean): MolFrame | null => {
  if (tau >= 14.7) return null;
  const d = Math.floor(j / 3);
  const k = j % 3;
  const r0 = 4.75 + 0.12 * d + 0.1 * k;
  const out: Pt = [DOCK[d][0] + [-6, 6, 0][k], 155.5];
  const dest: Pt = k === BOUND_K ? [RX[d], 159.8] : DIFF[d * 2 + k];
  const r1 = 6.0 + 0.15 * d + 0.12 * k;
  let p: Pt;
  if (tau < r0) {
    const v = vesFrame(d, tau);
    p = [v.x + ACH_OFF[k][0], v.y + ACH_OFF[k][1]];
  } else if (tau < r0 + 0.7) {
    const v0 = vesFrame(d, r0);
    p = mix([v0.x + ACH_OFF[k][0], v0.y + ACH_OFF[k][1]], out, ease((tau - r0) / 0.7));
  } else if (tau < r1) p = out;
  else p = mix(out, dest, ease((tau - r1) / 1.0));

  const hc = cutTime(j);
  if (neuron) {
    const o = 1 - clamp01((tau - hc) / 0.6);
    if (o <= 0) return null;
    return { ch: p, ac: p, opC: o, opA: 0, split: false };
  }
  const s = ease((tau - hc) / 0.4);
  let ch: Pt = [p[0] - 1.6 - 3 * s, p[1]];
  const da = ease((tau - hc - 0.4) / 1.0);
  const ac: Pt = [p[0] + 2.6 + 4 * s + 6 * da, p[1] + 2 * s + 3 * da];
  const opA = tau < hc ? 1 : 1 - clamp01((tau - 13.0) / 0.6);
  const uc = 12.85 + 0.08 * j;
  let opC = 1;
  if (tau >= uc) {
    const ux = UX[ch[0] < 200 ? 0 : 1];
    ch = along([ch, [ux, 153], [ux, 138]], ease((tau - uc) / 0.9));
    opC = 1 - clamp01((tau - uc - 0.9) / 0.3);
  }
  return { ch, ac, opC, opA, split: tau >= hc };
};

/** Acétylcholine : choline (bleu) + acétate (ambre), collés tant qu'elle n'est pas hydrolysée. */
const AchGlyph: React.FC<{ x: number; y: number; op?: number }> = ({ x, y, op = 1 }) => (
  <g opacity={op}>
    <circle cx={x - 1.6} cy={y} r={2.4} fill={BLUE} stroke="#FFFFFF" strokeWidth={0.5} />
    <circle cx={x + 2.6} cy={y} r={1.6} fill={AMBER} stroke="#FFFFFF" strokeWidth={0.4} />
  </g>
);

const Vesicle: React.FC<{ x: number; y: number; fuse?: number; op?: number; neuron: boolean; dots?: boolean }> = ({ x, y, fuse = 0, op = 1, neuron, dots = true }) => {
  if (op <= 0.01) return null;
  const r = 9;
  let shape: React.ReactNode;
  if (fuse < 0.02) shape = <circle cx={x} cy={y} r={r} fill="#DBEAFE" stroke={BLUE} strokeWidth={1.1} />;
  else {
    const a = fuse * 1.9;
    const sx = x + r * Math.cos(Math.PI / 2 + a);
    const sy = y + r * Math.sin(Math.PI / 2 + a);
    const ex = x + r * Math.cos(Math.PI / 2 - a);
    const ey = y + r * Math.sin(Math.PI / 2 - a);
    const large = 2 * Math.PI - 2 * a > Math.PI ? 1 : 0;
    shape = <path d={`M ${sx} ${sy} A ${r} ${r} 0 ${large} 1 ${ex} ${ey}`} fill="#DBEAFE" stroke={BLUE} strokeWidth={1.1} />;
  }
  return (
    <g opacity={op}>
      {shape}
      {dots &&
        ACH_OFF.map(([ox, oy]) =>
          neuron ? (
            <circle key={`${ox}${oy}`} cx={x + ox} cy={y + oy} r={2.4} fill={BLUE} stroke="#FFFFFF" strokeWidth={0.5} />
          ) : (
            <AchGlyph key={`${ox}${oy}`} x={x + ox} y={y + oy} />
          ),
        )}
    </g>
  );
};

const CaChannel: React.FC<{ x: number; o: number }> = ({ x, o }) => {
  const gap = 1 + 5 * o;
  return (
    <g>
      <rect x={x - gap / 2 - 4.5} y={143.5} width={4.5} height={13} rx={1.8} fill="#DCFCE7" stroke={GREEN} strokeWidth={1} />
      <rect x={x + gap / 2} y={143.5} width={4.5} height={13} rx={1.8} fill="#DCFCE7" stroke={GREEN} strokeWidth={1} />
    </g>
  );
};

/** Récepteur-canal : site de fixation (en haut) et canal à ions (s'ouvre quand le médiateur est fixé). */
const Receptor: React.FC<{ x: number; o: number; color: string; light: string; bound: boolean }> = ({ x, o, color, light, bound }) => {
  const gap = 1 + 5 * o;
  return (
    <g>
      <rect x={x - gap / 2 - 5} y={165} width={5} height={15} rx={2} fill={light} stroke={color} strokeWidth={1} />
      <rect x={x + gap / 2} y={165} width={5} height={15} rx={2} fill={light} stroke={color} strokeWidth={1} />
      <path d={`M ${x - 7} 162 Q ${x} 167.5 ${x + 7} 162`} fill="none" stroke={bound ? BLUE : color} strokeWidth={1.5} strokeLinecap="round" />
    </g>
  );
};

/** L'acétylcholinestérase : une enzyme dont la « bouche » coupe l'acétylcholine. */
const Enzyme: React.FC<{ x: number; y: number; mouth: number; r?: number }> = ({ x, y, mouth, r = 4.5 }) => {
  const a = Math.max(0.15, mouth);
  const sx = x + r * Math.cos(-Math.PI / 2 + a / 2);
  const sy = y + r * Math.sin(-Math.PI / 2 + a / 2);
  const ex = x + r * Math.cos(-Math.PI / 2 - a / 2);
  const ey = y + r * Math.sin(-Math.PI / 2 - a / 2);
  return <path d={`M ${x} ${y} L ${sx} ${sy} A ${r} ${r} 0 1 1 ${ex} ${ey} Z`} fill={PURPLE} stroke="#FFFFFF" strokeWidth={0.6} />;
};

/** Des ions qui passent : n points sur une verticale, de y0 à y1. */
const Flow: React.FC<{ x: number; y0: number; y1: number; e: number; n: number; color: string; speed: number }> = ({ x, y0, y1, e, n, color, speed }) => (
  <g>
    {Array.from({ length: n }, (_, k) => {
      const p = frac(e * speed + k / n);
      const op = Math.min(1, p / 0.12, (1 - p) / 0.12);
      return <circle key={k} cx={x} cy={y0 + (y1 - y0) * p} r={2.8} fill={color} stroke="#FFFFFF" strokeWidth={0.7} opacity={op} />;
    })}
  </g>
);

/* ------------------------------------------------------------------ Le potentiel postsynaptique */

const GX = (tau: number) => 58 + tau * (328 / 15);
/** Plaque motrice : de −80 à +30 mV (le potentiel d'action entier) ; entre neurones : zoom de −85 à −40 mV
 *  (PPSE et PPSI sont petits : sans zoom, le PPSE semblerait toucher le seuil). */
const gyFor = (neuron: boolean) => (neuron ? (v: number) => 236 + (-40 - v) * 1.3 : (v: number) => 236 + (30 - v) * 0.46);

const Trace: React.FC<{ tau: number; neuron: boolean; inhib: boolean; op: number }> = ({ tau, neuron, inhib, op }) => {
  const GY = gyFor(neuron);
  const pts: string[] = [];
  for (let t = 0; t < tau; t += 0.04) pts.push(`${GX(t).toFixed(1)},${GY(vPost(t, neuron, inhib)).toFixed(1)}`);
  const v = vPost(tau, neuron, inhib);
  pts.push(`${GX(tau).toFixed(1)},${GY(v).toFixed(1)}`);
  const col = inhib ? PURPLE : RED;
  const top = neuron ? -40 : 30;
  return (
    <g>
      <rect x={6} y={219} width={388} height={78} rx={10} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      <text x={58} y={228.5} fontSize={9.3} fontWeight={900} fill={MUTED}>
        potentiel de la membrane postsynaptique (mV)
      </text>
      <line x1={54} y1={231} x2={54} y2={293} stroke="#94A3B8" strokeWidth={1} />
      <line x1={54} y1={GY(-50)} x2={388} y2={GY(-50)} stroke="#94A3B8" strokeWidth={0.9} strokeDasharray="3 3" />
      <text x={386} y={GY(-50) - 2.5} fontSize={9.2} fontWeight={900} fill={MUTED} textAnchor="end">
        seuil
      </text>
      <text x={50} y={GY(top) + 2} fontSize={9.2} fontWeight={900} fill={MUTED} textAnchor="end">
        {top > 0 ? `+${top}` : `−${-top}`}
      </text>
      <text x={50} y={GY(-70) + 2} fontSize={9.2} fontWeight={900} fill={MUTED} textAnchor="end">
        −70
      </text>
      <g opacity={op}>
        <polyline points={pts.join(' ')} fill="none" stroke={col} strokeWidth={1.8} strokeLinejoin="round" strokeLinecap="round" />
        <circle cx={GX(tau)} cy={GY(v)} r={2.6} fill={col} stroke="#FFFFFF" strokeWidth={0.8} />
        {!neuron && tau > 9.6 && <Label x={GX(9.6) + 8} y={GY(22)} text="potentiel d’action" color={RED} fs={9.3} anchor="start" />}
        {neuron && !inhib && tau > 8.6 && <Label x={GX(10.1)} y={GY(-57) + 15} text="PPSE" color={RED} fs={9.3} />}
        {inhib && tau > 8.6 && <Label x={GX(10.1)} y={GY(-80) - 6} text="PPSI" color={PURPLE} fs={9.3} />}
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ Légende et frise */

const Legend: React.FC<{ neuron: boolean; inhib: boolean }> = ({ neuron, inhib }) => {
  const txt = (y: number, s: string) => (
    <text x={21} y={y + 2.2} fontSize={8.1} fontWeight={900} fill={INK}>
      {s}
    </text>
  );
  return (
    <g>
      <circle cx={14} cy={53} r={2.6} fill={GREEN} />
      {txt(53, 'Ca²⁺')}
      <circle cx={14} cy={63} r={2.6} fill={inhib ? PURPLE : ORANGE} />
      {txt(63, inhib ? 'Cl⁻' : 'Na⁺')}
      {neuron ? (
        <g>
          <circle cx={14} cy={73} r={2.6} fill={BLUE} />
          {txt(73, 'neurotransmetteur')}
        </g>
      ) : (
        <g>
          <AchGlyph x={13.4} y={73} />
          {txt(73, 'acétylcholine')}
          <text x={21} y={83} fontSize={8} fontWeight={800} fill={MUTED}>
            = <tspan fill={BLUE}>choline</tspan> + <tspan fill={AMBER}>acétate</tspan>
          </text>
          <Enzyme x={14} y={93.5} mouth={0.9} r={3.6} />
          {txt(92, 'acétylcholinestérase')}
        </g>
      )}
    </g>
  );
};

const Frise: React.FC<{ cur: number; done: number }> = ({ cur, done }) => (
  <g>
    <text x={380} y={51} fontSize={9.2} fontWeight={900} fill={MUTED} textAnchor="middle">
      étapes
    </text>
    {STEPS.map((_, k) => {
      const y = 59 + k * 11.5;
      const isCur = k === cur;
      const isDone = k < done && !isCur;
      return (
        <g key={k}>
          <circle cx={380} cy={y} r={5.2} fill={isCur ? BLUE : isDone ? '#DBEAFE' : '#FFFFFF'} stroke={isCur || isDone ? BLUE : '#CBD5E1'} strokeWidth={1} />
          <text x={380} y={y + 2.2} fontSize={8.8} fontWeight={900} fill={isCur ? '#FFFFFF' : isDone ? BLUE : MUTED} textAnchor="middle">
            {k + 1}
          </text>
        </g>
      );
    })}
  </g>
);

/* ------------------------------------------------------------------ La synapse */

const Synapse: React.FC<{
  tau: number;
  e: number;
  op: number;
  neuron: boolean;
  inhib: boolean;
  marks: boolean;
  ions: boolean;
  frise: number | 'auto' | null;
}> = ({ tau, e, op, neuron, inhib, marks, ions, frise }) => {
  const v = vPost(tau, neuron, inhib);
  const step = stepAt(tau);
  const caO = ions ? 1 : ease((tau - 1.9) / 0.25) * (1 - ease((tau - 3.6) / 0.3));
  const caOp = 1 - clamp01((tau - 13.2) / 0.8);
  const ionCol = inhib ? PURPLE : ORANGE;
  const ionLight = inhib ? '#EDE9FE' : '#FFEDD5';
  const cellCol = neuron ? SKY : PINK;
  const contract = neuron ? 0 : ease((tau - 9.9) / 0.5) * (1 - ease((tau - 11.3) / 0.9));
  const rw = !neuron && tau > 9.45 && tau < 10.9 ? ((tau - 9.45) / 1.3) * 190 : -1;
  const recOpen = RX.map((_, d) => ease((tau - (7.35 + 0.1 * d)) / 0.3) * (1 - ease((tau - (10.9 + 0.3 * d)) / 0.3)));
  const bound = RX.map((_, d) => tau >= boundFrom(d) && tau < cutTime(d * 3 + BOUND_K));
  const gy = lerp(-20, 126, ease(tau / 2));
  const gOp = tau > 0.02 ? 1 - clamp01((tau - 2.0) / 0.4) : 0;
  const preRed = tau > 1.7 ? 1 - clamp01((tau - 2.6) / 0.6) : 0;
  const chew = !neuron && tau > 10.9 && tau < 12.7 ? 0.5 + 0.45 * Math.sin(e * 9) : 0.9;
  const fc = frise === null ? null : frise === 'auto' ? { cur: step, done: step } : { cur: frise - 1, done: frise };

  const plus = (x: number) => {
    if (neuron) return false;
    const dx = Math.abs(x - 200);
    if (rw >= 0 && dx > rw - 34 && dx < rw + 4) return true;
    return dx < 60 && v > -10;
  };

  let tag: React.ReactNode = null;
  if (!marks && !ions) {
    if (step === 0 && gOp > 0) tag = <Tag x={262} y={Math.max(54, Math.min(72, gy))} text="influx nerveux" color={RED} fs={9} />;
    else if (step === 1) tag = <Tag x={340} y={166} text="Ca²⁺ entre" color={GREEN} fs={9.2} />;
    else if (step === 2) tag = <Tag x={340} y={166} text="exocytose" color={BLUE} fs={9.2} />;
    else if (step === 3) tag = <Tag x={340} y={166} text="fixation" color={BLUE} fs={9} />;
    else if (step === 4) tag = <Tag x={340} y={166} text={inhib ? 'Cl⁻ entre' : 'Na⁺ entre'} color={ionCol} fs={9.2} />;
    else if (step === 5)
      tag = <Tag x={200} y={208} text={neuron ? (inhib ? 'hyperpolarisation : PPSI' : 'dépolarisation : PPSE') : 'potentiel d’action musculaire'} color={inhib ? PURPLE : RED} fs={9.2} />;
    else if (step === 6 && !neuron) tag = <Tag x={340} y={166} text="hydrolyse" color={PURPLE} fs={9.2} />;
    else if (step === 7 && !neuron) tag = <Tag x={340} y={166} text="recapture" color={BLUE} fs={9.2} />;
  }

  return (
    <g>
      {/* ions du milieu extracellulaire */}
      {ION_DECOR.map(([x, y]) => (
        <circle key={`i${x}`} cx={x} cy={y} r={2.8} fill={ionCol} stroke="#FFFFFF" strokeWidth={0.7} />
      ))}
      {/* le bouton présynaptique */}
      <path d={BOUTON} fill={PRE_L} stroke={AMBER} strokeWidth={1.6} />
      <line x1={100} y1={PRE_Y} x2={300} y2={PRE_Y} stroke={AMBER} strokeWidth={2.6} />
      {preRed > 0 && <line x1={100} y1={PRE_Y} x2={300} y2={PRE_Y} stroke={RED} strokeWidth={2.6} opacity={0.75 * preRed * op} />}
      {gOp > 0 && (
        <g opacity={gOp * op}>
          <circle cx={200} cy={gy} r={13} fill={RED} opacity={0.22} />
          <circle cx={200} cy={gy} r={6.5} fill={RED} opacity={0.5} />
        </g>
      )}
      {VES_REST.map(([x, y]) => (
        <Vesicle key={`v${x}`} x={x} y={y} neuron={neuron} />
      ))}
      {CA_X.map((x) => (
        <CaChannel key={`c${x}`} x={x} o={caO} />
      ))}
      {!neuron &&
        UX.map((x) => <rect key={`u${x}`} x={x - 4} y={144} width={8} height={12} rx={3} fill="#DBEAFE" stroke={BLUE} strokeWidth={1} />)}

      {/* l'élément postsynaptique */}
      <rect x={30} y={POST_Y} width={340} height={FIB_B - POST_Y} rx={8} fill={neuron ? SKY_L : PINK_L} />
      {!neuron &&
        Array.from({ length: 33 }, (_, k) => {
          const x0 = 40 + k * 10;
          const x = 200 + (x0 - 200) * (1 - 0.07 * contract);
          return <line key={`s${k}`} x1={x} y1={194} x2={x} y2={211} stroke="#F9A8D4" strokeWidth={1.4} />;
        })}
      {rw >= 0 && rw - 34 < 170 && (
        <g opacity={0.2 * op}>
          <rect x={Math.max(30, 200 + rw - 34)} y={173} width={Math.max(0, Math.min(370, 200 + rw + 4) - Math.max(30, 200 + rw - 34))} height={40} fill={RED} />
          <rect x={Math.max(30, 200 - rw - 4)} y={173} width={Math.max(0, Math.min(370, 200 - rw + 34) - Math.max(30, 200 - rw - 4))} height={40} fill={RED} />
        </g>
      )}
      <line x1={34} y1={POST_Y} x2={366} y2={POST_Y} stroke={cellCol} strokeWidth={2.4} strokeLinecap="round" />
      {SIGN_X.map((x) => {
        const p = plus(x);
        const big = inhib && v < -75;
        return (
          <text key={`g${x}`} x={x} y={189} fontSize={big ? 11 : 8.5} fontWeight={900} fill={p ? RED : BLUE} textAnchor="middle">
            {p ? '+' : '−'}
          </text>
        );
      })}
      {RX.map((x, d) => (
        <Receptor key={`r${x}`} x={x} o={recOpen[d]} color={ionCol} light={ionLight} bound={bound[d]} />
      ))}
      {!neuron && ENZ_X.map((x) => <Enzyme key={`z${x}`} x={x} y={ENZ_Y} mouth={chew} />)}

      {/* ce qui bouge */}
      <g opacity={op}>
        {CA_OUT.map((_, k) => {
          const [x, y] = caPos(k, ions ? 99 : tau);
          return <circle key={`ca${k}`} cx={x} cy={y} r={2.6} fill={GREEN} stroke="#FFFFFF" strokeWidth={0.7} opacity={caOp} />;
        })}
        {DOCK.map((_, d) => {
          const f = vesFrame(d, tau);
          return <Vesicle key={`d${d}`} x={f.x} y={f.y} fuse={f.fuse} op={f.op} neuron={neuron} dots={tau >= 13.9} />;
        })}
        {Array.from({ length: 9 }, (_, j) => {
          const m = molAt(j, tau, neuron);
          if (!m) return null;
          if (neuron) return <circle key={`m${j}`} cx={m.ch[0]} cy={m.ch[1]} r={2.4} fill={BLUE} stroke="#FFFFFF" strokeWidth={0.5} opacity={m.opC} />;
          if (!m.split) return <AchGlyph key={`m${j}`} x={m.ch[0] + 1.6} y={m.ch[1]} />;
          return (
            <g key={`m${j}`}>
              <circle cx={m.ch[0]} cy={m.ch[1]} r={2.4} fill={BLUE} stroke="#FFFFFF" strokeWidth={0.5} opacity={m.opC} />
              <circle cx={m.ac[0]} cy={m.ac[1]} r={1.6} fill={AMBER} stroke="#FFFFFF" strokeWidth={0.4} opacity={m.opA} />
            </g>
          );
        })}
        {RX.map((x, d) =>
          recOpen[d] > 0.4 ? <Flow key={`f${x}`} x={x} y0={157} y1={196} e={e + d * 0.31} n={3} color={ionCol} speed={0.8} /> : null,
        )}
        {ions && CA_X.map((x, i) => <Flow key={`fc${x}`} x={x} y0={166} y1={138} e={e + i * 0.4} n={3} color={GREEN} speed={0.7} />)}
      </g>

      <Trace tau={tau} neuron={neuron} inhib={inhib} op={op} />
      <Legend neuron={neuron} inhib={inhib} />
      {fc && <Frise cur={fc.cur} done={fc.done} />}

      {marks && (
        <g>
          <Label x={224} y={56} text="axone" color={AMBER} fs={9.2} anchor="start" />
          <Label x={397} y={86} text="bouton présynaptique" color={AMBER} fs={9} anchor="end" />
          <Label x={397} y={112} text="vésicule synaptique" color={BLUE} fs={9} anchor="end" />
          <Arrow x={300} y={109} dx={-12} dy={-3} color={BLUE} w={1.2} />
          <Label x={312} y={166} text="fente synaptique" color={MUTED} fs={9.3} anchor="start" />
          <Label x={200} y={195} text="récepteurs" color={ORANGE} fs={8.8} />
          <Label x={200} y={210.5} text="élément postsynaptique : fibre musculaire" color={PINK} fs={9.3} />
        </g>
      )}
      {ions && (
        <g>
          <Label x={50} y={124} text="Ca²⁺ : entre" color={GREEN} fs={8.4} />
          <Label x={50} y={136} text="dans le bouton" color={GREEN} fs={8.4} />
          <Arrow x={78} y={133} dx={22} dy={11} color={GREEN} w={1.2} />
          <Label x={200} y={208} text="Na⁺ : entre dans la fibre musculaire" color={ORANGE} fs={9.2} />
        </g>
      )}
      {tag}
    </g>
  );
};

/* ------------------------------------------------------------------ Les jonctions */

const Panel: React.FC<{ x: number; y: number; name: string; sub: string; children: React.ReactNode }> = ({ x, y, name, sub, children }) => (
  <g>
    <rect x={x} y={y} width={186} height={118} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
    {children}
    <text x={x + 93} y={y + 99} fontSize={9.5} fontWeight={900} fill={INK} textAnchor="middle">
      {name}
    </text>
    <text x={x + 93} y={y + 111} fontSize={9.3} fontWeight={800} fill={MUTED} textAnchor="middle">
      {sub}
    </text>
  </g>
);

const PreAxon: React.FC<{ pts: Pt[]; e: number; shift: number; r?: number }> = ({ pts, e, shift, r = 6 }) => {
  const u = frac(e / 2.4 + shift);
  const [dx, dy] = along(pts, u);
  const end = pts[pts.length - 1];
  return (
    <g>
      <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={AMBER} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={end[0]} cy={end[1]} r={r} fill={PRE_L} stroke={AMBER} strokeWidth={1.5} />
      <circle cx={dx} cy={dy} r={3} fill={RED} opacity={Math.min(1, u / 0.1, (1 - u) / 0.1)} />
    </g>
  );
};

const Soma: React.FC<{ x: number; y: number; r: number; dend: Pt[] }> = ({ x, y, r, dend }) => (
  <g>
    {dend.map(([dx, dy]) => (
      <line key={`${dx},${dy}`} x1={x} y1={y} x2={dx} y2={dy} stroke={SKY} strokeWidth={2.2} strokeLinecap="round" />
    ))}
    <circle cx={x} cy={y} r={r} fill={SKY_L} stroke={SKY} strokeWidth={1.5} />
    <circle cx={x} cy={y} r={r * 0.28} fill={SKY} />
  </g>
);

const Types: React.FC<{ e: number }> = ({ e }) => {
  const A: Pt = [10, 50];
  const B: Pt = [204, 50];
  const C: Pt = [10, 176];
  const D: Pt = [204, 176];
  return (
    <g>
      <Panel x={A[0]} y={A[1]} name="axo-axonique" sub="axone → axone">
        <line x1={A[0] + 16} y1={A[1] + 64} x2={A[0] + 170} y2={A[1] + 64} stroke={SKY} strokeWidth={8} strokeLinecap="round" />
        <line x1={A[0] + 16} y1={A[1] + 64} x2={A[0] + 170} y2={A[1] + 64} stroke={SKY_L} strokeWidth={5} strokeLinecap="round" />
        <PreAxon pts={[[A[0] + 14, A[1] + 16], [A[0] + 60, A[1] + 22], [A[0] + 92, A[1] + 52]]} e={e} shift={0} />
      </Panel>
      <Panel x={B[0]} y={B[1]} name="axo-dendritique" sub="axone → dendrite">
        <Soma x={B[0] + 142} y={B[1] + 56} r={15} dend={[[B[0] + 92, B[1] + 24], [B[0] + 110, B[1] + 80], [B[0] + 170, B[1] + 26], [B[0] + 172, B[1] + 80]]} />
        <PreAxon pts={[[B[0] + 14, B[1] + 66], [B[0] + 50, B[1] + 40], [B[0] + 84, B[1] + 24]]} e={e} shift={0.25} />
      </Panel>
      <Panel x={C[0]} y={C[1]} name="axo-somatique" sub="axone → corps cellulaire">
        <Soma x={C[0] + 124} y={C[1] + 50} r={17} dend={[[C[0] + 150, C[1] + 16], [C[0] + 112, C[1] + 16], [C[0] + 176, C[1] + 62], [C[0] + 140, C[1] + 82]]} />
        <PreAxon pts={[[C[0] + 14, C[1] + 20], [C[0] + 50, C[1] + 30], [C[0] + 99, C[1] + 50]]} e={e} shift={0.5} />
      </Panel>
      <Panel x={D[0]} y={D[1]} name="plaque motrice" sub="neurone → fibre musculaire">
        <rect x={D[0] + 18} y={D[1] + 56} width={150} height={24} rx={6} fill={PINK_L} stroke={PINK} strokeWidth={1.4} />
        {Array.from({ length: 18 }, (_, k) => (
          <line key={k} x1={D[0] + 26 + k * 8} y1={D[1] + 60} x2={D[0] + 26 + k * 8} y2={D[1] + 76} stroke="#F9A8D4" strokeWidth={1.3} />
        ))}
        {[66, 118].map((bx) => (
          <g key={bx}>
            <line x1={D[0] + 92} y1={D[1] + 38} x2={D[0] + bx} y2={D[1] + 50} stroke={AMBER} strokeWidth={3} strokeLinecap="round" />
            <circle cx={D[0] + bx} cy={D[1] + 51.5} r={4.5} fill={PRE_L} stroke={AMBER} strokeWidth={1.4} />
          </g>
        ))}
        <PreAxon pts={[[D[0] + 14, D[1] + 14], [D[0] + 60, D[1] + 24], [D[0] + 92, D[1] + 38], [D[0] + 92, D[1] + 50]]} e={e} shift={0.75} r={4.5} />
      </Panel>
    </g>
  );
};

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'intro':
      return [T('une synapse : la '), T('plaque motrice', PINK)];
    case 'types':
      return [T('les '), T('jonctions', BLUE), T(' entre cellules')];
    case 'film':
      return [T('électrique', RED), T(' → '), T('chimique', BLUE), T(' → '), T('électrique', RED)];
    case 'arrivee':
      return [T('1-2 · '), T('influx', RED), T(' puis entrée de '), T('Ca²⁺', GREEN)];
    case 'exocytose':
      return [T('3 · '), T('exocytose', BLUE), T(' de l’acétylcholine')];
    case 'fixation':
      return [T('4-5 · '), T('fixation', BLUE), T(' puis entrée de '), T('Na⁺', ORANGE)];
    case 'ions':
      return [T('Ca²⁺', GREEN), T(' : bouton · '), T('Na⁺', ORANGE), T(' : fibre')];
    case 'depol':
      return [T('6 · '), T('dépolarisation', RED), T(' → potentiel d’action')];
    case 'hydrolyse':
      return [T('7 · '), T('hydrolyse', PURPLE), T(' : acétate + choline')];
    case 'recapture':
      return [T('8 · '), T('recapture', BLUE), T(' de la choline')];
    case 'ppse':
      return [T('synapse excitatrice : '), T('PPSE', RED)];
    case 'ppsi':
      return [T('synapse inhibitrice : '), T('PPSI', PURPLE)];
  }
};

const RecapSyn: React.FC = () => (
  <RecapCard
    title="À retenir : la synapse chimique"
    rows={[
      ['Influx, Ca²⁺', 'les Ca²⁺ entrent dans le bouton', GREEN],
      ['Exocytose', 'l’acétylcholine est libérée dans la fente', BLUE],
      ['Fixation, Na⁺', 'les Na⁺ entrent, la fibre se dépolarise', ORANGE],
      ['Hydrolyse', 'acétylcholinestérase ; choline recapturée', PURPLE],
      ['PPSE / PPSI', 'dépolarisation / hyperpolarisation', RED],
    ]}
    formula={[T('électrique → '), T('chimique', BLUE), T(' → électrique')]}
  />
);

/* ------------------------------------------------------------------ Manipulation */

const LAB: { ok: string; yes: string; wrong: [string, string][] }[] = [
  {
    ok: 'L’influx arrive au bouton',
    yes: 'l’influx nerveux arrive au bouton présynaptique.',
    wrong: [
      ['Exocytose de l’acétylcholine', 'Pas encore : rien ne se passe au bouton tant que l’influx nerveux n’y est pas arrivé.'],
      ['Hydrolyse de l’acétylcholine', 'Pas encore : l’hydrolyse arrête le message, elle vient tout à la fin.'],
    ],
  },
  {
    ok: 'Les Ca²⁺ entrent dans le bouton',
    yes: 'les canaux à Ca²⁺ s’ouvrent, les Ca²⁺ entrent dans le bouton.',
    wrong: [
      ['Les Na⁺ entrent dans le bouton', 'Non : au bouton présynaptique, ce sont les ions Ca²⁺ qui entrent ; les Na⁺ entreront dans la fibre musculaire.'],
      ['Fixation sur les récepteurs', 'Pas encore : l’acétylcholine est encore enfermée dans les vésicules.'],
    ],
  },
  {
    ok: 'Exocytose de l’acétylcholine',
    yes: 'les vésicules libèrent l’acétylcholine dans la fente.',
    wrong: [
      ['Recapture de la choline', 'Pas encore : l’acétylcholine n’a même pas été libérée.'],
      ['L’acétylcholine passe dans le sang', 'Non : l’acétylcholine est libérée dans la fente synaptique, par exocytose.'],
    ],
  },
  {
    ok: 'Fixation sur les récepteurs',
    yes: 'l’acétylcholine se fixe sur ses récepteurs spécifiques.',
    wrong: [
      ['Hydrolyse de l’acétylcholine', 'Pas encore : l’acétylcholine doit d’abord agir, en se fixant sur ses récepteurs.'],
      ['Les Ca²⁺ entrent dans la fibre', 'Non : les Ca²⁺ sont déjà entrés, dans le bouton présynaptique. L’acétylcholine doit maintenant se fixer.'],
    ],
  },
  {
    ok: 'Les Na⁺ entrent dans la fibre',
    yes: 'les canaux à Na⁺ chimio-dépendants s’ouvrent, les Na⁺ entrent.',
    wrong: [
      ['Les Ca²⁺ entrent dans la fibre', 'Non : dans l’élément postsynaptique, ce sont les ions Na⁺ qui entrent.'],
      ['Recapture de la choline', 'Pas encore : l’acétylcholine est encore fixée, le message n’est pas passé.'],
    ],
  },
  {
    ok: 'Dépolarisation : potentiel d’action',
    yes: 'la membrane se dépolarise, un potentiel d’action musculaire naît.',
    wrong: [
      ['Hyperpolarisation : PPSI', 'Non : l’entrée de Na⁺ dépolarise la membrane ; c’est une synapse excitatrice.'],
      ['Recapture de la choline', 'Pas encore : l’acétylcholine doit d’abord être hydrolysée.'],
    ],
  },
  {
    ok: 'Hydrolyse par l’acétylcholinestérase',
    yes: 'l’acétylcholinestérase coupe l’acétylcholine en acétate et en choline.',
    wrong: [
      ['L’acétylcholine disparaît dans le sang', 'Non : l’acétylcholine ne disparaît pas toute seule ; elle est hydrolysée par l’acétylcholinestérase.'],
      ['Exocytose de l’acétylcholine', 'Déjà fait : l’acétylcholine a été libérée. Il faut maintenant arrêter le message.'],
    ],
  },
  {
    ok: 'Recapture de la choline',
    yes: 'la choline est réabsorbée par le bouton, pour refaire de l’acétylcholine.',
    wrong: [
      ['La choline entre dans la fibre', 'Non : la choline retourne dans le bouton présynaptique, pour refaire de l’acétylcholine.'],
      ['L’influx arrive au bouton', 'Pas encore : avant un nouveau message, la choline doit être récupérée.'],
    ],
  },
];

interface Lab {
  scene: number;
  done: number;
  at: number;
  msg: string;
}
const LAB0: Lab = { scene: -1, done: 0, at: 0, msg: '' };

/* ------------------------------------------------------------------ Scène */

export const SynapseStage: React.FC<StageProps<SynapseState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<Lab>(LAB0);
  const L = lab.scene === sceneIndex ? lab : LAB0;
  const isLab = state.mode === 'lab';
  const ok = isLab && L.done >= LAB.length;
  useEffect(() => {
    if (ok && markDone()) onInteractiveDone();
  }, [ok, markDone, onInteractiveDone]);

  const row = LAB[L.done];
  const pick = (key: string) => {
    if (!row) return;
    if (key === row.ok) setLab({ scene: sceneIndex, done: L.done + 1, at: e, msg: `Oui : ${row.yes}` });
    else setLab({ scene: sceneIndex, done: L.done, at: L.at, msg: row.wrong.find(([w]) => w === key)?.[1] ?? '' });
  };
  const controls = interactive && isLab && (
    <LabPanel
      fill={fill}
      title="Remets la transmission dans l’ordre"
      buttons={row ? rotate([row.ok, ...row.wrong.map(([w]) => w)], (L.done * 2) % 3).map((b) => ({ key: b, label: b, active: false })) : undefined}
      onButton={pick}
      result={L.msg || 'Choisis la première étape.'}
      hint={ok ? 'Bravo ! Le message électrique est devenu chimique dans la fente, puis de nouveau électrique dans la fibre.' : `Étapes dans l’ordre : ${L.done} sur 8.`}
    />
  );

  let body: React.ReactNode;
  if (state.mode === 'types') body = <Types e={still ? 1.3 : e} />;
  else {
    const phase: Phase = isLab ? 'idle' : (state.phase ?? 'idle');
    const neuron = phase === 'psp';
    const inhib = neuron && state.variant === 'inhib';
    let tau: number;
    let op = 1;
    if (isLab) {
      if (L.done === 0) tau = 0;
      else {
        // on s'arrête juste avant l'étape suivante (sinon son étiquette s'afficherait déjà)
        const [a, b0] = STEPS[L.done - 1];
        const b = L.done === STEPS.length ? b0 : b0 - 0.01;
        tau = still ? b : Math.min(b, a + (e - L.at));
      }
    } else if (still || phase === 'idle' || phase === 'ions') tau = STILL_TAU[phase];
    else {
      // une étape rejouée s'arrête juste avant la suivante (sinon son étiquette s'afficherait pendant la pause)
      const [a, b0] = WIN[phase];
      const b = phase === 'all' ? b0 : b0 - 0.01;
      const dur = phase === 'all' ? b - a : Math.max(3.2, (b - a) * 1.3);
      const cyc = dur + 1.4;
      const c = e % cyc;
      tau = a + (b - a) * Math.min(1, c / dur);
      op = 0.25 + 0.75 * Math.min(1, (cyc - c) / FADE, e >= cyc ? c / FADE : 1);
    }
    body = (
      <Synapse
        tau={tau}
        e={still ? 0.35 : e}
        op={op}
        neuron={neuron}
        inhib={inhib}
        marks={!!state.marks}
        ions={phase === 'ions'}
        frise={isLab ? L.done : neuron || state.marks ? null : 'auto'}
      />
    );
  }

  return (
    <StageShell
      label="La synapse chimique : bouton présynaptique, fente synaptique, fibre musculaire, et le passage du message nerveux"
      fill={fill}
      still={still}
      bg="#E2E8F0"
      controls={controls}
      controlsHost={controlsHost}
      overlay={state.overlay === 'recap' ? <RecapSyn /> : undefined}
    >
      {body}
      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};
