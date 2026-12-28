/**
 * Conservation de l'énergie mécanique (1re C/D, leçon 9 « Énergie mécanique », mini-leçon 3). Fait avec le kit
 * partagé.
 * Décors :
 *  - « cliff » : le rocher du cours (300 kg) lâché d'une falaise de 240 m, en chute libre en temps réel (6,9 s, g =
 *    10 N/kg) ; à droite, les barres Ep, Ec et Em en kJ (Em reste à 720 kJ) ; option « quarter » : le rocher
 *    s'arrête sur l'image à H/4 = 60 m (Ep = 180 kJ, Ec = 540 kJ, v = 60 m/s) ; rejoué toutes les 11 s ;
 *  - « pipe » : une bille de 1 kg sur une piste en creux (arc de cercle, rayon 4 m) : sans frottements elle remonte
 *    toujours à la même hauteur ; avec frottements elle remonte de moins en moins haut et Em baisse (« perdue ») ;
 *    option : les forces (poids, réaction perpendiculaire au déplacement) ;
 *  - « lab » : l'élève choisit la hauteur de départ et les frottements, puis lâche la bille.
 * La bille suit θ'' = −(g/R)·sin θ − c·θ′ (intégré une fois pour toutes, pas de 1/120 s, Runge-Kutta 4).
 */
import React, { useEffect, useState } from 'react';
import type { StageProps } from '../types';
import { LabPanel, RecapCard, StageShell, Tag, TopCard } from '../parts/kit';
import { COL, T, fmt, useSceneClock, type Part } from '../parts/kitBase';

type CardKey = 'haut' | 'echange' | 'tec' | 'quart' | 'vitesse' | 'piste' | 'reaction' | 'frottements' | 'condition' | 'somme';

export interface EnergyState {
  mode: 'cliff' | 'pipe' | 'lab';
  /** cliff : le rocher s'arrête sur l'image au quart de H. */
  quarter?: boolean;
  /** cliff : le rocher reste en haut. */
  hold?: boolean;
  /** pipe : frottements. */
  friction?: boolean;
  /** pipe : le poids et la réaction. */
  forces?: boolean;
  /** les barres Ec et Ep mises en avant (piège : ni l'une ni l'autre ne se conserve). */
  swap?: boolean;
  card?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, purple: PURPLE, red: RED, ink: INK, amber: AMBER, muted: MUTED } = COL;
const G = 10;
const FADE = 0.4;
/** Opacité d'une expérience rejouée en boucle : fondu à la fin, puis au début de la boucle suivante. */
const loopOpacity = (e: number, cycle: number) => {
  const c = e % cycle;
  return 0.25 + 0.75 * Math.min(1, (cycle - c) / FADE, e >= cycle ? c / FADE : 1);
};

/* ------------------------------------------------------------------ Les barres */

const BX = 264;
const Bars: React.FC<{ ep: number; ec: number; em0: number; lost?: number; unit: string; digits?: number; swap?: boolean }> = ({ ep, ec, em0, lost, unit, digits = 0, swap }) => {
  const H = 132;
  const base = 214;
  const h = (v: number) => (H * Math.max(0, Math.min(em0, v))) / em0;
  const cols: [string, number, string][] = [
    ['Ep', ep, BLUE],
    ['Ec', ec, ORANGE],
    ['Em', ep + ec, GREEN],
  ];
  if (lost !== undefined) cols.push(['perdue', lost, RED]);
  const w = lost !== undefined ? 22 : 28;
  const gap = lost !== undefined ? 8 : 12;
  return (
    <g>
      <rect x={BX - 8} y={50} width={394 - BX + 8} height={190} rx={12} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={1.2} />
      <text x={BX - 1} y={66} fontSize={9.3} fontWeight={900} fill={MUTED}>
        {`énergies (${unit})`}
      </text>
      <line x1={BX} y1={base - H} x2={388} y2={base - H} stroke="#CBD5E1" strokeWidth={1} strokeDasharray="3 3" />
      <line x1={BX} y1={base} x2={388} y2={base} stroke="#94A3B8" strokeWidth={1} />
      {cols.map(([name, v, c], k) => {
        const bx = BX + 4 + k * (w + gap);
        const hi = swap && (name === 'Ep' || name === 'Ec');
        return (
          <g key={name}>
            <rect x={bx} y={base - h(v)} width={w} height={h(v)} rx={3} fill={c} opacity={hi || !swap ? 0.9 : 0.45} />
            {hi && <rect x={bx - 3} y={base - H - 5} width={w + 6} height={H + 7} rx={4} fill="none" stroke={c} strokeWidth={1.4} strokeDasharray="3 2" />}
            <text x={bx + w / 2} y={base + 12} fontSize={9.2} fontWeight={900} fill={c} textAnchor="middle">
              {name}
            </text>
            <text x={bx + w / 2} y={base - h(v) - 4} fontSize={9.3} fontWeight={900} fill={INK} textAnchor="middle">
              {fmt(v, digits)}
            </text>
          </g>
        );
      })}
    </g>
  );
};

/* ------------------------------------------------------------------ La falaise */

const HM = 240;
const MASS = 300;
const TFALL = Math.sqrt((2 * HM) / G);
const T60 = Math.sqrt((2 * (HM - HM / 4)) / G);
const SEA = 222;
const PXM = 150 / HM;
const RX = 96;
const RULER = 120;
const zy = (z: number) => SEA - z * PXM;
const CLIFF_CYCLE = 11;

const Cliff: React.FC<{ e: number; still?: boolean; quarter?: boolean; hold?: boolean; swap?: boolean }> = ({ e, still, quarter, hold, swap }) => {
  const c = e % CLIFF_CYCLE;
  const tEnd = quarter ? T60 : TFALL;
  const t = hold ? 0 : still ? (quarter ? T60 : TFALL * 0.6) : Math.max(0, Math.min(tEnd, c - 1));
  const z = Math.max(0, HM - 0.5 * G * t * t);
  const v = G * t;
  const ep = (MASS * G * z) / 1000;
  const ec = (0.5 * MASS * v * v) / 1000;
  const op = still || hold ? 1 : loopOpacity(e, CLIFF_CYCLE);
  const splash = !still && !hold && !quarter && c - 1 >= TFALL && c - 1 < TFALL + 1.2;
  const at60 = quarter && z <= HM / 4 + 0.01;
  const ry = zy(z) - 8;
  return (
    <g opacity={op}>
      <rect x={6} y={50} width={246} height={190} rx={12} fill="#F0F9FF" stroke="#CBD5E1" strokeWidth={1.2} />
      <path d={`M6 ${zy(HM)} L88 ${zy(HM)} L82 ${zy(200)} L78 ${zy(150)} L84 ${zy(90)} L76 ${SEA} L6 ${SEA} Z`} fill="#A8A29E" stroke="#78716C" strokeWidth={1.2} />
      <path d={`M6 ${zy(HM)} L88 ${zy(HM)}`} stroke="#65A30D" strokeWidth={3} />
      <rect x={6} y={SEA} width={246} height={18} fill="#60A5FA" opacity={0.8} />
      <path d={`M86 ${SEA + 5} q8 -4 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0`} fill="none" stroke="#FFFFFF" strokeWidth={1.2} opacity={0.7} />
      {/* règle des altitudes */}
      <line x1={RULER} y1={zy(HM)} x2={RULER} y2={SEA} stroke={MUTED} strokeWidth={1} />
      {[0, 60, 120, 180, 240].map((m) => (
        <g key={m}>
          <line x1={RULER - 4} y1={zy(m)} x2={RULER + 4} y2={zy(m)} stroke={MUTED} strokeWidth={1} />
          <text x={RULER + 7} y={zy(m) + 3} fontSize={9.3} fontWeight={900} fill={MUTED}>
            {`${m} m`}
          </text>
        </g>
      ))}
      {quarter && (
        <g className="sp2-fade">
          <line x1={RX + 12} y1={zy(60)} x2={RULER - 4} y2={zy(60)} stroke={AMBER} strokeWidth={1.4} strokeDasharray="3 2" />
          <Tag x={196} y={zy(60) + 3} text="H/4 = 60 m" color={AMBER} fs={9.3} />
        </g>
      )}
      {/* le rocher */}
      <path
        d={`M${RX - 9} ${ry + 7} L${RX - 4} ${ry - 1} L${RX + 6} ${ry} L${RX + 10} ${ry + 8} L${RX + 4} ${ry + 16} L${RX - 6} ${ry + 15} Z`}
        fill="#57534E"
        stroke="#292524"
        strokeWidth={1}
        transform={z > 0 ? undefined : 'translate(0 4)'}
      />
      {splash && <path d={`M${RX - 14} ${SEA - 2} l6 -12 l4 10 l4 -14 l4 14 l4 -10 l6 12`} fill="none" stroke="#FFFFFF" strokeWidth={2} />}
      {/* les lectures */}
      <rect x={158} y={58} width={88} height={32} rx={6} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1} />
      <text x={164} y={71} fontSize={9.2} fontWeight={900} fill={BLUE}>
        {`altitude : ${fmt(z, 0)} m`}
      </text>
      <text x={164} y={84} fontSize={9.2} fontWeight={900} fill={ORANGE}>
        {`vitesse : ${fmt(v, 0)} m/s`}
      </text>
      {at60 && (
        <g className="sp2-pop">
          <Tag x={190} y={zy(60) + 20} text="Ec = 540 kJ, v = 60 m/s" color={ORANGE} fs={9.3} />
        </g>
      )}
      <Bars ep={ep} ec={ec} em0={720} unit="kJ" swap={swap} />
    </g>
  );
};

/* ------------------------------------------------------------------ La piste en creux */

const RM = 4;
const CX = 129;
const CY = 98;
const RP = 118;
const RB = RP - 8;
const DT = 1 / 120;
const DUR = 120;
const FRICTION = 0.16;
const PIPE_CYCLE = 16;
interface Run {
  th: Float32Array;
  om: Float32Array;
}
const runCache = new Map<string, Run>();
const runOf = (th0: number, c: number): Run => {
  const key = `${th0.toFixed(4)}:${c}`;
  const hit = runCache.get(key);
  if (hit) return hit;
  const n = Math.round(DUR / DT);
  const th = new Float32Array(n + 1);
  const om = new Float32Array(n + 1);
  let a = th0;
  let w = 0;
  const f = (x: number, y: number) => -(G / RM) * Math.sin(x) - c * y;
  for (let i = 0; i <= n; i++) {
    th[i] = a;
    om[i] = w;
    const k1a = w;
    const k1w = f(a, w);
    const k2a = w + (DT / 2) * k1w;
    const k2w = f(a + (DT / 2) * k1a, w + (DT / 2) * k1w);
    const k3a = w + (DT / 2) * k2w;
    const k3w = f(a + (DT / 2) * k2a, w + (DT / 2) * k2w);
    const k4a = w + DT * k3w;
    const k4w = f(a + DT * k3a, w + DT * k3w);
    a += (DT / 6) * (k1a + 2 * k2a + 2 * k3a + k4a);
    w += (DT / 6) * (k1w + 2 * k2w + 2 * k3w + k4w);
  }
  const r = { th, om };
  runCache.set(key, r);
  return r;
};
const idxOf = (r: Run, t: number) => Math.max(0, Math.min(r.th.length - 1, Math.round(t / DT)));
const hOf = (th: number) => RM * (1 - Math.cos(th));
const thOfH = (h: number) => Math.acos(1 - h / RM);
/** hauteur (en px) du centre de la bille quand elle est à la hauteur h (en m). */
const yBall = (h: number) => CY + RB * (1 - h / RM);

const TRACK = (() => {
  const pts: string[] = [];
  for (let k = -80; k <= 80; k += 4) pts.push(`${(CX + RP * Math.sin((k * Math.PI) / 180)).toFixed(1)},${(CY + RP * Math.cos((k * Math.PI) / 180)).toFixed(1)}`);
  return pts.join(' ');
})();

const Pipe: React.FC<{ th: number; om: number; h0: number; friction?: boolean; forces?: boolean; maxH?: number; same?: boolean }> = ({ th, om, h0, friction, forces, maxH, same }) => {
  const bx = CX + RB * Math.sin(th);
  const by = CY + RB * Math.cos(th);
  // direction du déplacement (tangente) et réaction (vers le centre de la piste)
  const sgn = om >= 0 ? 1 : -1;
  const tx = sgn * Math.cos(th);
  const ty = -sgn * Math.sin(th);
  const rx = -Math.sin(th);
  const ry = -Math.cos(th);
  return (
    <g>
      <rect x={6} y={50} width={246} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      <polyline points={TRACK} fill="none" stroke={friction ? '#A16207' : '#64748B'} strokeWidth={friction ? 5 : 4} strokeLinecap="round" strokeDasharray={friction ? '2 2' : undefined} />
      <line x1={14} y1={yBall(h0)} x2={244} y2={yBall(h0)} stroke={GREEN} strokeWidth={1} strokeDasharray="4 3" />
      <text x={CX} y={yBall(h0) - 4} fontSize={8.9} fontWeight={900} fill={GREEN} textAnchor="middle">
        {`hauteur de départ : ${fmt(h0, 1)} m`}
      </text>
      {maxH !== undefined && maxH < h0 - 0.05 && (
        <g>
          <line x1={14} y1={yBall(maxH)} x2={244} y2={yBall(maxH)} stroke={RED} strokeWidth={1} strokeDasharray="2 3" />
          <text x={CX} y={yBall(maxH) + 10} fontSize={9.3} fontWeight={900} fill={RED} textAnchor="middle">
            de moins en moins haut
          </text>
        </g>
      )}
      <circle cx={bx} cy={by} r={7.5} fill="#F59E0B" stroke="#B45309" strokeWidth={1.2} />
      {forces && (
        <g className="sp2-fade">
          <line x1={bx} y1={by} x2={bx} y2={by + 28} stroke={BLUE} strokeWidth={2.4} />
          <path d={`M${bx - 4} ${by + 23} L${bx} ${by + 31} L${bx + 4} ${by + 23} Z`} fill={BLUE} />
          <text x={bx + 6} y={by + 31} fontSize={9.2} fontWeight={900} fill={BLUE}>
            P
          </text>
          <line x1={bx} y1={by} x2={bx + rx * 28} y2={by + ry * 28} stroke={PURPLE} strokeWidth={2.4} />
          <path
            d={`M${bx + rx * 31} ${by + ry * 31} L${bx + rx * 23 - ry * 4} ${by + ry * 23 + rx * 4} L${bx + rx * 23 + ry * 4} ${by + ry * 23 - rx * 4} Z`}
            fill={PURPLE}
          />
          <text x={bx + rx * 36 + 4} y={by + ry * 36 + 3} fontSize={9.2} fontWeight={900} fill={PURPLE}>
            R
          </text>
          {/* le déplacement, et l'angle droit entre R et lui */}
          <line x1={bx} y1={by} x2={bx + tx * 24} y2={by + ty * 24} stroke={MUTED} strokeWidth={1.4} strokeDasharray="3 2" />
          <path d={`M${bx + rx * 7} ${by + ry * 7} L${bx + rx * 7 + tx * 7} ${by + ry * 7 + ty * 7} L${bx + tx * 7} ${by + ty * 7}`} fill="none" stroke={INK} strokeWidth={1} />
        </g>
      )}
      {same && (
        <g className="sp2-fade">
          <Tag x={Math.min(212, CX + RB * Math.sin(thOfH(h0)) - 12)} y={yBall(h0) - 27} text="même hauteur !" color={GREEN} fs={8.9} />
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'haut':
      return [T('en haut : '), T('Em = Ep = mgH = 720 kJ', GREEN)];
    case 'echange':
      return [T('Ep ↓', BLUE), T('   '), T('Ec ↑', ORANGE), T('   '), T('Em = 720 kJ', GREEN)];
    case 'tec':
      return [T('ΔEc = W(P) → '), T('EcB + EpB = EcA + EpA', GREEN)];
    case 'quart':
      return [T('à 60 m : '), T('Ec = 720 − 180 = 540 kJ', ORANGE)];
    case 'vitesse':
      return [T('½ m v² = 540 kJ → '), T('v = 60 m/s', ORANGE)];
    case 'piste':
      return [T('sans frottements : '), T('même hauteur', GREEN)];
    case 'reaction':
      return [T('R ⊥ déplacement : '), T('travail nul', PURPLE)];
    case 'frottements':
      return [T('frottements : '), T('Em diminue', RED)];
    case 'condition':
      return [T('sans frottements : '), T('ΔEm = 0', GREEN)];
    case 'somme':
      return [T('ce qui se conserve : '), T('Ec + Ep', GREEN)];
  }
};

const RecapEnergy: React.FC = () => (
  <RecapCard
    title="À retenir : conservation de l’énergie"
    rows={[
      ['Énergie mécanique', 'Em = Ec + Ep', GREEN],
      ['Sans frottements', 'Em se conserve : ΔEm = 0', BLUE],
      ['Système conservatif', 'son Em reste constante', PURPLE],
      ['Chute ou descente', 'Ep baisse, Ec monte d’autant', ORANGE],
      ['Avec frottements', 'Em diminue (chaleur)', RED],
    ]}
    formula={[T('EmA = EmB', GREEN)]}
  />
);

/* ------------------------------------------------------------------ Scène */

interface Lab {
  scene: number;
  h: number;
  fr: boolean;
  tRel: number | null;
  runs: string[];
}
const LAB0: Lab = { scene: -1, h: 2, fr: false, tRel: null, runs: [] };

export const EnergyStage: React.FC<StageProps<EnergyState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<Lab>(LAB0);
  const L = lab.scene === sceneIndex ? lab : LAB0;
  const isLab = state.mode === 'lab';

  /* -------- la bille -------- */
  const h0 = isLab ? L.h : 2;
  const fr = isLab ? L.fr : !!state.friction;
  // la bille part de la gauche (elle roule dans le sens de la lecture)
  const run = runOf(-thOfH(h0), fr ? FRICTION : 0);
  const tb = isLab
    ? L.tRel === null
      ? 0
      : still
        ? 1
        : e - L.tRel
    : still
      ? fr
        ? 3.2
        : state.forces
          ? 1.5
          : 2.1
      : fr
        ? Math.max(0, (e % PIPE_CYCLE) - 1)
        : Math.max(0, e - 1) % DUR;
  const i = idxOf(run, tb);
  const th = run.th[i];
  const om = run.om[i];
  const ep = G * hOf(th);
  const ec = 0.5 * Math.pow(RM * om, 2);
  const em0 = G * h0;
  // hauteur atteinte au dernier aller (avec frottements) : le plus haut des 2,4 dernières secondes
  let maxH: number | undefined;
  if (fr && tb >= 1.5) {
    maxH = 0;
    for (let k = Math.max(0, i - Math.round(2.4 / DT)); k <= i; k++) maxH = Math.max(maxH, hOf(run.th[k]));
  }
  const pipeOp = !isLab && fr && !still ? loopOpacity(e, PIPE_CYCLE) : 1;

  /* -------- manipulation : deux hauteurs sans frottements, puis une avec -------- */
  const key = `${L.fr ? 'f' : 'n'}:${L.h}`;
  const counted = isLab && L.tRel !== null && tb >= 2.6;
  const runs = counted && !L.runs.includes(key) ? [...L.runs, key] : L.runs;
  const nNo = runs.filter((r) => r.startsWith('n')).length;
  const nFr = runs.filter((r) => r.startsWith('f')).length;
  const ok = nNo >= 2 && nFr >= 1;
  useEffect(() => {
    if (isLab && ok && markDone()) onInteractiveDone();
  }, [isLab, ok, markDone, onInteractiveDone]);
  const labSet = (next: Partial<Lab>) => setLab({ ...L, runs, ...next, scene: sceneIndex });

  const controls = interactive && isLab && (
    <LabPanel
      fill={fill}
      title="Lâche la bille (1 kg)"
      sliders={[{ key: 'h', name: 'hauteur', value: L.h, min: 0.5, max: 3, step: 0.5, unit: 'm', tone: 'green', aria: 'Hauteur de départ' }]}
      onSlide={(_, v) => labSet({ h: v, tRel: null })}
      buttons={[
        { key: 'go', label: L.tRel === null ? 'Lâcher' : 'Relâcher', active: false },
        { key: 'fr', label: L.fr ? 'Frottements : oui' : 'Frottements : non', active: L.fr },
      ]}
      onButton={(k) => (k === 'go' ? labSet({ tRel: e }) : labSet({ fr: !L.fr, tRel: null }))}
      result={L.tRel === null ? `Au départ : Ec = 0 et Em = Ep = m g h = ${fmt(em0, 0)} J.` : `Ep = ${fmt(ep, 1)} J   Ec = ${fmt(ec, 1)} J   Em = ${fmt(ep + ec, 1)} J`}
      hint={
        ok
          ? 'Bravo ! Sans frottements, Em reste égale à m g h ; avec frottements, elle diminue.'
          : nNo < 2
            ? 'Lâche la bille sans frottements, depuis deux hauteurs différentes : Em change-t-elle ?'
            : 'Maintenant, mets les frottements et relâche la bille.'
      }
    />
  );

  const body =
    state.mode === 'cliff' ? (
      <Cliff e={e} still={still} quarter={state.quarter} hold={state.hold} swap={state.swap} />
    ) : (
      <g opacity={pipeOp}>
        <Pipe th={th} om={om} h0={h0} friction={fr} forces={state.forces} maxH={maxH} same={!isLab && !fr && !state.forces && (still || tb > 2)} />
        <Bars ep={ep} ec={ec} em0={em0} lost={fr ? Math.max(0, em0 - ep - ec) : undefined} unit="J" digits={1} />
      </g>
    );

  return (
    <StageShell
      label="Énergie mécanique : un rocher qui tombe, une bille sur une piste"
      fill={fill}
      still={still}
      bg="#E2E8F0"
      controls={controls}
      controlsHost={controlsHost}
      overlay={state.overlay === 'recap' ? <RecapEnergy /> : undefined}
    >
      {body}
      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};
