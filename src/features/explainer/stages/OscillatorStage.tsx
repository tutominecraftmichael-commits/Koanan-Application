/**
 * La solution sinusoïdale du pendule élastique horizontal (Tle C/D, leçon 5 « Oscillations mécaniques libres »,
 * mini-leçon 3). Fait avec le kit partagé (parts/kit.tsx). Décors :
 *  - « bench » : le banc horizontal sans frottement : support, ressort, solide, règle graduée ; on l'écarte et on le
 *    lâche ; un stylet écrit sur une bande de papier qui défile vers le haut (la sinusoïde se dessine) ; chronomètre
 *    (10 oscillations) ; conditions initiales (x₀, v₀ à t = 0) ;
 *  - « graph » : la courbe x(t) = Xm·cos(ω₀t + φ), qui se trace, avec Xm, T₀, φ ; « turn » : la bande de papier
 *    tourne d'un quart de tour et devient le graphique ;
 *  - « compare » : deux bancs l'un au-dessus de l'autre (masse × 4, ressort × 4, amplitude × 2) avec compteurs ;
 *  - « lab » : l'élève règle k, m et Xm ; la bande enregistre ; ω₀, T₀, N₀ s'affichent.
 * Le temps est le vrai temps (k = 10 N/m, m = 100 g : T₀ ≈ 0,63 s).
 */
import React, { useState } from 'react';
import type { StageProps } from '../types';
import { Arrow, Label, LabPanel, RecapCard, StageShell, Tag, TopCard } from '../parts/kit';
import { COL, T, fmt, ramp, useSceneClock, type Part } from '../parts/kitBase';

type CardKey =
  | 'eq'
  | 'Xm'
  | 'T0'
  | 'w0'
  | 'T0f'
  | 'numT'
  | 'masse'
  | 'raideur'
  | 'ampl'
  | 'phi'
  | 'x0'
  | 'ex-eq'
  | 'ex-res'
  | 'ex-T'
  | 'ci'
  | 'ci-a'
  | 'ci-b'
  | 'ci-phi'
  | 'ci-xm';

export interface OscillatorState {
  mode: 'bench' | 'graph' | 'compare' | 'lab';
  /** bench : noms des parties ; au repos ; on l'écarte puis on le lâche ; bande de papier ; repères ±Xm ; chrono ; conditions initiales. */
  names?: boolean;
  rest?: boolean;
  pull?: boolean;
  paper?: boolean;
  bounds?: boolean;
  chrono?: boolean;
  ci?: boolean;
  /** compare : ce qui change entre les deux bancs. */
  cmp?: 'masse' | 'raideur' | 'amplitude';
  /** graph : quelle courbe ; φ imposé ; courbe φ = 0 en pointillés ; repères Xm, T₀, φ ; la bande qui tourne. */
  graph?: 'main' | 'ex' | 'ci';
  phi?: number;
  ghost?: boolean;
  showXm?: boolean;
  showT?: boolean;
  showPhi?: boolean;
  turn?: boolean;
  card?: CardKey;
  card2?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, purple: PURPLE, red: RED, ink: INK } = COL;
const PEN_INK = '#1D4ED8';
const SPRING = '#475569';

/* ------------------------------------------------------------------ Physique */

/** L'oscillateur du cours : k = 10 N/m, m = 0,1 kg → ω₀ = 10 rad/s, T₀ ≈ 0,63 s ; écarté de 2 cm. */
const W_MAIN = 10;
const T_MAIN = (2 * Math.PI) / W_MAIN;
const XM_MAIN = 2;
/** Conditions initiales du cours : x₀ = 2 cm, v₀ = −0,2 m/s → Xm = 2√2 cm, φ = π/4. Pause de 2 s sur t = 0, puis 6 périodes. */
const CI = { x0: 2, xm: 2 * Math.SQRT2, phi: Math.PI / 4, hold: 2, loop: 2 + 6 * T_MAIN };
const smooth = (r: number) => r * r * (3 - 2 * r);

/* ------------------------------------------------------------------ Géométrie */

/** Banc : O à x = 210, 20 px par cm ; solide 186 → 216 ; rail 216 ; bande de papier 44 → 180, stylet en 176. */
const BX = 210;
const KPX = 20;
const MT = 186;
const MH = 30;
const MY = MT + MH / 2;
const RAIL = 216;
const PT = 44;
const PB = 180;
const PEN = 176;
const SPEED = 70;

/** Graphique : origine (50, 140), 336 px pour la durée, ±66 px pour ±Xm. */
const G = { x0: 50, y0: 140, len: 336, amp: 66 };
interface GraphCfg {
  xm: number;
  w: number;
  phi: number;
  tMax: number;
  tStep: number;
  digits: number;
  xmLabel: string;
  tLabel: string;
}
const GRAPHS: Record<'main' | 'ex' | 'ci', GraphCfg> = {
  main: { xm: XM_MAIN, w: W_MAIN, phi: 0, tMax: 2, tStep: 0.5, digits: 1, xmLabel: 'Xm = 2 cm', tLabel: 'T₀ ≈ 0,63 s' },
  ex: { xm: 2, w: 40 * Math.PI, phi: -Math.PI / 6, tMax: 0.15, tStep: 0.05, digits: 2, xmLabel: 'Xm = 2 cm', tLabel: 'T₀ = 0,05 s' },
  ci: { xm: CI.xm, w: W_MAIN, phi: CI.phi, tMax: 2, tStep: 0.5, digits: 1, xmLabel: 'Xm ≈ 2,83 cm', tLabel: 'T₀ ≈ 0,63 s' },
};

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'eq':
      return [T('x(t) = '), T('Xm', ORANGE), T('·cos('), T('ω₀', GREEN), T('·t + '), T('φ', PURPLE), T(')')];
    case 'Xm':
      return [T('Xm', ORANGE), T(' : amplitude, l’écart maximal (m)')];
    case 'T0':
      return [T('T₀', BLUE), T(' : période propre (s) ;  '), T('N₀ = 1/T₀', BLUE), T(' (Hz)')];
    case 'w0':
      return [T('ẍ + '), { frac: ['k', 'm'] }, T('·x = 0   →   '), T('ω₀ = √(k / m)', GREEN)];
    case 'T0f':
      return [T('T₀ = '), { frac: ['2π', 'ω₀'], cd: GREEN }, T(' = '), T('2π·√(m / k)', BLUE)];
    case 'numT':
      return [T('k = 10 N/m , m = 0,1 kg  →  T₀ ≈ '), T('0,63 s', BLUE)];
    case 'masse':
      return [T('m × 4  →  '), T('T₀ × 2', BLUE), T(' : plus lent')];
    case 'raideur':
      return [T('k × 4  →  '), T('T₀ ÷ 2', BLUE), T(' : plus rapide')];
    case 'ampl':
      return [T('Xm × 2  →  '), T('même T₀', BLUE), T(' !')];
    case 'phi':
      return [T('φ', PURPLE), T(' : phase à l’origine des dates (rad)')];
    case 'x0':
      return [T('à t = 0 :  '), T('x₀ = Xm·cos φ', PURPLE)];
    case 'ex-eq':
      return [T('x = '), T('2 × 10⁻²', ORANGE), T('·cos('), T('40π', GREEN), T('·t '), T('− π/6', PURPLE), T(')')];
    case 'ex-res':
      return [T('Xm = 2 cm', ORANGE), T(' ;  '), T('ω₀ = 40π rad/s', GREEN), T(' ;  '), T('φ = −π/6', PURPLE)];
    case 'ex-T':
      return [T('T₀ = '), { frac: ['2π', '40π'] }, T(' = '), T('0,05 s', BLUE), T('  ;  N₀ = '), T('20 Hz', BLUE)];
    case 'ci':
      return [T('x₀ = Xm·cos φ', PURPLE), T('   et   '), T('v₀ = −ω₀·Xm·sin φ', RED)];
    case 'ci-a':
      return [T('x₀ = 2 cm  →  '), T('Xm·cos φ = 2 cm', PURPLE)];
    case 'ci-b':
      return [T('v₀ = −0,2 m/s  →  '), T('Xm·sin φ = 2 cm', RED)];
    case 'ci-phi':
      return [T('tan φ = 1  et  cos φ > 0  →  '), T('φ = π/4', PURPLE)];
    case 'ci-xm':
      return [T('Xm = 2 / cos(π/4) ≈ '), T('2,83 cm', ORANGE)];
  }
};
const hasFrac = (card: CardKey) => cardParts(card).some((p) => 'frac' in p);

/* ------------------------------------------------------------------ Dessins */

const Room: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="os-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#F8FAFC" />
        <stop offset="1" stopColor="#E2E8F0" />
      </linearGradient>
      <linearGradient id="os-solid" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#60A5FA" />
        <stop offset="1" stopColor="#2563EB" />
      </linearGradient>
    </defs>
    <rect x={-3000} y={-3000} width={6400} height={3226} fill="url(#os-wall)" />
    <rect x={-3000} y={226} width={6400} height={3000} fill="#D9C4A3" />
    <rect x={-3000} y={226} width={6400} height={2.5} fill="#B08D62" />
  </g>
);

/** Ressort en zigzag entre x1 et x2. */
const springD = (x1: number, x2: number, y: number, amp = 7, n = 22) => {
  const a = x1 + 6;
  const b = x2 - 6;
  const pts = [`M${x1} ${y}`, `L${a} ${y}`];
  for (let i = 1; i < n; i++) pts.push(`L${(a + ((b - a) * i) / n).toFixed(1)} ${(y + (i % 2 ? -amp : amp)).toFixed(1)}`);
  pts.push(`L${b} ${y}`, `L${x2} ${y}`);
  return pts.join(' ');
};

const Support: React.FC<{ y1: number; y2: number }> = ({ y1, y2 }) => (
  <g>
    <rect x={8} y={y1} width={18} height={y2 - y1} rx={2} fill="#94A3B8" stroke="#64748B" strokeWidth={1} />
    {Array.from({ length: Math.floor((y2 - y1) / 9) }, (_, i) => (
      <line key={i} x1={10} y1={y1 + 6 + i * 9} x2={18} y2={y1 + i * 9} stroke="#64748B" strokeWidth={1} />
    ))}
  </g>
);

const Rail: React.FC<{ y: number; h?: number }> = ({ y, h = 10 }) => (
  <g>
    <rect x={24} y={y} width={368} height={h} rx={2} fill="#CBD5E1" stroke="#94A3B8" strokeWidth={1} />
    {Array.from({ length: 30 }, (_, i) => (
      <circle key={i} cx={32 + i * 12} cy={y + 3} r={0.9} fill="#94A3B8" />
    ))}
  </g>
);

const Solid: React.FC<{ cx: number; y: number; w: number; h: number }> = ({ cx, y, w, h }) => (
  <g>
    <rect x={cx - w / 2} y={y} width={w} height={h} rx={5} fill="url(#os-solid)" stroke="#1E40AF" strokeWidth={1.2} />
    <rect x={cx - w / 2 + 4} y={y + 3} width={w - 8} height={4} rx={2} fill="#FFFFFF" opacity={0.35} />
    <text x={cx} y={y + h / 2 + 4.5} fontSize={13} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
      m
    </text>
  </g>
);

/** Règle graduée sous le rail, en cm. */
const Ruler: React.FC = () => (
  <g>
    {Array.from({ length: 11 }, (_, i) => i - 5).map((c) => (
      <g key={c}>
        <line x1={BX + c * KPX} y1={228} x2={BX + c * KPX} y2={c === 0 ? 236 : 233} stroke="#6B4F2E" strokeWidth={1} />
        {Math.abs(c) <= 4 && (
          <text x={BX + c * KPX} y={243} fontSize={9.2} fontWeight={800} fill="#5B4126" textAnchor="middle">
            {c === 0 ? 'O' : `${c < 0 ? '−' : ''}${Math.abs(c)}`}
          </text>
        )}
      </g>
    ))}
    <text x={392} y={243} fontSize={9.2} fontWeight={800} fill="#5B4126" textAnchor="end">
      x (cm)
    </text>
  </g>
);

/** Bande de papier qui défile vers le haut ; le stylet écrit en bas (y = PEN). */
const Paper: React.FC<{ t: number; xAt: (t: number) => number }> = ({ t, xAt }) => {
  const x1 = BX - 104;
  const x2 = BX + 104;
  const win = (PEN - PT) / SPEED;
  const d: string[] = [];
  for (let i = 0; i <= 140; i++) {
    const ti = t - (win * i) / 140;
    d.push(`${i ? 'L' : 'M'}${(BX + xAt(ti) * KPX).toFixed(1)} ${(PEN - (t - ti) * SPEED).toFixed(1)}`);
  }
  const off = (t * SPEED) % 20;
  return (
    <g>
      <rect x={x1 + 3} y={PT + 3} width={x2 - x1} height={PB - PT} fill="#0F172A" opacity={0.08} />
      <rect x={x1} y={PT} width={x2 - x1} height={PB - PT} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1} />
      {Array.from({ length: 11 }, (_, i) => i - 5).map((c) => (
        <line key={c} x1={BX + c * KPX} y1={PT} x2={BX + c * KPX} y2={PB} stroke={c === 0 ? '#93C5FD' : '#E0E7FF'} strokeWidth={c === 0 ? 1.2 : 0.8} />
      ))}
      {Array.from({ length: 7 }, (_, j) => PB - (j * 20 + off))
        .filter((y) => y > PT)
        .map((y, j) => (
          <line key={j} x1={x1} y1={y} x2={x2} y2={y} stroke="#E0E7FF" strokeWidth={0.8} />
        ))}
      <path d={d.join(' ')} fill="none" stroke={PEN_INK} strokeWidth={1.9} strokeLinejoin="round" />
      <rect x={x1 - 6} y={PT - 9} width={x2 - x1 + 12} height={11} rx={5.5} fill="#94A3B8" stroke="#64748B" strokeWidth={1} />
      <Arrow x={x2 + 14} y={150} dx={0} dy={-36} color="#64748B" w={1.6} />
      <Label x={x2 + 14} y={166} text="défile" color="#475569" fs={9.2} />
    </g>
  );
};

/** Chronomètre : il compte 10 oscillations. */
const Chrono: React.FC<{ x: number; y: number; time: number; count: number; done: boolean }> = ({ x, y, time, count, done }) => (
  <g>
    <rect x={x - 5} y={y - 33} width={10} height={7} rx={2} fill="#475569" />
    <circle cx={x} cy={y} r={25} fill="#FFFFFF" stroke={done ? GREEN : '#475569'} strokeWidth={3} />
    <text x={x} y={y + 4} fontSize={11.5} fontWeight={900} fill={INK} textAnchor="middle">
      {fmt(time, 2)} s
    </text>
    <text x={x} y={y + 16} fontSize={9.3} fontWeight={800} fill="#64748B" textAnchor="middle">
      chrono
    </text>
    <Label x={x} y={y + 41} text={`${count} / 10 oscillations`} color={done ? GREEN : INK} fs={9.2} />
  </g>
);

const RecapOscillator: React.FC = () => (
  <RecapCard
    title="À retenir : la solution sinusoïdale"
    rows={[
      ['Xm', 'amplitude, l’écart maximal (m), toujours > 0', ORANGE],
      ['ω₀', 'pulsation propre : ω₀ = √(k/m) (rad/s)', GREEN],
      ['T₀', '2π√(m/k) (s), sans Xm ; N₀ = 1/T₀ (Hz)', BLUE],
      ['φ', 'phase à l’origine des dates (rad)', PURPLE],
      ['Xm et φ', 'donnés par x₀ et v₀ à t = 0', RED],
    ]}
    formula={[T('x(t) = '), T('Xm', ORANGE), T('·cos('), T('ω₀', GREEN), T('t + '), T('φ', PURPLE), T(')')]}
  />
);

/* ------------------------------------------------------------------ Graphique */

const gx = (cfg: GraphCfg, t: number) => G.x0 + (t / cfg.tMax) * G.len;
const gy = (cfg: GraphCfg, x: number) => G.y0 - (x / cfg.xm) * G.amp;
const curveD = (cfg: GraphCfg, phi: number, tEnd: number) => {
  const n = Math.max(2, Math.round(220 * (tEnd / cfg.tMax)));
  const d: string[] = [];
  for (let i = 0; i <= n; i++) {
    const t = (tEnd * i) / n;
    d.push(`${i ? 'L' : 'M'}${gx(cfg, t).toFixed(1)} ${gy(cfg, cfg.xm * Math.cos(cfg.w * t + phi)).toFixed(1)}`);
  }
  return d.join(' ');
};

const Axes: React.FC<{ cfg: GraphCfg; hideTickNear?: number }> = ({ cfg, hideTickNear }) => {
  const ticks: number[] = [];
  for (let k = 1; k * cfg.tStep <= cfg.tMax + 1e-9; k++) ticks.push(k * cfg.tStep);
  const xt: number[] = [];
  for (let c = -Math.floor(cfg.xm); c <= Math.floor(cfg.xm); c++) if (c !== 0) xt.push(c);
  return (
    <g>
      <Arrow x={G.x0 - 8} y={G.y0} dx={G.len + 18} dy={0} color="#334155" w={1.4} />
      <Arrow x={G.x0} y={G.y0 + G.amp + 12} dx={0} dy={-(2 * G.amp + 28)} color="#334155" w={1.4} />
      <text x={394} y={G.y0 - 7} fontSize={9} fontWeight={900} fill="#334155" textAnchor="end">
        t (s)
      </text>
      <text x={G.x0 + 7} y={G.y0 - G.amp - 8} fontSize={9.2} fontWeight={900} fill="#334155">
        x (cm)
      </text>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={gx(cfg, t)} y1={G.y0 - 3} x2={gx(cfg, t)} y2={G.y0 + 3} stroke="#334155" strokeWidth={1} />
          <text x={gx(cfg, t)} y={G.y0 + 13} fontSize={9.2} fontWeight={800} fill="#475569" textAnchor="middle">
            {fmt(t, cfg.digits)}
          </text>
        </g>
      ))}
      {xt.map((c) => (
        <g key={c}>
          <line x1={G.x0 - 3} y1={gy(cfg, c)} x2={G.x0 + 3} y2={gy(cfg, c)} stroke="#334155" strokeWidth={1} />
          {(hideTickNear === undefined || Math.abs(gy(cfg, c) - hideTickNear) > 9) && (
            <text x={G.x0 - 6} y={gy(cfg, c) + 3} fontSize={8.7} fontWeight={800} fill="#475569" textAnchor="end">
              {c < 0 ? `−${-c}` : c}
            </text>
          )}
        </g>
      ))}
    </g>
  );
};

/* ------------------------------------------------------------------ Scène */

export const OscillatorStage: React.FC<StageProps<OscillatorState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<{ scene: number; k: number; m: number; xm: number; t0: number; tried: string[] }>({ scene: -1, k: 10, m: 100, xm: 2, t0: -100, tried: [] });
  const labOn = lab.scene === sceneIndex;
  const lk = labOn ? lab.k : 10;
  const lm = labOn ? lab.m : 100;
  const lxm = labOn ? lab.xm : 2;
  const lt0 = labOn ? lab.t0 : -100;
  const tried = labOn ? lab.tried.length : 0;
  const setLabValue = (k: number, m: number, xm: number) => {
    const set = new Set(labOn ? lab.tried : []);
    if (!(k === 10 && m === 100 && xm === 2)) set.add(`${k}|${m}|${xm}`);
    setLab({ scene: sceneIndex, k, m, xm, t0: e + 0.5, tried: [...set] });
    if (set.size >= 3 && markDone()) onInteractiveDone();
  };

  const mode = state.mode;
  const t = e;

  /* -------- position du solide (cm) au temps t, selon la scène -------- */
  const labW = Math.sqrt(lk / (lm / 1000));
  let xAt: (t: number) => number;
  if (mode === 'lab') xAt = (u) => (u < lt0 ? lxm : lxm * Math.cos(labW * (u - lt0)));
  else if (state.rest) xAt = () => 0;
  else if (state.pull) xAt = (u) => (u < 0.6 ? 0 : u < 1.4 ? XM_MAIN * smooth((u - 0.6) / 0.8) : u < 1.8 ? XM_MAIN : XM_MAIN * Math.cos(W_MAIN * (u - 1.8)));
  else if (state.ci)
    xAt = (u) => {
      const v = ((u % CI.loop) + CI.loop) % CI.loop;
      return v < CI.hold ? CI.x0 : CI.xm * Math.cos(W_MAIN * (v - CI.hold) + CI.phi);
    };
  else if (state.chrono) xAt = (u) => XM_MAIN * Math.cos(W_MAIN * (u - 1));
  else xAt = (u) => XM_MAIN * Math.cos(W_MAIN * u);

  /* -------- lab -------- */
  const labT = (2 * Math.PI) / labW;
  const controls = interactive && mode === 'lab' && (
    <LabPanel
      fill={fill}
      title="Règle le ressort, la masse et l’écart de départ"
      sliders={[
        { key: 'k', name: 'k', value: lk, min: 5, max: 40, step: 5, unit: 'N/m', tone: 'green', aria: 'Raideur du ressort' },
        { key: 'm', name: 'm', value: lm, min: 50, max: 400, step: 50, unit: 'g', tone: 'blue', aria: 'Masse du solide' },
        { key: 'xm', name: 'Xm', value: lxm, min: 1, max: 4, step: 0.5, unit: 'cm', tone: 'orange', aria: 'Écart de départ' },
      ]}
      onSlide={(key, v) => (key === 'k' ? setLabValue(v, lm, lxm) : key === 'm' ? setLabValue(lk, v, lxm) : setLabValue(lk, lm, Math.round(v * 2) / 2))}
      result={`ω₀ ≈ ${fmt(labW, 1)} rad/s · T₀ ≈ ${fmt(labT, 2)} s · N₀ ≈ ${fmt(1 / labT, 1)} Hz`}
      hint={
        tried >= 3
          ? 'Bravo ! m plus grand : plus lent. k plus grand : plus vite. Xm ne change pas T₀.'
          : `Essaie 3 réglages (${tried}/3) : change m, puis k, puis Xm.`
      }
    />
  );

  /* -------- un banc complet (bench, lab) -------- */
  const benchView = () => {
    const x = xAt(t);
    const cx = BX + x * KPX;
    const w = mode === 'lab' ? 34 + ((lm - 50) / 350) * 22 : 44;
    const sw = mode === 'lab' ? 1.3 + ((lk - 5) / 35) * 2.2 : 2;
    const pulling = state.pull && !still && t >= 0.6 && t < 1.8;
    const released = state.pull && !still && t >= 1.8 && t < 2.9;
    const ciHold = state.ci && (still || ((t % CI.loop) + CI.loop) % CI.loop < CI.hold);
    const showPaper = state.paper || mode === 'lab';
    const chronoTime = Math.min(Math.max(t - 1, 0), 10 * T_MAIN);
    const chronoCount = Math.min(10, Math.floor(chronoTime / T_MAIN + 1e-6));
    const chronoDone = still || chronoTime >= 10 * T_MAIN - 1e-6;
    return (
      <g>
        <Room />
        {showPaper && <Paper t={t} xAt={xAt} />}
        <Support y1={MT - 22} y2={RAIL + 10} />
        <Rail y={RAIL} />
        <Ruler />
        {(state.bounds || state.names || state.ci) && <line x1={BX} y1={state.ci ? MT - 26 : MT - 8} x2={BX} y2={RAIL} stroke="#64748B" strokeWidth={1} strokeDasharray="3 3" />}
        {state.bounds && (
          <g className="sp2-fade">
            {[-1, 1].map((s) => (
              <g key={s}>
                <line x1={BX + s * XM_MAIN * KPX} y1={MT - 8} x2={BX + s * XM_MAIN * KPX} y2={RAIL} stroke={ORANGE} strokeWidth={1.2} strokeDasharray="4 3" />
                <Label x={BX + s * XM_MAIN * KPX} y={MT - 12} text={s > 0 ? '+Xm' : '−Xm'} color={ORANGE} fs={9.2} />
              </g>
            ))}
          </g>
        )}
        <path d={springD(26, cx - w / 2, MY)} fill="none" stroke={SPRING} strokeWidth={sw} strokeLinejoin="round" />
        <Solid cx={cx} y={MT} w={w} h={MH} />
        {showPaper && (
          <g>
            <line x1={cx} y1={MT} x2={cx} y2={PEN} stroke="#475569" strokeWidth={2} />
            <circle cx={cx} cy={PEN} r={2.2} fill={RED} />
          </g>
        )}
        {state.names && (
          <g className="sp2-fade">
            <Label x={105} y={MT - 14} text="ressort (raideur k)" color={INK} fs={9.2} />
            <Label x={BX} y={MT - 14} text="O : équilibre" color={INK} fs={9.2} />
            <Label x={330} y={RAIL - 8} text="banc sans frottement" color="#475569" fs={9.2} />
          </g>
        )}
        {pulling && (
          <g>
            <Arrow x={cx + w / 2 + 2} y={MY} dx={28} dy={0} color={ORANGE} w={2.6} />
            <Label x={cx + w / 2 + 52} y={MY + 4} text="on l’écarte" color={ORANGE} fs={9} />
          </g>
        )}
        {released && <Tag x={cx} y={MT - 30} text="on lâche !" color={ORANGE} fs={9.5} />}
        {state.ci && ciHold && (
          <g className="sp2-fade">
            <Arrow x={cx - w / 2 + 4} y={MT - 6} dx={-40} dy={0} color={RED} w={3} />
            <Label x={cx - w / 2 - 40} y={MT - 2} text="v₀ = −0,2 m/s" color={RED} fs={9.2} anchor="end" />
            <Arrow x={BX} y={MT - 22} dx={CI.x0 * KPX} dy={0} color={PURPLE} w={1.6} />
            <Label x={BX + CI.x0 * KPX + 6} y={MT - 18} text="x₀ = 2 cm" color={PURPLE} fs={9.2} anchor="start" />
            <Tag x={BX + 20} y={MT - 40} text="t = 0" color={INK} fs={9.5} />
          </g>
        )}
        {state.chrono && (
          <g>
            <Chrono x={350} y={136} time={still ? 10 * T_MAIN : chronoTime} count={still ? 10 : chronoCount} done={chronoDone} />
            {chronoDone && <Tag x={228} y={146} text="T₀ ≈ 6,28 / 10 ≈ 0,63 s" color={BLUE} fs={9.5} />}
          </g>
        )}
        {mode === 'lab' && t < lt0 && labOn && <Tag x={BX + lxm * KPX} y={MT - 14} text="on lâche…" color={ORANGE} fs={9} />}
      </g>
    );
  };

  /* -------- deux bancs à comparer -------- */
  const compareView = () => {
    const tt = still ? 1 + 4 * T_MAIN + 0.001 : t;
    const cmp = state.cmp ?? 'masse';
    const A = { k: 10, m: 0.1, xm: 2, label: 'm = 100 g' };
    const B =
      cmp === 'masse'
        ? { k: 10, m: 0.4, xm: 2, label: 'm = 400 g' }
        : cmp === 'raideur'
          ? { k: 40, m: 0.1, xm: 2, label: 'k = 40 N/m' }
          : { k: 10, m: 0.1, xm: 4, label: 'Xm = 4 cm' };
    if (cmp === 'raideur') A.label = 'k = 10 N/m';
    if (cmp === 'amplitude') A.label = 'Xm = 2 cm';
    const X0 = 168;
    const K = 18;
    const one = (p: typeof A, rail: number, key: string) => {
      const w0 = Math.sqrt(p.k / p.m);
      const T0 = (2 * Math.PI) / w0;
      const x = tt < 1 ? p.xm : p.xm * Math.cos(w0 * (tt - 1));
      const n = Math.max(0, Math.floor((tt - 1) / T0 + 1e-6));
      const w = p.m > 0.2 ? 52 : 36;
      const cx = X0 + x * K;
      return (
        <g key={key}>
          <Support y1={rail - 34} y2={rail + 8} />
          <rect x={24} y={rail} width={300} height={8} rx={2} fill="#CBD5E1" stroke="#94A3B8" strokeWidth={1} />
          {[-1, 1].map((s) => (
            <line key={s} x1={X0 + s * p.xm * K} y1={rail - 30} x2={X0 + s * p.xm * K} y2={rail} stroke={ORANGE} strokeWidth={1} strokeDasharray="3 3" opacity={0.7} />
          ))}
          <path d={springD(26, cx - w / 2, rail - 12, 6, 20)} fill="none" stroke={SPRING} strokeWidth={p.k > 20 ? 3.4 : 1.8} strokeLinejoin="round" />
          <Solid cx={cx} y={rail - 24} w={w} h={24} />
          <Label x={360} y={rail - 22} text={p.label} color={INK} fs={9.5} />
          <Tag x={360} y={rail - 2} text={`${n} oscillation${n > 1 ? 's' : ''}`} color={BLUE} fs={9.2} />
        </g>
      );
    };
    return (
      <g>
        <Room />
        <line x1={X0} y1={62} x2={X0} y2={214} stroke="#64748B" strokeWidth={1} strokeDasharray="3 3" />
        <Label x={X0} y={70} text="O" color={INK} fs={9.2} />
        {one(A, 116, 'a')}
        {one(B, 206, 'b')}
      </g>
    );
  };

  /* -------- le graphique x(t) -------- */
  const graphView = () => {
    const cfg = GRAPHS[state.graph ?? 'main'];
    const phi = state.phi ?? cfg.phi;
    const turnP = state.turn ? (still ? 1 : ramp(e, 0.6, 2.6)) : 1;
    const drawP = state.turn ? 1 : still ? 1 : ramp(e, 0.4, 3.4);
    const tEnd = drawP * cfg.tMax;
    const T0 = (2 * Math.PI) / cfg.w;
    let tp = (((-phi / cfg.w) % T0) + T0) % T0;
    while (tp < 0.25 * T0) tp += T0;
    const x0y = gy(cfg, cfg.xm * Math.cos(phi));
    const tipY = gy(cfg, cfg.xm * Math.cos(cfg.w * tEnd + phi));
    const axesOp = state.turn ? ramp(turnP, 0.75, 1) : 1;
    const cx = G.x0 + G.len / 2;
    const curveColor = state.ghost ? PURPLE : PEN_INK;
    const curve = (
      <g>
        {state.turn && (
          <g opacity={1 - 0.85 * turnP}>
            <rect x={G.x0} y={G.y0 - G.amp - 10} width={G.len} height={2 * G.amp + 20} fill="#FFFFFF" stroke="#CBD5E1" />
            {Array.from({ length: 7 }, (_, i) => i - 3).map((c) => (
              <line key={c} x1={G.x0} y1={G.y0 - c * 22} x2={G.x0 + G.len} y2={G.y0 - c * 22} stroke={c === 0 ? '#93C5FD' : '#E0E7FF'} strokeWidth={0.9} />
            ))}
          </g>
        )}
        {state.ghost && <path d={curveD(cfg, 0, cfg.tMax)} fill="none" stroke="#94A3B8" strokeWidth={1.8} strokeDasharray="5 4" />}
        <path d={curveD(cfg, phi, Math.max(tEnd, 1e-4))} fill="none" stroke={curveColor} strokeWidth={2.4} strokeLinejoin="round" />
      </g>
    );
    return (
      <g>
        <Room />
        <rect x={G.x0 - 46} y={G.y0 - G.amp - 26} width={G.len + 62} height={2 * G.amp + 50} rx={12} fill="#FFFFFF" opacity={0.75 * axesOp} />
        <g opacity={axesOp}>
          <Axes cfg={cfg} hideTickNear={state.showPhi ? x0y : undefined} />
        </g>
        {state.showXm && (
          <g className="sp2-fade">
            {[-1, 1].map((s) => (
              <line key={s} x1={G.x0} y1={G.y0 - s * G.amp} x2={G.x0 + G.len} y2={G.y0 - s * G.amp} stroke={ORANGE} strokeWidth={1} strokeDasharray="4 4" opacity={0.7} />
            ))}
          </g>
        )}
        {state.turn ? <g transform={`translate(${cx} ${G.y0}) rotate(${90 * (1 - turnP)}) scale(${0.62 + 0.38 * turnP}) translate(${-cx} ${-G.y0})`}>{curve}</g> : curve}
        {state.showXm && (
          <g className="sp2-fade">
            <Arrow x={gx(cfg, tp)} y={G.y0 - G.amp / 2} dx={0} dy={-G.amp / 2} color={ORANGE} w={1.6} />
            <Arrow x={gx(cfg, tp)} y={G.y0 - G.amp / 2} dx={0} dy={G.amp / 2} color={ORANGE} w={1.6} />
            <Label x={gx(cfg, tp) + 8} y={G.y0 - G.amp / 2 + 4} text={cfg.xmLabel} color={ORANGE} fs={9.5} anchor="start" />
          </g>
        )}
        {state.showT && (
          <g className="sp2-fade">
            {[tp, tp + T0].map((u) => (
              <line key={u} x1={gx(cfg, u)} y1={G.y0 - G.amp - 12} x2={gx(cfg, u)} y2={G.y0 - G.amp} stroke={BLUE} strokeWidth={1} strokeDasharray="2 2" />
            ))}
            <Arrow x={(gx(cfg, tp) + gx(cfg, tp + T0)) / 2} y={G.y0 - G.amp - 9} dx={-(gx(cfg, tp + T0) - gx(cfg, tp)) / 2} dy={0} color={BLUE} w={1.6} />
            <Arrow x={(gx(cfg, tp) + gx(cfg, tp + T0)) / 2} y={G.y0 - G.amp - 9} dx={(gx(cfg, tp + T0) - gx(cfg, tp)) / 2} dy={0} color={BLUE} w={1.6} />
            <Label x={(gx(cfg, tp) + gx(cfg, tp + T0)) / 2} y={G.y0 - G.amp + 12} text={cfg.tLabel} color={BLUE} fs={9.5} />
          </g>
        )}
        {state.showPhi && (
          <g className="sp2-fade">
            <line x1={G.x0} y1={x0y} x2={G.x0 + 10} y2={x0y} stroke={PURPLE} strokeWidth={1.2} />
            <circle cx={G.x0} cy={x0y} r={4} fill={PURPLE} stroke="#FFFFFF" strokeWidth={1.2} />
            <Label x={G.x0 - 8} y={x0y + 4} text="x₀" color={PURPLE} fs={9.5} anchor="end" />
          </g>
        )}
        {state.ghost && (
          <g className="sp2-fade">
            <Tag x={118} y={G.y0 - G.amp - 8} text="φ = 0" color="#64748B" fs={9.2} />
            <Tag x={186} y={G.y0 - G.amp - 8} text="φ = π/4" color={PURPLE} fs={9.2} />
          </g>
        )}
        {!state.turn && drawP < 1 && (
          <g>
            <line x1={G.x0} y1={tipY} x2={gx(cfg, tEnd)} y2={tipY} stroke={PEN_INK} strokeWidth={1} strokeDasharray="3 3" opacity={0.6} />
            <rect x={G.x0 - 6} y={tipY - 5} width={12} height={10} rx={2.5} fill="url(#os-solid)" stroke="#1E40AF" strokeWidth={1} />
            <circle cx={gx(cfg, tEnd)} cy={tipY} r={3.4} fill={RED} />
          </g>
        )}
      </g>
    );
  };

  const card1H = state.card ? (hasFrac(state.card) ? 50 : 38) : 0;
  /* graphique : la courbe prend la hauteur, la 2e carte passe dessous */
  const card2Y = mode === 'graph' ? G.y0 + G.amp + 14 : 4 + card1H + 4;

  return (
    <StageShell
      label="Pendule élastique horizontal et sa courbe x(t)"
      fill={fill}
      still={still}
      bg="#F1F5F9"
      controls={controls}
      controlsHost={controlsHost}
      overlay={state.overlay === 'recap' ? <RecapOscillator /> : undefined}
    >
      {(mode === 'bench' || mode === 'lab') && benchView()}
      {mode === 'compare' && compareView()}
      {mode === 'graph' && graphView()}
      {state.card && <TopCard parts={cardParts(state.card)} />}
      {state.card2 && <TopCard parts={cardParts(state.card2)} y={card2Y} />}
    </StageShell>
  );
};
