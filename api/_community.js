/**
 * Communauté d'entraide (fondateur, étape 2, 2026-12-15) : questions de cours partagées depuis une mini-leçon
 * et check-ins (« Comment était ta journée ? ») partagés avec les amis ou tout le monde.
 *
 * - Aucune publication libre : un post est soit une question (énoncé copié de la leçon, sans la réponse),
 *   soit un check-in.
 * - Tout le monde peut réagir en un geste. Pas de commentaires sous une question ; mais les autres peuvent y
 *   RÉPONDRE comme à un petit quiz (fondateur, 2026-12-15) : chacun voit seulement son résultat (coche verte ou
 *   croix + bonne réponse), l'auteur voit seulement le nombre d'élèves qui ont répondu.
 *   Les check-ins peuvent recevoir des réponses bienveillantes.
 * - Protection des élèves : prénom, photo vérifiée et classe seulement (jamais l'école ni la ville). TOUS les textes
 *   sont vérifiés (insultes, moqueries, liens, numéros), ceux de la question compris (énoncé, propositions,
 *   explication, matière, chapitre), et la classe vient d'une liste fixe (_classLabels.js).
 * - Limites par jour (questions, check-ins, réponses) tenues par le serveur.
 * - Notifications (2026-12-26) : chaque première réaction, chaque commentaire et chaque réponse au quiz prévient
 *   l'auteur du post (voir _communityAlerts.js ; le cron envoie).
 * Le préfixe « _ » empêche Vercel d'en faire une route (appelé par /api/league, actions community_*).
 */
import { FieldPath, FieldValue } from 'firebase-admin/firestore';
import { leagueCol } from './_leagueRules.js';
import { firstNameOf } from './_nameRules.js';
import { approvedAvatar } from './_photoModeration.js';
import { COMMUNITY_LIMITS as L, COMMUNITY_REACTIONS, checkCommunityText, classKey, cleanQuestionSnapshot, sharedQuestionProblem } from './_communityRules.js';
import { safeClassLabel } from './_classLabels.js';
import { recordCommunityEvent } from './_communityAlerts.js';

/**
 * Notification Entraide (fondateur 2026-12-26) : rangée pour le cron, jamais bloquante (la réaction ou le
 * commentaire est déjà enregistré ; une erreur ici ne le fait pas échouer).
 */
async function notifyLater(db, targetUid, ev, nowMs) {
  try {
    await recordCommunityEvent(db, targetUid, ev, nowMs);
  } catch (err) {
    console.warn('[community/alert]', err?.message || err);
  }
}

const postsCol = (db) => leagueCol(db, 'community');
const quotaCol = (db) => leagueCol(db, 'community_quota');
const friendsCol = (db) => leagueCol(db, 'friendships');
const PAGE = 40;
const MOODS = ['great', 'ok', 'tired', 'hard'];
const dayKeyOf = (ms) => new Date(ms).toISOString().slice(0, 10);
const newId = (nowMs) => `${nowMs.toString(36)}${Math.random().toString(36).slice(2, 8)}`;

/** Auteur vu par les autres : prénom et classe de la liste (la photo est lue à chaque affichage, voir communityList). */
async function authorOf(db, uid, fallbackClass = '') {
  const lp = await leagueCol(db, 'league_players').doc(uid).get().catch(() => null);
  const d = lp?.exists ? lp.data() : {};
  return {
    authorName: firstNameOf(d.displayName),
    authorClass: safeClassLabel(d.classLabel, d.gradeLevel) || safeClassLabel(fallbackClass),
    konanId: String(d.konanId || ''),
  };
}

/** Bonne réponse d'une question partagée (gardée par le serveur, jamais envoyée avant que l'élève ait répondu). */
function cleanAnswerKey(raw, snapshot) {
  const n = snapshot?.options?.length || 0;
  if (!raw || typeof raw !== 'object' || n < 2 || !ANSWERABLE.includes(snapshot.exerciseType)) return null;
  const index = Number(raw.index);
  if (!Number.isInteger(index) || index < 0 || index >= n) return null;
  return { index, explanation: String(raw.explanation || '').trim().slice(0, L.explanationMax) };
}
/** Questions auxquelles les autres peuvent répondre : une seule bonne proposition à toucher. */
const ANSWERABLE = ['mcq', 'qcm', 'true_false', 'fill_words'];
const MAX_ANSWERS = 2000;

/** Photos vérifiées gardées 10 min en mémoire du serveur : elles changent rarement et coûtaient la moitié du fil. */
const PHOTO_TTL_MS = 10 * 60 * 1000;
const PHOTO_CACHE_MAX = 500;
const photoCaches = new WeakMap();

/** Photos vérifiées des auteurs (une lecture groupée pour celles qui manquent) ; sa propre photo toujours, lue sur sa fiche. */
async function authorPhotos(db, uid, uids, me, nowMs) {
  const out = new Map();
  if (me?.exists) out.set(uid, String(me.get('avatar') || ''));
  let cache = photoCaches.get(db);
  if (!cache || cache.size > PHOTO_CACHE_MAX) photoCaches.set(db, (cache = new Map()));
  const missing = [];
  for (const u of new Set(uids.filter((x) => x && x !== uid))) {
    const hit = cache.get(u);
    if (hit && nowMs - hit.at < PHOTO_TTL_MS) out.set(u, hit.photo);
    else missing.push(u);
  }
  if (!missing.length) return out;
  const snaps = await db.getAll(...missing.slice(0, 100).map((u) => leagueCol(db, 'league_players').doc(u))).catch(() => []);
  snaps.forEach((s) => {
    const photo = s?.exists ? approvedAvatar(s.data()) : '';
    if (s) cache.set(s.id, { photo, at: nowMs });
    if (photo) out.set(s.id, photo);
  });
  return out;
}

/** Compte du jour (questions, check-ins, réponses) ; refuse au-delà de la limite. Transaction. */
async function takeQuota(db, uid, kind, max, nowMs) {
  const ref = quotaCol(db).doc(uid);
  const day = dayKeyOf(nowMs);
  return db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const cur = snap.exists && snap.get('day') === day ? snap.data() : { day };
    const used = Number(cur[kind]) || 0;
    if (used >= max) return false;
    tx.set(ref, { ...cur, day, [kind]: used + 1 }, { merge: false });
    return true;
  });
}

function reactionCounts(map) {
  const out = { support: 0, helpful: 0, celebrate: 0 };
  for (const r of Object.values(map || {})) if (COMMUNITY_REACTIONS.includes(r)) out[r] += 1;
  return out;
}

/** Post tel que l'appli le reçoit (pas d'uid des autres élèves). */
function view(doc, uid, { friends, myClass, photos }) {
  const x = doc.data();
  const mine = x.uid === uid;
  const answers = x.answersBy || {};
  const my = !mine && x.answerKey ? answers[uid] : null;
  return {
    id: doc.id,
    type: x.type,
    authorName: x.authorName || 'Un élève',
    authorClass: safeClassLabel(x.authorClass),
    avatar: photos?.get(x.uid) || '',
    konanId: x.konanId || '',
    // Petit quiz (fondateur, 2026-12-15) : les autres répondent, chacun voit SON résultat ;
    // l'auteur ne voit que le nombre d'élèves qui ont répondu (jamais qui, ni juste ou faux)
    answerable: Boolean(x.answerKey),
    answerCount: Object.keys(answers).length,
    myAnswer: my ? { choice: my.c, correct: Boolean(my.ok), correctIndex: x.answerKey.index, explanation: x.answerKey.explanation || '' } : null,
    createdAt: x.createdAt,
    subject: x.subject || undefined,
    chapterTitle: x.chapterTitle || undefined,
    questionSnapshot: x.questionSnapshot || undefined,
    mood: x.mood || undefined,
    content: x.content || '',
    visibility: x.visibility === 'friends' ? 'friends' : 'public',
    reactions: reactionCounts(x.reactionsBy),
    myReaction: (x.reactionsBy || {})[uid] || null,
    replies: (Array.isArray(x.replies) ? x.replies : []).map((r) => ({
      id: r.id, authorName: r.authorName, authorClass: safeClassLabel(r.authorClass), text: r.text, createdAt: r.createdAt,
      isAcceptedAnswer: Boolean(r.isAcceptedAnswer), mine: r.uid === uid,
    })),
    mine,
    relation: mine ? 'me' : friends.has(x.uid) ? 'friend' : 'world',
    sameClass: Boolean(myClass) && classKey(safeClassLabel(x.authorClass)) === myClass,
  };
}

/** Le fil : posts récents ; les check-ins « amis » ne sont montrés qu'aux amis de l'auteur (et à lui). */
export async function communityList(db, uid, nowMs = Date.now()) {
  const [snap, frSnap, me] = await Promise.all([
    postsCol(db).orderBy('at', 'desc').limit(PAGE).get(),
    friendsCol(db).doc(uid).get(),
    leagueCol(db, 'league_players').doc(uid).get().catch(() => null),
  ]);
  const friends = new Set(frSnap.exists && Array.isArray(frSnap.data()?.friends) ? frSnap.data().friends : []);
  const myLabel = me?.exists ? safeClassLabel(me.get('classLabel'), me.get('gradeLevel')) : '';
  const myClass = classKey(myLabel);
  const docs = snap.docs.filter((d) => {
    const x = d.data();
    return x.visibility !== 'friends' || x.uid === uid || friends.has(x.uid);
  });
  const photos = await authorPhotos(db, uid, docs.map((d) => d.get('uid')), me, nowMs);
  const posts = docs.map((d) => view(d, uid, { friends, myClass, photos }));
  return { posts, myClass: myLabel };
}

/** Question de cours partagée depuis une mini-leçon (énoncé + propositions, jamais la réponse). */
export async function postQuestion(db, uid, body, nowMs = Date.now()) {
  const snapshot = cleanQuestionSnapshot(body.questionSnapshot);
  if (!snapshot) return { error: 'EMPTY' };
  const note = checkCommunityText(body.content, L.contentMax, { allowEmpty: true });
  if (!note.ok) return { error: note.reason };
  // L'énoncé, les propositions, l'explication, la matière et le chapitre viennent de l'appli : vérifiés aussi
  const answerKey = cleanAnswerKey(body.answer, snapshot);
  const subject = String(body.subject || '').trim().slice(0, 60);
  const chapterTitle = String(body.chapterTitle || '').trim().slice(0, 120);
  const problem = sharedQuestionProblem({ snapshot, answerKey, subject, chapterTitle });
  if (problem) return { error: problem };
  if (!(await takeQuota(db, uid, 'questions', L.questionsPerDay, nowMs))) return { error: 'DAY_LIMIT' };
  const author = await authorOf(db, uid, body.authorClass);
  const ref = postsCol(db).doc(`q_${newId(nowMs)}`);
  await ref.create({
    uid, type: 'question', ...author,
    subject,
    chapterTitle,
    questionSnapshot: snapshot,
    content: note.text,
    visibility: 'public',
    createdAt: new Date(nowMs).toISOString(), at: nowMs,
    reactionsBy: {}, replies: [],
    ...(answerKey ? { answerKey, answersBy: {} } : {}),
  });
  return { id: ref.id, answerable: Boolean(answerKey) };
}

/**
 * Un élève répond à une question partagée (une seule fois). Il apprend tout de suite s'il a juste (coche verte)
 * ou faux (croix + bonne réponse). L'auteur ne peut pas répondre à sa propre question.
 */
export async function answerPost(db, uid, id, rawChoice, nowMs = Date.now()) {
  const choice = Number(rawChoice);
  if (!Number.isInteger(choice) || choice < 0) return { error: 'BAD_CHOICE' };
  const ref = postsCol(db).doc(String(id || '').slice(0, 140));
  const out = await db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    if (!snap.exists) return { error: 'NOT_FOUND' };
    const key = snap.get('answerKey');
    if (snap.get('type') !== 'question' || !key) return { error: 'NOT_ANSWERABLE' };
    if (snap.get('uid') === uid) return { error: 'OWN_POST' };
    const answers = snap.get('answersBy') || {};
    const result = (a) => ({ choice: a.c, correct: Boolean(a.ok), correctIndex: key.index, explanation: key.explanation || '' });
    if (answers[uid]) return { myAnswer: result(answers[uid]), answerCount: Object.keys(answers).length, already: true };
    const n = snap.get('questionSnapshot')?.options?.length || 0;
    if (choice >= n) return { error: 'BAD_CHOICE' };
    if (Object.keys(answers).length >= MAX_ANSWERS) return { error: 'TOO_MANY' };
    const mine = { c: choice, ok: choice === key.index, at: nowMs };
    tx.update(ref, new FieldPath('answersBy', uid), mine);
    return {
      myAnswer: result(mine), answerCount: Object.keys(answers).length + 1,
      notify: { to: snap.get('uid'), subject: snap.get('subject') || '' },
    };
  });
  if (!out.notify) return out;
  // L'auteur apprend combien d'élèves ont répondu (jamais qui, ni juste ou faux)
  await notifyLater(db, out.notify.to, { postId: ref.id, postType: 'question', subject: out.notify.subject, kind: 'answer', total: out.answerCount }, nowMs);
  const { notify: _n, ...pub } = out;
  return pub;
}

/** Check-in partagé (amis ou communauté). Une seule publication par check-in (clé fixe), 1 par jour. */
export async function postCheckIn(db, uid, body, nowMs = Date.now()) {
  const mood = MOODS.includes(body.mood) ? body.mood : null;
  const visibility = body.visibility === 'friends' ? 'friends' : body.visibility === 'public' ? 'public' : null;
  const entryId = String(body.entryId || '').replace(/[^\w-]/g, '').slice(0, 40);
  if (!mood || !visibility || !entryId) return { error: 'EMPTY' };
  const text = checkCommunityText(body.content, L.contentMax, { allowEmpty: true });
  if (!text.ok) return { error: text.reason };
  const ref = postsCol(db).doc(`c_${uid}_${entryId}`.slice(0, 140));
  if ((await ref.get()).exists) return { id: ref.id, already: true };
  if (!(await takeQuota(db, uid, 'checkins', L.checkinsPerDay, nowMs))) return { error: 'DAY_LIMIT' };
  const author = await authorOf(db, uid, body.authorClass);
  try {
    await ref.create({
      uid, type: 'checkin', ...author, mood, content: text.text, visibility,
      createdAt: new Date(nowMs).toISOString(), at: nowMs,
      reactionsBy: {}, replies: [],
    });
  } catch {
    return { id: ref.id, already: true };
  }
  return { id: ref.id };
}

/**
 * Réaction (une par élève, changeable ; null = retirer). Pas sur ses propres posts.
 * La PREMIÈRE réaction d'un élève sur un post prévient l'auteur (notification Entraide) ; la changer, la retirer
 * puis la remettre ne le prévient pas une deuxième fois (reactNotified).
 */
export async function reactPost(db, uid, id, reaction, nowMs = Date.now()) {
  const r = reaction === null || reaction === undefined || reaction === '' ? null : String(reaction);
  if (r !== null && !COMMUNITY_REACTIONS.includes(r)) return { error: 'BAD_REACTION' };
  const ref = postsCol(db).doc(String(id || '').slice(0, 140));
  const out = await db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    if (!snap.exists) return { error: 'NOT_FOUND' };
    if (snap.get('uid') === uid) return { error: 'OWN_POST' };
    const before = snap.get('reactionsBy') || {};
    const first = r !== null && !before[uid] && !(snap.get('reactNotified') || {})[uid];
    if (first) tx.update(ref, new FieldPath('reactionsBy', uid), r, new FieldPath('reactNotified', uid), true);
    else tx.update(ref, new FieldPath('reactionsBy', uid), r === null ? FieldValue.delete() : r);
    const next = { ...before };
    if (r === null) delete next[uid]; else next[uid] = r;
    const counts = reactionCounts(next);
    return {
      reactions: counts, myReaction: r,
      notify: first ? { to: snap.get('uid'), postType: snap.get('type'), subject: snap.get('subject') || '', total: counts.support + counts.helpful + counts.celebrate } : null,
    };
  });
  if (out.error) return out;
  const { notify, ...pub } = out;
  if (notify) {
    await notifyLater(db, notify.to, { postId: ref.id, postType: notify.postType, subject: notify.subject, kind: 'reaction', reaction: r, total: notify.total }, nowMs);
  }
  return pub;
}

/** Réponse (explication ou encouragement). Texte vérifié, limites par post et par jour. */
export async function replyPost(db, uid, id, rawText, nowMs = Date.now()) {
  const t = checkCommunityText(rawText, L.replyMax);
  if (!t.ok) return { error: t.reason };
  const ref = postsCol(db).doc(String(id || '').slice(0, 140));
  const pre = await ref.get();
  if (!pre.exists) return { error: 'NOT_FOUND' };
  // Question partagée : seulement montrée, pas de réponses
  if (pre.get('type') === 'question') return { error: 'NO_REPLIES' };
  if (pre.get('visibility') === 'friends' && pre.get('uid') !== uid) {
    const fr = await friendsCol(db).doc(uid).get();
    if (!(fr.exists && (fr.get('friends') || []).includes(pre.get('uid')))) return { error: 'NOT_FOUND' };
  }
  if (!(await takeQuota(db, uid, 'replies', L.repliesPerDay, nowMs))) return { error: 'DAY_LIMIT' };
  const author = await authorOf(db, uid);
  const out = await db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    if (!snap.exists) return { error: 'NOT_FOUND' };
    const replies = Array.isArray(snap.get('replies')) ? snap.get('replies') : [];
    if (replies.length >= L.repliesPerPost) return { error: 'TOO_MANY' };
    const reply = {
      id: `r_${newId(nowMs)}`, uid, authorName: author.authorName, authorClass: author.authorClass,
      text: t.text, createdAt: new Date(nowMs).toISOString(), isAcceptedAnswer: false,
    };
    // replyUids : retrouve les réponses d'un élève qui supprime son compte (_deleteAccount.js)
    tx.update(ref, { replies: [...replies, reply], replyUids: [...new Set([...replies.map((x) => x?.uid).filter(Boolean), uid])] });
    const { uid: _u, ...pub } = reply;
    return { reply: { ...pub, mine: true }, postUid: snap.get('uid'), postType: snap.get('type'), earlier: replies.map((x) => x?.uid) };
  });
  if (out.error) return out;
  const { postUid, postType, earlier, ...pub } = out;
  const ev = { postId: ref.id, postType, kind: 'reply', name: author.authorName, text: t.text };
  if (postUid !== uid) {
    // Un commentaire sous le post de quelqu'un : son auteur est prévenu
    await notifyLater(db, postUid, ev, nowMs);
  } else {
    // L'auteur répond sous son propre post : ceux qui y avaient écrit sont prévenus (10 au plus)
    const others = [...new Set((earlier || []).filter((u) => u && u !== uid))].slice(-10);
    await Promise.all(others.map((u) => notifyLater(db, u, { ...ev, theirs: true }, nowMs)));
  }
  return pub;
}


/** L'auteur retire son post. */
export async function deletePost(db, uid, id) {
  const ref = postsCol(db).doc(String(id || '').slice(0, 140));
  const snap = await ref.get();
  if (!snap.exists) return { deleted: true };
  if (snap.get('uid') !== uid) return { error: 'NOT_AUTHOR' };
  await ref.delete();
  return { deleted: true };
}
