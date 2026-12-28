/**
 * KONAN CALCULATOR — Activation ciblée et intelligente sur les QCM / Exercices de calcul.
 *
 * Règles :
 * 1. Si `question.allowCalculator === true` → affiche toujours.
 * 2. Si `question.allowCalculator === false` → masque toujours.
 * 3. Les matières purement juridiques ou littéraires (ex. Droit pénal des affaires, Droit numérique,
 *    Français, Philosophie, Anglais, Écriture créative, TEF, Développement personnel) ne montrent
 *    PAS la calculatrice (même si un texte cite un montant d'amende en FCFA ou un numéro d'article).
 * 4. Les matières purement scientifiques de calcul (Maths, Physique-Chimie, Analyse, Algèbre,
 *    Analyse convexe, Statistiques, Électrocinétique, Optique...) affichent la calculatrice.
 * 5. Les matières mixtes (Référencement Web, Marketing digital, Finances publiques, Comptabilité,
 *    Économie, Banque, Assurance, SVT, Géographie, Réseaux, Algorithmique, GRH...) l'affichent
 *    UNIQUEMENT lorsque l'énoncé ou les options demandent réellement un calcul.
 */

export interface CalculatorQuestionContext {
  allowCalculator?: boolean;
  subjectId?: string | null;
  subCategory?: string | null;
  subjectName?: string | null;
  chapterTitle?: string | null;
  prompt?: string | null;
  options?: string[] | null;
}

/** Matières purement textuelles / juridiques / littéraires : calculatrice masquée sauf allowCalculator: true. */
const PURE_TEXTUAL_SUBJECTS = new Set([
  'lmd_droit_penal_affaires',
  'lmd_intro_droit_num',
  'lmd_droit_numerique',
  'lmd_intro_droit',
  'lmd_sociologie_droit',
  'francais',
  'philosophie',
  'histoire',
  'lmd_tef',
  'lmd_ecriture_creative',
  'lmd_dev_perso',
  'lmd_anglais',
]);

/** Matières de calcul scientifique systématique. */
const ALWAYS_CALC_SUBJECTS = new Set([
  'maths',
  'numerique',
  'geometrie',
  'physique_chimie',
  'physique',
  'chimie',
  'lmd_algebre',
  'lmd_analyse',
  'lmd_analyse_2',
  'lmd_analyse_convexe',
  'lmd_stat_descriptive',
  'lmd_structures_algebriques',
  'lmd_geometrie_diff',
  'lmd_optique_geometrique',
  'lmd_pde',
  'lmd_electrostatique',
  'lmd_electrocinetique',
  'lmd_electronique_fondamentale',
  'lmd_electronique_numerique',
  'lmd_mecanique_point',
  'lmd_filtrage_analogique',
  'lmd_analyse_3',
  'lmd_thermodynamique',
  'lmd_microcontroleur',
]);

const TEXTUAL_NAME_RE = /\b(droit\s+p[ée]nal|droit\s+num[ée]rique|introduction\s+au\s+droit|philosophie|fran[çc]ais|anglais|litt[ée]rature|[ée]criture\s+cr[ée]ative)\b/i;
const STEM_NAME_RE = /\b(math[ée]matiques|maths|physique|chimie|alg[èe]bre|analyse\s+convexe|analyse\s+[23]|thermodynamique|filtrage|statistiques?|probabilit[ée]s?|[ée]lectrostatique|[ée]lectrocin[ée]tique|optique\s+g[ée]om[ée]trique|m[ée]canique)\b/i;

/** Indices forts de calcul dans l'énoncé ou les propositions. */
const CALC_VERB_OR_CONCEPT_RE = /\b(calcul(?:er|ez|e)|d[ée]termin(?:er|ez|e)\s+la\s+valeur|r[ée]soudre|combien|quantit[ée]|pression|concentration|amplitude|densit[ée]|d[ée]bit|IMC|quelle\s+est\s+(?:la\s+valeur|la\s+similarit[ée]|la\s+moyenne|la\s+probabilit[ée]|la\s+variance|la\s+d[ée]riv[ée]e|la\s+limite|la\s+norme|la\s+distance|la\s+part|la\s+marge|la\s+rentabilit[ée])|quel\s+est\s+(?:le\s+montant|le\s+taux|le\s+taux\s+de|le\s+co[ûu]t|le\s+r[ée]sultat|le\s+score|le\s+chiffre\s+d['’]affaires|le\s+b[ée]n[ée]fice|le\s+CTR|le\s+CPC|le\s+CPA|le\s+CPM|le\s+ROI|le\s+ROAS|le\s+solde)|pourcentage|probabilit[ée]|moyenne|[ée]cart[-\s]type|fraction|produit\s+scalaire|similarit[ée]\s+cosinus|[ée]quation|cos\s*\(|sin\s*\(|tan\s*\(|ln\s*\(|log\s*\()\b/i;

const LATEX_OR_MATH_FORMULA_RE = /(\$[^$\n]*[0-9+\-×÷*/=^\\][^$\n]*\$|\\(?:frac|dfrac|sqrt|cos|sin|tan|ln|log|sum|int)\b|[0-9]+\s*[×÷]\s*[0-9(]|√\s*[0-9(]|\b[0-9]+(?:,[0-9]+)?\s*%)/;

const NUMERIC_OPTION_RE = /^\s*[−\-+]?\s*\d+(?:[.,\s\u202F]\d+)*(?:\s*(?:%|FCFA|F\s*CFA|€|\$|km|m|cm|mm|kg|g|s|min|h|Hz|V|A|W|Ω|J|N|Pa|mol|L|bits?|octets?|Ko|Mo|Go|Mbps))?\s*$/i;

export function shouldShowCalculator(ctx: CalculatorQuestionContext | null | undefined): boolean {
  if (!ctx) return false;
  if (typeof ctx.allowCalculator === 'boolean') return ctx.allowCalculator;

  const subjectKey = String(ctx.subCategory || ctx.subjectId || '').trim().toLowerCase();
  const labelText = `${ctx.subjectName || ''} ${ctx.chapterTitle || ''}`.trim();

  // 1. Blocage strict sur les matières purement juridiques ou littéraires
  if (subjectKey && PURE_TEXTUAL_SUBJECTS.has(subjectKey)) {
    return false;
  }
  if (!subjectKey && TEXTUAL_NAME_RE.test(labelText)) {
    return false;
  }

  // 2. En Histoire-Géo : jamais en Histoire pure (dates telles que 1960, 1944 ne sont pas des calculs).
  //    Fondateur 2026-12-22 (« la calculatrice n'apparaît pas quand il s'agit de faire des calculs ») : aussi
  //    quand la question pose une question sur au moins deux nombres (amplitude thermique, heure GMT, balance
  //    commerciale, part de forêt disparue…).
  if (subjectKey === 'histoire_geo') {
    const prompt = String(ctx.prompt || '');
    if (CALC_VERB_OR_CONCEPT_RE.test(prompt) && /\d/.test(prompt)) return true;
    return countDataNumbers(prompt) >= 2 && QUESTION_RE.test(prompt);
  }

  // 3. Matières scientifiques de calcul pur
  if (subjectKey && ALWAYS_CALC_SUBJECTS.has(subjectKey)) {
    return true;
  }
  if (STEM_NAME_RE.test(labelText)) {
    return true;
  }

  // 4. Analyse intelligente de l'énoncé et des propositions (matières mixtes : SEO, Marketing, Finance, SVT, Algo, Réseaux...)
  const prompt = String(ctx.prompt || '');
  const options = Array.isArray(ctx.options) ? ctx.options : [];
  const combined = `${prompt}\n${options.join('\n')}`;

  if (LATEX_OR_MATH_FORMULA_RE.test(combined)) {
    // Vérifie qu'il y a au moins une opération ou question chiffrée réelle
    if (CALC_VERB_OR_CONCEPT_RE.test(prompt) || /[=+×÷\\]/.test(combined)) {
      return true;
    }
  }

  if (CALC_VERB_OR_CONCEPT_RE.test(prompt) && /\d/.test(combined)) {
    return true;
  }

  // Si au moins 3 options sur 4 sont numériques (ex: ['0,4', '0,8', '1', '4'], « 45 câbles », « IMC ≈ 22 (…) »)
  // ET que l'énoncé contient des données chiffrées (hors années isolées 19xx/20xx)
  const numericOptionsCount = options.filter((o) => NUMERIC_OPTION_RE.test(String(o || '')) || LEADING_NUMBER_OPTION_RE.test(String(o || ''))).length;
  if (options.length >= 3 && numericOptionsCount >= Math.ceil(options.length * 0.75) && countDataNumbers(prompt) >= 1) {
    return true;
  }

  // Données chiffrées dans l'énoncé (au moins deux nombres, hors années) : SVT (IMC, pression osmotique, quantité
  // d'ADN…), réseaux (débits, câbles), comptabilité, banque… (fondateur 2026-12-22)
  if (countDataNumbers(prompt) >= 2) {
    return true;
  }

  return false;
}

/** Question posée (et non simple affirmation à juger). */
const QUESTION_RE = /(\?|\b(?:quel(?:le)?s?|combien|calcul\w*)\b)/i;

/** Proposition qui commence par un nombre : « 45 câbles », « 14,6 unités… », « IMC ≈ 22 (corpulence normale) ». */
const LEADING_NUMBER_OPTION_RE = /^\s*(?:[A-Za-zÀ-ÿ]{1,6}\s*[≈=]\s*)?\$?\s*(?:environ\s+|d['’]environ\s+|de\s+)?[−\-+]?\s*\d/i;

/** Nombres de l'énoncé, sans les années (1500-2099) ni le code (`…`). */
function countDataNumbers(prompt: string): number {
  const clean = prompt
    .replace(/`[^`]*`/g, ' ')
    .replace(/\b(1[5-9]\d{2}|20\d{2})\b/g, ' ');
  return (clean.match(/\d+(?:[.,]\d+)?/g) || []).length;
}
