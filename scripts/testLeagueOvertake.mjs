/**
 * Tests « … vient de te dépasser ! » (api/_leagueOvertake.js), fondateur 2026-12-22.
 * Exécution : node scripts/testLeagueOvertake.mjs
 */
import assert from 'node:assert/strict';
import {
  OVERTAKE_MIN_GAP_MS, firstName, overtakeMessage, overtakePlan, overtakenBy, recordOvertakes, runOvertakeAlerts,
} from '../api/_leagueOvertake.js';
import { rankPlayers, weekIdOf } from '../api/_leagueRules.js';

let ok = 0;
const test = async (name, fn) => { await fn(); ok += 1; console.log(`✓ ${name}`); };

// Mardi 22/12/2026 15 h à Abidjan (UTC)
const T0 = Date.UTC(2026, 11, 22, 15, 0, 0);
const WEEK = weekIdOf(T0);

await test('overtakenBy : seuls les élèves passés de devant à derrière', () => {
  const prev = { uid: 'me', weekId: WEEK, weekXp: 40, xpReachedAt: 100 };
  const next = { uid: 'me', weekId: WEEK, weekXp: 70, xpReachedAt: 500 };
  const ranked = rankPlayers([
    { uid: 'me', weekXp: 70, xpReachedAt: 500 },
    { uid: 'a', weekXp: 90, xpReachedAt: 50 }, // toujours devant
    { uid: 'b', weekXp: 60, xpReachedAt: 50 }, // dépassé
    { uid: 'c', weekXp: 40, xpReachedAt: 50 }, // à égalité avant mais arrivé avant moi : il était devant → dépassé
    { uid: 'd', weekXp: 40, xpReachedAt: 200 }, // à égalité mais arrivé après moi : déjà derrière
    { uid: 'e', weekXp: 20, xpReachedAt: 10 }, // déjà derrière
    { uid: 'f', weekXp: 0, xpReachedAt: 0 }, // pas commencé
    { uid: 'g', weekXp: 70, xpReachedAt: 300 }, // à égalité maintenant, arrivé avant : reste devant
  ]);
  assert.deepEqual(overtakenBy(prev, next, ranked, WEEK).map((p) => p.uid).sort(), ['b', 'c']);
});

await test('overtakenBy : nouvelle semaine = départ de 0, aucun gain = personne', () => {
  const ranked = rankPlayers([{ uid: 'me', weekXp: 10, xpReachedAt: 5 }, { uid: 'b', weekXp: 5, xpReachedAt: 1 }]);
  assert.deepEqual(overtakenBy({ weekId: '2026-12-14', weekXp: 900 }, { uid: 'me', weekXp: 10, xpReachedAt: 5 }, ranked, WEEK).map((p) => p.uid), ['b']);
  assert.deepEqual(overtakenBy({ weekId: WEEK, weekXp: 10, xpReachedAt: 5 }, { uid: 'me', weekXp: 10, xpReachedAt: 5 }, ranked, WEEK), []);
});

const base = { pending: true, weekId: WEEK, lastAt: T0 - 60000 };
const ctx = (over = {}) => ({ nowMs: T0, tz: 'Africa/Abidjan', weekId: WEEK, ahead: [{ weekXp: 80 }], online: false, ...over });

await test('overtakePlan : envoi, puis limites (4 h, 2 par jour, nuit, place reprise, appli ouverte, ancienne)', () => {
  assert.equal(overtakePlan(base, ctx()).action, 'send');
  assert.equal(overtakePlan({ ...base, lastSentAt: T0 - OVERTAKE_MIN_GAP_MS + 60000 }, ctx()).action, 'wait');
  assert.equal(overtakePlan({ ...base, lastSentAt: T0 - OVERTAKE_MIN_GAP_MS - 1 }, ctx()).action, 'send');
  assert.equal(overtakePlan({ ...base, sentDay: '2026-12-22', sentCount: 2 }, ctx()).action, 'drop');
  assert.equal(overtakePlan({ ...base, sentDay: '2026-12-21', sentCount: 2 }, ctx()).action, 'send');
  assert.equal(overtakePlan(base, ctx({ nowMs: Date.UTC(2026, 11, 22, 23, 0, 0) })).action, 'wait');
  assert.equal(overtakePlan({ ...base, lastAt: Date.UTC(2026, 11, 22, 21, 30, 0) }, ctx({ nowMs: Date.UTC(2026, 11, 23, 6, 30, 0) })).action, 'wait');
  assert.equal(overtakePlan({ ...base, lastAt: Date.UTC(2026, 11, 22, 21, 30, 0) }, ctx({ nowMs: Date.UTC(2026, 11, 23, 7, 5, 0) })).action, 'send');
  assert.equal(overtakePlan(base, ctx({ ahead: [] })).action, 'drop');
  assert.equal(overtakePlan(base, ctx({ online: true })).action, 'drop');
  assert.equal(overtakePlan({ ...base, lastAt: T0 - 15 * 3600000 }, ctx()).action, 'drop');
  assert.equal(overtakePlan({ ...base, weekId: '2026-12-14' }, ctx()).action, 'drop');
  assert.equal(overtakePlan({ ...base, pending: false }, ctx()).action, 'none');
});

await test('overtakePlan : une alerte qui attend dit quand la relire (fin des 4 h, ou 7 h du matin)', () => {
  const lastSentAt = T0 - 3600000;
  assert.equal(overtakePlan({ ...base, lastSentAt }, ctx()).at, lastSentAt + OVERTAKE_MIN_GAP_MS);
  const night = Date.UTC(2026, 11, 22, 23, 40, 0);
  assert.equal(overtakePlan({ ...base, lastAt: night }, ctx({ nowMs: night })).at, Date.UTC(2026, 11, 23, 7, 0, 0));
  const early = Date.UTC(2026, 11, 23, 3, 10, 0);
  assert.equal(overtakePlan({ ...base, lastAt: early }, ctx({ nowMs: early })).at, Date.UTC(2026, 11, 23, 7, 0, 0));
  // Paris (UTC+1 en hiver) : 7 h là-bas = 6 h UTC
  assert.equal(overtakePlan({ ...base, lastAt: early }, ctx({ nowMs: early, tz: 'Europe/Paris' })).at, Date.UTC(2026, 11, 23, 6, 0, 0));
});

await test('overtakeMessage : prénom, place, XP qui manquent, ton positif', () => {
  const one = overtakeMessage({ me: { weekXp: 120 }, ahead: [{ displayName: 'Aïcha Traoré', weekXp: 127 }], rank: 6, division: 2, seed: 0 });
  assert.equal(one.title, 'Aïcha vient de te dépasser !');
  assert.equal(one.gap, 8);
  assert.match(one.body, /^Te voilà 6e de ta ligue\. /);
  assert.match(one.body, /8 XP/);
  const many = overtakeMessage({ me: { weekXp: 10 }, ahead: [{ displayName: 'Koffi', weekXp: 40 }, { displayName: 'Awa', weekXp: 30 }], rank: 11, division: 1, seed: 1 }); // 10 premiers montent
  assert.equal(many.title, '2 élèves viennent de te dépasser !');
  assert.match(many.body, /^Tu es juste sous la zone de montée\. /);
  assert.match(many.body, /21 XP/); // le plus proche : Awa (30 − 10 + 1)
  const far = overtakeMessage({ me: { weekXp: 10 }, ahead: [{ displayName: 'Koffi', weekXp: 300 }], rank: 9, division: 5, seed: 0 });
  assert.match(far.body, /récupérer ta place|remonter/);
  assert.equal(firstName(''), 'Un élève');
  for (const m of [one, many, far]) assert.ok(m.title.length <= 60 && m.body.length <= 170, `trop long : ${m.title} | ${m.body}`);
});

// ---------------------------------------------------------------------------------------------------------------
// Fausse base Firestore (juste ce que le module utilise)
// ---------------------------------------------------------------------------------------------------------------
function fakeDb(seed) {
  const store = new Map(Object.entries(seed)); // 'col/id' -> data
  const FieldValue = { arrayUnion: (...v) => ({ __union: v }) };
  const apply = (old, patch) => {
    const out = { ...(old || {}) };
    for (const [k, v] of Object.entries(patch)) out[k] = v && v.__union ? [...new Set([...(out[k] || []), ...v.__union])] : v;
    return out;
  };
  const docRef = (col, id) => ({
    id,
    _key: `${col}/${id}`,
    async get() { const d = store.get(`${col}/${id}`); return { id, exists: !!d, data: () => d, get: (f) => d?.[f] }; },
    async update(p) { store.set(`${col}/${id}`, apply(store.get(`${col}/${id}`), p)); },
  });
  const db = {
    store,
    collection(col) {
      return {
        doc: (id) => docRef(col, id),
        where(field, op, val) {
          return {
            limit() { return this; },
            async get() {
              const docs = [...store.entries()].filter(([k, d]) => k.startsWith(`${col}/`) && (op === '<=' ? typeof d[field] === 'number' && d[field] <= val : d[field] === val))
                .map(([k, d]) => ({ id: k.slice(col.length + 1), ref: docRef(col, k.slice(col.length + 1)), data: () => d, get: (f) => d[f] }));
              return { docs, empty: !docs.length };
            },
          };
        },
      };
    },
    async getAll(...refs) { return Promise.all(refs.map((r) => r.get())); },
    batch() {
      const ops = [];
      return { set(ref, data, opt) { ops.push([ref, data, opt]); }, async commit() { for (const [ref, data, opt] of ops) store.set(ref._key, opt?.merge ? apply(store.get(ref._key), data) : apply(null, data)); } };
    },
  };
  return { db, FieldValue };
}

await test('chaîne complète : dépassement rangé, puis envoyé une seule fois par le cron', async () => {
  const p = (uid, weekXp, xpReachedAt, extra = {}) => ({ uid, weekId: WEEK, groupId: 'g1', weekXp, xpReachedAt, division: 2, displayName: `${uid} Nom`, updatedAt: new Date(T0 - 3600000).toISOString(), ...extra });
  const { db, FieldValue } = fakeDb({
    'league_players/Koffi': p('Koffi', 95, T0 - 60000),
    'league_players/Awa': p('Awa', 80, T0 - 7200000),
    'league_players/Yao': p('Yao', 50, T0 - 7200000),
  });
  const prev = { uid: 'Koffi', weekId: WEEK, weekXp: 60, xpReachedAt: T0 - 9000000 };
  const ranked = rankPlayers([...db.store.values()].map((x) => ({ uid: x.uid, weekXp: x.weekXp, xpReachedAt: x.xpReachedAt })));
  const n = await recordOvertakes(db, FieldValue, { prev, next: db.store.get('league_players/Koffi'), ranked, nowMs: T0 });
  assert.equal(n, 1);
  assert.deepEqual(db.store.get('league_alerts/Awa').byUids, ['Koffi']);
  assert.equal(db.store.get('league_alerts/Awa').rank, 2);
  assert.equal(db.store.get('league_alerts/Yao'), undefined);

  const sentPayloads = [];
  const h = {
    loadUsers: async (_db, ids) => new Map(ids.map((id) => [id, { device: { timezone: 'Africa/Abidjan', subscriptions: { x: { subscription: { endpoint: `https://push/${id}`, keys: { p256dh: 'p', auth: 'a' } } } } } }])),
    subscriptionsOf: (device) => Object.values(device?.subscriptions || {}).map((e, i) => ({ key: String(i), subscription: e.subscription })),
    sendToDevices: async (subs, payload) => { sentPayloads.push(JSON.parse(payload)); return { delivered: subs.length, dead: [], errors: [] }; },
    removeDeadSubscriptions: async () => {},
    mapWithLimit: async (items, _n, fn) => { for (const it of items) await fn(it); },
  };
  const r1 = await runOvertakeAlerts(db, T0 + 60000, h);
  assert.equal(r1.sent, 1);
  assert.match(sentPayloads[0].title, /^Koffi (vient de te dépasser|t’a doublé dans la ligue) !$/);
  assert.match(sentPayloads[0].body, /16 XP/); // 95 − 80 + 1
  assert.equal(db.store.get('league_alerts/Awa').pending, false);
  const r2 = await runOvertakeAlerts(db, T0 + 120000, h);
  assert.equal(r2, null); // plus rien en attente
  assert.equal(sentPayloads.length, 1);

  // Awa reprend sa place avant le passage du cron : rien n'est envoyé
  await db.collection('league_alerts').doc('Awa').update({ pending: true, dueAt: T0 + 5 * 3600000, byUids: ['Koffi'], lastAt: T0 + 5 * 3600000 });
  await db.collection('league_players').doc('Awa').update({ weekXp: 120, xpReachedAt: T0 + 5 * 3600000 });
  const r3 = await runOvertakeAlerts(db, T0 + 5 * 3600000 + 60000, h);
  assert.equal(r3.dropped, 1);
  assert.equal(sentPayloads.length, 1);

  // La nuit : elle attend 7 h, et le cron ne la relit plus avant (2026-12-30 : moins de lectures Firestore)
  const night = Date.UTC(2026, 11, 22, 23, 30, 0);
  const sept = Date.UTC(2026, 11, 23, 7, 0, 0);
  await db.collection('league_alerts').doc('Awa').update({ pending: true, dueAt: night, byUids: ['Koffi'], lastAt: night });
  await db.collection('league_players').doc('Koffi').update({ weekXp: 150 });
  assert.equal((await runOvertakeAlerts(db, night, h)).waiting, 1);
  assert.equal(db.store.get('league_alerts/Awa').dueAt, sept);
  assert.equal(await runOvertakeAlerts(db, night + 3 * 60000, h), null);
  assert.equal((await runOvertakeAlerts(db, sept, h)).sent, 1);
  assert.equal(sentPayloads.length, 2);
});

console.log(`\n${ok}/${ok} tests réussis`);
