/**
 * Les mouvements rectilignes variés (2nde C, leçon 1 « Le mouvement », mini-leçon 11). Cinq décors :
 *  - « road » : le taxi sur une route droite ; il démarre au feu vert (accéléré : écarts 2, 6, 10, 14, 18 m) ou freine
 *    au feu rouge (ralenti : 18, 14, 10, 6, 2 m) ; marques chaque seconde et vecteur-vitesse qui s'allonge ou raccourcit ;
 *  - « compare » : trois bandes (uniforme, accéléré, ralenti) avec leurs flèches ;
 *  - « fall » : à la verticale, une bille qui tombe (accélérée) et une balle lancée vers le haut (ralentie en montant) ;
 *  - « record » : l'enregistrement du cours (τ = 40 ms ; 5,0 / 3,8 / 2,6 / 1,4 cm) → ralenti, v₂ = 0,80 m/s ;
 *  - « lab » : l'élève choisit le mouvement du taxi (accélère, constant, freine).
 */
import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { StageProps } from '../types';
import { Car, Formula, Sky, Tag, type Part } from './SpeedStage';
import { textW } from './measure';

type Motion = 'accel' | 'uniform' | 'decel';

export interface VariedState {
  mode: 'road' | 'compare' | 'fall' | 'record' | 'lab';
  /** road : comment roule le taxi. */
  motion?: Motion;
  /** road : les marques de chaque seconde (et les écarts). */
  marks?: boolean;
  /** road : le vecteur-vitesse à chaque marque. */
  vectors?: boolean;
  /** fall : la bille qui tombe seule, ou aussi la balle lancée vers le haut. */
  fall?: 'drop' | 'both';
  /** record : jusqu'où va l'exercice. */
  step?: 'gaps' | 'verdict' | 'v2';
  card?: 'question' | 'accel' | 'decel' | 'tau' | 'v2';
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
const sub = (i: number) => String.fromCharCode(0x2080 + i);
const M = (i: number) => `M${sub(i)}`;

/** Position (m) et vitesse (m/s) du taxi à la date t (0 → 5 s) : 50 m en 5 s dans les trois cas. */
const posAt = (m: Motion, t: number) => (m === 'accel' ? 2 * t * t : m === 'decel' ? 20 * t - 2 * t * t : 10 * t);
const velAt = (m: Motion, t: number) => (m === 'accel' ? 4 * t : m === 'decel' ? 20 - 4 * t : 10);

const cardParts = (card: NonNullable<VariedState['card']>): Part[] | string => {
  switch (card) {
    case 'question':
      return 'Tout droit… mais pas toujours à la même vitesse';
    case 'accel':
      return [T('Rectiligne', BLUE), T(' + '), T('vitesse qui augmente', GREEN), T(' = accéléré')];
    case 'decel':
      return [T('Rectiligne', BLUE), T(' + '), T('vitesse qui diminue', RED), T(' = ralenti')];
    case 'tau':
      return [T('τ = 40 ms', ORANGE), T(' entre deux points')];
    case 'v2':
      return [T('v₂ = '), { frac: ['0,064 m', '0,080 s'], cn: BLUE, cd: ORANGE }, T(' = '), T('0,80 m/s', GREEN)];
  }
};

const Card: React.FC<{ card: NonNullable<VariedState['card']> }> = ({ card }) => {
  const parts = cardParts(card);
  const isText = typeof parts === 'string';
  const hasFrac = !isText && parts.some((p) => 'frac' in p);
  const w = (isText ? textW(parts, 14) : parts.reduce((s, p) => s + ('frac' in p ? textW(p.frac[0], 13.6) + 8 : 't' in p ? textW(p.t, 15) : 0), 0)) + 34;
  return (
    <g className="sp2-pop">
      <rect x={200 - w / 2} y={6} width={w} height={hasFrac ? 50 : 38} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      {isText ? (
        <text x={200} y={30} fontSize={14} fontWeight={900} fill={INK} textAnchor="middle">
          {parts}
        </text>
      ) : (
        <Formula parts={parts} x={200} y={hasFrac ? 36 : 31} fs={15} />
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

const Bracket: React.FC<{ x1: number; x2: number; y: number; color: string; text: string; down?: boolean; fs?: number }> = ({ x1, x2, y, color, text, down, fs = 8.5 }) => {
  const d = down ? 5 : -5;
  return (
    <g>
      <path d={`M${x1 + 1} ${y - d} L${x1 + 1} ${y} L${x2 - 1} ${y} L${x2 - 1} ${y - d}`} fill="none" stroke={color} strokeWidth={1.3} />
      <text x={(x1 + x2) / 2} y={down ? y + fs + 3 : y - 4} fontSize={fs} fontWeight={900} fill={color} textAnchor="middle">
        {text}
      </text>
    </g>
  );
};

const Tree: React.FC<{ x: number; s?: number }> = ({ x, s = 1 }) => (
  <g transform={`translate(${x} 168) scale(${s})`}>
    <rect x={-2} y={-12} width={4} height={12} fill="#713F12" />
    <circle cx={0} cy={-18} r={9} fill="#166534" />
    <circle cx={-5} cy={-13} r={6} fill="#15803D" />
  </g>
);

const Light: React.FC<{ x: number; red: boolean }> = ({ x, red }) => (
  <g>
    <rect x={x - 1.5} y={148} width={3} height={54} fill="#475569" />
    <rect x={x - 7} y={122} width={14} height={30} rx={3} fill={INK} />
    <circle cx={x} cy={130} r={4.2} fill={red ? '#EF4444' : '#450A0A'} />
    <circle cx={x} cy={143} r={4.2} fill={red ? '#052E16' : '#22C55E'} />
    <circle cx={x} cy={red ? 130 : 143} r={8} fill={red ? '#EF4444' : '#22C55E'} opacity={0.25} />
  </g>
);

/* ---- road : 6 unités par mètre, départ en x = 40 ---- */
const R_X0 = 40;
const R_U = 6;
const R_V = 2.4;

/* ---- compare : trois bandes ---- */
const STRIP_TOP = [-8, 64, 136];
const STRIPS = [
  { name: 'Uniforme', tail: 'la flèche ne change pas', color: BLUE, x: (k: number) => 74 + 50 * k, v: () => 24 },
  { name: 'Accéléré', tail: 'la flèche s’allonge', color: GREEN, x: (k: number) => 74 + 20 * k + 6 * k * k, v: (k: number) => 8 + 6 * k },
  { name: 'Ralenti', tail: 'la flèche raccourcit', color: RED, x: (k: number) => 324 - 20 * (5 - k) - 6 * (5 - k) * (5 - k), v: (k: number) => 8 + 6 * (5 - k) },
] as const;

/* ---- fall ---- */
const DROP = Array.from({ length: 6 }, (_, k) => 34 + 14 * k + 5 * k * k);
const UP = Array.from({ length: 6 }, (_, k) => 230 - (64 * k - 5 * k * k));

/* ---- record : 24 unités par cm ---- */
const REC_CM = [0, 5.0, 8.8, 11.4, 12.8];
const REC_GAPS = ['5,0 cm', '3,8 cm', '2,6 cm', '1,4 cm'];
const REC_X0 = 46;
const REC_U = 24;
const REC_Y = 150;
const recX = (i: number) => REC_X0 + REC_U * REC_CM[i];

const RecapCard: React.FC = () => (
  <g className="sp2-fade">
    <rect x={14} y={8} width={372} height={284} rx={18} fill="#FFFFFF" />
    <text x={200} y={34} fontSize={15} fontWeight={900} fill={INK} textAnchor="middle">
      À retenir : les mouvements rectilignes
    </text>
    {[
      ['Uniforme', 'écarts égaux, la flèche ne change pas', BLUE, [24, 24, 24]],
      ['Accéléré', 'écarts qui grandissent, la flèche s’allonge', GREEN, [8, 18, 28]],
      ['Ralenti', 'écarts qui rétrécissent, la flèche raccourcit', RED, [28, 18, 8]],
    ].map(([a, b, c, ls], k) => (
      <g key={a as string}>
        <rect x={28} y={48 + k * 52} width={344} height={44} rx={10} fill={k % 2 ? '#F8FAFC' : '#EFF6FF'} />
        <text x={40} y={66 + k * 52} fontSize={11.5} fontWeight={900} fill={c as string}>
          {a as string}
        </text>
        <text x={40} y={82 + k * 52} fontSize={10} fontWeight={700} fill="#475569">
          {b as string}
        </text>
        {(ls as number[]).map((l, j) => (
          <Arrow key={j} x={292 + j * 26 - (l - 24) / 2} y={70 + k * 52} dx={l * 0.8} dy={0} color={c as string} w={2.2} />
        ))}
      </g>
    ))}
    <rect x={28} y={210} width={344} height={70} rx={12} fill="#F5F3FF" stroke={PURPLE} strokeWidth={1.2} />
    <text x={200} y={236} fontSize={11.5} fontWeight={900} fill={PURPLE} textAnchor="middle">
      Sur une droite : direction et sens ne changent pas
    </text>
    <text x={200} y={258} fontSize={11} fontWeight={800} fill="#475569" textAnchor="middle">
      seule la valeur de la vitesse varie (la longueur de la flèche)
    </text>
  </g>
);

/* ------------------------------------------------------------------ Scène */

const LAB_BTNS: [Motion, string][] = [
  ['accel', 'Il accélère'],
  ['uniform', 'Constant'],
  ['decel', 'Il freine'],
];

export const VariedStage: React.FC<StageProps<VariedState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const [now, setNow] = useState(0);
  const [sceneStart, setSceneStart] = useState<{ scene: number; t: number }>({ scene: sceneIndex, t: 0 });
  const [lab, setLab] = useState<{ scene: number; m: Motion; t0: number; tried: Motion[] }>({ scene: -1, m: 'accel', t0: 0, tried: [] });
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
  const labTried = labOn ? lab.tried.length : 0;
  const pick = (m: Motion) => {
    const tried = new Set(labOn ? lab.tried : []);
    tried.add(m);
    setLab({ scene: sceneIndex, m, t0: now, tried: [...tried] });
    if (tried.size >= 3 && !doneSent.current) {
      doneSent.current = true;
      onInteractiveDone();
    }
  };

  /* -------- road / lab -------- */
  const motion: Motion = isLab ? (labOn ? lab.m : 'accel') : (state.motion ?? 'accel');
  const showRoadLab = isLab && labOn;
  const re = isLab ? (labOn ? now - lab.t0 : -1) : e;
  const roadT = still ? 5 : re < 0 ? 0 : Math.min(5, (re % 7.5) - 0.3 < 0 ? 0 : (re % 7.5) - 0.3);
  const carX = R_X0 + R_U * posAt(motion, roadT);
  const withMarks = isLab ? showRoadLab : !!(state.marks || state.vectors);
  const withVec = isLab ? showRoadLab : !!state.vectors;
  const marksN = withMarks ? Math.min(5, Math.floor(roadT + 1e-6)) : -1;

  /* -------- fall -------- */
  const fallN = still ? 6 : Math.min(6, Math.floor(Math.max(0, e - 0.3) / 0.55) + 1);
  const upN = state.fall === 'both' ? (still ? 6 : Math.min(6, Math.floor(Math.max(0, e - 0.6) / 0.55) + 1)) : 0;

  /* -------- record -------- */
  const rstep = state.step ?? 'gaps';
  const rN = rstep === 'gaps' ? (still ? 4 : Math.min(4, Math.floor(Math.max(0, e - 0.5) / 0.7) + 1)) : 4;

  const controls = interactive && isLab && (
    <div
      className={
        fill
          ? 'rounded-2xl border border-white/15 bg-slate-950/60 p-3.5 text-white shadow-lg backdrop-blur-md'
          : 'mt-3 rounded-2xl border border-blue-200 bg-blue-50/70 p-3.5 dark:border-blue-500/30 dark:bg-blue-500/10'
      }
    >
      <p className={`mb-2 text-sm font-bold ${fill ? 'text-white' : 'text-slate-800 dark:text-slate-100'}`}>Choisis comment roule le taxi</p>
      <div className="grid grid-cols-3 gap-2">
        {LAB_BTNS.map(([m, label]) => (
          <button
            key={m}
            type="button"
            onClick={() => pick(m)}
            className={`rounded-xl py-2.5 text-[14px] font-black transition ${
              labOn && lab.m === m ? 'bg-amber-400 text-slate-900' : fill ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-white text-slate-800 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-100'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <p className={`mt-2 text-xs font-bold ${fill ? 'text-white/70' : 'text-slate-500 dark:text-slate-400'}`}>
        {labTried >= 3 ? 'Bien ! Mêmes 50 m en 5 s, mais pas les mêmes écarts ni les mêmes flèches.' : `Essaie les 3 (${labTried}/3), et regarde les écarts et les flèches.`}
      </p>
    </div>
  );

  return (
    <div className={fill ? 'absolute inset-0' : undefined}>
      <div className={fill ? 'absolute inset-0' : 'relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-sky-300'}>
        <svg viewBox="0 0 400 300" className={`absolute inset-0 h-full w-full select-none ${fill ? 'overflow-visible' : ''}`} role="img" aria-label="Les mouvements rectilignes variés">
          {(state.mode === 'road' || isLab) && (
            <g>
              <Sky id="va-sky" />
              <rect x={-3000} y={165} width={6400} height={36} fill="#4D7C0F" />
              <Tree x={110} s={0.8} />
              <Tree x={235} />
              <Tree x={300} s={0.9} />
              {!isLab && motion === 'accel' && <Light x={22} red={false} />}
              {!isLab && motion === 'decel' && <Light x={362} red />}
              <rect x={-3000} y={200} width={6400} height={46} fill="#475569" />
              <rect x={-3000} y={201} width={6400} height={2} fill="#F8FAFC" opacity={0.8} />
              {Array.from({ length: 16 }, (_, k) => (
                <rect key={k} x={-10 + k * 30} y={222} width={14} height={2} fill="#F8FAFC" opacity={0.5} />
              ))}
              {!isLab && motion === 'decel' && <rect x={344} y={203} width={4} height={43} fill="#F8FAFC" />}
              <rect x={-3000} y={246} width={6400} height={3000} fill="#0B2A1A" />

              {marksN >= 0 &&
                Array.from({ length: marksN + 1 }, (_, k) => {
                  const x = R_X0 + R_U * posAt(motion, k);
                  const px = R_X0 + R_U * posAt(motion, k - 1);
                  return (
                    <g key={k}>
                      <circle cx={x} cy={240} r={3.2} fill="#FDE047" stroke={INK} strokeWidth={1} />
                      <text x={x} y={k % 2 ? 274 : 262} fontSize={9.2} fontWeight={900} fill="#F8FAFC" textAnchor="middle">
                        {k} s
                      </text>
                      {k > 0 && <Bracket x1={px} x2={x} y={190} color="#FFFFFF" text={`${posAt(motion, k) - posAt(motion, k - 1)} m`} fs={9.2} />}
                      {withVec && <Arrow x={x} y={240} dx={R_V * velAt(motion, k)} dy={0} color="#4ADE80" w={2.6} />}
                    </g>
                  );
                })}
              {withVec && marksN >= 5 && (
                <Tag
                  x={200}
                  y={294}
                  text={motion === 'accel' ? 'la flèche s’allonge : de 0 à 20 m/s' : motion === 'decel' ? 'la flèche raccourcit : de 20 m/s à 0' : 'la flèche ne change pas : 10 m/s'}
                  color={motion === 'accel' ? GREEN : motion === 'decel' ? RED : BLUE}
                  fs={9.2}
                />
              )}

              {(!isLab || showRoadLab) && <Car x={carX} bottom={232} />}
              {isLab && !showRoadLab && <Tag x={200} y={120} text="Choisis un mouvement en bas" color={INK} fs={10} />}
            </g>
          )}

          {state.mode === 'compare' && (
            <g>
              <rect x={-3000} y={-3000} width={6400} height={6400} fill="#0F172A" />
              {STRIPS.map((s, k) => {
                const top = STRIP_TOP[k];
                return (
                  <g key={s.name}>
                    <rect x={14} y={top} width={372} height={66} rx={12} fill="#FFFFFF" />
                    <text x={28} y={top + 20} fontSize={11} fontWeight={900} fill={s.color}>
                      {s.name}
                      <tspan fill="#475569" fontWeight={800}>
                        {' : '}
                        {s.tail}
                      </tspan>
                    </text>
                    <line x1={50} y1={top + 46} x2={360} y2={top + 46} stroke="#CBD5E1" strokeWidth={1} strokeDasharray="3 3" />
                    {Array.from({ length: 6 }, (_, i) => (
                      <g key={i}>
                        <circle cx={s.x(i)} cy={top + 46} r={4} fill={INK} />
                        <Arrow x={s.x(i)} y={top + 46} dx={s.v(i)} dy={0} color={s.color} w={2.4} />
                      </g>
                    ))}
                  </g>
                );
              })}
            </g>
          )}

          {state.mode === 'fall' && (
            <g>
              <Sky id="va-sky2" />
              <rect x={-3000} y={199} width={6400} height={64} fill="#BAE6FD" />
              <rect x={-3000} y={262} width={6400} height={3000} fill="#4D7C0F" />
              {/* balcon d'où l'on lâche la bille */}
              <rect x={60} y={18} width={60} height={8} rx={2} fill="#78350F" />
              <rect x={-3000} y={18} width={3060} height={3000} fill="#F5F5F4" />
              {Array.from({ length: 12 }, (_, k) => (
                <rect key={k} x={10} y={40 + k * 18} width={36} height={10} rx={2} fill="#D6D3D1" />
              ))}
              {/* chute */}
              {Array.from({ length: fallN }, (_, k) => (
                <g key={k} opacity={k === fallN - 1 ? 1 : 0.55}>
                  <circle cx={130} cy={DROP[k]} r={6} fill="#F97316" stroke={INK} strokeWidth={1} />
                  <Arrow x={142} y={DROP[k]} dx={0} dy={0.6 * (14 + 10 * k)} color={GREEN} w={2.4} />
                </g>
              ))}
              {fallN >= 6 && <Tag x={130} y={284} text="chute : accéléré" color={GREEN} fs={9.2} />}
              {/* montée */}
              {state.fall === 'both' &&
                Array.from({ length: upN }, (_, k) => (
                  <g key={k} opacity={k === upN - 1 ? 1 : 0.55}>
                    <circle cx={280} cy={UP[k]} r={6} fill="#60A5FA" stroke={INK} strokeWidth={1} />
                    <Arrow x={292} y={UP[k]} dx={0} dy={-0.6 * (64 - 10 * k)} color={RED} w={2.4} />
                  </g>
                ))}
              {state.fall === 'both' && upN >= 6 && (
                <g>
                  <Tag x={280} y={284} text="montée : ralenti" color={RED} fs={9.2} />
                </g>
              )}
            </g>
          )}

          {state.mode === 'record' && (
            <g>
              <rect x={-3000} y={-3000} width={6400} height={6400} fill="#1E293B" />
              <rect x={14} y={70} width={372} height={150} rx={6} fill="#FFFBEB" />
              {REC_CM.map((_, i) => (
                <g key={i}>
                  <circle cx={recX(i)} cy={REC_Y} r={4} fill={i === 2 && rstep === 'v2' ? ORANGE : INK} />
                  <text x={recX(i)} y={REC_Y + 18} fontSize={10} fontWeight={900} fill={i === 2 && rstep === 'v2' ? ORANGE : INK} textAnchor="middle">
                    {M(i)}
                  </text>
                </g>
              ))}
              {Array.from({ length: rN }, (_, k) => (
                <g key={k} className={still ? undefined : 'sp2-fade'}>
                  <Bracket x1={recX(k)} x2={recX(k + 1)} y={REC_Y - 14} color={rstep === 'verdict' ? RED : BLUE} text={REC_GAPS[k]} fs={9.2} />
                </g>
              ))}
              {rstep === 'verdict' && <Tag x={200} y={206} text="5,0 > 3,8 > 2,6 > 1,4 : les écarts diminuent → ralenti" color={RED} fs={9.2} />}
              {rstep === 'v2' && (
                <g className="sp2-fade">
                  <Bracket x1={recX(1)} x2={recX(3)} y={REC_Y + 28} color={PURPLE} text="M₁M₃ = 3,8 + 2,6 = 6,4 cm" down fs={9.2} />
                  <Tag x={200} y={92} text="durée de M₁ à M₃ : 2τ = 80 ms = 0,080 s" color={ORANGE} fs={9.2} />
                </g>
              )}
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
