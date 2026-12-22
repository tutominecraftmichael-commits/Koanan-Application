import React, { useEffect, useMemo, useState } from 'react';
import { HOLIDAY_END_YMD, HOLIDAY_START_YMD } from './eventConfig';

/** Mode jour affiché en ce moment (classe « light » sur <html>), suivi en direct. */
export function useLightMode(): boolean {
  const read = () => typeof document !== 'undefined' && document.documentElement.classList.contains('light');
  const [light, setLight] = useState(read);
  useEffect(() => {
    const mo = new MutationObserver(() => setLight(read()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    setLight(read());
    return () => mo.disconnect();
  }, []);
  return light;
}

/**
 * Neige de l'accueil pendant l'Événement Fêtes (fondateur, 2026-12-21) : un tas de neige posé sur le bord
 * du haut des blocs choisis (en-tête « Bonjour », bouton « Commencer la leçon »), qui scintille et dont
 * de petits flocons se détachent, plus des flocons qui tombent dans le ciel de l'en-tête.
 * Simple décor : la date du téléphone suffit (aucun gain n'en dépend). Immobile avec « réduire les animations ».
 * Les animations (k-snow-*) sont dans index.css.
 */

// Mêmes dates que l'Événement (eventConfig.ts) : neige, KONÉ Père Noël et remix du 22/12 au 05/01 inclus
const SEASON_START = HOLIDAY_START_YMD;
const SEASON_END = HOLIDAY_END_YMD;

export function isSnowSeason(now = new Date()): boolean {
  if (import.meta.env.DEV) {
    const q = new URLSearchParams(window.location.search).get('neige');
    if (q === '1') return true;
    if (q === '0') return false;
  }
  const ymd = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  return ymd >= SEASON_START && ymd <= SEASON_END;
}

/** Contour d'un tas de neige : bosses irrégulières sur le dessus, extrémités qui retombent, dessous droit (posé sur le bord). */
function capPath(bumps: number): string {
  const w = 184 / bumps;
  let d = 'M0 26 C 2 26, 3 15, 8 13';
  for (let i = 0; i < bumps; i++) {
    const x0 = 8 + i * w;
    const peak = 2 + ((i * 7) % 4) * 1.7;
    const valley = 9 + ((i * 5) % 3) * 1.5;
    d += ` C ${(x0 + w * 0.12).toFixed(1)} ${peak.toFixed(1)}, ${(x0 + w * 0.88).toFixed(1)} ${peak.toFixed(1)}, ${(x0 + w).toFixed(1)} ${i === bumps - 1 ? 13 : valley.toFixed(1)}`;
  }
  return d + ' C 197 15, 198 26, 200 26 Z';
}

/**
 * Tas de neige posé sur le bord du haut d'un bloc. Le parent doit être en position relative ;
 * `overhang` = hauteur (px) qui descend sur le bloc, le reste dépasse au-dessus du bord.
 */
export const SnowCap: React.FC<{ height?: number; overhang?: number; bumps?: number; className?: string; drips?: number[] }> = ({
  height = 18, overhang = 6, bumps = 7, className = '', drips = [18, 47, 73],
}) => {
  const gid = React.useId().replace(/:/g, '');
  const d = useMemo(() => capPath(bumps), [bumps]);
  const sparkles = useMemo(() => [12, 31, 52, 68, 86].map((x, i) => ({ x, d: i * 0.7 })), []);
  // Mode jour : la neige blanche se perdrait sur le fond clair → contour bleu-gris, ombre plus marquée, dessous bleuté
  const light = useLightMode();
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute z-[3] block ${className}`} style={{ height, top: -(height - overhang) }}>
      <svg viewBox="0 0 200 26" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible" style={{ filter: light ? 'drop-shadow(0 3px 3px rgba(30,58,138,0.35))' : 'drop-shadow(0 2px 2px rgba(15,23,42,0.22))' }}>
        <defs>
          <linearGradient id={`sn${gid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset=".55" stopColor={light ? '#F1F6FF' : '#F8FBFF'} />
            <stop offset="1" stopColor={light ? '#B9CEF3' : '#D6E4FF'} />
          </linearGradient>
        </defs>
        <path d={d} fill={`url(#sn${gid})`} stroke={light ? '#7D93B8' : 'none'} strokeWidth={light ? 1.3 : 0} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
      </svg>
      {/* Petites coulées de neige qui pendent du bord */}
      {drips.map((x, i) => (
        <span key={`d${i}`} className="absolute rounded-b-full" style={{ left: `${x}%`, top: height - 2, width: 7 + (i % 2) * 3, height: 5 + (i % 3) * 2.5, background: light ? '#CFDDF7' : '#E4EDFF', boxShadow: light ? '0 1px 0 #7D93B8, 1px 0 0 #7D93B8, -1px 0 0 #7D93B8' : undefined }} />
      ))}
      {/* Scintillements sur la neige */}
      {sparkles.map((s, i) => (
        <span key={`s${i}`} className={`k-snow-glint absolute h-[3px] w-[3px] rounded-full ${light ? 'bg-sky-500' : 'bg-sky-300'}`} style={{ left: `${s.x}%`, top: height * 0.38, animationDelay: `${s.d}s` }} />
      ))}
      {/* Un flocon se détache du bord de temps en temps */}
      {drips.map((x, i) => (
        <span key={`f${i}`} className={`k-snow-drop absolute h-[4px] w-[4px] rounded-full ${light ? 'bg-sky-200 ring-1 ring-slate-400/70' : 'bg-white shadow-[0_0_4px_rgba(255,255,255,0.9)]'}`} style={{ left: `calc(${x}% + 2px)`, top: height + 2, animationDelay: `${1.2 + i * 1.7}s` }} />
      ))}
    </span>
  );
};

/** Flocons qui tombent dans un bloc (le bloc doit être en position relative et overflow-hidden). */
export const SnowFall: React.FC<{ count?: number }> = ({ count = 16 }) => {
  const flakes = useMemo(() => Array.from({ length: count }, (_, i) => ({
    left: (i * 37 + 7) % 100,
    size: 2.5 + (i % 4) * 1.1,
    dur: 5.5 + (i % 5) * 1.3,
    delay: -((i * 1.9) % 9),
    dx: ((i % 5) - 2) * 9,
    o: 0.55 + (i % 3) * 0.15,
  })), [count]);
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] block overflow-hidden">
      {flakes.map((f, i) => (
        <span
          key={i}
          className="k-snow-fall absolute -top-2 rounded-full bg-white"
          style={{ left: `${f.left}%`, width: f.size, height: f.size, opacity: f.o, animationDuration: `${f.dur}s`, animationDelay: `${f.delay}s`, ['--k-dx' as string]: `${f.dx}px`, boxShadow: '0 0 4px rgba(255,255,255,0.8)' }}
        />
      ))}
    </span>
  );
};
