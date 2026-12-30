import React, { useEffect, useState } from 'react';
import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import { clearWaitingOpen, RDV_OPEN_EVENT, waitingOpen, type RdvOpen } from '../../lib/rendezvousStore';
import { useSubjectCards } from '../v2/useSubjectCards';
import { loadSimpleFor } from '../../data/rdvSimple';
import { RdvScene } from './parts';
import { RendezvousSession, type RendezvousSessionProps } from './RendezvousSession';
import { RendezvousSetup } from './RendezvousSetup';

type Props = Omit<RendezvousSessionProps, 'grade' | 'cards' | 'refresh' | 'onClose'> & {
  grade: CurriculumGradeLevel | null;
  /** Une mini-leçon est ouverte : la séance s'efface et reprend au retour. */
  inLesson: boolean;
  /** La séance est à l'écran : pas de coffres, de ligue ni d'autres fenêtres par-dessus. */
  onOpenChange: (open: boolean) => void;
};

/** Les écrans des rendez-vous avec KONAN, ouverts depuis la barre du bas ou une notification (RDV_OPEN_EVENT). */
export const RendezvousHost: React.FC<Props> = ({ grade, inLesson, onOpenChange, ...rest }) => {
  const { cards, refresh } = useSubjectCards(rest.userId, grade);
  const [open, setOpen] = useState<RdvOpen | null>(waitingOpen);
  /** Classe dont les cours sont chargés (les cartes gardées sur le téléphone s'affichent avant eux). */
  const [ready, setReady] = useState<CurriculumGradeLevel | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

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

  // Une séance lit le vrai texte des leçons : elle attend que les cours de la classe soient là
  const wanted = open === 'seance' && !inLesson ? grade : null;
  useEffect(() => {
    if (!wanted) return;
    let alive = true;
    void (async () => {
      try {
        const [{ loadCurriculumFor }, { subjectIdsToLoad }] = await Promise.all([
          import('../../lib/curriculum/curriculumRegistry'),
          import('../../lib/curriculum/mastery'),
        ]);
        // Les explications « en simple » en même temps (sans elles, la séance a lieu quand même)
        await Promise.all([loadCurriculumFor(wanted, subjectIdsToLoad(wanted)), loadSimpleFor(wanted).catch(() => {})]);
        if (alive) { setReady(wanted); setFailed(false); }
      } catch {
        if (alive) setFailed(true);
      }
    })();
    return () => { alive = false; };
  }, [wanted, attempt]);

  const close = () => { setOpen(null); onOpenChange(false); };

  if (!open || inLesson) return null;
  if (open === 'reglage') return <RendezvousSetup userId={rest.userId} classSlots={rest.classSlots} onClose={close} />;
  if (!grade || (cards && !cards.length)) {
    return (
      <RdvScene
        id="sans-cours"
        pose="notes"
        onClose={close}
        say={grade ? 'Les cours de ta classe arrivent bientôt.' : 'Dis-moi d’abord dans quelle classe tu es.'}
        detail={grade ? 'Dès qu’ils sont là, on se voit.' : 'Tu la choisis dans ton profil. Après, on travaille ensemble.'}
        footer={<button type="button" onClick={close} className="k-btn">D’accord</button>}
      />
    );
  }
  if (!cards || ready !== grade) {
    return failed ? (
      <RdvScene
        id="hors-ligne"
        pose="whoa"
        onClose={close}
        say="La connexion est trop faible."
        detail="Je n’arrive pas à ouvrir tes cours. Réessaie dans un instant."
        footer={<button type="button" onClick={() => { setFailed(false); setAttempt((n) => n + 1); }} className="k-btn">Réessayer</button>}
      />
    ) : (
      <RdvScene id="prepare" pose="notes" onClose={close} say="Une seconde, je prépare mes affaires.">
        <div className="space-y-3" aria-hidden="true">
          {[64, 64, 64].map((h, i) => <span key={i} className="block animate-pulse rounded-2xl bg-slate-200/70 dark:bg-white/10" style={{ height: h }} />)}
        </div>
      </RdvScene>
    );
  }
  return <RendezvousSession {...rest} grade={grade} cards={cards} refresh={() => { void refresh(); }} onClose={close} />;
};
