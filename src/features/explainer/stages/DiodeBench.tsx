/**
 * Banc des dipôles non linéaires (2nde, leçon « dipôles passifs », mini-leçon 2) : un circuit de schéma (générateur,
 * résistance de protection, composant étudié, ampèremètre) où le composant peut être une diode, une DEL, une diode
 * Zener ou une lampe ; la caractéristique I = f(U) de chacun ; des cartes plein écran (clapet, résistance de
 * protection, pont de diodes, à retenir). L'élève monte lui-même la tension aux bornes de la diode et voit le seuil.
 */
import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { StageProps } from '../types';

export type DiodePart = 'diode' | 'led' | 'zener' | 'lamp';
export type DiodeGraph = 'diode' | 'diode-neg' | 'zener' | 'lamp';

export interface DiodeState {
  part: DiodePart;
  /** Tension U_AK aux bornes du composant (V), avec son signe. */
  volts: number;
  /** Composant retourné dans le circuit (on le branche « à l'envers »). */
  reversed?: boolean;
  /** Gros plan sur le composant. */
  zoom?: boolean;
  /** Noms de l'anode et de la cathode. */
  names?: boolean;
  /** Caractéristique : 1 = petite (dans la boucle du circuit), 2 = plein écran. */
  graph?: 0 | 1 | 2;
  graphKind?: DiodeGraph;
  /** Sur la caractéristique : la tension de seuil, la diode idéale, la tension Zener, les deux résistances de la lampe. */
  marks?: ('seuil' | 'ideal' | 'zener' | 'lamp-r' | 'regions')[];
  overlay?: 'valve-open' | 'valve-closed' | 'protection' | 'protection-calc' | 'bridge' | 'recap';
}

/* ------------------------------------------------------------------ Physique (modèles simples, lisibles) */

const US_DIODE = 0.6;
const US_LED = 1.8;
const UZ = 5.6;
/** Jonction : rien sous le seuil, puis un courant qui monte très vite (mA). */
const junction = (u: number, seuil: number) => (u <= seuil ? 0 : Math.min(120, 0.5 * (Math.exp((u - seuil) / 0.02) - 1)));
/** Courant I_AK (mA) pour une tension U_AK (V). */
function currentOf(part: DiodePart, u: number): number {
  switch (part) {
    case 'diode':
      return junction(u, US_DIODE);
    case 'led':
      return junction(u, US_LED);
    case 'zener':
      return u >= 0 ? junction(u, 0.7) : -junction(-u, UZ);
    case 'lamp':
      return Math.sign(u) * 100 * Math.sqrt(Math.abs(u) / 6);
  }
}

const fmt = (n: number, d: number) => n.toFixed(d).replace('-', '−').replace('.', ',');
const fmtU = (u: number) => `${fmt(u, Math.abs(u) < 1 && u !== 0 ? 2 : 1)} V`;
const fmtI = (i: number) => `${fmt(Math.abs(i) < 0.05 ? 0 : i, Math.abs(i) < 10 ? 1 : 0)} mA`;

const BLUE = '#2563EB';
const GREEN = '#16A34A';
const ORANGE = '#EA580C';
const RED = '#DC2626';
const WIRE = '#CBD5E1';

/* ------------------------------------------------------------------ Symboles */

/** Diode verticale centrée en (0, 0), triangle vers le bas (anode en haut). */
const DiodeSymbol: React.FC<{ part: DiodePart; lit: number; color: string }> = ({ part, lit, color }) => (
  <g>
    <path d="M-15 -13 L15 -13 L0 13 Z" fill={color} fillOpacity={0.18} stroke={color} strokeWidth={3} strokeLinejoin="round" />
    {part === 'zener' ? (
      <path d="M-21 19 L-15 13 L15 13 L21 7" fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    ) : (
      <line x1={-15} y1={13} x2={15} y2={13} stroke={color} strokeWidth={3} strokeLinecap="round" />
    )}
    {part === 'led' && (
      <g stroke={lit > 0.05 ? '#F87171' : color} strokeWidth={2} fill="none" strokeLinecap="round">
        <path d="M18 -6 L30 -14 M25 -14 L30 -14 L28 -9" />
        <path d="M18 3 L30 -5 M25 -5 L30 -5 L28 0" />
      </g>
    )}
  </g>
);

/** Lampe (symbole : cercle barré d'une croix) qui brille selon le courant. */
const LampSymbol: React.FC<{ lit: number; color: string }> = ({ lit, color }) => (
  <g>
    {lit > 0.02 && <circle r={34} fill="url(#db-lamp-glow)" opacity={Math.min(1, lit * 1.1)} />}
    <circle r={16} fill="#0F172A" stroke={color} strokeWidth={3} />
    <path d="M-11 -11 L11 11 M11 -11 L-11 11" stroke={lit > 0.1 ? '#FDE68A' : color} strokeWidth={2.6} strokeLinecap="round" />
  </g>
);

/* ------------------------------------------------------------------ Caractéristiques */

interface Axes {
  u: [number, number];
  i: [number, number];
  uTicks: number[];
  iTicks: number[];
}
const AXES: Record<DiodeGraph, Axes> = {
  diode: { u: [0, 1], i: [0, 80], uTicks: [0.2, 0.4, 0.6, 0.8], iTicks: [20, 40, 60] },
  'diode-neg': { u: [-6, 1.2], i: [-20, 80], uTicks: [-6, -4, -2], iTicks: [20, 40, 60] },
  zener: { u: [-8, 2], i: [-80, 80], uTicks: [-6, -4, -2], iTicks: [-60, -30, 30, 60] },
  lamp: { u: [-6.6, 6.6], i: [-115, 115], uTicks: [-6, -3, 3, 6], iTicks: [-100, -50, 50, 100] },
};
const partOfGraph = (g: DiodeGraph): DiodePart => (g === 'zener' ? 'zener' : g === 'lamp' ? 'lamp' : 'diode');

/** Caractéristique I = f(U) dans le rectangle (x, y, w, h). */
const Characteristic: React.FC<{
  kind: DiodeGraph;
  x: number;
  y: number;
  w: number;
  h: number;
  small?: boolean;
  marks: NonNullable<DiodeState['marks']>;
  /** Points déjà relevés par l'élève (tensions). */
  trace?: number[];
  cursor?: number;
  /** Aperçu figé : la courbe est là tout de suite (pas de tracé animé). */
  still?: boolean;
}> = ({ kind, x, y, w, h, small, marks, trace, cursor, still }) => {
  const ax = AXES[kind];
  const part = partOfGraph(kind);
  const X = (u: number) => x + ((u - ax.u[0]) / (ax.u[1] - ax.u[0])) * w;
  const Y = (i: number) => y + h - ((i - ax.i[0]) / (ax.i[1] - ax.i[0])) * h;
  const x0 = X(0);
  const y0 = Y(0);
  const fs = small ? 7 : 10;
  // courbe (coupée en haut et en bas du cadre)
  const pts: string[] = [];
  const n = 260;
  for (let k = 0; k <= n; k++) {
    const u = ax.u[0] + ((ax.u[1] - ax.u[0]) * k) / n;
    const i = Math.max(ax.i[0], Math.min(ax.i[1], currentOf(part, u)));
    pts.push(`${X(u).toFixed(1)} ${Y(i).toFixed(1)}`);
  }
  const showCurve = !trace;
  const color = part === 'lamp' ? ORANGE : BLUE;
  const seuil = part === 'zener' ? 0.7 : US_DIODE;
  return (
    <g>
      <rect x={x - (small ? 8 : 40)} y={y - (small ? 8 : 26)} width={w + (small ? 16 : 56)} height={h + (small ? 18 : 56)} rx={small ? 10 : 16} fill="#FFFFFF" />
      {/* quadrillage */}
      {ax.uTicks.map((u) => <line key={`gu${u}`} x1={X(u)} y1={y} x2={X(u)} y2={y + h} stroke="#E2E8F0" strokeWidth={0.8} />)}
      {ax.iTicks.map((i) => <line key={`gi${i}`} x1={x} y1={Y(i)} x2={x + w} y2={Y(i)} stroke="#E2E8F0" strokeWidth={0.8} />)}
      {/* zones bloquée / passante */}
      {marks.includes('regions') && (
        <g className="el-fade">
          <rect x={Math.max(x, X(ax.u[0]))} y={y} width={X(seuil) - Math.max(x, X(ax.u[0]))} height={h} fill={RED} opacity={0.07} />
          <rect x={X(seuil)} y={y} width={x + w - X(seuil)} height={h} fill={GREEN} opacity={0.08} />
          <text x={(Math.max(x, X(ax.u[0])) + X(seuil)) / 2} y={y + 16} fontSize={fs + 1} fontWeight={900} fill={RED} textAnchor="middle">bloquée</text>
          <text x={(X(seuil) + x + w) / 2} y={y + 16} fontSize={fs + 1} fontWeight={900} fill={GREEN} textAnchor="middle">passante</text>
        </g>
      )}
      {/* axes */}
      <line x1={x} y1={y0} x2={x + w + 6} y2={y0} stroke="#0F172A" strokeWidth={1.6} />
      <line x1={x0} y1={y + h} x2={x0} y2={y - 6} stroke="#0F172A" strokeWidth={1.6} />
      <path d={`M${x + w + 8} ${y0} l-6 -3.5 v7 z`} fill="#0F172A" />
      <path d={`M${x0} ${y - 8} l-3.5 6 h7 z`} fill="#0F172A" />
      <text x={x + w + 6} y={y0 - 6} fontSize={fs + 1} fontWeight={800} fill="#0F172A" textAnchor="end" fontStyle="italic" fontFamily="Georgia, serif">U (V)</text>
      <text x={x0 + 6} y={y - 1} fontSize={fs + 1} fontWeight={800} fill="#0F172A" fontStyle="italic" fontFamily="Georgia, serif">I (mA)</text>
      {!small &&
        ax.uTicks.map((u) => (
          <text key={`tu${u}`} x={X(u)} y={y0 + 13} fontSize={9.2} fontWeight={600} fill="#64748B" textAnchor="middle">{fmt(u, Number.isInteger(u) ? 0 : 1)}</text>
        ))}
      {!small &&
        ax.iTicks.map((i) => (
          <text key={`ti${i}`} x={x0 - 5} y={Y(i) + 3} fontSize={8.7} fontWeight={600} fill="#64748B" textAnchor="end">{fmt(i, 0)}</text>
        ))}
      {/* diode idéale (pointillés) */}
      {marks.includes('ideal') && (
        <path d={`M${X(ax.u[0])} ${y0} L${x0} ${y0} L${x0} ${y}`} fill="none" stroke={GREEN} strokeWidth={3} strokeDasharray="6 5" className="el-fade" />
      )}
      {showCurve && (
        <polyline
          points={pts.join(' ')}
          fill="none"
          stroke={color}
          strokeWidth={small ? 2.4 : 3.2}
          strokeLinejoin="round"
          strokeLinecap="round"
          className={still ? undefined : 'el-draw'}
          style={still ? undefined : { ['--len' as string]: 2000, strokeDasharray: 2000 }}
        />
      )}
      {/* points relevés par l'élève */}
      {trace?.map((u) => <circle key={`p${u}`} cx={X(u)} cy={Y(Math.min(ax.i[1], currentOf(part, u)))} r={small ? 2.6 : 4} fill={BLUE} />)}
      {cursor !== undefined && (
        <circle cx={X(cursor)} cy={Y(Math.min(ax.i[1], currentOf(part, cursor)))} r={small ? 4 : 6} fill="none" stroke={ORANGE} strokeWidth={2} />
      )}
      {/* tension de seuil */}
      {marks.includes('seuil') && (
        <g className="el-fade">
          <line x1={X(seuil)} y1={y0} x2={X(seuil)} y2={y + 8} stroke={ORANGE} strokeWidth={1.8} strokeDasharray="4 4" />
          <rect x={X(seuil) - 44} y={y0 - 30} width={40} height={18} rx={6} fill="#FFF7ED" stroke={ORANGE} strokeWidth={1.2} />
          <text x={X(seuil) - 24} y={y0 - 17.5} fontSize={11} fontWeight={900} fill={ORANGE} textAnchor="middle" fontStyle="italic" fontFamily="Georgia, serif">
            U<tspan fontSize="70%" baselineShift="sub">s</tspan>
          </text>
          <text x={X(seuil)} y={y0 + 24} fontSize={9.5} fontWeight={800} fill={ORANGE} textAnchor="middle">≈ 0,6 V</text>
        </g>
      )}
      {/* tension Zener */}
      {marks.includes('zener') && (
        <g className="el-fade">
          <line x1={X(-UZ)} y1={y0} x2={X(-UZ)} y2={y + h} stroke={ORANGE} strokeWidth={1.8} strokeDasharray="4 4" />
          <rect x={X(-UZ) + 6} y={Y(-62) - 13} width={98} height={20} rx={6} fill="#FFF7ED" stroke={ORANGE} strokeWidth={1.2} />
          <text x={X(-UZ) + 55} y={Y(-62) + 1} fontSize={10.5} fontWeight={900} fill={ORANGE} textAnchor="middle">
            U = −U<tspan fontSize="70%" baselineShift="sub">Z</tspan> reste fixe
          </text>
          <text x={X(-UZ)} y={y0 - 8} fontSize={9.5} fontWeight={800} fill={ORANGE} textAnchor="middle">−5,6 V</text>
        </g>
      )}
      {/* lampe : la résistance augmente quand elle chauffe */}
      {/* (points numérotés sur la courbe, calculs dans le coin vide en haut à gauche) */}
      {marks.includes('lamp-r') && (
        <g className="el-fade">
          {[
            { u: 1.5, n: '1', bx: 12, by: 12 },
            { u: 6, n: '2', bx: 0, by: 17 },
          ].map((p) => {
            const px = X(p.u);
            const py = Y(currentOf('lamp', p.u));
            return (
              <g key={p.u}>
                <line x1={px} y1={y0} x2={px} y2={py} stroke="#94A3B8" strokeWidth={1.2} strokeDasharray="3 3" />
                <circle cx={px} cy={py} r={5} fill={ORANGE} />
                <circle cx={px + p.bx} cy={py + p.by} r={7.5} fill={ORANGE} />
                <text x={px + p.bx} y={py + p.by + 3.5} fontSize={10} fontWeight={900} fill="#FFFFFF" textAnchor="middle">{p.n}</text>
              </g>
            );
          })}
          <rect x={x - 32} y={y - 2} width={160} height={62} rx={8} fill="#FFF7ED" stroke={ORANGE} strokeWidth={1.2} />
          {['R = 1,5 ÷ 0,05 = 30 Ω', 'R = 6 ÷ 0,1 = 60 Ω'].map((t, k) => (
            <g key={t}>
              <circle cx={x - 18} cy={y + 13 + k * 18} r={6.5} fill={ORANGE} />
              <text x={x - 18} y={y + 16.5 + k * 18} fontSize={9.2} fontWeight={900} fill="#FFFFFF" textAnchor="middle">{k + 1}</text>
              <text x={x - 6} y={y + 16.5 + k * 18} fontSize={10} fontWeight={800} fill="#9A3412">{t}</text>
            </g>
          ))}
          <text x={x - 24} y={y + 52} fontSize={9.5} fontWeight={800} fill={ORANGE}>Il chauffe : R augmente</text>
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Cartes plein écran */

const Card: React.FC<{ title: string; sub?: string; children: React.ReactNode }> = ({ title, sub, children }) => (
  <g className="el-fade">
    <rect x={14} y={10} width={372} height={280} rx={18} fill="#FFFFFF" />
    <text x={200} y={36} fontSize={15} fontWeight={900} fill="#0F172A" textAnchor="middle">{title}</text>
    {sub && <text x={200} y={53} fontSize={10.5} fontWeight={600} fill="#475569" textAnchor="middle">{sub}</text>}
    {children}
  </g>
);

/** La diode comme un clapet dans un tuyau : il s'ouvre dans un sens, il se ferme dans l'autre. */
const ValveCard: React.FC<{ open: boolean }> = ({ open }) => {
  const pipe = 'M40 130 L360 130';
  return (
    <Card title="Une diode, c’est comme un clapet" sub={open ? 'L’eau pousse dans le bon sens : le clapet s’ouvre' : 'L’eau pousse dans l’autre sens : le clapet se ferme'}>
      <path d={pipe} stroke="#64748B" strokeWidth={34} strokeLinecap="round" fill="none" />
      <path d={pipe} stroke="#7DD3FC" strokeWidth={27} strokeLinecap="round" fill="none" />
      {/* eau qui coule (ou qui bute) */}
      {open ? (
        <path d={pipe} stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" strokeDasharray="0.1 14" fill="none" className="el-flow" />
      ) : (
        <path d="M212 130 L360 130" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" strokeDasharray="0.1 14" fill="none" opacity={0.7} />
      )}
      {/* siège du clapet */}
      <rect x={194} y={113} width={8} height={7} fill="#475569" />
      <rect x={194} y={140} width={8} height={7} fill="#475569" />
      {/* clapet (charnière en haut) */}
      <g style={{ transform: `rotate(${open ? -62 : 0}deg)`, transformOrigin: '204px 116px', transition: 'transform .8s cubic-bezier(.3,1.4,.5,1)' }}>
        <rect x={202} y={115} width={6} height={30} rx={2} fill={open ? GREEN : RED} />
      </g>
      <circle cx={205} cy={116} r={3} fill="#0F172A" />
      {/* sens de la poussée */}
      {open ? (
        <g fill={GREEN}>
          <text x={108} y={86} fontSize={11} fontWeight={800} textAnchor="middle">ça pousse →</text>
          <text x={300} y={86} fontSize={11} fontWeight={800} textAnchor="middle">ça passe</text>
        </g>
      ) : (
        <g fill={RED}>
          <text x={300} y={86} fontSize={11} fontWeight={800} textAnchor="middle">← ça pousse</text>
          <text x={110} y={86} fontSize={11} fontWeight={800} textAnchor="middle">rien ne passe</text>
          <path d="M196 70 l16 16 M212 70 l-16 16" stroke={RED} strokeWidth={4} strokeLinecap="round" />
        </g>
      )}
      {/* la diode équivalente */}
      <line x1={110} y1={212} x2={290} y2={212} stroke="#334155" strokeWidth={3} />
      <g transform="translate(200 212) rotate(-90)">
        <DiodeSymbol part="diode" lit={0} color={BLUE} />
      </g>
      <text x={170} y={242} fontSize={11} fontWeight={900} fill="#0F172A" textAnchor="middle">A</text>
      <text x={232} y={242} fontSize={11} fontWeight={900} fill="#0F172A" textAnchor="middle">K</text>
      <text x={200} y={270} fontSize={11.5} fontWeight={800} fill={open ? GREEN : RED} textAnchor="middle">
        {open ? 'Dans le sens de la flèche (de A vers K) : la diode est passante' : 'Dans l’autre sens : la diode est bloquée, I = 0'}
      </text>
    </Card>
  );
};

/** Exemple du cours : DEL rouge (seuil 2 V) sur 9 V, 20 mA → résistance de protection 350 Ω. */
const ProtectionCard: React.FC<{ calc: boolean }> = ({ calc }) => (
  <Card title="La résistance de protection" sub="Toujours en série avec la DEL, pour limiter le courant">
    {/* circuit */}
    <path d="M70 108 L70 84 L330 84 L330 174 L70 174 L70 146" fill="none" stroke="#334155" strokeWidth={3} strokeLinejoin="round" />
    <path d="M70 108 L70 84 L330 84 L330 174 L70 174 L70 146" fill="none" stroke={GREEN} strokeWidth={3.6} strokeLinecap="round" strokeDasharray="0.1 13" className="el-flow" />
    {/* pile */}
    <rect x={52} y={109} width={36} height={36} rx={6} fill="#0F172A" />
    <line x1={58} y1={121} x2={82} y2={121} stroke="#FFFFFF" strokeWidth={3} />
    <line x1={63} y1={131} x2={77} y2={131} stroke="#FFFFFF" strokeWidth={5} />
    <text x={44} y={132} fontSize={12} fontWeight={900} fill="#0F172A" textAnchor="end">9 V</text>
    {/* résistance */}
    <rect x={163} y={74} width={54} height={20} rx={3} fill="#FFF7ED" stroke={ORANGE} strokeWidth={2.5} />
    <text x={190} y={88} fontSize={10.5} fontWeight={800} fill="#9A3412" textAnchor="middle">{calc ? '350 Ω' : '?'}</text>
    <text x={150} y={89} fontSize={12} fontWeight={800} fill={ORANGE} textAnchor="end" fontStyle="italic" fontFamily="Georgia, serif">
      R<tspan fontSize="70%" baselineShift="sub">p</tspan>
    </text>
    {/* DEL allumée */}
    <rect x={312} y={113} width={36} height={32} fill="#FFFFFF" />
    <circle cx={330} cy={129} r={26} fill="url(#db-led-glow)" />
    <g transform="translate(330 129)">
      <DiodeSymbol part="led" lit={1} color={RED} />
    </g>
    <text x={362} y={133} fontSize={11} fontWeight={900} fill={RED}>DEL</text>
    {/* tensions */}
    {calc && <text x={190} y={112} fontSize={11} fontWeight={800} fill={ORANGE} textAnchor="middle">U = 7 V</text>}
    <text x={306} y={133} fontSize={11} fontWeight={800} fill={RED} textAnchor="end">2 V</text>
    <text x={200} y={166} fontSize={11} fontWeight={800} fill={GREEN} textAnchor="middle">I = 20 mA</text>
    {calc ? (
      <g className="el-fade">
        <rect x={44} y={188} width={312} height={90} rx={14} fill="#EFF6FF" stroke={BLUE} strokeWidth={1.4} />
        <text x={200} y={210} fontSize={11.5} fontWeight={700} fill="#334155" textAnchor="middle">9 V en tout : 2 V pour la DEL, le reste pour Rp</text>
        <text x={200} y={236} fontSize={14} fontWeight={800} fill="#0F172A" textAnchor="middle">U = 9 − 2 = 7 V</text>
        <text x={200} y={264} fontSize={14} fontWeight={800} fill="#0F172A" textAnchor="middle">
          R<tspan fontSize="70%" baselineShift="sub">p</tspan> = 7 ÷ 0,020 = <tspan fill={BLUE}>350 Ω</tspan>
        </text>
      </g>
    ) : (
      <text x={200} y={226} fontSize={12} fontWeight={700} fill="#475569" textAnchor="middle">Sans elle, trop de courant passe : la DEL grille.</text>
    )}
  </Card>
);

const wave = (x0: number, y0: number, w: number, a: number, rect: boolean) => {
  const p: string[] = [];
  for (let k = 0; k <= 120; k++) {
    const t = (k / 120) * 4 * Math.PI;
    const s = Math.sin(t);
    p.push(`${(x0 + (w * k) / 120).toFixed(1)} ${(y0 - a * (rect ? Math.abs(s) : s)).toFixed(1)}`);
  }
  return p.join(' ');
};

/** Pont de 4 diodes : le courant de la prise va et vient ; à la sortie, il va toujours dans le même sens. */
const BridgeCard: React.FC = () => (
  <Card title="Le pont de 4 diodes" sub="C’est ce que font les chargeurs de téléphone">
    {/* entrée */}
    <rect x={28} y={86} width={104} height={92} rx={12} fill="#F8FAFC" />
    <line x1={34} y1={132} x2={126} y2={132} stroke="#CBD5E1" strokeWidth={1} />
    <polyline points={wave(36, 132, 88, 30, false)} fill="none" stroke={BLUE} strokeWidth={2.6} />
    <text x={80} y={198} fontSize={10.5} fontWeight={800} fill="#0F172A" textAnchor="middle">Courant de la prise :</text>
    <text x={80} y={212} fontSize={10.5} fontWeight={600} fill="#475569" textAnchor="middle">il va et il vient</text>
    {/* pont */}
    <path d="M138 132 L156 132" stroke="#334155" strokeWidth={2.5} />
    <path d="M244 132 L262 132" stroke="#334155" strokeWidth={2.5} />
    <path d="M200 92 L240 132 L200 172 L160 132 Z" fill="#EFF6FF" stroke="#334155" strokeWidth={2.5} />
    {[
      { x: 180, y: 112, r: 45 },
      { x: 220, y: 112, r: -45 },
      { x: 180, y: 152, r: 135 },
      { x: 220, y: 152, r: -135 },
    ].map((d, i) => (
      <g key={i} transform={`translate(${d.x} ${d.y}) rotate(${d.r}) scale(0.42)`}>
        <DiodeSymbol part="diode" lit={0} color={BLUE} />
      </g>
    ))}
    <text x={200} y={198} fontSize={10.5} fontWeight={800} fill="#0F172A" textAnchor="middle">4 diodes</text>
    <text x={200} y={212} fontSize={10.5} fontWeight={600} fill="#475569" textAnchor="middle">en pont</text>
    {/* sortie */}
    <rect x={268} y={86} width={104} height={92} rx={12} fill="#F8FAFC" />
    <line x1={274} y1={132} x2={366} y2={132} stroke="#CBD5E1" strokeWidth={1} />
    <polyline points={wave(276, 132, 88, 30, true)} fill="none" stroke={GREEN} strokeWidth={2.6} />
    <text x={320} y={198} fontSize={10.5} fontWeight={800} fill="#0F172A" textAnchor="middle">À la sortie :</text>
    <text x={320} y={212} fontSize={10.5} fontWeight={600} fill="#475569" textAnchor="middle">toujours le même sens</text>
    <text x={200} y={256} fontSize={11.5} fontWeight={800} fill={BLUE} textAnchor="middle">On dit qu’il est redressé.</text>
  </Card>
);

const RecapCard: React.FC = () => (
  <Card title="À retenir">
    {[
      { part: 'diode' as const, c: BLUE, a: 'Diode', b: 'passe dans un seul sens (de A vers K),', d: 'à partir du seuil Us ≈ 0,6 V' },
      { part: 'led' as const, c: RED, a: 'DEL', b: 's’allume après son seuil (1,8 à 3,2 V),', d: 'toujours avec une résistance de protection' },
      { part: 'zener' as const, c: BLUE, a: 'Zener', b: 'à l’envers, garde une tension fixe UZ :', d: 'elle stabilise une tension' },
      { part: 'lamp' as const, c: ORANGE, a: 'Lampe', b: 'symétrique mais pas linéaire :', d: 'sa résistance augmente quand elle chauffe' },
    ].map((r, i) => {
      const y = 82 + i * 52;
      return (
        <g key={r.a}>
          <rect x={30} y={y - 22} width={340} height={46} rx={12} fill="#F8FAFC" />
          <g transform={`translate(58 ${y + 1}) scale(0.62)`}>
            {r.part === 'lamp' ? <LampSymbol lit={0.6} color={ORANGE} /> : <DiodeSymbol part={r.part} lit={r.part === 'led' ? 1 : 0} color={r.c} />}
          </g>
          <text x={88} y={y - 3} fontSize={12} fontWeight={900} fill={r.c}>
            {r.a} <tspan fontWeight={700} fill="#1E293B">: {r.b}</tspan>
          </text>
          <text x={88} y={y + 13} fontSize={11} fontWeight={600} fill="#475569">{r.d}</text>
        </g>
      );
    })}
  </Card>
);

/* ------------------------------------------------------------------ Scène */

const LOOP = 'M70 126 L70 70 L300 70 L300 230 L70 230 L70 174';
const PART = { x: 300, y: 150 };
const AMM = { x: 185, y: 230 };

export const DiodeBench: React.FC<StageProps<DiodeState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const [userU, setUserU] = useState(0);
  const [trace, setTrace] = useState<number[]>([]);
  const doneSent = useRef(false);

  useEffect(() => {
    doneSent.current = false;
  }, [sceneIndex]);

  const u = interactive ? userU : state.volts;
  const i = currentOf(state.part, u);
  const loopI = Math.abs(i);
  const lit = state.part === 'led' ? Math.min(1, loopI / 6) : state.part === 'lamp' ? Math.min(1, loopI / 100) : 0;

  const setU = (val: number) => {
    setUserU(val);
    setTrace((t) => (t.includes(val) ? t : [...t, val]));
    if (val >= 0.65 && !doneSent.current) {
      doneSent.current = true;
      onInteractiveDone();
    }
  };

  const cam = state.zoom ? { x: 204, y: 84, w: 192, h: 144 } : { x: 0, y: 0, w: 400, h: 300 };
  const k = 400 / cam.w;
  const flowDur = loopI > 0.3 ? Math.max(0.25, 1.6 - Math.log10(loopI + 1) * 0.65) : 0;
  const partColor = state.part === 'lamp' ? ORANGE : state.part === 'led' ? RED : '#93C5FD';
  const graphKind = state.graphKind ?? 'diode';
  const marks = state.marks ?? [];
  const showResistor = state.part !== 'lamp';

  const controls = interactive && (
    <div
      className={
        fill
          ? 'rounded-2xl border border-white/15 bg-slate-950/60 p-3.5 text-white shadow-lg backdrop-blur-md'
          : 'mt-3 rounded-2xl border border-blue-200 bg-blue-50/70 p-3.5 dark:border-blue-500/30 dark:bg-blue-500/10'
      }
    >
      <div className="mb-1.5 flex items-baseline justify-between">
        <span className={`text-sm font-bold ${fill ? 'text-white' : 'text-slate-800 dark:text-slate-100'}`}>Tension aux bornes de la diode</span>
        <span className={`text-lg font-extrabold tabular-nums ${fill ? 'text-sky-300' : 'text-blue-700 dark:text-sky-300'}`}>{fmtU(userU)}</span>
      </div>
      <input
        type="range"
        min={0}
        max={0.72}
        step={0.01}
        value={userU}
        onChange={(e) => setU(Math.round(Number(e.target.value) * 100) / 100)}
        className={`w-full ${fill ? 'accent-sky-400' : 'accent-blue-600'}`}
        aria-label="Tension aux bornes de la diode"
      />
      <div className={`mt-2 flex items-baseline justify-between text-sm font-bold ${fill ? 'text-white/85' : 'text-slate-700 dark:text-slate-200'}`}>
        <span>Ampèremètre : {fmtI(i)}</span>
        <span className={i > 0.05 ? 'text-green-400' : fill ? 'text-white/60' : 'text-slate-500 dark:text-slate-400'}>{i > 0.05 ? 'ça passe !' : 'rien ne passe'}</span>
      </div>
    </div>
  );

  const traced = [...trace].sort((a, b) => a - b);

  return (
    <div className={fill ? 'absolute inset-0' : undefined}>
      <div className={fill ? 'absolute inset-0' : 'relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#0E2240]'}>
        <svg
          viewBox="0 0 400 300"
          className={`absolute inset-0 h-full w-full select-none ${fill ? 'overflow-visible' : ''}`}
          role="img"
          aria-label="Circuit : générateur, résistance de protection, composant étudié et ampèremètre"
        >
          <defs>
            <pattern id="db-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M20 0H0V20" fill="none" stroke="#1B3A63" strokeWidth={0.7} />
            </pattern>
            <radialGradient id="db-led-glow">
              <stop offset="0" stopColor="#F87171" stopOpacity={0.95} />
              <stop offset="1" stopColor="#F87171" stopOpacity={0} />
            </radialGradient>
            <radialGradient id="db-lamp-glow">
              <stop offset="0" stopColor="#FDE68A" stopOpacity={1} />
              <stop offset="0.5" stopColor="#FBBF24" stopOpacity={0.55} />
              <stop offset="1" stopColor="#FBBF24" stopOpacity={0} />
            </radialGradient>
          </defs>
          <g
            style={{
              transform: `scale(${k}) translate(${-cam.x}px, ${-cam.y}px)`,
              transition: still ? undefined : 'transform 1.1s cubic-bezier(.65,0,.35,1)',
            }}
          >
            <rect x={-3000} y={-3000} width={6400} height={6300} fill="#10284A" />
            <rect x={-3000} y={-3000} width={6400} height={6300} fill="url(#db-grid)" />

            {/* fils */}
            <path d={LOOP} fill="none" stroke={WIRE} strokeWidth={3} strokeLinejoin="round" />
            {flowDur > 0 && (
              <path
                d={LOOP}
                fill="none"
                stroke="#4ADE80"
                strokeWidth={4}
                strokeLinecap="round"
                strokeDasharray="0.1 13"
                className="el-flow"
                style={{ animationDuration: `${flowDur}s` }}
              />
            )}

            {/* générateur */}
            <g>
              <circle cx={70} cy={150} r={24} fill="#0F172A" stroke="#60A5FA" strokeWidth={3} />
              <text x={70} y={156} fontSize={16} fontWeight={900} fill="#FFFFFF" textAnchor="middle">G</text>
              <text x={84} y={118} fontSize={14} fontWeight={900} fill="#F87171">+</text>
              <text x={84} y={190} fontSize={16} fontWeight={900} fill="#93C5FD">−</text>
            </g>

            {/* résistance de protection */}
            {showResistor && (
              <g>
                <rect x={158} y={60} width={54} height={20} rx={3} fill="#FFF7ED" stroke={ORANGE} strokeWidth={2.5} />
                <text x={185} y={52} fontSize={9.5} fontWeight={800} fill="#FDBA74" textAnchor="middle">protection</text>
              </g>
            )}

            {/* ampèremètre */}
            <circle cx={AMM.x} cy={AMM.y} r={16} fill="#0F172A" stroke="#E2E8F0" strokeWidth={2.5} />
            <text x={AMM.x} y={AMM.y + 5} fontSize={14} fontWeight={900} fill="#FFFFFF" textAnchor="middle">A</text>
            <rect x={AMM.x - 38} y={AMM.y + 22} width={76} height={24} rx={7} fill="#0B1220" stroke="#334155" />
            <text x={AMM.x} y={AMM.y + 39} fontSize={13} fontWeight={800} fill="#4ADE80" textAnchor="middle" fontFamily="ui-monospace, monospace">{fmtI(loopI)}</text>

            {/* composant étudié (on cache le fil derrière) */}
            <rect x={PART.x - 22} y={PART.y - 24} width={44} height={48} fill="#10284A" />
            {state.part === 'led' && lit > 0.02 && <circle cx={PART.x} cy={PART.y} r={40} fill="url(#db-led-glow)" opacity={lit} />}
            <g
              style={{
                transform: `translate(${PART.x}px, ${PART.y}px) rotate(${state.reversed && state.part !== 'lamp' ? 180 : 0}deg)`,
                transition: still ? undefined : 'transform .9s cubic-bezier(.5,1.4,.5,1)',
              }}
            >
              {state.part === 'lamp' ? <LampSymbol lit={lit} color={partColor} /> : <DiodeSymbol part={state.part} lit={lit} color={partColor} />}
            </g>
            {/* tension mesurée */}
            <rect x={PART.x + 14} y={PART.y + 30} width={78} height={24} rx={7} fill="#0B1220" stroke="#334155" />
            <text x={PART.x + 53} y={PART.y + 47} fontSize={12.5} fontWeight={800} fill="#7DD3FC" textAnchor="middle" fontFamily="ui-monospace, monospace">{fmtU(u)}</text>
            <text x={PART.x + 53} y={PART.y + 66} fontSize={9.2} fontWeight={700} fill="#94A3B8" textAnchor="middle">aux bornes</text>

            {/* anode / cathode */}
            {state.names && state.part !== 'lamp' && (
              <g className="el-fade">
                {[
                  { y: state.reversed ? PART.y + 16 : PART.y - 14, t: 'Anode A' },
                  { y: state.reversed ? PART.y - 14 : PART.y + 16, t: 'Cathode K' },
                ].map((n) => (
                  <g key={n.t}>
                    <line x1={PART.x - 18} y1={n.y} x2={PART.x - 34} y2={n.y} stroke="#FFFFFF" strokeWidth={1} />
                    <rect x={PART.x - 92} y={n.y - 9} width={58} height={18} rx={5} fill="#FFFFFF" />
                    <text x={PART.x - 63} y={n.y + 4} fontSize={9} fontWeight={900} fill="#0F172A" textAnchor="middle">{n.t}</text>
                  </g>
                ))}
              </g>
            )}

            {/* petite caractéristique, dans la boucle */}
            {state.graph === 1 && (
              <g className="el-fade">
                <Characteristic kind={graphKind} x={112} y={104} w={150} h={88} small marks={marks} trace={interactive || trace.length ? traced : undefined} cursor={interactive ? userU : undefined} still={still} />
              </g>
            )}
          </g>

          {/* grande caractéristique */}
          {state.graph === 2 && (
            <g className="el-fade" key={graphKind}>
              <rect x={-3000} y={-3000} width={6400} height={6300} fill="#020617" opacity={0.55} />
              <Characteristic kind={graphKind} x={66} y={44} w={300} h={210} marks={marks} still={still} />
            </g>
          )}

          {state.overlay && <rect x={-3000} y={-3000} width={6400} height={6300} fill="#020617" opacity={0.55} className="el-fade" />}
          {(state.overlay === 'valve-open' || state.overlay === 'valve-closed') && <ValveCard open={state.overlay === 'valve-open'} />}
          {(state.overlay === 'protection' || state.overlay === 'protection-calc') && <ProtectionCard calc={state.overlay === 'protection-calc'} />}
          {state.overlay === 'bridge' && <BridgeCard />}
          {state.overlay === 'recap' && <RecapCard />}
        </svg>
      </div>

      {fill ? controlsHost && controls && createPortal(controls, controlsHost) : controls}

      <style>{`
        .el-fade{animation:el-fade .6s ease-out both}
        @keyframes el-fade{from{opacity:0}to{opacity:1}}
        .el-draw{stroke-dashoffset:0;animation:el-draw 1.6s ease-out both}
        @keyframes el-draw{from{stroke-dashoffset:var(--len)}to{stroke-dashoffset:0}}
        .el-flow{animation:el-flow .7s linear infinite}
        @keyframes el-flow{to{stroke-dashoffset:-13}}
      `}</style>
    </div>
  );
};
