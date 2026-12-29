/**
 * CONTRÔLE DES COURS ET QCM — à lancer avant toute publication de contenu :
 *     npm run check:cours
 *
 * Vérifie, pour chaque leçon servie aux élèves (toutes classes, toutes matières) :
 *  1. AFFICHAGE FIDÈLE : chaque calcul écrit en texte (ex. « 4 − 35/11 ») garde la même valeur une fois
 *     dessiné à l'écran (fractions empilées). Un affichage qui change la valeur ferait refuser la bonne réponse.
 *  2. BONNE RÉPONSE JUSTE : pour les questions « Calcule … » purement numériques, la réponse enregistrée
 *     comme correcte vaut bien le résultat du calcul.
 *  3. STRUCTURE : question non vide, au moins 2 propositions toutes différentes, index de bonne réponse valide,
 *     explication présente, formules $…$ lisibles par KaTeX.
 * Le script s'arrête avec un code d'erreur si un problème est trouvé.
 */
import React from 'react';
import katex from 'katex';
import { registerHooks } from 'node:module';
// Les composants importent des feuilles de style (.css) : inutiles ici, on les ignore
registerHooks({
  load(url, context, nextLoad) {
    if (url.endsWith('.css')) return { format: 'module', source: '', shortCircuit: true };
    return nextLoad(url, context);
  },
});
(globalThis as any).localStorage ??= { getItem: () => null, setItem() {}, removeItem() {} };

const { getCurriculumChapters, loadAllCurriculum } = await import('../src/lib/curriculum/curriculumRegistry');
await loadAllCurriculum();
const { renderTextWithStackedFractions, StackedFraction } = await import('../src/components/common/StackedFraction');
const { shuffleExerciseOptions, exerciseForReturn } = await import('../src/lib/curriculum/optionShuffle');
const { dependsOnLessonContext } = await import('../src/lib/curriculum/contextDependence');
const { cleanFormulasAndIndices, sanitizeFormulaForKatex } = await import('../src/components/common/MathRenderer');

const GRADES = ['6eme', '5eme', '4eme', '3eme', 'seconde_a', 'seconde_c', 'premiere_a1', 'premiere_a2', 'premiere_c', 'premiere_d', 'terminale_a1', 'terminale_a2', 'terminale_c', 'terminale_d'] as const;
const SUBJECTS = ['maths', 'physique_chimie', 'svt', 'francais', 'histoire_geo', 'philosophie'] as const;

const problems: string[] = [];
let computedChecked = 0;

// ---------- Petit évaluateur arithmétique (priorité des opérations respectée) ----------
function evaluate(expr: string): number | null {
  const src = expr.replace(/[−–]/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/(\d),(\d)/g, '$1.$2').replace(/\s+/g, '');
  if (!/^[\d.+\-*/()]+$/.test(src)) return null;
  let i = 0;
  const peek = () => src[i];
  const parseExpr = (): number => { let v = parseTerm(); while (peek() === '+' || peek() === '-') { const op = src[i++]; const r = parseTerm(); v = op === '+' ? v + r : v - r; } return v; };
  const parseTerm = (): number => { let v = parseFactor(); while (peek() === '*' || peek() === '/') { const op = src[i++]; const r = parseFactor(); v = op === '*' ? v * r : v / r; } return v; };
  const parseFactor = (): number => {
    if (peek() === '-') { i++; return -parseFactor(); }
    if (peek() === '+') { i++; return parseFactor(); }
    if (peek() === '(') { i++; const v = parseExpr(); if (src[i++] !== ')') throw new Error('parenthèse'); return v; }
    const m = /^\d+(\.\d+)?/.exec(src.slice(i));
    if (!m) throw new Error('nombre attendu');
    i += m[0].length;
    return parseFloat(m[0]);
  };
  try { const v = parseExpr(); return i === src.length && Number.isFinite(v) ? v : null; } catch { return null; }
}

/**
 * Texte tel que MathRenderer l'affiche réellement : même prétraitement, formules KaTeX produites
 * (\frac{a}{b} → ((a)/(b))) et fractions empilées du texte libre (→ ((num)/(den))).
 */
function displayedText(text: string): string {
  const pre = cleanFormulasAndIndices(text);
  return pre
    .split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g)
    .map((seg, i) => {
      if (i % 2 === 0) return stackedText(seg);
      let tex = sanitizeFormulaForKatex(seg.replace(/^\$+|\$+$/g, ''));
      tex = tex.replace(/\\left|\\right/g, '').replace(/\\times/g, '×').replace(/\\cdot/g, '·').replace(/\{,\}/g, ',').replace(/\\,|\\;|\\!/g, ' ');
      for (let k = 0; k < 5; k++) tex = tex.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '(($1)/($2))');
      return tex.replace(/[{}]/g, '');
    })
    .join('');
}

/** Fractions empilées du texte libre : chaque fraction redevient « (num)/(den) ». */
function stackedText(text: string): string {
  const flatten = (node: React.ReactNode): string => {
    if (node == null || typeof node === 'boolean') return '';
    if (typeof node === 'string' || typeof node === 'number') return String(node);
    if (Array.isArray(node)) return node.map(flatten).join('');
    if (React.isValidElement(node) && node.type === StackedFraction) {
      const p = node.props as { numerator: React.ReactNode; denominator: React.ReactNode; negative?: boolean };
      return `${p.negative ? '-' : ''}((${flatten(p.numerator)})/(${flatten(p.denominator)}))`;
    }
    return '';
  };
  return flatten(renderTextWithStackedFractions(text));
}

// Suites de calcul dans le texte : nombres, opérateurs, parenthèses, avec au moins une division
const CALC_RUN = /[−\-(]?\(?\d[\d\s,.+\-−×·÷/()]*\d\)?/g;
function checkDisplay(where: string, text?: string) {
  if (!text || !text.includes('/')) return;
  // Les passages $…$ sont rendus par KaTeX (fractions explicites \frac) : on ne contrôle ici que le texte libre
  const free = text.replace(/\$\$[\s\S]+?\$\$|\$[^$\n]+?\$/g, ' ');
  for (const m of free.matchAll(CALC_RUN)) {
    const run = m[0].trim();
    if (!run.includes('/') || !/[+\-−×·÷]/.test(run.replace(/^[−-]/, ''))) continue;
    // Une date (12/05/2024) ou un score (8/8) n'est pas un calcul
    if (/^\d+\/\d+\/\d+$/.test(run)) continue;
    const before = evaluate(run);
    if (before === null) continue;
    const after = evaluate(displayedText(run));
    if (after === null || Math.abs(before - after) > 1e-9 * Math.max(1, Math.abs(before))) {
      problems.push(`AFFICHAGE FAUX : ${where} : « ${run} » vaut ${before} mais s'affiche comme ${after}`);
    }
  }
}

function checkMath(where: string, text?: string) {
  if (!text) return;
  const s = String(text).replace(/\\\$/g, '');
  if ((s.match(/\$/g) || []).length % 2) { problems.push(`$ impair : ${where}`); return; }
  for (const m of s.matchAll(/\$([^$]+)\$/g)) {
    try { katex.renderToString(m[1], { throwOnError: true, strict: false }); }
    catch (e) { problems.push(`FORMULE ILLISIBLE : ${where} : $${m[1].slice(0, 60)}$ (${(e as Error).message.slice(0, 60)})`); }
  }
}

/** « Calcule … : 4 − 35/11 » → la bonne réponse enregistrée doit valoir le résultat du calcul. */
function checkComputedAnswer(where: string, prompt: string, options: string[], correct: number) {
  const m = /calcul(?:e|er)\b[^:]*:\s*([0-9(−\-][0-9\s,.+\-−×·÷/()]*?)\s*[.?]?\s*$/i.exec(prompt);
  if (!m) return;
  const expected = evaluate(m[1]);
  const answer = evaluate(options[correct] ?? '');
  if (expected === null || answer === null) return;
  computedChecked++;
  if (Math.abs(expected - answer) > 1e-9 * Math.max(1, Math.abs(expected))) {
    problems.push(`RÉPONSE FAUSSE : ${where} : « ${m[1].trim()} » = ${expected}, mais la réponse marquée juste est « ${options[correct]} »`);
  }
}

// Auto-test du contrôle lui-même : il doit reconnaître une réponse fausse (sinon il ne protège de rien)
{
  const before = problems.length;
  checkComputedAnswer('auto-test', 'Calcule la différence suivante : 4 − 35/11', ['−31/11', '9/11'], 0);
  const caught = problems.splice(before);
  if (caught.length !== 1) { console.error('Le contrôle ne détecte plus une réponse fausse : à réparer.'); process.exit(2); }
}
// Pièges d'affichage connus, contrôlés à chaque lancement (ils ont déjà fait refuser de bonnes réponses)
// Dates comptables (2026-11-22 : « le 01/02/N » s'affichait 01 sur 02) : jamais de fraction empilée
for (const date of ['La caisse contient 675 000 F au 01/02/N.', 'Le 07/12/N, lettre de change au 03/01/N+1', 'le 20/03/2026',
  // Écritures comptables en ligne (même jour) : « 20 000 / C 571 » s'affichait 20 000 sur C
  'D 624 Entretien 20 000 ; D 4454 TVA 3 600 / C 571 Caisse 23 600', 'D 521 Banque / C 162 Emprunts : 5 000 000']) {
  if (stackedText(date).includes('((')) problems.push(`DATE OU ÉCRITURE AFFICHÉE EN FRACTION : « ${date} » → « ${stackedText(date)} »`);
}
for (const piege of ['4 − 35/11', '2 000 × (1 − 30/100)', '0,038 / (2 × 0,02)', '300 × 10 / 10 000', '2 × 3,14 × 0,5 / 2,0', '4,0 / (15,0 + 1,0)']) {
  checkDisplay('piège connu', piege);
}

// ---------- Parcours de toutes les leçons servies ----------
const seen = new Map<string, any>();
for (const g of GRADES) for (const s of SUBJECTS) for (const c of getCurriculumChapters(s, g)) seen.set(c.id, c);
// Filière LMD ENTD L1 (24 matières) : contrôlée aussi depuis le 2026-11-22 (elle ne l'était pas)
const { ENTD_L1_SUBJECT_IDS, ENTD_L2_SUBJECT_IDS, SRIT_L1_SUBJECT_IDS, SRIT_L2_SUBJECT_IDS, DROIT_RDC_L1_SUBJECT_IDS } = await import('../src/lib/curriculum/lmdTracks');
for (const s of ENTD_L1_SUBJECT_IDS) for (const c of getCurriculumChapters(s, 'lmd_entd_l1')) seen.set(c.id, c);
for (const s of ENTD_L2_SUBJECT_IDS) for (const c of getCurriculumChapters(s, 'lmd_entd_l2')) seen.set(c.id, c);
for (const s of SRIT_L1_SUBJECT_IDS) for (const c of getCurriculumChapters(s, 'lmd_srit_l1')) seen.set(c.id, c);
for (const s of SRIT_L2_SUBJECT_IDS) for (const c of getCurriculumChapters(s, 'lmd_srit_l2')) seen.set(c.id, c);
for (const s of DROIT_RDC_L1_SUBJECT_IDS) for (const c of getCurriculumChapters(s, 'lmd_droit_l1')) seen.set(c.id, c);
// Leçon d'essai de l'accueil (2026-12-28) : chaque sujet proposé avant l'inscription doit ouvrir une vraie mini-leçon
const { getVoletChapters } = await import('../src/lib/curriculum/studentProgressService');
const { TRIAL_TOPICS } = await import('../src/features/onboarding/burnout/trialTopics');
let nTrial = 0;
for (const [grade, topics] of Object.entries(TRIAL_TOPICS)) {
  if (!topics?.length) problems.push(`LEÇON D'ESSAI : AUCUN SUJET : ${grade}`);
  for (const t of topics || []) {
    nTrial++;
    const chapter = getCurriculumChapters(t.subjectId, grade as any).find((c: any) => c.points.some((p: any) => p.id === t.pointId));
    if (!chapter) problems.push(`LEÇON D'ESSAI INTROUVABLE : ${grade} › ${t.pointId}`);
    else if (!getVoletChapters(t.subjectId, grade as any, t.volet).some((c) => c.id === chapter.id)) problems.push(`LEÇON D'ESSAI DANS UN AUTRE VOLET : ${grade} › ${t.pointId}`);
  }
}
let nEx = 0;
let nMatch = 0;
let nHints = 0;
let nWhy = 0;
let nVariants = 0;
let nTry = 0;
let nNotebook = 0;
const norm = (o: string) => String(o).toLowerCase().replace(/\s+/g, ' ').trim();

/** « Ton erreur : … » (2026-12-29) : une phrase par réponse fausse, aucune sur la bonne ; questions de calcul seulement (un nombre dans la question, ou une dérivée à trouver). */
function checkWrongWhy(w: string, type: string, prompt: string, opts: string[], correct: number, why?: (string | null)[]) {
  if (!why) return;
  if (type === 'true_false' || type === 'match' || !/\d|La dérivée de \$f\(x\)/.test(prompt)) problems.push(`« TON ERREUR » HORS D'UN CALCUL : ${w}`);
  if (why.length !== opts.length) { problems.push(`« TON ERREUR » : ${why.length} POUR ${opts.length} PROPOSITIONS : ${w}`); return; }
  why.forEach((t, i) => {
    if (i === correct) { if (t !== null) problems.push(`« TON ERREUR » SUR LA BONNE RÉPONSE : ${w}`); return; }
    if (!t?.trim()) { problems.push(`« TON ERREUR » MANQUANTE : ${w} proposition ${i}`); return; }
    if (t.length > 230) problems.push(`« TON ERREUR » TROP LONGUE (${t.length}, 230 au maximum) : ${w} proposition ${i}`);
    nWhy++;
    checkMath(`${w} erreur ${i}`, t); checkDisplay(`${w} erreur ${i}`, t);
  });
}

/** Variante (mêmes calculs, autres nombres) : elle est posée seule, elle doit donc tenir debout toute seule. */
function checkVariant(w: string, raw: any) {
  const v = raw.variant;
  if (!v) return;
  nVariants++;
  if (raw.type === 'match') { problems.push(`VARIANTE SUR UN « RELIER » : ${w}`); return; }
  const opts: string[] = v.options || [];
  if (!v.prompt?.trim() || !v.explanation?.trim()) problems.push(`VARIANTE : TEXTE MANQUANT : ${w}`);
  if (norm(v.prompt || '') === norm(raw.prompt) && opts.map(norm).join('|') === (raw.options || []).map(norm).join('|')) problems.push(`VARIANTE IDENTIQUE À LA QUESTION : ${w}`);
  if (dependsOnLessonContext(v.prompt || '')) problems.push(`VARIANTE QUI RENVOIE À LA LEÇON : ${w}`);
  if (opts.length < 2 || new Set(opts.map(norm)).size !== opts.length) problems.push(`VARIANTE : PROPOSITIONS MANQUANTES OU EN DOUBLE : ${w}`);
  if (raw.type === 'true_false' && !(opts.length === 2 && opts[0] === 'Vrai' && opts[1] === 'Faux')) problems.push(`VARIANTE VRAI/FAUX MAL FORMÉE : ${w}`);
  if (raw.type === 'fill_words' && ((String(v.prompt).match(/___/g) || []).length !== 1 || opts.length < 3 || opts.length > 5 || opts.some((o) => o.length > 32))) problems.push(`VARIANTE À COMPLÉTER MAL FORMÉE : ${w}`);
  if (!(Number.isInteger(v.correctAnswerIndex) && v.correctAnswerIndex >= 0 && v.correctAnswerIndex < opts.length)) { problems.push(`VARIANTE : BONNE RÉPONSE INVALIDE : ${w}`); return; }
  const back = exerciseForReturn(raw, 1);
  if (back.prompt !== v.prompt || back.id !== raw.id || back.options?.[back.correctAnswerIndex!] !== opts[v.correctAnswerIndex]) problems.push(`VARIANTE MAL REPRISE AU RATTRAPAGE : ${w}`);
  for (const [label, txt] of [['variante', v.prompt], ['variante explication', v.explanation], ...opts.map((o) => ['variante proposition', o] as const)] as const) {
    checkMath(`${w} ${label}`, txt); checkDisplay(`${w} ${label}`, txt);
  }
  checkComputedAnswer(w, v.prompt, opts, v.correctAnswerIndex);
  checkWrongWhy(`${w} variante`, raw.type, v.prompt, opts, v.correctAnswerIndex, v.wrongWhy);
}

/** « Essaie d'abord » (2 au maximum par mini-leçon) et résumé à recopier (3 lignes). */
function checkLesson(w: string, p: any) {
  const tries = (p.structuredSteps || []).map((s: any) => s.tryFirst).filter(Boolean);
  if (tries.length > 2) problems.push(`TROP DE « ESSAIE D'ABORD » (${tries.length}, 2 au maximum) : ${w}`);
  for (const t of tries) {
    nTry++;
    const opts: string[] = t.options || [];
    if (!t.prompt?.trim() || !t.reveal?.trim()) problems.push(`ESSAIE D'ABORD : TEXTE MANQUANT : ${w}`);
    if (opts.length < 2 || opts.length > 4 || new Set(opts.map(norm)).size !== opts.length) problems.push(`ESSAIE D'ABORD : 2 À 4 PROPOSITIONS DIFFÉRENTES : ${w}`);
    if (!opts[t.correctAnswerIndex]) problems.push(`ESSAIE D'ABORD : BONNE RÉPONSE INVALIDE : ${w}`);
    for (const txt of [t.prompt, t.reveal, ...opts]) { checkMath(`${w} essaie d'abord`, txt); checkDisplay(`${w} essaie d'abord`, txt); }
  }
  if (p.notebook) {
    nNotebook++;
    if (p.notebook.length !== 3) problems.push(`RÉSUMÉ À RECOPIER : ${p.notebook.length} LIGNE(S) (3 attendues) : ${w}`);
    for (const line of p.notebook as string[]) {
      if (!line?.trim() || line.replace(/\\[a-z]+/gi, '').length > 130) problems.push(`RÉSUMÉ À RECOPIER : LIGNE VIDE OU TROP LONGUE : ${w} « ${String(line).slice(0, 60)} »`);
      checkMath(`${w} résumé`, line); checkDisplay(`${w} résumé`, line);
    }
  }
}
for (const c of seen.values()) {
  for (const p of c.points) {
    for (const [label, txt] of [['cours', p.conceptExplanation], ['règle', p.keyRule], ['exemple', p.workedExample?.statement], ['conclusion', p.workedExample?.conclusion]] as const) {
      checkMath(`${c.id}/${p.id} ${label}`, txt); checkDisplay(`${c.id}/${p.id} ${label}`, txt);
    }
    checkLesson(`${c.id}/${p.id}`, p);
    const steps = p.structuredSteps || [];
    for (const st of steps) { checkMath(`${c.id}/${p.id} carte`, st.paragraphText); checkDisplay(`${c.id}/${p.id} carte`, st.paragraphText); }
    const exercises = steps.length ? steps.map((st: any) => st.exercise) : p.exercises || [];
    // Fondateur 2026-12-28 : « c'est pas dans tout qu'on va donner indice » : 2 questions à pistes au maximum par mini-leçon
    const withHints = exercises.filter((e: any) => e?.wrongHints).length;
    if (withHints > 2) problems.push(`TROP DE PISTES (${withHints}, 2 au maximum) : ${c.id}/${p.id}`);
    for (const raw of exercises) {
      nEx++;
      const w = `${c.id} › ${raw?.id}`;
      if (!raw?.prompt?.trim()) { problems.push(`QUESTION VIDE : ${w}`); continue; }
      // Exercice « Relier » : 3 à 5 paires, textes courts, aucun doublon d'un côté ni de l'autre
      if (raw.type === 'match') {
        nMatch++;
        const pairs: { left: string; right: string }[] = Array.isArray(raw.pairs) ? raw.pairs : [];
        if (pairs.length < 3 || pairs.length > 5) problems.push(`RELIER : ${pairs.length} PAIRE(S) (3 à 5 attendues) : ${w}`);
        if (pairs.some((p) => !String(p?.left || '').trim() || !String(p?.right || '').trim())) problems.push(`RELIER : PAIRE VIDE : ${w}`);
        if (new Set(pairs.map((p) => norm(p.left))).size !== pairs.length || new Set(pairs.map((p) => norm(p.right))).size !== pairs.length) problems.push(`RELIER : ÉLÉMENT EN DOUBLE : ${w}`);
        if (pairs.some((p) => String(p.left).length > 60 || String(p.right).length > 60)) problems.push(`RELIER : TEXTE TROP LONG (60 caractères max) : ${w}`);
        if (!raw.explanation?.trim()) problems.push(`EXPLICATION MANQUANTE : ${w}`);
        for (const [label, txt] of [['question', raw.prompt], ['explication', raw.explanation], ...pairs.flatMap((p) => [['paire', p.left], ['paire', p.right]] as const)] as const) {
          checkMath(`${w} ${label}`, txt); checkDisplay(`${w} ${label}`, txt);
        }
        continue;
      }
      const opts: string[] = raw.options || [];
      // Phrase à compléter : un seul trou « ___ », 3 à 5 mots courts proposés
      if (raw.type === 'fill_words') {
        if ((String(raw.prompt).match(/___/g) || []).length !== 1) problems.push(`À COMPLÉTER : IL FAUT UN SEUL TROU « ___ » : ${w}`);
        if (opts.length < 3 || opts.length > 5) problems.push(`À COMPLÉTER : ${opts.length} MOT(S) PROPOSÉ(S) (3 à 5 attendus) : ${w}`);
        if (opts.some((o) => String(o).length > 32 || /___/.test(o))) problems.push(`À COMPLÉTER : MOT PROPOSÉ TROP LONG (32 caractères max) : ${w}`);
      }
      // Vrai / Faux : exactement « Vrai » puis « Faux »
      if (raw.type === 'true_false' && !(opts.length === 2 && opts[0] === 'Vrai' && opts[1] === 'Faux')) problems.push(`VRAI/FAUX : PROPOSITIONS ATTENDUES « Vrai », « Faux » : ${w}`);
      if (opts.length < 2) problems.push(`MOINS DE 2 PROPOSITIONS : ${w}`);
      if (new Set(opts.map(norm)).size !== opts.length) problems.push(`PROPOSITIONS EN DOUBLE : ${w}`);
      if (!(Number.isInteger(raw.correctAnswerIndex) && raw.correctAnswerIndex >= 0 && raw.correctAnswerIndex < opts.length)) { problems.push(`BONNE RÉPONSE INVALIDE : ${w}`); continue; }
      if (!raw.explanation?.trim()) problems.push(`EXPLICATION MANQUANTE : ${w}`);
      // Le mélange d'affichage doit toujours pointer sur la même bonne réponse
      const shown = shuffleExerciseOptions(raw);
      if (shown.options?.[shown.correctAnswerIndex!] !== opts[raw.correctAnswerIndex]) problems.push(`MÉLANGE INCOHÉRENT : ${w}`);
      for (const [label, txt] of [['question', raw.prompt], ['explication', raw.explanation], ...opts.map((o) => ['proposition', o] as const)] as const) {
        checkMath(`${w} ${label}`, txt); checkDisplay(`${w} ${label}`, txt);
      }
      checkComputedAnswer(w, raw.prompt, opts, raw.correctAnswerIndex);
      checkWrongWhy(w, raw.type, raw.prompt, opts, raw.correctAnswerIndex, raw.wrongWhy);
      checkVariant(w, raw);
      // Pistes (2026-12-28) : une par réponse fausse, jamais la bonne réponse dedans, même texte dans les deux copies
      const copy = (p.exercises || []).find((e: any) => e?.id === raw.id);
      if (copy && JSON.stringify(copy.wrongHints ?? null) !== JSON.stringify(raw.wrongHints ?? null)) problems.push(`PISTES DIFFÉRENTES ENTRE LES DEUX COPIES : ${w}`);
      if (raw.wrongHints) {
        const hints: (string | null)[] = raw.wrongHints;
        if (hints.length !== opts.length) problems.push(`PISTES : ${hints.length} POUR ${opts.length} PROPOSITIONS : ${w}`);
        const answer = norm(opts[raw.correctAnswerIndex]);
        hints.forEach((h, i) => {
          if (i === raw.correctAnswerIndex) { if (h !== null) problems.push(`PISTE SUR LA BONNE RÉPONSE : ${w}`); return; }
          if (!h?.trim()) { problems.push(`PISTE MANQUANTE : ${w} proposition ${i}`); return; }
          nHints++;
          if (norm(h).includes(answer)) problems.push(`LA PISTE DONNE LA RÉPONSE : ${w} proposition ${i}`);
          checkMath(`${w} piste ${i}`, h); checkDisplay(`${w} piste ${i}`, h);
          if (shown.wrongHints?.[shown.options!.indexOf(opts[i])] !== h) problems.push(`PISTE MÉLANGÉE AVEC UNE AUTRE PROPOSITION : ${w}`);
        });
      }
    }
  }
}

console.log(`${seen.size} leçons, ${nEx - nMatch} QCM et ${nMatch} « Relier » contrôlés, ${computedChecked} réponses de calcul recalculées, ${nTrial} sujets de leçon d'essai trouvés, ${nHints} pistes, ${nWhy} « Ton erreur », ${nVariants} variantes, ${nTry} « Essaie d'abord » et ${nNotebook} résumés contrôlés.`);
if (problems.length) {
  console.log(`\n${problems.length} problème(s) :\n` + problems.join('\n'));
  process.exit(1);
}
console.log('Aucun problème : affichage fidèle, bonnes réponses justes, structure correcte.');
