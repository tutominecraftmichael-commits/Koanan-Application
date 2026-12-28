/**
 * Leçon d'essai avant l'inscription (fondateur, 2026-12-28) : la vraie mini-leçon, dans le vrai lecteur de l'appli.
 * Le lecteur et les cours de la matière ne sont téléchargés qu'ici (pas à l'ouverture de la page d'accueil).
 */
import React, { Suspense, useEffect, useRef, useState } from 'react';
import { WifiOff } from 'lucide-react';
import { lazyView } from '../../../components/common/ViewLoader';
import { LessonLoading } from '../../tutor/lessonUi';
import { miniLessonXp } from '../../../lib/gamification/gamification';
import { recordCandleActivity } from '../../../lib/candle';
import { subjectCardKey } from '../../../lib/studyChrono';
import { prepareTrial, TRIAL_UID, type TrialResult } from '../../../lib/trialLesson';
import type { CurriculumGradeLevel } from '../../../lib/curriculum/types';
import type { TrialTopic } from './trialTopics';

const InteractiveTutorView = lazyView(() => import('../../tutor/InteractiveTutorView').then((m) => m.InteractiveTutorView));

export const TrialLesson: React.FC<{
  grade: CurriculumGradeLevel;
  topic: TrialTopic;
  /** L'élève quitte la leçon : retour au choix du sujet */
  onExit: () => void;
  onDone: (result: TrialResult) => void;
}> = ({ grade, topic, onExit, onDone }) => {
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading');
  const [attempt, setAttempt] = useState(0);
  const result = useRef<TrialResult | null>(null);

  useEffect(() => {
    let alive = true;
    prepareTrial(grade, topic.subjectId, topic.volet, topic.pointId).then((ok) => { if (alive) setState(ok ? 'ready' : 'failed'); });
    return () => { alive = false; };
  }, [grade, topic, attempt]);

  if (state === 'failed') {
    return (
      <div className="mx-auto flex min-h-[100dvh] max-w-sm flex-col items-center justify-center px-5 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 dark:bg-amber-400/15 dark:text-amber-200"><WifiOff className="h-7 w-7" aria-hidden="true" /></span>
        <h1 className="mt-4 font-display text-[22px] font-black text-slate-900 dark:text-white">La leçon n’a pas pu se charger</h1>
        <p className="mt-2 text-[15px] leading-snug text-slate-600 dark:text-slate-300">Vérifie ta connexion Internet, puis réessaie.</p>
        <button type="button" onClick={() => { setState('loading'); setAttempt((n) => n + 1); }} className="k-btn mt-6">Réessayer</button>
        <button type="button" onClick={onExit} className="mt-3 min-h-11 px-3 text-[14.5px] font-semibold text-blue-600 dark:text-blue-300 cursor-pointer">Retour</button>
      </div>
    );
  }
  if (state === 'loading') return <LessonLoading />;

  return (
    <Suspense fallback={<LessonLoading />}>
      <InteractiveTutorView
        trial
        userId={TRIAL_UID}
        subjectTitle={topic.subject}
        gradeLevel={grade}
        stemSubjectId={topic.subjectId}
        durationMinutes={25}
        focusPointId={topic.pointId}
        focusSubCategory={topic.volet}
        onExit={onExit}
        onMiniLessonCompleted={(pointId, stats) => {
          // Même calcul que dans l'appli : c'est ce qui sera compté à la création du compte (lib/trialLesson.ts)
          recordCandleActivity(TRIAL_UID, subjectCardKey(topic.subjectId, topic.volet));
          const xp = miniLessonXp({ total: stats.total, firstTry: stats.firstTry, inSession: false, multiplier: 1, firstTimeToday: true });
          result.current = {
            grade, subjectId: topic.subjectId, volet: topic.volet, pointId, title: topic.label,
            firstTry: stats.firstTry, total: stats.total, seconds: stats.seconds, xp: xp.gained,
          };
          return xp;
        }}
        onSessionCompleted={() => { if (result.current) onDone(result.current); else onExit(); }}
      />
    </Suspense>
  );
};
