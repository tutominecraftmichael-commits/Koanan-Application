/**
 * Décibels et diagramme de Bode (LMD, SRIT L2, filtrage, chapitre 2, mini-leçon 4). Fait avec le kit partagé.
 * Tout est calculé : gain G = 1 / √(1 + x²) et phase − arctan x, avec x = f / fc (passe-bas RC du premier ordre).
 *  - db : l'échelle verticale des décibels, avec les amplitudes d'entrée et de sortie ;
 *  - chain : deux étages en cascade, les décibels s'additionnent ;
 *  - log : une règle ordinaire, puis une règle logarithmique (une décade = toujours la même largeur) ;
 *  - bode : à gauche les deux signaux à la fréquence du curseur, à droite la courbe qui se trace ;
 *  - lab : l'élève règle la fréquence (en décades) et cherche fc, puis une décade au-dessus.
 */
import React, { useEffect, useState } from 'react';
import type { StageProps } from '../types';
import { Arrow, LabPanel, RecapCard, StageShell, Tag, TopCard } from '../parts/kit';
import { COL, T, fmt, ramp, textW, useSceneClock, type Part } from '../parts/kitBase';

type CardKey = 'db' | 'moins3' | 'cascade' | 'puissance' | 'decade' | 'plateau' | 'pente' | 'coupure' | 'phase';

export interface BodeState {
  mode: 'db' | 'chain' | 'power' | 'log' | 'bode' | 'lab';
  /** db : les repères qu'on fait défiler. */
  marks?: 'tous' | 'moins3';
  /** bode : ce qu'on trace. */
  draw?: 'sweep' | 'plateau' | 'pente' | 'coupure' | 'full' | 'phase';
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

const dB = (g: number) => 20 * Math.log10(g);
const signed = (v: number, d = 0) => `${v > 0.04 ? '+ ' : v < -0.04 ? '− ' : ''}${fmt(Math.abs(v), d)} dB`;

/** Sinusoïde qui défile : n périodes sur la largeur, amplitude a (px), retard phi (rad). */
const Wave: React.FC<{ x: number; y: number; w: number; a: number; n: number; e: number; phi?: number; c: string; sw?: number }> = ({ x, y, w, a, n, e, phi = 0, c, sw = 2.4 }) => {
  let d = '';
  for (let i = 0; i <= 80; i++) d += `${i ? 'L' : 'M'}${(x + (w * i) / 80).toFixed(1)} ${(y - a * Math.sin((2 * Math.PI * n * i) / 80 - e * 3 + phi)).toFixed(1)}`;
  return <path d={d} fill="none" stroke={c} strokeWidth={sw} strokeLinejoin="round" />;
};

/* ------------------------------------------------------------------ L'échelle des décibels */

const MARKS: { g: number; name: string; db: string }[] = [
  { g: 1, name: 'inchangé', db: '0 dB' },
  { g: 2, name: '× 2', db: '+ 6 dB' },
  { g: 10, name: '× 10', db: '+ 20 dB' },
  { g: 1 / Math.SQRT2, name: '÷ √2', db: '− 3 dB' },
  { g: 0.1, name: '÷ 10', db: '− 20 dB' },
];
const STEP = 3.6;
const DbScale: React.FC<{ e: number; still?: boolean; only3?: boolean }> = ({ e, still, only3 }) => {
  const k = only3 ? 3 : still ? 1 : Math.min(MARKS.length - 1, Math.floor((e % (MARKS.length * STEP)) / STEP));
  const m = MARKS[k];
  const y = (v: number) => 145 - v * 3.7;
  // l'entrée garde sa taille ; la sortie est G fois plus grande (réduite à l'échelle quand G = 10)
  const base = m.g > 2 ? 5 : m.g < 0.2 ? 40 : 22;
  return (
    <g>
      <Panel />
      <line x1={318} y1={62} x2={318} y2={228} stroke={INK} strokeWidth={2} />
      {MARKS.map((q, i) => (
        <g key={q.db} opacity={i === k ? 1 : 0.35}>
          <line x1={312} y1={y(dB(q.g))} x2={324} y2={y(dB(q.g))} stroke={INK} strokeWidth={1.8} />
          <Txt x={330} y={y(dB(q.g)) + 4 + (q.db === '− 3 dB' ? 4 : 0) + (q.db === '0 dB' ? -2 : 0)} t={q.db} fs={11} c={i === k ? (q.g > 1 ? GREEN : q.g < 1 ? RED : INK) : MUTED} anchor="start" />
        </g>
      ))}
      <path d={`M310 ${y(dB(m.g))} l-10 -6 v12 Z`} fill={ORANGE} />
      <Txt x={66} y={74} t="entrée" fs={10.5} c={BLUE} anchor="start" />
      <Wave x={66} y={104} w={92} a={base} n={2} e={e} c={BLUE} />
      <Txt x={176} y={74} t="sortie" fs={10.5} c={ORANGE} anchor="start" />
      <Wave x={176} y={145} w={104} a={base * m.g} n={2} e={e} c={ORANGE} />
      <line x1={66} y1={145} x2={160} y2={145} stroke="#FFFFFF" strokeWidth={0} />
      <rect x={62} y={166} width={100} height={54} rx={9} fill="#F1F5F9" />
      <Txt x={112} y={184} t="amplitude" fs={10} c={MUTED} />
      <Txt x={112} y={206} t={m.name} fs={15} c={ORANGE} />
    </g>
  );
};

/* ------------------------------------------------------------------ Cascade, puissance */

const Box: React.FC<{ x: number; y: number; w: number; t: string; db: string; c: string }> = ({ x, y, w, t, db, c }) => (
  <g>
    <rect x={x} y={y - 24} width={w} height={48} rx={9} fill="#FFFFFF" stroke={c} strokeWidth={2.2} />
    <Txt x={x + w / 2} y={y - 5} t={t} fs={10.4} c={INK} />
    <Txt x={x + w / 2} y={y + 14} t={db} fs={13.5} c={c} />
  </g>
);

const Chain: React.FC<{ e: number }> = ({ e }) => (
  <g>
    <Panel />
    <line x1={50} y1={108} x2={352} y2={108} stroke="#475569" strokeWidth={2.2} />
    <Wave x={28} y={108} w={52} a={3} n={2} e={e} c={BLUE} />
    <Box x={92} y={108} w={82} t="amplificateur" db="+ 40 dB" c={GREEN} />
    <rect x={180} y={74} width={42} height={68} fill="#FFFFFF" />
    <Wave x={181} y={108} w={40} a={30} n={1.6} e={e} c={GREEN} />
    <Box x={228} y={108} w={74} t="câble" db="− 12 dB" c={RED} />
    <rect x={308} y={86} width={52} height={44} fill="#FFFFFF" />
    <Wave x={308} y={108} w={52} a={7.5} n={2} e={e} c={ORANGE} />
    <g opacity={ramp(e, 3, 3.6)}>
      <rect x={82} y={168} width={236} height={42} rx={10} fill="#F0FDF4" stroke={GREEN} strokeWidth={1.2} />
      <Txt x={200} y={194} t="+ 40  −  12  =  + 28 dB" fs={17} c={INK} />
    </g>
    <g opacity={ramp(e, 6, 6.6)}>
      <Txt x={200} y={230} t="les gains se multiplient, les décibels s’additionnent" fs={10.4} c={MUTED} />
    </g>
  </g>
);

const Power: React.FC<{ e: number }> = ({ e }) => (
  <g>
    <Panel />
    {[
      { y: 62, c: BLUE, a: 'TENSION', f: '20 × log(U₂ / U₁)', x: 'dBV : par rapport à 1 volt' },
      { y: 148, c: PURPLE, a: 'PUISSANCE', f: '10 × log(P₂ / P₁)', x: 'dBm : par rapport à 1 milliwatt' },
    ].map((r, k) => (
      <g key={r.a} opacity={ramp(e, 0.3 + k * 3, 0.9 + k * 3)}>
        <rect x={34} y={r.y} width={332} height={76} rx={11} fill="#F8FAFC" stroke={r.c} strokeWidth={1.8} />
        <Txt x={96} y={r.y + 43} t={r.a} fs={12.5} c={r.c} />
        <Txt x={256} y={r.y + 34} t={r.f} fs={17} c={INK} />
        <Txt x={256} y={r.y + 58} t={r.x} fs={10.6} c={MUTED} />
      </g>
    ))}
  </g>
);

/* ------------------------------------------------------------------ L'échelle logarithmique */

const LogRule: React.FC<{ e: number }> = ({ e }) => {
  const X = 48;
  const W = 304;
  const lin = (f: number) => X + (W * f) / 10000;
  const log = (f: number) => X + (W * (Math.log10(f) - 1)) / 3;
  return (
    <g>
      <Panel />
      <Txt x={X} y={72} t="règle ordinaire (en Hz)" fs={10.6} c={MUTED} anchor="start" />
      <line x1={X} y1={98} x2={X + W} y2={98} stroke={INK} strokeWidth={2} />
      {[0, 2000, 4000, 6000, 8000, 10000].map((f) => (
        <g key={f}>
          <line x1={lin(f)} y1={93} x2={lin(f)} y2={103} stroke={INK} strokeWidth={1.4} />
          {f > 0 && <Txt x={lin(f)} y={116} t={f === 10000 ? '10 000' : `${f / 1000} 000`} fs={9.6} c={INK} />}
        </g>
      ))}
      <rect x={lin(10)} y={92} width={lin(1000) - lin(10)} height={12} fill={RED} opacity={0.35} />
      <Txt x={lin(1000) + 4} y={89} t="de 10 à 1 000 Hz : tout est écrasé ici" fs={9.8} c={RED} anchor="start" />
      <g opacity={ramp(e, 3.5, 4.2)}>
        <Txt x={X} y={146} t="règle logarithmique (en Hz)" fs={10.6} c={MUTED} anchor="start" />
        <line x1={X} y1={176} x2={X + W} y2={176} stroke={INK} strokeWidth={2} />
        {[10, 100, 1000, 10000].map((f, k) => (
          <g key={f}>
            {k < 3 && [2, 3, 4, 5, 6, 7, 8, 9].map((m) => <line key={m} x1={log(f * m)} y1={173} x2={log(f * m)} y2={179} stroke="#94A3B8" strokeWidth={1} />)}
            <line x1={log(f)} y1={168} x2={log(f)} y2={184} stroke={INK} strokeWidth={1.8} />
            <Txt x={log(f)} y={198} t={['10', '100', '1 000', '10 000'][k]} fs={10.4} c={INK} />
          </g>
        ))}
        {[0, 1, 2].map((k) => (
          <g key={k} opacity={ramp(e, 5 + k * 1.1, 5.5 + k * 1.1)}>
            <path d={`M${log(10 * 10 ** k) + 3} 206 v7 H${log(100 * 10 ** k) - 3} v-7`} fill="none" stroke={GREEN} strokeWidth={1.8} />
            <Txt x={(log(10 * 10 ** k) + log(100 * 10 ** k)) / 2} y={227} t="× 10 : 1 décade" fs={9.8} c={GREEN} />
          </g>
        ))}
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ Le diagramme de Bode */

const BX = 176; // l'axe des fréquences : de fc/100 à 100 fc
const BW = 198;
const xOf = (u: number) => BX + (BW * (u + 2)) / 4; // u = log10(f / fc)
const gdB = (u: number) => -10 * Math.log10(1 + 10 ** (2 * u));
const phi = (u: number) => (-Math.atan(10 ** u) * 180) / Math.PI;
const fName = (u: number) => {
  const f = 1000 * 10 ** u; // fc = 1 kHz
  const r = f >= 1000 ? f / 1000 : f;
  return `${fmt(r, r < 10 ? 1 : 0).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ${f >= 1000 ? 'kHz' : 'Hz'}`;
};
const plot = (fn: (u: number) => number, a: number, b: number, y: (v: number) => number) => {
  let d = '';
  for (let u = a; u <= b + 1e-6; u += 0.04) d += `${d ? 'L' : 'M'}${xOf(u).toFixed(1)} ${y(fn(u)).toFixed(1)}`;
  return d;
};

const Bode: React.FC<{ u: number; upto: number; draw: NonNullable<BodeState['draw']>; e: number }> = ({ u, upto, draw, e }) => {
  const isPhase = draw === 'phase';
  const y0 = 74;
  const H = 134;
  const y = isPhase ? (v: number) => y0 + (-v / 90) * H : (v: number) => y0 + (-v / 45) * H;
  const ticks = isPhase ? [0, -45, -90] : [0, -20, -40];
  const G = 10 ** (gdB(u) / 20);
  const n = 1 + 2.4 * ((u + 2) / 4) * 1.6;
  const lbl = isPhase ? `${phi(u) < -0.5 ? '− ' : ''}${fmt(Math.abs(phi(u)), 0)}°` : signed(gdB(u), Math.abs(gdB(u)) < 9.95 ? 1 : 0);
  const fn = isPhase ? phi : gdB;
  const asym = draw === 'plateau' || draw === 'pente' || draw === 'coupure' || draw === 'full';
  const lx = Math.max(BX + textW(lbl, 11) / 2 + 9, Math.min(xOf(u), BX + BW - textW(lbl, 11) / 2 - 8));
  return (
    <g>
      <Panel />
      {/* les deux signaux */}
      <Txt x={56} y={70} t="entrée" fs={10.4} c={BLUE} anchor="start" />
      <Wave x={56} y={96} w={78} a={17} n={n} e={e} c={BLUE} />
      <Txt x={56} y={134} t="sortie" fs={10.4} c={ORANGE} anchor="start" />
      {isPhase && <Wave x={56} y={160} w={78} a={17} n={n} e={e} c="#BFDBFE" sw={2} />}
      <Wave x={56} y={160} w={78} a={Math.max(0.4, (isPhase ? 1 : G) * 17)} n={n} e={e} phi={(phi(u) * Math.PI) / 180} c={ORANGE} />
      <rect x={50} y={190} width={90} height={38} rx={8} fill="#F1F5F9" />
      <Txt x={95} y={205} t="fréquence" fs={9.4} c={MUTED} />
      <Txt x={95} y={221} t={fName(u)} fs={12.5} c={INK} />
      {/* les axes */}
      {ticks.map((v) => (
        <g key={v}>
          <line x1={BX} y1={y(v)} x2={BX + BW} y2={y(v)} stroke={v === 0 ? '#94A3B8' : '#E2E8F0'} strokeWidth={1.2} />
          <Txt x={BX - 9} y={y(v) + 3.5} t={v === 0 ? (isPhase ? '0°' : '0 dB') : `− ${-v}${isPhase ? '°' : ''}`} fs={9.6} c={MUTED} anchor="end" />
        </g>
      ))}
      {[-2, -1, 0, 1, 2].map((k) => (
        <g key={k}>
          <line x1={xOf(k)} y1={y0 - 8} x2={xOf(k)} y2={y0 + H} stroke={k === 0 ? GREEN : '#E2E8F0'} strokeWidth={k === 0 ? 1.4 : 1} strokeDasharray={k === 0 ? '4 3' : undefined} />
          <Txt x={xOf(k)} y={y0 + H + 14} t={['fc/100', 'fc/10', 'fc', '10 fc', '100 fc'][k + 2]} fs={9.6} c={k === 0 ? GREEN : MUTED} anchor={k === 2 ? 'end' : k === -2 ? 'start' : 'middle'} />
        </g>
      ))}
      {/* les asymptotes */}
      {asym && <line x1={BX} y1={y(0)} x2={xOf(0)} y2={y(0)} stroke={PURPLE} strokeWidth={draw === 'plateau' ? 3.4 : 2} strokeDasharray={draw === 'plateau' ? undefined : '6 4'} />}
      {(draw === 'pente' || draw === 'coupure' || draw === 'full') && <line x1={xOf(0)} y1={y(0)} x2={xOf(2)} y2={y(-40)} stroke={PURPLE} strokeWidth={draw === 'pente' ? 3.4 : 2} strokeDasharray={draw === 'pente' ? undefined : '6 4'} />}
      {/* la vraie courbe */}
      <path d={plot(fn, -2, upto, y)} fill="none" stroke={ORANGE} strokeWidth={2.8} strokeLinejoin="round" opacity={draw === 'pente' ? 0.55 : 1} />
      {draw === 'pente' && (
        <g className="sp2-fade">
          <path d={`M${xOf(1)} ${y(-20)} H${xOf(2)} V${y(-40)}`} fill="none" stroke={RED} strokeWidth={1.6} strokeDasharray="4 3" />
          <Txt x={(xOf(1) + xOf(2)) / 2} y={y(-20) - 5} t="1 décade" fs={9.8} c={RED} />
          <Txt x={xOf(1.5) - 6} y={y(-36)} t="− 20 dB" fs={10.4} c={RED} anchor="end" />
        </g>
      )}
      {draw === 'coupure' && (
        <g className="sp2-fade">
          <circle cx={xOf(0)} cy={y(0)} r={4} fill={PURPLE} />
          <Arrow x={xOf(0) - 24} y={y(-26)} dx={19} dy={y(-3.01) - y(-26) + 6} color={RED} w={2} />
          <Txt x={xOf(0) - 44} y={y(-26) + 13} t="vraie courbe :" fs={10} c={RED} />
          <Txt x={xOf(0) - 44} y={y(-26) + 26} t="− 3 dB" fs={10.4} c={RED} />
          <Txt x={xOf(0) + 6} y={y(0) - 6} t="asymptotes : 0 dB" fs={9.8} c={PURPLE} anchor="start" />
        </g>
      )}
      {/* le point courant */}
      <circle cx={xOf(u)} cy={y(fn(u))} r={5} fill={ORANGE} stroke="#FFFFFF" strokeWidth={1.8} />
      {(draw === 'sweep' || draw === 'full' || isPhase) && (
        <g>
          <rect x={lx - textW(lbl, 11) / 2 - 5} y={y(fn(u)) + 9} width={textW(lbl, 11) + 10} height={17} rx={5} fill={INK} />
          <Txt x={lx} y={y(fn(u)) + 21.5} t={lbl} fs={11} c="#FFFFFF" />
        </g>
      )}
      {draw === 'plateau' && <Tag x={xOf(-1)} y={y(0) + 28} text="il laisse passer" color={PURPLE} fs={10} />}
    </g>
  );
};

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'db':
      return [T('en décibels : '), T('20 × log G', GREEN)];
    case 'moins3':
      return [T('amplitude ÷ √2 : '), T('− 3 dB', RED)];
    case 'cascade':
      return [T('en cascade, les dB '), T('s’additionnent', GREEN)];
    case 'puissance':
      return [T('tension : 20 log', BLUE), T('   |   '), T('puissance : 10 log', PURPLE)];
    case 'decade':
      return [T('une décade', GREEN), T(' = fréquence × 10')];
    case 'plateau':
      return [T('loin sous fc : '), T('0 dB', PURPLE)];
    case 'pente':
      return [T('loin au-dessus : '), T('− 20 dB par décade', RED)];
    case 'coupure':
      return [T('à fc, la vraie courbe vaut '), T('− 3 dB', RED)];
    case 'phase':
      return [T('phase : 0°, '), T('− 45° à fc', ORANGE), T(', puis − 90°')];
  }
};

const RecapBode: React.FC = () => (
  <RecapCard
    title="À retenir : décibels et Bode"
    rows={[
      ['Repères', '× 10 : + 20 dB ; × 2 : + 6 dB', GREEN],
      ['En cascade', 'les décibels s’additionnent', BLUE],
      ['Sous fc', 'plateau à 0 dB, phase 0°', PURPLE],
      ['À fc', '− 3 dB, phase − 45°', RED],
      ['Au-dessus de fc', '− 20 dB par décade, vers − 90°', ORANGE],
    ]}
    formula={[T('GdB = 20 × log G', GREEN)]}
  />
);

/* ------------------------------------------------------------------ Scène */

interface Lab {
  scene: number;
  u: number;
  seen: string[];
}
const LAB0: Lab = { scene: -1, u: -2, seen: [] };

export const BodeStage: React.FC<StageProps<BodeState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<Lab>(LAB0);
  const L = lab.scene === sceneIndex ? lab : LAB0;
  const isLab = state.mode === 'lab';

  /* -------- le balayage : 10 s de fc/100 à 100 fc, puis 3 s d'arrêt -------- */
  const c = still ? 6 : e % 13;
  const sweep = -2 + 4 * ramp(c, 0.4, 10.4);
  const draw = state.draw ?? 'full';
  let u = sweep;
  if (draw === 'plateau') u = still ? -1.2 : -2 + 1.3 * (0.5 - 0.5 * Math.cos((e * 2 * Math.PI) / 7));
  if (draw === 'pente') u = still ? 1.5 : 0.8 + 1.2 * (0.5 - 0.5 * Math.cos((e * 2 * Math.PI) / 7));
  if (draw === 'coupure') u = 0;
  const upto = draw === 'sweep' || draw === 'phase' ? u : 2;

  const ok = L.seen.length === 3;
  useEffect(() => {
    if (isLab && ok && markDone()) onInteractiveDone();
  }, [isLab, ok, markDone, onInteractiveDone]);
  const slide = (_: string, v: number) => {
    const n = v / 10;
    const seen = [...L.seen];
    if (n <= -1 && !seen.includes('bas')) seen.push('bas');
    if (Math.abs(n) < 0.05 && !seen.includes('fc')) seen.push('fc');
    if (Math.abs(n - 1) < 0.05 && seen.includes('fc') && !seen.includes('dec')) seen.push('dec');
    setLab({ scene: sceneIndex, u: n, seen });
  };
  const controls = interactive && isLab && (
    <LabPanel
      fill={fill}
      title="Règle la fréquence du signal d’entrée"
      sliders={[{ key: 'u', name: 'Curseur', value: Math.round(L.u * 10), min: -20, max: 20, step: 1, unit: '', tone: 'orange', aria: 'Fréquence du signal', label: `f = ${fName(L.u)}` }]}
      onSlide={slide}
      result={`Gain ${signed(gdB(L.u), 1)}, phase ${fmt(phi(L.u), 0).replace('-', '− ')}°`}
      hint={
        ok
          ? 'Bravo ! À fc : − 3 dB. Une décade plus haut : − 20 dB.'
          : L.seen.includes('fc')
            ? 'Tu es passé par fc. Maintenant, va exactement une décade plus haut.'
            : L.seen.includes('bas')
              ? 'Ici, tout passe. Cherche maintenant la fréquence où le gain vaut − 3 dB.'
              : 'Commence par une fréquence très basse, puis cherche la coupure.'
      }
    />
  );

  return (
    <StageShell label="Décibels et diagramme de Bode" fill={fill} still={still} bg="#E2E8F0" controls={controls} controlsHost={controlsHost} overlay={state.overlay === 'recap' ? <RecapBode /> : undefined}>
      {state.mode === 'db' && <DbScale e={e} still={still} only3={state.marks === 'moins3'} />}
      {state.mode === 'chain' && <Chain e={e} />}
      {state.mode === 'power' && <Power e={e} />}
      {state.mode === 'log' && <LogRule e={e} />}
      {state.mode === 'bode' && <Bode u={u} upto={upto} draw={draw} e={e} />}
      {isLab && <Bode u={L.u} upto={L.u} draw="full" e={e} />}
      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};
