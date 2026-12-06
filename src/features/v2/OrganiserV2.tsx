import React, { useEffect, useMemo, useState } from 'react';
import { CalendarDays, Camera, Check, ChevronRight, Clock, Settings2 } from 'lucide-react';
import type { ClassSlot, StudyPreferences, Subject } from '../../types';
import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import type { SubjectCardModel } from '../../lib/curriculum/mastery';
import { getReviewMap, localYmd } from '../../lib/curriculum/reviewMemory';
import { matchSubjectToStemCurriculum } from '../../lib/curriculum/curriculumMatcher';
import { CANDLE_EVENT, getCandleHistory } from '../../lib/candle';
import { HOMEWORK_EVENT, HOMEWORK_KIND_LABEL, listHomework } from '../../lib/homework';
import {
  buildWeekPlan,
  clearFrozenPlan,
  dayTitle,
  frozenTodayPlan,
  lastWorkedFrom,
  lessonsDoneTodayBySubject,
  lessonsLabel,
  lessonsPerDay,
  minutesLabel,
  readOrganizer,
  RHYTHMS,
  type PlanDay,
  type PlanItem,
  type Rhythm,
} from '../../lib/studyOrganizer';
import { getStudyMinutes } from '../../lib/studyChrono';
import { KonanMascot } from '../../components/common/KonanMascot';
import { soundFX } from '../../lib/audioEffects';
import { SubjectGlyph } from './SubjectGlyph';
import { useSubjectCards } from './useSubjectCards';
import { ListSkeleton } from './MatieresV2';

const click = () => { try { soundFX.playClick(); } catch { /* son indisponible */ } };

interface Props {
  userId: string;
  grade: CurriculumGradeLevel | null;
  preferences: StudyPreferences;
  subjects: Subject[];
  classSlots: ClassSlot[];
  isDemoMode?: boolean;
  onUpdatePreferences: (prefs: StudyPreferences) => void;
  onUploadSchedule: () => void;
  onOpenTimetable: () => void;
  onOpenSubject: (key: string) => void;
}

const RHYTHM_TEXT: Record<Rhythm, string> = { 15: '15 min par jour', 30: '30 min par jour', 60: '1 h par jour' };

/** Jours de cours par carte de matière (Physique-Chimie au tableau = cartes Physique et Chimie). */
function classDaysByCard(cards: SubjectCardModel[], subjects: Subject[], slots: ClassSlot[], grade: CurriculumGradeLevel | null): Record<string, number[]> {
  const out: Record<string, number[]> = {};
  const nameById = new Map(subjects.map((s) => [s.id, s.name]));
  for (const slot of slots) {
    const name = nameById.get(slot.subjectId);
    if (!name) continue;
    const match = matchSubjectToStemCurriculum(name, grade);
    if (!match.isStemSubject || !match.stemSubjectId) continue;
    for (const c of cards) {
      if (c.subjectId !== match.stemSubjectId) continue;
      const list = out[c.key] || (out[c.key] = []);
      if (!list.includes(slot.dayOfWeek)) list.push(slot.dayOfWeek);
    }
  }
  return out;
}

/**
 * KONAN V2 (lot E) — onglet EDT : « Organiser mes séances d'études », 100 % facultatif.
 * Sans réglage : une invitation. Avec : le plan du jour (mini-leçons, pas de chrono), les jours suivants,
 * le temps de travail de la semaine et l'emploi du temps.
 */
export const OrganiserV2: React.FC<Props> = ({ userId, grade, preferences, subjects, classSlots, isDemoMode, onUpdatePreferences, onUploadSchedule, onOpenTimetable, onOpenSubject }) => {
  const settings = readOrganizer(preferences);
  const [setupOpen, setSetupOpen] = useState(false);
  const { cards } = useSubjectCards(userId, grade);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const refresh = () => setTick((n) => n + 1);
    window.addEventListener(CANDLE_EVENT, refresh);
    window.addEventListener(HOMEWORK_EVENT, refresh);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.removeEventListener(CANDLE_EVENT, refresh);
      window.removeEventListener(HOMEWORK_EVENT, refresh);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

  const saveRhythm = (rhythm: Rhythm | null) => {
    clearFrozenPlan(userId);
    onUpdatePreferences({
      ...preferences,
      v2Organizer: rhythm ? { enabled: true, rhythm, updatedAt: new Date().toISOString() } : { enabled: false, rhythm: settings?.rhythm || 15, updatedAt: new Date().toISOString() },
    });
    setSetupOpen(false);
  };

  const plan = useMemo<{ today: PlanItem[]; next: PlanDay[] } | null>(() => {
    if (!settings || !cards || !cards.length) return null;
    const today = localYmd();
    const reviews = Object.values(getReviewMap(userId));
    const byKey = new Map(cards.map((c) => [c.key, c]));
    const input = {
      today,
      rhythm: settings.rhythm,
      subjects: cards.map((c) => ({ key: c.key, title: c.title, color: c.color, glyph: c.glyph })),
      classDays: classDaysByCard(cards, subjects, classSlots, grade),
      homework: listHomework(userId).map((h) => ({ subjectKey: h.subjectKey, date: h.date, label: HOMEWORK_KIND_LABEL[h.kind] })),
      lastWorked: lastWorkedFrom(getCandleHistory(userId), today),
      dueReviews: (key: string, ymd: string) => {
        const c = byKey.get(key);
        if (!c) return 0;
        return reviews.filter((e) => e.subject === c.subjectId && e.grade === grade && c.volets.includes(e.subCategory)
          && (ymd === today ? e.due <= ymd : e.due === ymd)).length;
      },
    };
    const week = buildWeekPlan(input);
    return { today: frozenTodayPlan(userId, settings.rhythm, () => week[0].items, today), next: week.slice(1) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settings?.rhythm, cards, subjects, classSlots, grade, userId, tick]);

  const done = useMemo(() => lessonsDoneTodayBySubject(userId), [userId, tick]);
  const minutes = useMemo(() => getStudyMinutes(userId), [userId, tick]);

  if (!settings || setupOpen) {
    return (
      <div className="mx-auto w-full max-w-xl space-y-5 pb-28">
        <Header />
        {!settings && !setupOpen ? (
          <Invite onStart={() => { click(); setSetupOpen(true); }} />
        ) : (
          <Setup
            current={settings?.rhythm || null}
            hasTimetable={classSlots.length > 0}
            isDemoMode={isDemoMode}
            onUpload={onUploadSchedule}
            onCancel={() => setSetupOpen(false)}
            onSave={(r) => { click(); saveRhythm(r); }}
          />
        )}
        <TimetableLink count={classSlots.length} onOpen={onOpenTimetable} />
        <WorkTime minutes={minutes} />
      </div>
    );
  }

  const goal = lessonsPerDay(settings.rhythm);
  const todayItems = plan?.today || [];
  const doneCount = todayItems.reduce((n, it) => n + Math.min(it.lessons, done[it.key] || 0), 0);
  const allDone = todayItems.length > 0 && doneCount >= goal;

  return (
    <div className="mx-auto w-full max-w-xl space-y-5 pb-28">
      <Header />

      {/* Aujourd'hui */}
      <section className="rounded-3xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.05)] dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-sky-700 dark:text-sky-300">Aujourd’hui</p>
            <h2 className="text-lg font-black text-slate-900 dark:text-white">{lessonsLabel(goal)} <span className="font-bold text-slate-500 dark:text-slate-400">{minutesLabel(goal)}</span></h2>
          </div>
          <span className="shrink-0 rounded-full bg-sky-50 px-2.5 py-1 text-[12px] font-black tabular-nums text-sky-800 dark:bg-sky-500/15 dark:text-sky-200">{Math.min(doneCount, goal)}/{goal}</span>
        </div>

        {allDone && (
          <div className="mt-3 flex items-center gap-3 rounded-2xl bg-emerald-50 p-3 dark:bg-emerald-500/10">
            <KonanMascot pose="jump" size={52} className="shrink-0" />
            <p className="text-[14px] font-bold text-emerald-800 dark:text-emerald-200">Objectif du jour atteint ! Tout ce que tu fais en plus compte aussi pour ta bougie.</p>
          </div>
        )}

        {!plan ? (
          <div className="mt-3"><ListSkeleton /></div>
        ) : (
          <ul className="mt-3 space-y-2">
            {todayItems.map((it) => {
              const n = Math.min(it.lessons, done[it.key] || 0);
              const complete = n >= it.lessons;
              return (
                <li key={it.key}>
                  <button
                    type="button"
                    onClick={() => { click(); onOpenSubject(it.key); }}
                    className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left cursor-pointer transition ${
                      complete
                        ? 'border-emerald-200 bg-emerald-50/60 dark:border-emerald-500/30 dark:bg-emerald-500/5'
                        : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <SubjectGlyph glyph={it.glyph as any} color={it.color} size="md" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[15px] font-black text-slate-900 dark:text-white">{it.title}</span>
                      <span className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[12.5px] font-semibold text-slate-500 dark:text-slate-400">
                        <span>{lessonsLabel(it.lessons)} {minutesLabel(it.lessons)}</span>
                        <ReasonChip item={it} />
                      </span>
                    </span>
                    {complete ? (
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"><Check className="h-5 w-5" strokeWidth={3} /></span>
                    ) : (
                      <span className="flex shrink-0 items-center gap-1 text-[13px] font-black tabular-nums text-slate-500 dark:text-slate-400">{n}/{it.lessons}<ChevronRight className="h-4 w-4" /></span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
        <p className="mt-3 text-[12.5px] font-medium text-slate-500 dark:text-slate-400">
          Une proposition, pas une obligation : tu peux travailler n’importe quelle autre matière.
        </p>
      </section>

      {/* Les prochains jours */}
      {plan && plan.next.length > 0 && (
        <section className="rounded-3xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="flex items-center gap-2 text-[14px] font-black text-slate-900 dark:text-white"><CalendarDays className="h-4 w-4 text-sky-700 dark:text-sky-300" />Les prochains jours</h3>
          <ul className="mt-2 divide-y divide-slate-100 dark:divide-slate-800">
            {plan.next.map((d) => (
              <li key={d.ymd} className="flex items-start gap-3 py-2.5">
                <span className="w-20 shrink-0 pt-0.5 text-[13px] font-bold text-slate-600 dark:text-slate-300">{dayTitle(d.ymd)}</span>
                <span className="flex min-w-0 flex-1 flex-wrap gap-1.5">
                  {d.items.map((it) => (
                    <span key={it.key} title={it.reasonText} className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[12px] font-bold" style={{ borderColor: `${it.color}55`, color: it.color }}>
                      {it.title}
                      <span className="text-slate-500 dark:text-slate-400">×{it.lessons}</span>
                      {it.reason === 'devoir' && <span aria-label="devoir">📝</span>}
                    </span>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <WorkTime minutes={minutes} />
      <TimetableLink count={classSlots.length} onOpen={onOpenTimetable} />

      <section className="flex flex-wrap gap-2">
        <button type="button" onClick={() => { click(); setSetupOpen(true); }} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[13px] font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer">
          <Settings2 className="h-4 w-4" />Changer mon rythme ({RHYTHM_TEXT[settings.rhythm]})
        </button>
        <button type="button" onClick={() => { click(); saveRhythm(null); }} className="rounded-xl px-3 py-2 text-[13px] font-bold text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer">
          Revenir au mode libre
        </button>
      </section>
    </div>
  );
};

const Header: React.FC = () => (
  <header className="pt-1">
    <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">Mes séances</h1>
    <p className="text-[14px] font-medium text-slate-500 dark:text-slate-400">Facultatif : tu restes libre de travailler toutes tes matières.</p>
  </header>
);

const ReasonChip: React.FC<{ item: PlanItem }> = ({ item }) => {
  const tone = item.reason === 'devoir'
    ? 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-200'
    : item.reason === 'cours_demain' || item.reason === 'cours_aujourdhui'
      ? 'bg-sky-50 text-sky-800 dark:bg-sky-500/15 dark:text-sky-200'
      : item.reason === 'revision'
        ? 'bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-200'
        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300';
  return <span className={`rounded-full px-2 py-0.5 text-[11.5px] font-bold ${tone}`}>{item.reasonText}</span>;
};

const Invite: React.FC<{ onStart: () => void }> = ({ onStart }) => (
  <section className="overflow-hidden rounded-3xl border border-sky-200 bg-gradient-to-b from-sky-50 to-white p-5 text-center dark:border-sky-500/30 dark:from-sky-500/10 dark:to-slate-900">
    <KonanMascot pose="wave" size={110} className="mx-auto" />
    <h2 className="mt-2 text-xl font-black text-slate-900 dark:text-white">Organiser mes séances d’études</h2>
    <p className="mx-auto mt-1.5 max-w-sm text-[14px] font-medium text-slate-600 dark:text-slate-300">
      Dis-moi combien de temps tu as par jour. Je te propose chaque jour quoi travailler, avec tes cours, tes devoirs et la révision espacée.
    </p>
    <button type="button" onClick={onStart} className="mt-4 rounded-2xl bg-sky-500 px-6 py-3 text-[15px] font-black uppercase tracking-wide text-white shadow-[0_4px_0_#0369A1] hover:bg-sky-400 active:translate-y-0.5 cursor-pointer">
      Organiser mes séances
    </button>
  </section>
);

const Setup: React.FC<{
  current: Rhythm | null;
  hasTimetable: boolean;
  isDemoMode?: boolean;
  onUpload: () => void;
  onCancel: () => void;
  onSave: (r: Rhythm) => void;
}> = ({ current, hasTimetable, isDemoMode, onUpload, onCancel, onSave }) => {
  const [rhythm, setRhythm] = useState<Rhythm>(current || 15);
  return (
    <section className="space-y-4 rounded-3xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div>
        <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-sky-700 dark:text-sky-300">1. Ton emploi du temps</p>
        {hasTimetable ? (
          <p className="mt-1 flex items-center gap-1.5 text-[14px] font-bold text-emerald-700 dark:text-emerald-300"><Check className="h-4 w-4" strokeWidth={3} />Emploi du temps enregistré : je sais quels cours tu as demain.</p>
        ) : (
          <p className="mt-1 text-[14px] font-medium text-slate-600 dark:text-slate-300">Envoie une photo ou un PDF : je saurai quels cours tu as demain. Tu peux aussi le faire plus tard.</p>
        )}
        {!isDemoMode && (
          <button type="button" onClick={() => { click(); onUpload(); }} className="mt-2 inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-[13px] font-bold text-sky-800 hover:bg-sky-100 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-200 dark:hover:bg-sky-500/20 cursor-pointer">
            <Camera className="h-4 w-4" />{hasTimetable ? 'Envoyer un nouvel emploi du temps' : 'Envoyer mon emploi du temps'}
          </button>
        )}
      </div>

      <div>
        <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-sky-700 dark:text-sky-300">2. Ton rythme</p>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {RHYTHMS.map((r) => {
            const on = r === rhythm;
            return (
              <button
                key={r}
                type="button"
                onClick={() => { click(); setRhythm(r); }}
                aria-pressed={on}
                className={`rounded-2xl border-2 p-3 text-center cursor-pointer transition ${
                  on ? 'border-sky-500 bg-sky-50 dark:bg-sky-500/15' : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800'
                }`}
              >
                <span className="block text-[17px] font-black text-slate-900 dark:text-white">{r === 60 ? '1 h' : `${r} min`}</span>
                <span className="block text-[12px] font-semibold text-slate-500 dark:text-slate-400">par jour</span>
                <span className="mt-1 block text-[12px] font-bold text-sky-800 dark:text-sky-200">{lessonsLabel(lessonsPerDay(r))}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-[12.5px] font-medium text-slate-500 dark:text-slate-400">Les minutes sont une indication : ta journée est validée quand tu termines tes mini-leçons, pas avec un chrono.</p>
      </div>

      <div className="flex gap-2">
        <button type="button" onClick={() => onSave(rhythm)} className="flex-1 rounded-2xl bg-sky-500 px-4 py-3 text-[15px] font-black uppercase tracking-wide text-white shadow-[0_4px_0_#0369A1] hover:bg-sky-400 active:translate-y-0.5 cursor-pointer">
          {current ? 'Enregistrer' : 'Voir mon plan'}
        </button>
        <button type="button" onClick={onCancel} className="rounded-2xl px-4 py-3 text-[14px] font-bold text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer">
          Annuler
        </button>
      </div>
    </section>
  );
};

const TimetableLink: React.FC<{ count: number; onOpen: () => void }> = ({ count, onOpen }) => (
  <button type="button" onClick={() => { click(); onOpen(); }} className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 text-left hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800/60 cursor-pointer">
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300"><CalendarDays className="h-5 w-5" /></span>
    <span className="min-w-0 flex-1">
      <span className="block text-[15px] font-black text-slate-900 dark:text-white">Mon emploi du temps</span>
      <span className="block text-[12.5px] font-semibold text-slate-500 dark:text-slate-400">{count ? `${count} cours dans la semaine` : 'Pas encore enregistré'}</span>
    </span>
    <ChevronRight className="h-5 w-5 text-slate-400" />
  </button>
);

const WorkTime: React.FC<{ minutes: { today: number; week: { ymd: string; min: number }[] } }> = ({ minutes }) => {
  const max = Math.max(30, ...minutes.week.map((d) => d.min));
  const total = minutes.week.reduce((a, d) => a + d.min, 0);
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-2">
        <h3 className="flex items-center gap-2 text-[14px] font-black text-slate-900 dark:text-white"><Clock className="h-4 w-4 text-sky-700 dark:text-sky-300" />Temps de travail</h3>
        <span className="text-[12.5px] font-bold text-slate-500 dark:text-slate-400">Aujourd’hui : {minutes.today} min · 7 jours : {total} min</span>
      </div>
      <div className="mt-3 flex h-20 items-end gap-1.5" aria-hidden="true">
        {minutes.week.map((d, i) => (
          <div key={d.ymd} className="flex flex-1 flex-col items-center gap-1">
            <div className={`w-full rounded-md ${i === 6 ? 'bg-sky-500' : 'bg-sky-200 dark:bg-sky-500/40'}`} style={{ height: `${Math.max(4, Math.round((d.min / max) * 64))}px` }} />
            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">{['L', 'M', 'M', 'J', 'V', 'S', 'D'][(new Date(`${d.ymd}T12:00:00`).getDay() + 6) % 7]}</span>
          </div>
        ))}
      </div>
      <p className="mt-2 text-[12px] font-medium text-slate-500 dark:text-slate-400">Compté seulement pendant les mini-leçons et les tests, en pause dès que tu t’arrêtes.</p>
    </section>
  );
};
