export type KonanSituation = '5_MIN_AVANT' | 'RETARD_15_MIN' | 'SEANCE_MANQUEE' | 'RAPPEL_JOUR';
export type KonanAlertKind = 'avant' | 'retard' | 'manquee' | 'rattrapage' | 'rappel';
export type KonanReminderWave = 'matin' | 'soir' | 'urgence';

export interface KonanProgression {
  bougieAllumee: boolean;
  serieBougie: number;
  quetesFaites: number;
  quetesAttendues: number;
  quetesRestantes: number;
  vague: KonanReminderWave;
}

export interface KonanAlert {
  kind?: KonanAlertKind;
  situation: KonanSituation;
  sessionId: string;
  subjectId?: string;
  subjectName?: string;
  startTime?: string;
  durationMinutes?: number;
  rattrapageA?: string | null;
  isRattrapage?: boolean;
  date?: string;
  /** Étudiant (LMD, BTS) : rappel « bougie + quête » seulement. */
  etudiant?: boolean;
  /** Vague du rappel quotidien (« matin », « soir », « urgence »). */
  vague?: KonanReminderWave;
  /** État réel bougie + quêtes du jour (calculé côté serveur avant l'envoi). */
  progression?: KonanProgression;
}

export interface KonanStudentContext {
  prenom: string;
  classe: string;
  matiere: string;
  situation: KonanSituation;
  heureSeance: string;
  dureeMinutes: number;
  rattrapageA: string | null;
  estRattrapage: boolean;
  historique: {
    valideesSur3Jours: number;
    rateesSur3Jours: number;
    rateeHier: boolean;
    serie: number;
    dernierTravail: { titre: string; ilYaJours: number | null } | null;
  };
  urgence: { type: 'devoir' | 'examen' | 'rattrapage'; dansJours: number } | null;
  moment: 'matin' | 'après-midi' | 'soir' | 'nuit';
  /** KONAN Plus : objectif de l'élève (target_12 | target_16 | major_promotion), ajouté par le serveur. */
  objectif?: string;
  /** Étudiant (LMD, BTS) : on ne parle que de la bougie et de la quête du jour. */
  etudiant?: boolean;
  /** État réel bougie + quêtes du jour pour les rappels quotidiens. */
  progression?: KonanProgression;
}

export const SITUATIONS: { AVANT: '5_MIN_AVANT'; RETARD: 'RETARD_15_MIN'; MANQUEE: 'SEANCE_MANQUEE'; RAPPEL: 'RAPPEL_JOUR' };
export const ALERT_KINDS: Record<KonanAlertKind, { situation: KonanSituation; label: string }>;
export const FREE_REMINDER_ID: string;
export const REMINDER_WAVES: Record<KonanReminderWave, { id: string; defaultTime: string }>;
export function waveOfAlert(alert: Partial<KonanAlert> | null | undefined, hour?: number): KonanReminderWave;
export function isEtudiantLevel(level: string | null | undefined): boolean;
export function isEtudiantUser(user: unknown): boolean;
export function etudiantMessageOk(text: string): boolean;
export const EXAM_URGENCY_ENABLED: boolean;
export const DEFAULT_TIMEZONE: string;
export const KONAN_SYSTEM_INSTRUCTION: string;

export function ymdIn(date: Date, tz?: string): string;
export function hourIn(date: Date, tz?: string): number;
export function dayOfWeekOf(ymd: string): number;
export function frenchTime(hhmm: string | null | undefined): string;
export function firstName(raw: string | null | undefined): string;
export function buildStudentContext(user: unknown, alert: KonanAlert, now?: Date, tz?: string): KonanStudentContext;
export function kindFromContext(ctx: KonanStudentContext): KonanAlertKind;
export function fallbackMessage(ctx: KonanStudentContext, seed?: string, recent?: string[]): { title: string; body: string };
export const MESSAGE_ANGLES: string[];
export function buildKonanPrompt(ctx: KonanStudentContext, options?: { angle?: string; recent?: string[] }): string;
export function validateAiMessage(raw: unknown, ctx: KonanStudentContext): { title: string; body: string } | null;
