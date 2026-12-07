import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, ClipboardList, Crown, Lock, Unlock, X } from 'lucide-react';
import type { UnlockTest } from '../../lib/curriculum/unlockTest';
import { MathRenderer, VisualSchemaRenderer } from '../../components/common/MathRenderer';
import { KonanMascot } from '../../components/common/KonanMascot';
import { soundFX } from '../../lib/audioEffects';
import { reportStudyAnswer, startStudyActivity } from '../../lib/studyChrono';
import { MASTERY_GOLD, MASTERY_GOLD_DARK, MASTERY_GOLD_INK } from '../../lib/curriculum/chapterMastery';

const sfx = (fn: () => void) => { try { fn(); } catch { /* son indisponible */ } };

interface Props {
  test: UnlockTest;
  color: string;
  onClose: () => void;
  /** Test réussi : ouvrir le chapitre (score et durée pour le serveur). */
  onPassed?: (result: { correct: number; total: number; seconds: number }) => void;
  /** Fin du test, réussi ou non (score gardé pour la maîtrise d'une mini-leçon). */
  onFinished?: (result: { correct: number; total: number; seconds: number }) => void;
  /**
   * « practice » : entraînement d'un devoir (rien à débloquer, pas d'XP).
   * « mastery » : maîtrise d'une mini-leçon finie (30 questions difficiles, 80 %) ; toutes celles
   * du chapitre maîtrisées → chapitre en or.
   */
  variant?: 'unlock' | 'practice' | 'mastery';
  /** Matière (clé de carte) : le temps passé compte dans ses statistiques. */
  subjectKey?: string;
}

/**
 * KONAN V2 (lot C) : test de déblocage plein écran. Une question à la fois, correction immédiate,
 * réussite à 80 %. Lisible en mode jour et en mode nuit.
 */
export const UnlockTestView: React.FC<Props> = ({ test, color, onClose, onPassed, onFinished, variant = 'unlock', subjectKey }) => {
  const practice = variant === 'practice';
  const mastery = variant === 'mastery';
  const [phase, setPhase] = useState<'intro' | 'quiz' | 'result'>('intro');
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
    if (phase !== 'result' || reported.current) return;
    reported.current = true;
    const result = { correct, total, seconds: Math.round((Date.now() - startedAt.current) / 1000) };
    onFinished?.(result);
    if (!passed) return;
    sfx(() => soundFX.playVictoryJingle());
    onPassed?.(result);
  }, [phase, passed, correct, total, onPassed, onFinished]);

  // Chrono discret (statistiques + suggestion de pause) pendant les questions
  useEffect(() => (phase === 'quiz' ? startStudyActivity('unlock-test', undefined, subjectKey) : undefined), [phase, subjectKey]);

  const choose = (i: number) => {
    if (answered) return;
    setPicked(i);
    reportStudyAnswer(i === q.correctAnswerIndex);
    if (i === q.correctAnswerIndex) {
      setCorrect((n) => n + 1);
      sfx(() => soundFX.playCorrect());
    } else {
      sfx(() => soundFX.playWrong());
    }
  };

  const next = () => {
    sfx(() => soundFX.playClick());
    if (idx + 1 >= total) {
      setPhase('result');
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
    <div className="fixed inset-0 z-[90] flex flex-col bg-white dark:bg-[#0B1120]" role="dialog" aria-modal="true" aria-label={practice ? 'Entraînement du devoir' : mastery ? 'Maîtrise de la mini-leçon' : `Test pour débloquer le chapitre ${test.targetNumber}`}>
      {/* Barre du haut : quitter + progression */}
      <div className="flex items-center gap-3 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3">
        <button type="button" onClick={requestClose} aria-label="Quitter le test" className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer">
          <X className="h-6 w-6" />
        </button>
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${phase === 'intro' ? 0 : phase === 'result' ? 100 : ((idx + (answered ? 1 : 0)) / total) * 100}%`, backgroundColor: color }}
          />
        </div>
        {phase === 'quiz' && <span className="text-[13px] font-extrabold tabular-nums text-slate-600 dark:text-slate-300">{idx + 1}/{total}</span>}
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-6">
        <div className="mx-auto w-full max-w-xl">
          {phase === 'intro' && (
            <div className="pt-6 text-center">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full" style={mastery ? { backgroundColor: MASTERY_GOLD, color: MASTERY_GOLD_INK } : { backgroundColor: `${color}1A`, color }}>
                {practice ? <ClipboardList className="h-7 w-7" /> : mastery ? <Crown className="h-7 w-7" /> : <Lock className="h-7 w-7" />}
              </span>
              <h1 className="mt-4 text-[21px] font-extrabold text-slate-900 dark:text-white">
                {practice ? `Entraînement · ${test.targetTitle}` : mastery ? 'Maîtriser la mini-leçon' : `Débloquer le chapitre ${test.targetNumber}`}
              </h1>
              {!practice && <p className="mx-auto mt-1 max-w-sm text-[14px] font-semibold text-slate-700 dark:text-slate-200"><MathRenderer text={test.targetTitle} /></p>}
              <p className="mx-auto mt-4 max-w-sm text-[13.5px] leading-snug text-slate-600 dark:text-slate-400">
                {mastery
                  ? <>{total} questions difficiles, sans leçon ni indice. Réussis-en au moins <strong className="text-slate-900 dark:text-white">{test.passMark}</strong> ({Math.round((test.passMark / total) * 100)} %) pour maîtriser cette mini-leçon. Maîtrise toutes celles du chapitre : il passera en or.</>
                  : practice
                  ? <>{total} questions comme au devoir, sur {coveredText}. Vise au moins <strong className="text-slate-900 dark:text-white">{test.passMark}</strong> bonnes réponses ({Math.round((test.passMark / total) * 100)} %).</>
                  : <>{total} questions sur {coveredText}. Réussis-en au moins <strong className="text-slate-900 dark:text-white">{test.passMark}</strong> ({Math.round((test.passMark / total) * 100)} %) pour l’ouvrir.</>}
              </p>
              {!mastery && <ul className="mx-auto mt-4 max-w-sm space-y-1.5 text-left">
                {test.covered.map((c) => (
                  <li key={c.number} className="flex gap-2 rounded-xl bg-slate-50 px-3 py-2 text-[13px] font-semibold text-slate-700 dark:bg-slate-800/60 dark:text-slate-200">
                    <span className="tabular-nums text-slate-500 dark:text-slate-400">{c.number}.</span>
                    <span className="min-w-0"><MathRenderer text={c.title} /></span>
                  </li>
                ))}
              </ul>}
            </div>
          )}

          {phase === 'quiz' && q && (
            <div className="pt-2">
              <div className="text-[16px] font-bold leading-relaxed text-slate-900 dark:text-white">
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
                      className={`w-full rounded-2xl border-2 px-4 py-3 text-left text-[14.5px] font-semibold transition-colors cursor-pointer disabled:cursor-default ${
                        good
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-100'
                          : bad
                            ? 'border-red-500 bg-red-50 text-red-900 dark:bg-red-500/15 dark:text-red-100'
                            : answered
                              ? 'border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-500'
                              : 'border-slate-200 text-slate-800 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <MathRenderer text={opt} />
                    </button>
                  );
                })}
              </div>
              {answered && q.explanation && (
                <div className={`mt-4 rounded-2xl px-4 py-3 text-[13.5px] leading-relaxed ${isRight ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-500/10 dark:text-emerald-100' : 'bg-red-50 text-red-900 dark:bg-red-500/10 dark:text-red-100'}`}>
                  <p className="mb-1 font-extrabold">{isRight ? 'Bonne réponse !' : 'Pas tout à fait.'}</p>
                  <MathRenderer text={q.explanation} />
                </div>
              )}
            </div>
          )}

          {phase === 'result' && (
            <div className="pt-6 text-center">
              <div className="flex justify-center"><KonanMascot pose={passed ? 'jump' : 'sad'} size={130} /></div>
              <p className="mt-3 text-[40px] font-black tabular-nums leading-none text-slate-900 dark:text-white">{correct}<span className="text-[22px] text-slate-500 dark:text-slate-400"> / {total}</span></p>
              {mastery ? (
                passed ? (
                  <>
                    <h2 className="mt-3 flex items-center justify-center gap-2 text-[20px] font-extrabold text-yellow-700 dark:text-yellow-300">
                      <Crown className="h-5 w-5" /> Mini-leçon maîtrisée !
                    </h2>
                    <p className="mx-auto mt-1 max-w-sm text-[13.5px] text-slate-600 dark:text-slate-400">Maîtrise toutes les mini-leçons du chapitre pour le faire passer en or.</p>
                  </>
                ) : (
                  <>
                    <h2 className="mt-3 text-[20px] font-extrabold text-slate-900 dark:text-white">Pas encore…</h2>
                    <p className="mx-auto mt-1 max-w-sm text-[13.5px] text-slate-600 dark:text-slate-400">
                      Il fallait {test.passMark} bonnes réponses. Refais la mini-leçon, puis retente la maîtrise.
                    </p>
                  </>
                )
              ) : practice ? (
                <>
                  <h2 className={`mt-3 text-[20px] font-extrabold ${passed ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-900 dark:text-white'}`}>
                    {passed ? 'Prêt pour le devoir !' : 'Encore un effort'}
                  </h2>
                  <p className="mx-auto mt-1 max-w-sm text-[13.5px] text-slate-600 dark:text-slate-400">
                    {passed
                      ? 'Continue ton plan de révision jusqu’au jour J pour garder ce niveau.'
                      : 'Suis ton plan de révision : les mini-leçons les plus fragiles d’abord, puis refais l’entraînement.'}
                  </p>
                </>
              ) : passed ? (
                <>
                  <h2 className="mt-3 flex items-center justify-center gap-2 text-[20px] font-extrabold text-emerald-700 dark:text-emerald-300">
                    <Unlock className="h-5 w-5" /> Chapitre {test.targetNumber} débloqué !
                  </h2>
                  <p className="mx-auto mt-1 max-w-sm text-[13.5px] text-slate-600 dark:text-slate-400">
                    +{correct} XP. Les chapitres sautés restent ouverts pour réviser quand tu veux.
                  </p>
                </>
              ) : (
                <>
                  <h2 className="mt-3 text-[20px] font-extrabold text-slate-900 dark:text-white">Pas encore…</h2>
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
            <button
              type="button"
              onClick={() => { sfx(() => soundFX.playClick()); startedAt.current = Date.now(); setPhase('quiz'); }}
              className={`w-full rounded-2xl py-3.5 text-[15px] font-black uppercase tracking-wide cursor-pointer ${mastery ? 'konan-btn-3d' : 'text-white'}`}
              style={mastery ? { backgroundColor: MASTERY_GOLD, color: MASTERY_GOLD_INK, ['--btn-shadow' as string]: MASTERY_GOLD_DARK } : { backgroundColor: color }}
            >
              {mastery ? 'Commencer la maîtrise' : 'Commencer le test'}
            </button>
          )}
          {phase === 'quiz' && (
            <button
              type="button"
              onClick={next}
              disabled={!answered}
              className="flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-[15px] font-black uppercase tracking-wide text-white disabled:bg-slate-200 disabled:text-slate-500 dark:disabled:bg-slate-800 dark:disabled:text-slate-500 cursor-pointer disabled:cursor-default"
              style={answered ? { backgroundColor: isRight ? '#16A34A' : '#DC2626' } : undefined}
            >
              {answered && isRight && <Check className="h-5 w-5" strokeWidth={3} />}
              {idx + 1 >= total ? 'Voir mon résultat' : 'Continuer'}
            </button>
          )}
          {phase === 'result' && (
            <button type="button" onClick={onClose} className="w-full rounded-2xl py-3.5 text-[15px] font-black uppercase tracking-wide text-white cursor-pointer" style={{ backgroundColor: passed ? '#16A34A' : color }}>
              {practice ? 'Retour au devoir' : mastery ? 'Retour au chapitre' : passed ? 'Voir le chapitre' : 'Retour aux chapitres'}
            </button>
          )}
        </div>
      </div>

      {confirmQuit && (
        <div className="fixed inset-0 z-[95] flex items-end justify-center bg-slate-950/50 p-4 sm:items-center" role="dialog" aria-modal="true" aria-labelledby="unlock-quit">
          <div className="w-full max-w-sm space-y-4 rounded-3xl border border-slate-200 bg-white p-5 text-center shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex justify-center"><KonanMascot pose="sad" size={110} /></div>
            <div className="space-y-1">
              <h3 id="unlock-quit" className="text-lg font-black text-slate-900 dark:text-white">Tu veux vraiment abandonner ?</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {practice ? 'Tu pourras refaire l’entraînement plus tard.' : mastery ? 'Cette maîtrise ne sera pas comptée. Tu pourras la retenter plus tard.' : 'Le chapitre restera verrouillé. Tu pourras retenter le test plus tard.'}
              </p>
            </div>
            <div className="grid gap-2">
              <button type="button" onClick={() => setConfirmQuit(false)} className="w-full rounded-2xl bg-blue-600 py-3 font-black uppercase tracking-wide text-white shadow-[0_4px_0_#1E40AF] hover:bg-blue-700 cursor-pointer">
                Continuer le test
              </button>
              <button type="button" onClick={onClose} className="w-full rounded-2xl bg-red-600 py-3 font-black uppercase tracking-wide text-white shadow-[0_4px_0_#991B1B] hover:bg-red-700 cursor-pointer">
                Abandonner
              </button>
            </div>
          </div>
        </div>
      )}
    </div>,
    document.body,
  );
};
