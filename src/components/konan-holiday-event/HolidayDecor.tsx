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
@keyframes khe-shake-x { 0%,100% { transform: translateX(0); } 15% { transform: translateX(-9px); } 30% { transform: translateX(8px); } 45% { transform: translateX(-6px); } 60% { transform: translateX(5px); } 75% { transform: translateX(-3px); } 90% { transform: translateX(2px); } }
@keyframes khe-heart-lose { 0% { transform: scale(1) rotate(0); opacity: 1; } 25% { transform: scale(1.35) rotate(-8deg); opacity: 1; } 100% { transform: translateY(26px) scale(.4) rotate(24deg); opacity: 0; } }
@keyframes khe-heart-beat { 0%,100% { transform: scale(1); } 12% { transform: scale(1.14); } 24% { transform: scale(.97); } 36% { transform: scale(1.08); } 50% { transform: scale(1); } }
@keyframes khe-star-hop { 0% { transform: translateY(0) rotate(0) scale(1); } 35% { transform: translateY(-9px) rotate(-30deg) scale(1.25); } 70% { transform: translateY(1px) rotate(8deg) scale(.95); } 100% { transform: translateY(0) rotate(0) scale(1); } }
@keyframes khe-star-idle { 0%,100% { transform: rotate(-6deg) scale(1); } 50% { transform: rotate(6deg) scale(1.06); } }
@keyframes khe-spark { 0% { transform: translate(0,0) scale(1); opacity: 1; } 100% { transform: translate(var(--sx),var(--sy)) scale(.2); opacity: 0; } }
@keyframes khe-bar-shine { 0% { transform: translateX(-120%); } 60%,100% { transform: translateX(420%); } }
@keyframes khe-bulb { 0%,100% { opacity: .35; filter: brightness(.7); } 50% { opacity: 1; filter: brightness(1.25); } }
@keyframes khe-flame { 0% { transform: translateY(0) scale(1, 1); opacity: 0; } 15% { opacity: .95; } 60% { opacity: .8; } 100% { transform: translateY(-46%) scale(.35, .7); opacity: 0; } }
@keyframes khe-flame-sway { 0%,100% { transform: skewX(-4deg) scaleY(1); } 50% { transform: skewX(5deg) scaleY(1.08); } }
@keyframes khe-ember { 0% { transform: translate(0,0) scale(1); opacity: 0; } 15% { opacity: 1; } 100% { transform: translate(var(--ex), -64px) scale(.3); opacity: 0; } }
.khe-pop { animation: khe-pop .45s cubic-bezier(.2,.9,.3,1.3) both; }
.khe-shake { animation: khe-shake .6s ease-in-out both; }
.khe-shake-x { animation: khe-shake-x .5s cubic-bezier(.36,.07,.19,.97) both; }
.khe-glow { animation: khe-glow 2.4s ease-in-out infinite; }
.khe-flicker { transform-origin: 50% 100%; animation: khe-flicker 1.6s ease-in-out infinite; }
.khe-slide-up { animation: khe-slide-up .28s cubic-bezier(.2,.9,.3,1) both; }
.khe-heart-beat { animation: khe-heart-beat 1.6s ease-in-out both; }
.khe-star-hop { animation: khe-star-hop .7s cubic-bezier(.3,1.4,.5,1) both; }
.khe-star-idle { animation: khe-star-idle 2.6s ease-in-out infinite; }
.khe-bar-shine { animation: khe-bar-shine 2.8s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) {
  .khe-anim, .khe-glow, .khe-flicker, .khe-shake, .khe-shake-x, .khe-pop, .khe-slide-up, .khe-heart-beat, .khe-star-hop, .khe-star-idle, .khe-bar-shine { animation: none !important; }
  .khe-particle, .khe-coin-fx, .khe-motion-only { display: none !important; }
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

const HEART_PATH = 'M16 28.6C16 28.6 2.4 20.4 2.4 10.7 2.4 5.9 5.9 2.4 10.3 2.4c2.6 0 4.5 1.3 5.7 3.4 1.2-2.1 3.1-3.4 5.7-3.4 4.4 0 7.9 3.5 7.9 8.3C29.6 20.4 16 28.6 16 28.6z';

/** Grand cœur de vie bien dessiné (dégradé, reflet, contour) ; vide = cœur gris en creux. */
export const BigHeart: React.FC<{ full: boolean; size?: number; className?: string; style?: React.CSSProperties }> = ({ full, size = 30, className = '', style }) => {
  const id = React.useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 32 31" width={size} height={size * 0.97} aria-hidden="true" className={`shrink-0 overflow-visible ${className}`} style={style}>
      <defs>
        <linearGradient id={`h${id}`} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#FF8BA0" />
          <stop offset="0.45" stopColor="#F43F5E" />
          <stop offset="1" stopColor="#BE123C" />
        </linearGradient>
      </defs>
      {full ? (
        <>
          <path d={HEART_PATH} fill={`url(#h${id})`} stroke="#9F1239" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M6.2 12.6c.1-3.3 2-5.6 4.7-5.9" stroke="#FFE4E6" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity=".9" />
          <circle cx="7" cy="16" r="1.2" fill="#FFE4E6" opacity=".75" />
          <path d="M9 24.2c2.6 2 5.3 3.4 7 4.4 1.7-1 4.4-2.4 7-4.4" stroke="#881337" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity=".35" />
        </>
      ) : (
        <path d={HEART_PATH} className="fill-slate-200 stroke-slate-400 dark:fill-slate-700/70 dark:stroke-slate-500" strokeWidth="1.8" strokeLinejoin="round" strokeDasharray="0" />
      )}
    </svg>
  );
};

/**
 * Rangée des 5 vies. Quand une vie est perdue, son cœur grossit, se détache et tombe (puis il reste en creux),
 * et toute la rangée tremble.
 */
export const HeartsRow: React.FC<{ hearts: number; max: number; size?: number }> = ({ hearts, max, size = 30 }) => {
  const prev = React.useRef(hearts);
  const [lost, setLost] = React.useState<{ index: number; key: number } | null>(null);
  const rowRef = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if (hearts < prev.current) {
      setLost({ index: hearts, key: Date.now() });
      const el = rowRef.current;
      if (el) { el.classList.remove('khe-shake-x'); void el.offsetWidth; el.classList.add('khe-shake-x'); }
    }
    prev.current = hearts;
  }, [hearts]);
  return (
    <div ref={rowRef} className="flex items-center gap-1" role="img" aria-label={`${hearts} vie${hearts > 1 ? 's' : ''} sur ${max}`}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className="relative inline-flex" style={{ width: size, height: size }}>
          <BigHeart full={i < hearts} size={size} className={i === hearts - 1 && hearts <= 2 ? 'khe-heart-beat' : ''} />
          {lost && lost.index === i && (
            <BigHeart key={lost.key} full size={size} className="absolute inset-0" style={{ animation: 'khe-heart-lose .75s cubic-bezier(.3,.7,.4,1) both' }} />
          )}
        </span>
      ))}
    </div>
  );
};

/** Étoile jaune (dégradé or, reflet). */
export const GoldStar: React.FC<{ size?: number; className?: string }> = ({ size = 30, className = '' }) => {
  const id = React.useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true" className={`overflow-visible ${className}`}>
      <defs>
        <linearGradient id={`s${id}`} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#FEF08A" />
          <stop offset="0.5" stopColor="#FACC15" />
          <stop offset="1" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      <path d="M20 2.8l5.1 10.6 11.6 1.6-8.4 8.1 2 11.5L20 29.1 9.7 34.6l2-11.5-8.4-8.1 11.6-1.6z" fill={`url(#s${id})`} stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
      <path d="M14.2 15.6l3.6-.5 1.6-3.4" stroke="#FFFBEB" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity=".9" />
    </svg>
  );
};

/**
 * Barre de progression jaune : une étoile parcourt le trajet jusqu'à la 10e question.
 * À chaque réponse elle bondit en tournant et laisse une traînée d'étincelles ; la barre brille.
 */
export const StarProgress: React.FC<{ value: number; total: number }> = ({ value, total }) => {
  const pct = total > 0 ? Math.max(0, Math.min(1, value / total)) : 0;
  const sparks = useMemo(() => Array.from({ length: 7 }, (_, i) => {
    const a = Math.PI * (0.55 + (i / 6) * 0.9); // vers l'arrière (gauche), en éventail
    const d = 16 + (i % 3) * 7;
    return { id: i, sx: `${Math.cos(a) * d}px`, sy: `${Math.sin(a) * d * (i % 2 ? 1 : -1)}px`, s: 3 + (i % 3) };
  }), []);
  const move = 'left .75s cubic-bezier(.34,1.3,.5,1), width .75s cubic-bezier(.34,1.3,.5,1)';
  return (
    <div className="relative mx-3 h-5 flex-1" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={value} aria-label={`Question ${Math.min(total, value + 1)} sur ${total}`}>
      <div className="absolute inset-x-0 top-1/2 h-3.5 -translate-y-1/2 overflow-hidden rounded-full bg-amber-100 shadow-[inset_0_2px_3px_rgba(146,64,14,0.15)] dark:bg-white/10">
        <div className="relative h-full overflow-hidden rounded-full" style={{ width: `${pct * 100}%`, transition: move, background: 'linear-gradient(90deg,#FDE68A,#FACC15 50%,#F59E0B)' }}>
          <span className="absolute inset-x-1.5 top-[3px] h-[3px] rounded-full bg-white/60" />
          {pct > 0 && <span className="khe-bar-shine absolute inset-y-0 left-0 w-8" style={{ background: 'linear-gradient(90deg,transparent,rgba(255,255,255,.85),transparent)' }} />}
        </div>
      </div>
      {/* Arrivée : petit drapeau d'or au bout du trajet */}
      <span className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 h-3 w-3 rounded-full border-2 ${pct >= 1 ? 'border-amber-500 bg-amber-300' : 'border-amber-300 bg-white dark:border-amber-400/40 dark:bg-slate-800'}`} />
      <span className="absolute top-1/2" style={{ left: `${pct * 100}%`, transition: move, transform: 'translate(-50%,-50%)' }}>
        <span className="absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: 'radial-gradient(circle, rgba(250,204,21,.55) 0%, transparent 70%)' }} />
        <span key={value} className={`relative block ${value > 0 ? 'khe-star-hop' : 'khe-star-idle'}`} style={{ filter: 'drop-shadow(0 2px 3px rgba(180,83,9,.45))' }}>
          <GoldStar size={30} />
        </span>
        {value > 0 && sparks.map((s) => (
          <span
            key={`${value}-${s.id}`}
            className="khe-motion-only absolute left-1/2 top-1/2 rounded-full bg-amber-300"
            style={{ width: s.s, height: s.s, marginLeft: -s.s / 2, marginTop: -s.s / 2, boxShadow: '0 0 6px #FACC15', animation: `khe-spark .7s ease-out ${s.id * 0.03}s both`, ['--sx' as string]: s.sx, ['--sy' as string]: s.sy }}
          />
        ))}
      </span>
    </div>
  );
};

/**
 * Guirlande lumineuse accrochée en haut de l'écran : un fil qui pend en festons et des ampoules
 * rouge / or / vert / bleu qui scintillent à tour de rôle.
 */
export const Garland: React.FC<{ className?: string }> = ({ className = '' }) => {
  const W = 360;
  const swags = 4;
  const sw = W / swags;
  const colors = ['#EF4444', '#FACC15', '#22C55E', '#3B82F6'];
  const bulbs: { x: number; y: number; c: string; d: number }[] = [];
  let path = 'M0 4';
  for (let k = 0; k < swags; k++) {
    const x0 = k * sw;
    path += ` Q ${x0 + sw / 2} 30 ${x0 + sw} 4`;
    for (let j = 1; j <= 4; j++) {
      const t = j / 5;
      const x = x0 + sw * t;
      const y = (1 - t) * (1 - t) * 4 + 2 * (1 - t) * t * 30 + t * t * 4;
      bulbs.push({ x, y, c: colors[(k * 4 + j) % 4], d: ((k * 4 + j) % 5) * 0.35 });
    }
  }
  return (
    <svg viewBox={`0 0 ${W} 44`} preserveAspectRatio="none" aria-hidden="true" className={`pointer-events-none h-11 w-full ${className}`}>
      <path d={path} fill="none" stroke="#166534" strokeWidth="2.2" strokeLinecap="round" opacity=".85" />
      {bulbs.map((b, i) => (
        <g key={i} transform={`translate(${b.x} ${b.y})`}>
          <rect x="-1.6" y="-1" width="3.2" height="3.4" rx="1" fill="#14532D" />
          <ellipse cx="0" cy="6.4" rx="3.4" ry="4.6" fill={b.c} style={{ animation: `khe-bulb 1.75s ease-in-out ${b.d}s infinite` }} className="khe-anim" />
          <ellipse cx="0" cy="6.4" rx="7" ry="8" fill={b.c} opacity=".22" style={{ animation: `khe-bulb 1.75s ease-in-out ${b.d}s infinite` }} className="khe-anim" />
          <ellipse cx="-1.1" cy="4.8" rx="1" ry="1.5" fill="#FFFFFF" opacity=".7" />
        </g>
      ))}
    </svg>
  );
};

/** Guirlande verticale le long d'un bord de l'écran (fil qui ondule + ampoules qui scintillent). */
export const GarlandSide: React.FC<{ side: 'left' | 'right' }> = ({ side }) => {
  const colors = ['#FACC15', '#EF4444', '#3B82F6', '#22C55E'];
  const bulbs = Array.from({ length: 14 }, (_, i) => ({ top: 7 + i * 6.6, x: i % 2 ? 7 : 3, c: colors[i % 4], d: (i % 5) * 0.33 }));
  return (
    <div aria-hidden="true" className={`pointer-events-none fixed bottom-0 top-8 w-3 ${side === 'left' ? 'left-0' : 'right-0 -scale-x-100'}`}>
      <svg viewBox="0 0 12 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path d="M3 0 Q 9 3.3 3 6.6 T 3 13.2 T 3 19.8 T 3 26.4 T 3 33 T 3 39.6 T 3 46.2 T 3 52.8 T 3 59.4 T 3 66 T 3 72.6 T 3 79.2 T 3 85.8 T 3 92.4 T 3 99" fill="none" stroke="#166534" strokeWidth="1.4" vectorEffect="non-scaling-stroke" opacity=".7" />
      </svg>
      {bulbs.map((b, i) => (
        <span key={i} className="absolute" style={{ top: `${b.top}%`, left: b.x - 3 }}>
          <span className="khe-anim block h-[9px] w-[6px] rounded-full" style={{ background: b.c, boxShadow: `0 0 8px 2px ${b.c}88`, animation: `khe-bulb 1.75s ease-in-out ${b.d}s infinite` }} />
        </span>
      ))}
    </div>
  );
};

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
