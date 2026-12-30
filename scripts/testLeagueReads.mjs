/**
 * Ligue et amis : classement prêt par groupe (league_boards) et réponses courtes (2026-12-30).
 * On vérifie que le classement montré est EXACTEMENT celui des fiches des élèves, et combien de lectures Firestore il
 * coûte (offre gratuite : 50 000 par jour). Exécution : node scripts/testLeagueReads.mjs (fausse base, aucun réseau).
 */
import assert from 'node:assert/strict';
import { fakeDb } from './fakeFirestore.mjs';
import { syncPlayer } from '../api/league.js';
import { friendsState, konanIdFromUid } from '../api/_friends.js';
import { photoHash } from '../api/_photoModeration.js';
import { rolloverLeague } from '../api/_leagueRollover.js';
import { rankPlayers, weekIdOf } from '../api/_leagueRules.js';

let n = 0;
const ok = (m) => { n += 1; console.log('OK ', m); };
const MIN = 60_000;
const T0 = Date.UTC(2026, 11, 22, 15, 0, 0); // mardi 15 h
const WEEK = weekIdOf(T0);
const iso = (ms) => new Date(ms).toISOString();
const PHOTO = 'data:image/jpeg;base64,AAAA';

const uids = Array.from({ length: 17 }, (_, i) => `eleve${i}`);
/** Prénoms sans chiffre : le serveur retire les chiffres des noms. */
const NAMES = ['Awa', 'Brice', 'Chantal', 'Didier', 'Estelle', 'Fatou', 'Gilles', 'Hawa', 'Issa', 'Judith', 'Kader', 'Lea', 'Moussa', 'Nadia', 'Oumar', 'Prisca', 'Quentin'];
const player = (uid, i, over = {}) => ({
  uid, displayName: NAMES[i] || 'Nouveau', konanId: konanIdFromUid(uid), gradeLevel: 'terminale_d', classLabel: 'Terminale D', hasCourses: true, planTier: 'free',
  division: 1, weekId: WEEK, groupId: 'g1', weekXp: 100 - i * 5, xpReachedAt: T0 - 3600_000 - i, totalXp: 500, updatedAt: iso(T0 - 30 * MIN), avatar: '', ...over,
});
const seed = () => ({
  ...Object.fromEntries(uids.map((u, i) => [`league_players/${u}`, player(u, i)])),
  ...Object.fromEntries(uids.map((u, i) => [`users/${u}`, { studentName: NAMES[i], gold: 120 }])),
  [`league_groups/g1`]: { weekId: WEEK, division: 1, members: uids, size: 17, open: false },
});
const db = fakeDb(seed());
/** Comme la route /api/league : la fiche de l'élève est lue d'abord. */
const sync = async (uid, nowMs, body = {}) => {
  const i = uids.indexOf(uid);
  const user = (await db.collection('users').doc(uid).get()).data();
  const out = await syncPlayer(db, uid, { events: [], displayName: NAMES[i] || 'Nouveau', gradeLevel: 'terminale_d', avatar: '', ...body }, user, nowMs, { planTier: 'free' });
  // Le test ne vaut que si les leçons comptent vraiment
  assert.equal(out.accepted.length, (body.events || []).length, JSON.stringify(out.rejected));
  return out;
};
/** Classement recalculé à partir des fiches (l'ancienne méthode, une lecture par élève). */
const truth = () => rankPlayers(uids.map((u) => db.data(`league_players/${u}`)).filter((p) => p && p.groupId === 'g1' && p.weekId === WEEK)
  .map((p) => ({ uid: p.uid, weekXp: p.weekXp, xpReachedAt: p.xpReachedAt, name: p.displayName }))).map((p) => [p.name, p.weekXp]);
const shown = (out) => out.board.rows.map((r) => [r.name, r.xp]);
const lesson = (at, k) => ({ id: `ml_${k}`, kind: 'minilesson', amount: 12, at, subjectKey: 'maths', pointId: `p${k}`, total: 8, firstTry: 8, seconds: 240, inSession: false });

// 1. Première ouverture : le classement est construit ; ensuite, une seule lecture suffit
let out = await sync('eleve3', T0);
assert.deepEqual(shown(out), truth());
const first = db.take();
out = await sync('eleve3', T0 + 8 * MIN);
assert.deepEqual(shown(out), truth());
const next = db.take();
assert.ok(next.reads <= 4, `${next.reads} lectures`);
assert.equal(out.gold, 120);
ok(`classement identique aux fiches ; 1re fois ${first.reads} lectures, ensuite ${next.reads} (avant : ${17 + 5})`);

// 2. Un élève gagne des XP : l'autre le voit dès sa synchronisation suivante, sans relire les 17 fiches
await sync('eleve9', T0 + 9 * MIN, { events: [lesson(T0 + 9 * MIN - 1000, 1)] });
db.take();
out = await sync('eleve3', T0 + 10 * MIN);
assert.deepEqual(shown(out), truth());
assert.equal(out.board.rows.find((r) => r.name === 'Judith').online, true);
assert.equal(out.board.rows.find((r) => r.name === 'Moussa').online, false);
assert.ok(db.take().reads <= 4);
ok('XP d’un autre élève vus tout de suite ; point vert juste');

// 3. Plusieurs synchronisations mélangées : toujours le vrai classement
for (let k = 0; k < 120; k++) {
  const u = uids[(k * 7) % 17];
  const at = T0 + (11 + k) * MIN;
  out = await sync(u, at, k % 3 === 0 ? { events: [lesson(at - 1000, 100 + k)] } : {});
  assert.deepEqual(shown(out), truth(), `étape ${k}`);
  assert.equal(out.board.rows.filter((r) => r.me).length, 1);
}
const many = db.take();
ok(`120 synchronisations mélangées sur 2 h : classement toujours exact, ${(many.reads / 120).toFixed(1)} lectures en moyenne`);

// 4. Photo : la sienne toujours, celle des autres seulement vérifiée ; nom de classe jamais libre
const T1 = T0 + 200 * MIN;
db.store.set('league_players/eleve5', { ...db.data('league_players/eleve5'), avatar: PHOTO, avatarCheck: { hash: photoHash(PHOTO), ok: false } });
out = await sync('eleve5', T1, { avatar: PHOTO, classLabel: 'insulte 0707070707' });
assert.equal(out.board.rows.find((r) => r.me).avatar, PHOTO);
assert.equal(out.board.rows.find((r) => r.me).classLabel, 'Terminale D');
out = await sync('eleve3', T1 + MIN);
assert.equal(out.board.rows.find((r) => r.name === 'Fatou').avatar, '');
assert.equal(JSON.stringify(db.data('league_boards/g1')).includes('AAAA'), false);
assert.equal(JSON.stringify(db.data('league_boards/g1')).includes('0707'), false);
ok('photo refusée : vue par son auteur seul, absente du classement gardé ; classe inventée ignorée');

// 5. Élève retiré du groupe (autre groupe, compte supprimé) et nouveau venu
db.store.set('league_players/eleve1', { ...db.data('league_players/eleve1'), groupId: 'g2' });
db.store.set('league_groups/g1', { ...db.data('league_groups/g1'), members: uids.filter((u) => u !== 'eleve1') });
out = await sync('eleve3', T1 + 2 * MIN);
assert.equal(out.board.rows.some((r) => r.name === 'Brice'), false);
db.store.set('league_players/nouveau', player('nouveau', 99, { displayName: 'Nouveau', weekXp: 42 }));
db.store.set('league_groups/g1', { ...db.data('league_groups/g1'), members: [...uids.filter((u) => u !== 'eleve1'), 'nouveau'] });
out = await sync('eleve3', T1 + 3 * MIN);
assert.equal(out.board.rows.find((r) => r.name === 'Nouveau').xp, 42);
assert.equal(out.board.rows.length, 17);
ok('élève parti : plus dans le classement ; nouveau venu : ajouté tout de suite');

// 6. Changement fait ailleurs que par la ligue (fin d'un duel, console) : vu en une heure au plus
db.store.set('league_players/eleve12', { ...db.data('league_players/eleve12'), weekXp: 999 });
out = await sync('eleve3', T1 + 70 * MIN);
assert.equal(out.board.rows[0].name, 'Moussa');
ok('classement relu en entier au moins une fois par heure');

// 7. Dépassement : l'alerte part toujours, avec son heure (plus relue chaque minute)
const before = truth();
db.store.set('league_players/eleve16', { ...db.data('league_players/eleve16'), weekXp: 6 });
db.store.set('league_players/eleve15', { ...db.data('league_players/eleve15'), weekXp: 8 });
db.store.delete('league_boards/g1');
await sync('eleve16', T1 + 90 * MIN, { events: [lesson(T1 + 90 * MIN - 1000, 900)] });
const alert = db.data('league_alerts/eleve15');
assert.ok(alert.pending && alert.dueAt === T1 + 90 * MIN && alert.byUids.includes('eleve16'));
assert.ok(before.length);
ok('« … vient de te dépasser » : alerte rangée avec son heure d’envoi');

// 8. Fin de semaine : rien à faire = une lecture ; semaine finie = classement prêt effacé
const meta = { lastRolledWeek: WEEK, closing: [], placedWeek: WEEK, repackedWeek: WEEK };
db.store.set('league_meta/state', meta);
db.take();
assert.equal(await rolloverLeague(db, T0 + 5 * MIN), null);
assert.deepEqual({ ...db.take(), byCol: 0 }, { reads: 1, writes: 0, deletes: 0, byCol: 0 });
const monday = T0 + 6 * 24 * 3600_000;
const rolled = await rolloverLeague(db, monday);
assert.ok(rolled.groups >= 1 && rolled.up > 0);
assert.equal(db.store.has('league_boards/g1'), false);
ok('passage du cron sans rien à faire : 1 lecture ; nouvelle semaine : divisions mises à jour, ancien classement effacé');
out = await sync('eleve3', monday + 10 * MIN);
assert.equal(out.board.eligible, true);
assert.ok(out.board.rows.some((r) => r.me));
assert.equal(out.board.weekXp, 0);
ok('lundi : l’élève retrouve un classement de la nouvelle semaine');

// 9. Amis : rien de nouveau = une lecture ; une demande arrive = tout est renvoyé
const f = fakeDb({
  ...seed(),
  'friendships/eleve0': { uid: 'eleve0', friends: uids.slice(1, 11), incoming: [], outgoing: [], notices: [] },
});
const full = await friendsState(f, 'eleve0');
assert.equal(full.friends.length, 10);
assert.equal(full.friends[0].name, 'Brice');
assert.equal(full.friends[0].konanId, konanIdFromUid('eleve1'));
const fullReads = f.take().reads;
assert.deepEqual(await friendsState(f, 'eleve0', full.sig), { unchanged: true, sig: full.sig });
assert.equal(f.take().reads, 1);
f.store.set('friendships/eleve0', { ...f.data('friendships/eleve0'), incoming: [{ from: 'eleve14', at: 5 }] });
const withNew = await friendsState(f, 'eleve0', full.sig);
assert.equal(withNew.incoming.length, 1);
assert.equal(withNew.notices[0].kind, 'request');
assert.notEqual(withNew.sig, full.sig);
ok(`10 amis : liste entière ${fullReads} lectures (avant : 34), « rien de nouveau » 1 lecture, nouvelle demande vue`);

// 10. Élève jamais passé par la ligue : son nom vient toujours de sa fiche
const g = fakeDb({ 'users/z': { studentName: 'Zadi', konanId: 'KN-222222' }, 'friendships/moi': { uid: 'moi', friends: ['z'], incoming: [], outgoing: [], notices: [] } });
const z = (await friendsState(g, 'moi')).friends[0];
assert.deepEqual([z.name, z.konanId], ['Zadi', 'KN-222222']);
ok('ami jamais passé par la ligue : nom et ID toujours montrés');

console.log(`\n${n} vérifications réussies`);
