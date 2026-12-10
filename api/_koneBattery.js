/**
 * Batterie de KONÉ tenue par le SERVEUR (2026-11-30, demande du fondateur).
 *
 * Avant : le serveur croyait le chiffre envoyé par l'appli ; un élève pouvait envoyer « 100 % » et contourner la grève.
 * Maintenant la valeur de référence vit dans `kone_battery/<uid>`, collection fermée à l'appli par les règles
 * Firestore (seul le serveur, via firebase-admin, y lit et y écrit). L'appli ne peut plus que :
 *  - signaler des séances ratées (`kone_drain`) : chaque séance n'est comptée qu'une fois (clé unique) ;
 *  - signaler une mini-leçon / un mini-jeu terminé (`kone_recharge`) : +25 %, au plus une recharge par minute
 *    et 12 par jour.
 * La grève (0 %) s'applique à tout le monde, Pro et Plus compris (décision du fondateur, 2026-11-30).
 * Mêmes règles que src/lib/gamification/koneBattery.ts (−30 % par séance ratée, palier critique 1–5 %).
 */

export const KONE_BATTERY_COLLECTION = 'kone_battery';
/** KONAN V2 : batterie retirée (bougie bleue à la place). Le code ci-dessous reste pour l'historique et les tests. */
export const KONE_BATTERY_RETIRED = true;
export const KONE_MISS_PENALTY = 30;
export const KONE_RECHARGE = 25;
export const KONE_RECHARGE_MIN_GAP_MS = 60 * 1000;
export const KONE_RECHARGES_PER_DAY = 12;
const MAX_KEYS = 400;
const MAX_KEYS_PER_REPORT = 60;

export function clampBattery(value, fallback = 100) {
  const n = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(0, Math.min(100, Math.round(n)));
}

/** 100 → 70 → 40 → 5 (zone critique 1–5 %) → 0 (grève). Identique au calcul de l'appli. */
export function drainOne(battery) {
  const b = clampBattery(battery);
  if (b <= 5) return 0;
  const next = b - KONE_MISS_PENALTY;
  if (next <= 10) return Math.max(1, Math.min(5, b - 35));
  return next;
}

function dayKey(nowMs) {
  return new Date(nowMs).toISOString().slice(0, 10);
}

/** Clés de séances ratées envoyées par l'appli (`<idSéance>_<AAAA-MM-JJ>`), nettoyées. */
export function cleanMissedKeys(raw) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  for (const k of raw) {
    const s = String(k ?? '').trim();
    if (s.length >= 3 && s.length <= 160 && /_\d{4}-\d{2}-\d{2}$/.test(s) && !out.includes(s)) out.push(s);
    if (out.length >= MAX_KEYS_PER_REPORT) break;
  }
  return out;
}

/**
 * Premier passage d'un élève : on part de la dernière valeur enregistrée sur son profil (déjà calculée par
 * l'appli, séances ratées comprises), avec les clés déjà comptées pour ne jamais compter deux fois une séance.
 */
export function seedFromProfile(userData, nowMs) {
  const raw = typeof userData?.koneBattery === 'number'
    ? userData.koneBattery
    : userData?.userAccount?.koneBattery;
  const keys = Array.isArray(userData?.konePenalizedKeys)
    ? userData.konePenalizedKeys.filter((k) => typeof k === 'string').slice(-MAX_KEYS)
    : [];
  return {
    battery: clampBattery(raw, 100),
    penalizedKeys: keys,
    rechargeDay: '',
    rechargeCount: 0,
    lastRechargeAt: 0,
    updatedAt: new Date(nowMs).toISOString(),
    seeded: true,
  };
}

function normalize(data, userData, nowMs) {
  if (!data || typeof data.battery !== 'number') return seedFromProfile(userData, nowMs);
  return {
    battery: clampBattery(data.battery, 100),
    penalizedKeys: Array.isArray(data.penalizedKeys) ? data.penalizedKeys.filter((k) => typeof k === 'string') : [],
    rechargeDay: typeof data.rechargeDay === 'string' ? data.rechargeDay : '',
    rechargeCount: Number(data.rechargeCount) || 0,
    lastRechargeAt: Number(data.lastRechargeAt) || 0,
    updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : new Date(nowMs).toISOString(),
    seeded: false,
  };
}

/** Séances ratées : −30 % par clé jamais vue. Fonction pure (testable). */
export function applyMissed(state, keys, nowMs) {
  const seen = new Set(state.penalizedKeys);
  let battery = state.battery;
  let applied = 0;
  for (const k of keys) {
    if (seen.has(k)) continue;
    seen.add(k);
    battery = drainOne(battery);
    applied += 1;
  }
  return {
    ...state,
    battery,
    penalizedKeys: Array.from(seen).slice(-MAX_KEYS),
    ...(applied ? { updatedAt: new Date(nowMs).toISOString() } : {}),
    applied,
  };
}

/** Recharge +25 % si la pause d'une minute et la limite du jour sont respectées. Fonction pure (testable). */
export function applyRecharge(state, nowMs) {
  const day = dayKey(nowMs);
  const count = state.rechargeDay === day ? state.rechargeCount : 0;
  if (count >= KONE_RECHARGES_PER_DAY) return { ...state, refused: 'DAILY_LIMIT' };
  if (state.lastRechargeAt && nowMs - state.lastRechargeAt < KONE_RECHARGE_MIN_GAP_MS) return { ...state, refused: 'TOO_SOON' };
  return {
    ...state,
    battery: Math.min(100, state.battery + KONE_RECHARGE),
    rechargeDay: day,
    rechargeCount: count + 1,
    lastRechargeAt: nowMs,
    updatedAt: new Date(nowMs).toISOString(),
    refused: null,
  };
}

function toDoc(state, uid) {
  return {
    userId: uid,
    battery: state.battery,
    penalizedKeys: state.penalizedKeys,
    rechargeDay: state.rechargeDay,
    rechargeCount: state.rechargeCount,
    lastRechargeAt: state.lastRechargeAt,
    updatedAt: state.updatedAt,
  };
}

async function readProfile(db, uid) {
  try {
    const snap = await db.collection('users').doc(uid).get();
    return snap.exists ? snap.data() : null;
  } catch {
    return null;
  }
}

/** Valeur de référence (crée le document au premier passage). `userData` : profil déjà lu, si disponible. */
export async function readKoneBattery(db, uid, { userData, nowMs = Date.now() } = {}) {
  const ref = db.collection(KONE_BATTERY_COLLECTION).doc(uid);
  const snap = await ref.get();
  if (snap.exists && typeof snap.data()?.battery === 'number') return clampBattery(snap.data().battery, 100);
  const profile = userData === undefined ? await readProfile(db, uid) : userData;
  const seed = seedFromProfile(profile, nowMs);
  await ref.set(toDoc(seed, uid), { merge: true }).catch(() => {});
  return seed.battery;
}

/**
 * Actions de l'appli : `kone_status`, `kone_drain` (body.keys) et `kone_recharge`.
 * Ouvertes à tous les élèves connectés (la batterie s'affiche aussi en Gratuit).
 * @returns {Promise<{ status: number, data: object }>}
 */
export async function handleKoneBatteryAction({ body, uid, getDb, nowMs = Date.now() }) {
  // KONAN V2 (2026-12-06) : la batterie est remplacée par la bougie bleue, KONÉ n'est plus jamais en grève.
  // Les anciennes versions de l'appli encore installées reçoivent « 100 % » sans rien écrire.
  if (KONE_BATTERY_RETIRED) {
    const action = body?.action;
    if (action !== 'kone_status' && action !== 'kone_drain' && action !== 'kone_recharge') {
      return { status: 400, data: { success: false, error: 'BAD_ACTION' } };
    }
    return {
      status: 200,
      data: { success: true, koneBattery: 100, ...(action === 'kone_recharge' ? { recharged: true } : action === 'kone_drain' ? { applied: 0 } : {}) },
    };
  }
  let db;
  try {
    db = await getDb();
  } catch {
    return { status: 503, data: { success: false, error: 'SERVER_UNAVAILABLE' } };
  }
  const action = body?.action;
  try {
    if (action === 'kone_status') {
      const battery = await readKoneBattery(db, uid, { nowMs });
      return { status: 200, data: { success: true, koneBattery: battery } };
    }
    if (action !== 'kone_drain' && action !== 'kone_recharge') {
      return { status: 400, data: { success: false, error: 'BAD_ACTION' } };
    }
    const keys = action === 'kone_drain' ? cleanMissedKeys(body?.keys) : [];
    const ref = db.collection(KONE_BATTERY_COLLECTION).doc(uid);
    const profile = await readProfile(db, uid);
    let result;
    await db.runTransaction(async (tx) => {
      const snap = await tx.get(ref);
      const state = normalize(snap.exists ? snap.data() : null, profile, nowMs);
      result = action === 'kone_drain' ? applyMissed(state, keys, nowMs) : applyRecharge(state, nowMs);
      if (state.seeded || result.applied || (action === 'kone_recharge' && !result.refused)) {
        tx.set(ref, toDoc(result, uid), { merge: true });
      }
    });
    return {
      status: 200,
      data: {
        success: true,
        koneBattery: result.battery,
        ...(action === 'kone_recharge' ? { recharged: !result.refused, ...(result.refused ? { refused: result.refused } : {}) } : { applied: result.applied }),
      },
    };
  } catch {
    return { status: 503, data: { success: false, error: 'SERVER_UNAVAILABLE' } };
  }
}
