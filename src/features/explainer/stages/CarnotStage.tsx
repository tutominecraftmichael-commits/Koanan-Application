/**
 * Machines dithermes et cycle de Carnot (LMD, SRIT L2, thermodynamique, chapitre 4, mini-leçon 2). Fait avec le kit
 * partagé.
 *  - machine : deux sources, une machine, des flèches dont l'épaisseur suit l'énergie (moteur, réfrigérateur, pompe à
 *    chaleur) ;
 *  - cycle : à gauche le diagramme (V, P), à droite le piston qui fait la même chose au même moment. Gaz parfait
 *    monoatomique (γ = 5/3), T₁ / T₂ = 1,6 : les quatre courbes sont calculées ;
 *  - celsius, theorem : le piège des degrés, la limite que personne ne dépasse ;
 *  - lab : l'élève règle les deux températures d'un moteur idéal.
 */
import React, { useEffect, useState } from 'react';
import type { StageProps } from '../types';
import { LabPanel, RecapCard, StageShell, TopCard } from '../parts/kit';
import { COL, T, fmt, ramp, useSceneClock, type Part } from '../parts/kitBase';

type CardKey = 'moteur' | 'rendement' | 'e1' | 'e2' | 'e3' | 'e4' | 'aire' | 'celsius' | 'theoreme' | 'frigo' | 'pac';

export interface CarnotState {
  mode: 'machine' | 'cycle' | 'celsius' | 'theorem' | 'lab';
  kind?: 'moteur' | 'frigo' | 'pac';
  /** moteur : montre le calcul du rendement. */
  calc?: boolean;
  /** cycle : une seule étape rejouée (1 à 4), ou 0 = le cycle entier. */
  step?: 0 | 1 | 2 | 3 | 4;
  area?: boolean;
  card?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, purple: PURPLE, red: RED, ink: INK, muted: MUTED } = COL;

const Panel: React.FC = () => <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />;
const Txt: React.FC<{ x: number; y: number; t: string; fs?: number; c?: string; anchor?: 'start' | 'middle' | 'end' }> = ({ x, y, t, fs = 10, c = INK, anchor = 'middle' }) => (
  <text x={x} y={y} fontSize={fs} fontWeight={900} fill={c} textAnchor={anchor} style={{ whiteSpace: 'pre' }}>
    {t}
  </text>
);

/* ------------------------------------------------------------------ Les trois machines */

/** Flux d'énergie : une bande dont l'épaisseur suit l'énergie, avec des points qui avancent. */
const Flow: React.FC<{ x1: number; y1: number; x2: number; y2: number; w: number; c: string; e: number }> = ({ x1, y1, x2, y2, w, c, e }) => {
  const L = Math.hypot(x2 - x1, y2 - y1);
  const ux = (x2 - x1) / L;
  const uy = (y2 - y1) / L;
  const h = Math.min(16, 8 + w * 0.35);
  const bx = x2 - ux * h;
  const by = y2 - uy * h;
  const s = w / 2 + 5;
  if (w < 0.6) return null;
  return (
    <g>
      <line x1={x1} y1={y1} x2={bx} y2={by} stroke={c} strokeWidth={w} opacity={0.85} />
      <path d={`M${x2} ${y2} L${bx - uy * s} ${by + ux * s} L${bx + uy * s} ${by - ux * s} Z`} fill={c} opacity={0.95} />
      {[0, 1, 2].map((k) => {
        const u = ((e * 0.55 + k / 3) % 1) * (L - h);
        return <circle key={k} cx={x1 + ux * u} cy={y1 + uy * u} r={Math.min(3, w * 0.3)} fill="#FFFFFF" />;
      })}
    </g>
  );
};

const Machine: React.FC<{ kind: 'moteur' | 'frigo' | 'pac'; q1: number; q2: number; w: number; unit: string; e: number; calc?: boolean; t1?: string; t2?: string }> = ({ kind, q1, q2, w, unit, e, calc, t1, t2 }) => {
  const M = 150;
  const CY = 146;
  const px = (v: number) => (v / q1) * 32;
  const engine = kind === 'moteur';
  const n = (v: number) => `${fmt(v, 0).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ${unit}`;
  return (
    <g>
      <Panel />
      <rect x={M - 82} y={57} width={164} height={26} rx={7} fill={RED} />
      <Txt x={M} y={74.5} t={`source chaude ${t1 ?? 'T₁'}`} fs={11.5} c="#FFFFFF" />
      <rect x={M - 82} y={208} width={164} height={26} rx={7} fill={BLUE} />
      <Txt x={M} y={225.5} t={`source froide ${t2 ?? 'T₂'}`} fs={11.5} c="#FFFFFF" />
      {engine ? (
        <>
          <Flow x1={M} y1={83} x2={M} y2={124} w={px(q1)} c={RED} e={e} />
          <Flow x1={M} y1={168} x2={M} y2={207} w={px(q2)} c={BLUE} e={e} />
          <Flow x1={M + 22} y1={CY} x2={M + 76} y2={CY} w={px(w)} c={GREEN} e={e} />
        </>
      ) : (
        <>
          <Flow x1={M} y1={124} x2={M} y2={84} w={px(q1)} c={RED} e={e} />
          <Flow x1={M} y1={208} x2={M} y2={168} w={px(q2)} c={BLUE} e={e} />
          <Flow x1={M + 78} y1={CY} x2={M + 24} y2={CY} w={px(w)} c={GREEN} e={e} />
        </>
      )}
      <circle cx={M} cy={CY} r={24} fill="#F8FAFC" stroke={INK} strokeWidth={2.2} />
      <g transform={`rotate(${(engine ? 1 : -1) * e * 90} ${M} ${CY})`}>
        {[0, 60, 120].map((a) => (
          <line key={a} x1={M - 16 * Math.cos((a * Math.PI) / 180)} y1={CY - 16 * Math.sin((a * Math.PI) / 180)} x2={M + 16 * Math.cos((a * Math.PI) / 180)} y2={CY + 16 * Math.sin((a * Math.PI) / 180)} stroke={MUTED} strokeWidth={2.4} strokeLinecap="round" />
        ))}
        <circle cx={M} cy={CY} r={5} fill={INK} />
      </g>
      <Txt x={M - 24} y={107} t={`Q₁ : ${n(q1)}`} fs={10.6} c={RED} anchor="end" />
      <Txt x={M - 24} y={194} t={`Q₂ : ${n(q2)}`} fs={10.6} c={BLUE} anchor="end" />
      <Txt x={M + 58} y={CY + 26} t={`W : ${n(w)}`} fs={10.6} c={GREEN} />
      {/* le panneau de droite */}
      {engine ? (
        <g opacity={calc ? ramp(e, 1.2, 1.8) : 1}>
          <rect x={256} y={92} width={126} height={86} rx={10} fill="#F0FDF4" stroke={GREEN} strokeWidth={1.3} />
          {calc ? (
            <>
              <Txt x={319} y={111} t="rendement" fs={10.4} c={MUTED} />
              <Txt x={319} y={131} t="η = W / Q₁" fs={14} c={GREEN} />
              <Txt x={319} y={164} t={`${fmt((100 * w) / q1, 0)} %`} fs={23} c={INK} />
            </>
          ) : (
            <>
              <Txt x={319} y={122} t="travail récupéré" fs={11} c={GREEN} />
              <Txt x={319} y={142} t="= chaleur reçue" fs={11} c={RED} />
              <Txt x={319} y={160} t="− chaleur rejetée" fs={11} c={BLUE} />
            </>
          )}
        </g>
      ) : (
        <g>
          <rect x={256} y={88} width={126} height={96} rx={10} fill={kind === 'frigo' ? '#EFF6FF' : '#FEF2F2'} stroke={kind === 'frigo' ? BLUE : RED} strokeWidth={1.3} />
          <Txt x={319} y={107} t="efficacité" fs={10.4} c={MUTED} />
          <Txt x={319} y={128} t={kind === 'frigo' ? 'e = Q₂ / W' : 'e = Q₁ / W'} fs={14} c={kind === 'frigo' ? BLUE : RED} />
          <Txt x={319} y={150} t={fmt((kind === 'frigo' ? q2 : q1) / w, 1)} fs={19} c={INK} />
          <Txt x={319} y={173} t={kind === 'frigo' ? 'on veut du froid' : 'on veut du chaud'} fs={10.4} c={MUTED} />
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Le cycle de Carnot */

const TH = 1.6; // T1 (T2 = 1)
const GA = 5 / 3;
const V1 = 1;
const V2 = 1.9;
const RA = TH ** (1 / (GA - 1));
const V3 = V2 * RA;
const V4 = V1 * RA;
/** État du gaz à l'étape k (0 à 3), avancement u (0 à 1). */
const gas = (k: number, u: number): { v: number; t: number } => {
  const [a, b] = [
    [V1, V2],
    [V2, V3],
    [V3, V4],
    [V4, V1],
  ][k];
  const v = a + (b - a) * u;
  const t = k === 0 ? TH : k === 2 ? 1 : k === 1 ? TH * (V2 / v) ** (GA - 1) : (V4 / v) ** (GA - 1);
  return { v, t };
};
const gx = (v: number) => 66 + (v - 0.7) * 45;
const gy = (p: number) => 218 - p * 92;
const seg = (k: number, u1 = 1) => {
  let d = '';
  for (let i = 0; i <= 30; i++) {
    const s = gas(k, (u1 * i) / 30);
    d += `${i ? 'L' : 'M'}${gx(s.v).toFixed(1)} ${gy(s.t / s.v).toFixed(1)}`;
  }
  return d;
};
const SEG_C = [RED, ORANGE, BLUE, PURPLE];
const mix = (t: number) => {
  // couleur du gaz : bleu clair à T2, rouge clair à T1
  const u = Math.min(1, Math.max(0, (t - 1) / (TH - 1)));
  const c = [
    [147, 197, 253],
    [252, 165, 165],
  ];
  return `rgb(${[0, 1, 2].map((i) => Math.round(c[0][i] + (c[1][i] - c[0][i]) * u)).join(',')})`;
};

const Cycle: React.FC<{ k: number; u: number; only: boolean; area: boolean; e: number }> = ({ k, u, only, area, e }) => {
  const s = gas(k, u);
  const px = gx(s.v);
  const py = gy(s.t / s.v);
  const top = 190 - s.v * 26; // face basse du piston
  const heat = k === 0 ? 1 : k === 2 ? -1 : 0;
  const up = k < 2;
  const closed = `${seg(0)} ${seg(1).replace('M', 'L')} ${seg(2).replace('M', 'L')} ${seg(3).replace('M', 'L')} Z`;
  return (
    <g>
      <Panel />
      {/* le diagramme (V, P) */}
      <path d="M58 60 V222 H226" fill="none" stroke={INK} strokeWidth={1.8} />
      <Txt x={96} y={66} t="pression P" fs={9.8} c={MUTED} anchor="start" />
      <Txt x={226} y={235} t="volume V" fs={9.8} c={MUTED} anchor="end" />
      {area && <path d={closed} fill={GREEN} fillOpacity={0.22} className="sp2-fade" />}
      {[0, 1, 2, 3].map((j) => (
        <path key={j} d={seg(j)} fill="none" stroke={SEG_C[j]} strokeWidth={only && j === k ? 1.6 : 2.6} opacity={only && j !== k ? 0.22 : only ? 0.35 : 1} />
      ))}
      {only && <path d={seg(k, u)} fill="none" stroke={SEG_C[k]} strokeWidth={3.8} strokeLinecap="round" />}
      {[
        [V1, TH, -8, 2],
        [V2, TH, 9, -5],
        [V3, 1, 7, -6],
        [V4, 1, -7, 13],
      ].map(([v, t, dx, dy], i) => (
        <g key={i}>
          <circle cx={gx(v)} cy={gy(t / v)} r={2.8} fill={INK} />
          <Txt x={gx(v) + dx} y={gy(t / v) + dy} t={String(i + 1)} fs={11} />
        </g>
      ))}
      <Txt x={gx(1.62)} y={gy(TH / 1.35) - 2} t="T₁" fs={11} c={RED} anchor="start" />
      <Txt x={gx(2.55)} y={gy(1 / 2.8) + 21} t="T₂" fs={11} c={BLUE} />
      {area && (
        <g className="sp2-fade">
          <line x1={176} y1={121} x2={gx(2.05)} y2={gy(0.64)} stroke={GREEN} strokeWidth={1.6} />
          <circle cx={gx(2.05)} cy={gy(0.64)} r={2.6} fill={GREEN} />
          <Txt x={198} y={119} t="travail" fs={11.4} c={GREEN} />
        </g>
      )}
      <circle cx={px} cy={py} r={5.6} fill="#FACC15" stroke={INK} strokeWidth={1.8} />
      {/* le piston */}
      <rect x={266} y={top} width={76} height={190 - top} fill={mix(s.t)} />
      {Array.from({ length: 12 }, (_, i) => {
        const sp = 0.8 * Math.sqrt(s.t);
        const fx = Math.abs((((i * 0.7549 + e * sp * (0.35 + (i % 4) * 0.07)) % 2) + 2) % 2 - 1);
        const fy = Math.abs((((i * 0.5698 + e * sp * (0.3 + (i % 3) * 0.09)) % 2) + 2) % 2 - 1);
        return <circle key={i} cx={271 + fx * 66} cy={top + 5 + fy * (180 - top)} r={2.2} fill={INK} opacity={0.55} />;
      })}
      <path d="M264 74 V191 H344 V74" fill="none" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <rect x={267} y={top - 9} width={74} height={9} fill="#64748B" stroke={INK} strokeWidth={1.2} />
      <rect x={300} y={Math.max(56, top - 40)} width={8} height={Math.min(31, top - 9 - 56)} fill="#94A3B8" stroke={INK} strokeWidth={1} />
      <path d={up ? `M356 ${top + 8} V${top - 16} m-5 7 l5 -8 l5 8` : `M356 ${top - 16} V${top + 8} m-5 -7 l5 8 l5 -8`} fill="none" stroke={GREEN} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
      <rect x={284} y={172} width={40} height={15} rx={4} fill="#FFFFFF" opacity={0.85} />
      <Txt x={304} y={183.5} t={k === 0 ? 'T₁' : k === 2 ? 'T₂' : k === 1 ? 'T baisse' : 'T monte'} fs={k % 2 ? 9.2 : 11} c={INK} />
      {/* ce qui touche le cylindre */}
      <rect x={250} y={204} width={108} height={22} rx={5} fill={k === 0 ? RED : k === 2 ? BLUE : '#D6D3D1'} />
      <Txt x={304} y={219} t={k === 0 ? 'source chaude' : k === 2 ? 'source froide' : 'isolé : pas de chaleur'} fs={k % 2 ? 9.2 : 10.6} c={k % 2 ? INK : '#FFFFFF'} />
      {heat !== 0 &&
        [282, 304, 326].map((x, i) => {
          const o = ((e * 0.9 + i * 0.2) % 1) * 5;
          const y = heat > 0 ? 198 - o : 193 + o;
          return <path key={x} d={heat > 0 ? `M${x} ${y} l-5 5.5 h10 Z` : `M${x} ${y + 5.5} l-5 -5.5 h10 Z`} fill={heat > 0 ? RED : BLUE} />;
        })}
    </g>
  );
};

/* ------------------------------------------------------------------ Celsius, théorème */

const Celsius: React.FC<{ e: number }> = ({ e }) => (
  <g>
    <Panel />
    <Txt x={200} y={72} t="source chaude 327 °C, source froide 27 °C" fs={11.4} c={MUTED} />
    <g opacity={ramp(e, 1, 1.6)}>
      <rect x={36} y={84} width={328} height={62} rx={11} fill="#FEF2F2" stroke={RED} strokeWidth={1.6} />
      <Txt x={90} y={112} t="en °C" fs={13} c={RED} />
      <Txt x={90} y={131} t="FAUX" fs={12} c={RED} />
      <Txt x={240} y={121} t="1 − 27 / 327 ≈ 0,92" fs={16} c="#94A3B8" />
      <line x1={152} y1={116} x2={330} y2={116} stroke={RED} strokeWidth={2.4} opacity={ramp(e, 3.5, 4)} />
    </g>
    <g opacity={ramp(e, 5, 5.6)}>
      <rect x={36} y={154} width={328} height={76} rx={11} fill="#F0FDF4" stroke={GREEN} strokeWidth={1.6} />
      <Txt x={90} y={196} t="en kelvins" fs={13} c={GREEN} />
      <Txt x={240} y={179} t="+ 273 : 600 K et 300 K" fs={11.4} c={MUTED} />
      <Txt x={240} y={209} t="1 − 300 / 600 = 0,50" fs={17} c={INK} />
    </g>
  </g>
);

const Theorem: React.FC<{ e: number }> = ({ e }) => {
  const Y = 214;
  const h = (v: number) => v * 1.7;
  const bars: [string, string, number, string][] = [
    ['réversible,', 'à gaz', 62.5, GREEN],
    ['réversible,', 'à vapeur', 62.5, GREEN],
    ['centrale', 'réelle', 40, ORANGE],
  ];
  return (
    <g>
      <Panel />
      <line x1={56} y1={Y} x2={372} y2={Y} stroke={INK} strokeWidth={1.8} />
      {bars.map(([a, b, v, c], k) => {
        const g = ramp(e, 0.4 + k * 1.6, 1.6 + k * 1.6);
        return (
          <g key={k}>
            <rect x={76 + k * 98} y={Y - h(v) * g} width={58} height={h(v) * g} rx={5} fill={c} />
            {g > 0.95 && <Txt x={105 + k * 98} y={Y - h(v) + 19} t={`${fmt(v, 1)} %`} fs={13} c="#FFFFFF" />}
            <Txt x={105 + k * 98} y={Y + 11} t={a} fs={9.6} c={MUTED} />
            <Txt x={105 + k * 98} y={Y + 21} t={b} fs={9.6} c={MUTED} />
          </g>
        );
      })}
      <g opacity={ramp(e, 5.5, 6.1)}>
        <line x1={56} y1={Y - h(62.5)} x2={372} y2={Y - h(62.5)} stroke={RED} strokeWidth={2.2} strokeDasharray="7 4" />
        <Txt x={200} y={Y - h(62.5) - 8} t="limite de Carnot : sources à 800 K et 300 K" fs={11} c={RED} />
        <Txt x={301} y={Y - h(62.5) + 20} t="pertes" fs={10.4} c={MUTED} />
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'moteur':
      return [T('moteur : de la '), T('chaleur', RED), T(' vers du '), T('travail', GREEN)];
    case 'rendement':
      return [T('rendement = '), T('travail', GREEN), T(' / '), T('chaleur reçue', RED)];
    case 'e1':
      return [T('1 → 2 : détente '), T('isotherme à T₁', RED)];
    case 'e2':
      return [T('2 → 3 : détente '), T('adiabatique', ORANGE)];
    case 'e3':
      return [T('3 → 4 : compression '), T('isotherme à T₂', BLUE)];
    case 'e4':
      return [T('4 → 1 : compression '), T('adiabatique', PURPLE)];
    case 'aire':
      return [T('l’aire du cycle = '), T('le travail fourni', GREEN)];
    case 'celsius':
      return [T('η = 1 − T₂ / T₁ : '), T('en kelvins !', RED)];
    case 'theoreme':
      return [T('personne ne dépasse '), T('Carnot', RED)];
    case 'frigo':
      return [T('réfrigérateur : '), T('on paie W', GREEN), T(', on prend '), T('Q₂', BLUE)];
    case 'pac':
      return [T('pompe à chaleur : '), T('on paie W', GREEN), T(', on reçoit '), T('Q₁', RED)];
  }
};

const RecapCarnot: React.FC = () => (
  <RecapCard
    title="À retenir : le cycle de Carnot"
    rows={[
      ['Le cycle', '2 isothermes et 2 adiabatiques', ORANGE],
      ['Moteur', 'η = 1 − T₂ / T₁ au maximum', GREEN],
      ['Réfrigérateur', 'e = T₂ / (T₁ − T₂) au maximum', BLUE],
      ['Pompe à chaleur', 'e = T₁ / (T₁ − T₂) au maximum', RED],
      ['Machine réelle', 'toujours en dessous', PURPLE],
    ]}
    formula={[T('températures en kelvins', RED)]}
  />
);

/* ------------------------------------------------------------------ Scène */

interface Lab {
  scene: number;
  t1: number;
  t2: number;
  seen: string[];
}
const LAB0: Lab = { scene: -1, t1: 500, t2: 350, seen: [] };
const DUR = 3.4; // durée d'une étape (s)

export const CarnotStage: React.FC<StageProps<CarnotState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<Lab>(LAB0);
  const L = lab.scene === sceneIndex ? lab : LAB0;
  const isLab = state.mode === 'lab';

  /* -------- le cycle -------- */
  const only = !!state.step;
  let k = (state.step ?? 1) - 1;
  let u: number;
  if (only) {
    const c = still ? 2 : e % (DUR + 1.6);
    u = ramp(c, 0.5, DUR + 0.5);
  } else {
    const c = still ? 1.5 : e % (4 * DUR);
    k = Math.floor(c / DUR);
    u = (c % DUR) / DUR;
  }

  const eta = 1 - L.t2 / L.t1;
  const ok = L.seen.length === 2;
  useEffect(() => {
    if (isLab && ok && markDone()) onInteractiveDone();
  }, [isLab, ok, markDone, onInteractiveDone]);
  const slide = (key: string, v: number) => {
    const n = { ...L, scene: sceneIndex, [key]: v } as Lab;
    const et = 1 - n.t2 / n.t1;
    const seen = [...L.seen];
    if (et >= 0.6 && !seen.includes('haut')) seen.push('haut');
    if (et <= 0.15 && !seen.includes('bas')) seen.push('bas');
    setLab({ ...n, seen });
  };
  const controls = interactive && isLab && (
    <LabPanel
      fill={fill}
      title="Règle les deux sources du moteur idéal"
      sliders={[
        { key: 't1', name: 'T₁', value: L.t1, min: 450, max: 1000, step: 50, unit: 'K', tone: 'orange', aria: 'Température de la source chaude' },
        { key: 't2', name: 'T₂', value: L.t2, min: 250, max: 400, step: 10, unit: 'K', tone: 'blue', aria: 'Température de la source froide' },
      ]}
      onSlide={slide}
      result={`Rendement maximal : 1 − ${L.t2} / ${L.t1} = ${fmt(eta, 2)}`}
      hint={
        ok
          ? 'Bravo ! Plus l’écart entre les sources est grand, plus on récupère de travail.'
          : L.seen.includes('haut')
            ? 'Bien. Maintenant, fais-le tomber à 15 % ou moins.'
            : L.seen.includes('bas')
              ? 'Bien. Maintenant, fais-le monter à 60 % ou plus.'
              : 'Fais monter le rendement à 60 % ou plus, puis fais-le tomber à 15 % ou moins.'
      }
    />
  );

  return (
    <StageShell label="Le cycle de Carnot" fill={fill} still={still} bg="#E2E8F0" controls={controls} controlsHost={controlsHost} overlay={state.overlay === 'recap' ? <RecapCarnot /> : undefined}>
      {state.mode === 'machine' &&
        (state.kind === 'frigo' || state.kind === 'pac' ? (
          <Machine kind={state.kind} q1={750} q2={650} w={100} unit="J" e={still ? 1 : e} />
        ) : (
          <Machine kind="moteur" q1={1000} q2={600} w={400} unit="MJ" e={still ? 5 : e} calc={state.calc} />
        ))}
      {state.mode === 'cycle' && <Cycle k={k} u={u} only={only} area={!!state.area} e={still ? 1 : e} />}
      {state.mode === 'celsius' && <Celsius e={e} />}
      {state.mode === 'theorem' && <Theorem e={e} />}
      {isLab && <Machine kind="moteur" q1={1000} q2={1000 * (1 - eta)} w={1000 * eta} unit="J" e={still ? 5 : e} calc t1={`${L.t1} K`} t2={`${L.t2} K`} />}
      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};
