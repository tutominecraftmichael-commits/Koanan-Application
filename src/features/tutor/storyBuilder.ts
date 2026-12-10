import type { CurriculumPoint, OralStoryBeat, OralStorySpec } from '../../lib/curriculum/types';
import { COURSE_IMAGES } from '../../data/illustrations/courseImages';

const STORAGE_PREFIX = 'konan_heard_stories_v1_';

function readHeardSet(userId: string): Set<string> {
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${userId}`);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? new Set(arr.filter((x) => typeof x === 'string')) : new Set();
  } catch {
    return new Set();
  }
}

/** Indique si l'élève a déjà écouté le récit de cette mini-leçon. */
export function hasHeardStory(userId: string, pointId: string): boolean {
  if (!pointId) return false;
  return readHeardSet(userId).has(pointId);
}

/** Enregistre que l'élève a écouté/vu l'histoire de cette mini-leçon (les fois suivantes, on passe aux questions). */
export function markStoryHeard(userId: string, pointId: string): void {
  if (!pointId) return;
  try {
    const set = readHeardSet(userId);
    set.add(pointId);
    localStorage.setItem(`${STORAGE_PREFIX}${userId}`, JSON.stringify([...set]));
  } catch {
    // Stockage plein ou indisponible : sans gravité
  }
}

function cleanNarrationText(raw: string): string {
  return String(raw || '')
    .replace(/^[•\-*]\s+/gm, '')
    .replace(/\s*\n+\s*/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Trouve l'illustration associée à une mini-leçon dans COURSE_IMAGES ou sur ses étapes. */
function findPointFallbackImage(point: CurriculumPoint): { src: string; alt?: string } | undefined {
  if (point.visualSchema?.imageSrc) {
    return { src: point.visualSchema.imageSrc, alt: point.visualSchema.imageAlt };
  }
  for (const step of point.structuredSteps || []) {
    if (step.visualSchema?.imageSrc) {
      return { src: step.visualSchema.imageSrc, alt: step.visualSchema.imageAlt };
    }
    if (step.exercise?.courseVisualSchema?.imageSrc) {
      return { src: step.exercise.courseVisualSchema.imageSrc, alt: step.exercise.courseVisualSchema.imageAlt };
    }
    if (step.exercise?.id && COURSE_IMAGES[step.exercise.id]) {
      const ci = COURSE_IMAGES[step.exercise.id];
      return { src: ci.src, alt: ci.alt };
    }
  }
  const byPoint = Object.values(COURSE_IMAGES).find((im) => im.pointId === point.id);
  if (byPoint) return { src: byPoint.src, alt: byPoint.alt };
  return undefined;
}

/**
 * Retourne le récit oral structuré pour n'importe quelle mini-leçon d'Histoire-Géo (toutes classes).
 * - Utilise le récit dédié s'il existe déjà dans la mini-leçon (ex. avec illustrations studio).
 * - Sinon, découpe automatiquement les étapes ou l'explication du cours en scènes orales courtes,
 *   et rattache toute illustration studio générée (COURSE_IMAGES ou visualSchema) à côté du récit.
 */
export function getOralStoryForPoint(point: CurriculumPoint, chapterTitle?: string): OralStorySpec {
  const existing = point.structuredSteps?.find((s) => Boolean(s.oralStory))?.oralStory;
  if (existing) return existing;

  const sceneKeys: OralStoryBeat['sceneKey'][] = ['village_chief', 'colonial_treaty', 'indirect_council'];
  const beats: OralStoryBeat[] = [];
  const pointImg = findPointFallbackImage(point);

  const steps = (point.structuredSteps || []).filter((s) => {
    if (s.exercise?.type === 'match') return false;
    const t = (s.stepTitle || '').toLowerCase();
    return !t.startsWith('retenir :') && !t.startsWith('retenir:');
  });

  if (steps.length > 0) {
    const selected = steps.slice(0, 4);
    selected.forEach((step, idx) => {
      const narration = cleanNarrationText(step.paragraphText);
      if (!narration) return;
      const exImg = step.exercise?.id ? COURSE_IMAGES[step.exercise.id] : undefined;
      const img =
        step.visualSchema?.imageSrc ||
        step.exercise?.courseVisualSchema?.imageSrc ||
        exImg?.src ||
        pointImg?.src;
      const alt =
        step.visualSchema?.imageAlt ||
        step.exercise?.courseVisualSchema?.imageAlt ||
        exImg?.alt ||
        pointImg?.alt;
      // Pas d'image IA : la scène dessinée ou le schéma de l'étape (sinon ils n'apparaissaient qu'aux questions)
      const schema = !img ? (step.visualSchema || step.exercise?.courseVisualSchema || point.visualSchema) : undefined;
      beats.push({
        id: `${point.id}_beat_${idx + 1}`,
        sceneKey: sceneKeys[idx % sceneKeys.length],
        heading: `${idx + 1}. ${step.stepTitle || point.title}`,
        narration,
        caption: step.stepTitle || point.title,
        imageSrc: img,
        imageAlt: alt,
        ...(schema ? { visualSchema: schema } : {}),
      });
    });
  }

  if (beats.length === 0) {
    const paragraphs = String(point.conceptExplanation || point.summary || '')
      .split(/\n+/)
      .map(cleanNarrationText)
      .filter(Boolean)
      .slice(0, 4);

    const chunks = paragraphs.length > 0 ? paragraphs : [cleanNarrationText(point.summary || point.title)];
    chunks.forEach((txt, idx) => {
      beats.push({
        id: `${point.id}_p_${idx + 1}`,
        sceneKey: sceneKeys[idx % sceneKeys.length],
        heading: chunks.length > 1 ? `Partie ${idx + 1} sur ${chunks.length}` : point.title,
        narration: txt,
        caption: point.title,
        imageSrc: pointImg?.src,
        imageAlt: pointImg?.alt,
        ...(!pointImg && point.visualSchema ? { visualSchema: point.visualSchema } : {}),
      });
    });
  }

  return {
    title: point.title,
    era: chapterTitle,
    beats,
    konanPrompt: `Tu as lu l’histoire sur « ${point.title} ». Passe maintenant aux questions pour vérifier ce que tu as retenu !`,
  };
}
