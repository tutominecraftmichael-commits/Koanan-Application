/**
 * Mouvement d'une particule chargée dans un champ électrique uniforme (Tle C/D, leçon 4 « Mouvements dans les champs
 * g et E uniformes », mini-leçon 5). Fait avec le kit partagé (parts/kit.tsx). Décors :
 *  - « tube » : le tube d'un oscilloscope sur la paillasse : canon à électrons, deux plaques de déviation (ℓ = 5 cm,
 *    d = 2 cm), écran qui s'allume ; la tension U se branche (ou s'inverse) en direct et le faisceau se courbe ;
 *  - « zoom » : entre les plaques, dans le vide : champ E uniforme (de + vers −), un électron qui passe, la force
 *    F = q·E opposée à E, repère (O, x, y), arc de parabole puis ligne droite après la sortie, mesures ;
 *  - « compare » : le ballon (a = g) à côté de l'électron (a = (q/m)·E) : la même histoire ;
 *  - « lab » : l'élève règle U (−200 à 200 V) et v₀ (1 à 3 × 10⁷ m/s) ; trop dévié, l'électron touche la plaque.
 * Physique : e = 1,6 × 10⁻¹⁹ C, m = 9,1 × 10⁻³¹ kg ; yM = e·U·ℓ² / (2m·d·v₀²) (6,5 mm pour 100 V et 1,30 × 10⁷ m/s).
 */
import React, { useState } from 'react';
import type { StageProps } from '../types';
import { Arrow, Label, LabPanel, RecapCard, StageShell, Tag, TopCard, VecName } from '../parts/kit';
import { COL, T, fmt, ramp, useSceneClock, type Part } from '../parts/kitBase';

type CardKey =
  | 'E'
  | 'F'
  | 'F2'
  | 'P'
  | 'Fval'
  | 'tci'
  | 'analog'
  | 'eqx'
  | 'eqy'
  | 't'
  | 'yx'
  | 'exit'
  | 'ex-E'
  | 'ex-a'
  | 'ex-t'
  | 'ex-y'
  | 'flip'
  | 'sens'
  | 'sens2';

export interface ElectronState {
  mode: 'tube' | 'zoom' | 'compare' | 'lab';
  /** tube : les plaques sont là ; volts = tension finale (la scène la monte depuis from, 0 par défaut). */
  plates?: boolean;
  volts?: number;
  from?: number;
  /** tube : noms des parties (canon, plaques, écran). */
  names?: boolean;
  /** zoom : les lignes du champ E, l'électron qui passe et sa force, le repère, la trace, la sortie, les mesures. */
  field?: boolean;
  electron?: boolean;
  force?: boolean;
  frame?: boolean;
  path?: boolean;
  exit?: boolean;
  values?: boolean;
  card?: CardKey;
  card2?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, purple: PURPLE, red: RED, ink: INK } = COL;
const CYAN = '#22D3EE';
const FIELD = '#A78BFA';

/* ------------------------------------------------------------------ Physique */

const Q_E = 1.6e-19;
const M_E = 9.1e-31;
const L_PL = 0.05;
const D_PL = 0.02;
/** Déplacement à la sortie des plaques (m), compté vers la plaque du haut quand U > 0 (plaque du haut +). */
const yExit = (u: number, v0: number) => (Q_E * u * L_PL * L_PL) / (2 * M_E * D_PL * v0 * v0);

/**
 * Trajet du faisceau : tout droit jusqu'aux plaques (x0 → a), arc de parabole entre les plaques (a → b), puis la
 * tangente à la sortie jusqu'à xEnd. ym = déplacement à la sortie en pixels (vers le haut si > 0), half = demi-écart.
 */
const beam = (x0: number, a: number, b: number, xEnd: number, cy: number, ym: number, half: number) => {
  const hit = Math.abs(ym) > half;
  const xStop = hit ? a + (b - a) * Math.sqrt(half / Math.abs(ym)) : b;
  const pts: [number, number][] = [[x0, cy]];
  for (let k = 0; k <= 30; k++) {
    const x = a + ((xStop - a) * k) / 30;
    pts.push([x, cy - ym * ((x - a) / (b - a)) ** 2]);
  }
  let endY = cy - ym;
  if (!hit) {
    const slope = (2 * ym) / (b - a);
    endY = cy - ym - slope * (xEnd - b);
    pts.push([xEnd, endY]);
  }
  const d = pts.map(([x, y], k) => `${k ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  return { d, hit, xStop, endY };
};

/* ------------------------------------------------------------------ Géométrie */

/** Tube : 18 px par cm. */
const TB = { gun: 84, a: 135, b: 225, screen: 343, cy: 135, half: 18, px: 1800 };
/** Zoom : 56 px par cm. */
const ZM = { a: 60, b: 340, cy: 135, half: 56, px: 5600, top: 79, bot: 191 };
const V0 = 1.3e7;
const YM_100 = yExit(100, V0);

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'E':
      return [T('champ uniforme, de + vers − :  '), T('E = U / d', PURPLE)];
    case 'F':
      return [T('F = q·E', ORANGE), T(' ,  avec  '), T('q = −e < 0', BLUE)];
    case 'F2':
      return [T('F est '), T('opposée à E', ORANGE), T(' : vers la plaque +')];
    case 'P':
      return [T('poids  P = m·g ≈ '), T('9 × 10⁻³⁰ N', '#64748B')];
    case 'Fval':
      return [T('force  F = e·E ≈ '), T('8 × 10⁻¹⁶ N', ORANGE)];
    case 'tci':
      return [T('m·a = q·E  →  '), T('a = ', GREEN), { frac: ['q', 'm'], c: GREEN }, T('·E', GREEN)];
    case 'analog':
      return [T('ballon : '), T('a = g', BLUE), T('     électron : '), T('a = (q/m)·E', GREEN)];
    case 'eqx':
      return [T('x = '), T('v₀', BLUE), T('·t')];
    case 'eqy':
      return [T('y = ½·a·t²,  avec  a = '), { frac: ['e·E', 'm'], c: GREEN }];
    case 't':
      return [T('t = ', PURPLE), { frac: ['x', 'v₀'], cd: BLUE }];
    case 'yx':
      return [T('y = '), { frac: ['e·E', '2m·v₀²'], c: GREEN }, T('·x²  : une parabole')];
    case 'exit':
      return [T('hors des plaques : '), T('aucune force', RED), T(' → tout droit')];
    case 'ex-E':
      return [T('E = '), { frac: ['U', 'd'] }, T(' = '), { frac: ['100 V', '0,02 m'] }, T(' = '), T('5 000 V/m', PURPLE)];
    case 'ex-a':
      return [T('a = '), { frac: ['e·E', 'm'] }, T(' = '), { frac: ['1,6 × 10⁻¹⁹ × 5 000', '9,1 × 10⁻³¹'] }, T(' ≈ '), T('8,8 × 10¹⁴ m/s²', GREEN)];
    case 'ex-t':
      return [T('t = '), { frac: ['ℓ', 'v₀'] }, T(' = '), { frac: ['0,05 m', '1,30 × 10⁷ m/s'] }, T(' ≈ '), T('3,8 ns', BLUE)];
    case 'ex-y':
      return [T('yM = ½·a·t² ≈ '), T('6,5 mm', ORANGE)];
    case 'flip':
      return [T('tension inversée : '), T('E change de sens', PURPLE)];
    case 'sens':
      return [T('électron (q < 0) : dévié à l’'), T('opposé de E', ORANGE)];
    case 'sens2':
      return [T('charge positive : déviée '), T('dans le sens de E', RED)];
  }
};
const hasFrac = (card: CardKey) => cardParts(card).some((p) => 'frac' in p);

/* ------------------------------------------------------------------ Dessins */

const Lab: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="el-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#F8FAFC" />
        <stop offset="1" stopColor="#E2E8F0" />
      </linearGradient>
    </defs>
    <rect x={-3000} y={-3000} width={6400} height={3222} fill="url(#el-wall)" />
    <rect x={-3000} y={222} width={6400} height={3000} fill="#CBD5E1" />
    <rect x={-3000} y={222} width={6400} height={3} fill="#94A3B8" />
  </g>
);

/** Plaque du haut / du bas, avec ses signes. */
const Plate: React.FC<{ x0: number; x1: number; y: number; h: number; plus: boolean; signs: number; fs?: number }> = ({ x0, x1, y, h, plus, signs, fs = 9 }) => (
  <g>
    <rect x={x0} y={y} width={x1 - x0} height={h} rx={1.5} fill={plus ? '#FCA5A5' : '#93C5FD'} stroke={plus ? RED : BLUE} strokeWidth={1.2} />
    {Array.from({ length: signs }, (_, k) => (
      <text key={k} x={x0 + ((k + 0.5) * (x1 - x0)) / signs} y={y + h / 2 + fs * 0.36} fontSize={fs} fontWeight={900} fill={plus ? '#991B1B' : '#1E3A8A'} textAnchor="middle">
        {plus ? '+' : '−'}
      </text>
    ))}
  </g>
);

/** Le tube de l'oscilloscope (verre, canon, écran). */
const Tube: React.FC<{ names?: boolean }> = ({ names }) => (
  <g>
    <rect x={44} y={158} width={14} height={64} rx={3} fill="#94A3B8" />
    <rect x={292} y={196} width={14} height={26} rx={3} fill="#94A3B8" />
    <rect x={36} y={218} width={30} height={5} rx={2} fill="#64748B" />
    <rect x={284} y={218} width={30} height={5} rx={2} fill="#64748B" />
    <path d="M14 112 L110 112 L330 60 Q352 62 354 135 Q352 208 330 210 L110 158 L14 158 Q6 158 6 135 Q6 112 14 112 Z" fill="#E0F2FE" fillOpacity={0.55} stroke="#38BDF8" strokeWidth={1.6} />
    <path d="M18 117 L108 117 L326 67" fill="none" stroke="#FFFFFF" strokeWidth={2} opacity={0.7} strokeLinecap="round" />
    {/* écran fluorescent, gradué */}
    <ellipse cx={343} cy={135} rx={7} ry={72} fill="#DCFCE7" stroke="#4ADE80" strokeWidth={1.4} />
    {Array.from({ length: 11 }, (_, k) => (
      <line key={k} x1={339} y1={75 + k * 12} x2={347} y2={75 + k * 12} stroke="#16A34A" strokeWidth={0.6} opacity={0.6} />
    ))}
    {/* canon à électrons : filament chaud, puis l'anode percée */}
    <rect x={18} y={127} width={12} height={16} rx={2} fill="#475569" />
    <path d="M20 131 q2 -3 4 0 t4 0 M20 139 q2 -3 4 0 t4 0" stroke="#F97316" strokeWidth={1.6} fill="none" />
    <circle cx={24} cy={135} r={9} fill="#FB923C" opacity={0.25} />
    <rect x={52} y={124} width={30} height={9} rx={2} fill="#94A3B8" />
    <rect x={52} y={137} width={30} height={9} rx={2} fill="#94A3B8" />
    {names && (
      <g className="sp2-fade">
        <Label x={50} y={102} text="canon à électrons" color={INK} fs={9.2} />
        <Label x={343} y={50} text="écran" color={GREEN} fs={9.5} />
      </g>
    )}
  </g>
);

const Spot: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    <defs>
      <radialGradient id="el-spot">
        <stop offset="0" stopColor="#F0FDF4" />
        <stop offset="0.35" stopColor="#4ADE80" />
        <stop offset="1" stopColor="#4ADE80" stopOpacity={0} />
      </radialGradient>
    </defs>
    <circle cx={x} cy={y} r={11} fill="url(#el-spot)" />
  </g>
);

/** Faisceau lumineux, avec des électrons qui y défilent. */
const Beam: React.FC<{ d: string; e: number; still?: boolean }> = ({ d, e, still }) => (
  <g>
    <path d={d} fill="none" stroke={CYAN} strokeWidth={6} opacity={0.22} strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke={CYAN} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke="#FFFFFF" strokeWidth={2.4} strokeDasharray="0.1 11" strokeDashoffset={still ? 0 : -e * 70} strokeLinecap="round" />
  </g>
);

const Electron: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 6.5 }) => (
  <g>
    <circle cx={x} cy={y} r={r * 2} fill={CYAN} opacity={0.22} />
    <circle cx={x} cy={y} r={r} fill={CYAN} stroke="#FFFFFF" strokeWidth={1.2} />
    <text x={x} y={y + r * 0.45} fontSize={r * 1.5} fontWeight={900} fill="#0F172A" textAnchor="middle">
      −
    </text>
  </g>
);

/** Double flèche de mesure. */
const Measure: React.FC<{ x1: number; y1: number; x2: number; y2: number; color: string }> = ({ x1, y1, x2, y2, color }) => {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  return (
    <g>
      <Arrow x={mx} y={my} dx={x1 - mx} dy={y1 - my} color={color} w={1.5} />
      <Arrow x={mx} y={my} dx={x2 - mx} dy={y2 - my} color={color} w={1.5} />
    </g>
  );
};

const RecapElectron: React.FC = () => (
  <RecapCard
    title="À retenir : la particule chargée dans E"
    rows={[
      ['Force', 'F = q·E (le poids est négligeable)', ORANGE],
      ['Accélération', 'a = (q/m)·E, constante, comme g', GREEN],
      ['Entre les plaques', 'un arc de parabole (y en x²)', PURPLE],
      ['Après les plaques', 'aucune force : rectiligne uniforme', BLUE],
      ['Sens', 'électron : opposé à E · charge + : sens de E', RED],
    ]}
    formula={[T('y = '), { frac: ['e·E', '2m·v₀²'] }, T('·x²')]}
    notes={[['électron : q = −e'], ['a = (q/m)·E', GREEN]]}
  />
);

/* ------------------------------------------------------------------ Scène */

export const ElectronStage: React.FC<StageProps<ElectronState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<{ scene: number; u: number; v: number; tried: string[] }>({ scene: -1, u: 100, v: 1.3, tried: [] });
  const labOn = lab.scene === sceneIndex;
  const lu = labOn ? lab.u : 100;
  const lv = labOn ? lab.v : 1.3;
  const tried = labOn ? lab.tried.length : 0;
  const setLabValue = (u: number, v: number) => {
    const set = new Set(labOn ? lab.tried : []);
    if (!(u === 100 && Math.abs(v - 1.3) < 1e-9)) set.add(`${u}|${v.toFixed(1)}`);
    setLab({ scene: sceneIndex, u, v, tried: [...set] });
    if (set.size >= 3 && markDone()) onInteractiveDone();
  };

  const mode = state.mode;

  /* -------- tube : la tension monte (ou s'inverse) entre 1 s et 3 s -------- */
  const target = state.volts ?? 0;
  const startV = state.from ?? 0;
  const volts = still ? target : startV + (target - startV) * ramp(e, 1.0, 3.0);

  /* -------- zoom : un électron qui passe, en boucle (4 s) -------- */
  const loopX = still ? 145 : -14 + 118 * (Math.max(0, e - 0.3) % 4);
  const zYm = YM_100 * ZM.px;
  const zBeam = beam(-20, ZM.a, ZM.b, 420, ZM.cy, zYm, ZM.half);
  const zy = (x: number) => (x < ZM.a ? ZM.cy : x <= ZM.b ? ZM.cy - zYm * ((x - ZM.a) / (ZM.b - ZM.a)) ** 2 : ZM.cy - zYm - ((2 * zYm) / (ZM.b - ZM.a)) * (x - ZM.b));
  const inPlates = loopX >= ZM.a && loopX <= ZM.b;

  /* -------- lab -------- */
  const labYm = yExit(lu, lv * 1e7);
  const controls = interactive && mode === 'lab' && (
    <LabPanel
      fill={fill}
      title="Règle la tension U et la vitesse v₀ des électrons"
      sliders={[
        { key: 'u', name: 'U', value: lu, min: -200, max: 200, step: 25, unit: 'V', tone: 'purple', aria: 'Tension entre les plaques' },
        { key: 'v', name: 'v₀', value: lv, min: 1, max: 3, step: 0.1, unit: '× 10⁷ m/s', tone: 'blue', aria: 'Vitesse des électrons' },
      ]}
      onSlide={(key, v) => (key === 'u' ? setLabValue(v, lv) : setLabValue(lu, Math.round(v * 10) / 10))}
      result={
        Math.abs(labYm) > D_PL / 2
          ? 'Il touche la plaque ! Baisse U, ou envoie-le plus vite.'
          : lu === 0
            ? 'U = 0 : pas de champ, il va tout droit.'
            : `À la sortie : yM ≈ ${fmt(Math.abs(labYm) * 1000, 1)} mm, ${labYm > 0 ? 'vers le haut' : 'vers le bas'}`
      }
      hint={tried >= 3 ? 'Bravo ! Plus U est grand, plus il dévie ; plus il va vite, moins il dévie.' : `Essaie 3 réglages (${tried}/3) : monte U, inverse-la, change v₀.`}
    />
  );

  const card1H = state.card ? (hasFrac(state.card) ? 50 : 38) : 0;

  const tubeView = (u: number, v0: number, showPlates: boolean) => {
    const ym = showPlates ? yExit(u, v0) * TB.px : 0;
    const bm = beam(TB.gun, TB.a, TB.b, TB.screen, TB.cy, ym, TB.half);
    const topPlus = u >= 0;
    return (
      <g>
        <Lab />
        <Tube names={state.names} />
        {showPlates && (
          <g className="sp2-fade">
            <line x1={180} y1={112} x2={180} y2={96} stroke="#475569" strokeWidth={1.4} />
            <line x1={180} y1={158} x2={180} y2={174} stroke="#475569" strokeWidth={1.4} />
            <circle cx={180} cy={94} r={4} fill={topPlus ? RED : BLUE} stroke="#FFFFFF" strokeWidth={1} />
            <circle cx={180} cy={176} r={4} fill={topPlus ? BLUE : RED} stroke="#FFFFFF" strokeWidth={1} />
            <Plate x0={TB.a} x1={TB.b} y={111} h={6} plus={topPlus} signs={6} fs={9.2} />
            <Plate x0={TB.a} x1={TB.b} y={153} h={6} plus={!topPlus} signs={6} fs={9.2} />
            <Label x={192} y={98} text={`U = ${fmt(Math.abs(u), 0)} V`} color={PURPLE} fs={9.5} anchor="start" />
            {state.names && <Label x={180} y={200} text="plaques de déviation" color={INK} fs={9.2} />}
          </g>
        )}
        <Beam d={bm.d} e={e} still={still} />
        {bm.hit ? (
          <g>
            <circle cx={bm.xStop} cy={bm.endY} r={6} fill="#FDE68A" opacity={0.9} className="sp2-pulse" />
            <Tag x={bm.xStop} y={ym > 0 ? 72 : 198} text="il touche la plaque !" color={RED} fs={9} />
          </g>
        ) : (
          <Spot x={TB.screen - 1} y={bm.endY} />
        )}
      </g>
    );
  };

  return (
    <StageShell label="Électrons déviés entre deux plaques" fill={fill} still={still} bg={mode === 'zoom' ? '#0B1220' : '#F1F5F9'} controls={controls} controlsHost={controlsHost} overlay={state.overlay === 'recap' ? <RecapElectron /> : undefined}>
      {mode === 'tube' && tubeView(state.plates ? volts : 0, V0, !!state.plates)}

      {mode === 'lab' && tubeView(lu, lv * 1e7, true)}

      {mode === 'zoom' && (
        <g>
          <defs>
            <radialGradient id="el-vide" cx="0.5" cy="0.45" r="0.7">
              <stop offset="0" stopColor="#1E293B" />
              <stop offset="1" stopColor="#0B1220" />
            </radialGradient>
          </defs>
          <rect x={-3000} y={-3000} width={6400} height={6400} fill="url(#el-vide)" />
          <Plate x0={ZM.a} x1={ZM.b} y={ZM.top - 9} h={9} plus signs={8} fs={10} />
          <Plate x0={ZM.a} x1={ZM.b} y={ZM.bot} h={9} plus={false} signs={8} fs={10} />
          {state.field && (
            <g className="sp2-fade">
              {Array.from({ length: 7 }, (_, k) => (
                <Arrow key={k} x={85 + k * 40} y={ZM.top + 6} dx={0} dy={ZM.bot - ZM.top - 14} color={FIELD} w={1.4} />
              ))}
              <VecName x={305} y={170} name="E" color={FIELD} fs={14} />
            </g>
          )}
          {state.frame && (
            <g className="sp2-fade">
              <line x1={ZM.a - 30} y1={ZM.cy} x2={396} y2={ZM.cy} stroke="#CBD5E1" strokeWidth={1} strokeDasharray="4 4" />
              <Arrow x={ZM.a} y={ZM.cy + 14} dx={0} dy={-(ZM.cy + 14 - (ZM.top + 8))} color="#E2E8F0" w={1.4} />
              <text x={ZM.a + 8} y={ZM.top + 20} fontSize={11} fontWeight={900} fill="#E2E8F0">
                y
              </text>
              <text x={394} y={ZM.cy + 16} fontSize={11} fontWeight={900} fill="#E2E8F0" textAnchor="end">
                x
              </text>
              <Label x={ZM.a - 10} y={ZM.cy + 18} text="O" color={INK} fs={9.5} />
              <Arrow x={ZM.a} y={ZM.cy} dx={44} dy={0} color="#60A5FA" w={2.6} />
              <VecName x={ZM.a + 30} y={ZM.cy - 8} name="v" idx="0" color="#93C5FD" fs={13} />
            </g>
          )}
          {state.path && (
            <path
              d={state.exit ? zBeam.d : beam(-20, ZM.a, ZM.b, ZM.b, ZM.cy, zYm, ZM.half).d}
              fill="none"
              stroke={CYAN}
              strokeWidth={2}
              strokeDasharray={state.exit ? undefined : '6 4'}
              opacity={0.85}
              className="sp2-fade"
            />
          )}
          {state.path && <Label x={275} y={zy(275) - 13} text="arc de parabole" color={PURPLE} fs={9.5} />}
          {state.exit && (
            <g className="sp2-fade">
              <Label x={366} y={ZM.top - 18} text="tout droit" color={BLUE} fs={9.5} />
              <line x1={ZM.b} y1={ZM.top - 12} x2={ZM.b} y2={ZM.bot + 12} stroke="#64748B" strokeWidth={1} strokeDasharray="3 3" />
            </g>
          )}
          {state.values && (
            <g className="sp2-fade">
              <Measure x1={36} y1={ZM.top} x2={36} y2={ZM.bot} color="#FDE68A" />
              <Label x={30} y={ZM.bot + 26} text="d = 2 cm" color={INK} fs={9.2} />
              <Measure x1={ZM.a} y1={ZM.bot + 20} x2={ZM.b} y2={ZM.bot + 20} color="#FDE68A" />
              <Label x={200} y={ZM.bot + 38} text="ℓ = 5 cm" color={INK} fs={9.2} />
              <Measure x1={352} y1={ZM.cy} x2={352} y2={ZM.cy - zYm} color={ORANGE} />
              <Label x={358} y={ZM.cy - zYm / 2 + 4} text="yM" color={ORANGE} fs={9.5} anchor="start" />
            </g>
          )}
          {state.electron && (
            <g>
              {state.force && inPlates && (
                <g>
                  <Arrow x={loopX} y={zy(loopX) - 8} dx={0} dy={-32} color={ORANGE} w={3} />
                  <VecName x={loopX + 10} y={zy(loopX) - 24} name="F" color={ORANGE} fs={13} />
                </g>
              )}
              {state.force && !inPlates && loopX > ZM.b && <Label x={loopX} y={zy(loopX) + 24} text="F = 0" color={BLUE} fs={9} />}
              <Electron x={loopX} y={zy(loopX)} />
            </g>
          )}
        </g>
      )}

      {mode === 'compare' && (
        <g>
          <rect x={-3000} y={-3000} width={6400} height={6400} fill="#F1F5F9" />
          {/* le ballon */}
          <rect x={10} y={52} width={186} height={186} rx={16} fill="#E0F2FE" stroke="#BAE6FD" />
          <rect x={10} y={196} width={186} height={42} fill="#4ADE80" opacity={0.85} />
          <text x={103} y={74} fontSize={12} fontWeight={900} fill={INK} textAnchor="middle">
            le ballon
          </text>
          <path d={Array.from({ length: 31 }, (_, k) => { const x = 26 + k * 5; const u = (x - 26) / 150; return `${k ? 'L' : 'M'}${x} ${(196 - 4 * 70 * u * (1 - u)).toFixed(1)}`; }).join(' ')} fill="none" stroke={PURPLE} strokeWidth={2.4} />
          <circle cx={101} cy={126} r={6} fill="#FFFFFF" stroke={INK} strokeWidth={1} />
          <Arrow x={101} y={134} dx={0} dy={34} color={BLUE} w={2.8} />
          <Label x={140} y={160} text="a = g" color={BLUE} fs={10.5} />
          {/* l'électron */}
          <rect x={204} y={52} width={186} height={186} rx={16} fill="#0B1220" />
          <text x={297} y={74} fontSize={12} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
            l’électron
          </text>
          <Plate x0={236} x1={376} y={92} h={7} plus signs={6} fs={8.7} />
          <Plate x0={236} x1={376} y={204} h={7} plus={false} signs={6} fs={8.7} />
          <g opacity={0.5}>
            {[252, 290, 364].map((x) => (
              <Arrow key={x} x={x} y={104} dx={0} dy={94} color={FIELD} w={1.3} />
            ))}
          </g>
          <path d={Array.from({ length: 31 }, (_, k) => { const x = 214 + k * (162 / 30); const u = Math.max(0, (x - 236) / 140); return `${k ? 'L' : 'M'}${x.toFixed(1)} ${(152 - 44 * u * u).toFixed(1)}`; }).join(' ')} fill="none" stroke={CYAN} strokeWidth={2.4} />
          <Electron x={330} y={152 - 44 * ((330 - 236) / 140) ** 2} r={5} />
          <Arrow x={330} y={152 - 44 * ((330 - 236) / 140) ** 2 - 7} dx={0} dy={-30} color={GREEN} w={2.8} />
          <Label x={300} y={190} text="a = (q/m)·E" color={GREEN} fs={10.5} />
        </g>
      )}

      {state.card && <TopCard parts={cardParts(state.card)} />}
      {/* zoom : les plaques prennent la hauteur, la 2e carte passe sous la plaque du bas (sous les mesures s'il y en a) */}
      {state.card2 && <TopCard parts={cardParts(state.card2)} y={mode === 'zoom' ? (state.values ? 240 : ZM.bot + 17) : 4 + card1H + 4} />}
    </StageShell>
  );
};
