/**
 * « Jusqu'où ton prof est arrivé ? », posé UNE fois avant la première partie de l'Événement (fondateur
 * 2026-12-22), puis à la demande (« Mon prof a avancé »). Une matière par écran : l'élève touche le chapitre
 * que son prof fait en ce moment (les chapitres d'avant deviennent « vus en classe ») ou « Je ne sais pas »
 * (le calendrier scolaire décide). Ne dépend pas de l'emploi du temps : les chapitres viennent de sa classe.
 */
import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, X } from 'lucide-react';
import { MathRenderer } from '../common/MathRenderer';
import { buildAllSubjectCards } from '../../lib/curriculum/mastery';
import { getVoletProgress, initializeSubCategoryPosition } from '../../lib/curriculum/studentProgressService';
import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import { raceSfx } from '../../lib/sound/raceSounds';
import { saveProfAnswers, voletKey, type ProfAnswer } from './eventClassPosition';

/** « Leçon 11 : Équations… » → « Équations… » : le numéro affiché est l'ordre de la classe, pas celui du PDF. */
const cleanTitle = (t: string) => t.replace(/^\s*(Leçon|Lecon|Chapitre)\s*\d+\s*[-–—:.]\s*/i, '') || t;

export const HolidayProfSheet: React.FC<{
  userId: string;
  grade: CurriculumGradeLevel;
  /** Fin (toutes les matières répondues ou passées). */
  onDone: () => void;
  /** Fermé par la croix : rien n'est lancé. */
  onClose: () => void;
}> = ({ userId, grade, onDone, onClose }) => {
  // Une étape par volet qui a des chapitres (Numérique, Géométrie, Physique, Chimie, SVT…), dans l'ordre des matières
  const steps = useMemo(() => buildAllSubjectCards(userId, grade).flatMap((card) => card.tracks
    .filter((t) => t.chapters.length > 0)
    .map((t) => {
      const prog = getVoletProgress(userId, card.subjectId, grade, t.volet);
      return {
        key: voletKey(card.subjectId, t.volet),
        subjectId: card.subjectId,
        volet: t.volet,
        title: card.tracks.length > 1 ? `${card.title} · ${t.name}` : card.title,
        color: card.color,
        chapters: t.chapters,
        current: t.positioned ? prog?.currentChapterId : undefined,
      };
    })), [userId, grade]);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Record<string, ProfAnswer>>({});

  const finish = (all: Record<string, ProfAnswer>) => { saveProfAnswers(userId, all); onDone(); };
  const next = (answer: ProfAnswer, chapterId?: string) => {
    const step = steps[i];
    if (!step) return;
    if (answer === 'answered' && chapterId && chapterId !== step.current) {
      // Vraie position du prof dans l'appli : les chapitres d'avant s'ouvrent (comme « Ton prof en est où ? »)
      initializeSubCategoryPosition(userId, step.subjectId, step.volet, grade, chapterId);
    }
    try { raceSfx.tap(); } catch { /* son indisponible */ }
    const all = { ...answers, [step.key]: answer };
    setAnswers(all);
    if (i + 1 >= steps.length) finish(all);
    else setI(i + 1);
  };

  // Le reste (celle-ci comprise) au calendrier scolaire, sans écran de plus
  const skipRest = () => {
    try { raceSfx.tap(); } catch { /* son indisponible */ }
    const all = { ...answers };
    for (const s of steps.slice(i)) all[s.key] = 'unknown';
    finish(all);
  };

  // Aucune matière à demander (classe sans cours) : on passe directement
  useEffect(() => { if (!steps.length) finish({}); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [steps.length]);
  if (!steps.length) return null;
  const step = steps[Math.min(i, steps.length - 1)];

  return createPortal(
    <div className="fixed inset-0 z-[120] flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-labelledby="khp-title">
      <button type="button" aria-label="Fermer" onClick={() => { saveProfAnswers(userId, answers); onClose(); }} className="absolute inset-0 bg-slate-950/55 cursor-default" />
      <div className="relative flex max-h-[90vh] w-full flex-col rounded-t-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900 sm:max-w-md sm:rounded-3xl">
        <div className="border-b border-slate-100 px-5 pb-3 pt-4 dark:border-slate-800">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="m-0 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
                Avant de jouer · {i + 1}/{steps.length}
              </p>
              <h2 id="khp-title" className="m-0 mt-1 text-[18px] font-extrabold leading-snug text-slate-900 dark:text-white">
                Jusqu’où ton prof est arrivé en <span style={{ color: step.color }}>{step.title}</span> ?
              </h2>
              <p className="m-0 mt-1 text-[13px] leading-snug text-slate-600 dark:text-slate-400">
                Touche le chapitre que ton prof fait en ce moment. Les questions viendront seulement des chapitres d’avant.
              </p>
            </div>
            <button type="button" onClick={() => { saveProfAnswers(userId, answers); onClose(); }} aria-label="Fermer" className="-mr-1.5 rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
              <X className="h-5 w-5" />
            </button>
          </div>
          {/* Avancement : une barre par matière */}
          <div className="mt-3 flex gap-1" aria-hidden="true">
            {steps.map((s, k) => <span key={s.key} className={`h-1.5 flex-1 rounded-full ${k <= i ? 'bg-blue-600 dark:bg-blue-400' : 'bg-slate-200 dark:bg-slate-700'}`} />)}
          </div>
        </div>

        <ul className="m-0 flex-1 list-none space-y-1 overflow-y-auto px-3 py-3">
          {step.chapters.map((c) => {
            const isCurrent = c.id === step.current;
            return (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => next('answered', c.id)}
                  className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                    isCurrent
                      ? 'border-blue-500 bg-blue-50 text-slate-900 dark:border-blue-400 dark:bg-blue-500/10 dark:text-white'
                      : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold tabular-nums ${isCurrent ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'}`}>
                    {isCurrent ? <Check className="h-4 w-4" strokeWidth={3} /> : c.number}
                  </span>
                  <span className="min-w-0 flex-1 text-[13.5px] font-semibold leading-snug"><MathRenderer text={cleanTitle(c.title)} /></span>
                  {isCurrent && <span className="shrink-0 text-[11px] font-bold text-blue-700 dark:text-blue-300">En ce moment</span>}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="border-t border-slate-100 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 dark:border-slate-800">
          <button
            type="button"
            onClick={() => next('unknown')}
            className="w-full rounded-2xl border-2 border-slate-200 bg-white py-3 text-sm font-extrabold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
          >
            Je ne sais pas
          </button>
          {i + 1 < steps.length && (
            <button
              type="button"
              onClick={skipRest}
              className="mt-2 w-full py-1.5 text-center text-[13px] font-bold text-slate-500 underline underline-offset-2 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 cursor-pointer"
            >
              Je ne sais pas pour les autres matières
            </button>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
};
