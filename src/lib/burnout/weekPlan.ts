/**
 * Accueil anti-burnout, étape 5 : aperçu de la semaine de révision à partir du rythme négocié.
 * - Chaque soir de semaine, le créneau validé (raccourci les jours chargés si l'élève l'a accepté).
 * - Avec un emploi du temps : on révise la matière du PROCHAIN jour de cours (la plus importante d'abord).
 * - Sans emploi du temps : rotation pondérée par la série (C : maths / physique ; D : + SVT ; A : français / philo).
 * Les poids servent seulement à l'ordre et à la fréquence : ce ne sont pas les coefficients officiels.
 */
import type { BurnoutPlan, ClassSlot, Subject } from '../../types';
import { formatHours } from './burnoutScore';
import type { NegotiatedRhythm } from './negotiation';

export function toBurnoutPlan(r: NegotiatedRhythm, now: Date = new Date()): BurnoutPlan {
  return {
    initialScore: r.initialScore,
    score: r.score,
    start: r.start,
    end: r.end,
    pauseStyle: r.pauseStyle,
    breakMinutes: r.breakMinutes,
    heavyDayCap: r.heavyDayCap,
    heavyDays: r.heavyDays,
    lightDays: r.lightDays,
    sleepTarget: r.sleepTarget,
    wake: r.wake,
    bedtime: r.bedtime,
    validatedAt: now.toISOString(),
    follow: r.follow,
  };
}

export type SubjectFamily = 'maths' | 'pc' | 'svt' | 'francais' | 'philo' | 'hg' | 'langue' | 'eps' | 'autre';

export function subjectFamily(name: string): SubjectFamily {
  const n = name.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  if (/\beps\b|sport|education physique/.test(n)) return 'eps';
  if (/math/.test(n)) return 'maths';
  if (/phys|chimie|\bpc\b|\bspc?\b/.test(n)) return 'pc';
  if (/\bsvt\b|biolog|sciences de la vie|geolog/.test(n)) return 'svt';
  if (/philo/.test(n)) return 'philo';
  if (/fran|\bfr\b|litter/.test(n)) return 'francais';
  if (/hist|geo|\bhg\b|edhc|civi/.test(n)) return 'hg';
  if (/angl|espagn|allem|arabe|langue|\blv\d?\b/.test(n)) return 'langue';
  return 'autre';
}

type Serie = 'C' | 'D' | 'A1' | 'A2' | 'A' | 'autre';
function serieOf(grade: string): Serie {
  const g = grade.toLowerCase();
  if (/^(seconde|premiere|terminale)_c$/.test(g)) return 'C';
  if (/^(premiere|terminale)_d$/.test(g)) return 'D';
  if (/_a1$/.test(g)) return 'A1';
  if (/_a2$/.test(g)) return 'A2';
  if (/^seconde_a$/.test(g)) return 'A';
  return 'autre';
}

const WEIGHTS: Record<Serie, Record<SubjectFamily, number>> = {
  C: { maths: 5, pc: 5, svt: 2, francais: 3, philo: 2, hg: 2, langue: 2, autre: 1, eps: 0 },
  D: { maths: 4, pc: 4, svt: 4, francais: 3, philo: 2, hg: 2, langue: 2, autre: 1, eps: 0 },
  A1: { maths: 3, pc: 1, svt: 2, francais: 5, philo: 4, hg: 3, langue: 3, autre: 1, eps: 0 },
  A2: { maths: 2, pc: 1, svt: 2, francais: 5, philo: 4, hg: 3, langue: 3, autre: 1, eps: 0 },
  A: { maths: 2, pc: 1, svt: 2, francais: 5, philo: 4, hg: 3, langue: 3, autre: 1, eps: 0 },
  autre: { maths: 3, pc: 3, svt: 3, francais: 3, philo: 3, hg: 3, langue: 2, autre: 3, eps: 0 },
};

/** Priorité de révision d'une matière dans la série de l'élève (0 = jamais au programme du soir, ex. EPS). */
export function subjectWeight(name: string, grade: string): number {
  return WEIGHTS[serieOf(grade)][subjectFamily(name)];
}

export function blocksLabel(minutes: number, pauseStyle: BurnoutPlan['pauseStyle']): string {
  if (pauseStyle === 'pomodoro_25_5') {
    const n = Math.max(1, Math.floor((minutes + 5) / 30));
    return minutes < 25 ? `${minutes} min` : `${n} × 25 min`;
  }
  if (pauseStyle === 'blocks_50_10') {
    if (minutes < 50) return `${minutes} min`;
    return `${Math.max(1, Math.floor((minutes + 10) / 60))} × 50 min`;
  }
  return pauseStyle === 'marathon' ? `${formatHours(minutes / 60)} d’affilée` : `${formatHours(minutes / 60)}, pauses libres`;
}

/** Durée moyenne d'une mini-leçon (même valeur que studyOrganizer.MINUTES_PER_LESSON). */
export const SESSION_MINUTES_PER_LESSON = 7.5;

/** Découpe un soir en blocs de travail et pauses (25/5, 50/10…) ; jamais de pause en fin de soirée. */
export function sessionSegments(minutes: number, style: BurnoutPlan['pauseStyle']): { work: boolean; min: number }[] {
  const [work, rest] = style === 'blocks_50_10' ? [50, 10] : style === 'pomodoro_25_5' ? [25, 5] : style === 'when_tired' ? [45, 10] : [minutes, 0];
  const out: { work: boolean; min: number }[] = [];
  let left = Math.max(0, Math.round(minutes));
  while (left > 0 && out.length < 24) {
    const w = Math.min(work, left);
    out.push({ work: true, min: w });
    left -= w;
    if (left > rest && rest > 0) { out.push({ work: false, min: rest }); left -= rest; } else if (left <= rest) break;
  }
  return out;
}

export interface EveningSession {
  /** 0 = lundi … 4 = vendredi */
  day: number;
  start: number;
  end: number;
  minutes: number;
  /** Minutes de travail (sans les pauses) */
  workMinutes: number;
  capped: boolean;
  blocks: string;
}

/** Le créneau du soir `day` (lundi → vendredi) avec le rythme validé ; null le week-end. */
export function eveningSession(plan: Pick<BurnoutPlan, 'start' | 'end' | 'pauseStyle' | 'heavyDayCap' | 'heavyDays'>, day: number): EveningSession | null {
  if (day < 0 || day > 4) return null;
  const full = Math.max(0, plan.end - plan.start);
  const capped = plan.heavyDayCap !== null && plan.heavyDays.includes(day) && plan.heavyDayCap * 60 < full;
  const minutes = capped ? Math.round(plan.heavyDayCap! * 60) : full;
  const workMinutes = sessionSegments(minutes, plan.pauseStyle).filter((s) => s.work).reduce((a, s) => a + s.min, 0);
  return { day, start: plan.start, end: plan.start + minutes, minutes, workMinutes, capped, blocks: blocksLabel(minutes, plan.pauseStyle) };
}

/** Mini-leçons qui tiennent dans le temps de travail (rattrapage compris) ; `pace` : minutes par mini-leçon de cet élève. */
export function lessonsCapacity(workMinutes: number, pace: number = SESSION_MINUTES_PER_LESSON): number {
  return Math.floor(Math.max(0, workMinutes) / pace);
}

export interface PreviewSubject { id: string; name: string; color?: string }

export interface PreviewDay {
  day: number;
  start: number;
  end: number;
  minutes: number;
  blocks: string;
  /** Jour chargé avec révision raccourcie */
  capped: boolean;
  subjects: PreviewSubject[];
  /** « tomorrow » : matières du prochain jour de cours ; « priority » : rotation selon la série */
  reason: 'tomorrow' | 'priority';
  /** Jour du cours préparé (raison « tomorrow ») */
  forDay?: number;
}

/**
 * Semaine type, du lundi au vendredi.
 * `plan` : le rythme négocié ; `subjects` / `slots` : matières (et cours s'il y a un emploi du temps) ; `grade` : classe.
 */
export function previewWeek(
  plan: Pick<BurnoutPlan, 'start' | 'end' | 'pauseStyle' | 'heavyDayCap' | 'heavyDays'>,
  subjects: Subject[],
  slots: ClassSlot[],
  grade: string,
): PreviewDay[] {
  const weighted = subjects
    .map((s) => ({ s, w: subjectWeight(s.name, grade) }))
    .filter((x) => x.w > 0);
  const weightOf = new Map(weighted.map((x) => [x.s.id, x.w]));
  const byDay = new Map<number, string[]>();
  for (const slot of slots) {
    if (!weightOf.has(slot.subjectId)) continue;
    const list = byDay.get(slot.dayOfWeek) || [];
    if (!list.includes(slot.subjectId)) list.push(slot.subjectId);
    byDay.set(slot.dayOfWeek, list);
  }

  // Rotation pondérée (crédits) pour les soirs sans « matière du lendemain »
  const credits = new Map(weighted.map((x) => [x.s.id, 0]));
  const total = weighted.reduce((a, x) => a + x.w, 0);
  const pickPriority = (count: number, exclude: string[]): string[] => {
    const chosen: string[] = [];
    for (let i = 0; i < count && chosen.length + exclude.length < weighted.length; i++) {
      for (const x of weighted) credits.set(x.s.id, (credits.get(x.s.id) || 0) + x.w);
      const best = weighted
        .filter((x) => !chosen.includes(x.s.id) && !exclude.includes(x.s.id))
        .sort((a, b) => (credits.get(b.s.id)! - credits.get(a.s.id)!) || b.w - a.w)[0];
      if (!best) break;
      credits.set(best.s.id, credits.get(best.s.id)! - total);
      chosen.push(best.s.id);
    }
    return chosen;
  };

  const out: PreviewDay[] = [];
  for (let day = 0; day < 5; day++) {
    const { minutes, capped } = eveningSession(plan, day)!;
    const count = minutes >= 90 ? 2 : 1;

    let ids: string[] = [];
    let reason: PreviewDay['reason'] = 'priority';
    let forDay: number | undefined;
    for (let k = 1; k <= 7 && slots.length; k++) {
      const next = byDay.get((day + k) % 7);
      if (next?.length) {
        ids = [...next].sort((a, b) => weightOf.get(b)! - weightOf.get(a)!).slice(0, count);
        reason = 'tomorrow';
        forDay = (day + k) % 7;
        break;
      }
    }
    if (!ids.length) ids = pickPriority(count, []);

    out.push({
      day,
      start: plan.start,
      end: plan.start + minutes,
      minutes,
      blocks: blocksLabel(minutes, plan.pauseStyle),
      capped,
      subjects: ids.map((id) => {
        const s = weighted.find((x) => x.s.id === id)!.s;
        return { id, name: s.name, color: s.color };
      }),
      reason,
      forDay,
    });
  }
  return out;
}
