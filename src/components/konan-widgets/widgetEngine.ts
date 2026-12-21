/**
 * Moteur d'états des widgets d'écran d'accueil « KONAN & KONÉ » (2×2 & 4×2).
 * - Cycle d'émotions complet actif d'office (aucun mode « doux / intense »).
 * - Textes exacts conservés intégralement.
 * - Persistance locale minimale : konan_widget_enabled, konan_widget_layout_mode,
 *   konan_widget_prompt_dismissed_at, plus le snapshot JSON partagé konan_widget_snapshot_v1.
 */
import type {
  WidgetActivityInput,
  WidgetFormat,
  WidgetLayoutPreference,
  WidgetResumeLesson,
  WidgetSnapshot,
  WidgetStateDefinition,
  WidgetStateKey,
} from './widgetTypes';

export const WIDGET_STORAGE_KEYS = Object.freeze({
  enabled: 'konan_widget_enabled',
  layoutMode: 'konan_widget_layout_mode',
  promptDismissedAt: 'konan_widget_prompt_dismissed_at',
  snapshot: 'konan_widget_snapshot_v1',
  lastActivityAt: 'konan_widget_last_activity_at',
});

export const WIDGET_SNAPSHOT_EVENT = 'konan:widget-snapshot';

export const DEFAULT_RESUME_LESSON: WidgetResumeLesson = {
  title: 'Droit pénal des affaires',
  subtitle: 'Ch. 2 • 5 min suffisent',
  progressPercent: 34,
  deepLink: '/?source=widget&action=resume',
};

export const WIDGET_STATE_DEFS: Record<WidgetStateKey, WidgetStateDefinition> = {
  // --- Positifs & reprise ---
  happy_kone: {
    stateKey: 'happy_kone',
    category: 'positive',
    imageKey: 'kone-happy.png',
    defaultFormat: 'square_2x2',
    supportedFormats: ['square_2x2'],
    accentColor: '#3B82F6',
    surfaceBg: '#163252',
    borderColor: '#2B5382',
    showStreakBadge: true,
    galleryCaption: 'Série validée',
  },
  happy_konan: {
    stateKey: 'happy_konan',
    category: 'positive',
    imageKey: 'konan-happy.png',
    defaultFormat: 'square_2x2',
    supportedFormats: ['square_2x2'],
    accentColor: '#3B82F6',
    surfaceBg: '#163252',
    borderColor: '#2B5382',
    showStreakBadge: true,
    galleryCaption: 'Objectif atteint',
  },
  duo_happy: {
    stateKey: 'duo_happy',
    category: 'positive',
    imageKey: 'duo-happy.png',
    defaultFormat: 'wide_4x2',
    supportedFormats: ['wide_4x2'],
    accentColor: '#2563EB',
    surfaceBg: '#1B3B73',
    borderColor: '#3B82F6',
    showStreakBadge: true,
    galleryCaption: 'Format large — Série validée',
  },
  duo_resume: {
    stateKey: 'duo_resume',
    category: 'positive',
    imageKey: 'duo-resume.png',
    defaultFormat: 'wide_4x2',
    supportedFormats: ['wide_4x2'],
    accentColor: '#38BDF8',
    surfaceBg: '#132238',
    borderColor: '#2E4C73',
    ctaBg: '#2563EB',
    ctaText: '#FFFFFF',
    showProgressBar: true,
    galleryCaption: 'Format large — Reprise',
  },

  // --- Zen & tristes ---
  zen_konan: {
    stateKey: 'zen_konan',
    category: 'zen_sad',
    imageKey: 'konan-zen.png',
    defaultFormat: 'wide_4x2',
    supportedFormats: ['square_2x2', 'wide_4x2'],
    accentColor: '#2DD4BF',
    surfaceBg: '#184242',
    borderColor: '#2A6666',
    ctaBg: '#0D9488',
    ctaText: '#FFFFFF',
    galleryCaption: 'Konan zen',
  },
  sad_konan: {
    stateKey: 'sad_konan',
    category: 'zen_sad',
    imageKey: 'konan-sad.png',
    defaultFormat: 'square_2x2',
    supportedFormats: ['square_2x2'],
    accentColor: '#64748B',
    surfaceBg: '#1B2538',
    borderColor: '#334155',
    galleryCaption: 'Absence',
  },
  sad_kone_pleading: {
    stateKey: 'sad_kone_pleading',
    category: 'zen_sad',
    imageKey: 'kone-sad-pleading.png',
    defaultFormat: 'square_2x2',
    supportedFormats: ['square_2x2'],
    accentColor: '#64748B',
    surfaceBg: '#1B2538',
    borderColor: '#334155',
    galleryCaption: 'Koné suppliant',
  },
  sad_kone_screen: {
    stateKey: 'sad_kone_screen',
    category: 'zen_sad',
    imageKey: 'kone-sad-screen.png',
    defaultFormat: 'square_2x2',
    supportedFormats: ['square_2x2'],
    accentColor: '#64748B',
    surfaceBg: '#1B2538',
    borderColor: '#334155',
    galleryCaption: 'Koné à l’écran',
  },
  sad_kone_lake: {
    stateKey: 'sad_kone_lake',
    category: 'zen_sad',
    imageKey: 'kone-sad-tears-lake.png',
    defaultFormat: 'wide_4x2',
    supportedFormats: ['wide_4x2', 'square_2x2'],
    accentColor: '#38BDF8',
    surfaceBg: '#17293D',
    borderColor: '#2D4B6B',
    ctaBg: '#2563EB',
    ctaText: '#FFFFFF',
    galleryCaption: 'Lac de larmes',
  },

  // --- Agacement, colère & alertes ---
  annoyed_kone: {
    stateKey: 'annoyed_kone',
    category: 'alert',
    imageKey: 'kone-annoyed-orange.png',
    defaultFormat: 'square_2x2',
    supportedFormats: ['square_2x2'],
    accentColor: '#EA580C',
    surfaceBg: '#4A2511',
    borderColor: '#9A4A1F',
    galleryCaption: 'Koné agacé',
  },
  duo_annoyed: {
    stateKey: 'duo_annoyed',
    category: 'alert',
    imageKey: 'duo-annoyed.png',
    defaultFormat: 'wide_4x2',
    supportedFormats: ['wide_4x2'],
    accentColor: '#EA580C',
    surfaceBg: '#3D2214',
    borderColor: '#9A4A1F',
    ctaBg: '#EA580C',
    ctaText: '#FFFFFF',
    galleryCaption: 'Format large — Agacement',
  },
  angry_kone: {
    stateKey: 'angry_kone',
    category: 'alert',
    imageKey: 'kone-angry-red.png',
    defaultFormat: 'square_2x2',
    supportedFormats: ['square_2x2'],
    accentColor: '#EF4444',
    surfaceBg: '#5C141D',
    borderColor: '#9F2633',
    galleryCaption: 'Koné fâché',
  },
  duo_alert: {
    stateKey: 'duo_alert',
    category: 'alert',
    imageKey: 'duo-alert.png',
    defaultFormat: 'wide_4x2',
    supportedFormats: ['wide_4x2'],
    accentColor: '#EF4444',
    surfaceBg: '#4C131A',
    borderColor: '#B91C1C',
    ctaBg: '#DC2626',
    ctaText: '#FFFFFF',
    galleryCaption: 'Format large — Alerte',
  },
  alert_konan_night: {
    stateKey: 'alert_konan_night',
    category: 'alert',
    imageKey: 'konan-alert-night.png',
    defaultFormat: 'square_2x2',
    supportedFormats: ['square_2x2'],
    accentColor: '#94A3B8',
    surfaceBg: '#121820',
    borderColor: '#334155',
    topTextLayout: true,
    galleryCaption: 'Alerte nuit',
  },
  alert_konan_flames: {
    stateKey: 'alert_konan_flames',
    category: 'alert',
    imageKey: 'konan-alert-flames.png',
    defaultFormat: 'square_2x2',
    supportedFormats: ['square_2x2'],
    accentColor: '#F97316',
    surfaceBg: '#2B1114',
    borderColor: '#9A3412',
    topTextLayout: true,
    galleryCaption: 'Série critique',
  },
};

export const ALL_WIDGET_STATES: WidgetStateKey[] = Object.keys(WIDGET_STATE_DEFS) as WidgetStateKey[];

/** Construit le contenu exact d'un état donné (sans raccourcir ni altérer les textes). */
export function buildWidgetContent(
  stateKey: WidgetStateKey,
  options: {
    format?: WidgetFormat;
    streakDays?: number;
    resumeLesson?: WidgetResumeLesson;
  } = {},
): WidgetSnapshot['currentWidget'] {
  const def = WIDGET_STATE_DEFS[stateKey];
  const format: WidgetFormat =
    options.format && def.supportedFormats.includes(options.format) ? options.format : def.defaultFormat;
  const streak = Math.max(0, Math.round(options.streakDays ?? 6));
  const resume = options.resumeLesson || DEFAULT_RESUME_LESSON;

  switch (stateKey) {
    case 'happy_kone':
      return {
        format,
        stateKey,
        imageKey: def.imageKey,
        title: 'Bravo !',
        subtitle: 'Série validée',
        deepLink: '/?source=widget&state=happy_kone',
        accentColor: def.accentColor,
      };
    case 'happy_konan':
      return {
        format,
        stateKey,
        imageKey: def.imageKey,
        title: 'Solide !',
        subtitle: 'Objectif atteint',
        deepLink: '/?source=widget&state=happy_konan',
        accentColor: def.accentColor,
      };
    case 'duo_happy':
      return {
        format,
        stateKey,
        imageKey: def.imageKey,
        kicker: 'SÉRIE VALIDÉE',
        title: streak === 1 ? "1 jour d'affilée !" : `${streak} jours d'affilée !`,
        subtitle: 'À demain',
        deepLink: '/?source=widget&state=duo_happy',
        accentColor: def.accentColor,
      };
    case 'duo_resume':
      return {
        format,
        stateKey,
        imageKey: def.imageKey,
        kicker: 'À REPRENDRE',
        title: resume.title,
        subtitle: resume.subtitle,
        ctaLabel: 'Continuer',
        deepLink: resume.deepLink,
        accentColor: def.accentColor,
      };
    case 'zen_konan':
      return {
        format,
        stateKey,
        imageKey: def.imageKey,
        title: 'Je suis calme… je sais que tu vas bosser.',
        ...(format === 'wide_4x2' ? { ctaLabel: "C'est parti" } : {}),
        deepLink: '/?source=widget&state=zen_konan',
        accentColor: def.accentColor,
      };
    case 'sad_konan':
      return {
        format,
        stateKey,
        imageKey: def.imageKey,
        title: 'Tu me manques…',
        deepLink: '/?source=widget&state=sad_konan',
        accentColor: def.accentColor,
      };
    case 'sad_kone_pleading':
      return {
        format,
        stateKey,
        imageKey: def.imageKey,
        title: 'Reviens… juste 5 minutes.',
        deepLink: '/?source=widget&state=sad_kone_pleading',
        accentColor: def.accentColor,
      };
    case 'sad_kone_screen':
      return {
        format,
        stateKey,
        imageKey: def.imageKey,
        title: "S'il te plaît… viens bosser.",
        deepLink: '/?source=widget&state=sad_kone_screen',
        accentColor: def.accentColor,
      };
    case 'sad_kone_lake':
      if (format === 'square_2x2') {
        return {
          format,
          stateKey,
          imageKey: def.imageKey,
          title: "On bosse… s'il te plaît ?",
          deepLink: '/?source=widget&state=sad_kone_lake',
          accentColor: def.accentColor,
        };
      }
      return {
        format,
        stateKey,
        imageKey: def.imageKey,
        title: 'Reviens bosser…',
        subtitle: "J'ai plus de larmes.",
        ctaLabel: 'Bosser',
        deepLink: '/?source=widget&state=sad_kone_lake',
        accentColor: def.accentColor,
      };
    case 'annoyed_kone':
      return {
        format,
        stateKey,
        imageKey: def.imageKey,
        title: 'On attend…',
        deepLink: '/?source=widget&state=annoyed_kone',
        accentColor: def.accentColor,
      };
    case 'duo_annoyed':
      return {
        format,
        stateKey,
        imageKey: def.imageKey,
        kicker: 'RAPPEL DU SOIR',
        title: "C'est sérieux ?",
        subtitle: '5 minutes suffisent.',
        ctaLabel: 'Y aller',
        deepLink: '/?source=widget&state=duo_annoyed',
        accentColor: def.accentColor,
      };
    case 'angry_kone':
      return {
        format,
        stateKey,
        imageKey: def.imageKey,
        title: 'Ma flamme !',
        deepLink: '/?source=widget&state=angry_kone',
        accentColor: def.accentColor,
      };
    case 'duo_alert':
      return {
        format,
        stateKey,
        imageKey: def.imageKey,
        kicker: 'DERNIER AVERTISSEMENT',
        title: 'TU AS FINI DE BOSSER ?!',
        subtitle: 'Reviens avant minuit',
        ctaLabel: 'Sauver',
        deepLink: '/?source=widget&state=duo_alert',
        accentColor: def.accentColor,
      };
    case 'alert_konan_night':
      return {
        format,
        stateKey,
        imageKey: def.imageKey,
        title: 'VIENS TRAVAILLER, SINON JE VIENS TE CHERCHER DANS TON SOMMEIL...',
        deepLink: '/?source=widget&state=alert_konan_night',
        accentColor: def.accentColor,
      };
    case 'alert_konan_flames':
      return {
        format,
        stateKey,
        imageKey: def.imageKey,
        title: '« TU VIENS PAS BOSSER ? ATTENDS-MOI, J’ARRIVE. »',
        deepLink: '/?source=widget&state=alert_konan_flames',
        accentColor: def.accentColor,
      };
  }
}

/** Sélectionne automatiquement l'état et le format selon l'heure, la série, l'objectif et l'inactivité. */
export function selectWidgetState(input: WidgetActivityInput): { stateKey: WidgetStateKey; format: WidgetFormat } {
  const now = input.now || new Date();
  const hour = now.getHours();
  const slot = Math.abs(Math.floor(input.rotationSlot ?? (now.getDate() + Math.floor(hour / 3))));
  const pref: WidgetLayoutPreference = input.layoutPreference || 'auto';
  const goalDone = input.dailyGoalPercent >= 100 || input.lessonsRemainingToday <= 0;
  const inactiveHours = Math.max(0, input.hoursSinceLastSession);

  // 1. Objectif du jour atteint : états positifs
  if (goalDone) {
    if (pref === 'wide_4x2') return { stateKey: 'duo_happy', format: 'wide_4x2' };
    if (pref === 'square_2x2') {
      return { stateKey: slot % 2 === 0 ? 'happy_kone' : 'happy_konan', format: 'square_2x2' };
    }
    const cycle: Array<{ stateKey: WidgetStateKey; format: WidgetFormat }> = [
      { stateKey: 'duo_happy', format: 'wide_4x2' },
      { stateKey: 'happy_kone', format: 'square_2x2' },
      { stateKey: 'happy_konan', format: 'square_2x2' },
    ];
    return cycle[slot % cycle.length];
  }

  // 2. Inactivité prolongée (≥ 48 h) : cycle zen / triste
  if (inactiveHours >= 48) {
    if (pref === 'wide_4x2') {
      return slot % 2 === 0
        ? { stateKey: 'sad_kone_lake', format: 'wide_4x2' }
        : { stateKey: 'zen_konan', format: 'wide_4x2' };
    }
    if (pref === 'square_2x2') {
      const squares: WidgetStateKey[] = ['sad_konan', 'sad_kone_pleading', 'sad_kone_screen', 'sad_kone_lake', 'zen_konan'];
      return { stateKey: squares[slot % squares.length], format: 'square_2x2' };
    }
    const autoCycle: Array<{ stateKey: WidgetStateKey; format: WidgetFormat }> = [
      { stateKey: 'sad_kone_lake', format: 'wide_4x2' },
      { stateKey: 'sad_konan', format: 'square_2x2' },
      { stateKey: 'sad_kone_pleading', format: 'square_2x2' },
      { stateKey: 'zen_konan', format: 'wide_4x2' },
      { stateKey: 'sad_kone_screen', format: 'square_2x2' },
    ];
    return autoCycle[slot % autoCycle.length];
  }

  // 3. Fin de soirée / nuit (≥ 21h) : alertes dramatiques & série en danger
  if (hour >= 21 || hour < 5) {
    if (pref === 'wide_4x2') return { stateKey: 'duo_alert', format: 'wide_4x2' };
    if (pref === 'square_2x2') {
      const squares: WidgetStateKey[] = input.streakDays >= 2
        ? ['alert_konan_flames', 'angry_kone', 'alert_konan_night']
        : ['alert_konan_night', 'angry_kone', 'alert_konan_flames'];
      return { stateKey: squares[slot % squares.length], format: 'square_2x2' };
    }
    const nightCycle: Array<{ stateKey: WidgetStateKey; format: WidgetFormat }> = [
      { stateKey: 'duo_alert', format: 'wide_4x2' },
      { stateKey: 'alert_konan_night', format: 'square_2x2' },
      { stateKey: 'alert_konan_flames', format: 'square_2x2' },
    ];
    return nightCycle[slot % nightCycle.length];
  }

  // 4. Soirée (18h–20h59) : agacement & colère montante
  if (hour >= 18) {
    if (pref === 'wide_4x2') return { stateKey: 'duo_annoyed', format: 'wide_4x2' };
    if (pref === 'square_2x2') {
      return { stateKey: hour >= 20 ? 'angry_kone' : 'annoyed_kone', format: 'square_2x2' };
    }
    const eveningCycle: Array<{ stateKey: WidgetStateKey; format: WidgetFormat }> = [
      { stateKey: 'duo_annoyed', format: 'wide_4x2' },
      { stateKey: 'annoyed_kone', format: 'square_2x2' },
      { stateKey: 'angry_kone', format: 'square_2x2' },
    ];
    return eveningCycle[slot % eveningCycle.length];
  }

  // 5. Fin d'après-midi (16h–17h59) : rappel carré agacé ou reprise large
  if (hour >= 16) {
    if (pref === 'wide_4x2') return { stateKey: 'duo_annoyed', format: 'wide_4x2' };
    if (pref === 'square_2x2') return { stateKey: 'annoyed_kone', format: 'square_2x2' };
    return slot % 2 === 0
      ? { stateKey: 'annoyed_kone', format: 'square_2x2' }
      : { stateKey: 'duo_resume', format: 'wide_4x2' };
  }

  // 6. Journée (5h–15h59) : reprise de cours large ou Konan zen
  if (pref === 'wide_4x2') {
    return input.resumeLesson ? { stateKey: 'duo_resume', format: 'wide_4x2' } : { stateKey: 'zen_konan', format: 'wide_4x2' };
  }
  if (pref === 'square_2x2') return { stateKey: 'zen_konan', format: 'square_2x2' };
  return input.resumeLesson
    ? { stateKey: 'duo_resume', format: 'wide_4x2' }
    : { stateKey: 'zen_konan', format: 'wide_4x2' };
}

/** Génère le contrat JSON complet `WidgetSnapshot`. */
export function computeWidgetSnapshot(input: WidgetActivityInput): WidgetSnapshot {
  const now = input.now || new Date();
  const layoutPreference: WidgetLayoutPreference = input.layoutPreference || readWidgetLayoutPreference();
  const enabled = input.enabled ?? readWidgetEnabled();
  const { stateKey, format } = selectWidgetState({ ...input, now, layoutPreference });
  const currentWidget = buildWidgetContent(stateKey, {
    format,
    streakDays: input.streakDays,
    resumeLesson: input.resumeLesson,
  });

  return {
    updatedAt: now.toISOString(),
    streakDays: Math.max(0, Math.round(input.streakDays)),
    dailyGoalPercent: Math.max(0, Math.min(100, Math.round(input.dailyGoalPercent))),
    lessonsRemainingToday: Math.max(0, Math.round(input.lessonsRemainingToday)),
    ...(input.resumeLesson ? { resumeLesson: input.resumeLesson } : {}),
    enabled,
    layoutPreference,
    currentWidget,
  };
}

// ---------------------------------------------------------------------------
// Persistance locale (clés strictes) + diffusion du snapshot JSON
// ---------------------------------------------------------------------------
export function readWidgetEnabled(): boolean {
  try {
    return localStorage.getItem(WIDGET_STORAGE_KEYS.enabled) === 'true';
  } catch {
    return false;
  }
}

export function writeWidgetEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(WIDGET_STORAGE_KEYS.enabled, enabled ? 'true' : 'false');
  } catch {
    // stockage indisponible
  }
}

export function readWidgetLayoutPreference(): WidgetLayoutPreference {
  try {
    const raw = localStorage.getItem(WIDGET_STORAGE_KEYS.layoutMode);
    if (raw === 'square_2x2' || raw === 'wide_4x2' || raw === 'auto') return raw;
    return 'auto';
  } catch {
    return 'auto';
  }
}

export function writeWidgetLayoutPreference(mode: WidgetLayoutPreference): void {
  try {
    localStorage.setItem(WIDGET_STORAGE_KEYS.layoutMode, mode);
  } catch {
    // stockage indisponible
  }
}

export function readWidgetPromptDismissedAt(): number | null {
  try {
    const raw = localStorage.getItem(WIDGET_STORAGE_KEYS.promptDismissedAt);
    const n = raw ? Number(raw) : NaN;
    return Number.isFinite(n) && n > 0 ? n : null;
  } catch {
    return null;
  }
}

export function markWidgetPromptDismissed(nowMs: number = Date.now()): void {
  try {
    localStorage.setItem(WIDGET_STORAGE_KEYS.promptDismissedAt, String(nowMs));
  } catch {
    // stockage indisponible
  }
}

/** Vrai si l'invitation discrète post-leçon peut s'afficher (pas déjà activé, pas refusé dans les 14 derniers jours). */
export function shouldShowPostLessonWidgetPrompt(nowMs: number = Date.now()): boolean {
  if (readWidgetEnabled()) return false;
  const dismissedAt = readWidgetPromptDismissedAt();
  if (!dismissedAt) return true;
  return nowMs - dismissedAt > 14 * 24 * 60 * 60 * 1000;
}

export function recordWidgetLessonActivity(nowMs: number = Date.now()): void {
  try {
    localStorage.setItem(WIDGET_STORAGE_KEYS.lastActivityAt, String(nowMs));
  } catch {
    // stockage indisponible
  }
}

export function hoursSinceLastWidgetActivity(nowMs: number = Date.now()): number {
  try {
    const raw = localStorage.getItem(WIDGET_STORAGE_KEYS.lastActivityAt);
    const ts = raw ? Number(raw) : NaN;
    if (!Number.isFinite(ts) || ts <= 0) return 0;
    return Math.max(0, (nowMs - ts) / 3_600_000);
  } catch {
    return 0;
  }
}

export function saveWidgetSnapshot(snapshot: WidgetSnapshot): void {
  try {
    localStorage.setItem(WIDGET_STORAGE_KEYS.snapshot, JSON.stringify(snapshot));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent<WidgetSnapshot>(WIDGET_SNAPSHOT_EVENT, { detail: snapshot }));
    }
  } catch {
    // stockage indisponible
  }
}

export function readSavedWidgetSnapshot(): WidgetSnapshot | null {
  try {
    const raw = localStorage.getItem(WIDGET_STORAGE_KEYS.snapshot);
    return raw ? (JSON.parse(raw) as WidgetSnapshot) : null;
  } catch {
    return null;
  }
}
