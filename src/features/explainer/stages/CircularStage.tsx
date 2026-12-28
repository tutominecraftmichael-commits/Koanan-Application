/**
 * Le mouvement circulaire uniforme (2nde C, leçon 1 « Le mouvement », mini-leçon 12). Quatre décors :
 *  - « ride » : le manège de la foire vu d'en haut ; Awa assise au bord ; ses positions à intervalles égaux (sur un
 *    cercle, écarts égaux), le vecteur-vitesse à chaque point (tangent, même longueur), le rayon et l'angle droit, et
 *    deux flèches comparées (même longueur, pas la même direction : il n'est pas constant) ;
 *  - « period » : un tour chronométré (T = 10 s), la longueur d'un tour 2πR, puis la fréquence ;
 *  - « fan » : un ventilateur à 1 200 tours par minute (N = 20 Hz) ;
 *  - « lab » : l'élève règle le rayon R et la période T et voit la vitesse.
 */
import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { StageProps } from '../types';
import { Formula, Tag, type Part } from './SpeedStage';
import { fmt, textW } from './measure';

export interface CircularState {
  mode: 'ride' | 'period' | 'fan' | 'lab';
  /** ride : les positions marquées à intervalles égaux. */
  marks?: boolean;
  /** ride : le vecteur-vitesse à chaque position. */
  vectors?: boolean;
  /** ride : le rayon et l'angle droit en M₁. */
  radius?: boolean;
  /** ride : les flèches en M₀ et M₂ comparées. */
  pair?: boolean;
  /** period : où en est l'histoire. */
  step?: 'lap' | 'length' | 'freq';
  card?: 'question' | 'mcu' | 'notconst' | 'period' | 'tour' | 'v' | 'n' | 'fan';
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

const CX = 200;
const CY = 162;
const R_PX = 80;
const DISC = 94;
const LAP = 8;
const VEC = 44;

const T: (t: string, c?: string) => Part = (t, c) => ({ t, c });
const sub = (i: number) => String.fromCharCode(0x2080 + i);
const M = (i: number) => `M${sub(i)}`;

/** Point du cercle à l'angle a (sens inverse des aiguilles d'une montre à l'écran). */
const at = (a: number, r = R_PX) => [CX + r * Math.cos(a), CY - r * Math.sin(a)] as const;
/** Direction du mouvement (tangente) à l'angle a. */
const tan = (a: number) => [-Math.sin(a), -Math.cos(a)] as const;

const cardParts = (card: NonNullable<CircularState['card']>): Part[] | string => {
  switch (card) {
    case 'question':
      return 'Elle tourne toujours pareil… et sa vitesse ?';
    case 'mcu':
      return [T('Circulaire', BLUE), T(' + '), T('uniforme', GREEN), T(' = MCU')];
    case 'notconst':
      return [T('valeur constante', GREEN), T(', mais '), T('direction qui tourne', RED)];
    case 'period':
      return [T('T = 10 s', ORANGE), T(' : la durée d’un tour')];
    case 'tour':
      return [T('un tour : 2πR = 2 × 3,14 × 4,0 ≈ '), T('25,1 m', BLUE)];
    case 'v':
      return [T('v = '), { frac: ['2πR', 'T'], cn: BLUE, cd: ORANGE }, T(' = '), { frac: ['25,1 m', '10 s'], cn: BLUE, cd: ORANGE }, T(' ≈ '), T('2,51 m/s', GREEN)];
    case 'n':
      return [T('N = '), { frac: ['1', 'T'], cd: ORANGE }, T(' = '), { frac: ['1', '10 s'], cd: ORANGE }, T(' = '), T('0,1 Hz', PURPLE)];
    case 'fan':
      return [T('N = '), { frac: ['1 200 tours', '60 s'] }, T(' = '), T('20 Hz', PURPLE)];
  }
};

const Card: React.FC<{ card: NonNullable<CircularState['card']> }> = ({ card }) => {
  const parts = cardParts(card);
  const isText = typeof parts === 'string';
  const hasFrac = !isText && parts.some((p) => 'frac' in p);
  const w = (isText ? textW(parts, 14) : parts.reduce((s, p) => s + ('frac' in p ? textW(p.frac[0].length > p.frac[1].length ? p.frac[0] : p.frac[1], 13.2) + 8 : 't' in p ? textW(p.t, 15) : 0), 0)) + 34;
  return (
    <g className="sp2-pop">
      <rect x={200 - w / 2} y={4} width={w} height={hasFrac ? 50 : 38} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      {isText ? (
        <text x={200} y={28} fontSize={14} fontWeight={900} fill={INK} textAnchor="middle">
          {parts}
        </text>
      ) : (
        <Formula parts={parts} x={200} y={hasFrac ? 34 : 29} fs={15} />
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Dessins */

const Arrow: React.FC<{ x: number; y: number; dx: number; dy: number; color: string; w?: number }> = ({ x, y, dx, dy, color, w = 3 }) => {
  const len = Math.hypot(dx, dy);
  if (len < 1) return null;
  const ux = dx / len;
  const uy = dy / len;
  const h = Math.min(6 + w * 1.6, len);
  const bx = x + dx - ux * h;
  const by = y + dy - uy * h;
  return (
    <g>
      {len > h && <line x1={x} y1={y} x2={bx} y2={by} stroke={color} strokeWidth={w} strokeLinecap="round" />}
      <path d={`M${x + dx} ${y + dy} L${bx - uy * h * 0.55} ${by + ux * h * 0.55} L${bx + uy * h * 0.55} ${by - ux * h * 0.55} Z`} fill={color} />
    </g>
  );
};

/** Le manège vu d'en haut, tourné de l'angle rot (radians). */
const Carousel: React.FC<{ rot: number }> = ({ rot }) => (
  <g>
    <circle cx={CX} cy={CY} r={DISC + 6} fill="#7F1D1D" />
    <g transform={`rotate(${(-rot * 180) / Math.PI} ${CX} ${CY})`}>
      {Array.from({ length: 12 }, (_, k) => {
        const a0 = (k * Math.PI) / 6;
        const a1 = ((k + 1) * Math.PI) / 6;
        const [x0, y0] = at(a0, DISC);
        const [x1, y1] = at(a1, DISC);
        return <path key={k} d={`M${CX} ${CY} L${x0} ${y0} A${DISC} ${DISC} 0 0 0 ${x1} ${y1} Z`} fill={k % 2 ? '#FEF3C7' : '#FECACA'} />;
      })}
      {[1, 4, 7, 10].map((k) => {
        const [x, y] = at((k * Math.PI) / 6 + Math.PI / 12, 58);
        return <ellipse key={k} cx={x} cy={y} rx={7} ry={4} fill="#A16207" transform={`rotate(${-(k * 30 + 15) + 90} ${x} ${y})`} />;
      })}
    </g>
    <circle cx={CX} cy={CY} r={13} fill="#B91C1C" stroke="#FEF3C7" strokeWidth={2} />
    <circle cx={CX} cy={CY} r={3} fill="#FEF3C7" />
  </g>
);

/** Awa vue d'en haut : tête et épaules. */
const Kid: React.FC<{ a: number; r?: number }> = ({ a, r = R_PX }) => {
  const [x, y] = at(a, r);
  return (
    <g>
      <circle cx={x} cy={y} r={9} fill="#7C3AED" stroke="#FFFFFF" strokeWidth={1.5} />
      <circle cx={x} cy={y} r={5} fill="#3B1F0E" />
    </g>
  );
};

const RecapCard: React.FC = () => (
  <g className="sp2-fade">
    <rect x={14} y={8} width={372} height={284} rx={18} fill="#FFFFFF" />
    <text x={200} y={34} fontSize={15} fontWeight={900} fill={INK} textAnchor="middle">
      À retenir : le mouvement circulaire uniforme
    </text>
    {[
      ['Circulaire', 'la trajectoire est un cercle de rayon R', BLUE],
      ['Uniforme', 'la valeur de la vitesse ne change pas', GREEN],
      ['Vecteur-vitesse', 'tangent au cercle, mais PAS constant', RED],
      ['T et N', 'T = durée d’un tour (s), N = 1 / T (Hz)', ORANGE],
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
    <Formula parts={[T('v = '), { frac: ['2πR', 'T'], cn: BLUE, cd: ORANGE }]} x={130} y={252} fs={17} />
    <text x={196} y={240} fontSize={10.5} fontWeight={800} fill="#475569">
      R en m, T en s
    </text>
    <text x={196} y={258} fontSize={10.5} fontWeight={900} fill={GREEN}>
      v en m/s
    </text>
  </g>
);

/* ------------------------------------------------------------------ Scène */

export const CircularStage: React.FC<StageProps<CircularState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const [now, setNow] = useState(0);
  const [sceneStart, setSceneStart] = useState<{ scene: number; t: number }>({ scene: sceneIndex, t: 0 });
  const [lab, setLab] = useState<{ scene: number; r: number; per: number; tried: string[] }>({ scene: -1, r: 4, per: 10, tried: [] });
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
  const lr = labOn ? lab.r : 4;
  const lper = labOn ? lab.per : 10;
  const labTried = labOn ? lab.tried.length : 0;
  const setLabValue = (k: 'r' | 'per', val: number) => {
    const r = k === 'r' ? val : lr;
    const per = k === 'per' ? val : lper;
    const tried = new Set(labOn ? lab.tried : []);
    if (!(r === 4 && per === 10)) tried.add(`${r}|${per}`);
    setLab({ scene: sceneIndex, r, per, tried: [...tried] });
    if (tried.size >= 3 && !doneSent.current) {
      doneSent.current = true;
      onInteractiveDone();
    }
  };
  const lv = (2 * 3.14 * lr) / lper;

  /* -------- ride -------- */
  const rideA = still ? Math.PI / 8 : (2 * Math.PI * e) / LAP;
  const marksN = state.marks || state.vectors ? (still ? 8 : Math.min(8, Math.floor(rideA / (Math.PI / 4) + 1e-6) + 1)) : 0;
  const showVec = !!state.vectors;

  /* -------- period : un tour affiché en 6 s, chrono de 0 à 10 s -------- */
  const pstep = state.step ?? 'lap';
  const lapP = pstep === 'lap' ? (still ? 1 : Math.min(1, Math.max(0, (e - 0.5) / 6))) : 1;
  const lapA = 2 * Math.PI * lapP;
  const [sx, sy] = at(0);
  const [ex, ey] = at(lapA);

  /* -------- lab : le manège tourne en per / 2 secondes -------- */
  const labR = 13 * lr;
  const labA = still ? Math.PI / 4 : (2 * Math.PI * e) / (lper / 2);
  const [kx, ky] = at(labA, labR);
  const [tx, ty] = tan(labA);

  const controls = interactive && isLab && (
    <div
      className={
        fill
          ? 'rounded-2xl border border-white/15 bg-slate-950/60 p-3.5 text-white shadow-lg backdrop-blur-md'
          : 'mt-3 rounded-2xl border border-blue-200 bg-blue-50/70 p-3.5 dark:border-blue-500/30 dark:bg-blue-500/10'
      }
    >
      <p className={`mb-1 text-sm font-bold ${fill ? 'text-white' : 'text-slate-800 dark:text-slate-100'}`}>Règle le manège</p>
      {(
        [
          ['r', 'R', lr, 1, 6, 1, 'm', fill ? 'text-blue-300' : 'text-blue-600 dark:text-blue-300', 'accent-blue-600'],
          ['per', 'T', lper, 4, 20, 2, 's', fill ? 'text-orange-300' : 'text-orange-600 dark:text-orange-300', 'accent-orange-600'],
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
            aria-label={k === 'r' ? 'Rayon' : 'Période'}
          />
        </label>
      ))}
      <p className={`mt-2 text-sm font-black ${fill ? 'text-white' : 'text-slate-800 dark:text-slate-100'}`}>
        v = 2 × 3,14 × {lr} ÷ {lper} ≈ {fmt(lv, 2)} m/s
      </p>
      <p className={`mt-1 text-xs font-bold ${fill ? 'text-white/70' : 'text-slate-500 dark:text-slate-400'}`}>
        {labTried >= 3 ? 'Bien ! Plus loin du centre ou un tour plus court : plus vite.' : `Essaie 3 réglages (${labTried}/3), et regarde la vitesse.`}
      </p>
    </div>
  );

  return (
    <div className={fill ? 'absolute inset-0' : undefined}>
      <div className={fill ? 'absolute inset-0' : 'relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-stone-200'}>
        <svg viewBox="0 0 400 300" className={`absolute inset-0 h-full w-full select-none ${fill ? 'overflow-visible' : ''}`} role="img" aria-label="Le mouvement circulaire uniforme">
          {state.mode !== 'fan' && (
            <g>
              <rect x={-3000} y={-3000} width={6400} height={6400} fill="#E7E5E4" />
              {Array.from({ length: 30 }, (_, k) => (
                <circle key={k} cx={(k * 89) % 440 - 20} cy={(k * 61) % 320 - 10} r={2} fill="#D6D3D1" />
              ))}
            </g>
          )}

          {state.mode === 'ride' && (
            <g>
              <Carousel rot={rideA} />
              <circle cx={CX} cy={CY} r={R_PX} fill="none" stroke={INK} strokeWidth={1.1} strokeDasharray="3 4" opacity={0.6} />
              {Array.from({ length: marksN }, (_, k) => {
                const a = (k * Math.PI) / 4;
                const [x, y] = at(a);
                const [lx, ly] = at(a - 0.2, DISC + 14);
                const [ux, uy] = tan(a);
                const hot = state.pair && (k === 0 || k === 2);
                return (
                  <g key={k}>
                    {showVec && <Arrow x={x} y={y} dx={ux * VEC} dy={uy * VEC} color={hot ? (k === 0 ? ORANGE : BLUE) : GREEN} w={hot ? 3.6 : 2.8} />}
                    <circle cx={x} cy={y} r={4} fill={INK} stroke="#FFFFFF" strokeWidth={1.2} />
                    <text x={lx} y={ly + 3.5} fontSize={9.5} fontWeight={900} fill={INK} textAnchor="middle">
                      {M(k)}
                    </text>
                  </g>
                );
              })}
              {state.radius && (() => {
                const a = Math.PI / 4;
                const [x, y] = at(a);
                const [ux, uy] = tan(a);
                const rx = (CX - x) / R_PX;
                const ry = (CY - y) / R_PX;
                const s = 9;
                return (
                  <g className="sp2-fade">
                    <line x1={CX} y1={CY} x2={x} y2={y} stroke={PURPLE} strokeWidth={2} />
                    <path d={`M${x + rx * s} ${y + ry * s} L${x + rx * s + ux * s} ${y + ry * s + uy * s} L${x + ux * s} ${y + uy * s}`} fill="none" stroke={PURPLE} strokeWidth={1.6} />
                    <Tag x={CX + 6} y={CY + 34} text="rayon R" color={PURPLE} fs={9.2} />
                  </g>
                );
              })()}
              {state.pair && (
                <g className="sp2-fade">
                  <rect x={CX - 60} y={CY - 46} width={120} height={98} rx={12} fill="#FFFFFF" stroke="#CBD5E1" />
                  <Arrow x={CX + 16} y={CY + 8} dx={0} dy={-40} color={ORANGE} w={3.4} />
                  <Arrow x={CX + 16} y={CY + 8} dx={-40} dy={0} color={BLUE} w={3.4} />
                  <text x={CX + 22} y={CY - 22} fontSize={9.2} fontWeight={900} fill={ORANGE}>
                    en M₀
                  </text>
                  <text x={CX - 8} y={CY + 21} fontSize={9.2} fontWeight={900} fill={BLUE} textAnchor="middle">
                    en M₂
                  </text>
                  <text x={CX} y={CY + 34} fontSize={8.7} fontWeight={900} fill={GREEN} textAnchor="middle">
                    même longueur
                  </text>
                  <text x={CX} y={CY + 45} fontSize={9.2} fontWeight={900} fill={RED} textAnchor="middle">
                    pas la même direction
                  </text>
                </g>
              )}
              <Kid a={rideA} />
            </g>
          )}

          {state.mode === 'period' && (
            <g>
              <Carousel rot={lapA} />
              {/* le tour parcouru */}
              {lapP < 1 ? (
                lapP > 0.005 && <path d={`M${sx} ${sy} A${R_PX} ${R_PX} 0 ${lapA > Math.PI ? 1 : 0} 0 ${ex} ${ey}`} fill="none" stroke={ORANGE} strokeWidth={4} strokeLinecap="round" opacity={0.85} />
              ) : (
                <circle cx={CX} cy={CY} r={R_PX} fill="none" stroke={pstep === 'length' ? BLUE : ORANGE} strokeWidth={4} opacity={0.85} />
              )}
              <circle cx={sx} cy={sy} r={4} fill={INK} stroke="#FFFFFF" strokeWidth={1.2} />
              <Tag x={sx + 24} y={sy + 22} text="départ" color={INK} fs={9.2} />
              <Kid a={lapA} />
              <Tag x={338} y={70} text={`t = ${fmt(10 * lapP, 1)} s`} color={ORANGE} fs={10.5} />
              {pstep !== 'lap' && (
                <g className="sp2-fade">
                  <line x1={CX} y1={CY} x2={CX - R_PX * 0.707} y2={CY + R_PX * 0.707} stroke={PURPLE} strokeWidth={2} />
                  <Tag x={CX - 30} y={CY + 22} text="R = 4,0 m" color={PURPLE} fs={9.2} />
                </g>
              )}
            </g>
          )}

          {state.mode === 'fan' && (
            <g>
              <rect x={-3000} y={-3000} width={6400} height={6400} fill="#F1F5F9" />
              <circle cx={CX} cy={CY} r={96} fill="#CBD5E1" opacity={0.5} />
              <g transform={`rotate(${still ? 20 : (e * 400) % 360} ${CX} ${CY})`}>
                {[0, 120, 240].map((d) => (
                  <path key={d} transform={`rotate(${d} ${CX} ${CY})`} d={`M${CX} ${CY - 12} C${CX + 30} ${CY - 40} ${CX + 26} ${CY - 92} ${CX} ${CY - 92} C${CX - 22} ${CY - 92} ${CX - 22} ${CY - 40} ${CX} ${CY - 12} Z`} fill="#64748B" opacity={0.85} />
                ))}
              </g>
              <circle cx={CX} cy={CY} r={16} fill={INK} />
              <Tag x={CX} y={CY + 122} text="1 200 tours par minute" color={INK} fs={10} />
            </g>
          )}

          {isLab && (
            <g>
              <Carousel rot={labA} />
              <circle cx={CX} cy={CY} r={labR} fill="none" stroke={INK} strokeWidth={1.1} strokeDasharray="3 4" opacity={0.6} />
              <line x1={CX} y1={CY} x2={kx} y2={ky} stroke={PURPLE} strokeWidth={1.8} />
              <Kid a={labA} r={labR} />
              <Arrow x={kx + tx * 10} y={ky + ty * 10} dx={tx * 9 * lv} dy={ty * 9 * lv} color={GREEN} w={3} />
              <Tag x={CX} y={26} text={`R = ${lr} m · T = ${lper} s · v ≈ ${fmt(lv, 2)} m/s`} color={INK} fs={10} />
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
