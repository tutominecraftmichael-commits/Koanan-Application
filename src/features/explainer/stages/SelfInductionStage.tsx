/**
 * Mise en évidence de l'auto-induction (Tle C/D, leçon 10 « Auto-induction », mini-leçon 1). Fait avec le kit partagé.
 * Décors :
 *  - « circuit » : générateur, interrupteur K, deux branches en parallèle : L1 + résistance R, L2 + bobine à noyau de
 *    fer (R = résistance de la bobine). À t = 1,5 s on ferme ou on ouvre K (rejoué toutes les 8 s, petit fondu) :
 *    L1 suit tout de suite, L2 en retard (i₂ = I·(1 − e^(−t/τ)) ou I·e^(−t/τ), ralenti) ; option : lignes de champ et
 *    jauge du flux propre ;
 *    option : bobine remplacée par une résistance (pas de retard) ; noyau enlevé : retard plus court ;
 *  - « scope » : l'oscilloscope trace u = R·i(t) : régime transitoire puis régime permanent ;
 *  - « lab » : le circuit, l'élève ferme / ouvre K et enlève le noyau.
 */
import React, { useState } from 'react';
import type { StageProps } from '../types';
import { Label, LabPanel, RecapCard, StageShell, Tag, TopCard } from '../parts/kit';
import { COL, T, useSceneClock, type Part } from '../parts/kitBase';
import { CurrentDots } from './LaplaceStage';

type CardKey = 'fermer' | 'permanent' | 'ouvrir' | 'sansBobine' | 'noyau' | 'def' | 'cause' | 'scope' | 'regimes' | 'scopeOuv';

export interface SelfInductionState {
  mode: 'circuit' | 'scope' | 'lab';
  /** circuit : K fermé (état final). */
  closed?: boolean;
  /** circuit : état de K avant la manipulation faite à t = 1 s. */
  from?: boolean;
  /** noyau de fer dans la bobine (oui par défaut). */
  core?: boolean;
  /** false : la bobine est remplacée par une résistance identique. */
  coil?: boolean;
  names?: boolean;
  /** lignes de champ de la bobine + jauge du flux propre. */
  field?: boolean;
  /** scope : fermeture (i monte) ou ouverture (i descend). */
  scope?: 'fermeture' | 'ouverture';
  card?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, purple: PURPLE, red: RED, ink: INK, amber: AMBER } = COL;
const WIRE = '#334155';
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (r: number) => r * r * (3 - 2 * r);
const rad = (deg: number) => (deg * Math.PI) / 180;

/* ------------------------------------------------------------------ Physique (qualitative) */

/** instant où l'on manœuvre K, durée d'un passage de l'expérience, durée du fondu entre deux passages. */
const T0 = 1.5;
const CYCLE = 8;
const FADE = 0.35;
const TAU_CORE = 1.25;
const TAU_AIR = 0.35;
/** Constante de temps de la courbe de l'oscilloscope (pour que le régime permanent tienne dans l'écran). */
const TAU_SCOPE = 0.9;
/** Constante de temps de la branche de L2. */
const tauOf = (coil: boolean, core: boolean) => (!coil ? 0 : core ? TAU_CORE : TAU_AIR);
/** Courant (0 à 1) dans la branche de la bobine, t secondes après l'événement, en partant de i0 vers la cible. */
const relax = (t: number, i0: number, target: number, tau: number) => (t <= 0 ? i0 : tau <= 0 ? target : target + (i0 - target) * Math.exp(-t / tau));
/** Éclat d'une lampe : il faut un peu de courant pour qu'elle brille. */
const glowOf = (i: number) => smooth(clamp01((i - 0.12) / 0.88));

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'fermer':
      return [T('on ferme K : '), T('L1', AMBER), T(' tout de suite, '), T('L2 en retard', ORANGE)];
    case 'permanent':
      return [T('ensuite : '), T('même éclat', GREEN), T(' pour les deux lampes')];
    case 'ouvrir':
      return [T('on ouvre K : '), T('L1', AMBER), T(' s’éteint, '), T('L2 en retard', ORANGE)];
    case 'sansBobine':
      return [T('sans bobine  →  '), T('aucun retard', RED)];
    case 'noyau':
      return [T('sans noyau de fer  →  '), T('retard plus court', ORANGE)];
    case 'def':
      return [T('la bobine '), T('s’oppose', ORANGE), T(' aux variations de i')];
    case 'cause':
      return [T('cause : son '), T('propre flux', PURPLE), T(' varie avec i')];
    case 'scope':
      return [T('on voit i(t) grâce à '), T('u = R·i', GREEN)];
    case 'regimes':
      return [T('i varie : ', INK), T('transitoire', ORANGE), T('  ·  i constant : '), T('permanent', GREEN)];
    case 'scopeOuv':
      return [T('à l’ouverture : i '), T('baisse peu à peu', ORANGE)];
  }
};

/* ------------------------------------------------------------------ Dessins */

const Room: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="ai-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#F8FAFC" />
        <stop offset="1" stopColor="#E2E8F0" />
      </linearGradient>
      <radialGradient id="ai-glow">
        <stop offset="0" stopColor="#FDE047" stopOpacity={0.95} />
        <stop offset="0.45" stopColor="#FDE047" stopOpacity={0.45} />
        <stop offset="1" stopColor="#FDE047" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect x={-3000} y={-3000} width={6400} height={3232} fill="url(#ai-wall)" />
    <rect x={-3000} y={232} width={6400} height={3000} fill="#D9C4A3" />
    <rect x={-3000} y={232} width={6400} height={2.5} fill="#B08D62" />
  </g>
);

const mix = (a: string, b: string, k: number) => {
  const p = (s: string, i: number) => parseInt(s.slice(1 + 2 * i, 3 + 2 * i), 16);
  const c = [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * k));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
};

/** Lampe à incandescence vue de face : verre, filament, culot ; b = éclat (0 à 1). */
const Lamp: React.FC<{ x: number; y: number; b: number }> = ({ x, y, b }) => (
  <g>
    {b > 0.01 && <circle cx={x} cy={y} r={18 + 26 * b} fill="url(#ai-glow)" opacity={b} />}
    <circle cx={x} cy={y} r={15} fill={mix('#F8FAFC', '#FEF08A', b)} fillOpacity={0.95} stroke="#94A3B8" strokeWidth={1.4} />
    <path d={`M${x - 6} ${y + 9} L${x - 6} ${y - 1} L${x - 3} ${y - 5} L${x} ${y - 1} L${x + 3} ${y - 5} L${x + 6} ${y - 1} L${x + 6} ${y + 9}`} fill="none" stroke={b > 0.05 ? mix('#92400E', '#F59E0B', b) : '#64748B'} strokeWidth={1.4} strokeLinejoin="round" />
    <rect x={x - 8} y={y + 13} width={16} height={9} rx={2} fill="#64748B" />
    <path d={`M${x - 8} ${y + 16} h16 M${x - 8} ${y + 19} h16`} stroke="#94A3B8" strokeWidth={0.8} />
  </g>
);

/** Résistance verticale entre y0 et y1, avec ses anneaux. */
const Resistor: React.FC<{ x: number; y0: number; y1: number }> = ({ x, y0, y1 }) => (
  <g>
    <rect x={x - 8} y={y0} width={16} height={y1 - y0} rx={5} fill="#E7D3AE" stroke="#A16207" strokeWidth={1.2} />
    {[0.22, 0.4, 0.58].map((k, i) => (
      <rect key={k} x={x - 8} y={y0 + (y1 - y0) * k} width={16} height={3.5} fill={['#92400E', '#0F172A', RED][i]} />
    ))}
    <rect x={x - 8} y={y0 + (y1 - y0) * 0.78} width={16} height={3.5} fill="#CA8A04" />
  </g>
);

/** Bobine verticale (spires horizontales), avec ou sans noyau de fer. */
const VCoil: React.FC<{ x: number; y0: number; y1: number; core: boolean }> = ({ x, y0, y1, core }) => {
  const n = 8;
  const ys = Array.from({ length: n }, (_, k) => y0 + 3 + ((y1 - y0 - 6) * k) / (n - 1));
  return (
    <g>
      {core && <rect x={x - 6} y={y0 - 5} width={12} height={y1 - y0 + 10} rx={2} fill="#94A3B8" stroke="#475569" strokeWidth={1} />}
      {ys.map((y) => (
        <path key={`b${y}`} d={`M${x - 14} ${y} A14 3.6 0 0 1 ${x + 14} ${y}`} fill="none" stroke="#92400E" strokeWidth={1.3} opacity={0.6} />
      ))}
      {ys.map((y) => (
        <g key={`f${y}`}>
          <path d={`M${x - 14} ${y} A14 3.6 0 0 0 ${x + 14} ${y}`} fill="none" stroke="#B45309" strokeWidth={3.2} />
          <path d={`M${x - 11} ${y + 1.2} A11 2.4 0 0 0 ${x + 11} ${y + 1.2}`} fill="none" stroke="#FCD34D" strokeWidth={1} opacity={0.85} />
        </g>
      ))}
    </g>
  );
};

const RecapSelf: React.FC = () => (
  <RecapCard
    title="À retenir : l’auto-induction"
    rows={[
      ['On ferme K', 'L1 tout de suite, L2 en retard', AMBER],
      ['On ouvre K', 'L1 s’éteint avant L2', ORANGE],
      ['Auto-induction', 'la bobine s’oppose aux variations de i', PURPLE],
      ['Cause', 'son propre flux magnétique varie', BLUE],
      ['Transitoire / permanent', 'i varie / i est constant', GREEN],
    ]}
    formula={[T('bobine  ⟹  '), T('i change en retard', ORANGE)]}
  />
);

/* ------------------------------------------------------------------ Scène */

interface Lab {
  scene: number;
  closed: boolean;
  core: boolean;
  t0: number;
  i0: number;
  didClose: boolean;
  didOpen: boolean;
}
const LAB0: Lab = { scene: -1, closed: false, core: true, t0: -100, i0: 0, didClose: false, didOpen: false };

export const SelfInductionStage: React.FC<StageProps<SelfInductionState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<Lab>(LAB0);
  const mode = state.mode;
  const L = lab.scene === sceneIndex ? lab : LAB0;

  /* -------- état du circuit à l'instant e -------- */
  const coil = state.coil !== false;
  let closed: boolean;
  let core: boolean;
  let i1: number;
  let i2: number;
  let lever: number;
  /** opacité du montage : petit fondu quand l'expérience recommence. */
  let op = 1;
  if (mode === 'lab') {
    core = L.core;
    closed = L.closed;
    const tau = tauOf(true, core);
    i1 = closed ? 1 : 0;
    i2 = relax(e - L.t0, L.i0, closed ? 1 : 0, tau);
    lever = closed ? 1 : 0;
  } else {
    core = state.core !== false;
    const target = !!state.closed;
    const before = state.from ?? target;
    const tau = tauOf(coil, core);
    // l'expérience se rejoue en boucle (on ne la rate pas) ; image figée : en plein retard de L2
    const cyc = !still && before !== target;
    const c = cyc ? e % CYCLE : e;
    if (cyc) op = 0.25 + 0.75 * Math.min(1, (CYCLE - c) / FADE, e >= CYCLE ? c / FADE : 1);
    const tt = still ? (before !== target ? T0 + 0.55 * Math.max(0.3, tau) : 10) : c;
    const after = tt >= T0;
    closed = after ? target : before;
    i1 = closed ? 1 : 0;
    i2 = before === target ? (target ? 1 : 0) : relax(tt - T0, before ? 1 : 0, target ? 1 : 0, tau);
    const lr = clamp01((tt - T0 + 0.25) / 0.25);
    lever = before === target ? (target ? 1 : 0) : before ? 1 - lr : lr;
  }
  const b1 = glowOf(i1);
  const b2 = glowOf(i2);

  const labAct = (next: Partial<Lab>) => {
    const tau = tauOf(true, L.core);
    const iNow = relax(e - L.t0, L.i0, L.closed ? 1 : 0, tau);
    const n: Lab = { ...L, ...next, scene: sceneIndex, t0: e, i0: iNow };
    n.didClose = L.didClose || (next.closed === true && !L.closed);
    n.didOpen = L.didOpen || (next.closed === false && L.closed);
    setLab(n);
    if (n.didClose && n.didOpen && markDone()) onInteractiveDone();
  };

  const controls = interactive && mode === 'lab' && (
    <LabPanel
      fill={fill}
      title="Fais l’expérience des deux lampes"
      buttons={[
        { key: 'K', label: L.closed ? 'Ouvrir K' : 'Fermer K', active: L.closed },
        { key: 'N', label: L.core ? 'Enlever le noyau' : 'Remettre le noyau', active: !L.core },
      ]}
      onButton={(k) => (k === 'K' ? labAct({ closed: !L.closed }) : labAct({ core: !L.core }))}
      result={
        L.closed
          ? i2 < 0.93
            ? 'L1 brille tout de suite… L2 s’allume en retard.'
            : 'Les deux lampes brillent pareil : régime permanent.'
          : i2 > 0.2
            ? 'L1 s’est éteinte… L2 s’éteint en retard.'
            : 'K ouvert : tout est éteint.'
      }
      hint={
        L.didClose && L.didOpen
          ? 'Bravo ! La bobine retarde l’installation et l’annulation du courant.'
          : `Ferme K${L.didClose ? ' ✓' : ''}, puis ouvre-le${L.didOpen ? ' ✓' : ''} ; essaie aussi sans le noyau.`
      }
    />
  );

  /* -------- le circuit -------- */
  const circuitView = () => {
    const la = rad(35 * (1 - lever));
    const lEnd = { x: 96 + 36 * Math.cos(la), y: 64 - 36 * Math.sin(la) };
    return (
      <g>
        <Room />
        <g opacity={op}>
          {/* fils */}
          <path d="M50 118 L50 64 L96 64 M132 64 L310 64 M50 168 L50 214 L310 214 M200 64 L200 214 M310 64 L310 214" fill="none" stroke={WIRE} strokeWidth={1.7} />
          {/* courant dans chaque branche (sens conventionnel : du + vers le bas) */}
          {closed && i1 > 0.03 && <CurrentDots pts={[{ x: 200, y: 64 }, { x: 200, y: 214 }]} t={e} speed={34 * i1} />}
          {closed && i2 > 0.03 && <CurrentDots pts={[{ x: 310, y: 64 }, { x: 310, y: 214 }]} t={e} speed={34 * i2} />}
          {/* interrupteur K */}
          <circle cx={96} cy={64} r={2.8} fill={WIRE} />
          <circle cx={132} cy={64} r={2.8} fill={WIRE} />
          <line x1={96} y1={64} x2={lEnd.x} y2={lEnd.y} stroke="#0F172A" strokeWidth={2.6} strokeLinecap="round" />
          <Label x={114} y={84} text="K" color={INK} fs={10} />
          {/* générateur */}
          <rect x={30} y={118} width={40} height={50} rx={5} fill="#334155" />
          <text x={50} y={136} fontSize={11} fontWeight={900} fill="#FCA5A5" textAnchor="middle">
            +
          </text>
          <text x={50} y={161} fontSize={12} fontWeight={900} fill="#CBD5E1" textAnchor="middle">
            −
          </text>
          {/* branche 1 : L1 + R */}
          <Lamp x={200} y={104} b={b1} />
          <Resistor x={200} y0={148} y1={186} />
          {/* branche 2 : L2 + bobine (ou résistance) */}
          <Lamp x={310} y={104} b={b2} />
          {coil ? <VCoil x={310} y0={140} y1={194} core={core} /> : <Resistor x={310} y0={148} y1={186} />}
          {state.field && coil && i2 > 0.02 && (
            <g opacity={i2}>
              <path d="M310 136 C352 116, 352 218, 310 198 M310 136 C268 116, 268 218, 310 198" fill="none" stroke={PURPLE} strokeWidth={1.3} />
              {[303, 317].map((x) => (
                <path key={x} d={`M${x} 190 L${x} 146 M${x - 3.5} 151 L${x} 146 L${x + 3.5} 151`} fill="none" stroke={PURPLE} strokeWidth={1.6} />
              ))}
            </g>
          )}
          {state.field && coil && (
            <g>
              <rect x={358} y={118} width={18} height={98} rx={4} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1} />
              <rect x={362} y={214 - 2 - 92 * i2} width={10} height={92 * i2} rx={2} fill={PURPLE} opacity={0.85} />
              <Label x={367} y={226} text="flux propre" color={PURPLE} fs={9.2} />
            </g>
          )}
          <Label x={224} y={100} text="L1" color={AMBER} fs={10} anchor="start" />
          <Label x={334} y={100} text="L2" color={AMBER} fs={10} anchor="start" />
          <Label x={222} y={171} text="R" color="#A16207" fs={10} anchor="start" />
          {state.names && (
            <g className="sp2-fade">
              <Label x={76} y={143} text="générateur" color={INK} fs={9.2} anchor="start" />
              {coil && <Label x={300} y={232} text="bobine à noyau de fer" color="#B45309" fs={9.2} />}
              <Label x={130} y={232} text="R = résistance de la bobine" color="#A16207" fs={9.2} />
            </g>
          )}
          {!coil && <Tag x={288} y={232} text="résistance à la place de la bobine" color="#64748B" fs={9.2} />}
          {coil && !core && mode !== 'lab' && <Tag x={310} y={232} text="noyau de fer enlevé" color="#64748B" fs={9.2} />}
          {mode === 'lab' && !core && <Tag x={310} y={232} text="sans noyau" color="#64748B" fs={8.5} />}
          {state.card === 'def' && <Tag x={310} y={232} text="auto-induction" color={PURPLE} fs={9.2} />}
        </g>
      </g>
    );
  };

  /* -------- l'oscilloscope : u = R·i(t) -------- */
  const scopeView = () => {
    const opening = state.scope === 'ouverture';
    const X0 = 64;
    const X1 = 336;
    const Y0 = 184;
    const Y1 = 92;
    const TW = 6;
    const tC = 0.6;
    const tP = tC + 4.1 * TAU_SCOPE;
    const xOf = (t: number) => X0 + ((X1 - X0) * t) / TW;
    const yOf = (v: number) => Y0 + (Y1 - Y0) * v;
    const val = (t: number) => (opening ? (t < tC ? 1 : Math.exp(-(t - tC) / TAU_SCOPE)) : t < tC ? 0 : 1 - Math.exp(-(t - tC) / TAU_SCOPE));
    const head = still ? TW : Math.min(TW, ((e % 8) + 8) % 8);
    const pts: string[] = [];
    for (let k = 0; k <= 120; k++) {
      const t = (head * k) / 120;
      pts.push(`${xOf(t).toFixed(1)},${yOf(val(t)).toFixed(1)}`);
    }
    const showRegimes = head > tP + 0.2;
    return (
      <g>
        <Room />
        <rect x={40} y={60} width={320} height={160} rx={10} fill="#334155" />
        <rect x={52} y={70} width={296} height={128} rx={6} fill="#052E16" />
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`v${i}`} x1={52 + 37 * i} y1={70} x2={52 + 37 * i} y2={198} stroke="#14532D" strokeWidth={0.8} />
        ))}
        {Array.from({ length: 5 }, (_, i) => (
          <line key={`h${i}`} x1={52} y1={70 + 32 * i} x2={348} y2={70 + 32 * i} stroke="#14532D" strokeWidth={0.8} />
        ))}
        {showRegimes && (
          <g className="sp2-fade">
            <rect x={xOf(tC)} y={72} width={xOf(tP) - xOf(tC)} height={124} fill={ORANGE} opacity={0.16} />
            <line x1={xOf(tP)} y1={72} x2={xOf(tP)} y2={196} stroke="#FDBA74" strokeWidth={1} strokeDasharray="4 3" />
          </g>
        )}
        <polyline points={pts.join(' ')} fill="none" stroke="#4ADE80" strokeWidth={2.4} strokeLinejoin="round" />
        <circle cx={xOf(head)} cy={yOf(val(head))} r={3} fill="#BBF7D0" />
        <text x={58} y={84} fontSize={9.2} fontWeight={800} fill="#86EFAC">
          u = R·i
        </text>
        <text x={340} y={193} fontSize={9.2} fontWeight={800} fill="#86EFAC" textAnchor="end">
          t
        </text>
        {/* boutons de l'oscilloscope */}
        {[200, 224, 248].map((x) => (
          <circle key={x} cx={x} cy={209} r={5} fill="#64748B" stroke="#94A3B8" strokeWidth={1} />
        ))}
        <rect x={268} y={204} width={72} height={9} rx={3} fill="#475569" />
        {showRegimes && (
          <g className="sp2-fade">
            <Tag x={(xOf(tC) + xOf(tP)) / 2} y={opening ? 100 : 168} text="régime transitoire" color={ORANGE} fs={9.2} />
            <Tag x={(xOf(tP) + X1) / 2 + 4} y={opening ? 168 : 112} text={opening ? 'i = 0' : 'permanent'} color={GREEN} fs={9.2} />
          </g>
        )}
        <Tag x={xOf(tC)} y={240} text={opening ? 'on ouvre K' : 'on ferme K'} color={INK} fs={9.2} />
        <line x1={xOf(tC)} y1={198} x2={xOf(tC)} y2={226} stroke={INK} strokeWidth={1} strokeDasharray="3 2" />
      </g>
    );
  };

  return (
    <StageShell
      label="Expérience des deux lampes : auto-induction"
      fill={fill}
      still={still}
      bg="#F1F5F9"
      controls={controls}
      controlsHost={controlsHost}
      overlay={state.overlay === 'recap' ? <RecapSelf /> : undefined}
    >
      {(mode === 'circuit' || mode === 'lab') && circuitView()}
      {mode === 'scope' && scopeView()}
      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};
