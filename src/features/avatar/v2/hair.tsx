import React from 'react';
import { GOLD, cloud, ink, type Paint } from './paint';

export type HairParts = {
  /** Derrière la tête (et devant le corps : cheveux longs sur les épaules) */
  back?: React.ReactNode;
  /** Devant le front */
  front?: React.ReactNode;
  /** Forme de la frange : sert à poser l'ombre des cheveux sur le front */
  cap?: string;
};

/** Raie au milieu (filles : chignon, queue de cheval, tresses…). */
const CAP_PART = 'M24 46 C22 27 34 16 50 16 C66 16 78 27 76 46 C73 37 67 31 58 29 C55 31 52.5 32.6 50 32.6 C47.5 32.6 45 31 42 29 C33 31 27 37 24 46 Z';
/** Dégradé court (garçons). */
const CAP_FADE = 'M23.5 44 C22 27 34 15.5 50 15.5 C66 15.5 78 27 76.5 44 C75 39 72.5 35.5 69 33.5 C64 35.8 57 34 52 31.5 C46 34.5 37 35.5 31 33.5 C27.5 35.5 25 39 23.5 44 Z';
/** Frange sur le côté (carré, long ondulé). */
const CAP_SIDE = 'M23 46 C21 26 34 15 50 15 C66 15 79 26 77 46 C74 38 67 33 59 31.5 C51 33.5 41 36.5 31.5 38.5 C28 40.5 25 43 23 46 Z';

export function drawHair(p: Paint): HairParts {
  const { c, fx, hair, hairInk, hairShine } = p;
  const stroke = { stroke: hairInk, strokeWidth: 2, strokeLinejoin: 'round' as const };
  const shine = (d: string, w = 2.4, o = 0.75, k?: string) => (
    <path key={k} d={d} fill="none" stroke={hairShine} strokeWidth={w} strokeLinecap="round" strokeOpacity={o} />
  );
  const fadeCap = (extra?: React.ReactNode) => ({
    cap: CAP_FADE,
    front: (
      <g>
        <path d={CAP_FADE} fill={hair} {...stroke} />
        {shine('M34 22.5 Q45 17 58 19.5', 2.6, 0.8)}
        {shine('M62 23 Q66 24.5 69 27.5', 1.8, 0.5)}
        {extra}
      </g>
    ),
  });
  const partCap = (extra?: React.ReactNode) => (
    <g>
      <path d={CAP_PART} fill={hair} {...stroke} />
      {shine('M31 27 Q40 20 49 21.5')}
      <path d="M50 32.6 L50 22" stroke={hairInk} strokeWidth={1.4} strokeOpacity={0.7} />
      {extra}
    </g>
  );
  /** Mèche tubulaire (locks, tresses épaisses). */
  const tube = (x: number, y: number, h: number, k: string, tip?: string) => (
    <g key={k}>
      <rect x={x - 3} y={y} width={6} height={h} rx={3} fill={hair} {...stroke} />
      {tip && <rect x={x - 3} y={y + h - 9} width={6} height={9} rx={3} fill={tip} stroke={ink(tip)} strokeWidth={1.6} />}
      <path d={`M${x - 1} ${y + 3} L${x - 1} ${y + h - (tip ? 10 : 3)}`} stroke={hairShine} strokeWidth={1.3} strokeLinecap="round" strokeOpacity={0.55} />
    </g>
  );
  /** Natte : petits maillons empilés. */
  const braid = (x: number, y0: number, y1: number, k: string, cuffs: boolean) => {
    const links: React.ReactNode[] = [];
    for (let y = y0, i = 0; y < y1; y += 5.2, i++) {
      links.push(<ellipse key={i} cx={x + (i % 2 ? 0.8 : -0.8)} cy={y} rx={3.4} ry={3.1} fill={hair} {...stroke} strokeWidth={1.6} />);
    }
    return (
      <g key={k}>
        {links}
        {cuffs && [y0 + 12, y1 - 6].map((y) => (
          <rect key={y} x={x - 3.8} y={y - 1.6} width={7.6} height={3.2} rx={1.2} fill={GOLD} stroke={ink(GOLD)} strokeWidth={1} />
        ))}
      </g>
    );
  };

  switch (c.hair) {
    case 'hair_buzz': {
      const cap = 'M24.5 42 C23.5 27 35 17.5 50 17.5 C65 17.5 76.5 27 75.5 42 C72.5 36.5 66 33.6 58 33 C55 34 45 34 42 33 C34 33.6 27.5 36.5 24.5 42 Z';
      return {
        cap,
        front: (
          <g>
            <path d={cap} fill={hair} {...stroke} />
            {[[36, 24], [44, 21], [52, 21], [60, 23], [40, 29], [48, 27], [56, 28], [64, 28]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={0.7} fill={hairShine} opacity={0.5} />
            ))}
            {shine('M36 21.5 Q46 18 57 19.5', 2, 0.55)}
          </g>
        ),
      };
    }
    case 'hair_cyber_fade':
      return fadeCap(
        <path d="M65 23.5 L70 29 L66.8 30.2 L72 36" fill="none" stroke="#38BDF8" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" filter={p.u('glow')} />,
      );
    case 'hair_gold_taper':
      return fadeCap(
        <g stroke={GOLD} strokeLinecap="round">
          <path d="M62.5 25 L72 30" strokeWidth={2} />
          <path d="M65 30.5 L73.5 35" strokeWidth={1.6} />
        </g>,
      );
    case 'hair_quiff': {
      const cap = 'M23.5 44 C22 30 30 20 40 17 C48 10 62 8 72 15 C79 20 79 32 76.5 44 C74.5 38.5 71 34.5 66 32.5 C58 33.5 50 31.5 44 30 C36 32.5 28.5 36 23.5 44 Z';
      return {
        cap,
        front: (
          <g>
            <path d={cap} fill={hair} {...stroke} />
            {shine('M42 15 Q55 8.5 68 14', 2.6, 0.8)}
            {shine('M33 24 Q40 19.5 48 19', 1.8, 0.5)}
          </g>
        ),
      };
    }
    case 'hair_high_top':
      return {
        cap: CAP_FADE,
        front: (
          <g>
            <path d="M28.5 34 L29 12 Q29.5 5 37 4.5 L63 4.5 Q70.5 5 71 12 L71.5 34 Z" fill={hair} {...stroke} />
            {[[34, 9], [42, 7.5], [50, 7], [58, 7.5], [66, 9], [38, 14], [46, 13], [54, 13], [62, 14], [34, 20], [42, 19], [50, 19], [58, 19], [66, 20], [38, 25], [46, 25], [54, 25], [62, 25]].map(([x, y], i) => (
              <path key={i} d={`M${x - 1.6} ${y} q1.6 -1.4 3.2 0`} fill="none" stroke={hairShine} strokeWidth={1.1} strokeOpacity={0.5} strokeLinecap="round" />
            ))}
            {shine('M33 7 Q45 4.2 57 5.4', 2.2, 0.6)}
            <path d="M23.5 44 C23 36 25 31 29 29 L71 29 C75 31 77 36 76.5 44 C73 37.5 66 33.5 58 33 L42 33 C34 33.5 27 37.5 23.5 44 Z" fill={hair} {...stroke} />
          </g>
        ),
      };
    case 'hair_curly':
      return {
        cap: CAP_FADE,
        front: (
          <g>
            <path d={CAP_FADE} fill={hair} {...stroke} />
            <path d={cloud(50, 22, 10, 13, 3.2, 25)} fill={hair} {...stroke} />
            {[[32, 20], [41, 14.5], [52, 13], [62, 16], [68, 23], [45, 24], [57, 24]].map(([x, y], i) => (
              <path key={i} d={`M${x} ${y} q2 -1.8 4 0`} fill="none" stroke={hairShine} strokeOpacity={0.55} strokeWidth={1.4} strokeLinecap="round" />
            ))}
          </g>
        ),
      };
    case 'hair_anime_spiky': {
      const cap = 'M22 46 L18 30 L27 31 L24 16 L37 22 L41 7 L51 18 L60 6 L64 21 L77 15 L74 30 L82 31 L77.5 46 C75 39 71 35 66 33 L62 38 L58 32.5 L52 37 L48 32 L43 37.5 L38 32.5 C31 35 26 39.5 22 46 Z';
      return {
        cap,
        front: (
          <g>
            <path d={cap} fill={hair} {...stroke} />
            {shine('M41 12 L44 22', 1.8, 0.6)}{shine('M59 11 L57 21', 1.8, 0.6)}{shine('M28 22 L33 27', 1.6, 0.5)}
          </g>
        ),
      };
    }
    case 'hair_ponytail':
      return {
        cap: CAP_PART,
        back: (
          <g>
            <path d="M66 22 C84 18 93 40 87 66 C85 74 77 74 76 66 C79 50 76 36 65 31 Z" fill={hair} {...stroke} />
            {shine('M80 30 Q87 44 84 60', 2, 0.6)}
          </g>
        ),
        front: partCap(<ellipse cx="68" cy="24.5" rx="4.6" ry="3" fill="#EC4899" stroke={ink('#EC4899')} strokeWidth={1.4} transform="rotate(28 68 24.5)" />),
      };
    case 'hair_bob':
      return {
        cap: CAP_SIDE,
        back: <path d="M20.5 46 C18.5 22 35 11.5 50 11.5 C65 11.5 81.5 22 79.5 46 L81.5 72 Q74 78.5 66 73.5 L34 73.5 Q26 78.5 18.5 72 Z" fill={hair} {...stroke} />,
        front: (
          <g>
            <path d={CAP_SIDE} fill={hair} {...stroke} />
            {shine('M30 25 Q42 17 58 18.5', 2.6, 0.8)}
          </g>
        ),
      };
    case 'hair_waves':
      return {
        cap: CAP_SIDE,
        back: (
          <g>
            <path d="M20 46 C18 22 34 11 50 11 C66 11 82 22 80 46 C84 56 79 64 83 74 C86 82 80 90 82 98 L18 98 C20 90 14 82 17 74 C21 64 16 56 20 46 Z" fill={hair} {...stroke} />
            {shine('M19 60 Q22 68 19 76', 1.8, 0.55)}{shine('M81 60 Q78 68 81 76', 1.8, 0.55)}
          </g>
        ),
        front: (
          <g>
            <path d={CAP_SIDE} fill={hair} {...stroke} />
            {shine('M30 25 Q42 17 58 18.5', 2.6, 0.8)}
          </g>
        ),
      };
    case 'hair_braids':
    case 'hair_crown_braids': {
      const crown = c.hair === 'hair_crown_braids';
      return {
        cap: CAP_PART,
        back: (
          <g>
            {braid(21, 44, 88, 'b0', crown)}{braid(27.5, 50, 86, 'b1', crown)}
            {braid(72.5, 50, 86, 'b2', crown)}{braid(79, 44, 88, 'b3', crown)}
          </g>
        ),
        front: partCap(
          <g>
            {['M30 33 Q36 22 46 19', 'M37 31 Q42 23 48.5 21', 'M70 33 Q64 22 54 19', 'M63 31 Q58 23 51.5 21'].map((d) => (
              <path key={d} d={d} fill="none" stroke={hairInk} strokeWidth={1.1} strokeOpacity={0.6} />
            ))}
            {crown && <path d="M28 33 Q50 18 72 33" fill="none" stroke={GOLD} strokeWidth={2.6} strokeDasharray="3 2.6" strokeLinecap="round" />}
          </g>,
        ),
      };
    }
    case 'hair_bun':
      return {
        cap: CAP_PART,
        front: (
          <g>
            <circle cx="50" cy="11.5" r="9.5" fill={hair} {...stroke} />
            {shine('M44 7.5 Q49 3.6 54.5 6', 2, 0.8)}
            {partCap(<ellipse cx="50" cy="19.6" rx="6.6" ry="2.4" fill="#EC4899" stroke={ink('#EC4899')} strokeWidth={1.6} />)}
          </g>
        ),
      };
    case 'hair_star_puffs':
      return {
        cap: CAP_PART,
        front: (
          <g>
            {[24, 76].map((x) => (
              <g key={x}>
                <path d={cloud(x, 19, 10.5, 11, 2.4)} fill={hair} {...stroke} />
                {shine(`M${x - 5} 14 q4 -4 9 -1`, 1.8, 0.6)}
              </g>
            ))}
            {partCap(
              <g>
                {[[31.5, 27], [68.5, 27]].map(([x, y]) => (
                  <ellipse key={x} cx={x} cy={y} rx="4.2" ry="2.2" fill={GOLD} stroke={ink(GOLD)} strokeWidth={1.2} transform={`rotate(${x < 50 ? 40 : -40} ${x} ${y})`} />
                ))}
              </g>,
            )}
          </g>
        ),
      };
    case 'hair_afro':
    case 'hair_afro_big': {
      const big = c.hair === 'hair_afro_big';
      const R = big ? 35 : 30;
      const cap = 'M23.5 44 C21.5 26 34 14.5 50 14.5 C66 14.5 78.5 26 76.5 44 C71.5 36.5 61.5 32.5 50 33 C38.5 32.5 28.5 36.5 23.5 44 Z';
      const curls = (pts: number[][]) => pts.map(([x, y], i) => (
        <path key={i} d={`M${x} ${y} q2 -1.6 4 0`} fill="none" stroke={hairShine} strokeOpacity={0.45} strokeWidth={1.4} strokeLinecap="round" />
      ));
      return {
        cap,
        back: (
          <g>
            <path d={cloud(50, big ? 40 : 39, R, big ? 19 : 16, 3.4, big ? R + 4 : R)} fill={hair} {...stroke} />
            {curls(big ? [[28, 18], [40, 10], [58, 9], [72, 18], [20, 32], [80, 34], [17, 50], [83, 52]] : [[34, 20], [44, 14], [61, 17], [70, 26], [28, 31]])}
          </g>
        ),
        // Ligne du front seulement (sans contour en haut, sinon on dirait un bandeau)
        front: (
          <g>
            <path d={cap} fill={hair} />
            <path d="M23.5 44 C28.5 36.5 38.5 32.5 50 33 C61.5 32.5 71.5 36.5 76.5 44" fill="none" stroke={hairInk} strokeWidth={2} strokeLinecap="round" />
            {curls([[33, 24], [42, 19.5], [55, 19], [64, 23], [38, 28.5], [58, 27.5]])}
          </g>
        ),
      };
    }
    case 'hair_locs':
    case 'hair_locs_glow':
    case 'hair_flame_locs': {
      const flame = c.hair === 'hair_flame_locs';
      const tip = flame ? '#F59E0B' : undefined;
      const cap = 'M22.5 46 C21 26 34 14.5 50 14.5 C66 14.5 79 26 77.5 46 C75 37 70 31.5 63 29.5 L37 29.5 C30 31.5 25 37 22.5 46 Z';
      // Locks lumineuses (Légendaire) : perles dorées qui brillent
      const glow = c.hair === 'hair_locs_glow' || fx.hair === 'beads';
      const bead = (x: number, y: number, k: string, delay: number) => glow ? (
        <g key={k}>
          <circle cx={x} cy={y} r={4.2} fill="#FDE68A" opacity={0.5}>
            <animate attributeName="opacity" values="0.15;0.7;0.15" dur="2.4s" begin={`${delay}s`} repeatCount="indefinite" />
          </circle>
          <circle cx={x} cy={y} r={2.4} fill={GOLD} stroke={ink(GOLD)} strokeWidth={1.2} />
          <circle cx={x - 0.8} cy={y - 0.8} r={0.8} fill="#FFFBEB" />
        </g>
      ) : null;
      const long = flame ? 12 : 0;
      return {
        cap,
        back: (
          <g>
            {[[19, 40, 40 + long], [26, 46, 36 + long], [74, 46, 36 + long], [81, 40, 40 + long]].map(([x, y, h], i) => tube(x, y, h, `b${i}`, tip))}
            {bead(19, 78, 'bb0', 0)}{bead(81, 78, 'bb1', 1.2)}
          </g>
        ),
        front: (
          <g>
            <path d={cap} fill={hair} {...stroke} />
            {shine('M33 21 Q44 15.5 57 17.5', 2.4, 0.7)}
            {[[30, 22, 15], [37, 21, 13], [44, 21, 11], [56, 21, 11], [63, 21, 13], [70, 22, 15]].map(([x, y, h], i) => tube(x, y, h, `f${i}`))}
            {tube(21.5, 34, 32 + long / 2, 's0', tip)}{tube(78.5, 34, 32 + long / 2, 's1', tip)}
            {bead(21.5, 66, 'sb0', 0.6)}{bead(78.5, 66, 'sb1', 1.8)}
            {bead(30, 37, 'fb0', 0.3)}{bead(70, 37, 'fb1', 1.5)}
          </g>
        ),
      };
    }
    case 'hair_short_fade':
    default:
      return fadeCap();
  }
}
