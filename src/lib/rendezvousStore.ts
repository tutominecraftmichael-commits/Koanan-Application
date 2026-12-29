/**
 * Rendez-vous avec KONAN : ce qui est gardé sur le téléphone (par compte).
 * Étape 1 : essai sur le compte administrateur seulement ; pas encore copié dans le compte ni relié aux notifications.
 */
import type { StemSubCategory } from './curriculum/types';
import { applyLesson, type RdvDone, type RdvExtra, type RdvPlan, type RdvTask } from './rendezvous';

export interface ClassPlace { chapterId: string; pointId: string; ymd: string }

export interface RdvData {
  plan: RdvPlan | null;
  extras: RdvExtra[];
  done: RdvDone[];
  /** Jours reportés avec KONAN (« on se voit demain ») : pas des rendez-vous manqués. */
  skipped: string[];
  /** Où en est la classe, par matière et volet (« maths|numerique »). */
  places: Record<string, ClassPlace>;
}

export interface RdvSession {
  ymd: string;
  short: boolean;
  step: 'programme' | 'travail' | 'fin';
  tasks: RdvTask[];
  index: number;
  /** Énoncés déjà posés dans la séance : jamais deux fois la même question. */
  asked: string[];
  /** Celles qui ont été ratées : elles peuvent revenir après la leçon. */
  missed?: string[];
  workedSeconds: number;
  /** Leçon ouverte dans l'écran de cours : on attend son retour. */
  openLesson?: string | null;
  endReason?: 'enough' | 'late' | null;
}

const KEY = (uid: string) => `konan_rdv_v1_${uid}`;
const SESSION_KEY = (uid: string) => `konan_rdv_session_v1_${uid}`;
/** Quelque chose a changé (horaires, séance) : l'accueil se met à jour. */
export const RDV_EVENT = 'konan-rdv-changed';
/** Ouvrir l'écran des rendez-vous ; detail : 'reglage' ou 'seance'. */
export const RDV_OPEN_EVENT = 'konan-rdv-open';
export type RdvOpen = 'reglage' | 'seance';

const EMPTY: RdvData = { plan: null, extras: [], done: [], skipped: [], places: {} };

function signal(): void {
  try { window.dispatchEvent(new Event(RDV_EVENT)); } catch { /* pas de fenêtre (tests) */ }
}

export function openRendezvous(what: RdvOpen): void {
  try { window.dispatchEvent(new CustomEvent(RDV_OPEN_EVENT, { detail: what })); } catch { /* pas de fenêtre */ }
}

export function readRdv(uid: string): RdvData {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY(uid)) || 'null');
    if (!raw || typeof raw !== 'object') return EMPTY;
    const plan = raw.plan && Array.isArray(raw.plan.slots) && raw.plan.slots.length && raw.plan.since?.ymd ? raw.plan as RdvPlan : null;
    return {
      plan,
      extras: Array.isArray(raw.extras) ? raw.extras : [],
      done: Array.isArray(raw.done) ? raw.done : [],
      skipped: Array.isArray(raw.skipped) ? raw.skipped : [],
      places: raw.places && typeof raw.places === 'object' ? raw.places : {},
    };
  } catch {
    return EMPTY;
  }
}

export function writeRdv(uid: string, patch: Partial<RdvData>): RdvData {
  const next = { ...readRdv(uid), ...patch };
  next.done = next.done.slice(-90);
  next.skipped = next.skipped.slice(-30);
  try { localStorage.setItem(KEY(uid), JSON.stringify(next)); } catch { /* stockage plein */ }
  signal();
  return next;
}

/** Jours où il n'y a plus rien à attendre : séance faite, ou reportée. */
export const closedDays = (data: RdvData): Set<string> => new Set([...data.done.map((d) => d.ymd), ...data.skipped]);

export const placeKey = (subjectKey: string, volet: StemSubCategory): string => `${subjectKey}|${volet}`;

/** Séance commencée aujourd'hui et pas finie ; celle d'hier est oubliée. */
export function readSession(uid: string, today: string): RdvSession | null {
  try {
    const s = JSON.parse(localStorage.getItem(SESSION_KEY(uid)) || 'null') as RdvSession | null;
    return s && s.ymd === today && Array.isArray(s.tasks) && s.tasks.length ? s : null;
  } catch {
    return null;
  }
}

export function writeSession(uid: string, session: RdvSession | null): void {
  try {
    if (session) localStorage.setItem(SESSION_KEY(uid), JSON.stringify(session));
    else localStorage.removeItem(SESSION_KEY(uid));
  } catch { /* stockage plein */ }
  signal();
}

/**
 * Mini-leçon validée dans l'écran de cours : si c'est celle que KONAN a ouverte pour la séance, elle est comptée
 * tout de suite (même si l'appli se ferme avant le retour).
 */
export function noteLessonDone(uid: string, pointId: string, seconds: number, today: string): void {
  const s = readSession(uid, today);
  const task = s?.tasks[s.index];
  if (!s || !task || s.openLesson !== pointId) return;
  const tasks = s.tasks.map((t, i) => (i === s.index ? applyLesson(t, pointId, 'done') : t));
  writeSession(uid, { ...s, tasks, openLesson: null, workedSeconds: s.workedSeconds + Math.min(30 * 60, Math.max(0, Math.round(seconds) || 0)) });
}
