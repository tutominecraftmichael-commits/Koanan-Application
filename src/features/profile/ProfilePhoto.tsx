/**
 * KONAN sérieux (2026-12-12) : photo de profil ronde, ou les initiales si l'élève n'a pas de photo
 * (ou si sa photo n'a pas encore été vérifiée : seules les photos acceptées sont montrées aux autres).
 * Remplace le personnage dessiné (AnimatedAvatar).
 */
import React, { useState } from 'react';

export function initialsOf(name: string): string {
  const words = String(name || '').trim().split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w));
  if (!words.length) return '?';
  const first = words[0].match(/[\p{L}\p{N}]/u)?.[0] || '';
  const second = words.length > 1 ? (words[words.length - 1].match(/[\p{L}\p{N}]/u)?.[0] || '') : '';
  return (first + second).toUpperCase() || '?';
}

export const ProfilePhoto: React.FC<{
  name: string;
  src?: string | null;
  size?: number;
  className?: string;
}> = ({ name, src, size = 44, className = '' }) => {
  const [broken, setBroken] = useState(false);
  const showImg = Boolean(src) && !broken;
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-blue-50 text-blue-600 dark:border-white/10 dark:bg-blue-500/15 dark:text-blue-300 ${className}`}
      style={{ width: size, height: size }}
    >
      {showImg ? (
        <img
          src={src || ''}
          alt={`Photo de ${name}`}
          width={size}
          height={size}
          draggable={false}
          referrerPolicy="no-referrer"
          onError={() => setBroken(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span aria-label={name} className="font-semibold leading-none" style={{ fontSize: Math.max(11, Math.round(size * 0.38)) }}>
          {initialsOf(name)}
        </span>
      )}
    </span>
  );
};
