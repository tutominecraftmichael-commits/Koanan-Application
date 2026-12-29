// ============================================================================
// KONAN Interactive Tutor - Programme Officiel CI (Maths, Physique-Chimie, SVT)
// ============================================================================
import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Check,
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
  Target,
  Timer,
  X,
  Lightbulb,
  NotebookPen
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
import { hasExplainer, markExplainerSeen } from '../explainer/registry';
import { PlayButton } from '../explainer/PlayButton';
import { VideoPoster } from '../explainer/VideoPoster';

// Explication animée (2026-12-23) : son code (dessins, voix, scénario) n'est chargé qu'à l'ouverture.
const LessonExplainer = React.lazy(() => import('../explainer/LessonExplainer'));
import { afterShine } from '../../lib/shineClick';
import { getCurriculumChapters, loadCurriculumFor } from '../../lib/curriculum/curriculumRegistry';
import { exerciseForReturn } from '../../lib/curriculum/optionShuffle';
import { soundFX } from '../../lib/audioEffects';
import { lessonXp, lessonXpAfterMistakes, type MiniLessonXp } from '../../lib/gamification/gamification';
import { POMODORO_BREAK_MIN, pomodoroPlan } from '../../lib/pomodoro';
import { reportStudyAnswer, startStudyActivity, subjectCardKey } from '../../lib/studyChrono';
import { ChaptersInProgressNote } from '../../components/common/ChaptersInProgressNote';
import { EMPTY_SUBJECT_KONAN_MESSAGE } from '../../lib/contentNotices';
import { findReviewExercise, forgetReview, getDueReviews, getReviewMap, recordReviewAnswer } from '../../lib/curriculum/reviewMemory';
import { useKonanCoach, KonanCoachBubble } from './konanCoach';
import { FeynmanChallenge } from './FeynmanChallenge';
import { TryFirstCard } from './TryFirstCard';
import { pullLearning, startLearningSync } from '../../lib/curriculum/learningCloudSync';
import { MathRenderer, VisualSchemaRenderer, SmartKeyFormulaBox } from '../../components/common/MathRenderer';
import { MatchPairsExercise } from './MatchPairsExercise';
import { AskCommunityButton } from '../community/AskCommunity';
import { ChapterTransitionScreen } from './ChapterTransitionScreen';
import { useScreenShape } from '../../lib/useScreenShape';
import { FullscreenReturnIcon, KonanSays, LessonFlame, LessonLoading, LessonStreakLine } from './lessonUi';
import { chapterCrumb, cleanChapterTitle, subjectCrumb } from './lessonCrumbs';
import { deLabel } from '../../lib/frenchText';
import { isSfxOn } from '../../lib/soundSettings';
import { cheerMascots } from '../../lib/mascotMotion';
import { CelebrationBurst, COMBO_MIN, CorrectSparks, CountUp, isComboCheer, LessonFxStyles, LessonProgressBar, Reveal } from './lessonFx';

/** Fin de mini-leçon : la bougie s'allume à 0,7 s, le bilan apparaît à 1,6 s (puis ses chiffres montent). */
// Phrases de la correction et de la deuxième chance (fondateur 2026-12-26 : « fun, motivant », jamais froid)
const CORRECT_LINES = ['Bien joué !', 'Impeccable !', 'Exact !', 'Bravo !', 'Parfait !', 'Tu gères !'];
const STREAK_LINES = ['En feu !', 'Inarrêtable !', 'Quelle série !'];
const WRONG_LINES = ['Presque !', 'Pas tout à fait !', 'Oups, presque !'];
// Pistes (fondateur 2026-12-28) : une erreur donne d'abord une piste, l'élève réessaie une fois
const HINT_TITLE = 'Presque ! Une piste :';
const HINT_FOUND_LINE = 'Voilà, tu l’as trouvé toi-même !';
const HINT_MISSED_LINE = 'Pas grave, on regarde ensemble.';
const SECOND_CHANCE_LINES = ['Pas grave, on la refait ensemble !', 'Allez, celle-là tu l’as !', 'Cette fois, c’est la bonne !'];
/** Durée en « 1:35 » (carte « Vitesse » du bilan). */
const formatMinSec = (s: number) => `${Math.floor(s / 60)}:${String(Math.max(0, Math.round(s)) % 60).padStart(2, '0')}`;
const CANDLE_IGNITE_MS = 700;
const RESULTS_AFTER_MS = 1600;
import { buzz } from './lessonFxHooks';
import { KonanMascot } from '../../components/common/KonanMascot';
import { KonanCalculatorDrawer } from '../../components/konan-calculator';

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
  /**
   * Appelé dès qu'une mini-leçon est validée : score réel et durée (bougie bleue + XP, vérifiés par le serveur).
   * Renvoie les XP vraiment comptés, affichés à la fin de la mini-leçon.
   */
  onMiniLessonCompleted?: (pointId: string, stats: { firstTry: number; total: number; seconds: number; subCategory: StemSubCategory }) => MiniLessonXp | undefined | void;
  /** Ouvre les mini-jeux (XP à gogo, Course aux Questions) sans modifier le planning du lendemain. */
  onOpenMiniGames?: () => void;
  /** KONAN V2 : mini-leçon choisie sur la carte de la matière (séance d'une seule mini-leçon, sans échauffement). */
  focusPointId?: string;
  focusSubCategory?: StemSubCategory;
  /** Leçon d'essai avant l'inscription (2026-12-28) : pas de compte, donc rien du nuage ni de l'entraide ; une seule leçon. */
  trial?: boolean;
}

/** Questions « à revoir aujourd'hui » (révision espacée), posées au début de la séance. */
interface WarmupItem {
  exercise: InteractiveExercise;
  stepIndex: number;
  point: CurriculumPoint;
  chapterId: string;
  /** Combien de fois l'élève a déjà vu cette question : l'ordre des réponses change à chaque retour. */
  seen: number;
}

type LessonPhase =
  | 'feynman' // Feynman : « Explique-le simplement » (oral ou écrit) après la mini-leçon
  | 'time_up' // Pomodoro : temps de travail écoulé → pause, puis matière suivante
  | 'warmup' // Révision du jour : questions dues (révision espacée), de mémoire, avant la leçon
  | 'intro' // Écran d'introduction animé de la mini-leçon (Présentation, Enjeu Bac/BEPC, Objectifs)
  | 'story' // Histoire-Géo (toutes classes) : récit oral d'abord, puis questions seules sans paragraphes
  | 'explainer' // Explication animée plein écran (voix, dessins, manipulations, questions), au premier passage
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

/**
 * Type de chaque carte de cours. KONAN sérieux (2026-12-12) : cartes blanches pour tous les types,
 * seul le petit libellé change ; le « Piège d'examen » reste en orange pour être repéré.
 */
const STEP_KIND_STYLE: Record<StepKind, { label: string; card: string; chip: string }> = {
  definition: {
    label: 'Définition',
    card: 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800',
    chip: 'text-blue-800 dark:text-blue-300',
  },
  propriete: {
    label: 'Propriété / formule',
    card: 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800',
    chip: 'text-blue-800 dark:text-blue-300',
  },
  methode: {
    label: 'Méthode',
    card: 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800',
    chip: 'text-blue-800 dark:text-blue-300',
  },
  piege: {
    label: "Piège d'examen",
    card: 'bg-orange-50/60 dark:bg-orange-950/20 border-orange-300 dark:border-orange-800/70',
    chip: 'text-orange-800 dark:text-orange-300',
  },
  exemple: {
    label: 'Exemple',
    card: 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800',
    chip: 'text-slate-700 dark:text-slate-300',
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

  // KONAN sérieux (2026-12-12) : texte de cours lisible (15 px), noir sur blanc, termes en gras, sans couleurs vives
  return (
    <div className="space-y-3 text-[15px] leading-[1.65] text-slate-800 dark:text-slate-200">
      {lines.map((line, lIdx) => {
        // Détection de titre numéroté (ex: "1. Vitesse moyenne :")
        const isNumberedTitle = /^[1-4]\.\s+/.test(line);
        if (isNumberedTitle) {
          return (
            <h3 key={lIdx} className="pt-1 text-[16px] font-semibold text-slate-900 dark:text-white">
              <MathRenderer text={line} />
            </h3>
          );
        }

        // Loi fondamentale, théorème, principe d'inertie : encadré gris, avec son libellé
        const isFundamentalLaw = /(?:1ère|2ème|3ème)\s+loi|principe d'inertie|théorème|loi fondamentale|loi de newton|condition d'équilibre/i.test(line);
        if (isFundamentalLaw) {
          return (
            <div key={lIdx} className="px-4 py-3 my-1 rounded-lg bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 space-y-1">
              <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-slate-600 dark:text-slate-400">Loi ou propriété</div>
              <div className="text-slate-900 dark:text-slate-100">
                <MathRenderer text={line.startsWith('-') ? line.slice(1).trim() : line} />
              </div>
            </div>
          );
        }

        // Puce : « terme : définition » (terme en gras) ou simple puce
        if (line.startsWith('-') || line.startsWith('•')) {
          const cleanLine = line.replace(/^[-•]\s*/, '');
          const colonIdx = cleanLine.indexOf(':');

          if (colonIdx > 0 && colonIdx < 55) {
            const term = cleanLine.slice(0, colonIdx).trim();
            const definition = cleanLine.slice(colonIdx + 1).trim();

            return (
              <div key={lIdx} className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-500 shrink-0 mt-[0.6em]" aria-hidden="true" />
                <div className="min-w-0">
                  <strong className="font-semibold text-slate-900 dark:text-white mr-1"><MathRenderer text={term} /> :</strong>
                  <MathRenderer text={definition} />
                </div>
              </div>
            );
          }

          return (
            <div key={lIdx} className="flex items-start gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-500 shrink-0 mt-[0.6em]" aria-hidden="true" />
              <div className="min-w-0"><MathRenderer text={cleanLine} /></div>
            </div>
          );
        }

        // Paragraphe classique
        return (
          <p key={lIdx}>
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
      konanTip: `${cleanExplanation.split('.')[0] || point.keyRule || "Bien lire chaque proposition avant de valider !"}`,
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
  trial = false,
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
  /**
   * Piste après la PREMIÈRE erreur (fondateur 2026-12-28) : l'élève lit une piste liée à la réponse choisie et réessaie
   * une fois. `key` : la question concernée (dès qu'elle change, la piste ne compte plus). `open` : bandeau affiché.
   */
  const [hintTry, setHintTry] = useState<{ key: string; pick: number; hint: string; open: boolean } | null>(null);
  // Affichage de la justification à la demande (bouton "Pourquoi ?") sur bonne réponse
  const [, setShowExplanation] = useState<boolean>(false);

  // Indices des étapes manquées au premier passage (pour la boucle de rattrapage)
  const [missedIndices, setMissedIndices] = useState<number[]>([]);

  // Indices des exercices validés avec succès (la barre avance STRICTEMENT lors d'une bonne réponse)
  const [masteredIndices, setMasteredIndices] = useState<number[]>([]);

  // File d'attente pour la boucle de rattrapage
  const [catchupQueue, setCatchupQueue] = useState<number[]>([]);
  const [currentCatchupQueueIndex, setCurrentCatchupQueueIndex] = useState<number>(0);
  // Essais ratés pendant le rattrapage, par étape : la question revient avec un autre ordre de réponses
  const [catchupFails, setCatchupFails] = useState<Record<number, number>>({});

  // Statistiques globales de la séance
  const [totalFirstTryCorrect, setTotalFirstTryCorrect] = useState<number>(0);
  const [totalExercisesAnswered, setTotalExercisesAnswered] = useState<number>(0);
  // Erreurs de la séance : TOUTES les réponses fausses (révision, leçon, rattrapage, rappel). Chacune retire 1 XP.
  // Avant, la fin de séance affichait 100 % même après des erreurs rattrapées.
  const [mistakeCount, setMistakeCount] = useState<number>(0);
  // Bonnes réponses d’affilée (« combo » : ×2, ×3… ; à 5, la barre prend feu, voir lessonFx.tsx)
  const [correctStreak, setCorrectStreak] = useState<number>(0);
  // Meilleure série de la mini-leçon (montrée à la fin)
  const [bestStreak, setBestStreak] = useState<number>(0);
  /**
   * « Relier » terminé APRÈS des liaisons fausses (fondateur, 2026-12-25) : l'élève corrige sur place, la question
   * n'est pas refaite en entier au rattrapage, mais elle ne compte pas « du premier coup » et chaque liaison
   * fausse a retiré 1 XP.
   */
  const [flawedIndices, setFlawedIndices] = useState<number[]>([]);
  // Sons coupés dans les Paramètres : on le dit UNE seule fois, en texte (jamais d'icône de son sur l'écran)
  const [sfxHint] = useState(() => {
    if (isSfxOn()) return false;
    try {
      if (localStorage.getItem('konan_sfx_hint_v1')) return false;
      localStorage.setItem('konan_sfx_hint_v1', '1');
    } catch { return false; }
    return true;
  });
  const mistakeCountRef = useRef<number>(0);
  mistakeCountRef.current = mistakeCount;
  // Score réel de chaque mini-leçon : bonnes réponses du premier coup sur le nombre d'étapes
  const [pointScores, setPointScores] = useState<Record<string, { firstTry: number; total: number }>>({});
  /** Score de l'explication animée (quand elle tient lieu de mini-leçon) : questions réussies du premier coup. */
  const explainerScoreRef = useRef<{ pointId: string; firstTry: number; total: number } | null>(null);

  // Compteurs déjà enregistrés (la progression est sauvegardée après CHAQUE mini-leçon validée)
  const recordedCountsRef = useRef<{ answered: number; correct: number }>({ answered: 0, correct: 0 });
  // Mini-leçons déjà enregistrées comme validées pendant cette séance (jamais deux fois)
  const recordedPointIdsRef = useRef<Set<string>>(new Set());

  // Révision espacée : questions « à revoir aujourd'hui » posées avant la leçon
  const [warmupItems, setWarmupItems] = useState<WarmupItem[]>([]);
  const [warmupIndex, setWarmupIndex] = useState<number>(0);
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
  // Durée de la mini-leçon qui vient d'être validée : carte « Vitesse » du bilan (fondateur 2026-12-26)
  const [pointSeconds, setPointSeconds] = useState<number>(0);
  // XP vraiment comptés pour la mini-leçon qui vient d'être validée (carte « XP gagnés », fondateur 2026-12-26)
  const [pointXp, setPointXp] = useState<MiniLessonXp | null>(null);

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
        out.push({ exercise: found.exercise, stepIndex: found.stepIndex, point: found.point, chapterId: found.chapter.id, seen: entry.seen || 0 });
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
        // Leçon d'essai : première question tout de suite. L'écran d'accueil reste pour une explication animée
        // (il prévient de mettre le son, et le son a besoin d'un toucher pour démarrer).
        if (trial && !hasExplainer(res.payload.itemsToReview[0]?.point.id)) {
          startLearningAt(0, res.payload.itemsToReview[0]?.point, false);
          return;
        }
        setPhase('intro');
        setExerciseIndex(0);
        setSelectedOptionIndex(null);
        setIsAnswerChecked(false);
        setIsAnswerCorrect(false);
        setShowExplanation(false);
        setMissedIndices([]); setFlawedIndices([]); setBestStreak(0);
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
      setMissedIndices([]); setFlawedIndices([]); setBestStreak(0);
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
    setHintTry(null);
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
          setCatchupFails({});
          setCurrentCatchupQueueIndex(0);
          setPhase('catchup');
          return;
        }
      }
      if (!isReviewItem && bm.exerciseIndex === 0 && hasExplainer(point.id)) {
        setExerciseIndex(0);
        setPhase('explainer');
        return;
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
    // Mini-leçon qui a son explication animée : c'est elle, la leçon (les révisions, elles, restent des questions).
    if (point && !isReviewItem && fallbackIndex === 0 && hasExplainer(point.id)) {
      setPhase('explainer');
      return;
    }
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
    if (!trial) startLearningSync();
    Promise.all([
      trial ? undefined : pullLearning(userId).catch(() => {}),
      loadCurriculumFor(gradeLevel, [stemSubjectId]).catch(() => {}),
    ]).finally(() => { if (alive) setCloudReady(true); });
    return () => { alive = false; };
  }, [userId, gradeLevel, stemSubjectId, trial]);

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
    if (phase === 'warmup') return warmupItem?.stepIndex ?? 0;
    return exerciseIndex;
  }, [phase, exerciseIndex, catchupQueue, currentCatchupQueueIndex, warmupItem]);

  // Fois où chaque question de la leçon avait déjà été vue AVANT cette leçon (figé pendant la leçon)
  const seenBefore: Record<string, number> = useMemo(() => {
    const map = getReviewMap(userId);
    return Object.fromEntries(pointExercises.map((e) => [e.id, map[e.id]?.seen ?? 0]));
  }, [userId, pointExercises]);

  /**
   * Numéro du passage de la question affichée (0 = première fois). Il monte à chaque retour : rattrapage de fin de
   * leçon, nouvel essai du rattrapage, leçon refaite, révision. L'ordre des réponses change avec lui.
   */
  const activeAttempt: number = useMemo(() => {
    if (phase === 'warmup') return (warmupItem?.seen ?? 0) + 1;
    const seen = seenBefore[pointExercises[activeStepIndex]?.id ?? ''] ?? 0;
    const learningAttempt = seen > 0 ? seen + 1 : 0;
    return phase === 'catchup' ? learningAttempt + 1 + (catchupFails[activeStepIndex] ?? 0) : learningAttempt;
  }, [phase, warmupItem, seenBefore, pointExercises, activeStepIndex, catchupFails]);

  // Exercice de compréhension associé à l'étape active
  const activeExercise: InteractiveExercise | undefined = useMemo(() => {
    if (phase === 'warmup') {
      return warmupItem ? exerciseForReturn(warmupItem.exercise, activeAttempt) : undefined;
    }
    if (phase === 'learning' || phase === 'catchup') {
      const exercise = pointExercises[activeStepIndex];
      // Ordre des propositions mélangé (la bonne réponse n'est plus toujours en A), et changé à chaque retour
      return exercise ? exerciseForReturn(exercise, activeAttempt) : undefined;
    }
    return undefined;
  }, [phase, activeStepIndex, pointExercises, warmupItem, activeAttempt]);

  /**
   * « Essaie d'abord » (fondateur 2026-12-29) : certaines étapes posent une petite question AVANT la fiche. Seulement la
   * première fois qu'on suit la leçon ; ni XP ni erreur. La fiche et la question de l'étape arrivent juste après.
   */
  const [triedSteps, setTriedSteps] = useState<string[]>([]);
  const tryKey = `${currentPoint?.id}#${activeStepIndex}`;
  const tryFirst = phase === 'learning' && activeAttempt === 0 && !currentItem?.isReview && !triedSteps.includes(tryKey)
    ? currentPoint?.structuredSteps?.[activeStepIndex]?.tryFirst
    : undefined;
  const tryOpen = Boolean(tryFirst);

  // Question suivante, leçon suivante, rattrapage : l'écran remonte en haut (fondateur 2026-12-25 : l'élève
  // descendait pour répondre et la question suivante restait affichée en bas)
  useEffect(() => {
    try {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    } catch {
      // Ignore
    }
  }, [phase, activeItemIndex, activeStepIndex, warmupIndex, attemptNonce, tryOpen]);

  const isMatchExercise = activeExercise?.type === 'match' && (activeExercise.pairs?.length ?? 0) >= 2;
  // Phrase à compléter (mots proposés) et Vrai / Faux : mêmes réponses qu'un QCM, autre présentation
  const isFillWords = activeExercise?.type === 'fill_words' && activeExercise.prompt.includes('___') && (activeExercise.options?.length ?? 0) >= 2;
  const isTrueFalse = activeExercise?.type === 'true_false' && activeExercise.options?.length === 2;

  // Piste de la question affichée (null : pas encore d'erreur, ou question sans piste)
  const hintKey = `${phase}-${currentPoint?.id}-${activeExercise?.id}-${attemptNonce}`;
  const activeHint = hintTry?.key === hintKey ? hintTry : null;
  const hintOpen = Boolean(activeHint?.open);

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
   * révision du jour, questions ratées qui reviennent en fin de leçon, et leçons déjà vues.
   * (2026-12-14 : plus de « rappel de fin » de 3 questions après le rattrapage : une question ratée revenait 3 fois.)
   */
  const retrievalMode = phase === 'warmup'
    || (isActiveRecall && (phase === 'catchup' || Boolean(currentItem?.isReview)));
  // Histoire-Géo (toutes classes) : fini les paragraphes de cours classiques ; l'histoire est racontée avant, puis questions seules.
  const showCourseCard = isHistoireGeo ? false : (!retrievalMode || (isAnswerChecked && !isAnswerCorrect));

  // KONAN réagit au comportement de l'élève pendant les questions
  const questionPhase = phase === 'learning' || phase === 'catchup' || phase === 'warmup';
  const coach = useKonanCoach(questionPhase);
  const screenShape = useScreenShape();
  const { questionShown } = coach;
  useEffect(() => {
    if (questionPhase && activeExercise) questionShown();
  }, [questionPhase, activeExercise?.id, activeStepIndex, warmupIndex, questionShown]);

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
    if (isAnswerChecked || hintOpen || idx === activeHint?.pick) return;
    setSelectedOptionIndex(idx);
    try {
      // « Pop » rond quand on touche une réponse (fondateur 2026-12-26)
      soundFX.playTap();
    } catch {
      // Safe fail : le son ne doit jamais bloquer la sélection
    }
  };

  // Vérification de la réponse (QCM)
  const handleVerifyAnswer = () => {
    if (selectedOptionIndex === null || !activeExercise || hintOpen) return;
    const isCorrect = Number(selectedOptionIndex) === Number(activeExercise.correctAnswerIndex);
    const wrongPick = activeExercise.options?.[selectedOptionIndex];
    if (activeHint) {
      // Deuxième essai. Trouvé : la faute compte une fois, la question n'est pas refaite en fin de leçon.
      // Raté : correction habituelle (la faute est comptée là-bas, une seule fois elle aussi).
      if (isCorrect) setMistakeCount(prev => prev + 1);
      applyAnswerResult(isCorrect, isCorrect ? activeExercise.options?.[activeHint.pick] : wrongPick, isCorrect ? 1 : 0);
      return;
    }
    const hint = !isCorrect && phase === 'learning' ? activeExercise.wrongHints?.[selectedOptionIndex] : null;
    if (hint) {
      setHintTry({ key: hintKey, pick: selectedOptionIndex, hint, open: true });
      setCorrectStreak(0);
      buzz([80, 50, 80]);
      try { soundFX.playWrong(); } catch { /* le son ne bloque jamais la leçon */ }
      return;
    }
    applyAnswerResult(isCorrect, wrongPick);
  };

  /** « Je réessaie » : la réponse fausse reste barrée, les autres sont de nouveau à choisir. */
  const handleRetryAfterHint = () => {
    try { soundFX.playClick(); } catch { /* idem */ }
    setSelectedOptionIndex(null);
    setHintTry(prev => (prev ? { ...prev, open: false } : prev));
  };

  /**
   * Exercice « Relier » terminé. Fondateur, 2026-12-25 : une liaison fausse ne fait plus tout recommencer.
   * L'élève se corrige sur place ; quand tout est relié, la question est faite (pas de rattrapage). Chaque
   * liaison fausse a déjà retiré 1 XP au moment de l'erreur (handleMatchMistake) ; elle ne compte pas
   * « du premier coup » dans le score.
   */
  const handleMatchMistake = () => {
    setCorrectStreak(0);
    setMistakeCount(prev => prev + 1);
  };
  const handleMatchDone = (mistakes: number) => {
    if (!activeExercise || isAnswerChecked) return;
    setMatchMistakes(mistakes);
    applyAnswerResult(true, undefined, mistakes);
  };

  /**
   * `matchMistakes` : fautes faites avant de réussir (liaisons fausses de « Relier », ou erreur suivie d'une piste),
   * déjà comptées comme erreurs.
   */
  const applyAnswerResult = (isCorrect: boolean, wrongPick?: string, matchMistakes = 0) => {
    if (!activeExercise) return;
    const clean = isCorrect && matchMistakes === 0;
    // Combo : +1 à chaque bonne réponse sans faute ; une erreur le remet à 0
    const nextStreak = clean ? correctStreak + 1 : isCorrect ? correctStreak : 0;
    setIsAnswerChecked(true);
    setIsAnswerCorrect(isCorrect);
    setCorrectStreak(nextStreak);
    setBestStreak(prev => Math.max(prev, nextStreak));
    setTotalExercisesAnswered(prev => prev + 1);
    coach.answered(clean);
    reportStudyAnswer(clean);
    if (matchMistakes > 0 && phase === 'learning' && !flawedIndices.includes(activeStepIndex)) {
      setFlawedIndices(prev => [...prev, activeStepIndex]);
    }

    // Révision espacée : KONAN retient le résultat pour faire revenir la question au bon moment
    // (premier essai seulement : une réussite après correction ne prouve pas qu'on sait)
    try {
      // Mémoire des erreurs : question, chapitre et réponse fausse choisie
      const details = {
        prompt: activeExercise.prompt,
        wrongAnswer: clean ? undefined : matchMistakes > 0 && !wrongPick ? `${matchMistakes} liaison(s) fausse(s)` : wrongPick,
        source: 'cours' as const,
      };
      // « Relier » corrigé sur place : la question reviendra quand même en révision (pas sue du premier coup)
      if (phase === 'warmup' && warmupItem) {
        recordReviewAnswer(userId, { subject: stemSubjectId, grade: gradeLevel, subCategory: activeSubCategory, chapterId: warmupItem.chapterId, pointId: warmupItem.point.id }, warmupItem.exercise.id, clean, undefined, undefined, details);
      } else if (phase === 'learning' && currentItem && currentPoint) {
        recordReviewAnswer(userId, { subject: stemSubjectId, grade: gradeLevel, subCategory: activeSubCategory, chapterId: currentItem.chapterId, pointId: currentPoint.id }, activeExercise.id, clean, undefined, undefined, details);
      }
    } catch {
      // la mémoire de révision ne doit jamais bloquer la leçon
    }

    if (isCorrect) {
      setMasteredIndices(prev => prev.includes(activeStepIndex) ? prev : [...prev, activeStepIndex]);
      if (phase === 'learning' && clean) {
        setTotalFirstTryCorrect(prev => prev + 1);
      }
      // Combo (fondateur 2026-12-26) : badge « COMBO ×3 » et barre dorée à 3 d'affilée ; fête à 5, 10, 15
      const comboStart = nextStreak === COMBO_MIN;
      const cheer = isComboCheer(nextStreak);
      try {
        // La note monte avec la série ; carillon quand le combo démarre et à 5, 10, 15…
        soundFX.playCorrectCombo(nextStreak);
        if (comboStart || cheer) window.setTimeout(() => { try { soundFX.playStreakIgniteChime(); } catch { /* idem */ } }, 120);
      } catch {
        // Safe fail
      }
      if (clean) {
        buzz(cheer ? [90, 50, 90, 50, 220] : comboStart ? [60, 40, 90] : nextStreak >= COMBO_MIN ? [50, 40, 60] : 45);
      }
    } else {
      setMistakeCount(prev => prev + 1);
      buzz([80, 50, 80]);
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
    if (phase === 'learning') {
      if (exerciseIndex < pointExercises.length - 1) {
        setExerciseIndex(prev => prev + 1);
      } else {
        if (missedIndices.length > 0) {
          setPhase('catchup');
          setCatchupQueue([...missedIndices]);
          setCatchupFails({});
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
        setCatchupFails(prev => ({ ...prev, [activeStepIndex]: (prev[activeStepIndex] ?? 0) + 1 }));
        setCurrentCatchupQueueIndex(prev => (prev + 1) % catchupQueue.length);
      }
    }
  };

  /**
   * Fin des étapes d'une mini-leçon (questions ratées déjà revues au rattrapage).
   * Fondateur 2026-12-14 : plus de « rappel de fin » de 3 questions juste après — une question ratée revenait
   * 3 fois en 5 minutes. Se souvenir se travaille quelques jours plus tard, dans « Révisions » (dailyRevision.ts).
   */
  const finishMiniLesson = () => {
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
    // Le son de fin = la fanfare jouée quand la bougie s'allume (LessonFlame), plus un carillon en double ici
    recordPointDone();
    setPhase('point_celebration');
    cheerMascots();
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
      // Explication animée : son score remplace celui des étapes (elle était la mini-leçon).
      const ex = explainerScoreRef.current?.pointId === currentItem.point.id ? explainerScoreRef.current : null;
      const total = ex ? ex.total : pointExercises.length;
      let scorePercent: number | undefined;
      const firstTry = ex ? ex.firstTry : Math.max(0, total - new Set([...missedIndices, ...flawedIndices]).size);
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
        ex ? ex.total : totalExercisesAnswered - recordedCountsRef.current.answered,
        ex ? ex.firstTry : totalFirstTryCorrect - recordedCountsRef.current.correct,
        scorePercent
      );
      // (les compteurs de la séance reçoivent aussi le score de l'explication, en même temps : on les suit ici)
      recordedCountsRef.current = ex
        ? { answered: recordedCountsRef.current.answered + ex.total, correct: recordedCountsRef.current.correct + ex.firstTry }
        : { answered: totalExercisesAnswered, correct: totalFirstTryCorrect };
      const seconds = Math.round((Date.now() - pointStartedAtRef.current) / 1000);
      setPointSeconds(seconds);
      const counted = onMiniLessonCompleted?.(currentItem.point.id, {
        firstTry,
        total,
        seconds,
        subCategory: activeSubCategory,
      });
      setPointXp(counted || null);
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
    // Leçon d'essai : une seule leçon, puis la création du compte
    if (trial) { notifySessionCompleted(); return; }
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
      setMissedIndices([]); setFlawedIndices([]); setBestStreak(0);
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
  const timedPhase = phase === 'warmup' || phase === 'intro' || phase === 'story' || phase === 'explainer' || phase === 'learning' || phase === 'catchup' || phase === 'point_celebration' || phase === 'chapter_transition' || phase === 'feynman';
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
  const breakablePhase = phase === 'learning' || phase === 'catchup' || phase === 'warmup' || phase === 'point_celebration';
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
      <div className="w-full max-w-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 text-center space-y-4">
        <div className="space-y-1">
          <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-slate-600 dark:text-slate-400">Pomodoro · bloc {breaksDoneRef.current} sur {blocksTotal} terminé</p>
          <h3 className="text-[18px] font-bold text-slate-900 dark:text-white">Pause</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">Lève-toi, bois de l’eau, regarde au loin. Pas d’écran pendant la pause : tu retiendras mieux.</p>
        </div>
        <p className="text-4xl font-semibold font-mono tabular-nums text-slate-900 dark:text-white">{fmtClock(shortBreakLeftSec)}</p>
        <button
          type="button"
          disabled={shortBreakLeftSec > 0}
          onClick={() => setShortBreakEndsAt(null)}
          className="w-full h-12 rounded-lg font-semibold bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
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
      <div className="w-full max-w-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4 shadow-xl">
        <div className="space-y-1">
          <h3 id="quit-title" className="text-[18px] font-bold text-slate-900 dark:text-white">Quitter la leçon ?</h3>
          <p className="text-[14px] text-slate-700 dark:text-slate-300">{trial ? 'Tu pourras choisir un autre sujet.' : 'Ta place est gardée : tu reprendras à cette question la prochaine fois.'}</p>
        </div>
        <div className="grid gap-2">
          <button
            type="button"
            onClick={() => { try { soundFX.playClick(); } catch {} setShowQuitConfirm(false); }}
            className="w-full h-12 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold cursor-pointer"
          >
            Continuer la leçon
          </button>
          <button
            type="button"
            onClick={() => { setShowQuitConfirm(false); onExit(); }}
            className="w-full h-12 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            Quitter
          </button>
        </div>
      </div>
    </div>
  ) : null;

  /** Règle des 2 minutes : « Tu t'es lancé ! Tu continues ? » */
  const kickPrompt = showKickPrompt ? (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/50 p-4" role="dialog" aria-modal="true">
      <div className="w-full max-w-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
        <div className="space-y-1">
          <h3 className="text-[18px] font-bold text-slate-900 dark:text-white">Deux minutes de travail</h3>
          <p className="text-[14px] text-slate-700 dark:text-slate-300">Le plus dur, c’était de commencer. Tu continues la leçon ?</p>
        </div>
        <div className="grid gap-2">
          <button type="button" onClick={() => setShowKickPrompt(false)} className="w-full h-12 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold cursor-pointer">
            Je continue
          </button>
          <button type="button" onClick={onExit} className="w-full h-11 rounded-lg text-slate-700 dark:text-slate-300 font-semibold text-[14px] hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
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
        <div className="space-y-2">
          <span className="inline-block text-[12px] font-semibold uppercase tracking-[0.06em] text-slate-600 dark:text-slate-400">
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
          className="w-full h-12 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-[15px] transition-colors cursor-pointer"
        >
          Retour à l’accueil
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
        <div className="max-w-xl w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 shadow-xl space-y-6 my-auto">
          {/* En-tête */}
          <div className="flex items-center gap-4">
            <div className="min-w-0 flex-1">
              <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-slate-600 dark:text-slate-400">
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
        <div className="max-w-xl w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 shadow-xl space-y-5 my-auto">
          {/* En-tête */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-slate-600 dark:text-slate-400">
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
            <div className="px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 flex items-center gap-3">
              <RefreshCw className="w-5 h-5 shrink-0 text-slate-600 dark:text-slate-400" aria-hidden="true" />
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
                Je cherche les chapitres {deLabel(subCategoryLabel)}…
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
                  ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer'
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
            {subjectCrumb(subjectTitle, subCategoryLabel)} • {currentItem ? chapterPositionLabel(currentItem) : ''}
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
      <div className="max-w-md mx-auto py-10 px-4 text-center space-y-5">
        {timeUpCounted ? (
          <>
            <div className="space-y-2">
              <h2 className="text-[22px] font-bold text-slate-900 dark:text-white">{workedMin} minute{workedMin > 1 ? 's' : ''} de travail</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Pause ! {POMODORO_PAUSE_SEC / 60} minutes, bois de l’eau et repose tes yeux.
                {(isTwoVoletLabel(subCategoryLabel)) ? ` La prochaine fois, on passera à l’autre volet ; et quand ${subCategoryLabel} reviendra, tu reprendras exactement là où tu t’es arrêté.` : ' La prochaine fois, tu reprendras exactement là où tu t’es arrêté.'}
              </p>
              <p className="text-[14px] font-semibold text-slate-800 dark:text-slate-200">
                {sessionScorePct !== null ? `Score du premier coup : ${sessionScorePct} % · ` : ''}
                {mistakeCount} erreur{mistakeCount > 1 ? 's' : ''} · +{sessionXp} XP
              </p>
            </div>
            <div className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-slate-200 dark:border-slate-800 text-3xl font-semibold font-mono text-slate-900 dark:text-white tabular-nums">
              {fmtClock(pauseLeft)}
            </div>
            <button
              type="button"
              onClick={afterShine(handleFinishAndExit)}
              className="w-full h-12 rounded-lg text-[16px] cursor-pointer konan-btn"
            >
              {pauseLeft > 0 ? 'Terminer la séance' : 'Pause terminée : matière suivante'}
            </button>
          </>
        ) : (
          <>
            <div className="space-y-2">
              <h2 className="text-[20px] font-bold text-slate-900 dark:text-white">Le temps est écoulé</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Mini-leçons faites : <strong className="text-slate-900 dark:text-white">{doneCount} sur {items.length}</strong>.
                Pour que la séance compte, il te reste <strong className="text-slate-900 dark:text-white">{leftCount} mini-leçon{leftCount > 1 ? 's' : ''}</strong>.
              </p>
            </div>
            <button
              type="button"
              onClick={afterShine(handleKeepGoing)}
              className="w-full h-12 rounded-lg text-[16px] cursor-pointer konan-btn"
            >
              Finir {leftCount > 1 ? `mes ${leftCount} mini-leçons` : 'ma mini-leçon'}
            </button>
            <button
              type="button"
              onClick={onExit}
              className="w-full h-12 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-[15px] hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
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
      <div className="k-stagger max-w-2xl mx-auto py-6 sm:py-10 px-4 space-y-5">
        {/* Design « aube » (lot 2, 2026-12-14) : bilan clair (la flamme s'est déjà allumée à la fin de la leçon) */}
        <div className="space-y-2 text-center pt-2">
          {/* KONAN (fondateur 2026-12-14) : bras en l'air pour la fin de la séance */}
          <div className="flex justify-center"><KonanMascot pose={mistakeCount === 0 ? 'jump' : 'done'} size={128} /></div>
          <LessonStreakLine uid={userId} />
          <p className="flex items-center justify-center gap-1.5 text-[12px] font-black uppercase tracking-[0.09em] text-emerald-700 dark:text-emerald-300">
            <Check className="w-4 h-4" aria-hidden="true" />
            <span>Séance terminée · {subCategoryLabel}</span>
          </p>
          <h1 className="font-display text-[27px] sm:text-[31px] font-black leading-tight text-slate-900 dark:text-white">
            {mistakeCount === 0 ? 'Séance sans erreur' : 'Bilan de la séance'}
          </h1>
          <p className="text-[14px] text-slate-700 dark:text-slate-300 leading-relaxed">
            Tu as fait tes <strong>{items.length} leçon{items.length > 1 ? 's' : ''}</strong>.{' '}
            {isTwoVoletLabel(subCategoryLabel)
              ? 'À la prochaine séance, KONAN passe à l’autre volet de ton programme.'
              : 'À la prochaine séance, tu reprendras là où tu t’es arrêté.'}
          </p>
        </div>

        {/* Bilan honnête : score du premier coup, erreurs (rattrapage compris) et XP */}
        <div className="grid grid-cols-3 gap-2.5 text-center">
          <div className="rounded-2xl border-2 border-emerald-500 bg-emerald-50 px-2 py-2.5 dark:border-emerald-400/60 dark:bg-emerald-400/10">
            <p className="text-[11.5px] font-black uppercase tracking-wide text-emerald-700 dark:text-emerald-300">Score</p>
            <p className="font-display text-[22px] font-black text-slate-900 dark:text-white tabular-nums">{sessionScorePct === null ? '—' : `${sessionScorePct} %`}</p>
            <p className="text-[11px] text-slate-600 dark:text-slate-400">du premier coup</p>
          </div>
          <div className={`rounded-2xl border-2 px-2 py-2.5 ${mistakeCount ? 'border-orange-400 bg-orange-50 dark:border-orange-400/60 dark:bg-orange-400/10' : 'border-slate-300 bg-white/60 dark:border-white/15 dark:bg-white/5'}`}>
            <p className={`text-[11.5px] font-black uppercase tracking-wide ${mistakeCount ? 'text-orange-700 dark:text-orange-300' : 'text-slate-500 dark:text-slate-400'}`}>Erreurs</p>
            <p className="font-display text-[22px] font-black tabular-nums text-slate-900 dark:text-white">{mistakeCount}</p>
            <p className="text-[11px] text-slate-600 dark:text-slate-400">rattrapage compris</p>
          </div>
          <div className="rounded-2xl border-2 border-amber-400 bg-amber-50 px-2 py-2.5 dark:border-amber-400/60 dark:bg-amber-400/10">
            <p className="text-[11.5px] font-black uppercase tracking-wide text-amber-700 dark:text-amber-300">XP</p>
            <p className="font-display text-[22px] font-black text-slate-900 dark:text-white tabular-nums">+{sessionXp}</p>
            <p className="text-[11px] text-slate-600 dark:text-slate-400">{mistakeCount ? `${sessionBaseXp} − ${sessionBaseXp - sessionXp}` : `sur ${sessionBaseXp}`}</p>
          </div>
        </div>
        {mistakeCount > 0 && (
          <p className="text-[12.5px] text-slate-600 dark:text-slate-400">Chaque erreur retire 1 XP. Les questions ratées reviendront dans tes révisions.</p>
        )}

        {/* Récapitulatif des points maîtrisés */}
        <div className="k-card p-4 sm:p-5 space-y-3">
          <h2 className="k-label">
            Leçons faites ({items.length}) · réussite du premier coup
          </h2>
          <div className="space-y-2">
            {items.map((item, idx) => {
              const score = pointScores[item.point.id];
              const pct = score && score.total ? Math.round((score.firstTry / score.total) * 100) : null;
              const tone = pct === null || pct === 100
                ? 'text-emerald-700 dark:text-emerald-400'
                : pct >= 70 ? 'text-slate-800 dark:text-slate-200' : 'text-orange-700 dark:text-orange-300';
              return (
                <div
                  key={item.point.id || idx}
                  className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800 last:border-b-0 text-[13.5px]"
                >
                  <div className="flex items-center gap-2 min-w-0 flex-1">
                    <Check className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                    <span className="font-medium text-slate-800 dark:text-slate-200 break-words min-w-0">
                      <MathRenderer text={item.point.title} />
                    </span>
                  </div>
                  <span className={`tabular-nums font-semibold shrink-0 pl-2 ${tone}`}>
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
            className="k-btn"
          >
            <span>Enregistrer et terminer</span>
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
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
    // Cours animé : présenté comme une vidéo (affiche + bouton rouge ▶ « Jouer »). Pas pour une révision, ni pour une
    // leçon commencée en questions avant que son animation existe (elle reprend dans ses questions).
    const isVideo = hasExplainer(currentPoint.id) && !currentItem.isReview
      && !(resumeRef.current?.pointId === currentPoint.id && resumeRef.current.exerciseIndex > 0);
    const startLabel = isVideo ? 'Jouer' : 'Commencer la leçon';
    const startLesson = () => {
      try { soundFX.playCheckmarkPop(); } catch {}
      // La lumière traverse le bouton, puis la leçon commence
      afterShine(() => {
        // Time Blocking : mode concentration, l'écran entier est consacré à la matière
        if (isTimeBlocking && activeItemIndex === 0) enterFocusMode();
        startLearningAt(0, currentPoint, Boolean(currentItem?.isReview));
      })();
    };
    const objectives = [
      `Comprendre le contexte réel et la définition simple de : ${currentPoint.title}`,
      currentPoint.formulas && currentPoint.formulas.length > 0
        ? `Manipuler la formule clé : ${currentPoint.formulas[0].name}`
        : `Identifier les principes d’application et la démarche rigoureuse`,
      // Jamais la règle elle-même ici (fondateur 2026-12-29) : l'élève doit d'abord chercher
      `Éviter les erreurs classiques et pièges fréquents signalés aux examens`,
      isVideo
        ? 'Suivre l’explication animée jusqu’au bout et répondre aux questions posées pendant l’histoire'
        : `Réussir les ${numQuestions} étapes progressives pour valider cette leçon avec un score de ${numQuestions}/${numQuestions}`
    ];

    return (
      <div className="k-stagger max-w-2xl mx-auto py-3 sm:py-8 px-4 space-y-5 text-left duo:grid duo:max-w-5xl duo:grid-cols-2 duo:content-start duo:items-start duo:gap-x-6 duo:gap-y-4 duo:space-y-0 flat:py-2 flat:pl-[max(1rem,env(safe-area-inset-left))]">
        {quitConfirm}
        {/* Design « aube » (lot 2) : fermer, matière et chapitre sur la même ligne (le X ne chevauche plus le texte) */}
        <div className="flex items-center gap-2 duo:col-span-2">
          {quitButton}
          <span className="min-w-0 flex-1 text-[12.5px] font-semibold text-slate-500 dark:text-slate-400">
            {subjectCrumb(subjectTitle, subCategoryLabel)} · Ch. {currentItem.chapterOrder}
          </span>
          {/* Chrono : toujours visible en entier */}
          {pomodoroPill}
          <FullscreenReturnIcon />
        </div>

        {/* Reprise : la séance précédente de ce volet s'était arrêtée au milieu de cette mini-leçon */}
        {resumeRef.current && resumeRef.current.pointId === currentPoint.id && (
          <div className="px-4 py-3 rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/60 text-[14px] text-slate-900 dark:text-slate-100 duo:col-span-2">
            Tu reprends là où tu t’étais arrêté : étape {Math.min(resumeRef.current.exerciseIndex + 1, numQuestions)} sur {numQuestions}.
          </div>
        )}

        {/* Pomodoro / Time Blocking : la règle du jeu en une ligne */}
        {workLimitSec && activeItemIndex === 0 && (
          <div className="px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[13.5px] text-slate-800 dark:text-slate-200 leading-relaxed duo:col-span-2">
            <strong>{isTimeBlocking ? 'Séance Time Blocking :' : 'Séance Pomodoro :'}</strong>{' '}
            {pomo && pomo.breaksAtWorkMinutes.length > 0
              ? <>{pomo.breaksAtWorkMinutes.length + 1} blocs de travail (25 min au plus) séparés par {POMODORO_BREAK_MIN} minutes de pause, soit {pomo.workMinutes} minutes de vrai travail, puis {POMODORO_PAUSE_SEC / 60} minutes de pause à la fin.</>
              : <>{Math.round(workLimitSec / 60)} minutes de vrai travail{isTimeBlocking ? ' sur cette seule matière, sans changer de sujet' : ''}, puis {POMODORO_PAUSE_SEC / 60} minutes de pause.</>}
            La séance compte quand tes {items.length} mini-leçon{items.length > 1 ? 's sont faites' : ' est faite'}.
            Le chrono démarre quand tu cliques sur « {startLabel} », et il s’arrête si tu quittes l’appli ou si tu ne fais plus rien.
          </div>
        )}

        {/* Feynman : la règle du jeu en une ligne */}
        {isFeynman && activeItemIndex === 0 && (
          <div className="px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[13.5px] text-slate-800 dark:text-slate-200 leading-relaxed duo:col-span-2">
            <strong>Séance Feynman :</strong> à la fin de chaque leçon, tu l’expliques avec tes mots, à l’oral ou par écrit. KONE, le meilleur ami de KONAN, te dit si c’est juste, clair et simple.
          </div>
        )}


        {/* Titres (ordinateur et téléphone couché : à gauche avec KONAN ; les objectifs et le bouton à droite) */}
        <div className="space-y-5 flat:space-y-3">
        <div className="space-y-2">
          <button
            type="button"
            disabled={trial}
            onClick={() => setShowChapterSelector(true)}
            className="inline-flex items-center gap-2 text-left text-[13.5px] font-medium text-slate-700 enabled:hover:text-blue-600 dark:text-slate-300 dark:enabled:hover:text-blue-300 enabled:cursor-pointer"
            title={trial ? undefined : 'Changer de chapitre'}
          >
            <span>Chapitre {currentItem.chapterOrder} : <MathRenderer text={cleanChapterTitle(currentItem.chapterTitle, currentItem.chapterOrder)} /></span>
            {!trial && <span className="text-[12.5px] text-blue-600 underline dark:text-blue-400">Changer</span>}
          </button>
          <p className="k-label">
            Leçon {currentItem.pointIndexInChapter + 1} sur {currentItem.totalPointsInChapter}
          </p>
          <h1 className="font-display text-[27px] sm:text-[32px] flat:text-[22px] font-black text-slate-900 dark:text-white tracking-tight leading-[1.12]">
            <MathRenderer text={currentPoint.title} />
          </h1>
        </div>

        {/* Cours animé : l'affiche de la vidéo, avec le bouton de lecture */}
        {isVideo && (
          <>
            <VideoPoster pointId={currentPoint.id} onPlay={startLesson} className="flat:aspect-auto flat:h-[44vh]" />
            <PlayButton onClick={startLesson} className="flat:!hidden" />
          </>
        )}

        {/* KONAN accueille l'élève : c'est lui qui explique la leçon (fondateur 2026-12-14) */}
        <KonanSays pose={activeItemIndex === 0 && !currentItem.isReview ? 'wave' : 'explain'} size={screenShape === 'flat' ? 64 : 92}>
          <p className="text-[15px] font-semibold leading-snug text-slate-900 dark:text-white">
            {/* Fondateur 2026-12-14 : plus aucun nom de méthode (« Rappel actif »…), des phrases simples */}
            {currentItem.isReview
              ? 'Te revoilà sur cette leçon ! Petit défi : réponds de mémoire. La fiche revient si tu te trompes.'
              : isVideo
                ? 'Salut ! Pour cette leçon, je te fais une explication animée, avec ma voix, et je te pose des questions au fil de l’histoire. Mets le son !'
                : activeItemIndex === 0
                ? 'Salut ! On y va étape par étape : tu lis la fiche, tu réponds à ma question. Et si tu te trompes, tu auras une deuxième chance à la fin.'
                : 'Leçon suivante ! On continue sur ta lancée : une fiche, une question.'}
          </p>
        </KonanSays>
        {sfxHint && (
          <p className="rounded-xl bg-blue-50 px-3.5 py-2.5 text-[13px] font-semibold text-blue-900 dark:bg-blue-500/15 dark:text-blue-100">
            Les sons de KONAN sont coupés. Pour les entendre : Paramètres → Sons et musique.
          </p>
        )}

        </div>

        {/* Objectifs clés */}
        <div className="space-y-5 flat:space-y-3">
        <div className="k-card p-5 space-y-3.5 flat:space-y-2.5 flat:p-3.5">
          <h2 className="k-label">
            Objectifs de la leçon
          </h2>
          <ul className="space-y-3">
            {objectives.map((obj, i) => (
              <li key={i} className="flex items-start gap-3 text-[14.5px] leading-snug text-slate-800 dark:text-slate-200">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 font-display text-[13px] font-black tabular-nums text-blue-700 dark:bg-blue-500/20 dark:text-blue-200">{i + 1}</span>
                {/* Phrase complète, formules dessinées (jamais de « $ » ni de « … ») */}
                <span className="min-w-0 break-words"><MathRenderer text={obj} /></span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bouton d'action rebondissant */}
        <div className="pt-2 duo:pt-0 flat:min-h-14">
          {isVideo ? (
            <PlayButton onClick={startLesson} className="!hidden flat:!inline-flex flat:fixed flat:bottom-2.5 flat:right-[max(1rem,env(safe-area-inset-right))] flat:z-10 flat:!w-[calc(50vw-2.6rem)]" />
          ) : (
            <button
              type="button"
              onClick={startLesson}
              className="k-btn flat:fixed flat:bottom-2.5 flat:right-[max(1rem,env(safe-area-inset-right))] flat:z-10 flat:!w-[calc(50vw-2.6rem)]"
            >
              <span>{startLabel}</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
          )}
        </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VUE 4 : INTERFACE DE MINI-LEÇON ACTIVE (COURS CONTINU + TEST IMMÉDIAT)
  // =========================================================================
  if (!currentItem || !currentPoint) {
    // Fondateur 2026-12-26 : chargement vivant (KONAN, trois points, une astuce) au lieu d'une phrase sur un écran vide
    return <LessonLoading label={subCategoryLabel} />;
  }

  const totalSteps = pointExercises.length || 8;
  // Barre de progression : la révision du jour et le rappel de mémoire ont leur propre compteur
  const answeredNow = isAnswerChecked ? 1 : 0;
  const barDone = phase === 'warmup' ? warmupIndex + answeredNow : masteredIndices.length;
  const barTotal = phase === 'warmup' ? Math.max(1, warmupItems.length) : totalSteps;
  const isLastQuestionOfPhase = phase === 'warmup' ? warmupIndex >= warmupItems.length - 1 : false;
  // Mini-leçons de CETTE séance (25 min : 3 ; 45 min : 4-5 ; 75 min : 6-7) : c'est ce compteur que l'élève doit voir.
  // Avant, seul « 1 / 8 » s'affichait (les 8 étapes de la leçon en cours) avec « 8/8 requis » :
  // l'élève croyait devoir faire 8 leçons en 25 min.
  const sessionLessonTotal = Math.max(1, sessionPayload?.itemsToReview.length || 1);
  const sessionLessonNumber = Math.min(activeItemIndex + 1, sessionLessonTotal);

  if (phase === 'explainer') {
    // Plein écran par-dessus la leçon ; à la fin (ou à la croix), les étapes de la leçon commencent.
    return (
      <React.Suspense fallback={<div className="keep-dark fixed inset-0 z-[80] bg-[#050B1A]" />}>
        <LessonExplainer
          key={`explainer-${currentPoint.id}`}
          pointId={currentPoint.id}
          calculator={{ subjectId: stemSubjectId, subCategory: activeSubCategory, subjectName: subjectTitle, chapterTitle: currentItem?.chapterTitle }}
          onFinish={(result) => {
            if (!result) {
              // Explication introuvable (réseau) : la leçon classique prend le relais
              setPhase('learning');
              return;
            }
            // Fondateur 2026-12-23 : l'explication EST la mini-leçon (ses questions ont été posées pendant
            // l'animation). On ne remontre ni fiche, ni questions : validation directe.
            markExplainerSeen(userId, currentPoint.id);
            explainerScoreRef.current = { pointId: currentPoint.id, firstTry: result.firstTry, total: result.total };
            // Toutes les erreurs de l'explication (rattrapage, chaque liaison fausse) : 1 XP chacune, comme dans la leçon
            const misses = result.mistakes ?? result.total - result.firstTry;
            setTotalExercisesAnswered((n) => n + result.total);
            setTotalFirstTryCorrect((n) => n + result.firstTry);
            if (misses > 0) setMistakeCount((n) => n + misses);
            if (result.bestStreak) setBestStreak((b) => Math.max(b, result.bestStreak ?? 0));
            finishMiniLesson();
          }}
        />
      </React.Suspense>
    );
  }

  if (phase === 'story') {
    const storySpec = getOralStoryForPoint(currentPoint, currentItem.chapterTitle);
    return (
      <div className="max-w-3xl mx-auto py-4 sm:py-6 px-3 sm:px-6 space-y-4">
        <KonanCoachBubble message={coach.message} onDismiss={coach.dismiss} onAction={coach.imHere} />
        {kickPrompt}
        {pomodoroBreakOverlay}
        {quitConfirm}
        <header className="flex items-center gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
          {quitButton}
          <div className="min-w-0 flex-1">
            <p className="text-[12px] text-slate-600 dark:text-slate-400 break-words">
              {subjectCrumb(subjectTitle, subCategoryLabel)} · {chapterCrumb(currentItem.chapterOrder, currentItem.chapterTitle)}
            </p>
            <p className="mt-0.5 text-[15px] font-semibold text-slate-900 dark:text-white break-words">
              Leçon {currentItem.pointIndexInChapter + 1} sur {currentItem.totalPointsInChapter} : <MathRenderer text={currentPoint.title} />
            </p>
          </div>
          {pomodoroPill}
        </header>
        <OralStoryCard
          key={`story-${currentPoint.id}`}
          story={storySpec}
          finishLabel="J’ai lu le récit · Passer aux questions"
          onFinishStory={() => {
            markStoryHeard(userId, currentPoint.id);
            setPhase('learning');
          }}
        />
      </div>
    );
  }

  // Ordinateur et téléphone couché (fondateur 2026-12-28) : deux colonnes. Avec la fiche : la fiche à gauche, la
  // question et ses réponses à droite. Sans fiche (de mémoire, Histoire-Géo) : la question à gauche, les réponses à
  // droite ; la fiche qui revient après une erreur se met alors sous la question, rien ne change de place.
  const sideBySide = retrievalMode || isHistoireGeo;

  return (
    <div className={`max-w-2xl mx-auto py-3 sm:py-6 px-4 sm:px-6 space-y-4 flat:space-y-2 flat:py-2 flat:pl-[max(3.2rem,calc(env(safe-area-inset-left)+2.2rem))] flat:pr-[max(1rem,env(safe-area-inset-right))] ${questionPhase ? 'duo:max-w-6xl' : 'flat:max-w-none'}`}>
      {/* KONAN réagit (inactivité, réponses au hasard…) */}
      <KonanCoachBubble message={coach.message} onDismiss={coach.dismiss} onAction={coach.imHere} />
      {kickPrompt}
      {pomodoroBreakOverlay}
      {quitConfirm}
      {/* 1. EN-TÊTE SOBRE (maquette « KONAN sérieux ») : fermer, matière · chapitre, titre de la leçon, étape, barre fine */}
      {/* Design « aube » (lot 2, 2026-12-14) : fermer, grosse barre d'avancement, compteur ; puis le titre de la leçon */}
      <LessonFxStyles />
      <header className="w-full pb-1">
        <div className="flex items-center gap-2.5 w-full">
          {quitButton}
          <LessonProgressBar done={barDone} total={barTotal} tone={phase === 'catchup' ? 'orange' : 'blue'} combo={correctStreak} />
          <span className="shrink-0 font-display text-[14px] font-black tabular-nums text-slate-600 dark:text-slate-300" title={phase === 'warmup' ? 'Questions déjà vues' : 'Étapes de la leçon'}>
            {phase === 'warmup' ? `${Math.min(barDone + 1, barTotal)} / ${barTotal}` : `${activeStepIndex + 1} / ${totalSteps}`}
          </span>
          <FullscreenReturnIcon />
        </div>
        {/* Téléphone couché : la place est pour la question, le titre est déjà sur l'écran d'avant */}
        <div className="mt-3 flex items-start gap-2 flat:hidden">
        <div className="min-w-0 flex-1">
          {/* Une seule ligne propre (fondateur 2026-12-26 : plus de « Intro au Management · Intro au Management · Chapitre 2 : Chapitre 2 ») */}
          <p className="line-clamp-1 text-[12px] font-semibold text-slate-500 dark:text-slate-400">
            {phase === 'warmup'
              ? `${subjectCrumb(subjectTitle, subCategoryLabel)} · Révision du jour`
              : `${subjectCrumb(subjectTitle, subCategoryLabel)} · ${chapterCrumb(currentItem.chapterOrder, currentItem.chapterTitle)}`}
          </p>
          <p className="mt-0.5 font-display text-[17px] font-extrabold leading-snug text-slate-900 dark:text-white break-words">
            {phase === 'warmup' ? 'Questions déjà vues' : <>Leçon {currentItem.pointIndexInChapter + 1} sur {currentItem.totalPointsInChapter} : <MathRenderer text={currentPoint.title} /></>}
          </p>
        </div>
        </div>
        {/* Séance de plusieurs leçons, méthode en cours, chrono : une ligne discrète */}
        {(sessionLessonTotal > 1 || pomodoroPill) && (
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-slate-600 dark:text-slate-400">
            {sessionLessonTotal > 1 && <span>Leçon {sessionLessonNumber} sur {sessionLessonTotal} de la séance</span>}
            {pomodoroPill && <span className="ml-auto">{pomodoroPill}</span>}
          </div>
        )}
      </header>

      {/* =================================================================== */}
      {/* MODE DUOLINGO : 1 SEUL POINT DE COURS -> 1 QCM -> SUIVANT           */}
      {/* =================================================================== */}
      {tryFirst && (
        <TryFirstCard
          key={tryKey}
          id={tryKey}
          question={tryFirst}
          small={screenShape === 'flat'}
          onDone={() => setTriedSteps(prev => [...prev, tryKey])}
        />
      )}
      {questionPhase && !tryOpen && activeExercise && activeCourseSlice && (
        <div className="space-y-4 duo:grid duo:grid-cols-2 duo:grid-rows-[auto_auto_1fr] duo:items-start flat:gap-x-4 duo:space-y-0 lg:gap-x-7">
          <div className="space-y-4 empty:hidden duo:col-start-1 duo:row-start-1 duo:mb-3">
          {/* Question DE MÉMOIRE : la fiche reste cachée tant que l'élève n'a pas répondu */}
          {/* Fondateur 2026-12-26 : ton joueur et encourageant (avant : « Tu t'étais trompé ici : réessaie sans la fiche… ») */}
          {/* Deuxième chance : bandeau orange à chaque question rattrapée, fiche visible ou non */}
          {!isAnswerChecked && (phase === 'catchup' ? (
            <div className="flex items-center gap-3 rounded-2xl border-2 border-orange-200 bg-orange-50 px-4 py-3 dark:border-orange-400/30 dark:bg-orange-500/10">
              <span className="shrink-0 rounded-full bg-orange-500 px-2.5 py-1 font-display text-[11.5px] font-black uppercase tracking-[0.06em] text-white shadow-[0_2px_0_#C2410C]">
                Deuxième chance
              </span>
              <p className="font-display text-[15px] font-extrabold leading-snug text-orange-900 dark:text-orange-100">
                {SECOND_CHANCE_LINES[(activeStepIndex + attemptNonce) % SECOND_CHANCE_LINES.length]}
              </p>
            </div>
          ) : retrievalMode && (
            <div className="flex items-center gap-3 rounded-2xl border-2 border-blue-100 bg-blue-50 px-4 py-3 dark:border-blue-400/20 dark:bg-blue-500/10">
              <Brain className="h-5 w-5 shrink-0 text-blue-600 dark:text-blue-300" aria-hidden="true" />
              <p className="text-[14px] font-semibold leading-snug text-blue-950 dark:text-blue-50">
                {phase === 'warmup'
                  ? 'Petit défi mémoire : cette question revient, réponds sans regarder le cours !'
                  : 'Tu connais cette leçon : réponds de mémoire ! La fiche revient si tu te trompes.'}
              </p>
            </div>
          ))}

          {/* Histoire-Géo : bouton discret pour réécouter l'histoire à tout moment (zéro paragraphe de cours classique) */}
          {isHistoireGeo && (phase === 'learning' || phase === 'catchup') && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  try { soundFX.playClick(); } catch {}
                  setPhase('story');
                }}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-[13px] font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Relire le récit</span>
              </button>
            </div>
          )}

          </div>

          <div className={`space-y-4 empty:hidden duo:col-start-1 ${sideBySide ? 'duo:row-start-3' : 'duo:row-start-2'}`}>
          {/* PARTIE 1 : LA CARTE DE COURS PROGRESSIVE (1 POINT À LA FOIS OU ÉNONCÉ D'EXERCICE) */}
          {showCourseCard && (
          <div className={`k-card p-4 sm:p-6 space-y-4 flat:space-y-2.5 flat:p-3.5 ${
            activeCourseSlice.stepKind === 'piege' ? '!bg-orange-50 !border-orange-300 dark:!bg-orange-950/30 dark:!border-orange-800/70' : ''
          }`}>
            {/* KONAN explique la fiche (fondateur 2026-12-14) : sa pose suit le type d'étape */}
            <div className="flex items-end gap-3">
            <span className="shrink-0 -mb-1 -ml-1 flat:hidden">
              <KonanMascot
                pose={retrievalMode ? 'explain' : activeCourseSlice.stepKind === 'exemple' ? 'encourage' : activeCourseSlice.stepKind === 'piege' ? 'whoa' : 'explain'}
                size={60}
              />
            </span>
            <div className="space-y-1.5 min-w-0 flex-1">
              <p className={`inline-flex rounded-full px-2.5 py-1 text-[11.5px] font-black uppercase tracking-[0.08em] ${
                activeCourseSlice.stepKind === 'piege'
                  ? 'bg-orange-100 text-orange-800 dark:bg-orange-500/20 dark:text-orange-200'
                  : activeCourseSlice.stepKind === 'exemple'
                    ? 'bg-slate-200/70 text-slate-700 dark:bg-white/10 dark:text-slate-200'
                    : 'bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-200'
              }`}>
                {retrievalMode ? 'Rappel du cours' : activeCourseSlice.stepKind ? STEP_KIND_STYLE[activeCourseSlice.stepKind].label : 'Cours'}
              </p>
              {activeCourseSlice.stepTitle && (
                <h2 className="font-display text-[20px] font-extrabold leading-snug text-slate-900 dark:text-white break-words flat:text-[17px]">
                  {phase !== 'warmup' ? `${activeStepIndex + 1}. ` : ''}<MathRenderer text={activeCourseSlice.stepTitle} />
                </h2>
              )}
            </div>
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
              <div className="px-4 py-3.5 rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/60 space-y-1.5">
                <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-blue-800 dark:text-blue-300">
                  À retenir
                </div>
                <p className="text-[15px] text-slate-900 dark:text-slate-100 font-medium leading-relaxed">
                  <MathRenderer text={activeCourseSlice.keyRule} />
                </p>
              </div>
            )}

            {/* Conseil du professeur si présent */}
            {activeCourseSlice.konanTip && (
              <div className="px-4 py-3.5 rounded-lg bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <span className="block text-[12px] font-semibold uppercase tracking-[0.06em] text-slate-600 dark:text-slate-400">
                  Conseil du professeur
                </span>
                <p className="text-[14px] text-slate-800 dark:text-slate-200 leading-relaxed">
                  <MathRenderer text={activeCourseSlice.konanTip} />
                </p>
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
              className="w-full flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-lg text-blue-600 dark:text-blue-400 text-[14px] font-semibold hover:bg-blue-50 dark:hover:bg-blue-950/30 cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" strokeWidth={2} aria-hidden="true" /> Je ne comprends pas : demander à KONÉ
            </button>
          )}

          </div>

          {/* PARTIE 2 (maquette « KONAN sérieux ») : la question, posée simplement, puis les réponses */}
          <div className={`space-y-4 pt-2 duo:pt-0 ${sideBySide ? 'duo:contents' : 'duo:col-start-2 duo:row-start-1 duo:row-end-4'}`}>
            <div className={`space-y-4 flat:space-y-2.5 ${sideBySide ? 'duo:col-start-1 duo:row-start-2 duo:mb-4' : ''}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="k-label">
                {phase === 'warmup'
                  ? `Révision ${warmupIndex + 1} sur ${warmupItems.length}`
                  : isTrueFalse
                  ? `Question ${activeStepIndex + 1} sur ${totalSteps} · Vrai ou faux`
                  : `Question ${activeStepIndex + 1} sur ${totalSteps}`}
              </span>
              <span className="flex items-center gap-2">
                {phase === 'catchup' && (
                  <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-orange-800 dark:text-orange-300 flex items-center gap-1">
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Deuxième chance</span>
                  </span>
                )}
                {/* Communauté d'entraide (étape 2) : montrer cette question (sans la réponse, personne n'y répond), la leçon continue */}
                {userId && userId !== 'local_student' && !trial && (
                  <AskCommunityButton
                    exercise={activeExercise}
                    subject={subjectTitle}
                    chapterTitle={(phase === 'warmup' ? warmupItem?.point.title : currentItem?.chapterTitle) || currentPoint?.title || ''}
                  />
                )}
              </span>
            </div>

            {/* KONAN pose la question (avant : l'ancien cube) ; il réagit quand l'élève a répondu */}
            {/* Fondateur 2026-12-26 (« fais-les bouger ») : saut à chaque bonne réponse, fête avec étincelles à 5, 10, 15
                d'affilée, petite mine penchée et bienveillante sur une erreur ; un mot à mi-parcours. Calme au repos. */}
            <KonanSays
              pose={hintOpen ? 'encourage' : !isAnswerChecked ? 'notes' : isAnswerCorrect ? (isComboCheer(correctStreak) ? 'jump' : 'done') : 'encourage'}
              size={screenShape === 'flat' ? 50 : 76}
              react={hintOpen ? 'nod' : !isAnswerChecked ? null : isAnswerCorrect ? (isComboCheer(correctStreak) ? 'cheer' : 'hop') : 'nod'}
              reactKey={`${totalExercisesAnswered}${hintOpen ? '-piste' : ''}`}
              cheer={phase === 'learning' && !isAnswerChecked && totalSteps >= 4 && activeStepIndex === Math.floor(totalSteps / 2) ? 'Déjà la moitié, continue !' : null}
            >
              <p className="text-[17px] leading-relaxed font-semibold text-slate-900 dark:text-white flat:text-[15.5px] flat:leading-snug">
                {isFillWords ? 'Complète la phrase avec le bon mot.' : <MathRenderer text={activeExercise.prompt} />}
              </p>
            </KonanSays>

            </div>

            <div className={`space-y-4 flat:space-y-3 ${sideBySide ? 'duo:col-start-2 duo:row-start-1 duo:row-end-4' : ''}`}>
            {/* Phrase à compléter : le mot choisi se place dans le trou ; les mots proposés en étiquettes */}
            {isFillWords && (() => {
              const [before, ...rest] = activeExercise.prompt.split('___');
              const after = rest.join('___');
              const picked = selectedOptionIndex !== null ? activeExercise.options![selectedOptionIndex] : null;
              const slotTone = !picked
                ? 'border-dashed border-slate-300 dark:border-white/25 text-transparent'
                : isAnswerChecked || hintOpen
                  ? (isAnswerCorrect ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-200' : 'border-orange-400 bg-orange-50 text-orange-800 dark:bg-orange-400/15 dark:text-orange-200 line-through')
                  : 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-400 dark:bg-blue-400/15 dark:text-blue-100';
              return (
                <div className="space-y-4">
                  <div className="k-card px-4 py-4 text-[16px] font-medium leading-[2.1] text-slate-900 dark:text-white">
                    <MathRenderer text={before} />
                    <span className={`mx-1 inline-flex min-w-[96px] items-center justify-center rounded-md border-2 px-2.5 py-0.5 align-middle text-[15px] font-semibold leading-snug ${slotTone}`}>
                      {picked ? <MathRenderer text={picked} /> : '·'}
                    </span>
                    <MathRenderer text={after} />
                  </div>
                  <div role="radiogroup" aria-label="Mots proposés" className="flex flex-wrap justify-center gap-2.5">
                    {activeExercise.options!.map((opt, oIdx) => {
                      const isSelected = selectedOptionIndex === oIdx;
                      const isRight = isAnswerChecked && oIdx === activeExercise.correctAnswerIndex;
                      const struck = oIdx === activeHint?.pick;
                      const tone = isRight
                        ? 'k-tile-ok'
                        : struck
                        ? 'k-tile k-tile-off line-through'
                        : isSelected
                          ? 'k-tile-used'
                          : 'k-tile';
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          disabled={isAnswerChecked || hintOpen || struck}
                          onClick={() => handleSelectOption(oIdx)}
                          className={`min-h-[46px] rounded-xl px-4 py-2 text-[15.5px] font-semibold cursor-pointer disabled:cursor-default select-none touch-manipulation ${tone}`}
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
                    ? 'k-tile-ok'
                    : isWrongPick
                      ? 'k-tile-bad'
                      : isAnswerChecked
                        ? 'k-tile k-tile-off'
                        : isSelected
                          ? 'k-tile-sel'
                          : 'k-tile';
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={isAnswerChecked}
                      onClick={() => handleSelectOption(oIdx)}
                      className={`flex items-center justify-center gap-2 rounded-2xl min-h-[60px] py-3 font-display text-[17px] font-extrabold cursor-pointer disabled:cursor-default select-none touch-manipulation ${tone}`}
                    >
                      <span className={`text-[18px] leading-none ${isTrue ? 'text-emerald-600 dark:text-emerald-400' : 'text-orange-600 dark:text-orange-400'}`} aria-hidden="true">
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
                key={`${phase}-${activeExercise.id}-${activeStepIndex}-${warmupIndex}-${currentCatchupQueueIndex}-${catchupQueue.length}-${attemptNonce}`}
                pairs={activeExercise.pairs!}
                seed={activeAttempt > 0 ? `${activeExercise.id}#${activeAttempt}` : activeExercise.id}
                locked={isAnswerChecked}
                onMistake={handleMatchMistake}
                onComplete={handleMatchDone}
              />
            )}

            {/* Réponses : grosses tuiles à relief */}
            {!isMatchExercise && !isFillWords && !isTrueFalse && activeExercise.options && activeExercise.options.length > 0 && (
              <div role="radiogroup" aria-label="Réponses" className="grid gap-2.5 flat:gap-2">
                {activeExercise.options.map((opt, oIdx) => {
                  const isSelected = selectedOptionIndex === oIdx;
                  const letter = String.fromCharCode(65 + oIdx);
                  const isRight = isAnswerChecked && oIdx === activeExercise.correctAnswerIndex;
                  const isWrongPick = isSelected && (hintOpen || (isAnswerChecked && !isAnswerCorrect));
                  // Déjà essayée avant la piste : barrée, on ne peut plus la choisir
                  const struck = !hintOpen && oIdx === activeHint?.pick;
                  // Design « aube » (lot 2) : tuiles à relief façon Duolingo (bleu choisi, vert juste, orange faux)
                  const tile = isRight
                    ? 'k-tile-ok font-semibold'
                    : isWrongPick
                    ? 'k-tile-bad font-semibold'
                    : struck
                    ? 'k-tile k-tile-off line-through'
                    : isAnswerChecked
                    ? 'k-tile k-tile-off'
                    : isSelected
                    ? 'k-tile-sel font-semibold'
                    : 'k-tile';
                  const key = isRight
                    ? 'bg-emerald-600 dark:bg-emerald-400 text-white dark:text-[#052E1F] border-transparent'
                    : isWrongPick
                    ? 'bg-orange-500 text-white border-transparent'
                    : isSelected && !isAnswerChecked
                    ? 'bg-blue-600 text-white border-transparent'
                    : 'border-slate-300 bg-white/70 dark:border-white/20 dark:bg-white/5 text-slate-500 dark:text-slate-400';
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={isAnswerChecked || hintOpen || struck}
                      onClick={() => handleSelectOption(oIdx)}
                      className={`w-full min-h-[54px] flex items-center gap-3 px-3.5 py-3 flat:min-h-[42px] flat:py-1 flat:text-[14.5px] rounded-2xl text-left text-[15.5px] cursor-pointer disabled:cursor-default select-none touch-manipulation ${tile}`}
                    >
                      <span className={`w-8 h-8 rounded-xl border font-display text-[14px] font-black flex items-center justify-center shrink-0 pointer-events-none ${key}`}>
                        {isRight ? <CheckCircle2 className="w-4 h-4 stroke-[2.5]" /> : struck ? <X className="w-4 h-4" strokeWidth={3} /> : letter}
                      </span>
                      <span className="leading-snug min-w-0 pointer-events-none"><MathRenderer text={opt} /></span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* La piste reste sous les yeux pendant le deuxième essai */}
            {activeHint && !hintOpen && !isAnswerChecked && (
              <p className="rounded-2xl border-2 border-amber-300 bg-[#FFF8DB] px-3.5 py-2.5 text-[14.5px] leading-relaxed text-amber-950 dark:border-amber-400/40 dark:bg-[#2B2208] dark:text-amber-50 flat:py-1.5 flat:text-[13.5px] flat:leading-snug">
                <span className="font-extrabold">Piste : </span><MathRenderer text={activeHint.hint} />
              </p>
            )}

            {/* Bouton « Vérifier » (avant la réponse) — « Relier » se vérifie tout seul quand tout est relié */}
            {!isAnswerChecked && !hintOpen && !isMatchExercise && (
              <button
                type="button"
                disabled={selectedOptionIndex === null}
                onClick={handleVerifyAnswer}
                // Téléphone couché : dès qu'une réponse est choisie, le bouton reste visible en bas de l'écran
                className={selectedOptionIndex !== null
                  ? 'k-btn select-none flat:fixed flat:bottom-2.5 flat:right-[max(1rem,env(safe-area-inset-right))] flat:z-10 flat:!w-[calc(50vw-2.6rem)]'
                  : 'w-full min-h-[54px] flat:min-h-[46px] rounded-2xl font-display text-[16px] font-extrabold flex items-center justify-center select-none bg-slate-200/80 text-slate-500 dark:bg-white/[0.06] dark:text-slate-500 cursor-not-allowed'}
              >
                {selectedOptionIndex === null
                  ? (isFillWords ? 'Choisis un mot' : 'Choisis une réponse')
                  : (phase === 'learning' && activeStepIndex === totalSteps - 1)
                    ? 'Vérifier · Dernière étape'
                    : 'Vérifier'}
              </button>
            )}

            {!isAnswerChecked && !hintOpen && !isMatchExercise && selectedOptionIndex !== null && <div aria-hidden="true" className="hidden h-12 flat:block" />}

            {/* Après la réponse : place réservée pour le bandeau du bas */}
            {(isAnswerChecked || hintOpen) && <div aria-hidden="true" className="h-64 duo:h-40" />}
            </div>
          </div>

          {/* Première erreur : une piste (jaune), pas la réponse. Même place et mêmes tailles que la correction. */}
          {hintOpen && activeHint && (
            <div
              role="status"
              className="k-sheet-up fixed inset-x-0 bottom-0 z-[60] rounded-t-[26px] border-t-2 border-amber-300 bg-[#FFF8DB] shadow-[0_-12px_32px_rgba(15,23,42,0.12)] dark:border-amber-400/40 dark:bg-[#2B2208]"
            >
              <div className="max-w-2xl mx-auto px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] space-y-3 duo:grid duo:max-w-6xl duo:grid-cols-[minmax(0,1fr)_minmax(210px,300px)] duo:items-center duo:gap-x-6 duo:space-y-0 flat:pb-[max(0.6rem,env(safe-area-inset-bottom))] flat:pt-2">
                <div className="flex items-center gap-2.5">
                  <span className="k-pop flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-400 text-amber-950" aria-hidden="true">
                    <Lightbulb className="h-5 w-5" strokeWidth={2.6} />
                  </span>
                  <p className="font-display text-[21px] font-black text-amber-900 dark:text-amber-200">{HINT_TITLE}</p>
                </div>
                <div className="max-h-44 overflow-y-auto pb-1.5 text-[15px] leading-relaxed text-amber-950 dark:text-amber-50 duo:col-start-1 duo:row-start-2 duo:mt-2 flat:mt-1 flat:max-h-[30vh] flat:leading-snug">
                  <MathRenderer text={activeHint.hint} />
                </div>
                <button
                  type="button"
                  onClick={handleRetryAfterHint}
                  className="k-btn select-none duo:col-start-2 duo:row-start-1 duo:row-end-3"
                >
                  Je réessaie
                </button>
              </div>
            </div>
          )}

          {/* Correction en bas de l'écran : bordure verte si juste, orange sinon ; des mots variés et encourageants */}
          {isAnswerChecked && (() => {
            const fixedMatch = isAnswerCorrect && isMatchExercise && matchMistakes > 0;
            // Libellés honnêtes : « Terminer la leçon » seulement quand c'est vraiment la fin
            const lastStep = activeStepIndex === totalSteps - 1;
            const myMistake = !isAnswerCorrect && selectedOptionIndex !== null ? activeExercise.wrongWhy?.[selectedOptionIndex] : null;
            const errorsPending = missedIndices.length > 0 || !isAnswerCorrect;
            const label = phase === 'warmup'
              ? (isLastQuestionOfPhase ? 'Passer à la leçon du jour' : 'Question suivante')
              : phase === 'catchup'
              ? (isAnswerCorrect ? (catchupQueue.length <= 1 ? 'Terminer la leçon' : 'Erreur suivante') : 'Question suivante')
              : isAnswerCorrect
              ? (lastStep ? (errorsPending ? 'Revoir mes erreurs' : 'Terminer la leçon') : 'Continuer')
              : (lastStep ? 'Revoir mes erreurs' : 'J’ai compris, continuer');
            return (
              // Design « aube » (lot 2) : bandeau teinté vert ou orange qui glisse depuis le bas, bouton de la même couleur
              <div
                role="status"
                className={`k-sheet-up fixed inset-x-0 bottom-0 z-[60] rounded-t-[26px] border-t-2 shadow-[0_-12px_32px_rgba(15,23,42,0.12)] ${
                  isAnswerCorrect
                    ? 'bg-[#E9F9EF] border-emerald-300 dark:bg-[#0B2A1C] dark:border-emerald-500/40'
                    : 'bg-[#FFF1E6] border-orange-300 dark:bg-[#2E1708] dark:border-orange-500/40'
                }`}
              >
                <div className="max-w-2xl mx-auto px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] space-y-3 duo:grid duo:max-w-6xl duo:grid-cols-[minmax(0,1fr)_minmax(210px,300px)] duo:items-center duo:gap-x-6 duo:space-y-0 flat:pb-[max(0.6rem,env(safe-area-inset-bottom))] flat:pt-2">
                  <div className="flex items-center gap-2.5">
                    <span className="relative shrink-0">
                      <span data-kfx-check="" className={`k-pop flex h-9 w-9 items-center justify-center rounded-full text-white ${isAnswerCorrect ? (correctStreak >= COMBO_MIN ? 'bg-amber-500' : 'bg-emerald-600') : 'bg-orange-500'}`} aria-hidden="true">
                        {isAnswerCorrect ? <Check className="w-5 h-5" strokeWidth={3} /> : <X className="w-5 h-5" strokeWidth={3} />}
                      </span>
                      {/* Chaque bonne réponse : des étincelles (dorées pendant un combo) */}
                      {isAnswerCorrect && !fixedMatch && <CorrectSparks combo={correctStreak >= COMBO_MIN} />}
                    </span>
                    {/* Fondateur 2026-12-26 : des mots qui donnent envie (avant : « Bonne réponse. » / « Réponse incorrecte. ») */}
                    <p className={`font-display text-[21px] font-black ${isAnswerCorrect ? (correctStreak >= COMBO_MIN ? 'text-amber-600 dark:text-amber-300' : 'text-emerald-800 dark:text-emerald-300') : 'text-orange-800 dark:text-orange-300'}`}>
                      {(() => {
                        const seed = totalExercisesAnswered + activeStepIndex;
                        if (fixedMatch) return 'Tout est relié !';
                        if (activeHint) return isAnswerCorrect ? HINT_FOUND_LINE : HINT_MISSED_LINE;
                        if (!isAnswerCorrect) return WRONG_LINES[seed % WRONG_LINES.length];
                        if (phase === 'catchup') return 'Bien rattrapé !';
                        if (correctStreak >= COMBO_MIN) return STREAK_LINES[seed % STREAK_LINES.length];
                        return CORRECT_LINES[seed % CORRECT_LINES.length];
                      })()}
                    </p>
                    {/* Plus de badge rouge « −1 XP » dans la correction (fondateur 2026-12-26) */}
                    {/* Combo (fondateur 2026-12-26) : visible ici même quand la barre du haut est sortie de l'écran */}
                    {isAnswerCorrect && !fixedMatch && correctStreak >= COMBO_MIN && (
                      <span className="k-pop ml-auto shrink-0 whitespace-nowrap rounded-full bg-[#FF9600] px-2.5 py-1 font-display text-[13px] font-black tracking-wide text-white shadow-[0_2px_0_#C2570C]">
                        COMBO ×{correctStreak}
                      </span>
                    )}
                  </div>
                  <div className={`text-[14px] leading-relaxed ${myMistake ? 'max-h-[38vh] flat:max-h-[50vh]' : 'max-h-44 flat:max-h-[30vh]'} overflow-y-auto pb-1.5 duo:col-start-1 duo:row-start-2 duo:mt-2 lg:text-[15px] flat:mt-1 flat:leading-snug ${isAnswerCorrect ? 'text-emerald-950 dark:text-emerald-50' : 'text-orange-950 dark:text-orange-50'}`}>
                    {fixedMatch && (
                      <p className="font-semibold mb-1">
                        {matchMistakes} liaison{matchMistakes > 1 ? 's' : ''} fausse{matchMistakes > 1 ? 's' : ''} avant de tout relier. Tu t’es corrigé, la question est faite.
                      </p>
                    )}
                    {!isAnswerCorrect && !isMatchExercise && activeExercise.options && activeExercise.correctAnswerIndex !== undefined && (
                      <p className="font-semibold mb-1">La bonne réponse : <MathRenderer text={activeExercise.options[activeExercise.correctAnswerIndex]} /></p>
                    )}
                    {/* Questions de calcul : l'erreur exacte que l'élève vient de faire (fondateur 2026-12-29) */}
                    {myMistake && (
                      <p className="my-1.5 border-l-4 border-orange-400 pl-2.5">
                        <span className="font-semibold">Ton erreur : </span><MathRenderer text={myMistake} />
                      </p>
                    )}
                    <MathRenderer text={activeExercise.explanation} />
                  </div>
                  <button
                    type="button"
                    onClick={handleContinueAfterFeedback}
                    className={`k-btn select-none duo:col-start-2 duo:row-start-1 duo:row-end-3 ${isAnswerCorrect ? 'k-btn-green' : 'k-btn-orange'}`}
                  >
                    {label}
                  </button>
                </div>
              </div>
            );
          })()}

          {/* Calculatrice KONAN (tiroir gauche → droite, active uniquement sur les questions de calcul) */}
          <KonanCalculatorDrawer
            questionContext={{
              allowCalculator: activeExercise.allowCalculator,
              subjectId: stemSubjectId,
              subCategory: activeSubCategory,
              subjectName: subjectTitle,
              chapterTitle: currentItem?.chapterTitle,
              prompt: activeExercise.prompt,
              options: activeExercise.options,
            }}
          />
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
            setMissedIndices([]); setFlawedIndices([]); setBestStreak(0);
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
        // Bilan net, sans confettis ; les chiffres restent honnêtes. KONAN (dessiné, 2026-12-14) félicite en une phrase.
        const missedCount = new Set([...missedIndices, ...flawedIndices]).size;
        const firstTry = pointExercises.length - missedCount;
        // Précision = le score enregistré de la mini-leçon (réussies du premier coup ; celui de l'explication animée
        // quand elle tenait lieu de mini-leçon), le même que celui envoyé à la ligue
        const recorded = currentPoint ? pointScores[currentPoint.id] : undefined;
        const precision = recorded && recorded.total > 0
          ? Math.round((100 * recorded.firstTry) / recorded.total)
          : Math.round((100 * firstTry) / Math.max(1, pointExercises.length));
        // Fondateur 2026-12-26 : « affiche les vrais XP comptés à la fin ». Mini-leçon de la carte : les XP que la
        // ligue et les statistiques comptent (4 à 12 × bougie, 0 si déjà faite aujourd'hui). Séance du planning :
        // les XP de la séance (donnés à la fin de la séance), comme avant.
        const countedXp = pointXp && pointXp.reason !== 'in_session' ? pointXp : null;
        const shownXp = countedXp ? countedXp.gained : sessionXp;
        const scoreFirstTry = recorded ? recorded.firstTry : firstTry;
        const scoreTotal = recorded ? recorded.total : pointExercises.length;
        const remainingInChapter = currentItem.totalPointsInChapter - (currentItem.pointIndexInChapter + 1);
        const isLastOfSession = activeItemIndex >= items.length - 1;
        return (
          // Design « aube » (lot 2, 2026-12-14) : le moment « film » de la fin de leçon, la flamme bleue s'allume
          // Fondateur 2026-12-25 : d'abord la bougie s'allume (éclat, rayons, vibration), ENSUITE le bilan apparaît
          // et ses chiffres montent (premier coup, XP, erreurs), le téléphone vibrant pendant le comptage.
          <div className="k-stagger space-y-5 pt-2 flat:grid flat:grid-cols-[170px_minmax(0,1fr)] flat:items-start flat:gap-x-4 flat:space-y-0 flat:pt-0">
            <LessonFxStyles />
            <div className="space-y-3 text-center">
              <div className="relative">
                <CelebrationBurst delayMs={CANDLE_IGNITE_MS} />
                <div className="relative z-[1]"><LessonFlame uid={userId} igniteAfterMs={CANDLE_IGNITE_MS} /></div>
              </div>
              <Reveal afterMs={CANDLE_IGNITE_MS + 50}><LessonStreakLine uid={userId} /></Reveal>
            </div>
            <Reveal afterMs={RESULTS_AFTER_MS} className="k-stagger space-y-5 flat:space-y-3">
            <div className="space-y-3 text-center flat:space-y-1">
              <p className="flex items-center justify-center gap-1.5 text-[12px] font-black uppercase tracking-[0.09em] text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                Leçon terminée{items.length > 1 ? ` · ${activeItemIndex + 1} sur ${items.length} de la séance` : ''}
              </p>
              <h2 className="font-display text-[25px] font-black leading-tight text-slate-900 dark:text-white flat:text-[19px]">
                <MathRenderer text={currentPoint?.title || ''} />
              </h2>
              <p className="text-[14px] text-slate-600 dark:text-slate-300 flat:hidden">
                {currentItem.isLastPointOfChapter
                  ? `C’était la dernière leçon du chapitre « ${cleanChapterTitle(currentItem.chapterTitle, currentItem.chapterOrder)} ».`
                  : `Il reste ${remainingInChapter} leçon${remainingInChapter > 1 ? 's' : ''} dans le chapitre « ${cleanChapterTitle(currentItem.chapterTitle, currentItem.chapterOrder)} ».`}
              </p>
            </div>

            {/* KONAN félicite (fondateur 2026-12-14 : il est là souvent) */}
            <KonanSays pose={missedCount === 0 ? 'jump' : 'done'} size={screenShape === 'flat' ? 48 : 84} react="cheer" reactKey={currentPoint?.id || 'fin'}>
              <p className="text-[15px] font-semibold leading-snug text-slate-900 dark:text-white">
                {missedCount === 0
                  ? 'Sans faute ! Tu maîtrises cette leçon, bravo !'
                  : 'Leçon validée ! Tu as rattrapé tes erreurs, c’est comme ça qu’on progresse.'}
              </p>
            </KonanSays>

            {pointExercises.length > 0 && (
              <dl className="grid grid-cols-3 gap-2.5 text-center">
                {/* Fondateur 2026-12-26 : XP gagnés · Précision · Vitesse. Les chiffres montent de 0 ; les cartes
                    tremblent et le téléphone vibre pendant le comptage. */}
                {/* XP vraiment comptés (ligue, statistiques) : ceux de la mini-leçon, ou ceux de la séance du planning */}
                <div className={`${shownXp > 0 ? 'kfx-rumble' : ''} overflow-hidden rounded-2xl border-2 border-[#FF9600] bg-[#FFF4E0] shadow-[0_4px_0_#E07F00] dark:bg-[#FF9600]/15`}>
                  <dt className="flex items-center justify-center gap-1 bg-[#FF9600] px-1 py-1 text-[11px] font-black uppercase tracking-wide text-white">
                    <Zap className="h-3.5 w-3.5 fill-current" aria-hidden="true" /> XP gagnés
                  </dt>
                  <dd className="px-1 pb-2 pt-1.5 font-display text-[22px] font-black tabular-nums text-[#B35F00] dark:text-amber-200">+<CountUp value={shownXp} vibrate /></dd>
                </div>
                {/* Précision = questions réussies du premier coup (les ratées restent ratées après le rattrapage) */}
                <div className={`${precision > 0 ? 'kfx-rumble' : ''} overflow-hidden rounded-2xl border-2 border-[#58CC02] bg-[#EEFBE3] shadow-[0_4px_0_#46A302] dark:bg-[#58CC02]/15`}>
                  <dt className="flex items-center justify-center gap-1 bg-[#58CC02] px-1 py-1 text-[11px] font-black uppercase tracking-wide text-white">
                    <Target className="h-3.5 w-3.5" aria-hidden="true" /> Précision
                  </dt>
                  <dd className="px-1 pb-2 pt-1.5 font-display text-[22px] font-black tabular-nums text-[#3C8A02] dark:text-lime-200"><CountUp value={precision} /> %</dd>
                </div>
                {/* Vitesse = temps passé sur la mini-leçon (fiches comprises), en minutes:secondes */}
                <div className={`${pointSeconds > 0 ? 'kfx-rumble' : ''} overflow-hidden rounded-2xl border-2 border-[#1CB0F6] bg-[#E5F6FE] shadow-[0_4px_0_#1899D6] dark:bg-[#1CB0F6]/15`}>
                  <dt className="flex items-center justify-center gap-1 bg-[#1CB0F6] px-1 py-1 text-[11px] font-black uppercase tracking-wide text-white">
                    <Timer className="h-3.5 w-3.5" aria-hidden="true" /> Vitesse
                  </dt>
                  <dd className="px-1 pb-2 pt-1.5 font-display text-[22px] font-black tabular-nums text-[#0B7DB5] dark:text-sky-200"><CountUp value={pointSeconds} format={formatMinSec} /></dd>
                </div>
              </dl>
            )}
            {bestStreak >= COMBO_MIN && (
              <p className="-mt-1 text-center text-[13.5px] font-bold text-slate-700 dark:text-slate-200">
                Meilleur combo : <span className="font-black text-[#E07F00] dark:text-amber-300">×{bestStreak}</span> ({bestStreak} bonnes réponses d’affilée)
              </p>
            )}
            {countedXp ? (
              // D'où viennent les XP : bonnes réponses du premier coup, puis la bougie (jamais de reproche)
              <p className="-mt-2 text-center text-[12.5px] leading-snug text-slate-600 dark:text-slate-400">
                {countedXp.reason === 'already_today'
                  ? 'Tu as déjà fait cette leçon aujourd’hui : ses XP sont déjà comptés. Refaire, c’est réviser !'
                  : `${countedXp.base} XP pour ${scoreFirstTry} bonne${scoreFirstTry > 1 ? 's' : ''} réponse${scoreFirstTry > 1 ? 's' : ''} du premier coup sur ${scoreTotal}${countedXp.multiplier > 1 ? `, × ${countedXp.multiplier} grâce à ta bougie (${countedXp.multiplier} matières aujourd’hui)` : ''}.`}
                {missedCount > 0 && ' Les questions ratées reviendront dans tes révisions.'}
              </p>
            ) : mistakeCount > 0 && (
              <p className="-mt-2 text-[12.5px] text-slate-600 dark:text-slate-400">{sessionBaseXp} XP moins 1 XP par erreur ({mistakeCount} erreur{mistakeCount > 1 ? 's' : ''} : −{sessionBaseXp - sessionXp} XP). Les questions ratées reviendront dans tes révisions.</p>
            )}

            {/* Le résumé de la leçon en 3 lignes, à recopier (fondateur 2026-12-29). Rien à valider : le bouton est juste dessous. */}
            {currentPoint?.notebook && currentPoint.notebook.length > 0 && (
              <div className="k-card p-4 text-left flat:p-3">
                <p className="flex items-center gap-2 font-display text-[15.5px] font-extrabold text-slate-900 dark:text-white">
                  <NotebookPen className="h-[18px] w-[18px] shrink-0 text-blue-600 dark:text-blue-300" aria-hidden="true" /> À recopier dans ton cahier
                </p>
                <ol className="mt-2 divide-y divide-blue-100 border-l-2 border-red-300 pl-3 dark:divide-white/10 dark:border-red-400/50">
                  {currentPoint.notebook.map((line, i) => (
                    <li key={i} className="py-1.5 text-[14.5px] leading-snug text-slate-800 dark:text-slate-100"><MathRenderer text={line} /></li>
                  ))}
                </ol>
              </div>
            )}

            {/* KONAN Pro : méthode Feynman à la demande, après chaque leçon */}
            {canExplain && !isFeynman && currentPoint && !explainedPointIds.has(currentPoint.id) && (
              <div className="k-card p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[15px] font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                    <Mic className="w-[18px] h-[18px] text-slate-600 dark:text-slate-400" aria-hidden="true" /> Explique la leçon à KONÉ
                  </p>
                  <span className="px-2 py-0.5 rounded border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-[11px] font-semibold">PRO</span>
                </div>
                <p className="text-[13.5px] text-slate-700 dark:text-slate-300 leading-relaxed">
                  Explique la notion avec tes mots, à l’oral ou par écrit. KONÉ te dit si c’est juste, clair et complet.
                </p>
                <button type="button" onClick={() => setPhase('feynman')} className="w-full h-11 rounded-lg border border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-300 text-[14px] font-semibold hover:bg-blue-50 dark:hover:bg-blue-950/30 flex items-center justify-center gap-2 cursor-pointer">
                  <Mic className="w-4 h-4" aria-hidden="true" /> J’explique (environ 1 minute)
                </button>
              </div>
            )}

            <div>
              <button
                type="button"
                onClick={afterShine(handleContinueToNextLesson)}
                className="k-btn"
              >
                {trial
                  ? 'Garder ma leçon et mes XP'
                  : currentItem.isLastPointOfChapter && !currentItem.isReview
                  ? 'Continuer'
                  : !isLastOfSession
                    ? 'Leçon suivante'
                    : items.length > 1 ? `Terminer la séance (${items.length} leçons)` : 'Terminer'}
                {(trial || !isLastOfSession || (currentItem.isLastPointOfChapter && !currentItem.isReview)) && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
              </button>
            </div>
            </Reveal>
          </div>
        );
      })()}
    </div>
  );
};
