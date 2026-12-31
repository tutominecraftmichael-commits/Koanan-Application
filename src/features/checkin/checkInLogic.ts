/**
 * CHECK-IN « COMMENT ÉTAIT TA JOURNÉE ? » (fondateur, étape 1, 2026-12-15) — logique et stockage.
 * La question n'est posée qu'après une journée chargée, en fin d'après-midi ou en soirée, et jamais plus
 * d'une fois toutes les 48 h (réponse donnée OU « Plus tard » : les deux comptent).
 * Les réponses sont gardées sur le téléphone (par compte). « Amis » / « communauté » : publiées dans la
 * Communauté d'entraide (étape 2, src/features/community/communityApi.ts → shareCheckIn).
 */
import type { ClassSlot } from '../../types';
import { toMinutes } from '../../lib/timetableLayout';

export type CheckInMood = 'great' | 'ok' | 'tired' | 'hard';
export type CheckInVisibility = 'private' | 'friends' | 'public';

export interface CheckInEntry {
  id: string;
  userId: string;
  createdAt: string; // ISO
  mood: CheckInMood;
  message: string;
  visibility: CheckInVisibility;
  dayLoadHours: number;
  /** Amis / communauté : date de publication dans la communauté (absente tant que ce n'est pas envoyé) */
  sharedAt?: string;
}

export interface CheckInHistory {
  /** Dernière fois que la question a reçu une réponse ou a été écartée (« Plus tard »), en ms. */
  lastCheckInPromptAt: number | null;
  entries: CheckInEntry[];
}

/** Charge du jour d'après l'emploi du temps : matières différentes, heures de cours, devoir aujourd'hui. */
export interface DayLoad { subjects: number; hours: number; hasEvaluation: boolean }

export const CHECKIN_WINDOW = { start: 16 * 60 + 30, end: 21 * 60 + 30 }; // 16 h 30 – 21 h 30
export const CHECKIN_MIN_SUBJECTS = 4;
export const CHECKIN_MIN_HOURS = 5;
export const CHECKIN_COOLDOWN_MS = 48 * 60 * 60 * 1000;
const MAX_ENTRIES = 120;

/** Jour de la semaine au format de l'EDT : 0 = lundi … 6 = dimanche. */
export const edtDay = (d: Date) => (d.getDay() + 6) % 7;

export function dayLoad(slots: ClassSlot[], now: Date, hasEvaluationToday = false): DayLoad {
  const today = slots.filter((s) => s.dayOfWeek === edtDay(now));
  const minutes = today.reduce((sum, s) => {
    const a = toMinutes(s.startTime);
    const b = toMinutes(s.endTime);
    return a !== null && b !== null && b > a ? sum + (b - a) : sum;
  }, 0);
  return {
    subjects: new Set(today.map((s) => s.subjectId)).size,
    hours: Math.round((minutes / 60) * 10) / 10,
    hasEvaluation: hasEvaluationToday,
  };
}

/**
 * Vrai seulement si les 3 conditions sont réunies :
 * 1. il est entre 16 h 30 et 21 h 30 ;
 * 2. journée chargée : au moins 4 matières, ou au moins 5 h de cours, ou un devoir / une interro / un examen aujourd'hui ;
 * 3. pas de réponse ni de « Plus tard » depuis moins de 48 h.
 */
export function shouldTriggerDailyCheckIn(schedule: DayLoad, userHistory: Pick<CheckInHistory, 'lastCheckInPromptAt'>, now = new Date()): boolean {
  const minute = now.getHours() * 60 + now.getMinutes();
  const inWindow = minute >= CHECKIN_WINDOW.start && minute <= CHECKIN_WINDOW.end;
  const busy = schedule.subjects >= CHECKIN_MIN_SUBJECTS || schedule.hours >= CHECKIN_MIN_HOURS || schedule.hasEvaluation;
  const last = userHistory.lastCheckInPromptAt;
  const rested = !last || now.getTime() - last >= CHECKIN_COOLDOWN_MS;
  return inWindow && busy && rested;
}

// ------------------------------------------------------------------ stockage (téléphone, par compte)
const key = (uid: string) => `konan_checkin_v1_${uid}`;

export function readCheckInHistory(uid: string): CheckInHistory {
  try {
    const raw = JSON.parse(localStorage.getItem(key(uid)) || 'null');
    return {
      lastCheckInPromptAt: Number(raw?.lastCheckInPromptAt) || null,
      entries: Array.isArray(raw?.entries) ? raw.entries : [],
    };
  } catch {
    return { lastCheckInPromptAt: null, entries: [] };
  }
}

function write(uid: string, h: CheckInHistory) {
  try { localStorage.setItem(key(uid), JSON.stringify({ ...h, entries: h.entries.slice(0, MAX_ENTRIES) })); } catch { /* stockage plein : sans gravité */ }
}

/** L'élève a répondu « Fatigué » ou « Difficile » ce jour-là : son programme du soir est raccourci (dailyQuests.ts). */
export function tiredOn(uid: string, ymd: string): boolean {
  const last = readCheckInHistory(uid).entries[0];
  if (!last || (last.mood !== 'tired' && last.mood !== 'hard')) return false;
  const d = new Date(last.createdAt);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` === ymd;
}

/** « Plus tard » ou fermeture : la question ne revient pas avant 48 h. */
export function dismissCheckIn(uid: string, now = Date.now()) {
  write(uid, { ...readCheckInHistory(uid), lastCheckInPromptAt: now });
}

/** Check-in publié dans la communauté (ou refusé pour de bon) : on ne le renvoie plus. */
export function markCheckInShared(uid: string, entryId: string, now = new Date()) {
  const h = readCheckInHistory(uid);
  write(uid, { ...h, entries: h.entries.map((e) => (e.id === entryId ? { ...e, sharedAt: now.toISOString() } : e)) });
}

export function saveCheckIn(uid: string, input: { mood: CheckInMood; message: string; visibility: CheckInVisibility; dayLoadHours: number }, now = new Date()): CheckInEntry {
  const entry: CheckInEntry = {
    id: `ci_${now.getTime().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
    userId: uid,
    createdAt: now.toISOString(),
    mood: input.mood,
    message: input.message.trim().slice(0, 280),
    visibility: input.visibility,
    dayLoadHours: input.dayLoadHours,
  };
  const h = readCheckInHistory(uid);
  write(uid, { lastCheckInPromptAt: now.getTime(), entries: [entry, ...h.entries] });
  return entry;
}
