import type { CurriculumChapter, InteractiveExercise, PointVisualSchema } from '../../lib/curriculum/types';
import type { GeneratedScene } from './generatedScenes';
import { COURSE_IMAGES } from './courseImages';

/**
 * Figure(s) rattachée(s) à une question, repérée par l'identifiant ORIGINAL de l'exercice :
 * - course : figure de la fiche de cours de l'étape (elle enseigne la notion) ;
 * - question : figure affichée avec l'énoncé (ex: « lis la courbe »).
 */
export interface ExerciseIllustration {
  course?: PointVisualSchema;
  question?: PointVisualSchema;
}

/**
 * Matières qui reçoivent des scènes dessinées (personnages, décors) : UNIQUEMENT l'Histoire-Géographie
 * et la Philosophie (règle fixée par le fondateur le 2026-11-10). Les sciences et le Français gardent
 * seulement les figures tracées par le code (courbes, schémas, tableaux).
 */
export const SCENE_SUBJECTS: readonly string[] = ['histoire_geo', 'philosophie'];

const isSceneIllustration = (ill: ExerciseIllustration) =>
  Boolean(ill.course?.scene || ill.course?.sceneSpec || ill.question?.scene || ill.question?.sceneSpec);

/** Scènes générées (Gemini choisit, le moteur de KONAN dessine), au même format que les autres figures. */
const fromGeneratedScenes = (scenes: Record<string, GeneratedScene>): Record<string, ExerciseIllustration> => Object.fromEntries(
  Object.entries(scenes).map(([id, s]) => [
    id,
    { course: { type: 'custom_svg', scene: true, title: s.title, caption: s.caption, sceneSpec: s.spec } },
  ]),
);

/** Images illustrées générées à l'avance (toutes les matières, sans texte dans l'image). */
const IMAGE_ILLUSTRATIONS: Record<string, ExerciseIllustration> = Object.fromEntries(
  Object.entries(COURSE_IMAGES).map(([id, im]) => [
    id,
    { course: { type: 'custom_svg', title: im.title, caption: im.caption, imageSrc: im.src, imageAlt: im.alt } },
  ]),
);

/**
 * Fichiers de dessins, chargés AVEC le cours qui les utilise, jamais à l'ouverture de l'application
 * (≈ 620 Ko qu'un élève de Terminale téléchargeait pour rien, lot 3 du 2026-12-30).
 * L'ordre est l'ordre de priorité, le dernier gagne : scènes générées < scènes < figures de cours.
 * Les illustrations studio (COURSE_IMAGES, quelques Ko) passent toujours en dernier.
 */
const ILLUSTRATION_FILES = {
  generatedScenes: () => import('./generatedScenes').then((m) => fromGeneratedScenes(m.GENERATED_SCENES)),
  scenes: () => import('./scenes').then((m) => m.SCENE_ILLUSTRATIONS),
  maths_2de_c_numerique: () => import('./maths_2de_c_numerique').then((m) => m.MATHS_2DE_C_NUMERIQUE_ILLUSTRATIONS),
  geo_terminale: () => import('./geo_terminale').then((m) => m.GEO_TERMINALE_ILLUSTRATIONS),
  seconde_a: () => import('./seconde_a').then((m) => m.SECONDE_A_ILLUSTRATIONS),
} satisfies Record<string, () => Promise<Record<string, ExerciseIllustration>>>;
export type IllustrationFile = keyof typeof ILLUSTRATION_FILES;
export const ILLUSTRATION_FILE_NAMES = Object.keys(ILLUSTRATION_FILES) as IllustrationFile[];

/** Dessins utilisés par chaque paquet de cours. `npm run check:cours` (checkScenes) vérifie qu'aucun dessin n'est oublié. */
const FILES_BY_PACK: Record<string, IllustrationFile[]> = {
  seconde_maths: ['maths_2de_c_numerique', 'seconde_a'],
  seconde_physique_chimie: ['seconde_a'],
  seconde_svt: ['seconde_a'],
  seconde_francais: ['seconde_a'],
  seconde_histoire_geo: ['generatedScenes', 'scenes', 'seconde_a'],
  terminale_histoire_geo: ['generatedScenes', 'geo_terminale'],
  terminale_philosophie: ['generatedScenes', 'geo_terminale'],
};
export const illustrationFilesOf = (pack: string): readonly IllustrationFile[] => FILES_BY_PACK[pack] ?? [];

const loadedFiles = new Map<IllustrationFile, Record<string, ExerciseIllustration>>();
let ALL_ILLUSTRATIONS: Record<string, ExerciseIllustration> = IMAGE_ILLUSTRATIONS;

/** Contenu d'un fichier de dessins (une seule fois en mémoire). */
export async function loadIllustrationFile(name: IllustrationFile): Promise<Record<string, ExerciseIllustration>> {
  const known = loadedFiles.get(name);
  if (known) return known;
  const content = await ILLUSTRATION_FILES[name]();
  loadedFiles.set(name, content);
  ALL_ILLUSTRATIONS = Object.assign({}, ...ILLUSTRATION_FILE_NAMES.map((f) => loadedFiles.get(f) ?? {}), IMAGE_ILLUSTRATIONS);
  return content;
}

/** À attendre avant de servir les cours d'un paquet : sinon ses figures manqueraient. */
export async function loadIllustrationsFor(pack: string): Promise<void> {
  await Promise.all(illustrationFilesOf(pack).map(loadIllustrationFile));
}

/** Étapes déjà illustrées à la main (figure ou scène) : le générateur de scènes n'y touche pas. */
export async function loadHandmadeIllustrationIds(): Promise<ReadonlySet<string>> {
  const files = await Promise.all(ILLUSTRATION_FILE_NAMES.filter((f) => f !== 'generatedScenes').map(loadIllustrationFile));
  return new Set(files.flatMap((f) => Object.keys(f)));
}

function withIllustration(exercise: InteractiveExercise, scenesAllowed: boolean): InteractiveExercise {
  const ill = ALL_ILLUSTRATIONS[exercise.id];
  if (!ill) return exercise;
  if (!scenesAllowed && isSceneIllustration(ill)) return exercise;
  return {
    ...exercise,
    courseVisualSchema: ill.course ?? exercise.courseVisualSchema,
    visualSchema: ill.question ?? exercise.visualSchema,
  };
}

/**
 * Ajoute les figures dessinées au chapitre, AVANT le découpage en mini-leçons
 * (les identifiants d'exercices sont encore les identifiants d'origine).
 * Les dessins du paquet doivent être chargés avant (loadIllustrationsFor).
 * Ne modifie jamais les données importées : renvoie une copie.
 */
export function applyIllustrations(chapter: CurriculumChapter): CurriculumChapter {
  let touched = false;
  const scenesAllowed = SCENE_SUBJECTS.includes(chapter.subjectId);
  const points = chapter.points.map((point) => {
    const exercises = point.exercises?.map((ex) => {
      const next = withIllustration(ex, scenesAllowed);
      if (next !== ex) touched = true;
      return next;
    });
    const structuredSteps = point.structuredSteps?.map((step) => {
      const ex = withIllustration(step.exercise, scenesAllowed);
      if (ex === step.exercise) return step;
      touched = true;
      return { ...step, exercise: ex };
    });
    return { ...point, exercises: exercises ?? point.exercises, structuredSteps: structuredSteps ?? point.structuredSteps };
  });
  return touched ? { ...chapter, points } : chapter;
}
