/**
 * Recherche et tris (LMD, ENTD L1, algorithmique, chapitre 4, mini-leçon 3). Fait avec le kit partagé.
 * Rien n'est dessiné « à la main » : chaque scène rejoue la vraie trace de l'algorithme, calculée au chargement.
 *  - seq / dicho : la même valeur cherchée dans le même tableau trié, une case à la fois, puis en coupant en deux ;
 *  - growth / orders : le nombre d'opérations quand le tableau grandit ;
 *  - selection / bulles / insertion : le tri d'un petit tableau, pas à pas ;
 *  - lab : les cases sont cachées, l'élève mène la dichotomie.
 */
import React, { useEffect, useState } from 'react';
import type { StageProps } from '../types';
import { LabPanel, RecapCard, StageShell, TopCard } from '../parts/kit';
import { COL, T, ramp, useSceneClock, type Part } from '../parts/kitBase';
import { Panel, Txt } from '../parts/panel';

type SortKind = 'selection' | 'bulles' | 'insertion';
type CardKey = 'seq' | 'dicho' | 'growth' | SortKind | 'orders';

export interface SearchSortState {
  mode: 'seq' | 'dicho' | 'growth' | SortKind | 'orders' | 'lab' | 'repos';
  card?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, purple: PURPLE, red: RED, ink: INK, muted: MUTED } = COL;

/* ------------------------------------------------------------------ Chercher */

const TAB = [3, 8, 12, 17, 21, 26, 30, 34, 41, 47, 52, 58, 63, 70, 77];
const TARGET = 63;
const CW = 23;
const cx = (i: number) => 27 + i * CW; // i commence à 0

interface Look {
  g: number;
  d: number;
  m: number;
}
/** Les tests successifs de la dichotomie (indices à partir de 1). */
const dichoTrace = (a: number[], v: number): Look[] => {
  const out: Look[] = [];
  let g = 1;
  let d = a.length;
  while (g <= d) {
    const m = Math.floor((g + d) / 2);
    out.push({ g, d, m });
    if (a[m - 1] === v) break;
    if (a[m - 1] < v) g = m + 1;
    else d = m - 1;
  }
  return out;
};
const DICHO = dichoTrace(TAB, TARGET);

const Pointer: React.FC<{ i: number; t: string; c: string }> = ({ i, t, c }) => (
  <g>
    <path d={`M${cx(i) + CW / 2} 136 l-5 8 h10 Z`} fill={c} />
    <Txt x={cx(i) + CW / 2} y={156} t={t} fs={11} c={c} />
  </g>
);

/** Le tableau : cases gardées, case testée, repères g, m, d. */
const Cells: React.FC<{ a: number[]; look: Look; mid: number; found: boolean; hidden?: Set<number>; ptr?: boolean }> = ({ a, look, mid, found, hidden, ptr }) => (
  <g>
    {a.map((v, k) => {
      const i = k + 1;
      const inside = i >= look.g && i <= look.d;
      const test = i === mid;
      const c = test ? (found ? GREEN : ORANGE) : inside ? BLUE : '#CBD5E1';
      return (
        <g key={i} opacity={inside || test ? 1 : 0.5}>
          <rect x={cx(k) + 1} y={102} width={CW - 2} height={30} rx={4} fill={test ? c : '#FFFFFF'} stroke={c} strokeWidth={1.8} />
          <Txt x={cx(k) + CW / 2} y={121.5} t={hidden?.has(i) ? '?' : String(v)} fs={11.4} c={test ? '#FFFFFF' : inside ? INK : '#94A3B8'} />
          <Txt x={cx(k) + CW / 2} y={97} t={String(i)} fs={9.2} c="#94A3B8" />
        </g>
      );
    })}
    {ptr && look.g <= look.d && (
      <g>
        {/* deux repères sur la même case : une seule étiquette, « g = m » */}
        {look.g !== mid && <Pointer i={look.g - 1} t="g" c={BLUE} />}
        {look.d !== mid && <Pointer i={look.d - 1} t="d" c={BLUE} />}
        <Pointer i={mid - 1} t={`${look.g === mid ? 'g = ' : ''}m${look.d === mid ? ' = d' : ''}`} c={found ? GREEN : ORANGE} />
      </g>
    )}
  </g>
);

const Counter: React.FC<{ n: number; label: string; c: string; y?: number }> = ({ n, label, c, y = 172 }) => (
  <g>
    <rect x={88} y={y} width={224} height={26} rx={8} fill="#F1F5F9" />
    <Txt x={200} y={y + 17.5} t={`${label} : ${n} test${n > 1 ? 's' : ''}`} fs={12.4} c={c} />
  </g>
);

const Seq: React.FC<{ e: number }> = ({ e }) => {
  const c = e % 13;
  const n = Math.min(13, Math.max(1, Math.floor((c - 0.6) / 0.68) + 1));
  const found = n === 13;
  return (
    <g>
      <Panel />
      <Txt x={200} y={76} t={`on cherche ${TARGET}`} fs={13} c={PURPLE} />
      <Cells a={TAB} look={{ g: n, d: 15, m: n }} mid={n} found={found} />
      <Counter n={n} label="une case à la fois" c={found ? GREEN : INK} />
      <Txt x={200} y={222} t={found ? 'trouvé, après avoir tout parcouru' : `${TAB[n - 1]} ? non, case suivante`} fs={11.4} c={found ? GREEN : MUTED} />
    </g>
  );
};

const Dicho: React.FC<{ e: number; still?: boolean }> = ({ e, still }) => {
  const P = 3.6;
  const c = still ? P * 1.7 : e % (P * DICHO.length + 2);
  const k = Math.min(DICHO.length - 1, Math.floor(c / P));
  const u = c - k * P;
  const l = DICHO[k];
  const v = TAB[l.m - 1];
  const found = v === TARGET;
  // deuxième moitié de l'étape : on barre la moitié inutile
  const cut = !found && u > 1.9;
  const next = cut ? DICHO[k + 1] : l;
  return (
    <g>
      <Panel />
      <Txt x={200} y={76} t={`on cherche ${TARGET} dans un tableau trié`} fs={13} c={PURPLE} />
      <Cells a={TAB} look={{ ...next, m: l.m }} mid={l.m} found={found} ptr={!cut} />
      <Counter n={k + 1} label="on coupe en deux" c={found ? GREEN : INK} />
      <Txt
        x={200}
        y={222}
        t={found ? `trouvé en ${DICHO.length} tests, au lieu de 13` : cut ? `${v} est trop ${v < TARGET ? 'petit : on garde la droite' : 'grand : on garde la gauche'}` : `milieu : (${l.g} + ${l.d}) div 2 = ${l.m}, la case contient ${v}`}
        fs={11.4}
        c={found ? GREEN : cut ? BLUE : ORANGE}
      />
    </g>
  );
};

/* ------------------------------------------------------------------ Le nombre d'opérations */

const Table: React.FC<{ e: number; head: [string, string]; rows: [string, string, string][]; cc: [string, string]; foot: string }> = ({ e, head, rows, cc, foot }) => (
  <g>
    <Panel />
    <Txt x={92} y={74} t="taille" fs={11} c={MUTED} />
    <Txt x={206} y={74} t={head[0]} fs={11} c={cc[0]} />
    <Txt x={322} y={74} t={head[1]} fs={11} c={cc[1]} />
    {rows.map(([n, a, b], k) => (
      <g key={n} opacity={ramp(e, 0.4 + k * 2, 1 + k * 2)}>
        <rect x={30} y={83 + k * 39} width={340} height={33} rx={8} fill={k % 2 ? '#F8FAFC' : '#EFF6FF'} />
        <Txt x={92} y={104.5 + k * 39} t={n} fs={12.6} c={INK} />
        <Txt x={206} y={104.5 + k * 39} t={a} fs={13.4} c={cc[0]} />
        <Txt x={322} y={104.5 + k * 39} t={b} fs={13.4} c={cc[1]} />
      </g>
    ))}
    <Txt x={200} y={222} t={foot} fs={11.4} c={GREEN} />
  </g>
);

/* ------------------------------------------------------------------ Trier */

const START = [29, 10, 37, 14, 22];
interface Frame {
  /** Ordre des éléments (par leur rang de départ). */
  o: number[];
  /** Positions regardées. */
  look: number[];
  /** Positions définitivement (ou provisoirement) rangées. */
  ok: number[];
  /** Position de l'élément soulevé (insertion). */
  up?: number;
  t: string;
  c?: string;
}

const traceOf = (kind: SortKind): Frame[] => {
  const o = START.map((_, i) => i);
  const val = (p: number) => START[o[p]];
  const n = o.length;
  const f: Frame[] = [{ o: [...o], look: [], ok: [], t: 'le tableau de départ' }];
  const seq = (a: number, b: number) => Array.from({ length: Math.max(0, b - a) }, (_, i) => a + i);
  if (kind === 'selection') {
    for (let i = 0; i < n - 1; i++) {
      let m = i;
      for (let j = i + 1; j < n; j++) {
        if (val(j) < val(m)) m = j;
        f.push({ o: [...o], look: [j, m], ok: seq(0, i), t: `tour ${i + 1} : le plus petit pour l’instant, ${val(m)}` });
      }
      if (m !== i) [o[i], o[m]] = [o[m], o[i]];
      f.push({ o: [...o], look: [i], ok: seq(0, i + 1), t: m === i ? `${val(i)} est déjà à sa place` : `on place ${val(i)} en position ${i + 1}`, c: GREEN });
    }
  } else if (kind === 'bulles') {
    for (let k = 0; k < n - 1; k++) {
      let moved = false;
      for (let j = 0; j < n - 1 - k; j++) {
        const [a, b] = [val(j), val(j + 1)];
        f.push({ o: [...o], look: [j, j + 1], ok: seq(n - k, n), t: `${a} et ${b} : ${a > b ? 'mal rangés' : 'déjà dans l’ordre'}`, c: a > b ? RED : MUTED });
        if (a > b) {
          [o[j], o[j + 1]] = [o[j + 1], o[j]];
          moved = true;
          f.push({ o: [...o], look: [j, j + 1], ok: seq(n - k, n), t: 'on échange', c: GREEN });
        }
      }
      if (!moved) {
        f.push({ o: [...o], look: [], ok: seq(0, n), t: 'aucun échange dans ce passage : on s’arrête', c: GREEN });
        return f;
      }
      f.push({ o: [...o], look: [], ok: seq(n - 1 - k, n), t: `fin du passage ${k + 1} : ${val(n - 1 - k)} est en place`, c: GREEN });
    }
  } else {
    for (let i = 1; i < n; i++) {
      const key = val(i);
      f.push({ o: [...o], look: [], ok: seq(0, i), up: i, t: `on prend ${key}` });
      let j = i;
      while (j > 0 && val(j - 1) > val(j)) {
        const big = val(j - 1);
        [o[j], o[j - 1]] = [o[j - 1], o[j]];
        j--;
        f.push({ o: [...o], look: [], ok: seq(0, i + 1).filter((p) => p !== j), up: j, t: `${big} est plus grand : il se décale`, c: BLUE });
      }
      f.push({ o: [...o], look: [j], ok: seq(0, i + 1), t: `on pose ${key} à sa place`, c: GREEN });
    }
  }
  f.push({ o: [...o], look: [], ok: seq(0, n), t: 'tableau trié !', c: GREEN });
  return f;
};
const TRACES: Record<SortKind, Frame[]> = { selection: traceOf('selection'), bulles: traceOf('bulles'), insertion: traceOf('insertion') };

const Sort: React.FC<{ kind: SortKind; e: number; still?: boolean }> = ({ kind, e, still }) => {
  const F = TRACES[kind];
  const P = 1.15;
  const c = still ? P * 6.9 : e % (P * F.length + 2.5);
  const k = Math.min(F.length - 1, Math.floor(c / P));
  const u = k === 0 ? 1 : ramp(c - k * P, 0, 0.4);
  const f = F[k];
  const g = F[Math.max(0, k - 1)];
  const bx = (p: number) => 78 + p * 52;
  return (
    <g>
      <Panel />
      <line x1={66} y1={196} x2={334} y2={196} stroke={INK} strokeWidth={1.8} />
      {START.map((v, id) => {
        const p1 = f.o.indexOf(id);
        const p0 = g.o.indexOf(id);
        const x = bx(p0 + (p1 - p0) * u);
        const lift = (pos: number, fr: Frame) => (fr.up === pos ? 24 : 0);
        const dy = lift(p0, g) + (lift(p1, f) - lift(p0, g)) * u;
        const h = 24 + v * 2;
        const look = f.look.includes(p1) || f.up === p1;
        const col = look ? ORANGE : f.ok.includes(p1) ? GREEN : BLUE;
        return (
          <g key={id}>
            <rect x={x} y={196 - h - dy} width={36} height={h} rx={5} fill={col} />
            <Txt x={x + 18} y={196 - h - dy + 17} t={String(v)} fs={13.4} c="#FFFFFF" />
          </g>
        );
      })}
      {START.map((_, p) => (
        <Txt key={p} x={bx(p) + 18} y={208} t={String(p + 1)} fs={9.6} c="#94A3B8" />
      ))}
      <Txt x={200} y={228} t={f.t} fs={12} c={f.c ?? INK} />
    </g>
  );
};

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'seq':
      return [T('recherche séquentielle', BLUE), T(' : une par une')];
    case 'dicho':
      return [T('dichotomie', GREEN), T(' : couper en deux')];
    case 'growth':
      return [T('taille doublée : '), T('un seul test de plus', GREEN)];
    case 'selection':
      return [T('tri par sélection', ORANGE), T(' : le plus petit d’abord')];
    case 'bulles':
      return [T('tri à bulles', ORANGE), T(' : comparer les voisins')];
    case 'insertion':
      return [T('tri par insertion', ORANGE), T(' : comme des cartes')];
    case 'orders':
      return [T('taille × 10 : tri simple '), T('× 100', RED)];
  }
};

const RecapSort: React.FC = () => (
  <RecapCard
    title="À retenir : chercher et trier"
    rows={[
      ['Séquentielle', 'une case à la fois, N tests au pire', BLUE],
      ['Dichotomie', 'tableau trié, on coupe en deux', GREEN],
      ['Sélection', 'on place le plus petit restant', ORANGE],
      ['Bulles', 'le plus grand remonte à la fin', PURPLE],
      ['Insertion', 'on glisse chaque élément à sa place', RED],
    ]}
    formula={[T('dichotomie : '), T('1 million', BLUE), T(' → '), T('20 tests', GREEN)]}
  />
);

/* ------------------------------------------------------------------ Scène */

const LAB_TAB = [2, 5, 9, 13, 18, 24, 29, 33, 38, 44, 49, 55, 61, 68, 74];
const LAB_V = 18;
const LAB_TRACE = dichoTrace(LAB_TAB, LAB_V);

interface Lab {
  scene: number;
  k: number; // tests déjà bien jugés
  bad: boolean;
  done: boolean;
}
const LAB0: Lab = { scene: -1, k: 0, bad: false, done: false };

export const SearchSortStage: React.FC<StageProps<SearchSortState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<Lab>(LAB0);
  const L = lab.scene === sceneIndex ? lab : LAB0;
  const isLab = state.mode === 'lab';
  useEffect(() => {
    if (isLab && L.done && markDone()) onInteractiveDone();
  }, [isLab, L.done, markDone, onInteractiveDone]);

  const look = LAB_TRACE[L.k];
  const v = LAB_TAB[look.m - 1];
  const press = (key: string) => {
    if (L.done) return;
    const good = v === LAB_V ? 'ici' : v > LAB_V ? 'gauche' : 'droite';
    if (key !== good) setLab({ ...L, scene: sceneIndex, bad: true });
    else if (good === 'ici') setLab({ ...L, scene: sceneIndex, bad: false, done: true });
    else setLab({ scene: sceneIndex, k: L.k + 1, bad: false, done: false });
  };
  const controls = interactive && isLab && (
    <LabPanel
      fill={fill}
      title={`Cherche ${LAB_V} : les cases sont cachées, mais triées`}
      buttons={[
        { key: 'gauche', label: 'Garder la gauche', active: false },
        { key: 'ici', label: 'C’est lui !', active: L.done },
        { key: 'droite', label: 'Garder la droite', active: false },
      ]}
      onButton={press}
      result={`Test ${L.k + 1} : la case ${look.m} contient ${v}`}
      hint={
        L.done
          ? `Bravo ! Trouvé en ${LAB_TRACE.length} tests, sur ${LAB_TAB.length} cases.`
          : L.bad
            ? v === LAB_V
              ? 'Regarde bien la valeur de la case du milieu.'
              : `Compare : ${v} est plus ${v > LAB_V ? 'grand' : 'petit'} que ${LAB_V}. Tout ce qui est à ${v > LAB_V ? 'droite est encore plus grand' : 'gauche est encore plus petit'}.`
            : 'On ouvre toujours la case du milieu. Quelle moitié gardes-tu ?'
      }
    />
  );
  const opened = new Set(LAB_TRACE.slice(0, L.k + 1).map((x) => x.m));
  const hidden = new Set(LAB_TAB.map((_, i) => i + 1).filter((i) => !opened.has(i)));

  return (
    <StageShell label="Recherche et tris" fill={fill} still={still} bg="#E2E8F0" controls={controls} controlsHost={controlsHost} overlay={state.overlay === 'recap' ? <RecapSort /> : undefined}>
      {state.mode === 'repos' && (
        <g>
          <Panel />
          <Txt x={200} y={76} t="un tableau trié de 15 cases" fs={13} c={PURPLE} />
          <Cells a={TAB} look={{ g: 1, d: 15, m: 0 }} mid={0} found={false} />
        </g>
      )}
      {state.mode === 'seq' && <Seq e={still ? 5 : e} />}
      {state.mode === 'dicho' && <Dicho e={e} still={still} />}
      {state.mode === 'growth' && (
        <Table
          e={e}
          head={['une par une', 'dichotomie']}
          cc={[BLUE, GREEN]}
          rows={[
            ['15', '15 tests', '4 tests'],
            ['1 000', '1 000 tests', '10 tests'],
            ['1 000 000', '1 000 000 tests', '20 tests'],
          ]}
          foot="au pire des cas, dans un tableau trié"
        />
      )}
      {state.mode === 'orders' && (
        <Table
          e={e}
          head={['un parcours', 'un tri simple']}
          cc={[BLUE, RED]}
          rows={[
            ['10', '10', '≈ 100'],
            ['100', '100', '≈ 10 000'],
            ['10 000', '10 000', '≈ 100 millions'],
          ]}
          foot="un tri simple : deux boucles l’une dans l’autre"
        />
      )}
      {(state.mode === 'selection' || state.mode === 'bulles' || state.mode === 'insertion') && <Sort kind={state.mode} e={e} still={still} />}
      {isLab && (
        <g>
          <Panel />
          <Txt x={200} y={76} t={`on cherche ${LAB_V}`} fs={13} c={PURPLE} />
          <Cells a={LAB_TAB} look={look} mid={look.m} found={L.done} hidden={hidden} ptr />
          <Counter n={L.k + 1} label="cases ouvertes" c={L.done ? GREEN : INK} y={176} />
        </g>
      )}
      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};
