/**
 * MOTEUR DU SCORE DE BURNOUT (accueil anti-burnout, spécification du fondateur 2026-12-12).
 * Calcul 100 % local et déterministe : chaque réglage recalcule le score instantanément (aucun appel réseau).
 *
 * Score sur 100, borné entre 8 % et 98 % :
 *   1. Dette de sommeil (max 30)      : >= 8 h : 0 · 7 h–7 h 59 : 8 · 6 h–6 h 59 : 18 · < 6 h : 30
 *   2. Travail tardif (max 20)        : fin <= 21 h 30 : 0 · <= 22 h 30 : 6 · <= 23 h 30 : 14 · > 23 h 30 : 20
 *   3. Charge cognitive (max 25)      : cours des jours chargés + révision : <= 8 h : 0 · <= 10 h : 8 · <= 11 h 30 : 16 · > 11 h 30 : 25
 *   4. Structure et pauses (max 15)   : 25/5 ou 50/10 : 0 · pauses irrégulières : 7 · sans pause : 15
 *   5. Décompression (max 10)         : pause >= 45 min : 0 · 30–44 min : 5 · < 30 min : 10
 *
 * « Jours chargés » = moyenne des 2 jours de cours les plus longs de l'emploi du temps.
 */
import type { ClassSlot } from '../../types';

export type StartDelayChoice = 'immediate' | 'real_break' | 'late_evening';
export type EndTimeChoice = 'before_2130' | '2130_2230' | '2230_2330' | 'midnight' | 'one' | 'two' | 'three';
export type PauseStyle = 'marathon' | 'when_tired' | 'pomodoro_25_5' | 'blocks_50_10';

export interface BurnoutInputs {
  /** Heures de sommeil par nuit en semaine (3 = « 3 h ou moins », 9 = « 9 h et plus ») */
  sleepHours: number;
  /** Heure de fin des révisions, en minutes depuis minuit (après minuit : 24 h + x, ex. 00 h 30 = 1470) */
  endMinutes: number;
  /** Heures de révision un soir de semaine normal (0,5 à 4) */
  revisionHours: number;
  /** Heures de cours moyennes des jours chargés */
  schoolHours: number;
  pauseStyle: PauseStyle;
  /** Minutes de pause entre la fin des cours et le début des révisions */
  decompressionMinutes: number;
}

export type BurnoutFactorId = 'sleep' | 'late' | 'load' | 'pauses' | 'decompression';

export interface BurnoutBreakdown {
  sleep: number;
  late: number;
  load: number;
  pauses: number;
  decompression: number;
  /** Somme brute (0 à 100) */
  raw: number;
  /** Score affiché, borné entre 8 et 98 */
  score: number;
}

export const FACTOR_MAX: Record<BurnoutFactorId, number> = { sleep: 30, late: 20, load: 25, pauses: 15, decompression: 10 };

export const SCORE_MIN = 8;
export const SCORE_MAX = 98;

/** Minutes représentatives de chaque réponse « Tu t'arrêtes vers quelle heure ? » */
export const END_TIME_MINUTES: Record<EndTimeChoice, number> = {
  before_2130: 21 * 60,
  '2130_2230': 22 * 60,
  '2230_2330': 23 * 60,
  midnight: 24 * 60,
  one: 25 * 60,
  two: 26 * 60,
  three: 27 * 60,
};

/** Minutes représentatives de chaque réponse « Tu commences combien de temps après les cours ? » */
export const START_DELAY_MINUTES: Record<StartDelayChoice, number> = {
  immediate: 15,
  real_break: 50,
  late_evening: 120,
};

export function sleepPoints(hours: number): number {
  if (hours >= 8) return 0;
  if (hours >= 7) return 8;
  if (hours >= 6) return 18;
  return 30;
}

export function latePoints(endMinutes: number): number {
  if (endMinutes <= 21 * 60 + 30) return 0;
  if (endMinutes <= 22 * 60 + 30) return 6;
  if (endMinutes <= 23 * 60 + 30) return 14;
  return 20;
}

export function loadPoints(totalHours: number): number {
  // Petite tolérance pour les arrondis de calcul d'heures (ex. 7,999999)
  const h = Math.round(totalHours * 1000) / 1000;
  if (h <= 8) return 0;
  if (h <= 10) return 8;
  if (h <= 11.5) return 16;
  return 25;
}

export function pausePoints(style: PauseStyle): number {
  if (style === 'pomodoro_25_5' || style === 'blocks_50_10') return 0;
  if (style === 'when_tired') return 7;
  return 15;
}

export function decompressionPoints(minutes: number): number {
  if (minutes >= 45) return 0;
  if (minutes >= 30) return 5;
  return 10;
}

export function clampScore(total: number): number {
  return Math.min(SCORE_MAX, Math.max(SCORE_MIN, Math.round(total)));
}

export function computeBurnout(inputs: BurnoutInputs): BurnoutBreakdown {
  const sleep = sleepPoints(inputs.sleepHours);
  const late = latePoints(inputs.endMinutes);
  const load = loadPoints(inputs.schoolHours + inputs.revisionHours);
  const pauses = pausePoints(inputs.pauseStyle);
  const decompression = decompressionPoints(inputs.decompressionMinutes);
  const raw = sleep + late + load + pauses + decompression;
  return { sleep, late, load, pauses, decompression, raw, score: clampScore(raw) };
}

export type BurnoutZone = 'healthy' | 'tension' | 'high';

/** Vert 8–35 (rythme sain), ambre 36–65 (zone de tension), rouge 66–98 (risque élevé de surcharge). */
export function zoneOf(score: number): BurnoutZone {
  if (score <= 35) return 'healthy';
  if (score <= 65) return 'tension';
  return 'high';
}

export const ZONE_STYLE: Record<BurnoutZone, { color: string; label: string }> = {
  healthy: { color: '#10B981', label: 'Rythme sain' },
  tension: { color: '#F59E0B', label: 'Zone de tension' },
  high: { color: '#EF4444', label: 'Risque élevé de surcharge' },
};

// ---------------------------------------------------------------------------------------------
// Emploi du temps → heures de cours des jours chargés
// ---------------------------------------------------------------------------------------------

function toMinutes(hhmm: string): number | null {
  const m = /^(\d{1,2})[:hH](\d{2})/.exec(String(hhmm || '').trim());
  if (!m) return null;
  const v = Number(m[1]) * 60 + Number(m[2]);
  return Number.isFinite(v) ? v : null;
}

export interface SchoolDayLoad {
  /** 0 = lundi … 6 = dimanche */
  day: number;
  hours: number;
  /** Fin du dernier cours (minutes depuis minuit) */
  endMinutes: number;
  /** Début du premier cours (minutes depuis minuit) */
  startMinutes: number;
}

/** Heures de cours par jour (créneaux qui se chevauchent comptés une seule fois). */
export function schoolDayLoads(slots: Pick<ClassSlot, 'dayOfWeek' | 'startTime' | 'endTime'>[]): SchoolDayLoad[] {
  const byDay = new Map<number, Array<[number, number]>>();
  for (const s of slots || []) {
    const a = toMinutes(s.startTime);
    const b = toMinutes(s.endTime);
    if (a === null || b === null || b <= a) continue;
    const list = byDay.get(s.dayOfWeek) || [];
    list.push([a, b]);
    byDay.set(s.dayOfWeek, list);
  }
  const out: SchoolDayLoad[] = [];
  for (const [day, list] of byDay) {
    list.sort((x, y) => x[0] - y[0]);
    let total = 0;
    let curA = list[0][0];
    let curB = list[0][1];
    for (let i = 1; i < list.length; i++) {
      const [a, b] = list[i];
      if (a <= curB) curB = Math.max(curB, b);
      else { total += curB - curA; curA = a; curB = b; }
    }
    total += curB - curA;
    out.push({ day, hours: total / 60, startMinutes: list[0][0], endMinutes: Math.max(...list.map((x) => x[1])) });
  }
  return out;
}

/** Moyenne des 2 jours de cours les plus longs (ou du seul jour s'il n'y en a qu'un). 0 sans emploi du temps. */
export function heavyDaysSchoolHours(loads: SchoolDayLoad[]): number {
  if (!loads.length) return 0;
  const top = [...loads].sort((a, b) => b.hours - a.hours).slice(0, 2);
  return top.reduce((s, d) => s + d.hours, 0) / top.length;
}

// ---------------------------------------------------------------------------------------------
// Textes
// ---------------------------------------------------------------------------------------------

export function formatClock(minutes: number): string {
  const m = ((Math.round(minutes) % 1440) + 1440) % 1440;
  if (m === 0) return 'minuit';
  const h = Math.floor(m / 60);
  const mm = m % 60;
  return `${h} h${mm ? ` ${String(mm).padStart(2, '0')}` : ''}`;
}

export function formatHours(hours: number): string {
  const totalMin = Math.round(hours * 60);
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  if (!h) return `${m} min`;
  return `${h} h${m ? ` ${String(m).padStart(2, '0')}` : ''}`;
}

const DAY_LABEL = ['lundis', 'mardis', 'mercredis', 'jeudis', 'vendredis', 'samedis', 'dimanches'];

/**
 * Causes principales, écrites sans IA (secours si Gemini ne répond pas, et base de l'aperçu instantané) :
 * les facteurs qui pèsent le plus, dans l'ordre, en phrases courtes.
 */
export function localCauses(inputs: BurnoutInputs, b: BurnoutBreakdown, loads: SchoolDayLoad[] = []): string[] {
  const heavy = [...loads].sort((x, y) => y.hours - x.hours).slice(0, 2);
  const heavyDays = heavy.map((d) => DAY_LABEL[d.day] || 'jours chargés');
  const items: Array<{ pts: number; max: number; text: string }> = [];
  if (b.sleep > 0) {
    items.push({ pts: b.sleep, max: FACTOR_MAX.sleep, text: `Tu dors environ ${formatHours(inputs.sleepHours)} par nuit : en dessous de 8 h, ta mémoire consolide moins bien ce que tu as appris dans la journée.` });
  }
  if (b.late > 0) {
    items.push({ pts: b.late, max: FACTOR_MAX.late, text: `Tu révises jusqu’à ${formatClock(inputs.endMinutes)}${inputs.endMinutes > 1440 ? ' du matin' : ''} : après 21 h 30, la concentration baisse et ton sommeil recule.` });
  }
  if (b.load > 0) {
    const total = inputs.schoolHours + inputs.revisionHours;
    const daysText = heavyDays.length === 2 ? `Tes ${heavyDays[0]} et ${heavyDays[1]}` : heavyDays.length === 1 ? `Tes ${heavyDays[0]}` : 'Tes journées chargées';
    items.push({ pts: b.load, max: FACTOR_MAX.load, text: `${daysText} cumulent ${formatHours(inputs.schoolHours)} de cours ; avec ${formatHours(inputs.revisionHours)} de révision, tu montes à ${formatHours(total)} de travail dans la journée.` });
  }
  if (b.pauses > 0) {
    items.push({
      pts: b.pauses,
      max: FACTOR_MAX.pauses,
      text: inputs.pauseStyle === 'marathon'
        ? 'Tu enchaînes tout sans pause : au bout de 40 à 50 minutes, ton cerveau retient de moins en moins.'
        : 'Tu fais une pause seulement quand tu fatigues : à ce moment-là, la baisse d’attention a déjà commencé.',
    });
  }
  if (b.decompression > 0) {
    items.push({ pts: b.decompression, max: FACTOR_MAX.decompression, text: 'Tu reprends le travail juste après les cours : sans vraie coupure, la fatigue de la journée s’ajoute à tes révisions.' });
  }
  // Ce qui pèse le plus = le plus de points dans le score (à égalité : le facteur le plus « au maximum »)
  return items.sort((x, y) => y.pts - x.pts || y.pts / y.max - x.pts / x.max).map((x) => x.text);
}
