/**
 * Question posée au fil de l'explication animée : QCM, vrai/faux, texte à trous (banque d'étiquettes) ou « relier ».
 * Réponse → correction tout de suite (bonne réponse en vert, explication courte) ; le lecteur affiche ensuite « Continuer ».
 * Après une ERREUR (fondateur, 2026-12-23) : la bonne réponse est écrite en clair, puis « Voir plus de détails »
 * déroule une explication pas à pas (quiz.details), et la question revient en rattrapage plus tard.
 */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, X } from 'lucide-react';
import type { ExplainerQuiz } from './types';
import { CorrectSparks } from '../tutor/lessonFx';

interface Props {
  quiz: ExplainerQuiz;
  /** Appelé dès que l'élève a répondu (ou fini de relier), avec le bouton touché (départ de l'éclair). */
  onAnswered: (correct: boolean, origin?: HTMLElement | null) => void;
  /** « Relier » : chaque liaison fausse (−1 XP tout de suite, la série retombe à 0). */
  onMistake?: () => void;
  /** Rattrapage : les propositions sont remises dans un autre ordre. */
  reshuffle?: boolean;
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

/** **mot** → mot mis en valeur. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split('**').map((p, i) =>
        i % 2 ? (
          <strong key={i} className="font-extrabold text-slate-900 dark:text-white">{p}</strong>
        ) : (
          <React.Fragment key={i}>{p}</React.Fragment>
        ),
      )}
    </>
  );
}

/** `xpLost` : XP retirés (1 par erreur, 1 par liaison fausse), affichés « −1 XP » en rouge (fondateur 2026-12-25). */
function Feedback({ correct, explain, answerText, details, xpLost = 0 }: { correct: boolean; explain: string; answerText?: string; details?: string[]; xpLost?: number }) {
  const [open, setOpen] = useState(false);
  const detailsRef = useRef<HTMLDivElement>(null);
  const showDetails = !correct && !!details?.length;

  // Les détails se déroulent : on fait défiler la question jusqu'à eux.
  useEffect(() => {
    if (open) window.setTimeout(() => detailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
  }, [open]);

  return (
    <div className={`explainer-sub mt-3 rounded-2xl p-3.5 ${correct ? 'bg-emerald-50 dark:bg-emerald-500/10' : 'bg-amber-50 dark:bg-amber-500/10'}`}>
      <p className={`mb-1 flex items-center gap-1.5 text-sm font-extrabold ${correct ? 'text-emerald-700 dark:text-emerald-300' : 'text-amber-700 dark:text-amber-300'}`}>
        {correct ? (
          <span className="relative">
            <Check className="h-4 w-4" strokeWidth={3} />
            <CorrectSparks />
          </span>
        ) : (
          <X className="h-4 w-4" strokeWidth={3} />
        )}
        {correct ? 'Bien vu !' : 'Pas tout à fait…'}
        {xpLost > 0 && (
          <span className="ml-auto shrink-0 rounded-full bg-red-600 px-2.5 py-0.5 text-[12.5px] font-black text-white shadow-[0_2px_0_#991B1B]">
            −{xpLost} XP
          </span>
        )}
      </p>
      {!correct && answerText && (
        <p className="mb-1.5 text-[15px] font-semibold text-slate-800 dark:text-slate-100">
          La bonne réponse : <span className="font-extrabold text-emerald-700 dark:text-emerald-300">{answerText}</span>
        </p>
      )}
      <p className="text-[14.5px] leading-relaxed text-slate-800 dark:text-slate-100">{explain}</p>

      {showDetails && (
        <>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl border-2 border-amber-300 bg-white py-2.5 text-sm font-extrabold text-amber-800 transition active:scale-[0.98] dark:border-amber-500/40 dark:bg-slate-900 dark:text-amber-300"
          >
            {open ? 'Moins de détails' : 'Voir plus de détails'}
            <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} strokeWidth={3} />
          </button>
          <div className={`grid transition-[grid-template-rows] duration-500 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
            <div className="overflow-hidden">
              <div ref={detailsRef} className="mt-3 space-y-2.5 rounded-xl bg-white p-3.5 dark:bg-slate-900">
                {details!.map((d, i) => (
                  <p key={i} className="flex gap-2.5 text-[14.5px] leading-relaxed text-slate-700 dark:text-slate-200">
                    <span className="mt-[3px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100 text-[11px] font-extrabold text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
                      {i + 1}
                    </span>
                    <span>
                      <Rich text={d} />
                    </span>
                  </p>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export const ExplainerQuizCard: React.FC<Props> = ({ quiz, onAnswered, onMistake, reshuffle }) => {
  const [picked, setPicked] = useState<number | null>(null);
  const answered = picked !== null;

  const choose = (i: number, correct: boolean, origin?: HTMLElement) => {
    if (answered) return;
    setPicked(i);
    onAnswered(correct, origin);
  };

  // Ordre d'affichage des propositions (mélangé au rattrapage) : indices dans la liste d'origine.
  const listLen = quiz.kind === 'mcq' ? quiz.options.length : quiz.kind === 'fill' ? quiz.bank.length : 0;
  const order = useMemo(() => {
    const ids = Array.from({ length: listLen }, (_, i) => i);
    if (!reshuffle || listLen < 2) return ids;
    let o = stableShuffle(ids, `${quiz.explain}|retry`);
    if (o.every((v, i) => v === i)) o = [...o.slice(1), o[0]];
    return o;
  }, [listLen, reshuffle, quiz.explain]);

  if (quiz.kind === 'mcq' || quiz.kind === 'true_false') {
    const options = quiz.kind === 'mcq' ? quiz.options : ['Vrai', 'Faux'];
    const answer = quiz.kind === 'mcq' ? quiz.answer : quiz.answer ? 0 : 1;
    const shown = quiz.kind === 'mcq' ? order : [0, 1];
    const correct = picked === answer;
    return (
      <div>
        <div className={quiz.kind === 'true_false' ? 'grid grid-cols-2 gap-2' : 'space-y-2'}>
          {shown.map((i) => {
            const cls = !answered ? optIdle : i === answer ? optGood : i === picked ? optBad : optDim;
            return (
              <button key={i} type="button" disabled={answered} onClick={(e) => choose(i, i === answer, e.currentTarget)} className={`${optBase} ${cls} ${quiz.kind === 'true_false' ? 'text-center' : ''}`}>
                {options[i]}
              </button>
            );
          })}
        </div>
        {answered && <Feedback correct={correct} explain={quiz.explain} answerText={options[answer]} details={quiz.details} xpLost={correct ? 0 : 1} />}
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
          {order.map((i) => {
            const w = quiz.bank[i];
            const cls = !answered ? optIdle : i === quiz.answer ? optGood : i === picked ? optBad : optDim;
            return (
              <button key={i} type="button" disabled={answered} onClick={(e) => choose(i, i === quiz.answer, e.currentTarget)} className={`rounded-xl border-2 px-4 py-2 text-[15px] font-bold transition ${cls}`}>
                {w}
              </button>
            );
          })}
        </div>
        {answered && (
          <Feedback
            correct={correct}
            explain={quiz.explain}
            answerText={`${before}${quiz.bank[quiz.answer]}${after}`.replace(/\s+/g, ' ').trim()}
            details={quiz.details}
            xpLost={correct ? 0 : 1}
          />
        )}
      </div>
    );
  }

  return <MatchQuiz quiz={quiz} onAnswered={onAnswered} onMistake={onMistake} />;
};

/** Relier : toucher un élément à gauche puis son partenaire à droite. */
function MatchQuiz({ quiz, onAnswered, onMistake }: { quiz: Extract<ExplainerQuiz, { kind: 'match' }>; onAnswered: Props['onAnswered']; onMistake?: () => void }) {
  const right = useMemo(() => stableShuffle(quiz.pairs.map((p, i) => ({ text: p[1], i })), quiz.pairs.map((p) => p[0]).join('|')), [quiz]);
  const [sel, setSel] = useState<number | null>(null);
  const [linked, setLinked] = useState<number[]>([]);
  const [wrong, setWrong] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const done = linked.length === quiz.pairs.length;

  const pickRight = (i: number, origin: HTMLElement) => {
    if (sel === null || linked.includes(i)) return;
    if (i === sel) {
      const next = [...linked, i];
      setLinked(next);
      setSel(null);
      if (next.length === quiz.pairs.length) onAnswered(mistakes === 0, origin);
    } else {
      setMistakes((m) => m + 1);
      onMistake?.();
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
              onClick={(e) => pickRight(r.i, e.currentTarget)}
              className={`${tile} ${linked.includes(r.i) ? optGood : wrong === r.i ? optBad : optIdle}`}
            >
              {r.text}
            </button>
          ))}
        </div>
      </div>
      {!done && <p className="mt-2 text-center text-xs font-semibold text-slate-500 dark:text-slate-400">Touche un élément à gauche, puis son partenaire à droite.</p>}
      {done && <Feedback correct={mistakes === 0} explain={quiz.explain} details={quiz.details} xpLost={mistakes} />}
    </div>
  );
}
