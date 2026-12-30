/**
 * Entraide : notifications quand quelqu'un réagit à un post, y laisse un commentaire ou répond au quiz d'une
 * question (fondateur 2026-12-26 : « à chaque fois qu'on envoie une réaction, il faut qu'il reçoive un message.
 * C'est impératif. Lorsque quelqu'un répond aussi en commentaire, il faut qu'il reçoive un message. »).
 *
 * 1. _community.js range chaque nouveauté dans community_alerts/{uid de celui qui doit être prévenu} (transaction) :
 *    post par post, ce qui est nouveau (réactions, commentaires, réponses au quiz) et le total du post.
 * 2. Le cron (api/cron-notifications.js, toutes les 2 minutes) l'envoie : UNE notification qui dit tout ce qui est nouveau
 *    (« Tu as reçu 5 encouragements : 5 personnes ont réagi à ta journée »). Plusieurs réactions dans la même minute
 *    = une seule notification qui les compte toutes. Au moins 2 min entre deux notifications d'Entraide (ce qui
 *    arrive entre-temps part dans la suivante). La nuit (22 h – 7 h, heure du téléphone), tout attend 7 h.
 *
 * Qui est nommé : pour une réaction ou une réponse au quiz, JAMAIS qui (l'appli ne le montre pas non plus),
 * seulement combien. Pour un commentaire : le prénom et le début du texte (déjà visibles sous le post).
 * Quand l'auteur d'un post répond sous son post, ceux qui y avaient écrit sont prévenus (« Awa t'a répondu »).
 * Le préfixe « _ » empêche Vercel d'en faire une route.
 */
import { DEFAULT_TIMEZONE, hourIn } from './_konanVoice.js';
import { leagueCol } from './_leagueRules.js';
import { deOf } from './_tomorrowAlert.js';

export const COMMUNITY_ALERT_GAP_MS = 2 * 60 * 1000;
const NIGHT_START = 22;
const NIGHT_END = 7;
const MAX_POSTS = 20;
/** Une notification d'Entraide reste valable 6 h si le téléphone est hors connexion (données coupées). */
export const COMMUNITY_TTL_S = 6 * 60 * 60;

export const alertsCol = (db) => leagueCol(db, 'community_alerts');

/** Mêmes emojis que les boutons de l'appli (CommunityView.tsx). */
const EMOJI = {
  checkin: { celebrate: '👏', support: '💪', helpful: '🚀' },
  question: { helpful: '💡', support: '💪', celebrate: '🔥' },
};
const emojiOf = (type, reaction) => EMOJI[type === 'question' ? 'question' : 'checkin'][reaction] || (type === 'question' ? '💡' : '👏');

const firstName = (name) => String(name || '').trim().split(/\s+/)[0]?.slice(0, 20) || 'Un élève';
const clip = (text, max) => {
  const t = String(text || '').replace(/\s+/g, ' ').trim();
  return t.length > max ? `${t.slice(0, max - 1).trimEnd()}…` : t;
};

/**
 * Range une nouveauté pour `targetUid`. ev = { postId, postType: 'checkin'|'question', subject?, kind: 'reaction'|'reply'|'answer',
 * reaction?, name?, text?, total, theirs? } (theirs = post d'un autre : c'est son auteur qui répond).
 * Jamais bloquant pour la réaction ou le commentaire : une erreur ici est ignorée par l'appelant.
 */
export async function recordCommunityEvent(db, targetUid, ev, nowMs = Date.now()) {
  if (!targetUid || String(targetUid).includes('__') || !ev?.postId) return false;
  const ref = alertsCol(db).doc(String(targetUid));
  await db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const cur = snap.exists ? snap.data() || {} : {};
    const pending = Boolean(cur.dueAt);
    const posts = pending && cur.posts && typeof cur.posts === 'object' ? { ...cur.posts } : {};
    const prev = posts[ev.postId] || {};
    const p = {
      type: ev.postType === 'question' ? 'question' : 'checkin',
      subject: clip(ev.subject || prev.subject || '', 40),
      theirs: Boolean(ev.theirs),
      newReactions: Number(prev.newReactions) || 0,
      newReplies: Number(prev.newReplies) || 0,
      newAnswers: Number(prev.newAnswers) || 0,
      ...(prev.lastReaction ? { lastReaction: prev.lastReaction } : {}),
      ...(prev.lastReply ? { lastReply: prev.lastReply } : {}),
      ...(prev.totalReactions !== undefined ? { totalReactions: prev.totalReactions } : {}),
      ...(prev.totalAnswers !== undefined ? { totalAnswers: prev.totalAnswers } : {}),
    };
    if (ev.kind === 'reaction') {
      p.newReactions += 1;
      p.lastReaction = String(ev.reaction || '');
      p.totalReactions = Math.max(p.newReactions, Number(ev.total) || 0);
    } else if (ev.kind === 'reply') {
      p.newReplies += 1;
      p.lastReply = { name: firstName(ev.name), text: clip(ev.text, 120) };
    } else if (ev.kind === 'answer') {
      p.newAnswers += 1;
      p.totalAnswers = Math.max(p.newAnswers, Number(ev.total) || 0);
    } else {
      return;
    }
    posts[ev.postId] = { ...p, at: nowMs };
    const kept = Object.entries(posts).sort((a, b) => (Number(b[1].at) || 0) - (Number(a[1].at) || 0)).slice(0, MAX_POSTS);
    // Envoi au plus tôt : tout de suite (prochain passage du cron), ou 2 min après la notification précédente
    const dueAt = pending ? Number(cur.dueAt) : Math.max(nowMs, (Number(cur.lastSentAt) || 0) + COMMUNITY_ALERT_GAP_MS);
    tx.set(ref, { uid: String(targetUid), posts: Object.fromEntries(kept), dueAt, lastSentAt: Number(cur.lastSentAt) || 0, updatedAt: nowMs });
  });
  return true;
}

/**
 * Ce qu'il faut faire maintenant d'une alerte due : 'send' ou 'defer' (nuit : à 7 h, heure du téléphone).
 * Les fuseaux sont à l'heure pleine (Afrique de l'Ouest, Europe) : 7 h pile.
 */
export function communityPlan(alert, { nowMs, tz = DEFAULT_TIMEZONE }) {
  if (!alert?.dueAt || Number(alert.dueAt) > nowMs) return { action: 'wait' };
  const hour = hourIn(new Date(nowMs), tz);
  if (hour >= NIGHT_START || hour < NIGHT_END) {
    const minute = new Date(nowMs).getUTCMinutes();
    const hoursLeft = (NIGHT_END - hour + 24) % 24;
    return { action: 'defer', at: nowMs + hoursLeft * 3600000 - minute * 60000 };
  }
  return { action: 'send' };
}

const plural = (n, one, many) => (n > 1 ? many : one);
const reacted = (n, who) => `${n} ${plural(n, who, `${who}s`)} ${plural(n, 'a', 'ont')} réagi`;

/** « Tu as reçu 5 encouragements : 5 personnes ont réagi à ta journée. » (ou « à ta question de Maths »). */
function reactionsLine(p) {
  const total = Math.max(1, Number(p.totalReactions) || p.newReactions);
  if (p.type === 'question') {
    return `Ta question${p.subject ? ` ${deOf(p.subject)}` : ''} a reçu ${total} ${plural(total, 'réaction', 'réactions')} : ${reacted(total, 'élève')}.`;
  }
  return `Tu as reçu ${total} ${plural(total, 'encouragement', 'encouragements')} : ${reacted(total, 'personne')} à ta journée.`;
}

/**
 * Le message à partir des nouveautés (posts = { postId: {...} }) : le plus important en titre (commentaire, puis
 * réactions, puis réponses au quiz), le reste résumé en une ligne.
 */
export function communityMessage(posts) {
  const list = Object.entries(posts || {})
    .filter(([, p]) => p && typeof p === 'object')
    .map(([id, p]) => ({ ...p, id }))
    .sort((a, b) => (Number(b.at) || 0) - (Number(a.at) || 0));
  const mine = list.filter((p) => !p.theirs);
  const theirs = list.filter((p) => p.theirs && p.newReplies > 0);
  const sum = (arr, k) => arr.reduce((s, p) => s + (Number(p[k]) || 0), 0);
  const replies = sum(mine, 'newReplies');
  const reactions = sum(mine, 'newReactions');
  const answers = sum(mine, 'newAnswers');

  let title = '';
  let body = '';
  let main = null;
  if (replies > 0) {
    main = mine.find((p) => p.newReplies > 0);
    const last = main.lastReply || { name: 'Un élève', text: '' };
    const where = main.type === 'question' ? 'ta question' : 'ta journée';
    title = replies === 1 ? `${last.name} t’a répondu 💬` : `${replies} nouveaux messages sur ${mine.filter((p) => p.newReplies > 0).length > 1 ? 'tes posts' : where} 💬`;
    body = replies === 1 ? `« ${last.text} »` : `${last.name} : « ${last.text} »`;
  } else if (theirs.length) {
    main = theirs[0];
    const last = main.lastReply || { name: 'Un élève', text: '' };
    title = `${last.name} t’a répondu 💬`;
    body = `Sous sa journée : « ${last.text} »`;
  } else if (reactions > 0) {
    main = mine.find((p) => p.newReactions > 0);
    const emoji = emojiOf(main.type, main.lastReaction);
    if (main.type === 'question') {
      title = main.newReactions === 1 ? `Ta question fait réagir ${emoji}` : `${main.newReactions} nouvelles réactions à ta question ${emoji}`;
    } else {
      title = main.newReactions === 1 ? `Quelqu’un t’encourage ${emoji}` : `${main.newReactions} nouveaux encouragements ${emoji}`;
    }
    body = reactionsLine(main);
  } else if (answers > 0) {
    main = mine.find((p) => p.newAnswers > 0);
    const total = Math.max(1, Number(main.totalAnswers) || main.newAnswers);
    title = main.newAnswers === 1 ? 'Un élève a répondu à ta question 🧠' : `${main.newAnswers} élèves ont répondu à ta question 🧠`;
    body = `Ta question${main.subject ? ` ${deOf(main.subject)}` : ''} a maintenant ${total} ${plural(total, 'réponse', 'réponses')}.`;
  } else {
    return null;
  }

  // Le reste, en une ligne : réactions du même post, puis les autres nouveautés
  const extra = [];
  if (!main.theirs && main.newReactions > 0 && replies > 0) extra.push(reactionsLine(main));
  const others = { reactions: 0, replies: 0, answers: 0 };
  for (const p of list) {
    if (p === main) continue;
    if (p.theirs) { others.replies += Number(p.newReplies) || 0; continue; }
    others.reactions += Number(p.newReactions) || 0;
    others.replies += Number(p.newReplies) || 0;
    others.answers += Number(p.newAnswers) || 0;
  }
  if (!main.theirs && main.newAnswers > 0 && (replies > 0 || reactions > 0)) others.answers += main.newAnswers;
  const bits = [];
  if (others.replies) bits.push(`${others.replies} ${plural(others.replies, 'message', 'messages')}`);
  if (others.reactions) bits.push(`${others.reactions} ${plural(others.reactions, 'réaction', 'réactions')}`);
  if (others.answers) bits.push(`${others.answers} ${plural(others.answers, 'réponse', 'réponses')} au quiz`);
  if (bits.length) extra.push(`Et aussi ${bits.length > 1 ? `${bits.slice(0, -1).join(', ')} et ${bits[bits.length - 1]}` : bits[0]}.`);
  body = [body, ...extra, 'Viens voir !'].join(' ');
  return { title: clip(title, 70), body: clip(body, 230), postId: main.id };
}

/** Payload de la notification : le clic ouvre l'onglet Entraide sur le post. */
export function communityPayload(msg, postId = '') {
  const id = String(postId || '').replace(/[^\w-]/g, '').slice(0, 140);
  return JSON.stringify({
    title: msg.title,
    body: msg.body,
    icon: '/icons/konan-notif-192.png',
    badge: '/icons/konan-badge-96.png',
    // Même étiquette : la nouvelle notification remplace la précédente (pas de pile sur le téléphone)
    tag: 'konan-entraide',
    data: { url: id ? `/?entraide=${encodeURIComponent(id)}` : '/?entraide=1', kind: 'community' },
  });
}

/**
 * Passage du cron : envoie les alertes dues. `h` = outils du cron (loadUsers, subscriptionsOf, sendToDevices,
 * removeDeadSubscriptions, mapWithLimit).
 */
export async function runCommunityAlerts(db, nowMs, h) {
  const snap = await alertsCol(db).where('dueAt', '<=', nowMs).limit(150).get();
  const docs = snap.docs.filter((d) => !d.id.includes('__'));
  if (!docs.length) return null;
  const people = await h.loadUsers(db, docs.map((d) => d.id), { goals: false });
  const stats = { due: docs.length, sent: 0, waiting: 0, noDevice: 0 };
  await h.mapWithLimit(docs, 8, async (d) => {
    const person = people.get(d.id) || {};
    const plan = communityPlan(d.data(), { nowMs, tz: person.device?.timezone || DEFAULT_TIMEZONE });
    if (plan.action === 'wait') return;
    if (plan.action === 'defer') { stats.waiting += 1; await d.ref.update({ dueAt: plan.at }); return; }
    // Pris dans une transaction : deux passages du cron qui se croisent n'envoient jamais deux fois ;
    // une réaction arrivée pendant l'envoi part dans la notification suivante
    const taken = await db.runTransaction(async (tx) => {
      const s = await tx.get(d.ref);
      const x = s.exists ? s.data() || {} : {};
      if (!x.dueAt || Number(x.dueAt) > nowMs) return null;
      tx.update(d.ref, { dueAt: null, posts: {}, lastSentAt: nowMs });
      return x.posts || {};
    });
    if (!taken) return;
    const msg = communityMessage(taken);
    if (!msg) return;
    const subs = h.subscriptionsOf(person.device);
    if (!subs.length) { stats.noDevice += 1; return; }
    const result = await h.sendToDevices(subs, communityPayload(msg, msg.postId), { ttl: COMMUNITY_TTL_S });
    await h.removeDeadSubscriptions(db, d.id, result.dead);
    if (result.delivered > 0) stats.sent += 1;
  });
  return stats;
}
