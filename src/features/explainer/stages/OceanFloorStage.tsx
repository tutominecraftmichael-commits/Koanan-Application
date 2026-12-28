/**
 * L'activité des fonds océaniques : dorsale, accrétion et expansion (1re D, SVT, leçon 7, mini-leçon 2).
 * Fait avec le kit partagé.
 *  - « profile » : une coupe d'un océan, d'un continent à l'autre (continent, plateau continental, talus, plaine
 *    abyssale, dorsale et son rift). Avec `sonar`, un navire sonde le fond et le relief apparaît peu à peu ;
 *  - « layers » : le plancher océanique, du bas vers le haut (péridotites, gabbros, basaltes, sédiments) ;
 *  - « accretion » : zoom sur le rift. Une fissure s'ouvre, le magma basaltique monte, cristallise et forme une bande
 *    de croûte neuve, qui se coupe en deux à la fissure suivante (rejoué en boucle) ;
 *  - « ages » : la coupe colorée selon l'âge du plancher, symétrique par rapport au rift, avec des forages datés ;
 *  - « expansion » : l'océan s'ouvre et s'élargit, les continents s'écartent (bandes de croûte qui s'éloignent) ;
 *  - « lab » : l'élève fait avancer le temps et fore le plancher où il veut.
 * Échelle du dessin : vitesse typique de 2 cm par an de chaque côté (20 km par million d'années).
 */
import React, { useEffect, useState } from 'react';
import type { StageProps } from '../types';
import { Arrow, Label, LabPanel, RecapCard, StageShell, Tag, TopCard } from '../parts/kit';
import { COL, T, useSceneClock, type Part } from '../parts/kitBase';

type CardKey = 'fond' | 'reliefs' | 'pentes' | 'plancher' | 'accretion' | 'accretion2' | 'ages' | 'expansion' | 'tectonique' | 'siege';

export interface OceanFloorState {
  mode: 'profile' | 'layers' | 'accretion' | 'ages' | 'expansion' | 'lab';
  /** profile : le navire sonde le fond (le relief apparaît peu à peu). */
  sonar?: boolean;
  /** profile : les noms des reliefs, ou ce qui les caractérise. */
  marks?: 'names' | 'traits';
  /** expansion : on nomme les plaques, ou on montre le piège « siège, pas moteur ». */
  plates?: 'tecto' | 'siege';
  card?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, red: RED, ink: INK, muted: MUTED } = COL;
const FADE = 0.4;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (v: number) => {
  const c = clamp01(v);
  return c * c * (3 - 2 * c);
};
const SKY = '#E0F2FE';
const WATER = '#BAE6FD';
const MANTLE = '#C9D8A8';
const GABBRO = '#A8A29E';
const BASALT = '#475569';
const BASALT2 = '#7C8BA1';
const SED = '#E9D8A6';
const CONT = '#D9B98A';
const SURF = '#92400E';
const MAGMA = '#F97316';
const AGE_COL = ['#F87171', '#FB923C', '#FACC15', '#4ADE80', '#60A5FA'];

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => {
  const A = hex(a);
  const B = hex(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * clamp01(k))).join(',')})`;
};

/* ------------------------------------------------------------------ La coupe de l'océan */

const CX = 200;
const SEA = 74;
const BOT = 238;
const KPX = 170 / 600; // px par km
const V_KM = 20; // km par million d'années, de chaque côté
const VPX = V_KM * KPX; // px par million d'années

/** Le fond océanique à la distance s (px) du rift : la dorsale, le rift en creux, puis la plaine abyssale. */
const yOc = (s: number) => {
  const base = s < 75 ? 112 + 54 * smooth(s / 75) : 166 + 2 * (1 - Math.exp(-(s - 75) / 30));
  return base + 11 * Math.exp(-((s / 5) ** 2));
};
/** Le fond à la distance s du rift quand l'océan a une demi-largeur hw : océan, puis talus, plateau, continent. */
const floorAt = (s: number, hw: number) => {
  if (s <= hw) return yOc(s);
  const u = s - hw;
  const y0 = yOc(hw);
  if (u < 18) return y0 + (SEA + 12 - y0) * (u / 18);
  if (u < 44) return SEA + 12;
  if (u < 52) return SEA + 12 - 20 * ((u - 44) / 8);
  return SEA - 8;
};
const fy = (x: number, hw: number) => floorAt(Math.abs(x - CX), hw);
/** Les sédiments s'accumulent avec le temps : plus épais sur un plancher plus âgé. */
const sedAt = (s: number) => Math.min(9, (s / VPX) * 0.45);

/** Une bande qui suit le fond, entre s0 et s1, d'un côté du rift. */
const strip = (side: number, s0: number, s1: number, top: (s: number) => number, bot: (s: number) => number) => {
  if (s1 - s0 < 0.2) return '';
  const n = Math.max(1, Math.ceil((s1 - s0) / 2));
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const s = s0 + ((s1 - s0) * i) / n;
    pts.push(`${(CX + side * s).toFixed(1)} ${top(s).toFixed(1)}`);
  }
  for (let i = n; i >= 0; i--) {
    const s = s0 + ((s1 - s0) * i) / n;
    pts.push(`${(CX + side * s).toFixed(1)} ${bot(s).toFixed(1)}`);
  }
  return `M${pts.join(' L')} Z`;
};

type Stripes = 'plain' | 'age' | 'moving';

const Ocean: React.FC<{ hw: number; t: number; stripes: Stripes }> = ({ hw, t, stripes }) => {
  const topB = (s: number) => yOc(s) + sedAt(s);
  const midB = (s: number) => topB(s) + 12;
  const botG = (s: number) => midB(s) + 10;
  const segs: { s0: number; s1: number; col: string }[] = [];
  if (stripes === 'plain') segs.push({ s0: 0, s1: hw, col: BASALT });
  else if (stripes === 'age') {
    for (let k = 0; k * 5 * VPX < hw; k++) segs.push({ s0: k * 5 * VPX, s1: Math.min(hw, (k + 1) * 5 * VPX), col: AGE_COL[Math.min(k, 4)] });
  } else {
    // les bandes gardent leur couleur et s'éloignent du rift (date de fabrication par tranches de 2,5 millions d'années)
    let m = Math.floor(t / 2.5);
    let s0 = 0;
    while (s0 < hw && m > -40) {
      const s1 = Math.min(hw, (t - 2.5 * m) * VPX);
      if (s1 > s0) segs.push({ s0, s1, col: m % 2 === 0 ? BASALT : BASALT2 });
      s0 = Math.max(s0, s1);
      m--;
    }
  }
  let water = `M8 ${SEA} L392 ${SEA}`;
  let floor = '';
  for (let x = 392; x >= 8; x -= 2) water += ` L${x} ${Math.max(SEA, fy(x, hw)).toFixed(1)}`;
  for (let x = 8; x <= 392; x += 2) floor += `${x === 8 ? 'M' : ' L'}${x} ${fy(x, hw).toFixed(1)}`;
  const cont = (side: number) => {
    const pts: string[] = [];
    for (let s = hw; s <= 196; s += 2) pts.push(`${(CX + side * s).toFixed(1)} ${floorAt(s, hw).toFixed(1)}`);
    // le bord du continent descend droit sous le pied du talus : la croûte océanique vient s'y appuyer
    pts.push(`${CX + side * 196} ${BOT}`, `${(CX + side * hw).toFixed(1)} ${BOT}`);
    return `M${pts.join(' L')} Z`;
  };
  return (
    <g>
      <rect x={8} y={52} width={384} height={SEA - 52} fill={SKY} />
      <rect x={8} y={SEA} width={384} height={BOT - SEA} fill={MANTLE} />
      <path d={water} fill={WATER} />
      {[-1, 1].map((side) => (
        <g key={side}>
          <path d={strip(side, 0, hw, yOc, topB)} fill={SED} />
          {segs.map((g, i) => (
            <path key={i} d={strip(side, g.s0, g.s1, topB, midB)} fill={g.col} />
          ))}
          <path d={strip(side, 0, hw, midB, botG)} fill={GABBRO} />
        </g>
      ))}
      <line x1={8} y1={SEA} x2={392} y2={SEA} stroke="#38BDF8" strokeWidth={1.2} />
      {[-1, 1].map((side) => (
        <path key={side} d={cont(side)} fill={CONT} />
      ))}
      <path d={floor} fill="none" stroke={SURF} strokeWidth={1.5} />
      {/* le magma sous le rift */}
      <rect x={CX - 1.6} y={yOc(0)} width={3.2} height={24} fill={MAGMA} />
      <ellipse cx={CX} cy={yOc(0) + 30} rx={11} ry={7} fill="#FDBA74" stroke={MAGMA} strokeWidth={1.2} />
    </g>
  );
};

const Panel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <g>
    <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
    <defs>
      <clipPath id="ocf-panel">
        <rect x={8} y={52} width={384} height={186} rx={10} />
      </clipPath>
    </defs>
    <g clipPath="url(#ocf-panel)">{children}</g>
  </g>
);

const Ship: React.FC<{ x: number }> = ({ x }) => (
  <g>
    <path d={`M${x - 13} ${SEA - 3} L${x + 13} ${SEA - 3} L${x + 9} ${SEA + 3} L${x - 9} ${SEA + 3} Z`} fill="#F8FAFC" stroke={INK} strokeWidth={1.1} />
    <rect x={x - 5} y={SEA - 10} width={10} height={7} fill="#FFFFFF" stroke={INK} strokeWidth={1} />
    <line x1={x + 2} y1={SEA - 10} x2={x + 2} y2={SEA - 15} stroke={INK} strokeWidth={1} />
  </g>
);

const ScaleBar: React.FC = () => (
  <g>
    <line x1={344} y1={232} x2={344 + 100 * KPX} y2={232} stroke={INK} strokeWidth={1.4} />
    <line x1={344} y1={229} x2={344} y2={235} stroke={INK} strokeWidth={1} />
    <line x1={344 + 100 * KPX} y1={229} x2={344 + 100 * KPX} y2={235} stroke={INK} strokeWidth={1} />
    <Label x={344 + 50 * KPX} y={226} text="100 km" color={INK} fs={9.3} />
  </g>
);

const PROFILE_HW = 105;

const Profile: React.FC<{ e: number; still?: boolean; sonar?: boolean; marks?: 'names' | 'traits' }> = ({ e, still, sonar, marks }) => {
  const reveal = sonar && !still ? 16 + 376 * clamp01((e - 0.6) / 9) : 400;
  const shipX = Math.min(378, Math.max(22, reveal));
  const seen = (x: number) => !sonar || still || reveal > x + 6;
  const ping = (e * 1.6) % 1;
  return (
    <Panel>
      <Ocean hw={PROFILE_HW} t={18.5} stripes="plain" />
      {sonar && reveal < 392 && <rect x={reveal} y={SEA + 0.6} width={392 - reveal} height={BOT - SEA} fill="#0F172A" opacity={0.55} />}
      {sonar && (
        <g>
          {reveal < 392 && (
            <g>
              <line x1={shipX} y1={SEA + 3} x2={shipX} y2={fy(shipX, PROFILE_HW)} stroke="#0284C7" strokeWidth={1} strokeDasharray="2 2" />
              <circle cx={shipX} cy={SEA + 3 + (fy(shipX, PROFILE_HW) - SEA - 3) * ping} r={2.2} fill="#0284C7" opacity={1 - ping * 0.6} />
            </g>
          )}
          <Ship x={shipX} />
        </g>
      )}
      {marks === 'names' && (
        <g className="sp2-fade">
          {seen(26) && <Tag x={38} y={64} text="continent" color={SURF} fs={8.8} />}
          {seen(60) && <Label x={60} y={99} text="plateau continental" color={SURF} fs={9.3} />}
          {seen(82) && <Label x={82} y={132} text="talus" color={SURF} fs={9.3} anchor="end" />}
          {seen(122) && <Label x={122} y={150} text="plaine abyssale" color={BLUE} fs={9.3} />}
          {seen(166) && <Label x={166} y={126} text="dorsale" color={ORANGE} fs={9.2} />}
          {seen(CX) && (
            <g>
              <line x1={CX} y1={101} x2={CX} y2={119} stroke={RED} strokeWidth={0.9} strokeDasharray="2 2" />
              <Tag x={CX} y={95} text="rift (fossé)" color={RED} fs={9.3} />
            </g>
          )}
        </g>
      )}
      {marks === 'traits' && (
        <g className="sp2-fade">
          <Tag x={62} y={99} text="plat, immergé" color={SURF} fs={9.2} />
          <Tag x={112} y={118} text="forte pente" color={RED} fs={9.2} />
          <Tag x={110} y={156} text="plate" color={BLUE} fs={9.2} />
          <Tag x={CX} y={95} text="chaîne de montagnes" color={ORANGE} fs={9.2} />
        </g>
      )}
    </Panel>
  );
};

/* ------------------------------------------------------------------ Le plancher, couche par couche */

const LAYERS: { name: string; y0: number; y1: number; col: string }[] = [
  { name: 'péridotites', y0: 186, y1: 232, col: MANTLE },
  { name: 'gabbros', y0: 146, y1: 186, col: GABBRO },
  { name: 'basaltes', y0: 106, y1: 146, col: BASALT },
  { name: 'sédiments', y0: 86, y1: 106, col: SED },
];

const Layers: React.FC<{ e: number; still?: boolean }> = ({ e, still }) => {
  const X0 = 112;
  const X1 = 252;
  return (
    <Panel>
      <rect x={8} y={52} width={384} height={186} fill="#F8FAFC" />
      <rect x={X0} y={58} width={X1 - X0} height={28} fill={WATER} />
      <Label x={(X0 + X1) / 2} y={75} text="eau de l’océan" color="#0369A1" fs={9.3} />
      {LAYERS.map((l, i) => {
        const a = still ? 1 : smooth((e - 0.6 - i * 1.5) / 0.6);
        if (a <= 0) return null;
        const h = l.y1 - l.y0;
        return (
          <g key={l.name} opacity={a}>
            <rect x={X0} y={l.y1 - h * a} width={X1 - X0} height={h * a} fill={l.col} stroke="#64748B" strokeWidth={0.6} />
            {/* la texture de chaque roche */}
            {a > 0.9 && i === 0 && [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((k) => <circle key={k} cx={X0 + 8 + ((k * 37) % 124)} cy={l.y0 + 8 + ((k * 13) % 32)} r={2.2} fill="#7C9A4B" />)}
            {a > 0.9 && i === 1 && [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((k) => <rect key={k} x={X0 + 6 + ((k * 29) % 128)} y={l.y0 + 6 + ((k * 11) % 28)} width={3} height={2} fill="#57534E" />)}
            {a > 0.9 && i === 2 && [0, 1, 2, 3, 4, 5].map((k) => <ellipse key={k} cx={X0 + 14 + k * 23} cy={l.y0 + 9} rx={10} ry={6} fill="none" stroke="#94A3B8" strokeWidth={0.9} />)}
            {a > 0.9 && i === 3 && [0, 1, 2].map((k) => <line key={k} x1={X0 + 2} y1={l.y0 + 5 + k * 5} x2={X1 - 2} y2={l.y0 + 5 + k * 5} stroke="#C9B37E" strokeWidth={0.8} />)}
            <Label x={X1 + 10} y={(l.y0 + l.y1) / 2 + 3} text={`${i + 1} · ${l.name}`} color={i === 2 ? BASALT : INK} fs={9.2} anchor="start" />
          </g>
        );
      })}
      <Arrow x={96} y={228} dx={0} dy={-132} color={MUTED} w={2} />
      <Label x={96} y={236} text="du bas" color={MUTED} fs={9.3} />
      <Label x={96} y={90} text="vers le haut" color={MUTED} fs={9.3} />
      {(still || e > 7.4) && <Tag x={336} y={146} text="nature basaltique" color={BASALT} fs={9.2} />}
    </Panel>
  );
};

/* ------------------------------------------------------------------ Zoom sur le rift : l'accrétion */

const ACC_P = 3.6;
const TOPY = 120;
const BOTY = 160;
const HB = 16; // demi-bande

const Accretion: React.FC<{ e: number; still?: boolean }> = ({ e, still }) => {
  const tt = still ? ACC_P * 3.5 : e;
  const n = Math.floor(tt / ACC_P);
  const ph = (tt % ACC_P) / ACC_P;
  const o = HB * smooth((ph - 0.12) / 0.33);
  const crack = clamp01(ph / 0.12);
  const rise = smooth((ph - 0.22) / 0.35);
  const cool = smooth((ph - 0.62) / 0.33);
  const tone = (k: number) => (k % 2 === 0 ? BASALT : BASALT2);
  const magTop = BOTY - (BOTY - TOPY) * rise;
  const step =
    ph < 0.22 ? (n > 0 ? '1 · une nouvelle fissure s’ouvre' : '1 · une fissure s’ouvre') : ph < 0.6 ? '2 · le magma basaltique monte' : '3 · il cristallise : croûte neuve';
  return (
    <Panel>
      <rect x={8} y={52} width={384} height={TOPY - 52} fill={WATER} />
      {/* la fissure ouverte, avant que le magma la remplisse : de l'eau de mer */}
      <rect x={8} y={TOPY} width={384} height={BOTY - TOPY} fill="#7DD3FC" />
      <rect x={8} y={BOTY} width={384} height={BOT - BOTY} fill={MANTLE} />
      {/* la chambre magmatique et la cheminée */}
      <ellipse cx={CX} cy={208} rx={52} ry={16} fill="#FDBA74" stroke={MAGMA} strokeWidth={1.4} />
      <rect x={CX - 3} y={BOTY} width={6} height={36} fill={MAGMA} />
      <Label x={CX + 84} y={211} text="magma" color={MAGMA} fs={9.2} />
      {/* les demi-bandes de croûte, de chaque côté */}
      {[-1, 1].map((side) =>
        Array.from({ length: 13 }, (_, j) => {
          const k = n - 1 - j;
          const a = o + j * HB;
          const sed = Math.min(6, j * 0.55);
          const x = side > 0 ? CX + a : CX - a - HB;
          return (
            <g key={`${side}${j}`}>
              <rect x={x} y={TOPY} width={HB} height={BOTY - TOPY} fill={tone(k)} />
              {sed > 0.3 && <rect x={x} y={TOPY - sed} width={HB} height={sed} fill={SED} />}
            </g>
          );
        }),
      )}
      {/* la fissure, puis le magma qui la remplit et refroidit */}
      {o < 0.6 && crack > 0 && <line x1={CX} y1={BOTY} x2={CX} y2={BOTY - (BOTY - TOPY) * crack} stroke="#0F172A" strokeWidth={1.6} />}
      {o > 0.2 && <rect x={CX - o} y={magTop} width={2 * o} height={BOTY - magTop} fill={mix(MAGMA, tone(n), cool)} />}
      <line x1={8} y1={TOPY} x2={392} y2={TOPY} stroke={SURF} strokeWidth={0.6} opacity={0.5} />
      <Arrow x={CX - 34} y={98} dx={-52} dy={0} color={BLUE} w={2.4} />
      <Arrow x={CX + 34} y={98} dx={52} dy={0} color={BLUE} w={2.4} />
      <Tag x={CX} y={68} text={step} color={ph < 0.22 ? INK : ph < 0.6 ? MAGMA : BASALT} fs={9.3} />
      <Tag x={CX} y={109} text="jeune" color={RED} fs={9.3} />
      <Tag x={40} y={98} text="âgée" color={BLUE} fs={9.3} />
      <Tag x={360} y={98} text="âgée" color={BLUE} fs={9.3} />
      <Label x={92} y={143} text="croûte océanique" color={INK} fs={9.3} />
    </Panel>
  );
};

/* ------------------------------------------------------------------ Les âges du plancher */

const AGE_S = [5, 10, 15];

const Ages: React.FC = () => (
  <Panel>
    <Ocean hw={PROFILE_HW} t={18.5} stripes="age" />
    {[0, ...AGE_S].map((a) =>
      [-1, 1].map((side) => {
        if (a === 0 && side < 0) return null;
        const x = CX + side * a * VPX;
        return (
          <g key={`${a}${side}`}>
            <line x1={x} y1={SEA + 12} x2={x} y2={fy(x, PROFILE_HW)} stroke={INK} strokeWidth={0.8} strokeDasharray="2 2" />
            <Tag x={x} y={SEA + 8} text={String(a)} color={a === 0 ? RED : INK} fs={9.2} />
          </g>
        );
      }),
    )}
    <Arrow x={CX - 22} y={222} dx={-78} dy={0} color={BLUE} w={2} />
    <Arrow x={CX + 22} y={222} dx={78} dy={0} color={BLUE} w={2} />
    <Label x={CX - 64} y={216} text="plus âgé" color={BLUE} fs={9.3} />
    <Label x={CX + 64} y={216} text="plus âgé" color={BLUE} fs={9.3} />
    <Label x={CX} y={226} text="jeune" color={RED} fs={9.3} />
    <Label x={14} y={234} text="âges en millions d’années (Ma)" color={MUTED} fs={8.8} anchor="start" />
  </Panel>
);

/* ------------------------------------------------------------------ L'expansion */

const EXP_CYCLE = 12;

const Expansion: React.FC<{ e: number; still?: boolean; plates?: 'tecto' | 'siege' }> = ({ e, still, plates }) => {
  const c = e % EXP_CYCLE;
  const t = still ? 14 : 20 * clamp01((c - 0.6) / 9);
  const op = still ? 1 : 0.25 + 0.75 * Math.min(1, (EXP_CYCLE - c) / FADE, e >= EXP_CYCLE ? c / FADE : 1);
  const hw = VPX * t;
  const cx = (side: number) => Math.min(362, Math.max(38, CX + side * (hw + 52 + 24)));
  return (
    <g opacity={op}>
      <Panel>
        <Ocean hw={hw} t={t} stripes="moving" />
        <Tag x={cx(-1)} y={62} text="continent A" color={SURF} fs={8.5} />
        <Tag x={cx(1)} y={62} text="continent B" color={SURF} fs={8.5} />
        <Tag x={CX} y={64} text={`temps : ${Math.round(t)} Ma`} color={INK} fs={9} />
        <Arrow x={CX - 26} y={214} dx={-58} dy={0} color={INK} w={2.2} />
        <Arrow x={CX + 26} y={214} dx={58} dy={0} color={INK} w={2.2} />
        {plates === 'tecto' && (
          <g className="sp2-fade">
            <Tag x={CX - 84} y={202} text="plaque A" color={ORANGE} fs={9.3} />
            <Tag x={CX + 84} y={202} text="plaque B" color={ORANGE} fs={9.3} />
          </g>
        )}
        {plates === 'siege' && (
          <g className="sp2-fade">
            <Tag x={CX} y={92} text="la dorsale : le siège" color={GREEN} fs={9.3} />
            <Tag x={CX} y={229} text="pas le moteur" color={RED} fs={9.3} />
          </g>
        )}
        <ScaleBar />
      </Panel>
    </g>
  );
};

/* ------------------------------------------------------------------ Manipulation */

interface Drill {
  x: number;
  age: number | null;
}
interface Lab {
  scene: number;
  t: number;
  x: number;
  maxT: number;
  drills: Drill[];
}
const LAB0: Lab = { scene: -1, t: 0, x: 100, maxT: 0, drills: [] };
const ageAt = (x: number, t: number) => (Math.abs(x) <= V_KM * t ? Math.abs(x) / V_KM : null);
const side = (x: number) => (x === 0 ? 'au rift' : `à ${Math.abs(x)} km à l’${x < 0 ? 'ouest' : 'est'} du rift`);
const ageText = (a: number) => (a === 0 ? 'tout neuf' : `de ${String(a).replace('.', ',')} million${a >= 2 ? 's' : ''} d’années`);

const LabView: React.FC<{ lab: Lab }> = ({ lab }) => {
  const hw = VPX * lab.t;
  const xs = CX + lab.x * KPX;
  return (
    <Panel>
      <Ocean hw={hw} t={lab.t} stripes="moving" />
      {lab.drills.map((d, i) => {
        if (d.age === null || Math.abs(d.x) > V_KM * lab.t) return null;
        const x = CX + d.x * KPX;
        const y = fy(x, hw);
        return (
          <g key={i}>
            <line x1={x} y1={y} x2={x} y2={y - 12} stroke={RED} strokeWidth={1.2} />
            <path d={`M${x} ${y - 12} L${x + 7} ${y - 9.5} L${x} ${y - 7} Z`} fill={RED} />
            <Tag x={x} y={y - 20} text={`${String(d.age).replace('.', ',')} Ma`} color={RED} fs={8.6} />
          </g>
        );
      })}
      <line x1={xs} y1={SEA + 3} x2={xs} y2={fy(xs, hw)} stroke="#64748B" strokeWidth={1.4} strokeDasharray="3 2" />
      <Ship x={xs} />
      <Tag x={52} y={64} text={`temps : ${lab.t} Ma`} color={INK} fs={9} />
      <Label x={CX} y={232} text="ouest ← rift → est" color={MUTED} fs={9.3} />
      <ScaleBar />
    </Panel>
  );
};

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'fond':
      return [T('on '), T('sonde', BLUE), T(' le fond de l’océan')];
    case 'reliefs':
      return [T('la '), T('dorsale', ORANGE), T(' et son '), T('rift', RED)];
    case 'pentes':
      return [T('plateau', SURF), T(', '), T('talus', SURF), T(', '), T('plaine abyssale', BLUE)];
    case 'plancher':
      return [T('un plancher '), T('basaltique', BASALT)];
    case 'accretion':
      return [T('au rift : une '), T('croûte neuve', RED)];
    case 'accretion2':
      return [T('l’'), T('accrétion', RED), T(' se répète')];
    case 'ages':
      return [T('des âges '), T('symétriques', BLUE)];
    case 'expansion':
      return [T('l’'), T('expansion', BLUE), T(' des fonds océaniques')];
    case 'tectonique':
      return [T('la '), T('tectonique des plaques', ORANGE)];
    case 'siege':
      return [T('la dorsale : le '), T('siège', GREEN), T(', pas le '), T('moteur', RED)];
  }
};

const RecapOcean: React.FC = () => (
  <RecapCard
    title="À retenir : les fonds océaniques"
    rows={[
      ['Reliefs', 'plateau, talus, plaine abyssale, dorsale', SURF],
      ['Rift', 'le fossé au centre de la dorsale', RED],
      ['Plancher', 'péridotites, gabbros, basaltes, sédiments', BASALT],
      ['Accrétion', 'magma basaltique → croûte neuve au rift', ORANGE],
      ['Âges', 'symétriques, plus âgés loin du rift', BLUE],
    ]}
    formula={[T('accrétion', ORANGE), T(' → '), T('expansion', BLUE), T(' → '), T('plaques', GREEN)]}
  />
);

/* ------------------------------------------------------------------ Scène */

export const OceanFloorStage: React.FC<StageProps<OceanFloorState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<Lab>(LAB0);
  const L = lab.scene === sceneIndex ? lab : LAB0;
  const isLab = state.mode === 'lab';

  /* -------- manipulation : ouvrir l'océan, puis forer à la même distance des deux côtés du rift -------- */
  const valid = L.drills.filter((d) => d.age !== null && Math.abs(d.x) >= 100);
  const sym = valid.some((d) => valid.some((o) => o.x === -d.x));
  const ok = L.maxT >= 15 && sym;
  useEffect(() => {
    if (isLab && ok && markDone()) onInteractiveDone();
  }, [isLab, ok, markDone, onInteractiveDone]);
  const last = L.drills[L.drills.length - 1];

  const controls = interactive && isLab && (
    <LabPanel
      fill={fill}
      title="Ouvre l’océan et fore"
      sliders={[
        { key: 't', name: 'temps', value: L.t, min: 0, max: 20, step: 1, unit: 'Ma', tone: 'blue', aria: 'Temps écoulé, en millions d’années' },
        { key: 'x', name: 'navire', value: L.x, min: -400, max: 400, step: 50, unit: 'km', tone: 'orange', aria: 'Position du navire : négatif à l’ouest du rift, positif à l’est' },
      ]}
      onSlide={(k, v) => setLab(k === 't' ? { ...L, scene: sceneIndex, t: v, maxT: Math.max(L.maxT, v) } : { ...L, scene: sceneIndex, x: v })}
      buttons={[{ key: 'drill', label: 'Forer ici', active: false }]}
      onButton={() => setLab({ ...L, scene: sceneIndex, drills: [...L.drills, { x: L.x, age: ageAt(L.x, L.t) }].slice(-6) })}
      result={
        last
          ? last.age === null
            ? `Forage ${side(last.x)} : c’est encore le continent, pas de plancher océanique.`
            : `Forage ${side(last.x)} : un plancher ${ageText(last.age)}.`
          : L.t === 0
            ? `Pas encore d’océan : un fossé s’ouvre dans le continent. Navire ${side(L.x)}.`
            : `Océan large de ${2 * V_KM * L.t} km ; navire ${side(L.x)}.`
      }
      hint={
        ok
          ? 'Bravo ! À la même distance du rift, de chaque côté, le plancher a le même âge : les âges sont symétriques.'
          : L.maxT < 15
            ? 'Fais d’abord avancer le temps (au moins 15 Ma) : l’océan s’ouvre et s’élargit.'
            : valid.length === 0
              ? 'Place le navire au-dessus de l’océan, à 100 km ou plus du rift, puis appuie sur « Forer ici ».'
              : 'Fore maintenant à la même distance, de l’autre côté du rift.'
      }
    />
  );

  let body: React.ReactNode;
  if (state.mode === 'layers') body = <Layers e={e} still={still} />;
  else if (state.mode === 'accretion') body = <Accretion e={e} still={still} />;
  else if (state.mode === 'ages') body = <Ages />;
  else if (state.mode === 'expansion') body = <Expansion e={e} still={still} plates={state.plates} />;
  else if (isLab) body = <LabView lab={L} />;
  else body = <Profile e={e} still={still} sonar={state.sonar} marks={state.marks} />;

  return (
    <StageShell
      label="Coupe d’un océan : la dorsale et son rift fabriquent un nouveau plancher qui s’éloigne de chaque côté"
      fill={fill}
      still={still}
      bg="#E2E8F0"
      controls={controls}
      controlsHost={controlsHost}
      overlay={state.overlay === 'recap' ? <RecapOcean /> : undefined}
    >
      {body}
      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};
