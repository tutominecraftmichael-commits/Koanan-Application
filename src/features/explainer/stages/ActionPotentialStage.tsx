/**
 * Le potentiel d'action monophasique et ses phases (Tle C, SVT, leçon 1, mini-leçon 3 ; même sujet en Tle D,
 * leçon 2, mini-leçon 3). Fait avec le kit partagé.
 *  - « bench » : le montage. Un axone dans un liquide physiologique ; à gauche, le stimulateur et ses deux
 *    électrodes excitatrices ; à droite, deux électrodes réceptrices reliées à l'oscilloscope. R2 s'enfonce : le
 *    spot passe de 0 à −70 mV (potentiel de repos). Une stimulation efficace : l'influx (la zone où les charges
 *    s'inversent) court le long de l'axone ; quand il passe sous R2, le spot trace le potentiel d'action. Avec les
 *    deux électrodes à la surface : un potentiel diphasique ;
 *  - « curve » : la courbe en grand (A à F) et, dessous, la membrane au même instant : canaux à Na⁺ et à K⁺
 *    voltage dépendants, pompe Na⁺/K⁺, ions qui passent, charges des deux faces ; une phase à la fois (rejouée en
 *    boucle) ou toute la courbe ;
 *  - « lab » : l'élève fait défiler le temps et s'arrête dans chaque phase.
 * Valeurs typiques (dessin) : repos −70 mV, sommet +30 mV, hyperpolarisation −80 mV, en quelques millisecondes.
 */
import React, { useEffect, useState } from 'react';
import type { StageProps } from '../types';
import { Arrow, Label, LabPanel, RecapCard, StageShell, Tag, TopCard } from '../parts/kit';
import { COL, T, useSceneClock, type Part } from '../parts/kitBase';

type PhaseKey = 'AB' | 'BC' | 'C' | 'CD' | 'DE' | 'EF';
type SegKey = Exclude<PhaseKey, 'C'>;
type CardKey = 'montage' | 'repos' | 'influx' | 'courbe' | 'AB' | 'BC' | 'inversion' | 'CD' | 'DE' | 'EF' | 'diphasique';

export interface ActionPotentialState {
  mode: 'bench' | 'curve' | 'lab';
  /** bench : R2 à la surface, en train de s'enfoncer, ou enfoncée. */
  insert?: 'no' | 'go' | 'yes';
  /** bench : une stimulation efficace, rejouée en boucle. */
  stim?: boolean;
  /** bench : une électrode enfoncée (monophasique) ou les deux à la surface (diphasique). */
  electrodes?: 'mono' | 'di';
  /** bench : les noms du montage. */
  marks?: boolean;
  /** curve : la phase regardée (rejouée en boucle), ou toute la courbe. */
  phase?: PhaseKey | 'all';
  card?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, purple: PURPLE, red: RED, ink: INK, muted: MUTED, amber: AMBER } = COL;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const ease = (u: number) => 0.5 - 0.5 * Math.cos(Math.PI * clamp01(u));
const FADE = 0.4;

/* ------------------------------------------------------------------ Le potentiel d'action (temps en ms) */

const TB = 1.0;
const TC = 1.5;
const TE = 2.9;
const TF = 4.5;
const V_REST = -70;
const V_PEAK = 30;
const V_HYP = -80;
/** D : le spot repasse par −70 mV en descendant (la descente C → E est d'un seul trait). */
const TD = TC + (TE - TC) * (Math.acos(1 - 2 * ((V_PEAK - V_REST) / (V_PEAK - V_HYP))) / Math.PI);
const T0 = -0.3;
const T1 = 5.3;
const ART = 0.08;

const core = (t: number) =>
  t < TB
    ? V_REST
    : t < TC
      ? V_REST + (V_PEAK - V_REST) * ease((t - TB) / (TC - TB))
      : t < TE
        ? V_PEAK - (V_PEAK - V_HYP) * ease((t - TC) / (TE - TC))
        : t < TF
          ? V_HYP + (V_REST - V_HYP) * ease((t - TE) / (TF - TE))
          : V_REST;
const artefact = (t: number) => (t >= 0 && t < ART ? 9 * Math.sin((Math.PI * t) / ART) : 0);
const vAt = (t: number) => core(t) + artefact(t);

const SEGS: { key: SegKey; a: number; b: number }[] = [
  { key: 'AB', a: T0, b: TB },
  { key: 'BC', a: TB, b: TC },
  { key: 'CD', a: TC, b: TD },
  { key: 'DE', a: TD, b: TE },
  { key: 'EF', a: TE, b: T1 },
];
const SEG_COL: Record<SegKey, string> = { AB: MUTED, BC: ORANGE, CD: PURPLE, DE: PURPLE, EF: GREEN };
const PH_COL: Record<PhaseKey, string> = { ...SEG_COL, C: RED };
const WIN: Record<PhaseKey | 'all', [number, number]> = {
  AB: [T0, TB],
  BC: [TB, TC],
  C: [TC - 0.2, TC + 0.22],
  CD: [TC, TD],
  DE: [TD, TE],
  EF: [TE, TF + 0.3],
  all: [T0, T1],
};
/** En lecture, CD démarre après la fermeture des canaux Na⁺ et EF après celle des canaux K⁺ ;
 *  DE s'arrête juste avant la pompe (sinon un canal « clignote » ouvert au début ou à la fin de la boucle). */
const PLAY_TRIM: Partial<Record<PhaseKey, [number, number]>> = { CD: [0.07, 0], DE: [0, -0.01], EF: [0.09, 0] };
/** Image figée de chaque phase. */
const STILL_T: Record<PhaseKey | 'all', number> = { AB: 0.85, BC: 1.33, C: TC, CD: 2.05, DE: 2.78, EF: 3.7, all: T1 };

const naOpen = (t: number) => clamp01((t - TB) / 0.06) * (1 - clamp01((t - TC) / 0.06));
const kOpen = (t: number) => clamp01((t - TC) / 0.08) * (1 - clamp01((t - TE) / 0.08));
const pumpOn = (t: number) => t >= TE && t < TF;

/* ------------------------------------------------------------------ La courbe */

const GX = (t: number) => 52 + (t - T0) * (334 / (T1 - T0));
const GY = (v: number) => 54 + (35 - v) * 0.66;

function curvePath(a: number, b: number) {
  if (b <= a) return '';
  let d = '';
  let t = a;
  let first = true;
  while (t < b) {
    d += `${first ? 'M' : 'L'}${GX(t).toFixed(1)} ${GY(vAt(t)).toFixed(1)}`;
    first = false;
    t += t > -0.02 && t < ART + 0.02 ? 0.004 : 0.02;
  }
  return d + `L${GX(b).toFixed(1)} ${GY(vAt(b)).toFixed(1)}`;
}
const FULL = curvePath(T0, T1);

const Letter: React.FC<{ x: number; y: number; l: string }> = ({ x, y, l }) => (
  <g>
    <circle cx={x} cy={y} r={5.6} fill="#FFFFFF" stroke={INK} strokeWidth={0.9} />
    <text x={x} y={y + 2.7} fontSize={7.6} fontWeight={900} fill={INK} textAnchor="middle">
      {l}
    </text>
  </g>
);

const TAGS: { key: SegKey; x: number; y: number; text: string }[] = [
  { key: 'AB', x: GX(0.55), y: 114, text: 'latence' },
  { key: 'BC', x: GX(TB) - 32, y: 88, text: 'dépolarisation' },
  { key: 'CD', x: GX(1.95) + 46, y: 80, text: 'repolarisation' },
  { key: 'DE', x: 264, y: 106, text: 'hyperpolarisation' },
  { key: 'EF', x: 346, y: 106, text: 'restauration' },
];

const Curve: React.FC<{ t: number; focus: PhaseKey | 'all'; op: number }> = ({ t, focus, op }) => {
  const [fa, fb] = WIN[focus];
  const spotCol = focus === 'all' ? SEG_COL[SEGS.find((s) => t >= s.a && t < s.b)?.key ?? 'EF'] : PH_COL[focus];
  return (
    <g>
      <rect x={6} y={46} width={388} height={104} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      {focus !== 'all' && <rect x={GX(fa)} y={48} width={GX(Math.min(fb, T1)) - GX(fa)} height={96} fill={PH_COL[focus]} opacity={0.09} />}
      {/* axes */}
      <line x1={52} y1={144} x2={388} y2={144} stroke={INK} strokeWidth={1.1} />
      <line x1={52} y1={144} x2={52} y2={50} stroke={INK} strokeWidth={1.1} />
      <line x1={52} y1={GY(0)} x2={388} y2={GY(0)} stroke="#E2E8F0" strokeWidth={0.9} />
      <line x1={52} y1={GY(V_REST)} x2={388} y2={GY(V_REST)} stroke="#94A3B8" strokeWidth={0.9} strokeDasharray="4 3" />
      {[
        [V_PEAK, '+30'],
        [0, '0'],
        [V_REST, '−70'],
      ].map(([v, s]) => (
        <text key={s} x={48} y={GY(v as number) + 2.5} fontSize={9.3} fontWeight={800} fill={MUTED} textAnchor="end">
          {s}
        </text>
      ))}
      <text x={58} y={62} fontSize={9.2} fontWeight={900} fill={MUTED}>
        potentiel (mV)
      </text>
      <text x={386} y={140} fontSize={7.6} fontWeight={900} fill={MUTED} textAnchor="end">
        temps (ms)
      </text>
      <path d={FULL} fill="none" stroke="#CBD5E1" strokeWidth={1.6} />
      <g opacity={op}>
        {focus === 'all' ? (
          SEGS.map((s) => (t > s.a ? <path key={s.key} d={curvePath(s.a, Math.min(t, s.b))} fill="none" stroke={SEG_COL[s.key]} strokeWidth={2.6} strokeLinecap="round" /> : null))
        ) : (
          <path d={curvePath(fa, Math.min(t, fb))} fill="none" stroke={PH_COL[focus]} strokeWidth={2.8} strokeLinecap="round" />
        )}
        {focus === 'all' &&
          TAGS.map((g) =>
            t > SEGS.find((s) => s.key === g.key)!.a + 0.05 ? (
              <g key={g.key} className="sp2-fade">
                <Tag x={g.x} y={g.y} text={g.text} color={SEG_COL[g.key]} fs={9.2} />
              </g>
            ) : null,
          )}
        <circle cx={GX(t)} cy={GY(vAt(t))} r={7} fill={spotCol} opacity={0.22} />
        <circle cx={GX(t)} cy={GY(vAt(t))} r={3.4} fill={spotCol} stroke="#FFFFFF" strokeWidth={1} />
      </g>
      <Letter x={GX(0.03)} y={GY(V_REST + 9) - 8} l="A" />
      <Letter x={GX(TB) - 7} y={GY(V_REST) + 8} l="B" />
      <Letter x={GX(TC) + 10} y={GY(V_PEAK) + 1} l="C" />
      <Letter x={GX(TD) + 9} y={GY(V_REST) - 6} l="D" />
      <Letter x={GX(TE) - 6} y={GY(V_HYP) + 8} l="E" />
      <Letter x={GX(TF)} y={GY(V_REST) + 9} l="F" />
    </g>
  );
};

/* ------------------------------------------------------------------ La membrane au même instant */

const NA_X = 125;
const K_X = 212;
const PUMP_X = 305;
const NA_OUT: [number, number][] = [
  [80, 162],
  [100, 172],
  [152, 160],
  [174, 171],
  [244, 162],
  [266, 172],
  [345, 160],
  [372, 171],
];
const K_IN: [number, number][] = [
  [84, 226],
  [104, 234],
  [152, 226],
  [176, 234],
  [244, 226],
  [268, 234],
  [348, 226],
  [372, 234],
];
const SIGN_X = [90, 162, 255, 345, 380];
const frac = (v: number) => v - Math.floor(v);

const Channel: React.FC<{ x: number; o: number; color: string; light: string }> = ({ x, o, color, light }) => {
  const gap = 8 * o;
  return (
    <g>
      <rect x={x - 11 - gap / 2} y={180} width={11} height={28} rx={3.5} fill={light} stroke={color} strokeWidth={1.2} />
      <rect x={x + gap / 2} y={180} width={11} height={28} rx={3.5} fill={light} stroke={color} strokeWidth={1.2} />
      {o < 0.5 && <line x1={x - 4} y1={181.5} x2={x + 4} y2={181.5} stroke={color} strokeWidth={2.2} strokeLinecap="round" />}
    </g>
  );
};

/** Des ions qui passent : n points sur une verticale, de y0 à y1. */
const Flow: React.FC<{ x: number; y0: number; y1: number; e: number; n: number; color: string; speed: number }> = ({ x, y0, y1, e, n, color, speed }) => (
  <g>
    {Array.from({ length: n }, (_, k) => {
      const p = frac(e * speed + k / n);
      const op = Math.min(1, p / 0.12, (1 - p) / 0.12);
      return <circle key={k} cx={x} cy={y0 + (y1 - y0) * p} r={3.2} fill={color} stroke="#FFFFFF" strokeWidth={0.8} opacity={op} />;
    })}
  </g>
);

const Membrane: React.FC<{ t: number; e: number; glow?: boolean }> = ({ t, e, glow }) => {
  const o1 = naOpen(t);
  const o2 = kOpen(t);
  const pump = pumpOn(t);
  const inv = vAt(t) > 0;
  const heads = [];
  for (let x = 70; x <= 388; x += 7.5) {
    if (Math.abs(x - NA_X) < 15 || Math.abs(x - K_X) < 15 || Math.abs(x - PUMP_X) < 18) continue;
    heads.push(x);
  }
  const fsSign = glow && inv ? 11 : 9;
  return (
    <g>
      <rect x={6} y={152} width={388} height={96} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      <rect x={66} y={154} width={326} height={30} fill="#E0F2FE" />
      <rect x={66} y={204} width={326} height={42} fill="#F1F5F9" />
      <rect x={66} y={184} width={326} height={20} fill="#FEF3C7" />
      {heads.map((x) => (
        <g key={x}>
          <circle cx={x} cy={186.5} r={2.3} fill="#F59E0B" />
          <circle cx={x} cy={201.5} r={2.3} fill="#F59E0B" />
          <line x1={x} y1={189} x2={x} y2={199} stroke="#FBBF24" strokeWidth={0.8} />
        </g>
      ))}
      <text x={36} y={168} fontSize={9.3} fontWeight={900} fill={MUTED} textAnchor="middle">
        extérieur
      </text>
      <text x={36} y={178} fontSize={9.2} fontWeight={900} fill={ORANGE} textAnchor="middle">
        ● Na⁺
      </text>
      <text x={36} y={197} fontSize={9.3} fontWeight={900} fill={AMBER} textAnchor="middle">
        membrane
      </text>
      <text x={36} y={222} fontSize={9.3} fontWeight={900} fill={MUTED} textAnchor="middle">
        intérieur
      </text>
      <text x={36} y={232} fontSize={9.2} fontWeight={900} fill={PURPLE} textAnchor="middle">
        ● K⁺
      </text>
      {/* charges des deux faces */}
      {SIGN_X.map((x) => (
        <g key={x}>
          <text x={x} y={182.5} fontSize={fsSign} fontWeight={900} fill={inv ? BLUE : RED} textAnchor="middle">
            {inv ? '−' : '+'}
          </text>
          <text x={x} y={214} fontSize={fsSign} fontWeight={900} fill={inv ? RED : BLUE} textAnchor="middle">
            {inv ? '+' : '−'}
          </text>
        </g>
      ))}
      {/* ions au repos : Na⁺ dehors, K⁺ dedans */}
      {NA_OUT.map(([x, y]) => (
        <circle key={`n${x}`} cx={x} cy={y} r={3.2} fill={ORANGE} stroke="#FFFFFF" strokeWidth={0.8} />
      ))}
      {K_IN.map(([x, y]) => (
        <circle key={`k${x}`} cx={x} cy={y} r={3.2} fill={PURPLE} stroke="#FFFFFF" strokeWidth={0.8} />
      ))}
      {/* canaux et pompe */}
      <Channel x={NA_X} o={o1} color={ORANGE} light="#FFEDD5" />
      <Channel x={K_X} o={o2} color={PURPLE} light="#EDE9FE" />
      <rect x={PUMP_X - 15} y={179} width={30} height={30} rx={10} fill={pump ? '#BBF7D0' : '#ECFDF5'} stroke={GREEN} strokeWidth={pump ? 1.8 : 1.1} />
      <text x={PUMP_X} y={196.5} fontSize={8.4} fontWeight={900} fill={GREEN} textAnchor="middle">
        pompe
      </text>
      {o1 > 0.4 && (
        <g>
          <Flow x={NA_X} y0={156} y1={232} e={e} n={4} color={ORANGE} speed={0.9} />
          <Arrow x={NA_X - 22} y={160} dx={0} dy={60} color={ORANGE} w={2} />
        </g>
      )}
      {o2 > 0.4 && (
        <g>
          <Flow x={K_X} y0={232} y1={156} e={e} n={4} color={PURPLE} speed={0.9} />
          <Arrow x={K_X + 22} y={222} dx={0} dy={-60} color={PURPLE} w={2} />
        </g>
      )}
      {pump && (
        <g>
          <Flow x={PUMP_X - 7} y0={224} y1={158} e={e} n={3} color={ORANGE} speed={0.55} />
          <Flow x={PUMP_X + 7} y0={158} y1={224} e={e} n={2} color={PURPLE} speed={0.55} />
        </g>
      )}
      {/* état des canaux */}
      <text x={NA_X} y={243} fontSize={9.2} fontWeight={900} fill={ORANGE} textAnchor="middle">
        {`canal Na⁺ ${o1 > 0.4 ? 'ouvert' : 'fermé'}`}
      </text>
      <text x={K_X} y={243} fontSize={9.2} fontWeight={900} fill={PURPLE} textAnchor="middle">
        {`canal K⁺ ${o2 > 0.4 ? 'ouvert' : 'fermé'}`}
      </text>
      <text x={PUMP_X} y={243} fontSize={9.2} fontWeight={900} fill={GREEN} textAnchor="middle">
        {pump ? 'ATP → ADP + Pi' : 'pompe Na⁺/K⁺'}
      </text>
      {glow && inv && (
        <g className="sp2-fade">
          <Label x={300} y={168} text="face externe : −" color={BLUE} fs={9.3} />
          <Label x={300} y={223} text="face interne : +" color={RED} fs={9.3} />
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Le montage */

const AX_Y0 = 186;
const AX_Y1 = 212;
const S_X = [44, 64];
const STIM_AT = 1.2;
const V_INF = 92;
const INV = 0.75;
const R_MONO = [286, 332];
const R_DI = [250, 350];
const tPass = (x: number) => STIM_AT + (x - 54) / V_INF;
const SWEEP = 9.6;
const BENCH_CYCLE = 11;
const SX0 = 196;
const SX1 = 378;
const SCX = (tau: number) => SX0 + (tau / SWEEP) * (SX1 - SX0);
const SCY = (v: number) => 62 + (35 - v) * 0.56;
const bump = (u: number) => (u > 0 && u < 0.9 ? Math.sin((Math.PI * u) / 0.9) : 0);
const artS = (u: number) => (u >= 0 && u < 0.14 ? 9 * Math.sin((Math.PI * u) / 0.14) : 0);

/** Ce que montre l'oscilloscope au temps tau (s). */
function screenV(tau: number, s: { insert: 'no' | 'go' | 'yes'; stim: boolean; di: boolean }) {
  if (s.di) return s.stim ? 26 * bump(tau - tPass(R_DI[0])) - 26 * bump(tau - tPass(R_DI[1])) + artS(tau - STIM_AT) : 0;
  if (s.insert === 'no') return 0;
  if (s.insert === 'go') return V_REST * ease((tau - 1.3) / 0.5);
  return s.stim ? core(tau - tPass(R_MONO[1]) + TB) + artS(tau - STIM_AT) : V_REST;
}

const Bench: React.FC<{ tau: number; insert: 'no' | 'go' | 'yes'; stim: boolean; di: boolean; marks?: boolean; op: number }> = ({ tau, insert, stim, di, marks, op }) => {
  const R = di ? R_DI : R_MONO;
  const deep = di ? 0 : insert === 'yes' ? 1 : insert === 'go' ? ease((tau - 0.8) / 0.6) : 0;
  const s = { insert, stim, di };
  let d = '';
  const end = Math.min(tau, SWEEP);
  for (let u = 0; u <= end; u += 0.02) d += `${u === 0 ? 'M' : 'L'}${SCX(u).toFixed(1)} ${SCY(screenV(u, s)).toFixed(1)}`;
  const front = stim ? 54 + (tau - STIM_AT) * V_INF : -999;
  const back = front - INV * V_INF;
  const flash = stim && tau >= STIM_AT && tau < STIM_AT + 0.35;
  const signs: number[] = [];
  for (let x = 26; x <= 376; x += 25) if (![...S_X, ...R].some((ex) => Math.abs(ex - x) < 8)) signs.push(x);
  const invAt = (x: number) => stim && tau - tPass(x) >= 0 && tau - tPass(x) <= INV;
  return (
    <g>
      <rect x={6} y={46} width={388} height={202} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      {/* stimulateur */}
      <rect x={12} y={54} width={84} height={38} rx={7} fill={flash ? '#FEF3C7' : '#F8FAFC'} stroke={flash ? AMBER : '#94A3B8'} strokeWidth={1.2} />
      <text x={54} y={68} fontSize={9.3} fontWeight={900} fill={INK} textAnchor="middle">
        stimulateur
      </text>
      <circle cx={30} cy={80} r={5} fill="#E2E8F0" stroke="#64748B" strokeWidth={1} />
      <path d="M70 74 L64 82 L69 82 L66 89 L74 79 L69 79 Z" fill={flash ? AMBER : '#CBD5E1'} />
      {S_X.map((x) => (
        <g key={x}>
          <line x1={x} y1={92} x2={x} y2={AX_Y0 - 1} stroke="#334155" strokeWidth={1.2} />
          <circle cx={x} cy={AX_Y0 - 1} r={1.8} fill={INK} />
        </g>
      ))}
      {/* oscilloscope */}
      <rect x={188} y={50} width={202} height={92} rx={8} fill="#1E293B" />
      <rect x={194} y={56} width={188} height={80} rx={4} fill="#06140C" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => (
        <line key={`v${k}`} x1={194 + k * 23.5} y1={56} x2={194 + k * 23.5} y2={136} stroke="#14532D" strokeWidth={0.6} />
      ))}
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <line key={`h${k}`} x1={194} y1={56 + k * 16} x2={382} y2={56 + k * 16} stroke="#14532D" strokeWidth={0.6} />
      ))}
      {/* graduations, hors de l'écran (le spot ne les cache jamais) */}
      {(di ? [0] : [0, V_REST]).map((v) => (
        <g key={v}>
          <line x1={182} y1={SCY(v)} x2={194} y2={SCY(v)} stroke="#64748B" strokeWidth={0.9} />
          <text x={180} y={SCY(v) + 2.2} fontSize={9.2} fontWeight={900} fill={MUTED} textAnchor="end">
            {v === 0 ? '0 mV' : '−70 mV'}
          </text>
        </g>
      ))}
      <g opacity={op}>
        <path d={d} fill="none" stroke="#4ADE80" strokeWidth={1.5} />
        <circle cx={SCX(end)} cy={SCY(screenV(end, s))} r={4.5} fill="#4ADE80" opacity={0.3} />
        <circle cx={SCX(end)} cy={SCY(screenV(end, s))} r={2.2} fill="#DCFCE7" />
        {di && tau > tPass(R_DI[0]) + 0.45 && (
          <text x={SCX(tPass(R_DI[0]) + 0.45)} y={SCY(26) - 3} fontSize={8} fontWeight={900} fill="#BBF7D0" textAnchor="middle">
            sous R1
          </text>
        )}
        {di && tau > tPass(R_DI[1]) + 0.45 && (
          <text x={SCX(tPass(R_DI[1]) + 0.45)} y={SCY(-26) + 8} fontSize={9.2} fontWeight={900} fill="#BBF7D0" textAnchor="middle">
            sous R2
          </text>
        )}
      </g>
      <text x={214} y={151} fontSize={9.3} fontWeight={900} fill={MUTED} textAnchor="middle">
        oscilloscope
      </text>
      {/* liquide et axone */}
      <rect x={10} y={172} width={380} height={54} rx={6} fill="#DBEAFE" opacity={0.7} />
      <rect x={14} y={AX_Y0} width={372} height={AX_Y1 - AX_Y0} rx={13} fill="#FEF3C7" stroke="#D97706" strokeWidth={1.4} />
      {stim && front > 14 && back < 386 && (
        <rect x={Math.max(16, back)} y={AX_Y0 + 1} width={Math.max(0, Math.min(384, front) - Math.max(16, back))} height={AX_Y1 - AX_Y0 - 2} fill={RED} opacity={0.2} />
      )}
      {signs.map((x) => {
        const iv = invAt(x);
        return (
          <g key={x}>
            <text x={x} y={184} fontSize={9.2} fontWeight={900} fill={iv ? BLUE : RED} textAnchor="middle">
              {iv ? '−' : '+'}
            </text>
            <text x={x} y={222} fontSize={9.2} fontWeight={900} fill={iv ? BLUE : RED} textAnchor="middle">
              {iv ? '−' : '+'}
            </text>
            <text x={x} y={202} fontSize={9.2} fontWeight={900} fill={iv ? RED : BLUE} textAnchor="middle">
              {iv ? '+' : '−'}
            </text>
          </g>
        );
      })}
      {stim && front > 40 && front < 380 && (
        <g>
          <Tag x={Math.min(350, Math.max(50, front - 30))} y={238} text="influx nerveux →" color={RED} fs={9.3} />
        </g>
      )}
      {flash && <path d="M54 172 L57 178 L63 179 L58 183 L60 189 L54 186 L48 189 L50 183 L45 179 L51 178 Z" fill="#FACC15" stroke={AMBER} strokeWidth={0.8} />}
      {/* électrodes réceptrices */}
      {R.map((x, k) => {
        const inside = k === 1 && deep > 0;
        const tip = inside ? AX_Y0 - 1 + deep * 13 : AX_Y0 - 1;
        return (
          <g key={x}>
            <line x1={x} y1={142} x2={x} y2={tip} stroke="#334155" strokeWidth={1.2} />
            <circle cx={x} cy={tip} r={1.8} fill={INK} />
            <text x={x + 4} y={164} fontSize={9.3} fontWeight={900} fill={BLUE}>
              {k === 0 ? 'R1' : 'R2'}
            </text>
          </g>
        );
      })}
      {marks && (
        <g className="sp2-fade">
          <Label x={54} y={112} text="électrodes excitatrices" color={AMBER} fs={8.9} />
          <Label x={278} y={168} text="électrodes réceptrices" color={BLUE} fs={9.3} anchor="end" />
          <Label x={140} y={238} text="axone, dans un liquide physiologique" color={MUTED} fs={9.3} />
        </g>
      )}
      {!marks && !stim && (
        <text x={200} y={239} fontSize={9.3} fontWeight={900} fill={MUTED} textAnchor="middle">
          {insert === 'no' ? 'R1 et R2 à la surface' : 'R2 enfoncée dans l’axone, R1 à la surface'}
        </text>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'montage':
      return [T('électrodes '), T('excitatrices', AMBER), T(' et '), T('réceptrices', BLUE)];
    case 'repos':
      return [T('potentiel de repos : '), T('−70 mV', BLUE)];
    case 'influx':
      return [T('stimulation efficace → '), T('influx nerveux', RED)];
    case 'courbe':
      return [T('le potentiel d’action '), T('monophasique', RED)];
    case 'AB':
      return [T('A', RED), T(' : artefact · '), T('AB', MUTED), T(' : latence')];
    case 'BC':
      return [T('BC', ORANGE), T(' : entrée massive de '), T('Na⁺', ORANGE)];
    case 'inversion':
      return [T('inversion '), T('momentanée', RED), T(' de polarité')];
    case 'CD':
      return [T('CD', PURPLE), T(' : sortie de '), T('K⁺', PURPLE)];
    case 'DE':
      return [T('DE', PURPLE), T(' : canaux '), T('K⁺', PURPLE), T(' restés ouverts')];
    case 'EF':
      return [T('EF', GREEN), T(' : pompe '), T('Na⁺/K⁺', GREEN), T(' + ATP')];
    case 'diphasique':
      return [T('deux électrodes en surface : '), T('diphasique', RED)];
  }
};

const RecapAP: React.FC = () => (
  <RecapCard
    title="À retenir : le potentiel d’action"
    rows={[
      ['AB, latence', 'trajet de l’influx ; canaux fermés', MUTED],
      ['BC, dépolarisation', 'entrée massive de Na⁺', ORANGE],
      ['CD, repolarisation', 'sortie de K⁺ (canaux Na⁺ fermés)', PURPLE],
      ['DE, hyperpolarisation', 'canaux K⁺ restés longtemps ouverts', PURPLE],
      ['EF, restauration', 'pompe Na⁺/K⁺, énergie de l’ATP', GREEN],
    ]}
    formula={[T('une '), T('inversion momentanée', RED), T(' de polarité')]}
  />
);

/* ------------------------------------------------------------------ Manipulation */

const LAB_KEYS: { key: SegKey; from: number; to: number; name: string }[] = [
  { key: 'AB', from: 0.1, to: TB, name: 'latence' },
  { key: 'BC', from: TB, to: TC, name: 'dépolarisation' },
  { key: 'CD', from: TC, to: TD, name: 'repolarisation' },
  { key: 'DE', from: TD, to: TE, name: 'hyperpolarisation' },
  { key: 'EF', from: TE, to: TF, name: 'restauration' },
];
const keyAt = (t: number) => LAB_KEYS.find((k) => t >= k.from && t < k.to)?.key;
const LAB_TXT: Record<SegKey, string> = {
  AB: 'temps de latence (AB) : canaux Na⁺ et K⁺ fermés',
  BC: 'dépolarisation (BC) : canaux Na⁺ ouverts, Na⁺ entre',
  CD: 'repolarisation (CD) : canaux K⁺ ouverts, K⁺ sort',
  DE: 'hyperpolarisation (DE) : canaux K⁺ encore ouverts',
  EF: 'restauration (EF) : la pompe Na⁺/K⁺ travaille (ATP)',
};
const labText = (t: number) => {
  if (t < 0.1) return 'A : artefact de stimulation';
  if (t >= TF) return 'potentiel de repos retrouvé : −70 mV';
  return LAB_TXT[keyAt(t) ?? 'AB'];
};

interface Lab {
  scene: number;
  t: number;
  seen: SegKey[];
}
const LAB0: Lab = { scene: -1, t: 0, seen: [] };

/* ------------------------------------------------------------------ Scène */

export const ActionPotentialStage: React.FC<StageProps<ActionPotentialState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<Lab>(LAB0);
  const L = lab.scene === sceneIndex ? lab : LAB0;
  const isLab = state.mode === 'lab';
  const now = keyAt(L.t);
  const seen = isLab && now && !L.seen.includes(now) ? [...L.seen, now] : L.seen;
  const ok = isLab && seen.length >= LAB_KEYS.length;
  useEffect(() => {
    if (ok && markDone()) onInteractiveDone();
  }, [ok, markDone, onInteractiveDone]);

  const missing = LAB_KEYS.filter((k) => !seen.includes(k.key)).map((k) => k.name);
  const controls = interactive && isLab && (
    <LabPanel
      fill={fill}
      title="Fais défiler le temps"
      sliders={[{ key: 't', name: 'temps', value: L.t, min: 0, max: 5, step: 0.05, unit: 'ms', tone: 'orange', aria: 'Temps depuis la stimulation, en millisecondes' }]}
      onSlide={(_, v) => setLab({ scene: sceneIndex, t: v, seen })}
      result={`${labText(L.t)}.`}
      hint={ok ? 'Bravo ! Les Na⁺ entrent (BC), les K⁺ sortent (CD, DE), puis la pompe remet chaque ion à sa place (EF).' : `Phases vues : ${seen.length} sur 5. Arrête-toi aussi sur : ${missing.join(', ')}.`}
    />
  );

  let body: React.ReactNode;
  if (state.mode === 'bench') {
    const insert = state.insert ?? 'yes';
    const stim = !!state.stim;
    const di = state.electrodes === 'di';
    let tau: number;
    let op = 1;
    if (still) tau = di ? 8 : stim ? tPass(R_MONO[1]) + 0.5 : SWEEP;
    else if (stim) {
      const c = e % BENCH_CYCLE;
      tau = c;
      op = 0.25 + 0.75 * Math.min(1, (BENCH_CYCLE - c) / FADE, e >= BENCH_CYCLE ? c / FADE : 1);
    } else tau = insert === 'go' ? Math.min(e, SWEEP) : e % SWEEP;
    body = <Bench tau={tau} insert={insert} stim={stim} di={di} marks={state.marks} op={op} />;
  } else {
    const focus: PhaseKey | 'all' = isLab ? 'all' : (state.phase ?? 'all');
    let t: number;
    let op = 1;
    if (isLab) t = still ? 1.33 : L.t;
    else if (still) t = STILL_T[focus];
    else {
      const [w0, w1] = WIN[focus];
      const [s0, s1] = (focus !== 'all' && PLAY_TRIM[focus]) || [0, 0];
      const a = w0 + s0;
      const b = w1 + s1;
      const dur = focus === 'all' ? 9.5 : Math.max(3.2, (b - a) * 3.2);
      const cyc = dur + 1.4;
      const c = e % cyc;
      t = a + (b - a) * Math.min(1, c / dur);
      op = 0.25 + 0.75 * Math.min(1, (cyc - c) / FADE, e >= cyc ? c / FADE : 1);
    }
    body = (
      <g>
        <Curve t={t} focus={focus} op={op} />
        <Membrane t={t} e={still ? 0.35 : e} glow={focus === 'C'} />
      </g>
    );
  }

  return (
    <StageShell
      label="Le potentiel d’action monophasique : la courbe de l’oscilloscope et les mouvements d’ions à travers la membrane de l’axone"
      fill={fill}
      still={still}
      bg="#E2E8F0"
      controls={controls}
      controlsHost={controlsHost}
      overlay={state.overlay === 'recap' ? <RecapAP /> : undefined}
    >
      {body}
      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};
