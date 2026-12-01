import React, { memo } from 'react';
import type { AvatarConfig } from '../../lib/avatar/avatarCatalog';
import { AvatarV2 } from './AvatarV2';

/**
 * Avatar rond de l'élève (classement, en-tête, amis, quêtes…).
 *
 * Depuis le 2026-12-01, le dessin est celui du « style 2 » (AvatarV2 : contours épais, ombres, grands yeux,
 * respiration douce, sans clignement). Ce composant garde son ancien nom et ses propriétés pour que tous
 * les écrans passent au nouveau dessin sans changement. L'ancien dessin reste dans l'historique git.
 */
export interface AnimatedAvatarProps {
  /** Configuration personnalisée (si null/undefined, un avatar par défaut est généré à partir de `seed`) */
  config?: AvatarConfig | null;
  /** Identifiant unique de l'élève (konanId, nom ou uid) : décale la respiration et génère l'avatar par défaut */
  seed?: string;
  /** Diamètre en pixels */
  size?: number;
  /** Classes supplémentaires (ex. anneau ring-2) */
  className?: string;
  /** Affiche une petite pastille incitant l'élève à personnaliser son personnage */
  showCustomizeBadge?: boolean;
  /** Label accessible */
  alt?: string;
}

export const AnimatedAvatar: React.FC<AnimatedAvatarProps> = memo(({
  config,
  seed = 'konan',
  size = 44,
  className = '',
  showCustomizeBadge = false,
  alt = 'Avatar KONAN',
}) => {
  if (!showCustomizeBadge) {
    return <AvatarV2 config={config} seed={seed} size={size} className={className} alt={alt} />;
  }
  return (
    <span className={`relative inline-flex shrink-0 ${className}`} style={{ width: size, height: size }}>
      <AvatarV2 config={config} seed={seed} size={size} alt={alt} />
      <span title="Personnalise ton personnage !" className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-sky-500 border-2 border-white dark:border-[#0A0F1C]" />
      </span>
    </span>
  );
});

AnimatedAvatar.displayName = 'AnimatedAvatar';
