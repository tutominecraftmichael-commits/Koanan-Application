import { useCallback, useEffect, useState } from 'react';
import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import type { SubjectCardModel } from '../../lib/curriculum/mastery';
import { CANDLE_EVENT } from '../../lib/candle';

const LAST_SUBJECT_KEY = 'konan_v2_last_subject';

export function rememberLastSubject(key: string): void {
  try { localStorage.setItem(LAST_SUBJECT_KEY, key); } catch { /* stockage indisponible */ }
}
export function readLastSubject(): string | null {
  try { return localStorage.getItem(LAST_SUBJECT_KEY); } catch { return null; }
}

/**
 * Cartes des matières de la classe, avec leur maîtrise.
 * Charge les cours de la classe (une fois) et la progression du compte, puis recalcule
 * à chaque retour sur l'appli et après chaque mini-leçon.
 */
export function useSubjectCards(userId: string, grade: CurriculumGradeLevel | null) {
  const [cards, setCards] = useState<SubjectCardModel[] | null>(null);
  const [failed, setFailed] = useState(false);

  const compute = useCallback(async () => {
    if (!grade) { setCards([]); return; }
    try {
      const [{ loadCurriculumFor }, mastery] = await Promise.all([
        import('../../lib/curriculum/curriculumRegistry'),
        import('../../lib/curriculum/mastery'),
      ]);
      await loadCurriculumFor(grade, mastery.subjectIdsToLoad(grade));
      setCards(mastery.buildAllSubjectCards(userId, grade));
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }, [grade, userId]);

  useEffect(() => {
    let alive = true;
    (async () => {
      // Progression du compte (autre téléphone) : 3,5 s au plus, puis on affiche quoi qu'il arrive
      try {
        const sync = await import('../../lib/curriculum/learningCloudSync');
        sync.startLearningSync();
        await sync.pullLearning(userId).catch(() => {});
      } catch { /* hors ligne : progression de ce téléphone */ }
      if (alive) await compute();
    })();
    const onVisible = () => { if (document.visibilityState === 'visible') compute(); };
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener(CANDLE_EVENT, compute as EventListener);
    return () => {
      alive = false;
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener(CANDLE_EVENT, compute as EventListener);
    };
  }, [compute, userId]);

  return { cards, failed, refresh: compute };
}
