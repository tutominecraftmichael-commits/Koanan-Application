/**
 * Vacances scolaires (2026-12-28) : ne plus jamais dire « Tu as cours demain » un jour où personne n'a cours.
 *
 * Dates 2026-2027 annoncées par le ministère le 4 septembre 2026, relevées dans deux journaux qui concordent
 * (koaci.com 2026-09-04 et afrique-sur7.fr 2026-10-16) ; universités : koaci.com 2026-08-21.
 * Les congés commencent le vendredi APRÈS les cours : ici, `from` = premier jour sans cours (le samedi).
 *
 * - Pays sans dates vérifiées : aucun congé connu, l'appli suit l'emploi du temps comme avant.
 * - BTS : l'enseignement technique a son propre calendrier ; seul Noël (commun à tous) est gardé.
 * - À compléter chaque année en septembre (après `to` de la dernière ligne, rien n'est inventé).
 * Fichier léger (chargé avec l'appli) : aucune dépendance au calcul des quêtes.
 */
import { followsIvorianProgram } from './country';

export interface SchoolHoliday {
  /** « vacances » : congés ; « fin_des_cours » : cours terminés, les examens peuvent encore être devant. */
  kind: 'vacances' | 'fin_des_cours';
  /** Premier et dernier jour sans cours (AAAA-MM-JJ, inclus). */
  from: string;
  to: string;
}

export type SchoolCalendarId = 'lycee' | 'universite' | 'noel_seul';

const NOEL: SchoolHoliday = { kind: 'vacances', from: '2026-12-19', to: '2027-01-03' };

const CALENDARS: Record<SchoolCalendarId, SchoolHoliday[]> = {
  lycee: [
    { kind: 'vacances', from: '2026-10-24', to: '2026-11-01' },
    NOEL,
    { kind: 'vacances', from: '2027-02-06', to: '2027-02-14' },
    { kind: 'vacances', from: '2027-03-20', to: '2027-04-04' },
    { kind: 'fin_des_cours', from: '2027-06-12', to: '2027-07-30' },
    { kind: 'vacances', from: '2027-07-31', to: '2027-09-12' },
  ],
  universite: [
    NOEL,
    { kind: 'vacances', from: '2027-03-27', to: '2027-04-11' },
    { kind: 'vacances', from: '2027-08-01', to: '2027-08-31' },
  ],
  noel_seul: [NOEL],
};

/** Calendrier de l'élève selon son pays et sa classe (null = aucun congé connu). */
export function schoolCalendarFor(country: string | null | undefined, grade: string | null | undefined): SchoolCalendarId | null {
  if (!followsIvorianProgram(country)) return null;
  const g = String(grade || '');
  if (g.startsWith('lmd_')) return 'universite';
  if (g.startsWith('superieur_')) return 'noel_seul';
  return 'lycee';
}

/** Congé en cours le jour `ymd`, ou null. */
export function holidayIn(calendar: SchoolCalendarId | null, ymd: string): SchoolHoliday | null {
  if (!calendar) return null;
  return CALENDARS[calendar].find((h) => ymd >= h.from && ymd <= h.to) || null;
}

let current: SchoolCalendarId | null = null;

/** Réglé par l'appli dès que le pays et la classe sont connus. Vrai si le calendrier a changé. */
export function setSchoolCalendar(calendar: SchoolCalendarId | null): boolean {
  if (current === calendar) return false;
  current = calendar;
  return true;
}

/** Congé en cours le jour `ymd` pour l'élève connecté, ou null. */
export function holidayOn(ymd: string): SchoolHoliday | null {
  return holidayIn(current, ymd);
}
