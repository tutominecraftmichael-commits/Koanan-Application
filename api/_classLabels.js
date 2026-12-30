/**
 * Classe affichée aux autres élèves (ligue, amis, Entraide) : TOUJOURS choisie dans cette liste.
 *
 * Audit sécurité 2026-12-30 (lot 0) : le nom de la classe était envoyé par l'appli et montré tel quel à tous. Un
 * tricheur pouvait donc écrire ce qu'il voulait (insulte, numéro…) à côté de son nom. Maintenant le serveur le
 * déduit de l'identifiant de la classe (gradeLevel) ; un texte inconnu n'est jamais montré.
 *
 * Mêmes noms que GRADE_LABELS (src/lib/curriculum/curriculumMatcher.ts). Nouvelle classe : l'ajouter ICI AUSSI.
 * Le préfixe « _ » empêche Vercel d'en faire une route.
 */
export const CLASS_LABELS = {
  '6eme': '6ème',
  '5eme': '5ème',
  '4eme': '4ème',
  '3eme': '3ème',
  seconde_a: 'Seconde A',
  seconde_c: 'Seconde C',
  premiere_a: 'Première A',
  premiere_a1: 'Première A1',
  premiere_a2: 'Première A2',
  premiere_c: 'Première C',
  premiere_d: 'Première D',
  terminale_a: 'Terminale A',
  terminale_a1: 'Terminale A1',
  terminale_a2: 'Terminale A2',
  terminale_c: 'Terminale C',
  terminale_d: 'Terminale D',
  lmd_entd_l1: 'ENTD — Licence 1 (L1)',
  lmd_entd_l2: 'ENTD — Licence 2 (L2)',
  lmd_srit_l1: 'SRIT — Licence 1 (L1)',
  lmd_srit_l2: 'SRIT — Licence 2 (L2)',
  lmd_droit_l1: 'Droit RDC — Licence 1 (L1)',
  superieur_bts: 'BTS',
  superieur_lmd: 'Université (LMD)',
};

const keyOf = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
// Anciennes fiches : nom complet enregistré (souvent coupé à 20 caractères : « ENTD — Licence 1 (L1 »)
const BY_TEXT = new Map(Object.values(CLASS_LABELS).map((label) => [keyOf(label), label]));

/** Nom de la classe à partir de son identifiant (« terminale_d » → « Terminale D »), ou ''. */
export function classLabelOf(gradeLevel) {
  const id = String(gradeLevel || '').trim().toLowerCase();
  return Object.hasOwn(CLASS_LABELS, id) ? CLASS_LABELS[id] : '';
}

/**
 * Nom de classe sûr à montrer : l'identifiant d'abord, sinon l'ancien texte enregistré s'il est dans la liste.
 * Tout autre texte donne '' (rien n'est affiché).
 */
export function safeClassLabel(storedText, gradeLevel = '') {
  return classLabelOf(gradeLevel) || BY_TEXT.get(keyOf(storedText)) || '';
}
