/**
 * Quêtes du jour (fondateur, 2026-12-08, sur le modèle de Duolingo).
 *
 * - Chaque jour, des quêtes de révision « Fais N mini-leçons de <matière> » : 2 en semaine, 3 le week-end
 *   (jours de bosse), 4 à 7 mini-leçons chacune selon la maîtrise de la matière (2026-12-10).
 * - Avec un emploi du temps : les matières du prochain jour de classe (demain ; le vendredi et le samedi,
 *   celles du lundi), les moins travaillées d'abord. Sans emploi du temps : les matières les moins
 *   travaillées ces 14 derniers jours (l'élève ne choisit pas), plus une quête « Importe ton emploi du temps ».
 * - La progression est automatique : chaque mini-leçon terminée dans la matière compte (questTime).
 *   L'élève n'a rien à lancer.
 * - Les quêtes du jour sont figées à leur premier calcul : elles ne changent pas dans la journée.
 * - Récompense : un coffre par quête finie, tiré et donné par le serveur.
 */
import type { ClassSlot, Subject } from '../types';
import type { CurriculumGradeLevel } from './curriculum/types';
import type { SubjectCardModel } from './curriculum/mastery';
import { matchSubjectToStemCurriculum } from './curriculum/curriculumMatcher';
import { localYmd } from './curriculum/reviewMemory';
import { getMinutesBySubject } from './studyChrono';
import { GOLD_EVENT, QUEST_EVENT, questLessons } from './questTime';
import { buildRevisionPlan, pruneHomeworkOutsideTimetable, questHomework, type HomeworkKind } from './homework';

export { addQuestLesson, CHEST_EVENT, GOLD_EVENT, QUEST_EVENT } from './questTime';

/**
 * 2026-12-10 (fondateur) : ce sont des RÉVISIONS, pas un truc rapide → 4 à 7 mini-leçons par matière.
 * 2 quêtes en semaine, 3 le samedi et le dimanche (jours de bosse).
 */
export const QUEST_COUNT = 2;
export const WEEKEND_QUEST_COUNT = 3;
export const IMPORT_QUEST_GOLD = 20;
export const QUEST_MIN_LESSONS = 4;
export const QUEST_MAX_LESSONS = 7;

/** Mini-leçons de la quête selon la matière : moins elle est maîtrisée, plus il y en a (0-24 % → 7 … 75 % et + → 4). */
export function questTarget(percent: number): number {
  const p = Math.max(0, Math.min(100, Number(percent) || 0));
  return Math.max(QUEST_MIN_LESSONS, QUEST_MAX_LESSONS - Math.floor(p / 25));
}

/**
 * Taille d'une quête de révision (fondateur, 2026-12-12 : « c'est toujours 7 mini-leçons, c'est basé sur quoi ? »).
 * Avant : seulement la maîtrise → un élève qui débute (0 %) avait 7 partout, tous les jours.
 * Maintenant :
 * - la maîtrise de la matière donne la base (0-24 % → 7 … 75 % et + → 4) ;
 * - élève qui reprend (moins de 30 min de travail ces 7 jours) : 6 au plus, pour qu'il puisse finir ;
 * - chaque jour et chaque matière, la quête peut être allégée de 0, 1 ou 2 mini-leçons (tirage fixe pour la journée).
 * Toujours entre 4 et 7 (le serveur refuse le coffre en dessous de 4).
 */
export function revisionTarget(percent: number, weekMinutes: number, tieHash: number): number {
  let base = questTarget(percent);
  if (weekMinutes < 30) base = Math.min(base, QUEST_MAX_LESSONS - 1);
  return Math.max(QUEST_MIN_LESSONS, Math.min(QUEST_MAX_LESSONS, base - (tieHash % 3)));
}

/** Samedi ou dimanche ? */
export function isWeekend(ymd: string): boolean {
  return weekdayOf(ymd) >= 5;
}

export interface DailyQuest {
  id: string;
  subjectKey: string;
  title: string;
  color: string;
  glyph: string;
  /** Nombre de mini-leçons à faire. */
  target: number;
  /** Pourquoi cette matière : devoir dans 7 jours au plus, cours au prochain jour de classe, ou matière délaissée. */
  reason: 'devoir' | 'cours' | 'peu_travaille';
  /** Quête d'un devoir (« Mes devoirs ») : elle mène à la page du devoir. */
  homework?: { id: string; kind: HomeworkKind; date: string };
}

export interface QuestDay {
  ymd: string;
  quests: DailyQuest[];
  /** Quêtes tirées de l'emploi du temps (sinon : matières les moins travaillées). */
  fromTimetable: boolean;
  /** Classe + matières + emploi du temps au moment du calcul : s'ils changent, les quêtes sont recalculées. */
  context?: string;
}

export interface QuestProgress extends DailyQuest {
  /** Mini-leçons faites aujourd'hui (plafonné à target). */
  done: number;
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
  /** Devoirs de J-7 à J-1 (le plus proche d'abord), avec la préparation des chapitres du devoir en %. */
  homework?: { id: string; subjectKey: string; kind: HomeworkKind; date: string; readiness: number }[];
}

/** Quête d'un devoir : 4 à 7 mini-leçons selon la préparation de SES chapitres. */
function homeworkQuest(card: QuestInput['cards'][number], hw: NonNullable<QuestInput['homework']>[number], today: string): DailyQuest {
  return {
    id: `${today}:${card.key}`,
    subjectKey: card.key,
    title: card.title,
    color: card.color,
    glyph: card.glyph,
    target: questTarget(hw.readiness),
    reason: 'devoir',
    homework: { id: hw.id, kind: hw.kind, date: hw.date },
  };
}

/** Les quêtes du jour (calcul pur, testé à part). */
export function buildDailyQuests(input: QuestInput): QuestDay {
  const { today, classDays, seed } = input;
  const count = isWeekend(today) ? WEEKEND_QUEST_COUNT : QUEST_COUNT;
  // Avec un emploi du temps : SEULEMENT ses matières (fondateur, 2026-12-10 : « Algorithmique » n'est pas dans
  // mon EDT, pourquoi on me la propose ?). Sans emploi du temps : toutes les matières de la classe.
  const hasTimetable = Object.keys(classDays).length > 0;
  const cards = hasTimetable ? input.cards.filter((c) => classDays[c.key]?.length) : input.cards;
  // Matières terminées à 100 % écartées, sauf s'il ne reste qu'elles
  const open = cards.filter((c) => c.percent < 100);
  const pool = open.length >= count ? open : cards;
  const tie = (key: string) => hash(`${seed}|${today}|${key}`);
  const leastWorked = (minutes: Record<string, number>) => (a: { key: string }, b: { key: string }) =>
    (minutes[a.key] || 0) - (minutes[b.key] || 0) || tie(a.key) - tie(b.key);

  // Devoirs proches d'abord : ils PRENNENT la place de quêtes de révision (il reste toujours au moins une révision)
  const hwQuests: DailyQuest[] = [];
  for (const hw of input.homework || []) {
    if (hwQuests.length >= count - 1) break;
    const card = cards.find((c) => c.key === hw.subjectKey);
    if (card && !hwQuests.some((q) => q.subjectKey === card.key)) hwQuests.push(homeworkQuest(card, hw, today));
  }

  const chosen: { card: (typeof pool)[number]; reason: DailyQuest['reason'] }[] = [];
  const revisionCount = count - hwQuests.length;
  const taken = (key: string) => hwQuests.some((q) => q.subjectKey === key) || chosen.some((c) => c.card.key === key);
  if (hasTimetable) {
    const day = targetClassDay(today);
    for (const card of pool.filter((c) => classDays[c.key]?.includes(day)).sort(leastWorked(input.minutes7))) {
      if (chosen.length < revisionCount && !taken(card.key)) chosen.push({ card, reason: 'cours' });
    }
  }
  for (const card of [...pool].sort(leastWorked(input.minutes14))) {
    if (chosen.length >= revisionCount) break;
    if (!taken(card.key)) chosen.push({ card, reason: 'peu_travaille' });
  }

  // Une quête de révision dont la matière a aussi un devoir proche devient la quête de ce devoir
  const hwOf = (key: string) => (input.homework || []).find((h) => h.subjectKey === key);
  for (let i = 0; i < chosen.length; i++) {
    const hw = hwOf(chosen[i].card.key);
    if (hw) {
      hwQuests.push(homeworkQuest(chosen[i].card, hw, today));
      chosen.splice(i--, 1);
    }
  }

  const weekMinutes = Object.values(input.minutes7).reduce((a, v) => a + (Number(v) || 0), 0);
  return {
    ymd: today,
    fromTimetable: hasTimetable,
    quests: [...hwQuests, ...chosen.map(({ card, reason }) => ({
      id: `${today}:${card.key}`,
      subjectKey: card.key,
      title: card.title,
      color: card.color,
      glyph: card.glyph,
      target: revisionTarget(card.percent, weekMinutes, hash(`size|${seed}|${today}|${card.key}`)),
      reason,
    }))],
  };
}

// ---------------------------------------------------------------------------
// Quêtes figées pour la journée, et progression
// ---------------------------------------------------------------------------
// v3 (2026-12-10) : quêtes de révision 4 à 7 mini-leçons ; v4 (même jour) : seulement les matières de l'EDT
const DAY_KEY = (uid: string) => `konan_quests_v4_${uid}`;
const SEEN_KEY = (uid: string) => `konan_quests_seen_v2_${uid}`;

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
  const classDays = classDaysByCard(cards, timetable.subjects, timetable.classSlots, timetable.grade);
  // Devoirs : seulement ceux d'une matière de l'emploi du temps (s'il y en a un) ; les autres sont retirés
  // (après le rendu : retirer un devoir prévient les autres écrans)
  if (Object.keys(classDays).length) {
    const keep = new Set(Object.keys(classDays));
    setTimeout(() => pruneHomeworkOutsideTimetable(uid, keep), 0);
  }
  const homework = homeworkInput(uid, Object.keys(classDays).length ? cards.filter((c) => classDays[c.key]?.length) : cards, today);
  const context = questContext(cards, classDays, timetable.grade);
  const saved = readJson<QuestDay>(DAY_KEY(uid));
  const savedToday = saved && saved.ymd === today && Array.isArray(saved.quests) && saved.quests.length ? saved : null;
  // Fondateur, 2026-12-12 : nouvel emploi du temps, matière ajoutée ou retirée, autre classe (lycée → LMD) :
  // les quêtes du jour sont recalculées tout de suite (avant : figées jusqu'au lendemain).
  if (savedToday && (savedToday.context === context || !cards.length)) {
    // Devoir noté dans la journée : sa quête remplace tout de suite une quête de révision pas encore commencée
    const updated = withNewHomework(uid, savedToday, cards, homework, today);
    if (updated !== savedToday) writeJson(DAY_KEY(uid), updated);
    return updated;
  }
  if (!cards.length) return null;
  const day: QuestDay = {
    ...buildDailyQuests({
      today,
      cards,
      classDays,
      minutes7: getMinutesBySubject(uid, 7, today),
      minutes14: getMinutesBySubject(uid, 14, today),
      seed: uid,
      homework,
    }),
    context,
  };
  // Quête déjà commencée ou coffre ouvert dans une matière qui reste : même taille qu'avant (la barre ne recule pas)
  if (savedToday) {
    const chests = openedQuestChests(uid, today);
    day.quests = day.quests.map((q) => {
      const old = savedToday.quests.find((o) => o.subjectKey === q.subjectKey);
      return old && (chests[q.subjectKey] || questLessons(uid, q.subjectKey, today) > 0) ? { ...q, target: old.target } : q;
    });
  }
  if (day.quests.length) writeJson(DAY_KEY(uid), day);
  return day;
}

/** Empreinte de la classe, des matières et de l'emploi du temps (jours de cours de chaque matière). */
function questContext(cards: SubjectCardModel[], classDays: Record<string, number[]>, grade: CurriculumGradeLevel | null): string {
  const keys = cards.map((c) => c.key).sort().join(',');
  const days = Object.keys(classDays).sort().map((k) => `${k}:${[...classDays[k]].sort().join('')}`).join(',');
  return `${grade || ''}|${keys}|${days}`;
}

/** Devoirs de J-7 à J-1 avec la préparation de leurs chapitres (pour la taille de la quête). */
function homeworkInput(uid: string, cards: SubjectCardModel[], today: string): NonNullable<QuestInput['homework']> {
  try {
    return questHomework(uid, today).flatMap((h) => {
      const card = cards.find((c) => c.key === h.subjectKey);
      if (!card) return [];
      return [{ id: h.id, subjectKey: h.subjectKey, kind: h.kind, date: h.date, readiness: buildRevisionPlan(uid, card, h, today).readiness }];
    });
  } catch {
    return [];
  }
}

/**
 * Quêtes déjà figées aujourd'hui + devoir noté depuis : la quête de la même matière devient celle du devoir
 * (même progression) ; sinon la dernière quête de révision encore à 0 (coffre pas ouvert) est remplacée.
 * Il reste toujours au moins une quête de révision.
 */
function withNewHomework(uid: string, day: QuestDay, cards: SubjectCardModel[], homework: NonNullable<QuestInput['homework']>, today: string): QuestDay {
  let quests = day.quests;
  let changed = false;
  const chests = openedQuestChests(uid, today);
  for (const hw of homework) {
    if (quests.some((q) => q.homework?.id === hw.id)) continue;
    const card = cards.find((c) => c.key === hw.subjectKey);
    if (!card) continue;
    const revisions = quests.filter((q) => q.reason !== 'devoir');
    const sameSubject = quests.findIndex((q) => q.subjectKey === card.key);
    if (sameSubject >= 0) {
      if (quests[sameSubject].reason === 'devoir') continue; // un autre devoir de la matière a déjà sa quête
      quests = quests.map((q, i) => (i === sameSubject ? { ...q, reason: 'devoir', homework: { id: hw.id, kind: hw.kind, date: hw.date } } : q));
      changed = true;
      continue;
    }
    if (revisions.length <= 1) continue;
    let replace = -1;
    for (let i = quests.length - 1; i >= 0; i--) {
      const q = quests[i];
      if (q.reason !== 'devoir' && !chests[q.subjectKey] && questLessons(uid, q.subjectKey, today) === 0) { replace = i; break; }
    }
    if (replace < 0) continue;
    const next = homeworkQuest(card, hw, today);
    quests = [...quests.filter((_, i) => i !== replace), next].sort((a, b) => (a.reason === 'devoir' ? 0 : 1) - (b.reason === 'devoir' ? 0 : 1));
    changed = true;
  }
  return changed ? { ...day, quests } : day;
}

/** Quêtes du jour déjà calculées (sans les cartes des matières), ou null. */
export function savedDailyQuests(uid: string, today: string = localYmd()): QuestDay | null {
  const saved = readJson<QuestDay>(DAY_KEY(uid));
  return saved && saved.ymd === today && Array.isArray(saved.quests) && saved.quests.length ? saved : null;
}

/** Mini-leçons faites aujourd'hui dans la matière de chaque quête. */
export function questProgress(uid: string, day: QuestDay, today: string = localYmd()): QuestProgress[] {
  return day.quests.map((q) => {
    const done = Math.min(q.target, questLessons(uid, q.subjectKey, today));
    return { ...q, done, percent: Math.round((100 * done) / q.target), completed: done >= q.target };
  });
}

/** Mini-leçons déjà montrées à l'élève sur l'écran « Quêtes du jour » (pour animer de l'ancien au nouveau). */
export function readQuestsSeen(uid: string, today: string = localYmd()): Record<string, number> {
  const saved = readJson<{ ymd: string; seen: Record<string, number> }>(SEEN_KEY(uid));
  return saved && saved.ymd === today && saved.seen ? saved.seen : {};
}
export function markQuestsSeen(uid: string, progress: QuestProgress[], today: string = localYmd()): void {
  writeJson(SEEN_KEY(uid), { ymd: today, seen: Object.fromEntries(progress.map((p) => [p.id, p.done])) });
}

// ---------------------------------------------------------------------------
// Quête « Importe ton emploi du temps » : 20 pièces réclamées automatiquement, une seule fois
// ---------------------------------------------------------------------------
const IMPORT_KEY = (uid: string) => `konan_quest_import_paid_v1_${uid}`;

export function importQuestPaid(uid: string): boolean {
  return readJson<boolean>(IMPORT_KEY(uid)) === true;
}

let claimingImport = false;
/** Demande au serveur les 20 pièces de l'import de l'emploi du temps (une seule fois dans la vie du compte). */
export async function claimImportReward(uid: string): Promise<void> {
  if (claimingImport || typeof window === 'undefined' || importQuestPaid(uid)) return;
  claimingImport = true;
  try {
    const api = await import('../services/friendsApi');
    const r = await api.claimImportQuest();
    if (typeof r.gold === 'number') window.dispatchEvent(new CustomEvent(GOLD_EVENT, { detail: { gold: r.gold } }));
    if (!r.error || r.error === 'ALREADY_CLAIMED') writeJson(IMPORT_KEY(uid), true);
    if (!r.error) window.dispatchEvent(new Event(QUEST_EVENT));
  } catch {
    // hors ligne : on réessaiera
  } finally {
    claimingImport = false;
  }
}

// ---------------------------------------------------------------------------
// Coffres de quêtes (un par quête finie, contenu tiré par le serveur), mémorisés pour les afficher ouverts
// ---------------------------------------------------------------------------
export type ChestRarity = 'rare' | 'super_rare' | 'epique' | 'legendaire';
export const CHEST_RARITIES: ChestRarity[] = ['rare', 'super_rare', 'epique', 'legendaire'];
export interface ChestResult { rarity: ChestRarity; kind: 'gold' | 'energy' | 'skin'; gold?: number; energy?: number | 'full'; itemId?: string }
const CHESTS_KEY = (uid: string) => `konan_quest_chests_v1_${uid}`;

/** Coffres déjà ouverts aujourd'hui, par matière de quête. */
export function openedQuestChests(uid: string, today: string = localYmd()): Record<string, ChestResult> {
  const saved = readJson<{ ymd: string; chests: Record<string, ChestResult> }>(CHESTS_KEY(uid));
  return saved && saved.ymd === today && saved.chests ? saved.chests : {};
}
export function rememberQuestChest(uid: string, subjectKey: string, chest: ChestResult, today: string = localYmd()): void {
  writeJson(CHESTS_KEY(uid), { ymd: today, chests: { ...openedQuestChests(uid, today), [subjectKey]: chest } });
}

/**
 * Les 3 touches du coffre (comme Brawl Stars) : il part toujours Rare et peut monter d'un ou plusieurs
 * crans à chaque touche, jusqu'à la rareté tirée par le serveur. Renvoie la rareté après chaque touche
 * (index 0 = avant la 1re touche). Aléatoire, seulement pour le spectacle : le résultat est déjà fixé.
 */
export function chestTapPath(final: ChestRarity, rand: () => number = Math.random): ChestRarity[] {
  const goal = Math.max(0, CHEST_RARITIES.indexOf(final));
  const taps = 3;
  // Nombre de touches qui font monter le coffre (au moins 1 si la rareté monte), placées au hasard
  const ups = goal === 0 ? 0 : 1 + Math.floor(rand() * Math.min(taps, goal));
  const slots = [0, 1, 2].sort(() => rand() - 0.5).slice(0, ups).sort();
  // Répartit les crans entre ces touches (chacune au moins 1)
  const steps = slots.map(() => 1);
  for (let left = goal - ups; left > 0; left--) steps[Math.floor(rand() * steps.length)]++;
  const path: ChestRarity[] = [CHEST_RARITIES[0]];
  let level = 0;
  for (let t = 0; t < taps; t++) {
    const i = slots.indexOf(t);
    if (i >= 0) level += steps[i];
    path.push(CHEST_RARITIES[level]);
  }
  return path;
}

/** Une quête a-t-elle avancé depuis le dernier écran « Quêtes du jour » ? */
export function questsAdvanced(uid: string, today: string = localYmd()): boolean {
  const day = savedDailyQuests(uid, today);
  if (!day) return false;
  const seen = readQuestsSeen(uid, today);
  return questProgress(uid, day, today).some((p) => p.done > (seen[p.id] || 0));
}
