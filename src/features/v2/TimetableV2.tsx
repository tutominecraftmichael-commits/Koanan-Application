import React, { useEffect, useMemo, useState } from 'react';
import { BottomSheet, Layer } from './BottomSheet';
import { BookOpen, Camera, ChevronRight, ClipboardList, MapPin, Plus, User, X, Trash2 } from 'lucide-react';
import type { BurnoutPlan, ClassSlot, DayOfWeek, Subject } from '../../types';
import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import type { SubjectCardModel } from '../../lib/curriculum/mastery';
import { localYmd } from '../../lib/curriculum/reviewMemory';
import { addDays, weekdayOf } from '../../lib/studyOrganizer';
import { overlaps, toHHMM, toMinutes } from '../../lib/timetableLayout';
import { daysUntil, HOMEWORK_EVENT, HOMEWORK_QUEST_DAYS, homeworkTitle, listHomework, saveHomework, whenLabel, type HomeworkItem } from '../../lib/homework';
import { DailyQuestsList } from './DailyQuests';
import { classDaysByCard, holidayEvening } from '../../lib/dailyQuests';
import { holidayOn } from '../../lib/schoolCalendar';
import { HomeworkEditor } from './HomeworkView';
import { WeekTable } from './WeekTable';
import { useSubjectCards } from './useSubjectCards';
import { useScreenShape } from '../../lib/useScreenShape';

/**
 * Onglet EDT. KONAN sérieux (2026-12-12, maquette validée) :
 * - les jours en boutons, la journée choisie en liste « heure · matière » ;
 * - « Mes devoirs » : les devoirs à venir et « + Noter un devoir » ;
 * - le programme du jour (ce qu'il faut travailler ce soir pour le jour de cours suivant) ;
 * - « Ta méthode de travail » : appliquée automatiquement, plus de choix « Changer » (fondateur : « on ne doit
 *   pas changer, c'est appliqué automatiquement ») ;
 * - mise à jour par photo, cours modifiables un par un.
 */

interface Props {
  userId: string;
  grade: CurriculumGradeLevel | null;
  subjects: Subject[];
  classSlots: ClassSlot[];
  isDemoMode?: boolean;
  onUploadSchedule: () => void;
  onOpenSubject: (key: string) => void;
  /** Enregistre l'emploi du temps modifié (et une matière ajoutée à la main). */
  onSaveTimetable?: (subjects: Subject[], slots: ClassSlot[]) => void;
  /** Page d'un devoir (quête du devoir, ou devoir touché dans la journée). */
  onOpenHomework?: (subjectKey: string, homeworkId: string) => void;
  onToast?: (message: string) => void;
  /** Explication à KONÉ (Feynman) proposée à la fin de chaque leçon : KONAN Pro / Plus. */
  canExplain?: boolean;
  /** Rythme validé à l'accueil anti-burnout (créneau du soir, méthode de pause) */
  rhythmPlan?: BurnoutPlan;
}

/** Devoirs notés (tous), relus quand un devoir change. */
function useHomeworkList(userId: string): HomeworkItem[] {
  const [list, setList] = useState<HomeworkItem[]>(() => listHomework(userId));
  useEffect(() => {
    const update = () => setList(listHomework(userId));
    update();
    window.addEventListener(HOMEWORK_EVENT, update);
    return () => window.removeEventListener(HOMEWORK_EVENT, update);
  }, [userId]);
  return list;
}

const DAY_SHORT = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
const DAY_LONG = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const NEW_SUBJECT_COLORS = ['#2563EB', '#7C3AED', '#0D9488', '#16A34A', '#DC2626', '#B45309', '#0284C7', '#4F46E5', '#DB2777', '#65A30D'];

const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Jour de classe préparé le soir du jour `d` : le lendemain ; vendredi et samedi → lundi. */
const preparedDay = (d: number) => (d === 4 || d === 5 ? 0 : (d + 1) % 7);
/** « 8 h », « 10 h 10 ». */
const hh = (t: string) => { const m = toMinutes(t); return m === null ? t : `${Math.floor(m / 60)} h${m % 60 ? ` ${String(m % 60).padStart(2, '0')}` : ''}`; };

const card = 'rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 duo:rounded-[22px]';

export const TimetableV2: React.FC<Props> = ({ userId, grade, subjects, classSlots, isDemoMode, onUploadSchedule, onOpenSubject, onSaveTimetable, onOpenHomework, onToast, canExplain, rhythmPlan }) => {
  const shape = useScreenShape();
  const today = localYmd();
  const todayIdx = weekdayOf(today);
  const weekStart = addDays(today, -todayIdx);
  const [day, setDay] = useState<number>(todayIdx);
  const [editing, setEditing] = useState<ClassSlot | 'new' | null>(null);
  // « Ajouter » : choix « Un cours » / « Un devoir », puis la matière du devoir, puis le formulaire du devoir
  const [adding, setAdding] = useState<null | 'choice' | 'subject' | { card: SubjectCardModel }>(null);
  const { cards } = useSubjectCards(userId, grade);
  const homework = useHomeworkList(userId);
  const canEdit = !isDemoMode && Boolean(onSaveTimetable);
  const canAddHomework = !isDemoMode && Boolean(grade) && Boolean(onOpenHomework);
  const cardOf = (key: string) => cards?.find((c) => c.key === key);
  // Devoir : seulement une matière de l'emploi du temps (fondateur, 2026-12-10) ; sans EDT : toutes
  const pickCards = useMemo(() => {
    if (!cards) return null;
    const days = classDaysByCard(cards, subjects, classSlots, grade);
    const inEdt = cards.filter((c) => days[c.key]?.length);
    return inEdt.length ? inEdt : cards;
  }, [cards, subjects, classSlots, grade]);
  const upcoming = useMemo(
    () => homework.filter((h) => daysUntil(h.date) >= 0).sort((a, b) => a.date.localeCompare(b.date)),
    [homework],
  );
  const homeworkOn = (ymd: string) => homework.filter((h) => h.date === ymd);
  // Jour touché : sa date cette semaine (déjà passé → même jour la semaine prochaine)
  const dayYmd = addDays(weekStart, day);
  const proposedDate = dayYmd < today ? addDays(dayYmd, 7) : dayYmd;
  const subjectById = new Map(subjects.map((s) => [s.id, s]));
  const slotsOf = (d: number) => classSlots
    .filter((c) => c.dayOfWeek === d)
    .sort((a, b) => (toMinutes(a.startTime) ?? 0) - (toMinutes(b.startTime) ?? 0));
  // Vacances : ni cours ce jour-là, ni cours à préparer le soir
  const holiday = holidayOn(addDays(weekStart, day));
  const freeEvening = holidayEvening(addDays(weekStart, day));
  const daySlots = slotsOf(day);
  const holidayNow = holidayOn(today);
  const nextDay = preparedDay(day);
  const nextSlots = freeEvening ? [] : slotsOf(nextDay);
  const nextNames = [...new Set(nextSlots.map((c) => subjectById.get(c.subjectId)?.name).filter(Boolean))] as string[];
  const dateOf = (d: number) => Number(addDays(weekStart, d).slice(8));
  const isPast = day < todayIdx;
  const dayHomework = homeworkOn(dayYmd);
  const openAdd = () => { if (canEdit && canAddHomework) setAdding('choice'); else if (canEdit) setEditing('new'); else setAdding('subject'); };

  const holidayNote = holidayNow && classSlots.length > 0 ? (
        <p className={`${card} px-4 py-3 text-[14px] leading-snug text-slate-700 dark:text-slate-300`}>
          <span className="font-semibold text-slate-900 dark:text-white">
            {holidayNow.kind === 'vacances' ? 'Vacances' : 'Cours terminés'} jusqu’au {Number(holidayNow.to.slice(8))} {MONTHS[Number(holidayNow.to.slice(5, 7)) - 1]}.
          </span>{' '}
          Voici ta semaine habituelle{holidayNow.kind === 'vacances' ? ', pour la reprise' : ''}.
        </p>
  ) : null;

  const week = (
    <>
      {/* Le tableau de la semaine : cours + séances KONAN du soir (les en-têtes choisissent le jour) */}
      {(classSlots.length > 0 || rhythmPlan) && (
        <WeekTable
          userId={userId}
          grade={grade}
          subjects={subjects}
          classSlots={classSlots}
          cards={cards}
          plan={rhythmPlan}
          today={today}
          weekStart={weekStart}
          selected={day}
          onSelect={setDay}
          homeworkDays={new Set([0, 1, 2, 3, 4, 5, 6].filter((i) => homeworkOn(addDays(weekStart, i)).length > 0))}
        />
      )}

      {/* Les jours de la semaine (sans emploi du temps ni rythme : pas de tableau) */}
      {!(classSlots.length > 0 || rhythmPlan) && (
      <nav className="grid grid-cols-7 gap-1.5" aria-label="Jours de la semaine">
        {DAY_SHORT.map((label, i) => {
          const on = i === day;
          const isToday = i === todayIdx;
          const hasHomework = homeworkOn(addDays(weekStart, i)).length > 0;
          return (
            <button
              key={label}
              type="button"
              onClick={() => setDay(i)}
              aria-pressed={on}
              aria-label={`${cap(DAY_LONG[i])} ${dateOf(i)}${isToday ? ' (aujourd’hui)' : ''}${hasHomework ? ', devoir' : ''}`}
              className={`relative flex min-h-[48px] flex-col items-center justify-center rounded-lg border py-1.5 transition-colors cursor-pointer ${
                on
                  ? 'border-blue-600 bg-blue-600 text-white dark:border-blue-600 dark:bg-blue-600'
                  : isToday
                    ? 'border-blue-300 bg-white text-slate-900 dark:border-blue-500/50 dark:bg-slate-900 dark:text-white'
                    : 'border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {hasHomework && <span aria-hidden="true" className={`absolute right-1 top-1 h-1.5 w-1.5 rounded-full ${on ? 'bg-white' : 'bg-amber-600'}`} />}
              <span className={`text-[12px] ${on ? 'font-semibold' : 'font-medium'}`}>{label}</span>
              <span className={`text-[12px] tabular-nums ${on ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'}`}>{dateOf(i)}</span>
            </button>
          );
        })}
      </nav>
      )}
    </>
  );
  const dayBlock = (
      <section aria-label={`Cours du ${DAY_LONG[day]}`}>
        <div className="mb-2 flex items-center justify-between px-1">
          <h2 className="text-[15px] font-bold text-slate-900 dark:text-white">
            {day === todayIdx ? 'Aujourd’hui' : cap(DAY_LONG[day])} <span className="font-normal text-slate-600 dark:text-slate-400">· {holiday ? (holiday.kind === 'vacances' ? 'vacances' : 'cours terminés') : daySlots.length ? `${daySlots.length} cours` : 'pas de cours'}</span>
          </h2>
          {(canEdit || canAddHomework) && (
            <button type="button" onClick={openAdd} className="inline-flex min-h-[40px] items-center gap-1 rounded-lg px-2.5 text-[13px] font-semibold text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950/30 cursor-pointer">
              <Plus className="h-4 w-4" aria-hidden="true" />Ajouter
            </button>
          )}
        </div>
        {daySlots.length === 0 && dayHomework.length === 0 ? (
          <p className={`${card} px-4 py-4 text-[14px] text-slate-700 dark:text-slate-300`}>
            {classSlots.length === 0
              ? `Aucun cours enregistré. Importe une photo de ton emploi du temps${canEdit ? ' ou ajoute tes cours un par un' : ''}.`
              : day >= 5 && !holiday
                ? 'Pas de cours : c’est le bon moment pour réviser. Ton programme a 3 lignes ce jour-là au lieu de 2.'
                : 'Pas de cours ce jour-là.'}
          </p>
        ) : (
          <ul className={`${card} divide-y divide-slate-100 overflow-hidden dark:divide-slate-800`}>
            {/* Devoirs de ce jour : en haut de la journée */}
            {dayHomework.map((h) => (
              <li key={h.id}>
                <button
                  type="button"
                  onClick={() => onOpenHomework?.(h.subjectKey, h.id)}
                  className="flex w-full min-h-[48px] items-center gap-3 px-4 py-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer"
                >
                  <ClipboardList className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[14px] font-semibold text-slate-900 dark:text-white">{homeworkTitle(h.kind, cardOf(h.subjectKey)?.title || h.subjectTitle || '')}</span>
                    <span className="block text-[12.5px] text-slate-600 dark:text-slate-400">{h.chapterIds.length} chapitre{h.chapterIds.length > 1 ? 's' : ''} · plan de révision</span>
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                </button>
              </li>
            ))}
            {daySlots.map((c) => {
              const name = subjectById.get(c.subjectId)?.name || 'Cours';
              return (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => { if (canEdit) setEditing(c); }}
                    className={`flex w-full min-h-[48px] items-center gap-3.5 px-4 py-3 text-left ${canEdit ? 'cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/60' : 'cursor-default'} ${isPast ? 'text-slate-500' : ''}`}
                  >
                    <span className="w-[86px] shrink-0 text-[13px] tabular-nums text-slate-600 dark:text-slate-400 duo:w-[76px]"><span className="whitespace-nowrap">{hh(c.startTime)} –</span> <span className="whitespace-nowrap">{hh(c.endTime)}</span></span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[14.5px] font-semibold text-slate-900 dark:text-white">{name}</span>
                      {(c.room || c.professor) && (
                        <span className="mt-0.5 flex flex-wrap items-center gap-x-3 text-[12.5px] text-slate-600 dark:text-slate-400">
                          {c.room && <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" aria-hidden="true" />{c.room}</span>}
                          {c.professor && <span className="inline-flex items-center gap-1"><User className="h-3.5 w-3.5" aria-hidden="true" />{c.professor}</span>}
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>
  );
  const homeworkBlock = (canAddHomework || upcoming.length > 0) ? (
        <section className={`${card} px-4 pb-2 pt-3.5`} aria-label="Mes devoirs">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[16px] font-bold text-slate-900 dark:text-white">Mes devoirs</h2>
            {canAddHomework && (
              <button type="button" onClick={() => setAdding('subject')} className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-blue-600 px-3 text-[13px] font-semibold text-blue-600 hover:bg-blue-50 dark:border-blue-400 dark:text-blue-300 dark:hover:bg-blue-950/30 cursor-pointer">
                <Plus className="h-4 w-4" aria-hidden="true" />Noter un devoir
              </button>
            )}
          </div>
          {upcoming.length === 0 ? (
            <p className="py-3 text-[13.5px] leading-relaxed text-slate-700 dark:text-slate-300">
              Note tes devoirs et interros : KONAN te prépare un plan de révision et une ligne au programme {HOMEWORK_QUEST_DAYS} jours avant.
            </p>
          ) : (
            <ul className="mt-1 divide-y divide-slate-100 dark:divide-slate-800">
              {upcoming.slice(0, 6).map((h) => {
                const n = daysUntil(h.date);
                return (
                  <li key={h.id}>
                    <button type="button" onClick={() => onOpenHomework?.(h.subjectKey, h.id)} className="flex w-full min-h-[48px] items-start gap-3 py-2.5 text-left cursor-pointer">
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[14px] font-semibold text-slate-900 dark:text-white">{homeworkTitle(h.kind, cardOf(h.subjectKey)?.title || h.subjectTitle || '')}</span>
                        <span className="block text-[13px] text-slate-600 dark:text-slate-400">{whenLabel(h.date)} · {h.chapterIds.length} chapitre{h.chapterIds.length > 1 ? 's' : ''} à réviser</span>
                      </span>
                      <span className={`shrink-0 pt-0.5 text-[13px] font-semibold tabular-nums ${n <= HOMEWORK_QUEST_DAYS ? 'text-amber-800 dark:text-amber-300' : 'text-slate-600 dark:text-slate-400'}`}>
                        {n === 0 ? 'Aujourd’hui' : `J-${n}`}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
  ) : null;
  const programme = !isPast && (!rhythmPlan || day === todayIdx) ? (
        <section className={`${card} overflow-hidden`} aria-label="Préparer le prochain jour de cours">
          <div className="px-4 pt-3.5">
            <h2 className="text-[16px] font-bold text-slate-900 dark:text-white">
              {freeEvening
                ? day === todayIdx ? 'Ton programme d’aujourd’hui' : `Ton programme de ${DAY_LONG[day]}`
                : <>{day === todayIdx ? 'Ce soir, prépare ' : `${cap(DAY_LONG[day])} soir, prépare `}{nextDay === (day + 1) % 7 ? (day === todayIdx ? 'demain' : DAY_LONG[nextDay]) : DAY_LONG[nextDay]}</>}
            </h2>
            <p className="mt-0.5 text-[13px] text-slate-600 dark:text-slate-400">
              {freeEvening
                ? 'Pas de cours à préparer : KONAN choisit les matières que tu travailles le moins.'
                : nextSlots.length
                ? `${cap(DAY_LONG[nextDay])} : ${nextSlots.map((c) => `${subjectById.get(c.subjectId)?.name || 'Cours'} ${hh(c.startTime)}`).join(', ')}`
                : `Pas de cours ${DAY_LONG[nextDay]} : KONAN choisit les matières que tu travailles le moins.`}
            </p>
          </div>
          <div className="px-4 pb-3 pt-1">
            {day === todayIdx ? (
              <DailyQuestsList
                userId={userId}
                grade={grade}
                subjects={subjects}
                classSlots={classSlots}
                rhythmPlan={rhythmPlan}
                onOpenQuest={(q) => (q.homework && onOpenHomework ? onOpenHomework(q.subjectKey, q.homework.id) : onOpenSubject(q.subjectKey))}
              />
            ) : (
              <p className="py-2 text-[13.5px] text-slate-700 dark:text-slate-300">
                {nextNames.length
                  ? `Ce jour-là, ton programme portera sur ${nextNames.slice(0, 3).join(', ')} : 4 à 7 leçons par matière.`
                  : 'Ce jour-là, ton programme portera sur les matières que tu travailles le moins : 4 à 7 leçons chacune.'}
              </p>
            )}
          </div>
          {day === todayIdx && (
            <p className="border-t border-slate-100 px-4 py-2.5 text-[12.5px] text-slate-600 dark:border-slate-800 dark:text-slate-400">
              C’est ton programme du jour (aussi sur l’accueil).
            </p>
          )}
        </section>
  ) : null;
  const methods = (
      <section className={`${card} px-4 py-3.5`} aria-label="Ta méthode de travail">
        <h2 className="text-[15px] font-bold text-slate-900 dark:text-white">Tes méthodes de travail</h2>
        <p className="mt-0.5 text-[12.5px] text-slate-600 dark:text-slate-400">Appliquées automatiquement, rien à régler.</p>
        {/* Fondateur, 2026-12-13 : l'élève voit le nom des méthodes qu'il utilise */}
        <ul className="mt-2.5 space-y-2">
          {[
            rhythmPlan?.pauseStyle === 'blocks_50_10'
              ? { name: 'Blocs de 50 min', text: '50 min de travail, puis 10 min de pause (le chrono te le propose).' }
              : { name: 'Pomodoro', text: '25 min de travail, puis 5 min de pause (le chrono te le propose).' },
            ...(rhythmPlan ? [{ name: 'Créneau fixe (time blocking)', text: 'Chaque soir de semaine au même moment : c’est la séance KONAN du tableau.' }] : []),
            // Fondateur 2026-12-14 : dire ce qui se passe vraiment, simplement
            { name: 'Tes erreurs reviennent', text: 'Une question ratée revient à la fin de la leçon, puis le lendemain dans « Révisions ».' },
            { name: 'Révisions', text: 'Ce que tu as réussi revient 1, 3, 7, puis 14 jours plus tard, sans la fiche : c’est comme ça qu’on n’oublie pas avant le devoir.' },
            ...(canExplain ? [{ name: 'Méthode Feynman', text: 'Explique la leçon à KONÉ avec tes mots, à la fin.' }] : []),
          ].map((m) => (
            <li key={m.name} className="text-[13.5px] leading-snug text-slate-700 dark:text-slate-300">
              <span className="font-semibold text-slate-900 dark:text-white">{m.name}</span> : {m.text}
            </li>
          ))}
        </ul>
      </section>
  );
  const photo = !isDemoMode ? (
        <button type="button" onClick={onUploadSchedule} className="flex min-h-[44px] items-center gap-2.5 px-1 text-[14px] font-semibold text-blue-600 hover:underline dark:text-blue-400 cursor-pointer">
          <Camera className="h-[18px] w-[18px]" aria-hidden="true" />{classSlots.length ? 'Mettre à jour depuis une photo' : 'Importer une photo de mon emploi du temps'}
        </button>
  ) : null;

  return (
    <div className="mx-auto w-full max-w-xl space-y-4 pb-28 duo:max-w-none duo:pb-4">
      <header className="px-1 pt-1 duo:hidden">
        <h1 className="text-[22px] font-bold tracking-tight text-slate-900 dark:text-white">Emploi du temps</h1>
        <p className="mt-0.5 text-[13px] text-slate-600 dark:text-slate-400">{classSlots.length ? `${classSlots.length} cours par semaine` : 'Aucun cours enregistré'}</p>
      </header>

      {/* Ordinateur et téléphone couché (fondateur 2026-12-28) : la semaine en grand, la journée et les devoirs à droite */}
      {shape === 'tall' ? (
        <>
          {holidayNote}
          {week}
          {dayBlock}
          {homeworkBlock}
          {programme}
          {methods}
          {photo}
        </>
      ) : (
        <div className="grid grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] items-start gap-3 lg:grid-cols-1 lg:gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(290px,350px)]">
          <div className="space-y-3 lg:space-y-5">{holidayNote}{week}{programme}</div>
          <div className="space-y-3 lg:space-y-5">{dayBlock}{homeworkBlock}{photo}{methods}</div>
        </div>
      )}

      {adding === 'choice' && (
        <BottomSheet title={`Ajouter · ${cap(DAY_LONG[day])}`} onClose={() => setAdding(null)}>
          <div className="grid gap-2">
            <SheetChoice
              icon={<BookOpen className="h-5 w-5" />}
              title="Un cours"
              text="Un créneau de ton emploi du temps"
              onClick={() => { setAdding(null); setEditing('new'); }}
            />
            <SheetChoice
              icon={<ClipboardList className="h-5 w-5" />}
              title="Un devoir ou une interro"
              text={`KONAN te prépare : une ligne de révision ${HOMEWORK_QUEST_DAYS} jours avant`}
              onClick={() => setAdding('subject')}
            />
          </div>
        </BottomSheet>
      )}

      {adding === 'subject' && (
        <BottomSheet title="Le devoir de quelle matière ?" onClose={() => setAdding(null)}>
          {!pickCards ? (
            <div className="h-32 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-800/60" aria-hidden="true" />
          ) : pickCards.length === 0 ? (
            <p className="py-4 text-center text-[14px] text-slate-600 dark:text-slate-400">Les cours de ta classe arrivent bientôt sur KONAN.</p>
          ) : (
            <ul className="divide-y divide-slate-100 rounded-lg border border-slate-200 dark:divide-slate-800 dark:border-slate-700">
              {pickCards.map((c) => (
                <li key={c.key}>
                  <button
                    type="button"
                    onClick={() => setAdding({ card: c })}
                    className="flex w-full min-h-[48px] items-center justify-between gap-2 px-3.5 py-2.5 text-left hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <span className="min-w-0 truncate text-[14.5px] font-medium text-slate-900 dark:text-white">{c.title}</span>
                    <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </BottomSheet>
      )}

      {adding && typeof adding === 'object' && (
        <Layer>
        <div className="fixed inset-0 z-[80] overflow-y-auto bg-slate-50 dark:bg-slate-950" role="dialog" aria-modal="true" aria-label="Nouveau devoir">
          <div className="mx-auto w-full max-w-xl px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(1rem,env(safe-area-inset-top))]">
            <HomeworkEditor
              card={adding.card}
              initialDate={proposedDate}
              cancelLabel="Emploi du temps"
              onCancel={() => setAdding(null)}
              onSave={(draft) => {
                saveHomework(userId, { ...draft, subjectKey: adding.card.key, subjectTitle: adding.card.title });
                setAdding(null);
                onToast?.(`Devoir noté. KONAN te prépare : une ligne de révision ${HOMEWORK_QUEST_DAYS} jours avant.`);
              }}
            />
          </div>
        </div>
        </Layer>
      )}

      {editing && canEdit && onSaveTimetable && (
        <SlotEditor
          slot={editing === 'new' ? null : editing}
          defaultDay={day}
          subjects={subjects}
          classSlots={classSlots}
          onClose={() => setEditing(null)}
          onSave={(nextSubjects, nextSlotsList) => { onSaveTimetable(nextSubjects, nextSlotsList); setEditing(null); }}
        />
      )}
    </div>
  );
};

/**
 * Fenêtres posées directement sur la page (portail) : sur téléphone, dans la page de l'EDT, elles pouvaient
 * rester invisibles (page blanche à la place du choix « Un cours / Un devoir », 2026-12-10).
 */
const SheetChoice: React.FC<{ icon: React.ReactNode; title: string; text: string; onClick: () => void }> = ({ icon, title, text, onClick }) => (
  <button type="button" onClick={onClick} className="flex w-full items-center gap-3 rounded-lg border border-slate-200 p-3.5 text-left hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800 cursor-pointer">
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200" aria-hidden="true">{icon}</span>
    <span className="min-w-0 flex-1">
      <span className="block text-[15px] font-semibold text-slate-900 dark:text-white">{title}</span>
      <span className="block text-[13px] text-slate-600 dark:text-slate-400">{text}</span>
    </span>
    <ChevronRight className="h-[18px] w-[18px] shrink-0 text-slate-400" aria-hidden="true" />
  </button>
);

/** Fiche d'un cours : matière, jour, heures, salle, professeur. Ajout, modification, suppression. */
const SlotEditor: React.FC<{
  slot: ClassSlot | null;
  defaultDay: number;
  subjects: Subject[];
  classSlots: ClassSlot[];
  onClose: () => void;
  onSave: (subjects: Subject[], slots: ClassSlot[]) => void;
}> = ({ slot, defaultDay, subjects, classSlots, onClose, onSave }) => {
  const [subjectId, setSubjectId] = useState(slot?.subjectId || subjects[0]?.id || '__new');
  const [newName, setNewName] = useState('');
  const [day, setDay] = useState<number>(slot?.dayOfWeek ?? defaultDay);
  const [start, setStart] = useState(slot?.startTime || '08:00');
  const [end, setEnd] = useState(slot?.endTime || '10:00');
  const [room, setRoom] = useState(slot?.room || '');
  const [prof, setProf] = useState(slot?.professor || '');
  const [error, setError] = useState('');

  const save = () => {
    const s = toMinutes(start);
    const e = toMinutes(end);
    if (s === null || e === null) return setError('Heure invalide.');
    if (e <= s) return setError('L’heure de fin doit être après l’heure de début.');
    if (e - s > 6 * 60) return setError('Un cours ne peut pas durer plus de 6 h.');
    const clash = classSlots.find((c) => c.id !== slot?.id && c.dayOfWeek === day
      && overlaps({ start: s, end: e }, { start: toMinutes(c.startTime) ?? 0, end: toMinutes(c.endTime) ?? 0 }));
    if (clash) {
      const other = subjects.find((x) => x.id === clash.subjectId)?.name || 'un autre cours';
      return setError(`Ce créneau chevauche ${other} (${clash.startTime}–${clash.endTime}).`);
    }
    let nextSubjects = subjects;
    let sid = subjectId;
    if (subjectId === '__new') {
      const name = newName.trim().replace(/\s+/g, ' ').slice(0, 40);
      if (name.length < 2) return setError('Écris le nom de la matière.');
      const existing = subjects.find((x) => x.name.toLowerCase() === name.toLowerCase());
      if (existing) sid = existing.id;
      else {
        sid = `subj_${Date.now().toString(36)}`;
        nextSubjects = [...subjects, { id: sid, name, color: NEW_SUBJECT_COLORS[subjects.length % NEW_SUBJECT_COLORS.length], coefficient: 1, difficulty: 3, targetGrade: 12 }];
      }
    }
    const next: ClassSlot = {
      id: slot?.id || `slot_${Date.now().toString(36)}`,
      subjectId: sid,
      dayOfWeek: day as DayOfWeek,
      startTime: toHHMM(s),
      endTime: toHHMM(e),
      type: slot?.type || 'lecture',
      room: room.trim().slice(0, 30) || undefined,
      professor: prof.trim().slice(0, 40) || undefined,
    };
    onSave(nextSubjects, slot ? classSlots.map((c) => (c.id === slot.id ? next : c)) : [...classSlots, next]);
  };

  const remove = () => {
    if (!slot) return;
    onSave(subjects, classSlots.filter((c) => c.id !== slot.id));
  };

  const field = 'w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-[14.5px] text-slate-900 outline-none focus:border-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-white';
  const labelCls = 'block text-[12px] font-semibold uppercase tracking-[0.06em] text-slate-600 dark:text-slate-400';

  return (
    <Layer>
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-label={slot ? 'Modifier le cours' : 'Ajouter un cours'}>
      <button type="button" aria-label="Fermer" onClick={onClose} className="absolute inset-0 bg-slate-900/50 cursor-default" />
      <div className="relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-2xl bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-xl dark:bg-slate-900 sm:rounded-2xl">
        <div className="flex items-center justify-between">
          <h2 className="text-[18px] font-bold text-slate-900 dark:text-white">{slot ? 'Modifier le cours' : 'Ajouter un cours'}</h2>
          <button type="button" onClick={onClose} aria-label="Fermer" className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer"><X className="h-5 w-5" /></button>
        </div>

        <div className="mt-4 space-y-3.5">
          <label className="block">
            <span className={labelCls}>Matière</span>
            <select value={subjectId} onChange={(e) => setSubjectId(e.target.value)} className={`mt-1 ${field}`}>
              {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              <option value="__new">Autre matière…</option>
            </select>
          </label>
          {subjectId === '__new' && (
            <label className="block">
              <span className={labelCls}>Nom de la matière</span>
              <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Ex : Anglais" maxLength={40} className={`mt-1 ${field}`} />
            </label>
          )}

          <div>
            <span className={labelCls}>Jour</span>
            <div className="mt-1 grid grid-cols-7 gap-1">
              {DAY_SHORT.map((d, i) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDay(i)}
                  aria-pressed={day === i}
                  className={`min-h-[40px] rounded-md border text-[12.5px] font-medium cursor-pointer ${day === i ? 'border-blue-600 bg-blue-600 text-white dark:border-blue-600 dark:bg-blue-600' : 'border-slate-300 text-slate-700 dark:border-slate-700 dark:text-slate-200'}`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className={labelCls}>Début</span>
              <input type="time" value={start} onChange={(e) => setStart(e.target.value)} step={300} className={`mt-1 ${field}`} />
            </label>
            <label className="block">
              <span className={labelCls}>Fin</span>
              <input type="time" value={end} onChange={(e) => setEnd(e.target.value)} step={300} className={`mt-1 ${field}`} />
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className={labelCls}>Salle</span>
              <input value={room} onChange={(e) => setRoom(e.target.value)} placeholder="Facultatif" maxLength={30} className={`mt-1 ${field}`} />
            </label>
            <label className="block">
              <span className={labelCls}>Professeur</span>
              <input value={prof} onChange={(e) => setProf(e.target.value)} placeholder="Facultatif" maxLength={40} className={`mt-1 ${field}`} />
            </label>
          </div>

          {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-[13.5px] text-red-800 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">{error}</p>}
        </div>

        <div className="mt-5 flex items-center gap-2">
          {slot && (
            <button type="button" onClick={remove} className="inline-flex h-12 items-center gap-1.5 rounded-lg border border-red-200 px-3.5 text-[14px] font-semibold text-red-700 hover:bg-red-50 dark:border-red-500/30 dark:text-red-300 dark:hover:bg-red-500/10 cursor-pointer">
              <Trash2 className="h-4 w-4" aria-hidden="true" />Supprimer
            </button>
          )}
          <button type="button" onClick={save} className="h-12 flex-1 rounded-lg bg-blue-600 px-4 text-[15px] font-semibold text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer">
            Enregistrer
          </button>
        </div>
      </div>
    </div>
    </Layer>
  );
};
