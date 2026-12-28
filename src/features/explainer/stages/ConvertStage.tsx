/**
 * Les conversions m/s ↔ km/h (2nde C, leçon 1 « Le mouvement », mini-leçon 6). Cinq décors :
 *  - « road » : une voiture sur la route, le compteur affiche 90 km/h ; on marque où elle est chaque seconde (25 m) ;
 *  - « hour » : un marcheur à 1 m/s, une horloge et deux compteurs : 1 s → 1 m, 60 s → 60 m, 3 600 s → 3 600 m
 *    = 3,6 km : donc 1 m/s = 3,6 km/h ;
 *  - « bridge » : le pont entre les deux unités (× 3,6 vers les km/h, ÷ 3,6 vers les m/s) ;
 *  - « trap » : 10 s à 90 km/h : 90 × 10 = 900 m (absurde) contre 25 × 10 = 250 m ;
 *  - « lab » : l'élève tourne le compteur, la vitesse en m/s se calcule.
 */
import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { StageProps } from '../types';
import { Runner } from './TrackStage';
import { Car, Formula, Sky, Tag, type Part } from './SpeedStage';
import { fmt, textW } from './measure';

export interface ConvertState {
  mode: 'road' | 'hour' | 'bridge' | 'trap' | 'lab';
  /** road : la voiture roule (play) ou est arrivée (done). */
  run?: 'ready' | 'play' | 'done';
  /** road : une marque chaque seconde (25 m). */
  marks?: boolean;
  /** hour : jusqu'où vont les compteurs. */
  hour?: 'sec' | 'min' | 'hour';
  /** bridge : ce qui est montré. */
  bridge?: 'mult' | 'both' | 'tip';
  /** trap : étape du piège. */
  trap?: 'ask' | 'wrong' | 'right';
  card?: 'question' | 'one' | 'car' | 'trap-ask' | 'trap-wrong' | 'trap-right';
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

const ROAD_START = 40;
const ROAD_PX = 1.2; // route : 1 m = 1,2 unité (25 m = 30)
const ROAD_RATE = 2;
const TRAP_PX = 0.34; // piège : 900 m tiennent dans l'écran
const LAB_KMH0 = 90;

const T: (t: string, c?: string) => Part = (t, c) => ({ t, c });

const cardParts = (card: NonNullable<ConvertState['card']>): Part[] | string => {
  switch (card) {
    case 'question':
      return '90 km/h, c’est combien de m/s ?';
    case 'one':
      return [T('1 m/s', GREEN), T(' = '), T('3,6 km/h', BLUE)];
    case 'car':
      return [T('90 km/h', BLUE), T(' ÷ 3,6 = '), T('25 m/s', GREEN)];
    case 'trap-ask':
      return '10 s à 90 km/h : quelle distance ?';
    case 'trap-wrong':
      return [T('90'), T(' × 10 = '), T('900 m ?!', RED)];
    case 'trap-right':
      return [T('25 m/s', GREEN), T(' × '), T('10 s', ORANGE), T(' = '), T('250 m', BLUE)];
  }
};

const Card: React.FC<{ card: NonNullable<ConvertState['card']> }> = ({ card }) => {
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

/* ------------------------------------------------------------------ Compteur de vitesse */

const DIAL_MAX = 140;
const dialAngle = (v: number) => ((225 - (Math.min(v, DIAL_MAX) / DIAL_MAX) * 270) * Math.PI) / 180;

export const Dial: React.FC<{ cx: number; cy: number; r: number; kmh: number }> = ({ cx, cy, r, kmh }) => {
  const pt = (v: number, rr: number) => [cx + rr * Math.cos(dialAngle(v)), cy - rr * Math.sin(dialAngle(v))] as const;
  const [x0, y0] = pt(0, r - 6);
  const [x1, y1] = pt(Math.max(kmh, 0.01), r - 6);
  const large = (Math.min(kmh, DIAL_MAX) / DIAL_MAX) * 270 > 180 ? 1 : 0;
  const [nx, ny] = pt(kmh, r - 12);
  return (
    <g>
      <circle cx={cx} cy={cy} r={r + 4} fill="#334155" />
      <circle cx={cx} cy={cy} r={r} fill={INK} stroke="#94A3B8" strokeWidth={2} />
      <path d={`M${x0} ${y0} A${r - 6} ${r - 6} 0 ${large} 1 ${x1} ${y1}`} fill="none" stroke={ORANGE} strokeWidth={4} strokeLinecap="round" opacity={0.85} />
      {Array.from({ length: DIAL_MAX / 10 + 1 }, (_, k) => {
        const v = k * 10;
        const major = v % 20 === 0;
        const [ax, ay] = pt(v, r - 2);
        const [bx, by] = pt(v, r - (major ? 11 : 7));
        const [lx, ly] = pt(v, r - 19);
        return (
          <g key={v}>
            <line x1={ax} y1={ay} x2={bx} y2={by} stroke={v >= 120 ? '#F87171' : '#E2E8F0'} strokeWidth={major ? 2 : 1.2} />
            {major && (
              <text x={lx} y={ly + 3} fontSize={8} fontWeight={800} fill="#CBD5E1" textAnchor="middle">
                {v}
              </text>
            )}
          </g>
        );
      })}
      <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="#EF4444" strokeWidth={3} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={5} fill="#E2E8F0" />
      <text x={cx} y={cy + r * 0.66} fontSize={12} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
        {Math.round(kmh)}
      </text>
      <text x={cx} y={cy + r * 0.66 + 9} fontSize={7.7} fontWeight={800} fill="#94A3B8" textAnchor="middle">
        km/h
      </text>
    </g>
  );
};

/* ------------------------------------------------------------------ Décors */

/** Route vue de côté (voiture en haut, bandeau des marques en bas). */
const Road: React.FC = () => (
  <g>
    {Array.from({ length: 10 }, (_, k) => (
      <g key={k}>
        <rect x={-30 + k * 48} y={118 - ((k * 23) % 4) * 6} width={4} height={32 + ((k * 23) % 4) * 6} fill="#78350F" />
        <circle cx={-28 + k * 48} cy={112 - ((k * 23) % 4) * 6} r={14} fill={k % 2 ? '#16A34A' : '#22C55E'} />
      </g>
    ))}
    <rect x={-3000} y={150} width={6400} height={10} fill="#65A30D" />
    <rect x={-3000} y={160} width={6400} height={46} fill="#475569" />
    {Array.from({ length: 14 }, (_, k) => (
      <rect key={k} x={-10 + k * 32} y={182} width={16} height={2.5} fill="#F8FAFC" opacity={0.75} />
    ))}
    <rect x={-3000} y={206} width={6400} height={3000} fill="#0B2A1A" />
  </g>
);

const Clock: React.FC<{ cx: number; cy: number; secs: number }> = ({ cx, cy, secs }) => {
  const hand = (deg: number, len: number) => [cx + len * Math.sin((deg * Math.PI) / 180), cy - len * Math.cos((deg * Math.PI) / 180)] as const;
  const [sx, sy] = hand((secs % 60) * 6, 26);
  const [mx, my] = hand(((secs / 60) % 60) * 6, 20);
  return (
    <g>
      <circle cx={cx} cy={cy} r={33} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
      {Array.from({ length: 12 }, (_, k) => {
        const [ax, ay] = hand(k * 30, 29);
        const [bx, by] = hand(k * 30, k % 3 ? 26 : 23);
        return <line key={k} x1={ax} y1={ay} x2={bx} y2={by} stroke={INK} strokeWidth={k % 3 ? 1.2 : 2.2} />;
      })}
      <line x1={cx} y1={cy} x2={mx} y2={my} stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={sx} y2={sy} stroke={RED} strokeWidth={1.6} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={2.6} fill={INK} />
    </g>
  );
};

const Counter: React.FC<{ x: number; y: number; label: string; value: string; sub?: string; color: string }> = ({ x, y, label, value, sub, color }) => (
  <g>
    <rect x={x} y={y} width={112} height={sub ? 62 : 48} rx={10} fill="#FFFFFF" stroke={color} strokeWidth={1.6} />
    <text x={x + 56} y={y + 15} fontSize={9.5} fontWeight={800} fill="#64748B" textAnchor="middle">
      {label}
    </text>
    <text x={x + 56} y={y + 38} fontSize={19} fontWeight={900} fill={color} textAnchor="middle">
      {value}
    </text>
    {sub && (
      <text x={x + 56} y={y + 55} fontSize={11} fontWeight={900} fill={INK} textAnchor="middle">
        {sub}
      </text>
    )}
  </g>
);

const Arrow: React.FC<{ d: string; color: string; head: [number, number, number] }> = ({ d, color, head }) => {
  const [hx, hy, a] = head;
  const r = (a * Math.PI) / 180;
  const p = (da: number, len: number) => `${hx - len * Math.cos(r + da)} ${hy - len * Math.sin(r + da)}`;
  return (
    <g className="sp2-fade">
      <path d={d} fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" />
      <path d={`M${hx} ${hy} L${p(0.45, 13)} L${p(-0.45, 13)} Z`} fill={color} />
    </g>
  );
};

const RecapCard: React.FC = () => (
  <g className="sp2-fade">
    <rect x={14} y={8} width={372} height={284} rx={18} fill="#FFFFFF" />
    <text x={200} y={34} fontSize={15} fontWeight={900} fill={INK} textAnchor="middle">
      À retenir
    </text>
    <rect x={28} y={46} width={344} height={52} rx={12} fill="#F0FDF4" stroke={GREEN} strokeWidth={1.4} />
    <Formula parts={[T('1 m/s', GREEN), T(' = '), T('3,6 km/h', BLUE)]} x={200} y={78} fs={20} />
    {[
      { a: 'des m/s vers les km/h', f: [T('× 3,6', BLUE)], ex: '25 m/s → 90 km/h' },
      { a: 'des km/h vers les m/s', f: [T('÷ 3,6', GREEN)], ex: '90 km/h → 25 m/s' },
    ].map((r, i) => (
      <g key={r.a}>
        <rect x={28 + i * 176} y={110} width={168} height={82} rx={12} fill="#F8FAFC" />
        <text x={112 + i * 176} y={130} fontSize={10.5} fontWeight={800} fill="#64748B" textAnchor="middle">
          {r.a}
        </text>
        <Formula parts={r.f} x={112 + i * 176} y={160} fs={20} />
        <text x={112 + i * 176} y={181} fontSize={10} fontWeight={800} fill="#475569" textAnchor="middle">
          {r.ex}
        </text>
      </g>
    ))}
    <rect x={28} y={204} width={344} height={76} rx={12} fill="#FEF2F2" />
    <text x={200} y={232} fontSize={12} fontWeight={900} fill={RED} textAnchor="middle">
      Avant un calcul avec des mètres et des secondes :
    </text>
    <text x={200} y={254} fontSize={12} fontWeight={900} fill={INK} textAnchor="middle">
      toujours passer la vitesse en m/s
    </text>
  </g>
);

/* ------------------------------------------------------------------ Scène */

export const ConvertStage: React.FC<StageProps<ConvertState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const [now, setNow] = useState(0);
  const [sceneStart, setSceneStart] = useState<{ scene: number; t: number }>({ scene: sceneIndex, t: 0 });
  const [lab, setLab] = useState<{ scene: number; kmh: number; tried: number[] }>({ scene: -1, kmh: LAB_KMH0, tried: [] });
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
  const labKmh = labOn ? lab.kmh : LAB_KMH0;
  const labTried = labOn ? lab.tried.length : 0;
  const setLabKmh = (v: number) => {
    const tried = new Set(labOn ? lab.tried : []);
    if (v !== LAB_KMH0) tried.add(v);
    setLab({ scene: sceneIndex, kmh: v, tried: [...tried] });
    if (tried.size >= 3 && !doneSent.current) {
      doneSent.current = true;
      onInteractiveDone();
    }
  };

  /* -------- route -------- */
  const RT = state.run === 'play' ? Math.min(e * ROAD_RATE, 10) : state.run === 'done' ? 10 : 0;
  const carX = ROAD_START + ROAD_PX * 25 * RT;

  /* -------- heure -------- */
  const ease = (u: number) => 1 - (1 - Math.min(1, Math.max(0, u))) ** 3;
  const secs = state.hour === 'sec' ? Math.min(e, 5) : state.hour === 'min' ? Math.min(60, e * 12) : state.hour === 'hour' ? 3600 * ease(e / 6) : 0;
  const secsShown = Math.floor(secs + 1e-6);
  const hourEnd = state.hour === 'hour' && secsShown >= 3600;

  /* -------- piège -------- */
  const TT = state.trap === 'right' ? Math.min(10, (still ? 10 : e) * 2) : 0;
  const trapCarX = ROAD_START + TRAP_PX * 25 * TT;

  /* -------- labo -------- */
  const labMs = labKmh / 3.6;
  const labExact = Math.abs(Math.round(labMs * 10) / 10 - labMs) < 1e-9;
  const labParts: Part[] = [T(`${labKmh} km/h`, BLUE), T(' ÷ 3,6 '), T(labExact ? '= ' : '≈ '), T(`${fmt(labMs)} m/s`, GREEN)];
  const labW = Math.min(258, labParts.reduce((s, p) => s + ('t' in p ? textW(p.t, 15) : 0), 0) + 28);
  const labCarX = ROAD_START + ((((still ? 3 : e) * labMs * 4) % 330) + 330) % 330;

  const controls = interactive && state.mode === 'lab' && (
    <div
      className={
        fill
          ? 'rounded-2xl border border-white/15 bg-slate-950/60 p-3.5 text-white shadow-lg backdrop-blur-md'
          : 'mt-3 rounded-2xl border border-blue-200 bg-blue-50/70 p-3.5 dark:border-blue-500/30 dark:bg-blue-500/10'
      }
    >
      <p className={`mb-1 text-sm font-bold ${fill ? 'text-white' : 'text-slate-800 dark:text-slate-100'}`}>Tourne le compteur</p>
      <label className="mt-1.5 flex items-center gap-3">
        <span className={`w-24 text-sm font-black ${fill ? 'text-blue-300' : 'text-blue-600 dark:text-blue-300'}`}>{labKmh} km/h</span>
        <input
          type="range"
          min={0}
          max={126}
          step={9}
          value={labKmh}
          onChange={(ev) => setLabKmh(Number(ev.target.value))}
          className="h-2 flex-1 cursor-pointer accent-blue-600"
          aria-label="Vitesse en kilomètres par heure"
        />
      </label>
      <p className={`mt-2 text-xs font-bold ${fill ? 'text-white/70' : 'text-slate-500 dark:text-slate-400'}`}>
        {labTried >= 3 ? 'Bien ! En km/h, le nombre est toujours 3,6 fois plus grand.' : `Essaie 3 vitesses (${labTried}/3), et regarde les m/s.`}
      </p>
    </div>
  );

  return (
    <div className={fill ? 'absolute inset-0' : undefined}>
      <div className={fill ? 'absolute inset-0' : 'relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-sky-300'}>
        <svg viewBox="0 0 400 300" className={`absolute inset-0 h-full w-full select-none ${fill ? 'overflow-visible' : ''}`} role="img" aria-label="Convertir une vitesse">
          {state.mode === 'road' && (
            <g>
              <Sky id="cv-sky1" />
              <Road />
              {state.marks &&
                Array.from({ length: Math.floor(RT + 1e-6) }, (_, k) => {
                  const x = ROAD_START + ROAD_PX * 25 * (k + 1);
                  return (
                    <g key={k}>
                      <line x1={x} y1={160} x2={x} y2={214} stroke="#FDE047" strokeWidth={1.6} strokeDasharray="3 2" />
                      <text x={x} y={226} fontSize={9.2} fontWeight={900} fill="#FDE047" textAnchor="middle">
                        {k + 1} s
                      </text>
                      <text x={x} y={238} fontSize={8.4} fontWeight={800} fill="#CBD5E1" textAnchor="middle">
                        {(k + 1) * 25} m
                      </text>
                    </g>
                  );
                })}
              <Car x={carX} bottom={190} />
              <Dial cx={334} cy={100} r={44} kmh={90} />
              {state.marks && RT >= 1 && (
                <g>
                  <path d={`M${ROAD_START} 248 v4 H${ROAD_START + 30} v-4`} fill="none" stroke="#FDE047" strokeWidth={1.6} />
                  <Tag x={ROAD_START + 44} y={270} text="1 s : 25 m" color={GREEN} fs={9.5} />
                </g>
              )}
            </g>
          )}

          {state.mode === 'hour' && (
            <g>
              <Sky id="cv-sky2" />
              <rect x={-3000} y={196} width={6400} height={14} fill="#A16207" />
              {Array.from({ length: 16 }, (_, k) => (
                <rect key={k} x={-20 + k * 30 - ((still ? 0 : e * 30) % 30)} y={200} width={14} height={4} fill="#FDE68A" opacity={0.7} />
              ))}
              <rect x={-3000} y={210} width={6400} height={3000} fill="#0B2A1A" />
              <Runner x={300} phase={still ? 2 : e * 5} running={state.hour !== undefined && !hourEnd} feetY={196} shirt={PURPLE} bun={false} />
              <Tag x={300} y={128} text="1 m/s" color={GREEN} fs={10} />
              <Clock cx={66} cy={110} secs={secs} />
              <Counter x={112} y={64} label="Temps" value={`${secsShown.toLocaleString('fr-FR')} s`} sub={hourEnd ? '= 1 h' : undefined} color={ORANGE} />
              <Counter x={112} y={134} label="Distance" value={`${secsShown.toLocaleString('fr-FR')} m`} sub={hourEnd ? '= 3,6 km' : undefined} color={BLUE} />
              {state.hour && !state.card && <Tag x={200} y={30} text={state.hour === 'sec' ? 'chaque seconde : 1 m' : state.hour === 'min' ? '1 minute = 60 s' : '1 heure = 3 600 s'} color={INK} fs={11} />}
            </g>
          )}

          {state.mode === 'bridge' && (
            <g>
              <rect x={-3000} y={-3000} width={6400} height={6400} fill="#FEF9C3" />
              {Array.from({ length: 30 }, (_, k) => (
                <line key={k} x1={-3000} y1={-100 + k * 14} x2={3400} y2={-100 + k * 14} stroke="#BFDBFE" strokeWidth={0.8} />
              ))}
              <rect x={-3000} y={262} width={6400} height={3000} fill="#0B2A1A" />
              <rect x={30} y={128} width={120} height={66} rx={16} fill="#F0FDF4" stroke={GREEN} strokeWidth={3} />
              <text x={90} y={state.bridge === 'tip' ? 168 : 170} fontSize={state.bridge === 'tip' ? 22 : 26} fontWeight={900} fill={GREEN} textAnchor="middle">
                {state.bridge === 'tip' ? '25 m/s' : 'm/s'}
              </text>
              <rect x={250} y={128} width={120} height={66} rx={16} fill="#EFF6FF" stroke={BLUE} strokeWidth={3} />
              <text x={310} y={state.bridge === 'tip' ? 162 : 170} fontSize={state.bridge === 'tip' ? 22 : 26} fontWeight={900} fill={BLUE} textAnchor="middle">
                {state.bridge === 'tip' ? '90 km/h' : 'km/h'}
              </text>
              {state.bridge === 'tip' && (
                <text x={310} y={184} fontSize={9.2} fontWeight={900} fill={BLUE} textAnchor="middle" className="sp2-pop">
                  le plus grand nombre
                </text>
              )}
              <Arrow d="M100 120 Q200 50 292 116" color={BLUE} head={[300, 122, 35]} />
              <rect x={160} y={64} width={80} height={28} rx={14} fill={BLUE} />
              <text x={200} y={84} fontSize={16} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
                × 3,6
              </text>
              {(state.bridge === 'both' || state.bridge === 'tip') && (
                <g>
                  <Arrow d="M300 202 Q200 268 108 206" color={GREEN} head={[100, 200, 215]} />
                  <rect x={160} y={222} width={80} height={28} rx={14} fill={GREEN} className="sp2-pop" />
                  <text x={200} y={242} fontSize={16} fontWeight={900} fill="#FFFFFF" textAnchor="middle" className="sp2-pop">
                    ÷ 3,6
                  </text>
                </g>
              )}
            </g>
          )}

          {state.mode === 'trap' && (
            <g>
              <Sky id="cv-sky3" />
              <Road />
              {/* repères de distance */}
              {[0, 250, 500, 750, 900].map((m) => (
                <text key={m} x={ROAD_START + TRAP_PX * m} y={222} fontSize={9.2} fontWeight={800} fill="#CBD5E1" textAnchor="middle">
                  {m} m
                </text>
              ))}
              {(state.trap === 'wrong' || state.trap === 'right') && (
                <g className="sp2-pop">
                  <line x1={ROAD_START + TRAP_PX * 900} y1={118} x2={ROAD_START + TRAP_PX * 900} y2={206} stroke={RED} strokeWidth={2.5} />
                  <path d={`M${ROAD_START + TRAP_PX * 900} 118 l-26 8 l26 8 Z`} fill={RED} />
                  <Tag x={ROAD_START + TRAP_PX * 900 - 24} y={250} text="900 m en 10 s ?!" color={RED} fs={9.5} />
                </g>
              )}
              {state.trap === 'right' && (
                <g>
                  <line x1={ROAD_START + TRAP_PX * 870} y1={110} x2={ROAD_START + TRAP_PX * 930} y2={150} stroke={RED} strokeWidth={4} strokeLinecap="round" className="sp2-pop" />
                  <line x1={ROAD_START + TRAP_PX * 930} y1={110} x2={ROAD_START + TRAP_PX * 870} y2={150} stroke={RED} strokeWidth={4} strokeLinecap="round" className="sp2-pop" />
                  {TT >= 10 && (
                    <g className="sp2-pop">
                      <line x1={ROAD_START + TRAP_PX * 250} y1={118} x2={ROAD_START + TRAP_PX * 250} y2={206} stroke={GREEN} strokeWidth={2.5} />
                      <path d={`M${ROAD_START + TRAP_PX * 250} 118 l26 8 l-26 8 Z`} fill={GREEN} />
                      <Tag x={ROAD_START + TRAP_PX * 250 + 14} y={250} text="250 m" color={GREEN} fs={9.5} />
                    </g>
                  )}
                </g>
              )}
              <Car x={trapCarX} bottom={190} />
              {state.trap === 'right' && !state.card && <Tag x={200} y={70} text={`t = ${fmt(TT)} s`} color={INK} fs={11} />}
            </g>
          )}

          {state.mode === 'lab' && (
            <g>
              <Sky id="cv-sky4" />
              <Road />
              <Car x={labCarX} bottom={190} />
              <Dial cx={86} cy={96} r={46} kmh={labKmh} />
              <rect x={263 - labW / 2} y={70} width={labW} height={50} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
              <Formula parts={labParts} x={263} y={101} fs={15} />
              <Tag x={263} y={146} text={`chaque seconde : ${fmt(labMs)} m`} color={GREEN} fs={9.5} />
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
