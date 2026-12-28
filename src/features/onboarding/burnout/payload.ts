/**
 * Fin de l'accueil anti-burnout : matières, cours et préférences de l'élève, prêts pour l'appli.
 * Même format que l'ancien accueil (App.handleApplyExtractedSchedule et la reprise après connexion),
 * plus le rythme négocié (preferences.burnoutPlan) et sa méthode de pause.
 */
import type { BurnoutPlan, ClassSlot, StudyPreferences, StudySession, Subject } from '../../../types';
import { GRADE_LEVELS, STEM_SUBJECTS, type CurriculumGradeLevel, type StemSubjectId } from '../../../lib/curriculum/types';
import { getLmdAllowedSubjects, isLmdTrackGrade } from '../../../lib/curriculum/lmdTracks';
import { followsIvorianProgram } from '../../../lib/country';
import type { TrialAward } from '../../../lib/trialLesson';
import type { SchoolWeek } from './model';

export const PENDING_ONBOARDING_PAYLOAD_KEY = 'konan_pending_onboarding_payload';

export interface OnboardingPayload {
  subjects: Subject[];
  classSlots: ClassSlot[];
  preferences: StudyPreferences;
  studySessions: StudySession[];
  planTier: 'free';
  /** Leçon d'essai faite avant l'inscription : ses XP, comptés par l'appli à l'ouverture du compte */
  trialAward?: TrialAward;
}

export function gradeLabel(grade: CurriculumGradeLevel): string {
  return GRADE_LEVELS.find((g) => g.id === grade)?.label || 'Élève';
}

/**
 * Matières du programme de la classe (sans emploi du temps).
 * Série A : pas de Physique-Chimie ; Seconde : pas de Philosophie ; hors Côte d'Ivoire : pas d'Histoire-Géographie.
 */
export function subjectsForClass(grade: CurriculumGradeLevel, country: string): Subject[] {
  let ids: StemSubjectId[];
  if (isLmdTrackGrade(grade) || grade === 'superieur_lmd') {
    ids = getLmdAllowedSubjects(grade) || [];
  } else if (grade === 'superieur_bts') {
    ids = [];
  } else {
    const g = String(grade);
    const serieA = /_a\d?$/.test(g);
    ids = ['maths', 'francais'];
    if (!serieA) ids.push('physique_chimie');
    ids.push('svt');
    if (followsIvorianProgram(country)) ids.push('histoire_geo');
    if (!g.startsWith('seconde') && g !== '3eme') ids.push('philosophie');
  }
  return ids.map((id, i) => {
    const meta = STEM_SUBJECTS[id];
    const isMain = id === 'maths' || (id === 'physique_chimie' && !String(grade).includes('_a'));
    return {
      id: `class-${id}`,
      name: meta?.name || id,
      code: (meta?.name || id).slice(0, 4).toUpperCase(),
      color: meta?.color || ['#2563EB', '#7C3AED', '#16A34A', '#DC2626', '#B45309', '#4F46E5'][i % 6],
      coefficient: isMain ? 4 : 2,
      difficulty: 3,
      targetGrade: 14,
    };
  });
}

/** Matières et cours de la semaine (photo : ceux lus sur l'emploi du temps ; sinon : programme de la classe). */
export function weekSubjects(week: SchoolWeek | null, grade: CurriculumGradeLevel, country: string): { subjects: Subject[]; slots: ClassSlot[] } {
  if (week?.mode === 'photo' && week.schedule.subjects.length) {
    const subjects: Subject[] = week.schedule.subjects.map((s) => ({
      id: s.id, name: s.name, code: s.code, color: s.color, coefficient: s.coefficient,
      difficulty: s.difficulty, targetGrade: s.targetGrade, examDate: s.examDate, topics: s.topics,
    }));
    const slots: ClassSlot[] = week.schedule.slots.map((s) => ({
      id: s.id, subjectId: s.subjectId, dayOfWeek: s.dayOfWeek, startTime: s.startTime, endTime: s.endTime,
      type: s.type, room: s.room, professor: s.professor,
    }));
    return { subjects, slots };
  }
  return { subjects: subjectsForClass(grade, country), slots: [] };
}

/** Élève qui n'a pas réglé son rythme du soir : une heure par jour, 25/5 (il le change quand il veut). */
const DEFAULT_DAILY_MINUTES = 60;

const PACING_OF: Record<BurnoutPlan['pauseStyle'], { focus: number; pause: number }> = {
  pomodoro_25_5: { focus: 25, pause: 5 },
  blocks_50_10: { focus: 50, pause: 10 },
  // Pas de méthode acceptée : l'appli garde son rythme automatique (25/5)
  marathon: { focus: 25, pause: 5 },
  when_tired: { focus: 25, pause: 5 },
};

/** Données finales, au moment de l'inscription (le planificateur n'est chargé qu'ici). */
export async function buildOnboardingPayload(args: {
  week: SchoolWeek | null;
  grade: CurriculumGradeLevel;
  country: string;
  /** null : l'élève a créé son compte sans régler ses soirées */
  plan: BurnoutPlan | null;
  studentName: string;
}): Promise<OnboardingPayload> {
  const { week, grade, country, plan, studentName } = args;
  const label = gradeLabel(grade);
  const rhythm = PACING_OF[plan?.pauseStyle ?? 'pomodoro_25_5'];
  const daily = plan ? Math.max(30, Math.min(240, plan.end - plan.start)) : DEFAULT_DAILY_MINUTES;
  const base: StudyPreferences = {
    studentName,
    academicLevel: label,
    gradeLevel: grade,
    country,
    targetDailyStudyMinutes: daily,
    chronotype: 'evening',
    pacing: 'pomodoro',
    combinedPacings: ['pomodoro'],
    focusBlockDuration: rhythm.focus,
    breakBlockDuration: rhythm.pause,
    weekendStudyEnabled: true,
    maxSessionsPerDay: 4,
    blockedSlots: [],
    ...(plan ? { burnoutPlan: plan } : {}),
  };

  const { subjects, slots } = weekSubjects(week, grade, country);
  if (week?.mode === 'photo' && slots.length) {
    try {
      const { buildStateFromExtractedSchedule } = await import('../../../services/aiAcademicAnalyzer');
      const built = buildStateFromExtractedSchedule(
        { ...week.schedule, academicTrack: label, gradeLevel: grade },
        studentName, 'evening', 'pomodoro', ['pomodoro'], 'free',
      );
      return {
        subjects: built.subjects,
        classSlots: built.classSlots,
        preferences: { ...built.preferences, ...base, targetDailyStudyMinutes: daily },
        studySessions: built.studySessions,
        planTier: 'free',
      };
    } catch (err) {
      // Le compte vient d'être créé : on n'échoue jamais ici (cours gardés, séances recalculées par l'appli)
      console.warn('[Accueil] Planning non construit :', (err as Error)?.message || err);
      return { subjects, classSlots: slots, preferences: base, studySessions: [], planTier: 'free' };
    }
  }
  return { subjects, classSlots: [], preferences: base, studySessions: [], planTier: 'free' };
}
