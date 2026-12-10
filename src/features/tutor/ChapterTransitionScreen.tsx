import React, { useEffect } from 'react';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { soundFX } from '../../lib/audioEffects';

/**
 * Passage au chapitre suivant (fondateur, 2026-12-10) : montré APRÈS l'écran « Mini-leçon validée »
 * quand c'était la dernière mini-leçon du chapitre.
 * Animation : le livre du chapitre fini reçoit son tampon vert et glisse sur le côté, un chemin se trace,
 * le livre du nouveau chapitre arrive en rebondissant ; puis le titre et le bouton apparaissent.
 */

const play = (fn: () => void) => { try { fn(); } catch { /* son indisponible */ } };

const Book: React.FC<{ number: number | null; tone: 'done' | 'next'; className?: string }> = ({ number, tone, className }) => {
  const done = tone === 'done';
  return (
    <div className={`relative h-[116px] w-[92px] ${className || ''}`}>
      {/* pages */}
      <div className={`absolute inset-y-1.5 right-0 left-2 rounded-r-xl border-2 ${done ? 'border-emerald-700 bg-emerald-50' : 'border-blue-800 bg-sky-50'}`} />
      {/* couverture */}
      <div className={`absolute inset-y-0 left-0 right-2 flex flex-col items-center justify-center rounded-xl border-[3px] ${done ? 'border-emerald-800 bg-gradient-to-b from-emerald-400 to-emerald-600 shadow-[0_5px_0_#065f46]' : 'border-blue-900 bg-gradient-to-b from-sky-400 to-blue-600 shadow-[0_5px_0_#1e3a8a]'}`}>
        <span className="absolute inset-y-0 left-2 w-1.5 rounded-full bg-white/25" aria-hidden="true" />
        <span className="text-[10px] font-black uppercase tracking-[0.14em] text-white/85">Chapitre</span>
        <span className="text-[40px] font-black leading-none text-white tabular-nums">{number ?? '★'}</span>
      </div>
      {done && (
        <span className="konan-chap-stamp absolute -right-3 -top-3 flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-white bg-emerald-500 shadow-lg" aria-hidden="true">
          <Check className="h-6 w-6 stroke-[3.5] text-white" />
        </span>
      )}
    </div>
  );
};

export const ChapterTransitionScreen: React.FC<{
  doneTitle: string;
  doneNumber: number | null;
  nextTitle: string | null;
  nextNumber: number | null;
  voletName: string;
  buttonLabel: string;
  onContinue: () => void;
}> = ({ doneTitle, doneNumber, nextTitle, nextNumber, voletName, buttonLabel, onContinue }) => {
  useEffect(() => {
    const timers = [
      window.setTimeout(() => play(() => soundFX.playCheckmarkPop()), 380),
      window.setTimeout(() => play(() => soundFX.playChestTap(1)), 950),
      window.setTimeout(() => play(() => (nextTitle ? soundFX.playChestUpgrade(2) : soundFX.playGrandCheer())), 1350),
    ];
    try { navigator.vibrate?.([20, 400, 40]); } catch { /* pas de vibreur */ }
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [nextTitle]);

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-gradient-to-b from-sky-50 to-white px-5 pb-6 pt-6 text-center shadow-xl dark:border-white/10 dark:from-[#0B1A33] dark:to-[#0A0F1C] dark:shadow-none sm:px-8">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-sky-800 dark:bg-sky-400/15 dark:text-sky-300">
        <Sparkles className="h-3.5 w-3.5" />{nextTitle ? 'Nouveau chapitre' : `${voletName} terminé`}
      </span>

      {/* La scène : livre fini → chemin → nouveau livre */}
      <div className="mx-auto mt-6 flex h-[136px] w-full max-w-[340px] items-center justify-center gap-2" aria-hidden="true">
        <div className={`shrink-0 ${nextTitle ? 'konan-chap-out' : 'konan-chap-solo'}`}>
          <Book number={doneNumber} tone="done" />
        </div>
        {nextTitle && (
          <>
            <svg className="konan-chap-path h-8 w-[90px] shrink-0" viewBox="0 0 100 30">
              <path d="M4 15 C30 2 62 28 84 15" className="stroke-sky-400 dark:stroke-sky-300" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 11" fill="none" />
              <path d="M82 7 L96 15 L82 23 Z" className="fill-sky-400 dark:fill-sky-300" />
            </svg>
            <div className="konan-chap-in shrink-0">
              <Book number={nextNumber} tone="next" />
            </div>
          </>
        )}
      </div>

      <div className="konan-chap-text mt-3 space-y-1.5">
        <p className="text-[13px] font-bold text-emerald-700 dark:text-emerald-300">
          Chapitre {doneNumber ?? ''} terminé : « {doneTitle} »
        </p>
        {nextTitle ? (
          <h2 className="text-[24px] font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-[28px]">
            Chapitre {nextNumber ?? ''} : {nextTitle}
          </h2>
        ) : (
          <h2 className="text-[24px] font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-[28px]">
            Tu as fini tous les chapitres de {voletName} !
          </h2>
        )}
        <p className="mx-auto max-w-md text-sm text-slate-600 dark:text-slate-400">
          {nextTitle ? 'Nouveau chapitre, nouvelles notions. KONAN t’accompagne pas à pas.' : 'KONAN te proposera des révisions pour ne rien oublier.'}
        </p>
      </div>

      <div className="konan-chap-btn mx-auto mt-5 max-w-md">
        <button type="button" onClick={onContinue} className="konan-btn flex h-14 w-full items-center justify-center gap-2 text-[15px] cursor-pointer">
          {buttonLabel}
          <ArrowRight className="h-4 w-4 stroke-[2.5]" />
        </button>
      </div>
    </div>
  );
};
