import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronRight, MapPin, Play } from 'lucide-react';
import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import type { SubjectCardModel } from '../../lib/curriculum/mastery';
import { CANDLE_EVENT, getCandleSnapshot, type CandleSnapshot } from '../../lib/candle';
import { soundFX } from '../../lib/audioEffects';
import { KonanCube } from '../../components/common/KonanCube';
import { MathRenderer } from '../../components/common/MathRenderer';
import { AnimatedPercent, MasteryBar, SubjectGlyph } from './SubjectGlyph';
import { LessonPath } from './LessonPath';
import { TeacherPositionSheet } from './TeacherPositionSheet';
import { ListSkeleton, type LaunchLessonArgs } from './MatieresV2';
import { readLastSubject, rememberLastSubject, useSubjectCards } from './useSubjectCards';
import { KoneNudgeBubble } from './KoneNudgeBubble';
import { DailyQuestsCard } from './DailyQuests';
import type { ClassSlot, Subject } from '../../types';
import { closeKoneNudge, nudgeTargetPoint, pickKoneNudge, type KoneNudge } from '../../lib/koneNudge';

interface Props {
  userId: string;
  grade: CurriculumGradeLevel | null;
  studentName: string;
  onLaunchLesson: (args: LaunchLessonArgs) => void;
  onOpenSubject: (key: string) => void;
  onToast?: (message: string) => void;
  /** Quêtes du jour : matières et emploi du temps de l'élève. */
  subjects?: Subject[];
  classSlots?: ClassSlot[];
  onImportSchedule?: () => void;
}

const click = () => { try { soundFX.playClick(); } catch { /* son indisponible */ } };

/** Matière affichée à l'accueil : la dernière travaillée, sinon la première qui a une leçon à faire. */
function pickCard(cards: SubjectCardModel[], key: string | null): SubjectCardModel | undefined {
  return cards.find((c) => c.key === key) || cards.find((c) => c.next) || cards[0];
}

/** Ce que KONAN dit sous le chemin : la prochaine étape, et la bougie du jour. */
function mascotLine(card: SubjectCardModel, candle: CandleSnapshot): string {
  let line: string;
  if (!card.started) line = `Dis-moi où en est ton prof en ${card.title} : j'ouvre les chapitres déjà vus en classe.`;
  else if (card.next) line = `Prochaine étape : « ${card.next.pointTitle} ». Une mini-leçon, quelques minutes.`;
  else line = `Tu as parcouru tout le programme de ${card.title}. Refais les mini-leçons où ton score est le plus bas.`;
  if (!candle.litToday) return `${line} Ta bougie est éteinte aujourd'hui : une mini-leçon suffit pour l'allumer.`;
  if (candle.level < 3) return `${line} Une mini-leçon dans une autre matière fera grandir ta flamme.`;
  return line;
}

export const HomeV2: React.FC<Props> = ({ userId, grade, studentName, onLaunchLesson, onOpenSubject, onToast, subjects, classSlots, onImportSchedule }) => {
  const { cards, failed, refresh } = useSubjectCards(userId, grade);
  const [key, setKey] = useState<string | null>(() => readLastSubject());
  const [profOpen, setProfOpen] = useState(false);
  const [candle, setCandle] = useState<CandleSnapshot>(() => getCandleSnapshot(userId));

  useEffect(() => {
    const update = () => setCandle(getCandleSnapshot(userId));
    update();
    window.addEventListener(CANDLE_EVENT, update);
    document.addEventListener('visibilitychange', update);
    return () => {
      window.removeEventListener(CANDLE_EVENT, update);
      document.removeEventListener('visibilitychange', update);
    };
  }, [userId]);

  const card = useMemo(() => (cards ? pickCard(cards, key) : undefined), [cards, key]);
  const track = card ? card.tracks.find((t) => t.volet === card.next?.volet) || card.tracks.find((t) => !t.positioned) || card.tracks[0] : undefined;
  const chapter = track ? track.chapters.find((c) => c.status === 'current') || track.chapters.find((c) => c.status === 'open') || track.chapters[track.chapters.length - 1] : undefined;
  const firstName = (studentName || '').trim().split(/\s+/)[0];

  // Lot F : KONÉ relance une matière délaissée (au plus une fois tous les 2-3 jours)
  const [nudge, setNudge] = useState<KoneNudge | null>(null);
  const launchAfterProf = useRef(false);
  useEffect(() => {
    setNudge(cards && cards.length > 1 ? pickKoneNudge(userId, firstName, cards) : null);
  }, [cards, userId, firstName]);

  const nudgeLater = () => { click(); closeKoneNudge(userId); setNudge(null); };
  const nudgeLaunch = () => {
    click();
    const target = cards?.find((c) => c.key === nudge?.laggardKey);
    closeKoneNudge(userId);
    setNudge(null);
    if (!target) return;
    rememberLastSubject(target.key);
    setKey(target.key);
    const point = nudgeTargetPoint(target);
    if (point) onLaunchLesson({ card: target, volet: point.volet, pointId: point.pointId });
    else { launchAfterProf.current = true; setProfOpen(true); } // pas encore commencée : « Ton prof en est où ? » d'abord
  };
  const afterProfSaved = async () => {
    setProfOpen(false);
    refresh();
    if (!launchAfterProf.current || !card || !grade) return;
    launchAfterProf.current = false;
    try {
      const { buildSubjectCardModel } = await import('../../lib/curriculum/mastery');
      const fresh = buildSubjectCardModel(userId, grade, card);
      const point = nudgeTargetPoint(fresh);
      if (point) onLaunchLesson({ card: fresh, volet: point.volet, pointId: point.pointId });
    } catch { /* l'accueil affiche la matière avec CONTINUER */ }
  };

  if (!grade) {
    return (
      <Notice title="Indique ta classe" text="KONAN a besoin de ta classe exacte (ex : Tle D, 1re A1) pour t'ouvrir tes cours. Change-la depuis ton profil." />
    );
  }
  if (failed) return <Notice title="Connexion trop faible" text="Les cours n'ont pas pu être chargés. Vérifie ta connexion puis reviens ici." />;
  if (!cards) return <ListSkeleton />;
  if (!card || !track) return <Notice title="Cours en préparation" text="Les cours guidés de ta classe arrivent bientôt sur KONAN." />;

  const launch = (pointId: string, volet = track.volet) => {
    rememberLastSubject(card.key);
    onLaunchLesson({ card, volet, pointId });
  };

  return (
    <div className="mx-auto w-full max-w-xl">
      {firstName && (
        <p className="mb-3 px-1 text-[13px] font-semibold text-slate-500 dark:text-slate-400">Bonjour {firstName}</p>
      )}

      {nudge && (
        <KoneNudgeBubble
          nudge={nudge}
          color={cards.find((c) => c.key === nudge.laggardKey)?.color || '#2563EB'}
          onLaunch={nudgeLaunch}
          onLater={nudgeLater}
        />
      )}

      {/* Choix rapide de la matière */}
      {cards.length > 1 && (
        <div className="-mx-3 mb-3 flex gap-2 overflow-x-auto px-3 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="tablist" aria-label="Matières">
          {cards.map((c) => {
            const active = c.key === card.key;
            return (
              <button
                key={c.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => { click(); setKey(c.key); rememberLastSubject(c.key); }}
                className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12.5px] font-bold transition-colors cursor-pointer ${
                  active
                    ? 'border-transparent bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: c.color }} aria-hidden="true" />
                {c.title}
              </button>
            );
          })}
        </div>
      )}

      {/* Carte de la matière (croquis : « MATHÉMATIQUES · Chapitre 1 ») */}
      <button
        type="button"
        onClick={() => { click(); onOpenSubject(card.key); }}
        className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-[0_1px_2px_rgba(15,23,42,0.05)] dark:border-slate-800 dark:bg-slate-900 cursor-pointer"
      >
        <SubjectGlyph glyph={card.glyph} color={card.color} size="lg" />
        <span className="min-w-0 flex-1">
          <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em]" style={{ color: card.color }}>
            {card.title}{card.tracks.length > 1 && track.positioned ? ` · ${track.name}` : ''}
          </span>
          <span className="mt-0.5 block truncate text-[16px] font-extrabold text-slate-900 dark:text-white">
            {chapter && track.positioned ? <>Chapitre {chapter.number} · <MathRenderer text={chapter.title} /></> : 'Pas encore commencé'}
          </span>
          {chapter && track.positioned && (
            <span className="mt-2 flex items-center gap-2">
              <MasteryBar percent={chapter.percent} color={card.color} className="flex-1" memoryKey={`ch:${chapter.id}`} />
              <span className="text-[12px] font-extrabold tabular-nums text-slate-600 dark:text-slate-300"><AnimatedPercent percent={chapter.percent} memoryKey={`ch:${chapter.id}`} /> %</span>
            </span>
          )}
        </span>
        <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
      </button>

      {/* Chemin des mini-leçons du chapitre en cours */}
      <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-4 pt-4 dark:border-slate-800 dark:bg-slate-900">
        {track.positioned && chapter ? (
          <LessonPath
            points={chapter.points}
            color={card.color}
            onOpen={(p) => { click(); launch(p.id); }}
            onLocked={() => onToast?.('Termine d’abord la mini-leçon précédente.')}
          />
        ) : (
          <div className="pb-5 pt-1 text-center">
            <MapPin className="mx-auto h-6 w-6" style={{ color: card.color }} />
            <h2 className="mt-2 text-[16px] font-extrabold text-slate-900 dark:text-white">Ton prof en est à quel chapitre ?</h2>
            <p className="mx-auto mt-1 max-w-xs text-[13px] leading-snug text-slate-600 dark:text-slate-400">
              Réponds une fois : KONAN ouvre les chapitres déjà vus en classe.
            </p>
            <button type="button" onClick={() => { click(); setProfOpen(true); }} className="mt-4 rounded-xl px-5 py-2.5 text-[13px] font-extrabold text-white cursor-pointer" style={{ backgroundColor: card.color }}>
              Répondre
            </button>
          </div>
        )}
      </section>

      {/* KONAN parle */}
      <div className="mt-4 flex items-end gap-2.5">
        <div className="shrink-0 pb-0.5"><KonanCube size={40} showStars={false} glow={false} /></div>
        <p className="relative flex-1 rounded-2xl rounded-bl-md border border-slate-200 bg-white px-3.5 py-2.5 text-[13.5px] font-semibold leading-snug text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
          <MathRenderer text={mascotLine(card, candle)} />
        </p>
      </div>

      {card.next && track.positioned && (
        <button
          type="button"
          onClick={() => { click(); launch(card.next!.pointId, card.next!.volet); }}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 py-3.5 text-[14px] font-extrabold tracking-wide text-white shadow-[0_3px_0_0_#1E40AF] hover:bg-blue-700 active:translate-y-px cursor-pointer"
        >
          <Play className="h-4 w-4 fill-current" /> CONTINUER
        </button>
      )}

      {/* Quêtes du jour : 3 quêtes en minutes par matière, qui avancent toutes seules */}
      {subjects && classSlots && (
        <div className="pb-28">
          <DailyQuestsCard userId={userId} grade={grade} subjects={subjects} classSlots={classSlots} onImportSchedule={onImportSchedule} />
        </div>
      )}

      {profOpen && (
        <TeacherPositionSheet
          userId={userId}
          grade={grade}
          card={card}
          onClose={() => { launchAfterProf.current = false; setProfOpen(false); }}
          onSaved={afterProfSaved}
        />
      )}
    </div>
  );
};

const Notice: React.FC<{ title: string; text: string }> = ({ title, text }) => (
  <div className="mx-auto mt-10 max-w-sm rounded-2xl border border-slate-200 bg-white p-6 text-center dark:border-slate-800 dark:bg-slate-900">
    <h2 className="text-[17px] font-extrabold text-slate-900 dark:text-white">{title}</h2>
    <p className="mt-1.5 text-[13.5px] leading-snug text-slate-600 dark:text-slate-400">{text}</p>
  </div>
);
