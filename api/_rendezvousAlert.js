/**
 * Notifications des rendez-vous avec KONAN (fondateur, 2026-12-29 : « des emojis d'alerte, un speaker »).
 * Deux au plus par rendez-vous : « avant » (10 min avant l'heure) et « relance » (20 min après, seulement si la séance
 * n'est pas commencée). Le clic ouvre la séance. Des faits (l'heure, le devoir), jamais de menace ni de reproche.
 * Texte écrit ici, sans IA : l'heure et le devoir doivent être justes, et il ne coûte rien.
 * Le préfixe « _ » empêche Vercel d'en faire une route.
 */
import { deOf } from './_tomorrowAlert.js';

export const BEFORE_MINUTES = 10;
export const AFTER_MINUTES = 20;
/** On peut encore commencer jusqu'à 22 h 15 (LAST_CALL dans src/lib/rendezvous.ts). */
const LAST_CALL = 22 * 60 + 15;

const KIND = { devoir: 'Ton devoir', interro: 'Ton interro', examen: 'Ton examen' };

const minutesOf = (hhmm) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3, 5));

/** Ne garde que des données propres (déposées par l'application) ; null si rien d'utilisable. */
export function cleanRendezvous(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const heure = typeof raw.heure === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(raw.heure) ? raw.heure : '';
  if (!heure || !['avant', 'relance'].includes(raw.moment)) return null;
  const d = raw.devoir;
  const matiere = typeof d?.matiere === 'string'
    ? Array.from(d.matiere).filter((ch) => ch.charCodeAt(0) >= 32 && ch !== '<' && ch !== '>').join('').trim().slice(0, 40)
    : '';
  const dansJours = Number(d?.dansJours);
  const devoir = matiere && Object.hasOwn(KIND, d.type) && Number.isInteger(dansJours) && dansJours >= 1 && dansJours <= 7
    ? { matiere, type: d.type, dansJours }
    : null;
  return { moment: raw.moment, heure, ...(devoir ? { devoir } : {}), ...(raw.unique === true ? { unique: true } : {}) };
}

/**
 * Le même rendez-vous une semaine plus tard (élève qui n'a pas rouvert KONAN) : le rappel d'avant seulement, sans le
 * devoir (passé). Pas de relance, et rien pour un rendez-vous ajouté exprès pour un devoir.
 */
export function nextWeekRendezvous(raw) {
  const r = cleanRendezvous(raw);
  return r && r.moment === 'avant' && !r.unique ? { moment: 'avant', heure: r.heure } : null;
}

/** « 18 h 30 », « 16 h » (espaces insécables). */
export function hourText(hhmm) {
  const m = minutesOf(hhmm);
  return m % 60 ? `${Math.floor(m / 60)}\u00a0h\u00a0${String(m % 60).padStart(2, '0')}` : `${Math.floor(m / 60)}\u00a0h`;
}

function hash(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619) >>> 0;
  return h;
}

const inDays = (n) => (n === 1 ? 'demain' : n === 2 ? 'après-demain' : `dans ${n} jours`);

/** Titre et texte. `seed` varie la tournure d'un rendez-vous à l'autre ; `recent` évite de répéter un message reçu. */
export function rendezvousMessage(raw, { prenom = '', seed = '', recent = [] } = {}) {
  const r = cleanRendezvous(raw);
  if (!r) return null;
  const heure = hourText(r.heure);
  const pick = (list, salt) => {
    const fresh = list.filter((t) => !recent.includes(t));
    const pool = fresh.length ? fresh : list;
    return pool[hash(`${seed}|${salt}`) % pool.length];
  };
  const name = prenom ? `${prenom}, ` : '';
  const fact = r.devoir ? `${KIND[r.devoir.type]} ${deOf(r.devoir.matiere)} est ${inDays(r.devoir.dansJours)}` : '';

  const title = r.moment === 'avant'
    ? pick([
      `📢🔔 Rendez-vous à ${heure}`,
      `🔊⏰ ${name ? `${name}on` : 'On'} se voit à ${heure}`,
      `📣🔔 ${heure} : on travaille ensemble`,
    ], 'titre')
    : pick([
      `📢🚨 ${name ? `${name}je` : 'Je'} t’attends`,
      `🔊🚨 Notre rendez-vous de ${heure}`,
      `📣⏰ On commence maintenant ?`,
    ], 'titre');

  const body = r.moment === 'avant'
    ? pick(fact ? [
      `🚨 ${fact}. On le prépare ensemble : prends ton cahier.`,
      `🚨 ${fact}. Touche ici, on s’y met.`,
    ] : [
      '📚 Prends ton cahier et un stylo. Touche ici, on commence.',
      '📚 Environ 45 minutes de travail, puis tu te reposes.',
      '📚 J’ai préparé la séance. Touche ici quand tu es là.',
    ], 'texte')
    : pick(fact ? [
      `🚨 ${fact}. Touche ici, on commence.`,
      `🚨 ${fact}. On peut encore commencer : touche ici.`,
    ] : [
      `🔔 On avait rendez-vous à ${heure}. Touche ici, on commence.`,
      '🔔 Tu peux encore venir. Touche ici, on commence.',
    ], 'texte');
  return { title, body, source: 'rendezvous' };
}

/**
 * Combien de temps (secondes) le téléphone hors connexion peut encore recevoir la notification : jusqu'à l'heure du
 * rendez-vous pour « avant » ; 1 h au plus pour la relance, et jamais après 22 h 15.
 */
export function rendezvousTtl(raw, sendAt, nowMs) {
  const r = cleanRendezvous(raw);
  if (!r) return 0;
  const left = r.moment === 'avant'
    ? BEFORE_MINUTES * 60
    : Math.min(60 * 60, (LAST_CALL - minutesOf(r.heure) - AFTER_MINUTES) * 60);
  return Math.max(0, Math.round(left - Math.max(0, nowMs - Number(sendAt)) / 1000));
}

/** Contenu envoyé au téléphone : la relance remplace le rappel d'avant (même étiquette), le clic ouvre la séance. */
export function rendezvousPayload(message, alert) {
  return JSON.stringify({
    title: message.title,
    body: message.body,
    icon: '/icons/konan-notif-192.png',
    badge: '/icons/konan-badge-96.png',
    tag: 'konan-rendez-vous',
    data: {
      url: '/?rendezvous=1',
      sessionId: alert?.sessionId || 'rendez-vous',
      kind: 'rendezvous',
      alertKey: `${alert?.sessionId}_${alert?.date}_${alert?.kind}`,
      source: message.source,
    },
  });
}
