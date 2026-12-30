import React, { useState } from 'react';
import type { ClassSlot } from '../../types';
import { DAY_OPEN, dayLabel, hourLabel, LAST_CALL } from '../../lib/rendezvous';
import { hasSeenRdv, markRdvSeen, openRendezvous } from '../../lib/rendezvousStore';
import { BottomSheet } from '../v2/BottomSheet';
import { RendezvousPanel } from './RendezvousPanel';
import { RendezvousTabButton } from './RendezvousTabButton';
import { useRendezvous } from './useRendezvous';

/**
 * Le rendez-vous avec KONAN dans la barre du bas (fondateur, 2026-12-30 : la carte encombrait l'accueil).
 * La tête-cube de KONAN ; le jour d'un rendez-vous, son heure est écrite dessous, avec un point quand c'est l'heure.
 */
export const RendezvousTab: React.FC<{ userId: string; classSlots: ClassSlot[] }> = ({ userId, classSlots }) => {
  const rdv = useRendezvous(userId, classSlots, true);
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(() => hasSeenRdv(userId));
  if (!rdv) return <RendezvousTabButton />;

  const { now, next, running } = rdv;
  const openNow = now.minute >= DAY_OPEN && now.minute <= LAST_CALL;
  const today = next?.ymd === now.ymd ? next : null;
  const time = today && !running ? hourLabel(today.start) : undefined;
  const isTime = openNow && (running || today?.state === 'now' || today?.state === 'late');
  // Jamais ouvert : un point, pour que l'élève sache qu'il y a quelque chose de nouveau
  const fresh = !seen && !rdv.hasPlan;
  const said = running ? 'séance à reprendre' : next ? `${dayLabel(next.ymd, now.ymd)}, ${hourLabel(next.start)}` : '';

  return (
    <>
      <RendezvousTabButton time={time} dot={isTime || fresh} active={open} said={said} onClick={() => { if (!seen) { markRdvSeen(userId); setSeen(true); } setOpen(true); }} />
      {open && (
        <BottomSheet title="Rendez-vous avec KONAN" onClose={() => setOpen(false)}>
          <RendezvousPanel rdv={rdv} onOpen={(what) => { setOpen(false); openRendezvous(what); }} />
        </BottomSheet>
      )}
    </>
  );
};