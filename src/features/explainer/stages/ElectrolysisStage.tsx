/**
 * Qu'est-ce qu'une électrolyse ? (1re C/D, chimie, leçon 11 « Électrolyse », mini-leçon 1). Fait avec le kit
 * partagé.
 * L'expérience du cours (chlorure d'étain II, électrodes en graphite) :
 *  - « bench » : la cuve, les deux électrodes et le générateur. Générateur allumé : les électrons circulent dans les
 *    fils, les cations Sn²⁺ vont vers la cathode (reliée au pôle −), les anions Cl⁻ vers l'anode (pôle +) ; un
 *    dépôt d'étain en forme d'arbre pousse sur la cathode, des bulles de dichlore montent de l'anode. Générateur
 *    éteint : tout s'arrête (réaction forcée). Option « inverted » : le générateur est retourné, la cathode change
 *    de côté ;
 *  - « zoom » : tout près des électrodes (un ion Sn²⁺ capte 2 électrons ; deux ions Cl⁻ cèdent chacun un électron
 *    et forment Cl₂) ;
 *  - « compare » : pile (réaction spontanée, elle fournit le courant) / électrolyse (il faut un générateur) ;
 *  - « lab » : l'élève allume, éteint et retourne le générateur.
 */
import React, { useEffect, useState } from 'react';
import type { StageProps } from '../types';
import { LabPanel, RecapCard, StageShell, Tag, TopCard } from '../parts/kit';
import { COL, T, useSceneClock, type Part } from '../parts/kitBase';

type CardKey = 'cuve' | 'electrolyse' | 'migration' | 'cathode' | 'anode' | 'regle' | 'priorite' | 'force' | 'inverse';

export interface ElectrolysisState {
  mode: 'bench' | 'zoom' | 'compare' | 'lab';
  /** bench : générateur éteint. */
  off?: boolean;
  /** bench : durée d'électrolyse déjà faite (le dépôt reste quand on éteint). */
  done?: number;
  /** bench : les étiquettes cathode / anode. */
  labels?: boolean;
  /** bench : les ions sont mis en avant (cations / anions). */
  ions?: boolean;
  /** zoom : un seul côté. */
  side?: 'cathode' | 'anode';
  card?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, purple: PURPLE, red: RED, ink: INK, muted: MUTED } = COL;
const CYCLE = 14;
const FADE = 0.4;
const rnd = (i: number, salt: number) => {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const smooth = (v: number) => {
  const c = Math.max(0, Math.min(1, v));
  return c * c * (3 - 2 * c);
};
const SN = '#7C3AED';
const CL = '#16A34A';
const TIN = '#CBD5E1';
const TIN_EDGE = '#64748B';
const GRAPHITE = '#334155';

/* ------------------------------------------------------------------ Le banc */

const BX0 = 80;
const BX1 = 320;
const RIM = 118;
const SURF = 136;
const BOT = 228;
const EL = 130; // électrode de gauche (centre)
const ER = 270; // électrode de droite
const EW = 6; // demi-largeur
const ET = 92;
const EB = 212;
const WY = 66;
const GX = 200;
const NCAT = 9;
const NAN = 12;

type Pt = [number, number];
const along = (p: Pt[], d: number): Pt => {
  let rest = d;
  for (let i = 1; i < p.length; i++) {
    const l = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
    if (rest <= l) return [p[i - 1][0] + ((p[i][0] - p[i - 1][0]) * rest) / l, p[i - 1][1] + ((p[i][1] - p[i - 1][1]) * rest) / l];
    rest -= l;
  }
  return p[p.length - 1];
};
const lenOf = (p: Pt[]) => p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);

const IonDot: React.FC<{ x: number; y: number; cat: boolean; op?: number; r?: number }> = ({ x, y, cat, op = 1, r = 6 }) => (
  <g opacity={op}>
    <circle cx={x} cy={y} r={r} fill={cat ? SN : CL} stroke="#FFFFFF" strokeWidth={0.8} />
    <text x={x} y={y + 2} fontSize={r - 0.5} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
      {cat ? '2+' : '−'}
    </text>
  </g>
);

/** Le banc après `t` secondes d'électrolyse ; `run` : le générateur est allumé ; `inv` : générateur retourné. */
const Bench: React.FC<{ t: number; run: boolean; inv: boolean; labels?: boolean; ions?: boolean }> = ({ t, run, inv, labels, ions }) => {
  const cath = inv ? ER : EL;
  const anod = inv ? EL : ER;
  const dir = inv ? -1 : 1; // le dépôt pousse vers l'anode
  const cFace = cath + dir * EW;
  const aFace = anod - dir * EW;
  // électrons : du pôle − vers la cathode, et de l'anode vers le pôle +
  const minusX = inv ? GX + 5 : GX - 5;
  const plusX = inv ? GX - 5 : GX + 5;
  // les électrons sortent du boîtier par son bord (jamais dessinés dedans)
  const toCath: Pt[] = [
    [cath < GX ? GX - 17 : GX + 17, WY],
    [cath, WY],
    [cath, ET],
  ];
  const fromAnod: Pt[] = [
    [anod, ET],
    [anod, WY],
    [anod < GX ? GX - 17 : GX + 17, WY],
  ];
  const dots: Pt[] = [];
  const off = (t * 30) % 18;
  for (const path of [toCath, fromAnod]) for (let d = off; d < lenOf(path); d += 18) dots.push(along(path, d));
  // ions : chacun fait des allers successifs vers son électrode ; tout se fige quand le générateur est éteint
  const ionEls: React.ReactNode[] = [];
  for (let k = 0; k < NCAT + NAN; k++) {
    const cat = k < NCAT;
    const D = 6 + 3 * rnd(k, 1);
    const ph = (t + D * rnd(k, 2)) / D;
    const n = Math.floor(ph);
    const f = ph - n;
    const face = cat ? cFace : aFace;
    const far = cat ? aFace : cFace;
    const xs = face + (far - face) * (0.35 + 0.6 * rnd(k * 7 + n, 3));
    // hauteurs réparties en rangées (moins d'ions les uns sur les autres)
    const ys = cat ? 147 + (((k * 3 + n * 5) % 8) + 0.5 * rnd(k * 11 + n, 4)) * 8.2 : 150 + (((k * 5 + n * 3) % 11) + 0.5 * rnd(k * 11 + n, 4)) * 5.6;
    const x = xs + (face - xs) * f;
    const y = ys + Math.sin((t + k) * 1.7) * 1.5;
    const op = Math.min(1, f / 0.08, (1 - f) / 0.04);
    ionEls.push(<IonDot key={k} x={x} y={y} cat={cat} op={op} />);
  }
  // dépôt d'étain en arbre
  const tree: React.ReactNode[] = [];
  for (let k = 0; k < 6; k++) {
    const y0 = 150 + k * 11.5;
    const maxL = 14 + 16 * rnd(k, 5);
    const L = Math.min(maxL, 2.2 * t * (0.7 + 0.5 * rnd(k, 6)));
    if (L < 0.6) continue;
    const ang = ((rnd(k, 7) - 0.5) * 50 * Math.PI) / 180;
    const x1 = cFace + dir * L * Math.cos(ang);
    const y1 = y0 + L * Math.sin(ang);
    const xm = cFace + dir * L * 0.55 * Math.cos(ang);
    const ym = y0 + L * 0.55 * Math.sin(ang);
    const s = Math.max(0, L - 0.55 * maxL) * 0.7;
    tree.push(
      <g key={k}>
        <line x1={cFace} y1={y0} x2={x1} y2={y1} stroke={TIN_EDGE} strokeWidth={3} strokeLinecap="round" />
        <line x1={cFace} y1={y0} x2={x1} y2={y1} stroke={TIN} strokeWidth={1.6} strokeLinecap="round" />
        {s > 0.5 && (
          <g>
            <line x1={xm} y1={ym} x2={xm + dir * s * 0.8} y2={ym - s} stroke={TIN_EDGE} strokeWidth={2.2} strokeLinecap="round" />
            <line x1={xm} y1={ym} x2={xm + dir * s * 0.8} y2={ym + s} stroke={TIN_EDGE} strokeWidth={2.2} strokeLinecap="round" />
          </g>
        )}
      </g>,
    );
  }
  // bulles de dichlore
  const bubbles: React.ReactNode[] = [];
  if (run)
    for (let k = Math.max(0, Math.floor((t - 6) / 0.4)); k * 0.4 <= t; k++) {
      const age = t - k * 0.4;
      const ys = 160 + rnd(k, 8) * 50;
      const y = ys - age * 26;
      if (y < SURF + 2) continue;
      const x = aFace - dir * (3 + rnd(k, 9) * 6) + Math.sin(age * 5 + k) * 1.2;
      bubbles.push(<circle key={k} cx={x} cy={y} r={1.8 + rnd(k, 10) * 1.6} fill="#ECFCCB" stroke="#65A30D" strokeWidth={0.8} />);
    }
  const cloud = Math.min(0.45, t * 0.04);
  return (
    <g>
      <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      <rect x={BX0} y={SURF} width={BX1 - BX0} height={BOT - SURF} fill="#E0F2FE" opacity={0.85} />
      <path d={`M${BX0} ${RIM} L${BX0} ${BOT} L${BX1} ${BOT} L${BX1} ${RIM}`} fill="none" stroke="#64748B" strokeWidth={2} />
      <text x={200} y={BOT - 5} fontSize={9.3} fontWeight={900} fill={MUTED} textAnchor="middle">
        solution de chlorure d’étain
      </text>
      {cloud > 0.02 && <ellipse cx={anod} cy={SURF - 8} rx={24} ry={8} fill="#D9F99D" opacity={cloud} />}
      {ionEls}
      {/* électrodes en graphite */}
      {[EL, ER].map((x) => (
        <rect key={x} x={x - EW} y={ET} width={EW * 2} height={EB - ET} rx={2} fill={GRAPHITE} />
      ))}
      {tree}
      {bubbles}
      {/* générateur et fils */}
      <polyline points={`${EL},${ET} ${EL},${WY} ${GX - 5},${WY}`} fill="none" stroke="#475569" strokeWidth={2} />
      <polyline points={`${ER},${ET} ${ER},${WY} ${GX + 5},${WY}`} fill="none" stroke="#475569" strokeWidth={2} />
      <rect x={GX - 16} y={WY - 14} width={32} height={28} rx={5} fill={run ? '#FEF9C3' : '#F1F5F9'} stroke={INK} strokeWidth={1.4} />
      <line x1={minusX} y1={WY - 6} x2={minusX} y2={WY + 6} stroke={INK} strokeWidth={4} />
      <line x1={plusX} y1={WY - 11} x2={plusX} y2={WY + 11} stroke={INK} strokeWidth={1.8} />
      <text x={inv ? GX + 23 : GX - 23} y={WY + 15} fontSize={11} fontWeight={900} fill={BLUE} textAnchor="middle">
        −
      </text>
      <text x={inv ? GX - 23 : GX + 23} y={WY + 15} fontSize={10} fontWeight={900} fill={RED} textAnchor="middle">
        +
      </text>
      <text x={EL - 8} y={WY + 3} fontSize={9.3} fontWeight={900} fill={MUTED} textAnchor="end">
        {run ? 'générateur allumé' : 'générateur éteint'}
      </text>
      {run && dots.map((q, k) => <circle key={k} cx={q[0]} cy={q[1]} r={2.6} fill={BLUE} stroke="#FFFFFF" strokeWidth={0.7} />)}
      {labels && (
        <g className="sp2-fade">
          <Tag x={cath + (inv ? 42 : -42)} y={106} text="cathode (−)" color={BLUE} fs={9.3} />
          <Tag x={anod + (inv ? -42 : 42)} y={106} text="anode (+)" color={RED} fs={9.3} />
        </g>
      )}
      {ions && (
        <g className="sp2-fade">
          <Tag x={inv ? 340 : 46} y={162} text="cations Sn²⁺" color={SN} fs={9.3} />
          <Tag x={inv ? 46 : 354} y={162} text="anions Cl⁻" color={CL} fs={9.3} />
          <text x={inv ? 340 : 46} y={178} fontSize={10} fontWeight={900} fill={SN} textAnchor="middle">
            {inv ? '→' : '←'}
          </text>
          <text x={inv ? 46 : 354} y={178} fontSize={10} fontWeight={900} fill={CL} textAnchor="middle">
            {inv ? '←' : '→'}
          </text>
        </g>
      )}
      {!run && t > 0.5 && (
        <g className="sp2-fade">
          <Tag x={200} y={94} text="tout s’arrête" color={MUTED} fs={9.3} />
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Tout près des électrodes */

const ZCYC = 4.5;
const Zoom: React.FC<{ e: number; still?: boolean; side?: 'cathode' | 'anode' }> = ({ e, still, side }) => {
  const c = still ? 1.7 : e % ZCYC;
  const a = smooth((c - 0.6) / 2.2);
  const showC = side !== 'anode';
  const showA = side !== 'cathode';
  const y0 = 144;
  // cathode : bloc de graphite à gauche, quelques atomes d'étain déjà déposés
  const tinAt: Pt[] = [
    [76, 118],
    [76, 170],
    [89, 170],
  ];
  const ionX = 76 + 90 * (1 - a);
  // anode : bloc de graphite à droite ; deux ions Cl⁻ arrivent puis repartent ensemble en Cl₂
  const join = a > 0.85;
  const rise = Math.max(0, (a - 0.85) / 0.15);
  return (
    <g>
      <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      {!side && <line x1={200} y1={58} x2={200} y2={232} stroke="#E2E8F0" strokeWidth={1.4} strokeDasharray="4 3" />}
      {showC && (
        <g transform={side ? 'translate(96 0)' : undefined}>
          <rect x={14} y={58} width={180} height={174} rx={8} fill="#E0F2FE" opacity={0.7} />
          <rect x={14} y={58} width={56} height={174} fill={GRAPHITE} />
          {[...tinAt, ...(a < 0.9 ? [] : [[76, y0] as Pt])].map(([x, y], k) => (
            <g key={k}>
              <circle cx={x} cy={y} r={6.5} fill={TIN} stroke={TIN_EDGE} strokeWidth={1} />
              <text x={x} y={y + 2} fontSize={9.2} fontWeight={900} fill={INK} textAnchor="middle">
                Sn
              </text>
            </g>
          ))}
          {a < 0.95 &&
            [0, 1].map((k) => (
              <circle key={k} cx={58 + k * 8} cy={80 + a * (y0 - 80 - k * 6)} r={3} fill={BLUE} stroke="#FFFFFF" strokeWidth={0.7} opacity={a < 0.9 ? 1 : (0.95 - a) * 20} />
            ))}
          {a < 0.6 && (
            <text x={44} y={84 + a * (y0 - 84)} fontSize={9.3} fontWeight={900} fill="#93C5FD" textAnchor="middle">
              2 e⁻
            </text>
          )}
          {a < 0.9 && <IonDot x={ionX} y={y0} cat r={7.5} />}
          {a < 0.9 && (
            <text x={ionX} y={y0 + 18} fontSize={9.3} fontWeight={900} fill={SN} textAnchor="middle">
              Sn²⁺
            </text>
          )}
          <text x={42} y={70} fontSize={9.2} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
            cathode
          </text>
          <text x={140} y={70} fontSize={9.2} fontWeight={900} fill={MUTED} textAnchor="middle">
            solution
          </text>
          <Tag x={110} y={222} text="Sn²⁺ + 2 e⁻ → Sn : réduction" color={ORANGE} fs={9.3} />
        </g>
      )}
      {showA && (
        <g transform={side ? 'translate(-96 0)' : undefined}>
          <rect x={206} y={58} width={180} height={174} rx={8} fill="#E0F2FE" opacity={0.7} />
          <rect x={330} y={58} width={56} height={174} fill={GRAPHITE} />
          {!join &&
            [0, 1].map((k) => (
              <g key={k}>
                <IonDot x={322 - 80 * (1 - a) - k * 4} y={y0 - 12 + k * 24 - k * 12 * a} cat={false} r={7} />
                {a < 0.6 && (
                  <text x={322 - 80 * (1 - a) - k * 4 - 15} y={y0 - 10 + k * 24 - k * 12 * a} fontSize={9.3} fontWeight={900} fill={CL} textAnchor="middle">
                    Cl⁻
                  </text>
                )}
              </g>
            ))}
          {join && (
            <g transform={`translate(0 ${-rise * 50})`}>
              <circle cx={318} cy={y0 - 4} r={13} fill="#ECFCCB" stroke="#65A30D" strokeWidth={1} opacity={0.9} />
              <circle cx={314} cy={y0 - 4} r={5.5} fill={CL} />
              <circle cx={322} cy={y0 - 4} r={5.5} fill={CL} />
              <text x={318} y={y0 + 20} fontSize={7} fontWeight={900} fill={CL} textAnchor="middle">
                Cl₂
              </text>
            </g>
          )}
          {/* chaque Cl⁻ laisse un électron qui monte dans le graphite */}
          {a > 0.7 &&
            [0, 1].map((k) => (
              <circle key={k} cx={340 + k * 8} cy={y0 - (a - 0.7) * 200 - k * 6} r={3} fill={BLUE} stroke="#FFFFFF" strokeWidth={0.7} />
            ))}
          <text x={358} y={70} fontSize={9.2} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
            anode
          </text>
          <text x={260} y={70} fontSize={9.2} fontWeight={900} fill={MUTED} textAnchor="middle">
            solution
          </text>
          <Tag x={290} y={222} text="2 Cl⁻ → Cl₂ + 2 e⁻ : oxydation" color={PURPLE} fs={9.3} />
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Pile ou électrolyse */

const Compare: React.FC = () => (
  <g>
    <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
    {/* la pile */}
    <rect x={18} y={62} width={174} height={166} rx={10} fill="#F0FDF4" stroke="#86EFAC" strokeWidth={1.2} />
    <text x={105} y={80} fontSize={9.2} fontWeight={900} fill={GREEN} textAnchor="middle">
      une pile
    </text>
    <rect x={62} y={118} width={30} height={40} rx={4} fill="#FFFFFF" stroke={INK} strokeWidth={1.4} />
    <text x={77} y={142} fontSize={9.2} fontWeight={900} fill={INK} textAnchor="middle">
      pile
    </text>
    <circle cx={150} cy={138} r={14} fill="#FEF08A" opacity={0.7} />
    <circle cx={150} cy={138} r={8} fill="#FEF9C3" stroke={INK} strokeWidth={1.4} />
    <path d="M144 132 L156 144 M144 144 L156 132" stroke={INK} strokeWidth={1.2} />
    <line x1={94} y1={138} x2={130} y2={138} stroke={ORANGE} strokeWidth={2} />
    <path d="M128 133 L136 138 L128 143 Z" fill={ORANGE} />
    <text x={105} y={185} fontSize={9.2} fontWeight={900} fill={INK} textAnchor="middle">
      réaction spontanée
    </text>
    <text x={105} y={198} fontSize={9.2} fontWeight={900} fill={GREEN} textAnchor="middle">
      elle FOURNIT du courant
    </text>
    {/* l'électrolyse */}
    <rect x={208} y={62} width={174} height={166} rx={10} fill="#FFF7ED" stroke="#FDBA74" strokeWidth={1.2} />
    <text x={295} y={80} fontSize={9.2} fontWeight={900} fill={ORANGE} textAnchor="middle">
      une électrolyse
    </text>
    <rect x={232} y={122} width={36} height={32} rx={5} fill="#FEF9C3" stroke={INK} strokeWidth={1.4} />
    <text x={250} y={142} fontSize={9.3} fontWeight={900} fill={INK} textAnchor="middle">
      géné.
    </text>
    <path d="M318 118 L318 160 L356 160 L356 118" fill="#E0F2FE" stroke="#64748B" strokeWidth={1.6} />
    <rect x={326} y={110} width={5} height={42} fill={GRAPHITE} />
    <rect x={343} y={110} width={5} height={42} fill={GRAPHITE} />
    <line x1={270} y1={138} x2={308} y2={138} stroke={ORANGE} strokeWidth={2} />
    <path d="M306 133 L314 138 L306 143 Z" fill={ORANGE} />
    <text x={295} y={185} fontSize={9.2} fontWeight={900} fill={INK} textAnchor="middle">
      réaction forcée, non naturelle
    </text>
    <text x={295} y={198} fontSize={9.2} fontWeight={900} fill={ORANGE} textAnchor="middle">
      il faut lui FOURNIR du courant
    </text>
  </g>
);

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'cuve':
      return [T('chlorure d’étain, électrodes en '), T('graphite', MUTED)];
    case 'electrolyse':
      return [T('le courant passe : une '), T('électrolyse', ORANGE)];
    case 'migration':
      return [T('cations', SN), T(' → cathode ; '), T('anions', CL), T(' → anode')];
    case 'cathode':
      return [T('cathode : '), T('réduction', ORANGE), T(', dépôt d’étain')];
    case 'anode':
      return [T('anode : '), T('oxydation', PURPLE), T(', bulles de dichlore')];
    case 'regle':
      return [T('cathode = réduction', BLUE), T(' ; '), T('anode = oxydation', RED)];
    case 'priorite':
      return [T('réagissent : les '), T('plus forts', ORANGE)];
    case 'force':
      return [T('sans générateur : '), T('rien ne se passe', RED)];
    case 'inverse':
      return [T('électrolyse : une réaction '), T('forcée', ORANGE)];
  }
};

const RecapElectrolysis: React.FC = () => (
  <RecapCard
    title="À retenir : l’électrolyse"
    rows={[
      ['Électrolyse', 'réactions dues au passage du courant', ORANGE],
      ['Électrolyte', 'la solution où plongent les électrodes', MUTED],
      ['Cathode (pôle −)', 'les cations y vont : réduction', BLUE],
      ['Anode (pôle +)', 'oxydation', RED],
      ['Réaction', 'forcée, non naturelle', PURPLE],
    ]}
    formula={[T('cathode : réduction', BLUE), T('  ·  '), T('anode : oxydation', RED)]}
  />
);

/* ------------------------------------------------------------------ Scène */

interface Lab {
  scene: number;
  on: boolean;
  inv: boolean;
  acc: number;
  since: number;
  seen: string[];
}
const LAB0: Lab = { scene: -1, on: false, inv: false, acc: 0, since: 0, seen: [] };
const LAB_RUN = 4;

export const ElectrolysisStage: React.FC<StageProps<ElectrolysisState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<Lab>(LAB0);
  const L = lab.scene === sceneIndex ? lab : LAB0;
  const isLab = state.mode === 'lab';

  /* -------- manipulation : faire l'électrolyse, puis retourner le générateur -------- */
  const runT = L.acc + (L.on && !still ? e - L.since : 0);
  const key = L.inv ? 'droite' : 'gauche';
  const seenNow = runT >= LAB_RUN && !L.seen.includes(key) ? [...L.seen, key] : L.seen;
  const ok = seenNow.length >= 2;
  useEffect(() => {
    if (isLab && ok && markDone()) onInteractiveDone();
  }, [isLab, ok, markDone, onInteractiveDone]);
  const toggle = () => setLab({ ...L, scene: sceneIndex, on: !L.on, acc: runT, since: e, seen: seenNow });
  const flip = () => setLab({ scene: sceneIndex, on: false, inv: !L.inv, acc: 0, since: e, seen: seenNow });

  const controls = interactive && isLab && (
    <LabPanel
      fill={fill}
      title="Le générateur"
      buttons={[
        { key: 'on', label: L.on ? 'Éteindre' : 'Allumer', active: L.on },
        { key: 'inv', label: 'Retourner le générateur', active: L.inv },
      ]}
      onButton={(k) => (k === 'on' ? toggle() : flip())}
      result={
        L.on
          ? `Cathode à ${L.inv ? 'droite' : 'gauche'} (reliée au pôle −) : l’étain s’y dépose. Anode à ${L.inv ? 'gauche' : 'droite'} : bulles de dichlore.`
          : runT > 0
            ? 'Générateur éteint : plus de courant, plus de réaction.'
            : 'Générateur éteint : il ne se passe rien.'
      }
      hint={
        ok
          ? 'Bravo ! La cathode est toujours l’électrode reliée au pôle − : c’est là que les cations se réduisent.'
          : seenNow.length === 0
            ? 'Allume le générateur et regarde les deux électrodes pendant quelques secondes.'
            : 'Maintenant, retourne le générateur (on repart d’une cuve neuve) et rallume : où se forme le dépôt ?'
      }
    />
  );

  let body: React.ReactNode;
  if (state.mode === 'zoom') body = <Zoom e={e} still={still} side={state.side} />;
  else if (state.mode === 'compare') body = <Compare />;
  else if (isLab) body = <Bench t={runT} run={L.on && !still} inv={L.inv} labels />;
  else if (state.off) body = <Bench t={state.done ?? 0} run={false} inv={false} labels={state.labels} ions={state.ions} />;
  else {
    const c = still ? 6 : e % CYCLE;
    const op = still ? 1 : 0.25 + 0.75 * Math.min(1, (CYCLE - c) / FADE, e >= CYCLE ? c / FADE : 1);
    body = (
      <g opacity={op}>
        <Bench t={(state.done ?? 0) + c} run inv={false} labels={state.labels} ions={state.ions} />
      </g>
    );
  }

  return (
    <StageShell
      label="L'électrolyse d'une solution de chlorure d'étain entre deux électrodes en graphite"
      fill={fill}
      still={still}
      bg="#E2E8F0"
      controls={controls}
      controlsHost={controlsHost}
      overlay={state.overlay === 'recap' ? <RecapElectrolysis /> : undefined}
    >
      {body}
      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};
