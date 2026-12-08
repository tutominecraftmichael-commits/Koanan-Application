import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CalendarPlus, Check, Lock } from 'lucide-react';
import type { ClassSlot, Subject } from '../../types';
import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import type { SubjectGlyph as Glyph } from '../../lib/curriculum/mastery';
import {
  claimQuestRewards,
  getDailyQuests,
  importQuestPaid,
  markQuestsSeen,
  QUEST_EVENT,
  questProgress,
  readQuestsSeen,
  QUEST_REWARD_GOLD,
  type QuestProgress,
} from '../../lib/dailyQuests';
import { CANDLE_EVENT } from '../../lib/candle';
import { soundFX } from '../../lib/audioEffects';
import { GoldCoinIcon } from '../gamification/GoldCoin';
import { SubjectGlyph } from './SubjectGlyph';
import { useSubjectCards } from './useSubjectCards';

/**
 * Quêtes du jour (fondateur, 2026-12-08, comme Duolingo) : 3 quêtes « Fais X min de <matière> », une barre
 * par quête qui avance toute seule avec les minutes de travail réel. Carte sur l'accueil, et écran
 * « Quêtes du jour » montré après chaque leçon quand une quête a avancé.
 */

interface TimetableProps {
  userId: string;
  grade: CurriculumGradeLevel | null;
  subjects: Subject[];
  classSlots: ClassSlot[];
}

const play = (fn: () => void) => { try { fn(); } catch { /* son indisponible */ } };

/** Quêtes du jour et leur progression (recalculée quand l'élève revient ou finit une mini-leçon). */
function useQuestProgress({ userId, grade, subjects, classSlots }: TimetableProps): QuestProgress[] | null {
  const { cards } = useSubjectCards(userId, grade);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const refresh = () => setTick((n) => n + 1);
    window.addEventListener(CANDLE_EVENT, refresh);
    window.addEventListener(QUEST_EVENT, refresh);
    document.addEventListener('visibilitychange', refresh);
    const every = window.setInterval(refresh, 30_000); // passage à minuit, pièces à réclamer de nouveau
    return () => {
      window.removeEventListener(CANDLE_EVENT, refresh);
      window.removeEventListener(QUEST_EVENT, refresh);
      document.removeEventListener('visibilitychange', refresh);
      window.clearInterval(every);
    };
  }, []);
  const progress = useMemo(() => {
    if (!cards) return null;
    const day = getDailyQuests(userId, cards, { subjects, classSlots, grade });
    return day ? questProgress(userId, day) : [];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cards, userId, subjects, classSlots, grade, tick]);
  // Quête finie : le serveur vérifie les minutes et verse les 20 pièces (une seule fois)
  const hasTimetable = classSlots.length >= 3;
  useEffect(() => {
    if (progress && (progress.some((p) => p.completed) || hasTimetable)) void claimQuestRewards(userId, progress, { hasTimetable });
  }, [progress, userId, hasTimetable]);
  return progress;
}

/** Pièce + montant de la récompense d'une quête. */
const Reward: React.FC<{ done: boolean; pop?: boolean }> = ({ done, pop }) => (
  done ? (
    <span className="relative shrink-0">
      <span className={`flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white ${pop ? 'konan-quest-pop' : ''}`} aria-label="Quête terminée">
        <Check className="h-4 w-4" strokeWidth={3.5} />
      </span>
      {/* Quête finie sous les yeux de l'élève : « +20 » s'envole au-dessus de la coche */}
      {pop && (
        <span className="konan-quest-gain pointer-events-none absolute -top-5 right-0 flex items-center gap-0.5 whitespace-nowrap text-[13px] font-black text-amber-600 dark:text-amber-300" aria-hidden="true">
          <GoldCoinIcon size={15} />+{QUEST_REWARD_GOLD}
        </span>
      )}
    </span>
  ) : (
    <span className="flex shrink-0 items-center gap-1 text-[12px] font-extrabold tabular-nums text-amber-700 dark:text-amber-300">
      <GoldCoinIcon size={18} />+{QUEST_REWARD_GOLD}
    </span>
  )
);

/** Une quête : matière, barre et minutes. `fromMin` : minutes déjà montrées (la barre part de là). */
const QuestRow: React.FC<{ quest: QuestProgress; fromMin?: number; animate?: boolean }> = ({ quest, fromMin, animate }) => {
  const start = animate && fromMin !== undefined ? Math.min(fromMin, quest.doneMin) : quest.doneMin;
  const [shown, setShown] = useState(start);
  const [popped, setPopped] = useState(false);
  useEffect(() => {
    if (!animate || start === quest.doneMin) { setShown(quest.doneMin); return; }
    // La barre file de l'ancien au nouveau (1,2 s), les minutes comptent avec elle
    const t0 = performance.now() + 450;
    let raf = 0;
    const step = (now: number) => {
      const k = Math.max(0, Math.min(1, (now - t0) / 1200));
      const eased = 1 - Math.pow(1 - k, 3);
      setShown(Math.round(start + (quest.doneMin - start) * eased));
      if (k < 1) raf = requestAnimationFrame(step);
      else if (quest.completed) { setPopped(true); play(() => soundFX.playCheckmarkPop()); }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [animate, start, quest.doneMin, quest.completed]);
  const percent = Math.round((100 * shown) / quest.targetMin);
  const doneNow = animate ? popped || (quest.completed && start >= quest.targetMin) : quest.completed;

  return (
    <li className="flex items-center gap-3 py-3">
      <SubjectGlyph glyph={quest.glyph as Glyph} color={quest.color} size="md" />
      <div className="min-w-0 flex-1">
        <p className="text-[14.5px] font-extrabold leading-tight text-slate-900 dark:text-white">
          Fais {quest.targetMin} min de {quest.title}
        </p>
        <div className="mt-1.5 flex items-center gap-2">
          <div className="relative h-3.5 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800" role="progressbar" aria-valuemin={0} aria-valuemax={quest.targetMin} aria-valuenow={shown}>
            <div className="h-full rounded-full" style={{ width: `${percent}%`, backgroundColor: quest.color }}>
              <div className="mx-1.5 mt-[3px] h-[3px] rounded-full bg-white/35" />
            </div>
          </div>
          <span className="min-w-[68px] shrink-0 whitespace-nowrap text-right text-[12px] font-bold tabular-nums text-slate-500 dark:text-slate-400">
            {shown} / {quest.targetMin} min
          </span>
        </div>
      </div>
      <Reward done={doneNow} pop={animate && popped} />
    </li>
  );
};

/** Coffre du jour : s'ouvre quand les 3 quêtes sont finies (ouverture et contenu : étape 3). */
const ChestRow: React.FC<{ done: number; total: number }> = ({ done, total }) => {
  const open = total > 0 && done >= total;
  return (
    <div className={`mt-1 flex items-center gap-3 rounded-xl px-3 py-2.5 ${open ? 'bg-amber-50 dark:bg-amber-500/10' : 'bg-slate-50 dark:bg-slate-800/60'}`}>
      <ChestIcon open={open} />
      <p className="min-w-0 flex-1 text-[13px] font-bold text-slate-700 dark:text-slate-200">
        {open ? 'Coffre gagné ! Il s’ouvrira bientôt.' : `Finis les ${total} quêtes pour gagner le coffre du jour`}
      </p>
      {!open && <span className="text-[12px] font-extrabold tabular-nums text-slate-500 dark:text-slate-400">{done}/{total}</span>}
    </div>
  );
};

const ChestIcon: React.FC<{ open: boolean }> = ({ open }) => (
  <svg width="34" height="30" viewBox="0 0 34 30" aria-hidden="true" className={open ? 'konan-quest-pop' : ''}>
    <rect x="3" y="12" width="28" height="16" rx="3" fill={open ? '#F59E0B' : '#CBD5E1'} />
    <path d="M3 13c0-5 3-9 8-9h12c5 0 8 4 8 9v1H3z" fill={open ? '#FBBF24' : '#E2E8F0'} />
    <rect x="3" y="13" width="28" height="3" fill={open ? '#B45309' : '#94A3B8'} />
    <rect x="14" y="11" width="6" height="9" rx="1.5" fill={open ? '#FEF3C7' : '#F8FAFC'} stroke={open ? '#B45309' : '#94A3B8'} strokeWidth="1.2" />
    {!open && <Lock x="13.5" y="12.5" width="7" height="7" color="#64748B" strokeWidth={3} />}
  </svg>
);

/** Carte « Quêtes du jour » de l'accueil. */
export const DailyQuestsCard: React.FC<TimetableProps & { onImportSchedule?: () => void }> = (props) => {
  const quests = useQuestProgress(props);
  if (!quests || !quests.length) return null;
  const done = quests.filter((q) => q.completed).length;
  const noTimetable = props.classSlots.length < 3 && !importQuestPaid(props.userId);
  return (
    <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-4 pt-3.5 pb-3 dark:border-slate-800 dark:bg-slate-900" aria-label="Quêtes du jour">
      <div className="flex items-baseline justify-between">
        <h2 className="text-[16px] font-black text-slate-900 dark:text-white">Quêtes du jour</h2>
        <span className="text-[12px] font-bold text-slate-500 dark:text-slate-400">Nouvelles chaque jour</span>
      </div>
      <ul className="divide-y divide-slate-100 dark:divide-slate-800">
        {quests.map((q) => <QuestRow key={q.id} quest={q} />)}
      </ul>
      {noTimetable && props.onImportSchedule && (
        <button
          type="button"
          onClick={() => { play(() => soundFX.playClick()); props.onImportSchedule?.(); }}
          className="mb-2 flex w-full items-center gap-3 rounded-xl border-2 border-dashed border-sky-300 px-3 py-2.5 text-left dark:border-sky-700 cursor-pointer"
        >
          <CalendarPlus className="h-5 w-5 shrink-0 text-sky-700 dark:text-sky-300" />
          <span className="min-w-0 flex-1 text-[13px] font-bold text-slate-700 dark:text-slate-200">
            Importe ton emploi du temps : tes quêtes suivront tes cours de demain
          </span>
          <span className="flex shrink-0 items-center gap-1 text-[12px] font-extrabold text-amber-700 dark:text-amber-300"><GoldCoinIcon size={18} />+{QUEST_REWARD_GOLD}</span>
        </button>
      )}
      <ChestRow done={done} total={quests.length} />
    </section>
  );
};

/**
 * Écran « Quêtes du jour » après une leçon : les barres filent de ce que l'élève avait déjà vu jusqu'à
 * maintenant. Ne s'affiche que si une quête a avancé ; sinon il se ferme tout de suite.
 */
export const DailyQuestsRecap: React.FC<TimetableProps & { onClose: () => void }> = ({ onClose, ...props }) => {
  const quests = useQuestProgress(props);
  // Ce qui était déjà montré, lu une seule fois à l'ouverture
  const seenRef = useRef<Record<string, number> | null>(null);
  if (seenRef.current === null) seenRef.current = readQuestsSeen(props.userId);
  const seen = seenRef.current;
  const advanced = quests ? quests.some((q) => q.doneMin > (seen[q.id] || 0)) : null;
  const closedRef = useRef(false);

  useEffect(() => {
    if (advanced === false && !closedRef.current) { closedRef.current = true; onClose(); }
  }, [advanced, onClose]);

  const done = quests ? quests.filter((q) => q.completed).length : 0;
  const allNew = quests ? done === quests.length && quests.some((q) => (seen[q.id] || 0) < q.targetMin) : false;
  useEffect(() => {
    if (!allNew) return;
    const t = window.setTimeout(() => play(() => soundFX.playSuccessChime()), 1800);
    return () => window.clearTimeout(t);
  }, [allNew]);

  if (!quests || !advanced) return null;

  const close = () => {
    play(() => soundFX.playClick());
    markQuestsSeen(props.userId, quests);
    if (!closedRef.current) { closedRef.current = true; onClose(); }
  };

  return (
    <div className="fixed inset-0 z-[110] flex flex-col bg-white dark:bg-slate-950" role="dialog" aria-modal="true" aria-label="Quêtes du jour">
      <div className="mx-auto flex w-full max-w-xl flex-1 flex-col overflow-y-auto px-5 pt-[max(2rem,env(safe-area-inset-top))]">
        <h1 className="text-center text-[26px] font-black tracking-tight text-slate-900 dark:text-white">Quêtes du jour</h1>
        <p className="mt-1 text-center text-[14px] font-semibold text-slate-500 dark:text-slate-400">
          {allNew ? 'Bravo ! Toutes tes quêtes du jour sont finies.' : 'Tes quêtes avancent. Continue comme ça !'}
        </p>
        <ul className="mt-5 divide-y divide-slate-100 rounded-2xl border border-slate-200 px-4 dark:divide-slate-800 dark:border-slate-800">
          {quests.map((q) => <QuestRow key={q.id} quest={q} fromMin={seen[q.id] || 0} animate />)}
        </ul>
        <div className="mt-3">
          <ChestRow done={done} total={quests.length} />
        </div>
        <p className="mt-4 text-center text-[12.5px] font-semibold text-slate-500 dark:text-slate-400">
          {QUEST_REWARD_GOLD} pièces par quête finie, et un coffre quand les {quests.length} sont faites.
        </p>
      </div>
      <div className="mx-auto w-full max-w-xl px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3">
        <button
          type="button"
          onClick={close}
          className="w-full rounded-2xl bg-sky-500 py-3.5 text-[15px] font-black uppercase tracking-wide text-white shadow-[0_4px_0_#0369a1] active:translate-y-[3px] active:shadow-[0_1px_0_#0369a1] cursor-pointer"
        >
          Continuer
        </button>
      </div>
    </div>
  );
};
