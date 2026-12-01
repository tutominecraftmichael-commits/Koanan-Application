import React from 'react';
import { GOLD, GOLD_LIGHT, cloud, ink, lighten, star5, type Paint } from './paint';

/** Les chapeaux et casquettes cachent le haut des cheveux (sinon un chignon traverse la casquette). */
export const HATS = new Set(['acc_beanie', 'acc_cap_konan', 'acc_cap_backwards', 'acc_bucket_hat']);

/** Ancien stockage : les lunettes étaient parfois rangées dans `accessory`. */
export function resolveGlassesAndAccessory(glasses?: string, accessory?: string): { glasses: string; accessory: string } {
  let g = glasses || 'glasses_none';
  let a = accessory || 'acc_none';
  if (g === 'glasses_none') {
    if (a === 'acc_glasses_smart') { g = 'glasses_smart'; a = 'acc_none'; }
    else if (a === 'acc_shades_cool') { g = 'glasses_shades_vip'; a = 'acc_none'; }
    else if (a === 'acc_glasses_cat') { g = 'glasses_cat_eye'; a = 'acc_none'; }
  }
  return { glasses: g, accessory: a };
}

const L = 39.5;
const R = 60.5;
const Y = 49;

/** Branches des lunettes jusqu'aux oreilles. */
const temples = (col: string, w = 1.8) => (
  <g stroke={col} strokeWidth={w} strokeLinecap="round">
    <path d={`M${L - 9.2} ${Y - 1.5} L25.5 ${Y - 2.5}`} />
    <path d={`M${R + 9.2} ${Y - 1.5} L74.5 ${Y - 2.5}`} />
  </g>
);
const glint = (x: number, y: number) => (
  <path d={`M${x} ${y} l3.4 4.6`} stroke="#FFFFFF" strokeWidth={1.5} strokeOpacity={0.55} strokeLinecap="round" />
);

export function drawGlasses(p: Paint, id: string): React.ReactNode {
  switch (id) {
    case 'glasses_round_thin': {
      const col = '#64748B';
      return (
        <g>
          {temples(col, 1.5)}
          {[L, R].map((x) => <circle key={x} cx={x} cy={Y} r={8.8} fill="#FFFFFF" fillOpacity={0.12} stroke={col} strokeWidth={1.7} />)}
          <path d={`M${L + 8.8} ${Y} Q50 ${Y - 2.2} ${R - 8.8} ${Y}`} fill="none" stroke={col} strokeWidth={1.7} />
          {glint(L - 5, Y - 5)}{glint(R - 5, Y - 5)}
        </g>
      );
    }
    case 'glasses_square_classic': {
      const col = '#1E293B';
      return (
        <g>
          {temples(col)}
          {[L, R].map((x) => <rect key={x} x={x - 9} y={Y - 7} width={18} height={14} rx={3} fill="#FFFFFF" fillOpacity={0.12} stroke={col} strokeWidth={2.2} />)}
          <path d={`M${L + 9} ${Y - 1} L${R - 9} ${Y - 1}`} stroke={col} strokeWidth={2.2} />
          {glint(L - 5, Y - 4.5)}{glint(R - 5, Y - 4.5)}
        </g>
      );
    }
    case 'glasses_smart': {
      const col = '#0F172A';
      return (
        <g>
          {temples(col, 2.4)}
          {[L, R].map((x) => <rect key={x} x={x - 9.4} y={Y - 7.4} width={18.8} height={14.8} rx={5} fill="#38BDF8" fillOpacity={0.14} stroke={col} strokeWidth={3.2} />)}
          <path d={`M${L + 9.4} ${Y - 1} L${R - 9.4} ${Y - 1}`} stroke={col} strokeWidth={3} />
          {glint(L - 5, Y - 4.5)}{glint(R - 5, Y - 4.5)}
        </g>
      );
    }
    case 'glasses_shades_vip':
      return (
        <g>
          {temples(GOLD, 2)}
          {[L, R].map((x) => <rect key={x} x={x - 9.6} y={Y - 7} width={19.2} height={14} rx={4.6} fill="#0B0710" fillOpacity={0.94} stroke={GOLD} strokeWidth={1.9} />)}
          <path d={`M${L + 9.6} ${Y - 2} L${R - 9.6} ${Y - 2}`} stroke={GOLD} strokeWidth={2.2} />
          {[L, R].map((x) => <path key={x} d={`M${x - 5.5} ${Y - 4} L${x - 1} ${Y + 3}`} stroke="#FFFFFF" strokeWidth={1.8} strokeOpacity={0.5} strokeLinecap="round" />)}
        </g>
      );
    case 'glasses_aviator_gold':
      return (
        <g>
          {temples(GOLD)}
          <path d={`M${L - 9.4} ${Y - 5.6} C${L - 9.4} ${Y - 7.4} ${L + 9} ${Y - 7.4} ${L + 9} ${Y - 4.6} C${L + 9} ${Y + 4.4} ${L + 4.6} ${Y + 8.8} ${L - 1.6} ${Y + 8.2} C${L - 7.4} ${Y + 7.6} ${L - 9.4} ${Y + 2.4} ${L - 9.4} ${Y - 5.6} Z`}
            fill="#78350F" fillOpacity={0.72} stroke={GOLD} strokeWidth={1.8} />
          <path d={`M${R + 9.4} ${Y - 5.6} C${R + 9.4} ${Y - 7.4} ${R - 9} ${Y - 7.4} ${R - 9} ${Y - 4.6} C${R - 9} ${Y + 4.4} ${R - 4.6} ${Y + 8.8} ${R + 1.6} ${Y + 8.2} C${R + 7.4} ${Y + 7.6} ${R + 9.4} ${Y + 2.4} ${R + 9.4} ${Y - 5.6} Z`}
            fill="#78350F" fillOpacity={0.72} stroke={GOLD} strokeWidth={1.8} />
          <path d={`M${L + 8} ${Y - 6.4} L${R - 8} ${Y - 6.4} M${L + 9} ${Y - 2.6} L${R - 9} ${Y - 2.6}`} stroke={GOLD} strokeWidth={1.6} />
          {[L, R].map((x) => <path key={x} d={`M${x - 4.5} ${Y - 3} L${x - 1} ${Y + 3}`} stroke="#FEF08A" strokeWidth={1.5} strokeOpacity={0.6} strokeLinecap="round" />)}
        </g>
      );
    case 'glasses_tinted_star':
      return (
        <g>
          {temples(GOLD)}
          {[L, R].map((x) => <circle key={x} cx={x} cy={Y} r={9.4} fill="#EC4899" fillOpacity={0.45} stroke={GOLD} strokeWidth={1.9} />)}
          <path d={`M${L + 9.4} ${Y - 1} L${R - 9.4} ${Y - 1}`} stroke={GOLD} strokeWidth={2} />
          <path d={star5(R + 7.4, Y - 7.4, 3.4, 1.4)} fill={GOLD_LIGHT} stroke={ink(GOLD)} strokeWidth={0.8} />
          {glint(L - 5, Y - 5)}{glint(R - 5, Y - 5)}
        </g>
      );
    case 'glasses_cat_eye':
      return (
        <g>
          {temples(GOLD)}
          <path d={`M${L - 11} ${Y - 7.6} L${L + 8.6} ${Y - 5.4} C${L + 9.4} ${Y + 3.6} ${L + 4.4} ${Y + 7.6} ${L - 2} ${Y + 7} C${L - 8} ${Y + 6.4} ${L - 10} ${Y + 1} ${L - 11} ${Y - 7.6} Z`}
            fill="#EC4899" fillOpacity={0.2} stroke={GOLD} strokeWidth={2.2} strokeLinejoin="round" />
          <path d={`M${R + 11} ${Y - 7.6} L${R - 8.6} ${Y - 5.4} C${R - 9.4} ${Y + 3.6} ${R - 4.4} ${Y + 7.6} ${R + 2} ${Y + 7} C${R + 8} ${Y + 6.4} ${R + 10} ${Y + 1} ${R + 11} ${Y - 7.6} Z`}
            fill="#EC4899" fillOpacity={0.2} stroke={GOLD} strokeWidth={2.2} strokeLinejoin="round" />
          <path d={`M${L + 8.8} ${Y - 2} L${R - 8.8} ${Y - 2}`} stroke={GOLD} strokeWidth={2} />
        </g>
      );
    case 'glasses_cyber_visor':
      return (
        <g>
          <path d="M24.5 41.5 Q50 38 75.5 41.5 L73.5 56.5 Q50 59.5 26.5 56.5 Z" fill="#0EA5E9" fillOpacity={0.6} stroke="#38BDF8" strokeWidth={2} strokeLinejoin="round" filter={p.u('glow')} />
          <path d="M28 48.5 L72 48.5" stroke="#E0F2FE" strokeWidth={1.4} strokeOpacity={0.85}>
            <animate attributeName="stroke-opacity" values="0.4;1;0.4" dur="2.4s" repeatCount="indefinite" />
          </path>
          <circle cx="28.5" cy="48.5" r="1.4" fill="#FFFFFF" />
          <circle cx="71.5" cy="48.5" r="1.4" fill="#FFFFFF" />
        </g>
      );
    default:
      return null;
  }
}

/** Barbe et boucles d'oreilles (sur le visage), dessinées avant la bouche et les yeux. */
export function drawFaceAccessory(p: Paint, id: string): React.ReactNode {
  if (id === 'acc_beard_clean') {
    const col = p.hair;
    return (
      <g>
        <path d="M27 50 C27 67 38 77.5 50 77.5 C62 77.5 73 67 73 50 C70.5 61 63 69.5 50 69.5 C37 69.5 29.5 61 27 50 Z" fill={col} stroke={p.hairInk} strokeWidth={1.8} strokeLinejoin="round" />
        <path d="M41 60.6 Q45.5 57.6 50 59.6 Q54.5 57.6 59 60.6 Q54.5 62.6 50 61.4 Q45.5 62.6 41 60.6 Z" fill={col} stroke={p.hairInk} strokeWidth={1.2} strokeLinejoin="round" />
        <path d="M40 72 Q50 76 60 72" fill="none" stroke={p.hairShine} strokeWidth={1.4} strokeOpacity={0.45} strokeLinecap="round" />
      </g>
    );
  }
  return null;
}

/** Bijoux aux oreilles (dessinés juste après les oreilles). */
export function drawEarAccessory(_p: Paint, id: string): React.ReactNode {
  if (id === 'acc_earrings_gold') {
    return [23.5, 76.5].map((x) => (
      <g key={x}>
        <circle cx={x} cy="60.5" r="3.8" fill="none" stroke={ink(GOLD)} strokeWidth={3} />
        <circle cx={x} cy="60.5" r="3.8" fill="none" stroke={GOLD} strokeWidth={1.8} />
      </g>
    ));
  }
  if (id === 'acc_earrings_pearl') {
    return [23.5, 76.5].map((x) => (
      <g key={x}>
        <circle cx={x} cy="58.6" r="2.8" fill="#F8FAFC" stroke="#94A3B8" strokeWidth={1.1} />
        <circle cx={x - 0.9} cy="57.7" r="0.9" fill="#FFFFFF" />
      </g>
    ));
  }
  return null;
}

/** Couvre-chefs et bandeaux (par-dessus les cheveux). */
export function drawHeadAccessory(p: Paint, id: string): React.ReactNode {
  const band = (col: string, extra?: React.ReactNode) => (
    <g>
      <path d="M22.8 35.5 Q50 26 77.2 35.5 L77.4 42 Q50 32.8 22.6 42 Z" fill={col} stroke={ink(col)} strokeWidth={1.8} strokeLinejoin="round" />
      {extra}
    </g>
  );
  switch (id) {
    case 'acc_sport_band':
      return band('#0284C7', <path d="M23 38.6 Q50 29.6 77 38.6" fill="none" stroke="#FFFFFF" strokeWidth={1.4} />);
    case 'acc_headband_gold':
      return band(GOLD, (
        <g>
          <path d="M24 37 Q50 28.4 76 37" fill="none" stroke="#FFF3B0" strokeWidth={1} strokeOpacity={0.8} />
          <rect x="45" y="29.6" width="10" height="6.4" rx="2" fill="#0F172A" stroke={ink(GOLD)} strokeWidth={1} />
          <circle cx="50" cy="32.8" r="1.8" fill="#38BDF8">
            <animate attributeName="fill-opacity" values="0.6;1;0.6" dur="2s" repeatCount="indefinite" />
          </circle>
        </g>
      ));
    case 'acc_ninja_band':
      return (
        <g>
          <g>
            <animateTransform attributeName="transform" type="rotate" values="0 76 38;6 76 38;0 76 38" dur="2.6s" repeatCount="indefinite" />
            <path d="M75 36 L91 42 L88 47 L75 41 Z" fill="#1E293B" stroke={ink('#1E293B')} strokeWidth={1.4} strokeLinejoin="round" />
            <path d="M75 38.5 L88 51 L84 54 L74 42 Z" fill="#0F172A" stroke={ink('#1E293B')} strokeWidth={1.4} strokeLinejoin="round" />
          </g>
          {band('#1E293B', (
            <g>
              <rect x="40" y="29.2" width="20" height="8.4" rx="2" fill="#CBD5E1" stroke="#475569" strokeWidth={1.2} />
              <path d="M44 31 L44 36 M44 33.5 L47.5 31 M44 33.5 L47.5 36" stroke="#0F172A" strokeWidth={1.3} strokeLinecap="round" />
              <path d="M51 32.4 L57 32.4 M51 34.6 L56 34.6" stroke="#64748B" strokeWidth={1} />
            </g>
          ))}
        </g>
      );
    case 'acc_headband_ribbon':
      return (
        <g>
          <path d="M23.5 38 Q50 20 76.5 38" fill="none" stroke={ink('#EC4899')} strokeWidth={6} strokeLinecap="round" />
          <path d="M23.5 38 Q50 20 76.5 38" fill="none" stroke="#EC4899" strokeWidth={4} strokeLinecap="round" />
          <path d="M64 27 L73 21.5 L72 31 Z" fill="#F472B6" stroke={ink('#EC4899')} strokeWidth={1.4} strokeLinejoin="round" />
          <path d="M64 27 L56 21.5 L57 31 Z" fill="#F472B6" stroke={ink('#EC4899')} strokeWidth={1.4} strokeLinejoin="round" />
          <circle cx="64" cy="27" r="2.4" fill={GOLD_LIGHT} stroke={ink(GOLD)} strokeWidth={1} />
        </g>
      );
    case 'acc_beanie': {
      const col = '#D97706';
      return (
        <g>
          <path d="M21.5 40 C20.5 18 34 8 50 8 C66 8 79.5 18 78.5 40 Z" fill={col} stroke={ink(col)} strokeWidth={2} strokeLinejoin="round" />
          {[32, 41, 50, 59, 68].map((x) => <path key={x} d={`M${x} ${x === 50 ? 11 : 13} L${x + (x - 50) * 0.08} 32`} stroke={lighten(col, 0.2)} strokeWidth={1.2} strokeOpacity={0.6} />)}
          <path d="M20 32.5 Q50 26 80 32.5 L80 42.5 Q50 36 20 42.5 Z" fill="#B45309" stroke={ink(col)} strokeWidth={2} strokeLinejoin="round" />
          <path d={cloud(50, 6, 5.4, 10, 1.6)} fill="#F59E0B" stroke={ink(col)} strokeWidth={1.6} />
        </g>
      );
    }
    case 'acc_cap_konan': {
      const col = '#0284C7';
      return (
        <g>
          <path d="M22.5 38 C22.5 16 36 8.5 50 8.5 C64 8.5 77.5 16 77.5 38 Z" fill={col} stroke={ink(col)} strokeWidth={2} strokeLinejoin="round" />
          <path d="M33 14 Q41 10.5 50 10.5" fill="none" stroke="#FFFFFF" strokeWidth={2.2} strokeOpacity={0.35} strokeLinecap="round" />
          <path d="M21 37 Q50 30.5 86 38 Q77 45.5 50 41 Q30 41.5 21 37 Z" fill="#0F172A" stroke={ink('#0F172A')} strokeWidth={1.8} strokeLinejoin="round" />
          <g transform="translate(44.5 18.5)">
            <rect width="11" height="11" rx="3" fill="#FFFFFF" stroke={ink(col)} strokeWidth={1.2} />
            <circle cx="3.9" cy="5" r="1.1" fill="#1B1426" />
            <circle cx="7.1" cy="5" r="1.1" fill="#1B1426" />
            <path d="M3.8 7.4 Q5.5 8.8 7.2 7.4" fill="none" stroke="#1B1426" strokeWidth={0.8} strokeLinecap="round" />
          </g>
          <circle cx="50" cy="8.8" r="1.8" fill={col} stroke={ink(col)} strokeWidth={1.2} />
        </g>
      );
    }
    case 'acc_cap_backwards': {
      const col = '#DC2626';
      return (
        <g>
          <path d="M70 29 L89 32.5 Q88 39.5 73 38.5 Z" fill="#0F172A" stroke={ink('#0F172A')} strokeWidth={1.8} strokeLinejoin="round" />
          <path d="M22.5 38 C22.5 16 36 8.5 50 8.5 C64 8.5 77.5 16 77.5 38 Z" fill={col} stroke={ink(col)} strokeWidth={2} strokeLinejoin="round" />
          <path d="M33 14 Q41 10.5 50 10.5" fill="none" stroke="#FFFFFF" strokeWidth={2.2} strokeOpacity={0.35} strokeLinecap="round" />
          <path d="M40.5 38 C40.5 30.5 59.5 30.5 59.5 38 Z" fill="#0F172A" stroke={ink(col)} strokeWidth={1.6} />
          <rect x="43.5" y="34.2" width="13" height="2.8" rx="1.4" fill="#E2E8F0" stroke="#64748B" strokeWidth={0.8} />
          <circle cx="50" cy="8.8" r="1.8" fill={col} stroke={ink(col)} strokeWidth={1.2} />
        </g>
      );
    }
    case 'acc_bucket_hat': {
      const col = '#0D9488';
      return (
        <g>
          <path d="M26 33 C27 12 73 12 74 33 Z" fill={col} stroke={ink(col)} strokeWidth={2} strokeLinejoin="round" />
          <path d="M26.5 30.5 Q50 26.5 73.5 30.5" fill="none" stroke={GOLD} strokeWidth={2.6} />
          <path d="M13 38 Q50 24 87 38 Q71 45 50 40 Q29 45 13 38 Z" fill="#0F766E" stroke={ink(col)} strokeWidth={2} strokeLinejoin="round" />
          <path d="M34 16 Q42 13 50 13" fill="none" stroke="#FFFFFF" strokeWidth={2} strokeOpacity={0.3} strokeLinecap="round" />
        </g>
      );
    }
    case 'acc_gaming_headset':
      return (
        <g>
          <path d="M20 50 C20 6 80 6 80 50" fill="none" stroke={ink('#1E293B')} strokeWidth={7.4} strokeLinecap="round" />
          <path d="M20 50 C20 6 80 6 80 50" fill="none" stroke="#1E293B" strokeWidth={5} strokeLinecap="round" />
          <path d="M23 44 C24 13 76 13 77 44" fill="none" stroke="#38BDF8" strokeWidth={1.6} strokeLinecap="round" filter={p.u('glow')} />
          {[16, 73].map((x) => (
            <g key={x}>
              <rect x={x} y="40" width="11" height="21" rx="5" fill="#1E293B" stroke={ink('#1E293B')} strokeWidth={1.8} />
              <path d={`M${x + 5.5} 44.5 L${x + 5.5} 56.5`} stroke="#22D3EE" strokeWidth={2} strokeLinecap="round" filter={p.u('glow')}>
                <animate attributeName="stroke-opacity" values="0.5;1;0.5" dur="1.8s" repeatCount="indefinite" />
              </path>
            </g>
          ))}
          <path d="M22 60 Q28 69 40 67" fill="none" stroke="#1E293B" strokeWidth={2.4} strokeLinecap="round" />
          <circle cx="41" cy="67" r="2.4" fill="#38BDF8" stroke={ink('#1E293B')} strokeWidth={1} />
        </g>
      );
    case 'acc_crown_boss':
      return (
        <g>
          <path d="M30.5 27 L32.5 8 L42 17.5 L50 3.5 L58 17.5 L67.5 8 L69.5 27 Z" fill={GOLD} stroke={ink(GOLD)} strokeWidth={2} strokeLinejoin="round" />
          <path d="M30.5 27 L69.5 27 L69 31 L31 31 Z" fill="#E09A00" stroke={ink(GOLD)} strokeWidth={1.8} strokeLinejoin="round" />
          <path d="M35 12.5 L37 24" stroke="#FFF3B0" strokeWidth={1.6} strokeOpacity={0.7} strokeLinecap="round" />
          <circle cx="50" cy="20" r="2.8" fill="#38BDF8" stroke={ink('#38BDF8')} strokeWidth={1} />
          <circle cx="39" cy="22" r="1.9" fill="#EF4444" stroke={ink('#EF4444')} strokeWidth={0.8} />
          <circle cx="61" cy="22" r="1.9" fill="#10B981" stroke={ink('#10B981')} strokeWidth={0.8} />
          {[[32.5, 8], [50, 3.5], [67.5, 8]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.8" fill="#FFF3B0" stroke={ink(GOLD)} strokeWidth={0.8} />)}
        </g>
      );
    case 'acc_tiara_queen':
      return (
        <g>
          <path d="M31 31 Q50 22 69 31 L64.5 19 L57 23.5 L50 10 L43 23.5 L35.5 19 Z" fill={GOLD_LIGHT} stroke={ink(GOLD)} strokeWidth={1.8} strokeLinejoin="round" />
          <circle cx="50" cy="21" r="2.6" fill="#EC4899" stroke={ink('#EC4899')} strokeWidth={0.9} />
          <circle cx="41" cy="25" r="1.6" fill="#38BDF8" />
          <circle cx="59" cy="25" r="1.6" fill="#38BDF8" />
          <circle cx="50" cy="10" r="1.8" fill="#FFFFFF" stroke={ink(GOLD)} strokeWidth={0.8}>
            <animate attributeName="opacity" values="0.6;1;0.6" dur="2.2s" repeatCount="indefinite" />
          </circle>
        </g>
      );
    default:
      return null;
  }
}

/** Bijoux portés au cou (repère du corps en pied). */
export function drawNeckAccessory(_p: Paint, id: string): React.ReactNode {
  if (id === 'acc_chain_gold') {
    return (
      <g>
        <path d="M41.5 74 Q50 91 58.5 74" fill="none" stroke={ink(GOLD)} strokeWidth={3.6} strokeLinecap="round" />
        <path d="M41.5 74 Q50 91 58.5 74" fill="none" stroke={GOLD} strokeWidth={2.4} strokeLinecap="round" strokeDasharray="2.6 1.4" />
        <circle cx="50" cy="83.5" r="3.4" fill={GOLD} stroke={ink(GOLD)} strokeWidth={1.2} />
        <path d="M48.6 82.2 L51.4 84.8" stroke="#FFF3B0" strokeWidth={1} strokeLinecap="round" />
      </g>
    );
  }
  if (id === 'acc_necklace_gold') {
    return (
      <g>
        <path d="M43 74.4 Q50 84 57 74.4" fill="none" stroke={GOLD} strokeWidth={1.8} strokeLinecap="round" />
        <path d="M47.6 79.6 L50 85 L52.4 79.6 Z" fill={GOLD_LIGHT} stroke={ink(GOLD)} strokeWidth={0.9} strokeLinejoin="round" />
        <circle cx="45.4" cy="78" r="1.1" fill={GOLD_LIGHT} />
        <circle cx="54.6" cy="78" r="1.1" fill={GOLD_LIGHT} />
      </g>
    );
  }
  return null;
}
