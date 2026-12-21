import React from 'react';
import type { ProfileFrameId } from './eventConfig';

export interface AvatarFrameWrapperProps {
  frameId: ProfileFrameId | null;
  size: number;
  children: React.ReactNode;
  className?: string;
}

/**
 * Cadre animé 60 fps autour de la photo de profil (Profil & Boutique Fêtes) :
 * - `frame_christmas` : Noël animé (bordure rouge/or/sapin + flocons & étincelles festives)
 * - `frame_jjk` : Jujutsu Kaisen (halo d'énergie occulte bleu électrique, cyan profond & violet sombre)
 * Utilise uniquement transform/opacity et respecte prefers-reduced-motion.
 */
export const AvatarFrameWrapper: React.FC<AvatarFrameWrapperProps> = ({
  frameId,
  size,
  children,
  className = '',
}) => {
  if (!frameId) {
    return <span className={`relative inline-flex shrink-0 ${className}`}>{children}</span>;
  }

  const pad = Math.max(5, Math.round(size * 0.08));
  const outer = size + pad * 2;

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
      style={{ width: outer, height: outer }}
    >
      <style>{`
        @keyframes konan-frame-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes konan-frame-spin-rev {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes konan-frame-pulse {
          0%, 100% { transform: scale(1); opacity: 0.72; }
          50% { transform: scale(1.06); opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .konan-frame-anim { animation: none !important; }
        }
      `}</style>

      {frameId === 'frame_christmas' && (
        <>
          {/* Halo festif sapin / rouge / or */}
          <span
            aria-hidden="true"
            className="konan-frame-anim pointer-events-none absolute inset-0 rounded-full"
            style={{
              background: 'conic-gradient(from 0deg, #DC2626, #F59E0B, #15803D, #FCD34D, #DC2626)',
              animation: 'konan-frame-spin 7s linear infinite',
              padding: pad,
            }}
          />
          {/* Anneau intérieur fin doré */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full border border-amber-200/80"
            style={{ inset: Math.max(2, pad - 2) }}
          />
          {/* Petites étincelles / flocons en orbite */}
          <span
            aria-hidden="true"
            className="konan-frame-anim pointer-events-none absolute inset-0"
            style={{ animation: 'konan-frame-spin 11s linear infinite' }}
          >
            <span className="absolute -top-1 left-1/2 -translate-x-1/2 text-[10px] leading-none text-amber-200 select-none">✦</span>
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-[10px] leading-none text-white select-none">❄</span>
            <span className="absolute top-1/2 -left-1 -translate-y-1/2 text-[9px] leading-none text-red-300 select-none">✦</span>
            <span className="absolute top-1/2 -right-1 -translate-y-1/2 text-[9px] leading-none text-emerald-200 select-none">❄</span>
          </span>
        </>
      )}

      {frameId === 'frame_jjk' && (
        <>
          {/* Aura d'énergie occulte pulsante */}
          <span
            aria-hidden="true"
            className="konan-frame-anim pointer-events-none absolute -inset-1 rounded-full blur-[5px]"
            style={{
              background: 'conic-gradient(from 45deg, #0284C7, #22D3EE, #5B21B6, #0EA5E9, #312E81, #0284C7)',
              animation: 'konan-frame-pulse 2.4s ease-in-out infinite',
            }}
          />
          {/* Anneau principal énergie occulte */}
          <span
            aria-hidden="true"
            className="konan-frame-anim pointer-events-none absolute inset-0 rounded-full"
            style={{
              background: 'conic-gradient(from 0deg, #0EA5E9, #22D3EE, #6D28D9, #0F172A, #38BDF8, #7C3AED, #0EA5E9)',
              animation: 'konan-frame-spin 3.6s linear infinite',
            }}
          />
          {/* Contre-ondulation violette / cyan */}
          <span
            aria-hidden="true"
            className="konan-frame-anim pointer-events-none absolute inset-0 rounded-full opacity-75"
            style={{
              background: 'conic-gradient(from 180deg, transparent 0deg, rgba(34,211,238,0.85) 50deg, transparent 110deg, rgba(139,92,246,0.9) 210deg, transparent 290deg)',
              animation: 'konan-frame-spin-rev 5.2s linear infinite',
            }}
          />
        </>
      )}

      {/* Contenu photo / avatar au centre */}
      <span
        className="relative z-10 inline-flex items-center justify-center rounded-full bg-slate-950/90"
        style={{ width: size, height: size }}
      >
        {children}
      </span>
    </span>
  );
};
