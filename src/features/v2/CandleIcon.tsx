import React, { useId } from 'react';
import type { CandleLevel } from '../../lib/candle';

/**
 * La bougie bleue de KONAN, dessinée en SVG (cire ombrée, coulures, soucoupe, mèche, flamme en 3 couches).
 * 0 : éteinte, filets de fumée · 1 : petite flamme · 2 : flamme · 3 : grande flamme, halo et étincelles.
 * `size` = hauteur en pixels (largeur = 2/3).
 */
export const CandleIcon: React.FC<{ level: CandleLevel; size?: number; className?: string; still?: boolean }> = ({ level, size = 22, className, still = false }) => {
  const id = useId().replace(/:/g, '');
  const u = (name: string) => `url(#${name}-${id})`;
  const lit = level > 0;
  const flameScale = level === 1 ? 0.62 : level === 2 ? 0.86 : 1.08;
  const anim = (cls: string) => (still ? undefined : cls);
  return (
    <svg
      width={(size * 2) / 3}
      height={size}
      viewBox="0 0 32 48"
      aria-hidden="true"
      className={className}
      style={{ overflow: 'visible' }}
    >
      <defs>
        {/* Cire : ombre à gauche, reflet, ombre à droite */}
        <linearGradient id={`wax-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="28%" stopColor="#E0F2FE" />
          <stop offset="45%" stopColor="#F0F9FF" />
          <stop offset="78%" stopColor="#93C5FD" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        <linearGradient id={`top-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#BFDBFE" />
          <stop offset="100%" stopColor="#F0F9FF" />
        </linearGradient>
        <linearGradient id={`dish-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#64748B" />
          <stop offset="40%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        {/* Flamme : bleu profond à la base, cyan au milieu, presque blanc au cœur */}
        <linearGradient id={`fo-${id}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#1E40AF" />
          <stop offset="35%" stopColor="#2563EB" />
          <stop offset="75%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#7DD3FC" />
        </linearGradient>
        <linearGradient id={`fm-${id}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </linearGradient>
        <radialGradient id={`glow-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`light-${id}`} cx="50%" cy="0%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Halo de lumière derrière la flamme */}
      {lit && (
        <circle
          cx="16" cy="13" r={level === 3 ? 15 : level === 2 ? 11.5 : 8.5}
          fill={u('glow')}
          className={anim('konan-candle-halo')}
        />
      )}

      {/* Soucoupe */}
      <ellipse cx="16" cy="45.2" rx="13" ry="2.6" fill="#334155" opacity="0.35" />
      <ellipse cx="16" cy="44" rx="12.5" ry="2.8" fill={u('dish')} />
      <ellipse cx="16" cy="43.3" rx="10" ry="1.7" fill="#E2E8F0" opacity="0.7" />

      {/* Corps de la bougie */}
      <path d="M8.5 22.5 V42.2 Q8.5 44 16 44 Q23.5 44 23.5 42.2 V22.5 Z" fill={u('wax')} />
      {/* Coulures de cire */}
      <path d="M10.6 22.8 Q10.4 27.5 11.2 29.6 Q12 31 12.7 29.4 Q13.1 26.8 13 22.8 Z" fill="#F0F9FF" opacity="0.95" />
      <path d="M19.4 22.8 Q19.5 25 20.1 26.1 Q20.7 26.9 21.2 25.8 Q21.5 24.3 21.4 22.8 Z" fill="#DBEAFE" />
      {/* Reflet vertical */}
      <rect x="11.2" y="31" width="1.5" height="10" rx="0.75" fill="#FFFFFF" opacity="0.65" />
      {/* Dessus : bord et cuvette de cire fondue */}
      <ellipse cx="16" cy="22.5" rx="7.5" ry="2.2" fill={u('top')} />
      <ellipse cx="16" cy="22.7" rx="5.2" ry="1.3" fill="#BFDBFE" />
      {lit && <ellipse cx="16" cy="22.4" rx="7" ry="2" fill={u('light')} />}

      {/* Mèche */}
      <path d="M16 22.6 Q15.6 20.2 16.4 17.6" stroke="#1E293B" strokeWidth="1.15" strokeLinecap="round" fill="none" />
      {lit ? (
        <circle cx="16.4" cy="17.7" r="0.75" fill="#1E3A8A" />
      ) : (
        <circle cx="16.4" cy="17.7" r="0.7" fill="#F97316" opacity="0.55" />
      )}

      {lit ? (
        <g transform={`translate(16 21) scale(${flameScale}) translate(-16 -21)`}>
          <g className={anim('konan-candle-flame')} style={{ transformOrigin: '16px 21px' }}>
            {/* Flamme extérieure : pointe un peu penchée, petite langue de feu à gauche */}
            <path
              d="M16.6 1.2 C15.2 4.6 18.6 7.2 20.6 10.4 C22.6 13.6 22.4 17.6 19.8 19.8 C18.8 20.7 17.5 21.3 16 21.3 C12.2 21.3 9.6 18.6 9.7 15.2 C9.8 12.4 11.4 10.6 12.6 8.8 C12.9 10.4 13.6 11.4 14.6 11.8 C13.8 8.4 14.6 4.4 16.6 1.2 Z"
              fill={u('fo')}
            />
            {/* Flamme du milieu */}
            <path
              d="M16.4 6.4 C15.8 8.8 18.4 10.8 19.2 13.4 C20 16.2 18.6 19.6 16 19.6 C13.6 19.6 12.2 17.6 12.6 15.4 C12.9 13.8 13.9 12.8 14.6 11.8 C15 13 15.6 13.6 16.2 13.8 C15.6 11.4 15.6 8.8 16.4 6.4 Z"
              fill={u('fm')}
              opacity="0.95"
            />
            {/* Cœur lumineux */}
            <path
              d="M16 12 C17 13.6 17.9 15 17.7 16.7 C17.5 18 16.8 18.7 16 18.7 C15.2 18.7 14.5 18 14.3 16.7 C14.1 15 15 13.6 16 12 Z"
              fill="#F8FAFC"
              opacity="0.95"
            />
          </g>
        </g>
      ) : (
        <g className={anim('konan-candle-smoke')} fill="none" strokeLinecap="round">
          <path d="M16.4 16.6 C14.6 14 18.4 12 16.2 9.2 C14.6 7.2 17.4 5.4 16.4 3.4" stroke="#94A3B8" strokeWidth="1.1" opacity="0.8" />
          <path d="M17.2 13.2 C19 11.6 16.4 9.6 18.2 7.6" stroke="#CBD5E1" strokeWidth="0.9" opacity="0.7" />
        </g>
      )}

      {/* Grande flamme : petites étincelles */}
      {level === 3 && (
        <g fill="#BAE6FD">
          <circle cx="7.5" cy="8" r="0.9" className={anim('konan-candle-spark')} />
          <circle cx="25" cy="6" r="0.7" className={anim('konan-candle-spark konan-candle-spark--b')} />
          <circle cx="23.5" cy="14" r="0.6" className={anim('konan-candle-spark konan-candle-spark--c')} />
        </g>
      )}
    </svg>
  );
};
