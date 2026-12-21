/**
 * Habillage de l'Événement Fêtes selon la phase donnée par le SERVEUR (date du serveur, jamais celle du
 * téléphone) : Congés (21–24, 26–30 déc., 2–4 janv.), Noël (25/12), Nouvel An (31/12 et 01/01).
 */
import type { HolidayPhase } from './eventConfig';

export interface HolidayTheme {
  phase: HolidayPhase;
  title: string;
  badge: string;
  greeting: string;
  buttonLabel: string;
  particles: 'snow' | 'confetti' | 'none';
  /** Fond de l'écran : clair (jour) puis sombre (nuit). */
  bgLight: string;
  bgDark: string;
  /** Couleur forte de la phase (boutons, lanternes allumées). */
  accent: string;
  accentSoft: string;
}

const BASE = {
  bgLight: 'linear-gradient(180deg, #E0F2FE 0%, #F0F9FF 38%, #FFFFFF 100%)',
  bgDark: 'linear-gradient(180deg, #071330 0%, #0B1A3D 45%, #0B1120 100%)',
};

export function holidayTheme(phase: HolidayPhase): HolidayTheme {
  if (phase === 'christmas') {
    return {
      ...BASE,
      phase,
      title: 'Joyeux Noël !',
      badge: '25 décembre',
      greeting: 'Joyeux Noël ! Fais ta quête de Noël en quelques minutes, puis va bien fêter.',
      buttonLabel: 'Noël',
      particles: 'snow',
      bgLight: 'linear-gradient(180deg, #FEE2E2 0%, #FFF7ED 40%, #FFFFFF 100%)',
      bgDark: 'linear-gradient(180deg, #2A0A12 0%, #1A0F24 45%, #0B1120 100%)',
      accent: '#DC2626',
      accentSoft: '#FCA5A5',
    };
  }
  if (phase === 'new_year') {
    return {
      ...BASE,
      phase,
      title: 'Bonne année 2027 !',
      badge: 'Nouvel An',
      greeting: 'Bonne année 2027 ! Lance l’année avec une petite partie, puis profite de ta journée.',
      buttonLabel: '2027',
      particles: 'confetti',
      bgLight: 'linear-gradient(180deg, #FEF3C7 0%, #EFF6FF 45%, #FFFFFF 100%)',
      bgDark: 'linear-gradient(180deg, #0A1433 0%, #14123A 45%, #0B1120 100%)',
      accent: '#D97706',
      accentSoft: '#FCD34D',
    };
  }
  if (phase === 'winter_holiday') {
    return {
      ...BASE,
      phase,
      title: 'Les Fêtes KONAN',
      badge: '21 déc. → 4 janv.',
      greeting: 'Mode Congés • Révise léger, garde le rythme.',
      buttonLabel: 'Événement Noël',
      particles: 'snow',
      accent: '#2563EB',
      accentSoft: '#93C5FD',
    };
  }
  return {
    ...BASE,
    phase: 'post_event',
    title: 'Les Fêtes KONAN',
    badge: 'Terminé',
    greeting: 'Merci d’avoir participé ! On se retrouve pour le prochain événement.',
    buttonLabel: '',
    particles: 'none',
    accent: '#2563EB',
    accentSoft: '#93C5FD',
  };
}
