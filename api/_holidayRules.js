/**
 * Événement Fêtes KONAN : règles PURES (sans base de données), partagées par le serveur (api/_holidayEvent.js)
 * et les tests (scripts/testHolidayEvent.mjs). Détail des règles : voir api/_holidayEvent.js.
 */
// Fondateur 2026-12-22 : l'Événement commence le 22 décembre et se termine le 5 janvier (dernier jour inclus)
export const HOLIDAY_START = '2026-12-22';
export const HOLIDAY_END = '2027-01-05';
export const CHRISTMAS_DAY = '2026-12-25';
export const NEW_YEAR_EVE = '2026-12-31';
export const NEW_YEAR_DAY = '2027-01-01';

export const MAX_HEARTS = 5;
export const HEART_MS = 30 * 60 * 1000;
export const BOOST_MS = 15 * 60 * 1000;
/** Délai minimal entre deux réponses (anti-robot) et plafond de bonnes réponses comptées par jour. */
export const MIN_ANSWER_GAP_MS = 800; // le téléphone espace lui-même ses envois (file d'attente) : la correction reste instantanée
export const MAX_COUNTED_PER_DAY = 150;
/** Une 2e chance doit être utilisée dans les 5 minutes qui suivent l'erreur. */
export const RETRY_WINDOW_MS = 5 * 60 * 1000;
export const LANTERNS_FOR_FRAME = 7;

/**
 * Quêtes du jour. Fondateur 2026-12-22 : « il faut que les quêtes soient difficiles… dans l'intervalle normal
 * difficile » → objectifs relevés (5 → 8 en maths, 4 → 6 en PC, 10 → 20 toutes matières, 5 → 10 à Noël et au
 * Nouvel An). Les identifiants ne changent pas (progrès du jour gardés). Les questions restent mélangées entre
 * TOUTES les matières (la matière d'une quête ne sort pas plus que les autres).
 */
export const QUESTS = [
  { id: 'maths_5', cat: 'maths', target: 8, coins: 70 },
  { id: 'pc_4', cat: 'pc', target: 6, coins: 70 },
  { id: 'any_10', cat: 'any', target: 20, coins: 120, lantern: true },
  { id: 'xmas_5', cat: 'any', target: 10, coins: 150, onlyOn: CHRISTMAS_DAY },
  { id: 'ny_5', cat: 'any', target: 10, coins: 150, onlyOn: NEW_YEAR_DAY },
];

/**
 * Pièces bonus (fondateur 2026-12-22) : une fois TOUTES les quêtes du jour terminées, chaque bonne réponse
 * rapporte 1 pièce (10/10 dans une partie = 10 pièces, 9/10 = 9…). Plafond par jour pour garder la valeur de la
 * boutique (le cadre à 2 000 pièces).
 */
export const BONUS_COIN_PER_CORRECT = 1;
export const BONUS_MAX_PER_DAY = 100;

export const LOGIN_REWARDS = [30, 50, 75, 100, 140, 190, 250];

/**
 * Récompenses de profil, gardées à vie (fondateur 2026-12-21 : « le cadre seulement, ça ne suffit pas ») :
 * cadres autour de la photo, titres sous le nom, fonds derrière la photo du profil. Un seul de chaque porté.
 */
export const FRAMES = ['frame_christmas', 'frame_occult', 'frame_newyear'];
export const TITLES = ['title_lumiere', 'title_esprit', 'title_star'];
export const BACKGROUNDS = ['bg_nuit', 'bg_feux'];
export const COSMETICS = [...FRAMES, ...TITLES, ...BACKGROUNDS];
/** Emplacement d'une récompense : 'equipped' (cadre), 'title' ou 'background'. */
export const slotOf = (id) => (FRAMES.includes(id) ? 'equipped' : TITLES.includes(id) ? 'title' : BACKGROUNDS.includes(id) ? 'background' : null);
/**
 * Chemin des 7 lanternes : cadre « Noël animé » + titre « Lumière des Fêtes » (exclusifs). Fondateur 2026-12-21 :
 * le fond « Nuit de Noël » s'achète (il n'est plus offert par le chemin).
 */
export const PATH_REWARDS = ['frame_christmas', 'title_lumiere'];

export const SHOP = {
  heart_1: { price: 40 },
  heart_full: { price: 150 },
  second_chance: { price: 70 },
  quest_boost: { price: 100 },
  frame_occult: { price: 2000, cosmetic: 'frame_occult' }, // fondateur 2026-12-21 : plus prestigieux (≈ une semaine de quêtes)
  frame_newyear: { price: 1000, cosmetic: 'frame_newyear' },
  // Fondateur 2026-12-21 : tous les titres à 300
  title_esprit: { price: 300, cosmetic: 'title_esprit' },
  title_star: { price: 300, cosmetic: 'title_star' },
  bg_nuit: { price: 500, cosmetic: 'bg_nuit' },
  bg_feux: { price: 500, cosmetic: 'bg_feux' },
};

/** Récompenses de profil (users/{uid}.frames) : liste possédée + ce qui est porté dans chaque emplacement. */
export function normalizeCosmetics(raw) {
  const f = obj(raw);
  const owned = [...new Set(arr(f.owned).filter((x) => COSMETICS.includes(x)))];
  const pick = (v, slot) => (typeof v === 'string' && owned.includes(v) && slotOf(v) === slot ? v : null);
  return { owned, equipped: pick(f.equipped, 'equipped'), title: pick(f.title, 'title'), background: pick(f.background, 'background') };
}

/** Porter (ou retirer avec id = null) une récompense possédée dans son emplacement. */
export function applyEquip(cos, slot, id) {
  if (!['equipped', 'title', 'background'].includes(slot)) return { error: 'BAD_SLOT' };
  if (id !== null && (!cos.owned.includes(id) || slotOf(id) !== slot)) return { error: 'NOT_OWNED' };
  return { cosmetics: { ...cos, [slot]: id } };
}

export const serverDay = (ms) => new Date(ms).toISOString().slice(0, 10);
export const isEventDay = (day) => day >= HOLIDAY_START && day <= HOLIDAY_END;

export function phaseOf(day) {
  if (!isEventDay(day)) return 'post_event';
  if (day === CHRISTMAS_DAY) return 'christmas';
  if (day === NEW_YEAR_EVE || day === NEW_YEAR_DAY) return 'new_year';
  return 'winter_holiday';
}

export const questsOfDay = (day) => QUESTS.filter((q) => !q.onlyOn || q.onlyOn === day);

const num = (v, d = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : d);
const arr = (v) => (Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []);
const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});

/** État brut (Firestore) → état complet, remis à neuf au changement de jour et vies rechargées. */
export function normalizeState(raw, day, nowMs) {
  const r = obj(raw);
  let s = {
    day: typeof r.day === 'string' ? r.day : day,
    hearts: Math.max(0, Math.min(MAX_HEARTS, Math.floor(num(r.hearts, MAX_HEARTS)))),
    heartAt: typeof r.heartAt === 'number' ? r.heartAt : null,
    progress: obj(r.progress),
    claimed: arr(r.claimed),
    counted: Math.max(0, Math.floor(num(r.counted))),
    lastAnswerAt: num(r.lastAnswerAt),
    chances: Math.max(0, Math.floor(num(r.chances))),
    boostUntil: num(r.boostUntil),
    pendingRetryAt: typeof r.pendingRetryAt === 'number' ? r.pendingRetryAt : null,
    pendingRetryCat: typeof r.pendingRetryCat === 'string' ? r.pendingRetryCat : null,
    loginCount: Math.max(0, Math.floor(num(r.loginCount))),
    loginDay: typeof r.loginDay === 'string' ? r.loginDay : null,
    lanterns: arr(r.lanterns),
    pathClaimed: r.pathClaimed === true,
    bonusToday: Math.max(0, Math.floor(num(r.bonusToday))),
    catsToday: arr(r.catsToday).filter((c) => c === 'maths' || c === 'pc' || c === 'other'),
  };
  if (s.day !== day) {
    // Nouveau jour : 5/5 vies, quêtes du jour remises à neuf (lanternes, cadeaux et achats gardés)
    s = { ...s, day, hearts: MAX_HEARTS, heartAt: null, progress: {}, claimed: [], counted: 0, pendingRetryAt: null, pendingRetryCat: null, bonusToday: 0, catsToday: [] };
  }
  if (s.hearts < MAX_HEARTS) {
    const start = s.heartAt ?? nowMs;
    const gained = Math.floor(Math.max(0, nowMs - start) / HEART_MS);
    if (gained > 0) {
      const hearts = Math.min(MAX_HEARTS, s.hearts + gained);
      s = { ...s, hearts, heartAt: hearts >= MAX_HEARTS ? null : start + gained * HEART_MS };
    } else if (s.heartAt === null) {
      s = { ...s, heartAt: nowMs };
    }
  } else {
    s = { ...s, heartAt: null };
  }
  return s;
}

/**
 * Heure (ms) où les vies seront revenues à 5/5, pour la notification « Tes vies sont rechargées »
 * (fondateur 2026-12-22). null si elles sont déjà pleines, ou si la remise à 5/5 de minuit (heure du
 * serveur) arrive avant : pas de notification à minuit.
 */
export function heartsFullAtOf(s, nowMs = Date.now()) {
  if (!s || s.hearts >= MAX_HEARTS) return null;
  const start = typeof s.heartAt === 'number' ? s.heartAt : nowMs;
  const full = start + (MAX_HEARTS - s.hearts) * HEART_MS;
  const [y, m, d] = String(s.day || serverDay(nowMs)).split('-').map(Number);
  const midnight = Date.UTC(y, m - 1, d + 1);
  return full < midnight ? full : null;
}

const matches = (quest, cat) => quest.cat === 'any' || quest.cat === cat;

/**
 * Toutes les quêtes du jour ont atteint leur objectif (récompense réclamée ou non). Une quête Maths ou PC compte
 * comme faite si l'élève n'a reçu AUCUNE question de cette matière aujourd'hui alors que les quêtes « toutes
 * matières » sont finies (classe ou filière sans cette matière : elle ne lui est même pas montrée).
 */
export function allQuestsDone(s) {
  const quests = questsOfDay(s.day);
  const done = (q) => num(s.progress[q.id]) >= q.target;
  const anyDone = quests.filter((q) => q.cat === 'any').every(done);
  const cats = arr(s.catsToday);
  return quests.every((q) => done(q) || (q.cat !== 'any' && anyDone && !cats.includes(q.cat)));
}

/**
 * Applique une réponse. `cat` : 'maths' | 'pc' | 'other'. `retry` : réponse donnée avec une 2e chance.
 * Renvoie { state, outcome } ou { error }.
 */
export function applyAnswer(s0, { correct, cat, retry }, nowMs) {
  const s = { ...s0, progress: { ...s0.progress } };
  const quests = questsOfDay(s.day);
  if (nowMs - s.lastAnswerAt < MIN_ANSWER_GAP_MS) return { error: 'TOO_FAST' };
  const category = cat === 'maths' || cat === 'pc' ? cat : 'other';
  const open = quests.filter((q) => matches(q, category) && num(s.progress[q.id]) < q.target && !s.claimed.includes(q.id));
  s.lastAnswerAt = nowMs;

  const progressed = [];
  const advance = () => {
    if (s.counted >= MAX_COUNTED_PER_DAY) return;
    const step = s.boostUntil > nowMs ? 2 : 1;
    s.counted += 1;
    for (const q of open) {
      s.progress[q.id] = Math.min(q.target, num(s.progress[q.id]) + step);
      progressed.push(q.id);
      if (q.lantern && s.progress[q.id] >= q.target && !s.lanterns.includes(s.day)) s.lanterns = [...s.lanterns, s.day];
    }
  };

  if (retry) {
    const valid = s.pendingRetryAt !== null && nowMs - s.pendingRetryAt <= RETRY_WINDOW_MS && s.chances > 0 && s.pendingRetryCat === category;
    if (!valid) return { error: 'NO_RETRY' };
    s.chances -= 1;
    s.pendingRetryAt = null;
    s.pendingRetryCat = null;
    if (correct) advance();
    return { state: s, outcome: { correct: Boolean(correct), retry: true, heartLost: false, canRetry: false, progressed } };
  }

  if (s.hearts <= 0) return { error: 'NO_HEARTS' };
  s.pendingRetryAt = null;
  s.pendingRetryCat = null;
  // Matières reçues aujourd'hui (pour savoir si une quête Maths / PC concerne vraiment cet élève)
  if (!s.catsToday.includes(category)) s.catsToday = [...s.catsToday, category];
  if (correct) {
    // Pièce bonus seulement si les quêtes étaient DÉJÀ toutes finies avant cette réponse
    let bonusCoins = 0;
    if (allQuestsDone(s) && s.bonusToday < BONUS_MAX_PER_DAY) {
      bonusCoins = Math.min(BONUS_COIN_PER_CORRECT, BONUS_MAX_PER_DAY - s.bonusToday);
      s.bonusToday += bonusCoins;
    }
    advance();
    return { state: s, outcome: { correct: true, retry: false, heartLost: false, canRetry: false, progressed, bonusCoins } };
  }
  // Erreur : −1 vie dans tous les cas, les quêtes ne reculent jamais
  s.hearts -= 1;
  if (s.heartAt === null) s.heartAt = nowMs;
  const canRetry = s.chances > 0 && open.length > 0;
  if (canRetry) {
    s.pendingRetryAt = nowMs;
    s.pendingRetryCat = category;
  }
  return { state: s, outcome: { correct: false, retry: false, heartLost: true, canRetry, progressed } };
}

export function applyQuestClaim(s0, questId) {
  const quest = questsOfDay(s0.day).find((q) => q.id === questId);
  if (!quest) return { error: 'BAD_QUEST' };
  if (s0.claimed.includes(questId)) return { error: 'ALREADY_CLAIMED' };
  if (num(s0.progress[questId]) < quest.target) return { error: 'NOT_DONE' };
  return { state: { ...s0, claimed: [...s0.claimed, questId] }, coins: quest.coins };
}

export function applyLoginClaim(s0) {
  if (s0.loginDay === s0.day) return { error: 'ALREADY_CLAIMED' };
  const index = s0.loginCount % LOGIN_REWARDS.length;
  return { state: { ...s0, loginCount: s0.loginCount + 1, loginDay: s0.day }, coins: LOGIN_REWARDS[index], dayNumber: index + 1 };
}

/** Achat : renvoie le nouvel état, le prix et la récompense de profil acquise éventuelle (cadre, titre, fond). */
export function applyPurchase(s0, itemId, gold, ownedCosmetics, nowMs) {
  const item = SHOP[itemId];
  if (!item) return { error: 'BAD_ITEM' };
  if (item.cosmetic && ownedCosmetics.includes(item.cosmetic)) return { error: 'ALREADY_OWNED' };
  if ((itemId === 'heart_1' || itemId === 'heart_full') && s0.hearts >= MAX_HEARTS) return { error: 'HEARTS_FULL' };
  if (gold < item.price) return { error: 'NOT_ENOUGH_GOLD' };
  let s = { ...s0 };
  if (itemId === 'heart_1') {
    const hearts = Math.min(MAX_HEARTS, s.hearts + 1);
    s = { ...s, hearts, heartAt: hearts >= MAX_HEARTS ? null : s.heartAt };
  } else if (itemId === 'heart_full') {
    s = { ...s, hearts: MAX_HEARTS, heartAt: null };
  } else if (itemId === 'second_chance') {
    s = { ...s, chances: s.chances + 1 };
  } else if (itemId === 'quest_boost') {
    s = { ...s, boostUntil: Math.max(s.boostUntil, nowMs) + BOOST_MS };
  }
  return { state: s, price: item.price, cosmetic: item.cosmetic || null };
}

/** 7 lanternes : les 3 récompenses exclusives du chemin (celles déjà possédées ne sont pas redonnées). */
export function applyPathClaim(s0, ownedCosmetics) {
  if (s0.pathClaimed || ownedCosmetics.includes('frame_christmas')) return { error: 'ALREADY_CLAIMED' };
  if (s0.lanterns.length < LANTERNS_FOR_FRAME) return { error: 'NOT_DONE' };
  return { state: { ...s0, pathClaimed: true }, frame: 'frame_christmas', rewards: PATH_REWARDS.filter((id) => !ownedCosmetics.includes(id)) };
}


/** Ce que voit l'élève (aucun champ interne). */
export function publicView(s, { day, gold, frames, nowMs, preview }) {
  const active = isEventDay(day);
  const quests = questsOfDay(day).map((q) => ({
    id: q.id, cat: q.cat, target: q.target, coins: q.coins, special: Boolean(q.onlyOn), lantern: Boolean(q.lantern),
    progress: Math.min(q.target, num(s.progress[q.id])), claimed: s.claimed.includes(q.id),
  }));
  const nextHeartMs = s.hearts < MAX_HEARTS && s.heartAt !== null ? Math.max(0, HEART_MS - ((nowMs - s.heartAt) % HEART_MS)) : 0;
  return {
    day, phase: phaseOf(day), active, preview: Boolean(preview), serverNow: nowMs,
    gold,
    hearts: s.hearts, maxHearts: MAX_HEARTS, nextHeartMs,
    chances: s.chances,
    boostMs: Math.max(0, s.boostUntil - nowMs),
    quests,
    login: { count: s.loginCount, claimedToday: s.loginDay === day, nextIndex: s.loginCount % LOGIN_REWARDS.length, rewards: LOGIN_REWARDS },
    bonus: { active: allQuestsDone(s), today: s.bonusToday, max: BONUS_MAX_PER_DAY, perCorrect: BONUS_COIN_PER_CORRECT, cats: s.catsToday },
    lanterns: s.lanterns, lanternsForFrame: LANTERNS_FOR_FRAME, pathClaimed: s.pathClaimed || frames.owned.includes('frame_christmas'),
    frames,
    prices: Object.fromEntries(Object.entries(SHOP).map(([k, v]) => [k, v.price])),
  };
}

