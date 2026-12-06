import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, BarChart3, Check, ChevronDown, ChevronRight, ClipboardList, Crown, Flag, Lock, MoreVertical, MapPin, Unlock } from 'lucide-react';
import type { CurriculumGradeLevel, StemSubCategory } from '../../lib/curriculum/types';
import type { ChapterNode, PointNode, SubjectCardModel } from '../../lib/curriculum/mastery';
import { soundFX } from '../../lib/audioEffects';
import { MathRenderer } from '../../components/common/MathRenderer';
import { MasteryBar, SubjectGlyph } from './SubjectGlyph';
import { LessonPath } from './LessonPath';
import { TeacherPositionSheet } from './TeacherPositionSheet';
import { rememberLastSubject, useSubjectCards } from './useSubjectCards';
import { UnlockTestView } from './UnlockTestView';
import { HomeworkView } from './HomeworkView';
import { daysUntil, HOMEWORK_EVENT, HOMEWORK_KIND_LABEL, listHomework, whenLabel } from '../../lib/homework';
import { applyUnlock, buildUnlockTest, type UnlockTest } from '../../lib/curriculum/unlockTest';
import { AllSubjectsStatsView, SubjectStatsView } from './StudyStats';
import { KonanMascot } from '../../components/common/KonanMascot';
import { getVoletChapters, recordChapterMasteryScore } from '../../lib/curriculum/studentProgressService';
import {
  buildMasteryTest, fetchMasteryQuestions, masteryErrorMessage, masteryRequestBody,
  MASTERY_GOLD, MASTERY_GOLD_INK, MASTERY_PASS_PERCENT, MASTERY_QUESTIONS,
} from '../../lib/curriculum/chapterMastery';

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
  onToast?: (message: string) => void;
  /** XP gagnés par matière (statistiques). */
  xpBySubject?: Record<string, number>;
}

const click = () => { try { soundFX.playClick(); } catch { /* son indisponible */ } };

/** Mini-leçon lancée depuis le plan d'un devoir : on revient sur ce devoir après. */
const RETURN_HW_KEY = 'konan_v2_return_homework';
function readReturnHomework(cardKey: string): string | null {
  try {
    const raw = sessionStorage.getItem(RETURN_HW_KEY);
    sessionStorage.removeItem(RETURN_HW_KEY);
    const [key, id] = (raw || '').split('|');
    return key === cardKey && id ? id : null;
  } catch {
    return null;
  }
}

/** Section « Matières » : une carte par matière, puis la carte détaillée de la matière choisie. */
export const MatieresV2: React.FC<Props> = ({ userId, grade, classLabel, openKey, onOpenKeyConsumed, onLaunchLesson, onUnlockPassed, onHomeworkPhoto, onToast, xpBySubject }) => {
  const { cards, failed, refresh } = useSubjectCards(userId, grade);
  // Retour d'une mini-leçon lancée depuis « Mes devoirs » : on rouvre ce devoir, sinon la carte de la matière
  const [homework, setHomework] = useState<{ key: string; id: string | null } | null>(() => {
    const id = openKey ? readReturnHomework(openKey) : null;
    return openKey && id ? { key: openKey, id } : null;
  });
  const [selectedKey, setSelectedKey] = useState<string | null>(homework ? null : openKey || null);
  const [menuKey, setMenuKey] = useState<string | null>(null);
  // Statistiques : toutes les matières (« all ») ou une matière (sa clé)
  const [stats, setStats] = useState<string | null>(null);
  const [profSheetKey, setProfSheetKey] = useState<string | null>(null);
  const [unlock, setUnlock] = useState<{ card: SubjectCardModel; volet: StemSubCategory; test: UnlockTest } | null>(null);
  const [practice, setPractice] = useState<{ color: string; key: string; test: UnlockTest } | null>(null);
  const unlockDone = useRef(false);
  const afterUnlock = useRef<(() => void) | null>(null);
  // Maîtrise d'un chapitre terminé : préparation des questions (serveur), puis le test
  const [masteryLoading, setMasteryLoading] = useState<string | null>(null);
  const [masteryRun, setMasteryRun] = useState<{ card: SubjectCardModel; volet: StemSubCategory; test: UnlockTest } | null>(null);
  const masteryToken = useRef(0);
  const masterySaved = useRef(false);
  const upcoming = useUpcomingHomework(userId);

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

  const startMastery = async (card: SubjectCardModel, volet: StemSubCategory, node: ChapterNode) => {
    if (!grade || masteryLoading) return;
    const chapter = getVoletChapters(card.subjectId, grade, volet).find((c) => c.id === node.id);
    if (!chapter) return;
    const token = ++masteryToken.current;
    setMasteryLoading(chapter.title);
    try {
      const generated = await fetchMasteryQuestions(masteryRequestBody(chapter, grade, classLabel, card.title));
      if (token !== masteryToken.current) return; // annulé
      const test = buildMasteryTest(userId, card.subjectId, chapter, node.number, generated);
      if (test.questions.length < 10) throw Object.assign(new Error('AI_UNAVAILABLE'), { code: 'AI_UNAVAILABLE' });
      masterySaved.current = false;
      setMasteryRun({ card, volet, test });
    } catch (e: any) {
      if (token === masteryToken.current) onToast?.(masteryErrorMessage(e?.code));
    } finally {
      if (token === masteryToken.current) setMasteryLoading(null);
    }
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
            try { sessionStorage.setItem(RETURN_HW_KEY, `${homeworkCard.key}|${homeworkId}`); } catch { /* sans effet */ }
            rememberLastSubject(homeworkCard.key);
            onLaunchLesson({ card: homeworkCard, volet, pointId });
          }}
          onUnlock={(volet, chapter, onPassed) => startUnlock(homeworkCard, volet, chapter, onPassed)}
          onPractice={(test) => setPractice({ color: homeworkCard.color, key: homeworkCard.key, test })}
          onPhoto={onHomeworkPhoto}
          onToast={onToast}
        />
      ) : statsCard ? (
        <SubjectStatsView userId={userId} card={statsCard} xp={xpBySubject?.[statsCard.key] || 0} onBack={() => { click(); setStats(null); }} />
      ) : stats === 'all' ? (
        <AllSubjectsStatsView userId={userId} cards={cards} onBack={() => { click(); setStats(null); }} onOpenSubject={(key) => { click(); setStats(key); }} />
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
          onMastery={(volet, chapter) => { void startMastery(selected, volet, chapter); }}
        />
      ) : (
        <>
          <header className="mb-4 flex items-start justify-between gap-3 px-1">
            <div className="min-w-0">
              <h1 className="text-[22px] font-extrabold tracking-tight text-slate-900 dark:text-white">Matières</h1>
              {classLabel && <p className="text-[13px] font-semibold text-slate-500 dark:text-slate-400">{classLabel} · programme officiel</p>}
            </div>
            <button type="button" onClick={() => { click(); setStats('all'); }} className="mt-1 inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[12.5px] font-extrabold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer">
              <BarChart3 className="h-4 w-4" /> Statistiques
            </button>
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
                        <span className="shrink-0 text-[13px] font-extrabold tabular-nums text-slate-700 dark:text-slate-200">{card.percent} %</span>
                      </span>
                      <span className="mt-0.5 block truncate text-[12.5px] font-semibold text-slate-500 dark:text-slate-400">
                        {card.next
                          ? <>Chapitre {card.next.chapterNumber} · <MathRenderer text={card.next.chapterTitle} /></>
                          : card.started
                            ? card.positioned ? 'Programme parcouru · révise quand tu veux' : 'Un volet attend ta réponse'
                            : 'Où en est ton prof ? Réponds pour commencer'}
                      </span>
                      <MasteryBar percent={card.percent} color={card.color} className="mt-2" />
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
                    onHomework={() => { setMenuKey(null); setHomework({ key: card.key, id: null }); }}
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

      {masteryRun && grade && (
        <UnlockTestView
          variant="mastery"
          test={masteryRun.test}
          color={masteryRun.card.color}
          subjectKey={masteryRun.card.key}
          onFinished={({ correct, total }) => {
            if (masterySaved.current || !total) return;
            masterySaved.current = true;
            recordChapterMasteryScore(userId, masteryRun.card.subjectId, grade, masteryRun.volet, masteryRun.test.targetChapterId, (100 * correct) / total);
          }}
          onClose={() => { setMasteryRun(null); refresh(); }}
        />
      )}

      {masteryLoading && (
        <MasteryLoading title={masteryLoading} onCancel={() => { masteryToken.current++; setMasteryLoading(null); }} />
      )}

      {practice && (
        <UnlockTestView
          variant="practice"
          test={practice.test}
          color={practice.color}
          subjectKey={practice.key}
          onClose={() => setPractice(null)}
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

const CardMenu: React.FC<{ onClose: () => void; onHomework: () => void; onProf: () => void; onChapters: () => void; onStats: () => void }> = ({ onClose, onHomework, onProf, onChapters, onStats }) => {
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
      <button type="button" role="menuitem" onClick={onHomework} className={item}>
        <ClipboardList className="h-4 w-4 text-slate-500" />
        Mes devoirs
      </button>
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
  onMastery: (volet: StemSubCategory, chapter: ChapterNode) => void;
}> = ({ card, onBack, onAskProf, onLaunch, onToast, onUnlockTest, onMastery }) => {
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
              {card.chaptersMastered > 0 && (
                <span className="text-yellow-700 dark:text-yellow-300"> · {card.chaptersMastered} en or</span>
              )}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[24px] font-black leading-none tabular-nums text-slate-900 dark:text-white">{card.percent}<span className="text-[15px]"> %</span></p>
            <p className="mt-1 text-[10.5px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">maîtrise</p>
          </div>
        </div>
        <MasteryBar percent={card.percent} color={card.color} className="mt-3.5" />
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
            // Chapitre maîtrisé : en or, sans animation
            const gold = c.mastered;
            return (
              <li
                key={c.id}
                className={`rounded-2xl border ${
                  gold
                    ? 'border-[#E9B949] bg-[#FFF8E1] dark:border-[#B8891A] dark:bg-[#2A2208]'
                    : `bg-white dark:bg-slate-900 ${c.status === 'current' ? 'border-slate-300 dark:border-slate-600' : 'border-slate-200 dark:border-slate-800'}`
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleChapter(c)}
                  aria-expanded={c.status !== 'locked' ? isOpen : undefined}
                  aria-label={gold ? `Chapitre ${c.number} maîtrisé` : undefined}
                  className="flex w-full items-center gap-3 px-3.5 py-3 text-left cursor-pointer"
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[12.5px] font-extrabold tabular-nums ${
                      gold || c.status === 'done' ? 'text-white' : c.status === 'locked' ? 'bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                    style={gold
                      ? { backgroundColor: MASTERY_GOLD, color: MASTERY_GOLD_INK }
                      : c.status === 'done' ? { backgroundColor: card.color } : c.status === 'current' ? { boxShadow: `inset 0 0 0 2px ${card.color}`, color: card.color, background: 'transparent' } : undefined}
                  >
                    {gold ? <Crown className="h-4 w-4" strokeWidth={2.5} /> : c.status === 'done' ? <Check className="h-4 w-4" strokeWidth={3} /> : c.status === 'locked' ? <Lock className="h-3.5 w-3.5" /> : c.number}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`block text-[14px] font-bold leading-snug ${c.status === 'locked' ? 'text-slate-400 dark:text-slate-500' : 'text-slate-900 dark:text-white'}`}>
                      <MathRenderer text={c.title} />
                    </span>
                    {c.status !== 'locked' && (
                      <span className="mt-1.5 flex items-center gap-2">
                        <MasteryBar percent={gold ? 100 : c.percent} color={gold ? MASTERY_GOLD : card.color} className="flex-1" />
                        {gold
                          ? <span className="shrink-0 text-right text-[12px] font-extrabold text-yellow-800 dark:text-yellow-300">Maîtrisé</span>
                          : <span className="w-9 shrink-0 text-right text-[12px] font-extrabold tabular-nums text-slate-600 dark:text-slate-300">{c.percent} %</span>}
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
                    {/* Maîtrise : seulement quand toutes les mini-leçons du chapitre sont faites */}
                    {gold ? (
                      <p className="mb-3 mt-1 flex items-center justify-center gap-1.5 text-[12.5px] font-extrabold text-yellow-800 dark:text-yellow-300">
                        <Crown className="h-4 w-4" /> Chapitre maîtrisé{c.masteryBest !== null ? ` · ${c.masteryBest} %` : ''}
                      </p>
                    ) : c.status !== 'done' ? (
                      // Visible avant la fin du chapitre (grisé) : l'élève sait que la maîtrise existe
                      <div className="mb-3 mt-1">
                        <button
                          type="button"
                          onClick={() => { click(); onToast?.('Termine d’abord toutes les mini-leçons de ce chapitre pour passer la maîtrise.'); }}
                          className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#E9B949] bg-[#FFF8E1] py-2.5 text-[13.5px] font-extrabold text-yellow-800 dark:border-[#B8891A] dark:bg-[#2A2208] dark:text-yellow-300 cursor-pointer"
                        >
                          <Lock className="h-4 w-4" /> Maîtriser le chapitre
                        </button>
                        <p className="mt-1.5 text-center text-[11.5px] font-semibold text-slate-500 dark:text-slate-400">
                          {(() => {
                            const left = c.points.filter((p) => p.status !== 'done').length;
                            return `Encore ${left} mini-leçon${left > 1 ? 's' : ''} à finir, puis ${MASTERY_QUESTIONS} questions difficiles pour passer ce chapitre en or`;
                          })()}
                        </p>
                      </div>
                    ) : (
                      <div className="mb-3 mt-1">
                        <button
                          type="button"
                          onClick={() => { click(); onMastery(track.volet, c); }}
                          className="flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-[13.5px] font-extrabold cursor-pointer"
                          style={{ backgroundColor: MASTERY_GOLD, color: MASTERY_GOLD_INK }}
                        >
                          <Crown className="h-4 w-4" /> Maîtriser le chapitre
                        </button>
                        <p className="mt-1.5 text-center text-[11.5px] font-semibold text-slate-500 dark:text-slate-400">
                          {MASTERY_QUESTIONS} questions difficiles · {MASTERY_PASS_PERCENT} % pour le passer en or
                          {c.masteryBest !== null ? ` · ton meilleur score : ${c.masteryBest} %` : ''}
                        </p>
                      </div>
                    )}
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

/** Pendant que KONAN prépare les questions de maîtrise (réserve déjà prête : instantané ; sinon 1 à 3 minutes). */
const MasteryLoading: React.FC<{ title: string; onCancel: () => void }> = ({ title, onCancel }) => (
  <div className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/50 p-4" role="dialog" aria-modal="true" aria-labelledby="mastery-loading">
    <div className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-5 text-center shadow-2xl dark:border-slate-800 dark:bg-slate-900">
      <div className="flex justify-center"><KonanMascot pose="notes" size={110} /></div>
      <h2 id="mastery-loading" className="mt-2 text-[17px] font-black text-slate-900 dark:text-white">KONAN prépare ta maîtrise</h2>
      <p className="mt-1 text-[13px] leading-snug text-slate-600 dark:text-slate-300">
        {MASTERY_QUESTIONS} questions difficiles sur « <MathRenderer text={title} /> ». La première fois, cela peut prendre jusqu’à 3 minutes : garde l’appli ouverte.
      </p>
      <div className="mx-auto mt-4 h-1.5 w-40 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800" aria-hidden="true">
        <div className="h-full w-1/3 animate-pulse rounded-full" style={{ backgroundColor: MASTERY_GOLD }} />
      </div>
      <button type="button" onClick={onCancel} className="mt-4 rounded-xl px-4 py-2 text-[13px] font-bold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer">
        Annuler
      </button>
    </div>
  </div>
);

const EmptyState: React.FC<{ title: string; text: string }> =({ title, text }) => (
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
