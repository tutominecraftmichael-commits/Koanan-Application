/**
 * Kit partagé des scènes animées, partie sans dessin : couleurs, morceaux de formule, horloge de la scène.
 * (Les dessins sont dans kit.tsx.)
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import type { Part } from '../stages/SpeedStage';

export { fmt, textW } from '../stages/measure';
export type { Part };

export const COL = {
  blue: '#2563EB',
  green: '#16A34A',
  orange: '#EA580C',
  purple: '#7C3AED',
  red: '#DC2626',
  ink: '#0F172A',
  muted: '#475569',
  amber: '#D97706',
  sky: '#0284C7',
} as const;

/** Temps (s) montré dans un aperçu figé. */
export const STILL_E = 30;

/** Morceau de formule en couleur. */
export const T = (t: string, c?: string): Part => ({ t, c });
/** Indice : sub(0) = « ₀ ». */
export const sub = (i: number) => String.fromCharCode(0x2080 + i);

/** Progression 0 → 1 entre les secondes a et b. */
export const ramp = (e: number, a: number, b: number) => Math.min(1, Math.max(0, (e - a) / (b - a)));

/**
 * Horloge de la scène : e = secondes depuis le début de la scène en cours (figée à STILL_E en aperçu) ; now = depuis
 * le début de l'explication (pour ce qui continue d'une scène à l'autre).
 * markDone() : vrai la première fois seulement dans la scène (pour n'appeler onInteractiveDone qu'une fois).
 */
export function useSceneClock(still: boolean | undefined, sceneIndex: number) {
  const [now, setNow] = useState(0);
  const [start, setStart] = useState<{ scene: number; t: number }>({ scene: sceneIndex, t: 0 });
  const doneSent = useRef(false);
  useEffect(() => {
    if (still) return;
    const t0 = performance.now();
    const id = window.setInterval(() => setNow((performance.now() - t0) / 1000), 33);
    return () => window.clearInterval(id);
  }, [still]);
  useEffect(() => {
    doneSent.current = false;
  }, [sceneIndex]);
  const markDone = useCallback(() => {
    if (doneSent.current) return false;
    doneSent.current = true;
    return true;
  }, []);
  if (start.scene !== sceneIndex) setStart({ scene: sceneIndex, t: now });
  const e = still ? STILL_E : start.scene === sceneIndex ? now - start.t : 0;
  return { e, now: still ? STILL_E : now, markDone };
}
