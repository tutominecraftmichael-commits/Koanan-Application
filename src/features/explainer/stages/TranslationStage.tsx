/**
 * La traduction : initiation, élongation et terminaison au ribosome (1re C, SVT, leçon 6, mini-leçon 4 ; même sujet
 * en 1re D, leçon 5, mini-leçon 4). Fait avec le kit partagé.
 *  - « ribo » : le ribosome (petite et grande sous-unités, sites P et A) reste au centre, l'ARNm glisse dessous.
 *    Une seule frise de temps pour toute la traduction : initiation (AUG, méthionine au site P), quatre élongations
 *    (un ARNt arrive au site A, liaison peptidique, le ribosome avance d'un codon, l'ARNt vide part), terminaison au
 *    codon stop UAA (la chaîne se détache, les sous-unités se séparent). `from` / `to` choisissent le morceau rejoué ;
 *  - « code » : un extrait du code génétique (codon, anticodon, acide aminé) ;
 *  - « polysome » : un ARNm lu en même temps par plusieurs ribosomes ;
 *  - « lab » : l'élève choisit, à chaque codon du site A, l'ARNt dont l'anticodon est complémentaire.
 * Séquence : AUG GCU UUC GGA AAG UAA → Met, Ala, Phe, Gly, Lys, stop.
 */
import React, { useEffect, useState } from 'react';
import type { StageProps } from '../types';
import { Label, LabPanel, RecapCard, StageShell, Tag, TopCard } from '../parts/kit';
import { COL, T, useSceneClock, type Part } from '../parts/kitBase';

type CardKey = 'lieu' | 'init' | 'siteA' | 'liaison' | 'avance' | 'suite' | 'stop' | 'code' | 'polysome';

export interface TranslationState {
  mode: 'ribo' | 'code' | 'polysome' | 'lab';
  /** ribo : le morceau de la frise rejoué (secondes). */
  from?: number;
  to?: number;
  /** ribo : les noms (sites, anticodon, sous-unités). */
  marks?: boolean;
  card?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, red: RED, ink: INK, muted: MUTED } = COL;
const PURPLE = '#7C3AED';
const FADE = 0.4;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (v: number) => {
  const c = clamp01(v);
  return c * c * (3 - 2 * c);
};
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

/* ------------------------------------------------------------------ La séquence */

const CODONS = ['AUG', 'GCU', 'UUC', 'GGA', 'AAG', 'UAA'];
const LEAD = 'GCC';
const TRAIL = ['GCA', 'CUU', 'AGC'];
const PAIR: Record<string, string> = { A: 'U', U: 'A', G: 'C', C: 'G' };
const anti = (codon: string) => codon.split('').map((b) => PAIR[b]).join('');
const AA = [
  { short: 'Met', name: 'méthionine', col: '#EF4444' },
  { short: 'Ala', name: 'alanine', col: '#F59E0B' },
  { short: 'Phe', name: 'phénylalanine', col: '#10B981' },
  { short: 'Gly', name: 'glycine', col: '#3B82F6' },
  { short: 'Lys', name: 'lysine', col: '#8B5CF6' },
];
const BASE_COL: Record<string, string> = { A: '#DC2626', U: '#2563EB', G: '#16A34A', C: '#D97706' };

/* ------------------------------------------------------------------ La frise de temps */

export const T_INIT = 3.5;
export const CY = 4;
export const T_TERM = T_INIT + 4 * CY;
export const T_END = T_TERM + 4.5;

const RX = 200;
const CW = 42;
const XP = RX - CW / 2;
const XA = RX + CW / 2;
const MY = 204; // le squelette de l'ARNm
const DOCK = 188; // ligne de base des lettres de l'anticodon
const AAY = DOCK - 50; // centre de l'acide aminé porté par un ARNt

interface TRna {
  key: string;
  x: number;
  y: number; // décalage vertical (arrivée, départ)
  anti: string;
  aa: number | null;
  op: number;
}
interface Bead {
  i: number;
  x: number;
  y: number;
  /** relié à la chaîne par une liaison peptidique (sinon : encore seul sur son ARNt). */
  bonded: boolean;
  op: number;
}
interface Frame {
  p: number; // codon au site P (glisse pendant les déplacements)
  small: { dx: number; dy: number; op: number };
  large: { dx: number; dy: number; op: number };
  trnas: TRna[];
  beads: Bead[];
  bond: number; // 0..1 : la liaison peptidique se forme
  step: string;
  stepCol: string;
  free: number; // 0..1 : la chaîne libérée s'éloigne
}

/** Le j-ième acide aminé en partant de celui qui est accroché à l'ARNt : la chaîne sort en haut à gauche. */
const chainPos = (ax: number, ay: number, j: number) => ({ x: ax - 12 * j - (j > 2 ? 3 * (j - 2) : 0), y: ay - 9 * j - (j > 1 ? 3 * (j - 1) : 0) });

const frameAt = (t: number): Frame => {
  const fr: Frame = {
    p: 0,
    small: { dx: 0, dy: 0, op: 1 },
    large: { dx: 0, dy: 0, op: 1 },
    trnas: [],
    beads: [],
    bond: 0,
    step: '',
    stepCol: INK,
    free: 0,
  };
  if (t < T_INIT) {
    // initiation : la petite sous-unité, l'ARNt de la méthionine, puis la grande sous-unité
    const s = smooth(t / 1);
    fr.small = { dx: -130 * (1 - s), dy: 0, op: s };
    const a = smooth((t - 0.8) / 1.2);
    fr.trnas.push({ key: 'm', x: XP + 60 * (1 - a), y: -70 * (1 - a), anti: anti(CODONS[0]), aa: 0, op: a });
    fr.beads.push({ i: 0, x: XP + 60 * (1 - a), y: AAY - 70 * (1 - a), bonded: false, op: a });
    const l = smooth((t - 2) / 1);
    fr.large = { dx: 0, dy: -80 * (1 - l), op: l };
    fr.step = t < 2 ? '1 · petite sous-unité + ARNt de la méthionine sur AUG' : '1 · la grande sous-unité arrive : ARNt au site P';
    fr.stepCol = RED;
    return fr;
  }
  if (t < T_TERM) {
    const c = Math.min(4, Math.floor((t - T_INIT) / CY) + 1); // 1..4 : l'acide aminé c arrive
    const tau = t - T_INIT - (c - 1) * CY;
    const mv = smooth((tau - 2) / 1);
    fr.p = c - 1 + mv;
    const dx = -CW * mv;
    // l'ARNt qui arrive au site A
    const a = smooth(tau / 1.2);
    const ax = XA + 70 * (1 - a) + dx;
    const ay = -80 * (1 - a);
    fr.trnas.push({ key: `a${c}`, x: ax, y: ay, anti: anti(CODONS[c]), aa: c, op: a });
    // l'ARNt du site P : il porte la chaîne, puis se vide, recule d'un codon et s'en va
    const lv = smooth((tau - 3) / 0.8);
    const px = XP + dx - 26 * lv;
    fr.trnas.push({ key: `p${c - 1}`, x: px, y: -46 * lv, anti: anti(CODONS[c - 1]), aa: null, op: 1 - lv });
    // la chaîne : accrochée au site P, puis transférée sur l'acide aminé du site A (liaison peptidique)
    const b = smooth((tau - 1.2) / 0.8);
    fr.bond = tau >= 1.2 && tau < 2.2 ? 1 : 0;
    for (let i = 0; i < c; i++) {
      const o = chainPos(XP, AAY, c - 1 - i);
      const nw = chainPos(XA, AAY, c - i);
      fr.beads.push({ i, x: lerp(o.x, nw.x, b) + dx * b, y: lerp(o.y, nw.y, b), bonded: true, op: 1 });
    }
    fr.beads.push({ i: c, x: ax, y: AAY + ay, bonded: b > 0.5, op: a });
    if (tau < 1.2) {
      fr.step = `2 · un ARNt arrive au site A, en face du codon ${CODONS[c]}`;
      fr.stepCol = BLUE;
    } else if (tau < 2) {
      fr.step = '3 · liaison peptidique entre les deux acides aminés';
      fr.stepCol = ORANGE;
    } else if (tau < 3) {
      fr.step = '4 · le ribosome avance d’un codon';
      fr.stepCol = GREEN;
    } else {
      fr.step = '5 · l’ARNt déchargé est libéré';
      fr.stepCol = MUTED;
    }
    return fr;
  }
  // terminaison : le codon stop UAA arrive au site A, aucun ARNt ne lui correspond
  const tau = t - T_TERM;
  fr.p = 4;
  const f = smooth((tau - 1.6) / 1.4);
  fr.free = f;
  const sep = smooth((tau - 1.8) / 1.2);
  fr.small = { dx: 0, dy: 34 * sep, op: 1 - 0.75 * sep };
  fr.large = { dx: 0, dy: -46 * sep, op: 1 - 0.75 * sep };
  const lv = smooth((tau - 1.6) / 1);
  fr.trnas.push({ key: 'p4', x: XP - 20 * lv, y: -40 * lv, anti: anti(CODONS[4]), aa: null, op: 1 - lv });
  for (let i = 0; i <= 4; i++) {
    const o = chainPos(XP, AAY, 4 - i);
    // la chaîne libérée se déplie et s'éloigne en haut à gauche
    fr.beads.push({ i, x: lerp(o.x, 80 + i * 19, f), y: lerp(o.y, 74 + (i % 2) * 6, f), bonded: true, op: 1 });
  }
  fr.step = tau < 1.6 ? '6 · codon stop UAA au site A : aucun ARNt' : '7 · dissociation : la chaîne est libérée';
  fr.stepCol = RED;
  return fr;
};

/* ------------------------------------------------------------------ Le dessin */

const Base: React.FC<{ x: number; y: number; b: string; fs?: number }> = ({ x, y, b, fs = 8.5 }) => (
  <text x={x} y={y} fontSize={fs} fontWeight={900} fill={BASE_COL[b]} textAnchor="middle">
    {b}
  </text>
);

const AminoBead: React.FC<{ x: number; y: number; i: number; op?: number }> = ({ x, y, i, op = 1 }) => (
  <g opacity={op}>
    <circle cx={x} cy={y} r={8.5} fill={AA[i].col} stroke="#FFFFFF" strokeWidth={1.2} />
    <text x={x} y={y + 2.4} fontSize={7.7} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
      {AA[i].short}
    </text>
  </g>
);

const TRnaShape: React.FC<{ r: TRna }> = ({ r }) => {
  const y0 = DOCK + r.y;
  return (
    <g opacity={r.op}>
      {/* le bras accepteur (où s'accroche l'acide aminé) */}
      <rect x={r.x - 3} y={y0 - 44} width={6} height={14} rx={2} fill="#F9A8D4" stroke="#DB2777" strokeWidth={0.9} />
      {/* le corps en trèfle, simplifié */}
      <path
        d={`M${r.x - 16} ${y0 - 10} L${r.x - 16} ${y0 - 22} Q${r.x - 22} ${y0 - 26} ${r.x - 16} ${y0 - 31} L${r.x + 16} ${y0 - 31} Q${r.x + 22} ${y0 - 26} ${r.x + 16} ${y0 - 22} L${r.x + 16} ${y0 - 10} Z`}
        fill="#FCE7F3"
        stroke="#DB2777"
        strokeWidth={1}
      />
      {/* l'anticodon */}
      {r.anti.split('').map((b, k) => (
        <Base key={k} x={r.x - 14 + 14 * k} y={y0} b={b} />
      ))}
      {r.y > -2 && r.op > 0.9 && r.anti.split('').map((_, k) => <line key={`l${k}`} x1={r.x - 14 + 14 * k} y1={y0 + 2} x2={r.x - 14 + 14 * k} y2={y0 + 5} stroke="#94A3B8" strokeWidth={1} />)}
    </g>
  );
};

const MRna: React.FC<{ p: number }> = ({ p }) => {
  const X = (k: number) => XP - CW / 2 + (k - p) * CW;
  const all: { k: number; s: string }[] = [{ k: -1, s: LEAD }, ...CODONS.map((s, k) => ({ k, s })), ...TRAIL.map((s, n) => ({ k: 6 + n, s }))];
  return (
    <g>
      <line x1={Math.max(8, X(-1))} y1={MY} x2={Math.min(392, X(9))} y2={MY} stroke="#7C2D12" strokeWidth={2.4} strokeLinecap="round" />
      {all.map(({ k, s }) => {
        const x0 = X(k);
        if (x0 > 400 || x0 + CW < 0) return null;
        const coding = k >= 0 && k < CODONS.length;
        return (
          <g key={k}>
            {s.split('').map((b, n) => (
              <g key={n}>
                <line x1={x0 + 7 + 14 * n} y1={MY} x2={x0 + 7 + 14 * n} y2={MY - 3} stroke="#7C2D12" strokeWidth={1} />
                <Base x={x0 + 7 + 14 * n} y={MY - 5} b={b} />
              </g>
            ))}
            {coding && <line x1={x0 + 2} y1={MY + 4} x2={x0 + CW - 2} y2={MY + 4} stroke={k === 5 ? RED : '#A8A29E'} strokeWidth={1.4} />}
          </g>
        );
      })}
      {X(-1) > 10 && <Label x={X(-1) - 7} y={MY + 3} text="5′" color="#7C2D12" fs={9.3} />}
    </g>
  );
};

const Ribosome: React.FC<{ fr: Frame; marks?: boolean }> = ({ fr, marks }) => (
  <g>
    {/* la petite sous-unité, sous l'ARNm */}
    <g transform={`translate(${fr.small.dx} ${fr.small.dy})`} opacity={fr.small.op}>
      <ellipse cx={RX} cy={MY + 11} rx={58} ry={11} fill="#FDE68A" stroke="#D97706" strokeWidth={1.2} />
    </g>
    <MRna p={fr.p} />
    {/* la grande sous-unité, avec ses deux sites */}
    <g transform={`translate(${fr.large.dx} ${fr.large.dy})`} opacity={fr.large.op}>
      {/* son bord du bas passe entre l'anticodon et le codon : les lettres du codon restent visibles */}
      <path d={`M${RX - 62} ${MY - 13} Q${RX - 70} ${MY - 98} ${RX} ${MY - 100} Q${RX + 70} ${MY - 98} ${RX + 62} ${MY - 13} Z`} fill="#FEF3C7" fillOpacity={0.75} stroke="#D97706" strokeWidth={1.2} />
      <rect x={XP - CW / 2 + 1} y={MY - 68} width={CW - 2} height={54} rx={6} fill="none" stroke="#D97706" strokeWidth={0.9} strokeDasharray="3 2" />
      <rect x={XA - CW / 2 + 1} y={MY - 68} width={CW - 2} height={54} rx={6} fill="none" stroke="#D97706" strokeWidth={0.9} strokeDasharray="3 2" />
      <text x={XP - 15} y={MY - 56} fontSize={9.2} fontWeight={900} fill="#B45309" textAnchor="middle">
        P
      </text>
      <text x={XA + 15} y={MY - 56} fontSize={9.2} fontWeight={900} fill="#B45309" textAnchor="middle">
        A
      </text>
    </g>
    {fr.trnas.map((r) => (
      <TRnaShape key={r.key} r={r} />
    ))}
    {/* la chaîne d'acides aminés et ses liaisons */}
    {fr.beads.filter((b) => b.bonded).length > 1 && (
      <polyline
        points={fr.beads
          .filter((b) => b.bonded)
          .sort((a, b) => a.i - b.i)
          .map((b) => `${b.x.toFixed(1)},${b.y.toFixed(1)}`)
          .join(' ')}
        fill="none"
        stroke="#475569"
        strokeWidth={1.6}
      />
    )}
    {fr.beads.map((b) => (
      <AminoBead key={b.i} x={b.x} y={b.y} i={b.i} op={b.op} />
    ))}
    {fr.bond > 0 && (
      <g className="sp2-fade">
        <Tag x={RX} y={AAY - 22} text="liaison peptidique" color={ORANGE} fs={9.3} />
      </g>
    )}
    {fr.free > 0.6 && <Tag x={160} y={64} text="chaîne polypeptidique" color={PURPLE} fs={9} />}
    {marks && (
      <g className="sp2-fade">
        <Label x={RX + 100} y={MY + 14} text="petite sous-unité" color="#B45309" fs={9} />
        <Label x={RX + 98} y={MY - 84} text="grande sous-unité" color="#B45309" fs={9.3} />
        <Label x={36} y={MY - 9} text="ARNm" color="#7C2D12" fs={9.2} />
        <Label x={XP - 52} y={DOCK - 20} text="ARNt" color="#DB2777" fs={9.3} />
        <Label x={XP - 52} y={DOCK - 3} text="anticodon" color="#DB2777" fs={9} />
        <Label x={XP - 52} y={MY + 12} text="codon" color="#7C2D12" fs={9.3} />
      </g>
    )}
  </g>
);

const RIBO_HOLD = 2.2;

const Ribo: React.FC<{ e: number; still?: boolean; from: number; to: number; marks?: boolean }> = ({ e, still, from, to, marks }) => {
  const span = Math.max(0, to - from);
  const dur = Math.max(0.01, span);
  const len = dur + RIBO_HOLD;
  const c = e % len;
  // on s'arrête juste AVANT `to` : à T_INIT pile, l'étape suivante (et son étiquette) commencerait déjà
  const t = still ? to - 0.001 : from + Math.min(Math.max(0, span - 0.001), c);
  const op = still || dur < 0.05 ? 1 : 0.25 + 0.75 * Math.min(1, (len - c) / FADE, e >= len ? c / FADE : 1);
  const fr = frameAt(t);
  return (
    <g opacity={op}>
      <Panel>
        <Label x={44} y={64} text="cytoplasme" color={MUTED} fs={8.8} />
        <Ribosome fr={fr} marks={marks} />
        <Tag x={RX} y={232} text={fr.step} color={fr.stepCol} fs={8.8} />
      </Panel>
    </g>
  );
};

const Panel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <g>
    <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
    <defs>
      <clipPath id="trl-panel">
        <rect x={8} y={52} width={384} height={186} rx={10} />
      </clipPath>
    </defs>
    <g clipPath="url(#trl-panel)">
      <rect x={8} y={52} width={384} height={186} fill="#F0FDF4" />
      {children}
    </g>
  </g>
);

/* ------------------------------------------------------------------ Le code génétique (extrait) */

const CodeTable: React.FC<{ e: number; still?: boolean }> = ({ e, still }) => {
  const X = [96, 196, 300];
  return (
    <Panel>
      {['codon (ARNm)', 'anticodon (ARNt)', 'acide aminé'].map((h, k) => (
        <text key={h} x={X[k]} y={68} fontSize={9.2} fontWeight={900} fill={MUTED} textAnchor="middle">
          {h}
        </text>
      ))}
      {CODONS.map((cd, r) => {
        const a = still ? 1 : smooth((e - 0.5 - r * 0.9) / 0.5);
        const y = 90 + r * 24;
        const stop = r === 5;
        return (
          <g key={cd} opacity={a}>
            <rect x={44} y={y - 13} width={312} height={20} rx={6} fill={stop ? '#FEE2E2' : r % 2 ? '#F8FAFC' : '#FFFFFF'} stroke="#E2E8F0" strokeWidth={0.8} />
            {cd.split('').map((b, k) => (
              <Base key={k} x={X[0] - 14 + 14 * k} y={y + 1} b={b} fs={9.5} />
            ))}
            {stop ? (
              <text x={X[1]} y={y + 1} fontSize={9.2} fontWeight={900} fill={RED} textAnchor="middle">
                aucun ARNt
              </text>
            ) : (
              anti(cd)
                .split('')
                .map((b, k) => <Base key={k} x={X[1] - 14 + 14 * k} y={y + 1} b={b} fs={9.5} />)
            )}
            {stop ? (
              <text x={X[2]} y={y + 1} fontSize={9.2} fontWeight={900} fill={RED} textAnchor="middle">
                codon stop
              </text>
            ) : (
              <g>
                <AminoBead x={X[2] - 34} y={y - 3} i={r} />
                <text x={X[2] - 20} y={y + 1} fontSize={9.2} fontWeight={800} fill={INK}>
                  {AA[r].name}
                </text>
              </g>
            )}
          </g>
        );
      })}
      <Label x={RX} y={234} text="A en face de U, G en face de C" color={INK} fs={9.3} />
    </Panel>
  );
};

/* ------------------------------------------------------------------ Le polysome */

const Polysome: React.FC<{ e: number; still?: boolean }> = ({ e, still }) => {
  const t = still ? 3 : e;
  const Y = 172;
  const X0 = 30;
  const X1 = 370;
  return (
    <Panel>
      <path d={`M${X0} ${Y} C${X0 + 90} ${Y + 14} ${X1 - 160} ${Y - 14} ${X1} ${Y}`} fill="none" stroke="#7C2D12" strokeWidth={2.4} />
      <Label x={X0 + 4} y={Y + 18} text="5′" color="#7C2D12" fs={9.3} />
      <Label x={X1 - 2} y={Y + 18} text="3′" color="#7C2D12" fs={9.3} />
      {[0, 1, 2, 3].map((r) => {
        const u = ((t * 0.045 + r * 0.25) % 1 + 1) % 1;
        const x = X0 + 20 + u * (X1 - X0 - 40);
        const n = Math.round(u * 9);
        const op = Math.min(1, u / 0.06, (1 - u) / 0.06);
        return (
          <g key={r} opacity={op}>
            <ellipse cx={x} cy={Y + 7} rx={17} ry={6} fill="#FDE68A" stroke="#D97706" strokeWidth={1} />
            <ellipse cx={x} cy={Y - 9} rx={20} ry={12} fill="#FEF3C7" stroke="#D97706" strokeWidth={1} />
            {Array.from({ length: n }, (_, j) => {
              const bx = x - 4 - 6 * j * 0.6;
              const by = Y - 24 - 9 * j;
              return <circle key={j} cx={bx + 4 * Math.sin(j * 1.3)} cy={by} r={4} fill={AA[j % 5].col} stroke="#FFFFFF" strokeWidth={0.8} />;
            })}
          </g>
        );
      })}
      <Label x={RX} y={219} text="un seul ARNm, plusieurs ribosomes qui le lisent en même temps" color={INK} fs={8.8} />
      <Label x={RX} y={233} text="plus un ribosome a avancé, plus sa chaîne est longue" color={MUTED} fs={8.8} />
    </Panel>
  );
};

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'lieu':
      return [T('la traduction : dans le '), T('cytoplasme', GREEN)];
    case 'init':
      return [T('initiation : '), T('AUG', RED), T(' au site '), T('P', RED)];
    case 'siteA':
      return [T('un nouvel ARNt au site '), T('A', BLUE)];
    case 'liaison':
      return [T('la '), T('liaison peptidique', ORANGE)];
    case 'avance':
      return [T('le ribosome '), T('avance', GREEN), T(' d’un codon')];
    case 'suite':
      return [T('élongation : '), T('et ainsi de suite', BLUE)];
    case 'stop':
      return [T('terminaison : le '), T('codon stop', RED)];
    case 'code':
      return [T('anticodon '), T('complémentaire', BLUE), T(' du codon')];
    case 'polysome':
      return [T('le '), T('polysome', PURPLE)];
  }
};

const RecapTranslation: React.FC = () => (
  <RecapCard
    title="À retenir : la traduction"
    rows={[
      ['Lieu', 'le cytoplasme, au ribosome (ARNm, ARNt)', GREEN],
      ['Initiation', 'AUG, ARNt de la méthionine au site P', RED],
      ['Élongation', 'ARNt au site A, liaison peptidique, on avance', BLUE],
      ['Terminaison', 'codon stop : la chaîne est libérée', ORANGE],
      ['Polysome', 'plusieurs ribosomes sur un même ARNm', PURPLE],
    ]}
    formula={[T('site '), T('P', RED), T(' → site '), T('A', BLUE), T(' → '), T('stop', ORANGE)]}
  />
);

/* ------------------------------------------------------------------ Manipulation */

interface Lab {
  scene: number;
  done: number; // 0 : initiation faite ; 1..4 : élongations faites ; 5 : terminaison
  since: number;
  wrong: string | null;
}
const LAB0: Lab = { scene: -1, done: 0, since: -100, wrong: null };
const STOP_KEY = 'stop';
const choicesFor = (done: number): string[] => {
  const pool = ['UAC', 'CGA', 'AAG', 'CCU', 'UUC', 'GAU'];
  if (done >= 4) return ['CGA', STOP_KEY, 'AAG'];
  const right = anti(CODONS[done + 1]);
  const others = pool.filter((a) => a !== right);
  const d1 = others[(done * 2 + 1) % others.length];
  const d2 = others[(done * 2 + 3) % others.length];
  const order = [
    [right, d1, d2],
    [d1, right, d2],
    [d1, d2, right],
    [d2, right, d1],
  ][done % 4];
  return order;
};

/* ------------------------------------------------------------------ Scène */

export const TranslationStage: React.FC<StageProps<TranslationState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<Lab>(LAB0);
  const L = lab.scene === sceneIndex ? lab : LAB0;
  const isLab = state.mode === 'lab';

  /* -------- manipulation : choisir le bon ARNt à chaque codon du site A, jusqu'au codon stop -------- */
  const run = e - L.since;
  const busy = L.done > 0 && run < (L.done === 5 ? 4.5 : CY);
  const ok = L.done === 5 && run >= 3.2;
  useEffect(() => {
    if (isLab && ok && markDone()) onInteractiveDone();
  }, [isLab, ok, markDone, onInteractiveDone]);
  const labT = L.done === 0 ? T_INIT - 0.001 : L.done === 5 ? T_TERM + Math.min(4.5, run) : T_INIT + (L.done - 1) * CY + Math.min(CY - 0.001, run);
  const codonA = L.done < 5 ? CODONS[L.done + 1] : '';
  const pick = (k: string) => {
    if (busy || L.done >= 5) return;
    const right = L.done >= 4 ? STOP_KEY : anti(CODONS[L.done + 1]);
    if (k === right) setLab({ scene: sceneIndex, done: L.done + 1, since: e, wrong: null });
    else setLab({ ...L, scene: sceneIndex, wrong: k });
  };
  const labelOf = (k: string) => (k === STOP_KEY ? 'aucun ARNt : terminer' : `anticodon ${k}`);

  const controls = interactive && isLab && (
    <LabPanel
      fill={fill}
      title="Quel ARNt vient au site A ?"
      buttons={L.done >= 5 ? [] : choicesFor(L.done).map((k) => ({ key: k, label: labelOf(k), active: false }))}
      onButton={pick}
      result={
        L.done >= 5
          ? 'Codon stop : aucun ARNt ne lui correspond, la chaîne de 5 acides aminés est libérée.'
          : L.wrong
            ? L.wrong === STOP_KEY
              ? `Non : ${codonA} n’est pas un codon stop, il code un acide aminé.`
              : `Non : l’anticodon ${L.wrong} n’est pas complémentaire du codon ${codonA}.`
            : busy
              ? 'Liaison peptidique, puis le ribosome avance d’un codon…'
              : `Site A : codon ${codonA}. La chaîne a ${L.done + 1} acide${L.done ? 's' : ''} aminé${L.done ? 's' : ''}.`
      }
      hint={
        ok
          ? 'Bravo ! Un ARNt par codon, choisi par complémentarité (A–U, G–C), jusqu’au codon stop : la protéine est faite.'
          : L.done >= 5
            ? 'La chaîne se détache, les deux sous-unités se séparent…'
            : L.done >= 4 && !busy
            ? 'UAA ne correspond à aucun acide aminé : que se passe-t-il ?'
            : 'Cherche l’anticodon complémentaire : A en face de U, G en face de C.'
      }
    />
  );

  let body: React.ReactNode;
  if (state.mode === 'code') body = <CodeTable e={e} still={still} />;
  else if (state.mode === 'polysome') body = <Polysome e={e} still={still} />;
  else if (isLab) {
    const fr = frameAt(labT);
    body = (
      <Panel>
        <Label x={46} y={64} text="cytoplasme" color={MUTED} fs={9.3} />
        <Ribosome fr={fr} />
        <Tag x={RX} y={232} text={fr.step} color={fr.stepCol} fs={9.3} />
      </Panel>
    );
  } else body = <Ribo e={e} still={still} from={state.from ?? 0} to={state.to ?? T_END} marks={state.marks} />;

  return (
    <StageShell
      label="Le ribosome lit l’ARN messager codon par codon ; les ARN de transfert apportent les acides aminés, qui s’enchaînent en protéine"
      fill={fill}
      still={still}
      bg="#E2E8F0"
      controls={controls}
      controlsHost={controlsHost}
      overlay={state.overlay === 'recap' ? <RecapTranslation /> : undefined}
    >
      {body}
      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};
