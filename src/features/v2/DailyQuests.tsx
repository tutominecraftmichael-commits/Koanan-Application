import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CalendarPlus, Check, RotateCcw } from 'lucide-react';
import { REVISION_SIZE } from '../../lib/curriculum/dailyRevision';
import { useRevisionCount } from './useRevisionCount';
import type { BurnoutPlan, ClassSlot, Subject } from '../../types';
import { RHYTHM_EVENT } from '../../lib/burnout/dailyRule';
import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import type { SubjectGlyph as Glyph } from '../../lib/curriculum/mastery';
import {
  claimImportReward,
  getDailyQuests,
  importQuestPaid,
  markQuestsSeen,
  QUEST_EVENT,
  questProgress,
  readQuestsSeen,
  targetClassDay,
  tomorrowPlanMode,
  tonightWorkMinutes,
  type QuestProgress,
} from '../../lib/dailyQuests';
import { getStudyMinutes } from '../../lib/studyChrono';
import { eveningPhase, requestEvening } from '../../lib/eveningProgramme';
import { localYmd } from '../../lib/curriculum/reviewMemory';
import { CANDLE_EVENT } from '../../lib/candle';
import { HOMEWORK_EVENT, homeworkPhrase, whenLabel } from '../../lib/homework';
import { soundFX } from '../../lib/audioEffects';
import { SubjectGlyph } from './SubjectGlyph';
import { useSubjectCards } from './useSubjectCards';

/**
 * Programme du jour (ex-« Quêtes du jour ») : « Fais N mini-leçons de <matière> » ou « Prépare ton devoir », une barre
 * par ligne qui avance à chaque mini-leçon terminée. Carte sur l'accueil, et bilan après chaque leçon.
 * KONAN sérieux (fondateur, 2026-12-12) : plus de coffres ni de raretés ; une ligne finie est simplement cochée.
 */

interface TimetableProps {
  userId: string;
  grade: CurriculumGradeLevel | null;
  subjects: Subject[];
  classSlots: ClassSlot[];
  /** Rythme validé à l'accueil : le programme du soir tient dans le créneau (et le rattrapage) */
  rhythmPlan?: BurnoutPlan;
}

const play = (fn: () => void) => { try { fn(); } catch { /* son indisponible */ } };

/** Quêtes du jour et leur progression (recalculée quand l'élève revient ou finit une mini-leçon). */
function useQuestProgress({ userId, grade, subjects, classSlots, rhythmPlan }: TimetableProps): QuestProgress[] | null {
  const { cards } = useSubjectCards(userId, grade);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const refresh = () => setTick((n) => n + 1);
    window.addEventListener(CANDLE_EVENT, refresh);
    window.addEventListener(QUEST_EVENT, refresh);
    window.addEventListener(HOMEWORK_EVENT, refresh); // devoir noté : sa quête arrive tout de suite
    window.addEventListener(RHYTHM_EVENT, refresh); // rattrapage : mini-leçons en plus ce soir
    document.addEventListener('visibilitychange', refresh);
    const every = window.setInterval(refresh, 30_000); // passage à minuit
    return () => {
      window.removeEventListener(CANDLE_EVENT, refresh);
      window.removeEventListener(QUEST_EVENT, refresh);
      window.removeEventListener(HOMEWORK_EVENT, refresh);
      window.removeEventListener(RHYTHM_EVENT, refresh);
      document.removeEventListener('visibilitychange', refresh);
      window.clearInterval(every);
    };
  }, []);
  const progress = useMemo(() => {
    if (!cards) return null;
    const day = getDailyQuests(userId, cards, { subjects, classSlots, grade, rhythm: rhythmPlan });
    return day ? questProgress(userId, day) : [];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cards, userId, subjects, classSlots, grade, rhythmPlan, tick]);
  // Emploi du temps importé : le serveur verse les 20 pièces (une seule fois)
  const hasTimetable = classSlots.length >= 3;
  useEffect(() => {
    if (hasTimetable) void claimImportReward(userId);
  }, [userId, hasTimetable]);
  return progress;
}

/** « Tu as cours demain », « Matière peu travaillée », « Devoir jeudi ». */
function reasonText(quest: QuestProgress): string {
  if (quest.reason === 'devoir' && quest.homework) {
    const when = whenLabel(quest.homework.date);
    const kind = quest.homework.kind === 'interro' ? 'Interro' : quest.homework.kind === 'examen' ? 'Examen' : 'Devoir';
    return `${kind} ${when.toLowerCase()}`;
  }
  if (quest.reason === 'cours') return targetClassDay(localYmd()) === 0 && new Date().getDay() !== 0 ? 'Tu as cours lundi' : 'Tu as cours demain';
  return 'Matière peu travaillée';
}

/** Titre de la quête : « Fais 5 mini-leçons de Maths » ou « Prépare ton devoir de Maths ». */
function questTitle(quest: QuestProgress): string {
  if (quest.reason === 'devoir' && quest.homework) {
    const phrase = homeworkPhrase({ kind: quest.homework.kind }, quest.title);
    return `Prépare ${phrase}`;
  }
  return `Fais ${quest.target} mini-leçon${quest.target > 1 ? 's' : ''} de ${quest.title}`;
}

/** Une ligne du programme : matière, barre, mini-leçons faites, coche. `from` : nombre déjà montré (la barre part de là). */
const QuestRow: React.FC<{ quest: QuestProgress; from?: number; animate?: boolean; /** Toucher la ligne ouvre la matière, ou la page du devoir */ onOpen?: (quest: QuestProgress) => void; showReason?: boolean }> = ({ quest, from, animate, onOpen, showReason }) => {
  const start = animate && from !== undefined ? Math.min(from, quest.done) : quest.done;
  const [shown, setShown] = useState(start);
  const [popped, setPopped] = useState(false);
  useEffect(() => {
    if (!animate || start === quest.done) { setShown(quest.done); return; }
    // La barre file de l'ancien au nouveau (1,2 s), le compteur avance avec elle
    const t0 = performance.now() + 450;
    let raf = 0;
    const step = (now: number) => {
      const k = Math.max(0, Math.min(1, (now - t0) / 1200));
      const eased = 1 - Math.pow(1 - k, 3);
      setShown(Math.round(start + (quest.done - start) * eased));
      if (k < 1) raf = requestAnimationFrame(step);
      else if (quest.completed) { setPopped(true); play(() => soundFX.playCheckmarkPop()); }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [animate, start, quest.done, quest.completed]);
  const percent = Math.min(100, Math.round((100 * shown) / quest.target));
  const doneNow = animate ? popped || (quest.completed && start >= quest.target) : quest.completed;
  const isHomework = quest.reason === 'devoir' && Boolean(quest.homework);
  const open = onOpen ? () => { play(() => soundFX.playClick()); onOpen(quest); } : undefined;

  return (
    <li className="flex items-center gap-3 py-3">
      {open ? (
        <button type="button" onClick={open} aria-label={`Commencer ${quest.title}`} className="shrink-0 cursor-pointer">
          <SubjectGlyph glyph={quest.glyph as Glyph} color={quest.color} size="md" />
        </button>
      ) : <SubjectGlyph glyph={quest.glyph as Glyph} color={quest.color} size="md" />}
      <div className="min-w-0 flex-1">
        <p className="text-[14.5px] font-extrabold leading-tight text-slate-900 dark:text-white">
          {open ? (
            <button type="button" onClick={open} className="text-left cursor-pointer hover:underline">{questTitle(quest)}</button>
          ) : questTitle(quest)}
        </p>
        {/* Quête d'un devoir : sa date et ses mini-leçons toujours visibles (accueil compris) */}
        {(showReason || isHomework) && (
          <p className={`mt-0.5 text-[11.5px] font-bold ${isHomework ? 'text-orange-600 dark:text-orange-400' : 'text-slate-500 dark:text-slate-400'}`}>
            {reasonText(quest)}{isHomework && ` · ${quest.target} mini-leçons`}
            {open && !quest.completed && <> · <button type="button" onClick={open} className="font-extrabold text-sky-700 dark:text-sky-300 cursor-pointer">{isHomework ? 'Réviser' : 'Commencer'} ›</button></>}
          </p>
        )}
        <div className="mt-1.5 flex items-center gap-2">
          <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800" role="progressbar" aria-valuemin={0} aria-valuemax={quest.target} aria-valuenow={shown}>
            {shown > 0 && <div className="absolute inset-y-0 left-0 rounded-full bg-blue-600 dark:bg-blue-500" style={{ width: `${percent}%` }} />}
          </div>
          <span className="min-w-[36px] shrink-0 whitespace-nowrap text-right text-[13px] font-semibold tabular-nums text-slate-600 dark:text-slate-400">
            {shown} / {quest.target}
          </span>
        </div>
      </div>
      <span
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${doneNow ? 'bg-emerald-600 text-white dark:bg-emerald-500' : 'border-2 border-slate-300 dark:border-slate-700'}`}
        aria-label={doneNow ? 'Terminé' : 'À faire'}
      >
        {doneNow && <Check className="h-4 w-4" strokeWidth={3} />}
      </span>
    </li>
  );
};

/** Le programme du jour seul (EDT : « Ce soir, prépare demain »), chaque ligne ouvre sa matière. */
export const DailyQuestsList: React.FC<TimetableProps & { onOpenQuest?: (quest: QuestProgress) => void }> = ({ onOpenQuest, ...props }) => {
  const quests = useQuestProgress(props);
  if (!quests) return <div className="h-40 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800/60" aria-hidden="true" />;
  if (!quests.length) return null;
  return (
    <ul className="divide-y divide-slate-100 dark:divide-slate-800">
      {quests.map((q) => <QuestRow key={q.id} quest={q} onOpen={onOpenQuest} showReason />)}
    </ul>
  );
};

/**
 * Temps de vrai travail ce soir (chrono : seulement pendant les leçons et entraînements, écran touché).
 * Leçons finies avant la fin du temps : bouton « S'entraîner » (option A, pas de nouvelle leçon).
 */
const EveningTime: React.FC<{ minutes: number; goal: number; phase: ReturnType<typeof eveningPhase> }> = ({ minutes, goal, phase }) => {
  const shown = Math.min(minutes, goal);
  const left = Math.max(0, goal - minutes);
  return (
    <div className="border-t border-slate-100 py-3 dark:border-slate-800">
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-[13.5px] font-semibold text-slate-800 dark:text-slate-200">Travail ce soir</p>
        <span className="text-[13px] font-semibold tabular-nums text-slate-600 dark:text-slate-400">{shown} / {goal} min</span>
      </div>
      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800" role="progressbar" aria-valuemin={0} aria-valuemax={goal} aria-valuenow={shown} aria-label="Minutes de travail ce soir">
        {shown > 0 && <div className={`h-full rounded-full ${phase === 'finished' ? 'bg-emerald-600 dark:bg-emerald-500' : 'bg-blue-600 dark:bg-blue-500'}`} style={{ width: `${Math.round((100 * shown) / goal)}%` }} />}
      </div>
      {phase === 'practice' && (
        <>
          <p className="mt-2 text-[12.5px] leading-snug text-slate-600 dark:text-slate-400">
            Mini-leçons faites. Il reste {left} min : révise ce que tu as déjà vu, tes erreurs d’abord (pas de nouvelle leçon ce soir).
          </p>
          <button
            type="button"
            onClick={() => { play(() => soundFX.playClick()); requestEvening({ kind: 'practice' }); }}
            className="mt-2 h-11 w-full rounded-lg bg-blue-600 text-[14.5px] font-semibold text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer"
          >
            Réviser · encore {left} min
          </button>
        </>
      )}
      {phase === 'finished' && (
        <p className="mt-2 text-[12.5px] font-medium text-emerald-700 dark:text-emerald-400">Soirée de travail terminée. Repose-toi, la suite demain.</p>
      )}
      {phase === 'lessons' && minutes >= goal && (
        <p className="mt-2 text-[12.5px] text-slate-600 dark:text-slate-400">Ton temps de ce soir est fait. Termine la mini-leçon en cours puis repose-toi : le reste du programme peut attendre demain.</p>
      )}
    </div>
  );
};

/**
 * « Révisions » (fondateur, 2026-12-14) : les questions déjà vues qui arrivent à leur date (ratées : le lendemain ;
 * réussies : 1, 3, 7, 14, 30 jours plus tard). Rien si aucune n'est due. Même série que la tuile de Mes matières.
 */
const RevisionRow: React.FC<{ userId: string; grade: CurriculumGradeLevel | null; refreshKey: unknown }> = ({ userId, grade, refreshKey }) => {
  const { cards } = useSubjectCards(userId, grade);
  const subjectIds = useMemo(() => [...new Set((cards || []).map((c) => c.subjectId))], [cards]);
  const count = useRevisionCount(userId, grade, subjectIds, refreshKey);
  if (!count) return null;
  return (
    <button
      type="button"
      onClick={() => { play(() => soundFX.playClick()); requestEvening({ kind: 'practice' }); }}
      className="flex w-full items-center gap-3 border-t border-slate-100 py-3 text-left dark:border-slate-800 cursor-pointer"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300" aria-hidden="true">
        <RotateCcw className="h-5 w-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[14.5px] font-semibold text-slate-900 dark:text-white">Révisions : {Math.min(count, REVISION_SIZE)} question{Math.min(count, REVISION_SIZE) > 1 ? 's' : ''}</span>
        <span className="block text-[12.5px] text-slate-600 dark:text-slate-400">Déjà vues, à revoir aujourd’hui pour ne pas les oublier</span>
      </span>
      <span className="shrink-0 rounded-full bg-blue-600 px-3.5 py-1.5 text-[13px] font-bold" style={{ color: '#FFFFFF' }}>Réviser</span>
    </button>
  );
};

/** « Pour demain », ou « Pour lundi » le vendredi et le samedi. */
function tomorrowTitle(today: string = localYmd()): string {
  return targetClassDay(today) === 0 && new Date().getDay() !== 0 ? 'Pour lundi' : 'Pour demain';
}

/** Carte « Programme du jour » de l'accueil (« Pour demain » quand l'interrupteur est allumé). */
export const DailyQuestsCard: React.FC<TimetableProps & {
  onImportSchedule?: () => void;
  /** Ligne d'un devoir : ouvre la page du devoir */
  onOpenHomework?: (subjectKey: string, homeworkId: string) => void;
  /** « Pour demain » : toucher une ligne ouvre directement la mini-leçon à revoir (ou la page du devoir) */
  onOpenQuest?: (quest: QuestProgress) => void;
}> = (props) => {
  const quests = useQuestProgress(props);
  if (!quests || !quests.length) return null;
  const { onOpenHomework } = props;
  const openHomework = onOpenHomework ? (q: QuestProgress) => { if (q.homework) onOpenHomework(q.subjectKey, q.homework.id); } : undefined;
  const noTimetable = props.classSlots.length < 3 && !importQuestPaid(props.userId);
  const done = quests.filter((q) => q.completed).length;
  // Soirée en minutes réelles (2026-12-13) : temps de travail du créneau, et entraînement quand les leçons sont faites
  const goal = tonightWorkMinutes(props.userId, props.rhythmPlan);
  const minutes = goal ? getStudyMinutes(props.userId).today : 0;
  const phase = eveningPhase(quests, goal, minutes);
  const tomorrow = tomorrowPlanMode();
  const started = quests.some((q) => q.done > 0);
  return (
    <section className="k-card px-5 pt-4 pb-3" aria-label={tomorrow ? tomorrowTitle() : 'Programme du jour'}>
      {tomorrow ? (
        <>
          <h2 className="font-display text-[18px] font-black text-slate-900 dark:text-white">{tomorrowTitle()}</h2>
          <p className="mt-0.5 text-[13px] leading-snug text-slate-600 dark:text-slate-400">Revois ce que tu as fait en classe.</p>
        </>
      ) : (
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-[18px] font-black text-slate-900 dark:text-white">Programme du jour</h2>
          <span className="text-[12.5px] font-semibold tabular-nums text-slate-600 dark:text-slate-400">{done} / {quests.length} fait{done > 1 ? 's' : ''}</span>
        </div>
      )}
      <ul className="divide-y divide-slate-100 dark:divide-slate-800">
        {quests.map((q) => <QuestRow key={q.id} quest={q} onOpen={tomorrow ? props.onOpenQuest : q.homework ? openHomework : undefined} showReason={tomorrow && Boolean(props.onOpenQuest)} />)}
      </ul>
      {/* Une mini-leçon suffit : la journée est réussie (bougie allumée), le reste est en mode libre */}
      {tomorrow && started && (
        <p className="border-t border-slate-100 py-2.5 text-[13px] font-semibold text-emerald-700 dark:border-slate-800 dark:text-emerald-400">
          {done === quests.length ? `Prêt ${tomorrowTitle().toLowerCase()}. Tu peux t’arrêter là, ou avancer où tu veux.` : 'Journée réussie : ta bougie est allumée.'}
        </p>
      )}
      {phase !== 'practice' && <RevisionRow userId={props.userId} grade={props.grade} refreshKey={quests} />}
      {goal && <EveningTime minutes={minutes} goal={goal} phase={phase} />}
      {noTimetable && props.onImportSchedule && (
        <button
          type="button"
          onClick={() => { play(() => soundFX.playClick()); props.onImportSchedule?.(); }}
          className="mb-1 flex w-full items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-left hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/60 dark:hover:bg-slate-800 cursor-pointer"
        >
          <CalendarPlus className="h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400" />
          <span className="min-w-0 flex-1 text-[13px] font-semibold text-slate-700 dark:text-slate-200">
            Importe ton emploi du temps : ton programme suivra tes cours de demain
          </span>
        </button>
      )}
    </section>
  );
};

/**
 * Bilan « Programme du jour » après une leçon : les barres filent de ce que l'élève avait déjà vu jusqu'à
 * maintenant. Ne s'affiche que si une ligne a avancé ; sinon il se ferme tout de suite.
 */
export const DailyQuestsRecap: React.FC<TimetableProps & { onClose: () => void }> = ({ onClose, ...props }) => {
  const quests = useQuestProgress(props);
  // Ce qui était déjà montré, lu une seule fois à l'ouverture
  const seenRef = useRef<Record<string, number> | null>(null);
  if (seenRef.current === null) seenRef.current = readQuestsSeen(props.userId);
  const seen = seenRef.current;
  const advanced = quests ? quests.some((q) => q.done > (seen[q.id] || 0)) : null;
  const closedRef = useRef(false);

  useEffect(() => {
    if (advanced === false && !closedRef.current) { closedRef.current = true; onClose(); }
  }, [advanced, onClose]);

  const done = quests ? quests.filter((q) => q.completed).length : 0;
  const allNew = quests ? done === quests.length && quests.some((q) => (seen[q.id] || 0) < q.target) : false;
  const newDone = quests ? quests.some((q) => q.completed && (seen[q.id] || 0) < q.target) : false;
  const tomorrow = tomorrowPlanMode();

  if (!quests || !advanced) return null;

  const close = () => {
    play(() => soundFX.playClick());
    markQuestsSeen(props.userId, quests);
    if (!closedRef.current) { closedRef.current = true; onClose(); }
  };

  return (
    <div className="fixed inset-0 z-[110] flex flex-col bg-white dark:bg-slate-950" role="dialog" aria-modal="true" aria-label={tomorrow ? tomorrowTitle() : 'Programme du jour'}>
      <div className="mx-auto flex w-full max-w-xl flex-1 flex-col overflow-y-auto px-5 pt-[max(2rem,env(safe-area-inset-top))]">
        <h1 className="text-[24px] font-bold tracking-tight text-slate-900 dark:text-white">{tomorrow ? tomorrowTitle() : 'Programme du jour'}</h1>
        <p className="mt-1 text-[14px] text-slate-600 dark:text-slate-400">
          {tomorrow
            ? allNew ? `Prêt ${tomorrowTitle().toLowerCase()}. Bravo, tu as fait ce qu’il fallait.` : newDone ? `Une matière est prête ${tomorrowTitle().toLowerCase()}.` : 'Journée réussie : ta bougie est allumée.'
            : allNew ? 'Programme du jour terminé. Tu as fait ce qu’il fallait pour aujourd’hui.' : newDone ? 'Une ligne de ton programme est terminée.' : 'Ton programme avance.'}
        </p>
        <ul className="mt-5 divide-y divide-slate-100 rounded-xl border border-slate-200 px-4 dark:divide-slate-800 dark:border-slate-800">
          {quests.map((q) => <QuestRow key={q.id} quest={q} from={seen[q.id] || 0} animate />)}
        </ul>
      </div>
      <div className="mx-auto w-full max-w-xl px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3">
        <button
          type="button"
          onClick={close}
          className="w-full rounded-lg bg-blue-600 py-3.5 text-[15px] font-semibold text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer"
        >
          Continuer
        </button>
      </div>
    </div>
  );
};
