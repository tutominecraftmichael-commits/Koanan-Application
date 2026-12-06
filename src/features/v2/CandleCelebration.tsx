import React, { useEffect, useRef, useState } from 'react';
import { CANDLE_EVENT, type CandleLevel } from '../../lib/candle';
import { CandleIcon } from './CandleIcon';

const TEXTS: Record<1 | 2 | 3, { title: string; sub: string }> = {
  1: { title: 'Bougie allumée !', sub: 'Ta série continue aujourd’hui' },
  2: { title: 'La flamme grandit !', sub: 'Tes XP comptent double : ×2' },
  3: { title: 'Grande flamme !', sub: 'Tes XP comptent triple : ×3' },
};

/**
 * KONAN V2 : animation centrée de 2 à 3 s quand la bougie bleue change d'état
 * (une mini-leçon dans une nouvelle matière aujourd'hui). Toucher pour la fermer plus tôt.
 */
export const CandleCelebration: React.FC = () => {
  const [level, setLevel] = useState<1 | 2 | 3 | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const onChange = (e: Event) => {
      const d = (e as CustomEvent<{ before?: CandleLevel; after?: CandleLevel }>).detail;
      if (!d || typeof d.before !== 'number' || typeof d.after !== 'number' || d.after <= d.before || d.after < 1) return;
      setLevel(Math.min(3, d.after) as 1 | 2 | 3);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setLevel(null), 2600);
    };
    window.addEventListener(CANDLE_EVENT, onChange);
    return () => {
      window.removeEventListener(CANDLE_EVENT, onChange);
      clearTimeout(timer.current);
    };
  }, []);

  if (!level) return null;
  const t = TEXTS[level];
  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-900/30 dark:bg-black/50 animate-in fade-in duration-200"
      onClick={() => setLevel(null)}
      role="status"
      aria-live="polite"
    >
      <div className="konan-candle-pop flex flex-col items-center gap-3 px-8 py-7 rounded-[2rem] bg-white dark:bg-[#0B1324] border-2 border-sky-200 dark:border-sky-400/40 shadow-2xl">
        <div className="relative flex items-center justify-center w-28 h-28 rounded-full bg-sky-50 dark:bg-sky-500/10">
          <CandleIcon level={level} size={84} />
        </div>
        <p className="text-xl font-black text-slate-900 dark:text-white">{t.title}</p>
        <p className="text-sm font-bold text-sky-700 dark:text-sky-300">{t.sub}</p>
      </div>
    </div>
  );
};
