/**
 * Le fonctionnement de la pile de Daniell (1re C/D, chimie, leçon 8 « Classification quantitative », mini-leçon 2).
 * Fait avec le kit partagé.
 * Décors :
 *  - « bench » : deux béchers reliés par un pont salin ; à gauche une lame de zinc dans le sulfate de zinc, à
 *    droite une lame de cuivre dans le sulfate de cuivre (bleu) ; le circuit extérieur avec une lampe. Quand la pile
 *    débite : les électrons vont du zinc vers le cuivre dans les fils, des ions Zn²⁺ quittent la lame de zinc (qui
 *    s'amincit), des ions Cu²⁺ viennent se déposer sur la lame de cuivre (qui grossit, dépôt brun-rouge) et la
 *    solution bleue pâlit ; rejoué toutes les 14 s. Option « cuag » : la pile cuivre-argent du cours ;
 *  - « zoom » : tout près des deux lames : un atome de zinc laisse 2 électrons et part en ion Zn²⁺ ; un ion Cu²⁺
 *    capte 2 électrons et devient un atome de cuivre ;
 *  - « bilan » : les deux demi-équations, les 2 e⁻ qui se compensent, l'équation-bilan ;
 *  - « lab » : l'élève ferme ou ouvre le circuit et choisit la pile.
 */
import React, { useEffect, useState } from 'react';
import type { StageProps } from '../types';
import { LabPanel, RecapCard, StageShell, Tag, TopCard } from '../parts/kit';
import { COL, T, textW, useSceneClock, type Part } from '../parts/kitBase';

type CardKey = 'pile' | 'electrons' | 'oxydation' | 'reduction' | 'poles' | 'bilan' | 'masses' | 'piege' | 'notation' | 'argent';
type Pair = 'daniell' | 'cuag';

export interface DaniellState {
  mode: 'bench' | 'zoom' | 'bilan' | 'lab';
  pair?: Pair;
  /** bench : la pile ne débite pas encore (circuit ouvert). */
  open?: boolean;
  /** bench : les étiquettes « pôle − » / « pôle + ». */
  poles?: boolean;
  /** bench : masses et concentrations (flèches). */
  masses?: boolean;
  /** zoom : seulement le côté zinc ou le côté cuivre. */
  side?: 'neg' | 'pos';
  card?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, purple: PURPLE, red: RED, ink: INK, muted: MUTED } = COL;
const CYCLE = 14;
const FADE = 0.4;
const RATE = 1.2; // s entre deux ions
const rnd = (i: number, salt: number) => {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

interface Electrode {
  metal: string;
  ion: string;
  charge: string;
  plate: string;
  plateEdge: string;
  ionCol: string;
  sol: string;
  /** la solution est colorée par ses ions (bleu du cuivre II). */
  tinted: boolean;
  solName: string;
  pot?: string;
}
const ZN: Electrode = { metal: 'Zn', ion: 'Zn²⁺', charge: '2+', plate: '#A1A1AA', plateEdge: '#52525B', ionCol: '#71717A', sol: '#F1F5F9', tinted: false, solName: 'sulfate de zinc' };
const CU: Electrode = { metal: 'Cu', ion: 'Cu²⁺', charge: '2+', plate: '#C2410C', plateEdge: '#7C2D12', ionCol: BLUE, sol: '#60A5FA', tinted: true, solName: 'sulfate de cuivre' };
const AG: Electrode = { metal: 'Ag', ion: 'Ag⁺', charge: '+', plate: '#E2E8F0', plateEdge: '#64748B', ionCol: '#94A3B8', sol: '#F8FAFC', tinted: false, solName: 'nitrate d’argent' };
const PAIRS: Record<Pair, { neg: Electrode; pos: Electrode }> = {
  daniell: { neg: ZN, pos: CU },
  cuag: { neg: { ...CU, pot: '0,34 V' }, pos: { ...AG, pot: '0,80 V' } },
};

/* ------------------------------------------------------------------ Géométrie du banc */

const LB = { x0: 30, x1: 170 }; // bécher de gauche
const RB = { x0: 230, x1: 370 }; // bécher de droite
const RIM = 122;
const SURF = 140;
const BOT = 228;
const NX = 69; // lame de gauche (centre)
const PX = 331; // lame de droite (centre)
const PT = 100; // haut des lames
const PBOT = 212;
const WY = 66; // fil du haut
const LAMP = 200;
const N0_NEG = 5;
const N0_POS = 13;

type Pt = [number, number];
const WIRE: Pt[] = [
  [NX, PT],
  [NX, WY],
  [PX, WY],
  [PX, PT],
];
const WIRE_LEN = WIRE.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - WIRE[i][0], q[1] - WIRE[i][1]), 0);
const wireAt = (d: number): Pt => {
  let rest = d;
  for (let i = 1; i < WIRE.length; i++) {
    const l = Math.hypot(WIRE[i][0] - WIRE[i - 1][0], WIRE[i][1] - WIRE[i - 1][1]);
    if (rest <= l) return [WIRE[i - 1][0] + ((WIRE[i][0] - WIRE[i - 1][0]) * rest) / l, WIRE[i - 1][1] + ((WIRE[i][1] - WIRE[i - 1][1]) * rest) / l];
    rest -= l;
  }
  return WIRE[WIRE.length - 1];
};

const Ion: React.FC<{ x: number; y: number; el: Electrode; op?: number }> = ({ x, y, el, op = 1 }) => (
  <g opacity={op}>
    <circle cx={x} cy={y} r={6} fill={el.ionCol} stroke="#FFFFFF" strokeWidth={0.8} />
    <text x={x} y={y + 2} fontSize={5.9} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
      {el.charge}
    </text>
  </g>
);

const smooth = (v: number) => {
  const c = Math.max(0, Math.min(1, v));
  return c * c * (3 - 2 * c);
};

/** La pile, après `t` secondes de fonctionnement (`on` : le circuit est fermé). */
const Bench: React.FC<{ t: number; on: boolean; e: number; pair: Pair; poles?: boolean; masses?: boolean }> = ({ t, on, e, pair, poles, masses }) => {
  const { neg, pos } = PAIRS[pair];
  const p = Math.min(1, t / (CYCLE - 1));
  const wNeg = 14 - 5 * p;
  const dep = 4.5 * p;
  const nEmitted = Math.min(10, Math.floor(Math.max(0, t - 0.4) / RATE) + (t > 0.4 ? 1 : 0));
  const nDeposed = Math.min(N0_POS - 2, Math.floor(Math.max(0, t - 0.8) / RATE) + (t > 0.8 ? 1 : 0));
  // couleur de la solution bleue : plus ou moins d'ions cuivre II
  const negTint = neg.tinted ? 0.35 + 0.35 * p : 0.6;
  const posTint = pos.tinted ? 0.7 - 0.4 * p : 0.6;
  const beaker = (b: { x0: number; x1: number }, el: Electrode, tint: number) => (
    <g>
      <rect x={b.x0} y={SURF} width={b.x1 - b.x0} height={BOT - SURF} fill={el.sol} opacity={el.tinted ? tint : 0.9} />
      <path d={`M${b.x0} ${RIM} L${b.x0} ${BOT} L${b.x1} ${BOT} L${b.x1} ${RIM}`} fill="none" stroke="#64748B" strokeWidth={2} />
      <text x={(b.x0 + b.x1) / 2} y={BOT - 5} fontSize={9.3} fontWeight={900} fill={el.tinted ? '#1E3A8A' : MUTED} textAnchor="middle">
        {el.solName}
      </text>
    </g>
  );
  // électrons dans les fils (du pôle − vers le pôle +)
  const dots: Pt[] = [];
  const off = on ? (e * 34) % 20 : 0;
  for (let d = off; d < WIRE_LEN; d += 20) dots.push(wireAt(d));
  return (
    <g>
      <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      {beaker(LB, neg, negTint)}
      {beaker(RB, pos, posTint)}
      {/* le pont salin */}
      <path d="M156 178 L156 104 L244 104 L244 178" fill="none" stroke="#94A3B8" strokeWidth={13} strokeLinejoin="round" />
      <path d="M156 178 L156 104 L244 104 L244 178" fill="none" stroke="#F1F5F9" strokeWidth={10} strokeLinejoin="round" />
      <text x={200} y={121} fontSize={9.3} fontWeight={900} fill={MUTED} textAnchor="middle">
        pont salin
      </text>
      {/* ions de la solution de gauche : ceux du début + ceux qui sortent de la lame */}
      {Array.from({ length: N0_NEG + nEmitted }, (_, k) => {
        const tx = 88 + rnd(k, 1) * 54;
        const ty = 150 + rnd(k, 2) * 62;
        if (k < N0_NEG) return <Ion key={k} x={tx} y={ty} el={neg} />;
        const age = t - 0.4 - (k - N0_NEG) * RATE;
        const a = smooth(age / 2.2);
        const sy = 150 + rnd(k, 3) * 55;
        return <Ion key={k} x={NX + wNeg / 2 + 6 + (tx - NX - wNeg / 2 - 6) * a} y={sy + (ty - sy) * a} el={neg} />;
      })}
      {/* ions de la solution de droite : ils viennent un à un se déposer sur la lame */}
      {Array.from({ length: N0_POS }, (_, k) => {
        const tx = 258 + rnd(k, 4) * 56;
        const ty = 150 + rnd(k, 5) * 62;
        if (k >= nDeposed) return <Ion key={k} x={tx} y={ty} el={pos} />;
        const age = t - 0.8 - k * RATE;
        const a = smooth(age / 1.6);
        const ex = PX - 7 - dep - 6;
        return <Ion key={k} x={tx + (ex - tx) * a} y={ty} el={pos} op={age > 1.6 ? 0 : 1} />;
      })}
      {/* les lames */}
      <rect x={NX - wNeg / 2} y={PT} width={wNeg} height={PBOT - PT} fill={neg.plate} stroke={neg.plateEdge} strokeWidth={1} />
      {p > 0.05 && (
        <path
          d={Array.from({ length: 9 }, (_, k) => `M${NX + wNeg / 2} ${SURF + 8 + k * 7.5} l-1.6 2.5 l1.6 2.5`).join(' ')}
          fill="none"
          stroke={neg.plateEdge}
          strokeWidth={0.8}
          opacity={Math.min(1, p * 3)}
        />
      )}
      <rect x={PX - 7} y={PT} width={14} height={PBOT - PT} fill={pos.plate} stroke={pos.plateEdge} strokeWidth={1} />
      {dep > 0.2 && (
        <g>
          <rect x={PX - 7 - dep} y={SURF + 2} width={dep} height={PBOT - SURF - 2} fill={pair === 'daniell' ? '#9A3412' : '#64748B'} />
          <rect x={PX + 7} y={SURF + 2} width={dep} height={PBOT - SURF - 2} fill={pair === 'daniell' ? '#9A3412' : '#64748B'} />
        </g>
      )}
      <text x={NX} y={PT - 5} fontSize={9.2} fontWeight={900} fill={INK} textAnchor="middle" transform={`translate(-14 0)`}>
        {neg.metal}
      </text>
      <text x={PX} y={PT - 5} fontSize={9.2} fontWeight={900} fill={INK} textAnchor="middle" transform={`translate(14 0)`}>
        {pos.metal}
      </text>
      {neg.pot && (
        <text x={(LB.x0 + LB.x1) / 2 + 15} y={RIM - 6} fontSize={9} fontWeight={900} fill={MUTED} textAnchor="middle">
          {`${neg.ion}/${neg.metal} : ${neg.pot}`}
        </text>
      )}
      {pos.pot && (
        <text x={(RB.x0 + RB.x1) / 2 - 14} y={RIM - 6} fontSize={9} fontWeight={900} fill={MUTED} textAnchor="middle">
          {`${pos.ion}/${pos.metal} : ${pos.pot}`}
        </text>
      )}
      {/* le circuit extérieur et la lampe */}
      <polyline points={WIRE.map((q) => q.join(',')).join(' ')} fill="none" stroke="#475569" strokeWidth={2} strokeLinejoin="round" />
      {dots.map((q, k) => (
        <circle key={k} cx={q[0]} cy={q[1]} r={2.8} fill={BLUE} stroke="#FFFFFF" strokeWidth={0.7} />
      ))}
      {on && <circle cx={LAMP} cy={WY} r={17} fill="#FDE047" opacity={0.45} />}
      <circle cx={LAMP} cy={WY} r={9} fill={on ? '#FEF08A' : '#FFFFFF'} stroke={INK} strokeWidth={1.6} />
      <path d={`M${LAMP - 6.4} ${WY - 6.4} L${LAMP + 6.4} ${WY + 6.4} M${LAMP - 6.4} ${WY + 6.4} L${LAMP + 6.4} ${WY - 6.4}`} stroke={INK} strokeWidth={1.4} />
      {on && (
        <g>
          <text x={128} y={WY - 6} fontSize={9.3} fontWeight={900} fill={BLUE} textAnchor="middle">
            électrons →
          </text>
        </g>
      )}
      {/* les pôles */}
      <text x={NX - 12} y={WY + 16} fontSize={13} fontWeight={900} fill={BLUE} textAnchor="middle">
        −
      </text>
      <text x={PX + 12} y={WY + 16} fontSize={12} fontWeight={900} fill={RED} textAnchor="middle">
        +
      </text>
      {poles && (
        <g className="sp2-fade">
          <Tag x={NX + 42} y={WY + 22} text="pôle − : oxydation" color={BLUE} fs={9.3} />
          <Tag x={PX - 42} y={WY + 22} text="pôle + : réduction" color={RED} fs={9.3} />
        </g>
      )}
      {masses && (
        <g className="sp2-fade">
          <Tag x={100} y={SURF - 8} text={`lame : masse ↓   ${neg.ion} ↑`} color={PURPLE} fs={9.3} />
          <Tag x={300} y={SURF - 8} text={`lame : masse ↑   ${pos.ion} ↓`} color={ORANGE} fs={9.3} />
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Tout près des lames */

const ZCYC = 4.5;
const Zoom: React.FC<{ e: number; still?: boolean; side?: 'neg' | 'pos' }> = ({ e, still, side }) => {
  const c = still ? 1.7 : e % ZCYC;
  const a = smooth((c - 0.6) / 2.2);
  const lattice = (x0: number, col: string, edge: string, skip?: [number, number]) =>
    Array.from({ length: 5 }, (_, r) =>
      Array.from({ length: 3 }, (_, k) => {
        if (skip && skip[0] === r && skip[1] === k) return null;
        return <circle key={`${r}-${k}`} cx={x0 + k * 15} cy={92 + r * 26} r={6.5} fill={col} stroke={edge} strokeWidth={1} />;
      }),
    );
  const showNeg = side !== 'pos';
  const showPos = side !== 'neg';
  // côté zinc : l'atome (rangée 2, colonne de droite) part en ion ; ses 2 électrons montent dans la lame
  const zx = 58 + 30 + a * 70;
  const zy = 92 + 2 * 26;
  // côté cuivre : un ion arrive, capte 2 électrons et prend la place vide
  const cx = 342 - 30 - (1 - a) * 70;
  const cy = 92 + 2 * 26;
  return (
    <g>
      <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      {!side && <line x1={200} y1={58} x2={200} y2={232} stroke="#E2E8F0" strokeWidth={1.4} strokeDasharray="4 3" />}
      {showNeg && (
        // un seul côté : on le centre dans le cadre
        <g transform={side ? 'translate(96 0)' : undefined}>
          <rect x={14} y={58} width={180} height={174} rx={8} fill="#F1F5F9" opacity={0.6} />
          <rect x={14} y={58} width={82} height={174} fill="#E4E4E7" />
          {lattice(58, '#A1A1AA', '#52525B', [2, 2])}
          {/* les 2 électrons laissés dans le métal */}
          {[0, 1].map((k) => (
            <circle key={k} cx={88 - 6 + k * 12 - a * 20} cy={zy - a * (50 + k * 12)} r={3} fill={BLUE} stroke="#FFFFFF" strokeWidth={0.7} />
          ))}
          <g>
            <circle cx={zx} cy={zy} r={a > 0.15 ? 7.5 : 6.5} fill={a > 0.15 ? '#71717A' : '#A1A1AA'} stroke="#52525B" strokeWidth={1} />
            {a > 0.15 && (
              <text x={zx} y={zy + 2.5} fontSize={9.3} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
                2+
              </text>
            )}
          </g>
          <text x={55} y={70} fontSize={9.2} fontWeight={900} fill={INK} textAnchor="middle">
            lame de zinc
          </text>
          <text x={150} y={70} fontSize={9.2} fontWeight={900} fill={MUTED} textAnchor="middle">
            solution
          </text>
          <Tag x={104} y={222} text="Zn → Zn²⁺ + 2 e⁻ : oxydation" color={PURPLE} fs={9.3} />
        </g>
      )}
      {showPos && (
        <g transform={side ? 'translate(-96 0)' : undefined}>
          <rect x={206} y={58} width={180} height={174} rx={8} fill="#DBEAFE" opacity={0.6} />
          <rect x={304} y={58} width={82} height={174} fill="#FED7AA" />
          {lattice(312, '#C2410C', '#7C2D12', a < 0.98 ? [2, 0] : undefined)}
          {/* 2 électrons qui descendent dans la lame vers la surface */}
          {a < 0.95 &&
            [0, 1].map((k) => (
              <circle key={k} cx={318 + k * 10 - a * 10} cy={zy - 60 + a * (60 - k * 8)} r={3} fill={BLUE} stroke="#FFFFFF" strokeWidth={0.7} opacity={a < 0.9 ? 1 : (0.95 - a) * 20} />
            ))}
          <g>
            <circle cx={cx} cy={cy} r={a < 0.9 ? 7.5 : 6.5} fill={a < 0.9 ? BLUE : '#C2410C'} stroke={a < 0.9 ? '#1E3A8A' : '#7C2D12'} strokeWidth={1} />
            {a < 0.9 && (
              <text x={cx} y={cy + 2.5} fontSize={9.3} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
                2+
              </text>
            )}
          </g>
          <text x={250} y={70} fontSize={9.2} fontWeight={900} fill={MUTED} textAnchor="middle">
            solution
          </text>
          <text x={345} y={70} fontSize={9.2} fontWeight={900} fill={INK} textAnchor="middle">
            lame de cuivre
          </text>
          <Tag x={296} y={222} text="Cu²⁺ + 2 e⁻ → Cu : réduction" color={ORANGE} fs={9.3} />
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Le bilan */

const FS = 13;
/** Une ligne d'équation centrée en x = 200 ; renvoie le dessin et la position [x, largeur] de chaque morceau. */
const layoutRow = (y: number, parts: [string, string][]) => {
  const ws = parts.map(([t]) => textW(t, FS));
  const total = ws.reduce((s, w) => s + w, 0);
  let x = 200 - total / 2;
  const pos: [number, number][] = [];
  const els = parts.map(([t, c], k) => {
    pos.push([x, ws[k]]);
    const el = (
      <text key={k} x={x} y={y} fontSize={FS} fontWeight={900} fill={c} style={{ whiteSpace: 'pre' }}>
        {t}
      </text>
    );
    x += ws[k];
    return el;
  });
  return { els, pos };
};

const Bilan: React.FC<{ e: number; still?: boolean }> = ({ e, still }) => {
  const strike = still || e > 3;
  const sum = still || e > 5;
  const ox = layoutRow(92, [['Zn', INK], [' → ', MUTED], ['Zn²⁺', INK], [' + ', MUTED], ['2 e⁻', BLUE]]);
  const red = layoutRow(124, [['Cu²⁺', INK], [' + ', MUTED], ['2 e⁻', BLUE], [' → ', MUTED], ['Cu', INK]]);
  const bil = layoutRow(176, [['Zn', INK], [' + ', MUTED], ['Cu²⁺', BLUE], [' → ', MUTED], ['Cu', ORANGE], [' + ', MUTED], ['Zn²⁺', INK]]);
  const cross = ([x, w]: [number, number], y: number) => <line x1={x - 2} y1={y + 1} x2={x + w + 2} y2={y - 11} stroke={RED} strokeWidth={2.2} />;
  return (
    <g>
      <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      <g>{ox.els}</g>
      <g>{red.els}</g>
      <text x={24} y={90} fontSize={9.2} fontWeight={900} fill={PURPLE}>
        oxydation
      </text>
      <text x={24} y={122} fontSize={9.2} fontWeight={900} fill={ORANGE}>
        réduction
      </text>
      {strike && (
        <g className="sp2-fade">
          {cross(ox.pos[4], 92)}
          {cross(red.pos[2], 124)}
          <Tag x={328} y={109} text="2 e⁻ cédés = 2 e⁻ captés" color={RED} fs={9.3} />
        </g>
      )}
      <line x1={90} y1={142} x2={310} y2={142} stroke={INK} strokeWidth={1.4} />
      {sum && <g className="sp2-pop">{bil.els}</g>}
      {sum && (
        <text x={200} y={204} fontSize={9.2} fontWeight={900} fill={GREEN} textAnchor="middle">
          l’équation-bilan : les électrons ont disparu
        </text>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'pile':
      return [T('zinc, cuivre et un '), T('pont salin', PURPLE)];
    case 'electrons':
      return [T('électrons : du '), T('zinc', MUTED), T(' vers le '), T('cuivre', ORANGE)];
    case 'oxydation':
      return [T('zinc : Zn → Zn²⁺ + 2 e⁻ '), T('(oxydation)', PURPLE)];
    case 'reduction':
      return [T('cuivre : Cu²⁺ + 2 e⁻ → Cu '), T('(réduction)', ORANGE)];
    case 'poles':
      return [T('pôle − : oxydation', BLUE), T(' ; '), T('pôle + : réduction', RED)];
    case 'bilan':
      return [T('Zn + Cu²⁺ → Cu + Zn²⁺', GREEN)];
    case 'masses':
      return [T('le zinc '), T('s’use', PURPLE), T(', le cuivre '), T('grossit', ORANGE)];
    case 'piege':
      return [T('il donne les électrons : '), T('pôle −', BLUE)];
    case 'notation':
      return [T('(−) Zn | Zn²⁺ ‖ Cu²⁺ | Cu (+)', INK)];
    case 'argent':
      return [T('le cuivre '), T('s’use', PURPLE), T(', l’argent '), T('grossit', ORANGE)];
  }
};

const RecapDaniell: React.FC = () => (
  <RecapCard
    title="À retenir : la pile de Daniell"
    rows={[
      ['Pôle − (zinc)', 'Zn → Zn²⁺ + 2 e⁻ : oxydation', BLUE],
      ['Pôle + (cuivre)', 'Cu²⁺ + 2 e⁻ → Cu : réduction', RED],
      ['Électrons', 'du zinc vers le cuivre, par les fils', PURPLE],
      ['Au fil du temps', 'le zinc s’use, du cuivre se dépose', ORANGE],
      ['Notation', '(−) Zn | Zn²⁺ ‖ Cu²⁺ | Cu (+)', INK],
    ]}
    formula={[T('Zn + Cu²⁺ → Cu + Zn²⁺', GREEN)]}
  />
);

/* ------------------------------------------------------------------ Scène */

interface Lab {
  scene: number;
  pair: Pair;
  on: boolean;
  /** temps de fonctionnement déjà accumulé. */
  acc: number;
  /** instant où le circuit a été fermé. */
  since: number;
  seen: Pair[];
}
const LAB0: Lab = { scene: -1, pair: 'daniell', on: false, acc: 0, since: 0, seen: [] };
const LAB_RUN = 5;

export const DaniellStage: React.FC<StageProps<DaniellState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<Lab>(LAB0);
  const L = lab.scene === sceneIndex ? lab : LAB0;
  const isLab = state.mode === 'lab';

  /* -------- manipulation : faire fonctionner les deux piles -------- */
  const runT = L.acc + (L.on && !still ? e - L.since : 0);
  const seenNow = runT >= LAB_RUN && !L.seen.includes(L.pair) ? [...L.seen, L.pair] : L.seen;
  const ok = seenNow.length >= 2;
  useEffect(() => {
    if (isLab && ok && markDone()) onInteractiveDone();
  }, [isLab, ok, markDone, onInteractiveDone]);
  const toggle = () => setLab({ ...L, scene: sceneIndex, on: !L.on, acc: runT, since: e, seen: seenNow });
  const swap = () => setLab({ scene: sceneIndex, pair: L.pair === 'daniell' ? 'cuag' : 'daniell', on: false, acc: 0, since: e, seen: seenNow });

  const controls = interactive && isLab && (
    <LabPanel
      fill={fill}
      title="Fais fonctionner la pile"
      buttons={[
        { key: 'on', label: L.on ? 'Ouvrir le circuit' : 'Fermer le circuit', active: L.on },
        { key: 'pair', label: L.pair === 'daniell' ? 'Pile : zinc-cuivre' : 'Pile : cuivre-argent', active: false },
      ]}
      onButton={(k) => (k === 'on' ? toggle() : swap())}
      result={
        L.on
          ? L.pair === 'daniell'
            ? 'La lampe brille : le zinc s’oxyde (pôle −), les ions Cu²⁺ se réduisent (pôle +).'
            : 'La lampe brille : le cuivre s’oxyde (pôle −), les ions Ag⁺ se réduisent (pôle +).'
          : 'Circuit ouvert : plus d’électrons dans les fils, plus de réaction.'
      }
      hint={
        ok
          ? 'Bravo ! Le pôle − est toujours le métal qui s’oxyde ; au pôle +, des ions se réduisent et la lame grossit.'
          : seenNow.length === 0
            ? 'Ferme le circuit et laisse la pile fonctionner quelques secondes. Regarde les lames.'
            : 'Change de pile, et fais-la fonctionner : quelle lame s’use cette fois ?'
      }
    />
  );

  let body: React.ReactNode;
  if (state.mode === 'zoom') body = <Zoom e={e} still={still} side={state.side} />;
  else if (state.mode === 'bilan') body = <Bilan e={e} still={still} />;
  else if (isLab) body = <Bench t={runT} on={L.on && !still} e={e} pair={L.pair} />;
  else {
    const c = still ? 6 : e % CYCLE;
    const on = !state.open;
    const op = still || !on ? 1 : 0.25 + 0.75 * Math.min(1, (CYCLE - c) / FADE, e >= CYCLE ? c / FADE : 1);
    body = (
      <g opacity={op}>
        <Bench t={on ? c : 0} on={on} e={e} pair={state.pair ?? 'daniell'} poles={state.poles} masses={state.masses} />
      </g>
    );
  }

  return (
    <StageShell
      label="La pile de Daniell : une lame de zinc et une lame de cuivre reliées par un pont salin"
      fill={fill}
      still={still}
      bg="#E2E8F0"
      controls={controls}
      controlsHost={controlsHost}
      overlay={state.overlay === 'recap' ? <RecapDaniell /> : undefined}
    >
      {body}
      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};
