/**
 * Le mécanisme de la contraction musculaire (Tle C, SVT, leçon 4, mini-leçon 2 ; même sujet en Tle D, leçon 3,
 * mini-leçon 2). Fait avec le kit partagé.
 *  - « sarc » : un sarcomère (stries Z, filaments fins d'actine, filaments épais de myosine, ligne M) et ses bandes :
 *    bande claire, bande sombre, zone H ; au repos, contracté, ou du repos à la contraction (en boucle) : l'actine
 *    glisse vers le centre ; le sarcomère, la bande claire et la zone H raccourcissent ; la bande sombre et les
 *    filaments gardent leur longueur ;
 *  - « zoom » : les molécules. Réticulum sarcoplasmique et ions Ca²⁺, actine (tropomyosine, troponine, sites de
 *    fixation), têtes de myosine chargées d'ATP ; une frise de temps rejoue le repos (sites masqués), la libération du
 *    Ca²⁺ (la troponine repousse la tropomyosine), l'attachement (pont actomyosine), le pivotement (ATP → ADP + Pi +
 *    énergie : l'actine glisse), le détachement (nouvel ATP), un deuxième cycle, puis le relâchement (Ca²⁺
 *    réabsorbé) ; dessous, le sarcomère raccourcit au même rythme ;
 *  - « lab » : l'élève ajoute ou retire le Ca²⁺ et l'ATP : contraction, relâchement, rigidité sans ATP.
 * Modèle du cours (programme) : la tête de myosine porte l'ATP au repos ; un nouvel ATP provoque le détachement.
 */
import React, { useEffect, useState } from 'react';
import type { StageProps } from '../types';
import { Arrow, Label, LabPanel, RecapCard, StageShell, Tag, TopCard } from '../parts/kit';
import { COL, T, useSceneClock, type Part } from '../parts/kitBase';

type ZPhase = 'repos' | 'calcium' | 'attache' | 'pivot' | 'detache' | 'cycle' | 'relache' | 'rigor';
type CardKey = 'sarcomere' | 'contraction' | 'filaments' | 'repos' | 'calcium' | 'attache' | 'pivot' | 'detache' | 'cycle' | 'rigor';

export interface ContractionState {
  mode: 'sarc' | 'zoom' | 'lab';
  /** sarc : au repos, contracté, ou du repos à la contraction (en boucle). */
  sarc?: 'rest' | 'contracted' | 'play';
  /** sarc : les noms des parties et les accolades des bandes. */
  bands?: boolean;
  /** sarc : ce qui raccourcit (orange) et ce qui ne change pas (vert). */
  compare?: boolean;
  /** zoom : ce qui est rejoué (en boucle), ou une image fixe (repos, rigor). */
  zphase?: ZPhase;
  card?: CardKey;
  overlay?: 'recap';
}

const { green: GREEN, orange: ORANGE, red: RED, ink: INK, muted: MUTED, amber: AMBER, sky: SKY } = COL;
const TROPO = '#0EA5E9';
const TROPONIN = '#075985';
const MYO = '#7C3AED';
const MYO_HEAD = '#8B5CF6';
const FADE = 0.4;

type Pt = [number, number];
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const ease = (u: number) => 0.5 - 0.5 * Math.cos(Math.PI * clamp01(u));
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const mix = (p: Pt, q: Pt, u: number): Pt => [lerp(p[0], q[0], u), lerp(p[1], q[1], u)];

/* ------------------------------------------------------------------ Le sarcomère */

const MY_HALF = 85;
const LACT = 100;
const THICK_Y = [96, 124, 152];
const THIN_Y = [82, 110, 138, 166];
const SY0 = 68;
const SY1 = 180;
/** Contraction la plus forte montrée : la zone H devient très étroite sans disparaître. */
const C_MAX = 0.9;

const zigzag = (x: number, y0: number, y1: number) => {
  const pts: string[] = [];
  let k = 0;
  for (let y = y0; y <= y1; y += 8) pts.push(`${x + (k++ % 2 ? 3.2 : -3.2)},${y}`);
  return pts.join(' ');
};

/** Têtes de myosine (petits traits tournés vers les stries Z) ; plus longues quand elles forment des ponts. */
const Heads: React.FC<{ a: number; b: number; m: number; y: number; reachL: number; reachR: number; bridge: number }> = ({ a, b, m, y, reachL, reachR, bridge }) => {
  const out: React.ReactNode[] = [];
  for (let x = Math.ceil((a + 4) / 9) * 9; x <= b - 4; x += 9) {
    if (Math.abs(x - m) < 14) continue;
    const dir = x < m ? -1 : 1;
    const inOverlap = x < m ? x <= reachL : x >= reachR;
    const len = 8 + (inOverlap ? 5.5 * bridge : 0);
    const col = inOverlap && bridge > 0.5 ? GREEN : MYO;
    out.push(
      <g key={x}>
        <line x1={x} y1={y - 3.5} x2={x + 3 * dir} y2={y - len} stroke={col} strokeWidth={1.4} strokeLinecap="round" />
        <line x1={x} y1={y + 3.5} x2={x + 3 * dir} y2={y + len} stroke={col} strokeWidth={1.4} strokeLinecap="round" />
      </g>,
    );
  }
  return <g>{out}</g>;
};

const Bracket: React.FC<{ x0: number; x1: number; y: number; text: string; color: string }> = ({ x0, x1, y, text, color }) => (
  <g>
    <line x1={x0} y1={y} x2={x1} y2={y} stroke={color} strokeWidth={1.3} />
    <line x1={x0} y1={y - 4} x2={x0} y2={y + 4} stroke={color} strokeWidth={1.3} />
    <line x1={x1} y1={y - 4} x2={x1} y2={y + 4} stroke={color} strokeWidth={1.3} />
    <Label x={(x0 + x1) / 2} y={y + 3} text={text} color={color} fs={6.8} />
  </g>
);

const Sarc: React.FC<{ c: number; bands?: boolean; compare?: boolean; bridge?: number }> = ({ c, bands, compare, bridge = 0 }) => {
  const half = 140 - 40 * c;
  const xL = 200 - half;
  const xR = 200 + half;
  const myL = 200 - MY_HALF;
  const myR = 200 + MY_HALF;
  const aL = xL + LACT;
  const aR = xR - LACT;
  const iHalf = myL - xL;
  const nL = xL - iHalf;
  const nR = xR + iHalf;
  const H = SY1 - SY0;
  const shrink = compare ? ORANGE : undefined;
  const keep = compare ? GREEN : undefined;
  return (
    <g>
      <rect x={4} y={SY0 - 4} width={392} height={H + 8} rx={10} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      {/* bandes sombres (la nôtre et celles des voisins), zone H plus claire */}
      <rect x={myL} y={SY0} width={myR - myL} height={H} fill="#EDE9FE" />
      {aR - aL > 0.5 && <rect x={aL} y={SY0} width={aR - aL} height={H} fill="#F5F3FF" />}
      {nL > 7 && <rect x={6} y={SY0} width={nL - 6} height={H} fill="#EDE9FE" />}
      {nR < 393 && <rect x={nR} y={SY0} width={394 - nR} height={H} fill="#EDE9FE" />}
      {/* actine : du sarcomère et des voisins */}
      {THIN_Y.map((y) => (
        <g key={`a${y}`}>
          <line x1={xL} y1={y} x2={aL} y2={y} stroke={ORANGE} strokeWidth={2.6} strokeLinecap="round" />
          <line x1={aR} y1={y} x2={xR} y2={y} stroke={ORANGE} strokeWidth={2.6} strokeLinecap="round" />
          <line x1={Math.max(6, xL - LACT)} y1={y} x2={xL} y2={y} stroke={ORANGE} strokeWidth={2.6} strokeLinecap="round" />
          <line x1={xR} y1={y} x2={Math.min(394, xR + LACT)} y2={y} stroke={ORANGE} strokeWidth={2.6} strokeLinecap="round" />
        </g>
      ))}
      {/* myosine : du sarcomère et des voisins */}
      {THICK_Y.map((y) => (
        <g key={`m${y}`}>
          <line x1={myL} y1={y} x2={myR} y2={y} stroke={MYO} strokeWidth={6.5} strokeLinecap="round" />
          <Heads a={myL} b={myR} m={200} y={y} reachL={aL} reachR={aR} bridge={bridge} />
          {nL > 7 && <line x1={Math.max(8, nL - 2 * MY_HALF)} y1={y} x2={nL} y2={y} stroke={MYO} strokeWidth={6.5} strokeLinecap="round" />}
          {nR < 393 && <line x1={nR} y1={y} x2={Math.min(392, nR + 2 * MY_HALF)} y2={y} stroke={MYO} strokeWidth={6.5} strokeLinecap="round" />}
        </g>
      ))}
      <line x1={200} y1={SY0} x2={200} y2={SY1} stroke={MYO} strokeWidth={1} strokeDasharray="3 2" />
      <polyline points={zigzag(xL, SY0, SY1)} fill="none" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      <polyline points={zigzag(xR, SY0, SY1)} fill="none" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      {bands && (
        <g>
          <Label x={xL} y={62} text="strie Z" color={INK} fs={6.5} />
          <Label x={xR} y={62} text="strie Z" color={INK} fs={6.5} />
          <Label x={200} y={62} text="ligne M" color={MYO} fs={6.5} />
          <Bracket x0={xL} x1={xR} y={194} text="sarcomère" color={shrink ?? INK} />
          <Bracket x0={myL} x1={myR} y={210} text="bande sombre" color={keep ?? MYO} />
          {aR - aL >= 6 && <Bracket x0={aL} x1={aR} y={226} text="zone H" color={shrink ?? MUTED} />}
          {aR - aL < 6 && <Label x={200} y={229} text="zone H très étroite" color={shrink ?? MUTED} fs={6.8} />}
          <Bracket x0={Math.max(6, nL)} x1={myL} y={242} text="bande claire" color={shrink ?? SKY} />
          <Bracket x0={myR} x1={Math.min(394, nR)} y={242} text="bande claire" color={shrink ?? SKY} />
          <line x1={24} y1={262} x2={44} y2={262} stroke={ORANGE} strokeWidth={2.6} strokeLinecap="round" />
          <text x={50} y={264.5} fontSize={7} fontWeight={900} fill={INK}>
            actine : filament fin
          </text>
          <line x1={214} y1={262} x2={234} y2={262} stroke={MYO} strokeWidth={6} strokeLinecap="round" />
          <text x={240} y={264.5} fontSize={7} fontWeight={900} fill={INK}>
            myosine : filament épais
          </text>
        </g>
      )}
      {compare && (
        <g>
          <Label x={200} y={281} text="raccourcissent : sarcomère, bande claire, zone H" color={ORANGE} fs={7.5} />
          <Label x={200} y={295} text="ne changent pas : bande sombre, actine, myosine" color={GREEN} fs={7.5} />
        </g>
      )}
    </g>
  );
};

/** Du repos à la contraction, puis le relâchement (boucle de 8 s). */
const playC = (t: number) => {
  const u = t % 8;
  if (u < 1.2) return { c: 0, moving: false };
  if (u < 3.8) return { c: C_MAX * ease((u - 1.2) / 2.6), moving: true };
  if (u < 5.6) return { c: C_MAX, moving: false };
  if (u < 7.2) return { c: C_MAX * (1 - ease((u - 5.6) / 1.6)), moving: false };
  return { c: 0, moving: false };
};

/* ------------------------------------------------------------------ Les molécules */

const Z_END = 12.8;
/** Chaque fenêtre s'arrête juste avant l'étiquette de l'étape suivante (sinon elle s'afficherait pendant la pause). */
const ZWIN: Record<Exclude<ZPhase, 'repos' | 'rigor'>, [number, number]> = {
  calcium: [1.0, 3.19],
  attache: [3.2, 4.39],
  pivot: [4.4, 5.99],
  detache: [6.0, 7.39],
  cycle: [0, Z_END],
  relache: [10.4, Z_END],
};
const ZSTILL: Record<ZPhase, number> = { repos: 0.6, calcium: 3.0, attache: 4.3, pivot: 5.6, detache: 7.3, cycle: 8.8, relache: 12.4, rigor: 5.6 };
/** L'actine glisse pendant les deux pivotements. */
const gliding = (tz: number) => (tz >= 4.4 && tz < 6.0) || (tz >= 8.2 && tz < 9.2);

const ACT_Y = 137;
const SITE_Y = 146;
const MYO_TOP = 190;
/** Le filament de myosine s'arrête avant la strie Z (la bande claire n'a que de l'actine). */
const HEAD_X = [104, 148, 192, 236, 280, 324];
const TN_X = [40, 128, 216, 304];
const RS_CA: Pt[] = [
  [36, 61],
  [68, 57],
  [100, 63],
  [130, 59],
];

const slideAt = (tz: number) => 22 * ease((tz - 4.4) / 1.6) + 22 * ease((tz - 8.2) / 1.0) - 44 * ease((tz - 11.4) / 1.0);
const tropoShift = (tz: number) => ease((tz - 2.4) / 0.8) * (1 - ease((tz - 10.6) / 0.8));
const headAt = (tz: number) => {
  // le détachement commence quand le nouvel ATP est arrivé sur la tête
  if (tz >= 3.2 && tz < 7.4) {
    const d = ease((tz - 6.4) / 0.9);
    return { att: ease((tz - 3.2) / 1.0) * (1 - d), tilt: ease((tz - 4.4) / 1.6) * (1 - d) };
  }
  if (tz >= 7.4 && tz < 10.4) {
    const d = ease((tz - 9.6) / 0.8);
    return { att: ease((tz - 7.4) / 0.8) * (1 - d), tilt: ease((tz - 8.2) / 1.0) * (1 - d) };
  }
  return { att: 0, tilt: 0 };
};
/** L'ATP sur la tête : présent au repos, hydrolysé au pivotement, un nouveau arrive au détachement. */
const atpAt = (tz: number) => {
  if (tz < 4.4) return { op: 1, arrive: 1 };
  if (tz < 6.0) return { op: 1 - clamp01((tz - 4.4) / 0.4), arrive: 1 };
  if (tz < 8.2) return { op: clamp01((tz - 6.0) / 0.2), arrive: ease((tz - 6.0) / 0.5) };
  if (tz < 9.2) return { op: 1 - clamp01((tz - 8.2) / 0.4), arrive: 1 };
  return { op: clamp01((tz - 9.2) / 0.2), arrive: ease((tz - 9.2) / 0.5) };
};
const sparkAt = (tz: number) => {
  const s = (a: number) => (tz >= a && tz < a + 0.7 ? Math.sin((Math.PI * (tz - a)) / 0.7) : 0);
  return Math.max(s(4.4), s(8.2));
};
const caAt = (k: number, tz: number, o: number, tropoY: number): Pt => {
  const tn: Pt = [TN_X[k] + o, tropoY - 6];
  if (tz < 1.2) return RS_CA[k];
  if (tz < 2.4) return mix(RS_CA[k], [TN_X[k], 141], ease((tz - 1.2 - 0.06 * k) / 1.0));
  if (tz < 10.4) return tn;
  return mix(tn, RS_CA[k], ease((tz - 10.4 - 0.06 * k) / 1.0));
};

const AtpPill: React.FC<{ x: number; y: number; op?: number }> = ({ x, y, op = 1 }) =>
  op <= 0.01 ? null : (
    <g opacity={op}>
      <rect x={x - 8} y={y - 4.5} width={16} height={9} rx={4.5} fill="#FEF3C7" stroke={AMBER} strokeWidth={1} />
      <text x={x} y={y + 2.2} fontSize={5.6} fontWeight={900} fill={AMBER} textAnchor="middle">
        ATP
      </text>
    </g>
  );

const Spark: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) =>
  s <= 0.02 ? null : (
    <path
      d={`M ${x} ${y - 7 * s} L ${x + 2 * s} ${y - 2 * s} L ${x + 7 * s} ${y} L ${x + 2 * s} ${y + 2 * s} L ${x} ${y + 7 * s} L ${x - 2 * s} ${y + 2 * s} L ${x - 7 * s} ${y} L ${x - 2 * s} ${y - 2 * s} Z`}
      fill="#FBBF24"
      opacity={s}
    />
  );

const zoomTag = (tz: number): [string, string] => {
  if (tz < 1.2) return ['repos', SKY];
  if (tz < 3.2) return ['libération du Ca²⁺', GREEN];
  if (tz < 4.4) return ['attachement', GREEN];
  if (tz < 6.0) return ['pivotement', AMBER];
  if (tz < 7.4) return ['détachement', MYO];
  if (tz < 10.4) return ['un nouveau cycle', MYO];
  return ['relâchement', SKY];
};

const Zoom: React.FC<{ tz: number; op: number; rigor?: boolean }> = ({ tz, op, rigor }) => {
  const o = slideAt(tz);
  const s = tropoShift(tz);
  const tropoY = 147 - 13 * s;
  const { att, tilt } = headAt(tz);
  const atp = atpAt(tz);
  const spark = rigor ? 0 : sparkAt(tz);
  const [tagText, tagCol] = rigor ? ['aucun ATP', RED] : zoomTag(tz);
  const beads: React.ReactNode[] = [];
  for (let i = 0; i < 42; i++) {
    const x = 14 + i * 9.5 + o;
    beads.push(<circle key={`b${i}`} cx={x} cy={ACT_Y + (i % 2 ? -3.2 : 3.2)} r={5.6} fill="#FDBA74" stroke={ORANGE} strokeWidth={0.9} />);
  }
  const sites: React.ReactNode[] = [];
  for (let j = -3; j < 18; j++) {
    const x = 60 + 22 * j + o;
    if (x < 16 + o) continue;
    sites.push(<circle key={`s${j}`} cx={x} cy={SITE_Y} r={2.3} fill={s > 0.5 ? GREEN : '#9A3412'} />);
  }
  return (
    <g>
      {/* réticulum sarcoplasmique */}
      <rect x={12} y={47} width={140} height={27} rx={13.5} fill="#DCFCE7" stroke={GREEN} strokeWidth={1.2} />
      <Label x={82} y={84} text="réticulum sarcoplasmique" color={GREEN} fs={6.5} />
      {/* légende */}
      <g>
        <circle cx={272} cy={53} r={3.6} fill="#FDBA74" stroke={ORANGE} strokeWidth={0.8} />
        <text x={280} y={55.3} fontSize={6.3} fontWeight={900} fill={INK}>
          actine
        </text>
        <line x1={267} y1={63} x2={277} y2={63} stroke={TROPO} strokeWidth={3} strokeLinecap="round" />
        <text x={280} y={65.3} fontSize={6.3} fontWeight={900} fill={INK}>
          tropomyosine
        </text>
        <circle cx={272} cy={73} r={3.4} fill={TROPONIN} />
        <text x={280} y={75.3} fontSize={6.3} fontWeight={900} fill={INK}>
          troponine
        </text>
        <circle cx={272} cy={83} r={3.6} fill={MYO_HEAD} />
        <text x={280} y={85.3} fontSize={6.3} fontWeight={900} fill={INK}>
          tête de myosine
        </text>
        <circle cx={272} cy={93} r={2.8} fill={GREEN} />
        <text x={280} y={95.3} fontSize={6.3} fontWeight={900} fill={INK}>
          Ca²⁺
        </text>
        <AtpPill x={272} y={103} />
        <text x={284} y={105.3} fontSize={6.3} fontWeight={900} fill={INK}>
          ATP
        </text>
      </g>

      {/* le filament d'actine, sa strie Z, ses sites, la tropomyosine et la troponine */}
      <polyline points={zigzag(10 + o, 118, 158)} fill="none" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      {beads}
      {sites}
      <line x1={14 + o} y1={tropoY} x2={420 + o} y2={tropoY} stroke={TROPO} strokeWidth={3.4} strokeLinecap="round" opacity={0.95} />
      {TN_X.map((x) => (
        <circle key={`t${x}`} cx={x + o} cy={tropoY} r={4.4} fill={TROPONIN} stroke="#FFFFFF" strokeWidth={0.7} />
      ))}
      <Label x={20 + o} y={172} text="strie Z" color={INK} fs={6} anchor="start" />

      {/* le filament de myosine et ses têtes */}
      <rect x={80} y={MYO_TOP} width={340} height={11} rx={5.5} fill={MYO} />
      <Label x={84} y={214} text="filament de myosine" color={MYO} fs={6.5} anchor="start" />
      <g opacity={op}>
        {RS_CA.map((_, k) => {
          const [x, y] = caAt(k, tz, o, tropoY);
          return <circle key={`c${k}`} cx={x} cy={y} r={2.8} fill={GREEN} stroke="#FFFFFF" strokeWidth={0.7} />;
        })}
        {HEAD_X.map((hx) => {
          const tipX = hx + 22 * tilt;
          const tipY = 158 - 8 * att;
          const newFrom: Pt = [hx + 30, 214];
          const pillAt: Pt = [tipX + 10, tipY + 5];
          const p = atp.arrive < 1 ? mix(newFrom, pillAt, atp.arrive) : pillAt;
          return (
            <g key={`h${hx}`}>
              <line x1={hx} y1={MYO_TOP + 1} x2={tipX} y2={tipY} stroke={MYO} strokeWidth={3.4} strokeLinecap="round" />
              {att > 0.6 && <circle cx={tipX} cy={tipY} r={8.5} fill={GREEN} opacity={0.22} />}
              <ellipse cx={tipX} cy={tipY} rx={5.4} ry={6.4} fill={MYO_HEAD} stroke="#FFFFFF" strokeWidth={0.8} />
              {!rigor && <AtpPill x={p[0]} y={p[1]} op={atp.op} />}
              <Spark x={tipX + 10} y={tipY + 5} s={spark} />
            </g>
          );
        })}
        {att > 0.6 && <Label x={334} y={180} text="pont actomyosine" color={GREEN} fs={6.5} anchor="start" />}
        {!rigor && gliding(tz) && att > 0.6 && (
          <g>
            <Label x={250} y={116} text="l’actine glisse vers le centre" color={ORANGE} fs={6.5} anchor="end" />
            <Arrow x={254} y={113} dx={34} dy={0} color={ORANGE} w={1.6} />
          </g>
        )}
        <Tag x={84} y={100} text={tagText} color={tagCol} fs={9} />
        {!rigor && tz >= 4.4 && tz < 6.0 && <Label x={84} y={116} text="ATP → ADP + Pi + énergie" color={AMBER} fs={6.5} />}
        {!rigor && tz >= 8.2 && tz < 9.2 && <Label x={84} y={116} text="ATP → ADP + Pi + énergie" color={AMBER} fs={6.5} />}
        {rigor && <Label x={84} y={116} text="le pont ne se rompt pas" color={RED} fs={6.5} />}
      </g>

      {/* le sarcomère, au même rythme */}
      <text x={200} y={226} fontSize={6.5} fontWeight={900} fill={MUTED} textAnchor="middle">
        le sarcomère au même moment
      </text>
      <g transform="translate(100 198) scale(0.5)">
        <Sarc c={(rigor ? 22 : o) / 44 * C_MAX} bridge={att} />
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'sarcomere':
      return [T('le '), T('sarcomère', MYO), T(', entre deux stries Z')];
    case 'contraction':
      return [T('l’actine '), T('glisse', ORANGE), T(' vers le centre')];
    case 'filaments':
      return [T('les filaments '), T('ne raccourcissent pas', GREEN)];
    case 'repos':
      return [T('repos : la '), T('tropomyosine', TROPO), T(' masque les sites')];
    case 'calcium':
      return [T('Ca²⁺', GREEN), T(' → troponine : sites '), T('démasqués', GREEN)];
    case 'attache':
      return [T('attachement', GREEN), T(' : le pont actomyosine')];
    case 'pivot':
      return [T('pivotement', AMBER), T(' : ATP → ADP + Pi')];
    case 'detache':
      return [T('détachement', MYO), T(' : un nouvel ATP')];
    case 'cycle':
      return [T('des cycles, puis le '), T('relâchement', SKY)];
    case 'rigor':
      return [T('sans ATP : '), T('rigidité', RED)];
  }
};

const RecapContraction: React.FC = () => (
  <RecapCard
    title="À retenir : la contraction"
    rows={[
      ['Repos', 'la tropomyosine masque les sites de l’actine', SKY],
      ['Ca²⁺', 'sur la troponine : les sites sont démasqués', GREEN],
      ['Attachement', 'la tête de myosine forme le pont actomyosine', GREEN],
      ['Pivotement', 'hydrolyse de l’ATP : l’actine glisse', AMBER],
      ['Détachement', 'un nouvel ATP rompt le pont', MYO],
    ]}
    formula={[T('glissement', ORANGE), T(', pas de raccourcissement')]}
  />
);

/* ------------------------------------------------------------------ Manipulation */

type Seen = 'contraction' | 'relachement' | 'rigidite';
const SEEN_NAMES: Record<Seen, string> = {
  contraction: 'la contraction',
  relachement: 'le relâchement',
  rigidite: 'la rigidité (retire l’ATP pendant une contraction)',
};
interface Lab {
  scene: number;
  ca: boolean;
  atp: boolean;
  c0: number;
  t0: number;
  seen: Seen[];
}
const LAB0: Lab = { scene: -1, ca: false, atp: true, c0: 0, t0: 0, seen: [] };
const labTarget = (L: Lab) => (L.atp ? (L.ca ? C_MAX : 0) : L.c0);
const labC = (L: Lab, e: number) => {
  const tg = labTarget(L);
  const step = Math.max(0, e - L.t0) / 2.6;
  return tg > L.c0 ? Math.min(tg, L.c0 + step) : Math.max(tg, L.c0 - step);
};
const labText = (L: Lab, c: number) => {
  if (!L.atp) return c > 0.05 ? 'Sans ATP : les ponts ne se rompent pas, le muscle reste contracté (rigidité).' : 'Sans ATP : les têtes de myosine ne s’attachent pas, pas de contraction.';
  if (L.ca) return c >= C_MAX - 0.01 ? 'Contraction : le sarcomère, la bande claire et la zone H ont raccourci.' : 'Ca²⁺ et ATP : les têtes de myosine tirent l’actine, le sarcomère raccourcit…';
  return c > 0.01 ? 'Sans Ca²⁺ : la tropomyosine masque les sites, le muscle se relâche…' : 'Repos : la tropomyosine masque les sites de l’actine.';
};

/* ------------------------------------------------------------------ Scène */

export const ContractionStage: React.FC<StageProps<ContractionState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<Lab>(LAB0);
  const L = lab.scene === sceneIndex ? lab : LAB0;
  const isLab = state.mode === 'lab';
  const c = isLab ? labC(L, e) : 0;
  const now: Seen | null = !isLab
    ? null
    : L.atp && L.ca && c >= C_MAX - 0.01
      ? 'contraction'
      : L.atp && !L.ca && c <= 0.01 && L.seen.includes('contraction')
        ? 'relachement'
        : !L.atp && c >= 0.8
          ? 'rigidite'
          : null;
  // ce qui a été observé : les cas déjà vus (gardés à chaque clic) et celui de maintenant
  const seen = now && !L.seen.includes(now) ? [...L.seen, now] : L.seen;
  const ok = isLab && seen.length >= 3;
  useEffect(() => {
    if (ok && markDone()) onInteractiveDone();
  }, [ok, markDone, onInteractiveDone]);

  const toggle = (key: string) => {
    const base = { ...L, scene: sceneIndex, c0: labC(L, e), t0: e, seen };
    setLab(key === 'ca' ? { ...base, ca: !L.ca } : { ...base, atp: !L.atp });
  };
  const missing = (['contraction', 'relachement', 'rigidite'] as Seen[]).filter((k) => !seen.includes(k)).map((k) => SEEN_NAMES[k]);
  const controls = interactive && isLab && (
    <LabPanel
      fill={fill}
      title="Ajoute ou retire le Ca²⁺ et l’ATP"
      buttons={[
        { key: 'ca', label: L.ca ? 'Retirer le Ca²⁺' : 'Ajouter du Ca²⁺', active: L.ca },
        { key: 'atp', label: L.atp ? 'Retirer l’ATP' : 'Ajouter de l’ATP', active: L.atp },
      ]}
      onButton={toggle}
      result={labText(L, c)}
      hint={ok ? 'Bravo ! Il faut du Ca²⁺ pour démasquer les sites, et de l’ATP pour pivoter puis se détacher.' : `Observe aussi : ${missing.join(', ')}.`}
    />
  );

  let body: React.ReactNode;
  if (isLab) {
    const moving = L.atp && L.ca && c < C_MAX - 0.01;
    const bridge = moving || (!L.atp && c > 0.05) ? 1 : 0;
    body = (
      <g>
        <Sarc c={still ? 0 : c} bands bridge={bridge} />
        <Label x={130} y={286} text={L.ca ? 'Ca²⁺ : présent' : 'Ca²⁺ : absent'} color={L.ca ? GREEN : MUTED} fs={8} />
        <Label x={270} y={286} text={L.atp ? 'ATP : présent' : 'ATP : absent'} color={L.atp ? AMBER : MUTED} fs={8} />
      </g>
    );
  } else if (state.mode === 'sarc') {
    let cc = 0;
    let bridge = 0;
    if (state.sarc === 'contracted') {
      cc = C_MAX;
    } else if (state.sarc === 'play') {
      const p = playC(still ? 4.5 : e);
      cc = p.c;
      bridge = p.moving ? 1 : 0;
    }
    body = <Sarc c={cc} bands={state.bands} compare={state.compare} bridge={bridge} />;
  } else {
    const zp: ZPhase = state.zphase ?? 'repos';
    let tz: number;
    let op = 1;
    if (still || zp === 'repos' || zp === 'rigor') tz = ZSTILL[zp];
    else {
      const [a, b] = ZWIN[zp];
      const dur = zp === 'cycle' ? b - a : Math.max(3.2, (b - a) * 1.5);
      const cyc = dur + 1.4;
      const k = e % cyc;
      tz = a + (b - a) * Math.min(1, k / dur);
      op = 0.25 + 0.75 * Math.min(1, (cyc - k) / FADE, e >= cyc ? k / FADE : 1);
    }
    body = <Zoom tz={tz} op={op} rigor={zp === 'rigor'} />;
  }

  return (
    <StageShell
      label="La contraction musculaire : le sarcomère, ses bandes, et les molécules d’actine et de myosine"
      fill={fill}
      still={still}
      bg="#E2E8F0"
      controls={controls}
      controlsHost={controlsHost}
      overlay={state.overlay === 'recap' ? <RecapContraction /> : undefined}
    >
      {body}
      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};
