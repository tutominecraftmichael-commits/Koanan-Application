import React from 'react';
import { Atom, BookOpen, Brain, Calculator, FlaskConical, Globe2, Landmark, Leaf, GraduationCap } from 'lucide-react';
import type { SubjectGlyph as Glyph } from '../../lib/curriculum/mastery';
import { useAnimatedPercent } from '../../lib/curriculum/lessonCelebration';

const ICONS: Record<Glyph, React.FC<{ className?: string; strokeWidth?: number }>> = {
  maths: Calculator,
  physique: Atom,
  chimie: FlaskConical,
  svt: Leaf,
  francais: BookOpen,
  histoire: Landmark,
  geographie: Globe2,
  philosophie: Brain,
  lmd: GraduationCap,
};

/** Pastille de matière : icône sobre sur fond teinté de la couleur de la matière. */
export const SubjectGlyph: React.FC<{ glyph: Glyph; color: string; size?: 'sm' | 'md' | 'lg' }> = ({ glyph, color, size = 'md' }) => {
  const Icon = ICONS[glyph] || GraduationCap;
  const box = size === 'lg' ? 'w-12 h-12 rounded-2xl' : size === 'sm' ? 'w-8 h-8 rounded-lg' : 'w-11 h-11 rounded-xl';
  const icon = size === 'lg' ? 'w-6 h-6' : size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  return (
    <span
      className={`${box} shrink-0 inline-flex items-center justify-center`}
      style={{ backgroundColor: `${color}1A`, color }}
      aria-hidden="true"
    >
      <Icon className={icon} strokeWidth={2.2} />
    </span>
  );
};

/**
 * Matière « dessinée » en grande tuile (sac à dos des matières, façon drapeaux de Duolingo) :
 * carré à la couleur de la matière, relief en bas, grande icône blanche.
 */
export const SubjectTile: React.FC<{ glyph: Glyph; color: string; size?: number }> = ({ glyph, color, size = 76 }) => {
  const Icon = ICONS[glyph] || GraduationCap;
  return (
    <span
      className="relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-2xl text-white"
      style={{ width: size, height: size * 0.82, backgroundColor: color, boxShadow: `inset 0 -${Math.round(size / 14)}px 0 rgba(0,0,0,0.18)` }}
      aria-hidden="true"
    >
      <span className="absolute -left-3 -top-4 h-12 w-12 rounded-full bg-white/15" />
      <span className="absolute -bottom-5 -right-3 h-10 w-10 rounded-full bg-black/10" />
      <span className="relative flex" style={{ width: size * 0.42, height: size * 0.42 }}><Icon className="h-full w-full" strokeWidth={2.4} /></span>
    </span>
  );
};

/** Petit sac à dos dessiné (bouton des matières en haut de l'écran). */
export const BackpackIcon: React.FC<{ size?: number }> = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
    <path d="M11 8.5C11 5.5 13.2 3.5 16 3.5s5 2 5 5" fill="none" stroke="#1E3A8A" strokeWidth="2.4" strokeLinecap="round" />
    <rect x="6" y="8" width="20" height="21" rx="7" fill="#2563EB" />
    <rect x="6" y="8" width="20" height="9" rx="6" fill="#3B82F6" />
    <rect x="9.5" y="18.5" width="13" height="8" rx="3" fill="#1D4ED8" />
    <rect x="9.5" y="18.5" width="13" height="2.6" rx="1.3" fill="#60A5FA" />
    <rect x="14.6" y="13.2" width="2.8" height="3.6" rx="1.2" fill="#FBBF24" />
    <path d="M6 14v8M26 14v8" stroke="#1E40AF" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

/**
 * Barre de progression fine, couleur de la matière.
 * `memoryKey` : la barre part du dernier pourcentage affiché et file jusqu'au nouveau (fin de mini-leçon).
 */
export const MasteryBar: React.FC<{ percent: number; color: string; className?: string; memoryKey?: string }> = ({ percent, color, className, memoryKey }) => {
  const shown = useAnimatedPercent(memoryKey, percent);
  return (
    <div className={`h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden ${className || ''}`}>
      <div
        className={`h-full rounded-full ${memoryKey ? '' : 'transition-[width] duration-500'}`}
        style={{ width: `${shown}%`, backgroundColor: color }}
      />
    </div>
  );
};

/** Pourcentage écrit à côté d'une barre : monte en même temps qu'elle (même `memoryKey`). */
export const AnimatedPercent: React.FC<{ percent: number; memoryKey: string }> = ({ percent, memoryKey }) => (
  <>{useAnimatedPercent(memoryKey, percent)}</>
);
