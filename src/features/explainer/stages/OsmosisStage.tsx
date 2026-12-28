/**
 * L'osmose, l'osmomètre de Dutrochet et la pression osmotique (2nde C, SVT, leçon 11, mini-leçon 2). Fait avec le
 * kit partagé.
 *  - « bench » : l'osmomètre du cours (entonnoir fermé par une membrane semi-perméable, rempli d'une solution de
 *    sucre, tube fin gradué, plongé dans l'eau distillée d'un cristallisoir). En quelques heures (accéléré), le
 *    niveau monte de h₀ à h₁ dans le tube, celui du cristallisoir baisse un peu ;
 *  - « zoom » : tout près de la membrane, l'eau passe dans les deux sens mais surtout vers la solution ; le sucre ne
 *    passe pas ;
 *  - « utube » : deux compartiments A et B séparés par la membrane (tube en U) ; l'eau va vers le plus concentré en
 *    particules, les niveaux se décalent ; isotonie : rien ne bouge ; option piston : la pression osmotique ;
 *  - « formula » (Pos = n · R · C · T), « ions » (glucose 1, NaCl 2, CaCl₂ 3 particules), « calc » (l'exemple du
 *    cours, 28 °C) ;
 *  - « lab » : l'élève règle les deux solutions (soluté et concentration de A, glucose en B).
 * Pression en atm avec R = 0,082 L·atm·mol⁻¹·K⁻¹ et T = 301 K (28 °C), comme l'exemple du cours.
 */
import React, { useEffect, useState } from 'react';
import type { StageProps } from '../types';
import { Arrow, Formula, Label, LabPanel, RecapCard, StageShell, Tag, TopCard } from '../parts/kit';
import { COL, T, fmt, useSceneClock, type Part } from '../parts/kitBase';

type CardKey = 'dutrochet' | 'monte' | 'membrane' | 'sens' | 'iso' | 'pression' | 'formule' | 'n' | 'calc' | 'calc2' | 'piege';
type Solute = 'eau' | 'glucose' | 'sel';
export interface Sol {
  s: Solute;
  /** concentration molaire du soluté (mol/L) */
  c: number;
}

export interface OsmosisState {
  mode: 'bench' | 'zoom' | 'utube' | 'formula' | 'ions' | 'calc' | 'lab';
  /** bench : le niveau monte (sinon : le montage au départ). */
  run?: boolean;
  /** bench : les noms du montage. */
  marks?: boolean;
  /** utube : les deux solutions (A à gauche, B à droite). */
  a?: Sol;
  b?: Sol;
  /** utube : on appuie sur la solution B avec un piston. */
  piston?: boolean;
  /** calc : première ou deuxième partie de l'exemple. */
  step?: 1 | 2;
  card?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, purple: PURPLE, red: RED, ink: INK, muted: MUTED } = COL;
const FADE = 0.4;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (v: number) => {
  const c = clamp01(v);
  return c * c * (3 - 2 * c);
};
const rnd = (i: number, salt: number) => {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const WATER = '#DBEAFE';
const SOLN = '#DDD6FE';
const SUGAR = '#7C3AED';
const NA = '#64748B';
const CLI = '#16A34A';
const GLASS = '#64748B';
const R_GAS = 0.082;
const T_ABS = 301;
const nOf = (s: Solute) => (s === 'sel' ? 2 : s === 'glucose' ? 1 : 0);
const posOf = (sol: Sol) => nOf(sol.s) * R_GAS * sol.c * T_ABS;
const solName = (sol: Sol) => (sol.s === 'eau' || sol.c === 0 ? 'eau' : `${sol.s === 'sel' ? 'sel' : 'glucose'} ${fmt(sol.c, Math.round(sol.c * 100) % 10 ? 2 : 1)} mol/L`);

/* ------------------------------------------------------------------ L'osmomètre de Dutrochet */

const RISE = 9;
const CYCLE = 13;
const H0 = 140;
const H1 = 78;

const Bench: React.FC<{ f: number; marks?: boolean; moving: boolean; e: number }> = ({ f, marks, moving, e }) => {
  const k = (1 - Math.exp(-2.2 * f)) / (1 - Math.exp(-2.2));
  const yS = H0 - (H0 - H1) * k;
  const yW = 182 + 3 * k;
  const hours = Math.round(3 * f);
  const sugar: React.ReactNode[] = [];
  for (let j = 0; j < 16; j++) {
    // dans le cône (entre la membrane y 206 et le haut du cône y 150)
    const v = rnd(j, 1);
    const y = 158 + v * 44;
    const half = 6 + ((y - 150) / 56) * 54 - 6;
    const x = 200 + (rnd(j, 2) * 2 - 1) * half * 0.85;
    sugar.push(<circle key={j} cx={x} cy={y + Math.sin(e * 1.3 + j) * 0.8} r={2.6} fill={SUGAR} opacity={0.85 - 0.25 * k} />);
  }
  return (
    <g>
      <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      {/* support */}
      <rect x={366} y={58} width={5} height={172} rx={2} fill="#94A3B8" />
      <rect x={346} y={228} width={42} height={5} rx={2} fill="#94A3B8" />
      <rect x={206} y={97} width={162} height={4} rx={2} fill="#94A3B8" />
      <rect x={191} y={94} width={18} height={10} rx={3} fill="none" stroke="#94A3B8" strokeWidth={2} />
      {/* cristallisoir */}
      <rect x={91} y={yW} width={218} height={228 - yW} fill={WATER} />
      <path d="M90 160 L90 228 L310 228 L310 160" fill="none" stroke={GLASS} strokeWidth={2} />
      {/* solution dans l'entonnoir */}
      <path d={`M141 206 L195 151 L195 ${yS} L205 ${yS} L205 151 L259 206 Z`} fill={SOLN} opacity={1 - 0.2 * k} />
      {sugar}
      {/* entonnoir + tube fin */}
      <path d="M140 206 L194 150 L194 58 M260 206 L206 150 L206 58" fill="none" stroke={GLASS} strokeWidth={2} />
      {Array.from({ length: 12 }, (_, j) => (
        <line key={j} x1={206} y1={62 + j * 8} x2={j % 2 ? 209 : 212} y2={62 + j * 8} stroke={MUTED} strokeWidth={0.8} />
      ))}
      <line x1={140} y1={206} x2={260} y2={206} stroke="#475569" strokeWidth={2.6} strokeDasharray="4 2" />
      {/* l'eau entre par la membrane */}
      {moving &&
        [160, 182, 218, 240].map((x, j) => {
          const c = (e * 0.9 + j * 0.27) % 1;
          return <circle key={x} cx={x} cy={220 - 22 * c} r={2} fill={BLUE} opacity={Math.min(1, c / 0.15, (1 - c) / 0.15)} />;
        })}
      {moving && <Arrow x={120} y={222} dx={0} dy={-22} color={BLUE} w={2.4} />}
      {moving && (
        <text x={120} y={234} fontSize={7} fontWeight={900} fill={BLUE} textAnchor="middle">
          l’eau entre
        </text>
      )}
      {/* niveaux */}
      <line x1={160} y1={H0} x2={193} y2={H0} stroke={MUTED} strokeWidth={0.9} strokeDasharray="3 2" />
      <text x={154} y={H0 + 3} fontSize={9.2} fontWeight={900} fill={MUTED} textAnchor="end">
        h₀
      </text>
      {k > 0.12 && (
        <g>
          <line x1={160} y1={yS} x2={193} y2={yS} stroke={PURPLE} strokeWidth={0.9} strokeDasharray="3 2" />
          <text x={154} y={yS + 3} fontSize={9.2} fontWeight={900} fill={PURPLE} textAnchor="end">
            h₁
          </text>
          <line x1={172} y1={yS + 2} x2={172} y2={H0 - 2} stroke={ORANGE} strokeWidth={1.4} />
          <path d={`M169 ${yS + 6} L172 ${yS + 1} L175 ${yS + 6}`} fill="none" stroke={ORANGE} strokeWidth={1.4} />
          <text x={164} y={(yS + H0) / 2 + 3} fontSize={9.2} fontWeight={900} fill={ORANGE} textAnchor="end">
            Δh
          </text>
        </g>
      )}
      {f > 0 && <Tag x={60} y={70} text={`après ${hours} h`} color={MUTED} fs={9.2} />}
      {marks && (
        <g className="sp2-fade">
          <line x1={250} y1={68} x2={207} y2={78} stroke={MUTED} strokeWidth={0.9} />
          <Label x={290} y={70} text="tube fin gradué" color={MUTED} fs={9.2} />
          <line x1={62} y1={147} x2={170} y2={184} stroke={PURPLE} strokeWidth={0.9} />
          <Label x={62} y={150} text="solution de sucre" color={PURPLE} fs={9.2} />
          <line x1={62} y1={197} x2={146} y2={206} stroke="#475569" strokeWidth={0.9} />
          <Label x={69} y={200} text="membrane semi-perméable" color="#475569" fs={8.5} />
          <line x1={336} y1={147} x2={290} y2={196} stroke={BLUE} strokeWidth={0.9} />
          <Label x={336} y={150} text="eau distillée" color={BLUE} fs={9.2} />
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Tout près de la membrane */

const PORES = Array.from({ length: 10 }, (_, j) => 72 + 16 * j);

const Zoom: React.FC<{ e: number; still?: boolean }> = ({ e, still }) => {
  const t = still ? 2.2 : e;
  const dots: React.ReactNode[] = [];
  // eau qui traverse : 8 vers la solution (à droite), 3 vers l'eau pure
  for (let j = 0; j < 11; j++) {
    const toRight = j < 8;
    const D = 3.2 + rnd(j, 3) * 1.6;
    const c = ((t + rnd(j, 4) * D) % D) / D;
    const y0 = PORES[(j * 3) % 10];
    const x = toRight ? 40 + 320 * c : 360 - 320 * c;
    const y = y0 + Math.sin(c * 9 + j) * 6 * Math.min(1, Math.abs(x - 200) / 30);
    dots.push(<circle key={`m${j}`} cx={x} cy={y} r={2.4} fill={BLUE} opacity={Math.min(1, c / 0.08, (1 - c) / 0.08)} />);
  }
  // eau qui reste de son côté (plus d'eau libre à gauche)
  for (let j = 0; j < 22; j++) {
    const left = j < 14;
    const x = (left ? 22 : 222) + rnd(j, 5) * 156 + Math.sin(t * 1.7 + j) * 3;
    const y = 76 + rnd(j, 6) * 140 + Math.cos(t * 1.3 + j * 2) * 3;
    dots.push(<circle key={`s${j}`} cx={x} cy={y} r={2.4} fill={BLUE} opacity={0.75} />);
  }
  // le sucre : ne passe pas (l'un d'eux vient taper la membrane et repart)
  const sugar: React.ReactNode[] = [];
  for (let j = 0; j < 7; j++) {
    let x = 236 + rnd(j, 7) * 130 + Math.sin(t * 0.9 + j) * 4;
    const y = 82 + rnd(j, 8) * 132 + Math.cos(t * 0.8 + j) * 4;
    if (j === 0) {
      const c = (t % 4) / 4;
      x = 210 + 70 * Math.abs(1 - 2 * c);
    }
    sugar.push(
      <g key={j}>
        <circle cx={x} cy={y} r={6.5} fill={SUGAR} />
        <text x={x} y={y + 2.2} fontSize={9.2} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
          S
        </text>
      </g>,
    );
  }
  return (
    <g>
      <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      <rect x={12} y={56} width={186} height={178} rx={8} fill={WATER} opacity={0.7} />
      <rect x={202} y={56} width={186} height={178} rx={8} fill={SOLN} opacity={0.8} />
      {dots}
      {sugar}
      {/* la membrane et ses pores */}
      {PORES.map((y, j) => (
        <rect key={j} x={197} y={(j ? PORES[j - 1] : 56) + 3.5} width={6} height={y - 3.5 - ((j ? PORES[j - 1] : 56) + 3.5)} fill="#475569" />
      ))}
      <rect x={197} y={PORES[9] + 3.5} width={6} height={234 - PORES[9] - 3.5} fill="#475569" />
      <text x={100} y={68} fontSize={9.2} fontWeight={900} fill={BLUE} textAnchor="middle">
        eau distillée
      </text>
      <text x={300} y={68} fontSize={9.2} fontWeight={900} fill={PURPLE} textAnchor="middle">
        solution de sucre
      </text>
      <Arrow x={176} y={92} dx={48} dy={0} color={BLUE} w={4} />
      <Label x={152} y={96} text="beaucoup" color={BLUE} fs={9.3} anchor="end" />
      <Arrow x={220} y={116} dx={-40} dy={0} color={BLUE} w={1.6} />
      <Label x={226} y={120} text="peu" color={BLUE} fs={9.3} anchor="start" />
      <Tag x={300} y={226} text="le sucre ne passe pas" color={SUGAR} fs={9.3} />
      <Tag x={100} y={226} text="membrane semi-perméable" color="#475569" fs={9.3} />
    </g>
  );
};

/* ------------------------------------------------------------------ Le tube en U */

const BASE = 120;
const unitsOf = (sol: Sol) => (sol.s === 'eau' ? 0 : Math.round(sol.c * 40));

const Particles: React.FC<{ sol: Sol; side: 0 | 1; y: number }> = ({ sol, side, y }) => {
  const n = unitsOf(sol) * nOf(sol.s);
  const out: React.ReactNode[] = [];
  for (let j = 0; j < n; j++) {
    const u = rnd(j, 11 + side);
    const v = rnd(j, 17 + side);
    const arm = rnd(j, 23 + side) < 0.62;
    // dans le bas du tube, on laisse libre la membrane et ses flèches
    const x = arm ? (side ? 234 : 114) + u * 52 : (side ? 216 : 114) + u * 70;
    const yy = arm ? y + 5 + v * (191 - y - 5) : 200 + v * 22;
    if (sol.s === 'glucose') out.push(<circle key={j} cx={x} cy={yy} r={3.2} fill={SUGAR} />);
    else out.push(<circle key={j} cx={x} cy={yy} r={j % 2 ? 3 : 2.3} fill={j % 2 ? CLI : NA} />);
  }
  return <g>{out}</g>;
};

/** Le tube en U : `d` = de combien (px) le niveau de A est au-dessus de celui de B. */
const UTube: React.FC<{ a: Sol; b: Sol; d: number; flow: number; pistonY?: number; showTonic?: boolean }> = ({ a, b, d, flow, pistonY, showTonic = true }) => {
  const yA = BASE - d / 2;
  const yB = BASE + d / 2;
  const pa = posOf(a);
  const pb = posOf(b);
  const tonic = (me: number, other: number) => (Math.abs(me - other) < 0.01 ? 'isotonique' : me > other ? 'hypertonique' : 'hypotonique');
  return (
    <g>
      <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      {/* liquides */}
      <path d={`M111 ${yA} L169 ${yA} L169 197 L200 197 L200 225 L111 225 Z`} fill={a.s === 'eau' || a.c === 0 ? WATER : SOLN} />
      <path d={`M231 ${yB} L289 ${yB} L289 225 L200 225 L200 197 L231 197 Z`} fill={b.s === 'eau' || b.c === 0 ? WATER : SOLN} />
      <Particles sol={a} side={0} y={yA} />
      <Particles sol={b} side={1} y={yB} />
      {/* verre */}
      <path d="M110 66 L110 226 L290 226 L290 66 M170 66 L170 196 L230 196 L230 66" fill="none" stroke={GLASS} strokeWidth={2} />
      <line x1={200} y1={197} x2={200} y2={225} stroke="#475569" strokeWidth={2.6} strokeDasharray="3 2" />
      {/* niveaux de départ */}
      <line x1={112} y1={BASE} x2={168} y2={BASE} stroke={MUTED} strokeWidth={0.8} strokeDasharray="2 2" opacity={0.6} />
      <line x1={232} y1={BASE} x2={288} y2={BASE} stroke={MUTED} strokeWidth={0.8} strokeDasharray="2 2" opacity={0.6} />
      {/* le passage de l'eau */}
      {flow > 0.05 && <Arrow x={180} y={211} dx={40} dy={0} color={BLUE} w={3.4} />}
      {flow < -0.05 && <Arrow x={220} y={211} dx={-40} dy={0} color={BLUE} w={3.4} />}
      {Math.abs(flow) <= 0.05 && (
        <g>
          <Arrow x={184} y={205} dx={32} dy={0} color={BLUE} w={1.6} />
          <Arrow x={216} y={217} dx={-32} dy={0} color={BLUE} w={1.6} />
        </g>
      )}
      <Label x={140} y={60} text={`A : ${solName(a)}`} color={a.s === 'eau' || a.c === 0 ? BLUE : PURPLE} fs={9.2} />
      <Label x={260} y={60} text={`B : ${solName(b)}`} color={b.s === 'eau' || b.c === 0 ? BLUE : PURPLE} fs={9.2} />
      {showTonic && (
        <g>
          <Tag x={60} y={150} text={tonic(pa, pb)} color={Math.abs(pa - pb) < 0.01 ? GREEN : pa > pb ? ORANGE : BLUE} fs={9.3} />
          <Tag x={340} y={150} text={tonic(pb, pa)} color={Math.abs(pa - pb) < 0.01 ? GREEN : pb > pa ? ORANGE : BLUE} fs={9.3} />
        </g>
      )}
      {pistonY !== undefined && (
        <g>
          <line x1={260} y1={68} x2={260} y2={pistonY - 8} stroke="#475569" strokeWidth={3} />
          <rect x={232} y={pistonY - 8} width={56} height={8} rx={2} fill="#94A3B8" stroke="#475569" strokeWidth={1} />
          <Arrow x={316} y={pistonY - 40} dx={0} dy={30} color={RED} w={3} />
          <text x={349} y={pistonY - 22} fontSize={9.2} fontWeight={900} fill={RED} textAnchor="middle">
            pression
          </text>
          <text x={349} y={pistonY - 12} fontSize={9.2} fontWeight={900} fill={RED} textAnchor="middle">
            osmotique
          </text>
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Formule, particules, calcul */

const FormulaPanel: React.FC = () => {
  const rows: [string, string, string][] = [
    ['n', 'nombre de particules par molécule dissoute', ORANGE],
    ['R', '= 0,082 L·atm·mol⁻¹·K⁻¹ (constante)', MUTED],
    ['C', 'concentration molaire, en mol/L (C = c / M)', BLUE],
    ['T', 'température en kelvins : T = θ + 273', RED],
  ];
  return (
    <g>
      <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      {rows.map(([l, t, c], j) => (
        <g key={l} className="sp2-fade" style={{ animationDelay: `${j * 0.5}s` }}>
          <circle cx={42} cy={76 + j * 38} r={13} fill={c} />
          <text x={42} y={81 + j * 38} fontSize={14} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
            {l}
          </text>
          <text x={64} y={80 + j * 38} fontSize={10.5} fontWeight={800} fill={INK}>
            {t}
          </text>
        </g>
      ))}
      <Tag x={200} y={232} text="Pos en atmosphères (atm)" color={PURPLE} fs={9.2} />
    </g>
  );
};

const ION_CYCLE = 7;
const Ions: React.FC<{ e: number; still?: boolean }> = ({ e, still }) => {
  const c = still ? 4 : e % ION_CYCLE;
  const s = smooth((c - 1.4) / 1.4);
  const op = still ? 1 : 0.25 + 0.75 * Math.min(1, (ION_CYCLE - c) / FADE, e >= ION_CYCLE ? c / FADE : 1);
  const cols: { x: number; name: string; parts: { r: number; fill: string; t: string; dx: number; dy: number }[]; n: string }[] = [
    { x: 72, name: 'glucose', parts: [{ r: 11, fill: SUGAR, t: 'G', dx: 0, dy: 0 }], n: 'n = 1' },
    {
      x: 200,
      name: 'sel (NaCl)',
      parts: [
        { r: 7.5, fill: NA, t: 'Na⁺', dx: -26, dy: 0 },
        { r: 10, fill: CLI, t: 'Cl⁻', dx: 26, dy: 0 },
      ],
      n: 'n = 2',
    },
    {
      x: 328,
      name: 'CaCl₂',
      parts: [
        { r: 9, fill: ORANGE, t: 'Ca²⁺', dx: 0, dy: -24 },
        { r: 10, fill: CLI, t: 'Cl⁻', dx: -26, dy: 18 },
        { r: 10, fill: CLI, t: 'Cl⁻', dx: 26, dy: 18 },
      ],
      n: 'n = 3',
    },
  ];
  return (
    <g>
      <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      <g opacity={op}>
        {cols.map((col) => (
          <g key={col.name}>
            <rect x={col.x - 56} y={74} width={112} height={118} rx={12} fill={WATER} opacity={0.6} />
            <text x={col.x} y={68} fontSize={9.2} fontWeight={900} fill={INK} textAnchor="middle">
              {col.name}
            </text>
            {col.parts.map((p, j) => {
              const joined = col.parts.length > 1 ? 0.32 : 1;
              const x = col.x + p.dx * (joined + (1 - joined) * s);
              const y = 132 + p.dy * (joined + (1 - joined) * s);
              return (
                <g key={j}>
                  <circle cx={x} cy={y} r={p.r} fill={p.fill} stroke="#FFFFFF" strokeWidth={1} />
                  <text x={x} y={y + 2.6} fontSize={p.r > 9 ? 7 : 6} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
                    {p.t}
                  </text>
                </g>
              );
            })}
            {s > 0.6 && (
              <g className="sp2-fade">
                <Tag x={col.x} y={214} text={col.n} color={ORANGE} fs={9.2} />
                <text x={col.x} y={232} fontSize={9.3} fontWeight={900} fill={MUTED} textAnchor="middle">
                  {col.parts.length === 1 ? '1 particule' : `${col.parts.length} particules`}
                </text>
              </g>
            )}
          </g>
        ))}
      </g>
    </g>
  );
};

const CALC: Record<1 | 2, Part[][]> = {
  1: [
    [T('à 28 °C : '), T('T = 28 + 273 = 301 K', RED)],
    [T('sel : NaCl → Na⁺ + Cl⁻, donc '), T('n = 2', ORANGE)],
    [T('Pos₁ = '), T('2', ORANGE), T(' × 0,082 × '), T('0,1', BLUE), T(' × '), T('301', RED)],
    [T('Pos₁ ≈ '), T('4,94 atm', PURPLE)],
  ],
  2: [
    [T('glucose : reste entier, donc '), T('n = 1', ORANGE)],
    [T('C₂ = 36 / 180 = '), T('0,2 mol/L', BLUE)],
    [T('Pos₂ = '), T('1', ORANGE), T(' × 0,082 × '), T('0,2', BLUE), T(' × '), T('301', RED)],
    [T('Pos₂ ≈ '), T('4,94 atm', PURPLE)],
    [T('Pos₁ = Pos₂ : '), T('isotoniques', GREEN)],
  ],
};
const Calc: React.FC<{ e: number; still?: boolean; step: 1 | 2 }> = ({ e, still, step }) => {
  const lines = CALC[step];
  return (
    <g>
      <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      {lines.map((l, j) => {
        const show = still || e > 0.6 + j * 1.8;
        if (!show) return null;
        return (
          <g key={j} className="sp2-fade">
            <Formula parts={l} x={200} y={82 + j * (step === 1 ? 40 : 33)} fs={12.5} />
          </g>
        );
      })}
    </g>
  );
};

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'dutrochet':
      return [T('l’osmomètre de '), T('Dutrochet', PURPLE)];
    case 'monte':
      return [T('le niveau '), T('monte', ORANGE), T(' dans le tube')];
    case 'membrane':
      return [T('membrane '), T('semi-perméable', MUTED), T(' : l’eau passe')];
    case 'sens':
      return [T('hypotonique', BLUE), T(' → '), T('hypertonique', ORANGE)];
    case 'iso':
      return [T('isotoniques', GREEN), T(' : les niveaux ne bougent pas')];
    case 'pression':
      return [T('la '), T('pression osmotique', RED)];
    case 'formule':
      return [T('Pos = '), T('n', ORANGE), T(' · '), T('R', MUTED), T(' · '), T('C', BLUE), T(' · '), T('T', RED)];
    case 'n':
      return [T('n', ORANGE), T(' : le nombre de particules')];
    case 'calc':
      return [T('exemple : le '), T('sel', CLI), T(' à 0,1 mol/L')];
    case 'calc2':
      return [T('exemple : le '), T('glucose', SUGAR), T(' à 36 g/L')];
    case 'piege':
      return [T('ce qui compte : '), T('n × C', ORANGE)];
  }
};

const RecapOsmosis: React.FC = () => (
  <RecapCard
    title="À retenir : l’osmose"
    rows={[
      ['Osmose', 'l’eau traverse une membrane semi-perméable', BLUE],
      ['Sens', 'du moins concentré vers le plus concentré', ORANGE],
      ['Isotoniques', 'même pression : l’eau ne bouge pas', GREEN],
      ['n', 'glucose 1, NaCl 2, CaCl₂ 3', PURPLE],
      ['T', 'en kelvins : T = θ + 273', RED],
    ]}
    formula={[T('Pos = '), T('n', ORANGE), T(' · R · '), T('C', BLUE), T(' · '), T('T', RED)]}
  />
);

/* ------------------------------------------------------------------ Scène */

interface Lab {
  scene: number;
  sa: Solute;
  ca: number;
  cb: number;
  /** niveau (px) au dernier réglage, et quand */
  d0: number;
  since: number;
}
const LAB0: Lab = { scene: -1, sa: 'glucose', ca: 0.1, cb: 0.1, d0: 0, since: 0 };
const TAU = 1.4;
const PX_PER_ATM = 9;
const targetD = (a: Sol, b: Sol) => Math.max(-44, Math.min(44, PX_PER_ATM * (posOf(a) - posOf(b))));
const levelAt = (L: Lab, e: number) => {
  const a: Sol = { s: L.sa, c: L.ca };
  const b: Sol = { s: 'glucose', c: L.cb };
  const tgt = targetD(a, b);
  return tgt + (L.d0 - tgt) * Math.exp(-Math.max(0, e - L.since) / TAU);
};

export const OsmosisStage: React.FC<StageProps<OsmosisState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<Lab>(LAB0);
  const [seen, setSeen] = useState<{ scene: number; keys: string[] }>({ scene: -1, keys: [] });
  const L = lab.scene === sceneIndex ? lab : LAB0;
  const isLab = state.mode === 'lab';

  /* -------- manipulation : l'eau vers A, l'eau vers B, puis l'isotonie sel / glucose de l'exemple -------- */
  const la: Sol = { s: L.sa, c: L.ca };
  const lb: Sol = { s: 'glucose', c: L.cb };
  const diff = posOf(la) - posOf(lb);
  const keyNow = !isLab ? null : diff > 0.3 ? 'versA' : diff < -0.3 ? 'versB' : Math.abs(diff) < 0.01 && L.sa === 'sel' && L.cb > 0 ? 'iso' : null;
  const keys = seen.scene === sceneIndex ? seen.keys : [];
  const allKeys = keyNow && !keys.includes(keyNow) ? [...keys, keyNow] : keys;
  const ok = ['versA', 'versB', 'iso'].every((k) => allKeys.includes(k));
  useEffect(() => {
    if (isLab && ok && markDone()) onInteractiveDone();
  }, [isLab, ok, markDone, onInteractiveDone]);
  const labSet = (next: Partial<Lab>) => {
    setSeen({ scene: sceneIndex, keys: allKeys });
    setLab({ ...L, ...next, d0: levelAt(L, e), since: e, scene: sceneIndex });
  };

  const controls = interactive && isLab && (
    <LabPanel
      fill={fill}
      title="Règle les deux solutions (28 °C)"
      sliders={[
        { key: 'a', name: 'C A', value: L.ca, min: 0, max: 0.4, step: 0.1, unit: 'mol/L', tone: 'purple', aria: 'Concentration de la solution A' },
        { key: 'b', name: 'C B', value: L.cb, min: 0, max: 0.4, step: 0.1, unit: 'mol/L', tone: 'blue', aria: 'Concentration de glucose de la solution B' },
      ]}
      onSlide={(k, v) => labSet(k === 'a' ? { ca: Math.round(v * 10) / 10 } : { cb: Math.round(v * 10) / 10 })}
      buttons={[{ key: 's', label: L.sa === 'sel' ? 'Soluté de A : sel (NaCl)' : 'Soluté de A : glucose', active: false }]}
      onButton={() => labSet({ sa: L.sa === 'sel' ? 'glucose' : 'sel' })}
      result={`Pos A = ${fmt(posOf(la), 2)} atm ; Pos B = ${fmt(posOf(lb), 2)} atm → ${
        Math.abs(diff) < 0.01 ? 'isotoniques : l’eau ne bouge pas' : diff > 0 ? 'l’eau va de B vers A' : 'l’eau va de A vers B'
      }`}
      hint={
        ok
          ? 'Bravo ! L’eau va toujours vers la plus forte pression osmotique ; sel à 0,1 et glucose à 0,2 : isotoniques.'
          : !allKeys.includes('versA') || !allKeys.includes('versB')
            ? 'Fais aller l’eau vers A, puis vers B (B contient du glucose).'
            : 'Maintenant, mets du sel dans A : trouve les réglages où les deux solutions sont isotoniques.'
      }
    />
  );

  let body: React.ReactNode;
  if (state.mode === 'zoom') body = <Zoom e={e} still={still} />;
  else if (state.mode === 'formula') body = <FormulaPanel />;
  else if (state.mode === 'ions') body = <Ions e={e} still={still} />;
  else if (state.mode === 'calc') body = <Calc e={e} still={still} step={state.step ?? 1} />;
  else if (isLab) {
    const d = still ? targetD(la, lb) : levelAt(L, e);
    body = <UTube a={la} b={lb} d={d} flow={Math.abs(diff) < 0.01 ? 0 : -Math.sign(diff)} />;
  } else if (state.mode === 'utube') {
    const a = state.a ?? { s: 'eau', c: 0 };
    const b = state.b ?? { s: 'glucose', c: 0.2 };
    const tgt = targetD(a, b);
    const flowSign = Math.abs(posOf(a) - posOf(b)) < 0.01 ? 0 : posOf(b) > posOf(a) ? 1 : -1;
    if (state.piston) {
      // la solution B monte, puis le piston appuie et la ramène : la pression osmotique
      const PC = 11;
      const c = still ? 9 : e % PC;
      const rise = 1 - Math.exp(-c / 1.2);
      const push = smooth((c - 5.8) / 2.2);
      const dB = 40 * rise * (1 - push);
      const yB = BASE + dB / 2;
      const yDown = 78 + (yB - 78) * smooth((c - 4.8) / 1);
      const pistonY = c < 4.8 ? undefined : yDown;
      const op = still ? 1 : 0.25 + 0.75 * Math.min(1, (PC - c) / FADE, e >= PC ? c / FADE : 1);
      body = (
        <g opacity={op}>
          <UTube a={a} b={b} d={-dB} flow={c < 5.8 ? 1 : 0} pistonY={pistonY} showTonic={false} />
        </g>
      );
    } else {
      const RC = 9;
      const c = still ? 8 : e % RC;
      const k = 1 - Math.exp(-c / 1.3);
      const op = still || tgt === 0 ? 1 : 0.25 + 0.75 * Math.min(1, (RC - c) / FADE, e >= RC ? c / FADE : 1);
      body = (
        <g opacity={op}>
          <UTube a={a} b={b} d={tgt * k} flow={flowSign} />
        </g>
      );
    }
  } else {
    const c = still ? 9 : e % CYCLE;
    const f = state.run ? Math.min(1, c / RISE) : 0;
    const op = still || !state.run ? 1 : 0.25 + 0.75 * Math.min(1, (CYCLE - c) / FADE, e >= CYCLE ? c / FADE : 1);
    body = (
      <g opacity={op}>
        <Bench f={f} marks={state.marks} moving={!!state.run && f < 1 && !still} e={still ? 0 : e} />
      </g>
    );
  }

  return (
    <StageShell
      label="L'osmose : l'eau traverse une membrane semi-perméable vers la solution la plus concentrée"
      fill={fill}
      still={still}
      bg="#E2E8F0"
      controls={controls}
      controlsHost={controlsHost}
      overlay={state.overlay === 'recap' ? <RecapOsmosis /> : undefined}
    >
      {body}
      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};
