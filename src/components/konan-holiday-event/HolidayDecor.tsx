import React, { useMemo } from 'react';
import { KonanMascot, type KonanMascotPose } from '../common/KonanMascot';

/**
 * Décor de l'Événement Fêtes, dessiné en code (rien à télécharger) :
 * neige / confettis, bonnet de KONAN, lanternes du chemin, paquet-cadeau, pluie de pièces.
 * Animations en transform/opacity seulement ; tout s'arrête avec « réduire les animations ».
 */

export const HOLIDAY_CSS = `
@keyframes khe-fall { 0% { transform: translate3d(0,-8vh,0) rotate(0deg); opacity: 0; } 8% { opacity: .9; } 92% { opacity: .8; } 100% { transform: translate3d(var(--dx,14px),104vh,0) rotate(var(--rot,180deg)); opacity: 0; } }
@keyframes khe-glow { 0%,100% { opacity: .55; transform: scale(1); } 50% { opacity: 1; transform: scale(1.12); } }
@keyframes khe-flicker { 0%,100% { transform: scaleY(1); } 40% { transform: scaleY(.88) translateY(1px); } 70% { transform: scaleY(1.06); } }
@keyframes khe-pop { 0% { transform: scale(.6); opacity: 0; } 60% { transform: scale(1.08); opacity: 1; } 100% { transform: scale(1); } }
@keyframes khe-lid { 0% { transform: translateY(0) rotate(0); } 35% { transform: translateY(-4px) rotate(-6deg); } 100% { transform: translateY(-34px) rotate(-24deg); opacity: 0; } }
@keyframes khe-shake { 0%,100% { transform: rotate(0); } 20% { transform: rotate(-7deg); } 40% { transform: rotate(6deg); } 60% { transform: rotate(-4deg); } 80% { transform: rotate(3deg); } }
@keyframes khe-coin { 0% { transform: translate3d(0,0,0) scale(.6); opacity: 0; } 15% { opacity: 1; } 100% { transform: translate3d(var(--cx),var(--cy),0) scale(1); opacity: 0; } }
@keyframes khe-rise { 0% { transform: translateY(8px); opacity: 0; } 20% { opacity: 1; } 100% { transform: translateY(-26px); opacity: 0; } }
@keyframes khe-spin { to { transform: rotate(360deg); } }
@keyframes khe-spin-rev { to { transform: rotate(-360deg); } }
@keyframes khe-pulse { 0%,100% { transform: scale(1); opacity: .75; } 50% { transform: scale(1.07); opacity: 1; } }
@keyframes khe-twinkle { 0%,100% { opacity: .25; transform: scale(.7); } 50% { opacity: 1; transform: scale(1); } }
@keyframes khe-slide-up { from { transform: translateY(100%); } to { transform: translateY(0); } }
.khe-pop { animation: khe-pop .45s cubic-bezier(.2,.9,.3,1.3) both; }
.khe-shake { animation: khe-shake .6s ease-in-out both; }
.khe-glow { animation: khe-glow 2.4s ease-in-out infinite; }
.khe-flicker { transform-origin: 50% 100%; animation: khe-flicker 1.6s ease-in-out infinite; }
.khe-slide-up { animation: khe-slide-up .28s cubic-bezier(.2,.9,.3,1) both; }
@media (prefers-reduced-motion: reduce) {
  .khe-anim, .khe-glow, .khe-flicker, .khe-shake, .khe-pop, .khe-slide-up { animation: none !important; }
  .khe-particle, .khe-coin-fx { display: none !important; }
}
`;

/** Neige (Congés, Noël) ou confettis or et bleu (Nouvel An). 22 flocons légers, 60 i/s en transform. */
export const HolidayParticles: React.FC<{ kind: 'snow' | 'confetti' | 'none' }> = ({ kind }) => {
  const items = useMemo(
    () => Array.from({ length: 22 }, (_, i) => ({
      id: i,
      left: `${(i * 37 + 11) % 100}%`,
      delay: `${-((i * 1.7) % 11)}s`,
      duration: `${8 + (i % 6) * 1.3}s`,
      size: kind === 'confetti' ? 5 + (i % 4) : 3 + (i % 5),
      dx: `${((i % 5) - 2) * 14}px`,
      rot: `${kind === 'confetti' ? 360 + i * 30 : 90}deg`,
      color: ['#FBBF24', '#3B82F6', '#F59E0B', '#60A5FA'][i % 4],
    })),
    [kind],
  );
  if (kind === 'none') return null;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((p) => (
        <span
          key={p.id}
          className="khe-particle absolute top-0"
          style={{
            left: p.left,
            width: p.size,
            height: kind === 'confetti' ? p.size * 1.7 : p.size,
            borderRadius: kind === 'confetti' ? 1.5 : 999,
            background: kind === 'confetti' ? p.color : undefined,
            animation: `khe-fall ${p.duration} linear ${p.delay} infinite`,
            ['--dx' as string]: p.dx,
            ['--rot' as string]: p.rot,
          }}
        >
          {kind === 'snow' && <span className="block h-full w-full rounded-full bg-sky-300/80 dark:bg-white/85 shadow-[0_0_6px_rgba(255,255,255,0.6)]" />}
        </span>
      ))}
    </div>
  );
};

/** Bonnet de Noël (rouge, bord blanc, pompon). */
export const SantaHat: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className = '', style }) => (
  <svg viewBox="0 0 120 92" className={className} style={style} aria-hidden="true">
    <defs>
      <linearGradient id="khe-hat-red" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#F43F5E" />
        <stop offset="1" stopColor="#B91C1C" />
      </linearGradient>
    </defs>
    <path d="M14 70 C 22 36, 50 8, 84 10 C 98 11, 108 22, 106 40 C 104 30, 96 26, 88 30 C 76 36, 80 56, 92 68 Z" fill="url(#khe-hat-red)" stroke="#7F1D1D" strokeWidth="3" strokeLinejoin="round" />
    <path d="M40 34 C 52 22, 66 18, 78 20" stroke="#FDA4AF" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".6" />
    <rect x="6" y="62" width="96" height="22" rx="11" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
    <circle cx="107" cy="44" r="11" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
  </svg>
);

/** KONAN en tenue de fête : son dessin + bonnet posé sur le haut du cube. */
export const FestiveKonan: React.FC<{ pose?: KonanMascotPose; size: number; hat?: boolean; still?: boolean }> = ({ pose = 'wave', size, hat = true, still }) => (
  <span className="relative inline-block" style={{ width: size, height: Math.round(size * 1.1) }}>
    <KonanMascot pose={pose} size={size} still={still} />
    {hat && (
      <SantaHat
        className="absolute"
        style={{ width: size * 0.5, left: size * 0.18, top: -size * 0.04, transform: 'rotate(-9deg)', filter: 'drop-shadow(0 2px 2px rgba(0,0,0,.18))' }}
      />
    )}
  </span>
);

/** Lanterne du chemin : allumée (flamme + halo) ou éteinte. */
export const Lantern: React.FC<{ lit: boolean; today?: boolean; size?: number; color?: string }> = ({ lit, today = false, size = 34, color = '#F59E0B' }) => (
  <span className="relative inline-flex items-center justify-center" style={{ width: size, height: size * 1.35 }}>
    {lit && <span className="khe-glow absolute rounded-full" style={{ inset: -size * 0.18, background: `radial-gradient(circle, ${color}66 0%, transparent 68%)` }} />}
    <svg viewBox="0 0 40 54" width={size} height={size * 1.35} aria-hidden="true" className="relative">
      <path d="M20 2 v6" stroke={lit ? '#92400E' : '#94A3B8'} strokeWidth="2.5" strokeLinecap="round" />
      <rect x="11" y="8" width="18" height="5" rx="2" fill={lit ? '#B45309' : '#94A3B8'} />
      <path d="M9 14 h22 l-2 30 h-18 z" fill={lit ? '#FEF3C7' : '#E2E8F0'} stroke={lit ? '#B45309' : '#94A3B8'} strokeWidth="2.5" strokeLinejoin="round" className={lit ? '' : 'dark:fill-slate-700'} />
      {lit ? (
        <g className="khe-flicker">
          <path d="M20 22 C 25 28, 25 34, 20 38 C 15 34, 15 28, 20 22 Z" fill={color} />
          <path d="M20 28 C 22.5 31, 22.5 34, 20 36 C 17.5 34, 17.5 31, 20 28 Z" fill="#FFFBEB" />
        </g>
      ) : (
        <path d="M20 26 v8" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 3" />
      )}
      <rect x="10" y="44" width="20" height="5" rx="2" fill={lit ? '#B45309' : '#94A3B8'} />
    </svg>
    {today && !lit && <span className="absolute -bottom-1 h-1.5 w-1.5 rounded-full bg-blue-500" />}
  </span>
);

/** Paquet-cadeau (le couvercle s'envole à l'ouverture). */
export const GiftBox: React.FC<{ size?: number; opening?: boolean; muted?: boolean; ribbon?: string; box?: string }> = ({
  size = 44, opening = false, muted = false, ribbon = '#F59E0B', box = '#2563EB',
}) => {
  const b = muted ? '#CBD5E1' : box;
  const r = muted ? '#94A3B8' : ribbon;
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" className="overflow-visible">
      <rect x="7" y="20" width="34" height="23" rx="3" fill={b} />
      <rect x="21" y="20" width="6" height="23" fill={r} />
      <g style={opening ? { animation: 'khe-lid .7s ease-out forwards', transformOrigin: '24px 18px' } : undefined}>
        <rect x="4" y="13" width="40" height="9" rx="3" fill={b} style={{ filter: 'brightness(1.12)' }} />
        <rect x="21" y="13" width="6" height="9" fill={r} />
        <path d="M24 13 C 18 4, 10 6, 13 11 C 15 14, 21 13, 24 13 Z M24 13 C 30 4, 38 6, 35 11 C 33 14, 27 13, 24 13 Z" fill={r} />
      </g>
    </svg>
  );
};

/** Pièce KONAN (petite icône dorée). */
export const CoinIcon: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className="shrink-0">
    <circle cx="12" cy="12" r="10.5" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
    <circle cx="12" cy="12" r="7.2" fill="#FBBF24" stroke="#D97706" strokeWidth="1" />
    <path d="M9.6 7.8 v8.4 M9.8 12 l4.4-4.2 M10.6 11.4 l4 4.8" stroke="#92400E" strokeWidth="1.8" strokeLinecap="round" fill="none" />
  </svg>
);

/** Petit cœur de vie. */
export const HeartIcon: React.FC<{ full: boolean; size?: number }> = ({ full, size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className="shrink-0">
    <path
      d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.1 5.3 3 1.7-1.9 3.2-3 5.3-3 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"
      fill={full ? '#F43F5E' : 'transparent'}
      stroke={full ? '#BE123C' : '#94A3B8'}
      strokeWidth="1.8"
    />
    {full && <path d="M7 8.2c.8-.9 1.9-1.1 2.8-.6" stroke="#FFE4E6" strokeWidth="1.6" strokeLinecap="round" fill="none" />}
  </svg>
);

/** Pluie de pièces + « +N Pièces KONAN » qui monte (récompense réclamée). */
export const CoinBurst: React.FC<{ amount: number; label?: string }> = ({ amount, label }) => {
  const coins = useMemo(() => Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2;
    const dist = 60 + (i % 3) * 22;
    return { id: i, cx: `${Math.cos(a) * dist}px`, cy: `${Math.sin(a) * dist - 40}px`, delay: `${(i % 4) * 0.04}s` };
  }), []);
  const coinsMode = amount > 0;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
      {coins.map((c) => (
        <span
          key={c.id}
          className="khe-coin-fx absolute"
          style={{ animation: `khe-coin .9s cubic-bezier(.2,.8,.3,1) ${c.delay} both`, ['--cx' as string]: c.cx, ['--cy' as string]: c.cy }}
        >
          {coinsMode ? <CoinIcon size={18} /> : <span className="block text-lg leading-none text-amber-400">✦</span>}
        </span>
      ))}
      <span className="absolute whitespace-nowrap rounded-full bg-amber-400 px-3 py-1 text-sm font-black text-slate-950 shadow-lg" style={{ animation: 'khe-rise 1.4s ease-out both' }}>
        {coinsMode ? `+${amount} ${amount > 1 ? 'Pièces KONAN' : 'Pièce KONAN'}` : label}
      </span>
    </div>
  );
};
