/**
 * Le déroulement détaillé des phases de la méiose (1re D, SVT, leçon 3, mini-leçon 4). Fait avec le kit partagé.
 * Une cellule à quatre chromosomes (deux paires d'homologues : une longue en bleu, une courte en rouge ; dans chaque
 * paire, l'homologue foncé et l'homologue clair). L'avancée p va de 0 à 8 et pilote tout :
 *  0–1 prophase I (condensation, appariement en bivalents), 1–2 métaphase I (homologues de part et d'autre du plan
 *  équatorial), 2–3 anaphase I (les homologues se séparent, centromères intacts), 3–4 télophase I (deux cellules
 *  haploïdes), 4–5 prophase II, 5–6 métaphase II (chromosomes sur le plan équatorial), 6–7 anaphase II (clivage des
 *  centromères), 7–8 télophase II (quatre cellules haploïdes).
 * Modes : « cell » (un morceau rejoué, `from` → `to`), « compare » (mitose / méiose), « lab » (curseur d'avancée).
 */
import React, { useEffect, useState } from 'react';
import type { StageProps } from '../types';
import { Arrow, Label, LabPanel, RecapCard, StageShell, Tag, TopCard } from '../parts/kit';
import { COL, T, useSceneClock, type Part } from '../parts/kitBase';

type CardKey = 'meiose' | 'bivalents' | 'metaI' | 'anaI' | 'teloI' | 'metaII' | 'anaII' | 'teloII' | 'compare';

export interface MeiosisState {
  mode: 'cell' | 'compare' | 'lab';
  from?: number;
  to?: number;
  card?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, red: RED, ink: INK, muted: MUTED } = COL;
const PURPLE = '#7C3AED';
const FADE = 0.4;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (v: number) => {
  const c = clamp01(v);
  return c * c * (3 - 2 * c);
};
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const CX = 200;
const CY = 140;

/** Les quatre chromosomes : 0 et 1 = paire longue (homologues foncé / clair), 2 et 3 = paire courte. */
const CHR = [
  { col: '#1D4ED8', h: 13, pair: 0 },
  { col: '#60A5FA', h: 13, pair: 0 },
  { col: '#B91C1C', h: 8, pair: 1 },
  { col: '#F87171', h: 8, pair: 1 },
];
/** Le côté où part chaque homologue à la première division (−1 : à gauche, 1 : à droite). */
const SIDE = [-1, 1, -1, 1];
const START = [
  { x: CX - 26, y: 118 },
  { x: CX + 22, y: 162 },
  { x: CX + 24, y: 120 },
  { x: CX - 20, y: 160 },
];
const BIV = [
  { x: CX - 22, y: 132 },
  { x: CX - 10, y: 132 },
  { x: CX + 12, y: 150 },
  { x: CX + 24, y: 150 },
];
const ROW = [124, 124, 158, 158];

/** Les cellules (ellipses) selon l'avancée. */
const cellsAt = (p: number) => {
  if (p < 3.05) return [{ x: CX, rx: 150, ry: 76 }];
  if (p < 7.05) {
    const t = smooth((p - 3.05) / 0.8);
    return [-1, 1].map((s) => ({ x: CX + s * 90 * t, rx: 150 - 70 * t, ry: 76 - 8 * t }));
  }
  const t = smooth((p - 7.05) / 0.8);
  return [-1, 1].flatMap((s) => [-1, 1].map((u) => ({ x: CX + s * 90 + u * 44 * t, rx: 80 - 40 * t, ry: 68 - 14 * t })));
};

interface Chromatid {
  x: number;
  y: number;
  h: number;
  w: number;
  wig: number;
  col: string;
  k: number;
}

/** Les huit chromatides (deux par chromosome) et les centromères. */
const chromatidsAt = (p: number) => {
  const cond = smooth(p / 0.75);
  const pr = smooth((p - 0.3) / 0.6);
  const m1 = smooth((p - 1.05) / 0.7);
  const a1 = smooth((p - 2.05) / 0.8);
  const t1 = smooth((p - 3.05) / 0.8);
  const m2 = smooth((p - 4.4) / 1.2);
  const a2 = smooth((p - 6.05) / 0.8);
  const t2 = smooth((p - 7.05) / 0.8);
  const out: Chromatid[] = [];
  const cents: { x: number; y: number; col: string; split: number }[] = [];
  CHR.forEach((c, k) => {
    const s = SIDE[k];
    // le centromère du chromosome
    let x = lerp(START[k].x, BIV[k].x, pr);
    let y = lerp(START[k].y, BIV[k].y, pr);
    const mx = CX + s * 8;
    const my = c.pair === 0 ? 118 : 166;
    x = lerp(x, mx, m1);
    y = lerp(y, my, m1);
    x = lerp(x, CX + s * 80, a1);
    const cell = CX + s * 90;
    x = lerp(x, cell, t1);
    y = lerp(y, ROW[k], t1);
    // deuxième division : sur le plan équatorial de la cellule, puis les chromatides se séparent
    y = lerp(y, c.pair === 0 ? 122 : 160, m2);
    const h = c.h * (2.1 - 1.1 * cond);
    const w = 1.3 + 3.2 * cond;
    const gap = 2.7;
    for (const side of [-1, 1]) {
      let cxs = x + side * gap * cond;
      cxs = lerp(cxs, cell + side * 40, a2);
      cxs = lerp(cxs, cell + side * 44, t2);
      const cy = lerp(y, y + (c.pair === 0 ? 4 : -2), t2);
      out.push({ x: cxs, y: cy, h, w, wig: 1 - cond, col: c.col, k });
    }
    cents.push({ x, y, col: c.col, split: a2 });
  });
  return { out, cents, cond };
};

const chromatidPath = (c: Chromatid, n: number) => {
  // un bâtonnet arrondi ; la chromatine encore fine ondule
  const pts: string[] = [];
  const steps = 10;
  for (let i = 0; i <= steps; i++) {
    const v = -c.h + (2 * c.h * i) / steps;
    const xw = c.x + c.wig * 3.2 * Math.sin(v * 0.5 + n);
    pts.push(`${xw.toFixed(1)} ${(c.y + v).toFixed(1)}`);
  }
  return `M${pts.join(' L')}`;
};

const PHASES = ['prophase I', 'métaphase I', 'anaphase I', 'télophase I', 'prophase II', 'métaphase II', 'anaphase II', 'télophase II'];

const Frise: React.FC<{ p: number }> = ({ p }) => {
  const cur = Math.min(7, Math.floor(p));
  return (
    <g>
      {PHASES.map((ph, i) => {
        const x = 30 + i * 48.6;
        const on = i === cur;
        return (
          <g key={ph}>
            <rect x={x - 23} y={222} width={46} height={13} rx={6.5} fill={on ? (i < 4 ? BLUE : PURPLE) : '#F1F5F9'} stroke={i < 4 ? '#BFDBFE' : '#DDD6FE'} strokeWidth={0.8} />
            <text x={x} y={231} fontSize={7.1} fontWeight={900} fill={on ? '#FFFFFF' : MUTED} textAnchor="middle">
              {ph}
            </text>
          </g>
        );
      })}
    </g>
  );
};

interface Mark {
  from: number;
  to: number;
  el: (p: number) => React.ReactNode;
}
const MARKS: Mark[] = [
  { from: 0.6, to: 1.0, el: () => <Tag x={CX - 16} y={96} text="bivalent : 2 homologues appariés" color={BLUE} fs={9.3} /> },
  { from: 1.5, to: 2.0, el: () => <Tag x={CX} y={86} text="homologues de part et d’autre du plan équatorial" color={INK} fs={9.3} /> },
  { from: 2.35, to: 3.0, el: () => <Tag x={CX} y={86} text="les homologues se séparent : 2 chromatides chacun" color={ORANGE} fs={9.3} /> },
  { from: 3.5, to: 4.0, el: () => <Tag x={CX} y={76} text="2 cellules haploïdes : 2 chromosomes chacune" color={BLUE} fs={9.3} /> },
  { from: 5.4, to: 6.0, el: () => <Tag x={CX} y={76} text="chromosomes sur le plan équatorial, par leur centromère" color={PURPLE} fs={9.3} /> },
  { from: 6.3, to: 7.0, el: () => <Tag x={CX} y={76} text="clivage des centromères : les chromatides se séparent" color={RED} fs={9.3} /> },
  { from: 7.5, to: 8.01, el: () => <Tag x={CX} y={66} text="4 cellules haploïdes" color={PURPLE} fs={9.3} /> },
];

const Cell: React.FC<{ p: number }> = ({ p }) => {
  const cells = cellsAt(p);
  const { out, cents, cond } = chromatidsAt(p);
  const env1 = 1 - smooth((p - 0.7) / 0.3);
  const nuc1 = p > 3.3 ? smooth((p - 3.3) / 0.6) * (1 - smooth((p - 4.1) / 0.5)) : 0;
  const nuc2 = smooth((p - 7.3) / 0.6);
  const sp1 = p > 0.8 && p < 3.3 ? Math.min(smooth((p - 0.8) / 0.4), 1 - smooth((p - 2.9) / 0.4)) : 0;
  const sp2 = p > 4.3 && p < 7.3 ? Math.min(smooth((p - 4.3) / 0.5), 1 - smooth((p - 6.9) / 0.4)) : 0;
  const plate1 = p > 1.2 && p < 2.2 ? Math.min(smooth((p - 1.2) / 0.3), 1 - smooth((p - 1.95) / 0.25)) : 0;
  const plate2 = p > 5.0 && p < 6.2 ? Math.min(smooth((p - 5.0) / 0.3), 1 - smooth((p - 5.95) / 0.25)) : 0;
  return (
    <g>
      {/* les cellules : contour d'abord, puis le remplissage (on ne garde que le contour extérieur) */}
      {cells.map((c, i) => (
        <ellipse key={`s${i}`} cx={c.x} cy={CY} rx={c.rx} ry={c.ry} fill="none" stroke="#16A34A" strokeWidth={2.6} />
      ))}
      {cells.map((c, i) => (
        <ellipse key={`f${i}`} cx={c.x} cy={CY} rx={c.rx} ry={c.ry} fill="#F0FDF4" />
      ))}
      {/* le noyau de départ, puis les noyaux des cellules filles */}
      {env1 > 0.02 && <circle cx={CX} cy={CY} r={52} fill="#FEFCE8" stroke="#A16207" strokeWidth={1.2} strokeDasharray={p > 0.7 ? '5 4' : undefined} opacity={env1} />}
      {nuc1 > 0.02 && [-1, 1].map((s) => <circle key={s} cx={CX + s * 90} cy={141} r={36} fill="#FEFCE8" stroke="#A16207" strokeWidth={1.1} opacity={nuc1} />)}
      {nuc2 > 0.02 &&
        [-1, 1].flatMap((s) => [-1, 1].map((u) => <circle key={`${s}${u}`} cx={CX + s * 90 + u * 44} cy={142} r={24} fill="#FEFCE8" stroke="#A16207" strokeWidth={1.1} opacity={nuc2} />))}
      {/* les fuseaux */}
      {sp1 > 0.02 && (
        <g opacity={sp1}>
          {[-1, 1].map((s) => (
            <g key={s}>
              <circle cx={CX + s * 136} cy={CY} r={3} fill="#A16207" />
              {cents
                .filter((_, k) => SIDE[k] === s)
                .map((c, k) => (
                  <line key={k} x1={CX + s * 136} y1={CY} x2={c.x + s * 3} y2={c.y} stroke="#A3A3A3" strokeWidth={0.8} />
                ))}
            </g>
          ))}
        </g>
      )}
      {sp2 > 0.02 && (
        <g opacity={sp2}>
          {[-1, 1].map((s) =>
            [-1, 1].map((u) => {
              const cell = CX + s * 90;
              const px = cell + u * 66;
              return (
                <g key={`${s}${u}`}>
                  <circle cx={px} cy={CY} r={2.6} fill="#A16207" />
                  {out
                    .filter((c) => SIDE[c.k] === s && Math.sign(c.x - cell) === u)
                    .map((c, i) => (
                      <line key={i} x1={px} y1={CY} x2={c.x} y2={c.y} stroke="#A3A3A3" strokeWidth={0.7} />
                    ))}
                </g>
              );
            }),
          )}
        </g>
      )}
      {plate1 > 0.02 && <line x1={CX} y1={84} x2={CX} y2={198} stroke={MUTED} strokeWidth={1} strokeDasharray="4 3" opacity={plate1} />}
      {plate2 > 0.02 && [-1, 1].map((s) => <line key={s} x1={CX + s * 90} y1={92} x2={CX + s * 90} y2={190} stroke={MUTED} strokeWidth={1} strokeDasharray="4 3" opacity={plate2} />)}
      {/* les chromatides */}
      {out.map((c, i) => (
        <path key={i} d={chromatidPath(c, i)} fill="none" stroke={c.col} strokeWidth={c.w} strokeLinecap="round" />
      ))}
      {cond > 0.5 &&
        cents.map((c, k) =>
          c.split < 0.08 ? <circle key={k} cx={c.x} cy={c.y} r={2.3} fill="#0F172A" opacity={cond} /> : null,
        )}
      {cond > 0.5 && out.filter((_, i) => cents[Math.floor(i / 2)].split >= 0.08).map((c, i) => <circle key={`h${i}`} cx={c.x} cy={c.y} r={1.7} fill="#0F172A" />)}
      {MARKS.filter((m) => p >= m.from && p < m.to).map((m, i) => (
        <g key={i} className="sp2-fade">
          {m.el(p)}
        </g>
      ))}
      <Tag x={p < 3.5 ? 346 : 330} y={p < 3.5 ? 62 : 58} text={p < 3.5 ? '4 chromosomes' : '2 chromosomes / cellule'} color={p < 3.5 ? INK : PURPLE} fs={8.8} />
      <Frise p={p} />
    </g>
  );
};

const Panel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <g>
    <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
    {children}
  </g>
);

const CELL_HOLD = 2;

const CellRun: React.FC<{ e: number; still?: boolean; from: number; to: number }> = ({ e, still, from, to }) => {
  const dur = Math.max(0.01, to - from);
  const speed = dur > 4 ? 1.2 : 0.45; // vitesse d'avancée par seconde
  const run = dur / speed;
  const len = run + CELL_HOLD;
  const c = e % len;
  const p = still ? to : from + dur * Math.min(1, c / run);
  const op = still ? 1 : 0.25 + 0.75 * Math.min(1, (len - c) / FADE, e >= len ? c / FADE : 1);
  return (
    <g opacity={op}>
      <Panel>
        <Cell p={p} />
      </Panel>
    </g>
  );
};

/* ------------------------------------------------------------------ Mitose ou méiose */

const Mini: React.FC<{ x: number; y: number; r: number; chr: { col: string; h: number; two: boolean }[] }> = ({ x, y, r, chr }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#F0FDF4" stroke="#16A34A" strokeWidth={1.2} />
    {chr.map((c, i) => {
      const cx = x - ((chr.length - 1) * 7) / 2 + i * 7;
      return (
        <g key={i}>
          {c.two ? (
            <g>
              <line x1={cx - 1.6} y1={y - c.h} x2={cx - 1.6} y2={y + c.h} stroke={c.col} strokeWidth={2.4} strokeLinecap="round" />
              <line x1={cx + 1.6} y1={y - c.h} x2={cx + 1.6} y2={y + c.h} stroke={c.col} strokeWidth={2.4} strokeLinecap="round" />
            </g>
          ) : (
            <line x1={cx} y1={y - c.h} x2={cx} y2={y + c.h} stroke={c.col} strokeWidth={2.4} strokeLinecap="round" />
          )}
        </g>
      );
    })}
  </g>
);

const ALL4 = CHR.map((c) => ({ col: c.col, h: c.h * 0.7, two: true }));
const ALL4_1 = CHR.map((c) => ({ col: c.col, h: c.h * 0.7, two: false }));

const Compare: React.FC = () => (
  <Panel>
    <line x1={CX} y1={58} x2={CX} y2={234} stroke="#E2E8F0" strokeWidth={1.2} />
    <Label x={100} y={66} text="mitose" color={GREEN} fs={9.2} />
    <Label x={300} y={66} text="méiose" color={PURPLE} fs={9.2} />
    {/* mitose : 1 cellule → 2 cellules identiques, 4 chromosomes chacune */}
    <Mini x={100} y={100} r={24} chr={ALL4} />
    <Arrow x={88} y={126} dx={-24} dy={34} color={MUTED} w={1.6} />
    <Arrow x={112} y={126} dx={24} dy={34} color={MUTED} w={1.6} />
    <Mini x={56} y={184} r={22} chr={ALL4_1} />
    <Mini x={144} y={184} r={22} chr={ALL4_1} />
    <Label x={100} y={222} text="2 cellules, 4 chromosomes chacune" color={GREEN} fs={9} />
    <Label x={100} y={235} text="une seule division : les chromatides" color={MUTED} fs={8.8} />
    {/* méiose : 1 cellule → 2 → 4 cellules, 2 chromosomes chacune */}
    <Mini x={300} y={98} r={22} chr={ALL4} />
    <Arrow x={290} y={122} dx={-22} dy={14} color={MUTED} w={1.6} />
    <Arrow x={310} y={122} dx={22} dy={14} color={MUTED} w={1.6} />
    <Mini x={258} y={150} r={15} chr={[ALL4[0], ALL4[2]]} />
    <Mini x={342} y={150} r={15} chr={[ALL4[1], ALL4[3]]} />
    {[
      [228, 0, 2],
      [272, 0, 2],
      [328, 1, 3],
      [372, 1, 3],
    ].map(([x, a, b]) => (
      <Mini key={x} x={x} y={196} r={14} chr={[ALL4_1[a], ALL4_1[b]]} />
    ))}
    {[258, 342].map((x) => (
      <g key={x}>
        <Arrow x={x - 6} y={166} dx={-16} dy={12} color={MUTED} w={1.3} />
        <Arrow x={x + 6} y={166} dx={16} dy={12} color={MUTED} w={1.3} />
      </g>
    ))}
    <Label x={300} y={222} text="4 cellules, 2 chromosomes chacune" color={PURPLE} fs={9} />
    <Label x={300} y={235} text="1re : homologues ; 2e : chromatides" color={MUTED} fs={8.8} />
  </Panel>
);

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'meiose':
      return [T('la méiose : '), T('deux divisions', PURPLE)];
    case 'bivalents':
      return [T('prophase I : les '), T('bivalents', BLUE)];
    case 'metaI':
      return [T('métaphase I : '), T('de part et d’autre', BLUE)];
    case 'anaI':
      return [T('anaphase I : les '), T('homologues', ORANGE), T(' se séparent')];
    case 'teloI':
      return [T('télophase I : '), T('2 cellules haploïdes', BLUE)];
    case 'metaII':
      return [T('2e division : '), T('comme une mitose', PURPLE)];
    case 'anaII':
      return [T('anaphase II : '), T('clivage des centromères', RED)];
    case 'teloII':
      return [T('télophase II : '), T('4 cellules haploïdes', PURPLE)];
    case 'compare':
      return [T('mitose', GREEN), T(' ou '), T('méiose', PURPLE), T(' ?')];
  }
};

const RecapMeiosis: React.FC = () => (
  <RecapCard
    title="À retenir : les phases de la méiose"
    rows={[
      ['Prophase I', 'les homologues s’apparient en bivalents', BLUE],
      ['Métaphase I', 'chaque paire de part et d’autre de l’équateur', BLUE],
      ['Anaphase I', 'homologues séparés, centromères intacts', ORANGE],
      ['Anaphase II', 'clivage des centromères', RED],
      ['Télophase II', '4 cellules filles haploïdes', PURPLE],
    ]}
    formula={[T('2n', INK), T(' → '), T('n', BLUE), T(' → '), T('4 cellules n', PURPLE)]}
  />
);

/* ------------------------------------------------------------------ Manipulation */

const LAB_KEYS: { key: string; from: number; to: number }[] = [
  { key: 'biv', from: 0.6, to: 1.0 },
  { key: 'm1', from: 1.4, to: 2.0 },
  { key: 'a1', from: 2.3, to: 3.0 },
  { key: 'a2', from: 6.2, to: 7.0 },
  { key: 't2', from: 7.6, to: 8.01 },
];
interface Lab {
  scene: number;
  v: number;
  seen: string[];
}
const LAB0: Lab = { scene: -1, v: 0, seen: [] };
const keyAt = (p: number) => LAB_KEYS.find((k) => p >= k.from && p < k.to)?.key;

/* ------------------------------------------------------------------ Scène */

export const MeiosisStage: React.FC<StageProps<MeiosisState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<Lab>(LAB0);
  const L = lab.scene === sceneIndex ? lab : LAB0;
  const isLab = state.mode === 'lab';
  const p = Math.min(8, L.v / 12.5);
  const now = keyAt(p);
  const seen = now && !L.seen.includes(now) ? [...L.seen, now] : L.seen;
  const ok = isLab && seen.length >= LAB_KEYS.length;
  useEffect(() => {
    if (ok && markDone()) onInteractiveDone();
  }, [ok, markDone, onInteractiveDone]);

  const controls = interactive && isLab && (
    <LabPanel
      fill={fill}
      title="Fais avancer la méiose"
      sliders={[{ key: 'v', name: 'avancée', value: L.v, min: 0, max: 100, step: 1, unit: '%', tone: 'purple', aria: 'Avancée de la méiose, en pourcentage' }]}
      onSlide={(_, v) => setLab({ scene: sceneIndex, v, seen })}
      result={`${PHASES[Math.min(7, Math.floor(p))]} : ${p < 3.3 ? 'une cellule, 4 chromosomes' : p < 7.6 ? '2 cellules, 2 chromosomes chacune' : '4 cellules haploïdes'}.`}
      hint={
        ok
          ? 'Bravo ! Première division : les homologues se séparent ; deuxième division : les chromatides. Bilan : 4 cellules haploïdes.'
          : `Arrête-toi sur : les bivalents, la métaphase I, l’anaphase I, l’anaphase II et les 4 cellules (${seen.length} sur ${LAB_KEYS.length}).`
      }
    />
  );

  let body: React.ReactNode;
  if (state.mode === 'compare') body = <Compare />;
  else if (isLab)
    body = (
      <Panel>
        <Cell p={p} />
      </Panel>
    );
  else body = <CellRun e={e} still={still} from={state.from ?? 0} to={state.to ?? 8} />;

  return (
    <StageShell
      label="Une cellule à quatre chromosomes subit la méiose : deux divisions qui donnent quatre cellules haploïdes"
      fill={fill}
      still={still}
      bg="#E2E8F0"
      controls={controls}
      controlsHost={controlsHost}
      overlay={state.overlay === 'recap' ? <RecapMeiosis /> : undefined}
    >
      {body}
      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};
