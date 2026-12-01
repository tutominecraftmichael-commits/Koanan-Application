/**
 * Effets du bouton « Prêt » selon la matière (2026-12-01, touche personnelle du fondateur) : à la place des
 * étoiles, quelques symboles de la matière flottent doucement (maths : √, π, chiffres…). Peu nombreux, fins,
 * jamais encombrants. Matière inconnue : de petites étincelles.
 */
const strip = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const THEMES: Array<{ test: RegExp; symbols: string[] }> = [
  { test: /math|algebr|analyse|geometr|statisti|probab|denombr|logique math/, symbols: ['√', 'π', '7', '∑', 'x²', '÷'] },
  { test: /physique|chimie|\bpc\b|electr|optique|mecanique/, symbols: ['⚛', 'Ω', 'λ', 'H₂O', 'E=mc²', '∿'] },
  { test: /svt|biolog|science.*vie|geolog|ecolog/, symbols: ['ADN', '✿', 'O₂', '❦', '◌', '⟡'] },
  { test: /philo/, symbols: ['?', '∞', '«', '»', '☯', '¶'] },
  { test: /francais|litterat|lettres|expression/, symbols: ['A', 'é', '«', '»', '¶', 'Aa'] },
  { test: /anglais|english|espagnol|allemand|langue|arabe|italien|chinois/, symbols: ['Aa', 'Hi!', '¡', '¿', '&', '“'] },
  { test: /histoire|geo|edhc|citoyen/, symbols: ['⌖', 'N', '1960', '◎', '⚑', '⧗'] },
  { test: /info|algorith|programm|bureautique|reseau|numerique/, symbols: ['</>', '01', '{ }', '#', '⌘', '>_'] },
  { test: /econom|compta|gestion|marketing|management|finance|banque|assurance|droit/, symbols: ['%', '₣', '↗', '§', '∑', '€'] },
];

const SPARKLES = ['✦', '✧', '✦', '✧', '✦'];

/** Symboles à faire flotter pour une matière (5 au plus). */
export function subjectSymbols(subjectOrTitle: string | undefined): string[] {
  const s = strip(String(subjectOrTitle || ''));
  const theme = THEMES.find((t) => t.test.test(s));
  return (theme ? theme.symbols : SPARKLES).slice(0, 5);
}
