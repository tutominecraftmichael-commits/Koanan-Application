import { useEffect, useMemo, useState } from 'react';
import type { ClassSlot } from '../../types';
import { HOMEWORK_EVENT, listHomework, type HomeworkItem } from '../../lib/homework';
import { DAY_OPEN, LAST_CALL, lastMissed, nextRendezvous, nowOf, planExtras, type NextRdv, type Now, type RdvOccurrence } from '../../lib/rendezvous';
import { closedDays, RDV_EVENT, readRdv, readSession, writeRdv } from '../../lib/rendezvousStore';

export interface RendezvousToday {
  now: Now;
  hasPlan: boolean;
  next: NextRdv | null;
  missed: RdvOccurrence | null;
  /** Séance d'aujourd'hui commencée et pas finie. */
  running: boolean;
  /** Une séance a été faite aujourd'hui. */
  doneToday: boolean;
  /** Jour de rendez-vous (à venir, en cours, fait ou reporté), ou trop tard pour travailler : pas de programme du jour en plus sur l'accueil. */
  dayTaken: boolean;
  /** Devoir pour lequel le prochain rendez-vous a été avancé ou ajouté. */
  forHomework: HomeworkItem | null;
}

/** L'état des rendez-vous (barre du bas, accueil) : mis à jour chaque minute, au retour dans l'appli et à chaque devoir noté. */
export function useRendezvous(userId: string, classSlots: ClassSlot[], on: boolean): RendezvousToday | null {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!on) return;
    // Un devoir qui tombe avant le prochain rendez-vous : KONAN en avance ou en ajoute un
    const adjust = () => {
      const data = readRdv(userId);
      if (!data.plan) return;
      const extras = planExtras({ plan: data.plan, extras: data.extras, homework: listHomework(userId), done: data.done, closed: closedDays(data), slots: classSlots, now: nowOf() });
      if (extras !== data.extras) writeRdv(userId, { extras });
    };
    const refresh = () => { adjust(); setTick((n) => n + 1); };
    const bump = () => setTick((n) => n + 1);
    const first = window.setTimeout(refresh, 0);
    const every = window.setInterval(refresh, 60_000);
    window.addEventListener(RDV_EVENT, bump);
    window.addEventListener(HOMEWORK_EVENT, refresh);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(every);
      window.removeEventListener(RDV_EVENT, bump);
      window.removeEventListener(HOMEWORK_EVENT, refresh);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [userId, classSlots, on]);

  return useMemo(() => {
    if (!on) return null;
    const now = nowOf();
    const data = readRdv(userId);
    const closed = closedDays(data);
    const next = data.plan ? nextRendezvous(data.plan, data.extras, closed, now) : null;
    const running = Boolean(readSession(userId, now.ymd));
    return {
      now,
      hasPlan: Boolean(data.plan),
      next,
      missed: data.plan ? lastMissed(data.plan, data.extras, closed, now) : null,
      running,
      dayTaken: Boolean(data.plan) && (running || closed.has(now.ymd) || next?.ymd === now.ymd || now.minute > LAST_CALL || now.minute < DAY_OPEN),
      doneToday: data.done.some((d) => d.ymd === now.ymd),
      forHomework: (next?.extra?.homeworkId && listHomework(userId).find((h) => h.id === next.extra!.homeworkId)) || null,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, on, tick]);
}
