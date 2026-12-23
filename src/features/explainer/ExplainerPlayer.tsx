/**
 * Lecteur d'explication animée, en plein écran dans la mini-leçon (fondateur, 2026-12-23) :
 * - pas d'étiquette, pas de barre de progression (l'appli a déjà la sienne en haut), pas de pause ni d'avance ;
 * - chaque partie se joue (animation + voix), puis un grand bouton jaune « Continuer » apparaît : l'élève avance
 *   à son rythme ;
 * - une question monte du bas de l'écran ; après la réponse, « Continuer » la fait redescendre et la suite reprend ;
 * - la voix parle seulement pendant le cours, jamais pendant les questions.
 */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { ExplainerDef } from './types';
import { audioPath, playLine, sceneLine, stopAudio } from './audio';
import { ExplainerQuizCard } from './ExplainerQuizCard';
import { KonanMascot } from '../../components/common/KonanMascot';

interface Props<S> {
  def: ExplainerDef<S>;
  /** Voix de KONAN (réglage Paramètres → Sons). Sans voix : temps de lecture du sous-titre. */
  voice?: boolean;
  /** Aperçu : ouvre directement cette scène, figée. */
  stillScene?: number;
  /** Démarre sans attendre l'appui (dans la leçon, l'élève a déjà touché l'écran pour entrer). */
  autoStart?: boolean;
  onDone?: () => void;
}

const readingMs = (text: string) => Math.max(2200, 700 + text.replace(/\*\*/g, '').length * 50);

/** **mot** → mot mis en valeur. */
function Rich({ text }: { text: string }) {
  const parts = text.split('**');
  return (
    <>
      {parts.map((p, i) =>
        i % 2 ? (
          <strong key={i} className="font-bold text-blue-700 dark:text-sky-300">{p}</strong>
        ) : (
          <React.Fragment key={i}>{p}</React.Fragment>
        ),
      )}
    </>
  );
}

/** Grand bouton jaune, celui qui fait avancer l'explication. */
function BigYellowButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="explainer-pop w-full rounded-2xl border-b-4 border-amber-500 bg-amber-400 py-4 text-[16px] font-extrabold uppercase tracking-wide text-slate-900 shadow-md transition active:translate-y-[2px] active:border-b-2"
    >
      {label}
    </button>
  );
}

export function ExplainerPlayer<S>({ def, voice = true, stillScene, autoStart, onDone }: Props<S>) {
  const still = stillScene !== undefined;
  const [started, setStarted] = useState(still || !!autoStart);
  const [index, setIndex] = useState(stillScene ?? 0);
  const [spoken, setSpoken] = useState(still);
  const [interactionDone, setInteractionDone] = useState(false);
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [sheetLeaving, setSheetLeaving] = useState(false);
  const timers = useRef<number[]>([]);
  const stopLine = useRef<() => void>(() => {});

  const scene = def.scenes[index];
  const last = index === def.scenes.length - 1;
  const quiz = scene.quiz;

  const clearAll = useCallback(() => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
    stopLine.current();
    stopLine.current = () => {};
  }, []);

  // Une partie : la voix dit la phrase (ou temps de lecture), en laissant à l'animation le temps de se jouer.
  useEffect(() => {
    if (!started || still) return;
    const sc = def.scenes[index];
    const line = sceneLine(sc);
    const startedAt = Date.now();
    const finish = () => {
      const wait = Math.max(0, Math.max(sc.minMs ?? 0, 1800) - (Date.now() - startedAt));
      timers.current.push(window.setTimeout(() => setSpoken(true), wait));
    };
    if (!line) {
      // Question : pas de voix ; la feuille monte tout de suite.
      timers.current.push(window.setTimeout(() => setSpoken(true), 0));
    } else if (voice) {
      stopLine.current = playLine(audioPath(def.id, line), readingMs(line.text), finish);
    } else {
      timers.current.push(window.setTimeout(finish, readingMs(line.text)));
    }
    return clearAll;
  }, [started, still, index, def, voice, clearAll]);

  useEffect(() => () => stopAudio(), []);

  const goNext = useCallback(() => {
    clearAll();
    if (last) {
      onDone?.();
      return;
    }
    setSpoken(false);
    setInteractionDone(false);
    setQuizAnswered(false);
    setSheetLeaving(false);
    setIndex((i) => i + 1);
  }, [clearAll, last, onDone]);

  const onContinue = () => {
    if (quiz) {
      // La question redescend, puis la suite reprend.
      setSheetLeaving(true);
      timers.current.push(window.setTimeout(goNext, 320));
    } else goNext();
  };

  const canContinue = started && spoken && !quiz && (!scene.interactive || interactionDone);
  const Stage = def.Stage;

  return (
    <div className="relative flex h-full min-h-0 flex-col overflow-hidden bg-white dark:bg-[#0B1120]">
      <div className="px-4 pb-2 pt-2">
        <h3 className="text-[17px] font-extrabold leading-snug text-slate-900 dark:text-white">{def.title}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-300">{def.question}</p>
      </div>

      {/* Animation */}
      <div className="px-3">
        <Stage
          state={scene.state}
          sceneIndex={index}
          interactive={!!scene.interactive && started}
          onInteractiveDone={() => setInteractionDone(true)}
          still={still}
        />
      </div>

      {/* Ce que dit KONAN */}
      {!quiz && (
        <div className="flex min-h-0 flex-1 items-start gap-3 overflow-y-auto px-4 pt-4">
          <div className="shrink-0 pt-0.5">
            <KonanMascot pose={scene.interactive ? 'notes' : 'idle'} size={44} still />
          </div>
          <p key={index} className="explainer-sub text-[16px] leading-relaxed text-slate-800 dark:text-slate-100">
            <Rich text={scene.text} />
          </p>
        </div>
      )}
      {quiz && <div className="flex-1" />}

      {/* Bas d'écran : le grand bouton jaune */}
      <div className="px-4 pb-5 pt-3">
        <div className="h-[60px]">
          {!started && <BigYellowButton label="Commencer" onClick={() => setStarted(true)} />}
          {canContinue && <BigYellowButton label="Continuer" onClick={onContinue} />}
        </div>
      </div>

      {/* Question : monte du bas de l'écran */}
      {quiz && started && spoken && (
        <div className="absolute inset-0 z-10 flex flex-col justify-end">
          <div className={`absolute inset-0 bg-slate-950/25 ${sheetLeaving ? 'explainer-fade-out' : 'explainer-fade-in'}`} />
          <div
            key={index}
            className={`relative max-h-[78%] overflow-y-auto rounded-t-[28px] bg-white px-4 pb-5 pt-4 shadow-[0_-12px_40px_rgba(2,6,23,0.25)] dark:bg-[#111a2e] ${sheetLeaving ? 'explainer-sheet-out' : 'explainer-sheet-in'}`}
          >
            <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-slate-200 dark:bg-slate-700" />
            <p className="mb-1.5 text-[11px] font-extrabold uppercase tracking-wide text-amber-600 dark:text-amber-400">
              {quiz.kind === 'match' ? 'Relie' : 'Petite question'}
            </p>
            <div className="mb-3 flex items-start gap-3">
              <div className="shrink-0">
                <KonanMascot pose={quizAnswered ? 'done' : 'notes'} size={40} still />
              </div>
              <p className="text-[16px] font-bold leading-relaxed text-slate-900 dark:text-white">
                <Rich text={scene.text} />
              </p>
            </div>
            <ExplainerQuizCard key={index} quiz={quiz} onAnswered={() => setQuizAnswered(true)} />
            {quizAnswered && (
              <div className="mt-4">
                <BigYellowButton label="Continuer" onClick={onContinue} />
              </div>
            )}
          </div>
        </div>
      )}

      <style>{`
        .explainer-sub{animation:explainer-sub-in .45s ease-out both}
        @keyframes explainer-sub-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
        .explainer-pop{animation:explainer-pop .35s cubic-bezier(.3,1.5,.5,1) both}
        @keyframes explainer-pop{from{opacity:0;transform:translateY(14px) scale(.96)}to{opacity:1;transform:none}}
        .explainer-sheet-in{animation:explainer-sheet-in .45s cubic-bezier(.2,.9,.3,1.05) both}
        @keyframes explainer-sheet-in{from{transform:translateY(100%)}to{transform:none}}
        .explainer-sheet-out{animation:explainer-sheet-out .32s ease-in both}
        @keyframes explainer-sheet-out{from{transform:none}to{transform:translateY(105%)}}
        .explainer-fade-in{animation:explainer-fade .3s ease-out both}
        .explainer-fade-out{animation:explainer-fade-out .32s ease-in both}
        @keyframes explainer-fade-out{from{opacity:1}to{opacity:0}}
        @keyframes explainer-fade{from{opacity:0}to{opacity:1}}
      `}</style>
    </div>
  );
}
