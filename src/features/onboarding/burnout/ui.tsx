/**
 * Habillage de l'accueil anti-burnout, dans la même famille que l'appli (fondateur, 2026-12-13 : « tout est
 * blanc… dès qu'on finit, on tombe sur le bleu et les dessins ») : fond bleu ciel, tuiles d'icônes colorées
 * (comme les matières de l'accueil), titres bien gras, bouton principal en relief.
 * Toujours en clair (pas de dark:) : l'accueil reste lisible quel que soit le mode du téléphone.
 */
import React from 'react';

export type Tone = 'blue' | 'sky' | 'indigo' | 'violet' | 'teal' | 'emerald' | 'amber' | 'orange' | 'rose';

export const TONES: Record<Tone, { bg: string; fg: string }> = {
  blue: { bg: '#DBEAFE', fg: '#2563EB' },
  sky: { bg: '#E0F2FE', fg: '#0284C7' },
  indigo: { bg: '#E0E7FF', fg: '#4F46E5' },
  violet: { bg: '#EDE9FE', fg: '#7C3AED' },
  teal: { bg: '#CCFBF1', fg: '#0D9488' },
  emerald: { bg: '#D1FAE5', fg: '#059669' },
  amber: { bg: '#FEF3C7', fg: '#D97706' },
  orange: { bg: '#FFEDD5', fg: '#EA580C' },
  rose: { bg: '#FFE4E6', fg: '#E11D48' },
};

/** Fond des écrans : bleu ciel en haut, blanc en bas. */
export const KB_BG = 'bg-gradient-to-b from-[#DCEBFF] via-[#F1F7FF] to-white';

/** Carte blanche posée sur le fond bleu. */
export const KB_CARD = 'rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_1px_3px_rgba(15,23,42,0.06)]';

/** Bouton principal : bleu #2563EB, relief qui s'enfonce au toucher. */
export const KB_PRIMARY = 'h-14 w-full rounded-2xl bg-blue-600 text-[16px] font-bold text-white shadow-[0_4px_0_#1E40AF] hover:bg-blue-700 active:translate-y-[3px] active:shadow-[0_1px_0_#1E40AF] disabled:bg-slate-200 disabled:text-[#64748B] disabled:shadow-none cursor-pointer disabled:cursor-default';

/** Tuile d'icône colorée (même allure que les icônes des matières dans l'appli). */
export const IconTile: React.FC<{
  tone: Tone;
  icon: React.ElementType;
  size?: number;
  className?: string;
  /** Couleur pleine, icône blanche (sur le fond bleu) */
  solid?: boolean;
}> = ({ tone, icon: Icon, size = 44, className = '', solid = false }) => (
  <span
    aria-hidden="true"
    className={`inline-flex shrink-0 items-center justify-center rounded-2xl ${className}`}
    style={{
      width: size,
      height: size,
      background: solid ? TONES[tone].fg : TONES[tone].bg,
      color: solid ? '#FFFFFF' : TONES[tone].fg,
      boxShadow: solid ? `0 3px 0 ${TONES[tone].fg}55` : undefined,
    }}
  >
    <Icon style={{ width: Math.round(size * 0.5), height: Math.round(size * 0.5) }} strokeWidth={2.2} />
  </span>
);
