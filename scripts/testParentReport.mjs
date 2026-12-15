// Test du bilan de la semaine aux parents (api/_parentReport.js) : fausse base en mémoire, faux envoi d'e-mails.
// `--html <fichier>` : écrit l'e-mail du dimanche (exemple) dans ce fichier pour le regarder.
import { writeFileSync } from 'node:fs';
import * as r from '../api/_parentReport.js';
import { maskEmail, cleanEmail } from '../api/_mail.js';

const store = new Map();
const clone = (x) => (x === undefined ? undefined : JSON.parse(JSON.stringify(x)));
const getPath = (o, path) => path.split('.').reduce((v, k) => (v == null ? undefined : v[k]), o);
const snapOf = (col, id) => {
  const d = store.get(`${col}/${id}`);
  return { id, exists: d !== undefined, data: () => clone(d), get: (k) => clone(getPath(d || {}, k)), ref: refOf(col, id) };
};
function refOf(col, id) {
  return {
    id,
    get: async () => snapOf(col, id),
    set: async (data) => { store.set(`${col}/${id}`, clone(data)); },
    update: async (data) => {
      const d = store.get(`${col}/${id}`);
      if (!d) throw new Error('NOT_FOUND');
      for (const [k, v] of Object.entries(data)) {
        const parts = k.split('.');
        let o = d;
        for (const p of parts.slice(0, -1)) o = o[p] = o[p] || {};
        o[parts.at(-1)] = clone(v);
      }
    },
  };
}
const query = (col, filters, n = 1000) => ({
  where: (f, op, v) => query(col, [...filters, [f, op, v]], n),
  limit: (k) => query(col, filters, k),
  get: async () => {
    const docs = [...store.keys()].filter((k) => k.startsWith(`${col}/`)).map((k) => snapOf(col, k.slice(col.length + 1)))
      .filter((s) => filters.every(([f, op, v]) => {
        const x = getPath(s.data(), f);
        return op === '==' ? x === v : op === '<=' ? typeof x === 'number' && x <= v : false;
      })).slice(0, n);
    return { docs, empty: !docs.length, size: docs.length };
  },
});
const db = {
  collection: (col) => ({ doc: (id) => refOf(col, id), where: (f, op, v) => query(col, [[f, op, v]]) }),
  runTransaction: async (fn) => fn({ get: (ref) => ref.get(), set: (ref, data) => ref.set(data), update: (ref, data) => ref.update(data) }),
};

let fail = 0;
const eq = (name, got, want) => { const ok = JSON.stringify(got) === JSON.stringify(want); if (!ok) fail++; console.log(ok ? 'OK  ' : 'FAIL', name, ok ? '' : `${JSON.stringify(got)} ≠ ${JSON.stringify(want)}`); };

const outbox = [];
const send = async (m) => { outbox.push(m); return { sent: true }; };
const down = async () => ({ error: 'MAIL_HTTP_500' });
const notConfigured = async () => ({ error: 'MAIL_NOT_CONFIGURED' });

// Dimanche 13 décembre 2026, 18 h
const sunday18 = Date.UTC(2026, 11, 13, 18);
eq('prochain bilan = dimanche 18 h', new Date(r.nextReportAt(Date.UTC(2026, 11, 9, 10))).toISOString(), '2026-12-13T18:00:00.000Z');
eq('dimanche 18 h passé → dimanche suivant', new Date(r.nextReportAt(sunday18)).toISOString(), '2026-12-20T18:00:00.000Z');
eq('e-mail nettoyé', [cleanEmail(' Maman.Kone@Gmail.com '), cleanEmail('pas-un-mail'), cleanEmail('a@b..com')], ['maman.kone@gmail.com', '', '']);
eq('e-mail masqué', maskEmail('maman.kone@gmail.com'), 'm•••@gmail.com');
eq('matières lisibles', ['maths', 'physique_chimie:Physique', 'histoire_geo', 'droit_penal'].map(r.subjectLabel), ['Mathématiques', 'Physique', 'Histoire-Géographie', 'Droit penal']);

// Invitation
const now = Date.UTC(2026, 11, 10, 17);
eq('adresse invalide refusée', await r.inviteParentByEmail(db, 'A', 'nope', { name: 'Awa Koné', send }), { error: 'BAD_EMAIL' });
eq('service e-mail pas prêt : dit clairement', await r.inviteParentByEmail(db, 'A', 'maman@gmail.com', { name: 'Awa Koné', send: notConfigured, nowMs: now }), { error: 'MAIL_NOT_CONFIGURED' });
eq('invitation non partie : pas affichée « envoyée »', r.reportPublicState(store.get('parent_share/A')), null);
const inv = await r.inviteParentByEmail(db, 'A', 'Maman@Gmail.com', { name: 'Awa Koné', origin: 'https://app.konan.test', send, nowMs: now });
eq('invitation envoyée', inv.report, { email: 'm•••@gmail.com', status: 'pending', invitedAt: now });
const invite = outbox.at(-1);
const token = store.get('parent_share/A').report.token;
eq('invitation : bon destinataire et lien d’accord', [invite.to, invite.text.includes(`https://app.konan.test/bilan-parent/${token}`)], ['maman@gmail.com', true]);
eq('invitation : jamais les notes', /note|moyenne|\/20/i.test(invite.text.replace('Ses notes et ses messages restent privés', '')), false);
eq('espace parent créé avec le lien d’encouragement', Boolean(store.get('parent_share/A').shareToken), true);
eq('pas de bilan avant l’accord', store.get('parent_share/A').report.nextAt, null);
await r.inviteParentByEmail(db, 'A', 'maman@gmail.com', { send, nowMs: now + 1 });
eq('limite 3 invitations / jour', await r.inviteParentByEmail(db, 'A', 'maman@gmail.com', { send, nowMs: now + 2 }), { error: 'DAY_LIMIT' });

// Le parent
eq('page parent', await r.reportView(db, token), { firstName: 'Awa', status: 'pending' });
eq('jeton inconnu', await r.reportView(db, 'x'.repeat(24)), { error: 'NOT_FOUND' });
const ok = await r.reportDecide(db, token, true, now);
eq('le parent accepte → dimanche 18 h', [ok.status, new Date(ok.nextAt).toISOString()], ['confirmed', '2026-12-13T18:00:00.000Z']);
eq('élève : « reçoit ton bilan »', r.reportPublicState(store.get('parent_share/A')).status, 'confirmed');

// Le dimanche
store.set('parent_share/A', {
  ...store.get('parent_share/A'),
  lessonsByDay: { '2026-12-05': 9, '2026-12-08': 4, '2026-12-09': 6, '2026-12-11': 5, '2026-12-13': 3 },
  stats: { day: '2026-12-13', streak: 6, litToday: true, activeDays7: 5, subjects7: ['maths', 'physique_chimie:Physique', 'svt'], at: sunday18 - 3600_000 },
});
outbox.length = 0;
eq('rien avant l’heure', (await r.runWeeklyReports(db, { nowMs: sunday18 - 60_000, send })).due, 0);
const run = await r.runWeeklyReports(db, { nowMs: sunday18, send });
eq('bilan envoyé le dimanche', [run.sent, outbox.length], [1, 1]);
const mail = outbox[0];
eq('bilan : efforts de la semaine seulement', [mail.text.includes('5 jours de travail sur 7'), mail.text.includes('18 mini-leçons'), mail.text.includes('6 jours d’affilée'), mail.subject.includes('semaine d’Awa'), mail.text.includes('Mathématiques, Physique, SVT')], [true, true, true, true, true]);
eq('bilan : bouton Encourager + lien d’arrêt', [mail.html.includes(`/encourager/${store.get('parent_share/A').shareToken}`), mail.html.includes(`/bilan-parent/${token}?stop=1`)], [true, true]);
eq('prochain : dimanche suivant', new Date(store.get('parent_share/A').report.nextAt).toISOString(), '2026-12-20T18:00:00.000Z');
eq('un seul bilan par semaine', (await r.runWeeklyReports(db, { nowMs: sunday18 + 60_000, send })).due, 0);

// Interrupteurs de l'élève respectés
const quiet = r.weekEfforts({ ...store.get('parent_share/A'), shareLessonsCount: false, shareStreak: false }, sunday18);
eq('leçons et série cachées si l’élève l’a choisi', [quiet.lessons, quiet.streak], [null, 0]);

// Semaine sans travail : pas d'e-mail
store.set('parent_share/B', { firstName: 'Moussa', shareToken: 'b'.repeat(24), report: { email: 'papa@yahoo.fr', status: 'confirmed', token: 'c'.repeat(24), nextAt: sunday18 }, lessonsByDay: { '2026-12-01': 3 }, stats: { at: sunday18 - 10 * 86400_000, activeDays7: 2 } });
outbox.length = 0;
const r2 = await r.runWeeklyReports(db, { nowMs: sunday18, send });
eq('semaine sans travail : rien envoyé', [r2.quiet, outbox.length], [1, 0]);
eq('… rendez-vous dimanche prochain', new Date(store.get('parent_share/B').report.nextAt).toISOString(), '2026-12-20T18:00:00.000Z');

// Service d'e-mail en panne : nouvel essai 1 h plus tard
store.set('parent_share/B', { ...store.get('parent_share/B'), lessonsByDay: { '2026-12-19': 2 }, stats: { at: sunday18 + 6 * 86400_000, activeDays7: 1 } });
const sunday2 = sunday18 + 7 * 86400_000;
await r.runWeeklyReports(db, { nowMs: sunday2, send: down });
eq('panne : nouvel essai dans 1 h', store.get('parent_share/B').report.nextAt, sunday2 + 3600_000);
outbox.length = 0;
await r.runWeeklyReports(db, { nowMs: sunday2 + 3600_000, send });
eq('… puis envoyé', outbox.length, 1);

// Arrêt
eq('le parent arrête', (await r.reportDecide(db, token, false, now)).status, 'stopped');
eq('plus de bilan', store.get('parent_share/A').report.nextAt, null);
eq('élève : plus d’invitation affichée', r.reportPublicState(store.get('parent_share/A')), null);
await r.removeParentEmail(db, 'B');
eq('l’élève retire l’adresse', [store.get('parent_share/B').report.status, store.get('parent_share/B').report.email], ['stopped', undefined]);

const htmlArg = process.argv.indexOf('--html');
if (htmlArg > 0) {
  const d = { firstName: 'Awa', isEnabled: true, shareToken: 'a'.repeat(24), report: { token: 'd'.repeat(24) } };
  const m = r.weeklyReportEmail(d, { activeDays: 5, lessons: 23, streak: 12, subjects: ['Mathématiques', 'Physique', 'SVT', 'Français'] }, { base: 'https://konan.example', nowMs: sunday18 });
  writeFileSync(process.argv[htmlArg + 1], m.html);
  console.log('E-mail écrit :', process.argv[htmlArg + 1], '| Objet :', m.subject);
}

console.log(fail ? `${fail} ÉCHEC(S)` : 'TOUT OK');
process.exitCode = fail ? 1 : 0;
