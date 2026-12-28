/**
 * Construction de l'image d'un objet par une lentille mince (1re C/D, leçon 5 « Lentilles minces », mini-leçon 4).
 * Fait avec le kit partagé.
 * Décors (une seule vue de côté : l'axe optique, la lentille, O, F, F', l'objet AB) :
 *  - « fan » : un faisceau de rayons issus de B, qui se recoupent tous en B' ;
 *  - « rays » : les rayons particuliers (par O : non dévié ; parallèle à l'axe : par F' ; par F : ressort
 *    parallèle), tracés à la vitesse de la lumière… ralentie ;
 *  - « image » : A'B' (trait plein si réelle, pointillés si virtuelle), avec les prolongements en pointillés ;
 *  - « screen » : un écran (fixe, ou qui balaie) avec la tache de lumière : nette à une seule place pour une image
 *    réelle, jamais nette pour une image virtuelle ;
 *  - « camera » : le boîtier de l'appareil photo et sa pellicule ; « eye » : l'œil derrière la loupe ;
 *  - « lab » : l'élève déplace l'objet et l'écran, et change de lentille.
 * Géométrie exacte : 1/OA' − 1/OA = 1/OF', γ = OA'/OA, f = 10 cm = 55 px ; chaque rayon émergent passe par B'
 * (image réelle) ou semble en venir (image virtuelle).
 */
import React, { useEffect, useState } from 'react';
import type { StageProps } from '../types';
import { Label, LabPanel, RecapCard, StageShell, Tag, TopCard } from '../parts/kit';
import { COL, T, fmt, useSceneClock, type Part } from '../parts/kitBase';

type RayKey = 'O' | 'par' | 'F';
type CardKey = 'lentille' | 'point' | 'deux' | 'trois' | 'renversee' | 'reelle' | 'photo' | 'loupe' | 'virtuelle' | 'jamais' | 'myope';

export interface LensState {
  mode: 'bench' | 'lab';
  /** lentille convergente (par défaut) ou divergente. */
  lens?: 'conv' | 'div';
  /** position de l'objet OA, en distances focales (négatif : à gauche). */
  a?: number;
  fan?: boolean;
  rays?: RayKey[];
  /** l'image : la flèche A′B′, ou seulement le point B′. */
  image?: boolean | 'point';
  /** nature de l'image écrite à côté. */
  nature?: boolean;
  screen?: 'fixed' | 'sweep';
  camera?: boolean;
  eye?: boolean;
  card?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, purple: PURPLE, red: RED, ink: INK, amber: AMBER, muted: MUTED } = COL;

/* ------------------------------------------------------------------ Géométrie */

type Pt = [number, number];
const AX = 150;
const LX = 200;
const FP = 55;
const H0 = 34;
const LH = 80;
const XR = 396;
const CM = FP / 10;
const SPEED = 170;

interface Optics {
  conv: boolean;
  xA: number;
  B: Pt;
  /** image (null : à l'infini). */
  Bp: Pt | null;
  ap: number;
  g: number;
  real: boolean;
}
const opticsOf = (a: number, conv: boolean): Optics => {
  const fp = conv ? 1 : -1;
  const xA = LX + a * FP;
  const B: Pt = [xA, AX - H0];
  const den = a + fp;
  if (Math.abs(den) < 0.04) return { conv, xA, B, Bp: null, ap: Infinity, g: Infinity, real: true };
  const ap = (a * fp) / den;
  const g = ap / a;
  return { conv, xA, B, Bp: [LX + ap * FP, AX - g * H0], ap, g, real: ap > 0 };
};

/** Un rayon issu de B qui frappe la lentille à la hauteur y : la partie incidente, l'émergente, le prolongement. */
const rayAt = (o: Optics, y: number): { pts: Pt[]; ext?: [Pt, Pt] } => {
  const P: Pt = [LX, y];
  let dx: number;
  let dy: number;
  if (!o.Bp) {
    // objet dans le plan focal : les émergents sont parallèles au rayon qui passe par O
    dx = LX - o.B[0];
    dy = AX - o.B[1];
  } else if (o.real) {
    dx = o.Bp[0] - LX;
    dy = o.Bp[1] - y;
  } else {
    dx = LX - o.Bp[0];
    dy = y - o.Bp[1];
  }
  const t = (XR - LX) / dx;
  const end: Pt = [XR, y + dy * t];
  return { pts: [o.B, P, end], ext: o.Bp && !o.real ? [P, o.Bp] : undefined };
};

/** Hauteur où chaque rayon particulier frappe la lentille. */
const hitY = (o: Optics, k: RayKey): number | null => {
  if (k === 'O') return AX;
  if (k === 'par') return o.B[1];
  const xF = o.conv ? LX - FP : LX + FP;
  if (Math.abs(o.B[0] - xF) < 1) return null;
  return AX + ((o.B[1] - AX) * (LX - xF)) / (o.B[0] - xF);
};

const RAY_COL: Record<RayKey, string> = { O: RED, par: BLUE, F: GREEN };

/** La partie d'une ligne brisée parcourue après s pixels. */
const partial = (pts: Pt[], s: number): { pts: Pt[]; tip: Pt; done: boolean } => {
  const out: Pt[] = [pts[0]];
  let left = s;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const len = Math.hypot(x1 - x0, y1 - y0);
    if (left >= len) {
      out.push(pts[i]);
      left -= len;
    } else {
      const f = Math.max(0, left) / len;
      const tip: Pt = [x0 + (x1 - x0) * f, y0 + (y1 - y0) * f];
      out.push(tip);
      return { pts: out, tip, done: false };
    }
  }
  return { pts: out, tip: pts[pts.length - 1], done: true };
};
const toStr = (pts: Pt[]) => pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

/* ------------------------------------------------------------------ Dessins */

const LensShape: React.FC<{ conv: boolean }> = ({ conv }) => (
  <g>
    {conv ? (
      <path d={`M${LX} ${AX - LH} Q${LX + 16} ${AX} ${LX} ${AX + LH} Q${LX - 16} ${AX} ${LX} ${AX - LH} Z`} fill="#BAE6FD" opacity={0.6} stroke="#38BDF8" strokeWidth={1} />
    ) : (
      <path
        d={`M${LX - 10} ${AX - LH} L${LX + 10} ${AX - LH} Q${LX + 2} ${AX} ${LX + 10} ${AX + LH} L${LX - 10} ${AX + LH} Q${LX - 2} ${AX} ${LX - 10} ${AX - LH} Z`}
        fill="#BAE6FD"
        opacity={0.6}
        stroke="#38BDF8"
        strokeWidth={1}
      />
    )}
    <line x1={LX} y1={AX - LH - 2} x2={LX} y2={AX + LH + 2} stroke="#0369A1" strokeWidth={1.6} />
    {conv ? (
      <g fill="none" stroke="#0369A1" strokeWidth={1.6}>
        <path d={`M${LX - 5} ${AX - LH + 5} L${LX} ${AX - LH - 2} L${LX + 5} ${AX - LH + 5}`} />
        <path d={`M${LX - 5} ${AX + LH - 5} L${LX} ${AX + LH + 2} L${LX + 5} ${AX + LH - 5}`} />
      </g>
    ) : (
      <g fill="none" stroke="#0369A1" strokeWidth={1.6}>
        <path d={`M${LX - 5} ${AX - LH - 7} L${LX} ${AX - LH - 1} L${LX + 5} ${AX - LH - 7}`} />
        <path d={`M${LX - 5} ${AX + LH + 7} L${LX} ${AX + LH + 1} L${LX + 5} ${AX + LH + 7}`} />
      </g>
    )}
  </g>
);

const Arrow: React.FC<{ x: number; y0: number; y1: number; color: string; dash?: boolean; w?: number }> = ({ x, y0, y1, color, dash, w = 3 }) => {
  const up = y1 < y0 ? 1 : -1;
  return (
    <g>
      <line x1={x} y1={y0} x2={x} y2={y1 + up * 4} stroke={color} strokeWidth={w} strokeDasharray={dash ? '4 3' : undefined} strokeLinecap="round" />
      <path d={`M${x - 5} ${y1 + up * 8} L${x} ${y1} L${x + 5} ${y1 + up * 8} Z`} fill={color} />
    </g>
  );
};

const Eye: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    <path d={`M${x + 16} ${y} Q${x} ${y - 11} ${x - 14} ${y} Q${x} ${y + 11} ${x + 16} ${y} Z`} fill="#FFFFFF" stroke={INK} strokeWidth={1.4} />
    <circle cx={x - 3} cy={y} r={4.6} fill="#2563EB" />
    <circle cx={x - 4.5} cy={y} r={2} fill={INK} />
  </g>
);

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'lentille':
      return [T('lentille '), T('convergente', BLUE), T(' : O, F et F′')];
    case 'point':
      return [T('image de B : là où les rayons '), T('se coupent', PURPLE)];
    case 'deux':
      return [T('deux rayons', BLUE), T(' suffisent')];
    case 'trois':
      return [T('par F → ressort '), T('parallèle', GREEN)];
    case 'renversee':
      return [T('A′B′ : '), T('renversée', PURPLE)];
    case 'reelle':
      return [T('image '), T('réelle', PURPLE), T(' : sur un écran')];
    case 'photo':
      return [T('appareil photo : '), T('réelle, renversée', PURPLE)];
    case 'loupe':
      return [T('les '), T('prolongements', PURPLE), T(' se coupent')];
    case 'virtuelle':
      return [T('loupe : '), T('virtuelle, droite', PURPLE), T(', agrandie')];
    case 'jamais':
      return [T('image virtuelle : '), T('sur aucun écran', RED)];
    case 'myope':
      return [T('divergente : image '), T('virtuelle', PURPLE)];
  }
};

const RecapLens: React.FC = () => (
  <RecapCard
    title="À retenir : construire une image"
    rows={[
      ['Image de B', 'là où les émergents se coupent', PURPLE],
      ['Rayon par O', 'pas dévié', RED],
      ['Parallèle à l’axe', 'ressort par F′', BLUE],
      ['Image réelle', 'elle se projette sur un écran', ORANGE],
      ['Image virtuelle', 'les prolongements se coupent', GREEN],
    ]}
    formula={[T('2 rayons particuliers', BLUE), T(' → '), T('l’image B′', PURPLE)]}
  />
);

/* ------------------------------------------------------------------ Scène */

interface Lab {
  scene: number;
  oaCm: number;
  scrCm: number;
  conv: boolean;
}
const LAB0: Lab = { scene: -1, oaCm: -20, scrCm: 30, conv: true };

const natureOf = (o: Optics): string => {
  if (!o.Bp) return 'image à l’infini';
  const size = Math.abs(o.g) > 1.05 ? 'plus grande' : Math.abs(o.g) < 0.95 ? 'plus petite' : 'de même taille';
  return o.real ? `réelle, renversée, ${size}` : `virtuelle, droite, ${size}`;
};

export const LensStage: React.FC<StageProps<LensState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<Lab>(LAB0);
  const [seen, setSeen] = useState<{ scene: number; keys: string[] }>({ scene: -1, keys: [] });
  const L = lab.scene === sceneIndex ? lab : LAB0;
  const isLab = state.mode === 'lab';

  const conv = isLab ? L.conv : state.lens !== 'div';
  const a = isLab ? L.oaCm / 10 : (state.a ?? -1.8);
  const o = opticsOf(a, conv);

  /* -------- écran -------- */
  const sweepX = (() => {
    const lo = LX + 24;
    const hi = XR - 14;
    if (still) return o.Bp && o.real ? o.Bp[0] : LX + 120;
    const ease = (u: number) => 0.5 - 0.5 * Math.cos(Math.PI * u);
    if (o.Bp && o.real && o.Bp[0] > lo && o.Bp[0] < hi) {
      // image réelle : l'écran s'arrête 2 s là où elle est nette, à l'aller et au retour
      const xi = o.Bp[0];
      const keys: [number, number][] = [
        [0, lo],
        [2.5, xi],
        [4.5, xi],
        [6, hi],
        [7.5, xi],
        [9.5, xi],
        [11, lo],
      ];
      const t = e % 11;
      for (let i = 1; i < keys.length; i++) {
        if (t <= keys[i][0]) {
          const [t0, x0] = keys[i - 1];
          const [t1, x1] = keys[i];
          return x0 + (x1 - x0) * ease((t - t0) / (t1 - t0));
        }
      }
      return lo;
    }
    const p = (e % 9) / 9;
    const tri = p < 0.5 ? p * 2 : 2 - p * 2;
    return lo + (hi - lo) * ease(tri);
  })();
  const SX = isLab ? LX + L.scrCm * CM : state.screen === 'sweep' ? sweepX : o.Bp ? o.Bp[0] : LX + 120;
  const showScreen = isLab || !!state.screen;
  const sharp = !!o.Bp && o.real && Math.abs(SX - o.Bp[0]) < 4;

  /* -------- manipulation : réelle nette sur l'écran, loupe, divergente -------- */
  const keyNow = !isLab ? null : !conv ? 'div' : o.Bp && !o.real ? 'loupe' : sharp ? 'nette' : null;
  const keys = seen.scene === sceneIndex ? seen.keys : [];
  const allKeys = keyNow && !keys.includes(keyNow) ? [...keys, keyNow] : keys;
  const nSeen = allKeys.length;
  useEffect(() => {
    if (isLab && nSeen >= 3 && markDone()) onInteractiveDone();
  }, [isLab, nSeen, markDone, onInteractiveDone]);
  const remember = () => setSeen({ scene: sceneIndex, keys: allKeys });
  const labSet = (next: Partial<Lab>) => {
    remember();
    setLab({ ...L, ...next, scene: sceneIndex });
  };

  const controls = interactive && isLab && (
    <LabPanel
      fill={fill}
      title="Déplace l’objet et l’écran"
      sliders={[
        { key: 'oa', name: 'OA', value: L.oaCm, min: -35, max: -3, step: 1, unit: 'cm', tone: 'orange', aria: 'Position de l’objet' },
        { key: 'scr', name: 'écran', value: L.scrCm, min: 5, max: 35, step: 1, unit: 'cm', tone: 'purple', aria: 'Position de l’écran après la lentille' },
      ]}
      onSlide={(k, v) => labSet(k === 'oa' ? { oaCm: v } : { scrCm: v })}
      buttons={[{ key: 'lens', label: conv ? 'Lentille : convergente' : 'Lentille : divergente', active: false }]}
      onButton={() => labSet({ conv: !L.conv })}
      result={
        !o.Bp
          ? 'Objet au foyer F : les rayons ressortent parallèles, l’image est rejetée à l’infini.'
          : `Image ${natureOf(o)} (OA′ = ${o.ap < 0 ? '−' : ''}${fmt(Math.abs(o.ap * 10), 0)} cm).${o.real ? (sharp ? ' Nette sur l’écran !' : ' Sur l’écran : flou.') : ' Sur l’écran : flou, toujours.'}`
      }
      hint={
        nSeen >= 3
          ? 'Bravo ! Réelle : les rayons se coupent, elle se projette. Virtuelle : seuls les prolongements se coupent.'
          : !allKeys.includes('nette')
            ? 'Convergente, objet loin (au-delà de F) : déplace l’écran jusqu’à une image nette.'
            : !allKeys.includes('loupe')
              ? 'Approche maintenant l’objet entre F et la lentille (moins de 10 cm) : la loupe.'
              : 'Et avec une lentille divergente ?'
      }
    />
  );

  /* -------- rayons -------- */
  const rayKeys: RayKey[] = isLab ? ['O', 'par'] : (state.rays ?? []);
  const rays: { key: string; pts: Pt[]; ext?: [Pt, Pt]; color: string; w: number; delay: number }[] = [];
  if (state.fan && !isLab) {
    for (let i = 0; i <= 6; i++) {
      const r = rayAt(o, AX - LH + 6 + ((2 * LH - 12) * i) / 6);
      rays.push({ key: `f${i}`, ...r, color: AMBER, w: 1.3, delay: 0.3 + 0.12 * i });
    }
  }
  rayKeys.forEach((k, i) => {
    const y = hitY(o, k);
    if (y === null || Math.abs(y - AX) > LH + 30) return;
    const r = rayAt(o, y);
    // lentille divergente : le rayon parallèle semble venir de F′ ; son prolongement va jusqu'à F′ (en passant par B′)
    if (k === 'par' && !conv && r.ext) r.ext = [r.ext[0], [LX - FP, AX]];
    rays.push({ key: k, ...r, color: RAY_COL[k], w: 2, delay: isLab ? -100 : 0.3 + 1.6 * i });
  });
  const tEnd = rays.reduce((m, r) => {
    const len = r.pts.slice(1).reduce((s, p, j) => s + Math.hypot(p[0] - r.pts[j][0], p[1] - r.pts[j][1]), 0);
    return Math.max(m, r.delay + len / SPEED);
  }, 0);
  const imgOn = (state.image || isLab) && !!o.Bp && (still || isLab || e >= tEnd + 0.2);
  const Bp = o.Bp;
  const inView = !!Bp && Bp[0] > 8 && Bp[0] < XR - 4 && Math.abs(Bp[1] - AX) < 140;

  /* -------- tache de lumière sur l'écran -------- */
  const patch = (() => {
    if (!showScreen || !Bp) return null;
    const k = (SX - LX) / (Bp[0] - LX);
    const edges = [AX - LH, AX + LH].flatMap((yP) => [yP + (Bp[1] - yP) * k, yP + (AX - yP) * k]);
    const y0 = Math.max(AX - 88, Math.min(...edges));
    const y1 = Math.min(AX + 88, Math.max(...edges));
    return { y0, y1, k };
  })();

  const body = (
    <g>
      <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
      {state.camera && (
        <g className="sp2-fade">
          <rect x={LX - 14} y={AX - 92} width={SX - LX + 24} height={184} rx={10} fill="#0F172A" opacity={0.07} stroke="#334155" strokeWidth={1.2} />
          <Label x={(LX + SX) / 2 + 5} y={AX - 76} text="appareil photo" color={INK} fs={9.2} />
        </g>
      )}
      <line x1={10} y1={AX} x2={XR - 2} y2={AX} stroke="#94A3B8" strokeWidth={1} />
      <LensShape conv={conv} />
      {/* foyers et centre */}
      {(
        [
          [conv ? LX - FP : LX + FP, 'F'],
          [conv ? LX + FP : LX - FP, 'F′'],
        ] as [number, string][]
      ).map(([x, l]) => (
        <g key={l}>
          <line x1={x} y1={AX - 4} x2={x} y2={AX + 4} stroke={INK} strokeWidth={1.4} />
          <text x={x} y={AX + 14} fontSize={8.7} fontWeight={900} fill={INK} textAnchor="middle">
            {l}
          </text>
        </g>
      ))}
      <text x={LX + 6} y={AX + 12} fontSize={8} fontWeight={900} fill={INK}>
        O
      </text>
      {/* écran */}
      {showScreen && (
        <g>
          <rect x={SX - 2.5} y={AX - 90} width={5} height={180} rx={2} fill="#94A3B8" />
          <text x={SX} y={AX - 94} fontSize={9.3} fontWeight={900} fill={MUTED} textAnchor="middle">
            {state.camera ? 'pellicule' : 'écran'}
          </text>
        </g>
      )}
      {/* rayons (coupés au bord du cadre) */}
      <defs>
        <clipPath id="lens-rays-clip">
          <rect x={6} y={50} width={388} height={190} rx={12} />
        </clipPath>
      </defs>
      <g clipPath="url(#lens-rays-clip)">
      {rays.map((r) => {
        const s = still || isLab ? 1e4 : (e - r.delay) * SPEED;
        if (s <= 0) return null;
        const p = partial(r.pts, s);
        return (
          <g key={r.key}>
            <polyline points={toStr(p.pts)} fill="none" stroke={r.color} strokeWidth={r.w} strokeLinejoin="round" opacity={0.95} />
            {r.ext && p.done && <line x1={r.ext[0][0]} y1={r.ext[0][1]} x2={r.ext[1][0]} y2={r.ext[1][1]} stroke={r.color} strokeWidth={1.2} strokeDasharray="4 3" className="sp2-fade" />}
            {!p.done && <circle cx={p.tip[0]} cy={p.tip[1]} r={3.2} fill={r.color} />}
          </g>
        );
      })}
      </g>
      {/* objet */}
      <Arrow x={o.xA} y0={AX} y1={o.B[1]} color={ORANGE} />
      <text x={o.xA} y={AX + 13} fontSize={9.2} fontWeight={900} fill={ORANGE} textAnchor="middle">
        A
      </text>
      <text x={o.xA - 9} y={o.B[1] + 3} fontSize={9.2} fontWeight={900} fill={ORANGE} textAnchor="end">
        B
      </text>
      {/* image */}
      {imgOn && Bp && inView && state.image === 'point' && (
        <g className="sp2-pop">
          <circle cx={Bp[0]} cy={Bp[1]} r={4} fill={PURPLE} stroke="#FFFFFF" strokeWidth={1.2} />
          <text x={Bp[0] + 8} y={Bp[1] + 12} fontSize={9} fontWeight={900} fill={PURPLE}>
            B′
          </text>
        </g>
      )}
      {imgOn && Bp && inView && state.image !== 'point' && (
        <g className="sp2-fade">
          <Arrow x={Bp[0]} y0={AX} y1={Bp[1]} color={PURPLE} dash={!o.real} w={2.6} />
          <circle cx={Bp[0]} cy={Bp[1]} r={3} fill={PURPLE} />
          <text x={Bp[0] + 8} y={Bp[1] + (Bp[1] > AX ? 9 : 0)} fontSize={8} fontWeight={900} fill={PURPLE}>
            B′
          </text>
          <text x={o.real ? Bp[0] + 6 : Bp[0]} y={o.real ? AX - 6 : AX + 24} fontSize={9.2} fontWeight={900} fill={PURPLE} textAnchor={o.real ? 'start' : 'middle'}>
            A′
          </text>
        </g>
      )}
      {/* tache sur l'écran */}
      {patch &&
        (sharp ? (
          <g>
            <line x1={SX} y1={AX} x2={SX} y2={Bp ? Bp[1] : AX} stroke={PURPLE} strokeWidth={4} strokeLinecap="round" />
            <Tag x={SX + (SX > 330 ? -30 : 30)} y={AX + 70} text="nette !" color={GREEN} fs={9.2} />
          </g>
        ) : (
          <g>
            <rect x={SX - 3} y={patch.y0} width={6} height={Math.max(2, patch.y1 - patch.y0)} rx={3} fill={PURPLE} opacity={0.3} />
            <Tag x={SX + (SX > 330 ? -30 : 30)} y={AX + 70} text={o.real ? 'floue' : 'jamais nette'} color={o.real ? AMBER : RED} fs={9.2} />
          </g>
        ))}
      {state.eye && (
        <g className="sp2-fade">
          <Eye x={350} y={AX - 22} />
          <Label x={350} y={AX - 40} text="l’œil regarde" color={MUTED} fs={9.3} />
        </g>
      )}
      {(state.nature || isLab) && imgOn && (
        <g className="sp2-pop" key={natureOf(o)}>
          <Tag x={o.real ? 300 : 110} y={o.real ? 68 : 226} text={`image ${natureOf(o)}`} color={PURPLE} fs={9.2} />
        </g>
      )}
    </g>
  );

  return (
    <StageShell
      label="Lentille mince : construction de l'image d'un objet"
      fill={fill}
      still={still}
      bg="#E2E8F0"
      controls={controls}
      controlsHost={controlsHost}
      overlay={state.overlay === 'recap' ? <RecapLens /> : undefined}
    >
      {body}
      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};
