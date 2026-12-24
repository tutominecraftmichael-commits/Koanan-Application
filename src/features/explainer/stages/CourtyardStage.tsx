/**
 * La cour du lycée vue de dessus (2nde C, leçon 1 « Le mouvement », mini-leçon 3 : le vecteur-position).
 * Awa a oublié son ballon dans la cour ; « près du drapeau, un peu à droite » ne suffit pas à Yao pour le trouver.
 * Les carreaux de la cour font 1 m : on pose l'origine O au pied du mât du drapeau, deux axes, les vecteurs
 * unitaires i et j, et le ballon M se repère par ses coordonnées M(x ; y). Le vecteur-position OM part de O et
 * pointe vers M (OM = x·i + y·j) ; sa longueur ‖OM‖ = √(x² + y²) se voit avec les carrés de Pythagore et un
 * mètre-ruban. Puis le ballon roule (x(t), y(t)), le déplacement M₁M₂, et l'élève déplace le ballon lui-même.
 */
import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { StageProps } from '../types';

export type Pt = [number, number];

export interface CourtyardState {
  /** Position du ballon M (en mètres), null = pas de ballon. */
  ball?: Pt | null;
  /** « Près du drapeau, un peu à droite… » : bulles de téléphone et ballons fantômes (où Yao pourrait chercher). */
  vague?: boolean;
  /** Le ballon roule tout seul (x(t), y(t) changent), la flèche OM le suit. */
  roll?: boolean;
  origin?: boolean;
  axes?: boolean;
  /** Vecteurs unitaires i et j (1 m). */
  units?: boolean;
  /** Chemin en pointillé : x mètres vers la droite puis y mètres vers le haut. */
  walk?: boolean;
  /** Projections sur les axes et étiquettes x = …, y = …, M(x ; y). */
  coords?: boolean;
  /** Le vecteur-position OM. */
  vector?: boolean;
  /** OM construit avec x fois i puis y fois j. */
  decompose?: boolean;
  /** Triangle rectangle et carrés de Pythagore (9, 16, 25 carreaux). */
  pythagore?: boolean;
  /** Mètre-ruban déroulé le long de OM. */
  tape?: boolean;
  /** Le ballon roule de M₁(1 ; 1) à M₂(5 ; 4) : vecteur déplacement M₁M₂. */
  displacement?: boolean;
  card?: 'om' | 'om34' | 'norm' | 'norm34' | 'disp' | 'live' | 'roll';
  focus?: 'origin' | 'ball';
  overlay?: 'recap';
}

/* ------------------------------------------------------------------ Monde */

const OX = 150;
const OY = 196;
const U = 24; // 1 m = 1 carreau = 24 unités
const sx = (x: number) => OX + x * U;
const sy = (y: number) => OY - y * U;
const STILL_E = 12; // s : aperçu figé = animations de la scène terminées
const M1: Pt = [1, 1];
const M2: Pt = [5, 4];
const TREE: Pt = [-3.8, 5.2];

const BLUE = '#2563EB';
const GREEN = '#16A34A';
const ORANGE = '#EA580C';
const PURPLE = '#7C3AED';
const PINK = '#DB2777';
const INK = '#0F172A';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (v: number) => {
  const k = clamp01(v);
  return k * k * (3 - 2 * k);
};
const fmt = (v: number, d = 0) => {
  const r = d === 0 ? Math.round(v) : Math.round(v * 10 ** d) / 10 ** d;
  return (r < 0 ? '−' : '') + Math.abs(r).toFixed(d).replace('.', ',');
};

/* ------------------------------------------------------------------ Formules (avec flèches de vecteur) */

interface Piece {
  t: string;
  /** Flèche de vecteur au-dessus. */
  v?: boolean;
  c?: string;
}

const CH_W: Record<string, number> = { ' ': 0.28, '(': 0.36, ')': 0.36, ';': 0.3, ',': 0.3, '·': 0.3, '‖': 0.36, '²': 0.38, '√': 0.62, '=': 0.62, '+': 0.62, '−': 0.62, '×': 0.62, '≈': 0.62, '₁': 0.4, '₂': 0.4 };
const charW = (ch: string) => CH_W[ch] ?? (/[A-Z]/.test(ch) ? 0.72 : /[0-9]/.test(ch) ? 0.6 : /[ijl]/.test(ch) ? 0.3 : 0.58);
const estimateW = (t: string, fs: number) => [...t].reduce((s, ch) => s + charW(ch), 0) * fs;

/** Largeur réelle d'un texte (police de l'appli, gras 900), mesurée par le navigateur ; estimation sinon. */
let measureCtx: CanvasRenderingContext2D | null | undefined;
let measureFont = '';
const textW = (t: string, fs: number) => {
  if (measureCtx === undefined) {
    try {
      measureCtx = document.createElement('canvas').getContext('2d');
      measureFont = getComputedStyle(document.documentElement).fontFamily || 'sans-serif';
    } catch {
      measureCtx = null;
    }
  }
  if (!measureCtx) return estimateW(t, fs);
  measureCtx.font = `900 ${fs}px ${measureFont}`;
  return measureCtx.measureText(t).width;
};
const pieceW = (p: Piece, fs: number) => textW(p.t, fs);
const lineW = (line: Piece[], fs: number) => line.reduce((s, p) => s + pieceW(p, fs), 0);

const P = (t: string, c?: string): Piece => ({ t, c });
const V = (t: string, c?: string): Piece => ({ t, v: true, c });
/** « a i + b j » avec les signes (b négatif : « − 2 j »). */
const combo = (a: number, b: number, d = 0): Piece[] => [
  P(fmt(a, d), BLUE),
  P(' '),
  V('i', BLUE),
  P(b < 0 ? ' − ' : ' + '),
  P(fmt(Math.abs(b), d), GREEN),
  P(' '),
  V('j', GREEN),
];
const sq = (v: number) => (v < 0 ? `(${fmt(v)})²` : `${fmt(v)}²`);

const Formula: React.FC<{ line: Piece[]; x: number; y: number; fs?: number; anchor?: 'start' | 'middle' }> = ({ line, x, y, fs = 15, anchor = 'middle' }) => {
  const start = anchor === 'middle' ? x - lineW(line, fs) / 2 : x;
  const widths = line.map((p) => pieceW(p, fs));
  const starts = widths.map((_, k) => start + widths.slice(0, k).reduce((s, w) => s + w, 0));
  return (
    <g>
      {line.map((p, k) => {
        const w = widths[k];
        const x0 = starts[k];
        return (
          <g key={k}>
            <text x={x0} y={y} fontSize={fs} fontWeight={900} fill={p.c ?? INK} style={{ whiteSpace: 'pre' }}>
              {p.t}
            </text>
            {p.v && (
              <g stroke={p.c ?? INK} strokeWidth={1.5} fill="none" strokeLinecap="round">
                <line x1={x0 + 0.5} y1={y - fs * 0.92} x2={x0 + Math.max(w, fs * 0.42) + 1} y2={y - fs * 0.92} />
                <path d={`M${x0 + Math.max(w, fs * 0.42) - 2.5} ${y - fs * 0.92 - 2.6} L${x0 + Math.max(w, fs * 0.42) + 1} ${y - fs * 0.92} L${x0 + Math.max(w, fs * 0.42) - 2.5} ${y - fs * 0.92 + 2.6}`} />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};

const OM = (c?: string) => V('OM', c);

const cardLines = (card: NonNullable<CourtyardState['card']>, ball: Pt): Piece[][] => {
  const [x, y] = ball;
  switch (card) {
    case 'om':
      return [[OM(ORANGE), P(' = '), P('x', BLUE), P(' '), V('i', BLUE), P(' + '), P('y', GREEN), P(' '), V('j', GREEN)]];
    case 'om34':
      return [[OM(ORANGE), P(' = '), ...combo(3, 4)]];
    case 'norm':
      return [[P('‖', PURPLE), OM(PURPLE), P('‖', PURPLE), P(' = √('), P('x', BLUE), P('² + '), P('y', GREEN), P('²)')]];
    case 'norm34':
      return [
        [P('‖', PURPLE), OM(PURPLE), P('‖', PURPLE), P(' = √('), P('3', BLUE), P('² + '), P('4', GREEN), P('²)')],
        [P('= √(9 + 16) = √25 = '), P('5 m', PURPLE)],
      ];
    case 'disp':
      return [
        [V('M₁M₂', PINK), P(' ( '), P('x₂ − x₁', BLUE), P(' ; '), P('y₂ − y₁', GREEN), P(' )')],
        [P('= ( '), P('5 − 1', BLUE), P(' ; '), P('4 − 1', GREEN), P(' ) = ( '), P('4', BLUE), P(' ; '), P('3', GREEN), P(' )')],
      ];
    case 'roll':
      return [[P('x(t) = '), P(`${fmt(x, 1)} m`, BLUE), P('     y(t) = '), P(`${fmt(y, 1)} m`, GREEN)]];
    case 'live': {
      const d = Math.hypot(x, y);
      const exact = Math.abs(d - Math.round(d)) < 1e-6;
      return [
        [P('M( '), P(fmt(x), BLUE), P(' ; '), P(fmt(y), GREEN), P(' )')],
        [OM(ORANGE), P(' = '), ...combo(x, y)],
        [P('‖', PURPLE), OM(PURPLE), P('‖', PURPLE), P(` = √(${sq(x)} + ${sq(y)}) ${exact ? '=' : '≈'} `), P(`${fmt(d, exact ? 0 : 1)} m`, PURPLE)],
      ];
    }
  }
};

const Card: React.FC<{ lines: Piece[][]; right?: boolean }> = ({ lines, right }) => {
  const fs = lines.length >= 3 ? 13.5 : 15;
  const w = Math.max(...lines.map((l) => lineW(l, fs))) + 30;
  const h = 16 + lines.length * (fs + 9);
  const cx = right ? Math.min(392 - w / 2, 316) : 200;
  return (
    <g className="cy-pop">
      <rect x={cx - w / 2} y={6} width={w} height={h} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      {lines.map((l, k) => (
        <Formula key={k} line={l} x={cx} y={6 + 9 + fs + k * (fs + 9)} fs={fs} />
      ))}
    </g>
  );
};

/* ------------------------------------------------------------------ Dessins */

const Arrow: React.FC<{ a: Pt; b: Pt; color: string; w?: number; head?: number; dash?: string; opacity?: number }> = ({ a, b, color, w = 3, head = 8, dash, opacity }) => {
  const [x1, y1] = [sx(a[0]), sy(a[1])];
  const [x2, y2] = [sx(b[0]), sy(b[1])];
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 0.5) return null;
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const h = Math.min(head, len * 0.6);
  const bx = x2 - ux * h;
  const by = y2 - uy * h;
  return (
    <g opacity={opacity}>
      <line x1={x1} y1={y1} x2={bx} y2={by} stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash} />
      <path d={`M${x2} ${y2} L${bx - uy * h * 0.55} ${by + ux * h * 0.55} L${bx + uy * h * 0.55} ${by - ux * h * 0.55} Z`} fill={color} />
    </g>
  );
};

const Tag: React.FC<{ x: number; y: number; text: string; color: string; fs?: number }> = ({ x, y, text, color, fs = 10.5 }) => {
  const w = textW(text, fs) + 14;
  return (
    <g className="cy-pop">
      <rect x={x - w / 2} y={y - fs - 2} width={w} height={fs + 7} rx={(fs + 7) / 2} fill={color} />
      <text x={x} y={y + 0.5} fontSize={fs} fontWeight={900} fill="#FFFFFF" textAnchor="middle" style={{ whiteSpace: 'pre' }}>
        {text}
      </text>
    </g>
  );
};

/** Ballon de foot vu de dessus. */
const Ball: React.FC<{ x: number; y: number; ghost?: boolean }> = ({ x, y, ghost }) => (
  <g transform={`translate(${x} ${y})`} opacity={ghost ? 0.45 : 1}>
    {!ghost && <ellipse cx={2} cy={3} rx={7.5} ry={5} fill="#000" opacity={0.2} />}
    <circle r={7.5} fill="#FFFFFF" stroke="#1E293B" strokeWidth={1.2} strokeDasharray={ghost ? '2.5 2' : undefined} />
    {!ghost && (
      <>
        <path d="M0 -2.8 L2.7 -0.9 L1.7 2.3 L-1.7 2.3 L-2.7 -0.9 Z" fill="#1E293B" />
        <path d="M0 -2.8 L0 -7.3 M2.7 -0.9 L7 -2.3 M1.7 2.3 L4.3 6 M-1.7 2.3 L-4.3 6 M-2.7 -0.9 L-7 -2.3" stroke="#1E293B" strokeWidth={1} />
      </>
    )}
    {ghost && (
      <text y={3.6} fontSize={10} fontWeight={900} fill="#475569" textAnchor="middle">
        ?
      </text>
    )}
  </g>
);

/** Le mât du drapeau, planté en O (dessiné un peu penché pour qu'on le voie de dessus). */
const FlagPole: React.FC = () => (
  <g>
    <ellipse cx={sx(0)} cy={sy(0)} rx={8} ry={6} fill="#A8A29E" stroke="#78716C" strokeWidth={1} />
    <line x1={sx(0)} y1={sy(0)} x2={sx(0) - 26} y2={sy(0) - 22} stroke="#475569" strokeWidth={2.4} strokeLinecap="round" />
    <path d={`M${sx(0) - 25} ${sy(0) - 21} L${sx(0) - 46} ${sy(0) - 23} L${sx(0) - 34} ${sy(0) - 11} Z`} fill={BLUE} />
  </g>
);

/** Le décor de la cour (carreaux de 1 m, bâtiment, arbre, banc, haie). */
const Courtyard: React.FC = () => (
  <g>
    <rect x={-3000} y={-3000} width={6400} height={6400} fill="#E7E0D3" />
    {/* carreaux */}
    {Array.from({ length: 31 }, (_, k) => k - 12).map((k) => (
      <line key={`v${k}`} x1={sx(k)} y1={sy(40)} x2={sx(k)} y2={sy(-3.6)} stroke="#CFC4B0" strokeWidth={1} />
    ))}
    {Array.from({ length: 44 }, (_, k) => k - 3).map((k) => (
      <line key={`h${k}`} x1={sx(-14)} y1={sy(k)} x2={sx(20)} y2={sy(k)} stroke="#CFC4B0" strokeWidth={1} />
    ))}
    {/* bâtiment des classes en haut : toit de tôle, vu de dessus */}
    <rect x={sx(-14)} y={sy(11.2)} width={34 * U} height={3.4 * U} fill="#64748B" />
    {Array.from({ length: 60 }, (_, k) => (
      <line key={`t${k}`} x1={sx(-14) + k * 14} y1={sy(11.2)} x2={sx(-14) + k * 14} y2={sy(7.8)} stroke="#475569" strokeWidth={1.4} />
    ))}
    <rect x={sx(-14)} y={sy(9.55)} width={34 * U} height={3} fill="#334155" />
    <rect x={sx(-14)} y={sy(7.8)} width={34 * U} height={5} fill="#1E293B" opacity={0.25} />
    {/* arbre (feuillage vu de dessus) */}
    <g>
      <circle cx={sx(TREE[0]) + 3} cy={sy(TREE[1]) + 4} r={30} fill="#000" opacity={0.12} />
      <circle cx={sx(TREE[0])} cy={sy(TREE[1])} r={29} fill="#15803D" />
      <circle cx={sx(TREE[0]) - 10} cy={sy(TREE[1]) - 8} r={14} fill="#22C55E" />
      <circle cx={sx(TREE[0]) + 11} cy={sy(TREE[1]) + 6} r={13} fill="#16A34A" />
    </g>
    {/* banc */}
    <rect x={sx(7.3)} y={sy(-1.4)} width={U * 1.9} height={U * 0.55} rx={3} fill="#92400E" />
    <rect x={sx(7.3)} y={sy(-1.4) + U * 0.2} width={U * 1.9} height={2} fill="#78350F" />
    {/* haie en bas, sombre : les sous-titres blancs se lisent bien dessus */}
    <rect x={-3000} y={sy(-3.6)} width={6400} height={3000} fill="#14532D" />
    {Array.from({ length: 40 }, (_, k) => (
      <circle key={k} cx={-200 + k * 22} cy={sy(-3.6) + 3} r={9} fill="#166534" />
    ))}
  </g>
);

const Bubble: React.FC<{ y: number; text: string; show: boolean }> = ({ y, text, show }) => {
  if (!show) return null;
  const w = textW(text, 11) + 22;
  return (
    <g className="cy-pop">
      <rect x={34} y={y - 15} width={w} height={22} rx={11} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1} />
      <path d={`M36 ${y + 1} L28 ${y + 6} L42 ${y + 4} Z`} fill="#FFFFFF" />
      <text x={45} y={y} fontSize={11} fontWeight={800} fill="#334155" style={{ whiteSpace: 'pre' }}>
        {text}
      </text>
    </g>
  );
};

const Phone: React.FC = () => (
  <g transform="translate(16 20)">
    <rect x={-8} y={-13} width={16} height={26} rx={3.5} fill={INK} />
    <rect x={-6} y={-10} width={12} height={18} rx={1.5} fill="#38BDF8" />
    <circle cx={0} cy={10.5} r={1.2} fill="#64748B" />
  </g>
);

const RecapCard: React.FC = () => {
  const rows: { c: string; a: string; f: Piece[]; d: string }[] = [
    { c: INK, a: 'Repère', f: [P('( O ,  '), V('i', BLUE), P(' ,  '), V('j', GREEN), P(' )')], d: 'O fixe ; i et j : 1 m, perpendiculaires' },
    { c: BLUE, a: 'Position', f: [P('M( '), P('x', BLUE), P(' ; '), P('y', GREEN), P(' )')], d: 'les coordonnées, en mètres' },
    { c: ORANGE, a: 'Vecteur-position', f: [OM(ORANGE), P(' = '), P('x', BLUE), P(' '), V('i', BLUE), P(' + '), P('y', GREEN), P(' '), V('j', GREEN)], d: 'part de O, pointe vers M' },
    { c: PURPLE, a: 'Distance à O', f: [P('‖', PURPLE), OM(PURPLE), P('‖', PURPLE), P(' = √('), P('x', BLUE), P('² + '), P('y', GREEN), P('²)')], d: 'toujours positive, en mètres' },
  ];
  return (
    <g className="cy-fade">
      <rect x={14} y={8} width={372} height={284} rx={18} fill="#FFFFFF" />
      <text x={200} y={34} fontSize={15} fontWeight={900} fill={INK} textAnchor="middle">
        À retenir
      </text>
      {rows.map((r, i) => (
        <g key={r.a}>
          <rect x={28} y={46 + i * 60} width={344} height={52} rx={12} fill="#F8FAFC" />
          <rect x={28} y={46 + i * 60} width={6} height={52} rx={3} fill={r.c} />
          <text x={44} y={66 + i * 60} fontSize={11.5} fontWeight={800} fill="#64748B">
            {r.a}
          </text>
          <Formula line={r.f} x={170} y={68 + i * 60} fs={15} anchor="start" />
          <text x={44} y={87 + i * 60} fontSize={10.5} fontWeight={600} fill="#64748B">
            {r.d}
          </text>
        </g>
      ))}
    </g>
  );
};

/* ------------------------------------------------------------------ Scène */

const keyOf = (p: Pt | null | undefined) => (p ? `${p[0]},${p[1]}` : 'none');

/** Le ballon qui roule tout seul (temps absolu : on peut repartir de là où il est). */
const rollAt = (t: number): Pt => [2.5 + 3.5 * Math.cos(t * 0.9), 2.6 + 2 * Math.sin(t * 0.9)];

/** Glissement du ballon d'une position à l'autre. */
interface Move {
  key: string;
  from: Pt;
  to: Pt;
  at: number;
  dur: number;
}
const posAt = (m: Move, t: number): Pt => {
  if (m.key === 'roll') return rollAt(t);
  const s = smooth((t - m.at) / m.dur);
  return [m.from[0] + (m.to[0] - m.from[0]) * s, m.from[1] + (m.to[1] - m.from[1]) * s];
};

export const CourtyardStage: React.FC<StageProps<CourtyardState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const [now, setNow] = useState(0);
  const [sceneStart, setSceneStart] = useState<{ scene: number; t: number }>({ scene: sceneIndex, t: 0 });
  const [user, setUser] = useState<{ scene: number; p: Pt; tried: string[] }>({ scene: -1, p: [3, 4], tried: [] });
  const [move, setMove] = useState<Move>({ key: '3,4', from: [3, 4], to: [3, 4], at: 0, dur: 0.9 });
  const doneSent = useRef(false);

  // Horloge (setInterval : les captures sans écran gèrent mal requestAnimationFrame).
  useEffect(() => {
    if (still) return;
    const t0 = performance.now();
    const id = window.setInterval(() => setNow((performance.now() - t0) / 1000), 33);
    return () => window.clearInterval(id);
  }, [still]);

  if (sceneStart.scene !== sceneIndex) setSceneStart({ scene: sceneIndex, t: now });
  useEffect(() => {
    doneSent.current = false;
  }, [sceneIndex]);

  const e = still ? STILL_E : sceneStart.scene === sceneIndex ? now - sceneStart.t : 0;
  const userOn = interactive && user.scene === sceneIndex;
  const userP: Pt = userOn ? user.p : (state.ball ?? [3, 4]);

  // Position visée du ballon, puis glissement doux depuis la position affichée.
  let target: Pt | null = state.ball === undefined ? [3, 4] : state.ball;
  if (interactive) target = userP;
  if (state.displacement) target = e < 1.2 ? M1 : M2;
  if (state.roll) target = rollAt(still ? STILL_E : now);
  const moveKey = state.roll ? 'roll' : keyOf(target);
  let curMove = move;
  if (target && move.key !== moveKey) {
    curMove = { key: moveKey, from: posAt(move, now), to: target, at: now, dur: state.displacement ? 1.6 : 0.9 };
    setMove(curMove);
  }
  const ball: Pt | null = target ? (still ? target : posAt(curMove, now)) : null;

  const setUserAxis = (axis: 0 | 1, v: number) => {
    const base = userOn ? user.p : userP;
    const p: Pt = axis === 0 ? [v, base[1]] : [base[0], v];
    const tried = new Set(userOn ? user.tried : []);
    tried.add(keyOf(p));
    tried.delete(keyOf(state.ball ?? [3, 4]));
    setUser({ scene: sceneIndex, p, tried: [...tried] });
    if (tried.size >= 3 && !doneSent.current) {
      doneSent.current = true;
      onInteractiveDone();
    }
  };
  const triedCount = userOn ? user.tried.length : 0;

  const bx = ball ? sx(ball[0]) : 0;
  const by = ball ? sy(ball[1]) : 0;
  const bAt: Pt = ball ?? [0, 0];

  // Chemin « x vers la droite puis y vers le haut », dessiné petit à petit.
  const walkP = state.walk ? clamp01((e - 0.3) / 3) : 0;
  const wx = (ball ? ball[0] : 0) * smooth(walkP * 2);
  const wy = (ball ? ball[1] : 0) * smooth(walkP * 2 - 1);

  const decoI = state.decompose ? Math.min(3, Math.floor((e - 0.3) / 0.5) + 1) : 0;
  const decoJ = state.decompose ? Math.max(0, Math.min(4, Math.floor((e - 1.9) / 0.5) + 1)) : 0;

  const pyA = state.pythagore ? smooth((e - 0.4) / 0.8) : 0;
  const pyB = state.pythagore ? smooth((e - 1.6) / 0.8) : 0;
  const pyC = state.pythagore ? smooth((e - 2.8) / 0.8) : 0;
  const tapeP = state.tape ? smooth((e - 0.4) / 2.2) : 0;

  // Étiquette du vecteur OM : à mi-chemin, décalée sur le côté gauche de la flèche.
  const om = ball ? Math.hypot(ball[0], ball[1]) : 0;
  // Normale du côté « haut » de la flèche (sinon l'étiquette tombe sur les graduations de l'axe des x).
  const flip = ball && ball[0] < 0 ? -1 : 1;
  const nx = ball && om > 0.01 ? (-ball[1] / om) * flip : 0;
  const ny = ball && om > 0.01 ? (ball[0] / om) * flip : 1;
  const omLabel: Pt = [bAt[0] / 2 + nx * 0.62, bAt[1] / 2 + ny * 0.62];

  const cardBall: Pt = interactive ? userP : bAt;

  const controls = interactive && (
    <div
      className={
        fill
          ? 'rounded-2xl border border-white/15 bg-slate-950/60 p-3.5 text-white shadow-lg backdrop-blur-md'
          : 'mt-3 rounded-2xl border border-blue-200 bg-blue-50/70 p-3.5 dark:border-blue-500/30 dark:bg-blue-500/10'
      }
    >
      <p className={`mb-1 text-sm font-bold ${fill ? 'text-white' : 'text-slate-800 dark:text-slate-100'}`}>Déplace le ballon</p>
      {(
        [
          [0, 'x', -4, 8, 'text-blue-600 dark:text-blue-300', 'accent-blue-600'],
          [1, 'y', -2, 4, 'text-green-600 dark:text-green-300', 'accent-green-600'],
        ] as const
      ).map(([axis, name, min, max, txt, accent]) => (
        <label key={name} className="mt-1.5 flex items-center gap-3">
          <span className={`w-16 text-sm font-black ${fill ? (axis === 0 ? 'text-blue-300' : 'text-green-300') : txt}`}>
            {name} = {fmt(userP[axis])}
          </span>
          <input
            type="range"
            min={min}
            max={max}
            step={1}
            value={userP[axis]}
            onChange={(ev) => setUserAxis(axis, Number(ev.target.value))}
            className={`h-2 flex-1 cursor-pointer ${accent}`}
            aria-label={`Coordonnée ${name} du ballon`}
          />
        </label>
      ))}
      <p className={`mt-2 text-xs font-bold ${fill ? 'text-white/70' : 'text-slate-500 dark:text-slate-400'}`}>
        {triedCount >= 3 ? 'Bien ! Regarde comme la flèche et la distance suivent le ballon.' : `Essaie 3 positions (${triedCount}/3), et regarde la carte en haut.`}
      </p>
    </div>
  );

  return (
    <div className={fill ? 'absolute inset-0' : undefined}>
      <div className={fill ? 'absolute inset-0' : 'relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-stone-200'}>
        <svg viewBox="0 0 400 300" className={`absolute inset-0 h-full w-full select-none ${fill ? 'overflow-visible' : ''}`} role="img" aria-label="La cour du lycée vue de dessus, avec un repère et un ballon">
          <Courtyard />
          <FlagPole />

          {/* Pythagore : carrés sur les côtés du triangle */}
          {state.pythagore && (
            <g>
              <path d={`M${sx(0)} ${sy(0)} L${sx(3)} ${sy(0)} L${sx(3)} ${sy(4)} Z`} fill={ORANGE} opacity={0.12} />
              <path d={`M${sx(3) - 8} ${sy(0)} V${sy(0) - 8} H${sx(3)}`} fill="none" stroke={INK} strokeWidth={1.4} />
              <g opacity={pyA}>
                <rect x={sx(0)} y={sy(0)} width={3 * U} height={3 * U} fill={BLUE} opacity={0.22} stroke={BLUE} strokeWidth={2} />
                <text x={sx(1.5)} y={sy(-1.5) + 5} fontSize={13} fontWeight={900} fill={BLUE} textAnchor="middle">
                  3² = 9
                </text>
              </g>
              <g opacity={pyB}>
                <rect x={sx(3)} y={sy(4)} width={4 * U} height={4 * U} fill={GREEN} opacity={0.2} stroke={GREEN} strokeWidth={2} />
                <text x={sx(5)} y={sy(2) + 5} fontSize={13} fontWeight={900} fill={GREEN} textAnchor="middle">
                  4² = 16
                </text>
              </g>
              <g opacity={pyC}>
                <path d={`M${sx(0)} ${sy(0)} L${sx(3)} ${sy(4)} L${sx(-1)} ${sy(7)} L${sx(-4)} ${sy(3)} Z`} fill={ORANGE} opacity={0.2} stroke={ORANGE} strokeWidth={2} />
                {[1, 2, 3, 4].map((k) => (
                  <g key={k} stroke={ORANGE} strokeWidth={0.9} opacity={0.6}>
                    <line x1={sx((3 * k) / 5)} y1={sy((4 * k) / 5)} x2={sx((3 * k) / 5 - 4)} y2={sy((4 * k) / 5 + 3)} />
                    <line x1={sx((-4 * k) / 5)} y1={sy((3 * k) / 5)} x2={sx((-4 * k) / 5 + 3)} y2={sy((3 * k) / 5 + 4)} />
                  </g>
                ))}
                <rect x={sx(-0.5) - 30} y={sy(3.5) - 14} width={60} height={20} rx={6} fill="#FFFFFF" opacity={0.92} />
                <text x={sx(-0.5)} y={sy(3.5) + 1} fontSize={13} fontWeight={900} fill={ORANGE} textAnchor="middle">
                  5² = 25
                </text>
              </g>
            </g>
          )}

          {/* axes */}
          {state.axes && (
            <g className="cy-fade">
              <Arrow a={[-5.6, 0]} b={[9.6, 0]} color={INK} w={1.8} head={8} />
              <Arrow a={[0, -3.2]} b={[0, 7.3]} color={INK} w={1.8} head={8} />
              <text x={sx(9.6) - 4} y={sy(0) - 8} fontSize={13} fontWeight={900} fill={INK}>
                x
              </text>
              <text x={sx(0) + 8} y={sy(7.3) + 8} fontSize={13} fontWeight={900} fill={INK}>
                y
              </text>
              {Array.from({ length: 15 }, (_, k) => k - 5)
                .filter((k) => k !== 0)
                .map((k) => (
                  <g key={`x${k}`}>
                    <line x1={sx(k)} y1={sy(0) - 3} x2={sx(k)} y2={sy(0) + 3} stroke={INK} strokeWidth={1.3} />
                    <text x={sx(k)} y={sy(0) + 13} fontSize={8.5} fontWeight={800} fill="#475569" textAnchor="middle">
                      {fmt(k)}
                    </text>
                  </g>
                ))}
              {Array.from({ length: 10 }, (_, k) => k - 3)
                .filter((k) => k !== 0)
                .map((k) => (
                  <g key={`y${k}`}>
                    <line x1={sx(0) - 3} y1={sy(k)} x2={sx(0) + 3} y2={sy(k)} stroke={INK} strokeWidth={1.3} />
                    <text x={sx(0) - 6} y={sy(k) + 3} fontSize={8.5} fontWeight={800} fill="#475569" textAnchor="end">
                      {fmt(k)}
                    </text>
                  </g>
                ))}
            </g>
          )}

          {/* origine */}
          {state.origin && (
            <g className="cy-pop">
              <circle cx={sx(0)} cy={sy(0)} r={3.6} fill={INK} />
              <text x={sx(0) + 5} y={sy(0) + 15} fontSize={13} fontWeight={900} fill={INK}>
                O
              </text>
            </g>
          )}

          {/* vecteurs unitaires */}
          {state.units && (
            <g className="cy-pop">
              <Arrow a={[0, 0]} b={[1, 0]} color={BLUE} w={4} head={9} />
              <Arrow a={[0, 0]} b={[0, 1]} color={GREEN} w={4} head={9} />
              {!state.decompose && !state.pythagore && !state.vector && !interactive && !state.roll && !state.displacement && (
                <>
                  <Formula line={[V('i', BLUE)]} x={sx(0.5)} y={sy(0) - 7} fs={14} />
                  <Formula line={[V('j', GREEN)]} x={sx(0) + 9} y={sy(0.8) + 5} fs={14} anchor="start" />
                </>
              )}
              {!state.vector && !state.coords && !interactive && !state.roll && !state.displacement && <Tag x={sx(1.2)} y={sy(-1.35)} text="1 carreau = 1 m" color={INK} fs={9.5} />}
            </g>
          )}

          {/* chemin : x vers la droite, puis y vers le haut */}
          {state.walk && ball && (
            <g>
              {wx !== 0 && <Arrow a={[0, 0]} b={[wx, 0]} color={BLUE} w={3} head={8} dash="6 4" />}
              {wy !== 0 && <Arrow a={[bAt[0], 0]} b={[bAt[0], wy]} color={GREEN} w={3} head={8} dash="6 4" />}
              {walkP >= 0.5 && <Tag x={sx(bAt[0] / 2)} y={sy(0) - 10} text={`${fmt(bAt[0])} m →`} color={BLUE} />}
              {walkP >= 1 && <Tag x={sx(bAt[0]) + 34} y={sy(bAt[1] / 2) + 4} text={`${fmt(bAt[1])} m ↑`} color={GREEN} />}
            </g>
          )}

          {/* coordonnées */}
          {state.coords && ball && (
            <g>
              {bAt[1] !== 0 && <line x1={bx} y1={by} x2={bx} y2={sy(0)} stroke={BLUE} strokeWidth={1.6} strokeDasharray="4 3" />}
              {bAt[0] !== 0 && bAt[1] !== 0 && <line x1={bx} y1={by} x2={sx(0)} y2={by} stroke={GREEN} strokeWidth={1.6} strokeDasharray="4 3" />}
              <Tag x={bx} y={sy(0) + 26} text={`x = ${fmt(bAt[0])} m`} color={BLUE} />
              {bAt[1] !== 0 && <Tag x={sx(0) - 34} y={by + 4} text={`y = ${fmt(bAt[1])} m`} color={GREEN} />}
            </g>
          )}

          {/* déplacement M₁ → M₂ */}
          {state.displacement && (
            <g>
              <Ball x={sx(M1[0])} y={sy(M1[1])} ghost />
              <text x={sx(M1[0])} y={sy(M1[1]) - 13} fontSize={12} fontWeight={900} fill={INK} textAnchor="middle">
                M₁
              </text>
              {e > 1.4 && (
                <g className="cy-fade">
                  <line x1={sx(M1[0])} y1={sy(M1[1])} x2={sx(M2[0])} y2={sy(M1[1])} stroke={BLUE} strokeWidth={2} strokeDasharray="5 4" />
                  <line x1={sx(M2[0])} y1={sy(M1[1])} x2={sx(M2[0])} y2={sy(M2[1])} stroke={GREEN} strokeWidth={2} strokeDasharray="5 4" />
                  <Arrow a={M1} b={M2} color={PINK} w={3.4} head={10} />
                  <Tag x={sx(3)} y={sy(M1[1]) + 20} text="+ 4 m" color={BLUE} />
                  <Tag x={sx(M2[0]) + 30} y={sy(2.5) + 4} text="+ 3 m" color={GREEN} />
                  <text x={sx(M2[0]) + 14} y={sy(M2[1]) - 6} fontSize={12} fontWeight={900} fill={INK}>
                    M₂
                  </text>
                </g>
              )}
            </g>
          )}

          {/* x fois i, puis y fois j */}
          {state.decompose && (
            <g>
              {Array.from({ length: decoI }, (_, k) => (
                <Arrow key={`i${k}`} a={[k, 0]} b={[k + 1, 0]} color={BLUE} w={4} head={8} />
              ))}
              {Array.from({ length: decoJ }, (_, k) => (
                <Arrow key={`j${k}`} a={[3, k]} b={[3, k + 1]} color={GREEN} w={4} head={8} />
              ))}
              {decoI >= 3 && <Formula line={[P('3 × ', BLUE), V('i', BLUE)]} x={sx(1.5)} y={sy(0) + 32} fs={13} />}
              {decoJ >= 4 && <Formula line={[P('4 × ', GREEN), V('j', GREEN)]} x={sx(3) + 10} y={sy(2) + 5} fs={13} anchor="start" />}
            </g>
          )}

          {/* mètre-ruban le long de OM */}
          {state.tape && ball && tapeP > 0 && (
            <g>
              <g transform={`translate(${sx(0)} ${sy(0)}) rotate(${(-Math.atan2(bAt[1], bAt[0]) * 180) / Math.PI})`}>
                <rect x={0} y={4} width={om * U * tapeP} height={11} rx={2} fill="#FACC15" stroke="#CA8A04" strokeWidth={1} />
                {Array.from({ length: Math.floor(om * tapeP + 1e-6) }, (_, k) => (
                  <g key={k}>
                    <line x1={(k + 1) * U} y1={4} x2={(k + 1) * U} y2={15} stroke="#713F12" strokeWidth={1.3} />
                    <text x={(k + 1) * U - 5} y={13} fontSize={7.5} fontWeight={900} fill="#713F12" textAnchor="middle">
                      {k + 1}
                    </text>
                  </g>
                ))}
              </g>
              {tapeP >= 1 && <Tag x={bx + 30} y={by + 26} text={`${fmt(om)} m pile !`} color={PURPLE} />}
            </g>
          )}

          {/* vecteur-position */}
          {(state.vector || interactive || state.roll) && ball && om > 0.05 && (
            <g>
              <Arrow a={[0, 0]} b={bAt} color={ORANGE} w={3.6} head={11} />
              {!state.pythagore && <Formula line={[OM(ORANGE)]} x={sx(omLabel[0])} y={sy(omLabel[1]) + 5} fs={14} />}
            </g>
          )}

          {/* ballons fantômes : « près du drapeau, un peu à droite… » */}
          {state.vague && (
            <g className="cy-pulse">
              {(
                [
                  [1.2, 2.6],
                  [4.6, 1.8],
                  [2, 5.3],
                  [5.4, 4.6],
                ] as Pt[]
              ).map(([x, y]) => (
                <Ball key={`${x},${y}`} x={sx(x)} y={sy(y)} ghost />
              ))}
            </g>
          )}

          {/* le ballon */}
          {ball && <Ball x={bx} y={by} />}
          {state.coords && ball && <Tag x={bx} y={by - (bAt[1] === 0 ? 32 : 14)} text={`M( ${fmt(bAt[0])} ; ${fmt(bAt[1])} )`} color={INK} />}
          {state.displacement && e < 1.4 && ball && <Tag x={bx} y={by - 14} text="le ballon roule…" color={INK} />}

          {/* mises en valeur */}
          {state.focus === 'origin' && <circle cx={sx(0)} cy={sy(0)} r={17} fill="none" stroke="#F59E0B" strokeWidth={3} className="cy-pulse" />}
          {state.focus === 'ball' && ball && <circle cx={bx} cy={by} r={15} fill="none" stroke="#F59E0B" strokeWidth={3} className="cy-pulse" />}

          {/* téléphone : les indications floues */}
          {state.vague && (
            <g>
              <Phone />
              <Bubble y={24} text="Il est à côté du drapeau !" show={e > 0.4} />
              <Bubble y={52} text="Un peu à droite…" show={e > 1.8} />
              <Bubble y={80} text="Non, plus loin !" show={e > 3.2} />
            </g>
          )}

          {state.card && <Card lines={cardLines(state.card, cardBall)} right={state.pythagore} />}

          {state.overlay && <rect x={-3000} y={-3000} width={6400} height={6400} fill="#020617" opacity={0.55} className="cy-fade" />}
          {state.overlay === 'recap' && <RecapCard />}
        </svg>
      </div>

      {fill ? controlsHost && controls && createPortal(controls, controlsHost) : controls}

      {/* Aperçu figé (captures) : pas d'animation d'apparition, tout est déjà en place. */}
      {!still && <style>{`
        .cy-pulse{animation:cy-pulse 1.3s ease-in-out infinite}
        @keyframes cy-pulse{0%,100%{opacity:.4}50%{opacity:1}}
        .cy-fade{animation:cy-fade .6s ease-out both}
        @keyframes cy-fade{from{opacity:0}to{opacity:1}}
        .cy-pop{animation:cy-pop .45s cubic-bezier(.3,1.5,.5,1) both;transform-box:fill-box;transform-origin:center}
        @keyframes cy-pop{from{opacity:0;transform:scale(.7)}to{opacity:1;transform:scale(1)}}
      `}</style>}
    </div>
  );
};
