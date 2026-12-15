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
  avatarConfig?: AvatarConfig | null;
  konanId?: string;
  visibility?: 'public' | 'friends';
  myReaction?: CommunityReaction | null;
  mine?: boolean;
  relation?: 'me' | 'friend' | 'world';
  sameClass?: boolean;
}
