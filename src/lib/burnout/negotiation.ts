/**
 * NÉGOCIATION DU RYTHME (accueil anti-burnout, étape 4). Calcul 100 % local et déterministe.
 *
 * Chaque levier agit sur UN facteur de la formule (lib/burnout/burnoutScore) :
 *   - fin de la révision du soir      → travail tardif
 *   - durée de la révision            → charge cognitive (cours des jours chargés + révision)
 *   - jours chargés allégés           → révision plafonnée ces jours-là (charge cognitive)
 *   - méthode (25/5, 50/10)           → structure et pauses
 *   - pause après les cours           → décompression
 *   - sommeil visé                    → dette de sommeil ; finir plus tard qu'avant retire autant de sommeil
 * Sommeil (fondateur, 2026-12-28) : on part de l'heure où l'élève se couche VRAIMENT et on avance par petits pas
 * (15 min, 30 min ou 1 h cette semaine), jamais d'un coup à 22 h. Accepter une carte ne fait pas baisser l'indice :
 * il baisse avec les soirs vraiment tenus (lib/burnout/dailyRule).
 * Le rythme de départ redonne exactement le score du verdict.
 * KONAN n'impose rien : il propose des cartes (gain exact), l'élève accepte, refuse ou modifie.
 */
import {
  computeBurnout, formatClock, formatHours, START_DELAY_MINUTES, END_TIME_MINUTES,
  type BurnoutBreakdown, type BurnoutInputs, type EndTimeChoice, type PauseStyle, type SchoolDayLoad, type StartDelayChoice,
} from './burnoutScore';
import type { BurnoutFollow } from '../../types';

export interface NegotiationContext {
  /** Heures de cours moyennes des jours chargés */
  schoolHours: number;
  /** Jours de cours (0 = lundi), pour nommer les jours chargés et les jours plus légers */
  loads: SchoolDayLoad[];
  /** Vrai sans emploi du temps (horaires moyens) : tous les jours se valent */
  manualWeek: boolean;
  /** Heure habituelle de fin des cours (minutes) si connue */
  schoolEnd: number | null;
  /** Heure habituelle du premier cours (minutes) si connue */
  firstClass: number | null;
  /** Réponses du questionnaire */
  declaredSleep: number;
  declaredEnd: number;
}

export interface Rhythm {
  /** Début et fin de la révision du soir (minutes ; après minuit = 1440 + x) */
  start: number;
  end: number;
  pauseStyle: PauseStyle;
  /** Pause entre la fin des cours et la révision (minutes) */
  breakMinutes: number;
  /** Révision plafonnée les jours chargés (heures), null = pas d'allègement */
  heavyDayCap: number | null;
  /** Sommeil visé (heures) */
  sleepTarget: number;
}

export interface BaseAnswers {
  startDelay: StartDelayChoice;
  revisionHours: number;
  endTime: EndTimeChoice;
  pauseStyle: PauseStyle;
  sleepHours: number;
}

export function baseRhythm(a: BaseAnswers): Rhythm {
  const end = END_TIME_MINUTES[a.endTime];
  return {
    start: end - Math.round(a.revisionHours * 60),
    end,
    pauseStyle: a.pauseStyle,
    breakMinutes: START_DELAY_MINUTES[a.startDelay],
    heavyDayCap: null,
    sleepTarget: a.sleepHours,
  };
}

export const revisionHoursOf = (r: Rhythm) => Math.max(0, r.end - r.start) / 60;

/** Sommeil estimé : le sommeil visé, moins le temps perdu si la révision finit plus tard qu'avant. */
export function effectiveSleep(r: Rhythm, ctx: NegotiationContext): number {
  const fromDeclared = r.sleepTarget - Math.max(0, r.end - ctx.declaredEnd) / 60;
  // Sommeil relevé : il faut aussi pouvoir se coucher. Finir 30 min plus tôt = au plus 30 min de sommeil en
  // plus, sauf s'il y a déjà la place entre la fin des révisions (+ 30 min) et le réveil.
  if (r.sleepTarget > ctx.declaredSleep) {
    const room = (wakeMinutes(ctx) + 1440 - (r.end + 30)) / 60;
    const reachable = ctx.declaredSleep + Math.max(0, ctx.declaredEnd - r.end) / 60;
    return Math.max(0, Math.min(fromDeclared, Math.max(ctx.declaredSleep, room, reachable)));
  }
  return Math.max(0, fromDeclared);
}

export function inputsFor(r: Rhythm, ctx: NegotiationContext): BurnoutInputs {
  const rev = revisionHoursOf(r);
  return {
    sleepHours: effectiveSleep(r, ctx),
    endMinutes: r.end,
    revisionHours: r.heavyDayCap !== null ? Math.min(rev, r.heavyDayCap) : rev,
    schoolHours: ctx.schoolHours,
    pauseStyle: r.pauseStyle,
    decompressionMinutes: r.breakMinutes,
  };
}

export function scoreOf(r: Rhythm, ctx: NegotiationContext): BurnoutBreakdown {
  return computeBurnout(inputsFor(r, ctx));
}

/** Réveil estimé : 1 h avant le premier cours (6 h sans emploi du temps). */
export function wakeMinutes(ctx: NegotiationContext): number {
  return ctx.firstClass !== null ? Math.max(4 * 60 + 30, ctx.firstClass - 60) : 6 * 60;
}

/** Heure du coucher pour dormir `hours` heures (sur l'échelle du soir : 22 h = 1320, 0 h 30 = 1470). */
export function bedtimeFor(hours: number, ctx: NegotiationContext): number {
  return wakeMinutes(ctx) + 1440 - Math.round(hours * 60);
}

/** Pas proposés pour finir ou se coucher plus tôt cette semaine (minutes) */
export const EARLIER_STEPS = [15, 30, 60];
const stepOf = (choice: string | undefined) => (EARLIER_STEPS.includes(Number(choice)) ? Number(choice) : 30);

// ---------------------------------------------------------------------------------------------
// Cartes de proposition
// ---------------------------------------------------------------------------------------------

export type CardId = 'evening' | 'method' | 'heavy' | 'break' | 'sleep';

export interface CardOption {
  key: string;
  label: string;
}

export interface Proposal {
  id: CardId;
  title: string;
  /** Ce qui change, en une ligne (« 1 h – 3 h → 0 h 30 – 2 h 30 ») */
  detail: string;
  why: string;
  options: CardOption[];
  option: string;
  /** Points de risque gagnés si l'élève tient ce changement (0 = premier pas : la formule ne bouge pas encore) */
  gain: number;
  apply: (r: Rhythm) => Rhythm;
}

const DAY = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const DAY_PLURAL = ['lundis', 'mardis', 'mercredis', 'jeudis', 'vendredis', 'samedis', 'dimanches'];
const joinFr = (xs: string[]) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} et ${xs[xs.length - 1]}`);

export const windowLabel = (start: number, end: number) => `${formatClock(start)} – ${formatClock(end)}`;

/** Pas de révision avant cette heure : une pause après les cours (17 h 30 sans emploi du temps). */
export function earliestStart(r: Rhythm, ctx: NegotiationContext): number {
  return ctx.schoolEnd !== null ? ctx.schoolEnd + Math.max(30, r.breakMinutes) : 17 * 60 + 30;
}

/** Le même créneau, `step` minutes plus tôt (raccourci seulement s'il bute sur la fin des cours). */
export function earlierEvening(r: Rhythm, step: number, ctx: NegotiationContext): { start: number; end: number } {
  const end = r.end - step;
  const floor = Math.min(r.start, earliestStart(r, ctx));
  return { start: Math.min(end - 30, Math.max(floor, r.start - step)), end };
}

/** Jours chargés (2 plus longs) et jours plus légers (2 plus courts, ou samedi / dimanche sans cours). */
export function heavyAndLightDays(ctx: NegotiationContext): { heavy: number[]; light: number[] } {
  const sorted = [...ctx.loads].sort((a, b) => b.hours - a.hours);
  const heavy = sorted.slice(0, 2).map((d) => d.day).sort((a, b) => a - b);
  const withClasses = new Set(ctx.loads.map((d) => d.day));
  const free = [5, 6].filter((d) => !withClasses.has(d));
  const lightest = [...sorted].reverse().filter((d) => !heavy.includes(d.day)).map((d) => d.day);
  const light = [...free, ...lightest].slice(0, 2).sort((a, b) => a - b);
  return { heavy, light };
}

function gainOf(r: Rhythm, next: Rhythm, ctx: NegotiationContext): number {
  return scoreOf(r, ctx).score - scoreOf(next, ctx).score;
}

/**
 * Cartes utiles pour le rythme actuel : le sommeil d'abord (même quand un premier petit pas ne change pas
 * encore l'indice), puis celles qui font gagner des points, les plus rentables d'abord.
 * `choices` : option choisie par l'élève avec « Modifier », par carte.
 */
export function proposals(r: Rhythm, ctx: NegotiationContext, choices: Partial<Record<CardId, string>> = {}, skip: CardId[] = [], opts: { all?: boolean } = {}): Proposal[] {
  const all = Boolean(opts.all);
  const b = scoreOf(r, ctx);
  const out: Proposal[] = [];

  // 1. Finir un peu plus tôt cette semaine : le même travail, décalé, et autant de sommeil en plus
  if ((all || b.late > 0) && !skip.includes('evening')) {
    const step = stepOf(choices.evening);
    const w = earlierEvening(r, step, ctx);
    const apply = (x: Rhythm): Rhythm => {
      const target = Math.max(x.sleepTarget, Math.min(9, effectiveSleep(x, ctx) + step / 60));
      return { ...x, ...earlierEvening(x, step, ctx), sleepTarget: target };
    };
    const full = w.end - w.start >= r.end - r.start;
    out.push({
      id: 'evening',
      title: `Finir ${formatHours(step / 60)} plus tôt`,
      detail: `${windowLabel(r.start, r.end)} → ${windowLabel(w.start, w.end)}`,
      why: `${full ? 'Autant de travail' : 'Un peu moins de travail'}, ${formatHours(step / 60)} de sommeil en plus. Si tu tiens la semaine, on avancera encore un peu.`,
      options: EARLIER_STEPS.map((m) => ({ key: String(m), label: `${formatHours(m / 60)} plus tôt` })),
      option: String(step),
      gain: gainOf(r, apply(r), ctx),
      apply,
    });
  }

  // 2. Méthode structurée
  if ((all || b.pauses > 0) && !skip.includes('method')) {
    const opts: CardOption[] = [
      { key: 'pomodoro_25_5', label: 'Pomodoro 25/5' },
      { key: 'blocks_50_10', label: 'Blocs 50/10' },
    ];
    const chosen = (choices.method === 'blocks_50_10' ? 'blocks_50_10' : 'pomodoro_25_5') as PauseStyle;
    const apply = (x: Rhythm): Rhythm => ({ ...x, pauseStyle: chosen });
    out.push({
      id: 'method',
      title: 'Travailler par blocs avec pauses',
      detail: chosen === 'pomodoro_25_5' ? '25 min de travail, 5 min de pause' : '50 min de travail, 10 min de pause',
      why: 'Une pause avant la fatigue garde ton attention intacte jusqu’au bout de la séance.',
      options: opts,
      option: chosen,
      gain: gainOf(r, apply(r), ctx),
      apply,
    });
  }

  // 3. Alléger les jours chargés
  if ((all || b.load > 0) && !skip.includes('heavy')) {
    const { heavy, light } = heavyAndLightDays(ctx);
    const caps = ctx.manualWeek ? [1.5, 1] : [1, 0.5];
    const opts: CardOption[] = caps.map((c) => ({ key: String(c), label: `${formatHours(c)} max` }));
    const cap = caps.includes(Number(choices.heavy)) ? Number(choices.heavy) : caps[0];
    const apply = (x: Rhythm): Rhythm => ({ ...x, heavyDayCap: cap });
    const days = ctx.manualWeek ? 'En semaine' : `Les ${joinFr(heavy.map((d) => DAY_PLURAL[d]))}`;
    const to = ctx.manualWeek ? 'le samedi' : (light.length ? `le ${joinFr(light.map((d) => DAY[d]))}` : 'un jour plus léger');
    out.push({
      id: 'heavy',
      title: ctx.manualWeek ? 'Révision courte en semaine' : 'Alléger tes jours chargés',
      detail: `${days} : révision de ${formatHours(cap)} max, le gros travail passe ${to}`,
      why: 'Après une longue journée de cours, une révision courte rapporte plus qu’une longue soirée.',
      options: opts,
      option: String(cap),
      gain: gainOf(r, apply(r), ctx),
      apply,
    });
  }

  // 4. Vraie pause après les cours
  if ((all || b.decompression > 0) && !skip.includes('break')) {
    const opts: CardOption[] = [{ key: '45', label: '45 min' }, { key: '60', label: '1 h' }];
    const minutes = choices.break === '60' ? 60 : 45;
    const apply = (x: Rhythm): Rhythm => {
      const startMin = ctx.schoolEnd !== null ? ctx.schoolEnd + minutes : x.start;
      const shift = Math.max(0, startMin - x.start);
      return { ...x, breakMinutes: minutes, start: x.start + shift, end: x.end + shift };
    };
    out.push({
      id: 'break',
      title: 'Une vraie pause après les cours',
      detail: `${formatHours(minutes / 60)} pour manger, bouger, souffler avant de t’y remettre`,
      why: 'Sans coupure, la fatigue de la journée s’ajoute directement à tes révisions.',
      options: opts,
      option: String(minutes),
      gain: gainOf(r, apply(r), ctx),
      apply,
    });
  }

  // 5. Se coucher un peu plus tôt : seulement si la révision finit déjà tôt (sinon, la carte 1 s'en charge)
  if ((all || (b.late === 0 && b.sleep > 0 && r.sleepTarget <= ctx.declaredSleep)) && !skip.includes('sleep')) {
    const step = stepOf(choices.sleep);
    const now = effectiveSleep(r, ctx);
    const apply = (x: Rhythm): Rhythm => ({ ...x, sleepTarget: Math.max(x.sleepTarget, Math.min(9, effectiveSleep(x, ctx) + step / 60)) });
    const then = effectiveSleep(apply(r), ctx);
    if (all || then > now) {
      out.push({
        id: 'sleep',
        title: `Te coucher ${formatHours(step / 60)} plus tôt`,
        detail: `Au lit vers ${formatClock(bedtimeFor(then, ctx))} au lieu de ${formatClock(bedtimeFor(now, ctx))}, réveil à ${formatClock(wakeMinutes(ctx))}`,
        why: 'C’est la nuit que ta mémoire range ce que tu as appris : un peu plus de sommeil, un peu plus de souvenirs.',
        options: EARLIER_STEPS.map((m) => ({ key: String(m), label: `${formatHours(m / 60)} plus tôt` })),
        option: String(step),
        gain: gainOf(r, apply(r), ctx),
        apply,
      });
    }
  }

  if (all) return out;
  const first = (id: CardId) => (id === 'evening' || id === 'sleep' ? 1 : 0);
  return out.filter((p) => p.gain > 0 || first(p.id)).sort((a, b2) => first(b2.id) - first(a.id) || b2.gain - a.gain);
}

/** Applique une carte avec l'option choisie, même si elle ne rapporte plus rien (rejouer les choix de l'élève). */
export function applyCard(id: CardId, option: string, r: Rhythm, ctx: NegotiationContext): Rhythm {
  const card = proposals(r, ctx, { [id]: option }, [], { all: true }).find((c) => c.id === id);
  return card ? card.apply(r) : r;
}

// ---------------------------------------------------------------------------------------------
// Conséquence d'un changement qui fait remonter le risque
// ---------------------------------------------------------------------------------------------

export function consequenceOf(prev: Rhythm, next: Rhythm, ctx: NegotiationContext): string | null {
  const a = scoreOf(prev, ctx);
  const b = scoreOf(next, ctx);
  const delta = b.score - a.score;
  if (delta <= 0) return null;
  const firstClass = ctx.firstClass ?? 7 * 60;
  const reasons: Array<{ pts: number; text: string }> = [];
  if (b.sleep > a.sleep) {
    const left = Math.round(effectiveSleep(next, ctx) * 2) / 2;
    const before = ctx.firstClass !== null ? `avant ton cours de ${formatClock(firstClass)}` : 'avant tes cours';
    reasons.push({ pts: b.sleep - a.sleep, text: `plus que ${formatHours(left)} de sommeil ${before}` });
  }
  if (b.late > a.late) reasons.push({ pts: b.late - a.late, text: `tu finis à ${formatClock(next.end)}, ton cerveau est déjà fatigué` });
  if (b.load > a.load) reasons.push({ pts: b.load - a.load, text: `${formatHours(inputsFor(next, ctx).schoolHours + inputsFor(next, ctx).revisionHours)} de travail dans tes journées chargées` });
  if (b.pauses > a.pauses) reasons.push({ pts: b.pauses - a.pauses, text: 'sans pauses régulières, ton attention chute' });
  if (b.decompression > a.decompression) reasons.push({ pts: b.decompression - a.decompression, text: 'pas de vraie coupure après les cours' });
  reasons.sort((x, y) => y.pts - x.pts);
  return `+${delta} % : ${reasons[0]?.text || 'ton rythme se charge'}`;
}

/** Rythme validé, transmis à la suite du parcours (planning, méthode de l'appli). */
export interface NegotiatedRhythm extends Rhythm {
  initialScore: number;
  score: number;
  wake: number;
  bedtime: number;
  heavyDays: number[];
  lightDays: number[];
  /** Suivi des soirs tenus : l'indice part de initialScore et descend vers score avec les soirs tenus */
  follow: BurnoutFollow;
}

export function finalizeRhythm(r: Rhythm, ctx: NegotiationContext, initialScore: number): NegotiatedRhythm {
  const { heavy, light } = heavyAndLightDays(ctx);
  const b = scoreOf(r, ctx);
  const sleepHours = effectiveSleep(r, ctx);
  const kind: BurnoutFollow['kind'] = r.end < ctx.declaredEnd ? 'end' : sleepHours > ctx.declaredSleep ? 'bed' : b.score < initialScore ? 'rhythm' : 'none';
  return {
    ...r,
    initialScore,
    score: b.score,
    wake: wakeMinutes(ctx),
    // Jamais un coucher avant la fin de la révision (réponses approximatives)
    bedtime: Math.max(bedtimeFor(sleepHours, ctx), r.end),
    follow: { kind, sleepHours, otherPoints: b.load + b.pauses + b.decompression, earliestStart: earliestStart(r, ctx), held: [], missed: [] },
    heavyDays: r.heavyDayCap !== null ? heavy : [],
    lightDays: r.heavyDayCap !== null ? light : [],
  };
}
