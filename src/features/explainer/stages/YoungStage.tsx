/**
 * Les interférences lumineuses : les fentes (trous) d'Young (Tle C/D, leçon 16 « Modèle ondulatoire », mini-leçon 3).
 * Fait avec le kit partagé.
 * Décors :
 *  - « banc » : vue de dessus — la source S, la plaque percée de deux trous S₁ et S₂, l'écran — avec les crêtes des
 *    ondes (cercles) qui partent de S, arrivent aux trous puis repartent de S₁ (bleu) et S₂ (orange) ; à droite,
 *    l'écran vu de face avec les franges. Intensité : I = A₁² + A₂² + 2A₁A₂cos(2πδ/λ), δ = S₂P − S₁P (vraie géométrie,
 *    λ agrandie pour qu'on voie les crêtes). Variantes : un trou bouché (tache de diffraction, pas de franges),
 *    « droit » (si la lumière allait tout droit : deux petites taches séparées), « lampes » (deux lampes indépendantes :
 *    les franges sautent trop vite, puis on voit un éclairage uniforme) ;
 *  - « phase » : deux ondes en phase (somme forte : brillant) et en opposition (somme nulle : sombre) ;
 *  - « lab » : l'élève bouche / ouvre les trous, passe à deux lampes, change la couleur.
 */
import React, { useState } from 'react';
import type { StageProps } from '../types';
import { Label, LabPanel, RecapCard, StageShell, Tag, TopCard } from '../parts/kit';
import { COL, T, useSceneClock, type Part } from '../parts/kitBase';

type CardKey = 'source' | 'diffraction' | 'deux' | 'sync' | 'droit' | 'recouvre' | 'phase' | 'lampes' | 'preuve';
type Light = 'source' | 'lampes' | 'droit';
type Color = 'rouge' | 'vert' | 'bleu';

export interface YoungState {
  mode: 'banc' | 'phase' | 'lab';
  /** trous ouverts (oui par défaut). */
  s1?: boolean;
  s2?: boolean;
  light?: Light;
  /** 'source' : seulement les ondes avant la plaque. */
  waves?: 'all' | 'source' | 'none';
  /** lignes de la source vers les franges brillantes. */
  rays?: boolean;
  /** étiquettes « brillante » / « sombre » sur l'écran. */
  marks?: boolean;
  /** S₁ et S₂ s'allument au même instant (sources synchrones). */
  sync?: boolean;
  names?: boolean;
  color?: Color;
  card?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, purple: PURPLE, red: RED, ink: INK, amber: AMBER } = COL;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/* ------------------------------------------------------------------ Géométrie */

const S = { x: 56, y: 140 };
const PX = 131;
const H1 = 110;
const H2 = 170;
const EX = 320;
const Y0 = 56;
const Y1 = 224;
const STRIP = { x: 338, w: 54 };
const V = 60;
const LAMBDA: Record<Color, number> = { rouge: 10, vert: 8.3, bleu: 7.1 };
const HUE: Record<Color, string> = { rouge: '#EF4444', vert: '#22C55E', bleu: '#3B82F6' };
const dist = (ax: number, ay: number, bx: number, by: number) => Math.hypot(ax - bx, ay - by);
const D_SH = dist(S.x, S.y, PX, H1);
/** instant où la lumière atteint l'écran. */
const T_SCREEN = (D_SH + (EX - PX)) / V;

/** Phase aléatoire (0 à 1) d'une lampe, qui change tous les 0,12 s. */
const jitter = (t: number, seed: number) => {
  const k = Math.floor(t / 0.12);
  const s = Math.sin(k * 12.9898 + seed * 78.233) * 43758.5453;
  return s - Math.floor(s);
};

/** Intensité normalisée (0 à 1) sur l'écran au point y. */
const intensity = (y: number, o: { s1: boolean; s2: boolean; light: Light; lam: number; phi: number; flicker: boolean }) => {
  if (o.light === 'droit') return clamp01((o.s1 ? Math.exp(-(((y - H1) / 5) ** 2)) : 0) + (o.s2 ? Math.exp(-(((y - H2) / 5) ** 2)) : 0));
  const a1 = o.s1 ? Math.exp(-(((y - H1) / 95) ** 2) / 2) : 0;
  const a2 = o.s2 ? Math.exp(-(((y - H2) / 95) ** 2) / 2) : 0;
  const delta = dist(EX, y, PX, H2) - dist(EX, y, PX, H1);
  const coherent = o.light === 'source' || o.flicker;
  const cross = coherent ? 2 * a1 * a2 * Math.cos((2 * Math.PI * delta) / o.lam + 2 * Math.PI * o.phi) : 0;
  return clamp01((a1 * a1 + a2 * a2 + cross) / 3.6);
};

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'source':
      return [T('la lumière de '), T('S', AMBER), T(' arrive sur les deux trous')];
    case 'diffraction':
      return [T('un seul trou  →  '), T('une tache', AMBER), T(', pas de franges')];
    case 'deux':
      return [T('deux trous  →  '), T('franges brillantes et sombres', RED)];
    case 'sync':
      return [T('S₁', BLUE), T(' et '), T('S₂', ORANGE), T(' : deux sources '), T('synchrones', GREEN)];
    case 'droit':
      return [T('sans diffraction  →  '), T('aucun recouvrement', RED)];
    case 'recouvre':
      return [T('la '), T('diffraction', PURPLE), T(' fait se '), T('recouvrir', GREEN), T(' les ondes')];
    case 'phase':
      return [T('en phase : '), T('brillant', AMBER), T('  ·  en opposition : '), T('sombre', INK)];
    case 'lampes':
      return [T('deux lampes  →  '), T('pas de franges visibles', RED)];
    case 'preuve':
      return [T('lumière + lumière = '), T('obscurité', INK), T(' : c’est une '), T('onde', BLUE)];
  }
};

/* ------------------------------------------------------------------ Dessins */

/** Crêtes d'une onde circulaire partie de (cx, cy) au temps t0, dans la bande x0..x1. */
const Crests: React.FC<{ id: string; cx: number; cy: number; t: number; lam: number; color: string; x0: number; x1: number; rmax: number; shift?: number; width?: number }> = ({
  id,
  cx,
  cy,
  t,
  lam,
  color,
  x0,
  x1,
  rmax,
  shift = 0,
  width = 1.1,
}) => {
  if (t <= 0) return null;
  const front = Math.min(V * t, rmax);
  const base = (((V * t + shift * lam) % lam) + lam) % lam;
  const rs: number[] = [];
  for (let r = base; r <= front; r += lam) if (r > 1) rs.push(r);
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <rect x={x0} y={Y0} width={x1 - x0} height={Y1 - Y0} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        {rs.map((r) => (
          <circle key={r.toFixed(2)} cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth={width} opacity={0.75 * (1 - (0.55 * r) / rmax)} />
        ))}
      </g>
    </g>
  );
};

const Lamp: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    <rect x={x - 18} y={y - 14} width={34} height={28} rx={6} fill="#334155" />
    <circle cx={x - 1} cy={y} r={7} fill="#FDE68A" stroke="#F59E0B" strokeWidth={1.2} />
    <rect x={x + 16} y={y - 4} width={4} height={8} fill="#64748B" />
  </g>
);

const Plate: React.FC<{ s1: boolean; s2: boolean }> = ({ s1, s2 }) => {
  const gap = 3;
  return (
    <g>
      <rect x={PX - 3} y={Y0} width={6} height={H1 - gap - Y0} fill="#475569" />
      <rect x={PX - 3} y={H1 + gap} width={6} height={H2 - gap - H1 - gap} fill="#475569" />
      <rect x={PX - 3} y={H2 + gap} width={6} height={Y1 - H2 - gap} fill="#475569" />
      {!s1 && <rect x={PX - 5} y={H1 - 6} width={10} height={12} rx={2} fill="#0F172A" />}
      {!s2 && <rect x={PX - 5} y={H2 - 6} width={10} height={12} rx={2} fill="#0F172A" />}
    </g>
  );
};

const RecapYoung: React.FC = () => (
  <RecapCard
    title="À retenir : les interférences"
    rows={[
      ['Condition', 'deux ondes, même nature, même fréquence', BLUE],
      ['S₁ et S₂', 'deux sources synchrones (une seule source)', GREEN],
      ['Diffraction', 'elle fait se recouvrir les deux ondes', PURPLE],
      ['Sur l’écran', 'franges brillantes et sombres alternées', AMBER],
      ['Deux lampes', 'pas de franges visibles', RED],
    ]}
    formula={[T('franges  ⟹  '), T('la lumière est une onde', BLUE)]}
  />
);

/* ------------------------------------------------------------------ Scène */

interface Lab {
  scene: number;
  s1: boolean;
  s2: boolean;
  lamps: boolean;
  color: Color;
  tLamps: number;
  seenOne: boolean;
  seenLamps: boolean;
}
const LAB0: Lab = { scene: -1, s1: true, s2: true, lamps: false, color: 'rouge', tLamps: -100, seenOne: false, seenLamps: false };
const COLORS: Color[] = ['rouge', 'vert', 'bleu'];
const COLOR_NAME: Record<Color, string> = { rouge: 'rouge', vert: 'verte', bleu: 'bleue' };

export const YoungStage: React.FC<StageProps<YoungState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<Lab>(LAB0);
  const L = lab.scene === sceneIndex ? lab : LAB0;
  const isLab = state.mode === 'lab';

  const s1 = isLab ? L.s1 : state.s1 !== false;
  const s2 = isLab ? L.s2 : state.s2 !== false;
  const light: Light = isLab ? (L.lamps ? 'lampes' : 'source') : (state.light ?? 'source');
  const color: Color = isLab ? L.color : (state.color ?? 'rouge');
  const lam = LAMBDA[color];
  const hue = HUE[color];
  const t = still ? 30 : e;
  // la lumière met un moment à atteindre l'écran (moins avec les lampes, collées aux trous)
  const arrive = light === 'lampes' ? (EX - PX) / V : T_SCREEN;
  const lit = state.waves === 'source' ? 0 : still ? 1 : clamp01((t - arrive) / 0.6);
  // deux lampes : les franges sautent pendant 3 s, puis on montre ce que voit l'œil (uniforme)
  const flickEnd = isLab ? L.tLamps + 3 : arrive + 3;
  const flicker = light === 'lampes' && !still && t < flickEnd;
  const phi = light === 'lampes' ? jitter(t, 1) - jitter(t, 2) : 0;
  const waves = state.waves ?? 'all';

  const labSet = (next: Partial<Lab>) => {
    const n: Lab = { ...L, ...next, scene: sceneIndex };
    if (next.lamps === true && !L.lamps) n.tLamps = e;
    if (!n.s1 !== !n.s2) n.seenOne = true;
    if (n.lamps && n.s1 && n.s2) n.seenLamps = true;
    setLab(n);
    if (n.seenOne && n.seenLamps && markDone()) onInteractiveDone();
  };

  const labResult = () => {
    if (!L.s1 && !L.s2) return 'Les deux trous sont bouchés : l’écran est noir.';
    if (L.s1 !== L.s2) return 'Un seul trou : une tache de lumière, pas de franges.';
    if (L.lamps) return flicker ? 'Deux lampes : les franges sautent dans tous les sens…' : 'Deux lampes : on ne voit qu’un éclairage uniforme.';
    return `Deux trous, une seule source : des franges (lumière ${COLOR_NAME[L.color]}) !`;
  };

  const controls = interactive && isLab && (
    <LabPanel
      fill={fill}
      title="Fais l’expérience des deux trous"
      buttons={[
        { key: 's1', label: L.s1 ? 'Boucher S₁' : 'Ouvrir S₁', active: !L.s1 },
        { key: 's2', label: L.s2 ? 'Boucher S₂' : 'Ouvrir S₂', active: !L.s2 },
        { key: 'L', label: L.lamps ? 'Une seule source' : 'Deux lampes', active: L.lamps },
        { key: 'C', label: `Couleur : ${L.color}`, active: false },
      ]}
      onButton={(k) => {
        if (k === 's1') labSet({ s1: !L.s1 });
        else if (k === 's2') labSet({ s2: !L.s2 });
        else if (k === 'L') labSet({ lamps: !L.lamps });
        else labSet({ color: COLORS[(COLORS.indexOf(L.color) + 1) % 3] });
      }}
      result={labResult()}
      hint={
        L.seenOne && L.seenLamps
          ? 'Bravo ! Les franges n’existent qu’avec deux trous ouverts et une seule source.'
          : `Bouche un trou${L.seenOne ? ' ✓' : ''}, essaie deux lampes${L.seenLamps ? ' ✓' : ''}, change la couleur.`
      }
    />
  );

  /* -------- vue de dessus + écran vu de face -------- */
  const bands: { y: number; v: number }[] = [];
  for (let y = Y0; y < Y1; y += 2) bands.push({ y, v: lit * intensity(y + 1, { s1, s2, light, lam, phi, flicker }) });
  const shown = (v: number) => Math.pow(v, 0.6);
  const t1 = t - D_SH / V;
  const lampShift = (seed: number) => (light === 'lampes' ? jitter(t, seed) : 0);
  // franges brillantes : sin θ = kλ / a
  const aPx = H2 - H1;
  const bright = [-2, -1, 0, 1, 2]
    .map((k) => {
      const s = (k * lam) / aPx;
      return 140 + (EX - PX) * (s / Math.sqrt(1 - s * s));
    })
    .filter((y) => y > Y0 + 4 && y < Y1 - 4);
  const dark = 140 + (EX - PX) * Math.tan(Math.asin(lam / 2 / aPx));

  const banc = (
    <g>
      {/* fond de la vue de dessus */}
      <rect x={8} y={Y0 - 4} width={EX - 2} height={Y1 - Y0 + 8} rx={8} fill="#0B1220" />
      {/* ondes */}
      {waves !== 'none' && light !== 'lampes' && <Crests id="yg-s" cx={S.x} cy={S.y} t={t} lam={lam} color={hue} x0={S.x} x1={PX - 3} rmax={110} width={1.3} />}
      {waves === 'all' && light === 'source' && s1 && <Crests id="yg-1" cx={PX} cy={H1} t={t1} lam={lam} color="#60A5FA" x0={PX + 3} x1={EX - 2} rmax={240} />}
      {waves === 'all' && light === 'source' && s2 && <Crests id="yg-2" cx={PX} cy={H2} t={t1} lam={lam} color="#FB923C" x0={PX + 3} x1={EX - 2} rmax={240} />}
      {waves === 'all' && light === 'lampes' && s1 && <Crests id="yg-l1" cx={PX} cy={H1} t={t} lam={lam} color="#60A5FA" x0={PX + 3} x1={EX - 2} rmax={240} shift={lampShift(3)} />}
      {waves === 'all' && light === 'lampes' && s2 && <Crests id="yg-l2" cx={PX} cy={H2} t={t} lam={lam} color="#FB923C" x0={PX + 3} x1={EX - 2} rmax={240} shift={lampShift(4)} />}
      {light === 'droit' &&
        [s1 && H1, s2 && H2]
          .filter((y): y is number => typeof y === 'number')
          .map((y) => <rect key={y} x={PX + 3} y={y - 2.5} width={EX - PX - 5} height={5} fill={hue} opacity={0.55 * lit} />)}
      {/* source */}
      {light === 'lampes' ? (
        <g>
          <Lamp x={PX - 30} y={H1} />
          <Lamp x={PX - 30} y={H2} />
        </g>
      ) : (
        <Lamp x={S.x - 18} y={S.y} />
      )}
      <Plate s1={s1} s2={s2} />
      {state.sync &&
        [H1, H2].map((y) => {
          const f = t1 > 0 ? 1 - (((V * t1) % lam) + lam) % lam / lam : 0;
          return <circle key={y} cx={PX} cy={y} r={4 + 6 * (1 - f)} fill="none" stroke="#FDE047" strokeWidth={2} opacity={f} />;
        })}
      {/* écran (vu de dessus) */}
      {bands.map((b) => (
        <rect key={`e${b.y}`} x={EX - 3} y={b.y} width={6} height={2.2} fill={b.v > 0.02 ? hue : '#334155'} opacity={b.v > 0.02 ? 0.25 + 0.75 * shown(b.v) : 1} />
      ))}
      {state.rays &&
        bright.map((y) => <line key={`r${y.toFixed(1)}`} x1={PX} y1={140} x2={EX - 4} y2={y} stroke="#FDE68A" strokeWidth={1.1} strokeDasharray="4 3" opacity={0.9} className="sp2-fade" />)}
      {state.marks && (
        <g className="sp2-fade">
          <Tag x={EX - 40} y={138} text="brillante" color={AMBER} fs={9.2} />
          <Tag x={EX - 34} y={dark + 2} text="sombre" color="#64748B" fs={9.2} />
        </g>
      )}
      {/* écran vu de face */}
      <rect x={STRIP.x - 2} y={Y0 - 4} width={STRIP.w + 4} height={Y1 - Y0 + 8} rx={5} fill="#020617" />
      {bands.map((b) => (
        <rect key={`f${b.y}`} x={STRIP.x} y={b.y} width={STRIP.w} height={2.2} fill={hue} opacity={shown(b.v)} />
      ))}
      {light !== 'lampes' && <Label x={S.x - 18} y={S.y + 26} text="S" color={AMBER} fs={9.2} />}
      <Label x={PX + 14} y={H1 - 12} text="S₁" color={BLUE} fs={9.2} />
      <Label x={PX + 14} y={H2 + 12} text="S₂" color={ORANGE} fs={9.2} />
      {light === 'lampes' && <Tag x={PX - 30} y={140} text="deux lampes" color={RED} fs={9.2} />}
      {light === 'droit' && <Tag x={225} y={140} text="si la lumière allait tout droit" color={RED} fs={9.2} />}
      {state.names && (
        <g className="sp2-fade">
          <Label x={S.x - 18} y={S.y - 26} text="source" color={AMBER} fs={9.2} />
          <Label x={PX} y={Y1 + 12} text="plaque à deux trous" color="#475569" fs={9.2} />
          <Label x={EX - 6} y={Y1 + 12} text="écran" color="#475569" fs={9.2} />
          <Label x={STRIP.x + STRIP.w / 2} y={Y1 + 12} text="vu de face" color="#475569" fs={9.2} />
        </g>
      )}
    </g>
  );

  /* -------- en phase / en opposition -------- */
  const phaseView = () => {
    const w = 2 * Math.PI * 0.7;
    const wave = (x0: number, y: number, amp: number, ph: number) => {
      const pts: string[] = [];
      for (let k = 0; k <= 60; k++) {
        const x = x0 + 14 + (148 * k) / 60;
        pts.push(`${x.toFixed(1)},${(y - amp * Math.sin((2 * Math.PI * k) / 30 - w * t + ph)).toFixed(1)}`);
      }
      return pts.join(' ');
    };
    const panel = (x0: number, opp: boolean) => (
      <g>
        <rect x={x0} y={52} width={176} height={176} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
        <polyline points={wave(x0, 92, 11, 0)} fill="none" stroke={BLUE} strokeWidth={2} />
        <text x={x0 + 88} y={118} fontSize={13} fontWeight={900} fill="#64748B" textAnchor="middle">
          +
        </text>
        <polyline points={wave(x0, 140, 11, opp ? Math.PI : 0)} fill="none" stroke={ORANGE} strokeWidth={2} />
        <text x={x0 + 88} y={168} fontSize={13} fontWeight={900} fill="#64748B" textAnchor="middle">
          =
        </text>
        <polyline points={opp ? wave(x0, 196, 0, 0) : wave(x0, 196, 22, 0)} fill="none" stroke={opp ? INK : RED} strokeWidth={3} />
        <Tag x={x0 + 88} y={222} text={opp ? 'opposition : sombre' : 'en phase : brillant'} color={opp ? INK : AMBER} fs={9.2} />
      </g>
    );
    return (
      <g>
        <rect x={-3000} y={-3000} width={6400} height={6400} fill="#F1F5F9" />
        {panel(14, false)}
        {panel(210, true)}
        <Label x={102} y={66} text="crête sur crête" color={AMBER} fs={9.2} />
        <Label x={298} y={66} text="crête sur creux" color={INK} fs={9.2} />
      </g>
    );
  };

  return (
    <StageShell
      label="Interférences lumineuses : les deux trous d’Young"
      fill={fill}
      still={still}
      bg="#E2E8F0"
      controls={controls}
      controlsHost={controlsHost}
      overlay={state.overlay === 'recap' ? <RecapYoung /> : undefined}
    >
      {state.mode === 'phase' ? phaseView() : banc}
      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};
