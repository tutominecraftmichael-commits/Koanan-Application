/**
 * Vibration et « moins d'animations » de la mini-leçon (voir lessonFx.tsx), dans un fichier sans composant.
 * (L'éclair bleu qui montait frapper la barre a été retiré le 2026-12-26 : remplacé par les badges COMBO.)
 */
import { isVibrateOn } from '../../lib/soundSettings';

/**
 * Vibration du téléphone (Android ; l'iPhone ne laisse pas les sites vibrer). Réglage « Vibrations » dans
 * Paramètres → Sons et musique. Coups de 40 ms au moins : plus courts, beaucoup de petits moteurs ne se
 * sentent pas (fondateur, Blackview : « ça ne vibre pas »).
 */
export const buzz = (pattern: number | number[]) => {
  if (!isVibrateOn()) return;
  try { navigator.vibrate?.(pattern); } catch { /* pas de vibreur */ }
};

export const reducedMotion = () => typeof window === 'undefined' || Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
