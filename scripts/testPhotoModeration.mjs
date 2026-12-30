// Test de la vérification des photos de profil (api/_photoModeration.js).
// Fausse base en mémoire + IA simulée ; `--live` ajoute UN vrai appel Gemini sur une image anodine (logo KONAN).
import { readFileSync } from 'node:fs';
import * as m from '../api/_photoModeration.js';
import { fakeDb } from './fakeFirestore.mjs';

const db = fakeDb();
const { store } = db;

let fail = 0;
const eq = (name, got, want) => { const ok = JSON.stringify(got) === JSON.stringify(want); if (!ok) fail++; console.log(ok ? 'OK  ' : 'FAIL', name, ok ? '' : `${JSON.stringify(got)} ≠ ${JSON.stringify(want)}`); };

const safe = 'data:image/png;base64,' + 'A'.repeat(40);
const bad = 'data:image/png;base64,' + 'B'.repeat(40);
let calls = 0;
const fakeAi = (verdicts) => async (req) => {
  calls++;
  const data = req.contents[0].parts[0].inlineData.data;
  return { text: JSON.stringify(verdicts[data[0]] ?? { ok: true, raison: 'ok' }) };
};
const ai = fakeAi({ A: { ok: true, raison: 'visage' }, B: { ok: false, raison: 'suggestif' } });

eq('lecture verdict JSON', m.parseVerdict('```json\n{"ok":false,"raison":"nu"}\n```'), { ok: false, reason: 'nu' });
eq('verdict illisible', m.parseVerdict('peut-être'), null);
eq('photo Google acceptée', m.shareablePhoto('https://lh3.googleusercontent.com/a/xyz=s96-c'), 'https://lh3.googleusercontent.com/a/xyz=s96-c');
eq('autre site refusé (image changeable)', m.shareablePhoto('https://exemple.com/moi.jpg'), '');
eq('image trop lourde refusée', m.shareablePhoto('data:image/png;base64,' + 'A'.repeat(17000)), '');

store.set('league_players/U', { displayName: 'Awa', avatar: safe });
eq('pas encore vérifiée : pas montrée', m.approvedAvatar(store.get('league_players/U')), '');
eq('photo correcte acceptée', await m.checkProfilePhoto(db, 'U', safe, { generate: ai }), { ok: true });
eq('verdict copié sur la fiche', m.approvedAvatar(store.get('league_players/U')), safe);
eq('photo inappropriée refusée', await m.checkProfilePhoto(db, 'U', bad, { generate: ai }), { ok: false });
const before = calls;
eq('même photo : pas revérifiée', await m.checkProfilePhoto(db, 'U', safe, { generate: ai }), { ok: true });
eq('aucun nouvel appel IA', calls, before);

// Synchronisation de la ligue : la nouvelle photo (refusée) n'est jamais montrée
store.set('league_players/U', { ...store.get('league_players/U'), avatar: bad });
const chk = await m.ensureAvatarChecked(db, 'U', store.get('league_players/U'), { generate: ai });
eq('sync : verdict repris sans IA', [chk.ok, calls], [false, before]);
eq('photo refusée cachée aux autres', m.approvedAvatar(store.get('league_players/U')), '');

// Photo jamais vérifiée (ex. ancienne photo) : vérifiée à la synchro
store.set('league_players/V', { avatar: safe });
await m.ensureAvatarChecked(db, 'V', store.get('league_players/V'), { generate: ai });
eq('ancienne photo vérifiée à la synchro', m.approvedAvatar(store.get('league_players/V')), safe);

// IA en panne : rien n'est montré, nouvel essai plus tard
store.set('league_players/W', { avatar: safe });
const down = async () => { throw Object.assign(new Error('UNAVAILABLE'), { status: 503 }); };
const p1 = await m.ensureAvatarChecked(db, 'W', store.get('league_players/W'), { generate: down, nowMs: 1000 });
eq('IA en panne : en attente, pas montrée', [p1.pending, m.approvedAvatar(store.get('league_players/W'))], [true, '']);
const c2 = calls;
await m.ensureAvatarChecked(db, 'W', store.get('league_players/W'), { generate: ai, nowMs: 2000 });
eq('pas de nouvel essai avant 1 h', calls, c2);
await m.ensureAvatarChecked(db, 'W', store.get('league_players/W'), { generate: ai, nowMs: 1000 + 61 * 60 * 1000 });
eq('nouvel essai après 1 h', m.approvedAvatar(store.get('league_players/W')), safe);

// Filtre de sécurité de Google : refusée
eq('image bloquée par Google = refusée', await m.moderatePhoto(safe, { generate: async () => ({ promptFeedback: { blockReason: 'PROHIBITED_CONTENT' } }) }), { ok: false, reason: 'filtre de sécurité' });

// Limite du jour
store.set('photo_checks/Z', { day: new Date().toISOString().slice(0, 10), n: m.PHOTO_CHECKS_PER_DAY });
eq('limite de changements par jour', await m.checkProfilePhoto(db, 'Z', 'data:image/png;base64,QUJD', { generate: ai }), { error: 'DAY_LIMIT' });

// 30 photos différentes envoyées en même temps : jamais plus de 12 appels payés
const many = Array.from({ length: 30 }, (_, i) => `data:image/png;base64,${'C'.repeat(40)}${String(i).padStart(4, '0')}`);
let c3 = calls;
const got = await Promise.all(many.map((p) => m.checkProfilePhoto(db, 'P', p, { generate: ai })));
eq('30 photos en même temps : 12 vérifiées', [calls - c3, got.filter((r) => r.ok).length, got.filter((r) => r.error === 'DAY_LIMIT').length], [12, 12, 18]);

// Même limite par la synchronisation de la ligue (elle n'en avait aucune) : au-delà, la photo attend, pas montrée
c3 = calls;
store.set('league_players/S', { avatar: many[0] });
for (const p of many) {
  store.set('league_players/S', { ...store.get('league_players/S'), avatar: p });
  await m.ensureAvatarChecked(db, 'S', store.get('league_players/S'), { generate: ai });
}
eq('synchro de la ligue : 12 vérifications au plus', calls - c3, 12);
eq('au-delà : en attente, pas montrée', [store.get('league_players/S').avatarCheck.pending, m.approvedAvatar(store.get('league_players/S'))], [true, '']);

if (process.argv.includes('--live')) {
  const { loadLocalEnvIfPresent } = await import('../api/_env.js');
  loadLocalEnvIfPresent();
  const logo = 'data:image/png;base64,' + readFileSync(new URL('../public/cube-badge.png', import.meta.url)).toString('base64');
  const t0 = Date.now();
  const v = await m.moderatePhoto(logo, { apiKey: String(process.env.GEMINI_API_KEY || '').trim() });
  console.log('LIVE logo KONAN →', JSON.stringify(v), `${Date.now() - t0} ms`);
  eq('vrai Gemini : logo accepté', v.ok, true);
}

console.log(fail ? `${fail} ÉCHEC(S)` : 'TOUT OK');
process.exitCode = fail ? 1 : 0;
