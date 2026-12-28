/**
 * La chronophotographie (2nde C, leçon 1 « Le mouvement », mini-leçon 7). Trois décors :
 *  - « studio » : une pièce dans le noir, l'appareil photo ouvert, une lampe qui lance un éclair toutes les τ ;
 *    à chaque éclair, la balle qui roule sur le rail s'imprime sur la photo (M0, M1, M2…) ; τ entre deux points,
 *    2τ de M1 à M3 ;
 *  - « compare » : trois photos l'une sous l'autre (écarts égaux, croissants, décroissants) ;
 *  - « lab » : l'élève choisit comment roule la balle et regarde la photo se faire.
 */
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import type { StageProps } from '../types';
import { Formula, Tag, type Part } from './SpeedStage';
import { textW } from './measure';

export type Motion = 'uniform' | 'accel' | 'decel';

export interface ChronoState {
  mode: 'studio' | 'compare' | 'lab';
  motion?: Motion;
  /** studio : balle au départ (ready), photo en cours (play), photo finie (done). */
  run?: 'ready' | 'play' | 'done';
  /** studio : la pièce est dans le noir (sinon éclairée, pour voir le matériel). */
  dark?: boolean;
  /** studio : noms M0, M1… sous les points. */
  labels?: boolean;
  /** studio : un « τ » entre chaque point. */
  tau?: boolean;
  /** studio : l'accolade 2τ de M1 à M3. */
  twoTau?: boolean;
  /** studio : on met en valeur les écarts (flèches entre points). */
  gaps?: boolean;
  /** compare : les photos montrées, et celle mise en valeur. */
  strips?: Motion[];
  highlight?: Motion;
  card?: 'tau' | 'twotau' | 'ex' | 'quest';
  focus?: 'lamp' | 'camera';
  overlay?: 'recap';
}

/* ------------------------------------------------------------------ Constantes */

const GREEN = '#16A34A';
const ORANGE = '#EA580C';
const PURPLE = '#7C3AED';
const INK = '#0F172A';
const BALL = '#FDE68A';
const STILL_E = 30;

const N = 6; // 6 intervalles : M0 … M6
const FLASH = 0.55; // secondes réelles entre deux éclairs
const X0 = 52;
const RAIL_Y = 176;
const BALL_R = 7.5;

/** Position (en unités du dessin, à partir de X0) au temps u (en nombre de τ). */
const posAt = (m: Motion, u: number) => {
  const v = Math.min(Math.max(u, 0), N);
  if (m === 'uniform') return 48 * v;
  if (m === 'accel') return 14 * v + 6 * v * v;
  return 86 * v - 6 * v * v;
};
const pts = (m: Motion) => Array.from({ length: N + 1 }, (_, i) => X0 + posAt(m, i));

const MOTION_TEXT: Record<Motion, { name: string; hint: string; color: string }> = {
  uniform: { name: 'uniforme', hint: 'écarts égaux', color: GREEN },
  accel: { name: 'accéléré', hint: 'écarts qui grandissent', color: ORANGE },
  decel: { name: 'ralenti', hint: 'écarts qui rétrécissent', color: PURPLE },
};

const T: (t: string, c?: string) => Part = (t, c) => ({ t, c });

const cardParts = (card: NonNullable<ChronoState['card']>): Part[] | string => {
  switch (card) {
    case 'tau':
      return [T('M₂ → M₃ : '), T('Δt = τ', ORANGE)];
    case 'twotau':
      return [T('M₁ → M₃ : '), T('Δt = 2τ', ORANGE)];
    case 'ex':
      return [T('2τ = 2 × 40 ms = '), T('80 ms', ORANGE)];
    case 'quest':
      return 'Comment roule la balle ?';
  }
};

const Card: React.FC<{ card: NonNullable<ChronoState['card']> }> = ({ card }) => {
  const parts = cardParts(card);
  const isText = typeof parts === 'string';
  const w = (isText ? textW(parts, 15) : parts.reduce((s, p) => s + ('t' in p ? textW(p.t, 16) : 0), 0)) + 34;
  return (
    <g className="sp2-pop">
      <rect x={200 - w / 2} y={8} width={w} height={38} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      {isText ? (
        <text x={200} y={32} fontSize={15} fontWeight={900} fill={INK} textAnchor="middle">
          {parts}
        </text>
      ) : (
        <Formula parts={parts} x={200} y={33} fs={16} />
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Dessins */

const Ghost: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = BALL_R }) => (
  <g>
    <circle cx={x} cy={y} r={r * 2} fill="url(#ch-glow)" />
    <circle cx={x} cy={y} r={r} fill={BALL} />
    <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.32} fill="#FFFFFF" opacity={0.85} />
  </g>
);

const Lamp: React.FC<{ flash: number }> = ({ flash }) => (
  <g>
    <rect x={34} y={20} width={4} height={30} fill="#64748B" />
    <path d="M22 50 h28 l-5 18 h-18 Z" fill="#475569" stroke="#94A3B8" strokeWidth={1.2} />
    <ellipse cx={36} cy={68} rx={9} ry={3} fill={flash > 0 ? '#FFFFFF' : '#CBD5E1'} />
    {flash > 0 &&
      [-50, -25, 0, 25, 50].map((a) => {
        const r = (((90 + a) * Math.PI) / 180);
        return <line key={a} x1={36 + 12 * Math.cos(r)} y1={70 + 12 * Math.sin(r)} x2={36 + 34 * Math.cos(r)} y2={70 + 34 * Math.sin(r)} stroke="#FFFFFF" strokeWidth={2.5} strokeLinecap="round" opacity={flash} />;
      })}
  </g>
);

const Camera: React.FC = () => (
  <g>
    <rect x={318} y={20} width={4} height={22} fill="#64748B" />
    <rect x={296} y={40} width={50} height={30} rx={5} fill="#1E293B" stroke="#94A3B8" strokeWidth={1.4} />
    <rect x={300} y={36} width={14} height={6} rx={2} fill="#334155" />
    <circle cx={321} cy={70} r={11} fill="#0F172A" stroke="#94A3B8" strokeWidth={2} />
    <circle cx={321} cy={70} r={5} fill="#38BDF8" opacity={0.6} />
    <circle cx={339} cy={47} r={2.2} fill="#EF4444" />
  </g>
);

/** Une photo (bande noire bordée de blanc) avec les 7 positions d'un mouvement. */
const Strip: React.FC<{ y: number; m: Motion; on: boolean }> = ({ y, m, on }) => {
  const info = MOTION_TEXT[m];
  return (
    <g className="sp2-pop">
      <rect x={30} y={y} width={340} height={42} rx={4} fill="#F8FAFC" stroke={on ? '#FACC15' : '#E2E8F0'} strokeWidth={on ? 3 : 1} />
      <rect x={36} y={y + 6} width={328} height={30} fill="#0B1120" />
      {pts(m).map((x, i) => (
        <Ghost key={i} x={x - 2} y={y + 21} r={6} />
      ))}
      <Tag x={30 + textW(info.name, 9.5) / 2 + 7} y={y - 5} text={info.name} color={info.color} fs={9.5} />
      {on && (
        <text x={370} y={y - 5} fontSize={9.5} fontWeight={900} fill="#FDE047" textAnchor="end">
          {info.hint}
        </text>
      )}
    </g>
  );
};

/** Flèches d'écart entre points successifs, sous le rail. */
const Gaps: React.FC<{ xs: number[]; y: number; color: string }> = ({ xs, y, color }) => (
  <g className="sp2-fade">
    {xs.slice(1).map((x, k) => {
      const a = xs[k] + 2;
      const b = x - 2;
      return (
        <g key={k}>
          <line x1={a} y1={y} x2={b} y2={y} stroke={color} strokeWidth={2} />
          <path d={`M${b} ${y} l-5 -3 v6 Z`} fill={color} />
          <path d={`M${a} ${y} l5 -3 v6 Z`} fill={color} />
        </g>
      );
    })}
  </g>
);

const RecapCard: React.FC = () => (
  <g className="sp2-fade">
    <rect x={14} y={8} width={372} height={284} rx={18} fill="#FFFFFF" />
    <text x={200} y={32} fontSize={15} fontWeight={900} fill={INK} textAnchor="middle">
      À retenir
    </text>
    <text x={200} y={52} fontSize={10.5} fontWeight={800} fill="#475569" textAnchor="middle">
      Des éclairs réguliers : une position toutes les τ
    </text>
    {[
      { a: 'deux points qui se suivent', f: [T('Δt = τ', ORANGE)] },
      { a: 'de M₁ à M₃', f: [T('Δt = 2τ', ORANGE)] },
    ].map((r, i) => (
      <g key={r.a}>
        <rect x={28 + i * 176} y={62} width={168} height={56} rx={12} fill="#FFF7ED" />
        <text x={112 + i * 176} y={80} fontSize={10} fontWeight={800} fill="#64748B" textAnchor="middle">
          {r.a}
        </text>
        <Formula parts={r.f} x={112 + i * 176} y={106} fs={19} />
      </g>
    ))}
    {(['uniform', 'accel', 'decel'] as Motion[]).map((m, i) => {
      const info = MOTION_TEXT[m];
      const y = 132 + i * 52;
      return (
        <g key={m}>
          <rect x={28} y={y} width={344} height={44} rx={10} fill="#F8FAFC" />
          <rect x={36} y={y + 8} width={150} height={28} rx={4} fill="#0B1120" />
          {pts(m).map((x, k) => (
            <circle key={k} cx={42 + (x - X0) * 0.46} cy={y + 22} r={3.2} fill={BALL} />
          ))}
          <text x={198} y={y + 19} fontSize={11} fontWeight={900} fill={info.color}>
            {info.hint}
          </text>
          <text x={198} y={y + 35} fontSize={10} fontWeight={800} fill="#475569">
            mouvement {info.name}
          </text>
        </g>
      );
    })}
  </g>
);

/* ------------------------------------------------------------------ Scène */

export const ChronoStage: React.FC<StageProps<ChronoState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const [now, setNow] = useState(0);
  const [sceneStart, setSceneStart] = useState<{ scene: number; t: number }>({ scene: sceneIndex, t: 0 });
  const [lab, setLab] = useState<{ scene: number; motion: Motion; at: number; tried: Motion[] }>({ scene: -1, motion: 'uniform', at: 0, tried: [] });

  useEffect(() => {
    if (still) return;
    const t0 = performance.now();
    const id = window.setInterval(() => setNow((performance.now() - t0) / 1000), 33);
    return () => window.clearInterval(id);
  }, [still]);
  if (sceneStart.scene !== sceneIndex) setSceneStart({ scene: sceneIndex, t: now });
  const e = still ? STILL_E : sceneStart.scene === sceneIndex ? now - sceneStart.t : 0;

  const labOn = lab.scene === sceneIndex;
  const labTried = labOn ? lab.tried.length : 0;
  const pickMotion = (m: Motion) => {
    const tried = new Set(labOn ? lab.tried : []);
    const before = tried.size;
    tried.add(m);
    setLab({ scene: sceneIndex, motion: m, at: now, tried: [...tried] });
    if (tried.size >= 3 && before < 3) onInteractiveDone();
  };

  /* -------- la photo en cours -------- */
  const isLab = state.mode === 'lab';
  const motion: Motion = isLab ? (labOn ? lab.motion : 'uniform') : (state.motion ?? 'uniform');
  const run = isLab ? (labOn ? 'play' : 'ready') : (state.run ?? 'ready');
  const since = isLab ? (still ? STILL_E : now - lab.at) : e;
  // un petit temps avant le premier éclair, puis un éclair toutes les FLASH secondes
  const u = run === 'play' ? Math.min(N, Math.max(0, (since - 0.6) / FLASH)) : run === 'done' ? N : 0;
  const shots = run === 'ready' ? 0 : run === 'done' ? N + 1 : since < 0.6 ? 0 : Math.floor(u + 1e-6) + 1;
  const uRaw = (since - 0.6) / FLASH; // sans plafond : après le dernier éclair, plus d'éclair
  const flashFrac = uRaw - Math.floor(uRaw + 1e-6);
  const flash = still || run !== 'play' || uRaw < 0 || uRaw > N + 0.3 ? 0 : Math.max(0, 1 - flashFrac / 0.3);
  const xs = pts(motion);
  const ballX = X0 + posAt(motion, u);
  const dark = isLab || state.dark;
  const ballY = RAIL_Y - BALL_R;

  const controls = interactive && isLab && (
    <div
      className={
        fill
          ? 'rounded-2xl border border-white/15 bg-slate-950/60 p-3.5 text-white shadow-lg backdrop-blur-md'
          : 'mt-3 rounded-2xl border border-blue-200 bg-blue-50/70 p-3.5 dark:border-blue-500/30 dark:bg-blue-500/10'
      }
    >
      <p className={`mb-2 text-sm font-bold ${fill ? 'text-white' : 'text-slate-800 dark:text-slate-100'}`}>Comment roule la balle ?</p>
      <div className="grid grid-cols-3 gap-2">
        {(
          [
            ['uniform', 'Vitesse constante'],
            ['accel', 'Elle accélère'],
            ['decel', 'Elle freine'],
          ] as const
        ).map(([m, label]) => {
          const on = labOn && lab.motion === m;
          return (
            <button
              key={m}
              type="button"
              onClick={() => pickMotion(m)}
              className={`rounded-xl px-2 py-2.5 text-[13px] font-black transition ${
                on ? 'bg-amber-400 text-slate-900' : fill ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-white text-slate-800 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-100'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
      <p className={`mt-2 text-xs font-bold ${fill ? 'text-white/70' : 'text-slate-500 dark:text-slate-400'}`}>
        {labTried >= 3 ? 'Bien ! Les écarts te disent comment la balle roule.' : `Essaie les 3 (${labTried}/3), et regarde les écarts entre les points.`}
      </p>
    </div>
  );

  return (
    <div className={fill ? 'absolute inset-0' : undefined}>
      <div className={fill ? 'absolute inset-0' : 'relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-900'}>
        <svg viewBox="0 0 400 300" className={`absolute inset-0 h-full w-full select-none ${fill ? 'overflow-visible' : ''}`} role="img" aria-label="La chronophotographie">
          <defs>
            <radialGradient id="ch-glow">
              <stop offset="0" stopColor={BALL} stopOpacity={0.55} />
              <stop offset="1" stopColor={BALL} stopOpacity={0} />
            </radialGradient>
          </defs>
          {(state.mode === 'studio' || isLab) && (
            <g>
              {/* la pièce */}
              <rect x={-3000} y={-3000} width={6400} height={3000 + RAIL_Y + 30} fill={dark ? '#0B1120' : '#CBD5E1'} />
              {!dark && (
                <g>
                  <rect x={-3000} y={RAIL_Y + 30} width={6400} height={2} fill="#334155" />
                  <rect x={170} y={70} width={60} height={46} rx={3} fill="#7DD3FC" stroke="#F8FAFC" strokeWidth={4} />
                  <line x1={200} y1={70} x2={200} y2={116} stroke="#F8FAFC" strokeWidth={3} />
                  <rect x={-3000} y={RAIL_Y - 4} width={6400} height={4} fill="#94A3B8" />
                </g>
              )}
              {/* table et rail */}
              <rect x={-3000} y={RAIL_Y} width={6400} height={7} fill={dark ? '#1E293B' : '#A16207'} />
              <rect x={-3000} y={RAIL_Y + 7} width={6400} height={23} fill={dark ? '#111827' : '#78350F'} />
              <rect x={-3000} y={RAIL_Y + 30} width={6400} height={3000} fill="#0B2A1A" />
              <Lamp flash={flash} />
              <Camera />
              {state.focus === 'lamp' && <circle cx={36} cy={56} r={26} fill="none" stroke="#F59E0B" strokeWidth={3} className="sp2-pulse" />}
              {state.focus === 'camera' && <circle cx={321} cy={58} r={30} fill="none" stroke="#F59E0B" strokeWidth={3} className="sp2-pulse" />}
              {dark && (
                <text x={321} y={98} fontSize={9.2} fontWeight={800} fill="#94A3B8" textAnchor="middle">
                  photo ouverte
                </text>
              )}
              {(dark || isLab) && <Tag x={52} y={112} text="éclair toutes les τ" color={ORANGE} fs={9.2} />}

              {/* l'éclair éclaire toute la pièce un instant */}
              {flash > 0 && <rect x={-3000} y={-3000} width={6400} height={3000 + RAIL_Y + 30} fill="#FFFFFF" opacity={flash * 0.18} />}

              {/* les images laissées sur la photo */}
              {xs.slice(0, shots).map((x, i) => (
                <Ghost key={i} x={x} y={ballY} />
              ))}
              {/* la vraie balle : à peine visible dans le noir */}
              {run !== 'done' && (
                <g opacity={dark ? 0.22 + flash * 0.78 : 1}>
                  <circle cx={ballX} cy={ballY} r={BALL_R} fill={dark ? '#FDE68A' : '#F97316'} stroke={dark ? 'none' : '#C2410C'} strokeWidth={1.2} />
                </g>
              )}

              {state.labels &&
                xs.map((x, i) => (
                  <text key={i} x={x} y={RAIL_Y + 22} fontSize={9.5} fontWeight={900} fill="#E2E8F0" textAnchor="middle" className="sp2-fade">
                    M{String.fromCharCode(0x2080 + i)}
                  </text>
                ))}
              {state.gaps && <Gaps xs={xs} y={RAIL_Y - 30} color={MOTION_TEXT[motion].color} />}
              {isLab && labOn && shots >= N + 1 && <Tag x={200} y={RAIL_Y - 44} text={`mouvement ${MOTION_TEXT[motion].name} : ${MOTION_TEXT[motion].hint}`} color={MOTION_TEXT[motion].color} fs={9.5} />}
              {state.tau &&
                xs.slice(1).map((x, k) => {
                  const a = xs[k];
                  const yy = RAIL_Y + 40;
                  return (
                    <g key={k} className="sp2-fade">
                      <path d={`M${a + 3} ${yy - 4} v4 H${x - 3} v-4`} fill="none" stroke={ORANGE} strokeWidth={1.6} />
                      <text x={(a + x) / 2} y={yy + 12} fontSize={10} fontWeight={900} fill="#FDBA74" textAnchor="middle">
                        τ
                      </text>
                    </g>
                  );
                })}
              {state.twoTau && (
                <g className="sp2-pop">
                  <path d={`M${xs[1]} ${RAIL_Y + 66} v6 H${xs[3]} v-6`} fill="none" stroke="#FDE047" strokeWidth={2} />
                  <Tag x={(xs[1] + xs[3]) / 2} y={RAIL_Y + 92} text="2τ" color={ORANGE} fs={11} />
                </g>
              )}
            </g>
          )}

          {state.mode === 'compare' && (
            <g>
              <rect x={-3000} y={-3000} width={6400} height={6400} fill="#1E293B" />
              <rect x={-3000} y={262} width={6400} height={3000} fill="#0B2A1A" />
              {(state.strips ?? []).map((m, i) => (
                <Strip key={m} y={74 + i * 64} m={m} on={state.highlight === m} />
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
