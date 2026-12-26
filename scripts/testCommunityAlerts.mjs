/**
 * Tests des notifications d'Entraide (api/_communityAlerts.js + _community.js), fondateur 2026-12-26 :
 * réaction, commentaire et réponse au quiz → l'auteur reçoit un message. Fausse base en mémoire, aucun envoi réel.
 * Exécution : node scripts/testCommunityAlerts.mjs
 */
import assert from 'node:assert/strict';
import { FieldPath, FieldValue } from 'firebase-admin/firestore';
import * as c from '../api/_community.js';
import { COMMUNITY_ALERT_GAP_MS, COMMUNITY_TTL_S, communityMessage, communityPayload, communityPlan, runCommunityAlerts } from '../api/_communityAlerts.js';

const store = new Map(); // "col/id" -> data
const clone = (x) => (x === undefined ? undefined : JSON.parse(JSON.stringify(x)));
const isDelete = (v) => v && v.isEqual && v.isEqual(FieldValue.delete());
const snapOf = (col, id) => {
  const d = store.get(`${col}/${id}`);
  return { id, exists: d !== undefined, data: () => clone(d), get: (k) => (d ? clone(d[k]) : undefined), ref: refOf(col, id) };
};
function applyUpdate(col, id, args) {
  const d = store.get(`${col}/${id}`);
  if (!d) throw new Error('NOT_FOUND');
  const pairs = [];
  if (args.length === 1 && typeof args[0] === 'object' && !(args[0] instanceof FieldPath)) for (const [k, v] of Object.entries(args[0])) pairs.push([[k], v]);
  else for (let i = 0; i < args.length; i += 2) pairs.push([args[i] instanceof FieldPath ? args[i].segments || args[i]._segments || String(args[i]).split('.') : [args[i]], args[i + 1]]);
  for (const [path, v] of pairs) {
    let o = d;
    for (const seg of path.slice(0, -1)) o = o[seg] = o[seg] || {};
    if (isDelete(v)) delete o[path.at(-1)]; else o[path.at(-1)] = clone(v);
  }
}
function refOf(col, id) {
  return {
    id,
    get: async () => snapOf(col, id),
    create: async (data) => { if (store.has(`${col}/${id}`)) throw new Error('ALREADY_EXISTS'); store.set(`${col}/${id}`, clone(data)); },
    set: async (data, o) => { store.set(`${col}/${id}`, o?.merge ? { ...(store.get(`${col}/${id}`) || {}), ...clone(data) } : clone(data)); },
    update: async (...a) => applyUpdate(col, id, a),
    delete: async () => { store.delete(`${col}/${id}`); },
    _col: col,
  };
}
const docsOf = (col) => [...store.keys()].filter((k) => k.startsWith(`${col}/`)).map((k) => snapOf(col, k.slice(col.length + 1)));
const db = {
  collection: (col) => ({
    doc: (id) => refOf(col, id),
    orderBy: (field) => ({ limit: (n) => ({ get: async () => ({ docs: docsOf(col).sort((a, b) => (b.data()[field] || 0) - (a.data()[field] || 0)).slice(0, n) }) }) }),
    // Comme Firestore : une comparaison à un nombre ne prend que les champs qui SONT des nombres (null exclu)
    where: (field, op, value) => ({
      limit: (n) => ({
        get: async () => ({
          docs: docsOf(col).filter((s) => {
            const v = s.data()[field];
            return typeof v === 'number' && (op === '<=' ? v <= value : op === '==' ? v === value : false);
          }).slice(0, n),
        }),
      }),
    }),
  }),
  getAll: async (...refs) => Promise.all(refs.map((r) => r.get())),
  runTransaction: async (fn) => fn({
    get: (ref) => ref.get(),
    set: (ref, data, o) => ref.set(data, o),
    update: (ref, ...a) => applyUpdate(ref._col, ref.id, a),
  }),
};

let ok = 0;
const test = async (name, fn) => { await fn(); ok += 1; console.log(`✓ ${name}`); };
const alertOf = (uid) => store.get(`community_alerts/${uid}`);

store.set('league_players/A', { displayName: 'Awa Koné', classLabel: 'Tle D' });
store.set('league_players/B', { displayName: 'Brice Yao', classLabel: 'Tle D' });
store.set('league_players/C', { displayName: 'Chloé', classLabel: '1re C' });
store.set('league_players/D', { displayName: 'Didier', classLabel: '2nde C' });

// Mardi 29/12/2026 15 h à Abidjan (UTC)
const T = Date.UTC(2026, 11, 29, 15, 0, 0);
const q = await c.postQuestion(db, 'A', { subject: 'Maths', chapterTitle: 'Suites', questionSnapshot: { prompt: 'Limite ?', options: ['0', '1'] }, answer: { index: 1 } }, T);
const ci = await c.postCheckIn(db, 'C', { entryId: 'ci_1', mood: 'great', content: "J'ai eu 16/20 !", visibility: 'public' }, T);

await test('première réaction : l’auteur est prévenu (combien, jamais qui)', async () => {
  await c.reactPost(db, 'B', q.id, 'helpful', T);
  const a = alertOf('A');
  assert.equal(a.dueAt, T);
  assert.equal(a.posts[q.id].newReactions, 1);
  assert.equal(a.posts[q.id].totalReactions, 1);
  assert.equal(a.posts[q.id].subject, 'Maths');
  assert.equal(JSON.stringify(a).includes('Brice'), false);
});

await test('changer, retirer puis remettre sa réaction ne prévient pas une 2e fois', async () => {
  await c.reactPost(db, 'B', q.id, 'support', T + 1000);
  await c.reactPost(db, 'B', q.id, null, T + 2000);
  await c.reactPost(db, 'B', q.id, 'celebrate', T + 3000);
  assert.equal(alertOf('A').posts[q.id].newReactions, 1);
});

await test('un 2e élève réagit : 2 nouvelles, total 2 ; sa propre réaction est refusée', async () => {
  await c.reactPost(db, 'C', q.id, 'support', T + 4000);
  assert.equal(alertOf('A').posts[q.id].newReactions, 2);
  assert.equal(alertOf('A').posts[q.id].totalReactions, 2);
  assert.deepEqual(await c.reactPost(db, 'A', q.id, 'support', T), { error: 'OWN_POST' });
});

await test('réponse au quiz : l’auteur apprend combien ont répondu (une fois par élève)', async () => {
  const r = await c.answerPost(db, 'B', q.id, 1, T + 5000);
  assert.equal(r.notify, undefined);
  assert.equal(r.myAnswer.correct, true);
  await c.answerPost(db, 'B', q.id, 0, T + 6000); // déjà répondu
  assert.equal(alertOf('A').posts[q.id].newAnswers, 1);
  assert.equal(alertOf('A').posts[q.id].totalAnswers, 1);
});

await test('commentaire sous un check-in : l’auteur reçoit le prénom et le texte', async () => {
  const r = await c.replyPost(db, 'A', ci.id, 'Bravo, continue comme ça !', T + 7000);
  assert.equal(r.reply.mine, true);
  assert.equal(r.postUid, undefined);
  const p = alertOf('C').posts[ci.id];
  assert.equal(p.newReplies, 1);
  assert.deepEqual(p.lastReply, { name: 'Awa', text: 'Bravo, continue comme ça !' });
});

await test('l’auteur répond sous son post : ceux qui avaient écrit sont prévenus, pas lui', async () => {
  await c.replyPost(db, 'D', ci.id, 'Félicitations !', T + 8000);
  const before = alertOf('C').posts[ci.id].newReplies;
  await c.replyPost(db, 'C', ci.id, 'Merci à vous deux !', T + 9000);
  assert.equal(alertOf('C').posts[ci.id].newReplies, before);
  assert.equal(alertOf('A').posts[ci.id].theirs, true);
  assert.deepEqual(alertOf('A').posts[ci.id].lastReply, { name: 'Chloé', text: 'Merci à vous deux !' });
  assert.equal(alertOf('D').posts[ci.id].theirs, true);
});

await test('textes : encouragements (pluriel, singulier), question, commentaire, quiz, réponse de l’auteur', () => {
  const one = communityMessage({ p1: { type: 'checkin', newReactions: 1, lastReaction: 'celebrate', totalReactions: 5, newReplies: 0, newAnswers: 0, at: 1 } });
  assert.equal(one.title, 'Quelqu’un t’encourage 👏');
  assert.equal(one.body, 'Tu as reçu 5 encouragements : 5 personnes ont réagi à ta journée. Viens voir !');
  assert.equal(one.postId, 'p1');
  const first = communityMessage({ p1: { type: 'checkin', newReactions: 1, lastReaction: 'support', totalReactions: 1, newReplies: 0, newAnswers: 0, at: 1 } });
  assert.equal(first.body, 'Tu as reçu 1 encouragement : 1 personne a réagi à ta journée. Viens voir !');
  assert.equal(first.title, 'Quelqu’un t’encourage 💪');
  const three = communityMessage({ p1: { type: 'checkin', newReactions: 3, lastReaction: 'helpful', totalReactions: 3, newReplies: 0, newAnswers: 0, at: 1 } });
  assert.equal(three.title, '3 nouveaux encouragements 🚀');
  const ques = communityMessage({ q1: { type: 'question', subject: 'Maths', newReactions: 2, lastReaction: 'helpful', totalReactions: 2, newReplies: 0, newAnswers: 1, totalAnswers: 4, at: 1 } });
  assert.equal(ques.title, '2 nouvelles réactions à ta question 💡');
  assert.equal(ques.body, 'Ta question de Maths a reçu 2 réactions : 2 élèves ont réagi. Et aussi 1 réponse au quiz. Viens voir !');
  const reply = communityMessage({ p1: { type: 'checkin', newReactions: 2, lastReaction: 'support', totalReactions: 5, newReplies: 1, lastReply: { name: 'Aïcha', text: 'Courage !' }, newAnswers: 0, at: 1 } });
  assert.equal(reply.title, 'Aïcha t’a répondu 💬');
  assert.equal(reply.body, '« Courage ! » Tu as reçu 5 encouragements : 5 personnes ont réagi à ta journée. Viens voir !');
  const quiz = communityMessage({ q1: { type: 'question', subject: 'Anglais', newReactions: 0, newReplies: 0, newAnswers: 3, totalAnswers: 7, at: 1 } });
  assert.equal(quiz.title, '3 élèves ont répondu à ta question 🧠');
  assert.equal(quiz.body, 'Ta question d’Anglais a maintenant 7 réponses. Viens voir !');
  const theirs = communityMessage({ c9: { type: 'checkin', theirs: true, newReactions: 0, newReplies: 1, newAnswers: 0, lastReply: { name: 'Chloé', text: 'Merci !' }, at: 1 } });
  assert.equal(theirs.title, 'Chloé t’a répondu 💬');
  assert.equal(theirs.body, 'Sous sa journée : « Merci ! » Viens voir !');
  const mixed = communityMessage({
    a: { type: 'checkin', newReactions: 0, newReplies: 2, lastReply: { name: 'Koffi', text: 'Top' }, newAnswers: 0, at: 2 },
    b: { type: 'question', subject: 'SVT', newReactions: 3, totalReactions: 3, newReplies: 0, newAnswers: 0, at: 1 },
  });
  assert.equal(mixed.title, '2 nouveaux messages sur ta journée 💬');
  assert.equal(mixed.body, 'Koffi : « Top » Et aussi 3 réactions. Viens voir !');
  assert.equal(communityMessage({}), null);
});

await test('le clic ouvre Entraide sur le post', () => {
  const p = JSON.parse(communityPayload({ title: 't', body: 'b' }, 'c_C_ci_1'));
  assert.equal(p.data.url, '/?entraide=c_C_ci_1');
  assert.equal(p.tag, 'konan-entraide');
});

await test('nuit (22 h – 7 h) : la notification attend 7 h ; le jour : envoyée', () => {
  const night = Date.UTC(2026, 11, 29, 23, 20);
  assert.deepEqual(communityPlan({ dueAt: night }, { nowMs: night, tz: 'Africa/Abidjan' }), { action: 'defer', at: Date.UTC(2026, 11, 30, 7, 0) });
  const early = Date.UTC(2026, 11, 30, 6, 40);
  assert.deepEqual(communityPlan({ dueAt: early }, { nowMs: early, tz: 'Africa/Abidjan' }), { action: 'defer', at: Date.UTC(2026, 11, 30, 7, 0) });
  assert.deepEqual(communityPlan({ dueAt: T }, { nowMs: T, tz: 'Africa/Abidjan' }), { action: 'send' });
  assert.deepEqual(communityPlan({ dueAt: T + 60000 }, { nowMs: T, tz: 'Africa/Abidjan' }), { action: 'wait' });
});

// Outils du cron, sans réseau
const sent = [];
const h = {
  loadUsers: async (_db, ids) => new Map(ids.map((id) => [id, { device: id === 'D' ? null : { timezone: 'Africa/Abidjan', subscriptions: { k: { subscription: { endpoint: `https://push/${id}`, keys: { p256dh: 'p', auth: 'a' } } } } } }])),
  subscriptionsOf: (device) => (device?.subscriptions ? [{ key: 'k', subscription: device.subscriptions.k.subscription }] : []),
  sendToDevices: async (subs, payload, opts) => { sent.push({ to: subs[0].subscription.endpoint, payload: JSON.parse(payload), ttl: opts?.ttl }); return { delivered: 1, dead: [], errors: [] }; },
  removeDeadSubscriptions: async () => {},
  mapWithLimit: async (items, _n, fn) => { for (const x of items) await fn(x); },
};

await test('cron : une notification par élève avec tout ce qui est nouveau, puis plus rien', async () => {
  const stats = await runCommunityAlerts(db, T + 60000, h);
  assert.equal(stats.sent, 2); // A et C ; D n'a pas de téléphone inscrit
  assert.equal(stats.noDevice, 1);
  const toA = sent.find((s) => s.to === 'https://push/A');
  assert.equal(toA.payload.title, 'Chloé t’a répondu 💬');
  assert.match(toA.payload.body, /2 réactions/);
  assert.equal(toA.ttl, COMMUNITY_TTL_S);
  const toC = sent.find((s) => s.to === 'https://push/C');
  assert.equal(toC.payload.title, '2 nouveaux messages sur ta journée 💬');
  assert.equal(toC.payload.data.url, `/?entraide=${ci.id}`);
  assert.equal(alertOf('A').dueAt, null);
  assert.deepEqual(alertOf('A').posts, {});
  sent.length = 0;
  assert.equal(await runCommunityAlerts(db, T + 120000, h), null);
});

await test('au moins 2 min entre deux notifications : la réaction suivante attend, puis part', async () => {
  const sentAt = T + 60000;
  await c.reactPost(db, 'D', q.id, 'helpful', sentAt + 30000);
  assert.equal(alertOf('A').dueAt, sentAt + COMMUNITY_ALERT_GAP_MS);
  assert.equal(await runCommunityAlerts(db, sentAt + 60000, h), null);
  const stats = await runCommunityAlerts(db, sentAt + COMMUNITY_ALERT_GAP_MS, h);
  assert.equal(stats.sent, 1);
  assert.equal(sent[0].payload.title, 'Ta question fait réagir 💡');
  assert.equal(sent[0].payload.body, 'Ta question de Maths a reçu 3 réactions : 3 élèves ont réagi. Viens voir !');
  sent.length = 0;
});

await test('réaction la nuit : rien avant 7 h, puis une seule notification', async () => {
  const night = Date.UTC(2026, 11, 29, 23, 10);
  const ci2 = await c.postCheckIn(db, 'B', { entryId: 'ci_2', mood: 'hard', content: 'Journée dure', visibility: 'public' }, night - 3600000);
  await c.reactPost(db, 'A', ci2.id, 'support', night);
  await c.reactPost(db, 'C', ci2.id, 'support', night + 60000);
  const s1 = await runCommunityAlerts(db, night + 120000, h);
  assert.equal(s1.waiting, 1);
  assert.equal(sent.length, 0);
  assert.equal(alertOf('B').dueAt, Date.UTC(2026, 11, 30, 7, 0));
  await c.reactPost(db, 'D', ci2.id, 'celebrate', night + 3 * 3600000);
  const s2 = await runCommunityAlerts(db, Date.UTC(2026, 11, 30, 7, 0), h);
  assert.equal(s2.sent, 1);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].payload.title, '3 nouveaux encouragements 👏');
  assert.equal(sent[0].payload.body, 'Tu as reçu 3 encouragements : 3 personnes ont réagi à ta journée. Viens voir !');
});

console.log(`\n${ok} tests réussis`);
