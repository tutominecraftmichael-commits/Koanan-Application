/**
 * Pages publiques des cours (référencement Google, 2026-12-24).
 *
 * Décision du fondateur : par chapitre, on montre le RÉSUMÉ + 1 EXEMPLE (titre, résumé, liste des mini-leçons,
 * la règle clé, un exemple corrigé, 3 questions avec réponse). Le cours complet (animations, fiches, toutes les
 * questions, devoirs) reste dans l'application.
 *
 * Chargé par scripts/buildSeoPages.mjs (Vite en mode serveur), APRÈS `vite build` : écrit dist/cours/… et
 * remplace dist/sitemap.xml. Aucune donnée d'élève, aucun appel réseau.
 */
import fs from 'node:fs';
import path from 'node:path';
import type { CurriculumChapter, CurriculumGradeLevel, CurriculumPoint, InteractiveExercise } from '../../src/lib/curriculum/types';
import { STEM_SUBJECTS } from '../../src/lib/curriculum/types';
import {
  cleanFormulasAndIndices,
  formatMathUnicode,
  latexCommandsToUnicode,
  renderKatexSafe,
  restoreLatexControls,
  splitFormulaLines,
  isDescriptiveFormula,
} from '../../src/components/common/MathRenderer';

/** Adresse publique du site (pas encore de nom de domaine : à changer ici le jour où il sera acheté). */
export const SITE = 'https://koanan-application.vercel.app';

/** Classes publiées, dans l'ordre d'affichage. Les anciens identifiants (premiere_a, terminale_a…) sont rangés sous A1. */
const GRADE_ORDER: CurriculumGradeLevel[] = [
  'seconde_c', 'seconde_a',
  'premiere_c', 'premiere_d', 'premiere_a1', 'premiere_a2',
  'terminale_c', 'terminale_d', 'terminale_a1', 'terminale_a2',
  'lmd_entd_l1', 'lmd_entd_l2', 'lmd_srit_l1', 'lmd_srit_l2',
];
const GRADE_ALIAS: Partial<Record<CurriculumGradeLevel, CurriculumGradeLevel>> = {
  premiere_a: 'premiere_a1',
  terminale_a: 'terminale_a1',
};
const GRADE_NAME: Partial<Record<CurriculumGradeLevel, string>> = {
  seconde_c: 'Seconde C', seconde_a: 'Seconde A',
  premiere_c: 'Première C', premiere_d: 'Première D', premiere_a1: 'Première A1', premiere_a2: 'Première A2',
  terminale_c: 'Terminale C', terminale_d: 'Terminale D', terminale_a1: 'Terminale A1', terminale_a2: 'Terminale A2',
  lmd_entd_l1: 'Licence 1 ENTD', lmd_entd_l2: 'Licence 2 ENTD', lmd_srit_l1: 'Licence 1 SRIT', lmd_srit_l2: 'Licence 2 SRIT',
};
const GRADE_SLUG: Partial<Record<CurriculumGradeLevel, string>> = {
  seconde_c: 'seconde-c', seconde_a: 'seconde-a',
  premiere_c: 'premiere-c', premiere_d: 'premiere-d', premiere_a1: 'premiere-a1', premiere_a2: 'premiere-a2',
  terminale_c: 'terminale-c', terminale_d: 'terminale-d', terminale_a1: 'terminale-a1', terminale_a2: 'terminale-a2',
  lmd_entd_l1: 'licence-1-entd', lmd_entd_l2: 'licence-2-entd', lmd_srit_l1: 'licence-1-srit', lmd_srit_l2: 'licence-2-srit',
};
/** Examen de fin de cycle, pour les titres (« … — Terminale D, Bac »). */
const GRADE_EXAM: Partial<Record<CurriculumGradeLevel, string>> = {
  terminale_c: 'Bac C', terminale_d: 'Bac D', terminale_a1: 'Bac A1', terminale_a2: 'Bac A2',
};

// ---------------------------------------------------------------------------------------------------------------
// Outils texte
// ---------------------------------------------------------------------------------------------------------------

const esc = (t: string) =>
  String(t ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function slugify(t: string): string {
  return String(t ?? '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[’']/g, '-')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 70)
    .replace(/-+$/g, '');
}

/** Texte brut (balises de titre, description, données structurées) : formules en symboles, sans « ** ». */
export function plain(t: string): string {
  const s = latexCommandsToUnicode(formatMathUnicode(restoreLatexControls(String(t ?? ''))));
  return s.replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
}

function clip(t: string, n: number): string {
  if (t.length <= n) return t;
  const cut = t.slice(0, n - 1);
  const sp = cut.lastIndexOf(' ');
  return `${cut.slice(0, sp > n * 0.6 ? sp : cut.length).replace(/[\s,;:.–-]+$/, '')}…`;
}

/** « Leçon 3 – Les fonctions » -> « Les fonctions » (le numéro est affiché à part). */
function chapterName(title: string): string {
  return plain(title).replace(/^(le[çc]on|chapitre|ch\.?)\s*\d+\s*[:–—.-]\s*/i, '').trim() || plain(title);
}

function boldify(escapedText: string, state: { bold: boolean }): string {
  if (!escapedText.includes('**')) return state.bold ? `<strong>${escapedText}</strong>` : escapedText;
  return escapedText
    .split('**')
    .map((piece, i) => {
      if (i > 0) state.bold = !state.bold;
      if (!piece) return '';
      return state.bold ? `<strong>${piece}</strong>` : piece;
    })
    .join('');
}

/** Texte de cours en HTML : mêmes règles que MathRenderer (formules KaTeX, gras « ** », retours à la ligne). */
export function rich(text: string): string {
  if (!text) return '';
  const pre = cleanFormulasAndIndices(restoreLatexControls(String(text)));
  const re = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\))/g;
  const state = { bold: false };
  let out = '';
  let last = 0;
  let m: RegExpExecArray | null;
  const textPart = (s: string) => boldify(esc(latexCommandsToUnicode(s)), state).replace(/\n/g, '<br>');
  while ((m = re.exec(pre)) !== null) {
    if (m.index > last) out += textPart(pre.slice(last, m.index));
    const raw = m[0];
    const display = raw.startsWith('$$') || raw.startsWith('\\[');
    const inner = raw.startsWith('$$') || raw.startsWith('\\[') || raw.startsWith('\\(') ? raw.slice(2, -2) : raw.slice(1, -1);
    const html = renderKatexSafe(inner, display);
    out += display ? `<span class="math-block">${html}</span>` : `<span class="math">${html}</span>`;
    last = re.lastIndex;
  }
  if (last < pre.length) out += textPart(pre.slice(last));
  return out;
}

function formulaHtml(formula: string): string {
  if (!formula) return '';
  if (isDescriptiveFormula(formula)) return `<div class="formula-text">${rich(formula)}</div>`;
  return splitFormulaLines(formula)
    .map((line) => `<div class="formula-line">${renderKatexSafe(line, false)}</div>`)
    .join('');
}

// ---------------------------------------------------------------------------------------------------------------
// Données
// ---------------------------------------------------------------------------------------------------------------

interface ChapterEntry {
  ch: CurriculumChapter;
  grade: CurriculumGradeLevel; // classe principale (URL canonique)
  grades: CurriculumGradeLevel[]; // toutes les classes qui suivent ce chapitre
  subjectSlug: string;
  slug: string;
  url: string; // chemin, avec « / » final
}

function normGrade(g: CurriculumGradeLevel): CurriculumGradeLevel {
  return GRADE_ALIAS[g] ?? g;
}

const SUBJECT_SHORT: Record<string, string> = { svt: 'SVT', lmd_oge: 'Organisation et gestion des entreprises (OGE)' };

function subjectName(id: string): string {
  return SUBJECT_SHORT[id] ?? (STEM_SUBJECTS as Record<string, { name: string }>)[id]?.name ?? id;
}

function subjectSlugOf(id: string): string {
  return id === 'lmd_oge' ? 'oge' : slugify(subjectName(id));
}

function orderFor(ch: CurriculumChapter, grade: CurriculumGradeLevel): number {
  return ch.orderForGrades?.[grade] ?? ch.order ?? 0;
}

/** Volet d'une matière double (chaque volet a sa propre numérotation de leçons). */
function voletOf(ch: CurriculumChapter): string | null {
  if (ch.subjectId === 'physique_chimie') return /_chimie_/.test(ch.id) ? 'Chimie' : 'Physique';
  if (ch.subjectId === 'histoire_geo') return /_geo(graphie)?_/.test(ch.id) ? 'Géographie' : /_hist(oire)?_/.test(ch.id) ? 'Histoire' : null;
  return null;
}

/** « Leçon 3 » ou « Chimie, leçon 3 ». */
function lessonLabel(ch: CurriculumChapter, grade: CurriculumGradeLevel): string {
  const v = voletOf(ch);
  return v ? `${v}, leçon ${orderFor(ch, grade)}` : `Leçon ${orderFor(ch, grade)}`;
}

const VOLET_RANK: Record<string, number> = { Physique: 0, Chimie: 1, Histoire: 0, 'Géographie': 1 };

function pickQuestions(points: CurriculumPoint[], n: number): { q: InteractiveExercise; point: CurriculumPoint }[] {
  const ok = (e: InteractiveExercise) =>
    (e.type === 'mcq' || e.type === 'true_false') &&
    Array.isArray(e.options) && e.options.length >= 2 &&
    typeof e.correctAnswerIndex === 'number' && e.options[e.correctAnswerIndex] !== undefined &&
    !e.visualSchema && !e.codeSnippet && e.prompt && e.prompt.length < 400;
  const res: { q: InteractiveExercise; point: CurriculumPoint }[] = [];
  // Une question par mini-leçon (les premières), pour donner un aperçu de tout le chapitre
  for (let round = 0; res.length < n && round < 3; round++) {
    for (const point of points) {
      if (res.length >= n) break;
      const list = (point.exercises ?? []).filter(ok);
      const q = list[round];
      if (q) res.push({ q, point });
    }
  }
  return res;
}

// ---------------------------------------------------------------------------------------------------------------
// Gabarit HTML
// ---------------------------------------------------------------------------------------------------------------

const CSS = `
:root{--blue:#2563EB;--ink:#0f172a;--muted:#475569;--line:#e2e8f0;--soft:#f1f5f9;--bg:#f8fafc}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:var(--ink);background:var(--bg);line-height:1.6}
a{color:var(--blue)}
.top{background:#fff;border-bottom:1px solid var(--line);position:sticky;top:0;z-index:5}
.top .in{max-width:880px;margin:0 auto;padding:10px 16px;display:flex;align-items:center;gap:12px}
.brand{display:flex;align-items:center;gap:8px;font-weight:800;font-size:18px;color:var(--ink);text-decoration:none;letter-spacing:.02em}
.brand img{width:30px;height:30px;border-radius:8px}
.top .cta{margin-left:auto}
.btn{display:inline-block;background:var(--blue);color:#fff;text-decoration:none;font-weight:700;border-radius:12px;padding:10px 16px;font-size:15px}
.btn:hover{background:#1d4ed8}
main{max-width:880px;margin:0 auto;padding:18px 16px 40px}
.crumbs{font-size:13px;color:var(--muted);margin:4px 0 14px}
.crumbs a{color:var(--muted);text-decoration:none}
.crumbs a:hover{text-decoration:underline}
.kicker{font-size:13px;font-weight:700;color:var(--blue);text-transform:uppercase;letter-spacing:.06em;margin:0}
h1{font-size:28px;line-height:1.25;margin:6px 0 10px}
h2{font-size:20px;margin:30px 0 10px}
h3{font-size:16px;margin:0 0 4px}
.lead{font-size:17px;color:#1e293b}
.card{background:#fff;border:1px solid var(--line);border-radius:16px;padding:16px 18px;margin:12px 0}
ol.lessons{list-style:none;padding:0;margin:0;counter-reset:l}
ol.lessons li{counter-increment:l;position:relative;padding:10px 0 10px 44px;border-bottom:1px solid var(--soft)}
ol.lessons li:last-child{border-bottom:0}
ol.lessons li::before{content:counter(l);position:absolute;left:0;top:10px;width:30px;height:30px;border-radius:50%;background:#dbeafe;color:#1e40af;font-weight:800;display:flex;align-items:center;justify-content:center;font-size:14px}
ol.lessons p{margin:0;color:var(--muted);font-size:15px}
.rule{border-left:5px solid #f59e0b;background:#fffbeb}
.rule p{margin:0;font-weight:600}
.formula{background:var(--soft);border-radius:12px;padding:12px;text-align:center;margin-top:10px;overflow-x:auto}
.formula .name{font-size:13px;color:var(--muted);margin-bottom:6px}
.formula-line{padding:3px 0}
.example .statement{font-weight:600}
.example ol{padding-left:20px}
.example li{margin:6px 0}
.conclusion{background:#ecfdf5;border-radius:12px;padding:10px 12px;font-weight:600;color:#065f46}
.quiz .opts{list-style:none;padding:0;margin:8px 0}
.quiz .opts li{border:1px solid var(--line);border-radius:10px;padding:8px 12px;margin:6px 0;background:#fff}
details{margin-top:6px}
summary{cursor:pointer;color:var(--blue);font-weight:700}
.answer{background:#eff6ff;border-radius:10px;padding:10px 12px;margin-top:8px}
.more{background:linear-gradient(135deg,#1e3a8a,#2563eb);color:#fff;border:0}
.more h2{margin:0 0 6px;color:#fff}
.more p{margin:0 0 12px;opacity:.95}
.more .btn{background:#fff;color:#1e3a8a}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px}
.grid a{display:block;background:#fff;border:1px solid var(--line);border-radius:14px;padding:12px 14px;text-decoration:none;color:var(--ink);font-weight:700}
.grid a span{display:block;font-weight:400;color:var(--muted);font-size:13px}
.grid a:hover{border-color:var(--blue)}
ul.chapters{list-style:none;padding:0;margin:0}
ul.chapters li{padding:8px 0;border-bottom:1px solid var(--soft)}
ul.chapters li:last-child{border-bottom:0}
ul.chapters small{color:var(--muted)}
.nav{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:18px;font-size:15px}
.math-block{display:block;text-align:center;overflow-x:auto;margin:8px 0}
.math .katex,.formula .katex{font-size:1.05em}
footer{max-width:880px;margin:0 auto;padding:20px 16px 40px;color:var(--muted);font-size:13px;border-top:1px solid var(--line)}
@media (max-width:520px){h1{font-size:23px}.top .btn{padding:8px 12px;font-size:14px}}
`;

function layout(opts: {
  title: string;
  description: string;
  pathName: string;
  body: string;
  jsonLd: object[];
  katex?: boolean;
}): string {
  const url = `${SITE}${opts.pathName}`;
  const ld = opts.jsonLd.map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('\n');
  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(opts.title)}</title>
<meta name="description" content="${esc(opts.description)}">
<link rel="canonical" href="${esc(url)}">
<meta name="robots" content="index,follow">
<meta name="theme-color" content="#2563EB">
<link rel="icon" type="image/png" href="/favicon-32x32.png">
<meta property="og:type" content="article">
<meta property="og:site_name" content="KONAN">
<meta property="og:locale" content="fr_FR">
<meta property="og:title" content="${esc(opts.title)}">
<meta property="og:description" content="${esc(opts.description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${SITE}/og-konan.png">
<meta name="twitter:card" content="summary_large_image">
${opts.katex ? '<link rel="stylesheet" href="/cours/katex/katex.min.css">' : ''}
<style>${CSS.replace(/\n/g, '')}</style>
${ld}
</head>
<body>
<header class="top"><div class="in">
<a class="brand" href="/cours/"><img src="/logo192.png" alt="" width="30" height="30">KONAN</a>
<a class="btn cta" href="/">Ouvrir l’application</a>
</div></header>
<main>
${opts.body}
</main>
<footer>
<p><strong>KONAN</strong> — cours guidés et animés, exercices corrigés et planning de révision pour le lycée (Seconde, Première, Terminale) et la licence. <a href="/">Commencer gratuitement</a> · <a href="/cours/">Tous les cours</a></p>
</footer>
</body>
</html>
`;
}

function crumbsHtml(items: { name: string; href?: string }[]): string {
  return `<nav class="crumbs" aria-label="Fil d’Ariane">${items
    .map((it) => (it.href ? `<a href="${esc(it.href)}">${esc(it.name)}</a>` : `<span>${esc(it.name)}</span>`))
    .join(' › ')}</nav>`;
}

function crumbsLd(items: { name: string; href?: string }[], selfPath: string): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${SITE}${it.href ?? selfPath}`,
    })),
  };
}

const ORG = { '@type': 'Organization', name: 'KONAN', url: `${SITE}/` };

// ---------------------------------------------------------------------------------------------------------------
// Pages
// ---------------------------------------------------------------------------------------------------------------

function chapterPage(e: ChapterEntry, siblings: ChapterEntry[]): string {
  const { ch, grade } = e;
  const gName = GRADE_NAME[grade] ?? grade;
  const sName = subjectName(ch.subjectId);
  const name = chapterName(ch.title);
  const exam = GRADE_EXAM[grade];
  const otherGrades = e.grades.filter((g) => g !== grade).map((g) => GRADE_NAME[g] ?? g);
  const classes = [gName, ...otherGrades].join(', ');
  const points = [...(ch.points ?? [])].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  const first = points.find((p) => p.workedExample?.statement) ?? points[0];
  const rulePoint = points.find((p) => p.keyRule) ?? first;
  const formula = (first?.formula ?? first?.formulas?.[0]) || null;
  const questions = pickQuestions(points, 3);
  const totalQuestions = points.reduce((n, p) => n + (p.exercises?.length ?? 0), 0);

  const title = clip(`${name} — ${sName} ${gName}${exam ? ` (${exam})` : ''} : cours et exercices | KONAN`, 95);
  const description = clip(`${sName}, ${classes}, ${lessonLabel(ch, grade).toLowerCase()} : ${plain(ch.summary)}`, 158);
  const crumbs = [
    { name: 'Cours', href: '/cours/' },
    { name: gName, href: `/cours/${GRADE_SLUG[grade]}/` },
    { name: sName, href: `/cours/${GRADE_SLUG[grade]}/${e.subjectSlug}/` },
    { name },
  ];

  const idx = siblings.indexOf(e);
  const prev = idx > 0 ? siblings[idx - 1] : null;
  const next = idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : null;

  let body = crumbsHtml(crumbs);
  body += `<p class="kicker">${esc(sName)} · ${esc(classes)} · ${lessonLabel(ch, grade)}</p>`;
  body += `<h1>${esc(name)}</h1>`;
  body += `<p class="lead">${rich(ch.summary)}</p>`;

  body += `<h2>Ce que tu vas apprendre (${points.length} mini-leçon${points.length > 1 ? 's' : ''})</h2>`;
  body += `<div class="card"><ol class="lessons">${points
    .map((p) => `<li><h3>${rich(p.title)}</h3><p>${rich(p.summary)}</p></li>`)
    .join('')}</ol></div>`;

  if (rulePoint?.keyRule || formula) {
    body += `<h2>À retenir</h2><div class="card rule">`;
    if (rulePoint?.keyRule) body += `<p>${rich(rulePoint.keyRule)}</p>`;
    if (formula?.formula) {
      body += `<div class="formula"><div class="name">${rich(formula.name)}</div>${formulaHtml(formula.formula)}${
        formula.note ? `<div class="name" style="margin-top:6px">${rich(formula.note)}</div>` : ''
      }</div>`;
    }
    body += `</div>`;
  }

  const ex = first?.workedExample;
  if (ex?.statement) {
    body += `<h2>Exemple corrigé : ${rich(ex.title || first.title)}</h2>`;
    body += `<div class="card example"><p class="statement">${rich(ex.statement)}</p>`;
    if (ex.methodSteps?.length) {
      body += `<ol>${ex.methodSteps.map((s) => `<li>${rich(String(s).replace(/^\s*\d+[.)]\s*/, ''))}</li>`).join('')}</ol>`;
    }
    if (ex.conclusion) body += `<div class="conclusion">${rich(ex.conclusion)}</div>`;
    body += `</div>`;
  }

  if (questions.length) {
    body += `<h2>Teste-toi</h2>`;
    body += questions
      .map(({ q }, i) => {
        const opts = q.options ?? [];
        const good = opts[q.correctAnswerIndex ?? 0];
        return `<div class="card quiz"><p><strong>Question ${i + 1}.</strong> ${rich(q.prompt)}</p><ul class="opts">${opts
          .map((o) => `<li>${rich(o)}</li>`)
          .join('')}</ul><details><summary>Voir la réponse</summary><div class="answer"><p><strong>Bonne réponse : ${rich(
          good,
        )}</strong></p>${q.explanation ? `<p>${rich(q.explanation)}</p>` : ''}</div></details></div>`;
      })
      .join('');
  }

  body += `<div class="card more"><h2>La suite dans KONAN</h2><p>Les ${points.length} mini-leçons de ce chapitre ${
    points.length > 1 ? 'sont expliquées' : 'est expliquée'
  } pas à pas, avec ${totalQuestions > 0 ? `${totalQuestions} questions corrigées, ` : ''}des exercices type devoir et un planning de révision fait pour toi.</p><a class="btn" href="/">Continuer la leçon dans l’application</a></div>`;

  body += `<div class="nav">${prev ? `<a href="${prev.url}">← ${esc(chapterName(prev.ch.title))}</a>` : '<span></span>'}${
    next ? `<a href="${next.url}">${esc(chapterName(next.ch.title))} →</a>` : ''
  }</div>`;
  body += `<p style="margin-top:18px"><a href="/cours/${GRADE_SLUG[grade]}/${e.subjectSlug}/">Tous les chapitres de ${esc(sName)} en ${esc(gName)}</a></p>`;

  const jsonLd: object[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: `${name} (${sName}, ${gName})`,
      description: clip(plain(ch.summary), 300),
      inLanguage: 'fr',
      educationalLevel: classes,
      about: sName,
      provider: ORG,
      url: `${SITE}${e.url}`,
      hasPart: points.map((p) => ({ '@type': 'LearningResource', name: plain(p.title), description: clip(plain(p.summary), 200) })),
    },
    crumbsLd(crumbs, e.url),
  ];

  return layout({ title, description, pathName: e.url, body, jsonLd, katex: true });
}

function subjectPage(grade: CurriculumGradeLevel, sId: string, sSlug: string, list: ChapterEntry[]): { path: string; html: string } {
  const gName = GRADE_NAME[grade] ?? grade;
  const sName = subjectName(sId);
  const p = `/cours/${GRADE_SLUG[grade]}/${sSlug}/`;
  const crumbs = [{ name: 'Cours', href: '/cours/' }, { name: gName, href: `/cours/${GRADE_SLUG[grade]}/` }, { name: sName }];
  let body = crumbsHtml(crumbs);
  body += `<p class="kicker">${esc(gName)}</p><h1>${esc(sName)} — ${esc(gName)} : cours et exercices</h1>`;
  body += `<p class="lead">Les ${list.length} chapitre${list.length > 1 ? 's' : ''} du programme de ${esc(sName)} en ${esc(gName)}, avec pour chacun un résumé, la règle à retenir, un exemple corrigé et des questions pour te tester.</p>`;
  body += `<div class="card"><ul class="chapters">${list
    .map((e) => `<li><a href="${e.url}"><strong>${lessonLabel(e.ch, grade)} — ${esc(chapterName(e.ch.title))}</strong></a><br><small>${esc(clip(plain(e.ch.summary), 170))}</small></li>`)
    .join('')}</ul></div>`;
  body += `<div class="card more"><h2>Révise avec KONAN</h2><p>Mini-leçons animées, questions corrigées, exercices type devoir et planning de révision.</p><a class="btn" href="/">Ouvrir l’application</a></div>`;
  return {
    path: p,
    html: layout({
      title: clip(`${sName} ${gName} : cours, résumés et exercices corrigés | KONAN`, 95),
      description: clip(`Tous les chapitres de ${sName} en ${gName} : ${list.map((e) => chapterName(e.ch.title)).join(', ')}.`, 158),
      pathName: p,
      body,
      jsonLd: [crumbsLd(crumbs, p)],
    }),
  };
}

function gradePage(grade: CurriculumGradeLevel, subjects: { sId: string; sSlug: string; list: ChapterEntry[] }[]): { path: string; html: string } {
  const gName = GRADE_NAME[grade] ?? grade;
  const p = `/cours/${GRADE_SLUG[grade]}/`;
  const crumbs = [{ name: 'Cours', href: '/cours/' }, { name: gName }];
  let body = crumbsHtml(crumbs);
  body += `<h1>Cours de ${esc(gName)}</h1>`;
  body += `<p class="lead">Choisis ta matière : résumés de chapitres, règles à retenir, exemples corrigés et questions d’entraînement.</p>`;
  body += `<div class="grid">${subjects
    .map((s) => `<a href="${p}${s.sSlug}/">${esc(subjectName(s.sId))}<span>${s.list.length} chapitre${s.list.length > 1 ? 's' : ''}</span></a>`)
    .join('')}</div>`;
  for (const s of subjects) {
    body += `<h2>${esc(subjectName(s.sId))}</h2><div class="card"><ul class="chapters">${s.list
      .map((e) => `<li><a href="${e.url}">${lessonLabel(e.ch, grade)} — ${esc(chapterName(e.ch.title))}</a></li>`)
      .join('')}</ul></div>`;
  }
  return {
    path: p,
    html: layout({
      title: clip(`Cours ${gName} : toutes les matières, résumés et exercices | KONAN`, 95),
      description: clip(`Cours de ${gName} : ${subjects.map((s) => subjectName(s.sId)).join(', ')}. Résumés, exemples corrigés et questions pour réviser.`, 158),
      pathName: p,
      body,
      jsonLd: [crumbsLd(crumbs, p)],
    }),
  };
}

function homePage(grades: { grade: CurriculumGradeLevel; count: number; subjects: number }[]): { path: string; html: string } {
  const p = '/cours/';
  const lycee = grades.filter((g) => !g.grade.startsWith('lmd_'));
  const lmd = grades.filter((g) => g.grade.startsWith('lmd_'));
  const tiles = (list: typeof grades) =>
    `<div class="grid">${list
      .map((g) => `<a href="/cours/${GRADE_SLUG[g.grade]}/">${esc(GRADE_NAME[g.grade] ?? g.grade)}<span>${g.subjects} matière${g.subjects > 1 ? 's' : ''} · ${g.count} chapitres</span></a>`)
      .join('')}</div>`;
  let body = crumbsHtml([{ name: 'Cours' }]);
  body += `<h1>Cours du lycée et de la licence, résumés et exercices corrigés</h1>`;
  body += `<p class="lead">KONAN t’aide à réviser chaque leçon du programme : résumé du chapitre, règle à retenir, exemple corrigé pas à pas et questions pour te tester. Dans l’application, chaque mini-leçon est expliquée en animation, avec des exercices type devoir et un planning de révision.</p>`;
  body += `<h2>Lycée</h2>${tiles(lycee)}`;
  if (lmd.length) body += `<h2>Licence</h2>${tiles(lmd)}`;
  body += `<div class="card more" style="margin-top:24px"><h2>Commence gratuitement</h2><p>Crée ton compte, choisis ta classe et KONAN prépare tes révisions.</p><a class="btn" href="/">Ouvrir l’application</a></div>`;
  return {
    path: p,
    html: layout({
      title: 'Cours Seconde, Première, Terminale et Licence : résumés et exercices corrigés | KONAN',
      description: 'Résumés de cours, règles à retenir, exemples corrigés et questions pour réviser : Maths, Physique-Chimie, SVT, Français, Histoire-Géo, Philosophie, du lycée à la licence.',
      pathName: p,
      body,
      jsonLd: [
        { '@context': 'https://schema.org', '@type': 'WebSite', name: 'KONAN', url: `${SITE}/`, inLanguage: 'fr' },
        { '@context': 'https://schema.org', ...ORG, logo: `${SITE}/logo192.png` },
      ],
    }),
  };
}

// ---------------------------------------------------------------------------------------------------------------
// Génération
// ---------------------------------------------------------------------------------------------------------------

export function generate(distDir: string, katexDir: string): { pages: number; chapters: number; warnings: string[] } {
  const warnings: string[] = [];
  const mods = import.meta.glob<{ CHAPTERS: CurriculumChapter[] }>('../../src/data/coursePacks/*.ts', { eager: true });

  const seen = new Set<string>();
  const entries: ChapterEntry[] = [];
  const usedUrls = new Set<string>();
  for (const [file, mod] of Object.entries(mods)) {
    for (const ch of mod.CHAPTERS ?? []) {
      if (!ch?.id || seen.has(ch.id)) continue;
      seen.add(ch.id);
      if (!ch.points?.length) continue;
      const grade = normGrade(ch.gradeLevel);
      if (!GRADE_SLUG[grade]) {
        warnings.push(`classe non publiée : ${ch.gradeLevel} (${ch.id}, ${path.basename(file)})`);
        continue;
      }
      const grades = [...new Set([grade, ...(ch.alsoForGrades ?? []).map(normGrade)])].filter((g) => GRADE_SLUG[g]);
      const subjectSlug = subjectSlugOf(ch.subjectId);
      if (!subjectSlug) {
        warnings.push(`matière inconnue : ${ch.subjectId} (${ch.id})`);
        continue;
      }
      const base = slugify(`${voletOf(ch) ?? ''}-lecon-${orderFor(ch, grade)}-${chapterName(ch.title)}`) || slugify(ch.id);
      let slug = base;
      let url = `/cours/${GRADE_SLUG[grade]}/${subjectSlug}/${slug}/`;
      for (let k = 2; usedUrls.has(url); k++) {
        slug = `${base}-${k}`;
        url = `/cours/${GRADE_SLUG[grade]}/${subjectSlug}/${slug}/`;
      }
      usedUrls.add(url);
      entries.push({ ch, grade, grades, subjectSlug, slug, url });
    }
  }

  // Regroupement par classe puis par matière (un chapitre partagé apparaît dans chaque classe, une seule URL)
  const byGrade = new Map<CurriculumGradeLevel, Map<string, ChapterEntry[]>>();
  for (const e of entries) {
    for (const g of e.grades) {
      if (!byGrade.has(g)) byGrade.set(g, new Map());
      const m = byGrade.get(g)!;
      const key = e.ch.subjectId;
      if (!m.has(key)) m.set(key, []);
      m.get(key)!.push(e);
    }
  }

  const out: { path: string; html: string }[] = [];
  const gradeSummary: { grade: CurriculumGradeLevel; count: number; subjects: number }[] = [];
  const subjectOrder = Object.keys(STEM_SUBJECTS);
  for (const grade of GRADE_ORDER) {
    const m = byGrade.get(grade);
    if (!m) continue;
    const subjects = [...m.entries()]
      .sort((a, b) => subjectOrder.indexOf(a[0]) - subjectOrder.indexOf(b[0]))
      .map(([sId, list]) => ({
        sId,
        sSlug: subjectSlugOf(sId),
        list: list.sort(
          (a, b) =>
            (VOLET_RANK[voletOf(a.ch) ?? ''] ?? 0) - (VOLET_RANK[voletOf(b.ch) ?? ''] ?? 0) ||
            orderFor(a.ch, grade) - orderFor(b.ch, grade) ||
            a.ch.title.localeCompare(b.ch.title),
        ),
      }));
    for (const s of subjects) {
      out.push(subjectPage(grade, s.sId, s.sSlug, s.list));
      for (const e of s.list) if (e.grade === grade) out.push({ path: e.url, html: chapterPage(e, s.list.filter((x) => x.grade === grade)) });
    }
    out.push(gradePage(grade, subjects));
    gradeSummary.push({ grade, count: subjects.reduce((n, s) => n + s.list.length, 0), subjects: subjects.length });
  }
  out.push(homePage(gradeSummary));

  // Écriture
  const coursDir = path.join(distDir, 'cours');
  fs.rmSync(coursDir, { recursive: true, force: true });
  for (const page of out) {
    const dir = path.join(distDir, ...page.path.split('/').filter(Boolean));
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), page.html, 'utf8');
  }

  // Feuille de style KaTeX + polices (formules des pages publiques)
  const kOut = path.join(coursDir, 'katex');
  fs.mkdirSync(path.join(kOut, 'fonts'), { recursive: true });
  fs.copyFileSync(path.join(katexDir, 'katex.min.css'), path.join(kOut, 'katex.min.css'));
  for (const f of fs.readdirSync(path.join(katexDir, 'fonts'))) {
    if (f.endsWith('.woff2') || f.endsWith('.woff')) fs.copyFileSync(path.join(katexDir, 'fonts', f), path.join(kOut, 'fonts', f));
  }

  // Plan du site complet
  const today = new Date().toISOString().slice(0, 10);
  const urls = ['/', ...out.map((p) => p.path)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod>${u === '/' ? '<priority>1.0</priority>' : u === '/cours/' ? '<priority>0.9</priority>' : ''}</url>`)
    .join('\n')}\n</urlset>\n`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml, 'utf8');

  return { pages: out.length, chapters: entries.length, warnings };
}
