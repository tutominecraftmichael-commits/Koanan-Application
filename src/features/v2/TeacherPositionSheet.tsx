import React, { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, X } from 'lucide-react';
import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import type { SubjectCardModel } from '../../lib/curriculum/mastery';
import { getVoletChapters, getVoletProgress, initializeSubCategoryPosition } from '../../lib/curriculum/studentProgressService';
import { soundFX } from '../../lib/audioEffects';
import { MathRenderer } from '../../components/common/MathRenderer';

interface Props {
  userId: string;
  grade: CurriculumGradeLevel;
  card: SubjectCardModel;
  onClose: () => void;
  onSaved: () => void;
}

/**
 * « Ton prof en est à quel chapitre ? »
 * Les chapitres d'avant s'ouvrent (déjà vus en classe), celui du prof devient le chapitre en cours.
 */
export const TeacherPositionSheet: React.FC<Props> = ({ userId, grade, card, onClose, onSaved }) => {
  const volets = useMemo(
    () =>
      card.tracks.map((t) => {
        const chapters = getVoletChapters(card.subjectId, grade, t.volet);
        const prog = getVoletProgress(userId, card.subjectId, grade, t.volet);
        const current = prog?.positioningCompleted ? chapters.find((c) => c.id === prog.currentChapterId)?.id : undefined;
        return { volet: t.volet, name: t.name, chapters, current };
      }),
    [card, grade, userId]
  );
  const [choice, setChoice] = useState<Record<string, string>>(() =>
    Object.fromEntries(volets.map((v) => [v.volet, v.current || v.chapters[0]?.id || '']))
  );

  const save = () => {
    for (const v of volets) {
      const chapterId = choice[v.volet];
      // Même chapitre qu'avant : on garde la position exacte dans le chapitre
      if (!chapterId || chapterId === v.current) continue;
      initializeSubCategoryPosition(userId, card.subjectId, v.volet, grade, chapterId);
    }
    try { soundFX.playCheckmarkPop(); } catch { /* son indisponible */ }
    onSaved();
  };

  return createPortal(
    <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center" role="dialog" aria-modal="true" aria-labelledby="prof-sheet-title">
      <button type="button" aria-label="Fermer" onClick={onClose} className="absolute inset-0 bg-slate-950/45 backdrop-blur-[2px] cursor-default" />
      <div className="relative w-full sm:max-w-md max-h-[88vh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl">
        <div className="px-5 pt-4 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-200 dark:bg-slate-700 sm:hidden" />
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.12em]" style={{ color: card.color }}>{card.title}</p>
              <h2 id="prof-sheet-title" className="mt-0.5 text-lg font-extrabold text-slate-900 dark:text-white">
                Ton prof en est à quel chapitre ?
              </h2>
              <p className="mt-1 text-[13px] leading-snug text-slate-600 dark:text-slate-400">
                Les chapitres déjà vus en classe s'ouvrent tout de suite. Tu pourras changer ta réponse quand ton prof avancera.
              </p>
            </div>
            <button type="button" onClick={onClose} aria-label="Fermer" className="p-1.5 -mr-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
          {volets.map((v) => (
            <section key={v.volet} aria-label={v.name}>
              {volets.length > 1 && (
                <h3 className="px-2 pb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">{v.name}</h3>
              )}
              <ul className="space-y-1">
                {v.chapters.map((c, i) => {
                  const selected = choice[v.volet] === c.id;
                  return (
                    <li key={c.id}>
                      <button
                        type="button"
                        onClick={() => setChoice((prev) => ({ ...prev, [v.volet]: c.id }))}
                        aria-pressed={selected}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left border transition-colors cursor-pointer ${
                          selected
                            ? 'border-transparent bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                            : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800/70'
                        }`}
                      >
                        <span className={`w-7 h-7 shrink-0 rounded-full flex items-center justify-center text-xs font-extrabold tabular-nums ${
                          selected ? 'bg-white/15 dark:bg-slate-900/10' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                        }`}>
                          {selected ? <Check className="w-4 h-4" strokeWidth={3} /> : i + 1}
                        </span>
                        <span className="min-w-0 flex-1 text-[13.5px] font-semibold leading-snug"><MathRenderer text={c.title} /></span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>

        <div className="px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={save}
            className="w-full py-3.5 rounded-2xl text-sm font-extrabold tracking-wide text-white bg-blue-600 hover:bg-blue-700 active:translate-y-px shadow-[0_3px_0_0_#1E40AF] cursor-pointer"
          >
            VALIDER
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
