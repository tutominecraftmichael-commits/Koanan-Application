/**
 * KONAN V2 (lot D) — « Mes devoirs » : un espace à part de la carte des chapitres.
 *
 * L'élève ajoute la date d'un devoir et ses chapitres ; KONAN en tire un plan de révision ciblé
 * (les mini-leçons les plus faibles d'abord, réparties jusqu'à la veille) et un entraînement de 10 questions.
 * Règle d'accès : un chapitre verrouillé ne peut pas être ajouté sans réussir son test de déblocage (≥ 80 %).
 *
 * Gardé sur le téléphone et copié dans le compte (api/learning-sync, champ `homework`).
 * Suppression = marque « deleted » (pour que l'autre téléphone l'efface aussi), purgée après 60 jours.
 */
import type { CurriculumGradeLevel, InteractiveExercise, StemSubCategory } from './curriculum/types';
import type { ChapterNode, PointNode, SubjectCardModel } from './curriculum/mastery';
import { localYmd } from './curriculum/reviewMemory';
import { getVoletChapters } from './curriculum/studentProgressService';
import { notifyLearningChanged } from './curriculum/learningEvents';
import { pickBalancedQuestions, pointQuestions, UNLOCK_MIN_QUESTIONS, UNLOCK_PASS_RATIO, type UnlockTest } from './curriculum/unlockTest';
import { pointsDoneToday } from './candle';

export type HomeworkKind = 'devoir' | 'interro' | 'examen';
export const HOMEWORK_KIND_LABEL: Record<HomeworkKind, string> = { devoir: 'Devoir', interro: 'Interrogation', examen: 'Examen' };

export interface HomeworkItem {
  id: string;
  subjectKey: string;
  kind: HomeworkKind;
  /** Jour du devoir, AAAA-MM-JJ (heure locale). */
  date: string;
  chapterIds: string[];
  createdAt: string;
  updatedAt: string;
  deleted?: boolean;
}

export type HomeworkMap = Record<string, HomeworkItem>;

const KEY = (uid: string) => `konan_v2_homework_${uid}`;
export const HOMEWORK_EVENT = 'konan-homework-changed';
const PURGE_DAYS = 60;
/** Un devoir passé reste visible 2 jours (« C'était hier »), puis disparaît de la liste. */
const KEEP_PAST_DAYS = 2;

const isItem = (v: any): v is HomeworkItem =>
  v && typeof v.id === 'string' && typeof v.subjectKey === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v.date) && Array.isArray(v.chapterIds);

export function getHomeworkMap(uid: string): HomeworkMap {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY(uid)) || '{}');
    const out: HomeworkMap = {};
    if (parsed && typeof parsed === 'object') for (const [k, v] of Object.entries(parsed)) if (isItem(v)) out[k] = v;
    return out;
  } catch {
    return {};
  }
}

function save(uid: string, map: HomeworkMap, { silent = false } = {}): void {
  // Purge des devoirs supprimés ou passés depuis longtemps
  const limit = addDays(localYmd(), -PURGE_DAYS);
  for (const [k, v] of Object.entries(map)) if (v.date < limit) delete map[k];
  try { localStorage.setItem(KEY(uid), JSON.stringify(map)); } catch { /* stockage plein */ }
  try { window.dispatchEvent(new CustomEvent(HOMEWORK_EVENT)); } catch { /* pas de fenêtre (tests) */ }
  if (!silent) notifyLearningChanged(uid);
}

/** Remplace la copie du téléphone (fusion avec le compte). */
export function replaceHomeworkMap(uid: string, map: HomeworkMap): void {
  save(uid, { ...map }, { silent: true });
}

/** Fusion téléphone ↔ compte : pour chaque devoir, la modification la plus récente gagne. */
export function mergeHomeworkMaps(local: HomeworkMap, remote: HomeworkMap): HomeworkMap {
  const out: HomeworkMap = { ...local };
  for (const [k, v] of Object.entries(remote || {})) {
    if (!isItem(v)) continue;
    const mine = out[k];
    if (!mine || Date.parse(v.updatedAt) > Date.parse(mine.updatedAt)) out[k] = v;
  }
  return out;
}

export function saveHomework(uid: string, item: Omit<HomeworkItem, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }): HomeworkItem {
  const map = getHomeworkMap(uid);
  const now = new Date().toISOString();
  const id = item.id || `hw_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  const saved: HomeworkItem = {
    id,
    subjectKey: item.subjectKey,
    kind: item.kind,
    date: item.date,
    chapterIds: Array.from(new Set(item.chapterIds)).slice(0, 40),
    createdAt: map[id]?.createdAt || now,
    updatedAt: now,
  };
  map[id] = saved;
  save(uid, map);
  return saved;
}

export function deleteHomework(uid: string, id: string): void {
  const map = getHomeworkMap(uid);
  if (!map[id]) return;
  map[id] = { ...map[id], deleted: true, updatedAt: new Date().toISOString() };
  save(uid, map);
}

/** Devoirs à venir (et ceux d'il y a 2 jours au plus) d'une matière, du plus proche au plus lointain. */
export function listHomework(uid: string, subjectKey?: string): HomeworkItem[] {
  const from = addDays(localYmd(), -KEEP_PAST_DAYS);
  return Object.values(getHomeworkMap(uid))
    .filter((h) => !h.deleted && h.date >= from && (!subjectKey || h.subjectKey === subjectKey))
    .sort((a, b) => a.date.localeCompare(b.date));
}

// ---------- Dates ----------

export function addDays(ymd: string, n: number): string {
  const [y, m, d] = ymd.split('-').map(Number);
  return localYmd(new Date(y, m - 1, d + n));
}

/** Jours entre aujourd'hui et le devoir (0 = aujourd'hui, négatif = passé). */
export function daysUntil(ymd: string, today = localYmd()): number {
  const [y1, m1, d1] = today.split('-').map(Number);
  const [y2, m2, d2] = ymd.split('-').map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
}

export function whenLabel(ymd: string, today = localYmd()): string {
  const n = daysUntil(ymd, today);
  if (n < -1) return `Il y a ${-n} jours`;
  if (n === -1) return 'C’était hier';
  if (n === 0) return 'Aujourd’hui';
  if (n === 1) return 'Demain';
  return `Dans ${n} jours`;
}

export function dateLabel(ymd: string): string {
  const [y, m, d] = ymd.split('-').map(Number);
  try {
    return new Date(y, m - 1, d).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  } catch {
    return ymd;
  }
}

// ---------- Plan de révision ----------

/** Une mini-leçon est « prête » à partir de ce score. */
export const READY_SCORE = 80;
const MAX_PER_DAY = 4;

export interface PlanPoint {
  volet: StemSubCategory;
  chapter: ChapterNode;
  point: PointNode;
}

export interface RevisionPlan {
  daysLeft: number;
  /** Préparation = moyenne des chapitres du devoir. */
  readiness: number;
  chapters: ChapterNode[];
  /** Chapitres du devoir verrouillés depuis (ex. changement de classe) : à débloquer. */
  lockedChapters: ChapterNode[];
  /** Mini-leçons à faire aujourd'hui (les plus faibles d'abord). */
  today: PlanPoint[];
  doneToday: number;
  targetToday: number;
  /** Mini-leçons encore sous 80 % après aujourd'hui. */
  laterCount: number;
  /** Toutes les mini-leçons ouvertes du devoir sont à 80 % ou plus. */
  allReady: boolean;
}

/** Chapitres de la carte (tous volets) avec leur volet. */
function chapterIndex(card: SubjectCardModel): Map<string, { volet: StemSubCategory; chapter: ChapterNode }> {
  const map = new Map<string, { volet: StemSubCategory; chapter: ChapterNode }>();
  for (const t of card.tracks) for (const c of t.chapters) map.set(c.id, { volet: t.volet, chapter: c });
  return map;
}

export function buildRevisionPlan(uid: string, card: SubjectCardModel, hw: HomeworkItem, today = localYmd()): RevisionPlan {
  const index = chapterIndex(card);
  const entries = hw.chapterIds.map((id) => index.get(id)).filter((e): e is { volet: StemSubCategory; chapter: ChapterNode } => Boolean(e));
  const open = entries.filter((e) => e.chapter.status !== 'locked');
  const readiness = entries.length ? Math.round(entries.reduce((s, e) => s + e.chapter.percent, 0) / entries.length) : 0;
  const daysLeft = daysUntil(hw.date, today);

  const reachable: PlanPoint[] = open.flatMap((e) =>
    e.chapter.points.filter((p) => p.status !== 'locked').map((p) => ({ volet: e.volet, chapter: e.chapter, point: p })),
  );
  const weak = reachable
    .filter((x) => (x.point.score ?? 0) < READY_SCORE)
    .sort((a, b) => (a.point.score ?? -1) - (b.point.score ?? -1));
  const doneIds = new Set(pointsDoneToday(uid));
  const doneToday = reachable.filter((x) => doneIds.has(x.point.id)).length;
  // Jours de révision : jusqu'à la veille (le jour même compte comme un jour si le devoir est aujourd'hui)
  const revisionDays = Math.max(1, daysLeft);
  const pending = weak.filter((x) => !doneIds.has(x.point.id));
  const targetToday = daysLeft < 0 ? 0 : Math.min(MAX_PER_DAY, Math.max(1, Math.ceil((pending.length + doneToday) / revisionDays)));
  const todayList = pending.slice(0, Math.max(0, targetToday - doneToday));

  return {
    daysLeft,
    readiness,
    chapters: entries.map((e) => e.chapter),
    lockedChapters: entries.filter((e) => e.chapter.status === 'locked').map((e) => e.chapter),
    today: todayList,
    doneToday,
    targetToday,
    laterCount: Math.max(0, pending.length - todayList.length),
    allReady: reachable.length > 0 && weak.length === 0,
  };
}

/** Entraînement du devoir : 10 questions sur les mini-leçons déjà ouvertes de ses chapitres. */
export function buildHomeworkPractice(card: SubjectCardModel, grade: CurriculumGradeLevel, hw: HomeworkItem): UnlockTest | null {
  const index = chapterIndex(card);
  const piles: InteractiveExercise[][] = [];
  const covered: { number: number; title: string }[] = [];
  for (const id of hw.chapterIds) {
    const e = index.get(id);
    if (!e || e.chapter.status === 'locked') continue;
    const full = getVoletChapters(card.subjectId, grade, e.volet).find((c) => c.id === id);
    if (!full) continue;
    covered.push({ number: e.chapter.number, title: e.chapter.title });
    e.chapter.points.forEach((p, pi) => {
      if (p.status === 'locked') return;
      const qs = pointQuestions(full, pi);
      if (qs.length) piles.push(qs);
    });
  }
  const questions = pickBalancedQuestions(piles);
  if (questions.length < UNLOCK_MIN_QUESTIONS) return null;
  return {
    targetChapterId: '',
    targetNumber: 0,
    targetTitle: HOMEWORK_KIND_LABEL[hw.kind],
    covered: covered.sort((a, b) => a.number - b.number),
    questions,
    passMark: Math.ceil(questions.length * UNLOCK_PASS_RATIO),
  };
}
