/**
 * Les ondes sismiques P, S et L (1re C, SVT, leçon 1, mini-leçon 2 ; même sujet en 1re D, leçon 6, mini-leçon 3).
 * Fait avec le kit partagé.
 *  - « section » : une coupe du sol. Le séisme naît au foyer (hypocentre) ; l'épicentre est juste au-dessus. Les
 *    fronts des ondes P (bleu) et S (orange) partent du foyer, l'onde L (vert) court le long de la surface. Une
 *    station enregistre le sismogramme en direct ; sa maison tremble surtout avec S et L ;
 *  - « sismo » : un grand sismogramme (P petite amplitude, S moyenne, L grande, dans cet ordre) ;
 *  - « motion » : comment bougent les particules du sol (P : dans le sens de la propagation ; S : perpendiculaire ;
 *    L : en rond, surtout en surface) ;
 *  - « liquid » : S ne traverse pas un liquide, P oui ;
 *  - « hodo » : l'hodographe (temps d'arrivée en fonction de la distance à l'épicentre) ;
 *  - « lab » : l'élève place la station plus ou moins loin ; le sismogramme s'enregistre et l'hodographe se
 *    construit point par point.
 * Vitesses typiques dans la croûte (dessin) : P ≈ 6 km/s, S ≈ 3,5 km/s, L ≈ 2,8 km/s.
 */
import React, { useEffect, useState } from 'react';
import type { StageProps } from '../types';
import { Label, LabPanel, RecapCard, StageShell, Tag, TopCard } from '../parts/kit';
import { COL, T, fmt, useSceneClock, type Part } from '../parts/kitBase';

type CardKey = 'seisme' | 'ondes' | 'sismo' | 'P' | 'S' | 'liquide' | 'L' | 'trois' | 'degats' | 'hodo';
type Wave = 'P' | 'S' | 'L';

export interface SeismicState {
  mode: 'section' | 'sismo' | 'motion' | 'liquid' | 'hodo' | 'lab';
  /** section : les noms (foyer, épicentre, station). */
  marks?: boolean;
  /** section : on regarde la maison de la station (dégâts). */
  house?: boolean;
  /** section : le séisme se produit (sinon, l'image avant). */
  run?: boolean;
  /** motion : une onde, ou les trois. */
  wave?: Wave | 'all';
  card?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, red: RED, ink: INK, muted: MUTED } = COL;
const WC: Record<Wave, string> = { P: BLUE, S: ORANGE, L: GREEN };
const FADE = 0.4;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const SKY = '#E0F2FE';
const SOIL = '#F5E6D3';
const SOIL2 = '#EAD5BA';
const SURF = '#92400E';

/** Un train d'ondes qui arrive à u = 0 : il démarre vite et s'éteint en `dur`. */
const pk = (u: number, dur: number, period: number) => (u < 0 ? 0 : Math.sin((2 * Math.PI * u) / period) * Math.min(1, u / (period * 0.4)) * Math.exp(-u / dur));

/* ------------------------------------------------------------------ La coupe du sol */

const FX = 130;
const FY = 196;
const GY = 92;
const SX = 330;
const VP = 64;
const VS = 38;
const VL = 28;
const SEC_CYCLE = 13.5;
const DS = Math.hypot(SX - FX, FY - GY);
const TP = DS / VP;
const TS = DS / VS;
const TE = (FY - GY) / VS;
const TL = TE + (SX - FX) / VL;
const traceAt = (t: number) => 2.6 * pk(t - TP, 0.9, 0.16) + 6.5 * pk(t - TS, 1.3, 0.24) + 12 * pk(t - TL, 2, 0.4);

const House: React.FC<{ x: number; dx: number }> = ({ x, dx }) => (
  <g transform={`translate(${x + dx} 0) rotate(${dx * 1.2} 0 ${GY})`}>
    <rect x={-12} y={GY - 18} width={24} height={18} fill="#FFFFFF" stroke={INK} strokeWidth={1.3} />
    <path d={`M-15 ${GY - 17} L0 ${GY - 30} L15 ${GY - 17} Z`} fill={RED} stroke={INK} strokeWidth={1.2} />
    <rect x={-4} y={GY - 10} width={8} height={10} fill="#CBD5E1" />
  </g>
);

const Section: React.FC<{ t: number; marks?: boolean; house?: boolean }> = ({ t, marks, house }) => {
  const rP = VP * t;
  const rS = VS * t;
  // la surface ondule au passage de l'onde L
  const xL = t > TE ? VL * (t - TE) : -1;
  let surf = '';
  for (let x = 8; x <= 392; x += 3) {
    let y = GY;
    if (xL >= 0)
      for (const dir of [-1, 1]) {
        const u = (x - FX) * dir - xL;
        if (u < 0 && u > -60) y -= 3.4 * Math.sin((u / 60) * Math.PI * 3) * (1 + u / 60) * Math.min(1, -u / 8);
      }
    surf += `${x === 8 ? 'M' : 'L'}${x} ${y.toFixed(1)}`;
  }
  const tr = traceAt(t);
  // le sismogramme de la station
  // dans le ciel, entre l'épicentre et la maison (qui reste visible)
  const BX0 = 150;
  const BW = 150;
  const k = (BW - 8) / SEC_CYCLE;
  let d = '';
  for (let s = 0; s <= t; s += 0.03) d += `${s === 0 ? 'M' : 'L'}${(BX0 + 4 + s * k).toFixed(1)} ${(72 - traceAt(s)).toFixed(1)}`;
  return (
    <g>
      <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      <defs>
        <clipPath id="seis-ground">
          <rect x={8} y={GY} width={384} height={146} />
        </clipPath>
      </defs>
      <rect x={8} y={52} width={384} height={GY - 52} fill={SKY} />
      <rect x={8} y={GY} width={384} height={146} rx={0} fill={SOIL} />
      <rect x={8} y={150} width={384} height={88} fill={SOIL2} opacity={0.6} />
      <g clipPath="url(#seis-ground)">
        {t > 0 && (
          <g>
            <circle cx={FX} cy={FY} r={rP} fill="none" stroke={BLUE} strokeWidth={2.6} opacity={0.9} />
            <circle cx={FX} cy={FY} r={Math.max(0, rP - 10)} fill="none" stroke={BLUE} strokeWidth={1.2} opacity={0.4} />
            <circle cx={FX} cy={FY} r={rS} fill="none" stroke={ORANGE} strokeWidth={3.2} opacity={0.9} />
            <circle cx={FX} cy={FY} r={Math.max(0, rS - 12)} fill="none" stroke={ORANGE} strokeWidth={1.4} opacity={0.4} />
          </g>
        )}
      </g>
      <path d={surf} fill="none" stroke={SURF} strokeWidth={2} />
      {xL >= 0 &&
        [-1, 1].map((dir) => {
          const x = FX + dir * xL;
          return x > 8 && x < 392 ? <circle key={dir} cx={x} cy={GY} r={3.2} fill={GREEN} /> : null;
        })}
      {/* foyer, épicentre */}
      <path d={`M${FX} ${FY - 7} L${FX + 2} ${FY - 2} L${FX + 7} ${FY} L${FX + 2} ${FY + 2} L${FX} ${FY + 7} L${FX - 2} ${FY + 2} L${FX - 7} ${FY} L${FX - 2} ${FY - 2} Z`} fill={RED} />
      <path d={`M${FX - 5} ${GY - 8} L${FX + 5} ${GY - 8} L${FX} ${GY - 1} Z`} fill={RED} />
      <line x1={FX} y1={GY + 2} x2={FX} y2={FY - 9} stroke={RED} strokeWidth={0.9} strokeDasharray="3 3" opacity={0.6} />
      <House x={SX} dx={house || t > 0 ? tr * 0.35 : 0} />
      {/* sismographe */}
      <rect x={BX0} y={54} width={BW} height={34} rx={5} fill="#FFFFFF" stroke="#94A3B8" strokeWidth={1} />
      <line x1={BX0 + 4} y1={72} x2={BX0 + BW - 4} y2={72} stroke="#E2E8F0" strokeWidth={0.8} />
      {t > 0 && <path d={d} fill="none" stroke={INK} strokeWidth={1} />}
      {(['P', 'S', 'L'] as Wave[]).map((w) => {
        const ta = w === 'P' ? TP : w === 'S' ? TS : TL;
        return t >= ta ? (
          <text key={w} x={BX0 + 4 + ta * k} y={62} fontSize={7.7} fontWeight={900} fill={WC[w]} textAnchor="middle">
            {w}
          </text>
        ) : null;
      })}
      <line x1={SX - 16} y1={GY - 14} x2={BX0 + BW} y2={78} stroke="#94A3B8" strokeWidth={0.8} strokeDasharray="2 2" />
      {marks && (
        <g className="sp2-fade">
          <Label x={FX + 62} y={FY + 4} text="foyer (hypocentre)" color={RED} fs={9.2} />
          <Label x={FX - 52} y={GY - 14} text="épicentre" color={RED} fs={9.2} />
          <Label x={SX} y={GY + 14} text="station" color={INK} fs={9.2} />
          <Label x={BX0 + 34} y={98} text="sismogramme" color={MUTED} fs={9.3} />
        </g>
      )}
      {t > 0.3 && (
        <g>
          <Tag x={48} y={110} text="onde P" color={BLUE} fs={9.3} />
          <Tag x={48} y={126} text="onde S" color={ORANGE} fs={9.3} />
          <Tag x={48} y={142} text="onde L" color={GREEN} fs={9.3} />
        </g>
      )}
      {house && t > TS && (
        <g className="sp2-fade">
          <Tag x={SX} y={GY + 34} text={t > TL ? 'L : ça secoue fort !' : 'S : ça secoue'} color={t > TL ? GREEN : ORANGE} fs={9.3} />
        </g>
      )}
      {house && t > TP && t < TS && (
        <g className="sp2-fade">
          <Tag x={SX} y={GY + 34} text="P : un grondement sourd" color={BLUE} fs={7} />
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Le grand sismogramme */

const SIS_T = { P: 1, S: 3.4, L: 6 };
const SIS_CYCLE = 12;
const sisAt = (t: number) => 7 * pk(t - SIS_T.P, 0.8, 0.13) + 20 * pk(t - SIS_T.S, 1.1, 0.2) + 40 * pk(t - SIS_T.L, 1.6, 0.34);

const Sismo: React.FC<{ e: number; still?: boolean }> = ({ e, still }) => {
  const c = still ? 10 : e % SIS_CYCLE;
  const t = Math.min(c, 10);
  const op = still ? 1 : 0.25 + 0.75 * Math.min(1, (SIS_CYCLE - c) / FADE, e >= SIS_CYCLE ? c / FADE : 1);
  const x0 = 24;
  const k = 350 / 10;
  let d = '';
  for (let s = 0; s <= t; s += 0.015) d += `${s === 0 ? 'M' : 'L'}${(x0 + s * k).toFixed(1)} ${(138 - sisAt(s)).toFixed(1)}`;
  const info: Record<Wave, string> = { P: 'P : petite amplitude', S: 'S : moyenne', L: 'L : grande amplitude' };
  return (
    <g>
      <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      <g opacity={op}>
        <line x1={x0} y1={138} x2={x0 + 352} y2={138} stroke="#E2E8F0" strokeWidth={1} />
        <path d={d} fill="none" stroke={INK} strokeWidth={1.3} />
        {(['P', 'S', 'L'] as Wave[]).map((w, j) =>
          t >= SIS_T[w] ? (
            <g key={w} className="sp2-fade">
              <line x1={x0 + SIS_T[w] * k} y1={86} x2={x0 + SIS_T[w] * k} y2={196} stroke={WC[w]} strokeWidth={1.1} strokeDasharray="3 3" />
              <Tag x={x0 + SIS_T[w] * k + 40} y={j === 2 ? 78 : 84} text={info[w]} color={WC[w]} fs={8.9} />
            </g>
          ) : null,
        )}
        <text x={x0 + 350} y={214} fontSize={9.2} fontWeight={900} fill={MUTED} textAnchor="end">
          temps →
        </text>
        <text x={x0} y={214} fontSize={9.2} fontWeight={900} fill={MUTED}>
          sismogramme
        </text>
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ Le mouvement des particules */

const Row: React.FC<{ w: Wave; t: number; y: number; rows: number; dy: number; amp: number; x0?: number; x1?: number; stopAt?: number }> = ({ w, t, y, rows, dy, amp, x0 = 40, x1 = 380, stopAt }) => {
  const dots: React.ReactNode[] = [];
  const kx = (2 * Math.PI) / 96;
  const om = 2 * Math.PI * 0.7;
  const cols = Math.round((x1 - x0) / 13);
  const hi = Math.floor(cols / 2);
  for (let r = 0; r < rows; r++)
    for (let c = 0; c <= cols; c++) {
      const bx = x0 + c * 13;
      const by = y + (r - (rows - 1) / 2) * dy;
      const ph = kx * bx - om * t;
      // l'onde n'est pas encore arrivée à gauche de son front, et S s'arrête au liquide
      const front = 20 + 140 * t;
      let a = bx < front ? amp * clamp01((front - bx) / 30) : 0;
      if (stopAt !== undefined && bx > stopAt) a = 0;
      let x = bx;
      let yy = by;
      if (w === 'P') x += a * Math.sin(ph);
      else if (w === 'S') yy += a * Math.sin(ph);
      else {
        const depth = [1, 0.6, 0.35, 0.2, 0.12][r] ?? 0.1;
        x += a * depth * Math.cos(ph);
        yy -= a * depth * Math.sin(ph);
      }
      const isHi = c === hi && r === Math.min(1, rows - 1);
      dots.push(<circle key={`${r}-${c}`} cx={x} cy={yy} r={isHi ? 3.4 : 2.4} fill={isHi ? RED : WC[w]} opacity={isHi ? 1 : 0.85} />);
      if (isHi) dots.push(<circle key="ring" cx={bx} cy={by} r={amp + 2} fill="none" stroke={RED} strokeWidth={0.6} strokeDasharray="2 2" opacity={0.6} />);
    }
  return <g>{dots}</g>;
};

const MOTION_TXT: Record<Wave, [string, string]> = {
  P: ['onde P : compression', 'les particules vont et viennent dans le sens de la propagation'],
  S: ['onde S : cisaillement', 'les particules bougent perpendiculairement à la propagation'],
  L: ['onde L : torsion, en surface', 'les particules tournent, surtout près de la surface'],
};

const Motion: React.FC<{ e: number; still?: boolean; wave: Wave | 'all' }> = ({ e, still, wave }) => {
  const t = still ? 6.3 : e;
  if (wave === 'all')
    return (
      <g>
        <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
        {(['P', 'S', 'L'] as Wave[]).map((w, j) => {
          const y = 84 + j * 56;
          return (
            <g key={w}>
              <circle cx={24} cy={y} r={11} fill={WC[w]} />
              <text x={24} y={y + 4} fontSize={11} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
                {w}
              </text>
              <Row w={w} t={t} y={y} rows={2} dy={11} amp={4} x0={46} />
              <text x={386} y={y + 24} fontSize={9.3} fontWeight={900} fill={WC[w]} textAnchor="end">
                {MOTION_TXT[w][0]}
              </text>
            </g>
          );
        })}
      </g>
    );
  return (
    <g>
      <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      {wave === 'L' && <rect x={8} y={52} width={384} height={46} fill={SKY} />}
      {wave === 'L' && <rect x={8} y={98} width={384} height={140} fill={SOIL} opacity={0.7} />}
      <text x={40} y={72} fontSize={9.2} fontWeight={900} fill={MUTED}>
        propagation
      </text>
      <line x1={98} y1={69} x2={150} y2={69} stroke={MUTED} strokeWidth={1.6} />
      <path d="M150 65 L157 69 L150 73 Z" fill={MUTED} />
      <Row w={wave} t={t} y={wave === 'L' ? 134 : 140} rows={5} dy={14} amp={6.5} />
      <Tag x={200} y={206} text={MOTION_TXT[wave][0]} color={WC[wave]} fs={9.2} />
      <text x={200} y={224} fontSize={9.2} fontWeight={900} fill={MUTED} textAnchor="middle">
        {MOTION_TXT[wave][1]}
      </text>
      {wave === 'L' && (
        <text x={386} y={94} fontSize={9.3} fontWeight={900} fill={SURF} textAnchor="end">
          surface du sol
        </text>
      )}
    </g>
  );
};

const Liquid: React.FC<{ e: number; still?: boolean }> = ({ e, still }) => {
  const t = still ? 4 : e % 9;
  return (
    <g>
      <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      <rect x={8} y={74} width={144} height={150} fill={SOIL} />
      <rect x={152} y={74} width={96} height={150} fill="#BFDBFE" />
      <rect x={248} y={74} width={144} height={150} fill={SOIL} />
      <text x={80} y={68} fontSize={9.2} fontWeight={900} fill={SURF} textAnchor="middle">
        solide
      </text>
      <text x={200} y={68} fontSize={9.2} fontWeight={900} fill={BLUE} textAnchor="middle">
        liquide
      </text>
      <text x={320} y={68} fontSize={9.2} fontWeight={900} fill={SURF} textAnchor="middle">
        solide
      </text>
      <Row w="P" t={t} y={112} rows={2} dy={11} amp={4.5} x0={18} x1={384} />
      <Row w="S" t={t} y={182} rows={2} dy={11} amp={5} x0={18} x1={384} stopAt={150} />
      <Tag x={330} y={140} text="P traverse tout" color={BLUE} fs={9.2} />
      {t > 1 && (
        <g className="sp2-fade">
          <line x1={146} y1={168} x2={158} y2={180} stroke={RED} strokeWidth={2.4} />
          <line x1={158} y1={168} x2={146} y2={180} stroke={RED} strokeWidth={2.4} />
          <Tag x={300} y={212} text="S ne passe pas dans le liquide" color={ORANGE} fs={9.2} />
        </g>
      )}
      <text x={14} y={96} fontSize={9.2} fontWeight={900} fill={BLUE}>
        onde P
      </text>
      <text x={14} y={166} fontSize={9.2} fontWeight={900} fill={ORANGE}>
        onde S
      </text>
    </g>
  );
};

/* ------------------------------------------------------------------ L'hodographe */

const V_KM = { P: 6, S: 3.5, L: 2.8 };
const Hodo: React.FC<{ e: number; still?: boolean }> = ({ e, still }) => {
  const OX = 64;
  const OY = 222;
  const sx = 300 / 1000;
  const sy = 140 / 400;
  const grow = still ? 1 : clamp01((e - 0.5) / 3);
  const st = still ? 1 : clamp01((e - 4) / 0.6);
  const D = 700;
  return (
    <g>
      <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      <line x1={OX} y1={OY} x2={OX + 312} y2={OY} stroke={INK} strokeWidth={1.3} />
      <line x1={OX} y1={OY} x2={OX} y2={68} stroke={INK} strokeWidth={1.3} />
      {[250, 500, 750, 1000].map((d) => (
        <g key={d}>
          <line x1={OX + d * sx} y1={OY} x2={OX + d * sx} y2={OY + 3} stroke={INK} strokeWidth={1} />
          <text x={OX + d * sx} y={OY + 12} fontSize={9.3} fontWeight={800} fill={MUTED} textAnchor="middle">
            {d}
          </text>
        </g>
      ))}
      {[100, 200, 300, 400].map((s) => (
        <g key={s}>
          <line x1={OX - 3} y1={OY - s * sy} x2={OX} y2={OY - s * sy} stroke={INK} strokeWidth={1} />
          <text x={OX - 5} y={OY - s * sy + 2.5} fontSize={9.3} fontWeight={800} fill={MUTED} textAnchor="end">
            {s}
          </text>
        </g>
      ))}
      <text x={OX + 312} y={OY - 5} fontSize={7.7} fontWeight={900} fill={MUTED} textAnchor="end">
        distance à l’épicentre (km)
      </text>
      <text x={OX + 5} y={66} fontSize={9.3} fontWeight={900} fill={MUTED}>
        temps d’arrivée (s)
      </text>
      {(['P', 'S', 'L'] as Wave[]).map((w) => {
        const dEnd = 1000 * grow;
        const tEnd = dEnd / V_KM[w];
        return (
          <g key={w}>
            <line x1={OX} y1={OY} x2={OX + dEnd * sx} y2={OY - tEnd * sy} stroke={WC[w]} strokeWidth={2.4} strokeLinecap="round" />
            {grow > 0.95 && (
              <text x={OX + dEnd * sx + 6} y={OY - tEnd * sy + 3} fontSize={9.2} fontWeight={900} fill={WC[w]}>
                {w}
              </text>
            )}
          </g>
        );
      })}
      {st > 0.02 && (
        <g opacity={st}>
          <line x1={OX + D * sx} y1={OY} x2={OX + D * sx} y2={OY - (D / V_KM.L) * sy - 8} stroke={INK} strokeWidth={1} strokeDasharray="3 3" />
          {(['P', 'S', 'L'] as Wave[]).map((w) => (
            <circle key={w} cx={OX + D * sx} cy={OY - (D / V_KM[w]) * sy} r={3.4} fill={WC[w]} stroke="#FFFFFF" strokeWidth={1} />
          ))}
          {/* P et S : à droite, sous leur droite ; L : à gauche, au-dessus (rien ne cache les droites) */}
          <Label x={OX + D * sx + 7} y={OY - (D / V_KM.P) * sy + 11} text={`P à ${Math.round(D / V_KM.P)} s`} color={BLUE} fs={9.3} anchor="start" />
          <Label x={OX + D * sx + 7} y={OY - (D / V_KM.S) * sy + 11} text={`S à ${Math.round(D / V_KM.S)} s`} color={ORANGE} fs={9.3} anchor="start" />
          <Label x={OX + D * sx - 8} y={OY - (D / V_KM.L) * sy - 6} text={`L à ${Math.round(D / V_KM.L)} s`} color={GREEN} fs={9.3} anchor="end" />
          <Tag x={OX + D * sx} y={OY - (D / V_KM.L) * sy - 22} text="station à 700 km" color={INK} fs={9.3} />
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Manipulation */

const LAB_RATE = 40; // secondes de séisme par seconde
const tArr = (d: number, w: Wave) => d / V_KM[w];
const labTrace = (tau: number, d: number) =>
  10 * pk(tau - tArr(d, 'P'), 14, 5) + 20 * pk(tau - tArr(d, 'S'), 20, 8) + 30 * pk(tau - tArr(d, 'L'), 28, 12);

const LabView: React.FC<{ d: number; tau: number; tried: number[] }> = ({ d, tau, tried }) => {
  const X0 = 40;
  const kx = 340 / 400;
  let path = '';
  for (let s = 0; s <= Math.min(tau, 400); s += 0.8) path += `${s === 0 ? 'M' : 'L'}${(X0 + s * kx).toFixed(1)} ${(96 - labTrace(s, d) * 0.85).toFixed(1)}`;
  const OX = 70;
  const OY = 228;
  const sx = 300 / 1000;
  const sy = 72 / 400;
  return (
    <g>
      <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      {/* sismogramme */}
      <rect x={X0 - 4} y={60} width={348} height={72} rx={6} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={1} />
      <line x1={X0} y1={96} x2={X0 + 340} y2={96} stroke="#E2E8F0" strokeWidth={0.8} />
      <path d={path} fill="none" stroke={INK} strokeWidth={1.1} />
      {(['P', 'S', 'L'] as Wave[]).map((w) =>
        tau >= tArr(d, w) ? (
          <text key={w} x={X0 + tArr(d, w) * kx} y={70} fontSize={9.2} fontWeight={900} fill={WC[w]} textAnchor="middle">
            {w}
          </text>
        ) : null,
      )}
      <text x={X0 + 340} y={128} fontSize={9.3} fontWeight={900} fill={MUTED} textAnchor="end">
        0 → 400 s
      </text>
      <text x={X0 + 2} y={128} fontSize={9.3} fontWeight={900} fill={MUTED}>
        {`sismogramme, station à ${d} km`}
      </text>
      {/* hodographe qui se construit */}
      <line x1={OX} y1={OY} x2={OX + 306} y2={OY} stroke={INK} strokeWidth={1.1} />
      <line x1={OX} y1={OY} x2={OX} y2={144} stroke={INK} strokeWidth={1.1} />
      <text x={OX + 306} y={OY - 4} fontSize={9.3} fontWeight={900} fill={MUTED} textAnchor="end">
        distance (km)
      </text>
      <text x={OX + 4} y={148} fontSize={9.3} fontWeight={900} fill={MUTED}>
        temps (s)
      </text>
      <text x={OX - 4} y={OY - 400 * sy + 3} fontSize={9.2} fontWeight={800} fill={MUTED} textAnchor="end">
        400
      </text>
      <text x={OX + 1000 * sx} y={OY + 9} fontSize={9.2} fontWeight={800} fill={MUTED} textAnchor="middle">
        1000
      </text>
      {tried.length >= 3 &&
        (['P', 'S', 'L'] as Wave[]).map((w) => (
          <line key={w} x1={OX} y1={OY} x2={OX + 1000 * sx} y2={OY - (1000 / V_KM[w]) * sy} stroke={WC[w]} strokeWidth={1} strokeDasharray="3 3" opacity={0.8} className="sp2-fade" />
        ))}
      {tried.map((td) =>
        (['P', 'S', 'L'] as Wave[]).map((w) => <circle key={`${td}${w}`} cx={OX + td * sx} cy={OY - tArr(td, w) * sy} r={2.8} fill={WC[w]} stroke="#FFFFFF" strokeWidth={0.8} />),
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'seisme':
      return [T('foyer', RED), T(' en profondeur, '), T('épicentre', RED), T(' en surface')];
    case 'ondes':
      return [T('trois ondes : '), T('P', BLUE), T(', '), T('S', ORANGE), T(' et '), T('L', GREEN)];
    case 'sismo':
      return [T('le sismogramme : '), T('P', BLUE), T(' puis '), T('S', ORANGE), T(' puis '), T('L', GREEN)];
    case 'P':
      return [T('onde P', BLUE), T(' : la plus rapide')];
    case 'S':
      return [T('onde S', ORANGE), T(' : le cisaillement')];
    case 'liquide':
      return [T('S', ORANGE), T(' : dans les '), T('solides', SURF), T(' seulement')];
    case 'L':
      return [T('onde L', GREEN), T(' : lente, en surface')];
    case 'trois':
      return [T('trois façons de '), T('bouger', ORANGE)];
    case 'degats':
      return [T('S', ORANGE), T(' et '), T('L', GREEN), T(' : les plus destructrices')];
    case 'hodo':
      return [T('l’'), T('hodographe', BLUE), T(' : temps et distance')];
  }
};

const RecapSeismic: React.FC = () => (
  <RecapCard
    title="À retenir : les ondes sismiques"
    rows={[
      ['Onde P', 'la plus rapide, compression, solides et liquides', BLUE],
      ['Onde S', 'cisaillement, dans les solides seulement', ORANGE],
      ['Onde L', 'la plus lente, en surface, grande amplitude', GREEN],
      ['Dégâts', 'surtout les ondes S et L', RED],
      ['Foyer', 'en profondeur ; épicentre juste au-dessus', MUTED],
    ]}
    formula={[T('arrivée : '), T('P', BLUE), T(' → '), T('S', ORANGE), T(' → '), T('L', GREEN)]}
  />
);

/* ------------------------------------------------------------------ Scène */

interface Lab {
  scene: number;
  d: number;
  since: number;
  tried: number[];
}
const LAB0: Lab = { scene: -1, d: 300, since: 0, tried: [] };

export const SeismicStage: React.FC<StageProps<SeismicState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<Lab>(LAB0);
  const L = lab.scene === sceneIndex ? lab : LAB0;
  const isLab = state.mode === 'lab';

  /* -------- manipulation : trois stations bien différentes, enregistrées jusqu'à l'onde L -------- */
  const tau = still ? 400 : (e - L.since) * LAB_RATE;
  const recorded = isLab && tau >= tArr(L.d, 'L') + 20;
  const tried = recorded && !L.tried.includes(L.d) ? [...L.tried, L.d] : L.tried;
  const spread = tried.length ? Math.max(...tried) - Math.min(...tried) : 0;
  const ok = tried.length >= 3 && spread >= 400;
  useEffect(() => {
    if (isLab && ok && markDone()) onInteractiveDone();
  }, [isLab, ok, markDone, onInteractiveDone]);
  const labSet = (d: number) => setLab({ scene: sceneIndex, d, since: e, tried });

  const controls = interactive && isLab && (
    <LabPanel
      fill={fill}
      title="Place la station"
      sliders={[{ key: 'd', name: 'distance', value: L.d, min: 100, max: 1000, step: 50, unit: 'km', tone: 'orange', aria: 'Distance de la station à l’épicentre' }]}
      onSlide={(_, v) => labSet(v)}
      result={`À ${L.d} km : P arrive à ${fmt(tArr(L.d, 'P'), 0)} s, S à ${fmt(tArr(L.d, 'S'), 0)} s, L à ${fmt(tArr(L.d, 'L'), 0)} s.`}
      hint={
        ok
          ? 'Bravo ! Toujours P, puis S, puis L ; et plus la station est loin, plus les ondes s’écartent : l’hodographe est fait de droites.'
          : tried.length === 0
            ? 'Attends que le sismogramme enregistre l’onde L : un point s’ajoute pour chaque onde.'
            : 'Essaie une station bien plus près, puis bien plus loin.'
      }
    />
  );

  let body: React.ReactNode;
  if (state.mode === 'sismo') body = <Sismo e={e} still={still} />;
  else if (state.mode === 'motion') body = <Motion e={e} still={still} wave={state.wave ?? 'all'} />;
  else if (state.mode === 'liquid') body = <Liquid e={e} still={still} />;
  else if (state.mode === 'hodo') body = <Hodo e={e} still={still} />;
  else if (isLab) body = <LabView d={L.d} tau={tau} tried={tried} />;
  else {
    // image figée : les trois ondes à la fois (P loin, S en route, L près de l'épicentre) ; avec la maison : l'onde L
    const c = still ? (state.house ? TL + 0.8 : 3.9) : e % SEC_CYCLE;
    const t = state.run ? c : 0;
    const op = still || !state.run ? 1 : 0.25 + 0.75 * Math.min(1, (SEC_CYCLE - c) / FADE, e >= SEC_CYCLE ? c / FADE : 1);
    body = (
      <g opacity={op}>
        <Section t={t} marks={state.marks} house={state.house} />
      </g>
    );
  }

  return (
    <StageShell
      label="Les ondes sismiques P, S et L partent du foyer du séisme et sont enregistrées par un sismographe"
      fill={fill}
      still={still}
      bg="#E2E8F0"
      controls={controls}
      controlsHost={controlsHost}
      overlay={state.overlay === 'recap' ? <RecapSeismic /> : undefined}
    >
      {body}
      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};
