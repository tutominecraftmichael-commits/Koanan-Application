import React, { useEffect, useRef, useState } from 'react';
import { playMascotReaction, type MascotReaction } from '../../lib/mascotMotion';

/**
 * KONAN, le personnage principal : le cube bleu aux deux K, avec ses gants blancs, ses baskets et sa montre.
 * SEULEMENT dans le rendez-vous (fondateur 2026-12-30 : « elle n'a plus sa place là-bas… uniquement dans la partie
 * rendez-vous ») : ne le remettre sur aucun autre écran.
 * Dessin du fondateur (2026-12-14), poses générées par Gemini à partir de ce dessin, comme pour la peluche KONÉ
 * (scripts/generateKonanFrames.mjs → public/konan-char/*.webp, toutes dans le même cadre : il ne saute pas d'une pose à l'autre).
 *
 * Au repos il ne bouge pas ; chaque nouvelle pose arrive en fondu. Il réagit (prop `react`) : saut, fête, mine penchée.
 *
 * Poses (les noms d'origine sont gardés pour ne rien casser ailleurs) :
 * - idle      : repos, regarde sa montre ;
 * - wave      : « Salut ! » ;
 * - explain   : explique, doigt levé ;
 * - watch     : montre sa montre du doigt (le temps) ;
 * - notes     : réfléchit, main sous le menton ;
 * - done      : pouce levé, clin d'œil (« Bien joué ») ;
 * - jump      : bras en l'air (« Bravo ! ») ;
 * - encourage : bras ouverts (« Courage, tu peux le faire ») ;
 * - sad / sad_watch : l'élève ne répond plus → montre sa montre ;
 * - whoa      : réponses trop rapides → doigt levé (« Doucement ») ;
 * - pause / cta : repos.
 */
export type KonanMascotPose = 'wave' | 'jump' | 'notes' | 'done' | 'idle'
  | 'explain'
  | 'watch'
  | 'sad'
  | 'sad_watch'
  | 'whoa'
  | 'encourage'
  | 'pause'
  | 'cta';

interface KonanMascotProps {
  pose?: KonanMascotPose;
  /** Largeur du cadre en pixels (la hauteur vaut 1,1 × la largeur, comme l'ancien cube) */
  size?: number;
  className?: string;
  /** Sans respiration (captures, petites vignettes) */
  still?: boolean;
  /**
   * Réaction (fondateur 2026-12-26 : « fais-les bouger ») : saut, fête avec étincelles, petite mine penchée.
   * Elle se joue à chaque changement de `reactKey` (ex. le nombre de réponses données).
   */
  react?: MascotReaction | null;
  reactKey?: number | string;
}

const FRAME: Record<KonanMascotPose, string> = {
  idle: 'master',
  pause: 'master',
  cta: 'master',
  wave: 'salut',
  explain: 'explique',
  whoa: 'explique',
  watch: 'montre',
  sad: 'montre',
  sad_watch: 'montre',
  notes: 'reflechit',
  done: 'pouce',
  jump: 'bravo',
  encourage: 'encourage',
};

export const konanFrameSrc = (pose: KonanMascotPose) => `/konan-char/${FRAME[pose]}.webp`;

// Toutes les poses chargées une fois : passer de l'une à l'autre ne fait jamais d'image vide
let preloaded = false;
const preloadAll = () => {
  if (preloaded || typeof window === 'undefined') return;
  preloaded = true;
  for (const f of new Set(Object.values(FRAME))) {
    const im = new Image();
    im.decoding = 'async';
    im.src = `/konan-char/${f}.webp`;
  }
};

// Animations : .kcx-breathe et .kcx-in dans src/index.css

export const KonanMascot: React.FC<KonanMascotProps> = ({ pose = 'idle', size = 160, className = '', still = false, react = null, reactKey }) => {
  useEffect(preloadAll, []);
  const src = konanFrameSrc(FRAME[pose] ? pose : 'idle');
  // La première image s'affiche sans fondu ; les suivantes arrivent en douceur
  const [first, setFirst] = useState(true);
  useEffect(() => { const t = setTimeout(() => setFirst(false), 50); return () => clearTimeout(t); }, []);
  const bodyRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!react || reactKey === undefined) return;
    playMascotReaction(bodyRef.current, react);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reactKey]);

  return (
    <span
      className={`relative inline-flex items-end justify-center select-none ${className}`}
      style={{ width: size, height: Math.round(size * 1.1) }}
      role="img"
      aria-label="KONAN"
    >
      {/* Étincelles de la fête (5 d'affilée, fin de leçon) */}
      {react === 'cheer' && reactKey !== undefined && (
        <span key={reactKey} aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[38%] z-[2]">
          {Array.from({ length: 10 }, (_, i) => (
            <span
              key={i}
              className={`kcx-spark absolute -ml-[3px] -mt-[3px] h-[7px] w-[7px] rounded-full ${i % 3 === 0 ? 'bg-sky-400' : i % 3 === 1 ? 'bg-blue-500' : 'bg-amber-300'}`}
              style={{ ['--r' as string]: `${i * 36}deg`, ['--d' as string]: `${Math.round(size * 0.62)}px` }}
            />
          ))}
        </span>
      )}
      <span ref={bodyRef} className={`flex h-full w-full items-end justify-center ${still ? '' : 'kcx-breathe'}`}>
        <img
          key={src}
          src={src}
          alt=""
          draggable={false}
          className={`block max-h-full max-w-full object-contain ${first ? '' : 'kcx-in'}`}
          style={{ width: '100%', height: '100%', objectPosition: '50% 100%' }}
        />
      </span>
    </span>
  );
};

export default KonanMascot;
