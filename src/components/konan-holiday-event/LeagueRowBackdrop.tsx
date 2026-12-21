/**
 * Fond de profil sur la LIGNE de l'élève dans la ligue (fondateur 2026-12-21 : « sur sa ligne, vous mettez le
 * fond… feux d'artifice : on voit des feux d'artifice monter et exploser sur sa ligne », visible par tous).
 * - bg_feux : nuit violette, ville en silhouette, fusées qui montent puis éclatent, l'une après l'autre ;
 * - bg_nuit : nuit bleue, étoiles, petite lune, neige qui tombe, sol enneigé.
 * Dessiné en code ; immobile avec « réduire les animations ». Le texte de la ligne passe en clair par-dessus.
 */
import React from 'react';
import type { ProfileBackgroundId } from './eventConfig';

const CSS = `
@keyframes khe-rw-rise { 0% { transform: translateY(var(--h)); opacity: 0; } 4% { opacity: 1; } 34% { transform: translateY(0); opacity: 1; } 36%, 100% { transform: translateY(0); opacity: 0; } }
@keyframes khe-rw-burst { 0%, 33% { transform: scale(.1); opacity: 0; } 40% { opacity: 1; } 68% { transform: scale(1); opacity: .95; } 88%, 100% { transform: scale(1.12); opacity: 0; } }
@keyframes khe-rw-snow { from { transform: translateY(-6px); } to { transform: translateY(74px); } }
@keyframes khe-rw-tw { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .khe-rw-anim { animation: none !important; } .khe-rw-rocket { display: none; } }
`;

// x, hauteur d'éclatement, rayon, couleur, durée, décalage
const FIREWORKS = [
  { x: 60, y: 18, r: 15, col: '#FDE047', dur: 3.2, delay: 0 },
  { x: 150, y: 15, r: 13, col: '#F472B6', dur: 3.6, delay: -1.1 },
  { x: 235, y: 20, r: 16, col: '#67E8F9', dur: 3.4, delay: -2.3 },
  { x: 315, y: 15, r: 14, col: '#C4B5FD', dur: 3.8, delay: -0.6 },
  { x: 375, y: 22, r: 12, col: '#FDBA74', dur: 3.0, delay: -1.8 },
];

export const LeagueRowBackdrop: React.FC<{ id: ProfileBackgroundId | null | undefined }> = ({ id }) => {
  if (!id) return null;
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <style>{CSS}</style>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 64" preserveAspectRatio="xMidYMid slice">
        {id === 'bg_feux' && (
          <>
            <defs>
              <linearGradient id="khe-rw-feux" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#1E1B4B" />
                <stop offset="1" stopColor="#4C1D95" />
              </linearGradient>
            </defs>
            <rect width="400" height="64" fill="url(#khe-rw-feux)" />
            {FIREWORKS.map((f, i) => (
              <g key={i}>
                {/* La fusée monte (petit point + traînée)… */}
                <g className="khe-rw-anim khe-rw-rocket" style={{ ['--h' as string]: `${64 - f.y}px`, animation: `khe-rw-rise ${f.dur}s ease-out ${f.delay}s infinite` }}>
                  <line x1={f.x} y1={f.y} x2={f.x} y2={f.y + 9} stroke={f.col} strokeWidth="1.4" strokeLinecap="round" opacity=".6" />
                  <circle cx={f.x} cy={f.y} r="1.6" fill="#FFFFFF" />
                </g>
                {/* … puis éclate */}
                <g className="khe-rw-anim" style={{ transformOrigin: `${f.x}px ${f.y}px`, animation: `khe-rw-burst ${f.dur}s ease-out ${f.delay}s infinite` }}>
                  {Array.from({ length: 12 }, (_, k) => {
                    const a = (k / 12) * Math.PI * 2;
                    return <line key={k} x1={f.x + Math.cos(a) * f.r * 0.3} y1={f.y + Math.sin(a) * f.r * 0.3} x2={f.x + Math.cos(a) * f.r} y2={f.y + Math.sin(a) * f.r} stroke={f.col} strokeWidth="1.5" strokeLinecap="round" />;
                  })}
                  {Array.from({ length: 12 }, (_, k) => {
                    const a = (k / 12) * Math.PI * 2 + 0.26;
                    return <circle key={`d${k}`} cx={f.x + Math.cos(a) * f.r * 1.15} cy={f.y + Math.sin(a) * f.r * 1.15} r="1" fill={f.col} />;
                  })}
                </g>
              </g>
            ))}
            {/* Ville en silhouette */}
            <path d="M0 64 L0 56 L18 56 L18 50 L34 50 L34 57 L58 57 L58 48 L70 48 L70 55 L96 55 L96 51 L120 51 L120 58 L150 58 L150 49 L168 49 L168 56 L200 56 L200 52 L226 52 L226 46 L240 46 L240 57 L270 57 L270 50 L296 50 L296 56 L330 56 L330 48 L346 48 L346 57 L372 57 L372 52 L400 52 L400 64 Z" fill="#0F0A2E" />
          </>
        )}
        {id === 'bg_nuit' && (
          <>
            <defs>
              <linearGradient id="khe-rw-nuit" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#0B1B45" />
                <stop offset="1" stopColor="#1E3A8A" />
              </linearGradient>
            </defs>
            <rect width="400" height="64" fill="url(#khe-rw-nuit)" />
            {Array.from({ length: 12 }, (_, i) => (
              <circle key={`s${i}`} cx={(i * 47 + 21) % 400} cy={(i * 13 + 5) % 34} r={i % 3 === 0 ? 1.2 : 0.8} fill="#FFFFFF" className="khe-rw-anim" style={{ animation: `khe-rw-tw ${2 + (i % 3) * 0.7}s ease-in-out ${-i * 0.4}s infinite` }} />
            ))}
            <circle cx="372" cy="16" r="8" fill="#FEF3C7" />
            <circle cx="375.5" cy="13.5" r="7" fill="#102257" />
            {Array.from({ length: 16 }, (_, i) => (
              <circle key={`f${i}`} cx={(i * 29 + 9) % 400} cy={0} r={0.9 + (i % 3) * 0.4} fill="#FFFFFF" opacity=".9" className="khe-rw-anim" style={{ animation: `khe-rw-snow ${4 + (i % 4)}s linear ${-((i * 1.3) % 6)}s infinite` }} />
            ))}
            <path d="M0 61 C 80 58, 160 63, 240 60 C 300 58, 350 62, 400 59.5 L400 64 L0 64 Z" fill="#E0F2FE" opacity=".7" />
          </>
        )}
      </svg>
    </span>
  );
};
