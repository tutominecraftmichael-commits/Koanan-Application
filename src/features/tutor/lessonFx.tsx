/**
 * Animations de la mini-leçon (fondateur, 2026-12-25 : « comme Duolingo », puis « éclairs bleus, comme Super Saiyan ») :
 * - chaque bonne réponse : étincelles autour de la coche, petit son, petite vibration ;
 * - 5 bonnes réponses d'affilée (puis 10, 15…) : un éclair bleu part de la réponse et monte frapper la barre ;
 *   à l'impact, la barre devient bleu électrique, des éclairs crépitent tout autour d'elle, elle tremble et le
 *   téléphone vibre fort ; une erreur remet la série à 0 ;
 * - pas de badge « ×5 » ni de symbole d'éclair à côté : seulement la barre et les éclairs ;
 * - chaque erreur se voit : le compteur d'XP tremble en rouge et « −1 XP » s'envole ;
 * - à la fin : les XP montent de 0, la case tremble et le téléphone vibre pendant qu'ils montent.
 * Seulement transform et opacity (fluide sur les petits téléphones) ; si le téléphone demande moins
 * d'animations, rien ne bouge (les vibrations restent).
 */
import React, { useEffect, useRef, useState } from 'react';
import { buzz, reducedMotion } from './lessonFxHooks';

/**
 * Série à partir de laquelle la barre passe en bleu électrique. Fondateur 2026-12-25 (2e retour) : l'éclair ne
 * vient PAS à chaque bonne réponse, seulement à 5, 10, 15… d'affilée ; il frappe la barre, qui change de couleur.
 */
export const COMBO_FIRE = 5;

const FX_CSS = `
@keyframes kfx-flow { from { background-position: 0% 50%; } to { background-position: 200% 50%; } }
.kfx-volt { background: linear-gradient(90deg, #1D4ED8, #3B82F6, #22D3EE, #E0F2FE, #22D3EE, #3B82F6, #1D4ED8); background-size: 200% 100%; animation: kfx-flow 1s linear infinite; }
@keyframes kfx-sweep { from { transform: translateX(-100%); } to { transform: translateX(100%); } }
.kfx-sweep { animation: kfx-sweep 1.1s linear infinite; }
@keyframes kfx-glow { 0%, 100% { opacity: .5; } 50% { opacity: 1; } }
.kfx-glow { animation: kfx-glow .9s ease-in-out infinite; }
@keyframes kfx-arc { 0%, 100% { opacity: 0; } 6% { opacity: 1; } 12% { opacity: .2; } 18% { opacity: 1; } 30% { opacity: .6; } 38% { opacity: 0; } }
.kfx-arc { animation: kfx-arc .8s linear infinite; }
@keyframes kfx-flash { 0% { opacity: .95; } 100% { opacity: 0; } }
.kfx-flash { opacity: 0; animation: kfx-flash .55s ease-out .26s forwards; }
@keyframes kfx-appear { from { opacity: 0; } to { opacity: 1; } }
.kfx-after-hit { animation: kfx-appear .1s linear .26s both; }
@keyframes kfx-strike { 0% { stroke-dashoffset: 1; opacity: 1; } 32% { stroke-dashoffset: 0; opacity: 1; } 48% { opacity: .3; } 58% { opacity: 1; } 100% { stroke-dashoffset: 0; opacity: 0; } }
.kfx-strike { stroke-dasharray: 1; animation: kfx-strike .62s ease-out both; }
@keyframes kfx-impact { 0%, 28% { opacity: 0; transform: scale(.2); } 40% { opacity: 1; transform: scale(1); } 100% { opacity: 0; transform: scale(2.6); } }
.kfx-impact { transform-box: fill-box; transform-origin: center; animation: kfx-impact .65s ease-out both; }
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
  .kfx-after-hit, .kfx-volt, .kfx-sweep, .kfx-glow, .kfx-arc, .kfx-flash, .kfx-strike, .kfx-impact, .kfx-ray, .kfx-float, .kfx-shake, .kfx-spark, .kfx-rumble, .kfx-ignite { animation: none; }
  .kfx-sweep, .kfx-arc, .kfx-flash, .kfx-ray, .kfx-spark, .kfx-ignite { display: none; }
}
`;

/** Les styles des animations, une seule fois dans la page de la leçon. */
export const LessonFxStyles: React.FC = () => <style>{FX_CSS}</style>;

// ---------------------------------------------------------------------------
// Éclairs autour de la barre (dessinés une fois, au hasard mais toujours les mêmes)
// ---------------------------------------------------------------------------

const seeded = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const rand = seeded(20261225);
/** Ligne brisée horizontale (le long du bord de la barre). */
const jagH = (x0: number, x1: number, y: number, amp: number) => {
  const pts: string[] = [];
  for (let x = x0; x <= x1 + 0.01; x += 4.5) pts.push(`${x.toFixed(1)},${(y + (rand() - 0.5) * 2 * amp).toFixed(1)}`);
  return pts.join(' ');
};
/** Ligne brisée qui traverse la barre de haut en bas. */
const jagV = (x: number) => {
  const pts: string[] = [];
  for (let y = 1; y <= 33; y += 4) pts.push(`${(x + (rand() - 0.5) * 5).toFixed(1)},${y}`);
  return pts.join(' ');
};
// Repère : 100 de large, 34 de haut ; la barre occupe la bande 10 → 24
const ARCS: { pts: string; delay: number; dur: number }[] = [
  { pts: jagH(0, 36, 6, 3.5), delay: 0, dur: 0.8 },
  { pts: jagH(28, 68, 5, 4), delay: 0.27, dur: 0.9 },
  { pts: jagH(60, 100, 6.5, 3.5), delay: 0.55, dur: 0.75 },
  { pts: jagH(4, 44, 28, 3.5), delay: 0.4, dur: 0.85 },
  { pts: jagH(38, 80, 29, 4), delay: 0.1, dur: 0.8 },
  { pts: jagH(70, 100, 28, 3.5), delay: 0.65, dur: 0.9 },
  { pts: jagV(22), delay: 0.2, dur: 1.1 },
  { pts: jagV(58), delay: 0.75, dur: 1.2 },
  { pts: jagV(90), delay: 0.45, dur: 1 },
];

const ArcLayer: React.FC<{ width: number }> = ({ width }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 100 34"
    preserveAspectRatio="none"
    className="pointer-events-none absolute -left-[6px] -top-[10px] h-[34px] overflow-visible"
    style={{ width: `calc(${width}% + 12px)` }}
  >
    {ARCS.map((a, i) => (
      <g key={i} className="kfx-arc" style={{ animationDelay: `${a.delay}s`, animationDuration: `${a.dur}s` }}>
        <polyline points={a.pts} fill="none" stroke="#22D3EE" strokeOpacity=".6" strokeWidth="5.5" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        <polyline points={a.pts} fill="none" stroke="#2563EB" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        <polyline points={a.pts} fill="none" stroke="#F0F9FF" strokeWidth="1.1" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </g>
    ))}
  </svg>
);

/**
 * Barre d'avancement de la leçon : épaisse, arrondie, reflet clair, avance en douceur.
 * `combo` ≥ 5 : bleu électrique qui coule, lueur, éclairs qui crépitent autour, éclair blanc et secousse
 * au moment où l'éclair la frappe (0,26 s après la réponse ; puis à 10, 15…).
 */
export const LessonProgressBar: React.FC<{ done: number; total: number; tone?: 'blue' | 'orange'; combo?: number; onDark?: boolean }> = ({ done, total, tone = 'blue', combo = 0, onDark = false }) => {
  const pct = Math.min(100, Math.max(0, (done / Math.max(1, total)) * 100));
  const shown = Math.max(pct, pct > 0 ? 6 : 0);
  const fire = combo >= COMBO_FIRE;
  const fill = tone === 'orange' ? '#F97316' : '#2563EB';
  // Éclair blanc et secousse à chaque palier (5, 10, 15…), à l'arrivée de l'éclair
  const igniteKey = fire ? Math.floor(combo / COMBO_FIRE) : 0;
  const wrapRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!igniteKey || reducedMotion()) return;
    wrapRef.current?.animate?.(
      [
        { transform: 'translate(0, 0)' },
        { transform: 'translate(-4px, 1px)' },
        { transform: 'translate(4px, -1px)' },
        { transform: 'translate(-3px, 0)' },
        { transform: 'translate(2px, 1px)' },
        { transform: 'translate(0, 0)' },
      ],
      { duration: 400, delay: 260, easing: 'linear' },
    );
  }, [igniteKey]);
  return (
    <div ref={wrapRef} data-kfx-bar="" data-kfx-pct={shown / 100} className="relative flex-1">
      {fire && (
        <span aria-hidden="true" className="kfx-after-hit pointer-events-none absolute -inset-1.5">
          <span className="kfx-glow absolute inset-0 rounded-full bg-cyan-400/45 blur-[7px] dark:bg-cyan-400/35" />
        </span>
      )}
      <div
        className={`relative h-3.5 overflow-hidden rounded-full ${onDark ? 'bg-white/15' : 'bg-slate-200 dark:bg-white/10'}`}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={done}
        aria-label={fire ? `Avancement de la leçon, série de ${combo} bonnes réponses` : 'Avancement de la leçon'}
      >
        <div
          className="absolute inset-y-0 left-0 overflow-hidden rounded-full transition-[width] duration-500 ease-out"
          style={{ width: `${shown}%`, background: fill }}
        >
          {/* Bleu électrique : apparaît quand l'éclair frappe la barre */}
          {fire && (
            <span aria-hidden="true" className="kfx-after-hit absolute inset-0">
              <span className="kfx-volt absolute inset-0" />
              <span className="kfx-sweep absolute inset-0" style={{ background: 'linear-gradient(90deg, transparent 35%, rgba(255,255,255,0.9) 50%, transparent 65%)' }} />
            </span>
          )}
          <span className="absolute left-2 right-2 top-[3px] h-[4px] rounded-full bg-white/35" />
        </div>
        {fire && <span key={igniteKey} aria-hidden="true" className="kfx-flash absolute inset-0 rounded-full bg-cyan-50" />}
      </div>
      {fire && (
        <span aria-hidden="true" className="kfx-after-hit">
          {/* Contour bleu électrique, en même temps que le reste (à l'impact) */}
          <span className={`pointer-events-none absolute inset-x-0 top-0 h-3.5 rounded-full ring-2 ${onDark ? 'ring-cyan-300/80' : 'ring-cyan-400 dark:ring-cyan-300/80'}`} />
          <ArcLayer width={shown} />
        </span>
      )}
    </div>
  );
};

/**
 * XP de la séance pendant la leçon : chaque erreur le fait trembler en rouge et fait s'envoler « −1 XP »
 * (fondateur : « on sent même pas qu'on a retranché »).
 */
export const XpCounter: React.FC<{ xp: number; mistakes: number; onDark?: boolean }> = ({ xp, mistakes, onDark = false }) => {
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
          onDark
            ? red ? 'bg-red-500/25 text-red-100 ring-1 ring-red-400/50' : 'bg-slate-950/50 text-amber-300 ring-1 ring-amber-400/40'
            : red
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

/**
 * Nombre qui monte de 0 à `value` (fin de la mini-leçon : premier coup, XP, erreurs). Avec `vibrate`, le
 * téléphone vibre par coups pendant que le nombre monte, puis un coup plus long à l'arrivée (fondateur
 * 2026-12-25 : « pendant le comptage, ça doit vibrer »). La case qui l'entoure tremble en même temps :
 * classe `kfx-rumble` (mêmes délai et durée).
 */
export const CountUp: React.FC<{ value: number; delayMs?: number; durationMs?: number; vibrate?: boolean }> = ({ value, delayMs = 300, durationMs = 1200, vibrate = false }) => {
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
  return <>{reducedMotion() ? value : shown}</>;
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

/** Étincelles autour de la coche d'une bonne réponse (bleu électrique quand la série est lancée). */
export const CorrectSparks: React.FC<{ fire?: boolean }> = ({ fire = false }) => (
  <span aria-hidden="true" className="pointer-events-none absolute inset-0">
    {Array.from({ length: 8 }, (_, i) => (
      <span
        key={i}
        className={`kfx-spark absolute left-1/2 top-1/2 -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full ${fire ? (i % 2 ? 'bg-cyan-300' : 'bg-blue-500') : i % 2 ? 'bg-emerald-400' : 'bg-sky-400'}`}
        style={{ ['--r' as string]: `${i * 45}deg`, animationDelay: '0.15s' }}
      />
    ))}
  </span>
);
