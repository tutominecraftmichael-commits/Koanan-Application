/**
 * Ouverture de la série « Révisions » depuis n'importe quel écran (tuile de Mes matières, ligne du programme du jour).
 *
 * Historique : du 2026-12-13 au 2026-12-26, le soir se comptait aussi en minutes de vrai travail ; mini-leçons
 * finies avant la fin du temps = entraînement imposé et aucune nouvelle leçon ce soir-là. Supprimé par le fondateur
 * le 2026-12-26 (« enlever l'exercice qu'on donne quand il finit les mini-leçons rapidement ») : l'élève avance
 * librement, rien n'est bloqué.
 */

/** Ouvre la série « Révisions » (EveningPracticeHost). */
export const EVENING_EVENT = 'konan-evening-practice';

export interface EveningRequest {
  kind: 'practice';
}

export function requestEvening(detail: EveningRequest = { kind: 'practice' }): void {
  try { window.dispatchEvent(new CustomEvent(EVENING_EVENT, { detail })); } catch { /* pas de fenêtre */ }
}
