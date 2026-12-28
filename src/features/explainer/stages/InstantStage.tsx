/**
 * La vitesse instantanée sur une chronophotographie (2nde C, leçon 1 « Le mouvement », mini-leçon 8). Trois décors :
 *  - « speedo » : un taxi qui accélère puis freine ; l'aiguille du compteur bouge tout le temps : la vitesse à
 *    chaque instant ;
 *  - « photo » : un enregistrement (points noirs sur papier, échelle 1) d'une balle qui accélère, une règle en cm ;
 *    on encadre Mᵢ par le point d'avant et le point d'après : vᵢ = Mᵢ₋₁Mᵢ₊₁ / 2τ ; comparaison avec les mauvais
 *    choix (tout le trajet, seulement après) ;
 *  - « lab » : l'élève choisit le point, la vitesse s'y calcule.
 */
import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { StageProps } from '../types';
import { Car, Formula, Sky, Tag, type Part } from './SpeedStage';
import { Dial } from './ConvertStage';
import { fmt, textW } from './measure';

export interface InstantState {
  mode: 'speedo' | 'photo' | 'lab';
  /** photo : le point étudié (1 à 5). */
  point?: number;
  /** photo : l'intervalle encadré. */
  bracket?: 'frame' | 'compare';
  /** photo : l'accolade « 2τ » sous les points. */
  twoTau?: boolean;
  /** photo : la règle graduée et la mesure de l'encadrement. */
  ruler?: boolean;
  /** photo : la vitesse calculée à chaque point. */
  values?: boolean;
  card?: 'avg' | 'question' | 'v2' | 'vi' | 'convert' | 'calc' | 'scale';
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

/** Positions réelles (cm) des points M₀ … M₆ : une balle qui accélère. */
const CM = [0, 2.6, 5.6, 9.0, 12.8, 17.0, 21.6];
const PX0 = 46;
const PX_CM = 14;
const px = (i: number) => PX0 + CM[i] * PX_CM;
const TAU_S = 0.04;
const DOT_Y = 128;

/** Vitesse à deux décimales, toujours (« 1,00 » et pas « 1 »). */
const v2d = (v: number) => v.toFixed(2).replace('.', ',');
const sub = (i: number) => String.fromCharCode(0x2080 + i);
const M = (i: number) => `M${sub(i)}`;
/** Vitesse en Mᵢ (m/s) par la méthode de l'encadrement. */
const vAt = (i: number) => (CM[i + 1] - CM[i - 1]) / 100 / (2 * TAU_S);

/* -------- le taxi : 0 → 72 km/h en 5 s, 2 s à 72, freinage en 4 s, 1 s arrêté -------- */
const LOOP = 12;
const kmhAt = (t: number) => (t < 5 ? (72 * t) / 5 : t < 7 ? 72 : t < 11 ? 72 * (1 - (t - 7) / 4) : 0);
const distAt = (t: number) => (t < 5 ? 2 * t * t : t < 7 ? 50 + 20 * (t - 5) : t < 11 ? 90 + 20 * (t - 7) - 2.5 * (t - 7) ** 2 : 130);

const T: (t: string, c?: string) => Part = (t, c) => ({ t, c });
const frac = (a: string, b: string, cn?: string, cd?: string): Part => ({ frac: [a, b], cn, cd });

const partW = (p: Part, fs: number) => ('frac' in p ? Math.max(textW(p.frac[0], fs * 0.85), textW(p.frac[1], fs * 0.85)) + 8 : 'vm' in p ? 20 : textW(p.t, fs));

const cardParts = (card: NonNullable<InstantState['card']>, i: number): Part[] | string => {
  switch (card) {
    case 'avg':
      return 'Moyenne : un seul nombre pour tout le trajet';
    case 'question':
      return `Quelle vitesse en ${M(i)} ?`;
    case 'v2':
      return [T('v₂ = '), frac('M₁M₃', '2τ', BLUE, ORANGE)];
    case 'vi':
      return [T('vᵢ = '), frac('Mᵢ₋₁Mᵢ₊₁', '2τ', BLUE, ORANGE)];
    case 'convert':
      return [T('6,4 cm = 0,064 m', BLUE), T('   '), T('2τ = 0,080 s', ORANGE)];
    case 'calc':
      return [T('v₂ = '), frac('0,064 m', '0,080 s', BLUE, ORANGE), T(' = '), T('0,80 m/s', GREEN)];
    case 'scale':
      return 'Échelle 1/2 : 1 cm sur la photo = 2 cm en vrai';
  }
};

const Card: React.FC<{ card: NonNullable<InstantState['card']>; i: number }> = ({ card, i }) => {
  const parts = cardParts(card, i);
  const isText = typeof parts === 'string';
  const hasFrac = !isText && parts.some((p) => 'frac' in p);
  const w = (isText ? textW(parts, 14) : parts.reduce((s, p) => s + partW(p, 16), 0)) + 34;
  const h = hasFrac ? 50 : 38;
  return (
    <g className="sp2-pop">
      <rect x={200 - w / 2} y={6} width={w} height={h} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      {isText ? (
        <text x={200} y={30} fontSize={14} fontWeight={900} fill={INK} textAnchor="middle">
          {parts}
        </text>
      ) : (
        <Formula parts={parts} x={200} y={hasFrac ? 36 : 31} fs={16} />
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Dessins */

/** Accolade au-dessus des points, de a à b, avec une étiquette. */
const Brace: React.FC<{ a: number; b: number; y: number; color: string; label: string; up?: boolean; side?: boolean }> = ({ a, b, y, color, label, up = true, side = false }) => (
  <g className="sp2-pop">
    <path d={up ? `M${a} ${y + 6} v-6 H${b} v6` : `M${a} ${y - 6} v6 H${b} v-6`} fill="none" stroke={color} strokeWidth={2} />
    {side ? (
      <Tag x={b + 10 + (textW(label, 9) + 14) / 2} y={y + 4} text={label} color={color} fs={9.2} />
    ) : (
      <Tag x={(a + b) / 2} y={up ? y - 4 : y + 17} text={label} color={color} fs={9.2} />
    )}
  </g>
);

const Ruler: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <rect x={PX0 - 10} y={y} width={22 * PX_CM + 20} height={24} rx={3} fill="#FDE68A" stroke="#CA8A04" strokeWidth={1} />
    {Array.from({ length: 23 }, (_, k) => (
      <g key={k}>
        <line x1={PX0 + k * PX_CM} y1={y} x2={PX0 + k * PX_CM} y2={y + (k % 2 ? 6 : 9)} stroke={INK} strokeWidth={1} />
        {k % 2 === 0 && k < 22 && (
          <text x={PX0 + k * PX_CM} y={y + 19} fontSize={9.3} fontWeight={800} fill={INK} textAnchor="middle">
            {k}
          </text>
        )}
      </g>
    ))}
    <text x={PX0 + 22 * PX_CM} y={y + 19} fontSize={9.3} fontWeight={800} fill="#713F12" textAnchor="middle">
      cm
    </text>
  </g>
);

const RecapCard: React.FC = () => (
  <g className="sp2-fade">
    <rect x={14} y={8} width={372} height={284} rx={18} fill="#FFFFFF" />
    <text x={200} y={34} fontSize={15} fontWeight={900} fill={INK} textAnchor="middle">
      À retenir
    </text>
    <text x={200} y={54} fontSize={10.5} fontWeight={800} fill="#475569" textAnchor="middle">
      Vitesse instantanée : la vitesse à un instant précis
    </text>
    <rect x={28} y={64} width={344} height={66} rx={12} fill="#F0FDF4" stroke={GREEN} strokeWidth={1.4} />
    <Formula parts={[T('vᵢ = ', GREEN), frac('Mᵢ₋₁Mᵢ₊₁', '2τ', BLUE, ORANGE)]} x={200} y={104} fs={20} />
    <text x={200} y={150} fontSize={10.5} fontWeight={800} fill="#64748B" textAnchor="middle">
      le point d’avant et le point d’après, deux intervalles
    </text>
    <rect x={28} y={162} width={344} height={118} rx={12} fill="#F8FAFC" />
    {[
      ['1', 'Mesurer Mᵢ₋₁Mᵢ₊₁ à la règle (et tenir compte de l’échelle)'],
      ['2', 'Convertir : la distance en m, 2τ en s'],
      ['3', 'Diviser : vᵢ en m/s'],
    ].map(([n, txt], k) => (
      <g key={n}>
        <circle cx={48} cy={186 + k * 34} r={10} fill={BLUE} />
        <text x={48} y={190 + k * 34} fontSize={11} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
          {n}
        </text>
        <text x={66} y={190 + k * 34} fontSize={10.5} fontWeight={800} fill={INK}>
          {txt}
        </text>
      </g>
    ))}
  </g>
);

/* ------------------------------------------------------------------ Scène */

export const InstantStage: React.FC<StageProps<InstantState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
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

  const labOn = lab.scene === sceneIndex;
  const isLab = state.mode === 'lab';
  const point = isLab ? (labOn ? lab.i : 2) : (state.point ?? 2);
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

  /* -------- taxi -------- */
  const tl = still ? 6 : e % LOOP;
  const kmh = kmhAt(tl);
  const roadShift = (distAt(tl) * 3) % 32;

  /* -------- photo -------- */
  const a = px(point - 1);
  const b = px(point + 1);
  const dCm = CM[point + 1] - CM[point - 1];
  const v = vAt(point);
  const showFrame = state.bracket === 'frame' || isLab;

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
        {[1, 2, 3, 4, 5].map((i) => {
          const on = point === i;
          return (
            <button
              key={i}
              type="button"
              onClick={() => pickPoint(i)}
              className={`rounded-xl py-2.5 text-[15px] font-black transition ${
                on ? 'bg-amber-400 text-slate-900' : fill ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-white text-slate-800 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-100'
              }`}
            >
              {M(i)}
            </button>
          );
        })}
      </div>
      <p className={`mt-2 text-xs font-bold ${fill ? 'text-white/70' : 'text-slate-500 dark:text-slate-400'}`}>
        {labTried >= 3 ? 'Bien ! La vitesse grandit d’un point à l’autre : la balle accélère.' : `Essaie 3 autres points (${labTried}/3). τ = 40 ms.`}
      </p>
    </div>
  );

  return (
    <div className={fill ? 'absolute inset-0' : undefined}>
      <div className={fill ? 'absolute inset-0' : 'relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-sky-300'}>
        <svg viewBox="0 0 400 300" className={`absolute inset-0 h-full w-full select-none ${fill ? 'overflow-visible' : ''}`} role="img" aria-label="La vitesse instantanée">
          {state.mode === 'speedo' && (
            <g>
              <Sky id="in-sky" />
              {Array.from({ length: 12 }, (_, k) => (
                <rect key={k} x={-40 + k * 40 - ((distAt(tl) * 1.5) % 40)} y={118 - ((k * 23) % 4) * 8} width={30} height={32 + ((k * 23) % 4) * 8} rx={2} fill={['#F59E0B', '#60A5FA', '#F87171', '#34D399'][k % 4]} opacity={0.85} />
              ))}
              <rect x={-3000} y={150} width={6400} height={10} fill="#65A30D" />
              <rect x={-3000} y={160} width={6400} height={46} fill="#475569" />
              {Array.from({ length: 16 }, (_, k) => (
                <rect key={k} x={-30 + k * 32 - roadShift} y={182} width={16} height={2.5} fill="#F8FAFC" opacity={0.75} />
              ))}
              <rect x={-3000} y={206} width={6400} height={3000} fill="#0B2A1A" />
              <Car x={190} bottom={190} />
              <Dial cx={300} cy={98} r={46} kmh={kmh} />
              <Tag x={300} y={166} text={tl < 5 ? 'il accélère' : tl < 7 ? 'vitesse constante' : tl < 11 ? 'il freine' : 'arrêté'} color={tl < 5 ? ORANGE : tl < 7 ? GREEN : tl < 11 ? PURPLE : RED} fs={9.5} />
            </g>
          )}

          {(state.mode === 'photo' || isLab) && (
            <g>
              <rect x={-3000} y={-3000} width={6400} height={6400} fill="#334155" />
              <rect x={-3000} y={262} width={6400} height={3000} fill="#0B2A1A" />
              {/* la feuille de l'enregistrement */}
              <rect x={22} y={58} width={356} height={196} rx={6} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1} />
              {Array.from({ length: 13 }, (_, k) => (
                <line key={k} x1={22} y1={64 + k * 15} x2={378} y2={64 + k * 15} stroke="#E0F2FE" strokeWidth={0.8} />
              ))}
              <text x={370} y={248} fontSize={9.2} fontWeight={800} fill="#94A3B8" textAnchor="end">
                échelle 1 · τ = 40 ms
              </text>
              <line x1={PX0 - 8} y1={DOT_Y} x2={px(6) + 8} y2={DOT_Y} stroke="#CBD5E1" strokeWidth={1} strokeDasharray="2 3" />
              {CM.map((_, i) => {
                const on = i === point && (state.bracket || state.card === 'question' || isLab);
                return (
                  <g key={i}>
                    {on && <circle cx={px(i)} cy={DOT_Y} r={9} fill="none" stroke="#F59E0B" strokeWidth={2.5} className="sp2-pulse" />}
                    <circle cx={px(i)} cy={DOT_Y} r={3.6} fill={INK} />
                    <text x={px(i)} y={DOT_Y + 17} fontSize={9.5} fontWeight={900} fill={on ? ORANGE : INK} textAnchor="middle">
                      {M(i)}
                    </text>
                  </g>
                );
              })}

              {showFrame && <Brace a={a} b={b} y={DOT_Y - 20} color={BLUE} label={`${M(point - 1)}${M(point + 1)}`} />}
              {state.bracket === 'compare' && (
                <g>
                  <Brace a={px(1)} b={px(3)} y={DOT_Y - 20} color={GREEN} label="M₁ → M₃ : juste autour ✔" side />
                  <Brace a={px(2)} b={px(3)} y={DOT_Y - 40} color={PURPLE} label="M₂ → M₃ : seulement après" side />
                  <Brace a={px(0)} b={px(6)} y={DOT_Y - 58} color={RED} label="M₀ → M₆ : tout le trajet" />
                </g>
              )}
              {(state.twoTau || isLab) && <Brace a={a} b={b} y={DOT_Y + 32} color={ORANGE} label="2τ" up={false} />}

              {(state.ruler || isLab) && (
                <g>
                  <Ruler y={DOT_Y + 64} />
                  <line x1={a} y1={DOT_Y + 4} x2={a} y2={DOT_Y + 64} stroke={BLUE} strokeWidth={1} strokeDasharray="2 2" />
                  <line x1={b} y1={DOT_Y + 4} x2={b} y2={DOT_Y + 64} stroke={BLUE} strokeWidth={1} strokeDasharray="2 2" />
                  {!isLab && <Tag x={(a + b) / 2} y={DOT_Y + 102} text={`${M(point - 1)}${M(point + 1)} = ${fmt(dCm)} cm`} color={BLUE} fs={9.5} />}
                </g>
              )}

              {state.values &&
                [1, 2, 3, 4, 5].map((i) => (
                  <text key={i} x={px(i)} y={DOT_Y - 16} fontSize={9.2} fontWeight={900} fill={GREEN} textAnchor="middle" className="sp2-fade">
                    {v2d(vAt(i))}
                  </text>
                ))}
              {state.values && (
                <text x={200} y={DOT_Y - 36} fontSize={10} fontWeight={900} fill="#475569" textAnchor="middle">
                  vitesse en chaque point (m/s)
                </text>
              )}

              {isLab && (
                <g>
                  <rect x={70} y={6} width={260} height={46} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
                  <Formula
                    parts={[T(`v${sub(point)} = `), frac(`${fmt(dCm / 100, 3)} m`, '0,080 s', BLUE, ORANGE), T(' = '), T(`${v2d(v)} m/s`, GREEN)]}
                    x={200}
                    y={34}
                    fs={15}
                  />
                </g>
              )}
            </g>
          )}

          {state.card && <Card card={state.card} i={point} />}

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
