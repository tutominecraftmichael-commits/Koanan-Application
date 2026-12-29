/**
 * Le cours d'un rendez-vous avec KONAN (fondateur, 2026-12-29 : « il va faire le cours aussi, un petit résumé du cours ») :
 * une mini-leçon devient quelques idées à expliquer une par une, à réciter, puis un exemple à faire ensemble et
 * quelques lignes à écrire dans le cahier. Rien n'est inventé : tout vient des étapes écrites de la leçon.
 */
import type { CurriculumPoint, PointFormula, PointVisualSchema, StepKind, StructuredLessonStep } from './types';
import { dependsOnLessonContext } from './contextDependence';

export interface CourseIdea {
  /** Exercice de l'étape : sa question passe d'abord si l'idée n'est pas claire. */
  id: string;
  /** Toutes les questions de cette idée et de ses exemples. */
  ids: string[];
  kind?: StepKind;
  title: string;
  text: string;
  formula?: PointFormula;
  rule?: string;
  tip?: string;
  figure?: PointVisualSchema;
  /** Exemples du cours donnés juste après cette idée. */
  examples: { title: string; text: string; figure?: PointVisualSchema }[];
}

export interface WorkedCase { statement: string; steps: string[]; conclusion: string; figure?: PointVisualSchema }

const flat = (t: string | undefined) => (t || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

/** Titre affiché : sans « 1. » ni points de suspension ; coupé ou réduit à « La définition », il prend le nom de la leçon. */
function titleOf(step: StructuredLessonStep, point: CurriculumPoint): string {
  const t = (step.stepTitle || '').trim();
  if (!t || /(\.\.\.|…)$/.test(t) || /^(la )?définition$/i.test(t)) return point.title;
  return t.replace(/^\d+[.)]\s+/, '').replace(/\s*:$/, '');
}

/** Texte d'une étape sans sa première ligne quand elle répète le titre (« 1. Définition de la diagénèse : »). */
function textOf(step: StructuredLessonStep, title: string): string {
  const lines = (step.paragraphText || '').split('\n').map((l) => l.trim()).filter(Boolean);
  if (lines.length > 1 && flat(lines[0].replace(/^\d+[.)]\s+/, '')) === flat(title)) lines.shift();
  return lines.join('\n');
}

const figureOf = (step: StructuredLessonStep) => step.exercise?.courseVisualSchema ?? step.visualSchema;

/** Au-delà, deux étapes qui portent le même titre restent séparées. */
const MERGE_MAX = 620;

/** Les idées de la leçon, dans l'ordre du cours ; les répétitions des anciens cours sont enlevées. */
export function courseIdeas(point: CurriculumPoint): CourseIdea[] {
  const ideas: CourseIdea[] = [];
  const seenText = new Set<string>();
  const seenRule = new Set<string>([flat(point.keyRule)]);
  const seenFormula = new Set<string>();
  for (const step of point.structuredSteps || []) {
    // « Relier » : une question, pas une idée du cours. « Faux : … » : une correction rangée comme un cours.
    if (step.exercise?.type === 'match' || /^(faux|vrai)\s*[:.]/i.test(step.paragraphText || '')) continue;
    const title = titleOf(step, point);
    const text = textOf(step, title);
    if (!text || seenText.has(flat(text))) continue;
    seenText.add(flat(text));
    const last = ideas[ideas.length - 1];
    if (step.stepKind === 'exemple' && last) {
      last.examples.push({ title, text, figure: figureOf(step) });
      if (step.exercise) last.ids.push(step.exercise.id);
      continue;
    }
    const formula = step.formula && !seenFormula.has(step.formula.formula) ? step.formula : undefined;
    if (formula) seenFormula.add(formula.formula);
    const rule = step.keyRule && !seenRule.has(flat(step.keyRule)) ? step.keyRule : undefined;
    if (rule) seenRule.add(flat(rule));
    const same = ideas.find((i) => flat(i.title) === flat(title));
    if (same && same.text.length + text.length <= MERGE_MAX && !formula && !figureOf(step)) {
      same.text += `\n${text}`;
      if (step.exercise) same.ids.push(step.exercise.id);
      continue;
    }
    ideas.push({
      id: step.exercise?.id || `${point.id}_${ideas.length}`,
      ids: step.exercise ? [step.exercise.id] : [],
      kind: step.stepKind,
      title: same ? `${title} (suite)` : title,
      text,
      formula,
      rule,
      tip: step.konanTip?.replace(/^L['’]Astuce du Professeur Konan\s*:\s*/i, ''),
      figure: figureOf(step),
      examples: [],
    });
  }
  // Leçon faite presque seulement d'exemples (exercices type) : chaque exemple est une idée à part entière
  if (ideas.length < 3) {
    ideas.splice(0, ideas.length, ...ideas.flatMap((i) => [{ ...i, examples: [] }, ...i.examples.map((e, k) => ({ id: `${i.id}_ex${k}`, ids: [], kind: 'exemple' as const, ...e, examples: [] }))]));
  }
  // Figure écrite pour toute la leçon : sur la 2e idée, comme dans la mini-leçon
  if (point.visualSchema && ideas.length && !ideas.some((i) => i.figure || i.examples.some((e) => e.figure))) {
    ideas[Math.min(1, ideas.length - 1)].figure = point.visualSchema;
  }
  return ideas;
}

/** Le cours qui va avec une question ratée : l'idée de la leçon, sinon sa règle. */
export function courseOfQuestion(point: CurriculumPoint, exerciseId: string): CourseIdea | null {
  const idea = courseIdeas(point).find((i) => i.ids.includes(exerciseId));
  if (idea) return idea;
  return point.keyRule ? { id: point.id, ids: [], title: point.title, text: point.keyRule, examples: [] } : null;
}

/** Ce qu'un exemple nomme sans le montrer : numéros d'une légende, tableau, schéma ou document du livre, texte étudié. */
const UNSEEN_NUMBERS = /\b\d+ égale [a-zà-ü]{3,}|\b(?:légende|annotation) donne|\bnuméro \d+ du\b|\bligne du tableau\b|\btexte à trous\b|\bde l['’]item \d|\bon lit la courbe\b/i;
const UNSEEN_DOCUMENT = /(?<!\b(?:un|une) [^.;:]{0,80})\b(?:du|au|le|d['’]après le|selon le|sur le) (?:tableau(?! (?:périodique|de signes?|de variations?|d['’]avancement|de valeurs|de classification|trié|T\b|blanc))|graphique|schéma(?! (?:de Lewis|narratif|actantiel|relationnel))|document|croquis|diagramme|protocole)\b/i;
const UNSEEN_STATEMENT = [
  /\b(?:du|le|au) texte (?:«|["“]|d['’e]|[A-Z]{3,})/,
  /\bEn t['’]inspirant\b/i,
  /\bénoncé de la leçon\b/i,
  /\bMontre que l['’]extrait\b|\b(?:relevés|nombres) du texte\b|\bson plan détaillé\b|\bÀ partir d(?:u|es) (?:texte|tableau|graphique|documents?)\b/i,
  /\bSur l['’]enregistrement (?:mono|di|simul)|\b(?:tableau|texte|schéma) de l['’]activité\b|\binterprète (?:la|cette) courbe\b/i,
];

/** L'exemple parle-t-il d'une chose absente de l'écran ? Alors on passe directement aux exercices. */
function needsUnseen(id: string, statement: string, steps: string[], conclusion: string): boolean {
  if (dependsOnLessonContext(statement) || UNSEEN_STATEMENT.some((r) => r.test(statement))) return true;
  const answer = [...steps, conclusion].join('\n');
  if (UNSEEN_NUMBERS.test(answer)) return true;
  // LMD : le tableau d'un programme, le document qu'on tape, le diagramme qu'on dessine… sont l'exercice lui-même
  if (id.startsWith('lmd_')) return false;
  // Énoncé qui redonne ses valeurs (« Le tableau donne : 48 ; 67 ; 82,5… »), ou tableau que l'élève construit
  const given = (statement.match(/\d+/g) || []).length >= 4 || /\b(?:complète|dresse|construis|remplis) (?:le|un) tableau/i.test(statement);
  return UNSEEN_DOCUMENT.test(given ? '' : statement) || (!given && UNSEEN_DOCUMENT.test(answer));
}

/** L'exemple à faire ensemble : l'énoncé, puis une étape à la fois. */
export function workedCase(point: CurriculumPoint): WorkedCase | null {
  const w = point.workedExample;
  if (!w?.statement?.trim() || !w.methodSteps?.length) return null;
  const steps: string[] = [];
  for (const raw of w.methodSteps) {
    if (!raw.trim()) continue;
    // Ligne décalée : la suite du calcul de l'étape d'avant
    if (/^\s{2,}/.test(raw) && steps.length) { steps[steps.length - 1] += `\n${raw.trim()}`; continue; }
    steps.push(raw.trim().replace(/^(étape\s*)?\d+\s*[:.)]\s+/i, '').replace(/^étape\s*\d+\s*(?=\()/i, ''));
  }
  if (!steps.length || (!w.visualSchema && needsUnseen(point.id, w.statement, steps, w.conclusion || ''))) return null;
  return { statement: w.statement.trim(), steps, conclusion: (w.conclusion || '').trim(), figure: w.visualSchema };
}

export interface NotebookPage { title: string; lines: string[]; formulas: PointFormula[] }

/** Ce qu'on écrit dans le cahier : les lignes prévues par la leçon, sinon sa règle et ses formules. */
export function notebookPage(point: CurriculumPoint): NotebookPage {
  if (point.notebook?.length) return { title: point.title, lines: point.notebook, formulas: [] };
  const formulas = (point.formulas?.length ? point.formulas : point.formula ? [point.formula] : []).slice(0, 2);
  return { title: point.title, lines: [point.keyRule || point.summary].filter(Boolean), formulas };
}
