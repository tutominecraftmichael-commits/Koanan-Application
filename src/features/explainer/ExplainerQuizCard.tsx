/**
 * Question posée au fil de l'explication animée : QCM, vrai/faux, texte à trous (banque d'étiquettes) ou « relier ».
 * Réponse → correction tout de suite (bonne réponse en vert, explication courte), puis « Continuer ».
 */
import React, { useMemo, useState } from 'react';
import { Check, X } from 'lucide-react';
import type { ExplainerQuiz } from './types';

interface Props {
  quiz: ExplainerQuiz;
  /** Appelé dès que l'élève a répondu (ou fini de relier). */
  onAnswered: (correct: boolean) => void;
  onContinue: () => void;
}

const optBase =
  'w-full rounded-2xl border-2 px-4 py-3 text-left text-[15px] font-semibold transition active:scale-[0.99] disabled:active:scale-100';
const optIdle = 'border-slate-200 bg-white text-slate-800 hover:border-blue-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100';
const optGood = 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-100';
const optBad = 'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-500/15 dark:text-rose-100';
const optDim = 'border-slate-200 bg-white text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500';

/** Ordre mélangé mais stable (le même à chaque affichage). */
function stableShuffle<T>(items: T[], seed: string): T[] {
  let h = 0;
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) | 0;
  const arr = items.map((v, i) => ({ v, k: Math.sin(h + i * 97.13) }));
  return arr.sort((a, b) => a.k - b.k).map((x) => x.v);
}

function Feedback({ correct, explain, onContinue }: { correct: boolean; explain: string; onContinue: () => void }) {
  return (
    <div className={`explainer-sub mt-3 rounded-2xl p-3.5 ${correct ? 'bg-emerald-50 dark:bg-emerald-500/10' : 'bg-amber-50 dark:bg-amber-500/10'}`}>
      <p className={`mb-1 flex items-center gap-1.5 text-sm font-extrabold ${correct ? 'text-emerald-700 dark:text-emerald-300' : 'text-amber-700 dark:text-amber-300'}`}>
        {correct ? <Check className="h-4 w-4" strokeWidth={3} /> : <X className="h-4 w-4" strokeWidth={3} />}
        {correct ? 'Bien vu !' : 'Pas tout à fait…'}
      </p>
      <p className="text-[14.5px] leading-relaxed text-slate-800 dark:text-slate-100">{explain}</p>
      <button type="button" onClick={onContinue} className="mt-3 w-full rounded-xl bg-blue-600 py-2.5 text-sm font-bold text-white shadow-sm active:scale-[0.98]">
        Continuer
      </button>
    </div>
  );
}

export const ExplainerQuizCard: React.FC<Props> = ({ quiz, onAnswered, onContinue }) => {
  const [picked, setPicked] = useState<number | null>(null);
  const answered = picked !== null;

  const choose = (i: number, correct: boolean) => {
    if (answered) return;
    setPicked(i);
    onAnswered(correct);
  };

  if (quiz.kind === 'mcq' || quiz.kind === 'true_false') {
    const options = quiz.kind === 'mcq' ? quiz.options : ['Vrai', 'Faux'];
    const answer = quiz.kind === 'mcq' ? quiz.answer : quiz.answer ? 0 : 1;
    const correct = picked === answer;
    return (
      <div>
        <div className={quiz.kind === 'true_false' ? 'grid grid-cols-2 gap-2' : 'space-y-2'}>
          {options.map((o, i) => {
            const cls = !answered ? optIdle : i === answer ? optGood : i === picked ? optBad : optDim;
            return (
              <button key={i} type="button" disabled={answered} onClick={() => choose(i, i === answer)} className={`${optBase} ${cls} ${quiz.kind === 'true_false' ? 'text-center' : ''}`}>
                {o}
              </button>
            );
          })}
        </div>
        {answered && <Feedback correct={correct} explain={quiz.explain} onContinue={onContinue} />}
      </div>
    );
  }

  if (quiz.kind === 'fill') {
    const [before, after] = quiz.sentence.split('___');
    const correct = picked === quiz.answer;
    return (
      <div>
        <p className="mb-3 rounded-2xl bg-slate-50 px-4 py-3 text-[16px] font-semibold text-slate-800 dark:bg-slate-800/60 dark:text-slate-100">
          {before}
          <span
            className={`mx-1 inline-block min-w-[64px] rounded-lg border-b-2 px-2 text-center font-extrabold ${
              !answered ? 'border-blue-400 text-transparent' : correct ? 'border-emerald-500 text-emerald-700 dark:text-emerald-300' : 'border-rose-400 text-rose-700 dark:text-rose-300'
            }`}
          >
            {answered ? quiz.bank[picked] : '…'}
          </span>
          {after}
        </p>
        <div className="flex flex-wrap gap-2">
          {quiz.bank.map((w, i) => {
            const cls = !answered ? optIdle : i === quiz.answer ? optGood : i === picked ? optBad : optDim;
            return (
              <button key={i} type="button" disabled={answered} onClick={() => choose(i, i === quiz.answer)} className={`rounded-xl border-2 px-4 py-2 text-[15px] font-bold transition ${cls}`}>
                {w}
              </button>
            );
          })}
        </div>
        {answered && <Feedback correct={correct} explain={quiz.explain} onContinue={onContinue} />}
      </div>
    );
  }

  return <MatchQuiz quiz={quiz} onAnswered={onAnswered} onContinue={onContinue} />;
};

/** Relier : toucher un élément à gauche puis son partenaire à droite. */
function MatchQuiz({ quiz, onAnswered, onContinue }: { quiz: Extract<ExplainerQuiz, { kind: 'match' }> } & Omit<Props, 'quiz'>) {
  const right = useMemo(() => stableShuffle(quiz.pairs.map((p, i) => ({ text: p[1], i })), quiz.pairs.map((p) => p[0]).join('|')), [quiz]);
  const [sel, setSel] = useState<number | null>(null);
  const [linked, setLinked] = useState<number[]>([]);
  const [wrong, setWrong] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const done = linked.length === quiz.pairs.length;

  const pickRight = (i: number) => {
    if (sel === null || linked.includes(i)) return;
    if (i === sel) {
      const next = [...linked, i];
      setLinked(next);
      setSel(null);
      if (next.length === quiz.pairs.length) onAnswered(mistakes === 0);
    } else {
      setMistakes((m) => m + 1);
      setWrong(i);
      setTimeout(() => setWrong(null), 600);
    }
  };

  const tile = 'w-full rounded-2xl border-2 px-3 py-3 text-[15px] font-bold transition';
  return (
    <div>
      <div className="grid grid-cols-2 gap-2">
        <div className="space-y-2">
          {quiz.pairs.map((p, i) => (
            <button
              key={i}
              type="button"
              disabled={linked.includes(i)}
              onClick={() => setSel(i)}
              className={`${tile} ${linked.includes(i) ? optGood : sel === i ? 'border-blue-500 bg-blue-50 text-blue-900 dark:bg-blue-500/15 dark:text-blue-100' : optIdle}`}
            >
              {p[0]}
            </button>
          ))}
        </div>
        <div className="space-y-2">
          {right.map((r) => (
            <button
              key={r.i}
              type="button"
              disabled={linked.includes(r.i)}
              onClick={() => pickRight(r.i)}
              className={`${tile} ${linked.includes(r.i) ? optGood : wrong === r.i ? optBad : optIdle}`}
            >
              {r.text}
            </button>
          ))}
        </div>
      </div>
      {!done && <p className="mt-2 text-center text-xs font-semibold text-slate-500 dark:text-slate-400">Touche un élément à gauche, puis son partenaire à droite.</p>}
      {done && <Feedback correct={mistakes === 0} explain={quiz.explain} onContinue={onContinue} />}
    </div>
  );
}
