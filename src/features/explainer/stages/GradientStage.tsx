/**
 * Descente de gradient à pas fixe (LMD, ENTD L2, analyse convexe, chapitre 5, mini-leçon 1). Fait avec le kit partagé.
 * Toutes les suites sont calculées. En une variable : f(x) = (x − 3)², donc x suivant = x − α × 2(x − 3).
 *  - pente : un point sur la courbe, sa tangente, et le sens où descendre ;
 *  - pas / petit / limite / diverge : la même descente avec quatre pas différents ;
 *  - deux : F(x, y) = x² + 2y² vue de dessus, avec ses lignes de niveau ;
 *  - courbure : le même pas sur une cuvette large et sur une cuvette serrée ;
 *  - stop : de tout petits déplacements, loin du minimum ;
 *  - lab : l'élève règle le pas.
 */
import React, { useEffect, useState } from 'react';
import type { StageProps } from '../types';
import { Arrow, Label, LabPanel, RecapCard, StageShell, TopCard } from '../parts/kit';
import { COL, T, fmt, ramp, sub, useSceneClock, type Part } from '../parts/kitBase';
import { Panel, Txt } from '../parts/panel';

type CardKey = 'pente' | 'pas' | 'deux' | 'petit' | 'limite' | 'diverge' | 'courbure' | 'stop';

export interface GradientState {
  mode: CardKey | 'lab' | 'repos';
  card?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, purple: PURPLE, red: RED, ink: INK, muted: MUTED } = COL;

/** Nombre court : « 1,5 » et non « 1,50 », avec un vrai signe moins. */
const num = (v: number, d = 2) => {
  const t = fmt(Math.abs(v), d);
  return (v < -0.5 * 10 ** -d ? '− ' : '') + (t.includes(',') ? t.replace(/,?0+$/, '') : t);
};

/* ------------------------------------------------------------------ Une cuvette f(x) = c (x − 3)² */

interface Frame {
  x0: number; // bord gauche du dessin
  w: number; // largeur en pixels pour x de −1 à 7
}
const BIG: Frame = { x0: 50, w: 236 };
const YB = 210;
const FMAX = 10.6;
const gx = (F: Frame, x: number) => F.x0 + ((x + 1) / 8) * F.w;
const gy = (f: number) => YB - f * 13.4;

const iterate = (x0: number, a: number, n: number, c = 1) => {
  const xs = [x0];
  for (let i = 0; i < n; i++) xs.push(xs[i] - a * 2 * c * (xs[i] - 3));
  return xs;
};

const Bowl: React.FC<{ F: Frame; c?: number; id: string; min?: boolean; children?: React.ReactNode }> = ({ F, c = 1, id, min = true, children }) => {
  let d = '';
  const half = Math.min(4, Math.sqrt(FMAX / c));
  for (let i = 0; i <= 60; i++) {
    const x = 3 - half + (2 * half * i) / 60;
    d += `${i ? 'L' : 'M'}${gx(F, x).toFixed(1)} ${gy(c * (x - 3) ** 2).toFixed(1)}`;
  }
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <rect x={F.x0 - 8} y={56} width={F.w + 16} height={YB - 56 + 8} />
        </clipPath>
      </defs>
      <line x1={F.x0 - 4} y1={YB} x2={F.x0 + F.w + 4} y2={YB} stroke={INK} strokeWidth={1.6} />
      {min && <line x1={gx(F, 3)} y1={YB - 4} x2={gx(F, 3)} y2={YB + 5} stroke={GREEN} strokeWidth={2} />}
      {min && <Txt x={gx(F, 3)} y={YB + 17} t="minimum : 3" fs={10} c={GREEN} />}
      <g clipPath={`url(#${id})`}>
        <path d={d} fill="none" stroke={BLUE} strokeWidth={3} strokeLinejoin="round" />
        {children}
      </g>
    </g>
  );
};

/** Les points successifs : k points déjà posés, et le saut en cours (u de 0 à 1). */
const Hops: React.FC<{ F: Frame; xs: number[]; k: number; u: number; c?: number; color?: string }> = ({ F, xs, k, u, c = 1, color = ORANGE }) => {
  const P = (x: number): [number, number] => [gx(F, x), gy(c * (x - 3) ** 2)];
  const now = k + 1 < xs.length ? xs[k] + (xs[k + 1] - xs[k]) * u : xs[xs.length - 1];
  const [bx, by] = P(now);
  // pendant le saut, le point suit la corde entre deux points de la courbe
  const [ax, ay] = P(xs[Math.min(k, xs.length - 1)]);
  const [nx, ny] = P(xs[Math.min(k + 1, xs.length - 1)]);
  const jx = k + 1 < xs.length ? ax + (nx - ax) * u : bx;
  const jy = k + 1 < xs.length ? ay + (ny - ay) * u : by;
  return (
    <g>
      {xs.slice(0, k + 1).map((x, i) => {
        const [px, py] = P(x);
        const [qx, qy] = P(xs[Math.min(i + 1, k)]);
        return (
          <g key={i}>
            <line x1={px} y1={py} x2={qx} y2={qy} stroke={color} strokeWidth={1.8} strokeDasharray="4 3" />
            <circle cx={px} cy={py} r={3.6} fill={color} opacity={0.75} />
          </g>
        );
      })}
      {u > 0 && <line x1={ax} y1={ay} x2={jx} y2={jy} stroke={color} strokeWidth={1.8} strokeDasharray="4 3" />}
      <circle cx={jx} cy={jy} r={6} fill={color} stroke="#FFFFFF" strokeWidth={2} />
    </g>
  );
};

/** Liste des valeurs x₀, x₁, x₂… qui se remplit à droite. */
const List: React.FC<{ xs: number[]; k: number; max?: number; d?: number }> = ({ xs, k, max = 6, d = 2 }) => (
  <g>
    {xs.slice(0, Math.min(k + 1, max)).map((x, i) => (
      <Txt key={i} x={304} y={102 + i * 19} t={`x${sub(i)} = ${num(x, d)}`} fs={12} c={i === Math.min(k, max - 1) ? ORANGE : INK} anchor="start" />
    ))}
  </g>
);

const HOP = 1.7;
const clock = (e: number, n: number, still: boolean | undefined, at: number) => {
  const c = still ? at * HOP : e % (n * HOP + 2.5);
  const k = Math.min(n, Math.floor(c / HOP));
  return { k, u: k < n ? ramp(c - k * HOP, HOP - 0.7, HOP) : 0 };
};

const Slope: React.FC<{ e: number; still?: boolean }> = ({ e, still }) => {
  // le point va d'un côté, puis de l'autre
  const x = still ? 0.6 : 3 - 2.4 * Math.cos((e * 2 * Math.PI) / 12);
  const s = 2 * (x - 3);
  const px = gx(BIG, x);
  const py = gy((x - 3) ** 2);
  const sx = BIG.w / 8;
  const dir = Math.atan2(-s * 13.4, sx);
  const flat = Math.abs(s) < 0.5;
  const L = 44;
  return (
    <g>
      <Panel />
      <Bowl F={BIG} id="gr-slope">
        <line x1={px - L * Math.cos(dir)} y1={py - L * Math.sin(dir)} x2={px + L * Math.cos(dir)} y2={py + L * Math.sin(dir)} stroke={PURPLE} strokeWidth={2.6} strokeLinecap="round" />
        <circle cx={px} cy={py} r={6} fill={ORANGE} stroke="#FFFFFF" strokeWidth={2} />
      </Bowl>
      {!flat && <Arrow x={px} y={YB - 8} dx={s < 0 ? 42 : -42} dy={0} color={GREEN} w={4} />}
      <Txt x={342} y={96} t="pente" fs={11} c={MUTED} />
      <Txt x={342} y={120} t={num(s, 1)} fs={20} c={PURPLE} />
      <Txt x={342} y={152} t={flat ? 'presque plat :' : s < 0 ? 'négative :' : 'positive :'} fs={11} c={MUTED} />
      <Txt x={342} y={169} t={flat ? 'on y est' : s < 0 ? 'va à droite' : 'va à gauche'} fs={12} c={GREEN} />
    </g>
  );
};

const RUNS: Record<'pas' | 'petit' | 'limite' | 'diverge', { x0: number; a: number; n: number; note: string; c: string; at: number; d: number }> = {
  pas: { x0: 0, a: 0.25, n: 5, note: 'écart divisé par 2', c: GREEN, at: 2, d: 2 },
  petit: { x0: 0, a: 0.04, n: 6, note: 'trop lent', c: ORANGE, at: 5, d: 2 },
  limite: { x0: 0, a: 1, n: 5, note: 'il tourne en rond', c: RED, at: 3, d: 0 },
  diverge: { x0: 1.5, a: 1.1, n: 6, note: 'il s’échappe !', c: RED, at: 5, d: 1 },
};
const Run: React.FC<{ r: (typeof RUNS)['pas']; e: number; still?: boolean }> = ({ r, e, still }) => {
  const xs = iterate(r.x0, r.a, r.n);
  const { k, u } = clock(e, r.n, still, r.at);
  return (
    <g>
      <Panel />
      <Bowl F={BIG} id="gr-run">
        <Hops F={BIG} xs={xs} k={k} u={u} />
      </Bowl>
      <rect x={300} y={60} width={78} height={22} rx={7} fill="#F5F3FF" />
      <Txt x={339} y={75.5} t={`α = ${num(r.a)}`} fs={12} c={PURPLE} />
      <List xs={xs} k={k} d={r.d} />
      <Txt x={338} y={228} t={r.note} fs={10} c={r.c} o={ramp(k, 1, 2)} />
    </g>
  );
};

/* ------------------------------------------------------------------ Deux variables, vues de dessus */

const Two: React.FC<{ e: number; still?: boolean }> = ({ e, still }) => {
  const C: [number, number] = [160, 146];
  const S = 29;
  const pts: [number, number][] = [[-3, 1.8]];
  for (let i = 0; i < 5; i++) pts.push([pts[i][0] * (1 - 0.3), pts[i][1] * (1 - 0.6)]);
  const { k, u } = clock(e, 5, still, 3);
  const P = ([x, y]: [number, number]): [number, number] => [C[0] + x * S, C[1] - y * S];
  const [a, b] = [P(pts[k]), P(pts[Math.min(k + 1, 5)])];
  const now = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
  return (
    <g>
      <Panel />
      {[16, 9, 4, 1].map((v, i) => (
        <ellipse key={v} cx={C[0]} cy={C[1]} rx={Math.sqrt(v) * S} ry={Math.sqrt(v / 2) * S} fill={['#EFF6FF', '#DBEAFE', '#BFDBFE', '#93C5FD'][i]} stroke={BLUE} strokeWidth={1.2} />
      ))}
      <circle cx={C[0]} cy={C[1]} r={4} fill={GREEN} />
      <Label x={C[0]} y={C[1] + 18} text="minimum" color={GREEN} fs={9.6} />
      {pts.slice(0, k + 1).map((p, i) => {
        const [x, y] = P(p);
        const [x2, y2] = i < k ? P(pts[i + 1]) : [now[0], now[1]];
        return (
          <g key={i}>
            <line x1={x} y1={y} x2={x2} y2={y2} stroke={ORANGE} strokeWidth={2.4} />
            <circle cx={x} cy={y} r={3.8} fill={ORANGE} />
          </g>
        );
      })}
      <circle cx={now[0]} cy={now[1]} r={6} fill={ORANGE} stroke="#FFFFFF" strokeWidth={2} />
      <rect x={300} y={60} width={78} height={22} rx={7} fill="#F5F3FF" />
      <Txt x={339} y={75.5} t="α = 0,15" fs={12} c={PURPLE} />
      {pts.slice(0, k + 1).map((p, i) => (
        <Txt key={i} x={339} y={104 + i * 20} t={`(${num(p[0], 1)} ; ${num(p[1], 1)})`} fs={11.4} c={i === k ? ORANGE : INK} />
      ))}
    </g>
  );
};

/* ------------------------------------------------------------------ La courbure décide du pas */

const Curvature: React.FC<{ e: number; still?: boolean }> = ({ e, still }) => {
  const A: Frame = { x0: 48, w: 140 };
  const B: Frame = { x0: 222, w: 140 };
  const xa = iterate(0.2, 0.3, 6, 1);
  const xb = iterate(2.5, 0.3, 6, 4);
  const { k, u } = clock(e, 6, still, 3);
  return (
    <g>
      <Panel />
      <Txt x={118} y={67} t="cuvette large : L = 2" fs={10.6} c={GREEN} />
      <Txt x={292} y={67} t="cuvette serrée : L = 8" fs={10.6} c={RED} />
      <g transform="translate(0 9)">
        <Bowl F={A} id="gr-ca" min={false}>
          <Hops F={A} xs={xa} k={k} u={u} color={GREEN} />
        </Bowl>
        <Bowl F={B} id="gr-cb" min={false} c={4}>
          <Hops F={B} xs={xb} k={Math.min(k, 6)} u={u} c={4} color={RED} />
        </Bowl>
      </g>
      <Txt x={118} y={236} t="α = 0,3 : il descend" fs={10.4} c={GREEN} />
      <Txt x={292} y={236} t="α = 0,3 : il s’échappe" fs={10.4} c={RED} />
    </g>
  );
};

/* ------------------------------------------------------------------ Quand s'arrêter ? */

const Stop: React.FC<{ e: number; still?: boolean }> = ({ e, still }) => {
  const a = 0.002;
  const n = Math.floor((still ? 6 : e % 14) / 0.35);
  const x = 3 - 3 * (1 - 2 * a) ** n;
  const mv = a * 2 * (3 - x);
  return (
    <g>
      <Panel />
      <Bowl F={BIG} id="gr-stop">
        <circle cx={gx(BIG, x)} cy={gy((x - 3) ** 2)} r={6.4} fill={ORANGE} stroke="#FFFFFF" strokeWidth={2} />
      </Bowl>
      <Txt x={339} y={76} t="déplacement" fs={10.4} c={MUTED} />
      <Txt x={339} y={95} t={fmt(mv, 3)} fs={16} c={ORANGE} />
      <Txt x={339} y={109} t="minuscule" fs={10} c={ORANGE} />
      <line x1={304} y1={120} x2={374} y2={120} stroke="#E2E8F0" strokeWidth={1.6} />
      <Txt x={339} y={138} t="pente" fs={10.4} c={MUTED} />
      <Txt x={339} y={157} t={num(2 * (x - 3), 1)} fs={16} c={PURPLE} />
      <Txt x={339} y={171} t="encore forte" fs={10} c={PURPLE} />
      <Txt x={339} y={196} t="pas arrivé !" fs={12} c={RED} />
    </g>
  );
};

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'pente':
      return [T('la '), T('pente', PURPLE), T(' dit de quel côté '), T('descendre', GREEN)];
    case 'pas':
      return [T('x suivant = x − '), T('α', PURPLE), T(' × '), T('pente', PURPLE)];
    case 'deux':
      return [T('deux variables : on bouge '), T('ensemble', ORANGE), T(' x et y')];
    case 'petit':
      return [T('pas trop petit : '), T('très lent', ORANGE)];
    case 'limite':
      return [T('α = 1 : 0, 6, 0, 6… '), T('il oscille', RED)];
    case 'diverge':
      return [T('pas trop grand : '), T('il diverge', RED)];
    case 'courbure':
      return [T('très courbé → '), T('petit pas', PURPLE), T(' : α < 2 / L')];
    case 'stop':
      return [T('petit déplacement ≠ '), T('arrivé', RED)];
  }
};

const RecapGradient: React.FC = () => (
  <RecapCard
    title="À retenir : la descente de gradient"
    rows={[
      ['Direction', 'à l’opposé de la pente', GREEN],
      ['Pas trop petit', 'ça marche, mais lentement', ORANGE],
      ['Pas trop grand', 'ça oscille ou ça s’échappe', RED],
      ['Pas sûr', 'α < 2 / L (L : la plus forte courbure)', PURPLE],
      ['Arrêt', 'regarder aussi la pente, pas que le pas', BLUE],
    ]}
    formula={[T('x suivant = x − '), T('α', PURPLE), T(' f ′(x)')]}
  />
);

/* ------------------------------------------------------------------ Scène */

interface Lab {
  scene: number;
  a: number;
  t: number; // instant du dernier réglage
  seen: string[];
}
const LAB0: Lab = { scene: -1, a: 0.05, t: 0, seen: [] };
const LN = 8;

export const GradientStage: React.FC<StageProps<GradientState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<Lab>(LAB0);
  const L = lab.scene === sceneIndex ? lab : LAB0;
  const isLab = state.mode === 'lab';
  const ok = L.seen.length === 2;
  useEffect(() => {
    if (isLab && ok && markDone()) onInteractiveDone();
  }, [isLab, ok, markDone, onInteractiveDone]);

  const slide = (_: string, v: number) => {
    const xs = iterate(1.5, v, LN);
    const seen = [...L.seen];
    if (Math.abs(xs[4] - 3) < 0.01 && !seen.includes('vite')) seen.push('vite');
    if (v > 1.001 && !seen.includes('fuit')) seen.push('fuit');
    setLab({ scene: sceneIndex, a: v, t: e, seen });
  };
  const xs = iterate(1.5, L.a, LN);
  const c = still ? LN : (e - L.t) / 0.45;
  const k = Math.min(LN, Math.floor(c));
  const last = Math.abs(xs[4] - 3);
  const controls = interactive && isLab && (
    <LabPanel
      fill={fill}
      title="Règle le pas α de la descente"
      sliders={[{ key: 'a', name: 'α', value: L.a, min: 0.05, max: 1.2, step: 0.05, unit: '', tone: 'purple', aria: 'Pas de la descente', label: `α = ${num(L.a)}` }]}
      onSlide={slide}
      result={`Après 4 pas, l’écart au minimum est ${last < 0.0005 ? 'presque nul' : num(last, 2)}`}
      hint={
        ok
          ? 'Bravo ! Un pas moyen arrive vite ; au-delà de 1, ici, tout s’échappe.'
          : L.seen.includes('vite')
            ? 'Très bien, il arrive vite. Maintenant, trouve un pas qui le fait s’échapper.'
            : L.seen.includes('fuit')
              ? 'Il s’échappe. Maintenant, trouve un pas pour arriver en 4 sauts (écart sous 0,01).'
              : 'Trouve un pas pour arriver en 4 sauts (écart sous 0,01), puis un pas qui le fait s’échapper.'
      }
    />
  );

  const m = state.mode;
  return (
    <StageShell label="Descente de gradient" fill={fill} still={still} bg="#E2E8F0" controls={controls} controlsHost={controlsHost} overlay={state.overlay === 'recap' ? <RecapGradient /> : undefined}>
      {m === 'repos' && (
        <g>
          <Panel />
          <Bowl F={{ x0: 82, w: 236 }} id="gr-rest" min={false} />
        </g>
      )}
      {m === 'pente' && <Slope e={e} still={still} />}
      {(m === 'pas' || m === 'petit' || m === 'limite' || m === 'diverge') && <Run r={RUNS[m]} e={e} still={still} />}
      {m === 'deux' && <Two e={e} still={still} />}
      {m === 'courbure' && <Curvature e={e} still={still} />}
      {m === 'stop' && <Stop e={e} still={still} />}
      {isLab && (
        <g>
          <Panel />
          <Bowl F={BIG} id="gr-lab">
            <Hops F={BIG} xs={xs} k={k} u={k < LN ? c - k : 0} color={L.a > 1.001 ? RED : ORANGE} />
          </Bowl>
          <rect x={300} y={60} width={78} height={22} rx={7} fill="#F5F3FF" />
          <Txt x={339} y={75.5} t={`α = ${num(L.a)}`} fs={12} c={PURPLE} />
          <List xs={xs} k={k} max={5} />
        </g>
      )}
      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};
