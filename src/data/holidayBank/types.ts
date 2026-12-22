/**
 * Banque de questions de l'Événement des Fêtes (fondateur 2026-12-22 : « il faut de nouvelles questions…
 * là, c'est trop facile »). Questions écrites à la main, plus difficiles que celles des mini-leçons
 * (plusieurs étapes, pièges classiques des devoirs), rangées par chapitre.
 * Règles : QCM à 4 propositions ou Vrai/Faux, question complète (toutes les données dans l'énoncé),
 * jamais de figure, de tableau ou de texte absent ; nombres décimaux avec la virgule (0{,}5).
 */
export interface HolidayBankItem {
  /** Identifiant unique, préfixe « hb_ ». */
  id: string;
  /** Chapitre du programme : la question ne sort que si l'élève a vu ce chapitre. */
  chapterId: string;
  type: 'mcq' | 'true_false';
  prompt: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export const VF = ['Vrai', 'Faux'];
