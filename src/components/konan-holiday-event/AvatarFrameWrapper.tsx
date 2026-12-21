import React, { useId } from 'react';
import type { ProfileFrameId } from './eventConfig';

export interface AvatarFrameWrapperProps {
  frameId: ProfileFrameId | null | undefined;
  size: number;
  children: React.ReactNode;
  className?: string;
}

/**
 * Cadres de profil de l'Événement Fêtes (gardés à vie) :
 * - frame_christmas « Noël animé » : couronne de sapin, baies rouges, guirlande lumineuse qui scintille, nœud doré ;
 * - frame_occult « Énergie occulte » : aura bleu électrique, cyan et violet qui tourne, étincelles.
 * Animations en transform/opacity ; immobiles avec « réduire les animations » (classes khe-* de HolidayDecor).
 */
export const AvatarFrameWrapper: React.FC<AvatarFrameWrapperProps> = ({ frameId, size, children, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  if (!frameId) return <span className={`relative inline-flex shrink-0 ${className}`}>{children}</span>;

  const pad = Math.max(6, Math.round(size * 0.14));
  const outer = size + pad * 2;
  const c = outer / 2;
  const ringR = size / 2 + pad * 0.48;

  return (
    <span className={`relative inline-flex shrink-0 items-center justify-center ${className}`} style={{ width: outer, height: outer }}>
      <style>{`
        @keyframes khe-f-spin { to { transform: rotate(360deg); } }
        @keyframes khe-f-spin-rev { to { transform: rotate(-360deg); } }
        @keyframes khe-f-tw { 0%,100% { opacity: .2; } 50% { opacity: 1; } }
        @keyframes khe-f-pulse { 0%,100% { opacity: .55; transform: scale(.97); } 50% { opacity: 1; transform: scale(1.04); } }
        @media (prefers-reduced-motion: reduce) { .khe-f-anim { animation: none !important; } }
      `}</style>

      {frameId === 'frame_christmas' && (
        <svg className="pointer-events-none absolute inset-0" width={outer} height={outer} viewBox={`0 0 ${outer} ${outer}`} aria-hidden="true">
          {/* Couronne : deux épaisseurs de branches */}
          <circle cx={c} cy={c} r={ringR} fill="none" stroke="#166534" strokeWidth={pad * 1.05} />
          <circle cx={c} cy={c} r={ringR} fill="none" stroke="#22C55E" strokeWidth={pad * 0.62} strokeDasharray={`${pad * 0.5} ${pad * 0.42}`} strokeLinecap="round" />
          <circle cx={c} cy={c} r={ringR + pad * 0.2} fill="none" stroke="#15803D" strokeWidth={pad * 0.36} strokeDasharray={`${pad * 0.32} ${pad * 0.7}`} strokeLinecap="round" />
          {/* Baies rouges */}
          {Array.from({ length: 9 }, (_, i) => {
            const a = (i / 9) * Math.PI * 2 + 0.35;
            return <circle key={`b${i}`} cx={c + Math.cos(a) * ringR} cy={c + Math.sin(a) * ringR} r={pad * 0.2} fill="#DC2626" stroke="#7F1D1D" strokeWidth={0.8} />;
          })}
          {/* Guirlande lumineuse qui scintille */}
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i / 12) * Math.PI * 2;
            return (
              <circle
                key={`l${i}`}
                className="khe-f-anim"
                cx={c + Math.cos(a) * (ringR - pad * 0.18)}
                cy={c + Math.sin(a) * (ringR - pad * 0.18)}
                r={pad * 0.13}
                fill={i % 3 === 0 ? '#FDE68A' : i % 3 === 1 ? '#FFFFFF' : '#FCA5A5'}
                style={{ animation: `khe-f-tw ${1.4 + (i % 3) * 0.5}s ease-in-out ${(i % 4) * 0.35}s infinite` }}
              />
            );
          })}
          {/* Nœud doré en bas */}
          <g transform={`translate(${c} ${c + ringR})`}>
            <path d={`M0 0 C ${-pad} ${-pad * 0.9}, ${-pad * 1.5} ${pad * 0.2}, ${-pad * 0.2} ${pad * 0.25} Z`} fill="#F59E0B" stroke="#B45309" strokeWidth={1} />
            <path d={`M0 0 C ${pad} ${-pad * 0.9}, ${pad * 1.5} ${pad * 0.2}, ${pad * 0.2} ${pad * 0.25} Z`} fill="#F59E0B" stroke="#B45309" strokeWidth={1} />
            <path d={`M-2 2 l ${-pad * 0.45} ${pad * 0.9} M2 2 l ${pad * 0.45} ${pad * 0.9}`} stroke="#D97706" strokeWidth={pad * 0.22} strokeLinecap="round" />
            <circle r={pad * 0.24} fill="#FBBF24" stroke="#B45309" strokeWidth={1} />
          </g>
        </svg>
      )}

      {frameId === 'frame_occult' && (
        <>
          <span
            aria-hidden="true"
            className="khe-f-anim pointer-events-none absolute rounded-full blur-[6px]"
            style={{ inset: pad * 0.1, background: 'radial-gradient(circle, rgba(56,189,248,.55) 55%, rgba(124,58,237,.45) 68%, transparent 74%)', animation: 'khe-f-pulse 2.2s ease-in-out infinite' }}
          />
          <svg className="pointer-events-none absolute inset-0" width={outer} height={outer} viewBox={`0 0 ${outer} ${outer}`} aria-hidden="true">
            <defs>
              <linearGradient id={`occ-a-${uid}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#22D3EE" />
                <stop offset=".5" stopColor="#3B82F6" />
                <stop offset="1" stopColor="#7C3AED" />
              </linearGradient>
            </defs>
            <circle cx={c} cy={c} r={ringR} fill="none" stroke="#0F172A" strokeWidth={pad * 0.9} />
            <g className="khe-f-anim" style={{ transformOrigin: `${c}px ${c}px`, animation: 'khe-f-spin 3.2s linear infinite' }}>
              <circle cx={c} cy={c} r={ringR} fill="none" stroke={`url(#occ-a-${uid})`} strokeWidth={pad * 0.55} strokeDasharray={`${ringR * 1.6} ${ringR * 0.5} ${ringR * 0.9} ${ringR * 0.7}`} strokeLinecap="round" />
            </g>
            <g className="khe-f-anim" style={{ transformOrigin: `${c}px ${c}px`, animation: 'khe-f-spin-rev 5s linear infinite' }}>
              <circle cx={c} cy={c} r={ringR + pad * 0.28} fill="none" stroke="#A78BFA" strokeWidth={pad * 0.18} strokeDasharray={`${ringR * 0.5} ${ringR * 1.1}`} strokeLinecap="round" opacity=".9" />
              <circle cx={c} cy={c} r={ringR - pad * 0.3} fill="none" stroke="#67E8F9" strokeWidth={pad * 0.14} strokeDasharray={`${ringR * 0.3} ${ringR * 0.8}`} strokeLinecap="round" opacity=".9" />
            </g>
            {Array.from({ length: 6 }, (_, i) => {
              const a = (i / 6) * Math.PI * 2 + 0.5;
              const rr = ringR + pad * 0.45;
              return (
                <circle
                  key={i}
                  className="khe-f-anim"
                  cx={c + Math.cos(a) * rr}
                  cy={c + Math.sin(a) * rr}
                  r={pad * 0.12}
                  fill={i % 2 ? '#67E8F9' : '#C4B5FD'}
                  style={{ animation: `khe-f-tw ${0.9 + (i % 3) * 0.4}s ease-in-out ${i * 0.2}s infinite` }}
                />
              );
            })}
          </svg>
        </>
      )}

      <span className="relative z-10 inline-flex items-center justify-center overflow-hidden rounded-full" style={{ width: size, height: size }}>
        {children}
      </span>
    </span>
  );
};
