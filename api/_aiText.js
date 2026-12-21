/**
 * Qualité des textes écrits par l'IA (fondateur, 2026-12-21 : « dans les devoirs et chez KONE, on voit de
 * l'anglais mélangé au français, et des lignes de code »). Module pur, sans dépendance :
 *  - parseAiJson : lecture du JSON de Gemini SANS casser le LaTeX (« \frac » n'est plus lu « saut de page + rac ») ;
 *  - englishProblem : texte français qui contient de l'anglais (brouillon de l'IA, « Step 1 », « Answer »…) ;
 *  - codeProblem : bouts de code, de JSON ou de mise en page LaTeX qu'aucun écran ne sait afficher ;
 *  - stripEnglishLines : retire d'un message les lignes écrites en anglais (KONE).
 */

/*
 * Piège du JSON : « \f », « \t », « \b », « \r », « \n » sont des échappements VALIDES. « $\frac{1}{2} \times 3$ »
 * se lisait donc sans erreur en « saut de page + rac{1}{2} tabulation + imes 3 » : l'élève voyait « rac{1}{2} imes 3 ».
 * Avant la lecture, une barre est doublée (= gardée comme LaTeX) quand :
 *  - elle n'ouvre pas un échappement JSON (« \v », « \s », « \l », « \u » sans 4 chiffres hexadécimaux…) ;
 *  - « \b », « \f » sont suivis d'au moins deux lettres (\beta, \frac : personne n'écrit de caractère de contrôle) ;
 *  - « \t », « \r » sont suivis d'une minuscule (\times, \text, \theta, \right, \rho) ;
 *  - « \n » est suivi d'une vraie commande LaTeX (\neq, \nabla, \nu, \not…). Un retour à la ligne suivi d'un
 *    item « b) », « e) » ou d'un mot (« \nLa », « \nune ») reste un retour à la ligne.
 */
const N_COMMANDS = new Set(['neq', 'ne', 'nabla', 'nu', 'not', 'notin', 'newline', 'nleq', 'ngeq', 'neg', 'nmid', 'nexists',
  'nsubseteq', 'nsupseteq', 'nparallel', 'ncong', 'nsim', 'natural', 'nearrow', 'nwarrow', 'nleftarrow', 'nrightarrow',
  'nLeftarrow', 'nRightarrow', 'nLeftrightarrow', 'nleftrightarrow', 'ngtr', 'nless', 'nolimits', 'normalsize']);

export function protectLatexEscapes(text) {
  const s = String(text ?? '');
  let out = '';
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch !== '\\') { out += ch; continue; }
    const next = s[i + 1];
    if (next === undefined) { out += '\\\\'; continue; }
    if (next === '\\' || next === '"' || next === '/') { out += ch + next; i++; continue; }
    if (next === 'u' && /^[0-9a-fA-F]{4}$/.test(s.slice(i + 2, i + 6))) { out += ch + next; i++; continue; }
    const word = (s.slice(i + 1).match(/^[a-zA-Z]+/) || [''])[0];
    let latex;
    if (next === 'b' || next === 'f') latex = word.length > 1;
    else if (next === 't' || next === 'r') latex = /^[a-z]/.test(s[i + 2] || '');
    else if (next === 'n') latex = N_COMMANDS.has(word) && !(word === 'ne' && /^[).:\-]/.test(s[i + 3] || ''));
    else latex = true; // pas un échappement JSON : forcément du LaTeX (ou une barre égarée)
    if (latex) out += '\\\\';
    else { out += ch + next; i++; }
  }
  return out;
}

/** Caractères de contrôle restés dans un texte (ancienne lecture) : « \f » + « rac » redevient « \frac ». */
export function restoreLatexControls(t) {
  return String(t ?? '')
    .replace(/\u000C(?=[a-zA-Z])/g, '\\f')
    .replace(/\u0008(?=[a-zA-Z])/g, '\\b')
    .replace(/\t(?=(?:imes|ext|extbf|heta|an|au|o|op|riangle|ilde)\b)/g, '\\t')
    .replace(/\r(?=(?:ight|ho|angle|m|ceil|floor|ightarrow)\b)/g, '\\r');
}

/** JSON de l'IA, LaTeX protégé. Dernier recours : le texte tel quel. */
export function parseAiJson(text) {
  const raw = String(text ?? '').trim().replace(/^```(?:json)?\s*|\s*```$/g, '');
  try {
    return JSON.parse(protectLatexEscapes(raw));
  } catch (e) {
    try { return JSON.parse(raw); } catch { throw e; }
  }
}

// ---------------------------------------------------------------------------
// Anglais dans un texte français
// ---------------------------------------------------------------------------
// Petits mots anglais qui n'existent PAS en français. Exclus exprès car français aussi : a, as, on, en, but,
// second, correct, solution, question, format, final, do (la note), are (l'unité de surface), us (« us et coutumes »).
const EN_WORDS = new Set(('the and of to is was were be been with for this that these those which what when where who why how '
  + 'it its they them their there here we you your our will would should could must can cannot does did not from into '
  + 'than then therefore thus hence so because since while each every any some all both only also just very '
  + 'step steps answer answers find calculate compute given let '
  + 'check checking output constraint constraints draft reasoning thinking response student students '
  + 'explain explanation example wrong right first next now let\'s i\'m i\'ll it\'s don\'t '
  + 'have has had make makes using use used value values equation equations result results formula').split(/\s+/));

/** Mots du texte (hors formules $…$, commandes LaTeX, citations entre guillemets et sigles « IT »), en minuscules. */
function wordsOf(text) {
  const words = String(text ?? '')
    .replace(/\$[^$]*\$/g, ' ')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/«[^»]*»|“[^”]*”|"[^"]*"/g, ' ')
    .match(/[A-Za-zÀ-ÿ']+/g) || [];
  return words.filter((w) => !/^[A-Z]{2,}$/.test(w)).map((w) => w.toLowerCase());
}

/** Part d'anglais dans un texte : { en, total }. */
export function englishCount(text) {
  const w = wordsOf(text);
  return { en: w.filter((x) => EN_WORDS.has(x)).length, total: w.length };
}

/** Une ligne est-elle écrite en anglais ? (au moins 3 mots anglais et un tiers des mots) */
export function isEnglishLine(line) {
  const { en, total } = englishCount(line);
  return en >= 3 && en / Math.max(1, total) >= 0.3;
}

/**
 * Texte français qui contient de l'anglais ? Renvoie la raison (pour le journal), sinon ''.
 * Une ligne en anglais suffit ; sinon, 6 mots anglais au moins et 4 % du texte.
 */
export function englishProblem(text) {
  const lines = String(text ?? '').split(/\n+/);
  const bad = lines.find((l) => isEnglishLine(l));
  if (bad) return `ligne en anglais : « ${bad.trim().slice(0, 80)} »`;
  const { en, total } = englishCount(text);
  if (en >= 6 && en / Math.max(1, total) >= 0.04) return `${en} mots anglais sur ${total}`;
  return '';
}

/** Retire les lignes écrites en anglais (brouillon de l'IA au milieu d'un message). */
export function stripEnglishLines(text) {
  return String(text ?? '').split('\n').filter((l) => !isEnglishLine(l)).join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

// ---------------------------------------------------------------------------
// Code dans un texte destiné à l'élève
// ---------------------------------------------------------------------------
const CODE_PATTERNS = [
  [/```/, 'bloc de code ```'],
  [/\{\s*"[a-zA-Z_]+"\s*:/, 'morceau de JSON'],
  [/"\s*:\s*\[\s*\{/, 'morceau de JSON'],
  [/\\(?:begin|end)\s*\{\s*(?:tabular|table|figure|itemize|enumerate|center|document|description|minipage|verbatim|lstlisting)\b/, 'mise en page LaTeX'],
  [/\\(?:documentclass|usepackage|hline|item|section|subsection|textit|emph|includegraphics|caption|label|ref|cline|multicolumn)\b/, 'commande LaTeX de mise en page'],
  [/^\s*(?:def|import|from\s+\S+\s+import|print\(|console\.log|function\s+\w+\s*\(|const\s+\w+\s*=|let\s+\w+\s*=|var\s+\w+\s*=|return\s)/m, 'ligne de programme'],
  [/<\s*\/?\s*(?:script|style|table|tr|td|th|html|body)\b/i, 'balise HTML'],
];

/**
 * Bouts de code dans un texte ? Renvoie la raison, sinon ''.
 * `programming` : matière d'informatique, où le code fait partie du sujet (seul le JSON reste interdit).
 */
export function codeProblem(text, { programming = false } = {}) {
  const t = String(text ?? '');
  for (const [re, why] of CODE_PATTERNS) {
    if (programming && why !== 'morceau de JSON') continue;
    if (re.test(t)) return why;
  }
  return '';
}

/**
 * Message de KONE à l'élève, nettoyé avant affichage :
 *  - lignes « ``` » retirées (le contenu reste), lignes de JSON retirées (métadonnées qui ont fuité) ;
 *  - formules \( … \) et \[ … \] écrites en $…$ et $$…$$ (les seules que l'appli affiche) ;
 *  - lignes en anglais retirées (brouillon de l'IA), sauf si `keepEnglish` (cours d'anglais).
 */
export function cleanTutorText(text, { keepEnglish = false } = {}) {
  let t = String(text ?? '')
    .split('\n')
    .filter((l) => !/^\s*```/.test(l) && !/^\s*[{[]\s*"[a-zA-Z_]+"\s*:/.test(l))
    .join('\n')
    .replace(/\\\(([\s\S]+?)\\\)/g, (_, m) => `$${m.trim()}$`)
    .replace(/\\\[([\s\S]+?)\\\]/g, (_, m) => `$$${m.trim()}$$`);
  if (!keepEnglish) t = stripEnglishLines(t);
  return t.replace(/\n{3,}/g, '\n\n').trim();
}

/** Matières où l'anglais est attendu (cours d'anglais, programmation) : pas de contrôle de langue. */
export function englishExpected(matiere) {
  return /anglais|english|python|programmation/i.test(String(matiere ?? ''));
}

/** Matières d'informatique : le code fait partie du sujet. */
export function codeExpected(matiere) {
  return /python|programmation|algorithm|informatique|bureautique|réseaux/i.test(String(matiere ?? ''));
}
