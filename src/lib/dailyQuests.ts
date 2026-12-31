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
 * - Les quêtes du jour sont figées à leur premier calcul : elles ne changent pas dans la journée, sauf pour se
 *   raccourcir le soir quand il est tard ou que l'élève s'est dit fatigué (lightEvening.ts, 2026-12-31).
 * - 2026-12-31 : à travail à peu près égal, la matière qui en a le plus besoin passe d'abord (niveau réel sur ce que la
 *   classe a vu, erreurs pas réglées : studyNeed.ts) ; le créneau se remplit au vrai rythme de l'élève (studyPace.ts).
 * - Récompense : un coffre par quête finie, tiré et donné par le serveur.
 */
import type { BurnoutPlan, ClassSlot, Subject } from '../types';
import { eveningSession, lessonsCapacity, SESSION_MINUTES_PER_LESSON, subjectWeight } from './burnout/weekPlan';
import { readRebalance } from './burnout/dailyRule';
import type { CurriculumGradeLevel } from './curriculum/types';
import type { SubjectCardModel } from './curriculum/mastery';
import { matchSubjectToStemCurriculum } from './curriculum/curriculumMatcher';
import { localYmd } from './curriculum/reviewMemory';
import { getMinutesBySubject } from './studyChrono';
import { GOLD_EVENT, QUEST_EVENT, questLessons, tomorrowPlanMode } from './questTime';
import { buildRevisionPlan, daysUntil, pruneHomeworkOutsideTimetable, questHomework, type HomeworkKind } from './homework';
import { needScore, readNeeds, seenLevel, type SubjectNeed } from './studyNeed';
import { lessonMinutes } from './studyPace';
import { DEFAULT_EVENING_END, lateStep, lightenQuests, type LightStep } from './lightEvening';
import { tiredOn } from '../features/checkin/checkInLogic';
import { buildTomorrowPlan, classLoad, DEFAULT_ALERT_TIME, isHeavyDay, preparedYmd, tomorrowAlertTime, type TomorrowInput } from './tomorrowPlan';
import { holidayOn, type SchoolHoliday } from './schoolCalendar';

export { addQuestLesson, CHEST_EVENT, GOLD_EVENT, QUEST_EVENT, setTomorrowPlanMode, tomorrowPlanMode } from './questTime';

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
  /** Programme raccourci ce soir : étapes déjà appliquées, et la raison à dire si des mini-leçons ont été retirées. */
  light?: LightStep[];
  shortened?: 'fatigue' | 'tard';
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

/** Vacances ce soir : le jour de classe qu'on préparerait n'a pas cours (dès le vendredi soir du départ, jusqu'à l'avant-veille de la reprise). */
export function holidayEvening(today: string): SchoolHoliday | null {
  return holidayOn(preparedYmd(today));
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
  homework?: { id: string; subjectKey: string; kind: HomeworkKind; date: string; readiness: number; /** Mini-leçons du devoir encore à travailler */ pending?: number }[];
  /** Ce dont chaque matière a besoin (niveau sur ce que la classe a vu, erreurs, questions à revoir). */
  needs?: Record<string, SubjectNeed>;
  /** Journée de cours chargée, sans rythme validé : les quêtes de révision restent au minimum. */
  heavy?: boolean;
  /** Priorité de la matière dans la série (C : maths/physique…), par carte : départage à travail égal, comme l'aperçu de l'accueil. */
  weights?: Record<string, number>;
  /** Vacances : pas de cours à préparer, seulement les matières les moins travaillées (et les devoirs). */
  holiday?: boolean;
  /** Soir de semaine avec le rythme validé à l'accueil : temps de travail du créneau et rattrapage du soir. */
  session?: { workMinutes: number; catchUpMinutes: number; /** Minutes par mini-leçon de cet élève */ pace?: number } | null;
}

/**
 * Programme du soir ajusté au créneau validé (accueil anti-burnout, 2026-12-12) :
 * - le rattrapage (« Rééquilibrer sans stress ») ajoute des mini-leçons, la première ligne d'abord (7 au plus) ;
 * - le total ne dépasse pas ce qui tient dans le créneau (4 au moins par ligne : minimum du serveur).
 */
export function fitToSession(quests: DailyQuest[], capacity: number, extraLessons: number): DailyQuest[] {
  const t = quests.map((q) => q.target);
  let extra = Math.max(0, extraLessons);
  for (let i = 0; i < t.length && extra > 0; i++) {
    const add = Math.min(extra, QUEST_MAX_LESSONS - t[i]);
    if (add > 0) { t[i] += add; extra -= add; }
  }
  while (t.reduce((a, b) => a + b, 0) > capacity) {
    let k = -1;
    for (let i = 0; i < t.length; i++) if (t[i] > QUEST_MIN_LESSONS && (k < 0 || t[i] > t[k])) k = i;
    if (k < 0) break;
    t[k]--;
  }
  return quests.map((q, i) => (t[i] === q.target ? q : { ...q, target: t[i] }));
}

/** Mini-leçons d'un devoir ce soir : ce qui reste à travailler, réparti sur les soirs avant le devoir (pas tout la veille). */
function homeworkLessons(hw: NonNullable<QuestInput['homework']>[number], today: string): number {
  if (hw.pending === undefined) return questTarget(hw.readiness);
  return Math.max(QUEST_MIN_LESSONS, Math.min(QUEST_MAX_LESSONS, Math.ceil(hw.pending / Math.max(1, daysUntil(hw.date, today)))));
}

/** Quête d'un devoir : 4 à 7 mini-leçons selon la préparation de SES chapitres. */
function homeworkQuest(card: QuestInput['cards'][number], hw: NonNullable<QuestInput['homework']>[number], today: string): DailyQuest {
  return {
    id: `${today}:${card.key}`,
    subjectKey: card.key,
    title: card.title,
    color: card.color,
    glyph: card.glyph,
    target: homeworkLessons(hw, today),
    reason: 'devoir',
    homework: { id: hw.id, kind: hw.kind, date: hw.date },
  };
}

/** Les quêtes du jour (calcul pur, testé à part). */
export function buildDailyQuests(input: QuestInput): QuestDay {
  const { today, classDays, seed } = input;
  // Soir de semaine avec un rythme validé : 2 lignes seulement si le créneau en contient au moins 2 × 4 mini-leçons
  const session = !isWeekend(today) && input.session ? input.session : null;
  const pace = session?.pace ?? SESSION_MINUTES_PER_LESSON;
  const capacity = session ? lessonsCapacity(session.workMinutes + session.catchUpMinutes, pace) : Infinity;
  const count = isWeekend(today) ? WEEKEND_QUEST_COUNT : capacity < 2 * QUEST_MIN_LESSONS ? 1 : QUEST_COUNT;
  const weights = input.weights || {};
  // Avec un emploi du temps : SEULEMENT ses matières (fondateur, 2026-12-10 : « Algorithmique » n'est pas dans
  // mon EDT, pourquoi on me la propose ?). Sans emploi du temps : toutes les matières de la classe.
  const hasTimetable = Object.keys(classDays).length > 0;
  const cards = hasTimetable ? input.cards.filter((c) => classDays[c.key]?.length) : input.cards;
  // Matières terminées à 100 % écartées, sauf s'il ne reste qu'elles
  const open = cards.filter((c) => c.percent < 100);
  const pool = open.length >= count ? open : cards;
  const tie = (key: string) => hash(`${seed}|${today}|${key}`);
  // La moins travaillée d'abord, par tranches de 30 min : 40 ou 45 min, c'est pareil, et c'est le besoin qui décide
  const half = (n: number | undefined) => Math.floor((n || 0) / 30);
  const rank = (key: string) => (weights[key] ?? 1) + needScore(input.needs?.[key]);
  const leastWorked = (minutes: Record<string, number>) => (a: { key: string }, b: { key: string }) =>
    half(minutes[a.key]) - half(minutes[b.key]) || rank(b.key) - rank(a.key) || tie(a.key) - tie(b.key);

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
  if (hasTimetable && !input.holiday) {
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
  const quests: DailyQuest[] = [...hwQuests, ...chosen.map(({ card, reason }) => ({
      id: `${today}:${card.key}`,
      subjectKey: card.key,
      title: card.title,
      color: card.color,
      glyph: card.glyph,
      // Niveau sur ce que la classe a vu ; sans mesure, la maîtrise de toute la matière comme avant
      target: input.heavy ? QUEST_MIN_LESSONS : revisionTarget(seenLevel(input.needs?.[card.key]) ?? card.percent, weekMinutes, hash(`size|${seed}|${today}|${card.key}`)),
      reason,
    }))];
  return {
    ymd: today,
    fromTimetable: hasTimetable,
    quests: session ? fitToSession(quests, capacity, Math.round(session.catchUpMinutes / pace)) : quests,
  };
}

// ---------------------------------------------------------------------------
// Quêtes figées pour la journée, et progression
// ---------------------------------------------------------------------------
// v3 (2026-12-10) : quêtes de révision 4 à 7 mini-leçons ; v4 (même jour) : seulement les matières de l'EDT
// « Pour demain » : quêtes gardées à part (on peut éteindre l'interrupteur sans mélanger les deux calculs)
const DAY_KEY = (uid: string) => (tomorrowPlanMode() ? `konan_quests_tomorrow_v1_${uid}` : `konan_quests_v4_${uid}`);
const SEEN_KEY = (uid: string) => (tomorrowPlanMode() ? `konan_quests_tomorrow_seen_v1_${uid}` : `konan_quests_seen_v2_${uid}`);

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
export interface QuestTimetable {
  subjects: Subject[];
  classSlots: ClassSlot[];
  grade: CurriculumGradeLevel | null;
  /** Rythme validé à l'accueil anti-burnout (créneau, méthode, jours chargés) */
  rhythm?: BurnoutPlan | null;
}

/** Priorité de chaque carte dans la série de l'élève (départage à travail égal). */
function weightsOf(cards: SubjectCardModel[], grade: CurriculumGradeLevel | null): Record<string, number> {
  return Object.fromEntries(cards.map((c) => [c.key, subjectWeight(c.title, grade || '')]));
}

/** Créneau du soir `ymd` (lundi → vendredi) et rattrapage prévu ce soir-là ; null sans rythme ou le week-end. */
function sessionInput(uid: string, rhythm: BurnoutPlan | null | undefined, ymd: string): QuestInput['session'] {
  if (!rhythm) return null;
  const evening = eveningSession(rhythm, weekdayOf(ymd));
  if (!evening) return null;
  const catchUp = (readRebalance(uid)?.plan || []).find((c) => c.ymd === ymd)?.minutes || 0;
  return { workMinutes: evening.workMinutes, catchUpMinutes: catchUp, pace: lessonMinutes(uid) };
}

/** Journée chargée sans créneau validé : personne d'autre ne limite la soirée. */
function heavyWithoutSession(timetable: QuestTimetable, session: QuestInput['session'], ymd: string): boolean {
  return !session && !holidayOn(ymd) && isHeavyDay(classLoad(timetable.classSlots, ymd), timetable.rhythm?.heavyDays, ymd);
}

/** Heure de fin de la soirée de travail : le créneau validé (rattrapage compris), sinon le coucher, sinon 22 h 30. */
function eveningEnd(rhythm: BurnoutPlan | null | undefined, session: QuestInput['session'], ymd: string): number {
  const evening = rhythm ? eveningSession(rhythm, weekdayOf(ymd)) : null;
  if (evening) return evening.end + (session?.catchUpMinutes || 0);
  return rhythm ? Math.min(23 * 60, rhythm.bedtime) : DEFAULT_EVENING_END;
}

/** Programme raccourci s'il est tard, ou si l'élève s'est dit fatigué aujourd'hui. Chaque étape ne compte qu'une fois. */
function lightenDay(uid: string, day: QuestDay, timetable: QuestTimetable, today: string, now: Date): QuestDay {
  const steps: { step: LightStep; lessons: number }[] = [];
  if (tiredOn(uid, today)) steps.push({ step: 'fatigue', lessons: tomorrowPlanMode() ? 2 : QUEST_MIN_LESSONS });
  const late = lateStep(now.getHours() * 60 + now.getMinutes(), eveningEnd(timetable.rhythm, sessionInput(uid, timetable.rhythm, today), today));
  if (late) steps.push({ step: late.step, lessons: Math.floor(late.left / lessonMinutes(uid)) });
  const todo = steps.filter((s) => !day.light?.includes(s.step));
  if (!todo.length) return day;
  let next = day;
  for (const { step, lessons } of todo) {
    const quests = lightenQuests(next.quests, (q) => questLessons(uid, q.subjectKey, today), lessons);
    const changed = quests.length !== next.quests.length || quests.some((q, i) => q !== next.quests[i]);
    next = { ...next, quests, light: [...(next.light || []), step], ...(changed ? { shortened: step === 'fatigue' ? 'fatigue' as const : 'tard' as const } : {}) };
  }
  writeJson(DAY_KEY(uid), next);
  return next;
}

// « Travail ce soir X / Y min » (tonightWorkMinutes) supprimé le 2026-12-26 (fondateur) : le soir ne se compte plus en minutes.

function rhythmContext(rhythm: BurnoutPlan | null | undefined, session: QuestInput['session']): string {
  if (!rhythm) return '';
  return `${rhythm.start}-${rhythm.end}-${rhythm.pauseStyle}-${rhythm.heavyDayCap ?? ''}-${rhythm.heavyDays.join('')}-${session?.catchUpMinutes ?? 0}`;
}

/**
 * Programme prévu pour un autre soir de la semaine (tableau de l'onglet EDT) : même calcul que les quêtes,
 * avec le travail fait jusqu'ici. Aujourd'hui : utiliser getDailyQuests (programme figé de la journée).
 */
export function predictEveningQuests(uid: string, cards: SubjectCardModel[], timetable: QuestTimetable, ymd: string): DailyQuest[] {
  if (!cards.length) return [];
  const classDays = classDaysByCard(cards, timetable.subjects, timetable.classSlots, timetable.grade);
  const now = localYmd();
  if (tomorrowPlanMode()) {
    const homework = homeworkInput(uid, Object.keys(classDays).length ? cards.filter((c) => classDays[c.key]?.length) : cards, ymd);
    return buildTomorrowPlan(tomorrowInput(uid, cards, timetable, ymd, classDays, homework, now)).quests;
  }
  const session = sessionInput(uid, timetable.rhythm, ymd);
  return buildDailyQuests({
    today: ymd,
    cards,
    classDays,
    needs: readNeeds(uid, cards, timetable.grade, now),
    heavy: heavyWithoutSession(timetable, session, ymd),
    minutes7: getMinutesBySubject(uid, 7, now),
    minutes14: getMinutesBySubject(uid, 14, now),
    seed: uid,
    homework: homeworkInput(uid, Object.keys(classDays).length ? cards.filter((c) => classDays[c.key]?.length) : cards, ymd),
    weights: weightsOf(cards, timetable.grade),
    holiday: Boolean(holidayEvening(ymd)),
    session,
  }).quests;
}

/** Le programme du jour, raccourci s'il est tard ou si la journée a été difficile. */
export function getDailyQuests(
  uid: string,
  cards: SubjectCardModel[],
  timetable: QuestTimetable,
  today: string = localYmd(),
  now: Date = new Date(),
): QuestDay | null {
  // La nuit (avant 5 h), un programme d'une seule mini-leçon ; il est recalculé en entier le matin
  const night = now.getHours() < 5;
  const day = computeDailyQuests(uid, cards, timetable, today, night);
  return day && day.quests.length ? lightenDay(uid, day, timetable, today, now) : day;
}

function computeDailyQuests(uid: string, cards: SubjectCardModel[], timetable: QuestTimetable, today: string, night: boolean): QuestDay | null {
  const classDays = classDaysByCard(cards, timetable.subjects, timetable.classSlots, timetable.grade);
  // Devoirs : seulement ceux d'une matière de l'emploi du temps (s'il y en a un) ; les autres sont retirés
  // (après le rendu : retirer un devoir prévient les autres écrans)
  if (Object.keys(classDays).length) {
    const keep = new Set(Object.keys(classDays));
    setTimeout(() => pruneHomeworkOutsideTimetable(uid, keep), 0);
  }
  const homework = homeworkInput(uid, Object.keys(classDays).length ? cards.filter((c) => classDays[c.key]?.length) : cards, today);
  if (tomorrowPlanMode()) return getTomorrowQuests(uid, cards, timetable, today, classDays, homework, night);
  const session = sessionInput(uid, timetable.rhythm, today);
  // Rythme modifié ou rattrapage ajouté : le programme du soir est recalculé
  const holiday = Boolean(holidayEvening(today));
  const heavy = heavyWithoutSession(timetable, session, today);
  const context = `${questContext(cards, classDays, timetable.grade)}|${rhythmContext(timetable.rhythm, session)}${holiday ? '|vacances' : ''}${heavy ? '|lourd' : ''}${night ? '|nuit' : ''}`;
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
      weights: weightsOf(cards, timetable.grade),
      needs: readNeeds(uid, cards, timetable.grade, today),
      heavy,
      holiday,
      session,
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

/** Une ligne de la notification « Pour demain » : matière, nombre de mini-leçons, devoir éventuel. */
export interface TomorrowAlertItem {
  key: string;
  matiere: string;
  n: number;
  devoir?: HomeworkKind;
}
/** Notification « Pour demain » d'un soir : heure d'envoi, « demain », « lundi » ou « soir » (vacances), et quoi faire. */
export interface TomorrowAlertDay {
  ymd: string;
  time: string;
  pour: 'demain' | 'lundi' | 'soir';
  items: TomorrowAlertItem[];
}

/**
 * Notifications « Pour demain » des `days` prochains soirs (étape 2, fondateur 2026-12-25) : une seule par jour,
 * 1 h après la fin du dernier cours (18 h sans cours), avec exactement la quête de ce soir-là.
 */
export function tomorrowAlertDays(uid: string, cards: SubjectCardModel[], timetable: QuestTimetable, days = 14, now: Date = new Date()): TomorrowAlertDay[] {
  const out: TomorrowAlertDay[] = [];
  if (!tomorrowPlanMode()) return out;
  for (let d = 0; d < days; d++) {
    const ymd = localYmd(new Date(now.getFullYear(), now.getMonth(), now.getDate() + d));
    const quests = !cards.length ? [] : d === 0 && now.getHours() >= 5 ? getDailyQuests(uid, cards, timetable, ymd, now)?.quests || [] : predictEveningQuests(uid, cards, timetable, ymd);
    out.push({
      ymd,
      time: holidayOn(ymd) ? DEFAULT_ALERT_TIME : tomorrowAlertTime(timetable.classSlots, ymd),
      pour: holidayEvening(ymd) ? 'soir' : targetClassDay(ymd) === 0 && weekdayOf(ymd) !== 6 ? 'lundi' : 'demain',
      items: quests.slice(0, 6).map((q) => ({
        key: q.subjectKey,
        matiere: q.title,
        n: q.target,
        ...(q.reason === 'devoir' && q.homework ? { devoir: q.homework.kind } : {}),
      })),
    });
  }
  return out;
}

/** Données du calcul « Pour demain » pour la soirée `ymd`. */
function tomorrowInput(
  uid: string,
  cards: SubjectCardModel[],
  timetable: QuestTimetable,
  ymd: string,
  classDays: Record<string, number[]>,
  homework: NonNullable<QuestInput['homework']>,
  now: string,
): TomorrowInput {
  return {
    today: ymd,
    cards,
    classDays,
    holiday: Boolean(holidayEvening(ymd)),
    heavy: !holidayOn(ymd) && isHeavyDay(classLoad(timetable.classSlots, ymd), timetable.rhythm?.heavyDays, ymd),
    weights: weightsOf(cards, timetable.grade),
    homework,
    minutes14: getMinutesBySubject(uid, 14, now),
    needs: readNeeds(uid, cards, timetable.grade, now),
    seed: uid,
  };
}

/**
 * Quête « Pour demain » du jour : calculée une fois, puis gardée. Recalculée si la classe, les matières,
 * l'emploi du temps, la charge de la journée ou les devoirs changent ; une matière déjà commencée garde
 * sa taille (la barre ne recule pas).
 */
function getTomorrowQuests(
  uid: string,
  cards: SubjectCardModel[],
  timetable: QuestTimetable,
  today: string,
  classDays: Record<string, number[]>,
  homework: NonNullable<QuestInput['homework']>,
  night: boolean,
): QuestDay | null {
  const input = tomorrowInput(uid, cards, timetable, today, classDays, homework, today);
  const context = `${questContext(cards, classDays, timetable.grade)}|${input.heavy ? 'lourd' : 'leger'}${input.holiday ? '-vacances' : ''}|${homework.map((h) => `${h.id}@${h.date}`).join(',')}${night ? '|nuit' : ''}`;
  const saved = readJson<QuestDay>(DAY_KEY(uid));
  const savedToday = saved && saved.ymd === today && Array.isArray(saved.quests) && saved.quests.length ? saved : null;
  if (savedToday && (savedToday.context === context || !cards.length)) return savedToday;
  if (!cards.length) return null;
  const day: QuestDay = { ...buildTomorrowPlan(input), context };
  if (savedToday) {
    day.quests = day.quests.map((q) => {
      const old = savedToday.quests.find((o) => o.subjectKey === q.subjectKey);
      return old && questLessons(uid, q.subjectKey, today) > 0 ? { ...q, target: old.target } : q;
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
      const plan = buildRevisionPlan(uid, card, h, today);
      return [{ id: h.id, subjectKey: h.subjectKey, kind: h.kind, date: h.date, readiness: plan.readiness, pending: plan.today.length + plan.laterCount }];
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
  // Devoir noté tard : le programme est raccourci de nouveau
  return changed ? { ...day, quests, light: [] } : day;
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
