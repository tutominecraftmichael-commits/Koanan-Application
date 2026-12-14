/**
 * Moment de la journée, UNE seule règle pour toute l'appli (fondateur, 2026-12-14 : « il fait jour et
 * l'utilisateur est en mode nuit, c'est contradictoire ») :
 * - le ciel de l'accueil (aube, journée, crépuscule, nuit) ;
 * - « Bonjour » ou « Bonsoir » ;
 * - le thème automatique : mode nuit la nuit, mode jour le reste du temps.
 * Heures d'Afrique de l'Ouest (lever vers 6 h, coucher vers 18 h 30).
 */
export type DayPhase = 'night' | 'dawn' | 'day' | 'dusk';

export function dayPhaseAt(hour: number): DayPhase {
  if (hour >= 19 || hour < 5) return 'night';
  if (hour < 7) return 'dawn';
  if (hour < 17) return 'day';
  return 'dusk';
}

/** « Bonsoir » à partir de 17 h (crépuscule et nuit). */
export function greetingAt(hour: number): 'Bonjour' | 'Bonsoir' {
  const phase = dayPhaseAt(hour);
  return phase === 'dusk' || phase === 'night' ? 'Bonsoir' : 'Bonjour';
}

/** Thème automatique : nuit de 19 h à 5 h, jour le reste du temps. */
export function autoThemeAt(hour: number): 'dark' | 'light' {
  return dayPhaseAt(hour) === 'night' ? 'dark' : 'light';
}
