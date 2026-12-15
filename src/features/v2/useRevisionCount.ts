import { useEffect, useState } from 'react';
import type { CurriculumGradeLevel, StemSubjectId } from '../../lib/curriculum/types';
import { dueRevisionCount } from '../../lib/curriculum/dailyRevision';
import { QUEST_EVENT } from '../../lib/questTime';

/**
 * Nombre de questions « Révisions » à faire aujourd'hui (le même que la série qui s'ouvrira).
 * Recalculé à la fin d'une série ou d'une leçon (QUEST_EVENT), au retour dans l'appli, et quand `refreshKey` change.
 */
export function useRevisionCount(userId: string, grade: CurriculumGradeLevel | null, subjects: StemSubjectId[], refreshKey?: unknown): number {
  const [count, setCount] = useState(0);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const bump = () => setTick((n) => n + 1);
    window.addEventListener(QUEST_EVENT, bump);
    document.addEventListener('visibilitychange', bump);
    return () => {
      window.removeEventListener(QUEST_EVENT, bump);
      document.removeEventListener('visibilitychange', bump);
    };
  }, []);
  const key = subjects.join(',');
  useEffect(() => {
    if (!grade || !subjects.length) { setCount(0); return; }
    let alive = true;
    dueRevisionCount(userId, grade, subjects)
      .then((n) => { if (alive) setCount(n); })
      .catch(() => { /* hors ligne : on garde le dernier chiffre */ });
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, grade, key, tick, refreshKey]);
  return count;
}
