/** Le ciel de l'heure (design « aube ») : en-tête de l'accueil et rendez-vous avec KONAN. */
import type { DayPhase } from '../../lib/dayPhase';

export const SKY: Record<DayPhase, { bg: string; glow: string }> = {
  night: { bg: 'linear-gradient(165deg, #070F26 0%, #11245A 58%, #1E3A8A 100%)', glow: 'rgba(147, 197, 253, 0.35)' },
  dawn: { bg: 'linear-gradient(172deg, #1E3A8A 0%, #4F7BD8 46%, #F6B98A 100%)', glow: 'rgba(255, 214, 165, 0.75)' },
  day: { bg: 'linear-gradient(172deg, #1D4ED8 0%, #3B82F6 48%, #93C5FD 100%)', glow: 'rgba(255, 244, 214, 0.8)' },
  dusk: { bg: 'linear-gradient(172deg, #172554 0%, #4338CA 50%, #F08A6C 100%)', glow: 'rgba(255, 186, 140, 0.6)' },
};

/** Étoiles fixes (positions en %), la nuit et au crépuscule. */
export const STARS = [
  [8, 18, 2], [17, 42, 1.5], [26, 12, 1.5], [34, 30, 2], [45, 9, 1.5], [52, 36, 1.5], [61, 16, 2],
  [70, 8, 1.5], [12, 64, 1.5], [40, 58, 1.5], [57, 66, 1.5], [24, 80, 1.5],
] as const;
