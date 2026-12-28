/**
 * Deux petites briques communes aux scènes « panneau blanc » du LMD : le cadre blanc et le texte en gras.
 */
import React from 'react';
import { COL } from './kitBase';

/** Panneau blanc où l'on dessine : x de 6 à 394, y de 50 à 240 (au-dessus de la feuille des questions). */
export const Panel: React.FC = () => <rect x={6} y={50} width={388} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />;

export const Txt: React.FC<{ x: number; y: number; t: string; fs?: number; c?: string; anchor?: 'start' | 'middle' | 'end'; o?: number }> = ({ x, y, t, fs = 10, c = COL.ink, anchor = 'middle', o }) => (
  <text x={x} y={y} fontSize={fs} fontWeight={900} fill={c} textAnchor={anchor} opacity={o} style={{ whiteSpace: 'pre' }}>
    {t}
  </text>
);
