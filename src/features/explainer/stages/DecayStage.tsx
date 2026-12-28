/**
 * La loi de décroissance radioactive et la demi-vie (Tle C/D, leçon 18 « Réactions nucléaires spontanées »,
 * mini-leçon 5). Fait avec le kit partagé.
 * Décors :
 *  - « box » : un échantillon de 400 noyaux radioactifs (orange) ; chacun se désintègre à son heure (éclair + petite
 *    particule), puis devient gris. Deux noyaux repérés : l'un part tout de suite, l'autre tient longtemps (hasard) ;
 *  - « graph » : l'échantillon à gauche, la courbe N(t) qui se trace en direct à droite ; courbe N₀·e^(−λt) en
 *    pointillés ; repères T (moitié), 2T (quart), 3T (huitième) ;
 *  - « compare » : 100 noyaux et 400 noyaux du même type arrivent à la moitié au même instant ;
 *  - « scale » : les demi-vies du cours sur une échelle de temps (soufre 30, cobalt, carbone 14, uranium 235) ;
 *  - « lab » : l'élève choisit N₀ et T, lance, et lit quand il reste la moitié.
 * Les instants de désintégration sont tirés au hasard une fois pour toutes (tirage « stratifié » : il reste
 * exactement la moitié des noyaux à T, le quart à 2T… à un noyau près), dans un ordre au hasard sur la grille.
 */
import React, { useEffect, useState } from 'react';
import type { StageProps } from '../types';
import { Label, LabPanel, RecapCard, StageShell, Tag, TopCard } from '../parts/kit';
import { COL, T, fmt, useSceneClock, type Part } from '../parts/kitBase';

type CardKey = 'echantillon' | 'hasard' | 'loi' | 'dn' | 'lambda' | 'expo' | 'T' | 'suite' | 'lnT' | 'taille' | 'echelle';

export interface DecayState {
  mode: 'box' | 'graph' | 'compare' | 'scale' | 'lab';
  /** box : deux noyaux repérés (l'un part vite, l'autre tard). */
  highlight?: boolean;
  /** graph : courbe N₀·e^(−λt) en pointillés. */
  curve?: boolean;
  /** graph : repères T, 2T, 3T (1 : seulement T). */
  marks?: 1 | 3;
  /** graph : « beaucoup au début, peu à la fin ». */
  rate?: boolean;
  card?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, purple: PURPLE, ink: INK, amber: AMBER, muted: MUTED } = COL;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const NUC = '#F97316';
const DONE = '#CBD5E1';

/* ------------------------------------------------------------------ Les noyaux */

const hash = (i: number, s: number) => {
  const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

interface Sample {
  /** instant de désintégration de chaque noyau, en demi-vies. */
  tau: number[];
  /** les mêmes, triés. */
  sorted: number[];
}
const cache = new Map<number, Sample>();
const sampleOf = (n0: number): Sample => {
  const hit = cache.get(n0);
  if (hit) return hit;
  const perm = Array.from({ length: n0 }, (_, i) => i);
  for (let i = n0 - 1; i > 0; i--) {
    const j = Math.floor(hash(i, n0) * (i + 1));
    [perm[i], perm[j]] = [perm[j], perm[i]];
  }
  const tau = perm.map((r, i) => -Math.log2((r + 0.15 + 0.7 * hash(i, 7)) / n0));
  const s = { tau, sorted: [...tau].sort((a, b) => a - b) };
  cache.set(n0, s);
  return s;
};
/** Nombre de noyaux restants à l'instant s (en demi-vies). */
const remaining = (smp: Sample, s: number) => {
  let lo = 0;
  let hi = smp.sorted.length;
  while (lo < hi) {
    const m = (lo + hi) >> 1;
    if (smp.sorted[m] <= s) lo = m + 1;
    else hi = m;
  }
  return smp.sorted.length - lo;
};

/** Deux noyaux repérés près du centre de la grille de 400 : l'un part très tôt, l'autre très tard. */
const PICK = (() => {
  const { tau } = sampleOf(400);
  const central = tau.map((v, i) => ({ v, i })).filter(({ i }) => Math.abs((i % 20) - 9.5) < 6 && Math.abs(Math.floor(i / 20) - 9.5) < 6);
  const early = central.reduce((a, b) => (b.v < a.v ? b : a));
  const far = (i: number) => Math.hypot((i % 20) - (early.i % 20), Math.floor(i / 20) - Math.floor(early.i / 20)) >= 4;
  const late = central.filter(({ v, i }) => v > 3.2 && v < 4.2 && far(i)).reduce((a, b) => (b.v > a.v ? b : a), central[0]);
  return { early: early.i, late: late.i };
})();

/** Cercle écrit comme un morceau de chemin (tous les noyaux d'une couleur = un seul chemin : léger à redessiner). */
const dot = (cx: number, cy: number, r: number) => `M${(cx - r).toFixed(1)} ${cy.toFixed(1)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;

/** La grille : noyaux orange, éclair et particule à la désintégration, puis gris. */
const Nuclei: React.FC<{ n0: number; s: number; x: number; y: number; gap: number; r: number; cols?: number; rings?: { i: number; c: string }[] }> = ({ n0, s, x, y, gap, r, cols = 20, rings }) => {
  const { tau } = sampleOf(n0);
  let live = '';
  let gone = '';
  const fresh: { i: number; cx: number; cy: number; a: number }[] = [];
  tau.forEach((ti, i) => {
    const cx = x + gap * (i % cols);
    const cy = y + gap * Math.floor(i / cols);
    const a = s - ti;
    if (a < 0) live += dot(cx, cy, r);
    else {
      gone += dot(cx, cy, r * 0.8);
      if (a < 0.18) fresh.push({ i, cx, cy, a });
    }
  });
  return (
    <g>
      {gone && <path d={gone} fill={DONE} />}
      {live && <path d={live} fill={NUC} />}
      {fresh.map(({ i, cx, cy, a }) => {
        const ang = 2 * Math.PI * hash(i, 3);
        return (
          <g key={i}>
            {a < 0.14 && <circle cx={cx} cy={cy} r={r + 70 * a} fill="none" stroke="#FACC15" strokeWidth={1.4} opacity={1 - a / 0.14} />}
            <circle cx={cx + Math.cos(ang) * 90 * a} cy={cy + Math.sin(ang) * 90 * a} r={1.5} fill={PURPLE} opacity={1 - a / 0.18} />
          </g>
        );
      })}
      {rings?.map(({ i, c }) => (
        <circle key={`r${i}`} cx={x + gap * (i % cols)} cy={y + gap * Math.floor(i / cols)} r={r + 3.5} fill="none" stroke={c} strokeWidth={1.8} />
      ))}
    </g>
  );
};

/* ------------------------------------------------------------------ La courbe N(t) */

const GX0 = 196;
const GX1 = 386;
const GY0 = 208;
const GTOP = 72;

const Graph: React.FC<{
  n0: number;
  /** abscisse atteinte (unités de l'axe). */
  now: number;
  xMax: number;
  /** unités de l'axe par demi-vie. */
  per: number;
  unit: 'T' | 'min';
  curve?: boolean;
  marks?: number;
  halfAt?: number;
}> = ({ n0, now, xMax, per, unit, curve, marks = 0, halfAt }) => {
  const smp = sampleOf(n0);
  const gx = (v: number) => GX0 + ((GX1 - GX0) * v) / xMax;
  const gy = (f: number) => GY0 - (GY0 - GTOP) * f;
  const pts: string[] = [];
  const end = Math.min(now, xMax);
  for (let k = 0; k <= 160; k++) {
    const v = (xMax * k) / 160;
    if (v > end) break;
    pts.push(`${gx(v).toFixed(1)},${gy(remaining(smp, v / per) / n0).toFixed(1)}`);
  }
  if (end > 0) pts.push(`${gx(end).toFixed(1)},${gy(remaining(smp, end / per) / n0).toFixed(1)}`);
  const theo: string[] = [];
  for (let k = 0; k <= 80; k++) {
    const v = (xMax * k) / 80;
    theo.push(`${gx(v).toFixed(1)},${gy(Math.pow(2, -v / per)).toFixed(1)}`);
  }
  const yTicks: [number, string][] = [
    [1, 'N₀'],
    [0.5, 'N₀/2'],
    [0.25, 'N₀/4'],
    [0.125, 'N₀/8'],
  ];
  const xTicks: [number, string][] =
    unit === 'T'
      ? [1, 2, 3, 4].map((k) => [k * per, k === 1 ? 'T' : `${k}T`] as [number, string])
      : [2, 4, 6, 8, 10, 12].map((k) => [k, String(k)] as [number, string]);
  const markNames = ['moitié', 'quart', 'huitième'];
  return (
    <g>
      <rect x={160} y={52} width={234} height={186} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      {yTicks.map(([f, l]) => (
        <g key={l}>
          <line x1={GX0 - 3} y1={gy(f)} x2={GX0} y2={gy(f)} stroke={MUTED} strokeWidth={1} />
          <text x={GX0 - 5} y={gy(f) + 3} fontSize={9.3} fontWeight={900} fill={MUTED} textAnchor="end">
            {l}
          </text>
        </g>
      ))}
      {xTicks.map(([v, l]) => (
        <g key={l}>
          <line x1={gx(v)} y1={GY0} x2={gx(v)} y2={GY0 + 3} stroke={MUTED} strokeWidth={1} />
          <text x={gx(v)} y={GY0 + 12} fontSize={9.3} fontWeight={900} fill={MUTED} textAnchor="middle">
            {l}
          </text>
        </g>
      ))}
      <line x1={GX0} y1={GY0} x2={GX1 + 2} y2={GY0} stroke={INK} strokeWidth={1.4} />
      <line x1={GX0} y1={GY0} x2={GX0} y2={GTOP - 10} stroke={INK} strokeWidth={1.4} />
      <text x={GX0 + 6} y={GTOP - 6} fontSize={9.2} fontWeight={900} fill={INK}>
        N
      </text>
      <text x={unit === 'T' ? GX1 + 3 : GX1 - 2} y={unit === 'T' ? GY0 + 3 : GY0 - 5} fontSize={9.2} fontWeight={900} fill={INK} textAnchor={unit === 'T' ? 'start' : 'end'}>
        {unit === 'T' ? 't' : 't (min)'}
      </text>
      {curve && <polyline points={theo.join(' ')} fill="none" stroke={PURPLE} strokeWidth={1.6} strokeDasharray="4 3" className="sp2-fade" />}
      {[1, 2, 3].slice(0, marks).map((k) => {
        if (now < k * per) return null;
        const f = Math.pow(2, -k);
        return (
          <g key={k} className="sp2-fade">
            <line x1={gx(k * per)} y1={GY0} x2={gx(k * per)} y2={gy(f)} stroke={AMBER} strokeWidth={1.3} strokeDasharray="3 3" />
            <line x1={GX0} y1={gy(f)} x2={gx(k * per)} y2={gy(f)} stroke={AMBER} strokeWidth={1.3} strokeDasharray="3 3" />
            <circle cx={gx(k * per)} cy={gy(f)} r={3.2} fill={AMBER} />
            <Tag x={gx(k * per) + 26} y={gy(f) - 9} text={markNames[k - 1]} color={AMBER} fs={9.3} />
          </g>
        );
      })}
      {halfAt !== undefined && (
        <g className="sp2-fade">
          <line x1={gx(halfAt)} y1={GY0} x2={gx(halfAt)} y2={gy(0.5)} stroke={AMBER} strokeWidth={1.3} strokeDasharray="3 3" />
          <line x1={GX0} y1={gy(0.5)} x2={gx(halfAt)} y2={gy(0.5)} stroke={AMBER} strokeWidth={1.3} strokeDasharray="3 3" />
          <circle cx={gx(halfAt)} cy={gy(0.5)} r={3.2} fill={AMBER} />
          <Tag x={gx(halfAt) + 26} y={gy(0.5) - 9} text="moitié" color={AMBER} fs={7} />
        </g>
      )}
      {pts.length > 1 && <polyline points={pts.join(' ')} fill="none" stroke={NUC} strokeWidth={2.2} strokeLinejoin="round" />}
      {end > 0 && <circle cx={gx(end)} cy={gy(remaining(smp, end / per) / n0)} r={3} fill={NUC} />}
    </g>
  );
};

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'echantillon':
      return [T('400 noyaux '), T('radioactifs', ORANGE)];
    case 'hasard':
      return [T('un noyau seul : '), T('impossible à prévoir', AMBER)];
    case 'loi':
      return [T('beaucoup de noyaux : '), T('une loi exacte', GREEN)];
    case 'dn':
      return [T('dN = '), T('−λ', PURPLE), T(' N · dt')];
    case 'lambda':
      return [T('λ', PURPLE), T(' : constante radioactive, en '), T('s⁻¹', PURPLE)];
    case 'expo':
      return [T('N = N₀ · e'), T('^(−λt)', PURPLE)];
    case 'T':
      return [T('après '), T('T', AMBER), T(' : il reste '), T('la moitié', AMBER)];
    case 'suite':
      return [T('T → '), T('½', AMBER), T('   2T → '), T('¼', AMBER), T('   3T → '), T('⅛', AMBER)];
    case 'lnT':
      return [T('T = '), { frac: ['ln 2', 'λ'], c: PURPLE }];
    case 'taille':
      return [T('100 ou 400 noyaux : '), T('même T', GREEN)];
    case 'echelle':
      return [T('des demi-vies '), T('très différentes', PURPLE)];
  }
};

const RecapDecay: React.FC = () => (
  <RecapCard
    title="À retenir : la décroissance radioactive"
    rows={[
      ['Un noyau seul', 'désintégration aléatoire', AMBER],
      ['Beaucoup de noyaux', 'N = N₀ · e^(−λt)', ORANGE],
      ['λ', 'constante radioactive (s⁻¹), propre au noyau', PURPLE],
      ['Demi-vie T', 'il reste la moitié des noyaux', GREEN],
      ['Échantillon', 'T ne dépend pas de sa taille', BLUE],
    ]}
    formula={[T('T = '), { frac: ['ln 2', 'λ'], c: PURPLE }]}
  />
);

/* ------------------------------------------------------------------ Échelle des demi-vies */

const SCALE_ROWS: { name: string; val: string; logMin: number; c: string }[] = [
  { name: 'soufre 30', val: '3 min', logMin: Math.log10(3), c: '#0EA5E9' },
  { name: 'cobalt', val: '5,3 ans', logMin: Math.log10(5.3 * 525960), c: GREEN },
  { name: 'carbone 14', val: '≈ 5 590 ans', logMin: Math.log10(5590 * 525960), c: ORANGE },
  { name: 'uranium 235', val: '4,5 milliards d’années', logMin: Math.log10(4.5e9 * 525960), c: PURPLE },
];
const SX0 = 92;
const SX1 = 384;
const sxOf = (lg: number) => SX0 + ((SX1 - SX0) * lg) / 16;

const ScaleView: React.FC<{ e: number; still?: boolean }> = ({ e, still }) => (
  <g>
    <rect x={10} y={52} width={380} height={186} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
    <Label x={200} y={68} text="demi-vie (échelle : chaque graduation = 1 000 fois plus)" color={MUTED} fs={9.2} />
    {[0, 3, 6, 9, 12, 15].map((k) => (
      <line key={k} x1={sxOf(k)} y1={80} x2={sxOf(k)} y2={206} stroke="#E2E8F0" strokeWidth={1} />
    ))}
    {SCALE_ROWS.map((row, k) => {
      const y = 96 + 30 * k;
      const g = still ? 1 : clamp01((e - 0.5 - 1.1 * k) / 0.9);
      const x1 = SX0 + (sxOf(row.logMin) - SX0) * g;
      return (
        <g key={row.name}>
          <text x={SX0 - 6} y={y + 4} fontSize={9.2} fontWeight={900} fill={INK} textAnchor="end">
            {row.name}
          </text>
          <rect x={SX0} y={y - 5} width={Math.max(2, x1 - SX0)} height={10} rx={5} fill={row.c} opacity={0.85} />
          {g > 0.95 && (
            <text x={Math.min(x1 + 5, 384)} y={y - 8} fontSize={9.2} fontWeight={900} fill={row.c} textAnchor={x1 > 300 ? 'end' : 'start'} className="sp2-fade">
              {row.val}
            </text>
          )}
        </g>
      );
    })}
    <line x1={SX0} y1={210} x2={SX1} y2={210} stroke={INK} strokeWidth={1.2} />
    {(
      [
        [0, '1 min'],
        [Math.log10(1440), '1 jour'],
        [Math.log10(525960), '1 an'],
        [Math.log10(525960e3), '1 000 ans'],
        [Math.log10(525960e6), '1 million'],
        [Math.log10(525960e9), '1 milliard'],
      ] as [number, string][]
    ).map(([lg, l]) => (
      <g key={l}>
        <line x1={sxOf(lg)} y1={207} x2={sxOf(lg)} y2={213} stroke={INK} strokeWidth={1} />
        <text x={sxOf(lg)} y={223} fontSize={9.3} fontWeight={900} fill={MUTED} textAnchor="middle">
          {l}
        </text>
      </g>
    ))}
    <text x={SX1} y={233} fontSize={9.3} fontWeight={900} fill={MUTED} textAnchor="end">
      d’années
    </text>
  </g>
);

/* ------------------------------------------------------------------ Scène */

/** secondes de film par demi-vie (scènes du cours). */
const TS = 3;
const CYCLE = 16;
const FADE = 0.4;

interface Lab {
  scene: number;
  n0: number;
  T: number;
  running: boolean;
  tStart: number;
  /** réglages des expériences déjà menées jusqu'à la moitié. */
  runs: string[];
}
const LAB0: Lab = { scene: -1, n0: 400, T: 3, running: false, tStart: 0, runs: [] };

export const DecayStage: React.FC<StageProps<DecayState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<Lab>(LAB0);
  const L = lab.scene === sceneIndex ? lab : LAB0;
  const isLab = state.mode === 'lab';

  // boucle des scènes du cours : on rejoue la désintégration, avec un petit fondu
  const c = e % CYCLE;
  const loopOp = still ? 1 : 0.25 + 0.75 * Math.min(1, (CYCLE - c) / FADE, e >= CYCLE ? c / FADE : 1);
  const sRun = still ? (state.highlight ? 1.6 : 4.4) : Math.min(c, 13.5) / TS;

  // manipulation : 1 s de film = 1 min
  const m = L.running ? Math.max(0, e - L.tStart) : 0;
  const labSmp = sampleOf(L.n0);
  const halfMin = L.T * labSmp.sorted[L.n0 / 2 - 1];
  // une expérience compte quand la moitié a été atteinte ; il en faut deux, avec des réglages différents
  const key = `${L.n0}-${L.T}`;
  const finished = L.running && m >= halfMin + 0.3;
  const runs = finished && !L.runs.includes(key) ? [...L.runs, key] : L.runs;
  const nRuns = runs.length;
  useEffect(() => {
    if (isLab && nRuns >= 2 && markDone()) onInteractiveDone();
  }, [isLab, nRuns, markDone, onInteractiveDone]);

  const labSet = (next: Partial<Lab>) => setLab({ ...L, runs, ...next, scene: sceneIndex });

  const controls = interactive && isLab && (
    <LabPanel
      fill={fill}
      title="Lance la désintégration"
      sliders={[
        { key: 'n', name: 'N₀', value: L.n0, min: 100, max: 400, step: 100, unit: 'noyaux', tone: 'orange', aria: 'Nombre de noyaux au départ' },
        { key: 't', name: 'T', value: L.T, min: 2, max: 6, step: 1, unit: 'min', tone: 'purple', aria: 'Demi-vie' },
      ]}
      onSlide={(k, v) => labSet(k === 'n' ? { n0: v, running: false } : { T: v, running: false })}
      buttons={[{ key: 'go', label: L.running ? 'Relancer' : 'Lancer', active: false }]}
      onButton={() => labSet({ running: true, tStart: e })}
      result={
        !L.running
          ? 'Appuie sur « Lancer ».'
          : m < halfMin
            ? `t = ${fmt(Math.min(m, 12), 1)} min : il reste ${remaining(labSmp, m / L.T)} noyaux sur ${L.n0}…`
            : `Il reste la moitié (${L.n0 / 2} noyaux) à t = ${fmt(halfMin, 1)} min : c’est T = ${L.T} min.`
      }
      hint={
        nRuns >= 2
          ? 'Bravo ! Quel que soit N₀, la moitié arrive au bout de T : la demi-vie ne dépend que du noyau.'
          : nRuns === 1
            ? 'Change N₀ (ou T), puis relance : quand arrive la moitié ?'
            : 'Choisis N₀ et T, puis lance.'
      }
    />
  );

  /* -------- décors -------- */
  const boxView = (
    <g opacity={loopOp}>
      <rect x={100} y={48} width={200} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      <Nuclei
        n0={400}
        s={sRun}
        x={115}
        y={58}
        gap={9}
        r={3.3}
        rings={
          state.highlight
            ? [
                { i: PICK.early, c: BLUE },
                { i: PICK.late, c: GREEN },
              ]
            : undefined
        }
      />
      <Label x={350} y={112} text={`N = ${remaining(sampleOf(400), sRun)}`} color={NUC} fs={10} />
      <Label x={350} y={134} text={`t = ${fmt(sRun, 1)} T`} color={MUTED} fs={9.2} />
      <g>
        <circle cx={40} cy={100} r={4} fill={NUC} />
        <text x={50} y={103} fontSize={9.2} fontWeight={900} fill={INK}>
          radioactif
        </text>
        <circle cx={40} cy={118} r={3.3} fill={DONE} />
        <text x={50} y={121} fontSize={9.2} fontWeight={900} fill={INK}>
          désintégré
        </text>
      </g>
      {state.highlight && (
        <g className="sp2-fade">
          <Tag x={350} y={170} text={sRun > sampleOf(400).tau[PICK.early] ? 'parti tout de suite' : 'lui ?'} color={BLUE} fs={9.2} />
          <Tag x={350} y={192} text={sRun > sampleOf(400).tau[PICK.late] ? 'parti bien plus tard' : 'toujours là'} color={GREEN} fs={9.2} />
        </g>
      )}
    </g>
  );

  const graphView = (n0: number, now: number, opts: { per: number; xMax: number; unit: 'T' | 'min'; halfAt?: number }) => (
    <g>
      <rect x={6} y={52} width={148} height={186} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      <Nuclei n0={n0} s={now / opts.per} x={17} y={66 + (20 - n0 / 20) * 3.4} gap={6.8} r={2.5} />
      <Label x={80} y={224} text={`N = ${remaining(sampleOf(n0), now / opts.per)}`} color={NUC} fs={9.2} />
      <Graph n0={n0} now={now} xMax={opts.xMax} per={opts.per} unit={opts.unit} curve={state.curve} marks={state.marks} halfAt={opts.halfAt} />
      {state.rate && (
        <g className="sp2-fade">
          <Tag x={262} y={92} text="beaucoup au début" color={ORANGE} fs={9.3} />
          <Tag x={340} y={176} text="peu à la fin" color={ORANGE} fs={9.3} />
        </g>
      )}
    </g>
  );

  const compareView = () => {
    const cc = e % 14;
    const s = still ? 1 : cc < 3 ? cc / 3 : cc < 5.5 ? 1 : cc < 8.5 ? 1 + (cc - 5.5) / 3 : 2;
    const op = still ? 1 : 0.25 + 0.75 * Math.min(1, (14 - cc) / FADE, e >= 14 ? cc / FADE : 1);
    const tag = s >= 2 ? 'le quart !' : s >= 1 ? 'la moitié !' : null;
    return (
      <g opacity={op}>
        <rect x={20} y={52} width={160} height={186} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
        <rect x={200} y={52} width={180} height={186} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
        <Nuclei n0={100} s={s} x={55} y={84} gap={10} r={3.4} cols={10} />
        <Nuclei n0={400} s={s} x={224} y={64} gap={7} r={2.6} />
        <Label x={100} y={196} text={`N = ${remaining(sampleOf(100), s)} sur 100`} color={NUC} fs={9.2} />
        <Label x={290} y={210} text={`N = ${remaining(sampleOf(400), s)} sur 400`} color={NUC} fs={9.2} />
        <Label x={100} y={70} text={`t = ${fmt(s, 1)} T`} color={MUTED} fs={9.2} />
        {tag && (
          <g className="sp2-pop" key={tag}>
            <Tag x={100} y={220} text={tag} color={GREEN} fs={9.2} />
            <Tag x={290} y={230} text={tag} color={GREEN} fs={9.2} />
          </g>
        )}
      </g>
    );
  };

  let body: React.ReactNode;
  if (state.mode === 'box') body = boxView;
  else if (state.mode === 'graph') body = <g opacity={loopOp}>{graphView(400, sRun, { per: 1, xMax: 4.4, unit: 'T' })}</g>;
  else if (state.mode === 'compare') body = compareView();
  else if (state.mode === 'scale') body = <ScaleView e={e} still={still} />;
  else body = graphView(L.n0, still ? 8 : m, { per: L.T, xMax: 12, unit: 'min', halfAt: L.running && m >= halfMin ? halfMin : undefined });

  return (
    <StageShell
      label="Décroissance radioactive : des noyaux qui se désintègrent"
      fill={fill}
      still={still}
      bg="#E2E8F0"
      controls={controls}
      controlsHost={controlsHost}
      overlay={state.overlay === 'recap' ? <RecapDecay /> : undefined}
    >
      {body}
      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};
