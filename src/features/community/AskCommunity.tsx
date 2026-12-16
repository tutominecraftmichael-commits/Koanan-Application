import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, MessagesSquare } from 'lucide-react';
import type { InteractiveExercise } from '../../lib/curriculum/types';
import { checkCommunityText, communityErrorMessage, COMMUNITY_REMINDER } from '../../../api/_communityRules.js';
import type { QuestionAnswerKey, QuestionSnapshot } from './communityTypes';
import { QuestionBox } from './QuestionBox';

/**
 * « Montrer à la communauté » (étape 2) : petit bouton sur chaque question d'une mini-leçon (QCM, phrase à trou,
 * relier, vrai/faux). Il ouvre une fenêtre avec l'aperçu de la question et un petit mot facultatif, puis publie
 * une Carte Question dans l'onglet Entraide. Pas de commentaires ; mais les autres peuvent y répondre comme à un
 * petit quiz (QCM, vrai/faux, phrase à trou) : coche verte ou croix pour eux, l'auteur voit seulement combien ont
 * répondu (fondateur, 2026-12-15). La leçon n'est pas interrompue (fenêtre par-dessus).
 */

/** Aperçu partagé : énoncé et propositions, JAMAIS la bonne réponse ni l'explication. */
export function snapshotOf(ex: InteractiveExercise): QuestionSnapshot {
  if (ex.type === 'match' && ex.pairs?.length) {
    // Relier : les deux colonnes séparées, colonne de droite triée (les paires ne sont pas dévoilées)
    const lefts = ex.pairs.map((p) => p.left);
    const rights = ex.pairs.map((p) => p.right).sort((a, b) => a.localeCompare(b, 'fr'));
    return { prompt: ex.prompt || 'Relie chaque élément à son correspondant.', options: [...lefts, ...rights], exerciseType: 'match' };
  }
  const options = (ex.options || []).filter(Boolean);
  return options.length ? { prompt: ex.prompt, options, exerciseType: ex.type || 'qcm' } : { prompt: ex.prompt, exerciseType: ex.type || 'qcm' };
}

/**
 * Bonne réponse (envoyée au serveur, qui la garde) : seulement pour une question à une bonne proposition.
 * L'index suit l'ordre des propositions de l'aperçu (propositions vides retirées).
 */
export function answerKeyOf(ex: InteractiveExercise): QuestionAnswerKey | null {
  if (ex.type === 'match' || typeof ex.correctAnswerIndex !== 'number') return null;
  const all = ex.options || [];
  if (!all[ex.correctAnswerIndex]) return null;
  const index = all.slice(0, ex.correctAnswerIndex).filter(Boolean).length;
  if (all.filter(Boolean).length < 2) return null;
  return { index, explanation: String(ex.explanation || '').slice(0, 600) };
}

interface Props {
  exercise: InteractiveExercise;
  subject: string;
  chapterTitle: string;
  /** Classe de l'élève (si la fiche de ligue n'en a pas) */
  classLabel?: string;
}

export const AskCommunityButton: React.FC<Props> = (props) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[12px] font-semibold text-slate-600 hover:border-[#2563EB]/40 hover:text-[#2563EB] dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-blue-300 cursor-pointer"
      >
        <MessagesSquare className="h-3.5 w-3.5" aria-hidden />
        Montrer à la communauté
      </button>
      {open && <AskCommunitySheet {...props} onClose={() => setOpen(false)} />}
    </>
  );
};

const AskCommunitySheet: React.FC<Props & { onClose: () => void }> = ({ exercise, subject, chapterTitle, classLabel, onClose }) => {
  const [shown, setShown] = useState(false);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const snapshot = useRef(snapshotOf(exercise)).current;
  const answer = useRef(answerKeyOf(exercise)).current;
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setShown(true));
    return () => { cancelAnimationFrame(raf); timers.current.forEach((t) => window.clearTimeout(t)); };
  }, []);

  const close = () => {
    setShown(false);
    timers.current.push(window.setTimeout(onClose, 250));
  };

  const publish = async () => {
    if (busy) return;
    const check = checkCommunityText(note, 280, { allowEmpty: true });
    if (!check.ok) { setError(communityErrorMessage(check.reason)); return; }
    setBusy(true);
    setError('');
    const { postCommunityQuestion } = await import('./communityApi');
    const r = await postCommunityQuestion({ subject, chapterTitle, questionSnapshot: snapshot, answer, content: check.text, authorClass: classLabel });
    setBusy(false);
    if (!r.ok) { setError(communityErrorMessage(r.error)); return; }
    setDone(true);
    timers.current.push(window.setTimeout(close, 1400));
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center" role="dialog" aria-modal="true" aria-labelledby="ask-community-title">
      <button
        type="button"
        aria-label="Fermer"
        onClick={close}
        className={`absolute inset-0 bg-slate-950/45 cursor-default transition-opacity duration-[250ms] motion-reduce:transition-none ${shown ? 'opacity-100' : 'opacity-0'}`}
      />
      <div
        className={`relative w-full sm:max-w-md max-h-[90dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-white/10 shadow-2xl px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] transition-[transform,opacity] duration-[250ms] ease-out motion-reduce:transition-none ${shown ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
      >
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-200 dark:bg-slate-700" aria-hidden />
        {done ? (
          <div className="flex flex-col items-center py-6 text-center" aria-live="polite">
            <CheckCircle2 className="h-12 w-12 text-emerald-500" aria-hidden />
            <p className="mt-3 text-[16px] font-bold text-slate-900 dark:text-white">Question publiée</p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Continue ta leçon : tu la retrouveras dans l'onglet Entraide.</p>
          </div>
        ) : (
          <>
            <button type="button" onClick={close} className="absolute right-4 top-3.5 rounded-full px-2.5 py-1 text-xs font-semibold text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-300">
              Annuler
            </button>
            <h2 id="ask-community-title" className="font-display pr-20 text-lg font-bold text-slate-900 dark:text-white">Montrer à la communauté</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {answer
                ? 'Les autres élèves pourront y répondre dans l’onglet Entraide. Tu verras combien ont répondu, jamais leurs réponses.'
                : 'Les autres élèves verront cette question dans l’onglet Entraide, sans la réponse.'}
            </p>

            <QuestionBox subject={subject} chapterTitle={chapterTitle} snapshot={snapshot} className="mt-3" />

            <label htmlFor="ask-note" className="mt-4 block text-[13px] font-semibold text-slate-700 dark:text-slate-300">Un petit mot pour l'accompagner <span className="font-normal text-slate-400">(facultatif)</span></label>
            <textarea
              id="ask-note"
              value={note}
              onChange={(e) => { setNote(e.target.value); setError(''); }}
              maxLength={280}
              rows={3}
              placeholder="Ex : Celle-là m'a fait réfléchir !"
              className="mt-1.5 w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-[15px] text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-white/10 dark:bg-[#1E293B] dark:text-slate-100 dark:placeholder:text-slate-500"
            />
            {error ? (
              <p className="mt-2 text-xs font-semibold text-rose-600 dark:text-rose-300" role="alert">{error}</p>
            ) : (
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{COMMUNITY_REMINDER}</p>
            )}
            <button
              type="button"
              onClick={() => void publish()}
              disabled={busy}
              className="mt-4 w-full rounded-2xl bg-[#2563EB] py-3.5 text-[15px] font-bold text-white shadow-[0_4px_0_#1d4ed8] active:translate-y-[2px] active:shadow-[0_2px_0_#1d4ed8] disabled:opacity-60"
            >
              {busy ? 'Publication…' : 'Publier'}
            </button>
          </>
        )}
      </div>
    </div>
  );
};
