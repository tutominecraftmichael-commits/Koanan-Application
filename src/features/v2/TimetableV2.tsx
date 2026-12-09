import React, { useEffect, useMemo, useState } from 'react';
import { Camera, ChevronRight, Plus, Settings2, Trash2, X } from 'lucide-react';
import type { ClassSlot, DayOfWeek, StudyPreferences, Subject } from '../../types';
import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import { getReviewMap, localYmd } from '../../lib/curriculum/reviewMemory';
import { classDaysByCard } from '../../lib/dailyQuests';
import { CANDLE_EVENT, getCandleHistory } from '../../lib/candle';
import { HOMEWORK_EVENT, HOMEWORK_KIND_LABEL, listHomework } from '../../lib/homework';
import {
  addDays,
  buildWeekPlan,
  clearFrozenPlan,
  frozenTodayPlan,
  lastWorkedFrom,
  lessonsDoneTodayBySubject,
  lessonsLabel,
  MINUTES_PER_LESSON,
  readOrganizer,
  RHYTHMS,
  weekdayOf,
  type PlanItem,
  type Rhythm,
} from '../../lib/studyOrganizer';
import { gridHours, hourLabel, overlaps, placeRevision, toHHMM, toMinutes, type Interval } from '../../lib/timetableLayout';
import { soundFX } from '../../lib/audioEffects';
import { SubjectGlyph } from './SubjectGlyph';
import { useSubjectCards } from './useSubjectCards';

/**
 * Onglet EDT (refonte du 2026-12-09, « ça doit être professionnel ») : l'emploi du temps de l'école en grille
 * de la semaine, modifiable cours par cours, import par photo, et les révisions de KONAN posées dans les
 * heures libres. Sobre : pas de mascotte, pas de chrono, pas de gadgets.
 */

interface Props {
  userId: string;
  grade: CurriculumGradeLevel | null;
  preferences: StudyPreferences;
  subjects: Subject[];
  classSlots: ClassSlot[];
  isDemoMode?: boolean;
  onUpdatePreferences: (prefs: StudyPreferences) => void;
  onUploadSchedule: () => void;
  onOpenSubject: (key: string) => void;
  /** Enregistre l'emploi du temps modifié (et une matière ajoutée à la main). */
  onSaveTimetable?: (subjects: Subject[], slots: ClassSlot[]) => void;
}

const DAY_SHORT = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
const DAY_LONG = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const HOUR_PX = 46;
const RHYTHM_TEXT: Record<Rhythm, string> = { 15: '15 min', 30: '30 min', 60: '1 h' };
const NEW_SUBJECT_COLORS = ['#2563EB', '#7C3AED', '#0D9488', '#16A34A', '#DC2626', '#B45309', '#0284C7', '#4F46E5', '#DB2777', '#65A30D'];

const click = () => { try { soundFX.playClick(); } catch { /* son indisponible */ } };

/** Nom court d'une matière dans une case de la grille (« Mathématiques » → « Maths »). */
export function shortSubject(name: string): string {
  const n = name.trim();
  const k = n.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  if (/^math/.test(k)) return 'Maths';
  if (/physique.*chimie|^pc$/.test(k)) return 'PC';
  if (/histoire.*geo|^hg$/.test(k)) return 'HG';
  if (/education physique|^eps$/.test(k)) return 'EPS';
  if (/^philo/.test(k)) return 'Philo';
  if (/sciences de la vie|^svt$/.test(k)) return 'SVT';
  if (/^informatique/.test(k)) return 'Info';
  if (/^francais/.test(k)) return 'Français';
  if (/^anglais/.test(k)) return 'Anglais';
  if (/^espagnol/.test(k)) return 'Espagnol';
  if (/^allemand/.test(k)) return 'Allemand';
  return n.length > 10 ? n.split(/[\s-]+/)[0].slice(0, 10) : n;
}

interface Block extends Interval { day: number; kind: 'cours' | 'revision'; slot?: ClassSlot; color: string; title: string; detail?: string; ymd?: string }

export const TimetableV2: React.FC<Props> = ({ userId, grade, preferences, subjects, classSlots, isDemoMode, onUpdatePreferences, onUploadSchedule, onOpenSubject, onSaveTimetable }) => {
  const settings = readOrganizer(preferences);
  const { cards } = useSubjectCards(userId, grade);
  const [tick, setTick] = useState(0);
  const today = localYmd();
  const todayIdx = weekdayOf(today);
  const weekStart = addDays(today, -todayIdx);
  const [selectedDay, setSelectedDay] = useState<number>(todayIdx);
  const [editing, setEditing] = useState<ClassSlot | 'new' | null>(null);
  const [rhythmOpen, setRhythmOpen] = useState(false);
  const canEdit = !isDemoMode && Boolean(onSaveTimetable);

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

  const subjectById = useMemo(() => new Map(subjects.map((s) => [s.id, s])), [subjects]);

  // Révisions de KONAN, jour par jour (aujourd'hui figé comme avant)
  const planByDay = useMemo<Record<string, PlanItem[]>>(() => {
    if (!settings || !cards || !cards.length) return {};
    const reviews = Object.values(getReviewMap(userId));
    const byKey = new Map(cards.map((c) => [c.key, c]));
    const week = buildWeekPlan({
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
    });
    const out: Record<string, PlanItem[]> = {};
    week.forEach((d, i) => { out[d.ymd] = i === 0 ? frozenTodayPlan(userId, settings.rhythm, () => d.items, today) : d.items; });
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settings?.rhythm, cards, subjects, classSlots, grade, userId, tick, today]);

  const done = useMemo(() => lessonsDoneTodayBySubject(userId), [userId, tick]);

  // Blocs de la grille : cours de l'école, puis révisions placées dans les heures libres
  const blocks = useMemo<Block[]>(() => {
    const out: Block[] = [];
    for (const slot of classSlots) {
      const start = toMinutes(slot.startTime);
      const end = toMinutes(slot.endTime);
      if (start === null || end === null || end <= start) continue;
      const subj = subjectById.get(slot.subjectId);
      out.push({ day: slot.dayOfWeek, start, end, kind: 'cours', slot, color: subj?.color || '#64748B', title: shortSubject(subj?.name || 'Cours'), detail: slot.room || undefined });
    }
    for (let d = 0; d < 7; d++) {
      const ymd = addDays(weekStart, d);
      const items = planByDay[ymd];
      if (!items || !items.length) continue;
      const lessons = items.reduce((n, it) => n + it.lessons, 0);
      const duration = Math.max(15, Math.ceil((lessons * MINUTES_PER_LESSON) / 5) * 5);
      const busy = out.filter((b) => b.day === d && b.kind === 'cours');
      const slot = placeRevision(busy, duration, { preferAfter: busy.length ? 16 * 60 : 17 * 60 });
      if (slot) out.push({ ...slot, day: d, kind: 'revision', color: '#0284C7', title: 'Révision', detail: items.map((it) => it.title).join(', '), ymd });
    }
    return out;
  }, [classSlots, subjectById, planByDay, weekStart]);

  const { first, last } = gridHours(blocks);
  const height = (last - first) * HOUR_PX;
  const selectedYmd = addDays(weekStart, selectedDay);
  const selectedItems = planByDay[selectedYmd] || [];
  const weekLabel = (() => {
    const a = new Date(`${weekStart}T12:00:00`);
    const b = new Date(`${addDays(weekStart, 6)}T12:00:00`);
    const month = (d: Date) => d.toLocaleDateString('fr-FR', { month: 'long' });
    return a.getMonth() === b.getMonth() ? `Semaine du ${a.getDate()} au ${b.getDate()} ${month(b)}` : `Semaine du ${a.getDate()} ${month(a)} au ${b.getDate()} ${month(b)}`;
  })();

  const saveRhythm = (rhythm: Rhythm | null) => {
    clearFrozenPlan(userId);
    onUpdatePreferences({
      ...preferences,
      v2Organizer: rhythm ? { enabled: true, rhythm, updatedAt: new Date().toISOString() } : { enabled: false, rhythm: settings?.rhythm || 15, updatedAt: new Date().toISOString() },
    });
    setRhythmOpen(false);
  };

  return (
    <div className="mx-auto w-full max-w-3xl space-y-4 pb-28">
      <header className="flex flex-wrap items-end justify-between gap-3 pt-1">
        <div>
          <h1 className="text-[24px] font-black tracking-tight text-slate-900 dark:text-white">Emploi du temps</h1>
          <p className="text-[13.5px] font-semibold text-slate-500 dark:text-slate-400">{weekLabel} · {classSlots.length} cours</p>
        </div>
        {!isDemoMode && (
          <div className="flex gap-2">
            <button type="button" onClick={() => { click(); onUploadSchedule(); }} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-[13px] font-bold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 cursor-pointer">
              <Camera className="h-4 w-4" />Importer
            </button>
            {canEdit && (
              <button type="button" onClick={() => { click(); setEditing('new'); }} className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-[13px] font-bold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 cursor-pointer">
                <Plus className="h-4 w-4" />Ajouter un cours
              </button>
            )}
          </div>
        )}
      </header>

      {/* Grille de la semaine */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900" aria-label="Grille de la semaine">
        <div className="grid border-b border-slate-200 dark:border-slate-800" style={{ gridTemplateColumns: '34px repeat(7, minmax(0, 1fr))' }}>
          <span />
          {DAY_SHORT.map((d, i) => {
            const date = Number(addDays(weekStart, i).slice(8));
            const isToday = i === todayIdx;
            const isSel = i === selectedDay;
            return (
              <button
                key={d}
                type="button"
                onClick={() => { click(); setSelectedDay(i); }}
                aria-pressed={isSel}
                className={`flex flex-col items-center py-2 text-center cursor-pointer ${isSel ? 'bg-slate-100 dark:bg-slate-800' : ''}`}
              >
                <span className={`text-[11px] font-bold uppercase ${isToday ? 'text-sky-700 dark:text-sky-300' : 'text-slate-500 dark:text-slate-400'}`}>{d}</span>
                <span className={`mt-0.5 flex h-6 w-6 items-center justify-center rounded-full text-[13px] font-black tabular-nums ${isToday ? 'bg-sky-600 text-white' : 'text-slate-800 dark:text-slate-100'}`}>{date}</span>
              </button>
            );
          })}
        </div>
        <div className="relative grid" style={{ gridTemplateColumns: '34px repeat(7, minmax(0, 1fr))', height }}>
          {/* Heures */}
          <div className="relative">
            {Array.from({ length: last - first }, (_, i) => (
              <span key={i} className="absolute right-1 -translate-y-1/2 text-[10px] font-semibold tabular-nums text-slate-400 dark:text-slate-500" style={{ top: i * HOUR_PX }}>
                {i === 0 ? '' : `${first + i}h`}
              </span>
            ))}
          </div>
          {Array.from({ length: 7 }, (_, d) => (
            <div key={d} className={`relative border-l border-slate-100 dark:border-slate-800 ${d === selectedDay ? 'bg-slate-50/80 dark:bg-slate-800/30' : ''} ${d < todayIdx ? 'opacity-60' : ''}`}>
              {Array.from({ length: last - first }, (_, i) => (
                <span key={i} className="absolute inset-x-0 border-t border-slate-100 dark:border-slate-800" style={{ top: i * HOUR_PX }} aria-hidden="true" />
              ))}
              {blocks.filter((b) => b.day === d).map((b, i) => {
                const top = ((b.start - first * 60) / 60) * HOUR_PX;
                const h = Math.max(18, ((b.end - b.start) / 60) * HOUR_PX - 2);
                const fullName = b.kind === 'cours' ? subjectById.get(b.slot?.subjectId || '')?.name || b.title : b.title;
                const label = `${fullName}, ${DAY_LONG[d]} ${hourLabel(b.start)}–${hourLabel(b.end)}${b.detail ? `, ${b.detail}` : ''}`;
                return b.kind === 'cours' ? (
                  <button
                    key={`c${i}`}
                    type="button"
                    onClick={() => { click(); setSelectedDay(d); if (canEdit && b.slot) setEditing(b.slot); }}
                    aria-label={label}
                    className="absolute inset-x-[2px] overflow-hidden rounded-md border-l-[3px] px-1 py-0.5 text-left cursor-pointer"
                    style={{ top, height: h, borderColor: b.color, backgroundColor: `${b.color}24` }}
                  >
                    <span className="block truncate text-[10.5px] font-extrabold leading-tight text-slate-900 dark:text-white">{b.title}</span>
                    {h > 32 && <span className="block truncate text-[9.5px] font-semibold tabular-nums leading-tight text-slate-600 dark:text-slate-300">{hourLabel(b.start)}</span>}
                    {h > 50 && b.detail && <span className="block truncate text-[9.5px] font-medium leading-tight text-slate-500 dark:text-slate-400">{b.detail}</span>}
                  </button>
                ) : (
                  <button
                    key={`r${i}`}
                    type="button"
                    onClick={() => { click(); setSelectedDay(d); }}
                    aria-label={`Révision KONAN, ${DAY_LONG[d]} ${hourLabel(b.start)}–${hourLabel(b.end)} : ${b.detail}`}
                    className="absolute inset-x-[2px] overflow-hidden rounded-md border border-dashed border-sky-400 bg-sky-50 px-1 py-0.5 text-left dark:border-sky-500/60 dark:bg-sky-500/10 cursor-pointer"
                    style={{ top, height: h }}
                  >
                    <span className="block truncate text-[10px] font-extrabold leading-tight text-sky-800 dark:text-sky-200">Révision</span>
                    {h > 32 && <span className="block truncate text-[9.5px] font-semibold tabular-nums leading-tight text-sky-700/80 dark:text-sky-300/80">{hourLabel(b.start)}</span>}
                  </button>
                );
              })}
            </div>
          ))}
          {classSlots.length === 0 && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6">
              <p className="pointer-events-auto max-w-xs rounded-xl border border-slate-200 bg-white/95 px-4 py-3 text-center text-[13px] font-semibold text-slate-600 shadow-sm dark:border-slate-700 dark:bg-slate-900/95 dark:text-slate-300">
                Aucun cours enregistré. Importe une photo de ton emploi du temps{canEdit ? ' ou ajoute tes cours un par un' : ''}.
              </p>
            </div>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-4 border-t border-slate-200 px-3 py-2 text-[11.5px] font-semibold text-slate-500 dark:border-slate-800 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-3.5 rounded-sm border-l-[3px] border-slate-500 bg-slate-200 dark:bg-slate-700" />Cours</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-3.5 rounded-sm border border-dashed border-sky-400 bg-sky-50 dark:bg-sky-500/10" />Révision KONAN</span>
          {canEdit && classSlots.length > 0 && <span className="ml-auto">Touche un cours pour le modifier</span>}
        </div>
      </section>

      {/* Révisions du jour choisi */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-[15px] font-black text-slate-900 dark:text-white">
            Révisions · {selectedDay === todayIdx ? 'aujourd’hui' : DAY_LONG[selectedDay]}
          </h2>
          {settings && (
            <button type="button" onClick={() => { click(); setRhythmOpen((o) => !o); }} className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[12.5px] font-bold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer">
              <Settings2 className="h-4 w-4" />{RHYTHM_TEXT[settings.rhythm]} / jour
            </button>
          )}
        </div>

        {!settings || rhythmOpen ? (
          <div className="mt-3">
            <p className="text-[13px] font-medium text-slate-600 dark:text-slate-300">
              Combien de temps peux-tu réviser chaque jour ? KONAN place tes révisions dans tes heures libres, selon tes cours du lendemain, tes devoirs et la révision espacée.
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {RHYTHMS.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => { click(); saveRhythm(r); }}
                  aria-pressed={settings?.rhythm === r}
                  className={`rounded-xl border-2 px-2 py-2.5 text-center cursor-pointer ${settings?.rhythm === r ? 'border-sky-600 bg-sky-50 dark:bg-sky-500/15' : 'border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800'}`}
                >
                  <span className="block text-[15px] font-black text-slate-900 dark:text-white">{RHYTHM_TEXT[r]}</span>
                  <span className="block text-[11.5px] font-semibold text-slate-500 dark:text-slate-400">par jour</span>
                </button>
              ))}
            </div>
            {settings && (
              <button type="button" onClick={() => { click(); saveRhythm(null); }} className="mt-2 text-[12.5px] font-bold text-slate-500 hover:text-rose-600 dark:text-slate-400 cursor-pointer">
                Ne plus planifier de révisions
              </button>
            )}
          </div>
        ) : selectedDay < todayIdx ? (
          <p className="mt-2 text-[13px] font-medium text-slate-500 dark:text-slate-400">Jour passé.</p>
        ) : selectedItems.length === 0 ? (
          <p className="mt-2 text-[13px] font-medium text-slate-500 dark:text-slate-400">Pas de révision prévue ce jour-là.</p>
        ) : (
          <ul className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
            {selectedItems.map((it) => {
              const n = selectedDay === todayIdx ? Math.min(it.lessons, done[it.key] || 0) : 0;
              return (
                <li key={it.key}>
                  <button type="button" onClick={() => { click(); onOpenSubject(it.key); }} className="flex w-full items-center gap-3 py-2.5 text-left cursor-pointer">
                    <SubjectGlyph glyph={it.glyph as never} color={it.color} size="sm" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[14px] font-extrabold text-slate-900 dark:text-white">{it.title}</span>
                      <span className="block truncate text-[12px] font-semibold text-slate-500 dark:text-slate-400">{lessonsLabel(it.lessons)} · {it.reasonText}</span>
                    </span>
                    {selectedDay === todayIdx && <span className="text-[12.5px] font-black tabular-nums text-slate-500 dark:text-slate-400">{n}/{it.lessons}</span>}
                    <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {editing && canEdit && onSaveTimetable && (
        <SlotEditor
          slot={editing === 'new' ? null : editing}
          defaultDay={selectedDay}
          subjects={subjects}
          classSlots={classSlots}
          onClose={() => setEditing(null)}
          onSave={(nextSubjects, nextSlots) => { onSaveTimetable(nextSubjects, nextSlots); setEditing(null); }}
        />
      )}
    </div>
  );
};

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
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-label={slot ? 'Modifier le cours' : 'Ajouter un cours'}>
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
  );
};
