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
  getAll: async (...refs) => Promise.all(refs.map((r) => r.get())),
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

// Question : seulement montrée, personne n'y répond (fondateur 2026-12-15)
eq('pas de réponse sous une question', await c.replyPost(db, 'B', q.id, 'Utilise le théorème des gendarmes', now + 20), { error: 'NO_REPLIES' });
eq('question sans réponses', store.get(`community/${q.id}`).replies, []);
const r1 = await c.replyPost(db, 'A', ci.id, 'Bravo, continue !', now + 20);
const r2 = await c.replyPost(db, 'A', cf.id, 'Courage, ça va passer', now + 21);
eq('réponses sous les check-ins', [Boolean(r1.reply?.id), Boolean(r2.reply?.id)], [true, true]);
eq('réponse moqueuse refusée', await c.replyPost(db, 'B', ci.id, 'même ça tu sais pas', now), { error: 'MOCKING' });
eq('non-ami ne répond pas au check-in amis', await c.replyPost(db, 'C', cf.id, 'Courage', now), { error: 'NOT_FOUND' });
// Quiz (fondateur 2026-12-15) : les autres répondent, chacun voit son résultat, l'auteur seulement le nombre
store.delete('community_quota/B');
const quiz = await c.postQuestion(db, 'B', {
  subject: 'PC', content: '', questionSnapshot: { prompt: 'Unité de la force ?', options: ['Joule', 'Newton', 'Watt'], exerciseType: 'mcq' },
  answer: { index: 1, explanation: 'La force se mesure en newtons (N).' },
}, now + 30);
eq('quiz publié', quiz.answerable, true);
eq('mauvais index de réponse ignoré', (await c.postQuestion(db, 'B', { questionSnapshot: { prompt: 'z', options: ['a', 'b'], exerciseType: 'mcq' }, answer: { index: 5 } }, now + 31)).answerable, false);
eq('relier : pas de quiz', (await c.postQuestion(db, 'B', { questionSnapshot: { prompt: 'r', options: ['a', 'b', 'c', 'd'], exerciseType: 'match' }, answer: { index: 0 } }, now + 32)).answerable, false);
const beforeC = (await c.communityList(db, 'C')).posts.find((p) => p.id === quiz.id);
eq('bonne réponse jamais envoyée avant de répondre', JSON.stringify(beforeC).includes('newtons') || 'correctIndex' in (beforeC.myAnswer || {}), false);
eq('quiz visible, 0 réponse', [beforeC.answerable, beforeC.answerCount, beforeC.myAnswer], [true, 0, null]);
eq('l’auteur ne répond pas', await c.answerPost(db, 'B', quiz.id, 1, now), { error: 'OWN_POST' });
const wrong = await c.answerPost(db, 'C', quiz.id, 0, now + 40);
eq('réponse fausse : croix + bonne réponse', wrong, { myAnswer: { choice: 0, correct: false, correctIndex: 1, explanation: 'La force se mesure en newtons (N).' }, answerCount: 1 });
eq('une seule réponse (pas de seconde chance)', (await c.answerPost(db, 'C', quiz.id, 1, now + 41)).myAnswer.correct, false);
const right = await c.answerPost(db, 'A', quiz.id, 1, now + 42);
eq('réponse juste : coche', [right.myAnswer.correct, right.answerCount], [true, 2]);
eq('choix hors liste refusé', await c.answerPost(db, 'A', ci.id, 9, now), { error: 'NOT_ANSWERABLE' });
const authorView = (await c.communityList(db, 'B')).posts.find((p) => p.id === quiz.id);
eq('auteur : seulement le nombre', [authorView.answerCount, authorView.myAnswer], [2, null]);
eq('auteur : ni qui ni juste/faux', /"(c|ok|choice|correct)"/.test(JSON.stringify(authorView)), false);
const cView = (await c.communityList(db, 'C')).posts.find((p) => p.id === quiz.id);
eq('C revoit son résultat, pas celui des autres', [cView.myAnswer.correct, cView.answerCount, JSON.stringify(cView).includes('"A"')], [false, 2, false]);

// Photo : seulement si vérifiée (sa propre photo toujours)
const { photoHash } = await import('../api/_photoModeration.js');
const pic = 'data:image/jpeg;base64,AAAA';
store.set('league_players/A', { ...store.get('league_players/A'), avatar: pic, avatarCheck: { hash: photoHash(pic), ok: true } });
store.set('league_players/C', { ...store.get('league_players/C'), avatar: pic, avatarCheck: { hash: photoHash(pic), ok: false } });
const ciA = await c.postCheckIn(db, 'A', { entryId: 'ci_9', mood: 'ok', content: '', visibility: 'public' }, now + 50);
const listB2 = (await c.communityList(db, 'B')).posts;
eq('photo vérifiée montrée aux autres', listB2.find((p) => p.id === ciA.id).avatar, pic);
eq('photo refusée jamais montrée', listB2.find((p) => p.id === ci.id).avatar, '');
eq('sa propre photo, même refusée', (await c.communityList(db, 'C')).posts.find((p) => p.id === ci.id).avatar, pic);

eq('suppression par un autre refusée', await c.deletePost(db, 'B', q.id), { error: 'NOT_AUTHOR' });
eq('suppression par l’auteur', await c.deletePost(db, 'A', q.id), { deleted: true });
console.log(fail ? `${fail} ÉCHEC(S)` : 'TOUT OK');
