/**
 * « Pour demain » (fondateur, 2026-12-25) : la quête du soir prépare SEULEMENT les cours de demain.
 *
 * Règles validées :
 * - les matières du prochain jour de cours (demain ; le vendredi et le samedi : celles du lundi) ;
 * - préparer = REVOIR la dernière leçon faite en classe (le chapitre où en est le prof), pas prendre de l'avance ;
 * - 1 à 3 mini-leçons par matière, selon le coefficient de la matière dans la série et la journée qu'il vient
 *   d'avoir (finie tard, beaucoup d'heures, ou jour noté « chargé » à l'accueil : tout descend à 1) ;
 *   Dans cette fourchette (2026-12-31) : une mini-leçon de plus si la matière est en difficulté (erreurs pas réglées,
 *   leçons mal sues), une de moins si tout ce que la classe a vu est solide ;
 * - un plafond pour la soirée : 6 mini-leçons un jour léger, 3 un jour chargé ; les petits coefficients sont
 *   ramenés à 1 en premier ;
 * - une seule exception à « seulement demain » : un devoir dans les 7 jours reste dans la quête (en premier) ;
 * - prendre de l'avance n'est PAS dans la quête : c'est le mode libre, rien n'est bloqué.
 * Vacances (2026-12-28) : pas de cours à préparer → les devoirs proches et 2 matières parmi les moins travaillées,
 * différentes d'un jour à l'autre.
 * Sans emploi du temps : les 2 matières les plus importantes et les moins travaillées ces 14 jours.
 * Calcul pur (testé à part) : aucun accès au stockage.
 */
import type { ClassSlot } from '../types';
import type { SubjectCardModel } from './curriculum/mastery';
import type { DailyQuest, QuestDay } from './dailyQuests';
import type { HomeworkKind } from './homework';
import { isSolid, isWeak, needScore, type SubjectNeed } from './studyNeed';

export const LIGHT_DAY_CAP = 6;
export const HEAVY_DAY_CAP = 3;
export const MAX_PER_SUBJECT = 3;
/** Fin des cours à partir de laquelle la journée compte comme chargée (17 h). */
export const HEAVY_END_MINUTES = 17 * 60;
/** Heures de cours à partir desquelles la journée compte comme chargée (7 h). */
export const HEAVY_CLASS_MINUTES = 7 * 60;

export interface TomorrowInput {
  today: string;
  /** subjectId : deux cartes d'une même matière du tableau (Physique et Chimie, Histoire et Géographie). */
  cards: (Pick<SubjectCardModel, 'key' | 'title' | 'color' | 'glyph' | 'percent'> & { subjectId?: string })[];
  /** Jours de cours par carte (0 = lundi ; vide = pas d'emploi du temps). */
  classDays: Record<string, number[]>;
  /** La journée d'aujourd'hui est-elle chargée ? (voir isHeavyDay) */
  heavy: boolean;
  /** Priorité de la matière dans la série (0 = jamais au programme, ex. EPS). */
  weights: Record<string, number>;
  /** Devoirs de J-7 à J-1, le plus proche d'abord, avec la préparation de leurs chapitres (%). */
  homework: { id: string; subjectKey: string; kind: HomeworkKind; date: string; readiness: number; /** Mini-leçons encore à travailler */ pending?: number }[];
  /** Ce dont chaque matière a besoin (studyNeed.ts). */
  needs?: Record<string, SubjectNeed>;
  /** Minutes travaillées par carte sur 14 jours (sans emploi du temps seulement). */
  minutes14: Record<string, number>;
  /** Le prochain jour de classe tombe pendant les vacances. */
  holiday?: boolean;
  seed: string;
}

function weekdayOf(ymd: string): number {
  const [y, m, d] = ymd.split('-').map(Number);
  return (new Date(y, m - 1, d).getDay() + 6) % 7; // 0 = lundi
}

/** Jour de classe préparé : demain ; vendredi et samedi → lundi. */
export function preparedClassDay(today: string): number {
  const dow = weekdayOf(today);
  return dow >= 4 && dow <= 5 ? 0 : (dow + 1) % 7;
}

/** Date (AAAA-MM-JJ) du jour de classe préparé : demain, ou le lundi qui suit le vendredi et le samedi. */
export function preparedYmd(today: string): string {
  const [y, m, d] = today.split('-').map(Number);
  const ahead = (preparedClassDay(today) - weekdayOf(today) + 7) % 7 || 7;
  const t = new Date(y, m - 1, d + ahead);
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
}

function minutesOf(hhmm: string): number | null {
  const m = /^(\d{1,2}):(\d{2})/.exec(String(hhmm || ''));
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
}

/** Cours du jour `ymd` : fin du dernier cours et durée totale (minutes). */
export function classLoad(slots: Pick<ClassSlot, 'dayOfWeek' | 'startTime' | 'endTime'>[], ymd: string): { lastEnd: number | null; minutes: number } {
  const dow = weekdayOf(ymd);
  let lastEnd: number | null = null;
  let minutes = 0;
  for (const s of slots) {
    if (s.dayOfWeek !== dow) continue;
    const a = minutesOf(s.startTime);
    const b = minutesOf(s.endTime);
    if (a === null || b === null || b <= a) continue;
    minutes += b - a;
    lastEnd = lastEnd === null ? b : Math.max(lastEnd, b);
  }
  return { lastEnd, minutes };
}

/** Heure par défaut de la notification « Pour demain » (fondateur, 2026-12-25) : sans cours ce jour-là. */
export const DEFAULT_ALERT_TIME = '18:00';
/** La notification part environ 1 h après la fin du dernier cours, jamais avant 13 h ni après 20 h 30. */
export const ALERT_AFTER_CLASS_MINUTES = 60;
const ALERT_EARLIEST = 13 * 60;
const ALERT_LATEST = 20 * 60 + 30;

/** Heure (HH:MM) de la notification « Pour demain » du jour `ymd`. */
export function tomorrowAlertTime(slots: Pick<ClassSlot, 'dayOfWeek' | 'startTime' | 'endTime'>[], ymd: string): string {
  const { lastEnd } = classLoad(slots, ymd);
  if (lastEnd === null) return DEFAULT_ALERT_TIME;
  const at = Math.max(ALERT_EARLIEST, Math.min(ALERT_LATEST, lastEnd + ALERT_AFTER_CLASS_MINUTES));
  return `${String(Math.floor(at / 60)).padStart(2, '0')}:${String(at % 60).padStart(2, '0')}`;
}

/** Journée chargée : cours finis à 17 h ou plus tard, 7 h de cours ou plus, ou jour noté « chargé » à l'accueil. */
export function isHeavyDay(load: { lastEnd: number | null; minutes: number }, heavyDays: number[] | null | undefined, ymd: string): boolean {
  if (load.lastEnd !== null && load.lastEnd >= HEAVY_END_MINUTES) return true;
  if (load.minutes >= HEAVY_CLASS_MINUTES) return true;
  return Boolean(heavyDays && heavyDays.includes(weekdayOf(ymd)) && load.minutes > 0);
}

function daysBetween(from: string, to: string): number {
  const [y1, m1, d1] = from.split('-').map(Number);
  const [y2, m2, d2] = to.split('-').map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86_400_000);
}

function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619) >>> 0;
  return h;
}

interface Item {
  card: TomorrowInput['cards'][number];
  reason: DailyQuest['reason'];
  target: number;
  weight: number;
  homework?: TomorrowInput['homework'][number];
}

/** Mini-leçons d'une matière de demain : grosse matière de la série → 2, sinon 1 ; ± 1 selon le besoin (jour chargé : 1). */
function courseTarget(weight: number, heavy: boolean, need?: SubjectNeed): number {
  if (heavy) return 1;
  return Math.max(1, Math.min(MAX_PER_SUBJECT, (weight >= 4 ? 2 : 1) + (isWeak(need) ? 1 : 0) - (isSolid(need) ? 1 : 0)));
}

/**
 * Mini-leçons d'un devoir : ce qui reste à travailler, réparti sur les soirs avant le devoir (1 à 3 ; jour chargé : 2 au plus).
 * Sans cette mesure : 3 s'il est dans 2 jours au plus ou peu préparé, sinon 2.
 */
function homeworkTarget(hw: TomorrowInput['homework'][number], today: string, heavy: boolean): number {
  if (hw.pending !== undefined) {
    const each = Math.ceil(hw.pending / Math.max(1, daysBetween(today, hw.date)));
    return Math.max(1, Math.min(heavy ? 2 : MAX_PER_SUBJECT, each));
  }
  const t = daysBetween(today, hw.date) <= 2 || hw.date <= preparedYmd(today) || hw.readiness < 50 ? 3 : 2;
  return heavy ? Math.min(2, t) : t;
}

/**
 * Ramène le total sous le plafond, dans cet ordre :
 * 1. une matière de cours à plus d'1 mini-leçon (celles à 3 avant celles à 2), la plus petite priorité d'abord ;
 * 2. un devoir LOINTAIN (dans 3 jours ou plus) à plus d'1 mini-leçon, le plus lointain d'abord ;
 * 3. on retire une matière de cours, la plus petite priorité d'abord ;
 * 4. un devoir proche (dans 2 jours au plus) à plus d'1 mini-leçon ;
 * 5. on retire un devoir, le plus lointain d'abord (il en reste toujours un).
 * Un devoir de demain ou d'après-demain passe donc avant les cours de demain.
 */
export function fitToCap(items: Item[], cap: number, today: string): Item[] {
  const list = items.map((i) => ({ ...i }));
  const total = () => list.reduce((a, i) => a + i.target, 0);
  const courses = () => list.filter((i) => i.reason !== 'devoir').sort((a, b) => a.weight - b.weight || list.indexOf(b) - list.indexOf(a));
  const devoirs = () => list.filter((i) => i.reason === 'devoir').sort((a, b) => (b.homework?.date || '').localeCompare(a.homework?.date || ''));
  const near = (i: Item) => Boolean(i.homework && (daysBetween(today, i.homework.date) <= 2 || i.homework.date <= preparedYmd(today)));
  let guard = 0;
  while (total() > cap && guard++ < 100) {
    const c = courses().find((i) => i.target > 2) || courses().find((i) => i.target > 1);
    if (c) { c.target--; continue; }
    const far = devoirs().find((i) => i.target > 1 && !near(i));
    if (far) { far.target--; continue; }
    const course = courses()[0];
    if (course) { list.splice(list.indexOf(course), 1); continue; }
    const d = devoirs().find((i) => i.target > 1);
    if (d) { d.target--; continue; }
    if (list.length <= 1) break;
    list.splice(list.indexOf(devoirs()[0]), 1);
  }
  return list;
}

/** La quête « Pour demain » de la soirée `today`. */
export function buildTomorrowPlan(input: TomorrowInput): QuestDay {
  const { today, classDays, heavy, weights } = input;
  const weightOf = (key: string) => weights[key] ?? 1;
  const need = (key: string) => input.needs?.[key];
  /** Importance dans la série + besoin : l'ordre des matières, et celles qu'on garde quand la soirée est pleine. */
  const priority = (key: string) => weightOf(key) + needScore(need(key));
  const hasTimetable = Object.keys(classDays).length > 0;
  const cards = (hasTimetable ? input.cards.filter((c) => classDays[c.key]?.length) : input.cards).filter((c) => weightOf(c.key) > 0);
  const items: Item[] = [];
  const taken = (key: string) => items.some((i) => i.card.key === key);

  // 1. Devoirs dans les 7 jours (le plus proche d'abord), un par matière
  for (const hw of input.homework) {
    const card = cards.find((c) => c.key === hw.subjectKey);
    if (!card || taken(card.key)) continue;
    items.push({ card, reason: 'devoir', target: homeworkTarget(hw, today, heavy), weight: priority(card.key), homework: hw });
  }

  // 2. Matières du prochain jour de cours, la plus importante d'abord
  if (hasTimetable && !input.holiday) {
    const day = preparedClassDay(today);
    const tie = (key: string) => hash(`${input.seed}|${today}|${key}`);
    const tomorrow = cards
      .filter((c) => classDays[c.key]?.includes(day) && !taken(c.key))
      .sort((a, b) => priority(b.key) - priority(a.key) || tie(a.key) - tie(b.key));
    // Un seul cours au tableau pour deux cartes (Physique-Chimie, Histoire-Géographie) : 1 mini-leçon chacune
    const shared = (c: (typeof tomorrow)[number]) => Boolean(c.subjectId) && tomorrow.some((o) => o !== c && o.subjectId === c.subjectId);
    for (const card of tomorrow) {
      items.push({ card, reason: 'cours', target: shared(card) ? 1 : courseTarget(weightOf(card.key), heavy, need(card.key)), weight: priority(card.key) });
    }
  }

  // 3. Sans emploi du temps : les 2 matières les moins travaillées ces 14 jours (la plus importante à égalité) ;
  //    avec un emploi du temps mais rien à préparer (demain : seulement EPS…) : une seule
  if (!hasTimetable || input.holiday || !items.length) {
    const wanted = input.holiday ? Math.max(0, 2 - items.length) : hasTimetable ? 1 : 2;
    let pool = cards
      .filter((c) => !taken(c.key))
      // Par tranches de 30 min : à peu près autant travaillées, c'est le besoin qui décide
      .sort((a, b) => Math.floor((input.minutes14[a.key] || 0) / 30) - Math.floor((input.minutes14[b.key] || 0) / 30) || priority(b.key) - priority(a.key));
    if (input.holiday) {
      // Deux semaines sans cours : on tourne parmi les moins travaillées, sinon ce serait les 2 mêmes chaque jour
      pool = pool.slice(0, Math.max(4, Math.ceil(pool.length / 2)));
      const shift = pool.length ? (daysBetween('2026-01-01', today) * 2) % pool.length : 0;
      pool = [...pool.slice(shift), ...pool.slice(0, shift)];
    }
    for (const card of pool.slice(0, wanted)) {
      items.push({ card, reason: 'peu_travaille', target: courseTarget(weightOf(card.key), heavy, need(card.key)), weight: priority(card.key) });
    }
  }

  // 4. Soirée très légère (une seule petite matière) : une mini-leçon de plus dans la plus importante
  const sum = items.reduce((a, i) => a + i.target, 0);
  if (!heavy && sum > 0 && sum <= 2) {
    // Jamais dans Physique ou Chimie seule quand les deux viennent du même cours : elles restent à 1 chacune
    const sharedId = (i: Item) => Boolean(i.card.subjectId) && items.some((o) => o !== i && o.card.subjectId === i.card.subjectId);
    const top = [...items].filter((i) => i.reason !== 'devoir' && !sharedId(i)).sort((a, b) => b.weight - a.weight)[0];
    if (top && top.target < MAX_PER_SUBJECT) top.target++;
  }

  const fitted = fitToCap(items, heavy ? HEAVY_DAY_CAP : LIGHT_DAY_CAP, today);
  const quests: DailyQuest[] = fitted.map((i) => ({
    id: `${today}:${i.card.key}`,
    subjectKey: i.card.key,
    title: i.card.title,
    color: i.card.color,
    glyph: i.card.glyph,
    target: Math.max(1, Math.min(MAX_PER_SUBJECT, i.target)),
    reason: i.reason,
    ...(i.homework ? { homework: { id: i.homework.id, kind: i.homework.kind, date: i.homework.date } } : {}),
  }));
  return { ymd: today, quests, fromTimetable: hasTimetable };
}
