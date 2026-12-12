import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, BarChart3, Check, ChevronDown, ChevronRight, ClipboardList, Flag, Lock, MoreVertical, MapPin, RotateCcw, Unlock } from 'lucide-react';
import type { CurriculumGradeLevel, StemSubCategory } from '../../lib/curriculum/types';
import type { ChapterNode, PointNode, SubjectCardModel } from '../../lib/curriculum/mastery';
import { MathRenderer } from '../../components/common/MathRenderer';
import { consumeLessonJustCompleted, justCompletedIds } from '../../lib/curriculum/lessonCelebration';
import { TeacherPositionSheet } from './TeacherPositionSheet';
import { rememberLastSubject, useSubjectCards } from './useSubjectCards';
import { UnlockTestView } from './UnlockTestView';
import { HomeworkView } from './HomeworkView';
import { daysUntil, HOMEWORK_EVENT, HOMEWORK_KIND_LABEL, listHomework, requestOpenHomework, takeOpenHomework, whenLabel, type HomeworkItem, type MockMode } from '../../lib/homework';
import { applyUnlock, buildUnlockTest, type UnlockTest } from '../../lib/curriculum/unlockTest';
import { AllSubjectsStatsView, SubjectStatsView } from './StudyStats';
import { classDaysByCard } from '../../lib/dailyQuests';
import { buildErrorTraining, recordErrorTrainingAnswer, wrongEntries, type ErrorQuestion } from '../../lib/curriculum/errorTraining';
import type { ReviewEntry } from '../../lib/curriculum/reviewMemory';
import type { ClassSlot, Subject } from '../../types';

/** Test de déblocage réussi : XP et vérification par le serveur (App). */
export interface UnlockPassedArgs {
  subjectKey: string;
  chapterId: string;
  total: number;
  correct: number;
  seconds: number;
}

export interface LaunchLessonArgs {
  card: SubjectCardModel;
  volet: StemSubCategory;
  pointId: string;
}

interface Props {
  userId: string;
  grade: CurriculumGradeLevel | null;
  classLabel: string;
  /** Matière à ouvrir directement (depuis l'accueil). */
  openKey?: string | null;
  onOpenKeyConsumed?: () => void;
  onLaunchLesson: (args: LaunchLessonArgs) => void;
  onUnlockPassed?: (args: UnlockPassedArgs) => void;
  /** KONAN Plus : corriger la copie d'un devoir en photo. */
  onHomeworkPhoto?: () => void;
  /** Devoir blanc : série de 30 questions ou sujet complet de 2 h. */
  onHomeworkMock?: (args: { card: SubjectCardModel; hw: HomeworkItem; mode: MockMode }) => void;
  onToast?: (message: string) => void;
  /** XP gagnés par matière (statistiques). */
  xpBySubject?: Record<string, number>;
  /** Emploi du temps : les devoirs ne se notent que pour ses matières. */
  subjects?: Subject[];
  classSlots?: ClassSlot[];
}

/** Section « Matières » : une carte par matière, puis la carte détaillée de la matière choisie. */
export const MatieresV2: React.FC<Props> = ({ userId, grade, classLabel, openKey, onOpenKeyConsumed, onLaunchLesson, onUnlockPassed, onHomeworkPhoto, onHomeworkMock, onToast, xpBySubject, subjects, classSlots }) => {
  const { cards, failed, refresh } = useSubjectCards(userId, grade);
  // Matières de l'emploi du temps (null : pas d'emploi du temps → toutes)
  const timetableKeys = useMemo(() => {
    if (!cards || !subjects?.length || !classSlots?.length) return null;
    const keys = Object.keys(classDaysByCard(cards, subjects, classSlots, grade));
    return keys.length ? new Set(keys) : null;
  }, [cards, subjects, classSlots, grade]);
  // Retour d'une mini-leçon lancée depuis « Mes devoirs » : on rouvre ce devoir, sinon la carte de la matière
  const [homework, setHomework] = useState<{ key: string; id: string | null } | null>(() => {
    const id = openKey ? takeOpenHomework(openKey) : null;
    return openKey && id ? { key: openKey, id } : null;
  });
  const [selectedKey, setSelectedKey] = useState<string | null>(homework ? null : openKey || null);
  const [menuKey, setMenuKey] = useState<string | null>(null);
  // Statistiques : toutes les matières (« all ») ou une matière (sa clé)
  const [stats, setStats] = useState<string | null>(null);
  const [profSheetKey, setProfSheetKey] = useState<string | null>(null);
  const [unlock, setUnlock] = useState<{ card: SubjectCardModel; volet: StemSubCategory; test: UnlockTest } | null>(null);
  const unlockDone = useRef(false);
  const afterUnlock = useRef<(() => void) | null>(null);
  const upcoming = useUpcomingHomework(userId);

  // « Mes erreurs » : nombre de questions encore ratées, et l'entraînement en cours
  const [errorTick, setErrorTick] = useState(0);
  const [errorsBusy, setErrorsBusy] = useState(false);
  const [errorRun, setErrorRun] = useState<ErrorQuestion[] | null>(null);
  const subjectIds = useMemo(() => [...new Set((cards || []).map((c) => c.subjectId))], [cards]);
  const errorCount = useMemo(
    () => (grade && subjectIds.length ? wrongEntries(userId, grade, subjectIds).length : 0),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [userId, grade, subjectIds, errorTick],
  );
  const openErrors = async () => {
    if (!grade || !cards || errorsBusy) return;
    setErrorsBusy(true);
    const titleOf = (e: ReviewEntry) => (cards.find((c) => c.subjectId === e.subject && c.tracks.some((t) => t.volet === e.subCategory))
      || cards.find((c) => c.subjectId === e.subject))?.title || '';
    try {
      const run = await buildErrorTraining(userId, grade, subjectIds, titleOf);
      if (!run.length) onToast?.('Aucune erreur à revoir pour le moment. Tes questions ratées arriveront ici.');
      else setErrorRun(run);
    } catch {
      onToast?.('Connexion trop faible pour charger tes questions. Réessaie dans un instant.');
    } finally {
      setErrorsBusy(false);
    }
  };

  const startUnlock = (card: SubjectCardModel, volet: StemSubCategory, chapter: ChapterNode, onPassed?: () => void) => {
    if (!grade) return;
    const test = buildUnlockTest(userId, card.subjectId, grade, volet, chapter.id);
    if (!test) {
      onToast?.('Pas encore assez de questions pour ce test : termine le chapitre précédent ou réponds à « Où en est mon prof ? ».');
      return;
    }
    unlockDone.current = false;
    afterUnlock.current = onPassed || null;
    setUnlock({ card, volet, test });
  };

  useEffect(() => {
    if (openKey) {
      if (!homework || homework.key !== openKey) setSelectedKey(openKey);
      onOpenKeyConsumed?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openKey, onOpenKeyConsumed]);

  const selected = cards?.find((c) => c.key === selectedKey) || null;
  const averagePercent = cards && cards.length ? Math.round(cards.reduce((s, c) => s + c.percent, 0) / cards.length) : 0;
  const profCard = cards?.find((c) => c.key === profSheetKey) || null;
  const homeworkCard = homework ? cards?.find((c) => c.key === homework.key) || null : null;
  const statsCard = stats && stats !== 'all' ? cards?.find((c) => c.key === stats) || null : null;

  if (!grade) {
    return (
      <EmptyState
        title="Indique ta classe"
        text="KONAN a besoin de ta classe exacte (ex : Tle D, 1re A1) pour t'ouvrir les cours de ton programme. Change-la depuis ton profil."
      />
    );
  }
  if (failed) {
    return <EmptyState title="Connexion trop faible" text="Les cours n'ont pas pu être chargés. Vérifie ta connexion puis reviens ici." />;
  }
  if (!cards) return <ListSkeleton />;
  if (cards.length === 0) {
    return <EmptyState title="Cours en préparation" text="Les cours guidés de ta classe arrivent bientôt sur KONAN." />;
  }

  return (
    <div className="mx-auto w-full max-w-xl pb-28">
      {homeworkCard ? (
        <HomeworkView
          key={homeworkCard.key}
          userId={userId}
          grade={grade}
          card={homeworkCard}
          initialId={homework?.id}
          onBack={() => setHomework(null)}
          onLaunch={(volet, pointId, homeworkId) => {
            requestOpenHomework(homeworkCard.key, homeworkId); // on revient sur ce devoir après la mini-leçon
            rememberLastSubject(homeworkCard.key);
            onLaunchLesson({ card: homeworkCard, volet, pointId });
          }}
          onUnlock={(volet, chapter, onPassed) => startUnlock(homeworkCard, volet, chapter, onPassed)}
          onMock={onHomeworkMock ? (hw, mode) => onHomeworkMock({ card: homeworkCard, hw, mode }) : undefined}
          onPhoto={onHomeworkPhoto}
          onToast={onToast}
        />
      ) : statsCard ? (
        <SubjectStatsView userId={userId} card={statsCard} xp={xpBySubject?.[statsCard.key] || 0} onBack={() => setStats(null)} />
      ) : stats === 'all' ? (
        <AllSubjectsStatsView userId={userId} cards={timetableKeys ? cards.filter((c) => timetableKeys.has(c.key)) : cards} fromTimetable={!!timetableKeys} onBack={() => setStats(null)} onOpenSubject={(key) => setStats(key)} />
      ) : selected ? (
        <SubjectMap
          card={selected}
          onBack={() => setSelectedKey(null)}
          onAskProf={() => setProfSheetKey(selected.key)}
          onLaunch={(volet, point) => {
            rememberLastSubject(selected.key);
            onLaunchLesson({ card: selected, volet, pointId: point.id });
          }}
          onToast={onToast}
          onUnlockTest={(volet, chapter) => startUnlock(selected, volet, chapter)}
          onHomework={!timetableKeys || timetableKeys.has(selected.key) ? () => setHomework({ key: selected.key, id: null }) : undefined}
          onStats={() => setStats(selected.key)}
        />
      ) : (
        <>
          {/* Maquette « KONAN sérieux » : titre, deux raccourcis, puis la liste des matières */}
          <header className="mb-4 px-1">
            <h1 className="text-[22px] font-bold tracking-tight text-slate-900 dark:text-white">Mes matières</h1>
            {classLabel && <p className="mt-0.5 text-[13px] text-slate-600 dark:text-slate-400">Programme officiel · {classLabel}</p>}
          </header>

          <div className="mb-4 grid grid-cols-2 gap-2.5">
            {/* « Mes erreurs » : 15 questions ratées au hasard, toutes matières (fondateur, 2026-12-10) */}
            <button
              type="button"
              onClick={() => void openErrors()}
              disabled={errorsBusy}
              className="min-h-[64px] rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-left hover:bg-slate-50 disabled:opacity-60 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800 cursor-pointer"
            >
              <span className={`block text-[19px] font-bold tabular-nums ${errorCount > 0 ? 'text-red-700 dark:text-red-400' : 'text-slate-900 dark:text-white'}`}>
                {errorsBusy ? '…' : errorCount > 99 ? '99+' : errorCount}
              </span>
              <span className="mt-0.5 flex items-center gap-1.5 text-[13px] font-medium text-slate-800 dark:text-slate-200">
                <RotateCcw className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" /> Mes erreurs
              </span>
            </button>
            <button
              type="button"
              onClick={() => setStats('all')}
              className="min-h-[64px] rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-left hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800 cursor-pointer"
            >
              <span className="block text-[19px] font-bold tabular-nums text-slate-900 dark:text-white">{averagePercent} %</span>
              <span className="mt-0.5 flex items-center gap-1.5 text-[13px] font-medium text-slate-800 dark:text-slate-200">
                <BarChart3 className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" /> Statistiques
              </span>
            </button>
          </div>

          <ul className="divide-y divide-slate-100 overflow-visible rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
            {cards.map((card) => (
              <li key={card.key} className="relative flex items-stretch">
                <button
                  type="button"
                  onClick={() => setSelectedKey(card.key)}
                  className="min-w-0 flex-1 py-3.5 pl-4 text-left hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer first:rounded-tl-xl"
                >
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="truncate text-[15px] font-semibold text-slate-900 dark:text-white">{card.title}</span>
                    <span className="shrink-0 text-[13px] font-semibold tabular-nums text-blue-700 dark:text-blue-400">{card.percent} %</span>
                  </span>
                  <span className="mt-0.5 block truncate text-[13px] text-slate-600 dark:text-slate-400">
                    {card.next
                      ? <>Ch. {card.next.chapterNumber} · <MathRenderer text={card.next.chapterTitle} /></>
                      : card.started
                        ? card.positioned ? 'Programme parcouru · révise quand tu veux' : 'Un volet attend ta réponse'
                        : 'Ton prof en est à quel chapitre ? Réponds pour commencer'}
                  </span>
                  <ThinBar percent={card.percent} className="mt-2" />
                  {upcoming[card.key] && (
                    <span className="mt-2 inline-flex items-center gap-1 text-[12px] font-medium text-amber-800 dark:text-amber-300">
                      <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" /> {upcoming[card.key]}
                    </span>
                  )}
                </button>
                <div className="flex items-center pr-1.5">
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); setMenuKey(menuKey === card.key ? null : card.key); }}
                    aria-label={`Options ${card.title}`}
                    aria-expanded={menuKey === card.key}
                    className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <MoreVertical className="h-[18px] w-[18px]" />
                  </button>
                </div>
                {menuKey === card.key && (
                  <CardMenu
                    onClose={() => setMenuKey(null)}
                    onHomework={!timetableKeys || timetableKeys.has(card.key) ? () => { setMenuKey(null); setHomework({ key: card.key, id: null }); } : undefined}
                    onProf={() => { setMenuKey(null); setProfSheetKey(card.key); }}
                    onChapters={() => { setMenuKey(null); setSelectedKey(card.key); }}
                    onStats={() => { setMenuKey(null); setStats(card.key); }}
                  />
                )}
              </li>
            ))}
          </ul>
        </>
      )}

      {unlock && grade && (
        <UnlockTestView
          test={unlock.test}
          color={unlock.card.color}
          subjectKey={unlock.card.key}
          onPassed={({ correct, total, seconds }) => {
            if (unlockDone.current) return;
            unlockDone.current = true;
            applyUnlock(userId, unlock.card.subjectId, grade, unlock.volet, unlock.test.targetChapterId);
            onUnlockPassed?.({ subjectKey: unlock.card.key, chapterId: unlock.test.targetChapterId, total, correct, seconds });
            afterUnlock.current?.();
            afterUnlock.current = null;
          }}
          onClose={() => { setUnlock(null); refresh(); }}
        />
      )}

      {errorRun && (
        <UnlockTestView
          variant="errors"
          color="#B91C1C"
          test={{ targetChapterId: '', targetNumber: 0, targetTitle: 'Mes erreurs', covered: [], questions: errorRun.map((q) => q.exercise), passMark: Math.ceil(errorRun.length * 0.6) }}
          questionLabels={errorRun.map((q) => q.label)}
          onAnswer={(i, correct, picked) => { const q = errorRun[i]; if (q) recordErrorTrainingAnswer(userId, q, correct, picked); }}
          onClose={() => { setErrorRun(null); setErrorTick((n) => n + 1); refresh(); }}
        />
      )}

      {profCard && grade && (
        <TeacherPositionSheet
          userId={userId}
          grade={grade}
          card={profCard}
          onClose={() => setProfSheetKey(null)}
          onSaved={() => { setProfSheetKey(null); refresh(); }}
        />
      )}
    </div>
  );
};

/** Barre fine bleue, sans animation (KONAN sérieux). */
const ThinBar: React.FC<{ percent: number; className?: string }> = ({ percent, className = '' }) => (
  <span className={`block h-1 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800 ${className}`} aria-hidden="true">
    <span className="block h-full rounded-full bg-blue-700 dark:bg-blue-500" style={{ width: `${Math.max(0, Math.min(100, percent))}%` }} />
  </span>
);

const CardMenu: React.FC<{ onClose: () => void; /** Absent : matière hors de l'emploi du temps */ onHomework?: () => void; onProf: () => void; onChapters: () => void; onStats: () => void }> = ({ onClose, onHomework, onProf, onChapters, onStats }) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onDown = (e: MouseEvent | TouchEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) onClose(); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('touchstart', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('touchstart', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [onClose]);
  const item = 'flex w-full min-h-[44px] items-center gap-2.5 px-3.5 py-2.5 text-left text-[14px] font-medium text-slate-800 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer';
  return (
    <div ref={ref} role="menu" className="absolute right-2 top-[calc(100%-6px)] z-30 w-60 overflow-hidden rounded-lg border border-slate-200 bg-white py-1 shadow-lg dark:border-slate-700 dark:bg-slate-900">
      {onHomework && (
        <button type="button" role="menuitem" onClick={onHomework} className={item}>
          <ClipboardList className="h-4 w-4 text-slate-500" aria-hidden="true" />
          Mes devoirs
        </button>
      )}
      <button type="button" role="menuitem" onClick={onProf} className={item}>
        <MapPin className="h-4 w-4 text-slate-500" aria-hidden="true" />
        Où en est mon prof ?
      </button>
      <button type="button" role="menuitem" onClick={onChapters} className={item}>
        <Flag className="h-4 w-4 text-slate-500" aria-hidden="true" />
        Voir les chapitres
      </button>
      <button type="button" role="menuitem" onClick={onStats} className={item}>
        <BarChart3 className="h-4 w-4 text-slate-500" aria-hidden="true" />
        Statistiques
      </button>
    </div>
  );
};

/** Page d'une matière : maîtrise, volets, chapitres et la liste numérotée de leurs leçons. */
const SubjectMap: React.FC<{
  card: SubjectCardModel;
  onBack: () => void;
  onAskProf: () => void;
  onLaunch: (volet: StemSubCategory, point: PointNode) => void;
  onToast?: (message: string) => void;
  onUnlockTest: (volet: StemSubCategory, chapter: ChapterNode) => void;
  onHomework?: () => void;
  onStats: () => void;
}> = ({ card, onBack, onAskProf, onLaunch, onToast, onUnlockTest, onHomework, onStats }) => {
  const [trackIdx, setTrackIdx] = useState(() => Math.max(0, card.tracks.findIndex((t) => t.volet === card.next?.volet)));
  const track = card.tracks[Math.min(trackIdx, card.tracks.length - 1)];
  const defaultOpen = useMemo(() => track.chapters.find((c) => c.status === 'current')?.id || null, [track]);
  const [openChapter, setOpenChapter] = useState<string | null>(defaultOpen);
  const [lockedNote, setLockedNote] = useState<string | null>(null);
  useEffect(() => { setOpenChapter(defaultOpen); setLockedNote(null); }, [defaultOpen]);

  const toggleChapter = (c: ChapterNode) => {
    if (c.status === 'locked') {
      setLockedNote(lockedNote === c.id ? null : c.id);
      return;
    }
    setLockedNote(null);
    setOpenChapter(openChapter === c.id ? null : c.id);
  };

  const linkBtn = 'inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-2.5 text-[13px] font-semibold text-blue-700 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950/30 cursor-pointer';

  return (
    <div>
      <button type="button" onClick={onBack} className="mb-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-1 text-[14px] font-medium text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white cursor-pointer">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Mes matières
      </button>

      {/* En-tête de la matière */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-[20px] font-bold leading-snug text-slate-900 dark:text-white">{card.title}</h1>
            <p className="mt-0.5 text-[13px] text-slate-600 dark:text-slate-400">
              {card.chaptersDone} chapitre{card.chaptersDone > 1 ? 's' : ''} terminé{card.chaptersDone > 1 ? 's' : ''} sur {card.chaptersTotal}
            </p>
          </div>
          <p className="shrink-0 text-right">
            <span className="block text-[22px] font-bold leading-none tabular-nums text-slate-900 dark:text-white">{card.percent} %</span>
            <span className="mt-1 block text-[12px] text-slate-600 dark:text-slate-400">maîtrise</span>
          </p>
        </div>
        <ThinBar percent={card.percent} className="mt-3.5" />
        <div className="-mx-2.5 mt-2 flex flex-wrap">
          {onHomework && (
            <button type="button" onClick={onHomework} className={linkBtn}>
              <ClipboardList className="h-4 w-4" aria-hidden="true" /> Mes devoirs
            </button>
          )}
          <button type="button" onClick={onStats} className={linkBtn}>
            <BarChart3 className="h-4 w-4" aria-hidden="true" /> Statistiques
          </button>
          {track.positioned && (
            <button type="button" onClick={onAskProf} className={linkBtn}>
              <MapPin className="h-4 w-4" aria-hidden="true" /> Mon prof a avancé
            </button>
          )}
        </div>
      </section>

      {/* Volets (ex. Numérique / Géométrie) */}
      {card.tracks.length > 1 && (
        <div role="tablist" className="mt-3 grid grid-cols-2 gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-800/70">
          {card.tracks.map((t, i) => (
            <button
              key={t.volet}
              type="button"
              role="tab"
              aria-selected={i === trackIdx}
              onClick={() => setTrackIdx(i)}
              className={`min-h-[40px] rounded-md text-[13.5px] font-semibold transition-colors cursor-pointer ${
                i === trackIdx ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {t.name} <span className="font-medium tabular-nums text-slate-500 dark:text-slate-400">{t.percent} %</span>
            </button>
          ))}
        </div>
      )}

      {!track.positioned ? (
        <section className="mt-3 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-[16px] font-bold text-slate-900 dark:text-white">Ton prof en est à quel chapitre ?</h2>
          <p className="mt-1 text-[14px] leading-relaxed text-slate-700 dark:text-slate-300">
            KONAN ouvre les chapitres déjà vus en classe et te propose la bonne leçon.
          </p>
          <button type="button" onClick={onAskProf} className="mt-4 h-11 w-full rounded-lg bg-blue-700 text-[15px] font-semibold text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer">
            Répondre
          </button>
        </section>
      ) : (
        <ol className="mt-3 divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
          {track.chapters.map((c) => {
            const isOpen = openChapter === c.id;
            const locked = c.status === 'locked';
            return (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => toggleChapter(c)}
                  aria-expanded={!locked ? isOpen : undefined}
                  className="flex w-full items-center gap-3 px-4 py-3.5 text-left hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer"
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold tabular-nums ${
                      c.status === 'done'
                        ? 'bg-blue-700 text-white dark:bg-blue-600'
                        : c.status === 'current'
                          ? 'border-2 border-blue-700 text-blue-800 dark:border-blue-400 dark:text-blue-300'
                          : locked
                            ? 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-500'
                            : 'border border-slate-300 text-slate-700 dark:border-slate-600 dark:text-slate-200'
                    }`}
                  >
                    {c.status === 'done' ? <Check className="h-4 w-4" strokeWidth={2.5} aria-label="terminé" /> : locked ? <Lock className="h-3.5 w-3.5" aria-label="verrouillé" /> : c.number}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`block text-[14.5px] font-semibold leading-snug ${locked ? 'text-slate-500 dark:text-slate-500' : 'text-slate-900 dark:text-white'}`}>
                      <span className="font-medium text-slate-500 dark:text-slate-400">Ch. {c.number} · </span><MathRenderer text={c.title} />
                    </span>
                    {!locked && (
                      <span className="mt-1.5 flex items-center gap-2">
                        <ThinBar percent={c.percent} className="flex-1" />
                        <span className="w-10 shrink-0 text-right text-[12.5px] font-medium tabular-nums text-slate-600 dark:text-slate-400">{c.percent} %</span>
                      </span>
                    )}
                  </span>
                  {!locked && (
                    <ChevronDown className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                  )}
                </button>
                {lockedNote === c.id && (
                  <div className="mx-4 mb-3.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-3 dark:border-slate-800 dark:bg-slate-800/60">
                    <p className="text-[13.5px] leading-relaxed text-slate-700 dark:text-slate-300">
                      Ce chapitre s'ouvre quand tu termines le précédent, ou quand ton prof y arrive. Tu le connais déjà ? Réussis le test à 80 % pour l'ouvrir tout de suite.
                    </p>
                    <button
                      type="button"
                      onClick={() => onUnlockTest(track.volet, c)}
                      className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-blue-700 text-[14px] font-semibold text-blue-700 hover:bg-blue-50 dark:border-blue-400 dark:text-blue-300 dark:hover:bg-blue-950/30 cursor-pointer"
                    >
                      <Unlock className="h-4 w-4" aria-hidden="true" /> Passer le test de déblocage
                    </button>
                  </div>
                )}
                {isOpen && !locked && (
                  <LessonList
                    points={c.points}
                    onOpen={(p) => onLaunch(track.volet, p)}
                    onLocked={() => onToast?.('Termine d’abord la leçon précédente.')}
                  />
                )}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
};

/**
 * Leçons d'un chapitre, numérotées comme dans un cahier : 1, 2, 3…
 * KONAN sérieux (2026-12-12) : remplace le chemin animé façon jeu (LessonPath).
 */
const LessonList: React.FC<{ points: PointNode[]; onOpen: (p: PointNode) => void; onLocked: () => void }> = ({ points, onOpen, onLocked }) => {
  // L'ancienne animation de fin de leçon n'existe plus : on oublie ces marques pour qu'elles ne s'accumulent pas
  useEffect(() => {
    const ids = justCompletedIds();
    if (ids.size) points.forEach((p) => { if (ids.has(p.id)) consumeLessonJustCompleted(p.id); });
  }, [points]);
  return (
    <ol className="border-t border-slate-100 bg-slate-50/60 px-2 py-1.5 dark:border-slate-800 dark:bg-slate-950/30">
      {points.map((p, i) => {
        const locked = p.status === 'locked';
        return (
          <li key={p.id}>
            <button
              type="button"
              onClick={() => (locked ? onLocked() : onOpen(p))}
              aria-label={`Leçon ${i + 1} : ${p.title}${locked ? ' (verrouillée)' : ''}`}
              className="flex w-full min-h-[48px] items-center gap-3 rounded-lg px-2.5 py-2.5 text-left hover:bg-white dark:hover:bg-slate-900 cursor-pointer"
            >
              <span className={`w-6 shrink-0 text-right text-[13px] font-semibold tabular-nums ${locked ? 'text-slate-400 dark:text-slate-600' : 'text-slate-600 dark:text-slate-400'}`}>{i + 1}.</span>
              <span className="min-w-0 flex-1">
                <span className={`block text-[14px] leading-snug ${locked ? 'text-slate-500 dark:text-slate-500' : p.status === 'next' ? 'font-semibold text-slate-900 dark:text-white' : 'text-slate-800 dark:text-slate-200'}`}>
                  <MathRenderer text={p.title} />
                </span>
                <span className="mt-0.5 block text-[12.5px] text-slate-600 dark:text-slate-400">
                  {p.status === 'done' && (p.score !== null ? <>Faite · score <span className="tabular-nums">{p.score} %</span></> : 'Faite')}
                  {p.status === 'next' && 'Prochaine leçon'}
                  {p.status === 'open' && 'À faire'}
                  {locked && 'Verrouillée'}
                </span>
              </span>
              {p.status === 'done' && <Check className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />}
              {locked && <Lock className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />}
              {p.status === 'next' && (
                <span className="shrink-0 rounded-md bg-blue-700 px-3 py-1.5 text-[13px] font-semibold text-white dark:bg-blue-600">Commencer</span>
              )}
              {p.status === 'open' && <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />}
            </button>
          </li>
        );
      })}
    </ol>
  );
};

/** Prochain devoir de chaque matière dans les 7 jours (« Devoir demain »), pour la liste des matières. */
function useUpcomingHomework(userId: string): Record<string, string> {
  const compute = () => {
    const out: Record<string, string> = {};
    for (const h of listHomework(userId)) {
      const n = daysUntil(h.date);
      if (n < 0 || n > 7 || out[h.subjectKey]) continue;
      out[h.subjectKey] = `${HOMEWORK_KIND_LABEL[h.kind]} ${whenLabel(h.date).toLowerCase()}`;
    }
    return out;
  };
  const [value, setValue] = useState<Record<string, string>>(compute);
  useEffect(() => {
    const update = () => setValue(compute());
    update();
    window.addEventListener(HOMEWORK_EVENT, update);
    return () => window.removeEventListener(HOMEWORK_EVENT, update);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);
  return value;
}

const EmptyState: React.FC<{ title: string; text: string }> = ({ title, text }) => (
  <div className="mx-auto mt-10 max-w-sm rounded-xl border border-slate-200 bg-white p-6 text-center dark:border-slate-800 dark:bg-slate-900">
    <h2 className="text-[17px] font-bold text-slate-900 dark:text-white">{title}</h2>
    <p className="mt-1.5 text-[13.5px] leading-snug text-slate-600 dark:text-slate-400">{text}</p>
  </div>
);

export const ListSkeleton: React.FC = () => (
  <div className="mx-auto w-full max-w-xl space-y-2.5" aria-busy="true" aria-label="Chargement">
    {[0, 1, 2, 3].map((i) => (
      <div key={i} className="h-[72px] animate-pulse rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900" />
    ))}
  </div>
);
