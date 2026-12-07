import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, Music } from 'lucide-react';
import { KonanMascot } from '../../components/common/KonanMascot';
import { KonanPlush } from '../../components/common/KonanPlush';
import { MathRenderer } from '../../components/common/MathRenderer';
import { MASTERY_GOLD, MASTERY_PASS_PERCENT, MASTERY_QUESTIONS } from '../../lib/curriculum/chapterMastery';

const TIPS = [
  'KONAN et KONÉ choisissent des questions difficiles pour toi.',
  'Pas de leçon ni d’indice cette fois : seulement toi et les questions.',
  `Il faut ${MASTERY_PASS_PERCENT} % de bonnes réponses pour maîtriser la mini-leçon.`,
  'Maîtrise toutes les mini-leçons d’un chapitre : il passera en or.',
];

/**
 * Attente pendant que KONAN prépare la maîtrise (fondateur, 2026-12-07, sur le modèle de l'écran « Course building »
 * de Duolingo) : plein écran, barre de progression en haut, KONAN et son ami KONÉ qui marchent ensemble.
 * Lisible en mode jour et en mode nuit.
 */
export const MasteryWaitScreen: React.FC<{ title: string; onCancel: () => void }> = ({ title, onCancel }) => {
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    const started = Date.now();
    const id = window.setInterval(() => setElapsed(Date.now() - started), 250);
    return () => window.clearInterval(id);
  }, []);
  // Avance vite au début puis ralentit, sans jamais atteindre la fin avant que les questions soient prêtes
  const progress = Math.min(94, 8 + 86 * (1 - Math.exp(-elapsed / 40_000)));
  const tip = TIPS[Math.floor(elapsed / 5_000) % TIPS.length];

  return createPortal(
    <div className="fixed inset-0 z-[90] flex flex-col bg-white dark:bg-[#0B1120]" role="dialog" aria-modal="true" aria-labelledby="mastery-wait-title">
      <div className="flex items-center gap-3 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3">
        <button type="button" onClick={onCancel} aria-label="Annuler" className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-300 cursor-pointer">
          <ArrowLeft className="h-6 w-6" />
        </button>
        <div className="h-4 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)} aria-label="Préparation des questions">
          <div className="relative h-full rounded-full transition-[width] duration-300 ease-out" style={{ width: `${progress}%`, backgroundColor: MASTERY_GOLD }}>
            <span className="absolute left-2 right-2 top-[3px] h-[4px] rounded-full bg-white/45" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center px-6 pb-16 text-center">
        {/* KONAN et KONÉ marchent ensemble */}
        <div className="relative flex items-end justify-center gap-1" aria-hidden="true">
          <Music className="konan-walk-note absolute -top-3 left-[42%] h-6 w-6 text-sky-400" />
          <div className="konan-walk">
            <KonanMascot pose="idle" size={92} />
          </div>
          <div className="konan-walk konan-walk--late -mb-1">
            <KonanPlush variant="body" size={96} preload="idle" />
          </div>
        </div>
        <div className="konan-walk-ground mt-1 h-[3px] w-56 rounded-full" aria-hidden="true" />

        <h1 id="mastery-wait-title" className="mt-8 text-[20px] font-black uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400">
          Préparation de ta maîtrise…
        </h1>
        <p className="mt-3 max-w-sm text-[16px] leading-snug text-slate-600 dark:text-slate-300">
          Prépare-toi : <strong className="text-slate-800 dark:text-white">{MASTERY_QUESTIONS} questions difficiles</strong> sur{' '}
          <strong className="text-slate-800 dark:text-white">« <MathRenderer text={title} /> »</strong>
        </p>
        <p key={tip} className="konan-walk-tip mt-5 max-w-xs text-[13.5px] font-semibold leading-snug text-slate-500 dark:text-slate-400" aria-live="polite">
          {tip}
        </p>
      </div>
    </div>,
    document.body,
  );
};
