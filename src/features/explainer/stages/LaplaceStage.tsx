/**
 * Mise en évidence de la force de Laplace (Tle C/D, leçon 8 « Loi de Laplace », mini-leçon 1). Fait avec le kit
 * partagé (parts/kit.tsx). Décors :
 *  - « tige » : la tige de Laplace : une tige de cuivre OA mobile autour de O, son bout A dans un bain de mercure,
 *    entre les branches d'un aimant en U (B perpendiculaire à l'écran : ⊗ ou ⊙) ; générateur, interrupteur K,
 *    courant qui circule (points jaunes) ; à t = 1 s on fait la manipulation (fermer K, échanger les bornes, retourner
 *    l'aimant, l'enlever, changer I) et la tige oscille un peu avant de se stabiliser ;
 *  - « rails » : les rails de Laplace vus de dessus : la barre de cuivre roule, plus vite si I est plus grand ;
 *  - « lab » : la tige, avec les boutons de l'élève.
 * Sens : courant de O vers A et B entrant ⇒ F = I·ℓ ∧ B vers la droite (le cas de départ).
 */
import React, { useState } from 'react';
import type { StageProps } from '../types';
import { Arrow, Label, LabPanel, RecapCard, StageShell, Tag, TopCard, VecName } from '../parts/kit';
import { COL, T, ramp, useSceneClock, type Part } from '../parts/kitBase';

type CardKey = 'champ' | 'def' | 'invI' | 'invB' | 'both' | 'noB' | 'noI' | 'grow' | 'cond' | 'rails' | 'vite';

interface Cfg {
  closed: boolean;
  swapI: boolean;
  flipB: boolean;
  noMagnet: boolean;
  amps: number;
}

export interface LaplaceState {
  mode: 'tige' | 'rails' | 'lab';
  names?: boolean;
  /** tige : cacher le champ (début). */
  hideB?: boolean;
  closed?: boolean;
  swapI?: boolean;
  flipB?: boolean;
  noMagnet?: boolean;
  amps?: number;
  /** tige : réglage avant la manipulation faite à t = 1 s. */
  from?: Partial<Cfg>;
  showF?: boolean;
  /** rails : une barre fantôme avec cette intensité. */
  ghostAmps?: number;
  card?: CardKey;
  card2?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, purple: PURPLE, red: RED, ink: INK, amber: AMBER } = COL;
const COPPER = '#B45309';
const WIRE = '#334155';

/* ------------------------------------------------------------------ Physique (qualitative) */

const TH_MAX = 16;
const T0 = 1;
const thetaOf = (c: Cfg) => (c.closed && !c.noMagnet && c.amps > 0 ? (c.swapI ? -1 : 1) * (c.flipB ? -1 : 1) * TH_MAX * (c.amps / 5) : 0);
/** La tige passe de th0 à th1 en oscillant un peu (amortie par le mercure). */
const swing = (t: number, th0: number, th1: number) => (t <= 0 ? th0 : th1 + (th0 - th1) * Math.exp(-t / 0.55) * Math.cos((2 * Math.PI * t) / 0.95));
const smooth = (r: number) => r * r * (3 - 2 * r);
const rad = (deg: number) => (deg * Math.PI) / 180;

/* ------------------------------------------------------------------ Géométrie de la tige */

const O = { x: 200, y: 62 };
const L_ROD = 140;
const D_F = 92;
/** Rails (vue de dessus) : rail du haut, rail du bas. */
const RT = 112;
const RB = 176;
const rodPt = (d: number, th: number) => ({ x: O.x + d * Math.sin(rad(th)), y: O.y + d * Math.cos(rad(th)) });

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'champ':
      return [T('B', PURPLE), T(' entre dans l’écran :  '), T('⊗', PURPLE)];
    case 'def':
      return [T('force de Laplace', ORANGE), T(' : un courant '), T('I', AMBER), T(' dans un champ '), T('B', PURPLE)];
    case 'invI':
      return [T('on inverse '), T('I', AMBER), T('  →  '), T('la force change de sens', ORANGE)];
    case 'invB':
      return [T('on retourne l’aimant ('), T('B', PURPLE), T(')  →  '), T('autre sens', ORANGE)];
    case 'both':
      return [T('I', AMBER), T(' et '), T('B', PURPLE), T(' inversés  →  '), T('même sens', BLUE)];
    case 'noB':
      return [T('B = 0', PURPLE), T('  →  '), T('aucune force', RED)];
    case 'noI':
      return [T('I = 0', AMBER), T('  →  '), T('aucune force', RED)];
    case 'grow':
      return [T('plus de '), T('I', AMBER), T(' (ou de '), T('B', PURPLE), T(')  →  '), T('force plus grande', ORANGE)];
    case 'cond':
      return [T('force de Laplace  ⟺  '), T('I ≠ 0', AMBER), T('  et  '), T('B ≠ 0', PURPLE)];
    case 'rails':
      return [T('la barre roule : elle subit une '), T('force', ORANGE)];
    case 'vite':
      return [T('4 A au lieu de 2 A  →  '), T('plus vite', GREEN)];
  }
};
const hasFrac = (card: CardKey) => cardParts(card).some((p) => 'frac' in p);

/* ------------------------------------------------------------------ Dessins */

const Room: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="lp-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#F8FAFC" />
        <stop offset="1" stopColor="#E2E8F0" />
      </linearGradient>
      <linearGradient id="lp-hg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#F1F5F9" />
        <stop offset="1" stopColor="#94A3B8" />
      </linearGradient>
      <linearGradient id="lp-cu" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#F59E0B" />
        <stop offset="0.5" stopColor="#FCD34D" />
        <stop offset="1" stopColor="#B45309" />
      </linearGradient>
    </defs>
    <rect x={-3000} y={-3000} width={6400} height={3226} fill="url(#lp-wall)" />
    <rect x={-3000} y={226} width={6400} height={3000} fill="#D9C4A3" />
    <rect x={-3000} y={226} width={6400} height={2.5} fill="#B08D62" />
  </g>
);

/** Symbole du champ perpendiculaire à l'écran : ⊗ (entrant) ou ⊙ (sortant). */
export const FieldSym: React.FC<{ x: number; y: number; out?: boolean; r?: number }> = ({ x, y, out, r = 4.2 }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#FFFFFF" fillOpacity={0.85} stroke={PURPLE} strokeWidth={1.2} />
    {out ? (
      <circle cx={x} cy={y} r={1.3} fill={PURPLE} />
    ) : (
      <path d={`M${x - r * 0.62} ${y - r * 0.62} L${x + r * 0.62} ${y + r * 0.62} M${x + r * 0.62} ${y - r * 0.62} L${x - r * 0.62} ${y + r * 0.62}`} stroke={PURPLE} strokeWidth={1.2} />
    )}
  </g>
);

/** Points jaunes qui avancent le long d'un trajet (le courant). */
export const CurrentDots: React.FC<{ pts: { x: number; y: number }[]; t: number; speed: number }> = ({ pts, t, speed }) => {
  const seg: number[] = [];
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    const l = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    seg.push(l);
    total += l;
  }
  const step = 15;
  const n = Math.floor(total / step);
  const dots: { x: number; y: number }[] = [];
  for (let k = 0; k < n; k++) {
    let s = (((k * step + t * speed) % total) + total) % total;
    let i = 0;
    while (i < seg.length - 1 && s > seg[i]) s -= seg[i++];
    const f = seg[i] ? s / seg[i] : 0;
    dots.push({ x: pts[i].x + (pts[i + 1].x - pts[i].x) * f, y: pts[i].y + (pts[i + 1].y - pts[i].y) * f });
  }
  return (
    <g>
      {dots.map((d, k) => (
        <circle key={k} cx={d.x} cy={d.y} r={2.3} fill="#FACC15" stroke="#854D0E" strokeWidth={0.8} />
      ))}
    </g>
  );
};

const POLE_N = { c: '#EF4444', s: '#B91C1C', n: 'N' };
const POLE_S = { c: '#3B82F6', s: '#1D4ED8', n: 'S' };

/** L'aimant en U vu de biais, partie du fond : branche du fond, courbure, ⊗ ou ⊙ dans l'entrefer. La tige passe devant. */
const MagnetBack: React.FC<{ flip: boolean; off: number; showB: boolean }> = ({ flip, off, showB }) => {
  if (off >= 1) return null;
  const back = flip ? POLE_N : POLE_S;
  return (
    <g transform={`translate(${off * 170} 0)`} opacity={1 - off}>
      <path d="M284 136 C334 136, 326 164, 262 164" fill="none" stroke="#475569" strokeWidth={27} />
      <rect x={150} y={122} width={140} height={28} rx={3} fill={back.c} stroke={back.s} strokeWidth={1.2} />
      <rect x={153} y={124} width={134} height={4} rx={2} fill="#FFFFFF" opacity={0.3} />
      <text x={166} y={141} fontSize={11} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
        {back.n}
      </text>
      {showB && (
        <g>
          {[184, 208, 232, 256].map((x) =>
            [139, 164].map((y) => <FieldSym key={`${x}-${y}`} x={x} y={y} out={flip} />),
          )}
        </g>
      )}
    </g>
  );
};

/** Partie de devant : la branche de devant, transparente, par-dessus la tige. */
const MagnetFront: React.FC<{ flip: boolean; off: number }> = ({ flip, off }) => {
  if (off >= 1) return null;
  const front = flip ? POLE_S : POLE_N;
  return (
    <g transform={`translate(${off * 170} 0)`} opacity={1 - off}>
      <rect x={126} y={150} width={140} height={28} rx={3} fill={front.c} fillOpacity={0.45} stroke={front.s} strokeWidth={1.2} />
      <text x={140} y={169} fontSize={11} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
        {front.n}
      </text>
    </g>
  );
};

/** Le nom du vecteur F (flèche au-dessus), sur une petite pastille blanche pour rester lisible sur l'aimant. */
const FName: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    <rect x={x - 9} y={y - 18} width={18} height={22} rx={5} fill="#FFFFFF" opacity={0.92} />
    <VecName x={x} y={y} name="F" color={ORANGE} fs={13} />
  </g>
);

/** La barre de cuivre des rails, vue de dessus. */
const Bar: React.FC<{ x: number; op?: number }> = ({ x, op = 1 }) => (
  <g opacity={op}>
    <rect x={x - 5.5} y={RT - 12} width={11} height={RB - RT + 24} rx={5.5} fill="url(#lp-cu)" stroke={COPPER} strokeWidth={1} />
    <rect x={x - 2} y={RT - 9} width={2.5} height={RB - RT + 18} rx={1.2} fill="#FFFFFF" opacity={0.45} />
  </g>
);

const RecapLaplace: React.FC = () => (
  <RecapCard
    title="À retenir : la force de Laplace"
    rows={[
      ['Il faut', 'un courant I ET un champ B', ORANGE],
      ['Sans I ou sans B', 'aucune force : la tige reste verticale', '#64748B'],
      ['Inverser I ou B', 'la force change de sens', PURPLE],
      ['Inverser I et B', 'même sens qu’au départ', BLUE],
      ['Plus de I (ou de B)', 'une force plus grande', GREEN],
    ]}
    formula={[T('force de Laplace  ⟺  '), T('I ≠ 0', AMBER), T('  et  '), T('B ≠ 0', PURPLE)]}
  />
);

/* ------------------------------------------------------------------ Scène */

const INIT: Cfg = { closed: false, swapI: false, flipB: false, noMagnet: false, amps: 4 };
const cfgKey = (c: Cfg) => `${+c.closed}${+c.swapI}${+c.flipB}${+c.noMagnet}${c.amps}`;

export const LaplaceStage: React.FC<StageProps<LaplaceState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<{ scene: number; cfg: Cfg; th0: number; t0: number; magFrom: boolean; tried: string[] }>({
    scene: -1,
    cfg: INIT,
    th0: 0,
    t0: -100,
    magFrom: false,
    tried: [],
  });
  const mode = state.mode;
  const t = e;
  const labOn = lab.scene === sceneIndex;
  const lcfg = labOn ? lab.cfg : INIT;
  const lth0 = labOn ? lab.th0 : 0;
  const lt0 = labOn ? lab.t0 : -100;
  const lmagFrom = labOn ? lab.magFrom : false;
  const tried = labOn ? lab.tried.length : 0;

  /* -------- réglage du moment, angle de la tige, interrupteur, aimant -------- */
  let cfg: Cfg;
  let th: number;
  let lever: number;
  let magOff: number;
  if (mode === 'lab') {
    cfg = lcfg;
    th = swing(t - lt0, lth0, thetaOf(cfg));
    lever = cfg.closed ? 1 : 0;
    const r = smooth(ramp(t - lt0, 0, 0.6));
    magOff = lmagFrom !== cfg.noMagnet ? (cfg.noMagnet ? r : 1 - r) : cfg.noMagnet ? 1 : 0;
  } else {
    const target: Cfg = { closed: !!state.closed, swapI: !!state.swapI, flipB: !!state.flipB, noMagnet: !!state.noMagnet, amps: state.amps ?? 4 };
    const from: Cfg | null = state.from && !still ? { ...target, ...state.from } : null;
    const tt = t - T0;
    cfg = from && tt < 0 ? from : target;
    // Quand on ferme K, la tige ne part qu'une fois le contact fait (le levier met 0,25 s).
    const delay = from && !from.closed && target.closed ? 0.25 : 0;
    th = from ? swing(tt - delay, thetaOf(from), thetaOf(target)) : thetaOf(target);
    const lv = (c: Cfg) => (c.closed ? 1 : 0);
    lever = from ? lv(from) + (lv(target) - lv(from)) * ramp(tt, 0, 0.25) : lv(target);
    const mg = (c: Cfg) => (c.noMagnet ? 1 : 0);
    magOff = from ? mg(from) + (mg(target) - mg(from)) * smooth(ramp(tt, 0, 0.6)) : mg(target);
  }
  const flowing = lever >= 1;
  const forceNow = thetaOf(cfg);

  const labAct = (next: Cfg) => {
    const set = new Set(labOn ? lab.tried : []);
    if (cfgKey(next) !== cfgKey(INIT)) set.add(cfgKey(next));
    setLab({ scene: sceneIndex, cfg: next, th0: th, t0: t, magFrom: lcfg.noMagnet, tried: [...set] });
    if (set.size >= 3 && markDone()) onInteractiveDone();
  };
  const labTh1 = thetaOf(lcfg);
  const controls = interactive && mode === 'lab' && (
    <LabPanel
      fill={fill}
      title="Fais l’expérience de la tige de Laplace"
      sliders={[{ key: 'i', name: 'I', value: lcfg.amps, min: 1, max: 5, step: 1, unit: 'A', tone: 'orange', aria: 'Intensité du courant' }]}
      onSlide={(_, v) => labAct({ ...lcfg, amps: v })}
      buttons={[
        { key: 'K', label: lcfg.closed ? 'Ouvrir K' : 'Fermer K', active: lcfg.closed },
        { key: 'I', label: 'Inverser le courant', active: lcfg.swapI },
        { key: 'B', label: 'Retourner l’aimant', active: lcfg.flipB },
        { key: 'M', label: lcfg.noMagnet ? 'Remettre l’aimant' : 'Enlever l’aimant', active: lcfg.noMagnet },
      ]}
      onButton={(k) =>
        labAct(
          k === 'K'
            ? { ...lcfg, closed: !lcfg.closed }
            : k === 'I'
              ? { ...lcfg, swapI: !lcfg.swapI }
              : k === 'B'
                ? { ...lcfg, flipB: !lcfg.flipB }
                : { ...lcfg, noMagnet: !lcfg.noMagnet },
        )
      }
      result={
        !lcfg.closed
          ? 'K ouvert : pas de courant, la tige reste verticale.'
          : lcfg.noMagnet
            ? 'Pas d’aimant : pas de champ, la tige reste verticale.'
            : `La tige dévie vers la ${labTh1 > 0 ? 'droite' : 'gauche'} (I = ${lcfg.amps} A).`
      }
      hint={tried >= 3 ? 'Bravo ! Il faut I et B ; inverser l’un des deux change le sens.' : `Essaie 3 réglages (${tried}/3) : ferme K, inverse le courant, retourne l’aimant…`}
    />
  );

  /* -------- la tige de Laplace -------- */
  const tigeView = () => {
    const A = rodPt(L_ROD, th);
    const leverEnd = { x: 36 + 36 * Math.sin(rad(40 * (1 - lever))), y: 152 - 36 * Math.cos(rad(40 * (1 - lever))) };
    const plusLeft = !cfg.swapI;
    const loop = [
      { x: 36, y: 192 },
      { x: 36, y: 116 },
      { x: 36, y: 46 },
      { x: 200, y: 46 },
      { x: O.x, y: O.y },
      { x: A.x, y: A.y },
      { x: 146, y: 204 },
      { x: 146, y: 186 },
      { x: 72, y: 186 },
      { x: 72, y: 192 },
    ];
    const pts = plusLeft ? loop : [...loop].reverse();
    const pI1 = rodPt(34, th);
    const dirI = plusLeft ? 1 : -1;
    const nx = Math.cos(rad(th));
    const ny = -Math.sin(rad(th));
    const pF = rodPt(D_F, th);
    const fSign = Math.sign(forceNow);
    return (
      <g>
        <Room />
        {/* support, bras, axe */}
        <rect x={98} y={220} width={36} height={6} rx={2} fill="#64748B" />
        <rect x={112} y={52} width={8} height={170} rx={2} fill="#94A3B8" stroke="#64748B" strokeWidth={1} />
        <rect x={112} y={52} width={94} height={7} rx={2} fill="#94A3B8" stroke="#64748B" strokeWidth={1} />
        {/* fils */}
        <path d="M36 192 L36 152 M36 116 L36 46 L200 46 L200 58" fill="none" stroke={WIRE} strokeWidth={1.6} />
        <path d="M72 192 L72 186 L146 186 L146 204" fill="none" stroke={WIRE} strokeWidth={1.6} />
        {/* interrupteur K */}
        <circle cx={36} cy={152} r={2.6} fill={WIRE} />
        <circle cx={36} cy={116} r={2.6} fill={WIRE} />
        <line x1={36} y1={152} x2={leverEnd.x} y2={leverEnd.y} stroke="#0F172A" strokeWidth={2.4} strokeLinecap="round" />
        <Label x={20} y={140} text="K" color={INK} fs={10} />
        {/* l'aimant : fond, puis la tige, puis la branche de devant */}
        <MagnetBack flip={cfg.flipB} off={magOff} showB={!state.hideB} />
        <line x1={O.x} y1={O.y} x2={A.x} y2={A.y} stroke={COPPER} strokeWidth={6} strokeLinecap="round" />
        <line x1={O.x} y1={O.y} x2={A.x} y2={A.y} stroke="#F59E0B" strokeWidth={3.6} strokeLinecap="round" />
        <line x1={O.x - nx * 1.2} y1={O.y - ny * 1.2} x2={A.x - nx * 1.2} y2={A.y - ny * 1.2} stroke="#FDE68A" strokeWidth={1.1} strokeLinecap="round" />
        <circle cx={O.x} cy={O.y} r={4.5} fill="#475569" stroke="#FFFFFF" strokeWidth={1.2} />
        <MagnetFront flip={cfg.flipB} off={magOff} />
        {/* bain de mercure */}
        <rect x={138} y={190} width={124} height={26} rx={4} fill="#E2E8F0" fillOpacity={0.6} stroke="#94A3B8" strokeWidth={1.2} />
        <rect x={141} y={194} width={118} height={20} rx={3} fill="url(#lp-hg)" />
        <rect x={146} y={196} width={60} height={2} rx={1} fill="#FFFFFF" opacity={0.7} />
        {/* générateur */}
        <rect x={22} y={192} width={64} height={30} rx={4} fill="#334155" />
        <text x={54} y={214} fontSize={9.2} fontWeight={800} fill="#FFFFFF" textAnchor="middle">
          générateur
        </text>
        {[
          { x: 36, plus: plusLeft },
          { x: 72, plus: !plusLeft },
        ].map((b) => (
          <g key={b.x}>
            <circle cx={b.x} cy={198} r={5} fill={b.plus ? RED : '#0F172A'} stroke="#FFFFFF" strokeWidth={1} />
            <text x={b.x} y={201.2} fontSize={9.2} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
              {b.plus ? '+' : '−'}
            </text>
          </g>
        ))}
        {flowing && <CurrentDots pts={pts} t={t} speed={34 * (cfg.amps / 4)} />}
        {flowing && (
          <g>
            <Arrow x={pI1.x - nx * 11} y={pI1.y - ny * 11} dx={dirI * 26 * Math.sin(rad(th))} dy={dirI * 26 * Math.cos(rad(th))} color={AMBER} w={2.2} />
            <Label x={pI1.x - nx * 24} y={pI1.y - ny * 24 + 16} text="I" color={AMBER} fs={10} />
          </g>
        )}
        {state.showF && fSign !== 0 && (
          <g className="sp2-fade">
            <Arrow x={pF.x} y={pF.y} dx={fSign * nx * 40} dy={fSign * ny * 40} color="#FFFFFF" w={6.5} />
            <Arrow x={pF.x} y={pF.y} dx={fSign * nx * 40} dy={fSign * ny * 40} color={ORANGE} w={3.2} />
            <FName x={pF.x + fSign * nx * 54} y={pF.y + fSign * ny * 54 + 5} />
          </g>
        )}
        {state.names && (
          <g className="sp2-fade">
            <Label x={212} y={72} text="axe O" color={INK} fs={9.2} anchor="start" />
            <Label x={212} y={106} text="tige de cuivre OA" color={COPPER} fs={9.2} anchor="start" />
            <Label x={300} y={112} text="aimant en U" color={INK} fs={9.2} anchor="start" />
            <Label x={268} y={210} text="bain de mercure" color="#475569" fs={9.2} anchor="start" />
          </g>
        )}
        {!state.hideB && magOff < 0.5 && (
          <Label x={330} y={196} text={cfg.flipB ? 'B sort de l’écran ⊙' : 'B entre dans l’écran ⊗'} color={PURPLE} fs={9.2} />
        )}
        {magOff >= 0.5 && <Tag x={250} y={150} text="plus d’aimant : B = 0" color={PURPLE} fs={9.2} />}
        {!flowing && <Tag x={74} y={86} text="K ouvert : I = 0" color="#64748B" fs={9.2} />}
      </g>
    );
  };

  /* -------- les rails de Laplace, vus de dessus -------- */
  const railsView = () => {
    const amps = state.amps ?? 2;
    const dir = state.swapI ? -1 : 1;
    const runOf = (I: number) => {
      const a = 16 * I;
      const xs = dir > 0 ? 168 : 312;
      const xf = dir > 0 ? 330 : 150;
      const xe = dir > 0 ? 360 : 82;
      const t1 = Math.sqrt((2 * Math.abs(xf - xs)) / a);
      const v1 = a * t1;
      const t2 = Math.abs(xe - xf) / v1;
      return { a, xs, xf, xe, t1, v1, t2, total: 0.8 + t1 + t2 + 1 };
    };
    const real = runOf(amps);
    const ghost = state.ghostAmps ? runOf(state.ghostAmps) : null;
    const cycle = Math.max(real.total, ghost ? ghost.total : 0);
    const posAt = (r: ReturnType<typeof runOf>, u: number) => {
      if (u < 0.8) return r.xs;
      const s = u - 0.8;
      if (s < r.t1) return r.xs + dir * 0.5 * r.a * s * s;
      if (s < r.t1 + r.t2) return r.xf + dir * r.v1 * (s - r.t1);
      return r.xe;
    };
    const u = still ? 0.8 + 0.78 * real.t1 : ((t % cycle) + cycle) % cycle;
    const xb = posAt(real, u);
    const xg = ghost ? posAt(ghost, still ? 0.8 + 0.78 * real.t1 : u) : 0;
    const plusTop = !state.swapI;
    const loop = [
      { x: 26, y: 132 },
      { x: 26, y: RT },
      { x: xb, y: RT },
      { x: xb, y: RB },
      { x: 26, y: RB },
      { x: 26, y: 150 },
    ];
    const pts = plusTop ? loop : [...loop].reverse();
    const flip = !!state.flipB;
    return (
      <g>
        <defs>
          <linearGradient id="lp-cu" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#F59E0B" />
            <stop offset="0.5" stopColor="#FCD34D" />
            <stop offset="1" stopColor="#B45309" />
          </linearGradient>
        </defs>
        <rect x={-3000} y={-3000} width={6400} height={6400} fill="#D9C4A3" />
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M-40 ${40 + i * 28} q120 ${i % 2 ? 6 : -6} 240 0 t240 0`} fill="none" stroke="#C9AE86" strokeWidth={1} opacity={0.7} />
        ))}
        {/* l'aimant (branche du dessus, transparente) */}
        <rect x={150} y={84} width={180} height={120} rx={8} fill={flip ? '#3B82F6' : '#EF4444'} fillOpacity={0.2} stroke={flip ? BLUE : RED} strokeWidth={1.4} strokeDasharray="6 4" />
        <Label x={240} y={78} text={flip ? 'aimant en U : pôle S au-dessus' : 'aimant en U : pôle N au-dessus'} color={flip ? BLUE : RED} fs={9.2} />
        {[170, 200, 230, 260, 290, 315].map((x) => [97, 144, 191].map((y) => <FieldSym key={`${x}-${y}`} x={x} y={y} out={flip} r={4} />))}
        {/* rails et butées */}
        {[RT, RB].map((y) => (
          <g key={y}>
            <rect x={44} y={y - 3.5} width={340} height={7} rx={3} fill="#CBD5E1" stroke="#64748B" strokeWidth={1} />
            <rect x={66} y={y - 7} width={5} height={14} rx={1.5} fill="#475569" />
            <rect x={366} y={y - 7} width={5} height={14} rx={1.5} fill="#475569" />
          </g>
        ))}
        {/* générateur */}
        <path d={`M44 ${RT} L26 ${RT} L26 136 M26 146 L26 ${RB} L44 ${RB}`} fill="none" stroke={WIRE} strokeWidth={1.6} />
        <line x1={14} y1={plusTop ? 136 : 146} x2={38} y2={plusTop ? 136 : 146} stroke="#0F172A" strokeWidth={2.4} />
        <line x1={20} y1={plusTop ? 146 : 136} x2={32} y2={plusTop ? 146 : 136} stroke="#0F172A" strokeWidth={4} />
        <text x={46} y={plusTop ? 139 : 149} fontSize={10} fontWeight={900} fill={RED}>
          +
        </text>
        {ghost && (
          <g>
            <Bar x={xg} op={0.35} />
            <Tag x={xg} y={RB + 30} text={`${state.ghostAmps} A`} color="#64748B" fs={9.2} />
          </g>
        )}
        <Bar x={xb} />
        <CurrentDots pts={pts} t={t} speed={30 * (amps / 2)} />
        <Arrow x={xb - dir * 15} y={plusTop ? 124 : 164} dx={0} dy={plusTop ? 24 : -24} color={AMBER} w={2.2} />
        <Label x={xb - dir * 27} y={148} text="I" color={AMBER} fs={10} />
        {/* hors de l'aimant, plus de champ : plus de force */}
        {state.showF && xb > 150 && xb < 330 && (
          <g>
            <Arrow x={xb + dir * 7} y={144} dx={dir * 36} dy={0} color="#FFFFFF" w={6.5} />
            <Arrow x={xb + dir * 7} y={144} dx={dir * 36} dy={0} color={ORANGE} w={3.2} />
            <FName x={xb + dir * 54} y={149} />
          </g>
        )}
        <Tag x={xb} y={RB + 30} text={`I = ${amps} A`} color={AMBER} fs={9.5} />
        <Label x={58} y={64} text="vu de dessus" color="#475569" fs={9.2} />
        {state.names && (
          <g className="sp2-fade">
            <Label x={104} y={RT - 12} text="rails" color={INK} fs={9.2} />
            <Label x={36} y={200} text="générateur" color={INK} fs={9.2} />
          </g>
        )}
      </g>
    );
  };

  const card1H = state.card ? (hasFrac(state.card) ? 50 : 38) : 0;

  return (
    <StageShell
      label="Expériences de la force de Laplace"
      fill={fill}
      still={still}
      bg="#F1F5F9"
      controls={controls}
      controlsHost={controlsHost}
      overlay={state.overlay === 'recap' ? <RecapLaplace /> : undefined}
    >
      {(mode === 'tige' || mode === 'lab') && tigeView()}
      {mode === 'rails' && railsView()}
      {state.card && <TopCard parts={cardParts(state.card)} />}
      {state.card2 && <TopCard parts={cardParts(state.card2)} y={4 + card1H + 4} />}
    </StageShell>
  );
};
