/**
 * Questions qui renvoient à quelque chose qu'elles ne contiennent pas (« la série de l'exemple »,
 * « Avec ce contrat », « ci-dessus »…). Dans la mini-leçon, la carte de cours juste avant les éclaire ;
 * sorties de leur leçon (test de déblocage, entraînement d'un devoir), elles deviennent incompréhensibles.
 * Règle KONAN : chaque question redonne TOUTES ses données — celles-ci sont à réécrire.
 */
import { missingVisualRef } from './visualReference';
import { missingTextRef } from './textReference';

const CONTEXT_REF = new RegExp(
  [
    String.raw`\b(de|dans|par|selon|d['’]après|pour) l['’]exemple\b`,
    String.raw`l['’]exemple (de la leçon|du cours|précédent|ci-)`,
    'situation complexe',
    'situation de départ',
    String.raw`\b(de|dans) la leçon\b`,
    String.raw`\bdu cours\b`,
    'ci-dessus',
    'ci-dessous',
    String.raw`\bvu plus haut\b`,
    String.raw`\bavec ce (contrat|tarif|forfait)\b`,
    String.raw`\bce contrat\b`,
    String.raw`\bla même situation\b`,
    String.raw`\bmême (exemple|contrat|tableau|série|fonction)\b`,
    String.raw`l['’]étape précédente`,
    String.raw`à l['’]étape \d`,
    String.raw`\b(du|le) (tableau|graphique) précédent\b`,
    String.raw`la figure de la leçon`,
  ].join('|'),
  'i',
);

/** « cette fonction », « ce tableau », « ce texte »… sans rien qui les présente avant dans la question. */
const DEMONSTRATIVE = /(?<!\b(de|parmi) )\b(cette|ce|cet|ces) (fonction|suite|série|courbe|figure|tableau|graphique|texte|poème|extrait|document|schéma|arbre|expérience|montage|circuit|réaction|carte|équation|système)s?\b/i;
const INTRODUCED_BEFORE = /[«:$;.,?!]|\b(soit|définie?s?|on considère|voici)\b/i;

export function dependsOnLessonContext(prompt: string | undefined): boolean {
  if (!prompt) return false;
  if (CONTEXT_REF.test(prompt)) return true;
  // « Sur le schéma… », « D'après le tableau… » : l'illustration n'est jamais affichée dans un test
  if (missingVisualRef(prompt)) return true;
  // « Le thème du sujet 1 », « Selon le texte… » : le texte n'est jamais affiché non plus
  if (missingTextRef(prompt)) return true;
  const m = DEMONSTRATIVE.exec(prompt);
  return Boolean(m && !INTRODUCED_BEFORE.test(prompt.slice(0, m.index)));
}
