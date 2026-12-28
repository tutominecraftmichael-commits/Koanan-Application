/**
 * Trajectoire d'un projectile : parabole, flèche et portée (Tle C/D, leçon 4 « Mouvements dans les champs g et E
 * uniformes », mini-leçon 3). Fait avec le kit partagé (parts/kit.tsx). Décors :
 *  - « field » : une sortie de but vue de côté ; le gardien frappe le ballon posé au sol (v₀ = 20 m/s, α = 45°,
 *    g = 9,8 N/kg, frottements négligés). Vol au ralenti, une image tous les 0,25 s, ombre au sol, repère (O, x, z),
 *    v₀ et ses deux parties, parabole, vitesses le long du vol (vz = 0 au sommet S), flèche, portée, vitesse à
 *    l'arrivée ;
 *  - « angles » : trois ballons frappés ensemble à 20 m/s sous 30°, 45° et 60° : 45° va le plus loin, 30° et 60°
 *    tombent au même endroit ;
 *  - « lab » : l'élève règle α et v₀, frappe, et compare ses tirs (record).
 * Échelle : 7,2 px par mètre (le gardien et le ballon sont dessinés plus gros que nature, pour qu'on les voie).
 */
import React, { useState } from 'react';
import type { StageProps } from '../types';
import { Arrow, Label, LabPanel, RecapCard, StageShell, Tag, TopCard, VecName } from '../parts/kit';
import { COL, T, fmt, useSceneClock, type Part } from '../parts/kitBase';

type CardKey =
  | 'eqx'
  | 'eqz'
  | 't'
  | 'zx'
  | 'parab'
  | 'parab2'
  | 'vz'
  | 'vzt'
  | 'ts'
  | 'zs'
  | 'xp'
  | 'z0'
  | 'sin2'
  | 'sin1'
  | 'same'
  | 'ex-zs'
  | 'ex-xp'
  | 'vp';

export interface ProjectileState {
  mode: 'field' | 'angles' | 'lab';
  /** field : le ballon. fly = frappe puis vol complet (ralenti) ; rise = montée lente jusqu'au sommet S. */
  ball?: 'O' | 'S' | 'P' | 'fly' | 'rise';
  /** Une image du ballon tous les 0,25 s. */
  trail?: boolean;
  /** Le même pas en x entre deux images. */
  steps?: boolean;
  /** Le repère (O, x, z). */
  frame?: boolean;
  /** Le vecteur v₀ et l'angle α ; comps : ses deux parties v₀·cos α et v₀·sin α. */
  v0?: boolean;
  comps?: boolean;
  /** La parabole entière, en pointillés. */
  parab?: boolean;
  /** Les vitesses le long de la montée (vz diminue, nulle en S). */
  vel?: boolean;
  /** La flèche Zₛ, la portée xₚ, la vitesse à l'arrivée. */
  fleche?: boolean;
  portee?: boolean;
  impact?: boolean;
  /** Les valeurs de l'exemple (10,2 m, 40,8 m). */
  values?: boolean;
  card?: CardKey;
  card2?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, purple: PURPLE, red: RED, ink: INK } = COL;

/* ------------------------------------------------------------------ Physique et géométrie */

const G_ACC = 9.8;
/** Centre du ballon posé au sol = origine O du repère. */
const OX = 52;
const OY = 196;
/** Haut de l'herbe. */
const GROUND = 202;
/** Pixels par mètre, par m/s (flèches de vitesse). */
const K = 7.2;
const KV = 3.0;
const BR = 5.5;
/** Ralenti du vol dans les scènes racontées. */
const SLOW = 1.4;
/** Moment de la frappe après le début du geste (s). */
const HIT = 0.45;

const rad = (d: number) => (d * Math.PI) / 180;

const flight = (v0: number, aDeg: number) => {
  const a = rad(aDeg);
  const vx = v0 * Math.cos(a);
  const vz0 = v0 * Math.sin(a);
  const T = (2 * vz0) / G_ACC;
  const tS = vz0 / G_ACC;
  const zS = (vz0 * vz0) / (2 * G_ACC);
  const xP = (v0 * v0 * Math.sin(2 * a)) / G_ACC;
  const at = (t: number) => {
    const tt = Math.min(Math.max(t, 0), T);
    return { x: OX + vx * tt * K, y: OY - (vz0 * tt - 0.5 * G_ACC * tt * tt) * K, vz: vz0 - G_ACC * tt };
  };
  return { v0, aDeg, a, vx, vz0, T, tS, zS, xP, at };
};
type Flight = ReturnType<typeof flight>;

const pathOf = (f: Flight, upTo = f.T, n = 60) =>
  Array.from({ length: n + 1 }, (_, k) => f.at((Math.min(upTo, f.T) * k) / n))
    .map((p, k) => `${k ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');

/** La sortie de but racontée : 20 m/s sous 45°. */
const KICK = flight(20, 45);
const S_PT = KICK.at(KICK.tS);
const P_PT = KICK.at(KICK.T);
const TAU = 0.25;
const GHOSTS = Array.from({ length: Math.floor(KICK.T / TAU) + 1 }, (_, k) => k * TAU);

/** Angle de la jambe de frappe (degrés, + = vers l'avant) dt secondes après le début du geste. */
const kickPhi = (dt: number) => {
  if (dt <= 0) return 0;
  if (dt < 0.3) return -45 * (dt / 0.3);
  if (dt < HIT) return -45 + 70 * ((dt - 0.3) / (HIT - 0.3));
  if (dt < 0.6) return 25 + 40 * ((dt - HIT) / (0.6 - HIT));
  if (dt < 1.2) return 65 * (1 - (dt - 0.6) / 0.6);
  return 0;
};

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'eqx':
      return [T('x = '), T('v₀·cos α', BLUE), T('·t')];
    case 'eqz':
      return [T('z = −½·g·t² + '), T('v₀·sin α', ORANGE), T('·t')];
    case 't':
      return [T('t = ', PURPLE), { frac: ['x', 'v₀·cos α'], cd: BLUE }];
    case 'zx':
      return [T('z = −'), { frac: ['g', '2v₀²·cos²α'] }, T('·x² + x·tan α')];
    case 'parab':
      return [T('z = a·x² + b·x,  '), T('a < 0', RED)];
    case 'parab2':
      return [T('une parabole '), T('tournée vers le bas', PURPLE)];
    case 'vz':
      return [T('au sommet S :  '), T('vz = 0', GREEN), T(', vitesse horizontale')];
    case 'vzt':
      return [T('vz = '), T('v₀·sin α', ORANGE), T(' − g·t')];
    case 'ts':
      return [T('vz = 0  →  '), T('tₛ = ', GREEN), { frac: ['v₀·sin α', 'g'], c: GREEN }];
    case 'zs':
      return [T('la flèche :  '), T('Zₛ = ', ORANGE), { frac: ['v₀²·sin²α', '2g'], c: ORANGE }];
    case 'xp':
      return [T('la portée :  '), T('xₚ = ', GREEN), { frac: ['v₀²·sin(2α)', 'g'], c: GREEN }];
    case 'z0':
      return [T('z = 0  →  x = 0  ou  x = '), { frac: ['2v₀²·sin α·cos α', 'g'] }];
    case 'sin2':
      return [T('2·sin α·cos α = '), T('sin(2α)', GREEN)];
    case 'sin1':
      return [T('sin(2α) = 1  quand  2α = 90°  →  '), T('α = 45°', GREEN)];
    case 'same':
      return [T('sin 60° = sin 120°  →  '), T('même portée', BLUE)];
    case 'ex-zs':
      return [T('Zₛ = '), { frac: ['20² × sin²45°', '2 × 9,8'] }, T(' ≈ '), T('10,2 m', ORANGE)];
    case 'ex-xp':
      return [T('xₚ = '), { frac: ['20² × sin 90°', '9,8'] }, T(' ≈ '), T('40,8 m', GREEN)];
    case 'vp':
      return [T('même altitude que O :  '), T('vₚ = v₀', RED)];
  }
};
const hasFrac = (card: CardKey) => cardParts(card).some((p) => 'frac' in p);

/* ------------------------------------------------------------------ Dessins */

const Field: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="pj-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#38BDF8" />
        <stop offset="1" stopColor="#E0F2FE" />
      </linearGradient>
      <pattern id="pj-mow" width="48" height="10" patternUnits="userSpaceOnUse">
        <rect width="24" height="10" fill="#15803D" opacity="0.22" />
      </pattern>
    </defs>
    <rect x={-3000} y={-3000} width={6400} height={3000 + GROUND} fill="url(#pj-sky)" />
    {/* arbres au loin */}
    <path
      d={`M-3000 ${GROUND} L-3000 ${GROUND - 16} ${Array.from({ length: 40 }, (_, k) => {
        const x = -420 + k * 36;
        return `Q${x + 18} ${GROUND - 34 + (k % 3) * 5} ${x + 36} ${GROUND - 16}`;
      }).join(' ')} L3400 ${GROUND - 16} L3400 ${GROUND} Z`}
      fill="#86EFAC"
      opacity={0.75}
    />
    <rect x={-3000} y={GROUND} width={6400} height={3000} fill="#22C55E" />
    <rect x={-3000} y={GROUND} width={6400} height={3000} fill="url(#pj-mow)" />
    <rect x={-3000} y={GROUND} width={6400} height={1.6} fill="#15803D" />
    {/* le but, derrière le gardien */}
    <g>
      <path d={`M-38 ${GROUND - 44} L6 ${GROUND - 44} L6 ${GROUND} M-38 ${GROUND - 44} L-38 ${GROUND}`} stroke="#E2E8F0" strokeWidth={1} fill="none" />
      {Array.from({ length: 7 }, (_, k) => (
        <line key={k} x1={-38 + k * 6.3} y1={GROUND - 44} x2={-38 + k * 6.3} y2={GROUND} stroke="#E2E8F0" strokeWidth={0.6} opacity={0.8} />
      ))}
      {Array.from({ length: 6 }, (_, k) => (
        <line key={k} x1={-38} y1={GROUND - 38 + k * 7} x2={6} y2={GROUND - 38 + k * 7} stroke="#E2E8F0" strokeWidth={0.6} opacity={0.8} />
      ))}
      <rect x={4} y={GROUND - 46} width={3.4} height={46} fill="#FFFFFF" stroke="#94A3B8" strokeWidth={0.6} />
    </g>
  </g>
);

/** Le gardien vu de côté, tourné vers la droite ; phi = angle de la jambe de frappe (+ = vers l'avant). */
const Keeper: React.FC<{ hx: number; phi: number }> = ({ hx, phi }) => {
  const hipY = GROUND - 21;
  const shoulderY = hipY - 15;
  const leg = (ang: number, skin: string) => (
    <g transform={`rotate(${-ang} ${hx} ${hipY})`}>
      <rect x={hx - 2.6} y={hipY} width={5.2} height={12} rx={2.6} fill={skin} />
      <rect x={hx - 2.3} y={hipY + 10} width={4.6} height={9.5} rx={2.2} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={0.4} />
      <rect x={hx - 2.8} y={hipY + 18.4} width={8.4} height={3.8} rx={1.9} fill="#111827" />
    </g>
  );
  const arm = (ang: number) => (
    <g transform={`rotate(${-ang} ${hx} ${shoulderY})`}>
      <rect x={hx - 2} y={shoulderY} width={4} height={11} rx={2} fill="#F59E0B" />
      <circle cx={hx} cy={shoulderY + 12} r={2.7} fill="#22C55E" stroke="#15803D" strokeWidth={0.6} />
    </g>
  );
  return (
    <g>
      <ellipse cx={hx + 2} cy={GROUND + 1.5} rx={12} ry={2.2} fill="#000000" opacity={0.18} />
      {arm(-25 - phi * 0.35)}
      {leg(-6, '#5C3A1E')}
      <g transform={`rotate(${-phi * 0.12} ${hx} ${hipY})`}>
        <rect x={hx - 5.8} y={hipY - 17} width={11.6} height={18} rx={4.5} fill="#F59E0B" />
        <text x={hx} y={hipY - 5.5} fontSize={9.3} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
          1
        </text>
        <rect x={hx - 6.4} y={hipY - 2} width={12.8} height={7.5} rx={3} fill="#1E3A8A" />
        <circle cx={hx + 0.8} cy={hipY - 23.5} r={5.6} fill="#6B4226" />
        <path d={`M${hx - 5} ${hipY - 25} Q${hx + 1} ${hipY - 32} ${hx + 6.4} ${hipY - 25} Q${hx + 1} ${hipY - 28} ${hx - 5} ${hipY - 25} Z`} fill="#111827" />
        <circle cx={hx + 3.8} cy={hipY - 24} r={0.9} fill="#111827" />
      </g>
      {leg(phi, '#6B4226')}
      {arm(35 - phi * 0.5)}
    </g>
  );
};

/** Ballon de foot (blanc, pentagone noir) ; spin en degrés. */
const Ball: React.FC<{ x: number; y: number; spin?: number }> = ({ x, y, spin = 0 }) => {
  const pent = Array.from({ length: 5 }, (_, k) => {
    const a = rad(-90 + 72 * k);
    return [x + 2.2 * Math.cos(a), y + 2.2 * Math.sin(a)] as const;
  });
  return (
    <g transform={`rotate(${spin} ${x} ${y})`}>
      <circle cx={x} cy={y} r={BR} fill="#FFFFFF" stroke="#0F172A" strokeWidth={1} />
      <path d={`M${pent.map((p) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(' L')} Z`} fill="#0F172A" />
      {pent.map((p, k) => {
        const a = rad(-90 + 72 * k);
        return <line key={k} x1={p[0]} y1={p[1]} x2={x + BR * Math.cos(a)} y2={y + BR * Math.sin(a)} stroke="#0F172A" strokeWidth={0.8} />;
      })}
    </g>
  );
};

const GhostBall: React.FC<{ x: number; y: number }> = ({ x, y }) => <circle cx={x} cy={y} r={BR} fill="#FFFFFF" stroke="#334155" strokeWidth={0.8} opacity={0.5} />;

/** Ombre du ballon sur l'herbe (plus petite quand il est haut). */
const Shadow: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const h = Math.max(0, OY - y);
  return <ellipse cx={x} cy={GROUND + 1.6} rx={Math.max(2.2, BR - h / 40)} ry={1.5} fill="#000000" opacity={Math.max(0.08, 0.26 - h / 600)} />;
};

/** Double flèche de mesure. */
const Measure: React.FC<{ x1: number; y1: number; x2: number; y2: number; color: string }> = ({ x1, y1, x2, y2, color }) => {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  return (
    <g>
      <Arrow x={mx} y={my} dx={x1 - mx} dy={y1 - my} color={color} w={1.6} />
      <Arrow x={mx} y={my} dx={x2 - mx} dy={y2 - my} color={color} w={1.6} />
    </g>
  );
};

/** Flèche de vitesse posée sur le ballon (vx constant, vz qui change). */
const VelArrow: React.FC<{ f: Flight; t: number; part?: boolean }> = ({ f, t, part }) => {
  const p = f.at(t);
  const vz = f.vz0 - G_ACC * Math.min(Math.max(t, 0), f.T);
  return (
    <g>
      {part && Math.abs(vz) > 0.5 && <Arrow x={p.x} y={p.y} dx={0} dy={-vz * KV} color={ORANGE} w={1.8} dash />}
      <Arrow x={p.x} y={p.y} dx={f.vx * KV * 1.04} dy={-vz * KV * 1.04} color={INK} w={5} />
      <Arrow x={p.x} y={p.y} dx={f.vx * KV} dy={-vz * KV} color={GREEN} w={2.6} />
    </g>
  );
};

const RecapProjectile: React.FC = () => (
  <RecapCard
    title="À retenir : le projectile"
    rows={[
      ['Trajectoire', 'une parabole tournée vers le bas', PURPLE],
      ['Méthode', 'on élimine t entre x(t) et z(t)', BLUE],
      ['Flèche', 'Zₛ = v₀²·sin²α / (2g), au sommet vz = 0', ORANGE],
      ['Portée', 'xₚ = v₀²·sin(2α) / g, la plus grande à 45°', GREEN],
      ['Arrivée', 'à la même hauteur : vₚ = v₀', RED],
    ]}
    formula={[T('z = −'), { frac: ['g', '2v₀²·cos²α'] }, T('·x² + x·tan α')]}
  />
);

/* ------------------------------------------------------------------ Scène */

const SHOT_COLORS = [BLUE, ORANGE, PURPLE, GREEN, '#0284C7'];
const ANGLES: { a: number; color: string }[] = [
  { a: 30, color: BLUE },
  { a: 45, color: GREEN },
  { a: 60, color: ORANGE },
];
const ANGLE_FLIGHTS = ANGLES.map((x) => ({ ...x, f: flight(20, x.a) }));

interface Shot {
  alpha: number;
  v0: number;
  at: number;
}

export const ProjectileStage: React.FC<StageProps<ProjectileState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<{ scene: number; alpha: number; v0: number; shots: Shot[] }>({ scene: -1, alpha: 30, v0: 18, shots: [] });
  const labOn = lab.scene === sceneIndex;
  const la = labOn ? lab.alpha : 30;
  const lv = labOn ? lab.v0 : 18;
  const shots = labOn ? lab.shots : [];
  const distinct = new Set(shots.map((s) => `${s.alpha}|${s.v0}`)).size;

  const mode = state.mode;

  /* -------- field : où est le ballon -------- */
  const KICK_START = 0.3;
  const ballMode = state.ball ?? 'O';
  let tau = 0;
  let phi = 0;
  if (ballMode === 'fly') {
    tau = still ? KICK.T : Math.max(0, (e - KICK_START - HIT) / SLOW);
    phi = still ? 0 : kickPhi(e - KICK_START);
  } else if (ballMode === 'rise') {
    tau = still ? KICK.tS : Math.min(KICK.tS, Math.max(0, (e - 0.6) / 2.4));
  } else if (ballMode === 'S') tau = KICK.tS;
  else if (ballMode === 'P') tau = KICK.T;
  const ballPt = KICK.at(tau);
  const landed = tau >= KICK.T;

  /* -------- lab -------- */
  const launch = () => {
    const next = [...shots, { alpha: la, v0: lv, at: e }].slice(-5);
    setLab({ scene: sceneIndex, alpha: la, v0: lv, shots: next });
    if (new Set(next.map((s) => `${s.alpha}|${s.v0}`)).size >= 3 && markDone()) onInteractiveDone();
  };
  const setValue = (alpha: number, v0: number) => setLab({ scene: sceneIndex, alpha, v0, shots });
  const last = shots[shots.length - 1];
  const lastF = last ? flight(last.v0, last.alpha) : null;
  const best = shots.reduce<{ s: Shot; xp: number } | null>((b, s) => {
    const xp = flight(s.v0, s.alpha).xP;
    return !b || xp > b.xp + 0.01 ? { s, xp } : b;
  }, null);

  const controls = interactive && mode === 'lab' && (
    <LabPanel
      fill={fill}
      title="Règle ta frappe, puis frappe !"
      sliders={[
        { key: 'a', name: 'α', value: la, min: 15, max: 75, step: 5, unit: '°', tone: 'orange', aria: 'Angle de tir' },
        { key: 'v', name: 'v₀', value: lv, min: 10, max: 20, step: 1, unit: 'm/s', tone: 'blue', aria: 'Vitesse de départ' },
      ]}
      onSlide={(key, v) => (key === 'a' ? setValue(v, lv) : setValue(la, v))}
      buttons={[{ key: 'go', label: 'Frapper !', active: true }]}
      onButton={launch}
      result={lastF ? `Dernier tir (${last.alpha}°, ${last.v0} m/s) : flèche ≈ ${fmt(lastF.zS)} m · portée ≈ ${fmt(lastF.xP)} m` : 'Choisis l’angle et la vitesse, puis frappe.'}
      hint={
        distinct >= 3
          ? 'Bravo ! À vitesse égale, c’est à 45° que le ballon va le plus loin. Et 30° et 60° tombent au même endroit.'
          : `Fais 3 frappes différentes (${distinct}/3) : essaie plusieurs angles à la même vitesse.`
      }
    />
  );

  const card1H = state.card ? (hasFrac(state.card) ? 50 : 38) : 0;

  return (
    <StageShell label="Trajectoire d’un ballon frappé" fill={fill} still={still} bg="#E0F2FE" controls={controls} controlsHost={controlsHost} overlay={state.overlay === 'recap' ? <RecapProjectile /> : undefined}>
      <Field />

      {mode === 'field' && (
        <g>
          {state.frame && (
            <g className="sp2-fade">
              <Arrow x={OX - 8} y={OY} dx={392 - OX} dy={0} color={INK} w={1.4} />
              <Arrow x={OX} y={OY + 8} dx={0} dy={-(OY + 8 - 50)} color={INK} w={1.4} />
              <text x={392} y={OY - 6} fontSize={11} fontWeight={900} fill={INK} textAnchor="end">
                x
              </text>
              <text x={OX + 8} y={56} fontSize={11} fontWeight={900} fill={INK}>
                z
              </text>
              <Label x={OX - 10} y={OY + 14} text="O" color={INK} fs={9.5} />
            </g>
          )}
          {state.parab && <path d={pathOf(KICK)} fill="none" stroke={PURPLE} strokeWidth={2.2} strokeDasharray="6 4" className="sp2-fade" />}
          {state.parab && <Label x={S_PT.x + 70} y={S_PT.y + 2} text="parabole" color={PURPLE} fs={10} />}
          {/* images tous les 0,25 s */}
          {state.trail &&
            GHOSTS.filter((t) => t <= tau + 1e-6 && (t > 0 || ballMode !== 'O')).map((t) => {
              const p = KICK.at(t);
              return <GhostBall key={t} x={p.x} y={p.y} />;
            })}
          {state.steps && (
            <g className="sp2-fade">
              {GHOSTS.map((t) => {
                const p = KICK.at(t);
                return <line key={t} x1={p.x} y1={p.y + BR} x2={p.x} y2={OY} stroke={BLUE} strokeWidth={1} strokeDasharray="2 3" opacity={0.85} />;
              })}
              {GHOSTS.map((t) => (
                <circle key={t} cx={KICK.at(t).x} cy={OY} r={1.8} fill={BLUE} />
              ))}
              <Measure x1={KICK.at(TAU * 2).x} y1={OY + 10} x2={KICK.at(TAU * 3).x} y2={OY + 10} color={BLUE} />
              <Label x={KICK.at(TAU * 2.5).x} y={OY - 6} text="même pas" color={BLUE} fs={9.2} />
            </g>
          )}
          {/* vitesses pendant la montée */}
          {state.vel &&
            [0, 0.5, 1.0].filter((t) => t <= tau + 1e-6).map((t) => <VelArrow key={t} f={KICK} t={t} part />)}
          {state.vel && tau >= KICK.tS - 1e-6 && (
            <g className="sp2-pop">
              <VelArrow f={KICK} t={KICK.tS} />
              <Label x={S_PT.x} y={S_PT.y - 12} text="S : vz = 0" color={GREEN} fs={10} />
            </g>
          )}
          {/* la flèche */}
          {state.fleche && (
            <g className="sp2-fade">
              <line x1={S_PT.x} y1={S_PT.y} x2={S_PT.x + 22} y2={S_PT.y} stroke={ORANGE} strokeWidth={1} strokeDasharray="3 3" />
              <Measure x1={S_PT.x + 18} y1={OY} x2={S_PT.x + 18} y2={S_PT.y} color={ORANGE} />
              <Label x={S_PT.x + 26} y={(OY + S_PT.y) / 2 + 4} text={state.values ? 'Zₛ ≈ 10,2 m' : 'Zₛ : la flèche'} color={ORANGE} fs={10} anchor="start" />
              <Label x={S_PT.x - 2} y={S_PT.y - 12} text="S" color={INK} fs={9.5} />
            </g>
          )}
          {/* la portée */}
          {state.portee && (
            <g className="sp2-fade">
              <Measure x1={OX} y1={OY + 12} x2={P_PT.x} y2={OY + 12} color="#FFFFFF" />
              <Label x={(OX + P_PT.x) / 2} y={OY - 8} text={state.values ? 'xₚ ≈ 40,8 m' : 'xₚ : la portée'} color={GREEN} fs={10} />
              <Label x={P_PT.x + 2} y={OY - 14} text="P" color={INK} fs={9.5} />
            </g>
          )}
          {/* la vitesse au départ et à l'arrivée */}
          {state.impact && (
            <g className="sp2-fade">
              <line x1={S_PT.x} y1={S_PT.y + 8} x2={S_PT.x} y2={OY} stroke="#64748B" strokeWidth={1} strokeDasharray="4 4" />
              <Label x={S_PT.x} y={OY - 30} text="symétrie" color="#475569" fs={9.2} />
              <VelArrow f={KICK} t={0} />
              <VelArrow f={KICK} t={KICK.T} />
              <VecName x={OX + 24} y={OY - 40} name="v" idx="0" color={GREEN} fs={12} />
              <rect x={P_PT.x - 34} y={OY + 6} width={26} height={24} rx={6} fill="#FFFFFF" opacity={0.92} />
              <VecName x={P_PT.x - 22} y={OY + 25} name="v" idx="p" color={GREEN} fs={12} />
              <Tag x={P_PT.x - 30} y={OY - 50} text="même valeur v₀" color={RED} fs={9.5} />
            </g>
          )}
          {/* v₀, l'angle et ses deux parties */}
          {state.v0 && (
            <g className="sp2-fade">
              {state.comps && (
                <g>
                  <line x1={OX + KICK.vx * KV} y1={OY} x2={OX + KICK.vx * KV} y2={OY - KICK.vz0 * KV} stroke="#64748B" strokeWidth={1} strokeDasharray="3 3" />
                  <line x1={OX} y1={OY - KICK.vz0 * KV} x2={OX + KICK.vx * KV} y2={OY - KICK.vz0 * KV} stroke="#64748B" strokeWidth={1} strokeDasharray="3 3" />
                  <Arrow x={OX} y={OY} dx={KICK.vx * KV} dy={0} color={BLUE} w={2.6} />
                  <Arrow x={OX} y={OY} dx={0} dy={-KICK.vz0 * KV} color={ORANGE} w={2.6} />
                  <Label x={OX + KICK.vx * KV + 4} y={OY + 16} text="v₀·cos α" color={BLUE} fs={9.2} anchor="start" />
                  <Label x={OX - 6} y={OY - KICK.vz0 * KV - 10} text="v₀·sin α" color={ORANGE} fs={9.2} anchor="end" />
                </g>
              )}
              <path d={`M${OX + 20} ${OY} A20 20 0 0 0 ${OX + 20 * Math.cos(KICK.a)} ${OY - 20 * Math.sin(KICK.a)}`} fill="none" stroke={INK} strokeWidth={1.3} />
              <text x={OX + 24} y={OY - 6} fontSize={10} fontWeight={900} fill={INK}>
                α
              </text>
              <Arrow x={OX} y={OY} dx={KICK.vx * KV * 1.04} dy={-KICK.vz0 * KV * 1.04} color={INK} w={5} />
              <Arrow x={OX} y={OY} dx={KICK.vx * KV} dy={-KICK.vz0 * KV} color={GREEN} w={2.8} />
              <VecName x={OX + KICK.vx * KV + 10} y={OY - KICK.vz0 * KV - 2} name="v" idx="0" color={GREEN} fs={12} />
              {state.values && <Label x={OX + 70} y={72} text="v₀ = 20 m/s · α = 45°" color={INK} fs={9.5} />}
            </g>
          )}
          <Shadow x={ballPt.x} y={ballPt.y} />
          <Keeper hx={OX - 19} phi={phi} />
          <Ball x={ballPt.x} y={ballPt.y} spin={ballMode === 'fly' || ballMode === 'rise' ? tau * 420 : 0} />
          {ballMode === 'rise' && !landed && tau > 0 && tau < KICK.tS - 1e-6 && <VelArrow f={KICK} t={tau} part />}
        </g>
      )}

      {mode === 'angles' &&
        (() => {
          const ta = still ? 30 : Math.max(0, (e - 0.8) / 1.3);
          const allDown = ANGLE_FLIGHTS.every((x) => ta >= x.f.T);
          return (
            <g>
              <Label x={OX - 10} y={OY + 14} text="O" color={INK} fs={9.5} />
              {ANGLE_FLIGHTS.map(({ a, color, f }) => (
                <g key={a}>
                  <line x1={OX} y1={OY} x2={OX + 40 * Math.cos(f.a)} y2={OY - 40 * Math.sin(f.a)} stroke={color} strokeWidth={1.2} strokeDasharray="3 3" />
                  <path d={pathOf(f, ta)} fill="none" stroke={color} strokeWidth={2.4} />
                  <Shadow x={f.at(ta).x} y={f.at(ta).y} />
                  <Ball x={f.at(ta).x} y={f.at(ta).y} spin={ta * 420} />
                </g>
              ))}
              {allDown && (
                <g>
                  <Tag x={ANGLE_FLIGHTS[1].f.at(99).x - 20} y={OY - 22} text="45° : 40,8 m" color={GREEN} fs={9.5} />
                  <Tag x={ANGLE_FLIGHTS[0].f.at(99).x - 26} y={OY - 42} text="30° et 60° : 35,4 m" color={BLUE} fs={9.5} />
                  <Tag x={ANGLE_FLIGHTS[1].f.at(ANGLE_FLIGHTS[1].f.tS).x} y={ANGLE_FLIGHTS[1].f.at(ANGLE_FLIGHTS[1].f.tS).y - 14} text="le plus loin" color={GREEN} fs={9.2} />
                </g>
              )}
              {ANGLE_FLIGHTS.map(({ a, color }, k) => (
                <Tag key={a} x={300 + k * 36} y={106} text={`${a}°`} color={color} fs={10} />
              ))}
              <Label x={336} y={128} text="v₀ = 20 m/s pour les trois" color={INK} fs={9.5} />
            </g>
          );
        })()}

      {mode === 'lab' &&
        (() => {
          const lastShot = shots[shots.length - 1];
          const dt = lastShot ? e - lastShot.at : 99;
          const kphi = lastShot && !still ? kickPhi(dt) : 0;
          const curT = lastShot ? Math.max(0, dt - HIT) : 0;
          const curF = lastShot ? flight(lastShot.v0, lastShot.alpha) : null;
          const ball = curF && dt >= HIT ? curF.at(curT) : { x: OX, y: OY };
          const aim = flight(lv, la);
          return (
            <g>
              <Label x={OX - 10} y={OY + 14} text="O" color={INK} fs={9.5} />
              {shots.map((s, k) => {
                const f = flight(s.v0, s.alpha);
                const isLast = k === shots.length - 1;
                const upTo = isLast ? curT : f.T;
                const color = SHOT_COLORS[k % SHOT_COLORS.length];
                if (isLast && dt < HIT) return null;
                return (
                  <g key={`${k}-${s.at}`} opacity={isLast ? 1 : 0.55}>
                    <path d={pathOf(f, upTo)} fill="none" stroke={color} strokeWidth={isLast ? 2.4 : 1.8} />
                    {upTo >= f.T && (
                      <g>
                        <circle cx={f.at(f.T).x} cy={OY} r={2.6} fill={color} />
                        <Label x={f.at(f.T).x} y={OY - 10 - (k % 2) * 14} text={`${s.alpha}° · ${fmt(f.xP)} m`} color={color} fs={8.5} />
                      </g>
                    )}
                  </g>
                );
              })}
              {best && shots.length > 1 && (!lastShot || dt >= HIT + flight(lastShot.v0, lastShot.alpha).T) && (
                <Tag x={flight(best.s.v0, best.s.alpha).at(99).x} y={OY + 16} text="record" color={RED} fs={9} />
              )}
              {/* la visée */}
              {interactive && (dt >= HIT + (curF?.T ?? 0) || !lastShot) && (
                <g>
                  <Arrow x={OX} y={OY} dx={aim.vx * KV} dy={-aim.vz0 * KV} color={GREEN} w={2.4} dash />
                  <Label x={OX + aim.vx * KV + 8} y={OY - aim.vz0 * KV - 6} text={`${la}° · ${lv} m/s`} color={GREEN} fs={9.2} anchor="start" />
                </g>
              )}
              <Shadow x={ball.x} y={ball.y} />
              <Keeper hx={OX - 19} phi={kphi} />
              <Ball x={ball.x} y={ball.y} spin={curT * 420} />
            </g>
          );
        })()}

      {state.card && <TopCard parts={cardParts(state.card)} />}
      {state.card2 && <TopCard parts={cardParts(state.card2)} y={4 + card1H + 4} />}
    </StageShell>
  );
};
