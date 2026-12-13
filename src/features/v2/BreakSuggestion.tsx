import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { soundFX } from '../../lib/audioEffects';
import { BREAK_EVENT, currentStudyBreak, endStudyBreak, setStudyChronoUser, takeStudyBreak, type BreakReason } from '../../lib/studyChrono';

const sfx = (fn: () => void) => { try { fn(); } catch { /* son indisponible */ } };
const AUTO_HIDE_MS = 25_000;
const DUE_NOTICE_MS = 8_000;
/** Mini-leçon qui s'éternise : la pause obligatoire commence quand même après ce délai. */
const MAX_DEFER_MS = 10 * 60_000;
const TIPS = ['Bois un peu d’eau.', 'Lève-toi et étire-toi.', 'Regarde au loin quelques secondes.', 'Respire lentement.'];

interface Props {
  userId: string;
  /** Séance Pomodoro / Time Blocking : elle a déjà ses propres pauses. */
  suppressed?: boolean;
  /** Une mini-leçon est ouverte : la pause obligatoire attend sa fin (jamais au milieu d'une question). */
  inLesson?: boolean;
}

interface Nudge { reason: BreakReason; minutes: number; pause: number; method: string | null }
interface PauseState { endsAt: number; lengthSec: number; mandatory: boolean }

/**
 * Pauses du rythme de travail.
 * - Fondateur, 2026-12-13 (« bosser 50 min / pause 10, est-ce que c'est vraiment fait ? ») : au bout du bloc
 *   (25 min en Pomodoro, 50 min en blocs 50/10), la pause est OBLIGATOIRE. Elle commence à la fin de la
 *   mini-leçon en cours, l'écran de pause ne se ferme qu'à la fin du compte à rebours, et elle reprend où elle
 *   en était si l'élève ferme puis rouvre l'appli.
 * - Erreurs en série tard le soir : simple proposition « Pause 5 min » / « Je continue ».
 */
export const BreakSuggestion: React.FC<Props> = ({ userId, suppressed = false, inLesson = false }) => {
  const [nudge, setNudge] = useState<Nudge | null>(null);
  const [due, setDue] = useState<{ pause: number; since: number } | null>(null);
  const [dueNotice, setDueNotice] = useState(false);
  const [pause, setPause] = useState<PauseState | null>(() => {
    const running = currentStudyBreak(userId);
    return running ? { endsAt: Date.now() + running.leftSec * 1000, lengthSec: running.minutes * 60, mandatory: true } : null;
  });
  const [now, setNow] = useState(() => Date.now());
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const endedSound = useRef(false);

  useEffect(() => {
    setStudyChronoUser(userId);
    // Compte connecté après l'ouverture : sa pause en cours reprend
    const running = currentStudyBreak(userId);
    if (running) setPause((p) => p || { endsAt: Date.now() + running.leftSec * 1000, lengthSec: running.minutes * 60, mandatory: true });
  }, [userId]);

  const startPause = (minutes: number, mandatory: boolean) => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
    setNudge(null);
    setDue(null);
    setDueNotice(false);
    takeStudyBreak(minutes);
    endedSound.current = false;
    setNow(Date.now());
    setPause({ endsAt: Date.now() + minutes * 60_000, lengthSec: minutes * 60, mandatory });
    sfx(() => soundFX.playClick());
  };

  useEffect(() => {
    const onNudge = (e: Event) => {
      if (suppressed || pause) return;
      const d = (e as CustomEvent).detail || {};
      const reason: BreakReason = d.reason === 'late_errors' ? 'late_errors' : 'long';
      const pauseMin = Math.max(1, Math.min(30, Number(d.pause) || 5));
      if (reason === 'long' && d.mandatory) {
        // Pause obligatoire : tout de suite hors leçon, sinon à la fin de la mini-leçon
        setDue((prev) => prev || { pause: pauseMin, since: Date.now() });
        setDueNotice(true);
        sfx(() => soundFX.playClick());
        return;
      }
      setNudge({ reason, minutes: Number(d.minutes) || 45, pause: pauseMin, method: typeof d.method === 'string' ? d.method : null });
      sfx(() => soundFX.playClick());
      if (hideTimer.current) clearTimeout(hideTimer.current);
      hideTimer.current = setTimeout(() => setNudge(null), AUTO_HIDE_MS);
    };
    window.addEventListener(BREAK_EVENT, onNudge);
    return () => {
      window.removeEventListener(BREAK_EVENT, onNudge);
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, [suppressed, pause]);

  // Pause due : elle commence dès que la mini-leçon est finie (ou au plus tard 10 min après)
  useEffect(() => {
    if (!due || pause) return;
    if (!inLesson) { startPause(due.pause, true); return; }
    const t = window.setInterval(() => {
      if (Date.now() - due.since > MAX_DEFER_MS) startPause(due.pause, true);
    }, 15_000);
    return () => window.clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [due, inLesson, pause]);

  useEffect(() => {
    if (!dueNotice) return;
    const t = window.setTimeout(() => setDueNotice(false), DUE_NOTICE_MS);
    return () => window.clearTimeout(t);
  }, [dueNotice]);

  // Compte à rebours calculé sur l'heure de fin (juste même si le téléphone met l'appli en veille)
  useEffect(() => {
    if (!pause) return;
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, [pause]);
  const pauseLeft = pause ? Math.max(0, Math.ceil((pause.endsAt - now) / 1000)) : null;
  useEffect(() => {
    if (pauseLeft === 0 && !endedSound.current) {
      endedSound.current = true;
      sfx(() => soundFX.playCorrect());
    }
  }, [pauseLeft]);

  const resume = () => {
    if (pause?.mandatory && pauseLeft !== null && pauseLeft > 0) return;
    endStudyBreak();
    setPause(null);
    sfx(() => soundFX.playClick());
  };

  if (pause && pauseLeft !== null) {
    const done = pauseLeft <= 0;
    const locked = pause.mandatory && !done;
    const mm = Math.floor(pauseLeft / 60);
    const ss = String(pauseLeft % 60).padStart(2, '0');
    const tip = TIPS[Math.floor((pause.lengthSec - pauseLeft) / 20) % TIPS.length];
    const minutes = Math.round(pause.lengthSec / 60);
    return createPortal(
      <div className="fixed inset-0 z-[96] flex flex-col items-center justify-center gap-5 bg-white px-6 text-center dark:bg-[#0B1120]" role="dialog" aria-modal="true" aria-label={`Pause de ${minutes} minutes`}>
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-slate-600 dark:text-slate-400">{done ? 'Pause terminée' : pause.mandatory ? `Pause obligatoire · ${minutes} min` : 'Pause'}</p>
          <p className="mt-2 font-mono text-5xl font-semibold tabular-nums text-slate-900 dark:text-white" aria-live="off">{mm}:{ss}</p>
        </div>
        <p className="max-w-xs text-[15px] text-slate-700 dark:text-slate-300">
          {done ? 'Tu peux reprendre ton travail.' : tip}
        </p>
        {locked && (
          <p className="max-w-xs text-[13px] text-slate-600 dark:text-slate-400">
            Ton cerveau range ce que tu viens d’apprendre pendant la pause. Lâche le téléphone, tu reprends à la fin du compte à rebours.
          </p>
        )}
        <button
          type="button"
          onClick={resume}
          disabled={locked}
          className={`h-12 min-w-[200px] rounded-lg px-6 text-[15px] font-semibold transition-colors ${
            done
              ? 'bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer'
              : locked
                ? 'border border-slate-200 bg-slate-100 text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500 cursor-default'
                : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer'
          }`}
        >
          {locked ? `Reprise dans ${mm}:${ss}` : 'Reprendre'}
        </button>
      </div>,
      document.body,
    );
  }

  if (suppressed) return null;

  // Pause obligatoire annoncée pendant une mini-leçon : petit bandeau qui disparaît seul
  if (due && dueNotice) {
    return createPortal(
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[95] flex justify-center px-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="flex w-full max-w-md items-center gap-3 rounded-xl border border-slate-300 bg-white px-4 py-3 shadow-lg dark:border-slate-700 dark:bg-slate-900" role="status">
          <p className="text-[14px] font-medium leading-snug text-slate-900 dark:text-slate-100">
            Bloc de travail terminé : pause de {due.pause} min à la fin de cette mini-leçon.
          </p>
        </div>
      </div>,
      document.body,
    );
  }

  if (!nudge) return null;
  const text = nudge.reason === 'late_errors'
    ? 'Il se fait tard et les erreurs s’enchaînent : c’est souvent la fatigue. Une pause de 5 min ?'
    : `Ça fait ${nudge.minutes} min que tu travailles sans t’arrêter. Une petite pause aide à retenir.`;
  const pauseLabel = nudge.reason === 'long' ? nudge.pause : 5;

  return createPortal(
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[95] flex justify-center px-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
      <div className="pointer-events-auto flex w-full max-w-md items-center gap-3 rounded-xl border border-slate-300 bg-white px-4 py-3 shadow-lg dark:border-slate-700 dark:bg-slate-900" role="status">
        <div className="min-w-0 flex-1">
          <p className="text-[14px] font-medium leading-snug text-slate-900 dark:text-slate-100">{text}</p>
          <div className="mt-2 flex gap-2">
            <button type="button" onClick={() => startPause(pauseLabel, false)} className="min-h-[40px] rounded-lg bg-blue-600 px-3.5 text-[13.5px] font-semibold text-white hover:bg-blue-700 cursor-pointer">
              Pause {pauseLabel} min
            </button>
            <button type="button" onClick={() => setNudge(null)} className="min-h-[40px] rounded-lg px-3.5 text-[13.5px] font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer">
              Je continue
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
};
