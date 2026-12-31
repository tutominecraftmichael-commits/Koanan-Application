/**
 * KONE retrouve la leçon dont l'élève parle (fondateur, 2026-12-31 : « qu'il soit plus intelligent ») : il explique
 * alors avec les mêmes mots, les mêmes notations et la même méthode que le cours de l'appli.
 * Recherche par mots, sur le téléphone, sans IA. Calcul pur (testé par scripts/testKone.ts).
 */
import type { CurriculumChapter, CurriculumPoint } from '../../lib/curriculum/types';

export interface FoundLesson { matiere: string; chapitre: string; lecon: string; texte: string; subjectId: string; pointId: string }

/** Mots trop courants pour reconnaître une leçon. */
const COMMON = new Set((
  'les des une dans pour avec sans sur sous par que qui quoi dont est sont etre avoir fait faire faut comme plus moins tres bien mal pas ne non oui son ses mon mes ton tes notre votre leur leurs '
  + 'cette ces cet elle elles ils nous vous moi toi lui entre vers chez puis donc alors mais car aussi meme tout toute tous toutes quel quelle quels quelles comment pourquoi quand combien '
  + 'comprends comprend comprendre compris explique expliquer explication aide aider cours lecon exercice exercices question reponse exemple professeur prof devoir interro bonjour salut merci '
  + 'peux peut veux veut dois doit dit dire sais savoir trouver trouve calcule calculer donne donner soit soient ainsi deux trois quatre cinq premier premiere second rien toujours encore jamais juste mots simples simple '
  + 'maths math physique chimie svt histoire geographie francais philosophie matiere notion chapitre partie etape utiliser selon cas etc suis suit vais ecrire ecris lire faisons aime parle parler regarde montre voir besoin probleme texte chose choses verifier verifie verification entraine entrainer continue continuer autre petit petite nouvelle nouveau corrige corriger resultat facile difficile'
).split(' '));

const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae');
const singular = (w: string) => (w.length > 4 ? w.replace(/(?:s|x)$/, '') : w);

export function wordsOf(text: string): string[] {
  const clean = plain(text).replace(/\$[^$]*\$/g, ' ').replace(/\\[a-z]+/g, ' ');
  return (clean.match(/[a-z]{3,}/g) || []).filter((w) => !COMMON.has(w)).map(singular).filter((w) => w.length >= 3 && !COMMON.has(w));
}

/** Même mot (1), même famille (« dérivée » / « dérivabilité » : 0,6), ou rien. */
function kin(a: string, b: string): number {
  if (a === b) return 1;
  if (a.length < 5 || b.length < 5) return 0;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  return i >= 5 && i >= 0.6 * Math.min(a.length, b.length) ? 0.6 : 0;
}

interface Entry { matiere: string; subjectId: string; chapter: CurriculumChapter; point: CurriculumPoint; words: Map<string, number> }
export interface LessonIndex { entries: Entry[]; rarity: Map<string, number> }

/** Mots des leçons d’une matière (une matière à la fois : le téléphone reste fluide). */
export function indexSubject(matiere: string, chapters: CurriculumChapter[]): Entry[] {
  const entries: Entry[] = [];
  for (const chapter of chapters) for (const point of chapter.points) {
    const words = new Map<string, number>();
    const add = (text: string | undefined, weight: number) => { for (const w of wordsOf(text || '')) if ((words.get(w) || 0) < weight) words.set(w, weight); };
    add(point.title, 4);
    add(chapter.title, 2.5);
    for (const f of [...(point.formulas || []), ...(point.formula ? [point.formula] : [])]) add(f.name, 2);
    for (const s of point.structuredSteps || []) add(s.stepTitle, 1.6);
    add(point.summary, 1.2);
    add(point.keyRule, 1);
    entries.push({ matiere, subjectId: chapter.subjectId, chapter, point, words });
  }
  return entries;
}

export function buildLessonIndex(entries: Entry[]): LessonIndex {
  const seen = new Map<string, number>();
  for (const e of entries) for (const w of e.words.keys()) seen.set(w, (seen.get(w) || 0) + 1);
  const rarity = new Map([...seen].map(([w, n]) => [w, Math.log((entries.length + 1) / n)]));
  return { entries, rarity };
}

const SUBJECT_WORDS: [RegExp, RegExp][] = [
  [/\bmaths?\b|mathematique/, /math/], [/physique/, /physique/], [/chimie/, /chimi|physique/], [/\bsvt\b|biologie/, /svt|vie|biolog/],
  [/histoire/, /histoire/], [/geographie|\bgeo\b/, /geo/], [/francais/, /francais/], [/\bphilo/, /philo/],
];

/** Texte court de la leçon : l'essentiel d'abord (résumé, formules, règle), puis le cours étape par étape. */
export function lessonText(point: CurriculumPoint, max: number): string {
  const formulas = [...(point.formulas || []), ...(point.formula ? [point.formula] : [])];
  const parts = [
    point.summary,
    ...formulas.slice(0, 4).map((f) => `${f.name} : ${f.formula}${f.note ? ` (${f.note})` : ''}`),
    point.keyRule,
    ...(point.structuredSteps || []).map((s) => `${s.stepTitle} : ${s.paragraphText}`),
    point.structuredSteps?.length ? '' : point.conceptExplanation,
  ].map((t) => String(t || '').trim()).filter(Boolean);
  let out = '';
  for (const p of parts) {
    if (out.includes(p)) continue;
    const next = out ? `${out}\n${p}` : p;
    if (next.length <= max) { out = next; continue; }
    if (!out || max - out.length > 160) {
      // Coupé à une fin de phrase, jamais au milieu d'une formule
      const room = p.slice(0, max - out.length - 1);
      const ends = [...room.matchAll(/[.!?](?=\s)/g)].map((m) => (m.index ?? 0) + 1).filter((i) => (room.slice(0, i).match(/\$/g) || []).length % 2 === 0);
      if (ends.length) out = `${out ? `${out}\n` : ''}${room.slice(0, ends[ends.length - 1])}`;
    }
    break;
  }
  return out;
}

/**
 * Leçons de la classe qui parlent de la question (0, 1 ou 2). `matiere` et `skipTitle` : la leçon d'où vient l'élève,
 * déjà envoyée avec son texte. Rien de sûr : liste vide, KONE répond avec ses connaissances.
 */
export function findLessons(index: LessonIndex, query: string, { matiere = '', skipTitle = '' } = {}): FoundLesson[] {
  const asked = [...new Set(wordsOf(query))].slice(0, 60);
  if (!asked.length || !index.entries.length) return [];
  const vocabulary = [...index.rarity.keys()];
  // Chaque mot de la question, avec les mots de la même famille dans les cours
  const terms = asked.map((w) => vocabulary.map((v) => ({ v, k: kin(w, v) })).filter((m) => m.k > 0)).filter((m) => m.length);
  if (!terms.length) return [];
  const weightOf = (matches: { v: string; k: number }[]) => Math.max(...matches.map((m) => (index.rarity.get(m.v) || 0) * m.k));
  const total = terms.reduce((s, m) => s + weightOf(m), 0) || 1;
  const flat = plain(`${matiere} ${query}`);
  const wanted = SUBJECT_WORDS.filter(([q]) => q.test(flat)).map(([, s]) => s);
  const scored = index.entries.map((e) => {
    let score = 0;
    let title = 0;
    let covered = 0;
    for (const matches of terms) {
      let best = 0;
      let strong = false;
      for (const { v, k } of matches) {
        const weight = e.words.get(v);
        if (!weight) continue;
        const s = weight * k * (index.rarity.get(v) || 0);
        if (s > best) { best = s; strong = weight >= 2.5; }
      }
      score += best;
      if (strong) title += best;
      if (best > 0) covered += weightOf(matches);
    }
    // « système d'équations » : la leçon qui parle des DEUX mots passe devant celle qui n'en cite qu'un
    const share = covered / total;
    score *= 0.6 + 0.4 * share;
    const subject = plain(`${e.matiere} ${e.subjectId}`);
    if (wanted.length) score *= wanted.some((s) => s.test(subject)) ? 1.35 : 0.6;
    return { e, score, title, share };
  }).filter((x) => x.title >= 5 && x.score >= 8 && (terms.length > 5 || x.share >= 0.55)).sort((a, b) => b.score - a.score);
  const [first, second] = scored;
  if (!first || first.e.point.title === skipTitle) return [];
  const kept = second && second.score >= first.score * 0.7 && second.e.point.title !== skipTitle ? [first, second] : [first];
  return kept.map(({ e }, i) => ({ matiere: e.matiere, chapitre: e.chapter.title, lecon: e.point.title, texte: lessonText(e.point, i === 0 ? 1500 : 500), subjectId: e.subjectId, pointId: e.point.id })).filter((l) => l.texte);
}
