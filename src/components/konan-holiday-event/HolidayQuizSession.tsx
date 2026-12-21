import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Loader2, RotateCcw, Star, X } from 'lucide-react';
import { MathRenderer } from '../common/MathRenderer';
import { KonanCalculatorDrawer } from '../konan-calculator';
import { shouldShowCalculator } from '../konan-calculator/shouldShowCalculator';
import { getCurriculumChapters, loadCurriculumFor } from '../../lib/curriculum/curriculumRegistry';
import { buildAllSubjectCards } from '../../lib/curriculum/mastery';
import { getReviewMap } from '../../lib/curriculum/reviewMemory';
import type { CurriculumGradeLevel, InteractiveExercise, StemSubjectId } from '../../lib/curriculum/types';
import { raceSfx, unlockRaceAudio } from '../../lib/sound/raceSounds';
import { categoryOfSubject, QUEST_LABELS, QUESTIONS_PER_GAME, type HolidayView } from './eventConfig';
import { FestiveKonan, HeartIcon, Lantern } from './HolidayDecor';
import { formatClock, holidayErrorText, markSeenToday, readSeenToday, remainingMs, type HolidayApi } from './eventState';

interface PoolItem {
  id: string;
  subjectId: StemSubjectId;
  subjectTitle: string;
  chapterTitle: string;
  exercise: InteractiveExercise;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Questions des leçons DÉJÀ VUES seulement : mini-leçons faites, leçons que le prof a déjà passées
 * (position donnée par l'élève) et leçons revues. Jamais la leçon suivante ni celles d'après.
 * Seulement des QCM et Vrai/Faux complets, sans figure (une question ne parle jamais d'un schéma absent).
 */
async function loadPool(userId: string, grade: CurriculumGradeLevel | null): Promise<PoolItem[]> {
  if (!grade) return [];
  await loadCurriculumFor(grade);
  const seenPoints = new Set<string>();
  for (const r of Object.values(getReviewMap(userId))) if (r?.pointId) seenPoints.add(r.pointId);
  const pool: PoolItem[] = [];
  const added = new Set<string>();
  for (const card of buildAllSubjectCards(userId, grade)) {
    for (const track of card.tracks) for (const ch of track.chapters) for (const p of ch.points) {
      if (p.status === 'done' || p.status === 'open') seenPoints.add(p.id);
    }
    for (const ch of getCurriculumChapters(card.subjectId, grade)) {
      for (const pt of ch.points) {
        if (!seenPoints.has(pt.id)) continue;
        for (const ex of pt.exercises || []) {
          if (added.has(ex.id)) continue;
          if (ex.type !== 'mcq' && ex.type !== 'true_false') continue;
          if (ex.visualSchema) continue;
          if (!Array.isArray(ex.options) || ex.options.length < 2) continue;
          if (typeof ex.correctAnswerIndex !== 'number' || ex.correctAnswerIndex < 0 || ex.correctAnswerIndex >= ex.options.length) continue;
          added.add(ex.id);
          pool.push({ id: ex.id, subjectId: card.subjectId, subjectTitle: card.title, chapterTitle: ch.title, exercise: ex });
        }
      }
    }
  }
  return pool;
}

/** 10 questions : d'abord celles pas encore vues aujourd'hui, en mélangeant les matières. */
function pickGame(pool: PoolItem[], seen: Set<string>): PoolItem[] {
  const fresh = shuffle(pool.filter((q) => !seen.has(q.id)));
  const old = shuffle(pool.filter((q) => seen.has(q.id)));
  return [...fresh, ...old].slice(0, QUESTIONS_PER_GAME);
}

const QUEST_SHORT: Record<string, string> = { maths_5: 'Maths', pc_4: 'Physique-Chimie', any_10: 'Défi du jour', xmas_5: 'Quête de Noël', ny_5: 'Quête du Nouvel An' };

type Phase = 'loading' | 'empty' | 'question' | 'feedback' | 'end';

export interface HolidayQuizSessionProps {
  userId: string;
  grade: CurriculumGradeLevel | null;
  api: HolidayApi;
  onExit: () => void;
  onOpenShop: () => void;
  /** Aperçu local seulement : questions fournies à la place des leçons de l'élève. */
  loadQuestions?: () => Promise<PoolItem[]>;
}

export type HolidayPoolItem = PoolItem;

export const HolidayQuizSession: React.FC<HolidayQuizSessionProps> = ({ userId, grade, api, onExit, onOpenShop, loadQuestions }) => {
  const view = api.view as HolidayView;
  const [pool, setPool] = useState<PoolItem[]>([]);
  const [game, setGame] = useState<PoolItem[]>([]);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>('loading');
  const [picked, setPicked] = useState<number | null>(null);
  const [disabledOpts, setDisabledOpts] = useState<number[]>([]);
  const [busy, setBusy] = useState(false);
  const [retrying, setRetrying] = useState(false);
  const [feedback, setFeedback] = useState<{ correct: boolean; canRetry: boolean; progressed: string[]; note?: string; retry?: boolean } | null>(null);
  const [good, setGood] = useState(0);
  const [combo, setCombo] = useState(0);
  const [lanternsAtStart, setLanternsAtStart] = useState(view.lanterns.length);
  const [heartShake, setHeartShake] = useState(0);
  const [now, setNow] = useState(Date.now());
  const answeredAt = useRef(0);

  useEffect(() => {
    let alive = true;
    (loadQuestions ? loadQuestions() : loadPool(userId, grade)).then((p) => {
      if (!alive) return;
      setPool(p);
      if (p.length === 0) { setPhase('empty'); return; }
      setGame(pickGame(p, readSeenToday(userId, view.day)));
      setPhase('question');
    });
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, grade]);

  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, []);

  const current = game[index] || null;
  const calcContext = useMemo(() => (current ? {
    allowCalculator: current.exercise.allowCalculator,
    subjectId: current.subjectId,
    subjectName: current.subjectTitle,
    prompt: current.exercise.prompt,
    options: current.exercise.options,
  } : null), [current]);

  const nextHeart = remainingMs(view.nextHeartMs, api.receivedAt, now);
  const outOfHearts = view.hearts <= 0;

  const choose = async (opt: number) => {
    if (!current || busy || phase !== 'question' || disabledOpts.includes(opt)) return;
    if (!retrying && outOfHearts) return;
    unlockRaceAudio();
    const correct = opt === current.exercise.correctAnswerIndex;
    // Laisse au moins le temps de lire (le serveur refuse les réponses données en rafale)
    const wait = 1300 - (Date.now() - answeredAt.current);
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    setBusy(true);
    setPicked(opt);
    const r = await api.answer(correct, categoryOfSubject(current.subjectId), retrying);
    setBusy(false);
    answeredAt.current = Date.now();
    markSeenToday(userId, view.day, current.id);
    if (!r.ok && r.error === 'NO_HEARTS') { setPhase('end'); return; }
    const outcome = r.outcome;
    if (correct) {
      raceSfx.correct(combo + 1);
      setGood((n) => n + 1);
      setCombo((n) => n + 1);
    } else {
      raceSfx.wrong();
      setCombo(0);
      if (!retrying) setHeartShake((n) => n + 1);
    }
    setFeedback({
      correct,
      retry: retrying,
      canRetry: Boolean(outcome?.canRetry),
      progressed: outcome?.progressed || [],
      note: r.ok ? undefined : `${holidayErrorText(r.error || '')} (réponse non comptée)`,
    });
    setRetrying(false);
    setPhase('feedback');
  };

  const takeRetry = () => {
    if (picked === null) return;
    setDisabledOpts((d) => [...d, picked]);
    setPicked(null);
    setFeedback(null);
    setRetrying(true);
    setPhase('question');
  };

  const next = () => {
    raceSfx.tap();
    setFeedback(null);
    setPicked(null);
    setDisabledOpts([]);
    if (index + 1 >= game.length || view.hearts <= 0) {
      setPhase('end');
      if (good >= Math.ceil(game.length / 2)) raceSfx.win();
      return;
    }
    setIndex((i) => i + 1);
    setPhase('question');
  };

  const replay = () => {
    setGame(pickGame(pool, readSeenToday(userId, view.day)));
    setIndex(0);
    setGood(0);
    setCombo(0);
    setFeedback(null);
    setPicked(null);
    setDisabledOpts([]);
    setLanternsAtStart(view.lanterns.length);
    setPhase('question');
  };

  // ---------- En-tête du jeu (fermer, progression, vies) ----------
  const header = (
    <div className="flex items-center gap-3">
      <button type="button" onClick={onExit} aria-label="Quitter la partie" className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-slate-500 hover:bg-slate-900/5 dark:text-slate-300 dark:hover:bg-white/10 cursor-pointer">
        <X className="h-6 w-6" />
      </button>
      <div className="flex h-4 flex-1 gap-1">
        {Array.from({ length: Math.max(1, game.length || QUESTIONS_PER_GAME) }, (_, i) => (
          <span
            key={i}
            className={`h-full flex-1 rounded-full transition-colors duration-300 ${
              i < index || (i === index && phase === 'feedback') || phase === 'end' ? 'bg-emerald-500' : i === index ? 'bg-blue-500/70' : 'bg-slate-200 dark:bg-white/10'
            }`}
          />
        ))}
      </div>
      <span key={heartShake} className={`flex items-center gap-1 rounded-full bg-white/80 px-2.5 py-1 text-sm font-black text-rose-600 shadow-sm dark:bg-white/10 dark:text-rose-300 ${heartShake ? 'khe-shake' : ''}`}>
        <HeartIcon full={view.hearts > 0} size={18} /> {view.hearts}
      </span>
    </div>
  );

  if (phase === 'loading') {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 text-slate-600 dark:text-slate-300">
        <Loader2 className="h-7 w-7 animate-spin text-blue-500" />
        <p className="m-0 text-sm font-semibold">KONAN prépare tes questions…</p>
      </div>
    );
  }

  if (phase === 'empty') {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-2 text-center">
        <FestiveKonan pose="explain" size={130} />
        <h2 className="m-0 text-xl font-black text-slate-900 dark:text-white">Pas encore de leçon vue</h2>
        <p className="m-0 max-w-xs text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
          Les questions de l’événement viennent seulement des leçons que tu as déjà vues. Dis à KONAN où en est ton prof dans une matière, ou fais une mini-leçon, puis reviens jouer.
        </p>
        <button type="button" onClick={onExit} className="mt-2 w-full max-w-xs rounded-2xl bg-[#2563EB] py-3.5 text-[15px] font-black uppercase tracking-wide text-white shadow-[0_4px_0_#1D4ED8] active:translate-y-1 active:shadow-none cursor-pointer">
          Compris
        </button>
      </div>
    );
  }

  if (phase === 'end') {
    const total = Math.min(game.length, index + 1);
    const ratio = total > 0 ? good / total : 0;
    const stars = ratio >= 0.9 ? 3 : ratio >= 0.7 ? 2 : ratio >= 0.5 ? 1 : 0;
    const newLantern = view.lanterns.length > lanternsAtStart;
    return (
      <div className="flex min-h-[80vh] flex-col items-center px-1 pt-4 text-center">
        <FestiveKonan pose={stars >= 2 ? 'jump' : stars === 1 ? 'done' : 'encourage'} size={140} />
        <h2 className="m-0 mt-3 text-2xl font-black text-slate-900 dark:text-white">
          {outOfHearts && total < game.length ? 'Plus de vies !' : stars >= 2 ? 'Superbe partie !' : stars === 1 ? 'Bien joué !' : 'Partie terminée'}
        </h2>
        <div className="mt-3 flex items-center gap-2" aria-label={`${stars} étoile${stars > 1 ? 's' : ''} sur 3`}>
          {[0, 1, 2].map((i) => (
            <Star key={i} className={`khe-pop h-10 w-10 ${i < stars ? 'fill-amber-400 text-amber-500' : 'text-slate-300 dark:text-slate-600'}`} style={{ animationDelay: `${0.15 + i * 0.18}s` }} />
          ))}
        </div>
        <p className="m-0 mt-2 text-[15px] font-bold text-slate-600 dark:text-slate-300">
          {good} bonne{good > 1 ? 's' : ''} réponse{good > 1 ? 's' : ''} sur {total}
        </p>

        {newLantern && (
          <div className="khe-pop mt-4 flex w-full max-w-sm items-center gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-3 text-left dark:border-amber-400/40 dark:bg-amber-400/10" style={{ animationDelay: '.7s' }}>
            <Lantern lit size={30} />
            <p className="m-0 text-sm font-bold text-amber-900 dark:text-amber-100">
              Lanterne du jour allumée ! {view.lanterns.length}/{view.lanternsForFrame} sur le chemin.
            </p>
          </div>
        )}

        <div className="mt-4 w-full max-w-sm space-y-2 text-left">
          {view.quests.filter((q) => !q.claimed).map((q) => (
            <div key={q.id} className="rounded-2xl border border-slate-200 bg-white/90 p-3 dark:border-white/10 dark:bg-white/5">
              <div className="flex items-center justify-between gap-2 text-[13px] font-bold text-slate-700 dark:text-slate-200">
                <span className="min-w-0 truncate">{QUEST_LABELS[q.id] || q.id}</span>
                {q.progress >= q.target
                  ? <span className="shrink-0 rounded-full bg-amber-400 px-2 py-0.5 text-[11px] font-black uppercase text-slate-950">À réclamer</span>
                  : <span className="shrink-0 tabular-nums">{q.progress}/{q.target}</span>}
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                <div className={`h-full rounded-full transition-all duration-700 ${q.progress >= q.target ? 'bg-amber-400' : 'bg-blue-500'}`} style={{ width: `${(q.progress / q.target) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>

        {outOfHearts && (
          <p className="m-0 mt-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
            Prochaine vie dans <strong className="tabular-nums text-slate-900 dark:text-white">{formatClock(nextHeart)}</strong> · 5/5 demain. Tes cours restent ouverts.
          </p>
        )}

        <div className="mt-auto flex w-full max-w-sm flex-col gap-2.5 pb-4 pt-6">
          {!outOfHearts ? (
            <button type="button" onClick={replay} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2563EB] py-4 text-[15px] font-black uppercase tracking-wide text-white shadow-[0_4px_0_#1D4ED8] active:translate-y-1 active:shadow-none cursor-pointer">
              <RotateCcw className="h-5 w-5" /> Rejouer
            </button>
          ) : (
            <button type="button" onClick={onOpenShop} className="w-full rounded-2xl bg-amber-400 py-4 text-[15px] font-black uppercase tracking-wide text-slate-950 shadow-[0_4px_0_#B45309] active:translate-y-1 active:shadow-none cursor-pointer">
              Recharger mes vies
            </button>
          )}
          <button type="button" onClick={onExit} className="w-full rounded-2xl border-2 border-slate-200 bg-white py-3.5 text-[15px] font-black uppercase tracking-wide text-slate-600 dark:border-white/15 dark:bg-transparent dark:text-slate-200 cursor-pointer">
            Retour à l’événement
          </button>
        </div>
      </div>
    );
  }

  if (!current) return null;
  const ex = current.exercise;
  const options = ex.options || [];
  const showResult = phase === 'feedback' && feedback;
  // La languette de la calculatrice est collée au bord gauche : on lui laisse la place pour ne cacher aucune réponse
  const calcShown = shouldShowCalculator(calcContext);
  const retryUsedWrong = Boolean(feedback?.retry && !feedback.correct);

  return (
    <div className="flex min-h-[calc(100dvh-2rem)] flex-col">
      {header}

      <div className={`mt-5 flex-1 ${calcShown ? 'pl-9' : ''} ${showResult ? 'pb-72' : ''}`}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-blue-600/10 px-3 py-1 text-xs font-black uppercase tracking-wide text-blue-700 dark:bg-blue-400/15 dark:text-blue-200">
            {current.subjectTitle}
          </span>
          {retrying && (
            <span className="rounded-full bg-amber-400/20 px-3 py-1 text-xs font-black uppercase tracking-wide text-amber-800 dark:text-amber-200">2e chance</span>
          )}
          {combo >= 3 && !retrying && (
            <span className="khe-pop rounded-full bg-orange-500/15 px-3 py-1 text-xs font-black text-orange-700 dark:text-orange-300">Série de {combo} 🔥</span>
          )}
        </div>
        <p className="m-0 mt-1.5 truncate text-xs font-semibold text-slate-500 dark:text-slate-400">{current.chapterTitle}</p>

        <div className="mt-4 text-[18px] font-bold leading-snug text-slate-900 dark:text-white">
          <MathRenderer text={ex.prompt} />
        </div>
        {ex.codeSnippet && (
          <pre className="mt-3 overflow-x-auto rounded-xl bg-slate-900 p-3 text-[13px] leading-relaxed text-slate-100"><code>{ex.codeSnippet}</code></pre>
        )}

        <div className="mt-5 space-y-3">
          {options.map((opt, i) => {
            const isRight = i === ex.correctAnswerIndex;
            const isPicked = picked === i;
            const off = disabledOpts.includes(i);
            let cls = 'border-slate-200 bg-white text-slate-800 shadow-[0_3px_0_#E2E8F0] hover:border-blue-300 dark:border-white/12 dark:bg-white/[0.06] dark:text-slate-100 dark:shadow-[0_3px_0_rgba(255,255,255,0.08)]';
            if (showResult) {
              if (feedback!.correct && isPicked) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 shadow-[0_3px_0_#10B981] dark:bg-emerald-500/15 dark:text-emerald-100';
              else if (!feedback!.correct && isPicked) cls = 'border-rose-500 bg-rose-50 text-rose-900 shadow-[0_3px_0_#F43F5E] dark:bg-rose-500/15 dark:text-rose-100';
              else if (!feedback!.correct && !feedback!.canRetry && isRight) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-100';
              else cls = 'border-slate-200 bg-white text-slate-400 opacity-70 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-500';
            } else if (isPicked) {
              cls = 'border-blue-500 bg-blue-50 text-blue-900 shadow-[0_3px_0_#3B82F6] dark:bg-blue-500/15 dark:text-blue-100';
            } else if (off) {
              cls = 'border-slate-200 bg-slate-100 text-slate-400 line-through opacity-60 dark:border-white/5 dark:bg-white/[0.02] dark:text-slate-600';
            }
            return (
              <button
                key={i}
                type="button"
                data-opt={i}
                disabled={phase !== 'question' || busy || off}
                onClick={() => choose(i)}
                className={`flex w-full items-center gap-3 rounded-2xl border-2 px-4 py-3.5 text-left text-[15px] font-semibold transition-colors active:translate-y-[2px] disabled:active:translate-y-0 cursor-pointer disabled:cursor-default ${cls}`}
              >
                <span className="min-w-0 flex-1"><MathRenderer text={opt} /></span>
                {isPicked && busy && <Loader2 className="h-4 w-4 shrink-0 animate-spin" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bandeau de correction (en bas, comme une vraie partie) */}
      {showResult && (
        <div className={`khe-slide-up fixed inset-x-0 bottom-0 z-30 mx-auto max-h-[70dvh] max-w-xl overflow-y-auto rounded-t-3xl px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5 shadow-[0_-8px_30px_rgba(15,23,42,0.12)] ${feedback!.correct ? 'bg-emerald-100 dark:bg-emerald-950' : 'bg-rose-100 dark:bg-rose-950'}`}>
          <p className={`m-0 text-xl font-black ${feedback!.correct ? 'text-emerald-800 dark:text-emerald-200' : 'text-rose-800 dark:text-rose-200'}`}>
            {feedback!.correct ? (combo >= 3 ? 'Incroyable !' : 'Bien joué !') : retryUsedWrong ? 'Toujours pas…' : 'Pas tout à fait… −1 vie'}
          </p>
          {feedback!.progressed.length > 0 && (
            <p className="m-0 mt-1 text-sm font-bold text-emerald-800 dark:text-emerald-200">
              {feedback!.progressed.map((id) => {
                const q = view.quests.find((x) => x.id === id);
                return q ? `${QUEST_SHORT[id] || id} ${q.progress}/${q.target}` : null;
              }).filter(Boolean).join(' · ')}
            </p>
          )}
          {!feedback!.correct && !feedback!.canRetry && (
            <div className="mt-2 text-sm font-semibold text-rose-900 dark:text-rose-100">
              Bonne réponse : <MathRenderer text={options[ex.correctAnswerIndex as number]} />
            </div>
          )}
          {!feedback!.canRetry && ex.explanation && (
            <div className={`mt-2 text-[13.5px] leading-relaxed ${feedback!.correct ? 'text-emerald-900/90 dark:text-emerald-100/90' : 'text-rose-900/90 dark:text-rose-100/90'}`}>
              <MathRenderer text={ex.explanation} />
            </div>
          )}
          {feedback!.canRetry && (
            <p className="m-0 mt-1.5 text-sm font-semibold text-rose-900 dark:text-rose-100">
              Tu peux retenter la question avec une 2e chance (il t’en reste {view.chances}). Réussie, elle compte +1 sur ta quête.
            </p>
          )}
          {feedback!.note && <p className="m-0 mt-2 text-xs font-bold text-slate-600 dark:text-slate-300">{feedback!.note}</p>}

          <div className="mt-4 flex flex-col gap-2.5">
            {feedback!.canRetry && (
              <button type="button" onClick={takeRetry} className="w-full rounded-2xl bg-amber-400 py-3.5 text-[15px] font-black uppercase tracking-wide text-slate-950 shadow-[0_4px_0_#B45309] active:translate-y-1 active:shadow-none cursor-pointer">
                Utiliser ma 2e chance
              </button>
            )}
            <button
              type="button"
              onClick={next}
              className={`flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-[15px] font-black uppercase tracking-wide text-white active:translate-y-1 active:shadow-none cursor-pointer ${
                feedback!.correct ? 'bg-emerald-500 shadow-[0_4px_0_#047857]' : 'bg-rose-500 shadow-[0_4px_0_#BE123C]'
              }`}
            >
              Continuer <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      <KonanCalculatorDrawer questionContext={calcContext} />
    </div>
  );
};
