/** Petits dessins (28 × 28 environ, centrés en 0, tournés vers la droite) : ce qui voyage sur les routes ou marque un lieu. */
import React from 'react';
import type { Glyph as GlyphId } from './types';

const person = (x: number, c: string, skin = '#5A3A22') => (
  <g key={x} transform={`translate(${x} 0)`}>
    <circle cy={-5.5} r={3} fill={skin} />
    <path d="M-3.6 7V0.6Q-3.6 -2 0 -2T3.6 0.6V7Z" fill={c} />
  </g>
);

const DRAW: Record<GlyphId, React.ReactNode> = {
  voilier: <><path d="M-13 5H13L9.5 11H-9.5Z" fill="#7C2D12" /><path d="M-1.4 -13H0.4V5H-1.4Z" fill="#78350F" /><path d="M-3 -10Q-13 -4 -11 3H-3Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={0.6} /><path d="M2 -12Q13 -6 11 3H2Z" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth={0.6} /></>,
  navire: <><path d="M-14 3H14L10.5 10H-11Z" fill="#334155" /><path d="M-8 -3H8V3H-8Z" fill="#F8FAFC" stroke="#94A3B8" strokeWidth={0.6} /><path d="M-3.4 -11H1.6V-3H-3.4Z" fill="#DC2626" /><path d="M-1 -13Q-8 -17 -13 -13" stroke="#94A3B8" strokeWidth={2.4} fill="none" strokeLinecap="round" /></>,
  pirogue: <><path d="M-14 2Q0 9 14 2Q11 9 0 9.4T-14 2Z" fill="#92400E" />{person(-3, '#F59E0B')}<path d="M4 -6L8 9" stroke="#78350F" strokeWidth={1.4} strokeLinecap="round" /></>,
  soldats: <>{[-8, 0, 8].map((x) => <g key={x} transform={`translate(${x} 0)`}><circle cy={-5} r={3} fill="#C68B59" /><path d="M-3.8 -5.6A3.8 3.8 0 0 1 3.8 -5.6Z" fill="#334155" /><path d="M-3.6 7V0.6Q-3.6 -2 0 -2T3.6 0.6V7Z" fill="#475569" /><path d="M2.4 6L5.4 -9" stroke="#1E293B" strokeWidth={1.2} strokeLinecap="round" /></g>)}</>,
  captifs: <>{[-9, 0, 9].map((x) => person(x, '#A16207'))}<path d="M-9 2.4Q-4.5 5.4 0 2.4T9 2.4" stroke="#1E293B" strokeWidth={1.4} fill="none" /></>,
  gens: <>{person(-8, '#DB2777')}{person(0, '#2563EB', '#7B4A2A')}{person(8, '#16A34A')}</>,
  avion: <><path d="M-13 -1.6H9Q14 -1.6 14 0T9 1.6H-13Z" fill="#475569" /><path d="M2 -1L-5 -11H-8L-4 -1ZM2 1L-5 11H-8L-4 1Z" fill="#64748B" /><path d="M-10 -1L-13.6 -5.6H-15L-13 -1ZM-10 1L-13.6 5.6H-15L-13 1Z" fill="#64748B" /></>,
  char: <><path d="M-12 1H12L9 8H-9Z" fill="#3F4A2F" /><path d="M-6 -5H4L6 1H-8Z" fill="#5B6B3F" /><path d="M4 -3.4H15" stroke="#3F4A2F" strokeWidth={2.2} strokeLinecap="round" />{[-7, -2.4, 2.4, 7].map((x) => <circle key={x} cx={x} cy={6} r={2} fill="#A3AD85" />)}</>,
  train: <><path d="M-14 -5H-1V6H-14Z" fill="#B45309" /><path d="M1 -8H8V6H1Z" fill="#1E293B" /><path d="M8 -2H14V6H8Z" fill="#334155" /><path d="M10 -7H12.4V-2H10Z" fill="#334155" />{[-11, -4, 4, 11].map((x) => <circle key={x} cx={x} cy={7.4} r={2.3} fill="#64748B" />)}<path d="M11 -9Q7 -13 2 -12" stroke="#CBD5E1" strokeWidth={2.4} fill="none" strokeLinecap="round" /></>,
  camion: <><path d="M-13 -7H4V5H-13Z" fill="#F59E0B" /><path d="M5 -3H10.6L13.6 1V5H5Z" fill="#334155" />{[-8, 8].map((x) => <circle key={x} cx={x} cy={6} r={2.8} fill="#0F172A" />)}</>,
  chameau: <><path d="M-10 9V1M-6 9V1M4 9V1M8 9V1" stroke="#B07A3F" strokeWidth={2} strokeLinecap="round" /><path d="M-12 0Q-10 -4 -5 -5Q-1 -12 3 -5Q8 -4 9 0Q3 4 -12 0Z" fill="#C2884D" /><path d="M7 -1Q12 -4 11.4 -9L15 -9.4" stroke="#C2884D" strokeWidth={3} fill="none" strokeLinecap="round" /></>,
  bombe: <><path d="M-9 0Q-9 -5 0 -5Q9 -5 12 0Q9 5 0 5Q-9 5 -9 0Z" fill="#1E293B" /><path d="M-7 0L-14 -6V6Z" fill="#475569" /><path d="M2 -5V5" stroke="#F59E0B" strokeWidth={1.8} /></>,
  missile: <><path d="M-10 -2.6H7Q13 -2 14 0Q13 2 7 2.6H-10Z" fill="#E2E8F0" stroke="#64748B" strokeWidth={0.8} /><path d="M7 -2.6Q13 -2 14 0Q13 2 7 2.6Z" fill="#DC2626" /><path d="M-10 -2.6L-14 -7H-10L-5 -2.6ZM-10 2.6L-14 7H-10L-5 2.6Z" fill="#64748B" /></>,
  cacao: <><ellipse rx={6.6} ry={10.6} fill="#C2410C" transform="rotate(24)" /><path d="M-4 9Q0 0 4 -9.6M-8 4Q-4 -4 -1 -9M1 9Q6 1 8 -4" stroke="#7C2D12" strokeWidth={1.1} fill="none" /></>,
  cafe: <>{[[-5, 2, -20], [5, -2, 25]].map(([x, y, r]) => <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><ellipse rx={5} ry={7.4} fill="#6B3F1D" /><path d="M0 -7Q-2.6 0 0 7" stroke="#F5DEB3" strokeWidth={1.2} fill="none" /></g>)}</>,
  coton: <><path d="M0 11V2" stroke="#78350F" strokeWidth={2} /><circle cx={-4.6} cy={-1} r={5} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={0.8} /><circle cx={4.6} cy={-1} r={5} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={0.8} /><circle cy={-5.6} r={5.2} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={0.8} /><path d="M-6 5Q0 9 6 5" stroke="#65A30D" strokeWidth={2} fill="none" /></>,
  sucre: <><path d="M-7 10L-4 -10M0 10V-11M7 10L4 -10" stroke="#65A30D" strokeWidth={3.2} strokeLinecap="round" /><path d="M-4 -10L-12 -12M0 -11L8 -14M4 -10L12 -8" stroke="#4D7C0F" strokeWidth={2} strokeLinecap="round" /></>,
  or: <><path d="M-12 7L-9 -1H1L4 7Z" fill="#FACC15" stroke="#A16207" strokeWidth={0.9} /><path d="M-1 7L1 0H10L13 7Z" fill="#EAB308" stroke="#A16207" strokeWidth={0.9} /><path d="M-6 -1L-3.6 -8H5L7.6 -1Z" fill="#FDE047" stroke="#A16207" strokeWidth={0.9} /></>,
  petrole: <><path d="M-7 -10H7V10H-7Z" fill="#1E293B" /><path d="M-8 -10H8M-8 -3.4H8M-8 3.4H8M-8 10H8" stroke="#64748B" strokeWidth={1.8} strokeLinecap="round" /><path d="M0 -2.6Q4 2 0 3.6Q-4 2 0 -2.6Z" fill="#F59E0B" /></>,
  caisse: <><rect x={-10} y={-8} width={20} height={17} rx={1.6} fill="#C68642" stroke="#78350F" strokeWidth={1.4} /><path d="M-10 -8L10 9M10 -8L-10 9" stroke="#78350F" strokeWidth={1.2} /></>,
  fusil: <><path d="M-14 5L-6 0L13 -7L13.8 -4.8L-3 3L-10 9Z" fill="#78350F" /><path d="M-4 -0.6L14 -7.2" stroke="#1E293B" strokeWidth={1.8} strokeLinecap="round" /></>,
  tissu: <><path d="M-11 -6H11V7H-11Z" fill="#DB2777" /><path d="M-11 -2H11M-11 2.6H11" stroke="#FBCFE8" strokeWidth={1.4} /><ellipse cx={-11} cy={0.5} rx={2.6} ry={6.5} fill="#9D174D" /></>,
  sel: <><path d="M-11 6L-8 -5H8L11 6Z" fill="#F8FAFC" stroke="#94A3B8" strokeWidth={1.1} /><path d="M-8 -5L-4 -9H11L8 -5M11 -9L14 2L11 6" fill="#E2E8F0" stroke="#94A3B8" strokeWidth={1.1} /></>,
  colombe: <><path d="M-12 3Q-4 8 4 3Q9 0 9 -4Q12 -5 13 -3.6Q12 -8 8 -7.4Q5 -7 4 -3Q0 -11 -8 -11Q-5 -5 -4 0Q-8 0 -12 3Z" fill="#FFFFFF" stroke="#64748B" strokeWidth={1} /><path d="M12 -3L16 1" stroke="#16A34A" strokeWidth={1.6} strokeLinecap="round" /></>,
  livre: <><path d="M-12 -7Q-6 -10 0 -6Q6 -10 12 -7V7Q6 4 0 8Q-6 4 -12 7Z" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth={1.6} /><path d="M0 -6V8" stroke="#1D4ED8" strokeWidth={1.4} /></>,
  argent: <><rect x={-12} y={-7} width={24} height={14} rx={2} fill="#22A06B" stroke="#14532D" strokeWidth={1.1} /><circle r={4.2} fill="#D1FAE5" /><path d="M0 -2.6V2.6" stroke="#14532D" strokeWidth={1.4} /></>,
  usine: <><path d="M-12 9V-1L-6 -5V-1L0 -5V-1L6 -5V9Z" fill="#64748B" /><path d="M7.4 -11H11.6L12.6 9H6.6Z" fill="#475569" /><path d="M9 -13Q4 -17 -2 -14" stroke="#CBD5E1" strokeWidth={2.8} fill="none" strokeLinecap="round" /><path d="M-8 3H-5V6H-8ZM-2 3H1V6H-2Z" fill="#FDE68A" /></>,
  etoile: <path d="M0 -11L3 -3.6L11 -3.4L4.8 1.6L7 9.4L0 5L-7 9.4L-4.8 1.6L-11 -3.4L-3 -3.6Z" fill="#FACC15" stroke="#A16207" strokeWidth={1} />,
  feu: <><path d="M0 11Q-10 8 -8 -1Q-6 -4 -4 -2Q-5 -9 2 -13Q1 -7 6 -4Q12 2 7 8Q4 11 0 11Z" fill="#F97316" /><path d="M0 11Q-5 8 -2 2Q0 4 1 0Q6 5 3 9Q2 11 0 11Z" fill="#FDE047" /></>,
  arbre: <><path d="M-1.8 2H1.8V11H-1.8Z" fill="#78350F" /><circle cy={-4} r={8} fill="#16A34A" /><circle cx={-6} cy={0} r={5} fill="#15803D" /><circle cx={6} cy={0} r={5} fill="#22C55E" /></>,
  epee: <><path d="M-9 9L9 -9M9 9L-9 -9" stroke="#64748B" strokeWidth={2.6} strokeLinecap="round" /><path d="M-10.4 4.4L-4.4 10.4M10.4 4.4L4.4 10.4" stroke="#A16207" strokeWidth={2.6} strokeLinecap="round" /></>,
  blason: <><path d="M-9 -10H9V0Q9 8 0 12Q-9 8 -9 0Z" fill="#2563EB" stroke="#FFFFFF" strokeWidth={1.4} /><path d="M0 -10V12M-9 -1H9" stroke="#FACC15" strokeWidth={2} /></>,
  telephone: <><rect x={-6.4} y={-11} width={12.8} height={22} rx={2.6} fill="#0F172A" /><rect x={-4.6} y={-8.4} width={9.2} height={15} rx={1} fill="#60A5FA" /><circle cy={8.8} r={1.1} fill="#CBD5E1" /></>,
  bois: <>{[[-5, 5], [5, 5], [0, -3.6]].map(([x, y]) => <g key={`${x}`}><circle cx={x} cy={y} r={5} fill="#B07A3F" stroke="#78350F" strokeWidth={1.2} /><circle cx={x} cy={y} r={2} fill="none" stroke="#78350F" strokeWidth={0.8} /></g>)}</>,
};

export const Glyph: React.FC<{ id: GlyphId; x?: number; y?: number; k?: number; flip?: boolean }> = React.memo(({ id, x = 0, y = 0, k = 1, flip }) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${flip ? -k : k} ${k})`}>{DRAW[id]}</g>
));
Glyph.displayName = 'Glyph';
