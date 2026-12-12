import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, BarChart3, Check, ChevronDown, ChevronRight, ClipboardList, Flag, Lock, MoreVertical, MapPin, RotateCcw, Unlock } from 'lucide-react';
import type { CurriculumGradeLevel, StemSubCategory } from '../../lib/curriculum/types';
import type { ChapterNode, PointNode, SubjectCardModel } from '../../lib/curriculum/mastery';
import { soundFX } from '../../lib/audioEffects';
import { MathRenderer } from '../../components/common/MathRenderer';
import { AnimatedPercent, MasteryBar, SubjectGlyph } from './SubjectGlyph';
import { LessonPath } from './LessonPath';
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

const click = () => { try { soundFX.playClick(); } catch { /* son indisponible */ } };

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
    click();
    setErrorsBusy(true);
    const titleOf = (e: ReviewEntry) => (cards.find((c) => c.subjectId === e.subject && c.tracks.some((t) => t.volet === e.subCategory))
      || cards.find((c) => c.subjectId === e.subject))?.title || '';
    try {
      const run = await buildErrorTraining(userId, grade, subjectIds, titleOf);
      if (!run.length) onToast?.('Aucune erreur à revoir pour le moment. Bravo ! Fais des mini-leçons : tes erreurs arriveront ici.');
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
    <div className="mx-auto w-full max-w-xl">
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
        <SubjectStatsView userId={userId} card={statsCard} xp={xpBySubject?.[statsCard.key] || 0} onBack={() => { click(); setStats(null); }} />
      ) : stats === 'all' ? (
        <AllSubjectsStatsView userId={userId} cards={timetableKeys ? cards.filter((c) => timetableKeys.has(c.key)) : cards} fromTimetable={!!timetableKeys} onBack={() => { click(); setStats(null); }} onOpenSubject={(key) => { click(); setStats(key); }} />
      ) : selected ? (
        <SubjectMap
          card={selected}
          onBack={() => { click(); setSelectedKey(null); }}
          onAskProf={() => setProfSheetKey(selected.key)}
          onLaunch={(volet, point) => {
            rememberLastSubject(selected.key);
            onLaunchLesson({ card: selected, volet, pointId: point.id });
          }}
          onToast={onToast}
          onUnlockTest={(volet, chapter) => startUnlock(selected, volet, chapter)}
        />
      ) : (
        <>
          <header className="mb-4 flex items-start justify-between gap-3 px-1">
            <div className="min-w-0">
              <h1 className="text-[22px] font-extrabold tracking-tight text-slate-900 dark:text-white">Matières</h1>
              {classLabel && <p className="text-[13px] font-semibold text-slate-500 dark:text-slate-400">{classLabel} · programme officiel</p>}
            </div>
            <div className="mt-1 flex shrink-0 items-center gap-2">
              {/* « Mes erreurs » : 15 questions ratées au hasard, toutes matières (fondateur, 2026-12-10) */}
              <button
                type="button"
                onClick={() => void openErrors()}
                disabled={errorsBusy}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-[12.5px] font-extrabold text-rose-700 hover:bg-rose-100 disabled:opacity-60 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200 dark:hover:bg-rose-500/20 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" /> Erreurs{errorCount > 0 && <span className="rounded-full bg-rose-600 px-1.5 text-[11px] tabular-nums text-white">{errorCount > 99 ? '99+' : errorCount}</span>}
              </button>
              <button type="button" onClick={() => { click(); setStats('all'); }} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[12.5px] font-extrabold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer">
                <BarChart3 className="h-4 w-4" /> Statistiques
              </button>
            </div>
          </header>
          <ul className="space-y-2.5">
            {cards.map((card) => (
              <li key={card.key} className="relative">
                <div className="flex items-stretch rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.05)] dark:border-slate-800 dark:bg-slate-900">
                  <button
                    type="button"
                    onClick={() => { click(); setSelectedKey(card.key); }}
                    className="flex min-w-0 flex-1 items-center gap-3 py-3.5 pl-3.5 text-left cursor-pointer"
                  >
                    <SubjectGlyph glyph={card.glyph} color={card.color} />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline justify-between gap-2">
                        <span className="truncate text-[15px] font-extrabold text-slate-900 dark:text-white">{card.title}</span>
                        <span className="shrink-0 text-[13px] font-extrabold tabular-nums text-slate-700 dark:text-slate-200"><AnimatedPercent percent={card.percent} memoryKey={`subj:${card.key}`} /> %</span>
                      </span>
                      <span className="mt-0.5 block truncate text-[12.5px] font-semibold text-slate-500 dark:text-slate-400">
                        {card.next
                          ? <>Chapitre {card.next.chapterNumber} · <MathRenderer text={card.next.chapterTitle} /></>
                          : card.started
                            ? card.positioned ? 'Programme parcouru · révise quand tu veux' : 'Un volet attend ta réponse'
                            : 'Où en est ton prof ? Réponds pour commencer'}
                      </span>
                      <MasteryBar percent={card.percent} color={card.color} className="mt-2" memoryKey={`subj:${card.key}`} />
                      {upcoming[card.key] && (
                        <span className="mt-2 inline-flex items-center gap-1 rounded-md bg-orange-50 px-1.5 py-0.5 text-[11px] font-extrabold text-orange-700 dark:bg-orange-500/15 dark:text-orange-300">
                          <ClipboardList className="h-3 w-3" /> {upcoming[card.key]}
                        </span>
                      )}
                    </span>
                  </button>
                  <div className="flex items-center pr-1">
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); click(); setMenuKey(menuKey === card.key ? null : card.key); }}
                      aria-label={`Options ${card.title}`}
                      aria-expanded={menuKey === card.key}
                      className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      <MoreVertical className="h-[18px] w-[18px]" />
                    </button>
                    <ChevronRight className="mr-1.5 h-[18px] w-[18px] text-slate-400" aria-hidden="true" />
                  </div>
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
          color="#E11D48"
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
  const item = 'flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left text-[13.5px] font-semibold text-slate-800 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer';
  return (
    <div ref={ref} role="menu" className="absolute right-2 top-[calc(100%-6px)] z-30 w-60 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-xl dark:border-slate-700 dark:bg-slate-900">
      {onHomework && (
        <button type="button" role="menuitem" onClick={onHomework} className={item}>
          <ClipboardList className="h-4 w-4 text-slate-500" />
          Mes devoirs
        </button>
      )}
      <button type="button" role="menuitem" onClick={onProf} className={item}>
        <MapPin className="h-4 w-4 text-slate-500" />
        Où en est mon prof ?
      </button>
      <button type="button" role="menuitem" onClick={onChapters} className={item}>
        <Flag className="h-4 w-4 text-slate-500" />
        Voir les chapitres
      </button>
      <button type="button" role="menuitem" onClick={onStats} className={item}>
        <BarChart3 className="h-4 w-4 text-slate-500" />
        Statistiques
      </button>
    </div>
  );
};

/** Carte détaillée d'une matière : maîtrise globale, chapitres avec leur %, chemin des mini-leçons. */
const SubjectMap: React.FC<{
  card: SubjectCardModel;
  onBack: () => void;
  onAskProf: () => void;
  onLaunch: (volet: StemSubCategory, point: PointNode) => void;
  onToast?: (message: string) => void;
  onUnlockTest: (volet: StemSubCategory, chapter: ChapterNode) => void;
}> = ({ card, onBack, onAskProf, onLaunch, onToast, onUnlockTest }) => {
  const [trackIdx, setTrackIdx] = useState(() => Math.max(0, card.tracks.findIndex((t) => t.volet === card.next?.volet)));
  const track = card.tracks[Math.min(trackIdx, card.tracks.length - 1)];
  const defaultOpen = useMemo(() => track.chapters.find((c) => c.status === 'current')?.id || null, [track]);
  const [openChapter, setOpenChapter] = useState<string | null>(defaultOpen);
  const [lockedNote, setLockedNote] = useState<string | null>(null);
  useEffect(() => { setOpenChapter(defaultOpen); setLockedNote(null); }, [defaultOpen]);

  const toggleChapter = (c: ChapterNode) => {
    click();
    if (c.status === 'locked') {
      setLockedNote(lockedNote === c.id ? null : c.id);
      return;
    }
    setLockedNote(null);
    setOpenChapter(openChapter === c.id ? null : c.id);
  };

  return (
    <div>
      <button type="button" onClick={onBack} className="mb-3 inline-flex items-center gap-1.5 rounded-lg px-1 py-1 text-[13px] font-bold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer">
        <ArrowLeft className="h-4 w-4" /> Matières
      </button>

      {/* En-tête de la matière */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <SubjectGlyph glyph={card.glyph} color={card.color} size="lg" />
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-[19px] font-extrabold text-slate-900 dark:text-white">{card.title}</h1>
            <p className="text-[12.5px] font-semibold text-slate-500 dark:text-slate-400">
              {card.chaptersDone} / {card.chaptersTotal} chapitres terminés
            </p>
          </div>
          <div className="text-right">
            <p className="text-[24px] font-black leading-none tabular-nums text-slate-900 dark:text-white"><AnimatedPercent percent={card.percent} memoryKey={`subjmap:${card.key}`} /><span className="text-[15px]"> %</span></p>
            <p className="mt-1 text-[10.5px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">maîtrise</p>
          </div>
        </div>
        <MasteryBar percent={card.percent} color={card.color} className="mt-3.5" memoryKey={`subjmap:${card.key}`} />
      </section>

      {/* Volets (ex. Numérique / Géométrie) */}
      {card.tracks.length > 1 && (
        <div role="tablist" className="mt-3 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800/70">
          {card.tracks.map((t, i) => (
            <button
              key={t.volet}
              type="button"
              role="tab"
              aria-selected={i === trackIdx}
              onClick={() => { click(); setTrackIdx(i); }}
              className={`rounded-lg py-2 text-[13px] font-extrabold transition-colors cursor-pointer ${
                i === trackIdx ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {t.name} <span className="font-bold tabular-nums opacity-70">{t.percent} %</span>
            </button>
          ))}
        </div>
      )}

      {!track.positioned ? (
        <section className="mt-3 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center dark:border-slate-700 dark:bg-slate-900/60">
          <MapPin className="mx-auto h-6 w-6" style={{ color: card.color }} />
          <h2 className="mt-2 text-[16px] font-extrabold text-slate-900 dark:text-white">Ton prof en est à quel chapitre ?</h2>
          <p className="mx-auto mt-1 max-w-xs text-[13px] leading-snug text-slate-600 dark:text-slate-400">
            KONAN ouvre les chapitres déjà vus en classe et te propose la bonne mini-leçon.
          </p>
          <button type="button" onClick={() => { click(); onAskProf(); }} className="mt-4 rounded-xl px-5 py-2.5 text-[13px] font-extrabold text-white cursor-pointer" style={{ backgroundColor: card.color }}>
            Répondre
          </button>
        </section>
      ) : (
        <ol className="mt-3 space-y-2">
          {track.chapters.map((c) => {
            const isOpen = openChapter === c.id;
            return (
              <li key={c.id} className={`rounded-2xl border bg-white dark:bg-slate-900 ${c.status === 'current' ? 'border-slate-300 dark:border-slate-600' : 'border-slate-200 dark:border-slate-800'}`}>
                <button
                  type="button"
                  onClick={() => toggleChapter(c)}
                  aria-expanded={c.status !== 'locked' ? isOpen : undefined}
                  className="flex w-full items-center gap-3 px-3.5 py-3 text-left cursor-pointer"
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[12.5px] font-extrabold tabular-nums ${
                      c.status === 'done' ? 'text-white' : c.status === 'locked' ? 'bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                    style={c.status === 'done' ? { backgroundColor: card.color } : c.status === 'current' ? { boxShadow: `inset 0 0 0 2px ${card.color}`, color: card.color, background: 'transparent' } : undefined}
                  >
                    {c.status === 'done' ? <Check className="h-4 w-4" strokeWidth={3} /> : c.status === 'locked' ? <Lock className="h-3.5 w-3.5" /> : c.number}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`block text-[14px] font-bold leading-snug ${c.status === 'locked' ? 'text-slate-400 dark:text-slate-500' : 'text-slate-900 dark:text-white'}`}>
                      <MathRenderer text={c.title} />
                    </span>
                    {c.status !== 'locked' && (
                      <span className="mt-1.5 flex items-center gap-2">
                        <MasteryBar percent={c.percent} color={card.color} className="flex-1" memoryKey={`ch:${c.id}`} />
                        <span className="w-9 shrink-0 text-right text-[12px] font-extrabold tabular-nums text-slate-600 dark:text-slate-300"><AnimatedPercent percent={c.percent} memoryKey={`ch:${c.id}`} /> %</span>
                      </span>
                    )}
                  </span>
                  {c.status !== 'locked' && (
                    <ChevronDown className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                  )}
                </button>
                {lockedNote === c.id && (
                  <div className="mx-3.5 mb-3 rounded-xl bg-slate-50 px-3 py-2.5 dark:bg-slate-800/60">
                    <p className="text-[12.5px] leading-snug text-slate-600 dark:text-slate-300">
                      Ce chapitre s'ouvre quand tu termines le précédent, ou quand ton prof y arrive. Tu le connais déjà ? Réussis le test à 80 % pour l'ouvrir tout de suite.
                    </p>
                    <button
                      type="button"
                      onClick={() => { click(); onUnlockTest(track.volet, c); }}
                      className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-[13px] font-extrabold text-white cursor-pointer"
                      style={{ backgroundColor: card.color }}
                    >
                      <Unlock className="h-4 w-4" /> Passer le test de déblocage
                    </button>
                  </div>
                )}
                {isOpen && c.status !== 'locked' && (
                  <div className="px-3.5 pb-1 pt-1">
                    <LessonPath
                      points={c.points}
                      color={card.color}
                      onOpen={(p) => { click(); onLaunch(track.volet, p); }}
                      onLocked={() => onToast?.('Termine d’abord la mini-leçon précédente.')}
                    />
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      )}

      {track.positioned && (
        <button type="button" onClick={() => { click(); onAskProf(); }} className="mx-auto mt-4 flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[13px] font-bold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer">
          <MapPin className="h-4 w-4" /> Mon prof a avancé
        </button>
      )}
    </div>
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
  <div className="mx-auto mt-10 max-w-sm rounded-2xl border border-slate-200 bg-white p-6 text-center dark:border-slate-800 dark:bg-slate-900">
    <h2 className="text-[17px] font-extrabold text-slate-900 dark:text-white">{title}</h2>
    <p className="mt-1.5 text-[13.5px] leading-snug text-slate-600 dark:text-slate-400">{text}</p>
  </div>
);

export const ListSkeleton: React.FC = () => (
  <div className="mx-auto w-full max-w-xl space-y-2.5" aria-busy="true" aria-label="Chargement">
    {[0, 1, 2, 3].map((i) => (
      <div key={i} className="h-[78px] animate-pulse rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900" />
    ))}
  </div>
);
