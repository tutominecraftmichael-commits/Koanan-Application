import React, { useId } from 'react';
import type { CandleLevel } from '../../lib/candle';

/**
 * La bougie bleue de KONAN (SVG léger, animée en CSS).
 * 0 : éteinte, un filet de fumée · 1 : étincelle · 2 : flamme · 3 : grande flamme avec halo.
 */
export const CandleIcon: React.FC<{ level: CandleLevel; size?: number; className?: string }> = ({ level, size = 22, className }) => {
  const id = useId().replace(/:/g, '');
  const flameScale = level === 1 ? 0.55 : level === 2 ? 0.8 : 1;
  return (
    <svg
      width={size * 0.75}
      height={size}
      viewBox="0 0 24 32"
      aria-hidden="true"
      className={className}
      style={{ overflow: 'visible' }}
    >
      <defs>
        <linearGradient id={`fl-${id}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="55%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </linearGradient>
        <radialGradient id={`halo-${id}`}>
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {level === 3 && <circle cx="12" cy="9" r="11" fill={`url(#halo-${id})`} className="konan-candle-halo" />}

      {/* Corps de la bougie */}
      <rect x="7" y="15" width="10" height="15" rx="2.2" className="fill-slate-200 dark:fill-slate-700" />
      <rect x="7" y="15" width="10" height="3" rx="1.5" className="fill-sky-300 dark:fill-sky-500/70" />
      <rect x="9" y="19" width="1.6" height="8" rx="0.8" className="fill-white/80 dark:fill-white/15" />
      {/* Mèche */}
      <rect x="11.4" y="12" width="1.2" height="3.4" rx="0.6" className="fill-slate-600 dark:fill-slate-300" />

      {level === 0 ? (
        <g className="konan-candle-smoke" fill="none" strokeLinecap="round">
          <path d="M12 11 C 10 8.5, 14 7, 12 4.5" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.2" />
          <path d="M12.5 7 C 14.5 5.5, 11.5 3.5, 13.5 1.5" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="1" />
        </g>
      ) : (
        <g style={{ transformOrigin: '12px 13px', transform: `scale(${flameScale})` }}>
          <g className="konan-candle-flame" style={{ transformOrigin: '12px 13px' }}>
            <path d="M12 1.5 C 16.8 6.5, 17 10.5, 12 13.2 C 7 10.5, 7.2 6.5, 12 1.5 Z" fill={`url(#fl-${id})`} />
            <path d="M12 6.5 C 14 8.6, 14 10.6, 12 12 C 10 10.6, 10 8.6, 12 6.5 Z" fill="#F0F9FF" opacity="0.9" />
          </g>
        </g>
      )}
    </svg>
  );
};
