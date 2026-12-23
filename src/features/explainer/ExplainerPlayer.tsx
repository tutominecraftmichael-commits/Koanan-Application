/**
 * Lecteur d'explication animée (fondateur, 2026-12-23) :
 * - VRAI plein écran : l'animation prend tout le téléphone ou tout l'ordinateur (API plein écran quand le
 *   navigateur la permet, sinon le lecteur couvre toute la page) ; le décor déborde du dessin jusqu'aux bords ;
 * - téléphone en hauteur : le dessin en haut, les sous-titres dessous ; en largeur (et sur ordinateur) : le dessin
 *   remplit l'écran et les sous-titres passent par-dessus, comme au cinéma ;
 * - sous-titres qui s'écrivent pendant que la voix parle, mots importants en couleur avec particules bleues ;
 * - pas de barre de progression, pas de pause ni d'avance : à la fin de chaque partie, un grand bouton jaune
 *   « Continuer » ; un bouton « Revenir » rejoue la partie (ou la précédente) si l'élève n'a pas compris ;
 * - une question monte du bas de l'écran ; après la réponse, « Continuer » la fait redescendre ;
 * - la voix parle seulement pendant le cours, jamais pendant les questions.
 */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw, X } from 'lucide-react';
import type { ExplainerDef } from './types';
import { audioPath, playLine, sceneLine, stopAudio, type LineHandle } from './audio';
import { ExplainerQuizCard } from './ExplainerQuizCard';
import { Subtitles } from './Subtitles';
import { KonanMascot } from '../../components/common/KonanMascot';

interface Props<S> {
  def: ExplainerDef<S>;
  /** Voix de KONAN (réglage Paramètres → Sons). Sans voix : temps de lecture du sous-titre. */
  voice?: boolean;
  /** Aperçu : ouvre directement cette scène, figée. */
  stillScene?: number;
  /** Aperçu : commence (en vrai, pas figé) à cette scène. */
  startAt?: number;
  /** Démarre sans attendre l'appui (dans la leçon, l'élève a déjà touché l'écran pour entrer). */
  autoStart?: boolean;
  onDone?: () => void;
  /** Croix en haut à droite (quitter l'explication). Sans elle, pas de croix. */
  onClose?: () => void;
}

const readingMs = (text: string) => Math.max(2200, 700 + text.replace(/\*\*/g, '').length * 55);
/** « Revenir » rejoue la partie en cours si elle a commencé depuis plus longtemps que ça, sinon la précédente. */
const RESTART_AFTER_MS = 4000;

/** **mot** → mot mis en valeur (énoncé des questions). */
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
      className="explainer-pop w-full rounded-2xl border-b-4 border-amber-500 bg-amber-400 py-4 text-[16px] font-extrabold uppercase tracking-wide text-slate-900 shadow-[0_8px_24px_rgba(251,191,36,0.35)] transition active:translate-y-[2px] active:border-b-2"
    >
      {label}
    </button>
  );
}

function RoundButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex h-11 items-center gap-1.5 rounded-full bg-slate-950/50 px-3.5 text-sm font-bold text-white ring-1 ring-white/15 backdrop-blur-md transition active:scale-95"
    >
      {children}
    </button>
  );
}

type FsElement = HTMLElement & { webkitRequestFullscreen?: () => void };
type FsDocument = Document & { webkitFullscreenElement?: Element; webkitExitFullscreen?: () => void };

function enterFullscreen(node: HTMLElement | null) {
  const el = node as FsElement | null;
  const doc = document as FsDocument;
  if (!el || doc.fullscreenElement || doc.webkitFullscreenElement) return;
  try {
    if (el.requestFullscreen) el.requestFullscreen({ navigationUI: 'hide' }).catch(() => {});
    else el.webkitRequestFullscreen?.();
  } catch {
    /* navigateur sans plein écran (iPhone) : le lecteur couvre déjà toute la page */
  }
}

function leaveFullscreen() {
  const doc = document as FsDocument;
  try {
    if (doc.fullscreenElement) doc.exitFullscreen().catch(() => {});
    else if (doc.webkitFullscreenElement) doc.webkitExitFullscreen?.();
  } catch {
    /* rien à faire */
  }
}

export function ExplainerPlayer<S>({ def, voice = true, stillScene, startAt, autoStart, onDone, onClose }: Props<S>) {
  const still = stillScene !== undefined;
  const [started, setStarted] = useState(still || !!autoStart);
  const [index, setIndex] = useState(stillScene ?? startAt ?? 0);
  /** Change à chaque lecture d'une partie (même rejouée) : relance la voix et les sous-titres. */
  const [playId, setPlayId] = useState(0);
  const [spoken, setSpoken] = useState(still);
  const [interactionDone, setInteractionDone] = useState(false);
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [sheetLeaving, setSheetLeaving] = useState(false);
  const [controlsHost, setControlsHost] = useState<HTMLDivElement | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const line = useRef<LineHandle | null>(null);
  const playStartedAt = useRef(0);
  /** Manipulations déjà faites : si l'élève revient dessus, il n'a pas à les refaire. */
  const interactionsDone = useRef(new Set<number>());

  const scene = def.scenes[index];
  const last = index === def.scenes.length - 1;
  const quiz = scene.quiz;

  const clearAll = useCallback(() => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
    line.current?.stop();
    line.current = null;
  }, []);

  // Une partie : la voix dit la phrase (ou temps de lecture), en laissant à l'animation le temps de se jouer.
  useEffect(() => {
    if (!started || still) return;
    const sc = def.scenes[index];
    const spokenLine = sceneLine(sc);
    playStartedAt.current = Date.now();
    if (!spokenLine) {
      // Question : pas de voix ; la feuille monte tout de suite.
      timers.current.push(window.setTimeout(() => setSpoken(true), 0));
      return clearAll;
    }
    const startedAt = Date.now();
    line.current = playLine(voice ? audioPath(def.id, spokenLine) : null, readingMs(spokenLine.text), () => {
      const wait = Math.max(0, Math.max(sc.minMs ?? 0, 1800) - (Date.now() - startedAt));
      timers.current.push(window.setTimeout(() => setSpoken(true), wait));
    });
    return clearAll;
  }, [started, still, index, playId, def, voice, clearAll]);

  useEffect(
    () => () => {
      stopAudio();
      leaveFullscreen();
    },
    [],
  );

  // Dans la leçon, l'appui qui ouvre l'explication autorise le plein écran.
  useEffect(() => {
    if (autoStart && !still) enterFullscreen(rootRef.current);
  }, [autoStart, still]);

  const getProgress = useCallback(() => (still ? 1 : (line.current?.progress() ?? 0)), [still]);

  const jumpTo = useCallback(
    (target: number) => {
      clearAll();
      setSpoken(false);
      setInteractionDone(interactionsDone.current.has(target));
      setQuizAnswered(false);
      setSheetLeaving(false);
      setIndex(target);
      setPlayId((p) => p + 1);
    },
    [clearAll],
  );

  const goNext = useCallback(() => {
    if (last) {
      clearAll();
      leaveFullscreen();
      onDone?.();
      return;
    }
    jumpTo(index + 1);
  }, [clearAll, index, jumpTo, last, onDone]);

  /** Revenir : rejoue la partie en cours, ou la partie d'explication d'avant (on ne repose pas les questions). */
  const goBack = () => {
    const elapsed = Date.now() - playStartedAt.current;
    let target = index;
    if (quiz || elapsed < RESTART_AFTER_MS) {
      for (let i = index - 1; i >= 0; i--) {
        if (!def.scenes[i].quiz) {
          target = i;
          break;
        }
      }
    }
    if (target === index && quiz) return;
    if (quiz) {
      setSheetLeaving(true);
      timers.current.push(window.setTimeout(() => jumpTo(target), 320));
    } else jumpTo(target);
  };

  const onContinue = () => {
    if (quiz) {
      // La question redescend, puis la suite reprend.
      setSheetLeaving(true);
      timers.current.push(window.setTimeout(goNext, 320));
    } else goNext();
  };

  const start = () => {
    enterFullscreen(rootRef.current);
    setStarted(true);
  };

  const close = () => {
    clearAll();
    leaveFullscreen();
    onClose?.();
  };

  const canContinue = started && spoken && !quiz && (!scene.interactive || interactionDone);
  const Stage = def.Stage;
  const spokenText = !quiz ? scene.text : '';

  return (
    <div ref={rootRef} className="keep-dark fixed inset-0 z-[80] select-none overflow-hidden bg-[#10284A] text-white">
      <div className="absolute inset-0 flex flex-col landscape:block">
        {/* Le dessin : il remplit l'écran ; le décor déborde jusqu'aux bords. */}
        <div className={`relative min-h-0 flex-1 portrait:mt-[calc(env(safe-area-inset-top)_+_64px)] landscape:absolute landscape:inset-0 ${scene.interactive && started ? 'landscape:right-[340px]' : ''}`}>
          <Stage
            state={scene.state}
            sceneIndex={index}
            interactive={!!scene.interactive && started}
            onInteractiveDone={() => {
              interactionsDone.current.add(index);
              setInteractionDone(true);
            }}
            still={still}
            fill
            controlsHost={controlsHost}
          />
        </div>
        {/* léger assombrissement des bords, comme une image de film */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,transparent_55%,rgba(2,6,23,0.45)_100%)]" />

        {/* Bas de l'écran : manipulation, sous-titres, grand bouton jaune */}
        <div className="relative z-10 px-4 pb-[calc(env(safe-area-inset-bottom)_+_16px)] pt-2 landscape:absolute landscape:inset-x-0 landscape:bottom-0 landscape:bg-gradient-to-t landscape:from-slate-950/85 landscape:via-slate-950/45 landscape:to-transparent landscape:pt-14">
          <div ref={setControlsHost} className="mx-auto mb-3 w-full max-w-md empty:hidden landscape:fixed landscape:right-4 landscape:top-1/2 landscape:mb-0 landscape:w-[310px] landscape:-translate-y-1/2" />
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-3 landscape:flex-row landscape:items-end landscape:gap-5">
            <div className="flex min-h-[84px] flex-1 items-end justify-center landscape:min-h-[60px]">
              {started && spokenText && <Subtitles text={spokenText} getProgress={getProgress} playKey={`${index}-${playId}`} />}
            </div>
            <div className="h-[60px] shrink-0 landscape:w-60">{canContinue && <BigYellowButton label="Continuer" onClick={onContinue} />}</div>
          </div>
        </div>
      </div>

      {/* En haut : revenir en arrière, quitter */}
      {started && (
        <div className="absolute inset-x-0 top-0 z-40 flex items-center justify-between px-3 pt-[calc(env(safe-area-inset-top)_+_12px)]">
          <RoundButton label="Revenir en arrière" onClick={goBack}>
            <RotateCcw className="h-[18px] w-[18px]" strokeWidth={2.6} />
            <span>Revenir</span>
          </RoundButton>
          {onClose && (
            <RoundButton label="Quitter l'explication" onClick={close}>
              <X className="h-5 w-5" strokeWidth={2.6} />
            </RoundButton>
          )}
        </div>
      )}

      {/* Avant de commencer (aperçu) : le titre, et le bouton qui lance le plein écran et le son */}
      {!started && (
        <div className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-slate-950/60 px-6 text-center backdrop-blur-sm">
          <KonanMascot pose="idle" size={88} still />
          <h3 className="mt-4 text-2xl font-extrabold">{def.title}</h3>
          <p className="mt-1 text-base text-white/80">{def.question}</p>
          <div className="mt-8 w-full max-w-sm">
            <BigYellowButton label="Commencer" onClick={start} />
          </div>
        </div>
      )}

      {/* Question : monte du bas de l'écran */}
      {quiz && started && spoken && (
        <div className="absolute inset-0 z-30 flex flex-col justify-end">
          <div className={`absolute inset-0 bg-slate-950/45 ${sheetLeaving ? 'explainer-fade-out' : 'explainer-fade-in'}`} />
          <div
            key={`${index}-${playId}`}
            className={`relative mx-auto max-h-[80%] w-full max-w-xl overflow-y-auto rounded-t-[28px] bg-white px-4 pb-[calc(env(safe-area-inset-bottom)_+_20px)] pt-4 text-slate-900 shadow-[0_-12px_40px_rgba(2,6,23,0.35)] dark:bg-[#111a2e] dark:text-white ${sheetLeaving ? 'explainer-sheet-out' : 'explainer-sheet-in'}`}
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
            <ExplainerQuizCard key={`${index}-${playId}`} quiz={quiz} onAnswered={() => setQuizAnswered(true)} />
            {quizAnswered && (
              <div className="mt-4">
                <BigYellowButton label="Continuer" onClick={onContinue} />
              </div>
            )}
          </div>
        </div>
      )}

      <style>{`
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
