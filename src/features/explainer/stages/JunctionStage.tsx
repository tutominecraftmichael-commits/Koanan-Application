/**
 * Formation de la jonction PN (LMD, SRIT L1, physique des dispositifs électroniques, chapitre 3, mini-leçon 1). Fait
 * avec le kit partagé.
 * Code des dessins, le même partout : CARRÉ = ion fixe (bleu « − » côté P, rouge « + » côté N), ROND = porteur mobile
 * (trou = cercle blanc bordé de rouge, électron = disque bleu). Un ion « découvert » (son porteur est parti) devient
 * plein.
 *  - xtal : le cristal. Une paroi fictive s'ouvre, trous et électrons des trois colonnes voisines de la jonction
 *    diffusent, se rejoignent à la jonction et se recombinent : une paire recombinée = un ion − et un ion + découverts ;
 *  - barrier : le potentiel V(x), plus haut côté N ; les trous de P montent et redescendent ;
 *  - calc : V0 de l'exemple du cours ; volt : le voltmètre qui lit zéro ;
 *  - bands : les niveaux de Fermi s'alignent, les bandes se courbent de qV0 ;
 *  - profile / lab : ρ(x) et |E(x)| calculés (silicium, 300 K) ; les deux rectangles de ρ ont la même aire.
 */
import React, { useEffect, useState } from 'react';
import type { StageProps } from '../types';
import { Arrow, LabPanel, RecapCard, StageShell, Tag, TopCard, VecName } from '../parts/kit';
import { COL, T, fmt, ramp, useSceneClock, type Part } from '../parts/kitBase';

type CardKey =
  | 'regions'
  | 'neutre'
  | 'diffusion'
  | 'zce'
  | 'signes'
  | 'champ'
  | 'equilibre'
  | 'barriere'
  | 'calcul'
  | 'voltmetre'
  | 'fermi'
  | 'neutralite'
  | 'triangle';

export interface JunctionState {
  mode: 'xtal' | 'barrier' | 'calc' | 'volt' | 'bands' | 'profile' | 'lab';
  /** xtal : paroi fermée, diffusion rejouée en boucle, ou zone déjà formée. */
  run?: 'wall' | 'diffuse' | 'done';
  focus?: 'ions' | 'zce' | 'signs' | 'force' | 'equil';
  /** bands : avant le contact, le passage en boucle, ou après. */
  bands?: 'before' | 'join' | 'after';
  /** profile : dopages (× 10¹⁶ cm⁻³) et ce qu'on montre. */
  na?: number;
  nd?: number;
  showE?: boolean;
  card?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, purple: PURPLE, red: RED, ink: INK, amber: AMBER, muted: MUTED } = COL;
const XJ = 200;

/* ------------------------------------------------------------------ Petites briques */

/** Texte avec indices : « V_0 = U_T » → V₀, Uᴛ (l'indice va jusqu'au premier caractère qui n'est ni lettre ni chiffre). */
const Tx: React.FC<{ x: number; y: number; t: string; fs?: number; c?: string; anchor?: 'start' | 'middle' | 'end' }> = ({ x, y, t, fs = 10, c = INK, anchor = 'middle' }) => {
  const parts = t.split(/_([A-Za-z0-9]+)/);
  return (
    <text x={x} y={y} fontSize={fs} fontWeight={900} fill={c} textAnchor={anchor} style={{ whiteSpace: 'pre' }}>
      {parts.map((p, k) =>
        k % 2 ? (
          <tspan key={k} fontSize={fs * 0.72} dy={fs * 0.25}>
            {p}
          </tspan>
        ) : (
          <tspan key={k} dy={k ? -fs * 0.25 : 0}>
            {p}
          </tspan>
        ),
      )}
    </text>
  );
};

const Panel: React.FC = () => <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />;

const Ion: React.FC<{ x: number; y: number; plus: boolean; bare: boolean; s?: number }> = ({ x, y, plus, bare, s = 9 }) => {
  const c = plus ? RED : BLUE;
  return (
    <g>
      <rect x={x - s / 2} y={y - s / 2} width={s} height={s} rx={1.6} fill={bare ? c : plus ? '#FEE2E2' : '#DBEAFE'} stroke={c} strokeWidth={bare ? 0 : 0.8} opacity={bare ? 1 : 0.75} />
      <path d={`M${x - s * 0.27} ${y} H${x + s * 0.27}${plus ? ` M${x} ${y - s * 0.27} V${y + s * 0.27}` : ''}`} stroke={bare ? '#FFFFFF' : c} strokeWidth={1.4} strokeLinecap="round" />
    </g>
  );
};
const Hole: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 3.4 }) => <circle cx={x} cy={y} r={r} fill="#FFFFFF" stroke={RED} strokeWidth={r > 4 ? 2.4 : 1.7} />;
const Elec: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 3.6 }) => <circle cx={x} cy={y} r={r} fill={BLUE} stroke="#FFFFFF" strokeWidth={0.8} />;

const Legend: React.FC = () => (
  <g>
    <Hole x={62} y={228} r={4.2} />
    <Tx x={70} y={231.5} t="trou" fs={9.4} c={MUTED} anchor="start" />
    <Elec x={112} y={228} r={4.2} />
    <Tx x={120} y={231.5} t="électron" fs={9.4} c={MUTED} anchor="start" />
    <Ion x={186} y={228} plus={false} bare />
    <Tx x={194} y={231.5} t="ion fixe négatif" fs={9.4} c={MUTED} anchor="start" />
    <Ion x={286} y={228} plus bare />
    <Tx x={294} y={231.5} t="ion fixe positif" fs={9.4} c={MUTED} anchor="start" />
  </g>
);

/* ------------------------------------------------------------------ Le cristal */

const COLS = 10;
const ROWS = 6;
const DX = 16.5;
const DEP = 3; // colonnes vidées de chaque côté
const XW = 9 + DX * (DEP - 1) + DX / 2; // demi-largeur de la zone dessinée
const T_WALL = 1.2;
const MOVE = 1.2;
const CYCLE = 12;
/** Départ de la paire (colonne k, ligne r). */
const startOf = (k: number, r: number) => T_WALL + 0.3 + k * 1.5 + ((r * 5) % ROWS) * 0.2;
const T_END = startOf(DEP - 1, 1) + MOVE + 0.4;
const colX = (k: number, side: -1 | 1) => XJ + side * (9 + DX * k);
const rowY = (r: number) => 66 + 18 * r;
const jig = (e: number, seed: number) => 1.5 * Math.sin(e * 2.6 + seed * 1.7);

/** t : temps de la diffusion (0 = paroi fermée ; ≥ T_END : zone formée). e : agitation. */
const Crystal: React.FC<{ t: number; e: number; wall: boolean; focus?: JunctionState['focus'] }> = ({ t, e, wall, focus }) => {
  const ions: React.ReactNode[] = [];
  const movers: React.ReactNode[] = [];
  for (let k = 0; k < COLS; k++)
    for (let r = 0; r < ROWS; r++) {
      const y = rowY(r);
      const key = `${k}-${r}`;
      const go = k < DEP ? (t - startOf(k, r)) / MOVE : -1;
      for (const side of [-1, 1] as const) {
        const x = colX(k, side);
        const bare = go > 0.12;
        const dim = focus === 'signs' || focus === 'zce' ? !bare : false;
        ions.push(
          <g key={key + side} opacity={dim ? 0.55 : 1}>
            <Ion x={x - 3} y={y + 2.5} plus={side === 1} bare={bare} />
          </g>,
        );
        if (go >= 1) continue;
        const s = go <= 0 ? 0 : go * go * (3 - 2 * go);
        const px = x + 4.6 + (XJ - side * -2.5 - x - 4.6) * s + jig(e, k * 7 + r * 3 + side) * (1 - s);
        const py = y - 4.4 + jig(e + 1, k * 3 + r * 5 - side) * (1 - s);
        movers.push(side === -1 ? <Hole key={'m' + key + side} x={px} y={py} /> : <Elec key={'m' + key + side} x={px} y={py} />);
      }
      if (go >= 1 && go < 1.35) movers.push(<circle key={'f' + key} cx={XJ} cy={y - 4.4} r={3 + (go - 1) * 24} fill="none" stroke={AMBER} strokeWidth={2} opacity={1 - (go - 1) / 0.35} />);
    }
  return (
    <g>
      <rect x={30} y={56} width={XJ - 30} height={110} fill="#EFF6FF" />
      <rect x={XJ} y={56} width={170} height={110} fill="#FFF1F2" />
      <rect x={30} y={56} width={340} height={110} rx={4} fill="none" stroke="#94A3B8" strokeWidth={1.4} />
      {ions}
      {!wall && <line x1={XJ} y1={56} x2={XJ} y2={166} stroke={MUTED} strokeWidth={1} strokeDasharray="3 3" />}
      {movers}
      {wall && <rect x={XJ - 2.6} y={52} width={5.2} height={118} rx={2} fill={INK} />}
    </g>
  );
};

/* ------------------------------------------------------------------ Le potentiel et sa barrière */

const Y_P = 206;
const Y_N = 122;
/** Forme parabolique (vraie solution de Poisson) : 0 à gauche de la zone, 1 à droite ; u = −1 … 1. */
const sShape = (u: number) => (u <= -1 ? 0 : u >= 1 ? 1 : u < 0 ? (1 + u) ** 2 / 2 : 1 - (1 - u) ** 2 / 2);
const curve = (x0: number, x1: number, y: (x: number) => number) => {
  let d = '';
  for (let x = x0; x <= x1 + 0.01; x += 3) d += `${d ? 'L' : 'M'}${x.toFixed(1)} ${y(x).toFixed(1)}`;
  return d;
};
const vY = (x: number) => Y_P + (Y_N - Y_P) * sShape((x - XJ) / XW);

const Strip: React.FC<{ y: number; h: number; names?: boolean }> = ({ y, h, names }) => (
  <g>
    <rect x={40} y={y} width={XJ - 40} height={h} fill="#EFF6FF" />
    <rect x={XJ} y={y} width={160} height={h} fill="#FFF1F2" />
    {[0, 1, 2].map((k) =>
      [0.28, 0.72].map((f) => (
        <g key={`${k}${f}`}>
          <Ion x={XJ - 9 - k * DX} y={y + h * f} plus={false} bare s={8.4} />
          <Ion x={XJ + 9 + k * DX} y={y + h * f} plus bare s={8.4} />
        </g>
      )),
    )}
    <rect x={40} y={y} width={320} height={h} rx={3} fill="none" stroke="#94A3B8" strokeWidth={1.2} />
    {names && (
      <>
        <Tx x={92} y={y + h / 2 + 4} t="région P" fs={10.5} c={BLUE} />
        <Tx x={308} y={y + h / 2 + 4} t="région N" fs={10.5} c={RED} />
      </>
    )}
  </g>
);

const Barrier: React.FC<{ e: number; still?: boolean }> = ({ e, still }) => (
  <g>
    <Panel />
    <Strip y={58} h={34} names />
    {[-1, 1].map((s) => (
      <line key={s} x1={XJ + s * XW} y1={92} x2={XJ + s * XW} y2={218} stroke="#94A3B8" strokeWidth={1} strokeDasharray="3 3" />
    ))}
    <path d={`${curve(50, 350, vY)} L350 218 L50 218 Z`} fill="#F1F5F9" />
    <path d={curve(50, 350, vY)} fill="none" stroke={PURPLE} strokeWidth={2.8} />
    <Tx x={56} y={110} t="potentiel V" fs={10} c={PURPLE} anchor="start" />
    <line x1={250} y1={Y_P} x2={350} y2={Y_P} stroke={PURPLE} strokeWidth={1} strokeDasharray="4 3" />
    <Arrow x={318} y={Y_P} dx={0} dy={Y_N - Y_P} color={GREEN} w={2.2} />
    <Tx x={326} y={(Y_P + Y_N) / 2 + 5} t="V_0" fs={14} c={GREEN} anchor="start" />
    <Tx x={100} y={232} t="V plus bas" fs={9.6} c={MUTED} />
    <Tx x={300} y={232} t="V plus haut" fs={9.6} c={MUTED} />
    {[0.3, 0.55, 0.8].map((h, k) => {
      // le trou monte jusqu'à la hauteur h de la barrière, puis redescend
      const u = still ? 0.5 : ((e + k * 1.35) % 4) / 4;
      const top = XJ + XW * (h < 0.5 ? Math.sqrt(2 * h) - 1 : 1 - Math.sqrt(2 * (1 - h)));
      const x0 = 58 + k * 14;
      const x = x0 + (top - x0) * Math.sin(Math.PI * u);
      return <Hole key={k} x={x} y={vY(x) - 7} r={5} />;
    })}
  </g>
);

/* ------------------------------------------------------------------ Le calcul de V0, le voltmètre */

const Frac: React.FC<{ x: number; y: number; a: string; b: string; fs?: number; w: number }> = ({ x, y, a, b, fs = 12, w }) => (
  <g>
    <Tx x={x} y={y - 6} t={a} fs={fs} />
    <line x1={x - w / 2} y1={y - 1.5} x2={x + w / 2} y2={y - 1.5} stroke={INK} strokeWidth={1.5} />
    <Tx x={x} y={y + 12} t={b} fs={fs} />
  </g>
);

const Calc: React.FC<{ e: number }> = ({ e }) => {
  const at = (t: number) => ({ opacity: ramp(e, t, t + 0.6) });
  return (
    <g>
      <Panel />
      <rect x={76} y={56} width={248} height={46} rx={10} fill="#F0FDF4" stroke={GREEN} strokeWidth={1.2} />
      <Tx x={170} y={84} t="V_0 = U_T × ln" fs={15} c={GREEN} />
      <Frac x={266} y={82} a="N_A × N_D" b="n_i²" w={62} fs={12.5} />
      <path d="M229 62 Q223 79 229 96 M303 62 Q309 79 303 96" fill="none" stroke={INK} strokeWidth={1.6} />
      <g style={at(1.5)}>
        <Frac x={156} y={126} a="10¹⁷ × 2,25 × 10¹⁵" b="(1,5 × 10¹⁰)²" w={122} fs={11.5} />
        <Tx x={225} y={129} t="=  10¹²" fs={13} anchor="start" c={BLUE} />
      </g>
      <g style={at(6)}>
        <Tx x={200} y={172} t="ln(10¹²) = 12 × ln(10) ≈ 27,6" fs={13} c={ORANGE} />
      </g>
      <g style={at(10)}>
        <rect x={86} y={190} width={228} height={36} rx={9} fill="#EFF6FF" />
        <Tx x={200} y={213} t="V_0 ≈ 0,026 × 27,6 ≈ 0,72 V" fs={14} c={INK} />
      </g>
    </g>
  );
};

const Volt: React.FC<{ e: number }> = ({ e }) => (
  <g>
    <Panel />
    <path d="M40 92 H26 V200 H150 M250 200 H374 V92 H360" fill="none" stroke="#475569" strokeWidth={2.2} strokeLinejoin="round" />
    <Strip y={74} h={36} names />
    {/* contacts métalliques */}
    <rect x={34} y={74} width={8} height={36} fill={AMBER} />
    <rect x={358} y={74} width={8} height={36} fill={AMBER} />
    <Tx x={64} y={126} t="contact métal" fs={9.6} c={AMBER} />
    <Tx x={336} y={126} t="contact métal" fs={9.6} c={AMBER} />
    <Arrow x={XJ - XW} y={122} dx={XW * 2} dy={0} color={GREEN} w={2} />
    <Tx x={XJ} y={138} t="V_0 ≈ 0,72 V" fs={11} c={GREEN} />
    <rect x={150} y={168} width={100} height={58} rx={9} fill={INK} />
    <rect x={160} y={177} width={80} height={27} rx={4} fill="#DCFCE7" />
    <Tx x={XJ} y={197} t="0,00 V" fs={16} c={INK} />
    <Tx x={XJ} y={219} t="voltmètre" fs={10} c="#FFFFFF" />
    <g className="sp2-pulse" opacity={ramp(e, 1, 1.6)}>
      <Tx x={88} y={192} t="V_0 n’est pas lu !" fs={10.5} c={RED} />
    </g>
  </g>
);

/* ------------------------------------------------------------------ Les bandes d'énergie */

const SHIFT = 29; // la moitié de qV0 (px)
const Bands: React.FC<{ p: number }> = ({ p }) => {
  const w = 12 + 38 * p;
  const line = (yP: number, yN: number) => (x: number) => yP + (yN - yP) * sShape((x - XJ) / w);
  const ec = line(100 - SHIFT * p, 100 + SHIFT * p);
  const ev = line(176 - SHIFT * p, 176 + SHIFT * p);
  const fP = 167 - SHIFT * p;
  const fN = 109 + SHIFT * p;
  const apart = p < 0.02;
  return (
    <g>
      <Panel />
      <rect x={52} y={58} width={apart ? 134 : 148} height={164} fill="#EFF6FF" />
      <rect x={apart ? 214 : 200} y={58} width={apart ? 134 : 148} height={164} fill="#FFF1F2" />
      <path d={curve(52, apart ? 186 : 348, ec)} fill="none" stroke={BLUE} strokeWidth={3} />
      <path d={curve(52, apart ? 186 : 348, ev)} fill="none" stroke={RED} strokeWidth={3} />
      {apart && (
        <>
          <path d={curve(214, 348, ec)} fill="none" stroke={BLUE} strokeWidth={3} />
          <path d={curve(214, 348, ev)} fill="none" stroke={RED} strokeWidth={3} />
        </>
      )}
      <line x1={52} y1={fP} x2={apart ? 186 : 200} y2={fP} stroke={GREEN} strokeWidth={2.2} strokeDasharray="6 4" />
      <line x1={apart ? 214 : 200} y1={fN} x2={348} y2={fN} stroke={GREEN} strokeWidth={2.2} strokeDasharray="6 4" />
      <Tx x={62} y={ec(52) - 5} t="E_C" fs={11.5} c={BLUE} anchor="start" />
      <Tx x={62} y={ev(52) + 13} t="E_V" fs={11.5} c={RED} anchor="start" />
      <Tx x={84} y={fP - 4} t="Fermi" fs={10.5} c={GREEN} anchor="start" />
      <Tx x={352} y={ec(348) + 4} t="E_C" fs={11.5} c={BLUE} anchor="start" />
      <Tx x={352} y={ev(348) + 4} t="E_V" fs={11.5} c={RED} anchor="start" />
      <Tx x={262} y={apart ? fN + 13 : fN + 13} t="Fermi" fs={10.5} c={GREEN} anchor="start" />
      <Tx x={apart ? 119 : 100} y={236} t="région P" fs={10.5} c={BLUE} />
      <Tx x={apart ? 281 : 300} y={236} t="région N" fs={10.5} c={RED} />
      {p > 0.97 && (
        <g className="sp2-fade">
          <line x1={250} y1={ec(52)} x2={338} y2={ec(52)} stroke={BLUE} strokeWidth={1} strokeDasharray="3 3" />
          <Arrow x={300} y={ec(348) - 1} dx={0} dy={ec(52) - ec(348) + 2} color={PURPLE} w={2.2} />
          <Tx x={307} y={105} t="q V_0" fs={13} c={PURPLE} anchor="start" />
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ ρ(x) et |E(x)|, calculés */

/** Silicium à 300 K ; dopages en 10¹⁶ cm⁻³ ; longueurs en µm, champ en 10⁴ V/cm. */
const physics = (na: number, nd: number) => {
  const v0 = 0.026 * Math.log((na * 1e16 * nd * 1e16) / 1.5e10 ** 2);
  const wCm = Math.sqrt(((2 * 1.04e-12) / 1.6e-19) * (1 / (na * 1e16) + 1 / (nd * 1e16)) * v0);
  const w = wCm * 1e4;
  return { v0, w, xp: (w * nd) / (na + nd), xn: (w * na) / (na + nd), emax: (2 * v0) / wCm / 1e4 };
};
const UM = 250; // px par µm
const RHO = 6; // px par 10¹⁶ cm⁻³
const Y_RHO = 162;
const Y_E = 232;

const Profile: React.FC<{ na: number; nd: number; showE: boolean; e: number }> = ({ na, nd, showE, e }) => {
  const { xp, xn, emax } = physics(na, nd);
  const a = XJ - xp * UM;
  const b = XJ + xn * UM;
  const hE = emax * 4.6;
  const dots: React.ReactNode[] = [];
  for (let k = 0; k < 14 * 5; k++) {
    // porteurs mobiles des zones neutres, plus nombreux quand le dopage monte
    const fx = (k * 0.7549) % 1;
    const y = 62 + ((k * 0.5698) % 1) * 38;
    if (k < 8 + na * 12) {
      const x = 36 + fx * 158 + jig(e, k);
      if (x < a - 5) dots.push(<Hole key={'h' + k} x={x} y={y} r={2.7} />);
    }
    if (k < 8 + nd * 12) {
      const x = 206 + fx * 158 + jig(e, k + 40);
      if (x > b + 5) dots.push(<Elec key={'e' + k} x={x} y={y} r={3} />);
    }
  }
  const signs: React.ReactNode[] = [];
  // autant de − que de + : douze de chaque côté
  const put = (x0: number, w: number, plus: boolean) => {
    const cols = Math.max(1, Math.min(4, Math.round(w / 13)));
    const rows = Math.ceil(12 / cols);
    for (let k = 0; k < 12; k++) {
      const cx = x0 + (w * ((k % cols) + 0.5)) / cols;
      const cy = 57 + (48 * (Math.floor(k / cols) + 0.5)) / rows;
      signs.push(<path key={`${plus}${k}`} d={`M${cx - 1.9} ${cy} H${cx + 1.9}${plus ? ` M${cx} ${cy - 1.9} V${cy + 1.9}` : ''}`} stroke={plus ? RED : BLUE} strokeWidth={1.5} />);
    }
  };
  put(a, XJ - a, false);
  put(XJ, b - XJ, true);
  return (
    <g>
      <Panel />
      <rect x={30} y={57} width={XJ - 30} height={48} fill="#EFF6FF" />
      <rect x={XJ} y={57} width={170} height={48} fill="#FFF1F2" />
      <rect x={a} y={57} width={XJ - a} height={48} fill="#BFDBFE" />
      <rect x={XJ} y={57} width={b - XJ} height={48} fill="#FECACA" />
      {dots}
      {signs}
      <rect x={30} y={57} width={340} height={48} rx={3} fill="none" stroke="#94A3B8" strokeWidth={1.2} />
      <line x1={XJ} y1={54} x2={XJ} y2={Y_E} stroke={MUTED} strokeWidth={1} strokeDasharray="3 3" />
      {/* extensions */}
      <line x1={a} y1={111} x2={XJ - 1} y2={111} stroke={BLUE} strokeWidth={2.4} />
      <line x1={XJ + 1} y1={111} x2={b} y2={111} stroke={RED} strokeWidth={2.4} />
      <Tx x={a - 5} y={116} t={`x_p = ${fmt(xp, 2)} µm`} fs={10.5} c={BLUE} anchor="end" />
      <Tx x={b + 5} y={116} t={`x_n = ${fmt(xn, 2)} µm`} fs={10.5} c={RED} anchor="start" />
      {/* ρ(x) */}
      <line x1={56} y1={Y_RHO} x2={352} y2={Y_RHO} stroke={INK} strokeWidth={1.2} />
      <rect x={a} y={Y_RHO} width={XJ - a} height={na * RHO} fill={BLUE} opacity={0.8} />
      <rect x={XJ} y={Y_RHO - nd * RHO} width={b - XJ} height={nd * RHO} fill={RED} opacity={0.8} />
      <Tx x={60} y={Y_RHO - 6} t="charge ρ" fs={10} c={INK} anchor="start" />
      <Tx x={a - 5} y={Y_RHO + 13} t="− q N_A" fs={10} c={BLUE} anchor="end" />
      <Tx x={b + 5} y={Y_RHO - 5} t="+ q N_D" fs={10} c={RED} anchor="start" />
      {showE && (
        <g className="sp2-fade">
          <line x1={56} y1={Y_E} x2={352} y2={Y_E} stroke={INK} strokeWidth={1.2} />
          <path d={`M${a} ${Y_E} L${XJ} ${Y_E - hE} L${b} ${Y_E} Z`} fill={ORANGE} opacity={0.3} stroke={ORANGE} strokeWidth={2} strokeLinejoin="round" />
          <Tx x={60} y={Y_E - 6} t="champ |E|" fs={10} c={ORANGE} anchor="start" />
          <Tx x={b + 5} y={Y_E - 10} t="E_max à la jonction" fs={10} c={ORANGE} anchor="start" />
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'regions':
      return [T('P : des '), T('trous', RED), T('   |   N : des '), T('électrons', BLUE)];
    case 'neutre':
      return [T('chaque région seule est '), T('neutre', GREEN)];
    case 'diffusion':
      return [T('diffusion', ORANGE), T(', puis '), T('recombinaison', AMBER)];
    case 'zce':
      return [T('zone de charge d’espace', PURPLE), T(' : ions fixes')];
    case 'signes':
      return [T('côté P : négatif', BLUE), T('   |   '), T('côté N : positif', RED)];
    case 'champ':
      return [T('champ interne : de '), T('N', RED), T(' vers '), T('P', BLUE)];
    case 'equilibre':
      return [T('équilibre : diffusion = conduction', GREEN)];
    case 'barriere':
      return [T('barrière de potentiel : '), T('V₀', GREEN)];
    case 'calcul':
      return [T('silicium, 300 K : '), T('V₀ ≈ 0,72 V', GREEN)];
    case 'voltmetre':
      return [T('un voltmètre lit '), T('0 V', RED)];
    case 'fermi':
      return [T('un seul niveau de Fermi', GREEN), T(', bandes courbées')];
    case 'neutralite':
      return [T('même aire', GREEN), T(' : NA × xp = ND × xn')];
    case 'triangle':
      return [T('aire du triangle = '), T('V₀', GREEN)];
  }
};

const RecapJunction: React.FC = () => (
  <RecapCard
    title="À retenir : la jonction PN"
    rows={[
      ['Zone de charge d’espace', 'plus de porteurs mobiles', PURPLE],
      ['Ses ions fixes', 'négatifs côté P, positifs côté N', BLUE],
      ['Champ interne', 'de N vers P, il bloque la diffusion', RED],
      ['Neutralité', 'NA × xp = ND × xn', GREEN],
      ['Niveau de Fermi', 'le même partout à l’équilibre', AMBER],
    ]}
    formula={[T('V₀ = UT × ln(NA × ND / ni²)', GREEN)]}
  />
);

/* ------------------------------------------------------------------ Scène */

interface Lab {
  scene: number;
  na: number;
  nd: number;
  seen: string[];
}
const LAB0: Lab = { scene: -1, na: 3, nd: 3, seen: [] };

export const JunctionStage: React.FC<StageProps<JunctionState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<Lab>(LAB0);
  const L = lab.scene === sceneIndex ? lab : LAB0;
  const isLab = state.mode === 'lab';

  /* -------- la diffusion, rejouée en boucle -------- */
  const loop = state.run === 'diffuse' && !still;
  const c = loop ? e % CYCLE : 0;
  const t = state.run === 'wall' ? 0 : loop ? c : state.run === 'diffuse' && focusStill(state) ? 3.6 : T_END + 1;
  const op = loop ? 0.2 + 0.8 * Math.min(1, (CYCLE - c) / 0.4, e >= CYCLE ? c / 0.4 : 1) : 1;
  const grown = ramp(t, startOf(0, 0), T_END);

  /* -------- les bandes -------- */
  const bc = still ? 4 : e % 10;
  const p = state.bands === 'before' ? 0 : state.bands === 'after' ? 1 : ramp(bc, 1.6, 4) * ramp(10 - bc, 0, 0.3);

  /* -------- manipulation -------- */
  const lp = physics(L.na, L.nd);
  const setN = (key: string, v: number) => {
    const next = { ...L, scene: sceneIndex, [key]: v } as Lab;
    const q = physics(next.na, next.nd);
    const seen = [...L.seen];
    if (q.xn >= 2.9 * q.xp && !seen.includes('N')) seen.push('N');
    if (q.xp >= 2.9 * q.xn && !seen.includes('P')) seen.push('P');
    setLab({ ...next, seen });
  };
  const ok = L.seen.length === 2;
  useEffect(() => {
    if (isLab && ok && markDone()) onInteractiveDone();
  }, [isLab, ok, markDone, onInteractiveDone]);

  const controls = interactive && isLab && (
    <LabPanel
      fill={fill}
      title="Dose les deux régions (en 10¹⁶ atomes par cm³)"
      sliders={[
        { key: 'na', name: 'NA', value: L.na, min: 1, max: 5, step: 1, unit: '', tone: 'blue', aria: 'Dopage NA de la région P' },
        { key: 'nd', name: 'ND', value: L.nd, min: 1, max: 5, step: 1, unit: '', tone: 'orange', aria: 'Dopage ND de la région N' },
      ]}
      onSlide={setN}
      result={`Largeur W = ${fmt(lp.w, 2)} µm ; barrière V₀ = ${fmt(lp.v0, 2)} V`}
      hint={
        ok
          ? 'Bravo ! La zone s’étend toujours du côté le moins dopé, et les deux aires de charge restent égales.'
          : L.seen.includes('N')
            ? 'Bien. Maintenant, fais-la s’étendre surtout du côté P.'
            : L.seen.includes('P')
              ? 'Bien. Maintenant, fais-la s’étendre surtout du côté N.'
              : 'Fais s’étendre la zone surtout du côté N (au moins trois fois plus), puis surtout du côté P.'
      }
    />
  );

  /* -------- le cristal et ce qu'on montre dessous -------- */
  const force = state.focus === 'force';
  const fu = still ? 0.45 : Math.min(1, (e % 3.4) / 2.2);
  const diffLen = 112 - 42 * grown;
  const condLen = 70 * grown;

  return (
    <StageShell label="La jonction PN" fill={fill} still={still} bg="#E2E8F0" controls={controls} controlsHost={controlsHost} overlay={state.overlay === 'recap' ? <RecapJunction /> : undefined}>
      {state.mode === 'xtal' && (
        <g>
          <Panel />
          <g opacity={op}>
            <Crystal t={t} e={still ? 0 : e} wall={t < T_WALL} focus={state.focus} />
            {state.focus === 'zce' && grown > 0.98 && (
              <g className="sp2-fade">
                <rect x={XJ - XW} y={56} width={XW * 2} height={110} fill="none" stroke={PURPLE} strokeWidth={2.4} strokeDasharray="6 3" />
                <path d={`M${XJ - XW} 172 V178 H${XJ + XW} V172`} fill="none" stroke={PURPLE} strokeWidth={1.8} />
                <Tag x={XJ} y={194} text="zone de charge d’espace (ZCE)" color={PURPLE} fs={10} />
              </g>
            )}
            {state.focus === 'equil' && (
              <g>
                <Tx x={96} y={186} t="trous, par diffusion" fs={9.6} c={ORANGE} />
                <Arrow x={164} y={183} dx={diffLen} dy={0} color={ORANGE} w={4} />
                <Tx x={296} y={208} t="trous, par le champ" fs={9.6} c={PURPLE} />
                {condLen > 4 && <Arrow x={234} y={205} dx={-condLen} dy={0} color={PURPLE} w={4} />}
              </g>
            )}
          </g>
          {state.focus !== 'zce' && state.focus !== 'equil' && !force && (
            <g>
              <Tx x={115} y={186} t="région P" fs={12} c={BLUE} />
              <Tx x={285} y={186} t="région N" fs={12} c={RED} />
            </g>
          )}
          {state.focus === 'ions' && (
            <g className="sp2-fade">
              <Tx x={XJ} y={208} t="carré = ion fixe    rond = porteur mobile" fs={10.5} c={INK} />
            </g>
          )}
          {state.focus === 'signs' && (
            <g className="sp2-fade">
              <Tag x={XJ - 78} y={208} text="ions accepteurs −" color={BLUE} fs={10} />
              <Tag x={XJ + 78} y={208} text="ions donneurs +" color={RED} fs={10} />
            </g>
          )}
          {force && (
            <g>
              <rect x={XJ - XW} y={56} width={XW * 2} height={110} fill="#FFFFFF" opacity={0.35} />
              <Arrow x={XJ + XW} y={186} dx={-XW * 2} dy={0} color={PURPLE} w={4} />
              <VecName x={XJ} y={208} name="E" idx="0" color={PURPLE} fs={14} />
              <Tx x={92} y={190} t="charges −" fs={10.5} c={BLUE} />
              <Tx x={308} y={190} t="charges +" fs={10.5} c={RED} />
              {/* un trou repoussé vers P, un électron repoussé vers N */}
              <g>
                <Arrow x={210 - 60 * fu * fu - 8} y={88} dx={-26} dy={0} color={RED} w={2.6} />
                <Hole x={210 - 60 * fu * fu} y={88} r={6.5} />
                <Arrow x={190 + 60 * fu * fu + 8} y={134} dx={26} dy={0} color={BLUE} w={2.6} />
                <Elec x={190 + 60 * fu * fu} y={134} r={6.5} />
              </g>
            </g>
          )}
          <Legend />
        </g>
      )}
      {state.mode === 'barrier' && <Barrier e={e} still={still} />}
      {state.mode === 'calc' && <Calc e={e} />}
      {state.mode === 'volt' && <Volt e={e} />}
      {state.mode === 'bands' && <Bands p={p} />}
      {state.mode === 'profile' && <Profile na={state.na ?? 3} nd={state.nd ?? 3} showE={!!state.showE} e={still ? 0 : e} />}
      {isLab && <Profile na={L.na} nd={L.nd} showE e={still ? 0 : e} />}
      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};

/** Aperçu figé : la diffusion est montrée en plein passage, sauf quand la scène parle de la zone déjà formée. */
function focusStill(state: JunctionState) {
  return state.focus !== 'zce' && state.focus !== 'equil';
}
