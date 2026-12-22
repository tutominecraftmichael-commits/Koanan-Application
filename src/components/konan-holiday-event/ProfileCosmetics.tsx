/**
 * Récompenses de profil de l'Événement Fêtes, en plus des cadres (fondateur 2026-12-21 : « le cadre seulement,
 * ça ne suffit pas ») :
 * - un TITRE affiché sous le nom (badge) ;
 * - un FOND dessiné derrière la photo du profil (le haut de la page Profil et de la fiche publique).
 * Tout est dessiné en code (rien à télécharger). Gardés à vie ; immobiles avec « réduire les animations ».
 */
import React, { useMemo } from 'react';
import { Sparkles, Star, TreePine } from 'lucide-react';
import { BACKGROUND_LABELS, TITLE_LABELS, type ProfileBackgroundId, type ProfileTitleId } from './eventConfig';

/**
 * Titres animés et lumineux (fondateur 2026-12-21 : « ça doit être animé, lumineux… propre », sans barre blanche
 * qui passe) : les couleurs du badge glissent lentement, une lueur de sa couleur respire autour, l'icône
 * scintille et de petites étoiles s'allument à tour de rôle sur les bords.
 */
const TITLE_STYLES: Record<ProfileTitleId, { colors: string; text: string; edge: string; glow: string; star: string; Icon: typeof Star }> = {
  title_lumiere: { colors: '#F59E0B, #FDE047, #FBBF24, #F97316, #F59E0B', text: '#451A03', edge: '#B45309', glow: 'rgba(251,191,36,.85)', star: '#FEF08A', Icon: Sparkles },
  title_esprit: { colors: '#B91C1C, #F43F5E, #15803D, #DC2626, #B91C1C', text: '#FFFFFF', edge: '#7F1D1D', glow: 'rgba(244,63,94,.7)', star: '#FECACA', Icon: TreePine },
  title_star: { colors: '#5B21B6, #4F46E5, #DB2777, #7C3AED, #5B21B6', text: '#FEF08A', edge: '#3B0764', glow: 'rgba(139,92,246,.8)', star: '#FDE68A', Icon: Star },
};

// Animations légères pour les téléphones modestes (fondateur 2026-12-21 : « ça bug un peu ») : seulement des
// transform et opacity (pas de box-shadow ni de background-position animés, qui redessinent à chaque image).
const TITLE_CSS = `
@keyframes khe-tt-flow { 0% { transform: translateX(0); } 100% { transform: translateX(-66.66%); } }
@keyframes khe-tt-glow { 0%,100% { opacity: .25; } 50% { opacity: 1; } }
@keyframes khe-tt-icon { 0%,100% { transform: scale(1) rotate(0deg); } 50% { transform: scale(1.22) rotate(12deg); } }
@keyframes khe-tt-star { 0%,100% { transform: scale(0); opacity: 0; } 45%,55% { transform: scale(1); opacity: 1; } }
.khe-tt-flow { animation: khe-tt-flow 5s ease-in-out infinite alternate; }
.khe-tt-glow { animation: khe-tt-glow 2.4s ease-in-out infinite; }
.khe-tt-icon { animation: khe-tt-icon 1.8s ease-in-out infinite; }
.khe-tt-star { animation: khe-tt-star 2.4s ease-in-out infinite; }
.khe-tt-still .khe-tt-flow, .khe-tt-still .khe-tt-glow, .khe-tt-still .khe-tt-icon, .khe-tt-still .khe-tt-star { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) { .khe-tt-flow, .khe-tt-glow, .khe-tt-icon { animation: none; } .khe-tt-star { display: none; } }
`;

/** Petite étoile à 4 branches. */
const Twinkle: React.FC<{ color: string; edge: string; size: number; style: React.CSSProperties }> = ({ color, edge, size, style }) => (
  // Contour de la couleur du badge : l'étoile reste visible sur le fond blanc du mode jour
  <svg viewBox="0 0 10 10" width={size} height={size} aria-hidden="true" className="khe-tt-star pointer-events-none absolute" style={{ filter: `drop-shadow(0 0 1px ${edge}) drop-shadow(0 0 1px ${edge})`, ...style }}>
    <path d="M5 0 L6.1 3.9 L10 5 L6.1 6.1 L5 10 L3.9 6.1 L0 5 L3.9 3.9 Z" fill={color} />
  </svg>
);

/**
 * Badge du titre. Taille discrète (fondateur 2026-12-21 : « les titres sont trop gros »).
 * `still` : figé (cartes de la boutique : beaucoup d'aperçus à la fois ralentissaient les téléphones).
 */
export const ProfileTitleBadge: React.FC<{ titleId: ProfileTitleId | null | undefined; small?: boolean; still?: boolean; className?: string }> = ({ titleId, small = false, still = false, className = '' }) => {
  if (!titleId || !TITLE_STYLES[titleId]) return null;
  const st = TITLE_STYLES[titleId];
  const Icon = st.Icon;
  const s = small ? 5 : 6.5;
  return (
    // keep-dark : couleurs fixes déjà contrastées, le filet de sécurité du mode jour (index.css) n'y touche pas
    <span className={`keep-dark relative inline-flex ${still ? 'khe-tt-still' : ''} ${className}`}>
      <style>{TITLE_CSS}</style>
      {/* Lueur de la couleur du titre, qui respire (opacité seulement) */}
      <span aria-hidden="true" className="khe-tt-glow pointer-events-none absolute inset-0 rounded-full" style={{ boxShadow: `0 0 ${small ? 6 : 8}px 1px ${st.glow}` }} />
      <span
        className={`relative inline-flex items-center overflow-hidden rounded-full font-extrabold leading-tight ${small ? 'gap-0.5 px-1.5 py-px text-[9.5px]' : 'gap-1 px-2 py-[2px] text-[11px]'}`}
        style={{
          color: st.text,
          border: `1px solid ${st.edge}`,
          boxShadow: '0 1px 2px rgba(0,0,0,.25)',
          textShadow: st.text === '#451A03' ? '0 1px 0 rgba(255,255,255,.35)' : `0 0 5px ${st.glow}`,
        }}
      >
        {/* Les couleurs glissent : un dégradé trois fois plus large qui se déplace (transform) */}
        <span aria-hidden="true" className="khe-tt-flow pointer-events-none absolute inset-y-0 left-0 w-[300%]" style={{ backgroundImage: `linear-gradient(110deg, ${st.colors})` }} />
        <Icon className={`khe-tt-icon relative ${small ? 'h-2.5 w-2.5' : 'h-3 w-3'}`} strokeWidth={2.6} aria-hidden="true" />
        <span className="relative">{TITLE_LABELS[titleId]}</span>
      </span>
      <Twinkle color={st.star} edge={st.edge} size={s} style={{ top: -s * 0.45, left: s * 0.6, animationDelay: '0s' }} />
      <Twinkle color={st.star} edge={st.edge} size={s} style={{ top: -s * 0.3, right: s * 0.2, animationDelay: '-0.8s' }} />
      <Twinkle color={st.star} edge={st.edge} size={s * 0.8} style={{ bottom: -s * 0.4, right: s * 1.4, animationDelay: '-1.6s' }} />
    </span>
  );
};

const BACKDROP_CSS = `
@keyframes khe-bd-snow { from { transform: translateY(-12px); } to { transform: translateY(212px); } }
@keyframes khe-bd-tw { 0%,100% { opacity: .35; } 50% { opacity: 1; } }
@keyframes khe-bd-burst { 0%, 6% { transform: scale(.1); opacity: 0; } 14% { opacity: 1; } 55% { transform: scale(1); opacity: .95; } 80%, 100% { transform: scale(1.15); opacity: 0; } }
.khe-bd-still .khe-bd-anim { animation-play-state: paused !important; }
@media (prefers-reduced-motion: reduce) { .khe-bd-anim { animation: none !important; } }
`;

/** Fond dessiné, qui remplit son conteneur (position absolue). `still` : figé (cartes de la boutique). */
export const ProfileBackdrop: React.FC<{ id: ProfileBackgroundId | null | undefined; still?: boolean; className?: string }> = ({ id, still = false, className = '' }) => {
  const flakes = useMemo(() => Array.from({ length: 26 }, (_, i) => ({
    key: i, x: (i * 37) % 400, r: 1.2 + (i % 3) * 0.7, dur: 6 + (i % 5) * 1.4, delay: -((i * 1.7) % 9),
  })), []);
  const bursts = useMemo(() => [
    { x: 70, y: 52, r: 30, col: '#FDE047', dur: 2.6, delay: 0 },
    { x: 330, y: 44, r: 34, col: '#F472B6', dur: 2.9, delay: -0.9 },
    { x: 200, y: 30, r: 22, col: '#67E8F9', dur: 2.4, delay: -1.6 },
    { x: 130, y: 110, r: 24, col: '#C4B5FD', dur: 3.1, delay: -2.1 },
    { x: 285, y: 118, r: 26, col: '#FDBA74', dur: 2.7, delay: -0.4 },
    { x: 372, y: 140, r: 18, col: '#86EFAC', dur: 2.5, delay: -1.2 },
    { x: 28, y: 140, r: 18, col: '#FFFFFF', dur: 2.8, delay: -1.9 },
  ], []);
  if (!id) return null;
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${still ? 'khe-bd-still' : ''} ${className}`} title={BACKGROUND_LABELS[id]}>
      <style>{BACKDROP_CSS}</style>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice">
        {id === 'bg_nuit' && (
          <>
            <defs>
              <linearGradient id="khe-bd-nuit" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#0B1B45" />
                <stop offset="1" stopColor="#1E3A8A" />
              </linearGradient>
              <radialGradient id="khe-bd-moon" cx=".5" cy=".5" r=".5">
                <stop offset="0" stopColor="#FEF9C3" stopOpacity=".55" />
                <stop offset="1" stopColor="#FEF9C3" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="400" height="200" fill="url(#khe-bd-nuit)" />
            {/* Étoiles */}
            {Array.from({ length: 18 }, (_, i) => (
              <circle key={`st${i}`} cx={(i * 53 + 17) % 400} cy={(i * 29 + 11) % 110} r={i % 4 === 0 ? 1.6 : 1} fill="#FFFFFF" className="khe-bd-anim" style={{ animation: `khe-bd-tw ${2 + (i % 4) * 0.6}s ease-in-out ${-i * 0.3}s infinite` }} />
            ))}
            {/* Lune */}
            <circle cx="338" cy="46" r="34" fill="url(#khe-bd-moon)" />
            <circle cx="338" cy="46" r="17" fill="#FEF3C7" />
            <circle cx="345" cy="41" r="15" fill="#13265C" opacity=".9" />
            {/* Sapins et collines enneigées */}
            {[[40, 150, 26], [78, 160, 20], [300, 155, 24], [360, 148, 30]].map(([x, y, h], i) => (
              <g key={`t${i}`}>
                <path d={`M${x} ${y - h} L${x + h * 0.45} ${y} L${x - h * 0.45} ${y} Z`} fill="#065F46" />
                <path d={`M${x} ${y - h} L${x + h * 0.2} ${y - h * 0.55} L${x - h * 0.2} ${y - h * 0.55} Z`} fill="#ECFEFF" opacity=".85" />
              </g>
            ))}
            <path d="M0 168 C 70 146, 140 176, 210 160 C 280 146, 340 170, 400 156 L400 200 L0 200 Z" fill="#E0F2FE" />
            <path d="M0 182 C 90 166, 170 190, 260 176 C 320 168, 360 184, 400 176 L400 200 L0 200 Z" fill="#FFFFFF" />
            {/* Neige qui tombe */}
            {flakes.map((f) => (
              <circle key={`f${f.key}`} cx={f.x} cy={0} r={f.r} fill="#FFFFFF" opacity=".9" className="khe-bd-anim" style={{ animation: `khe-bd-snow ${f.dur}s linear ${f.delay}s infinite` }} />
            ))}
          </>
        )}
        {id === 'bg_feux' && (
          <>
            <defs>
              <linearGradient id="khe-bd-feux" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#1E1B4B" />
                <stop offset=".7" stopColor="#3B0764" />
                <stop offset="1" stopColor="#581C87" />
              </linearGradient>
            </defs>
            <rect width="400" height="200" fill="url(#khe-bd-feux)" />
            {Array.from({ length: 14 }, (_, i) => (
              <circle key={`st${i}`} cx={(i * 61 + 9) % 400} cy={(i * 37 + 7) % 160} r={0.9} fill="#FFFFFF" opacity=".7" />
            ))}
            {bursts.map((b, i) => (
              <g key={`b${i}`} className="khe-bd-anim" style={{ transformOrigin: `${b.x}px ${b.y}px`, animation: `khe-bd-burst ${b.dur}s ease-out ${b.delay}s infinite` }}>
                {Array.from({ length: 14 }, (_, k) => {
                  const a = (k / 14) * Math.PI * 2;
                  return <line key={k} x1={b.x + Math.cos(a) * b.r * 0.25} y1={b.y + Math.sin(a) * b.r * 0.25} x2={b.x + Math.cos(a) * b.r} y2={b.y + Math.sin(a) * b.r} stroke={b.col} strokeWidth="2" strokeLinecap="round" />;
                })}
                {Array.from({ length: 14 }, (_, k) => {
                  const a = (k / 14) * Math.PI * 2 + 0.22;
                  return <circle key={`d${k}`} cx={b.x + Math.cos(a) * b.r * 1.12} cy={b.y + Math.sin(a) * b.r * 1.12} r="1.4" fill={b.col} />;
                })}
              </g>
            ))}
            {/* Ville la nuit, en silhouette */}
            <path d="M0 200 L0 170 L24 170 L24 156 L46 156 L46 172 L70 172 L70 150 L84 150 L84 140 L96 140 L96 166 L128 166 L128 158 L150 158 L150 176 L176 176 L176 148 L198 148 L198 170 L230 170 L230 160 L252 160 L252 144 L268 144 L268 172 L300 172 L300 154 L326 154 L326 168 L352 168 L352 150 L372 150 L372 174 L400 174 L400 200 Z" fill="#0F0A2E" />
          </>
        )}
      </svg>
    </div>
  );
};
