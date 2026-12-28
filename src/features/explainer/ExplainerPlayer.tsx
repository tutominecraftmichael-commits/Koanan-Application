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
 * - la voix parle seulement pendant le cours, jamais pendant les questions ;
 * - la calculatrice KONAN (languette à gauche, ou glisser vers la droite), comme dans la mini-leçon, pour faire
 *   les calculs (fondateur 2026-12-27 : « la calculatrice n'est pas disponible dans le mode animation »).
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Maximize2, Minimize2, RotateCcw } from 'lucide-react';
import type { ExplainerDef, ExplainerScene } from './types';
import { audioPath, loadTimings, playLine, preloadVoices, sceneLine, stopAudio, type LineHandle, type VoiceTimings } from './audio';
import { ExplainerQuizCard } from './ExplainerQuizCard';
import { Subtitles } from './Subtitles';
import { KonanMascot } from '../../components/common/KonanMascot';
import { KonanCalculatorDrawer, shouldShowCalculator, type CalculatorQuestionContext } from '../../components/konan-calculator';
import { soundFX } from '../../lib/audioEffects';
import { COMBO_MIN, isComboCheer, LessonFxStyles, LessonProgressBar } from '../tutor/lessonFx';
import { buzz } from '../tutor/lessonFxHooks';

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
  /** Fin de l'explication, avec le score : questions réussies du premier coup sur le nombre de questions. */
  onDone?: (result: ExplainerResult) => void;
  /** Matière de la leçon (pour la calculatrice). Sans elle (aperçu) : déduite de l'identifiant de l'explication. */
  calculator?: ExplainerCalcSubject;
}

/** Matière, comme pour la calculatrice de la mini-leçon. */
export type ExplainerCalcSubject = Pick<CalculatorQuestionContext, 'subjectId' | 'subCategory' | 'subjectName' | 'chapterTitle'>;

/** « terminale_c_physique_l08… » → physique-chimie (volet physique), « …_svt_… » → SVT… */
function subjectFromId(id: string): ExplainerCalcSubject {
  const m = /_(physique|chimie|maths|svt)_/.exec(id);
  if (!m) return {};
  if (m[1] === 'physique' || m[1] === 'chimie') return { subjectId: 'physique_chimie', subCategory: m[1] };
  return { subjectId: m[1] };
}

/** Ce que la calculatrice lit d'une partie : son texte (ou l'énoncé de la question) et les propositions. */
function sceneCalcText(sc: ExplainerScene<unknown>): Pick<CalculatorQuestionContext, 'prompt' | 'options'> {
  const q = sc.quiz;
  const text = q?.kind === 'fill' ? `${sc.text}\n${q.sentence}` : sc.text;
  const options = q?.kind === 'mcq' ? q.options : q?.kind === 'fill' ? q.bank : q?.kind === 'match' ? q.pairs.flat() : null;
  return { prompt: text.replace(/\*\*/g, ''), options };
}

export interface ExplainerResult {
  firstTry: number;
  total: number;
  /** Toutes les erreurs (rattrapage compris, chaque liaison fausse de « Relier ») : 1 XP chacune. */
  mistakes?: number;
  /** Meilleure série de bonnes réponses d'affilée. */
  bestStreak?: number;
}
// Pas de croix (fondateur, 2026-12-23) : elle faisait sauter l'explication et ramenait à l'ancien écran de la
// leçon. En haut à droite, un seul bouton : sortir du plein écran (ou y revenir). L'explication continue.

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

/**
 * Passe en plein écran. Rend false si l'écran y était déjà (la séance est souvent déjà en plein écran : on ne
 * doit alors pas en sortir à la fin de l'explication) ou si le navigateur ne sait pas faire.
 */
function enterFullscreen(node: HTMLElement | null): boolean {
  const el = node as FsElement | null;
  const doc = document as FsDocument;
  if (!el || doc.fullscreenElement || doc.webkitFullscreenElement) return false;
  try {
    if (el.requestFullscreen) {
      el.requestFullscreen({ navigationUI: 'hide' }).catch(() => {});
      return true;
    }
    if (el.webkitRequestFullscreen) {
      el.webkitRequestFullscreen();
      return true;
    }
  } catch {
    /* navigateur sans plein écran (iPhone) : le lecteur couvre déjà toute la page */
  }
  return false;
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

const fullscreenSupported = () => {
  const doc = document as FsDocument & { webkitFullscreenEnabled?: boolean };
  return !!(doc.fullscreenEnabled || doc.webkitFullscreenEnabled);
};
const isFullscreenNow = () => {
  const doc = document as FsDocument;
  return !!(doc.fullscreenElement || doc.webkitFullscreenElement);
};

export function ExplainerPlayer<S>({ def, voice = true, stillScene, startAt, autoStart, onDone, calculator }: Props<S>) {
  const still = stillScene !== undefined;
  const [started, setStarted] = useState(still || !!autoStart);
  /**
   * Ordre de passage des parties : d'abord le scénario ; les questions ratées y sont remises (rattrapage) avant le
   * « relier » final. pos = place dans cet ordre.
   */
  const [order, setOrder] = useState<number[]>(() => def.scenes.map((_, i) => i));
  const [pos, setPos] = useState(stillScene ?? startAt ?? 0);
  /** Change à chaque lecture d'une partie (même rejouée) : relance la voix et les sous-titres. */
  const [playId, setPlayId] = useState(0);
  const [spoken, setSpoken] = useState(still);
  const [interactionDone, setInteractionDone] = useState(false);
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [sheetLeaving, setSheetLeaving] = useState(false);
  const [controlsHost, setControlsHost] = useState<HTMLDivElement | null>(null);
  /** Le lecteur lui-même : la calculatrice s'y affiche (visible aussi en plein écran). */
  const [rootEl, setRootEl] = useState<HTMLDivElement | null>(null);
  /** Moments des mots de la phrase en cours (pour des sous-titres pile avec la voix). */
  const [timings, setTimings] = useState<{ src: string; data: VoiceTimings | null } | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const line = useRef<LineHandle | null>(null);
  const playStartedAt = useRef(0);
  /** Manipulations déjà faites : si l'élève revient dessus, il n'a pas à les refaire. */
  const interactionsDone = useRef(new Set<number>());
  /** Questions ratées, à reposer en rattrapage. */
  const missed = useRef<number[]>([]);
  /** Premier essai de chaque question (scène → juste ou non) : c'est le score de la mini-leçon. */
  const firstTries = useRef(new Map<number, boolean>());
  /**
   * Mêmes animations que la mini-leçon : badge « COMBO ×3 » et barre dorée dès 3 bonnes réponses d'affilée
   * (fondateur 2026-12-26, à la place des éclairs), vibrations (plus de badge « −1 XP » dans la correction).
   */
  const [streak, setStreak] = useState(0);
  const mistakesRef = useRef(0);
  const bestStreakRef = useRef(0);

  const index = order[pos] ?? 0;
  const scene = def.scenes[index];
  const quiz = scene.quiz;

  /**
   * Calculatrice : même règle que dans la mini-leçon (physique-chimie et maths toujours ; ailleurs, s'il y a un
   * vrai calcul), décidée une fois pour toute l'explication pour que la languette ne disparaisse pas d'une partie
   * à l'autre. « Voir l'énoncé » montre le texte de la partie en cours (ou la question).
   */
  const calcSubjectId = calculator?.subjectId;
  const calcSubCategory = calculator?.subCategory;
  const calcSubjectName = calculator?.subjectName;
  const calcChapterTitle = calculator?.chapterTitle;
  const calcSubject = useMemo<ExplainerCalcSubject>(
    () =>
      calcSubjectId || calcSubCategory || calcSubjectName
        ? { subjectId: calcSubjectId, subCategory: calcSubCategory, subjectName: calcSubjectName, chapterTitle: calcChapterTitle }
        : subjectFromId(def.id),
    [calcSubjectId, calcSubCategory, calcSubjectName, calcChapterTitle, def.id],
  );
  const calcAvailable = useMemo(
    () => def.scenes.some((sc) => shouldShowCalculator({ ...calcSubject, ...sceneCalcText(sc as ExplainerScene<unknown>) })),
    [def, calcSubject],
  );
  const calcContext = useMemo<CalculatorQuestionContext>(
    () => ({ ...calcSubject, ...sceneCalcText(scene as ExplainerScene<unknown>), allowCalculator: calcAvailable }),
    [calcSubject, scene, calcAvailable],
  );
  /** Cette question a déjà été posée plus tôt : c'est un rattrapage. */
  const isRetry = order.indexOf(index) < pos;

  const clearAll = useCallback(() => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
    line.current?.stop();
    line.current = null;
  }, []);

  // Dès l'ouverture : toutes les voix de la leçon sont téléchargées (pas de coupure, et gardées pour le hors ligne).
  useEffect(() => {
    if (voice && !still) preloadVoices(def);
  }, [def, voice, still]);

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
    const src = voice ? audioPath(def.id, spokenLine) : null;
    if (src) loadTimings(src).then((data) => setTimings({ src, data }));
    line.current = playLine(src, readingMs(spokenLine.text), () => {
      const wait = Math.max(0, Math.max(sc.minMs ?? 0, 1800) - (Date.now() - startedAt));
      timers.current.push(window.setTimeout(() => setSpoken(true), wait));
    });
    return clearAll;
  }, [started, still, index, pos, playId, def, voice, clearAll]);

  /** Le plein écran a été demandé par le lecteur (sinon, on n'en sort pas : c'est celui de la séance). */
  const ownFullscreen = useRef(false);
  const goFullscreen = useCallback(() => {
    if (enterFullscreen(rootRef.current)) ownFullscreen.current = true;
  }, []);
  const quitFullscreen = useCallback(() => {
    if (!ownFullscreen.current) return;
    ownFullscreen.current = false;
    leaveFullscreen();
  }, []);

  useEffect(
    () => () => {
      stopAudio();
      quitFullscreen();
    },
    [quitFullscreen],
  );

  // Dans la leçon, l'appui qui ouvre l'explication autorise le plein écran.
  useEffect(() => {
    if (autoStart && !still) goFullscreen();
  }, [autoStart, still, goFullscreen]);

  const getProgress = useCallback(() => (still ? 1 : (line.current?.progress() ?? 0)), [still]);
  const getTime = useCallback(() => (still ? null : (line.current?.audioTime() ?? null)), [still]);
  const spokenNow = !scene.quiz ? sceneLine(scene) : null;
  const currentSrc = voice && spokenNow ? audioPath(def.id, spokenNow) : null;
  const lineTimings = timings && timings.src === currentSrc ? timings.data : null;

  /** Va à la place targetPos de l'ordre (éventuellement un nouvel ordre, avec des parties ajoutées). */
  const jumpTo = useCallback(
    (targetPos: number, newOrder?: number[]) => {
      const ord = newOrder ?? order;
      clearAll();
      setSpoken(false);
      setInteractionDone(interactionsDone.current.has(ord[targetPos]));
      setQuizAnswered(false);
      setSheetLeaving(false);
      if (newOrder) setOrder(newOrder);
      setPos(targetPos);
      setPlayId((p) => p + 1);
    },
    [clearAll, order],
  );

  const goNext = useCallback(() => {
    let ord = order;
    const next = pos + 1;
    // Rattrapage : les questions ratées reviennent juste avant le « relier » final (ou à la fin s'il n'y en a pas).
    if (missed.current.length) {
      const finalIdx = def.scenes.length - 1;
      const finalIsMatch = def.scenes[finalIdx].quiz?.kind === 'match';
      const beforeFinal = next < ord.length && finalIsMatch && ord[next] === finalIdx && ord.indexOf(finalIdx) === next;
      if (next >= ord.length || beforeFinal) {
        ord = [...ord.slice(0, next), ...missed.current, ...ord.slice(next)];
        missed.current = [];
      }
    }
    if (next >= ord.length) {
      clearAll();
      quitFullscreen();
      const results = [...firstTries.current.values()];
      onDone?.({ firstTry: results.filter(Boolean).length, total: results.length, mistakes: mistakesRef.current, bestStreak: bestStreakRef.current });
      return;
    }
    jumpTo(next, ord === order ? undefined : ord);
  }, [clearAll, def, jumpTo, onDone, order, pos, quitFullscreen]);

  /** Une erreur : comptée pour le bilan, la série retombe, le téléphone vibre. */
  const countMistake = () => {
    mistakesRef.current += 1;
    buzz([80, 50, 80]);
    try { soundFX.playWrong(); } catch { /* idem */ }
  };
  const onMatchMistake = () => {
    setStreak(0);
    countMistake();
  };

  /** Réponse à une question : une erreur (hors « relier » et hors rattrapage) la remet en rattrapage. */
  const onAnswered = (correct: boolean) => {
    setQuizAnswered(true);
    // Le score ne retient que le premier essai (ni le rattrapage, ni une question rejouée avec « Revenir »).
    if (!firstTries.current.has(index)) firstTries.current.set(index, correct);
    if (!correct && quiz && quiz.kind !== 'match' && !isRetry && !missed.current.includes(index)) missed.current.push(index);
    if (correct) {
      const next = streak + 1;
      const comboStart = next === COMBO_MIN;
      const cheer = isComboCheer(next);
      setStreak(next);
      bestStreakRef.current = Math.max(bestStreakRef.current, next);
      buzz(cheer ? [90, 50, 90, 50, 220] : comboStart ? [60, 40, 90] : next >= COMBO_MIN ? [50, 40, 60] : 45);
      try {
        soundFX.playCorrectCombo(next);
        if (comboStart || cheer) window.setTimeout(() => { try { soundFX.playStreakIgniteChime(); } catch { /* idem */ } }, 120);
      } catch {
        /* le son ne bloque jamais la question */
      }
    } else if (quiz?.kind === 'match') {
      // « Relier » fini après des liaisons fausses : chacune a déjà retiré 1 XP (onMatchMistake)
      setStreak(0);
    } else {
      setStreak(0);
      countMistake();
    }
  };

  /** La partie d'explication juste avant la scène i (null s'il n'y en a pas). */
  const teachingBefore = (i: number): number | null => {
    for (let k = i - 1; k >= 0; k--) if (!def.scenes[k].quiz) return k;
    return null;
  };

  /**
   * Revenir : rejoue la partie en cours, ou la partie d'explication d'avant (on ne repose pas les questions).
   * Pendant un rattrapage : rejoue l'explication qui allait avec cette question, puis la question revient.
   */
  const goBack = () => {
    const leaveSheet = (fn: () => void) => {
      if (!quiz) return fn();
      setSheetLeaving(true);
      timers.current.push(window.setTimeout(fn, 320));
    };
    if (isRetry) {
      const s = teachingBefore(index);
      if (s === null) return;
      leaveSheet(() => jumpTo(pos, [...order.slice(0, pos), s, ...order.slice(pos)]));
      return;
    }
    const elapsed = Date.now() - playStartedAt.current;
    let target = pos;
    if (quiz || elapsed < RESTART_AFTER_MS) {
      for (let p = pos - 1; p >= 0; p--) {
        if (!def.scenes[order[p]].quiz) {
          target = p;
          break;
        }
      }
    }
    if (target === pos && quiz) return;
    leaveSheet(() => jumpTo(target));
  };

  const onContinue = () => {
    if (quiz) {
      // La question redescend, puis la suite reprend.
      setSheetLeaving(true);
      timers.current.push(window.setTimeout(goNext, 320));
    } else goNext();
  };

  const start = () => {
    goFullscreen();
    setStarted(true);
  };

  /** Plein écran ou non (l'élève peut en sortir avec le bouton, avec Échap, ou par le système). */
  const [fullscreen, setFullscreen] = useState(isFullscreenNow);
  useEffect(() => {
    const sync = () => setFullscreen(isFullscreenNow());
    document.addEventListener('fullscreenchange', sync);
    document.addEventListener('webkitfullscreenchange', sync);
    return () => {
      document.removeEventListener('fullscreenchange', sync);
      document.removeEventListener('webkitfullscreenchange', sync);
    };
  }, []);
  const toggleFullscreen = () => {
    if (isFullscreenNow()) {
      ownFullscreen.current = false;
      leaveFullscreen();
    } else goFullscreen();
  };

  const canContinue = started && spoken && !quiz && (!scene.interactive || interactionDone);
  const Stage = def.Stage;
  const spokenText = !quiz ? scene.text : '';
  const setRoot = useCallback((el: HTMLDivElement | null) => {
    rootRef.current = el;
    setRootEl(el);
  }, []);

  return (
    <div ref={setRoot} className="keep-dark fixed inset-0 z-[80] select-none overflow-hidden bg-[#10284A] text-white">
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
          {/* Téléphone debout : un voile sombre derrière les sous-titres blancs (illisibles sur un décor clair) */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-10 bottom-0 -z-10 bg-gradient-to-t from-slate-950/90 via-slate-950/75 via-70% to-transparent landscape:hidden" />
          <div ref={setControlsHost} className="mx-auto mb-3 w-full max-w-md empty:hidden landscape:fixed landscape:right-4 landscape:top-1/2 landscape:mb-0 landscape:w-[310px] landscape:-translate-y-1/2" />
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-3 landscape:flex-row landscape:items-end landscape:gap-5">
            <div className="flex min-h-[84px] flex-1 items-end justify-center landscape:min-h-[60px]">
              {started && spokenText && <Subtitles text={spokenText} getProgress={getProgress} getTime={getTime} timings={lineTimings} playKey={`${index}-${playId}`} />}
            </div>
            <div className="h-[60px] shrink-0 landscape:w-60">{canContinue && <BigYellowButton label="Continuer" onClick={onContinue} />}</div>
          </div>
        </div>
      </div>

      {/* En haut : revenir en arrière ; sortir du plein écran (ou y revenir) */}
      {started && (
        <div className="absolute inset-x-0 top-0 z-40 flex items-center justify-between px-3 pt-[calc(env(safe-area-inset-top)_+_12px)]">
          <RoundButton label="Revenir en arrière" onClick={goBack}>
            <RotateCcw className="h-[18px] w-[18px]" strokeWidth={2.6} />
            <span>Revenir</span>
          </RoundButton>
          {/* Barre de la mini-leçon : dorée avec le badge « COMBO ×N » dès 3 bonnes réponses d'affilée */}
          {!still && (
            // Écran couché : le titre du dessin est à cette hauteur, la barre ne revient que pendant les questions
            <div className={`mx-3 flex min-w-0 flex-1 items-center gap-2 ${quiz ? '' : 'landscape:invisible'}`}>
              <LessonProgressBar onDark done={pos + (quiz && quizAnswered ? 1 : 0)} total={order.length} combo={streak} />
            </div>
          )}
          {!still && fullscreenSupported() && (
            <RoundButton label={fullscreen ? 'Quitter le plein écran' : 'Plein écran'} onClick={toggleFullscreen}>
              {fullscreen ? <Minimize2 className="h-5 w-5" strokeWidth={2.6} /> : <Maximize2 className="h-5 w-5" strokeWidth={2.6} />}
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
            key={`${pos}-${playId}`}
            className={`relative mx-auto max-h-[80%] w-full max-w-xl overflow-y-auto rounded-t-[28px] bg-white px-4 pb-[calc(env(safe-area-inset-bottom)_+_20px)] pt-4 text-slate-900 shadow-[0_-12px_40px_rgba(2,6,23,0.35)] dark:bg-[#111a2e] dark:text-white ${sheetLeaving ? 'explainer-sheet-out' : 'explainer-sheet-in'}`}
          >
            <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-slate-200 dark:bg-slate-700" />
            <p className="mb-1.5 text-[11px] font-extrabold uppercase tracking-wide text-amber-600 dark:text-amber-400">
              {isRetry ? 'Rattrapage · on reprend celle-là' : quiz.kind === 'match' ? 'Relie' : 'Petite question'}
            </p>
            <div className="mb-3 flex items-start gap-3">
              <div className="shrink-0">
                <KonanMascot pose={quizAnswered ? 'done' : 'notes'} size={40} still />
              </div>
              <p className="text-[16px] font-bold leading-relaxed text-slate-900 dark:text-white">
                <Rich text={scene.text} />
              </p>
            </div>
            <ExplainerQuizCard key={`${pos}-${playId}`} quiz={quiz} onAnswered={onAnswered} onMistake={onMatchMistake} reshuffle={isRetry} />
            {quizAnswered && (
              <div className="mt-4">
                <BigYellowButton label="Continuer" onClick={onContinue} />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Calculatrice KONAN, dans le lecteur (donc visible en plein écran), par-dessus le dessin et les questions */}
      {started && !still && rootEl && <KonanCalculatorDrawer questionContext={calcContext} portalContainer={rootEl} tabTopClass="top-[42%] portrait:top-[calc(env(safe-area-inset-top)_+_94px)]" />}

      <LessonFxStyles />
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
        .explainer-sub{animation:explainer-sub-in .4s ease-out both}
        @keyframes explainer-sub-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
      `}</style>
    </div>
  );
}
