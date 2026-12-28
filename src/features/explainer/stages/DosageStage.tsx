/**
 * Le dosage pH-métrique (Tle C/D, leçon 11 « Dosage acido-basique », mini-leçon 5). Fait avec le kit partagé.
 * Décors :
 *  - « bench » : à gauche le montage (burette de soude, bécher d'acide sur agitateur magnétique, sonde du pH-mètre
 *    avec son affichage), à droite la courbe pH = f(V) qui se trace pendant qu'on verse (rejouée toutes les 15 s).
 *    Options : le saut de pH, la méthode des tangentes parallèles (construite pas à pas), la lecture de E, le calcul
 *    à la place du montage, les deux acides côte à côte, le BBT (zone de virage + couleur du bécher) ;
 *  - « lab » : l'élève verse lui-même (+ 2 mL, + 0,5 mL), trace les tangentes et lit E, pour les deux acides.
 * Le pH est calculé pour de vrai (électroneutralité, Ka de l'acide méthanoïque 10^−3,75) : acide méthanoïque
 * 50,0 mL à 4,3 × 10⁻² mol/L par la soude à 0,10 mol/L (VBE = 21,5 mL, pHE ≈ 8,1) ; acide iodhydrique 10 mL à
 * 2,2 × 10⁻² mol/L par la soude à 10⁻² mol/L (VBE = 22 mL, pHE = 7, pH de départ ≈ 1,7). La construction des
 * tangentes (pente 0,15 par mL) retombe sur ces deux points.
 */
import React, { useEffect, useState } from 'react';
import type { StageProps } from '../types';
import { Label, LabPanel, RecapCard, StageShell, Tag, TopCard } from '../parts/kit';
import { COL, T, fmt, useSceneClock, type Part } from '../parts/kitBase';

type AcidKey = 'faible' | 'fort';
type CardKey = 'suivi' | 'courbe' | 'saut' | 'tangentes' | 'lire' | 'relation' | 'pas7' | 'fort' | 'bbt';

export interface DosageState {
  mode: 'bench' | 'lab';
  /** acide dosé (par défaut : l'acide méthanoïque, faible). */
  acid?: AcidKey;
  /** on verse : la courbe se trace (en boucle) ; sinon elle est déjà complète. */
  pour?: boolean;
  /** noms des appareils du montage. */
  labels?: boolean;
  /** avant de verser : burette pleine, un seul point. */
  before?: boolean;
  /** « monte lentement » puis « saut de pH ». */
  jump?: boolean;
  /** méthode des tangentes parallèles, construite pas à pas. */
  tangents?: boolean;
  /** lecture de VBE et pHE sur les axes. */
  read?: boolean;
  /** le calcul de CA à la place du montage. */
  calc?: boolean;
  /** les deux acides sur le même graphe. */
  compare?: boolean;
  /** BBT : zone de virage sur le graphe, couleur du bécher. */
  bbt?: boolean;
  /** le pH de départ (acide fort) : pH = −log CA. */
  start?: boolean;
  card?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, purple: PURPLE, red: RED, ink: INK, amber: AMBER, muted: MUTED } = COL;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
/** l'acide fort (le bleu est déjà la soude). */
const PINK = '#DB2777';

/* ------------------------------------------------------------------ La chimie */

interface Acid {
  ca: number;
  va: number;
  cb: number;
  ka: number;
  ve: number;
  color: string;
  /** textes du montage et du calcul. */
  name: string;
  vaTxt: string;
  cbTxt: string;
  veTxt: string;
  pheTxt: string;
}
const ACIDS: Record<AcidKey, Acid> = {
  faible: { ca: 0.043, va: 50, cb: 0.1, ka: Math.pow(10, -3.75), ve: 21.5, color: ORANGE, name: 'acide méthanoïque', vaTxt: '50,0 mL', cbTxt: '0,10 mol/L', veTxt: '21,5', pheTxt: '≈ 8,1' },
  fort: { ca: 0.022, va: 10, cb: 0.01, ka: Infinity, ve: 22, color: PINK, name: 'acide iodhydrique', vaTxt: '10 mL', cbTxt: '10⁻² mol/L', veTxt: '22', pheTxt: '= 7' },
};
const KW = 1e-14;

/** pH du mélange après V mL de soude (électroneutralité, résolue par dichotomie sur log [H₃O⁺]). */
const pHof = (a: Acid, v: number) => {
  const tot = (a.ca * a.va) / (a.va + v);
  const na = (a.cb * v) / (a.va + v);
  let lo = -14.5;
  let hi = 0.5;
  for (let k = 0; k < 50; k++) {
    const m = (lo + hi) / 2;
    const h = Math.pow(10, m);
    const aMinus = a.ka === Infinity ? tot : (tot * a.ka) / (a.ka + h);
    if (h + na - KW / h - aMinus > 0) hi = m;
    else lo = m;
  }
  return -(lo + hi) / 2;
};

interface Curve {
  vs: number[];
  ph: number[];
}
const curveCache = new Map<AcidKey, Curve>();
const curveOf = (k: AcidKey): Curve => {
  const hit = curveCache.get(k);
  if (hit) return hit;
  const a = ACIDS[k];
  const set = new Set<number>();
  for (let i = 0; i <= 160; i++) set.add(i / 4);
  for (let i = -60; i <= 60; i++) set.add(Math.round((a.ve + i / 50) * 1000) / 1000);
  const vs = [...set].sort((x, y) => x - y);
  const c = { vs, ph: vs.map((v) => pHof(a, v)) };
  curveCache.set(k, c);
  return c;
};

/** La méthode des tangentes parallèles : deux tangentes de pente M, la parallèle à égale distance, le point E. */
const M = 0.15;
interface Constr {
  p1: number;
  p2: number;
  b1: number;
  b2: number;
  bm: number;
  vE: number;
  pE: number;
  vL: number;
  vR: number;
}
const constrCache = new Map<AcidKey, Constr>();
const solve = (g: (v: number) => number, lo: number, hi: number) => {
  let a = lo;
  let b = hi;
  const sa = Math.sign(g(a));
  for (let k = 0; k < 50; k++) {
    const m = (a + b) / 2;
    if (Math.sign(g(m)) === sa) a = m;
    else b = m;
  }
  return (a + b) / 2;
};
const constrOf = (k: AcidKey): Constr => {
  const hit = constrCache.get(k);
  if (hit) return hit;
  const a = ACIDS[k];
  const d = (v: number) => (pHof(a, v + 0.01) - pHof(a, v - 0.01)) / 0.02;
  const p1 = solve((v) => d(v) - M, a.ve * 0.6, a.ve - 0.2);
  const p2 = solve((v) => d(v) - M, a.ve + 0.2, a.ve + 15);
  const b1 = pHof(a, p1) - M * p1;
  const b2 = pHof(a, p2) - M * p2;
  const bm = (b1 + b2) / 2;
  const vE = solve((v) => pHof(a, v) - (M * v + bm), p1, p2);
  const c = { p1, p2, b1, b2, bm, vE, pE: pHof(a, vE), vL: p1 - 5, vR: p2 + 5 };
  constrCache.set(k, c);
  return c;
};

/** Volumes où l'on relève le pH (resserrés près du saut). */
const MEAS = [0, 2, 4, 6, 8, 10, 12, 14, 16, 17, 18, 19, 20, 20.5, 21, 21.5, 22, 22.5, 23, 23.5, 24, 25, 26, 28, 30, 32, 34, 36, 38, 40];

/** Couleur du BBT : jaune (acide), vert (6 – 7,6), bleu (basique). */
const hexMix = (a: string, b: string, t: number) => {
  const p = (h: string, i: number) => parseInt(h.slice(1 + 2 * i, 3 + 2 * i), 16);
  return `#${[0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * clamp01(t)).toString(16).padStart(2, '0')).join('')}`;
};
const YEL = '#FACC15';
const GRN = '#22C55E';
const BLU = '#3B82F6';
const bbtColor = (p: number) => (p <= 6 ? YEL : p >= 7.6 ? BLU : p < 6.8 ? hexMix(YEL, GRN, (p - 6) / 0.8) : hexMix(GRN, BLU, (p - 6.8) / 0.8));

/* ------------------------------------------------------------------ Le montage */

const LIQUID = '#E0F2FE';

const Bench: React.FC<{ k: AcidKey; v: number; pouring: boolean; e: number; labels?: boolean; bbt?: boolean; glow?: boolean }> = ({ k, v, pouring, e, labels, bbt, glow }) => {
  const a = ACIDS[k];
  const ph = pHof(a, v);
  const top = 80 + 1.5 * v;
  const surf = 198 - (10 * v) / 40;
  const spin = 4 + 14 * Math.abs(Math.cos(2 * Math.PI * 1.2 * e));
  return (
    <g>
      <rect x={6} y={52} width={148} height={186} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      <text x={12} y={63} fontSize={8.9} fontWeight={900} fill={a.color}>
        {`${a.name} : ${a.vaTxt}`}
      </text>
      <text x={12} y={72} fontSize={8.9} fontWeight={900} fill={BLUE}>
        {`soude : ${a.cbTxt}`}
      </text>
      {/* burette */}
      <rect x={52} y={78} width={10} height={80} fill="#F8FAFC" stroke="#94A3B8" strokeWidth={1} />
      <rect x={53} y={top} width={8} height={158 - top} fill="#93C5FD" />
      {Array.from({ length: 11 }, (_, i) => (
        <line key={i} x1={58} y1={80 + 7.5 * i} x2={62} y2={80 + 7.5 * i} stroke="#64748B" strokeWidth={0.6} />
      ))}
      <rect x={54} y={158} width={6} height={8} fill="#94A3B8" />
      {pouring ? <rect x={55} y={155} width={4} height={14} rx={2} fill="#475569" /> : <rect x={47} y={160} width={20} height={4} rx={2} fill="#475569" />}
      <path d="M55 166 L59 166 L58 174 L56 174 Z" fill="#94A3B8" />
      {pouring &&
        [0, 0.5].map((o) => {
          const p = (e * 3 + o) % 1;
          return <ellipse key={o} cx={57} cy={176 + p * (surf - 176)} rx={1.6} ry={2.2} fill="#60A5FA" />;
        })}
      {/* bécher */}
      <rect x={33} y={surf} width={74} height={225 - surf} fill={bbt ? bbtColor(ph) : LIQUID} opacity={bbt ? 0.8 : 1} />
      <path d="M30 180 L32 222 Q32 226 36 226 L104 226 Q108 226 108 222 L110 180" fill="none" stroke="#64748B" strokeWidth={1.6} />
      <rect x={70 - spin / 2} y={218} width={spin} height={3.5} rx={1.75} fill="#F8FAFC" stroke="#334155" strokeWidth={0.8} />
      {/* agitateur magnétique */}
      <rect x={24} y={226} width={92} height={10} rx={3} fill="#475569" />
      <text x={70} y={233.5} fontSize={8} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
        agitateur magnétique
      </text>
      {/* pH-mètre et sa sonde */}
      <path d="M120 122 C120 140 90 128 90 146" fill="none" stroke="#1E293B" strokeWidth={2} />
      <rect x={87} y={146} width={6} height={70} rx={3} fill="#E2E8F0" stroke="#64748B" strokeWidth={1} />
      <rect x={86} y={144} width={8} height={6} rx={1.5} fill="#1E293B" />
      <circle cx={90} cy={216} r={4.2} fill="#F0F9FF" stroke="#64748B" strokeWidth={1} />
      <rect x={92} y={82} width={56} height={40} rx={6} fill="#334155" />
      {glow && <rect x={89} y={79} width={62} height={46} rx={8} fill="none" stroke={AMBER} strokeWidth={2.5} className="sp2-pulse" />}
      <rect x={98} y={88} width={44} height={20} rx={3} fill="#D9F99D" />
      <text x={101} y={95} fontSize={7.1} fontWeight={900} fill="#365314">
        pH
      </text>
      <text x={124} y={104} fontSize={12} fontWeight={900} fill="#1E293B" textAnchor="middle" style={{ fontVariantNumeric: 'tabular-nums' }}>
        {fmt(ph, 1)}
      </text>
      <text x={120} y={117} fontSize={9.2} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
        pH-mètre
      </text>
      {labels && (
        <g className="sp2-fade">
          <Label x={30} y={112} text="burette" color={BLUE} fs={9.3} />
          <Label x={122} y={160} text="sonde" color={MUTED} fs={9.3} />
          <Label x={131} y={198} text="bécher" color={a.color} fs={9.3} />
        </g>
      )}
    </g>
  );
};

/** Le calcul de CA (et du pH de départ pour l'acide fort), ligne par ligne. */
const CalcPanel: React.FC<{ k: AcidKey; e: number; withPH?: boolean }> = ({ k, e, withPH }) => {
  const a = ACIDS[k];
  const lines: { y: number; t: string; c: string; fs: number; box?: boolean }[] = [
    ...(k === 'faible'
      ? [{ y: 62, t: 'HCOOH + OH⁻', c: MUTED, fs: 9 }, { y: 73, t: '→ HCOO⁻ + H₂O', c: MUTED, fs: 9 }]
      : [{ y: 68, t: 'H₃O⁺ + OH⁻ → 2 H₂O', c: MUTED, fs: 9 }]),
    { y: 88, t: `VA = ${a.vaTxt}`, c: a.color, fs: 9 },
    { y: 104, t: `CB = ${a.cbTxt}`, c: BLUE, fs: 9 },
    { y: 120, t: `VBE = ${a.veTxt} mL (lu en E)`, c: AMBER, fs: 9 },
    { y: 144, t: 'CA = CB·VBE / VA', c: INK, fs: 9 },
    { y: 162, t: k === 'faible' ? 'CA = 0,10 × 21,5 / 50,0' : 'CA = 10⁻² × 22 / 10', c: INK, fs: 9 },
    { y: 186, t: k === 'faible' ? 'CA = 4,3 × 10⁻² mol/L' : 'CA = 2,2 × 10⁻² mol/L', c: GREEN, fs: 9, box: true },
  ];
  if (withPH) lines.push({ y: 214, t: 'pH = −log CA ≈ 1,7', c: PURPLE, fs: 9, box: true });
  return (
    <g>
      <rect x={6} y={52} width={148} height={186} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      {lines.map((l, i) => {
        const op = clamp01((e - 0.6 - 1.1 * i) / 0.5);
        if (op <= 0) return null;
        return (
          <g key={l.t} opacity={op}>
            {l.box && <rect x={14} y={l.y - l.fs - 5} width={132} height={l.fs + 11} rx={6} fill={l.c === GREEN ? '#F0FDF4' : '#F5F3FF'} stroke={l.c} strokeWidth={1.1} />}
            <text x={80} y={l.y} fontSize={l.fs} fontWeight={900} fill={l.c} textAnchor="middle">
              {l.t}
            </text>
          </g>
        );
      })}
    </g>
  );
};

/** Les deux acides : légende. */
const Legend: React.FC = () => (
  <g>
    <rect x={6} y={52} width={148} height={186} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
    {(['faible', 'fort'] as AcidKey[]).map((k, i) => {
      const a = ACIDS[k];
      const y = 84 + 70 * i;
      return (
        <g key={k}>
          <line x1={16} y1={y - 3} x2={34} y2={y - 3} stroke={a.color} strokeWidth={3} strokeLinecap="round" />
          <text x={40} y={y} fontSize={9.2} fontWeight={900} fill={INK}>
            {k === 'faible' ? 'acide faible' : 'acide fort'}
          </text>
          <text x={40} y={y + 12} fontSize={9.3} fontWeight={800} fill={MUTED}>
            {`(${a.name})`}
          </text>
          <text x={40} y={y + 30} fontSize={9.5} fontWeight={900} fill={a.color}>
            {`pHE ${a.pheTxt}`}
          </text>
        </g>
      );
    })}
  </g>
);

/* ------------------------------------------------------------------ La courbe pH = f(V) */

const GX0 = 186;
const GX1 = 382;
const GY0 = 216;
const GTOP = 76;
const VMAX = 40;
const gx = (v: number) => GX0 + ((GX1 - GX0) * v) / VMAX;
const gy = (p: number) => GY0 - ((GY0 - GTOP) * p) / 14;
const P = (v: number, p: number) => `${gx(v).toFixed(1)},${gy(p).toFixed(1)}`;

const curvePoints = (k: AcidKey, upTo: number) => {
  const { vs, ph } = curveOf(k);
  const out: string[] = [];
  for (let i = 0; i < vs.length && vs[i] <= upTo; i++) out.push(P(vs[i], ph[i]));
  if (upTo > 0) out.push(P(upTo, pHof(ACIDS[k], upTo)));
  return out.join(' ');
};

const Axes: React.FC = () => (
  <g>
    <rect x={160} y={52} width={234} height={186} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
    {[0, 2, 4, 6, 8, 10, 12, 14].map((p) => (
      <g key={p}>
        <line x1={GX0 - 3} y1={gy(p)} x2={GX0} y2={gy(p)} stroke={MUTED} strokeWidth={1} />
        <text x={GX0 - 5} y={gy(p) + 2.5} fontSize={9.3} fontWeight={900} fill={MUTED} textAnchor="end">
          {p}
        </text>
      </g>
    ))}
    {[10, 20, 30, 40].map((v) => (
      <g key={v}>
        <line x1={gx(v)} y1={GY0} x2={gx(v)} y2={GY0 + 3} stroke={MUTED} strokeWidth={1} />
        <text x={gx(v)} y={GY0 + 11} fontSize={9.3} fontWeight={900} fill={MUTED} textAnchor="middle">
          {v}
        </text>
      </g>
    ))}
    <line x1={GX0} y1={GY0} x2={GX1 + 2} y2={GY0} stroke={INK} strokeWidth={1.4} />
    <line x1={GX0} y1={GY0} x2={GX0} y2={GTOP - 10} stroke={INK} strokeWidth={1.4} />
    <text x={GX0 + 5} y={GTOP - 5} fontSize={9.2} fontWeight={900} fill={INK}>
      pH
    </text>
    <text x={GX1} y={GY0 - 5} fontSize={9.2} fontWeight={900} fill={INK} textAnchor="end">
      V (mL)
    </text>
  </g>
);

const CurveLine: React.FC<{ k: AcidKey; upTo: number; dots?: boolean; pts?: number[] }> = ({ k, upTo, dots = true, pts }) => {
  const a = ACIDS[k];
  const list = (pts ?? MEAS).filter((v) => v <= upTo + 1e-9);
  return (
    <g>
      {upTo > 0 && <polyline points={curvePoints(k, upTo)} fill="none" stroke={a.color} strokeWidth={2} strokeLinejoin="round" />}
      {dots &&
        list.map((v) => {
          const p = pHof(a, v);
          return <circle key={v} cx={gx(v)} cy={gy(p)} r={2.1} fill="#FFFFFF" stroke={a.color} strokeWidth={1.3} />;
        })}
      <circle cx={gx(upTo)} cy={gy(pHof(a, upTo))} r={3} fill={a.color} />
    </g>
  );
};

/** La construction : T1, T2, l'égale distance, la parallèle du milieu, E, puis la lecture. */
const Tangents: React.FC<{ k: AcidKey; te: number; read?: boolean }> = ({ k, te, read }) => {
  const c = constrOf(k);
  const a = ACIDS[k];
  const g1 = clamp01((te - 0.4) / 1.4);
  const g2 = clamp01((te - 1.9) / 1.4);
  const g3 = clamp01((te - 3.4) / 0.8);
  const g4 = clamp01((te - 4.2) / 1);
  const showE = te >= 5.3;
  const readOn = read && te >= 5.9;
  const seg = (p: number, b: number, g: number, dash?: boolean, w = 1.5) =>
    g > 0 && (
      <line
        x1={gx(p - (p - c.vL) * g)}
        y1={gy(M * (p - (p - c.vL) * g) + b)}
        x2={gx(p + (c.vR - p) * g)}
        y2={gy(M * (p + (c.vR - p) * g) + b)}
        stroke={PURPLE}
        strokeWidth={w}
        strokeDasharray={dash ? '4 3' : undefined}
        strokeLinecap="round"
      />
    );
  const vM = c.vR - 1.3;
  const y1 = gy(M * vM + c.b1);
  const y2 = gy(M * vM + c.b2);
  const ym = (y1 + y2) / 2;
  const tick = (y: number) => (
    <g>
      <line x1={gx(vM) - 3.5} y1={y - 1.5} x2={gx(vM) + 3.5} y2={y - 1.5} stroke={PURPLE} strokeWidth={1.2} />
      <line x1={gx(vM) - 3.5} y1={y + 1.5} x2={gx(vM) + 3.5} y2={y + 1.5} stroke={PURPLE} strokeWidth={1.2} />
    </g>
  );
  return (
    <g>
      {seg(c.p1, c.b1, g1)}
      {g1 > 0 && <circle cx={gx(c.p1)} cy={gy(pHof(a, c.p1))} r={2.4} fill={PURPLE} />}
      {seg(c.p2, c.b2, g2)}
      {g2 > 0 && <circle cx={gx(c.p2)} cy={gy(pHof(a, c.p2))} r={2.4} fill={PURPLE} />}
      {g3 > 0 && (
        <g opacity={g3}>
          <line x1={gx(vM)} y1={y1} x2={gx(vM)} y2={y2} stroke={PURPLE} strokeWidth={1} strokeDasharray="2 2" />
          {tick((y1 + ym) / 2)}
          {tick((ym + y2) / 2)}
          <circle cx={gx(vM)} cy={ym} r={2} fill={PURPLE} />
        </g>
      )}
      {g4 > 0 && (
        <line
          x1={gx(c.vL)}
          y1={gy(M * c.vL + c.bm)}
          x2={gx(c.vL + (c.vR - c.vL) * g4)}
          y2={gy(M * (c.vL + (c.vR - c.vL) * g4) + c.bm)}
          stroke={PURPLE}
          strokeWidth={1.5}
          strokeDasharray="4 3"
        />
      )}
      {readOn && (
        <g className="sp2-fade">
          <line x1={gx(c.vE)} y1={gy(c.pE)} x2={gx(c.vE)} y2={GY0} stroke={AMBER} strokeWidth={1.3} strokeDasharray="3 3" />
          <line x1={GX0} y1={gy(c.pE)} x2={gx(c.vE)} y2={gy(c.pE)} stroke={AMBER} strokeWidth={1.3} strokeDasharray="3 3" />
          <Tag x={gx(c.vE) + 42} y={GY0 - 22} text={`VBE ≈ ${a.veTxt} mL`} color={BLUE} fs={9.3} />
          <Tag x={GX0 + 34} y={gy(c.pE) - 8} text={`pHE ${a.pheTxt}`} color={AMBER} fs={9.3} />
        </g>
      )}
      {showE && (
        <g>
          <circle cx={gx(c.vE)} cy={gy(c.pE)} r={3.8} fill={AMBER} stroke="#FFFFFF" strokeWidth={1.2} className="sp2-pop" />
          <Tag x={gx(c.vE) + 14} y={gy(c.pE) + 14} text="E" color={AMBER} fs={9.2} />
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'suivi':
      return [T('on suit le '), T('pH', GREEN), T(' au pH-mètre')];
    case 'courbe':
      return [T('la courbe '), T('pH = f(V)', GREEN)];
    case 'saut':
      return [T('le '), T('saut de pH', ORANGE), T(' : l’équivalence')];
    case 'tangentes':
      return [T('méthode des '), T('tangentes parallèles', PURPLE)];
    case 'lire':
      return [T('E : '), T('VBE ≈ 21,5 mL', BLUE), T(' ; '), T('pHE ≈ 8,1', AMBER)];
    case 'relation':
      return [T('CA·VA', ORANGE), T(' = '), T('CB·VBE', BLUE)];
    case 'pas7':
      return [T('pHE '), T('n’est pas toujours 7', RED)];
    case 'fort':
      return [T('acide fort : '), T('pH = −log CA', GREEN)];
    case 'bbt':
      return [T('BBT : '), T('6 < pHE = 7 < 7,6', GREEN)];
  }
};

const RecapDosage: React.FC = () => (
  <RecapCard
    title="À retenir : le dosage pH-métrique"
    rows={[
      ['Courbe', 'pH = f(V), V : volume versé', GREEN],
      ['Point E', 'méthode des tangentes parallèles', PURPLE],
      ['À l’équivalence', 'CA·VA = CB·VBE', BLUE],
      ['Acide fort', 'pH = −log CA ; pHE = 7 : le BBT', ORANGE],
    ]}
    formula={[T('CA = '), { frac: ['CB·VBE', 'VA'], c: BLUE }]}
  />
);

/* ------------------------------------------------------------------ Scène */

/** On verse : vite loin du saut, plus lentement autour (mL en fonction du temps de la boucle). */
const CYCLE = 15;
const FADE = 0.4;
const pourV = (c: number) => (c < 1 ? 0 : c < 4 ? (16 * (c - 1)) / 3 : c < 9 ? 16 + (10 * (c - 4)) / 5 : c < 12 ? 26 + (14 * (c - 9)) / 3 : 40);
const POUR_S = 0.8;

interface Lab {
  scene: number;
  acid: AcidKey;
  /** volumes où l'élève a relevé le pH. */
  pts: number[];
  /** versement en cours : de « from » au dernier volume, depuis « at ». */
  from: number;
  at: number;
  tanAt: number | null;
  early: boolean;
  /** acides dont l'élève a trouvé E. */
  found: AcidKey[];
}
const LAB0: Lab = { scene: -1, acid: 'faible', pts: [0], from: 0, at: -10, tanAt: null, early: false, found: [] };

export const DosageStage: React.FC<StageProps<DosageState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<Lab>(LAB0);
  const L = lab.scene === sceneIndex ? lab : LAB0;
  const isLab = state.mode === 'lab';

  /* -------- manipulation -------- */
  const la = ACIDS[L.acid];
  const last = L.pts[L.pts.length - 1];
  const pourG = still ? 1 : clamp01((e - L.at) / POUR_S);
  const vShow = L.from + (last - L.from) * pourG;
  const labPouring = pourG < 1 && last > L.from;
  const te = L.tanAt === null ? -1 : still ? 30 : e - L.tanAt;
  const found = te >= 5.3 && !L.found.includes(L.acid) ? [...L.found, L.acid] : L.found;
  const nFound = found.length;
  useEffect(() => {
    if (isLab && nFound >= 2 && markDone()) onInteractiveDone();
  }, [isLab, nFound, markDone, onInteractiveDone]);

  const labSet = (next: Partial<Lab>) => setLab({ ...L, found, ...next, scene: sceneIndex });
  const pour = (step: number) => {
    if (last >= VMAX) return;
    labSet({ pts: [...L.pts, Math.min(VMAX, last + step)], from: vShow, at: e, early: false });
  };
  const onButton = (key: string) => {
    if (key === 'p2') pour(2);
    else if (key === 'p05') pour(0.5);
    else if (key === 'tan') {
      if (last >= la.ve + 3) labSet({ tanAt: L.tanAt ?? e, early: false });
      else labSet({ early: true });
    } else labSet({ acid: L.acid === 'faible' ? 'fort' : 'faible', pts: [0], from: 0, at: -10, tanAt: null, early: false });
  };

  const eFound = te >= 5.3;
  const controls = interactive && isLab && (
    <LabPanel
      fill={fill}
      title="Fais le dosage"
      buttons={[
        { key: 'p2', label: '+ 2 mL', active: false },
        { key: 'p05', label: '+ 0,5 mL', active: false },
        { key: 'tan', label: 'Tracer les tangentes', active: L.tanAt !== null },
        { key: 'acid', label: L.acid === 'faible' ? 'Acide : faible' : 'Acide : fort', active: false },
      ]}
      onButton={onButton}
      result={
        eFound
          ? L.acid === 'faible'
            ? 'E : VBE ≈ 21,5 mL, pHE ≈ 8,1 → CA = 0,10 × 21,5 / 50,0 = 4,3 × 10⁻² mol/L.'
            : 'E : VBE ≈ 22 mL, pHE ≈ 7 → CA = 10⁻² × 22 / 10 = 2,2 × 10⁻² mol/L.'
          : `V = ${fmt(last, 1)} mL : pH = ${fmt(pHof(la, last), 1)}`
      }
      hint={
        nFound >= 2
          ? 'Bravo ! Acide faible : pHE ≈ 8,1 ; acide fort : pHE = 7. Le saut est toujours à l’équivalence.'
          : nFound === 1 && eFound
            ? 'Bravo ! Change d’acide, puis recommence : où est E cette fois ?'
            : L.early
              ? 'Verse d’abord au-delà du saut (vers 25 mL) : il faut les deux côtés du saut pour les tangentes.'
              : last >= la.ve + 3
                ? 'Le saut est passé : trace les tangentes.'
                : last > la.ve - 4
                  ? 'Près du saut, verse goutte à goutte (+ 0,5 mL) : le pH change très vite.'
                  : 'Verse la soude (+ 2 mL) et regarde le pH.'
      }
    />
  );

  /* -------- décors -------- */
  const k: AcidKey = state.acid ?? 'faible';
  const c = e % CYCLE;
  const loopOp = still || !state.pour ? 1 : 0.25 + 0.75 * Math.min(1, (CYCLE - c) / FADE, e >= CYCLE ? c / FADE : 1);
  const stillV = state.pour && !state.jump && !state.compare && !state.bbt ? 24 : VMAX;
  const v = isLab ? vShow : state.before ? 0 : still ? stillV : state.pour ? pourV(c) : VMAX;
  const pouring = isLab ? labPouring : state.pour ? (still ? v < VMAX : c >= 1 && c < 12) : false;

  let left: React.ReactNode;
  if (state.compare) left = <Legend />;
  else if (state.calc) left = <CalcPanel k={k} e={e} withPH={state.start} />;
  else left = <Bench k={isLab ? L.acid : k} v={v} pouring={pouring} e={still ? 0.1 : e} labels={state.labels} bbt={state.bbt} />;

  const gk = isLab ? L.acid : k;
  const ga = ACIDS[gk];
  const graph = (
    <g>
      <Axes />
      {state.bbt && (
        <g className="sp2-fade">
          <rect x={GX0} y={gy(7.6)} width={GX1 - GX0} height={gy(6) - gy(7.6)} fill="#22C55E" opacity={0.16} />
          <text x={GX1 - 3} y={gy(6.8) + 2.5} fontSize={9.2} fontWeight={900} fill={GREEN} textAnchor="end">
            virage du BBT
          </text>
        </g>
      )}
      {state.compare && (
        <g>
          <line x1={GX0} y1={gy(7)} x2={GX1} y2={gy(7)} stroke="#94A3B8" strokeWidth={1} strokeDasharray="3 3" />
          <CurveLine k="fort" upTo={v} dots={false} />
          <CurveLine k="faible" upTo={v} dots={false} />
          {(['faible', 'fort'] as AcidKey[]).map((kk) =>
            v >= ACIDS[kk].ve + 1 ? (
              <g key={kk} className="sp2-pop">
                <circle cx={gx(constrOf(kk).vE)} cy={gy(constrOf(kk).pE)} r={3.6} fill={AMBER} stroke="#FFFFFF" strokeWidth={1.2} />
                <Tag x={gx(constrOf(kk).vE) + (kk === 'faible' ? -30 : 34)} y={gy(constrOf(kk).pE) + (kk === 'faible' ? -6 : 14)} text={`pHE ${ACIDS[kk].pheTxt}`} color={ACIDS[kk].color} fs={9.3} />
              </g>
            ) : null,
          )}
        </g>
      )}
      {!state.compare && <CurveLine k={gk} upTo={v} pts={isLab ? (pourG >= 1 ? L.pts : L.pts.slice(0, -1)) : undefined} />}
      {state.jump && v >= ga.ve + 1.5 && (
        <g className="sp2-fade">
          <Tag x={238} y={160} text="monte lentement" color={MUTED} fs={9.3} />
          <line x1={gx(ga.ve) + 12} y1={gy(5.4)} x2={gx(ga.ve) + 12} y2={gy(10.6)} stroke={ORANGE} strokeWidth={1.8} />
          <path d={`M${gx(ga.ve) + 8} ${gy(10.6) + 6} L${gx(ga.ve) + 12} ${gy(10.6)} L${gx(ga.ve) + 16} ${gy(10.6) + 6}`} fill="none" stroke={ORANGE} strokeWidth={1.8} />
          <Tag x={gx(ga.ve) + 48} y={gy(8) + 3} text="saut de pH" color={ORANGE} fs={9.2} />
        </g>
      )}
      {(state.tangents || (isLab && L.tanAt !== null)) && <Tangents k={gk} te={isLab ? te : still ? 30 : e} read={state.read || isLab} />}
      {state.start && (
        <g className="sp2-fade">
          <circle cx={gx(0)} cy={gy(pHof(ga, 0))} r={6} fill="none" stroke={PURPLE} strokeWidth={1.8} />
          <Tag x={236} y={178} text="départ : pH ≈ 1,7" color={PURPLE} fs={9.3} />
        </g>
      )}
    </g>
  );

  return (
    <StageShell
      label="Dosage pH-métrique : la courbe pH = f(V) et le point d'équivalence"
      fill={fill}
      still={still}
      bg="#E2E8F0"
      controls={controls}
      controlsHost={controlsHost}
      overlay={state.overlay === 'recap' ? <RecapDosage /> : undefined}
    >
      <g opacity={loopOp}>
        {left}
        {graph}
      </g>
      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};
