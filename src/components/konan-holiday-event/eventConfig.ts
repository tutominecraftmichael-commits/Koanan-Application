/**
 * KONAN — Configuration de l'Événement Fêtes / Noël (21 déc. 2026 → 4 janv. 2027).
 * Devise unique : « Pièce KONAN » / « Pièces KONAN ».
 * Aucun bouclier de bougie.
 */

export const HOLIDAY_START_YMD = '2026-12-21';
export const HOLIDAY_END_YMD = '2027-01-04';
export const CHRISTMAS_YMD = '2026-12-25';
export const NEW_YEAR_EVE_YMD = '2026-12-31';
export const NEW_YEAR_YMD = '2027-01-01';

export const MAX_HOLIDAY_HEARTS = 5;
export const HEART_RECHARGE_MS = 30 * 60 * 1000; // +1 vie toutes les 30 minutes
export const XP_BOOST_DURATION_MS = 15 * 60 * 1000; // 15 minutes de ×2 XP

export type HolidayPhase = 'winter_holiday' | 'christmas' | 'new_year' | 'post_event';

export type ProfileFrameId = 'frame_christmas' | 'frame_jjk';

export type HolidayQuestSubjectFilter = 'maths' | 'physique_chimie' | 'any';

export interface HolidayQuestDef {
  id: string;
  title: string;
  target: number;
  rewardCoins: number;
  subjectFilter: HolidayQuestSubjectFilter;
  /** Optionnel : quête spéciale visible uniquement à une date précise (ex. 25/12 ou 01/01). */
  onlyOnDate?: string;
}

export interface HolidayLoginRewardDef {
  day: number; // 1..7
  coins: number;
}

export type HolidayShopItemId =
  | 'heart_1'
  | 'heart_full'
  | 'quest_shield'
  | 'xp_boost_2x'
  | 'frame_christmas'
  | 'frame_jjk';

export interface HolidayShopItemDef {
  id: HolidayShopItemId;
  title: string;
  description: string;
  priceCoins: number;
  category: 'consumable' | 'frame';
  frameId?: ProfileFrameId;
}

export function formatKonanCoins(amount: number): string {
  const n = Math.max(0, Math.round(amount));
  const formatted = n.toLocaleString('fr-FR').replace(/\u202f|\u00a0/g, ' ');
  return `${formatted} ${n > 1 ? 'Pièces KONAN' : 'Pièce KONAN'}`;
}

export const HOLIDAY_LOGIN_REWARDS: readonly HolidayLoginRewardDef[] = [
  { day: 1, coins: 30 },
  { day: 2, coins: 50 },
  { day: 3, coins: 75 },
  { day: 4, coins: 100 },
  { day: 5, coins: 140 },
  { day: 6, coins: 190 },
  { day: 7, coins: 250 },
] as const;

export const HOLIDAY_QUESTS: readonly HolidayQuestDef[] = [
  {
    id: 'q_maths_5',
    title: 'Réponds correctement à 5 questions de Mathématiques',
    target: 5,
    rewardCoins: 70,
    subjectFilter: 'maths',
  },
  {
    id: 'q_pc_4',
    title: 'Réponds correctement à 4 questions de Physique-Chimie',
    target: 4,
    rewardCoins: 70,
    subjectFilter: 'physique_chimie',
  },
  {
    id: 'q_any_10',
    title: 'Cumule 10 bonnes réponses aléatoires',
    target: 10,
    rewardCoins: 120,
    subjectFilter: 'any',
  },
  {
    id: 'q_xmas_5',
    title: 'Valide 5 bonnes réponses le jour de Noël',
    target: 5,
    rewardCoins: 150,
    subjectFilter: 'any',
    onlyOnDate: CHRISTMAS_YMD,
  },
  {
    id: 'q_ny_5',
    title: 'Valide 5 bonnes réponses pour lancer 2027',
    target: 5,
    rewardCoins: 150,
    subjectFilter: 'any',
    onlyOnDate: NEW_YEAR_YMD,
  },
] as const;

export const HOLIDAY_SHOP_ITEMS: readonly HolidayShopItemDef[] = [
  {
    id: 'heart_1',
    title: '+1 Vie',
    description: 'Ajoute 1 vie pour continuer les questions de l’événement.',
    priceCoins: 40,
    category: 'consumable',
  },
  {
    id: 'heart_full',
    title: 'Recharge complète (5/5 vies)',
    description: 'Remonte immédiatement tes vies de l’événement à 5/5.',
    priceCoins: 150,
    category: 'consumable',
  },
  {
    id: 'quest_shield',
    title: 'Bouclier de quête (1 charge)',
    description: 'Compte +1 sur la quête en cas d’erreur — ne protège pas les vies.',
    priceCoins: 70,
    category: 'consumable',
  },
  {
    id: 'xp_boost_2x',
    title: 'Boost ×2 XP (15 min)',
    description: 'Double l’XP gagné pendant 15 minutes sur tes sessions.',
    priceCoins: 100,
    category: 'consumable',
  },
  {
    id: 'frame_christmas',
    title: 'Encadrement « Noël animé »',
    description: 'Bordure festive rouge, or et sapin avec flocons animés. Conservé à vie.',
    priceCoins: 250,
    category: 'frame',
    frameId: 'frame_christmas',
  },
  {
    id: 'frame_jjk',
    title: 'Encadrement « Jujutsu Kaisen »',
    description: 'Halo d’énergie occulte bleu électrique, cyan et violet animé. Conservé à vie.',
    priceCoins: 300,
    category: 'frame',
    frameId: 'frame_jjk',
  },
] as const;
