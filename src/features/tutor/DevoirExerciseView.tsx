import React, { useEffect, useRef, useState } from 'react';
import { Check, ClipboardList, PenLine, X } from 'lucide-react';
import type { DevoirExercise } from '../../lib/curriculum/types';
import { shuffledQuestion } from '../../lib/curriculum/devoirs';
import { MathRenderer } from '../../components/common/MathRenderer';
import { KonanCalculatorDrawer } from '../../components/konan-calculator';
import { soundFX } from '../../lib/audioEffects';
import { reportStudyAnswer } from '../../lib/studyChrono';

const sfx = (fn: () => void) => { try { fn(); } catch { /* son indisponible */ } };
/** L'élève doit chercher un vrai moment sur papier avant de voir la correction. */
const MIN_PAPER_SEC = 90;
const NOT_FOUND = 'Je n’ai pas su faire';

interface Props {
  devoir: DevoirExercise;
  /** « Maths · Leçon 1 · Mini-leçon 2 » */
  label?: string;
  subjectId?: string;
  subCategory?: string;
  subjectName?: string;
  /** Exercice fini : réponses justes du premier coup sur le nombre de questions. */
  onDone: (result: { correct: number; total: number }) => void;
  /** Quitter la mini-leçon (même bouton que pendant les étapes). */
  onExit?: () => void;
  /** Secondes de recherche sur papier avant la correction (90 par défaut). */
  minPaperSec?: number;
}

/**
 * « Exercice type devoir » à la fin d'une mini-leçon (fondateur, 2026-12-13) :
 * 1. l'énoncé et ses questions, à rédiger sur papier (au moins 90 s avant de pouvoir corriger) ;
 * 2. pour chaque question : « Qu'as-tu trouvé ? » (ou « Je n'ai pas su faire »), puis la correction pas à pas ;
 * 3. le bilan. Rien n'est envoyé : la feuille reste à l'élève.
 */
export const DevoirExerciseView: React.FC<Props> = ({ devoir, label, subjectId, subCategory, subjectName, onDone, onExit, minPaperSec = MIN_PAPER_SEC }) => {
  const total = devoir.questions.length;
  const minutes = devoir.minutes || 6;
  const [stage, setStage] = useState<'paper' | 'correct' | 'done'>('paper');
  const [qIndex, setQIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [showStatement, setShowStatement] = useState(false);
  const topRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (stage !== 'paper') return;
    const t = window.setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [stage]);
  useEffect(() => { topRef.current?.scrollIntoView({ block: 'start' }); }, [stage, qIndex]);

  const raw = devoir.questions[qIndex];
  // Propositions mélangées (ordre fixe pour un exercice donné) ; « Je n'ai pas su faire » toujours en dernier
  const q = raw ? shuffledQuestion(raw, `${devoir.id}#${qIndex}`) : undefined;
  const options = q ? [...q.check.options, NOT_FOUND] : [];
  const answered = picked !== null;
  const isRight = answered && picked === q?.check.correct;
  const waitLeft = Math.max(0, minPaperSec - elapsed);

  const choose = (i: number) => {
    if (answered || !q) return;
    setPicked(i);
    const ok = i === q.check.correct;
    reportStudyAnswer(ok);
    if (ok) { setCorrect((n) => n + 1); sfx(() => soundFX.playCorrect()); } else sfx(() => soundFX.playWrong());
  };
  const next = () => {
    sfx(() => soundFX.playClick());
    if (qIndex + 1 >= total) { setStage('done'); return; }
    setQIndex(qIndex + 1);
    setPicked(null);
  };

  const statementBlock = (
    <div className="space-y-2 text-[15px] leading-relaxed text-slate-900 dark:text-slate-100">
      {devoir.statement.split('\n').filter((l) => l.trim()).map((line, i) => <p key={i}><MathRenderer text={line} /></p>)}
    </div>
  );

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-5" ref={topRef}>
      <div className="mb-4 flex items-center justify-between gap-2">
        <p className="flex min-w-0 items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.06em] text-slate-600 dark:text-slate-400">
          <ClipboardList className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="truncate">Exercice type devoir{label ? ` · ${label}` : ''}</span>
        </p>
        {onExit && (
          <button type="button" onClick={onExit} aria-label="Quitter la mini-leçon" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer">
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {stage === 'paper' && (
        <>
          <div className="mb-4 flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 dark:border-blue-900 dark:bg-blue-950/40">
            <PenLine className="mt-0.5 h-5 w-5 shrink-0 text-blue-700 dark:text-blue-300" aria-hidden="true" />
            <p className="text-[14px] leading-snug text-blue-950 dark:text-blue-100">
              Prends une feuille et un stylo. Rédige les {total} questions comme au devoir (environ {minutes} min), sans regarder la fiche. Ensuite, compare avec la correction.
            </p>
          </div>
          <section className="rounded-xl border border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-900" aria-label="Énoncé">
            {statementBlock}
            <ol className="mt-4 space-y-2.5">
              {devoir.questions.map((item, i) => (
                <li key={i} className="flex gap-2.5 text-[15px] leading-relaxed text-slate-900 dark:text-slate-100">
                  <span className="shrink-0 font-bold tabular-nums text-blue-700 dark:text-blue-300">{i + 1}.</span>
                  <span className="min-w-0"><MathRenderer text={item.ask} /></span>
                </li>
              ))}
            </ol>
          </section>
          <p className="mt-3 text-center text-[13px] tabular-nums text-slate-600 dark:text-slate-400">
            Temps passé : {Math.floor(elapsed / 60)}:{String(elapsed % 60).padStart(2, '0')}
          </p>
          <button
            type="button"
            disabled={waitLeft > 0}
            onClick={() => { sfx(() => soundFX.playClick()); setStage('correct'); }}
            className="mt-3 h-12 w-full rounded-lg bg-blue-600 text-[15.5px] font-semibold text-white hover:bg-blue-700 disabled:bg-slate-100 disabled:text-slate-500 dark:bg-blue-600 dark:hover:bg-blue-500 dark:disabled:bg-slate-800 dark:disabled:text-slate-500 cursor-pointer disabled:cursor-default"
          >
            {waitLeft > 0 ? `Cherche encore un peu · correction dans ${waitLeft} s` : 'J’ai fini : voir la correction'}
          </button>
        </>
      )}

      {stage === 'correct' && q && (
        <>
          <div className="mb-3 flex items-center gap-3">
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div className="h-full rounded-full bg-blue-600 transition-[width] duration-300 dark:bg-blue-500" style={{ width: `${((qIndex + (answered ? 1 : 0)) / total) * 100}%` }} />
            </div>
            <span className="text-[13px] tabular-nums text-slate-600 dark:text-slate-400">Question {qIndex + 1} / {total}</span>
          </div>
          <button type="button" onClick={() => setShowStatement((v) => !v)} className="mb-2 text-[13px] font-semibold text-blue-700 hover:underline dark:text-blue-300 cursor-pointer">
            {showStatement ? 'Masquer l’énoncé' : 'Revoir l’énoncé'}
          </button>
          {showStatement && <div className="mb-3 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-3 dark:border-slate-800 dark:bg-slate-900/60">{statementBlock}</div>}
          <p className="text-[16px] font-semibold leading-relaxed text-slate-900 dark:text-white">
            <span className="text-blue-700 dark:text-blue-300">{qIndex + 1}.</span> <MathRenderer text={q.ask} />
          </p>
          <p className="mt-3 text-[13.5px] font-medium text-slate-700 dark:text-slate-300">Qu’as-tu trouvé sur ta feuille ?</p>
          <div className="mt-2 grid gap-2.5">
            {options.map((opt, i) => {
              const good = answered && i === q.check.correct;
              const bad = answered && i === picked && !good;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => choose(i)}
                  disabled={answered}
                  className={`w-full min-h-[48px] rounded-lg border-2 px-4 py-3 text-left text-[15px] transition-colors cursor-pointer disabled:cursor-default ${
                    good
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-900 dark:border-emerald-400 dark:bg-emerald-500/15 dark:text-emerald-100'
                      : bad
                        ? 'border-orange-500 bg-orange-50 text-orange-900 dark:border-orange-400 dark:bg-orange-500/15 dark:text-orange-100'
                        : answered
                          ? 'border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-500'
                          : i === options.length - 1
                            ? 'border-dashed border-slate-300 text-slate-700 hover:border-blue-400 dark:border-slate-700 dark:text-slate-300 dark:hover:border-blue-400/60'
                            : 'border-slate-300 text-slate-900 hover:border-blue-400 dark:border-slate-700 dark:text-slate-100 dark:hover:border-blue-400/60'
                  }`}
                >
                  <MathRenderer text={opt} />
                </button>
              );
            })}
          </div>
          {answered && (
            <div className={`mt-4 rounded-lg border px-4 py-3 ${isRight ? 'border-emerald-300 bg-emerald-50/60 dark:border-emerald-800 dark:bg-emerald-500/10' : 'border-orange-300 bg-orange-50/60 dark:border-orange-800 dark:bg-orange-500/10'}`}>
              <p className={`mb-2 text-[14px] font-semibold ${isRight ? 'text-emerald-800 dark:text-emerald-300' : 'text-orange-800 dark:text-orange-300'}`}>
                {isRight ? 'Bien joué. Vérifie que ta rédaction suit ces étapes :' : 'Correction à recopier proprement :'}
              </p>
              <ol className="space-y-1.5">
                {q.steps.map((s, i) => (
                  <li key={i} className="flex gap-2 text-[14.5px] leading-relaxed text-slate-800 dark:text-slate-200">
                    <span className="shrink-0 tabular-nums text-slate-500 dark:text-slate-400">{i + 1}.</span>
                    <span className="min-w-0"><MathRenderer text={s} /></span>
                  </li>
                ))}
              </ol>
              <p className="mt-2 text-[14.5px] font-semibold text-slate-900 dark:text-white">
                Résultat : <MathRenderer text={q.check.options[q.check.correct]} />
              </p>
            </div>
          )}
          <button
            type="button"
            onClick={next}
            disabled={!answered}
            className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-blue-600 text-[15.5px] font-semibold text-white hover:bg-blue-700 disabled:bg-slate-100 disabled:text-slate-500 dark:bg-blue-600 dark:hover:bg-blue-500 dark:disabled:bg-slate-800 dark:disabled:text-slate-500 cursor-pointer disabled:cursor-default"
          >
            {answered && isRight && <Check className="h-5 w-5" aria-hidden="true" />}
            {qIndex + 1 >= total ? 'Voir mon bilan' : 'Question suivante'}
          </button>
        </>
      )}

      {stage === 'done' && (
        <div className="pt-6 text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-slate-600 dark:text-slate-400">Bilan de l’exercice</p>
          <p className="mt-2 text-[40px] font-bold leading-none tabular-nums text-slate-900 dark:text-white">{correct}<span className="text-[22px] text-slate-500 dark:text-slate-400"> / {total}</span></p>
          <p className="mx-auto mt-3 max-w-sm text-[14px] leading-relaxed text-slate-700 dark:text-slate-300">
            {correct === total
              ? 'Tout juste : tu sais refaire ce type d’exercice seul. Garde ta feuille pour réviser le devoir.'
              : correct > 0
                ? 'Corrige sur ta feuille les questions ratées avec la correction : c’est là que tu progresses le plus.'
                : 'Pas grave : recopie la correction sur ta feuille, puis refais l’exercice demain sans regarder.'}
          </p>
          <button
            type="button"
            onClick={() => { sfx(() => soundFX.playClick()); onDone({ correct, total }); }}
            className="mt-6 h-12 w-full rounded-lg bg-blue-600 text-[15.5px] font-semibold text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer"
          >
            Continuer
          </button>
        </div>
      )}

      {(stage === 'paper' || stage === 'correct') && (
        <KonanCalculatorDrawer
          questionContext={{
            allowCalculator: stage === 'correct' ? q?.allowCalculator : undefined,
            subjectId,
            subCategory,
            subjectName: subjectName || label,
            prompt:
              stage === 'paper'
                ? `${devoir.statement}\n${devoir.questions.map((item) => item.ask).join('\n')}`
                : `${devoir.statement}\n${q?.ask || ''}`,
            options: stage === 'correct' ? q?.check.options : undefined,
          }}
        />
      )}
    </div>
  );
};
