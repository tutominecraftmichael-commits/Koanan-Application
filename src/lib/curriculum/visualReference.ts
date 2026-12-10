/**
 * Textes qui renvoient à une illustration que l'élève ne voit pas : « Sur le schéma… »,
 * « D'après le tableau… », « la figure A », « Exemple d'annotation du schéma », « ci-dessous »…
 * Règle KONAN : un texte de cours ou une question ne parle jamais d'un schéma, d'une figure,
 * d'un tableau, d'une carte ou d'un arbre généalogique qui n'est pas affiché à côté.
 * On décrit le contenu en mots (ou on donne les données) à la place.
 *
 * Utilisé par `npm run check:cours` (scripts/checkVisuels.ts) et par le test de déblocage
 * (contextDependence.ts) : une question qui renvoie à une illustration absente n'y est jamais posée.
 */
const SEE = String.raw`(schéma|figure|graphique|photo|photographie|dessin|pedigree|arbre généalogique|électronographie|planche)`;
/** Mots qui font du « schéma » / de la « figure » une notion et non une illustration. */
const NOT_CONCEPT = String.raw`(?! (de Lewis|de Bernoulli|conventionnel|narratif|actantiel|argumentatif|quinaire|darwinien|du paragraphe|de style|de rimes|de signes?|de variations?|de valeurs|de proportionnalité|de contingence|de Venn|d['’]identité|en gamma|de Karnaugh|de vérité|suivant :))`;
/** « dans le tableau » n'est un renvoi que seul (« Dans le tableau, … ») ou suivi d'un tableau de cours non affiché. */
const TABLE_REF = String.raw`(?=\s*[,.;:?)]|\s*$| (de la leçon|de la série|de l['’]activité|de comparaison|de Loewi|de la somme|des dérivées|des fonctions|des opérations|des fréquences|des résultats|du quotient|du produit|récapitulatif|simplifié)\b)`;

export const MISSING_VISUAL_REF = new RegExp(
  [
    // Repères d'illustration : « figure A », « schéma 2 », « tableau 1 », « document 3 », « doc. 2 »
    String.raw`(?<!\bla )\bFigures? [A-Z0-9]\b`, // « la Figure 1 » = légende Word (cours de bureautique)
    String.raw`\bfigures? [A-Z0-9]\b`,
    String.raw`\b[Ss]chémas? [A-Z0-9]\b(?! [A-Z]\b)`, // pas les schémas de rimes « A B B A »
    String.raw`\b[Tt]ableau (\d+|I|II|III|IV)\b`,
    String.raw`\b[Dd]ocuments? \d+\b`,
    String.raw`\b[Dd]oc\. ?\d`,
    String.raw`\b[Cc]i-(dessous|dessus|contre)\b`,
    // « Sur le schéma… », « Dans la figure… », « D'après le graphique… »
    String.raw`\b([Ss]ur|[Dd]ans|[Dd]['’]après) (le|la|l['’]|ce|cette|les|ces) ?${SEE}s?\b${NOT_CONCEPT}`,
    String.raw`\b[Dd]['’]après (le|ce|les) tableaux?\b${NOT_CONCEPT}`,
    String.raw`\b([Ss]ur|[Dd]ans) le tableau\b${TABLE_REF}`,
    String.raw`\b([Ss]ur|[Dd]['’]après) la carte (de la|des|du|de) `,
    String.raw`\b(figure|schéma|tableau|carte|graphique|courbe|photo|dessin|document)s? de la leçon\b`,
    String.raw`\b[Aa]nnot(e|er|ez|ation)s? (du|le|de la|la) (schéma|figure|dessin)`,
    String.raw`\bexpérience \d du tableau\b`,
    String.raw`\b(Le|La|Les|Ce|Cette) (tableau|figure|schéma|carte|graphique|photo|document)s? ([A-Z0-9] )?(indique|montre|présente|donne|révèle|représente)nt?\b`,
    String.raw`\b(la|le) (figure|schéma|graphique|photo|dessin|carte) (proposée?|fournie?|ci-)`,
    String.raw`\bLire (la|le) (figure|schéma|carte|graphique|document|photo)\b${NOT_CONCEPT}`,
  ].join('|'),
);

/** Les citations entre guillemets (« Il était beau sur la photo ») ne sont pas des renvois. */
const QUOTED = /«[^»]{0,300}»/g;

/** Le passage qui renvoie à une illustration absente, ou null. */
export function missingVisualRef(text: string | undefined | null): string | null {
  if (!text) return null;
  const m = text.replace(QUOTED, '« »').match(MISSING_VISUAL_REF);
  return m ? m[0] : null;
}
