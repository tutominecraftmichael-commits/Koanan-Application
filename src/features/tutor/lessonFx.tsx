/**
 * Animations de la mini-leçon (fondateur, 2026-12-25 : « comme Duolingo ») :
 * - chaque bonne réponse : petites étincelles autour de la coche (une animation, pas une récompense) ;
 * - la série de bonnes réponses d'affilée (« combo ») : ×2, ×3… ; à partir de 5, la barre passe en or,
 *   des éclairs l'entourent et « COMBO ×5 » éclate à l'écran (puis à 10, 15…) ;
 * - chaque erreur se voit : le compteur d'XP tremble en rouge et « −1 XP » s'envole.
 * Seulement transform et opacity (fluide sur les petits téléphones) ; rien ne bouge si le téléphone
 * demande moins d'animations.
 */
import React, { useEffect, useRef, useState } from 'react';
import { Zap } from 'lucide-react';

/** Série à partir de laquelle la barre « prend feu ». */
export const COMBO_FIRE = 5;

const FX_CSS = `
@keyframes kfx-bolt { 0%, 100% { opacity: 0; transform: scale(.6) rotate(var(--r, 0deg)); } 12%, 30% { opacity: 1; transform: scale(1.05) rotate(var(--r, 0deg)); } 20% { opacity: .35; } 45% { opacity: 0; } }
.kfx-bolt { animation: kfx-bolt 1.6s ease-in-out infinite; }
@keyframes kfx-flow { from { background-position: 0% 50%; } to { background-position: 200% 50%; } }
.kfx-fire { background: linear-gradient(90deg, #F59E0B, #FACC15, #FB923C, #F59E0B); background-size: 200% 100%; animation: kfx-flow 1.4s linear infinite; }
@keyframes kfx-glow { 0%, 100% { opacity: .55; } 50% { opacity: 1; } }
.kfx-glow { animation: kfx-glow 1.1s ease-in-out infinite; }
@keyframes kfx-flash { 0% { opacity: .95; } 100% { opacity: 0; } }
.kfx-flash { animation: kfx-flash .55s ease-out both; }
@keyframes kfx-pill { 0% { transform: scale(.4); opacity: 0; } 60% { transform: scale(1.18); opacity: 1; } 100% { transform: scale(1); } }
.kfx-pill { animation: kfx-pill .38s cubic-bezier(.34,1.56,.64,1) both; }
@keyframes kfx-burst { 0% { opacity: 0; transform: translate3d(-50%, 10px, 0) scale(.5); } 18% { opacity: 1; transform: translate3d(-50%, 0, 0) scale(1.12); } 30% { transform: translate3d(-50%, 0, 0) scale(1); } 78% { opacity: 1; } 100% { opacity: 0; transform: translate3d(-50%, -14px, 0) scale(.96); } }
.kfx-burst { animation: kfx-burst 1.5s ease-out both; }
@keyframes kfx-ray { 0% { opacity: 0; transform: rotate(var(--r)) translateY(0) scaleY(.3); } 25% { opacity: 1; } 100% { opacity: 0; transform: rotate(var(--r)) translateY(var(--d, -46px)) scaleY(1); } }
.kfx-ray { animation: kfx-ray .8s ease-out both; }
@keyframes kfx-float { 0% { opacity: 0; transform: translate3d(-50%, 4px, 0) scale(.7); } 15% { opacity: 1; transform: translate3d(-50%, 0, 0) scale(1.15); } 100% { opacity: 0; transform: translate3d(-50%, -30px, 0) scale(1); } }
.kfx-float { animation: kfx-float 1.1s ease-out both; }
@keyframes kfx-shake { 0%, 100% { transform: translateX(0); } 20% { transform: translateX(-4px); } 40% { transform: translateX(4px); } 60% { transform: translateX(-3px); } 80% { transform: translateX(2px); } }
.kfx-shake { animation: kfx-shake .45s ease-in-out; }
@keyframes kfx-spark { 0% { opacity: 1; transform: rotate(var(--r)) translateY(0) scale(1); } 100% { opacity: 0; transform: rotate(var(--r)) translateY(-26px) scale(.4); } }
.kfx-spark { animation: kfx-spark .6s ease-out both; }
@media (prefers-reduced-motion: reduce) {
  .kfx-bolt, .kfx-fire, .kfx-glow, .kfx-flash, .kfx-pill, .kfx-burst, .kfx-ray, .kfx-float, .kfx-shake, .kfx-spark { animation: none; }
  .kfx-bolt, .kfx-ray, .kfx-spark, .kfx-flash, .kfx-burst { display: none; }
}
`;

/** Les styles des animations, une seule fois dans la page de la leçon. */
export const LessonFxStyles: React.FC = () => <style>{FX_CSS}</style>;

const Bolt: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className = '', style }) => (
  <svg viewBox="0 0 12 20" width="11" height="18" aria-hidden="true" className={`kfx-bolt pointer-events-none absolute ${className}`} style={style}>
    <path d="M7.5 0 0 11.5h4.6L3.4 20 12 7.6H7.2L7.5 0Z" fill="#FACC15" stroke="#B45309" strokeWidth="1" strokeLinejoin="round" />
  </svg>
);

// Éclairs autour de la barre : position (en %), dessus ou dessous, inclinaison, décalage
const BOLTS: { left: number; top: boolean; r: number; delay: number }[] = [
  { left: 8, top: true, r: -18, delay: 0 },
  { left: 30, top: false, r: 14, delay: 0.45 },
  { left: 52, top: true, r: 10, delay: 0.9 },
  { left: 74, top: false, r: -12, delay: 0.25 },
  { left: 93, top: true, r: 20, delay: 0.7 },
];

/**
 * Barre d'avancement de la leçon : épaisse, arrondie, reflet clair, avance en douceur.
 * `combo` ≥ 5 : barre en or qui « coule », lueur, éclairs autour, éclair blanc au moment où elle s'allume.
 */
export const LessonProgressBar: React.FC<{ done: number; total: number; tone?: 'blue' | 'orange'; combo?: number }> = ({ done, total, tone = 'blue', combo = 0 }) => {
  const pct = Math.min(100, Math.max(0, (done / Math.max(1, total)) * 100));
  const fire = combo >= COMBO_FIRE;
  const fill = tone === 'orange' ? '#F97316' : '#2563EB';
  // Éclair blanc à chaque palier (5, 10, 15…)
  const igniteKey = fire ? Math.floor(combo / COMBO_FIRE) : 0;
  return (
    <div className="relative flex-1">
      {fire && <span aria-hidden="true" className="kfx-glow pointer-events-none absolute -inset-1 rounded-full bg-amber-300/45 blur-[6px] dark:bg-amber-400/30" />}
      <div
        className={`relative h-3.5 overflow-hidden rounded-full ${fire ? 'bg-amber-100 ring-2 ring-amber-400 dark:bg-amber-400/15 dark:ring-amber-300/70' : 'bg-slate-200 dark:bg-white/10'}`}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={done}
        aria-label={fire ? `Avancement de la leçon, série de ${combo} bonnes réponses` : 'Avancement de la leçon'}
      >
        <div
          className={`absolute inset-y-0 left-0 rounded-full transition-[width] duration-500 ease-out ${fire ? 'kfx-fire' : ''}`}
          style={{ width: `${Math.max(pct, pct > 0 ? 6 : 0)}%`, ...(fire ? {} : { background: fill }) }}
        >
          <span className="absolute left-2 right-2 top-[3px] h-[4px] rounded-full bg-white/35" />
        </div>
        {fire && <span key={igniteKey} aria-hidden="true" className="kfx-flash absolute inset-0 rounded-full bg-white" />}
      </div>
      {fire && BOLTS.map((b, i) => (
        <Bolt
          key={i}
          className={b.top ? '-top-[19px]' : '-bottom-[19px]'}
          style={{ left: `calc(${b.left}% - 5px)`, animationDelay: `${b.delay}s`, ['--r' as string]: `${b.r}deg` }}
        />
      ))}
    </div>
  );
};

/** « ×3 » à côté de la leçon dès 2 bonnes réponses d'affilée ; en or avec éclair à partir de 5. */
export const ComboPill: React.FC<{ combo: number }> = ({ combo }) => {
  if (combo < 2) return null;
  const fire = combo >= COMBO_FIRE;
  return (
    <span
      key={combo}
      className={`kfx-pill inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 font-display text-[13px] font-black tabular-nums ${
        fire
          ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-[0_2px_0_#B45309]'
          : 'bg-blue-50 text-blue-700 ring-1 ring-blue-200 dark:bg-blue-400/15 dark:text-blue-200 dark:ring-blue-400/30'
      }`}
      aria-label={`${combo} bonnes réponses d'affilée`}
    >
      <Zap className={`h-3.5 w-3.5 ${fire ? 'fill-white' : 'fill-blue-500 text-blue-500 dark:fill-blue-300 dark:text-blue-300'}`} aria-hidden="true" />
      ×{combo}
    </span>
  );
};

/** « COMBO ×5 » qui éclate sous l'en-tête, avec des rayons et des éclairs (à 5, 10, 15…). */
export const ComboBurst: React.FC<{ combo: number }> = ({ combo }) => {
  // L'animation finit invisible (opacité 0) : rien à retirer, elle repart au palier suivant
  if (combo < COMBO_FIRE || combo % COMBO_FIRE !== 0) return null;
  const shown = combo;
  return (
    <div key={shown} aria-live="polite" className="kfx-burst pointer-events-none fixed left-1/2 top-[max(5.5rem,calc(env(safe-area-inset-top)+4.5rem))] z-[70]">
      <div className="relative flex w-max items-center gap-2 whitespace-nowrap rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-300 to-orange-500 px-5 py-2.5 shadow-[0_6px_0_#B45309,0_14px_30px_rgba(245,158,11,0.45)]">
        {Array.from({ length: 10 }, (_, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="kfx-ray absolute left-1/2 top-1/2 h-4 w-[3px] -ml-[1.5px] -mt-2 rounded-full bg-amber-300"
            style={{ ['--r' as string]: `${i * 36}deg`, animationDelay: `${0.05 + (i % 3) * 0.06}s` }}
          />
        ))}
        <Zap className="relative h-6 w-6 fill-white text-white" aria-hidden="true" />
        <span className="relative font-display text-[22px] font-black tracking-wide text-white [text-shadow:0_2px_0_rgba(180,83,9,0.6)]">COMBO ×{shown}</span>
        <Zap className="relative h-6 w-6 fill-white text-white" aria-hidden="true" />
      </div>
    </div>
  );
};

/**
 * XP de la séance pendant la leçon : chaque erreur le fait trembler en rouge et fait s'envoler « −1 XP »
 * (fondateur : « on sent même pas qu'on a retranché »).
 */
export const XpCounter: React.FC<{ xp: number; mistakes: number }> = ({ xp, mistakes }) => {
  const prev = useRef(mistakes);
  const [floats, setFloats] = useState<{ id: number; n: number }[]>([]);
  const [hit, setHit] = useState(0);
  const timers = useRef<number[]>([]);
  useEffect(() => () => { timers.current.forEach((t) => window.clearTimeout(t)); }, []);
  useEffect(() => {
    const lost = mistakes - prev.current;
    prev.current = mistakes;
    if (lost <= 0) return;
    const id = Date.now() + Math.random();
    setFloats((f) => [...f, { id, n: lost }]);
    setHit((h) => h + 1);
    // Chaque « −1 XP » disparaît tout seul, même si une autre erreur arrive juste après
    timers.current.push(window.setTimeout(() => setFloats((f) => f.filter((x) => x.id !== id)), 1150));
  }, [mistakes]);
  const red = floats.length > 0;
  return (
    <span className="relative shrink-0">
      <span
        key={hit}
        className={`${hit ? 'kfx-shake' : ''} inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 font-display text-[13px] font-black tabular-nums transition-colors ${
          red
            ? 'bg-red-100 text-red-700 ring-1 ring-red-300 dark:bg-red-500/20 dark:text-red-200 dark:ring-red-400/40'
            : 'bg-amber-50 text-amber-700 ring-1 ring-amber-200 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-400/30'
        }`}
        title="XP de la séance : chaque erreur retire 1 XP"
      >
        {xp}<span className="text-[10.5px]"> XP</span>
      </span>
      {floats.map((f) => (
        <span key={f.id} aria-live="polite" className="kfx-float pointer-events-none absolute left-1/2 top-full z-[70] mt-0.5 whitespace-nowrap rounded-full bg-red-600 px-2 py-0.5 font-display text-[13px] font-black text-white shadow-[0_2px_0_#991B1B]">
          −{f.n} XP
        </span>
      ))}
    </span>
  );
};

/** Nombre qui monte de 0 à `value` (XP gagnés à la fin de la mini-leçon). */
const reducedMotion = () => typeof window === 'undefined' || Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

export const CountUp: React.FC<{ value: number; delayMs?: number; durationMs?: number }> = ({ value, delayMs = 450, durationMs = 900 }) => {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (reducedMotion()) return;
    let raf = 0;
    const start = performance.now() + delayMs;
    const step = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / durationMs));
      setShown(Math.round(value * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value, delayMs, durationMs]);
  return <>{reducedMotion() ? value : shown}</>;
};

/** Rayons et étincelles qui partent de la bougie quand la mini-leçon est validée. */
export const CelebrationBurst: React.FC = () => (
  <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[75px] z-0">
    {Array.from({ length: 14 }, (_, i) => (
      <span
        key={i}
        className={`kfx-ray absolute -ml-[2px] -mt-4 h-8 w-[5px] rounded-full ${i % 3 === 0 ? 'bg-amber-400' : i % 3 === 1 ? 'bg-sky-400' : 'bg-emerald-400'}`}
        style={{ ['--r' as string]: `${i * (360 / 14)}deg`, ['--d' as string]: '-104px', animationDelay: `${0.35 + (i % 4) * 0.07}s`, animationDuration: '1.1s' }}
      />
    ))}
  </span>
);

/** Étincelles autour de la coche d'une bonne réponse (or quand la série est en feu). */
export const CorrectSparks: React.FC<{ fire?: boolean }> = ({ fire = false }) => (
  <span aria-hidden="true" className="pointer-events-none absolute inset-0">
    {Array.from({ length: 8 }, (_, i) => (
      <span
        key={i}
        className={`kfx-spark absolute left-1/2 top-1/2 -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full ${fire ? 'bg-amber-400' : i % 2 ? 'bg-emerald-400' : 'bg-sky-400'}`}
        style={{ ['--r' as string]: `${i * 45}deg`, animationDelay: '0.15s' }}
      />
    ))}
  </span>
);
