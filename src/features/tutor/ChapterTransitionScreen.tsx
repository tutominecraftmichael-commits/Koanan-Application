import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { MathRenderer } from '../../components/common/MathRenderer';

/**
 * Passage au chapitre suivant : montré APRÈS l'écran « Leçon terminée » quand c'était la dernière leçon du chapitre.
 * KONAN sérieux (2026-12-12) : un écran net, sans livres animés, sons de coffre ni vibration.
 */
export const ChapterTransitionScreen: React.FC<{
  doneTitle: string;
  doneNumber: number | null;
  nextTitle: string | null;
  nextNumber: number | null;
  voletName: string;
  buttonLabel: string;
  onContinue: () => void;
}> = ({ doneTitle, doneNumber, nextTitle, nextNumber, voletName, buttonLabel, onContinue }) => (
  <div className="rounded-xl border border-slate-200 bg-white px-5 pb-6 pt-6 dark:border-slate-800 dark:bg-slate-900 sm:px-8 space-y-5">
    <div className="space-y-2">
      <p className="flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.06em] text-emerald-800 dark:text-emerald-300">
        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
        Chapitre {doneNumber ?? ''} terminé
      </p>
      <p className="text-[15px] text-slate-700 dark:text-slate-300">
        <MathRenderer text={doneTitle} />
      </p>
    </div>

    <div className="border-t border-slate-200 pt-5 dark:border-slate-800 space-y-1.5">
      {nextTitle ? (
        <>
          <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-slate-600 dark:text-slate-400">Chapitre suivant</p>
          <h2 className="text-[22px] font-bold leading-snug text-slate-900 dark:text-white">
            Chapitre {nextNumber ?? ''} : <MathRenderer text={nextTitle} />
          </h2>
        </>
      ) : (
        <>
          <h2 className="text-[22px] font-bold leading-snug text-slate-900 dark:text-white">
            Tous les chapitres de {voletName} sont faits
          </h2>
          <p className="text-[14px] text-slate-700 dark:text-slate-300">KONAN te proposera des révisions pour ne rien oublier.</p>
        </>
      )}
    </div>

    <button type="button" onClick={onContinue} className="konan-btn flex h-12 w-full items-center justify-center gap-2 text-[16px] cursor-pointer">
      {buttonLabel}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </button>
  </div>
);
