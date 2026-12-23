/**
 * Lecteur d'explication animée : enchaîne les scènes comme une vidéo (sous-titres + voix de KONAN enregistrée),
 * s'arrête quand l'élève doit manipuler ou répondre à une question, et laisse revenir en arrière.
 * Pas d'icône son à l'écran (règle : les sons se règlent dans Paramètres) : la voix est un réglage en propriété.
 */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import type { ExplainerDef } from './types';
import { audioPath, playLine, sceneLines, stopAudio } from './audio';
import { ExplainerQuizCard } from './ExplainerQuizCard';
import { KonanMascot } from '../../components/common/KonanMascot';

interface Props<S> {
  def: ExplainerDef<S>;
  /** Voix de KONAN (réglage Paramètres → Sons). Sans voix : sous-titres et temps de lecture. */
  voice?: boolean;
  /** Aperçu : ouvre directement cette scène, figée. */
  stillScene?: number;
  /** Démarre sans attendre l'appui (aperçu). */
  autoStart?: boolean;
  onDone?: () => void;
}

const readingMs = (text: string) => Math.max(2600, 900 + text.replace(/\*\*/g, '').length * 55);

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

export function ExplainerPlayer<S>({ def, voice = true, stillScene, autoStart, onDone }: Props<S>) {
  const still = stillScene !== undefined;
  const [started, setStarted] = useState(still || !!autoStart);
  const [index, setIndex] = useState(stillScene ?? 0);
  const [playing, setPlaying] = useState(!still);
  const [ended, setEnded] = useState(false);
  const [interactionDone, setInteractionDone] = useState(false);
  const [quizAnswered, setQuizAnswered] = useState(false);
  const timers = useRef<number[]>([]);
  const stopLine = useRef<() => void>(() => {});

  const scene = def.scenes[index];
  const last = index === def.scenes.length - 1;

  const clearAll = useCallback(() => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
    stopLine.current();
    stopLine.current = () => {};
  }, []);

  const goTo = useCallback(
    (i: number) => {
      clearAll();
      setEnded(false);
      setInteractionDone(false);
      setQuizAnswered(false);
      setIndex(Math.max(0, Math.min(def.scenes.length - 1, i)));
    },
    [clearAll, def.scenes.length],
  );

  const advance = useCallback(() => {
    if (last) {
      clearAll();
      setEnded(true);
      setPlaying(false);
    } else goTo(index + 1);
  }, [clearAll, goTo, index, last]);

  // Déroulé d'une scène : phrase dite (ou temps de lecture), action de l'élève si la scène en demande une,
  // puis passage à la suivante. Les questions, elles, attendent « Continuer ».
  const spokenRef = useRef(false);
  const sceneStartRef = useRef(0);
  const interactionRef = useRef(false);
  const advanceRef = useRef(advance);
  const sceneRef = useRef(scene);
  useEffect(() => {
    advanceRef.current = advance;
    sceneRef.current = scene;
  });
  const scheduledRef = useRef(false);
  const tryAdvance = useCallback(() => {
    const sc = sceneRef.current;
    if (!spokenRef.current || scheduledRef.current || sc.quiz) return;
    if (sc.interactive && !interactionRef.current) return;
    scheduledRef.current = true;
    const minMs = Math.max(sc.minMs ?? 0, 2200);
    const wait = Math.max(0, minMs - (Date.now() - sceneStartRef.current)) + (sc.interactive ? 1100 : 600);
    timers.current.push(window.setTimeout(() => advanceRef.current(), wait));
  }, []);

  const say = useCallback(
    (key: 'main' | 'explain', onEnd: () => void) => {
      const sc = sceneRef.current;
      const lines = sceneLines(sc);
      const line = key === 'main' ? lines.main : lines.explain;
      if (!line) return onEnd();
      stopLine.current();
      if (!voice) {
        const t = window.setTimeout(onEnd, readingMs(line.text));
        timers.current.push(t);
        stopLine.current = () => clearTimeout(t);
        return;
      }
      stopLine.current = playLine(audioPath(def.id, line), readingMs(line.text), onEnd);
    },
    [def.id, voice],
  );

  useEffect(() => {
    if (!started || !playing || still || ended) return;
    spokenRef.current = false;
    scheduledRef.current = false;
    sceneStartRef.current = Date.now();
    say('main', () => {
      spokenRef.current = true;
      tryAdvance();
    });
    return clearAll;
  }, [started, playing, still, ended, index, say, tryAdvance, clearAll]);

  useEffect(() => {
    interactionRef.current = interactionDone;
    if (interactionDone && playing) tryAdvance();
  }, [interactionDone, playing, tryAdvance]);

  useEffect(() => () => stopAudio(), []);

  const start = () => {
    setStarted(true);
    setPlaying(true);
  };

  const togglePlay = () => {
    if (ended) return;
    if (playing) {
      clearAll();
      setPlaying(false);
    } else setPlaying(true);
  };

  const replay = () => {
    setPlaying(true);
    goTo(0);
  };

  const onQuizAnswered = () => {
    setQuizAnswered(true);
    // KONAN dit l'explication de la correction.
    say('explain', () => {});
  };

  const Stage = def.Stage;
  const quiz = scene.quiz;

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#0e1626]">
      {/* En-tête */}
      <div className="flex items-center gap-2.5 px-4 pb-2 pt-3.5">
        <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-blue-700 dark:bg-blue-500/15 dark:text-sky-300">
          Explication animée
        </span>
        <span className="ml-auto text-xs font-semibold tabular-nums text-slate-500 dark:text-slate-400">
          {index + 1} / {def.scenes.length}
        </span>
      </div>
      <div className="px-4 pb-3">
        <h3 className="text-[17px] font-extrabold leading-snug text-slate-900 dark:text-white">{def.title}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-300">{def.question}</p>
      </div>

      {/* Scène dessinée */}
      <div className="relative px-3">
        <Stage
          state={scene.state}
          sceneIndex={index}
          interactive={!!scene.interactive && started && !ended}
          onInteractiveDone={() => setInteractionDone(true)}
          still={still}
        />
        {!started && (
          <button
            type="button"
            onClick={start}
            className="absolute inset-x-3 top-0 flex aspect-[4/3] flex-col items-center justify-center gap-3 rounded-2xl bg-slate-950/55 text-white backdrop-blur-[2px] transition hover:bg-slate-950/45"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-blue-700 shadow-xl">
              <Play className="ml-1 h-8 w-8" fill="currentColor" />
            </span>
            <span className="text-base font-bold">Lancer l'explication</span>
          </button>
        )}
        {ended && (
          <div className="absolute inset-x-3 top-0 flex aspect-[4/3] flex-col items-center justify-center gap-3 rounded-2xl bg-slate-950/60 text-white backdrop-blur-[2px]">
            <KonanMascot pose="jump" size={72} />
            <div className="flex gap-2">
              <button type="button" onClick={replay} className="flex items-center gap-1.5 rounded-xl bg-white/15 px-4 py-2.5 text-sm font-bold hover:bg-white/25">
                <RotateCcw className="h-4 w-4" /> Revoir
              </button>
              {onDone && (
                <button type="button" onClick={onDone} className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold hover:bg-blue-500">
                  Continuer la leçon
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Sous-titre ou question */}
      <div className="px-4 pt-3">
        {quiz && (
          <p className="mb-1.5 text-[11px] font-extrabold uppercase tracking-wide text-blue-700 dark:text-sky-300">
            {quiz.kind === 'match' ? 'Relie' : 'Petite question'}
          </p>
        )}
        <div className="flex min-h-[80px] items-start gap-3">
          <div className="shrink-0 pt-0.5">
            <KonanMascot pose={quiz ? (quizAnswered ? 'done' : 'notes') : scene.interactive ? 'notes' : 'idle'} size={42} still />
          </div>
          <p key={index} className={`explainer-sub leading-relaxed text-slate-800 dark:text-slate-100 ${quiz ? 'text-[16px] font-bold' : 'text-[15px]'}`}>
            <Rich text={scene.text} />
          </p>
        </div>
        {quiz && started && (
          <div className="pb-1 pt-1">
            <ExplainerQuizCard key={index} quiz={quiz} onAnswered={onQuizAnswered} onContinue={advance} />
          </div>
        )}
      </div>

      {/* Commandes */}
      <div className="px-4 pb-4 pt-3">
        <div className="mb-3 flex gap-1">
          {def.scenes.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Scène ${i + 1}`}
              onClick={() => started && goTo(i)}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                s.quiz ? (i < index ? 'bg-amber-500' : i === index ? 'bg-amber-400' : 'bg-amber-200 dark:bg-amber-500/30') : i < index ? 'bg-blue-600' : i === index ? 'bg-blue-400' : 'bg-slate-200 dark:bg-slate-700'
              }`}
            />
          ))}
        </div>
        <div className="flex items-center justify-center gap-3">
          <button type="button" onClick={() => goTo(index - 1)} disabled={!started || index === 0} aria-label="Scène précédente" className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 disabled:opacity-30 dark:border-slate-700 dark:text-slate-200">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={started ? togglePlay : start} disabled={ended} aria-label={playing ? 'Pause' : 'Lecture'} className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white shadow-md disabled:opacity-40">
            {started && playing ? <Pause className="h-5 w-5" fill="currentColor" /> : <Play className="ml-0.5 h-5 w-5" fill="currentColor" />}
          </button>
          <button
            type="button"
            onClick={() => (last ? advance() : goTo(index + 1))}
            disabled={!started || ended || (!!quiz && !quizAnswered)}
            aria-label="Scène suivante"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 disabled:opacity-30 dark:border-slate-700 dark:text-slate-200"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
      <style>{`.explainer-sub{animation:explainer-sub-in .45s ease-out both}@keyframes explainer-sub-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}
