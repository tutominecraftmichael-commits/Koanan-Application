import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, BarChart3, Check, ChevronDown, ChevronRight, ClipboardList, Flag, Lock, MoreVertical, MapPin, RotateCcw, Unlock } from 'lucide-react';
import type { CurriculumGradeLevel, StemSubCategory } from '../../lib/curriculum/types';
import type { ChapterNode, PointNode, SubjectCardModel } from '../../lib/curriculum/mastery';
import { MathRenderer } from '../../components/common/MathRenderer';
import { consumeLessonJustCompleted, justCompletedIds } from '../../lib/curriculum/lessonCelebration';
import { TeacherPositionSheet } from './TeacherPositionSheet';
import { readLastSubject, rememberLastSubject, useSubjectCards } from './useSubjectCards';
import { resumeTargetOf } from './resumeTarget';
import { ResumeCard } from './ResumeCard';
import { hasExplainer } from '../explainer/registry';
import { PlayBadge, PlayTriangle } from '../explainer/PlayButton';
import { cleanChapterTitle } from '../tutor/lessonCrumbs';
import { UnlockTestView } from './UnlockTestView';
import { HomeworkView } from './HomeworkView';
import { daysUntil, HOMEWORK_EVENT, HOMEWORK_KIND_LABEL, listHomework, requestOpenHomework, takeOpenHomework, whenLabel, type HomeworkItem, type MockMode } from '../../lib/homework';
import { applyUnlock, buildUnlockTest, type UnlockTest } from '../../lib/curriculum/unlockTest';
import { AllSubjectsStatsView, SubjectStatsView } from './StudyStats';
import type { XpDays } from '../../lib/gamification/gamification';
import { classDaysByCard } from '../../lib/dailyQuests';
import { requestEvening } from '../../lib/eveningProgramme';
import { useRevisionCount } from './useRevisionCount';
import type { ClassSlot, Subject } from '../../types';
import { SubjectTile } from './SubjectGlyph';
import { useScreenShape } from '../../lib/useScreenShape';
import { IconTile } from '../onboarding/burnout/ui';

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
  /** Petit mot sur le bouton du devoir blanc (« Offert ce mois-ci », « Pro »), ou null. */
  mockBadge?: (mode: MockMode) => string | null;
  onToast?: (message: string) => void;
  /** XP gagnés par matière, au total et jour par jour (statistiques en XP). */
  xpBySubject?: Record<string, number>;
  xpDays?: XpDays;
  /** Emploi du temps : les devoirs ne se notent que pour ses matières. */
  subjects?: Subject[];
  classSlots?: ClassSlot[];
}

/** Section « Matières » : une carte par matière, puis la carte détaillée de la matière choisie. */
export const MatieresV2: React.FC<Props> = ({ userId, grade, classLabel, openKey, onOpenKeyConsumed, onLaunchLesson, onUnlockPassed, onHomeworkPhoto, onHomeworkMock, mockBadge, onToast, xpBySubject, xpDays, subjects, classSlots }) => {
  const { cards, failed, refresh } = useSubjectCards(userId, grade);
  const shape = useScreenShape();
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
  // « À reprendre » (fondateur 2026-12-26) : la même leçon que l'accueil, lancée en un geste
  const resume = useMemo(() => (cards ? resumeTargetOf(cards, readLastSubject()) : null), [cards]);

  // « Révisions » (2026-12-14, remplace « Mes erreurs ») : questions à revoir aujourd'hui ; la série s'ouvre
  // dans EveningPracticeHost (même série que le programme du jour), le compteur se met à jour à la fermeture
  const subjectIds = useMemo(() => [...new Set((cards || []).map((c) => c.subjectId))], [cards]);
  const revisionCount = useRevisionCount(userId, grade, subjectIds);
  const openRevision = () => requestEvening({ kind: 'practice' });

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
    <div className={`mx-auto w-full max-w-xl pb-28 duo:pb-4 ${homeworkCard ? 'duo:max-w-3xl' : 'duo:max-w-none'}`}>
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
          mockBadge={mockBadge}
          onPhoto={onHomeworkPhoto}
          onToast={onToast}
        />
      ) : statsCard ? (
        <SubjectStatsView card={statsCard} xp={xpBySubject?.[statsCard.key] || 0} xpDays={xpDays} onBack={() => setStats(null)} />
      ) : stats === 'all' ? (
        <AllSubjectsStatsView xpBySubject={xpBySubject} xpDays={xpDays} cards={timetableKeys ? cards.filter((c) => timetableKeys.has(c.key)) : cards} fromTimetable={!!timetableKeys} onBack={() => setStats(null)} onOpenSubject={(key) => setStats(key)} />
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
          {/* Design « aube », lot 3 (2026-12-14) : titre, deux tuiles raccourcis, une carte par matière (tuile à sa couleur) */}
          <div className="k-stagger">
          {/* Ordinateur et téléphone couché : le titre est dans la barre du haut */}
          <header className="mb-4 px-1 duo:hidden">
            <h1 className="font-display text-[27px] font-black leading-tight text-slate-900 dark:text-white">Mes matières</h1>
            {classLabel && <p className="mt-0.5 text-[13.5px] text-slate-600 dark:text-slate-400">Programme officiel · {classLabel}</p>}
          </header>

          <div className="lg:mb-5 lg:grid lg:gap-4 xl:grid-cols-[minmax(0,1fr)_auto]">
          {/* Téléphone couché : la leçon à reprendre est déjà sur l'accueil, ici on voit tout de suite les matières */}
          {resume && shape !== 'flat' && (
            <div className="mb-4 lg:mb-0">
              <ResumeCard
                compact={shape === 'wide'}
                target={resume}
                onLaunch={(pointId) => {
                  rememberLastSubject(resume.card.key);
                  onLaunchLesson({ card: resume.card, volet: resume.track.volet, pointId });
                }}
                onAskProf={() => setProfSheetKey(resume.card.key)}
              />
            </div>
          )}

          <div className="mb-4 grid grid-cols-2 gap-3 lg:mb-0 xl:col-start-2 xl:w-[360px] flat:mb-2.5 flat:gap-2.5">
            {/* « Révisions » : tes erreurs + ce qu'il est temps de revoir (fondateur, 2026-12-14 ; avant « Mes erreurs ») */}
            <button
              type="button"
              onClick={openRevision}
              className="k-card k-press flex items-center gap-3 p-3.5 flat:py-1.5 text-left cursor-pointer"
            >
              <IconTile tone="rose" icon={RotateCcw} size={42} />
              <span className="min-w-0">
                <span className={`block font-display text-[22px] font-black leading-none tabular-nums ${revisionCount > 0 ? 'text-rose-600 dark:text-rose-400' : 'text-slate-900 dark:text-white'}`}>
                  {revisionCount > 99 ? '99+' : revisionCount}
                </span>
                <span className="mt-1 block text-[13px] font-bold text-slate-700 dark:text-slate-300">Révisions</span>
              </span>
            </button>
            <button
              type="button"
              onClick={() => setStats('all')}
              className="k-card k-press flex items-center gap-3 p-3.5 flat:py-1.5 text-left cursor-pointer"
            >
              <IconTile tone="blue" icon={BarChart3} size={42} />
              <span className="min-w-0">
                <span className="block font-display text-[22px] font-black leading-none tabular-nums text-slate-900 dark:text-white">{averagePercent} %</span>
                <span className="mt-1 block text-[13px] font-bold text-slate-700 dark:text-slate-300">Statistiques</span>
              </span>
            </button>
          </div>
          </div>

          <ul className="space-y-2.5 duo:grid flat:grid-cols-2 flat:gap-2.5 duo:space-y-0 lg:grid-cols-3 lg:gap-4 xl:grid-cols-4">
            {cards.map((card) => (
              <li key={card.key} className="k-card k-press relative flex items-stretch">
                <button
                  type="button"
                  onClick={() => setSelectedKey(card.key)}
                  className="flex min-w-0 flex-1 items-center gap-3.5 rounded-l-[22px] py-3.5 pl-3.5 flat:py-2.5 text-left cursor-pointer lg:min-h-[196px] lg:flex-col lg:items-stretch lg:gap-4 lg:p-4"
                >
                  <SubjectTile glyph={card.glyph} color={card.color} size={shape === 'wide' ? 72 : 50} />
                  <span className="min-w-0 flex-1 lg:flex lg:flex-col">
                    {/* Nom complet de la matière, sur 2 lignes s'il le faut (fondateur 2026-12-26 : plus de « … ») */}
                    <span className="flex items-start justify-between gap-2">
                      <span className="min-w-0 line-clamp-2 break-words font-display text-[17px] font-black leading-tight text-slate-900 dark:text-white lg:text-[19px]">{card.title}</span>
                      <span className="shrink-0 font-display text-[14px] font-black tabular-nums dark:brightness-150" style={{ color: card.color }}>{card.percent} %</span>
                    </span>
                    <span className="mt-0.5 block truncate text-[13px] text-slate-600 dark:text-slate-400 lg:mt-1 lg:line-clamp-2 lg:whitespace-normal lg:text-[13.5px] lg:leading-snug">
                      {card.next
                        ? <>Ch. {card.next.chapterNumber} · <MathRenderer text={cleanChapterTitle(card.next.chapterTitle, card.next.chapterNumber)} /></>
                        : card.started
                          ? card.positioned ? 'Programme parcouru · révise quand tu veux' : 'Un volet attend ta réponse'
                          : 'Ton prof en est à quel chapitre ? Réponds pour commencer'}
                    </span>
                    <span className="mt-2 block lg:mt-auto lg:pt-3"><ColorBar percent={card.percent} color={card.color} /></span>
                    {upcoming[card.key] && (
                      <span className="mt-2 inline-flex items-center gap-1 self-start rounded-full bg-amber-100 px-2.5 py-0.5 text-[12px] font-bold text-amber-800 dark:bg-amber-400/15 dark:text-amber-300">
                        <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" /> {upcoming[card.key]}
                      </span>
                    )}
                  </span>
                </button>
                <div className="flex items-center pr-1.5 lg:absolute lg:right-1.5 lg:top-3 lg:pr-0">
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); setMenuKey(menuKey === card.key ? null : card.key); }}
                    aria-label={`Options ${card.title}`}
                    aria-expanded={menuKey === card.key}
                    className="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 hover:bg-slate-200/60 dark:text-slate-400 dark:hover:bg-white/10 cursor-pointer"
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
          </div>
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

/** Barre arrondie à la couleur de la matière ; la partie remplie arrive en glissant (design « aube »). */
const ColorBar: React.FC<{ percent: number; color: string; className?: string; height?: number }> = ({ percent, color, className = '', height = 8 }) => (
  <span className={`k-bar block w-full ${className}`} style={{ height }} aria-hidden="true">
    {percent > 0 && <i style={{ width: `${Math.max(4, Math.min(100, percent))}%`, background: color }} />}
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
  const item = 'flex w-full min-h-[46px] items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-[14.5px] font-bold text-slate-800 hover:bg-slate-200/60 dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer';
  return (
    <div ref={ref} role="menu" className="k-pop absolute right-2 top-[calc(100%-6px)] z-30 w-60 origin-top-right overflow-hidden rounded-2xl border border-[#D6DFEB] bg-[#F6F8FB] p-1.5 shadow-[0_16px_40px_-12px_rgba(30,64,175,0.35)] dark:border-white/10 dark:bg-[#13203D] dark:shadow-[0_16px_40px_-12px_rgba(0,0,0,0.8)]">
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
  const shape = useScreenShape();
  useEffect(() => { setOpenChapter(defaultOpen); setLockedNote(null); }, [defaultOpen]);

  const toggleChapter = (c: ChapterNode) => {
    if (c.status === 'locked') {
      setLockedNote(lockedNote === c.id ? null : c.id);
      return;
    }
    setLockedNote(null);
    setOpenChapter(openChapter === c.id ? null : c.id);
  };

  // Design « aube », lot 3 : petites pastilles d'action à la couleur de la matière
  const linkBtn = 'inline-flex min-h-[38px] items-center gap-1.5 rounded-full border-2 border-slate-200 bg-white/60 px-3.5 text-[13px] font-bold text-slate-800 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:hover:bg-white/10 cursor-pointer';

  return (
    <div className="k-stagger">
      <button type="button" onClick={onBack} className="mb-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-1 text-[14px] font-bold text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white cursor-pointer">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Mes matières
      </button>

      <div className="duo:grid duo:grid-cols-[minmax(270px,36%)_minmax(0,1fr)] duo:items-start flat:gap-4 lg:gap-5">
      <div>
      {/* En-tête de la matière */}
      <section className="k-card p-4 sm:p-5 flat:p-3.5">
        <div className="flex items-center gap-3.5 flat:gap-2.5">
          <SubjectTile glyph={card.glyph} color={card.color} size={shape === 'flat' ? 40 : 58} />
          <div className="min-w-0 flex-1">
            <h1 className="font-display text-[24px] font-black leading-tight text-slate-900 dark:text-white flat:text-[17px]">{card.title}</h1>
            <p className="mt-0.5 text-[13px] text-slate-600 dark:text-slate-400">
              {card.chaptersDone} chapitre{card.chaptersDone > 1 ? 's' : ''} terminé{card.chaptersDone > 1 ? 's' : ''} sur {card.chaptersTotal}
            </p>
          </div>
          <p className="shrink-0 text-right">
            <span className="block font-display text-[26px] font-black leading-none tabular-nums dark:brightness-150 flat:text-[20px]" style={{ color: card.color }}>{card.percent} %</span>
            <span className="mt-1 block text-[11.5px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 flat:hidden">maîtrise</span>
          </p>
        </div>
        <ColorBar percent={card.percent} color={card.color} height={10} className="mt-4" />
        <div className="mt-3.5 flex flex-wrap gap-2">
          {onHomework && (
            <button type="button" onClick={onHomework} className={linkBtn}>
              <ClipboardList className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden="true" /> Mes devoirs
            </button>
          )}
          <button type="button" onClick={onStats} className={linkBtn}>
            <BarChart3 className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" /> Statistiques
          </button>
          {track.positioned && (
            <button type="button" onClick={onAskProf} className={linkBtn}>
              <MapPin className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" /> Mon prof a avancé
            </button>
          )}
        </div>
      </section>

      {/* Volets (ex. Numérique / Géométrie) : interrupteur arrondi, l'onglet choisi en pastille */}
      {card.tracks.length > 1 && (
        <div role="tablist" className="mt-3 grid grid-cols-2 gap-1 rounded-2xl bg-slate-200/70 p-1 dark:bg-white/[0.06]">
          {card.tracks.map((t, i) => (
            <button
              key={t.volet}
              type="button"
              role="tab"
              aria-selected={i === trackIdx}
              onClick={() => setTrackIdx(i)}
              className={`min-h-[42px] rounded-xl font-display text-[14.5px] font-extrabold transition-colors cursor-pointer ${
                i === trackIdx ? 'bg-[#F6F8FB] text-slate-900 shadow-[0_2px_0_rgba(15,23,42,0.08)] dark:bg-[#1A2A4D] dark:text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {t.name} <span className="font-bold tabular-nums opacity-70">{t.percent} %</span>
            </button>
          ))}
        </div>
      )}
      </div>

      {!track.positioned ? (
        <section className="k-card mt-3 p-5 duo:mt-0">
          <h2 className="font-display text-[19px] font-black text-slate-900 dark:text-white">Ton prof en est à quel chapitre ?</h2>
          <p className="mt-1 text-[14px] leading-relaxed text-slate-700 dark:text-slate-300">
            KONAN ouvre les chapitres déjà vus en classe et te propose la bonne leçon.
          </p>
          <button type="button" onClick={onAskProf} className="k-btn mt-4">
            Répondre
          </button>
        </section>
      ) : (
        <ol className="mt-3 space-y-2.5 duo:mt-0">
          {track.chapters.map((c) => {
            const isOpen = openChapter === c.id;
            const locked = c.status === 'locked';
            const current = c.status === 'current';
            return (
              <li key={c.id} className={`k-card overflow-hidden ${current ? '!border-2' : ''}`} style={current ? { borderColor: card.color } : undefined}>
                <button
                  type="button"
                  onClick={() => toggleChapter(c)}
                  aria-expanded={!locked ? isOpen : undefined}
                  className="flex w-full items-center gap-3 px-4 py-3.5 text-left cursor-pointer"
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-[15px] font-black tabular-nums ${
                      locked
                        ? 'bg-slate-200 text-slate-500 dark:bg-white/10 dark:text-slate-500'
                        : c.status === 'done' || current
                          ? ''
                          : 'border-2 border-slate-300 text-slate-700 dark:border-white/20 dark:text-slate-200'
                    }`}
                    style={c.status === 'done'
                      ? { background: card.color, color: '#FFFFFF', boxShadow: 'inset 0 -3px 0 rgba(0,0,0,0.18)' }
                      : current ? { border: `3px solid ${card.color}`, color: card.color } : undefined}
                  >
                    {c.status === 'done' ? <Check className="h-5 w-5" strokeWidth={3} aria-label="terminé" /> : locked ? <Lock className="h-4 w-4" aria-label="verrouillé" /> : c.number}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`block text-[12px] font-black uppercase tracking-wide ${locked ? 'text-slate-400 dark:text-slate-500' : 'text-slate-500 dark:text-slate-400'}`}>
                      Chapitre {c.number}{current ? ' · en cours' : ''}
                    </span>
                    <span className={`mt-0.5 block font-display text-[16px] font-extrabold leading-snug ${locked ? 'text-slate-500 dark:text-slate-500' : 'text-slate-900 dark:text-white'}`}>
                      <MathRenderer text={cleanChapterTitle(c.title, c.number)} />
                    </span>
                    {!locked && (
                      <span className="mt-2 flex items-center gap-2.5">
                        <ColorBar percent={c.percent} color={card.color} className="flex-1" />
                        <span className="w-10 shrink-0 text-right text-[12.5px] font-black tabular-nums text-slate-600 dark:text-slate-400">{c.percent} %</span>
                      </span>
                    )}
                  </span>
                  {!locked && (
                    <ChevronDown className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                  )}
                </button>
                {lockedNote === c.id && (
                  <div className="mx-4 mb-4 rounded-2xl border-2 border-dashed border-slate-300 px-3.5 py-3 dark:border-white/15">
                    <p className="text-[13.5px] leading-relaxed text-slate-700 dark:text-slate-300">
                      Ce chapitre s'ouvre quand tu termines le précédent, ou quand ton prof y arrive. Tu le connais déjà ? Réussis le test à 80 % pour l'ouvrir tout de suite.
                    </p>
                    <button
                      type="button"
                      onClick={() => onUnlockTest(track.volet, c)}
                      className="mt-3 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl border-2 border-blue-600 bg-white/60 font-display text-[15px] font-extrabold text-blue-700 shadow-[0_3px_0_#2563EB] active:translate-y-[2px] active:shadow-[0_1px_0_#2563EB] dark:border-blue-400 dark:bg-transparent dark:text-blue-300 dark:shadow-[0_3px_0_#3B82F6] cursor-pointer"
                    >
                      <Unlock className="h-4 w-4" aria-hidden="true" /> Passer le test de déblocage
                    </button>
                  </div>
                )}
                {isOpen && !locked && (
                  <LessonList
                    points={c.points}
                    color={card.color}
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
    </div>
  );
};

/**
 * Leçons d'un chapitre, numérotées comme dans un cahier : 1, 2, 3…
 * KONAN sérieux (2026-12-12) : remplace le chemin animé façon jeu (LessonPath).
 */
const LessonList: React.FC<{ points: PointNode[]; color: string; onOpen: (p: PointNode) => void; onLocked: () => void }> = ({ points, color, onOpen, onLocked }) => {
  // L'ancienne animation de fin de leçon n'existe plus : on oublie ces marques pour qu'elles ne s'accumulent pas
  useEffect(() => {
    const ids = justCompletedIds();
    if (ids.size) points.forEach((p) => { if (ids.has(p.id)) consumeLessonJustCompleted(p.id); });
  }, [points]);
  // Design « aube », lot 3 : leçons numérotées, la prochaine mise en avant (fond teinté + bouton en relief)
  return (
    <ol className="space-y-1 border-t border-slate-200/80 px-2 py-2 dark:border-white/[0.07]">
      {points.map((p, i) => {
        const locked = p.status === 'locked';
        const next = p.status === 'next';
        // Cours animé à suivre : ▶ « Jouer », comme une vidéo (une leçon déjà faite se revoit en questions)
        const isVideo = p.status !== 'done' && hasExplainer(p.id);
        return (
          <li key={p.id}>
            <button
              type="button"
              onClick={() => (locked ? onLocked() : onOpen(p))}
              aria-label={`Leçon ${i + 1} : ${p.title}${isVideo ? ' (vidéo animée)' : ''}${locked ? ' (verrouillée)' : ''}`}
              className={`flex w-full min-h-[52px] items-center gap-3 rounded-2xl px-2.5 py-2.5 text-left cursor-pointer ${next ? '' : 'hover:bg-slate-200/50 dark:hover:bg-white/5'}`}
              style={next ? { background: `${color}14`, boxShadow: `inset 0 0 0 2px ${color}40` } : undefined}
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-display text-[13.5px] font-black tabular-nums ${
                  p.status === 'done'
                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300'
                    : locked
                      ? 'bg-slate-200/80 text-slate-400 dark:bg-white/[0.06] dark:text-slate-600'
                      : next ? '' : 'border-2 border-slate-300 text-slate-600 dark:border-white/20 dark:text-slate-300'
                }`}
                style={next ? { background: color, color: '#FFFFFF' } : undefined}
              >
                {p.status === 'done' ? <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" /> : i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className={`block text-[14.5px] leading-snug ${locked ? 'text-slate-500 dark:text-slate-500' : next ? 'font-bold text-slate-900 dark:text-white' : 'font-semibold text-slate-800 dark:text-slate-200'}`}>
                  <MathRenderer text={p.title} />
                </span>
                <span className="mt-0.5 block text-[12.5px] text-slate-600 dark:text-slate-400">
                  {p.status === 'done' && (p.score !== null ? <>Faite · score <span className="font-bold tabular-nums">{p.score} %</span></> : 'Faite')}
                  {isVideo && 'Vidéo animée · '}
                  {next && 'Prochaine leçon'}
                  {p.status === 'open' && 'À faire'}
                  {locked && 'Verrouillée'}
                </span>
              </span>
              {locked && <Lock className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />}
              {next && isVideo && (
                <span
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#E11D2E] px-3.5 py-2 font-display text-[14px] font-extrabold text-white"
                  style={{ boxShadow: 'inset 0 -3px 0 rgba(0,0,0,0.2)' }}
                >
                  <PlayTriangle size={15} /> Jouer
                </span>
              )}
              {p.status === 'open' && isVideo && <PlayBadge width={30} />}
              {next && !isVideo && (
                <span
                  className="shrink-0 rounded-xl px-3.5 py-2 font-display text-[14px] font-extrabold"
                  style={{ background: color, color: '#FFFFFF', boxShadow: 'inset 0 -3px 0 rgba(0,0,0,0.2)' }}
                >
                  Commencer
                </span>
              )}
              {(p.status === 'open' || p.status === 'done') && <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />}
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
  <div className="k-card mx-auto mt-10 max-w-sm p-6 text-center">
    <h2 className="font-display text-[19px] font-black text-slate-900 dark:text-white">{title}</h2>
    <p className="mt-1.5 text-[13.5px] leading-snug text-slate-600 dark:text-slate-400">{text}</p>
  </div>
);

export const ListSkeleton: React.FC = () => (
  <div className="mx-auto w-full max-w-xl space-y-2.5 duo:max-w-none" aria-busy="true" aria-label="Chargement">
    {[0, 1, 2, 3].map((i) => (
      <div key={i} className="k-card h-[78px] animate-pulse" />
    ))}
  </div>
);
