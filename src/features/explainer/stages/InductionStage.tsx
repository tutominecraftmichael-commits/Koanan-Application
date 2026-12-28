/**
 * Mise en évidence de l'induction électromagnétique (Tle C/D, leçon 9 « Induction électromagnétique », mini-leçon 2).
 * Fait avec le kit partagé (parts/kit.tsx). Décors :
 *  - « bobine » : un aimant droit qu'on approche, arrête, éloigne d'une bobine reliée à un galvanomètre (zéro au
 *    milieu) ; l'aiguille suit dΦ/dt (Φ = flux à travers la bobine, jauge « flux Φ » en option) ;
 *  - « rotation » : une spire qui tourne entre les pôles d'un aimant en U (θ varie : courant alternatif) ;
 *  - « rails » : une tige poussée sur deux rails, vue de dessus, dans un champ constant (la surface S varie) ;
 *  - « deux » : une bobine inductrice (générateur + interrupteur K) devant une bobine induite : courant bref à la
 *    fermeture et à l'ouverture de K, rien quand I est constant ;
 *  - « lab » : la bobine, l'élève déplace l'aimant au curseur et peut le retourner.
 * Convention : flux qui augmente ⇒ aiguille à droite.
 */
import React, { useRef, useState } from 'react';
import type { StageProps } from '../types';
import { Arrow, Label, LabPanel, RecapCard, StageShell, Tag, TopCard, VecName } from '../parts/kit';
import { COL, T, useSceneClock, type Part } from '../parts/kitBase';
import { CurrentDots, FieldSym } from './LaplaceStage';

type CardKey = 'approche' | 'stop' | 'eloigne' | 'pole' | 'vite' | 'roles' | 'flux' | 'rotation' | 'surface' | 'fermer' | 'constant' | 'ouvrir' | 'cond';
type Motion = 'loin' | 'approche' | 'dedans' | 'eloigne' | 'vitesse' | 'aller-retour';
type Pole = 'N' | 'S';

export interface InductionState {
  mode: 'bobine' | 'rotation' | 'rails' | 'deux' | 'lab';
  /** bobine : le mouvement de l'aimant. */
  motion?: Motion;
  /** bobine : le pôle tourné vers la bobine (N par défaut). */
  pole?: Pole;
  names?: boolean;
  /** bobine : étiquettes « inducteur » / « induit ». */
  roles?: boolean;
  /** jauge du flux à travers la bobine (induite). */
  showFlux?: boolean;
  /** deux : la manipulation de K (faite à t = 1 s). */
  phase?: 'fermer' | 'constant' | 'ouvrir';
  card?: CardKey;
  card2?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, purple: PURPLE, red: RED, ink: INK, amber: AMBER } = COL;
const WIRE = '#334155';
const POLE_N = { c: '#EF4444', s: '#B91C1C', n: 'N' };
const POLE_S = { c: '#3B82F6', s: '#1D4ED8', n: 'S' };
const rad = (deg: number) => (deg * Math.PI) / 180;
const clamp1 = (v: number) => Math.max(-1, Math.min(1, v));
const smooth = (r: number) => r * r * (3 - 2 * r);
const poleSign = (p: Pole) => (p === 'N' ? 1 : -1);

/* ------------------------------------------------------------------ Physique (qualitative) */

/** Axe et centre de la bobine ; centre de l'aimant quand il est loin. */
const AX = 120;
const XC = 260;
const X_FAR = 80;
const PHI_A = 55;
/** Flux à travers la bobine selon la position du centre de l'aimant (1 = aimant au centre, pôle N devant). */
const phiAt = (mx: number) => Math.pow(1 + ((mx - XC) / PHI_A) ** 2, -1.5);
const dPhiDx = (mx: number) => {
  const z = (mx - XC) / PHI_A;
  return (-3 * z) / (PHI_A * Math.pow(1 + z * z, 2.5));
};

interface Seg {
  d: number;
  x0: number;
  x1?: number;
  op0?: number;
  op1?: number;
  tag?: 'lent' | 'vite';
}
const rest = (d: number, x: number, op = 1): Seg => ({ d, x0: x, op0: op, op1: op });
const move = (d: number, x0: number, x1: number, tag?: 'lent' | 'vite'): Seg => ({ d, x0, x1, tag });
const fade = (d: number, x: number, op0: number, op1: number): Seg => ({ d, x0: x, op0, op1 });
const T_SLOW = 3;
const T_FAST = 1.1;
const MOTIONS: Record<Motion, Seg[]> = {
  loin: [rest(1, X_FAR)],
  dedans: [rest(1, XC)],
  approche: [rest(1, X_FAR), move(2, X_FAR, XC), rest(1.6, XC), fade(0.5, XC, 1, 0), rest(0.3, X_FAR, 0), fade(0.5, X_FAR, 0, 1)],
  eloigne: [rest(1, XC), move(2, XC, X_FAR), rest(1.6, X_FAR), fade(0.5, X_FAR, 1, 0), rest(0.3, XC, 0), fade(0.5, XC, 0, 1)],
  'aller-retour': [rest(1, X_FAR), move(2, X_FAR, XC), rest(1.5, XC), move(2, XC, X_FAR), rest(1, X_FAR)],
  vitesse: [
    rest(0.8, X_FAR),
    move(T_SLOW, X_FAR, XC, 'lent'),
    rest(1, XC),
    fade(0.5, XC, 1, 0),
    rest(0.2, X_FAR, 0),
    fade(0.4, X_FAR, 0, 1),
    rest(0.8, X_FAR),
    move(T_FAST, X_FAR, XC, 'vite'),
    rest(1, XC),
    fade(0.5, XC, 1, 0),
    rest(0.2, X_FAR, 0),
    fade(0.4, X_FAR, 0, 1),
  ],
};
/** Image figée (still) : un moment parlant de chaque mouvement. */
const FREEZE: Record<Motion, number> = { loin: 0.5, dedans: 0.5, approche: 2.5, eloigne: 1.5, 'aller-retour': 2.5, vitesse: 7.5 };

const segAt = (segs: Seg[], t: number) => {
  const total = segs.reduce((s, g) => s + g.d, 0);
  let u = ((t % total) + total) % total;
  let i = 0;
  while (i < segs.length - 1 && u >= segs[i].d) u -= segs[i++].d;
  const g = segs[i];
  const r = Math.min(1, u / g.d);
  const x1 = g.x1 ?? g.x0;
  return {
    x: g.x0 + (x1 - g.x0) * smooth(r),
    v: ((x1 - g.x0) / g.d) * 6 * r * (1 - r),
    op: g.op0 === undefined ? 1 : g.op0 + ((g.op1 ?? g.op0) - g.op0) * r,
    seg: i,
    tag: g.tag,
    total,
  };
};

/** Plus grande valeur de |dΦ/dt| pendant une approche qui dure T secondes. */
const peakOf = (T: number) => {
  let m = 0;
  for (let k = 1; k < 400; k++) {
    const r = k / 400;
    const x = X_FAR + (XC - X_FAR) * smooth(r);
    m = Math.max(m, Math.abs(dPhiDx(x) * ((XC - X_FAR) / T) * 6 * r * (1 - r)));
  }
  return m;
};
/** Gain de l'aiguille : une approche en 2 s fait dévier l'aiguille à mi-course. */
const K_NEEDLE = 0.5 / peakOf(2);
const PEAK_SLOW = K_NEEDLE * peakOf(T_SLOW);
const PEAK_FAST = Math.min(1, K_NEEDLE * peakOf(T_FAST));

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'approche':
      return [T('l’aimant approche  →  '), T('courant induit', ORANGE)];
    case 'stop':
      return [T('l’aimant s’arrête  →  '), T('plus de courant', RED)];
    case 'eloigne':
      return [T('on l’éloigne  →  courant dans '), T('l’autre sens', ORANGE)];
    case 'pole':
      return [T('pôle '), T('S', BLUE), T(' devant  →  '), T('l’autre sens', ORANGE)];
    case 'vite':
      return [T('plus vite  →  '), T('courant plus intense', ORANGE)];
    case 'roles':
      return [T('inducteur', PURPLE), T(' : l’aimant  ·  '), T('induit', ORANGE), T(' : la bobine')];
    case 'flux':
      return [T('courant induit', ORANGE), T(' quand le '), T('flux Φ', PURPLE), T(' varie')];
    case 'rotation':
      return [T('la spire tourne : '), T('θ', PURPLE), T(' varie  →  '), T('courant induit', ORANGE)];
    case 'surface':
      return [T('la tige avance : '), T('S', PURPLE), T(' grandit  →  '), T('courant induit', ORANGE)];
    case 'fermer':
      return [T('on ferme K : '), T('I', AMBER), T(' s’installe  →  '), T('courant bref', ORANGE)];
    case 'constant':
      return [T('I', AMBER), T(' constant  →  '), T('Φ', PURPLE), T(' constant  →  '), T('rien', RED)];
    case 'ouvrir':
      return [T('on ouvre K  →  courant bref, '), T('autre sens', ORANGE)];
    case 'cond':
      return [T('courant induit', ORANGE), T('  ⟺  '), T('Φ varie', PURPLE), T('  (B, S ou θ)')];
  }
};
const hasFrac = (card: CardKey) => cardParts(card).some((p) => 'frac' in p);

/* ------------------------------------------------------------------ Dessins */

const Room: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="in-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#F8FAFC" />
        <stop offset="1" stopColor="#E2E8F0" />
      </linearGradient>
    </defs>
    <rect x={-3000} y={-3000} width={6400} height={3226} fill="url(#in-wall)" />
    <rect x={-3000} y={226} width={6400} height={3000} fill="#D9C4A3" />
    <rect x={-3000} y={226} width={6400} height={2.5} fill="#B08D62" />
  </g>
);

/** Nom d'un vecteur (flèche au-dessus) sur une pastille blanche. */
const VName: React.FC<{ x: number; y: number; name: string; color: string }> = ({ x, y, name, color }) => (
  <g>
    <rect x={x - 9} y={y - 18} width={18} height={22} rx={5} fill="#FFFFFF" opacity={0.92} />
    <VecName x={x} y={y} name={name} color={color} fs={13} />
  </g>
);

/** Galvanomètre à zéro au milieu ; defl entre −1 et 1 ; marks = petits traits de couleur sur le cadran. */
const Galva: React.FC<{ x: number; y: number; defl: number; marks?: { v: number; color: string }[] }> = ({ x, y, defl, marks }) => {
  const r = 26;
  const cy = y + 12;
  const ang = (d: number) => clamp1(d) * 55;
  const pt = (deg: number, rr: number) => ({ x: x + rr * Math.sin(rad(deg)), y: cy - rr * Math.cos(rad(deg)) });
  const L = pt(-62, r);
  const R = pt(62, r);
  const tip = pt(ang(defl), r * 0.92);
  return (
    <g>
      <rect x={x - 36} y={y - 24} width={72} height={48} rx={6} fill="#1E293B" stroke="#0F172A" strokeWidth={1} />
      <path d={`M${x} ${cy} L${L.x} ${L.y} A${r} ${r} 0 0 1 ${R.x} ${R.y} Z`} fill="#F8FAFC" />
      {[-45, -30, -15, 0, 15, 30, 45].map((d) => {
        const p1 = pt(d, r * (d === 0 ? 0.66 : 0.8));
        const p2 = pt(d, r * 0.97);
        return <line key={d} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke="#475569" strokeWidth={d === 0 ? 1.5 : 0.9} />;
      })}
      {marks?.map((m) => {
        const p1 = pt(ang(m.v), r * 0.55);
        const p2 = pt(ang(m.v), r * 1.0);
        return <line key={m.color} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke={m.color} strokeWidth={2.4} strokeLinecap="round" />;
      })}
      <line x1={x} y1={cy} x2={tip.x} y2={tip.y} stroke={RED} strokeWidth={1.9} strokeLinecap="round" />
      <circle cx={x} cy={cy} r={2.7} fill="#0F172A" />
      <text x={x - 29} y={y + 20} fontSize={9.2} fontWeight={900} fill="#FFFFFF">
        G
      </text>
      <circle cx={x - 22} cy={y - 24} r={2.4} fill="#94A3B8" />
      <circle cx={x + 22} cy={y - 24} r={2.4} fill="#94A3B8" />
    </g>
  );
};

/** Petit galvanomètre rond (vue de dessus des rails). */
const MiniGalva: React.FC<{ x: number; y: number; defl: number }> = ({ x, y, defl }) => {
  const a = rad(clamp1(defl) * 55);
  return (
    <g>
      <circle cx={x} cy={y} r={17} fill="#F8FAFC" stroke="#1E293B" strokeWidth={3} />
      {[-45, 0, 45].map((d) => (
        <line key={d} x1={x + 10 * Math.sin(rad(d))} y1={y + 4 - 10 * Math.cos(rad(d))} x2={x + 13 * Math.sin(rad(d))} y2={y + 4 - 13 * Math.cos(rad(d))} stroke="#475569" strokeWidth={1} />
      ))}
      <line x1={x} y1={y + 5} x2={x + 13 * Math.sin(a)} y2={y + 5 - 13 * Math.cos(a)} stroke={RED} strokeWidth={1.8} strokeLinecap="round" />
      <circle cx={x} cy={y + 5} r={2} fill="#0F172A" />
      <text x={x} y={y + 14} fontSize={9.2} fontWeight={900} fill="#1E293B" textAnchor="middle">
        G
      </text>
    </g>
  );
};

/** Bobine horizontale : part « back » (fond du tube et moitiés arrière des spires) puis « front » (moitiés avant). */
const Coil: React.FC<{ x0: number; x1: number; cy: number; r: number; part: 'back' | 'front'; n?: number }> = ({ x0, x1, cy, r, part, n = 11 }) => {
  const xs = Array.from({ length: n }, (_, k) => x0 + 4 + ((x1 - x0 - 8) * k) / (n - 1));
  if (part === 'back')
    return (
      <g>
        <rect x={x0} y={cy - r} width={x1 - x0} height={2 * r} fill="#FEF3C7" opacity={0.6} />
        <ellipse cx={x1} cy={cy} rx={4.5} ry={r} fill="#FDE68A" opacity={0.7} />
        {xs.map((x) => (
          <path key={x} d={`M${x} ${cy - r} A4.5 ${r} 0 0 0 ${x} ${cy + r}`} fill="none" stroke="#92400E" strokeWidth={1.4} opacity={0.6} />
        ))}
      </g>
    );
  return (
    <g>
      {xs.map((x) => (
        <g key={x}>
          <path d={`M${x} ${cy - r} A4.5 ${r} 0 0 1 ${x} ${cy + r}`} fill="none" stroke="#B45309" strokeWidth={3.4} />
          <path d={`M${x - 0.6} ${cy - r + 3} A4 ${r - 3} 0 0 1 ${x - 0.6} ${cy + r - 3}`} fill="none" stroke="#FCD34D" strokeWidth={1.1} opacity={0.85} />
        </g>
      ))}
      <ellipse cx={x0} cy={cy} rx={4.5} ry={r} fill="none" stroke="#B45309" strokeWidth={1.2} />
    </g>
  );
};

const MAG_L = 96;

/** La main qui tient l'aimant par son bout gauche (le bras vient d'en bas à gauche). */
const Hand: React.FC<{ cx: number; cy: number; op?: number }> = ({ cx, cy, op = 1 }) => {
  const xl = cx - MAG_L / 2;
  return (
    <g opacity={op}>
      <path d={`M${xl - 10} ${cy + 8} L${xl - 64} ${cy + 74}`} stroke="#1D4ED8" strokeWidth={20} strokeLinecap="round" />
      <path d={`M${xl - 10} ${cy + 8} L${xl - 30} ${cy + 33}`} stroke="#B9773F" strokeWidth={15} strokeLinecap="round" />
      <rect x={xl - 16} y={cy - 14} width={24} height={28} rx={9} fill="#C68642" stroke="#8A5A2B" strokeWidth={1.2} />
      <path d={`M${xl - 6} ${cy - 5} h12 M${xl - 6} ${cy + 1} h12 M${xl - 6} ${cy + 7} h12`} stroke="#8A5A2B" strokeWidth={1} strokeLinecap="round" />
      <rect x={xl - 3} y={cy - 17} width={16} height={7} rx={3.5} fill="#C68642" stroke="#8A5A2B" strokeWidth={1} />
    </g>
  );
};

/** Aimant droit horizontal, le pôle « pole » tourné vers la droite (vers la bobine). */
const BarMagnet: React.FC<{ cx: number; cy: number; pole: Pole; op?: number }> = ({ cx, cy, pole, op = 1 }) => {
  const right = pole === 'N' ? POLE_N : POLE_S;
  const left = pole === 'N' ? POLE_S : POLE_N;
  const L = MAG_L;
  const H = 22;
  const xl = cx - L / 2;
  const xr = cx + L / 2;
  return (
    <g opacity={op}>
      <rect x={xl} y={cy - H / 2} width={L / 2} height={H} rx={3} fill={left.c} stroke={left.s} strokeWidth={1.2} />
      <rect x={cx} y={cy - H / 2} width={L / 2} height={H} rx={3} fill={right.c} stroke={right.s} strokeWidth={1.2} />
      <rect x={xl + 3} y={cy - H / 2 + 2} width={L - 6} height={3.5} rx={1.7} fill="#FFFFFF" opacity={0.3} />
      <text x={xl + 12} y={cy + 4.5} fontSize={12} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
        {left.n}
      </text>
      <text x={xr - 12} y={cy + 4.5} fontSize={12} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
        {right.n}
      </text>
    </g>
  );
};

/** Jauge du flux : barre violette au-dessus (Φ > 0) ou au-dessous (Φ < 0) du trait zéro. */
const FluxGauge: React.FC<{ x: number; y: number; v: number }> = ({ x, y, v }) => {
  const H = 46;
  const h = clamp1(v) * H;
  return (
    <g>
      <rect x={x - 9} y={y - H - 3} width={18} height={2 * H + 6} rx={4} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1} />
      <rect x={x - 5} y={h >= 0 ? y - h : y} width={10} height={Math.abs(h)} rx={2} fill={PURPLE} opacity={0.85} />
      <line x1={x - 9} y1={y} x2={x + 9} y2={y} stroke="#64748B" strokeWidth={1} />
      <Label x={x} y={y - H - 10} text="flux Φ" color={PURPLE} fs={9.2} />
    </g>
  );
};

/** La tige de cuivre des rails, vue de dessus. */
const RailBar: React.FC<{ x: number }> = ({ x }) => (
  <g>
    <rect x={x - 5.5} y={100} width={11} height={88} rx={5.5} fill="url(#in-cu)" stroke="#B45309" strokeWidth={1} />
    <rect x={x - 2} y={103} width={2.5} height={82} rx={1.2} fill="#FFFFFF" opacity={0.45} />
  </g>
);

const RecapInduction: React.FC = () => (
  <RecapCard
    title="À retenir : l’induction"
    rows={[
      ['Aimant qui bouge', 'un courant induit apparaît', ORANGE],
      ['Aimant immobile', 'aucun courant, même si B est grand', '#64748B'],
      ['Plus vite', 'un courant plus intense', GREEN],
      ['Autre sens, autre pôle', 'le courant change de sens', PURPLE],
      ['Spire, rails, K', 'le flux varie aussi : courant', BLUE],
    ]}
    formula={[T('courant induit  ⟺  '), T('le flux Φ varie', PURPLE)]}
  />
);

/* ------------------------------------------------------------------ Scène */

interface Lab {
  scene: number;
  x: number;
  pole: Pole;
  imp: number;
  at: number;
  last: number;
  right: boolean;
  left: boolean;
}
const LAB0: Lab = { scene: -1, x: 0, pole: 'N', imp: 0, at: -100, last: -100, right: false, left: false };
/** Curseur du lab (0 à 20 cm) → centre de l'aimant ; 20 cm = au centre de la bobine. */
const mxOf = (xcm: number) => X_FAR + (xcm / 20) * (XC - X_FAR);
const nowS = () => performance.now() / 1000;

export const InductionStage: React.FC<StageProps<InductionState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<Lab>(LAB0);
  const labRef = useRef<Lab>(LAB0);
  const mode = state.mode;
  const labOn = lab.scene === sceneIndex;
  const L = labOn ? lab : LAB0;

  const setLabBoth = (next: Lab) => {
    labRef.current = next;
    setLab(next);
    if (next.right && next.left && markDone()) onInteractiveDone();
  };
  const cur = () => (labRef.current.scene === sceneIndex ? labRef.current : LAB0);
  const kick = (prev: Lab, next: Partial<Lab>, imp: number) => {
    const c = clamp1(imp);
    return { ...prev, ...next, scene: sceneIndex, imp: c, at: e, right: prev.right || c >= 0.2, left: prev.left || c <= -0.2 };
  };
  const onSlide = (_k: string, v: number) => {
    const p = cur();
    const now = nowS();
    const raw = now - p.last;
    const dt = raw > 0.6 ? 0.18 : Math.max(0.03, raw);
    const dPhi = (phiAt(mxOf(v)) - phiAt(mxOf(p.x))) * poleSign(p.pole);
    setLabBoth(kick(p, { x: v, last: now }, (K_NEEDLE * dPhi) / dt));
  };
  const onFlip = () => {
    const p = cur();
    const pole: Pole = p.pole === 'N' ? 'S' : 'N';
    const dPhi = phiAt(mxOf(p.x)) * (poleSign(pole) - poleSign(p.pole));
    setLabBoth(kick(p, { pole, last: nowS() }, (K_NEEDLE * dPhi) / 0.3));
  };
  const labNeedle = L.imp * Math.exp(-Math.max(0, e - L.at) / 0.25);

  const controls = interactive && mode === 'lab' && (
    <LabPanel
      fill={fill}
      title="Fais apparaître un courant induit"
      sliders={[{ key: 'x', name: 'aimant', value: L.x, min: 0, max: 20, step: 0.5, unit: 'cm', tone: 'purple', aria: 'Position de l’aimant' }]}
      onSlide={onSlide}
      buttons={[{ key: 'P', label: L.pole === 'N' ? 'Retourner l’aimant (pôle S devant)' : 'Retourner l’aimant (pôle N devant)', active: L.pole === 'S' }]}
      onButton={onFlip}
      result={
        Math.abs(labNeedle) > 0.06
          ? 'Le flux varie : un courant induit passe !'
          : L.x >= 19
            ? 'L’aimant est immobile dans la bobine : pas de courant.'
            : 'L’aimant est immobile : pas de courant.'
      }
      hint={
        L.right && L.left
          ? 'Bravo ! Le courant n’existe que pendant que le flux varie.'
          : `Bouge l’aimant avec le curseur : fais dévier l’aiguille à droite${L.right ? ' ✓' : ''}, puis à gauche${L.left ? ' ✓' : ''}.`
      }
    />
  );

  /* -------- l'aimant et la bobine -------- */
  const bobineView = () => {
    let mx: number;
    let op = 1;
    let needle: number;
    let pole: Pole;
    let tag: 'lent' | 'vite' | undefined;
    let marks: { v: number; color: string }[] | undefined;
    if (mode === 'lab') {
      mx = mxOf(L.x);
      pole = L.pole;
      needle = labNeedle;
    } else {
      const motion = state.motion ?? 'loin';
      pole = state.pole ?? 'N';
      const tt = still ? FREEZE[motion] : e;
      const s = segAt(MOTIONS[motion], tt);
      mx = s.x;
      op = s.op;
      tag = s.tag;
      needle = clamp1(K_NEEDLE * dPhiDx(s.x) * s.v * poleSign(pole));
      if (motion === 'vitesse') {
        const late = still || e > s.total;
        marks = [];
        if (late || s.seg > 1) marks.push({ v: PEAK_SLOW, color: '#64748B' });
        if (late || s.seg > 7) marks.push({ v: PEAK_FAST, color: ORANGE });
      }
    }
    const flux = phiAt(mx) * poleSign(pole);
    const flowing = Math.abs(needle) > 0.05;
    return (
      <g>
        <Room />
        {/* supports de la bobine */}
        <rect x={226} y={150} width={7} height={76} rx={2} fill="#94A3B8" />
        <rect x={287} y={150} width={7} height={76} rx={2} fill="#94A3B8" />
        <Coil x0={210} x1={310} cy={AX} r={30} part="back" />
        <BarMagnet cx={mx} cy={AX} pole={pole} op={op} />
        <Coil x0={210} x1={310} cy={AX} r={30} part="front" />
        <Hand cx={mx} cy={AX} op={op} />
        {/* fils vers le galvanomètre */}
        <path d="M214 150 L238 176 M306 150 L282 176" fill="none" stroke={WIRE} strokeWidth={1.6} />
        <Galva x={260} y={200} defl={needle} marks={marks} />
        {flowing && (
          <CurrentDots
            pts={[
              { x: 238, y: 176 },
              { x: 214, y: 150 },
              { x: 306, y: 150 },
              { x: 282, y: 176 },
            ]}
            t={e}
            speed={70 * needle}
          />
        )}
        {state.showFlux && <FluxGauge x={352} y={AX} v={flux} />}
        {tag && op > 0.5 && <Tag x={mx} y={96} text={tag === 'lent' ? 'lentement' : 'vite !'} color={tag === 'lent' ? '#64748B' : ORANGE} fs={9.2} />}
        {marks && marks.length > 0 && (
          <g>
            <Label x={342} y={192} text="gris : lentement" color="#64748B" fs={9.2} />
            {marks.length > 1 && <Label x={342} y={207} text="orange : vite" color={ORANGE} fs={9.2} />}
          </g>
        )}
        {state.names && (
          <g className="sp2-fade">
            <Label x={mx} y={88} text="aimant droit" color={INK} fs={9.2} />
            <Label x={260} y={80} text="bobine (fil de cuivre enroulé)" color="#B45309" fs={9.2} />
            <Label x={218} y={196} text="galvanomètre" color={INK} fs={9.2} anchor="end" />
            <Label x={218} y={210} text="zéro au milieu" color="#64748B" fs={9.2} anchor="end" />
          </g>
        )}
        {state.roles && (
          <g className="sp2-fade">
            <Tag x={mx} y={84} text="inducteur" color={PURPLE} fs={9.2} />
            <Tag x={260} y={80} text="induit" color={ORANGE} fs={9.2} />
          </g>
        )}
      </g>
    );
  };

  /* -------- la spire qui tourne -------- */
  const rotationView = () => {
    const al = still ? rad(35) : ((2 * Math.PI) / 3.2) * e;
    const W = 52 * Math.cos(al);
    const nx = Math.sin(al);
    const needle = 0.85 * Math.cos(al);
    const front = Math.cos(al) >= 0;
    const loopC = front ? '#D97706' : '#92400E';
    return (
      <g>
        <Room />
        {/* aimant en U : branche du fond, deux pôles */}
        <path d="M65 66 L65 48 L335 48 L335 66" fill="none" stroke="#475569" strokeWidth={20} strokeLinejoin="round" />
        <rect x={34} y={64} width={62} height={112} rx={4} fill={POLE_N.c} stroke={POLE_N.s} strokeWidth={1.2} />
        <rect x={304} y={64} width={62} height={112} rx={4} fill={POLE_S.c} stroke={POLE_S.s} strokeWidth={1.2} />
        <text x={65} y={126} fontSize={16} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
          N
        </text>
        <text x={335} y={126} fontSize={16} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
          S
        </text>
        {/* le champ B, du pôle N au pôle S */}
        <g opacity={0.5}>
          {[90, 120, 150].map((y) => (
            <Arrow key={y} x={102} y={y} dx={194} dy={0} color={PURPLE} w={1.4} />
          ))}
        </g>
        <VName x={116} y={84} name="B" color={PURPLE} />
        {/* axe, support, bagues */}
        <line x1={200} y1={56} x2={200} y2={184} stroke="#64748B" strokeWidth={3} />
        <rect x={196} y={184} width={8} height={40} fill="#94A3B8" />
        <rect x={180} y={221} width={40} height={5} rx={2} fill="#64748B" />
        <ellipse cx={200} cy={166} rx={6} ry={2.2} fill="#CBD5E1" stroke="#64748B" strokeWidth={1} />
        <ellipse cx={200} cy={174} rx={6} ry={2.2} fill="#CBD5E1" stroke="#64748B" strokeWidth={1} />
        {/* fils vers le galvanomètre */}
        <path d="M206 166 L282 166 L282 176 M206 174 L238 174 L238 176" fill="none" stroke={WIRE} strokeWidth={1.6} />
        {/* la spire */}
        <polygon points={`${200 - W},76 ${200 + W},76 ${200 + W},164 ${200 - W},164`} fill={front ? '#FDE68A' : '#FCD34D'} fillOpacity={0.18} stroke={loopC} strokeWidth={4.5} strokeLinejoin="round" />
        {Math.abs(nx) > 0.2 ? (
          <g>
            <Arrow x={200} y={120} dx={46 * nx} dy={0} color={GREEN} w={2.8} />
            <VName x={200 + 58 * nx} y={125} name="n" color={GREEN} />
          </g>
        ) : (
          <circle cx={200} cy={120} r={3} fill={GREEN} />
        )}
        {/* sens de rotation */}
        <path d="M186 60 A14 4.5 0 1 0 214 60" fill="none" stroke={INK} strokeWidth={1.4} />
        <path d="M209 57.5 L214 60 L208.5 62.5" fill="none" stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
        <Galva x={260} y={200} defl={needle} />
        {Math.abs(needle) > 0.08 && (
          <CurrentDots
            pts={[
              { x: 238, y: 176 },
              { x: 238, y: 174 },
              { x: 206, y: 174 },
              { x: 206, y: 166 },
              { x: 282, y: 166 },
              { x: 282, y: 176 },
            ]}
            t={e}
            speed={60 * needle}
          />
        )}
        <Tag x={120} y={200} text="on fait tourner la spire" color={INK} fs={9.2} />
      </g>
    );
  };

  /* -------- la tige sur les rails (vue de dessus) -------- */
  const railsView = () => {
    const segs = [rest(1, 150), move(2.2, 150, 320), rest(1.4, 320), move(2.2, 320, 150), rest(1.2, 150)];
    const s = segAt(segs, still ? 2.1 : e);
    const xb = s.x;
    const vpk = (1.5 * 170) / 2.2;
    const needle = 0.8 * (s.v / vpk);
    const moving = Math.abs(s.v) > 4;
    const sg = Math.sign(s.v);
    return (
      <g>
        <defs>
          <linearGradient id="in-cu" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#F59E0B" />
            <stop offset="0.5" stopColor="#FCD34D" />
            <stop offset="1" stopColor="#B45309" />
          </linearGradient>
        </defs>
        <rect x={-3000} y={-3000} width={6400} height={6400} fill="#D9C4A3" />
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M-40 ${40 + i * 28} q120 ${i % 2 ? 6 : -6} 240 0 t240 0`} fill="none" stroke="#C9AE86" strokeWidth={1} opacity={0.7} />
        ))}
        {/* champ B constant (vers l'écran) */}
        <rect x={62} y={84} width={330} height={120} rx={8} fill={PURPLE} fillOpacity={0.06} stroke={PURPLE} strokeWidth={1.2} strokeDasharray="6 4" />
        <Label x={227} y={78} text="champ B constant, il entre dans l’écran" color={PURPLE} fs={9.2} />
        {[86, 116, 146, 176, 206, 236, 266, 296, 326, 356, 386].map((x) => [97, 144, 191].map((y) => <FieldSym key={`${x}-${y}`} x={x} y={y} r={4} />))}
        {/* la surface du circuit */}
        <rect x={62} y={115} width={Math.max(0, xb - 62)} height={58} fill={PURPLE} opacity={0.16} />
        <Label x={(62 + xb) / 2 + 2} y={152} text="S" color={PURPLE} fs={11} />
        {/* rails */}
        {[112, 176].map((y) => (
          <g key={y}>
            <rect x={60} y={y - 3.5} width={328} height={7} rx={3} fill="#CBD5E1" stroke="#64748B" strokeWidth={1} />
          </g>
        ))}
        <path d="M36 127 L36 112 L62 112 M36 161 L36 176 L62 176" fill="none" stroke={WIRE} strokeWidth={1.6} />
        <MiniGalva x={36} y={144} defl={needle} />
        <RailBar x={xb} />
        {Math.abs(needle) > 0.06 && (
          <CurrentDots
            pts={[
              { x: 36, y: 127 },
              { x: 36, y: 112 },
              { x: xb, y: 112 },
              { x: xb, y: 176 },
              { x: 36, y: 176 },
              { x: 36, y: 161 },
            ]}
            t={e}
            speed={60 * needle}
          />
        )}
        {moving && (
          <g>
            <Arrow x={xb + sg * 9} y={144} dx={sg * 30} dy={0} color="#FFFFFF" w={6} />
            <Arrow x={xb + sg * 9} y={144} dx={sg * 30} dy={0} color={GREEN} w={2.8} />
            <VName x={xb + sg * 52} y={149} name="v" color={GREEN} />
          </g>
        )}
        <Tag
          x={Math.max(110, Math.min(330, xb))}
          y={198}
          text={!moving ? 'S ne change pas : pas de courant' : sg > 0 ? 'on pousse : S grandit' : 'on tire : S diminue'}
          color={!moving ? '#64748B' : sg > 0 ? GREEN : ORANGE}
          fs={9.2}
        />
        <Label x={40} y={60} text="vu de dessus" color="#475569" fs={9.2} anchor="start" />
      </g>
    );
  };

  /* -------- deux bobines : inductrice et induite -------- */
  const deuxView = () => {
    const phase = state.phase ?? 'constant';
    const t = still ? (phase === 'constant' ? 3 : 1.45) : e;
    const TAU = 0.35;
    let I: number;
    let needle: number;
    let lever: number; // 1 = fermé
    if (phase === 'fermer') {
      I = t < 1.25 ? 0 : 1 - Math.exp(-(t - 1.25) / TAU);
      needle = t < 1.25 ? 0 : 0.9 * Math.exp(-(t - 1.25) / TAU);
      lever = Math.max(0, Math.min(1, (t - 1) / 0.25));
    } else if (phase === 'ouvrir') {
      I = t < 1.25 ? 1 : Math.exp(-(t - 1.25) / TAU);
      needle = t < 1.25 ? 0 : -0.9 * Math.exp(-(t - 1.25) / TAU);
      lever = 1 - Math.max(0, Math.min(1, (t - 1) / 0.25));
    } else {
      I = 1;
      needle = 0;
      lever = 1;
    }
    const la = rad(35 * (1 - lever));
    const lEnd = { x: 108 + 30 * Math.cos(la), y: 178 - 30 * Math.sin(la) };
    const iText = phase === 'fermer' ? (t < 1 ? 'I = 0' : I < 0.97 ? 'I augmente' : 'I constant') : phase === 'ouvrir' ? (t < 1.25 ? 'I constant' : I > 0.03 ? 'I diminue' : 'I = 0') : 'I constant';
    return (
      <g>
        <Room />
        {/* supports */}
        <rect x={93} y={138} width={8} height={88} rx={2} fill="#94A3B8" />
        <rect x={263} y={138} width={8} height={38} rx={2} fill="#94A3B8" />
        <Coil x0={52} x1={142} cy={112} r={26} part="back" n={10} />
        <Coil x0={52} x1={142} cy={112} r={26} part="front" n={10} />
        <Coil x0={222} x1={312} cy={112} r={26} part="back" n={10} />
        <Coil x0={222} x1={312} cy={112} r={26} part="front" n={10} />
        {/* champ de l'inductrice qui traverse l'induite */}
        {I > 0.02 && (
          <g opacity={I * 0.75}>
            {[102, 112, 122].map((y) => (
              <Arrow key={y} x={146} y={y} dx={70} dy={0} color={PURPLE} w={1.4} />
            ))}
          </g>
        )}
        {/* circuit inducteur : générateur, interrupteur K */}
        <path d="M56 138 L34 160 L34 194 M138 138 L138 178 M108 178 L66 178 L66 194" fill="none" stroke={WIRE} strokeWidth={1.6} />
        <circle cx={108} cy={178} r={2.6} fill={WIRE} />
        <circle cx={138} cy={178} r={2.6} fill={WIRE} />
        <line x1={108} y1={178} x2={lEnd.x} y2={lEnd.y} stroke="#0F172A" strokeWidth={2.4} strokeLinecap="round" />
        <Label x={123} y={196} text="K" color={INK} fs={10} />
        <rect x={20} y={194} width={60} height={30} rx={4} fill="#334155" />
        <text x={50} y={216} fontSize={9.2} fontWeight={800} fill="#FFFFFF" textAnchor="middle">
          générateur
        </text>
        <circle cx={34} cy={199} r={4.5} fill={RED} stroke="#FFFFFF" strokeWidth={1} />
        <circle cx={66} cy={199} r={4.5} fill="#0F172A" stroke="#FFFFFF" strokeWidth={1} />
        {I > 0.05 && (
          <CurrentDots
            pts={[
              { x: 34, y: 194 },
              { x: 34, y: 160 },
              { x: 56, y: 138 },
              { x: 138, y: 138 },
              { x: 138, y: 178 },
              { x: 108, y: 178 },
              { x: 66, y: 178 },
              { x: 66, y: 194 },
            ]}
            t={e}
            speed={40 * I}
          />
        )}
        {/* circuit induit : galvanomètre */}
        <path d="M226 138 L245 176 M308 138 L289 176" fill="none" stroke={WIRE} strokeWidth={1.6} />
        <Galva x={267} y={200} defl={needle} />
        {Math.abs(needle) > 0.05 && (
          <CurrentDots
            pts={[
              { x: 245, y: 176 },
              { x: 226, y: 138 },
              { x: 308, y: 138 },
              { x: 289, y: 176 },
            ]}
            t={e}
            speed={70 * needle}
          />
        )}
        <Label x={97} y={74} text="bobine inductrice" color={INK} fs={9.2} />
        <Label x={267} y={74} text="bobine induite" color="#B45309" fs={9.2} />
        <Tag x={97} y={160} text={iText} color={AMBER} fs={9.2} />
        {state.showFlux && <FluxGauge x={358} y={112} v={I} />}
      </g>
    );
  };

  const card1H = state.card ? (hasFrac(state.card) ? 50 : 38) : 0;

  return (
    <StageShell
      label="Expériences d’induction électromagnétique"
      fill={fill}
      still={still}
      bg="#F1F5F9"
      controls={controls}
      controlsHost={controlsHost}
      overlay={state.overlay === 'recap' ? <RecapInduction /> : undefined}
    >
      {(mode === 'bobine' || mode === 'lab') && bobineView()}
      {mode === 'rotation' && rotationView()}
      {mode === 'rails' && railsView()}
      {mode === 'deux' && deuxView()}
      {state.card && <TopCard parts={cardParts(state.card)} />}
      {state.card2 && <TopCard parts={cardParts(state.card2)} y={4 + card1H + 4} />}
    </StageShell>
  );
};
