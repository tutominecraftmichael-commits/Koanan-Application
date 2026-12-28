/**
 * Le temps et la trajectoire (2nde C, leçon 1 « Le mouvement », mini-leçon 4). Trois décors :
 *  - « race » : le 100 m d'Awa au stade, vu de côté, avec le chronomètre et l'axe du temps (origine des dates,
 *    dates t₁ et t₂, durée Δt ; le chrono de Yao lancé 3 s plus tôt donne d'autres dates mais la même durée),
 *    puis les positions d'Awa marquées chaque seconde et reliées : la trajectoire ;
 *  - « types » : trois cartes animées (goutte de pluie : rectiligne ; pale d'éolienne : circulaire ;
 *    ballon lancé : curviligne) ;
 *  - « wheel » : la valve d'une roue de vélo, vue depuis le vélo (un cercle) ou depuis le sol (des arches) :
 *    la trajectoire dépend du référentiel ; l'élève change lui-même de point de vue.
 */
import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { StageProps } from '../types';

export type TrajType = 'rect' | 'circ' | 'curv';
export type WheelView = 'bike' | 'ground';

export interface TrackState {
  mode: 'race' | 'types' | 'wheel';
  /* race */
  /** ready : au départ, chrono à 0 ; play : la course se joue ; done : arrivée, chrono arrêté à 15 s. */
  race?: 'ready' | 'play' | 'done';
  /** Axe du temps sous la piste. */
  timeline?: boolean;
  /** Dates t₁ (départ) et t₂ (arrivée) sur l'axe du temps. */
  dates?: boolean;
  /** Durée Δt = t₂ − t₁. */
  delta?: boolean;
  /** Le chrono de Yao, lancé 3 s plus tôt (deuxième axe du temps). */
  yao?: boolean;
  /** Positions d'Awa marquées chaque seconde. */
  dots?: boolean;
  /** Les positions reliées : la trajectoire. */
  path?: boolean;
  /* types */
  types?: TrajType[];
  highlight?: TrajType;
  /* wheel */
  view?: WheelView;
  trace?: boolean;
  focus?: 'chrono' | 'awa' | 'valve';
  overlay?: 'recap';
}

/* ------------------------------------------------------------------ Monde */

const BLUE = '#2563EB';
const GREEN = '#16A34A';
const ORANGE = '#EA580C';
const PURPLE = '#7C3AED';
const RED = '#DC2626';
const INK = '#0F172A';

const STILL_E = 30;
const SIM_RATE = 2; // la course de 15 s se joue en 7,5 s
const T1 = 3;
const T2 = 15;
const YAO_SHIFT = 3; // le chrono de Yao a été lancé 3 s plus tôt
const START_X = 50;
const FINISH_X = 350;
const TRACK_Y = 200; // pieds des coureurs
const TL_Y = 246; // axe du temps d'Awa
const TL2_Y = 276; // axe du temps de Yao
const tx = (T: number) => 60 + T * 14; // date → abscisse sur l'axe du temps (0 → 60, 20 → 340)
/** Awa à l'écran : derrière la ligne au départ, un peu après la ligne une fois arrivée (ne cache pas les mots). */
const awaX = (T: number) => (T <= T1 ? START_X - 12 : T >= T2 ? FINISH_X + 18 * Math.min(1, (T - T2) / 1.5) : START_X - 12 + ((T - T1) / (T2 - T1)) * (FINISH_X - START_X + 12));

const R_WHEEL = 28;
const R_VALVE = 23;
const HUB_Y = 214 - R_WHEEL;
const BIKE_V = 62; // unités par seconde
const LOOP = 8.4; // s : vu du sol, le vélo retraverse l'écran
const BIKE_SCREEN_X = 210; // place du vélo à l'écran quand la caméra le suit

const fmt1 = (v: number) => v.toFixed(1).replace('.', ',');

/* ------------------------------------------------------------------ Dessins communs */

const Tag: React.FC<{ x: number; y: number; text: string; color: string; fs?: number }> = ({ x, y, text, color, fs = 10.5 }) => {
  const w = text.length * fs * 0.56 + 14;
  return (
    <g className="tr-pop">
      <rect x={x - w / 2} y={y - fs - 2} width={w} height={fs + 7} rx={(fs + 7) / 2} fill={color} />
      <text x={x} y={y + 0.5} fontSize={fs} fontWeight={900} fill="#FFFFFF" textAnchor="middle" style={{ whiteSpace: 'pre' }}>
        {text}
      </text>
    </g>
  );
};

/** Coureuse vue de côté ; phase = cycle des jambes (0 = immobile). */
export const Runner: React.FC<{ x: number; phase: number; running: boolean; feetY?: number; shirt?: string; bun?: boolean }> = ({ x, phase, running, feetY = TRACK_Y, shirt = ORANGE, bun = true }) => {
  const a = running ? Math.sin(phase) * 38 : 0;
  const b = running ? Math.sin(phase + Math.PI) * 38 : 0;
  const lean = running ? 10 : 0;
  const bob = running ? Math.abs(Math.sin(phase)) * -2 : 0;
  const hipY = feetY - 26 + bob;
  const limb = (ang: number, len: number, w: number, color: string, ox: number, oy: number, knee = 0) => (
    <g transform={`translate(${ox} ${oy}) rotate(${ang})`}>
      <rect x={-w / 2} y={0} width={w} height={len / 2 + 1} rx={w / 2} fill={color} />
      <g transform={`translate(0 ${len / 2}) rotate(${knee})`}>
        <rect x={-w / 2} y={0} width={w} height={len / 2} rx={w / 2} fill={color} />
      </g>
    </g>
  );
  return (
    <g transform={`translate(${x} 0)`}>
      <ellipse cx={0} cy={feetY + 1} rx={12} ry={2.5} fill="#000" opacity={0.2} />
      {/* jambe arrière, bras arrière */}
      {limb(b, 26, 5, '#5C3A1E', 0, hipY, running ? Math.max(0, -b) * 0.9 + 10 : 0)}
      {limb(-b * 0.9, 18, 4, '#6B4226', 2 + lean * 0.4, hipY - 18, -40)}
      {/* corps */}
      <g transform={`rotate(${lean} 0 ${hipY})`}>
        <rect x={-6} y={hipY - 22} width={12} height={24} rx={5} fill={shirt} />
        <rect x={-6.5} y={hipY - 2} width={13} height={8} rx={3} fill="#1E3A8A" />
        <circle cx={1} cy={hipY - 30} r={7} fill="#6B4226" />
        <path d={`M-6 ${hipY - 32} Q1 ${hipY - 41} 8 ${hipY - 32} Q2 ${hipY - 36} -6 ${hipY - 32} Z`} fill="#111827" />
        {bun && <circle cx={-6} cy={hipY - 35} r={3.4} fill="#111827" />}
        <circle cx={4} cy={hipY - 30.5} r={1} fill="#111827" />
      </g>
      {/* jambe avant, bras avant */}
      {limb(a, 26, 5, '#6B4226', 0, hipY, running ? Math.max(0, -a) * 0.9 + 10 : 0)}
      {limb(-a * 0.9, 18, 4, '#7C4A26', 2 + lean * 0.4, hipY - 18, -40)}
    </g>
  );
};

/** Chronomètre ; t en secondes. */
const Stopwatch: React.FC<{ x: number; y: number; t: number; color: string; who: string }> = ({ x, y, t, color, who }) => (
  <g>
    <rect x={x - 5} y={y - 39} width={10} height={8} rx={2} fill="#475569" />
    <circle cx={x} cy={y} r={32} fill="#FFFFFF" stroke={color} strokeWidth={4} />
    <circle cx={x} cy={y} r={26} fill="#F8FAFC" />
    <g transform={`rotate(${(t % 60) * 6} ${x} ${y})`}>
      <line x1={x} y1={y + 4} x2={x} y2={y - 22} stroke={color} strokeWidth={2.2} strokeLinecap="round" />
    </g>
    <circle cx={x} cy={y} r={2.6} fill={color} />
    <rect x={x - 26} y={y + 5} width={52} height={17} rx={5} fill={INK} />
    <text x={x} y={y + 17.5} fontSize={11.5} fontWeight={900} fill="#FFFFFF" textAnchor="middle" style={{ fontVariantNumeric: 'tabular-nums' }}>
      {fmt1(t)} s
    </text>
    <text x={x} y={y - 10} fontSize={8.7} fontWeight={900} fill={color} textAnchor="middle">
      {who}
    </text>
  </g>
);

/** Axe du temps : graduation chaque seconde, nombres toutes les 5 s, origine « 0 ». */
const TimeAxis: React.FC<{ y: number; color: string; shift: number; label: string }> = ({ y, color, shift, label }) => {
  // shift : date de ce chrono quand le chrono d'Awa affiche 0 (Yao : 3).
  const first = Math.ceil(-shift - 4);
  return (
    <g>
      <line x1={tx(-shift - 4)} y1={y} x2={tx(21.5)} y2={y} stroke={color} strokeWidth={1.8} />
      <path d={`M${tx(21.5) + 7} ${y} L${tx(21.5)} ${y - 4} L${tx(21.5)} ${y + 4} Z`} fill={color} />
      {Array.from({ length: 30 }, (_, k) => first + k)
        .filter((T) => T <= 21 && T + shift >= 0)
        .map((T) => {
          const v = T + shift;
          const big = v % 5 === 0;
          return (
            <g key={T}>
              <line x1={tx(T)} y1={y - (big ? 4 : 2.5)} x2={tx(T)} y2={y + (big ? 4 : 2.5)} stroke={color} strokeWidth={big ? 1.6 : 1} />
              {big && (
                <text x={tx(T)} y={y + 14} fontSize={9.2} fontWeight={800} fill={color} textAnchor="middle">
                  {v}
                </text>
              )}
            </g>
          );
        })}
      <text x={tx(21.5) + 4} y={y - 6} fontSize={9.2} fontWeight={900} fill={color} textAnchor="middle">
        t (s)
      </text>
      <text x={6} y={y - 7} fontSize={9.2} fontWeight={900} fill={color}>
        {label}
      </text>
    </g>
  );
};

/* ------------------------------------------------------------------ Décor « race » */

const Stadium: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="tr-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#38BDF8" />
        <stop offset="1" stopColor="#BAE6FD" />
      </linearGradient>
    </defs>
    <rect x={-3000} y={-3000} width={6400} height={3150} fill="url(#tr-sky)" />
    {/* tribunes */}
    <rect x={-3000} y={104} width={6400} height={48} fill="#94A3B8" />
    {Array.from({ length: 4 }, (_, r) => (
      <g key={r}>
        <rect x={-3000} y={108 + r * 11} width={6400} height={7} fill={['#1D4ED8', '#F59E0B', '#16A34A', '#DC2626'][r]} opacity={0.75} />
        {Array.from({ length: 34 }, (_, k) => (
          <circle key={k} cx={-20 + k * 13 + (r % 2) * 6} cy={106 + r * 11} r={3.3} fill={['#5C3A1E', '#8D5524', '#3F2A1D', '#A0522D'][(k + r) % 4]} />
        ))}
      </g>
    ))}
    {/* piste */}
    <rect x={-3000} y={152} width={6400} height={62} fill="#C2410C" />
    {[166, 182, 198].map((y) => (
      <rect key={y} x={-3000} y={y} width={6400} height={1.4} fill="#FFFFFF" opacity={0.75} />
    ))}
    <rect x={-3000} y={212} width={6400} height={3} fill="#FFFFFF" opacity={0.85} />
    {/* départ, arrivée */}
    <rect x={START_X - 1.5} y={152} width={3} height={62} fill="#FFFFFF" />
    <text x={START_X + 6} y={148} fontSize={9} fontWeight={900} fill={INK}>
      départ
    </text>
    {Array.from({ length: 16 }, (_, k) => (
      <rect key={k} x={FINISH_X - 3 + (k % 2) * 3} y={152 + Math.floor(k / 2) * 7.75} width={3} height={7.75} fill={k % 4 < 2 ? '#FFFFFF' : INK} />
    ))}
    <text x={FINISH_X - 6} y={148} fontSize={9} fontWeight={900} fill={INK} textAnchor="end">
      arrivée
    </text>
    {/* sol sombre sous la piste : axe du temps et sous-titres lisibles */}
    <rect x={-3000} y={215} width={6400} height={3000} fill="#0B2A1A" />
  </g>
);

/* ------------------------------------------------------------------ Décor « types » */

const TypeCard: React.FC<{ kind: TrajType; t: number; show: boolean; hl: boolean }> = ({ kind, t, show, hl }) => {
  const cx = kind === 'rect' ? 70 : kind === 'circ' ? 200 : 330;
  const color = kind === 'rect' ? BLUE : kind === 'circ' ? ORANGE : PURPLE;
  const title = kind === 'rect' ? 'goutte de pluie' : kind === 'circ' ? 'pale d’éolienne' : 'ballon lancé';
  const name = kind === 'rect' ? 'rectiligne' : kind === 'circ' ? 'circulaire' : 'curviligne';
  // Position du point au temps s (boucle) et chemin complet.
  const pos = (s: number): [number, number] => {
    if (kind === 'rect') {
      const k = (s % 2.2) / 2.2;
      return [cx, 78 + k * 128];
    }
    if (kind === 'circ') {
      const a = s * 1.6;
      return [cx + 48 * Math.sin(a), 128 - 48 * Math.cos(a)];
    }
    const k = (s % 2.4) / 2.4;
    return [cx - 46 + 92 * k, 200 - 4 * 112 * k * (1 - k)];
  };
  const [px, py] = pos(t);
  const trail = Array.from({ length: 7 }, (_, k) => pos(Math.max(0, t - (k + 1) * 0.16)));
  return (
    <g opacity={show ? 1 : 0.35}>
      <rect x={cx - 61} y={42} width={122} height={190} rx={14} fill="#FFFFFF" stroke={hl ? color : '#CBD5E1'} strokeWidth={hl ? 3 : 1.2} className={hl ? 'tr-pulse-soft' : undefined} />
      <text x={cx} y={60} fontSize={9.5} fontWeight={900} fill="#475569" textAnchor="middle">
        {title}
      </text>
      {kind === 'rect' && (
        <g>
          <ellipse cx={cx - 8} cy={72} rx={20} ry={8} fill="#CBD5E1" />
          <ellipse cx={cx + 10} cy={70} rx={16} ry={9} fill="#E2E8F0" />
          {show && <line x1={cx} y1={80} x2={cx} y2={206} stroke={color} strokeWidth={2} strokeDasharray="5 4" />}
          <path d={`M${px} ${py - 7} Q${px + 5} ${py} ${px} ${py + 3.5} Q${px - 5} ${py} ${px} ${py - 7} Z`} fill="#38BDF8" stroke="#0284C7" strokeWidth={0.8} />
          <rect x={cx - 40} y={208} width={80} height={5} rx={2} fill="#65A30D" />
        </g>
      )}
      {kind === 'circ' && (
        <g>
          <path d={`M${cx - 4} 214 L${cx - 2} 128 L${cx + 2} 128 L${cx + 4} 214 Z`} fill="#CBD5E1" />
          {show && <circle cx={cx} cy={128} r={48} fill="none" stroke={color} strokeWidth={2} strokeDasharray="5 4" />}
          {[0, 120, 240].map((d) => (
            <g key={d} transform={`rotate(${(t * 1.6 * 180) / Math.PI + d} ${cx} 128)`}>
              <path d={`M${cx - 3.5} 128 Q${cx - 6} 104 ${cx} 80 Q${cx + 5} 104 ${cx + 3.5} 128 Z`} fill="#F1F5F9" stroke="#94A3B8" strokeWidth={0.9} />
            </g>
          ))}
          <circle cx={cx} cy={128} r={4.5} fill="#64748B" />
          <circle cx={px} cy={py} r={4} fill={RED} />
        </g>
      )}
      {kind === 'curv' && (
        <g>
          {show && <path d={`M${cx - 46} 200 Q${cx} ${200 - 2 * 112} ${cx + 46} 200`} fill="none" stroke={color} strokeWidth={2} strokeDasharray="5 4" />}
          <rect x={cx - 52} y={204} width={104} height={5} rx={2} fill="#65A30D" />
          <circle cx={px} cy={py} r={6} fill="#F97316" stroke="#9A3412" strokeWidth={1} />
          <path d={`M${px - 6} ${py} Q${px} ${py - 2.5} ${px + 6} ${py}`} stroke="#9A3412" strokeWidth={0.8} fill="none" />
        </g>
      )}
      {trail.map(([x, y], k) => (
        <circle key={k} cx={x} cy={y} r={2.2} fill={color} opacity={0.5 - k * 0.06} />
      ))}
      {show && <Tag x={cx} y={228} text={name} color={color} fs={10} />}
    </g>
  );
};

/* ------------------------------------------------------------------ Décor « wheel » */

const Wheel: React.FC<{ cx: number; angle: number; valve?: boolean }> = ({ cx, angle, valve }) => (
  <g>
    <circle cx={cx} cy={HUB_Y} r={R_WHEEL} fill="none" stroke="#111827" strokeWidth={4} />
    <circle cx={cx} cy={HUB_Y} r={R_WHEEL - 3} fill="none" stroke="#94A3B8" strokeWidth={1.2} />
    <g transform={`rotate(${(angle * 180) / Math.PI} ${cx} ${HUB_Y})`}>
      {Array.from({ length: 8 }, (_, k) => (
        <line key={k} x1={cx} y1={HUB_Y} x2={cx} y2={HUB_Y - R_WHEEL + 3} stroke="#94A3B8" strokeWidth={0.9} transform={`rotate(${k * 45} ${cx} ${HUB_Y})`} />
      ))}
      {valve && (
        <g>
          <rect x={cx - 2.5} y={HUB_Y - R_VALVE - 4} width={5} height={8} rx={1.5} fill={RED} />
          <circle cx={cx} cy={HUB_Y - R_VALVE} r={3.6} fill={RED} stroke="#FFFFFF" strokeWidth={1.2} />
        </g>
      )}
    </g>
    <circle cx={cx} cy={HUB_Y} r={3} fill="#475569" />
  </g>
);

/** Vélo (roue arrière = celle de la valve) avec Yao dessus. bx = milieu du vélo. */
const Bike: React.FC<{ bx: number; angle: number }> = ({ bx, angle }) => {
  const rear = bx - 40;
  const front = bx + 40;
  const crank = bx - 4;
  const pa = angle * 0.6;
  const pedal = (o: number): [number, number] => [crank + 9 * Math.cos(pa + o), HUB_Y + 9 * Math.sin(pa + o)];
  const [p1x, p1y] = pedal(0);
  const [p2x, p2y] = pedal(Math.PI);
  const seat: [number, number] = [bx - 14, 152];
  const bar: [number, number] = [bx + 30, 146];
  return (
    <g>
      <ellipse cx={bx} cy={216} rx={80} ry={4} fill="#000" opacity={0.18} />
      {/* jambe arrière */}
      <path d={`M${seat[0] + 2} ${seat[1] - 4} L${(seat[0] + p2x) / 2 + 8} ${(seat[1] + p2y) / 2 - 4} L${p2x} ${p2y}`} stroke="#1E3A8A" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.75} />
      <Wheel cx={rear} angle={angle} valve />
      <Wheel cx={front} angle={angle} />
      {/* cadre */}
      <path d={`M${rear} ${HUB_Y} L${crank} ${HUB_Y} L${seat[0]} ${seat[1] + 6} Z M${crank} ${HUB_Y} L${bx + 26} ${156} L${seat[0]} ${seat[1] + 6} M${bx + 26} 156 L${front} ${HUB_Y}`} stroke={GREEN} strokeWidth={4} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <rect x={seat[0] - 9} y={seat[1]} width={16} height={5} rx={2.5} fill={INK} />
      <path d={`M${bx + 26} 156 L${bar[0]} ${bar[1]} L${bar[0] + 9} ${bar[1] - 1}`} stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      <circle cx={crank} cy={HUB_Y} r={5} fill="none" stroke="#475569" strokeWidth={2} />
      {/* Yao */}
      <path d={`M${seat[0]} ${seat[1] - 2} L${bx + 6} ${118}`} stroke={GREEN} strokeWidth={10} strokeLinecap="round" />
      <path d={`M${bx + 4} 122 L${bar[0] + 6} ${bar[1] - 1}`} stroke="#6B4226" strokeWidth={4} strokeLinecap="round" />
      <circle cx={bx + 10} cy={107} r={8} fill="#6B4226" />
      <path d={`M${bx + 2} 104 Q${bx + 10} 94 ${bx + 18} 104 Z`} fill="#111827" />
      <path d={`M${seat[0] + 2} ${seat[1] - 4} L${(seat[0] + p1x) / 2 + 8} ${(seat[1] + p1y) / 2 - 4} L${p1x} ${p1y}`} stroke="#1E3A8A" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x={p1x - 4} y={p1y - 1.5} width={8} height={3} rx={1} fill={INK} />
    </g>
  );
};

const Road: React.FC<{ cam: number }> = ({ cam }) => (
  <g>
    <defs>
      <linearGradient id="tr-sky2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#38BDF8" />
        <stop offset="1" stopColor="#BAE6FD" />
      </linearGradient>
    </defs>
    <rect x={-3000} y={-3000} width={6400} height={3190} fill="url(#tr-sky2)" />
    <circle cx={340} cy={46} r={18} fill="#FDE047" />
    {/* collines au loin (bougent moins vite) */}
    {Array.from({ length: 10 }, (_, k) => {
      const x = (((-200 + k * 160 - cam * 0.3) % 1600) + 1600) % 1600 - 300;
      return <ellipse key={k} cx={x} cy={192} rx={110} ry={46} fill={k % 2 ? '#86EFAC' : '#4ADE80'} />;
    })}
    {/* arbres */}
    {Array.from({ length: 8 }, (_, k) => {
      const x = (((k * 150 - cam) % 1200) + 1200) % 1200 - 200;
      return (
        <g key={k}>
          <rect x={x - 3} y={160} width={6} height={30} rx={2} fill="#7C4A1E" />
          <circle cx={x} cy={152} r={17} fill="#15803D" />
          <circle cx={x - 9} cy={160} r={11} fill="#16A34A" />
        </g>
      );
    })}
    <rect x={-3000} y={188} width={6400} height={26} fill="#65A30D" />
    {/* route */}
    <rect x={-3000} y={214} width={6400} height={30} fill="#475569" />
    {Array.from({ length: 16 }, (_, k) => {
      const x = (((k * 44 - cam) % 704) + 704) % 704 - 100;
      return <rect key={k} x={x} y={228} width={22} height={3} rx={1.5} fill="#F8FAFC" opacity={0.85} />;
    })}
    <rect x={-3000} y={244} width={6400} height={3000} fill="#0B2A1A" />
  </g>
);

const ViewBadge: React.FC<{ view: WheelView }> = ({ view }) => {
  const text = view === 'bike' ? 'Vu depuis le vélo' : 'Vu depuis le sol';
  const w = text.length * 6.3 + 40;
  return (
    <g key={view} className="tr-pop">
      <rect x={200 - w / 2} y={10} width={w} height={24} rx={12} fill={INK} opacity={0.85} />
      <g transform={`translate(${200 - w / 2 + 17} 22)`}>
        <path d="M-9 0 Q0 -8 9 0 Q0 8 -9 0 Z" fill="#FFFFFF" />
        <circle r={3.4} fill={BLUE} />
        <circle r={1.4} fill={INK} />
      </g>
      <text x={200 - w / 2 + 32} y={26.5} fontSize={12} fontWeight={800} fill="#FFFFFF">
        {text}
      </text>
    </g>
  );
};

const RecapCard: React.FC = () => {
  const rows = [
    { c: INK, a: 'Repère de temps', b: 'origine des dates t = 0 s (on la choisit), en secondes' },
    { c: BLUE, a: 'Durée', b: 'Δt = t₂ − t₁ : toujours positive' },
    { c: ORANGE, a: 'Trajectoire', b: 'toutes les positions successives du mobile' },
    { c: PURPLE, a: 'Trois types', b: 'rectiligne · circulaire · curviligne' },
    { c: GREEN, a: 'Attention', b: 'elle dépend du référentiel' },
  ];
  return (
    <g className="tr-fade">
      <rect x={14} y={8} width={372} height={284} rx={18} fill="#FFFFFF" />
      <text x={200} y={34} fontSize={15} fontWeight={900} fill={INK} textAnchor="middle">
        À retenir
      </text>
      {rows.map((r, i) => (
        <g key={r.a}>
          <rect x={28} y={46 + i * 48} width={344} height={42} rx={11} fill="#F8FAFC" />
          <rect x={28} y={46 + i * 48} width={6} height={42} rx={3} fill={r.c} />
          <text x={44} y={63 + i * 48} fontSize={11} fontWeight={800} fill="#64748B">
            {r.a}
          </text>
          <text x={44} y={80 + i * 48} fontSize={12} fontWeight={900} fill={r.c === INK ? '#1E293B' : r.c}>
            {r.b}
          </text>
        </g>
      ))}
    </g>
  );
};

/* ------------------------------------------------------------------ Scène */

export const TrackStage: React.FC<StageProps<TrackState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const [now, setNow] = useState(0);
  const [sceneStart, setSceneStart] = useState<{ scene: number; t: number }>({ scene: sceneIndex, t: 0 });
  const [userView, setUserView] = useState<WheelView>('bike');
  const [tried, setTried] = useState<{ scene: number; views: WheelView[] }>({ scene: sceneIndex, views: [] });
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

  const triedSet = new Set(tried.scene === sceneIndex ? tried.views : []);
  const pick = (v: WheelView) => {
    setUserView(v);
    const next = new Set(triedSet);
    next.add(v);
    setTried({ scene: sceneIndex, views: [...next] });
    if (next.size >= 2 && !doneSent.current) {
      doneSent.current = true;
      onInteractiveDone();
    }
  };

  /* -------- race -------- */
  const sim = state.race === 'play' ? Math.min(e * SIM_RATE, T2) : state.race === 'done' ? T2 : 0;
  const runT = state.race === 'play' ? e * SIM_RATE : state.race === 'done' ? T2 + 2 : 0;
  const ax = awaX(runT);
  const running = state.race === 'play' && runT > T1 && runT < T2 + 1.5;
  const phase = running ? (runT - T1) * 7 : 0;
  const dotTimes = state.dots ? Array.from({ length: T2 - T1 + 1 }, (_, k) => T1 + k).filter((T) => T <= sim + 1e-6) : [];

  /* -------- wheel -------- */
  const view = interactive ? userView : (state.view ?? 'bike');
  const wt = still ? 5.2 : e;
  const ls = view === 'ground' ? Math.floor(wt / LOOP) * LOOP : 0; // début de la traversée en cours
  const bikeWorld = BIKE_V * wt;
  const angle = bikeWorld / R_WHEEL;
  const bxGround = -70 + BIKE_V * (wt - ls);
  const bx = view === 'bike' ? BIKE_SCREEN_X : bxGround;
  const cam = view === 'bike' ? bikeWorld - BIKE_SCREEN_X : 0;
  const valveAt = (s: number): [number, number] => {
    const a = (BIKE_V * s) / R_WHEEL;
    const hub = view === 'bike' ? BIKE_SCREEN_X - 40 : -70 + BIKE_V * (s - ls) - 40;
    return [hub + R_VALVE * Math.sin(a), HUB_Y - R_VALVE * Math.cos(a)];
  };
  const tracePts: string[] = [];
  if (state.mode === 'wheel' && state.trace) {
    const from = view === 'bike' ? Math.max(0, wt - (2 * Math.PI * R_WHEEL) / BIKE_V) : ls;
    for (let s = from; s <= wt + 1e-6; s += 0.03) {
      const [x, y] = valveAt(s);
      tracePts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
  }
  const [vx, vy] = valveAt(wt);

  const controls = interactive && state.mode === 'wheel' && (
    <div
      className={
        fill
          ? 'rounded-2xl border border-white/15 bg-slate-950/60 p-3.5 text-white shadow-lg backdrop-blur-md'
          : 'mt-3 rounded-2xl border border-blue-200 bg-blue-50/70 p-3.5 dark:border-blue-500/30 dark:bg-blue-500/10'
      }
    >
      <p className={`mb-2 text-sm font-bold ${fill ? 'text-white' : 'text-slate-800 dark:text-slate-100'}`}>D’où tu regardes la valve ?</p>
      <div className="grid grid-cols-2 gap-2">
        {(
          [
            ['bike', 'Depuis le vélo'],
            ['ground', 'Depuis le sol'],
          ] as const
        ).map(([v, label]) => (
          <button
            key={v}
            type="button"
            onClick={() => pick(v)}
            className={`rounded-xl px-3 py-2.5 text-sm font-bold transition active:scale-[0.98] ${
              view === v ? 'bg-blue-600 text-white shadow-sm' : fill ? 'bg-white/10 text-white' : 'bg-white text-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {label}
            {triedSet.has(v) ? ' ✓' : ''}
          </button>
        ))}
      </div>
      <p className={`mt-2 text-xs font-bold ${fill ? 'text-white/70' : 'text-slate-500 dark:text-slate-400'}`}>
        {triedSet.size >= 2 ? 'Bien ! Même valve, deux trajectoires différentes.' : 'Essaie les deux, et regarde le dessin de la valve.'}
      </p>
    </div>
  );

  return (
    <div className={fill ? 'absolute inset-0' : undefined}>
      <div className={fill ? 'absolute inset-0' : 'relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-sky-300'}>
        <svg viewBox="0 0 400 300" className={`absolute inset-0 h-full w-full select-none ${fill ? 'overflow-visible' : ''}`} role="img" aria-label="Le temps et la trajectoire d'un mouvement">
          {state.mode === 'race' && (
            <g>
              <Stadium />
              {/* positions marquées chaque seconde, puis reliées */}
              {state.path && dotTimes.length > 1 && (
                <line x1={awaX(T1)} y1={TRACK_Y - 30} x2={awaX(dotTimes[dotTimes.length - 1])} y2={TRACK_Y - 30} stroke={ORANGE} strokeWidth={3} className="tr-fade" />
              )}
              {dotTimes.map((T) => (
                <circle key={T} cx={awaX(T)} cy={TRACK_Y - 30} r={3.6} fill="#FFFFFF" stroke={ORANGE} strokeWidth={2} />
              ))}
              {state.path && dotTimes.length > 1 && <Tag x={200} y={TRACK_Y - 44} text="trajectoire rectiligne" color={ORANGE} />}
              <Runner x={ax} phase={phase} running={running} />
              {state.focus === 'awa' && <circle cx={ax} cy={TRACK_Y - 28} r={26} fill="none" stroke="#F59E0B" strokeWidth={3} className="tr-pulse" />}

              {/* chronos */}
              <Stopwatch x={state.yao ? 130 : 200} y={52} t={sim} color={BLUE} who="Awa" />
              {state.yao && <Stopwatch x={270} y={52} t={sim + YAO_SHIFT} color={GREEN} who="Yao" />}
              {state.focus === 'chrono' && <circle cx={state.yao ? 130 : 200} cy={52} r={38} fill="none" stroke="#F59E0B" strokeWidth={3} className="tr-pulse" />}

              {/* axe du temps */}
              {state.timeline && (
                <g className="tr-fade">
                  <TimeAxis y={TL_Y} color="#BFDBFE" shift={0} label="Awa" />
                  <circle cx={tx(0)} cy={TL_Y} r={4} fill="#FDE047" />
                  {!state.dates && <Tag x={tx(0) + 4} y={TL_Y - 10} text="t = 0 s : origine des dates" color="#CA8A04" fs={9.5} />}
                  {state.race === 'play' && sim < T2 && <path d={`M${tx(sim)} ${TL_Y - 4} l-4 -7 h8 Z`} fill="#FDE047" />}
                </g>
              )}
              {state.timeline && state.yao && (
                <g className="tr-fade">
                  <TimeAxis y={TL2_Y} color="#BBF7D0" shift={YAO_SHIFT} label="Yao" />
                  <circle cx={tx(-YAO_SHIFT)} cy={TL2_Y} r={3.4} fill="#BBF7D0" />
                </g>
              )}
              {state.dates && sim >= T1 && (
                <g>
                  <line x1={tx(T1)} y1={TL_Y - 16} x2={tx(T1)} y2={state.yao ? TL2_Y : TL_Y} stroke="#FFFFFF" strokeWidth={1.2} strokeDasharray="3 3" />
                  <Tag x={tx(T1)} y={TL_Y - 18} text="t₁ = 3 s" color={BLUE} fs={9.5} />
                  {state.yao && <Tag x={tx(T1) - 2} y={TL2_Y + 24} text="t₁ = 6 s" color={GREEN} fs={9.5} />}
                </g>
              )}
              {state.dates && sim >= T2 && (
                <g>
                  <line x1={tx(T2)} y1={TL_Y - 16} x2={tx(T2)} y2={state.yao ? TL2_Y : TL_Y} stroke="#FFFFFF" strokeWidth={1.2} strokeDasharray="3 3" />
                  <Tag x={tx(T2)} y={TL_Y - 18} text="t₂ = 15 s" color={BLUE} fs={9.5} />
                  {state.yao && <Tag x={tx(T2)} y={TL2_Y + 24} text="t₂ = 18 s" color={GREEN} fs={9.5} />}
                </g>
              )}
              {state.delta && sim >= T2 && (
                <g className="tr-fade">
                  <path d={`M${tx(T1)} ${(state.yao ? TL2_Y + 34 : TL_Y + 20)} v5 H${tx(T2)} v-5`} fill="none" stroke="#FDE047" strokeWidth={2} />
                  <Tag x={(tx(T1) + tx(T2)) / 2} y={state.yao ? TL2_Y + 56 : TL_Y + 38} text={state.yao ? 'Δt = 12 s pour les deux' : 'Δt = t₂ − t₁ = 15 − 3 = 12 s'} color="#CA8A04" fs={9.5} />
                </g>
              )}
            </g>
          )}

          {state.mode === 'types' && (
            <g>
              <rect x={-3000} y={-3000} width={6400} height={6400} fill="#E0F2FE" />
              <rect x={-3000} y={244} width={6400} height={3000} fill="#0B2A1A" />
              {(['rect', 'circ', 'curv'] as const).map((k) => (
                <TypeCard key={k} kind={k} t={still ? 1.3 : e} show={(state.types ?? []).includes(k)} hl={state.highlight === k} />
              ))}
            </g>
          )}

          {state.mode === 'wheel' && (
            <g>
              <Road cam={cam} />
              {tracePts.length > 1 && <polyline points={tracePts.join(' ')} fill="none" stroke={RED} strokeWidth={2.6} strokeLinejoin="round" strokeLinecap="round" />}
              <Bike bx={bx} angle={angle} />
              {state.focus === 'valve' && <circle cx={vx} cy={vy} r={12} fill="none" stroke="#F59E0B" strokeWidth={3} className="tr-pulse" />}
              {state.trace && tracePts.length > 20 && (
                <Tag x={200} y={68} text={view === 'bike' ? 'la valve fait un cercle : circulaire' : 'la valve fait des arches : curviligne'} color={view === 'bike' ? ORANGE : PURPLE} />
              )}
              <ViewBadge view={view} />
            </g>
          )}

          {state.overlay && <rect x={-3000} y={-3000} width={6400} height={6400} fill="#020617" opacity={0.55} className="tr-fade" />}
          {state.overlay === 'recap' && <RecapCard />}
        </svg>
      </div>

      {fill ? controlsHost && controls && createPortal(controls, controlsHost) : controls}

      {/* Aperçu figé (captures) : pas d'animation d'apparition, tout est déjà en place. */}
      {!still && (
        <style>{`
          .tr-pulse{animation:tr-pulse 1.3s ease-in-out infinite}
          @keyframes tr-pulse{0%,100%{opacity:.35}50%{opacity:1}}
          .tr-pulse-soft{animation:tr-pulse-soft 1.6s ease-in-out infinite}
          @keyframes tr-pulse-soft{0%,100%{stroke-opacity:.5}50%{stroke-opacity:1}}
          .tr-fade{animation:tr-fade .6s ease-out both}
          @keyframes tr-fade{from{opacity:0}to{opacity:1}}
          .tr-pop{animation:tr-pop .45s cubic-bezier(.3,1.5,.5,1) both;transform-box:fill-box;transform-origin:center}
          @keyframes tr-pop{from{opacity:0;transform:scale(.7)}to{opacity:1;transform:scale(1)}}
        `}</style>
      )}
    </div>
  );
};
