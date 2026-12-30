/**
 * Cron des notifications : jamais deux fois la même (lot 1, 2026-12-30). Le vrai /api/cron-notifications, une fausse
 * base et un faux service d'envoi. Exécution : node scripts/testCronOnce.mjs (aucun réseau).
 */
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mock } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';

if (!mock.module) {
  const r = spawnSync(process.execPath, ['--no-warnings', '--experimental-test-module-mocks', fileURLToPath(import.meta.url), ...process.argv.slice(2)], { stdio: 'inherit' });
  process.exit(r.status ?? 1);
}
const { FieldPath, FieldValue } = await import('firebase-admin/firestore');
const { fakeDb } = await import('./fakeFirestore.mjs');
const { takeOnce } = await import('../api/_once.js').catch(() => ({ takeOnce: null }));

// VERCEL=1 : comme en ligne, aucun fichier .env n'est lu
Object.assign(process.env, { VERCEL: '1', CRON_SECRET: 'secret-de-test', VAPID_PUBLIC_KEY: 'pub', VAPID_PRIVATE_KEY: 'priv', FIREBASE_SERVICE_ACCOUNT_KEY: '{}', GEMINI_API_KEY: '', KONAN_PAYMENTS: '', SASPAY_API_KEY: '' });
globalThis.fetch = async () => { throw new Error('RESEAU INTERDIT'); };
let db; let push = async () => {}; const options = new Set();
mock.module('web-push', { defaultExport: { setVapidDetails() {}, sendNotification: (sub, payload, o) => { options.add(o?.timeout); return push(sub, JSON.parse(payload)); } } });
mock.module('firebase-admin/app', { namedExports: { initializeApp: () => ({}), getApps: () => [{}], cert: () => ({}) } });
mock.module('firebase-admin/firestore', { namedExports: { getFirestore: () => db, FieldPath, FieldValue } });
const root = process.argv[2] ? pathToFileURL(`${process.argv[2]}/`).href : new URL('../', import.meta.url).href;
const { default: handler } = await import(new URL('api/cron-notifications.js', root).href);

const T0 = Date.UTC(2026, 11, 2, 18, 1); // mercredi 18 h 01
mock.timers.enable({ apis: ['Date'], now: T0 });
let checks = 0; let bad = 0;
const eq = (name, a, b) => { checks += 1; try { assert.deepEqual(a, b); } catch { bad += 1; console.log(`KO   ${name} :`, JSON.stringify(a), '≠', JSON.stringify(b)); } };
const run = async () => {
  let out;
  const res = { setHeader() {}, status() { return this; }, json(d) { out = d; return this; } };
  await handler({ method: 'POST', url: '/api/cron-notifications', headers: { 'x-cron-secret': 'secret-de-test' } }, res);
  return out;
};
const N = 40;
const world = () => {
  const seed = {};
  for (let i = 0; i < N; i++) {
    const u = `Eleve${i}`;
    seed[`users/${u}`] = { studentName: 'Awa' };
    seed[`push_queue/device_${u}`] = { userId: u, type: 'device_sub', sendAt: 9e12, lastPlanAt: T0 - 3600_000, timezone: 'Africa/Abidjan', subscriptions: { d: { subscription: { endpoint: `https://push/${u}`, keys: { p256dh: 'p', auth: 'a' } } } } };
    seed[`push_queue/${u}_rappel-soir_20261202_rappel`] = { userId: u, v: 3, kind: 'rappel', situation: 'RAPPEL_JOUR', sendAt: T0 - 60_000, sessionId: 'rappel-soir', date: '2026-12-02', subjectId: '', subjectName: 'tes révisions', startTime: '18:00', durationMinutes: 10, rattrapageA: null, isRattrapage: false, vague: 'soir' };
  }
  db = fakeDb(seed);
  mock.timers.setTime(T0);
};
const waiting = () => [...db.store.keys()].filter((k) => k.includes('_rappel-soir_')).length;
/** Envois par téléphone : [téléphones servis, plus grand nombre reçu par un seul]. */
let got;
const phones = () => [got.size, Math.max(0, ...got.values())];
const deliver = async (sub) => { got.set(sub.endpoint, (got.get(sub.endpoint) || 0) + 1); };
const tick = () => new Promise((r) => setImmediate(r));

// 1. Un passage normal
world(); got = new Map(); push = deliver;
await run();
eq('chacun reçoit une fois', phones(), [N, 1]); eq('file vide', waiting(), 0);
eq('service d’envoi muet : abandonné après 8 s', [...options], [8000]);

// 2. Deux passages exactement en même temps
world(); got = new Map();
await Promise.all([run(), run()]);
eq('deux passages croisés : une seule fois', phones(), [N, 1]);

// 3. Passage coupé au milieu (Vercel arrête tout à 60 s), puis le suivant
world(); got = new Map();
let sent = 0;
push = (sub) => { sent += 1; if (sent > 12) return new Promise(() => {}); return deliver(sub); }; // après 12 envois, plus de réponse
run().catch(() => {});
for (let i = 0; i < 300; i++) await tick();
const first = got.size;
push = deliver;
await run();
eq('passage coupé : personne deux fois', phones()[1], 1);
eq('passage coupé : le suivant continue', first === 12 && got.size >= N - 8 && waiting() === 0, true); // 8 envois en cours au plus

// 4. Quota d'écritures dépassé : la base refuse de prendre l'alerte
world(); got = new Map();
const batch = db.batch;
db.batch = () => ({ ...batch(), commit: async () => { throw Object.assign(new Error('RESOURCE_EXHAUSTED'), { code: 8 }); } });
for (let m = 0; m < 5; m++) { mock.timers.setTime(T0 + m * 60_000); await run(); }
eq('quota dépassé : pas de message en boucle', [phones()[1] <= 1, waiting()], [true, N]);
db.batch = batch; got = new Map();
await run();
eq('quota revenu : une seule fois', phones(), [N, 1]);

// 5. L'élève termine sa quête (l'appli annule l'alerte) ou change d'horaire pendant le passage
world(); got = new Map();
const getAll = db.getAll;
db.getAll = async (...refs) => {
  const out = await getAll(...refs);
  if (refs[0]._col === 'users') {
    await db.collection('push_queue').doc('Eleve3_rappel-soir_20261202_rappel').delete();
    await db.collection('push_queue').doc('Eleve5_rappel-soir_20261202_rappel').update({ sendAt: T0 + 3600_000 });
  }
  return out;
};
await run();
eq('annulée ou déplacée entre-temps : pas envoyée', [got.has('https://push/Eleve3'), got.has('https://push/Eleve5'), got.size], [false, false, N - 2]);
eq('la nouvelle heure est gardée', db.data('push_queue/Eleve5_rappel-soir_20261202_rappel')?.sendAt, T0 + 3600_000);

// 6. Envois très lents : après 40 s on s'arrête proprement, le passage suivant finit
world(); got = new Map();
let clock = T0;
push = async (sub) => { clock += 4000; mock.timers.setTime(clock); await deliver(sub); };
await run();
const part = got.size;
eq('passage lent : arrêté avant 60 s', part > 0 && part < N && waiting() === N - part, true);
push = deliver; mock.timers.setTime(T0 + 70_000);
await run();
eq('le suivant finit, sans double', phones(), [N, 1]);

// 7. Outil commun : une vraie panne n'est jamais prise pour « déjà fait »
if (takeOnce) {
  eq('déjà prise', await takeOnce(async () => { throw Object.assign(new Error('x'), { code: 9 }); }), false);
  await assert.rejects(takeOnce(async () => { throw Object.assign(new Error('quota'), { code: 8 }); })); checks += 1;
}

console.log(bad ? `${bad} ÉCHEC(S) sur ${checks}` : `TOUT OK (${checks} vérifications)`);
process.exit(bad ? 1 : 0);
