/**
 * KONAN V2 — Maîtrise par matière, chapitre et mini-leçon.
 *
 * Règles (validées par le fondateur le 2026-12-05, score réel exigé le 2026-12-06) :
 *  - % d'une mini-leçon = son score RÉEL de la dernière fois (étapes réussies du premier coup) ;
 *    faite avant cette mesure = score retrouvé dans la mémoire des réponses, sinon sans score (compte 0) ;
 *    jamais faite = 0.
 *  - % d'un chapitre = moyenne de ses mini-leçons ; % d'une matière = moyenne de ses chapitres.
 *  - Accès : avant de commencer, l'élève dit où en est son prof (« Ton prof en est à quel chapitre ? »).
 *    Les chapitres d'avant sont ouverts (révision libre), le chapitre du prof s'ouvre jusqu'à la
 *    prochaine mini-leçon, les chapitres suivants restent verrouillés (test de déblocage : lot C).
 *
 * Les cours de la classe doivent être chargés avant (loadCurriculumFor).
 */
import type { CurriculumChapter, CurriculumGradeLevel, StemSubCategory, StemSubjectId } from './types';
import { STEM_SUBJECTS } from './types';
import { getCurriculumChapters } from './curriculumRegistry';
import { getLmdAllowedSubjects, isLmdTrackGrade } from './lmdTracks';
import { getReviewMap } from './reviewMemory';
import { isMastered } from './chapterMastery';
import {
  defaultSubCategoryFor,
  getSubCategoryName,
  getVoletChapters,
  getVoletFrontier,
  getVoletProgress,
  isTwoVoletSubject,
} from './studentProgressService';

export type PointStatus = 'done' | 'open' | 'next' | 'locked';
export type ChapterStatus = 'done' | 'open' | 'current' | 'locked';

export interface PointNode {
  id: string;
  title: string;
  index: number;
  /** Score réel 0-100 de la dernière fois ; null = jamais faite, ou faite sans score mesuré. */
  score: number | null;
  status: PointStatus;
  /** Meilleur score au test de maîtrise de la mini-leçon (0-100), null = jamais passé. */
  masteryBest: number | null;
  /** Maîtrise réussie (80 % ou plus). */
  mastered: boolean;
}

export interface ChapterNode {
  id: string;
  title: string;
  /** Numéro affiché (1, 2, 3…) dans le volet. */
  number: number;
  volet: StemSubCategory;
  percent: number;
  status: ChapterStatus;
  points: PointNode[];
  /** Mini-leçons du chapitre maîtrisées. */
  masteredPoints: number;
  /** Toutes les mini-leçons maîtrisées : le chapitre s'affiche en or. */
  mastered: boolean;
}

export interface VoletTrack {
  volet: StemSubCategory;
  name: string;
  positioned: boolean;
  chapters: ChapterNode[];
  percent: number;
  /** Prochaine mini-leçon nouvelle (null : pas positionné ou volet terminé). */
  next: { chapterId: string; pointId: string; chapterTitle: string; pointTitle: string; chapterNumber: number } | null;
}

/** Une carte de la section Matières (Physique et Chimie séparées, Histoire et Géographie séparées). */
export interface SubjectCardDef {
  key: string;
  title: string;
  subjectId: StemSubjectId;
  /** Nom donné au tuteur (le volet imposé par le nom pour Histoire / Géographie). */
  tutorTitle: string;
  volets: StemSubCategory[];
  color: string;
  glyph: SubjectGlyph;
}

export type SubjectGlyph = 'maths' | 'physique' | 'chimie' | 'svt' | 'francais' | 'histoire' | 'geographie' | 'philosophie' | 'lmd';

export interface SubjectCardModel extends SubjectCardDef {
  tracks: VoletTrack[];
  percent: number;
  /** Tous les volets ont reçu la réponse « où en est ton prof ». */
  positioned: boolean;
  /** Au moins un volet positionné. */
  started: boolean;
  next: (VoletTrack['next'] & { volet: StemSubCategory }) | null;
  chaptersDone: number;
  chaptersTotal: number;
  /** Chapitres maîtrisés (en or). */
  chaptersMastered: number;
}

const LYCEE_ORDER: StemSubjectId[] = ['maths', 'physique_chimie', 'svt', 'francais', 'histoire_geo', 'philosophie'];

const CARD_STYLE: Record<string, { color: string; glyph: SubjectGlyph; title?: string }> = {
  maths: { color: '#2563EB', glyph: 'maths' },
  physique: { color: '#7C3AED', glyph: 'physique', title: 'Physique' },
  chimie: { color: '#0D9488', glyph: 'chimie', title: 'Chimie' },
  svt: { color: '#16A34A', glyph: 'svt', title: 'SVT' },
  francais: { color: '#DC2626', glyph: 'francais' },
  histoire: { color: '#B45309', glyph: 'histoire', title: 'Histoire' },
  geographie: { color: '#0284C7', glyph: 'geographie', title: 'Géographie' },
  philosophie: { color: '#4F46E5', glyph: 'philosophie' },
};

/** Volets d'une matière qui ont des cours pour cette classe. */
function voletsWithContent(subjectId: StemSubjectId, grade: CurriculumGradeLevel): StemSubCategory[] {
  if (!isTwoVoletSubject(subjectId, grade)) {
    return getVoletChapters(subjectId, grade, defaultSubCategoryFor(subjectId)).length ? [defaultSubCategoryFor(subjectId)] : [];
  }
  const pairs: Record<string, StemSubCategory[]> = {
    maths: ['numerique', 'geometrie'],
    physique_chimie: ['physique', 'chimie'],
    histoire_geo: ['histoire', 'geographie'],
  };
  return (pairs[subjectId] || []).filter((v) => getVoletChapters(subjectId, grade, v).length > 0);
}

/** Les cartes de la section Matières pour cette classe (cours chargés avant). */
export function getSubjectCardDefs(grade: CurriculumGradeLevel): SubjectCardDef[] {
  const out: SubjectCardDef[] = [];
  if (isLmdTrackGrade(grade)) {
    for (const id of getLmdAllowedSubjects(grade) || []) {
      if (!getCurriculumChapters(id, grade).length) continue;
      out.push({
        key: id,
        title: STEM_SUBJECTS[id]?.name || id,
        subjectId: id,
        tutorTitle: STEM_SUBJECTS[id]?.name || id,
        volets: [id as StemSubCategory],
        color: STEM_SUBJECTS[id]?.color || '#2563EB',
        glyph: 'lmd',
      });
    }
    return out;
  }
  for (const id of LYCEE_ORDER) {
    const volets = voletsWithContent(id, grade);
    if (!volets.length) continue;
    const meta = STEM_SUBJECTS[id];
    if (id === 'physique_chimie' || id === 'histoire_geo') {
      // Une carte par volet : l'élève les vit comme deux matières
      for (const v of volets) {
        const style = CARD_STYLE[v];
        out.push({ key: `${id}:${v}`, title: style.title!, subjectId: id, tutorTitle: style.title!, volets: [v], color: style.color, glyph: style.glyph });
      }
      continue;
    }
    const style = CARD_STYLE[id];
    out.push({ key: id, title: style.title || meta.name, subjectId: id, tutorTitle: meta.name, volets, color: style.color, glyph: style.glyph });
  }
  return out;
}

const avg = (values: number[]) => (values.length ? Math.round(values.reduce((a, b) => a + b, 0) / values.length) : 0);

function buildTrack(userId: string, subjectId: StemSubjectId, grade: CurriculumGradeLevel, volet: StemSubCategory): VoletTrack {
  const chapters: CurriculumChapter[] = getVoletChapters(subjectId, grade, volet);
  const prog = getVoletProgress(userId, subjectId, grade, volet);
  const positioned = Boolean(prog?.positioningCompleted && chapters.some((c) => c.id === prog.currentChapterId));
  const mastered = new Set(prog?.masteredPointIds || []);
  const scores = prog?.pointScores || {};
  // Mini-leçons faites avant la mesure du score : score réel retrouvé dans la mémoire des réponses
  // (bonnes réponses / questions de la leçon). Sans trace, la leçon est « faite » mais sans score.
  const answers = new Map<string, { ok: number; n: number }>();
  try {
    for (const e of Object.values(getReviewMap(userId))) {
      if (e.subject !== subjectId) continue;
      const a = answers.get(e.pointId) || { ok: 0, n: 0 };
      a.n += 1;
      if (e.lastResult === 'ok') a.ok += 1;
      answers.set(e.pointId, a);
    }
  } catch {
    // mémoire illisible : pas de score retrouvé
  }
  const legacyScore = (pointId: string): number | null => {
    const a = answers.get(pointId);
    return a && a.n > 0 ? Math.round((100 * a.ok) / a.n) : null;
  };
  const frontier = positioned ? getVoletFrontier(chapters, prog) : null;
  const frontierIdx = frontier ? chapters.indexOf(frontier.chapter) : positioned ? chapters.length : -1;

  const nodes: ChapterNode[] = chapters.map((chapter, ci) => {
    const points: PointNode[] = chapter.points.map((p, pi) => {
      const measured = typeof scores[p.id] === 'number';
      const done = measured || mastered.has(p.id);
      const score = measured ? scores[p.id] : done ? legacyScore(p.id) : null;
      let status: PointStatus;
      if (!positioned) status = 'locked';
      else if (frontier && ci === frontierIdx && pi === frontier.index) status = 'next';
      else if (done) status = 'done';
      else if (ci < frontierIdx || (ci === frontierIdx && frontier && pi < frontier.index)) status = 'open';
      else status = 'locked';
      const best = prog?.pointMastery?.[p.id];
      const masteryBest = typeof best === 'number' ? best : null;
      return { id: p.id, title: p.title, index: pi, score, status, masteryBest, mastered: status === 'done' && isMastered(masteryBest) };
    });
    const percent = avg(points.map((p) => p.score ?? 0));
    let status: ChapterStatus;
    if (!positioned || (ci > frontierIdx && points.every((p) => p.status === 'locked'))) status = 'locked';
    else if (ci === frontierIdx) status = 'current';
    else if (points.length > 0 && points.every((p) => p.status === 'done')) status = 'done';
    else status = 'open';
    const masteredPoints = points.filter((p) => p.mastered).length;
    return {
      id: chapter.id, title: chapter.title, number: ci + 1, volet, percent, status, points,
      masteredPoints, mastered: points.length > 0 && masteredPoints === points.length,
    };
  });

  const next = frontier
    ? {
        chapterId: frontier.chapter.id,
        pointId: frontier.chapter.points[frontier.index].id,
        chapterTitle: frontier.chapter.title,
        pointTitle: frontier.chapter.points[frontier.index].title,
        chapterNumber: frontierIdx + 1,
      }
    : null;

  return {
    volet,
    name: getSubCategoryName(volet, grade),
    positioned,
    chapters: nodes,
    percent: avg(nodes.map((c) => c.percent)),
    next,
  };
}

/** Carte complète d'une matière : volets, chapitres, mini-leçons, pourcentages. */
export function buildSubjectCardModel(userId: string, grade: CurriculumGradeLevel, def: SubjectCardDef): SubjectCardModel {
  const tracks = def.volets.map((v) => buildTrack(userId, def.subjectId, grade, v));
  const allChapters = tracks.flatMap((t) => t.chapters);
  // Prochaine leçon : le volet positionné le moins avancé, pour équilibrer Numérique / Géométrie
  const withNext = tracks.filter((t) => t.next).sort((a, b) => a.percent - b.percent);
  const first = withNext[0];
  return {
    ...def,
    tracks,
    percent: avg(allChapters.map((c) => c.percent)),
    positioned: tracks.every((t) => t.positioned),
    started: tracks.some((t) => t.positioned),
    next: first?.next ? { ...first.next, volet: first.volet } : null,
    chaptersDone: allChapters.filter((c) => c.status === 'done').length,
    chaptersTotal: allChapters.length,
    chaptersMastered: allChapters.filter((c) => c.mastered).length,
  };
}

/** Toutes les cartes d'une classe. */
export function buildAllSubjectCards(userId: string, grade: CurriculumGradeLevel): SubjectCardModel[] {
  return getSubjectCardDefs(grade).map((def) => buildSubjectCardModel(userId, grade, def));
}

/** Toutes les matières lycée d'une classe à charger (paquets de cours). */
export function subjectIdsToLoad(grade: CurriculumGradeLevel): StemSubjectId[] | undefined {
  if (isLmdTrackGrade(grade)) return undefined; // packKeysFor charge les paquets de la filière
  return LYCEE_ORDER;
}
