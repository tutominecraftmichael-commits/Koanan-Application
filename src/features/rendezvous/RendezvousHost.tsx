import React, { useEffect, useState } from 'react';
import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import { clearWaitingOpen, RDV_OPEN_EVENT, waitingOpen, type RdvOpen } from '../../lib/rendezvousStore';
import { useSubjectCards } from '../v2/useSubjectCards';
import { RendezvousSession, type RendezvousSessionProps } from './RendezvousSession';
import { RendezvousSetup } from './RendezvousSetup';

type Props = Omit<RendezvousSessionProps, 'grade' | 'cards' | 'refresh' | 'onClose'> & {
  grade: CurriculumGradeLevel | null;
  /** Une mini-leçon est ouverte : la séance s'efface et reprend au retour. */
  inLesson: boolean;
  /** La séance est à l'écran : pas de coffres, de ligue ni d'autres fenêtres par-dessus. */
  onOpenChange: (open: boolean) => void;
};

/** Les écrans des rendez-vous avec KONAN, ouverts depuis la carte de l'accueil ou une notification (RDV_OPEN_EVENT). */
export const RendezvousHost: React.FC<Props> = ({ grade, inLesson, onOpenChange, ...rest }) => {
  const { cards, refresh } = useSubjectCards(rest.userId, grade);
  const [open, setOpen] = useState<RdvOpen | null>(waitingOpen);

  useEffect(() => {
    if (waitingOpen() === 'seance') onOpenChange(true);
    clearWaitingOpen();
    const onRequest = (e: Event) => {
      clearWaitingOpen();
      const what = (e as CustomEvent).detail === 'reglage' ? 'reglage' : 'seance';
      setOpen(what);
      if (what === 'seance') onOpenChange(true);
    };
    window.addEventListener(RDV_OPEN_EVENT, onRequest);
    return () => window.removeEventListener(RDV_OPEN_EVENT, onRequest);
  }, [onOpenChange]);

  const close = () => { setOpen(null); onOpenChange(false); };

  if (!open || inLesson) return null;
  if (open === 'reglage') return <RendezvousSetup userId={rest.userId} classSlots={rest.classSlots} onClose={close} />;
  if (!grade || !cards?.length) return null;
  return <RendezvousSession {...rest} grade={grade} cards={cards} refresh={() => { void refresh(); }} onClose={close} />;
};
