import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import { soundFX } from '../../lib/audioEffects';
import { BackpackIcon, SubjectTile } from './SubjectGlyph';
import { readLastSubject, rememberLastSubject, useSubjectCards } from './useSubjectCards';

/**
 * Sac à dos des matières (fondateur, 2026-12-09, à la place des pastilles qui défilaient sur l'accueil) :
 * en haut, à côté de l'avatar, un sac à dos et le nombre de matières. On le touche : toutes les matières
 * apparaissent, dessinées en grandes tuiles (comme les cours de Duolingo). On en touche une : l'accueil
 * montre son chapitre et ses mini-leçons.
 */
export const SUBJECT_PICK_EVENT = 'konan-subject-picked';

const click = () => { try { soundFX.playClick(); } catch { /* son indisponible */ } };

export const SubjectBackpack: React.FC<{
  userId: string;
  grade: CurriculumGradeLevel | null;
  /** Après le choix d'une matière (ex. aller à l'accueil). */
  onPicked?: (key: string) => void;
}> = ({ userId, grade, onPicked }) => {
  const { cards } = useSubjectCards(userId, grade);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<string | null>(() => readLastSubject());

  useEffect(() => {
    const sync = () => setCurrent(readLastSubject());
    window.addEventListener(SUBJECT_PICK_EVENT, sync);
    return () => window.removeEventListener(SUBJECT_PICK_EVENT, sync);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  if (!grade || !cards || cards.length === 0) return null;
  const activeKey = cards.some((c) => c.key === current) ? current : (cards.find((c) => c.next) || cards[0]).key;

  const pick = (key: string) => {
    click();
    rememberLastSubject(key);
    setCurrent(key);
    setOpen(false);
    window.dispatchEvent(new CustomEvent(SUBJECT_PICK_EVENT, { detail: { key } }));
    onPicked?.(key);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => { click(); setOpen((o) => !o); }}
        aria-label={`Mes matières : ${cards.length}`}
        aria-expanded={open}
        className="flex shrink-0 items-center gap-1 rounded-xl px-1 py-0.5 text-[17px] font-black tabular-nums text-blue-700 active:scale-95 dark:text-blue-300 cursor-pointer"
      >
        <BackpackIcon size={30} />
        <span>{cards.length}</span>
      </button>

      {/* Portail : la barre du haut (flou d'arrière-plan) enfermerait sinon le panneau dans sa hauteur */}
      {open && createPortal(
        <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Mes matières">
          <button type="button" aria-label="Fermer" onClick={() => setOpen(false)} className="absolute inset-0 bg-slate-900/40 dark:bg-black/60 cursor-default" />
          <div className="konan-backpack-drop absolute inset-x-0 top-0 max-h-[85vh] overflow-y-auto rounded-b-3xl border-b border-slate-200 bg-white px-4 pb-5 pt-[max(1rem,env(safe-area-inset-top))] shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <div className="mx-auto max-w-xl">
              <div className="flex items-center gap-2">
                <BackpackIcon size={28} />
                <h2 className="flex-1 text-[17px] font-black text-slate-900 dark:text-white">Mon sac à dos · {cards.length} matière{cards.length > 1 ? 's' : ''}</h2>
                <button type="button" onClick={() => setOpen(false)} aria-label="Fermer" className="rounded-full p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <ul className="mt-4 grid grid-cols-3 gap-x-2 gap-y-4 sm:grid-cols-4">
                {cards.map((c) => {
                  const active = c.key === activeKey;
                  return (
                    <li key={c.key}>
                      <button
                        type="button"
                        onClick={() => pick(c.key)}
                        aria-current={active ? 'true' : undefined}
                        className="flex w-full flex-col items-center gap-1.5 rounded-2xl p-1.5 cursor-pointer active:scale-95"
                      >
                        <span className={`rounded-[20px] p-1 ${active ? 'ring-[3px] ring-sky-400' : 'ring-[3px] ring-transparent'}`}>
                          <SubjectTile glyph={c.glyph} color={c.color} size={76} />
                        </span>
                        <span className="w-full truncate text-center text-[13.5px] font-extrabold text-slate-800 dark:text-slate-100">{c.title}</span>
                        <span className="text-[11.5px] font-bold tabular-nums text-slate-500 dark:text-slate-400">{c.percent} %</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
};
