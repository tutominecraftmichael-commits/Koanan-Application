/**
 * Notifications des rendez-vous avec KONAN (fondateur, 2026-12-29) : l'appli dépose à l'avance celles des 14 prochains
 * jours, deux au plus par rendez-vous. Le texte est écrit par le serveur (api/_rendezvousAlert.js).
 *  - « avant » : 10 minutes avant l'heure ;
 *  - « relance » : 20 minutes après, si la séance n'est pas commencée.
 * Séance commencée, faite ou reportée : plus rien ce jour-là (l'appli retire ce qui restait dans la file).
 */
import { daysUntil, listHomework, type HomeworkKind } from '../lib/homework';
import { nowOf, occurrences } from '../lib/rendezvous';
import { closedDays, readRdv, readSession, rendezvousMode } from '../lib/rendezvousStore';

export const RDV_BEFORE_MINUTES = 10;
export const RDV_AFTER_MINUTES = 20;

export interface RendezvousAlert {
  ymd: string;
  /** Heure d'envoi, HH:MM. */
  time: string;
  moment: 'avant' | 'relance';
  /** Heure du rendez-vous, HH:MM. */
  heure: string;
  /** Rendez-vous ajouté ou déplacé : ne se répète pas la semaine suivante. */
  unique?: boolean;
  devoir?: { matiere: string; type: HomeworkKind; dansJours: number };
}

export interface RendezvousAlertPlan {
  /** Jours de rendez-vous (faits ou reportés compris) : aucune autre notification de révision ces jours-là. */
  days: string[];
  alerts: RendezvousAlert[];
}

const hhmm = (minutes: number) => `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

/** Interrupteur éteint ou horaires pas encore choisis : null, rien ne change. */
export function rendezvousAlertPlan(uid: string, days = 14, date: Date = new Date()): RendezvousAlertPlan | null {
  if (!rendezvousMode()) return null;
  const data = readRdv(uid);
  if (!data.plan) return null;
  const now = nowOf(date);
  const { since } = data.plan;
  const closed = closedDays(data);
  const running = Boolean(readSession(uid, now.ymd));
  // Horaires choisis après l'heure du rendez-vous : celui de ce jour-là n'a pas eu lieu
  const all = occurrences(data.plan, data.extras, now.ymd, days - 1).filter((o) => o.extra || o.ymd !== since.ymd || o.start >= since.minute);
  const homework = listHomework(uid);
  const alerts: RendezvousAlert[] = [];
  for (const o of all) {
    if (closed.has(o.ymd) || (running && o.ymd === now.ymd)) continue;
    const hw = homework.find((h) => { const n = daysUntil(h.date, o.ymd); return n >= 1 && n <= 7 && h.subjectTitle; });
    const base = {
      ymd: o.ymd,
      heure: hhmm(o.start),
      ...(o.extra ? { unique: true } : {}),
      ...(hw ? { devoir: { matiere: hw.subjectTitle!, type: hw.kind, dansJours: daysUntil(hw.date, o.ymd) } } : {}),
    };
    alerts.push({ ...base, moment: 'avant', time: hhmm(o.start - RDV_BEFORE_MINUTES) });
    alerts.push({ ...base, moment: 'relance', time: hhmm(o.start + RDV_AFTER_MINUTES) });
  }
  return { days: all.map((o) => o.ymd), alerts };
}
