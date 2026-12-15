import React from 'react';
import { MathRenderer } from '../../components/common/MathRenderer';
import type { QuestionSnapshot } from './communityTypes';

/** Encadré « Question KONAN » : matière, chapitre, énoncé et propositions (jamais la réponse). */
export const QuestionBox: React.FC<{ subject?: string; chapterTitle?: string; snapshot: QuestionSnapshot; className?: string }> = ({ subject, chapterTitle, snapshot, className = '' }) => {
  const isMatch = snapshot.exerciseType === 'match';
  const options = snapshot.options || [];
  const half = Math.ceil(options.length / 2);
  const typeLabel = isMatch ? 'Relier' : snapshot.exerciseType === 'true_false' ? 'Vrai ou faux' : snapshot.exerciseType === 'fill_words' ? 'Phrase à compléter' : options.length ? 'QCM' : 'Question';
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
          {options.map((o, i) => (
            <li key={i} className="flex gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-slate-800 dark:border-white/10 dark:bg-[#1E293B] dark:text-slate-200">
              <span className="font-bold text-slate-400">{String.fromCharCode(65 + i)}.</span>
              <span className="min-w-0"><MathRenderer text={o} /></span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
};
