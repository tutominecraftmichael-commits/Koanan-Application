import type { StudyPacing, PlanTier } from '../types';

/**
 * Paliers d'abonnements officiels pour KOUNAN SaaS
 */
export type { PlanTier };

/**
 * Méthodes de la version GRATUITE (Tier: 'free') : 1 seule active à la fois.
 */
export const FREE_METHODS: readonly StudyPacing[] = [
  'pomodoro',
  'two_minutes_rule',
  'active_recall',
  'spaced_repetition',
  'active_recall_spaced',
] as const;

/**
 * Méthodes réservées à KONAN PRO : Feynman à l'oral (3 vocaux par jour) et Time Blocking (mode concentration).
 * La combinaison de méthodes (jusqu'à 3) est aussi réservée au Pro.
 */
export const PRO_METHODS: readonly StudyPacing[] = ['feynman', 'time_blocking'] as const;

/**
 * Fonctionnalités exclusives à la version PLUS (Tier: 'plus')
 * - Sélection de l'objectif académique (Major, Mention, etc.)
 * - Système de parrainage / invitation de camarades (jusqu'à 4 invités)
 * (Musiques de concentration retirées le 2026-11-23, décision du fondateur.)
 */
export const PLUS_FEATURES = [
  'academic_goals',
  'group_invitations',
] as const;

export type PlusFeature = typeof PLUS_FEATURES[number];

/**
 * Fonctionnalités exclusives à la version PRO (Tier: 'pro')
 */
export const PRO_FEATURES = [
  'combined_methods',
  'coefficients_recommendation',
  'study_reminders_30m',
  'unlimited_pdf_imports',
] as const;

export type ProFeature = typeof PRO_FEATURES[number];

export interface PlanDetails {
  id: PlanTier;
  name: string;
  tagline: string;
  priceLabel: string;
  periodLabel: string;
  priceAmount: number;
  maxPdfImports: number;
  maxConcurrentMethods: number;
  allowedMethods: readonly StudyPacing[];
  isPurchaseActive: boolean; // Actuellement désactivé pour Pro & Plus (Mobile Money en intégration)
  paymentProviders: string[];
}

/**
 * PRIX (F CFA), fixés par le fondateur le 2026-12-31. 6 mois = le prix de 5 mois (1 mois offert).
 * Le serveur a les mêmes montants (PRICES, api/_subscriptionRules.js) : scripts/testSaspay.mjs vérifie l'égalité.
 */
export const PLAN_PRICES = {
  pro: { monthly: 3300, semester: 16500 },
  plus: { monthly: 7500, semester: 37500 },
} as const;

const paidTagline = (p: { monthly: number; semester: number }) => `${formatFcfa(p.monthly)} F CFA / mois • ${formatFcfa(p.semester)} F CFA / semestre • Paiement Wave ou Orange Money`;

export const PLAN_DETAILS: Record<PlanTier, PlanDetails> = {
  free: {
    id: 'free',
    name: 'KONAN Gratuit',
    tagline: 'Autonomie académique essentielle',
    priceLabel: '0 F',
    periodLabel: 'Gratuit à vie',
    priceAmount: 0,
    maxPdfImports: 3, // Limité à 3 imports / générations pour le modèle Gratuit
    maxConcurrentMethods: 1, // 1 seule méthode à la fois
    allowedMethods: FREE_METHODS,
    isPurchaseActive: true,
    paymentProviders: [],
  },
  pro: {
    id: 'pro',
    name: 'KONAN PRO',
    tagline: paidTagline(PLAN_PRICES.pro),
    priceLabel: `${formatFcfa(PLAN_PRICES.pro.monthly)} F`,
    periodLabel: 'CFA / mois',
    priceAmount: PLAN_PRICES.pro.monthly,
    maxPdfImports: 99,
    maxConcurrentMethods: 3,
    allowedMethods: [...FREE_METHODS, ...PRO_METHODS],
    isPurchaseActive: true, // Paiement Wave / Orange Money (api/subscription.js, interrupteur KONAN_PAYMENTS)
    paymentProviders: [],
  },
  plus: {
    id: 'plus',
    name: 'KONAN PLUS',
    tagline: paidTagline(PLAN_PRICES.plus),
    priceLabel: `${formatFcfa(PLAN_PRICES.plus.monthly)} F`,
    periodLabel: 'CFA / mois',
    priceAmount: PLAN_PRICES.plus.monthly,
    maxPdfImports: 3,
    maxConcurrentMethods: 1,
    allowedMethods: FREE_METHODS,
    isPurchaseActive: false, // Compte Plus disponible bientôt
    paymentProviders: [],
  },
};

// ============================================================================
// GRILLE AFFICHÉE AUX ÉLÈVES (inscription + page d'accueil) — source unique
// Prix en F CFA. Les descriptions décrivent ce que l'application fait VRAIMENT aujourd'hui.
// ============================================================================

export type BillingPeriod = 'monthly' | 'semester';

/** Un semestre = 6 mois. */
export const SEMESTER_MONTHS = 6;

export interface DisplayPlanFeature {
  title: string;
  detail?: string;
}

export interface DisplayPlan {
  id: PlanTier;
  name: string;
  tagline: string;
  /** Prix par période de paiement (F CFA). */
  prices: Record<BillingPeriod, number>;
  /** Palier dont celui-ci reprend tout (affiché « Tout X, plus : »). */
  includesLabel: string;
  features: DisplayPlanFeature[];
  /** Note courte sous le prix (offre de lancement, disponibilité…). */
  note?: string;
  available: boolean;
  recommended?: boolean;
}

export const DISPLAY_PLANS: DisplayPlan[] = [
  {
    id: 'free',
    name: 'KONAN Gratuit',
    tagline: 'Pour bien démarrer',
    prices: { monthly: 0, semester: 0 },
    includesLabel: 'Inclus :',
    available: true,
    features: [
      { title: 'Ton emploi du temps importé', detail: 'PDF, photo ou texte : 3 imports.' },
      { title: 'Cours guidés du programme officiel', detail: 'Seconde à Terminale, Licence 1 et Licence 2 (ENTD & SRIT) : mini-leçons, QCM et rattrapage de tes erreurs.' },
      { title: 'Quêtes du jour et bougie quotidienne', detail: 'Des objectifs de révision chaque jour avec rappels automatiques.' },
      { title: 'KONAN retient tes erreurs', detail: 'Il te les repose au bon moment, dans « Révisions ».' },
      { title: 'Ligue de la semaine', detail: 'Gagne des XP et affronte 16 élèves, de Bronze à Perle.' },
      { title: 'Un rythme de travail réglé pour toi', detail: 'Des pauses au bon moment, rien à choisir.' },
    ],
  },
  {
    id: 'pro',
    name: 'KONAN PRO',
    tagline: 'Pour progresser vite',
    prices: PLAN_PRICES.pro,
    includesLabel: 'Tout le Gratuit, plus :',
    note: 'Wave, Orange Money, MTN, Moov',
    available: true,
    recommended: true,
    features: [
      { title: 'Préparation aux devoirs (Seconde, Première, Terminale, Licence 1 et Licence 2 ENTD et SRIT)', detail: 'Séries de 30 questions, sujets de 2 h au format officiel, copie corrigée sur 20. 8 sujets et 8 corrections par mois.' },
      { title: 'Mode « Je ne comprends pas »', detail: 'KONE, le meilleur ami de KONAN, devient ton professeur particulier : il t’explique, te fait faire des exercices et vérifie que tu as compris. Toutes les matières, 150 messages et 30 réponses à voix haute par mois (30 messages par jour au plus).' },
      { title: 'Méthode Feynman à l’oral', detail: 'Explique ta leçon à voix haute après tes mini-leçons, KONE te corrige : 3 vocaux par jour.' },
      { title: 'Change ton emploi du temps quand tu veux', detail: 'PDF, photo ou texte, 8 lectures par jour au plus.' },
    ],
  },
  {
    id: 'plus',
    name: 'KONAN PLUS',
    tagline: 'Pour viser l’excellence',
    prices: PLAN_PRICES.plus,
    includesLabel: 'Tout le Pro, plus :',
    note: 'Wave, Orange Money, MTN, Moov',
    available: true,
    features: [
      { title: 'KONE s’adapte à ton objectif', detail: '12 de moyenne, une mention ou major : sa façon de te parler, son exigence et tes devoirs changent.' },
      { title: 'Deux fois plus de KONE', detail: '300 messages et 60 réponses à voix haute par mois (100 messages par jour au plus).' },
      { title: 'Photo de ton exercice', detail: 'Prends-le en photo : KONE le lit et t’explique la méthode (20 photos par jour).' },
      { title: 'Pose ta question à l’oral', detail: 'Parle à KONE au lieu d’écrire.' },
      { title: 'Corrige n’importe quel devoir en photo', detail: 'L’énoncé de ton professeur + ta copie : note sur 20 et correction détaillée (12 par mois, 3 par jour au plus).' },
      { title: 'Plus de devoirs corrigés', detail: '12 sujets et 12 corrections par mois, au lieu de 8.' },
      { title: 'Planning réglé sur ton objectif', detail: 'Tes moyennes → où gagner tes points, matière par matière, et plus de séances là où ça rapporte.' },
      // « Pack groupe » retiré le 2026-11-24 : pas encore construit, on ne vend pas ce qui ne marche pas
    ],
  },
];

/**
 * KONAN Plus visible et EN VENTE depuis le 2026-11-24 (choix du fondateur) : fiche des tarifs, fiche des
 * formules et bouton « KONAN Plus » des Paramètres. Remettre à false (et retirer 'plus' de SELLABLE_TIERS,
 * api/_subscriptionRules.js) pour le cacher de nouveau.
 */
export const PLUS_VISIBLE = true;

/**
 * Paiement ouvert aux élèves ? Tant que c'est false, KONAN Pro est OFFERT (activation libre, comme avant) :
 * la fiche des tarifs l'annonce « Offert pendant le lancement ». À passer à true en même temps que KONAN_PAYMENTS=on
 * et PAYMENTS_ALLOWED_IN_CODE (api/_subscriptionRules.js). Éteint le 2026-11-16, rallumé le 2026-11-22
 * (Pro payant). Depuis le 2026-11-22 au soir : Pro vendu à TOUTES les classes de Côte d'Ivoire ; celles qui
 * n'ont pas encore les cours sont prévenues avant de payer (PRO_NO_COURSES_NOTICE).
 */
export const PAYMENTS_OPEN = true;

/** Avertissement montré AVANT de payer Pro aux classes qui n'ont pas encore les cours guidés ni les devoirs. */
export const PRO_NO_COURSES_NOTICE =
  'Ta classe n’a pas encore les cours guidés ni la préparation aux devoirs dans KONAN. '
  + 'Avec Pro, tu as le mode « Je ne comprends pas » (KONE dans toutes les matières, 150 messages par mois), '
  + 'la méthode Feynman à l’oral et ton emploi du temps à changer quand tu veux, mais pas encore de cours.';

/** Même avertissement pour l'élève d'un pays dont les cours ne sont pas prêts (fondateur, 2026-12-28 : « on va prévenir l'élève »). */
export const PRO_OUTSIDE_PROGRAM_NOTICE =
  'Les cours et les devoirs de KONAN suivent le programme de Côte d’Ivoire, pas celui de ton pays. '
  + 'Beaucoup de notions de maths et de physique-chimie sont les mêmes, mais pas toutes.';

/**
 * KONAN Famille : 4 places KONAN Plus au prix de 2, 15 000 F par mois (fondateur, 2026-12-31 ; 3 élèves peuvent la prendre).
 */
export const FAMILY_PLAN = { monthly: 15_000, seats: 4 } as const;
/**
 * PAS en vente tant que le suivi des parents n'existe pas. À passer à true en même temps que FAMILY_ON_SALE
 * (api/_subscriptionRules.js) : testFamille.mjs vérifie que les deux sont pareils.
 */
export const FAMILY_OPEN: boolean = false;

/** « 1 200 » : séparateur des milliers à la française. */
export function formatFcfa(amount: number): string {
  return amount.toLocaleString('fr-FR').replace(/ | /g, ' ');
}

/**
 * Vérifie si une méthode d'apprentissage fait partie du palier Gratuit
 */
export function isFreeMethod(method: StudyPacing | string): boolean {
  return FREE_METHODS.includes(method as StudyPacing);
}

/**
 * Vérifie si une méthode est exclusive au palier Pro
 */
export function isProMethod(method: StudyPacing | string): boolean {
  return PRO_METHODS.includes(method as StudyPacing);
}

/**
 * Vérifie si une méthode d'apprentissage est autorisée pour un palier donné
 * En PRO ou PLUS, toutes les méthodes sont autorisées.
 */
export function isMethodAllowedForTier(method: StudyPacing | string, tier: PlanTier = 'free'): boolean {
  if (tier === 'pro' || tier === 'plus') {
    return true;
  }
  return isFreeMethod(method);
}

/**
 * Vérifie si l'utilisateur peut importer un nouvel emploi du temps PDF
 * Illimité en Pro/Plus, limité aux quotas du modèle Gratuit en Free.
 */
export function canImportPdfSchedule(tier: PlanTier = 'free', currentImportCount: number = 0): boolean {
  if (tier === 'pro' || tier === 'plus') return true;
  return currentImportCount < PLAN_DETAILS.free.maxPdfImports;
}

/**
 * Nombre maximal de méthodes combinables pour un palier (jusqu'à 3 en Pro/Plus, 1 en Free)
 */
export function getMaxMethodsForTier(tier: PlanTier = 'free'): number {
  if (tier === 'pro' || tier === 'plus') return 3;
  return 1;
}
