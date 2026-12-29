/**
 * Bouton « Jouer » des cours animés (fondateur, 2026-12-28 : « il ne faut pas mettre le bouton continuer, il faut
 * mettre le bouton jouer… montrer que c'est une vidéo ») : rouge, avec le triangle blanc que tout le monde connaît.
 * Il sert partout où l'on lance ou relance une explication animée, et nulle part ailleurs : bleu = leçon à lire,
 * rouge avec le triangle = vidéo.
 */
import React from 'react';

/** Le triangle, seul (à poser sur un fond rouge). */
export function PlayTriangle({ size = 18, className = '' }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={`shrink-0 ${className}`} aria-hidden="true">
      <path d="M7.2 4.6v14.8c0 1 1.1 1.6 2 1.1l11.6-7.4a1.3 1.3 0 0 0 0-2.2L9.2 3.5c-.9-.5-2 .1-2 1.1z" fill="currentColor" />
    </svg>
  );
}

/** Petite touche de lecture : rectangle rouge arrondi, triangle blanc (listes, affiche de la vidéo). */
export function PlayBadge({ width = 34, className = '' }: { width?: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center bg-[#E11D2E] text-white ${className}`}
      style={{ width, height: Math.round(width * 0.7), borderRadius: Math.round(width * 0.2) }}
    >
      <PlayTriangle size={Math.round(width * 0.44)} />
    </span>
  );
}

export function PlayButton({
  onClick,
  label = 'Jouer',
  className = '',
  children,
}: {
  onClick: () => void;
  label?: string;
  className?: string;
  /** Décor posé sur le bouton (neige de l'événement). */
  children?: React.ReactNode;
}) {
  return (
    <button type="button" onClick={onClick} className={`k-btn k-btn-play ${className}`}>
      {children}
      <PlayTriangle size={22} />
      <span>{label}</span>
    </button>
  );
}
