/**
 * Communauté d'entraide (étape 2, 2026-12-15) : modèle de données unique pour les deux sortes de posts.
 * - 'question' : une question de cours ou de QCM partagée depuis une mini-leçon (énoncé + propositions, jamais la réponse) ;
 * - 'checkin'  : un check-in « Comment était ta journée ? » partagé avec les amis ou la communauté.
 */
import type { AvatarConfig } from '../../lib/avatar/avatarCatalog';
import type { CheckInMood } from '../checkin/checkInLogic';

export type CommunityReaction = 'support' | 'helpful' | 'celebrate';

export interface QuestionSnapshot {
  prompt: string;
  options?: string[];
  exerciseType: string;
}

export interface CommunityAnswer {
  choice: number;
  correct: boolean;
  correctIndex: number;
  explanation?: string;
}

/** Bonne réponse envoyée au serveur à la publication (gardée par lui, jamais montrée avant de répondre). */
export interface QuestionAnswerKey {
  index: number;
  explanation?: string;
}

export interface CommunityReply {
  id: string;
  authorName: string;
  authorClass?: string;
  text: string;
  isAcceptedAnswer?: boolean;
  createdAt: string;
  /** Réponse de l'élève connecté */
  mine?: boolean;
}

export interface CommunityPost {
  id: string;
  type: 'question' | 'checkin';
  authorName: string;
  authorClass: string;
  createdAt: string; // ISO
  subject?: string;
  chapterTitle?: string;
  questionSnapshot?: QuestionSnapshot;
  mood?: CheckInMood;
  content: string;
  reactions: { support: number; helpful: number; celebrate: number };
  replies: CommunityReply[];
  // Champs d'affichage envoyés par le serveur
  /** Photo de profil vérifiée (fondateur, 2026-12-15) ; vide = initiales */
  avatar?: string;
  /** Ancien personnage (plus affiché) */
  avatarConfig?: AvatarConfig | null;
  konanId?: string;
  /** Question à laquelle les autres peuvent répondre (quiz) ; l'auteur, lui, ne répond pas à la sienne */
  answerable?: boolean;
  /** Nombre d'élèves qui ont répondu (seule chose que l'auteur voit) */
  answerCount?: number;
  /** Ma réponse et son résultat (seulement après avoir répondu) */
  myAnswer?: CommunityAnswer | null;
  visibility?: 'public' | 'friends';
  myReaction?: CommunityReaction | null;
  mine?: boolean;
  relation?: 'me' | 'friend' | 'world';
  sameClass?: boolean;
}
