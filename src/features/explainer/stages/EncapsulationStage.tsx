/**
 * Encapsulation, segmentation, contrôle de flux et modes de remise (LMD, ENTD L1, réseaux, chapitre 2, mini-leçon 1).
 * Fait avec le kit partagé.
 *  - pile : deux machines (les étages à gauche et à droite) ; au milieu, le message descend et prend un en-tête par étage,
 *    traverse le câble en bits, puis remonte en les perdant ;
 *  - champs : ce que contient chaque en-tête ;
 *  - segments : la découpe, le partage du câble, le morceau perdu qu'on renvoie ;
 *  - flux : un serveur rapide, un téléphone dont la mémoire se remplit ;
 *  - remise : unicast, multicast, broadcast (arrêté par le routeur) ;
 *  - lab : l'élève met les en-têtes dans le bon ordre.
 */
import React, { useEffect, useState } from 'react';
import type { StageProps } from '../types';
import { Arrow, LabPanel, RecapCard, StageShell, TopCard } from '../parts/kit';
import { COL, T, ramp, useSceneClock, type Part } from '../parts/kitBase';
import { Panel, Txt } from '../parts/panel';

type CardKey = 'pile' | 'descente' | 'champs' | 'montee' | 'decoupe' | 'partage' | 'perte' | 'flux' | 'unimulti' | 'broadcast';

export interface EncapsState {
  mode: 'pile' | 'champs' | 'segments' | 'flux' | 'remise' | 'lab';
  phase?: 'repos' | 'descente' | 'montee' | 'tour';
  seg?: 'decoupe' | 'partage' | 'perte';
  cast?: 'unimulti' | 'broadcast';
  card?: CardKey;
  overlay?: 'recap';
}

const { blue: BLUE, green: GREEN, orange: ORANGE, purple: PURPLE, red: RED, ink: INK, muted: MUTED } = COL;

/* ------------------------------------------------------------------ Les étages et le message */

const LAYERS = ['Application', 'Transport', 'Réseau', 'Liaison', 'Physique'];
const LC = [INK, BLUE, GREEN, ORANGE, MUTED];
const PDU = ['message', 'segment', 'paquet', 'trame', 'bits'];
const rowY = (d: number) => 60 + d * 29;

const Tower: React.FC<{ x: number; on: number }> = ({ x, on }) => (
  <g>
    {LAYERS.map((n, i) => (
      <g key={n}>
        <rect x={x} y={rowY(i)} width={66} height={25} rx={6} fill={on === i ? LC[i] : '#F1F5F9'} stroke={on === i ? LC[i] : '#CBD5E1'} strokeWidth={1.2} />
        <Txt x={x + 33} y={rowY(i) + 16} t={n} fs={9.8} c={on === i ? '#FFFFFF' : MUTED} />
      </g>
    ))}
  </g>
);

const BITS = '0110100101100011010011';
/** Le message à la profondeur d (0 = application, 4 = physique) ; les en-têtes apparaissent étage par étage. */
const Pdu: React.FC<{ d: number; y: number; h?: number }> = ({ d, y, h = 25 }) => {
  if (d >= 3.6)
    return (
      <g>
        <rect x={118} y={y} width={152} height={h} rx={5} fill="#E2E8F0" />
        <Txt x={194} y={y + h / 2 + 4} t={BITS} fs={10.4} c={INK} />
      </g>
    );
  const a = (k: number) => ramp(d, k - 0.5, k - 0.1);
  const parts: [number, number, string, string, number][] = [
    [196, 48, 'message', INK, 1],
    [168, 28, 'TCP', BLUE, a(1)],
    [146, 22, 'IP', GREEN, a(2)],
    [118, 28, 'MAC', ORANGE, a(3)],
    [244, 26, 'fin', ORANGE, a(3)],
  ];
  return (
    <g>
      {parts.map(([x, w, t, c, o]) => (
        <g key={t} opacity={o} transform={`translate(${(1 - o) * (x < 196 ? -14 : x > 196 ? 14 : 0)} 0)`}>
          <rect x={x} y={y} width={w} height={h} rx={3} fill={c} stroke="#FFFFFF" strokeWidth={1} />
          <Txt x={x + w / 2} y={y + h / 2 + 3.6} t={t} fs={t === 'message' ? 9.6 : 9.8} c="#FFFFFF" />
        </g>
      ))}
    </g>
  );
};

const ST = 2.4; // secondes par étage
/** Où en est le message : profondeur, et côté (−1 = à gauche, 0 = dans le câble, 1 = à droite). */
const travel = (phase: NonNullable<EncapsState['phase']>, e: number): { d: number; side: -1 | 0 | 1; u: number } => {
  const step = (c: number) => {
    const k = Math.floor(c / ST);
    return Math.min(4, k + (k < 4 ? ramp(c - k * ST, ST - 0.6, ST) : 0));
  };
  const down = 5 * ST;
  if (phase === 'repos') return { d: 0, side: -1, u: 0 };
  if (phase === 'descente') return { d: step(e % (down + 1.5)), side: -1, u: 0 };
  if (phase === 'montee') {
    const c = e % (2.5 + down + 1.5);
    return c < 2.5 ? { d: 4, side: 0, u: c / 2.5 } : { d: 4 - step(c - 2.5), side: 1, u: 1 };
  }
  const c = e % (2 * down + 4);
  if (c < down) return { d: step(c), side: -1, u: 0 };
  if (c < down + 2.5) return { d: 4, side: 0, u: (c - down) / 2.5 };
  return { d: 4 - step(c - down - 2.5), side: 1, u: 1 };
};

const Pile: React.FC<{ d: number; side: -1 | 0 | 1; u: number }> = ({ d, side, u }) => {
  const k = Math.round(d);
  return (
    <g>
      <Panel />
      <path d="M81 205 V222 H357 V205" fill="none" stroke="#94A3B8" strokeWidth={4} strokeLinejoin="round" />
      <Txt x={219} y={235} t="câble ou Wi-Fi" fs={9.6} c={MUTED} />
      <Tower x={48} on={side === -1 ? k : side === 0 ? 4 : -1} />
      <Tower x={324} on={side === 1 ? k : side === 0 ? 4 : -1} />
      {side === 0 ? (
        [0, 1, 2, 3, 4].map((i) => {
          const s = Math.min(1, Math.max(0, u * 1.3 - i * 0.07));
          return <circle key={i} cx={81 + 276 * s} cy={222} r={4.2} fill={ORANGE} stroke="#FFFFFF" strokeWidth={1} />;
        })
      ) : (
        <g>
          <Pdu d={d} y={rowY(d)} />
          {k > 0 && <Txt x={297} y={rowY(d) + 16} t={PDU[k]} fs={9.8} c={LC[k]} />}
          {side === -1 && d < 0.4 && <Txt x={219} y={112} t="↓  il descend les étages" fs={10.4} c={MUTED} />}
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ Le contenu des en-têtes */

const Champs: React.FC<{ e: number }> = ({ e }) => {
  const blocks: [number, number, string, string][] = [
    [30, 66, 'MAC', ORANGE],
    [96, 58, 'IP', GREEN],
    [154, 66, 'TCP', BLUE],
    [220, 92, 'message', INK],
    [312, 58, 'fin', ORANGE],
  ];
  const rows: [string, string, string, number[]][] = [
    ['TCP', 'les ports : quelle application, quel numéro de morceau', BLUE, [2]],
    ['IP', 'les adresses IP : du départ à l’arrivée finale', GREEN, [1]],
    ['MAC', 'les adresses MAC : jusqu’à la machine voisine', ORANGE, [0]],
    ['fin', 'le contrôle d’erreur : la trame est-elle intacte ?', ORANGE, [4]],
  ];
  const k = Math.min(3, Math.floor((e % 16) / 3.6));
  return (
    <g>
      <Panel />
      {blocks.map(([x, w, t, c], i) => (
        <g key={t} opacity={i === 3 || rows[k][3].includes(i) ? 1 : 0.45}>
          <rect x={x} y={64} width={w} height={32} rx={4} fill={c} stroke="#FFFFFF" strokeWidth={1.4} />
          <Txt x={x + w / 2} y={84.5} t={t} fs={12} c="#FFFFFF" />
        </g>
      ))}
      {rows.map(([a, b, c], i) => (
        <g key={a} opacity={ramp(e, 0.2 + i * 3.6, 0.7 + i * 3.6)}>
          <rect x={30} y={106 + i * 32} width={340} height={27} rx={7} fill={i === k ? '#EFF6FF' : '#F8FAFC'} />
          <Txt x={60} y={123.5 + i * 32} t={a} fs={11.4} c={c} />
          <Txt x={88} y={123.5 + i * 32} t={b} fs={10} c={INK} anchor="start" />
        </g>
      ))}
    </g>
  );
};

/* ------------------------------------------------------------------ La segmentation */

const Piece: React.FC<{ x: number; y: number; n: string; c: string; o?: number; w?: number }> = ({ x, y, n, c, o = 1, w = 34 }) => (
  <g opacity={o}>
    <rect x={x - w / 2} y={y - 11} width={w} height={22} rx={4} fill={c} />
    <rect x={x - w / 2} y={y - 11} width={8} height={22} rx={3} fill={INK} />
    <Txt x={x + 4} y={y + 4.4} t={n} fs={12} c="#FFFFFF" />
  </g>
);

const Segments: React.FC<{ seg: NonNullable<EncapsState['seg']>; e: number }> = ({ seg, e }) => {
  if (seg === 'decoupe') {
    const c = e % 13;
    const cut = ramp(c, 1.8, 3.4);
    return (
      <g>
        <Panel />
        <Txt x={200} y={74} t="un gros fichier" fs={11} c={MUTED} />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const x = 200 + (i - 2.5) * (44 + cut * 11);
          return (
            <g key={i}>
              <rect x={x - 22} y={84} width={44} height={30} rx={cut * 5} fill={BLUE} />
              {cut > 0.95 && <Txt x={x} y={104} t={String(i + 1)} fs={13} c="#FFFFFF" />}
            </g>
          );
        })}
        <g opacity={ramp(c, 4, 4.6)}>
          <Txt x={200} y={140} t="chaque morceau reçoit ses en-têtes et son numéro" fs={10.8} c={INK} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Piece key={i} x={200 + (i - 2.5) * 55} y={166 + ramp(c, 4.4 + i * 0.35, 5 + i * 0.35) * 2} n={String(i + 1)} c={BLUE} w={44} o={ramp(c, 4.4 + i * 0.35, 5 + i * 0.35)} />
          ))}
        </g>
        <g opacity={ramp(c, 7.4, 8)}>
          <rect x={60} y={194} width={280} height={34} rx={9} fill="#EFF6FF" stroke={BLUE} strokeWidth={1.2} />
          <Txt x={200} y={215.5} t="une trame Ethernet : 1 518 octets au maximum" fs={11} c={BLUE} />
        </g>
      </g>
    );
  }
  if (seg === 'partage') {
    const flows: [string, string][] = [
      ['musique', PURPLE],
      ['document', BLUE],
      ['courriel', GREEN],
    ];
    return (
      <g>
        <Panel />
        {flows.map(([n, c], k) => (
          <g key={n}>
            <rect x={50} y={72 + k * 48} width={66} height={30} rx={7} fill={c} />
            <Txt x={83} y={91 + k * 48} t={n} fs={10.4} c="#FFFFFF" />
            <path d={`M116 ${87 + k * 48} L144 135`} stroke="#CBD5E1" strokeWidth={3} />
          </g>
        ))}
        <rect x={144} y={119} width={190} height={32} rx={6} fill="#F1F5F9" stroke="#94A3B8" strokeWidth={1.4} />
        {Array.from({ length: 6 }, (_, i) => {
          const u = ((e * 0.09 + i / 6) % 1 + 1) % 1;
          const j = i % 3;
          return u > 0.05 && u < 0.95 ? <Piece key={i} x={144 + 190 * u} y={135} n={['m', 'd', 'c'][j]} c={flows[j][1]} w={24} /> : null;
        })}
        <Arrow x={338} y={135} dx={26} dy={0} color={MUTED} w={2.4} />
        <Txt x={239} y={110} t="un seul câble" fs={10.6} c={MUTED} />
        <Txt x={239} y={176} t="les morceaux passent à tour de rôle" fs={10.8} c={INK} />
        <Txt x={239} y={194} t="personne ne bloque le câble" fs={10.8} c={GREEN} />
      </g>
    );
  }
  // perte : 5 morceaux, le n° 3 se perd ; le délai passe, on renvoie seulement le n° 3
  const c = e % 17;
  const X0 = 84;
  const X1 = 316;
  const got = (i: number) => (i === 2 ? c > 12.6 : c > 1 + i * 1.3 + 1.8);
  return (
    <g>
      <Panel />
      <Txt x={84} y={72} t="départ" fs={10.6} c={MUTED} />
      <Txt x={316} y={72} t="arrivée" fs={10.6} c={MUTED} />
      <line x1={X0} y1={104} x2={X1} y2={104} stroke="#CBD5E1" strokeWidth={5} strokeLinecap="round" />
      {[0, 1, 2, 3, 4].map((i) => {
        const u = ramp(c, 1 + i * 1.3, 1 + i * 1.3 + 1.8);
        if (i === 2) {
          const again = ramp(c, 10.8, 12.6);
          if (again > 0 && again < 1) return <Piece key={i} x={X0 + (X1 - X0) * again} y={104} n="3" c={GREEN} />;
          return u > 0 && u < 0.5 ? <Piece key={i} x={X0 + (X1 - X0) * u} y={104} n="3" c={BLUE} /> : null;
        }
        return u > 0 && u < 1 ? <Piece key={i} x={X0 + (X1 - X0) * u} y={104} n={String(i + 1)} c={BLUE} /> : null;
      })}
      {c > 4.5 && c < 10.8 && (
        <g className="sp2-pop">
          <path d="M190 94 l20 20 M210 94 l-20 20" stroke={RED} strokeWidth={4.5} strokeLinecap="round" />
          <Txt x={200} y={86} t="n° 3 perdu" fs={10.8} c={RED} />
        </g>
      )}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x={112 + i * 38} y={150} width={32} height={24} rx={5} fill={got(i) ? (i === 2 ? GREEN : BLUE) : '#FFFFFF'} stroke={got(i) ? 'none' : i === 2 && c > 8 ? RED : '#94A3B8'} strokeWidth={1.6} strokeDasharray="4 3" />
          <Txt x={128 + i * 38} y={166.5} t={String(i + 1)} fs={12} c={got(i) ? '#FFFFFF' : '#94A3B8'} />
        </g>
      ))}
      <Txt x={200} y={143} t="le fichier reconstruit" fs={10.4} c={MUTED} />
      <Txt
        x={200}
        y={206}
        t={c < 8.6 ? 'l’arrivée confirme chaque morceau reçu' : c < 10.8 ? 'délai dépassé : aucune confirmation pour le n° 3' : c < 12.6 ? 'on renvoie seulement le n° 3' : 'fichier complet, dans le bon ordre'}
        fs={11.4}
        c={c < 8.6 ? MUTED : c < 10.8 ? RED : GREEN}
      />
    </g>
  );
};

/* ------------------------------------------------------------------ Le contrôle de flux */

const Flux: React.FC<{ e: number }> = ({ e }) => {
  const c = e % 13;
  const lvl = c < 5 ? 0.1 + 0.82 * (c / 5) : 0.92 - 0.42 * ramp(c, 6.6, 11);
  const slow = c > 6.6;
  const n = slow ? 2 : 7;
  const v = slow ? 0.22 : 0.6;
  const full = c > 3.8 && !slow;
  return (
    <g>
      <Panel />
      <rect x={52} y={84} width={72} height={92} rx={9} fill={INK} />
      {[0, 1, 2].map((k) => (
        <g key={k}>
          <rect x={60} y={94 + k * 26} width={56} height={17} rx={4} fill="#334155" />
          <circle cx={108} cy={102.5 + k * 26} r={2.6} fill="#4ADE80" />
        </g>
      ))}
      <Txt x={88} y={194} t="serveur rapide" fs={10.6} c={INK} />
      <line x1={126} y1={118} x2={270} y2={118} stroke="#E2E8F0" strokeWidth={14} strokeLinecap="round" />
      {Array.from({ length: n }, (_, i) => {
        const u = (e * v + i / n) % 1;
        return <rect key={i} x={126 + u * 138} y={112} width={12} height={12} rx={3} fill={BLUE} />;
      })}
      {c > 5 && c < 6.6 && (
        <g>
          <rect x={264 - 130 * ramp(c, 5, 6.6) - 34} y={142} width={76} height={20} rx={7} fill={GREEN} />
          <Txt x={264 - 130 * ramp(c, 5, 6.6) + 4} y={156} t="doucement !" fs={10.4} c="#FFFFFF" />
        </g>
      )}
      <rect x={282} y={70} width={66} height={112} rx={11} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
      <rect x={289} y={78 + 88 * (1 - lvl)} width={52} height={88 * lvl} rx={3} fill={full ? RED : BLUE} opacity={0.75} />
      <Txt x={315} y={128} t={full ? 'presque' : slow ? 'ça va' : 'mémoire'} fs={10.4} c={lvl > 0.45 ? '#FFFFFF' : INK} />
      {full && <Txt x={315} y={141} t="pleine" fs={10.4} c="#FFFFFF" />}
      <Txt x={315} y={198} t="téléphone" fs={10.6} c={INK} />
      <Txt x={200} y={226} t={slow ? 'le serveur ralentit : rien n’est perdu' : full ? 'la mémoire va déborder' : 'les données arrivent trop vite'} fs={11.4} c={slow ? GREEN : full ? RED : MUTED} />
    </g>
  );
};

/* ------------------------------------------------------------------ Unicast, multicast, broadcast */

const HOSTS: [number, number][] = [
  [106, 84],
  [172, 78],
  [238, 84],
  [106, 194],
  [172, 200],
  [238, 194],
];
const SRC: [number, number] = [66, 139];
const SW: [number, number] = [172, 139];
const Pc: React.FC<{ x: number; y: number; c: string; on: boolean }> = ({ x, y, c, on }) => (
  <g>
    <rect x={x - 15} y={y - 11} width={30} height={20} rx={3.5} fill={on ? c : '#E2E8F0'} stroke={on ? c : '#94A3B8'} strokeWidth={1.4} />
    <path d={`M${x - 7} ${y + 13} H${x + 7}`} stroke={on ? c : '#94A3B8'} strokeWidth={2.6} strokeLinecap="round" />
  </g>
);

const Remise: React.FC<{ cast: 'unimulti' | 'broadcast'; e: number; still?: boolean }> = ({ cast, e, still }) => {
  const P = 6;
  const multi = cast === 'unimulti' && (still ? true : e % (2 * P) >= P);
  const c = still ? 5 : e % P;
  const to = cast === 'broadcast' ? [0, 1, 2, 3, 4, 5] : multi ? [2, 3, 5] : [2];
  const col = cast === 'broadcast' ? RED : multi ? PURPLE : BLUE;
  const u1 = ramp(c, 0.5, 1.7);
  const u2 = ramp(c, 1.7, 3.1);
  const RT: [number, number] = [308, 139];
  return (
    <g>
      <Panel />
      {[...HOSTS, SRC].map(([x, y]) => (
        <line key={`${x}-${y}`} x1={SW[0]} y1={SW[1]} x2={x} y2={y} stroke="#CBD5E1" strokeWidth={2.2} />
      ))}
      <line x1={SW[0]} y1={SW[1]} x2={RT[0]} y2={RT[1]} stroke="#CBD5E1" strokeWidth={2.2} />
      <line x1={RT[0]} y1={RT[1]} x2={366} y2={139} stroke="#CBD5E1" strokeWidth={2.2} />
      <rect x={SW[0] - 24} y={SW[1] - 11} width={48} height={22} rx={5} fill={INK} />
      <Txt x={SW[0]} y={SW[1] + 4} t="switch" fs={10.4} c="#FFFFFF" />
      <circle cx={RT[0]} cy={RT[1]} r={19} fill="#FFFFFF" stroke={INK} strokeWidth={2.4} />
      <Txt x={RT[0]} y={RT[1] + 3.6} t="routeur" fs={9.2} c={INK} />
      <Pc x={366} y={139} c={GREEN} on={false} />
      <Txt x={360} y={166} t="autre réseau" fs={9.4} c={MUTED} />
      <Pc x={SRC[0]} y={SRC[1]} c={GREEN} on />
      <Txt x={SRC[0]} y={SRC[1] + 28} t="émetteur" fs={9.6} c={GREEN} />
      {HOSTS.map(([x, y], i) => (
        <Pc key={i} x={x} y={y} c={col} on={to.includes(i) && u2 >= 1} />
      ))}
      {u1 > 0 && u1 < 1 && <circle cx={SRC[0] + (SW[0] - SRC[0]) * u1} cy={SRC[1]} r={5} fill={col} />}
      {u2 > 0 && u2 < 1 && to.map((i) => <circle key={i} cx={SW[0] + (HOSTS[i][0] - SW[0]) * u2} cy={SW[1] + (HOSTS[i][1] - SW[1]) * u2} r={5} fill={col} />)}
      {cast === 'broadcast' && u2 > 0 && u2 < 1 && <circle cx={SW[0] + (RT[0] - 22 - SW[0]) * u2} cy={SW[1]} r={5} fill={col} />}
      {cast === 'broadcast' && u2 >= 1 && (
        <g className="sp2-pop">
          <path d="M273 132 l14 14 M287 132 l-14 14" stroke={RED} strokeWidth={4} strokeLinecap="round" />
          <Txt x={308} y={112} t="arrêté ici" fs={10.4} c={RED} />
        </g>
      )}
      <Txt x={316} y={74} t={cast === 'broadcast' ? 'broadcast' : multi ? 'multicast' : 'unicast'} fs={15} c={col} />
      <Txt x={316} y={90} t={cast === 'broadcast' ? '1 vers tous' : multi ? '1 vers un groupe' : '1 vers 1'} fs={10.8} c={MUTED} />
    </g>
  );
};

/* ------------------------------------------------------------------ Cartes */

const cardParts = (card: CardKey): Part[] => {
  switch (card) {
    case 'pile':
      return [T('un message traverse plusieurs '), T('étages', BLUE)];
    case 'descente':
      return [T('au départ : '), T('on emballe', ORANGE), T(', étage par étage')];
    case 'champs':
      return [T('chaque en-tête a '), T('son rôle', BLUE)];
    case 'montee':
      return [T('à l’arrivée : '), T('on déballe', GREEN), T(', à l’envers')];
    case 'decoupe':
      return [T('segmentation', BLUE), T(' : couper et numéroter')];
    case 'partage':
      return [T('multiplexage', PURPLE), T(' : partager le câble')];
    case 'perte':
      return [T('on renvoie '), T('seulement', GREEN), T(' le morceau perdu')];
    case 'flux':
      return [T('contrôle de flux', GREEN), T(' : pas trop vite !')];
    case 'unimulti':
      return [T('unicast', BLUE), T(' : un seul   |   '), T('multicast', PURPLE), T(' : un groupe')];
    case 'broadcast':
      return [T('broadcast', RED), T(' : tous, jusqu’au routeur')];
  }
};

const RecapEncaps: React.FC = () => (
  <RecapCard
    title="À retenir : le voyage d’un message"
    rows={[
      ['Au départ', 'on encapsule : segment, paquet, trame', ORANGE],
      ['À l’arrivée', 'on désencapsule, dans l’ordre inverse', GREEN],
      ['Segmentation', 'couper, numéroter, renvoyer le perdu', BLUE],
      ['Contrôle de flux', 'ne pas noyer celui qui reçoit', PURPLE],
      ['Broadcast', 'tout le réseau local, pas plus loin', RED],
    ]}
    formula={[T('MAC', ORANGE), T(' + '), T('IP', GREEN), T(' + '), T('TCP', BLUE), T(' + message')]}
  />
);

/* ------------------------------------------------------------------ Scène */

interface Lab {
  scene: number;
  n: number; // en-têtes posés
  bad: string;
}
const LAB0: Lab = { scene: -1, n: 0, bad: '' };
const ORDER = ['tcp', 'ip', 'mac'];

export const EncapsulationStage: React.FC<StageProps<EncapsState>> = ({ state, interactive, onInteractiveDone, still, sceneIndex, fill, controlsHost }) => {
  const { e, markDone } = useSceneClock(still, sceneIndex);
  const [lab, setLab] = useState<Lab>(LAB0);
  const L = lab.scene === sceneIndex ? lab : LAB0;
  const isLab = state.mode === 'lab';
  const ok = L.n === 3;
  useEffect(() => {
    if (isLab && ok && markDone()) onInteractiveDone();
  }, [isLab, ok, markDone, onInteractiveDone]);

  const press = (key: string) => {
    if (L.n < 3 && ORDER[L.n] === key) setLab({ scene: sceneIndex, n: L.n + 1, bad: '' });
    else if (!ORDER.slice(0, L.n).includes(key)) setLab({ scene: sceneIndex, n: L.n, bad: key });
  };
  const controls = interactive && isLab && (
    <LabPanel
      fill={fill}
      title="Emballe le message : quel en-tête maintenant ?"
      buttons={[
        { key: 'ip', label: 'En-tête IP', active: L.n >= 2 },
        { key: 'mac', label: 'En-tête MAC', active: L.n >= 3 },
        { key: 'tcp', label: 'En-tête TCP', active: L.n >= 1 },
      ]}
      onButton={press}
      result={`Tu as un${L.n === 3 ? 'e' : ''} ${PDU[L.n]}, à l’étage ${LAYERS[L.n]}`}
      hint={
        ok
          ? 'Bravo ! TCP, puis IP, puis MAC : la trame est prête à partir.'
          : L.bad
            ? `Pas encore : le message descend. Le prochain étage est ${LAYERS[L.n + 1]}.`
            : L.n === 0
              ? 'Le message quitte l’application. Quel étage vient juste en dessous ?'
              : `Bien. Prochain étage : ${LAYERS[L.n + 1]}.`
      }
    />
  );

  const phase = state.phase ?? 'repos';
  const tr = travel(phase, still ? (phase === 'montee' ? 2.5 + 1.2 * ST : 3.2 * ST) : e);

  return (
    <StageShell label="Encapsulation d’un message" fill={fill} still={still} bg="#E2E8F0" controls={controls} controlsHost={controlsHost} overlay={state.overlay === 'recap' ? <RecapEncaps /> : undefined}>
      {state.mode === 'pile' && <Pile {...tr} />}
      {state.mode === 'champs' && <Champs e={still ? 15 : e} />}
      {state.mode === 'segments' && <Segments seg={state.seg ?? 'decoupe'} e={still ? 9.5 : e} />}
      {state.mode === 'flux' && <Flux e={still ? 4.4 : e} />}
      {state.mode === 'remise' && <Remise cast={state.cast ?? 'unimulti'} e={e} still={still} />}
      {isLab && <Pile d={L.n} side={-1} u={0} />}
      {state.card && <TopCard parts={cardParts(state.card)} />}
    </StageShell>
  );
};
