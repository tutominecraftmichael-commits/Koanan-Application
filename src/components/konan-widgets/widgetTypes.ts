/**
 * KONAN & KONÉ — Contrats de types pour les widgets d'écran d'accueil (2×2 & 4×2).
 * Contrat JSON sérialisable prêt pour un pont Capacitor Android (AppWidget / Glance) ou iOS (WidgetKit).
 */

export type WidgetFormat = 'square_2x2' | 'wide_4x2';
export type WidgetLayoutPreference = 'auto' | 'square_2x2' | 'wide_4x2';

export type WidgetCategory = 'positive' | 'zen_sad' | 'alert';

export type WidgetStateKey =
  | 'happy_kone'
  | 'happy_konan'
  | 'duo_happy'
  | 'duo_resume'
  | 'zen_konan'
  | 'sad_konan'
  | 'sad_kone_pleading'
  | 'sad_kone_screen'
  | 'sad_kone_lake'
  | 'annoyed_kone'
  | 'duo_annoyed'
  | 'angry_kone'
  | 'duo_alert'
  | 'alert_konan_night'
  | 'alert_konan_flames';

export type WidgetImageKey =
  | 'kone-happy.png'
  | 'konan-happy.png'
  | 'duo-happy.png'
  | 'duo-resume.png'
  | 'konan-zen.png'
  | 'konan-sad.png'
  | 'kone-sad-pleading.png'
  | 'kone-sad-screen.png'
  | 'kone-sad-tears-lake.png'
  | 'kone-annoyed-orange.png'
  | 'duo-annoyed.png'
  | 'kone-angry-red.png'
  | 'duo-alert.png'
  | 'konan-alert-night.png'
  | 'konan-alert-flames.png';

export interface WidgetResumeLesson {
  title: string;
  subtitle: string;
  progressPercent: number;
  deepLink: string;
}

export interface WidgetSnapshot {
  updatedAt: string;
  streakDays: number;
  dailyGoalPercent: number;
  lessonsRemainingToday: number;
  resumeLesson?: WidgetResumeLesson;
  enabled: boolean;
  layoutPreference: WidgetLayoutPreference;
  currentWidget: {
    format: WidgetFormat;
    stateKey: WidgetStateKey;
    imageKey: WidgetImageKey;
    kicker?: string;
    title: string;
    subtitle?: string;
    ctaLabel?: string;
    deepLink: string;
    accentColor: string;
  };
}

export interface WidgetActivityInput {
  now?: Date;
  streakDays: number;
  dailyGoalPercent: number;
  lessonsRemainingToday: number;
  hoursSinceLastSession: number;
  resumeLesson?: WidgetResumeLesson;
  enabled?: boolean;
  layoutPreference?: WidgetLayoutPreference;
  /** Index de rotation pour l'alternance naturelle dans la journée. */
  rotationSlot?: number;
}

export interface WidgetStateDefinition {
  stateKey: WidgetStateKey;
  category: WidgetCategory;
  imageKey: WidgetImageKey;
  defaultFormat: WidgetFormat;
  supportedFormats: WidgetFormat[];
  accentColor: string;
  surfaceBg: string;
  borderColor: string;
  ctaBg?: string;
  ctaText?: string;
  showStreakBadge?: boolean;
  showProgressBar?: boolean;
  /** Légende affichée sous la carte dans la galerie d'aperçu. */
  galleryCaption: string;
  /** Indique un texte dramatique en haut de la carte (ex. alerte nuit / flammes). */
  topTextLayout?: boolean;
}
