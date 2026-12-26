/**
 * Petits outils de français pour les textes de l'appli (fondateur 2026-12-26 : « de Assurance » → « d'Assurance »).
 */

// Commence par une voyelle (ou un h muet) : « de » devient « d’ »
const VOWEL_START = /^[aeiouyhàâäéèêëîïôöùûüœæ]/i;
// h aspirés courants : on garde « de » (de Hongrois, de Hockey…)
const H_ASPIRE = /^(hongr|haut|hach|hasard|hockey|honte|hors|hand|harc|hibou|hollande)/i;

/** « de » + un nom, avec l'élision : deLabel('Assurance') → « d’Assurance », deLabel('Maths') → « de Maths ». */
export function deLabel(label: string): string {
  const s = String(label || '').trim();
  if (!s) return 'de';
  return VOWEL_START.test(s) && !H_ASPIRE.test(s) ? `d’${s}` : `de ${s}`;
}

/** Même chose avec une majuscule (début de phrase) : « D’Économie », « De Physique ». */
export function DeLabel(label: string): string {
  const s = deLabel(label);
  return s.charAt(0).toUpperCase() + s.slice(1);
}
