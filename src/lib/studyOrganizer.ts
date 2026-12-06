/**
 * KONAN V2 (lot E) — « Organiser mes séances d'études » : 100 % facultatif.
 *
 * L'élève choisit son rythme (15 min, 30 min ou 1 h par jour). KONAN propose chaque jour 1 à 3 matières
 * et un nombre de mini-leçons (« 2 mini-leçons ≈ 15 min ») — jamais de chrono qui valide :
 * l'objectif du jour est atteint en terminant les mini-leçons.
 *
 * Choix des matières, dans l'ordre :
 *   1. un devoir dans les 3 jours (Mes devoirs) ;
 *   2. un cours demain (préparer) ou aujourd'hui (fixer), d'après l'emploi du temps ;
 *   3. la révision espacée (questions à revoir ce jour-là, ou matière vue il y a 3, 7 ou 14 jours) ;
 *   4. une matière pas travaillée depuis longtemps.
 * Jamais le mot « rattrapage ». L'élève reste libre de faire d'autres matières.
 */
import { localYmd } from './curriculum/reviewMemory';

export type Rhythm = 15 | 30 | 60;
export const RHYTHMS: Rhythm[] = [15, 30, 60];
/** Mini-leçons par matière du jour, selon le rythme (≈ 7 min par mini-leçon). */
const LESSONS_FOR: Record<Rhythm, number[]> = { 15: [1, 1], 30: [2, 1, 1], 60: [3, 3, 2] };
export const MINUTES_PER_LESSON = 7.5;

export function lessonsPerDay(r: Rhythm): number {
  return LESSONS_FOR[r].reduce((a, b) => a + b, 0);
}
/** « ≈ 15 min » : une indication, jamais un chrono. */
export function minutesLabel(lessons: number): string {
  const m = Math.max(5, Math.round((lessons * MINUTES_PER_LESSON) / 5) * 5);
  return m >= 60 ? `≈ ${Math.floor(m / 60)} h${m % 60 ? String(m % 60).padStart(2, '0') : ''}` : `≈ ${m} min`;
}
export function lessonsLabel(n: number): string {
  return `${n} mini-leçon${n > 1 ? 's' : ''}`;
}

export interface OrganizerSettings {
  enabled: boolean;
  rhythm: Rhythm;
  updatedAt: string;
}

export type ReasonKind = 'devoir' | 'cours_demain' | 'cours_aujourdhui' | 'revision' | 'reprise' | 'decouverte' | 'rotation';

export interface PlanSubject {
  key: string;
  title: string;
  color: string;
  glyph: string;
}

export interface PlanItem extends PlanSubject {
  lessons: number;
  reason: ReasonKind;
  reasonText: string;
}

export interface PlanDay {
  ymd: string;
  items: PlanItem[];
}

export interface PlanInput {
  today?: string;
  rhythm: Rhythm;
  subjects: PlanSubject[];
  /** Jours de cours par matière (0 = lundi … 6 = dimanche), d'après l'emploi du temps. */
  classDays: Record<string, number[]>;
  /** Devoirs à venir (Mes devoirs) ; label = « Devoir », « Interrogation »… */
  homework: { subjectKey: string; date: string; label: string }[];
  /** Dernier jour où une mini-leçon de la matière a été validée. */
  lastWorked: Record<string, string>;
  /** Questions à revoir ce jour-là (révision espacée) pour la matière. */
  dueReviews: (key: string, ymd: string) => number;
  days?: number;
}

export function addDays(ymd: string, n: number): string {
  const [y, m, d] = ymd.split('-').map(Number);
  return localYmd(new Date(y, m - 1, d + n));
}
export function daysBetween(from: string, to: string): number {
  const [a, b] = [from, to].map((s) => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); });
  return Math.round((b - a) / 86_400_000);
}
/** 0 = lundi … 6 = dimanche (comme l'emploi du temps). */
export function weekdayOf(ymd: string): number {
  const [y, m, d] = ymd.split('-').map(Number);
  return (new Date(y, m - 1, d).getDay() + 6) % 7;
}

const WEEKDAYS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
export function dayTitle(ymd: string, today: string = localYmd()): string {
  const n = daysBetween(today, ymd);
  if (n === 0) return "Aujourd'hui";
  if (n === 1) return 'Demain';
  const w = WEEKDAYS[weekdayOf(ymd)];
  return w.charAt(0).toUpperCase() + w.slice(1);
}

const SPACED_GAPS = new Set([3, 7, 14]);

/** Petit hachage stable : à égalité, la rotation des matières change chaque jour sans être aléatoire. */
function tieBreak(ymd: string, key: string): number {
  let h = 2166136261;
  for (const c of `${ymd}|${key}`) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return ((h >>> 0) % 1000) / 1000;
}

function scoreSubject(s: PlanSubject, ymd: string, input: PlanInput, lastWorked: Record<string, string>): { score: number; reason: ReasonKind; text: string } {
  const candidates: { score: number; reason: ReasonKind; text: string }[] = [];
  const isToday = ymd === (input.today || localYmd());
  const nextDay = isToday ? 'demain' : 'le lendemain';
  for (const h of input.homework) {
    if (h.subjectKey !== s.key) continue;
    const n = daysBetween(ymd, h.date);
    if (n >= 1 && n <= 3) candidates.push({ score: 100 - n * 5, reason: 'devoir', text: `${h.label} ${n === 1 ? nextDay : `dans ${n} jours`}` });
  }
  const wd = weekdayOf(ymd);
  const classDays = input.classDays[s.key] || [];
  if (classDays.includes((wd + 1) % 7)) candidates.push({ score: 45, reason: 'cours_demain', text: `Cours ${nextDay}` });
  if (classDays.includes(wd)) candidates.push({ score: 38, reason: 'cours_aujourdhui', text: isToday ? 'Cours aujourd’hui' : 'Cours ce jour-là' });
  const due = input.dueReviews(s.key, ymd);
  const last = lastWorked[s.key];
  const gap = last ? daysBetween(last, ymd) : null;
  if (due > 0) candidates.push({ score: 30 + Math.min(10, due), reason: 'revision', text: `${due} question${due > 1 ? 's' : ''} à revoir` });
  // (le rappel du lendemain passe par les questions à revoir : sinon les mêmes matières reviendraient tous les jours)
  else if (gap !== null && SPACED_GAPS.has(gap)) candidates.push({ score: 30, reason: 'revision', text: gap === 1 ? 'Révision espacée (vue hier)' : `Révision espacée (vue il y a ${gap} jours)` });
  if (gap === null) candidates.push({ score: 24, reason: 'decouverte', text: 'Pas encore commencée' });
  else if (gap >= 5) candidates.push({ score: 20 + Math.min(10, gap - 5), reason: 'reprise', text: `Pas vue depuis ${gap} jours` });
  // Une matière faite la veille passe après les autres (alternance)
  const base = gap === 0 ? -20 : gap === 1 ? -5 : 0;
  // Sinon : chacune son tour, la plus ancienne d'abord
  const best = candidates.sort((a, b) => b.score - a.score)[0]
    || { score: 10 + Math.min(10, gap ?? 0), reason: 'rotation' as const, text: 'Pour garder le rythme' };
  return { ...best, score: best.score + base + tieBreak(ymd, s.key) };
}

/** Plan des `days` prochains jours (aujourd'hui compris), en supposant que l'élève suit les jours précédents. */
export function buildWeekPlan(input: PlanInput): PlanDay[] {
  const today = input.today || localYmd();
  const slots = LESSONS_FOR[input.rhythm] || LESSONS_FOR[15];
  const lastWorked = { ...input.lastWorked };
  const out: PlanDay[] = [];
  for (let i = 0; i < (input.days ?? 7); i++) {
    const ymd = addDays(today, i);
    const ranked = input.subjects
      .map((s) => ({ s, ...scoreSubject(s, ymd, input, lastWorked) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, Math.min(slots.length, input.subjects.length));
    const items: PlanItem[] = ranked.map((r, idx) => ({ ...r.s, lessons: slots[idx], reason: r.reason, reasonText: r.text }));
    out.push({ ymd, items });
    // Les jours suivants : ces matières sont considérées comme faites ce jour-là
    for (const it of items) lastWorked[it.key] = ymd;
  }
  return out;
}

/**
 * Plan du jour figé : calculé une fois par jour (et par rythme), pour qu'il ne change pas
 * pendant que l'élève fait ses mini-leçons.
 */
const TODAY_KEY = (uid: string) => `konan_v2_plan_today_${uid}`;
export function frozenTodayPlan(uid: string, rhythm: Rhythm, compute: () => PlanItem[], today: string = localYmd()): PlanItem[] {
  try {
    const p = JSON.parse(localStorage.getItem(TODAY_KEY(uid)) || 'null');
    if (p && p.day === today && p.rhythm === rhythm && Array.isArray(p.items) && p.items.length) return p.items;
  } catch {
    // illisible : on recalcule
  }
  const items = compute();
  try { localStorage.setItem(TODAY_KEY(uid), JSON.stringify({ day: today, rhythm, items })); } catch { /* stockage plein */ }
  return items;
}
export function clearFrozenPlan(uid: string): void {
  try { localStorage.removeItem(TODAY_KEY(uid)); } catch { /* indisponible */ }
}

/** Dernier jour travaillé par matière, d'après l'historique de la bougie (jours AVANT `before`). */
export function lastWorkedFrom(history: Record<string, string[]>, before: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [day, keys] of Object.entries(history || {})) {
    if (day >= before || !Array.isArray(keys)) continue;
    for (const k of keys) if (!out[k] || out[k] < day) out[k] = day;
  }
  return out;
}

/* ---------- Réglages (préférences du compte) ---------- */

export function readOrganizer(prefs: { v2Organizer?: Partial<OrganizerSettings> } | null | undefined): OrganizerSettings | null {
  const o = prefs?.v2Organizer;
  if (!o || !o.enabled) return null;
  const rhythm = RHYTHMS.includes(o.rhythm as Rhythm) ? (o.rhythm as Rhythm) : 15;
  return { enabled: true, rhythm, updatedAt: o.updatedAt || '' };
}

/* ---------- Mini-leçons faites aujourd'hui, par matière ---------- */

const DONE_KEY = (uid: string) => `konan_v2_plan_done_${uid}`;

export function lessonsDoneTodayBySubject(uid: string): Record<string, number> {
  try {
    const parsed = JSON.parse(localStorage.getItem(DONE_KEY(uid)) || 'null');
    if (!parsed || parsed.day !== localYmd() || typeof parsed.by !== 'object') return {};
    const out: Record<string, number> = {};
    for (const [k, ids] of Object.entries(parsed.by)) if (Array.isArray(ids)) out[k] = ids.length;
    return out;
  } catch {
    return {};
  }
}

/** Une mini-leçon terminée (refaite le même jour : comptée une seule fois). */
export function recordPlanLesson(uid: string, subjectKey: string, pointId: string): void {
  const today = localYmd();
  let data: { day: string; by: Record<string, string[]> } = { day: today, by: {} };
  try {
    const parsed = JSON.parse(localStorage.getItem(DONE_KEY(uid)) || 'null');
    if (parsed && parsed.day === today && parsed.by && typeof parsed.by === 'object') data = parsed;
  } catch {
    // illisible : on repart du jour
  }
  const list = Array.isArray(data.by[subjectKey]) ? data.by[subjectKey] : [];
  if (list.includes(pointId)) return;
  data.by[subjectKey] = [...list, pointId].slice(-50);
  try { localStorage.setItem(DONE_KEY(uid), JSON.stringify(data)); } catch { /* stockage plein */ }
}
