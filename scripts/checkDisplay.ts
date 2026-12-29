/**
 * CONTRÔLE DE L'AFFICHAGE DES COURS — lancé avec `npm run check:cours` :
 * rejoue le rendu de l'application sur TOUTES les leçons (titres, fiches, formules clés, questions,
 * propositions, explications) et signale tout ce qui s'afficherait mal chez l'élève :
 *  - formule que KaTeX ne sait pas dessiner (elle apparaîtrait en texte de secours, ou en rouge avant) ;
 *  - commande LaTeX brute (« \iff », « \frac ») ou « $ » restés visibles dans le texte ;
 *  - « # » parasite.
 * Le script s'arrête avec un code d'erreur s'il trouve un problème.
 */
import { registerHooks } from 'node:module';
registerHooks({ load(url, c, next) { return url.endsWith('.css') ? { format: 'module', source: '', shortCircuit: true } : next(url, c); } });
(globalThis as any).localStorage ??= { getItem: () => null, setItem() {}, removeItem() {} };

const { getCurriculumChapters, loadAllCurriculum } = await import('../src/lib/curriculum/curriculumRegistry');
await loadAllCurriculum();
const { cleanFormulasAndIndices, sanitizeFormulaForKatex, isDescriptiveFormula, splitFormulaLines, latexCommandsToUnicode } = await import('../src/components/common/MathRenderer');
const katex = (await import('katex')).default;

const GRADES = ['6eme', '5eme', '4eme', '3eme', 'seconde_a', 'seconde_c', 'premiere_a1', 'premiere_a2', 'premiere_c', 'premiere_d', 'terminale_a1', 'terminale_a2', 'terminale_c', 'terminale_d'] as const;
const SUBJECTS = ['maths', 'physique_chimie', 'svt', 'francais', 'histoire_geo', 'philosophie'] as const;
const MATH_RE = /(\$\$[\s\S]+?\$\$|\$[^\$\n]+?\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\))/g;
const issues: Record<string, string[]> = { 'formule illisible': [], 'commande LaTeX visible': [], '« $ » visible': [], '« # » visible': [], 'titre coupé par « … »': [], 'figure SVG cassée': [] };
const cut = (t?: string) => Boolean(t && /(\.\.\.|…)\s*$/.test(t.trim()));
const seen = new Set<string>();
const add = (k: string, s: string) => { if (issues[k].length < 400) issues[k].push(s.slice(0, 170)); };
const katexOk = (latex: string) => {
  for (const candidate of [sanitizeFormulaForKatex(latex), latex]) {
    try { katex.renderToString(candidate, { throwOnError: true, strict: false }); return true; } catch { /* essai suivant */ }
  }
  return false;
};

function checkText(where: string, text?: string) {
  if (!text || typeof text !== 'string' || seen.has(text)) return;
  seen.add(text);
  const pre = cleanFormulasAndIndices(text);
  let rest = pre;
  for (const m of pre.match(MATH_RE) || []) {
    const inner = m.startsWith('$$') ? m.slice(2, -2) : m.startsWith('$') ? m.slice(1, -1) : m.slice(2, -2);
    if (!katexOk(inner)) add('formule illisible', `${where} :: ${m}`);
    rest = rest.replace(m, ' ');
  }
  rest = latexCommandsToUnicode(rest);
  if (/\\[a-zA-Z]{2,}/.test(rest)) add('commande LaTeX visible', `${where} :: ${rest.match(/.{0,40}\\[a-zA-Z]{2,}.{0,30}/)?.[0]}`);
  if (/\$/.test(rest)) add('« $ » visible', `${where} :: ${rest.match(/.{0,40}\$.{0,30}/)?.[0]}`);
  // « # » légitime (LMD) : code entre accents graves (`ligne(2, '#')`), erreurs Excel (#VALEUR!, #DIV/0!), codes USSD (*144#)
  const hashRest = rest.replace(/`[^`\n]*`/g, ' ').replace(/#(?:VALEUR|DIV\/0|N\/A|NOM|REF|NOMBRE|NUL)[!?]?/g, ' ').replace(/\*\d+#/g, ' ');
  if (/#/.test(hashRest)) add('« # » visible', `${where} :: ${hashRest.match(/.{0,40}#.{0,30}/)?.[0]}`);
}

function checkFormulaBox(where: string, formula?: string) {
  if (!formula) return;
  if (isDescriptiveFormula(formula)) { checkText(where, formula); return; }
  const lines = splitFormulaLines(formula);
  for (const l of lines.length > 1 ? lines : [formula]) {
    if (!katexOk(l)) add('formule illisible', `${where} (formule clé) :: ${l}`);
  }
}

/** Figure (tableau, schéma SVG, courbe) : titre, légende, cellules et textes du dessin doivent s'afficher proprement. */
function checkVisual(where: string, v?: { title?: string; caption?: string; svgContent?: string; scene?: boolean; tableData?: { headers: unknown[]; rows: unknown[][] } }) {
  if (!v) return;
  checkText(`${where} titre de figure`, v.title);
  checkText(`${where} légende de figure`, v.caption);
  if (v.tableData) {
    for (const h of v.tableData.headers || []) checkText(`${where} tableau`, String(h));
    for (const r of v.tableData.rows || []) for (const c of r || []) checkText(`${where} tableau`, String(c));
  }
  if (v.svgContent && !v.scene) {
    const svg = v.svgContent.trim();
    if (!/^<svg[\s>]/.test(svg) || !/<\/svg>\s*$/.test(svg)) add('figure SVG cassée', `${where} :: ${v.title} (début ou fin de <svg> manquant)`);
    for (const m of svg.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)) {
      const t = m[1].replace(/<[^>]+>/g, '');
      if (/\\[a-zA-Z]{2,}|\$/.test(t)) add('figure SVG cassée', `${where} :: ${v.title} — texte « ${t.slice(0, 60)} » (LaTeX non dessiné dans un SVG)`);
    }
  }
}

let lessons = 0;
const doneChapters = new Set<string>();
// Lycée/collège + filière LMD ENTD L1 (24 matières, contrôlée depuis le 2026-11-22)
// + filière LMD SRIT L1 (contrôlée depuis le 2026-11-24)
const { ENTD_L1_SUBJECT_IDS, ENTD_L2_SUBJECT_IDS, SRIT_L1_SUBJECT_IDS, SRIT_L2_SUBJECT_IDS, DROIT_RDC_L1_SUBJECT_IDS } = await import('../src/lib/curriculum/lmdTracks');
const PAIRS: [string, string][] = [
  ...GRADES.flatMap((g) => SUBJECTS.map((s) => [g, s] as [string, string])),
  ...ENTD_L1_SUBJECT_IDS.map((s) => ['lmd_entd_l1', s] as [string, string]),
  ...ENTD_L2_SUBJECT_IDS.map((s) => ['lmd_entd_l2', s] as [string, string]),
  ...SRIT_L1_SUBJECT_IDS.map((s) => ['lmd_srit_l1', s] as [string, string]),
  ...SRIT_L2_SUBJECT_IDS.map((s) => ['lmd_srit_l2', s] as [string, string]),
  ...DROIT_RDC_L1_SUBJECT_IDS.map((s) => ['lmd_droit_l1', s] as [string, string]),
];
for (const [g, s] of PAIRS) {
  for (const ch of getCurriculumChapters(s as any, g as any)) {
    if (doneChapters.has(ch.id)) continue;
    doneChapters.add(ch.id);
    lessons++;
    const w = ch.id;
    for (const p of ch.points) {
      if (cut(p.title)) add('titre coupé par « … »', `${w} :: ${p.title}`);
      checkText(`${w} titre`, p.title); checkText(`${w} résumé`, p.summary); checkText(`${w} règle`, p.keyRule);
      for (const f of p.formulas || []) { checkText(`${w} nom de formule`, f.name); checkFormulaBox(w, f.formula); checkText(`${w} note de formule`, f.note); }
      checkVisual(w, p.visualSchema);
      for (const st of p.structuredSteps || []) {
        checkText(`${w} fiche`, st.paragraphText); checkText(`${w} astuce`, (st as { konanTip?: string }).konanTip);
        checkText(`${w} titre d'étape`, st.stepTitle); checkText(`${w} règle d'étape`, st.keyRule);
        if (st.formula) { checkText(`${w} nom de formule`, st.formula.name); checkFormulaBox(w, st.formula.formula); checkText(`${w} note de formule`, st.formula.note); }
        for (const t of [st.tryFirst?.prompt, st.tryFirst?.reveal, ...(st.tryFirst?.options || [])]) checkText(`${w} essaie d'abord`, t);
        checkVisual(w, st.visualSchema); checkVisual(w, st.exercise?.courseVisualSchema); checkVisual(w, st.exercise?.visualSchema);
      }
      for (const line of p.notebook || []) checkText(`${w} résumé à recopier`, line);
      for (const ex of p.exercises || []) {
        const v = ex.variant;
        for (const t of [...(ex.wrongWhy || []), ...(ex.wrongHints || []), v?.prompt, v?.explanation, ...(v?.options || []), ...(v?.wrongWhy || [])]) checkText(`${w} correction ou variante`, t ?? undefined);
        checkVisual(w, ex.courseVisualSchema); checkVisual(w, ex.visualSchema);
        checkText(`${w} question`, ex.prompt); checkText(`${w} explication`, ex.explanation);
        for (const o of ex.options || []) checkText(`${w} proposition`, o);
      }
    }
  }
}

const total = Object.values(issues).reduce((n, l) => n + l.length, 0);
console.log(`Affichage : ${lessons} leçons contrôlées.`);
for (const [k, list] of Object.entries(issues)) {
  if (!list.length) continue;
  console.log(`\n✗ ${k} : ${list.length}`);
  for (const x of list.slice(0, 15)) console.log('  ' + x);
}
if (total) {
  console.log(`\n${total} problème(s) d'affichage.`);
  process.exit(1);
}
console.log('Aucun problème d’affichage : pas de formule illisible, pas de « \\ », de « $ » ni de « # » visibles.');
