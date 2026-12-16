// Test du module serveur « La Positivité » (lien parents) avec une fausse base en mémoire (aucun appel réseau).
import { FieldPath, FieldValue } from 'firebase-admin/firestore';
import * as p from '../api/_parentPositivity.js';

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
    where: (field, _op, value) => ({
      limit: (n) => ({
        get: async () => {
          const docs = [...store.entries()].filter(([k, d]) => k.startsWith(`${col}/`) && d[field] === value).map(([k]) => snapOf(col, k.slice(col.length + 1))).slice(0, n);
          return { empty: docs.length === 0, docs };
        },
      }),
    }),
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

const H = 3600 * 1000;
const t0 = Date.UTC(2026, 11, 15, 18);
store.set('league_players/A', { displayName: 'Awa Koné', classLabel: 'Tle D' });

eq('pas de lien au départ', await p.parentState(db, 'A'), { config: null, encouragements: [], report: null });
const { config } = await p.saveParentConfig(db, 'A', {}, { name: 'Awa Koné' });
eq('lien créé, réglages par défaut', [config.isEnabled, config.shareStreak, config.shareLessonsCount, config.shareEnergyAlert], [true, true, true, false]);
eq('jeton long et aléatoire', /^[A-Za-z0-9_-]{24}$/.test(config.shareToken), true);
const token = config.shareToken;

// Efforts envoyés par l'appli
await p.syncParentStats(db, 'A', { day: '2026-12-14', streak: 5, litToday: true, lessonsToday: 3, activeDays7: 5 }, t0 - 24 * H);
await p.syncParentStats(db, 'A', { day: '2026-12-15', streak: 6, litToday: true, lessonsToday: 4, activeDays7: 6, energyAlert: true }, t0);
let v = await p.parentPublicView(db, token, t0 + H);
eq('page parent : prénom + série + leçons', v, { firstName: 'Awa', streak: { days: 6, litToday: true }, engagement: { lessons7d: 7, activeDays7: 6 } });
eq('signal ignoré si l’option est coupée', v.intenseDay, undefined);
eq('aucun texte privé exposé', JSON.stringify(v).match(/message|texte|mood|note/i), null);

await p.saveParentConfig(db, 'A', { shareEnergyAlert: true }, {});
await p.syncParentStats(db, 'A', { day: '2026-12-15', streak: 6, litToday: true, lessonsToday: 4, activeDays7: 6, energyAlert: true }, t0 + 2 * H);
v = await p.parentPublicView(db, token, t0 + 3 * H);
eq('journée intense (option activée)', v.intenseDay, true);
await p.saveParentConfig(db, 'A', { shareStreak: false, shareLessonsCount: false }, {});
v = await p.parentPublicView(db, token, t0 + 3 * H);
eq('série et leçons masquées par l’élève', [v.streak, v.engagement], [undefined, undefined]);
eq('série trop ancienne non montrée', (await p.saveParentConfig(db, 'A', { shareStreak: true }, {}), (await p.parentPublicView(db, token, t0 + 60 * H)).streak), undefined);

// Envoi par le parent
eq('mauvais lien', await p.parentPublicView(db, 'x'.repeat(24), t0), { error: 'NOT_FOUND' });
eq('rôle inconnu refusé', await p.parentPublicSend(db, token, { role: 'Voisin', intent: 'force' }, t0), { error: 'BAD_INPUT' });
eq('intention inconnue refusée', await p.parentPublicSend(db, token, { role: 'Papa', intent: 'gronder' }, t0), { error: 'BAD_INPUT' });
const s1 = await p.parentPublicSend(db, token, { role: 'Maman', intent: 'soutenir', variant: 0 }, t0 + 4 * H);
eq('envoi', [s1.sent, s1.message], [true, 'Ne perds pas espoir, ça fait partie du processus 😉']);
const s2 = await p.parentPublicSend(db, token, { role: 'Papa', intent: 'force' }, t0 + 5 * H);
eq('anti-spam 2 h', s2.error, 'TOO_SOON');
eq('page : prochain envoi', (await p.parentPublicView(db, token, t0 + 5 * H)).nextSendAt, t0 + 6 * H);
const s3 = await p.parentPublicSend(db, token, { role: 'Papa', intent: 'feliciter', variant: 4 }, t0 + 6 * H + 1);
eq('nouvel envoi après 2 h (variante bornée)', s3.message, 'On voit tout le travail que tu fournis. Continue, c’est comme ça qu’on réussit 🔥');

// Côté élève
let st = await p.parentState(db, 'A');
eq('cloche : 2 non lus, le plus récent d’abord', [st.encouragements.length, st.encouragements.filter((e) => !e.isRead).length, st.encouragements[0].senderRole], [2, 2, 'Papa']);
await p.markParentRead(db, 'A');
st = await p.parentState(db, 'A');
eq('lus', st.encouragements.every((e) => e.isRead), true);
const t = await p.testParentEncouragement(db, 'A', t0 + 7 * H);
eq('mode test', [t.encouragement.test, t.encouragement.isRead], [true, false]);

// Lien coupé, puis changé
await p.saveParentConfig(db, 'A', { isEnabled: false }, {});
eq('lien en pause', await p.parentPublicView(db, token, t0), { error: 'DISABLED' });
eq('pas d’envoi en pause', (await p.parentPublicSend(db, token, { role: 'Maman', intent: 'force' }, t0 + 30 * H)).error, 'DISABLED');
await p.saveParentConfig(db, 'A', { isEnabled: true }, {});
const r = await p.resetParentToken(db, 'A');
eq('nouveau lien', r.config.shareToken !== token, true);
eq('ancien lien mort', await p.parentPublicView(db, token, t0), { error: 'NOT_FOUND' });
eq('pas de synchro sans lien', await p.syncParentStats(db, 'Z', { day: '2026-12-15' }, t0), { skipped: true });
console.log(fail ? `${fail} ÉCHEC(S)` : 'TOUT OK');
