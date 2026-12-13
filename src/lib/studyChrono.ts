/**
 * KONAN V2 (lot E) — Chrono discret du travail réel et suggestion de pause (anti-burnout).
 *
 * - Compte seulement pendant une mini-leçon / un test, appli visible, et si l'élève a touché l'écran
 *   dans les 2 dernières minutes (sinon il est en pause automatique). Jamais affiché pendant la leçon,
 *   jamais bloquant : il sert aux statistiques (minutes par jour) et à la suggestion de pause.
 * - Au bout du bloc de travail du rythme (25 min ou 50 min), la pause est OBLIGATOIRE (2026-12-13) :
 *   elle commence à la fin de la mini-leçon en cours. Erreurs en série tard le soir : simple proposition
 *   « Pause 5 min » / « Je continue ».
 * - Plus de 5 min sans travailler = une vraie pause : le compteur de travail continu repart de zéro.
 */
import { localYmd } from './curriculum/reviewMemory';

export const LONG_WORK_SEC = 45 * 60;
/**
 * Rythme de travail selon la méthode choisie dans l'EDT (2026-12-10) : Pomodoro = pause de 5 min toutes les
 * 25 min ; Time Blocking = 15 min toutes les 75 min ; sinon 5 min après 45 min.
 * Accueil anti-burnout (2026-12-12) : blocs 50/10 = pause de 10 min toutes les 50 min.
 */
let workSec = LONG_WORK_SEC;
let pauseMinutes = 5;
type RhythmMethod = 'pomodoro' | 'blocks_50_10' | 'time_blocking';
const RHYTHMS: Record<RhythmMethod, { work: number; pause: number }> = {
  pomodoro: { work: 25, pause: 5 },
  blocks_50_10: { work: 50, pause: 10 },
  time_blocking: { work: 75, pause: 15 },
};
let rhythmMethod: RhythmMethod | null = null;
export function setWorkRhythm(method: string | null | undefined): void {
  const next: RhythmMethod | null = method === 'pomodoro' || method === 'blocks_50_10' ? method
    : method === 'time_blocking' || method === 'deep_work' ? 'time_blocking' : null;
  if (next === rhythmMethod) return;
  rhythmMethod = next;
  workSec = next ? RHYTHMS[next].work * 60 : LONG_WORK_SEC;
  pauseMinutes = next ? RHYTHMS[next].pause : 5;
  try {
    const s = read();
    s.nextNudge = Math.max(workSec, s.cont + 60);
    write(s);
  } catch { /* stockage indisponible */ }
}
export function workRhythm(): { workMinutes: number; pauseMinutes: number; method: RhythmMethod | null } {
  return { workMinutes: Math.round(workSec / 60), pauseMinutes, method: rhythmMethod };
}
const SNOOZE_SEC = 20 * 60;
const IDLE_MS = 2 * 60_000;
const NATURAL_BREAK_MS = 5 * 60_000;
const TICK_MS = 5_000;
const LATE_COOLDOWN_MS = 30 * 60_000;
export const BREAK_EVENT = 'konan-break-suggestion';

export type BreakReason = 'long' | 'late_errors';

interface ChronoStore {
  days: Record<string, number>; // AAAA-MM-JJ -> secondes de travail réel
  subj: Record<string, Record<string, number>>; // matière (clé de carte) -> AAAA-MM-JJ -> secondes
  cont: number; // secondes de travail continu
  lastAt: number; // dernier instant compté (ms)
  nextNudge: number; // seuil de travail continu pour la prochaine suggestion
  /** Pause en cours : fin (ms) et durée (min), gardées si l'appli est fermée puis rouverte. */
  pauseEnd?: number;
  pauseLen?: number;
}

const KEY = (uid: string) => `konan_v2_studytime_${uid}`;

let uid = 'local_student';
/** Sources ouvertes (mini-leçon, test…) et leur matière ; la dernière ouverte reçoit le temps. */
const sources = new Map<string, string | undefined>();
let timer: ReturnType<typeof setInterval> | null = null;
let lastInput = Date.now();
let answers: { t: number; ok: boolean }[] = [];
let lateNudgeAt = 0;
let pausedUntil = 0;
let listening = false;

function read(): ChronoStore {
  try {
    const p = JSON.parse(localStorage.getItem(KEY(uid)) || 'null');
    if (p && typeof p.days === 'object') {
      return {
        days: p.days,
        subj: p.subj && typeof p.subj === 'object' ? p.subj : {},
        cont: Number(p.cont) || 0,
        lastAt: Number(p.lastAt) || 0,
        nextNudge: Number(p.nextNudge) || workSec,
        ...(Number(p.pauseEnd) > 0 ? { pauseEnd: Number(p.pauseEnd), pauseLen: Number(p.pauseLen) || 5 } : {}),
      };
    }
  } catch {
    // illisible
  }
  return { days: {}, subj: {}, cont: 0, lastAt: 0, nextNudge: workSec };
}
function write(s: ChronoStore): void {
  const keys = Object.keys(s.days).sort();
  for (const k of keys.slice(0, Math.max(0, keys.length - 120))) delete s.days[k];
  const oldest = keys.length > 120 ? keys[keys.length - 120] : '';
  if (oldest) for (const m of Object.values(s.subj)) for (const k of Object.keys(m)) if (k < oldest) delete m[k];
  try { localStorage.setItem(KEY(uid), JSON.stringify(s)); } catch { /* stockage plein */ }
}

/**
 * `mandatory` (fondateur, 2026-12-13 : « bosser 50 min / pause 10, est-ce que c'est vraiment fait ? ») :
 * la pause du rythme (25/5, 50/10) est OBLIGATOIRE, l'élève ne peut plus la sauter. La suggestion
 * « erreurs en série tard le soir » reste une simple proposition.
 */
function emit(reason: BreakReason, minutes: number): void {
  const mandatory = reason === 'long' && rhythmMethod !== null;
  try { window.dispatchEvent(new CustomEvent(BREAK_EVENT, { detail: { reason, minutes, pause: pauseMinutes, method: rhythmMethod, mandatory } })); } catch { /* pas de fenêtre */ }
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
  if (s.pauseEnd && now < s.pauseEnd) { pausedUntil = s.pauseEnd; return; } // pause commencée avant de rouvrir l'appli
  if (s.lastAt && now - s.lastAt > NATURAL_BREAK_MS) {
    s.cont = 0;
    s.nextNudge = workSec;
  }
  const step = s.lastAt && now - s.lastAt < TICK_MS * 2 ? Math.round((now - s.lastAt) / 1000) : TICK_MS / 1000;
  const day = localYmd(new Date(now));
  s.days[day] = (s.days[day] || 0) + step;
  const subject = currentSubject();
  if (subject) {
    const m = (s.subj[subject] ||= {});
    m[day] = (m[day] || 0) + step;
  }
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
export function startStudyActivity(source: string, userId?: string, subjectKey?: string): () => void {
  if (userId) uid = userId;
  ensureListening();
  sources.delete(source); // rouverte : elle devient la plus récente
  sources.set(source, subjectKey);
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
  s.nextNudge = workSec;
  s.pauseEnd = pausedUntil;
  s.pauseLen = minutes;
  write(s);
}
export function endStudyBreak(): void {
  pausedUntil = 0;
  lastInput = Date.now();
  const s = read();
  if (s.pauseEnd) {
    delete s.pauseEnd;
    delete s.pauseLen;
    write(s);
  }
}

/** Pause encore en cours (appli rouverte pendant la pause) : secondes restantes et durée, sinon null. */
export function currentStudyBreak(userId?: string, now = Date.now()): { leftSec: number; minutes: number } | null {
  const s = userId ? readFor(userId) : read();
  if (!s.pauseEnd || now >= s.pauseEnd) return null;
  return { leftSec: Math.ceil((s.pauseEnd - now) / 1000), minutes: s.pauseLen || 5 };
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

/** Matière de la source ouverte le plus récemment (celle qui a une matière). */
function currentSubject(): string | undefined {
  let found: string | undefined;
  for (const subject of sources.values()) if (subject) found = subject;
  return found;
}

/** Clé de carte d'une matière (Physique et Chimie, Histoire et Géographie séparées ; Maths = Numérique + Géométrie). */
export function subjectCardKey(subjectId: string, volet?: string): string {
  return (subjectId === 'physique_chimie' || subjectId === 'histoire_geo') && volet ? `${subjectId}:${volet}` : subjectId;
}

function readFor(userId: string): ChronoStore {
  const prev = uid;
  uid = userId;
  const s = read();
  uid = prev;
  return s;
}

function lastDays(today: string, n: number): string[] {
  const [y, m, d] = today.split('-').map(Number);
  const out: string[] = [];
  for (let i = n - 1; i >= 0; i--) out.push(localYmd(new Date(y, m - 1, d - i)));
  return out;
}

/** Minutes de travail réel dans une matière, jour par jour (aujourd'hui en dernier). */
export function getSubjectMinutes(userId: string, subjectKey: string, days = 7, today: string = localYmd()): { ymd: string; min: number }[] {
  const m = readFor(userId).subj[subjectKey] || {};
  return lastDays(today, days).map((ymd) => ({ ymd, min: Math.round((m[ymd] || 0) / 60) }));
}

/** Minutes de travail réel par matière sur les `days` derniers jours (0 = depuis le début). */
export function getMinutesBySubject(userId: string, days = 7, today: string = localYmd()): Record<string, number> {
  const s = readFor(userId);
  const keep = days > 0 ? new Set(lastDays(today, days)) : null;
  const out: Record<string, number> = {};
  for (const [key, m] of Object.entries(s.subj)) {
    let sec = 0;
    for (const [ymd, v] of Object.entries(m)) if (!keep || keep.has(ymd)) sec += v;
    out[key] = Math.round(sec / 60);
  }
  return out;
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
