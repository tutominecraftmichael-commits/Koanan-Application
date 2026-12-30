import type { Tone } from './types';

/** Couleur franche (traits, étiquettes) et couleur de terre (pays coloriés). */
export const TONE: Record<Tone, { c: string; land: string }> = {
  bleu: { c: '#2563EB', land: '#93B9F7' },
  rouge: { c: '#DC2626', land: '#F29A9A' },
  vert: { c: '#15803D', land: '#8FD3A6' },
  orange: { c: '#C2500A', land: '#F9BC82' },
  violet: { c: '#7C3AED', land: '#C6AEF6' },
  gris: { c: '#475569', land: '#A9B4C2' },
  jaune: { c: '#A16207', land: '#F5DC7A' },
  rose: { c: '#BE185D', land: '#F3A8CB' },
  marron: { c: '#78350F', land: '#C9A27A' },
  nuit: { c: '#1E293B', land: '#7C8798' },
  turquoise: { c: '#0F766E', land: '#86D3CB' },
};
export const SEA = '#C9E4F6';
export const LAND = '#F4EBD6';
export const BORDER = '#C4B08C';
export const INK = '#0F172A';
/** Fond des panneaux (graphiques, cases, frises). */
export const PANEL_BG = '#D7E6FB';

export const ease = (t: number) => t * t * (3 - 2 * t);
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
