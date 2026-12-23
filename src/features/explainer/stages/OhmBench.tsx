/**
 * Banc de la loi d'Ohm (2nde, leçon « dipôles passifs ») : générateur réglable, conducteur ohmique 100 Ω,
 * ampèremètre en série, voltmètre en dérivation, graphique U = f(I) qui se construit avec les mesures.
 * L'élève tourne lui-même le bouton du générateur et note ses mesures.
 */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { StageProps } from '../types';
import { Cable, ElectricDefs, Generator, Multimeter, Plug, ResistorBoard } from '../parts/Electric';
import { BANDS_100, BOARD, GENERATOR, MULTIMETER, cablePath, type Pt } from '../parts/electricGeometry';

export type OhmCamera = 'all' | 'generator' | 'ammeter' | 'voltmeter' | 'resistor' | 'bands';
export type OhmLabel = 'generator' | 'resistor' | 'ammeter' | 'voltmeter';

export interface OhmState {
  camera: OhmCamera;
  /** Tension réglée sur le générateur (0 à 12 V). */
  volts: number;
  /** Fiches inversées sur le générateur : le courant change de sens. */
  swapped?: boolean;
  labels?: OhmLabel[];
  glow?: 'generator' | 'resistor' | 'ammeter' | 'voltmeter' | 'series' | 'parallel';
  /** 0 = caché, 1 = petit graphique, 2 = plein écran. */
  graph: 0 | 1 | 2;
  /** Points tracés (tensions en V ; I = U / 100). */
  points?: number[];
  /** Ajoute les mesures notées par l'élève. */
  withUserPoints?: boolean;
  /** Le graphique montre aussi les valeurs négatives. */
  negative?: boolean;
  line?: boolean;
  proportional?: boolean;
  /** 1 = triangle de pente, 2 = triangle + calcul. */
  slope?: 0 | 1 | 2;
  formula?: boolean;
  bands?: boolean;
  /**
   * Cartes plein écran : comparaison du tuyau d'eau (2 temps), code des couleurs, à retenir, associations de
   * résistors (en série puis en dérivation ; « -calc » ajoute le calcul de la résistance équivalente).
   */
  overlay?: 'water' | 'water-narrow' | 'colors' | 'recap' | AssocStep;
}

const R = 100; // Ω
const mA = (v: number) => (v / R) * 1000;

/* ------------------------------------------------------------------ Géométrie du banc (unités SVG, cadre 400 × 300) */

const GEN_POS = { x: 12, y: 14 };
const AMM_POS = { x: 296, y: 10 };
const VOLT_POS = { x: 14, y: 160 };
const VOLT_SCALE = 0.85;
const BOARD_POS = { x: 150, y: 236 };

const add = (p: Pt, q: Pt): Pt => ({ x: p.x + q.x, y: p.y + q.y });
const PLUS = add(GEN_POS, GENERATOR.plus);
const MINUS = add(GEN_POS, GENERATOR.minus);
const KNOB = add(GEN_POS, GENERATOR.knob);
const AMM_COM = add(AMM_POS, MULTIMETER.com);
const AMM_VMA = add(AMM_POS, MULTIMETER.vma);
const VOLT_COM = { x: VOLT_POS.x + MULTIMETER.com.x * VOLT_SCALE, y: VOLT_POS.y + MULTIMETER.com.y * VOLT_SCALE };
const VOLT_VMA = { x: VOLT_POS.x + MULTIMETER.vma.x * VOLT_SCALE, y: VOLT_POS.y + MULTIMETER.vma.y * VOLT_SCALE };
const POST_A = add(BOARD_POS, BOARD.a);
const POST_B = add(BOARD_POS, BOARD.b);

const CAMERAS: Record<OhmCamera, [number, number, number, number]> = {
  all: [0, 0, 400, 300],
  generator: [-23, -4, 200, 150],
  ammeter: [228, 0, 226.7, 170],
  voltmeter: [-2, 128, 280, 210],
  resistor: [140, 209, 130, 97.5],
  bands: [170, 233, 68, 51],
};

const INSET = { x: 152, y: 14, w: 134, h: 100.5 };
const FULL = { x: 14, y: 10, w: 372, h: 279 };

/* ------------------------------------------------------------------ Animation des grandeurs */

type Vals = { cx: number; cy: number; cw: number; ch: number; volts: number; swap: number; graph: number; neg: number };
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function useTween(target: Vals, ms: number, still: boolean): Vals {
  const [cur, setCur] = useState(target);
  const from = useRef(target);
  const curRef = useRef(target);
  const key = JSON.stringify(target);
  useEffect(() => {
    const to = JSON.parse(key) as Vals;
    if (still) {
      curRef.current = to;
      return;
    }
    from.current = curRef.current;
    // L'horloge de départ est celle de la première image (elle peut différer de performance.now()).
    let start = -1;
    let raf = 0;
    const step = (now: number) => {
      if (start < 0) start = now;
      const t = Math.max(0, Math.min(1, (now - start) / ms));
      const e = ease(t);
      const next = {} as Vals;
      (Object.keys(to) as (keyof Vals)[]).forEach((k) => {
        next[k] = from.current[k] + (to[k] - from.current[k]) * e;
      });
      curRef.current = next;
      setCur(next);
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [key, ms, still]);
  // Aperçu figé : directement l'état final, sans transition.
  return still ? target : cur;
}

/** Points lumineux qui avancent dans les câbles : vitesse proportionnelle à l'intensité, sens = sens du courant. */
const CurrentFlow: React.FC<{ paths: string[]; milliamps: number; still?: boolean; zoom: number }> = ({ paths, milliamps, still, zoom }) => {
  // Taille des points constante à l'écran quand la caméra zoome
  const refs = useRef<(SVGPathElement | null)[]>([]);
  const speed = useRef(0);
  useEffect(() => {
    speed.current = milliamps * 0.55;
  }, [milliamps]);
  useEffect(() => {
    if (still) return;
    let raf = 0;
    let phase = 0;
    let last = -1;
    const step = (now: number) => {
      if (last < 0) last = now;
      phase -= (speed.current * Math.max(0, Math.min(100, now - last))) / 1000;
      last = now;
      refs.current.forEach((el) => el?.setAttribute('stroke-dashoffset', phase.toFixed(2)));
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [still]);
  const visible = Math.abs(milliamps) > 0.4;
  const z = Math.min(1, 1.4 / zoom);
  const dash = `0.1 ${(11 * z).toFixed(2)}`;
  return (
    <g opacity={visible ? 1 : 0} style={{ transition: 'opacity .4s' }} pointerEvents="none">
      {paths.map((d, i) => (
        <g key={i}>
          <path ref={(el) => { refs.current[i * 2] = el; }} d={d} fill="none" stroke="#7DD3FC" strokeOpacity={0.45} strokeWidth={5.5 * z} strokeLinecap="round" strokeDasharray={dash} />
          <path ref={(el) => { refs.current[i * 2 + 1] = el; }} d={d} fill="none" stroke="#F0F9FF" strokeWidth={2.6 * z} strokeLinecap="round" strokeDasharray={dash} />
        </g>
      ))}
    </g>
  );
};

/* ------------------------------------------------------------------ Étiquettes */

/** Étiquette à taille d'écran constante : `zoom` = grossissement de la caméra (on divise pour compenser). */
const Callout: React.FC<{ x: number; y: number; to: Pt; text: string; zoom: number }> = ({ x, y, to, text, zoom }) => {
  const s = 1 / zoom;
  const size = 9.5 * s;
  const w = text.length * size * 0.58 + 14 * s;
  const h = size + 8 * s;
  return (
    <g className="el-fade">
      <line x1={x} y1={y} x2={to.x} y2={to.y} stroke="#FFFFFF" strokeWidth={1.2 * s} strokeDasharray={`${2.5 * s} ${2.5 * s}`} />
      <circle cx={to.x} cy={to.y} r={2.4 * s} fill="#FFFFFF" />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} fill="#FFFFFF" />
      <text x={x} y={y + size * 0.36} fontSize={size} fontWeight={800} fill="#0F172A" textAnchor="middle">{text}</text>
    </g>
  );
};

/* ------------------------------------------------------------------ Graphique U = f(I) */

const BLUE = '#2563EB';
const GREEN = '#16A34A';
const ORANGE = '#EA580C';

interface GraphProps {
  neg: number;
  points: { u: number; key: string }[];
  line: boolean;
  proportional: boolean;
  slope: number;
  formula: boolean;
  detailed: boolean;
}

const Graph: React.FC<GraphProps> = ({ neg, points, line, proportional, slope, formula, detailed }) => {
  // Zone de tracé dans un repère local 360 × 270
  const X0 = 50;
  const X1 = 340;
  const Y0 = 24;
  const Y1 = 236;
  const xmin = -130 * neg;
  const xmax = 130;
  const ymin = -13 * neg;
  const ymax = 13;
  const sx = (i: number) => X0 + ((i - xmin) / (xmax - xmin)) * (X1 - X0);
  const sy = (u: number) => Y1 - ((u - ymin) / (ymax - ymin)) * (Y1 - Y0);
  const ox = sx(0);
  const oy = sy(0);
  const ticksX: number[] = [];
  for (let i = Math.ceil(xmin / 20) * 20; i <= 120; i += 20) if (i !== 0) ticksX.push(i);
  const ticksU: number[] = [];
  for (let u = Math.ceil(ymin / 2) * 2; u <= 12; u += 2) if (u !== 0) ticksU.push(u);
  const labelEvery = neg > 0.5 ? 40 : 20;
  const uEvery = neg > 0.5 ? 4 : 2;
  const fmt = (n: number) => String(n).replace('-', '−');
  return (
    <g>
      <rect width={360} height={270} rx={16} fill="#FFFFFF" />
      <rect width={360} height={270} rx={16} fill="none" stroke="#CBD5E1" strokeWidth={1.2} />
      {/* quadrillage */}
      {ticksX.map((i) => <line key={`gx${i}`} x1={sx(i)} y1={Y0} x2={sx(i)} y2={Y1} stroke="#E2E8F0" strokeWidth={0.8} />)}
      {ticksU.map((u) => <line key={`gy${u}`} x1={X0} y1={sy(u)} x2={X1} y2={sy(u)} stroke="#E2E8F0" strokeWidth={0.8} />)}
      {/* axes */}
      <line x1={X0 - 4} y1={oy} x2={X1 + 8} y2={oy} stroke={GREEN} strokeWidth={2} />
      <path d={`M${X1 + 12} ${oy} l-8 -4 v8 z`} fill={GREEN} />
      <line x1={ox} y1={Y1 + 4} x2={ox} y2={Y0 - 10} stroke={BLUE} strokeWidth={2} />
      <path d={`M${ox} ${Y0 - 14} l-4 8 h8 z`} fill={BLUE} />
      <text x={X1 + 4} y={oy - 8} fontSize={detailed ? 12 : 16} fontWeight={800} fill={GREEN} textAnchor="end">I (mA)</text>
      <text x={ox + 8} y={Y0 - 2} fontSize={detailed ? 12 : 16} fontWeight={800} fill={BLUE}>U (V)</text>
      {detailed &&
        ticksX.filter((i) => i % labelEvery === 0).map((i) => (
          <text key={`lx${i}`} x={sx(i)} y={oy + 14} fontSize={10} fontWeight={600} fill="#475569" textAnchor="middle">{fmt(i)}</text>
        ))}
      {detailed &&
        ticksU.filter((u) => u % uEvery === 0).map((u) => (
          <text key={`ly${u}`} x={ox - 6} y={sy(u) + 3.5} fontSize={10} fontWeight={600} fill="#475569" textAnchor="end">{fmt(u)}</text>
        ))}
      <text x={ox - 6} y={neg > 0.5 ? oy - 6 : oy + 13} fontSize={detailed ? 10 : 14} fontWeight={700} fill="#0F172A" textAnchor="end">O</text>

      {/* proportionnalité */}
      {proportional && (
        <g className="el-fade">
          {[2, 4].map((u) => (
            <g key={u}>
              <line x1={sx(mA(u))} y1={sy(u)} x2={sx(mA(u))} y2={oy} stroke={GREEN} strokeWidth={1.4} strokeDasharray="4 3" />
              <line x1={sx(mA(u))} y1={sy(u)} x2={ox} y2={sy(u)} stroke={BLUE} strokeWidth={1.4} strokeDasharray="4 3" />
              <circle cx={sx(mA(u))} cy={sy(u)} r={6.5} fill="none" stroke="#0F172A" strokeWidth={1.6} />
            </g>
          ))}
          <path d={`M${sx(20)} ${oy + 22} Q${sx(30)} ${oy + 34} ${sx(40)} ${oy + 22}`} fill="none" stroke={GREEN} strokeWidth={1.8} />
          <path d={`M${sx(40)} ${oy + 22} l-6 -1 l3 5 z`} fill={GREEN} />
          <text x={sx(30)} y={oy + 46} fontSize={13} fontWeight={800} fill={GREEN} textAnchor="middle">× 2</text>
          <path d={`M${ox - 26} ${sy(2)} Q${ox - 38} ${sy(3)} ${ox - 26} ${sy(4)}`} fill="none" stroke={BLUE} strokeWidth={1.8} />
          <path d={`M${ox - 26} ${sy(4)} l-1 6 l5 -3 z`} fill={BLUE} />
          <text x={ox - 42} y={sy(3) + 4} fontSize={13} fontWeight={800} fill={BLUE} textAnchor="end">× 2</text>
        </g>
      )}

      {/* triangle de pente */}
      {slope > 0 && (
        <g className="el-fade">
          <path d={`M${ox} ${oy} L${sx(60)} ${oy} L${sx(60)} ${sy(6)} Z`} fill={ORANGE} fillOpacity={0.12} stroke={ORANGE} strokeWidth={2} strokeLinejoin="round" />
          <text x={(ox + sx(60)) / 2} y={oy + 26} fontSize={12} fontWeight={800} fill={GREEN} textAnchor="middle">ΔI = 60 mA</text>
          <text x={sx(60) + 6} y={(oy + sy(6)) / 2 + 4} fontSize={12} fontWeight={800} fill={BLUE}>ΔU = 6 V</text>
        </g>
      )}

      {/* droite */}
      {line && (() => {
        const x1 = sx(xmin);
        const y1 = sy(xmin / 10);
        const x2 = sx(xmax);
        const y2 = sy(xmax / 10);
        const len = Math.ceil(Math.hypot(x2 - x1, y2 - y1)) + 2;
        return (
          <line
            key={neg > 0.5 ? 'n' : 'p'}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={ORANGE}
            strokeWidth={2.6}
            strokeLinecap="round"
            strokeDasharray={len}
            className="el-draw"
            style={{ ['--len' as string]: len }}
          />
        );
      })()}

      {/* points de mesure */}
      {points.map((p) => (
        <g key={p.key} className="el-pop" style={{ transformOrigin: `${sx(mA(p.u))}px ${sy(p.u)}px` }}>
          <circle cx={sx(mA(p.u))} cy={sy(p.u)} r={detailed ? 5 : 7} fill={BLUE} stroke="#FFFFFF" strokeWidth={2} />
        </g>
      ))}

      {/* calcul de la pente */}
      {slope > 1 && !formula && (
        <g className="el-fade">
          <rect x={X0 + 8} y={Y0 + 4} width={150} height={62} rx={10} fill="#FFF7ED" stroke={ORANGE} strokeWidth={1.2} />
          <text x={X0 + 18} y={Y0 + 22} fontSize={12} fontWeight={800} fill="#7C2D12">Pente = ΔU / ΔI</text>
          <text x={X0 + 18} y={Y0 + 39} fontSize={11.5} fontWeight={700} fill="#7C2D12">= 6 V / 0,060 A</text>
          <text x={X0 + 18} y={Y0 + 56} fontSize={12.5} fontWeight={900} fill={ORANGE}>= 100 Ω</text>
        </g>
      )}

      {/* loi d'Ohm */}
      {formula && (
        <g className="el-fade">
          <rect x={X0 + 8} y={Y0 + 4} width={140} height={56} rx={12} fill="#FFFFFF" stroke="#0F172A" strokeWidth={1.6} />
          <text x={X0 + 78} y={Y0 + 34} fontSize={24} fontWeight={800} textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">
            <tspan fill={BLUE}>U</tspan>
            <tspan fill="#0F172A" fontStyle="normal"> = </tspan>
            <tspan fill={ORANGE}>R</tspan>
            <tspan fill="#0F172A" fontStyle="normal"> × </tspan>
            <tspan fill={GREEN}>I</tspan>
          </text>
          <text x={X0 + 78} y={Y0 + 51} fontSize={10} fontWeight={700} fill="#475569" textAnchor="middle">R = 100 Ω, la pente</text>
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Cartes plein écran */

/** Le circuit comme un tuyau d'eau : la pompe pousse (tension), l'eau passe (intensité), le passage étroit freine (résistance). */
const WaterCard: React.FC<{ narrow: boolean }> = ({ narrow }) => {
  // Boucle de tuyau (sens des aiguilles d'une montre, départ en haut de la pompe)
  const loop = 'M70 80 L70 70 Q70 40 100 40 L300 40 Q330 40 330 70 L330 140 Q330 170 300 170 L100 170 Q70 170 70 140 L70 130';
  const rows = [
    { c: BLUE, a: 'La pompe pousse l’eau', b: 'la tension U' },
    { c: GREEN, a: 'L’eau qui passe chaque seconde', b: 'l’intensité I' },
    ...(narrow ? [{ c: ORANGE, a: 'Le passage étroit freine', b: 'la résistance R' }] : []),
  ];
  return (
    <g className="el-fade">
      <rect x={14} y={10} width={372} height={280} rx={18} fill="#F0F7FF" />
      {/* tuyau */}
      <path d={loop} fill="none" stroke="#64748B" strokeWidth={16} strokeLinecap="round" />
      <path d={loop} fill="none" stroke="#7DD3FC" strokeWidth={11} strokeLinecap="round" />
      <path d={loop} fill="none" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" strokeDasharray="0.1 13" className="el-flow" opacity={0.95} />
      {/* passage étroit (parois épaissies) */}
      <g>
        <rect x={226} y={31} width={60} height={6.5} rx={3} fill="#64748B" />
        <rect x={226} y={42.5} width={60} height={6.5} rx={3} fill="#64748B" />
        {narrow && <rect x={220} y={24} width={72} height={32} rx={10} fill="none" stroke={ORANGE} strokeWidth={2.5} className="el-pulse" />}
      </g>
      {/* pompe */}
      <circle cx={70} cy={105} r={26} fill="#FFFFFF" stroke={BLUE} strokeWidth={3.5} />
      <g className="el-spin" style={{ transformOrigin: '70px 105px' }}>
        {[0, 120, 240].map((a) => (
          <path key={a} d="M70 105 Q78 92 70 84 Q64 95 70 105 Z" fill={BLUE} transform={`rotate(${a} 70 105)`} />
        ))}
      </g>
      <circle cx={70} cy={105} r={3.5} fill="#0F172A" />
      <text x={110} y={110} fontSize={12} fontWeight={800} fill={BLUE}>Pompe</text>
      {/* sens de l'eau : vers la droite en haut, vers la gauche en bas */}
      <path d="M210 60 l-10 -6 v12 z" fill={GREEN} />
      <path d="M190 150 l10 -6 v12 z" fill={GREEN} />
      {narrow && <text x={256} y={74} fontSize={11.5} fontWeight={800} fill={ORANGE} textAnchor="middle">Passage étroit</text>}
      {/* légende */}
      {rows.map((r, i) => (
        <g key={r.b} className="el-fade">
          <circle cx={42} cy={204 + i * 27} r={6} fill={r.c} />
          <text x={56} y={208.5 + i * 27} fontSize={12} fontWeight={600} fill="#334155">
            {r.a} <tspan fill="#94A3B8">→</tspan> <tspan fontWeight={900} fill={r.c}>{r.b}</tspan>
          </text>
        </g>
      ))}
    </g>
  );
};

const COLORS = [
  { n: 0, name: 'noir', c: '#111111', w: 'Ne' },
  { n: 1, name: 'marron', c: '#7A3E12', w: 'Manger' },
  { n: 2, name: 'rouge', c: '#DC2626', w: 'Rien' },
  { n: 3, name: 'orange', c: '#F97316', w: 'Ou' },
  { n: 4, name: 'jaune', c: '#FACC15', w: 'Jeûner,' },
  { n: 5, name: 'vert', c: '#16A34A', w: 'Voilà' },
  { n: 6, name: 'bleu', c: '#2563EB', w: 'Bien' },
  { n: 7, name: 'violet', c: '#7C3AED', w: 'Votre' },
  { n: 8, name: 'gris', c: '#9CA3AF', w: 'Grande' },
  { n: 9, name: 'blanc', c: '#FFFFFF', w: 'Bonté' },
];

const ColorsCard: React.FC = () => (
  <g className="el-fade">
    <rect x={14} y={10} width={372} height={280} rx={18} fill="#FFFFFF" />
    <text x={200} y={36} fontSize={15} fontWeight={900} fill="#0F172A" textAnchor="middle">Astuce : l’ordre des couleurs</text>
    <text x={200} y={56} fontSize={10.5} fontWeight={600} fill="#475569" textAnchor="middle">Chaque mot commence comme sa couleur :</text>
    {COLORS.map((k, i) => {
      const col = i < 5 ? 0 : 1;
      const row = i % 5;
      const x = 34 + col * 182;
      const y = 82 + row * 41;
      return (
        <g key={k.n}>
          <rect x={x - 6} y={y - 15} width={170} height={34} rx={10} fill="#F8FAFC" />
          <circle cx={x + 12} cy={y + 2} r={11} fill={k.c} stroke="#94A3B8" strokeWidth={k.name === 'blanc' ? 1.2 : 0} />
          <text x={x + 12} y={y + 6.5} fontSize={12} fontWeight={900} fill={['jaune', 'blanc', 'gris'].includes(k.name) ? '#0F172A' : '#FFFFFF'} textAnchor="middle">{k.n}</text>
          <text x={x + 32} y={y + 6} fontSize={13} fontWeight={800} fill="#0F172A">
            <tspan fill={BLUE}>{k.w.charAt(0)}</tspan>
            {k.w.slice(1)}
          </text>
          <text x={x + 158} y={y + 6} fontSize={10.5} fontWeight={600} fill="#64748B" textAnchor="end">{k.name}</text>
        </g>
      );
    })}
  </g>
);

const RecapCard: React.FC = () => (
  <g className="el-fade">
    <rect x={14} y={10} width={372} height={280} rx={18} fill="#FFFFFF" />
    <text x={200} y={40} fontSize={15} fontWeight={900} fill="#0F172A" textAnchor="middle">À retenir</text>
    <rect x={110} y={54} width={180} height={58} rx={14} fill="#EFF6FF" stroke={BLUE} strokeWidth={1.4} />
    <text x={200} y={93} fontSize={30} fontWeight={800} textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic">
      <tspan fill={BLUE}>U</tspan>
      <tspan fill="#0F172A" fontStyle="normal"> = </tspan>
      <tspan fill={ORANGE}>R</tspan>
      <tspan fill="#0F172A" fontStyle="normal"> × </tspan>
      <tspan fill={GREEN}>I</tspan>
    </text>
    {[
      { c: BLUE, k: 'U', t: 'tension, en volts (V)' },
      { c: ORANGE, k: 'R', t: 'résistance, en ohms (Ω)' },
      { c: GREEN, k: 'I', t: 'intensité, en ampères (A) : convertis les mA' },
    ].map((r, i) => (
      <g key={r.k}>
        <circle cx={50} cy={138 + i * 30} r={10} fill={r.c} />
        <text x={50} y={142.5 + i * 30} fontSize={12} fontWeight={900} fill="#FFFFFF" textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic">{r.k}</text>
        <text x={68} y={142.5 + i * 30} fontSize={12.5} fontWeight={700} fill="#1E293B">{r.t}</text>
      </g>
    ))}
    <line x1={40} y1={222} x2={360} y2={222} stroke="#E2E8F0" strokeWidth={1.2} />
    <text x={40} y={246} fontSize={12.5} fontWeight={800} fill="#0F172A">
      Conductance : <tspan fontFamily="Georgia, serif" fontStyle="italic">G</tspan> = 1 / <tspan fontFamily="Georgia, serif" fontStyle="italic">R</tspan>, en siemens (S)
    </text>
    <text x={40} y={268} fontSize={11} fontWeight={600} fill="#475569">Plus R est petite, plus le courant passe facilement.</text>
  </g>
);

export type AssocStep = 'series' | 'series-calc' | 'parallel' | 'parallel-calc';
const isAssoc = (o: OhmState['overlay']): o is AssocStep => !!o && /^(series|parallel)/.test(o);

/** R avec un indice (R₁, R₂, Rₑ) : indice plus petit et abaissé. */
const Rsub: React.FC<{ i: string; c?: string }> = ({ i, c = ORANGE }) => (
  <>
    <tspan fill={c} fontStyle="italic" fontFamily="Georgia, 'Times New Roman', serif">R</tspan>
    <tspan fill={c} fontSize="68%" baselineShift="sub">{i}</tspan>
  </>
);

/** Un résistor dessiné comme sur les schémas (rectangle), avec son nom au-dessus et sa valeur dedans. */
const SchemaResistor: React.FC<{ x: number; y: number; i: string; ohms: number; nameLeft?: boolean }> = ({ x, y, i, ohms, nameLeft }) => (
  <g>
    <rect x={x - 27} y={y - 10} width={54} height={20} rx={3} fill="#FFF7ED" stroke={ORANGE} strokeWidth={2.5} />
    <text x={x} y={y + 4} fontSize={10.5} fontWeight={800} fill="#9A3412" textAnchor="middle">{ohms} Ω</text>
    {nameLeft ? (
      <text x={x - 50} y={y - 8} fontSize={11.5} fontWeight={800} textAnchor="middle"><Rsub i={i} /></text>
    ) : (
      <text x={x} y={y - 19} fontSize={12} fontWeight={800} textAnchor="middle"><Rsub i={i} /></text>
    )}
  </g>
);

const Wire: React.FC<{ d: string }> = ({ d }) => (
  <>
    <path d={d} fill="none" stroke="#334155" strokeWidth={3} strokeLinejoin="round" />
    <path d={d} fill="none" stroke={GREEN} strokeWidth={3.6} strokeLinecap="round" strokeDasharray="0.1 13" className="el-flow" />
  </>
);

/** Tuyau(x) d'eau : tous les bords d'abord, puis l'eau, puis les gouttes (pas de raccord visible aux embranchements). */
const Pipes: React.FC<{ paths: string[] }> = ({ paths }) => (
  <>
    {paths.map((d) => <path key={`o${d}`} d={d} fill="none" stroke="#64748B" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />)}
    {paths.map((d) => <path key={`i${d}`} d={d} fill="none" stroke="#7DD3FC" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />)}
    {paths.map((d) => (
      <path key={`f${d}`} d={d} fill="none" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" strokeDasharray="0.1 11" className="el-flow" opacity={0.95} />
    ))}
  </>
);

/** Passage étroit sur un tuyau horizontal (parois épaissies), centré en (x, y). */
const Narrow: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g fill="#64748B">
    <rect x={x - 16} y={y - 7.5} width={32} height={4.5} rx={2} />
    <rect x={x - 16} y={y + 3} width={32} height={4.5} rx={2} />
  </g>
);

const Node: React.FC<{ x: number; y: number; label?: string }> = ({ x, y, label }) => (
  <g>
    <circle cx={x} cy={y} r={4.5} fill="#0F172A" />
    {label && <text x={x} y={y - 10} fontSize={12} fontWeight={900} fill="#0F172A" textAnchor="middle">{label}</text>}
  </g>
);

/** Associations de résistors : en série (à la file) ou en dérivation (côte à côte), circuit + tuyau d'eau + calcul. */
const AssocCard: React.FC<{ step: AssocStep }> = ({ step }) => {
  const parallel = step.startsWith('parallel');
  const calc = step.endsWith('calc');
  return (
    <g className="el-fade" key={parallel ? 'p' : 's'}>
      <rect x={14} y={10} width={372} height={280} rx={18} fill="#FFFFFF" />
      <text x={200} y={34} fontSize={15} fontWeight={900} fill="#0F172A" textAnchor="middle">
        {parallel ? 'En dérivation : côte à côte' : 'En série : à la file'}
      </text>
      <text x={200} y={51} fontSize={10.5} fontWeight={600} fill="#475569" textAnchor="middle">
        {parallel ? 'Deux chemins : le courant passe plus facilement' : 'Un seul chemin : le courant est freiné deux fois'}
      </text>
      {parallel ? (
        <>
          <Wire d="M48 104 L100 104" />
          <Wire d="M100 104 L100 80 L300 80 L300 104" />
          <Wire d="M100 104 L100 128 L300 128 L300 104" />
          <Wire d="M300 104 L352 104" />
          <SchemaResistor x={200} y={80} i="1" ohms={40} nameLeft />
          <SchemaResistor x={200} y={128} i="2" ohms={60} nameLeft />
          <Node x={100} y={104} />
          <Node x={300} y={104} />
          <Pipes paths={['M48 170 L110 170 Q120 170 126 160 L274 160 Q280 170 290 170 L352 170', 'M110 170 Q120 170 126 181 L274 181 Q280 170 290 170']} />
          <Narrow x={200} y={160} />
          <Narrow x={200} y={181} />
        </>
      ) : (
        <>
          <Wire d="M48 104 L352 104" />
          <SchemaResistor x={133} y={104} i="1" ohms={40} />
          <SchemaResistor x={267} y={104} i="2" ohms={60} />
          <Pipes paths={['M48 168 L352 168']} />
          <Narrow x={133} y={168} />
          <Narrow x={267} y={168} />
        </>
      )}
      <Node x={48} y={104} label="A" />
      <Node x={352} y={104} label="B" />
      <path d="M190 104 m-6 -5 l9 5 l-9 5 z" fill={GREEN} opacity={parallel ? 0 : 1} />
      {calc && (
        <g className="el-fade">
          <rect x={44} y={200} width={312} height={80} rx={14} fill="#EFF6FF" stroke={BLUE} strokeWidth={1.4} />
          {parallel ? (
            <>
              <text x={200} y={226} fontSize={15} fontWeight={800} fill="#0F172A" textAnchor="middle">
                <Rsub i="e" c={BLUE} /> = (<Rsub i="1" /> × <Rsub i="2" />) ÷ (<Rsub i="1" /> + <Rsub i="2" />)
              </text>
              <text x={200} y={249} fontSize={14} fontWeight={800} fill="#0F172A" textAnchor="middle">
                = 2 400 ÷ 100 = <tspan fill={BLUE}>24 Ω</tspan>
              </text>
              <text x={200} y={269} fontSize={10.5} fontWeight={700} fill="#475569" textAnchor="middle">Toujours moins que la plus petite (40 Ω)</text>
            </>
          ) : (
            <>
              <text x={200} y={226} fontSize={16} fontWeight={800} fill="#0F172A" textAnchor="middle">
                <Rsub i="e" c={BLUE} /> = <Rsub i="1" /> + <Rsub i="2" />
              </text>
              <text x={200} y={249} fontSize={14} fontWeight={800} fill="#0F172A" textAnchor="middle">
                = 40 + 60 = <tspan fill={BLUE}>100 Ω</tspan>
              </text>
              <text x={200} y={269} fontSize={10.5} fontWeight={700} fill="#475569" textAnchor="middle">Toujours plus que la plus grande (60 Ω)</text>
            </>
          )}
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Scène */

const DEFAULT_USER = [6, 8, 10];

export const OhmBench: React.FC<StageProps<OhmState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const [userVolts, setUserVolts] = useState(2);
  const [userPoints, setUserPoints] = useState<number[]>([]);
  const doneSent = useRef(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const knobRef = useRef<SVGGElement>(null);

  // Après la scène de mesures, s'il n'a rien noté (scène passée), on prend des mesures types.
  const pointsUser = state.withUserPoints ? (interactive || userPoints.length >= 3 ? userPoints : DEFAULT_USER) : [];

  const cam = CAMERAS[state.camera];
  const target: Vals = {
    cx: cam[0],
    cy: cam[1],
    cw: cam[2],
    ch: cam[3],
    volts: interactive ? userVolts : state.volts,
    swap: state.swapped ? 1 : 0,
    graph: state.graph,
    neg: state.negative ? 1 : 0,
  };
  const v = useTween(target, interactive ? 320 : 1150, !!still);

  useEffect(() => {
    doneSent.current = false;
  }, [sceneIndex]);

  const taken = [...(state.points ?? []), ...userPoints];
  const notePoint = () => {
    if (userVolts <= 0 || taken.includes(userVolts)) return;
    const next = [...userPoints, userVolts].sort((a, b) => a - b);
    setUserPoints(next);
    if (next.length >= 3 && !doneSent.current) {
      doneSent.current = true;
      onInteractiveDone();
    }
  };

  // Le bouton du générateur se tourne au doigt pendant la scène interactive.
  const onKnobDown = useCallback(
    (e: PointerEvent) => {
      const svg = svgRef.current;
      if (!svg) return;
      e.preventDefault();
      const ctm = svg.getScreenCTM();
      if (!ctm) return;
      const pt = svg.createSVGPoint();
      pt.x = KNOB.x;
      pt.y = KNOB.y;
      const c = pt.matrixTransform(ctm);
      const move = (ev: PointerEvent) => {
        let a = (Math.atan2(ev.clientY - c.y, ev.clientX - c.x) * 180) / Math.PI + 90;
        if (a > 180) a -= 360;
        a = Math.max(-135, Math.min(135, a));
        setUserVolts(Math.round(((a + 135) / 270) * 12));
      };
      const up = () => {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
      };
      move(e);
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
    },
    [],
  );
  useEffect(() => {
    const el = knobRef.current;
    if (!el || !interactive) return;
    el.addEventListener('pointerdown', onKnobDown);
    return () => el.removeEventListener('pointerdown', onKnobDown);
  }, [interactive, onKnobDown]);

  /* --- valeurs mesurées */
  const pol = v.swap < 0.25 ? 1 : v.swap > 0.75 ? -1 : 0;
  const uMeasured = v.volts * pol;
  const iMeasured = mA(uMeasured);
  const ammText = iMeasured.toFixed(1);
  const voltText = uMeasured.toFixed(2);

  /* --- fiches au générateur (elles s'échangent quand on inverse) */
  const lift = Math.sin(Math.PI * v.swap);
  const redPlug = { x: PLUS.x + (MINUS.x - PLUS.x) * v.swap, y: PLUS.y - 26 * lift };
  const blackPlug = { x: MINUS.x + (PLUS.x - MINUS.x) * v.swap, y: MINUS.y - 38 * lift };

  const endA = { x: POST_A.x, y: POST_A.y - 2 };
  const endB = { x: POST_B.x, y: POST_B.y - 2 };
  const vEndA = { x: POST_A.x + 1, y: POST_A.y + 4 };
  const vEndB = { x: POST_B.x - 1, y: POST_B.y + 4 };

  const redMain = cablePath(redPlug, { x: redPlug.x, y: redPlug.y + 78 }, { x: 124, y: 256 }, endA);
  // le courant suit les pattes du résistor (pas de points sur les anneaux)
  const resistorPath = `M${POST_A.x} ${POST_A.y} L${BOARD_POS.x + 36} ${POST_A.y} M${BOARD_POS.x + 74} ${POST_B.y} L${POST_B.x} ${POST_B.y}`;
  const yellow = cablePath(endB, { x: 300, y: 256 }, { x: AMM_VMA.x, y: 214 }, AMM_VMA);
  const blackCom = cablePath(AMM_COM, { x: AMM_COM.x, y: 190 }, { x: blackPlug.x, y: blackPlug.y + 78 }, blackPlug);
  const voltRed = cablePath(VOLT_VMA, { x: VOLT_VMA.x, y: 292 }, { x: 128, y: 266 }, vEndA);
  const voltBlack = cablePath(VOLT_COM, { x: VOLT_COM.x, y: 302 }, { x: POST_B.x, y: 304 }, vEndB);

  const labels = state.labels ?? [];
  const glow = state.glow;

  /* --- points du graphique */
  const pts = [...(state.points ?? []), ...pointsUser];
  const uniq = Array.from(new Set(pts));
  const graphPoints = uniq.map((u) => ({ u, key: `p${u}` }));

  const g = v.graph;
  const gOpacity = Math.min(1, g);
  const gRect =
    g <= 1
      ? { x: INSET.x + (INSET.w * (1 - (0.85 + 0.15 * g))) / 2, y: INSET.y, w: INSET.w * (0.85 + 0.15 * g), h: INSET.h * (0.85 + 0.15 * g) }
      : {
          x: INSET.x + (FULL.x - INSET.x) * (g - 1),
          y: INSET.y + (FULL.y - INSET.y) * (g - 1),
          w: INSET.w + (FULL.w - INSET.w) * (g - 1),
          h: INSET.h + (FULL.h - INSET.h) * (g - 1),
        };
  const k = 400 / v.cw;

  /* --- commandes de la manipulation */
  const controls = interactive && (
    <div
      className={
        fill
          ? 'rounded-2xl border border-white/15 bg-slate-950/60 p-3.5 text-white shadow-lg backdrop-blur-md'
          : 'mt-3 rounded-2xl border border-blue-200 bg-blue-50/70 p-3.5 dark:border-blue-500/30 dark:bg-blue-500/10'
      }
    >
      <div className="mb-1.5 flex items-baseline justify-between">
        <span className={`text-sm font-bold ${fill ? 'text-white' : 'text-slate-800 dark:text-slate-100'}`}>Bouton du générateur</span>
        <span className={`text-lg font-extrabold tabular-nums ${fill ? 'text-sky-300' : 'text-blue-700 dark:text-sky-300'}`}>{userVolts.toFixed(1).replace('.', ',')} V</span>
      </div>
      <input
        type="range"
        min={0}
        max={12}
        step={1}
        value={userVolts}
        onChange={(e) => setUserVolts(Number(e.target.value))}
        className={`w-full ${fill ? 'accent-sky-400' : 'accent-blue-600'}`}
        aria-label="Tension du générateur"
      />
      <button
        type="button"
        onClick={notePoint}
        disabled={userVolts <= 0 || taken.includes(userVolts)}
        className={
          fill
            ? 'mt-2 w-full rounded-xl bg-blue-600 py-2.5 text-sm font-bold text-white shadow-sm transition active:scale-[0.98] disabled:bg-white/10 disabled:text-white/55'
            : 'mt-2 w-full rounded-xl bg-blue-600 py-2.5 text-sm font-bold text-white shadow-sm transition active:scale-[0.98] disabled:bg-slate-300 disabled:text-slate-500 dark:disabled:bg-slate-700 dark:disabled:text-slate-400'
        }
      >
        {userVolts <= 0 ? 'Monte la tension' : taken.includes(userVolts) ? 'Tourne le bouton vers une autre valeur' : 'Noter la mesure'}
      </button>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {userPoints.map((u) => (
          <span
            key={u}
            className={`rounded-lg px-2 py-1 text-xs font-bold tabular-nums shadow-sm ${fill ? 'bg-white/10 text-white' : 'bg-white text-slate-700 dark:bg-slate-800 dark:text-slate-200'}`}
          >
            U = {u.toFixed(2).replace('.', ',')} V · I = {mA(u).toFixed(1).replace('.', ',')} mA
          </span>
        ))}
        <span className={`ml-auto self-center text-xs font-bold ${fill ? 'text-white/70' : 'text-slate-500 dark:text-slate-400'}`}>{Math.min(3, userPoints.length)} / 3 mesures</span>
      </div>
    </div>
  );

  return (
    <div className={fill ? 'absolute inset-0' : undefined}>
      <div className={fill ? 'absolute inset-0' : 'relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#0E2240]'}>
        <svg
          ref={svgRef}
          viewBox="0 0 400 300"
          className={`absolute inset-0 h-full w-full select-none ${fill ? 'overflow-visible' : ''}`}
          role="img" aria-label="Montage : générateur, conducteur ohmique, ampèremètre et voltmètre">
          <ElectricDefs />
          <defs>
            <pattern id="el-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M20 0H0V20" fill="none" stroke="#1B3A63" strokeWidth={0.7} />
            </pattern>
            <radialGradient id="el-vignette" cx="0.5" cy="0.45" r="0.75">
              <stop offset="0.6" stopColor="#000" stopOpacity={0} />
              <stop offset="1" stopColor="#000" stopOpacity={0.35} />
            </radialGradient>
          </defs>
          <g transform={`scale(${k}) translate(${-v.cx} ${-v.cy})`}>
            <rect x={-3000} y={-3000} width={6400} height={6300} fill="#10284A" />
            <rect x={-3000} y={-3000} width={6400} height={6300} fill="url(#el-grid)" />

            {/* lueurs de mise en valeur des branchements */}
            {glow === 'series' &&
              [redMain, resistorPath, yellow, blackCom].map((d, i) => <path key={i} d={d} stroke="#60A5FA" strokeWidth={13} strokeOpacity={0.5} fill="none" strokeLinecap="round" className="el-pulse" />)}
            {glow === 'parallel' &&
              [voltRed, voltBlack].map((d, i) => <path key={i} d={d} stroke="#60A5FA" strokeWidth={13} strokeOpacity={0.5} fill="none" strokeLinecap="round" className="el-pulse" />)}

            <Generator x={GEN_POS.x} y={GEN_POS.y} volts={v.volts} glow={glow === 'generator'} knobRef={knobRef} knobActive={interactive} />
            <Multimeter x={AMM_POS.x} y={AMM_POS.y} reading={ammText} unit="mA" glow={glow === 'ammeter'} />
            <Multimeter x={VOLT_POS.x} y={VOLT_POS.y} scale={VOLT_SCALE} reading={voltText} unit="V" glow={glow === 'voltmeter'} />
            <ResistorBoard x={BOARD_POS.x} y={BOARD_POS.y} glow={glow === 'resistor'} />

            <Cable d={voltBlack} color="#2A2F38" dark="#07090C" />
            <Cable d={voltRed} color="#E11D2E" dark="#7F1018" />
            <Cable d={yellow} color="#F5B800" dark="#946C00" />
            <Cable d={blackCom} color="#2A2F38" dark="#07090C" />
            <Cable d={redMain} color="#E11D2E" dark="#7F1018" />

            <CurrentFlow paths={[redMain, resistorPath, yellow, blackCom]} milliamps={iMeasured} still={still} zoom={k} />

            <Plug p={redPlug} color="#E11D2E" dark="#7F1018" />
            <Plug p={blackPlug} color="#2A2F38" dark="#07090C" />
            <Plug p={endA} color="#E11D2E" dark="#7F1018" />
            <Plug p={endB} color="#F5B800" dark="#946C00" />
            <Plug p={AMM_VMA} color="#F5B800" dark="#946C00" />
            <Plug p={AMM_COM} color="#2A2F38" dark="#07090C" />
            <Plug p={VOLT_VMA} color="#E11D2E" dark="#7F1018" />
            <Plug p={VOLT_COM} color="#2A2F38" dark="#07090C" />
            <Plug p={vEndA} color="#E11D2E" dark="#7F1018" />
            <Plug p={vEndB} color="#2A2F38" dark="#07090C" />

            {/* lecture des anneaux */}
            {state.bands && (
              <g className="el-fade">
                {BANDS_100.map((b, i) => {
                  const bx = BOARD_POS.x + b.x;
                  const lx = 182 + i * 15.3;
                  return (
                    <g key={i}>
                      <line x1={bx} y1={250.6} x2={lx} y2={246.4} stroke="#FFFFFF" strokeWidth={0.35} />
                      <rect x={lx - 6.4} y={240.2} width={12.8} height={6.4} rx={1.6} fill="#FFFFFF" />
                      <text x={lx} y={244.6} fontSize={3.5} fontWeight={900} fill="#0F172A" textAnchor="middle">{b.digit}</text>
                    </g>
                  );
                })}
                <rect x={185} y={268.6} width={38} height={7.6} rx={2} fill="#0F172A" />
                <text x={204} y={273.8} fontSize={3.9} fontWeight={900} fill="#FFFFFF" textAnchor="middle">10 × 10 = 100 Ω</text>
              </g>
            )}

            {labels.includes('generator') && <Callout x={150} y={3} to={{ x: 128, y: 16 }} text="Générateur" zoom={k} />}
            {labels.includes('resistor') && <Callout x={205} y={225} to={{ x: 205, y: 250 }} text="Conducteur ohmique" zoom={k} />}
            {labels.includes('ammeter') && <Callout x={240} y={84} to={{ x: 296, y: 84 }} text="Ampèremètre" zoom={k} />}
            {labels.includes('voltmeter') && <Callout x={52} y={146} to={{ x: 52, y: 161 }} text="Voltmètre" zoom={k} />}
          </g>
          {!fill && <rect width={400} height={300} fill="url(#el-vignette)" pointerEvents="none" />}

          {/* graphique (petit en haut, puis plein écran) */}
          {g > 0.01 && (
            <g opacity={gOpacity} transform={`translate(${gRect.x} ${gRect.y}) scale(${gRect.w / 360})`}>
              <g filter="url(#el-shadow)">
                <Graph
                  neg={v.neg}
                  points={graphPoints}
                  line={!!state.line}
                  proportional={!!state.proportional}
                  slope={state.slope ?? 0}
                  formula={!!state.formula}
                  detailed={g > 1.5}
                />
              </g>
            </g>
          )}

          {state.overlay && <rect x={-3000} y={-3000} width={6400} height={6300} fill="#020617" opacity={0.55} className="el-fade" />}
          {(state.overlay === 'water' || state.overlay === 'water-narrow') && <WaterCard narrow={state.overlay === 'water-narrow'} />}
          {state.overlay === 'colors' && <ColorsCard />}
          {state.overlay === 'recap' && <RecapCard />}
          {isAssoc(state.overlay) && <AssocCard step={state.overlay} />}
        </svg>
      </div>

      {fill ? controlsHost && controls && createPortal(controls, controlsHost) : controls}

      <style>{`
        .el-pulse{animation:el-pulse 1.4s ease-in-out infinite}
        @keyframes el-pulse{0%,100%{opacity:.35}50%{opacity:1}}
        .el-fade{animation:el-fade .6s ease-out both}
        @keyframes el-fade{from{opacity:0}to{opacity:1}}
        .el-pop{animation:el-pop .5s cubic-bezier(.3,1.6,.5,1) both}
        @keyframes el-pop{from{transform:scale(0)}to{transform:scale(1)}}
        .el-draw{stroke-dashoffset:0;animation:el-draw 1.3s ease-out both}
        @keyframes el-draw{from{stroke-dashoffset:var(--len)}to{stroke-dashoffset:0}}
        .el-flow{animation:el-flow .7s linear infinite}
        @keyframes el-flow{to{stroke-dashoffset:-13}}
        .el-spin{animation:el-spin 1.6s linear infinite}
        @keyframes el-spin{to{transform:rotate(360deg)}}
      `}</style>
    </div>
  );
};
