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
      className="relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-2xl"
      // Blanc écrit ici : en mode jour, le filet d'index.css fonce « text-white » et le dessin devenait noir sur la couleur
      style={{ width: size, height: size * 0.82, backgroundColor: color, color: '#FFFFFF', boxShadow: `inset 0 -${Math.round(size / 14)}px 0 rgba(0,0,0,0.18)` }}
      aria-hidden="true"
    >
      <span className="absolute -left-3 -top-4 h-12 w-12 rounded-full bg-white/15" />
      <span className="absolute -bottom-5 -right-3 h-10 w-10 rounded-full bg-black/10" />
      <span className="relative flex" style={{ width: size * 0.42, height: size * 0.42 }}><Icon className="h-full w-full" strokeWidth={2.4} /></span>
    </span>
  );
};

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
