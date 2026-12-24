/**
 * Les trois référentiels (2nde, leçon 1 « Le mouvement », mini-leçon 2) : un seul dessin qu'on dézoome,
 *  - la rue : Yao à vélo, une pomme qui tombe, un repère collé au sol (référentiel terrestre) ;
 *  - la Terre vue d'au-dessus du pôle Nord : elle tourne sur elle-même, « toi » et ton repère collé au sol tournent
 *    avec elle ; les axes du référentiel géocentrique visent trois étoiles lointaines et ne tournent pas ; un
 *    satellite, la Lune ;
 *  - le système solaire : la Terre et Mars autour du Soleil. En gardant la Terre au centre, Mars fait des boucles ;
 *    avec le Soleil au centre (Copernic), un tour tout simple.
 * Le zoom est continu (chaque niveau est un calque agrandi ou réduit autour du point qui le relie au suivant) :
 * l'élève le fait lui-même au curseur.
 */
import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { StageProps } from '../types';

export type SpaceLevel = 'ground' | 'earth' | 'sun';

export interface SpaceState {
  level: SpaceLevel;
  /** Nom du référentiel en haut (une fois qu'il a été présenté). */
  badge?: boolean;
  /** Rue : repère lié au sol (O, x, y). */
  groundAxes?: boolean;
  /** Rue : une pomme qui tombe de l'arbre. */
  apple?: boolean;
  /** Terre : « toi » sur le sol, avec ton repère collé au sol (il tourne avec la Terre). */
  spot?: boolean;
  /** Terre : flèche de rotation et sa durée. */
  spin?: '24h' | 'sideral';
  /** Axes vers trois étoiles lointaines (autour de la Terre ou du Soleil). */
  starAxes?: boolean;
  satellite?: boolean;
  moon?: boolean;
  /** Soleil : Mars ; 'geo' = la Terre gardée au centre (boucles), 'helio' = le Soleil au centre. */
  mars?: 'geo' | 'helio';
  /** Soleil : vitesse de la Terre (30 km/s). */
  speed?: boolean;
  /** Mise en valeur (cercle qui pulse). */
  focus?: 'cyclist' | 'apple' | 'earth' | 'satellite' | 'moon' | 'mars' | 'sun';
  overlay?: 'recap';
}

/* ------------------------------------------------------------------ Monde */

const LEVEL_Z: Record<SpaceLevel, number> = { ground: 0, earth: 1, sun: 2 };
const C = { x: 200, y: 150 };
/** Point de la rue qui devient « toi » sur la Terre quand on dézoome. */
const G = { x: 200, y: 262 };
const R_E = 46;
const SPIN_T = 12; // s pour un tour de la Terre sur elle-même (1 s ≈ 2 h)
const SAT_R = 76;
const SAT_T = 5;
const MOON_R = 124;
const MOON_T = 90;
const ORB_E = 56;
const YEAR = 6; // s pour un tour de la Terre autour du Soleil
const ORB_M = 85; // 1,52 fois l'orbite de la Terre
const MARS_T = YEAR * 1.881;
const E_DOT = 6;
const K1 = 8; // rue → Terre
const K2 = R_E / E_DOT; // Terre → système solaire
const ZOOM_S = 1.6; // s par niveau de zoom
const GEO_S = 1.4; // s pour recentrer sur la Terre ou le Soleil
const STILL_T = 3;
const STILL_SIM = 30;
const TRAIL = 26;
const TAU = Math.PI * 2;

const BLUE = '#2563EB';
const SKY_BLUE = '#60A5FA';
const GREEN = '#16A34A';
const ORANGE = '#EA580C';
const AMBER = '#F59E0B';

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (e0: number, e1: number, x: number) => {
  const k = clamp01((x - e0) / (e1 - e0));
  return k * k * (3 - 2 * k);
};
const ease = (p: number) => (p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2);
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
type Pt = { x: number; y: number };
const polar = (r: number, a: number, c: Pt = C): Pt => ({ x: c.x + r * Math.cos(a), y: c.y - r * Math.sin(a) });
/** Positions autour du Soleil (temps simulé s). Même départ : Mars est en face de la Terre (opposition) à s = 0. */
const earthAt = (s: number) => polar(ORB_E, (TAU * s) / YEAR + 0.3);
const marsAt = (s: number) => polar(ORB_M, (TAU * s) / MARS_T + 0.3);

const STARS = Array.from({ length: 170 }, (_, i) => ({
  x: -700 + ((i * 7919) % 1800),
  y: -500 + ((i * 6271) % 1300),
  r: 0.5 + (i % 3) * 0.45,
  o: 0.3 + (i % 4) * 0.16,
}));
/** Les trois étoiles lointaines visées par les axes (autour du centre C). */
const FAR: Pt[] = [
  { x: 364, y: 150 },
  { x: 200, y: 48 },
  { x: 84, y: 70 },
];
const HOUSES = Array.from({ length: 16 }, (_, i) => ({
  x: -560 + i * 92 + ((i * 29) % 23),
  w: 44 + ((i * 17) % 3) * 10,
  h: 26 + ((i * 13) % 4) * 8,
  c: ['#FDE68A', '#FECACA', '#BFDBFE', '#FED7AA', '#DDD6FE'][i % 5],
}));
const CONTINENTS = [
  'M-8 -40 C4 -44 18 -38 20 -28 C22 -18 10 -14 4 -20 C-2 -26 -14 -24 -16 -32 C-17 -37 -13 -39 -8 -40 Z',
  'M22 -6 C30 -12 40 -6 40 4 C40 16 30 26 20 22 C12 19 14 8 18 4 C20 1 18 -2 22 -6 Z',
  'M-36 2 C-30 -8 -18 -6 -16 4 C-14 14 -22 20 -18 30 C-15 37 -26 38 -32 30 C-38 22 -40 10 -36 2 Z',
  'M-6 26 C2 22 12 28 10 36 C8 42 -2 44 -8 40 C-12 36 -10 29 -6 26 Z',
];

/* ------------------------------------------------------------------ Dessins */

const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; color: string; w?: number }> = ({ x1, y1, x2, y2, color, w = 2 }) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 5 + w * 1.6;
  const p = (da: number) => `${x2 - h * Math.cos(a + da)} ${y2 - h * Math.sin(a + da)}`;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2 - h * 0.6 * Math.cos(a)} y2={y2 - h * 0.6 * Math.sin(a)} stroke={color} strokeWidth={w} strokeLinecap="round" />
      <path d={`M${x2} ${y2} L${p(0.42)} L${p(-0.42)} Z`} fill={color} />
    </g>
  );
};

const Tag: React.FC<{ x: number; y: number; text: string; color: string }> = ({ x, y, text, color }) => {
  const w = text.length * 5.6 + 14;
  return (
    <g>
      <rect x={x - w / 2} y={y - 12} width={w} height={17} rx={8.5} fill={color} />
      <text x={x} y={y + 0.5} fontSize={10} fontWeight={900} fill="#FFFFFF" textAnchor="middle">{text}</text>
    </g>
  );
};

/** Petit texte blanc lisible sur le ciel noir. */
const Label: React.FC<{ x: number; y: number; text: string; size?: number; anchor?: 'start' | 'middle' | 'end' }> = ({ x, y, text, size = 10, anchor = 'middle' }) => (
  <text x={x} y={y} fontSize={size} fontWeight={800} fill="#FFFFFF" textAnchor={anchor} stroke="#020617" strokeWidth={3} style={{ paintOrder: 'stroke' }}>
    {text}
  </text>
);

const Sparkle: React.FC<{ p: Pt }> = ({ p }) => (
  <g transform={`translate(${p.x} ${p.y})`}>
    <circle r={10} fill="#FEF08A" opacity={0.18} />
    <path d="M0 -7.5 L1.7 -1.7 L7.5 0 L1.7 1.7 L0 7.5 L-1.7 1.7 L-7.5 0 L-1.7 -1.7 Z" fill="#FEF9C3" />
  </g>
);

/** Les trois axes qui visent trois étoiles lointaines, depuis le centre C. */
const StarAxes: React.FC = () => (
  <g className="sp-fade">
    {FAR.map((f, i) => (
      <g key={i}>
        <Arrow x1={C.x} y1={C.y} x2={lerp(C.x, f.x, 0.86)} y2={lerp(C.y, f.y, 0.86)} color={SKY_BLUE} w={2.2} />
        <Sparkle p={f} />
      </g>
    ))}
    <Label x={FAR[0].x} y={FAR[0].y + 22} text="étoile lointaine" size={9.5} />
  </g>
);

const Pulse: React.FC<{ p: Pt; r: number }> = ({ p, r }) => <circle cx={p.x} cy={p.y} r={r} fill="none" stroke={AMBER} strokeWidth={3} className="sp-pulse" />;

const Wheel: React.FC<{ cx: number; angle: number }> = ({ cx, angle }) => (
  <g transform={`translate(${cx} -10)`}>
    <circle r={10} fill="none" stroke="#111827" strokeWidth={2.6} />
    <g transform={`rotate(${angle})`} stroke="#94A3B8" strokeWidth={0.9}>
      {[0, 45, 90, 135].map((a) => (
        <line key={a} x1={0} y1={-9} x2={0} y2={9} transform={`rotate(${a})`} />
      ))}
    </g>
    <circle r={1.6} fill="#334155" />
  </g>
);

/** Yao à vélo (vers la droite), pédales qui tournent. */
const Cyclist: React.FC<{ x: number; t: number }> = ({ x, t }) => {
  const th = t * 7;
  const hip = { x: -3, y: -30 };
  const leg = (a: number) => {
    const f = { x: 2 + 5 * Math.cos(a), y: -10 + 5 * Math.sin(a) };
    const mx = (hip.x + f.x) / 2;
    const my = (hip.y + f.y) / 2;
    const dx = f.x - hip.x;
    const dy = f.y - hip.y;
    const n = Math.hypot(dx, dy) || 1;
    let px = -dy / n;
    let py = dx / n;
    if (px < 0) {
      px = -px;
      py = -py;
    }
    return `M${hip.x} ${hip.y} L${mx + px * 6} ${my + py * 6} L${f.x} ${f.y}`;
  };
  const wheelAngle = (t * 420) % 360;
  return (
    <g transform={`translate(${x} 272)`}>
      <ellipse cx={0} cy={1} rx={26} ry={3} fill="#000" opacity={0.2} />
      <path d={leg(th + Math.PI)} stroke="#0F172A" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Wheel cx={-15} angle={wheelAngle} />
      <Wheel cx={15} angle={wheelAngle} />
      <path d="M-15 -10 L-4 -24 L11 -24 L15 -10 M-4 -24 L2 -10 L-15 -10 M2 -10 L11 -24" stroke={ORANGE} strokeWidth={2.4} fill="none" strokeLinejoin="round" />
      <line x1={-8} y1={-27} x2={-1} y2={-27} stroke="#111827" strokeWidth={2.6} strokeLinecap="round" />
      <path d="M11 -24 L13 -31 L17 -31" stroke="#111827" strokeWidth={2} fill="none" strokeLinecap="round" />
      {/* corps */}
      <path d="M-3 -31 L5 -47" stroke={GREEN} strokeWidth={8} strokeLinecap="round" />
      <path d="M5 -45 L15 -32" stroke="#6B4226" strokeWidth={3.2} strokeLinecap="round" />
      <path d={leg(th)} stroke="#1E293B" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={8.5} cy={-55} r={6.2} fill="#6B4226" />
      <path d="M2.6 -57 Q8.5 -64.5 14.4 -57 Q11 -60 8.5 -60 Q5 -60 2.6 -57 Z" fill="#111827" />
      <circle cx={11.6} cy={-55.5} r={1} fill="#111827" />
    </g>
  );
};

/** La pomme qui tombe : accrochée, chute (de plus en plus vite), posée dans l'herbe, puis elle repousse. */
const applePos = (t: number, still?: boolean) => {
  if (still) return { y: 212, o: 1, falling: true };
  const p = t % 2.6;
  if (p < 0.8) return { y: 182, o: 1, falling: false };
  if (p < 1.3) return { y: 182 + 56 * ((p - 0.8) / 0.5) ** 2, o: 1, falling: true };
  return { y: 238, o: p > 2.3 ? (2.6 - p) / 0.3 : 1, falling: false };
};
const APPLE_X = 96;

const FRAMES = {
  terrestre: { text: 'Référentiel terrestre', color: GREEN },
  geo: { text: 'Référentiel géocentrique', color: BLUE },
  helio: { text: 'Référentiel héliocentrique', color: ORANGE },
} as const;
type FrameKey = keyof typeof FRAMES;

const FrameBadge: React.FC<{ k: FrameKey }> = ({ k }) => {
  const f = FRAMES[k];
  const w = f.text.length * 6.5 + 36;
  return (
    <g className="sp-pop">
      <rect x={200 - w / 2} y={10} width={w} height={24} rx={12} fill="#0F172A" opacity={0.88} />
      <circle cx={200 - w / 2 + 15} cy={22} r={5} fill={f.color} />
      <text x={200 - w / 2 + 26} y={26.5} fontSize={12} fontWeight={800} fill="#FFFFFF">{f.text}</text>
    </g>
  );
};

const RecapCard: React.FC = () => (
  <g className="sp-fade">
    <rect x={14} y={10} width={372} height={280} rx={18} fill="#FFFFFF" />
    <text x={200} y={36} fontSize={15} fontWeight={900} fill="#0F172A" textAnchor="middle">À retenir</text>
    {[
      { c: GREEN, a: 'Terrestre', b: 'lié au sol (rue, classe, labo)', d: 'voiture, balle, vélo, pendule' },
      { c: BLUE, a: 'Géocentrique', b: 'centre de la Terre + 3 étoiles', d: 'satellites, Lune' },
      { c: ORANGE, a: 'Héliocentrique', b: 'centre du Soleil + 3 étoiles', d: 'planètes, sondes (Copernic)' },
    ].map((r, i) => (
      <g key={r.a}>
        <rect x={30} y={48 + i * 60} width={340} height={52} rx={12} fill="#F8FAFC" />
        <rect x={30} y={48 + i * 60} width={6} height={52} rx={3} fill={r.c} />
        <text x={48} y={69 + i * 60} fontSize={12.5} fontWeight={900} fill={r.c}>
          {r.a} <tspan fill="#334155" fontWeight={700} fontSize={11.5}>: {r.b}</tspan>
        </text>
        <text x={48} y={88 + i * 60} fontSize={11} fontWeight={700} fill="#64748B">pour : {r.d}</text>
      </g>
    ))}
    <rect x={30} y={234} width={340} height={46} rx={14} fill="#EFF6FF" stroke={BLUE} strokeWidth={1.4} />
    <text x={200} y={253} fontSize={12} fontWeight={900} fill="#0F172A" textAnchor="middle">On choisit le repère le plus simple</text>
    <text x={200} y={270} fontSize={11} fontWeight={700} fill="#475569" textAnchor="middle">pour la taille du mouvement étudié</text>
  </g>
);

/* ------------------------------------------------------------------ Horloge */

interface Clock {
  t: number;
  /** Temps simulé du système solaire (accéléré quand Mars trace ses boucles). */
  sim: number;
  z: number;
  zFrom: number;
  zTo: number;
  zT0: number;
  g: number;
  gFrom: number;
  gTo: number;
  gT0: number;
  /** Début de la trace de Mars (temps simulé), une fois la Terre au centre. */
  trail0: number | null;
}

/* ------------------------------------------------------------------ Scène */

export const SpaceStage: React.FC<StageProps<SpaceState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const geoTarget = state.mars === 'geo' ? 1 : 0;
  const [clock, setClock] = useState<Clock>(() => {
    const z = LEVEL_Z[state.level];
    return { t: STILL_T, sim: 0, z, zFrom: z, zTo: z, zT0: 0, g: geoTarget, gFrom: geoTarget, gTo: geoTarget, gT0: 0, trail0: geoTarget ? 0 : null };
  });
  /** Zoom choisi au curseur pendant la scène « à toi » (remis à zéro quand la scène change). */
  const [drag, setDrag] = useState<{ scene: number; z: number; max: number }>({ scene: sceneIndex, z: 0, max: 0 });
  const cur = drag.scene === sceneIndex ? drag : { scene: sceneIndex, z: 0, max: 0 };
  const doneSent = useRef(false);
  const live = useRef({ z: LEVEL_Z[state.level], direct: false, geo: geoTarget });

  useEffect(() => {
    live.current = { z: interactive ? cur.z : LEVEL_Z[state.level], direct: interactive, geo: geoTarget };
  });

  useEffect(() => {
    doneSent.current = false;
  }, [sceneIndex]);

  // Horloge (setInterval : les captures sans écran gèrent mal requestAnimationFrame).
  useEffect(() => {
    if (still) return;
    let last = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      setClock((c) => {
        const t = c.t + dt;
        const n: Clock = { ...c, t };
        const target = live.current.z;
        if (live.current.direct) {
          n.z = target;
          n.zFrom = target;
          n.zTo = target;
        } else {
          if (target !== c.zTo) {
            n.zFrom = c.z;
            n.zTo = target;
            n.zT0 = t;
          }
          const span = Math.max(0.6, Math.abs(n.zTo - n.zFrom) * ZOOM_S);
          n.z = lerp(n.zFrom, n.zTo, ease(clamp01((t - n.zT0) / span)));
        }
        const gt = live.current.geo;
        if (gt !== c.gTo) {
          n.gFrom = c.g;
          n.gTo = gt;
          n.gT0 = t;
          n.trail0 = null;
        }
        n.g = lerp(n.gFrom, n.gTo, ease(clamp01((t - n.gT0) / GEO_S)));
        n.sim = c.sim + dt * (1 + 2 * n.g);
        if (n.gTo === 1 && n.g > 0.999 && n.trail0 === null) n.trail0 = n.sim;
        return n;
      });
    }, 33);
    return () => window.clearInterval(id);
  }, [still]);

  const t = still ? STILL_T : clock.t;
  const sim = still ? STILL_SIM : clock.sim;
  const z = interactive ? cur.z : still ? LEVEL_Z[state.level] : clock.z;
  const g = still ? geoTarget : clock.g;
  const trail0 = still ? (geoTarget ? STILL_SIM - TRAIL : null) : clock.trail0;

  const onSlide = (v: number) => {
    const max = Math.max(cur.max, v);
    setDrag({ scene: sceneIndex, z: v, max });
    if (max >= 1.9 && !doneSent.current) {
      doneSent.current = true;
      onInteractiveDone();
    }
  };

  /* --- positions --- */
  const spin = (360 * t) / SPIN_T; // degrés, sens inverse des aiguilles d'une montre (vu du pôle Nord)
  const spinRad = (spin * Math.PI) / 180;
  const pe: Pt = { x: C.x - R_E * Math.sin(spinRad), y: C.y - R_E * Math.cos(spinRad) }; // « toi » sur la Terre
  const sat = polar(SAT_R, (TAU * t) / SAT_T + 0.6);
  const moon = polar(MOON_R, (TAU * t) / MOON_T + 4);

  const eRaw = earthAt(sim);
  const mRaw = marsAt(sim);
  const shift = { x: g * (eRaw.x - C.x), y: g * (eRaw.y - C.y) };
  const sh = (p: Pt): Pt => ({ x: p.x - shift.x, y: p.y - shift.y });
  const eS = sh(eRaw);
  const mS = sh(mRaw);
  const sunS = sh(C);

  /* --- zoom : chaque calque est agrandi ou réduit autour du point qui le relie au suivant --- */
  let groundT = '';
  let earthT = '';
  let sunT = '';
  let groundO = 0;
  let earthO = 0;
  let sunO = 0;
  if (z <= 1) {
    const u = smooth(0, 1, z);
    const ax = lerp(G.x, pe.x, u);
    const ay = lerp(G.y, pe.y, u);
    groundT = `translate(${ax} ${ay}) scale(${K1 ** -z}) translate(${-G.x} ${-G.y})`;
    earthT = `translate(${ax} ${ay}) scale(${K1 ** (1 - z)}) translate(${-pe.x} ${-pe.y})`;
    groundO = 1 - smooth(0.3, 0.7, z);
    earthO = smooth(0.5, 0.85, z);
  } else {
    const w = z - 1;
    const u = smooth(0, 1, w);
    const bx = lerp(C.x, eS.x, u);
    const by = lerp(C.y, eS.y, u);
    earthT = `translate(${bx} ${by}) scale(${K2 ** -w}) translate(${-C.x} ${-C.y})`;
    sunT = `translate(${bx} ${by}) scale(${K2 ** (1 - w)}) translate(${-eS.x} ${-eS.y})`;
    earthO = 1 - smooth(0.3, 0.7, w);
    sunO = smooth(0.5, 0.85, w);
  }

  const frame: FrameKey = z < 0.5 ? 'terrestre' : z < 1.5 ? 'geo' : g > 0.5 ? 'geo' : 'helio';
  const showBadge = (state.badge || interactive) && !state.overlay;
  const focus = state.focus;
  const level = z < 0.5 ? 'ground' : z < 1.5 ? 'earth' : 'sun';

  const apple = applePos(t, still);
  const cyclistX = -40 + ((t * 42 + 214) % 480);

  // Trace de Mars vue en gardant la Terre au centre : les boucles.
  let marsTrail = '';
  if (g > 0.999 && trail0 !== null) {
    const from = Math.max(trail0, sim - TRAIL);
    const pts: string[] = [];
    for (let s = from; s <= sim + 1e-6; s += 0.12) {
      const e = earthAt(s);
      const m = marsAt(s);
      pts.push(`${(C.x + m.x - e.x).toFixed(1)} ${(C.y + m.y - e.y).toFixed(1)}`);
    }
    if (pts.length > 1) marsTrail = `M${pts.join(' L')}`;
  }

  const showSpot = state.spot || (z > 0.001 && z < 0.999);
  const tangent = { x: -Math.sin((TAU * sim) / YEAR + 0.3), y: -Math.cos((TAU * sim) / YEAR + 0.3) };

  const controls = interactive && (
    <div
      className={
        fill
          ? 'rounded-2xl border border-white/15 bg-slate-950/60 p-3.5 text-white shadow-lg backdrop-blur-md'
          : 'mt-3 rounded-2xl border border-blue-200 bg-blue-50/70 p-3.5 dark:border-blue-500/30 dark:bg-blue-500/10'
      }
    >
      <p className={`mb-2 text-sm font-bold ${fill ? 'text-white' : 'text-slate-800 dark:text-slate-100'}`}>Fais glisser pour dézoomer</p>
      <input
        type="range"
        min={0}
        max={200}
        step={1}
        value={Math.round(cur.z * 100)}
        onChange={(e) => onSlide(Number(e.target.value) / 100)}
        className="w-full accent-blue-600"
        aria-label="Zoom, de la rue jusqu’au Soleil"
      />
      <div className={`mt-1 flex justify-between text-xs font-bold ${fill ? 'text-white/80' : 'text-slate-600 dark:text-slate-300'}`}>
        <span>La rue</span>
        <span>La Terre</span>
        <span>Le Soleil</span>
      </div>
      <p className={`mt-2 text-xs font-bold ${fill ? 'text-white/70' : 'text-slate-500 dark:text-slate-400'}`}>
        {cur.max >= 1.9 ? 'Bien ! Tu es allé jusqu’au Soleil.' : 'Va jusqu’au Soleil, et regarde le nom en haut.'}
      </p>
    </div>
  );

  return (
    <div className={fill ? 'absolute inset-0' : undefined}>
      <div className={fill ? 'absolute inset-0' : 'relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-950'}>
        <svg viewBox="0 0 400 300" className={`absolute inset-0 h-full w-full select-none ${fill ? 'overflow-visible' : ''}`} role="img" aria-label="Du sol jusqu’au Soleil : les trois référentiels">
          <defs>
            <linearGradient id="sp-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#38BDF8" />
              <stop offset="1" stopColor="#E0F2FE" />
            </linearGradient>
            <linearGradient id="sp-front" gradientUnits="userSpaceOnUse" x1="0" y1="286" x2="0" y2="420">
              <stop offset="0" stopColor="#3F6212" />
              <stop offset="1" stopColor="#0B2A12" />
            </linearGradient>
            <radialGradient id="sp-ocean" cx="0.4" cy="0.38" r="0.7">
              <stop offset="0" stopColor="#3B82F6" />
              <stop offset="1" stopColor="#1E3A8A" />
            </radialGradient>
            <radialGradient id="sp-sun" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#FEF08A" />
              <stop offset="0.45" stopColor="#FACC15" />
              <stop offset="1" stopColor="#F59E0B" stopOpacity={0} />
            </radialGradient>
            <clipPath id="sp-earth-clip">
              <circle cx={C.x} cy={C.y} r={R_E} />
            </clipPath>
          </defs>

          {/* l'espace (fixe) */}
          <rect x={-3000} y={-3000} width={6400} height={6400} fill="#070B1F" />
          {STARS.map((s, i) => (
            <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#FFFFFF" opacity={s.o} />
          ))}

          {/* ---------------- le système solaire ---------------- */}
          {sunO > 0.01 && (
            <g transform={sunT} opacity={sunO}>
              {state.starAxes && <StarAxes />}
              {/* orbites : celle de la Terre autour du Soleil, ou celle du Soleil autour de la Terre (Terre au centre) */}
              <circle cx={sunS.x} cy={sunS.y} r={ORB_E} fill="none" stroke="#FFFFFF" strokeOpacity={0.35 * (1 - g)} strokeWidth={1.2} strokeDasharray="4 5" />
              <circle cx={C.x} cy={C.y} r={ORB_E} fill="none" stroke="#FDE047" strokeOpacity={0.4 * g} strokeWidth={1.2} strokeDasharray="4 5" />
              {state.mars && <circle cx={sunS.x} cy={sunS.y} r={ORB_M} fill="none" stroke="#FB923C" strokeOpacity={0.4 * (1 - g)} strokeWidth={1.2} strokeDasharray="4 5" />}
              {state.mars && marsTrail && <path d={marsTrail} fill="none" stroke="#FB923C" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />}

              <circle cx={sunS.x} cy={sunS.y} r={34} fill="url(#sp-sun)" />
              <circle cx={sunS.x} cy={sunS.y} r={17} fill="#FACC15" />
              <circle cx={sunS.x - 5} cy={sunS.y - 5} r={6} fill="#FEF08A" opacity={0.7} />
              <Label x={sunS.x} y={sunS.y + 36} text="Soleil" />

              <circle cx={eS.x} cy={eS.y} r={E_DOT + 3} fill={SKY_BLUE} opacity={0.25} />
              <circle cx={eS.x} cy={eS.y} r={E_DOT} fill="#3B82F6" />
              <path d={`M${eS.x - 2} ${eS.y - 4} q3 1 2 4 q-3 1 -4 -1 z`} fill="#65A30D" />
              {!state.speed && <Label x={eS.x} y={eS.y - 18} text="Terre" size={9.5} />}

              {state.mars && (
                <g>
                  <circle cx={mS.x} cy={mS.y} r={4.8} fill="#DC6B3A" />
                  <Label x={mS.x + (mS.x - C.x) * 0.16} y={mS.y + (mS.y - C.y) * 0.16 + 4} text="Mars" size={9.5} />
                </g>
              )}

              {state.speed && (
                <g className="sp-fade">
                  <Arrow x1={eS.x + tangent.x * 9} y1={eS.y + tangent.y * 9} x2={eS.x + tangent.x * 30} y2={eS.y + tangent.y * 30} color={AMBER} w={2.4} />
                  <Tag x={Math.max(60, Math.min(340, eS.x + (eS.x - sunS.x) * 0.95))} y={eS.y + (eS.y - sunS.y) * 0.95 + 6} text="la Terre : 30 km/s" color={ORANGE} />
                </g>
              )}

              {focus === 'sun' && <Pulse p={sunS} r={28} />}
              {focus === 'earth' && level === 'sun' && <Pulse p={eS} r={13} />}
              {focus === 'mars' && <Pulse p={mS} r={12} />}
            </g>
          )}

          {/* ---------------- la Terre vue du pôle Nord ---------------- */}
          {earthO > 0.01 && (
            <g transform={earthT} opacity={earthO}>
              {state.starAxes && <StarAxes />}
              {state.moon && (
                <g>
                  <circle cx={C.x} cy={C.y} r={MOON_R} fill="none" stroke="#FFFFFF" strokeOpacity={0.22} strokeWidth={1} strokeDasharray="3 5" />
                  <circle cx={moon.x} cy={moon.y} r={9} fill="#CBD5E1" />
                  <circle cx={moon.x - 3} cy={moon.y - 2} r={2.2} fill="#94A3B8" />
                  <circle cx={moon.x + 3} cy={moon.y + 3} r={1.6} fill="#94A3B8" />
                  <Label x={moon.x} y={moon.y + 22} text="la Lune" size={9.5} />
                  {focus === 'moon' && <Pulse p={moon} r={16} />}
                </g>
              )}
              {state.satellite && (
                <g>
                  <circle cx={C.x} cy={C.y} r={SAT_R} fill="none" stroke="#FFFFFF" strokeOpacity={0.4} strokeWidth={1.2} strokeDasharray="4 4" />
                  <g transform={`translate(${sat.x} ${sat.y}) rotate(${(-((TAU * t) / SAT_T + 0.6) * 180) / Math.PI})`}>
                    <rect x={-10} y={-2} width={7} height={4} fill="#3B82F6" stroke="#BFDBFE" strokeWidth={0.6} />
                    <rect x={3} y={-2} width={7} height={4} fill="#3B82F6" stroke="#BFDBFE" strokeWidth={0.6} />
                    <rect x={-3} y={-3} width={6} height={6} rx={1} fill="#E2E8F0" />
                  </g>
                  <Label x={sat.x} y={sat.y - 10} text="satellite" size={9.5} />
                  {focus === 'satellite' && <Pulse p={sat} r={13} />}
                </g>
              )}

              {/* la Terre */}
              <circle cx={C.x} cy={C.y} r={R_E + 5} fill={SKY_BLUE} opacity={0.18} />
              <circle cx={C.x} cy={C.y} r={R_E} fill="url(#sp-ocean)" />
              <g clipPath="url(#sp-earth-clip)">
                <g transform={`rotate(${-spin} ${C.x} ${C.y})`}>
                  {CONTINENTS.map((d, i) => (
                    <path key={i} d={d} transform={`translate(${C.x} ${C.y})`} fill={i % 2 ? '#65A30D' : '#4D7C0F'} />
                  ))}
                  <path d="M0 -11 C6 -10 11 -5 10 1 C9 7 4 11 -2 10 C-8 9 -11 4 -10 -2 C-9 -7 -5 -11 0 -11 Z" transform={`translate(${C.x} ${C.y})`} fill="#F8FAFC" />
                </g>
                <path d={`M${C.x} ${C.y - R_E} A${R_E} ${R_E} 0 0 0 ${C.x} ${C.y + R_E} Z`} fill="#020617" opacity={0.3} />
              </g>
              {!state.satellite && !state.moon && <Label x={C.x} y={C.y + R_E + (state.spot ? 64 : 18)} text="la Terre, vue du pôle Nord" size={9.5} />}

              {state.spin && (
                <g className="sp-fade">
                  <path
                    d={`M${C.x + 60 * Math.cos(0.35)} ${C.y - 60 * Math.sin(0.35)} A60 60 0 0 0 ${C.x + 60 * Math.cos(2.79)} ${C.y - 60 * Math.sin(2.79)}`}
                    fill="none"
                    stroke={AMBER}
                    strokeWidth={2.4}
                  />
                  <Arrow x1={polar(60, 2.62).x} y1={polar(60, 2.62).y} x2={polar(60, 2.86).x} y2={polar(60, 2.86).y} color={AMBER} w={2.4} />
                  <Tag x={C.x + 102} y={C.y - 44} text={state.spin === 'sideral' ? '1 tour : 23 h 56 min' : '1 tour ≈ 1 jour'} color={ORANGE} />
                </g>
              )}

              {showSpot && (
                <g>
                  <g transform={`rotate(${-spin} ${C.x} ${C.y})`}>
                    {state.spot && (
                      <g>
                        <Arrow x1={C.x} y1={C.y - R_E} x2={C.x} y2={C.y - R_E - 22} color="#4ADE80" w={2} />
                        <Arrow x1={C.x} y1={C.y - R_E} x2={C.x + 22} y2={C.y - R_E} color="#4ADE80" w={2} />
                      </g>
                    )}
                    <circle cx={C.x} cy={C.y - R_E} r={3.4} fill={ORANGE} stroke="#FFFFFF" strokeWidth={1.2} />
                  </g>
                  <Label x={C.x + (pe.x - C.x) * 1.95} y={C.y + (pe.y - C.y) * 1.95 + 4} text="toi" size={10} />
                </g>
              )}

              {focus === 'earth' && level === 'earth' && <Pulse p={C} r={R_E + 10} />}
            </g>
          )}

          {/* ---------------- la rue ---------------- */}
          {groundO > 0.01 && (
            <g transform={groundT} opacity={groundO}>
              <rect x={-3000} y={-3000} width={6400} height={3224} fill="url(#sp-sky)" />
              <circle cx={344} cy={50} r={19} fill="#FDE047" />
              {HOUSES.map((h, i) => (
                <g key={i}>
                  <rect x={h.x} y={224 - h.h} width={h.w} height={h.h} fill={h.c} />
                  <path d={`M${h.x - 4} ${224 - h.h} L${h.x + h.w / 2} ${224 - h.h - 16} L${h.x + h.w + 4} ${224 - h.h} Z`} fill="#B45309" />
                  <rect x={h.x + h.w / 2 - 5} y={210} width={10} height={14} fill="#7C2D12" opacity={0.8} />
                </g>
              ))}
              <rect x={-3000} y={222} width={6400} height={3000} fill="#84CC16" />
              <rect x={-3000} y={248} width={6400} height={32} fill="#57534E" />
              {Array.from({ length: 30 }, (_, i) => (
                <rect key={i} x={-600 + i * 60} y={263} width={28} height={3} rx={1.5} fill="#F5F5F4" opacity={0.8} />
              ))}
              <rect x={-3000} y={280} width={6400} height={8} fill="#D6D3D1" />
              <rect x={-3000} y={288} width={6400} height={3000} fill="url(#sp-front)" />

              {/* le pommier */}
              <rect x={64} y={176} width={12} height={58} rx={3} fill="#7C4A1E" />
              <circle cx={70} cy={158} r={34} fill="#15803D" />
              <circle cx={46} cy={174} r={22} fill="#16A34A" />
              <circle cx={96} cy={170} r={24} fill="#22C55E" />
              <circle cx={70} cy={134} r={22} fill="#22C55E" />
              {[
                [52, 150],
                [80, 140],
                [60, 176],
                [104, 160],
              ].map(([x, y]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r={4} fill="#DC2626" />
              ))}
              {state.apple && (
                <g opacity={apple.o}>
                  {apple.falling && (
                    <g stroke="#FFFFFF" strokeWidth={1.4} strokeLinecap="round" opacity={0.85}>
                      <line x1={APPLE_X - 4} y1={apple.y - 9} x2={APPLE_X - 4} y2={apple.y - 17} />
                      <line x1={APPLE_X + 4} y1={apple.y - 9} x2={APPLE_X + 4} y2={apple.y - 15} />
                    </g>
                  )}
                  <circle cx={APPLE_X} cy={apple.y} r={5} fill="#DC2626" />
                  <path d={`M${APPLE_X} ${apple.y - 5} l1.5 -3.5`} stroke="#3F2A14" strokeWidth={1.2} />
                  <path d={`M${APPLE_X + 1} ${apple.y - 7} q4 -2 5 1 q-3 1 -5 -1 z`} fill="#16A34A" />
                </g>
              )}

              {state.groundAxes && (
                <g className="sp-fade">
                  <Arrow x1={140} y1={238} x2={214} y2={238} color="#14532D" w={2.4} />
                  <Arrow x1={140} y1={238} x2={140} y2={172} color="#14532D" w={2.4} />
                  <circle cx={140} cy={238} r={3} fill="#14532D" />
                  <text x={132} y={248} fontSize={11} fontWeight={900} fill="#14532D">O</text>
                  <text x={210} y={232} fontSize={11} fontWeight={900} fill="#14532D">x</text>
                  <text x={146} y={178} fontSize={11} fontWeight={900} fill="#14532D">y</text>
                  <Tag x={204} y={200} text="repère lié au sol" color={GREEN} />
                </g>
              )}

              <Cyclist x={cyclistX} t={t} />
              {focus === 'cyclist' && <Pulse p={{ x: cyclistX + 2, y: 244 }} r={34} />}
              {focus === 'apple' && <Pulse p={{ x: APPLE_X, y: apple.y }} r={14} />}
              {focus === 'cyclist' && <Tag x={Math.max(40, Math.min(360, cyclistX + 4))} y={198} text="Yao" color={GREEN} />}
            </g>
          )}

          {showBadge && <FrameBadge key={frame} k={frame} />}

          {state.overlay && <rect x={-3000} y={-3000} width={6400} height={6400} fill="#020617" opacity={0.55} className="sp-fade" />}
          {state.overlay === 'recap' && <RecapCard />}
        </svg>
      </div>

      {fill ? controlsHost && controls && createPortal(controls, controlsHost) : controls}

      <style>{`
        .sp-pulse{animation:sp-pulse 1.3s ease-in-out infinite}
        @keyframes sp-pulse{0%,100%{opacity:.35}50%{opacity:1}}
        .sp-fade{animation:sp-fade .6s ease-out both}
        @keyframes sp-fade{from{opacity:0}to{opacity:1}}
        .sp-pop{animation:sp-pop .45s cubic-bezier(.3,1.5,.5,1) both;transform-box:fill-box;transform-origin:center}
        @keyframes sp-pop{from{opacity:0;transform:scale(.7)}to{opacity:1;transform:scale(1)}}
      `}</style>
    </div>
  );
};
