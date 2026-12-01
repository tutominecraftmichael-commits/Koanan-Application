import type { AvatarConfig } from '../../../lib/avatar/avatarCatalog';

/** Effets des skins Légendaires (en plus des réglages classiques). */
export type LegendaryFx = {
  aura?: 'gold' | 'rainbow';
  eyes?: 'rainbow' | 'stars';
  smile?: 'sparkle';
  hair?: 'beads';
  outfit?: 'galaxy' | 'kente';
};

/** Tout ce qu'il faut pour peindre un élément de l'avatar (couleurs déjà calculées). */
export interface Paint {
  id: string;
  u: (name: string) => string;
  c: AvatarConfig;
  fx: LegendaryFx;
  female: boolean;
  skin: string;
  skinShade: string;
  skinInk: string;
  hair: string;
  hairInk: string;
  hairShine: string;
}

export const INK = '#140C1C';
export const GOLD = '#F5B400';
export const GOLD_LIGHT = '#FDE68A';

function rgb(hex: string): number[] {
  const c = hex.replace('#', '');
  if (c.length !== 6) return [128, 128, 128];
  return [0, 2, 4].map((i) => parseInt(c.slice(i, i + 2), 16));
}
export function mix(a: string, b: string, t: number): string {
  const A = rgb(a);
  const B = rgb(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
}
/** Contour : la couleur de la pièce, très assombrie (jamais du noir pur). */
export const ink = (hex: string) => mix(hex, INK, 0.66);
export const lighten = (hex: string, t: number) => mix(hex, '#FFFFFF', t);
export const darken = (hex: string, t: number) => mix(hex, INK, t);

/** Étoile à 4 branches (éclat). */
export function sparkle(cx: number, cy: number, r: number): string {
  const k = r * 0.22;
  return `M${cx} ${cy - r} Q${cx + k} ${cy - k} ${cx + r} ${cy} Q${cx + k} ${cy + k} ${cx} ${cy + r} Q${cx - k} ${cy + k} ${cx - r} ${cy} Q${cx - k} ${cy - k} ${cx} ${cy - r} Z`;
}
/** Étoile à 5 branches. */
export function star5(cx: number, cy: number, R: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? R : r;
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(2)} ${(cy + rad * Math.sin(a)).toFixed(2)}`);
  }
  return `M${pts.join(' L')} Z`;
}
/** Contour « nuage » (afro, boucles, pompons). */
export function cloud(cx: number, cy: number, R: number, n: number, bump: number, rx = R): string {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const x = cx + rx * Math.cos(a);
    const y = cy + R * Math.sin(a);
    if (i === 0) { d += `M${x.toFixed(2)} ${y.toFixed(2)}`; continue; }
    const am = ((i - 0.5) / n) * Math.PI * 2;
    const qx = cx + (rx + bump) * Math.cos(am);
    const qy = cy + (R + bump) * Math.sin(am);
    d += ` Q${qx.toFixed(2)} ${qy.toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  return d + ' Z';
}

export const RAINBOW = ['#A855F7', '#3B82F6', '#06B6D4', '#10B981', '#EAB308', '#F43F5E', '#A855F7'];

/* ---------- Repères ---------- */
/** Tête (repère 100 × 100, avant réduction HEAD_T). */
export const HEAD_M = 'M50 19 C67 19 77 30 77 46 C77 63 66 75 50 75 C34 75 23 63 23 46 C23 30 33 19 50 19 Z';
export const HEAD_F = 'M50 19 C66.5 19 76 30 76 46 C76 62 64.5 75 50 75 C35.5 75 24 62 24 46 C24 30 33.5 19 50 19 Z';
export const HEAD_T = 'translate(50 40) scale(0.87) translate(-50 -40)';
/** Corps (repère du personnage en pied 100 × 175). */
export const TORSO = 'M27 84 C27 77 35 73.5 42.5 73 Q50 77.5 57.5 73 C65 73.5 73 77 73 84 L71.8 118 Q50 121.5 28.2 118 Z';
export const TORSO_SHADE = 'M61 70 L82 70 L82 135 L64 135 Q66 102 61 70 Z';
export const ARM_L = 'M30 80 Q25 90 24.5 100 L24 109';
export const ARM_R = 'M70 80 Q75 90 75.5 100 L76 109';
export const LONG_SLEEVE_L = 'M30 80 Q25 90 24.5 100 L24.2 105.5';
export const LONG_SLEEVE_R = 'M70 80 Q75 90 75.5 100 L75.8 105.5';
export const SHORT_SLEEVE_L = 'M30 80 Q26 87.5 25.2 95';
export const SHORT_SLEEVE_R = 'M70 80 Q74 87.5 74.8 95';
export const HAND_Y = 112.5;
/** Le buste rond reprend le haut du corps en pied, agrandi autour du cou. */
export const BUST_BODY_T = 'translate(50 72.5) scale(1.42) translate(-50 -72.5)';
