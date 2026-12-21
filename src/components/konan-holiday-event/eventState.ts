/**
 * État persistant de l'Événement Fêtes :
 * - 5 vies indépendantes des leçons normales (+1 vie / 30 min, 5/5 à minuit)
 * - Quêtes sans remise à zéro en cas d'erreur
 * - Bouclier de quête (+1 sur la quête en cas d'erreur, ne protège PAS les vies)
 * - Récompenses de connexion Jour 1 → Jour 7 (Pièces KONAN croissantes)
 * - Boost ×2 XP (15 min)
 * - Cadres de profil achetés et équipés (conservés à vie même après le 4 janvier 2027)
 */
import {
  HEART_RECHARGE_MS,
  HOLIDAY_LOGIN_REWARDS,
  HOLIDAY_QUESTS,
  HOLIDAY_SHOP_ITEMS,
  MAX_HOLIDAY_HEARTS,
  XP_BOOST_DURATION_MS,
  type HolidayQuestDef,
  type HolidayQuestSubjectFilter,
  type HolidayShopItemId,
  type ProfileFrameId,
} from './eventConfig';
import { getEffectiveHolidayYmd } from './eventDateTheme';

const STATE_KEY_PREFIX = 'konan_holiday_event_v1_';
export const HOLIDAY_STATE_EVENT = 'konan:holiday-state-changed';

export interface HolidayEventState {
  /** Vies propres à l'événement (0..5). */
  hearts: number;
  /** Date locale du dernier reset minuit des vies ('AAAA-MM-JJ'). */
  heartsDay: string;
  /** Timestamp (ms) de début de recharge vers la prochaine vie (null si 5/5). */
  heartRechargeStartedAt: number | null;
  /** Charges de bouclier de quête possédées. */
  questShields: number;
  /** Timestamp (ms) de fin du boost ×2 XP (null si inactif). */
  xpBoostUntil: number | null;
  /** Progression par quête (ne retombe JAMAIS à 0 sur erreur). */
  questProgress: Record<string, number>;
  /** Identifiants des quêtes dont les Pièces KONAN ont déjà été réclamées. */
  questClaimed: string[];
  /** Nombre de jours de connexion déjà réclamés (0..7). */
  loginDaysClaimed: number;
  /** Dernier jour calendaire où la récompense de connexion a été réclamée ('AAAA-MM-JJ'). */
  lastLoginClaimYmd: string | null;
  /** Cadres de profil achetés (conservés définitivement après le 4 janvier 2027). */
  ownedFrames: ProfileFrameId[];
  /** Cadre actuellement équipé sur la photo de profil (ou null). */
  equippedFrame: ProfileFrameId | null;
}

export function createInitialHolidayState(todayYmd: string = getEffectiveHolidayYmd()): HolidayEventState {
  return {
    hearts: MAX_HOLIDAY_HEARTS,
    heartsDay: todayYmd,
    heartRechargeStartedAt: null,
    questShields: 0,
    xpBoostUntil: null,
    questProgress: {},
    questClaimed: [],
    loginDaysClaimed: 0,
    lastLoginClaimYmd: null,
    ownedFrames: [],
    equippedFrame: null,
  };
}

/** Applique le reset minuit (5/5) et la recharge +1 vie / 30 min. */
export function syncHolidayHearts(
  raw: HolidayEventState,
  nowMs: number = Date.now(),
  todayYmd: string = getEffectiveHolidayYmd(new Date(nowMs)),
): HolidayEventState {
  let state = raw;

  // Remise à 5/5 à minuit
  if (state.heartsDay !== todayYmd) {
    state = {
      ...state,
      hearts: MAX_HOLIDAY_HEARTS,
      heartsDay: todayYmd,
      heartRechargeStartedAt: null,
    };
  }

  // Recharge progressive +1 vie toutes les 30 minutes
  if (state.hearts < MAX_HOLIDAY_HEARTS) {
    const started = state.heartRechargeStartedAt ?? nowMs;
    const elapsed = Math.max(0, nowMs - started);
    const gained = Math.floor(elapsed / HEART_RECHARGE_MS);
    if (gained > 0) {
      const nextHearts = Math.min(MAX_HOLIDAY_HEARTS, state.hearts + gained);
      state = {
        ...state,
        hearts: nextHearts,
        heartRechargeStartedAt: nextHearts >= MAX_HOLIDAY_HEARTS ? null : started + gained * HEART_RECHARGE_MS,
      };
    } else if (state.heartRechargeStartedAt === null) {
      state = { ...state, heartRechargeStartedAt: nowMs };
    }
  } else if (state.heartRechargeStartedAt !== null) {
    state = { ...state, heartRechargeStartedAt: null };
  }

  // Expire le boost XP si terminé
  if (state.xpBoostUntil && state.xpBoostUntil <= nowMs) {
    state = { ...state, xpBoostUntil: null };
  }

  return state;
}

export function msUntilNextHeart(state: HolidayEventState, nowMs: number = Date.now()): number {
  if (state.hearts >= MAX_HOLIDAY_HEARTS || !state.heartRechargeStartedAt) return 0;
  const elapsed = Math.max(0, nowMs - state.heartRechargeStartedAt);
  return Math.max(0, HEART_RECHARGE_MS - (elapsed % HEART_RECHARGE_MS));
}

export function isXpBoostActive(state: HolidayEventState, nowMs: number = Date.now()): boolean {
  return Boolean(state.xpBoostUntil && state.xpBoostUntil > nowMs);
}

export function msRemainingXpBoost(state: HolidayEventState, nowMs: number = Date.now()): number {
  if (!state.xpBoostUntil || state.xpBoostUntil <= nowMs) return 0;
  return state.xpBoostUntil - nowMs;
}

export function readHolidayState(uid: string, nowMs: number = Date.now(), todayYmd?: string): HolidayEventState {
  const ymd = todayYmd || getEffectiveHolidayYmd(new Date(nowMs));
  try {
    const raw = localStorage.getItem(`${STATE_KEY_PREFIX}${uid}`);
    if (!raw) return createInitialHolidayState(ymd);
    const parsed = JSON.parse(raw) as Partial<HolidayEventState>;
    const merged: HolidayEventState = {
      ...createInitialHolidayState(ymd),
      ...parsed,
      ownedFrames: Array.isArray(parsed.ownedFrames) ? parsed.ownedFrames : [],
      questClaimed: Array.isArray(parsed.questClaimed) ? parsed.questClaimed : [],
      questProgress: parsed.questProgress && typeof parsed.questProgress === 'object' ? parsed.questProgress : {},
    };
    return syncHolidayHearts(merged, nowMs, ymd);
  } catch {
    return createInitialHolidayState(ymd);
  }
}

export function writeHolidayState(uid: string, state: HolidayEventState): void {
  try {
    localStorage.setItem(`${STATE_KEY_PREFIX}${uid}`, JSON.stringify(state));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(HOLIDAY_STATE_EVENT, { detail: { uid, state } }));
    }
  } catch {
    // stockage indisponible
  }
}

/** Retourne les quêtes actives pour une date donnée (les quêtes spéciales 25/12 et 01/01 n'apparaissent que ce jour-là). */
export function getActiveHolidayQuests(todayYmd: string = getEffectiveHolidayYmd()): HolidayQuestDef[] {
  return HOLIDAY_QUESTS.filter((q) => !q.onlyOnDate || q.onlyOnDate === todayYmd);
}

/** Vérifie si une matière de question correspond au filtre de la quête. */
export function subjectMatchesQuestFilter(subjectId: string, filter: HolidayQuestSubjectFilter): boolean {
  if (filter === 'any') return true;
  const s = String(subjectId || '').toLowerCase();
  if (filter === 'maths') {
    return s === 'maths' || s.includes('math') || s.includes('algebre') || s.includes('analyse') || s.includes('stat');
  }
  if (filter === 'physique_chimie') {
    return s === 'physique_chimie' || s.includes('physique') || s.includes('chimie') || s.includes('electro') || s.includes('optique') || s.includes('mecanique');
  }
  return false;
}

export interface HolidayAnswerResult {
  nextState: HolidayEventState;
  heartLost: boolean;
  shieldConsumed: boolean;
  progressedQuestIds: string[];
}

/**
 * Applique une réponse dans HolidayQuizSession :
 * - Bonne réponse : +1 sur chaque quête active correspondante non terminée, 0 vie perdue.
 * - Mauvaise réponse :
 *     • TOUJOURS -1 vie (le bouclier ne protège JAMAIS les vies).
 *     • AUCUNE remise à zéro de quête.
 *     • Si un bouclier de quête est disponible et qu'au moins une quête correspondante est incomplète,
 *       le bouclier est consommé (-1 charge) et la quête avance quand même de +1.
 */
export function applyHolidayAnswer(
  rawState: HolidayEventState,
  params: { subjectId: string; isCorrect: boolean; nowMs?: number; todayYmd?: string },
): HolidayAnswerResult {
  const nowMs = params.nowMs ?? Date.now();
  const todayYmd = params.todayYmd ?? getEffectiveHolidayYmd(new Date(nowMs));
  const synced = syncHolidayHearts(rawState, nowMs, todayYmd);
  const activeQuests = getActiveHolidayQuests(todayYmd);

  const matchingIncomplete = activeQuests.filter((q) => {
    if (!subjectMatchesQuestFilter(params.subjectId, q.subjectFilter)) return false;
    const current = synced.questProgress[q.id] || 0;
    return current < q.target;
  });

  const nextProgress = { ...synced.questProgress };
  const progressedQuestIds: string[] = [];

  if (params.isCorrect) {
    for (const q of matchingIncomplete) {
      nextProgress[q.id] = Math.min(q.target, (nextProgress[q.id] || 0) + 1);
      progressedQuestIds.push(q.id);
    }
    return {
      nextState: { ...synced, questProgress: nextProgress },
      heartLost: false,
      shieldConsumed: false,
      progressedQuestIds,
    };
  }

  // Mauvaise réponse : perte de 1 vie dans TOUS les cas
  const nextHearts = Math.max(0, synced.hearts - 1);
  const nextRechargeStart =
    nextHearts < MAX_HOLIDAY_HEARTS ? (synced.heartRechargeStartedAt ?? nowMs) : null;

  let nextShields = synced.questShields;
  let shieldConsumed = false;

  if (nextShields > 0 && matchingIncomplete.length > 0) {
    nextShields -= 1;
    shieldConsumed = true;
    for (const q of matchingIncomplete) {
      nextProgress[q.id] = Math.min(q.target, (nextProgress[q.id] || 0) + 1);
      progressedQuestIds.push(q.id);
    }
  }

  return {
    nextState: {
      ...synced,
      hearts: nextHearts,
      heartRechargeStartedAt: nextRechargeStart,
      questShields: nextShields,
      questProgress: nextProgress,
    },
    heartLost: synced.hearts > 0,
    shieldConsumed,
    progressedQuestIds,
  };
}

/** Réclame les Pièces KONAN d'une quête terminée. */
export function claimHolidayQuest(
  state: HolidayEventState,
  questId: string,
  todayYmd: string = getEffectiveHolidayYmd(),
): { ok: boolean; coinsAwarded: number; nextState: HolidayEventState } {
  const quest = getActiveHolidayQuests(todayYmd).find((q) => q.id === questId);
  if (!quest) return { ok: false, coinsAwarded: 0, nextState: state };
  if (state.questClaimed.includes(questId)) return { ok: false, coinsAwarded: 0, nextState: state };
  if ((state.questProgress[questId] || 0) < quest.target) return { ok: false, coinsAwarded: 0, nextState: state };

  return {
    ok: true,
    coinsAwarded: quest.rewardCoins,
    nextState: {
      ...state,
      questClaimed: [...state.questClaimed, questId],
    },
  };
}

/** Vérifie si la récompense de connexion du jour (Jour 1 → Jour 7) peut être réclamée. */
export function canClaimTodayLoginReward(
  state: HolidayEventState,
  todayYmd: string = getEffectiveHolidayYmd(),
): boolean {
  if (state.loginDaysClaimed >= HOLIDAY_LOGIN_REWARDS.length) return false;
  return state.lastLoginClaimYmd !== todayYmd;
}

/** Réclame la prochaine récompense de connexion (J1..J7), sans punir les jours manqués. */
export function claimTodayLoginReward(
  state: HolidayEventState,
  todayYmd: string = getEffectiveHolidayYmd(),
): { ok: boolean; day: number; coinsAwarded: number; nextState: HolidayEventState } {
  if (!canClaimTodayLoginReward(state, todayYmd)) {
    return { ok: false, day: state.loginDaysClaimed, coinsAwarded: 0, nextState: state };
  }
  const reward = HOLIDAY_LOGIN_REWARDS[state.loginDaysClaimed];
  return {
    ok: true,
    day: reward.day,
    coinsAwarded: reward.coins,
    nextState: {
      ...state,
      loginDaysClaimed: state.loginDaysClaimed + 1,
      lastLoginClaimYmd: todayYmd,
    },
  };
}

/** Achat dans la boutique spéciale Fêtes (paiement en Pièces KONAN). */
export function purchaseHolidayItem(
  rawState: HolidayEventState,
  itemId: HolidayShopItemId,
  currentCoins: number,
  nowMs: number = Date.now(),
  todayYmd: string = getEffectiveHolidayYmd(new Date(nowMs)),
): { ok: boolean; reason?: string; nextCoins: number; nextState: HolidayEventState } {
  const state = syncHolidayHearts(rawState, nowMs, todayYmd);
  const item = HOLIDAY_SHOP_ITEMS.find((i) => i.id === itemId);
  if (!item) return { ok: false, reason: 'Article introuvable.', nextCoins: currentCoins, nextState: state };

  if ((item.id === 'heart_1' || item.id === 'heart_full') && state.hearts >= MAX_HOLIDAY_HEARTS) {
    return { ok: false, reason: 'Tes vies sont déjà au maximum (5/5).', nextCoins: currentCoins, nextState: state };
  }
  if (item.frameId && state.ownedFrames.includes(item.frameId)) {
    return { ok: false, reason: 'Tu possèdes déjà cet encadrement.', nextCoins: currentCoins, nextState: state };
  }
  if (currentCoins < item.priceCoins) {
    return { ok: false, reason: 'Pas assez de Pièces KONAN.', nextCoins: currentCoins, nextState: state };
  }

  const nextCoins = currentCoins - item.priceCoins;
  let nextState: HolidayEventState = { ...state };

  switch (item.id) {
    case 'heart_1': {
      const nextHearts = Math.min(MAX_HOLIDAY_HEARTS, state.hearts + 1);
      nextState = {
        ...state,
        hearts: nextHearts,
        heartRechargeStartedAt: nextHearts >= MAX_HOLIDAY_HEARTS ? null : state.heartRechargeStartedAt,
      };
      break;
    }
    case 'heart_full':
      nextState = { ...state, hearts: MAX_HOLIDAY_HEARTS, heartRechargeStartedAt: null };
      break;
    case 'quest_shield':
      nextState = { ...state, questShields: state.questShields + 1 };
      break;
    case 'xp_boost_2x': {
      const base = state.xpBoostUntil && state.xpBoostUntil > nowMs ? state.xpBoostUntil : nowMs;
      nextState = { ...state, xpBoostUntil: base + XP_BOOST_DURATION_MS };
      break;
    }
    case 'frame_christmas':
    case 'frame_jjk': {
      const fid = item.frameId!;
      nextState = {
        ...state,
        ownedFrames: [...state.ownedFrames, fid],
        equippedFrame: fid,
      };
      break;
    }
  }

  return { ok: true, nextCoins, nextState };
}

export function equipHolidayFrame(state: HolidayEventState, frameId: ProfileFrameId | null): HolidayEventState {
  if (frameId && !state.ownedFrames.includes(frameId)) return state;
  return { ...state, equippedFrame: frameId };
}
