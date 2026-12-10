// ============================================================================
// KONAN Interactive Tutor - Programme Officiel CI (Maths, Physique-Chimie, SVT)
// ============================================================================
import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Sparkles,
  Award,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Check,
  Target,
  Brain,
  BookOpen,

  RotateCcw,
  RefreshCw,
  Zap,
  FlaskConical,
  Calculator,
  Shapes,
  Landmark,
  Globe,
  Mic,
  HelpCircle,
  Gamepad2,
  X
} from 'lucide-react';
import type { TutorContext } from '../../services/tutorApi';
import type {
  CurriculumChapter,
  CurriculumGradeLevel,
  CurriculumPoint,
  InteractiveExercise,
  PointFormula,
  PointVisualSchema,
  StemSubjectId,
  StemSubCategory,
  StepKind,
  TutorPointSessionItem,
  TutorSessionPayload
} from '../../lib/curriculum/types';
import { STEM_SUBJECTS } from '../../lib/curriculum/types';
import {
  buildFocusedPointPayload,
  buildTutorSessionPayload,
  initializeSubCategoryPosition,
  recordCompletedTutorSession,
  markSessionAlternation,
  getSubCategoryName,
  getSubCategoryQuestion,
  getChapterSubCategory,
  getActiveSubCategoryForSession,
  defaultSubCategoryFor,
  saveResumeBookmark,
  readResumeBookmark,
  getVoletChapters
} from '../../lib/curriculum/studentProgressService';
import type { ResumeBookmark, OralStorySpec, InteractiveLabSpec } from '../../lib/curriculum/types';
import { isLyceeGrade } from '../../lib/curriculum/types';
import { OralStoryCard } from './OralStoryCard';
import { InteractiveLabCard } from './InteractiveLabCard';
import { getOralStoryForPoint, hasHeardStory, markStoryHeard } from './storyBuilder';
import { KonanMascot } from '../../components/common/KonanMascot';
import { afterShine } from '../../lib/shineClick';
import { getCurriculumChapters, loadCurriculumFor } from '../../lib/curriculum/curriculumRegistry';
import { shuffleExerciseOptions } from '../../lib/curriculum/optionShuffle';
import { soundFX } from '../../lib/audioEffects';
import { lessonXp, lessonXpAfterMistakes } from '../../lib/gamification/gamification';
import { POMODORO_BREAK_MIN, pomodoroPlan } from '../../lib/pomodoro';
import { reportStudyAnswer, startStudyActivity, subjectCardKey } from '../../lib/studyChrono';
import { KonanCube } from '../../components/common/KonanCube';
import { ChaptersInProgressNote } from '../../components/common/ChaptersInProgressNote';
import { EMPTY_SUBJECT_KONAN_MESSAGE } from '../../lib/contentNotices';
import { findReviewExercise, forgetReview, getDueReviews, recordReviewAnswer } from '../../lib/curriculum/reviewMemory';
import { useKonanCoach, KonanCoachBubble } from './konanCoach';
import { FeynmanChallenge } from './FeynmanChallenge';
import { pullLearning, startLearningSync } from '../../lib/curriculum/learningCloudSync';
import { MathRenderer, VisualSchemaRenderer, SmartKeyFormulaBox } from '../../components/common/MathRenderer';
import { MatchPairsExercise } from './MatchPairsExercise';
import { ChapterTransitionScreen } from './ChapterTransitionScreen';

export interface InteractiveTutorViewProps {
  userId: string;
  subjectTitle: string;
  gradeLevel: CurriculumGradeLevel;
  stemSubjectId: StemSubjectId;
  studySessionId?: string;
  durationMinutes?: number;
  /** Méthode de la séance (planning) : change le déroulé du cours (ex. Rappel actif). */
  pacingMethod?: string;
  onExit: () => void;
  /** `mistakes` : toutes les réponses fausses de la séance (rattrapage compris) ; chacune retire 1 XP. */
  onSessionCompleted: (sessionId?: string, stats?: { mistakes: number }) => void;
  /** KONAN Pro : bouton « Explique à KONAN » (méthode Feynman) à la fin de chaque mini-leçon. */
  canExplain?: boolean;
  /** Mode « Je ne comprends pas » (KONAN Pro) : ouvre la discussion avec KONAN sur l'étape affichée. */
  onNotUnderstood?: (context: TutorContext) => void;
  /** Appelé dès qu'une mini-leçon est validée : score réel et durée (bougie bleue + XP, vérifiés par le serveur). */
  onMiniLessonCompleted?: (pointId: string, stats: { firstTry: number; total: number; seconds: number; subCategory: StemSubCategory }) => void;
  /** Ouvre les mini-jeux (XP à gogo, Course aux Questions) sans modifier le planning du lendemain. */
  onOpenMiniGames?: () => void;
  /** KONAN V2 : mini-leçon choisie sur la carte de la matière (séance d'une seule mini-leçon, sans échauffement). */
  focusPointId?: string;
  focusSubCategory?: StemSubCategory;
}

/** Questions « à revoir aujourd'hui » (révision espacée), posées au début de la séance. */
interface WarmupItem {
  exercise: InteractiveExercise;
  stepIndex: number;
  point: CurriculumPoint;
  chapterId: string;
}

type LessonPhase =
  | 'feynman' // Feynman : « Explique-le simplement » (oral ou écrit) après la mini-leçon
  | 'time_up' // Pomodoro : temps de travail écoulé → pause, puis matière suivante
  | 'warmup' // Révision du jour : questions dues (révision espacée), de mémoire, avant la leçon
  | 'recall' // Rappel actif : 3 questions de la mini-leçon, de mémoire, fiche cachée
  | 'intro' // Écran d'introduction animé de la mini-leçon (Présentation, Enjeu Bac/BEPC, Objectifs)
  | 'story' // Histoire-Géo (toutes classes) : récit oral d'abord, puis questions seules sans paragraphes
  | 'learning' // Défilement continu : Cours progressif + Test de compréhension immédiat
  | 'catchup' // Boucle de rattrapage (Rappel du cours ciblé + Question manquée) pour atteindre 100%
  | 'point_celebration' // Validation d'une mini-leçon
  | 'chapter_transition' // Chapitre fini : animation « on passe au chapitre suivant » (après la validation de la mini-leçon)
  | 'session_celebration'; // Victoire globale de la séance d'EDT

interface ProgressiveCourseSlice {
  stepBadge: string;
  stepIndex: number;
  totalSteps: number;
  stepTitle: string;
  paragraphText?: string;
  exerciseStatement?: string;
  formula?: PointFormula;
  konanTip?: string;
  keyRule?: string;
  visualSchema?: PointVisualSchema;
  oralStory?: OralStorySpec;
  interactiveLab?: InteractiveLabSpec;
  stepKind?: StepKind;
}

/** Code couleur pédagogique des cartes de cours (validé sur la maquette). */
const STEP_KIND_STYLE: Record<StepKind, { label: string; card: string; chip: string }> = {
  definition: {
    label: 'Définition',
    card: 'bg-blue-50/70 dark:bg-blue-950/30 border-blue-300 dark:border-blue-700/70',
    chip: 'bg-blue-600 text-white dark:bg-blue-500',
  },
  propriete: {
    label: 'Propriété / formule',
    card: 'bg-violet-50/70 dark:bg-violet-950/30 border-violet-300 dark:border-violet-700/70',
    chip: 'bg-violet-600 text-white dark:bg-violet-500',
  },
  methode: {
    label: 'Méthode',
    card: 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-700/70',
    chip: 'bg-emerald-600 text-white dark:bg-emerald-500',
  },
  piege: {
    label: "Piège d'examen",
    card: 'bg-orange-50/70 dark:bg-orange-950/30 border-orange-300 dark:border-orange-700/70',
    chip: 'bg-orange-600 text-white dark:bg-orange-500',
  },
  exemple: {
    label: 'Exemple',
    card: 'bg-slate-50 dark:bg-slate-900 border-slate-300 dark:border-slate-700',
    chip: 'bg-slate-600 text-white dark:bg-slate-500',
  },
};

/**
 * Composant de paragraphe pédagogique :
 * - Notions clés et termes scientifiques en GRAS BLEU (ex: Système pseudo-isolé, Mitose, Chloroplaste)
 * - Lois fondamentales, théorèmes et principes en CARTE DOUCE VIOLETTE
 * - Puces structurées, aérées, zéro mur de texte
 */
const PedagogicalParagraph: React.FC<{ text: string }> = ({ text }) => {
  if (!text) return null;

  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);

  return (
    <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
      {lines.map((line, lIdx) => {
        // Détection de titre numéroté (ex: "1. Vitesse moyenne :")
        const isNumberedTitle = /^[1-4]\.\s+/.test(line);
        if (isNumberedTitle) {
          const num = line.match(/^[1-4]/)?.[0] || '1';
          const titleContent = line.replace(/^[1-4]\.\s+/, '');
          return (
            <div
              key={lIdx}
              className="text-sm sm:text-base font-black text-slate-900 dark:text-white pt-1 flex items-center gap-2"
            >
              <span className="w-6 h-6 rounded-lg bg-sky-400/15 text-sky-800 dark:text-sky-300 flex items-center justify-center text-xs font-black shrink-0">
                {num}
              </span>
              <span><MathRenderer text={titleContent} /></span>
            </div>
          );
        }

        // Détection d'une loi fondamentale, d'un théorème ou du principe d'inertie (CODE COULEUR VIOLET OBLIGATOIRE)
        const isFundamentalLaw = /(?:1ère|2ème|3ème)\s+loi|principe d'inertie|théorème|loi fondamentale|loi de newton|condition d'équilibre/i.test(line);
        if (isFundamentalLaw) {
          return (
            <div
              key={lIdx}
              className="p-3.5 my-2 rounded-2xl bg-purple-50/90 dark:bg-purple-950/40 border-2 border-purple-200 dark:border-purple-800/60 text-purple-950 dark:text-purple-100 font-medium shadow-2xs space-y-1.5"
            >
              <div className="flex items-center gap-1.5 text-purple-700 dark:text-purple-300 text-[11px] font-black uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                <span>Loi Fondamentale & Propriété Clé</span>
              </div>
              <div className="leading-relaxed">
                <MathRenderer text={line.startsWith('-') ? line.slice(1).trim() : line} />
              </div>
            </div>
          );
        }

        // Détection de définition ou notion clé (CODE COULEUR BLEU OBLIGATOIRE)
        if (line.startsWith('-') || line.startsWith('•')) {
          const cleanLine = line.replace(/^[-•]\s*/, '');
          const colonIdx = cleanLine.indexOf(':');

          if (colonIdx > 0 && colonIdx < 55) {
            const term = cleanLine.slice(0, colonIdx).trim();
            const definition = cleanLine.slice(colonIdx + 1).trim();

            return (
              <div key={lIdx} className="flex items-start gap-2 text-slate-700 dark:text-slate-200">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0 mt-2" />
                <div className="leading-relaxed font-medium">
                  <span className="text-blue-600 dark:text-blue-400 font-extrabold mr-1.5">
                    <MathRenderer text={term} /> :
                  </span>
                  <MathRenderer text={definition} />
                </div>
              </div>
            );
          }

          return (
            <div key={lIdx} className="flex items-start gap-2 text-slate-700 dark:text-slate-200">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0 mt-2" />
              <div className="leading-relaxed font-medium">
                <MathRenderer text={cleanLine} />
              </div>
            </div>
          );
        }

        // Paragraphe classique
        return (
          <p key={lIdx} className="text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
            <MathRenderer text={line} />
          </p>
        );
      })}
    </div>
  );
};

/**
 * Découpe la leçon en 8 écrans progressifs (Style Duolingo) avec liaison 1-POUR-1 ABSOLUE :
 * - Chaque étape i dispose de SA PROPRE fiche de cours dédiée, de sa formule/règle et de son QCM.
 * - Le bloc de cours du haut change OBLIGATOIREMENT à chaque étape (zéro paragraphe figé).
 */
/**
 * Titre coupé par « … » ou « ... » : on le complète avec la phrase entière de la question quand elle
 * commence pareil, sinon on retire simplement les points de suspension. Jamais de phrase coupée à l'écran.
 */
function completeTruncatedTitle(title?: string, fullText?: string): string | undefined {
  if (!title) return title;
  const t = title.trim();
  if (!/(\.\.\.|…)$/.test(t)) return t;
  const base = t.replace(/\s*(\.\.\.|…)$/, '').trim();
  const full = (fullText || '').replace(/\s+/g, ' ').trim();
  if (full && full.toLowerCase().startsWith(base.toLowerCase().slice(0, Math.max(10, base.length - 3)))) return full;
  return base;
}

/**
 * Figure écrite au niveau de la mini-leçon (point.visualSchema) : affichée une seule fois, sur la 2e carte
 * (1re s'il n'y en a qu'une), et seulement si aucune étape n'a déjà sa propre figure.
 */
function pointLevelVisual(point: CurriculumPoint, stepIndex: number): PointVisualSchema | undefined {
  if (!point.visualSchema) return undefined;
  const steps = point.structuredSteps || [];
  if (steps.some((s) => s.visualSchema || s.exercise?.courseVisualSchema)) return undefined;
  return stepIndex === Math.min(1, steps.length - 1) ? point.visualSchema : undefined;
}

function buildProgressiveCourseSlice(
  point: CurriculumPoint,
  stepIndex: number,
  exercise?: InteractiveExercise
): ProgressiveCourseSlice {
  // Nombre d'étapes de la mini-leçon (5 à 8 dans le nouveau format, 8 dans l'ancien)
  const totalSteps = point.structuredSteps?.length || point.exercises?.length || 8;

  // 1. Priorité absolue : Fiche de cours structurée dédiée à cette étape (Liaison 1-pour-1)
  if (point.structuredSteps && point.structuredSteps[stepIndex]) {
    const step = point.structuredSteps[stepIndex];
    // Certains titres d'étape ont été enregistrés coupés (« Un automobiliste roule sur… ») : on remet la phrase entière
    const stepTitle = completeTruncatedTitle(step.stepTitle, step.exercise?.prompt) || point.title.replace(/mini-leçon\s*\d+\/\d+\s*:\s*/i, '');
    return {
      stepBadge: `Étape ${stepIndex + 1}/${totalSteps} · ${stepTitle}`,
      stepKind: step.stepKind,
      stepIndex,
      totalSteps,
      stepTitle: stepTitle || point.title,
      paragraphText: step.paragraphText,
      formula: step.formula,
      keyRule: step.keyRule,
      konanTip: step.konanTip,
      // Figure dédiée à la question de cette étape en priorité, sinon celle de l'étape,
      // sinon la figure de la mini-leçon (tableau, schéma) sur la 2e carte si aucune étape n'a la sienne
      visualSchema: exercise?.courseVisualSchema ?? step.visualSchema ?? pointLevelVisual(point, stepIndex),
      oralStory: step.oralStory,
      interactiveLab: step.interactiveLab,
    };
  }

  // 2. Fallback intelligent ancré 1-pour-1 sur l'exercice actif (zéro répétition, zéro cours figé)
  if (exercise) {
    const cleanPrompt = exercise.prompt.replace(/\?$/, '').trim();
    const explanation = (exercise.explanation || '').trim();
    const cleanExplanation = explanation.replace(/^Bonne réponse\s*:\s*[^.]+\.\s*/i, '').trim();

    // Titre complet (jamais coupé par « … ») : l'affichage passe à la ligne si besoin
    const fallbackTitle = cleanPrompt;
    const formulas = point.formulas || [];
    const dedicatedFormula = formulas[stepIndex] || (formulas.length > 0 ? formulas[stepIndex % formulas.length] : undefined);

    const paragraph = cleanExplanation.length > 15
      ? `• Notion clé de l'étape : ${cleanPrompt}\n• Explication officielle : ${cleanExplanation}\n• Règle essentielle : Appliquer avec rigueur la méthode du cours pour répondre avec certitude.`
      : (point.conceptExplanation ? point.conceptExplanation.split(/\n\s*\n/)[stepIndex % Math.max(1, point.conceptExplanation.split(/\n\s*\n/).length)] : point.summary);

    return {
      stepBadge: `Étape ${stepIndex + 1}/${totalSteps} · ${fallbackTitle}`,
      stepIndex,
      totalSteps,
      stepTitle: fallbackTitle,
      paragraphText: paragraph,
      formula: dedicatedFormula,
      konanTip: `L'Astuce du Professeur Konan : ${cleanExplanation.split('.')[0] || point.keyRule || "Bien lire chaque proposition avant de valider !"}`,
      keyRule: point.keyRule,
      visualSchema: exercise.courseVisualSchema ?? (stepIndex === 1 ? point.visualSchema : undefined),
    };
  }

  const cleanPointTitle = point.title.replace(/mini-leçon\s*\d+\/\d+\s*:\s*/i, '');
  return {
    stepBadge: `Étape ${stepIndex + 1}/${totalSteps} · ${cleanPointTitle}`,
    stepIndex,
    totalSteps,
    stepTitle: cleanPointTitle,
    paragraphText: point.conceptExplanation || point.summary,
    formula: point.formulas && point.formulas.length > 0 ? point.formulas[0] : undefined,
    keyRule: point.keyRule,
  };
}

export const InteractiveTutorView: React.FC<InteractiveTutorViewProps> = ({
  userId,
  subjectTitle,
  gradeLevel,
  stemSubjectId,
  studySessionId,
  durationMinutes = 25,
  pacingMethod,
  onExit,
  onSessionCompleted,
  canExplain = false,
  onNotUnderstood,
  onMiniLessonCompleted,
  onOpenMiniGames,
  focusPointId,
  focusSubCategory,
}) => {
  const isHistoireGeo = stemSubjectId === 'histoire_geo';
  // Feynman à la demande (Pro) : mini-leçons déjà expliquées à KONAN pendant cette séance
  const [explainedPointIds, setExplainedPointIds] = useState<Set<string>>(() => new Set());
  // Rappel actif : se tester de mémoire (question avant la fiche, rappel en fin de mini-leçon)
  const isActiveRecall = pacingMethod === 'active_recall_spaced' || pacingMethod === 'active_recall' || pacingMethod === 'spaced_repetition';
  // Pomodoro : la séance dure le temps prévu au planning (25 min de VRAI travail), puis 5 min de pause.
  // Time Blocking : même principe sur un long bloc d'une seule matière (75 min), puis 15 min de pause.
  // V2 (mini-leçon de la carte, focusPointId) : le rythme Pomodoro / Time Blocking est tenu par le chrono
  // de l'appli sur PLUSIEURS mini-leçons (studyChrono.setWorkRhythm), pas par un minuteur dans la leçon
  const isPomodoro = pacingMethod === 'pomodoro' && !focusPointId;
  const isTimeBlocking = (pacingMethod === 'time_blocking' || pacingMethod === 'deep_work') && !focusPointId;
  // Pomodoro (2026-12-01) : une séance de 75 min = 25 travail + 5 pause + 25 + 5 + 15 (vraies pauses en cours de
  // séance) ; avant, 75 min d'affilée puis une seule pause à la fin.
  const pomo = isPomodoro ? pomodoroPlan(durationMinutes || 25) : null;
  const workLimitSec = isPomodoro
    ? pomo!.workMinutes * 60
    : isTimeBlocking ? Math.max(1, durationMinutes || 75) * 60 : null;
  const POMODORO_PAUSE_SEC = (isTimeBlocking ? 15 : 5) * 60;
  // Feynman : après chaque mini-leçon, l'élève explique la notion avec ses mots (à l'oral ou par écrit)
  const isFeynman = pacingMethod === 'feynman' && canExplain;
  // Règle des 2 minutes : on démarre tout de suite, sans écran d'accueil ; après 2 minutes, « Tu continues ? »
  const isTwoMinutes = pacingMethod === 'two_minutes_rule';
  // 1. Sous-catégorie active calculée selon la règle d'alternance officielle ivoirienne
  // (Physique-Chimie -> Chimie ↔ Physique, Maths -> Géométrie ↔ Numérique)
  const [activeSubCategory, setActiveSubCategory] = useState<StemSubCategory>(() => {
    const computed = getActiveSubCategoryForSession(userId, stemSubjectId, gradeLevel);
    return computed || defaultSubCategoryFor(stemSubjectId);
  });
  // KONAN V2 : chrono discret du travail réel (statistiques par matière + suggestion de pause), jamais affiché ici
  useEffect(
    () => startStudyActivity('tutor', userId, subjectCardKey(stemSubjectId, activeSubCategory)),
    [userId, stemSubjectId, activeSubCategory],
  );

  // Aucun cours authentique publié pour cette classe et cette matière
  const [noContentAvailable, setNoContentAvailable] = useState<boolean>(false);

  // États pour le choix du premier volet (Règle 1) et l'alternance obligatoire (Règle 2)
  const [needsVoletChoice, setNeedsVoletChoice] = useState<boolean>(false);
  const [isSecondSessionAlternance, setIsSecondSessionAlternance] = useState<boolean>(false);
  const [alternanceBannerText, setAlternanceBannerText] = useState<string>('');

  // État du diagnostic de positionnement initial pour cette sous-catégorie
  const [showChapterSelector, setShowChapterSelector] = useState<boolean>(false);
  const [availableSubChapters, setAvailableSubChapters] = useState<CurriculumChapter[]>([]);
  const [subCategoryQuestionText, setSubCategoryQuestionText] = useState<string>('');

  // Sélection active dans la modale
  const [selectedChapter, setSelectedChapter] = useState<CurriculumChapter | null>(null);

  // Payload de la session en cours
  const [sessionPayload, setSessionPayload] = useState<TutorSessionPayload | null>(null);

  // Index de la mini-leçon active parmi le quota de la session (0..itemsToReview.length - 1)
  const [activeItemIndex, setActiveItemIndex] = useState<number>(0);

  // Phase au sein de la mini-leçon active
  const [phase, setPhase] = useState<LessonPhase>('intro');

  // Index de l'étape active (0..7 pour les 8 étapes du cours)
  const [exerciseIndex, setExerciseIndex] = useState<number>(0);

  // Options sélectionnées et état de validation
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [isAnswerChecked, setIsAnswerChecked] = useState<boolean>(false);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState<boolean>(false);
  /** Exercice « Relier » : nombre de liaisons fausses avant d'avoir tout relié. */
  const [matchMistakes, setMatchMistakes] = useState<number>(0);
  /**
   * Compteur de tentatives : change à chaque « Continuer ». Au rattrapage, la même question « Relier » peut revenir
   * juste après une erreur (seule question restante) : sans ce compteur l'exercice n'était pas remis à zéro
   * (toutes les paires restaient reliées, plus rien à toucher) et l'élève restait bloqué.
   */
  const [attemptNonce, setAttemptNonce] = useState<number>(0);
  // Affichage de la justification à la demande (bouton "Pourquoi ?") sur bonne réponse
  const [, setShowExplanation] = useState<boolean>(false);

  // Indices des étapes manquées au premier passage (pour la boucle de rattrapage)
  const [missedIndices, setMissedIndices] = useState<number[]>([]);

  // Indices des exercices validés avec succès (la barre avance STRICTEMENT lors d'une bonne réponse)
  const [masteredIndices, setMasteredIndices] = useState<number[]>([]);

  // File d'attente pour la boucle de rattrapage
  const [catchupQueue, setCatchupQueue] = useState<number[]>([]);
  const [currentCatchupQueueIndex, setCurrentCatchupQueueIndex] = useState<number>(0);

  // Statistiques globales de la séance
  const [totalFirstTryCorrect, setTotalFirstTryCorrect] = useState<number>(0);
  const [totalExercisesAnswered, setTotalExercisesAnswered] = useState<number>(0);
  // Erreurs de la séance : TOUTES les réponses fausses (révision, leçon, rattrapage, rappel). Chacune retire 1 XP.
  // Avant, la fin de séance affichait 100 % même après des erreurs rattrapées.
  const [mistakeCount, setMistakeCount] = useState<number>(0);
  // Bonnes réponses d’affilée (bandeau « 5 bonnes réponses d’affilée »)
  const [correctStreak, setCorrectStreak] = useState<number>(0);
  const mistakeCountRef = useRef<number>(0);
  mistakeCountRef.current = mistakeCount;
  // Score réel de chaque mini-leçon : bonnes réponses du premier coup sur le nombre d'étapes
  const [pointScores, setPointScores] = useState<Record<string, { firstTry: number; total: number }>>({});

  // Compteurs déjà enregistrés (la progression est sauvegardée après CHAQUE mini-leçon validée)
  const recordedCountsRef = useRef<{ answered: number; correct: number }>({ answered: 0, correct: 0 });
  // Mini-leçons déjà enregistrées comme validées pendant cette séance (jamais deux fois)
  const recordedPointIdsRef = useRef<Set<string>>(new Set());

  // Révision espacée : questions « à revoir aujourd'hui » posées avant la leçon
  const [warmupItems, setWarmupItems] = useState<WarmupItem[]>([]);
  const [warmupIndex, setWarmupIndex] = useState<number>(0);
  // Rappel actif : étapes de la mini-leçon reposées de mémoire à la fin
  const [recallSteps, setRecallSteps] = useState<number[]>([]);
  const [recallIndex, setRecallIndex] = useState<number>(0);
  // Pomodoro : secondes de vrai travail (le chrono s'arrête si l'élève quitte l'appli ou ne fait plus rien)
  const [workSeconds, setWorkSeconds] = useState<number>(0);
  // Le compte à rebours ne démarre qu'au clic sur « Commencer la leçon » (pas pendant l'accueil ni la révision du jour)
  const [timerStarted, setTimerStarted] = useState<boolean>(false);
  const [pauseLeft, setPauseLeft] = useState<number>(POMODORO_PAUSE_SEC);
  // Pause Pomodoro en cours de séance : heure de fin (null = pas de pause) et pauses déjà faites
  const [shortBreakEndsAt, setShortBreakEndsAt] = useState<number | null>(null);
  const [, setBreakTick] = useState<number>(0);
  const breaksDoneRef = useRef<number>(0);
  // Temps écoulé sans avoir fini les mini-leçons : l'élève continue, chrono arrêté
  const [overtime, setOvertime] = useState<boolean>(false);
  const resumePhaseRef = useRef<LessonPhase>('learning');
  const [timeUpCounted, setTimeUpCounted] = useState<boolean>(true);
  // Marque-page de reprise (séance précédente arrêtée au milieu d'une mini-leçon)
  const resumeRef = useRef<ResumeBookmark | null>(null);
  // Règle des 2 minutes : secondes écoulées depuis le démarrage, et question « Tu continues ? »
  const [kickSeconds, setKickSeconds] = useState<number>(0);
  const [showKickPrompt, setShowKickPrompt] = useState<boolean>(false);
  const kickDoneRef = useRef<boolean>(false);
  // Croix « quitter » : KONAN triste demande confirmation avant d'abandonner la mini-leçon
  const [showQuitConfirm, setShowQuitConfirm] = useState<boolean>(false);
  // Début de la mini-leçon en cours (durée envoyée au serveur avec le score)
  const pointStartedAtRef = useRef<number>(Date.now());

  /**
   * Prépare la révision du jour : les questions dues dans ce volet (3 pour 25 min, 4 pour 45 min, 5 au-delà),
   * les ratées d'abord. Les questions des mini-leçons de la séance du jour sont laissées de côté :
   * l'élève va les retravailler juste après, inutile de les poser deux fois.
   */
  const loadWarmup = (subCat: StemSubCategory, sessionPointIds: Set<string>): WarmupItem[] => {
    try {
      const limit = durationMinutes >= 60 ? 5 : durationMinutes >= 40 ? 4 : 3;
      const due = getDueReviews(userId, stemSubjectId, gradeLevel, subCat, 50)
        .filter((entry) => !sessionPointIds.has(entry.pointId));
      if (!due.length) return [];
      const chapters = getCurriculumChapters(stemSubjectId, gradeLevel);
      const out: WarmupItem[] = [];
      for (const entry of due) {
        if (out.length >= limit) break;
        const found = findReviewExercise(chapters, entry);
        if (!found) { forgetReview(userId, entry.exerciseId); continue; }
        out.push({ exercise: found.exercise, stepIndex: found.stepIndex, point: found.point, chapterId: found.chapter.id });
      }
      return out;
    } catch {
      return [];
    }
  };

  // Charger ou recharger le payload de session avec la sous-catégorie active
  const refreshSessionPayload = (subCatToUse?: StemSubCategory) => {
    const focused = focusPointId && focusSubCategory
      ? buildFocusedPointPayload(userId, stemSubjectId, subjectTitle, gradeLevel, focusSubCategory, focusPointId, durationMinutes)
      : null;
    const res = focused || buildTutorSessionPayload(
      userId,
      stemSubjectId,
      subjectTitle,
      gradeLevel,
      durationMinutes,
      subCatToUse
    );

    setNoContentAvailable(res.noContentAvailable);
    if (res.noContentAvailable) {
      setNeedsVoletChoice(false);
      setShowChapterSelector(false);
      setActiveSubCategory(res.subCategory);
      return;
    }

    setNeedsVoletChoice(res.needsVoletChoice);
    setIsSecondSessionAlternance(res.isSecondSessionAlternance);
    setAlternanceBannerText(res.alternanceBannerText || '');
    setAvailableSubChapters(res.availableChapters);
    setSubCategoryQuestionText(res.subCategoryQuestion);
    setActiveSubCategory(res.subCategory);

    if (res.needsVoletChoice) {
      setShowChapterSelector(false);
      return;
    }

    if (res.needsPositioning) {
      setShowChapterSelector(true);
      return;
    }

    if (res.payload && res.payload.itemsToReview.length > 0) {
      setShowChapterSelector(false);
      setSessionPayload(res.payload);
      setActiveItemIndex(0);
      // Marque-page : la séance précédente de CE volet s'était arrêtée au milieu de cette mini-leçon ?
      const bookmark = readResumeBookmark(userId, stemSubjectId, gradeLevel, res.subCategory);
      if (bookmark && res.payload.itemsToReview[0]?.point.id === bookmark.pointId) {
        resumeRef.current = bookmark;
      } else {
        resumeRef.current = null;
        if (bookmark) saveResumeBookmark(userId, stemSubjectId, gradeLevel, res.subCategory, null);
      }
      if (focused) {
        // Mini-leçon choisie sur la carte : directement la leçon (pas de révision du jour mélangée au parcours)
        setWarmupItems([]);
        setWarmupIndex(0);
        if (isTwoMinutes) {
          // Méthode « 2 minutes » choisie dans l'EDT : on se lance tout de suite, sans écran d'accueil
          kickDoneRef.current = false;
          startLearningAt(0, res.payload.itemsToReview[0]?.point, false);
          return;
        }
        setPhase('intro');
        setExerciseIndex(0);
        setSelectedOptionIndex(null);
        setIsAnswerChecked(false);
        setIsAnswerCorrect(false);
        setShowExplanation(false);
        setMissedIndices([]);
        setMasteredIndices([]);
        setCatchupQueue([]);
        setCurrentCatchupQueueIndex(0);
        return;
      }
      if (isTwoMinutes) {
        // Règle des 2 minutes : on se lance tout de suite dans la leçon (la révision du jour attendra)
        setWarmupItems([]);
        kickDoneRef.current = false;
        startLearningAt(0, res.payload.itemsToReview[0]?.point, Boolean(res.payload.itemsToReview[0]?.isReview));
        return;
      }
      // Révision espacée : les questions dues passent en premier, puis la leçon du jour
      const warmup = loadWarmup(res.subCategory, new Set(res.payload.itemsToReview.map((i) => i.point.id)));
      setWarmupItems(warmup);
      setWarmupIndex(0);
      setPhase(warmup.length > 0 ? 'warmup' : 'intro');
      setExerciseIndex(0);
      setSelectedOptionIndex(null);
      setIsAnswerChecked(false);
      setIsAnswerCorrect(false);
      setShowExplanation(false);
      setMissedIndices([]);
      setMasteredIndices([]);
      setCatchupQueue([]);
      setCurrentCatchupQueueIndex(0);
    }
  };

  /**
   * Lance les étapes d'une mini-leçon. Si un marque-page existe pour ce point (séance précédente coupée
   * par la fin du temps), on reprend à l'étape exacte, avec les étapes déjà réussies conservées.
   */
  const startLearningAt = (fallbackIndex: number, point?: CurriculumPoint, isReviewItem = false) => {
    setTimerStarted(true);
    setSelectedOptionIndex(null);
    setIsAnswerChecked(false);
    setIsAnswerCorrect(false);
    setShowExplanation(false);
    const bm = resumeRef.current;
    if (bm && point && point.id === bm.pointId) {
      const total = point.exercises?.length || point.structuredSteps?.length || 0;
      setMasteredIndices(bm.mastered);
      setMissedIndices(bm.missed);
      if (bm.exerciseIndex >= total) {
        const queue = bm.missed.filter((i) => !bm.mastered.includes(i));
        if (queue.length > 0) {
          setCatchupQueue(queue);
          setCurrentCatchupQueueIndex(0);
          setPhase('catchup');
          return;
        }
      }
      if (isHistoireGeo && !isReviewItem && bm.exerciseIndex === 0 && !hasHeardStory(userId, point.id)) {
        setExerciseIndex(0);
        setPhase('story');
        return;
      }
      setExerciseIndex(Math.min(bm.exerciseIndex, Math.max(0, total - 1)));
      setPhase('learning');
      return;
    }
    setExerciseIndex(fallbackIndex);
    if (isHistoireGeo && point && !isReviewItem && !hasHeardStory(userId, point.id)) {
      setPhase('story');
      return;
    }
    setPhase('learning');
  };

  // Progression copiée dans le compte : on la récupère d'abord (autre téléphone, réinstallation…), 3,5 s au plus
  // + cours du niveau de l'élève chargés (paquet Seconde, Première ou Terminale, une seule fois)
  const [cloudReady, setCloudReady] = useState<boolean>(false);
  useEffect(() => {
    let alive = true;
    startLearningSync();
    Promise.all([
      pullLearning(userId).catch(() => {}),
      loadCurriculumFor(gradeLevel, [stemSubjectId]).catch(() => {}),
    ]).finally(() => { if (alive) setCloudReady(true); });
    return () => { alive = false; };
  }, [userId, gradeLevel, stemSubjectId]);

  useEffect(() => {
    if (!cloudReady) return;
    refreshSessionPayload();
  }, [cloudReady, userId, stemSubjectId, gradeLevel, subjectTitle, durationMinutes]);

  // Permet à l'élève de changer d'onglet (ex: Chimie <-> Physique ou Géométrie <-> Numérique) SANS fermer le sélecteur
  const handleSwitchSubCategoryInSelector = (newSubCat: StemSubCategory) => {
    try { soundFX.playClick(); } catch {}
    setActiveSubCategory(newSubCat);
    setSelectedChapter(null);
    const allChaps = getCurriculumChapters(stemSubjectId, gradeLevel);
    const filtered = allChaps
      .filter((c) => getChapterSubCategory(c) === newSubCat)
      .sort((a, b) => a.order - b.order);
    setAvailableSubChapters(filtered);
    setSubCategoryQuestionText(getSubCategoryQuestion(newSubCat, gradeLevel));
  };

  // Validation du diagnostic initial pour cette sous-catégorie
  const handleConfirmInitialChapter = (chapterId: string) => {
    try { soundFX.playCheckmarkPop(); } catch {}
    initializeSubCategoryPosition(userId, stemSubjectId, activeSubCategory, gradeLevel, chapterId);
    setShowChapterSelector(false);
    refreshSessionPayload(activeSubCategory);
  };

  const subjectMeta = STEM_SUBJECTS[stemSubjectId];
  const items = sessionPayload?.itemsToReview || [];
  const currentItem: TutorPointSessionItem | undefined = items[activeItemIndex];
  const currentPoint = currentItem?.point;

  // Récupérer les exercices du point (dérivés automatiquement de structuredSteps si exercises est vide)
  const pointExercises: InteractiveExercise[] = useMemo(() => {
    if (!currentPoint) return [];
    if (Array.isArray(currentPoint.exercises) && currentPoint.exercises.length > 0) {
      return currentPoint.exercises;
    }
    if (Array.isArray(currentPoint.structuredSteps) && currentPoint.structuredSteps.length > 0) {
      return currentPoint.structuredSteps.map((s) => s.exercise).filter(Boolean);
    }
    if (currentPoint.exercise) {
      return [currentPoint.exercise];
    }
    return [];
  }, [currentPoint]);

  // Chronomètre discret de la mini-leçon : repart à chaque nouvelle mini-leçon
  useEffect(() => { pointStartedAtRef.current = Date.now(); }, [currentPoint?.id]);

  const warmupItem: WarmupItem | undefined = phase === 'warmup' ? warmupItems[warmupIndex] : undefined;

  // Index effectif de l'étape en cours
  const activeStepIndex: number = useMemo(() => {
    if (phase === 'catchup') {
      return catchupQueue[currentCatchupQueueIndex] ?? 0;
    }
    if (phase === 'recall') return recallSteps[recallIndex] ?? 0;
    if (phase === 'warmup') return warmupItem?.stepIndex ?? 0;
    return exerciseIndex;
  }, [phase, exerciseIndex, catchupQueue, currentCatchupQueueIndex, recallSteps, recallIndex, warmupItem]);

  // Exercice de compréhension associé à l'étape active
  const activeExercise: InteractiveExercise | undefined = useMemo(() => {
    if (phase === 'warmup') {
      return warmupItem ? shuffleExerciseOptions(warmupItem.exercise) : undefined;
    }
    if (phase === 'recall') {
      // Même question, mais propositions dans un autre ordre (on ne retient pas la position, on retient la notion)
      const exercise = pointExercises[activeStepIndex];
      if (!exercise) return undefined;
      return { ...shuffleExerciseOptions({ ...exercise, id: `${exercise.id}::rappel` }), id: exercise.id };
    }
    if (phase === 'learning' || phase === 'catchup') {
      const exercise = pointExercises[activeStepIndex];
      // Ordre des propositions mélangé (la bonne réponse n'est plus toujours en A)
      return exercise ? shuffleExerciseOptions(exercise) : undefined;
    }
    return undefined;
  }, [phase, activeStepIndex, pointExercises, warmupItem]);

  const isMatchExercise = activeExercise?.type === 'match' && (activeExercise.pairs?.length ?? 0) >= 2;
  // Phrase à compléter (mots proposés) et Vrai / Faux : mêmes réponses qu'un QCM, autre présentation
  const isFillWords = activeExercise?.type === 'fill_words' && activeExercise.prompt.includes('___') && (activeExercise.options?.length ?? 0) >= 2;
  const isTrueFalse = activeExercise?.type === 'true_false' && activeExercise.options?.length === 2;

  // Portion du cours progressif associée à l'étape active
  const activeCourseSlice: ProgressiveCourseSlice | null = useMemo(() => {
    if (phase === 'warmup') {
      return warmupItem ? buildProgressiveCourseSlice(warmupItem.point, warmupItem.stepIndex, activeExercise) : null;
    }
    if (!currentPoint) return null;
    return buildProgressiveCourseSlice(currentPoint, activeStepIndex, activeExercise);
  }, [phase, warmupItem, currentPoint, activeStepIndex, activeExercise]);

  /**
   * Question posée DE MÉMOIRE (fiche cachée tant que l'élève n'a pas répondu ; montrée en cas d'erreur) :
   * révision du jour, rappel de fin de mini-leçon, et en Rappel actif : rattrapage et mini-leçons déjà vues.
   */
  const retrievalMode = phase === 'warmup' || phase === 'recall'
    || (isActiveRecall && (phase === 'catchup' || Boolean(currentItem?.isReview)));
  // Histoire-Géo (toutes classes) : fini les paragraphes de cours classiques ; l'histoire est racontée avant, puis questions seules.
  const showCourseCard = isHistoireGeo ? false : (!retrievalMode || (isAnswerChecked && !isAnswerCorrect));

  // KONAN réagit au comportement de l'élève pendant les questions
  const questionPhase = phase === 'learning' || phase === 'catchup' || phase === 'warmup' || phase === 'recall';
  const coach = useKonanCoach(questionPhase);
  const { questionShown } = coach;
  useEffect(() => {
    if (questionPhase && activeExercise) questionShown();
  }, [questionPhase, activeExercise?.id, activeStepIndex, warmupIndex, recallIndex, questionShown]);

  const subCategoryLabel = getSubCategoryName(activeSubCategory, gradeLevel);

  /**
   * Place de la mini-leçon DANS SON CHAPITRE (ex. « Mini-leçon 6 sur 7 »), et non son rang dans la séance du jour :
   * après une reprise, l'élève voit bien où il en est dans le programme.
   */
  const chapterPositionLabel = (item: TutorPointSessionItem): string =>
    `leçon ${item.pointIndexInChapter + 1}/${item.totalPointsInChapter} du chapitre`;

  // =========================================================================
  // ACTIONS PÉDAGOGIQUES
  // =========================================================================

  // Sélection d'une option de réponse (mise à jour d'état immédiate garantie à 100%)
  const handleSelectOption = (idx: number) => {
    if (isAnswerChecked) return;
    setSelectedOptionIndex(idx);
    try {
      soundFX.playClick();
    } catch {
      // Safe fail : le son ne doit jamais bloquer la sélection
    }
  };

  // Vérification de la réponse (QCM)
  const handleVerifyAnswer = () => {
    if (selectedOptionIndex === null || !activeExercise) return;
    applyAnswerResult(Number(selectedOptionIndex) === Number(activeExercise.correctAnswerIndex), activeExercise.options?.[selectedOptionIndex]);
  };

  // Exercice « Relier » terminé : réussi seulement sans aucune liaison fausse (comme un QCM réussi du premier coup)
  const handleMatchDone = (mistakes: number) => {
    if (!activeExercise || isAnswerChecked) return;
    setMatchMistakes(mistakes);
    applyAnswerResult(mistakes === 0, mistakes > 0 ? `${mistakes} liaison(s) fausse(s)` : undefined);
  };

  const applyAnswerResult = (isCorrect: boolean, wrongPick?: string) => {
    if (!activeExercise) return;
    const nextStreak = isCorrect && phase !== 'catchup' ? correctStreak + 1 : 0;
    setIsAnswerChecked(true);
    setIsAnswerCorrect(isCorrect);
    setCorrectStreak(nextStreak);
    setTotalExercisesAnswered(prev => prev + 1);
    coach.answered(isCorrect);
    reportStudyAnswer(isCorrect);

    // Révision espacée : KONAN retient le résultat pour faire revenir la question au bon moment
    // (premier essai seulement : une réussite après correction ne prouve pas qu'on sait)
    try {
      // Mémoire des erreurs : question, chapitre et réponse fausse choisie
      const details = {
        prompt: activeExercise.prompt,
        wrongAnswer: isCorrect ? undefined : wrongPick,
        source: 'cours' as const,
      };
      if (phase === 'warmup' && warmupItem) {
        recordReviewAnswer(userId, { subject: stemSubjectId, grade: gradeLevel, subCategory: activeSubCategory, chapterId: warmupItem.chapterId, pointId: warmupItem.point.id }, warmupItem.exercise.id, isCorrect, undefined, undefined, details);
      } else if ((phase === 'learning' || phase === 'recall') && currentItem && currentPoint) {
        recordReviewAnswer(userId, { subject: stemSubjectId, grade: gradeLevel, subCategory: activeSubCategory, chapterId: currentItem.chapterId, pointId: currentPoint.id }, activeExercise.id, isCorrect, undefined, undefined, details);
      }
    } catch {
      // la mémoire de révision ne doit jamais bloquer la leçon
    }

    if (isCorrect) {
      setMasteredIndices(prev => prev.includes(activeStepIndex) ? prev : [...prev, activeStepIndex]);
      if (phase === 'learning') {
        setTotalFirstTryCorrect(prev => prev + 1);
      }
      try {
        soundFX.playCorrectCombo(nextStreak);
      } catch {
        // Safe fail
      }
    } else {
      setMistakeCount(prev => prev + 1);
      // Petit son « raté » (doux, descendant) pour que l'élève sache tout de suite que ce n'est pas la bonne réponse
      try {
        soundFX.playWrong();
      } catch {
        // Safe fail
      }
      // La barre de progression ne doit pas augmenter : aucun ajout dans masteredIndices
      if (phase === 'learning' && !missedIndices.includes(activeStepIndex)) {
        setMissedIndices(prev => [...prev, activeStepIndex]);
      }
    }
  };

  // Passer à l'étape suivante après lecture de l'explication et de la réaction de Konan
  const handleContinueAfterFeedback = () => {
    try {
      soundFX.playClick();
    } catch {}
    setSelectedOptionIndex(null);
    setIsAnswerChecked(false);
    setIsAnswerCorrect(false);
    setMatchMistakes(0);
    setAttemptNonce(n => n + 1);
    setShowExplanation(false);

    if (phase === 'warmup') {
      if (warmupIndex < warmupItems.length - 1) setWarmupIndex(prev => prev + 1);
      else setPhase('intro');
      return;
    }
    if (phase === 'recall') {
      if (recallIndex < recallSteps.length - 1) setRecallIndex(prev => prev + 1);
      else handleMiniLessonValidated();
      return;
    }

    if (phase === 'learning') {
      if (exerciseIndex < pointExercises.length - 1) {
        setExerciseIndex(prev => prev + 1);
      } else {
        if (missedIndices.length > 0) {
          setPhase('catchup');
          setCatchupQueue([...missedIndices]);
          setCurrentCatchupQueueIndex(0);
        } else {
          finishMiniLesson();
        }
      }
    } else if (phase === 'catchup') {
      if (isAnswerCorrect) {
        const nextQueue = catchupQueue.filter((_, i) => i !== currentCatchupQueueIndex);
        setCatchupQueue(nextQueue);
        if (nextQueue.length === 0) {
          finishMiniLesson();
        } else {
          setCurrentCatchupQueueIndex(0);
        }
      } else {
        setCurrentCatchupQueueIndex(prev => (prev + 1) % catchupQueue.length);
      }
    }
  };

  /**
   * Fin des étapes d'une mini-leçon. En Rappel actif, l'élève se teste d'abord de mémoire sur 3 questions
   * de la leçon (fiche cachée), en commençant par celles qu'il avait ratées.
   */
  const finishMiniLesson = () => {
    if (isActiveRecall && pointExercises.length >= 3) {
      const missedFirst = [...missedIndices];
      const others = pointExercises.map((_, i) => i).filter((i) => !missedFirst.includes(i));
      // Ordre stable mais varié selon la leçon (pas toujours les 3 premières étapes)
      const seed = (currentPoint?.id || '').split('').reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
      others.sort((a, b) => ((a * 7 + seed) % 11) - ((b * 7 + seed) % 11));
      const steps = [...missedFirst, ...others].slice(0, 3);
      setRecallSteps(steps);
      setRecallIndex(0);
      setPhase('recall');
      return;
    }
    if (isFeynman) {
      // La mini-leçon est acquise (enregistrée tout de suite), puis l'élève l'explique avec ses mots
      try { soundFX.playVictoryJingle(); } catch {}
      recordPointDone();
      setPhase('feynman');
      return;
    }
    handleMiniLessonValidated();
  };

  // Validation d'une mini-leçon à 8/8 : sauvegarde IMMÉDIATE de la progression
  // (rien n'est perdu si l'élève quitte avant la fin de la séance)
  const handleMiniLessonValidated = () => {
    try {
      soundFX.playVictoryJingle();
    } catch {}
    recordPointDone();
    setPhase('point_celebration');
  };

  /** Enregistre la mini-leçon en cours comme validée (progression + fin du marque-page). */
  const recordPointDone = () => {
    // Le marque-page de cette mini-leçon (posé à la fin du temps ou en quittant) n'a plus lieu d'être
    if (currentPoint) {
      const saved = readResumeBookmark(userId, stemSubjectId, gradeLevel, activeSubCategory);
      if ((resumeRef.current && resumeRef.current.pointId === currentPoint.id) || saved?.pointId === currentPoint.id) {
        resumeRef.current = null;
        saveResumeBookmark(userId, stemSubjectId, gradeLevel, activeSubCategory, null);
      }
    }
    if (currentItem && !recordedPointIdsRef.current.has(currentItem.point.id)) {
      recordedPointIdsRef.current.add(currentItem.point.id);
      // Score réel de la mini-leçon : étapes réussies du premier coup (les ratées restent comptées comme ratées,
      // même après le rattrapage)
      const total = pointExercises.length;
      let scorePercent: number | undefined;
      const firstTry = Math.max(0, total - new Set(missedIndices).size);
      if (total > 0) {
        scorePercent = (100 * firstTry) / total;
        setPointScores(prev => ({ ...prev, [currentItem.point.id]: { firstTry, total } }));
      }
      recordCompletedTutorSession(
        userId,
        stemSubjectId,
        gradeLevel,
        activeSubCategory,
        [currentItem],
        totalExercisesAnswered - recordedCountsRef.current.answered,
        totalFirstTryCorrect - recordedCountsRef.current.correct,
        scorePercent
      );
      recordedCountsRef.current = { answered: totalExercisesAnswered, correct: totalFirstTryCorrect };
      onMiniLessonCompleted?.(currentItem.point.id, {
        firstTry,
        total,
        seconds: Math.round((Date.now() - pointStartedAtRef.current) / 1000),
        subCategory: activeSubCategory,
      });
    }
  };

  // Passer à la mini-leçon suivante ou célébrer la fin de séance.
  // RÈGLE STRICTE : Dès que l'élève a réalisé les mini-leçons prévues pour la durée de la séance
  // (25-35 min : 3 ; 36-60 min : 4 à 5 ; plus de 60 min : 6 à 7, voir getSessionMiniLessonQuota),
  // la session est validée et c'est terminé. On ne le pousse jamais à continuer.
  const [chapterTransition, setChapterTransition] = useState<{ doneTitle: string; doneNumber: number; nextTitle: string | null; nextNumber: number | null; voletName: string } | null>(null);

  const handleContinueToNextLesson = () => {
    try {
      soundFX.playClick();
    } catch {}
    // Fondateur, 2026-12-10 : d'abord la mini-leçon validée, PUIS, si le chapitre est fini, l'animation
    // « on passe au chapitre suivant »
    if (phase === 'point_celebration' && currentItem?.isLastPointOfChapter && !currentItem.isReview) {
      let chapters: { id: string; title: string }[] = [];
      try { chapters = getVoletChapters(stemSubjectId, gradeLevel, activeSubCategory); } catch { /* cours pas chargés */ }
      const idx = chapters.findIndex((c) => c.id === currentItem.chapterId);
      const nextItem = items[activeItemIndex + 1];
      const nextFromSession = nextItem && nextItem.chapterId !== currentItem.chapterId ? nextItem : null;
      const nextIdx = nextFromSession ? chapters.findIndex((c) => c.id === nextFromSession.chapterId) : idx >= 0 ? idx + 1 : -1;
      const nextTitle = nextFromSession?.chapterTitle || (nextIdx >= 0 ? chapters[nextIdx]?.title : undefined) || null;
      setChapterTransition({
        doneTitle: currentItem.chapterTitle,
        doneNumber: idx >= 0 ? idx + 1 : currentItem.chapterOrder,
        nextTitle,
        nextNumber: nextTitle ? (nextIdx >= 0 ? nextIdx + 1 : (nextFromSession?.chapterOrder ?? null)) : null,
        voletName: subCategoryLabel,
      });
      setPhase('chapter_transition');
      return;
    }
    if (activeItemIndex < items.length - 1) {
      setActiveItemIndex(prev => prev + 1);
      setPhase('intro');
      setExerciseIndex(0);
      setSelectedOptionIndex(null);
      setIsAnswerChecked(false);
      setIsAnswerCorrect(false);
      setShowExplanation(false);
      setMissedIndices([]);
      setMasteredIndices([]);
      setCatchupQueue([]);
      setCurrentCatchupQueueIndex(0);
    } else {
      handleSessionCelebration();
    }
  };

  // Célébration globale (la progression a déjà été enregistrée mini-leçon par mini-leçon).
  // L'alternance n'avance qu'ici, quand la séance est entièrement terminée.
  const handleSessionCelebration = () => {
    try {
      soundFX.playGrandCheer();
    } catch {}
    markSessionAlternation(userId, stemSubjectId, gradeLevel, activeSubCategory);
    alternationDoneRef.current = true;
    setPhase('session_celebration');
  };

  // L'élève quitte en pleine séance (menu, bouton retour, appli fermée) : on garde sa place.
  //  - marque-page à la question exacte (rattrapée à la prochaine séance de ce volet, puis on continue) ;
  //  - s'il a vraiment travaillé (5 réponses ou plus), la prochaine séance passe à l'autre volet,
  //    exactement comme à la fin du temps.
  const alternationDoneRef = useRef<boolean>(false);
  const sessionCompletedSentRef = useRef<boolean>(false);
  const notifySessionCompleted = () => {
    if (sessionCompletedSentRef.current) return;
    sessionCompletedSentRef.current = true;
    onSessionCompleted(studySessionId, { mistakes: mistakeCountRef.current });
  };
  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  const leaveRef = useRef<(final: boolean) => void>(() => {});
  leaveRef.current = (final: boolean) => {
    try {
      saveWhereStopped();
      if (final && phaseRef.current === 'session_celebration' && studySessionId) {
        notifySessionCompleted();
      }
      if (final && !alternationDoneRef.current && totalExercisesAnswered >= 5) {
        alternationDoneRef.current = true;
        markSessionAlternation(userId, stemSubjectId, gradeLevel, activeSubCategory);
      }
    } catch {
      // quitter ne doit jamais planter
    }
  };
  useEffect(() => {
    const onHide = () => { if (document.visibilityState === 'hidden') leaveRef.current(false); };
    const onPageHide = () => leaveRef.current(false);
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('pagehide', onPageHide);
    return () => {
      document.removeEventListener('visibilitychange', onHide);
      window.removeEventListener('pagehide', onPageHide);
    };
  }, []);
  // Démontage du cours (retour au tableau de bord, autre page) = l'élève a quitté la séance
  useEffect(() => () => leaveRef.current(true), []);

  // Fermeture finale et validation dans l'emploi du temps
  const handleFinishAndExit = () => {
    notifySessionCompleted();
  };

  // Validation de la séance dans le planning, puis passage direct aux mini-jeux (mode fun sans casser l'EDT)
  const handleFinishAndPlayMiniGames = () => {
    notifySessionCompleted();
    onOpenMiniGames?.();
  };

  // Bilan honnête de la séance (affiché à la fin) : score réel et XP après erreurs
  const scoredPoints = Object.values(pointScores);
  const sessionFirstTry = scoredPoints.reduce((n, s) => n + s.firstTry, 0);
  const sessionSteps = scoredPoints.reduce((n, s) => n + s.total, 0);
  const sessionScorePct = sessionSteps ? Math.round((sessionFirstTry / sessionSteps) * 100) : null;
  const sessionBaseXp = lessonXp(durationMinutes);
  const sessionXp = lessonXpAfterMistakes(durationMinutes, mistakeCount);

  // =========================================================================
  // POMODORO : chrono de VRAI travail, fin de séance, pause
  // =========================================================================
  const timedPhase = phase === 'warmup' || phase === 'intro' || phase === 'story' || phase === 'learning' || phase === 'catchup' || phase === 'recall' || phase === 'point_celebration' || phase === 'chapter_transition' || phase === 'feynman';
  const { isIdle: coachIdle } = coach;
  useEffect(() => {
    if (!workLimitSec || !timedPhase || !timerStarted || overtime || shortBreakEndsAt !== null) return;
    const timer = setInterval(() => {
      // Le chrono ne compte pas quand l'élève a quitté l'appli ou ne fait plus rien
      if (document.visibilityState === 'hidden' || coachIdle) return;
      setWorkSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [workLimitSec, timedPhase, coachIdle, timerStarted, overtime, shortBreakEndsAt]);

  // Pause Pomodoro au bout de chaque bloc de 25 min de vrai travail (sauf le dernier bloc, suivi de la fin).
  // Déclenchée seulement dans l'écran principal de la leçon (jamais au milieu de l'intro ou d'un oral Feynman).
  const breakablePhase = phase === 'learning' || phase === 'catchup' || phase === 'recall' || phase === 'warmup' || phase === 'point_celebration';
  useEffect(() => {
    if (!pomo || overtime || shortBreakEndsAt !== null || !breakablePhase) return;
    const next = pomo.breaksAtWorkMinutes[breaksDoneRef.current];
    if (next === undefined || workSeconds < next * 60) return;
    breaksDoneRef.current += 1;
    setShortBreakEndsAt(Date.now() + POMODORO_BREAK_MIN * 60 * 1000);
    try { soundFX.playCheckmarkPop(); } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [workSeconds, breakablePhase]);
  // Compte à rebours de la pause (heure de fin : juste même si le téléphone s'est mis en veille)
  useEffect(() => {
    if (shortBreakEndsAt === null) return;
    const t = setInterval(() => setBreakTick((n) => n + 1), 500);
    return () => clearInterval(t);
  }, [shortBreakEndsAt]);
  const shortBreakLeftSec = shortBreakEndsAt === null ? 0 : Math.max(0, Math.ceil((shortBreakEndsAt - Date.now()) / 1000));

  /**
   * Mémorise l'endroit exact où l'élève s'arrête au milieu d'une mini-leçon (marque-page) :
   * à la séance suivante de ce volet, il reprend à cette question, puis continue avec les points suivants.
   * Si toutes les étapes étaient faites (rappel de fin de leçon), la mini-leçon compte comme validée.
   */
  const saveWhereStopped = () => {
    if ((phase === 'learning' || phase === 'catchup') && currentPoint) {
      const nextIndex = phase === 'learning' ? exerciseIndex + (isAnswerChecked ? 1 : 0) : pointExercises.length;
      const mastered = isAnswerChecked && isAnswerCorrect && !masteredIndices.includes(activeStepIndex) ? [...masteredIndices, activeStepIndex] : masteredIndices;
      const missed = isAnswerChecked && !isAnswerCorrect && phase === 'learning' && !missedIndices.includes(activeStepIndex) ? [...missedIndices, activeStepIndex] : missedIndices;
      // Rien de répondu dans cette mini-leçon : pas besoin de marque-page, elle reprendra au début
      if (nextIndex === 0 && mastered.length === 0 && missed.length === 0) return;
      // Toutes les étapes faites et toutes les erreurs rattrapées : la mini-leçon est validée
      if (nextIndex >= pointExercises.length && missed.every((i) => mastered.includes(i))) {
        recordPointDone();
        return;
      }
      saveResumeBookmark(userId, stemSubjectId, gradeLevel, activeSubCategory, {
        pointId: currentPoint.id, exerciseIndex: nextIndex, mastered, missed, savedAt: new Date().toISOString(),
      });
    } else if (phase === 'recall') {
      recordPointDone(); // toutes les étapes étaient faites : la mini-leçon compte
    }
  };

  /**
   * Fin du temps (Pomodoro / Time Blocking). Comme pour toutes les séances, elle n'est validée que si
   * l'élève a fait toutes les mini-leçons prévues pour sa durée (25 min : 3 ; 45 min : 4 à 5 ; 75 min : 6 à 7).
   * Sinon : il peut les finir tout de suite (chrono arrêté), ou s'arrêter là et rattraper la séance plus tard.
   */
  const handleTimeUp = () => {
    try {
      saveWhereStopped(); // marque-page si on est au milieu d'une mini-leçon (rien n'est perdu s'il s'arrête)
    } catch {
      // la fin de séance ne doit jamais bloquer
    }
    const quotaDone = items.length > 0 && recordedPointIdsRef.current.size >= items.length;
    if (quotaDone) {
      try {
        // Séance validée : la prochaine séance de cette matière passera à l'autre volet
        markSessionAlternation(userId, stemSubjectId, gradeLevel, activeSubCategory);
        alternationDoneRef.current = true;
      } catch {}
    }
    resumePhaseRef.current = phase;
    setTimeUpCounted(quotaDone);
    setPauseLeft(POMODORO_PAUSE_SEC);
    try { if (quotaDone) soundFX.playVictoryJingle(); } catch {}
    setPhase('time_up');
  };

  /** Temps écoulé mais mini-leçons pas finies : l'élève continue jusqu'au bout, sans chrono. */
  const handleKeepGoing = () => {
    setOvertime(true);
    setPhase(resumePhaseRef.current);
  };

  useEffect(() => {
    if (workLimitSec && timedPhase && !overtime && workSeconds >= workLimitSec) handleTimeUp();
  }, [workSeconds]);

  // Compte à rebours de la pause
  useEffect(() => {
    if (phase !== 'time_up' || !timeUpCounted) return;
    const timer = setInterval(() => setPauseLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(timer);
  }, [phase, timeUpCounted]);

  // =========================================================================
  // RÈGLE DES 2 MINUTES : après 2 minutes (ou 3 réponses), KONAN demande « Tu continues ? »
  // =========================================================================
  useEffect(() => {
    if (!isTwoMinutes || kickDoneRef.current || !questionPhase) return;
    const timer = setInterval(() => {
      if (document.visibilityState === 'hidden') return;
      setKickSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isTwoMinutes, questionPhase]);

  useEffect(() => {
    if (!isTwoMinutes || kickDoneRef.current) return;
    if (kickSeconds >= 120 || (totalExercisesAnswered >= 3 && !isAnswerChecked)) {
      kickDoneRef.current = true;
      setShowKickPrompt(true);
      try { soundFX.playCheckmarkPop(); } catch {}
    }
  }, [kickSeconds, totalExercisesAnswered, isAnswerChecked, isTwoMinutes]);

  /** Mode concentration (Time Blocking) : plein écran tant que dure le bloc, quitté à la pause. */
  const enterFocusMode = () => {
    try {
      const el = document.documentElement as HTMLElement & { webkitRequestFullscreen?: () => void };
      if (document.fullscreenElement) return;
      if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
      else el.webkitRequestFullscreen?.();
    } catch {
      // plein écran refusé (iPhone, certains navigateurs) : la séance continue normalement
    }
  };
  const leaveFocusMode = () => {
    try { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); } catch { /* rien */ }
  };
  // Depuis le 2026-12-01, TOUTE la séance reste en plein écran jusqu'à ce que l'élève la quitte (App.tsx) :
  // plus de sortie au bilan de fin ; on ne quitte qu'en fermant la vue.
  useEffect(() => () => leaveFocusMode(), []);

  const fmtClock = (sec: number) => `${Math.floor(Math.max(0, sec) / 60)}:${String(Math.max(0, sec) % 60).padStart(2, '0')}`;
  const isTwoVoletLabel = (label: string) => ['Physique', 'Chimie', 'Géométrie', 'Numérique', 'Histoire', 'Géographie'].includes(label);

  // Pomodoro : le chrono affiche le temps restant avant la PROCHAINE pause (bloc de 25 min), puis avant la fin
  const nextBreakMin = pomo ? pomo.breaksAtWorkMinutes[breaksDoneRef.current] : undefined;
  const nextStopSec = workLimitSec ? (nextBreakMin !== undefined ? nextBreakMin * 60 : workLimitSec) : 0;
  /** Chrono Pomodoro affiché en haut (temps de travail restant). */
  const pomodoroPill = workLimitSec ? (
    <span
      className={`shrink-0 whitespace-nowrap px-2.5 py-1 rounded-xl text-xs font-black font-mono tabular-nums border ${coachIdle ? 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-500' : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300'}`}
      title={!timerStarted ? 'Le chrono démarre quand tu commences la leçon' : coachIdle ? 'Chrono en pause : tu ne travailles plus' : 'Temps de travail restant'}
    >
      {overtime ? '⏱ Temps écoulé · on finit' : <>⏱ {fmtClock(nextStopSec - workSeconds)}{coachIdle ? ' · pause' : ''}</>}
    </span>
  ) : null;

  /** Pause Pomodoro en cours de séance (obligatoire : « Reprendre » seulement quand les 5 minutes sont passées). */
  const blocksTotal = pomo ? pomo.breaksAtWorkMinutes.length + 1 : 0;
  const pomodoroBreakOverlay = shortBreakEndsAt !== null ? (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4" role="dialog" aria-modal="true" aria-label="Pause Pomodoro">
      <div className="w-full max-w-sm rounded-3xl bg-white dark:bg-slate-900 border-2 border-sky-300 dark:border-sky-700 p-5 text-center space-y-4 animate-in slide-in-from-bottom-6 duration-300">
        <div className="flex justify-center"><KonanMascot pose="pause" size={110} /></div>
        <div className="space-y-1">
          <p className="text-[11px] font-black uppercase tracking-[0.2em] text-sky-700 dark:text-sky-300">Pomodoro · bloc {breaksDoneRef.current} sur {blocksTotal} terminé</p>
          <h3 className="text-lg font-black text-slate-900 dark:text-white">Pause ! Repose ton cerveau</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">Lève-toi, bois de l’eau, regarde au loin. Pas d’écran pendant la pause : tu retiendras mieux.</p>
        </div>
        <p className="text-4xl font-black font-mono tabular-nums text-slate-900 dark:text-white">{fmtClock(shortBreakLeftSec)}</p>
        <button
          type="button"
          disabled={shortBreakLeftSec > 0}
          onClick={() => setShortBreakEndsAt(null)}
          className="w-full py-3.5 rounded-2xl font-black uppercase tracking-wide bg-sky-500 text-white shadow-[0_4px_0_#0369A1] active:translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:translate-y-0 cursor-pointer"
        >
          {shortBreakLeftSec > 0 ? 'Pause en cours…' : 'Reprendre la leçon'}
        </button>
      </div>
    </div>
  ) : null;

  /** Croix en haut à gauche : quitter la mini-leçon (avec confirmation). */
  const quitButton = (
    <button
      type="button"
      onClick={() => { try { soundFX.playClick(); } catch {} setShowQuitConfirm(true); }}
      aria-label="Quitter la mini-leçon"
      className="shrink-0 -ml-1 p-1.5 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 cursor-pointer"
    >
      <X className="w-6 h-6" strokeWidth={2.6} />
    </button>
  );

  /** « Tu veux vraiment abandonner ? » : KONAN triste, ABANDONNER en rouge. La place dans la leçon est gardée. */
  const quitConfirm = showQuitConfirm ? (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-slate-950/50 p-4" role="dialog" aria-modal="true" aria-labelledby="quit-title">
      <div className="w-full max-w-sm rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 text-center space-y-4 shadow-2xl animate-in slide-in-from-bottom-6 duration-300">
        <div className="flex justify-center"><KonanMascot pose="sad" size={120} /></div>
        <div className="space-y-1">
          <h3 id="quit-title" className="text-lg font-black text-slate-900 dark:text-white">Tu veux vraiment abandonner ?</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">Tu es en plein dans ta mini-leçon. Si tu pars, tu reprendras à cette question la prochaine fois.</p>
        </div>
        <div className="grid gap-2">
          <button
            type="button"
            onClick={() => { try { soundFX.playClick(); } catch {} setShowQuitConfirm(false); }}
            className="w-full py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-wide shadow-[0_4px_0_#1E40AF] active:translate-y-1 cursor-pointer"
          >
            Continuer la leçon
          </button>
          <button
            type="button"
            onClick={() => { setShowQuitConfirm(false); onExit(); }}
            className="w-full py-3 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-black uppercase tracking-wide shadow-[0_4px_0_#991B1B] active:translate-y-1 cursor-pointer"
          >
            Abandonner
          </button>
        </div>
      </div>
    </div>
  ) : null;

  /** Règle des 2 minutes : « Tu t'es lancé ! Tu continues ? » */
  const kickPrompt = showKickPrompt ? (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/50 p-4" role="dialog" aria-modal="true">
      <div className="w-full max-w-sm rounded-3xl bg-white dark:bg-slate-900 border-2 border-emerald-300 dark:border-emerald-700 p-5 text-center space-y-4 animate-in slide-in-from-bottom-6 duration-300">
        <div className="flex justify-center"><KonanMascot pose="jump" size={120} /></div>
        <div className="space-y-1">
          <h3 className="text-lg font-black text-slate-900 dark:text-white">Bravo, tu t’es lancé !</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">Le plus dur, c’était de commencer. Et c’est fait. Tu continues ?</p>
        </div>
        <div className="grid gap-2">
          <button type="button" onClick={() => setShowKickPrompt(false)} className="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black uppercase shadow-[0_4px_0_#15803D] active:translate-y-1 cursor-pointer">
            Je continue
          </button>
          <button type="button" onClick={onExit} className="w-full py-2.5 rounded-2xl text-slate-600 dark:text-slate-300 font-bold text-sm hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
            J’arrête là pour l’instant
          </button>
        </div>
      </div>
    </div>
  ) : null;

  // =========================================================================
  // VUE -1 : COURS EN PRÉPARATION (aucun cours authentique pour cette classe)
  // Jamais de bascule vers le cours d'une autre classe.
  // =========================================================================
  if (noContentAvailable) {
    return (
      <div className="max-w-md mx-auto py-12 px-4 text-center space-y-5">
        <div className="flex justify-center">
          <KonanCube size={64} showStars={false} glow={true} />
        </div>
        <div className="space-y-2">
          <span className="inline-block text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-sky-400/15 text-sky-800 dark:text-sky-300">
            {subjectTitle}
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-tight">
            Tes fiches arrivent bientôt
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {EMPTY_SUBJECT_KONAN_MESSAGE}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            try { soundFX.playClick(); } catch {}
            onExit();
          }}
          className="w-full py-3 rounded-2xl bg-sky-400 hover:bg-slate-700 text-slate-950 font-black text-sm transition-colors cursor-pointer shadow-sm"
        >
          Retour au tableau de bord
        </button>
      </div>
    );
  }

  // =========================================================================
  // VUE 0 : RÈGLE 1 — CHOIX DU PREMIER VOLET (NOUVEL ÉLÈVE)
  // =========================================================================
  if (needsVoletChoice) {
    return (
      <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
        <div className="max-w-xl w-full bg-white dark:bg-slate-900 border-2 border-sky-200 dark:border-sky-400/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 animate-in zoom-in-95 duration-200 my-auto">
          {/* En-tête */}
          <div className="flex items-center gap-4">
            <div className="shrink-0">
              <KonanCube size={56} showStars={true} glow={true} />
            </div>
            <div className="min-w-0 flex-1">
              <span className="text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-sky-400/15 text-sky-800 dark:text-sky-300">
                {subjectTitle} • Première séance
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-tight mt-1">
                {stemSubjectId === 'maths'
                  ? 'Par quel domaine mathématique souhaites-tu commencer aujourd’hui ?'
                  : 'Par quel volet souhaites-tu commencer aujourd’hui ?'}
              </h2>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Le programme officiel de <strong>{subjectTitle}</strong> comporte deux volets complémentaires.
            Choisis librement par lequel tu démarres : Konan alternera ensuite automatiquement à chaque séance !
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {stemSubjectId === 'physique_chimie' ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    try { soundFX.playClick(); } catch {}
                    refreshSessionPayload('physique');
                  }}
                  className="p-5 rounded-2xl border-2 border-sky-200 dark:border-slate-800/80 bg-white dark:bg-slate-800/60 hover:border-sky-400 hover:bg-sky-50/50 dark:hover:bg-slate-950/40 transition-all cursor-pointer text-left space-y-2 group hover:scale-[1.02] shadow-sm"
                >
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    <Zap className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-slate-900 dark:text-white group-hover:text-sky-700 dark:group-hover:text-sky-400">
                      Physique
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-snug mt-0.5">
                      Mécanique, forces, mouvements et circuits électriques.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    try { soundFX.playClick(); } catch {}
                    refreshSessionPayload('chimie');
                  }}
                  className="p-5 rounded-2xl border-2 border-sky-200 dark:border-slate-800/80 bg-white dark:bg-slate-800/60 hover:border-sky-400 hover:bg-sky-50/50 dark:hover:bg-slate-950/40 transition-all cursor-pointer text-left space-y-2 group hover:scale-[1.02] shadow-sm"
                >
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    <FlaskConical className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-slate-900 dark:text-white group-hover:text-sky-700 dark:group-hover:text-sky-400">
                      Chimie
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-snug mt-0.5">
                      Atomes, solutions aqueuses, ions et réactions acido-basiques.
                    </p>
                  </div>
                </button>
              </>
            ) : stemSubjectId === 'histoire_geo' ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    try { soundFX.playClick(); } catch {}
                    refreshSessionPayload('histoire');
                  }}
                  className="p-5 rounded-2xl border-2 border-sky-200 dark:border-slate-800/80 bg-white dark:bg-slate-800/60 hover:border-sky-400 hover:bg-sky-50/50 dark:hover:bg-slate-950/40 transition-all cursor-pointer text-left space-y-2 group hover:scale-[1.02] shadow-sm"
                >
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    <Landmark className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-slate-900 dark:text-white group-hover:text-sky-700 dark:group-hover:text-sky-400">
                      Histoire
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-snug mt-0.5">
                      Décolonisation, construction de l'Afrique, croyances et valeurs.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    try { soundFX.playClick(); } catch {}
                    refreshSessionPayload('geographie');
                  }}
                  className="p-5 rounded-2xl border-2 border-sky-200 dark:border-slate-800/80 bg-white dark:bg-slate-800/60 hover:border-sky-400 hover:bg-sky-50/50 dark:hover:bg-slate-950/40 transition-all cursor-pointer text-left space-y-2 group hover:scale-[1.02] shadow-sm"
                >
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    <Globe className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-slate-900 dark:text-white group-hover:text-sky-700 dark:group-hover:text-sky-400">
                      Géographie
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-snug mt-0.5">
                      Économie ivoirienne, Corée du Sud, CEDEAO et coopération.
                    </p>
                  </div>
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    try { soundFX.playClick(); } catch {}
                    refreshSessionPayload('numerique');
                  }}
                  className="p-5 rounded-2xl border-2 border-sky-200 dark:border-slate-800/80 bg-white dark:bg-slate-800/60 hover:border-sky-400 hover:bg-sky-50/50 dark:hover:bg-slate-950/40 transition-all cursor-pointer text-left space-y-2 group hover:scale-[1.02] shadow-sm"
                >
                  <div className="w-12 h-12 rounded-2xl bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    <Calculator className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-slate-900 dark:text-white group-hover:text-sky-700 dark:group-hover:text-sky-400">
                      Domaine Numérique
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-snug mt-0.5">
                      Calculs, ensembles, équations, inéquations et fonctions.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    try { soundFX.playClick(); } catch {}
                    refreshSessionPayload('geometrie');
                  }}
                  className="p-5 rounded-2xl border-2 border-sky-200 dark:border-slate-800/80 bg-white dark:bg-slate-800/60 hover:border-sky-400 hover:bg-sky-50/50 dark:hover:bg-slate-950/40 transition-all cursor-pointer text-left space-y-2 group hover:scale-[1.02] shadow-sm"
                >
                  <div className="w-12 h-12 rounded-2xl bg-purple-500/15 text-purple-600 dark:text-purple-400 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    <Shapes className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-slate-900 dark:text-white group-hover:text-sky-700 dark:group-hover:text-sky-400">
                      Géométrie
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-snug mt-0.5">
                      Vecteurs, repérage, produit scalaire et transformations.
                    </p>
                  </div>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VUE 1 : DIAGNOSTIC INITIAL (OÙ EN ÊTES-VOUS DANS CETTE SOUS-DISCIPLINE ?)
  // =========================================================================
  if (showChapterSelector) {
    return (
      <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
        <div className="max-w-xl w-full bg-white dark:bg-slate-900 border-2 border-sky-200 dark:border-sky-400/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5 animate-in zoom-in-95 duration-200 my-auto">
          {/* En-tête */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="shrink-0">
                <KonanCube size={54} showStars={false} glow={true} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[11px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-sky-400/15 text-sky-800 dark:text-sky-300">
                    {subjectTitle} • {subCategoryLabel}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {availableSubChapters.length} chapitres officiels
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white leading-tight mt-1">
                  {subCategoryQuestionText || `À quel chapitre êtes-vous arrivés en ${subCategoryLabel} ?`}
                </h2>
              </div>
            </div>

            {/* L'utilisateur ne doit pas quitter tant qu'il n'a pas validé sa session */}
          </div>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Pour synchroniser vos révisions avec votre professeur en <strong>{subCategoryLabel}</strong>, sélectionnez votre chapitre actuel.
            {isTwoVoletLabel(subCategoryLabel)
              ? ' Konan alternera automatiquement ensuite vos séances pour couvrir harmonieusement tout le programme.'
              : ' Konan fera avancer automatiquement vos séances leçon après leçon dans le programme officiel.'}
          </p>

          {/* Bannière d'alternance obligatoire (Règle 2) */}
          {isSecondSessionAlternance ? (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-sky-50 to-purple-50 dark:from-slate-950/60 dark:to-purple-950/50 border-2 border-sky-300 dark:border-slate-700 flex items-center gap-3.5 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-sky-400 text-slate-950 flex items-center justify-center shrink-0 shadow-sm">
                <RefreshCw className="w-5 h-5 animate-spin-slow" />
              </div>
              <div className="space-y-0.5">
                <div className="text-[11px] font-black uppercase tracking-wider text-sky-800 dark:text-sky-300">
                  Alternance obligatoire
                </div>
                <p className="text-xs sm:text-sm font-black text-slate-900 dark:text-white leading-snug">
                  {alternanceBannerText || `La dernière séance tu as travaillé l'autre volet, aujourd'hui place à la ${subCategoryLabel} !`}
                </p>
              </div>
            </div>
          ) : needsVoletChoice && (stemSubjectId === 'physique_chimie' || stemSubjectId === 'maths') ? (
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                Sélectionne ton volet de démarrage :
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                {stemSubjectId === 'physique_chimie' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        if (activeSubCategory !== 'chimie') {
                          handleSwitchSubCategoryInSelector('chimie');
                        }
                      }}
                      className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer flex items-center gap-3 ${
                        activeSubCategory === 'chimie'
                          ? 'border-sky-400 bg-sky-50 dark:bg-slate-950/60 shadow-md ring-2 ring-sky-400/20 text-sky-900 dark:text-white'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                      }`}
                    >
                      <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                        <FlaskConical className="w-5 h-5 stroke-[2.5]" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-black">Chimie</div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400 break-words min-w-0">Atomes et réactions</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (activeSubCategory !== 'physique') {
                          handleSwitchSubCategoryInSelector('physique');
                        }
                      }}
                      className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer flex items-center gap-3 ${
                        activeSubCategory === 'physique'
                          ? 'border-sky-400 bg-sky-50 dark:bg-slate-950/60 shadow-md ring-2 ring-sky-400/20 text-sky-900 dark:text-white'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                      }`}
                    >
                      <div className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                        <Zap className="w-5 h-5 stroke-[2.5]" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-black">Physique</div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400 break-words min-w-0">Mécanique et électricité</div>
                      </div>
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        if (activeSubCategory !== 'numerique') {
                          handleSwitchSubCategoryInSelector('numerique');
                        }
                      }}
                      className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer flex items-center gap-3 ${
                        activeSubCategory === 'numerique'
                          ? 'border-sky-400 bg-sky-50 dark:bg-slate-950/60 shadow-md ring-2 ring-sky-400/20 text-sky-900 dark:text-white'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                      }`}
                    >
                      <div className="w-9 h-9 rounded-xl bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                        <Calculator className="w-5 h-5 stroke-[2.5]" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-black">Numérique</div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400 break-words min-w-0">Calculs et fonctions</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (activeSubCategory !== 'geometrie') {
                          handleSwitchSubCategoryInSelector('geometrie');
                        }
                      }}
                      className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer flex items-center gap-3 ${
                        activeSubCategory === 'geometrie'
                          ? 'border-sky-400 bg-sky-50 dark:bg-slate-950/60 shadow-md ring-2 ring-sky-400/20 text-sky-900 dark:text-white'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                      }`}
                    >
                      <div className="w-9 h-9 rounded-xl bg-purple-500/15 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
                        <Shapes className="w-5 h-5 stroke-[2.5]" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-black">Géométrie</div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400 break-words min-w-0">Vecteurs et droites</div>
                      </div>
                    </button>
                  </>
                )}
              </div>
            </div>
          ) : null}

          {/* Indicateur de sélection en cours */}
          {selectedChapter ? (
            <div className="px-3.5 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-700/60 flex items-center justify-between text-xs text-emerald-800 dark:text-emerald-300">
              <span className="font-bold flex items-center gap-1.5 break-words min-w-0">
                <CheckCircle2 size={15} className="shrink-0 text-emerald-600 dark:text-emerald-400" />
                Chapitre sélectionné : {selectedChapter.title.startsWith('Leçon') ? selectedChapter.title : `Ch. ${selectedChapter.order} — ${selectedChapter.title}`}
              </span>
              <span className="text-[10px] font-mono shrink-0 ml-2 font-bold px-1.5 py-0.5 rounded bg-emerald-500/20">
                {selectedChapter.officialVolumeHours || 12}h
              </span>
            </div>
          ) : (
            <div className="px-3.5 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700/60 flex items-center gap-2 text-xs text-amber-800 dark:text-amber-300">
              <Sparkles size={14} className="shrink-0 text-amber-600 dark:text-amber-400" />
              <span>Clique sur ton chapitre actuel en {subCategoryLabel} pour démarrer.</span>
            </div>
          )}

          {/* Liste dynamique et défilable des chapitres */}
          <div className="space-y-2 max-h-[46vh] overflow-y-auto pr-1">
            {availableSubChapters.length === 0 ? (
              <div className="text-center py-6 text-xs text-slate-400">
                Chargement des chapitres officiels de {subCategoryLabel}...
              </div>
            ) : (
              <>
              {availableSubChapters.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => { soundFX.playCheckmarkPop(); setSelectedChapter(ch); }}
                  className={`w-full text-left p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                    selectedChapter?.id === ch.id
                      ? 'bg-sky-50 dark:bg-slate-950/80 border-sky-400 dark:border-sky-400 text-sky-900 dark:text-sky-200 shadow-sm ring-2 ring-sky-400/20'
                      : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-sky-300 dark:hover:border-slate-600'
                  }`}
                >
                  <span className="text-xs sm:text-sm font-bold break-words min-w-0">
                    <MathRenderer text={ch.title.startsWith('Leçon') ? ch.title : `Ch. ${ch.order} — ${ch.title}`} />
                  </span>
                  <span className="text-[11px] font-mono text-slate-400 shrink-0 font-semibold">{ch.officialVolumeHours || 10}h</span>
                </button>
              ))}
              <ChaptersInProgressNote className="mt-1" />
              </>
            )}
          </div>

          {/* Boutons d'action */}
          <div className="pt-2 flex items-center justify-between gap-3 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={() => {
                if (sessionPayload && sessionPayload.itemsToReview.length > 0) {
                  setShowChapterSelector(false);
                } else {
                  onExit();
                }
              }}
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-bold text-xs hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Annuler
            </button>
            <button
              type="button"
              disabled={selectedChapter === null}
              onClick={() => selectedChapter && handleConfirmInitialChapter(selectedChapter.id)}
              className={`px-6 py-2.5 rounded-xl font-black text-xs transition-all flex items-center gap-2 ${
                selectedChapter !== null
                  ? 'bg-gradient-to-r from-sky-400 via-blue-600 to-slate-700 text-white shadow-lg shadow-sky-400/30 hover:from-sky-400 hover:to-blue-500 cursor-pointer active:scale-95'
                  : 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed border border-slate-300 dark:border-slate-700'
              }`}
            >
              <span>{selectedChapter !== null ? 'Démarrer mes révisions' : 'Sélectionne un chapitre'}</span>
              {selectedChapter !== null && <ArrowRight className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VUE 2 : CÉLÉBRATION GLOBALE DE FIN DE SÉANCE D'EDT
  // =========================================================================
  // =========================================================================
  // FEYNMAN : « EXPLIQUE-LE SIMPLEMENT » APRÈS LA MINI-LEÇON
  // =========================================================================
  if (phase === 'feynman' && currentPoint) {
    const reference = [currentPoint.summary, currentPoint.keyRule, (currentPoint as { conceptExplanation?: string }).conceptExplanation]
      .filter(Boolean).join(' ').slice(0, 1500);
    return (
      <div className="max-w-2xl mx-auto py-6 px-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-black uppercase tracking-wider text-slate-600 dark:text-slate-400 break-words min-w-0">
            {subjectTitle} • {subCategoryLabel} • {currentItem ? chapterPositionLabel(currentItem) : ''}
          </span>
          {pomodoroPill}
        </div>
        <FeynmanChallenge
          notion={currentPoint.title}
          reference={reference}
          classe={gradeLevel.replace(/_/g, ' ')}
          matiere={subjectTitle}
          onNotUnderstood={onNotUnderstood}
          onDone={() => {
            const id = currentPoint.id;
            setExplainedPointIds((prev) => new Set(prev).add(id));
            setPhase('point_celebration');
          }}
        />
      </div>
    );
  }

  // =========================================================================
  // POMODORO : TEMPS DE TRAVAIL ÉCOULÉ → PAUSE, PUIS MATIÈRE SUIVANTE
  // =========================================================================
  if (phase === 'time_up') {
    const workedMin = Math.round(workSeconds / 60);
    const doneCount = Math.min(items.length, recordedPointIdsRef.current.size);
    const leftCount = Math.max(1, items.length - doneCount);
    return (
      <div className="max-w-md mx-auto py-10 px-4 text-center space-y-5 animate-in zoom-in-95 duration-300">
        <div className="flex justify-center">
          <KonanMascot pose={timeUpCounted ? 'pause' : 'sad'} size={150} />
        </div>
        {timeUpCounted ? (
          <>
            <div className="space-y-2">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">{workedMin} minute{workedMin > 1 ? 's' : ''} de vrai travail !</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Pause ! {POMODORO_PAUSE_SEC / 60} minutes, bois de l’eau et repose tes yeux.
                {(isTwoVoletLabel(subCategoryLabel)) ? ` La prochaine fois, on passera à l’autre volet ; et quand ${subCategoryLabel} reviendra, tu reprendras exactement là où tu t’es arrêté.` : ' La prochaine fois, tu reprendras exactement là où tu t’es arrêté.'}
              </p>
              <p className="text-sm font-black text-amber-700 dark:text-amber-300">
                {sessionScorePct !== null ? `Score du premier coup : ${sessionScorePct} % · ` : ''}
                {mistakeCount} erreur{mistakeCount > 1 ? 's' : ''} · +{sessionXp} XP
              </p>
            </div>
            <div className="inline-flex items-center justify-center px-6 py-3 rounded-2xl bg-sky-50 dark:bg-sky-950/50 border-2 border-sky-200 dark:border-sky-800 text-3xl font-black font-mono text-sky-700 dark:text-sky-300 tabular-nums">
              {fmtClock(pauseLeft)}
            </div>
            <button
              type="button"
              onClick={afterShine(handleFinishAndExit)}
              className="relative overflow-hidden konan-btn-shine w-full py-4 rounded-2xl font-black uppercase tracking-wide active:translate-y-1 cursor-pointer konan-btn"
            >
              {pauseLeft > 0 ? 'Terminer la séance' : 'Pause terminée : matière suivante'}
            </button>
          </>
        ) : (
          <>
            <div className="space-y-2">
              <h2 className="text-xl font-black text-slate-900 dark:text-white">Le temps est écoulé</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Mini-leçons faites : <strong className="text-slate-900 dark:text-white">{doneCount} sur {items.length}</strong>.
                Pour que la séance compte, il te reste <strong className="text-slate-900 dark:text-white">{leftCount} mini-leçon{leftCount > 1 ? 's' : ''}</strong>.
              </p>
            </div>
            <button
              type="button"
              onClick={afterShine(handleKeepGoing)}
              className="relative overflow-hidden konan-btn-shine w-full py-4 rounded-2xl font-black uppercase tracking-wide active:translate-y-1 cursor-pointer konan-btn"
            >
              Finir {leftCount > 1 ? `mes ${leftCount} mini-leçons` : 'ma mini-leçon'}
            </button>
            <button
              type="button"
              onClick={onExit}
              className="w-full py-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-black uppercase tracking-wide text-sm cursor-pointer"
            >
              M’arrêter ici
            </button>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Si tu t’arrêtes, la séance ne compte pas encore : rattrape-la avant minuit pour gagner tes XP. Tu reprendras là où tu t’es arrêté.
            </p>
          </>
        )}
      </div>
    );
  }

  if (phase === 'session_celebration') {
    return (
      <div className="max-w-2xl mx-auto py-6 sm:py-10 px-4 space-y-6 text-center animate-in zoom-in-95 duration-300">
        {/* Danse de la victoire (VictoryDance) mise de côté le 2026-12-01 à la demande du fondateur : badge d'origine */}
        <div className="relative inline-block">
          <div className="absolute -inset-4 rounded-full bg-emerald-500/20 blur-xl animate-pulse" />
          <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto rounded-3xl flex items-center justify-center relative bg-emerald-500 text-white shadow-[0_5px_0_#047857]">
            <Award className="w-10 h-10 sm:w-12 sm:h-12 stroke-[2.5]" />
          </div>
        </div>

        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-500/30 text-xs font-black uppercase tracking-wider">
            <Check className="w-4 h-4 stroke-[3]" />
            <span>Séance validée • {subCategoryLabel}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            {mistakeCount === 0 ? 'Sans aucune erreur !' : 'Séance terminée'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto leading-relaxed">
            Tu as fait tes <strong>{items.length} mini-leçon{items.length > 1 ? 's' : ''}</strong>.{' '}
            {isTwoVoletLabel(subCategoryLabel)
              ? 'Lors de ta prochaine séance, Konan passera automatiquement à l’autre volet de ton programme !'
              : 'Lors de ta prochaine séance, tu continueras exactement là où tu t’es arrêté !'}
          </p>
        </div>

        {/* Bilan honnête : score du premier coup, erreurs (rattrapage compris) et XP */}
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="p-3 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700">
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">Score</p>
            <p className="text-2xl font-black text-slate-900 dark:text-white tabular-nums">{sessionScorePct === null ? '—' : `${sessionScorePct} %`}</p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">du premier coup</p>
          </div>
          <div className="p-3 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700">
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">Erreurs</p>
            <p className={`text-2xl font-black tabular-nums ${mistakeCount ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'}`}>{mistakeCount}</p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">rattrapage compris</p>
          </div>
          <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-500/10 border-2 border-amber-200 dark:border-amber-500/30">
            <p className="text-[10px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-300">XP gagnés</p>
            <p className="text-2xl font-black text-amber-700 dark:text-amber-300 tabular-nums">+{sessionXp}</p>
            <p className="text-[10px] text-amber-700/80 dark:text-amber-300/80">{mistakeCount ? `${sessionBaseXp} − ${sessionBaseXp - sessionXp}` : `sur ${sessionBaseXp}`}</p>
          </div>
        </div>
        {mistakeCount > 0 && (
          <p className="text-xs text-slate-600 dark:text-slate-300">Chaque erreur retire 1 XP. KONAN te reposera les questions ratées lors des prochaines révisions.</p>
        )}

        {/* Récapitulatif des points maîtrisés */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-left space-y-3 shadow-sm">
          <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Mini-leçons faites aujourd'hui ({items.length}) — réussite du premier coup :
          </span>
          <div className="space-y-2">
            {items.map((item, idx) => {
              const score = pointScores[item.point.id];
              const pct = score && score.total ? Math.round((score.firstTry / score.total) * 100) : null;
              const tone = pct === null || pct === 100
                ? 'text-emerald-600 dark:text-emerald-400'
                : pct >= 70 ? 'text-amber-600 dark:text-amber-400' : 'text-rose-600 dark:text-rose-400';
              return (
                <div
                  key={item.point.id || idx}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0 flex-1">
                    <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span className="font-extrabold text-slate-800 dark:text-slate-200 break-words min-w-0">
                      {item.point.title}
                    </span>
                  </div>
                  <span className={`font-mono font-black shrink-0 pl-2 ${tone}`}>
                    {score ? `${score.firstTry}/${score.total} · ${pct} %` : 'faite'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <button
            type="button"
            onClick={afterShine(handleFinishAndExit)}
            className="relative overflow-hidden konan-btn-shine w-full sm:w-auto px-8 py-4 rounded-2xl font-black text-sm sm:text-base tracking-wide uppercase active:translate-y-1 transition-all cursor-pointer flex items-center justify-center gap-2 mx-auto konan-btn"
          >
            <span>Valider et Enregistrer dans mon planning</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          {onOpenMiniGames && (
            <div className="max-w-lg mx-auto pt-2 space-y-2.5 border-t border-slate-200/80 dark:border-slate-800">
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Ton créneau d’emploi du temps est fini. Envie de continuer pour grimper dans la ligue sans toucher au planning ?
              </p>
              <button
                type="button"
                onClick={handleFinishAndPlayMiniGames}
                className="w-full sm:w-auto mx-auto px-5 py-3 rounded-2xl border-2 border-sky-200 dark:border-sky-400/35 bg-white dark:bg-slate-900 hover:bg-sky-50 dark:hover:bg-sky-950/40 text-slate-900 dark:text-white transition cursor-pointer flex items-center justify-center gap-3 shadow-2xs"
              >
                <Gamepad2 className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0" />
                <div className="text-left">
                  <div className="text-xs sm:text-sm font-black">Valider et jouer aux Mini-jeux</div>
                  <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    XP à gogo · Course aux Questions · Ligue
                  </div>
                </div>
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // VUE 3 : ÉCRAN D'INTRODUCTION ANIMÉ DE LA MINI-LEÇON (ÉTAPE 0)
  // =========================================================================
  if (phase === 'intro' && currentItem && currentPoint) {
    const numQuestions = pointExercises.length || currentPoint.structuredSteps?.length || 8;
    const objectives = [
      `Comprendre le contexte réel et la définition simple de : ${currentPoint.title}`,
      currentPoint.formulas && currentPoint.formulas.length > 0
        ? `Manipuler la formule clé : ${currentPoint.formulas[0].name}`
        : `Identifier les principes d’application et la démarche rigoureuse`,
      currentPoint.keyRule
        ? `Retenir le réflexe d'examen : ${currentPoint.keyRule}`
        : `Éviter les erreurs classiques et pièges fréquents signalés aux examens`,
      `Réussir les ${numQuestions} étapes progressives pour valider cette leçon avec un score de ${numQuestions}/${numQuestions}`
    ];

    return (
      <div className="max-w-2xl mx-auto py-6 sm:py-10 px-4 space-y-6 text-center animate-in zoom-in-95 duration-300">
        {quitConfirm}
        <div className="flex justify-start -mt-2 -mb-4">{quitButton}</div>
        {/* Top bar avec alternance */}
        <div className="flex flex-col items-center gap-2 pb-3 border-b border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: subjectMeta.color }}
            />
            <span className="text-xs font-black uppercase tracking-wider text-slate-600 dark:text-slate-400">
              {subjectTitle} • {subCategoryLabel} • Ch. {currentItem.chapterOrder} • {chapterPositionLabel(currentItem)}
            </span>
          </div>
          {/* Chrono sur sa propre ligne : toujours visible en entier */}
          {pomodoroPill}
        </div>

        {/* Reprise : la séance précédente de ce volet s'était arrêtée au milieu de cette mini-leçon */}
        {resumeRef.current && resumeRef.current.pointId === currentPoint.id && (
          <div className="p-3 rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 text-sm font-bold text-sky-900 dark:text-sky-100">
            Tu reprends là où tu t’étais arrêté : étape {Math.min(resumeRef.current.exerciseIndex + 1, numQuestions)} sur {numQuestions}.
          </div>
        )}

        {/* Pomodoro / Time Blocking : la règle du jeu en une ligne */}
        {workLimitSec && activeItemIndex === 0 && (
          <div className="p-3.5 rounded-2xl bg-rose-50/80 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/60 text-left text-xs sm:text-sm text-rose-900 dark:text-rose-100 font-semibold leading-relaxed">
            <strong>{isTimeBlocking ? 'Séance Time Blocking :' : 'Séance Pomodoro :'}</strong>{' '}
            {pomo && pomo.breaksAtWorkMinutes.length > 0
              ? <>{pomo.breaksAtWorkMinutes.length + 1} blocs de travail (25 min au plus) séparés par {POMODORO_BREAK_MIN} minutes de pause, soit {pomo.workMinutes} minutes de vrai travail, puis {POMODORO_PAUSE_SEC / 60} minutes de pause à la fin.</>
              : <>{Math.round(workLimitSec / 60)} minutes de vrai travail{isTimeBlocking ? ' sur cette seule matière, sans changer de sujet' : ''}, puis {POMODORO_PAUSE_SEC / 60} minutes de pause.</>}
            La séance compte quand tes {items.length} mini-leçon{items.length > 1 ? 's sont faites' : ' est faite'}.
            Le chrono démarre quand tu cliques sur « Commencer la leçon », et il s’arrête si tu quittes l’appli ou si tu ne fais plus rien.
          </div>
        )}

        {/* Feynman : la règle du jeu en une ligne */}
        {isFeynman && activeItemIndex === 0 && (
          <div className="p-3.5 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-left text-xs sm:text-sm text-amber-900 dark:text-amber-100 font-semibold leading-relaxed">
            <strong>Séance Feynman :</strong> à la fin de chaque leçon, tu l’expliques avec tes mots, à l’oral ou par écrit. KONE, le meilleur ami de KONAN, te dit si c’est juste, clair et simple.
          </div>
        )}

        {/* Mascotte KonanCube animée */}
        <div className="relative inline-block my-2">
          <div className="absolute -inset-4 rounded-full bg-sky-400/20 blur-xl animate-pulse" />
          <div className="relative transform hover:scale-105 transition-transform duration-300 cursor-pointer">
            <KonanCube size={72} showStars={true} glow={true} />
          </div>
        </div>

        {/* Titres */}
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => setShowChapterSelector(true)}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 hover:bg-sky-100 dark:bg-slate-950/60 dark:hover:bg-slate-900/70 border border-sky-200/80 dark:border-slate-800/60 text-sky-800 dark:text-sky-300 text-xs font-bold cursor-pointer transition-colors"
            title="Changer de chapitre"
          >
            <span>Ch. {currentItem.chapterOrder} : {currentItem.chapterTitle}</span>
            <span className="text-[10px] text-sky-700 font-normal underline dark:text-sky-300">Changer ▾</span>
          </button>
          {currentItem.isReview && (
            <p className="text-xs sm:text-sm font-bold text-amber-700 dark:text-amber-300">
              Révision : tu as déjà vu cette leçon. Je la remets pour que tu la retiennes (en priorité celles où tu as fait des erreurs).
            </p>
          )}
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
            {currentPoint.title}
          </h1>
        </div>

        {/* Méthode de la séance, expliquée en une ligne */}
        {isActiveRecall && (
          <div className="p-3.5 rounded-2xl bg-violet-50/80 dark:bg-violet-950/40 border border-violet-200 dark:border-violet-700/60 text-left flex items-start gap-3">
            <Brain className="w-5 h-5 text-violet-600 dark:text-violet-300 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-violet-900 dark:text-violet-100 font-semibold leading-relaxed">
              <strong>Séance Rappel actif :</strong> quand une notion a déjà été vue, je te pose la question avant de te montrer la fiche.
              Et à la fin de la leçon, tu te testes de mémoire sur 3 questions.
            </p>
          </div>
        )}

        {/* Objectifs clés */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-left space-y-3 shadow-xs">
          <span className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
            <Brain className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Ce que tu vas maîtriser dans cette séance (Objectifs clés) :</span>
          </span>
          <ul className="space-y-2.5">
            {objectives.map((obj, i) => (
              <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                {/* Phrase complète, formules dessinées (jamais de « $ » ni de « … ») */}
                <span className="min-w-0 break-words"><MathRenderer text={obj} /></span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bouton d'action rebondissant */}
        <div className="pt-2">
          <button
            type="button"
            onClick={() => {
              try { soundFX.playCheckmarkPop(); } catch {}
              // La lumière traverse le bouton, puis la leçon commence
              afterShine(() => {
                // Time Blocking : mode concentration, l'écran entier est consacré à la matière
                if (isTimeBlocking && activeItemIndex === 0) enterFocusMode();
                startLearningAt(0, currentPoint, Boolean(currentItem?.isReview));
              })();
            }}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl font-black text-sm sm:text-base tracking-wide uppercase active:translate-y-1 transition-all cursor-pointer flex items-center justify-center gap-3 mx-auto relative overflow-hidden konan-btn-shine konan-btn"
          >
            <span>C'est parti ! Commencer la leçon</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VUE 4 : INTERFACE DE MINI-LEÇON ACTIVE (COURS CONTINU + TEST IMMÉDIAT)
  // =========================================================================
  if (!currentItem || !currentPoint) {
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-4">
        <KonanCube size={60} showStars={false} glow={true} />
        <p className="text-sm font-bold text-slate-600 dark:text-slate-300">
          Chargement du programme officiel de {subCategoryLabel}...
        </p>
      </div>
    );
  }

  const totalSteps = pointExercises.length || 8;
  // Barre de progression : la révision du jour et le rappel de mémoire ont leur propre compteur
  const answeredNow = isAnswerChecked ? 1 : 0;
  const barDone = phase === 'warmup' ? warmupIndex + answeredNow : phase === 'recall' ? recallIndex + answeredNow : masteredIndices.length;
  const barTotal = phase === 'warmup' ? Math.max(1, warmupItems.length) : phase === 'recall' ? Math.max(1, recallSteps.length) : totalSteps;
  const isLastQuestionOfPhase = phase === 'warmup' ? warmupIndex >= warmupItems.length - 1 : phase === 'recall' ? recallIndex >= recallSteps.length - 1 : false;
  // Mini-leçons de CETTE séance (25 min : 3 ; 45 min : 4-5 ; 75 min : 6-7) : c'est ce compteur que l'élève doit voir.
  // Avant, seul « 1 / 8 » s'affichait (les 8 étapes de la leçon en cours) avec « 8/8 requis » :
  // l'élève croyait devoir faire 8 leçons en 25 min.
  const sessionLessonTotal = Math.max(1, sessionPayload?.itemsToReview.length || 1);
  const sessionLessonNumber = Math.min(activeItemIndex + 1, sessionLessonTotal);

  if (phase === 'story') {
    const storySpec = getOralStoryForPoint(currentPoint, currentItem.chapterTitle);
    return (
      <div className="max-w-3xl mx-auto py-4 sm:py-6 px-3 sm:px-6 space-y-4">
        <KonanCoachBubble message={coach.message} onDismiss={coach.dismiss} onAction={coach.imHere} />
        {kickPrompt}
        {pomodoroBreakOverlay}
        {quitConfirm}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800/60">
          <div className="flex items-center gap-2 min-w-0">
            {quitButton}
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: subjectMeta.color }}
            />
            <span className="text-xs font-extrabold uppercase tracking-wide text-slate-700 dark:text-slate-300 break-words min-w-0">
              {subjectTitle} • {subCategoryLabel} • Ch. {currentItem.chapterOrder} • {chapterPositionLabel(currentItem)}
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {pomodoroPill}
            <span className="px-2.5 py-1 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-black tabular-nums whitespace-nowrap">
              Leçon {sessionLessonNumber}/{sessionLessonTotal}
            </span>
          </div>
        </div>
        <OralStoryCard
          key={`story-${currentPoint.id}`}
          story={storySpec}
          finishLabel="J'ai lu l'histoire · Passer aux questions"
          onFinishStory={() => {
            markStoryHeard(userId, currentPoint.id);
            setPhase('learning');
          }}
        />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-4 sm:py-6 px-3 sm:px-6 space-y-4">
      {/* KONAN réagit (inactivité, réponses au hasard, série de bonnes réponses…) */}
      <KonanCoachBubble message={coach.message} onDismiss={coach.dismiss} onAction={coach.imHere} />
      {kickPrompt}
      {pomodoroBreakOverlay}
      {quitConfirm}
      {/* 1. BARRE DE PROGRESSION STYLE DUOLINGO (TOP) : toute la largeur, bien visible sur téléphone */}
      <div className="space-y-2 w-full pb-1">
        <div className="flex items-center gap-2.5 w-full">
          {quitButton}
          {/* Barre de progression continue Style Duolingo (dynamique selon le combo) */}
          <div className="flex-1 min-w-0 h-4 sm:h-5 bg-slate-200 dark:bg-slate-900 rounded-full overflow-hidden border border-slate-300 dark:border-slate-800/80 p-0.5 shadow-inner">
            <div
              className={`h-full rounded-full transition-all duration-500 ease-out relative shadow-sm ${
                correctStreak >= 5
                  ? 'bg-gradient-to-r from-emerald-400 to-amber-400'
                  : correctStreak >= 3
                    ? 'bg-gradient-to-r from-emerald-400 to-teal-300'
                    : 'bg-emerald-400'
              }`}
              style={{ width: `${Math.min(100, Math.max(0, (barDone / barTotal) * 100))}%` }}
            >
              <div className="absolute top-0.5 left-2 right-2 h-1 bg-white/35 rounded-full" />
            </div>
          </div>

          {correctStreak >= 2 && (
            <div
              key={correctStreak}
              className={`konan-combo-pop shrink-0 px-2.5 py-1 rounded-xl border text-xs font-black tabular-nums whitespace-nowrap ${
                correctStreak >= 5
                  ? 'bg-amber-500/15 border-amber-400/50 text-amber-700 dark:text-amber-300'
                  : correctStreak >= 3
                    ? 'bg-orange-500/15 border-orange-400/40 text-orange-700 dark:text-orange-300'
                    : 'bg-emerald-500/15 border-emerald-400/40 text-emerald-700 dark:text-emerald-300'
              }`}
              title={`${correctStreak} bonnes réponses d’affilée`}
            >
              {correctStreak >= 5
                ? `${correctStreak} d’affilée ⚡`
                : correctStreak >= 3
                  ? `${correctStreak} d’affilée 🔥`
                  : `${correctStreak}×`}
            </div>
          )}

          {/* Leçon de la séance (ex. « Leçon 1/3 ») : la barre, elle, avance avec les étapes de la leçon en cours */}
          <div
            className="shrink-0 px-2.5 py-1 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-black tabular-nums whitespace-nowrap"
            title={`Mini-leçons de cette séance : ${sessionLessonTotal}`}
          >
            Leçon {sessionLessonNumber}/{sessionLessonTotal}
          </div>
        </div>
        {/* Chrono (Pomodoro / Time Blocking) sur sa propre ligne : jamais caché ni coupé */}
        {pomodoroPill && <div className="flex justify-end">{pomodoroPill}</div>}
      </div>

      {/* 2. FIL D'ARIANE / CONTEXTE DE LA LEÇON */}
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-1 pb-1 border-b border-slate-100 dark:border-slate-800/60">
        <div className="flex items-center gap-2 break-words min-w-0">
          <span
            className="w-2.5 h-2.5 rounded-full shrink-0"
            style={{ backgroundColor: subjectMeta.color }}
          />
          <span className="font-extrabold uppercase tracking-wide text-slate-700 dark:text-slate-300 break-words min-w-0">
            {phase === 'warmup'
              ? `${subjectTitle} • ${subCategoryLabel} • Révision du jour`
              : `${subjectTitle} • ${subCategoryLabel} • Ch. ${currentItem.chapterOrder} • ${chapterPositionLabel(currentItem)}`}
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {(phase === 'warmup' || phase === 'recall') && (
            <span className="px-2 py-0.5 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-700 dark:text-violet-300 text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
              <Brain className="w-3 h-3" />
              <span>{phase === 'warmup' ? 'Révision espacée' : 'Rappel de mémoire'}</span>
            </span>
          )}
          {phase === 'catchup' && (
            <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-[10px] font-black uppercase tracking-wider flex items-center gap-1 animate-pulse">
              <RotateCcw className="w-3 h-3" />
              <span>Rattrapage</span>
            </span>
          )}

          {phase !== 'warmup' && phase !== 'recall' && (
            <div className="flex items-center gap-1.5 font-bold text-sky-700 dark:text-sky-400">
              <Target className="w-3.5 h-3.5" />
              <span>Étape {activeStepIndex + 1}/{totalSteps}</span>
            </div>
          )}
        </div>
      </div>

      {/* =================================================================== */}
      {/* MODE DUOLINGO : 1 SEUL POINT DE COURS -> 1 QCM -> SUIVANT           */}
      {/* =================================================================== */}
      {questionPhase && activeExercise && activeCourseSlice && (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-200">
          {/* Question DE MÉMOIRE : la fiche reste cachée tant que l'élève n'a pas répondu */}
          {retrievalMode && !isAnswerChecked && (
            <div className="p-3.5 rounded-2xl bg-violet-50/80 dark:bg-violet-950/40 border border-violet-200 dark:border-violet-700/60 flex items-center gap-3">
              <Brain className="w-5 h-5 text-violet-600 dark:text-violet-300 shrink-0" />
              <p className="text-xs sm:text-sm font-bold text-violet-900 dark:text-violet-100 leading-snug">
                {phase === 'warmup'
                  ? 'Révision du jour : une question déjà vue revient. Réponds de mémoire, sans regarder le cours.'
                  : phase === 'recall'
                  ? 'Rappel de mémoire : sans regarder la fiche, montre ce que tu as retenu de cette leçon.'
                  : 'De mémoire d’abord : réponds sans la fiche. Elle s’affichera si tu te trompes.'}
              </p>
            </div>
          )}

          {/* Histoire-Géo : bouton discret pour réécouter l'histoire à tout moment (zéro paragraphe de cours classique) */}
          {isHistoireGeo && (phase === 'learning' || phase === 'catchup') && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  try { soundFX.playClick(); } catch {}
                  setPhase('story');
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-amber-300/80 dark:border-amber-400/35 bg-amber-50/90 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200 text-xs font-extrabold hover:bg-amber-100 dark:hover:bg-amber-950/50 cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Relire l’histoire</span>
              </button>
            </div>
          )}

          {/* PARTIE 1 : LA CARTE DE COURS PROGRESSIVE (1 POINT À LA FOIS OU ÉNONCÉ D'EXERCICE) */}
          {showCourseCard && (
          <div className={`p-4 sm:p-6 rounded-2xl border-2 space-y-4 shadow-sm ${
            activeCourseSlice.stepKind
              ? STEP_KIND_STYLE[activeCourseSlice.stepKind].card
              : 'bg-white dark:bg-slate-900 border-sky-100 dark:border-slate-800'
          }`}>
            <div className="flex items-center justify-between gap-2 border-b border-slate-200/70 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-sky-700 dark:text-sky-400 min-w-0">
                {activeCourseSlice.stepKind ? (
                  <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full shrink-0 ${STEP_KIND_STYLE[activeCourseSlice.stepKind].chip}`}>
                    {STEP_KIND_STYLE[activeCourseSlice.stepKind].label}
                  </span>
                ) : (
                  <BookOpen className="w-4 h-4 shrink-0" />
                )}
                <span className="text-[11px] font-black uppercase tracking-wider break-words min-w-0">
                  {retrievalMode ? `Rappel du cours · ${activeCourseSlice.stepBadge}` : activeCourseSlice.stepBadge}
                </span>
              </div>
              {!retrievalMode && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-50 dark:bg-slate-950/60 text-sky-800 dark:text-sky-300">
                  Étape {activeStepIndex + 1} / {totalSteps}
                </span>
              )}
            </div>

            {/* Contenu structuré avec le code couleur pédagogique Bleu / Violet (Liaison 1-pour-1 avec le QCM) */}
            {activeCourseSlice.paragraphText && (
              <PedagogicalParagraph text={activeCourseSlice.paragraphText} />
            )}

            {/* Formule ou Propriété Clé associée à ce point précis */}
            {activeCourseSlice.formula && (
              <SmartKeyFormulaBox
                name={activeCourseSlice.formula.name}
                formula={activeCourseSlice.formula.formula}
                note={activeCourseSlice.formula.note}
              />
            )}

            {/* Support Visuel / Schéma si présent */}
            {activeCourseSlice.visualSchema && (
              <VisualSchemaRenderer schema={activeCourseSlice.visualSchema} />
            )}

            {/* Expérience de laboratoire interactive (Physique-Chimie, lycée uniquement) si présente */}
            {isLyceeGrade(gradeLevel) && activeCourseSlice.interactiveLab && (
              <InteractiveLabCard key={`lab-${activeStepIndex}-${activeCourseSlice.interactiveLab.title}`} lab={activeCourseSlice.interactiveLab} />
            )}

            {/* Point clé / Règle d'or de l'étape si présente */}
            {activeCourseSlice.keyRule && (
              <div className="p-3 rounded-xl bg-emerald-50/90 dark:bg-emerald-950/30 border border-emerald-300/80 dark:border-emerald-500/35 space-y-1">
                <div className="text-[10.5px] font-black uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                  À retenir
                </div>
                <p className="text-xs sm:text-sm text-emerald-950 dark:text-emerald-100 font-semibold leading-relaxed">
                  <MathRenderer text={activeCourseSlice.keyRule} />
                </p>
              </div>
            )}

            {/* Astuce Konan si présente */}
            {activeCourseSlice.konanTip && (
              <div className="p-3.5 rounded-2xl bg-gradient-to-r from-sky-50/90 to-cyan-50/70 dark:from-slate-950/40 dark:to-cyan-950/20 border border-sky-200/80 dark:border-sky-400/30 flex items-start gap-3 shadow-2xs">
                <div className="shrink-0 pt-0.5">
                  <KonanCube size={40} showStars={true} glow={true} />
                </div>
                <div className="space-y-1 min-w-0 flex-1">
                  <span className="text-[11px] font-black uppercase tracking-wider text-sky-800 dark:text-sky-300 flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-amber-500 fill-amber-500" />
                    <span>L'Astuce du Professeur Konan</span>
                  </span>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-medium leading-relaxed">
                    <MathRenderer text={activeCourseSlice.konanTip} />
                  </p>
                </div>
              </div>
            )}
          </div>
          )}

          {/* Mode « Je ne comprends pas » : KONAN réexplique CETTE étape du cours, en discussion */}
          {showCourseCard && onNotUnderstood && (
            <button
              type="button"
              onClick={() => {
                const point = (phase === 'warmup' ? warmupItem?.point : undefined) || currentPoint;
                const reference = [
                  activeCourseSlice.paragraphText,
                  activeCourseSlice.formula ? `${activeCourseSlice.formula.name} : ${activeCourseSlice.formula.formula}` : '',
                  activeCourseSlice.keyRule,
                  point?.summary,
                ].filter(Boolean).join('\n').slice(0, 1800);
                onNotUnderstood({ matiere: subjectTitle, notion: point?.title || subjectTitle, reference });
              }}
              className="w-full sm:w-auto sm:ml-auto flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl border-2 border-sky-200 dark:border-sky-400/40 bg-white dark:bg-slate-900 text-sky-800 dark:text-sky-200 text-sm font-extrabold hover:bg-sky-50 dark:hover:bg-sky-400/10 cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" strokeWidth={2.4} /> Je ne comprends pas cette étape
            </button>
          )}

          {/* PARTIE 2 (charte Excellence, comme la maquette) : la mascotte pose la question, réponses A-D à relief */}
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-amber-800 dark:text-[#F5C451]">
                {phase === 'warmup'
                  ? `Révision ${warmupIndex + 1}/${warmupItems.length} · De mémoire`
                  : phase === 'recall'
                  ? `Rappel ${recallIndex + 1}/${recallSteps.length} · De mémoire`
                  : activeCourseSlice.stepBadge
                  ? `${activeCourseSlice.stepBadge} · Question`
                  : `Question ${activeStepIndex + 1}/${totalSteps}`}
              </span>
              {phase === 'catchup' && (
                <span className="px-2.5 py-1 rounded-full bg-orange-100 text-orange-800 dark:bg-orange-400/15 dark:text-orange-300 text-[11px] font-extrabold uppercase tracking-wider flex items-center gap-1.5">
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Rattrapage</span>
                </span>
              )}
            </div>

            {/* La mascotte et la question dans une bulle */}
            <div className="flex items-end gap-2.5">
              <div className="shrink-0 -mb-1">
                <KonanMascot
                  key={isAnswerChecked ? `ans-${activeStepIndex}-${isAnswerCorrect ? 'ok' : 'ko'}` : 'idle'}
                  pose={
                    isAnswerChecked
                      ? (isAnswerCorrect ? (correctStreak >= 5 ? 'done' : 'jump') : 'encourage')
                      : (selectedOptionIndex !== null ? 'notes' : 'idle')
                  }
                  size={64}
                />
              </div>
              <div className="flex-1 min-w-0 px-4 py-3.5 rounded-[18px] rounded-bl-[4px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-[15px] leading-relaxed font-semibold text-slate-900 dark:text-white">
                {isFillWords
                  ? 'Complète la phrase avec le bon mot.'
                  : isTrueFalse
                    ? <><span className="block text-[12px] font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-300">Vrai ou faux ?</span><MathRenderer text={activeExercise.prompt} /></>
                    : <MathRenderer text={activeExercise.prompt} />}
              </div>
            </div>

            {/* Phrase à compléter : le mot choisi se place dans le trou ; les mots proposés en étiquettes */}
            {isFillWords && (() => {
              const [before, ...rest] = activeExercise.prompt.split('___');
              const after = rest.join('___');
              const picked = selectedOptionIndex !== null ? activeExercise.options![selectedOptionIndex] : null;
              const slotTone = !picked
                ? 'border-dashed border-slate-300 dark:border-white/25 text-transparent'
                : isAnswerChecked
                  ? (isAnswerCorrect ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-200' : 'border-orange-400 bg-orange-50 text-orange-800 dark:bg-orange-400/15 dark:text-orange-200 line-through')
                  : 'border-sky-400 bg-sky-50 text-sky-800 dark:bg-sky-400/15 dark:text-sky-200';
              return (
                <div className="space-y-4">
                  <div className="rounded-2xl border border-slate-200 bg-white px-4 py-4 text-[16.5px] font-semibold leading-[2.1] text-slate-900 dark:border-white/10 dark:bg-slate-900 dark:text-white">
                    <MathRenderer text={before} />
                    <span className={`mx-1 inline-flex min-w-[96px] items-center justify-center rounded-xl border-2 px-2.5 py-0.5 align-middle text-[15px] font-extrabold leading-snug ${slotTone}`}>
                      {picked ? <MathRenderer text={picked} /> : '·'}
                    </span>
                    <MathRenderer text={after} />
                  </div>
                  <div role="radiogroup" aria-label="Mots proposés" className="flex flex-wrap justify-center gap-2.5">
                    {activeExercise.options!.map((opt, oIdx) => {
                      const isSelected = selectedOptionIndex === oIdx;
                      const isRight = isAnswerChecked && oIdx === activeExercise.correctAnswerIndex;
                      const tone = isRight
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-900 shadow-[0_3px_0_#047857] dark:bg-emerald-400/15 dark:text-emerald-100'
                        : isSelected
                          ? 'border-slate-200 bg-slate-100 text-slate-400 shadow-none dark:border-white/10 dark:bg-slate-800 dark:text-slate-500'
                          : 'border-slate-200 bg-white text-slate-900 shadow-[0_3px_0_rgba(15,23,42,0.1)] hover:border-sky-300 dark:border-white/15 dark:bg-slate-900 dark:text-white';
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          disabled={isAnswerChecked}
                          onClick={() => handleSelectOption(oIdx)}
                          className={`rounded-xl border-2 px-4 py-2.5 text-[15px] font-bold transition-all cursor-pointer disabled:cursor-default select-none touch-manipulation active:translate-y-[2px] ${tone} ${isRight ? 'konan-tile-pop' : ''}`}
                        >
                          <MathRenderer text={opt} />
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })()}

            {/* Vrai / Faux : deux gros boutons côte à côte */}
            {isTrueFalse && (
              <div role="radiogroup" aria-label="Vrai ou faux" className="grid grid-cols-2 gap-3">
                {activeExercise.options!.map((opt, oIdx) => {
                  const isSelected = selectedOptionIndex === oIdx;
                  const isRight = isAnswerChecked && oIdx === activeExercise.correctAnswerIndex;
                  const isWrongPick = isAnswerChecked && isSelected && !isAnswerCorrect;
                  const isTrue = /^vrai/i.test(opt);
                  const tone = isRight
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900 shadow-[0_4px_0_#047857] dark:bg-emerald-400/15 dark:text-emerald-100'
                    : isWrongPick
                      ? 'border-orange-400 bg-orange-50 text-orange-900 shadow-[0_4px_0_#C2410C] dark:bg-orange-400/15 dark:text-orange-100'
                      : isAnswerChecked
                        ? 'border-slate-200 bg-white text-slate-400 opacity-60 dark:border-white/10 dark:bg-slate-900'
                        : isSelected
                          ? 'border-sky-400 bg-sky-50 text-sky-900 shadow-[0_4px_0_#0369A1] dark:bg-sky-400/15 dark:text-sky-100'
                          : 'border-slate-200 bg-white text-slate-900 shadow-[0_4px_0_rgba(15,23,42,0.1)] hover:border-sky-300 dark:border-white/15 dark:bg-slate-900 dark:text-white';
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={isAnswerChecked}
                      onClick={() => handleSelectOption(oIdx)}
                      className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl border-2 py-5 text-[17px] font-black transition-all cursor-pointer disabled:cursor-default select-none touch-manipulation active:translate-y-[2px] ${tone} ${isRight ? 'konan-tile-pop' : isWrongPick ? 'konan-tile-nudge' : ''}`}
                    >
                      <span className={`flex h-10 w-10 items-center justify-center rounded-full text-[22px] ${isTrue ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-400/20 dark:text-emerald-300' : 'bg-rose-100 text-rose-700 dark:bg-rose-400/20 dark:text-rose-300'}`} aria-hidden="true">
                        {isTrue ? '✓' : '✗'}
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Support visuel de la question si présent */}
            {activeExercise.visualSchema && (
              <VisualSchemaRenderer schema={activeExercise.visualSchema} />
            )}

            {/* Exercice « Relier » : deux colonnes, un trait se dessine pour chaque bonne paire */}
            {isMatchExercise && (
              <MatchPairsExercise
                key={`${phase}-${activeExercise.id}-${activeStepIndex}-${warmupIndex}-${recallIndex}-${currentCatchupQueueIndex}-${catchupQueue.length}-${attemptNonce}`}
                pairs={activeExercise.pairs!}
                seed={activeExercise.id}
                locked={isAnswerChecked}
                onMistake={() => setCorrectStreak(0)}
                onComplete={handleMatchDone}
              />
            )}

            {/* Réponses : grosses tuiles à relief */}
            {!isMatchExercise && !isFillWords && !isTrueFalse && activeExercise.options && activeExercise.options.length > 0 && (
              <div role="radiogroup" aria-label="Réponses" className="grid gap-2.5">
                {activeExercise.options.map((opt, oIdx) => {
                  const isSelected = selectedOptionIndex === oIdx;
                  const letter = String.fromCharCode(65 + oIdx);
                  const isRight = isAnswerChecked && oIdx === activeExercise.correctAnswerIndex;
                  const isWrongPick = isAnswerChecked && isSelected && !isAnswerCorrect;
                  const tile = isRight
                    ? 'bg-emerald-50 dark:bg-emerald-400/[0.12] border-emerald-500 dark:border-emerald-400 shadow-[0_3px_0_#047857] text-slate-900 dark:text-white font-bold'
                    : isWrongPick
                    ? 'bg-orange-50 dark:bg-orange-400/[0.12] border-orange-400 shadow-[0_3px_0_#C2410C] text-slate-900 dark:text-white font-bold'
                    : isAnswerChecked
                    ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-500 opacity-60'
                    : isSelected
                    ? 'bg-sky-50 dark:bg-sky-400/[0.12] border-sky-400 shadow-[0_3px_0_#0369A1] text-slate-900 dark:text-white font-bold'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10 shadow-[0_3px_0_rgba(15,23,42,0.08)] dark:shadow-[0_3px_0_rgba(255,255,255,0.06)] text-slate-900 dark:text-white font-semibold hover:border-sky-300 dark:hover:border-sky-400/60';
                  const key = isRight
                    ? 'bg-emerald-500 dark:bg-emerald-400 text-white dark:text-[#052E1F] border-transparent'
                    : isWrongPick
                    ? 'bg-orange-400 text-[#431407] border-transparent'
                    : isSelected && !isAnswerChecked
                    ? 'bg-sky-400 text-slate-950 border-transparent'
                    : 'border-slate-300 dark:border-white/20 text-slate-500 dark:text-slate-400';
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={isAnswerChecked}
                      onClick={() => handleSelectOption(oIdx)}
                      className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl border-2 text-left text-[15px] transition-all cursor-pointer disabled:cursor-default select-none touch-manipulation active:translate-y-[2px] ${tile} ${isRight ? 'konan-tile-pop' : isWrongPick ? 'konan-tile-nudge' : ''}`}
                    >
                      <span className={`w-7 h-7 rounded-[9px] border-[1.5px] text-[13px] font-extrabold flex items-center justify-center shrink-0 pointer-events-none ${key}`}>
                        {isRight ? <CheckCircle2 className="w-4 h-4 stroke-[3]" /> : letter}
                      </span>
                      <span className="leading-snug min-w-0 pointer-events-none"><MathRenderer text={opt} /></span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Bouton « Vérifier » (avant la réponse) — « Relier » se vérifie tout seul quand tout est relié */}
            {!isAnswerChecked && !isMatchExercise && (
              <button
                type="button"
                disabled={selectedOptionIndex === null}
                onClick={handleVerifyAnswer}
                className={`w-full h-14 rounded-2xl text-[15px] font-extrabold tracking-wide transition-all flex items-center justify-center select-none ${
                  selectedOptionIndex !== null
                    ? 'konan-btn cursor-pointer'
                    : 'bg-slate-200 dark:bg-slate-900 text-slate-500 dark:text-slate-500 border border-slate-300 dark:border-white/10 cursor-not-allowed'
                }`}
              >
                {selectedOptionIndex === null
                  ? (isFillWords ? 'Choisis un mot' : 'Choisis une réponse')
                  : (phase === 'learning' && activeStepIndex === totalSteps - 1)
                    ? 'Vérifier · Dernière étape'
                    : 'Vérifier'}
              </button>
            )}

            {/* Après la réponse : place réservée pour le bandeau du bas */}
            {isAnswerChecked && <div aria-hidden="true" className="h-64" />}
          </div>

          {/* Bandeau qui monte du bas, comme la maquette : vert si juste, orange sinon */}
          {isAnswerChecked && (() => {
            const firstTry = isAnswerCorrect && phase !== 'catchup' && !missedIndices.includes(activeStepIndex);
            const label = phase === 'warmup' || phase === 'recall'
              ? (isLastQuestionOfPhase ? (phase === 'warmup' ? 'Passer à la leçon du jour' : 'Terminer la mini-leçon') : 'Question suivante')
              : phase === 'catchup'
              ? (isAnswerCorrect ? 'Continuer le rattrapage' : 'Question suivante')
              : isAnswerCorrect
              ? (activeStepIndex === totalSteps - 1 ? 'Terminer la mini-leçon' : 'Continuer')
              : (activeStepIndex === totalSteps - 1 ? 'Passer au rattrapage' : 'J’ai compris');
            return (
              <div
                role="status"
                className={`fixed inset-x-0 bottom-0 z-[60] border-t-2 animate-in slide-in-from-bottom-6 duration-200 ${
                  isAnswerCorrect
                    ? 'bg-emerald-50 border-emerald-500 dark:bg-[#0E2A22] dark:border-emerald-400'
                    : 'bg-orange-50 border-orange-400 dark:bg-[#2A1A0E] dark:border-orange-400'
                }`}
              >
                <div className="max-w-3xl mx-auto px-5 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] space-y-3">
                  <div className="flex items-center gap-3">
                    <span className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${isAnswerCorrect ? 'bg-emerald-500 dark:bg-emerald-400' : 'bg-orange-400'}`}>
                      {isAnswerCorrect
                        ? <CheckCircle2 className="w-6 h-6 text-white dark:text-[#052E1F] stroke-[2.6]" />
                        : <AlertCircle className="w-6 h-6 text-[#431407] stroke-[2.6]" />}
                    </span>
                    <div className="min-w-0">
                      <p className={`text-xl font-extrabold ${isAnswerCorrect ? 'text-emerald-800 dark:text-emerald-300' : 'text-orange-800 dark:text-orange-300'}`}>
                        {isAnswerCorrect ? (firstTry ? 'Exact, du premier coup !' : 'Exact !') : 'Pas tout à fait…'}
                      </p>
                      {isAnswerCorrect && correctStreak >= 2 && (
                        <p className="text-xs font-extrabold text-emerald-700 dark:text-emerald-200">
                          {correctStreak >= 5
                            ? `${correctStreak} d’affilée ⚡ · Imbattable !`
                            : correctStreak >= 3
                              ? `${correctStreak} d’affilée 🔥`
                              : `${correctStreak} bonnes réponses d’affilée`}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className={`text-sm leading-relaxed max-h-40 overflow-y-auto ${isAnswerCorrect ? 'text-emerald-900 dark:text-emerald-50' : 'text-orange-950 dark:text-orange-50'}`}>
                    {!isAnswerCorrect && isMatchExercise && (
                      <p className="font-bold mb-1">
                        {matchMistakes} liaison{matchMistakes > 1 ? 's' : ''} fausse{matchMistakes > 1 ? 's' : ''} avant de tout relier. Les bonnes paires sont tracées en vert.
                      </p>
                    )}
                    {!isAnswerCorrect && !isMatchExercise && activeExercise.options && activeExercise.correctAnswerIndex !== undefined && (
                      <p className="font-bold mb-1">Bonne réponse : <MathRenderer text={activeExercise.options[activeExercise.correctAnswerIndex]} /></p>
                    )}
                    <MathRenderer text={activeExercise.explanation} />
                  </div>
                  <button
                    type="button"
                    onClick={handleContinueAfterFeedback}
                    className={`w-full h-14 rounded-2xl text-[15px] font-extrabold tracking-wide cursor-pointer flex items-center justify-center gap-2 select-none active:translate-y-[3px] transition-transform ${
                      isAnswerCorrect
                        ? 'bg-emerald-400 hover:bg-emerald-300 text-[#052E1F] shadow-[0_4px_0_#047857]'
                        : 'bg-orange-400 hover:bg-orange-300 text-[#431407] shadow-[0_4px_0_#C2410C]'
                    }`}
                  >
                    {label}
                  </button>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* =================================================================== */}
      {/* CÉLÉBRATION D'UNE MINI-LEÇON VALIDÉE                                */}
      {/* =================================================================== */}
      {phase === 'chapter_transition' && chapterTransition && (() => {
        const t = chapterTransition;
        const isLastOfSession = activeItemIndex >= items.length - 1;
        const goOn = () => {
          setChapterTransition(null);
          // Même suite qu'avant (mini-leçon suivante ou fin de séance), sans repasser par l'animation
          try { soundFX.playClick(); } catch {}
          if (activeItemIndex < items.length - 1) {
            setActiveItemIndex(prev => prev + 1);
            setPhase('intro');
            setExerciseIndex(0);
            setSelectedOptionIndex(null);
            setIsAnswerChecked(false);
            setIsAnswerCorrect(false);
            setShowExplanation(false);
            setMissedIndices([]);
            setMasteredIndices([]);
            setCatchupQueue([]);
            setCurrentCatchupQueueIndex(0);
          } else {
            handleSessionCelebration();
          }
        };
        return (
          <ChapterTransitionScreen
            doneTitle={t.doneTitle}
            doneNumber={t.doneNumber}
            nextTitle={t.nextTitle}
            nextNumber={t.nextNumber}
            voletName={t.voletName}
            buttonLabel={isLastOfSession ? 'Terminer la séance' : `Commencer le chapitre ${t.nextNumber ?? ''}`.trim()}
            onContinue={goOn}
          />
        );
      })()}

      {phase === 'point_celebration' && currentItem && (() => {
        // Charte Excellence : « vivant dans la victoire » — mascotte qui saute, confettis, chiffres honnêtes
        const missedCount = new Set(missedIndices).size;
        const firstTry = pointExercises.length - missedCount;
        const remainingInChapter = currentItem.totalPointsInChapter - (currentItem.pointIndexInChapter + 1);
        const isLastOfSession = activeItemIndex >= items.length - 1;
        return (
          <div className="relative overflow-hidden rounded-[28px] bg-white dark:bg-[#0A0F1C] border border-slate-200 dark:border-white/10 px-5 pt-6 pb-6 sm:px-8 text-center animate-in zoom-in-95 duration-200 shadow-xl dark:shadow-none">
            {/* Lueur bleue et confettis : seulement ici, dans la victoire */}
            <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-6 -translate-x-1/2 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.22),rgba(56,189,248,0)_68%)]" />
            <span aria-hidden="true" className="absolute left-[16%] top-[70px] w-2.5 h-[18px] rounded-[3px] bg-[#F5C451] -rotate-[24deg]" />
            <span aria-hidden="true" className="absolute right-[18%] top-[56px] w-2.5 h-[18px] rounded-[3px] bg-emerald-400 rotate-[28deg]" />
            <span aria-hidden="true" className="absolute left-[24%] top-[190px] w-3 h-3 rounded-full bg-orange-400" />
            <span aria-hidden="true" className="absolute right-[22%] top-[176px] w-2 h-4 rounded-[3px] bg-sky-400 -rotate-[40deg]" />
            <span aria-hidden="true" className="absolute left-[38%] top-[30px] w-2 h-2 rounded-full bg-pink-400" />
            <span aria-hidden="true" className="absolute right-[34%] top-[26px] w-2 h-[15px] rounded-[3px] bg-[#F5C451] rotate-[52deg]" />

            <div className="relative space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-300 text-[11px] font-extrabold uppercase tracking-[0.16em]">
                Mini-leçon validée · {activeItemIndex + 1}/{items.length} de la séance
              </span>

              <div className="flex justify-center -mb-1">
                <KonanMascot pose="jump" size={150} />
              </div>

              <div className="space-y-1.5">
                <h2 className="text-2xl sm:text-[28px] font-extrabold tracking-tight leading-tight text-slate-900 dark:text-white">
                  {currentPoint?.title}, c’est acquis !
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                  {currentItem.isLastPointOfChapter
                    ? `C’était la dernière mini-leçon du chapitre « ${currentItem.chapterTitle} ».`
                    : `Plus que ${remainingInChapter} mini-leçon${remainingInChapter > 1 ? 's' : ''} pour finir le chapitre « ${currentItem.chapterTitle} ».`}
                </p>
              </div>

              {pointExercises.length > 0 && (
                <div className="grid grid-cols-3 gap-2.5 max-w-md mx-auto">
                  <div className="rounded-2xl px-2 py-3 bg-slate-50 dark:bg-slate-900 border-[1.5px] border-emerald-300 dark:border-emerald-400/50">
                    <span className="block text-[10px] font-extrabold uppercase tracking-[0.14em] text-emerald-700 dark:text-emerald-300">Questions</span>
                    <span className="block text-[22px] font-extrabold tabular-nums text-slate-900 dark:text-white">{firstTry}/{pointExercises.length}</span>
                    <span className="block text-[11px] text-slate-600 dark:text-slate-400">réussies du 1er coup</span>
                  </div>
                  {/* XP de la séance (vrais chiffres : barème de la séance moins 1 XP par erreur, rattrapage compris) */}
                  <div className="rounded-2xl px-2 py-3 bg-slate-50 dark:bg-slate-900 border-[1.5px] border-amber-300 dark:border-[#F5C451]/55">
                    <span className="block text-[10px] font-extrabold uppercase tracking-[0.14em] text-amber-800 dark:text-[#F5C451]">XP</span>
                    <span className="block text-[22px] font-extrabold tabular-nums text-slate-900 dark:text-white">+{sessionXp}</span>
                    <span className="block text-[11px] text-slate-600 dark:text-slate-400">{mistakeCount ? `${sessionBaseXp} − ${mistakeCount} erreur${mistakeCount > 1 ? 's' : ''}` : 'séance sans erreur'}</span>
                  </div>
                  <div className={`rounded-2xl px-2 py-3 bg-slate-50 dark:bg-slate-900 border-[1.5px] ${missedCount ? 'border-orange-300 dark:border-orange-400/50' : 'border-emerald-300 dark:border-emerald-400/50'}`}>
                    <span className={`block text-[10px] font-extrabold uppercase tracking-[0.14em] ${missedCount ? 'text-orange-700 dark:text-orange-300' : 'text-emerald-700 dark:text-emerald-300'}`}>Erreur{missedCount > 1 ? 's' : ''}</span>
                    <span className="block text-[22px] font-extrabold tabular-nums text-slate-900 dark:text-white">{missedCount}</span>
                    <span className="block text-[11px] text-slate-600 dark:text-slate-400">{missedCount ? (missedCount > 1 ? 'rattrapées' : 'rattrapée') : 'parfait !'}</span>
                  </div>
                </div>
              )}

              {/* KONAN Pro : méthode Feynman à la demande, après chaque mini-leçon */}
              {canExplain && !isFeynman && currentPoint && !explainedPointIds.has(currentPoint.id) && (
                <div className="konan-hairline mx-auto max-w-md rounded-[20px] bg-slate-50 dark:bg-slate-900 border border-amber-300 dark:border-[#F5C451]/45 p-4 text-left space-y-2.5">
                  <div className="flex items-center justify-between">
                    <p className="text-[15px] font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                      <Mic className="w-[18px] h-[18px] text-amber-700 dark:text-[#F5C451]" /> Explique à KONE
                    </p>
                    <span className="px-2 py-0.5 rounded-full border border-amber-400 dark:border-[#F5C451]/50 text-amber-800 dark:text-[#F5C451] text-[10px] font-extrabold tracking-[0.12em]">PRO</span>
                  </div>
                  <p className="text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">
                    Explique la notion avec tes mots, à l’oral ou par écrit. KONE, le meilleur ami de KONAN, te dit en quelques secondes si c’est juste, clair et simple.
                  </p>
                  <button type="button" onClick={() => setPhase('feynman')} className="konan-btn-gold w-full h-[46px] text-sm cursor-pointer">
                    <Mic className="w-4 h-4" /> J’explique (environ 1 minute)
                  </button>
                </div>
              )}

              <div className="pt-1 max-w-md mx-auto">
                <button
                  type="button"
                  onClick={afterShine(handleContinueToNextLesson)}
                  className="relative overflow-hidden konan-btn-shine konan-btn w-full h-14 text-[15px] cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    {currentItem.isLastPointOfChapter && !currentItem.isReview
                      ? 'Continuer'
                      : !isLastOfSession
                        ? `Mini-leçon suivante`
                        : `Terminer la séance (${items.length} mini-leçon${items.length > 1 ? 's' : ''})`}
                    {(!isLastOfSession || (currentItem.isLastPointOfChapter && !currentItem.isReview)) && <ArrowRight className="w-4 h-4 stroke-[2.5]" />}
                  </span>
                </button>
                {/* Compteur de la SÉANCE, séparé du compteur du chapitre (pastille du haut) */}
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Séance du jour : {activeItemIndex + 1} mini-leçon{activeItemIndex + 1 > 1 ? 's' : ''} faite{activeItemIndex + 1 > 1 ? 's' : ''} sur {items.length}</p>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
