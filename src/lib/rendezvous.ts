/**
 * LES RENDEZ-VOUS AVEC KONAN (fondateur, 2026-12-29 : « KONAN maître de maison »), étape 1.
 *
 * KONAN fixe 3 rendez-vous par semaine d'après l'emploi du temps, reçoit l'élève, demande s'il y a un devoir,
 * puis IMPOSE le programme. Son autorité vient des faits (« c'est dans 2 jours et ta préparation est à 35 % »),
 * jamais de la peur ni de la punition.
 *
 * Règles :
 * - rien après 23 h : une séance dure environ 45 min, donc elle ne commence jamais après 21 h 30 (et on accepte un
 *   retard jusqu'à 22 h 15) ;
 * - un jour chargé (cours finis à 17 h ou plus tard, 7 h de cours) est évité quand c'est possible ;
 * - devoir dans 3 jours au plus : toute la séance ; dans 4 à 7 jours : le devoir d'abord, puis une matière ;
 *   plus loin : noté, programme normal ; pas de devoir : 2 matières ;
 * - un devoir qui tombe avant le prochain rendez-vous fait avancer (ou ajouter) un rendez-vous ;
 * - dans une matière, comme un vrai maître de maison (fondateur, 2026-12-29 : « même s'il a 5 sur 5, il va faire le
 *   cours aussi ») : 5 questions de départ, puis TOUJOURS le cours expliqué, récité, un exemple fait ensemble, les
 *   exercices et ce qu'on écrit dans le cahier. S'il reste du temps, KONAN reprend une autre leçon (≈ 20 min par matière).
 *
 * Calcul pur, testé à part : aucun accès au stockage (voir rendezvousStore.ts).
 */
import type { ClassSlot } from '../types';
import type { StemSubCategory } from './curriculum/types';
import type { HomeworkItem } from './homework';
import { addDays, dateLabel, daysUntil, homeworkPhrase, READY_SCORE } from './homework';
import { deLabel } from './frenchText';
import { needScore, type SubjectNeed } from './studyNeed';

// ---------------------------------------------------------------- Heures

export const SESSION_MINUTES = 45;
/** Dernière heure proposée pour un rendez-vous. */
export const LATEST_START = 21 * 60 + 30;
/** En retard, on peut encore commencer jusque-là (la séance finit à 23 h). */
export const LAST_CALL = 22 * 60 + 15;
/** Mur : plus de travail après cette heure. */
export const DAY_WALL = 23 * 60;
export const DAY_OPEN = 6 * 60;
/** Repos entre le retour à la maison et le travail. */
const REST_AFTER_CLASS = 60;
const EARLIEST_AFTERNOON = 16 * 60;
/** Sans cours ce jour-là, rien avant 8 h. */
const EARLIEST_FREE_DAY = 8 * 60;
const DEFAULT_WEEKDAY_START = 18 * 60 + 30;
const HEAVY_END = 17 * 60;
const HEAVY_MINUTES = 7 * 60;

export const DAY_NAMES = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;

type Slots = Pick<ClassSlot, 'dayOfWeek' | 'startTime' | 'endTime'>[];

/** « 18 h 30 », « 16 h » : jamais coupé en deux lignes. */
export function hourLabel(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h}\u00a0h\u00a0${String(m).padStart(2, '0')}` : `${h}\u00a0h`;
}

export function weekdayOf(ymd: string): number {
  const [y, m, d] = ymd.split('-').map(Number);
  return (new Date(y, m - 1, d).getDay() + 6) % 7; // 0 = lundi
}

function minutesOf(hhmm: string): number | null {
  const m = /^(\d{1,2}):(\d{2})/.exec(String(hhmm || ''));
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
}

const ceil30 = (n: number) => Math.ceil(n / 30) * 30;

/** « le mardi et le jeudi » */
function joinDays(days: number[]): string {
  const names = days.map((d) => `le ${DAY_NAMES[d]}`);
  return names.length > 1 ? `${names.slice(0, -1).join(', ')} et ${names[names.length - 1]}` : names[0] || '';
}

export interface DayLoad { lastEnd: number | null; minutes: number }

/** Cours d'un jour de la semaine (0 = lundi). */
export function loadOfDay(slots: Slots, day: number): DayLoad {
  let lastEnd: number | null = null;
  let minutes = 0;
  for (const s of slots) {
    if (s.dayOfWeek !== day) continue;
    const a = minutesOf(s.startTime);
    const b = minutesOf(s.endTime);
    if (a === null || b === null || b <= a) continue;
    minutes += b - a;
    lastEnd = lastEnd === null ? b : Math.max(lastEnd, b);
  }
  return { lastEnd, minutes };
}

export const isHeavy = (load: DayLoad): boolean => (load.lastEnd !== null && load.lastEnd >= HEAVY_END) || load.minutes >= HEAVY_MINUTES;

/** Heure la plus tôt possible ce jour-là : l'élève est rentré de l'école. */
export function earliestStart(slots: Slots, travel: number, day: number): number {
  const { lastEnd } = loadOfDay(slots, day);
  return lastEnd === null ? EARLIEST_FREE_DAY : ceil30(lastEnd + travel);
}

/** Heure proposée par KONAN : 1 h de repos après le retour, jamais avant 16 h ni après 21 h 30. null : jour impossible. */
export function suggestedStart(slots: Slots, travel: number, day: number): number | null {
  const { lastEnd } = loadOfDay(slots, day);
  if (lastEnd === null) return day >= 5 ? EARLIEST_AFTERNOON : slots.length ? 17 * 60 : DEFAULT_WEEKDAY_START;
  if (earliestStart(slots, travel, day) > LATEST_START) return null;
  return Math.min(LATEST_START, Math.max(EARLIEST_AFTERNOON, ceil30(lastEnd + travel + REST_AFTER_CLASS)));
}

// ---------------------------------------------------------------- Proposition des 3 rendez-vous

export interface RdvSlot { day: number; start: number }
export const RDV_PER_WEEK = 3;

/** Coût d'un jour : chargé, beaucoup de cours, séance tardive. Plus c'est bas, mieux c'est. */
function dayCost(slots: Slots, travel: number, day: number): number | null {
  const start = suggestedStart(slots, travel, day);
  if (start === null) return null;
  const load = loadOfDay(slots, day);
  return (isHeavy(load) ? 4 : 0) + load.minutes / 120 + (Math.max(0, start - (19 * 60 + 30)) / 60) * 1.5
    // À égalité : le dimanche prépare le lundi, le vendredi soir et le samedi se reposent
    + (day === 5 ? 0.6 : day === 4 ? 0.3 : 0);
}

/** Les 3 jours les plus légers, espacés, avec un seul jour de week-end. */
export function proposeSlots(slots: Slots, travel: number): RdvSlot[] {
  const cost = Array.from({ length: 7 }, (_, d) => dayCost(slots, travel, d));
  let best: { days: number[]; score: number } | null = null;
  for (let a = 0; a < 7; a++) for (let b = a + 1; b < 7; b++) for (let c = b + 1; c < 7; c++) {
    const days = [a, b, c];
    if (days.some((d) => cost[d] === null)) continue;
    const gaps = [b - a, c - b, a + 7 - c];
    const weekend = days.filter((d) => d >= 5).length;
    const score = days.reduce((s, d) => s + (cost[d] as number), 0)
      + gaps.reduce((s, g) => s + (g === 1 ? 5 : g >= 4 ? 1.5 : 0), 0)
      + (weekend === 1 ? 0 : 2);
    if (!best || score < best.score - 1e-9) best = { days, score };
  }
  const days = best?.days || [2, 4, 6];
  return days.map((day) => ({ day, start: suggestedStart(slots, travel, day) ?? LATEST_START }));
}

/** Ce que KONAN dit de sa proposition : les faits de l'emploi du temps. */
export function proposalReason(slots: Slots, chosen: RdvSlot[]): string {
  if (!slots.length) return 'Je n’ai pas ton emploi du temps, alors j’ai pris trois moments calmes. Change ce qui ne va pas.';
  const heavy = [0, 1, 2, 3, 4, 5, 6].filter((d) => isHeavy(loadOfDay(slots, d)) && !chosen.some((c) => c.day === d));
  if (!heavy.length) return 'J’ai regardé ton emploi du temps et j’ai espacé nos rendez-vous.';
  if (heavy.length > 3) return 'Tu as beaucoup de journées longues. J’ai pris les plus légères.';
  const days = joinDays(heavy);
  return `${days.charAt(0).toUpperCase()}${days.slice(1)}, tes journées sont longues. On laisse ${heavy.length > 1 ? 'ces soirs-là' : 'ce soir-là'}.`;
}

export type SlotCheck = { ok: true } | { ok: false; message: string; suggestion: number };

/** L'élève change une heure : KONAN accepte, ou refuse en disant pourquoi et propose la bonne. */
export function checkTime(slots: Slots, travel: number, day: number, start: number): SlotCheck {
  if (start > LATEST_START) {
    return {
      ok: false,
      message: `Non, ${hourLabel(start)}, c’est trop tard : on finirait vers ${hourLabel(start + SESSION_MINUTES)}, et c’est en dormant que tu retiens. ${hourLabel(LATEST_START)} au plus tard.`,
      suggestion: LATEST_START,
    };
  }
  const min = earliestStart(slots, travel, day);
  if (start < min) {
    const { lastEnd } = loadOfDay(slots, day);
    return {
      ok: false,
      message: lastEnd === null
        ? `Non, avant ${hourLabel(EARLIEST_FREE_DAY)}, c’est l’heure de dormir.`
        : `Non, le ${DAY_NAMES[day]} tu finis les cours à ${hourLabel(lastEnd)}. Le temps de rentrer, on ne peut pas avant ${hourLabel(min)}.`,
      suggestion: min,
    };
  }
  return { ok: true };
}

/** Jour possible ? (cours finis trop tard : KONAN refuse ce jour) */
export function checkDay(slots: Slots, travel: number, day: number): { ok: true } | { ok: false; message: string } {
  return suggestedStart(slots, travel, day) === null
    ? { ok: false, message: `Non, le ${DAY_NAMES[day]} tu rentres trop tard. Ce soir-là, tu te reposes.` }
    : { ok: true };
}

// ---------------------------------------------------------------- Prochain rendez-vous

export interface RdvPlan {
  /** Minutes de trajet après les cours. */
  travel: number;
  slots: RdvSlot[];
  /** Mis en place à ce moment : un rendez-vous d'avant n'est pas « manqué ». */
  since: { ymd: string; minute: number };
}

/** Rendez-vous déplacé ou ajouté : pour un devoir, ou « on se voit demain » un jour difficile. */
export interface RdvExtra {
  ymd: string;
  start: number;
  homeworkId?: string;
  /** Rendez-vous habituel remplacé (AAAA-MM-JJ) : il n'a plus lieu. */
  replaces?: string;
}

export interface RdvDoneItem {
  subjectKey: string;
  volet?: StemSubCategory;
  kind: RdvTaskKind;
  homeworkId?: string;
  lessons: number;
  correct: number;
  total: number;
}
export interface RdvDone { ymd: string; at: number; minutes: number; items: RdvDoneItem[] }

export interface RdvOccurrence { ymd: string; start: number; extra?: RdvExtra }
export interface Now { ymd: string; minute: number }

export function nowOf(d: Date = new Date()): Now {
  return { ymd: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, minute: d.getHours() * 60 + d.getMinutes() };
}

/** Rendez-vous entre `from` et `from + days` (jours inclus), dans l'ordre. */
export function occurrences(plan: RdvPlan, extras: RdvExtra[], from: string, days = 14): RdvOccurrence[] {
  const replaced = new Set(extras.map((e) => e.replaces).filter(Boolean));
  const out: RdvOccurrence[] = [];
  for (let i = 0; i <= days; i++) {
    const ymd = addDays(from, i);
    if (ymd < plan.since.ymd) continue;
    const slot = plan.slots.find((s) => s.day === weekdayOf(ymd));
    const extra = extras.find((e) => e.ymd === ymd);
    if (slot && !replaced.has(ymd)) out.push({ ymd, start: slot.start, ...(extra ? { extra } : {}) });
    else if (extra) out.push({ ymd, start: extra.start, extra });
  }
  return out;
}

export type RdvState = 'later' | 'today' | 'now' | 'late';
export interface NextRdv extends RdvOccurrence { state: RdvState }

/** `closed` : jours où la séance est faite ou reportée. */
export function nextRendezvous(plan: RdvPlan, extras: RdvExtra[], closed: Set<string>, now: Now): NextRdv | null {
  for (const o of occurrences(plan, extras, now.ymd, 21)) {
    if (closed.has(o.ymd)) continue;
    if (o.ymd !== now.ymd) return { ...o, state: 'later' };
    if (now.minute > LAST_CALL) continue;
    // Horaires choisis après l'heure du rendez-vous : celui d'aujourd'hui est déjà passé
    if (plan.since.ymd === o.ymd && !o.extra && o.start < plan.since.minute) continue;
    return { ...o, state: now.minute < o.start - 15 ? 'today' : now.minute <= o.start + 15 ? 'now' : 'late' };
  }
  return null;
}

/** Dernier rendez-vous manqué des 3 jours passés, si aucune séance n'a été faite depuis. */
export function lastMissed(plan: RdvPlan, extras: RdvExtra[], closed: Set<string>, now: Now): RdvOccurrence | null {
  const from = addDays(now.ymd, -3);
  const past = occurrences(plan, extras, from, 2).filter((o) => o.ymd < now.ymd
    && !(plan.since.ymd === o.ymd && !o.extra && o.start < plan.since.minute));
  const last = past[past.length - 1];
  if (!last || [...closed].some((d) => d >= last.ymd)) return null;
  return last;
}

/** « aujourd'hui », « demain », « jeudi », « jeudi 14 janvier ». */
export function dayLabel(ymd: string, today: string): string {
  const n = daysUntil(ymd, today);
  if (n === 0) return 'aujourd’hui';
  if (n === 1) return 'demain';
  if (n > 1 && n < 7) return DAY_NAMES[weekdayOf(ymd)];
  if (n < 0 && n > -7) return DAY_NAMES[weekdayOf(ymd)];
  return dateLabel(ymd);
}

// ---------------------------------------------------------------- Un devoir avant le prochain rendez-vous

/** Devoirs à venir (demain et après), un par matière, le plus proche d'abord. */
export function upcomingHomework<T extends Pick<HomeworkItem, 'date' | 'subjectKey'>>(list: T[], today: string, maxDays = 400): T[] {
  const seen = new Set<string>();
  return [...list].sort((a, b) => a.date.localeCompare(b.date)).filter((h) => {
    const n = daysUntil(h.date, today);
    if (n < 1 || n > maxDays || seen.has(h.subjectKey)) return false;
    seen.add(h.subjectKey);
    return true;
  });
}

export interface ExtraInput {
  plan: RdvPlan;
  extras: RdvExtra[];
  homework: Pick<HomeworkItem, 'id' | 'date' | 'createdAt'>[];
  done: RdvDone[];
  closed: Set<string>;
  slots: Slots;
  now: Now;
}

/**
 * Rendez-vous avancés ou ajoutés pour un devoir de la semaine qui tomberait avant le prochain rendez-vous.
 * Le rendez-vous habituel qui tombe le jour du devoir ou le lendemain est déplacé ; plus loin, on en ajoute un.
 */
export function planExtras(input: ExtraInput): RdvExtra[] {
  const { plan, homework, done, closed, slots, now } = input;
  const byId = new Map(homework.map((h) => [h.id, h]));
  // Devoir supprimé ou avancé : son rendez-vous n'a plus de raison d'être
  let extras = input.extras.filter((e) => {
    if (e.ymd < addDays(now.ymd, -7)) return false;
    if (!e.homeworkId || e.ymd < now.ymd) return true;
    const hw = byId.get(e.homeworkId);
    return Boolean(hw && e.ymd < hw.date);
  });
  const soon = [...homework].filter((h) => { const n = daysUntil(h.date, now.ymd); return n >= 1 && n <= 7; }).sort((a, b) => a.date.localeCompare(b.date));
  for (const hw of soon) {
    if (done.some((d) => d.items.some((i) => i.homeworkId === hw.id))) continue;
    const before = occurrences(plan, extras, now.ymd, daysUntil(hw.date, now.ymd) - 1)
      .filter((o) => !closed.has(o.ymd) && !(o.ymd === now.ymd && (now.minute > LAST_CALL || (plan.since.ymd === o.ymd && !o.extra && o.start < plan.since.minute))));
    if (before.length) continue;
    let best: { ymd: string; start: number; cost: number } | null = null;
    for (let i = 0; i < daysUntil(hw.date, now.ymd); i++) {
      const ymd = addDays(now.ymd, i);
      if (closed.has(ymd)) continue;
      const day = weekdayOf(ymd);
      let start = suggestedStart(slots, plan.travel, day);
      if (start === null) continue;
      if (i === 0) start = Math.max(start, ceil30(now.minute + 10));
      if (start > LATEST_START) continue;
      const load = loadOfDay(slots, day);
      const cost = (isHeavy(load) ? 3 : 0) + load.minutes / 240 + i * 0.6;
      if (!best || cost < best.cost - 1e-9) best = { ymd, start, cost };
    }
    if (!best) continue;
    const after = occurrences(plan, extras, hw.date, 1).find((o) => !o.extra && !closed.has(o.ymd));
    extras = [...extras, { ymd: best.ymd, start: best.start, homeworkId: hw.id, ...(after ? { replaces: after.ymd } : {}) }];
  }
  const same = extras.length === input.extras.length && extras.every((e, i) => e === input.extras[i]);
  return same ? input.extras : extras;
}

/** Jours proposés pour un devoir : les prochains cours de la matière (hors vacances) ; sans emploi du temps, les 6 prochains jours. */
export function homeworkDays(classDays: number[] | undefined, today: string, isOff: (ymd: string) => boolean, count = 6): string[] {
  const out: string[] = [];
  for (let n = 1; n <= 35 && out.length < count; n++) {
    const ymd = addDays(today, n);
    if (isOff(ymd)) continue;
    if (!classDays?.length || classDays.includes(weekdayOf(ymd))) out.push(ymd);
  }
  return out;
}

// ---------------------------------------------------------------- Le programme imposé

export type RdvTaskKind = 'comprendre' | 'devoir' | 'cours';
export interface ProgrammeItem {
  kind: RdvTaskKind;
  subjectKey: string;
  homeworkId?: string;
  /** La raison du choix : un fait. */
  why: string;
  /** Les autres faits qui ont compté (rien n'est pris au hasard). */
  facts?: string[];
}

export interface ProgrammeInput {
  today: string;
  /** `school` : nom de la matière à l'école (« Physique-Chimie » pour Physique). */
  cards: { key: string; title: string; subjectId: string; school?: string }[];
  /** Jours de cours par carte (0 = lundi ; vide = pas d'emploi du temps). */
  classDays: Record<string, number[]>;
  /** Heure du cours (minutes) par carte et par jour. */
  classStarts?: Record<string, Partial<Record<number, number>>>;
  weights: Record<string, number>;
  /** Devoirs à venir (≥ demain), avec la préparation de leurs chapitres (%). */
  homework: (Pick<HomeworkItem, 'id' | 'subjectKey' | 'kind' | 'date'> & { readiness: number; /** Mini-leçons encore à travailler */ pending?: number })[];
  /** Ce dont chaque matière a besoin : niveau sur ce que la classe a vu, erreurs pas réglées, questions à revoir (2026-12-31). */
  needs?: Record<string, SubjectNeed>;
  minutes14: Record<string, number>;
  /** Dernière séance de rendez-vous par matière. */
  lastRdv: Record<string, string>;
  /** « Je n'ai pas compris ce cours » : on commence par lui. */
  lost?: { subjectKey: string } | null;
  /** « J'ai eu une mauvaise note » : cette matière passe avant les autres. */
  badMark?: { subjectKey: string } | null;
  /** Fatigue, problème : une seule matière. */
  short?: boolean;
  /** Vacances : pas de cours demain. */
  holiday?: boolean;
  seed: string;
}

export const NEAR_DAYS = 3;
export const WEEK_DAYS = 7;

function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619) >>> 0;
  return h;
}

const capital = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

/** Prochain jour de cours de la matière, dans 1 à 7 jours. */
function nextClassIn(days: number[] | undefined, today: string): number | null {
  if (!days?.length) return null;
  for (let n = 1; n <= 7; n++) if (days.includes((weekdayOf(today) + n) % 7)) return n;
  return null;
}

function inDays(n: number): string {
  return n === 1 ? 'demain' : n === 2 ? 'après-demain' : `dans ${n} jours`;
}

/** Le programme de la séance : 1 ou 2 matières, chacune avec sa raison (un fait). */
export function buildProgramme(input: ProgrammeInput): ProgrammeItem[] {
  const { today, classDays, weights, minutes14, lastRdv, holiday } = input;
  const max = input.short ? 1 : 2;
  const hasTimetable = Object.values(classDays).some((d) => d.length);
  const cardOf = (key: string) => input.cards.find((c) => c.key === key);
  const items: ProgrammeItem[] = [];
  const taken = (key: string) => items.some((i) => i.subjectKey === key);

  // Deux devoirs le même jour : le moins préparé d'abord
  const homework = upcomingHomework(input.homework.filter((h) => cardOf(h.subjectKey)), today)
    .sort((a, b) => a.date.localeCompare(b.date) || a.readiness - b.readiness);
  const near = homework.filter((h) => daysUntil(h.date, today) <= NEAR_DAYS);
  const week = homework.filter((h) => { const n = daysUntil(h.date, today); return n > NEAR_DAYS && n <= WEEK_DAYS; });

  const addHomework = (h: (typeof homework)[number]) => {
    const title = cardOf(h.subjectKey)!.title;
    const n = daysUntil(h.date, today);
    const what = capital(homeworkPhrase(h, title));
    items.push({
      kind: 'devoir',
      subjectKey: h.subjectKey,
      homeworkId: h.id,
      why: n <= NEAR_DAYS
        ? `${what} est ${inDays(n)}. Ta préparation est à ${h.readiness} %.`
        : `${what} est ${inDays(n)}. On commence maintenant, sans courir.`,
      ...(h.pending ? { facts: [h.pending > 1 ? `Il te reste ${h.pending} mini-leçons à travailler avant ce jour-là.` : 'Il te reste une mini-leçon à travailler avant ce jour-là.'] } : {}),
    });
  };
  const addLost = () => {
    const key = input.lost?.subjectKey;
    if (!key || !cardOf(key)) return;
    // Un devoir proche dans la même matière contient déjà ce cours : le cours pas compris passe quand même en premier
    items.push({ kind: 'comprendre', subjectKey: key, why: 'Tu m’as dit que ce cours n’est pas passé. On commence par lui.' });
  };

  // 1. Devoir demain : rien ne passe avant. Sinon, le cours pas compris d'abord.
  const urgent = near.length > 0 && daysUntil(near[0].date, today) === 1 && near[0].subjectKey !== input.lost?.subjectKey;
  if (urgent) { addHomework(near[0]); addLost(); } else addLost();
  // 2. Devoirs dans 3 jours au plus : toute la séance ; deux devoirs proches se partagent la séance
  for (const h of near) if (!items.some((i) => i.homeworkId === h.id) && items.length < max) addHomework(h);
  if (near.length) return items.slice(0, max);
  // 3. Devoir dans la semaine : d'abord lui, puis une autre matière
  if (week.length && items.length < max) addHomework(week[0]);

  // 4. Matières de cours : la prochaine classe, l'importance dans la série, le besoin (leçons mal sues ou pas faites,
  //    erreurs pas réglées), ce qui n'a pas été vu depuis longtemps
  const pool = input.cards.filter((c) => (weights[c.key] ?? 1) > 0 && !(hasTimetable && !classDays[c.key]?.length));
  const daysSince = (key: string) => (lastRdv[key] ? Math.max(0, -daysUntil(lastRdv[key], today)) : null);
  const score = (key: string) => {
    const n = holiday ? null : nextClassIn(classDays[key], today);
    return (weights[key] ?? 1)
      + needScore(input.needs?.[key])
      + (n === 1 ? 3 : n === 2 ? 1.5 : n === 3 ? 0.75 : 0)
      + Math.min(14, daysSince(key) ?? 14) * 0.35
      - Math.min(3, (minutes14[key] || 0) / 40)
      + (hash(`${input.seed}|${today}|${key}`) % 100) / 1000;
  };
  const ranked = [...pool].sort((a, b) => score(b.key) - score(a.key));
  /** Les faits qui ont fait monter la matière, du plus fort au moins fort. */
  const reasons = (key: string): string[] => {
    const out: string[] = [];
    const n = holiday ? null : nextClassIn(classDays[key], today);
    const since = daysSince(key);
    if (n !== null && n <= 3) {
      const day = (weekdayOf(today) + n) % 7;
      const start = input.classStarts?.[key]?.[day];
      out.push(`Tu as cours ${deLabel(cardOf(key)!.school || cardOf(key)!.title)} ${n <= 2 ? inDays(n) : DAY_NAMES[day]}${start === undefined ? '' : ` à ${hourLabel(start)}`}.`);
    }
    const need = input.needs?.[key];
    if (need && need.errors >= 2) out.push(need.errors <= 10 ? `Tu as ${need.errors} questions ratées à reprendre.` : 'Tu as des questions ratées à reprendre.');
    if (need && need.missing >= 2) out.push(`Ta classe a vu ${need.missing} leçons que tu n’as pas encore faites ici.`);
    if (since !== null && since >= 5) out.push(`On ne l’a pas travaillée ensemble depuis ${since} jours.`);
    if (since === null) out.push(minutes14[key] > 0 ? 'On ne l’a pas encore travaillée ensemble.' : 'Tu ne l’as pas travaillée ces deux dernières semaines.');
    if ((weights[key] ?? 1) >= 4) out.push('C’est une grosse matière dans ta série.');
    return out.length ? out.slice(0, 3) : ['On change de matière à chaque séance.'];
  };
  const course = (key: string): ProgrammeItem => {
    const [why, ...facts] = reasons(key);
    return { kind: 'cours', subjectKey: key, why, facts };
  };
  const mark = input.badMark?.subjectKey;
  if (mark && cardOf(mark) && !taken(mark) && items.length < max) {
    items.push({ kind: 'cours', subjectKey: mark, why: 'Tu m’as parlé de ta note. On reprend ce qui a coincé.' });
  }
  const sameSubject = (key: string) => items.some((i) => cardOf(i.subjectKey)?.subjectId === cardOf(key)?.subjectId);
  for (const strict of [true, false]) {
    for (const c of ranked) {
      if (items.length >= max) break;
      // Pas Physique ET Chimie le même jour s'il y a une autre matière
      if (taken(c.key) || (strict && sameSubject(c.key))) continue;
      items.push(course(c.key));
    }
  }
  return items;
}

/** Ce que KONAN dit en annonçant le programme. */
export function programmeSpeech(items: ProgrammeItem[], titleOf: (key: string) => string): string {
  if (!items.length) return 'Je n’ai pas trouvé de matière à travailler.';
  const first = items[0];
  if (items.length === 1) {
    return first.kind === 'devoir'
      ? `On laisse le reste. Aujourd’hui, c’est ${titleOf(first.subjectKey)}.`
      : `Aujourd’hui, on fait une seule matière : ${titleOf(first.subjectKey)}.`;
  }
  return 'Voilà ce qu’on fait aujourd’hui.';
}

// ---------------------------------------------------------------- Le travail dans une matière

export interface Score { correct: number; total: number }
/** Où en est la classe → questions de départ → cours, récitation, exemple → exercices → (une autre leçon) → cahier. */
export type TaskStage = 'where' | 'test' | 'lesson' | 'exercises' | 'more' | 'cahier' | 'done';

export interface RdvLesson {
  pointId: string;
  /** 'lecon' : la mini-leçon entière (« ce cours n'est pas passé ») ; 'resume' : KONAN fait le cours lui-même. */
  mode: 'lecon' | 'resume';
  /** 'seen' : mini-leçon finie ; il reste à la réciter et à faire l'exemple. */
  state: 'todo' | 'seen' | 'done' | 'skipped';
  /** 0 : première partie ; 1, 2… : leçons ajoutées parce qu'il restait du temps. */
  round: number;
}

export interface RdvTask extends ProgrammeItem {
  stage: TaskStage;
  volet?: StemSubCategory;
  /** Chapitres travaillés (devoir : ceux du devoir ; sinon celui de la classe). */
  chapterIds: string[];
  /** Leçon où en est la classe (pas pour un devoir). */
  pointId?: string;
  /** Leçons du cours, dans l'ordre. */
  lessons: RdvLesson[];
  round: number;
  /** Temps passé sur cette matière (secondes). */
  seconds: number;
  /** Idées dites « pas claires » ou oubliées : leurs questions passent d'abord (identifiants des exercices). */
  unclear: string[];
  /** Leçon proposée pour le temps qui reste. */
  next?: string;
  test?: Score;
  revision?: Score;
  /** Réponses leçon par leçon : avant le cours, puis pendant les exercices. */
  before?: Record<string, Score>;
  after?: Record<string, Score>;
  /** « Le point » (le niveau de l'élève) reste à montrer, avant le cours. */
  point?: boolean;
  /** Devoir : les pièges ont été montrés. */
  traps?: boolean;
}

export const TEST_QUESTIONS = 5;
/** Ce que l'élève sait d'une leçon : un fait (ses réponses du jour, sinon ce qu'il a déjà fait), jamais une note. */
export type LessonLevel = 'solide' | 'revoir' | 'vide';
export function lessonLevel(score: number | null, today?: Score): LessonLevel {
  if (today?.total) return today.correct === today.total ? 'solide' : 'revoir';
  if (score === null) return 'vide';
  return score >= READY_SCORE ? 'solide' : 'revoir';
}

/** Les réponses d'une série, comptées leçon par leçon (ajoutées à celles d'avant). */
export function scoreByLesson(answers: { pointId: string; correct: boolean }[], base: Record<string, Score> = {}): Record<string, Score> {
  const out = { ...base };
  for (const a of answers) {
    const s = out[a.pointId] || { correct: 0, total: 0 };
    out[a.pointId] = { correct: s.correct + (a.correct ? 1 : 0), total: s.total + 1 };
  }
  return out;
}

/** Il reste au moins ce temps : KONAN reprend une autre leçon (8 min quand une a déjà été ajoutée). */
export const MORE_LEFT_SECONDS = 6 * 60;

/**
 * Temps prévu pour une matière : 20 min chacune, 40 min si elle est seule, 15 min un jour de fatigue.
 * `before` : secondes déjà travaillées dans la séance. La deuxième matière prend ce qui reste des 45 min (entre 12 et
 * 26 min) : les deux matières sont faites, et la séance n'est ni trop courte ni trop longue.
 */
export function subjectBudget(subjects: number, short: boolean, before = 0): number {
  if (short) return 15 * 60;
  if (subjects < 2) return 40 * 60;
  return before > 0 ? Math.min(26 * 60, Math.max(12 * 60, SESSION_MINUTES * 60 - before)) : 20 * 60;
}

/** Nombre d'exercices : le cours du jour d'abord, puis quelques-uns d'avant ; moins quand le cours a pris du temps. */
export function exerciseSize(task: Pick<RdvTask, 'round'>, alone: boolean, short: boolean, left = Infinity): { chapter: number; old: number } {
  if (short) return { chapter: 5, old: 1 };
  if (task.round > 0 || left < 5 * 60) return { chapter: 4, old: 1 };
  return alone ? { chapter: 7, old: 3 } : { chapter: 6, old: 2 };
}

/** Leçons du premier cours : 2 par matière, 3 si elle est seule, 1 un jour de fatigue ou s'il reste peu de temps. */
export function maxLessons(alone: boolean, short: boolean, budget = Infinity): number {
  return short || budget < 18 * 60 ? 1 : alone ? 3 : 2;
}

export function newTask(item: ProgrammeItem, homeworkChapters: string[] = []): RdvTask {
  return { ...item, stage: item.kind === 'devoir' && homeworkChapters.length ? 'test' : 'where', chapterIds: homeworkChapters, lessons: [], round: 0, seconds: 0, unclear: [] };
}

/** L'élève a dit où en est sa classe (ou quelle leçon n'est pas passée). */
export function placeTask(task: RdvTask, place: { volet: StemSubCategory; chapterId: string; pointId: string }): RdvTask {
  const base = { ...task, volet: place.volet, chapterIds: [place.chapterId], pointId: place.pointId };
  // Cours pas compris : pas de questions pour vérifier, l'élève l'a déjà dit
  return task.kind === 'comprendre'
    ? { ...base, stage: 'lesson', lessons: [{ pointId: place.pointId, mode: 'lecon', state: 'todo', round: 0 }] }
    : { ...base, stage: 'test' };
}

/**
 * Après les 5 questions, le cours a TOUJOURS lieu, même si tout est juste : d'abord une leçon ratée d'avant, puis celle
 * de la classe. Devoir : les leçons ratées ; si tout est juste, la plus fragile (`weakest`).
 * KONAN fait toujours le cours lui-même : pas de renvoi vers la mini-leçon et ses questions (fondateur, 2026-12-29).
 */
export function applyTest(task: RdvTask, score: Score, missed: string[], opts: { max: number; weakest?: string }): RdvTask {
  const main = task.pointId;
  const ids = main
    ? [...missed.filter((id) => id !== main).slice(0, opts.max - 1), main]
    : missed.length ? missed.slice(0, opts.max) : opts.weakest ? [opts.weakest] : [];
  if (!ids.length) return { ...task, test: score, stage: 'exercises' };
  return { ...task, test: score, stage: 'lesson', lessons: ids.map((pointId) => ({ pointId, mode: 'resume', state: 'todo', round: 0 })) };
}

export const currentLesson = (task: RdvTask): RdvLesson | undefined => task.lessons.find((l) => l.state === 'todo' || l.state === 'seen');

export function applyLesson(task: RdvTask, pointId: string, state: 'seen' | 'done' | 'skipped'): RdvTask {
  const lessons = task.lessons.map((l) => (l.pointId === pointId && (l.state === 'todo' || l.state === 'seen') ? { ...l, state } : l));
  return { ...task, lessons, stage: lessons.some((l) => l.state === 'todo' || l.state === 'seen') ? 'lesson' : 'exercises' };
}

/** Mini-leçon pas finie : KONAN en reprend seulement l'essentiel. */
export function summarize(task: RdvTask, pointId: string): RdvTask {
  return { ...task, lessons: task.lessons.map((l) => (l.pointId === pointId ? { ...l, mode: 'resume' as const } : l)) };
}

/** Exercices finis : une autre leçon s'il reste du temps (`next`), sinon le cahier. */
export function applyExercises(task: RdvTask, score: Score, secondsLeft: number, next?: string | null): RdvTask {
  const revision = { correct: (task.revision?.correct || 0) + score.correct, total: (task.revision?.total || 0) + score.total };
  return next && secondsLeft >= MORE_LEFT_SECONDS + (task.round > 0 ? 120 : 0) ? { ...task, revision, stage: 'more', next } : { ...task, revision, stage: 'cahier', next: undefined };
}

export function startMore(task: RdvTask): RdvTask {
  if (!task.next) return { ...task, stage: 'cahier' };
  const round = task.round + 1;
  return { ...task, round, next: undefined, unclear: [], stage: 'lesson', lessons: [...task.lessons, { pointId: task.next, mode: 'resume', state: 'todo', round }] };
}

/** Temps de travail à partir duquel on n'entame plus une nouvelle matière. */
export const ENOUGH_SECONDS = 40 * 60;

/** Pourquoi s'arrêter avant la matière suivante : assez travaillé, ou bientôt 23 h. */
export function stopReason(workedSeconds: number, now: Now): 'enough' | 'late' | null {
  if (now.minute >= DAY_WALL - 15 || now.minute < DAY_OPEN) return 'late';
  return workedSeconds >= ENOUGH_SECONDS ? 'enough' : null;
}
