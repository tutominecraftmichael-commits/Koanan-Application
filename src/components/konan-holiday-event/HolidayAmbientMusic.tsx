/**
 * Fêtes (fondateur, 2026-12-21) : le remix de Noël KONAN joue PARTOUT dans l'appli pendant la saison
 * des Fêtes (22/12 → 05/01). Seul l'Événement a sa propre chanson (elle passe devant, puis le remix reprend).
 * Aucun bouton sur les écrans : la musique se coupe dans les Paramètres (« Sons et musique »).
 * Le navigateur n'autorise le son qu'après un geste : si l'élève a déjà touché l'appli, la musique part
 * tout de suite, sinon au premier toucher. Silence pendant KONÉ et la Course aux Questions (raceSounds).
 */
import { useEffect } from 'react';
import { claimHolidayMusic, releaseHolidayMusic } from '../../lib/sound/raceSounds';
import { isSnowSeason } from './HolidaySnow';

const GESTURES = ['pointerdown', 'keydown', 'touchstart'] as const;

export function HolidayAmbientMusic(): null {
  useEffect(() => {
    if (!isSnowSeason()) return;
    const start = () => claimHolidayMusic('app', 'synth', { priority: 1, level: 1.6 });
    // Au premier geste : (re)lance, ce qui débloque aussi le son sur iPhone
    const onGesture = () => { start(); GESTURES.forEach((g) => window.removeEventListener(g, onGesture, true)); };
    GESTURES.forEach((g) => window.addEventListener(g, onGesture, { capture: true, passive: true }));
    const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
    if (ua?.hasBeenActive) start();
    return () => {
      GESTURES.forEach((g) => window.removeEventListener(g, onGesture, true));
      releaseHolidayMusic('app');
    };
  }, []);
  return null;
}
