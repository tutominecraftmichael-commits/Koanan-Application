/**
 * Ouverture de l'Événement, la PREMIÈRE fois seulement (fondateur 2026-12-22) :
 *  1. « KONAN présente… » puis, en grand, « Les Fêtes KONAN », et un bouton Continuer ;
 *  2. Continuer : des guirlandes tombent et recouvrent tout l'écran, leurs ampoules clignotent ;
 *  3. elles s'écartent sur les côtés, l'une après l'autre, et on découvre l'Événement.
 * Tout est dessiné en code. Avec « réduire les animations » : l'écran titre seulement, sans guirlandes.
 */
import React, { useEffect, useMemo, useState } from 'react';
import { raceSfx, unlockRaceAudio } from '../../lib/sound/raceSounds';

const ROWS = 17;
const BULB_COLS = ['#FDE047', '#F87171', '#60A5FA', '#4ADE80', '#F9A8D4', '#FDBA74'];

const CSS = `
@keyframes khi-fade { from { opacity: 0; transform: translateY(10px) scale(.98); } to { opacity: 1; transform: none; } }
@keyframes khi-big { 0% { opacity: 0; transform: scale(.7); letter-spacing: .3em; } 70% { opacity: 1; transform: scale(1.04); } 100% { opacity: 1; transform: scale(1); letter-spacing: 0; } }
@keyframes khi-drop { from { transform: translateY(-120vh); } to { transform: translateY(0); } }
@keyframes khi-left { from { transform: translateX(0) rotate(0deg); } to { transform: translateX(-125%) rotate(-6deg); } }
@keyframes khi-right { from { transform: translateX(0) rotate(0deg); } to { transform: translateX(125%) rotate(6deg); } }
@keyframes khi-fade-in { from { opacity: 0; } to { opacity: 1; } }
@keyframes khi-bulb { 0%,100% { opacity: .45; } 50% { opacity: 1; } }
@keyframes khi-snow { from { transform: translateY(-10vh); } to { transform: translateY(110vh); } }
.khi-fade { animation: khi-fade .7s ease-out both; }
.khi-big { animation: khi-big 1s cubic-bezier(.2,.9,.3,1) both; }
.khi-bulb { animation: khi-bulb 1.1s ease-in-out infinite; }
`;

/** Une guirlande de sapin avec ses ampoules, sur toute la largeur (un peu plus, pour ne laisser aucun trou). */
const GarlandRow: React.FC<{ i: number }> = ({ i }) => {
  const sag = 16 + (i % 3) * 5;
  // Deux arches qui pendent (la 2e est écrite en entier : « T » la retournerait vers le haut)
  const d = `M-20 10 Q 90 ${10 + sag * 2} 200 10 Q 310 ${10 + sag * 2} 420 10`;
  return (
    <svg viewBox="0 0 400 64" preserveAspectRatio="none" className="block h-full w-full overflow-visible" aria-hidden="true">
      {/* Sapin : branches épaisses, sombres puis claires */}
      <path d={d} fill="none" stroke="#052E16" strokeWidth="34" strokeLinecap="round" />
      <path d={d} fill="none" stroke="#14532D" strokeWidth="28" strokeDasharray="7 5" strokeLinecap="round" />
      <path d={d} fill="none" stroke="#22C55E" strokeWidth="14" strokeDasharray="3 9" strokeLinecap="round" opacity=".75" />
      {/* Fil et ampoules qui clignotent à tour de rôle */}
      <path d={d} fill="none" stroke="#FACC15" strokeWidth="1.6" opacity=".7" />
      {Array.from({ length: 11 }, (_, k) => {
        const x = -10 + k * 40;
        const t = ((x + 20) % 220) / 220; // position dans l'onde (deux arches)
        const y = 10 + sag * 4 * t * (1 - t) + 4; // sur la courbe, l'ampoule pend sous le fil
        const col = BULB_COLS[(i + k) % BULB_COLS.length];
        return (
          <g key={k}>
            <circle cx={x} cy={y} r="7" fill={col} opacity=".35" className="khi-bulb" style={{ animationDelay: `${-((i * 3 + k) % 7) * 0.16}s` }} />
            <ellipse cx={x} cy={y + 1} rx="3.2" ry="4.2" fill={col} className="khi-bulb" style={{ animationDelay: `${-((i * 3 + k) % 7) * 0.16}s` }} />
            <rect x={x - 2} y={y - 5.5} width="4" height="3" rx="1" fill="#78350F" />
          </g>
        );
      })}
    </svg>
  );
};

export const HolidayIntro: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const reduced = useMemo(() => Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches), []);
  // title → cover (les guirlandes tombent et cachent tout) → open (elles s'écartent) → fini
  const [phase, setPhase] = useState<'title' | 'cover' | 'open'>('title');

  useEffect(() => {
    if (phase === 'cover') {
      const t = window.setTimeout(() => { setPhase('open'); raceSfx.whoosh(); }, 1350);
      return () => window.clearTimeout(t);
    }
    if (phase === 'open') {
      const t = window.setTimeout(onDone, 1500);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [phase, onDone]);

  const go = () => {
    unlockRaceAudio();
    if (reduced) { onDone(); return; }
    raceSfx.tap();
    setPhase('cover');
  };

  const flakes = useMemo(() => Array.from({ length: 28 }, (_, i) => ({ i, x: (i * 37) % 100, s: 2 + (i % 3), dur: 6 + (i % 5), delay: -((i * 1.3) % 7) })), []);
  const rowH = 100 / (ROWS - 3); // en vh : les rangées se chevauchent, aucun trou

  return (
    <div className="keep-dark fixed inset-0 z-[110] overflow-hidden" role="dialog" aria-modal="true" aria-label="Les Fêtes KONAN">
      <style>{CSS}</style>

      {/* Écran titre : nuit de Noël, neige, « KONAN présente… Les Fêtes KONAN » */}
      {phase !== 'open' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center" style={{ background: 'radial-gradient(120% 80% at 50% 30%, #1E3A8A 0%, #0B1B45 55%, #050B24 100%)' }}>
          {!reduced && flakes.map((f) => (
            <span key={f.i} aria-hidden="true" className="pointer-events-none absolute top-0 rounded-full bg-white/80" style={{ left: `${f.x}%`, width: f.s, height: f.s, animation: `khi-snow ${f.dur}s linear ${f.delay}s infinite` }} />
          ))}
          <p className="khi-fade m-0 text-[15px] font-bold uppercase tracking-[0.35em] text-sky-200" style={{ animationDelay: '.2s' }}>KONAN présente</p>
          <img src="/konan-noel/konan.webp" alt="" className="khi-fade mt-5 h-40 w-auto drop-shadow-[0_10px_24px_rgba(0,0,0,.45)]" style={{ animationDelay: '.7s' }} draggable={false} />
          <h1
            className="khi-big m-0 mt-4 text-[40px] font-black leading-[1.05] sm:text-[52px]"
            style={{ animationDelay: '1.1s', backgroundImage: 'linear-gradient(180deg, #FEF9C3 0%, #FACC15 45%, #F59E0B 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 3px 0 #92400E) drop-shadow(0 0 18px rgba(250,204,21,.45))' }}
          >
            Les Fêtes KONAN
          </h1>
          <p className="khi-fade m-0 mt-3 max-w-xs text-[14px] text-sky-100" style={{ animationDelay: '1.6s' }}>
            Du 21 décembre au 4 janvier : quêtes, lanternes et récompenses de Noël.
          </p>
          <button
            type="button"
            onClick={go}
            disabled={phase !== 'title'}
            className="khi-fade mt-8 w-full max-w-xs rounded-2xl bg-amber-400 py-4 text-[16px] font-black uppercase tracking-wide text-slate-950 shadow-[0_5px_0_#B45309] active:translate-y-[3px] active:shadow-[0_2px_0_#B45309] cursor-pointer disabled:opacity-90"
            style={{ animationDelay: '2s' }}
          >
            Continuer
          </button>
        </div>
      )}

      {/* Les guirlandes : tombent et cachent tout, puis s'écartent sur les côtés */}
      {phase !== 'title' && (
        <div className="pointer-events-none absolute inset-0">
          {/* Entre les guirlandes, tant qu'elles couvrent : du sapin sombre (l'écran titre ne se voit plus) */}
          {phase === 'cover' && <div className="absolute inset-0" style={{ background: '#052E16', animation: 'khi-fade-in .35s ease-out .55s both' }} />}
          {Array.from({ length: ROWS }, (_, i) => {
            const opening = phase === 'open';
            const anim = opening
              ? `${i % 2 ? 'khi-right' : 'khi-left'} .9s cubic-bezier(.6,0,.4,1) ${(i % 6) * 0.07 + (i % 2) * 0.04}s both`
              : `khi-drop .7s cubic-bezier(.2,.8,.3,1.05) ${(ROWS - 1 - i) * 0.035}s both`;
            return (
              <div
                key={i}
                className="absolute"
                style={{ left: '-8%', width: '116%', top: `${(i - 1.5) * rowH}vh`, height: `${rowH * 1.9}vh`, animation: anim, zIndex: i }}
              >
                <GarlandRow i={i} />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
