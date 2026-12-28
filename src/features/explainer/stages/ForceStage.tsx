/**
 * Effets d'une force, caractéristiques, tension d'un ressort (2nde C, leçon 2 « Actions mécaniques ou forces »,
 * mini-leçon 1). Premier décor fait avec le kit partagé (parts/kit.tsx). Décors :
 *  - « kick » : Koffi frappe le ballon posé, il part (mettre en mouvement) ;
 *  - « deviate » : le ballon qui roule est dévié par un pied (trajectoire modifiée) ;
 *  - « squash » : l'éponge écrasée (déformer) et le panier retenu par la corde (maintenir en équilibre) ;
 *  - « vector » : le vecteur force F⃗ au contact du pied, ses quatre caractéristiques une à une ;
 *  - « dyna » : le dynamomètre qui mesure l'intensité (4 N) ;
 *  - « spring » : le ressort, sa longueur à vide, l'allongement x, la tension T⃗ et le poids P⃗ ;
 *  - « graph » : 100, 200, 300 g → la droite T = k·x, la raideur k ;
 *  - « lab » : l'élève choisit la masse et la raideur et voit l'allongement.
 */
import React, { useState } from 'react';
import type { StageProps } from '../types';
import { Arrow, Label, LabPanel, RecapCard, StageShell, Tag, TopCard, VecName } from '../parts/kit';
import { COL, T, fmt, ramp, useSceneClock, type Part } from '../parts/kitBase';

export interface ForceState {
  mode: 'kick' | 'deviate' | 'squash' | 'vector' | 'dyna' | 'spring' | 'graph' | 'lab';
  /** kick : auteur et receveur nommés. */
  actors?: boolean;
  /** squash : le panier mis en avant. */
  hold?: boolean;
  /** vector : caractéristiques montrées (1 à 4). */
  chars?: 1 | 2 | 3 | 4;
  /** spring : masse accrochée (g), 0 = à vide. */
  mass?: number;
  /** spring : l'allongement x. */
  showX?: boolean;
  /** spring : les forces T⃗ et P⃗. */
  forces?: boolean;
  /** graph : où en est l'histoire. */
  step?: 'points' | 'line' | 'k';
  card?: 'question' | 'dyn' | 'stat' | 'newton' | 'x' | 'tp' | 'prop' | 'hooke' | 'k';
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, purple: PURPLE, red: RED, ink: INK } = COL;
const SKIN = '#7C4A2D';

const cardParts = (card: NonNullable<ForceState['card']>): Part[] | string => {
  switch (card) {
    case 'question':
      return 'Une force, c’est quoi exactement ?';
    case 'dyn':
      return [T('mettre en mouvement', BLUE), T(' : effet '), T('dynamique', BLUE)];
    case 'stat':
      return [T('déformer, retenir', ORANGE), T(' : effet '), T('statique', ORANGE)];
    case 'newton':
      return [T('intensité en '), T('newtons (N)', PURPLE)];
    case 'x':
      return [T('x = l − l₀ = 20 − 15 = '), T('5 cm', ORANGE)];
    case 'tp':
      return [T('T = P = m × g = 0,2 × 10 = '), T('2,0 N', GREEN)];
    case 'prop':
      return [T('T double', GREEN), T(' → '), T('x double', ORANGE)];
    case 'hooke':
      return [T('T', GREEN), T(' = '), T('k', PURPLE), T(' × '), T('x', ORANGE)];
    case 'k':
      return [T('k = '), { frac: ['2,0 N', '0,05 m'], cn: GREEN, cd: ORANGE }, T(' = '), T('40 N/m', PURPLE)];
  }
};

/* ------------------------------------------------------------------ Décors */

const Field: React.FC = () => (
  <g>
    <rect x={-3000} y={-3000} width={6400} height={3092} fill="#BAE6FD" />
    <rect x={-3000} y={92} width={6400} height={3000} fill="#4ADE80" />
    {Array.from({ length: 9 }, (_, k) => (
      <rect key={k} x={-40 + k * 60} y={92} width={30} height={3000} fill="#22C55E" opacity={0.35} />
    ))}
    <rect x={-3000} y={92} width={6400} height={3} fill="#FFFFFF" opacity={0.8} />
    {/* le but au loin */}
    <path d="M300 92 L300 58 L370 58 L370 92" fill="none" stroke="#FFFFFF" strokeWidth={3} />
  </g>
);

const Room: React.FC<{ tableY?: number }> = ({ tableY = 196 }) => (
  <g>
    <rect x={-3000} y={-3000} width={6400} height={6400} fill="#F5F5F4" />
    <rect x={-3000} y={tableY} width={6400} height={14} fill="#A16207" />
    <rect x={-3000} y={tableY + 14} width={6400} height={3000} fill="#E7E5E4" />
  </g>
);

const Ball: React.FC<{ x: number; y: number; r?: number; spin?: number }> = ({ x, y, r = 14, spin = 0 }) => (
  <g transform={`rotate(${spin} ${x} ${y})`}>
    <circle cx={x} cy={y} r={r} fill="#FFFFFF" stroke={INK} strokeWidth={1.4} />
    <path d={`M${x} ${y - r * 0.45} l${r * 0.43} ${r * 0.31} l${-r * 0.16} ${r * 0.5} h${-r * 0.54} l${-r * 0.16} ${-r * 0.5} Z`} fill={INK} />
    {[0, 72, 144, 216, 288].map((d) => (
      <line key={d} x1={x} y1={y - r * 0.45} x2={x} y2={y - r} stroke={INK} strokeWidth={1.1} transform={`rotate(${d} ${x} ${y})`} />
    ))}
  </g>
);

const Shoe: React.FC<{ x: number; y: number; flip?: boolean }> = ({ x, y, flip }) => (
  <g transform={flip ? `scale(-1 1) translate(${-2 * x} 0)` : undefined}>
    <path d={`M${x - 14} ${y - 6} Q${x - 14} ${y + 6} ${x - 4} ${y + 6} L${x + 12} ${y + 6} Q${x + 16} ${y + 6} ${x + 15} ${y + 1} Q${x + 12} ${y - 4} ${x + 2} ${y - 5} L${x - 2} ${y - 10} L${x - 14} ${y - 10} Z`} fill="#1D4ED8" stroke="#FFFFFF" strokeWidth={1} />
  </g>
);

/** Koffi, de profil, jambe droite qui tourne autour de la hanche (angle en degrés : 0 = verticale, + = vers l'avant). */
const Player: React.FC<{ x: number; legDeg: number }> = ({ x, legDeg }) => {
  const hipX = x + 8;
  const hipY = 158;
  const a = (legDeg * Math.PI) / 180;
  const fx = hipX + Math.sin(a) * 30;
  const fy = hipY + Math.cos(a) * 30;
  return (
    <g>
      <line x1={x - 2} y1={158} x2={x - 4} y2={190} stroke={SKIN} strokeWidth={7} strokeLinecap="round" />
      <Shoe x={x - 2} y={194} />
      <line x1={hipX} y1={hipY} x2={fx} y2={fy} stroke={SKIN} strokeWidth={7} strokeLinecap="round" />
      <Shoe x={fx + 4} y={fy + 3} />
      <rect x={x - 12} y={146} width={24} height={16} rx={4} fill="#1E3A8A" />
      <rect x={x - 13} y={110} width={26} height={40} rx={8} fill={ORANGE} />
      <text x={x} y={136} fontSize={12} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
        10
      </text>
      <line x1={x - 10} y1={118} x2={x - 22} y2={140} stroke={SKIN} strokeWidth={6} strokeLinecap="round" />
      <line x1={x + 10} y1={118} x2={x + 20} y2={138} stroke={SKIN} strokeWidth={6} strokeLinecap="round" />
      <circle cx={x} cy={98} r={12} fill={SKIN} />
      <path d={`M${x - 12} ${95} Q${x} ${80} ${x + 12} ${95}`} fill="#1C1917" />
    </g>
  );
};

/* -------- ressort -------- */

const PX_CM = 5;
const SUP_Y = 56;
const SX = 160;

const Coil: React.FC<{ x: number; y1: number; y2: number; w?: number; stroke?: number }> = ({ x, y1, y2, w = 16, stroke = 2 }) => {
  const n = 14;
  const top = y1 + 6;
  const bot = y2 - 6;
  const step = (bot - top) / n;
  let d = `M${x} ${y1} L${x} ${top}`;
  for (let i = 0; i < n; i++) d += ` L${x + (i % 2 ? -w / 2 : w / 2)} ${top + step * (i + 0.5)}`;
  d += ` L${x} ${bot} L${x} ${y2}`;
  return <path d={d} fill="none" stroke="#475569" strokeWidth={stroke} strokeLinejoin="round" />;
};

const Weight: React.FC<{ x: number; y: number; grams: number }> = ({ x, y, grams }) => (
  <g>
    <path d={`M${x} ${y} l0 5`} stroke="#475569" strokeWidth={2} />
    <rect x={x - 17} y={y + 5} width={34} height={22} rx={4} fill="#94A3B8" stroke="#475569" strokeWidth={1.2} />
    <text x={x} y={y + 20} fontSize={9.5} fontWeight={900} fill={INK} textAnchor="middle">
      {grams} g
    </text>
  </g>
);

const Stand: React.FC = () => (
  <g>
    <rect x={96} y={SUP_Y - 8} width={150} height={8} rx={3} fill="#78350F" />
    <rect x={238} y={SUP_Y - 8} width={8} height={200} fill="#78350F" />
    <rect x={208} y={SUP_Y} width={22} height={154} rx={2} fill="#FFFFFF" stroke="#94A3B8" />
    {Array.from({ length: 31 }, (_, k) => (
      <g key={k}>
        <line x1={208} y1={SUP_Y + k * PX_CM} x2={208 + (k % 5 ? 5 : 10)} y2={SUP_Y + k * PX_CM} stroke={INK} strokeWidth={0.8} />
        {k % 5 === 0 && (
          <text x={227} y={SUP_Y + k * PX_CM + 3} fontSize={8.9} fontWeight={800} fill={INK} textAnchor="end">
            {k}
          </text>
        )}
      </g>
    ))}
    <text x={219} y={SUP_Y + 162} fontSize={8.8} fontWeight={900} fill={COL.muted} textAnchor="middle">
      cm
    </text>
  </g>
);

/** Accolade verticale avec son étiquette. */
const VBracket: React.FC<{ x: number; y1: number; y2: number; color: string; text: string; side: 'left' | 'right'; lx?: number }> = ({ x, y1, y2, color, text, side, lx }) => {
  const s = side === 'left' ? -1 : 1;
  return (
    <g className="sp2-fade">
      <path d={`M${x - 4 * s} ${y1} L${x} ${y1} L${x} ${y2} L${x - 4 * s} ${y2}`} fill="none" stroke={color} strokeWidth={1.8} />
      <Label x={lx ?? x + 6 * s} y={(y1 + y2) / 2 + 4} text={text} color={color} fs={9.5} anchor={side === 'left' ? 'end' : 'start'} />
    </g>
  );
};

const RecapForce: React.FC = () => (
  <RecapCard
    title="À retenir : la force et le ressort"
    rows={[
      ['Effets', 'dynamique (mouvement) ou statique (déformation)', BLUE],
      ['Force F', 'point d’application, direction, sens, intensité', ORANGE],
      ['Intensité', 'en newtons (N), mesurée au dynamomètre', PURPLE],
      ['Ressort', 'allongement x = l − l₀, en mètres', GREEN],
    ]}
    formula={[T('T', GREEN), T(' = '), T('k', PURPLE), T(' × '), T('x', ORANGE)]}
    notes={[['T en N, x en m'], ['k : la raideur, en N/m', PURPLE]]}
  />
);

/* ------------------------------------------------------------------ Scène */

export const ForceStage: React.FC<StageProps<ForceState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<{ scene: number; m: number; k: number; tried: string[] }>({ scene: -1, m: 200, k: 40, tried: [] });

  const labOn = lab.scene === sceneIndex;
  const lm = labOn ? lab.m : 200;
  const lk = labOn ? lab.k : 40;
  const labTried = labOn ? lab.tried.length : 0;
  const setLabValue = (key: string, v: number) => {
    const m = key === 'm' ? v : lm;
    const k = key === 'k' ? v : lk;
    const tried = new Set(labOn ? lab.tried : []);
    if (!(m === 200 && k === 40)) tried.add(`${m}|${k}`);
    setLab({ scene: sceneIndex, m, k, tried: [...tried] });
    if (tried.size >= 3 && markDone()) onInteractiveDone();
  };

  const mode = state.mode;

  /* -------- kick : jambe qui se lève puis frappe à 1,0 s, le ballon part -------- */
  const legDeg = still ? 55 : e < 0.5 ? -10 : e < 0.8 ? -10 - 35 * ramp(e, 0.5, 0.8) : e < 1.0 ? -45 + 100 * ramp(e, 0.8, 1.0) : 55;
  const kickT = still ? 9 : Math.max(0, e - 1.0);
  const ballX = 146 + 190 * (1 - Math.exp(-kickT / 0.7));

  /* -------- deviate : arrive en 1,6 s au pied, puis part en biais -------- */
  const dvT = still ? 9 : e;
  const DX0 = 30;
  const HIT = 190;
  const dvBefore = Math.min(1, dvT / 1.6);
  const dvAfter = still ? 1 : Math.max(0, Math.min(1, (dvT - 1.6) / 1.4));
  const dvx = dvT < 1.6 ? DX0 + (HIT - DX0) * dvBefore : HIT + 150 * dvAfter;
  const dvy = dvT < 1.6 ? 176 : 176 - 66 * dvAfter;

  /* -------- squash : l'éponge s'écrase entre 0,6 et 1,4 s -------- */
  const sq = still ? 1 : ramp(e, 0.6, 1.4);
  const spongeH = 40 - 18 * sq;

  /* -------- dyna : l'aiguille monte jusqu'à 4 N -------- */
  const dynN = still ? 4 : 4 * ramp(e, 0.4, 1.8);

  /* -------- spring : allongement qui oscille un peu puis se pose -------- */
  const grams = mode === 'lab' ? lm : state.mass ?? 0;
  const kNow = mode === 'lab' ? lk : 40;
  const xTarget = grams / kNow; // cm : x = m·g / k avec m en kg, g = 10 N/kg
  const settle = still ? 1 : 1 - Math.exp(-3 * e) * Math.cos(7 * e);
  const xCm = grams ? xTarget * (mode === 'lab' ? 1 : settle) : 0;
  const lCm = 15 + xCm;
  const springBot = SUP_Y + lCm * PX_CM;

  /* -------- graph -------- */
  const gstep = state.step ?? 'points';
  const GX = 215;
  const GY = 222;
  const gx = (cm: number) => GX + cm * 20;
  const gy = (n: number) => GY - n * 40;
  const rows: [number, number, number][] = [
    [100, 1, 2.5],
    [200, 2, 5],
    [300, 3, 7.5],
  ];
  const shown = gstep === 'points' ? (still ? 3 : Math.min(3, Math.floor(e / 1.6) + 1)) : 3;

  const controls = interactive && mode === 'lab' && (
    <LabPanel
      fill={fill}
      title="Choisis la masse et le ressort"
      sliders={[
        { key: 'm', name: 'm', value: lm, min: 50, max: 250, step: 50, unit: 'g', tone: 'blue', aria: 'Masse accrochée' },
        { key: 'k', name: 'k', value: lk, min: 20, max: 100, step: 20, unit: 'N/m', tone: 'purple', aria: 'Raideur du ressort' },
      ]}
      onSlide={setLabValue}
      result={`T = ${fmt(lm / 100, 1)} N · x = T ÷ k = ${fmt(lm / lk, 1)} cm`}
      hint={labTried >= 3 ? 'Bien ! Plus lourd : plus long. Ressort plus raide (k grand) : moins long.' : `Essaie 3 réglages (${labTried}/3), et regarde l’allongement.`}
    />
  );

  const bg = mode === 'kick' || mode === 'deviate' || mode === 'vector' ? '#4ADE80' : '#F5F5F4';

  return (
    <StageShell
      label="Les forces et le ressort"
      fill={fill}
      still={still}
      bg={bg}
      controls={controls}
      controlsHost={controlsHost}
      overlay={state.overlay === 'recap' ? <RecapForce /> : undefined}
    >
      {mode === 'kick' && (
        <g>
          <Field />
          <Player x={92} legDeg={legDeg} />
          {kickT > 0 && !still && kickT < 0.25 && <circle cx={132} cy={180} r={10 + 40 * kickT} fill="none" stroke="#FFFFFF" strokeWidth={2} opacity={1 - kickT * 4} />}
          <Ball x={ballX} y={182} spin={kickT * 500} />
          {kickT > 0.3 && <Tag x={250} y={226} text="le ballon se met en mouvement" color={BLUE} fs={9.5} />}
          {state.actors && (
            <g className="sp2-fade">
              <Label x={92} y={232} text="auteur : le pied" color={ORANGE} />
              <Label x={ballX} y={164} text="receveur : le ballon" color={BLUE} />
            </g>
          )}
        </g>
      )}

      {mode === 'deviate' && (
        <g>
          <Field />
          <line x1={HIT} y1={176} x2={360} y2={176} stroke="#FFFFFF" strokeWidth={2} strokeDasharray="6 5" opacity={0.9} />
          <Label x={330} y={196} text="sans le pied" color={COL.muted} fs={9.2} />
          <path d={`M${DX0} 176 L${Math.min(dvx, HIT)} 176`} stroke={INK} strokeWidth={2} opacity={0.5} />
          {dvAfter > 0 && <path d={`M${HIT} 176 L${dvx} ${dvy}`} stroke={RED} strokeWidth={2.4} />}
          <Shoe x={HIT + 4} y={196} flip />
          <line x1={HIT + 8} y1={186} x2={HIT + 30} y2={240} stroke={SKIN} strokeWidth={7} strokeLinecap="round" />
          <Ball x={dvx} y={dvy} spin={dvT * 300} />
          {dvAfter > 0.5 && <Tag x={292} y={226} text="trajectoire modifiée" color={RED} fs={9.5} />}
        </g>
      )}

      {mode === 'squash' && (
        <g>
          <Room />
          {/* éponge écrasée par la main */}
          <g opacity={state.hold ? 0.45 : 1}>
            <rect x={70} y={196 - spongeH} width={100 + 16 * sq} height={spongeH} rx={6} fill="#FACC15" stroke="#CA8A04" strokeWidth={1.4} transform={`translate(${-8 * sq} 0)`} />
            {[0, 1, 2, 3, 4].map((k) => (
              <circle key={k} cx={84 + k * 19} cy={196 - spongeH / 2} r={2.4} fill="#CA8A04" />
            ))}
            <g transform={`translate(0 ${30 * sq})`}>
              <rect x={106} y={30} width={30} height={64} rx={6} fill="#0EA5E9" />
              <rect x={104} y={88} width={34} height={8} rx={3} fill="#0284C7" />
              <path d="M96 96 Q96 92 102 92 L142 92 Q148 92 148 98 L148 134 Q148 142 140 142 L102 142 Q94 142 94 134 Z" fill={SKIN} />
              <path d="M94 104 Q84 108 86 120 Q88 128 96 124" fill={SKIN} stroke="#5B3A1F" strokeWidth={1} />
              {[106, 117, 128, 139].map((x) => (
                <line key={x} x1={x} y1={126} x2={x} y2={141} stroke="#5B3A1F" strokeWidth={1.1} />
              ))}
            </g>
            <Arrow x={186} y={120} dx={0} dy={46} color={ORANGE} w={3} />
            <VecName x={200} y={142} name="F" color={ORANGE} />
            {sq > 0.9 && <Tag x={120} y={228} text="déformée" color={ORANGE} fs={9.5} />}
          </g>
          {/* panier retenu par une corde */}
          <g opacity={state.hold ? 1 : 0.55}>
            <rect x={340} y={60} width={8} height={136} fill="#78350F" />
            <rect x={278} y={56} width={70} height={7} fill="#78350F" />
            <line x1={290} y1={63} x2={290} y2={124} stroke="#A16207" strokeWidth={2} />
            <path d="M268 124 L312 124 L306 160 L274 160 Z" fill="#D97706" stroke="#92400E" strokeWidth={1.4} />
            {[0, 1, 2].map((k) => (
              <line key={k} x1={272 + k * 2} y1={134 + k * 10} x2={308 - k * 2} y2={134 + k * 10} stroke="#92400E" strokeWidth={1} />
            ))}
            {state.hold && <Tag x={290} y={186} text="retenu, en équilibre" color={ORANGE} fs={9.5} />}
          </g>
        </g>
      )}

      {mode === 'vector' &&
        (() => {
          const ch = state.chars ?? 1;
          const ax = 156;
          const ay = 176;
          const ang = (20 * Math.PI) / 180;
          const ux = Math.cos(ang);
          const uy = -Math.sin(ang);
          const L = 90;
          return (
            <g>
              <Field />
              <Ball x={180} y={182} r={24} />
              <line x1={136} y1={196} x2={120} y2={240} stroke={SKIN} strokeWidth={8} strokeLinecap="round" />
              <Shoe x={144} y={190} />
              {ch >= 2 && <line x1={ax - ux * 70} y1={ay - uy * 70} x2={ax + ux * 230} y2={ay + uy * 230} stroke={PURPLE} strokeWidth={1.4} strokeDasharray="5 5" className="sp2-fade" />}
              {ch >= 3 && <Arrow x={ax} y={ay} dx={ux * L} dy={uy * L} color={ORANGE} w={3.6} />}
              {ch >= 3 && <VecName x={ax + ux * L - 4} y={ay + uy * L - 12} name="F" color={ORANGE} fs={13} />}
              <circle cx={ax} cy={ay} r={4.5} fill={RED} stroke="#FFFFFF" strokeWidth={1.4} className={ch === 1 ? 'sp2-pulse' : undefined} />
              {ch >= 4 &&
                [1, 2, 3].map((k) => (
                  <g key={k} className="sp2-fade">
                    <line x1={ax + ux * 30 * k - uy * 6} y1={ay + uy * 30 * k + ux * 6} x2={ax + ux * 30 * k + uy * 6} y2={ay + uy * 30 * k - ux * 6} stroke={INK} strokeWidth={1.4} />
                  </g>
                ))}
              {/* les caractéristiques déjà vues */}
              {[
                ['1  point d’application : le contact', RED],
                ['2  direction : la droite d’action', PURPLE],
                ['3  sens : vers la droite, un peu en haut', ORANGE],
                ['4  intensité : 3 cm, soit 60 N', BLUE],
              ]
                .slice(0, ch)
                .map(([t, c], k) => (
                  <Label key={t} x={18} y={66 + k * 19} text={t} color={c} fs={9.5} anchor="start" />
                ))}
              {ch >= 4 && (
                <g className="sp2-fade">
                  <line x1={292} y1={230} x2={322} y2={230} stroke={INK} strokeWidth={2.4} />
                  <Label x={307} y={222} text="1 cm pour 20 N" color={INK} fs={9.2} />
                </g>
              )}
            </g>
          );
        })()}

      {mode === 'dyna' && (
        <g>
          <Room tableY={186} />
          <rect x={48} y={146} width={60} height={40} rx={4} fill="#B45309" stroke="#78350F" strokeWidth={1.4} />
          <path d="M56 156 L100 176 M100 156 L56 176" stroke="#78350F" strokeWidth={1.2} />
          <line x1={108} y1={164} x2={140} y2={164} stroke="#475569" strokeWidth={2} />
          {/* corps du dynamomètre */}
          <rect x={140} y={152} width={160} height={24} rx={12} fill="#E0F2FE" stroke="#0284C7" strokeWidth={1.6} />
          <g transform="translate(150 164) rotate(-90)">
            <Coil x={0} y1={0} y2={40 + dynN * 22} w={12} stroke={1.6} />
          </g>
          {Array.from({ length: 11 }, (_, k) => (
            <g key={k}>
              <line x1={190 + k * 10} y1={152} x2={190 + k * 10} y2={k % 5 ? 157 : 160} stroke={INK} strokeWidth={0.9} />
              {k % 2 === 0 && (
                <text x={190 + k * 10} y={147} fontSize={9.2} fontWeight={800} fill={INK} textAnchor="middle">
                  {k}
                </text>
              )}
            </g>
          ))}
          <path d={`M${190 + dynN * 10} 154 l-4 -7 h8 Z`} fill={RED} />
          <line x1={150 + 40 + dynN * 22} y1={164} x2={318} y2={164} stroke="#475569" strokeWidth={2} />
          <circle cx={322} cy={164} r={7} fill="none" stroke="#475569" strokeWidth={2.4} />
          <rect x={326} y={150} width={40} height={28} rx={12} fill={SKIN} />
          <Tag x={238} y={128} text={`F = ${fmt(dynN, 1)} N`} color={PURPLE} fs={10.5} />
          <Label x={238} y={212} text="dynamomètre (en newtons)" color={COL.sky} fs={9.2} />
        </g>
      )}

      {(mode === 'spring' || mode === 'lab') && (
        <g>
          <Room tableY={262} />
          <Stand />
          <Coil x={SX} y1={SUP_Y} y2={springBot} stroke={mode === 'lab' ? 1.4 + kNow / 40 : 2} />
          {grams > 0 && <Weight x={SX} y={springBot} grams={grams} />}
          {/* repère de la longueur sur la règle */}
          <line x1={SX + 20} y1={springBot} x2={208} y2={springBot} stroke={INK} strokeWidth={1} strokeDasharray="2 2" />
          {mode === 'spring' && (
            <VBracket x={128} y1={SUP_Y} y2={SUP_Y + 15 * PX_CM} color={BLUE} text="l₀ = 15 cm" side="left" lx={122} />
          )}
          {mode === 'spring' && grams > 0 && state.showX && (
            <>
              <line x1={SX + 20} y1={SUP_Y + 15 * PX_CM} x2={208} y2={SUP_Y + 15 * PX_CM} stroke={BLUE} strokeWidth={1} strokeDasharray="2 2" />
              <VBracket x={252} y1={SUP_Y + 15 * PX_CM} y2={springBot} color={ORANGE} text={`x = ${fmt(xCm, 1)} cm`} side="right" lx={258} />
              <Label x={258} y={springBot + 20} text={`l = ${fmt(lCm, 1)} cm`} color={INK} fs={9.5} anchor="start" />
            </>
          )}
          {mode === 'spring' && state.forces && grams > 0 && (
            <g className="sp2-fade">
              <Arrow x={SX} y={springBot + 4} dx={0} dy={-40} color={GREEN} w={3.4} />
              <VecName x={SX - 14} y={springBot - 24} name="T" color={GREEN} />
              <Arrow x={SX} y={springBot + 27} dx={0} dy={36} color={RED} w={3.4} />
              <VecName x={SX - 14} y={springBot + 58} name="P" color={RED} />
              <circle cx={SX} cy={springBot + 4} r={3} fill={GREEN} />
              <Label x={SX - 22} y={springBot + 8} text="crochet" color={GREEN} fs={9.2} anchor="end" />
            </g>
          )}
          {mode === 'lab' && (
            <g>
              <VBracket x={252} y1={SUP_Y + 15 * PX_CM} y2={springBot} color={ORANGE} text={`x = ${fmt(xCm, 1)} cm`} side="right" lx={258} />
              <Tag x={318} y={70} text={`k = ${lk} N/m`} color={PURPLE} fs={10} />
            </g>
          )}
        </g>
      )}

      {mode === 'graph' && (
        <g>
          <rect x={-3000} y={-3000} width={6400} height={6400} fill="#F8FAFC" />
          {/* le tableau des mesures */}
          <rect x={18} y={64} width={170} height={26 + 24 * 3} rx={10} fill="#FFFFFF" stroke="#CBD5E1" />
          {['m', 'T', 'x'].map((h, k) => (
            <text key={h} x={46 + k * 56} y={82} fontSize={11} fontWeight={900} fill={[INK, GREEN, ORANGE][k]} textAnchor="middle">
              {h}
            </text>
          ))}
          {rows.slice(0, shown).map(([m, n, x], r) => (
            <g key={m} className="sp2-fade">
              <line x1={24} y1={90 + r * 24} x2={182} y2={90 + r * 24} stroke="#E2E8F0" />
              <text x={46} y={106 + r * 24} fontSize={10.5} fontWeight={800} fill={INK} textAnchor="middle">
                {m} g
              </text>
              <text x={102} y={106 + r * 24} fontSize={10.5} fontWeight={900} fill={GREEN} textAnchor="middle">
                {fmt(n, 1)} N
              </text>
              <text x={158} y={106 + r * 24} fontSize={10.5} fontWeight={900} fill={ORANGE} textAnchor="middle">
                {fmt(x, 1)} cm
              </text>
            </g>
          ))}
          {/* le graphique T en fonction de x */}
          <Arrow x={GX} y={GY} dx={170} dy={0} color={INK} w={1.4} />
          <Arrow x={GX} y={GY} dx={0} dy={-160} color={INK} w={1.4} />
          <text x={GX + 168} y={GY + 28} fontSize={9.5} fontWeight={900} fill={ORANGE} textAnchor="end">
            x (cm)
          </text>
          <text x={GX + 6} y={GY - 152} fontSize={9.5} fontWeight={900} fill={GREEN}>
            T (N)
          </text>
          {[2.5, 5, 7.5].map((c) => (
            <text key={c} x={gx(c)} y={GY + 13} fontSize={9.2} fontWeight={800} fill={COL.muted} textAnchor="middle">
              {fmt(c, 1)}
            </text>
          ))}
          {[1, 2, 3].map((n) => (
            <text key={n} x={GX - 5} y={gy(n) + 3} fontSize={9.2} fontWeight={800} fill={COL.muted} textAnchor="end">
              {n}
            </text>
          ))}
          {gstep !== 'points' && <line x1={GX} y1={GY} x2={gx(8.2)} y2={gy(3.28)} stroke={PURPLE} strokeWidth={2.4} className="sp2-fade" />}
          {gstep === 'k' && (
            <g className="sp2-fade">
              <path d={`M${gx(2.5)} ${gy(1)} L${gx(5)} ${gy(1)} L${gx(5)} ${gy(2)}`} fill="none" stroke={INK} strokeWidth={1.4} strokeDasharray="3 3" />
              <Label x={gx(3.75)} y={gy(1) + 14} text="Δx = 2,5 cm" color={ORANGE} fs={9.2} />
              <Label x={gx(5) + 6} y={gy(1.5) + 4} text="ΔT = 1 N" color={GREEN} fs={9.2} anchor="start" />
            </g>
          )}
          {rows.slice(0, shown).map(([m, n, x]) => (
            <circle key={m} cx={gx(x)} cy={gy(n)} r={4.5} fill={ORANGE} stroke="#FFFFFF" strokeWidth={1.4} className="sp2-pop" />
          ))}
          <circle cx={GX} cy={GY} r={3} fill={INK} />
          {gstep !== 'points' && <Label x={gx(6)} y={gy(3.5)} text="une droite par l’origine" color={PURPLE} fs={9.2} />}
        </g>
      )}

      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};
