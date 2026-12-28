/**
 * Charge et décharge d'un condensateur (1re C/D, leçon 4 « Le condensateur », mini-leçon 1). Fait avec le kit
 * partagé.
 * Le montage du cours : un générateur de 6 V, un interrupteur K à deux positions, un galvanomètre G, le
 * condensateur (armatures A et B, diélectrique entre les deux) et un voltmètre.
 *  - K en 1 : charge. Des électrons quittent A (qui devient +) et arrivent sur B (qui devient −) en passant par le
 *    générateur ; l'aiguille de G dévie à droite puis revient à zéro ; U monte de 0 à 6 V ;
 *  - K en 2 : décharge. Les électrons reviennent de B vers A par l'autre boucle ; l'aiguille dévie à gauche ; U
 *    retombe à 0 ;
 *  - K ouvert : rien ne bouge, le condensateur garde sa charge.
 * Les électrons ne traversent jamais le diélectrique : ceux qui arrivent au bout du trajet s'arrêtent sur
 * l'armature (ils deviennent les charges −), et un vide se creuse du côté de l'armature qu'ils quittent.
 * U suit la loi exponentielle (τ = 1,3 s, ralenti pour qu'on voie) ; le courant décroît de la même façon.
 * Décor « types » : les trois symboles (non polarisé, polarisé, à capacité variable).
 */
import React, { useEffect, useState } from 'react';
import type { StageProps } from '../types';
import { LabPanel, RecapCard, StageShell, Tag, TopCard } from '../parts/kit';
import { COL, T, fmt, useSceneClock, type Part } from '../parts/kitBase';

type CardKey = 'deux' | 'montage' | 'charge' | 'electrons' | 'opposes' | 'q' | 'transitoire' | 'decharge' | 'neutre' | 'types' | 'polarise';
type K = 0 | 1 | 2;

export interface CapacitorState {
  mode: 'circuit' | 'types' | 'lab';
  /** circuit : expérience rejouée en boucle (K passe en 1 ou en 2 au bout d'une seconde). */
  run?: 'charge' | 'decharge';
  /** circuit sans « run » : position de K et tension U (en V), figées. */
  k?: K;
  u?: number;
  /** la petite courbe du courant i(t). */
  chart?: boolean;
  /** image figée : temps écoulé depuis la manœuvre de K (0,6 s par défaut). */
  stillAt?: number;
  /** ce qu'on montre du doigt. */
  focus?: 'electrons' | 'charges' | 'galva' | 'dielectric' | 'montage';
  /** types : le condensateur polarisé mis en avant. */
  polar?: boolean;
  card?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, purple: PURPLE, red: RED, ink: INK, amber: AMBER, muted: MUTED } = COL;
const E0 = 6;
const TAU = 1.3;
const CYCLE = 11;
const FADE = 0.4;
const V0 = 150; // px/s des électrons pour le courant de départ
const GAP = 22;

/* ------------------------------------------------------------------ Géométrie */

const YT = 78; // fil du haut
const YB = 225; // fil du bas
const XG = 60; // générateur
const XR = 340; // boucle de décharge
const PX = 200; // axe central
const PY = 100; // pivot de K
const C1: [number, number] = [170, YT];
const C2: [number, number] = [230, YT];
const GY = 132; // galvanomètre
const GR = 16;
const AY = 170; // armature A
const BY = 186; // armature B
const PW = 32; // demi-largeur des armatures

type Pt = [number, number];
const PATH_CHARGE: Pt[] = [
  [PX, AY - 2],
  [PX, PY],
  C1,
  [XG, YT],
  [XG, YB],
  [PX, YB],
  [PX, BY + 2],
];
const PATH_DECHARGE: Pt[] = [
  [PX, BY + 2],
  [PX, YB],
  [XR, YB],
  [XR, YT],
  C2,
  [PX, PY],
  [PX, AY - 2],
];
const lengthOf = (p: Pt[]) => p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
const pointAt = (p: Pt[], d: number): Pt => {
  let rest = d;
  for (let i = 1; i < p.length; i++) {
    const l = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
    if (rest <= l) return [p[i - 1][0] + ((p[i][0] - p[i - 1][0]) * rest) / l, p[i - 1][1] + ((p[i][1] - p[i - 1][1]) * rest) / l];
    rest -= l;
  }
  return p[p.length - 1];
};

/* ------------------------------------------------------------------ Physique */

interface Phase {
  k: K;
  /** temps écoulé depuis la dernière manœuvre de K (s). */
  dt: number;
  /** tension au moment de la manœuvre. */
  u0: number;
}
const uOf = ({ k, dt, u0 }: Phase) => (k === 1 ? E0 - (E0 - u0) * Math.exp(-dt / TAU) : k === 2 ? u0 * Math.exp(-dt / TAU) : u0);
/** courant relatif (1 = courant du début d'une charge complète) ; > 0 : charge, < 0 : décharge. */
const iOf = ({ k, dt, u0 }: Phase) => (k === 1 ? ((E0 - u0) / E0) * Math.exp(-dt / TAU) : k === 2 ? (-u0 / E0) * Math.exp(-dt / TAU) : 0);
/** distance parcourue par les électrons depuis la manœuvre. */
const sOf = ({ k, dt, u0 }: Phase) => {
  const a = k === 1 ? (E0 - u0) / E0 : k === 2 ? u0 / E0 : 0;
  return V0 * TAU * a * (1 - Math.exp(-dt / TAU));
};

/* ------------------------------------------------------------------ Le montage */

const Circuit: React.FC<{ ph: Phase; chartPts?: Pt[]; focus?: CapacitorState['focus'] }> = ({ ph, chartPts, focus }) => {
  const u = uOf(ph);
  const i = iOf(ph);
  const s = sOf(ph);
  const n = Math.round((7 * u) / E0);
  const blade: Pt = ph.k === 1 ? C1 : ph.k === 2 ? C2 : [PX, YT - 6];
  const path = ph.k === 1 ? PATH_CHARGE : ph.k === 2 ? PATH_DECHARGE : null;
  const L = path ? lengthOf(path) : 0;
  // électrons dessinés seulement quand cette manœuvre en met en mouvement
  const moving = ph.k === 1 ? ph.u0 < E0 - 0.01 : ph.k === 2 ? ph.u0 > 0.01 : false;
  const dots: Pt[] = [];
  if (path && moving) for (let d = 0; d + s <= L - 2; d += GAP) dots.push(pointAt(path, d + s));
  const phi = 55 * Math.max(-1, Math.min(1, i));
  const wire = (pts: Pt[], key: string) => <polyline key={key} points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke="#475569" strokeWidth={2} strokeLinejoin="round" />;
  const hot = Math.abs(i) > 0.04;
  return (
    <g>
      <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      {/* fils */}
      {wire(
        [
          [C1[0], YT],
          [XG, YT],
          [XG, 140],
        ],
        'g1',
      )}
      {wire(
        [
          [XG, 152],
          [XG, YB],
          [XR, YB],
          [XR, YT],
          [C2[0], YT],
        ],
        'g2',
      )}
      {wire(
        [
          [PX, PY],
          [PX, GY - GR],
        ],
        'g3',
      )}
      {wire(
        [
          [PX, GY + GR],
          [PX, AY],
        ],
        'g4',
      )}
      {wire(
        [
          [PX, BY],
          [PX, YB],
        ],
        'g5',
      )}
      {/* le générateur */}
      <line x1={XG - 14} y1={140} x2={XG + 14} y2={140} stroke={INK} strokeWidth={2.4} />
      <line x1={XG - 7} y1={152} x2={XG + 7} y2={152} stroke={INK} strokeWidth={4} />
      <text x={XG - 22} y={138} fontSize={9.2} fontWeight={900} fill={RED}>
        +
      </text>
      <text x={XG + 18} y={150} fontSize={9.2} fontWeight={900} fill={INK}>
        6 V
      </text>
      {/* l'interrupteur K */}
      <circle cx={C1[0]} cy={C1[1]} r={2.6} fill={INK} />
      <circle cx={C2[0]} cy={C2[1]} r={2.6} fill={INK} />
      <text x={C1[0] - 3} y={YT - 7} fontSize={9.2} fontWeight={900} fill={INK}>
        1
      </text>
      <text x={C2[0] - 2} y={YT - 7} fontSize={9.2} fontWeight={900} fill={INK}>
        2
      </text>
      <line x1={PX} y1={PY} x2={blade[0]} y2={blade[1]} stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <circle cx={PX} cy={PY} r={2.8} fill={INK} />
      <text x={PX + 6} y={PY + 9} fontSize={8.5} fontWeight={900} fill={INK}>
        K
      </text>
      {/* le condensateur */}
      <rect x={PX - PW} y={AY + 2} width={PW * 2} height={BY - AY - 4} fill="#FEF3C7" opacity={focus === 'dielectric' ? 1 : 0.7} />
      <line x1={PX - PW} y1={AY} x2={PX + PW} y2={AY} stroke={RED} strokeWidth={3.5} />
      <line x1={PX - PW} y1={BY} x2={PX + PW} y2={BY} stroke={BLUE} strokeWidth={3.5} />
      <text x={PX - PW - 10} y={AY + 3} fontSize={8.7} fontWeight={900} fill={RED}>
        A
      </text>
      <text x={PX - PW - 10} y={BY + 4} fontSize={8.5} fontWeight={900} fill={BLUE}>
        B
      </text>
      {Array.from({ length: n }, (_, k) => {
        const x = PX - PW + 6 + (k * (PW * 2 - 12)) / 6;
        return (
          <g key={k}>
            <text x={x} y={AY - 4} fontSize={8} fontWeight={900} fill={RED} textAnchor="middle">
              +
            </text>
            <text x={x} y={BY + 10} fontSize={9} fontWeight={900} fill={BLUE} textAnchor="middle">
              −
            </text>
          </g>
        );
      })}
      {/* le voltmètre */}
      <line x1={PX + PW} y1={AY} x2={252} y2={AY} stroke="#94A3B8" strokeWidth={1.2} />
      <line x1={PX + PW} y1={BY} x2={252} y2={BY} stroke="#94A3B8" strokeWidth={1.2} />
      <rect x={252} y={160} width={72} height={36} rx={6} fill="#0F172A" />
      <text x={288} y={183} fontSize={11} fontWeight={900} fill="#86EFAC" textAnchor="middle">
        {`U = ${fmt(u, 1)} V`}
      </text>
      <text x={288} y={208} fontSize={9.3} fontWeight={900} fill={MUTED} textAnchor="middle">
        voltmètre
      </text>
      {/* les électrons */}
      {dots.map((p, k) => (
        <circle key={k} cx={p[0]} cy={p[1]} r={3.1} fill={BLUE} stroke="#FFFFFF" strokeWidth={0.8} />
      ))}
      {/* le galvanomètre (par-dessus le fil et les électrons) */}
      <circle cx={PX} cy={GY} r={GR} fill="#FFFFFF" stroke={focus === 'galva' ? ORANGE : INK} strokeWidth={focus === 'galva' ? 2.4 : 1.6} />
      <path d={`M${PX - 12.3} ${GY - 0.6} A15 15 0 0 1 ${PX + 12.3} ${GY - 0.6}`} fill="none" stroke="#CBD5E1" strokeWidth={1} />
      <line x1={PX} y1={GY - 7} x2={PX} y2={GY - 4} stroke={MUTED} strokeWidth={1} />
      <line x1={PX} y1={GY + 8} x2={PX + 14 * Math.sin((phi * Math.PI) / 180)} y2={GY + 8 - 14 * Math.cos((phi * Math.PI) / 180)} stroke={RED} strokeWidth={1.8} strokeLinecap="round" />
      <circle cx={PX} cy={GY + 8} r={2} fill={INK} />
      <text x={PX + GR + 4} y={GY + 4} fontSize={9.2} fontWeight={900} fill={INK}>
        G
      </text>
      {hot && (
        // le sens du courant, entre K et G : vers le bas pendant la charge, vers le haut pendant la décharge
        <g opacity={Math.min(1, Math.abs(i) * 4)}>
          <line x1={PX - 9} y1={i > 0 ? 102 : 114} x2={PX - 9} y2={i > 0 ? 110 : 106} stroke={ORANGE} strokeWidth={1.8} />
          <path d={i > 0 ? `M${PX - 12} 109 L${PX - 9} 115 L${PX - 6} 109 Z` : `M${PX - 12} 107 L${PX - 9} 101 L${PX - 6} 107 Z`} fill={ORANGE} />
          <text x={PX - 15} y={112} fontSize={9.2} fontWeight={900} fill={ORANGE} textAnchor="end">
            i
          </text>
        </g>
      )}
      {/* la petite courbe du courant */}
      {chartPts && (
        <g className="sp2-fade">
          <rect x={250} y={88} width={80} height={60} rx={6} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={1} />
          <line x1={258} y1={118} x2={324} y2={118} stroke={MUTED} strokeWidth={1} />
          <line x1={258} y1={94} x2={258} y2={142} stroke={MUTED} strokeWidth={1} />
          <text x={262} y={101} fontSize={9.3} fontWeight={900} fill={ORANGE}>
            i
          </text>
          <text x={322} y={128} fontSize={9.3} fontWeight={900} fill={MUTED} textAnchor="end">
            t
          </text>
          {chartPts.length > 1 && <polyline points={chartPts.map((p) => p.join(',')).join(' ')} fill="none" stroke={ORANGE} strokeWidth={1.8} />}
        </g>
      )}
      {/* repères */}
      {focus === 'electrons' && path && (
        <g className="sp2-fade">
          <Tag x={ph.k === 2 ? 285 : 118} y={YT - 8} text="électrons" color={BLUE} fs={9.2} />
        </g>
      )}
      {focus === 'dielectric' && (
        <g className="sp2-fade">
          <Tag x={116} y={AY - 6} text="armatures A et B" color={PURPLE} fs={8.5} />
          <Tag x={112} y={BY - 2} text="diélectrique (isolant)" color={AMBER} fs={7.7} />
        </g>
      )}
      {focus === 'charges' && n > 0 && (
        <g className="sp2-fade">
          <Tag x={118} y={AY - 4} text={`${n} charges +`} color={RED} fs={9.3} />
          <Tag x={118} y={BY + 12} text={`${n} charges −`} color={BLUE} fs={9.3} />
        </g>
      )}
      {focus === 'montage' && (
        <g className="sp2-fade">
          <Tag x={XG + 2} y={176} text="générateur" color={INK} fs={9.3} />
          <Tag x={PX + 46} y={GY - 16} text="galvanomètre" color={ORANGE} fs={8.1} />
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Les trois symboles */

const Types: React.FC<{ polar?: boolean }> = ({ polar }) => {
  const plates = (x: number, kind: 'np' | 'p' | 'v') => {
    const y = 128;
    return (
      <g>
        <line x1={x - 40} y1={y} x2={x - 7} y2={y} stroke={INK} strokeWidth={2} />
        <line x1={x + 7} y1={y} x2={x + 40} y2={y} stroke={INK} strokeWidth={2} />
        {kind === 'p' ? (
          <g>
            <rect x={x - 9} y={y - 16} width={5} height={32} fill="#FFFFFF" stroke={INK} strokeWidth={1.6} />
            <rect x={x + 4} y={y - 16} width={5} height={32} fill={INK} stroke={INK} strokeWidth={1.6} />
            <text x={x - 18} y={y - 10} fontSize={11} fontWeight={900} fill={RED} textAnchor="middle">
              +
            </text>
          </g>
        ) : (
          <g>
            <line x1={x - 6} y1={y - 16} x2={x - 6} y2={y + 16} stroke={INK} strokeWidth={3} />
            <line x1={x + 6} y1={y - 16} x2={x + 6} y2={y + 16} stroke={INK} strokeWidth={3} />
          </g>
        )}
        {kind === 'v' && (
          <g>
            <line x1={x - 18} y1={y + 18} x2={x + 16} y2={y - 16} stroke={PURPLE} strokeWidth={1.8} />
            <path d={`M${x + 20} ${y - 20} L${x + 10} ${y - 17} L${x + 17} ${y - 10} Z`} fill={PURPLE} />
          </g>
        )}
      </g>
    );
  };
  return (
    <g>
      <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      {plates(72, 'np')}
      {plates(200, 'p')}
      {plates(328, 'v')}
      <text x={72} y={172} fontSize={9.2} fontWeight={900} fill={INK} textAnchor="middle">
        non polarisé
      </text>
      <text x={200} y={172} fontSize={9.2} fontWeight={900} fill={INK} textAnchor="middle">
        polarisé
      </text>
      <text x={200} y={184} fontSize={9.3} fontWeight={900} fill={MUTED} textAnchor="middle">
        (électrochimique)
      </text>
      <text x={328} y={172} fontSize={9.2} fontWeight={900} fill={INK} textAnchor="middle">
        à capacité variable
      </text>
      {polar ? (
        <g className="sp2-fade">
          <rect x={146} y={88} width={108} height={104} rx={10} fill="none" stroke={RED} strokeWidth={2} strokeDasharray="5 3" />
          <Tag x={200} y={214} text="sa borne + vers le + du générateur" color={RED} fs={9.2} />
        </g>
      ) : (
        <Tag x={72} y={214} text="dans les deux sens" color={GREEN} fs={9.3} />
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'deux':
      return [T('deux armatures + un '), T('isolant', AMBER)];
    case 'montage':
      return [T('générateur, K, '), T('galvanomètre', ORANGE), T(', voltmètre')];
    case 'charge':
      return [T('K en 1 : '), T('la charge', GREEN), T(', U monte à 6 V')];
    case 'electrons':
      return [T('des électrons quittent A, arrivent sur B', BLUE)];
    case 'opposes':
      return [T('charges opposées : '), T('QA = −QB', RED)];
    case 'q':
      return [T('charge du condensateur : '), T('Q = QA', RED)];
    case 'transitoire':
      return [T('courant '), T('transitoire', ORANGE), T(' : il s’annule')];
    case 'decharge':
      return [T('K en 2 : '), T('la décharge', PURPLE), T(', courant inverse')];
    case 'neutre':
      return [T('QA = QB = 0', GREEN), T(' : armatures neutres')];
    case 'types':
      return [T('trois symboles de condensateurs')];
    case 'polarise':
      return [T('polarisé : '), T('sens de branchement imposé', RED)];
  }
};

const RecapCapacitor: React.FC = () => (
  <RecapCard
    title="À retenir : le condensateur"
    rows={[
      ['Condensateur', 'deux armatures, un isolant entre', AMBER],
      ['Charge (K en 1)', 'A devient +, B devient −', GREEN],
      ['Charges', 'QA = −QB ; Q = QA', RED],
      ['Courant', 'transitoire : il s’annule', ORANGE],
      ['Décharge (K en 2)', 'courant inverse, QA = QB = 0', PURPLE],
    ]}
    formula={[T('Q = QA = −QB', RED)]}
  />
);

/* ------------------------------------------------------------------ Scène */

interface Lab {
  scene: number;
  k: K;
  t0: number;
  u0: number;
  seen: string[];
}
const LAB0: Lab = { scene: -1, k: 0, t0: 0, u0: 0, seen: [] };

export const CapacitorStage: React.FC<StageProps<CapacitorState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<Lab>(LAB0);
  const L = lab.scene === sceneIndex ? lab : LAB0;
  const isLab = state.mode === 'lab';

  /* -------- l'état du circuit -------- */
  let ph: Phase;
  let op = 1;
  let runT = 0;
  if (isLab) ph = { k: L.k, dt: still ? 0 : e - L.t0, u0: L.u0 };
  else if (state.run) {
    const c = still ? 1 + (state.stillAt ?? 0.6) : e % CYCLE;
    runT = Math.max(0, c - 1);
    const u0 = state.run === 'charge' ? 0 : E0;
    ph = c < 1 ? { k: 0, dt: 0, u0 } : { k: state.run === 'charge' ? 1 : 2, dt: runT, u0 };
    if (!still) op = 0.25 + 0.75 * Math.min(1, (CYCLE - c) / FADE, e >= CYCLE ? c / FADE : 1);
  } else ph = { k: state.k ?? 0, dt: 0, u0: state.u ?? 0 };
  const u = uOf(ph);
  const i = iOf(ph);

  // la petite courbe i(t) : de la manœuvre jusqu'à maintenant (8 s sur la largeur)
  let chartPts: Pt[] | undefined;
  if (state.chart && state.run) {
    chartPts = [];
    const sign = state.run === 'charge' ? 1 : -1;
    const tMax = Math.min(8, runT);
    for (let t = 0; t <= tMax + 1e-9; t += 0.1) chartPts.push([258 + (t / 8) * 64, 118 - sign * 21 * Math.exp(-t / TAU)]);
  }

  /* -------- manipulation : une charge complète, puis une décharge complète -------- */
  const seenNow = [...L.seen];
  if (isLab && u >= E0 - 0.15 && !seenNow.includes('chargé')) seenNow.push('chargé');
  if (isLab && u <= 0.15 && L.k === 2 && seenNow.includes('chargé') && !seenNow.includes('déchargé')) seenNow.push('déchargé');
  const ok = seenNow.includes('déchargé');
  useEffect(() => {
    if (isLab && ok && markDone()) onInteractiveDone();
  }, [isLab, ok, markDone, onInteractiveDone]);
  const setK = (k: K) => {
    if (k === L.k) return;
    setLab({ scene: sceneIndex, k, t0: e, u0: u, seen: seenNow });
  };

  const controls = interactive && isLab && (
    <LabPanel
      fill={fill}
      title="Manœuvre l’interrupteur K"
      buttons={[
        { key: '1', label: 'K en 1 (charge)', active: L.k === 1 },
        { key: '0', label: 'K ouvert', active: L.k === 0 },
        { key: '2', label: 'K en 2 (décharge)', active: L.k === 2 },
      ]}
      onButton={(key) => setK(Number(key) as K)}
      result={`U = ${fmt(u, 1)} V ; courant ${Math.abs(i) < 0.02 ? 'nul' : i > 0 ? 'de charge, il diminue' : 'de décharge (sens inverse), il diminue'}`}
      hint={
        ok
          ? 'Bravo ! Charge : U monte à 6 V et le courant s’annule. Décharge : courant inverse, U retombe à 0.'
          : !seenNow.includes('chargé')
            ? 'Mets K en 1 et attends que le condensateur soit chargé (U = 6 V). Tu peux aussi ouvrir K en route : U ne bouge plus.'
            : 'Il est chargé. Maintenant, mets K en 2 et regarde l’aiguille et les électrons.'
      }
    />
  );

  return (
    <StageShell
      label="Le condensateur : charge et décharge"
      fill={fill}
      still={still}
      bg="#E2E8F0"
      controls={controls}
      controlsHost={controlsHost}
      overlay={state.overlay === 'recap' ? <RecapCapacitor /> : undefined}
    >
      {state.mode === 'types' ? (
        <Types polar={state.polar} />
      ) : (
        <g opacity={op}>
          <Circuit ph={ph} chartPts={chartPts} focus={state.focus} />
        </g>
      )}
      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};
