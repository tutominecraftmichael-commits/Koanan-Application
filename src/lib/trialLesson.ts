/**
 * Leçon d'essai avant l'inscription (fondateur, 2026-12-28 : « apprendre d'abord, le compte après »).
 * L'élève n'a pas encore de compte : sa leçon est rangée sur ce téléphone sous un nom à part (TRIAL_UID), puis
 * recopiée dans son compte dès qu'il le crée (leçon faite, score, questions ratées, bougie, XP).
 */
import type { CurriculumGradeLevel, StemSubCategory, StemSubjectId } from './curriculum/types';
import { adoptFinishedPoint, placeAtPoint } from './curriculum/studentProgressService';
import { getReviewMap, replaceReviewMap } from './curriculum/reviewMemory';
import { loadCurriculumFor } from './curriculum/curriculumRegistry';
import { markPointDoneToday, recordCandleActivity } from './candle';
import { recordPlanLesson } from './studyOrganizer';
import { addQuestLesson } from './questTime';
import { subjectCardKey } from './studyChrono';

export const TRIAL_UID = 'essai_visiteur';

/** Mini-leçon d'essai terminée. */
export interface TrialResult {
  grade: CurriculumGradeLevel;
  subjectId: StemSubjectId;
  volet: StemSubCategory;
  pointId: string;
  title: string;
  firstTry: number;
  total: number;
  seconds: number;
  /** XP affichés à la fin de la leçon */
  xp: number;
}

/** Même forme que awardMiniLesson (gamification.ts) : les XP sont comptés par l'appli à l'ouverture du compte. */
export interface TrialAward {
  subjectKey: string;
  pointId: string;
  total: number;
  firstTry: number;
  seconds: number;
  inSession: false;
  multiplier: number;
  firstTimeToday: boolean;
}

/** Efface un essai précédent sur ce téléphone (chaque essai repart de zéro). */
export function clearTrial(): void {
  try {
    for (const key of Object.keys(localStorage)) if (key.endsWith(TRIAL_UID)) localStorage.removeItem(key);
  } catch { /* stockage indisponible */ }
}

/** Charge les cours de la matière et place le visiteur sur la mini-leçon. false : cours introuvables (réseau). */
export async function prepareTrial(grade: CurriculumGradeLevel, subjectId: StemSubjectId, volet: StemSubCategory, pointId: string): Promise<boolean> {
  clearTrial();
  try {
    await loadCurriculumFor(grade, [subjectId]);
    return placeAtPoint(TRIAL_UID, subjectId, grade, volet, pointId);
  } catch {
    return false;
  }
}

/** Compte créé : la leçon d'essai devient celle de l'élève. Renvoie les XP à compter, ou null si rien à garder. */
export function adoptTrial(uid: string, trial: TrialResult): TrialAward | null {
  if (!uid || !adoptFinishedPoint(TRIAL_UID, uid, trial.subjectId, trial.grade, trial.volet, trial.pointId)) return null;
  // Questions répondues : les ratées reviendront dans ses révisions
  replaceReviewMap(uid, { ...getReviewMap(TRIAL_UID), ...getReviewMap(uid) });
  const key = subjectCardKey(trial.subjectId, trial.volet);
  const { after } = recordCandleActivity(uid, key, true);
  const firstTimeToday = markPointDoneToday(uid, trial.pointId);
  recordPlanLesson(uid, key, trial.pointId);
  if (trial.total >= 2) addQuestLesson(uid, key);
  // L'accueil s'ouvre sur cette matière
  try {
    localStorage.setItem('konan_v2_last_subject', key);
    const volets = JSON.parse(localStorage.getItem('konan_v2_last_volet') || '{}') || {};
    localStorage.setItem('konan_v2_last_volet', JSON.stringify({ ...volets, [key]: trial.volet }));
  } catch { /* stockage indisponible */ }
  clearTrial();
  return {
    subjectKey: key,
    pointId: trial.pointId,
    total: trial.total,
    firstTry: trial.firstTry,
    seconds: trial.seconds,
    inSession: false,
    multiplier: Math.max(1, after),
    firstTimeToday,
  };
}
