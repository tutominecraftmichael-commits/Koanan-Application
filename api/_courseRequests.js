/**
 * KONAN AI - Demandes de cours (fondateur, 2026-12-28).
 *
 * L'inscription ne propose que les pays et les filières qui ont leurs cours dans KONAN. Celui qui ne trouve pas
 * les siens envoie une demande : pays, classe, cours voulus et, s'il veut être prévenu, un contact.
 *
 * Envoi  : POST /api/account-exists { action: 'course_request', ... } (sans compte : l'élève n'est pas inscrit).
 * Lecture : GET /api/admin-data?view=course_requests (administrateur seulement) ; DELETE avec &id= pour effacer.
 * La collection est fermée aux élèves (firestore.rules, règle par défaut) : seul le serveur la lit et l'écrit.
 */
import { createHash } from 'node:crypto';

export const COURSE_REQUESTS = 'course_requests';
const LIST_LIMIT = 200;

const clean = (v, max) => String(v ?? '')
  // eslint-disable-next-line no-control-regex
  .replace(/[\u0000-\u001f\u007f<>]/g, ' ')
  .replace(/\s+/g, ' ')
  .trim()
  .slice(0, max);

/** Vérifie la demande : { ok, data } ou { ok: false, error }. */
export function cleanCourseRequest(body) {
  const data = {
    country: clean(body?.country, 40),
    level: clean(body?.level, 80),
    courses: clean(body?.courses, 300),
    contact: clean(body?.contact, 80),
  };
  if (data.country.length < 2) return { ok: false, error: 'BAD_COUNTRY' };
  if (data.level.length < 2) return { ok: false, error: 'BAD_LEVEL' };
  if (data.courses.length < 2) return { ok: false, error: 'BAD_COURSES' };
  // Contact facultatif : numéro (8 chiffres ou plus) ou e-mail
  const digits = data.contact.replace(/\D/g, '');
  const isPhone = /^[+\d\s().-]+$/.test(data.contact) && digits.length >= 8 && digits.length <= 15;
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.contact);
  if (data.contact && !isPhone && !isEmail) return { ok: false, error: 'BAD_CONTACT' };
  return { ok: true, data };
}

/** Même demande envoyée deux fois (double appui, réessai) = un seul document. */
export function courseRequestId(d) {
  return createHash('sha256').update([d.country, d.level, d.courses, d.contact].join('|').toLowerCase()).digest('hex').slice(0, 32);
}

async function getDb() {
  const [appMod, fsMod] = await Promise.all([import('firebase-admin/app'), import('firebase-admin/firestore')]);
  let app = appMod.getApps()[0];
  if (!app) {
    const raw = String(process.env.FIREBASE_SERVICE_ACCOUNT_KEY || '').trim();
    if (!raw) throw new Error('MISSING_SERVICE_ACCOUNT_KEY');
    const parsed = raw.startsWith('{') ? JSON.parse(raw) : JSON.parse(Buffer.from(raw, 'base64').toString('utf-8'));
    app = appMod.initializeApp({ credential: appMod.cert(parsed), projectId: parsed.project_id || process.env.VITE_FIREBASE_PROJECT_ID });
  }
  return fsMod.getFirestore(app);
}

export async function saveCourseRequest(data, db) {
  const base = db || (await getDb());
  await base.collection(COURSE_REQUESTS).doc(courseRequestId(data)).set({ ...data, createdAt: new Date().toISOString() });
}

export async function listCourseRequests(db) {
  const snap = await db.collection(COURSE_REQUESTS).orderBy('createdAt', 'desc').limit(LIST_LIMIT).get();
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function deleteCourseRequest(db, id) {
  if (!/^[0-9a-f]{32}$/.test(String(id || ''))) return false;
  await db.collection(COURSE_REQUESTS).doc(id).delete();
  return true;
}
