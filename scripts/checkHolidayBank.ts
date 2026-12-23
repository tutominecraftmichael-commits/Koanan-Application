/**
 * CONTRÔLE DE LA BANQUE DES FÊTES (src/data/holidayBank) — lancé avec `npm run check:cours` :
 *  - identifiants uniques, chapitre qui existe vraiment dans le programme ;
 *  - QCM à 4 propositions différentes, Vrai/Faux = ["Vrai", "Faux"], bonne réponse dans la liste ;
 *  - formules que KaTeX sait dessiner, pas de commande LaTeX ni de « $ » visibles ;
 *  - jamais une figure, un tableau ou un document absent (« ci-dessous », « le schéma »…).
 * Le script s'arrête avec un code d'erreur s'il trouve un problème.
 */
import { registerHooks } from 'node:module';
registerHooks({ load(url, c, next) { return url.endsWith('.css') ? { format: 'module', source: '', shortCircuit: true } : next(url, c); } });
(globalThis as any).localStorage ??= { getItem: () => null, setItem() {}, removeItem() {} };

const { getCurriculumChapters, getAuthoredChaptersRaw, loadAllCurriculum } = await import('../src/lib/curriculum/curriculumRegistry');
await loadAllCurriculum();
const { cleanFormulasAndIndices, sanitizeFormulaForKatex, latexCommandsToUnicode } = await import('../src/components/common/MathRenderer');
const { loadWholeHolidayBank } = await import('../src/data/holidayBank');
const katex = (await import('katex')).default;

const GRADES = ['seconde_a', 'seconde_c', 'premiere_a1', 'premiere_a2', 'premiere_c', 'premiere_d', 'terminale_a1', 'terminale_a2', 'terminale_c', 'terminale_d'] as const;
const SUBJECTS = ['maths', 'physique_chimie', 'svt', 'francais', 'histoire_geo', 'philosophie'] as const;
const MATH_RE = /(\$\$[\s\S]+?\$\$|\$[^\$\n]+?\$)/g;
const ABSENT_RE = /(ci-dessous|ci-dessus|ci-contre|la figure|le schéma|le graphique|le tableau (ci|suivant)|d'après le (document|graphique|tableau|schéma)|texte suivant)/i;

const chapterSubject = new Map<string, string>();
for (const g of GRADES) for (const s of SUBJECTS) for (const ch of getCurriculumChapters(s as any, g as any)) chapterSubject.set(ch.id, s);
// Université (LMD) : chaque filière a ses propres matières, on les prend telles qu'écrites.
for (const ch of getAuthoredChaptersRaw()) if (String(ch.gradeLevel).startsWith('lmd_')) chapterSubject.set(ch.id, ch.subjectId);

const problems: string[] = [];
const katexOk = (latex: string) => {
  for (const candidate of [sanitizeFormulaForKatex(latex), latex]) {
    try { katex.renderToString(candidate, { throwOnError: true, strict: false }); return true; } catch { /* essai suivant */ }
  }
  return false;
};
function checkText(where: string, text: string) {
  if (!text || !text.trim()) { problems.push(`${where} : texte vide`); return; }
  const pre = cleanFormulasAndIndices(text);
  let rest = pre;
  for (const m of pre.match(MATH_RE) || []) {
    const inner = m.startsWith('$$') ? m.slice(2, -2) : m.slice(1, -1);
    if (!katexOk(inner)) problems.push(`${where} : formule illisible ${m}`);
    rest = rest.replace(m, ' ');
  }
  rest = latexCommandsToUnicode(rest);
  if (/\\[a-zA-Z]{2,}/.test(rest)) problems.push(`${where} : commande LaTeX visible « ${rest.match(/.{0,30}\\[a-zA-Z]{2,}.{0,20}/)?.[0]} »`);
  if (/\$/.test(rest)) problems.push(`${where} : « $ » visible « ${rest.match(/.{0,30}\$.{0,20}/)?.[0]} »`);
}

const bank = await loadWholeHolidayBank();
const ids = new Set<string>();
const perSubject: Record<string, number> = {};
const correctAt = [0, 0, 0, 0];
for (const q of bank) {
  const w = q.id;
  if (ids.has(q.id)) problems.push(`${w} : identifiant en double`);
  ids.add(q.id);
  if (!q.id.startsWith('hb_')) problems.push(`${w} : identifiant sans « hb_ »`);
  const subject = chapterSubject.get(q.chapterId);
  if (!subject) problems.push(`${w} : chapitre inconnu ${q.chapterId}`);
  else perSubject[subject] = (perSubject[subject] || 0) + 1;
  if (q.type === 'true_false') {
    if (q.options.length !== 2 || q.options[0] !== 'Vrai' || q.options[1] !== 'Faux') problems.push(`${w} : Vrai/Faux mal écrit`);
    if (!/^Vrai ou faux/i.test(q.prompt)) problems.push(`${w} : un Vrai/Faux doit commencer par « Vrai ou faux »`);
    const expStart = q.correctAnswerIndex === 0 ? /^Vrai/ : /^Faux/;
    if (!expStart.test(q.explanation)) problems.push(`${w} : l'explication ne commence pas par la bonne réponse (${q.options[q.correctAnswerIndex]})`);
  } else {
    if (q.options.length !== 4) problems.push(`${w} : ${q.options.length} propositions (il en faut 4)`);
    if (new Set(q.options.map((o) => o.trim().toLowerCase())).size !== q.options.length) problems.push(`${w} : deux propositions identiques`);
    if (q.correctAnswerIndex >= 0 && q.correctAnswerIndex < 4) correctAt[q.correctAnswerIndex]++;
  }
  if (!Number.isInteger(q.correctAnswerIndex) || q.correctAnswerIndex < 0 || q.correctAnswerIndex >= q.options.length) problems.push(`${w} : bonne réponse hors liste`);
  if (ABSENT_RE.test(q.prompt)) problems.push(`${w} : parle d'un document absent « ${q.prompt.match(ABSENT_RE)?.[0]} »`);
  checkText(`${w} (question)`, q.prompt);
  q.options.forEach((o, i) => checkText(`${w} (proposition ${i + 1})`, o));
  checkText(`${w} (explication)`, q.explanation);
}

console.log(`Banque des Fêtes : ${bank.length} questions — ${Object.entries(perSubject).map(([s, n]) => `${s} ${n}`).join(', ')}`);
console.log(`Place de la bonne réponse (QCM) : A ${correctAt[0]}, B ${correctAt[1]}, C ${correctAt[2]}, D ${correctAt[3]}`);
if (problems.length) {
  console.log(`\n${problems.length} problème(s) :`);
  for (const p of problems.slice(0, 200)) console.log(' - ' + p);
  process.exit(1);
}
console.log('Banque des Fêtes : aucun problème.');
