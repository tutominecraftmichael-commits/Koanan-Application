/**
 * « La Positivité » — lien d'encouragement pour les parents (étape 3, 2026-12-15) : modèle de données.
 */
import type { ParentRole } from '../../../api/_parentRules.js';

export interface ParentShareConfig {
  shareToken: string;
  isEnabled: boolean;
  /** Série de révision (bougie / jours d'affilée) — activé par défaut */
  shareStreak: boolean;
  /** Leçons terminées cette semaine — activé par défaut */
  shareLessonsCount: boolean;
  /** Prévenir quand le check-in dit Fatigué / Difficile (jamais le texte) — optionnel */
  shareEnergyAlert: boolean;
}

export interface ParentEncouragement {
  id: string;
  senderRole: ParentRole;
  generatedMessage: string;
  createdAt: string;
  isRead: boolean;
  /** Encouragement simulé (mode test) */
  test?: boolean;
}

/** Bilan de la semaine par e-mail (fondateur, 2026-12-15) : adresse masquée, en attente ou acceptée par le parent. */
export interface ParentReportState {
  email: string;
  status: 'pending' | 'confirmed';
  invitedAt?: number | null;
}

/** Ce que voit le parent (efforts positifs seulement). */
export interface ParentPublicView {
  firstName: string;
  streak?: { days: number; litToday: boolean };
  engagement?: { lessons7d: number; activeDays7: number };
  intenseDay?: boolean;
  /** Prochain envoi possible (anti-spam de 2 h) */
  nextSendAt?: number;
}
