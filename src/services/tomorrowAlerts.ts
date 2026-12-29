/**
 * Notifications « Pour demain » (étape 2, fondateur 2026-12-25) : avant de déposer les alertes, l'appli calcule
 * la quête de chacun des 14 prochains soirs (même calcul que l'accueil) et l'heure d'envoi (1 h après la fin
 * des cours, 18 h sans cours). Interrupteur éteint : rien ne change.
 * Rendez-vous avec KONAN (2026-12-29) : leurs notifications sont ajoutées ici aussi.
 * Chargé à la demande (calcul des quêtes et cours), jamais au démarrage de l'appli.
 */
import type { CurriculumGradeLevel } from '../lib/curriculum/types';
import { tomorrowPlanMode } from '../lib/questTime';
import type { AlertPlanInput } from './pushQueueService';
import { rendezvousAlertPlan } from './rendezvousAlerts';

const PLAN_DAYS = 14;

export async function withTomorrowPlan(base: AlertPlanInput, cardsUid: string, grade: CurriculumGradeLevel | null): Promise<AlertPlanInput> {
  const rendezvous = rendezvousAlertPlan(cardsUid, PLAN_DAYS);
  const input = rendezvous ? { ...base, rendezvous } : base;
  if (!tomorrowPlanMode()) return input;
  const { tomorrowAlertDays } = await import('../lib/dailyQuests');
  const timetable = { subjects: input.subjects || [], classSlots: input.classSlots || [], grade, rhythm: input.preferences?.burnoutPlan };
  try {
    const { loadSubjectCards } = await import('../features/v2/useSubjectCards');
    const cards = grade ? await loadSubjectCards(cardsUid, grade) : [];
    return { ...input, pourDemain: tomorrowAlertDays(cardsUid, cards, timetable, PLAN_DAYS) };
  } catch {
    // Cours illisibles (hors ligne) : la notification part quand même, sans le détail des matières
    return { ...input, pourDemain: tomorrowAlertDays(cardsUid, [], timetable, PLAN_DAYS) };
  }
}
