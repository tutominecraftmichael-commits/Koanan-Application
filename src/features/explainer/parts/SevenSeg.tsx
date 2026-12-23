/**
 * Afficheur 7 segments (écran LCD d'un multimètre, LED rouges d'un générateur).
 * Les segments éteints restent faiblement visibles, comme sur un vrai écran.
 */
import React from 'react';

// Segments a b c d e f g
const MAP: Record<string, string> = {
  '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd',
  '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg', '-': 'g', ' ': '', 'L': 'fed', 'O': 'abcdef',
};

/** Polygones d'un chiffre dans une case 10 × 18 (légère inclinaison, comme les vrais afficheurs). */
const W = 10;
const H = 18;
const T = 2; // épaisseur
const seg = (name: string): string => {
  const h = (x1: number, y: number, x2: number) => `${x1 + T / 2},${y} ${x1 + T},${y - T / 2} ${x2 - T},${y - T / 2} ${x2 - T / 2},${y} ${x2 - T},${y + T / 2} ${x1 + T},${y + T / 2}`;
  const v = (x: number, y1: number, y2: number) => `${x},${y1 + T / 2} ${x + T / 2},${y1 + T} ${x + T / 2},${y2 - T} ${x},${y2 - T / 2} ${x - T / 2},${y2 - T} ${x - T / 2},${y1 + T}`;
  const m = H / 2;
  switch (name) {
    case 'a': return h(0.6, 0.9, W - 0.6);
    case 'g': return h(0.6, m, W - 0.6);
    case 'd': return h(0.6, H - 0.9, W - 0.6);
    case 'f': return v(0.9, 0.9, m);
    case 'b': return v(W - 0.9, 0.9, m);
    case 'e': return v(0.9, m, H - 0.9);
    case 'c': return v(W - 0.9, m, H - 0.9);
    default: return '';
  }
};
const ALL = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];

export interface SevenSegProps {
  /** Texte à afficher : chiffres, « - », « . » (le point s'accroche au chiffre précédent). */
  text: string;
  /** Nombre de cases (le texte est aligné à droite, comme sur les appareils). */
  digits: number;
  x: number;
  y: number;
  /** Hauteur d'un chiffre en unités SVG. */
  size: number;
  on: string;
  off: string;
}

export const SevenSeg: React.FC<SevenSegProps> = ({ text, digits, x, y, size, on, off }) => {
  // Découpe en cases : chaque case = un caractère + un point éventuel
  const cells: { ch: string; dot: boolean }[] = [];
  for (const ch of text) {
    if (ch === '.' && cells.length) cells[cells.length - 1].dot = true;
    else cells.push({ ch, dot: false });
  }
  while (cells.length < digits) cells.unshift({ ch: ' ', dot: false });
  const shown = cells.slice(-digits);
  const k = size / H;
  const pitch = (W + 4) * k;
  return (
    <g transform={`translate(${x} ${y})`}>
      {shown.map((c, i) => {
        const lit = MAP[c.ch] ?? '';
        return (
          <g key={i} transform={`translate(${i * pitch} 0) scale(${k}) skewX(-6)`}>
            {ALL.map((s) => (
              <polygon key={s} points={seg(s)} fill={lit.includes(s) ? on : off} />
            ))}
            <circle cx={W + 1.6} cy={H - 1} r={1.15} fill={c.dot ? on : off} />
          </g>
        );
      })}
    </g>
  );
};
