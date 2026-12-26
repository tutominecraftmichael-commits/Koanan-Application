import { useEffect, useRef } from 'react';
import { MASCOT_CHEER_EVENT, playMascotReaction, recentCheer } from './mascotMotion';

/**
 * Mascotte de l'appli qui réagit (fondateur 2026-12-26) : fête quand une leçon vient d'être validée,
 * petit saut quand on la touche. Renvoie la ref à poser sur l'élément qui bouge et le geste « toucher ».
 */
export function useMascotCheer<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const cheer = () => playMascotReaction(ref.current, 'cheer');
    // Retour à l'écran juste après une leçon validée
    const t = recentCheer() ? window.setTimeout(cheer, 450) : 0;
    window.addEventListener(MASCOT_CHEER_EVENT, cheer);
    return () => {
      if (t) window.clearTimeout(t);
      window.removeEventListener(MASCOT_CHEER_EVENT, cheer);
    };
  }, []);
  const hop = () => playMascotReaction(ref.current, 'hop');
  return { ref, hop };
}
