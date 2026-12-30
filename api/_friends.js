/**
 * AMIS (2026-11-17), comme sur Duolingo :
 * - on ajoute un ami avec son ID KONAN (« KN-123456 ») : il reçoit une demande (cloche + notification sur
 *   son téléphone, même appli fermée), il accepte ou refuse, et celui qui a demandé reçoit la réponse ;
 * - fiche publique d'un élève (depuis la ligue ou la liste d'amis) : photo, nom, ID, XP au total,
 *   nombre d'amis, abonnement ; rien d'autre ;
 * - confidentialité : recevoir ou non des demandes, profil visible par tous ou par mes amis seulement.
 * Données : friendships/{uid} (écrites par le serveur seulement ; les règles Firestore refusent tout accès direct).
 */
import { createHash } from 'node:crypto';
import { leagueCol, publicName, cleanAvatar, DIVISIONS, ONLINE_WINDOW_MS, clampDivision, candleOf } from './_leagueRules.js';
import { sendPushToUser } from './_pushSend.js';
import { sanitizeAvatarConfig } from './_avatar.js';
import { approvedAvatar } from './_photoModeration.js';
import { BACKGROUNDS, FRAMES, TITLES } from './_holidayRules.js';
import { safeClassLabel } from './_classLabels.js';

/** Récompenses de profil portées (recopiées par le serveur dans la fiche de ligue) : seulement des valeurs connues. */
const known = (list, v) => (typeof v === 'string' && list.includes(v) ? v : null);

export const MAX_FRIENDS = 200;
export const MAX_PENDING = 50;
export const MAX_REQUESTS_PER_DAY = 20;
const MAX_NOTICES = 30;

const dayKeyOf = (ms) => new Date(ms).toISOString().slice(0, 10);

/** « kn 123456 », « 123456 », « KN-123456 » → « KN-123456 » ; sinon ''. */
export function normalizeKonanId(raw) {
  const m = String(raw || '').trim().toUpperCase().replace(/\s+/g, '').match(/^(?:KN-?)?(\d{6})$/);
  return m ? `KN-${m[1]}` : '';
}

/** ID KONAN déterministe à partir de l'identifiant du compte (secours si le champ n'était pas encore enregistré). */
export function konanIdFromUid(uid) {
  const s = String(uid || '');
  if (!s) return '';
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = ((h << 5) - h) + s.charCodeAt(i);
    h |= 0;
  }
  return `KN-${Math.abs(h) % 900000 + 100000}`;
}

const emptyDoc = (uid) => ({ uid, friends: [], incoming: [], outgoing: [], notices: [], allowRequests: true, profileVisibility: 'all' });
const fsCol = (db) => leagueCol(db, 'friendships');

/** Fiche d'amitié d'un élève (vide s'il n'en a pas encore). */
async function readDoc(tx, db, uid) {
  const snap = await (tx ? tx.get(fsCol(db).doc(uid)) : fsCol(db).doc(uid).get());
  return snap.exists ? { ...emptyDoc(uid), ...snap.data() } : emptyDoc(uid);
}

/** Élève dont c'est l'ID KONAN (compte ou fiche de ligue), ou null. */
export async function uidOfKonanId(db, konanId) {
  const id = normalizeKonanId(konanId);
  if (!id) return null;
  const users = db.collection('users');
  // Le champ konanId de la fiche est écrit par l'appli : un tricheur peut y recopier l'ID d'un autre élève
  // (audit sécurité 2026-11-30). Plusieurs comptes avec le même ID → on garde le VRAI propriétaire, celui dont
  // l'identifiant de compte donne cet ID (calcul fixe, impossible à imiter).
  const pick = (snap) => {
    if (snap.empty) return null;
    const owner = snap.docs.find((d) => konanIdFromUid(d.id) === id);
    if (owner) return owner.id;
    return snap.docs.length === 1 ? snap.docs[0].id : null; // ambigu et aucun vrai propriétaire : personne
  };
  const found = pick(await users.where('konanId', '==', id).limit(5).get())
    || pick(await users.where('userAccount.konanId', '==', id).limit(5).get())
    || pick(await leagueCol(db, 'league_players').where('konanId', '==', id).limit(5).get());
  return found;
}

/** Infos publiques de plusieurs élèves : nom, photo, ID, formule, XP au total, division, nombre d'amis. */
export async function publicCards(db, uids) {
  const ids = [...new Set(uids.filter(Boolean))].slice(0, 300);
  const out = new Map();
  if (!ids.length) return out;
  // La fiche de ligue suffit presque toujours (nom, ID, formule) : la fiche du compte n'est lue que s'il manque
  // quelque chose (élève jamais passé par la ligue) — une lecture de moins par ami (2026-12-30)
  const league = await db.getAll(...ids.map((u) => leagueCol(db, 'league_players').doc(u)));
  const missing = ids.filter((_u, i) => !league[i].exists || !league[i].get('displayName') || !normalizeKonanId(league[i].get('konanId')));
  const [userList, friendDocs] = await Promise.all([
    !missing.length ? [] : db.getAll(...missing.map((u) => db.collection('users').doc(u)), { fieldMask: ['konanId', 'studentName', 'planTier', 'isPro', 'plan', 'avatarConfig', 'unlockedItems', 'userAccount.konanId', 'userAccount.name', 'userAccount.avatar', 'userAccount.customAvatar', 'userAccount.planTier'] }),
    db.getAll(...ids.map((u) => fsCol(db).doc(u))),
  ]);
  const users = new Map(missing.map((u, i) => [u, userList[i]]));
  ids.forEach((uid, i) => {
    const lp = league[i].exists ? league[i].data() : {};
    const account = users.get(uid);
    const us = account?.exists ? account.data() : {};
    const fr = friendDocs[i].exists ? friendDocs[i].data() : {};
    const tierRaw = String(lp.planTier || us.planTier || us.userAccount?.planTier || 'free').toLowerCase();
    const isPro = tierRaw === 'pro' || tierRaw === 'plus' || us.isPro === true || String(us.plan || '').toLowerCase() === 'pro';
    const resolvedId = normalizeKonanId(us.konanId || us.userAccount?.konanId || lp.konanId) || konanIdFromUid(uid);
    if (account?.exists && !us.konanId && resolvedId) {
      db.collection('users').doc(uid).set({ konanId: resolvedId }, { merge: true }).catch(() => {});
    }
    out.set(uid, {
      uid,
      konanId: resolvedId,
      name: lp.displayName || publicName(us.studentName || us.userAccount?.name || ''),
      avatar: cleanAvatar(lp.avatar || us.userAccount?.customAvatar || us.userAccount?.avatar || ''),
      // Photo montrée aux autres : seulement la photo de la ligue vérifiée (fondateur, 2026-12-15)
      publicAvatar: approvedAvatar(lp),
      // Les skins payants non achetés ne sont jamais montrés aux autres (anti-triche)
      avatarConfig: sanitizeAvatarConfig(us.avatarConfig, { isPro, owned: us.unlockedItems || [] })
        // (déjà nettoyée par le serveur dans la fiche de ligue : achats connus à ce moment-là)
        || sanitizeAvatarConfig(lp.avatarConfig, { isPro, owned: account ? us.unlockedItems || [] : undefined }) || null,
      tier: tierRaw === 'pro' || tierRaw === 'plus' ? tierRaw : 'free',
      // Classe (déjà visible de tous dans la ligue) et « en ligne » (appli ouverte il y a moins de 10 min)
      classLabel: safeClassLabel(lp.classLabel, lp.gradeLevel),
      online: Date.now() - (Date.parse(lp.updatedAt || '') || 0) < ONLINE_WINDOW_MS,
      totalXp: Number(lp.totalXp) || 0,
      // Événement Fêtes : cadre, titre et fond de profil portés (gardés à vie)
      frame: known(FRAMES, lp.frame),
      title: known(TITLES, lp.title),
      background: known(BACKGROUNDS, lp.background),
      // Série de la bougie (page « Série » → onglet « Entre amis »)
      ...(() => { const c = candleOf(lp, Date.now()); return { streak: c.streak, litToday: c.litToday }; })(),
      division: lp.division ? DIVISIONS[clampDivision(lp.division) - 1].name : null,
      friendsCount: Array.isArray(fr.friends) ? fr.friends.length : 0,
      profileVisibility: fr.profileVisibility === 'friends' ? 'friends' : 'all',
      allowRequests: fr.allowRequests !== false,
    });
  });
  return out;
}

/** Ce qu'un élève voit d'un autre (fiche publique), selon le lien entre eux et les réglages de l'autre. */
function cardFor(card, relation) {
  // Fondateur, 2026-12-15 : la photo de profil est vue par tout le monde, une fois vérifiée (jamais de contenu
  // inapproprié) ; sans photo vérifiée, les initiales du nom
  const photo = relation === 'self' ? card.avatar : card.publicAvatar || '';
  const base = { konanId: card.konanId, name: card.name, avatar: photo, avatarConfig: card.avatarConfig || null, classLabel: card.classLabel || '', online: Boolean(card.online), relation, frame: card.frame || null, title: card.title || null, background: card.background || null };
  // Profil réservé aux amis : un inconnu ne voit que le nom, les initiales et l'ID
  if (card.profileVisibility === 'friends' && relation !== 'friend' && relation !== 'self') return { ...base, limited: true, canRequest: card.allowRequests && relation === 'none' };
  return { ...base, totalXp: card.totalXp, friendsCount: card.friendsCount, tier: card.tier, division: card.division, streak: card.streak || 0, litToday: Boolean(card.litToday), canRequest: card.allowRequests && relation === 'none' };
}

const relationOf = (me, otherUid) => (me.uid === otherUid ? 'self'
  : me.friends.includes(otherUid) ? 'friend'
    : me.outgoing.some((o) => o.to === otherUid) ? 'outgoing'
      : me.incoming.some((o) => o.from === otherUid) ? 'incoming' : 'none');

/** Empreinte de la fiche d'amitié : change dès qu'il y a une demande, une réponse, un message ou un réglage. */
const signatureOf = (me) => createHash('sha256')
  .update(JSON.stringify([me.friends, me.incoming, me.outgoing, me.notices, me.allowRequests !== false, me.profileVisibility]))
  .digest('base64url').slice(0, 20);

/**
 * Tout l'état « amis » de l'élève : amis, demandes reçues et envoyées, messages, réglages.
 * `knownSig` = empreinte que l'appli a déjà : si rien n'a changé, réponse courte (1 lecture au lieu de 2 par ami).
 */
export async function friendsState(db, uid, knownSig = '') {
  const me = await readDoc(null, db, uid);
  const sig = signatureOf(me);
  if (knownSig && knownSig === sig) return { unchanged: true, sig };
  const cards = await publicCards(db, [uid, ...me.friends, ...me.incoming.map((x) => x.from), ...me.outgoing.map((x) => x.to), ...me.notices.map((n) => n.from)]);
  const card = (u, relation) => (cards.get(u) ? cardFor(cards.get(u), relation) : null);
  const notices = me.notices.map((n) => ({ id: n.id, kind: n.kind, at: n.at, from: card(n.from, relationOf(me, n.from)) })).filter((n) => n.from);
  // Garantie : chaque demande d'ami entrante non traitée figure dans la cloche avec les boutons Accepter / Refuser
  const coveredIncomingIds = new Set(notices.filter((n) => n.kind === 'request' && n.from?.relation === 'incoming').map((n) => n.from.konanId));
  for (const inc of me.incoming) {
    const c = card(inc.from, 'incoming');
    if (c && c.konanId && !coveredIncomingIds.has(c.konanId)) {
      notices.unshift({ id: `request_${inc.from}_${inc.at || 0}`, kind: 'request', at: inc.at || Date.now(), from: c });
    }
  }
  return {
    sig,
    me: { konanId: cards.get(uid)?.konanId || '', friendsCount: me.friends.length, totalXp: cards.get(uid)?.totalXp || 0 },
    friends: me.friends.map((u) => card(u, 'friend')).filter(Boolean),
    incoming: me.incoming.map((x) => ({ ...card(x.from, 'incoming'), at: x.at })).filter((x) => x.konanId),
    outgoing: me.outgoing.map((x) => ({ ...card(x.to, 'outgoing'), at: x.at })).filter((x) => x.konanId),
    notices,
    privacy: { allowRequests: me.allowRequests !== false, profileVisibility: me.profileVisibility === 'friends' ? 'friends' : 'all' },
  };
}

/** Fiche publique d'un élève (par son ID KONAN). */
export async function publicProfile(db, uid, konanId) {
  const target = await uidOfKonanId(db, konanId);
  if (!target) return { error: 'NOT_FOUND' };
  const [me, cards] = await Promise.all([readDoc(null, db, uid), publicCards(db, [target])]);
  return { profile: cardFor(cards.get(target), relationOf(me, target)) };
}

const pushNotice = (doc, notice) => ({ ...doc, notices: [notice, ...(doc.notices || [])].slice(0, MAX_NOTICES) });

/** Demande d'ami par ID KONAN (si l'autre m'avait déjà demandé : nous devenons amis tout de suite). */
export async function sendFriendRequest(db, uid, konanId, nowMs = Date.now()) {
  const target = await uidOfKonanId(db, konanId);
  if (!target) return { error: 'NOT_FOUND' };
  if (target === uid) return { error: 'SELF' };
  const result = await db.runTransaction(async (tx) => {
    const [me, other] = await Promise.all([readDoc(tx, db, uid), readDoc(tx, db, target)]);
    if (me.friends.includes(target)) return { error: 'ALREADY_FRIENDS' };
    if (me.outgoing.some((o) => o.to === target)) return { error: 'ALREADY_SENT' };
    // L'autre m'avait déjà envoyé une demande : on devient amis directement
    if (me.incoming.some((o) => o.from === target)) {
      if (me.friends.length >= MAX_FRIENDS || other.friends.length >= MAX_FRIENDS) return { error: 'TOO_MANY_FRIENDS' };
      tx.set(fsCol(db).doc(uid), {
        ...me,
        friends: [...new Set([...me.friends, target])],
        incoming: me.incoming.filter((o) => o.from !== target),
        notices: me.notices.filter((n) => !(n.kind === 'request' && n.from === target)),
      });
      tx.set(fsCol(db).doc(target), pushNotice({ ...other, friends: [...new Set([...other.friends, uid])], outgoing: other.outgoing.filter((o) => o.to !== uid) }, { id: `accepted_${uid}_${nowMs}`, kind: 'accepted', from: uid, at: nowMs }));
      return { status: 'friends', notify: 'accepted' };
    }
    if (other.allowRequests === false) return { error: 'REQUESTS_CLOSED' };
    const today = dayKeyOf(nowMs);
    const sentToday = me.dayKey === today ? Number(me.dayRequests) || 0 : 0;
    if (sentToday >= MAX_REQUESTS_PER_DAY) return { error: 'DAILY_LIMIT' };
    if (me.outgoing.length >= MAX_PENDING || other.incoming.length >= MAX_PENDING) return { error: 'TOO_MANY_PENDING' };
    tx.set(fsCol(db).doc(uid), { ...me, outgoing: [...me.outgoing, { to: target, at: nowMs }], dayKey: today, dayRequests: sentToday + 1 });
    tx.set(fsCol(db).doc(target), pushNotice({ ...other, incoming: [...other.incoming, { from: uid, at: nowMs }] }, { id: `request_${uid}_${nowMs}`, kind: 'request', from: uid, at: nowMs }));
    return { status: 'sent', notify: 'request' };
  });
  if (result.error) return result;
  const [meMap, targetProf] = await Promise.all([
    publicCards(db, [uid, target]),
    readDoc(null, db, uid),
  ]);
  const me = meMap.get(uid);
  const targetCard = meMap.get(target);
  const who = me?.name || 'Un élève';
  await sendPushToUser(db, target, result.notify === 'request'
    ? { title: 'Nouvelle demande d’ami', body: `${who} veut devenir ton ami sur KONAN. Ouvre la cloche pour répondre.`, tag: 'konan-friend-request' }
    : { title: 'Nouvel ami sur KONAN', body: `${who} et toi êtes maintenant amis !`, tag: 'konan-friend-accepted' });
  return {
    status: result.status,
    profile: targetCard ? cardFor(targetCard, relationOf(targetProf, target)) : undefined,
  };
}

/** Réponse à une demande reçue : accepter (amis) ou refuser ; celui qui a demandé reçoit la réponse. */
export async function respondFriendRequest(db, uid, konanId, accept, nowMs = Date.now()) {
  const from = await uidOfKonanId(db, konanId);
  if (!from) return { error: 'NOT_FOUND' };
  const result = await db.runTransaction(async (tx) => {
    const [me, other] = await Promise.all([readDoc(tx, db, uid), readDoc(tx, db, from)]);
    if (!me.incoming.some((o) => o.from === from)) return { error: 'NO_REQUEST' };
    if (accept && (me.friends.length >= MAX_FRIENDS || other.friends.length >= MAX_FRIENDS)) return { error: 'TOO_MANY_FRIENDS' };
    const meNext = {
      ...me,
      incoming: me.incoming.filter((o) => o.from !== from),
      friends: accept ? [...new Set([...me.friends, from])] : me.friends,
      // La demande traitée disparaît de ma cloche
      notices: me.notices.filter((n) => !(n.kind === 'request' && n.from === from)),
    };
    const otherNext = pushNotice({
      ...other,
      outgoing: other.outgoing.filter((o) => o.to !== uid),
      friends: accept ? [...new Set([...other.friends, uid])] : other.friends,
    }, { id: `${accept ? 'accepted' : 'declined'}_${uid}_${nowMs}`, kind: accept ? 'accepted' : 'declined', from: uid, at: nowMs });
    tx.set(fsCol(db).doc(uid), meNext);
    tx.set(fsCol(db).doc(from), otherNext);
    return { status: accept ? 'friends' : 'declined' };
  });
  if (result.error) return result;
  const me = (await publicCards(db, [uid])).get(uid);
  const who = me?.name || 'Un élève';
  await sendPushToUser(db, from, accept
    ? { title: 'Demande d’ami acceptée', body: `${who} a accepté ta demande : vous êtes maintenant amis !`, tag: 'konan-friend-accepted' }
    : { title: 'Demande d’ami refusée', body: `${who} n’a pas accepté ta demande d’ami.`, tag: 'konan-friend-declined' });
  return result;
}

/** Retirer un ami (des deux côtés, sans message), ou annuler une demande envoyée. */
export async function removeFriend(db, uid, konanId) {
  const other = await uidOfKonanId(db, konanId);
  if (!other) return { error: 'NOT_FOUND' };
  await db.runTransaction(async (tx) => {
    const [me, them] = await Promise.all([readDoc(tx, db, uid), readDoc(tx, db, other)]);
    tx.set(fsCol(db).doc(uid), { ...me, friends: me.friends.filter((u) => u !== other), outgoing: me.outgoing.filter((o) => o.to !== other) });
    tx.set(fsCol(db).doc(other), {
      ...them,
      friends: them.friends.filter((u) => u !== uid),
      incoming: them.incoming.filter((o) => o.from !== uid),
      notices: them.notices.filter((n) => !(n.kind === 'request' && n.from === uid)),
    });
  });
  return { status: 'removed' };
}

/** Efface les notifications informatives lues (acceptées / refusées), en gardant les demandes entrantes en attente. */
export async function clearFriendNotices(db, uid) {
  const ref = fsCol(db).doc(uid);
  await db.runTransaction(async (tx) => {
    const me = await readDoc(tx, db, uid);
    const incomingSet = new Set((me.incoming || []).map((o) => o.from));
    const kept = (me.notices || []).filter((n) => n.kind === 'request' && incomingSet.has(n.from));
    tx.set(ref, { ...me, notices: kept });
  });
  return { status: 'cleared' };
}

/** Réglages de confidentialité : recevoir des demandes, profil visible par tous ou par mes amis seulement. */
export async function savePrivacy(db, uid, { allowRequests, profileVisibility }) {
  const ref = fsCol(db).doc(uid);
  await db.runTransaction(async (tx) => {
    const me = await readDoc(tx, db, uid);
    tx.set(ref, {
      ...me,
      allowRequests: allowRequests === undefined ? me.allowRequests !== false : allowRequests === true,
      profileVisibility: profileVisibility === 'friends' ? 'friends' : profileVisibility === 'all' ? 'all' : (me.profileVisibility || 'all'),
    });
  });
  return { status: 'saved' };
}
