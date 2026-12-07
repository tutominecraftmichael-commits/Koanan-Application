/**
 * KONAN V2 — Maîtrise d'une mini-leçon (2026-12-07, demande du fondateur).
 *
 * Quand l'élève a fini une mini-leçon, il peut la « maîtriser » : 30 questions DIFFICILES sur cette mini-leçon,
 * seulement des questions (ni leçon ni indice), réussite à 80 %. Toutes les mini-leçons d'un chapitre maîtrisées :
 * le chapitre passe en or. Les questions sont nouvelles (pas celles de la mini-leçon, que l'élève a déjà vues) :
 * Gemini les rédige à partir du contenu de la mini-leçon, puis un second passage les résout lui-même et écarte
 * toute question dont la bonne réponse n'est pas certaine.
 *
 * Réserve partagée : les questions d'une mini-leçon sont gardées dans Firestore (mastery_banks, écrit par le serveur
 * seulement) et resservent à tous les élèves. La clé contient une empreinte du contenu envoyé : un cours modifié
 * reçoit de nouvelles questions, et personne ne peut remplacer les questions d'un autre contenu.
 * Appelé par api/exam-sujet.js ({ action: 'mastery' }) : la limite de 12 fonctions Vercel est atteinte.
 */
import { createHash } from 'node:crypto';
import { str, send, readUsage, addUsage, askGeminiJson, aiErrorCode, getDb } from './_examCommon.js';
import { NEUTRAL_COUNTRY_RULE } from './_country.js';

/** Questions demandées à l'IA (une partie peut être écartée à la relecture ; l'élève en reçoit 30). */
export const MASTERY_ASKED = 36;
/** En dessous, la réserve n'est pas gardée (l'élève reçoit quand même ce qui est bon, complété par l'appli). */
export const MASTERY_MIN_KEEP = 18;
/** Nouvelles réserves créées par élève et par jour (les réserves déjà prêtes ne comptent pas). */
export const DAILY_MASTERY_BANKS = 12;
const BANK_VERSION = 2;

/** Un renvoi à une illustration que l'élève ne verra pas (KONAN n'affiche aucune image dans ce test). */
const VISUAL_REF = /\b(ci-dessous|ci-dessus|ci-contre)\b|\b(sur|dans|d['’]après) (le|la|l['’]|ce|cette|les) ?(schéma|figure|graphique|photo|dessin|document|tableau|carte|courbe)s?\b|\b(figure|schéma|document|tableau) \d/i;
/** Renvoi au cours (« dans l'exemple », « de la leçon ») : la question doit se suffire à elle-même. */
const LESSON_REF = /\b(de|dans|d['’]après|selon) (l['’]exemple|la leçon|la mini-leçon|le cours)\b|\bdu cours\b|\bla même situation\b/i;

/** Mot glissé d'une autre écriture (chinois, japonais, coréen, cyrillique, arabe…) : l'IA s'est égarée. */
const FOREIGN_SCRIPT = /[Ѐ-ӿ؀-ۿ฀-๿぀-ヿ㐀-鿿가-힯]/;

/**
 * LaTeX lu comme des échappements JSON (« \frac » → saut de page + « rac », « \times » → tabulation + « imes ») :
 * on remet la barre et la lettre.
 */
const restoreLatex = (s) => String(s ?? '')
  .replace(/\f/g, '\\f')
  .replace(/\x08/g, '\\b')
  .replace(/\t(?=[a-z])/g, '\\t')
  .replace(/\r(?=[a-z])/g, '\\r')
  .replace(/\n(?=[a-z])/g, '\\n');

const clip = (s, n) => str(restoreLatex(s), n);
const safeId = (s, n) => clip(s, n).replace(/[^\w.-]/g, '_');

/** Contenu de la mini-leçon envoyé par l'appli, nettoyé et borné. */
export function readMasteryInput(body) {
  const parties = Array.isArray(body.parties)
    ? body.parties
        .map((l) => ({ titre: clip(l?.titre, 200), contenu: clip(l?.contenu, 900) }))
        .filter((l) => l.titre || l.contenu)
        .slice(0, 12)
    : [];
  const dejaVues = Array.isArray(body.dejaVues) ? body.dejaVues.map((q) => clip(q, 220)).filter(Boolean).slice(0, 40) : [];
  return {
    gradeId: safeId(body.gradeId, 40),
    chapterId: safeId(body.chapterId, 160),
    pointId: safeId(body.pointId, 160),
    classe: clip(body.classe, 40) || 'Lycée',
    matiere: clip(body.matiere, 80),
    chapitre: clip(body.chapitre, 220),
    lecon: clip(body.lecon, 220),
    resume: clip(body.resume, 1200),
    parties,
    dejaVues,
    /** Histoire-Géographie du programme ivoirien : la Côte d'Ivoire fait partie du cours. */
    ivoirien: /histoire|géographie|geographie/i.test(clip(body.matiere, 80)),
  };
}

export function masteryBankId(input) {
  const digest = createHash('sha1')
    .update(JSON.stringify([BANK_VERSION, input.gradeId, input.chapterId, input.pointId, input.lecon, input.resume, input.parties]))
    .digest('hex')
    .slice(0, 12);
  return `${input.gradeId}__${input.pointId}`.slice(0, 1400) + `__${digest}`;
}

/** Contenu de la mini-leçon en texte (rédaction et relecture). */
function lessonText(input) {
  return [
    input.resume ? `Résumé : ${input.resume}` : '',
    ...input.parties.map((l, i) => `${i + 1}. ${l.titre}${l.contenu ? ` : ${l.contenu}` : ''}`),
  ].filter(Boolean).join('\n');
}

export function buildMasteryPrompt(input) {
  return [
    `Tu es professeur de ${input.matiere} en classe de ${input.classe}. Un élève vient de terminer la mini-leçon « ${input.lecon} » (chapitre « ${input.chapitre} »).`,
    `Rédige ${MASTERY_ASKED} questions à choix multiple DIFFICILES pour vérifier qu'il MAÎTRISE vraiment cette mini-leçon.`,
    '',
    'Contenu de la mini-leçon :',
    lessonText(input),
    '',
    'Règles :',
    '- Difficiles : au moins 3 questions sur 4 demandent d’appliquer la mini-leçon à un cas nouveau (expérience décrite avec ses résultats, situation, calcul en plusieurs étapes, piège classique, comparaison de notions proches). Au plus 1 sur 4 vérifie une connaissance, et alors sur un point précis, jamais une simple définition.',
    '- Couvre TOUTES les parties de la mini-leçon, de façon équilibrée, et varie les situations : pas deux questions presque identiques.',
    '- NOUVELLES : ne reprends pas les questions déjà posées à l’élève (liste plus bas), ni avec d’autres nombres.',
    '- Chaque question se suffit à elle-même : elle redonne TOUTES ses données (valeurs, énoncé, texte cité). Jamais « dans l’exemple », « de la leçon », « du cours », « ce texte » sans le citer.',
    '- KONAN n’affiche AUCUNE image : jamais « schéma », « figure », « graphique », « tableau », « carte », « photo », « ci-dessous ». Décris en mots ou donne les valeurs.',
    '- Exactement 4 propositions, une seule bonne, sans ambiguïté ; les 3 autres sont des erreurs plausibles d’élève. Pas de « toutes les réponses », « aucune réponse ».',
    '- Formules en LaTeX entre $…$ (ex. $\\frac{1}{2}$, $x^2$) ; ions et formules chimiques en texte avec exposants Unicode (Na⁺, SO₄²⁻, H₂O).',
    '- « explication » : 1 à 3 phrases qui montrent le raisonnement ou le calcul menant à la bonne réponse.',
    `- PROGRAMME : utilise SEULEMENT les notions, mots, molécules, expériences et formules présents dans le contenu ci-dessus (niveau ${input.classe}). La difficulté vient du raisonnement, jamais d’une connaissance en plus (pas de notion universitaire, pas de nom de molécule ou de récepteur absent du cours).`,
    input.ivoirien ? '' : NEUTRAL_COUNTRY_RULE,
    '',
    input.dejaVues.length ? `Questions déjà posées à l’élève (à NE PAS reprendre) :\n${input.dejaVues.map((q) => `- ${q}`).join('\n')}` : '',
    '',
    'Réponds en JSON : {"questions":[{"question":"…","propositions":["…","…","…","…"],"bonne":0,"explication":"…"}]}',
    '« bonne » = indice (0 à 3) de la bonne proposition.',
  ].join('\n');
}

/** Questions utilisables (structure, une seule bonne réponse, aucun renvoi). */
export function cleanMasteryQuestions(raw) {
  const list = Array.isArray(raw?.questions) ? raw.questions : Array.isArray(raw) ? raw : [];
  const seen = new Set();
  const out = [];
  for (const q of list) {
    const prompt = clip(q?.question, 900);
    const options = Array.isArray(q?.propositions) ? q.propositions.map((o) => clip(o, 300)) : [];
    const correct = Number(q?.bonne);
    const explanation = clip(q?.explication, 700);
    if (prompt.length < 12 || options.length !== 4 || options.some((o) => !o)) continue;
    if (new Set(options.map((o) => o.toLowerCase())).size !== 4) continue;
    if (!Number.isInteger(correct) || correct < 0 || correct > 3) continue;
    if (/toutes les réponses|aucune des réponses|aucune réponse/i.test(options.join(' '))) continue;
    if (VISUAL_REF.test(prompt) || LESSON_REF.test(prompt)) continue;
    if (FOREIGN_SCRIPT.test([prompt, ...options, explanation].join(' '))) continue;
    const key = prompt.toLowerCase().replace(/\s+/g, ' ');
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ prompt, options, correctAnswerIndex: correct, explanation });
  }
  return out.length >= 10 ? out : null;
}

/**
 * Relecture : un second passage résout chaque question sans voir la réponse prévue.
 * On garde seulement les questions où il trouve la même bonne réponse et les juge sans ambiguïté.
 * Si la relecture échoue (IA indisponible), on ne garde rien de douteux : erreur pour l'élève.
 */
export async function reviewMasteryQuestions(apiKey, input, questions, budgetMs, extra = {}) {
  const prompt = [
    `Tu es un professeur de ${input.matiere} (${input.classe}) qui relit un test. Résous TOI-MÊME chaque question (refais les calculs).`,
    'Pour chacune, donne l’indice (0 à 3) de la bonne proposition, et « sur »: false si la question est ambiguë, fausse, a plusieurs bonnes réponses, renvoie à une image ou un document absent, ou demande une notion ABSENTE du contenu de la mini-leçon ci-dessous (hors programme pour un élève de ce niveau).',
    '',
    `Contenu de la mini-leçon « ${input.lecon} » :`,
    lessonText(input),
    '',
    ...questions.map((q, i) => `Q${i}. ${q.prompt}\n${q.options.map((o, j) => `  ${j}) ${o}`).join('\n')}`),
    '',
    'Réponds en JSON : {"verdicts":[{"q":0,"bonne":2,"sur":true}]}',
  ].join('\n');
  const verdicts = await askGeminiJson(apiKey, [{ text: prompt }], (raw) => (Array.isArray(raw?.verdicts) ? raw.verdicts : null), 0.1, {}, {
    budgetMs, attemptMs: 40_000, maxAttemptMs: Math.max(40_000, budgetMs - 30_000), reserveMs: 25_000, ...extra,
  });
  const ok = new Map();
  for (const v of verdicts) {
    const i = Number(v?.q);
    if (Number.isInteger(i) && v?.sur === true && Number(v?.bonne) === questions[i]?.correctAnswerIndex) ok.set(i, true);
  }
  return questions.filter((_, i) => ok.has(i));
}

/**
 * Rédaction puis relecture : les questions sûres d'une mini-leçon (≈ 1,5 à 2,5 min).
 * `extra` : réglages passés à askGeminiJson (ex. `generate` pour compter les jetons dans le script de préparation).
 */
export async function prepareMasteryQuestions(apiKey, input, extra = {}) {
  const t0 = Date.now();
  // vercel.json : 300 s pour exam-sujet.js. Rédaction (≈ 60-90 s) puis relecture (≈ 30-45 s).
  let questions;
  try {
    questions = await askGeminiJson(apiKey, [{ text: buildMasteryPrompt(input) }], cleanMasteryQuestions, 0.7, {}, {
      budgetMs: 165_000, attemptMs: 70_000, maxAttemptMs: 130_000, reserveMs: 30_000, ...extra,
    });
  } catch (e) {
    throw Object.assign(e instanceof Error ? e : new Error(String(e)), { step: 'rédaction' });
  }
  try {
    const checked = await reviewMasteryQuestions(apiKey, input, questions, Math.max(45_000, 280_000 - (Date.now() - t0)), extra);
    return { written: questions.length, checked, seconds: Math.round((Date.now() - t0) / 1000) };
  } catch (e) {
    throw Object.assign(e instanceof Error ? e : new Error(String(e)), { step: 'relecture' });
  }
}

/** Réserve gardée pour tous les élèves (même document que celui que lit l'appli). */
export function masteryBankDoc(input, questions, source = 'eleve') {
  return {
    questions, gradeId: input.gradeId, chapterId: input.chapterId, pointId: input.pointId,
    lecon: input.lecon, createdAt: Date.now(), version: BANK_VERSION, source,
  };
}

/** { action: 'mastery' } : renvoie les questions de maîtrise de la mini-leçon (réserve, ou nouvelle réserve). */
export async function handleMastery(ctx, body, res) {
  const input = readMasteryInput(body);
  if (!input.gradeId || !input.pointId || !input.lecon || (input.parties.length === 0 && !input.resume)) {
    return send(res, 400, { success: false, error: 'NO_LESSON' });
  }
  const db = await getDb();
  const ref = db.collection('mastery_banks').doc(masteryBankId(input));
  try {
    const snap = await ref.get();
    const saved = snap.exists ? snap.get('questions') : null;
    if (Array.isArray(saved) && saved.length >= MASTERY_MIN_KEEP) return send(res, 200, { success: true, questions: saved, cached: true });
  } catch (e) {
    return send(res, 500, { success: false, error: String(e?.message || 'SERVER_ERROR').slice(0, 120) });
  }

  let usage;
  try {
    usage = await readUsage(ctx.uid, 'mastery');
  } catch (e) {
    return send(res, 500, { success: false, error: String(e?.message || 'SERVER_ERROR').slice(0, 120) });
  }
  if (!ctx.admin && usage.used >= DAILY_MASTERY_BANKS) return send(res, 429, { success: false, error: 'DAILY_LIMIT', limit: DAILY_MASTERY_BANKS, remaining: 0 });

  let checked;
  try {
    const r = await prepareMasteryQuestions(ctx.apiKey, input);
    checked = r.checked;
    console.log(`[mastery] ${input.pointId} : ${r.written} rédigées, ${checked.length} validées (${r.seconds} s)`);
  } catch (e) {
    console.error(`[mastery] ${e?.step || ''}`, String(e?.message || e).slice(0, 200));
    return send(res, 503, { success: false, error: aiErrorCode(e) });
  }
  if (checked.length >= MASTERY_MIN_KEEP) {
    try {
      await ref.set(masteryBankDoc(input, checked));
    } catch {
      // réserve non gardée : l'élève a quand même ses questions
    }
  }
  await addUsage(usage.ref, ctx.uid, 'mastery');
  return send(res, 200, { success: true, questions: checked, cached: false });
}
