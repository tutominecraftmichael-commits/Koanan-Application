import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, BookOpen, ChevronLeft, ChevronRight, Loader2, Pause, RotateCcw, Volume2 } from 'lucide-react';
import type { OralStorySpec } from '../../lib/curriculum/types';
import { KonanMascot } from '../../components/common/KonanMascot';
import { soundFX } from '../../lib/audioEffects';
import { speakTutor } from '../../services/tutorApi';
import { VisualSchemaRenderer } from '../../components/common/MathRenderer';

interface OralStoryCardProps {
  story: OralStorySpec;
  onFinishStory?: () => void;
  finishLabel?: string;
}

/**
 * Choisit la voix française locale la plus naturelle et juvénile disponible en repli
 * (évite les vieilles voix robotiques de bureau quand une voix neurale/naturelle existe).
 */
function pickYouthfulFrenchVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
  const fr = voices.filter((v) => v.lang.toLowerCase().startsWith('fr'));
  if (fr.length === 0) return undefined;
  const preferredOrder = [
    /eloise|denise|henri.*online|online.*natural|natural/i,
    /google.*fran|am[eé]lie|audrey|thomas/i,
    /julie|lea|claire|celine/i,
  ];
  for (const rx of preferredOrder) {
    const match = fr.find((v) => rx.test(`${v.name} ${v.voiceURI}`));
    if (match) return match;
  }
  return fr[0];
}

export const OralStoryCard: React.FC<OralStoryCardProps> = ({
  story,
  onFinishStory,
  finishLabel = 'Passer aux questions',
}) => {
  const [beatIndex, setBeatIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPreparingVoice, setIsPreparingVoice] = useState(false);
  const [heardCompleted, setHeardCompleted] = useState(false);
  const speechSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined';
  // 2026-12-10 (fondateur) : la voix mettait trop de temps à arriver → plus de lecture vocale, l'élève LIT le
  // récit scène par scène (le code de la voix reste ici, coupé, si on veut la remettre un jour)
  const VOICE_ENABLED = false;
  const canPlayAnyVoice = VOICE_ENABLED && (typeof Audio !== 'undefined' || speechSupported);
  const playRunRef = useRef(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCacheRef = useRef<Map<string, string>>(new Map());

  const beats = story.beats;
  const currentBeat = beats[beatIndex] ?? beats[0];
  const isLastBeat = beatIndex >= beats.length - 1;

  const stopVoice = useCallback(() => {
    playRunRef.current += 1;
    setIsSpeaking(false);
    setIsPreparingVoice(false);
    if (audioRef.current) {
      try {
        audioRef.current.onended = null;
        audioRef.current.onerror = null;
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      } catch {
        // Ignore media stop error
      }
      audioRef.current = null;
    }
    if (speechSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser cancel error
      }
    }
  }, [speechSupported]);

  const speakFrom = useCallback(
    (startIndex: number) => {
      if (!canPlayAnyVoice || !beats[startIndex]) return;
      playRunRef.current += 1;
      const runId = playRunRef.current;

      if (audioRef.current) {
        try {
          audioRef.current.onended = null;
          audioRef.current.pause();
        } catch {
          /* noop */
        }
        audioRef.current = null;
      }
      if (speechSupported) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore browser cancel error
        }
      }

      const finishStory = () => {
        if (playRunRef.current !== runId) return;
        setIsSpeaking(false);
        setIsPreparingVoice(false);
        setHeardCompleted(true);
        try {
          soundFX.playCheckmarkPop();
        } catch {
          /* noop */
        }
      };

      const advanceAfter = (idx: number, playBeatFn: (next: number) => void) => {
        if (playRunRef.current !== runId) return;
        if (idx + 1 < beats.length) {
          window.setTimeout(() => {
            void playBeatFn(idx + 1);
          }, 280);
        } else {
          finishStory();
        }
      };

      const speakLocalFallback = (idx: number, playBeatFn: (next: number) => void) => {
        if (!speechSupported || playRunRef.current !== runId) {
          setIsSpeaking(false);
          setIsPreparingVoice(false);
          return;
        }
        setIsPreparingVoice(false);
        setIsSpeaking(true);

        const utterance = new SpeechSynthesisUtterance(beats[idx].narration);
        utterance.lang = 'fr-FR';
        utterance.rate = 1.01;
        utterance.pitch = 1.24;

        const voices = window.speechSynthesis.getVoices?.() ?? [];
        const youthfulVoice = pickYouthfulFrenchVoice(voices);
        if (youthfulVoice) utterance.voice = youthfulVoice;

        utterance.onend = () => advanceAfter(idx, playBeatFn);
        utterance.onerror = () => {
          if (playRunRef.current === runId) {
            setIsSpeaking(false);
            setIsPreparingVoice(false);
          }
        };

        window.speechSynthesis.speak(utterance);
      };

      const playAudioSrc = (src: string, idx: number, playBeatFn: (next: number) => void): Promise<boolean> =>
        new Promise((resolve) => {
          if (typeof Audio === 'undefined' || playRunRef.current !== runId) {
            resolve(false);
            return;
          }
          const audio = new Audio(src);
          audioRef.current = audio;
          audio.onended = () => {
            if (audioRef.current === audio) audioRef.current = null;
            advanceAfter(idx, playBeatFn);
          };
          audio.onerror = () => {
            if (audioRef.current === audio) audioRef.current = null;
            resolve(false);
          };
          audio.onplay = () => {
            if (playRunRef.current !== runId) return;
            setIsPreparingVoice(false);
            setIsSpeaking(true);
            resolve(true);
          };
          audio.play().catch(() => {
            if (audioRef.current === audio) audioRef.current = null;
            resolve(false);
          });
        });

      const playBeat = async (idx: number) => {
        if (playRunRef.current !== runId || idx >= beats.length) {
          finishStory();
          return;
        }

        const beat = beats[idx];
        setBeatIndex(idx);

        if (beat.audioSrc) {
          setIsPreparingVoice(true);
          const played = await playAudioSrc(beat.audioSrc, idx, playBeat);
          if (played || playRunRef.current !== runId) return;
        }

        const cachedSrc = audioCacheRef.current.get(beat.id);
        if (cachedSrc) {
          const played = await playAudioSrc(cachedSrc, idx, playBeat);
          if (played || playRunRef.current !== runId) return;
        } else {
          setIsPreparingVoice(true);
          const res = await speakTutor(beat.narration, idx > 0 ? 1 : 0);
          if (playRunRef.current !== runId) return;
          if (res.ok && res.src) {
            audioCacheRef.current.set(beat.id, res.src);
            const played = await playAudioSrc(res.src, idx, playBeat);
            if (played || playRunRef.current !== runId) return;
          }
        }

        speakLocalFallback(idx, playBeat);
      };

      void playBeat(startIndex);
    },
    [beats, canPlayAnyVoice, speechSupported],
  );

  useEffect(() => {
    return () => {
      playRunRef.current += 1;
      if (audioRef.current) {
        try {
          audioRef.current.onended = null;
          audioRef.current.pause();
        } catch {
          /* noop */
        }
        audioRef.current = null;
      }
      if (speechSupported) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          /* noop */
        }
      }
    };
  }, [speechSupported]);

  const goToBeat = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(beats.length - 1, nextIdx));
    const wasPlaying = isSpeaking;
    stopVoice();
    setBeatIndex(clamped);
    if (clamped === beats.length - 1) setHeardCompleted(true);
    if (wasPlaying) speakFrom(clamped);
  };

  if (!currentBeat) return null;

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/90 dark:bg-slate-900/80 overflow-hidden shadow-xs">
      {/* En-tête sobre */}
      <div className="px-4 py-2.5 border-b border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 bg-white/80 dark:bg-slate-950/50">
        <div className="min-w-0">
          <div className="text-[11px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-300">
            {canPlayAnyVoice ? 'Récit oral' : 'Récit'} {story.era ? `· ${story.era}` : ''}
          </div>
          <div className="text-sm font-bold text-slate-900 dark:text-white truncate">{story.title}</div>
        </div>
        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200">
          Scène {beatIndex + 1} / {beats.length}
        </span>
      </div>

      {/* Corps principal : illustration À CÔTÉ de l'histoire racontée (empilé proprement sur petit écran) */}
      <div className={currentBeat.imageSrc ? 'grid grid-cols-1 md:grid-cols-[1.12fr_1fr] items-stretch' : ''}>
        {currentBeat.imageSrc ? (
          <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[270px] w-full bg-slate-900 overflow-hidden md:border-r border-b md:border-b-0 border-slate-200/80 dark:border-white/10">
            <img
              key={`${currentBeat.id}-${currentBeat.imageSrc}`}
              src={currentBeat.imageSrc}
              alt={currentBeat.imageAlt || currentBeat.heading}
              className="w-full h-full object-cover object-center konan-ken-burns konan-scene-enter"
            />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent pointer-events-none" />
            <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
              <span className="px-2.5 py-1 rounded-lg bg-slate-950/80 text-white text-xs font-semibold backdrop-blur-xs border border-white/10 line-clamp-2">
                {currentBeat.caption}
              </span>
              {isSpeaking && (
                <span className="shrink-0 flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950/80 border border-white/10 text-amber-300 text-xs font-bold">
                  <span className="inline-flex items-end gap-0.5 h-3">
                    <span className="w-0.5 h-3 bg-amber-300 rounded-full konan-wave" style={{ animationDelay: '0ms' }} />
                    <span className="w-0.5 h-3 bg-amber-300 rounded-full konan-wave" style={{ animationDelay: '180ms' }} />
                    <span className="w-0.5 h-3 bg-amber-300 rounded-full konan-wave" style={{ animationDelay: '340ms' }} />
                  </span>
                  En lecture
                </span>
              )}
            </div>
          </div>
        ) : currentBeat.visualSchema ? (
          // Scène dessinée / schéma de l'étape, montré pendant la lecture
          <div key={currentBeat.id} className="bg-white dark:bg-slate-950/60 border-b border-slate-200/80 dark:border-white/10 p-2 konan-scene-enter">
            <VisualSchemaRenderer schema={currentBeat.visualSchema} />
          </div>
        ) : (
          <div className="px-4 py-4 bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 text-white flex items-center justify-between gap-3 konan-scene-enter">
            <div className="flex items-center gap-3 min-w-0">
              <div className="shrink-0">
                <KonanMascot pose={isSpeaking ? 'wave' : 'notes'} size={52} />
              </div>
              <div className="min-w-0 space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[10.5px] font-black uppercase tracking-wider text-amber-300">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>L’histoire de KONAN</span>
                </div>
                <div className="text-xs sm:text-sm font-bold text-slate-100 leading-snug">
                  {currentBeat.caption}
                </div>
              </div>
            </div>
            {isSpeaking && (
              <span className="shrink-0 flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 border border-white/15 text-amber-300 text-xs font-bold">
                <span className="inline-flex items-end gap-0.5 h-3">
                  <span className="w-0.5 h-3 bg-amber-300 rounded-full konan-wave" style={{ animationDelay: '0ms' }} />
                  <span className="w-0.5 h-3 bg-amber-300 rounded-full konan-wave" style={{ animationDelay: '180ms' }} />
                  <span className="w-0.5 h-3 bg-amber-300 rounded-full konan-wave" style={{ animationDelay: '340ms' }} />
                </span>
                En lecture
              </span>
            )}
          </div>
        )}

        {/* Contrôles audio & narration lisible à côté de l'illustration */}
        <div className="p-4 flex flex-col justify-between gap-3">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {canPlayAnyVoice && (
                  <button
                    type="button"
                    onClick={() => (isSpeaking || isPreparingVoice ? stopVoice() : speakFrom(beatIndex))}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                      isSpeaking || isPreparingVoice
                        ? 'bg-amber-100 text-amber-900 dark:bg-amber-400/20 dark:text-amber-200 border border-amber-300 dark:border-amber-400/40'
                        : 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs'
                    }`}
                  >
                    {isPreparingVoice ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : isSpeaking ? (
                      <Pause className="w-3.5 h-3.5" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {isPreparingVoice
                        ? 'KONAN prépare sa voix…'
                        : isSpeaking
                        ? 'Mettre en pause'
                        : 'Écouter le récit'}
                    </span>
                  </button>
                )}

                {canPlayAnyVoice && (
                  <button
                    type="button"
                    onClick={() => {
                      stopVoice();
                      setBeatIndex(0);
                      speakFrom(0);
                    }}
                    title="Recommencer depuis la scène 1"
                    className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Rejouer</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={beatIndex === 0}
                  onClick={() => goToBeat(beatIndex - 1)}
                  aria-label="Scène précédente"
                  className="p-1.5 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 disabled:opacity-35 cursor-pointer disabled:cursor-default"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-1 px-1">
                  {beats.map((b, i) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => goToBeat(i)}
                      aria-label={`Aller à la scène ${i + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        i === beatIndex
                          ? 'w-5 bg-blue-600 dark:bg-blue-500'
                          : 'w-2 bg-slate-300 dark:bg-slate-600 hover:bg-slate-400'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  disabled={isLastBeat}
                  onClick={() => goToBeat(beatIndex + 1)}
                  aria-label="Scène suivante"
                  className="p-1.5 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 disabled:opacity-35 cursor-pointer disabled:cursor-default"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="rounded-xl bg-white dark:bg-slate-950/60 border border-slate-200/80 dark:border-white/10 p-3 space-y-1">
              <div className="text-sm font-extrabold text-slate-900 dark:text-white">{currentBeat.heading}</div>
              {/* Récit à LIRE (plus de voix) : texte assez grand pour un téléphone */}
              <p key={currentBeat.id} className="text-[15px] leading-relaxed text-slate-800 dark:text-slate-100 konan-scene-enter">
                {currentBeat.narration}
              </p>
            </div>

            {(isLastBeat || heardCompleted) && (
              <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-blue-50/90 dark:bg-blue-950/35 border border-blue-200 dark:border-blue-400/25 konan-scene-enter">
                <div className="shrink-0">
                  <KonanMascot pose={heardCompleted ? 'jump' : 'notes'} size={40} />
                </div>
                <p className="text-xs font-semibold text-blue-950 dark:text-blue-100 leading-snug">
                  {story.konanPrompt}
                </p>
              </div>
            )}
          </div>

          {/* Sans voix : « Suivant » fait avancer le récit, puis on passe aux questions à la dernière scène */}
          {!canPlayAnyVoice && !isLastBeat && (
            <button
              type="button"
              onClick={() => { try { soundFX.playClick(); } catch { /* noop */ } goToBeat(beatIndex + 1); }}
              className="w-full py-3.5 px-5 rounded-2xl font-black text-sm tracking-wide uppercase flex items-center justify-center gap-2 transition cursor-pointer bg-blue-600 hover:bg-blue-700 text-white shadow-[0_3px_0_#1D4ED8]"
            >
              <span>Suivant</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
          {onFinishStory && (canPlayAnyVoice || isLastBeat) && (
            <button
              type="button"
              onClick={() => {
                stopVoice();
                try { soundFX.playClick(); } catch { /* noop */ }
                onFinishStory();
              }}
              className={`w-full py-3.5 px-5 rounded-2xl font-black text-sm tracking-wide uppercase flex items-center justify-center gap-2 transition cursor-pointer ${
                isLastBeat || heardCompleted
                  ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-[0_3px_0_#047857]'
                  : 'border-2 border-slate-200 dark:border-white/10 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:border-blue-400'
              }`}
            >
              <span>{finishLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
