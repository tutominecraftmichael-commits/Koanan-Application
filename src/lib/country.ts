/**
 * Pays de l'élève (choix du fondateur, 2026-11-22).
 *
 * Les cours de KONAN sont écrits à partir du programme ivoirien. Depuis le 2026-12-28 (fondateur), on le DIT à
 * l'élève d'un autre pays, et l'inscription ne propose que les pays dont les cours sont prêts (AVAILABLE_COUNTRIES) ;
 * les autres envoient une demande (CourseRequestStep). Les comptes déjà créés ailleurs gardent leur pays.
 * Depuis le 2026-11-22 au soir, TOUS les pays ont accès à tout (Pro et devoirs compris), avec deux différences
 * hors Côte d'Ivoire : pas d'Histoire-Géographie du lycée (subjectVisibility), et aucune mention
 * « Côte d'Ivoire », « DRENA », « MENA » (en-têtes des sujets, tuteur).
 *
 * Un compte créé avant cette question n'a pas de pays : il est considéré comme ivoirien (tous les
 * élèves inscrits jusque-là suivaient le programme ivoirien). L'élève peut corriger dans les Paramètres.
 */

export const PROGRAM_COUNTRY = 'CI';
export const OTHER_COUNTRY = 'XX';

export interface CountryOption { code: string; name: string; flag: string }

/** Côte d'Ivoire en premier, puis les pays les plus proches, puis « Autre pays ». */
export const COUNTRIES: CountryOption[] = [
  { code: 'CI', name: 'Côte d’Ivoire', flag: '🇨🇮' },
  { code: 'BF', name: 'Burkina Faso', flag: '🇧🇫' },
  { code: 'ML', name: 'Mali', flag: '🇲🇱' },
  { code: 'GN', name: 'Guinée', flag: '🇬🇳' },
  { code: 'SN', name: 'Sénégal', flag: '🇸🇳' },
  { code: 'TG', name: 'Togo', flag: '🇹🇬' },
  { code: 'BJ', name: 'Bénin', flag: '🇧🇯' },
  { code: 'NE', name: 'Niger', flag: '🇳🇪' },
  { code: 'GH', name: 'Ghana', flag: '🇬🇭' },
  { code: 'LR', name: 'Liberia', flag: '🇱🇷' },
  { code: 'NG', name: 'Nigeria', flag: '🇳🇬' },
  { code: 'CM', name: 'Cameroun', flag: '🇨🇲' },
  { code: 'GA', name: 'Gabon', flag: '🇬🇦' },
  { code: 'CG', name: 'Congo', flag: '🇨🇬' },
  { code: 'CD', name: 'RD Congo', flag: '🇨🇩' },
  { code: 'TD', name: 'Tchad', flag: '🇹🇩' },
  { code: 'CF', name: 'Centrafrique', flag: '🇨🇫' },
  { code: 'MA', name: 'Maroc', flag: '🇲🇦' },
  { code: 'TN', name: 'Tunisie', flag: '🇹🇳' },
  { code: 'DZ', name: 'Algérie', flag: '🇩🇿' },
  { code: 'FR', name: 'France', flag: '🇫🇷' },
  { code: 'BE', name: 'Belgique', flag: '🇧🇪' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦' },
  { code: OTHER_COUNTRY, name: 'Autre pays', flag: '🌍' },
];

/** Pays proposés à l'inscription : seulement ceux dont les cours existent. Ajouter 'CD' avec la L1 Droit de RDC. */
export const AVAILABLE_COUNTRIES: CountryOption[] = COUNTRIES.filter((c) => c.code === PROGRAM_COUNTRY);

export function normalizeCountry(raw?: string | null): string {
  const code = String(raw || '').trim().toUpperCase();
  return COUNTRIES.some((c) => c.code === code) ? code : '';
}

export function countryName(raw?: string | null): string {
  const code = normalizeCountry(raw);
  return COUNTRIES.find((c) => c.code === code)?.name || '';
}

/** L'élève suit-il le programme ivoirien ? (pas de pays enregistré = ancien compte = Côte d'Ivoire) */
export function followsIvorianProgram(raw?: string | null): boolean {
  const code = normalizeCountry(raw);
  return !code || code === PROGRAM_COUNTRY;
}

export const OUTSIDE_PROGRAM_TEXT =
  'Les cours de KONAN suivent le programme de Côte d’Ivoire. Beaucoup de notions de maths et de physique-chimie sont les mêmes chez toi, mais pas toutes : compare avec ton cahier.';
