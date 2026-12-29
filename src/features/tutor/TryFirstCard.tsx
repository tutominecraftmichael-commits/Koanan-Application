// ============================================================================
// « Essaie d'abord » (fondateur, 2026-12-29) : l'élève cherche AVANT de lire la règle.
// Une petite question toute simple ; un toucher suffit. Juste ou faux, on lui explique et la fiche s'ouvre.
// Aucun XP, aucune erreur comptée, rien dans la mémoire des révisions : c'est seulement pour réfléchir.
// ============================================================================
import { useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import type { StepTryFirst } from '../../lib/curriculum/types';
import { shuffleExerciseOptions } from '../../lib/curriculum/optionShuffle';
import { MathRenderer } from '../../components/common/MathRenderer';
import { soundFX } from '../../lib/audioEffects';
import { KonanSays } from './lessonUi';

interface Props {
  /** Fixe l'ordre des réponses. */
  id: string;
  question: StepTryFirst;
  /** Téléphone couché : KONAN plus petit. */
  small?: boolean;
  onDone: () => void;
}

export function TryFirstCard({ id, question, small = false, onDone }: Props) {
  const [picked, setPicked] = useState<number | null>(null);
  const shown = useMemo(
    () => shuffleExerciseOptions({ id, type: 'mcq', prompt: question.prompt, options: question.options, correctAnswerIndex: question.correctAnswerIndex, explanation: question.reveal }),
    [id, question],
  );
  const answered = picked !== null;
  const found = picked === shown.correctAnswerIndex;

  const choose = (i: number) => {
    if (answered) return;
    setPicked(i);
    try { if (i === shown.correctAnswerIndex) soundFX.playCheckmarkPop(); else soundFX.playTap(); } catch { /* le son ne bloque jamais la leçon */ }
  };

  return (
    <section aria-label="Essaie d’abord" className="space-y-4 duo:grid duo:grid-cols-2 duo:items-start duo:gap-x-6 duo:space-y-0">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className="rounded-full bg-blue-600 px-3 py-1 font-display text-[12px] font-black uppercase tracking-[0.06em] text-white">Essaie d’abord</span>
          <span className="text-[13px] font-semibold text-slate-600 dark:text-slate-300">Tu peux te tromper, ça ne compte pas.</span>
        </div>
        <KonanSays pose={answered ? (found ? 'done' : 'encourage') : 'notes'} size={small ? 50 : 76} react={answered ? (found ? 'hop' : 'nod') : null} reactKey={String(picked)}>
          <p className="text-[17px] font-semibold leading-relaxed text-slate-900 dark:text-white flat:text-[15.5px] flat:leading-snug">
            <MathRenderer text={question.prompt} />
          </p>
        </KonanSays>
      </div>

      <div className="space-y-4 flat:space-y-2.5">
        <div role="radiogroup" aria-label="Réponses" className="grid gap-2.5 flat:gap-2">
          {shown.options!.map((opt, i) => {
            const isRight = answered && i === shown.correctAnswerIndex;
            const isMine = i === picked;
            return (
              <button
                key={i}
                type="button"
                role="radio"
                aria-checked={isMine}
                disabled={answered}
                onClick={() => choose(i)}
                className={`flex min-h-[54px] w-full items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left text-[15.5px] cursor-pointer disabled:cursor-default select-none touch-manipulation flat:min-h-[42px] flat:py-1 ${
                  isRight ? 'k-tile-ok font-semibold' : isMine ? 'k-tile-sel font-semibold' : answered ? 'k-tile k-tile-off' : 'k-tile'
                }`}
              >
                <span className="pointer-events-none min-w-0 leading-snug"><MathRenderer text={opt} /></span>
                {isRight && <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />}
              </button>
            );
          })}
        </div>

        {answered && (
          <>
            <div role="status" className="rounded-2xl border-2 border-blue-200 bg-blue-50 px-4 py-3 text-[15px] leading-relaxed text-blue-950 dark:border-blue-400/30 dark:bg-blue-500/10 dark:text-blue-50 flat:py-2 flat:text-[14px] flat:leading-snug">
              <p className="font-display text-[16px] font-extrabold">{found ? 'Bien vu !' : 'Tu as cherché, c’est ce qui compte.'}</p>
              <MathRenderer text={question.reveal} />
            </div>
            <button type="button" onClick={() => { try { soundFX.playClick(); } catch { /* idem */ } onDone(); }} className="k-btn select-none">
              Voir la fiche
            </button>
          </>
        )}
      </div>
    </section>
  );
}
