import React, { useState, useEffect } from 'react';
import { POMODORO_BREAK_MIN, pomodoroPlan } from '../../lib/pomodoro';
import type { Subject, StudySession, StudyLog } from '../../types';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { Textarea } from '../../components/ui/FormControls';
import { generateId } from '../../lib/utils';
import confetti from 'canvas-confetti';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  CheckCircle2, 
  Sparkles, 
  Volume2, 
  VolumeX, 
  ArrowLeft, 
  Star, 
  FileText,
  BookOpen
} from 'lucide-react';

export interface FocusModeProps {
  session: StudySession | null;
  subjects: Subject[];
  onCompleteSession: (sessionId: string, log: StudyLog) => void;
  onExit: () => void;
  backLabel?: string;
  /** XP gagnés en validant la séance à la fin du chronomètre (affichés sur l'écran de fin). */
  xpReward?: number;
  /** Méthode de la séance : en Pomodoro, le chrono s'arrête toutes les 25 min pour une pause de 5 min */
  pacingMethod?: string;
}

export const FocusMode: React.FC<FocusModeProps> = ({
  session,
  subjects,
  onCompleteSession,
  onExit,
  backLabel,
  xpReward,
  pacingMethod,
}) => {
  const currentSubject = session
    ? subjects.find(s => s.id === session.subjectId)
    : subjects[0];

  const initialDurationMinutes = session?.durationMinutes || 45;
  // Pomodoro (2026-12-01) : 75 min = 25 travail + 5 pause + 25 + 5 + 15 ; le chrono compte le TRAVAIL seulement
  const pomo = pacingMethod === 'pomodoro' ? pomodoroPlan(initialDurationMinutes) : null;
  const totalSeconds = (pomo ? pomo.workMinutes : initialDurationMinutes) * 60;
  const [breakEndsAt, setBreakEndsAt] = useState<number | null>(null);
  const [breaksDone, setBreaksDone] = useState<number>(0);
  const [, setBreakTick] = useState<number>(0);
  const [secondsRemaining, setSecondsRemaining] = useState(totalSeconds);
  const [isActive, setIsActive] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [reflectionNotes, setReflectionNotes] = useState('');
  const [satisfactionRating, setSatisfactionRating] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [completedObjectives, setCompletedObjectives] = useState<number[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [chapterName, setChapterName] = useState<string>(() => {
    if (!session?.title) return '';
    const clean = session.title.trim();
    if (clean.toLowerCase().startsWith('session') || clean.toLowerCase().startsWith('révision')) return '';
    return clean;
  });
  const [isEditingChapter, setIsEditingChapter] = useState<boolean>(() => {
    if (!session?.title) return true;
    const clean = session.title.trim().toLowerCase();
    return clean.startsWith('session') || clean.startsWith('révision') || clean.length === 0;
  });

  const playCompletionChime = () => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      const playTone = (freq: number, delay: number, dur: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
        gain.gain.setValueAtTime(0.2, ctx.currentTime + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + delay);
        osc.stop(ctx.currentTime + delay + dur);
      };

      playTone(523.25, 0, 0.3);
      playTone(659.25, 0.2, 0.3);
      playTone(783.99, 0.4, 0.4);
      playTone(1046.50, 0.6, 0.8);
    } catch (e) {
      console.warn('Audio context unavailable', e);
    }
  };

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (isActive && secondsRemaining > 0) {
      interval = setInterval(() => {
        setSecondsRemaining(prev => prev - 1);
      }, 1000);
    } else if (secondsRemaining === 0 && isActive) {
      setIsActive(false);
      setIsFinished(true);
      playCompletionChime();
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, secondsRemaining]);

  // Pause Pomodoro : à chaque bloc de 25 min de travail, le chrono s'arrête 5 min (pause obligatoire)
  useEffect(() => {
    if (!pomo || !isActive || breakEndsAt !== null) return;
    const next = pomo.breaksAtWorkMinutes[breaksDone];
    if (next === undefined || totalSeconds - secondsRemaining < next * 60) return;
    setIsActive(false);
    setBreaksDone((n) => n + 1);
    setBreakEndsAt(Date.now() + POMODORO_BREAK_MIN * 60 * 1000);
    playCompletionChime();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsRemaining, isActive]);
  useEffect(() => {
    if (breakEndsAt === null) return;
    const t = setInterval(() => setBreakTick((n) => n + 1), 500);
    return () => clearInterval(t);
  }, [breakEndsAt]);
  const breakLeftSec = breakEndsAt === null ? 0 : Math.max(0, Math.ceil((breakEndsAt - Date.now()) / 1000));
  const resumeAfterBreak = () => {
    setBreakEndsAt(null);
    setIsActive(true);
  };

  const toggleTimer = () => { if (breakEndsAt === null) setIsActive(!isActive); };

  const resetTimer = () => {
    setIsActive(false);
    setSecondsRemaining(totalSeconds);
  };

  const handleSaveAndExit = () => {
    // Si la session est validée, elle crédite au moins la durée nominale de la séance (ex: 45 min, 1h30, etc.)
    const plannedMins = session?.durationMinutes || 45;
    const elapsedMinutes = Math.round((totalSeconds - secondsRemaining) / 60);
    // Un élève ne valide pas une matière en 1 min : valider une séance lui crédite sa vraie durée d'étude prévue
    const effectiveDuration = isFinished ? plannedMins : Math.max(plannedMins, elapsedMinutes);

    const cleanChapter = chapterName.trim();
    const topicSummary = cleanChapter || session?.title || currentSubject?.name || 'Matière';
    const finalSummary = reflectionNotes
      ? `${reflectionNotes}${cleanChapter ? ` (Chapitre : ${cleanChapter})` : ''}`
      : `Session validée sur le chapitre : ${topicSummary}`;

    const newLog: StudyLog = {
      id: generateId(),
      sessionId: session?.id,
      subjectId: currentSubject?.id || '',
      date: new Date().toISOString().split('T')[0],
      durationMinutes: effectiveDuration,
      satisfactionRating,
      summary: finalSummary,
      createdAt: new Date().toISOString(),
    };

    if (session) {
      onCompleteSession(session.id, newLog);
    }
    onExit();
  };

  const toggleObjective = (index: number) => {
    if (completedObjectives.includes(index)) {
      setCompletedObjectives(completedObjectives.filter(i => i !== index));
    } else {
      setCompletedObjectives([...completedObjectives, index]);
    }
  };

  const minutes = Math.floor(secondsRemaining / 60);
  const seconds = secondsRemaining % 60;
  const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  const progressPercent = totalSeconds > 0 ? ((totalSeconds - secondsRemaining) / totalSeconds) * 100 : 0;

  const isCatchupMode = Boolean(session?.isRescheduledToday);

  return (
    <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8 animate-in fade-in duration-300 px-1">
      {/* Pause Pomodoro (obligatoire) : « Reprendre » seulement quand les 5 minutes sont passées */}
      {breakEndsAt !== null && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4" role="dialog" aria-modal="true" aria-label="Pause Pomodoro">
          <div className="w-full max-w-sm rounded-3xl bg-white dark:bg-slate-900 border-2 border-sky-300 dark:border-sky-700 p-5 text-center space-y-4">
            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-sky-700 dark:text-sky-300">
              Pomodoro · bloc {breaksDone} sur {(pomo?.breaksAtWorkMinutes.length || 0) + 1} terminé
            </p>
            <h3 className="text-lg font-black text-slate-900 dark:text-white">Pause ! Repose ton cerveau</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">Lève-toi, bois de l’eau, regarde au loin. Pas d’écran pendant la pause : tu retiendras mieux.</p>
            <p className="text-4xl font-black font-mono tabular-nums text-slate-900 dark:text-white">
              {Math.floor(breakLeftSec / 60)}:{String(breakLeftSec % 60).padStart(2, '0')}
            </p>
            <button
              type="button"
              disabled={breakLeftSec > 0}
              onClick={resumeAfterBreak}
              className="w-full py-3.5 rounded-2xl font-black uppercase tracking-wide bg-sky-500 text-white shadow-[0_4px_0_#0369A1] active:translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {breakLeftSec > 0 ? 'Pause en cours…' : 'Reprendre'}
            </button>
          </div>
        </div>
      )}

      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          size="sm"
          leftIcon={<ArrowLeft className="w-4 h-4" />}
          onClick={onExit}
          className="cursor-pointer text-slate-400 hover:text-white text-xs px-2.5"
        >
          {backLabel || 'Matières'}
        </Button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            title={soundEnabled ? "Couper le son" : "Activer le son"}
            className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-sky-700" /> : <VolumeX className="w-4 h-4" />}
          </button>
          {isCatchupMode ? (
            <Badge variant="amber" size="sm" className="font-bold px-2.5 py-0.5 border border-amber-500/50 bg-amber-500/20 text-amber-200 animate-pulse">
              Chrono Spécial Rattrapage
            </Badge>
          ) : (
            <Badge variant="cyan" dot size="sm">Deep Work</Badge>
          )}
        </div>
      </div>

      {!isFinished ? (
        <div className="space-y-6 sm:space-y-8">
          
          {/* Main Focus Centerpiece */}
          <div className={`relative rounded-3xl p-6 sm:p-12 border text-center overflow-hidden shadow-2xl transition-all duration-500 ${
            isCatchupMode 
              ? (isActive ? 'border-amber-400 shadow-amber-500/20 bg-amber-50/70 dark:bg-slate-900/90' : 'border-amber-300 bg-amber-50/50 dark:bg-slate-900/70')
              : (isActive ? 'timer-active-aura border-sky-300 dark:border-blue-500/40 bg-white dark:bg-slate-900/90' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80')
          }`}>
            <div
              className="absolute -top-32 left-1/2 -translate-x-1/2 w-80 sm:w-96 h-80 sm:h-96 rounded-full blur-3xl opacity-20 pointer-events-none"
              style={{ backgroundColor: isCatchupMode ? '#F59E0B' : (currentSubject?.color || '#6366F1') }}
            />

            <div className="relative z-10 space-y-4 sm:space-y-6">
              
              <div className="flex flex-wrap items-center justify-center gap-2">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700/80 text-xs font-semibold max-w-full interactive-pill">
                  <span
                    className="w-2 h-2 rounded-full shrink-0 animate-pulse"
                    style={{ backgroundColor: isCatchupMode ? '#F59E0B' : (currentSubject?.color || '#6366F1') }}
                  />
                  <span className="text-slate-900 dark:text-white truncate">{currentSubject?.name || 'Session libre'}</span>
                </div>
                {isCatchupMode && (
                  <span className="px-2.5 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-800 dark:bg-amber-500/20 dark:border-amber-500/40 dark:text-amber-300 font-bold text-[11px]">
                    Séance de rattrapage • {currentSubject?.name || 'Matière'}
                  </span>
                )}
              </div>

              <h1 className="text-lg sm:text-2xl md:text-3xl font-black text-slate-900 dark:text-white tracking-tight break-words px-2">
                {session?.title || 'Session de Concentration Approfondie'}
              </h1>

              {/* Special Catch-up Motivational Banner */}
              {isCatchupMode && (
                <div className="p-3 sm:p-4 rounded-2xl bg-amber-100/90 border border-amber-300/80 text-amber-950 dark:bg-amber-950/40 dark:border-amber-500/40 dark:text-amber-200 text-xs max-w-lg mx-auto space-y-1 shadow-md">
                  <div className="flex items-center justify-center gap-2 font-bold text-amber-900 dark:text-amber-300">
                    <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                    <span>Mode Spécial Rattrapage Activé</span>
                  </div>
                  <p className="text-[11px] text-amber-950 dark:text-slate-300 leading-relaxed font-medium">
                    Vous rattrapez votre séance de <strong className="text-amber-900 dark:text-amber-200">{currentSubject?.name || 'révision'}</strong>. Chaque minute vous rapproche de la maîtrise sans accumuler de retard !
                  </p>
                </div>
              )}

              {/* DEMANDE DU CHAPITRE ÉTUDIÉ SUR LE CAHIER */}
              <div className="p-3 sm:p-4 rounded-2xl bg-slate-50/90 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 text-left max-w-lg mx-auto space-y-2 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-sky-700 dark:text-sky-400 shrink-0" />
                    Chapitre en cours d'étude
                  </span>
                  {chapterName && !isEditingChapter && (
                    <button
                      type="button"
                      onClick={() => setIsEditingChapter(true)}
                      className="text-[11px] font-bold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer"
                    >
                      Modifier
                    </button>
                  )}
                </div>

                {isEditingChapter ? (
                  <div className="space-y-2">
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Sur quel chapitre travailles-tu dans ton cahier ?
                    </p>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={chapterName}
                        onChange={(e) => setChapterName(e.target.value)}
                        placeholder="Ex : Nombres Complexes, Loi de Laplace, Tissu nerveux..."
                        className="flex-1 px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                        autoFocus={!chapterName}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && chapterName.trim()) {
                            setIsEditingChapter(false);
                          }
                        }}
                      />
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => {
                          if (chapterName.trim()) setIsEditingChapter(false);
                        }}
                        disabled={!chapterName.trim()}
                        className="text-xs font-bold px-3 py-2 rounded-xl"
                      >
                        OK
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="p-2.5 rounded-xl bg-sky-50/80 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-800/40 text-xs font-bold text-sky-900 dark:text-sky-200 flex items-center justify-between">
                    <span className="truncate">📖 {chapterName}</span>
                    <span className="text-[10px] text-sky-700 dark:text-sky-400 font-normal ml-2">Enregistré</span>
                  </div>
                )}
              </div>

              {/* GIANT COUNTDOWN TIMER (Responsive for all phones) */}
              <div className="py-2 sm:py-6">
                <div className="text-5xl sm:text-7xl md:text-8xl font-black font-mono tracking-tight text-slate-900 dark:text-white select-none drop-shadow-md">
                  {formattedTime}
                </div>
                
                <div className="w-full max-w-xs sm:max-w-md mx-auto h-2 bg-slate-200 dark:bg-slate-800 rounded-full mt-4 sm:mt-6 overflow-hidden border border-slate-300 dark:border-slate-700/50">
                  <div
                    className={`h-full transition-all duration-1000 ease-linear ${
                      isCatchupMode
                        ? 'bg-gradient-to-r from-amber-500 via-orange-400 to-emerald-400'
                        : 'bg-gradient-to-r from-sky-400 via-sky-400 to-emerald-400'
                    }`}
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* CONTROLS */}
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 pt-2">
                <Button
                  variant="secondary"
                  size="md"
                  leftIcon={<RotateCcw className="w-4 h-4" />}
                  onClick={resetTimer}
                  className="cursor-pointer text-xs sm:text-sm px-3.5 py-2 hover:scale-105 active:scale-95 transition-transform"
                >
                  Reset
                </Button>

                <Button
                  variant="glow"
                  size="md"
                  leftIcon={isActive ? <Pause className="w-4 h-4 sm:w-5 sm:h-5 fill-current" /> : <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />}
                  onClick={toggleTimer}
                  className="px-6 sm:px-8 cursor-pointer text-xs sm:text-base font-bold shadow-sky-400/30 py-2.5 hover:scale-105 active:scale-95 transition-transform"
                >
                  {isActive ? 'Pause' : 'Démarrer'}
                </Button>

                {/* Pas de bouton « Terminer » : la séance n'est validée qu'à la fin du vrai temps de travail */}
              </div>

            </div>
          </div>

          {/* SPRINT OBJECTIVES & NOTES */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            
            <Card className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-4 sm:p-6 space-y-3 shadow-xs">
              <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-700 dark:text-sky-400" />
                Objectifs de la Séance
              </h3>
              
              <div className="space-y-2">
                {(session?.objectives || [
                  'Relire et synthétiser les théorèmes clés',
                  'Résoudre les exercices d’application directe',
                  'Vérifier la maîtrise avec 3 questions d’auto-test'
                ]).map((obj, i) => {
                  const isChecked = completedObjectives.includes(i);
                  return (
                    <button
                      key={i}
                      onClick={() => toggleObjective(i)}
                      className={`w-full flex items-center gap-2.5 p-3 rounded-xl border text-left transition-all cursor-pointer min-h-[40px] ${
                        isChecked
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-800 line-through dark:bg-emerald-950/30 dark:border-emerald-500/40 dark:text-emerald-200'
                          : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-slate-300 dark:bg-slate-950/40 dark:border-slate-800 dark:text-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <span className={`w-4 h-4 rounded flex items-center justify-center border text-[10px] shrink-0 ${
                        isChecked ? 'bg-emerald-500 border-emerald-400 text-white font-bold' : 'border-slate-300 dark:border-slate-600'
                      }`}>
                        {isChecked ? '✓' : ''}
                      </span>
                      <span className="text-xs font-medium">{obj}</span>
                    </button>
                  );
                })}
              </div>
            </Card>

            <Card className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-4 sm:p-6 space-y-3 shadow-xs">
              <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <FileText className="w-4 h-4 text-sky-700 dark:text-sky-400" />
                Bloc-Notes & Synthèse Rapide
              </h3>
              <textarea
                placeholder="Notez vos formules clés, doutes ou points d'attention..."
                value={reflectionNotes}
                onChange={(e) => setReflectionNotes(e.target.value)}
                className="w-full h-32 sm:h-36 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-xs text-slate-900 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-sky-400"
              />
            </Card>

          </div>

        </div>
      ) : (
        /* FINISHED MODAL / SUMMARY CARD */
        <div className="rounded-3xl p-6 sm:p-12 border border-emerald-300 dark:border-emerald-500/30 bg-white dark:bg-gradient-to-b dark:from-slate-900 dark:via-slate-950 dark:to-slate-950 text-center space-y-4 sm:space-y-6 shadow-2xl">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto border border-emerald-200 dark:border-emerald-500/30">
            <Sparkles className="w-7 h-7 sm:w-8 sm:h-8 animate-pulse" />
          </div>

          <div className="space-y-1">
            <h2 className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {isCatchupMode ? 'Rattrapage réussi et validé avec succès !' : 'Session accomplie avec succès !'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {isCatchupMode 
                ? `Votre séance de ${currentSubject?.name || 'révision'} a été officiellement rattrapée et enregistrée.`
                : "Votre temps d'étude effectif a été sauvegardé en temps réel."}
            </p>
          </div>

          {/* XP de la séance : gagnés en validant (c'est ainsi que LMD et BTS avancent dans la ligue) */}
          {xpReward !== undefined && (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-amber-50 border-2 border-amber-200 text-amber-800 dark:bg-amber-500/10 dark:border-amber-500/30 dark:text-amber-200 font-black">
              <Sparkles className="w-4 h-4" /> Valide ta séance pour gagner +{xpReward} XP
            </div>
          )}

          {/* Star Rating Feedback */}
          <div className="space-y-2 max-w-sm mx-auto">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
              Niveau de concentration ressenti :
            </label>
            <div className="flex items-center justify-center gap-2">
              {([1, 2, 3, 4, 5] as const).map(star => (
                <button
                  key={star}
                  onClick={() => setSatisfactionRating(star)}
                  className="p-1 text-amber-400 hover:scale-125 transition-transform cursor-pointer"
                >
                  <Star className={`w-6 h-6 sm:w-7 sm:h-7 ${star <= satisfactionRating ? 'fill-amber-400' : 'text-slate-300 dark:text-slate-600'}`} />
                </button>
              ))}
            </div>
          </div>

          <div className="max-w-md mx-auto">
            <Textarea
              label="Bilan (optionnel)"
              placeholder="Que retenez-vous de cette session ?"
              value={reflectionNotes}
              onChange={(e) => setReflectionNotes(e.target.value)}
            />
          </div>

          <div className="pt-2 flex justify-center">
            <Button
              variant="glow"
              size="lg"
              onClick={handleSaveAndExit}
              className="cursor-pointer px-6 sm:px-8 text-xs sm:text-sm font-bold w-full sm:w-auto"
            >
              {xpReward !== undefined ? `Valider ma séance (+${xpReward} XP)` : 'Valider ma séance'}
            </Button>
          </div>
        </div>
      )}

    </div>
  );
};
