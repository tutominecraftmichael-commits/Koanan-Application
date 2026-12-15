/**
 * Fil de la communauté (fondateur, 2026-12-09, comme Duolingo) : les réussites des élèves du monde entier,
 * dans la cloche. Tout le monde peut féliciter (« J'aime ») ; on ne commente que les réussites de ses amis.
 *
 * Protection des élèves (souvent mineurs) : seulement le PRÉNOM et l'avatar, jamais l'école, la ville ni la
 * classe ; réglage « Ne pas montrer mes réussites » (fiche d'amitié : shareFeed === false) qui efface aussi
 * celles déjà publiées. Les réussites sont détectées par le serveur (XP vérifiés), jamais déclarées par l'appli.
 * Le préfixe « _ » empêche Vercel d'en faire une route (appelé par /api/league).
 */
import { FieldPath, FieldValue } from 'firebase-admin/firestore';
import { leagueCol } from './_leagueRules.js';
import { approvedAvatar } from './_photoModeration.js';

const feedCol = (db) => leagueCol(db, 'feed');
const friendsCol = (db) => leagueCol(db, 'friendships');

/**
 * 2026-12-10 (fondateur : « pas à chaque fois qu'il y a un truc, rarement, comme Duolingo ») : seulement les
 * GRANDES réussites (plus de « mini-leçon sans faute » chaque jour, ni 5 / 10 leçons, ni coffre Épique, ni
 * quêtes), et au plus UNE publication par élève et par jour.
 */
export const STREAK_MILESTONES = [7, 30, 50, 100, 150, 200, 365];
export const DAY_LESSON_MILESTONES = [20];
const FEED_PAGE = 50;
const MAX_LIKES = 500;
/** Réactions au choix (fondateur, 2026-12-10, comme Duolingo) ; les anciens « J'aime » comptent comme « bravo ». */
export const FEED_REACTIONS = ['bravo', 'clap', 'fire', 'strong', 'wow'];

/** Nombre de réactions de chaque sorte, et celle de l'élève. Fonction pure. */
export function reactionSummary(doc, uid) {
  const counts = {};
  const map = doc?.reactions && typeof doc.reactions === 'object' ? doc.reactions : {};
  const likes = Array.isArray(doc?.likes) ? doc.likes : [];
  for (const [who, r] of Object.entries(map)) if (FEED_REACTIONS.includes(r) && !likes.includes(who)) counts[r] = (counts[r] || 0) + 1;
  for (const who of likes) {
    const r = FEED_REACTIONS.includes(map[who]) ? map[who] : 'bravo';
    counts[r] = (counts[r] || 0) + 1;
  }
  const mine = FEED_REACTIONS.includes(map[uid]) ? map[uid] : likes.includes(uid) ? 'bravo' : null;
  return { counts, mine };
}
const MAX_COMMENTS = 30;
const COMMENT_MAX_LEN = 140;

const SUBJECT_LABELS = {
  maths: 'Maths',
  'physique_chimie:physique': 'Physique',
  'physique_chimie:chimie': 'Chimie',
  physique_chimie: 'Physique-Chimie',
  svt: 'SVT',
  francais: 'Français',
  'histoire_geo:histoire': 'Histoire',
  'histoire_geo:geographie': 'Géographie',
  histoire_geo: 'Histoire-Géo',
  philosophie: 'Philosophie',
};
const subjectLabel = (key) => SUBJECT_LABELS[String(key || '')] || null;
const dayKeyOf = (ms) => new Date(ms).toISOString().slice(0, 10);

/** Prénom seul (protection des élèves) : premier mot du nom public. */
export function firstNameOf(name) {
  const first = String(name || '').trim().split(/\s+/)[0] || '';
  return first && first !== 'Élève' ? first.slice(0, 24) : 'Un élève';
}

/**
 * Réussites à publier après une synchronisation de la ligue (fonction pure, testée à part).
 * @param prev fiche de ligue avant, next après ; events = événements envoyés ; accepted = ids acceptés.
 * @returns {{ key: string, kind: string, text: string, subjectKey?: string }[]}
 */
export function feedEventsFromSync(prev, next, _events, _accepted, nowMs = Date.now()) {
  const out = [];
  const day = next?.dayKey || dayKeyOf(nowMs);
  // (« mini-leçon sans faute » retirée le 2026-12-10 : trop fréquente ; `events` et `accepted` ne servent plus)
  // Série de jours (bougie allumée chaque jour)
  const before = prev?.streakDay === next?.streakDay ? Number(prev?.streak) || 0 : (Number(next?.streak) || 0) - 1;
  const after = Number(next?.streak) || 0;
  for (const m of STREAK_MILESTONES) {
    if (before < m && after >= m) out.push({ key: `streak_${m}_${next.streakDay}`, kind: 'streak', text: `a allumé sa bougie ${m} jours d’affilée` });
  }
  // Mini-leçons dans la journée
  const count = (p) => (p?.dayKey === day && p?.daySubjCount ? Object.values(p.daySubjCount).reduce((s, n) => s + (Number(n) || 0), 0) : 0);
  const lessonsBefore = count(prev);
  const lessonsAfter = count(next);
  for (const m of DAY_LESSON_MILESTONES) {
    if (lessonsBefore < m && lessonsAfter >= m) out.push({ key: `lessons_${m}_${day}`, kind: 'lessons', text: `a fait ${m} mini-leçons aujourd’hui` });
  }
  return out;
}

/**
 * Publie UNE réussite au plus par élève et par jour (la plus importante : série, puis le reste). Toutes les
 * réussites sont partagées : plus de réglage « Montrer mes réussites » (fondateur, 2026-12-10). Prénom et
 * avatar seulement. Une réussite = un document (clé fixe : pas de doublon).
 */
export async function postFeedItems(db, uid, items, { name, konanId, avatarConfig } = {}, nowMs = Date.now()) {
  if (!items?.length) return 0;
  const day = dayKeyOf(nowMs);
  const frRef = friendsCol(db).doc(uid);
  const fr = await frRef.get();
  if (fr.exists && fr.data()?.lastFeedDay === day) return 0;
  const rank = (k) => (k === 'streak' ? 0 : k === 'lessons' ? 1 : 2);
  const best = [...items].sort((a, b) => rank(a.kind) - rank(b.kind)).slice(0, 1);
  let posted = 0;
  for (const it of best) {
    const ref = feedCol(db).doc(`${uid}_${it.key}`.slice(0, 140));
    try {
      await ref.create({
        uid,
        konanId: String(konanId || ''),
        name: firstNameOf(name),
        avatarConfig: avatarConfig || null,
        kind: it.kind,
        text: String(it.text || '').slice(0, 120),
        subjectKey: it.subjectKey || null,
        at: nowMs,
        likes: [],
        likeCount: 0,
        comments: [],
      });
      posted += 1;
    } catch {
      // déjà publiée (même clé) : rien à faire
    }
  }
  if (posted) await frRef.set({ lastFeedDay: day }, { merge: true }).catch(() => {});
  return posted;
}

/** Le fil : réussites récentes du monde entier ; mes amis et mon groupe de ligue sont signalés. */
export async function feedList(db, uid) {
  const [snap, frSnap, meSnap] = await Promise.all([
    feedCol(db).orderBy('at', 'desc').limit(FEED_PAGE).get(),
    friendsCol(db).doc(uid).get(),
    leagueCol(db, 'league_players').doc(uid).get(),
  ]);
  const friends = new Set(frSnap.exists && Array.isArray(frSnap.data()?.friends) ? frSnap.data().friends : []);
  let groupMates = new Set();
  const groupId = meSnap.exists ? meSnap.data()?.groupId : null;
  if (groupId) {
    const g = await leagueCol(db, 'league_groups').doc(groupId).get().catch(() => null);
    groupMates = new Set(g?.exists ? g.get('members') || [] : []);
  }
  // Photos vérifiées des auteurs (fondateur, 2026-12-15 : la photo choisie remplace l'ancien personnage)
  const authorIds = [...new Set(snap.docs.map((d) => d.get('uid')).filter(Boolean))].slice(0, 100);
  const photoSnaps = authorIds.length ? await db.getAll(...authorIds.map((u) => leagueCol(db, 'league_players').doc(u))).catch(() => []) : [];
  const photos = new Map(photoSnaps.filter((s) => s?.exists).map((s) => [s.id, s.id === uid ? String(s.get('avatar') || '') : approvedAvatar(s.data())]));
  const items = snap.docs.map((d) => {
    const x = d.data();
    const mine = x.uid === uid;
    const friend = friends.has(x.uid);
    const reactions = reactionSummary(x, uid);
    return {
      reactions: reactions.counts,
      myReaction: reactions.mine,
      id: d.id,
      name: x.name || 'Un élève',
      konanId: x.konanId || '',
      avatar: photos.get(x.uid) || '',
      kind: x.kind,
      text: x.text,
      at: x.at,
      likeCount: Number(x.likeCount) || 0,
      liked: Array.isArray(x.likes) && x.likes.includes(uid),
      // Commentaires visibles et possibles seulement entre amis (et sur ses propres réussites)
      comments: mine || friend ? (Array.isArray(x.comments) ? x.comments : []).map((c) => ({ name: c.name, text: c.text, at: c.at, mine: c.uid === uid })) : [],
      canComment: mine || friend,
      relation: mine ? 'me' : friend ? 'friend' : groupMates.has(x.uid) ? 'league' : 'world',
    };
  });
  return { items, shareFeed: true };
}

/** « J'aime » (ou ne plus aimer) une réussite. */
export async function feedLike(db, uid, id, like) {
  const ref = feedCol(db).doc(String(id || '').slice(0, 140));
  return db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    if (!snap.exists) return { error: 'NOT_FOUND' };
    const likes = Array.isArray(snap.data().likes) ? snap.data().likes : [];
    const has = likes.includes(uid);
    if (like && !has && likes.length < MAX_LIKES) tx.update(ref, { likes: FieldValue.arrayUnion(uid), likeCount: FieldValue.increment(1) });
    else if (!like && has) tx.update(ref, { likes: FieldValue.arrayRemove(uid), likeCount: FieldValue.increment(-1) });
    const likeCount = (Number(snap.data().likeCount) || 0) + (like && !has ? 1 : !like && has ? -1 : 0);
    return { liked: like, likeCount: Math.max(0, likeCount) };
  });
}

/**
 * Réagir à une réussite (🎉 👏 🔥 💪 🤩), une réaction par élève, qu'on peut changer ; `reaction` null = retirer.
 * Pas sur ses propres réussites.
 */
export async function feedReact(db, uid, id, reaction) {
  const r = reaction === null || reaction === undefined || reaction === '' ? null : String(reaction);
  if (r !== null && !FEED_REACTIONS.includes(r)) return { error: 'BAD_REACTION' };
  const ref = feedCol(db).doc(String(id || '').slice(0, 140));
  return db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    if (!snap.exists) return { error: 'NOT_FOUND' };
    const data = snap.data();
    if (data.uid === uid) return { error: 'OWN_ITEM' };
    const map = data.reactions && typeof data.reactions === 'object' ? data.reactions : {};
    const likes = Array.isArray(data.likes) ? data.likes : [];
    const had = Boolean(map[uid]) || likes.includes(uid);
    if (r && !had && Object.keys(map).length + likes.length >= MAX_LIKES) return { error: 'TOO_MANY' };
    // Ancien « J'aime » remplacé par la réaction choisie
    const updates = [new FieldPath('reactions', uid), r === null ? FieldValue.delete() : r];
    if (likes.includes(uid)) updates.push('likes', FieldValue.arrayRemove(uid), 'likeCount', FieldValue.increment(-1));
    tx.update(ref, ...updates);
    const nextMap = { ...map };
    if (r === null) delete nextMap[uid]; else nextMap[uid] = r;
    const summary = reactionSummary({ reactions: nextMap, likes: likes.filter((u) => u !== uid) }, uid);
    return { reactions: summary.counts, myReaction: summary.mine };
  });
}

/** Commentaire : seulement sur la réussite d'un ami (ou la sienne). Texte court, sans lien ni numéro. */
export async function feedComment(db, uid, id, rawText, { name } = {}, nowMs = Date.now()) {
  const text = String(rawText || '').replace(/\s+/g, ' ').trim().slice(0, COMMENT_MAX_LEN);
  if (text.length < 1) return { error: 'EMPTY' };
  if (/(https?:\/\/|www\.|\.com\b|@)/i.test(text) || /\d[\d\s.-]{7,}\d/.test(text)) return { error: 'NOT_ALLOWED' };
  const ref = feedCol(db).doc(String(id || '').slice(0, 140));
  const fr = await friendsCol(db).doc(uid).get();
  const friends = new Set(fr.exists && Array.isArray(fr.data()?.friends) ? fr.data().friends : []);
  return db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    if (!snap.exists) return { error: 'NOT_FOUND' };
    const owner = snap.data().uid;
    if (owner !== uid && !friends.has(owner)) return { error: 'FRIENDS_ONLY' };
    const comments = Array.isArray(snap.data().comments) ? snap.data().comments : [];
    if (comments.length >= MAX_COMMENTS) return { error: 'TOO_MANY' };
    const comment = { uid, name: firstNameOf(name), text, at: nowMs };
    tx.update(ref, { comments: [...comments, comment] });
    return { comment: { name: comment.name, text, at: nowMs, mine: true } };
  });
}

/** Réglage « Montrer mes réussites » ; le couper efface aussi celles déjà publiées. */
export async function setShareFeed(db, uid, share) {
  await friendsCol(db).doc(uid).set({ shareFeed: share === true }, { merge: true });
  if (share !== true) {
    const mine = await feedCol(db).where('uid', '==', uid).limit(300).get();
    await Promise.all(mine.docs.map((d) => d.ref.delete().catch(() => {})));
  }
  return { shareFeed: share === true };
}
