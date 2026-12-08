/**
 * Quêtes du jour (fondateur, 2026-12-08, sur le modèle de Duolingo).
 *
 * - Chaque jour, 3 nouvelles quêtes « Fais X min de <matière> », 30 à 45 min en tout.
 * - Avec un emploi du temps : les matières du prochain jour de classe (demain ; le vendredi et le samedi,
 *   celles du lundi), les moins travaillées d'abord. Sans emploi du temps : les matières les moins
 *   travaillées ces 14 derniers jours (l'élève ne choisit pas), plus une quête « Importe ton emploi du temps ».
 * - La progression est automatique : ce sont les minutes de travail réel par matière déjà comptées par
 *   le chrono des mini-leçons (studyChrono). L'élève n'a rien à lancer.
 * - Les quêtes du jour sont figées à leur premier calcul : elles ne changent pas dans la journée.
 * - Récompenses (20 pièces par quête, coffre quand les 3 sont finies) : données par le serveur (étape 2).
 */
import type { ClassSlot, Subject } from '../types';
import type { CurriculumGradeLevel } from './curriculum/types';
import type { SubjectCardModel } from './curriculum/mastery';
import { matchSubjectToStemCurriculum } from './curriculum/curriculumMatcher';
import { localYmd } from './curriculum/reviewMemory';
import { getMinutesBySubject } from './studyChrono';
import { GOLD_EVENT, QUEST_EVENT, questSeconds } from './questTime';

export { addQuestTime, CHEST_EVENT, GOLD_EVENT, QUEST_EVENT } from './questTime';

export const QUEST_COUNT = 3;
export const QUEST_REWARD_GOLD = 20;
/** Minutes par quête selon le total du jour (30 à 45 min). */
const SPLITS: number[][] = [[10, 10, 10], [15, 10, 10], [15, 15, 10], [15, 15, 15]];

export interface DailyQuest {
  id: string;
  subjectKey: string;
  title: string;
  color: string;
  glyph: string;
  targetMin: number;
  /** Pourquoi cette matière : cours au prochain jour de classe, ou matière délaissée. */
  reason: 'cours' | 'peu_travaille';
}

export interface QuestDay {
  ymd: string;
  quests: DailyQuest[];
  /** Quêtes tirées de l'emploi du temps (sinon : matières les moins travaillées). */
  fromTimetable: boolean;
}

export interface QuestProgress extends DailyQuest {
  doneMin: number;
  percent: number;
  completed: boolean;
}

/** Jours de cours par carte de matière (Physique-Chimie au tableau = cartes Physique et Chimie). */
export function classDaysByCard(cards: SubjectCardModel[], subjects: Subject[], slots: ClassSlot[], grade: CurriculumGradeLevel | null): Record<string, number[]> {
  const out: Record<string, number[]> = {};
  const nameById = new Map(subjects.map((s) => [s.id, s.name]));
  for (const slot of slots) {
    const name = nameById.get(slot.subjectId);
    if (!name) continue;
    const match = matchSubjectToStemCurriculum(name, grade);
    if (!match.isStemSubject || !match.stemSubjectId) continue;
    for (const c of cards) {
      if (c.subjectId !== match.stemSubjectId) continue;
      const list = out[c.key] || (out[c.key] = []);
      if (!list.includes(slot.dayOfWeek)) list.push(slot.dayOfWeek);
    }
  }
  return out;
}

function weekdayOf(ymd: string): number {
  const [y, m, d] = ymd.split('-').map(Number);
  return (new Date(y, m - 1, d).getDay() + 6) % 7; // 0 = lundi
}

/** Jour de classe préparé : demain ; vendredi et samedi → lundi. */
export function targetClassDay(today: string): number {
  const dow = weekdayOf(today);
  return dow >= 4 && dow <= 5 ? 0 : (dow + 1) % 7;
}

function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619) >>> 0;
  return h;
}

export interface QuestInput {
  today: string;
  cards: Pick<SubjectCardModel, 'key' | 'title' | 'color' | 'glyph' | 'percent'>[];
  /** Jours de cours par carte (vide = pas d'emploi du temps). */
  classDays: Record<string, number[]>;
  /** Minutes travaillées par carte sur 7 jours et sur 14 jours. */
  minutes7: Record<string, number>;
  minutes14: Record<string, number>;
  /** Graine (identifiant de l'élève) : deux élèves n'ont pas le même tirage à égalité. */
  seed: string;
}

/** Les 3 quêtes du jour (calcul pur, testé à part). */
export function buildDailyQuests(input: QuestInput): QuestDay {
  const { today, classDays, seed } = input;
  // Matières terminées à 100 % écartées, sauf s'il ne reste qu'elles
  const open = input.cards.filter((c) => c.percent < 100);
  const pool = open.length >= QUEST_COUNT ? open : input.cards;
  const tie = (key: string) => hash(`${seed}|${today}|${key}`);
  const leastWorked = (minutes: Record<string, number>) => (a: { key: string }, b: { key: string }) =>
    (minutes[a.key] || 0) - (minutes[b.key] || 0) || tie(a.key) - tie(b.key);

  const hasTimetable = Object.keys(classDays).length > 0;
  const chosen: { card: (typeof pool)[number]; reason: DailyQuest['reason'] }[] = [];
  if (hasTimetable) {
    const day = targetClassDay(today);
    for (const card of pool.filter((c) => classDays[c.key]?.includes(day)).sort(leastWorked(input.minutes7))) {
      if (chosen.length < QUEST_COUNT) chosen.push({ card, reason: 'cours' });
    }
  }
  for (const card of [...pool].sort(leastWorked(input.minutes14))) {
    if (chosen.length >= QUEST_COUNT) break;
    if (!chosen.some((c) => c.card.key === card.key)) chosen.push({ card, reason: 'peu_travaille' });
  }

  const split = SPLITS[tie('total') % SPLITS.length].slice(0, chosen.length);
  return {
    ymd: today,
    fromTimetable: hasTimetable,
    quests: chosen.map(({ card, reason }, i) => ({
      id: `${today}:${card.key}`,
      subjectKey: card.key,
      title: card.title,
      color: card.color,
      glyph: card.glyph,
      targetMin: split[i],
      reason,
    })),
  };
}

// ---------------------------------------------------------------------------
// Quêtes figées pour la journée, et progression
// ---------------------------------------------------------------------------
const DAY_KEY = (uid: string) => `konan_quests_v1_${uid}`;
const SEEN_KEY = (uid: string) => `konan_quests_seen_v1_${uid}`;

function readJson<T>(key: string): T | null {
  try {
    return JSON.parse(localStorage.getItem(key) || 'null') as T | null;
  } catch {
    return null;
  }
}
function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // stockage plein ou bloqué : les quêtes seront recalculées (mêmes résultats dans la journée)
  }
}

/** Quêtes du jour de l'élève : calculées une fois par jour puis gardées telles quelles. */
export function getDailyQuests(
  uid: string,
  cards: SubjectCardModel[],
  timetable: { subjects: Subject[]; classSlots: ClassSlot[]; grade: CurriculumGradeLevel | null },
  today: string = localYmd(),
): QuestDay | null {
  const saved = readJson<QuestDay>(DAY_KEY(uid));
  if (saved && saved.ymd === today && Array.isArray(saved.quests) && saved.quests.length) return saved;
  if (!cards.length) return null;
  const day = buildDailyQuests({
    today,
    cards,
    classDays: classDaysByCard(cards, timetable.subjects, timetable.classSlots, timetable.grade),
    minutes7: getMinutesBySubject(uid, 7, today),
    minutes14: getMinutesBySubject(uid, 14, today),
    seed: uid,
  });
  if (day.quests.length) writeJson(DAY_KEY(uid), day);
  return day;
}

/** Quêtes du jour déjà calculées (sans les cartes des matières), ou null. */
export function savedDailyQuests(uid: string, today: string = localYmd()): QuestDay | null {
  const saved = readJson<QuestDay>(DAY_KEY(uid));
  return saved && saved.ymd === today && Array.isArray(saved.quests) && saved.quests.length ? saved : null;
}

/** Minutes faites aujourd'hui dans la matière de chaque quête. */
export function questProgress(uid: string, day: QuestDay, today: string = localYmd()): QuestProgress[] {
  return day.quests.map((q) => {
    const doneMin = Math.min(q.targetMin, Math.floor(questSeconds(uid, q.subjectKey, today) / 60));
    return { ...q, doneMin, percent: Math.round((100 * doneMin) / q.targetMin), completed: doneMin >= q.targetMin };
  });
}

/** Minutes déjà montrées à l'élève sur l'écran « Quêtes du jour » (pour animer de l'ancien au nouveau). */
export function readQuestsSeen(uid: string, today: string = localYmd()): Record<string, number> {
  const saved = readJson<{ ymd: string; seen: Record<string, number> }>(SEEN_KEY(uid));
  return saved && saved.ymd === today && saved.seen ? saved.seen : {};
}
export function markQuestsSeen(uid: string, progress: QuestProgress[], today: string = localYmd()): void {
  writeJson(SEEN_KEY(uid), { ymd: today, seen: Object.fromEntries(progress.map((p) => [p.id, p.doneMin])) });
}

// ---------------------------------------------------------------------------
// Pièces : réclamées automatiquement au serveur dès qu'une quête est finie
// ---------------------------------------------------------------------------
const CLAIMED_KEY = (uid: string) => `konan_quests_claimed_v1_${uid}`;
const IMPORT_KEY = (uid: string) => `konan_quest_import_paid_v1_${uid}`;

export function claimedQuestKeys(uid: string, today: string = localYmd()): string[] {
  const saved = readJson<{ ymd: string; keys: string[] }>(CLAIMED_KEY(uid));
  return saved && saved.ymd === today && Array.isArray(saved.keys) ? saved.keys : [];
}
function rememberClaimed(uid: string, keys: string[], today: string): void {
  writeJson(CLAIMED_KEY(uid), { ymd: today, keys: [...new Set(keys)] });
}
export function importQuestPaid(uid: string): boolean {
  return readJson<boolean>(IMPORT_KEY(uid)) === true;
}

let claiming = false;
let lastNotEnoughAt = 0;

/**
 * Demande au serveur les pièces des quêtes finies (et de l'import de l'emploi du temps), une fois chacune.
 * Si le serveur n'a pas encore reçu les minutes (ligue synchronisée ~2 s après chaque mini-leçon),
 * on réessaie au prochain passage, au plus toutes les 20 secondes.
 */
export async function claimQuestRewards(uid: string, progress: QuestProgress[], opts: { hasTimetable: boolean }): Promise<number> {
  if (claiming || typeof window === 'undefined') return 0;
  const today = localYmd();
  const claimed = claimedQuestKeys(uid, today);
  const due = progress.filter((p) => p.completed && !claimed.includes(p.subjectKey));
  const importDue = opts.hasTimetable && !importQuestPaid(uid);
  if (!due.length && !importDue) return 0;
  if (due.length && !importDue && Date.now() - lastNotEnoughAt < 20_000) return 0;
  claiming = true;
  let paid = 0;
  try {
    const api = await import('../services/friendsApi');
    const keys = [...claimed];
    let gold: number | undefined;
    for (const q of due) {
      const r = await api.claimDailyQuest(q.subjectKey, q.targetMin);
      if (typeof r.gold === 'number') gold = r.gold;
      if (!r.error) { paid += r.rewardGold || 0; keys.push(q.subjectKey); }
      else if (r.error === 'ALREADY_CLAIMED' || r.error === 'DAILY_LIMIT') keys.push(q.subjectKey);
      else if (r.error === 'NOT_ENOUGH') lastNotEnoughAt = Date.now();
    }
    rememberClaimed(uid, keys, today);
    if (importDue) {
      const r = await api.claimImportQuest();
      if (typeof r.gold === 'number') gold = r.gold;
      if (!r.error) paid += r.rewardGold || 0;
      if (!r.error || r.error === 'ALREADY_CLAIMED') writeJson(IMPORT_KEY(uid), true);
    }
    if (typeof gold === 'number') window.dispatchEvent(new CustomEvent(GOLD_EVENT, { detail: { gold } }));
    if (paid) window.dispatchEvent(new Event(QUEST_EVENT));
  } catch {
    // hors ligne : on réessaiera
  } finally {
    claiming = false;
  }
  return paid;
}

// ---------------------------------------------------------------------------
// Coffre du jour (contenu tiré par le serveur), mémorisé pour l'afficher une fois ouvert
// ---------------------------------------------------------------------------
export interface ChestResult { rarity: 'rare' | 'super_rare' | 'epique' | 'legendaire'; kind: 'gold' | 'energy' | 'skin'; gold?: number; energy?: number | 'full'; itemId?: string }
const CHEST_KEY = (uid: string) => `konan_chest_v1_${uid}`;

export function openedChest(uid: string, today: string = localYmd()): ChestResult | null {
  const saved = readJson<{ ymd: string; chest: ChestResult }>(CHEST_KEY(uid));
  return saved && saved.ymd === today && saved.chest ? saved.chest : null;
}
export function rememberChest(uid: string, chest: ChestResult, today: string = localYmd()): void {
  writeJson(CHEST_KEY(uid), { ymd: today, chest });
}

/** Une quête a-t-elle avancé depuis le dernier écran « Quêtes du jour » ? */
export function questsAdvanced(uid: string, today: string = localYmd()): boolean {
  const day = savedDailyQuests(uid, today);
  if (!day) return false;
  const seen = readQuestsSeen(uid, today);
  return questProgress(uid, day, today).some((p) => p.doneMin > (seen[p.id] || 0));
}
