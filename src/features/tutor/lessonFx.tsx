/**
 * Animations de la mini-leçon (fondateur, 2026-12-25 : « comme Duolingo » ; 2026-12-26 : « les éclairs, c'est un
 * peu abusé » → badges COMBO) :
 * - chaque bonne réponse : étincelles autour de la coche, petit son qui monte avec la série, petite vibration ;
 * - 3 bonnes réponses d'affilée : badge « COMBO ×3 » posé au bout de la barre (puis ×4, ×5…, il rebondit à
 *   chaque nouvelle réponse juste) et la barre passe au doré lumineux ; une erreur remet la série à 0 ;
 * - 5, 10, 15 d'affilée : KONAN fait la fête, carillon et vibration plus forte ;
 * - une erreur : correction orange et vibration (plus de badge « −1 XP » depuis le 2026-12-26) ;
 * - à la fin : 3 cartes XP / Précision / Vitesse dont les chiffres montent, le téléphone vibre pendant le comptage.
 * Seulement transform et opacity (fluide sur les petits téléphones) ; si le téléphone demande moins
 * d'animations, rien ne bouge (les vibrations restent).
 */
import React, { useEffect, useRef, useState } from 'react';
import { buzz, reducedMotion } from './lessonFxHooks';

/** Série à partir de laquelle le badge « COMBO ×N » apparaît et la barre devient dorée (fondateur 2026-12-26). */
export const COMBO_MIN = 3;
/** Paliers de fête (5, 10, 15… d'affilée) : KONAN saute avec des étincelles, carillon, vibration forte. */
export const COMBO_CHEER = 5;
/** Un palier de fête vient d'être atteint. */
export const isComboCheer = (streak: number) => streak >= COMBO_CHEER && streak % COMBO_CHEER === 0;

const FX_CSS = `
@keyframes kfx-flow { from { background-position: 0% 50%; } to { background-position: 200% 50%; } }
.kfx-gold { background: linear-gradient(90deg, #FF9600, #FFB800, #FFD84D, #FFF1A8, #FFD84D, #FFB800, #FF9600); background-size: 200% 100%; animation: kfx-flow 1.6s linear infinite; }
@keyframes kfx-sweep { from { transform: translateX(-100%); } to { transform: translateX(100%); } }
.kfx-sweep { animation: kfx-sweep 1.4s linear infinite; }
@keyframes kfx-glow { 0%, 100% { opacity: .45; } 50% { opacity: .9; } }
.kfx-glow { animation: kfx-glow 1.2s ease-in-out infinite; }
@keyframes kfx-combo-pop { 0% { transform: translate(-50%, -50%) scale(.3); opacity: 0; } 45% { transform: translate(-50%, -50%) scale(1.28); opacity: 1; } 70% { transform: translate(-50%, -50%) scale(.9); } 100% { transform: translate(-50%, -50%) scale(1); opacity: 1; } }
.kfx-combo { transform: translate(-50%, -50%); animation: kfx-combo-pop .5s cubic-bezier(.3, .7, .4, 1) both; }
@keyframes kfx-ray { 0% { opacity: 0; transform: rotate(var(--r)) translateY(0) scaleY(.3); } 25% { opacity: 1; } 100% { opacity: 0; transform: rotate(var(--r)) translateY(var(--d, -46px)) scaleY(1); } }
.kfx-ray { animation: kfx-ray .8s ease-out both; }
@keyframes kfx-float { 0% { opacity: 0; transform: translate3d(-50%, 4px, 0) scale(.7); } 15% { opacity: 1; transform: translate3d(-50%, 0, 0) scale(1.15); } 100% { opacity: 0; transform: translate3d(-50%, -30px, 0) scale(1); } }
.kfx-float { animation: kfx-float 1.1s ease-out both; }
@keyframes kfx-shake { 0%, 100% { transform: translateX(0); } 20% { transform: translateX(-4px); } 40% { transform: translateX(4px); } 60% { transform: translateX(-3px); } 80% { transform: translateX(2px); } }
.kfx-shake { animation: kfx-shake .45s ease-in-out; }
@keyframes kfx-spark { 0% { opacity: 1; transform: rotate(var(--r)) translateY(0) scale(1); } 100% { opacity: 0; transform: rotate(var(--r)) translateY(-26px) scale(.4); } }
.kfx-spark { animation: kfx-spark .6s ease-out both; }
@keyframes kfx-rumble { 0%, 100% { transform: translate(0, 0) rotate(0); } 25% { transform: translate(-2px, 1px) rotate(-1.2deg); } 50% { transform: translate(2px, -1px) rotate(1.2deg); } 75% { transform: translate(-1px, -1px) rotate(-.6deg); } }
@keyframes kfx-land { 0% { transform: scale(1); } 40% { transform: scale(1.16); } 100% { transform: scale(1); } }
.kfx-rumble { animation: kfx-rumble .09s linear .3s 13, kfx-land .4s ease-out 1.5s both; }
@keyframes kfx-ignite { 0% { opacity: 0; transform: scale(.3); } 25% { opacity: 1; } 100% { opacity: 0; transform: scale(1.7); } }
.kfx-ignite { background: radial-gradient(circle, rgba(255,255,255,.95) 0%, rgba(125,211,252,.65) 38%, rgba(56,189,248,0) 70%); animation: kfx-ignite .7s ease-out both; }
@media (prefers-reduced-motion: reduce) {
  .kfx-gold, .kfx-sweep, .kfx-glow, .kfx-combo, .kfx-ray, .kfx-float, .kfx-shake, .kfx-spark, .kfx-rumble, .kfx-ignite { animation: none; }
  .kfx-sweep, .kfx-ray, .kfx-spark, .kfx-ignite { display: none; }
}
`;

/** Les styles des animations, une seule fois dans la page de la leçon. */
export const LessonFxStyles: React.FC = () => <style>{FX_CSS}</style>;

/**
 * Barre d'avancement de la leçon : épaisse, arrondie, reflet clair, avance en douceur.
 * `combo` ≥ 3 (fondateur 2026-12-26) : la barre devient dorée et lumineuse, et un badge « COMBO ×N » est posé
 * au bout de la partie remplie ; il rebondit à chaque nouvelle bonne réponse de la série.
 */
export const LessonProgressBar: React.FC<{ done: number; total: number; tone?: 'blue' | 'orange'; combo?: number; onDark?: boolean }> = ({ done, total, tone = 'blue', combo = 0, onDark = false }) => {
  const pct = Math.min(100, Math.max(0, (done / Math.max(1, total)) * 100));
  const shown = Math.max(pct, pct > 0 ? 6 : 0);
  const gold = combo >= COMBO_MIN;
  const fill = tone === 'orange' ? '#F97316' : '#2563EB';
  // La barre se gonfle un peu à chaque nouveau palier de série
  const wrapRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (combo < COMBO_MIN || reducedMotion()) return;
    wrapRef.current?.animate?.(
      [{ transform: 'scale(1, 1)' }, { transform: 'scale(1.015, 1.35)' }, { transform: 'scale(1, 1)' }],
      { duration: 360, easing: 'ease-out' },
    );
  }, [combo]);
  return (
    <div ref={wrapRef} className="relative flex-1">
      {gold && (
        <span aria-hidden="true" className="pointer-events-none absolute -inset-1.5">
          <span className="kfx-glow absolute inset-0 rounded-full bg-amber-300/55 blur-[7px] dark:bg-amber-400/35" />
        </span>
      )}
      <div
        className={`relative h-3.5 overflow-hidden rounded-full ${onDark ? 'bg-white/15' : 'bg-slate-200 dark:bg-white/10'}`}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={done}
        aria-label={gold ? `Avancement de la leçon, combo de ${combo} bonnes réponses` : 'Avancement de la leçon'}
      >
        <div
          className="absolute inset-y-0 left-0 overflow-hidden rounded-full transition-[width] duration-500 ease-out"
          style={{ width: `${shown}%`, background: fill }}
        >
          {/* Doré lumineux pendant la série */}
          {gold && (
            <span aria-hidden="true" className="absolute inset-0">
              <span className="kfx-gold absolute inset-0" />
              <span className="kfx-sweep absolute inset-0" style={{ background: 'linear-gradient(90deg, transparent 35%, rgba(255,255,255,0.85) 50%, transparent 65%)' }} />
            </span>
          )}
          <span className="absolute left-2 right-2 top-[3px] h-[4px] rounded-full bg-white/35" />
        </div>
      </div>
      {/* Badge « COMBO ×N » au bout de la partie remplie (jamais coupé par les bords) */}
      {gold && (
        <span
          key={combo}
          aria-hidden="true"
          className="kfx-combo pointer-events-none absolute top-1/2 z-[2] whitespace-nowrap rounded-full border-2 border-white bg-[#FF9600] px-2 py-[1px] font-display text-[11px] font-black leading-[16px] tracking-wide text-white shadow-[0_2px_0_#C2570C] dark:border-[#0A0F1C]"
          style={{ left: `clamp(36px, ${shown}%, calc(100% - 36px))` }}
        >
          COMBO ×{combo}
        </span>
      )}
    </div>
  );
};

/**
 * Nombre qui monte de 0 à `value` (fin de la mini-leçon : XP, précision, vitesse). `format` l'écrit autrement
 * (« 1:35 » pour un temps). Avec `vibrate`, le téléphone vibre par coups pendant que le nombre monte, puis un coup plus long à l'arrivée (fondateur
 * 2026-12-25 : « pendant le comptage, ça doit vibrer »). La case qui l'entoure tremble en même temps :
 * classe `kfx-rumble` (mêmes délai et durée).
 */
export const CountUp: React.FC<{ value: number; delayMs?: number; durationMs?: number; vibrate?: boolean; format?: (n: number) => string }> = ({ value, delayMs = 300, durationMs = 1200, vibrate = false, format }) => {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!vibrate || value <= 0) return;
    // Coups de 45 ms (assez longs pour les petits moteurs de vibration), un toutes les 100 ms
    const pulses = Math.max(4, Math.round(durationMs / 100));
    const pattern: number[] = [];
    for (let i = 0; i < pulses; i++) pattern.push(45, 55);
    pattern.push(260);
    const t = window.setTimeout(() => buzz(pattern), delayMs);
    return () => window.clearTimeout(t);
  }, [value, delayMs, durationMs, vibrate]);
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
  const n = reducedMotion() ? value : shown;
  return <>{format ? format(n) : n}</>;
};

/**
 * Fin de la mini-leçon en deux temps (fondateur 2026-12-25) : d'abord la bougie s'allume, ENSUITE le bilan.
 * `Reveal` montre son contenu après `afterMs` (tout de suite si le téléphone demande moins d'animations).
 */
export const Reveal: React.FC<{ afterMs: number; className?: string; children: React.ReactNode }> = ({ afterMs, className, children }) => {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setShown(true), reducedMotion() ? 0 : afterMs);
    return () => window.clearTimeout(t);
  }, [afterMs]);
  return shown ? <div className={className}>{children}</div> : null;
};

/** Rayons qui partent de la bougie quand elle s'allume (`delayMs` : moment où elle s'allume). */
export const CelebrationBurst: React.FC<{ delayMs?: number }> = ({ delayMs = 350 }) => (
  <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[75px] z-0">
    {Array.from({ length: 14 }, (_, i) => (
      <span
        key={i}
        className={`kfx-ray absolute -ml-[2px] -mt-4 h-8 w-[5px] rounded-full ${i % 3 === 0 ? 'bg-cyan-400' : i % 3 === 1 ? 'bg-blue-500' : 'bg-sky-300'}`}
        style={{ ['--r' as string]: `${i * (360 / 14)}deg`, ['--d' as string]: '-104px', animationDelay: `${delayMs / 1000 + (i % 4) * 0.07}s`, animationDuration: '1.1s' }}
      />
    ))}
  </span>
);

/** Étincelles autour de la coche d'une bonne réponse (dorées pendant un combo). */
export const CorrectSparks: React.FC<{ combo?: boolean }> = ({ combo = false }) => (
  <span aria-hidden="true" className="pointer-events-none absolute inset-0">
    {Array.from({ length: 8 }, (_, i) => (
      <span
        key={i}
        className={`kfx-spark absolute left-1/2 top-1/2 -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full ${combo ? (i % 2 ? 'bg-amber-300' : 'bg-orange-500') : i % 2 ? 'bg-emerald-400' : 'bg-sky-400'}`}
        style={{ ['--r' as string]: `${i * 45}deg`, animationDelay: '0.15s' }}
      />
    ))}
  </span>
);
