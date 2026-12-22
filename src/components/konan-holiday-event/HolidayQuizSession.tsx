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
import { categoryOfSubject, formatKonanCoins, QUEST_LABELS, QUESTIONS_PER_GAME, type HolidayCategory, type HolidayView } from './eventConfig';
import { BigHeart, FestiveKonan, HeartsRow, Lantern, StarProgress } from './HolidayDecor';
import { formatClock, holidayErrorText, markSeenToday, readSeenToday, remainingMs, type HolidayApi } from './eventState';
import { calendarSeenPointIds } from './eventClassPosition';
import { loadHolidayBank } from '../../data/holidayBank';

/** Écart entre deux envois au serveur (il refuse les réponses à moins de 0,8 s d'intervalle). */
const SEND_GAP_MS = 900;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

interface Pending { hearts: number; chances: number; prog: Record<string, number>; bonus?: number }
const NO_PENDING: Pending = { hearts: 0, chances: 0, prog: {}, bonus: 0 };
function addPending(a: Pending, b: Pending, sign = 1): Pending {
  const prog = { ...a.prog };
  for (const [k, v] of Object.entries(b.prog)) {
    prog[k] = (prog[k] || 0) + sign * v;
    if (prog[k] <= 0) delete prog[k];
  }
  return {
    hearts: Math.max(0, a.hearts + sign * b.hearts),
    chances: Math.max(0, a.chances + sign * b.chances),
    prog,
    bonus: Math.max(0, (a.bonus || 0) + sign * (b.bonus || 0)),
  };
}
const subtractPending = (a: Pending, b: Pending) => addPending(a, b, -1);

interface PoolItem {
  id: string;
  subjectId: StemSubjectId;
  subjectTitle: string;
  chapterTitle: string;
  exercise: InteractiveExercise;
  /** Question de la banque des Fêtes (plus difficile, écrite pour l'Événement) : passe avant celles des leçons. */
  fromBank?: boolean;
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
 * (position donnée par l'élève), leçons revues, et le début du programme que toutes les classes ont fini aux
 * Fêtes (calendrier scolaire, voir eventClassPosition.ts). Jamais la leçon suivante ni celles d'après.
 * Seulement des QCM et Vrai/Faux complets, sans figure (une question ne parle jamais d'un schéma absent).
 */
async function loadPool(userId: string, grade: CurriculumGradeLevel | null): Promise<PoolItem[]> {
  if (!grade) return [];
  await loadCurriculumFor(grade);
  const seenPoints = new Set<string>();
  for (const r of Object.values(getReviewMap(userId))) if (r?.pointId) seenPoints.add(r.pointId);
  const pool: PoolItem[] = [];
  const added = new Set<string>();
  const cards = buildAllSubjectCards(userId, grade);
  for (const id of calendarSeenPointIds(userId, cards, grade)) seenPoints.add(id);
  const bank = await loadHolidayBank(grade);
  for (const card of cards) {
    for (const track of card.tracks) for (const ch of track.chapters) for (const p of ch.points) {
      if (p.status === 'done' || p.status === 'open') seenPoints.add(p.id);
    }
    for (const ch of getCurriculumChapters(card.subjectId, grade)) {
      // Banque des Fêtes : seulement si le chapitre est vu presque en entier (2/3 des mini-leçons au moins),
      // car ses questions mélangent plusieurs notions du chapitre.
      const bankItems = bank.get(ch.id);
      if (bankItems?.length && ch.points.length) {
        const seenCount = ch.points.filter((pt) => seenPoints.has(pt.id)).length;
        if (seenCount * 3 >= ch.points.length * 2) {
          for (const q of bankItems) {
            if (added.has(q.id)) continue;
            added.add(q.id);
            // QCM : propositions dans un ordre tiré au sort à chaque partie (la bonne réponse n'a pas de place fixe)
            const order = q.type === 'mcq' ? shuffle(q.options.map((_, i) => i)) : q.options.map((_, i) => i);
            pool.push({
              id: q.id, subjectId: card.subjectId, subjectTitle: card.title, chapterTitle: ch.title, fromBank: true,
              exercise: { id: q.id, type: q.type, prompt: q.prompt, options: order.map((i) => q.options[i]), correctAnswerIndex: order.indexOf(q.correctAnswerIndex), explanation: q.explanation },
            });
          }
        }
      }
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

/**
 * 10 questions au hasard, ÉQUILIBRÉES entre les matières (fondateur 2026-12-22 : « aléatoire, sur toutes les
 * matières ») : chaque tour prend une question dans chaque matière, dans un ordre tiré au sort, pour qu'une
 * matière aux nombreux chapitres (Français, HG) ne prenne pas toute la partie. D'abord les questions pas
 * encore vues aujourd'hui, puis les autres. Dans chaque matière, les questions de la banque des Fêtes (plus
 * difficiles) passent avant celles des leçons — sans jamais casser l'équilibre entre matières.
 */
function pickGame(pool: PoolItem[], seen: Set<string>): PoolItem[] {
  const take = (items: PoolItem[], n: number): PoolItem[] => {
    const bySubject = new Map<string, PoolItem[]>();
    // On tire par la fin de chaque liste : les questions de la banque sont mises en dernier.
    const mixed = shuffle(items);
    for (const q of [...mixed.filter((x) => !x.fromBank), ...mixed.filter((x) => x.fromBank)]) {
      const list = bySubject.get(q.subjectId);
      if (list) list.push(q); else bySubject.set(q.subjectId, [q]);
    }
    const out: PoolItem[] = [];
    while (out.length < n && bySubject.size) {
      for (const subject of shuffle([...bySubject.keys()])) {
        if (out.length >= n) break;
        const list = bySubject.get(subject)!;
        out.push(list.pop()!);
        if (!list.length) bySubject.delete(subject);
      }
    }
    return out;
  };
  const fresh = take(pool.filter((q) => !seen.has(q.id)), QUESTIONS_PER_GAME);
  return [...fresh, ...take(pool.filter((q) => seen.has(q.id)), QUESTIONS_PER_GAME - fresh.length)];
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
  const [retrying, setRetrying] = useState(false);
  const [feedback, setFeedback] = useState<{ correct: boolean; canRetry: boolean; heartLost: boolean; progressed: string[]; retry?: boolean; bonus?: number } | null>(null);
  const [good, setGood] = useState(0);
  // Pièces bonus gagnées pendant cette partie (quêtes du jour toutes finies)
  const [gameBonus, setGameBonus] = useState(0);
  const [combo, setCombo] = useState(0);
  const [lanternsAtStart, setLanternsAtStart] = useState(view.lanterns.length);
  const [now, setNow] = useState(Date.now());
  const [syncNote, setSyncNote] = useState('');
  // Réponses déjà affichées mais pas encore confirmées par le serveur (la correction est instantanée)
  const [pend, setPend] = useState<Pending>(NO_PENDING);
  const queue = useRef<Promise<void>>(Promise.resolve());
  const lastSentAt = useRef(0);
  const contentRef = useRef<HTMLDivElement>(null);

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
  // Ce que l'élève voit = état du serveur + réponses pas encore confirmées
  const hearts = Math.max(0, view.hearts - pend.hearts);
  const chances = Math.max(0, view.chances - pend.chances);
  const questProgress = (id: string, base: number, target: number) => Math.min(target, base + (pend.prog[id] || 0));
  const outOfHearts = hearts <= 0;
  // Même règle que le serveur (allQuestsDone) : une quête Maths / PC dont la matière n'est jamais sortie
  // aujourd'hui ne bloque pas le bonus une fois les quêtes « toutes matières » finies
  const sessionCats = useRef<Set<string>>(new Set());
  const questsAllDone = (extraCat?: string) => {
    const cats = new Set([...(view.bonus?.cats || []), ...sessionCats.current, ...(extraCat ? [extraCat] : [])]);
    const done = (q: HolidayView['quests'][number]) => questProgress(q.id, q.progress, q.target) >= q.target;
    const anyDone = view.quests.filter((q) => q.cat === 'any').every(done);
    return view.quests.every((q) => done(q) || (q.cat !== 'any' && anyDone && !cats.has(q.cat)));
  };

  /** Envoie la réponse au serveur en arrière-plan, dans l'ordre, en respectant l'écart minimal entre deux réponses. */
  const send = (correct: boolean, cat: HolidayCategory, retry: boolean, delta: Pending) => {
    queue.current = queue.current.then(async () => {
      const gap = SEND_GAP_MS - (Date.now() - lastSentAt.current);
      if (gap > 0) await sleep(gap);
      lastSentAt.current = Date.now();
      let r = await api.answer(correct, cat, retry);
      for (let i = 0; i < 2 && !r.ok && r.error === 'TOO_FAST'; i++) {
        await sleep(SEND_GAP_MS);
        lastSentAt.current = Date.now();
        r = await api.answer(correct, cat, retry);
      }
      // Le serveur a répondu : son état contient maintenant cette réponse (ou l'a refusée)
      setPend((p) => subtractPending(p, delta));
      if (!r.ok) setSyncNote(`${holidayErrorText(r.error || '')} Une réponse n’a pas été comptée.`);
    }).catch(() => {
      setPend((p) => subtractPending(p, delta));
      setSyncNote('Connexion difficile : une réponse n’a pas été comptée.');
    });
  };

  const choose = (opt: number) => {
    if (!current || phase !== 'question' || disabledOpts.includes(opt)) return;
    if (!retrying && outOfHearts) return;
    unlockRaceAudio();
    const correct = opt === current.exercise.correctAnswerIndex;
    const cat = categoryOfSubject(current.subjectId);
    // Correction tout de suite, calculée avec les mêmes règles que le serveur
    const step = remainingMs(view.boostMs, api.receivedAt, Date.now()) > 0 ? 2 : 1;
    const open = view.quests.filter((q) => !q.claimed && (q.cat === 'any' || q.cat === cat) && questProgress(q.id, q.progress, q.target) < q.target);
    const delta: Pending = { hearts: 0, chances: retrying ? 1 : 0, prog: {}, bonus: 0 };
    if (correct) for (const q of open) delta.prog[q.id] = step;
    if (!correct && !retrying) delta.hearts = 1;
    // Pièce bonus (mêmes règles que le serveur) : toutes les quêtes du jour DÉJÀ finies, plafond du jour pas atteint
    const allDone = questsAllDone(cat);
    if (correct && !retrying && allDone && view.bonus && view.bonus.today + (pend.bonus || 0) < view.bonus.max) {
      delta.bonus = view.bonus.perCorrect;
      setGameBonus((n) => n + view.bonus!.perCorrect);
    }
    const canRetry = !correct && !retrying && chances > 0 && open.length > 0;
    setPend((p) => addPending(p, delta));
    if (!retrying) sessionCats.current.add(cat);
    send(correct, cat, retrying, delta);

    setPicked(opt);
    markSeenToday(userId, view.day, current.id);
    if (correct) {
      raceSfx.correct(combo + 1);
      setGood((n) => n + 1);
      setCombo((n) => n + 1);
    } else {
      raceSfx.wrong();
      setCombo(0);
      try { navigator.vibrate?.(retrying ? 60 : [90, 40, 90]); } catch { /* pas de vibreur */ }
      const el = contentRef.current;
      if (el) { el.classList.remove('khe-shake-x'); void el.offsetWidth; el.classList.add('khe-shake-x'); }
    }
    setFeedback({ correct, retry: retrying, canRetry, heartLost: delta.hearts > 0, progressed: open.filter(() => correct).map((q) => q.id), bonus: delta.bonus || 0 });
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
    if (index + 1 >= game.length || hearts <= 0) {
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
    setGameBonus(0);
    setCombo(0);
    setFeedback(null);
    setPicked(null);
    setDisabledOpts([]);
    setLanternsAtStart(view.lanterns.length);
    setPhase('question');
  };

  // ---------- En-tête du jeu : fermer + étoile qui avance, puis les 5 vies ----------
  const total = Math.max(1, game.length || QUESTIONS_PER_GAME);
  const answered = phase === 'end' ? total : index + (phase === 'feedback' ? 1 : 0);
  const header = (
    <div>
      <div className="flex items-center gap-1">
        <button type="button" onClick={onExit} aria-label="Quitter la partie" className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-slate-500 hover:bg-slate-900/5 dark:text-slate-300 dark:hover:bg-white/10 cursor-pointer">
          <X className="h-6 w-6" />
        </button>
        <StarProgress value={answered} total={total} />
        <span className="w-11 shrink-0 text-right text-[13px] font-black tabular-nums text-amber-700 dark:text-amber-300">{Math.min(answered, total)}/{total}</span>
      </div>
      <div className="mt-2.5 flex items-center justify-between gap-2 pl-1">
        <HeartsRow hearts={hearts} max={view.maxHearts} size={30} />
        {hearts < view.maxHearts && (
          <span className="text-[12px] font-bold tabular-nums text-slate-500 dark:text-slate-400">+1 vie dans {formatClock(nextHeart)}</span>
        )}
      </div>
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
    const played = Math.min(game.length, index + 1);
    const ratio = played > 0 ? good / played : 0;
    const stars = ratio >= 0.9 ? 3 : ratio >= 0.7 ? 2 : ratio >= 0.5 ? 1 : 0;
    const newLantern = view.lanterns.length > lanternsAtStart;
    return (
      <div className="flex min-h-[80vh] flex-col items-center px-1 pt-4 text-center">
        <FestiveKonan pose={stars >= 2 ? 'jump' : stars === 1 ? 'done' : 'encourage'} size={140} />
        <h2 className="m-0 mt-3 text-2xl font-black text-slate-900 dark:text-white">
          {outOfHearts && played < game.length ? 'Plus de vies !' : stars >= 2 ? 'Superbe partie !' : stars === 1 ? 'Bien joué !' : 'Partie terminée'}
        </h2>
        <div className="mt-3 flex items-center gap-2" aria-label={`${stars} étoile${stars > 1 ? 's' : ''} sur 3`}>
          {[0, 1, 2].map((i) => (
            <Star key={i} className={`khe-pop h-10 w-10 ${i < stars ? 'fill-amber-400 text-amber-500' : 'text-slate-300 dark:text-slate-600'}`} style={{ animationDelay: `${0.15 + i * 0.18}s` }} />
          ))}
        </div>
        <p className="m-0 mt-2 text-[15px] font-bold text-slate-600 dark:text-slate-300">
          {good} bonne{good > 1 ? 's' : ''} réponse{good > 1 ? 's' : ''} sur {played}
        </p>
        {syncNote && <p className="m-0 mt-1 text-xs font-bold text-slate-500 dark:text-slate-400">{syncNote}</p>}

        {/* Pièces bonus : 1 par bonne réponse une fois toutes les quêtes du jour finies (fondateur 2026-12-22) */}
        {gameBonus > 0 ? (
          <div className="khe-pop mt-4 w-full max-w-sm rounded-2xl border border-amber-300 bg-amber-50 p-3 dark:border-amber-400/40 dark:bg-amber-400/10" style={{ animationDelay: '.5s' }}>
            <p className="m-0 text-lg font-black text-amber-800 dark:text-amber-200">+{formatKonanCoins(gameBonus)} bonus</p>
            <p className="m-0 mt-0.5 text-[12.5px] font-semibold text-amber-900/80 dark:text-amber-100/80">
              1 pièce par bonne réponse, tes quêtes du jour sont finies.
              {view.bonus && view.bonus.today + (pend.bonus || 0) >= view.bonus.max ? ` Bonus du jour au maximum (${view.bonus.max}).` : ''}
            </p>
          </div>
        ) : view.bonus?.active && view.bonus.today >= view.bonus.max ? (
          <p className="m-0 mt-3 max-w-sm text-[13px] font-semibold text-slate-600 dark:text-slate-300">
            Tu as gagné tout le bonus du jour ({view.bonus.max} pièces). Reviens demain pour de nouvelles quêtes !
          </p>
        ) : !questsAllDone() ? (
          <p className="m-0 mt-3 max-w-sm text-[13px] font-semibold text-slate-600 dark:text-slate-300">
            Finis toutes tes quêtes du jour : ensuite, chaque bonne réponse te rapporte 1 pièce de plus.
          </p>
        ) : null}

        {newLantern && (
          <div className="khe-pop mt-4 flex w-full max-w-sm items-center gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-3 text-left dark:border-amber-400/40 dark:bg-amber-400/10" style={{ animationDelay: '.7s' }}>
            <Lantern lit size={30} />
            <p className="m-0 text-sm font-bold text-amber-900 dark:text-amber-100">
              Lanterne du jour allumée ! {view.lanterns.length}/{view.lanternsForFrame} sur le chemin.
            </p>
          </div>
        )}

        <div className="mt-4 w-full max-w-sm space-y-2 text-left">
          {view.quests.filter((q) => !q.claimed).map((q) => {
            const p = questProgress(q.id, q.progress, q.target);
            return (
              <div key={q.id} className="rounded-2xl border border-slate-200 bg-white/90 p-3 dark:border-white/10 dark:bg-white/5">
                <div className="flex items-center justify-between gap-2 text-[13px] font-bold text-slate-700 dark:text-slate-200">
                  <span className="min-w-0 truncate">{QUEST_LABELS[q.id] || q.id}</span>
                  {p >= q.target
                    ? <span className="shrink-0 rounded-full bg-amber-400 px-2 py-0.5 text-[11px] font-black uppercase text-slate-950">À réclamer</span>
                    : <span className="shrink-0 tabular-nums">{p}/{q.target}</span>}
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                  <div className={`h-full rounded-full transition-all duration-700 ${p >= q.target ? 'bg-amber-400' : 'bg-blue-500'}`} style={{ width: `${(p / q.target) * 100}%` }} />
                </div>
              </div>
            );
          })}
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

      <div ref={contentRef} className={`mt-5 flex-1 ${calcShown ? 'pl-9' : ''} ${showResult ? 'pb-72' : ''}`}>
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
                disabled={phase !== 'question' || off}
                onClick={() => choose(i)}
                className={`flex w-full items-center gap-3 rounded-2xl border-2 px-4 py-3.5 text-left text-[15px] font-semibold transition-colors active:translate-y-[2px] disabled:active:translate-y-0 cursor-pointer disabled:cursor-default ${cls}`}
              >
                <span className="min-w-0 flex-1"><MathRenderer text={opt} /></span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bandeau de correction (en bas, comme une vraie partie) */}
      {showResult && (
        <div className={`khe-slide-up fixed inset-x-0 bottom-0 z-30 mx-auto max-h-[70dvh] max-w-xl overflow-y-auto rounded-t-3xl px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5 shadow-[0_-8px_30px_rgba(15,23,42,0.12)] ${feedback!.correct ? 'bg-emerald-100 dark:bg-emerald-950' : 'bg-rose-100 dark:bg-rose-950'}`}>
          <div className="flex items-center justify-between gap-3">
            <p className={`m-0 text-xl font-black ${feedback!.correct ? 'text-emerald-800 dark:text-emerald-200' : 'text-rose-800 dark:text-rose-200'}`}>
              {feedback!.correct ? (combo >= 3 ? 'Incroyable !' : 'Bien joué !') : retryUsedWrong ? 'Toujours pas…' : 'Pas tout à fait…'}
            </p>
            {(feedback!.bonus || 0) > 0 && (
              <span className="khe-pop inline-flex shrink-0 items-center gap-1 rounded-full border-2 border-amber-300 bg-white px-3 py-1 text-[15px] font-black text-amber-700 dark:border-amber-400/40 dark:bg-amber-400/15 dark:text-amber-200" style={{ animationDelay: '.15s' }}>
                +{feedback!.bonus} pièce{(feedback!.bonus || 0) > 1 ? 's' : ''}
              </span>
            )}
            {feedback!.heartLost && (
              <span className="khe-pop inline-flex shrink-0 items-center gap-1.5 rounded-full border-2 border-rose-300 bg-white px-3 py-1 text-[15px] font-black text-rose-600 dark:border-rose-400/40 dark:bg-rose-500/15 dark:text-rose-200" style={{ animationDelay: '.15s' }}>
                <BigHeart full size={20} /> −1 vie
              </span>
            )}
          </div>
          {feedback!.progressed.length > 0 && (
            <p className="m-0 mt-1 text-sm font-bold text-emerald-800 dark:text-emerald-200">
              {feedback!.progressed.map((id) => {
                const q = view.quests.find((x) => x.id === id);
                return q ? `${QUEST_SHORT[id] || id} ${questProgress(q.id, q.progress, q.target)}/${q.target}` : null;
              }).filter(Boolean).join(' · ')}
            </p>
          )}
          {feedback!.heartLost && (
            <p className="m-0 mt-1 text-[13px] font-bold text-rose-800/80 dark:text-rose-200/80">
              {hearts > 0 ? `Il te reste ${hearts} vie${hearts > 1 ? 's' : ''}.` : 'C’était ta dernière vie.'}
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
              Tu peux retenter la question avec une 2e chance (il t’en reste {chances}). Réussie, elle compte +1 sur ta quête.
            </p>
          )}
          {syncNote && <p className="m-0 mt-2 text-xs font-bold text-slate-600 dark:text-slate-300">{syncNote}</p>}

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
