/**
 * « Mes devoirs » — UN SEUL système de devoirs (2026-12-10, fondateur : « un truc clean, pas encombrer »).
 *
 * - L'élève note un devoir dans l'EDT (bouton +) ou depuis la matière : type, date, chapitres.
 * - Rien de nouveau à l'accueil : à partir de J-7, une des quêtes du jour DEVIENT la quête du devoir
 *   (voir dailyQuests.ts) ; elle mène à la page du devoir (plan du jour + devoir blanc).
 * - Devoir blanc dans la page du devoir : série de 30 questions ou sujet complet de 2 h (écrans existants).
 * - Rappels par notification à J-3, J-2 et la veille (rappel du soir, voir pushQueueService).
 * - L'ancienne date d'examen des « Réglages des matières » est retirée (featureFlags.LEGACY_EXAM_DATES_RETIRED).
 * Règle d'accès : un chapitre verrouillé ne peut pas être ajouté sans réussir son test de déblocage (≥ 80 %).
 *
 * Gardé sur le téléphone et copié dans le compte (api/learning-sync, champ `homework`).
 * Suppression = marque « deleted » (pour que l'autre téléphone l'efface aussi), purgée après 60 jours.
 */
import type { StemSubCategory } from './curriculum/types';
import type { ChapterNode, PointNode, SubjectCardModel } from './curriculum/mastery';
import { localYmd } from './curriculum/reviewMemory';
import { notifyLearningChanged } from './curriculum/learningEvents';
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
  /** Nom de la matière (« Maths », « Histoire ») pour les quêtes et les rappels. */
  subjectTitle?: string;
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
    ...(item.subjectTitle || map[id]?.subjectTitle ? { subjectTitle: String(item.subjectTitle || map[id]?.subjectTitle).slice(0, 40) } : {}),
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

/**
 * Retire les devoirs à venir d'une matière qui n'est PAS dans l'emploi du temps (fondateur, 2026-12-10 :
 * « Interrogation d'Algorithme » alors qu'Algorithmique n'est pas dans mon EDT). `keep` = matières de l'EDT.
 */
export function pruneHomeworkOutsideTimetable(uid: string, keep: Set<string>): number {
  if (!keep.size) return 0;
  const map = getHomeworkMap(uid);
  const now = new Date().toISOString();
  let removed = 0;
  for (const [id, h] of Object.entries(map)) {
    if (h.deleted || keep.has(h.subjectKey)) continue;
    map[id] = { ...h, deleted: true, updatedAt: now };
    removed += 1;
  }
  if (removed) save(uid, map);
  return removed;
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
  /** Tout ce qui reste sous 80 % dans les chapitres du devoir, leçons pas encore ouvertes comprises. */
  remaining: number;
  /** Toutes les mini-leçons ouvertes du devoir sont à 80 % ou plus. */
  allReady: boolean;
}

/** Chapitres de la carte (tous volets) avec leur volet. */
function chapterIndex(card: SubjectCardModel): Map<string, { volet: StemSubCategory; chapter: ChapterNode }> {
  const map = new Map<string, { volet: StemSubCategory; chapter: ChapterNode }>();
  for (const t of card.tracks) for (const c of t.chapters) map.set(c.id, { volet: t.volet, chapter: c });
  return map;
}

/**
 * Plan de révision du devoir. `dailyTarget` : mini-leçons du jour imposées par la quête du devoir (4 à 7),
 * pour que la page du devoir et la quête disent la même chose.
 */
export function buildRevisionPlan(uid: string, card: SubjectCardModel, hw: HomeworkItem, today = localYmd(), dailyTarget?: number): RevisionPlan {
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
  const targetToday = daysLeft < 0 ? 0
    : dailyTarget && dailyTarget > 0 ? dailyTarget
      : Math.min(MAX_PER_DAY, Math.max(1, Math.ceil((pending.length + doneToday) / revisionDays)));
  // Avec la quête, des mini-leçons déjà à 80 % complètent la liste s'il ne reste plus assez de points faibles
  const strong = reachable.filter((x) => !doneIds.has(x.point.id) && (x.point.score ?? 0) >= READY_SCORE)
    .sort((a, b) => (a.point.score ?? 0) - (b.point.score ?? 0));
  const candidates = dailyTarget ? [...pending, ...strong] : pending;
  const todayList = candidates.slice(0, Math.max(0, targetToday - doneToday));

  return {
    daysLeft,
    readiness,
    chapters: entries.map((e) => e.chapter),
    lockedChapters: entries.filter((e) => e.chapter.status === 'locked').map((e) => e.chapter),
    today: todayList,
    doneToday,
    targetToday,
    laterCount: Math.max(0, pending.length - todayList.length),
    remaining: entries.flatMap((e) => e.chapter.points).filter((p) => (p.score ?? 0) < READY_SCORE && !doneIds.has(p.id)).length,
    allReady: reachable.length > 0 && weak.length === 0,
  };
}

// ---------- Quête du devoir ----------

/** La quête du devoir apparaît à partir de J-7 (et jusqu'à la veille). */
export const HOMEWORK_QUEST_DAYS = 7;

/** « Ton devoir de Maths », « Ton interro de SVT », « Ton examen d'Histoire ». */
export function homeworkPhrase(hw: Pick<HomeworkItem, 'kind' | 'subjectTitle'>, title?: string): string {
  const kind = hw.kind === 'interro' ? 'interro' : hw.kind === 'examen' ? 'examen' : 'devoir';
  const subject = title || hw.subjectTitle || '';
  if (!subject) return `ton ${kind}`;
  return /^[aeiouyhéèêâî]/i.test(subject) ? `ton ${kind} d’${subject}` : `ton ${kind} de ${subject}`;
}

/** « Devoir de Maths », « Interrogation d’Histoire ». */
export function homeworkTitle(kind: HomeworkKind, subject: string): string {
  if (!subject) return HOMEWORK_KIND_LABEL[kind];
  return `${HOMEWORK_KIND_LABEL[kind]} ${/^[aeiouyhéèêâî]/i.test(subject) ? 'd’' : 'de '}${subject}`;
}

/** Devoirs qui donnent une quête aujourd'hui (J-7 à J-1), le plus proche d'abord, un seul par matière. */
export function questHomework(uid: string, today = localYmd()): HomeworkItem[] {
  const seen = new Set<string>();
  return listHomework(uid).filter((h) => {
    const n = daysUntil(h.date, today);
    if (n < 1 || n > HOMEWORK_QUEST_DAYS || seen.has(h.subjectKey)) return false;
    seen.add(h.subjectKey);
    return true;
  });
}

/**
 * Dimanche, à l'accueil : « Des devoirs ou des interros cette semaine ? » (fondateur, 2026-12-25 : KONAN ne
 * peut pas préparer un devoir qu'il ne connaît pas). Une seule fois, et seulement si aucun devoir n'est noté
 * dans les 7 jours.
 */
const WEEK_ASK_KEY = (uid: string) => `konan_v2_homework_week_ask_${uid}`;

export function shouldAskWeekHomework(uid: string, today = localYmd()): boolean {
  const [y, m, d] = today.split('-').map(Number);
  if (new Date(y, (m || 1) - 1, d || 1).getDay() !== 0) return false;
  if (listHomework(uid).some((h) => { const n = daysUntil(h.date, today); return n >= 1 && n <= HOMEWORK_QUEST_DAYS; })) return false;
  try { return localStorage.getItem(WEEK_ASK_KEY(uid)) !== today; } catch { return false; }
}

/** Réponse donnée (« Non, rien » ou devoir noté) : la question ne revient que dimanche prochain. */
export function answerWeekHomework(uid: string, today = localYmd()): void {
  try {
    localStorage.setItem(WEEK_ASK_KEY(uid), today);
    window.dispatchEvent(new CustomEvent(HOMEWORK_EVENT));
  } catch { /* stockage indisponible : sans effet */ }
}

/** Devoir à rappeler par notification ce jour-là (J-3, J-2, J-1), ou null. */
export function homeworkToRemind(uid: string, ymd: string): { item: HomeworkItem; daysLeft: number } | null {
  for (const h of listHomework(uid)) {
    const n = daysUntil(h.date, ymd);
    if (n >= 1 && n <= 3) return { item: h, daysLeft: n };
  }
  return null;
}

// ---------- Devoir blanc ----------

export type MockMode = 'qcm30' | 'sujet2h';

/**
 * Devoir blanc conseillé aujourd'hui, comme l'ancienne préparation : 2 jours de séries de 30 questions,
 * puis 1 jour de sujet complet (J-5, J-2…), si la matière a un modèle de sujet.
 */
export function suggestedMock(daysLeft: number, canSujet: boolean): MockMode {
  return canSujet && daysLeft >= 1 && daysLeft % 3 === 2 ? 'sujet2h' : 'qcm30';
}

const MOCK_KEY = (uid: string) => `konan_v2_homework_mock_${uid}`;

/** Devoirs blancs faits (par devoir et par jour), pour afficher « fait aujourd'hui ». */
export function mockDone(uid: string, hwId: string, ymd = localYmd()): MockMode[] {
  try {
    const all = JSON.parse(localStorage.getItem(MOCK_KEY(uid)) || '{}');
    const list = all?.[`${hwId}|${ymd}`];
    return Array.isArray(list) ? list.filter((m: unknown): m is MockMode => m === 'qcm30' || m === 'sujet2h') : [];
  } catch {
    return [];
  }
}

export function markMockDone(uid: string, hwId: string, mode: MockMode, ymd = localYmd()): void {
  try {
    const all = JSON.parse(localStorage.getItem(MOCK_KEY(uid)) || '{}') || {};
    const key = `${hwId}|${ymd}`;
    all[key] = [...new Set([...(Array.isArray(all[key]) ? all[key] : []), mode])];
    // On ne garde que les 30 derniers jours
    const limit = addDays(ymd, -30);
    for (const k of Object.keys(all)) if ((k.split('|')[1] || '') < limit) delete all[k];
    localStorage.setItem(MOCK_KEY(uid), JSON.stringify(all));
    window.dispatchEvent(new CustomEvent(HOMEWORK_EVENT));
  } catch {
    // stockage indisponible : sans effet
  }
}

/**
 * Un devoir blanc offert par mois (fondateur, 2026-12-25 : « goûter » à Pro la veille d'un devoir) : la série de
 * 30 questions (banque de questions, 0 appel à l'IA), pour les élèves en Gratuit. Le sujet complet (IA, correction
 * en photo) reste dans KONAN Pro. Compté quand le devoir blanc est TERMINÉ : une sortie par erreur ne le perd pas.
 */
const FREE_MOCK_KEY = (uid: string) => `konan_v2_free_mock_${uid}`;

export function freeMockAvailable(uid: string, ymd = localYmd()): boolean {
  try { return localStorage.getItem(FREE_MOCK_KEY(uid)) !== ymd.slice(0, 7); } catch { return true; }
}

export function consumeFreeMock(uid: string, ymd = localYmd()): void {
  try {
    localStorage.setItem(FREE_MOCK_KEY(uid), ymd.slice(0, 7));
    window.dispatchEvent(new CustomEvent(HOMEWORK_EVENT));
  } catch { /* stockage indisponible : sans effet */ }
}

/** Identifiant de « séance » d'un devoir blanc : la reprise marche dans la journée, un nouveau sujet le lendemain. */
export function mockSessionId(hwId: string, mode: MockMode, ymd = localYmd()): string {
  return `hw-${hwId}-${mode}-${ymd}`.replace(/[^\w-]/g, '').slice(0, 80);
}

// ---------- Ouvrir la page d'un devoir depuis un autre onglet ----------

const OPEN_HW_KEY = 'konan_v2_return_homework';

/** Demande à « Matières » d'ouvrir ce devoir à son prochain affichage. */
export function requestOpenHomework(subjectKey: string, hwId: string): void {
  try { sessionStorage.setItem(OPEN_HW_KEY, `${subjectKey}|${hwId}`); } catch { /* sans effet */ }
}

/** Devoir à ouvrir (lu une seule fois). */
export function takeOpenHomework(subjectKey: string): string | null {
  try {
    const raw = sessionStorage.getItem(OPEN_HW_KEY);
    sessionStorage.removeItem(OPEN_HW_KEY);
    const [key, id] = (raw || '').split('|');
    return key === subjectKey && id ? id : null;
  } catch {
    return null;
  }
}
