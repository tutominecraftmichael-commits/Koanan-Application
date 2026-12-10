import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { BookOpen, Brain, Camera, ChevronRight, ClipboardList, Flame, MapPin, Moon, Plus, User, X, Trash2 } from 'lucide-react';
import type { ClassSlot, DayOfWeek, StudyPacing, Subject } from '../../types';
import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import type { SubjectCardModel, SubjectGlyph as Glyph } from '../../lib/curriculum/mastery';
import { localYmd } from '../../lib/curriculum/reviewMemory';
import { addDays, weekdayOf } from '../../lib/studyOrganizer';
import { overlaps, toHHMM, toMinutes } from '../../lib/timetableLayout';
import { HOMEWORK_EVENT, HOMEWORK_QUEST_DAYS, homeworkTitle, listHomework, saveHomework, type HomeworkItem } from '../../lib/homework';
import { soundFX } from '../../lib/audioEffects';
import { SubjectGlyph } from './SubjectGlyph';
import { DailyQuestsList } from './DailyQuests';
import { classDaysByCard } from '../../lib/dailyQuests';
import { HomeworkEditor } from './HomeworkView';
import { useSubjectCards } from './useSubjectCards';

/**
 * Onglet EDT (2026-12-09, 2e version : « ça ne doit pas ressembler à Google Calendar ») :
 * - les 7 jours en pastilles, la journée choisie en grandes cartes de cours (lisibles sur téléphone) ;
 * - « Ce soir, prépare demain » : les quêtes du jour (fusion révisions + quêtes, décidée le 2026-12-09),
 *   qui disent exactement quoi travailler et pourquoi ; les autres jours, ce qu'il faudra préparer.
 * Cours modifiables un par un, import par photo.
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
  /** Méthode de travail appliquée à chaque mini-leçon (Rappel actif, Pomodoro, Feynman…). */
  pacing?: StudyPacing;
  onChangePacing?: (pacing: StudyPacing) => void;
  /** Feynman (expliquer à KONAN) : KONAN Pro / Plus. */
  canExplain?: boolean;
  onOpenPlans?: () => void;
}

/** Méthodes proposées dans l'EDT (2026-12-10) : une ligne, et une feuille pour choisir. */
const METHODS: { id: StudyPacing; title: string; text: string; pro?: boolean }[] = [
  { id: 'balanced', title: 'Classique', text: 'La leçon, les questions, et une pause proposée après 45 min de travail.' },
  { id: 'active_recall', title: 'Rappel actif', text: 'Tu te testes de mémoire : une question avant la fiche, et un rappel à la fin de chaque mini-leçon.' },
  { id: 'pomodoro', title: 'Pomodoro', text: '25 min de travail, puis une pause de 5 min. KONAN te prévient.' },
  { id: 'feynman', title: 'Feynman', text: 'Après chaque mini-leçon, tu expliques la notion à KONAN avec tes mots (à l’oral ou par écrit).', pro: true },
  { id: 'time_blocking', title: 'Time Blocking', text: 'De longs blocs : 75 min de travail sur une matière, puis 15 min de pause.' },
  { id: 'two_minutes_rule', title: 'Règle des 2 minutes', text: 'La leçon démarre tout de suite. Après 2 minutes, KONAN te demande si tu continues.' },
];
const methodOf = (p?: StudyPacing) => METHODS.find((m) => m.id === p) || (p === 'active_recall_spaced' || p === 'spaced_repetition' ? METHODS[1] : METHODS[0]);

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

const click = () => { try { soundFX.playClick(); } catch { /* son indisponible */ } };
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Icône de matière d'après son nom (matières de l'emploi du temps de l'école). */
function glyphFor(name: string): Glyph {
  const k = name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  if (/math/.test(k)) return 'maths';
  if (/chimie/.test(k) && !/physique/.test(k)) return 'chimie';
  if (/physique|^pc$/.test(k)) return 'physique';
  if (/svt|vie et de la terre|biolog/.test(k)) return 'svt';
  if (/francais|lettre|litter/.test(k)) return 'francais';
  if (/geograph/.test(k) && !/histoire/.test(k)) return 'geographie';
  if (/histoire|^hg$/.test(k)) return 'histoire';
  if (/philo/.test(k)) return 'philosophie';
  return 'lmd';
}

/** Jour de classe préparé le soir du jour `d` : le lendemain ; vendredi et samedi → lundi. */
const preparedDay = (d: number) => (d === 4 || d === 5 ? 0 : (d + 1) % 7);
/** « 8h », « 10h10 ». */
const hh = (t: string) => { const m = toMinutes(t); return m === null ? t : `${Math.floor(m / 60)}h${m % 60 ? String(m % 60).padStart(2, '0') : ''}`; };

export const TimetableV2: React.FC<Props> = ({ userId, grade, subjects, classSlots, isDemoMode, onUploadSchedule, onOpenSubject, onSaveTimetable, onOpenHomework, onToast, pacing, onChangePacing, canExplain, onOpenPlans }) => {
  const [choosingMethod, setChoosingMethod] = useState(false);
  const method = methodOf(pacing);
  const today = localYmd();
  const todayIdx = weekdayOf(today);
  const weekStart = addDays(today, -todayIdx);
  const [day, setDay] = useState<number>(todayIdx);
  const [editing, setEditing] = useState<ClassSlot | 'new' | null>(null);
  // « + » : choix « Un cours » / « Un devoir », puis la matière du devoir, puis le formulaire du devoir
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
  const homeworkOn = (ymd: string) => homework.filter((h) => h.date === ymd);
  // Jour touché : sa date cette semaine (déjà passé → même jour la semaine prochaine)
  const dayYmd = addDays(weekStart, day);
  const proposedDate = dayYmd < today ? addDays(dayYmd, 7) : dayYmd;
  const subjectById = new Map(subjects.map((s) => [s.id, s]));
  const slotsOf = (d: number) => classSlots
    .filter((c) => c.dayOfWeek === d)
    .sort((a, b) => (toMinutes(a.startTime) ?? 0) - (toMinutes(b.startTime) ?? 0));
  const daySlots = slotsOf(day);
  const nextDay = preparedDay(day);
  const nextSlots = slotsOf(nextDay);
  const nextNames = [...new Set(nextSlots.map((c) => subjectById.get(c.subjectId)?.name).filter(Boolean))] as string[];
  const dateOf = (d: number) => Number(addDays(weekStart, d).slice(8));
  const isPast = day < todayIdx;

  return (
    <div className="mx-auto w-full max-w-xl space-y-4 pb-28">
      <header className="flex items-end justify-between gap-3 pt-1">
        <div className="min-w-0">
          <h1 className="text-[24px] font-black tracking-tight text-slate-900 dark:text-white">Emploi du temps</h1>
          <p className="text-[13.5px] font-semibold text-slate-500 dark:text-slate-400">{classSlots.length} cours par semaine</p>
        </div>
        {!isDemoMode && (
          <button type="button" onClick={() => { click(); onUploadSchedule(); }} className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-[13px] font-bold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 cursor-pointer">
            <Camera className="h-4 w-4" />Importer une photo
          </button>
        )}
      </header>

      {/* Les 7 jours : une pastille par jour, un point par cours */}
      <nav className="grid grid-cols-7 gap-1.5" aria-label="Jours de la semaine">
        {DAY_SHORT.map((label, i) => {
          const on = i === day;
          const isToday = i === todayIdx;
          const dots = slotsOf(i).slice(0, 4);
          const hasHomework = homeworkOn(addDays(weekStart, i)).length > 0;
          return (
            <button
              key={label}
              type="button"
              onClick={() => { click(); setDay(i); }}
              aria-pressed={on}
              aria-label={`${cap(DAY_LONG[i])} ${dateOf(i)}${isToday ? ' (aujourd’hui)' : ''}${hasHomework ? ', devoir' : ''}`}
              className={`relative flex flex-col items-center rounded-2xl border-2 pb-1.5 pt-1.5 transition-colors cursor-pointer ${
                on
                  ? 'border-sky-600 bg-sky-600 text-white shadow-[0_3px_0_#075985]'
                  : isToday
                    ? 'border-sky-300 bg-white text-slate-900 dark:border-sky-500/50 dark:bg-slate-900 dark:text-white'
                    : 'border-slate-200 bg-white text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100'
              } ${i < todayIdx && !on ? 'opacity-60' : ''}`}
            >
              {/* Pastille orange : un devoir ce jour-là */}
              {hasHomework && <span aria-hidden="true" className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white bg-orange-500 dark:border-slate-950" />}
              <span className={`text-[10.5px] font-extrabold uppercase ${on ? 'text-sky-100' : 'text-slate-500 dark:text-slate-400'}`}>{label}</span>
              <span className="text-[17px] font-black tabular-nums leading-tight">{dateOf(i)}</span>
              <span className="mt-0.5 flex h-1.5 gap-0.5" aria-hidden="true">
                {dots.map((c) => <span key={c.id} className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: on ? '#fff' : subjectById.get(c.subjectId)?.color || '#94A3B8' }} />)}
              </span>
            </button>
          );
        })}
      </nav>

      {/* La journée choisie */}
      <section aria-label={`Cours du ${DAY_LONG[day]}`}>
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-[16px] font-black text-slate-900 dark:text-white">
            {day === todayIdx ? 'Aujourd’hui' : cap(DAY_LONG[day])} <span className="font-bold text-slate-500 dark:text-slate-400">· {daySlots.length ? `${daySlots.length} cours` : 'pas de cours'}</span>
          </h2>
          {(canEdit || canAddHomework) && (
            <button
              type="button"
              onClick={() => { click(); if (canEdit && canAddHomework) setAdding('choice'); else if (canEdit) setEditing('new'); else setAdding('subject'); }}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[13px] font-extrabold text-sky-700 hover:bg-sky-50 dark:text-sky-300 dark:hover:bg-sky-500/10 cursor-pointer"
            >
              <Plus className="h-4 w-4" />Ajouter
            </button>
          )}
        </div>
        {/* Devoirs de ce jour : en haut de la journée, une ligne chacun */}
        {homeworkOn(dayYmd).map((h) => {
          const card = cardOf(h.subjectKey);
          return (
            <button
              key={h.id}
              type="button"
              onClick={() => { click(); onOpenHomework?.(h.subjectKey, h.id); }}
              className="mb-2 flex w-full items-center gap-3 rounded-2xl border-2 border-orange-300 bg-orange-50 px-3 py-2.5 text-left dark:border-orange-500/40 dark:bg-orange-500/10 cursor-pointer"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-white"><ClipboardList className="h-5 w-5" /></span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[14.5px] font-black text-slate-900 dark:text-white">{homeworkTitle(h.kind, card?.title || h.subjectTitle || '')}</span>
                <span className="block text-[12px] font-semibold text-slate-600 dark:text-slate-300">{h.chapterIds.length} chapitre{h.chapterIds.length > 1 ? 's' : ''} · ton plan de révision</span>
              </span>
              <ChevronRight className="h-[18px] w-[18px] shrink-0 text-orange-500" aria-hidden="true" />
            </button>
          );
        })}
        {daySlots.length === 0 && day >= 5 ? (
          // Samedi, dimanche : pas de cours, mais jour de bosse (fondateur, 2026-12-10)
          <div className="flex items-center gap-3 rounded-2xl border-2 border-amber-300 bg-amber-50 px-4 py-3.5 dark:border-amber-500/40 dark:bg-amber-500/10">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-400 text-amber-950"><Flame className="h-6 w-6" /></span>
            <span className="min-w-0">
              <span className="block text-[15.5px] font-black text-slate-900 dark:text-white">Jour de bosse !</span>
              <span className="block text-[13px] font-semibold text-slate-600 dark:text-slate-300">Pas de cours, donc c’est le moment de réviser : 3 quêtes au lieu de 2.</span>
            </span>
          </div>
        ) : daySlots.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-slate-300 px-4 py-5 text-center text-[13.5px] font-semibold text-slate-500 dark:border-slate-700 dark:text-slate-400">
            {classSlots.length === 0
              ? `Aucun cours enregistré. Importe une photo de ton emploi du temps${canEdit ? ' ou ajoute tes cours un par un' : ''}.`
              : 'Pas de cours ce jour-là.'}
          </p>
        ) : (
          <ol className="space-y-2">
            {daySlots.map((c) => {
              const subj = subjectById.get(c.subjectId);
              const color = subj?.color || '#64748B';
              const name = subj?.name || 'Cours';
              return (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => { if (canEdit) { click(); setEditing(c); } }}
                    className={`flex w-full items-center gap-3 overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 text-left dark:border-slate-800 dark:bg-slate-900 ${canEdit ? 'cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/60' : 'cursor-default'} ${isPast ? 'opacity-70' : ''}`}
                    style={{ boxShadow: `inset 4px 0 0 ${color}` }}
                  >
                    <span className="w-[54px] shrink-0 pl-1.5 text-center">
                      <span className="block text-[16px] font-black tabular-nums leading-tight text-slate-900 dark:text-white">{hh(c.startTime)}</span>
                      <span className="block text-[12px] font-bold tabular-nums text-slate-500 dark:text-slate-400">{hh(c.endTime)}</span>
                    </span>
                    <SubjectGlyph glyph={glyphFor(name)} color={color} size="md" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[15px] font-black text-slate-900 dark:text-white">{name}</span>
                      {(c.room || c.professor) && (
                        <span className="mt-0.5 flex flex-wrap items-center gap-x-3 text-[12.5px] font-semibold text-slate-500 dark:text-slate-400">
                          {c.room && <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{c.room}</span>}
                          {c.professor && <span className="inline-flex items-center gap-1"><User className="h-3.5 w-3.5" />{c.professor}</span>}
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        )}
      </section>

      {/* KONAN : ce qu'il faut travailler le soir pour le jour de classe suivant */}
      {!isPast && (
        <section className="overflow-hidden rounded-3xl border-2 border-sky-200 bg-gradient-to-b from-sky-50 to-white dark:border-sky-500/30 dark:from-sky-500/10 dark:to-slate-900" aria-label="Préparer le prochain jour de cours">
          <div className="flex items-start gap-3 px-4 pt-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-sky-600 text-white"><Moon className="h-5 w-5" /></span>
            <div className="min-w-0">
              <h2 className="text-[16px] font-black text-slate-900 dark:text-white">
                {day === todayIdx ? 'Ce soir, prépare ' : `${cap(DAY_LONG[day])} soir, prépare `}{nextDay === (day + 1) % 7 ? (day === todayIdx ? 'demain' : DAY_LONG[nextDay]) : DAY_LONG[nextDay]}
              </h2>
              <p className="text-[13px] font-semibold text-slate-600 dark:text-slate-300">
                {nextSlots.length
                  ? `${cap(DAY_LONG[nextDay])} : ${nextSlots.map((c) => `${subjectById.get(c.subjectId)?.name || 'Cours'} ${hh(c.startTime)}`).join(', ')}`
                  : `Pas de cours ${DAY_LONG[nextDay]} : KONAN choisit les matières que tu travailles le moins.`}
              </p>
            </div>
          </div>
          <div className="px-4 pb-3 pt-1">
            {day === todayIdx ? (
              <DailyQuestsList
                userId={userId}
                grade={grade}
                subjects={subjects}
                classSlots={classSlots}
                onOpenQuest={(q) => (q.homework && onOpenHomework ? onOpenHomework(q.subjectKey, q.homework.id) : onOpenSubject(q.subjectKey))}
              />
            ) : (
              <p className="py-3 text-[13px] font-semibold text-slate-600 dark:text-slate-300">
                {nextNames.length
                  ? `Ce jour-là, tes ${day >= 5 ? 3 : 2} quêtes de révision porteront sur ${nextNames.slice(0, 3).join(', ')} : 4 à 7 mini-leçons par matière, un coffre par quête.`
                  : `Ce jour-là, tes ${day >= 5 ? 3 : 2} quêtes de révision porteront sur les matières que tu travailles le moins : 4 à 7 mini-leçons chacune.`}
              </p>
            )}
          </div>
          {day === todayIdx && (
            <p className="border-t border-sky-100 px-4 py-2.5 text-[12px] font-semibold text-slate-500 dark:border-sky-500/20 dark:text-slate-400">
              Ce sont tes quêtes de révision du jour (aussi sur l’accueil) : chaque quête finie donne un coffre.
            </p>
          )}
        </section>
      )}

      {/* Méthode de travail : une seule ligne ; elle s'applique à chaque mini-leçon */}
      {onChangePacing && (
        <button
          type="button"
          onClick={() => { click(); setChoosingMethod(true); }}
          className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800/60 cursor-pointer"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300"><Brain className="h-5 w-5" /></span>
          <span className="min-w-0 flex-1">
            <span className="block text-[12px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">Ma méthode de travail</span>
            <span className="block truncate text-[15px] font-black text-slate-900 dark:text-white">{method.title}</span>
          </span>
          <span className="shrink-0 text-[13px] font-extrabold text-sky-700 dark:text-sky-300">Changer</span>
        </button>
      )}

      {choosingMethod && onChangePacing && (
        <BottomSheet title="Ma méthode de travail" onClose={() => setChoosingMethod(false)}>
          <p className="-mt-1 mb-3 text-[13px] font-semibold text-slate-500 dark:text-slate-400">Elle s’applique à toutes tes mini-leçons.</p>
          <div className="grid gap-2">
            {METHODS.map((m) => {
              const on = m.id === method.id;
              const locked = m.pro && !canExplain;
              return (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    click();
                    if (locked) { setChoosingMethod(false); onOpenPlans?.(); return; }
                    onChangePacing(m.id);
                    setChoosingMethod(false);
                    onToast?.(`Méthode : ${m.title}. Elle s’applique à tes prochaines mini-leçons.`);
                  }}
                  className={`flex w-full items-start gap-3 rounded-2xl border-2 p-3 text-left cursor-pointer ${on ? 'border-violet-500 bg-violet-50 dark:bg-violet-500/10' : 'border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800'}`}
                >
                  <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${on ? 'border-violet-600 bg-violet-600 text-white' : 'border-slate-300 dark:border-slate-600'}`}>
                    {on && <span className="h-2 w-2 rounded-full bg-white" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 text-[14.5px] font-black text-slate-900 dark:text-white">
                      {m.title}
                      {m.pro && <span className="rounded-md bg-amber-100 px-1.5 py-0.5 text-[10.5px] font-extrabold text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">PRO</span>}
                    </span>
                    <span className="mt-0.5 block text-[12.5px] font-semibold leading-snug text-slate-600 dark:text-slate-300">{m.text}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </BottomSheet>
      )}

      {adding === 'choice' && (
        <BottomSheet title={`Ajouter · ${cap(DAY_LONG[day])}`} onClose={() => setAdding(null)}>
          <div className="grid gap-2">
            <SheetChoice
              icon={<BookOpen className="h-5 w-5" />}
              color="#0284C7"
              title="Un cours"
              text="Un créneau de ton emploi du temps"
              onClick={() => { click(); setAdding(null); setEditing('new'); }}
            />
            <SheetChoice
              icon={<ClipboardList className="h-5 w-5" />}
              color="#F97316"
              title="Un devoir ou une interro"
              text={`KONAN te prépare : une quête de révision ${HOMEWORK_QUEST_DAYS} jours avant`}
              onClick={() => { click(); setAdding('subject'); }}
            />
          </div>
        </BottomSheet>
      )}

      {adding === 'subject' && (
        <BottomSheet title="Le devoir de quelle matière ?" onClose={() => setAdding(null)}>
          {!pickCards ? (
            <div className="h-32 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800/60" aria-hidden="true" />
          ) : pickCards.length === 0 ? (
            <p className="py-4 text-center text-[13.5px] font-semibold text-slate-500 dark:text-slate-400">Les cours de ta classe arrivent bientôt sur KONAN.</p>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              {pickCards.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => { click(); setAdding({ card: c }); }}
                  className="flex items-center gap-2.5 rounded-xl border border-slate-200 px-3 py-2.5 text-left hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <SubjectGlyph glyph={c.glyph} color={c.color} size="sm" />
                  <span className="min-w-0 truncate text-[14px] font-extrabold text-slate-900 dark:text-white">{c.title}</span>
                </button>
              ))}
            </div>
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
              onCancel={() => { click(); setAdding(null); }}
              onSave={(draft) => {
                saveHomework(userId, { ...draft, subjectKey: adding.card.key, subjectTitle: adding.card.title });
                try { soundFX.playCheckmarkPop(); } catch { /* son indisponible */ }
                setAdding(null);
                onToast?.(`Noté ! KONAN te prépare : une quête de révision ${HOMEWORK_QUEST_DAYS} jours avant.`);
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
const Layer: React.FC<{ children: React.ReactNode }> = ({ children }) => (typeof document === 'undefined' ? <>{children}</> : createPortal(children, document.body));

/** Petite feuille qui monte du bas (choix « Un cours / Un devoir », matière du devoir). */
const BottomSheet: React.FC<{ title: string; onClose: () => void; children: React.ReactNode }> = ({ title, onClose, children }) => (
  <Layer>
  <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-label={title}>
    <button type="button" aria-label="Fermer" onClick={onClose} className="absolute inset-0 bg-slate-900/50 cursor-default" />
    <div className="relative max-h-[85vh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl dark:bg-slate-900 sm:rounded-3xl">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-[17px] font-black text-slate-900 dark:text-white">{title}</h2>
        <button type="button" onClick={onClose} aria-label="Fermer" className="rounded-full p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer"><X className="h-5 w-5" /></button>
      </div>
      {children}
    </div>
  </div>
  </Layer>
);

const SheetChoice: React.FC<{ icon: React.ReactNode; color: string; title: string; text: string; onClick: () => void }> = ({ icon, color, title, text, onClick }) => (
  <button type="button" onClick={onClick} className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 p-3.5 text-left hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800 cursor-pointer">
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white" style={{ backgroundColor: color }}>{icon}</span>
    <span className="min-w-0 flex-1">
      <span className="block text-[15px] font-black text-slate-900 dark:text-white">{title}</span>
      <span className="block text-[12.5px] font-semibold text-slate-500 dark:text-slate-400">{text}</span>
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
    click();
    onSave(nextSubjects, slot ? classSlots.map((c) => (c.id === slot.id ? next : c)) : [...classSlots, next]);
  };

  const remove = () => {
    if (!slot) return;
    click();
    onSave(subjects, classSlots.filter((c) => c.id !== slot.id));
  };

  const field = 'w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-[14px] font-semibold text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white';
  const labelCls = 'block text-[12px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400';

  return (
    <Layer>
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-label={slot ? 'Modifier le cours' : 'Ajouter un cours'}>
      <button type="button" aria-label="Fermer" onClick={onClose} className="absolute inset-0 bg-slate-900/50 cursor-default" />
      <div className="relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl dark:bg-slate-900 sm:rounded-3xl">
        <div className="flex items-center justify-between">
          <h2 className="text-[18px] font-black text-slate-900 dark:text-white">{slot ? 'Modifier le cours' : 'Ajouter un cours'}</h2>
          <button type="button" onClick={onClose} aria-label="Fermer" className="rounded-full p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer"><X className="h-5 w-5" /></button>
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
                  className={`rounded-lg border py-2 text-[12px] font-extrabold cursor-pointer ${day === i ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900' : 'border-slate-300 text-slate-700 dark:border-slate-700 dark:text-slate-200'}`}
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

          {error && <p className="rounded-lg bg-rose-50 px-3 py-2 text-[13px] font-semibold text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">{error}</p>}
        </div>

        <div className="mt-5 flex items-center gap-2">
          {slot && (
            <button type="button" onClick={remove} className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 px-3 py-3 text-[13.5px] font-bold text-rose-600 hover:bg-rose-50 dark:border-rose-500/30 dark:text-rose-300 dark:hover:bg-rose-500/10 cursor-pointer">
              <Trash2 className="h-4 w-4" />Supprimer
            </button>
          )}
          <button type="button" onClick={save} className="flex-1 rounded-xl bg-slate-900 px-4 py-3 text-[14.5px] font-black text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 cursor-pointer">
            Enregistrer
          </button>
        </div>
      </div>
    </div>
    </Layer>
  );
};

