/**
 * Fil du haut de la mini-leçon, sans doublons (fondateur 2026-12-26) : avant, on lisait
 * « Intro au Management · Intro au Management · Chapitre 2 : Chapitre 2 : … » dans les cours LMD,
 * où la matière et le volet ont le même nom et où le titre du chapitre contient déjà « Chapitre 2 ».
 */

const norm = (s: string) => String(s || '')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

/** « Matière · Volet », ou seulement la matière quand le volet porte le même nom. */
export function subjectCrumb(subjectTitle: string, voletLabel: string): string {
  const a = String(subjectTitle || '').trim();
  const b = String(voletLabel || '').trim();
  if (!b || norm(a) === norm(b)) return a || b;
  if (!a) return b;
  return `${a} · ${b}`;
}

/**
 * Titre du chapitre sans « Chapitre 2 : » (ou « Chap. 2 - », « Ch 2. ») au début.
 * Avec `order` : enlève aussi « Leçon 2 : » quand ce numéro est celui du chapitre affiché à côté
 * (programme de lycée : « Chapitre 2 · Leçon 2 : Probabilité… » puis « Leçon 1 sur 6 » embrouillait).
 * Un numéro différent (« Ch. 1 » et « Leçon 3 ») est gardé : c'est le numéro du cours en classe.
 */
export function cleanChapterTitle(title: string, order?: number): string {
  const t = String(title || '').trim();
  // Chiffres romains en majuscules seulement (« Chapitre Introduction » reste entier)
  let cleaned = t.replace(/^\s*(?:CHAPITRE|[Cc]hapitre|[Cc]hap\.?|[Cc]h\.?)\s*(?:\d+|[IVXLC]+\b)\s*[:.\-–—]?\s*/, '').trim();
  const lesson = /^\s*(?:LEÇON|[Ll]eçon|[Ll]econ)\s*(\d+)\s*[:.\-–—]\s*/.exec(cleaned);
  if (lesson && order !== undefined && Number(lesson[1]) === Number(order)) cleaned = cleaned.slice(lesson[0].length).trim();
  return cleaned || t;
}

/** « Ch. 2 : Titre du chapitre » (jamais « Chapitre 2 : Chapitre 2 »). */
export function chapterCrumb(order: number, title: string): string {
  const clean = cleanChapterTitle(title, order);
  return clean ? `Ch. ${order} : ${clean}` : `Ch. ${order}`;
}
