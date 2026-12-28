/**
 * Courbe de résonance d'intensité I = f(N) d'un circuit RLC série (Tle C/D, leçon 14 « Résonance », mini-leçon 1).
 * Fait avec le kit partagé.
 * Décor unique : en haut, le circuit (GBF à bouton et affichage, résistor R, bobine L = 0,1 H, condensateur
 * C = 5 700 nF, ampèremètre à aiguille) ; en bas, le graphique I (mA) en fonction de N (Hz).
 * Physique : I = U / √(Rt² + (Lω − 1/(Cω))²), Rt = R + r. La bobine a une résistance r ≈ 59 Ω et U ≈ 5,2 V : ce sont
 * les seules valeurs qui redonnent les deux sommets du cours (54,4 mA pour R = 36 Ω, 20 mA pour R = 200 Ω) ; on ne
 * les affiche pas. N₀ = 1/(2π√(LC)) ≈ 210 Hz.
 * Balayage : N monte de 60 à 480 Hz, un point tous les 20 Hz (rejoué toutes les 12 s, petit fondu).
 * Lab : curseur N, boutons R = 36 Ω / 200 Ω ; chaque réglage laisse un point sur le graphique.
 */
import React, { useState } from 'react';
import type { StageProps } from '../types';
import { Label, LabPanel, RecapCard, StageShell, Tag, TopCard } from '../parts/kit';
import { COL, T, fmt, useSceneClock, type Part } from '../parts/kitBase';

type CardKey = 'balayer' | 'sommet' | 'cloche' | 'r200' | 'compare' | 'formule' | 'gbf';
type Res = 36 | 200;

export interface ResonanceState {
  mode: 'banc' | 'lab';
  /** fréquence affichée par le GBF quand on ne balaie pas (Hz). */
  N?: number;
  /** balayage de la fréquence, points posés au passage. */
  sweep?: boolean;
  /** résistance du résistor (36 Ω par défaut). */
  R?: Res;
  /** courbes complètes déjà tracées. */
  curves?: Res[];
  /** points de mesure (tous les 20 Hz) déjà posés pour ces résistances. */
  dots?: Res[];
  /** pointillés et étiquettes du sommet (N₀, I₀) des courbes tracées. */
  peak?: boolean;
  /** flèches « I faible » de part et d'autre du sommet. */
  sides?: boolean;
  names?: boolean;
  /** met en évidence le bouton du GBF et l'ampèremètre (le piège). */
  roles?: boolean;
  card?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, purple: PURPLE, red: RED, ink: INK, muted: MUTED } = COL;
const WIRE = '#334155';
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/* ------------------------------------------------------------------ Physique */

const L_H = 0.1;
const C_F = 5.7e-6;
const R_COIL = 59.35;
const U_V = 5.187;
/** Intensité efficace (mA) à la fréquence N (Hz) avec le résistor R (Ω). */
const iOf = (N: number, R: Res) => {
  const w = 2 * Math.PI * Math.max(N, 1);
  const X = L_H * w - 1 / (C_F * w);
  return (1000 * U_V) / Math.sqrt((R + R_COIL) ** 2 + X * X);
};
const N0 = 210;
const I0: Record<Res, number> = { 36: 54.4, 200: 20 };
const CURVE_COL: Record<Res, string> = { 36: BLUE, 200: ORANGE };

/* ------------------------------------------------------------------ Graphique */

const GX0 = 62;
const GX1 = 380;
const GY0 = 234;
const GTOP = 146;
const N_MAX = 500;
const I_MAX = 60;
const gx = (N: number) => GX0 + ((GX1 - GX0) * N) / N_MAX;
const gy = (I: number) => GY0 - ((GY0 - GTOP) * I) / I_MAX;
const DOT_N = Array.from({ length: 22 }, (_, k) => 60 + 20 * k);
/** balayage : départ, arrivée, durée d'un passage, fondu. */
const SW_A = 0.8;
const SW_B = 9.8;
const CYCLE = 12;
const FADE = 0.35;
const sweepN = (c: number) => 60 + 420 * clamp01((c - SW_A) / (SW_B - SW_A));

const curvePath = (R: Res, upTo = N_MAX) => {
  const pts: string[] = [];
  for (let N = 10; N <= upTo; N += 5) pts.push(`${gx(N).toFixed(1)},${gy(iOf(N, R)).toFixed(1)}`);
  return pts.join(' ');
};

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'balayer':
      return [T('U reste constante, '), T('on change N', BLUE), T(', on note I', GREEN)];
    case 'sommet':
      return [T('au sommet : '), T('I maximale = I₀', GREEN), T(' pour '), T('N₀', BLUE)];
    case 'cloche':
      return [T('une '), T('cloche', BLUE), T(' : un seul sommet')];
    case 'r200':
      return [T('R plus grand  →  '), T('sommet plus bas', ORANGE)];
    case 'compare':
      return [T('même N₀', BLUE), T(', mais '), T('I₀ plus petit', ORANGE), T(' si R augmente')];
    case 'formule':
      return [T('à la résonance : '), T('I₀ = ', GREEN), { frac: ['U', 'R'], c: GREEN }];
    case 'gbf':
      return [T('N : réglée au '), T('GBF', BLUE), T('  ·  I : lue à l’'), T('ampèremètre', GREEN)];
  }
};

/* ------------------------------------------------------------------ Dessins */

const Room: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="rs-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#F8FAFC" />
        <stop offset="1" stopColor="#E2E8F0" />
      </linearGradient>
    </defs>
    <rect x={-3000} y={-3000} width={6400} height={6400} fill="url(#rs-wall)" />
  </g>
);

/** GBF : boîtier, affichage de la fréquence, bouton dont le repère tourne avec N. */
const Gbf: React.FC<{ N: number; glow?: boolean }> = ({ N, glow }) => {
  const a = ((-135 + (270 * (N - 20)) / 480) * Math.PI) / 180;
  return (
    <g>
      <rect x={14} y={50} width={70} height={72} rx={8} fill="#334155" />
      <rect x={20} y={56} width={58} height={22} rx={3} fill="#052E16" />
      <text x={74} y={72} fontSize={12} fontWeight={900} fill="#4ADE80" textAnchor="end" fontFamily="monospace">
        {Math.round(N)} Hz
      </text>
      {glow && <circle cx={42} cy={101} r={16} fill="none" stroke={BLUE} strokeWidth={2.4} className="sp2-pulse" />}
      <circle cx={42} cy={101} r={11} fill="#94A3B8" stroke="#CBD5E1" strokeWidth={1.4} />
      <line x1={42} y1={101} x2={42 + 9 * Math.sin(a)} y2={101 - 9 * Math.cos(a)} stroke="#0F172A" strokeWidth={2.4} strokeLinecap="round" />
      <circle cx={70} cy={94} r={2.6} fill="#F87171" />
      <circle cx={70} cy={108} r={2.6} fill="#0F172A" stroke="#64748B" strokeWidth={0.8} />
    </g>
  );
};

/** Ampèremètre à aiguille (0 à 60 mA). */
const Ammeter: React.FC<{ x: number; y: number; I: number; glow?: boolean }> = ({ x, y, I, glow }) => {
  const a = ((-60 + 120 * clamp01(I / I_MAX)) * Math.PI) / 180;
  const py = y + 4;
  const at = (deg: number, r: number) => ({ x: x + r * Math.sin((deg * Math.PI) / 180), y: py - r * Math.cos((deg * Math.PI) / 180) });
  const a0 = at(-60, 12);
  const a1 = at(60, 12);
  return (
    <g>
      {glow && <circle cx={x} cy={y} r={22} fill="none" stroke={GREEN} strokeWidth={2.4} className="sp2-pulse" />}
      <circle cx={x} cy={y} r={17} fill="#FFFFFF" stroke="#475569" strokeWidth={2} />
      <path d={`M${a0.x} ${a0.y} A12 12 0 0 1 ${a1.x} ${a1.y}`} fill="none" stroke="#94A3B8" strokeWidth={1.2} />
      {[-60, -20, 20, 60].map((deg) => {
        const p = at(deg, 10);
        const q = at(deg, 13.5);
        return <line key={deg} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke="#64748B" strokeWidth={1} />;
      })}
      <line x1={x} y1={py} x2={x + 13 * Math.sin(a)} y2={py - 13 * Math.cos(a)} stroke={RED} strokeWidth={1.8} strokeLinecap="round" />
      <circle cx={x} cy={py} r={2} fill="#0F172A" />
      <text x={x} y={y + 13} fontSize={9.3} fontWeight={900} fill={MUTED} textAnchor="middle">
        mA
      </text>
    </g>
  );
};

/** Circuit série : fils, R, L, C (symboles), ampèremètre ; points de courant qui vont et viennent (alternatif). */
const Circuit: React.FC<{ N: number; R: Res; e: number; roles?: boolean; names?: boolean; still?: boolean }> = ({ N, R, e, roles, names, still }) => {
  const I = iOf(N, R);
  // le courant alternatif : les points vont et viennent, d'autant plus loin que I est grand
  const amp = 9 * clamp01(I / 54.4);
  const sh = still ? amp * 0.7 : amp * Math.sin(2 * Math.PI * 1.1 * e);
  const dotsTop = [96, 160, 252, 296, 332].map((x) => ({ x: x + sh, y: 60 }));
  const dotsBot = [110, 160, 210, 260, 310].map((x) => ({ x: x - sh, y: 112 }));
  return (
    <g>
      {/* fils (le condensateur coupe le fil du haut entre 266 et 274) */}
      <path d="M84 60 L112 60 M148 60 L176 60 M236 60 L266 60 M274 60 L360 60 L360 69 M360 103 L360 112 L84 112" fill="none" stroke={WIRE} strokeWidth={1.8} />
      <circle cx={84} cy={60} r={2.6} fill={RED} />
      <circle cx={84} cy={112} r={2.6} fill={INK} />
      {/* résistor */}
      <rect x={112} y={53} width={36} height={14} rx={2} fill="#FFFFFF" stroke={INK} strokeWidth={1.8} />
      {/* bobine */}
      <path d="M176 60 a5 5 0 0 1 10 0 a5 5 0 0 1 10 0 a5 5 0 0 1 10 0 a5 5 0 0 1 10 0 a5 5 0 0 1 10 0 a5 5 0 0 1 10 0" fill="none" stroke={INK} strokeWidth={1.8} />
      {/* condensateur */}
      <line x1={266} y1={47} x2={266} y2={73} stroke={INK} strokeWidth={2.6} />
      <line x1={274} y1={47} x2={274} y2={73} stroke={INK} strokeWidth={2.6} />
      {I > 1 && [...dotsTop, ...dotsBot].map((p, k) => <circle key={k} cx={p.x} cy={p.y} r={2.2} fill="#F59E0B" stroke="#B45309" strokeWidth={0.6} />)}
      <Ammeter x={360} y={86} I={I} glow={roles} />
      <Tag x={360} y={128} text={`I = ${fmt(I, 1)} mA`} color={GREEN} fs={9.2} />
      <Label x={130} y={80} text={`R = ${R} Ω`} color={INK} fs={9.2} />
      <Label x={206} y={80} text="L = 0,1 H" color={INK} fs={9.2} />
      <Label x={270} y={86} text="C = 5 700 nF" color={INK} fs={9.2} />
      {names && (
        <g className="sp2-fade">
          <Label x={130} y={97} text="résistor" color={MUTED} fs={9.2} />
          <Label x={206} y={97} text="bobine" color={MUTED} fs={9.2} />
          <Label x={270} y={103} text="condensateur" color={MUTED} fs={9.2} />
          <Label x={318} y={72} text="ampèremètre" color={MUTED} fs={9.2} />
        </g>
      )}
    </g>
  );
};

const Axes: React.FC = () => (
  <g>
    <rect x={GX0 - 4} y={GTOP - 8} width={GX1 - GX0 + 12} height={GY0 - GTOP + 12} rx={6} fill="#FFFFFF" opacity={0.9} />
    {[20, 40, 60].map((I) => (
      <g key={I}>
        <line x1={GX0} y1={gy(I)} x2={GX1} y2={gy(I)} stroke="#E2E8F0" strokeWidth={0.8} />
        <text x={GX0 - 4} y={gy(I) + 3} fontSize={9.3} fontWeight={800} fill={MUTED} textAnchor="end">
          {I}
        </text>
      </g>
    ))}
    {[100, 200, 300, 400, 500].map((N) => (
      <g key={N}>
        <line x1={gx(N)} y1={GY0} x2={gx(N)} y2={GY0 + 3} stroke={MUTED} strokeWidth={1} />
        <text x={gx(N)} y={GY0 + 10} fontSize={8.9} fontWeight={800} fill={MUTED} textAnchor="middle">
          {N}
        </text>
      </g>
    ))}
    <line x1={GX0} y1={GY0} x2={GX1 + 4} y2={GY0} stroke={INK} strokeWidth={1.4} />
    <line x1={GX0} y1={GY0} x2={GX0} y2={GTOP - 6} stroke={INK} strokeWidth={1.4} />
    <path d={`M${GX1 + 4} ${GY0 - 3} L${GX1 + 9} ${GY0} L${GX1 + 4} ${GY0 + 3} Z M${GX0 - 3} ${GTOP - 6} L${GX0} ${GTOP - 11} L${GX0 + 3} ${GTOP - 6} Z`} fill={INK} />
    <text x={GX0 + 6} y={GTOP} fontSize={8} fontWeight={900} fill={GREEN}>
      I (mA)
    </text>
    <text x={GX1 + 2} y={GY0 - 5} fontSize={9.2} fontWeight={900} fill={BLUE} textAnchor="end">
      N (Hz)
    </text>
  </g>
);

const RecapResonance: React.FC = () => (
  <RecapCard
    title="À retenir : la courbe de résonance"
    rows={[
      ['Protocole', 'U constante, on change N au GBF, on relève I', BLUE],
      ['Résonance d’intensité', 'I maximale (I₀) pour N = N₀', GREEN],
      ['Forme', 'une cloche : un seul sommet', PURPLE],
      ['Loin de N₀', 'le courant devient faible', MUTED],
      ['R augmente', 'le sommet s’abaisse, toujours à N₀', ORANGE],
    ]}
    formula={[T('I₀ = ', GREEN), { frac: ['U', 'R'], c: GREEN }, T('   (R : résistance totale)')]}
  />
);

/* ------------------------------------------------------------------ Scène */

interface Lab {
  scene: number;
  N: number;
  R: Res;
  pts: { N: number; R: Res }[];
}
const LAB0: Lab = { scene: -1, N: 60, R: 36, pts: [] };

export const ResonanceStage: React.FC<StageProps<ResonanceState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<Lab>(LAB0);
  const L = lab.scene === sceneIndex ? lab : LAB0;
  const isLab = state.mode === 'lab';

  /* -------- fréquence et résistance du moment -------- */
  let N = state.N ?? N0;
  let R: Res = state.R ?? 36;
  let op = 1;
  let head = N_MAX;
  if (isLab) {
    N = L.N;
    R = L.R;
  } else if (state.sweep) {
    const c = still ? 7 : e % CYCLE;
    head = sweepN(c);
    N = head;
    if (!still) op = 0.25 + 0.75 * Math.min(1, (CYCLE - c) / FADE, e >= CYCLE ? c / FADE : 1);
  }
  const I = iOf(N, R);

  const labSet = (next: Partial<Lab>) => {
    const n: Lab = { ...L, ...next, scene: sceneIndex };
    const key = { N: Math.round(n.N / 10) * 10, R: n.R };
    if (!n.pts.some((p) => p.N === key.N && p.R === key.R)) n.pts = [...n.pts, key];
    setLab(n);
    const mine = n.pts.filter((p) => p.R === 36);
    const low = mine.some((p) => p.N <= 150);
    const top = mine.some((p) => Math.abs(p.N - N0) <= 10);
    const high = mine.some((p) => p.N >= 300);
    if (low && top && high && markDone()) onInteractiveDone();
  };
  const labMine = L.pts.filter((p) => p.R === 36);
  const got = {
    low: labMine.some((p) => p.N <= 150),
    top: labMine.some((p) => Math.abs(p.N - N0) <= 10),
    high: labMine.some((p) => p.N >= 300),
  };

  const controls = interactive && isLab && (
    <LabPanel
      fill={fill}
      title="Trace la courbe toi-même"
      sliders={[{ key: 'N', name: 'N', value: L.N, min: 20, max: 500, step: 10, unit: 'Hz', tone: 'blue', aria: 'Fréquence du GBF' }]}
      onSlide={(_, v) => labSet({ N: v })}
      buttons={[
        { key: '36', label: 'R = 36 Ω', active: L.R === 36 },
        { key: '200', label: 'R = 200 Ω', active: L.R === 200 },
      ]}
      onButton={(k) => labSet({ R: k === '200' ? 200 : 36 })}
      result={
        Math.abs(L.N - N0) <= 10
          ? `N = ${L.N} Hz : I = ${fmt(I, 1)} mA, c’est le sommet !`
          : `N = ${L.N} Hz : I = ${fmt(I, 1)} mA${L.N < N0 ? ', monte encore N…' : ', tu as passé le sommet.'}`
      }
      hint={
        got.low && got.top && got.high
          ? 'Bravo ! Avant N₀, I monte ; à N₀, I est maximale ; après, I redescend.'
          : `Avec R = 36 Ω : une basse fréquence${got.low ? ' ✓' : ''}, le sommet${got.top ? ' ✓' : ''}, une haute fréquence${got.high ? ' ✓' : ''}. Puis essaie R = 200 Ω.`
      }
    />
  );

  /* -------- graphique -------- */
  const curves = state.curves ?? [];
  const dots = state.dots ?? [];
  const graph = (
    <g>
      <Axes />
      {curves.map((r) => (
        <polyline key={`c${r}`} points={curvePath(r)} fill="none" stroke={CURVE_COL[r]} strokeWidth={2.4} strokeLinejoin="round" opacity={state.sweep && r !== R ? 0.35 : 1} className="sp2-fade" />
      ))}
      {dots.map((r) =>
        DOT_N.filter((n) => n <= head + 0.01 || !(state.sweep && r === R)).map((n) => (
          <circle key={`d${r}-${n}`} cx={gx(n)} cy={gy(iOf(n, r))} r={2.6} fill="#FFFFFF" stroke={CURVE_COL[r]} strokeWidth={1.6} />
        )),
      )}
      {state.peak &&
        curves.map((r) => (
          <g key={`p${r}`} className="sp2-fade">
            <line x1={gx(N0)} y1={gy(I0[r])} x2={GX0} y2={gy(I0[r])} stroke={CURVE_COL[r]} strokeWidth={1} strokeDasharray="4 3" />
            <circle cx={gx(N0)} cy={gy(I0[r])} r={3.6} fill={CURVE_COL[r]} />
            <Tag x={gx(N0) + (r === 36 ? 80 : 86)} y={r === 36 ? gy(I0[r]) - 2 : 222} text={`${r === 36 ? 'I₀' : 'I′₀'} = ${fmt(I0[r], 1)} mA${curves.length > 1 ? ` (R = ${r} Ω)` : ''}`} color={CURVE_COL[r]} fs={8.2} />
          </g>
        ))}
      {state.peak && (
        <g className="sp2-fade">
          <line x1={gx(N0)} y1={gy(I0[curves[0] ?? 36])} x2={gx(N0)} y2={GY0} stroke={BLUE} strokeWidth={1} strokeDasharray="4 3" />
          <Tag x={gx(N0)} y={GY0 - 9} text="N₀ = 210 Hz" color={BLUE} fs={8.2} />
        </g>
      )}
      {state.sides && (
        <g className="sp2-fade">
          <Tag x={gx(70)} y={gy(28)} text="I faible" color={MUTED} fs={9.2} />
          <Tag x={gx(455)} y={gy(35)} text="I faible" color={MUTED} fs={9.2} />
          <Tag x={gx(130)} y={gy(42)} text="I monte" color={GREEN} fs={9.2} />
          <Tag x={gx(330)} y={gy(46)} text="I descend" color={ORANGE} fs={9.2} />
        </g>
      )}
      {/* la mesure en cours */}
      {(state.sweep || isLab) && (
        <g>
          <line x1={gx(N)} y1={GY0} x2={gx(N)} y2={gy(I)} stroke={BLUE} strokeWidth={1} strokeDasharray="2 2" opacity={0.7} />
          <circle cx={gx(N)} cy={gy(I)} r={4.2} fill={CURVE_COL[R]} stroke="#FFFFFF" strokeWidth={1.4} />
        </g>
      )}
      {isLab &&
        L.pts.map((p) => <circle key={`l${p.R}-${p.N}`} cx={gx(p.N)} cy={gy(iOf(p.N, p.R))} r={2.6} fill="#FFFFFF" stroke={CURVE_COL[p.R]} strokeWidth={1.6} />)}
    </g>
  );

  return (
    <StageShell
      label="Courbe de résonance d’intensité d’un circuit RLC série"
      fill={fill}
      still={still}
      bg="#F1F5F9"
      controls={controls}
      controlsHost={controlsHost}
      overlay={state.overlay === 'recap' ? <RecapResonance /> : undefined}
    >
      <Room />
      <g opacity={op}>
        <Gbf N={N} glow={state.roles} />
        <Label x={49} y={134} text="GBF" color={BLUE} fs={9.2} />
        <Circuit N={N} R={R} e={e} roles={state.roles} names={state.names} still={still} />
        {graph}
      </g>
      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};
