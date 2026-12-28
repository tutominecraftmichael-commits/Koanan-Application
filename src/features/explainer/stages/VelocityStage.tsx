/**
 * Le vecteur-vitesse (2nde C, leçon 1 « Le mouvement », mini-leçon 9). Quatre décors :
 *  - « cross » : un carrefour vu de dessus, trois voitures à 15 m/s qui ne vont pas au même endroit (même nombre,
 *    directions ou sens différents) → il faut une flèche ;
 *  - « curve » : la chronophotographie d'une balle lancée ; au point M₂ on construit le vecteur-vitesse : origine M₂,
 *    direction = tangente (parallèle à M₁M₃), sens du mouvement, norme ; ou tous les vecteurs d'un coup ;
 *  - « scale » : le tracé à l'échelle (1 cm ↔ 0,5 m/s, v₂ = 2,5 m/s → 5,0 cm) ;
 *  - « lab » : l'élève choisit le point et voit son vecteur-vitesse.
 */
import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { StageProps } from '../types';
import { Formula, Sky, Tag, type Part } from './SpeedStage';
import { textW } from './measure';

export interface VelocityState {
  mode: 'cross' | 'curve' | 'scale' | 'lab';
  /** cross : les voitures montrées (a → droite, b ← gauche, c ↑ haut). */
  cars?: ('a' | 'b' | 'c')[];
  /** cross : les flèches des vitesses. */
  arrows?: boolean;
  /** curve : jusqu'où va la construction du vecteur en M₂. */
  step?: 'none' | 'origin' | 'chord' | 'tangent' | 'sense' | 'norm';
  /** curve : un vecteur à chaque point. */
  all?: boolean;
  /** scale : la flèche grandit le long de la règle. */
  grow?: boolean;
  card?: 'question' | 'four' | 'scale' | 'length' | 'draw';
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

/** La balle lancée : 7 positions, une toutes les τ (vitesse horizontale constante, monte puis descend). */
const P = Array.from({ length: 7 }, (_, i) => [60 + 46 * i, 210 - (85 / 9) * i * (6 - i)] as const);
/** où écrire le nom de chaque point (décalage x, y) pour ne toucher ni flèche ni droite */
const LBL: readonly (readonly [number, number])[] = [
  [-14, 3],
  [12, 13],
  [-12, -9],
  [0, 18],
  [28, -4],
  [-12, 13],
  [-14, 3],
];
const ARROW_K = 0.7;
const sub = (i: number) => String.fromCharCode(0x2080 + i);
const M = (i: number) => `M${sub(i)}`;
/** Vecteur-vitesse en Mᵢ (unités du dessin) : parallèle à Mᵢ₋₁Mᵢ₊₁, dans le sens du mouvement. */
const vec = (i: number) => [(P[i + 1][0] - P[i - 1][0]) * ARROW_K, (P[i + 1][1] - P[i - 1][1]) * ARROW_K] as const;

const T: (t: string, c?: string) => Part = (t, c) => ({ t, c });

const cardParts = (card: NonNullable<VelocityState['card']>): Part[] | string => {
  switch (card) {
    case 'question':
      return 'Même vitesse ?';
    case 'four':
      return 'Le vecteur-vitesse : 4 caractéristiques';
    case 'scale':
      return [T('Échelle : '), T('1 cm', BLUE), T(' ↔ '), T('0,5 m/s', GREEN)];
    case 'length':
      return [T('L = '), { frac: ['2,5 m/s', '0,5 m/s'], cn: GREEN, cd: GREEN }, T(' = '), T('5,0 cm', BLUE)];
    case 'draw':
      return 'Une flèche de 5,0 cm, depuis M₂';
  }
};

const Card: React.FC<{ card: NonNullable<VelocityState['card']> }> = ({ card }) => {
  const parts = cardParts(card);
  const isText = typeof parts === 'string';
  const hasFrac = !isText && parts.some((p) => 'frac' in p);
  const w = (isText ? textW(parts, 14.5) : parts.reduce((s, p) => s + ('frac' in p ? textW(p.frac[0], 13.6) + 8 : 't' in p ? textW(p.t, 16) : 0), 0)) + 34;
  return (
    <g className="sp2-pop">
      <rect x={200 - w / 2} y={6} width={w} height={hasFrac ? 50 : 38} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      {isText ? (
        <text x={200} y={30} fontSize={14.5} fontWeight={900} fill={INK} textAnchor="middle">
          {parts}
        </text>
      ) : (
        <Formula parts={parts} x={200} y={hasFrac ? 36 : 31} fs={16} />
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Dessins */

const Arrow: React.FC<{ x: number; y: number; dx: number; dy: number; color: string; w?: number; pop?: boolean }> = ({ x, y, dx, dy, color, w = 3, pop = true }) => {
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const hx = x + dx;
  const hy = y + dy;
  const h = 6 + w * 1.6;
  const bx = hx - ux * h;
  const by = hy - uy * h;
  return (
    <g className={pop ? 'sp2-fade' : undefined}>
      <line x1={x} y1={y} x2={bx} y2={by} stroke={color} strokeWidth={w} strokeLinecap="round" />
      <path d={`M${hx} ${hy} L${bx - uy * h * 0.55} ${by + ux * h * 0.55} L${bx + uy * h * 0.55} ${by - ux * h * 0.55} Z`} fill={color} />
    </g>
  );
};

/** « v » avec sa petite flèche au-dessus (notation d'un vecteur), et un indice. */
const VecLabel: React.FC<{ x: number; y: number; i?: number; color: string; fs?: number }> = ({ x, y, i, color, fs = 13 }) => (
  <g>
    <text x={x} y={y} fontSize={fs} fontWeight={900} fill={color} textAnchor="middle" fontStyle="italic">
      v{i !== undefined && <tspan fontSize={fs * 0.62} dy={fs * 0.2}>{i}</tspan>}
    </text>
    <line x1={x - fs * 0.32} y1={y - fs * 0.86} x2={x + fs * 0.3} y2={y - fs * 0.86} stroke={color} strokeWidth={1.4} />
    <path d={`M${x + fs * 0.42} ${y - fs * 0.86} l-4 -2.4 v4.8 Z`} fill={color} />
  </g>
);

/** Voiture vue de dessus, orientée selon l'angle (0 = vers la droite). */
const TopCar: React.FC<{ x: number; y: number; angle: number; color: string }> = ({ x, y, angle, color }) => (
  <g transform={`translate(${x} ${y}) rotate(${angle})`}>
    {/* traînées de vitesse derrière */}
    {[-6, 0, 6].map((d) => (
      <line key={d} x1={-34} y1={d} x2={-24} y2={d} stroke="#F8FAFC" strokeWidth={1.6} strokeLinecap="round" opacity={0.7} />
    ))}
    <rect x={-20} y={-10} width={40} height={20} rx={6} fill={color} stroke="#0F172A" strokeWidth={1} />
    <rect x={2} y={-8} width={8} height={16} rx={2} fill="#BAE6FD" />
    <rect x={-14} y={-8} width={6} height={16} rx={2} fill="#BAE6FD" opacity={0.8} />
    <rect x={17} y={-8} width={3} height={4} rx={1} fill="#FEF08A" />
    <rect x={17} y={4} width={3} height={4} rx={1} fill="#FEF08A" />
  </g>
);

const CARS = {
  a: { x: 96, y: 141, angle: 0, color: '#F59E0B', dx: 60, dy: 0 },
  b: { x: 304, y: 159, angle: 180, color: '#60A5FA', dx: -60, dy: 0 },
  c: { x: 209, y: 236, angle: -90, color: '#F87171', dx: 0, dy: -60 },
} as const;

const Chip: React.FC<{ x: number; y: number; n: number; text: string; on: boolean }> = ({ x, y, n, text, on }) => (
  <g className="sp2-pop" opacity={on ? 1 : 0.55}>
    <rect x={x} y={y} width={176} height={24} rx={12} fill={on ? '#FFFFFF' : '#E2E8F0'} stroke={on ? BLUE : '#CBD5E1'} strokeWidth={1.4} />
    <circle cx={x + 13} cy={y + 12} r={8} fill={BLUE} />
    <text x={x + 13} y={y + 15.5} fontSize={9.5} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
      {n}
    </text>
    <text x={x + 27} y={y + 16} fontSize={9.5} fontWeight={800} fill={INK}>
      {text}
    </text>
  </g>
);

const RecapCard: React.FC = () => (
  <g className="sp2-fade">
    <rect x={14} y={8} width={372} height={284} rx={18} fill="#FFFFFF" />
    <text x={200} y={34} fontSize={15} fontWeight={900} fill={INK} textAnchor="middle">
      À retenir : le vecteur-vitesse en Mᵢ
    </text>
    {[
      ['Origine', 'le point Mᵢ'],
      ['Direction', 'la tangente à la trajectoire (parallèle à Mᵢ₋₁Mᵢ₊₁)'],
      ['Sens', 'celui du mouvement'],
      ['Norme', 'la valeur v en m/s : la longueur, avec l’échelle'],
    ].map(([a, b], k) => (
      <g key={a}>
        <rect x={28} y={48 + k * 40} width={344} height={32} rx={10} fill={k % 2 ? '#F8FAFC' : '#EFF6FF'} />
        <circle cx={46} cy={64 + k * 40} r={10} fill={BLUE} />
        <text x={46} y={68 + k * 40} fontSize={11} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
          {k + 1}
        </text>
        <text x={64} y={68 + k * 40} fontSize={11} fontWeight={900} fill={INK}>
          {a} :
          <tspan fontWeight={700} fill="#475569">
            {' '}
            {b}
          </tspan>
        </text>
      </g>
    ))}
    <rect x={28} y={214} width={344} height={66} rx={12} fill="#F0FDF4" stroke={GREEN} strokeWidth={1.2} />
    <text x={200} y={238} fontSize={11.5} fontWeight={900} fill={GREEN} textAnchor="middle">
      Longueur de la flèche = valeur ÷ échelle
    </text>
    <text x={200} y={260} fontSize={11} fontWeight={800} fill="#475569" textAnchor="middle">
      2,5 m/s avec 1 cm ↔ 0,5 m/s : 5,0 cm
    </text>
  </g>
);

/* ------------------------------------------------------------------ Scène */

const STEPS = ['none', 'origin', 'chord', 'tangent', 'sense', 'norm'] as const;

export const VelocityStage: React.FC<StageProps<VelocityState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const [now, setNow] = useState(0);
  const [sceneStart, setSceneStart] = useState<{ scene: number; t: number }>({ scene: sceneIndex, t: 0 });
  const [lab, setLab] = useState<{ scene: number; i: number; tried: number[] }>({ scene: -1, i: 2, tried: [] });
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
  const point = isLab ? (labOn ? lab.i : 2) : 2;
  const labTried = labOn ? lab.tried.length : 0;
  const pickPoint = (i: number) => {
    const tried = new Set(labOn ? lab.tried : []);
    if (i !== 2) tried.add(i);
    setLab({ scene: sceneIndex, i, tried: [...tried] });
    if (tried.size >= 3 && !doneSent.current) {
      doneSent.current = true;
      onInteractiveDone();
    }
  };

  const stepN = STEPS.indexOf(isLab ? 'norm' : (state.step ?? 'none'));
  const [px2, py2] = P[point];
  const [vx, vy] = vec(point);
  const vl = Math.hypot(vx, vy);
  const ux = vx / vl;
  const uy = vy / vl;

  /* -------- échelle : 1 cm = 50 unités -------- */
  const CM_U = 50;
  const growL = state.grow ? (still ? 5 : Math.min(5, Math.max(0, (e - 0.5) * 2.2))) : 0;

  const controls = interactive && isLab && (
    <div
      className={
        fill
          ? 'rounded-2xl border border-white/15 bg-slate-950/60 p-3.5 text-white shadow-lg backdrop-blur-md'
          : 'mt-3 rounded-2xl border border-blue-200 bg-blue-50/70 p-3.5 dark:border-blue-500/30 dark:bg-blue-500/10'
      }
    >
      <p className={`mb-2 text-sm font-bold ${fill ? 'text-white' : 'text-slate-800 dark:text-slate-100'}`}>Choisis le point</p>
      <div className="grid grid-cols-5 gap-2">
        {[1, 2, 3, 4, 5].map((i) => (
          <button
            key={i}
            type="button"
            onClick={() => pickPoint(i)}
            className={`rounded-xl py-2.5 text-[15px] font-black transition ${
              point === i ? 'bg-amber-400 text-slate-900' : fill ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-white text-slate-800 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-100'
            }`}
          >
            {M(i)}
          </button>
        ))}
      </div>
      <p className={`mt-2 text-xs font-bold ${fill ? 'text-white/70' : 'text-slate-500 dark:text-slate-400'}`}>
        {labTried >= 3 ? 'Bien ! Toujours tangent, toujours vers l’avant, plus court au sommet.' : `Essaie 3 autres points (${labTried}/3).`}
      </p>
    </div>
  );

  return (
    <div className={fill ? 'absolute inset-0' : undefined}>
      <div className={fill ? 'absolute inset-0' : 'relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-sky-300'}>
        <svg viewBox="0 0 400 300" className={`absolute inset-0 h-full w-full select-none ${fill ? 'overflow-visible' : ''}`} role="img" aria-label="Le vecteur-vitesse">
          {state.mode === 'cross' && (
            <g>
              <rect x={-3000} y={-3000} width={6400} height={6400} fill="#4D7C0F" />
              {Array.from({ length: 40 }, (_, k) => (
                <circle key={k} cx={(k * 97) % 420 - 10} cy={(k * 53) % 300} r={2.2} fill="#65A30D" />
              ))}
              {/* routes */}
              <rect x={-3000} y={126} width={6400} height={48} fill="#475569" />
              <rect x={176} y={-3000} width={48} height={6400} fill="#475569" />
              {Array.from({ length: 16 }, (_, k) => (
                <rect key={k} x={-20 + k * 30} y={149} width={14} height={2} fill="#F8FAFC" opacity={k * 30 - 20 > 160 && k * 30 - 20 < 226 ? 0 : 0.8} />
              ))}
              {Array.from({ length: 14 }, (_, k) => (
                <rect key={k} x={199} y={-40 + k * 30} width={2} height={14} fill="#F8FAFC" opacity={k * 30 - 40 > 110 && k * 30 - 40 < 176 ? 0 : 0.8} />
              ))}
              {(state.cars ?? []).map((id) => {
                const c = CARS[id];
                return (
                  <g key={id} className="sp2-pop">
                    <TopCar x={c.x} y={c.y} angle={c.angle} color={c.color} />
                    <Tag x={c.x + (id === 'c' ? 44 : 0)} y={c.y + (id === 'a' ? -20 : id === 'b' ? 34 : 4)} text="15 m/s" color={INK} fs={9.5} />
                    {state.arrows && <Arrow x={c.x + (id === 'c' ? 0 : c.dx > 0 ? 22 : -22)} y={c.y + (id === 'c' ? -14 : 0)} dx={c.dx * 0.9} dy={c.dy * 0.9} color={c.color === '#F59E0B' ? ORANGE : c.color === '#60A5FA' ? BLUE : RED} w={3.5} />}
                  </g>
                );
              })}
            </g>
          )}

          {(state.mode === 'curve' || isLab) && (
            <g>
              <Sky id="ve-sky" />
              <rect x={-3000} y={199} width={6400} height={16} fill="#BAE6FD" />
              <rect x={-3000} y={215} width={6400} height={10} fill="#65A30D" />
              <rect x={-3000} y={225} width={6400} height={3000} fill="#0B2A1A" />
              {/* la trajectoire (pointillés) et les positions */}
              <path d={`M${P[0][0]} ${P[0][1]} ${P.slice(1).map(([x, y]) => `L${x} ${y}`).join(' ')}`} fill="none" stroke="#FFFFFF" strokeWidth={1.2} strokeDasharray="3 4" opacity={0.75} />
              {P.map(([x, y], i) => (
                <g key={i}>
                  <circle cx={x} cy={y} r={4.5} fill={INK} stroke="#FFFFFF" strokeWidth={1.2} />
                  <text x={x + LBL[i][0]} y={y + LBL[i][1]} fontSize={9.5} fontWeight={900} fill={i === point && (stepN >= 1 || isLab) ? ORANGE : INK} textAnchor="middle">
                    {M(i)}
                  </text>
                </g>
              ))}
              <Tag x={200} y={244} text="sens du mouvement →" color={INK} fs={9.2} />

              {/* construction en Mᵢ */}
              {stepN >= 1 && !state.all && <circle cx={px2} cy={py2} r={9} fill="none" stroke="#F59E0B" strokeWidth={2.5} className="sp2-pulse" />}
              {stepN >= 2 && !state.all && (
                <g className="sp2-fade">
                  <line x1={P[point - 1][0]} y1={P[point - 1][1]} x2={P[point + 1][0]} y2={P[point + 1][1]} stroke={PURPLE} strokeWidth={1.8} strokeDasharray="5 3" />
                  {!isLab && <Tag x={(P[point - 1][0] + P[point + 1][0]) / 2 + 6} y={(P[point - 1][1] + P[point + 1][1]) / 2 + 20} text={`${M(point - 1)}${M(point + 1)}`} color={PURPLE} fs={9.2} />}
                </g>
              )}
              {stepN >= 3 && !state.all && <line x1={px2 - ux * 70} y1={py2 - uy * 70} x2={px2 + ux * 70} y2={py2 + uy * 70} stroke="#FDE047" strokeWidth={1.8} className="sp2-fade" />}
              {stepN >= 3 && !state.all && !isLab && <Tag x={px2 - ux * 62} y={py2 - uy * 62 - 10} text="tangente" color="#A16207" fs={9.2} />}
              {stepN >= 4 && !state.all && <Arrow x={px2} y={py2} dx={stepN >= 5 ? vx : ux * 30} dy={stepN >= 5 ? vy : uy * 30} color={GREEN} w={3.5} />}
              {stepN >= 5 && !state.all && <VecLabel x={px2 + vx + ux * 12} y={Math.min(206, py2 + vy + uy * 12 + 4)} i={point} color={GREEN} />}

              {state.all &&
                [1, 2, 3, 4, 5].map((i) => {
                  const [ax, ay] = vec(i);
                  return <Arrow key={i} x={P[i][0]} y={P[i][1]} dx={ax} dy={ay} color={GREEN} w={3} />;
                })}

              {/* les 4 caractéristiques */}
              {!state.all && stepN >= 1 && (
                <g>
                  <Chip x={20} y={18} n={1} text={`Origine : le point ${M(point)}`} on={stepN >= 1} />
                  <Chip x={204} y={18} n={2} text="Direction : la tangente" on={stepN >= 3} />
                  <Chip x={20} y={46} n={3} text="Sens : celui du mouvement" on={stepN >= 4} />
                  <Chip x={204} y={46} n={4} text={`Norme : la valeur v${sub(point)}`} on={stepN >= 5} />
                </g>
              )}
            </g>
          )}

          {state.mode === 'scale' && (
            <g>
              <rect x={-3000} y={-3000} width={6400} height={6400} fill="#FFFFFF" />
              {Array.from({ length: 60 }, (_, k) => (
                <line key={`h${k}`} x1={-3000} y1={-200 + k * 10} x2={3400} y2={-200 + k * 10} stroke="#DBEAFE" strokeWidth={k % 5 ? 0.5 : 1} />
              ))}
              {Array.from({ length: 80 }, (_, k) => (
                <line key={`v${k}`} x1={-200 + k * 10} y1={-3000} x2={-200 + k * 10} y2={3400} stroke="#DBEAFE" strokeWidth={k % 5 ? 0.5 : 1} />
              ))}
              <rect x={-3000} y={262} width={6400} height={3000} fill="#0B2A1A" />
              {/* légende de l'échelle */}
              <g>
                <line x1={60} y1={86} x2={60 + CM_U} y2={86} stroke={BLUE} strokeWidth={3} />
                <line x1={60} y1={80} x2={60} y2={92} stroke={BLUE} strokeWidth={2} />
                <line x1={60 + CM_U} y1={80} x2={60 + CM_U} y2={92} stroke={BLUE} strokeWidth={2} />
                <text x={60 + CM_U / 2} y={76} fontSize={10} fontWeight={900} fill={BLUE} textAnchor="middle">
                  1 cm
                </text>
                <text x={60 + CM_U + 10} y={90} fontSize={10.5} fontWeight={900} fill={GREEN}>
                  ↔ 0,5 m/s
                </text>
              </g>
              {/* le point M₂ et la flèche */}
              <circle cx={60} cy={160} r={5} fill={INK} />
              <text x={56} y={182} fontSize={11} fontWeight={900} fill={ORANGE} textAnchor="middle">
                M₂
              </text>
              {growL > 0.05 && <Arrow x={60} y={160} dx={growL * CM_U} dy={0} color={GREEN} w={4} pop={false} />}
              {growL >= 5 && <VecLabel x={60 + 2.5 * CM_U} y={146} i={2} color={GREEN} fs={15} />}
              {/* règle graduée */}
              <rect x={50} y={196} width={5 * CM_U + 20} height={30} rx={3} fill="#FDE68A" stroke="#CA8A04" strokeWidth={1} />
              {Array.from({ length: 6 }, (_, k) => (
                <g key={k}>
                  <line x1={60 + k * CM_U} y1={196} x2={60 + k * CM_U} y2={206} stroke={INK} strokeWidth={1.2} />
                  <text x={60 + k * CM_U} y={217} fontSize={8.7} fontWeight={900} fill={INK} textAnchor="middle">
                    {k} cm
                  </text>
                  {k > 0 && (
                    <text x={60 + k * CM_U} y={242} fontSize={9.2} fontWeight={900} fill={k <= growL + 0.01 ? GREEN : '#94A3B8'} textAnchor="middle">
                      {(k * 0.5).toFixed(1).replace('.', ',')} m/s
                    </text>
                  )}
                </g>
              ))}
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
