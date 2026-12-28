export type DayOfWeek = 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0 = Lundi, 1 = Mardi, ... 6 = Dimanche

export const DAYS_OF_WEEK = [
  { id: 0, label: 'Lundi', short: 'Lun' },
  { id: 1, label: 'Mardi', short: 'Mar' },
  { id: 2, label: 'Mercredi', short: 'Mer' },
  { id: 3, label: 'Jeudi', short: 'Jeu' },
  { id: 4, label: 'Vendredi', short: 'Ven' },
  { id: 5, label: 'Samedi', short: 'Sam' },
  { id: 6, label: 'Dimanche', short: 'Dim' },
] as const;

export type CourseType = 'lecture' | 'tutorial' | 'lab' | 'exam' | 'project' | 'other';

export const COURSE_TYPE_LABELS: Record<CourseType, { label: string; badge: string }> = {
  lecture: { label: 'Cours Magistral (CM)', badge: 'CM' },
  tutorial: { label: 'Travaux Dirigés (TD)', badge: 'TD' },
  lab: { label: 'Travaux Pratiques (TP)', badge: 'TP' },
  exam: { label: 'Partiel / Examen', badge: 'EXAM' },
  project: { label: 'Projet de groupe', badge: 'PROJET' },
  other: { label: 'Autre engagement', badge: 'AUTRE' },
};

export type EvaluationType = 'examen' | 'devoir' | 'rattrapage';

export interface Subject {
  id: string;
  name: string;
  code?: string;
  color: string;
  coefficient: number; // 1 to 10
  difficulty: 1 | 2 | 3 | 4 | 5; // 1 = très facile, 5 = très complexe
  targetGrade: number; // e.g. 16/20
  currentGrade?: number;
  examDate?: string; // YYYY-MM-DD
  examType?: EvaluationType; // Examen final vs Devoir Surveillé (DS) vs Rattrapage
  examTime?: string; // e.g. "08:30"
  /** Chapitres du cours KONAN choisis pour ce devoir/examen (vide = matière sans cours : chronomètre 75 min). */
  examChapterIds?: string[];
  /** Matière du programme reconnue au moment du choix des chapitres (maths, physique_chimie, svt…). */
  examSubjectKey?: string;
  topics?: string[];
}

/**
 * Séance de préparation à un devoir/examen :
 *  - qcm30   : 30 questions des chapitres choisis (repère de 45 min, jamais bloquant) ;
 *  - sujet2h : sujet complet de 2 h au format officiel ivoirien, corrigé sur photo de la copie ;
 *  - chrono75: matière sans cours dans l'appli : 75 min de révision sur le cahier, chronométrées.
 */
export type ExamPrepMode = 'qcm30' | 'sujet2h' | 'chrono75';

export interface ClassSlot {
  id: string;
  subjectId: string;
  dayOfWeek: DayOfWeek;
  startTime: string; // "08:30"
  endTime: string; // "10:30"
  type: CourseType;
  room?: string;
  professor?: string;
}

export type Chronotype = 'morning' | 'afternoon' | 'evening' | 'night';
export type StudyPacing = 
  | 'pomodoro' 
  | 'active_recall_spaced' 
  | 'feynman' 
  | 'time_blocking' 
  | 'two_minutes_rule'
  | 'spaced_repetition'
  | 'active_recall'
  | 'balanced';

export interface BlockedTimeSlot {
  id: string;
  label: string;
  dayOfWeek: DayOfWeek;
  startTime: string;
  endTime: string;
}

/**
 * Rythme validé à l'accueil anti-burnout (2026-12-12). Heures en minutes depuis minuit ; le soir peut
 * dépasser 1440 (0 h 30 = 1470). Jours : 0 = lundi.
 */
/**
 * Suivi honnête du rythme (fondateur, 2026-12-28) : l'indice ne baisse que si l'élève tient vraiment ses soirs.
 * Chaque matin, une question en un geste (« Hier soir, tu as fini à 2 h 30 au plus tard ? »).
 */
export interface BurnoutFollow {
  /** Ce qui est demandé : fin des révisions, coucher, rythme en général ; « none » = rien n'a changé */
  kind: 'end' | 'bed' | 'rhythm' | 'none';
  /** Sommeil par nuit si l'élève tient ce rythme (heures) */
  sleepHours: number;
  /** Points de l'indice qui ne dépendent pas de l'heure (charge, pauses, coupure après les cours) */
  otherPoints: number;
  /** Pas de révision avant cette heure (minutes) */
  earliestStart: number;
  /** Soirs tenus et soirs non tenus, dits par l'élève (AAAA-MM-JJ, les plus récents) */
  held: string[];
  missed: string[];
  /** L'élève a choisi de garder ces horaires : on ne lui propose plus d'avancer encore */
  stay?: boolean;
}

export interface BurnoutPlan {
  /** Indice au départ, puis indice visé si l'élève tient ce rythme (8-98) */
  initialScore: number;
  score: number;
  /** Absent : rythme validé avant le 2026-12-28 (ancien calcul gardé) */
  follow?: BurnoutFollow;
  /** Créneau de révision du soir */
  start: number;
  end: number;
  pauseStyle: 'marathon' | 'when_tired' | 'pomodoro_25_5' | 'blocks_50_10';
  /** Pause après les cours (minutes) */
  breakMinutes: number;
  /** Révision maximale les jours chargés (heures), null = pas de plafond */
  heavyDayCap: number | null;
  heavyDays: number[];
  lightDays: number[];
  sleepTarget: number;
  wake: number;
  bedtime: number;
  validatedAt: string;
}

export interface StudyPreferences {
  studentName: string;
  academicLevel: string;
  gradeLevel?: string;
  /** Pays de l'élève (code « CI », « GH »…, voir lib/country). Absent = ancien compte = Côte d'Ivoire. */
  country?: string;
  targetDailyStudyMinutes: number;
  /** KONAN V2 (lot E) : organisation facultative des séances (rythme par jour). Absent = mode libre. */
  v2Organizer?: { enabled: boolean; rhythm: 15 | 30 | 60; updatedAt: string };
  /** Accueil anti-burnout : rythme négocié par l'élève (sa méthode de pause devient celle de l'appli). */
  burnoutPlan?: BurnoutPlan;
  chronotype: Chronotype;
  pacing: StudyPacing;
  combinedPacings?: StudyPacing[]; // Option KONAN PRO : jusqu'à 3 méthodes combinées simultanément
  focusBlockDuration: number;
  breakBlockDuration: number;
  weekendStudyEnabled: boolean;
  maxSessionsPerDay: number;
  blockedSlots: BlockedTimeSlot[];
}

export type SessionType = 
  | 'spaced_review' 
  | 'exercises' 
  | 'deep_summary' 
  | 'flashcards' 
  | 'exam_simulation' 
  | 'consolidation';

export interface StudySession {
  id: string;
  subjectId: string;
  dayOfWeek: DayOfWeek;
  date: string;
  /** Horodatage ISO de création de la séance (évite de pénaliser un créneau déjà passé le jour même d'un import d'EDT) */
  createdAt?: string;
  startTime: string;
  endTime: string;
  durationMinutes: number;
  type: SessionType;
  title: string;
  description: string;
  objectives: string[];
  priority: 'urgent' | 'high' | 'medium' | 'maintenance';
  energyRequired: 'high' | 'medium' | 'low';
  completed: boolean;
  completedAt?: string;
  actualDurationMinutes?: number;
  /** Erreurs faites pendant la séance (cours guidé, 30 questions de devoir) : chacune retire 1 XP. */
  mistakes?: number;
  /** Devoir de 2 h rendu hors temps (plus de 2 h + 15 min) : séance faite, mais sans XP ni points de ligue. */
  noXp?: boolean;
  rating?: 1 | 2 | 3 | 4 | 5;
  reflectionNotes?: string;
  pacingMethod?: StudyPacing; // Méthode spécifique appliquée à cette séance (ex: 'feynman', 'time_blocking', 'pomodoro')
  // Dynamic Exam / Devoir adaptation fields
  isExamPrep?: boolean;
  examDaysRemaining?: number;
  examType?: EvaluationType;
  examPrepMode?: ExamPrepMode;
  examChapterIds?: string[];
  // Adaptive daily catch-up fields (ephemeral for today only)
  isRescheduledToday?: boolean;
  originalStartTime?: string;
  originalEndTime?: string;
  rescheduledDate?: string; // YYYY-MM-DD
  rescheduledReason?: string;
  // Verrous d'idempotence et statut d'expiration (Christ Boni)
  examDate?: string;
  examTime?: string;
  rappelEnvoye?: boolean;
  notifEnvoyee?: boolean;
  notifRattrapageEnvoyee?: boolean;
  notifOubliEnvoyee?: boolean;
  isExpired?: boolean;
}

export interface StudyLog {
  id: string;
  sessionId?: string;
  subjectId: string;
  date: string;
  durationMinutes: number;
  satisfactionRating: 1 | 2 | 3 | 4 | 5;
  summary: string;
  createdAt: string;
}

export interface WeeklySubjectStat {
  subjectId: string;
  subjectName: string;
  plannedMinutes: number;
  completedMinutes: number;
  completionRate: number;
  completedSessions: number;
  totalSessions: number;
}

export interface WeeklySummary {
  id: string; // "week_YYYY-MM-DD" (start date of Monday)
  weekStartDate: string; // YYYY-MM-DD (Monday)
  weekEndDate: string; // YYYY-MM-DD (Sunday)
  studentName: string;
  totalPlannedMinutes: number;
  totalCompletedMinutes: number;
  completionRate: number; // 0 to 100
  completedSessionsCount: number;
  totalSessionsCount: number;
  averageFocusRating: number;
  subjectBreakdown: WeeklySubjectStat[];
  createdAt: string;
  viewed?: boolean;
}

export type PlanTier = 'free' | 'pro' | 'plus';

export type AcademicGoal = 'target_12' | 'target_16' | 'major_promotion';

export interface UserAccount {
  name: string;
  email: string;
  avatar: string;
  /** Photo de profil choisie par l'élève (petite image JPEG en data URL). Prioritaire sur `avatar`. */
  customAvatar?: string;
  googleId: string;
  academicLevel: string;
  gradeLevel?: string;
  phoneNumber?: string;
  countryCode?: string;
  /** Pays de l'élève (copie de preferences.country) */
  country?: string;
  isLoggedIn: boolean;
  isDemo?: boolean;
  planTier?: PlanTier;
  // KONAN PLUS additions
  konanId?: string; // Unique permanent ID (e.g. KN-948201)
  invitedIds?: string[]; // Up to 4 invited members by ID
  invitedEmails?: string[]; // Up to 4 invited members by email
  academicGoal?: AcademicGoal; // 12, 16, or Major
  coachingSessionsRemaining?: number; // 2 per week
  lastCoachingDate?: string;
  isGroupGuest?: boolean; // True if this user was invited by another KONAN PLUS subscriber
  invitedBy?: {
    name: string;
    konanId: string;
    email?: string;
  };
  privacyPolicyAccepted?: boolean;
  privacyPolicyAcceptedAt?: string;
  pdfImportsCount?: number; // Nombre d'extractions/imports d'EDT via PDF effectuées
  /** Batterie & humeur de la mascotte KONÉ (0 à 100, par défaut 100) */
  koneBattery?: number;
  koneBatteryUpdatedAt?: string;
  fcmToken?: string;
  fcmTokenUpdatedAt?: string;
  lastSyncedAt: string;
}

export interface PlusInvitationNotification {
  id: string;
  senderName: string;
  senderKonanId: string;
  senderEmail?: string;
  targetKonanIdOrEmail: string;
  targetNormalized?: string;
  targetAlpha?: string;
  targetName?: string;
  status: 'pending' | 'accepted' | 'declined';
  acceptedByName?: string;
  acceptedByKonanId?: string;
  acceptedAt?: string;
  createdAt: string;
  updatedAt?: string;
}

/**
 * XP (gamification). Voir src/lib/gamification/gamification.ts pour les règles.
 * La réputation et la ligue gelée ont été supprimées le 2026-11-22.
 */
export interface GamificationEvent {
  at: string;          // ISO
  kind: 'xp';
  amount: number;      // + ou −
  reason: string;      // texte court affiché à l'élève
}
export interface GamificationState {
  xp: number;
  awardedKeys: string[];             // séances déjà récompensées (« idSéance_AAAA-MM-JJ »)
  history: GamificationEvent[];      // derniers gains et pertes (les plus récents d'abord)
  updatedAt?: string;                // ISO : la version la plus récente gagne entre deux appareils
  /** Énergie ⚡ de l'icône d'exercices (Gratuit) : valeur au moment energyAt, recharge progressive ensuite */
  energy?: number;
  energyAt?: string;
  /** Séries d'exercices enchaînées : la prochaine rapporte le double (15 → 30 → 60 → 120 XP) */
  seriesChain?: { count: number; lastEndAt: string };
  /** Gains d'XP pas encore confirmés par le serveur de la ligue (envoyés dès que possible) */
  pendingEvents?: LeagueEvent[];
  /** KONAN V2 : XP gagnés par matière (clé de carte : « maths », « physique_chimie:chimie »…), pour les statistiques */
  xpBySubject?: Record<string, number>;
  /**
   * Statistiques en XP (fondateur, 2026-12-26, à la place du temps) : XP gagnés par matière ET par jour
   * (« maths » → « 2026-12-26 » → 24), pour la courbe de la semaine et la figure « 7 jours ». 120 jours gardés.
   */
  xpDays?: Record<string, Record<string, number>>;
}

/** Gain d'XP envoyé au serveur de la ligue, qui le vérifie et le recompte. */
export interface LeagueEvent {
  id: string;
  kind: 'lesson' | 'series' | 'minilesson' | 'unlock';
  amount: number;
  at: number; // ms
  durationMinutes?: number;
  level?: number;
  questions?: number;
  mistakes?: number;
  seconds?: number;
  /** KONAN V2 (mini-leçon) : matière de la bougie, mini-leçon, score réel, faite dans une séance du planning */
  subjectKey?: string;
  pointId?: string;
  total?: number;
  firstTry?: number;
  inSession?: boolean;
  /** KONAN V2 (test de déblocage) : chapitre ouvert et bonnes réponses sur `total` */
  chapterId?: string;
  correct?: number;
}

export interface UserStreak {
  currentStreak: number;
  bestStreak: number;
  lastCelebratedDate?: string; // YYYY-MM-DD
  completedDates: string[]; // ["2026-09-13", ...]
  freezesAvailable: number; // max 3
  freezeDates: string[]; // dates when a freeze was used to protect flame
  lastFreezeUsedAt?: string; // ISO timestamp when a freeze was last consumed
}

export type ActiveAppView =
  | 'landing'
  /** KONAN Plus : corriger un devoir du professeur en photo (énoncé + copie) */
  | 'devoir-photo'
  /** KONAN Plus : planning réglé sur l'objectif (moyennes actuelles → notes visées) */
  | 'plan-objectif'
  | 'auth'
  | 'upload-schedule'
  | 'dashboard'
  /** KONAN V2 : cartes des matières + carte des chapitres (maîtrise en %) */
  | 'matieres'
  /** Ancien tableau de bord (planning du jour, devoirs, Plus…), rangé dans « … » */
  | 'overview'
  | 'schedule'
  | 'subjects' 
  | 'planner' 
  | 'analytics'
  | 'focus'
  | 'tutor'
  | 'exam'
  | 'league'
  /** Communauté d'entraide (étape 2, 2026-12-15) : questions de cours partagées et check-ins */
  | 'community'
  | 'pro-wizard'
  | 'admin';

export type AiAnalysisStep = 
  | 'idle'
  | 'reading_pdf'
  | 'extracting_grid'
  | 'semantic_weighting'
  | 'optimizing_study_plan'
  | 'completed';

export interface ExtractedSubjectCandidate {
  id: string;
  name: string;
  code?: string;
  color: string;
  coefficient: number;
  difficulty: 1 | 2 | 3 | 4 | 5;
  targetGrade: number;
  examDate?: string;
  topics?: string[];
}

export interface ExtractedClassCandidate {
  id: string;
  subjectId: string;
  subjectName: string;
  dayOfWeek: DayOfWeek;
  startTime: string;
  endTime: string;
  type: CourseType;
  room?: string;
  professor?: string;
}

export interface ExtractedPdfSchedule {
  fileName: string;
  fileSize: number;
  academicTrack: string;
  gradeLevel?: string;
  detectedConfidence: number; // 0 to 100%
  subjects: ExtractedSubjectCandidate[];
  slots: ExtractedClassCandidate[];
  totalWeeklyClassHours: number;
  recommendedStudyHours: number;
  summaryNote: string;
  rawText?: string;
}

