/**
 * Règle quotidienne de l'indice de surcharge (accueil anti-burnout, spécification du fondateur 2026-12-12).
 * - Une séance = un soir de semaine (lundi → vendredi) du rythme validé.
 * - Séance faite = bougie du jour allumée (au moins une mini-leçon validée).
 * - Chaque séance ratée ajoute +4 % à l'indice, au plus +20 % ; on regarde les 7 derniers jours,
 *   donc une séance ratée cesse de compter au bout d'une semaine.
 * - « Rééquilibrer sans stress » : le rattrapage est réparti sur 3 ou 4 soirs (25 min par séance ratée,
 *   25 min de plus au maximum par soir) et chaque séance ratée ainsi rééquilibrée ne compte plus que +1 %.
 * Calcul 100 % local et déterministe.
 */
import type { BurnoutPlan } from '../../types';
import { localYmd } from '../curriculum/reviewMemory';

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
  plan: Pick<BurnoutPlan, 'score' | 'end' | 'validatedAt'>,
  litDays: Set<string>,
  rebalance: RebalanceState | null,
  today: string,
  nowMinutes: number,
): DailyStatus {
  const missed = sessionDays(plan, today, nowMinutes).filter((d) => !litDays.has(d));
  const done = new Set(rebalance?.days || []);
  const rebalanced = missed.filter((d) => done.has(d));
  const pending = missed.filter((d) => !done.has(d));
  const penalty = Math.min(PENALTY_CAP, pending.length * MISS_PENALTY + rebalanced.length * REBALANCED_PENALTY);
  return {
    base: plan.score,
    score: Math.min(98, plan.score + penalty),
    penalty,
    missed,
    pending,
    rebalanced,
    catchUp: (rebalance?.plan || []).filter((c) => c.ymd >= today && c.minutes > 0),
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
