/**
 * KONAN V2 (lot E) — Chrono discret du travail réel et suggestion de pause (anti-burnout).
 *
 * - Compte seulement pendant une mini-leçon / un test, appli visible, et si l'élève a touché l'écran
 *   dans les 2 dernières minutes (sinon il est en pause automatique). Jamais affiché pendant la leçon,
 *   jamais bloquant : il sert aux statistiques (minutes par jour) et à la suggestion de pause.
 * - Après 45 min de travail continu, ou quand les erreurs s'accumulent d'un coup tard le soir,
 *   KONAN propose « Pause 5 min » / « Je continue » (rien n'est imposé).
 * - Plus de 5 min sans travailler = une vraie pause : le compteur de travail continu repart de zéro.
 */
import { localYmd } from './curriculum/reviewMemory';

export const LONG_WORK_SEC = 45 * 60;
const SNOOZE_SEC = 20 * 60;
const IDLE_MS = 2 * 60_000;
const NATURAL_BREAK_MS = 5 * 60_000;
const TICK_MS = 5_000;
const LATE_COOLDOWN_MS = 30 * 60_000;
export const BREAK_EVENT = 'konan-break-suggestion';

export type BreakReason = 'long' | 'late_errors';

interface ChronoStore {
  days: Record<string, number>; // AAAA-MM-JJ -> secondes de travail réel
  cont: number; // secondes de travail continu
  lastAt: number; // dernier instant compté (ms)
  nextNudge: number; // seuil de travail continu pour la prochaine suggestion
}

const KEY = (uid: string) => `konan_v2_studytime_${uid}`;

let uid = 'local_student';
const sources = new Set<string>();
let timer: ReturnType<typeof setInterval> | null = null;
let lastInput = Date.now();
let answers: { t: number; ok: boolean }[] = [];
let lateNudgeAt = 0;
let pausedUntil = 0;
let listening = false;

function read(): ChronoStore {
  try {
    const p = JSON.parse(localStorage.getItem(KEY(uid)) || 'null');
    if (p && typeof p.days === 'object') return { days: p.days, cont: Number(p.cont) || 0, lastAt: Number(p.lastAt) || 0, nextNudge: Number(p.nextNudge) || LONG_WORK_SEC };
  } catch {
    // illisible
  }
  return { days: {}, cont: 0, lastAt: 0, nextNudge: LONG_WORK_SEC };
}
function write(s: ChronoStore): void {
  const keys = Object.keys(s.days).sort();
  for (const k of keys.slice(0, Math.max(0, keys.length - 120))) delete s.days[k];
  try { localStorage.setItem(KEY(uid), JSON.stringify(s)); } catch { /* stockage plein */ }
}

function emit(reason: BreakReason, minutes: number): void {
  try { window.dispatchEvent(new CustomEvent(BREAK_EVENT, { detail: { reason, minutes } })); } catch { /* pas de fenêtre */ }
}

const markInput = () => { lastInput = Date.now(); };

function ensureListening(): void {
  if (listening || typeof window === 'undefined') return;
  listening = true;
  for (const ev of ['pointerdown', 'keydown', 'touchstart', 'wheel']) window.addEventListener(ev, markInput, { passive: true, capture: true });
}

/** Un pas du chrono (exporté pour les tests). */
export function tickChrono(now = Date.now(), visible = true): void {
  if (!sources.size || !visible || now < pausedUntil || now - lastInput > IDLE_MS) return;
  const s = read();
  if (s.lastAt && now - s.lastAt > NATURAL_BREAK_MS) {
    s.cont = 0;
    s.nextNudge = LONG_WORK_SEC;
  }
  const step = s.lastAt && now - s.lastAt < TICK_MS * 2 ? Math.round((now - s.lastAt) / 1000) : TICK_MS / 1000;
  const day = localYmd(new Date(now));
  s.days[day] = (s.days[day] || 0) + step;
  s.cont += step;
  s.lastAt = now;
  if (s.cont >= s.nextNudge) {
    s.nextNudge = s.cont + SNOOZE_SEC;
    write(s);
    emit('long', Math.round(s.cont / 60));
    return;
  }
  write(s);
}

/** Compte de l'élève connecté (les minutes sont rangées par compte). */
export function setStudyChronoUser(userId: string): void {
  if (userId) uid = userId;
}

/** Le chrono compte tant qu'au moins une source (mini-leçon, test…) est ouverte. Renvoie la fonction d'arrêt. */
export function startStudyActivity(source: string, userId?: string): () => void {
  if (userId) uid = userId;
  ensureListening();
  sources.add(source);
  lastInput = Date.now();
  if (!timer && typeof window !== 'undefined') {
    timer = setInterval(() => tickChrono(Date.now(), typeof document === 'undefined' || document.visibilityState === 'visible'), TICK_MS);
  }
  return () => {
    sources.delete(source);
    if (!sources.size && timer) { clearInterval(timer); timer = null; }
  };
}

/** Hausse brutale d'erreurs tard le soir (21 h – 5 h) : 5 erreurs sur les 8 dernières réponses, bien plus qu'avant. */
export function lateErrorSpike(list: { t: number; ok: boolean }[], now: number): boolean {
  const hour = new Date(now).getHours();
  if (hour >= 5 && hour < 21) return false;
  const recent = list.filter((a) => now - a.t < 20 * 60_000);
  if (recent.length < 8) return false;
  const last8 = recent.slice(-8);
  const errors = last8.filter((a) => !a.ok).length;
  if (errors < 5) return false;
  const before = recent.slice(0, -8);
  if (before.length < 4) return true;
  const beforeRate = before.filter((a) => !a.ok).length / before.length;
  return errors / 8 >= Math.max(0.6, beforeRate * 2);
}

/** Chaque réponse d'une mini-leçon ou d'un test (pour la suggestion du soir). */
export function reportStudyAnswer(ok: boolean, now = Date.now()): void {
  answers = [...answers, { t: now, ok }].slice(-20);
  if (now - lateNudgeAt < LATE_COOLDOWN_MS) return;
  if (lateErrorSpike(answers, now)) {
    lateNudgeAt = now;
    answers = [];
    emit('late_errors', Math.round(read().cont / 60));
  }
}

/** « Pause 5 min » : le chrono s'arrête, le travail continu repart de zéro. */
export function takeStudyBreak(minutes = 5, now = Date.now()): void {
  pausedUntil = now + minutes * 60_000;
  const s = read();
  s.cont = 0;
  s.nextNudge = LONG_WORK_SEC;
  write(s);
}
export function endStudyBreak(): void {
  pausedUntil = 0;
  lastInput = Date.now();
}

/** Minutes de travail réel : aujourd'hui et les 7 derniers jours (aujourd'hui en dernier). */
export function getStudyMinutes(userId: string, today: string = localYmd()): { today: number; week: { ymd: string; min: number }[] } {
  const prev = uid;
  uid = userId;
  const s = read();
  uid = prev;
  const week: { ymd: string; min: number }[] = [];
  const [y, m, d] = today.split('-').map(Number);
  for (let i = 6; i >= 0; i--) {
    const ymd = localYmd(new Date(y, m - 1, d - i));
    week.push({ ymd, min: Math.round((s.days[ymd] || 0) / 60) });
  }
  return { today: week[6].min, week };
}

/** Tests uniquement. */
export function __resetChrono(userId = 'test'): void {
  uid = userId;
  sources.clear();
  if (timer) { clearInterval(timer); timer = null; }
  answers = [];
  lateNudgeAt = 0;
  pausedUntil = 0;
  lastInput = Date.now();
}
export function __setLastInput(t: number): void { lastInput = t; }
