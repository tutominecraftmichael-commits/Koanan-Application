/** « Piège : … » : l'étiquette de la feuille le dit déjà. */
export function withoutTrapWord(text: string): string {
  const t = text.replace(/^(?:[-•]\s*)?Pièges?(?: [a-zà-ÿ’' ]{0,24})?\s?:\s*/i, '');
  return t === text ? text : t.charAt(0).toUpperCase() + t.slice(1);
}
