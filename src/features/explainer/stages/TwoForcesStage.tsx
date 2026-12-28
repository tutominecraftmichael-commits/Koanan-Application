/**
 * Équilibre d'un solide soumis à deux forces et types d'équilibre (2nde C, leçon 3, mini-leçon 1). Fait avec le kit
 * partagé (parts/kit.tsx). Décors :
 *  - « hang » : la lampe du salon pendue à son fil : P vers le bas, T vers le haut, même droite, P + T = 0 ;
 *  - « plate » : vue de dessus, une plaque légère tirée par deux fils (2 N chacun) pas sur la même droite : elle
 *    tourne jusqu'à ce que les deux fils soient alignés ;
 *  - « flat » : le carton de 2 kg sur la table : R = P = 20 N ;
 *  - « incline » : le bloc de 500 g sur la planche inclinée à 30° : R verticale = 5,0 N, décomposée en Rₙ (4,33 N)
 *    et f (2,5 N) ; planche savonnée : il glisse ;
 *  - « bowls » : la bille au fond d'un bol (stable), sur un bol retourné (instable), sur la table (indifférent) ;
 *  - « ruler » : la règle pendue par un trou, G dessous (stable) ; le crayon sur sa pointe, G dessus (instable) ;
 *  - « lab » : l'élève règle l'angle de la planche et la masse du bloc, et lit f et Rₙ.
 */
import React, { useState } from 'react';
import type { StageProps } from '../types';
import { Arrow, Label, LabPanel, RecapCard, StageShell, Tag, TopCard, VecName } from '../parts/kit';
import { COL, T, fmt, ramp, useSceneClock, type Part } from '../parts/kitBase';

export interface TwoForcesState {
  mode: 'hang' | 'plate' | 'flat' | 'incline' | 'bowls' | 'ruler' | 'lab';
  /** hang : les deux forces dessinées, la droite d'action commune, les valeurs. */
  forces?: boolean;
  line?: boolean;
  values?: boolean;
  /** plate : la plaque tourne (sinon elle est déjà alignée). */
  turn?: boolean;
  /** incline : où en est l'étude. */
  step?: 'p' | 'r' | 'decomp' | 'calc';
  /** incline : planche savonnée, le bloc glisse. */
  smooth?: boolean;
  /** bowls : nombre de billes montrées (la dernière s'anime). */
  show?: 1 | 2 | 3;
  card?: 'cond' | 'vec' | 'turn' | 'line' | 'flat' | 'rp' | 'decomp' | 'calc' | 'check' | 'lisse' | 'stable' | 'instable' | 'indiff' | 'g';
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, purple: PURPLE, red: RED, ink: INK, sky: SKY } = COL;
const WOOD = '#B45309';

const ease = (p: number) => (p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2);

const cardParts = (card: NonNullable<TwoForcesState['card']>): Part[] | string => {
  switch (card) {
    case 'cond':
      return [T('même droite', PURPLE), T(' · '), T('même valeur', GREEN), T(' · '), T('sens opposés', ORANGE)];
    case 'vec':
      return [T('P + T = 0', BLUE), T('  donc  T = P = '), T('5,0 N', RED)];
    case 'turn':
      return [T('même valeur, sens opposés… '), T('elle tourne !', RED)];
    case 'line':
      return [T('sur la même droite : '), T('équilibre', GREEN)];
    case 'flat':
      return [T('R = P = m × g = 2 × 10 = '), T('20 N', GREEN)];
    case 'rp':
      return [T('R', GREEN), T(' = P = 5,0 N, verticale, vers le haut')];
    case 'decomp':
      return [T('R', GREEN), T(' = '), T('Rₙ', BLUE), T(' + '), T('f', ORANGE)];
    case 'calc':
      return [T('f = P × sin 30° = 5,0 × 0,5 = '), T('2,5 N', ORANGE)];
    case 'check':
      return [T('R = √(4,33² + 2,5²) = √25 = '), T('5,0 N', GREEN)];
    case 'lisse':
      return [T('planche lisse : pas de frottement → '), T('il glisse', RED)];
    case 'stable':
      return [T('elle revient : '), T('équilibre stable', GREEN)];
    case 'instable':
      return [T('elle s’en va : '), T('équilibre instable', RED)];
    case 'indiff':
      return [T('elle reste là : '), T('équilibre indifférent', BLUE)];
    case 'g':
      return [T('G dessous : '), T('stable', GREEN), T('  ·  G dessus : '), T('instable', RED)];
  }
};

/* ------------------------------------------------------------------ Géométrie de la planche */

const X0 = 70;
const Y0 = 232;

/** Planche inclinée d'angle alpha (degrés), longueur hyp ; le bloc posé à s pixels du bas. */
const slopeGeo = (alphaDeg: number, hyp: number, s: number) => {
  const a = (alphaDeg * Math.PI) / 180;
  const ux = Math.cos(a);
  const uy = -Math.sin(a);
  const nx = -Math.sin(a);
  const ny = -Math.cos(a);
  const top = { x: X0 + hyp * ux, y: Y0 + hyp * uy };
  const B = { x: X0 + s * ux, y: Y0 + s * uy };
  const G = { x: B.x + 14 * nx, y: B.y + 14 * ny };
  return { a, ux, uy, nx, ny, top, B, G };
};

/* ------------------------------------------------------------------ Dessins */

const Room: React.FC<{ floor?: number }> = ({ floor = 238 }) => (
  <g>
    <rect x={-3000} y={-3000} width={6400} height={6400} fill="#F1F5F9" />
    <rect x={-3000} y={floor} width={6400} height={10} fill="#94A3B8" />
    <rect x={-3000} y={floor + 10} width={6400} height={3000} fill="#E2E8F0" />
  </g>
);

/** La planche (coin de bois) et l'angle. */
const Slope: React.FC<{ alphaDeg: number; hyp: number; smooth?: boolean }> = ({ alphaDeg, hyp, smooth }) => {
  const g = slopeGeo(alphaDeg, hyp, 0);
  const n = Math.floor(hyp / 13);
  return (
    <g>
      <path d={`M${X0} ${Y0} L${g.top.x} ${Y0} L${g.top.x} ${g.top.y} Z`} fill={smooth ? '#BAE6FD' : '#E9C08A'} stroke={smooth ? SKY : '#92400E'} strokeWidth={2} strokeLinejoin="round" />
      {!smooth &&
        Array.from({ length: n }, (_, k) => {
          const px = X0 + (k + 0.5) * 13 * g.ux;
          const py = Y0 + (k + 0.5) * 13 * g.uy;
          return <line key={k} x1={px} y1={py} x2={px - 4 * g.nx + 3 * g.ux} y2={py - 4 * g.ny + 3 * g.uy} stroke="#92400E" strokeWidth={1} />;
        })}
      {smooth &&
        [0.3, 0.55, 0.8].map((f) => (
          <ellipse key={f} cx={X0 + hyp * f * g.ux} cy={Y0 + hyp * f * g.uy + 6} rx={9} ry={2.5} fill="#FFFFFF" opacity={0.8} transform={`rotate(${-alphaDeg} ${X0 + hyp * f * g.ux} ${Y0 + hyp * f * g.uy + 6})`} />
        ))}
      <path d={`M${X0 + 34} ${Y0} A34 34 0 0 0 ${X0 + 34 * Math.cos(g.a)} ${Y0 - 34 * Math.sin(g.a)}`} fill="none" stroke={INK} strokeWidth={1.4} />
      <text x={X0 + 42} y={Y0 - 5} fontSize={10} fontWeight={900} fill={INK}>
        {alphaDeg}°
      </text>
    </g>
  );
};

/** Le bloc de bois posé sur la planche (bas du bloc au milieu en B). */
const Block: React.FC<{ x: number; y: number; alphaDeg: number }> = ({ x, y, alphaDeg }) => (
  <g transform={`translate(${x} ${y}) rotate(${-alphaDeg})`}>
    <rect x={-22} y={-28} width={44} height={28} rx={3} fill={WOOD} stroke="#78350F" strokeWidth={1.4} />
    <path d="M-16 -20 Q-4 -24 8 -19 M-12 -9 Q2 -13 16 -8" stroke="#92400E" strokeWidth={1} fill="none" />
  </g>
);

/** Flèche avec un liseré blanc (lisible sur les objets). */
const HaloArrow: React.FC<{ x: number; y: number; dx: number; dy: number; color: string; w?: number; dash?: boolean }> = ({ x, y, dx, dy, color, w = 3.2, dash }) => (
  <g>
    {!dash && <Arrow x={x} y={y} dx={dx * 1.03} dy={dy * 1.03} color="#FFFFFF" w={w + 3} />}
    <Arrow x={x} y={y} dx={dx} dy={dy} color={color} w={w} dash={dash} />
  </g>
);

/** Les forces sur le bloc : P, R (verticale), et sa décomposition Rₙ + f. k = pixels par newton. */
const SlopeForces: React.FC<{
  g: ReturnType<typeof slopeGeo>;
  P: number;
  k: number;
  showR: boolean;
  split: boolean;
  smooth?: boolean;
}> = ({ g, P, k, showR, split, smooth }) => {
  const { B, G, ux, uy, nx, ny, a } = g;
  const rn = P * Math.cos(a) * k;
  const f = P * Math.sin(a) * k;
  const rnEnd = { x: B.x + rn * nx, y: B.y + rn * ny };
  const fEnd = { x: B.x + f * ux, y: B.y + f * uy };
  return (
    <g>
      {showR && !smooth && (
        <g className="sp2-fade">
          {split && (
            <g>
              <line x1={rnEnd.x} y1={rnEnd.y} x2={B.x} y2={B.y - P * k} stroke="#64748B" strokeWidth={1} strokeDasharray="3 3" />
              <line x1={fEnd.x} y1={fEnd.y} x2={B.x} y2={B.y - P * k} stroke="#64748B" strokeWidth={1} strokeDasharray="3 3" />
            </g>
          )}
          <HaloArrow x={B.x} y={B.y} dx={0} dy={-P * k} color={GREEN} w={split ? 2 : 3.4} dash={split} />
          <VecName x={B.x + 12} y={B.y - P * k - 2} name="R" color={GREEN} fs={12} />
        </g>
      )}
      {(split || smooth) && (
        <g className="sp2-fade">
          <HaloArrow x={B.x} y={B.y} dx={rnEnd.x - B.x} dy={rnEnd.y - B.y} color={BLUE} />
          <VecName x={rnEnd.x - 12} y={rnEnd.y - 2} name="R" idx="n" color={BLUE} fs={12} />
        </g>
      )}
      {split && !smooth && (
        <g className="sp2-fade">
          <HaloArrow x={B.x} y={B.y} dx={fEnd.x - B.x} dy={fEnd.y - B.y} color={ORANGE} />
          <VecName x={fEnd.x + 9} y={fEnd.y - 7} name="f" color={ORANGE} fs={12} />
        </g>
      )}
      {smooth && (
        <g className="sp2-fade">
          <Arrow x={G.x} y={G.y} dx={-f * ux} dy={-f * uy} color={ORANGE} w={2.4} dash />
          <Label x={G.x - f * ux - 6} y={G.y - f * uy + 18} text="rien ne la retient" color={ORANGE} fs={9.2} anchor="end" />
        </g>
      )}
      <circle cx={G.x} cy={G.y} r={2.6} fill={INK} stroke="#FFFFFF" strokeWidth={1} />
      <HaloArrow x={G.x} y={G.y} dx={0} dy={P * k} color={RED} />
      <VecName x={G.x + 14} y={G.y + P * k - 2} name="P" color={RED} fs={12} />
    </g>
  );
};

/** Dynamomètre horizontal (vue de dessus), crochet du côté du fil. */
const DynaH: React.FC<{ x: number; y: number; hookRight: boolean }> = ({ x, y, hookRight }) => (
  <g>
    <rect x={x} y={y - 7} width={44} height={14} rx={6} fill="#E0F2FE" stroke={SKY} strokeWidth={1.4} />
    {[0, 1, 2, 3, 4].map((i) => (
      <line key={i} x1={x + 8 + i * 7} y1={y - 7} x2={x + 8 + i * 7} y2={y - 2} stroke={INK} strokeWidth={0.8} />
    ))}
    <circle cx={hookRight ? x + 46 : x - 2} cy={y} r={2.4} fill="#475569" />
  </g>
);

/** Bille. */
const Ball: React.FC<{ x: number; y: number; ghost?: boolean }> = ({ x, y, ghost }) =>
  ghost ? <circle cx={x} cy={y} r={8} fill="none" stroke="#94A3B8" strokeWidth={1.2} strokeDasharray="2 2" /> : (
    <g>
      <circle cx={x} cy={y} r={8} fill={PURPLE} />
      <circle cx={x - 2.5} cy={y - 2.5} r={2.4} fill="#FFFFFF" opacity={0.6} />
    </g>
  );

const RecapTwo: React.FC = () => (
  <RecapCard
    title="À retenir : équilibre sous deux forces"
    rows={[
      ['Deux forces', 'même droite, même valeur, sens opposés', PURPLE],
      ['Fil, table', 'T = P et R = P = m × g', GREEN],
      ['Plan rugueux', 'R = Rₙ + f, f vers le haut du plan', ORANGE],
      ['Stable', 'il revient · instable : il s’en va', BLUE],
      ['Indifférent', 'il reste en équilibre où on le pose', SKY],
    ]}
    formula={[T('R = '), T('√(Rₙ² + f²)', BLUE)]}
    notes={[['Rₙ = P × cos α'], ['f = P × sin α', ORANGE]]}
  />
);

/* ------------------------------------------------------------------ Scène */

const PLATE = { cx: 200, cy: 150, A: [-30, -20] as const, Bp: [30, 20] as const, L: { x: 58, y: 150 }, R: { x: 342, y: 150 } };
const THETA_F = -Math.atan2(40, 60);
const rot = (p: readonly [number, number], th: number) => ({
  x: PLATE.cx + p[0] * Math.cos(th) - p[1] * Math.sin(th),
  y: PLATE.cy + p[0] * Math.sin(th) + p[1] * Math.cos(th),
});

export const TwoForcesStage: React.FC<StageProps<TwoForcesState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<{ scene: number; alpha: number; m: number; tried: string[] }>({ scene: -1, alpha: 30, m: 500, tried: [] });
  const labOn = lab.scene === sceneIndex;
  const la = labOn ? lab.alpha : 30;
  const lm = labOn ? lab.m : 500;
  const labTried = labOn ? lab.tried.length : 0;
  const setLabValue = (alpha: number, m: number) => {
    const tried = new Set(labOn ? lab.tried : []);
    if (!(alpha === 30 && m === 500)) tried.add(`${alpha}|${m}`);
    setLab({ scene: sceneIndex, alpha, m, tried: [...tried] });
    if (tried.size >= 3 && markDone()) onInteractiveDone();
  };

  const mode = state.mode;
  const step = state.step ?? 'p';

  /* -------- plate : rotation entre 1,2 s et 3,8 s -------- */
  const theta = mode === 'plate' ? (state.turn ? (still ? 0 : THETA_F * ease(ramp(e, 1.2, 3.8))) : THETA_F) : 0;
  const turning = state.turn && (still || (e > 1.0 && e < 3.8));

  /* -------- incline : glissade sur la planche savonnée -------- */
  const sSlide = state.smooth ? (still ? 100 : Math.max(36, 130 - 36 * Math.max(0, e - 1.2) ** 2)) : 130;

  /* -------- bowls : chaque bille s'anime quand elle apparaît -------- */
  const show = state.show ?? 3;
  const tBall = (k: number) => (still ? 30 : k < show - 1 ? 30 : e - 1.0);
  const t1 = tBall(0);
  const th1 = t1 < 0 ? 0.55 : 0.55 * Math.cos(4.2 * t1) * Math.exp(-t1 / 1.4);
  const ball1 = { x: 75 + 44.5 * Math.sin(th1), y: 140 + 44.5 * Math.cos(th1) };
  const t2 = tBall(1);
  const PHI_END = Math.acos(8 / 48);
  const T_HIT = Math.log(PHI_END / 0.04) / 2.6;
  const phi = t2 < 0 ? 0 : Math.min(PHI_END, 0.04 * Math.exp(2.6 * t2));
  const ball2 =
    t2 < T_HIT
      ? { x: 200 + 48 * Math.sin(phi), y: 200 - 48 * Math.cos(phi) }
      : { x: 200 + 48 * Math.sin(PHI_END) + 12 * (1 - Math.exp(-(t2 - T_HIT) / 0.5)), y: 192 };
  const t3 = tBall(2);
  const ball3 = { x: 300 + 40 * (1 - Math.exp(-Math.max(0, t3) / 0.45)), y: 192 };

  /* -------- ruler : la règle oscille et revient, le crayon tombe -------- */
  const tr = still ? 30 : e - 0.6;
  const rulerDeg = (tr < 0 ? 0.45 : 0.45 * Math.cos(3.2 * tr) * Math.exp(-tr / 1.8)) * (180 / Math.PI);
  const pencilDeg = (still ? 1.42 : tr < 0 ? 0 : Math.min(1.42, 0.035 * Math.exp(2.4 * tr))) * (180 / Math.PI);

  /* -------- lab -------- */
  const labP = lm / 100;
  const labRad = (la * Math.PI) / 180;

  const controls = interactive && mode === 'lab' && (
    <LabPanel
      fill={fill}
      title="Incline la planche, change la masse du bloc"
      sliders={[
        { key: 'a', name: 'α', value: la, min: 20, max: 45, step: 5, unit: '°', tone: 'orange', aria: 'Angle de la planche' },
        { key: 'm', name: 'm', value: lm, min: 200, max: 500, step: 100, unit: 'g', tone: 'blue', aria: 'Masse du bloc' },
      ]}
      onSlide={(key, v) => (key === 'a' ? setLabValue(v, lm) : setLabValue(la, v))}
      result={`P = ${labP.toFixed(1).replace('.', ',')} N · f = P × sin α = ${fmt(labP * Math.sin(labRad), 2)} N · Rₙ = P × cos α = ${fmt(labP * Math.cos(labRad), 2)} N`}
      hint={labTried >= 3 ? 'Bien ! Plus la planche penche, plus le frottement f doit être fort.' : `Essaie 3 réglages (${labTried}/3), et regarde f et Rₙ.`}
    />
  );

  return (
    <StageShell label="Équilibre d’un solide soumis à deux forces" fill={fill} still={still} bg="#F1F5F9" controls={controls} controlsHost={controlsHost} overlay={state.overlay === 'recap' ? <RecapTwo /> : undefined}>
      {mode === 'hang' && (
        <g>
          <Room />
          <rect x={-3000} y={-3000} width={6400} height={3060} fill="#E2E8F0" />
          <rect x={-3000} y={56} width={6400} height={4} fill="#CBD5E1" />
          <circle cx={200} cy={60} r={3} fill="#475569" />
          <line x1={200} y1={60} x2={200} y2={120} stroke="#475569" strokeWidth={1.6} />
          {!still && <circle cx={200} cy={158} r={34} fill="#FEF08A" opacity={0.25 + 0.05 * Math.sin(e * 3)} />}
          <path d="M188 120 L212 120 L232 150 L168 150 Z" fill="#F59E0B" stroke="#B45309" strokeWidth={1.4} strokeLinejoin="round" />
          <circle cx={200} cy={157} r={9} fill="#FEF08A" stroke="#EAB308" strokeWidth={1.2} />
          <Label x={120} y={146} text="lampe 500 g" color={INK} fs={9.2} />
          {state.line && <line x1={200} y1={62} x2={200} y2={232} stroke={PURPLE} strokeWidth={1.2} strokeDasharray="5 4" opacity={0.8} />}
          {state.forces && (
            <g className="sp2-fade">
              <HaloArrow x={200} y={120} dx={0} dy={-50} color={BLUE} />
              <VecName x={214} y={90} name="T" color={BLUE} fs={13} />
              <circle cx={200} cy={140} r={2.8} fill={INK} stroke="#FFFFFF" strokeWidth={1} />
              <Label x={188} y={139} text="G" color={INK} fs={9.2} />
              <HaloArrow x={200} y={140} dx={0} dy={60} color={RED} />
              <VecName x={214} y={196} name="P" color={RED} fs={13} />
            </g>
          )}
          {state.values && (
            <g className="sp2-fade">
              <Label x={244} y={84} text="T = 5,0 N" color={BLUE} fs={10} anchor="start" />
              <Label x={244} y={190} text="P = 5,0 N" color={RED} fs={10} anchor="start" />
            </g>
          )}
          {state.line && <Label x={200} y={226} text="même droite d’action" color={PURPLE} fs={9.2} />}
        </g>
      )}

      {mode === 'plate' &&
        (() => {
          const A = rot(PLATE.A, theta);
          const Bq = rot(PLATE.Bp, theta);
          const corners: [number, number][] = [
            [-52, -30],
            [40, -38],
            [56, 26],
            [-30, 40],
          ];
          const pts = corners.map((c) => rot(c, theta));
          const dirL = { x: PLATE.L.x - A.x, y: PLATE.L.y - A.y };
          const dirR = { x: PLATE.R.x - Bq.x, y: PLATE.R.y - Bq.y };
          const nL = Math.hypot(dirL.x, dirL.y);
          const nR = Math.hypot(dirR.x, dirR.y);
          return (
            <g>
              <rect x={-3000} y={-3000} width={6400} height={6400} fill="#E9D5B5" />
              {Array.from({ length: 9 }, (_, k) => (
                <path key={k} d={`M-3000 ${70 + k * 22} Q200 ${64 + k * 22} 3400 ${72 + k * 22}`} stroke="#D6BC92" strokeWidth={1} fill="none" />
              ))}
              {/* droites d'action prolongées */}
              <line x1={PLATE.L.x} y1={PLATE.L.y} x2={PLATE.L.x - dirL.x * 2.1} y2={PLATE.L.y - dirL.y * 2.1} stroke={BLUE} strokeWidth={1.1} strokeDasharray="5 4" opacity={0.7} />
              <line x1={PLATE.R.x} y1={PLATE.R.y} x2={PLATE.R.x - dirR.x * 2.1} y2={PLATE.R.y - dirR.y * 2.1} stroke={GREEN} strokeWidth={1.1} strokeDasharray="5 4" opacity={0.7} />
              <polygon points={pts.map((p) => `${p.x},${p.y}`).join(' ')} fill="#FFFFFF" stroke="#94A3B8" strokeWidth={1.6} opacity={0.95} />
              <line x1={PLATE.L.x} y1={PLATE.L.y} x2={A.x} y2={A.y} stroke="#334155" strokeWidth={1.4} />
              <line x1={PLATE.R.x} y1={PLATE.R.y} x2={Bq.x} y2={Bq.y} stroke="#334155" strokeWidth={1.4} />
              <DynaH x={12} y={150} hookRight />
              <DynaH x={346} y={150} hookRight={false} />
              <Label x={34} y={134} text="2 N" color={BLUE} fs={9.5} />
              <Label x={368} y={134} text="2 N" color={GREEN} fs={9.5} />
              <HaloArrow x={A.x} y={A.y} dx={(dirL.x / nL) * 44} dy={(dirL.y / nL) * 44} color={BLUE} />
              <HaloArrow x={Bq.x} y={Bq.y} dx={(dirR.x / nR) * 44} dy={(dirR.y / nR) * 44} color={GREEN} />
              <circle cx={A.x} cy={A.y} r={2.6} fill={INK} />
              <circle cx={Bq.x} cy={Bq.y} r={2.6} fill={INK} />
              <VecName x={A.x + (dirL.x / nL) * 44 + 4} y={A.y + (dirL.y / nL) * 44 - 10} name="F" idx="1" color={BLUE} fs={12} />
              <VecName x={Bq.x + (dirR.x / nR) * 44 - 4} y={Bq.y + (dirR.y / nR) * 44 + 24} name="F" idx="2" color={GREEN} fs={12} />
              {turning && (
                <g className="sp2-pulse">
                  <path d="M262 150 A62 62 0 0 0 249 112" fill="none" stroke={RED} strokeWidth={2} />
                  <path d="M246 104 L255.2 107.6 L249.6 113.2 Z" fill={RED} />
                  <path d="M138 150 A62 62 0 0 0 151 188" fill="none" stroke={RED} strokeWidth={2} />
                  <path d="M154 196 L150.4 186.8 L144.8 192.4 Z" fill={RED} />
                </g>
              )}
              <Label x={200} y={236} text={state.turn ? 'vue de dessus : une plaque très légère, deux fils' : 'les deux fils sont sur la même droite'} color={INK} fs={9.2} />
            </g>
          );
        })()}

      {mode === 'flat' && (
        <g>
          <Room />
          <rect x={90} y={170} width={220} height={10} fill="#A16207" />
          <rect x={104} y={180} width={10} height={58} fill="#78350F" />
          <rect x={286} y={180} width={10} height={58} fill="#78350F" />
          <rect x={160} y={110} width={80} height={60} rx={3} fill="#D4A373" stroke="#8B5E34" strokeWidth={1.4} />
          <rect x={194} y={110} width={12} height={60} fill="#E9C58F" opacity={0.8} />
          <Label x={222} y={128} text="2 kg" color={INK} fs={9.2} />
          <line x1={200} y1={86} x2={200} y2={226} stroke={PURPLE} strokeWidth={1} strokeDasharray="5 4" opacity={0.6} />
          <circle cx={200} cy={140} r={2.8} fill={INK} stroke="#FFFFFF" strokeWidth={1} />
          <HaloArrow x={196} y={140} dx={0} dy={60} color={RED} />
          <VecName x={182} y={198} name="P" color={RED} fs={13} />
          <HaloArrow x={204} y={170} dx={0} dy={-60} color={GREEN} />
          <VecName x={218} y={106} name="R" color={GREEN} fs={13} />
          <Label x={200} y={232} text="même droite, même valeur, sens opposés" color={PURPLE} fs={9.2} />
        </g>
      )}

      {mode === 'incline' &&
        (() => {
          const g = slopeGeo(30, 300, sSlide);
          return (
            <g>
              <Room />
              <Slope alphaDeg={30} hyp={300} smooth={state.smooth} />
              <Block x={g.B.x} y={g.B.y} alphaDeg={30} />
              <Label x={100} y={100} text="bloc 500 g" color={INK} fs={9.2} />
              <SlopeForces g={g} P={5} k={12} showR={step !== 'p'} split={step === 'decomp' || step === 'calc'} smooth={state.smooth} />
              <Label x={276} y={222} text={state.smooth ? 'planche savonnée (lisse)' : 'planche rugueuse'} color={state.smooth ? SKY : '#92400E'} fs={9.2} />
            </g>
          );
        })()}

      {mode === 'bowls' && (
        <g>
          <rect x={-3000} y={-3000} width={6400} height={6400} fill="#F1F5F9" />
          <rect x={-3000} y={200} width={6400} height={3000} fill="#D6D3D1" />
          <rect x={-3000} y={200} width={6400} height={3} fill="#A8A29E" />
          <line x1={137.5} y1={70} x2={137.5} y2={198} stroke="#CBD5E1" strokeWidth={1} />
          <line x1={262.5} y1={70} x2={262.5} y2={198} stroke="#CBD5E1" strokeWidth={1} />
          {/* 1 : au fond d'un bol */}
          <g opacity={show >= 1 ? 1 : 0.25}>
            <Label x={75} y={84} text="au fond d’un bol" color={INK} fs={9.2} />
            <path d="M32.9 175.4 A55 55 0 0 0 117.1 175.4" fill="none" stroke="#64748B" strokeWidth={5} strokeLinecap="round" />
            <rect x={63} y={194} width={24} height={6} rx={2} fill="#64748B" />
            <Ball x={75} y={184.5} ghost />
            <Ball x={ball1.x} y={ball1.y} />
            {show >= 1 && <Tag x={75} y={226} text="stable" color={GREEN} fs={10} />}
          </g>
          {/* 2 : sur un bol retourné */}
          {show >= 2 && (
            <g className="sp2-fade">
              <Label x={200} y={84} text="sur un bol retourné" color={INK} fs={9.2} />
              <path d="M160 200 A40 40 0 0 1 240 200 Z" fill="#CBD5E1" stroke="#64748B" strokeWidth={2} />
              <Ball x={200} y={152} ghost />
              <Ball x={ball2.x} y={ball2.y} />
              <Tag x={200} y={226} text="instable" color={RED} fs={10} />
            </g>
          )}
          {/* 3 : sur la table */}
          {show >= 3 && (
            <g className="sp2-fade">
              <Label x={325} y={84} text="sur la table" color={INK} fs={9.2} />
              <Ball x={300} y={192} ghost />
              <Ball x={ball3.x} y={ball3.y} />
              <Tag x={325} y={226} text="indifférent" color={BLUE} fs={10} />
            </g>
          )}
        </g>
      )}

      {mode === 'ruler' && (
        <g>
          <rect x={-3000} y={-3000} width={6400} height={6400} fill="#F1F5F9" />
          <rect x={-3000} y={214} width={6400} height={3000} fill="#D6D3D1" />
          <rect x={-3000} y={214} width={6400} height={3} fill="#A8A29E" />
          {/* la règle pendue par un trou */}
          <rect x={96} y={60} width={48} height={18} rx={3} fill="#CBD5E1" />
          <line x1={120} y1={70} x2={120} y2={208} stroke={GREEN} strokeWidth={1} strokeDasharray="4 4" opacity={0.7} />
          <g transform={`rotate(${rulerDeg} 120 70)`}>
            <rect x={113} y={62} width={14} height={130} rx={2} fill="#FBBF24" stroke="#B45309" strokeWidth={1.2} />
            {Array.from({ length: 12 }, (_, k) => (
              <line key={k} x1={113} y1={74 + k * 10} x2={k % 2 ? 117 : 120} y2={74 + k * 10} stroke="#92400E" strokeWidth={0.8} />
            ))}
            <circle cx={120} cy={125} r={2.8} fill={INK} stroke="#FFFFFF" strokeWidth={1} />
            <text x={132} y={128} fontSize={9.2} fontWeight={900} fill={INK}>
              G
            </text>
          </g>
          <circle cx={120} cy={70} r={3.2} fill="#475569" stroke="#FFFFFF" strokeWidth={1} />
          <Label x={120} y={52} text="la règle pendue par un trou" color={INK} fs={9.2} />
          <Tag x={120} y={238} text="G dessous : stable" color={GREEN} fs={9.5} />
          {/* le crayon sur sa pointe */}
          <g transform={`rotate(${pencilDeg} 290 214)`}>
            <path d="M285 206 L290 214 L295 206 Z" fill="#FDE68A" stroke="#A16207" strokeWidth={0.8} />
            <rect x={285} y={114} width={10} height={92} fill="#FACC15" stroke="#A16207" strokeWidth={0.8} />
            <rect x={285} y={104} width={10} height={10} rx={2} fill="#F472B6" />
            <circle cx={290} cy={159} r={2.6} fill={INK} stroke="#FFFFFF" strokeWidth={1} />
            <text x={300} y={162} fontSize={9.2} fontWeight={900} fill={INK}>
              G
            </text>
          </g>
          <Label x={290} y={88} text="le crayon debout sur sa pointe" color={INK} fs={9.2} />
          <Tag x={290} y={238} text="G dessus : instable" color={RED} fs={9.5} />
        </g>
      )}

      {mode === 'lab' &&
        (() => {
          const g = slopeGeo(la, 260, (Y0 - 165) / Math.sin(labRad));
          return (
            <g>
              <Room />
              <Slope alphaDeg={la} hyp={260} />
              <Block x={g.B.x} y={g.B.y} alphaDeg={la} />
              <SlopeForces g={g} P={labP} k={16} showR split />
              <Label x={330} y={226} text={`bloc ${lm} g`} color={INK} fs={9.2} />
            </g>
          );
        })()}

      {state.card && <TopCard parts={cardParts(state.card)} />}
      {state.card === 'calc' && <TopCard parts={[T('Rₙ = P × cos 30° = 5,0 × 0,866 = '), T('4,33 N', BLUE)]} y={46} />}
    </StageShell>
  );
};
