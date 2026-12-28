/**
 * RÈGLES DE PRÉPARATION AUX DEVOIRS ET EXAMENS (2nde A, 2nde C, Tle A1 et Tle A2 pour l'instant)
 *
 * Pour chaque jour avant l'épreuve (J-n), KONAN choisit le type de séance :
 *  - cycle de 3 jours : 2 jours de séries de 30 questions, puis 1 jour de sujet complet de 2 h.
 *      J-7, J-6 : QCM ; J-5 : sujet ; J-4, J-3 : QCM ; J-2 : sujet ; J-1 : QCM.
 *      Plus tôt : J-14 sujet ; J-13, J-12 QCM ; J-11 sujet ; J-10, J-9 QCM ; J-8 sujet.
 *      (sujet les jours J-14, J-11, J-8, J-5, J-2 ; QCM tous les autres jours) ;
 *  - jour J : pas de séance de préparation (l'élève compose) ;
 *  - matière sans cours dans l'appli : « chronomètre classique » de 75 min tous les jours (révision sur le cahier) ;
 *  - matière avec cours mais sans modèle de sujet (ex. Philosophie) : séries de 30 questions.
 * Fichier sans dépendance lourde : utilisé par le planificateur (paquet principal).
 */
import type { ExamPrepMode, Subject } from '../../types';
import { matchSubjectToStemCurriculum, tryResolveGradeLevel } from '../curriculum/curriculumMatcher';
import { deLabel } from '../frenchText';
import { LMD_SUBJECT_IDS } from '../curriculum/types';

/**
 * Classes où la préparation aux devoirs et examens est ouverte (cours, séries de 30 QCM et sujets complets 2 h).
 */
export const EXAM_PREP_GRADES = [
  'seconde_a',
  'seconde_c',
  'premiere_a', // ancien identifiant « 1ère A » sans numéro (= 1re A1)
  'premiere_a1',
  'premiere_a2',
  'premiere_c',
  'premiere_d',
  'terminale_a1',
  'terminale_a2',
  'terminale_a',
  'terminale_c',
  'terminale_d',
  'lmd_entd_l1',
  'lmd_entd_l2',
  'lmd_srit_l1',
  'lmd_srit_l2',
] as const;

/**
 * Matières qui ont un modèle de sujet de 2 h (api/_examTemplates.js + api/_examTemplatesLmd.js).
 */
export const SUJET_TEMPLATE_SUBJECTS = [
  'maths',
  'physique_chimie',
  'svt',
  'histoire_geo',
  'francais',
  'philosophie',
  // Sociologie du droit (RD Congo) : pas encore de modèle de sujet
  ...LMD_SUBJECT_IDS.filter((id) => id !== 'lmd_sociologie_droit'),
] as const;

/** Matières littéraires : le sujet s'affiche en texte simple (sans moteur de formules), lignes numérotées. */
export const LITERARY_EXAM_SUBJECTS = [
  'francais',
  'histoire_geo',
  'philosophie',
  'lmd_tef',
  'lmd_ecriture_creative',
  'lmd_intro_droit',
  'lmd_anglais',
  'lmd_droit_penal_affaires',
] as const;

/** Fenêtre de préparation : KONAN prépare l'épreuve à partir de J-14. */
export const EXAM_PREP_HORIZON_DAYS = 14;

export const EXAM_PREP_DURATIONS: Record<ExamPrepMode, number> = {
  qcm30: 45,
  sujet2h: 120,
  chrono75: 75,
};

export const QCM_SERIES_LENGTH = 30;

/** La classe de l'élève (« 2nde C », « seconde_c »…) a-t-elle la préparation aux devoirs ? */
export function isExamPrepGrade(rawGrade?: string | null): boolean {
  const grade = tryResolveGradeLevel(rawGrade || undefined);
  return Boolean(grade && (EXAM_PREP_GRADES as readonly string[]).includes(grade));
}

/** Classes de Terminale : dates d'examens et séries de 30 QCM ouvertes en Gratuit (0 coût IA). */
export function isTerminaleExamGrade(rawGrade?: string | null): boolean {
  const grade = tryResolveGradeLevel(rawGrade || undefined);
  return Boolean(grade && grade.startsWith('terminale_'));
}

/**
 * Semestre indiqué à la fin du nom de la matière (LMD) : « Microéconomie 2 », « Comptabilité générale II »,
 * « Macroéconomie S2 », « Anglais semestre 1 » → 2 / 2 / 2 / 1. Sans indication : null.
 */
export function semesterFromSubjectName(name?: string | null): 1 | 2 | null {
  const n = String(name || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
  const m = /(?:^| )(?:semestre |sem |s)?(1|2|i|ii)$/.exec(n);
  if (!m) return null;
  return m[1] === '2' || m[1] === 'ii' ? 2 : 1;
}

export function hasSujetTemplate(subjectKey?: string | null): boolean {
  return Boolean(subjectKey && (SUJET_TEMPLATE_SUBJECTS as readonly string[]).includes(subjectKey));
}

/** La matière a-t-elle des chapitres choisis (donc du cours et des QCM dans l'appli) ? */
export function subjectHasExamCourse(subject: Pick<Subject, 'examChapterIds'>): boolean {
  return Array.isArray(subject.examChapterIds) && subject.examChapterIds.length > 0;
}

/**
 * Type de séance pour un jour donné, ou null si aucune préparation ce jour-là
 * (épreuve passée, jour J, ou trop loin).
 */
/**
 * Matière du programme d'un devoir : celle enregistrée avec les chapitres, sinon celle reconnue d'après le nom
 * de la matière. (Sans ce repli, une matière enregistrée sans sa clé n'avait jamais de sujet de 2 h.)
 */
export function examSubjectKeyOf(subject: Pick<Subject, 'examSubjectKey'> & { name?: string }): string | undefined {
  if (subject.examSubjectKey) return subject.examSubjectKey;
  if (!subject.name) return undefined;
  const direct = matchSubjectToStemCurriculum(subject.name);
  if (direct.isStemSubject && direct.stemSubjectId) return direct.stemSubjectId;
  const lmdEntd = matchSubjectToStemCurriculum(subject.name, 'lmd_entd_l1');
  if (lmdEntd.isStemSubject && lmdEntd.stemSubjectId) return lmdEntd.stemSubjectId;
  const lmdEntd2 = matchSubjectToStemCurriculum(subject.name, 'lmd_entd_l2');
  if (lmdEntd2.isStemSubject && lmdEntd2.stemSubjectId) return lmdEntd2.stemSubjectId;
  const lmdSrit = matchSubjectToStemCurriculum(subject.name, 'lmd_srit_l1');
  if (lmdSrit.isStemSubject && lmdSrit.stemSubjectId) return lmdSrit.stemSubjectId;
  const lmdSrit2 = matchSubjectToStemCurriculum(subject.name, 'lmd_srit_l2');
  return lmdSrit2.isStemSubject ? lmdSrit2.stemSubjectId : undefined;
}

export function examPrepModeFor(
  daysToExam: number | null,
  subject: Pick<Subject, 'examChapterIds' | 'examSubjectKey'> & { name?: string },
): ExamPrepMode | null {
  if (daysToExam === null || daysToExam < 1 || daysToExam > EXAM_PREP_HORIZON_DAYS) return null;
  if (!subjectHasExamCourse(subject)) return 'chrono75';
  const canSujet = hasSujetTemplate(examSubjectKeyOf(subject));
  if (!canSujet) return 'qcm30';
  // Cycle QCM, QCM, sujet : J-7 et J-6 QCM, J-5 sujet, J-4 et J-3 QCM, J-2 sujet, J-1 QCM
  return daysToExam % 3 === 2 ? 'sujet2h' : 'qcm30';
}

export function examPrepLabel(mode: ExamPrepMode): string {
  if (mode === 'qcm30') return '30 questions de devoir';
  if (mode === 'sujet2h') return 'Sujet complet (2 h)';
  return 'Révision chronométrée (75 min)';
}

/** Titre, description et objectifs de la séance affichés dans le planning. */
export function examPrepSessionText(
  mode: ExamPrepMode,
  subjectName: string,
  examLabel: string,
  daysToExam: number,
): { title: string; description: string; objectives: string[] } {
  const when = daysToExam === 1 ? 'demain' : `dans ${daysToExam} jours`;
  if (mode === 'qcm30') {
    return {
      title: `${examLabel} ${when} : 30 questions ${deLabel(subjectName)}`,
      description: `Série de 30 questions sur les chapitres de ton ${examLabel.toLowerCase()}. Repère : 45 min, mais tu vas jusqu'à la 30e question.`,
      objectives: [
        'Répondre aux 30 questions sans regarder le cours',
        'Revoir les questions ratées les jours précédents (KONAN te les repose)',
        'Comprendre chaque erreur avant de passer à la suivante',
      ],
    };
  }
  if (mode === 'sujet2h') {
    return {
      title: `${examLabel} ${when} : sujet complet ${deLabel(subjectName)} (2 h)`,
      description: `Sujet complet noté sur 20, à traiter sur une copie en 2 h. Prends ensuite ta copie en photo : KONAN la corrige et te donne ta note sur 20.`,
      objectives: [
        'Traiter le sujet sur une feuille de copie, comme le jour J',
        'Respecter les 2 h (tu peux rendre plus tôt)',
        'Photographier ta copie pour la correction et la note sur 20',
      ],
    };
  }
  return {
    title: `${examLabel} ${when} : révision ${deLabel(subjectName)} (75 min)`,
    description: `Pas encore de cours ${subjectName} dans KONAN : révise sur ton cahier pendant 75 minutes, puis valide la séance.`,
    objectives: [
      'Relire le cours et refaire les exercices du cahier',
      'Faire une fiche des points à connaître pour le jour J',
      'Valider la séance à la fin du chronomètre',
    ],
  };
}

/**
 * Formate une durée exacte en secondes en français naturel et soigné.
 * Exemples :
 * - 45 -> "45 secondes"
 * - 60 -> "1 minute"
 * - 72 -> "1 minute et 12 secondes"
 * - 1475 -> "24 minutes et 35 secondes"
 * - 3600 -> "1 heure"
 * - 3665 -> "1 heure, 1 minute et 5 secondes"
 */
export function formatExactDurationFrench(totalSeconds: number): string {
  const sec = Math.max(0, Math.round(totalSeconds));
  if (sec === 0) return '0 seconde';

  const hours = Math.floor(sec / 3600);
  const minutes = Math.floor((sec % 3600) / 60);
  const seconds = sec % 60;

  const parts: string[] = [];
  if (hours > 0) {
    parts.push(`${hours} heure${hours > 1 ? 's' : ''}`);
  }
  if (minutes > 0) {
    parts.push(`${minutes} minute${minutes > 1 ? 's' : ''}`);
  }
  if (seconds > 0 || parts.length === 0) {
    parts.push(`${seconds} seconde${seconds > 1 ? 's' : ''}`);
  }

  if (parts.length === 0) return '0 seconde';
  if (parts.length === 1) return parts[0];
  if (parts.length === 2) return `${parts[0]} et ${parts[1]}`;
  return `${parts[0]}, ${parts[1]} et ${parts[2]}`;
}

