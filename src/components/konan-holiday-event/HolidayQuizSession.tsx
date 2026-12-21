import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Heart, Loader2, Shield, ShoppingBag, Sparkles, XCircle } from 'lucide-react';
import { MathRenderer } from '../common/MathRenderer';
import { KonanCalculatorDrawer } from '../konan-calculator';
import { getCurriculumChapters, loadCurriculumFor } from '../../lib/curriculum/curriculumRegistry';
import { buildAllSubjectCards } from '../../lib/curriculum/mastery';
import { getReviewMap } from '../../lib/curriculum/reviewMemory';
import type { CurriculumGradeLevel, InteractiveExercise, StemSubjectId } from '../../lib/curriculum/types';
import { MAX_HOLIDAY_HEARTS } from './eventConfig';
import type { HolidayEventState } from './eventState';

export interface HolidayQuestionItem {
  id: string;
  subjectId: StemSubjectId;
  subjectTitle: string;
  chapterTitle: string;
  exercise: InteractiveExercise;
}

export interface HolidayQuizSessionProps {
  userId: string;
  grade: CurriculumGradeLevel | null;
  state: HolidayEventState;
  nextHeartText: string;
  onAnswer: (subjectId: string, isCorrect: boolean) => { shieldConsumed: boolean; progressedCount: number };
  onOpenShop: () => void;
  onExit: () => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Collecte uniquement les questions QCM issues des chapitres DÉJÀ vus / ouverts par l'élève
 * (ou déjà rencontrées dans sa mémoire de révision). Aucune nouvelle leçon verrouillée.
 */
async function loadStudiedHolidayQuestions(
  userId: string,
  grade: CurriculumGradeLevel | null,
): Promise<HolidayQuestionItem[]> {
  if (!grade) return [];
  await loadCurriculumFor(grade);
  const cards = buildAllSubjectCards(userId, grade);
  const reviewMap = getReviewMap(userId);
  const seenPointIds = new Set(Object.values(reviewMap).map((r) => r.pointId));
  const seenChapterIds = new Set(Object.values(reviewMap).map((r) => r.chapterId));

  const pool: HolidayQuestionItem[] = [];
  const addedIds = new Set<string>();

  for (const card of cards) {
    const chapters = getCurriculumChapters(card.subjectId, grade);
    const openChapterIds = new Set<string>();
    for (const track of card.tracks) {
      for (const ch of track.chapters) {
        if (ch.status === 'done' || ch.status === 'open' || ch.status === 'current') {
          openChapterIds.add(ch.id);
        }
      }
    }

    for (const ch of chapters) {
      const chapterStudied = openChapterIds.has(ch.id) || seenChapterIds.has(ch.id);
      if (!chapterStudied) continue;
      for (const pt of ch.points) {
        // Prend les exercices des chapitres vus (priorité aux points déjà vus ou du chapitre ouvert)
        const exercises = pt.exercises || [];
        for (const ex of exercises) {
          if (addedIds.has(ex.id)) continue;
          if (!Array.isArray(ex.options) || ex.options.length < 2) continue;
          if (typeof ex.correctAnswerIndex !== 'number') continue;
          if (ex.correctAnswerIndex < 0 || ex.correctAnswerIndex >= ex.options.length) continue;
          // Si la matière n'a pas été positionnée mais le point est dans reviewMemory, on le garde
          if (!openChapterIds.has(ch.id) && !seenPointIds.has(pt.id)) continue;
          addedIds.add(ex.id);
          pool.push({
            id: ex.id,
            subjectId: card.subjectId,
            subjectTitle: card.title,
            chapterTitle: ch.title,
            exercise: ex,
          });
        }
      }
    }
  }

  return shuffle(pool);
}

export const HolidayQuizSession: React.FC<HolidayQuizSessionProps> = ({
  userId,
  grade,
  state,
  nextHeartText,
  onAnswer,
  onOpenShop,
  onExit,
}) => {
  const [loading, setLoading] = useState(true);
  const [questions, setQuestions] = useState<HolidayQuestionItem[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [result, setResult] = useState<{
    isCorrect: boolean;
    shieldConsumed: boolean;
    progressedCount: number;
  } | null>(null);
  const [sessionGood, setSessionGood] = useState(0);

  useEffect(() => {
    let alive = true;
    loadStudiedHolidayQuestions(userId, grade)
      .then((list) => {
        if (!alive) return;
        setQuestions(list);
        setIndex(0);
        setSelected(null);
        setResult(null);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => { alive = false; };
  }, [userId, grade]);

  const current = questions.length > 0 ? questions[index % questions.length] : null;

  const calcContext = useMemo(() => {
    if (!current) return null;
    return {
      allowCalculator: current.exercise.allowCalculator,
      subjectId: current.subjectId,
      subjectName: current.subjectTitle,
      prompt: current.exercise.prompt,
      options: current.exercise.options,
    };
  }, [current]);

  const handleChoose = (optIndex: number) => {
    if (!current || result !== null || state.hearts <= 0) return;
    setSelected(optIndex);
    const isCorrect = optIndex === current.exercise.correctAnswerIndex;
    const outcome = onAnswer(current.subjectId, isCorrect);
    if (isCorrect) setSessionGood((n) => n + 1);
    setResult({
      isCorrect,
      shieldConsumed: outcome.shieldConsumed,
      progressedCount: outcome.progressedCount,
    });
  };

  const handleNext = () => {
    if (state.hearts <= 0) return;
    setSelected(null);
    setResult(null);
    setIndex((i) => i + 1);
  };

  if (loading) {
    return (
      <div className="py-16 flex flex-col items-center justify-center gap-3 text-slate-300">
        <Loader2 className="w-6 h-6 animate-spin text-sky-400" />
        <p className="m-0 text-sm font-semibold">Chargement des questions de tes chapitres déjà vus…</p>
      </div>
    );
  }

  if (state.hearts <= 0 && !result) {
    return (
      <div className="rounded-3xl bg-slate-900/85 border border-rose-500/35 p-6 text-center space-y-4">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center">
          <Heart className="w-6 h-6 text-rose-400" />
        </div>
        <div className="space-y-1.5">
          <h3 className="m-0 text-lg font-black text-white">Plus de vies pour l’événement</h3>
          <p className="m-0 text-xs text-slate-300 leading-relaxed">
            Tes cours normaux restent 100 % accessibles. Prochaine vie gratuite dans <strong className="text-white">{nextHeartText || '30:00'}</strong> (ou remise à 5/5 à minuit).
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 justify-center pt-1">
          <button
            type="button"
            onClick={onOpenShop}
            className="px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Recharger dans la boutique</span>
          </button>
          <button
            type="button"
            onClick={onExit}
            className="px-5 py-2.5 rounded-full border border-white/15 text-slate-200 hover:bg-white/5 text-xs font-bold cursor-pointer"
          >
            Retour à l’événement
          </button>
        </div>
      </div>
    );
  }

  if (!current) {
    return (
      <div className="rounded-3xl bg-slate-900/80 border border-white/10 p-6 text-center space-y-3">
        <Sparkles className="w-7 h-7 text-sky-400 mx-auto" />
        <h3 className="m-0 text-base font-extrabold text-white">Aucun chapitre déjà vu trouvé</h3>
        <p className="m-0 text-xs text-slate-300 leading-relaxed">
          Cet événement pioche uniquement des questions dans les chapitres que tu as déjà commencés. Ouvre une matière dans KONAN puis reviens ici !
        </p>
        <button
          type="button"
          onClick={onExit}
          className="px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-extrabold cursor-pointer"
        >
          Compris
        </button>
      </div>
    );
  }

  const options = current.exercise.options || [];

  return (
    <div className="space-y-4">
      {/* Barre statut quiz */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-1.5">
          {Array.from({ length: MAX_HOLIDAY_HEARTS }).map((_, idx) => (
            <Heart
              key={idx}
              className={`w-4 h-4 ${idx < state.hearts ? 'text-rose-400 fill-rose-400' : 'text-slate-600'}`}
            />
          ))}
          {state.hearts < MAX_HOLIDAY_HEARTS && nextHeartText && (
            <span className="ml-1 text-[11px] font-bold text-slate-400 tabular-nums">+1 dans {nextHeartText}</span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {state.questShields > 0 && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-200 text-[11px] font-extrabold">
              <Shield className="w-3.5 h-3.5" /> {state.questShields} bouclier{state.questShields > 1 ? 's' : ''}
            </span>
          )}
          <span className="px-2.5 py-1 rounded-full bg-white/10 text-xs font-bold text-slate-200 tabular-nums">
            {sessionGood} bonne{sessionGood > 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Carte question */}
      <div className="rounded-3xl bg-slate-900/85 border border-white/12 p-4 sm:p-5 space-y-4">
        <div className="space-y-1">
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-sky-200 text-[11px] font-extrabold">
            {current.subjectTitle}
          </span>
          <p className="m-0 text-[11px] text-slate-400 truncate">{current.chapterTitle}</p>
        </div>

        <div className="text-[15px] sm:text-base font-bold text-white leading-relaxed">
          <MathRenderer text={current.exercise.prompt} />
        </div>

        <div className="space-y-2">
          {options.map((opt, optIdx) => {
            const isPicked = selected === optIdx;
            const isRight = optIdx === current.exercise.correctAnswerIndex;
            let cls = 'bg-slate-800/80 border-white/10 text-slate-100 hover:border-sky-400/50';
            if (result) {
              if (isRight) cls = 'bg-emerald-500/20 border-emerald-400 text-emerald-100';
              else if (isPicked) cls = 'bg-rose-500/20 border-rose-400 text-rose-100';
              else cls = 'bg-slate-900/50 border-white/5 text-slate-400';
            }

            return (
              <button
                key={optIdx}
                type="button"
                disabled={result !== null}
                onClick={() => handleChoose(optIdx)}
                className={`w-full text-left rounded-2xl border px-3.5 py-3 text-sm font-semibold transition-colors cursor-pointer disabled:cursor-default ${cls}`}
              >
                <MathRenderer text={opt} />
              </button>
            );
          })}
        </div>

        {result && (
          <div
            className={`rounded-2xl border p-3.5 space-y-2 ${
              result.isCorrect
                ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-100'
                : 'bg-rose-500/15 border-rose-400/40 text-rose-100'
            }`}
          >
            <div className="flex items-center gap-2 text-sm font-extrabold">
              {result.isCorrect ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
                  <span>Bonne réponse !{result.progressedCount > 0 ? ' Ta quête avance (+1).' : ''}</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 text-rose-300 shrink-0" />
                  <span>
                    Mauvaise réponse (−1 vie).
                    {result.shieldConsumed
                      ? ' Bouclier de quête consommé : +1 compté sur ta quête !'
                      : ' Tes quêtes ne retombent pas à zéro.'}
                  </span>
                </>
              )}
            </div>
            {current.exercise.explanation && (
              <div className="text-xs text-slate-200 leading-relaxed">
                <MathRenderer text={current.exercise.explanation} />
              </div>
            )}
          </div>
        )}

        {result && (
          <div className="flex items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={onExit}
              className="px-4 py-2.5 rounded-full border border-white/15 text-xs font-bold text-slate-300 hover:bg-white/5 cursor-pointer"
            >
              Quitter
            </button>
            {state.hearts > 0 ? (
              <button
                type="button"
                onClick={handleNext}
                className="px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-black inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Question suivante</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenShop}
                className="px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Plus de vies • Boutique</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Calculatrice KONAN disponible si la question demande un calcul */}
      <KonanCalculatorDrawer questionContext={calcContext} />
    </div>
  );
};
