/**
 * Amis (2026-11-17) : demandes par ID KONAN, réponses, fiche publique, confidentialité.
 * Tout passe par le serveur (/api/league, actions « amis ») : il vérifie l'élève connecté et écrit seul.
 */
import { auth } from '../lib/firebase';
import type { AvatarConfig } from '../lib/avatar/avatarCatalog';

export interface FriendCard {
  konanId: string;
  name: string;
  avatar?: string;
  avatarConfig?: AvatarConfig | null;
  /** Classe (« Première C »), visible de tous comme dans la ligue */
  classLabel?: string;
  /** Appli ouverte il y a moins de 10 minutes */
  online?: boolean;
  relation: 'self' | 'friend' | 'outgoing' | 'incoming' | 'none';
  /** Profil réservé aux amis : seuls le nom, la photo et l'ID sont visibles */
  limited?: boolean;
  totalXp?: number;
  friendsCount?: number;
  tier?: 'free' | 'pro' | 'plus';
  division?: string | null;
  /** Série de la bougie (jours d'affilée) et bougie allumée aujourd'hui */
  streak?: number;
  litToday?: boolean;
  canRequest?: boolean;
  at?: number;
  /** Événement Fêtes : cadre, titre et fond de profil portés (ids vérifiés par le serveur) */
  frame?: string | null;
  title?: string | null;
  background?: string | null;
}
export interface FriendNotice { id: string; kind: 'request' | 'accepted' | 'declined'; at: number; from: FriendCard }
export interface FriendsState {
  /** Empreinte de la fiche d'amitié : renvoyée au serveur, qui répond « rien de nouveau » en une seule lecture */
  sig?: string;
  me: { konanId: string; friendsCount: number; totalXp: number };
  friends: FriendCard[];
  incoming: FriendCard[];
  outgoing: FriendCard[];
  notices: FriendNotice[];
  privacy: { allowRequests: boolean; profileVisibility: 'all' | 'friends' };
}

const LOCAL_PRIVACY_KEY = 'konan_friend_privacy';

export function readLocalFriendPrivacy(): FriendsState['privacy'] {
  try {
    const raw = localStorage.getItem(LOCAL_PRIVACY_KEY);
    if (!raw) return { allowRequests: true, profileVisibility: 'all' };
    const parsed = JSON.parse(raw);
    return {
      allowRequests: parsed?.allowRequests !== false,
      profileVisibility: parsed?.profileVisibility === 'friends' ? 'friends' : 'all',
    };
  } catch {
    return { allowRequests: true, profileVisibility: 'all' };
  }
}

export function writeLocalFriendPrivacy(patch: Partial<FriendsState['privacy']>): FriendsState['privacy'] {
  const next: FriendsState['privacy'] = {
    ...readLocalFriendPrivacy(),
    ...(patch.allowRequests !== undefined ? { allowRequests: Boolean(patch.allowRequests) } : {}),
    ...(patch.profileVisibility !== undefined ? { profileVisibility: patch.profileVisibility === 'friends' ? 'friends' : 'all' } : {}),
  };
  try {
    localStorage.setItem(LOCAL_PRIVACY_KEY, JSON.stringify(next));
  } catch {
    /* ignore storage error */
  }
  return next;
}

/** Messages clairs pour chaque refus du serveur. */
export const FRIEND_ERRORS: Record<string, string> = {
  NOT_FOUND: 'Aucun élève avec cet ID. Vérifie les 6 chiffres (ex. KN-123456).',
  SELF: 'C’est ton propre ID !',
  ALREADY_FRIENDS: 'Vous êtes déjà amis.',
  ALREADY_SENT: 'Ta demande est déjà envoyée : attends sa réponse.',
  REQUESTS_CLOSED: 'Cet élève ne reçoit pas de demandes d’ami.',
  DAILY_LIMIT: 'Tu as envoyé beaucoup de demandes aujourd’hui. Réessaie demain.',
  TOO_MANY_PENDING: 'Trop de demandes en attente pour l’instant.',
  TOO_MANY_FRIENDS: 'La liste d’amis est pleine (200 amis au plus).',
  NO_REQUEST: 'Cette demande n’existe plus.',
};
export const friendErrorMessage = (code?: string) => FRIEND_ERRORS[code || ''] || 'Les amis ne répondent pas pour le moment. Réessaie dans un instant.';

export type FriendApiResult<T> =
  | { ok: true; data: T; error?: string }
  | { ok: false; data?: undefined; error: string };

async function waitForAuthUser() {
  if (!auth) return null;
  if (auth.currentUser) return auth.currentUser;
  await Promise.race([
    auth.authStateReady().catch(() => { }),
    new Promise((r) => setTimeout(r, 4000)),
  ]);
  return auth.currentUser;
}

/** Appel authentifié à /api/league (aussi utilisé par la communauté, src/features/community/communityApi.ts). */
export async function call<T>(body: Record<string, unknown>): Promise<FriendApiResult<T>> {
  const user = await waitForAuthUser();
  if (!user) return { ok: false, error: 'UNAUTHORIZED' };
  const attempt = async (refresh: boolean) => {
    const token = await user.getIdToken(refresh);
    const res = await fetch('/api/league', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(body),
    });
    let json: any = {};
    try { json = await res.json(); } catch { /* réponse vide */ }
    return { res, json };
  };
  try {
    let { res, json } = await attempt(false);
    if (res.status === 401) ({ res, json } = await attempt(true));
    if (res.ok && json?.success) return { ok: true, data: json as T };
    return { ok: false, error: String(json?.error || `HTTP ${res.status}`) };
  } catch {
    return { ok: false, error: 'NETWORK' };
  }
}

/** Demandes, réponses ou messages arrivés depuis l'empreinte `sig` ? null = rien de nouveau. */
export async function fetchFriendsIfChanged(sig: string): Promise<FriendApiResult<FriendsState | null>> {
  const r = await call<Partial<FriendsState> & { unchanged?: boolean }>({ action: 'friends', sig });
  if (!r.ok) return { ok: false, error: r.error || 'UNKNOWN' };
  return { ok: true, data: r.data?.unchanged ? null : toFriendsState(r.data || {}) };
}

export async function fetchFriends(): Promise<FriendApiResult<FriendsState>> {
  const r = await call<Partial<FriendsState>>({ action: 'friends' });
  if (!r.ok) return { ok: false, error: r.error || 'UNKNOWN' };
  return { ok: true, data: toFriendsState(r.data || {}) };
}

function toFriendsState(raw: Partial<FriendsState>): FriendsState {
  const localPriv = readLocalFriendPrivacy();
  const privacy: FriendsState['privacy'] = raw.privacy && typeof raw.privacy === 'object'
    ? writeLocalFriendPrivacy({
      allowRequests: raw.privacy.allowRequests !== false,
      profileVisibility: raw.privacy.profileVisibility === 'friends' ? 'friends' : 'all',
    })
    : localPriv;
  return {
    sig: typeof raw.sig === 'string' ? raw.sig : '',
    me: {
      konanId: raw.me?.konanId || '',
      friendsCount: Number(raw.me?.friendsCount) || 0,
      totalXp: Number(raw.me?.totalXp) || 0,
    },
    friends: Array.isArray(raw.friends) ? raw.friends : [],
    incoming: Array.isArray(raw.incoming) ? raw.incoming : [],
    outgoing: Array.isArray(raw.outgoing) ? raw.outgoing : [],
    notices: Array.isArray(raw.notices) ? raw.notices : [],
    privacy,
  };
}

export const fetchPublicProfile = (konanId: string) => call<{ profile: FriendCard }>({ action: 'profile', konanId });
export const sendFriendRequest = (konanId: string) => call<{ status: 'sent' | 'friends'; profile?: FriendCard }>({ action: 'friend_request', konanId });
export const respondFriendRequest = (konanId: string, accept: boolean) => call<{ status: string }>({ action: 'friend_respond', konanId, accept });
export const removeFriend = (konanId: string) => call<{ status: string }>({ action: 'friend_remove', konanId });
export const clearFriendNotices = () => call<{ status: string }>({ action: 'friend_clear_notices' });

export async function saveFriendPrivacy(privacy: Partial<FriendsState['privacy']>): Promise<FriendApiResult<{ status: string; privacy: FriendsState['privacy'] }>> {
  const savedLocal = writeLocalFriendPrivacy(privacy);
  await call<{ status: string }>({ action: 'privacy', ...savedLocal }).catch(() => null);
  return { ok: true, data: { status: 'saved', privacy: savedLocal } };
}

// ============================================================================
// OR (GOLD) & QUÊTES D'XP EN DUO ENTRE AMIS (HEBDOMADAIRES)
// ============================================================================

export type FriendQuestStatus = 'pending' | 'active' | 'completed' | 'expired' | 'declined';
export type QuestTierId = 'bronze' | 'silver' | 'gold' | 'diamond';

export interface QuestTierOption {
  id: QuestTierId;
  label: string;
  targetXp: number;
  rewardGold: number;
}

export const QUEST_DURATION_DAYS = 6;

export const QUEST_TIERS: QuestTierOption[] = [
  { id: 'bronze', label: 'Rapide', targetXp: 500, rewardGold: 100 },
  { id: 'silver', label: 'Classique', targetXp: 1000, rewardGold: 200 },
  { id: 'gold', label: 'Intensif', targetXp: 1750, rewardGold: 350 },
  { id: 'diamond', label: 'Légende', targetXp: 2500, rewardGold: 500 },
];

export interface FriendQuestParticipant {
  konanId: string;
  name: string;
  avatar?: string;
  avatarConfig?: AvatarConfig | null;
  accepted: boolean;
  xpContributed: number;
}

export interface FriendQuest {
  id: string;
  weekId: string;
  tierId?: QuestTierId;
  status: FriendQuestStatus;
  targetXp: number;
  rewardGold: number;
  expiresAt: number;
  createdAt: number;
  completedAt: number | null;
  myRole: 'A' | 'B';
  me: FriendQuestParticipant;
  partner: FriendQuestParticipant;
  claimedByMe: boolean;
  partnerClaimed: boolean;
  lastNudgeAt: number;
}

export interface QuestNotice {
  id: string;
  kind: 'quest_invite' | 'quest_accepted' | 'quest_declined' | 'quest_completed' | 'quest_nudge';
  questId: string;
  at: number;
  fromName: string;
  fromKonanId: string;
  fromAvatar?: string;
  message: string;
  targetXp: number;
  rewardGold: number;
  pending: boolean;
}

export interface QuestState {
  gold: number;
  weekId: string;
  weekEndsAt: number;
  activeQuest: FriendQuest | null;
  outgoingQuest: FriendQuest | null;
  incomingQuests: FriendQuest[];
  expiredQuest: FriendQuest | null;
  questNotices: QuestNotice[];
}

export const QUEST_ERRORS: Record<string, string> = {
  NOT_FOUND: 'Impossible de trouver cette quête ou cet ami.',
  SELF: 'Tu ne peux pas faire une quête en duo avec toi-même.',
  NOT_FRIENDS: 'Vous devez d’abord être amis pour lancer une quête ensemble.',
  ALREADY_IN_QUEST: 'Tu participes déjà à une quête en cours.',
  PARTNER_BUSY: 'Cet ami participe déjà à une quête en cours.',
  ALREADY_PROPOSED: 'Tu as déjà envoyé une proposition à cet ami.',
  OUTGOING_EXISTS: 'Tu as déjà une proposition en attente. Annule-la d’abord pour choisir un autre ami.',
  QUEST_NOT_PENDING: 'Cette invitation n’est plus en attente.',
  QUEST_EXPIRED: 'Les 6 jours de cette quête sont déjà écoulés.',
  QUEST_NOT_ACTIVE: 'Cette quête n’est pas active.',
  NOT_COMPLETED: 'L’objectif d’XP n’est pas encore atteint.',
  ALREADY_CLAIMED: 'Tu as déjà réclamé tes pièces d’or pour cette quête.',
  NUDGE_COOLDOWN: 'Tu as déjà relancé ton ami récemment. Tu peux quand même lui envoyer un message WhatsApp !',
  FORBIDDEN: 'Tu n’as pas accès à cette action.',
};

export const questErrorMessage = (code?: string) =>
  QUEST_ERRORS[code || ''] || 'Impossible de joindre le serveur des quêtes pour le moment. Réessaie dans un instant.';

// ---------------------------------------------------------------------------
// Quêtes du jour (2026-12-08) : un coffre par quête finie, tiré par le serveur après vérification des minutes
// ---------------------------------------------------------------------------
export interface DailyClaimResult { gold?: number; rewardGold?: number; error?: string }

/** Paie la quête « Importe ton emploi du temps » (une seule fois). */
export async function claimImportQuest(): Promise<DailyClaimResult> {
  const r = await call<DailyClaimResult>({ action: 'daily_import_claim' });
  return r.ok ? r.data || {} : { error: r.error || 'UNKNOWN' };
}
export interface DailyChest {
  rarity: 'rare' | 'super_rare' | 'epique' | 'legendaire';
  kind: 'gold' | 'energy' | 'skin';
  gold?: number;
  energy?: number | 'full';
  itemId?: string;
}
/**
 * Ouvre le coffre d'une quête finie (mini-leçons vérifiées et tirage faits par le serveur).
 * Erreurs : NOT_ENOUGH (mini-leçons pas encore reçues), DAILY_LIMIT, BAD_QUEST.
 */
export async function openQuestChest(subjectKey: string, target: number): Promise<{ chest?: DailyChest; gold?: number; alreadyOpened?: boolean; error?: string }> {
  const r = await call<{ chest?: DailyChest; gold?: number; alreadyOpened?: boolean }>({ action: 'daily_chest', subjectKey, target });
  return r.ok ? r.data || {} : { error: r.error || 'UNKNOWN' };
}

/** Coffres déjà ouverts aujourd'hui (par le serveur) et quête d'import. */
export async function fetchDailyQuestState(): Promise<{ chests: Record<string, DailyChest>; importClaimed: boolean; gold?: number } | null> {
  const r = await call<{ chests?: Record<string, DailyChest>; importClaimed?: boolean; gold?: number }>({ action: 'daily_state' });
  if (!r.ok || !r.data) return null;
  return { chests: r.data.chests && typeof r.data.chests === 'object' ? r.data.chests : {}, importClaimed: Boolean(r.data.importClaimed), gold: r.data.gold };
}

// ---------------------------------------------------------------------------
// Fil de la communauté (2026-12-09) : réussites du monde entier, « J'aime », commentaires entre amis
// ---------------------------------------------------------------------------
export interface FeedComment { name: string; text: string; at: number; mine: boolean }
export type FeedReaction = 'bravo' | 'clap' | 'fire' | 'strong' | 'wow';
/** Réagir (ou retirer sa réaction avec null). */
export async function reactFeedItem(id: string, reaction: FeedReaction | null): Promise<{ reactions?: Record<string, number>; myReaction?: FeedReaction | null; error?: string }> {
  const r = await call<{ reactions?: Record<string, number>; myReaction?: FeedReaction | null }>({ action: 'feed_react', id, reaction });
  return r.ok ? r.data || {} : { error: r.error || 'UNKNOWN' };
}
/**
 * Photo de profil (fondateur, 2026-12-15) : vérifiée par le serveur avant d'être montrée aux autres.
 * 'ok' acceptée · 'refused' inappropriée · 'pending' vérification impossible pour l'instant (refaite plus tard).
 */
export async function checkProfilePhoto(smallPhoto: string): Promise<'ok' | 'refused' | 'pending' | 'limit'> {
  const r = await call<{ ok?: boolean; pending?: boolean }>({ action: 'photo_check', photo: smallPhoto });
  if (!r.ok) return r.error === 'DAY_LIMIT' ? 'limit' : 'pending';
  if (r.data?.pending) return 'pending';
  return r.data?.ok ? 'ok' : 'refused';
}

export interface FeedItem {
  id: string;
  name: string;
  konanId: string;
  /** Photo de profil vérifiée (fondateur, 2026-12-15) ; vide = initiales */
  avatar?: string;
  /** Ancien personnage (plus affiché) */
  avatarConfig?: AvatarConfig | null;
  kind: 'perfect' | 'streak' | 'lessons' | 'chest' | 'quests' | string;
  text: string;
  at: number;
  likeCount: number;
  liked: boolean;
  /** Réactions au choix : nombre par sorte (« bravo », « clap », « fire », « strong », « wow »). */
  reactions?: Record<string, number>;
  myReaction?: FeedReaction | null;
  comments: FeedComment[];
  canComment: boolean;
  relation: 'me' | 'friend' | 'league' | 'world';
}

export async function fetchFeed(): Promise<{ items: FeedItem[]; shareFeed: boolean } | null> {
  const r = await call<{ items?: FeedItem[]; shareFeed?: boolean }>({ action: 'feed_list' });
  if (!r.ok || !r.data) return null;
  return { items: Array.isArray(r.data.items) ? r.data.items : [], shareFeed: r.data.shareFeed !== false };
}
export async function likeFeedItem(id: string, like: boolean): Promise<{ liked?: boolean; likeCount?: number; error?: string }> {
  const r = await call<{ liked?: boolean; likeCount?: number }>({ action: 'feed_like', id, like });
  return r.ok ? r.data || {} : { error: r.error || 'UNKNOWN' };
}
export async function commentFeedItem(id: string, text: string): Promise<{ comment?: FeedComment; error?: string }> {
  const r = await call<{ comment?: FeedComment }>({ action: 'feed_comment', id, text });
  return r.ok ? r.data || {} : { error: r.error || 'UNKNOWN' };
}
export async function setFeedSharing(share: boolean): Promise<boolean> {
  const r = await call<{ shareFeed?: boolean }>({ action: 'feed_share', share });
  return r.ok;
}

export async function fetchQuestState(): Promise<FriendApiResult<QuestState>> {
  const r = await call<Partial<QuestState>>({ action: 'quest_state' });
  if (!r.ok) return { ok: false, error: r.error || 'UNKNOWN' };
  const raw = r.data || {};
  return {
    ok: true,
    data: {
      gold: typeof raw.gold === 'number' && Number.isFinite(raw.gold) ? raw.gold : 100,
      weekId: String(raw.weekId || ''),
      weekEndsAt: Number(raw.weekEndsAt) || 0,
      activeQuest: raw.activeQuest || null,
      outgoingQuest: raw.outgoingQuest || null,
      incomingQuests: Array.isArray(raw.incomingQuests) ? raw.incomingQuests : [],
      expiredQuest: raw.expiredQuest || null,
      questNotices: Array.isArray(raw.questNotices) ? raw.questNotices : [],
    },
  };
}

export const proposeFriendQuest = (friendKonanId: string, tierId?: QuestTierId) =>
  call<{ status: 'pending' | 'active'; quest?: FriendQuest }>({ action: 'quest_propose', friendKonanId, tierId });

export const respondFriendQuest = (questId: string, accept: boolean) =>
  call<{ status: 'active' | 'declined'; quest?: FriendQuest }>({ action: 'quest_respond', questId, accept });

export const cancelFriendQuest = (questId: string) =>
  call<{ status: string }>({ action: 'quest_cancel', questId });

export const claimFriendQuestReward = (questId: string) =>
  call<{ gold: number; rewardGold: number; quest?: FriendQuest }>({ action: 'quest_claim', questId });

export const nudgeFriendQuestPartner = (questId: string) =>
  call<{ status: string; message: string; lastNudgeAt: number }>({ action: 'quest_nudge', questId });

// ============================================================================
// AVATARS ANIMÉS PERSONNALISABLES & BOUTIQUE DE SKINS (PIÈCES D'OR)
// ============================================================================

export interface AvatarState {
  gold: number;
  isPro: boolean;
  avatarConfig: AvatarConfig | null;
  unlockedItems: string[];
  hasCustomized: boolean;
}

export const AVATAR_ERRORS: Record<string, string> = {
  INVALID_ITEM: 'Cet objet n’existe plus dans la boutique.',
  INSUFFICIENT_GOLD: 'Tu n’as pas assez de pièces d’or ! Complète des quêtes d’XP avec tes amis pour en gagner.',
  ITEM_LOCKED: 'Achète d’abord ce skin avec tes pièces d’or avant de l’enregistrer sur ton profil.',
  PRO_REQUIRED: 'La Tenue Or Massif est réservée aux membres KONAN Pro.',
  PRO_ONLY_ITEM: 'Cette tenue légendaire ne s’achète pas en pièces d’or : elle est incluse avec KONAN Pro.',
  INVALID_CONFIG: 'Configuration d’avatar invalide.',
};

/* ---------- Course aux Questions (mini-jeu) : le serveur arbitre la course ---------- */
export interface DuelOpponent {
  /** 'ghost' = vraie partie gagnée par un autre élève, rejouée ; 'training' = entraînement KONAN */
  kind: 'ghost' | 'training';
  name: string;
  classLabel: string;
  avatarConfig: AvatarConfig | null;
  playedAt: number | null;
}
export interface DuelStartResult { matchId: string; opponent: DuelOpponent; opponentMoves: [number, number][]; cells: number; rewardedToday: number; dailyCap: number }
export interface DuelFinishResult {
  won: boolean; reason: string; myFinishMs: number | null; opponentFinishMs: number | null;
  rewards: { xp: number; coins: number }; gold: number | null; rewardedToday: number; dailyCap: number; totalWins: number; bestRun: number;
}
export interface DuelProfile { name: string; classLabel: string; avatarConfig: AvatarConfig | null }
export interface DuelInvite { inviteId: string; from: DuelProfile; createdAt: number }
export interface DuelStatsResult { rewardedToday: number; dailyCap: number; totalWins: number; bestRun: number; invites?: DuelInvite[] }
export const duelStatsApi = () => call<DuelStatsResult>({ action: 'duel_stats' });

/* Le direct (étape 2) */
export interface DuelLiveRewards { xp: number; coins: number; rewardedToday: number; dailyCap: number; totalWins: number; bestRun: number; gold: number | null }
export interface DuelLiveView {
  matchId: string; me: number; kind: 'random' | 'friend'; profiles: DuelProfile[]; startAt: number; serverNow: number;
  pos: [number, number]; status: 'live' | 'done'; winner: number | null; reason: string;
  reaction: { i: number; text: string; at: number } | null; movesCount: number; rewards: DuelLiveRewards | null;
}
export const duelSearchApi = () => call<{ waiting?: boolean; matched?: boolean; matchId?: string }>({ action: 'duel_search' });
export const duelSearchCancelApi = () => call<{ cancelled?: boolean; matched?: boolean; matchId?: string }>({ action: 'duel_search_cancel' });
export const duelLiveStateApi = (matchId: string) => call<DuelLiveView>({ action: 'duel_live_state', matchId });
export const duelPlayApi = (matchId: string, move: 'move' | 'forfeit' | 'claim', delta = 0) => call<DuelLiveView>({ action: 'duel_play', matchId, move, delta });
export const duelReactApi = (matchId: string, text: string) => call<{ ok: boolean }>({ action: 'duel_react', matchId, text });
export const duelInviteApi = (konanId: string) => call<{ inviteId: string }>({ action: 'duel_invite', konanId });
export const duelInviteStatusApi = (inviteId: string) => call<{ status: 'pending' | 'accepted' | 'declined' | 'cancelled' | 'expired'; matchId: string | null }>({ action: 'duel_invite_status', inviteId });
export const duelInviteCancelApi = (inviteId: string) => call<{ cancelled?: boolean; matchId?: string | null }>({ action: 'duel_invite_cancel', inviteId });
export const duelInviteRespondApi = (inviteId: string, accept: boolean) => call<{ matchId?: string; declined?: boolean }>({ action: 'duel_invite_respond', inviteId, accept });
export const duelStartApi = () => call<DuelStartResult>({ action: 'duel_start' });
export const duelFinishApi = (matchId: string, moves: [number, number][], abandoned = false) =>
  call<DuelFinishResult>({ action: 'duel_finish', matchId, moves, abandoned });

export const avatarErrorMessage = (code?: string) =>
  AVATAR_ERRORS[code || ''] || 'Impossible d’enregistrer ton personnage pour le moment. Réessaie dans un instant.';

export async function fetchAvatarState(): Promise<FriendApiResult<AvatarState>> {
  const r = await call<Partial<AvatarState>>({ action: 'avatar_state' });
  if (!r.ok) return { ok: false, error: r.error || 'UNKNOWN' };
  const raw = r.data || {};
  return {
    ok: true,
    data: {
      gold: typeof raw.gold === 'number' && Number.isFinite(raw.gold) ? raw.gold : 100,
      isPro: Boolean(raw.isPro),
      avatarConfig: raw.avatarConfig || null,
      unlockedItems: Array.isArray(raw.unlockedItems) ? raw.unlockedItems : [],
      hasCustomized: Boolean(raw.hasCustomized || raw.avatarConfig),
    },
  };
}

export const buyAvatarItemApi = (itemId: string) =>
  call<{ gold: number; unlockedItems: string[]; purchasedItemId?: string; alreadyOwned?: boolean; price?: number }>({
    action: 'avatar_buy',
    itemId,
  });

export const saveAvatarConfigApi = (avatarConfig: AvatarConfig) =>
  call<{ avatarConfig: AvatarConfig }>({
    action: 'avatar_save',
    avatarConfig,
  });
