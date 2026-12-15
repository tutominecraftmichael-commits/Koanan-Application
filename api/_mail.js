/**
 * Envoi d'e-mails (bilan de la semaine aux parents, fondateur 2026-12-15) par le service Brevo (API HTTP).
 * Variables serveur : BREVO_API_KEY (clé secrète), KONAN_MAIL_FROM (adresse d'expéditeur vérifiée chez Brevo),
 * KONAN_MAIL_NAME (nom affiché, « KONAN » par défaut). Sans elles : rien n'est envoyé (MAIL_NOT_CONFIGURED).
 * Le préfixe « _ » empêche Vercel d'en faire une route.
 */
const EMAIL_RE = /^[^\s@<>"',;]{1,64}@[A-Za-z0-9.-]{1,180}\.[A-Za-z]{2,24}$/;

export function cleanEmail(raw) {
  const s = String(raw || '').trim().toLowerCase();
  return s.length <= 254 && EMAIL_RE.test(s) && !s.includes('..') ? s : '';
}

/** « m•••@gmail.com » : montré à l'élève sans afficher toute l'adresse. */
export function maskEmail(email) {
  const [user, domain] = String(email || '').split('@');
  if (!user || !domain) return '';
  return `${user[0]}•••@${domain}`;
}

export function mailConfigured(env = process.env) {
  return Boolean(String(env.BREVO_API_KEY || '').trim() && cleanEmail(env.KONAN_MAIL_FROM));
}

/**
 * Envoie un e-mail. Renvoie { sent: true } ou { error }. `fetchImpl` remplaçable dans les tests.
 */
export async function sendMail({ to, subject, html, text, unsubscribeUrl }, { env = process.env, fetchImpl = fetch } = {}) {
  const apiKey = String(env.BREVO_API_KEY || '').trim();
  const from = cleanEmail(env.KONAN_MAIL_FROM);
  if (!apiKey || !from) return { error: 'MAIL_NOT_CONFIGURED' };
  const dest = cleanEmail(to);
  if (!dest) return { error: 'BAD_EMAIL' };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10_000);
  try {
    const r = await fetchImpl('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': apiKey, 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({
        sender: { email: from, name: String(env.KONAN_MAIL_NAME || 'KONAN').slice(0, 60) },
        to: [{ email: dest }],
        subject: String(subject || '').slice(0, 200),
        htmlContent: html,
        textContent: text,
        ...(unsubscribeUrl ? { headers: { 'List-Unsubscribe': `<${unsubscribeUrl}>` } } : {}),
      }),
      signal: controller.signal,
    });
    if (!r.ok) return { error: `MAIL_HTTP_${r.status}` };
    return { sent: true };
  } catch (e) {
    return { error: `MAIL_FAILED: ${String(e?.message || e).slice(0, 80)}` };
  } finally {
    clearTimeout(timer);
  }
}
