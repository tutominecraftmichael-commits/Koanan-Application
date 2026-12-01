import React from 'react';
import { defaultAvatarForSeed, type AvatarConfig } from '../../lib/avatar/avatarCatalog';
import { AvatarV2Full } from './AvatarV2';

/**
 * Personnage en pied jusqu'aux genoux (choix du fondateur, 2026-12-01), dans une carte à la couleur de fond
 * choisie par l'élève. Il respire doucement ; ses yeux ne clignent pas.
 */
export const ProfileFigure: React.FC<{
  name: string;
  avatarConfig?: AvatarConfig | null;
  seed: string;
  height: number;
  showCustomizeBadge?: boolean;
  /** Anneau autour de la carte (ex. doré pour la tenue Pro) */
  ring?: string;
  children?: React.ReactNode;
}> = ({ name, avatarConfig, seed, height, showCustomizeBadge = false, ring = 'ring-4 ring-sky-400/40 shadow-xl shadow-sky-500/15', children }) => {
  const bg = avatarConfig?.bgColor || defaultAvatarForSeed(seed).bgColor || '#1E3A5F';
  return (
    <span
      className={`relative flex justify-center overflow-hidden rounded-[28px] ${ring}`}
      style={{ width: Math.round(height * 0.78), height: Math.round(height * 0.93), paddingTop: Math.round(height * 0.04), background: `radial-gradient(120% 90% at 50% 18%, ${bg}B3, ${bg})` }}
    >
      <AvatarV2Full config={avatarConfig} seed={seed} height={height} alt={`Personnage de ${name}`} />
      {showCustomizeBadge && (
        <span title="Personnalise ton personnage !" className="absolute top-2 right-2 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-4 w-4 bg-sky-500 border-2 border-white" />
        </span>
      )}
      {children}
    </span>
  );
};
