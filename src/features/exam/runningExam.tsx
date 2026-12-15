/**
 * ÉPREUVE EN COURS (fondateur 2026-12-15 : « le compte à rebours continue, en onglet quelque part ») :
 * tant qu'un sujet chronométré n'est pas corrigé, une pastille du chrono reste en haut de l'écran partout
 * dans KONAN ; la toucher rouvre le sujet. Petit module à part : chargé avec l'appli, sans le reste du devoir.
 */
import React, { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

export const RUNNING_EXAM_KEY = 'konan_exam_running_v1';
export const RUNNING_EXAM_EVENT = 'konan:exam-running';
export interface RunningExam { sessionId: string; startedAt: number; durationSec: number; label: string; payload: unknown }

export function readRunningExam(): RunningExam | null {
  try {
    const r = JSON.parse(localStorage.getItem(RUNNING_EXAM_KEY) || 'null');
    if (!r || !(r.startedAt > 0) || !(r.durationSec > 0)) return null;
    // Oubliée 12 h après la fin (copie jamais envoyée)
    if (Date.now() > r.startedAt + r.durationSec * 1000 + 12 * 3600 * 1000) { localStorage.removeItem(RUNNING_EXAM_KEY); return null; }
    return r;
  } catch {
    return null;
  }
}

/** Enregistre l'épreuve en cours, ou l'efface (seulement si c'est bien celle-là quand sessionId est donné). */
export function writeRunningExam(r: RunningExam | null, sessionId?: string) {
  try {
    if (r) localStorage.setItem(RUNNING_EXAM_KEY, JSON.stringify(r));
    else if (!sessionId || readRunningExam()?.sessionId === sessionId) localStorage.removeItem(RUNNING_EXAM_KEY);
    window.dispatchEvent(new Event(RUNNING_EXAM_EVENT));
  } catch { /* stockage indisponible : pas de pastille hors du sujet */ }
}

/** « 1:42:05 » */
export const clockFmt = (sec: number) => {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

/** Pastille hors du sujet : matière + temps restant ; la toucher rouvre l'épreuve. */
export const RunningExamPill: React.FC<{ onOpen: (exam: RunningExam) => void }> = ({ onOpen }) => {
  const [exam, setExam] = useState<RunningExam | null>(() => readRunningExam());
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const sync = () => setExam(readRunningExam());
    window.addEventListener(RUNNING_EXAM_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => { window.removeEventListener(RUNNING_EXAM_EVENT, sync); window.removeEventListener('storage', sync); };
  }, []);
  useEffect(() => {
    if (!exam) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [exam]);
  if (!exam || !exam.payload) return null;
  const remaining = Math.max(0, exam.durationSec - Math.floor((now - exam.startedAt) / 1000));
  const over = remaining === 0;
  const warn = !over && remaining <= 5 * 60;
  return (
    <button
      type="button"
      onClick={() => onOpen(exam)}
      aria-label={over ? `Temps écoulé : rouvrir le sujet de ${exam.label}` : `Sujet de ${exam.label} en cours, ${clockFmt(remaining)} restantes : rouvrir`}
      className={`fixed right-3 z-[60] inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[13px] font-extrabold tabular-nums shadow-[0_6px_18px_rgba(15,23,42,0.28)] cursor-pointer ${over ? 'bg-rose-700' : warn ? 'bg-amber-700' : 'bg-[#2563EB]'}`}
      style={{ top: 'calc(env(safe-area-inset-top, 0px) + 10px)', color: '#FFFFFF' }}
    >
      <Clock className="h-4 w-4" />
      <span className="max-w-[110px] truncate font-bold opacity-90">{exam.label}</span>
      <span>{over ? 'Temps écoulé' : clockFmt(remaining)}</span>
    </button>
  );
};
