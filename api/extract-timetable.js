/**
 * KONAN AI - Lecture d'un emploi du temps (photo ou PDF) par Gemini, CÔTÉ SERVEUR.
 * Endpoint : POST /api/extract-timetable   corps JSON : { fileBase64, mimeType, format }
 *
 * La clé Gemini reste secrète : elle n'existe que dans la variable serveur GEMINI_API_KEY
 * (Vercel > Settings > Environment Variables, ou .env local). Elle n'est jamais envoyée au navigateur.
 *
 * Protections contre l'usage abusif de la clé :
 * - consigne (prompt) fixée par le serveur : impossible de s'en servir pour autre chose ;
 * - appels acceptés seulement depuis le site lui-même (en-tête Origin) ;
 * - types de fichiers et taille limités ;
 * - nombre d'appels limité par adresse IP (au mieux, par instance du serveur) ;
 * - 8 lectures par jour et par compte, et un plafond par jour pour toute l'appli (2026-12-30). À l'accueil, l'élève n'a
 *   pas encore de compte : ces lectures ont leur propre plafond, plus bas. Plafond atteint : le téléphone lit lui-même.
 */

import { loadLocalEnvIfPresent } from './_env.js';
import { normalizeMime, stripDataUrlPrefix } from './_timetablePrompt.js';
import { extractTimetable } from './_timetableExtract.js';
import { realDocumentType } from './_fileCheck.js';
import { sanitizeDiagnosticInput, writeBurnoutDiagnostic } from './_burnoutDiagnostic.js';
import { isAdminPayload, verifyFirebaseIdToken } from './_firebaseToken.js';
import { getDb } from './_examCommon.js';
import { giveBack, takeUsage } from './_aiUsage.js';

// ~3 Mo de fichier (en base64). Au-delà, Vercel refuse de toute façon les corps de plus de 4,5 Mo.
const MAX_BASE64_CHARS = 4_200_000;
const RATE_LIMIT = 8; // appels
const RATE_WINDOW_MS = 10 * 60 * 1000; // par tranche de 10 minutes
const recentCalls = new Map();
export const READINGS_PER_STUDENT = 8; // par jour
/** Lectures par jour pour toute l'appli (réglable sur Vercel : KONAN_EDT_DAILY_BUDGET), dont 40 % au plus sans compte. */
export const readingsBudget = (env = process.env) => {
  const n = Number.parseInt(String(env.KONAN_EDT_DAILY_BUDGET || ''), 10);
  return Number.isFinite(n) && n >= 0 ? n : 150;
};
const DIAGNOSTICS_PER_DAY = 300;

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(data));
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body);
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BASE64_CHARS + 10_000) throw Object.assign(new Error('too_large'), { code: 413 });
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
}

function clientIp(req) {
  const fwd = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return fwd || req.socket?.remoteAddress || 'inconnu';
}

function isRateLimited(ip) {
  const now = Date.now();
  const calls = (recentCalls.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (calls.length >= RATE_LIMIT) {
    recentCalls.set(ip, calls);
    return true;
  }
  calls.push(now);
  recentCalls.set(ip, calls);
  if (recentCalls.size > 5000) recentCalls.clear(); // garde-fou mémoire
  return false;
}

/** Appel accepté seulement depuis le site lui-même (ou en développement local). */
function isAllowedOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true; // même origine sans en-tête (anciens navigateurs) : la limite d'appels s'applique
  try {
    const o = new URL(origin);
    const host = String(req.headers['x-forwarded-host'] || req.headers.host || '');
    return o.host === host || o.hostname === 'localhost' || o.hostname === '127.0.0.1';
  } catch {
    return false;
  }
}

/** Compte de l'élève s'il est connecté ; { uid: '' } à l'accueil, avant l'inscription. */
async function studentOf(req) {
  const auth = String(req.headers.authorization || '');
  if (!auth.startsWith('Bearer ')) return { uid: '', admin: false };
  try {
    const payload = await verifyFirebaseIdToken(auth.slice(7).trim());
    return { uid: payload.sub, admin: isAdminPayload(payload) };
  } catch {
    return { uid: '', admin: false };
  }
}

/** Prend une lecture (compte + toute l'appli) avant d'appeler l'IA : { refund } ou { refused }. */
async function takeReading(req) {
  const { uid, admin } = await studentOf(req);
  const budget = readingsBudget();
  const db = await getDb();
  const col = db.collection('ai_usage');
  const all = { ref: col.doc('_global'), add: uid ? { edt: 1 } : { edt: 1, edtSansCompte: 1 }, max: { edt: budget, edtSansCompte: Math.ceil(budget * 0.4) } };
  const mine = { ref: col.doc(uid || '_'), add: { edt: 1 }, max: admin ? {} : { edt: READINGS_PER_STUDENT }, info: { userId: uid } };
  const out = await takeUsage(db, uid ? [mine, all] : [all]);
  return out.ok ? { refund: () => giveBack(db, out) } : { refused: uid && out.index === 0 ? 'DAY_LIMIT' : 'BUSY' };
}

const takeDiagnostic = async () => {
  const db = await getDb();
  return (await takeUsage(db, [{ ref: db.collection('ai_usage').doc('_global'), add: { diagnostic: 1 }, max: { diagnostic: DIAGNOSTICS_PER_DAY } }])).ok;
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { error: 'METHOD_NOT_ALLOWED', message: 'Utilisez POST.' });
  }
  if (!isAllowedOrigin(req)) {
    return sendJson(res, 403, { error: 'FORBIDDEN_ORIGIN', message: 'Appel non autorisé.' });
  }

  loadLocalEnvIfPresent();
  const apiKey = String(process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    return sendJson(res, 503, {
      error: 'GEMINI_NOT_CONFIGURED',
      message: "La lecture automatique d'emploi du temps n'est pas configurée sur le serveur.",
    });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    if (err && err.code === 413) {
      return sendJson(res, 413, { error: 'FILE_TOO_LARGE', message: 'Fichier trop lourd (3 Mo maximum).' });
    }
    return sendJson(res, 400, { error: 'BAD_REQUEST', message: 'Requête invalide.' });
  }

  // Accueil anti-burnout : diagnostic du verdict (ici pour ne pas dépasser le nombre de fonctions Vercel)
  if (body?.action === 'burnout-diagnostic') {
    if (isRateLimited(`diag:${clientIp(req)}`)) {
      return sendJson(res, 429, { error: 'RATE_LIMITED', message: 'Trop de demandes. Réessaie dans quelques minutes.' });
    }
    const facts = sanitizeDiagnosticInput(body.facts);
    if (!facts) return sendJson(res, 400, { error: 'BAD_REQUEST', message: 'Requête invalide.' });
    // Plafond atteint ou compteur injoignable : l'appli garde ses propres phrases
    const result = (await takeDiagnostic().catch(() => false)) ? await writeBurnoutDiagnostic(facts, { apiKey }) : { causes: null };
    return result.causes
      ? sendJson(res, 200, { causes: result.causes })
      : sendJson(res, 503, { error: 'DIAGNOSTIC_UNAVAILABLE', message: 'Diagnostic indisponible.' });
  }

  if (isRateLimited(clientIp(req))) {
    return sendJson(res, 429, {
      error: 'RATE_LIMITED',
      message: 'Trop de lectures en peu de temps. Réessaie dans quelques minutes.',
    });
  }

  const fileBase64 = typeof body?.fileBase64 === 'string' ? body.fileBase64 : '';
  const format = ['lmd', 'tpcm', 'scolaire'].includes(body?.format) ? body.format : undefined;
  const data = stripDataUrlPrefix(fileBase64);
  if (!data || !/^[A-Za-z0-9+/=\s]+$/.test(data.slice(0, 2000))) {
    return sendJson(res, 400, { error: 'BAD_FILE', message: 'Fichier manquant ou illisible.' });
  }
  if (data.length > MAX_BASE64_CHARS) {
    return sendJson(res, 413, { error: 'FILE_TOO_LARGE', message: 'Fichier trop lourd (3 Mo maximum).' });
  }
  // Type RÉEL lu dans le contenu (PDF ou image) : un autre fichier renommé est refusé
  const realType = realDocumentType(data);
  if (!realType) {
    return sendJson(res, 400, { error: 'BAD_FILE', message: 'Envoie une photo ou un PDF de ton emploi du temps.' });
  }
  const declared = normalizeMime(fileBase64, typeof body?.mimeType === 'string' ? body.mimeType : '');
  const mimeType = declared === realType ? declared : realType;

  // Compteurs injoignables : on refuse, le téléphone lit lui-même
  const taken = await takeReading(req).catch((e) => {
    console.warn('[extract-timetable] compteur injoignable :', String(e?.message || e).slice(0, 120));
    return { refused: 'BUSY' };
  });
  if (taken.refused) {
    return sendJson(res, 429, {
      error: taken.refused,
      message: taken.refused === 'DAY_LIMIT'
        ? `Tu as déjà fait lire ${READINGS_PER_STUDENT} emplois du temps aujourd’hui. Écris tes cours à la main, ou reviens demain.`
        : 'KONAN a déjà lu beaucoup d’emplois du temps aujourd’hui. Écris tes cours à la main, ou reviens demain.',
    });
  }

  // Classe de l'élève (ex. « 2nde C ») : sert à choisir la bonne grille quand le document en contient plusieurs
  const classHint = typeof body?.classHint === 'string' ? body.classHint.slice(0, 40) : '';
  let answered = false;
  const result = await extractTimetable({ apiKey, data, mimeType, format, classHint, onAnswer: () => { answered = true; } });
  if (!result?.text && !answered) await taken.refund(); // panne de Google : rien n'a été payé, rien n'est décompté
  if (result && result.text) {
    return sendJson(res, 200, {
      text: result.text,
      model: result.model,
      classes: result.classes,
      chosenClass: result.chosenClass,
      warnings: result.warnings,
    });
  }
  return sendJson(res, 502, {
    error: 'EXTRACTION_FAILED',
    message: "L'IA n'a pas pu lire ce document. Vérifiez qu'il est net et lisible, ou saisissez vos cours à la main.",
  });
}
