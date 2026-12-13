/**
 * Fin de l'accueil anti-burnout : matières, cours et préférences de l'élève, prêts pour l'appli.
 * Même format que l'ancien accueil (App.handleApplyExtractedSchedule et la reprise après connexion),
 * plus le rythme négocié (preferences.burnoutPlan) et sa méthode de pause.
 */
import type { BurnoutPlan, ClassSlot, StudyPreferences, StudySession, Subject } from '../../../types';
import { GRADE_LEVELS, STEM_SUBJECTS, type CurriculumGradeLevel, type StemSubjectId } from '../../../lib/curriculum/types';
import { getLmdAllowedSubjects, isLmdTrackGrade } from '../../../lib/curriculum/lmdTracks';
import { followsIvorianProgram } from '../../../lib/country';
import type { SchoolWeek } from './model';

export const PENDING_ONBOARDING_PAYLOAD_KEY = 'konan_pending_onboarding_payload';

export interface OnboardingPayload {
  subjects: Subject[];
  classSlots: ClassSlot[];
  preferences: StudyPreferences;
  studySessions: StudySession[];
  planTier: 'free';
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

/** Classe écrite dans l'emploi du temps (« Tle D », « 2nde C »…), pour la proposer d'office. */
export function detectGrade(text: string): CurriculumGradeLevel | null {
  const t = text.toLowerCase();
  const rules: Array<[RegExp, CurriculumGradeLevel]> = [
    [/\b(?:ta1|tle\s*a1|terminale\s*a1)\b/, 'terminale_a1'],
    [/\b(?:ta2|tle\s*a2|terminale\s*a2)\b/, 'terminale_a2'],
    [/\b(?:1a1|1re\s*a1|1ère\s*a1|premi[eè]re\s*a1)\b/, 'premiere_a1'],
    [/\b(?:1a2|1re\s*a2|1ère\s*a2|premi[eè]re\s*a2)\b/, 'premiere_a2'],
    [/\b(?:tle\s*c|terminale\s*c)\b/, 'terminale_c'],
    [/\b(?:tle\s*d|terminale\s*d)\b/, 'terminale_d'],
    [/\b(?:1c|1re\s*c|1ère\s*c|premi[eè]re\s*c)\b/, 'premiere_c'],
    [/\b(?:1d|1re\s*d|1ère\s*d|premi[eè]re\s*d)\b/, 'premiere_d'],
    [/\b(?:2c|2nde\s*c|seconde\s*c)\b/, 'seconde_c'],
    [/\b(?:2a|2nde\s*a|2de\s*a|seconde\s*a)\b/, 'seconde_a'],
  ];
  for (const [re, grade] of rules) if (re.test(t)) return grade;
  return null;
}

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
  plan: BurnoutPlan;
  studentName: string;
}): Promise<OnboardingPayload> {
  const { week, grade, country, plan, studentName } = args;
  const label = gradeLabel(grade);
  const rhythm = PACING_OF[plan.pauseStyle];
  const daily = Math.max(30, Math.min(240, plan.end - plan.start));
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
        preferences: { ...built.preferences, ...base, targetDailyStudyMinutes: daily, burnoutPlan: plan },
        studySessions: built.studySessions,
        planTier: 'free',
      };
    } catch (err) {
      // Le compte vient d'être créé : on n'échoue jamais ici (cours gardés, séances recalculées par l'appli)
      console.warn('[Accueil] Planning non construit :', (err as Error)?.message || err);
      return { subjects, classSlots: slots, preferences: { ...base, burnoutPlan: plan }, studySessions: [], planTier: 'free' };
    }
  }
  return { subjects, classSlots: [], preferences: { ...base, burnoutPlan: plan }, studySessions: [], planTier: 'free' };
}
