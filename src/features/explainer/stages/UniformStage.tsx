/**
 * Le mouvement rectiligne uniforme (2nde C, leçon 1 « Le mouvement », mini-leçon 10). Cinq décors :
 *  - « road » : le taxi de Yao sur l'autoroute toute droite, régulateur à 20 m/s ; une marque chaque seconde, toujours
 *    20 m d'écart ; puis le même vecteur-vitesse à chaque marque ;
 *  - « compare » : trois chronophotographies (A droite + écarts égaux, B droite + écarts qui grandissent, C courbe +
 *    écarts égaux) et le verdict rectiligne / uniforme ;
 *  - « axis » : un axe (Ox) le long de la route, v = 4 m/s, x₀ = 2 m ; le taxi avance, le tableau t / x se remplit ;
 *  - « graph » : x en fonction de t, des points alignés, une droite de pente v qui part de x₀ ;
 *  - « lab » : l'élève règle v et x₀ et voit la droite.
 */
import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { StageProps } from '../types';
import { Car, Formula, Sky, Tag, type Part } from './SpeedStage';
import { fmt, textW } from './measure';

export interface UniformState {
  mode: 'road' | 'compare' | 'axis' | 'graph' | 'lab';
  /** road : les marques laissées chaque seconde (et les écarts de 20 m). */
  marks?: boolean;
  /** road : le vecteur-vitesse à chaque marque (taxi arrêté au bout). */
  vectors?: boolean;
  /** compare : le verdict rectiligne / uniforme sous chaque photo. */
  verdict?: boolean;
  /** axis : où en est l'histoire. */
  step?: 'start' | 'run' | 'end' | 'distance';
  /** graph : jusqu'où va le graphique. */
  plot?: 'points' | 'line' | 'slope';
  card?: 'question' | 'mru' | 'constant' | 'law' | 'x5' | 'distance' | 'slope';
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

const T: (t: string, c?: string) => Part = (t, c) => ({ t, c });

const cardParts = (card: NonNullable<UniformState['card']>): Part[] | string => {
  switch (card) {
    case 'question':
      return 'Toujours tout droit, toujours à 20 m/s';
    case 'mru':
      return [T('Rectiligne', BLUE), T(' + '), T('Uniforme', GREEN), T(' = MRU')];
    case 'constant':
      return 'Le vecteur-vitesse est constant';
    case 'law':
      return [T('x(t) = '), T('v', GREEN), T(' · t + '), T('x₀', ORANGE)];
    case 'x5':
      return [T('x(5) = '), T('4', GREEN), T(' × 5 + '), T('2', ORANGE), T(' = '), T('22 m', BLUE)];
    case 'distance':
      return [T('d = 22 − 2 = '), T('20 m', BLUE), T(' = 4 × 5')];
    case 'slope':
      return [T('pente = '), T('v', GREEN), T(' = 4 m/s')];
  }
};

const Card: React.FC<{ card: NonNullable<UniformState['card']> }> = ({ card }) => {
  const parts = cardParts(card);
  const isText = typeof parts === 'string';
  const w = (isText ? textW(parts, 14.5) : parts.reduce((s, p) => s + ('t' in p ? textW(p.t, 16) : 0), 0)) + 34;
  return (
    <g className="sp2-pop">
      <rect x={200 - w / 2} y={6} width={w} height={38} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      {isText ? (
        <text x={200} y={30} fontSize={14.5} fontWeight={900} fill={INK} textAnchor="middle">
          {parts}
        </text>
      ) : (
        <Formula parts={parts} x={200} y={31} fs={16} />
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Dessins */

const Arrow: React.FC<{ x: number; y: number; dx: number; dy: number; color: string; w?: number }> = ({ x, y, dx, dy, color, w = 3 }) => {
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const h = 6 + w * 1.6;
  const bx = x + dx - ux * h;
  const by = y + dy - uy * h;
  return (
    <g>
      <line x1={x} y1={y} x2={bx} y2={by} stroke={color} strokeWidth={w} strokeLinecap="round" />
      <path d={`M${x + dx} ${y + dy} L${bx - uy * h * 0.55} ${by + ux * h * 0.55} L${bx + uy * h * 0.55} ${by - ux * h * 0.55} Z`} fill={color} />
    </g>
  );
};

/** Accolade horizontale entre x1 et x2 (pointe vers le bas si down). */
const Bracket: React.FC<{ x1: number; x2: number; y: number; color: string; text: string; down?: boolean; fs?: number }> = ({ x1, x2, y, color, text, down, fs = 9 }) => {
  const d = down ? 5 : -5;
  return (
    <g>
      <path d={`M${x1 + 1} ${y - d} L${x1 + 1} ${y} L${x2 - 1} ${y} L${x2 - 1} ${y - d}`} fill="none" stroke={color} strokeWidth={1.4} />
      <text x={(x1 + x2) / 2} y={down ? y + fs + 3 : y - 4} fontSize={fs} fontWeight={900} fill={color} textAnchor="middle">
        {text}
      </text>
    </g>
  );
};

/* ---- road : 20 m/s, 3 unités par mètre → 60 unités chaque seconde ---- */
const R_X0 = 30;
const R_PX_S = 60;
const R_BOTTOM = 232;

const Tree: React.FC<{ x: number; s?: number }> = ({ x, s = 1 }) => (
  <g transform={`translate(${x} 168) scale(${s})`}>
    <rect x={-2} y={-12} width={4} height={12} fill="#713F12" />
    <circle cx={0} cy={-18} r={9} fill="#166534" />
    <circle cx={-5} cy={-13} r={6} fill="#15803D" />
  </g>
);

/* ---- compare : trois photos ---- */
const STRIP_TOP = [-8, 64, 136];
const stripPoints = (k: 0 | 1 | 2, top: number): [number, number][] => {
  if (k === 0) return Array.from({ length: 6 }, (_, i) => [74 + 50 * i, top + 46]);
  if (k === 1) return Array.from({ length: 6 }, (_, i) => [74 + 14 * i + 7 * i * i, top + 46]);
  const R = 220;
  const half = (25 * Math.PI) / 180;
  return Array.from({ length: 6 }, (_, i) => {
    const a = -Math.PI / 2 - half + (2 * half * i) / 5;
    return [200 + R * Math.cos(a), top + 39 + R + R * Math.sin(a)];
  });
};
const VERDICT = [
  { r: true, u: true, end: '→ MRU' },
  { r: true, u: false, end: '→ pas un MRU' },
  { r: false, u: true, end: '→ pas un MRU' },
] as const;

/* ---- axis : 13 unités par mètre, origine en x = 40 ---- */
const A_O = 40;
const A_U = 13;
const A_Y = 152;
const A_V = 4;
const A_X0 = 2;

/* ---- graph ---- */
const G_X = 70;
const G_Y = 240;
const G_T = 50;

const RecapCard: React.FC = () => (
  <g className="sp2-fade">
    <rect x={14} y={8} width={372} height={284} rx={18} fill="#FFFFFF" />
    <text x={200} y={34} fontSize={15} fontWeight={900} fill={INK} textAnchor="middle">
      À retenir : le mouvement rectiligne uniforme
    </text>
    {[
      ['Rectiligne', 'la trajectoire est une droite', BLUE],
      ['Uniforme', 'la valeur de la vitesse ne change pas', GREEN],
      ['Vecteur-vitesse', 'constant : même direction, sens et valeur', PURPLE],
      ['Graphe x(t)', 'une droite de pente v, qui part de x₀', ORANGE],
    ].map(([a, b, c], k) => (
      <g key={a}>
        <rect x={28} y={48 + k * 40} width={344} height={32} rx={10} fill={k % 2 ? '#F8FAFC' : '#EFF6FF'} />
        <circle cx={44} cy={64 + k * 40} r={5} fill={c} />
        <text x={58} y={68 + k * 40} fontSize={11} fontWeight={900} fill={INK}>
          {a} :
          <tspan fontWeight={700} fill="#475569">
            {' '}
            {b}
          </tspan>
        </text>
      </g>
    ))}
    <rect x={28} y={214} width={344} height={66} rx={12} fill="#F0FDF4" stroke={GREEN} strokeWidth={1.2} />
    <Formula parts={[T('x(t) = '), T('v', GREEN), T(' · t + '), T('x₀', ORANGE)]} x={200} y={242} fs={17} />
    <text x={200} y={266} fontSize={10.5} fontWeight={800} fill="#475569" textAnchor="middle">
      v en m/s, t en s, x₀ = la position à t = 0 s
    </text>
  </g>
);

/* ------------------------------------------------------------------ Scène */

export const UniformStage: React.FC<StageProps<UniformState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const [now, setNow] = useState(0);
  const [sceneStart, setSceneStart] = useState<{ scene: number; t: number }>({ scene: sceneIndex, t: 0 });
  const [lab, setLab] = useState<{ scene: number; v: number; x0: number; tried: string[] }>({ scene: -1, v: 4, x0: 2, tried: [] });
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

  const isLab = state.mode === 'lab';
  const labOn = lab.scene === sceneIndex;
  const lv = labOn ? lab.v : 4;
  const lx0 = labOn ? lab.x0 : 2;
  const labTried = labOn ? lab.tried.length : 0;
  const setLabValue = (k: 'v' | 'x0', val: number) => {
    const v = k === 'v' ? val : lv;
    const x0 = k === 'x0' ? val : lx0;
    const tried = new Set(labOn ? lab.tried : []);
    if (!(v === 4 && x0 === 2)) tried.add(`${v}|${x0}`);
    setLab({ scene: sceneIndex, v, x0, tried: [...tried] });
    if (tried.size >= 3 && !doneSent.current) {
      doneSent.current = true;
      onInteractiveDone();
    }
  };

  /* -------- road -------- */
  const park = !!state.vectors;
  const roadT = park ? 6 : Math.min(6, e % 8);
  const carX = R_X0 + R_PX_S * roadT;
  const marksN = state.marks || park ? Math.min(5, Math.floor(roadT + 1e-6)) : -1;

  /* -------- axis -------- */
  const step = state.step ?? 'start';
  const axisT = step === 'start' ? 0 : step === 'run' ? (still ? 5 : Math.min(5, Math.max(0, (e - 0.6) * 0.8))) : 5;
  const axisX = A_X0 + A_V * axisT;
  const axisDone = Math.floor(axisT + 1e-6);
  const ax = (x: number) => A_O + A_U * x;

  /* -------- graph -------- */
  const plot = state.plot ?? 'points';
  const gU = isLab ? 4.5 : 7;
  const gv = isLab ? lv : A_V;
  const gx0 = isLab ? lx0 : A_X0;
  const gPx = (t: number) => G_X + G_T * t;
  const gPy = (x: number) => G_Y - gU * x;
  const shownPts = isLab || plot !== 'points' ? 6 : still ? 6 : Math.min(6, Math.max(0, Math.floor((e - 0.4) / 0.6) + 1));
  const xTicks = isLab ? [0, 10, 20, 30, 40] : [0, 4, 8, 12, 16, 20, 24];

  const controls = interactive && isLab && (
    <div
      className={
        fill
          ? 'rounded-2xl border border-white/15 bg-slate-950/60 p-3.5 text-white shadow-lg backdrop-blur-md'
          : 'mt-3 rounded-2xl border border-blue-200 bg-blue-50/70 p-3.5 dark:border-blue-500/30 dark:bg-blue-500/10'
      }
    >
      <p className={`mb-1 text-sm font-bold ${fill ? 'text-white' : 'text-slate-800 dark:text-slate-100'}`}>Règle le mouvement</p>
      {(
        [
          ['v', 'v', lv, 1, 6, 'm/s', fill ? 'text-green-300' : 'text-green-700 dark:text-green-300', 'accent-green-600'],
          ['x0', 'x₀', lx0, 0, 8, 'm', fill ? 'text-orange-300' : 'text-orange-600 dark:text-orange-300', 'accent-orange-600'],
        ] as const
      ).map(([k, name, val, min, max, unit, txt, accent]) => (
        <label key={k} className="mt-1.5 flex items-center gap-3">
          <span className={`w-24 text-sm font-black ${txt}`}>
            {name} = {val} {unit}
          </span>
          <input
            type="range"
            min={min}
            max={max}
            step={1}
            value={val}
            onChange={(ev) => setLabValue(k, Number(ev.target.value))}
            className={`h-2 flex-1 cursor-pointer ${accent}`}
            aria-label={k === 'v' ? 'Vitesse' : 'Position de départ'}
          />
        </label>
      ))}
      <p className={`mt-2 text-sm font-black ${fill ? 'text-white' : 'text-slate-800 dark:text-slate-100'}`}>
        x(5) = {lv} × 5 + {lx0} = {lv * 5 + lx0} m
      </p>
      <p className={`mt-1 text-xs font-bold ${fill ? 'text-white/70' : 'text-slate-500 dark:text-slate-400'}`}>
        {labTried >= 3 ? 'Bien ! v règle la pente, x₀ le point de départ.' : `Essaie 3 réglages (${labTried}/3), et regarde la droite.`}
      </p>
    </div>
  );

  return (
    <div className={fill ? 'absolute inset-0' : undefined}>
      <div className={fill ? 'absolute inset-0' : 'relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-sky-300'}>
        <svg viewBox="0 0 400 300" className={`absolute inset-0 h-full w-full select-none ${fill ? 'overflow-visible' : ''}`} role="img" aria-label="Le mouvement rectiligne uniforme">
          {state.mode === 'road' && (
            <g>
              <Sky id="un-sky" />
              <rect x={-3000} y={165} width={6400} height={36} fill="#4D7C0F" />
              <Tree x={70} s={0.8} />
              <Tree x={205} />
              <Tree x={330} s={0.9} />
              <rect x={-3000} y={200} width={6400} height={46} fill="#475569" />
              <rect x={-3000} y={201} width={6400} height={2} fill="#F8FAFC" opacity={0.8} />
              {Array.from({ length: 16 }, (_, k) => (
                <rect key={k} x={-10 + k * 30} y={222} width={14} height={2} fill="#F8FAFC" opacity={0.5} />
              ))}
              <rect x={-3000} y={246} width={6400} height={3000} fill="#0B2A1A" />

              {/* les marques de chaque seconde */}
              {marksN >= 0 &&
                Array.from({ length: marksN + 1 }, (_, k) => {
                  const x = R_X0 + R_PX_S * k;
                  return (
                    <g key={k} className={still ? undefined : 'sp2-pop'}>
                      <circle cx={x} cy={240} r={3.4} fill="#FDE047" stroke={INK} strokeWidth={1} />
                      <text x={x} y={262} fontSize={9.2} fontWeight={900} fill="#F8FAFC" textAnchor="middle">
                        {k} s
                      </text>
                      {k > 0 && <Bracket x1={x - R_PX_S} x2={x} y={190} color="#FFFFFF" text="20 m" />}
                    </g>
                  );
                })}

              {/* le même vecteur-vitesse partout */}
              {park &&
                Array.from({ length: 6 }, (_, k) => (
                  <g key={k} className="sp2-fade">
                    <Arrow x={R_X0 + R_PX_S * k} y={240} dx={40} dy={0} color={GREEN} w={3} />
                  </g>
                ))}
              {park && <Tag x={200} y={286} text="la même flèche à chaque instant : 20 m/s, vers l’avant" color={GREEN} fs={9.2} />}

              <Car x={carX} bottom={R_BOTTOM} />
              {!park && <Tag x={carX - 26} y={160} text="20 m/s" color={INK} fs={9.5} />}
            </g>
          )}

          {state.mode === 'compare' && (
            <g>
              <rect x={-3000} y={-3000} width={6400} height={6400} fill="#0F172A" />
              {([0, 1, 2] as const).map((k) => {
                const top = STRIP_TOP[k];
                const pts = stripPoints(k, top);
                const vd = VERDICT[k];
                return (
                  <g key={k}>
                    <rect x={14} y={top} width={372} height={66} rx={12} fill="#FFFFFF" />
                    <circle cx={34} cy={top + 18} r={10} fill={BLUE} />
                    <text x={34} y={top + 22} fontSize={11} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
                      {'ABC'[k]}
                    </text>
                    {pts.map(([x, y], i) => (
                      <circle key={i} cx={x} cy={y} r={4.5} fill={INK} />
                    ))}
                    {state.verdict && (
                      <g className="sp2-fade">
                        <text x={52} y={top + 22} fontSize={10} fontWeight={900}>
                          <tspan fill={vd.r ? GREEN : RED}>Rectiligne {vd.r ? '✓' : '✗'}</tspan>
                          <tspan fill="#94A3B8">{'   ·   '}</tspan>
                          <tspan fill={vd.u ? GREEN : RED}>Uniforme {vd.u ? '✓' : '✗'}</tspan>
                          <tspan fill={vd.r && vd.u ? GREEN : INK}>{'   ' + vd.end}</tspan>
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </g>
          )}

          {state.mode === 'axis' && (
            <g>
              <rect x={-3000} y={-3000} width={6400} height={6400} fill="#E0F2FE" />
              <rect x={-3000} y={A_Y + 2} width={6400} height={3000} fill="#F1F5F9" />
              {/* l'axe (Ox) */}
              <line x1={A_O - 20} y1={A_Y} x2={ax(24) + 18} y2={A_Y} stroke={INK} strokeWidth={1.6} />
              <path d={`M${ax(24) + 24} ${A_Y} l-7 -3.5 v7 Z`} fill={INK} />
              <text x={ax(24) + 20} y={A_Y - 8} fontSize={10} fontWeight={900} fill={INK} textAnchor="middle">
                x (m)
              </text>
              {Array.from({ length: 13 }, (_, k) => (
                <g key={k}>
                  <line x1={ax(2 * k)} y1={A_Y - 3} x2={ax(2 * k)} y2={A_Y + 3} stroke={INK} strokeWidth={1.1} />
                  <text x={ax(2 * k)} y={A_Y + 14} fontSize={9.2} fontWeight={800} fill="#475569" textAnchor="middle">
                    {2 * k}
                  </text>
                </g>
              ))}
              <text x={A_O} y={A_Y + 27} fontSize={10} fontWeight={900} fill={BLUE} textAnchor="middle">
                O
              </text>

              {/* les positions de chaque seconde */}
              {Array.from({ length: axisDone + 1 }, (_, k) => (
                <circle key={k} cx={ax(A_X0 + A_V * k)} cy={A_Y} r={3.6} fill={k === 0 ? ORANGE : BLUE} stroke="#FFFFFF" strokeWidth={1} />
              ))}

              {/* le taxi, son pare-chocs avant sur la position x */}
              <g transform={`translate(${ax(axisX)} ${A_Y - 1}) scale(0.75) translate(${-ax(axisX)} ${-(A_Y - 1)})`}>
                <Car x={ax(axisX)} bottom={A_Y - 1} />
              </g>
              <Tag x={330} y={96} text={`t = ${fmt(axisT, 1)} s`} color={ORANGE} fs={10} />
              {step === 'start' && (
                <g>
                  <Tag x={ax(A_X0) + 8} y={194} text="à t = 0 s : x₀ = 2 m" color={ORANGE} fs={9.2} />
                  <Arrow x={ax(A_X0) + 4} y={110} dx={34} dy={0} color={GREEN} w={2.6} />
                  <Tag x={ax(A_X0) + 22} y={100} text="v = 4 m/s" color={GREEN} fs={9.2} />
                </g>
              )}

              {/* le tableau t / x */}
              {step !== 'start' && step !== 'distance' && (
                <g>
                  <rect x={18} y={196} width={364} height={54} rx={10} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1} />
                  <text x={52} y={215} fontSize={10} fontWeight={900} fill={ORANGE} textAnchor="middle">
                    t (s)
                  </text>
                  <text x={52} y={239} fontSize={10} fontWeight={900} fill={BLUE} textAnchor="middle">
                    x (m)
                  </text>
                  <line x1={84} y1={198} x2={84} y2={248} stroke="#E2E8F0" strokeWidth={1} />
                  <line x1={20} y1={223} x2={380} y2={223} stroke="#E2E8F0" strokeWidth={1} />
                  {Array.from({ length: axisDone + 1 }, (_, k) => (
                    <g key={k}>
                      <text x={112 + 50 * k} y={215} fontSize={10.5} fontWeight={900} fill={INK} textAnchor="middle">
                        {k}
                      </text>
                      <text x={112 + 50 * k} y={239} fontSize={10.5} fontWeight={900} fill={INK} textAnchor="middle">
                        {A_X0 + A_V * k}
                      </text>
                      {k > 0 && (
                        <text x={87 + 50 * k} y={266} fontSize={9.2} fontWeight={900} fill={GREEN} textAnchor="middle">
                          +4
                        </text>
                      )}
                    </g>
                  ))}
                </g>
              )}

              {step === 'distance' && (
                <g className="sp2-fade">
                  <Bracket x1={ax(A_X0)} x2={ax(22)} y={184} color={BLUE} text="20 m parcourus en 5 s" down fs={10} />
                  <Tag x={ax(A_X0)} y={226} text="x₀ = 2 m" color={ORANGE} fs={9.2} />
                  <Tag x={ax(22)} y={226} text="x = 22 m" color={BLUE} fs={9.2} />
                </g>
              )}
            </g>
          )}

          {(state.mode === 'graph' || isLab) && (
            <g>
              <rect x={-3000} y={-3000} width={6400} height={6400} fill="#FFFFFF" />
              {Array.from({ length: 50 }, (_, k) => (
                <line key={`h${k}`} x1={-3000} y1={-200 + k * 10} x2={3400} y2={-200 + k * 10} stroke="#EFF6FF" strokeWidth={0.6} />
              ))}
              {Array.from({ length: 70 }, (_, k) => (
                <line key={`v${k}`} x1={-200 + k * 10} y1={-3000} x2={-200 + k * 10} y2={3400} stroke="#EFF6FF" strokeWidth={0.6} />
              ))}
              {/* axes */}
              <line x1={G_X} y1={G_Y} x2={gPx(5) + 26} y2={G_Y} stroke={INK} strokeWidth={1.5} />
              <path d={`M${gPx(5) + 32} ${G_Y} l-7 -3.5 v7 Z`} fill={INK} />
              <line x1={G_X} y1={G_Y} x2={G_X} y2={56} stroke={INK} strokeWidth={1.5} />
              <path d={`M${G_X} 50 l-3.5 7 h7 Z`} fill={INK} />
              <text x={gPx(5) + 30} y={G_Y + 15} fontSize={10} fontWeight={900} fill={ORANGE} textAnchor="middle">
                t (s)
              </text>
              <text x={G_X + 8} y={60} fontSize={10} fontWeight={900} fill={BLUE}>
                x (m)
              </text>
              {[0, 1, 2, 3, 4, 5].map((t) => (
                <g key={t}>
                  <line x1={gPx(t)} y1={G_Y} x2={gPx(t)} y2={G_Y + 3} stroke={INK} strokeWidth={1} />
                  <text x={gPx(t)} y={G_Y + 14} fontSize={9.2} fontWeight={800} fill="#475569" textAnchor="middle">
                    {t}
                  </text>
                </g>
              ))}
              {xTicks.map((x) => (
                <g key={x}>
                  <line x1={G_X - 3} y1={gPy(x)} x2={G_X} y2={gPy(x)} stroke={INK} strokeWidth={1} />
                  <text x={G_X - 6} y={gPy(x) + 3} fontSize={9.2} fontWeight={800} fill="#475569" textAnchor="end">
                    {x}
                  </text>
                </g>
              ))}
              {/* la droite */}
              {(isLab || plot !== 'points') && (
                <line x1={gPx(0)} y1={gPy(gx0)} x2={gPx(5.3)} y2={gPy(gx0 + gv * 5.3)} stroke={GREEN} strokeWidth={2.4} className={isLab ? undefined : 'sp2-fade'} />
              )}
              {/* les points */}
              {Array.from({ length: shownPts }, (_, t) => (
                <circle key={t} cx={gPx(t)} cy={gPy(gx0 + gv * t)} r={4} fill={t === 0 ? ORANGE : BLUE} stroke="#FFFFFF" strokeWidth={1.2} className={still || isLab ? undefined : 'sp2-pop'} />
              ))}
              {/* x₀ et la pente */}
              {!isLab && plot !== 'points' && <Tag x={G_X + 50} y={gPy(A_X0) + 5} text="x₀ = 2 m" color={ORANGE} fs={9.2} />}
              {!isLab && plot === 'slope' && (
                <g className="sp2-fade">
                  <path d={`M${gPx(3)} ${gPy(14)} H${gPx(4)} V${gPy(18)}`} fill="none" stroke={PURPLE} strokeWidth={1.8} strokeDasharray="4 3" />
                  <text x={gPx(3.5)} y={gPy(14) + 13} fontSize={9.5} fontWeight={900} fill={PURPLE} textAnchor="middle">
                    1 s
                  </text>
                  <text x={gPx(4) + 6} y={gPy(16) + 3} fontSize={9.5} fontWeight={900} fill={PURPLE}>
                    +4 m
                  </text>
                </g>
              )}
              {isLab && (
                <g>
                  <line x1={gPx(5)} y1={gPy(gx0 + gv * 5)} x2={gPx(5)} y2={G_Y} stroke={BLUE} strokeWidth={1} strokeDasharray="3 3" />
                  <line x1={G_X} y1={gPy(gx0 + gv * 5)} x2={gPx(5)} y2={gPy(gx0 + gv * 5)} stroke={BLUE} strokeWidth={1} strokeDasharray="3 3" />
                </g>
              )}
            </g>
          )}

          {isLab && (
            <g>
              <rect x={110} y={6} width={180} height={38} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
              <Formula parts={[T('x(t) = '), T(String(lv), GREEN), T(' t + '), T(String(lx0), ORANGE)]} x={200} y={31} fs={16} />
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
          .sp2-fade{animation:sp2-fade .6s ease-out both}
          @keyframes sp2-fade{from{opacity:0}to{opacity:1}}
          .sp2-pop{animation:sp2-pop .45s cubic-bezier(.3,1.5,.5,1) both;transform-box:fill-box;transform-origin:center}
          @keyframes sp2-pop{from{opacity:0;transform:scale(.7)}to{opacity:1;transform:scale(1)}}
        `}</style>
      )}
    </div>
  );
};
