import type { CurriculumPoint, OralStoryBeat, OralStorySpec } from '../../lib/curriculum/types';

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

/**
 * Retourne le récit oral structuré pour n'importe quelle mini-leçon d'Histoire-Géo (toutes classes).
 * - Utilise le récit dédié s'il existe déjà dans la mini-leçon (ex. avec illustrations studio).
 * - Sinon, découpe automatiquement les étapes ou l'explication du cours en scènes orales courtes.
 */
export function getOralStoryForPoint(point: CurriculumPoint, chapterTitle?: string): OralStorySpec {
  const existing = point.structuredSteps?.find((s) => Boolean(s.oralStory))?.oralStory;
  if (existing) return existing;

  const sceneKeys: OralStoryBeat['sceneKey'][] = ['village_chief', 'colonial_treaty', 'indirect_council'];
  const beats: OralStoryBeat[] = [];

  const steps = (point.structuredSteps || []).filter((s) => {
    if (s.exercise?.type === 'match') return false;
    const t = (s.stepTitle || '').toLowerCase();
    return !t.startsWith('retenir :') && !t.startsWith('retenir:');
  });

  if (steps.length > 0) {
    // Regrouper en au plus 4 scènes fluides pour garder un récit oral vif
    const selected = steps.slice(0, 4);
    selected.forEach((step, idx) => {
      const narration = cleanNarrationText(step.paragraphText);
      if (!narration) return;
      const img = step.visualSchema?.imageSrc || (idx === 0 ? point.visualSchema?.imageSrc : undefined);
      const alt = step.visualSchema?.imageAlt || (idx === 0 ? point.visualSchema?.imageAlt : undefined);
      beats.push({
        id: `${point.id}_beat_${idx + 1}`,
        sceneKey: sceneKeys[idx % sceneKeys.length],
        heading: `${idx + 1}. ${step.stepTitle || point.title}`,
        narration,
        caption: step.stepTitle || point.title,
        imageSrc: img,
        imageAlt: alt,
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
        imageSrc: idx === 0 ? point.visualSchema?.imageSrc : undefined,
        imageAlt: idx === 0 ? point.visualSchema?.imageAlt : undefined,
      });
    });
  }

  return {
    title: point.title,
    era: chapterTitle,
    beats,
    konanPrompt: `Tu as écouté l’histoire sur « ${point.title} ». Passe maintenant aux questions pour vérifier ce que tu as retenu !`,
  };
}
