/**
 * KONAN Famille (fondateur, 2026-12-31) : un seul paiement, 4 places KONAN Plus, une réserve d'IA commune par mois.
 *
 * - La famille porte l'identifiant de celui qui paie (son compte occupe la première place). Il reçoit un code et le
 *   donne aux trois autres ; chacun garde son compte, ses leçons et sa ligue.
 * - Chaque élève garde les limites de Plus, ET la famille a sa réserve (FAMILY_MONTH_LIMITS) : même entièrement
 *   utilisée, elle coûte moins que le prix payé.
 * - La fiche subscriptions/{uid} de chaque membre contient `famille: { id, endsAt }` : le serveur connaît la formule
 *   sans lecture de plus. À la fin de l'abonnement, l'accès s'arrête tout seul (date dépassée).
 *
 * Collections (préfixe des paiements, jamais lisibles par l'application) : families/{uid du payeur},
 * family_usage/{uid du payeur} (réserve du mois), family_tries/{uid} (essais de code).
 */
import { randomBytes, randomInt } from 'node:crypto';
import { monthOf, dayOf, takeUsage } from './_aiUsage.js';
import { firstNameOf } from './_nameRules.js';
import { FAMILY_SEATS, familyEndsAt, familyOf } from './_subscriptionRules.js';
import { payCol } from './_subscriptionStore.js';

/**
 * Réserve commune par mois civil. Coût si TOUT est utilisé (estimation du 2026-12-31, prix de Google au 2027-01-01,
 * 1 $ = 600 F) : sujets 2 600 + corrections 1 800 + devoirs en photo 2 600 + messages 4 800 + voix 1 560
 * + « J'explique à KONE » 960 ≈ 14 300 F, pour 15 000 F payés. Les mêmes nombres sont montrés dans PlansSheet.tsx.
 */
export const FAMILY_MONTH_LIMITS = { sujet: 20, correction: 20, photoCorrection: 20, count: 600, voice: 120, voiceSuite: 360, feynman: 120 };
/** Arrivées par mois : 3 au début, et 3 remplacements (sinon les 4 places serviraient à toute une classe). */
export const FAMILY_JOINS_PER_MONTH = 6;
/** Codes essayés, et codes changés, par compte et par jour. */
export const FAMILY_TRIES_PER_DAY = 10;

// Sans 0/O, 1/I/L : le code se dicte au téléphone sans erreur
const CODE_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const newCode = () => Array.from({ length: 6 }, () => CODE_CHARS[randomInt(CODE_CHARS.length)]).join('');
/** « ab3-k9z », « AB3 K9Z » → « AB3K9Z » ; '' si ce n'est pas un code. */
export function cleanFamilyCode(raw) {
  const code = String(raw ?? '').toUpperCase().replace(/[\s-]/g, '');
  return code.length === 6 && [...code].every((c) => CODE_CHARS.includes(c)) ? code : '';
}

const famRef = (db, id, env) => payCol(db, 'families', env).doc(id);
const subRef = (db, uid, env) => payCol(db, 'subscriptions', env).doc(uid);
const usageRef = (db, id, env) => payCol(db, 'family_usage', env).doc(id);
const dataOf = (snap) => (snap?.exists ? snap.data() : null);
const newMember = (uid, name, nowMs) => ({ uid, id: randomBytes(4).toString('hex'), name: firstNameOf(name), at: new Date(nowMs).toISOString() });
const NO_PLAN = { tier: 'free', endsAt: null, provisional: false, trustBlocked: false };

/**
 * Compteur de la famille à ajouter à `takeUsage` (liste vide si l'élève n'est pas en Famille). `partage` : il suit le
 * compteur de l'élève (demande renvoyée = gratuite ; photo illisible = rendue).
 */
export function familyPool(db, family, add, env = process.env) {
  if (!family) return [];
  return [{ ref: usageRef(db, family, env), add, month: Object.fromEntries(Object.keys(add).map((f) => [f, FAMILY_MONTH_LIMITS[f]])), partage: true }];
}

/** Ce qui reste à la famille ce mois-ci pour ce champ ; `usage` = son compteur (celui d'un autre mois vaut zéro). */
export function familyLeft(field, usage, nowMs = Date.now()) {
  const used = usage?.mois?.id === monthOf(dayOf(nowMs)) ? Number(usage.mois[field]) || 0 : 0;
  return Math.max(0, FAMILY_MONTH_LIMITS[field] - used);
}

export async function readFamilyUsage(db, family, env = process.env) {
  return family ? dataOf(await usageRef(db, family, env).get()) : null;
}

/**
 * Paiement (ou refus) d'une formule Famille, dans la transaction de l'appelant : lit tout, puis rend
 * { famille, write } ; `famille` va dans la fiche du payeur (écrite par l'appelant), `write` met les autres à jour.
 */
export async function prepareFamily(db, tx, owner, { payments, ownerSub, name, nowMs, env }) {
  const endsAtMs = familyEndsAt(payments);
  const ref = famRef(db, owner, env);
  const fam = dataOf(await tx.get(ref));
  const elsewhere = ownerSub?.famille?.id && ownerSub.famille.id !== owner ? famRef(db, ownerSub.famille.id, env) : null;
  const other = elsewhere ? dataOf(await tx.get(elsewhere)) : null;
  const listed = (fam?.members || []).filter((m) => m.uid !== owner);
  const subs = await Promise.all(listed.map((m) => tx.get(subRef(db, m.uid, env))));
  // Parti dans une autre famille entre-temps : il n'est plus à nous
  const members = listed.filter((m, i) => dataOf(subs[i])?.famille?.id === owner);
  const endsAt = endsAtMs ? new Date(endsAtMs).toISOString() : null;
  const famille = { id: owner, endsAt };
  const me = (fam?.members || []).find((m) => m.uid === owner) || newMember(owner, name, nowMs);
  return {
    famille,
    write() {
      tx.set(ref, { ...(fam || { createdAt: new Date(nowMs).toISOString() }), owner, code: fam?.code || newCode(), endsAt, members: [me, ...members], updatedAt: new Date(nowMs).toISOString() });
      for (const m of members) tx.update(subRef(db, m.uid, env), { famille });
      if (other) tx.update(elsewhere, { members: other.members.filter((m) => m.uid !== owner) });
    },
  };
}

/** Ce que voit un membre : les prénoms, la réserve du mois, et le code pour celui qui paie. null : pas de famille. */
export async function familyState(db, uid, { nowMs = Date.now(), env = process.env } = {}) {
  const id = dataOf(await subRef(db, uid, env).get())?.famille?.id;
  if (!id) return null;
  const [snap, usage] = await Promise.all([famRef(db, id, env).get(), readFamilyUsage(db, id, env)]);
  const fam = dataOf(snap);
  if (!fam || !fam.members.some((m) => m.uid === uid)) return null;
  const mine = fam.owner === uid;
  const shown = ['sujet', 'correction', 'photoCorrection', 'count', 'voice', 'feynman'];
  return {
    owner: mine, seats: FAMILY_SEATS, endsAt: fam.endsAt, active: Date.parse(fam.endsAt || '') > nowMs,
    code: mine ? fam.code : null,
    members: fam.members.map((m) => ({ id: m.id, name: m.name, me: m.uid === uid, owner: m.uid === fam.owner })),
    left: Object.fromEntries(shown.map((f) => [f, familyLeft(f, usage, nowMs)])),
    limits: Object.fromEntries(shown.map((f) => [f, FAMILY_MONTH_LIMITS[f]])),
  };
}

/** Un essai de plus aujourd'hui (codes tapés ou changés) ; false : trop d'essais. */
async function countTry(db, uid, field, nowMs, env) {
  return (await takeUsage(db, [{ ref: payCol(db, 'family_tries', env).doc(uid), add: { [field]: 1 }, max: { [field]: FAMILY_TRIES_PER_DAY } }], nowMs)).ok;
}

/**
 * L'élève tape le code reçu.
 * Erreurs : BAD_CODE, TOO_MANY_TRIES, FAMILY_ENDED, FAMILY_FULL, ALREADY_IN_FAMILY, TOO_MANY_CHANGES.
 */
export async function joinFamily(db, uid, rawCode, { name, nowMs = Date.now(), env = process.env } = {}) {
  const code = cleanFamilyCode(rawCode);
  if (!code) return { error: 'BAD_CODE' };
  if (!(await countTry(db, uid, 'essais', nowMs, env))) return { error: 'TOO_MANY_TRIES' };
  const error = await db.runTransaction(async (tx) => {
    const found = (await tx.get(payCol(db, 'families', env).where('code', '==', code).limit(1))).docs[0];
    if (!found) return 'BAD_CODE';
    const fam = found.data();
    const mySub = dataOf(await tx.get(subRef(db, uid, env)));
    if (fam.members.some((m) => m.uid === uid)) return null; // déjà dedans : code tapé deux fois
    if (!(Date.parse(fam.endsAt || '') > nowMs)) return 'FAMILY_ENDED';
    if (familyOf(mySub, nowMs)) return 'ALREADY_IN_FAMILY';
    if (fam.members.length >= FAMILY_SEATS) return 'FAMILY_FULL';
    const month = monthOf(dayOf(nowMs));
    const joins = fam.joins?.id === month ? fam.joins.n : 0;
    if (joins >= FAMILY_JOINS_PER_MONTH) return 'TOO_MANY_CHANGES';
    // Ancienne famille terminée : sa place y est libérée (sauf la sienne, s'il en était le payeur)
    const oldId = mySub?.famille?.id;
    const old = oldId && oldId !== uid ? dataOf(await tx.get(famRef(db, oldId, env))) : null;
    if (old) tx.update(famRef(db, oldId, env), { members: old.members.filter((m) => m.uid !== uid) });
    tx.update(found.ref, { members: [...fam.members, newMember(uid, name, nowMs)], joins: { id: month, n: joins + 1 } });
    tx.set(subRef(db, uid, env), { ...(mySub || NO_PLAN), famille: { id: found.id, endsAt: fam.endsAt }, updatedAt: new Date(nowMs).toISOString() });
    return null;
  });
  return error ? { error } : { family: await familyState(db, uid, { nowMs, env }) };
}

/**
 * Une place se libère : l'élève part (sans `memberId`), ou celui qui paie retire quelqu'un.
 * Celui qui paie ne peut pas quitter sa famille : il l'a payée.
 */
export async function freeSeat(db, uid, memberId = '', { nowMs = Date.now(), env = process.env } = {}) {
  const error = await db.runTransaction(async (tx) => {
    const id = dataOf(await tx.get(subRef(db, uid, env)))?.famille?.id;
    const fam = id ? dataOf(await tx.get(famRef(db, id, env))) : null;
    if (!fam) return 'NOT_FOUND';
    if (memberId && fam.owner !== uid) return 'OWNER_ONLY';
    const who = fam.members.find((m) => (memberId ? m.id === memberId : m.uid === uid));
    if (!who) return 'NOT_FOUND';
    if (who.uid === fam.owner) return 'OWNER_STAYS';
    const theirs = dataOf(await tx.get(subRef(db, who.uid, env)));
    tx.update(famRef(db, id, env), { members: fam.members.filter((m) => m !== who) });
    if (theirs?.famille?.id === id) {
      const { famille: _gone, ...rest } = theirs;
      tx.set(subRef(db, who.uid, env), { ...rest, updatedAt: new Date(nowMs).toISOString() });
    }
    return null;
  });
  return error ? { error } : { family: await familyState(db, uid, { nowMs, env }) };
}

/** Nouveau code (l'ancien ne marche plus) : pour celui qui paie, si le code a été trop partagé. */
export async function renewFamilyCode(db, uid, { nowMs = Date.now(), env = process.env } = {}) {
  const fam = dataOf(await famRef(db, uid, env).get());
  if (!fam || fam.owner !== uid) return { error: 'OWNER_ONLY' };
  if (!(await countTry(db, uid, 'codes', nowMs, env))) return { error: 'TOO_MANY_TRIES' };
  await famRef(db, uid, env).update({ code: newCode() });
  return { family: await familyState(db, uid, { nowMs, env }) };
}

/**
 * Compte supprimé. Un membre : sa place se libère. Celui qui paie : les autres gardent l'accès jusqu'à la date déjà
 * payée, mais plus personne n'entre. À appeler AVANT d'effacer sa fiche d'abonnement.
 */
export async function forgetFamilyMember(db, uid, env = process.env) {
  await db.runTransaction(async (tx) => {
    const joined = dataOf(await tx.get(subRef(db, uid, env)))?.famille?.id;
    const ids = [...new Set([uid, joined].filter(Boolean))];
    const snaps = await Promise.all(ids.map((id) => tx.get(famRef(db, id, env))));
    for (const snap of snaps) {
      const fam = dataOf(snap);
      if (!fam) continue;
      const members = fam.members.filter((m) => m.uid !== uid);
      if (members.length) tx.update(snap.ref, { members, ...(fam.owner === uid ? { owner: null, code: '' } : {}) });
      else { tx.delete(snap.ref); tx.delete(usageRef(db, snap.id, env)); }
    }
  });
  await payCol(db, 'family_tries', env).doc(uid).delete();
}
