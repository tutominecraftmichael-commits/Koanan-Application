/**
 * Les lois de Snell-Descartes pour la réfraction (1re C/D, leçon 13 « Réflexion et réfraction », mini-leçon 3).
 * Fait avec le kit partagé.
 * Décors :
 *  - « bench » : un laser dans l'air vise la surface de l'eau (ou d'un bloc de verre) au point I ; le faisceau se
 *    brise ; la normale en pointillés, les angles i₁ et i₂ comptés depuis la normale (arcs), le rayon réfléchi
 *    (r = i₁) si demandé ; le laser peut tourner tout seul (balayage), avec n₁·sin i₁ = n₂·sin i₂ en direct ;
 *  - « plane » : vue en perspective : le rayon incident, la normale et le rayon réfracté dans un même plan, le plan
 *    d'incidence ;
 *  - « lab » : l'élève tourne le laser et change de milieu.
 * Calcul exact : sin i₂ = n₁·sin i₁ / n₂ (air 1,00 ; eau 1,33 ; verre 1,5).
 */
import React, { useEffect, useState } from 'react';
import type { StageProps } from '../types';
import { Label, LabPanel, RecapCard, StageShell, Tag, TopCard } from '../parts/kit';
import { COL, T, fmt, useSceneClock, type Part } from '../parts/kitBase';

type Medium = 'eau' | 'verre';
type CardKey = 'brise' | 'normale' | 'plan' | 'toujours' | 'loi' | 'refringent' | 'surface' | 'calcul' | 'reflexion' | 'verre';

export interface RefractionState {
  mode: 'bench' | 'plane' | 'lab';
  medium?: Medium;
  /** angle d'incidence (degrés), sauf en balayage. */
  i1?: number;
  /** le laser tourne tout seul. */
  sweep?: boolean;
  /** la normale et les arcs i₁, i₂. */
  angles?: boolean;
  /** le rayon réfléchi et son angle. */
  reflect?: boolean;
  /** n₁·sin i₁ et n₂·sin i₂ en direct. */
  calc?: boolean;
  /** l'angle avec la surface (30°) à côté de l'angle avec la normale. */
  surface?: boolean;
  /** les deux milieux côte à côte : eau, puis verre (même incidence). */
  compare?: boolean;
  card?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, purple: PURPLE, red: RED, ink: INK, amber: AMBER, muted: MUTED } = COL;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const RAD = Math.PI / 180;

const N: Record<Medium, number> = { eau: 1.33, verre: 1.5 };
const NTXT: Record<Medium, string> = { eau: '1,33', verre: '1,5' };
const FILL: Record<Medium, string> = { eau: '#BAE6FD', verre: '#E0E7FF' };
const EDGE: Record<Medium, string> = { eau: '#38BDF8', verre: '#818CF8' };
const BEAM = '#EF4444';
const i2Of = (i1: number, m: Medium) => Math.asin(Math.sin(i1 * RAD) / N[m]) / RAD;

/* ------------------------------------------------------------------ Géométrie */

const IX = 200;
const IY = 150;
const LEN = 118;
/** Point à la distance d de I, à l'angle a (degrés) de la normale ; sx : −1 à gauche, +1 à droite ; sy : −1 en haut. */
const at = (a: number, d: number, sx: number, sy: number): [number, number] => [IX + sx * d * Math.sin(a * RAD), IY + sy * d * Math.cos(a * RAD)];
/** Arc d'angle entre la normale (haut ou bas) et la direction a. */
const arc = (a: number, r: number, sx: number, sy: number) => {
  const [x0, y0] = at(0, r, sx, sy);
  const [x1, y1] = at(a, r, sx, sy);
  const sweep = sx * sy > 0 ? 0 : 1;
  return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 0 ${sweep} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
};

/** Longueur du faisceau dans l'air : plus courte quand le laser est presque vertical, pour qu'il reste dans le cadre. */
const beamLen = (i1: number) => Math.min(LEN, 96 / Math.cos(i1 * RAD) - 36);

const Laser: React.FC<{ i1: number }> = ({ i1 }) => {
  const [x, y] = at(i1, beamLen(i1) + 14, -1, -1);
  const rot = 90 - i1; // le laser pointe vers I
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)})`}>
      <rect x={-22} y={-7} width={34} height={14} rx={3} fill="#334155" />
      <rect x={10} y={-4} width={5} height={8} rx={1} fill="#94A3B8" />
      <circle cx={-14} cy={0} r={2.2} fill={BEAM} />
    </g>
  );
};

/** Un trait lumineux (halo + cœur), tracé jusqu'à la fraction g. */
const Beam: React.FC<{ from: [number, number]; to: [number, number]; g: number; faint?: boolean }> = ({ from, to, g, faint }) => {
  if (g <= 0) return null;
  const x = from[0] + (to[0] - from[0]) * g;
  const y = from[1] + (to[1] - from[1]) * g;
  return (
    <g opacity={faint ? 0.55 : 1}>
      <line x1={from[0]} y1={from[1]} x2={x} y2={y} stroke={BEAM} strokeWidth={7} opacity={0.18} strokeLinecap="round" />
      <line x1={from[0]} y1={from[1]} x2={x} y2={y} stroke={BEAM} strokeWidth={2.2} strokeLinecap="round" />
    </g>
  );
};

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'brise':
      return [T('de l’air à l’eau, le rayon '), T('se brise', RED)];
    case 'normale':
      return [T('angles comptés depuis la '), T('normale', PURPLE)];
    case 'plan':
      return [T('un même plan : le '), T('plan d’incidence', GREEN)];
    case 'toujours':
      return [T('n₁ sin i₁', BLUE), T(' reste égal à '), T('n₂ sin i₂', ORANGE)];
    case 'loi':
      return [T('n₁ · sin i₁', BLUE), T(' = '), T('n₂ · sin i₂', ORANGE)];
    case 'refringent':
      return [T('plus réfringent : '), T('plus près de la normale', GREEN)];
    case 'surface':
      return [T('30° avec la surface → '), T('i₁ = 60°', RED)];
    case 'calcul':
      return [T('sin i₂ = '), { frac: ['sin 60°', '1,33'], c: BLUE }, T(' ≈ 0,651 → '), T('i₂ ≈ 40,6°', ORANGE)];
    case 'reflexion':
      return [T('réflexion : '), T('r = i₁', AMBER), T(' (sans les indices)')];
    case 'verre':
      return [T('verre, i₁ = 30° → '), T('i₂ ≈ 19,5°', ORANGE)];
  }
};

const RecapRefraction: React.FC = () => (
  <RecapCard
    title="À retenir : la réfraction"
    rows={[
      ['Angles', 'comptés depuis la normale', PURPLE],
      ['1re loi', 'tout est dans le plan d’incidence', GREEN],
      ['2e loi', 'n₁ sin i₁ = n₂ sin i₂', BLUE],
      ['n₁ < n₂', 'i₂ < i₁ : plus près de la normale', ORANGE],
      ['Réflexion', 'r = i₁ (ne pas confondre)', AMBER],
    ]}
    formula={[T('sin i₂ = '), { frac: ['n₁ · sin i₁', 'n₂'], c: BLUE }]}
  />
);

/* ------------------------------------------------------------------ Scène */

interface Lab {
  scene: number;
  i1: number;
  medium: Medium;
}
const LAB0: Lab = { scene: -1, i1: 40, medium: 'eau' };

export const RefractionStage: React.FC<StageProps<RefractionState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<Lab>(LAB0);
  const [seen, setSeen] = useState<{ scene: number; keys: string[] }>({ scene: -1, keys: [] });
  const L = lab.scene === sceneIndex ? lab : LAB0;
  const isLab = state.mode === 'lab';

  // milieu : en comparaison, eau puis verre (6 s chacun)
  const cmpVerre = state.compare && !still ? e % 12 >= 6 : !!state.compare && !!still;
  const medium: Medium = isLab ? L.medium : state.compare ? (cmpVerre ? 'verre' : 'eau') : (state.medium ?? 'eau');
  const i1 = isLab ? L.i1 : state.sweep ? (still ? 60 : 40 - 32 * Math.cos((2 * Math.PI * e) / 12)) : (state.i1 ?? 50);
  const i2 = i2Of(i1, medium);
  const n2 = N[medium];

  /* -------- manipulation : trois incidences bien différentes, et les deux milieux -------- */
  const keyNow = isLab ? `${L.medium}:${Math.round(L.i1 / 15)}` : null;
  const keys = seen.scene === sceneIndex ? seen.keys : [];
  const allKeys = keyNow && !keys.includes(keyNow) ? [...keys, keyNow] : keys;
  const angles = new Set(allKeys.map((k) => k.split(':')[1]));
  const media = new Set(allKeys.map((k) => k.split(':')[0]));
  const ok = angles.size >= 3 && media.size >= 2;
  useEffect(() => {
    if (isLab && ok && markDone()) onInteractiveDone();
  }, [isLab, ok, markDone, onInteractiveDone]);
  const labSet = (next: Partial<Lab>) => {
    setSeen({ scene: sceneIndex, keys: allKeys });
    setLab({ ...L, ...next, scene: sceneIndex });
  };

  const controls = interactive && isLab && (
    <LabPanel
      fill={fill}
      title="Tourne le laser"
      sliders={[{ key: 'i', name: 'i₁', value: L.i1, min: 0, max: 80, step: 1, unit: '°', tone: 'blue', aria: 'Angle d’incidence' }]}
      onSlide={(_, v) => labSet({ i1: v })}
      buttons={[{ key: 'm', label: L.medium === 'eau' ? 'Milieu : eau (1,33)' : 'Milieu : verre (1,5)', active: false }]}
      onButton={() => labSet({ medium: L.medium === 'eau' ? 'verre' : 'eau' })}
      result={`i₁ = ${fmt(L.i1, 0)}° → i₂ = ${fmt(i2, 1)}° ; n₁ sin i₁ = ${fmt(Math.sin(L.i1 * RAD), 2)} = n₂ sin i₂`}
      hint={
        ok
          ? 'Bravo ! Toujours i₂ < i₁, et le verre (plus réfringent) rapproche encore plus le rayon de la normale.'
          : media.size < 2
            ? 'Essaie plusieurs angles, puis change de milieu.'
            : 'Encore un angle bien différent (petit, moyen, grand).'
      }
    />
  );

  /* -------- le faisceau s'allume au début de la scène -------- */
  const g1 = still || isLab || state.sweep ? 1 : clamp01((e - 0.3) / 0.7);
  const g2 = still || isLab || state.sweep ? 1 : clamp01((e - 1) / 0.7);
  const showAngles = (state.angles || isLab) && (still || isLab || state.sweep || e > 1.8);

  const laserPos = at(i1, beamLen(i1), -1, -1);
  const refrEnd = at(i2, LEN + 40, 1, 1);
  const reflEnd = at(i1, beamLen(i1), 1, -1);

  const benchView = (
    <g>
      <defs>
        <clipPath id="refr-clip">
          <rect x={6} y={50} width={388} height={190} rx={12} />
        </clipPath>
      </defs>
      <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      <g clipPath="url(#refr-clip)">
        <rect x={6} y={IY} width={388} height={90} fill={FILL[medium]} opacity={0.75} />
        <line x1={6} y1={IY} x2={394} y2={IY} stroke={EDGE[medium]} strokeWidth={1.6} />
        {(showAngles || state.surface) && <line x1={IX} y1={58} x2={IX} y2={236} stroke={PURPLE} strokeWidth={1.2} strokeDasharray="5 4" />}
        {state.compare && (
          // le rayon dans l'autre milieu, en pointillés, pour comparer
          <line
            x1={IX}
            y1={IY}
            x2={at(i2Of(i1, medium === 'eau' ? 'verre' : 'eau'), LEN + 40, 1, 1)[0]}
            y2={at(i2Of(i1, medium === 'eau' ? 'verre' : 'eau'), LEN + 40, 1, 1)[1]}
            stroke={MUTED}
            strokeWidth={1.4}
            strokeDasharray="4 3"
          />
        )}
        <Beam from={laserPos} to={[IX, IY]} g={g1} />
        <Beam from={[IX, IY]} to={refrEnd} g={g2} />
        {(state.reflect || isLab) && <Beam from={[IX, IY]} to={reflEnd} g={g2} faint />}
      </g>
      <Laser i1={i1} />
      <circle cx={IX} cy={IY} r={2.6} fill={INK} />
      <text x={IX + 5} y={IY - 5} fontSize={9.2} fontWeight={900} fill={INK}>
        I
      </text>
      <text x={16} y={68} fontSize={9.2} fontWeight={900} fill={BLUE}>
        air : n₁ = 1,00
      </text>
      <text x={16} y={232} fontSize={9.2} fontWeight={900} fill={ORANGE}>
        {`${medium} : n₂ = ${NTXT[medium]}`}
      </text>
      {showAngles && (
        <g className="sp2-fade">
          <path d={arc(i1, 34, -1, -1)} fill="none" stroke={BLUE} strokeWidth={1.8} />
          <path d={arc(i2, 42, 1, 1)} fill="none" stroke={ORANGE} strokeWidth={1.8} />
          {i1 < 40 ? (
            // petit angle : l'étiquette passe à gauche du rayon (sinon elle le cache)
            <Label x={IX - 44 * Math.tan(i1 * RAD) - 6} y={IY - 41} text={`i₁ = ${fmt(i1, 0)}°`} color={BLUE} fs={9.2} anchor="end" />
          ) : (
            <Label x={at(i1 / 2, 52, -1, -1)[0] - 8} y={at(i1 / 2, 52, -1, -1)[1] + 3} text={`i₁ = ${fmt(i1, 0)}°`} color={BLUE} fs={9.2} />
          )}
          <Label x={at(i2 / 2, 62, 1, 1)[0] + 10} y={at(i2 / 2, 62, 1, 1)[1] + 3} text={`i₂ = ${fmt(i2, 1)}°`} color={ORANGE} fs={9.2} />
          <text x={IX + 4} y={64} fontSize={9.3} fontWeight={900} fill={PURPLE}>
            normale
          </text>
        </g>
      )}
      {(state.reflect || isLab) && showAngles && (
        <g className="sp2-fade">
          <path d={arc(i1, 28, 1, -1)} fill="none" stroke={AMBER} strokeWidth={1.6} />
          {i1 < 40 ? (
            <Label x={IX + 30 * Math.tan(i1 * RAD) + 6} y={IY - 27} text={`r = ${fmt(i1, 0)}°`} color={AMBER} fs={7.5} anchor="start" />
          ) : (
            <Label x={at(i1 / 2, 46, 1, -1)[0] + 12} y={at(i1 / 2, 46, 1, -1)[1] + 3} text={`r = ${fmt(i1, 0)}°`} color={AMBER} fs={9.2} />
          )}
        </g>
      )}
      {state.surface && (
        <g className="sp2-fade">
          <path d={`M${IX - 40} ${IY} A40 40 0 0 1 ${at(i1, 40, -1, -1)[0].toFixed(1)} ${at(i1, 40, -1, -1)[1].toFixed(1)}`} fill="none" stroke={RED} strokeWidth={1.8} />
          <Label x={IX - 70} y={IY - 8} text="30° avec la surface" color={RED} fs={9.2} />
        </g>
      )}
      {(state.calc || isLab) && (
        <g>
          <rect x={300} y={168} width={90} height={56} rx={8} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1} opacity={0.95} />
          <text x={345} y={186} fontSize={9.2} fontWeight={900} fill={BLUE} textAnchor="middle">
            {`n₁ sin i₁ = ${fmt(Math.sin(i1 * RAD), 2)}`}
          </text>
          <text x={345} y={202} fontSize={9.2} fontWeight={900} fill={ORANGE} textAnchor="middle">
            {`n₂ sin i₂ = ${fmt(n2 * Math.sin(i2 * RAD), 2)}`}
          </text>
          <text x={345} y={217} fontSize={9.3} fontWeight={900} fill={GREEN} textAnchor="middle">
            égaux !
          </text>
        </g>
      )}
      {state.compare && (
        <g className="sp2-pop" key={medium}>
          <Tag x={300} y={IY + 22} text={medium === 'verre' ? 'verre : plus près de la normale' : 'eau'} color={medium === 'verre' ? GREEN : BLUE} fs={9.2} />
        </g>
      )}
    </g>
  );

  /* -------- la vue en perspective : le plan d'incidence -------- */
  const planeView = (() => {
    const p1 = clamp01((e - 0.4) / 0.8);
    const p2 = clamp01((e - 1.2) / 0.8);
    const pl = still ? 1 : clamp01((e - 2.2) / 0.8);
    // surface vue de biais : un parallélogramme ; le plan d'incidence : vertical, de face
    const inc: [number, number] = [118, 72];
    const ref: [number, number] = [262, 224];
    return (
      <g>
        <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
        <path d="M70 172 L330 172 L374 128 L114 128 Z" fill={FILL.eau} opacity={0.8} stroke={EDGE.eau} strokeWidth={1.2} />
        <text x={300} y={186} fontSize={9.2} fontWeight={900} fill={ORANGE}>
          surface de l’eau
        </text>
        {pl > 0 && (
          <g opacity={pl}>
            <path d="M110 62 L290 62 L290 236 L110 236 Z" fill={GREEN} opacity={0.13} stroke={GREEN} strokeWidth={1.2} strokeDasharray="5 3" />
            <Label x={160} y={78} text="plan d’incidence" color={GREEN} fs={9.2} />
          </g>
        )}
        <line x1={IX} y1={66} x2={IX} y2={234} stroke={PURPLE} strokeWidth={1.2} strokeDasharray="5 4" />
        <text x={IX + 4} y={72} fontSize={9.3} fontWeight={900} fill={PURPLE}>
          normale
        </text>
        <Beam from={inc} to={[IX, IY]} g={still ? 1 : p1} />
        <Beam from={[IX, IY]} to={ref} g={still ? 1 : p2} />
        <circle cx={IX} cy={IY} r={2.6} fill={INK} />
        <Tag x={96} y={112} text="incident" color={RED} fs={9.3} />
        <Tag x={300} y={214} text="réfracté" color={RED} fs={9.3} />
      </g>
    );
  })();

  return (
    <StageShell
      label="Réfraction : un faisceau laser passe de l'air dans l'eau"
      fill={fill}
      still={still}
      bg="#E2E8F0"
      controls={controls}
      controlsHost={controlsHost}
      overlay={state.overlay === 'recap' ? <RecapRefraction /> : undefined}
    >
      {state.mode === 'plane' ? planeView : benchView}
      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};
