/**
 * Limites d'utilisation de l'IA (lot 2, 2026-12-30) : les VRAIES routes (feynman, exam-sujet, exam-correct,
 * extract-timetable) avec une fausse base et une fausse IA qui compte ses appels (un appel = de l'argent).
 * Exécution : node scripts/testAiLimits.mjs (aucun réseau). Un autre dossier peut être donné, pour comparer l'ancien code.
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

// VERCEL=1 : comme en ligne, aucun fichier .env n'est lu
Object.assign(process.env, { VERCEL: '1', GEMINI_API_KEY: 'cle-de-test', FIREBASE_SERVICE_ACCOUNT_KEY: '{}', KONAN_TUTOR: 'on', KONAN_PAYMENTS: '' });
for (const k of ['KONAN_EDT_DAILY_BUDGET', 'KONAN_TUTOR_DAILY_BUDGET', 'KONAN_TUTOR_VOICE_BUDGET']) delete process.env[k];
globalThis.fetch = async () => { throw new Error('RESEAU INTERDIT'); };
console.warn = () => {}; console.error = () => {};

const root = process.argv[2] ? pathToFileURL(`${process.argv[2]}/`).href : new URL('../', import.meta.url).href;
const api = (name) => new URL(`api/${name}`, root).href;
let db = fakeDb(); let calls = 0; let answer = () => '';
class GoogleGenAI {
  models = { generateContent: async (req) => {
    calls += 1;
    await new Promise((r) => { setTimeout(r, 2); }); // l'IA met du temps : les demandes se croisent
    const out = answer(req);
    return typeof out === 'string' ? { text: out } : out;
  } };
}
mock.module('@google/genai', { namedExports: { GoogleGenAI } });
mock.module('firebase-admin/app', { namedExports: { initializeApp: () => ({}), getApps: () => [{}], cert: () => ({}) } });
mock.module('firebase-admin/firestore', { namedExports: { getFirestore: () => db, FieldPath, FieldValue } });
const token = async (t) => { if (!t) throw new Error('UNAUTHORIZED'); return { sub: t }; };
mock.module(api('_firebaseToken.js'), { namedExports: { verifyFirebaseIdToken: token, verifyAdminIdToken: token, isAdminPayload: (p) => p.sub === 'admin', getFirebaseProjectId: () => 'test', __setCertsForTests() {} } });

const DAY1 = Date.UTC(2026, 11, 2, 10); const DAY = 86_400_000;
mock.timers.enable({ apis: ['Date'], now: DAY1 });
const route = Object.fromEntries(await Promise.all(['feynman', 'exam-sujet', 'exam-correct', 'extract-timetable'].map(async (n) => [n, (await import(api(`${n}.js`))).default])));
const { EXAM_TEMPLATES, getExamTemplate, templateForKind } = await import(api('_examTemplates.js'));

let ip = 0;
/** Une demande d'un élève ('' = sans compte), chacune depuis une autre connexion. */
async function call(name, uid, body) {
  let data;
  const res = { statusCode: 200, setHeader() {}, end(t) { data = JSON.parse(t); } };
  await route[name]({ method: 'POST', headers: { ...(uid ? { authorization: `Bearer ${uid}` } : {}), 'x-forwarded-for': `10.0.${(ip += 1) >> 8}.${ip & 255}` }, body }, res);
  return { status: res.statusCode, ...data };
}
const times = (n, fn) => Promise.all(Array.from({ length: n }, (_, i) => fn(i)));
const ok = (list) => list.filter((r) => r.status === 200).length;
const err = (list, code) => list.filter((r) => r.error === code).length;
/** Nouvelle journée d'essai : base vide, compteur d'appels à zéro. */
const start = (seed = {}, at = DAY1) => { db = fakeDb(seed); calls = 0; mock.timers.setTime(at); };

let checks = 0; let bad = 0;
const eq = (name, a, b) => { checks += 1; try { assert.deepEqual(a, b); } catch { bad += 1; console.log(`KO   ${name} :`, JSON.stringify(a), '≠', JSON.stringify(b)); } };
const group = async (name, fn) => {
  const before = bad;
  try { await fn(); } catch (e) { bad += 1; console.log(`KO   ${name} :`, String(e?.stack || e).slice(0, 300)); }
  if (bad === before) console.log(`OK   ${name}`);
};

// --- Fausses réponses de l'IA ---
const PANNE = () => { throw Object.assign(new Error('API key refused'), { status: 400 }); };
const NUL = () => '{}'; // réponse reçue (payée) mais inutilisable
const KONE = () => 'Très bien, on reprend cette notion ensemble. Que sais-tu déjà ?\n###KONAN {"niveau":1,"etape":"diagnostic","notion":"Dérivée"}';
const VERDICT = () => JSON.stringify({ note: 7, verdict: 'Bonne explication.', resume: 'Tu as dit que la dérivée est une pente.', appreciation: 'Bien.', bienCompris: ['la pente'], justes: ['la pente'], oublis: [], erreurs: [], conseil: 'Ajoute un exemple.', transcription: 'La dérivée est la pente de la tangente.', modele: 'La dérivée est la pente de la tangente.' });
const png = `iVBORw0KGgo${'A'.repeat(60)}`;
const image = (i = 0) => ({ mimeType: 'image/png', data: png + String(i).padStart(4, '0') });
const son = () => ({ candidates: [{ content: { parts: [{ inlineData: { mimeType: 'audio/L16;rate=24000', data: Buffer.alloc(24_000).toString('base64') } }] } }] });

const subjectKey = Object.keys(EXAM_TEMPLATES).find((k) => getExamTemplate(k, 'seconde_c'));
const template = templateForKind(getExamTemplate(subjectKey, 'seconde_c'), 'devoir');
const sujetIA = {
  titre: 'Devoir', exercices: template.exercices.map((e) => ({ numero: e.numero, consigne: 'Réponds.', contexte: 'Voici la situation.', questions: [{ numero: '1', texte: 'Calcule la somme.', points: e.points }] })),
  corrige: template.exercices.map((e) => ({ exercice: e.numero, question: '1', etapes: ['On additionne.'], resultat: '12', points: e.points })),
};
const SUJET = (req) => (JSON.stringify(req.contents).includes('"titre\\"') || !/problemes/.test(JSON.stringify(req.contents)) ? JSON.stringify(sujetIA) : '{"problemes":[]}');
const COPIE = () => JSON.stringify({ lisible: true, appreciation: 'Bon travail.', exercices: [{ numero: 1, questions: [{ numero: '1', obtenu: 20, statut: 'juste', copie: '12' }] }] });
const FLOUE = () => JSON.stringify({ lisible: false, appreciation: 'Je n’arrive pas à lire.' });
const askSujet = (uid, more = {}) => call('exam-sujet', uid, { subjectKey, gradeId: 'seconde_c', classe: 'Seconde C', chapitres: [{ titre: 'Chapitre 1' }], ...more });
const askCopie = (uid, i = 0, sessionId = '') => call('exam-correct', uid, { sessionId, classe: 'Seconde C', matiere: 'Maths', images: [image(i)], sujet: { exercices: [{ numero: 1, points: 20, questions: [{ numero: '1', texte: 'Calcule.', points: 20 }] }], corrige: [{ exercice: 1, question: '1', reponse: '12', points: 20 }] } });
/** Devoir du professeur en photo (KONAN Plus) : 1er passage = l'énoncé lu, 2e passage = la copie corrigée. */
const DEVOIR = (req) => (JSON.stringify(req.contents).includes('PHOTOS DE L’ÉNONCÉ')
  ? JSON.stringify({ lisible: true, titre: 'Devoir', matiere: 'Maths', baremeLu: true, illisibles: [], exercices: [{ numero: 1, points: 20, questions: [{ numero: '1', texte: 'Calcule.', points: 20 }] }], corrige: [{ exercice: 1, question: '1', etapes: ['On additionne.'], resultat: '12', points: 20 }] })
  : COPIE());
const askPhoto = (uid, i = 0) => call('exam-correct', uid, { mode: 'photo', classe: 'Tle', sujetImages: [image(i)], copyImages: [image(i + 500)] });
const message = (uid, i = 0, piece = null) => call('feynman', uid, { action: 'tutor', messages: [{ role: 'eleve', text: `Je ne comprends pas la dérivée ${i}` }], context: { notion: 'Dérivée', matiere: 'Maths' }, ...(piece ? { piece } : {}) });
const voix = (uid, part = 0) => call('feynman', uid, { action: 'tutor_voice', text: 'Bonjour, on reprend la leçon.', part });
const explique = (uid) => call('feynman', uid, { notion: 'Dérivée', reference: 'Pente de la tangente.', classe: 'Terminale D', text: 'La dérivée, c’est la pente de la tangente à la courbe.' });
const edt = (uid) => call('extract-timetable', uid, { fileBase64: png, mimeType: 'image/png', format: 'scolaire' });

await group('Correction : 8 envois en même temps = 1 seule correction payée', async () => {
  start(); answer = COPIE;
  const r = await times(8, (i) => askCopie('awa', i));
  eq('réponses', [ok(r), err(r, 'DAILY_LIMIT')], [1, 7]);
  eq('appels à l’IA', calls, 1);
  eq('reste', r.find((x) => x.status === 200)?.remaining, 0);
});

await group('Sujet : 5 demandes en même temps = 1 seul sujet', async () => {
  start(); answer = SUJET;
  const r = await times(5, (i) => askSujet('awa', { chapitres: [{ titre: `Chapitre ${i}` }] }));
  eq('réponses', [ok(r), err(r, 'DAILY_LIMIT')], [1, 4]);
});

await group('Le lendemain, tout repart vraiment de zéro (sujet puis correction, deux jours de suite)', async () => {
  start(); answer = SUJET;
  eq('jour 1 : sujet', (await askSujet('awa')).status, 200);
  answer = COPIE;
  eq('jour 1 : correction', (await askCopie('awa')).status, 200);
  mock.timers.setTime(DAY1 + DAY); answer = SUJET;
  eq('jour 2 : sujet', (await askSujet('awa')).status, 200);
  answer = COPIE;
  const r = await askCopie('awa', 1);
  eq('jour 2 : correction (refusée à tort par l’ancien code)', [r.status, r.error || ''], [200, '']);
});

await group('Copie illisible : rendue à l’élève, mais 5 lectures payées au plus', async () => {
  start(); answer = FLOUE;
  const r = [];
  for (let i = 0; i < 9; i++) r.push(await askCopie('awa', i));
  eq('réponses', [ok(r), err(r, 'TRIES_LIMIT')], [5, 4]);
  eq('la correction du jour n’est pas perdue', r[0].remaining, 1);
  eq('appels à l’IA', calls, 5);
  start(); answer = FLOUE;
  await askCopie('awa', 0);
  answer = COPIE;
  eq('photo reprise correctement : corrigée', [(await askCopie('awa', 1)).correction?.lisible], [true]);
});

await group('Panne de l’IA : rien n’est décompté', async () => {
  start(); answer = PANNE;
  const r = [];
  for (let i = 0; i < 7; i++) r.push(await askCopie('awa', i), await askSujet('awa', { chapitres: [{ titre: `C${i}` }] }), await explique('awa'), await message('awa', i));
  eq('aucun refus pour limite', err(r, 'DAILY_LIMIT') + err(r, 'TRIES_LIMIT'), 0);
  answer = COPIE;
  eq('la correction marche ensuite', (await askCopie('awa')).status, 200);
  answer = KONE;
  eq('KONE : 30 messages toujours là', (await message('awa')).remaining, 29);
});

await group('Réseau coupé pendant la réponse : la même demande renvoyée n’est pas refusée (2 fois au plus)', async () => {
  start(); answer = SUJET;
  const r = [];
  for (let i = 0; i < 4; i++) r.push((await askSujet('awa')).status);
  eq('sujet', r, [200, 200, 200, 429]);
  eq('un autre sujet reste refusé', (await askSujet('awa', { chapitres: [{ titre: 'Autre' }] })).error, 'DAILY_LIMIT');
  start(); answer = COPIE;
  eq('correction', [(await askCopie('awa', 0, 's1')).status, (await askCopie('awa', 0, 's1')).status, (await askCopie('awa', 0, 's2')).status], [200, 200, 429]);
});

await group('KONE : 45 messages en même temps = 30 au plus', async () => {
  start(); answer = KONE;
  const r = await times(45, (i) => message('awa', i));
  eq('réponses', [ok(r), err(r, 'DAILY_LIMIT')], [30, 15]);
  eq('appels à l’IA', calls, 30);
  eq('compteur de l’élève et de l’appli', [db.data('tutor_usage/awa').count, db.data('tutor_usage/_global').count], [30, 30]);
});

await group('KONE : plafond de toute l’appli respecté, même en même temps', async () => {
  process.env.KONAN_TUTOR_DAILY_BUDGET = '20';
  start(); answer = KONE;
  const r = await times(30, (i) => message(`eleve${i}`, i));
  eq('réponses', [ok(r), err(r, 'TUTOR_BUSY'), calls], [20, 10, 20]);
  delete process.env.KONAN_TUTOR_DAILY_BUDGET;
});

await group('KONE : réponses inutilisables payées, 10 par jour au plus', async () => {
  start(); answer = () => '';
  const r = [];
  for (let i = 0; i < 14; i++) r.push(await message('awa', i));
  eq('réponses', [err(r, 'AI_UNAVAILABLE'), err(r, 'TRIES_LIMIT')], [10, 4]);
});

await group('Voix : les suites (« part ») sont comptées aussi', async () => {
  start(); answer = son;
  const debut = await times(15, () => voix('awa'));
  eq('début de lecture : 10 par jour', [ok(debut), err(debut, 'VOICE_DAILY_LIMIT')], [10, 5]);
  const suite = await times(60, () => voix('awa', 1));
  eq('suites : 30 au plus (avant : sans limite)', [ok(suite), err(suite, 'VOICE_DAILY_LIMIT')], [30, 30]);
});

await group('« J’explique à KONE » : 25 envois en même temps = 10 au plus', async () => {
  start(); answer = VERDICT;
  const r = await times(25, () => explique('awa'));
  eq('réponses', [ok(r), err(r, 'DAILY_LIMIT'), calls], [10, 15, 10]);
  start(); answer = NUL;
  const nul = [];
  for (let i = 0; i < 8; i++) nul.push(await explique('awa'));
  eq('réponses inutilisables : 5 au plus', [err(nul, 'AI_UNAVAILABLE'), err(nul, 'TRIES_LIMIT')], [5, 3]);
});

await group('Emploi du temps : 8 lectures par compte, plafond pour toute l’appli, accueil sans compte limité', async () => {
  const GRILLE = () => 'Lundi 08h00 - 10h00 : Mathématiques';
  start(); answer = GRILLE;
  let r = await times(12, () => edt('awa'));
  eq('un compte', [ok(r), err(r, 'DAY_LIMIT')], [8, 4]);
  eq('message clair', /8 emplois du temps/.test(r.find((x) => x.status === 429)?.message || ''), true);
  start(); answer = GRILLE;
  r = await times(80, () => edt(''));
  eq('sans compte : 60 (40 % de 150)', [ok(r), err(r, 'BUSY')], [60, 20]);
  r = await times(120, (i) => edt(`eleve${i}`));
  eq('avec un compte : encore 90', [ok(r), err(r, 'BUSY')], [90, 30]);
  mock.timers.setTime(DAY1 + DAY);
  eq('le lendemain', (await edt('')).status, 200);
  start(); answer = PANNE;
  for (let i = 0; i < 10; i++) await edt('awa');
  answer = GRILLE;
  eq('panne de Google : aucune lecture perdue', (await edt('awa')).status, 200);
});

await group('Base injoignable : on refuse au lieu de payer sans compter', async () => {
  start(); answer = () => 'Lundi 08h00 - 10h00 : Mathématiques';
  db.runTransaction = async () => { throw new Error('UNAVAILABLE'); };
  const r = [await edt('awa'), await message('awa'), await askCopie('awa'), await explique('awa')];
  eq('réponses', [ok(r), calls], [0, 0]);
});

// --- Plafonds du mois (fondateur, 2026-12-30) ---
const DEC1 = Date.UTC(2026, 11, 1, 10);
const PAYE = { 'subscriptions/pro': { tier: 'pro', endsAt: '2027-06-01T00:00:00.000Z' }, 'subscriptions/plus': { tier: 'plus', endsAt: '2027-06-01T00:00:00.000Z' } };
const avecPaiement = async (fn) => { process.env.KONAN_PAYMENTS = 'on'; try { await fn(); } finally { process.env.KONAN_PAYMENTS = ''; } };
const statut = (uid) => call('feynman', uid, { action: 'tutor_status' });

await group('KONE par mois : Pro 150 messages, puis plus rien jusqu’au 1er', () => avecPaiement(async () => {
  start(PAYE, DEC1); answer = KONE;
  for (let j = 0; j < 4; j++) { mock.timers.setTime(DEC1 + j * DAY); eq(`jour ${j + 1}`, ok(await times(30, (i) => message('pro', i))), 30); }
  mock.timers.setTime(DEC1 + 10 * DAY);
  const r = await times(27, (i) => message('pro', i));
  eq('reste 3 messages du mois : c’est ce qui est affiché', [Math.min(...r.map((x) => x.remaining)), Math.min(...r.map((x) => x.monthRemaining))], [3, 3]);
  eq('au lendemain aussi (pas 30)', [(mock.timers.setTime(DEC1 + 11 * DAY), await statut('pro'))].map((s) => [s.remaining, s.monthRemaining, s.limit])[0], [3, 3, 30]);
  const fin = await times(10, (i) => message('pro', i));
  eq('10 envois en même temps : 3 passent', [ok(fin), err(fin, 'MONTH_LIMIT')], [3, 7]);
  mock.timers.setTime(DEC1 + 30 * DAY);
  eq('31 décembre : encore refusé', [(await message('pro')).error, calls], ['MONTH_LIMIT', 150]);
  mock.timers.setTime(DEC1 + 31 * DAY);
  const jan = await message('pro');
  eq('1er janvier : tout est revenu', [jan.status, jan.remaining, jan.monthRemaining], [200, 29, 149]);
}));

await group('Voix par mois : Pro 30, suites comprises ; une panne n’en mange pas', () => avecPaiement(async () => {
  start(PAYE, DEC1); answer = son;
  for (let j = 0; j < 3; j++) { mock.timers.setTime(DEC1 + j * DAY); await times(10, () => voix('pro')); }
  mock.timers.setTime(DEC1 + 3 * DAY);
  const r = await voix('pro');
  eq('quatrième jour', [r.error, r.voiceRemaining, r.voiceMonthRemaining], ['VOICE_MONTH_LIMIT', 0, 0]);
  start(PAYE, DEC1); answer = PANNE;
  await times(8, () => voix('pro')); await times(8, (i) => message('pro', i));
  const s = await statut('pro');
  eq('après une panne', [s.voiceMonthRemaining, s.monthRemaining, s.voiceRemaining, s.remaining], [30, 150, 10, 30]);
}));

await group('Plus : 300 messages par mois, et les 100 du jour tiennent toujours', () => avecPaiement(async () => {
  start(PAYE, DEC1); answer = KONE;
  for (let j = 0; j < 3; j++) { mock.timers.setTime(DEC1 + j * DAY); eq(`jour ${j + 1}`, ok(await times(110, (i) => message('plus', i))), 100); }
  mock.timers.setTime(DEC1 + 3 * DAY);
  eq('quatrième jour', (await message('plus')).error, 'MONTH_LIMIT');
}));

await group('Devoirs par mois : Pro 8 sujets et 8 corrections, Plus 12 et 12', () => avecPaiement(async () => {
  start(PAYE, DEC1);
  const jours = { pro: [], plus: [] };
  for (let j = 0; j < 14; j++) {
    mock.timers.setTime(DEC1 + j * DAY);
    for (const u of ['pro', 'plus']) {
      answer = SUJET; const s = await askSujet(u, { chapitres: [{ titre: `C${j}` }] });
      answer = COPIE; const c = await askCopie(u, j);
      jours[u].push([s, c]);
    }
  }
  const bilan = (u, k) => [ok(jours[u].map((x) => x[k])), err(jours[u].map((x) => x[k]), 'MONTH_LIMIT')];
  eq('Pro', [bilan('pro', 0), bilan('pro', 1)], [[8, 6], [8, 6]]);
  eq('Plus', [bilan('plus', 0), bilan('plus', 1)], [[12, 2], [12, 2]]);
  mock.timers.setTime(DEC1 + 14 * DAY); answer = FLOUE;
  await askPhoto('plus');
  eq('un devoir en photo ne remet pas le mois à zéro', db.data('exam_usage/plus').mois?.sujet, 12);
  mock.timers.setTime(DEC1 + 31 * DAY); answer = SUJET;
  eq('1er janvier', [(await askSujet('pro')).status, (await askSujet('plus')).status], [200, 200]);
}));

await group('Devoirs du professeur en photo : Plus 3 par jour et 12 par mois, Pro refusé', () => avecPaiement(async () => {
  start(PAYE, DEC1); answer = DEVOIR;
  eq('Pro', (await askPhoto('pro')).error, 'PLUS_REQUIRED');
  const jour = async (j, n) => { mock.timers.setTime(DEC1 + j * DAY); const r = []; for (let i = 0; i < n; i++) r.push(await askPhoto('plus', j * 10 + i)); return r; };
  const un = await jour(0, 4);
  eq('jour 1', [ok(un), un[3].error, un.map((x) => x.remaining)], [3, 'DAILY_LIMIT', [2, 1, 0, 0]]);
  await jour(1, 3); await jour(2, 3); await jour(3, 1);
  const cinq = await jour(4, 1);
  eq('reste 1 ce mois-ci : affiché 1, pas 2', [cinq[0].status, cinq[0].remaining], [200, 1]);
  answer = FLOUE; const flou = await askPhoto('plus', 90);
  eq('photo illisible : rendue', [flou.status, flou.remaining], [200, 1]);
  answer = PANNE; await askPhoto('plus', 91);
  answer = DEVOIR; const fin = await times(5, (i) => askPhoto('plus', 92 + i));
  eq('5 envois en même temps : 1 passe', [ok(fin), err(fin, 'MONTH_LIMIT')], [1, 4]);
  mock.timers.setTime(DEC1 + 31 * DAY);
  const jan = await askPhoto('plus', 99);
  eq('1er janvier', [jan.status, jan.remaining], [200, 2]);
}));

// --- KONAN Famille : une réserve commune pour 4 élèves (fondateur, 2026-12-31) ---
const FAM = ['f1', 'f2', 'f3', 'f4'];
const FAMILLE = { ...PAYE, ...Object.fromEntries(FAM.map((u) => [`subscriptions/${u}`, { tier: 'free', endsAt: null, famille: { id: 'f1', endsAt: '2027-06-01T00:00:00.000Z' } }])) };
const reserve = () => db.data('family_usage/f1')?.mois || {};

await group('Famille : 20 sujets à partager, 12 au plus par élève', () => avecPaiement(async () => {
  start(FAMILLE, DEC1); answer = SUJET;
  const r = { f1: [], f2: [], f3: [] };
  for (let j = 0; j < 14; j++) { mock.timers.setTime(DEC1 + j * DAY); r.f1.push(await askSujet('f1', { chapitres: [{ titre: `C${j}` }] })); }
  eq('un élève seul garde ses 12', [ok(r.f1), r.f1[13].error, reserve().sujet], [12, 'MONTH_LIMIT', 12]);
  for (let j = 14; j < 20; j++) { mock.timers.setTime(DEC1 + j * DAY); r.f2.push(await askSujet('f2')); r.f3.push(await askSujet('f3')); }
  // Un sujet = 2 appels à l'IA (l'écrire, puis le vérifier) : 40 pour 20 sujets, aucun pour les refusés
  eq('puis 8 pour les autres', [ok(r.f2), ok(r.f3), r.f2[4].error, reserve().sujet, calls], [4, 4, 'FAMILY_LIMIT', 20, 40]);
  eq('un abonné Plus à côté n’est pas touché', (await askSujet('plus')).status, 200);
  mock.timers.setTime(DEC1 + 31 * DAY);
  eq('1er janvier', [(await askSujet('f2')).status, reserve().sujet], [200, 1]);
}));

await group('Famille : demande renvoyée gratuite, photo illisible et panne rendues à la réserve', () => avecPaiement(async () => {
  start(FAMILLE, DEC1); answer = SUJET;
  eq('deux frères, même sujet : deux', [(await askSujet('f1')).status, (await askSujet('f2')).status, reserve().sujet], [200, 200, 2]);
  eq('renvoyée : rien de plus', [(await askSujet('f1')).status, reserve().sujet], [200, 2]);
  answer = FLOUE; await askCopie('f1', 0); eq('copie illisible', reserve().correction, 0);
  answer = PANNE; await askCopie('f1', 1); await message('f1'); await explique('f1');
  eq('panne', [reserve().correction, reserve().count, reserve().feynman], [0, 0, 0]);
  answer = DEVOIR; eq('devoir du professeur en photo : ouvert, et compté', [(await askPhoto('f1')).status, reserve().photoCorrection], [200, 1]);
  answer = VERDICT; eq('explication à KONE', [(await explique('f3')).status, reserve().feynman], [200, 1]);
}));

await group('Famille : 600 messages et 120 voix à partager, même envoyés en même temps', () => avecPaiement(async () => {
  start({ ...FAMILLE, 'family_usage/f1': { date: '2026-12-01', mois: { id: '2026-12', count: 590, voice: 119 } } }, DEC1); answer = KONE;
  eq('affiché avant : 10, pas 100', await statut('f2').then((s) => [s.remaining, s.monthRemaining, s.voiceRemaining, s.plus]), [10, 10, 1, true]);
  const r = await Promise.all(FAM.map((u) => times(5, (i) => message(u, i)))).then((x) => x.flat());
  eq('20 envois : 10 passent', [ok(r), err(r, 'FAMILY_LIMIT'), calls, reserve().count], [10, 10, 10, 600]);
  answer = son; const v = await times(4, (i) => voix(FAM[i]));
  eq('voix : 1 passe', [ok(v), err(v, 'VOICE_MONTH_LIMIT')], [1, 3]);
  start({ ...FAMILLE, 'family_usage/f1': { date: '2026-12-01', mois: { id: '2026-12', feynman: 120 } } }, DEC1); answer = VERDICT;
  eq('explications épuisées', (await explique('f1')).error, 'FAMILY_LIMIT');
}));

await group('Famille finie : plus aucun accès payé', () => avecPaiement(async () => {
  start(FAMILLE, Date.UTC(2027, 5, 2, 10)); answer = KONE;
  eq('réponses', [(await message('f1')).error, (await askSujet('f2')).error, (await explique('f3')).error, calls], ['PAID_PRO_REQUIRED', 'PRO_REQUIRED', 'PRO_REQUIRED', 0]);
}));

await group('Réponse perdue à minuit : le mois est rendu quand même', async () => {
  start({}, Date.UTC(2026, 11, 5, 23, 59, 59));
  answer = () => { mock.timers.setTime(Date.UTC(2026, 11, 6, 0, 0, 1)); return PANNE(); };
  await message('awa');
  eq('mois', db.data('tutor_usage/awa').mois?.count, 0);
});

await group('Compte administrateur : compté, jamais refusé', async () => {
  start(); answer = COPIE;
  const r = await times(12, (i) => askCopie('admin', i));
  eq('corrections', [ok(r), db.data('exam_usage/admin').mois?.correction], [12, 12]);
});

console.log(bad ? `${bad} ÉCHEC(S) sur ${checks} contrôles` : `TOUT OK (${checks} contrôles)`);
process.exitCode = bad ? 1 : 0;
