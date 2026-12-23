/**
 * Géométrie des appareils dessinés (positions des douilles, bornes et anneaux), à part des composants
 * pour que les scènes puissent brancher les câbles au bon endroit.
 */
export type Pt = { x: number; y: number };

export const MULTIMETER = { w: 90, h: 150, com: { x: 45, y: 124 }, vma: { x: 70, y: 124 } };

export const GENERATOR = { w: 130, h: 120, plus: { x: 84, y: 98 }, minus: { x: 108, y: 98 }, knob: { x: 34, y: 92 } };

export const BOARD = { w: 110, h: 44, a: { x: 14, y: 22 }, b: { x: 96, y: 22 } };

/** Anneaux d'un résistor de 100 Ω ± 5 % : marron, noir, marron, or. */
export const BANDS_100 = [
  { x: 43, color: '#7A3E12', digit: '1', name: 'marron' },
  { x: 50, color: '#151515', digit: '0', name: 'noir' },
  { x: 57, color: '#7A3E12', digit: '× 10', name: 'marron' },
  { x: 68, color: 'url(#el-gold)', digit: '± 5 %', name: 'or' },
];

/** Bézier cubique d'un câble : départ s, points de contrôle c1 et c2, arrivée e. */
export function cablePath(s: Pt, c1: Pt, c2: Pt, e: Pt): string {
  return `M${s.x.toFixed(1)} ${s.y.toFixed(1)} C${c1.x.toFixed(1)} ${c1.y.toFixed(1)} ${c2.x.toFixed(1)} ${c2.y.toFixed(1)} ${e.x.toFixed(1)} ${e.y.toFixed(1)}`;
}

/** Largeur occupée par `digits` cases d'afficheur 7 segments de hauteur `size`. */
export const sevenSegWidth = (digits: number, size: number) => digits * 14 * (size / 18) - 4 * (size / 18);