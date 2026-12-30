/**
 * Photo de profil visible par tous (fondateur, 2026-12-15 : « les utilisateurs choisissent eux-mêmes leur avatar
 * dans leur galerie, tout le monde doit voir ça ; l'avatar doit être approprié, pas sexuel, pas pornographique »).
 *
 * - La photo montrée aux autres est la petite photo de la ligue (64 × 64, ≤ 16 Ko, ou la photo du compte Google).
 * - Elle n'est montrée aux AUTRES qu'après une vérification automatique (Gemini, consigne stricte : en cas de doute,
 *   refusée). L'élève voit toujours sa propre photo.
 * - Le résultat est rangé avec l'empreinte (sha256) de la photo : une photo n'est vérifiée qu'une fois.
 * - Lien https accepté seulement s'il vient de Google (photo du compte) : un autre site pourrait changer l'image
 *   après la vérification.
 * Le préfixe « _ » empêche Vercel d'en faire une route (appelé par /api/league).
 */
import { createHash } from 'node:crypto';
import { leagueCol, cleanAvatar } from './_leagueRules.js';

const MODEL = 'gemini-3.5-flash-lite';
const TIMEOUT_MS = 12_000;
/** Après une panne de l'IA, nouvel essai au plus tôt 1 h plus tard. */
const RETRY_AFTER_MS = 60 * 60 * 1000;
export const PHOTO_CHECKS_PER_DAY = 12;

export const photoHash = (src) => createHash('sha256').update(String(src || '')).digest('hex').slice(0, 32);

/** Photo que l'on a le droit de montrer : image embarquée, ou photo hébergée par Google. */
export function shareablePhoto(src) {
  const s = cleanAvatar(src);
  if (!s) return '';
  if (s.startsWith('data:image/')) return s;
  try {
    const u = new URL(s);
    return u.protocol === 'https:' && /(^|\.)googleusercontent\.com$/i.test(u.hostname) ? s : '';
  } catch {
    return '';
  }
}

/** Photo de la fiche de ligue montrée aux autres élèves : seulement si elle a été vérifiée et acceptée. */
export function approvedAvatar(player) {
  const src = shareablePhoto(player?.avatar);
  if (!src) return '';
  const c = player?.avatarCheck;
  return c && c.ok === true && c.hash === photoHash(src) ? src : '';
}

export const PHOTO_SYSTEM_INSTRUCTION = [
  'Tu vérifies la photo de profil d’un élève dans une application scolaire utilisée par des adolescents (souvent mineurs).',
  'Cette photo sera vue par tous les élèves.',
  'REFUSE (ok:false) si la photo montre : nudité ou semi-nudité, sous-vêtements ou maillot de bain dans une pose suggestive,',
  'contenu sexuel ou suggestif, pornographie, geste obscène, violence, sang, arme pointée, drogue, alcool mis en avant,',
  'symbole haineux, texte insultant ou vulgaire, image choquante ou dégoûtante.',
  'ACCEPTE (ok:true) : un visage, un selfie, une photo de groupe ordinaire, un animal, un paysage, un dessin, un personnage',
  'de dessin animé, un logo, un objet, une photo floue ou sombre mais anodine.',
  'En cas de doute sur un contenu sexuel ou violent : refuse.',
  'Réponds UNIQUEMENT en JSON : {"ok": true|false, "raison": "quelques mots"}.',
].join(' ');

let clientPromise = null;
async function getClient(apiKey) {
  if (!clientPromise) clientPromise = import('@google/genai').then(({ GoogleGenAI }) => new GoogleGenAI({ apiKey }));
  return clientPromise;
}

/** Image → { data (base64), mimeType } ; photo Google : téléchargée (≤ 1 Mo, 6 s). */
async function imagePart(src) {
  const m = /^data:(image\/(?:jpeg|png|webp));base64,(.+)$/.exec(src);
  if (m) return { data: m[2], mimeType: m[1] };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6000);
  try {
    const r = await fetch(src, { signal: controller.signal, redirect: 'follow' });
    if (!r.ok) throw new Error(`FETCH_${r.status}`);
    const type = String(r.headers.get('content-type') || '').split(';')[0].trim();
    if (!/^image\/(jpeg|png|webp|gif)$/.test(type)) throw new Error('NOT_IMAGE');
    const buf = Buffer.from(await r.arrayBuffer());
    if (buf.length > 1_000_000) throw new Error('TOO_BIG');
    return { data: buf.toString('base64'), mimeType: type };
  } finally {
    clearTimeout(timer);
  }
}

/** Lit la réponse de l'IA : { ok, reason } ou null si inutilisable. */
export function parseVerdict(text) {
  let s = String(text || '').trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '');
  const a = s.indexOf('{');
  const b = s.lastIndexOf('}');
  if (a < 0 || b < a) return null;
  s = s.slice(a, b + 1);
  try {
    const j = JSON.parse(s);
    if (typeof j.ok !== 'boolean') return null;
    return { ok: j.ok, reason: String(j.raison || j.reason || '').slice(0, 120) };
  } catch {
    return null;
  }
}

/**
 * Vérifie une photo. Renvoie { ok: true|false, reason } (décision) ou { error } (IA indisponible : rien n'est décidé).
 * `generate` : remplaçable dans les tests.
 */
export async function moderatePhoto(src, { apiKey, generate } = {}) {
  const photo = shareablePhoto(src);
  if (!photo) return { ok: false, reason: 'format' };
  let part;
  try {
    part = await imagePart(photo);
  } catch (e) {
    return { error: `image: ${e?.message || e}` };
  }
  if (!generate) {
    if (!apiKey) return { error: 'pas de clé IA' };
    let ai;
    try { ai = await getClient(apiKey); } catch { clientPromise = null; return { error: 'bibliothèque IA indisponible' }; }
    generate = (req) => ai.models.generateContent(req);
  }
  const controller = new AbortController();
  let timer;
  const timeout = new Promise((resolve) => { timer = setTimeout(() => { controller.abort(); resolve('timeout'); }, TIMEOUT_MS); });
  try {
    const call = generate({
      model: MODEL,
      contents: [{ role: 'user', parts: [{ inlineData: part }, { text: 'Cette photo de profil est-elle acceptable ?' }] }],
      config: {
        systemInstruction: PHOTO_SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json',
        temperature: 0,
        maxOutputTokens: 120,
        thinkingConfig: { thinkingLevel: 'minimal' },
        abortSignal: controller.signal,
      },
    });
    const res = await Promise.race([call, timeout]);
    if (res === 'timeout') return { error: 'IA trop lente' };
    // Image bloquée par les filtres de Google : contenu dangereux → refusée
    const blocked = res?.promptFeedback?.blockReason || /SAFETY|PROHIBITED|BLOCKLIST/i.test(String(res?.candidates?.[0]?.finishReason || ''));
    if (blocked) return { ok: false, reason: 'filtre de sécurité' };
    const verdict = parseVerdict(res?.text);
    return verdict || { error: 'réponse IA inutilisable' };
  } catch (e) {
    return { error: `IA indisponible${e?.status ? ` (${e.status})` : ''}` };
  } finally {
    clearTimeout(timer);
  }
}

const checksCol = (db) => leagueCol(db, 'photo_checks');

/** Prend une vérification du jour AVANT d'appeler l'IA (transaction) ; faux si les 12 sont utilisées. */
async function takeCheck(db, uid, nowMs) {
  const ref = checksCol(db).doc(uid);
  const day = new Date(nowMs).toISOString().slice(0, 10);
  return db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const prev = snap.exists ? snap.data() : {};
    const used = prev.day === day ? Number(prev.n) || 0 : 0;
    if (used >= PHOTO_CHECKS_PER_DAY) return false;
    tx.set(ref, { ...prev, day, n: used + 1 });
    return true;
  });
}

/**
 * L'élève vient de choisir une photo (action photo_check) : vérification tout de suite, pour lui dire de suite
 * si elle est refusée. Le résultat est gardé (empreinte) : la synchronisation de la ligue le reprend sans repayer.
 */
export async function checkProfilePhoto(db, uid, rawPhoto, { apiKey, generate, nowMs = Date.now() } = {}) {
  const photo = shareablePhoto(rawPhoto);
  if (!photo) return { error: 'BAD_PHOTO' };
  const hash = photoHash(photo);
  const ref = checksCol(db).doc(uid);
  const snap = await ref.get();
  const prev = snap.exists ? snap.data() : {};
  const known = (prev.results || {})[hash];
  if (known && typeof known.ok === 'boolean') return { ok: known.ok };
  if (!(await takeCheck(db, uid, nowMs))) return { error: 'DAY_LIMIT' };
  const v = await moderatePhoto(photo, { apiKey, generate });
  if (v.error) return { pending: true };
  // On garde les 20 dernières décisions (empreinte → résultat)
  const results = Object.fromEntries(
    Object.entries({ ...(prev.results || {}), [hash]: { ok: v.ok, at: nowMs } })
      .sort((x, y) => (y[1].at || 0) - (x[1].at || 0)).slice(0, 20),
  );
  await ref.update({ results });
  await leagueCol(db, 'league_players').doc(uid).get().then((lp) => {
    if (lp.exists && shareablePhoto(lp.get('avatar')) === photo) {
      return lp.ref.update({ avatarCheck: { hash, ok: v.ok, at: nowMs } });
    }
    return null;
  }).catch(() => {});
  return { ok: v.ok };
}

/**
 * Après une synchronisation de la ligue : si la photo de la fiche n'a pas encore de verdict, on le cherche
 * (décision déjà prise par photo_check, sinon vérification maintenant). Photo Google comprise.
 */
export async function ensureAvatarChecked(db, uid, player, { apiKey, generate, nowMs = Date.now() } = {}) {
  const photo = shareablePhoto(player?.avatar);
  if (!photo) return null;
  const hash = photoHash(photo);
  const cur = player.avatarCheck;
  if (cur && cur.hash === hash && (typeof cur.ok === 'boolean' || nowMs - (cur.at || 0) < RETRY_AFTER_MS)) return cur;
  const ref = leagueCol(db, 'league_players').doc(uid);
  const prev = await checksCol(db).doc(uid).get().catch(() => null);
  const known = prev?.exists ? (prev.get('results') || {})[hash] : null;
  let next;
  if (known && typeof known.ok === 'boolean') {
    next = { hash, ok: known.ok, at: nowMs };
  } else if (!(await takeCheck(db, uid, nowMs))) {
    next = { hash, pending: true, at: nowMs }; // trop de photos différentes aujourd'hui : pas montrée, vérifiée plus tard
  } else {
    const v = await moderatePhoto(photo, { apiKey, generate });
    next = v.error ? { hash, pending: true, at: nowMs } : { hash, ok: v.ok, at: nowMs };
  }
  await ref.update({ avatarCheck: next }).catch(() => {});
  return next;
}
