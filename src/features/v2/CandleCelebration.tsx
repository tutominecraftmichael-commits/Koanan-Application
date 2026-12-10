import React, { useEffect, useRef, useState } from 'react';
import { CANDLE_EVENT, type CandleLevel } from '../../lib/candle';
import { CandleIcon } from './CandleIcon';
import { soundFX } from '../../lib/audioEffects';

const TEXTS: Record<1 | 2 | 3, { title: string; sub: string; mult?: string }> = {
  1: { title: 'Bougie allumée !', sub: 'Ta série continue aujourd’hui' },
  2: { title: 'La flamme grandit !', sub: 'Une 2ᵉ matière aujourd’hui', mult: 'XP ×2' },
  3: { title: 'Grande flamme !', sub: 'Trois matières aujourd’hui', mult: 'XP ×3' },
};

/** Déroulé (ms) : la bougie monte, s'allume (éclat + étincelles), le texte arrive, puis tout s'efface. */
const T_IGNITE = 750;
const T_TEXT = 1100;
const T_EXIT = 3000;
const T_END = 3500;
const SPARKS = 12;

type Phase = 'enter' | 'ignite' | 'text' | 'exit';

/**
 * KONAN V2 : animation centrée quand la bougie bleue change d'état (une mini-leçon dans une nouvelle
 * matière aujourd'hui). Elle va toujours jusqu'au bout : un toucher ne la coupe pas.
 */
export const CandleCelebration: React.FC = () => {
  const [show, setShow] = useState<{ before: CandleLevel; after: 1 | 2 | 3; key: number } | null>(null);
  const [phase, setPhase] = useState<Phase>('enter');
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
    const onChange = (e: Event) => {
      const d = (e as CustomEvent<{ before?: CandleLevel; after?: CandleLevel }>).detail;
      if (!d || typeof d.before !== 'number' || typeof d.after !== 'number' || d.after <= d.before || d.after < 1) return;
      clear();
      setShow({ before: d.before, after: Math.min(3, d.after) as 1 | 2 | 3, key: Date.now() });
      setPhase('enter');
      timers.current = [
        setTimeout(() => {
          setPhase('ignite');
          try { soundFX.playStreakIgniteChime(); } catch { /* son indisponible */ }
        }, T_IGNITE),
        setTimeout(() => setPhase('text'), T_TEXT),
        setTimeout(() => setPhase('exit'), T_EXIT),
        setTimeout(() => setShow(null), T_END),
      ];
    };
    window.addEventListener(CANDLE_EVENT, onChange);
    return () => {
      window.removeEventListener(CANDLE_EVENT, onChange);
      clear();
    };
  }, []);

  if (!show) return null;
  const t = TEXTS[show.after];
  const lit = phase !== 'enter';
  const level: CandleLevel = lit ? show.after : show.before;

  return (
    <div
      key={show.key}
      className="konan-cc fixed inset-0 z-[120] flex items-center justify-center overflow-hidden"
      role="status"
      aria-live="polite"
      aria-label={`${t.title} ${t.sub}`}
    >
      {/* Fond : nuit bleue, plus claire au centre quand la flamme s'allume */}
      <div className="konan-cc-backdrop absolute inset-0" />
      <div className={`konan-cc-light absolute inset-0 ${lit ? 'konan-cc-light--on' : ''}`} data-level={show.after} />

      <div className="relative flex flex-col items-center">
        <div className="relative flex h-56 w-56 items-center justify-center">
          {/* Rayons qui tournent doucement */}
          {lit && <div className="konan-cc-rays absolute inset-[-30%]" data-level={show.after} />}
          {/* Éclat de l'allumage */}
          {lit && <div className="konan-cc-burst absolute left-1/2 top-[30%] h-24 w-24 rounded-full" />}
          {lit && <div className="konan-cc-burst konan-cc-burst--late absolute left-1/2 top-[30%] h-24 w-24 rounded-full" />}
          {/* Étincelles */}
          {lit && (
            <div className="absolute left-1/2 top-[30%]">
              {Array.from({ length: SPARKS }, (_, i) => (
                <span
                  key={i}
                  className="konan-cc-spark absolute block rounded-full"
                  style={{
                    ['--a' as string]: `${(360 / SPARKS) * i + (i % 2 ? 8 : -6)}deg`,
                    ['--d' as string]: `${70 + (i % 3) * 22}px`,
                    animationDelay: `${(i % 4) * 40}ms`,
                    width: i % 3 === 0 ? 7 : 5,
                    height: i % 3 === 0 ? 7 : 5,
                  }}
                />
              ))}
            </div>
          )}
          {/* La bougie */}
          <div className="konan-cc-candle relative">
            <div className={lit ? 'konan-cc-ignite' : undefined}>
              <CandleIcon level={level} size={168} />
            </div>
          </div>
        </div>

        {/* Texte */}
        <div className={`mt-2 flex flex-col items-center text-center ${phase === 'text' || phase === 'exit' ? 'konan-cc-text--in' : 'konan-cc-text'}`}>
          <p className="text-[28px] font-black tracking-tight text-white drop-shadow-[0_2px_8px_rgba(14,165,233,0.6)]">{t.title}</p>
          <p className="mt-1 text-[15px] font-bold text-sky-100">{t.sub}</p>
          {t.mult && (
            <span className="konan-cc-mult mt-3 rounded-full bg-gradient-to-r from-sky-400 to-blue-600 px-4 py-1.5 text-[16px] font-black tracking-wide text-white shadow-[0_6px_20px_rgba(37,99,235,0.55)]">
              {t.mult}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
