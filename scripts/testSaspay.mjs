/**
 * Paiements SasPay : livraison une seule fois, même si l'élève ne revient jamais dans l'appli (lot 1, 2026-12-30).
 * Exécution : node scripts/testSaspay.mjs (faux SasPay et fausse base : aucun réseau, aucun argent).
 */
import assert from 'node:assert/strict';
import { fakeDb } from './fakeFirestore.mjs';
import { checkSaspayForUser, followSaspay, getStatus, saspayPendingFor, startSaspayCheckout } from '../api/_subscriptionStore.js';
import { nextSaspayCheck } from '../api/_saspay.js';
import { PRICES } from '../api/_subscriptionRules.js';
import { PLAN_PRICES } from '../src/lib/subscriptionPlans.ts';

const env = { KONAN_PAYMENTS: 'on', SASPAY_API_KEY: 'sk_test_faux', NODE_ENV: 'development', APP_URL: 'https://konan.example' };
const who = { name: 'Awa', email: 'awa@example.com' };
const MIN = 60_000; const H = 60 * MIN; const DAY = 24 * H;
const T0 = Date.parse('2026-12-01T10:00:00Z');
const SESSIONS = 'zz_test_saspay_sessions'; // hors production : toujours la zone de test
const uuid = (n) => `${String(n).padStart(8, '0')}-aaaa-4bbb-8ccc-${String(n).padStart(12, '0')}`;
let checks = 0;
const eq = (name, a, b) => { assert.deepEqual(a, b, name); checks += 1; };
const muted = console.error; console.error = () => {};

/** Faux SasPay : `state` = état rendu pour chaque session ; `down` = SasPay ne répond pas. */
function fakeSaspay() {
  const sp = { next: 1, state: {}, verify: {}, calls: 0, down: false };
  sp.fetch = async (url, init) => {
    assert.ok(url.startsWith('https://sandbox-api.saspay.me/api/v1'), 'clé de test : bac à sable');
    sp.calls += 1;
    if (sp.down) throw new Error('réseau');
    const path = url.replace(/^https:\/\/[^/]+\/api\/v1/, '');
    const reply = (data) => ({ ok: true, status: 200, json: async () => ({ success: true, data }) });
    if (init.method === 'POST') { const id = uuid(sp.next++); return reply({ id, checkout_url: `https://pay.example/${id}` }); }
    const [, kind, id] = path.match(/^\/(checkout-sessions|payments)\/([^/]+)\//);
    return reply(kind === 'payments' ? sp.verify[id] || { status: 'PENDING' } : sp.state[id] || { status: 'PENDING' });
  };
  sp.pay = (id, n, amount = `${PRICES.pro.mois}.00`) => {
    sp.state[id] = { status: 'PAID', transaction_id: uuid(n) };
    sp.verify[uuid(n)] = { id: uuid(n), status: 'SUCCESS', requested_amount: amount, checkout_session: id };
  };
  return sp;
}
const start = async (db, sp, uid = 'awa', nowMs = T0, body = {}) => {
  const r = await startSaspayCheckout(db, uid, { tier: 'pro', period: 'mois', ...body }, who, { nowMs, env, fetchImpl: sp.fetch });
  assert.ok(r.ok, JSON.stringify(r));
  return r.sessionId;
};
const cron = (db, sp, nowMs, o = {}) => followSaspay(db, { nowMs, env, fetchImpl: sp.fetch, ...o });
const receipts = (db) => [...db.store.keys()].filter((k) => k.startsWith('zz_test_payments/')).length;
const tier = async (db, nowMs, uid = 'awa') => (await getStatus(db, uid, nowMs, env)).tier;

// 0. Le prix affiché à l'élève est celui que le serveur demande
{
  const shown = Object.fromEntries(Object.entries(PLAN_PRICES).map(([k, p]) => [k, { mois: p.monthly, semestre: p.semester }]));
  eq('mêmes prix dans l’application et sur le serveur', shown, PRICES);
}

// 1. L'élève paie et ne revient JAMAIS dans l'appli : le cron active son abonnement
{
  const db = fakeDb(); const sp = fakeSaspay(); const id = await start(db, sp);
  eq('rien à faire tout de suite', await cron(db, sp, T0 + 5 * MIN), null);
  eq('pas encore payé : rien n’est livré', [await cron(db, sp, T0 + 11 * MIN), await tier(db, T0 + 11 * MIN)], [{ checked: 1, paid: 0 }, 'free']);
  sp.pay(id, 900);
  eq('payé : livré par le cron', [await cron(db, sp, T0 + 25 * MIN), await tier(db, T0 + 25 * MIN)], [{ checked: 1, paid: 1 }, 'pro']);
  const before = sp.calls;
  eq('ensuite, plus rien à vérifier', [await cron(db, sp, T0 + 5 * DAY), sp.calls - before, receipts(db)], [null, 0, 1]);
}

// 2. Le cron et l'élève vérifient au même moment : un seul reçu, 30 jours et pas 60
{
  const db = fakeDb(); const sp = fakeSaspay(); const id = await start(db, sp); sp.pay(id, 901);
  await Promise.all([cron(db, sp, T0 + 20 * MIN), checkSaspayForUser(db, 'awa', { nowMs: T0 + 20 * MIN, env, fetchImpl: sp.fetch })]);
  await checkSaspayForUser(db, 'awa', { nowMs: T0 + 21 * MIN, env, fetchImpl: sp.fetch });
  eq('un seul reçu', receipts(db), 1);
  eq('30 jours, pas 60', (await getStatus(db, 'awa', T0 + H, env)).endsAt, new Date(T0 + 20 * MIN + 30 * DAY).toISOString());
}

// 3. SasPay en panne plusieurs jours : le paiement n'est pas perdu (avant : abandonné après 48 h)
{
  const db = fakeDb(); const sp = fakeSaspay(); const id = await start(db, sp); sp.pay(id, 902); sp.down = true;
  for (let t = T0; t < T0 + 4 * DAY; t += 5 * MIN) await cron(db, sp, t);
  eq('toujours en attente, rien d’inventé', [db.data(`${SESSIONS}/${id}`).status, receipts(db)], ['PENDING', 0]);
  eq('peu d’appels pendant la panne', sp.calls < 60, true);
  sp.down = false;
  for (let t = T0 + 4 * DAY; t < T0 + 5 * DAY + H; t += 5 * MIN) await cron(db, sp, t);
  eq('livré au retour de SasPay', [await tier(db, T0 + 5 * DAY + H), receipts(db)], ['pro', 1]);
}
{
  const db = fakeDb(); const sp = fakeSaspay(); const id = await start(db, sp); sp.pay(id, 903);
  await checkSaspayForUser(db, 'awa', { nowMs: T0 + 6 * DAY, env, fetchImpl: sp.fetch });
  eq('élève qui rouvre après 6 jours : livré', await tier(db, T0 + 6 * DAY), 'pro');
}

// 4. Page expirée puis paiement confirmé en retard par l'opérateur
{
  const db = fakeDb(); const sp = fakeSaspay(); const id = await start(db, sp); sp.state[id] = { status: 'EXPIRED' };
  await cron(db, sp, T0 + 70 * MIN);
  eq('expirée : plus montrée à l’élève', [db.data(`${SESSIONS}/${id}`).status, await saspayPendingFor(db, 'awa', T0 + 71 * MIN, env)], ['EXPIRED', null]);
  sp.pay(id, 904);
  await cron(db, sp, T0 + 3 * H + 5 * MIN);
  eq('confirmée en retard : livrée', [await tier(db, T0 + 4 * H), receipts(db)], ['pro', 1]);
}
{
  const db = fakeDb(); const sp = fakeSaspay(); const id = await start(db, sp); sp.state[id] = { status: 'CANCELLED' };
  for (let t = T0; t < T0 + 10 * DAY; t += 30 * MIN) await cron(db, sp, t);
  eq('annulée : 3 vérifications puis plus rien', [sp.calls - 1, db.data(`${SESSIONS}/${id}`).nextCheckAt, receipts(db)], [3, null, 0]);
}

// 5. Paiement refusé ou montant trop bas : jamais livré, plus vérifié
{
  const db = fakeDb(); const sp = fakeSaspay(); const id = await start(db, sp); sp.pay(id, 905, '200.00');
  await cron(db, sp, T0 + 11 * MIN);
  eq('montant trop bas', [db.data(`${SESSIONS}/${id}`).status, db.data(`${SESSIONS}/${id}`).nextCheckAt, await tier(db, T0 + H)], ['FAILED', null, 'free']);
}

// 6. Sessions d'avant ce suivi (sans nextCheckAt) : reprises, une fois
{
  const db = fakeDb(); const sp = fakeSaspay(); const id = await start(db, sp); sp.pay(id, 906);
  const old = db.store.get(`${SESSIONS}/${id}`); delete old.nextCheckAt;
  eq('sans reprise : ignorée', await cron(db, sp, T0 + 9 * DAY), null);
  eq('reprise : livrée', [await cron(db, sp, T0 + 9 * DAY, { sweep: true }), await tier(db, T0 + 9 * DAY)], [{ checked: 1, paid: 1 }, 'pro']);
}

// 7. Jamais conclue : arrêt après 30 jours
{
  const db = fakeDb(); const sp = fakeSaspay(); const id = await start(db, sp);
  for (let t = T0; t < T0 + 40 * DAY; t += H) await cron(db, sp, t);
  eq('abandonnée après 30 jours', [db.data(`${SESSIONS}/${id}`).status, db.data(`${SESSIONS}/${id}`).nextCheckAt], ['ABANDONED', null]);
}

// 8. Coût : une lecture quand il n'y a rien ; rien du tout si les paiements sont éteints ; 10 au plus par passage
{
  const db = fakeDb(); const sp = fakeSaspay();
  await cron(db, sp, T0); eq('une lecture à vide', db.take().reads, 1);
  await followSaspay(db, { nowMs: T0, env: { ...env, KONAN_PAYMENTS: '' }, fetchImpl: sp.fetch }); eq('éteint : aucune lecture', db.take().reads, 0);
  for (let i = 0; i < 14; i++) await start(db, sp, `eleve${i}`);
  eq('10 au plus', (await cron(db, sp, T0 + 12 * MIN)).checked, 10);
  eq('les autres ensuite', (await cron(db, sp, T0 + 17 * MIN)).checked, 4);
  eq('passage déjà trop long : rien', (await cron(db, sp, T0 + 40 * MIN, { isLate: () => true })).checked, 0);
}
eq('rythme', [5 * MIN, 5 * H, 5 * DAY, 31 * DAY].map((age) => { const n = nextSaspayCheck(T0, 'pending', T0 + age); return n && (n - T0 - age) / MIN; }), [10, 120, 1440, null]);

console.error = muted;
console.log(`TOUT OK (${checks} vérifications)`);
