/**
 * KONAN AI - Préparation des alertes de révision (file `push_queue`).
 *
 * L'application calcule À L'AVANCE, pour les 7 prochains jours, les 4 alertes possibles de chaque séance :
 *   - avant      : 5 minutes avant le début ;
 *   - retard     : 15 minutes après le début, si la séance n'a pas été ouverte ;
 *   - manquee    : à l'heure de fin, si la séance n'a pas été faite (avec l'heure du rattrapage) ;
 *   - rattrapage : 5 minutes avant le créneau de rattrapage prévu le soir.
 * Elle dépose une « enveloppe » par alerte dans Firestore (sans texte). Le serveur (/api/cron-notifications),
 * appelé chaque minute, relit la fiche de l'élève à l'heure dite, fait écrire le message par KONAN et l'envoie.
 * Ainsi l'élève est prévenu même s'il n'ouvre pas l'application de la semaine.
 *
 * Économie Firestore : seules les enveloppes nouvelles ou modifiées sont écrites (mémoire locale de la
 * dernière synchronisation), et une enveloppe devenue inutile est supprimée.
 */

import { callPushSync } from './pushApi';
import type { ClassSlot, StudyPreferences, StudySession, Subject } from '../types';
import { evaluateDailyCatchup, getTodayDateString } from './sessionRescheduler';
import {
  ALERT_KINDS,
  REMINDER_WAVES,
  type KonanAlertKind,
  type KonanReminderWave,
  type KonanSituation,
} from '../../api/_konanVoice.js';
import { usualStudyTime } from './studyHabit';
import { homeworkToRemind } from '../lib/homework';
import type { TomorrowAlertDay } from '../lib/dailyQuests';
import type { RendezvousAlert, RendezvousAlertPlan } from './rendezvousAlerts';

/** Identifiant de « séance » de la notification « Pour demain » (une par soir). */
export const TOMORROW_ALERT_ID = 'pour-demain';
/** Rendez-vous avec KONAN : le rappel d'avant et la relance (deux au plus par rendez-vous). */
export const RENDEZVOUS_ALERT_IDS = { avant: 'rendez-vous', relance: 'rendez-vous-relance' } as const;

/**
 * Alertes de séance (5 min avant, retard, séance manquée, rattrapage) : COUPÉES le 2026-12-26. KONAN V2 ne montre
 * plus de séances à heure fixe (quêtes + bougie) : ces alertes parlaient de séances que l'élève ne voit nulle part
 * et ne pouvait jamais valider (« Tu as raté ta séance » même après ses quêtes). Tout le monde reçoit les rappels
 * « bougie + quête » (12 h 30, soir, 20 h 45), annulés par le serveur dès que la journée est faite.
 * Même interrupteur côté serveur : SESSION_ALERTS dans api/cron-notifications.js.
 */
const SESSION_ALERTS = false;

export interface PlannedAlert {
  /** Identifiant du document push_queue */
  id: string;
  /** Clé de l'alerte, identique côté serveur : `${sessionId}_${date}_${kind}` */
  key: string;
  kind: KonanAlertKind;
  situation: KonanSituation;
  sendAt: number;
  sessionId: string;
  date: string;
  subjectId: string;
  subjectName: string;
  startTime: string;
  endTime: string;
  durationMinutes: number;
  rattrapageA: string | null;
  isRattrapage: boolean;
  /** Rappel du soir à J-3, J-2, J-1 d'un devoir de « Mes devoirs » : KONAN en parle. */
  devoir?: { matiere: string; type: 'devoir' | 'interro' | 'examen'; dansJours: number };
  /** Étudiant (LMD, BTS) : rappel « bougie + quête » seulement, jamais le programme du jour. */
  etudiant?: boolean;
  /** Vague du rappel quotidien (« matin », « soir », « urgence »). */
  vague?: KonanReminderWave;
  /** Notification « Pour demain » : exactement la quête du soir (le clic ouvre la première mini-leçon). */
  pourDemain?: { pour: TomorrowAlertDay['pour']; items: TomorrowAlertDay['items'] };
  /** Notification d'un rendez-vous avec KONAN (le clic ouvre la séance). */
  rendezvous?: Pick<RendezvousAlert, 'moment' | 'heure' | 'unique' | 'devoir'>;
}

export interface AlertPlanInput {
  studySessions: StudySession[];
  subjects: Subject[];
  classSlots: ClassSlot[];
  preferences: StudyPreferences;
  cycleCompletedDate?: string;
  /** Étudiant (LMD, BTS) : un seul rappel par jour, bougie et quête, sans alerte de séance. */
  etudiant?: boolean;
  /**
   * « Pour demain » allumé (fondateur, 2026-12-25) : UNE notification par soir, 1 h après la fin des cours
   * (18 h sans cours), qui remplace toutes les autres alertes (séances, 3 vagues du mode libre).
   */
  pourDemain?: TomorrowAlertDay[];
  /** Rendez-vous avec KONAN (2026-12-29) : ces jours-là, leurs notifications remplacent toutes les autres. */
  rendezvous?: RendezvousAlertPlan | null;
}

const MINUTE = 60 * 1000;
/** Nom du document d'une alerte : uniquement lettres, chiffres, « _ » et « - » (accepté par le serveur). */
function alertDocId(uid: string, sessionId: string, ymd: string, kind: KonanAlertKind): string {
  const safe = String(sessionId).replace(/[^A-Za-z0-9_-]/g, '-').slice(0, 120);
  return `${uid}_${safe}_${ymd.replace(/-/g, '')}_${kind}`;
}
const PLAN_CACHE_PREFIX = 'konan_push_plan_v4_';
/** Alertes déposées à l'avance : 14 jours (le serveur prolonge ensuite seul si l'appli n'est pas rouverte). */
const PLAN_DAYS = 14;
/** Dernier planning complet envoyé au serveur par CET appareil (empreinte + heure). */
const ACTIVE_PLAN_PREFIX = 'konan_push_active_v4_';
/**
 * Un appareil ouvert reprend la main sur les alertes toutes les 12 heures : le serveur relit alors toutes celles de
 * l'élève (≈ 40 lectures Firestore) et efface celles d'un autre appareil. Entre-temps, il n'écrit que les différences.
 */
const REPLACE_EVERY_MS = 12 * 60 * MINUTE;
/** Alerte lointaine : si seul le détail de la quête a changé, elle est réécrite au plus toutes les 6 heures. */
const FAR_MS = 36 * 60 * MINUTE;
const FAR_REWRITE_MS = 6 * 60 * MINUTE;
const STARTED_PREFIX = 'konan_started_sessions_';

function atLocal(ymd: string, hhmm: string): number {
  const [y, m, d] = ymd.split('-').map(Number);
  const [h, mi] = String(hhmm || '00:00').split(':').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, h || 0, mi || 0, 0, 0).getTime();
}

function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

// ---------------------------------------------------------------------------
// Séances ouvertes aujourd'hui (plus de relance « retard » ni « manquée » pour elles)
// ---------------------------------------------------------------------------
export function getStartedSessionIds(ymd: string): Set<string> {
  try {
    const raw = localStorage.getItem(`${STARTED_PREFIX}${ymd}`);
    return new Set(raw ? (JSON.parse(raw) as string[]) : []);
  } catch {
    return new Set();
  }
}

export function markSessionStarted(sessionId: string, now: Date = new Date()): void {
  const ymd = getTodayDateString(now);
  try {
    const ids = getStartedSessionIds(ymd);
    ids.add(sessionId);
    localStorage.setItem(`${STARTED_PREFIX}${ymd}`, JSON.stringify([...ids]));
    // Nettoyage des jours précédents
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const k = localStorage.key(i);
      if (k && k.startsWith(STARTED_PREFIX) && k !== `${STARTED_PREFIX}${ymd}`) localStorage.removeItem(k);
    }
  } catch {
    // stockage indisponible : le serveur relira de toute façon la séance avant d'envoyer
  }
}

// ---------------------------------------------------------------------------
// Calcul des alertes
// ---------------------------------------------------------------------------
/**
 * Heure du rattrapage que l'application choisirait si la séance était manquée :
 * on rejoue le moteur de rattrapage du soir à « début + 16 minutes » ce jour-là.
 */
function predictCatchupTime(input: AlertPlanInput, session: StudySession, ymd: string, originalStart: string, originalEnd: string): string | null {
  try {
    const simulatedNow = new Date(atLocal(ymd, originalStart) + 16 * MINUTE);
    const sessions = input.studySessions.map((s) => (s.id === session.id
      ? { ...s, startTime: originalStart, endTime: originalEnd, isRescheduledToday: false, originalStartTime: undefined, originalEndTime: undefined, rescheduledDate: undefined }
      : s));
    const result = evaluateDailyCatchup(sessions, input.classSlots, input.preferences, simulatedNow, input.subjects);
    const moved = result.updatedSessions.find((s) => s.id === session.id);
    return moved?.isRescheduledToday ? moved.startTime : null;
  } catch {
    return null;
  }
}

/** Garde l'heure de la vague principale entre 16h00 et 19h30 pour éviter tout chevauchement avec 12h30 et 20h45. */
function eveningWaveTime(raw: string): string {
  const [h, m] = String(raw || '18:00').split(':').map(Number);
  const mins = (Number.isFinite(h) ? h : 18) * 60 + (Number.isFinite(m) ? m : 0);
  if (mins < 16 * 60 || mins > 19 * 60 + 30) return REMINDER_WAVES.soir.defaultTime;
  return `${String(Math.floor(mins / 60)).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`;
}

/**
 * Toutes les alertes prévues de `now` à `now + days`, dont l'heure d'envoi est >= minSendAt.
 */
export function planAlerts(
  input: AlertPlanInput,
  uid: string,
  now: Date = new Date(),
  options: { days?: number; minSendAt?: number } = {},
): PlannedAlert[] {
  const days = options.days ?? 7;
  const minSendAt = options.minSendAt ?? now.getTime();
  const subjects = input.subjects || [];
  const out: PlannedAlert[] = [];

  const last = getTodayDateString(addDays(now, days - 1));

  // Rendez-vous avec KONAN : 10 min avant, puis une relance si la séance n'est pas commencée
  const rdvDays = new Set(input.rendezvous?.days);
  for (const r of input.rendezvous?.alerts || []) {
    const sendAt = atLocal(r.ymd, r.time);
    if (r.ymd > last || sendAt < minSendAt) continue;
    const alertId = RENDEZVOUS_ALERT_IDS[r.moment];
    out.push({
      id: alertDocId(uid, alertId, r.ymd, 'rappel'),
      key: `${alertId}_${r.ymd}_rappel`,
      kind: 'rappel',
      situation: ALERT_KINDS.rappel.situation,
      sendAt,
      sessionId: alertId,
      date: r.ymd,
      subjectId: '',
      subjectName: 'ton rendez-vous',
      startTime: r.heure,
      endTime: r.heure,
      durationMinutes: 45,
      rattrapageA: null,
      isRattrapage: false,
      rendezvous: { moment: r.moment, heure: r.heure, ...(r.unique ? { unique: true } : {}), ...(r.devoir ? { devoir: r.devoir } : {}) },
      ...(input.etudiant ? { etudiant: true } : {}),
    });
  }

  // « Pour demain » : une seule notification par soir, rien d'autre
  if (input.pourDemain) {
    for (const day of input.pourDemain) {
      if (day.ymd > last || rdvDays.has(day.ymd)) continue;
      const sendAt = atLocal(day.ymd, day.time);
      if (sendAt < minSendAt) continue;
      out.push({
        id: alertDocId(uid, TOMORROW_ALERT_ID, day.ymd, 'rappel'),
        key: `${TOMORROW_ALERT_ID}_${day.ymd}_rappel`,
        kind: 'rappel',
        situation: ALERT_KINDS.rappel.situation,
        sendAt,
        sessionId: TOMORROW_ALERT_ID,
        date: day.ymd,
        subjectId: '',
        subjectName: 'tes révisions',
        startTime: day.time,
        endTime: day.time,
        durationMinutes: 10,
        rattrapageA: null,
        isRattrapage: false,
        vague: 'soir',
        pourDemain: { pour: day.pour, items: day.items },
        ...(input.etudiant ? { etudiant: true } : {}),
      });
    }
    return out.sort((a, b) => a.sendAt - b.sendAt);
  }

  // Mode libre / Étudiants (LMD, BTS) : 3 vagues quotidiennes variées (« bougie + quête ») :
  //   1) 12h30 (matin/midi) — relance légère
  //   2) ~18h00 (soir, ou heure habituelle entre 16h et 19h30) — relance principale
  //   3) 20h45 (urgence) — dernière chance avant minuit
  // Le serveur vérifie l'état réel de la bougie ET des quêtes avant chaque envoi : dès que tout
  // est fait, les vagues suivantes sont annulées automatiquement.
  const etudiant = Boolean(input.etudiant);
  const freeMode = etudiant || !SESSION_ALERTS || !(input.studySessions || []).some((s) => s && !s.isExpired);
  const mainEveningTime = eveningWaveTime(usualStudyTime());

  const pushWave = (
    ymd: string,
    vague: KonanReminderWave,
    time: string,
    devoir?: PlannedAlert['devoir'],
  ) => {
    const sendAt = atLocal(ymd, time);
    if (sendAt < minSendAt) return;
    const waveId = REMINDER_WAVES[vague].id;
    out.push({
      ...(devoir ? { devoir } : {}),
      ...(etudiant ? { etudiant: true } : {}),
      vague,
      id: alertDocId(uid, waveId, ymd, 'rappel'),
      key: `${waveId}_${ymd}_rappel`,
      kind: 'rappel',
      situation: ALERT_KINDS.rappel.situation,
      sendAt,
      sessionId: waveId,
      date: ymd,
      subjectId: '',
      subjectName: 'tes révisions',
      startTime: time,
      endTime: time,
      durationMinutes: 10,
      rattrapageA: null,
      isRattrapage: false,
    });
  };

  for (let d = 0; d < days; d++) {
    const day = addDays(now, d);
    const ymd = getTodayDateString(day);
    const dow = (day.getDay() + 6) % 7;
    if (rdvDays.has(ymd)) continue; // jour de rendez-vous : ses notifications suffisent
    const started = d === 0 ? getStartedSessionIds(ymd) : new Set<string>();

    if (freeMode) {
      const hw = etudiant ? null : homeworkToRemind(uid, ymd);
      const devoir = hw ? { matiere: hw.item.subjectTitle || '', type: hw.item.kind, dansJours: hw.daysLeft } : undefined;
      pushWave(ymd, 'matin', REMINDER_WAVES.matin.defaultTime);
      pushWave(ymd, 'soir', mainEveningTime, devoir);
      pushWave(ymd, 'urgence', REMINDER_WAVES.urgence.defaultTime);
      continue;
    }

    if (input.cycleCompletedDate === ymd) continue; // programme du jour terminé : on laisse l'élève tranquille

    const dayAlertsStart = out.length;
    let daySessionCount = 0;

    for (const raw of input.studySessions || []) {
      if (!raw || raw.dayOfWeek !== dow || raw.isExpired) continue;
      daySessionCount += 1;
      // Le planning est hebdomadaire : une séance datée d'un autre jour (semaine en cours déjà passée, ou
      // au-delà de 7 jours) sert de modèle pour ce jour-ci. « Faite » ou « replacée » ne valent que pour
      // SON jour : la même séance de la semaine suivante est rappelée normalement.
      const recurring = d >= 7 || Boolean(raw.date && raw.date !== ymd);
      const s = recurring
        ? { ...raw, completed: false, isRescheduledToday: false, rescheduledDate: undefined,
            startTime: raw.isRescheduledToday ? (raw.originalStartTime || raw.startTime) : raw.startTime,
            endTime: raw.isRescheduledToday ? (raw.originalEndTime || raw.endTime) : raw.endTime }
        : raw;
      if (s.completed) continue;
      const subjectName = subjects.find((x) => x.id === s.subjectId)?.name || s.title || 'Révision';
      const rescheduledThatDay = Boolean(s.isRescheduledToday && s.rescheduledDate === ymd);
      const originalStart = s.isRescheduledToday ? (s.originalStartTime || s.startTime) : s.startTime;
      const originalEnd = s.isRescheduledToday ? (s.originalEndTime || s.endTime) : s.endTime;
      const startAt = atLocal(ymd, originalStart);
      const endAt = atLocal(ymd, originalEnd);
      const wasStarted = started.has(s.id);

      const base = {
        sessionId: s.id, date: ymd, subjectId: s.subjectId, subjectName,
        startTime: originalStart, endTime: originalEnd, durationMinutes: s.durationMinutes || 25,
      };
      const push = (kind: KonanAlertKind, sendAt: number, extra: Partial<PlannedAlert> = {}) => {
        if (sendAt < minSendAt) return;
        const key = `${s.id}_${ymd}_${kind}`;
        out.push({
          id: alertDocId(uid, s.id, ymd, kind),
          key, kind, situation: ALERT_KINDS[kind].situation, sendAt,
          rattrapageA: null, isRattrapage: false, ...base, ...extra,
        });
      };

      if (!rescheduledThatDay) push('avant', startAt - 5 * MINUTE);
      if (wasStarted) continue;

      const needsCatchup = endAt >= minSendAt || startAt + 15 * MINUTE >= minSendAt || rescheduledThatDay;
      const catchup = !needsCatchup ? null
        : rescheduledThatDay ? s.startTime : predictCatchupTime(input, s, ymd, originalStart, originalEnd);

      push('retard', startAt + 15 * MINUTE, { rattrapageA: catchup });
      // « Séance manquée » à l'heure de fin, sauf si le rattrapage commence avant cette heure-là
      // (le message de retard a alors déjà donné l'heure du rattrapage)
      const catchupAt = catchup ? atLocal(ymd, catchup) : null;
      if (endAt - startAt > 20 * MINUTE && (catchupAt === null || catchupAt > endAt)) {
        push('manquee', endAt, { rattrapageA: catchup });
      }
      if (catchup) push('rattrapage', atLocal(ymd, catchup) - 5 * MINUTE, { rattrapageA: catchup, isRattrapage: true });
    }

    // Même avec un emploi du temps fixe : les jours sans séance, 3 vagues bougie+quête ;
    // les jours avec séance, une vérification du soir à 20h45 si aucune autre alerte n'est proche.
    if (daySessionCount === 0) {
      const hw = homeworkToRemind(uid, ymd);
      const devoir = hw ? { matiere: hw.item.subjectTitle || '', type: hw.item.kind, dansJours: hw.daysLeft } : undefined;
      pushWave(ymd, 'matin', REMINDER_WAVES.matin.defaultTime);
      pushWave(ymd, 'soir', mainEveningTime, devoir);
      pushWave(ymd, 'urgence', REMINDER_WAVES.urgence.defaultTime);
    } else {
      const urgenceAt = atLocal(ymd, REMINDER_WAVES.urgence.defaultTime);
      const nearSessionAlert = out.slice(dayAlertsStart).some((a) => Math.abs(a.sendAt - urgenceAt) < 30 * MINUTE);
      if (!nearSessionAlert) pushWave(ymd, 'urgence', REMINDER_WAVES.urgence.defaultTime);
    }
  }
  return out.sort((a, b) => a.sendAt - b.sendAt);
}

// ---------------------------------------------------------------------------
// Synchronisation avec Firestore
// ---------------------------------------------------------------------------
/** h = empreinte du contenu, s = la même sans le détail de la quête, at = heure du dernier envoi au serveur. */
type PlanCache = { docs: Record<string, { h: string; sendAt: number; s?: string; at?: number }> };

function readCache(uid: string): PlanCache {
  try {
    const raw = localStorage.getItem(`${PLAN_CACHE_PREFIX}${uid}`);
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && typeof parsed.docs === 'object' ? parsed : { docs: {} };
  } catch {
    return { docs: {} };
  }
}

function writeCache(uid: string, cache: PlanCache): void {
  try {
    localStorage.setItem(`${PLAN_CACHE_PREFIX}${uid}`, JSON.stringify(cache));
  } catch {
    // stockage plein : la prochaine synchronisation réécrira simplement les enveloppes
  }
}

function hashOf(text: string): string {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h * 33) ^ text.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

/** Empreinte d'une alerte sans les nombres ni les matières de « Pour demain » (mais avec les devoirs et l'heure). */
function frameHash(data: ReturnType<typeof envelopeOf>): string {
  const p = data.pourDemain;
  return hashOf(JSON.stringify({ ...data, pourDemain: p ? [p.pour, p.items.filter((i) => i.devoir).map((i) => [i.key, i.devoir])] : null }));
}

function envelopeOf(uid: string, a: PlannedAlert) {
  return {
    userId: uid,
    v: 3,
    kind: a.kind,
    situation: a.situation,
    sendAt: a.sendAt,
    sessionId: a.sessionId,
    date: a.date,
    subjectId: a.subjectId,
    subjectName: a.subjectName,
    startTime: a.startTime,
    durationMinutes: a.durationMinutes,
    rattrapageA: a.rattrapageA,
    isRattrapage: a.isRattrapage,
    ...(a.devoir ? { devoir: a.devoir } : {}),
    ...(a.etudiant ? { etudiant: true } : {}),
    ...(a.vague ? { vague: a.vague } : {}),
    ...(a.pourDemain ? { pourDemain: a.pourDemain } : {}),
    ...(a.rendezvous ? { rendezvous: a.rendezvous } : {}),
  };
}

let syncRunning = false;
let syncAgain: (() => Promise<void>) | null = null;

function readActivePlan(uid: string): { hash: string; at: number } | null {
  try {
    const raw = localStorage.getItem(`${ACTIVE_PLAN_PREFIX}${uid}`);
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && typeof parsed.hash === 'string' ? parsed : null;
  } catch {
    return null;
  }
}

/**
 * Dépose dans push_queue les alertes des 7 prochains jours.
 * À appeler pour tout élève connecté (Gratuit, Pro, Plus) dont l'appareil est abonné aux notifications.
 *
 * Les notifications suivent le planning de l'appareil que l'élève UTILISE : seul un appareil ouvert à
 * l'écran synchronise, et il demande au serveur d'effacer toute autre alerte future de l'élève
 * (anciens plannings, autre téléphone ou PC resté sur une vieille version, mémoire effacée par une
 * réinstallation…). Sans cela, d'anciennes alertes partaient avec une autre matière ou une autre heure.
 */
export async function syncPushPlan(uid: string, input: AlertPlanInput, now: Date = new Date()): Promise<{ written: number; deleted: number }> {
  if (!uid) return { written: 0, deleted: 0 };
  // Un appareil en arrière-plan (onglet oublié, PC resté ouvert) ne touche pas aux alertes
  if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return { written: 0, deleted: 0 };
  if (syncRunning) {
    // Une synchronisation tourne déjà : on rejouera la plus récente juste après
    syncAgain = async () => { await syncPushPlan(uid, input, new Date()); };
    return { written: 0, deleted: 0 };
  }
  syncRunning = true;
  try {
    const alerts = planAlerts(input, uid, now, { days: PLAN_DAYS, minSendAt: now.getTime() + 30 * 1000 });
    const cache = readCache(uid);
    const nextDocs: PlanCache['docs'] = {};
    const toWrite: Array<{ id: string; data: ReturnType<typeof envelopeOf> }> = [];
    const nowMs = now.getTime();

    for (const a of alerts) {
      const data = envelopeOf(uid, a);
      const h = hashOf(JSON.stringify(data));
      const s = frameHash(data);
      const before = cache.docs[a.id];
      if (before && (before.h === h || (before.s === s && a.sendAt - nowMs > FAR_MS && nowMs - (before.at || 0) < FAR_REWRITE_MS))) {
        nextDocs[a.id] = before;
        continue;
      }
      nextDocs[a.id] = { h, s, sendAt: a.sendAt, at: nowMs };
      toWrite.push({ id: a.id, data });
    }

    // Enveloppes encore à venir qui ne correspondent plus au planning : on les retire
    const toDelete = Object.entries(cache.docs)
      .filter(([id, info]) => !nextDocs[id] && info.sendAt > nowMs)
      .map(([id]) => id);

    // Faut-il demander au serveur d'effacer TOUTES les autres alertes futures de l'élève ?
    const planHash = hashOf(alerts.map((a) => `${a.id}:${nextDocs[a.id].h}`).join('|'));
    const active = readActivePlan(uid);
    const needReplace = Object.keys(cache.docs).length === 0
      || !active || nowMs - active.at > REPLACE_EVERY_MS;

    if (!toWrite.length && !toDelete.length && !needReplace) return { written: 0, deleted: 0 };

    // Écriture par le serveur KONAN (/api/push-sync), par paquets
    for (let i = 0; i < Math.max(toWrite.length, toDelete.length); i += 300) {
      const result = await callPushSync({
        action: 'plan',
        writes: toWrite.slice(i, i + 300),
        deletes: toDelete.slice(i, i + 300),
      });
      if (!result.success) {
        console.warn('[KONAN alertes] Synchronisation refusée :', result.error);
        return { written: 0, deleted: 0 }; // la mémoire locale n'est pas mise à jour : on réessaiera
      }
    }

    // Ce planning devient la référence : le serveur efface toute autre alerte future de l'élève
    let replaced = 0;
    if (needReplace) {
      const result = await callPushSync({ action: 'plan', writes: [], deletes: [], replaceFuture: true, keep: alerts.map((a) => a.id) });
      if (!result.success) {
        console.warn('[KONAN alertes] Nettoyage refusé :', result.error);
        return { written: toWrite.length, deleted: toDelete.length };
      }
      replaced = Number(result.replaced) || 0;
      try {
        localStorage.setItem(`${ACTIVE_PLAN_PREFIX}${uid}`, JSON.stringify({ hash: planHash, at: nowMs }));
      } catch {
        // stockage plein : on refera simplement le nettoyage la prochaine fois
      }
    }

    writeCache(uid, { docs: nextDocs });
    return { written: toWrite.length, deleted: toDelete.length + replaced };
  } catch (err: any) {
    console.warn('[KONAN alertes] Synchronisation impossible :', err?.message || err);
    return { written: 0, deleted: 0 };
  } finally {
    syncRunning = false;
    const again = syncAgain;
    syncAgain = null;
    if (again) again().catch(() => {});
  }
}

/**
 * L'élève vient d'ouvrir (ou de valider) sa séance : on annule tout de suite ses relances du jour.
 */
export async function cancelSessionAlerts(uid: string, sessionId: string, now: Date = new Date()): Promise<void> {
  markSessionStarted(sessionId, now);
  if (!uid || !sessionId) return;
  const ymd = getTodayDateString(now);
  const kinds: KonanAlertKind[] = ['retard', 'manquee', 'rattrapage'];
  const ids = kinds.map((k) => alertDocId(uid, sessionId, ymd, k));
  await callPushSync({ action: 'cancel', ids }).catch(() => {});
  const cache = readCache(uid);
  ids.forEach((id) => { delete cache.docs[id]; });
  writeCache(uid, cache);
}
