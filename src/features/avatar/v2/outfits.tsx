import React from 'react';
import { PRO_ONLY_OUTFIT_ID } from '../../../lib/avatar/avatarCatalog';
import { GOLD, GOLD_LIGHT, TORSO, TORSO_SHADE, darken, ink, lighten, sparkle, type Paint } from './paint';

export type Bottom = 'jeans' | 'trousers' | 'skirt' | 'shorts';

export interface OutfitDraw {
  sleeve: 'short' | 'long';
  sleeveFill: string;
  sleeveInk: string;
  /** Bande au bout de la manche (poignet ou bord) */
  cuff?: string;
  cuffGlow?: boolean;
  /** Le haut du corps (repère du personnage en pied, 100 × 175) */
  torso: React.ReactNode;
  bottom: Bottom;
  bottomColor: string;
  /** Bande sur le côté du pantalon */
  bottomStripe?: string;
}

/** Étoiles scintillantes (veste galaxie). */
function twinkles(points: [number, number, number, number][]) {
  return points.map(([x, y, r, d], i) => (
    <path key={i} d={sparkle(x, y, r)} fill="#FFFFFF">
      <animate attributeName="opacity" values="0.25;1;0.25" dur="2.2s" begin={`${d}s`} repeatCount="indefinite" />
    </path>
  ));
}

/** Reflet lumineux qui traverse le tissu. */
function beam(p: Paint, y: number, h: number, dur = '3.2s') {
  return (
    <rect x="-30" y={y} width="16" height={h} fill={p.u('beam')} transform="skewX(-20)">
      <animateTransform attributeName="transform" type="translate" values="-10 0;160 0" dur={dur} repeatCount="indefinite" additive="sum" />
    </rect>
  );
}

export function drawOutfit(p: Paint): OutfitDraw {
  const { c, fx, female, skin, skinInk, u } = p;

  /** Base du haut : couleur + ombre franche à droite + reflet à gauche. */
  const base = (fill: string, baseCol: string, children?: React.ReactNode, after?: React.ReactNode) => (
    <g>
      <path d={TORSO} fill={fill} stroke={ink(baseCol)} strokeWidth={2} />
      {children && <g clipPath={u('torso')}>{children}</g>}
      <g clipPath={u('torso')}>
        <path d={TORSO_SHADE} fill="#000" opacity={0.2} />
        <path d="M31 96 Q32 84 38 78.5" fill="none" stroke="#FFF" strokeOpacity={0.25} strokeWidth={2.6} strokeLinecap="round" />
      </g>
      {after}
    </g>
  );
  const crew = (col: string, w = 3.2) => <path d="M42.4 73.4 Q50 81.6 57.6 73.4" fill="none" stroke={col} strokeWidth={w} strokeLinecap="round" />;
  const scoop = (trim: string) => (
    <g>
      <path d="M40.6 73.3 Q50 87 59.4 73.3 Q50 77.6 40.6 73.3 Z" fill={skin} stroke={skinInk} strokeWidth={1.4} />
      <path d="M40.6 73.3 Q50 87 59.4 73.3" fill="none" stroke={trim} strokeWidth={2.4} strokeLinecap="round" />
    </g>
  );
  const vShirt = (shirt: string, bottomY: number) => (
    <path d={`M42.6 73.2 L50 ${bottomY} L57.4 73.2 Q50 77.6 42.6 73.2 Z`} fill={shirt} stroke={ink(shirt)} strokeWidth={1.4} />
  );
  const lapels = (col: string, line: string) => (
    <g strokeWidth={1.6} strokeLinejoin="round" stroke={line}>
      <path d="M42.4 73.4 L35.4 82.5 L40.4 85 L37.6 90 L50 100 Z" fill={lighten(col, 0.14)} />
      <path d="M57.6 73.4 L64.6 82.5 L59.6 85 L62.4 90 L50 100 Z" fill={lighten(col, 0.06)} />
    </g>
  );
  const buttons = (ys: number[], col = GOLD, x = 50) => ys.map((y) => (
    <circle key={y} cx={x} cy={y} r="1.6" fill={col} stroke={ink(col)} strokeWidth={0.8} />
  ));
  const hem = (col: string, w = 1.4) => <path d="M28.6 114 Q50 118.5 71.4 114" fill="none" stroke={col} strokeWidth={w} />;
  const girlBottom = (col: string): Pick<OutfitDraw, 'bottom' | 'bottomColor'> => (female ? { bottom: 'skirt', bottomColor: col } : { bottom: 'trousers', bottomColor: col });

  // ---------- Légendaires ----------
  if (fx.outfit === 'galaxy') {
    return {
      sleeve: 'long', sleeveFill: '#3B2A8C', sleeveInk: ink('#1E1B4B'), cuff: '#67E8F9', cuffGlow: true,
      bottom: 'trousers', bottomColor: '#111827',
      torso: base(u('galaxy'), '#1E1B4B', (
        <g>
          <ellipse cx="38" cy="106" rx="14" ry="8" fill="#A855F7" opacity={0.35} />
          <ellipse cx="64" cy="90" rx="10" ry="6" fill="#22D3EE" opacity={0.22} />
          {twinkles([[34, 90, 2.2, 0], [41, 100, 1.4, 0.7], [62, 97, 1.9, 1.3], [66, 110, 2.4, 0.4], [36, 112, 1.3, 1.9], [58, 84, 1.5, 1.1]])}
        </g>
      ), (
        <g>
          <path d="M42 73.4 Q50 81 58 73.4" fill="none" stroke="#67E8F9" strokeWidth={2.6} strokeLinecap="round" filter={u('glow')} />
          <path d="M50 79.6 L50 120" stroke="#67E8F9" strokeWidth={1.6} strokeOpacity={0.85} />
        </g>
      )),
    };
  }
  if (fx.outfit === 'kente') {
    return {
      sleeve: 'short', sleeveFill: '#E9A80F', sleeveInk: ink('#B7791F'), cuff: '#157A3B',
      bottom: 'trousers', bottomColor: '#3A2A1E',
      torso: base(u('kente'), '#B7791F', beam(p, 70, 52), (
        <g>
          <path d="M42.5 73.6 Q50 80.8 57.5 73.6" fill="none" stroke={GOLD} strokeWidth={3} strokeLinecap="round" />
          <path d="M28.4 115.4 Q50 119.4 71.6 115.4" fill="none" stroke={GOLD} strokeWidth={2.4} />
        </g>
      )),
    };
  }

  switch (c.outfit) {
    case PRO_ONLY_OUTFIT_ID:
      return {
        sleeve: 'long', sleeveFill: '#F5C451', sleeveInk: ink('#B8860B'), cuff: '#FFF3B0',
        bottom: female ? 'skirt' : 'trousers', bottomColor: '#3B2A12', bottomStripe: female ? undefined : GOLD,
        torso: base(u('proGold'), '#B8860B', (
          <g>
            {beam(p, 68, 56, '3s')}
            {([[34, 96, 2.6, 0], [64, 88, 2, 0.85], [44, 108, 1.8, 1.65]] as [number, number, number, number][]).map(([x, y, r, d], i) => (
              <path key={i} d={sparkle(x, y, r)} fill="#FFFBEB">
                <animate attributeName="opacity" values="0;1;0" dur="2.4s" begin={`${d}s`} repeatCount="indefinite" />
              </path>
            ))}
          </g>
        ), female ? (
          <g>
            {scoop('#FFF3B0')}
            <path d="M30 86 Q34 79 40 76.5 M70 86 Q66 79 60 76.5" fill="none" stroke="#FFF3B0" strokeWidth={2.4} strokeLinecap="round" />
            <circle cx="50" cy="94" r="5.2" fill="#78350F" stroke="#FFF3B0" strokeWidth={1.4} />
            <text x="50" y="96.7" textAnchor="middle" fontSize="7.4" fontWeight="900" fill="#FFF3B0">K</text>
          </g>
        ) : (
          <g>
            <path d="M42.4 73.4 L50 82 L57.6 73.4" fill="none" stroke="#78350F" strokeWidth={2.8} strokeLinejoin="round" />
            <path d="M43 73.6 L50 81 L57 73.6" fill="none" stroke="#FFF3B0" strokeWidth={1.4} strokeLinejoin="round" />
            <path d="M28.5 84 Q33 77 41 75 M71.5 84 Q67 77 59 75" fill="none" stroke="#FFF3B0" strokeWidth={3.4} strokeLinecap="round" />
            <path d="M50 82 L50 118" stroke="#B8860B" strokeWidth={1.5} />
            <circle cx="61" cy="91" r="5.2" fill="#78350F" stroke="#FFF3B0" strokeWidth={1.4} />
            <text x="61" y="93.7" textAnchor="middle" fontSize="7.2" fontWeight="900" fill="#FFF3B0">K</text>
          </g>
        )),
      };
    case 'outfit_school_polo':
    case 'outfit_school_uniform':
    case 'outfit_school_girl': {
      const col = '#F1F5F9';
      const trim = '#0284C7';
      return {
        sleeve: 'short', sleeveFill: col, sleeveInk: ink('#94A3B8'), cuff: trim, ...girlBottom('#1E3A5F'),
        torso: base(col, '#94A3B8', undefined, (
          <g>
            <path d="M42.4 73.4 L46.6 83 L50 78 Z" fill={trim} stroke={ink(trim)} strokeWidth={1.3} strokeLinejoin="round" />
            <path d="M57.6 73.4 L53.4 83 L50 78 Z" fill={trim} stroke={ink(trim)} strokeWidth={1.3} strokeLinejoin="round" />
            <path d="M50 78 L50 93" stroke="#94A3B8" strokeWidth={1.4} />
            {buttons([84, 89.5], '#64748B')}
            <path d="M58 89 L64 89" stroke={trim} strokeWidth={1.6} strokeLinecap="round" />
            {hem('#CBD5E1')}
          </g>
        )),
      };
    }
    case 'outfit_sweater_basic': {
      const col = '#475569';
      return {
        sleeve: 'long', sleeveFill: col, sleeveInk: ink(col), cuff: '#94A3B8', bottom: 'jeans', bottomColor: '#2B3A55',
        torso: base(col, col, (
          <g stroke="#64748B" strokeWidth={1.3} strokeDasharray="3 3" opacity={0.7}>
            <path d="M28 92 H72" /><path d="M28 102 H72" />
          </g>
        ), (
          <g>
            {crew('#94A3B8', 3.8)}
            <path d="M28.6 113.6 Q50 118 71.4 113.6" fill="none" stroke="#94A3B8" strokeWidth={3.6} />
          </g>
        )),
      };
    }
    case 'outfit_hoodie_basic': {
      const col = '#3B4A63';
      return {
        sleeve: 'long', sleeveFill: col, sleeveInk: ink(col), cuff: darken(col, 0.2), bottom: 'trousers', bottomColor: '#1F2937',
        torso: base(col, col, undefined, (
          <g>
            <path d="M35.5 74.5 Q50 67.5 64.5 74.5 Q62.5 84.5 50 85.5 Q37.5 84.5 35.5 74.5 Z" fill={darken(col, 0.18)} stroke={ink(col)} strokeWidth={1.8} />
            <path d="M40 75.5 Q50 82.5 60 75.5" fill="none" stroke={darken(col, 0.4)} strokeWidth={2} />
            {[[46, 45.4], [54, 54.6]].map(([x0, x1]) => (
              <g key={x0}>
                <path d={`M${x0} 81 L${x1} 95`} stroke="#E2E8F0" strokeWidth={1.7} strokeLinecap="round" />
                <circle cx={x1} cy="96" r="1.3" fill="#E2E8F0" />
              </g>
            ))}
            <path d="M37 103 L63 103 L66 116.5 Q50 119 34 116.5 Z" fill={lighten(col, 0.06)} stroke={ink(col)} strokeWidth={1.5} strokeLinejoin="round" />
          </g>
        )),
      };
    }
    case 'outfit_varsity': {
      const col = '#0F172A';
      return {
        sleeve: 'long', sleeveFill: '#E2E8F0', sleeveInk: ink('#94A3B8'), cuff: '#38BDF8', bottom: 'jeans', bottomColor: '#2B3A55',
        torso: base(col, '#334155', undefined, (
          <g>
            <path d="M42.4 73.4 Q50 81.6 57.6 73.4" fill="none" stroke="#38BDF8" strokeWidth={3.4} strokeLinecap="round" />
            <path d="M42.4 73.4 Q50 81.6 57.6 73.4" fill="none" stroke="#FFFFFF" strokeWidth={0.9} strokeLinecap="round" transform="translate(0 1.6)" />
            <path d="M50 80 L50 118" stroke="#334155" strokeWidth={1.5} />
            {buttons([86, 94, 102, 110], '#E2E8F0')}
            <circle cx="61" cy="90" r="5.4" fill="#38BDF8" stroke={ink('#38BDF8')} strokeWidth={1.3} />
            <text x="61" y="93" textAnchor="middle" fontSize="7.6" fontWeight="900" fill="#0F172A">K</text>
            <path d="M28.6 113.6 Q50 118 71.4 113.6" fill="none" stroke="#38BDF8" strokeWidth={3} />
            <path d="M28.6 113.6 Q50 118 71.4 113.6" fill="none" stroke="#FFFFFF" strokeWidth={0.8} />
          </g>
        )),
      };
    }
    case 'outfit_denim_jacket': {
      const col = '#2563EB';
      return {
        sleeve: 'long', sleeveFill: col, sleeveInk: ink(col), cuff: '#1D4ED8', bottom: 'jeans', bottomColor: '#1F2937',
        torso: base(col, col, undefined, (
          <g>
            <path d="M42.6 73.2 L45 118.5 L55 118.5 L57.4 73.2 Q50 77.6 42.6 73.2 Z" fill="#F8FAFC" stroke={ink('#F8FAFC')} strokeWidth={1.3} />
            <path d="M42.5 73.4 L35.5 84 L40.5 86.5 L44.8 100 Z" fill="#1D4ED8" stroke={ink(col)} strokeWidth={1.5} strokeLinejoin="round" />
            <path d="M57.5 73.4 L64.5 84 L59.5 86.5 L55.2 100 Z" fill="#1D4ED8" stroke={ink(col)} strokeWidth={1.5} strokeLinejoin="round" />
            {[30.5, 60.5].map((x) => (
              <g key={x}>
                <rect x={x} y="89" width="9" height="7" rx="1.4" fill="#1E40AF" stroke="#93C5FD" strokeWidth={0.8} />
                <circle cx={x + 4.5} cy="91.6" r="0.9" fill={GOLD} />
              </g>
            ))}
            <g stroke="#F59E0B" strokeWidth={0.9} strokeDasharray="2 1.6" opacity={0.85}>
              <path d="M40 100 L41 117" /><path d="M60 100 L59 117" />
            </g>
          </g>
        )),
      };
    }
    case 'outfit_sport_jersey': {
      const col = '#EA580C';
      return {
        sleeve: 'short', sleeveFill: col, sleeveInk: ink(col), cuff: '#FFFFFF', bottom: 'shorts', bottomColor: '#F8FAFC',
        torso: base(col, col, undefined, (
          <g>
            <path d="M29 84 L38 76.5 M71 84 L62 76.5" stroke="#FFFFFF" strokeWidth={2.8} strokeLinecap="round" />
            <path d="M42.4 73.4 L50 84 L57.6 73.4" fill="none" stroke="#FFFFFF" strokeWidth={3} strokeLinejoin="round" />
            <text x="50" y="104" textAnchor="middle" fontSize="15" fontWeight="900" fill="#FFFFFF" stroke={ink(col)} strokeWidth={1.2} paintOrder="stroke">10</text>
            {hem('#FFFFFF', 2.4)}
          </g>
        )),
      };
    }
    case 'outfit_modern_shirt': {
      const col = '#38BDF8';
      return {
        sleeve: 'long', sleeveFill: col, sleeveInk: ink(col), cuff: '#E0F2FE', bottom: 'trousers', bottomColor: '#B08D5E',
        torso: base(col, col, undefined, (
          <g>
            <path d="M42.4 73.4 L46.4 83 L50 78 Z" fill="#E0F2FE" stroke={ink(col)} strokeWidth={1.3} strokeLinejoin="round" />
            <path d="M57.6 73.4 L53.6 83 L50 78 Z" fill="#E0F2FE" stroke={ink(col)} strokeWidth={1.3} strokeLinejoin="round" />
            <path d="M50 78 L50 118" stroke="#0284C7" strokeWidth={1.4} />
            {buttons([85, 93, 101, 109], '#FFFFFF')}
            <rect x="56" y="87" width="9" height="7" rx="1.4" fill="none" stroke="#0284C7" strokeWidth={1.2} />
          </g>
        )),
      };
    }
    case 'outfit_dress_chic': {
      const col = '#9D174D';
      return {
        sleeve: 'short', sleeveFill: col, sleeveInk: ink(col), cuff: '#F472B6', bottom: 'skirt', bottomColor: col,
        torso: base(col, col, undefined, (
          <g>
            {scoop('#F472B6')}
            <path d="M28.6 109 Q50 113 71.4 109" fill="none" stroke={ink(GOLD)} strokeWidth={3.6} />
            <path d="M28.6 109 Q50 113 71.4 109" fill="none" stroke={GOLD} strokeWidth={2.2} />
            <circle cx="50" cy="111.2" r="2" fill={GOLD_LIGHT} stroke={ink(GOLD)} strokeWidth={0.8} />
          </g>
        )),
      };
    }
    case 'outfit_boss_suit': {
      const col = '#1F2A44';
      return {
        sleeve: 'long', sleeveFill: col, sleeveInk: ink(col), cuff: '#F8FAFC', bottom: 'trousers', bottomColor: col,
        torso: base(col, col, undefined, (
          <g>
            {vShirt('#F8FAFC', 100)}
            <path d="M48.3 77.5 L51.7 77.5 L53 95 L50 99 L47 95 Z" fill={GOLD} stroke={ink(GOLD)} strokeWidth={1.1} strokeLinejoin="round" />
            {lapels(col, ink(col))}
            <path d="M60 87.5 L65.5 87.5 L64.5 85 L61 85 Z" fill={GOLD} stroke={ink(GOLD)} strokeWidth={0.8} />
            {buttons([104.5, 111], '#0F172A')}
            <path d="M32 104 L39 104 M61 104 L68 104" stroke={ink(col)} strokeWidth={1.4} strokeLinecap="round" />
          </g>
        )),
      };
    }
    case 'outfit_boss_lady': {
      const col = '#9D2853';
      return {
        sleeve: 'long', sleeveFill: col, sleeveInk: ink(col), bottom: 'skirt', bottomColor: '#1F2937',
        torso: base(col, col, undefined, (
          <g>
            {vShirt('#F7F1E8', 98)}
            {lapels(col, ink(col))}
            {buttons([104.5, 111])}
            <circle cx="38.6" cy="87.5" r="1.9" fill={GOLD} stroke={ink(GOLD)} strokeWidth={0.9} />
            <path d="M32 104 L39 104 M61 104 L68 104" stroke={ink(col)} strokeWidth={1.4} strokeLinecap="round" />
          </g>
        )),
      };
    }
    case 'outfit_cyber_gamer': {
      const col = '#0B1120';
      return {
        sleeve: 'long', sleeveFill: '#111A2E', sleeveInk: ink('#334155'), cuff: '#22D3EE', cuffGlow: true, bottom: 'trousers', bottomColor: '#111827', bottomStripe: '#22D3EE',
        torso: base(col, '#334155', undefined, (
          <g>
            <path d="M40 74.5 Q50 84 60 74.5" fill="none" stroke="#38BDF8" strokeWidth={2.8} strokeLinecap="round" filter={u('glow')} />
            <path d="M30 90 L42 96 M70 90 L58 96" stroke="#22D3EE" strokeWidth={2.2} strokeLinecap="round" filter={u('glow')}>
              <animate attributeName="stroke-opacity" values="0.55;1;0.55" dur="2s" repeatCount="indefinite" />
            </path>
            <path d="M46 93 L54 93 L50 100.5 Z" fill="#38BDF8" stroke={ink('#38BDF8')} strokeWidth={0.9} />
            <path d="M50 101 L50 118" stroke="#1E293B" strokeWidth={1.4} />
          </g>
        )),
      };
    }
    case 'outfit_kente_royal': {
      const col = '#14532D';
      return {
        sleeve: 'short', sleeveFill: col, sleeveInk: ink(col), cuff: '#FDE047', ...girlBottom(col),
        torso: base(col, col, (
          <g>
            <path d="M35 74 L46.5 120 L33 120 L27 84 Z" fill="#F59E0B" />
            <path d="M65 74 L53.5 120 L67 120 L73 84 Z" fill="#F59E0B" />
            <g stroke="#DC2626" strokeWidth={2.4}>
              <path d="M30 86 L39 86 M31.5 95 L41.5 95 M33 104 L43.5 104 M34 113 L45 113" />
              <path d="M70 86 L61 86 M68.5 95 L58.5 95 M67 104 L56.5 104 M66 113 L55 113" />
            </g>
            <g fill="#1B1426">
              {[[34, 90], [36, 99], [38, 108], [66, 90], [64, 99], [62, 108]].map(([x, y]) => <rect key={`${x}-${y}`} x={x - 1.4} y={y - 1.2} width="2.8" height="2.4" />)}
            </g>
          </g>
        ), female ? (
          <g>{scoop('#FDE047')}<circle cx="50" cy="86.5" r="2.2" fill={GOLD} stroke={ink(GOLD)} strokeWidth={0.8} /></g>
        ) : crew('#FDE047', 3)),
      };
    }
    case 'outfit_elite_gold': {
      const col = '#172554';
      return {
        sleeve: 'long', sleeveFill: col, sleeveInk: ink(col), cuff: GOLD, bottom: female ? 'skirt' : 'trousers', bottomColor: col, bottomStripe: female ? undefined : GOLD,
        torso: base(col, col, undefined, (
          <g>
            <path d="M28.5 84 Q33 77 41 74.8 M71.5 84 Q67 77 59 74.8" fill="none" stroke={ink(GOLD)} strokeWidth={5.6} strokeLinecap="round" />
            <path d="M28.5 84 Q33 77 41 74.8 M71.5 84 Q67 77 59 74.8" fill="none" stroke={GOLD} strokeWidth={3.8} strokeLinecap="round" />
            <path d="M42.6 73.4 L50 86 L57.4 73.4" fill="none" stroke="#FDE047" strokeWidth={2.6} strokeLinejoin="round" />
            <circle cx="50" cy="94" r="4" fill={GOLD} stroke={ink(GOLD)} strokeWidth={1.2} />
            <path d="M50 91.2 L50.9 93.2 L53 93.4 L51.4 94.8 L51.9 96.9 L50 95.8 L48.1 96.9 L48.6 94.8 L47 93.4 L49.1 93.2 Z" fill="#FFF3B0" />
            {buttons([103, 110])}
          </g>
        )),
      };
    }
    case 'outfit_tee_dark':
      return {
        sleeve: 'short', sleeveFill: '#1E293B', sleeveInk: ink('#1E293B'), bottom: 'jeans', bottomColor: '#2B3A55',
        torso: base('#1E293B', '#1E293B', undefined, <g>{crew('#475569')}{hem('#475569')}</g>),
      };
    case 'outfit_tee_blue':
    default: {
      const col = '#2F7CF6';
      return {
        sleeve: 'short', sleeveFill: col, sleeveInk: ink(col), bottom: 'jeans', bottomColor: '#2B3A55',
        torso: base(col, col, undefined, (
          <g>
            {crew(darken(col, 0.35))}
            <g transform="translate(35.5 81)">
              <rect width="9" height="9" rx="2.4" fill="#FFFFFF" stroke={ink(col)} strokeWidth={1.1} />
              <circle cx="3.2" cy="4.2" r="1" fill="#1B1426" />
              <circle cx="5.8" cy="4.2" r="1" fill="#1B1426" />
              <path d="M3.1 6.3 Q4.5 7.4 5.9 6.3" fill="none" stroke="#1B1426" strokeWidth={0.7} strokeLinecap="round" />
            </g>
            {hem(darken(col, 0.3))}
          </g>
        )),
      };
    }
  }
}
