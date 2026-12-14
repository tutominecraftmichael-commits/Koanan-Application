import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import type { ReviewEntry } from '../../lib/curriculum/reviewMemory';
import { buildDailyRevision, recordRevisionAnswer, type RevisionQuestion } from '../../lib/curriculum/dailyRevision';
import { EVENING_EVENT, type EveningRequest } from '../../lib/eveningProgramme';
import { QUEST_EVENT } from '../../lib/questTime';
import { soundFX } from '../../lib/audioEffects';
import { UnlockTestView } from './UnlockTestView';
import { useSubjectCards } from './useSubjectCards';

const sfx = (fn: () => void) => { try { fn(); } catch { /* son indisponible */ } };

interface Props {
  userId: string;
  grade: CurriculumGradeLevel | null;
  onToast?: (message: string) => void;
}

/**
 * « Révisions » (src/lib/curriculum/dailyRevision.ts) et refus d'une nouvelle leçon le soir
 * (src/lib/eveningProgramme.ts), ouverts depuis n'importe quel écran par l'événement EVENING_EVENT :
 * tuile « Révisions » de Mes matières, ligne « Révisions » du programme du jour, « S'entraîner » le soir.
 */
export const EveningPracticeHost: React.FC<Props> = ({ userId, grade, onToast }) => {
  const { cards } = useSubjectCards(userId, grade);
  const [blocked, setBlocked] = useState<EveningRequest | null>(null);
  const [run, setRun] = useState<RevisionQuestion[] | null>(null);
  const [busy, setBusy] = useState(false);

  const openRevision = async () => {
    setBlocked(null);
    if (!grade || !cards || busy) return;
    setBusy(true);
    const subjects = [...new Set(cards.map((c) => c.subjectId))];
    const titleOf = (e: ReviewEntry) => (cards.find((c) => c.subjectId === e.subject && c.tracks.some((t) => t.volet === e.subCategory))
      || cards.find((c) => c.subjectId === e.subject))?.title || '';
    try {
      const questions = await buildDailyRevision(userId, grade, subjects, titleOf);
      if (!questions.length) onToast?.('Rien à réviser pour l’instant. Les questions de tes leçons reviendront ici au bon moment.');
      else setRun(questions);
    } catch {
      onToast?.('Connexion trop faible pour charger tes questions. Réessaie dans un instant.');
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    const onRequest = (e: Event) => {
      const d = ((e as CustomEvent).detail || {}) as EveningRequest;
      if (d.kind === 'practice') void openRevision();
      else if (d.kind === 'blocked') { setBlocked(d); sfx(() => soundFX.playClick()); }
    };
    window.addEventListener(EVENING_EVENT, onRequest);
    return () => window.removeEventListener(EVENING_EVENT, onRequest);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cards, grade, userId, busy]);

  return (
    <>
      {blocked && createPortal(
        <div className="fixed inset-0 z-[92] flex items-end justify-center bg-slate-950/50 p-4 sm:items-center" role="dialog" aria-modal="true" aria-labelledby="evening-blocked-title">
          <div className="w-full max-w-sm space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="space-y-1.5">
              <h3 id="evening-blocked-title" className="text-[18px] font-bold text-slate-900 dark:text-white">Pas de nouvelle leçon ce soir</h3>
              <p className="text-[14px] leading-relaxed text-slate-700 dark:text-slate-300">{blocked.text}</p>
            </div>
            <div className="grid gap-2">
              {blocked.canPractice && (
                <button type="button" onClick={() => { sfx(() => soundFX.playClick()); void openRevision(); }} className="h-12 w-full rounded-lg bg-blue-600 font-semibold text-white hover:bg-blue-700 cursor-pointer">
                  Réviser
                </button>
              )}
              <button
                type="button"
                onClick={() => setBlocked(null)}
                className={`h-12 w-full rounded-lg font-semibold cursor-pointer ${blocked.canPractice
                  ? 'border border-slate-300 text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
                  : 'bg-blue-600 text-white hover:bg-blue-700'}`}
              >
                Compris
              </button>
            </div>
          </div>
        </div>,
        document.body,
      )}
      {run && (
        <UnlockTestView
          variant="revision"
          color="#2563EB"
          test={{ targetChapterId: '', targetNumber: 0, targetTitle: 'Révisions', covered: [], questions: run.map((q) => q.exercise), passMark: Math.ceil(run.length * 0.6) }}
          questionLabels={run.map((q) => q.label)}
          onAnswer={(i, correct, picked) => { const q = run[i]; if (q) recordRevisionAnswer(userId, q, correct, picked); }}
          onClose={() => {
            setRun(null);
            try { window.dispatchEvent(new Event(QUEST_EVENT)); } catch { /* pas de fenêtre */ }
          }}
        />
      )}
    </>
  );
};
