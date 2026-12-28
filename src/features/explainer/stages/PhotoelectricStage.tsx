/**
 * L'effet photoélectrique (Tle C/D, leçon 17 « Modèle corpusculaire de la lumière », mini-leçon 1).
 * Fait avec le kit partagé.
 * Décors :
 *  - « bench » : l'expérience classique — une plaque de zinc posée sur un électroscope chargé négativement (les
 *    deux feuilles s'écartent). Éclairée par une lampe à ultraviolets, la plaque perd ses électrons (on les dessine
 *    qui partent) et les feuilles retombent ; avec une plaque de verre (qui arrête les ultraviolets) ou une lampe
 *    ordinaire très puissante : rien. L'expérience se rejoue toutes les 10 s (on ne rate pas l'instant après une
 *    question) ;
 *  - « zoom » : la surface du métal vue de très près — les photons (petits paquets d'onde, plus serrés pour les
 *    ultraviolets) arrivent un par un ; chacun donne son énergie d'un bloc à un électron ; jauge « énergie d'un
 *    photon » / « pour arracher un électron » ; plus intense = plus de photons, pas plus d'énergie chacun ;
 *  - « roles » : l'effet photoélectrique (lumière → électrons) à côté d'une lampe (électrons → lumière) ;
 *  - « dual » : la diffraction (une onde) à côté de l'effet photoélectrique (des grains) ;
 *  - « lab » : l'élève choisit la lumière, règle l'intensité, met ou enlève le verre, recharge la plaque.
 * Énergies (longueurs des barres seulement, aucune valeur affichée) : rouge 1,8 eV, jaune 2,1, bleu 2,7,
 * ultraviolets d'une lampe à vapeur de mercure 4,9 ; il faut ≈ 4,3 eV pour arracher un électron au zinc.
 */
import React, { useState } from 'react';
import type { StageProps } from '../types';
import { Label, LabPanel, RecapCard, StageShell, Tag, TopCard } from '../parts/kit';
import { COL, STILL_E, T, useSceneClock, type Part } from '../parts/kitBase';

type Light = 'rouge' | 'jaune' | 'bleu' | 'uv';
type Lamp = Light | 'blanche';
type CardKey =
  | 'charge'
  | 'uv'
  | 'def'
  | 'verre'
  | 'visible'
  | 'photon'
  | 'bloc'
  | 'assez'
  | 'rouge'
  | 'piege'
  | 'nombre'
  | 'convenable'
  | 'roles'
  | 'dual';

export interface PhotoState {
  mode: 'bench' | 'zoom' | 'roles' | 'dual' | 'lab';
  /** lumière de la lampe (absente : lampe éteinte). */
  light?: Lamp;
  /** plaque de verre entre la lampe et le zinc. */
  glass?: boolean;
  intense?: boolean;
  /** bench : la lampe s'allume après un instant et l'expérience se rejoue. */
  replay?: boolean;
  names?: boolean;
  /** zoom : jauge « énergie d'un photon ». */
  gauge?: boolean;
  /** étiquettes « effet photoélectrique » et « photoélectrons ». */
  def?: boolean;
  card?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, purple: PURPLE, red: RED, ink: INK, amber: AMBER, muted: MUTED, sky: SKY } = COL;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

const HUE: Record<Lamp, string> = { rouge: '#EF4444', jaune: '#FACC15', bleu: '#3B82F6', uv: '#A855F7', blanche: '#FDE68A' };
const CYCLES: Record<Light, number> = { rouge: 2, jaune: 2.4, bleu: 3, uv: 5 };
const ENERGY: Record<Light, number> = { rouge: 1.8, jaune: 2.1, bleu: 2.7, uv: 4.9 };
const W_ZINC = 4.3;
const NAME: Record<Light, string> = { rouge: 'rouge', jaune: 'jaune', bleu: 'bleue', uv: 'ultraviolets' };

/* ------------------------------------------------------------------ Temps de l'expérience */

/** Décharge : q = q₀·exp(−K·f·t), f = intensité relative. */
const K = 0.38;
/** électrons dessinés par seconde (intensité normale). */
const RATE = 6;
/** durée de vol d'un électron dessiné. */
const LIFE = 0.75;
const CYCLE = 10;
const T_ON = 1.2;
const FADE = 0.35;

/** Électrons qui quittent la plaque : émis de tOn à tStop, au rythme rate. */
const flying = (tOn: number, tStop: number, rate: number, t: number) => {
  const out: { k: number; x: number; y: number; op: number }[] = [];
  const kMin = Math.max(0, Math.ceil((t - LIFE - tOn) * rate));
  const kMax = Math.floor((Math.min(t, tStop) - tOn) * rate);
  for (let k = kMin; k <= kMax; k++) {
    const a = t - (tOn + k / rate);
    if (a < 0 || a > LIFE) continue;
    const x0 = 176 + ((k * 29) % 68);
    const vx = (((k * 13) % 7) - 3) * 9;
    const vy = 55 + ((k * 17) % 21);
    out.push({ k, x: x0 + vx * a, y: 96 - vy * a, op: a < 0.4 ? 1 : 1 - (a - 0.4) / (LIFE - 0.4) });
  }
  return out;
};

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'charge':
      return [T('plaque chargée '), T('−', BLUE), T(' : les feuilles '), T('s’écartent', AMBER)];
    case 'uv':
      return [T('ultraviolets', PURPLE), T('  →  la plaque '), T('perd ses électrons', BLUE)];
    case 'def':
      return [T('électrons arrachés  =  '), T('photoélectrons', BLUE)];
    case 'verre':
      return [T('le verre arrête les '), T('ultraviolets', PURPLE), T('  →  '), T('rien', RED)];
    case 'visible':
      return [T('lumière visible très forte  →  '), T('rien', RED)];
    case 'photon':
      return [T('la lumière : des grains, les '), T('photons', PURPLE)];
    case 'bloc':
      return [T('un photon  →  '), T('un électron', BLUE), T(', d’un bloc', AMBER)];
    case 'assez':
      return [T('assez d’énergie', GREEN), T('  →  l’électron s’échappe')];
    case 'rouge':
      return [T('photon rouge : '), T('trop peu d’énergie', RED), T('  →  rien')];
    case 'piege':
      return [T('plus intense = '), T('plus de photons', AMBER), T(', même énergie')];
    case 'nombre':
      return [T('intensité → '), T('nombre', AMBER), T('  ·  fréquence → '), T('énergie', PURPLE)];
    case 'convenable':
      return [T('convenable', GREEN), T(' = fréquence assez grande')];
    case 'roles':
      return [T('lumière', PURPLE), T(' → électrons  ·  lampe : '), T('l’inverse', AMBER)];
    case 'dual':
      return [T('onde', BLUE), T(' et '), T('grains', PURPLE), T(' : la '), T('dualité', GREEN)];
  }
};

/* ------------------------------------------------------------------ Dessins */

const Electron: React.FC<{ x: number; y: number; r?: number; op?: number }> = ({ x, y, r = 3.4, op = 1 }) => (
  <g opacity={op}>
    <circle cx={x} cy={y} r={r} fill={BLUE} stroke="#BFDBFE" strokeWidth={0.8} />
    <line x1={x - r * 0.45} y1={y} x2={x + r * 0.45} y2={y} stroke="#FFFFFF" strokeWidth={1.1} strokeLinecap="round" />
  </g>
);

/** Photon : petit paquet d'onde orienté selon (ux, uy) ; plus de « vagues » = fréquence plus grande. */
const Packet: React.FC<{ x: number; y: number; ux: number; uy: number; color: string; cycles: number; t: number; len?: number; amp?: number }> = ({
  x,
  y,
  ux,
  uy,
  color,
  cycles,
  t,
  len = 22,
  amp = 3.6,
}) => {
  const pts: string[] = [];
  const N = 28;
  for (let j = 0; j <= N; j++) {
    const s = -len / 2 + (len * j) / N;
    const o = amp * Math.sin((Math.PI * j) / N) * Math.sin(2 * Math.PI * cycles * (j / N) - 8 * t);
    pts.push(`${(x + ux * s - uy * o).toFixed(1)},${(y + uy * s + ux * o).toFixed(1)}`);
  }
  return (
    <g>
      <circle cx={x} cy={y} r={7} fill={color} opacity={0.22} />
      <polyline points={pts.join(' ')} fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

const LampBox: React.FC<{ on: boolean; color: string }> = ({ on, color }) => (
  <g>
    <path d="M18 70 Q8 78 6 92" fill="none" stroke="#1E293B" strokeWidth={2} />
    <rect x={18} y={50} width={58} height={28} rx={7} fill="#334155" />
    <rect x={72} y={54} width={9} height={20} rx={2} fill="#1E293B" />
    {on && <circle cx={83} cy={64} r={12} fill={color} opacity={0.3} />}
    <circle cx={83} cy={64} r={6.5} fill={on ? color : '#64748B'} stroke={on ? '#FFFFFF' : '#475569'} strokeWidth={1.2} />
  </g>
);

/** Faisceau de la lampe vers la plaque ; arrêté par le verre si blocked. */
const Beam: React.FC<{ color: string; blocked: boolean; op: number; t: number }> = ({ color, blocked, op, t }) => {
  const poly = blocked ? '83,58 116,66.7 116,82.4 83,72' : '83,58 246,100 174,100 83,72';
  const stripes: [number, number][] = [
    [61, 192],
    [65, 210],
    [69, 228],
  ];
  return (
    <g>
      <polygon points={poly} fill={color} opacity={op} />
      {stripes.map(([y0, x1]) => {
        const xe = blocked ? 116 : x1;
        const ye = y0 + ((100 - y0) * (xe - 83)) / (x1 - 83);
        return <line key={y0} x1={83} y1={y0} x2={xe} y2={ye} stroke={color} strokeWidth={1.3} strokeDasharray="8 12" strokeDashoffset={-t * 50} opacity={0.85} />;
      })}
    </g>
  );
};

const Electroscope: React.FC<{ q: number }> = ({ q }) => {
  const th = ((5 + 31 * q) * Math.PI) / 180;
  const hx = 210;
  const hy = 178;
  const lf = 40;
  const n = Math.round(6 * q);
  return (
    <g>
      <rect x={172} y={138} width={76} height={94} rx={10} fill="#E0F2FE" opacity={0.55} />
      <line x1={hx} y1={106} x2={hx} y2={hy} stroke="#64748B" strokeWidth={3} />
      {[-1, 1].map((sg) => (
        <line key={sg} x1={hx} y1={hy} x2={hx + sg * lf * Math.sin(th)} y2={hy + lf * Math.cos(th)} stroke="#F59E0B" strokeWidth={4} strokeLinecap="round" />
      ))}
      {q > 0.25 &&
        [-1, 1].map((sg) => (
          <text key={`m${sg}`} x={hx + sg * (lf * 0.62 * Math.sin(th) + 7)} y={hy + lf * 0.62 * Math.cos(th) + 3} fontSize={10} fontWeight={900} fill={BLUE} textAnchor="middle">
            −
          </text>
        ))}
      <rect x={172} y={138} width={76} height={94} rx={10} fill="none" stroke="#7DD3FC" strokeWidth={1.5} />
      <rect x={201} y={132} width={18} height={12} rx={2} fill="#1E293B" />
      <rect x={164} y={230} width={92} height={6} rx={2} fill="#475569" />
      {/* plaque de zinc et ses charges en trop */}
      <rect x={168} y={100} width={84} height={6} rx={1.5} fill="#94A3B8" stroke="#475569" strokeWidth={1} />
      {Array.from({ length: n }, (_, i) => (
        <text key={`p${i}`} x={180 + 12 * i} y={97} fontSize={11} fontWeight={900} fill={BLUE} textAnchor="middle">
          −
        </text>
      ))}
    </g>
  );
};

const RecapPhoto: React.FC = () => (
  <RecapCard
    title="À retenir : l’effet photoélectrique"
    rows={[
      ['Ce qui se passe', 'la lumière arrache des électrons', BLUE],
      ['Électrons émis', 'des photoélectrons', GREEN],
      ['Condition', 'des photons assez énergétiques', AMBER],
      ['Intensité', 'plus de photons, pas plus d’énergie', RED],
      ['Explication', 'modèle corpusculaire : les photons', PURPLE],
    ]}
    formula={[T('photon '), T('assez énergétique', GREEN), T(' → '), T('électron', BLUE)]}
  />
);

/* ------------------------------------------------------------------ Vue de très près */

const NS = 10;
const SX = (i: number) => 33 + 26 * i;
const SY = 199;
const DIRX = 0.447;
const DIRY = 0.894;
const PL = 145;
const TRAVEL = PL / 160;
const REFILL = 0.9;

const ZoomView: React.FC<{ light: Light; intense: boolean; names: boolean; gauge: boolean; t: number }> = ({ light, intense, names, gauge, t }) => {
  const rate = intense ? 7 : 1.6;
  const ok = ENERGY[light] > W_ZINC;
  const hue = HUE[light];
  const t0 = 0.25;
  const kMax = Math.floor((t - t0) * rate);
  const span = Math.ceil((TRAVEL + 2.4) * rate);
  const photons: { k: number; x: number; y: number }[] = [];
  const flashes: { k: number; x: number; b: number }[] = [];
  const outs: { k: number; x: number; y: number; op: number }[] = [];
  const slotHit = new Map<number, number>();
  for (let k = Math.max(0, kMax - span); k <= kMax; k++) {
    const a = t - (t0 + k / rate);
    if (a < 0) continue;
    const s = (k * 3 + 1) % NS;
    if (a < TRAVEL) {
      const r = 1 - a / TRAVEL;
      photons.push({ k, x: SX(s) - DIRX * PL * r, y: SY - DIRY * PL * r });
      continue;
    }
    const b = a - TRAVEL;
    if (b < 0.3) flashes.push({ k, x: SX(s), b });
    const prev = slotHit.get(s);
    if (prev === undefined || b < prev) slotHit.set(s, b);
    if (ok && b < 2.4) {
      const y = SY - 5 - 80 * b;
      outs.push({ k, x: SX(s) + ((k % 3) - 1) * 20 * b, y, op: clamp01((y - 58) / 30) });
    }
  }
  const count = ok && t >= t0 + TRAVEL ? Math.floor((t - t0 - TRAVEL) * rate) + 1 : 0;
  // électrons du bord du métal : absents un moment après avoir été arrachés, secoués si le photon n'a pas suffi
  const slots = Array.from({ length: NS }, (_, i) => {
    const b = slotHit.get(i);
    let op = 1;
    let dx = 0;
    if (b !== undefined) {
      if (ok) op = b < REFILL ? 0 : b < REFILL + 0.3 ? (b - REFILL) / 0.3 : 1;
      else if (b < 0.5) dx = 2.4 * Math.sin(55 * b) * (1 - b / 0.5);
    }
    return { op, dx };
  });
  // l'étiquette « électron » se pose sur un électron bien présent
  const named = [7, 5, 8, 3, 6].find((i) => slots[i].op === 1) ?? 7;
  const base = 176;
  const scale = 100 / 5.2;
  const yW = base - W_ZINC * scale;
  return (
    <g>
      <defs>
        <clipPath id="pe-zoom">
          <rect x={8} y={46} width={384} height={192} rx={10} />
        </clipPath>
      </defs>
      <g clipPath="url(#pe-zoom)">
        <rect x={8} y={46} width={384} height={192} fill="#0B1220" />
        {/* le métal : ions (+) et électrons libres */}
        <rect x={8} y={194} width={384} height={44} fill="#475569" />
        {Array.from({ length: 15 }, (_, i) => (
          <g key={`i${i}`}>
            <circle cx={20 + 26 * i} cy={212} r={5.5} fill="#94A3B8" />
            <circle cx={33 + 26 * i} cy={229} r={5.5} fill="#94A3B8" />
          </g>
        ))}
        {Array.from({ length: 15 }, (_, i) => (
          <Electron key={`d${i}`} x={20 + 26 * i} y={221} r={3} op={0.7} />
        ))}
        {names && <Tag x={48} y={92} text="photons" color={PURPLE} fs={9.2} />}
        {slots.map((sl, i) => (sl.op > 0 ? <Electron key={`s${i}`} x={SX(i) + sl.dx} y={SY} r={4.5} op={sl.op} /> : null))}
        {outs.map((o) => (
          <g key={`o${o.k}`} opacity={o.op}>
            <line x1={o.x} y1={o.y + 5} x2={o.x - ((o.k % 3) - 1) * 4} y2={o.y + 22} stroke="#93C5FD" strokeWidth={1.4} strokeDasharray="2 3" />
            <Electron x={o.x} y={o.y} r={4.5} />
          </g>
        ))}
        {flashes.map((f) => (
          <circle key={`f${f.k}`} cx={f.x} cy={SY - 2} r={3 + 30 * f.b} fill="none" stroke={hue} strokeWidth={1.6} opacity={1 - f.b / 0.3} />
        ))}
        {photons.map((p) => (
          <Packet key={`p${p.k}`} x={p.x} y={p.y} ux={DIRX} uy={DIRY} color={hue} cycles={CYCLES[light]} t={t} />
        ))}
        {names && (
          <g className="sp2-fade">
            <Label x={SX(named)} y={186} text="électron" color={BLUE} fs={9.2} />
            <Label x={150} y={233} text="surface du zinc, vue de très près" color={MUTED} fs={9.2} />
          </g>
        )}
      </g>
      <Label x={150} y={62} text={`électrons arrachés : ${count}`} color={count ? BLUE : RED} fs={8.7} />
      {intense && <Tag x={52} y={62} text="lumière intense" color={AMBER} fs={8.8} />}
      {gauge && (
        <g className="sp2-fade">
          <rect x={302} y={52} width={90} height={136} rx={10} fill="#FFFFFF" />
          <text x={347} y={65} fontSize={9.2} fontWeight={900} fill={INK} textAnchor="middle">
            énergie
          </text>
          <text x={347} y={75} fontSize={9.2} fontWeight={900} fill={INK} textAnchor="middle">
            d’un photon
          </text>
          <rect x={314} y={base - ENERGY[light] * scale} width={20} height={ENERGY[light] * scale} rx={3} fill={hue} />
          <line x1={308} y1={yW} x2={388} y2={yW} stroke={GREEN} strokeWidth={1.6} strokeDasharray="4 3" />
          <text x={339} y={yW - 4} fontSize={7.7} fontWeight={900} fill={GREEN}>
            pour arracher
          </text>
          <text x={339} y={yW + 9} fontSize={9.3} fontWeight={900} fill={GREEN}>
            un électron
          </text>
          <text x={347} y={185} fontSize={9.3} fontWeight={900} fill={ok ? GREEN : RED} textAnchor="middle">
            {`${light === 'uv' ? 'UV' : NAME[light]} : ${ok ? 'assez' : 'trop peu'}`}
          </text>
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Lumière → électrons / électrons → lumière */

/** Quatre photons (ou grains) qui frappent le métal, chacun libère un électron. */
const Hits: React.FC<{ t: number; grains?: boolean; dx?: number }> = ({ t, grains, dx = 0 }) => (
  <g>
    <rect x={30 + dx} y={176} width={148} height={20} rx={3} fill="#94A3B8" stroke="#475569" strokeWidth={1} />
    {[46, 74, 102, 130].map((xi, i) => {
      const c = (t + [0, 0.8, 0.4, 1.2][i]) % 1.6;
      const x = xi + dx;
      if (c < 0.7) {
        const r = 1 - c / 0.7;
        const px = x - 34 * r;
        const py = 172 - 68 * r;
        return grains ? (
          <g key={xi}>
            <circle cx={px} cy={py} r={6} fill={PURPLE} opacity={0.2} />
            <circle cx={px} cy={py} r={3.4} fill={PURPLE} />
          </g>
        ) : (
          <Packet key={xi} x={px} y={py} ux={DIRX} uy={DIRY} color={PURPLE} cycles={4} t={t} />
        );
      }
      const a = c - 0.7;
      return <Electron key={xi} x={x + 12 * a} y={171 - 70 * a} r={4} op={a < 0.6 ? 1 : 1 - (a - 0.6) / 0.3} />;
    })}
  </g>
);

const RolesView: React.FC<{ t: number }> = ({ t }) => {
  const glow = 0.65 + 0.35 * Math.sin(5 * t);
  return (
    <g>
      <rect x={14} y={50} width={180} height={170} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      <rect x={206} y={50} width={180} height={170} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      <Label x={104} y={66} text="effet photoélectrique" color={PURPLE} fs={9.2} />
      <Label x={296} y={66} text="une lampe" color={AMBER} fs={9.2} />
      <Hits t={t} />
      <Tag x={40} y={92} text="lumière" color={PURPLE} fs={9.2} />
      <Tag x={166} y={112} text="électrons" color={BLUE} fs={9.2} />
      {/* la lampe : ampoule, filament, fils, pile */}
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        return <line key={i} x1={296 + 33 * Math.cos(a)} y1={112 + 33 * Math.sin(a)} x2={296 + 43 * Math.cos(a)} y2={112 + 43 * Math.sin(a)} stroke="#F59E0B" strokeWidth={2.2} strokeLinecap="round" opacity={glow} />;
      })}
      <circle cx={296} cy={112} r={27} fill="#FEF9C3" stroke="#CA8A04" strokeWidth={1.4} />
      <circle cx={296} cy={112} r={20} fill="#FDE047" opacity={0.45 * glow} />
      <polyline points="286,124 289,114 292,124 296,114 300,124 303,114 306,124" fill="none" stroke="#B45309" strokeWidth={1.6} />
      <rect x={284} y={138} width={24} height={14} rx={2} fill="#64748B" />
      <line x1={290} y1={152} x2={290} y2={186} stroke="#334155" strokeWidth={2} />
      <line x1={302} y1={152} x2={302} y2={186} stroke="#334155" strokeWidth={2} />
      <rect x={272} y={186} width={48} height={18} rx={4} fill="#334155" />
      <text x={296} y={198.5} fontSize={9.2} fontWeight={900} fill="#FFFFFF" textAnchor="middle">
        pile
      </text>
      {[0, 1, 2].map((i) => {
        const u = (t * 0.6 + i / 3) % 1;
        return (
          <g key={i}>
            <Electron x={290} y={186 - 34 * u} r={3} />
            <Electron x={302} y={152 + 34 * u} r={3} />
          </g>
        );
      })}
      <Tag x={252} y={172} text="électrons" color={BLUE} fs={9.2} />
      <Tag x={352} y={74} text="lumière" color={AMBER} fs={9.2} />
      <Label x={104} y={212} text="lumière  →  électrons" color={INK} fs={9.2} />
      <Label x={296} y={212} text="électrons  →  lumière" color={INK} fs={9.2} />
    </g>
  );
};

const DualView: React.FC<{ t: number }> = ({ t }) => {
  const front = (t * 30) % 10;
  return (
    <g>
      <rect x={14} y={50} width={180} height={170} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      <rect x={206} y={50} width={180} height={170} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      <defs>
        <clipPath id="pe-dual">
          <rect x={95} y={72} width={95} height={126} />
        </clipPath>
      </defs>
      {/* onde plane qui arrive sur la fente, puis onde circulaire */}
      {Array.from({ length: 7 }, (_, k) => {
        const x = 24 + ((front + 10 * k) % 64);
        return <line key={k} x1={x} y1={78} x2={x} y2={192} stroke={BLUE} strokeWidth={1.4} opacity={0.75} />;
      })}
      <g clipPath="url(#pe-dual)">
        {Array.from({ length: 10 }, (_, k) => (
          <circle key={k} cx={92} cy={134} r={front + 10 * k} fill="none" stroke={BLUE} strokeWidth={1.4} opacity={0.75 * (1 - k / 10)} />
        ))}
      </g>
      <rect x={88} y={72} width={6} height={56} fill="#334155" />
      <rect x={88} y={140} width={6} height={58} fill="#334155" />
      <Label x={104} y={66} text="diffraction" color={BLUE} fs={9.2} />
      <Label x={296} y={66} text="effet photoélectrique" color={PURPLE} fs={9.2} />
      <Hits t={t} grains dx={192} />
      <Label x={104} y={212} text="une onde" color={BLUE} fs={9.2} />
      <Label x={296} y={212} text="des grains : les photons" color={PURPLE} fs={9.2} />
      <Tag x={200} y={234} text="les deux à la fois : la dualité onde-corpuscule" color={GREEN} fs={9.2} />
    </g>
  );
};

/* ------------------------------------------------------------------ Scène */

interface Lab {
  scene: number;
  light: Light;
  I: number;
  glass: boolean;
  q0: number;
  tc: number;
  seenStrong: boolean;
  seenUV: boolean;
}
const LAB0: Lab = { scene: -1, light: 'rouge', I: 3, glass: false, q0: 1, tc: 0, seenStrong: false, seenUV: false };
const LIGHTS: Light[] = ['rouge', 'jaune', 'bleu', 'uv'];
const labQ = (l: Lab, time: number) => (l.light === 'uv' && !l.glass ? l.q0 * Math.exp((-K * l.I * Math.max(0, time - l.tc)) / 3) : l.q0);

export const PhotoelectricStage: React.FC<StageProps<PhotoState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<Lab>(LAB0);
  const L = lab.scene === sceneIndex ? lab : LAB0;
  const isLab = state.mode === 'lab';
  const t = still ? STILL_E : e;

  /* -------- expérience : lampe, verre, plaque, électroscope -------- */
  const lamp: Lamp | undefined = isLab ? L.light : state.light;
  const glass = isLab ? L.glass : !!state.glass;
  const f = isLab ? L.I / 3 : state.intense ? 2.2 : 1;
  const effect = lamp === 'uv' && !glass;
  let tt = t;
  let tOn = 0.6;
  let q0 = 1;
  let lampOn = !!lamp && (still || t >= 0.6);
  let groupOp = 1;
  if (isLab) {
    tOn = L.tc;
    q0 = L.q0;
    lampOn = true;
  } else if (state.replay) {
    const c = still ? 6 : e % CYCLE;
    tt = c;
    tOn = T_ON;
    lampOn = !!lamp && c >= T_ON;
    groupOp = still ? 1 : 0.25 + 0.75 * Math.min(1, (CYCLE - c) / FADE, e >= CYCLE ? c / FADE : 1);
  }
  const q = effect && lampOn ? q0 * Math.exp(-K * f * Math.max(0, tt - tOn)) : q0;
  const tStop = effect && q0 > 0.06 ? tOn + Math.log(q0 / 0.06) / (K * f) : tOn - 1;
  const electrons = effect && lampOn ? flying(tOn, tStop, RATE * f, tt) : [];
  const beamOp = lamp === 'blanche' ? (state.intense ? 0.6 : 0.35) : isLab ? 0.12 + 0.07 * L.I : 0.3 * Math.min(1.6, f);

  const labSet = (next: Partial<Lab>) => {
    const n: Lab = { ...L, q0: labQ(L, e), ...next, tc: e, scene: sceneIndex };
    if (n.light !== 'uv' && n.I >= 5) n.seenStrong = true;
    if (n.light === 'uv' && !n.glass && n.q0 > 0.15) n.seenUV = true;
    setLab(n);
    if (n.seenStrong && n.seenUV && markDone()) onInteractiveDone();
  };

  const labResult = () => {
    if (q < 0.08) return 'La plaque a perdu ses électrons en trop : les feuilles sont retombées.';
    if (L.light === 'uv' && L.glass) return 'Le verre arrête les ultraviolets : rien ne se passe.';
    if (L.light === 'uv') return 'Des électrons sont arrachés : les feuilles retombent !';
    return `Lumière ${NAME[L.light]}${L.I >= 5 ? ', très intense' : ''} : aucun électron ne sort.`;
  };

  const controls = interactive && isLab && (
    <LabPanel
      fill={fill}
      title="Fais l’expérience de la plaque de zinc"
      sliders={[{ key: 'I', name: 'Intensité', value: L.I, min: 1, max: 5, step: 1, unit: '', tone: 'orange', aria: 'Intensité de la lampe' }]}
      onSlide={(_, v) => labSet({ I: v })}
      buttons={[
        { key: 'C', label: `Lumière : ${NAME[L.light]}`, active: false },
        { key: 'G', label: L.glass ? 'Enlever le verre' : 'Mettre le verre', active: L.glass },
        { key: 'R', label: 'Recharger la plaque', active: false },
      ]}
      onButton={(k) => {
        if (k === 'C') labSet({ light: LIGHTS[(LIGHTS.indexOf(L.light) + 1) % LIGHTS.length] });
        else if (k === 'G') labSet({ glass: !L.glass });
        else labSet({ q0: 1 });
      }}
      result={labResult()}
      hint={
        L.seenStrong && L.seenUV
          ? 'Bravo ! Seuls les ultraviolets arrachent des électrons au zinc. Une lumière visible, même très forte, n’y arrive pas.'
          : `Essaie une lumière visible à l’intensité 5${L.seenStrong ? ' ✓' : ''}, puis les ultraviolets${L.seenUV ? ' ✓' : ''}.`
      }
    />
  );

  const lampLabel = !lamp
    ? 'lampe'
    : lamp === 'uv'
      ? 'lampe à ultraviolets'
      : lamp === 'blanche'
        ? state.intense
          ? 'lampe très puissante'
          : 'lampe ordinaire'
        : `lumière ${NAME[lamp]}`;

  const bench = (
    <g>
      {lampOn && lamp && <Beam color={HUE[lamp]} blocked={lamp === 'uv' && glass} op={beamOp} t={t} />}
      {lamp === 'blanche' && state.intense && lampOn && <Tag x={146} y={122} text="beaucoup de lumière" color={AMBER} fs={9.2} />}
      <LampBox on={lampOn} color={lamp ? HUE[lamp] : '#64748B'} />
      <Label x={51} y={94} text={lampLabel} color={lamp === 'uv' ? PURPLE : INK} fs={8.8} />
      {glass && (
        <g>
          <rect x={116} y={50} width={7} height={52} rx={1.5} fill="#BAE6FD" opacity={0.9} stroke="#0EA5E9" strokeWidth={1} />
          <Label x={120} y={114} text="verre" color={SKY} fs={9.2} />
        </g>
      )}
      <g opacity={groupOp}>
        <Electroscope q={q} />
        {electrons.map((el) => (
          <Electron key={el.k} x={el.x} y={el.y} r={4.2} op={el.op} />
        ))}
      </g>
      <Label x={256} y={106} text="plaque de zinc" color={MUTED} fs={9.2} anchor="start" />
      {state.names && (
        <g className="sp2-fade">
          <Label x={210} y={84} text="électrons en trop" color={BLUE} fs={9.2} />
          <Label x={166} y={200} text="électroscope" color={MUTED} fs={9.2} anchor="end" />
          <Label x={254} y={204} text="feuilles" color={AMBER} fs={9.2} anchor="start" />
        </g>
      )}
      {state.def && (
        <g className="sp2-fade">
          <Label x={300} y={76} text="photoélectrons" color={BLUE} fs={9.2} />
          <Tag x={322} y={156} text="effet photoélectrique" color={PURPLE} fs={9.2} />
        </g>
      )}
      {!effect && lampOn && !isLab && <Tag x={322} y={156} text="les feuilles ne bougent pas" color={RED} fs={9.2} />}
    </g>
  );

  const zoomLight: Light = state.light && state.light !== 'blanche' ? state.light : 'uv';

  return (
    <StageShell
      label="L’effet photoélectrique : une plaque de zinc éclairée"
      fill={fill}
      still={still}
      bg="#E2E8F0"
      controls={controls}
      controlsHost={controlsHost}
      overlay={state.overlay === 'recap' ? <RecapPhoto /> : undefined}
    >
      {state.mode === 'zoom' ? (
        <ZoomView light={zoomLight} intense={!!state.intense} names={!!state.names} gauge={!!state.gauge} t={t} />
      ) : state.mode === 'roles' ? (
        <RolesView t={t} />
      ) : state.mode === 'dual' ? (
        <DualView t={t} />
      ) : (
        bench
      )}
      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};
