import React from 'react';
import { Check, X } from 'lucide-react';
import { MathRenderer } from '../../components/common/MathRenderer';
import type { CommunityAnswer, QuestionSnapshot } from './communityTypes';

/**
 * Encadré « Question KONAN » : matière, chapitre, énoncé et propositions.
 * Sans `onPick` : simple aperçu (jamais la réponse). Avec `onPick` (quiz, fondateur 2026-12-15) : l'élève touche
 * une proposition ; après sa réponse, coche verte sur la bonne, croix rouge sur la sienne si elle est fausse.
 */
export const QuestionBox: React.FC<{
  subject?: string;
  chapterTitle?: string;
  snapshot: QuestionSnapshot;
  className?: string;
  /** Toucher une proposition (question à laquelle on peut répondre, pas encore répondue) */
  onPick?: (index: number) => void;
  /** Ma réponse et son résultat */
  answer?: CommunityAnswer | null;
  busy?: boolean;
}> = ({ subject, chapterTitle, snapshot, className = '', onPick, answer, busy }) => {
  const isMatch = snapshot.exerciseType === 'match';
  const options = snapshot.options || [];
  const half = Math.ceil(options.length / 2);
  const typeLabel = isMatch ? 'Relier' : snapshot.exerciseType === 'true_false' ? 'Vrai ou faux' : snapshot.exerciseType === 'fill_words' ? 'Phrase à compléter' : options.length ? 'QCM' : 'Question';
  const pickable = Boolean(onPick) && !answer && !isMatch;

  const optionTone = (i: number) => {
    if (answer) {
      if (i === answer.correctIndex) return 'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-400/50 dark:bg-emerald-500/15 dark:text-emerald-100';
      if (i === answer.choice) return 'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-400/50 dark:bg-rose-500/15 dark:text-rose-100';
      return 'border-slate-200 bg-white text-slate-500 dark:border-white/10 dark:bg-[#1E293B] dark:text-slate-400';
    }
    return pickable
      ? 'border-slate-200 bg-white text-slate-800 hover:border-[#2563EB] hover:bg-blue-50/60 active:scale-[0.99] dark:border-white/10 dark:bg-[#1E293B] dark:text-slate-200 dark:hover:border-blue-400/60'
      : 'border-slate-200 bg-white text-slate-800 dark:border-white/10 dark:bg-[#1E293B] dark:text-slate-200';
  };

  return (
    <div className={`rounded-2xl border border-blue-100 bg-blue-50/60 px-4 py-3.5 dark:border-blue-400/15 dark:bg-[#0F172A] ${className}`}>
      <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#2563EB] dark:text-blue-300">
        Question KONAN · {typeLabel}
      </p>
      {(subject || chapterTitle) && (
        <p className="mt-0.5 text-[12px] font-semibold text-slate-500 dark:text-slate-400">{[subject, chapterTitle].filter(Boolean).join(' · ')}</p>
      )}
      <div className="mt-2 text-[15px] font-medium leading-relaxed text-slate-900 dark:text-slate-100">
        <MathRenderer text={snapshot.prompt.replace(/___/g, '_____')} />
      </div>
      {options.length > 0 && (isMatch ? (
        <div className="mt-2.5 grid grid-cols-2 gap-2 text-[13.5px]">
          {[options.slice(0, half), options.slice(half)].map((col, c) => (
            <ul key={c} className="space-y-1.5">
              {col.map((o, i) => (
                <li key={i} className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-slate-800 dark:border-white/10 dark:bg-[#1E293B] dark:text-slate-200"><MathRenderer text={o} /></li>
              ))}
            </ul>
          ))}
        </div>
      ) : (
        <ul className="mt-2.5 space-y-1.5 text-[14px]">
          {options.map((o, i) => {
            const body = (
              <>
                <span className="font-bold opacity-60">{String.fromCharCode(65 + i)}.</span>
                <span className="min-w-0 flex-1"><MathRenderer text={o} /></span>
                {answer && i === answer.correctIndex && <Check className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-300" strokeWidth={3} aria-label="Bonne réponse" />}
                {answer && i === answer.choice && !answer.correct && <X className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-300" strokeWidth={3} aria-label="Ta réponse" />}
              </>
            );
            return (
              <li key={i}>
                {pickable ? (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => onPick?.(i)}
                    className={`flex w-full items-start gap-2 rounded-lg border px-2.5 py-2 text-left transition-[transform,colors] disabled:opacity-60 cursor-pointer ${optionTone(i)}`}
                  >
                    {body}
                  </button>
                ) : (
                  <div className={`flex items-start gap-2 rounded-lg border px-2.5 py-1.5 ${optionTone(i)}`}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      ))}
    </div>
  );
};
