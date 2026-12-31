import React, { useEffect, useState } from 'react';
import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import type { ReviewEntry } from '../../lib/curriculum/reviewMemory';
import { buildDailyRevision, recordRevisionAnswer, type RevisionQuestion } from '../../lib/curriculum/dailyRevision';
import { EVENING_EVENT } from '../../lib/eveningProgramme';
import { QUEST_EVENT } from '../../lib/questTime';
import { UnlockTestView } from './UnlockTestView';
import { useSubjectCards } from './useSubjectCards';

interface Props {
  userId: string;
  grade: CurriculumGradeLevel | null;
  onToast?: (message: string, tone?: import('../../lib/notice').NoticeTone) => void;
}

/**
 * « Révisions » (src/lib/curriculum/dailyRevision.ts), ouvertes depuis n'importe quel écran par l'événement
 * EVENING_EVENT : tuile « Révisions » de Mes matières, ligne « Révisions » du programme du jour.
 * (Fondateur 2026-12-26 : plus d'entraînement imposé ni de leçon refusée le soir.)
 */
export const EveningPracticeHost: React.FC<Props> = ({ userId, grade, onToast }) => {
  const { cards } = useSubjectCards(userId, grade);
  const [run, setRun] = useState<RevisionQuestion[] | null>(null);
  const [busy, setBusy] = useState(false);

  const openRevision = async () => {
    if (!grade || !cards || busy) return;
    setBusy(true);
    const subjects = [...new Set(cards.map((c) => c.subjectId))];
    const titleOf = (e: ReviewEntry) => (cards.find((c) => c.subjectId === e.subject && c.tracks.some((t) => t.volet === e.subCategory))
      || cards.find((c) => c.subjectId === e.subject))?.title || '';
    try {
      const questions = await buildDailyRevision(userId, grade, subjects, titleOf);
      if (!questions.length) onToast?.('Rien à réviser pour l’instant. Les questions de tes leçons reviendront ici au bon moment.', 'info');
      else setRun(questions);
    } catch {
      onToast?.('Connexion trop faible pour charger tes questions. Réessaie dans un instant.', 'info');
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    const onRequest = () => { void openRevision(); };
    window.addEventListener(EVENING_EVENT, onRequest);
    return () => window.removeEventListener(EVENING_EVENT, onRequest);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cards, grade, userId, busy]);

  if (!run) return null;
  return (
    <UnlockTestView
      variant="revision"
      color="#2563EB"
      test={{ targetChapterId: '', targetNumber: 0, targetTitle: 'Révisions', covered: [], questions: run.map((q) => q.exercise), passMark: Math.ceil(run.length * 0.6) }}
      questionLabels={run.map((q) => q.label)}
      onAnswer={(i, correct, picked) => { const q = run[i]; if (q) recordRevisionAnswer(userId, q, correct, picked); }}
      onClose={() => {
        setRun(null);
        try { window.dispatchEvent(new Event(QUEST_EVENT)); } catch { /* pas de fenêtre */ }
      }}
    />
  );
};
