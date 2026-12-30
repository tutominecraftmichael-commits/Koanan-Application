/**
 * Rendez-vous avec KONAN : gardés sur le téléphone et copiés dans le compte (api/learning-sync, champ `rendezvous`).
 * La séance en cours, elle, reste sur le téléphone.
 * Notifications : services/rendezvousAlerts.ts.
 */
import type { StemSubCategory } from './curriculum/types';
import { notifyLearningChanged } from './curriculum/learningEvents';
import { applyLesson, DAY_OPEN, LAST_CALL, nextRendezvous, nowOf, type RdvDone, type RdvExtra, type RdvPlan, type RdvTask } from './rendezvous';

export interface ClassPlace { chapterId: string; pointId: string; ymd: string; /** Moment du choix (ms) : le plus récent gagne. */ at?: number }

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
  /** Page du cours où l'élève s'est arrêté. */
  page?: number;
  endReason?: 'enough' | 'late' | null;
}

const KEY = (uid: string) => `konan_rdv_v1_${uid}`;
const SESSION_KEY = (uid: string) => `konan_rdv_session_v2_${uid}`;
/** Quelque chose a changé (horaires, séance) : la barre du bas et l'accueil se mettent à jour. */
export const RDV_EVENT = 'konan-rdv-changed';
/** Ouvrir l'écran des rendez-vous ; detail : 'reglage' ou 'seance'. */
export const RDV_OPEN_EVENT = 'konan-rdv-open';
export type RdvOpen = 'reglage' | 'seance';

/** L'élève a-t-il déjà ouvert la feuille des rendez-vous ? Sinon, un point sur le bouton de la barre du bas. */
const SEEN_KEY = (uid: string) => `konan_rdv_vu_v1_${uid}`;
export function hasSeenRdv(uid: string): boolean {
  try { return localStorage.getItem(SEEN_KEY(uid)) === '1'; } catch { return true; }
}
export function markRdvSeen(uid: string): void {
  try { localStorage.setItem(SEEN_KEY(uid), '1'); } catch { /* stockage plein */ }
}

const EMPTY: RdvData = { plan: null, extras: [], done: [], skipped: [], places: {} };

function signal(): void {
  try { window.dispatchEvent(new Event(RDV_EVENT)); } catch { /* pas de fenêtre (tests) */ }
}

/** Allumé dès que l'élève est connecté ; lu par le dépôt des notifications. */
let mode = false;
export function setRendezvousMode(on: boolean): void {
  if (mode === on) return;
  mode = on;
  signal();
}
export const rendezvousMode = (): boolean => mode;

/** Demande faite avant que l'écran des rendez-vous soit chargé (notification touchée, appli fermée). */
let waiting: RdvOpen | null = null;
export const waitingOpen = (): RdvOpen | null => waiting;
export function clearWaitingOpen(): void { waiting = null; }

export function openRendezvous(what: RdvOpen): void {
  waiting = what;
  try { window.dispatchEvent(new CustomEvent(RDV_OPEN_EVENT, { detail: what })); } catch { /* pas de fenêtre */ }
}

const isYmd = (v: unknown): v is string => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);

/** Données lues sur le téléphone ou dans le compte : ce qui est abîmé est ignoré, le reste est gardé. */
export function parseRdv(raw: any): RdvData {
  if (!raw || typeof raw !== 'object') return EMPTY;
  const list = (v: unknown): any[] => (Array.isArray(v) ? v : []);
  const slots = list(raw.plan?.slots);
  const good = slots.length > 0 && isYmd(raw.plan.since?.ymd) && slots.every((s) => s && s.day >= 0 && s.day <= 6 && Number.isFinite(s.start));
  return {
    plan: good ? raw.plan as RdvPlan : null,
    extras: list(raw.extras).filter((e) => e && isYmd(e.ymd) && Number.isFinite(e.start)),
    done: list(raw.done).filter((d) => d && isYmd(d.ymd) && Array.isArray(d.items)),
    skipped: list(raw.skipped).filter(isYmd),
    places: raw.places && typeof raw.places === 'object' && !Array.isArray(raw.places) ? raw.places : {},
  };
}

export function readRdv(uid: string): RdvData {
  try {
    return parseRdv(JSON.parse(localStorage.getItem(KEY(uid)) || 'null'));
  } catch {
    return EMPTY;
  }
}

function save(uid: string, data: RdvData): RdvData {
  const next = { ...data, done: data.done.slice(-90), skipped: data.skipped.slice(-30) };
  try { localStorage.setItem(KEY(uid), JSON.stringify(next)); } catch { /* stockage plein */ }
  signal();
  return next;
}

export function writeRdv(uid: string, patch: Partial<RdvData>): RdvData {
  const next = save(uid, { ...readRdv(uid), ...patch });
  notifyLearningChanged(uid);
  return next;
}

export const hasRdv = (data: RdvData): boolean => Boolean(data.plan || data.done.length || data.skipped.length || Object.keys(data.places).length);

/** Copie du compte fusionnée avec ce téléphone : gardée ici, sans repartir vers le compte. */
export function replaceRdv(uid: string, data: RdvData): void {
  if (JSON.stringify(data) !== JSON.stringify(readRdv(uid))) save(uid, data);
}

/**
 * Fusion téléphone ↔ compte : les horaires choisis en dernier gagnent, avec leurs rendez-vous déplacés ; les séances
 * faites s'ajoutent ; pour « où en est la classe », la réponse la plus récente.
 */
export function mergeRdv(local: RdvData, remote: RdvData, today: string): RdvData {
  const age = (d: RdvData) => (d.plan ? `${d.plan.since.ymd} ${String(d.plan.since.minute).padStart(4, '0')}` : '');
  const newer = age(remote) > age(local) ? remote : local;
  // Mêmes horaires des deux côtés : les rendez-vous ajoutés s'additionnent, un seul par jour et par devoir à venir
  const extras: RdvExtra[] = [];
  const pool = age(remote) === age(local) ? [...local.extras, ...remote.extras] : newer.extras;
  for (const e of [...pool].sort((a, b) => a.ymd.localeCompare(b.ymd))) {
    if (extras.some((x) => x.ymd === e.ymd || (e.homeworkId && x.homeworkId === e.homeworkId && x.ymd >= today))) continue;
    extras.push(e);
  }
  const done = new Map([...remote.done, ...local.done].map((d) => [`${d.ymd}|${d.at}`, d]));
  const places: Record<string, ClassPlace> = {};
  for (const key of [...new Set([...Object.keys(remote.places), ...Object.keys(local.places)])].sort()) {
    const a = local.places[key];
    const b = remote.places[key];
    places[key] = !b || (a && (a.ymd > b.ymd || (a.ymd === b.ymd && (a.at || 0) >= (b.at || 0)))) ? a : b;
  }
  return {
    plan: newer.plan,
    extras,
    done: [...done.values()].sort((a, b) => a.at - b.at).slice(-90),
    skipped: [...new Set([...remote.skipped, ...local.skipped])].sort().slice(-30),
    places,
  };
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
  const spent = Math.min(30 * 60, Math.max(0, Math.round(seconds) || 0));
  const tasks = s.tasks.map((t, i) => (i === s.index ? { ...applyLesson(t, pointId, 'seen'), seconds: t.seconds + spent } : t));
  writeSession(uid, { ...s, tasks, openLesson: null, page: 0, workedSeconds: s.workedSeconds + spent });
}

/** Notification touchée : la séance peut-elle s'ouvrir maintenant ? (rendez-vous d'aujourd'hui, pas fait, avant 22 h 15) */
export function canStartNow(uid: string): boolean {
  const now = nowOf();
  if (now.minute < DAY_OPEN || now.minute > LAST_CALL) return false;
  if (readSession(uid, now.ymd)) return true;
  const data = readRdv(uid);
  return Boolean(data.plan && nextRendezvous(data.plan, data.extras, closedDays(data), now)?.ymd === now.ymd);
}
