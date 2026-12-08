/**
 * Quêtes du jour (2026-12-08) : le serveur verse les pièces (20 par quête), après vérification.
 *
 * Le travail est vérifié avec les minutes que le serveur de la ligue a lui-même comptées : chaque
 * mini-leçon validée ajoute sa durée à sa matière pour la journée (`daySubjSec`, api/_leagueRules.js).
 * Une quête « X min de <matière> » n'est payée que si ces minutes y sont (avec 20 % de marge),
 * au plus 3 quêtes par jour, une seule fois chacune. Quête « Importe ton emploi du temps » : une seule
 * fois dans la vie du compte, si l'emploi du temps est bien enregistré sur la fiche de l'élève.
 * Le préfixe « _ » empêche Vercel d'en faire une route (appelé par /api/league).
 */
import { FieldValue } from 'firebase-admin/firestore';
import { leagueCol } from './_leagueRules.js';
import { INITIAL_GOLD } from './_quests.js';

export const DAILY_QUEST_GOLD = 20;
export const IMPORT_QUEST_GOLD = 20;
export const MAX_DAILY_QUESTS = 3;
/** Le serveur accepte la quête dès 80 % des minutes demandées (petits écarts de chrono entre appli et serveur). */
const TOLERANCE = 0.8;

const dayKeyOf = (ms) => new Date(ms).toISOString().slice(0, 10);

function goldOf(snap) {
  const g = snap.exists ? snap.data()?.gold : undefined;
  return typeof g === 'number' && Number.isFinite(g) ? { gold: Math.max(0, Math.floor(g)), numeric: true } : { gold: INITIAL_GOLD, numeric: false };
}

/** Quêtes déjà payées aujourd'hui, et quête d'import déjà payée. */
export async function dailyQuestState(db, uid, nowMs = Date.now()) {
  const [pSnap, uSnap] = await Promise.all([leagueCol(db, 'league_players').doc(uid).get(), db.collection('users').doc(uid).get()]);
  const p = pSnap.exists ? pSnap.data() : {};
  const today = dayKeyOf(nowMs);
  return {
    day: today,
    chest: p.chestDay === today ? p.chestResult || null : null,
    claimed: p.questDay === today && Array.isArray(p.questClaimed) ? p.questClaimed : [],
    importClaimed: Boolean(uSnap.exists && uSnap.data()?.questImportClaimed),
    gold: goldOf(uSnap).gold,
  };
}

/**
 * Paie une quête du jour.
 * @returns {{ gold, rewardGold, claimed } | { error, ... }}
 */
export async function claimDailyQuest(db, uid, { subjectKey, targetMin }, nowMs = Date.now()) {
  const key = String(subjectKey || '');
  const target = Math.round(Number(targetMin));
  if (!/^[a-z0-9_:\-]{2,60}$/i.test(key)) return { error: 'BAD_QUEST' };
  if (!Number.isFinite(target) || target < 5 || target > 30) return { error: 'BAD_QUEST' };
  const today = dayKeyOf(nowMs);
  const playerRef = leagueCol(db, 'league_players').doc(uid);
  const userRef = db.collection('users').doc(uid);

  return db.runTransaction(async (tx) => {
    const [pSnap, uSnap] = await Promise.all([tx.get(playerRef), tx.get(userRef)]);
    const p = pSnap.exists ? pSnap.data() : {};
    const { gold, numeric } = goldOf(uSnap);
    const claimed = p.questDay === today && Array.isArray(p.questClaimed) ? p.questClaimed : [];
    if (claimed.includes(key)) return { error: 'ALREADY_CLAIMED', gold, claimed };
    if (claimed.length >= MAX_DAILY_QUESTS) return { error: 'DAILY_LIMIT', gold, claimed };
    const seconds = p.dayKey === today && p.daySubjSec && typeof p.daySubjSec === 'object' ? Number(p.daySubjSec[key]) || 0 : 0;
    if (seconds < target * 60 * TOLERANCE) return { error: 'NOT_ENOUGH', gold, claimed, minutes: Math.floor(seconds / 60) };
    if (!pSnap.exists) return { error: 'NOT_ENOUGH', gold, claimed, minutes: 0 };

    const nextClaimed = [...claimed, key];
    tx.update(playerRef, { questDay: today, questClaimed: nextClaimed });
    tx.set(userRef, numeric ? { gold: FieldValue.increment(DAILY_QUEST_GOLD) } : { gold: gold + DAILY_QUEST_GOLD }, { merge: true });
    return { gold: gold + DAILY_QUEST_GOLD, rewardGold: DAILY_QUEST_GOLD, claimed: nextClaimed };
  });
}

// ---------------------------------------------------------------------------
// Coffre du jour : ouvert une fois par jour quand les quêtes du jour sont toutes payées
// ---------------------------------------------------------------------------
/**
 * Tirage validé par le fondateur (2026-12-08). Tenues rares exprès : environ 1 fois tous les 1 à 2 mois,
 * une Légendaire environ 1 fois par an pour un élève qui finit ses quêtes chaque jour.
 * energyChance : part des coffres qui donnent de l'énergie au lieu des pièces (élèves Gratuit seulement).
 */
export const CHEST_TABLE = [
  { rarity: 'rare', weight: 70, gold: 40, energy: 10, energyChance: 0.3 },
  { rarity: 'super_rare', weight: 22, gold: 80, energy: 'full', energyChance: 0.3 },
  { rarity: 'epique', weight: 7, gold: 150, skinChance: 0.25, skinMin: 1, skinMax: 150 },
  { rarity: 'legendaire', weight: 1, gold: 300, skinChance: 0.3, skinMin: 900, skinMax: Infinity },
];

/** Rareté tirée au sort (rand dans [0, 1[). */
export function rollRarity(rand) {
  const total = CHEST_TABLE.reduce((s, r) => s + r.weight, 0);
  let x = rand * total;
  for (const row of CHEST_TABLE) {
    if (x < row.weight) return row;
    x -= row.weight;
  }
  return CHEST_TABLE[0];
}

/**
 * Contenu du coffre : pièces, énergie ou tenue (jamais une tenue déjà possédée ni de l'autre genre).
 * @param ctx { owned: string[], gender: 'male'|'female', unlimitedEnergy: boolean, energyFull: boolean,
 *              prices: Record<string, number>, itemGender: Record<string, string> }
 */
export function chestContent(row, ctx, rand = Math.random) {
  if (row.skinChance && rand() < row.skinChance) {
    const owned = new Set(ctx.owned || []);
    const pool = Object.entries(ctx.prices)
      .filter(([id, price]) => price >= row.skinMin && price <= row.skinMax && !owned.has(id)
        && (!ctx.itemGender[id] || ctx.itemGender[id] === ctx.gender))
      .map(([id]) => id);
    if (pool.length) return { rarity: row.rarity, kind: 'skin', itemId: pool[Math.floor(rand() * pool.length)] };
  }
  if (row.energy && !ctx.unlimitedEnergy && !ctx.energyFull && rand() < row.energyChance) {
    return { rarity: row.rarity, kind: 'energy', energy: row.energy };
  }
  return { rarity: row.rarity, kind: 'gold', gold: row.gold };
}

/**
 * Ouvre le coffre du jour (une seule fois par jour, quand les quêtes du jour sont toutes payées).
 * Le tirage est fait ici, par le serveur : impossible de choisir son coffre depuis le téléphone.
 */
export async function openDailyChest(db, uid, { unlimitedEnergy = false, questCount = MAX_DAILY_QUESTS } = {}, nowMs = Date.now(), rand = Math.random) {
  const { PREMIUM_ITEM_PRICES, ITEM_GENDER, normalizeUnlockedItems } = await import('./_avatar.js');
  const { ENERGY_MAX, ENERGY_UNIT_MS } = await import('./_leagueRules.js');
  const today = dayKeyOf(nowMs);
  const needed = Math.max(2, Math.min(MAX_DAILY_QUESTS, Math.round(Number(questCount)) || MAX_DAILY_QUESTS));
  const playerRef = leagueCol(db, 'league_players').doc(uid);
  const userRef = db.collection('users').doc(uid);

  return db.runTransaction(async (tx) => {
    const [pSnap, uSnap] = await Promise.all([tx.get(playerRef), tx.get(userRef)]);
    const p = pSnap.exists ? pSnap.data() : {};
    const user = uSnap.exists ? uSnap.data() : {};
    const { gold, numeric } = goldOf(uSnap);
    if (p.chestDay === today && p.chestResult) return { error: 'ALREADY_OPENED', chest: p.chestResult, gold };
    const claimed = p.questDay === today && Array.isArray(p.questClaimed) ? p.questClaimed : [];
    if (!pSnap.exists || claimed.length < needed) return { error: 'NOT_READY', gold, claimed: claimed.length, needed };

    const energyNow = !Number.isFinite(p.energy) || !p.energyAt
      ? ENERGY_MAX
      : Math.min(ENERGY_MAX, p.energy + Math.max(0, Math.floor((nowMs - p.energyAt) / ENERGY_UNIT_MS)));
    const chest = chestContent(rollRarity(rand()), {
      owned: normalizeUnlockedItems(user.unlockedItems),
      gender: user.avatarConfig?.gender === 'female' ? 'female' : 'male',
      unlimitedEnergy,
      energyFull: energyNow >= ENERGY_MAX,
      prices: PREMIUM_ITEM_PRICES,
      itemGender: ITEM_GENDER,
    }, rand);

    const playerUpdate = { chestDay: today, chestResult: chest };
    let nextGold = gold;
    if (chest.kind === 'gold') {
      nextGold = gold + chest.gold;
      tx.set(userRef, numeric ? { gold: FieldValue.increment(chest.gold) } : { gold: nextGold }, { merge: true });
    } else if (chest.kind === 'skin') {
      tx.set(userRef, { unlockedItems: FieldValue.arrayUnion(chest.itemId) }, { merge: true });
    } else {
      // Énergie : même règle que l'appli (recharge 1 ⚡ toutes les 55 min à partir de maintenant)
      playerUpdate.energy = chest.energy === 'full' ? ENERGY_MAX : Math.min(ENERGY_MAX, energyNow + chest.energy);
      playerUpdate.energyAt = nowMs;
      chest.energyAfter = playerUpdate.energy;
    }
    tx.update(playerRef, playerUpdate);
    return { chest, gold: nextGold };
  });
}

/** Paie la quête « Importe ton emploi du temps » (une seule fois). */
export async function claimImportQuest(db, uid) {
  const userRef = db.collection('users').doc(uid);
  return db.runTransaction(async (tx) => {
    const uSnap = await tx.get(userRef);
    const { gold, numeric } = goldOf(uSnap);
    const data = uSnap.exists ? uSnap.data() : {};
    if (data.questImportClaimed) return { error: 'ALREADY_CLAIMED', gold };
    const slots = Array.isArray(data.classSlots) ? data.classSlots : [];
    if (slots.length < 3) return { error: 'NO_TIMETABLE', gold };
    tx.set(userRef, {
      questImportClaimed: true,
      ...(numeric ? { gold: FieldValue.increment(IMPORT_QUEST_GOLD) } : { gold: gold + IMPORT_QUEST_GOLD }),
    }, { merge: true });
    return { gold: gold + IMPORT_QUEST_GOLD, rewardGold: IMPORT_QUEST_GOLD };
  });
}
