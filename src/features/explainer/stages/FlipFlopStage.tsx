/**
 * Verrous et bascules (LMD, SRIT L1, électronique numérique, chapitre 3, mini-leçon 2). Fait avec le kit partagé.
 *  - rs : deux portes NOR rebouclées en croix ; un fil vert épais porte 1, un fil gris porte 0 ; chaque porte répond
 *    avec un petit retard, pour voir l'information faire le tour ;
 *  - chrono : chronogrammes calculés (jamais dessinés à la main) et tracés par un curseur : verrou contre bascule D,
 *    bascule D seule, JK, diviseur par 2, remise à zéro asynchrone ;
 *  - excit : la table d'excitation de la JK, ligne par ligne ;
 *  - lab : une bascule JK que l'élève commande front par front.
 */
import React, { useEffect, useState } from 'react';
import type { StageProps } from '../types';
import { LabPanel, RecapCard, StageShell, TopCard } from '../parts/kit';
import { COL, T, ramp, useSceneClock, type Part } from '../parts/kitBase';

type CardKey = 'nor' | 'set' | 'reset' | 'interdit' | 'niveau' | 'bascule-d' | 'jk' | 'excitation' | 'diviseur' | 'clear';
type ChronoKey = 'latch' | 'd' | 'jk' | 'div' | 'clear';
type Bit = 0 | 1;

export interface FlipFlopState {
  mode: 'rs' | 'chrono' | 'excit' | 'lab';
  rs?: 'idle0' | 'idle1' | 'set' | 'reset' | 'forbid';
  chrono?: ChronoKey;
  card?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, purple: PURPLE, red: RED, ink: INK, muted: MUTED } = COL;
const OFF = '#94A3B8';

const Panel: React.FC = () => <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />;

const Txt: React.FC<{ x: number; y: number; t: string; fs?: number; c?: string; anchor?: 'start' | 'middle' | 'end'; bar?: boolean }> = ({ x, y, t, fs = 10, c = INK, anchor = 'middle', bar }) => (
  <g>
    <text x={x} y={y} fontSize={fs} fontWeight={900} fill={c} textAnchor={anchor} style={{ whiteSpace: 'pre' }}>
      {t}
    </text>
    {/* la barre d'inversion, dessinée (un seul caractère) */}
    {bar && <line x1={x - (anchor === 'end' ? fs * 0.75 : anchor === 'middle' ? fs * 0.38 : 0)} x2={x + (anchor === 'end' ? 0 : anchor === 'middle' ? fs * 0.38 : fs * 0.75)} y1={y - fs * 0.88} y2={y - fs * 0.88} stroke={c} strokeWidth={1.4} />}
  </g>
);

/* ------------------------------------------------------------------ Le verrou RS à portes NOR */

const GATE_D = 0.5; // retard d'une porte (s), ralenti pour qu'on voie
const RS_CYCLE = 9;
/** Impulsion sur S (ou R) de 1,5 s à 4 s. */
const pulse = (c: number): Bit => (c >= 1.5 && c < 4 ? 1 : 0);
const nor = (a: Bit, b: Bit): Bit => (a || b ? 0 : 1);

const rsAt = (kind: NonNullable<FlipFlopState['rs']>, c: number): { s: Bit; r: Bit; q: Bit; qb: Bit } => {
  if (kind === 'forbid') return { s: 1, r: 1, q: 0, qb: 0 };
  let q: Bit = kind === 'reset' || kind === 'idle1' ? 1 : 0;
  let qb: Bit = q ? 0 : 1;
  const inS = (t: number): Bit => (kind === 'set' ? pulse(t) : 0);
  const inR = (t: number): Bit => (kind === 'reset' ? pulse(t) : 0);
  for (let t = GATE_D; t <= c + 1e-6; t += GATE_D) {
    const nq = nor(inR(t - GATE_D), qb);
    const nqb = nor(inS(t - GATE_D), q);
    q = nq;
    qb = nqb;
  }
  return { s: inS(c), r: inR(c), q, qb };
};

const Wire: React.FC<{ d: string; v: Bit }> = ({ d, v }) => <path d={d} fill="none" stroke={v ? GREEN : OFF} strokeWidth={v ? 3.6 : 2.2} strokeLinejoin="round" strokeLinecap="round" />;

const NorGate: React.FC<{ x: number; y: number; v: Bit }> = ({ x, y, v }) => (
  <g>
    <path d={`M${x} ${y - 22} Q${x + 14} ${y} ${x} ${y + 22} Q${x + 36} ${y + 22} ${x + 56} ${y} Q${x + 36} ${y - 22} ${x} ${y - 22} Z`} fill={v ? '#DCFCE7' : '#F1F5F9'} stroke={INK} strokeWidth={1.8} />
    <circle cx={x + 60.5} cy={y} r={4} fill="#FFFFFF" stroke={INK} strokeWidth={1.6} />
    <Txt x={x + 28} y={y + 3.6} t="NOR" fs={10} />
  </g>
);

const Pin: React.FC<{ x: number; y: number; name: string; v: Bit; bar?: boolean; lamp?: boolean }> = ({ x, y, name, v, bar, lamp }) => (
  <g>
    {lamp && v === 1 && <circle cx={x} cy={y} r={19} fill="#FACC15" opacity={0.35} />}
    <circle cx={x} cy={y} r={13} fill={lamp ? (v ? '#FACC15' : '#475569') : v ? GREEN : '#E2E8F0'} stroke={INK} strokeWidth={1.4} />
    <Txt x={x} y={y + 5} t={String(v)} fs={14} c={v && lamp ? INK : v || lamp ? '#FFFFFF' : INK} />
    <Txt x={x} y={y - 18} t={name} fs={12.5} c={INK} bar={bar} />
  </g>
);

const Latch: React.FC<{ s: Bit; r: Bit; q: Bit; qb: Bit; bad?: boolean }> = ({ s, r, q, qb, bad }) => {
  const Y1 = 100;
  const Y2 = 190;
  return (
    <g>
      <Panel />
      <Wire d={`M78 ${Y1 - 11} H170`} v={r} />
      <Wire d={`M78 ${Y2 + 11} H170`} v={s} />
      {/* les deux retours en croix */}
      <Wire d={`M288 ${Y1} V130 L146 160 V${Y2 - 11} H170`} v={q} />
      <Wire d={`M288 ${Y2} V160 L146 130 V${Y1 + 11} H170`} v={qb} />
      <Wire d={`M232 ${Y1} H318`} v={q} />
      <Wire d={`M232 ${Y2} H318`} v={qb} />
      <circle cx={288} cy={Y1} r={3} fill={q ? GREEN : OFF} />
      <circle cx={288} cy={Y2} r={3} fill={qb ? GREEN : OFF} />
      <NorGate x={168} y={Y1} v={q} />
      <NorGate x={168} y={Y2} v={qb} />
      <Pin x={66} y={Y1 - 11} name="R" v={r} />
      <Pin x={66} y={Y2 + 11} name="S" v={s} />
      <Pin x={330} y={Y1} name="Q" v={q} lamp />
      <Pin x={330} y={Y2} name="Q" v={qb} bar lamp />
      <Txt x={104} y={Y1 - 20} t="Reset" fs={9.6} c={MUTED} />
      <Txt x={104} y={Y2 + 2} t="Set" fs={9.6} c={MUTED} />
      {bad && (
        <g className="sp2-pulse">
          <rect x={300} y={132} width={84} height={26} rx={7} fill={RED} />
          <Txt x={342} y={149} t="Q = Q barre !" fs={10.4} c="#FFFFFF" />
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Chronogrammes */

type Sig = (t: number) => Bit;
const clk: Sig = (t) => (t % 1 >= 0.5 ? 1 : 0);
/** Signal qui change d'état à chaque instant de la liste (il part de v0). */
const flips =
  (v0: Bit, times: number[]): Sig =>
  (t) =>
    (times.filter((x) => t >= x).length + v0) % 2 ? 1 : 0;
const SPAN = 5;
const DT = 0.01;

/** Échantillonne la sortie : next(q, t, front) à chaque pas ; renvoie un signal. */
const simulate = (q0: Bit, next: (q: Bit, t: number, edge: boolean) => Bit): Sig => {
  const out: Bit[] = [];
  let q = q0;
  for (let i = 0; i <= SPAN / DT; i++) {
    const t = i * DT;
    q = next(q, t, i > 0 && clk(t) === 1 && clk(t - DT) === 0);
    out.push(q);
  }
  return (t) => out[Math.min(out.length - 1, Math.max(0, Math.floor(t / DT + 1e-6)))];
};

const D1 = flips(0, [0.3, 0.8, 1.15, 1.35, 2.7, 3.1, 3.3, 4.75]);
const J1 = flips(0, [0.15, 1.1, 3.15]);
const K1 = flips(0, [2.15]);
const CLR1 = flips(1, [1.2, 2.8]);
const ONE: Sig = () => 1;
const Q_LATCH = simulate(0, (q, t) => (clk(t) ? D1(t) : q));
const Q_D = simulate(0, (q, t, edge) => (edge ? D1(t) : q));
const Q_JK = simulate(0, (q, t, edge) => (edge ? ((J1(t) && !q) || (!K1(t) && q) ? 1 : 0) : q));
const Q_DIV = simulate(0, (q, _t, edge) => (edge ? (q ? 0 : 1) : q));
const Q_CLR = simulate(0, (q, t, edge) => (!CLR1(t) ? 0 : edge ? 1 : q));

interface Row {
  name: string;
  bar?: boolean;
  sig: Sig;
  color: string;
}
const CHRONOS: Record<ChronoKey, Row[]> = {
  latch: [
    { name: 'horloge', sig: clk, color: INK },
    { name: 'D', sig: D1, color: ORANGE },
    { name: 'verrou', sig: Q_LATCH, color: PURPLE },
    { name: 'bascule', sig: Q_D, color: BLUE },
  ],
  d: [
    { name: 'horloge', sig: clk, color: INK },
    { name: 'D', sig: D1, color: ORANGE },
    { name: 'Q', sig: Q_D, color: BLUE },
  ],
  jk: [
    { name: 'horloge', sig: clk, color: INK },
    { name: 'J', sig: J1, color: GREEN },
    { name: 'K', sig: K1, color: RED },
    { name: 'Q', sig: Q_JK, color: BLUE },
  ],
  div: [
    { name: 'horloge', sig: clk, color: INK },
    { name: 'Q', sig: Q_DIV, color: BLUE },
  ],
  clear: [
    { name: 'horloge', sig: clk, color: INK },
    { name: 'D', sig: ONE, color: ORANGE },
    { name: 'CLR', sig: CLR1, color: RED },
    { name: 'Q', sig: Q_CLR, color: BLUE },
  ],
};

const X0 = 96;
const PER = 54; // px par période
const tx = (t: number) => X0 + t * PER;

const tracePath = (sig: Sig, t0: number, t1: number, y: number, h: number) => {
  let d = `M${tx(t0).toFixed(1)} ${y - sig(t0) * h}`;
  let v = sig(t0);
  for (let t = t0; t <= t1 + 1e-9; t += DT) {
    const n = sig(t);
    if (n !== v) {
      d += ` H${tx(t).toFixed(1)} V${y - n * h}`;
      v = n;
    }
  }
  return `${d} H${tx(t1).toFixed(1)}`;
};

const Traces: React.FC<{ rows: Row[]; cursor: number; top?: number; gap: number; edges?: boolean }> = ({ rows, cursor, top = 80, gap, edges = true }) => {
  const h = 18;
  const bottom = top + gap * (rows.length - 1) + 6;
  return (
    <g>
      {edges &&
        [0, 1, 2, 3, 4].map((k) => {
          const on = cursor >= k + 0.5;
          return (
            <g key={k} opacity={on ? 1 : 0.25}>
              <line x1={tx(k + 0.5)} y1={top - h - 5} x2={tx(k + 0.5)} y2={bottom} stroke={GREEN} strokeWidth={1.2} strokeDasharray="3 3" />
              <path d={`M${tx(k + 0.5)} ${top - h / 2 - 7} l-4 7 h8 Z`} fill={GREEN} />
            </g>
          );
        })}
      {rows.map((r, i) => {
        const y = top + gap * i;
        const input = i < rows.length - 1 && r.color !== PURPLE;
        return (
          <g key={r.name}>
            <Txt x={X0 - 8} y={y - 5} t={r.name} fs={r.name.length > 4 ? 10 : 12.5} c={r.color} anchor="end" bar={false} />
            {r.name === 'CLR' && <line x1={X0 - 33} x2={X0 - 8} y1={y - 17} y2={y - 17} stroke={r.color} strokeWidth={1.4} />}
            <line x1={X0} y1={y} x2={tx(SPAN)} y2={y} stroke="#E2E8F0" strokeWidth={1} />
            {input && <path d={tracePath(r.sig, 0, SPAN, y, h)} fill="none" stroke={r.color} strokeWidth={1.4} opacity={0.22} />}
            {cursor > 0.01 && <path d={tracePath(r.sig, 0, cursor, y, h)} fill="none" stroke={r.color} strokeWidth={2.6} strokeLinejoin="round" />}
          </g>
        );
      })}
      {cursor < SPAN - 0.01 && <line x1={tx(cursor)} y1={top - h - 6} x2={tx(cursor)} y2={bottom} stroke={MUTED} strokeWidth={1.4} />}
    </g>
  );
};

const JK_MODES = ['mise à 1', 'mémoire', 'mise à 0', 'inverse', 'inverse'];

const Chrono: React.FC<{ kind: ChronoKey; cursor: number }> = ({ kind, cursor }) => {
  const rows = CHRONOS[kind];
  const gap = rows.length === 4 ? 38 : rows.length === 3 ? 48 : 62;
  const top = 86;
  const yLast = top + gap * (rows.length - 1);
  return (
    <g>
      <Panel />
      <Traces rows={rows} cursor={cursor} gap={gap} top={top} />
      {kind === 'latch' && (
        <Txt x={230} y={yLast + 24} t="verrou : pendant tout l’état 1    bascule : au front seulement" fs={9.4} c={MUTED} />
      )}
      {kind === 'd' &&
        [0, 1, 2, 3, 4].map((k) => {
          if (cursor < k + 0.5) return null;
          const v = D1(k + 0.5);
          return (
            <g key={k}>
              <circle cx={tx(k + 0.5)} cy={top + gap - v * 18} r={4.6} fill={ORANGE} stroke="#FFFFFF" strokeWidth={1.4} />
              <Txt x={tx(k + 0.5)} y={yLast + 24} t={`Q = ${v}`} fs={11} c={BLUE} />
            </g>
          );
        })}
      {kind === 'jk' && JK_MODES.map((m, k) => (cursor >= k + 0.5 ? <Txt key={k} x={tx(k + 0.5)} y={yLast + 24} t={m} fs={9.6} c={BLUE} /> : null))}
      {kind === 'div' && cursor > 4.4 && (
        <g className="sp2-fade">
          <path d={`M${tx(0.5)} ${top + 14} v6 H${tx(1.5)} v-6`} fill="none" stroke={INK} strokeWidth={1.6} />
          <Txt x={tx(1)} y={top + 33} t="T" fs={12} />
          <path d={`M${tx(0.5)} ${yLast + 12} v6 H${tx(2.5)} v-6`} fill="none" stroke={BLUE} strokeWidth={1.6} />
          <Txt x={tx(1.5)} y={yLast + 33} t="2 × T" fs={12} c={BLUE} />
          <Txt x={tx(3.8)} y={yLast + 33} t="fréquence ÷ 2" fs={12} c={GREEN} />
        </g>
      )}
      {kind === 'clear' && (
        <g>
          {cursor >= 1.2 && <Txt x={tx(1.2) + 3} y={yLast + 24} t="0 tout de suite" fs={9.8} c={RED} anchor="start" />}
          {cursor >= 3.5 && <Txt x={tx(3.5) - 2} y={yLast + 24} t="au front : Q = D" fs={9.8} c={BLUE} anchor="start" />}
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Table d'excitation de la JK */

const EXC: [string, string, string, string][] = [
  ['0 → 0', '0', 'X', 'mémoire, ou mise à 0'],
  ['0 → 1', '1', 'X', 'mise à 1, ou inverse'],
  ['1 → 0', 'X', '1', 'mise à 0, ou inverse'],
  ['1 → 1', 'X', '0', 'mémoire, ou mise à 1'],
];
const Excit: React.FC<{ e: number }> = ({ e }) => (
  <g>
    <Panel />
    <rect x={30} y={60} width={340} height={26} rx={7} fill={INK} />
    <Txt x={82} y={78} t="Q doit faire" fs={11} c="#FFFFFF" />
    <Txt x={156} y={78} t="J" fs={13} c="#86EFAC" />
    <Txt x={196} y={78} t="K" fs={13} c="#FCA5A5" />
    <Txt x={294} y={78} t="car deux façons d’y arriver" fs={10.4} c="#FFFFFF" />
    {EXC.map(([q, j, k, why], i) => (
      <g key={q} opacity={ramp(e, 0.6 + i * 2.6, 1.2 + i * 2.6)}>
        <rect x={30} y={91 + i * 29} width={340} height={26} rx={7} fill={i < 2 ? '#F0FDF4' : '#FEF2F2'} />
        <Txt x={82} y={109 + i * 29} t={q} fs={13} />
        <Txt x={156} y={109 + i * 29} t={j} fs={14} c={j === 'X' ? OFF : GREEN} />
        <Txt x={196} y={109 + i * 29} t={k} fs={14} c={k === 'X' ? OFF : RED} />
        <Txt x={294} y={108 + i * 29} t={why} fs={10.4} c={MUTED} />
      </g>
    ))}
    <g opacity={ramp(e, 11, 11.6)}>
      <Txt x={200} y={227} t="X = 0 ou 1, au choix.   Q vaut 0 : J décide.   Q vaut 1 : K décide." fs={10} c={INK} />
    </g>
  </g>
);

/* ------------------------------------------------------------------ Le laboratoire : une bascule JK */

interface Step {
  j: Bit;
  k: Bit;
  q: Bit;
}
interface Lab {
  scene: number;
  j: Bit;
  k: Bit;
  q0: Bit;
  hist: Step[];
  seen: string[];
}
const LAB0: Lab = { scene: -1, j: 0, k: 0, q0: 0, hist: [], seen: [] };
const MODES = ['mémoire', 'mise à 1', 'mise à 0', 'inverse'];
const modeOf = (j: Bit, k: Bit) => MODES[j ? (k ? 3 : 1) : k ? 2 : 0];
const KEEP = 4;

const LabView: React.FC<{ L: Lab }> = ({ L }) => {
  const q: Bit = L.hist.length ? L.hist[L.hist.length - 1].q : L.q0;
  const shown = L.hist.slice(-KEEP);
  const before: Bit = L.hist.length > KEEP ? L.hist[L.hist.length - KEEP - 1].q : L.q0;
  const n = shown.length;
  const at = (f: (s: Step) => Bit, live: Bit): Sig => (t) => (Math.floor(t) < n ? f(shown[Math.floor(t)]) : live);
  const qSig: Sig = (t) => {
    const i = Math.floor(t);
    const prev = i === 0 ? before : i - 1 < n ? shown[i - 1].q : q;
    return i < n && t % 1 >= 0.5 ? shown[i].q : prev;
  };
  const end = Math.min(SPAN, n + 0.45);
  const rows: Row[] = [
    { name: 'J', sig: at((s) => s.j, L.j), color: GREEN },
    { name: 'K', sig: at((s) => s.k, L.k), color: RED },
    { name: 'Q', sig: qSig, color: BLUE },
  ];
  return (
    <g>
      <Panel />
      {/* le symbole de la bascule */}
      <rect x={150} y={58} width={92} height={62} rx={5} fill="#EFF6FF" stroke={INK} strokeWidth={1.8} />
      <Wire d="M112 72 H150" v={L.j} />
      <Wire d="M112 106 H150" v={L.k} />
      <path d="M112 89 H150" stroke={INK} strokeWidth={2} />
      <path d="M150 83 L160 89 L150 95" fill="none" stroke={INK} strokeWidth={1.8} />
      <Wire d="M242 76 H280" v={q} />
      <Wire d="M242 104 H280" v={q ? 0 : 1} />
      <Txt x={160} y={76} t="J" fs={12} c={GREEN} anchor="start" />
      <Txt x={160} y={112} t="K" fs={12} c={RED} anchor="start" />
      <Txt x={232} y={80} t="Q" fs={12} c={BLUE} anchor="end" />
      <Txt x={228} y={109} t="Q" fs={12} c={BLUE} bar />
      <Txt x={104} y={76} t={String(L.j)} fs={13} c={GREEN} anchor="end" />
      <Txt x={104} y={110} t={String(L.k)} fs={13} c={RED} anchor="end" />
      <Txt x={106} y={93} t="horloge" fs={9.6} c={MUTED} anchor="end" />
      <circle cx={296} cy={76} r={13} fill={q ? '#FACC15' : '#475569'} stroke={INK} strokeWidth={1.4} />
      <Txt x={296} y={81} t={String(q)} fs={14} c={q ? INK : '#FFFFFF'} />
      {/* l'histoire des derniers fronts */}
      {shown.map((s, i) => (
        <g key={i}>
          <line x1={tx(i + 0.5)} y1={128} x2={tx(i + 0.5)} y2={222} stroke={GREEN} strokeWidth={1.2} strokeDasharray="3 3" />
          <Txt x={tx(i + 0.5)} y={234} t={modeOf(s.j, s.k)} fs={9.6} c={i === n - 1 ? BLUE : MUTED} />
        </g>
      ))}
      <Traces rows={rows} cursor={end} top={150} gap={34} edges={false} />
    </g>
  );
};

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'nor':
      return [T('NOR : sort 1 si '), T('ses deux entrées sont à 0', BLUE)];
    case 'set':
      return [T('S = 1', GREEN), T(' met Q à 1, et Q '), T('reste', ORANGE)];
    case 'reset':
      return [T('R = 1', RED), T(' remet Q à 0, et Q '), T('reste', ORANGE)];
    case 'interdit':
      return [T('S = R = 1 : '), T('état interdit', RED)];
    case 'niveau':
      return [T('verrou : niveau', PURPLE), T('   |   '), T('bascule : front', BLUE)];
    case 'bascule-d':
      return [T('au front : '), T('Q recopie D', BLUE)];
    case 'jk':
      return [T('J', GREEN), T(' met à 1, '), T('K', RED), T(' met à 0, les deux : '), T('inverse', BLUE)];
    case 'excitation':
      return [T('table d’excitation de la '), T('JK', BLUE)];
    case 'diviseur':
      return [T('D reliée à Q barre : '), T('diviseur par 2', GREEN)];
    case 'clear':
      return [T('Clear', RED), T(' n’attend pas l’horloge')];
  }
};

const RecapFlip: React.FC = () => (
  <RecapCard
    title="À retenir : verrous et bascules"
    rows={[
      ['Verrou RS', 'S met à 1, R met à 0, (0, 0) garde', GREEN],
      ['Horloge', 'verrou : niveau ; bascule : front', PURPLE],
      ['Bascule D', 'recopie D au front', ORANGE],
      ['Bascule JK', 'J = K = 1 : elle s’inverse', BLUE],
      ['Preset, Clear', 'agissent sans attendre l’horloge', RED],
    ]}
    formula={[T('D = Q barre : fréquence ÷ 2', GREEN)]}
  />
);

/* ------------------------------------------------------------------ Scène */

export const FlipFlopStage: React.FC<StageProps<FlipFlopState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<Lab>(LAB0);
  const L = lab.scene === sceneIndex ? lab : LAB0;
  const isLab = state.mode === 'lab';

  const rsC = still ? 6 : e % RS_CYCLE;
  const kind = state.rs ?? 'idle0';
  const rs = rsAt(kind, rsC);
  // le curseur parcourt le chronogramme en 8,5 s, puis reste 3,5 s au bout
  const cc = still ? 12 : e % 12;
  const cursor = Math.min(SPAN, Math.max(0, (cc - 0.4) * (SPAN / 8.5)));

  const ok = L.seen.length === 4;
  useEffect(() => {
    if (isLab && ok && markDone()) onInteractiveDone();
  }, [isLab, ok, markDone, onInteractiveDone]);
  const press = (key: string) => {
    if (key === 'j') setLab({ ...L, scene: sceneIndex, j: L.j ? 0 : 1 });
    else if (key === 'k') setLab({ ...L, scene: sceneIndex, k: L.k ? 0 : 1 });
    else {
      const q: Bit = L.hist.length ? L.hist[L.hist.length - 1].q : L.q0;
      const nq: Bit = (L.j && !q) || (!L.k && q) ? 1 : 0;
      const m = modeOf(L.j, L.k);
      setLab({ ...L, scene: sceneIndex, hist: [...L.hist, { j: L.j, k: L.k, q: nq }], seen: L.seen.includes(m) ? L.seen : [...L.seen, m] });
    }
  };
  const left = MODES.filter((m) => !L.seen.includes(m));

  const controls = interactive && isLab && (
    <LabPanel
      fill={fill}
      title="Commande la bascule JK"
      buttons={[
        { key: 'j', label: `J = ${L.j}`, active: !!L.j },
        { key: 'k', label: `K = ${L.k}`, active: !!L.k },
        { key: 'h', label: 'Front d’horloge ↑', active: false },
      ]}
      onButton={press}
      result={L.hist.length ? `Dernier front : ${modeOf(L.hist[L.hist.length - 1].j, L.hist[L.hist.length - 1].k)}, Q = ${L.hist[L.hist.length - 1].q}` : 'Change J et K : Q ne bouge pas tant que l’horloge ne donne pas de front.'}
      hint={ok ? 'Bravo ! Tu as obtenu les quatre comportements de la JK.' : `Il te reste à obtenir : ${left.join(', ')}.`}
    />
  );

  return (
    <StageShell label="Verrous et bascules" fill={fill} still={still} bg="#E2E8F0" controls={controls} controlsHost={controlsHost} overlay={state.overlay === 'recap' ? <RecapFlip /> : undefined}>
      {state.mode === 'rs' && <Latch {...rs} bad={kind === 'forbid'} />}
      {state.mode === 'chrono' && <Chrono kind={state.chrono ?? 'd'} cursor={cursor} />}
      {state.mode === 'excit' && <Excit e={e} />}
      {isLab && <LabView L={L} />}
      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};
