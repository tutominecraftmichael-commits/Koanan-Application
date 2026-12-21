/**
 * Questions qui renvoient à un TEXTE que l'élève ne voit pas : « Le thème du sujet 1 est : »,
 * « Dans le texte de Giono… », « Selon le texte… », « Le raisonnement de cet extrait… »,
 * « Le fragment 2 montre… ». La question est posée seule à l'écran : le sujet, l'extrait ou le
 * poème n'y est pas. Règle KONAN : la question redonne elle-même ce qu'il faut (la citation, le
 * sujet, la phrase étudiée) ou parle d'« un texte de X qui… » en disant ce que dit ce texte.
 * (« Selon le cours », « selon la leçon » ne sont pas visés : ils renvoient au cours, pas à un texte.)
 *
 * Utilisé par `npm run check:cours` (scripts/checkVisuels.ts) et par contextDependence.ts.
 */
const DOC = String.raw`(texte|passage|extrait|poème|fragment|sujet|corpus|document)`;

export const MISSING_TEXT_REF = new RegExp(
  [
    // « sujet 1 », « texte 2 », « fragment 1 », « extrait B »
    String.raw`\b(sujet|texte|fragment|extrait|corpus|poème)s? (n°\s?)?(\d+|[A-D]|I{1,3}|IV)\b(?![,.]\d)`,
    // « Selon le texte », « D'après l'extrait », « cité par le texte »
    String.raw`\b([Ss]elon|[Dd]['’]après) (le|ce|cet|l['’]) ?${DOC}\b`,
    String.raw`\bcitée?s? (par|dans) (le|ce|cet|l['’]) ?${DOC}\b`,
    // « Dans le texte, … », « dans le texte de Locke », « Dans l'extrait des Châtiments »
    String.raw`\b[Dd]ans (le|ce|cet|l['’]) ?${DOC}(?=\s*,| (de |d['’]|des |du )\s?[A-ZÉ])`,
    String.raw`\b[Dd]ans le texte des? [a-zé]`,
    // « Le texte d'Epictète », « du poème de Lamartine », « le sujet de Georges Sand » (texte précis non donné)
    String.raw`\b([Ll]e|[Dd]u|[Ss]ur le|[Pp]our le) (texte|poème|passage|sujet|fragment) (de |d['’]) ?[A-ZÉ]`,
    String.raw`\b([Dd]ans|[Dd]e) l['’]extrait (de |d['’]|des |du ) ?[A-ZÉ]`,
    String.raw`\b(retenue?|formulée?|étudiée?) pour le (texte|passage|poème)\b`,
    String.raw`\b[Ll]e passage étudié\b`,
    // « le deuxième mouvement du texte », « la deuxième question de compréhension du sujet », « le centre 2 »
    String.raw`\b(premier|deuxième|second|troisième|dernier) (mouvement|paragraphe|centre d['’]intérêt|question de compréhension)s? (du|de ce) (texte|sujet|poème)\b`,
    String.raw`\b([Ll]e|[Dd]u|[Aa]u) centre \d\b`,
    String.raw`\b(dans |de )?l['’]axe \d\b`,
    String.raw`\b[Pp]aragraphe \d dans la structure du texte\b`,
    String.raw`^(Quel|Quelle) est (le|la) (thème|thèse|problème|problématique|consigne) du (sujet|texte|poème)( de production écrite)? \?`,
    String.raw`\bdans (ce|le) sujet \?`,
  ].join('|'),
);

/** « ce passage », « cet extrait », « ce texte », « ce vers »… sans citation assez longue pour le montrer. */
const DEMONSTRATIVE = /\b(ce|cet|cette) (passage|extrait|texte|poème|fragment|sujet|vers)\b/;
const LONG_QUOTE = /«[^»]{25,}»|“[^”]{25,}”/;

/** Les citations entre guillemets ne sont pas des renvois. */
const QUOTED = /«[^»]{0,400}»/g;

/** Le passage qui renvoie à un texte absent, ou null. */
export function missingTextRef(text: string | undefined | null): string | null {
  if (!text) return null;
  const bare = text.replace(QUOTED, '« »');
  const m = bare.match(MISSING_TEXT_REF);
  if (m) return m[0];
  const d = bare.match(DEMONSTRATIVE);
  if (d && !LONG_QUOTE.test(text)) return d[0];
  return null;
}
