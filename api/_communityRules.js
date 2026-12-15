/**
 * Communauté d'entraide (fondateur, étape 2, 2026-12-15) : règles PURES, utilisées par l'appli ET par le serveur
 * (même vérification des deux côtés : l'appli prévient tout de suite, le serveur fait foi).
 *
 * Pas de publication libre : un post vient d'une QUESTION de cours partagée depuis une mini-leçon, ou d'un
 * CHECK-IN (« Comment était ta journée ? ») partagé avec les amis ou la communauté.
 */
import { hasBannedWord } from './_nameRules.js';

export const COMMUNITY_LIMITS = {
  contentMax: 280,
  replyMax: 400,
  promptMax: 600,
  optionMax: 160,
  optionsMax: 6,
  questionsPerDay: 5,
  checkinsPerDay: 1,
  repliesPerDay: 30,
  repliesPerPost: 40,
};

/** Réactions (une par élève et par post, qu'on peut changer). Libellés selon le type de carte. */
export const COMMUNITY_REACTIONS = ['helpful', 'support', 'celebrate'];

export const COMMUNITY_REMINDER = 'Ici on s’élève mutuellement : partage uniquement des conseils ou des encouragements.';

// Mots de la liste des noms qui sont aussi des mots de cours : permis dans les questions et réponses
// (SVT : « sexe » ; Histoire : « nazi », « Hitler » ; Français : la Négritude, « nègre » chez Césaire et Senghor).
const COURSE_WORDS = new Set(['sexe', 'nazi', 'hitler', 'negre', 'negresse']);

const strip = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’`]/g, "'").toLowerCase();

// Moqueries évidentes (en plus des insultes de la liste des noms) : phrases, pas mots seuls
// (« pas bête », « match nul », « nulle part » restent permis).
const MOCKING = [
  /\b(t'?es|t es|tu es|vous etes|t'?etes)\s+(vraiment |trop |tellement |grave |archi |tellement |si )?(nul|nulle|nuls|bete|betes|con|conne|mauvais|mauvaise|lent|lente|lourd|lourde|stupide)\b/,
  /\b(idiot|idiote|idiots|debile|debiles|abruti|abrutie|cretin|cretine|imbecile|bouffon|bouffonne|gogol|attarde|attardee|teube|boloss|bolosse)\b/,
  /\bmeme (ca|sa|ça) (tu|vous) (sais|savez|connais|connaissez|comprends|comprenez) pas\b/,
  /\b(ptdr|mdrr+|xptdr)\b/,
  /\b(ha){4,}\b/,
];

// Numéros de téléphone (pas les grands nombres des cours : « 100 000 000 », « 6,02 × 10^23 » restent permis) :
// indicatif international, ou numéro commençant par 0 (01, 05, 07… en Côte d'Ivoire, 06/07 en France…)
const PHONE = [
  /\+\s?\d{2,3}[\s.-]?\d(?:[\s.-]?\d){6,}/,
  /(^|[^\d,.])0\d(?:[\s.-]?\d{2}){3,4}(?![\d,])/,
];

/**
 * Texte acceptable dans la communauté ? Refuse insultes, moqueries évidentes, liens, adresses et numéros.
 * @returns {{ ok: true, text: string } | { ok: false, reason: 'EMPTY'|'TOO_LONG'|'LINK'|'MOCKING' }}
 */
export function checkCommunityText(raw, max = COMMUNITY_LIMITS.contentMax, { allowEmpty = false } = {}) {
  const text = String(raw || '').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
  if (!text) return allowEmpty ? { ok: true, text: '' } : { ok: false, reason: 'EMPTY' };
  if (text.length > max) return { ok: false, reason: 'TOO_LONG' };
  if (/(https?:\/\/|www\.|\.(com|ci|fr|net|org)\b|@\w)/i.test(text) || PHONE.some((re) => re.test(text))) return { ok: false, reason: 'LINK' };
  const flat = strip(text);
  if (hasBannedWord(text, COURSE_WORDS) || MOCKING.some((re) => re.test(flat))) return { ok: false, reason: 'MOCKING' };
  return { ok: true, text };
}

/** Message clair pour chaque refus (même texte dans l'appli). */
export function communityErrorMessage(reason) {
  switch (reason) {
    case 'EMPTY': return 'Écris quelques mots avant d’envoyer.';
    case 'TOO_LONG': return 'Ton message est trop long.';
    case 'LINK': return 'Pas de lien, d’adresse ni de numéro de téléphone ici.';
    case 'MOCKING': return COMMUNITY_REMINDER;
    case 'DAY_LIMIT': return 'Tu as atteint la limite du jour. Reviens demain !';
    case 'TOO_MANY': return 'Ce post a déjà beaucoup de réponses.';
    case 'NOT_FOUND': return 'Ce post n’existe plus.';
    case 'NO_REPLIES': return 'Les questions partagées se regardent seulement : pas de réponse.';
    case 'NOT_AUTHOR': return 'Seul l’auteur peut faire cela.';
    case 'OWN_POST': return 'Tu ne peux pas réagir à ton propre post.';
    default: return 'Pas de connexion. Réessaie dans un instant.';
  }
}

/** Aperçu de la question partagée : énoncé et propositions, JAMAIS la réponse. */
export function cleanQuestionSnapshot(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const prompt = String(raw.prompt || '').trim().slice(0, COMMUNITY_LIMITS.promptMax);
  if (!prompt) return null;
  const options = Array.isArray(raw.options)
    ? raw.options.map((o) => String(o || '').trim().slice(0, COMMUNITY_LIMITS.optionMax)).filter(Boolean).slice(0, COMMUNITY_LIMITS.optionsMax)
    : [];
  const exerciseType = String(raw.exerciseType || 'qcm').replace(/[^a-z_]/gi, '').slice(0, 24) || 'qcm';
  return options.length ? { prompt, options, exerciseType } : { prompt, exerciseType };
}

/** Classe comparable (« Tle D » = « tle d ») pour le filtre « Ma classe / Filière ». */
export const classKey = (label) => strip(label).replace(/[^a-z0-9]+/g, ' ').trim();
