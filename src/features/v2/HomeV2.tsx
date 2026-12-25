import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CalendarPlus, ChevronRight, MessageCircleQuestion, Play, Plus, Trophy } from 'lucide-react';
import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import type { PointNode, SubjectCardModel } from '../../lib/curriculum/mastery';
import { MathRenderer } from '../../components/common/MathRenderer';
import { TeacherPositionSheet } from './TeacherPositionSheet';
import { ListSkeleton, type LaunchLessonArgs } from './MatieresV2';
import { readLastSubject, readLastVolet, rememberLastSubject, useSubjectCards } from './useSubjectCards';
import { DailyQuestsCard } from './DailyQuests';
import { savedDailyQuests, tomorrowPlanMode, type QuestProgress } from '../../lib/dailyQuests';
import { answerWeekHomework, buildRevisionPlan, daysUntil, HOMEWORK_EVENT, HOMEWORK_KIND_LABEL, listHomework, shouldAskWeekHomework, whenLabel, type HomeworkItem } from '../../lib/homework';
import { QuickHomeworkFlow } from './QuickHomework';
import type { BurnoutPlan, ClassSlot, Subject } from '../../types';
import { RhythmCard } from './RhythmCard';
import { HomeHero } from './HomeHero';
import { SubjectTile } from './SubjectGlyph';
import { IconTile } from '../onboarding/burnout/ui';
import { DailyCheckIn } from '../checkin/DailyCheckIn';
import { isSnowSeason, SnowCap } from '../../components/konan-holiday-event/HolidaySnow';

/**
 * Accueil, KONAN sérieux (fondateur, 2026-12-12 ; maquette « KONAN sérieux » validée) :
 * 1. ce qu'il faut travailler maintenant, avec un seul gros bouton « Continuer la leçon » ;
 * 2. le prochain devoir et la préparation de ses chapitres ;
 * 3. le programme du jour ;
 * 4. une ligne pour la ligue, une ligne pour poser une question à KONÉ (Pro / Plus).
 * Plus de mascotte qui parle, de bulle ni de chemin façon jeu : le chemin complet du chapitre est dans Matières.
 * Design « aube » (fondateur, 2026-12-14) : en-tête au ciel de l'heure avec la peluche KONAN qui suit le doigt
 * (sans parler), cartes blanches nettes, gros bouton en relief, blocs qui arrivent l'un après l'autre.
 */

interface Props {
  userId: string;
  grade: CurriculumGradeLevel | null;
  studentName: string;
  classLabel?: string;
  onLaunchLesson: (args: LaunchLessonArgs) => void;
  onOpenSubject: (key: string) => void;
  onToast?: (message: string) => void;
  /** Programme du jour : matières et emploi du temps de l'élève. */
  subjects?: Subject[];
  classSlots?: ClassSlot[];
  onImportSchedule?: () => void;
  /** Page d'un devoir. */
  onOpenHomework?: (subjectKey: string, homeworkId: string) => void;
  /** Onglet EDT (pour noter un devoir). */
  onOpenSchedule?: () => void;
  /** Ligue de la semaine (null : élève hors ligue). */
  league?: { divisionName: string; rank: number | null; size: number } | null;
  onOpenLeague?: () => void;
  /** KONÉ (Pro / Plus) : absent si l'élève n'y a pas accès. */
  onAskKone?: () => void;
  /** Rythme validé à l'accueil anti-burnout : carte « Ton rythme » (règle du jour) */
  rhythmPlan?: BurnoutPlan;
  /** Offre de l'élève : prénom doré (Pro) ou multicolore (Plus) dans l'en-tête */
  planTier?: 'free' | 'pro' | 'plus';
  /** Notification « Pour demain » touchée : matière dont la mini-leçon s'ouvre tout de suite */
  openQuestKey?: string | null;
  onQuestKeyConsumed?: () => void;
}

/** Matière affichée à l'accueil : la dernière travaillée, sinon la première qui a une leçon à faire. */
function pickCard(cards: SubjectCardModel[], key: string | null): SubjectCardModel | undefined {
  return cards.find((c) => c.key === key) || cards.find((c) => c.next) || cards[0];
}

/** Leçon à faire dans le chapitre : la prochaine nouvelle, sinon une ouverte, sinon la plus faible. */
function pickPoint(points: PointNode[]): PointNode | undefined {
  return points.find((p) => p.status === 'next')
    || points.find((p) => p.status === 'open' && p.score === null)
    || [...points].filter((p) => p.status !== 'locked').sort((a, b) => (a.score ?? 0) - (b.score ?? 0))[0];
}

/**
 * « Pour demain » : la mini-leçon à REVOIR dans une matière (fondateur, 2026-12-25 : revoir la dernière leçon
 * faite en classe). Volet travaillé en dernier (sinon le premier positionné), chapitre où en est le prof,
 * puis la leçon à faire dans ce chapitre (la prochaine, sinon la plus faible). null : prof pas encore indiqué.
 */
function reviewTarget(card: SubjectCardModel): { volet: SubjectCardModel['tracks'][number]['volet']; pointId: string } | null {
  const last = readLastVolet(card.key);
  const track = card.tracks.find((t) => t.positioned && t.volet === last) || card.tracks.find((t) => t.positioned);
  if (!track) return null;
  const chapter = track.chapters.find((c) => c.status === 'current') || [...track.chapters].reverse().find((c) => c.status === 'open' || c.status === 'done');
  const point = chapter ? pickPoint(chapter.points) : undefined;
  return point ? { volet: track.volet, pointId: point.id } : null;
}

/** Prochain devoir (aujourd'hui ou plus tard), le plus proche d'abord ; `ask` : question du dimanche à poser. */
function useNextHomework(userId: string): { next: HomeworkItem | null; ask: boolean } {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const refresh = () => setTick((n) => n + 1);
    window.addEventListener(HOMEWORK_EVENT, refresh);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.removeEventListener(HOMEWORK_EVENT, refresh);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);
  return useMemo(() => {
    const upcoming = listHomework(userId).filter((h) => daysUntil(h.date) >= 0).sort((a, b) => a.date.localeCompare(b.date));
    return { next: upcoming[0] || null, ask: tomorrowPlanMode() && shouldAskWeekHomework(userId) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, tick]);
}

export const HomeV2: React.FC<Props> = ({
  userId, grade, studentName, classLabel, onLaunchLesson, onOpenSubject, onToast, subjects, classSlots, onImportSchedule,
  onOpenHomework, onOpenSchedule, league, onOpenLeague, onAskKone, rhythmPlan, planTier, openQuestKey, onQuestKeyConsumed,
}) => {
  const { cards, failed, refresh } = useSubjectCards(userId, grade);
  const [key] = useState<string | null>(() => readLastSubject());
  const [profOpen, setProfOpen] = useState(false);
  const { next: homework, ask: askWeek } = useNextHomework(userId);
  // « Pour demain » : noter un devoir sans quitter l'accueil
  const quickHomework = tomorrowPlanMode() && Boolean(subjects && classSlots);
  const [noting, setNoting] = useState(false);
  const noteHomework = quickHomework ? () => setNoting(true) : onOpenSchedule;

  const card = useMemo(() => (cards ? pickCard(cards, key) : undefined), [cards, key]);
  // Volet sur lequel l'élève travaille (s'il lui reste des leçons), sinon le moins avancé
  const lastVolet = card ? readLastVolet(card.key) : null;
  const track = card
    ? card.tracks.find((t) => t.volet === lastVolet && t.next) || card.tracks.find((t) => t.volet === card.next?.volet) || card.tracks.find((t) => !t.positioned) || card.tracks[0]
    : undefined;
  const chapter = track ? track.chapters.find((c) => c.status === 'current') || track.chapters.find((c) => c.status === 'open') || track.chapters[track.chapters.length - 1] : undefined;
  const point = chapter ? pickPoint(chapter.points) : undefined;
  const firstName = (studentName || '').trim().split(/\s+/)[0];
  const homeworkCard = homework && cards ? cards.find((c) => c.key === homework.subjectKey) : undefined;
  const readiness = useMemo(() => {
    if (!homework || !homeworkCard) return null;
    try { return buildRevisionPlan(userId, homeworkCard, homework).readiness; } catch { return null; }
  }, [userId, homework, homeworkCard]);

  // « Pour demain » : une ligne ouvre la page du devoir, ou directement la mini-leçon à revoir
  const openQuest = (q: Pick<QuestProgress, 'subjectKey' | 'homework'>) => {
    if (q.homework) { onOpenHomework?.(q.subjectKey, q.homework.id); return; }
    const target = cards?.find((c) => c.key === q.subjectKey);
    if (!target) return;
    const review = reviewTarget(target);
    if (!review) { onOpenSubject(target.key); return; } // prof pas encore indiqué : la matière le demande
    rememberLastSubject(target.key);
    onLaunchLesson({ card: target, volet: review.volet, pointId: review.pointId });
  };
  // Arrivée par la notification « Pour demain » : la mini-leçon (ou le devoir) s'ouvre dès que les cours sont prêts
  const openQuestRef = useRef(openQuest);
  useEffect(() => { openQuestRef.current = openQuest; });
  useEffect(() => {
    if (!openQuestKey || !cards) return;
    onQuestKeyConsumed?.();
    const quest = savedDailyQuests(userId)?.quests.find((q) => q.subjectKey === openQuestKey);
    // Devoir de cette matière dans les 7 jours (même si la quête du jour n'est pas encore calculée) : sa page
    const hw = quest?.homework
      || listHomework(userId, openQuestKey).find((h) => daysUntil(h.date) >= 1 && daysUntil(h.date) <= 7);
    openQuestRef.current(hw ? { subjectKey: openQuestKey, homework: { id: hw.id, kind: hw.kind, date: hw.date } } : { subjectKey: openQuestKey });
  }, [openQuestKey, cards, userId, onQuestKeyConsumed]);

  if (!grade) {
    return <Notice title="Indique ta classe" text="KONAN a besoin de ta classe exacte (ex : Tle D, 1re A1) pour t'ouvrir tes cours. Change-la depuis ton profil." />;
  }
  if (failed) return <Notice title="Connexion trop faible" text="Les cours n'ont pas pu être chargés. Vérifie ta connexion puis reviens ici." />;
  if (!cards) return <ListSkeleton />;
  if (!card || !track) return <Notice title="Cours en préparation" text="Les cours guidés de ta classe arrivent bientôt sur KONAN." />;

  const launch = (pointId: string) => {
    rememberLastSubject(card.key);
    onLaunchLesson({ card, volet: track.volet, pointId });
  };
  const subjectLine = `${card.title}${card.tracks.length > 1 && track.positioned ? ` · ${track.name}` : ''}`;
  const started = Boolean(chapter?.points.some((p) => p.status === 'done'));

  return (
    <div className="k-stagger mx-auto w-full max-w-xl space-y-4">
      {/* Ciel de l'heure, bonjour, bougie du jour et peluche KONAN */}
      <HomeHero userId={userId} firstName={firstName} classLabel={classLabel} plan={planTier} />

      {/* Ton rythme : indice du jour, séances ratées, rattrapage */}
      {rhythmPlan && <RhythmCard userId={userId} plan={rhythmPlan} />}

      {/* À travailler maintenant */}
      <section className="k-card p-5" aria-label="À travailler maintenant">
        <div className="flex items-center gap-3.5">
          <SubjectTile glyph={card.glyph} color={card.color} size={54} />
          <div className="min-w-0">
            <p className="k-label">À travailler maintenant</p>
            <p className="mt-0.5 line-clamp-2 font-display text-[19px] font-black leading-tight text-slate-900 dark:text-white">{subjectLine}</p>
          </div>
        </div>
        {track.positioned && chapter ? (
          <>
            <p className="mt-4 text-[12.5px] font-bold text-slate-500 dark:text-slate-400">Chapitre {chapter.number}</p>
            <h2 className="mt-0.5 font-display text-[21px] font-extrabold leading-snug text-slate-900 dark:text-white">
              <MathRenderer text={chapter.title} />
            </h2>
            {point && (
              <p className="mt-1.5 text-[14px] leading-snug text-slate-600 dark:text-slate-300">
                Leçon {point.index + 1} sur {chapter.points.length} · <MathRenderer text={point.title} />
              </p>
            )}
            <div className="mt-4 flex items-center gap-3">
              <div className="k-bar flex-1" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={chapter.percent} aria-label="Maîtrise du chapitre">
                {chapter.percent > 0 && <i style={{ width: `${chapter.percent}%`, background: card.color }} />}
              </div>
              <span className="shrink-0 font-display text-[15px] font-black tabular-nums" style={{ color: card.color }}>{chapter.percent} %</span>
            </div>
            {point ? (
              <button type="button" onClick={() => launch(point.id)} className="k-btn relative mt-5">
                {isSnowSeason() && <SnowCap height={17} overhang={6} bumps={8} className="inset-x-1" drips={[20, 56, 80]} />}
                <Play className="h-[18px] w-[18px] fill-current" aria-hidden="true" />
                {started ? 'Continuer la leçon' : 'Commencer la leçon'}
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => onOpenSubject(card.key)}
              className="mt-3 w-full py-1.5 text-[14px] font-bold text-blue-600 hover:underline dark:text-blue-300 cursor-pointer"
            >
              Voir toutes les leçons du chapitre
            </button>
          </>
        ) : (
          <>
            <p className="mt-4 text-[14.5px] leading-relaxed text-slate-700 dark:text-slate-300">
              Ton prof en est à quel chapitre ? Réponds une fois : KONAN ouvre les chapitres déjà vus en classe.
            </p>
            <button type="button" onClick={() => setProfOpen(true)} className="k-btn mt-5">
              Répondre
            </button>
          </>
        )}
      </section>

      {/* Prochain devoir */}
      <section className="k-card p-5" aria-label="Prochain devoir">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-[18px] font-black text-slate-900 dark:text-white">Prochain devoir</h2>
          <span className="flex items-center gap-3">
            {quickHomework && homework && (
              <button type="button" onClick={() => setNoting(true)} className="inline-flex items-center gap-1 text-[13px] font-bold text-blue-600 hover:underline dark:text-blue-300 cursor-pointer">
                <Plus className="h-4 w-4" aria-hidden="true" /> Noter
              </button>
            )}
            {onOpenSchedule && (
              <button type="button" onClick={onOpenSchedule} className="text-[13px] font-bold text-blue-600 hover:underline dark:text-blue-300 cursor-pointer">
                Mes devoirs
              </button>
            )}
          </span>
        </div>
        {/* Dimanche : une seule question, pour que KONAN connaisse les devoirs de la semaine */}
        {askWeek && (
          <div className="mt-3 rounded-2xl border border-blue-200 bg-blue-50/70 p-3.5 dark:border-blue-400/25 dark:bg-blue-500/10">
            <p className="text-[15px] font-bold leading-snug text-slate-900 dark:text-white">Des devoirs ou des interros cette semaine{'\u00a0'}?</p>
            <p className="mt-0.5 text-[13px] leading-snug text-slate-600 dark:text-slate-400">Dis-le à KONAN : il les prépare en premier, le soir d’avant.</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button type="button" onClick={() => setNoting(true)} className="min-h-[44px] rounded-xl bg-blue-600 text-[14px] font-bold text-white shadow-[0_3px_0_#1D4ED8] active:translate-y-[2px] active:shadow-[0_1px_0_#1D4ED8] cursor-pointer">
                Oui, j’en ai
              </button>
              <button type="button" onClick={() => answerWeekHomework(userId)} className="k-tile min-h-[44px] rounded-xl text-[14px] font-bold cursor-pointer">
                Non, rien
              </button>
            </div>
          </div>
        )}
        {homework ? (
          <button
            type="button"
            onClick={() => onOpenHomework?.(homework.subjectKey, homework.id)}
            className="mt-3 flex w-full items-center gap-3.5 text-left cursor-pointer"
          >
            <DateTile ymd={homework.date} />
            <span className="block min-w-0 flex-1">
              <span className="block text-[15.5px] font-bold leading-snug text-slate-900 dark:text-white">
                {HOMEWORK_KIND_LABEL[homework.kind]} de {homeworkCard?.title || homework.subjectTitle || 'matière'}
              </span>
              <span className="mt-0.5 block text-[13px] text-slate-600 dark:text-slate-400">{whenLabel(homework.date)}</span>
              {readiness !== null && (
                <span className="mt-2 flex items-center gap-2.5">
                  <span className="k-bar block flex-1" style={{ height: 8 }}>
                    {readiness > 0 && <i style={{ width: `${readiness}%`, background: '#F59E0B' }} />}
                  </span>
                  <span className="shrink-0 text-[12.5px] font-bold text-amber-700 dark:text-amber-400">Prêt à {readiness} %</span>
                </span>
              )}
            </span>
            <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
          </button>
        ) : askWeek ? null : (
          <button
            type="button"
            onClick={noteHomework}
            disabled={!noteHomework}
            className="mt-3 flex w-full items-center gap-3 rounded-2xl border border-dashed border-blue-200 bg-blue-50/70 px-3.5 py-3 text-left cursor-pointer disabled:cursor-default dark:border-blue-400/25 dark:bg-blue-500/10"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm dark:bg-white/10 dark:text-blue-300">
              <CalendarPlus className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-[13.5px] leading-snug text-slate-700 dark:text-slate-300">
              {quickHomework
                ? 'Un devoir ou une interro à venir ? Note-le ici : KONAN le prépare en premier.'
                : 'Un devoir ou une interro à venir ? Note-le dans l’EDT : KONAN prépare ton plan de révision.'}
            </span>
          </button>
        )}
      </section>

      {/* Programme du jour */}
      {subjects && classSlots && (
        <DailyQuestsCard userId={userId} grade={grade} subjects={subjects} classSlots={classSlots} rhythmPlan={rhythmPlan} onImportSchedule={onImportSchedule} onOpenHomework={onOpenHomework} onOpenQuest={openQuest} />
      )}

      {/* Ligue et KONÉ : deux tuiles */}
      {(league && onOpenLeague) || onAskKone ? (
        <div className="grid grid-cols-2 gap-3">
          {league && onOpenLeague && (
            <button type="button" onClick={onOpenLeague} className={`k-card flex flex-col items-start p-4 text-left cursor-pointer ${onAskKone ? '' : 'col-span-2'}`}>
              <IconTile tone="amber" icon={Trophy} size={42} />
              <span className="mt-3 font-display text-[16px] font-black leading-tight text-slate-900 dark:text-white">Ligue {league.divisionName}</span>
              <span className="mt-0.5 text-[12.5px] leading-snug text-slate-600 dark:text-slate-400">
                {league.rank ? `${league.rank}${league.rank === 1 ? 'er' : 'e'} sur ${league.size} cette semaine` : 'Classement de la semaine'}
              </span>
            </button>
          )}
          {onAskKone && (
            <button type="button" onClick={onAskKone} className={`k-card flex flex-col items-start p-4 text-left cursor-pointer ${league && onOpenLeague ? '' : 'col-span-2'}`}>
              <IconTile tone="violet" icon={MessageCircleQuestion} size={42} />
              <span className="mt-3 font-display text-[16px] font-black leading-tight text-slate-900 dark:text-white">Demander à KONÉ</span>
              <span className="mt-0.5 text-[12.5px] leading-snug text-slate-600 dark:text-slate-400">Une question sur un cours</span>
            </button>
          )}
        </div>
      ) : null}

      {noting && subjects && classSlots && (
        <QuickHomeworkFlow
          userId={userId}
          grade={grade}
          cards={cards}
          subjects={subjects}
          classSlots={classSlots}
          onClose={() => setNoting(false)}
          onSaved={(_hw, message) => { setNoting(false); onToast?.(message); }}
        />
      )}

      {profOpen && (
        <TeacherPositionSheet
          userId={userId}
          grade={grade}
          card={card}
          onClose={() => setProfOpen(false)}
          onSaved={() => { setProfOpen(false); refresh(); }}
        />
      )}

      {/* « Comment était ta journée ? » : après une journée chargée, 16 h 30 – 21 h 30, au plus une fois en 48 h */}
      <DailyCheckIn userId={userId} classSlots={classSlots} classLabel={classLabel} />
    </div>
  );
};

/** Date d'un devoir en petite page de calendrier : jour de la semaine en haut, numéro en grand. */
const DateTile: React.FC<{ ymd: string }> = ({ ymd }) => {
  const [y, m, d] = ymd.split('-').map(Number);
  const date = new Date(y, (m || 1) - 1, d || 1);
  const day = date.toLocaleDateString('fr-FR', { weekday: 'short' }).replace('.', '').toUpperCase();
  return (
    <span className="flex w-[52px] shrink-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-center shadow-sm dark:border-white/10 dark:bg-white/5" aria-hidden="true">
      <span className="bg-orange-500 py-0.5 text-[10.5px] font-black tracking-wider text-white">{day}</span>
      <span className="py-1 font-display text-[22px] font-black leading-none text-slate-900 dark:text-white" style={{ paddingTop: 6, paddingBottom: 7 }}>{d}</span>
    </span>
  );
};
const Notice: React.FC<{ title: string; text: string }> = ({ title, text }) => (
  <div className="mx-auto mt-10 max-w-sm rounded-xl border border-slate-200 bg-white p-6 text-center dark:border-slate-800 dark:bg-slate-900">
    <h2 className="text-[17px] font-bold text-slate-900 dark:text-white">{title}</h2>
    <p className="mt-1.5 text-[13.5px] leading-snug text-slate-600 dark:text-slate-400">{text}</p>
  </div>
);
