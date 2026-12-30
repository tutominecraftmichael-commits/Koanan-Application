/**
 * Bilan de la semaine envoyé DIRECTEMENT aux parents (fondateur, 2026-12-15) : « ce n'est pas à l'élève de dire
 * à ses parents "voici mes efforts, félicitez-moi" ; KONAN leur envoie un message par semaine, sans les déranger ».
 *
 * - L'élève saisit l'e-mail d'un parent (Profil). KONAN envoie UNE invitation ; rien d'autre n'est envoyé tant que
 *   le parent n'a pas accepté (un clic sur une page, jamais automatiquement à l'ouverture du lien).
 * - Ensuite : un bilan chaque dimanche à 18 h (heure d'Abidjan = UTC), EFFORTS SEULEMENT (jours de travail,
 *   mini-leçons, série, matières travaillées) et un bouton « Encourager ». Jamais les notes ni les messages.
 * - Semaine sans aucun travail : pas d'e-mail (on ne dérange pas les parents pour rien, on n'accuse pas l'élève).
 * - Lien « Ne plus recevoir ce bilan » dans chaque e-mail.
 * Données dans parent_share/{uid}.report (écrit par le serveur seulement). Appelé par /api/league et par le cron.
 */
import { randomBytes } from 'node:crypto';
import { leagueCol } from './_leagueRules.js';
import { firstNameOf } from './_nameRules.js';
import { cleanEmail, maskEmail, sendMail } from './_mail.js';
import { takeOnce, unchanged } from './_once.js';

const col = (db) => leagueCol(db, 'parent_share');
const DAY_MS = 24 * 60 * 60 * 1000;
const WEEK_MS = 7 * DAY_MS;
export const INVITES_PER_DAY = 3;
const REPORTS_PER_RUN = 25;
const newToken = () => randomBytes(18).toString('base64url');
const isToken = (t) => /^[A-Za-z0-9_-]{20,40}$/.test(String(t || ''));
/** « de Moussa », « d’Awa » (élision devant une voyelle ou un h). */
export const deName = (name) => (/^[aeiouyhàâäéèêëîïôöûü]/i.test(String(name || '')) ? `d’${name}` : `de ${name}`);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Prochain dimanche 18 h (UTC = heure d'Abidjan), strictement après `nowMs`. */
export function nextReportAt(nowMs) {
  const d = new Date(nowMs);
  const t = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + ((7 - d.getUTCDay()) % 7), 18);
  return t > nowMs ? t : t + WEEK_MS;
}

/** Adresse de l'appli pour les liens des e-mails : APP_URL, sinon l'origine (contrôlée) d'où l'élève a invité. */
function baseUrl(report) {
  const env = String(process.env.APP_URL || '').trim().replace(/\/+$/, '');
  if (/^https:\/\//.test(env)) return env;
  const o = String(report?.origin || '').replace(/\/+$/, '');
  return /^https?:\/\/[^\s/]+$/.test(o) ? o : 'https://konan-ai.com';
}

/** Ce que l'élève voit de son invitation (adresse masquée). */
export function reportPublicState(d) {
  const r = d?.report;
  if (!r || !r.email || r.status === 'stopped' || r.status === 'unsent') return null;
  return { email: maskEmail(r.email), status: r.status === 'confirmed' ? 'confirmed' : 'pending', invitedAt: r.invitedAt || null };
}

const SUBJECTS = {
  maths: 'Mathématiques', mathematiques: 'Mathématiques', math: 'Mathématiques', physique_chimie: 'Physique-Chimie', pc: 'Physique-Chimie',
  svt: 'SVT', francais: 'Français', anglais: 'Anglais', philosophie: 'Philosophie', philo: 'Philosophie', histoire_geo: 'Histoire-Géographie',
  hg: 'Histoire-Géographie', espagnol: 'Espagnol', allemand: 'Allemand', edhc: 'EDHC', informatique: 'Informatique',
};
/** « physique_chimie:Physique » → « Physique » ; « maths » → « Mathématiques ». */
export function subjectLabel(key) {
  const s = String(key || '').trim();
  if (!s) return '';
  if (s.includes(':')) return s.split(':').pop().trim().slice(0, 40);
  const known = SUBJECTS[s.toLowerCase()];
  if (known) return known;
  const words = s.replace(/[_-]+/g, ' ').trim();
  return (words.charAt(0).toUpperCase() + words.slice(1)).slice(0, 40);
}

function inviteEmail({ firstName, confirmUrl }) {
  const name = esc(firstName);
  const subject = `${firstName} vous invite à suivre ses efforts sur KONAN`;
  const text = [
    'Bonjour,',
    '',
    `${firstName} révise avec KONAN, l'application qui aide les élèves à étudier régulièrement.`,
    `${firstName} aimerait que vous receviez, chaque dimanche, un court bilan de ses efforts de la semaine : jours de travail, leçons terminées, matières travaillées.`,
    'Ses notes et ses messages restent privés. Un seul e-mail par semaine, et seulement si vous acceptez.',
    '',
    `Pour accepter : ${confirmUrl}`,
    '',
    'Si vous ne connaissez pas cet élève, ignorez simplement ce message : vous ne recevrez rien d’autre.',
  ].join('\n');
  const html = layout(`
    <p style="margin:0 0 14px">Bonjour,</p>
    <p style="margin:0 0 14px"><b>${name}</b> révise avec KONAN, l’application qui aide les élèves à étudier régulièrement.</p>
    <p style="margin:0 0 14px">${name} aimerait que vous receviez, <b>chaque dimanche</b>, un court bilan de ses efforts de la semaine : jours de travail, leçons terminées, matières travaillées.</p>
    <p style="margin:0 0 22px;color:#475569">Ses notes et ses messages restent privés. Un seul e-mail par semaine, et seulement si vous acceptez.</p>
    ${button(confirmUrl, 'Oui, je veux recevoir le bilan')}
    <p style="margin:22px 0 0;font-size:13px;color:#64748B">Si vous ne connaissez pas cet élève, ignorez simplement ce message : vous ne recevrez rien d’autre.</p>
  `, 'Invitation');
  return { subject, text, html };
}

function button(url, label) {
  return `<table role="presentation" cellspacing="0" cellpadding="0" style="margin:0 auto"><tr><td style="border-radius:14px;background:#2563EB">
    <a href="${esc(url)}" style="display:inline-block;padding:14px 26px;font-size:16px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:14px">${esc(label)}</a>
  </td></tr></table>`;
}

function layout(inner, kicker, footer = '') {
  return `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#F1F5F9;font-family:Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#0F172A">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#F1F5F9;padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:520px;background:#ffffff;border-radius:20px;overflow:hidden">
<tr><td style="background:#0F172A;padding:18px 24px">
  <span style="font-size:20px;font-weight:800;color:#ffffff;letter-spacing:.5px">KONAN</span>
  <span style="font-size:12px;font-weight:700;color:#93C5FD;text-transform:uppercase;letter-spacing:1px;margin-left:10px">${esc(kicker)}</span>
</td></tr>
<tr><td style="padding:24px;font-size:15px;line-height:1.55">${inner}</td></tr>
${footer ? `<tr><td style="padding:16px 24px 22px;border-top:1px solid #E2E8F0;font-size:12px;line-height:1.5;color:#64748B">${footer}</td></tr>` : ''}
</table></td></tr></table></body></html>`;
}

/** Efforts de la semaine (7 derniers jours) ; null si aucun travail (pas d'e-mail cette semaine). */
export function weekEfforts(d, nowMs) {
  const from = new Date(nowMs - 6 * DAY_MS).toISOString().slice(0, 10);
  const byDay = d.lessonsByDay || {};
  const days = Object.keys(byDay).filter((k) => k >= from);
  const lessons = days.reduce((s, k) => s + (Number(byDay[k]) || 0), 0);
  const stats = d.stats || {};
  const statsFresh = nowMs - (Number(stats.at) || 0) < 36 * 60 * 60 * 1000;
  const activeDays = Math.min(7, Math.max(days.filter((k) => Number(byDay[k]) > 0).length, statsFresh ? Number(stats.activeDays7) || 0 : 0));
  if (lessons <= 0 && activeDays <= 0) return null;
  const subjects = (Array.isArray(stats.subjects7) && nowMs - (Number(stats.at) || 0) < WEEK_MS ? stats.subjects7 : [])
    .map(subjectLabel).filter(Boolean);
  const streak = statsFresh && d.shareStreak !== false ? Number(stats.streak) || 0 : 0;
  return { lessons: d.shareLessonsCount !== false ? lessons : null, activeDays, subjects: [...new Set(subjects)].slice(0, 8), streak };
}

function praise(firstName, e) {
  if (e.activeDays >= 5) return `Une semaine remarquable de régularité : ${firstName} a travaillé presque tous les jours.`;
  if (e.activeDays >= 3) return `Une belle semaine de travail pour ${firstName}. La régularité, c’est ce qui fait réussir.`;
  return `Chaque séance compte : ${firstName} a avancé cette semaine. Un mot de votre part peut l’aider à continuer.`;
}

/** E-mail du dimanche. */
export function weeklyReportEmail(d, e, { base, nowMs }) {
  const first = d.firstName || 'Votre enfant';
  const name = esc(first);
  const encourageUrl = d.isEnabled !== false && isToken(d.shareToken) ? `${base}/encourager/${d.shareToken}` : '';
  const stopUrl = `${base}/bilan-parent/${d.report.token}?stop=1`;
  const fmt = (ms) => new Date(ms).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', timeZone: 'UTC' });
  const period = `du ${fmt(nowMs - 6 * DAY_MS)} au ${fmt(nowMs)}`;
  const tiles = [
    [String(e.activeDays), `jour${e.activeDays > 1 ? 's' : ''} de travail sur 7`, '📅'],
    ...(e.lessons !== null ? [[`${e.lessons}`, `mini-leçon${e.lessons > 1 ? 's' : ''} terminée${e.lessons > 1 ? 's' : ''}`, '📘']] : []),
    ...(e.streak > 1 ? [[String(e.streak), 'jours d’affilée', '🔥']] : []),
  ];
  const tileHtml = tiles.map(([big, small, icon]) => `<td align="center" valign="top" width="${Math.floor(100 / tiles.length)}%" style="padding:6px"><div style="background:#EFF6FF;border-radius:16px;padding:14px 8px">
    <div style="font-size:20px">${icon}</div><div style="font-size:26px;font-weight:800;color:#0F172A">${esc(big)}</div>
    <div style="font-size:12px;color:#475569">${esc(small)}</div></div></td>`).join('');
  const subjectsLine = e.subjects.length ? `<p style="margin:18px 0 0"><b>Matières travaillées :</b> ${esc(e.subjects.join(', '))}.</p>` : '';
  const subject = `${e.activeDays >= 5 ? '🔥' : '📘'} Le bilan de la semaine ${deName(first)} sur KONAN`;
  const text = [
    'Bonjour,',
    '',
    `Voici les efforts ${deName(first)} cette semaine (${period}) :`,
    ...tiles.map(([big, small]) => `- ${big} ${small}`),
    ...(e.subjects.length ? [`- Matières travaillées : ${e.subjects.join(', ')}`] : []),
    '',
    praise(first, e),
    ...(encourageUrl ? ['', `Envoyer un encouragement à ${first} (un clic, sans compte) : ${encourageUrl}`] : []),
    '',
    `Ses notes et ses messages restent privés. Ne plus recevoir ce bilan : ${stopUrl}`,
  ].join('\n');
  const html = layout(`
    <p style="margin:0 0 6px">Bonjour,</p>
    <p style="margin:0 0 16px">Voici les efforts ${/^d’/.test(deName(first)) ? 'd’' : 'de '}<b>${name}</b> cette semaine <span style="color:#64748B">(${esc(period)})</span>.</p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr>${tileHtml}</tr></table>
    ${subjectsLine}
    <p style="margin:18px 0 0;padding:14px 16px;background:#ECFDF5;border-radius:14px;color:#065F46;font-weight:600">${esc(praise(first, e))}</p>
    ${encourageUrl ? `<p style="margin:22px 0 14px;text-align:center">Un petit mot de votre part compte beaucoup.</p>${button(encourageUrl, `💛 Encourager ${first}`)}
      <p style="margin:10px 0 0;text-align:center;font-size:12px;color:#64748B">Un clic, sans compte. ${name} le reçoit tout de suite sur KONAN.</p>` : ''}
  `, 'Bilan de la semaine', `Vous recevez ce bilan chaque dimanche parce que ${name} vous a invité(e) et que vous avez accepté.
    Ses notes et ses messages restent privés.<br><a href="${esc(stopUrl)}" style="color:#64748B">Ne plus recevoir ce bilan</a>`);
  return { subject, text, html, stopUrl };
}

/** L'élève saisit (ou change) l'e-mail d'un parent : une invitation part (au plus 3 par jour). */
export async function inviteParentByEmail(db, uid, rawEmail, { name, origin, nowMs = Date.now(), send = sendMail } = {}) {
  const email = cleanEmail(rawEmail);
  if (!email) return { error: 'BAD_EMAIL' };
  const ref = col(db).doc(uid);
  const day = new Date(nowMs).toISOString().slice(0, 10);
  const prep = await db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const cur = snap.exists ? snap.data() : {};
    const prev = cur.report || {};
    const used = prev.inviteDay === day ? Number(prev.invites) || 0 : 0;
    if (used >= INVITES_PER_DAY) return { error: 'DAY_LIMIT' };
    if (prev.email === email && prev.status === 'confirmed') return { already: true, report: prev, firstName: cur.firstName };
    const report = {
      email, status: 'pending', token: isToken(prev.token) && prev.email === email ? prev.token : newToken(),
      invitedAt: nowMs, inviteDay: day, invites: used + 1, origin: String(origin || prev.origin || '').slice(0, 120),
      nextAt: null,
    };
    const firstName = firstNameOf(name || cur.firstName);
    const base = snap.exists ? {} : { shareToken: newToken(), isEnabled: true, shareStreak: true, shareLessonsCount: true, shareEnergyAlert: false };
    tx.set(ref, { ...cur, ...base, firstName, report, updatedAt: new Date(nowMs).toISOString() });
    return { report, firstName };
  });
  if (prep.error) return prep;
  if (prep.already) return { report: reportPublicState({ report: prep.report }) };
  const confirmUrl = `${baseUrl(prep.report)}/bilan-parent/${prep.report.token}`;
  const mail = inviteEmail({ firstName: prep.firstName || 'Votre enfant', confirmUrl });
  const sent = await send({ to: email, ...mail, unsubscribeUrl: `${confirmUrl}?stop=1` });
  if (sent.error) {
    // Invitation pas partie : rien n'est gardé comme « envoyé »
    await ref.update({ report: { ...prep.report, status: 'unsent' } }).catch(() => {});
    return { error: sent.error === 'MAIL_NOT_CONFIGURED' ? 'MAIL_NOT_CONFIGURED' : 'MAIL_FAILED' };
  }
  return { report: reportPublicState({ report: prep.report }) };
}

/** L'élève retire l'e-mail du parent : plus aucun bilan. */
export async function removeParentEmail(db, uid) {
  const ref = col(db).doc(uid);
  const snap = await ref.get();
  if (snap.exists && snap.get('report')) await ref.update({ report: { status: 'stopped', nextAt: null } });
  return { report: null };
}

async function byReportToken(db, token) {
  if (!isToken(token)) return null;
  const q = await col(db).where('report.token', '==', token).limit(1).get();
  return q.empty ? null : q.docs[0];
}

/** Page du parent (sans compte) : prénom et état de l'abonnement au bilan. */
export async function reportView(db, token) {
  const doc = await byReportToken(db, token);
  if (!doc) return { error: 'NOT_FOUND' };
  const d = doc.data();
  return { firstName: d.firstName || 'Votre enfant', status: d.report.status === 'confirmed' ? 'confirmed' : d.report.status === 'stopped' ? 'stopped' : 'pending' };
}

/** Le parent accepte (clic sur la page) ou arrête le bilan. */
export async function reportDecide(db, token, accept, nowMs = Date.now()) {
  const doc = await byReportToken(db, token);
  if (!doc) return { error: 'NOT_FOUND' };
  const d = doc.data();
  const report = accept
    ? { ...d.report, status: 'confirmed', confirmedAt: nowMs, nextAt: nextReportAt(nowMs) }
    : { ...d.report, status: 'stopped', stoppedAt: nowMs, nextAt: null };
  await doc.ref.update({ report });
  return { firstName: d.firstName || 'Votre enfant', status: report.status, nextAt: report.nextAt || null };
}

/** Administrateur : exemple de bilan (ses vrais efforts s'il y en a, sinon un exemple) envoyé à son adresse. */
export async function sendSampleReport(db, uid, toEmail, { origin, nowMs = Date.now(), send = sendMail } = {}) {
  const email = cleanEmail(toEmail);
  if (!email) return { error: 'BAD_EMAIL' };
  const snap = await col(db).doc(uid).get();
  const real = snap.exists ? snap.data() : {};
  const d = { firstName: real.firstName || 'Awa', isEnabled: real.isEnabled, shareToken: real.shareToken, shareStreak: real.shareStreak, shareLessonsCount: real.shareLessonsCount, report: { token: real.report?.token || 'exemple_exemple_exemple_1', origin } };
  const e = weekEfforts(real, nowMs) || { activeDays: 5, lessons: 23, streak: 12, subjects: ['Mathématiques', 'Physique', 'SVT', 'Français'] };
  const mail = weeklyReportEmail(d, e, { base: baseUrl(d.report), nowMs });
  const res = await send({ to: email, subject: `[Exemple] ${mail.subject}`, html: mail.html, text: mail.text });
  return res.error ? { error: res.error === 'MAIL_NOT_CONFIGURED' ? 'MAIL_NOT_CONFIGURED' : 'MAIL_FAILED' } : { sent: true, to: maskEmail(email) };
}

/**
 * Cron (chaque minute) : bilans dus (dimanche 18 h). Au plus 25 par passage. Semaine sans travail : rien
 * n'est envoyé, rendez-vous dimanche prochain.
 */
export async function runWeeklyReports(db, { nowMs = Date.now(), send = sendMail } = {}) {
  const due = await col(db).where('report.nextAt', '<=', nowMs).limit(REPORTS_PER_RUN).get();
  const out = { due: due.size, sent: 0, quiet: 0, failed: 0 };
  for (const doc of due.docs) {
    const d = doc.data();
    const r = d.report || {};
    if (r.status !== 'confirmed' || !cleanEmail(r.email)) {
      await doc.ref.update({ 'report.nextAt': null }).catch(() => {});
      continue;
    }
    const next = nextReportAt(nowMs);
    const e = weekEfforts(d, nowMs);
    if (!e) {
      out.quiet += 1;
      await doc.ref.update({ 'report.nextAt': next }).catch(() => {});
      continue;
    }
    const mail = weeklyReportEmail(d, e, { base: baseUrl(r), nowMs });
    // Marqué d'abord : un passage du cron coupé ou croisé n'envoie jamais deux fois le même bilan
    const mark = { 'report.nextAt': next, 'report.lastSentAt': nowMs, 'report.tries': 0 };
    if (!(await takeOnce(() => doc.ref.update(mark, ...unchanged(doc))).catch(() => false))) continue;
    const res = await send({ to: r.email, subject: mail.subject, html: mail.html, text: mail.text, unsubscribeUrl: mail.stopUrl });
    if (res.error) {
      out.failed += 1;
      // Service d'e-mail en panne : nouvel essai dans 1 h (au plus 6 fois), sinon dimanche prochain
      const tries = (Number(r.tries) || 0) + 1;
      await doc.ref.update({ 'report.nextAt': tries < 6 ? nowMs + 60 * 60 * 1000 : next, 'report.lastSentAt': r.lastSentAt || null, 'report.tries': tries < 6 ? tries : 0 }).catch(() => {});
      continue;
    }
    out.sent += 1;
  }
  return out;
}
