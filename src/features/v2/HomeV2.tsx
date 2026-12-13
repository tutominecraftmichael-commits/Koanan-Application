import React, { useEffect, useMemo, useState } from 'react';
import { CalendarPlus, ChevronRight, MessageCircleQuestion, Trophy } from 'lucide-react';
import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import type { PointNode, SubjectCardModel } from '../../lib/curriculum/mastery';
import { MathRenderer } from '../../components/common/MathRenderer';
import { TeacherPositionSheet } from './TeacherPositionSheet';
import { ListSkeleton, type LaunchLessonArgs } from './MatieresV2';
import { readLastSubject, readLastVolet, rememberLastSubject, useSubjectCards } from './useSubjectCards';
import { DailyQuestsCard } from './DailyQuests';
import { buildRevisionPlan, daysUntil, HOMEWORK_EVENT, HOMEWORK_KIND_LABEL, listHomework, whenLabel, type HomeworkItem } from '../../lib/homework';
import type { BurnoutPlan, ClassSlot, Subject } from '../../types';
import { RhythmCard } from './RhythmCard';

/**
 * Accueil, KONAN sérieux (fondateur, 2026-12-12 ; maquette « KONAN sérieux » validée) :
 * 1. ce qu'il faut travailler maintenant, avec un seul gros bouton « Continuer la leçon » ;
 * 2. le prochain devoir et la préparation de ses chapitres ;
 * 3. le programme du jour ;
 * 4. une ligne pour la ligue, une ligne pour poser une question à KONÉ (Pro / Plus).
 * Plus de mascotte qui parle, de bulle ni de chemin façon jeu : le chemin complet du chapitre est dans Matières.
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

/** Prochain devoir (aujourd'hui ou plus tard), le plus proche d'abord. */
function useNextHomework(userId: string): HomeworkItem | null {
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
    return upcoming[0] || null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, tick]);
}

const cardBox = 'rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900';
const label = 'text-[12px] font-semibold uppercase tracking-[0.06em] text-slate-600 dark:text-slate-400';

export const HomeV2: React.FC<Props> = ({
  userId, grade, studentName, classLabel, onLaunchLesson, onOpenSubject, subjects, classSlots, onImportSchedule,
  onOpenHomework, onOpenSchedule, league, onOpenLeague, onAskKone, rhythmPlan,
}) => {
  const { cards, failed, refresh } = useSubjectCards(userId, grade);
  const [key] = useState<string | null>(() => readLastSubject());
  const [profOpen, setProfOpen] = useState(false);
  const homework = useNextHomework(userId);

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
    <div className="mx-auto w-full max-w-xl space-y-4 pb-28">
      {/* Bonjour */}
      <header className="px-1">
        <h1 className="text-[22px] font-bold tracking-tight text-slate-900 dark:text-white">{firstName ? `Bonjour ${firstName}` : 'Bonjour'}</h1>
        {classLabel && <p className="mt-0.5 text-[13.5px] text-slate-600 dark:text-slate-400">{classLabel}</p>}
      </header>

      {/* Ton rythme : indice du jour, séances ratées, rattrapage */}
      {rhythmPlan && <RhythmCard userId={userId} plan={rhythmPlan} />}

      {/* À travailler maintenant */}
      <section className={`${cardBox} p-4`} aria-label="À travailler maintenant">
        <p className={label}>À travailler maintenant</p>
        {track.positioned && chapter ? (
          <>
            <h2 className="mt-2 text-[19px] font-bold leading-snug text-slate-900 dark:text-white">
              {subjectLine} · <MathRenderer text={chapter.title} />
            </h2>
            {point && (
              <p className="mt-1 text-[14px] text-slate-700 dark:text-slate-300">
                Leçon {point.index + 1} sur {chapter.points.length} : <MathRenderer text={point.title} />
              </p>
            )}
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={chapter.percent} aria-label="Maîtrise du chapitre">
              <div className="h-full rounded-full bg-blue-600 dark:bg-blue-500" style={{ width: `${chapter.percent}%` }} />
            </div>
            <p className="mt-1.5 text-[12.5px] text-slate-600 dark:text-slate-400">Chapitre {chapter.number} maîtrisé à {chapter.percent} %</p>
            {point ? (
              <button
                type="button"
                onClick={() => launch(point.id)}
                className="mt-4 w-full rounded-lg bg-blue-600 py-3.5 text-[16px] font-semibold text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer"
              >
                {started ? 'Continuer la leçon' : 'Commencer la leçon'}
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => onOpenSubject(card.key)}
              className="mt-2 w-full py-2 text-[14px] font-semibold text-blue-600 hover:underline dark:text-blue-400 cursor-pointer"
            >
              Voir toutes les leçons du chapitre
            </button>
          </>
        ) : (
          <>
            <h2 className="mt-2 text-[19px] font-bold leading-snug text-slate-900 dark:text-white">{subjectLine}</h2>
            <p className="mt-1 text-[14px] leading-relaxed text-slate-700 dark:text-slate-300">
              Ton prof en est à quel chapitre ? Réponds une fois : KONAN ouvre les chapitres déjà vus en classe.
            </p>
            <button
              type="button"
              onClick={() => setProfOpen(true)}
              className="mt-4 w-full rounded-lg bg-blue-600 py-3.5 text-[16px] font-semibold text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer"
            >
              Répondre
            </button>
          </>
        )}
      </section>

      {/* Prochain devoir */}
      <section className={`${cardBox} p-4`} aria-label="Prochain devoir">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-[15px] font-bold text-slate-900 dark:text-white">Prochain devoir</h2>
          {onOpenSchedule && (
            <button type="button" onClick={onOpenSchedule} className="text-[13px] font-semibold text-blue-600 hover:underline dark:text-blue-400 cursor-pointer">
              Mes devoirs
            </button>
          )}
        </div>
        {homework ? (
          <button
            type="button"
            onClick={() => onOpenHomework?.(homework.subjectKey, homework.id)}
            className="mt-2 block w-full text-left cursor-pointer"
          >
            <p className="text-[15px] font-semibold text-slate-900 dark:text-white">
              {HOMEWORK_KIND_LABEL[homework.kind]} de {homeworkCard?.title || homework.subjectTitle || 'matière'}
            </p>
            <p className="mt-0.5 text-[13px] text-slate-600 dark:text-slate-400">{whenLabel(homework.date)}</p>
            {readiness !== null && (
              <div className="mt-2.5 flex items-center gap-3">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div className="h-full rounded-full bg-amber-600 dark:bg-amber-500" style={{ width: `${readiness}%` }} />
                </div>
                <span className="shrink-0 text-[13px] font-semibold text-amber-800 dark:text-amber-400">Prêt à {readiness} %</span>
              </div>
            )}
          </button>
        ) : (
          <button
            type="button"
            onClick={onOpenSchedule}
            disabled={!onOpenSchedule}
            className="mt-2 flex w-full items-center gap-3 text-left cursor-pointer disabled:cursor-default"
          >
            <CalendarPlus className="h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            <span className="text-[13.5px] text-slate-700 dark:text-slate-300">
              Un devoir ou une interro à venir ? Note-le dans l’EDT : KONAN prépare ton plan de révision.
            </span>
          </button>
        )}
      </section>

      {/* Programme du jour */}
      {subjects && classSlots && (
        <DailyQuestsCard userId={userId} grade={grade} subjects={subjects} classSlots={classSlots} rhythmPlan={rhythmPlan} onImportSchedule={onImportSchedule} onOpenHomework={onOpenHomework} />
      )}

      {/* Ligue et KONÉ : des lignes discrètes */}
      {(league && onOpenLeague) || onAskKone ? (
        <div className={`${cardBox} divide-y divide-slate-100 dark:divide-slate-800`}>
          {league && onOpenLeague && (
            <button type="button" onClick={onOpenLeague} className="flex w-full items-center gap-3 px-4 py-3.5 text-left hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer">
              <Trophy className="h-5 w-5 shrink-0 text-slate-600 dark:text-slate-400" aria-hidden="true" />
              <span className="min-w-0 flex-1 text-[14px] text-slate-800 dark:text-slate-200">
                <strong className="font-semibold">Ligue {league.divisionName}</strong>
                {league.rank ? ` · ${league.rank}${league.rank === 1 ? 'er' : 'e'} sur ${league.size} cette semaine` : ''}
              </span>
              <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
            </button>
          )}
          {onAskKone && (
            <button type="button" onClick={onAskKone} className="flex w-full items-center gap-3 px-4 py-3.5 text-left hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer">
              <MessageCircleQuestion className="h-5 w-5 shrink-0 text-slate-600 dark:text-slate-400" aria-hidden="true" />
              <span className="min-w-0 flex-1 text-[14px] text-slate-800 dark:text-slate-200">Poser une question à KONÉ</span>
              <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
            </button>
          )}
        </div>
      ) : null}

      {profOpen && (
        <TeacherPositionSheet
          userId={userId}
          grade={grade}
          card={card}
          onClose={() => setProfOpen(false)}
          onSaved={() => { setProfOpen(false); refresh(); }}
        />
      )}
    </div>
  );
};

const Notice: React.FC<{ title: string; text: string }> = ({ title, text }) => (
  <div className="mx-auto mt-10 max-w-sm rounded-xl border border-slate-200 bg-white p-6 text-center dark:border-slate-800 dark:bg-slate-900">
    <h2 className="text-[17px] font-bold text-slate-900 dark:text-white">{title}</h2>
    <p className="mt-1.5 text-[13.5px] leading-snug text-slate-600 dark:text-slate-400">{text}</p>
  </div>
);
