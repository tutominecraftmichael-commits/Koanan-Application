/**
 * Offre, demande et équilibre (LMD, ENTD L1, microéconomie, chapitre 1, mini-leçon 3). Fait avec le kit partagé.
 * Un seul marché, calculé : demande Q = 120 − 2P, offre Q = 20 + 3P (équilibre P = 20, Q = 80). À gauche, le graphique
 * (quantité en abscisse, prix en ordonnée) ; à droite, ce qui est demandé et ce qui est offert à ce prix.
 *  - demande / offre : le prix bouge, le point glisse le long de la courbe ;
 *  - deplace : le prix ne bouge pas, c'est toute la courbe qui se déplace ;
 *  - surplus / penurie : le prix revient tout seul à l'équilibre ;
 *  - chocD / chocS / double : une courbe se déplace, l'équilibre suit ;
 *  - lab : l'élève cherche le nouveau prix après un choc.
 */
import React, { useEffect, useState } from 'react';
import type { StageProps } from '../types';
import { Label, LabPanel, RecapCard, StageShell, TopCard } from '../parts/kit';
import { COL, T, fmt, ramp, textW, useSceneClock, type Part } from '../parts/kitBase';
import { Panel, Txt } from '../parts/panel';

type Draw = 'demande' | 'deplace' | 'offre' | 'deplaceS' | 'equilibre' | 'surplus' | 'penurie' | 'chocD' | 'chocS' | 'double' | 'calme';

export interface MarketState {
  mode: Draw | 'lab';
  card?: Draw;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, red: RED, ink: INK, muted: MUTED } = COL;

/* ------------------------------------------------------------------ Le marché */

const QMAX = 142;
const qd = (p: number, s = 0) => 120 + s - 2 * p;
const qs = (p: number, t = 0) => 20 + t + 3 * p;
/** Prix d'équilibre quand la demande gagne s unités et l'offre t unités. */
const pStar = (s = 0, t = 0) => (100 + s - t) / 5;

const X0 = 90;
const qx = (q: number) => X0 + q * 1.18;
const py = (p: number) => 222 - p * 3.3;

/** Segment de droite (demande ou offre) gardé dans le cadre. */
const span = (fn: (p: number) => number, lo = 3, hi = 43): [number, number] => {
  let a = lo;
  let b = hi;
  while (a < b && fn(a) > QMAX) a += 0.25;
  while (b > a && fn(b) > QMAX) b -= 0.25;
  return [a, b];
};

interface Pic {
  p: number;
  s?: number;
  t?: number;
  showD?: boolean;
  showS?: boolean;
  /** Montre l'ancienne courbe en pointillé. */
  ghostD?: boolean;
  ghostS?: boolean;
  eq?: boolean;
  gap?: boolean;
  /** Ancien équilibre (repère gris). */
  old?: boolean;
  note?: string;
  noteC?: string;
}

const Curve: React.FC<{ kind: 'D' | 'S'; k: number; ghost?: boolean }> = ({ kind, k, ghost }) => {
  const fn = (p: number) => (kind === 'D' ? qd(p, k) : qs(p, k));
  const [a, b] = span(fn);
  const c = kind === 'D' ? BLUE : ORANGE;
  return (
    <g opacity={ghost ? 0.4 : 1}>
      <line x1={qx(fn(a))} y1={py(a)} x2={qx(fn(b))} y2={py(b)} stroke={c} strokeWidth={ghost ? 2 : 3.2} strokeDasharray={ghost ? '5 5' : undefined} strokeLinecap="round" />
      {!ghost && kind === 'D' && <Txt x={qx(fn(b))} y={py(b) - 8} t="demande" fs={10.6} c={c} />}
      {!ghost && kind === 'S' && <Label x={qx(fn(8)) + 7} y={py(8) + 9} text="offre" color={c} fs={10.6} anchor="start" />}
    </g>
  );
};

const Market: React.FC<Pic> = ({ p, s = 0, t = 0, showD = true, showS = true, ghostD, ghostS, eq, gap, old, note, noteC = MUTED }) => {
  const D = qd(p, s);
  const S = qs(p, t);
  const g = Math.round(S - D);
  const both = showD && showS;
  const bar = (q: number) => q * 0.8;
  const pill = `P = ${fmt(p, 0)}`;
  const badge = !both ? '' : Math.abs(S - D) < 0.6 ? 'équilibre' : g > 0 ? `surplus : ${g}` : `pénurie : ${-g}`;
  return (
    <g>
      <Panel />
      <path d={`M${X0} 60 V222 H258`} fill="none" stroke={INK} strokeWidth={1.8} />
      <Txt x={X0 - 6} y={67} t="prix P" fs={9.8} c={MUTED} anchor="end" />
      <Txt x={X0 + 4} y={235} t="quantité Q" fs={9.8} c={MUTED} anchor="start" />
      {ghostD && <Curve kind="D" k={0} ghost />}
      {ghostS && <Curve kind="S" k={0} ghost />}
      {old && <circle cx={qx(80)} cy={py(20)} r={4.5} fill="#94A3B8" />}
      {showD && <Curve kind="D" k={s} />}
      {showS && <Curve kind="S" k={t} />}
      {/* le prix du moment */}
      <line x1={X0} y1={py(p)} x2={eq ? qx(D) : 252} y2={py(p)} stroke={eq ? GREEN : INK} strokeWidth={1.4} strokeDasharray="4 3" opacity={0.7} />
      {eq && <line x1={qx(D)} y1={py(p)} x2={qx(D)} y2={222} stroke={GREEN} strokeWidth={1.4} strokeDasharray="4 3" />}
      {eq && <Txt x={qx(D)} y={235} t={fmt(D, 0)} fs={10.4} c={GREEN} />}
      <rect x={X0 - 6 - textW(pill, 10.4) - 8} y={py(p) - 9} width={textW(pill, 10.4) + 8} height={18} rx={5} fill={eq ? GREEN : INK} />
      <Txt x={X0 - 10 - textW(pill, 10.4) / 2} y={py(p) + 3.8} t={pill} fs={10.4} c="#FFFFFF" />
      {gap && both && Math.abs(S - D) > 1.5 && <line x1={qx(D)} y1={py(p)} x2={qx(S)} y2={py(p)} stroke={RED} strokeWidth={5} strokeLinecap="round" />}
      {showD && <circle cx={qx(D)} cy={py(p)} r={5.2} fill={BLUE} stroke="#FFFFFF" strokeWidth={1.6} />}
      {showS && <circle cx={qx(S)} cy={py(p)} r={5.2} fill={ORANGE} stroke="#FFFFFF" strokeWidth={1.6} />}
      {both && Math.abs(S - D) < 0.6 && <circle cx={qx(D)} cy={py(p)} r={6.5} fill={GREEN} stroke="#FFFFFF" strokeWidth={2} />}
      {/* ce qui est demandé, ce qui est offert, à ce prix */}
      <line x1={274} y1={198} x2={384} y2={198} stroke={INK} strokeWidth={1.6} />
      {showD && (
        <g>
          <rect x={both ? 284 : 310} y={198 - bar(D)} width={36} height={bar(D)} rx={4} fill={BLUE} />
          <Txt x={both ? 302 : 328} y={193 - bar(D)} t={fmt(D, 0)} fs={11.4} c={BLUE} />
          <Txt x={both ? 302 : 328} y={211} t="demandé" fs={9.8} c={BLUE} />
        </g>
      )}
      {showS && (
        <g>
          <rect x={both ? 338 : 310} y={198 - bar(S)} width={36} height={bar(S)} rx={4} fill={ORANGE} />
          <Txt x={both ? 356 : 328} y={193 - bar(S)} t={fmt(S, 0)} fs={11.4} c={ORANGE} />
          <Txt x={both ? 356 : 328} y={211} t="offert" fs={9.8} c={ORANGE} />
        </g>
      )}
      {badge && (
        <g>
          <rect x={329 - textW(badge, 11) / 2 - 8} y={55} width={textW(badge, 11) + 16} height={19} rx={6} fill={badge === 'équilibre' ? GREEN : RED} />
          <Txt x={329} y={68.6} t={badge} fs={11} c="#FFFFFF" />
        </g>
      )}
      {note && <Txt x={329} y={230} t={note} fs={10} c={noteC} />}
    </g>
  );
};

/** L'image du marché à l'instant e, pour chaque scène. */
const picture = (d: Draw, e: number, still?: boolean): Pic => {
  const wave = still ? 0.8 : 0.5 - 0.5 * Math.cos((e * 2 * Math.PI) / 8);
  const loop = (T0: number, at: number) => (still ? at : e % T0);
  switch (d) {
    case 'demande':
      return { p: 34 - 24 * wave, showS: false, note: 'le point glisse', noteC: BLUE };
    case 'offre':
      return { p: 10 + 26 * wave, showD: false, note: 'le point glisse', noteC: ORANGE };
    case 'deplace': {
      const c = loop(8, 5);
      return { p: 26, s: 40 * ramp(c, 1.2, 3.8), showS: false, ghostD: true, note: 'la courbe bouge', noteC: BLUE };
    }
    case 'deplaceS': {
      const c = loop(8, 5);
      return { p: 18, t: 40 * ramp(c, 1.2, 3.8), showD: false, ghostS: true, note: 'la courbe bouge', noteC: ORANGE };
    }
    case 'equilibre':
      return { p: 20, eq: true };
    case 'surplus': {
      const c = loop(12, 3);
      return { p: 32 - 12 * ramp(c, 5, 9.5), gap: true, note: c < 5 ? 'des invendus' : c < 9.5 ? 'le prix baisse' : 'plus d’invendus', noteC: c < 9.5 ? RED : GREEN };
    }
    case 'penurie': {
      const c = loop(12, 3);
      return { p: 10 + 10 * ramp(c, 5, 9.5), gap: true, note: c < 5 ? 'il en manque' : c < 9.5 ? 'le prix monte' : 'plus de manque', noteC: c < 9.5 ? RED : GREEN };
    }
    case 'chocD': {
      const c = loop(13, 11);
      return { p: 20 + (pStar(40) - 20) * ramp(c, 5, 9), s: 40 * ramp(c, 1, 3), gap: true, ghostD: true, old: true, eq: c > 9.2, note: c < 3 ? 'demande en hausse' : c < 5 ? 'il en manque' : 'le prix monte', noteC: c < 5 ? RED : GREEN };
    }
    case 'chocS': {
      const c = loop(13, 11);
      return { p: 20 + (pStar(0, 40) - 20) * ramp(c, 5, 9), t: 40 * ramp(c, 1, 3), gap: true, ghostS: true, old: true, eq: c > 9.2, note: c < 3 ? 'offre en hausse' : c < 5 ? 'des invendus' : 'le prix baisse', noteC: c < 5 ? RED : GREEN };
    }
    case 'double': {
      // l'offre gagne 40 ; la demande gagne entre 20 et 60 : le prix finit plus bas ou plus haut
      const s = 40 + 20 * (still ? 1 : Math.sin((e * 2 * Math.PI) / 9));
      const p = pStar(s, 40);
      return { p, s, t: 40, ghostD: true, ghostS: true, old: true, eq: true, note: Math.abs(p - 20) < 0.6 ? 'même prix' : p > 20 ? 'prix plus haut' : 'prix plus bas', noteC: MUTED };
    }
    case 'calme':
      return { p: 20 };
  }
};

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: Draw): Part[] => {
  switch (card) {
    case 'demande':
      return [T('le prix baisse : '), T('on achète plus', BLUE)];
    case 'deplace':
      return [T('autre cause que le prix : '), T('la courbe se déplace', BLUE)];
    case 'offre':
      return [T('le prix monte : '), T('on produit plus', ORANGE)];
    case 'deplaceS':
      return [T('produire coûte moins : '), T('l’offre va à droite', ORANGE)];
    case 'equilibre':
      return [T('équilibre', GREEN), T(' : demandé = offert')];
    case 'surplus':
      return [T('prix trop haut : '), T('surplus', RED), T(', il baisse')];
    case 'penurie':
      return [T('prix trop bas : '), T('pénurie', RED), T(', il monte')];
    case 'chocD':
      return [T('demande en hausse', BLUE), T(' : prix ↑, quantité ↑')];
    case 'chocS':
      return [T('offre en hausse', ORANGE), T(' : prix ↓, quantité ↑')];
    case 'double':
      return [T('les deux montent : quantité ↑, prix '), T('?', RED)];
    case 'calme':
      return [T('un marché à l’équilibre')];
  }
};

const RecapMarket: React.FC = () => (
  <RecapCard
    title="À retenir : le marché"
    rows={[
      ['Le prix du bien change', 'on glisse sur la courbe', BLUE],
      ['Autre chose change', 'toute la courbe se déplace', ORANGE],
      ['Prix trop haut', 'surplus, le prix baisse', RED],
      ['Prix trop bas', 'pénurie, le prix monte', RED],
      ['Équilibre stable', 'le prix y revient tout seul', GREEN],
    ]}
    formula={[T('équilibre : '), T('demandé', BLUE), T(' = '), T('offert', ORANGE)]}
  />
);

/* ------------------------------------------------------------------ Scène */

interface Lab {
  scene: number;
  shock: 'D' | 'S';
  p: number;
  done: string[];
}
const LAB0: Lab = { scene: -1, shock: 'D', p: 20, done: [] };
const SHIFT = { D: { s: 25, t: 0 }, S: { s: 0, t: 50 } };

export const MarketStage: React.FC<StageProps<MarketState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<Lab>(LAB0);
  const L = lab.scene === sceneIndex ? lab : LAB0;
  const isLab = state.mode === 'lab';
  const sh = SHIFT[L.shock];
  const star = pStar(sh.s, sh.t);
  const hit = L.p === star;
  const ok = L.done.length === 2;
  useEffect(() => {
    if (isLab && ok && markDone()) onInteractiveDone();
  }, [isLab, ok, markDone, onInteractiveDone]);

  const slide = (_: string, v: number) => setLab({ ...L, scene: sceneIndex, p: v, done: v === star && !L.done.includes(L.shock) ? [...L.done, L.shock] : L.done });
  const press = (key: string) => {
    if (key !== L.shock) setLab({ ...L, scene: sceneIndex, shock: key as 'D' | 'S', p: 20 });
  };
  const gapNow = qs(L.p, sh.t) - qd(L.p, sh.s);
  const controls = interactive && isLab && (
    <LabPanel
      fill={fill}
      title="Un choc arrive : trouve le nouveau prix d’équilibre"
      buttons={[
        { key: 'D', label: 'La demande monte', active: L.shock === 'D' },
        { key: 'S', label: 'L’offre monte', active: L.shock === 'S' },
      ]}
      onButton={press}
      sliders={[{ key: 'p', name: 'Prix', value: L.p, min: 5, max: 35, step: 1, unit: '', tone: 'blue', aria: 'Prix du marché' }]}
      onSlide={slide}
      result={`Demandé : ${qd(L.p, sh.s)}, offert : ${qs(L.p, sh.t)}`}
      hint={
        ok
          ? 'Bravo ! Demande en hausse : prix plus haut. Offre en hausse : prix plus bas.'
          : hit
            ? 'C’est l’équilibre. Essaie maintenant l’autre choc.'
            : gapNow < 0
              ? 'Il en manque : dans quel sens le prix va-t-il bouger ?'
              : 'Il y a des invendus : dans quel sens le prix va-t-il bouger ?'
      }
    />
  );

  return (
    <StageShell label="Offre, demande et équilibre" fill={fill} still={still} bg="#E2E8F0" controls={controls} controlsHost={controlsHost} overlay={state.overlay === 'recap' ? <RecapMarket /> : undefined}>
      {state.mode !== 'lab' && <Market {...picture(state.mode, e, still)} />}
      {isLab && <Market p={L.p} s={sh.s} t={sh.t} gap ghostD={L.shock === 'D'} ghostS={L.shock === 'S'} old eq={hit} />}
      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};
