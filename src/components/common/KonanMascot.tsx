import React, { useEffect, useState } from 'react';

/**
 * KONAN, le personnage principal : le cube bleu aux deux K, avec ses gants blancs, ses baskets et sa montre.
 * Dessin du fondateur (2026-12-14), poses générées par Gemini à partir de ce dessin, comme pour la peluche KONÉ
 * (scripts/generateKonanFrames.mjs → public/konan-char/*.webp, toutes dans le même cadre : il ne saute pas d'une pose à l'autre).
 *
 * Animation sobre : il respire doucement et chaque nouvelle pose arrive en fondu. Ni sauts ni étoiles.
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

export const KonanMascot: React.FC<KonanMascotProps> = ({ pose = 'idle', size = 160, className = '', still = false }) => {
  useEffect(preloadAll, []);
  const src = konanFrameSrc(FRAME[pose] ? pose : 'idle');
  // La première image s'affiche sans fondu ; les suivantes arrivent en douceur
  const [first, setFirst] = useState(true);
  useEffect(() => { const t = setTimeout(() => setFirst(false), 50); return () => clearTimeout(t); }, []);

  return (
    <span
      className={`relative inline-flex items-end justify-center select-none ${className}`}
      style={{ width: size, height: Math.round(size * 1.1) }}
      role="img"
      aria-label="KONAN"
    >
      <span className={`flex h-full w-full items-end justify-center ${still ? '' : 'kcx-breathe'}`}>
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
