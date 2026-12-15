// Test du module serveur de la communauté avec une fausse base en mémoire (aucun appel réseau).
import { FieldPath, FieldValue } from 'firebase-admin/firestore';
import * as c from '../api/_community.js';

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
const db = {
  collection: (col) => ({
    doc: (id) => refOf(col, id),
    orderBy: (field) => ({
      limit: (n) => ({
        get: async () => ({
          docs: [...store.entries()].filter(([k]) => k.startsWith(`${col}/`)).map(([k]) => snapOf(col, k.slice(col.length + 1)))
            .sort((a, b) => (b.data()[field] || 0) - (a.data()[field] || 0)).slice(0, n),
        }),
      }),
    }),
  }),
  runTransaction: async (fn) => fn({
    get: (ref) => ref.get(),
    set: (ref, data, o) => ref.set(data, o),
    update: (ref, ...a) => applyUpdate(ref._col, ref.id, a),
  }),
};

let fail = 0;
const eq = (name, got, want) => { const ok = JSON.stringify(got) === JSON.stringify(want); if (!ok) fail++; console.log(ok ? 'OK  ' : 'FAIL', name, ok ? '' : `${JSON.stringify(got)} ≠ ${JSON.stringify(want)}`); };

store.set('league_players/A', { displayName: 'Awa Koné', classLabel: 'Tle D', konanId: 'KA1' });
store.set('league_players/B', { displayName: 'Brice Yao', classLabel: 'tle d', konanId: 'KB1' });
store.set('league_players/C', { displayName: 'Chloé', classLabel: 'ENTD 2', konanId: 'KC1' });
store.set('friendships/A', { friends: ['B'] });
store.set('friendships/B', { friends: ['A'] });

const now = Date.UTC(2026, 11, 15, 18);
const q = await c.postQuestion(db, 'A', { subject: 'Maths', chapterTitle: 'Suites', content: 'Je bloque ici', questionSnapshot: { prompt: 'Limite de $u_n$ ?', options: ['0', '1'], correctAnswerIndex: 1 } }, now);
eq('question publiée', Boolean(q.id), true);
eq('pas de réponse stockée', store.get(`community/${q.id}`).questionSnapshot, { prompt: 'Limite de $u_n$ ?', options: ['0', '1'], exerciseType: 'qcm' });
eq('auteur = prénom + classe', [store.get(`community/${q.id}`).authorName, store.get(`community/${q.id}`).authorClass], ['Awa', 'Tle D']);
eq('moquerie refusée', await c.postQuestion(db, 'A', { content: "t'es nul", questionSnapshot: { prompt: 'x' } }, now), { error: 'MOCKING' });
for (let i = 0; i < 4; i++) await c.postQuestion(db, 'A', { questionSnapshot: { prompt: `q${i}` } }, now + i);
eq('limite 5 questions / jour', await c.postQuestion(db, 'A', { questionSnapshot: { prompt: 'q6' } }, now + 9), { error: 'DAY_LIMIT' });

const ci = await c.postCheckIn(db, 'C', { entryId: 'ci_1', mood: 'great', content: "J'ai eu 16/20 !", visibility: 'public' }, now + 10);
eq('check-in public', Boolean(ci.id), true);
eq('même check-in pas en double', (await c.postCheckIn(db, 'C', { entryId: 'ci_1', mood: 'great', content: 'x', visibility: 'public' }, now + 11)).already, true);
const cf = await c.postCheckIn(db, 'B', { entryId: 'ci_2', mood: 'hard', content: 'Journée dure', visibility: 'friends' }, now + 12);
eq('check-in amis', Boolean(cf.id), true);
eq('privé refusé', await c.postCheckIn(db, 'B', { entryId: 'ci_3', mood: 'ok', visibility: 'private' }, now), { error: 'EMPTY' });

const listA = await c.communityList(db, 'A');
const listC = await c.communityList(db, 'C');
eq('ami voit le check-in amis', listA.posts.some((p) => p.id === cf.id), true);
eq('non-ami ne le voit pas', listC.posts.some((p) => p.id === cf.id), false);
eq('même classe (Tle D = tle d)', listA.posts.find((p) => p.id === cf.id).sameClass, true);
eq('pas d’uid exposé', JSON.stringify(listC.posts).includes('"uid"'), false);

eq('pas de réaction à son post', await c.reactPost(db, 'A', q.id, 'helpful'), { error: 'OWN_POST' });
eq('réaction', (await c.reactPost(db, 'B', q.id, 'helpful')).reactions, { support: 0, helpful: 1, celebrate: 0 });
eq('réaction changée', (await c.reactPost(db, 'B', q.id, 'support')).reactions, { support: 1, helpful: 0, celebrate: 0 });
eq('réaction retirée', (await c.reactPost(db, 'B', q.id, null)).reactions, { support: 0, helpful: 0, celebrate: 0 });

const r1 = await c.replyPost(db, 'B', q.id, 'Utilise le théorème des gendarmes', now + 20);
const r2 = await c.replyPost(db, 'C', q.id, 'Regarde la raison de la suite', now + 21);
eq('réponses', [Boolean(r1.reply?.id), Boolean(r2.reply?.id)], [true, true]);
eq('réponse moqueuse refusée', await c.replyPost(db, 'C', q.id, 'même ça tu sais pas', now), { error: 'MOCKING' });
eq('non-ami ne répond pas au check-in amis', await c.replyPost(db, 'C', cf.id, 'Courage', now), { error: 'NOT_FOUND' });
eq('seul l’auteur valide', await c.acceptReply(db, 'B', q.id, r1.reply.id), { error: 'NOT_AUTHOR' });
eq('validation', await c.acceptReply(db, 'A', q.id, r1.reply.id), { acceptedId: r1.reply.id });
await c.acceptReply(db, 'A', q.id, r2.reply.id);
eq('une seule explication validée', store.get(`community/${q.id}`).replies.map((r) => r.isAcceptedAnswer), [false, true]);
eq('suppression par un autre refusée', await c.deletePost(db, 'B', q.id), { error: 'NOT_AUTHOR' });
eq('suppression par l’auteur', await c.deletePost(db, 'A', q.id), { deleted: true });
console.log(fail ? `${fail} ÉCHEC(S)` : 'TOUT OK');
