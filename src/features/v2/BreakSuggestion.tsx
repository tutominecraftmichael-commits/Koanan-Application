import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { KonanMascot } from '../../components/common/KonanMascot';
import { soundFX } from '../../lib/audioEffects';
import { BREAK_EVENT, endStudyBreak, setStudyChronoUser, takeStudyBreak, type BreakReason } from '../../lib/studyChrono';

const sfx = (fn: () => void) => { try { fn(); } catch { /* son indisponible */ } };
const PAUSE_SEC = 5 * 60;
const AUTO_HIDE_MS = 25_000;
const TIPS = ['Bois un peu d’eau.', 'Lève-toi et étire-toi.', 'Regarde au loin quelques secondes.', 'Respire lentement.'];

interface Props {
  userId: string;
  /** Séance Pomodoro / Time Blocking : elle a déjà ses propres pauses. */
  suppressed?: boolean;
}

/**
 * KONAN V2 (lot E) — Suggestion de pause bienveillante, jamais bloquante :
 * « Pause 5 min » ouvre un écran calme avec un compte à rebours (on peut reprendre à tout moment),
 * « Je continue » la ferme (elle revient 20 min plus tard si l'élève travaille toujours).
 */
export const BreakSuggestion: React.FC<Props> = ({ userId, suppressed = false }) => {
  const [nudge, setNudge] = useState<{ reason: BreakReason; minutes: number; pause: number; method: string | null } | null>(null);
  const [pauseLen, setPauseLen] = useState(PAUSE_SEC);
  const [pauseLeft, setPauseLeft] = useState<number | null>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => { setStudyChronoUser(userId); }, [userId]);

  useEffect(() => {
    const onNudge = (e: Event) => {
      if (suppressed) return;
      const d = (e as CustomEvent).detail || {};
      setNudge({
        reason: d.reason === 'late_errors' ? 'late_errors' : 'long',
        minutes: Number(d.minutes) || 45,
        pause: Math.max(1, Math.min(30, Number(d.pause) || 5)),
        method: typeof d.method === 'string' ? d.method : null,
      });
      sfx(() => soundFX.playClick());
      if (hideTimer.current) clearTimeout(hideTimer.current);
      hideTimer.current = setTimeout(() => setNudge(null), AUTO_HIDE_MS);
    };
    window.addEventListener(BREAK_EVENT, onNudge);
    return () => {
      window.removeEventListener(BREAK_EVENT, onNudge);
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, [suppressed]);

  useEffect(() => {
    if (pauseLeft === null || pauseLeft <= 0) return;
    const t = setTimeout(() => {
      setPauseLeft((s) => (s === null ? null : s - 1));
      if (pauseLeft === 1) sfx(() => soundFX.playCorrect());
    }, 1000);
    return () => clearTimeout(t);
  }, [pauseLeft]);

  const startPause = () => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
    const minutes = nudge?.reason === 'long' ? nudge.pause : 5;
    setNudge(null);
    takeStudyBreak(minutes);
    setPauseLen(minutes * 60);
    setPauseLeft(minutes * 60);
    sfx(() => soundFX.playClick());
  };
  const resume = () => {
    endStudyBreak();
    setPauseLeft(null);
    sfx(() => soundFX.playClick());
  };

  if (pauseLeft !== null) {
    const done = pauseLeft <= 0;
    const mm = Math.floor(Math.max(0, pauseLeft) / 60);
    const ss = String(Math.max(0, pauseLeft) % 60).padStart(2, '0');
    const tip = TIPS[Math.floor((pauseLen - Math.max(0, pauseLeft)) / 20) % TIPS.length];
    return createPortal(
      <div className="fixed inset-0 z-[96] flex flex-col items-center justify-center gap-5 bg-gradient-to-b from-sky-50 to-white px-6 text-center dark:from-[#0B1120] dark:to-[#0F1B33]" role="dialog" aria-modal="true" aria-label={`Pause de ${Math.round(pauseLen / 60)} minutes`}>
        <div className="relative flex items-center justify-center">
          <span className="konan-break-breath absolute h-48 w-48 rounded-full bg-sky-200/60 dark:bg-sky-500/15" aria-hidden="true" />
          <KonanMascot pose="pause" size={150} className="relative" />
        </div>
        <div>
          <p className="text-[13px] font-black uppercase tracking-widest text-sky-700 dark:text-sky-300">{done ? 'Pause terminée' : 'Pause'}</p>
          <p className="mt-1 font-mono text-5xl font-black tabular-nums text-slate-900 dark:text-white" aria-live="off">{mm}:{ss}</p>
        </div>
        <p className="max-w-xs text-[15px] font-semibold text-slate-600 dark:text-slate-300">
          {done ? 'Ton cerveau a rechargé. On y retourne ?' : tip}
        </p>
        <button
          type="button"
          onClick={resume}
          className={`min-w-[200px] rounded-2xl px-6 py-3.5 text-[15px] font-black uppercase tracking-wide cursor-pointer transition active:translate-y-0.5 ${
            done
              ? 'bg-sky-500 text-white shadow-[0_4px_0_#0369A1] hover:bg-sky-400'
              : 'border-2 border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          Reprendre
        </button>
      </div>,
      document.body,
    );
  }

  if (!nudge || suppressed) return null;
  const text = nudge.reason === 'late_errors'
    ? 'Il se fait tard et les erreurs s’enchaînent : c’est souvent la fatigue. Une pause de 5 min ?'
    : nudge.method === 'pomodoro'
      ? `Pomodoro : ${nudge.minutes} min de travail, bravo ! C’est l’heure de ta pause de ${nudge.pause} min.`
      : nudge.method === 'time_blocking'
        ? `Bloc de ${nudge.minutes} min terminé ! Prends ta pause de ${nudge.pause} min.`
        : `Ça fait ${nudge.minutes} min que tu travailles sans t’arrêter. Une petite pause aide à retenir.`;
  const pauseLabel = nudge.reason === 'long' ? nudge.pause : 5;

  return createPortal(
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[95] flex justify-center px-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
      <div className="konan-break-nudge pointer-events-auto flex w-full max-w-md items-center gap-3 rounded-2xl border border-sky-200 bg-white p-3 shadow-xl dark:border-sky-500/30 dark:bg-slate-900" role="status">
        <KonanMascot pose="pause" size={56} className="shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="text-[13.5px] font-bold leading-snug text-slate-800 dark:text-slate-100">{text}</p>
          <div className="mt-2 flex gap-2">
            <button type="button" onClick={startPause} className="rounded-xl bg-sky-500 px-3 py-1.5 text-[13px] font-black text-white shadow-[0_3px_0_#0369A1] hover:bg-sky-400 cursor-pointer active:translate-y-0.5">
              Pause {pauseLabel} min
            </button>
            <button type="button" onClick={() => setNudge(null)} className="rounded-xl px-3 py-1.5 text-[13px] font-bold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer">
              Je continue
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
};
