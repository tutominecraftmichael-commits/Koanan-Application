/**
 * Tableau de la semaine (onglet EDT, fondateur 2026-12-12 : « le tableau même qui regroupe tout ce que
 * l'utilisateur doit faire : son emploi du temps et ce qu'il doit réaliser avec l'application »).
 * - Colonnes = jours, lignes = heures ; les cours de l'emploi du temps ;
 * - chaque soir de semaine, la séance KONAN du rythme validé : blocs de travail (bleu) et pauses (clair),
 *   raccourcie les jours chargés, plus le rattrapage (ambre) après « Rééquilibrer sans stress » ;
 * - soirs passés : séance faite (vert, bougie allumée) ou ratée ;
 * - sous le tableau, le soir du jour choisi : créneau, méthode, matières et nombre de mini-leçons
 *   (le même calcul que le programme du jour de l'accueil).
 * Clair d'abord, puis dark:.
 */
import React, { useEffect, useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import type { BurnoutPlan, ClassSlot, Subject } from '../../types';
import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import type { SubjectCardModel } from '../../lib/curriculum/mastery';
import { formatClock } from '../../lib/burnout/burnoutScore';
import { windowLabel } from '../../lib/burnout/negotiation';
import { eveningSession, sessionSegments, subjectFamily } from '../../lib/burnout/weekPlan';
import { RHYTHM_EVENT, readRebalance, sessionDone } from '../../lib/burnout/dailyRule';
import { CANDLE_EVENT, litDays } from '../../lib/candle';
import { getDailyQuests, predictEveningQuests, QUEST_EVENT, type DailyQuest } from '../../lib/dailyQuests';
import { HOMEWORK_EVENT } from '../../lib/homework';
import { addDays } from '../../lib/studyOrganizer';
import { holidayOn } from '../../lib/schoolCalendar';
import { localYmd } from '../../lib/curriculum/reviewMemory';
import { toMinutes } from '../../lib/timetableLayout';
import { useScreenShape } from '../../lib/useScreenShape';

const DAY_SHORT = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
const DAY_LONG = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
/** Hauteur d'une heure ; sur ordinateur les cases sont plus grandes et portent le nom entier de la matière */
const PX_PER_HOUR = 34;
const PX_PER_HOUR_WIDE = 56;
/** Hauteur d'une plage d'heures vides repliée */
const FOLD_PX = 26;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const METHOD: Record<BurnoutPlan['pauseStyle'], string> = {
  pomodoro_25_5: 'méthode Pomodoro (pause de 5 min toutes les 25 min)',
  blocks_50_10: 'blocs de 50 min (pause de 10 min entre deux)',
  marathon: 'sans pause',
  when_tired: 'pause quand la fatigue arrive',
};

/** Nom court dans une case étroite : « Maths », « PC », « SVT », « Fr. »… */
function shortName(name: string): string {
  switch (subjectFamily(name)) {
    case 'maths': return 'Maths';
    case 'pc': return /chimie/i.test(name) && !/phys/i.test(name) ? 'Chimie' : 'PC';
    case 'svt': return 'SVT';
    case 'francais': return 'Fr.';
    case 'philo': return 'Philo';
    case 'hg': return /edhc|civi/i.test(name) ? 'EDHC' : 'HG';
    case 'eps': return 'EPS';
    case 'langue': return `${name.trim().slice(0, 4)}.`;
    default: return name.trim().split(/\s+/)[0].slice(0, 7);
  }
}

/** Mot trop long pour la case (« Algorithmique ») : coupure permise après une syllabe, avec un tiret. */
function softBreaks(name: string): string {
  return name.replace(/[a-zà-ÿ]{12,}/gi, (word) => word.replace(/([aeiouyà-ÿ])(?=(?:[bcdfgklmnpqrstvz]|[cpt]h|[bcdfgpt][lr]|thm)[aeiouyà-ÿ]{1,2}[a-zà-ÿ])/gi, '$1\u00AD'));
}
/** Nom dans une grande case (ordinateur) : « Physique-Chimie », « Français », « SVT »… */
function wideName(name: string): string {
  switch (subjectFamily(name)) {
    case 'maths': return 'Maths';
    case 'pc': return /chimie/i.test(name) && !/phys/i.test(name) ? 'Chimie' : /chimie/i.test(name) ? 'Physique-Chimie' : 'Physique';
    case 'svt': return 'SVT';
    case 'francais': return 'Français';
    case 'philo': return 'Philosophie';
    case 'hg': return /edhc|civi/i.test(name) ? 'EDHC' : 'Histoire-Géo';
    case 'eps': return 'EPS';
    default: return softBreaks(name.trim());
  }
}

/** Rafraîchit le tableau quand une leçon est validée, un devoir noté ou un rattrapage ajouté. */
function useTick(): number {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const refresh = () => setTick((n) => n + 1);
    const events = [CANDLE_EVENT, QUEST_EVENT, HOMEWORK_EVENT, RHYTHM_EVENT];
    events.forEach((e) => window.addEventListener(e, refresh));
    document.addEventListener('visibilitychange', refresh);
    const every = window.setInterval(refresh, 60_000);
    return () => {
      events.forEach((e) => window.removeEventListener(e, refresh));
      document.removeEventListener('visibilitychange', refresh);
      window.clearInterval(every);
    };
  }, []);
  return tick;
}

interface Evening {
  day: number;
  ymd: string;
  start: number;
  end: number;
  minutes: number;
  capped: boolean;
  blocks: string;
  catchUp: number;
  status: 'done' | 'missed' | 'today' | 'future';
  quests: DailyQuest[];
}

export const WeekTable: React.FC<{
  userId: string;
  grade: CurriculumGradeLevel | null;
  subjects: Subject[];
  classSlots: ClassSlot[];
  cards: SubjectCardModel[] | null;
  plan?: BurnoutPlan;
  today: string;
  weekStart: string;
  selected: number;
  onSelect: (day: number) => void;
  /** Jours de la semaine qui ont un devoir (point ambre) */
  homeworkDays: Set<number>;
}> = ({ userId, grade, subjects, classSlots, cards, plan, today, weekStart, selected, onSelect, homeworkDays }) => {
  const tick = useTick();
  const shape = useScreenShape();
  const wide = shape === 'wide';
  const hourPx = wide ? PX_PER_HOUR_WIDE : PX_PER_HOUR;
  const gutter = wide ? 44 : 30;
  const todayIdx = (new Date(`${today}T12:00:00`).getDay() + 6) % 7;
  const subjectById = useMemo(() => new Map(subjects.map((s) => [s.id, s])), [subjects]);
  const showSunday = classSlots.some((c) => c.dayOfWeek === 6);
  const days = showSunday ? [0, 1, 2, 3, 4, 5, 6] : [0, 1, 2, 3, 4, 5];

  // Les soirs de la semaine (lundi → vendredi) avec le rythme validé
  const evenings = useMemo<Evening[]>(() => {
    if (!plan) return [];
    const lit = litDays(userId);
    const catchUp = new Map((readRebalance(userId)?.plan || []).map((c) => [c.ymd, c.minutes]));
    const timetable = { subjects, classSlots, grade, rhythm: plan };
    const nowMin = new Date().getHours() * 60 + new Date().getMinutes();
    const validated = localYmd(new Date(plan.validatedAt));
    const out: Evening[] = [];
    for (let d = 0; d < 5; d++) {
      const s = eveningSession(plan, d);
      if (!s) continue;
      const ymd = addDays(weekStart, d);
      const past = ymd < today || (ymd === today && nowMin >= s.end + 60);
      // Soirs d'avant la validation du rythme : rien à afficher (ils ne comptent pas)
      if (past && ymd <= validated) continue;
      const status: Evening['status'] = past ? (sessionDone(plan, lit, ymd) ? 'done' : 'missed') : ymd === today ? 'today' : 'future';
      let quests: DailyQuest[] = [];
      if (cards?.length && !past) {
        quests = ymd === today ? getDailyQuests(userId, cards, timetable, today)?.quests || [] : predictEveningQuests(userId, cards, timetable, ymd);
      }
      out.push({ day: d, ymd, start: s.start, end: s.end, minutes: s.minutes, capped: s.capped, blocks: s.blocks, catchUp: catchUp.get(ymd) || 0, status, quests });
    }
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plan, userId, subjects, classSlots, grade, cards, today, weekStart, tick]);

  // Plage horaire : du premier cours (ou du créneau) à la fin de la séance du soir
  const range = useMemo(() => {
    const starts: number[] = [];
    const ends: number[] = [];
    for (const c of classSlots) {
      const s = toMinutes(c.startTime);
      const e = toMinutes(c.endTime);
      if (s !== null && e !== null && e > s) { starts.push(s); ends.push(e); }
    }
    for (const e of evenings) { starts.push(e.start); ends.push(e.end + e.catchUp); }
    if (!starts.length) return null;
    const from = Math.max(5 * 60, Math.floor(Math.min(...starts) / 60) * 60);
    // Une soirée peut finir après minuit (jusqu'à 4 h du matin)
    const to = Math.min(28 * 60, Math.ceil(Math.max(...ends) / 60) * 60);
    return { from, to };
  }, [classSlots, evenings]);

  const [nowMin, setNowMin] = useState(() => new Date().getHours() * 60 + new Date().getMinutes());
  useEffect(() => { setNowMin(new Date().getHours() * 60 + new Date().getMinutes()); }, [tick]);

  // Axe des heures : 2 heures vides ou plus d'affilée (ex. 12 h → 18 h) sont repliées en une fine bande
  const axis = useMemo(() => {
    if (!range) return null;
    const busy = new Set<number>();
    const mark = (s: number, e: number) => { for (let h = Math.floor(s / 60); h < Math.ceil(e / 60); h++) busy.add(h); };
    for (const c of classSlots) {
      const s = toMinutes(c.startTime);
      const e = toMinutes(c.endTime);
      if (s !== null && e !== null && e > s) mark(s, e);
    }
    for (const e of evenings) mark(e.start, e.end + e.catchUp);
    const pieces: { start: number; end: number; top: number; height: number; folded: boolean }[] = [];
    let top = 0;
    let h = range.from / 60;
    const last = range.to / 60;
    while (h < last) {
      let k = h;
      while (k < last && !busy.has(k)) k++;
      if (k - h >= 2) {
        pieces.push({ start: h * 60, end: k * 60, top, height: FOLD_PX, folded: true });
        top += FOLD_PX;
        h = k;
      } else {
        pieces.push({ start: h * 60, end: (h + 1) * 60, top, height: hourPx, folded: false });
        top += hourPx;
        h += 1;
      }
    }
    return { pieces, height: top };
  }, [range, classSlots, evenings, hourPx]);

  if (!range || !axis) return null;
  const y = (m: number) => {
    const p = axis.pieces.find((x) => m >= x.start && m < x.end) || (m >= range.to ? axis.pieces[axis.pieces.length - 1] : axis.pieces[0]);
    return p.top + (Math.max(p.start, Math.min(p.end, m)) - p.start) * (p.height / (p.end - p.start));
  };
  const height = axis.height;
  const selectedEvening = evenings.find((e) => e.day === selected);
  const dateOf = (d: number) => Number(addDays(weekStart, d).slice(8));

  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 duo:rounded-[22px]" aria-label="Ta semaine : cours et révisions avec KONAN">
      <div className="flex items-baseline justify-between gap-3 px-4 pt-3.5">
        <h2 className="text-[16px] font-bold text-slate-900 dark:text-white">Ta semaine</h2>
        {plan && <span className="text-[12.5px] text-slate-600 dark:text-slate-400">{plan.follow ? (plan.score < plan.initialScore ? 'Objectif' : 'Indice') : 'Risque validé'} {plan.score} %</span>}
      </div>
      {/* Légende */}
      <div className="flex flex-wrap gap-x-3.5 gap-y-1 px-4 pb-2.5 pt-1.5 text-[11.5px] text-slate-600 dark:text-slate-400" aria-hidden="true">
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm border-l-2 border-slate-500 bg-slate-200 dark:bg-slate-700" />Cours</span>
        {plan && <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-blue-600" />Révision KONAN</span>}
        {plan && <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-blue-200 dark:bg-blue-900" />Pause</span>}
        {evenings.some((e) => e.catchUp > 0) && <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-amber-400" />Rattrapage</span>}
      </div>

      <div className="px-2 pb-3">
        {/* En-têtes des jours : toucher = choisir le jour */}
        <div className="grid" style={{ gridTemplateColumns: `${gutter}px repeat(${days.length}, minmax(0, 1fr))` }}>
          <span />
          {days.map((d) => {
            const on = d === selected;
            const isToday = d === todayIdx;
            return (
              <button
                key={d}
                type="button"
                onClick={() => onSelect(d)}
                aria-pressed={on}
                aria-label={`${cap(DAY_LONG[d])} ${dateOf(d)}${isToday ? ' (aujourd’hui)' : ''}${homeworkDays.has(d) ? ', devoir' : ''}`}
                className={`relative mx-0.5 flex min-h-[44px] flex-col items-center justify-center rounded-lg transition-colors cursor-pointer lg:mx-1 lg:min-h-[54px] lg:rounded-xl ${on ? 'bg-blue-600 text-white' : isToday ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300' : 'text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800'}`}
              >
                {homeworkDays.has(d) && <span aria-hidden="true" className={`absolute right-1 top-1 h-1.5 w-1.5 rounded-full ${on ? 'bg-white' : 'bg-amber-500'}`} />}
                <span className="text-[11.5px] font-semibold lg:text-[14.5px]">{DAY_SHORT[d]}</span>
                <span className={`text-[11px] tabular-nums lg:text-[13.5px] ${on ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'}`}>{dateOf(d)}</span>
              </button>
            );
          })}
        </div>

        {/* Grille horaire */}
        <div className="relative mt-1.5 grid" style={{ gridTemplateColumns: `${gutter}px repeat(${days.length}, minmax(0, 1fr))`, height }} aria-hidden="true">
          {/* Lignes des heures ; bandes repliées (heures sans rien) */}
          {axis.pieces.map((p) => (
            <React.Fragment key={p.start}>
              <div className="pointer-events-none absolute inset-x-0" style={{ top: p.top }}>
                <div className="border-t border-slate-100 dark:border-slate-800" style={{ marginLeft: gutter }} />
                <span className="absolute -top-[7px] left-0 w-[26px] text-right text-[10px] tabular-nums text-slate-400 dark:text-slate-500 lg:-top-[9px] lg:w-[36px] lg:text-[12.5px] lg:text-slate-500 lg:dark:text-slate-400">{(p.start / 60) % 24}h</span>
              </div>
              {p.folded && (
                <div
                  className="pointer-events-none absolute right-0 flex items-center justify-center rounded-md bg-slate-50 text-[10px] lg:text-[12px] text-slate-400 dark:bg-slate-800/40 dark:text-slate-500"
                  style={{ left: gutter, top: p.top + 3, height: p.height - 6, backgroundImage: 'repeating-linear-gradient(135deg, transparent 0 6px, rgba(148,163,184,0.14) 6px 8px)' }}
                >
                  {(p.start / 60) % 24} h – {(p.end / 60) % 24} h
                </div>
              )}
            </React.Fragment>
          ))}
          <div className="pointer-events-none absolute inset-x-0" style={{ top: height }}>
            <div className="border-t border-slate-100 dark:border-slate-800" style={{ marginLeft: gutter }} />
            <span className="absolute -top-[7px] left-0 w-[26px] text-right text-[10px] tabular-nums text-slate-400 dark:text-slate-500 lg:-top-[9px] lg:w-[36px] lg:text-[12.5px] lg:text-slate-500 lg:dark:text-slate-400">{range.to === 1440 ? 24 : (range.to / 60) % 24}h</span>
          </div>
          <span />
          {days.map((d) => {
            const evening = evenings.find((e) => e.day === d);
            return (
              <div
                key={d}
                onClick={() => onSelect(d)}
                className={`relative mx-0.5 cursor-pointer rounded-md lg:mx-1 ${d === selected ? 'bg-blue-50/70 dark:bg-blue-950/20' : ''}`}
              >
                {/* Cours (pâles pendant les vacances : la semaine habituelle reste visible et modifiable) */}
                {classSlots.filter((c) => c.dayOfWeek === d).map((c, i) => {
                  const s = toMinutes(c.startTime);
                  const e = toMinutes(c.endTime);
                  if (s === null || e === null || e <= s) return null;
                  const subject = subjectById.get(c.subjectId);
                  const color = subject?.color || '#64748B';
                  const h = y(e) - y(s);
                  // Vacances : cases pâles ; sur ordinateur et téléphone couché, chaque matière garde sa couleur (fondateur 2026-12-28)
                  const off = shape === 'tall' && Boolean(holidayOn(addDays(weekStart, d)));
                  return (
                    <div
                      key={c.id}
                      className={`kb-screen absolute inset-x-0 overflow-hidden rounded-[5px] border-l-[3px] px-1 py-0.5 lg:rounded-xl lg:border-l-[5px] lg:pl-2 lg:pr-1 lg:py-1.5 ${off ? 'grayscale' : ''}`}
                      style={{ top: y(s) + 1, height: Math.max(12, h - 2), borderColor: color, background: `${color}${off ? '12' : wide ? '2E' : '26'}`, animationDelay: `${Math.min(400, i * 40)}ms` }}
                    >
                      <span className="block truncate text-[10px] font-semibold leading-tight text-slate-900 dark:text-white lg:line-clamp-2 lg:whitespace-normal lg:font-display lg:text-[14.5px] lg:font-extrabold">{(wide ? wideName : shortName)(subject?.name || 'Cours')}</span>
                      {h >= 34 && <span className="block truncate text-[9.5px] leading-tight text-slate-600 dark:text-slate-300 lg:mt-0.5 lg:text-[12.5px]">{formatClock(s)}</span>}
                    </div>
                  );
                })}
                {/* Séance KONAN du soir */}
                {evening && (
                  <EveningBlock evening={evening} pauseStyle={plan!.pauseStyle} top={y(evening.start)} pxPerMin={hourPx / 60} />
                )}
                {/* Heure actuelle */}
                {d === todayIdx && nowMin >= range.from && nowMin <= range.to && (
                  <div className="pointer-events-none absolute inset-x-0 z-10" style={{ top: y(nowMin) }}>
                    <div className="h-[2px] bg-red-500" />
                    <div className="absolute -left-1 -top-[3px] h-2 w-2 rounded-full bg-red-500" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Le soir du jour choisi */}
      {plan && (
        <div className="border-t border-slate-100 px-4 py-3 dark:border-slate-800">
          {selectedEvening ? (
            <EveningDetail evening={selectedEvening} plan={plan} isToday={selected === todayIdx} />
          ) : (
            <p className="text-[13.5px] leading-snug text-slate-700 dark:text-slate-300">
              {cap(DAY_LONG[selected])} : pas de séance fixe. KONAN reprend tes questions ratées de la semaine, sans dépasser ton coucher ({formatClock(plan.bedtime)}).
            </p>
          )}
        </div>
      )}
    </section>
  );
};

/** La séance du soir dans sa colonne : blocs de travail, pauses, rattrapage ; vert si faite, pâle si ratée. */
const EveningBlock: React.FC<{ evening: Evening; pauseStyle: BurnoutPlan['pauseStyle']; top: number; pxPerMin: number }> = ({ evening, pauseStyle, top, pxPerMin }) => {
  const segments = sessionSegments(evening.minutes, pauseStyle);
  const done = evening.status === 'done';
  const missed = evening.status === 'missed';
  return (
    <div className="kb-grow-down absolute inset-x-0 z-[1] flex flex-col" style={{ top: top + 1, animationDelay: `${150 + evening.day * 70}ms` }}>
      {segments.map((s, i) => (
        <div
          key={i}
          className={`${s.work
            ? done ? 'bg-emerald-500' : missed ? 'border border-dashed border-red-300 bg-red-50 dark:border-red-500/40 dark:bg-red-500/10' : 'bg-blue-600'
            : done ? 'bg-emerald-100 dark:bg-emerald-900/40' : missed ? 'bg-transparent' : 'bg-blue-200 dark:bg-blue-900'} rounded-[4px]`}
          style={{ height: Math.max(2, s.min * pxPerMin - 1), marginBottom: 1 }}
        >
          {i === 0 && (
            <span className={`flex items-center gap-0.5 px-1 pt-0.5 text-[9.5px] font-semibold leading-tight ${missed ? 'text-red-700 dark:text-red-300' : 'text-white'}`}>
              {done && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
              {done ? 'Fait' : missed ? 'Ratée' : 'KONAN'}
            </span>
          )}
        </div>
      ))}
      {evening.catchUp > 0 && !done && !missed && (
        <div className="flex items-center rounded-[4px] bg-amber-400" style={{ height: Math.max(14, evening.catchUp * pxPerMin - 1) }}>
          <span className="block px-1 text-[9.5px] font-semibold leading-none text-amber-950">+{evening.catchUp} min</span>
        </div>
      )}
    </div>
  );
};

/** Détail du soir choisi : créneau, méthode, matières et mini-leçons (même calcul que le programme du jour). */
const EveningDetail: React.FC<{ evening: Evening; plan: BurnoutPlan; isToday: boolean }> = ({ evening, plan, isToday }) => {
  const title = isToday ? 'Ce soir avec KONAN' : `${cap(DAY_LONG[evening.day])} soir avec KONAN`;
  const total = evening.quests.reduce((a, q) => a + q.target, 0);
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-[14.5px] font-bold text-slate-900 dark:text-white">{title}</h3>
        <span className="shrink-0 text-[13px] font-semibold tabular-nums text-slate-900 dark:text-white">{windowLabel(evening.start, evening.end + evening.catchUp)}</span>
      </div>
      {evening.status === 'done' && <p className="mt-1 text-[13.5px] font-medium text-emerald-700 dark:text-emerald-400">Séance faite : ta bougie était allumée.</p>}
      {evening.status === 'missed' && <p className="mt-1 text-[13.5px] text-red-700 dark:text-red-300">{plan.follow ? 'Séance pas faite.' : 'Séance ratée : +4 % sur ton indice pendant 7 jours.'} « {plan.follow ? 'Rattraper sans stress' : 'Rééquilibrer sans stress'} » sur l’accueil la répartit sur les soirs suivants.</p>}
      {(evening.status === 'today' || evening.status === 'future') && (
        <>
          <p className="mt-0.5 text-[13px] text-slate-600 dark:text-slate-400">
            {evening.blocks} · {METHOD[plan.pauseStyle]}{evening.capped ? ' · jour chargé : séance courte' : ''} · tes erreurs reviennent dans « Révisions »
          </p>
          {evening.catchUp > 0 && (
            <p className="mt-1.5 rounded-lg bg-amber-50 px-2.5 py-1.5 text-[12.5px] text-amber-900 dark:bg-amber-500/10 dark:text-amber-200">+{evening.catchUp} min de rattrapage (séance ratée rééquilibrée)</p>
          )}
          {/* Aujourd'hui : le programme (avec la progression) est juste en dessous du tableau */}
          {evening.quests.length > 0 && !isToday && (
            <ul className="mt-2.5 space-y-1.5">
              {evening.quests.map((q) => (
                <li key={q.id} className="flex items-center gap-2.5 text-[13.5px]">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: q.color }} aria-hidden="true" />
                  <span className="min-w-0 flex-1 truncate text-slate-900 dark:text-white">{q.title}{q.reason === 'devoir' ? ' (devoir)' : ''}</span>
                  <span className="shrink-0 tabular-nums text-slate-600 dark:text-slate-400">{q.target} mini-leçons</span>
                </li>
              ))}
            </ul>
          )}
          {evening.quests.length > 0 && (
            <p className="mt-2 text-[12px] text-slate-500 dark:text-slate-400">
              {total} mini-leçons ≈ {Math.round((total * 7.5) / 5) * 5} min, dans ton créneau. {isToday ? 'Ton programme est juste en dessous, avec ta progression.' : 'Prévision : elle s’ajuste à ce que tu travailles d’ici là.'}
            </p>
          )}
        </>
      )}
    </div>
  );
};

export default WeekTable;
