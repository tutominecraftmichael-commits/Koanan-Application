/**
 * Fêtes (fondateur, 2026-12-21) : sur l'accueil, le remix de Noël KONAN joue dès qu'on y entre.
 * Le navigateur n'autorise le son qu'après un geste : si l'élève a déjà touché l'appli, la musique part
 * tout de suite, sinon au premier toucher. Petit bouton son (le même réglage que l'événement).
 * Quand l'événement s'ouvre, sa chanson passe devant ; à sa fermeture, le remix reprend (raceSounds).
 */
import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { claimHolidayMusic, isRaceMuted, RACE_MUTE_EVENT, releaseHolidayMusic, setRaceMuted, unlockRaceAudio } from '../../lib/sound/raceSounds';

const GESTURES = ['pointerdown', 'keydown', 'touchstart'] as const;

export const HomeHolidayMusic: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [muted, setMuted] = useState(isRaceMuted());

  useEffect(() => {
    const syncMute = () => setMuted(isRaceMuted());
    window.addEventListener(RACE_MUTE_EVENT, syncMute);
    const start = () => claimHolidayMusic('home', 'synth', { priority: 1, level: 1.6 });
    // Au premier geste : (re)lance, ce qui débloque aussi le son sur iPhone
    const onGesture = () => { start(); GESTURES.forEach((g) => window.removeEventListener(g, onGesture, true)); };
    GESTURES.forEach((g) => window.addEventListener(g, onGesture, { capture: true, passive: true }));
    const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
    if (ua?.hasBeenActive) start();
    return () => {
      window.removeEventListener(RACE_MUTE_EVENT, syncMute);
      GESTURES.forEach((g) => window.removeEventListener(g, onGesture, true));
      releaseHolidayMusic('home');
    };
  }, []);

  const toggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    unlockRaceAudio();
    setRaceMuted(!muted);
    if (muted) claimHolidayMusic('home', 'synth', { priority: 1, level: 1.6 });
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={muted ? 'Mettre la musique des Fêtes' : 'Couper la musique des Fêtes'}
      aria-pressed={!muted}
      // Pas de text-white : le filet du mode jour foncerait l'icône ; la couleur vient de l'en-tête
      className={`grid h-7 w-7 place-items-center rounded-full bg-white/15 ring-1 ring-white/30 backdrop-blur-sm transition-transform active:scale-90 ${className}`}
    >
      {muted ? <VolumeX className="h-3.5 w-3.5" aria-hidden="true" /> : <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />}
    </button>
  );
};
