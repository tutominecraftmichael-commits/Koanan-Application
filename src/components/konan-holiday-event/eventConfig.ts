/**
 * Événement Fêtes KONAN (22 déc. 2026 → 5 janv. 2027 inclus) — textes et types côté appli.
 * Les règles (vies, quêtes, prix, dates) sont tenues par le serveur : api/_holidayEvent.js.
 * Devise unique : « Pièce KONAN » / « Pièces KONAN ». Aucun bouclier de bougie.
 */
import type { StemSubjectId } from '../../lib/curriculum/types';

// Mêmes dates que le serveur (api/_holidayRules.js HOLIDAY_START / HOLIDAY_END)
export const HOLIDAY_START_YMD = '2026-12-22';
export const HOLIDAY_END_YMD = '2027-01-05';

export type HolidayPhase = 'winter_holiday' | 'christmas' | 'new_year' | 'post_event';
export type ProfileFrameId = 'frame_christmas' | 'frame_occult' | 'frame_newyear';
/** Titre affiché sous le nom (profil, fiche publique). */
export type ProfileTitleId = 'title_lumiere' | 'title_esprit' | 'title_star';
/** Fond derrière la photo du profil. */
export type ProfileBackgroundId = 'bg_nuit' | 'bg_feux';
export type ProfileCosmeticId = ProfileFrameId | ProfileTitleId | ProfileBackgroundId;
/** Emplacement porté : 'equipped' = le cadre (nom historique du champ côté serveur). */
export type CosmeticSlot = 'equipped' | 'title' | 'background';
export type HolidayShopItemId = 'heart_1' | 'heart_full' | 'second_chance' | 'quest_boost' | 'frame_occult' | 'frame_newyear' | 'title_esprit' | 'title_star' | 'bg_nuit' | 'bg_feux';
export type HolidayCategory = 'maths' | 'pc' | 'other';

export const QUESTIONS_PER_GAME = 10;

export function formatKonanCoins(amount: number): string {
  const n = Math.max(0, Math.round(amount));
  const formatted = n.toLocaleString('fr-FR').replace(/\u202f|\u00a0/g, ' ');
  return `${formatted} ${n > 1 ? 'Pièces KONAN' : 'Pièce KONAN'}`;
}

/** Quêtes du jour : libellés (les objectifs et récompenses viennent du serveur). */
export const QUEST_LABELS: Record<string, string> = {
  maths_5: 'Réussis 8 questions de Mathématiques',
  pc_4: 'Réussis 6 questions de Physique-Chimie',
  any_10: 'Réussis 20 questions, toutes matières',
  xmas_5: 'Quête de Noël : réussis 10 questions',
  ny_5: 'Quête du Nouvel An : réussis 10 questions',
};

export const SHOP_LABELS: Record<HolidayShopItemId, { title: string; description: string }> = {
  heart_1: { title: '+1 vie', description: 'Une vie de plus pour continuer à jouer.' },
  heart_full: { title: 'Recharge complète', description: 'Tes vies remontent tout de suite à 5/5.' },
  second_chance: {
    title: '2e chance',
    description: 'Après une erreur, retente la question : réussie, elle compte +1 sur ta quête. Ne protège pas les vies.',
  },
  quest_boost: { title: 'Boost ×2 (15 min)', description: 'Chaque bonne réponse compte double sur tes quêtes de l’événement.' },
  frame_occult: { title: 'Cadre « Énergie occulte »', description: 'Aura bleu électrique, cyan et violet. Gardé à vie.' },
  frame_newyear: { title: 'Cadre « Feux du Nouvel An »', description: 'Anneau doré et feux d’artifice qui éclatent autour de ta photo. Gardé à vie.' },
  title_esprit: { title: 'Titre « Esprit de Noël »', description: 'Affiché sous ton nom. Gardé à vie.' },
  title_star: { title: 'Titre « Star du Nouvel An »', description: 'Affiché sous ton nom. Gardé à vie.' },
  bg_nuit: { title: 'Fond « Nuit de Noël »', description: 'Derrière ta photo de profil et sur ta ligne de la ligue. Gardé à vie.' },
  bg_feux: { title: 'Fond « Feux d’artifice »', description: 'Derrière ta photo de profil et sur ta ligne de la ligue. Gardé à vie.' },
};

export const FRAME_LABELS: Record<ProfileFrameId, string> = {
  frame_christmas: 'Noël animé',
  frame_occult: 'Énergie occulte',
  frame_newyear: 'Feux du Nouvel An',
};
export const TITLE_LABELS: Record<ProfileTitleId, string> = {
  title_lumiere: 'Lumière des Fêtes',
  title_esprit: 'Esprit de Noël',
  title_star: 'Star du Nouvel An',
};
export const BACKGROUND_LABELS: Record<ProfileBackgroundId, string> = {
  bg_nuit: 'Nuit de Noël',
  bg_feux: 'Feux d’artifice',
};
export const ALL_FRAMES: ProfileFrameId[] = ['frame_christmas', 'frame_newyear', 'frame_occult'];
export const ALL_TITLES: ProfileTitleId[] = ['title_lumiere', 'title_esprit', 'title_star'];
export const ALL_BACKGROUNDS: ProfileBackgroundId[] = ['bg_nuit', 'bg_feux'];
/** Récompenses exclusives du chemin des 7 lanternes (jamais en boutique). */
export const PATH_COSMETICS: ProfileCosmeticId[] = ['frame_christmas', 'title_lumiere'];
export const isTitleId = (v: unknown): v is ProfileTitleId => typeof v === 'string' && (ALL_TITLES as string[]).includes(v);
export const isBackgroundId = (v: unknown): v is ProfileBackgroundId => typeof v === 'string' && (ALL_BACKGROUNDS as string[]).includes(v);
export const isFrameId = (v: unknown): v is ProfileFrameId => typeof v === 'string' && (ALL_FRAMES as string[]).includes(v);

/** Matières qui comptent pour la quête Maths ou Physique-Chimie (liste exacte, pas de devinette sur le nom). */
const MATHS_SUBJECTS = new Set<string>([
  'maths', 'lmd_algebre', 'lmd_analyse', 'lmd_logique_math', 'lmd_stat_descriptive',
  'lmd_structures_algebriques', 'lmd_geometrie_diff', 'lmd_analyse_convexe', 'lmd_analyse_2', 'lmd_analyse_3',
]);
const PC_SUBJECTS = new Set<string>([
  'physique_chimie', 'lmd_optique_geometrique', 'lmd_electrostatique', 'lmd_electrocinetique', 'lmd_mecanique_point', 'lmd_thermodynamique', 'lmd_filtrage_analogique',
]);

export function categoryOfSubject(subjectId: StemSubjectId | string): HolidayCategory {
  if (MATHS_SUBJECTS.has(subjectId)) return 'maths';
  if (PC_SUBJECTS.has(subjectId)) return 'pc';
  return 'other';
}

/** Vue de l'événement renvoyée par le serveur (holiday_*). */
export interface HolidayQuestView {
  id: string;
  cat: 'maths' | 'pc' | 'any';
  target: number;
  coins: number;
  special: boolean;
  lantern: boolean;
  progress: number;
  claimed: boolean;
}

export interface HolidayView {
  day: string;
  phase: HolidayPhase;
  active: boolean;
  preview: boolean;
  serverNow: number;
  gold: number;
  hearts: number;
  maxHearts: number;
  nextHeartMs: number;
  chances: number;
  boostMs: number;
  quests: HolidayQuestView[];
  login: { count: number; claimedToday: boolean; nextIndex: number; rewards: number[] };
  lanterns: string[];
  lanternsForFrame: number;
  pathClaimed: boolean;
  /** Récompenses de profil possédées (cadres, titres, fonds) et portées dans chaque emplacement. */
  frames: { owned: ProfileCosmeticId[]; equipped: ProfileFrameId | null; title?: ProfileTitleId | null; background?: ProfileBackgroundId | null };
  prices: Record<HolidayShopItemId, number>;
  /** Pièces bonus : 1 par bonne réponse une fois toutes les quêtes du jour finies (plafond par jour). */
  bonus?: { active: boolean; today: number; max: number; perCorrect: number; cats?: string[] };
}

export const HOLIDAY_ERRORS: Record<string, string> = {
  NOT_ENOUGH_GOLD: 'Pas assez de Pièces KONAN.',
  HEARTS_FULL: 'Tes vies sont déjà à 5/5.',
  ALREADY_OWNED: 'Tu l’as déjà.',
  NOT_OWNED: 'Tu ne l’as pas encore.',
  ALREADY_CLAIMED: 'Déjà récupéré.',
  NOT_DONE: 'Pas encore terminé.',
  EVENT_CLOSED: 'L’événement est terminé.',
  NO_HEARTS: 'Plus de vies pour l’événement.',
  TOO_FAST: 'Doucement, prends le temps de lire la question.',
  NETWORK: 'Pas de connexion. Réessaie dans un instant.',
};
