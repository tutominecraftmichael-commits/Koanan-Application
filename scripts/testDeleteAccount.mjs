/**
 * « Supprimer mon compte » (api/_deleteAccount.js) : il ne reste RIEN de l'élève, et rien n'est retiré aux autres.
 * Audit sécurité 2026-12-30, lot 0. Exécution : node scripts/testDeleteAccount.mjs (fausse base, aucun réseau).
 */
import assert from 'node:assert/strict';
import { FieldPath, FieldValue } from 'firebase-admin/firestore';
import { fakeDb } from './fakeFirestore.mjs';
import { eraseStudentData } from '../api/_deleteAccount.js';
import { konanIdFromUid } from '../api/_friends.js';

const NAME = 'Zoumana';
const MAIL = 'zoumana@example.com';
const PARENT = 'parent.zoumana@example.com';
const id = konanIdFromUid('moi');
const sep2026 = Date.UTC(2026, 11, 1);
const row = (name) => ({ weekXp: 5, name });

// Hors production, les paiements vont dans une zone de test (préfixe zz_test_)
const { payCol } = await import('../api/_subscriptionStore.js');
const PAY = payCol({ collection: (c) => c }, '');

const db = fakeDb({
  // --- L'élève qui supprime son compte ---
  'users/moi': { studentName: NAME, email: MAIL, konanId: id },
  'users/moi/devices/a': { name: NAME },
  'friendships/moi': { uid: 'moi', friends: ['ami'], incoming: [{ from: 'autre', at: 1 }], outgoing: [], notices: [] },
  'league_players/moi': { uid: 'moi', displayName: NAME, groupId: 'g1' },
  'league_alerts/moi': { uid: 'moi' }, 'community_alerts/moi': { uid: 'moi' },
  'community/p_moi': { uid: 'moi', authorName: NAME, at: sep2026, replies: [{ uid: 'ami', authorName: 'Ami', content: 'Bravo' }] },
  'community_quota/moi': { day: 'x' }, 'photo_checks/moi': { ok: true }, 'community_quota/ami': { day: 'x' },
  'feed/f_moi': { uid: 'moi', name: NAME, comments: [] },
  'parent_share/moi': { uid: 'moi', firstName: NAME, report: { email: PARENT } },
  'holiday_event_2026/moi': { name: NAME }, 'holiday_event_2026/moi__apercu': { name: NAME },
  'learning/moi': { progress: '{}' }, 'study_goals/moi': { goal: '16' }, 'tutor_memory/moi': { note: NAME }, 'exam_timers/t1': { uid: 'moi' }, 'ai_usage/moi': { userId: 'moi', edt: 2 },
  'push_queue/device_moi': { userId: 'moi', email: MAIL }, 'push_queue/moi_1': { userId: 'moi' }, 'quest_inbox/moi': { notices: [] },
  'waitlist_pro/w1': { email: MAIL }, 'plus_invitations/i1': { senderUid: 'moi', senderEmail: MAIL }, 'plus_invitations/i2': { senderUid: 'x', targetNormalized: MAIL },
  'course_requests/c1': { contact: MAIL },
  [`${PAY}subscriptions/moi`]: { tier: 'pro' }, [`${PAY}saspay_sessions/s1`]: { uid: 'moi', status: 'PENDING' }, [`${PAY}saspay_sessions/s2`]: { uid: 'moi', status: 'FAILED' },
  [`${PAY}payments/r1`]: { uid: 'moi', amount: 2500 },
  // --- Les autres élèves ---
  'users/ami': { studentName: 'Ami' }, 'users/autre': { studentName: 'Autre' },
  'friendships/ami': { uid: 'ami', friends: ['moi', 'autre'], incoming: [], outgoing: [], notices: [{ id: 'n1', kind: 'accepted', from: 'moi' }, { id: 'n2', kind: 'accepted', from: 'autre' }] },
  'friendships/autre': { uid: 'autre', friends: ['ami'], incoming: [], outgoing: [{ to: 'moi', at: 1 }], notices: [] },
  'league_players/ami': { uid: 'ami', displayName: 'Ami', groupId: 'g1' },
  'league_groups/g1': { members: ['moi', 'ami'] },
  'league_boards/g1': { rows: { moi: row(NAME), ami: row('Ami') } },
  'quest_inbox/ami': { uid: 'ami', notices: [{ id: 'q1', fromKonanId: id, fromName: NAME }, { id: 'q2', fromKonanId: 'KN-999999', fromName: 'Autre' }] },
  'community/p_ami_ancien': { uid: 'ami', authorName: 'Ami', at: sep2026, replies: [{ uid: 'moi', authorName: NAME, content: 'Courage' }, { uid: 'autre', authorName: 'Autre', content: 'Force' }] },
  'community/p_ami_nouveau': { uid: 'ami', authorName: 'Ami', at: Date.UTC(2027, 5, 1), replyUids: ['moi', 'autre'], replies: [{ uid: 'moi', authorName: NAME, content: 'Bien' }, { uid: 'autre', authorName: 'Autre', content: 'Top' }] },
  'feed/f_ami': { uid: 'ami', name: 'Ami', comments: [{ uid: 'moi', name: NAME, text: 'Bravo' }, { uid: 'autre', name: 'Autre', text: 'Oui' }] },
});

await eraseStudentData(db, { FieldValue, FieldPath }, 'moi', { email: MAIL });

// 1. Plus aucune trace de l'élève, sauf les reçus et la page payée jamais livrée
const left = [...db.store.entries()].filter(([k, v]) => {
  const text = `${k} ${JSON.stringify(v)}`;
  return /\bmoi(__apercu)?\b/.test(text) || text.includes(NAME) || text.toLowerCase().includes('zoumana') || text.includes(id);
}).map(([k]) => k).sort();
assert.deepEqual(left, [`${PAY}payments/r1`, `${PAY}saspay_sessions/s2`].sort(), `il reste : ${left.join(', ')}`);
console.log('OK  plus aucune trace (prénom, identifiant, ID KONAN, e-mails), sauf les reçus de paiement');

// 2. Rien de perdu chez les autres
assert.deepEqual(db.data('friendships/ami').friends, ['autre']);
assert.deepEqual(db.data('friendships/ami').notices.map((n) => n.id), ['n2']);
assert.deepEqual(db.data('quest_inbox/ami').notices.map((n) => n.id), ['q2']);
assert.deepEqual(db.data('league_groups/g1').members, ['ami']);
assert.deepEqual(Object.keys(db.data('league_boards/g1').rows), ['ami']);
assert.deepEqual(db.data('community/p_ami_ancien').replies.map((r) => r.uid), ['autre']);
assert.deepEqual(db.data('community/p_ami_nouveau').replies.map((r) => r.uid), ['autre']);
assert.deepEqual(db.data('feed/f_ami').comments.map((c) => c.uid), ['autre']);
for (const k of ['users/ami', 'users/autre', 'league_players/ami', 'community_quota/ami']) assert.ok(db.store.has(k), k);
console.log('OK  amis, groupe, publications et messages des autres : intacts');

// 3. Relancer après une coupure ne casse rien (l'élève peut réessayer)
await eraseStudentData(db, { FieldValue, FieldPath }, 'moi', { email: MAIL });
assert.deepEqual(db.data('friendships/ami').friends, ['autre']);
console.log('OK  une deuxième suppression (après une coupure) ne casse rien');
console.log('TOUT OK');
