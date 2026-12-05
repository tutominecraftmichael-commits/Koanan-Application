import React from 'react';
import { Atom, BookOpen, Brain, Calculator, FlaskConical, Globe2, Landmark, Leaf, GraduationCap } from 'lucide-react';
import type { SubjectGlyph as Glyph } from '../../lib/curriculum/mastery';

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

/** Barre de progression fine, couleur de la matière. */
export const MasteryBar: React.FC<{ percent: number; color: string; className?: string }> = ({ percent, color, className }) => (
  <div className={`h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden ${className || ''}`}>
    <div
      className="h-full rounded-full transition-[width] duration-500"
      style={{ width: `${Math.max(0, Math.min(100, percent))}%`, backgroundColor: color }}
    />
  </div>
);
