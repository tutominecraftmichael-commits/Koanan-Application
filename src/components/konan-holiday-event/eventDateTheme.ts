/**
 * Lecture automatique des dates de l'Événement Fêtes (21 déc. 2026 → 4 janv. 2027)
 * + mode aperçu discret pour tester 21/12, 25/12, 01/01 et 05/01 sans attendre.
 */
import {
  CHRISTMAS_YMD,
  HOLIDAY_END_YMD,
  HOLIDAY_START_YMD,
  NEW_YEAR_EVE_YMD,
  NEW_YEAR_YMD,
  type HolidayPhase,
} from './eventConfig';

const PREVIEW_DATE_KEY = 'konan_holiday_preview_ymd';
export const HOLIDAY_THEME_EVENT = 'konan:holiday-preview-changed';

export interface HolidayThemeConfig {
  phase: HolidayPhase;
  ymd: string;
  isActive: boolean;
  badgeLabel: string;
  buttonLabel: string;
  greeting: string;
  particles: 'snow' | 'confetti' | 'none';
  accentClass: string;
  headerBg: string;
  headerBorder: string;
}

export function formatLocalYmd(date: Date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

/** Retourne la date simulée en mode aperçu (si définie), sinon la date locale réelle. */
export function getEffectiveHolidayYmd(date: Date = new Date()): string {
  try {
    const override = localStorage.getItem(PREVIEW_DATE_KEY);
    if (override && /^\d{4}-\d{2}-\d{2}$/.test(override)) return override;
  } catch {
    // stockage indisponible
  }
  return formatLocalYmd(date);
}

export function getHolidayPreviewOverride(): string | null {
  try {
    const raw = localStorage.getItem(PREVIEW_DATE_KEY);
    return raw && /^\d{4}-\d{2}-\d{2}$/.test(raw) ? raw : null;
  } catch {
    return null;
  }
}

export function setHolidayPreviewOverride(ymd: string | null): void {
  try {
    if (ymd && /^\d{4}-\d{2}-\d{2}$/.test(ymd)) {
      localStorage.setItem(PREVIEW_DATE_KEY, ymd);
    } else {
      localStorage.removeItem(PREVIEW_DATE_KEY);
    }
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event(HOLIDAY_THEME_EVENT));
    }
  } catch {
    // stockage indisponible
  }
}

/**
 * Détermine automatiquement la phase de l'événement à partir d'une date (Date ou 'AAAA-MM-JJ') :
 * - 25 déc. 2026                 → 'christmas'
 * - 31 déc. 2026 & 1er janv. 2027 → 'new_year'
 * - 21–24 déc., 26–30 déc., 2–4 janv. → 'winter_holiday'
 * - avant 21/12/2026 ou >= 05/01/2027 → 'post_event'
 */
export function getHolidayPhase(dateOrYmd: Date | string = new Date()): HolidayPhase {
  const ymd = typeof dateOrYmd === 'string' ? dateOrYmd : formatLocalYmd(dateOrYmd);
  if (ymd < HOLIDAY_START_YMD || ymd > HOLIDAY_END_YMD) return 'post_event';
  if (ymd === CHRISTMAS_YMD) return 'christmas';
  if (ymd === NEW_YEAR_EVE_YMD || ymd === NEW_YEAR_YMD) return 'new_year';
  return 'winter_holiday';
}

export function getHolidayThemeConfig(dateOrYmd?: Date | string): HolidayThemeConfig {
  const ymd = typeof dateOrYmd === 'string'
    ? dateOrYmd
    : dateOrYmd
      ? formatLocalYmd(dateOrYmd)
      : getEffectiveHolidayYmd();
  const phase = getHolidayPhase(ymd);

  if (phase === 'christmas') {
    return {
      phase,
      ymd,
      isActive: true,
      badgeLabel: 'Joyeux Noël • 25 déc.',
      buttonLabel: 'Noël',
      greeting: "Bonne fête de Noël ! Qu'est-ce que tu as prévu aujourd'hui ? Valide quelques questions rapides et va bien fêter.",
      particles: 'snow',
      accentClass: 'text-amber-300',
      headerBg: '#4A1219',
      headerBorder: '#9F2B36',
    };
  }

  if (phase === 'new_year') {
    return {
      phase,
      ymd,
      isActive: true,
      badgeLabel: 'Nouvel An 2027',
      buttonLabel: '2027',
      greeting: 'Bonne année 2027 ! Fais une petite série maintenant, puis profite de ta journée.',
      particles: 'confetti',
      accentClass: 'text-amber-300',
      headerBg: '#12213F',
      headerBorder: '#B4882D',
    };
  }

  if (phase === 'winter_holiday') {
    return {
      phase,
      ymd,
      isActive: true,
      badgeLabel: 'Événement Fêtes • 21 déc. – 4 janv.',
      buttonLabel: 'Événement Noël',
      greeting: 'Mode Congés • Révise léger, garde le rythme.',
      particles: 'snow',
      accentClass: 'text-sky-300',
      headerBg: '#0F223D',
      headerBorder: '#2A4E7C',
    };
  }

  return {
    phase: 'post_event',
    ymd,
    isActive: false,
    badgeLabel: 'Événement terminé',
    buttonLabel: '',
    greeting: '',
    particles: 'none',
    accentClass: 'text-slate-400',
    headerBg: '#0F172A',
    headerBorder: '#334155',
  };
}
