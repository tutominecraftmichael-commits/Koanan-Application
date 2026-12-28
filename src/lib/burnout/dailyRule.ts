/**
 * Règle quotidienne de l'indice de surcharge (accueil anti-burnout, spécification du fondateur 2026-12-12).
 * - Une séance = un soir de semaine (lundi → vendredi) du rythme validé.
 * - Séance faite = bougie du jour allumée (au moins une mini-leçon validée).
 * - Chaque séance ratée ajoute +4 % à l'indice, au plus +20 % ; on regarde les 7 derniers jours,
 *   donc une séance ratée cesse de compter au bout d'une semaine.
 * - « Rééquilibrer sans stress » : le rattrapage est réparti sur 3 ou 4 soirs (25 min par séance ratée,
 *   25 min de plus au maximum par soir) et chaque séance ratée ainsi rééquilibrée ne compte plus que +1 %.
 *
 * Rythme validé depuis le 2026-12-28 (plan.follow) : suivi honnête, sans punition.
 * - L'indice part de l'indice du verdict et descend vers l'indice visé avec les soirs vraiment tenus :
 *   4 soirs tenus sur les 5 derniers soirs d'école = indice visé.
 * - Une séance ratée n'ajoute plus rien ; le rattrapage en douceur reste proposé.
 * - Semaine tenue : on propose 30 min plus tôt, ou de rester comme ça.
 * Calcul 100 % local et déterministe.
 */
import type { BurnoutPlan } from '../../types';
import { localYmd } from '../curriculum/reviewMemory';
import { clampScore, latePoints, sleepPoints } from './burnoutScore';

export const MISS_PENALTY = 4;
export const REBALANCED_PENALTY = 1;
export const PENALTY_CAP = 20;
export const WINDOW_DAYS = 7;
const CATCH_UP_PER_MISS = 25;
const CATCH_UP_DAY_MAX = 25;
/** Délai après la fin du créneau avant de compter la séance du jour comme ratée */
const GRACE_MINUTES = 60;

export interface CatchUpDay { ymd: string; minutes: number }

/** Séances rééquilibrées (jours) et rattrapage prévu (soirs à venir). */
export interface RebalanceState { days: string[]; plan: CatchUpDay[] }

export function parseYmd(ymd: string): Date {
  const [y, m, d] = ymd.split('-').map(Number);
  return new Date(y, m - 1, d);
}
export function addDaysYmd(ymd: string, n: number): string {
  const d = parseYmd(ymd);
  return localYmd(new Date(d.getFullYear(), d.getMonth(), d.getDate() + n));
}
/** 0 = lundi … 6 = dimanche */
export function weekdayOfYmd(ymd: string): number {
  return (parseYmd(ymd).getDay() + 6) % 7;
}
const isSchoolEvening = (ymd: string) => weekdayOfYmd(ymd) < 5;

/** Soirs de séance des 7 derniers jours, après le jour de validation du rythme. Aujourd'hui seulement une fois le créneau passé. */
export function sessionDays(plan: Pick<BurnoutPlan, 'end' | 'validatedAt'>, today: string, nowMinutes: number): string[] {
  const validated = localYmd(new Date(plan.validatedAt));
  const out: string[] = [];
  for (let i = WINDOW_DAYS - 1; i >= 0; i--) {
    const ymd = addDaysYmd(today, -i);
    if (ymd <= validated || !isSchoolEvening(ymd)) continue;
    if (i === 0 && !(plan.end + GRACE_MINUTES <= 1440 && nowMinutes >= plan.end + GRACE_MINUTES)) continue;
    out.push(ymd);
  }
  return out;
}

/** Séance faite : bougie allumée ce jour-là, ou juste après minuit quand le créneau passe minuit. */
export function sessionDone(plan: Pick<BurnoutPlan, 'end'>, litDays: Set<string>, ymd: string): boolean {
  return litDays.has(ymd) || (plan.end > 1440 && litDays.has(addDaysYmd(ymd, 1)));
}

export interface DailyStatus {
  /** Indice validé à l'accueil */
  base: number;
  /** Indice du jour (base + hausse, au plus 98) */
  score: number;
  penalty: number;
  missed: string[];
  /** Séances ratées pas encore rééquilibrées (le bouton s'affiche s'il y en a) */
  pending: string[];
  rebalanced: string[];
  /** Rattrapage des soirs à venir (aujourd'hui compris) */
  catchUp: CatchUpDay[];
}

export function dailyStatus(
  plan: Pick<BurnoutPlan, 'score' | 'end' | 'validatedAt'> & Partial<Pick<BurnoutPlan, 'initialScore' | 'follow'>>,
  litDays: Set<string>,
  rebalance: RebalanceState | null,
  today: string,
  nowMinutes: number,
  isHoliday: (ymd: string) => boolean = () => false,
): DailyStatus {
  const missed = sessionDays(plan, today, nowMinutes)
    .filter((d) => !sessionDone(plan, litDays, d) && !(plan.follow && isHoliday(d)));
  const done = new Set(rebalance?.days || []);
  const rebalanced = missed.filter((d) => done.has(d));
  const pending = missed.filter((d) => !done.has(d));
  const penalty = plan.follow ? 0 : Math.min(PENALTY_CAP, pending.length * MISS_PENALTY + rebalanced.length * REBALANCED_PENALTY);
  const base = plan.follow ? followStatus(plan as FollowedPlan, today, nowMinutes, isHoliday).score : plan.score;
  return {
    base,
    score: Math.min(98, base + penalty),
    penalty,
    missed,
    pending,
    rebalanced,
    catchUp: (rebalance?.plan || []).filter((c) => c.ymd >= today && c.minutes > 0),
  };
}

// ---------------------------------------------------------------------------------------------
// Suivi honnête : les soirs vraiment tenus (rythmes validés depuis le 2026-12-28)
// ---------------------------------------------------------------------------------------------

/** Soirs tenus (sur les 5 derniers soirs d'école) pour atteindre l'indice visé */
export const HELD_GOAL = 4;
const HELD_WINDOW = 5;
/** Pas de question avant cette heure : la nuit n'est pas finie */
const ASK_FROM = 5 * 60;
/** Pas de la semaine suivante (minutes) */
const NEXT_STEP = 30;

export type FollowedPlan = Pick<BurnoutPlan, 'initialScore' | 'score' | 'start' | 'end' | 'bedtime' | 'validatedAt'> & { follow: NonNullable<BurnoutPlan['follow']> };

export interface FollowStatus {
  /** Indice du jour, selon les soirs tenus */
  score: number;
  held: number;
  /** Soir à demander (« Hier soir, tu as fini à… »), null : rien à demander */
  ask: string | null;
  /** 4 soirs tenus : le rythme de la semaine est acquis */
  reached: boolean;
}

/** Les 5 derniers soirs d'école déjà passés (sans week-end ni vacances : le suivi attend la rentrée). */
export function lastSchoolEvenings(today: string, isHoliday: (ymd: string) => boolean = () => false): string[] {
  const out: string[] = [];
  for (let i = 1; i <= 120 && out.length < HELD_WINDOW; i++) {
    const ymd = addDaysYmd(today, -i);
    if (isSchoolEvening(ymd) && !isHoliday(ymd)) out.push(ymd);
  }
  return out;
}

export function followStatus(plan: FollowedPlan, today: string, nowMinutes: number, isHoliday: (ymd: string) => boolean = () => false): FollowStatus {
  const validated = localYmd(new Date(plan.validatedAt));
  const evenings = lastSchoolEvenings(today, isHoliday).filter((d) => d >= validated);
  const heldDays = new Set(plan.follow.held);
  const held = Math.min(HELD_GOAL, evenings.filter((d) => heldDays.has(d)).length);
  const drop = Math.max(0, plan.initialScore - plan.score);
  const yesterday = addDaysYmd(today, -1);
  const answered = heldDays.has(yesterday) || plan.follow.missed.includes(yesterday);
  const ask = plan.follow.kind !== 'none' && nowMinutes >= ASK_FROM && evenings.includes(yesterday) && !answered ? yesterday : null;
  return { score: plan.initialScore - Math.round((drop * held) / HELD_GOAL), held, ask, reached: plan.follow.kind !== 'none' && held >= HELD_GOAL };
}

/** Réponse à la question du matin (corrigeable : le dernier choix compte). Garde les 10 derniers soirs. */
export function answerEvening<P extends FollowedPlan>(plan: P, ymd: string, held: boolean): P {
  const put = (list: string[], on: boolean) => [...list.filter((d) => d !== ymd), ...(on ? [ymd] : [])].sort().slice(-10);
  return { ...plan, follow: { ...plan.follow, held: put(plan.follow.held, held), missed: put(plan.follow.missed, !held) } };
}

/** 30 min plus tôt la semaine suivante, à partir de ce que l'élève tient déjà ; null : plus rien à avancer. */
export function nextStep<P extends FollowedPlan>(plan: P, now: Date = new Date()): P | null {
  const f = plan.follow;
  const late = plan.end > 21 * 60 + 30;
  if (!late && (f.sleepHours >= 8 || plan.bedtime - NEXT_STEP < plan.end)) return null;
  const end = late ? plan.end - NEXT_STEP : plan.end;
  const start = late ? Math.min(end - 30, Math.max(Math.min(plan.start, f.earliestStart), plan.start - NEXT_STEP)) : plan.start;
  const sleepHours = Math.min(9, f.sleepHours + NEXT_STEP / 60);
  return {
    ...plan,
    start,
    end,
    bedtime: Math.max(end, plan.bedtime - NEXT_STEP),
    sleepTarget: sleepHours,
    initialScore: plan.score,
    score: Math.min(plan.score, clampScore(f.otherPoints + sleepPoints(sleepHours) + latePoints(end))),
    validatedAt: now.toISOString(),
    follow: { ...f, kind: late ? 'end' : 'bed', sleepHours, held: [], missed: [], stay: false },
  };
}

/** Rattrapage réparti : 3 soirs (4 si plus de 2 séances ratées), en commençant ce soir si le créneau n'est pas commencé. */
export function rebalancePlan(missedCount: number, plan: Pick<BurnoutPlan, 'start'>, today: string, nowMinutes: number): CatchUpDay[] {
  if (missedCount <= 0) return [];
  const count = missedCount > 2 ? 4 : 3;
  const days: string[] = [];
  let cursor = nowMinutes < plan.start ? today : addDaysYmd(today, 1);
  while (days.length < count) {
    if (isSchoolEvening(cursor)) days.push(cursor);
    cursor = addDaysYmd(cursor, 1);
  }
  const total = missedCount * CATCH_UP_PER_MISS;
  const unit = Math.floor(total / count / 5) * 5;
  let rest = total - unit * count;
  return days.map((ymd) => {
    let minutes = unit;
    if (rest > 0) { minutes += 5; rest -= 5; }
    return { ymd, minutes: Math.min(CATCH_UP_DAY_MAX, minutes) };
  });
}

/** Ajoute un rééquilibrage à l'état existant (les rattrapages d'un même soir s'additionnent, 30 min au plus). */
export function applyRebalance(state: RebalanceState | null, pending: string[], plan: Pick<BurnoutPlan, 'start'>, today: string, nowMinutes: number): RebalanceState {
  const days = Array.from(new Set([...(state?.days || []), ...pending])).filter((d) => d >= addDaysYmd(today, -WINDOW_DAYS)).sort();
  const byDay = new Map<string, number>();
  for (const c of state?.plan || []) if (c.ymd >= today) byDay.set(c.ymd, c.minutes);
  for (const c of rebalancePlan(pending.length, plan, today, nowMinutes)) byDay.set(c.ymd, Math.min(30, (byDay.get(c.ymd) || 0) + c.minutes));
  return { days, plan: Array.from(byDay, ([ymd, minutes]) => ({ ymd, minutes })).sort((a, b) => a.ymd.localeCompare(b.ymd)) };
}

// ---------------------------------------------------------------------------------------------
// Stockage (ce téléphone)
// ---------------------------------------------------------------------------------------------
const KEY = (uid: string) => `konan_v2_rebalance_${uid}`;

export function readRebalance(uid: string): RebalanceState | null {
  try {
    const p = JSON.parse(localStorage.getItem(KEY(uid)) || 'null');
    if (p && Array.isArray(p.days) && Array.isArray(p.plan)) return { days: p.days.filter((d: unknown) => typeof d === 'string'), plan: p.plan.filter((c: CatchUpDay) => c && typeof c.ymd === 'string' && typeof c.minutes === 'number') };
  } catch { /* illisible */ }
  return null;
}
/** Rattrapage enregistré : le programme du soir (quêtes, tableau de l'EDT) se recalcule. */
export const RHYTHM_EVENT = 'konan-rhythm-change';

export function saveRebalance(uid: string, state: RebalanceState): void {
  try { localStorage.setItem(KEY(uid), JSON.stringify(state)); } catch { /* stockage plein */ }
  if (typeof window !== 'undefined') window.dispatchEvent(new Event(RHYTHM_EVENT));
}
