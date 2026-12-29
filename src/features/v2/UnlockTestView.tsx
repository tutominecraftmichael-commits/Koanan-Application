import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, ClipboardList, Lock, Unlock, X } from 'lucide-react';
import type { UnlockTest } from '../../lib/curriculum/unlockTest';
import { MathRenderer, VisualSchemaRenderer } from '../../components/common/MathRenderer';
import { KonanCalculatorDrawer } from '../../components/konan-calculator';
import { soundFX } from '../../lib/audioEffects';
import { reportStudyAnswer, startStudyActivity } from '../../lib/studyChrono';

const sfx = (fn: () => void) => { try { fn(); } catch { /* son indisponible */ } };

interface Props {
  test: UnlockTest;
  color: string;
  onClose: () => void;
  /** Test réussi : ouvrir le chapitre (score et durée pour le serveur). */
  onPassed?: (result: { correct: number; total: number; seconds: number }) => void;
  /**
   * « practice » : entraînement d'un devoir ; « revision » : « Révisions » (questions déjà vues arrivées à leur
   * date, rien à débloquer, pas d'XP — remplace « Mes erreurs » et l'entraînement du soir, 2026-12-14).
   */
  variant?: 'unlock' | 'practice' | 'revision' | 'rendezvous';
  /** « rendezvous » : pas d’écran d’entrée ni de résultat, KONAN reprend la main à la fin. */
  onFinish?: (result: { correct: number; total: number; seconds: number }) => void;
  /** Matière (clé de carte) : le temps passé compte dans ses statistiques. */
  subjectKey?: string;
  /** « Mes erreurs » : matière et chapitre de chaque question (« Maths · Chapitre 3 »). */
  questionLabels?: string[];
  /** Chaque réponse (pour la mémoire des erreurs). */
  onAnswer?: (index: number, correct: boolean, picked: string) => void;
}

/**
 * KONAN V2 (lot C) : test de déblocage plein écran. Une question à la fois, correction immédiate,
 * réussite à 80 %. Lisible en mode jour et en mode nuit.
 * KONAN sérieux (2026-12-12) : un seul bleu (la couleur de matière `color` n'est plus utilisée), sans mascotte.
 */
export const UnlockTestView: React.FC<Props> = ({ test, onClose, onPassed, variant = 'unlock', subjectKey, questionLabels, onAnswer, onFinish }) => {
  const errors = variant === 'revision';
  const inRdv = variant === 'rendezvous';
  const practice = variant === 'practice' || errors || inRdv;
  const [phase, setPhase] = useState<'intro' | 'quiz' | 'result'>(inRdv ? 'quiz' : 'intro');
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [confirmQuit, setConfirmQuit] = useState(false);
  const startedAt = useRef(0);
  const reported = useRef(false);

  const total = test.questions.length;
  const q = test.questions[idx];
  const answered = picked !== null;
  const isRight = answered && picked === q?.correctAnswerIndex;
  const passed = correct >= test.passMark;

  useEffect(() => {
    if (phase !== 'result' || !passed || reported.current) return;
    reported.current = true;
    onPassed?.({ correct, total, seconds: Math.round((Date.now() - startedAt.current) / 1000) });
  }, [phase, passed, correct, total, onPassed]);

  // Rendez-vous : les questions commencent tout de suite
  useEffect(() => { if (inRdv) startedAt.current = Date.now(); }, [inRdv]);

  // Chrono discret (statistiques + suggestion de pause) pendant les questions
  useEffect(() => (phase === 'quiz' ? startStudyActivity('unlock-test', undefined, subjectKey) : undefined), [phase, subjectKey]);

  const choose = (i: number) => {
    if (answered) return;
    setPicked(i);
    reportStudyAnswer(i === q.correctAnswerIndex);
    onAnswer?.(idx, i === q.correctAnswerIndex, String(q.options?.[i] ?? ''));
    if (i === q.correctAnswerIndex) {
      setCorrect((n) => n + 1);
      sfx(() => soundFX.playCorrect());
    } else {
      sfx(() => soundFX.playWrong());
    }
  };

  const next = () => {
    if (idx + 1 >= total) {
      if (inRdv) onFinish?.({ correct, total, seconds: Math.round((Date.now() - startedAt.current) / 1000) });
      else setPhase('result');
      return;
    }
    setIdx(idx + 1);
    setPicked(null);
  };

  const requestClose = () => {
    if (phase === 'quiz') setConfirmQuit(true);
    else onClose();
  };

  const nums = test.covered.map((c) => c.number);
  const contiguous = nums.every((n, i) => i === 0 || n === nums[i - 1] + 1);
  const coveredText = nums.length === 1
    ? `le chapitre ${nums[0]}`
    : contiguous
      ? `les chapitres ${nums[0]} à ${nums[nums.length - 1]}`
      : `les chapitres ${nums.slice(0, -1).join(', ')} et ${nums[nums.length - 1]}`;

  return createPortal(
    <div className="fixed inset-0 z-[90] flex flex-col bg-white dark:bg-[#0B1120]" role="dialog" aria-modal="true" aria-label={errors ? 'Révisions' : inRdv ? 'Questions du rendez-vous' : practice ? 'Entraînement du devoir' : `Test pour débloquer le chapitre ${test.targetNumber}`}>
      {/* Barre du haut : quitter + progression */}
      <div className="flex items-center gap-3 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3">
        <button type="button" onClick={requestClose} aria-label={inRdv ? 'Quitter les questions' : 'Quitter le test'} className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer">
          <X className="h-6 w-6" strokeWidth={2} />
        </button>
        <div className="h-1 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-blue-600 transition-[width] duration-300 dark:bg-blue-500"
            style={{ width: `${phase === 'intro' ? 0 : phase === 'result' ? 100 : ((idx + (answered ? 1 : 0)) / total) * 100}%` }}
          />
        </div>
        {phase === 'quiz' && <span className="text-[13px] tabular-nums text-slate-600 dark:text-slate-400">{idx + 1} / {total}</span>}
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-6">
        <div className="mx-auto w-full max-w-xl">
          {phase === 'intro' && (
            <div className="pt-4">
              <p className="flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.06em] text-slate-600 dark:text-slate-400">
                {practice ? <ClipboardList className="h-4 w-4" aria-hidden="true" /> : <Lock className="h-4 w-4" aria-hidden="true" />}
                {errors ? 'Déjà vu' : practice ? 'Devoir' : 'Test de déblocage'}
              </p>
              <h1 className="mt-2 text-[22px] font-bold text-slate-900 dark:text-white">
                {errors ? 'Révisions' : practice ? `Entraînement · ${test.targetTitle}` : `Débloquer le chapitre ${test.targetNumber}`}
              </h1>
              {!practice && <p className="mt-1 text-[15px] font-medium text-slate-800 dark:text-slate-200"><MathRenderer text={test.targetTitle} /></p>}
              <p className="mt-4 text-[14px] leading-relaxed text-slate-700 dark:text-slate-300">
                {errors
                  ? <>{total} question{total > 1 ? 's' : ''} de tes leçons, sans la fiche sous les yeux : tes erreurs d’abord, puis ce qu’il est temps de revoir pour ne pas l’oublier. Ce temps compte dans ta soirée de travail.</>
                  : practice
                  ? <>{total} questions comme au devoir, sur {coveredText}. Vise au moins <strong className="text-slate-900 dark:text-white">{test.passMark}</strong> bonnes réponses ({Math.round((test.passMark / total) * 100)} %).</>
                  : <>{total} questions sur {coveredText}. Réussis-en au moins <strong className="text-slate-900 dark:text-white">{test.passMark}</strong> ({Math.round((test.passMark / total) * 100)} %) pour l’ouvrir.</>}
              </p>
              {test.covered.length > 0 && <ul className="mt-4 divide-y divide-slate-100 rounded-lg border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                {test.covered.map((c) => (
                  <li key={c.number} className="flex gap-2 px-3.5 py-2.5 text-[14px] text-slate-800 dark:text-slate-200">
                    <span className="tabular-nums text-slate-500 dark:text-slate-400">{c.number}.</span>
                    <span className="min-w-0"><MathRenderer text={c.title} /></span>
                  </li>
                ))}
              </ul>}
            </div>
          )}

          {phase === 'quiz' && q && (
            <div className="pt-2">
              {questionLabels?.[idx] && (
                <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-slate-600 dark:text-slate-400">{questionLabels[idx]}</p>
              )}
              <div className="text-[16px] font-medium leading-relaxed text-slate-900 dark:text-white">
                <MathRenderer text={q.prompt} />
              </div>
              {q.visualSchema && <div className="mt-3"><VisualSchemaRenderer schema={q.visualSchema} /></div>}
              <div className="mt-4 grid gap-2.5">
                {(q.options || []).map((opt, i) => {
                  const good = answered && i === q.correctAnswerIndex;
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
                              : 'border-slate-300 text-slate-900 hover:border-blue-400 dark:border-slate-700 dark:text-slate-100 dark:hover:border-blue-400/60'
                      }`}
                    >
                      <MathRenderer text={opt} />
                    </button>
                  );
                })}
              </div>
              {answered && q.explanation && (
                <div className={`mt-4 rounded-lg border px-4 py-3 text-[14px] leading-relaxed text-slate-800 dark:text-slate-200 ${isRight ? 'border-emerald-300 bg-emerald-50/60 dark:border-emerald-800 dark:bg-emerald-500/10' : 'border-orange-300 bg-orange-50/60 dark:border-orange-800 dark:bg-orange-500/10'}`}>
                  <p className={`mb-1 font-semibold ${isRight ? 'text-emerald-800 dark:text-emerald-300' : 'text-orange-800 dark:text-orange-300'}`}>{isRight ? 'Bonne réponse.' : 'Réponse incorrecte.'}</p>
                  {/* Questions de calcul : l'erreur exacte que l'élève a faite, avant la correction */}
                  {!isRight && picked !== null && q.wrongWhy?.[picked] && (
                    <p className="mb-1.5"><strong className="font-semibold">Ton erreur :</strong> <MathRenderer text={q.wrongWhy[picked]!} /></p>
                  )}
                  <MathRenderer text={q.explanation} />
                </div>
              )}
            </div>
          )}

          {phase === 'result' && (
            <div className="pt-8 text-center">
              <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-slate-600 dark:text-slate-400">Résultat</p>
              <p className="mt-2 text-[40px] font-bold tabular-nums leading-none text-slate-900 dark:text-white">{correct}<span className="text-[22px] text-slate-500 dark:text-slate-400"> / {total}</span></p>
              {errors ? (
                <>
                  <h2 className={`mt-3 text-[20px] font-bold ${correct === total ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-900 dark:text-white'}`}>
                    {correct === total ? 'Tout juste' : `${total - correct} question${total - correct > 1 ? 's' : ''} à revoir`}
                  </h2>
                  {/* Expliqué simplement, sans nom de méthode (fondateur 2026-12-14) */}
                  <p className="mx-auto mt-1 max-w-sm text-[13.5px] text-slate-600 dark:text-slate-400">
                    {correct === total
                      ? 'Bien retenu. Ces questions reviendront dans quelques jours, pour vérifier que tu t’en souviens toujours.'
                      : 'Les questions ratées reviennent demain. Celles que tu as réussies reviendront dans quelques jours.'}
                  </p>
                </>
              ) : practice ? (
                <>
                  <h2 className={`mt-3 text-[20px] font-bold ${passed ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-900 dark:text-white'}`}>
                    {passed ? 'Prêt pour le devoir' : 'Pas encore prêt'}
                  </h2>
                  <p className="mx-auto mt-1 max-w-sm text-[13.5px] text-slate-600 dark:text-slate-400">
                    {passed
                      ? 'Continue ton plan de révision jusqu’au jour J pour garder ce niveau.'
                      : 'Suis ton plan de révision : les mini-leçons les plus fragiles d’abord, puis refais l’entraînement.'}
                  </p>
                </>
              ) : passed ? (
                <>
                  <h2 className="mt-3 flex items-center justify-center gap-2 text-[20px] font-bold text-emerald-700 dark:text-emerald-300">
                    <Unlock className="h-5 w-5" aria-hidden="true" /> Chapitre {test.targetNumber} débloqué
                  </h2>
                  <p className="mx-auto mt-1 max-w-sm text-[13.5px] text-slate-600 dark:text-slate-400">
                    +{correct} XP. Les chapitres sautés restent ouverts pour réviser quand tu veux.
                  </p>
                </>
              ) : (
                <>
                  <h2 className="mt-3 text-[20px] font-bold text-slate-900 dark:text-white">Test non réussi</h2>
                  <p className="mx-auto mt-1 max-w-sm text-[13.5px] text-slate-600 dark:text-slate-400">
                    Il fallait {test.passMark} bonnes réponses. Révise {coveredText} avec les mini-leçons, puis retente le test.
                  </p>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Bouton du bas */}
      <div className="border-t border-slate-200 px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] dark:border-slate-800">
        <div className="mx-auto w-full max-w-xl">
          {phase === 'intro' && (
            <button type="button" onClick={() => { startedAt.current = Date.now(); setPhase('quiz'); }} className="h-12 w-full rounded-lg bg-blue-600 text-[16px] font-semibold text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer">
              {errors ? 'Commencer' : 'Commencer le test'}
            </button>
          )}
          {phase === 'quiz' && (
            <button
              type="button"
              onClick={next}
              disabled={!answered}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-blue-600 text-[16px] font-semibold text-white hover:bg-blue-700 disabled:bg-slate-100 disabled:text-slate-500 dark:bg-blue-600 dark:hover:bg-blue-500 dark:disabled:bg-slate-800 dark:disabled:text-slate-500 cursor-pointer disabled:cursor-default"
            >
              {answered && isRight && <Check className="h-5 w-5" aria-hidden="true" />}
              {idx + 1 >= total && !inRdv ? 'Voir mon résultat' : 'Continuer'}
            </button>
          )}
          {phase === 'result' && (
            <button type="button" onClick={onClose} className="h-12 w-full rounded-lg bg-blue-600 text-[16px] font-semibold text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer">
              {errors ? 'Terminer' : practice ? 'Retour au devoir' : passed ? 'Voir le chapitre' : 'Retour aux chapitres'}
            </button>
          )}
        </div>
      </div>

      {phase === 'quiz' && q && (
        <KonanCalculatorDrawer
          questionContext={{
            allowCalculator: q.allowCalculator,
            subjectId: subjectKey ? subjectKey.split(':')[0] : undefined,
            subCategory: subjectKey && subjectKey.includes(':') ? subjectKey.split(':')[1] : undefined,
            subjectName: questionLabels?.[idx] || test.targetTitle,
            chapterTitle: test.targetTitle,
            prompt: q.prompt,
            options: q.options,
          }}
        />
      )}

      {confirmQuit && (
        <div className="fixed inset-0 z-[95] flex items-end justify-center bg-slate-950/50 p-4 sm:items-center" role="dialog" aria-modal="true" aria-labelledby="unlock-quit">
          <div className="w-full max-w-sm space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="space-y-1">
              <h3 id="unlock-quit" className="text-[18px] font-bold text-slate-900 dark:text-white">{inRdv ? 'Quitter les questions ?' : 'Quitter le test ?'}</h3>
              <p className="text-[14px] text-slate-700 dark:text-slate-300">
                {inRdv ? 'Tes réponses sont gardées. Tu referas une nouvelle série.' : errors ? 'Tes réponses déjà données sont gardées. Le reste t’attendra dans « Révisions ».' : practice ? 'Tu pourras refaire l’entraînement plus tard.' : 'Le chapitre restera verrouillé. Tu pourras retenter le test plus tard.'}
              </p>
            </div>
            <div className="grid gap-2">
              <button type="button" onClick={() => setConfirmQuit(false)} className="h-12 w-full rounded-lg bg-blue-600 font-semibold text-white hover:bg-blue-700 cursor-pointer">
                {inRdv ? 'Continuer les questions' : 'Continuer le test'}
              </button>
              <button type="button" onClick={onClose} className="h-12 w-full rounded-lg border border-slate-300 font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer">
                Quitter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>,
    document.body,
  );
};
