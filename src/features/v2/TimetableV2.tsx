import React, { useState } from 'react';
import { Camera, Flame, MapPin, Moon, Plus, User, X, Trash2 } from 'lucide-react';
import type { ClassSlot, DayOfWeek, Subject } from '../../types';
import type { CurriculumGradeLevel } from '../../lib/curriculum/types';
import type { SubjectGlyph as Glyph } from '../../lib/curriculum/mastery';
import { localYmd } from '../../lib/curriculum/reviewMemory';
import { addDays, weekdayOf } from '../../lib/studyOrganizer';
import { overlaps, toHHMM, toMinutes } from '../../lib/timetableLayout';
import { soundFX } from '../../lib/audioEffects';
import { SubjectGlyph } from './SubjectGlyph';
import { DailyQuestsList } from './DailyQuests';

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

export const TimetableV2: React.FC<Props> = ({ userId, grade, subjects, classSlots, isDemoMode, onUploadSchedule, onOpenSubject, onSaveTimetable }) => {
  const today = localYmd();
  const todayIdx = weekdayOf(today);
  const weekStart = addDays(today, -todayIdx);
  const [day, setDay] = useState<number>(todayIdx);
  const [editing, setEditing] = useState<ClassSlot | 'new' | null>(null);
  const canEdit = !isDemoMode && Boolean(onSaveTimetable);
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
          return (
            <button
              key={label}
              type="button"
              onClick={() => { click(); setDay(i); }}
              aria-pressed={on}
              aria-label={`${cap(DAY_LONG[i])} ${dateOf(i)}${isToday ? ' (aujourd’hui)' : ''}`}
              className={`flex flex-col items-center rounded-2xl border-2 pb-1.5 pt-1.5 transition-colors cursor-pointer ${
                on
                  ? 'border-sky-600 bg-sky-600 text-white shadow-[0_3px_0_#075985]'
                  : isToday
                    ? 'border-sky-300 bg-white text-slate-900 dark:border-sky-500/50 dark:bg-slate-900 dark:text-white'
                    : 'border-slate-200 bg-white text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100'
              } ${i < todayIdx && !on ? 'opacity-60' : ''}`}
            >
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
          {canEdit && (
            <button type="button" onClick={() => { click(); setEditing('new'); }} className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[13px] font-extrabold text-sky-700 hover:bg-sky-50 dark:text-sky-300 dark:hover:bg-sky-500/10 cursor-pointer">
              <Plus className="h-4 w-4" />Ajouter
            </button>
          )}
        </div>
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
              <DailyQuestsList userId={userId} grade={grade} subjects={subjects} classSlots={classSlots} onOpenQuest={(key) => onOpenSubject(key)} />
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

