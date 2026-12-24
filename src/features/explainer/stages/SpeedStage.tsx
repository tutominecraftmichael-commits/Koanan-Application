/**
 * La vitesse moyenne (2nde C, leçon 1 « Le mouvement », mini-leçon 5). Quatre décors :
 *  - « duel » : Awa fait 100 m en 20 s, Koffi 60 m en 10 s, sur deux couloirs : qui va le plus vite ? On marque
 *    ce que chacun fait CHAQUE SECONDE (5 m, 6 m) → Vm = d / Δt, en m/s ;
 *  - « taxi » : un taxi roule, s'arrête au feu rouge, repart ; une voiture fantôme à vitesse constante
 *    (13,3 m/s) arrive en même temps : c'est ça, la vitesse MOYENNE ;
 *  - « triangle » : l'astuce du triangle (d en haut, Vm et Δt en bas) pour retourner la formule ;
 *  - « lab » : l'élève règle la distance et la durée, la coureuse court, la vitesse se calcule.
 */
import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { StageProps } from '../types';
import { Runner } from './TrackStage';

export interface SpeedState {
  mode: 'duel' | 'taxi' | 'triangle' | 'lab';
  /* duel / taxi */
  run?: 'ready' | 'play' | 'done';
  /** Duel : ce que chacun fait chaque seconde. */
  perSecond?: boolean;
  /** Duel : « 100 m en 20 s » à l'arrivée. */
  results?: boolean;
  /** Taxi : la voiture fantôme à vitesse constante. */
  ghost?: boolean;
  /* triangle */
  hide?: 'd' | 'vm' | 'dt';
  card?: 'question' | 'vm' | 'awa' | 'koffi' | 'taxi' | 'taxi-faux';
  focus?: 'awa' | 'koffi';
  overlay?: 'recap';
}

/* ------------------------------------------------------------------ Constantes */

const BLUE = '#2563EB';
const GREEN = '#16A34A';
const ORANGE = '#EA580C';
const PURPLE = '#7C3AED';
const RED = '#DC2626';
const INK = '#0F172A';
const STILL_E = 30;

const START_X = 50;
const PX_M = 3; // duel : 1 m = 3 unités
const AWA = { d: 100, t: 20, feet: 140 };
const KOFFI = { d: 60, t: 10, feet: 205 };
const DUEL_RATE = 3;

const TAXI_START = 40;
const TAXI_PX = 0.75; // 400 m = 300 unités
const TAXI_RATE = 4;
const LIGHT_M = 200;
const taxiM = (T: number) => (T < 10 ? 20 * T : T < 20 ? 200 : Math.min(400, 200 + 20 * (T - 20)));
const ghostM = (T: number) => Math.min(400, (400 / 30) * T);

const LAB_PX = 1.5;
const LAB_FEET = 205;
const LAB_RATE = 4;

const fmt = (v: number, d = 1) => {
  const r = Math.round(v * 10 ** d) / 10 ** d;
  return (Number.isInteger(r) ? String(r) : r.toFixed(d)).replace('.', ',');
};

/* ------------------------------------------------------------------ Mesure du texte */

let measureCtx: CanvasRenderingContext2D | null | undefined;
let measureFont = '';
const textW = (t: string, fs: number) => {
  if (measureCtx === undefined) {
    try {
      measureCtx = document.createElement('canvas').getContext('2d');
      measureFont = getComputedStyle(document.documentElement).fontFamily || 'sans-serif';
    } catch {
      measureCtx = null;
    }
  }
  if (!measureCtx) return t.length * fs * 0.58;
  measureCtx.font = `900 ${fs}px ${measureFont}`;
  return measureCtx.measureText(t).width;
};

/* ------------------------------------------------------------------ Formules (fractions) */

type Part = { t: string; c?: string } | { vm: true; c?: string } | { frac: [string, string]; c?: string; cn?: string; cd?: string };

const partW = (p: Part, fs: number) => {
  if ('vm' in p) return textW('V', fs) + textW('m', fs * 0.62) + 1;
  if ('frac' in p) return Math.max(textW(p.frac[0], fs * 0.85), textW(p.frac[1], fs * 0.85)) + 8;
  return textW(p.t, fs);
};

/** « Vm » dans une fraction : le m en indice. */
const fracText = (s: string, fs: number) =>
  s === 'Vm' ? (
    <>
      V<tspan fontSize={fs * 0.62} dy={fs * 0.22}>m</tspan>
    </>
  ) : (
    s
  );

const Formula: React.FC<{ parts: Part[]; x: number; y: number; fs?: number }> = ({ parts, x, y, fs = 16 }) => {
  const widths = parts.map((p) => partW(p, fs));
  const total = widths.reduce((s, w) => s + w, 0);
  const starts = widths.map((_, k) => x - total / 2 + widths.slice(0, k).reduce((s, w) => s + w, 0));
  return (
    <g>
      {parts.map((p, k) => {
        const x0 = starts[k];
        const w = widths[k];
        if ('vm' in p)
          return (
            <text key={k} x={x0} y={y} fontSize={fs} fontWeight={900} fill={p.c ?? INK}>
              V<tspan fontSize={fs * 0.62} dy={fs * 0.22}>m</tspan>
            </text>
          );
        if ('frac' in p)
          return (
            <g key={k}>
              <text x={x0 + w / 2} y={y - fs * 0.62} fontSize={fs * 0.85} fontWeight={900} fill={p.cn ?? p.c ?? INK} textAnchor="middle" style={{ whiteSpace: 'pre' }}>
                {fracText(p.frac[0], fs * 0.85)}
              </text>
              <line x1={x0 + 2} y1={y - fs * 0.32} x2={x0 + w - 2} y2={y - fs * 0.32} stroke={INK} strokeWidth={1.6} />
              <text x={x0 + w / 2} y={y + fs * 0.5} fontSize={fs * 0.85} fontWeight={900} fill={p.cd ?? p.c ?? INK} textAnchor="middle" style={{ whiteSpace: 'pre' }}>
                {fracText(p.frac[1], fs * 0.85)}
              </text>
            </g>
          );
        return (
          <text key={k} x={x0} y={y} fontSize={fs} fontWeight={900} fill={p.c ?? INK} style={{ whiteSpace: 'pre' }}>
            {p.t}
          </text>
        );
      })}
    </g>
  );
};

const VM: Part = { vm: true, c: GREEN };
const EQ: Part = { t: ' = ' };

const cardParts = (card: NonNullable<SpeedState['card']>): Part[] | string => {
  switch (card) {
    case 'question':
      return 'Qui va le plus vite ?';
    case 'vm':
      return [VM, EQ, { frac: ['d', 'Δt'], cn: BLUE, cd: ORANGE }];
    case 'awa':
      return [VM, EQ, { frac: ['100 m', '20 s'], cn: BLUE, cd: ORANGE }, EQ, { t: '5 m/s', c: GREEN }];
    case 'koffi':
      return [VM, EQ, { frac: ['60 m', '10 s'], cn: BLUE, cd: ORANGE }, EQ, { t: '6 m/s', c: GREEN }];
    case 'taxi':
      return [VM, EQ, { frac: ['400 m', '30 s'], cn: BLUE, cd: ORANGE }, { t: ' ≈ ' }, { t: '13,3 m/s', c: GREEN }];
    case 'taxi-faux':
      return [{ t: 'arrêt compris : ' }, { frac: ['400 m', '30 s'], cn: BLUE, cd: ORANGE }, { t: ' et pas ' }, { frac: ['400 m', '20 s'], c: '#94A3B8' }];
  }
};

const Card: React.FC<{ card: NonNullable<SpeedState['card']>; y?: number }> = ({ card, y = 8 }) => {
  const parts = cardParts(card);
  const isText = typeof parts === 'string';
  const fs = 16;
  const w = (isText ? textW(parts, 15) : parts.reduce((s, p) => s + partW(p, fs), 0)) + 34;
  const h = isText ? 34 : 50;
  return (
    <g className="sp2-pop">
      <rect x={200 - w / 2} y={y} width={w} height={h} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      {isText ? (
        <text x={200} y={y + 22} fontSize={15} fontWeight={900} fill={INK} textAnchor="middle">
          {parts}
        </text>
      ) : (
        <Formula parts={parts} x={200} y={y + 30} fs={fs} />
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Dessins */

const Tag: React.FC<{ x: number; y: number; text: string; color: string; fs?: number }> = ({ x, y, text, color, fs = 10.5 }) => {
  const w = textW(text, fs) + 14;
  return (
    <g className="sp2-pop">
      <rect x={x - w / 2} y={y - fs - 2} width={w} height={fs + 7} rx={(fs + 7) / 2} fill={color} />
      <text x={x} y={y + 0.5} fontSize={fs} fontWeight={900} fill="#FFFFFF" textAnchor="middle" style={{ whiteSpace: 'pre' }}>
        {text}
      </text>
    </g>
  );
};

const Sky: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#38BDF8" />
        <stop offset="1" stopColor="#BAE6FD" />
      </linearGradient>
    </defs>
    <rect x={-3000} y={-3000} width={6400} height={3200} fill={`url(#${id})`} />
  </g>
);

/** Un couloir de piste vu de côté (bande rouge), pieds des coureurs en feetY. */
const Lane: React.FC<{ feet: number; finishX: number; name: string; color: string }> = ({ feet, finishX, name, color }) => (
  <g>
    <rect x={-3000} y={feet - 46} width={6400} height={52} fill="#C2410C" />
    <rect x={-3000} y={feet + 4} width={6400} height={2.5} fill="#FFFFFF" opacity={0.85} />
    <rect x={START_X - 1.5} y={feet - 46} width={3} height={52} fill="#FFFFFF" />
    {Array.from({ length: 14 }, (_, k) => (
      <rect key={k} x={finishX - 3 + (k % 2) * 3} y={feet - 46 + Math.floor(k / 2) * 7.4} width={3} height={7.4} fill={k % 4 < 2 ? '#FFFFFF' : INK} />
    ))}
    <Tag x={24} y={feet - 30} text={name} color={color} fs={9.5} />
  </g>
);

/** Taxi vu de côté ; x = son pare-chocs avant (à droite). ghost = voiture fantôme, transparente. */
const Car: React.FC<{ x: number; bottom: number; ghost?: boolean }> = ({ x, bottom, ghost }) => {
  const y = bottom - 30;
  const body = ghost ? 'rgba(196,181,253,0.45)' : '#FACC15';
  const stroke = ghost ? '#EDE9FE' : '#A16207';
  return (
    <g transform={`translate(${x - 53} ${y})`}>
      {!ghost && <ellipse cx={26} cy={31} rx={28} ry={3} fill="#000" opacity={0.18} />}
      <path d="M2 14 L12 3 Q14 1 17 1 H34 Q37 1 39 3 L46 12 Q52 13 53 18 V24 Q53 26 51 26 H3 Q1 26 1 24 V17 Q1 14 2 14 Z" fill={body} stroke={stroke} strokeWidth={1.4} strokeDasharray={ghost ? '4 3' : undefined} />
      {!ghost && (
        <>
          <path d="M14 5 H25 V13 H8 Z" fill="#BAE6FD" />
          <path d="M28 5 H35 Q37 5 38 7 L42 13 H28 Z" fill="#BAE6FD" />
          <rect x={17} y={-4} width={14} height={5} rx={1.5} fill={INK} />
          <text x={24} y={0} fontSize={4} fontWeight={900} fill="#FACC15" textAnchor="middle">
            TAXI
          </text>
          <rect x={1} y={16} width={52} height={3} fill={INK} opacity={0.75} />
        </>
      )}
      <circle cx={13} cy={26} r={5.5} fill={ghost ? 'rgba(196,181,253,0.45)' : INK} stroke={ghost ? '#EDE9FE' : undefined} strokeDasharray={ghost ? '3 2' : undefined} />
      <circle cx={41} cy={26} r={5.5} fill={ghost ? 'rgba(196,181,253,0.45)' : INK} stroke={ghost ? '#EDE9FE' : undefined} strokeDasharray={ghost ? '3 2' : undefined} />
      {!ghost && (
        <>
          <circle cx={13} cy={26} r={2.2} fill="#94A3B8" />
          <circle cx={41} cy={26} r={2.2} fill="#94A3B8" />
        </>
      )}
    </g>
  );
};

const TrafficLight: React.FC<{ x: number; red: boolean }> = ({ x, red }) => (
  <g>
    <rect x={x - 1.5} y={108} width={3} height={48} fill="#475569" />
    <rect x={x - 7} y={82} width={14} height={30} rx={3} fill={INK} />
    <circle cx={x} cy={90} r={4.2} fill={red ? '#EF4444' : '#450A0A'} />
    <circle cx={x} cy={103} r={4.2} fill={red ? '#052E16' : '#22C55E'} />
    {red && <circle cx={x} cy={90} r={8} fill="#EF4444" opacity={0.25} />}
  </g>
);

const RecapCard: React.FC = () => (
  <g className="sp2-fade">
    <rect x={14} y={8} width={372} height={284} rx={18} fill="#FFFFFF" />
    <text x={200} y={34} fontSize={15} fontWeight={900} fill={INK} textAnchor="middle">
      À retenir
    </text>
    <rect x={28} y={46} width={344} height={74} rx={12} fill="#F0FDF4" stroke={GREEN} strokeWidth={1.4} />
    <Formula parts={[VM, EQ, { frac: ['d', 'Δt'], cn: BLUE, cd: ORANGE }]} x={140} y={88} fs={20} />
    <text x={222} y={74} fontSize={10.5} fontWeight={800} fill="#475569">
      d en mètres (m)
    </text>
    <text x={222} y={90} fontSize={10.5} fontWeight={800} fill="#475569">
      Δt en secondes (s)
    </text>
    <text x={222} y={106} fontSize={10.5} fontWeight={900} fill={GREEN}>
      V<tspan fontSize={7} dy={2}>m</tspan>
      <tspan dy={-2}> en mètres par seconde</tspan>
    </text>
    {[
      { a: 'La distance', f: [{ t: 'd', c: BLUE }, EQ, VM, { t: ' × ' }, { t: 'Δt', c: ORANGE }] as Part[] },
      { a: 'La durée', f: [{ t: 'Δt', c: ORANGE }, EQ, { frac: ['d', 'Vm'], cn: BLUE, cd: GREEN }] as Part[] },
    ].map((r, i) => (
      <g key={r.a}>
        <rect x={28 + i * 176} y={132} width={168} height={62} rx={12} fill="#F8FAFC" />
        <text x={112 + i * 176} y={150} fontSize={10.5} fontWeight={800} fill="#64748B" textAnchor="middle">
          {r.a}
        </text>
        <Formula parts={r.f} x={112 + i * 176} y={178} fs={16} />
      </g>
    ))}
    <rect x={28} y={206} width={344} height={74} rx={12} fill="#F5F3FF" />
    <text x={200} y={232} fontSize={12} fontWeight={900} fill={PURPLE} textAnchor="middle">
      Moyenne : arrêts et ralentissements compris
    </text>
    <text x={200} y={254} fontSize={11} fontWeight={700} fill="#475569" textAnchor="middle">
      comme si le mobile allait toujours à la même vitesse
    </text>
  </g>
);

/* ------------------------------------------------------------------ Scène */

export const SpeedStage: React.FC<StageProps<SpeedState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const [now, setNow] = useState(0);
  const [sceneStart, setSceneStart] = useState<{ scene: number; t: number }>({ scene: sceneIndex, t: 0 });
  const [lab, setLab] = useState<{ scene: number; d: number; dt: number; tried: string[] }>({ scene: -1, d: 120, dt: 20, tried: [] });
  const doneSent = useRef(false);

  useEffect(() => {
    if (still) return;
    const t0 = performance.now();
    const id = window.setInterval(() => setNow((performance.now() - t0) / 1000), 33);
    return () => window.clearInterval(id);
  }, [still]);
  useEffect(() => {
    doneSent.current = false;
  }, [sceneIndex]);
  if (sceneStart.scene !== sceneIndex) setSceneStart({ scene: sceneIndex, t: now });
  const e = still ? STILL_E : sceneStart.scene === sceneIndex ? now - sceneStart.t : 0;

  const labOn = lab.scene === sceneIndex;
  const labD = labOn ? lab.d : 120;
  const labDt = labOn ? lab.dt : 20;
  const setLabValue = (k: 'd' | 'dt', v: number) => {
    const d = k === 'd' ? v : labD;
    const dt = k === 'dt' ? v : labDt;
    const tried = new Set(labOn ? lab.tried : []);
    tried.add(`${d}/${dt}`);
    tried.delete('120/20');
    setLab({ scene: sceneIndex, d, dt, tried: [...tried] });
    if (tried.size >= 3 && !doneSent.current) {
      doneSent.current = true;
      onInteractiveDone();
    }
  };
  const labTried = labOn ? lab.tried.length : 0;

  /* -------- duel -------- */
  const T = state.run === 'play' ? e * DUEL_RATE : state.run === 'done' ? 40 : 0;
  const awaT = Math.min(T, AWA.t);
  const koffiT = Math.min(T, KOFFI.t);
  // après l'arrivée, chacun ralentit et dépasse un peu la ligne (pour ne pas cacher « 100 m » / « 60 m »)
  const past = (r: { d: number; t: number }) => Math.min(30, Math.max(0, T - r.t) * PX_M * (r.d / r.t) * 0.5);
  const awaX = START_X + PX_M * (AWA.d / AWA.t) * awaT + past(AWA);
  const koffiX = START_X + PX_M * (KOFFI.d / KOFFI.t) * koffiT + past(KOFFI);
  const awaRun = state.run === 'play' && past(AWA) < 30;
  const koffiRun = state.run === 'play' && past(KOFFI) < 30;

  /* -------- taxi -------- */
  const TT = state.run === 'play' ? Math.min(e * TAXI_RATE, 30) : state.run === 'done' ? 30 : 0;
  const taxiX = TAXI_START + TAXI_PX * taxiM(TT);
  const ghostX = TAXI_START + TAXI_PX * ghostM(TT);
  const stopped = TT >= 10 && TT < 20;

  /* -------- lab -------- */
  const labCycle = labDt + 2;
  const labT = interactive || state.mode === 'lab' ? ((still ? 10 : e) * LAB_RATE) % labCycle : 0;
  const labX = START_X + LAB_PX * labD * Math.min(1, labT / labDt) + Math.max(0, labT - labDt) * 9;
  const labV = labD / labDt;
  const labParts: Part[] = [VM, EQ, { frac: [`${labD} m`, `${labDt} s`], cn: BLUE, cd: ORANGE }, { t: Number.isInteger(labV) ? ' = ' : ' ≈ ' }, { t: `${fmt(labV)} m/s`, c: GREEN }];
  const labCardW = labParts.reduce((s, p) => s + partW(p, 16), 0) + 34;

  const controls = interactive && state.mode === 'lab' && (
    <div
      className={
        fill
          ? 'rounded-2xl border border-white/15 bg-slate-950/60 p-3.5 text-white shadow-lg backdrop-blur-md'
          : 'mt-3 rounded-2xl border border-blue-200 bg-blue-50/70 p-3.5 dark:border-blue-500/30 dark:bg-blue-500/10'
      }
    >
      <p className={`mb-1 text-sm font-bold ${fill ? 'text-white' : 'text-slate-800 dark:text-slate-100'}`}>Règle la course</p>
      {(
        [
          ['d', 'd', labD, 20, 200, 10, 'm', fill ? 'text-blue-300' : 'text-blue-600 dark:text-blue-300', 'accent-blue-600'],
          ['dt', 'Δt', labDt, 5, 40, 1, 's', fill ? 'text-orange-300' : 'text-orange-600 dark:text-orange-300', 'accent-orange-600'],
        ] as const
      ).map(([k, name, val, min, max, step, unit, txt, accent]) => (
        <label key={k} className="mt-1.5 flex items-center gap-3">
          <span className={`w-20 text-sm font-black ${txt}`}>
            {name} = {val} {unit}
          </span>
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={val}
            onChange={(ev) => setLabValue(k, Number(ev.target.value))}
            className={`h-2 flex-1 cursor-pointer ${accent}`}
            aria-label={k === 'd' ? 'Distance parcourue' : 'Durée du trajet'}
          />
        </label>
      ))}
      <p className={`mt-2 text-xs font-bold ${fill ? 'text-white/70' : 'text-slate-500 dark:text-slate-400'}`}>
        {labTried >= 3 ? 'Bien ! Plus de mètres ou moins de secondes : plus vite.' : `Essaie 3 réglages (${labTried}/3), et regarde la vitesse.`}
      </p>
    </div>
  );

  return (
    <div className={fill ? 'absolute inset-0' : undefined}>
      <div className={fill ? 'absolute inset-0' : 'relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-sky-300'}>
        <svg viewBox="0 0 400 300" className={`absolute inset-0 h-full w-full select-none ${fill ? 'overflow-visible' : ''}`} role="img" aria-label="La vitesse moyenne">
          {state.mode === 'duel' && (
            <g>
              <Sky id="sp2-sky1" />
              <rect x={-3000} y={84} width={6400} height={16} fill="#94A3B8" />
              <Lane feet={AWA.feet} finishX={START_X + PX_M * AWA.d} name="Awa" color={ORANGE} />
              <rect x={-3000} y={146} width={6400} height={13} fill="#65A30D" />
              <Lane feet={KOFFI.feet} finishX={START_X + PX_M * KOFFI.d} name="Koffi" color={BLUE} />
              <rect x={-3000} y={211} width={6400} height={3000} fill="#0B2A1A" />
              <text x={START_X + PX_M * AWA.d} y={AWA.feet - 50} fontSize={8.5} fontWeight={900} fill={INK} textAnchor="middle">
                100 m
              </text>
              <text x={START_X + PX_M * KOFFI.d} y={KOFFI.feet - 50} fontSize={8.5} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
                60 m
              </text>

              {/* chaque seconde */}
              {state.perSecond && (
                <g>
                  {Array.from({ length: Math.floor(awaT + 1e-6) }, (_, k) => (
                    <line key={`a${k}`} x1={START_X + PX_M * 5 * (k + 1)} y1={AWA.feet - 4} x2={START_X + PX_M * 5 * (k + 1)} y2={AWA.feet + 4} stroke="#FFFFFF" strokeWidth={2} />
                  ))}
                  {Array.from({ length: Math.floor(koffiT + 1e-6) }, (_, k) => (
                    <line key={`k${k}`} x1={START_X + PX_M * 6 * (k + 1)} y1={KOFFI.feet - 4} x2={START_X + PX_M * 6 * (k + 1)} y2={KOFFI.feet + 4} stroke="#FFFFFF" strokeWidth={2} />
                  ))}
                  {awaT >= 1 && (
                    <g>
                      <path d={`M${START_X} ${AWA.feet + 12} v4 H${START_X + 15} v-4`} fill="none" stroke="#FDE047" strokeWidth={1.6} />
                      <Tag x={START_X + 30} y={AWA.feet + 30} text="1 s : 5 m" color={ORANGE} fs={9} />
                    </g>
                  )}
                  {koffiT >= 1 && (
                    <g>
                      <path d={`M${START_X} ${KOFFI.feet + 12} v4 H${START_X + 18} v-4`} fill="none" stroke="#FDE047" strokeWidth={1.6} />
                      <Tag x={START_X + 32} y={KOFFI.feet + 30} text="1 s : 6 m" color={BLUE} fs={9} />
                    </g>
                  )}
                </g>
              )}

              <Runner x={awaX} phase={awaT * 7} running={awaRun} feetY={AWA.feet} shirt={ORANGE} />
              <Runner x={koffiX} phase={koffiT * 7.5} running={koffiRun} feetY={KOFFI.feet} shirt={BLUE} bun={false} />
              {state.focus === 'awa' && <circle cx={awaX} cy={AWA.feet - 28} r={25} fill="none" stroke="#F59E0B" strokeWidth={3} className="sp2-pulse" />}
              {state.focus === 'koffi' && <circle cx={koffiX} cy={KOFFI.feet - 28} r={25} fill="none" stroke="#F59E0B" strokeWidth={3} className="sp2-pulse" />}

              {state.results && awaT >= AWA.t && <Tag x={START_X + PX_M * AWA.d - 50} y={AWA.feet - 63} text="100 m en 20 s" color={ORANGE} />}
              {state.results && koffiT >= KOFFI.t && <Tag x={START_X + PX_M * KOFFI.d + 108} y={KOFFI.feet - 22} text="60 m en 10 s" color={BLUE} />}

              {state.run !== 'ready' && !state.card && <Tag x={200} y={70} text={`t = ${fmt(Math.min(T, AWA.t))} s`} color={INK} fs={11} />}
            </g>
          )}

          {state.mode === 'taxi' && (
            <g>
              <Sky id="sp2-sky2" />
              {/* immeubles */}
              {Array.from({ length: 9 }, (_, k) => {
                const h = 40 + ((k * 37) % 5) * 12;
                const bx = -20 + k * 52;
                return (
                  <g key={k}>
                    <rect x={bx} y={150 - h} width={44} height={h} rx={3} fill={['#F59E0B', '#60A5FA', '#F87171', '#818CF8', '#34D399'][k % 5]} />
                    {Array.from({ length: Math.floor((h - 12) / 14) * 3 }, (_, w) => (
                      <rect key={w} x={bx + 6 + (w % 3) * 12} y={150 - h + 7 + Math.floor(w / 3) * 14} width={8} height={8} rx={1.5} fill="#FFFFFF" opacity={0.75} />
                    ))}
                  </g>
                );
              })}
              <rect x={-3000} y={150} width={6400} height={8} fill="#D6D3D1" />
              <rect x={-3000} y={158} width={6400} height={72} fill="#475569" />
              <rect x={-3000} y={192} width={6400} height={2.5} fill="#F8FAFC" opacity={0.7} />
              <rect x={-3000} y={230} width={6400} height={3000} fill="#0B2A1A" />
              <TrafficLight x={TAXI_START + TAXI_PX * LIGHT_M} red={stopped} />
              <line x1={TAXI_START + TAXI_PX * LIGHT_M} y1={158} x2={TAXI_START + TAXI_PX * LIGHT_M} y2={192} stroke="#F8FAFC" strokeWidth={2.5} />
              {/* départ / arrivée */}
              <text x={TAXI_START} y={244} fontSize={8.5} fontWeight={900} fill="#CBD5E1" textAnchor="middle">
                0 m
              </text>
              <text x={TAXI_START + TAXI_PX * 400} y={244} fontSize={8.5} fontWeight={900} fill="#CBD5E1" textAnchor="middle">
                400 m
              </text>
              <rect x={TAXI_START + TAXI_PX * 400 - 1.5} y={158} width={3} height={72} fill="#FFFFFF" opacity={0.8} />
              <Car x={taxiX} bottom={188} />
              {state.ghost && <Car x={ghostX} bottom={225} ghost />}
              {state.run !== 'ready' && <Tag x={taxiX - 26} y={150} text={TT >= 30 ? 'arrivé' : stopped ? '0 m/s : feu rouge' : '20 m/s'} color={stopped ? RED : INK} fs={9.5} />}
              {state.ghost && state.run !== 'ready' && <Tag x={Math.min(ghostX - 26, 330)} y={262} text="toujours 13,3 m/s" color={PURPLE} fs={9.5} />}
              {state.run !== 'ready' && !state.card && <Tag x={200} y={40} text={`t = ${fmt(TT)} s`} color={INK} fs={11} />}
              {TT >= 30 && <Tag x={TAXI_START + TAXI_PX * 400 - 24} y={262 + (state.ghost ? 20 : 0)} text="400 m en 30 s" color={BLUE} fs={9.5} />}
            </g>
          )}

          {state.mode === 'triangle' && (
            <g>
              <rect x={-3000} y={-3000} width={6400} height={6400} fill="#FEF9C3" />
              {Array.from({ length: 30 }, (_, k) => (
                <line key={k} x1={-3000} y1={-100 + k * 14} x2={3400} y2={-100 + k * 14} stroke="#BFDBFE" strokeWidth={0.8} />
              ))}
              <rect x={-3000} y={262} width={6400} height={3000} fill="#0B2A1A" />
              <path d="M200 26 L76 222 L324 222 Z" fill="#FFFFFF" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
              <line x1={129} y1={140} x2={271} y2={140} stroke={INK} strokeWidth={3} />
              <line x1={200} y1={140} x2={200} y2={222} stroke={INK} strokeWidth={3} />
              <text x={200} y={118} fontSize={34} fontWeight={900} fill={BLUE} textAnchor="middle">
                d
              </text>
              <text x={152} y={196} fontSize={30} fontWeight={900} fill={GREEN} textAnchor="middle">
                V<tspan fontSize={18} dy={6}>m</tspan>
              </text>
              <text x={250} y={196} fontSize={30} fontWeight={900} fill={ORANGE} textAnchor="middle">
                Δt
              </text>
              {state.hide !== 'vm' && state.hide !== 'dt' && (
                <g>
                  <circle cx={200} cy={181} r={10} fill="#FFFFFF" stroke={INK} strokeWidth={2} />
                  <text x={200} y={186.5} fontSize={15} fontWeight={900} fill={INK} textAnchor="middle">
                    ×
                  </text>
                </g>
              )}
              {state.hide && (
                <g className="sp2-pop">
                  {state.hide === 'd' && <path d="M200 30 L131 138 L269 138 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth={1.5} />}
                  {state.hide === 'vm' && <path d="M128 143 L197 143 L197 219 L81 219 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth={1.5} />}
                  {state.hide === 'dt' && <path d="M203 143 L272 143 L319 219 L203 219 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth={1.5} />}
                  <text x={state.hide === 'd' ? 200 : state.hide === 'vm' ? 152 : 250} y={state.hide === 'd' ? 116 : 194} fontSize={30} fontWeight={900} fill="#64748B" textAnchor="middle">
                    ?
                  </text>
                  <rect x={110} y={232} width={180} height={44} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
                  <Formula
                    parts={
                      state.hide === 'd'
                        ? [{ t: 'd', c: BLUE }, EQ, VM, { t: ' × ' }, { t: 'Δt', c: ORANGE }]
                        : state.hide === 'dt'
                          ? [{ t: 'Δt', c: ORANGE }, EQ, { frac: ['d', 'Vm'], cn: BLUE, cd: GREEN }]
                          : [VM, EQ, { frac: ['d', 'Δt'], cn: BLUE, cd: ORANGE }]
                    }
                    x={200}
                    y={state.hide === 'd' ? 260 : 258}
                    fs={17}
                  />
                </g>
              )}
            </g>
          )}

          {state.mode === 'lab' && (
            <g>
              <Sky id="sp2-sky3" />
              <rect x={-3000} y={120} width={6400} height={40} fill="#94A3B8" />
              <Lane feet={LAB_FEET} finishX={START_X + LAB_PX * labD} name="Awa" color={ORANGE} />
              <rect x={-3000} y={211} width={6400} height={3000} fill="#0B2A1A" />
              <text x={START_X + LAB_PX * labD} y={LAB_FEET - 50} fontSize={9} fontWeight={900} fill={INK} textAnchor="middle">
                {labD} m
              </text>
              <Runner x={labX} phase={labT * 7} running feetY={LAB_FEET} shirt={ORANGE} />
              <rect x={200 - labCardW / 2} y={8} width={labCardW} height={52} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
              <Formula parts={labParts} x={200} y={40} fs={16} />
              <Tag x={200} y={88} text={`t = ${fmt(Math.min(labT, labDt))} s`} color={INK} fs={10.5} />
            </g>
          )}

          {state.card && <Card card={state.card} />}

          {state.overlay && <rect x={-3000} y={-3000} width={6400} height={6400} fill="#020617" opacity={0.55} className="sp2-fade" />}
          {state.overlay === 'recap' && <RecapCard />}
        </svg>
      </div>

      {fill ? controlsHost && controls && createPortal(controls, controlsHost) : controls}

      {!still && (
        <style>{`
          .sp2-pulse{animation:sp2-pulse 1.3s ease-in-out infinite}
          @keyframes sp2-pulse{0%,100%{opacity:.35}50%{opacity:1}}
          .sp2-fade{animation:sp2-fade .6s ease-out both}
          @keyframes sp2-fade{from{opacity:0}to{opacity:1}}
          .sp2-pop{animation:sp2-pop .45s cubic-bezier(.3,1.5,.5,1) both;transform-box:fill-box;transform-origin:center}
          @keyframes sp2-pop{from{opacity:0;transform:scale(.7)}to{opacity:1;transform:scale(1)}}
        `}</style>
      )}
    </div>
  );
};
