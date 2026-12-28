/**
 * Étape 1 de l'accueil anti-burnout : « Montre-moi ta semaine ».
 * - Prendre une photo / Importer une image (ou un PDF) → lecture par l'IA ;
 * - animation d'analyse (lecture des jours → journées chargées → rangement) ;
 * - tableau clair, chaque cours se corrige en 1 tap ;
 * - « Je n'ai pas mon emploi du temps sur moi » : horaires moyens, sans clavier.
 */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Camera, Check, ImageUp, Plus, Trash2, X } from 'lucide-react';
import type { DayOfWeek, ExtractedClassCandidate, ExtractedPdfSchedule } from '../../../types';
import type { StructuredTimetableResult } from '../../../services/geminiExtractionService';
import { formatClock, formatHours, schoolDayLoads, type SchoolDayLoad } from '../../../lib/burnout/burnoutScore';
import { demoEdt, EdtReadError, parseEdtText, readEdtFile, type EdtReadResult } from './edtExtract';
import { DAY_NAMES, type EdtFormat, type SchoolWeek } from './model';
import { KonanMascot } from '../../../components/common/KonanMascot';
import { KB_BG, KB_CARD, KB_PRIMARY } from './ui';

type Screen = 'import' | 'analysis' | 'review' | 'manual';

const PRIMARY = KB_PRIMARY;
const SECONDARY = 'h-12 w-full rounded-2xl border-2 border-[#E2E8F0] bg-white text-[15px] font-bold text-blue-600 shadow-[0_3px_0_#E2E8F0] hover:bg-blue-50 active:translate-y-[2px] active:shadow-none cursor-pointer';
/** Mini semaine décorative de la première page : une couleur par jour, comme les matières de l'appli */
const WEEK_COLORS = ['#2563EB', '#7C3AED', '#0D9488', '#F59E0B', '#E11D48', '#0284C7'];

const toMin = (hhmm: string) => {
  const m = /^(\d{1,2}):(\d{2})/.exec(hhmm || '');
  return m ? Number(m[1]) * 60 + Number(m[2]) : NaN;
};
const clock = (hhmm: string) => {
  const v = toMin(hhmm);
  return Number.isFinite(v) ? formatClock(v) : hhmm;
};

// ---------------------------------------------------------------------------------------------
// En-tête commun
// ---------------------------------------------------------------------------------------------
const TopBar: React.FC<{ onBack?: () => void; label?: string; right?: React.ReactNode }> = ({ onBack, label, right }) => (
  <div className="flex items-center gap-2 px-4 pt-[max(0.75rem,env(safe-area-inset-top))]">
    {onBack ? (
      <button type="button" onClick={onBack} aria-label="Retour" className="flex h-10 w-10 items-center justify-center rounded-xl text-[#64748B] hover:bg-slate-100 cursor-pointer">
        <ArrowLeft className="h-5 w-5" />
      </button>
    ) : <span className="h-10 w-10" />}
    {label && <span className="text-[13px] font-medium text-[#64748B]">{label}</span>}
    {right && <div className="ml-auto">{right}</div>}
  </div>
);

// ---------------------------------------------------------------------------------------------
// 1. Import
// ---------------------------------------------------------------------------------------------
const ImportScreen: React.FC<{
  format: EdtFormat;
  error: string;
  onFormat: (f: EdtFormat) => void;
  onFile: (file: File) => void;
  onManual: () => void;
  onDemo?: () => void;
  onBack?: () => void;
  onLogin?: () => void;
  onRequest?: () => void;
}> = ({ format, error, onFormat, onFile, onManual, onDemo, onBack, onLogin, onRequest }) => {
  const cameraRef = useRef<HTMLInputElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const take = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (f) onFile(f);
  };
  return (
    <div className={`flex min-h-[100dvh] flex-col ${KB_BG}`}>
      <TopBar
        onBack={onBack}
        right={onLogin && (
          <button type="button" onClick={onLogin} className="h-10 rounded-xl px-3 text-[14px] font-semibold text-blue-600 hover:bg-blue-50 cursor-pointer">
            J’ai déjà un compte
          </button>
        )}
      />
      <div className="kb-stagger mx-auto flex w-full max-w-md flex-1 flex-col px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4">
        <div className="flex justify-center"><span className="kb-mascot-in inline-flex"><KonanMascot pose="wave" size={104} /></span></div>
        <h1 className="m-0 mt-2 text-[28px] font-extrabold leading-tight tracking-tight text-[#0F172A]">Montre-moi ta semaine</h1>
        <p className="m-0 mt-2 text-[15px] leading-snug text-[#64748B]">Une photo de ton emploi du temps suffit. Je lis tes cours pour voir tes journées les plus lourdes.</p>

        <div className={`mt-6 rounded-3xl p-4 ${KB_CARD}`}>
          {/* Mini semaine décorative */}
          <div aria-hidden="true" className="mb-4 flex h-20 items-end justify-between gap-2 px-2">
            {[0.55, 0.9, 0.5, 0.85, 0.6, 0.3].map((h, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
                <div className="kb-grow-y w-full rounded-lg" style={{ height: `${h * 56}px`, background: WEEK_COLORS[i], opacity: 0.85, animationDelay: `${250 + i * 70}ms` }} />
                <span className="text-[10.5px] font-bold text-[#475569]">{DAY_NAMES[i].slice(0, 3)}</span>
              </div>
            ))}
          </div>
          <input ref={cameraRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={take} />
          <input ref={fileRef} type="file" accept="image/*,application/pdf" className="hidden" onChange={take} />
          <button type="button" onClick={() => cameraRef.current?.click()} className={`${PRIMARY} inline-flex items-center justify-center gap-2`}>
            <Camera className="h-5 w-5" /> Prendre une photo
          </button>
          <button type="button" onClick={() => fileRef.current?.click()} className={`${SECONDARY} mt-2.5 inline-flex items-center justify-center gap-2`}>
            <ImageUp className="h-5 w-5" /> Importer une image
          </button>
        </div>

        <button
          type="button"
          onClick={() => onFormat(format === 'lmd' ? 'scolaire' : 'lmd')}
          className="mx-auto mt-4 rounded-lg px-2 py-1 text-[13px] text-[#64748B] hover:bg-slate-50 cursor-pointer"
          aria-pressed={format === 'lmd'}
        >
          {format === 'lmd' ? '✓ Emploi du temps universitaire (LMD)' : 'Emploi du temps universitaire ? Touche ici'}
        </button>

        {error && <p role="alert" className="m-0 mt-4 rounded-xl bg-red-50 px-3.5 py-3 text-[14px] leading-snug text-red-700">{error}</p>}

        <div className="mt-auto pt-8 text-center">
          <button type="button" onClick={onManual} className="rounded-lg px-3 py-2 text-[14px] font-medium text-[#64748B] underline decoration-slate-300 underline-offset-4 hover:text-[#0F172A] cursor-pointer">
            Je n’ai pas mon emploi du temps sur moi
          </button>
          {/* Dit dès la première page : un élève d'ailleurs ne doit pas faire tout le parcours pour rien */}
          {onRequest && (
            <p className="m-0 mt-3 text-[13.5px] leading-snug text-[#475569]">
              Les cours suivent le programme de Côte d’Ivoire.{' '}
              <button type="button" onClick={onRequest} className="min-h-11 font-semibold text-blue-600 underline underline-offset-4 cursor-pointer">Tu étudies ailleurs ?</button>
            </p>
          )}
          {onDemo && (
            <button type="button" onClick={onDemo} className="mt-1 block w-full text-[12px] text-slate-400 cursor-pointer">Exemple de test (développement)</button>
          )}
          {/* Pied de page de la première page (auparavant dans App) */}
          <footer className="mt-5 space-y-0.5 border-t border-slate-100 pt-3 text-[11.5px] text-slate-400">
            <p className="m-0">KONAN - Anti-Burnout & Product Engineering d'Excellence</p>
            <p className="m-0 font-medium text-[#64748B]">Conçu et développé par Christ Michaël Boni</p>
          </footer>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------------------------
// 2. Analyse animée
// ---------------------------------------------------------------------------------------------
const PHASES = ['Je lis les jours de la semaine…', 'Je repère tes journées chargées…', 'Je range tes cours…'];

const AnalysisScreen: React.FC<{ loads: SchoolDayLoad[] | null; onFinished: () => void }> = ({ loads, onFinished }) => {
  const [phase, setPhase] = useState(0);
  const done = loads !== null;
  const onFinishedRef = useRef(onFinished);
  onFinishedRef.current = onFinished;

  // Les phases avancent seules ; la dernière attend la fin de la lecture
  useEffect(() => {
    if (phase >= PHASES.length - 1) return;
    const t = window.setTimeout(() => setPhase((p) => p + 1), done ? 450 : 1300);
    return () => window.clearTimeout(t);
  }, [phase, done]);
  useEffect(() => {
    if (!done || phase < PHASES.length - 1) return;
    const t = window.setTimeout(() => onFinishedRef.current(), 700);
    return () => window.clearTimeout(t);
  }, [done, phase]);

  const days = [0, 1, 2, 3, 4, 5];
  const maxH = Math.max(8, ...(loads || []).map((d) => d.hours));
  const heavy = new Set([...(loads || [])].sort((a, b) => b.hours - a.hours).slice(0, 2).map((d) => d.day));

  return (
    <div className={`flex min-h-[100dvh] flex-col items-center justify-center px-6 ${KB_BG}`} aria-live="polite">
      <div className="kb-screen w-full max-w-xs">
        <div aria-hidden="true" className="flex h-36 items-end justify-between gap-2.5">
          {days.map((d, i) => {
            const real = loads?.find((x) => x.day === d)?.hours ?? 0;
            // Avant la fin de la lecture : barres qui « respirent » ; ensuite : vraies heures de cours
            const scale = done && phase >= 1 ? Math.max(0.04, real / maxH) : 0.25 + 0.5 * Math.abs(Math.sin((i + 1) * 1.7));
            const isHeavy = done && phase >= 1 && heavy.has(d);
            return (
              <div key={d} className="flex flex-1 flex-col items-center gap-2">
                <div className="relative h-28 w-full overflow-hidden rounded-lg bg-white shadow-inner">
                  <div
                    className={`absolute inset-x-0 bottom-0 h-full origin-bottom rounded-lg ${isHeavy ? 'bg-blue-600' : 'bg-blue-600/30'} ${done ? '' : 'kb-bar-pulse'}`}
                    style={{ transform: `scaleY(${scale})`, transition: `transform 700ms cubic-bezier(0.22, 1, 0.36, 1) ${done ? i * 60 : 0}ms, background-color 400ms`, animationDelay: `${i * 120}ms` }}
                  />
                </div>
                <span className={`text-[11px] font-medium ${phase >= 0 ? 'text-[#64748B]' : 'text-transparent'}`}>{DAY_NAMES[d].slice(0, 3)}</span>
              </div>
            );
          })}
        </div>
        <ul className="kb-stagger m-0 mt-8 list-none space-y-2.5 p-0">
          {PHASES.map((label, i) => (
            <li key={label} className="flex items-center gap-2.5 text-[15px]" style={{ opacity: i <= phase ? 1 : 0.35, transition: 'opacity 260ms cubic-bezier(0.22,1,0.36,1)' }}>
              <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${i < phase || (done && i === phase && phase === PHASES.length - 1) ? 'bg-blue-600 text-white' : 'border-2 border-slate-200'}`}>
                {(i < phase || (done && i === phase && phase === PHASES.length - 1)) && <Check className="h-3 w-3" strokeWidth={3} />}
              </span>
              <span className={i <= phase ? 'text-[#0F172A]' : 'text-[#64748B]'}>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------------------------
// 3. Tableau à confirmer
// ---------------------------------------------------------------------------------------------
type Draft = { id: string | null; day: DayOfWeek; subject: string; start: string; end: string };

const SlotSheet: React.FC<{
  draft: Draft;
  subjects: string[];
  onSave: (d: Draft) => void;
  onDelete?: () => void;
  onClose: () => void;
}> = ({ draft: initial, subjects, onSave, onDelete, onClose }) => {
  const [d, setD] = useState<Draft>(initial);
  const valid = d.subject.trim().length > 0 && toMin(d.end) > toMin(d.start);
  return (
    <div className="fixed inset-0 z-[120] flex items-end justify-center bg-[#0F172A]/40" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={d.id ? 'Corriger ce cours' : 'Ajouter un cours'} onClick={(e) => e.stopPropagation()} className="kb-sheet w-full max-w-md rounded-t-3xl bg-white px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-200" />
        <div className="flex items-center justify-between">
          <p className="m-0 text-[17px] font-semibold text-[#0F172A]">{d.id ? 'Corriger ce cours' : 'Ajouter un cours'}</p>
          <button type="button" onClick={onClose} aria-label="Fermer" className="flex h-9 w-9 items-center justify-center rounded-full text-[#64748B] hover:bg-slate-100 cursor-pointer"><X className="h-5 w-5" /></button>
        </div>
        <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1">
          {[0, 1, 2, 3, 4, 5].map((day) => (
            <button key={day} type="button" onClick={() => setD({ ...d, day: day as DayOfWeek })} aria-pressed={d.day === day}
              className={`h-9 shrink-0 rounded-full px-3.5 text-[13px] font-medium cursor-pointer ${d.day === day ? 'bg-blue-600 text-white' : 'bg-slate-100 text-[#0F172A]'}`}>
              {DAY_NAMES[day].slice(0, 3)}
            </button>
          ))}
        </div>
        <label className="mt-3 block text-[13px] font-medium text-[#64748B]" htmlFor="kb-subject">Matière</label>
        <input id="kb-subject" list="kb-subject-list" value={d.subject} onChange={(e) => setD({ ...d, subject: e.target.value })}
          className="mt-1 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-[16px] text-[#0F172A] focus:border-blue-600 focus:outline-none" />
        <datalist id="kb-subject-list">{subjects.map((s) => <option key={s} value={s} />)}</datalist>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <label className="block text-[13px] font-medium text-[#64748B]">Début
            <input type="time" step={300} value={d.start} onChange={(e) => setD({ ...d, start: e.target.value })} className="mt-1 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-[16px] text-[#0F172A] focus:border-blue-600 focus:outline-none" />
          </label>
          <label className="block text-[13px] font-medium text-[#64748B]">Fin
            <input type="time" step={300} value={d.end} onChange={(e) => setD({ ...d, end: e.target.value })} className="mt-1 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-[16px] text-[#0F172A] focus:border-blue-600 focus:outline-none" />
          </label>
        </div>
        {!valid && d.subject.trim() && <p className="m-0 mt-2 text-[13px] text-red-700">L’heure de fin doit être après l’heure de début.</p>}
        <button type="button" disabled={!valid} onClick={() => onSave({ ...d, subject: d.subject.trim() })} className={`${PRIMARY} mt-5`}>Enregistrer</button>
        {onDelete && (
          <button type="button" onClick={onDelete} className="mt-2 inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-xl text-[14px] font-medium text-red-700 hover:bg-red-50 cursor-pointer">
            <Trash2 className="h-4 w-4" /> Supprimer ce cours
          </button>
        )}
      </div>
    </div>
  );
};

const slug = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'matiere';

function applyDraft(schedule: ExtractedPdfSchedule, d: Draft): ExtractedPdfSchedule {
  const existing = schedule.subjects.find((s) => s.name.trim().toLowerCase() === d.subject.toLowerCase());
  const subjects = existing ? schedule.subjects : [
    ...schedule.subjects,
    { id: `kb-${slug(d.subject)}`, name: d.subject, color: '#2563EB', coefficient: 2, difficulty: 3 as const, targetGrade: 12 },
  ];
  const subjectId = existing?.id || `kb-${slug(d.subject)}`;
  const slot: ExtractedClassCandidate = {
    id: d.id || `kb-slot-${Date.now()}`,
    subjectId,
    subjectName: existing?.name || d.subject,
    dayOfWeek: d.day,
    startTime: d.start,
    endTime: d.end,
    type: 'lecture',
  };
  const slots = d.id
    ? schedule.slots.map((s) => (s.id === d.id ? { ...s, ...slot, type: s.type } : s))
    : [...schedule.slots, slot];
  return { ...schedule, subjects, slots };
}

const ReviewScreen: React.FC<{
  schedule: ExtractedPdfSchedule;
  ai: StructuredTimetableResult | null;
  chosenClass: string;
  onChange: (s: ExtractedPdfSchedule) => void;
  onPickClass: (name: string, text: string) => void;
  onRetake: () => void;
  onConfirm: () => void;
}> = ({ schedule, ai, chosenClass, onChange, onPickClass, onRetake, onConfirm }) => {
  const [draft, setDraft] = useState<Draft | null>(null);
  const loads = useMemo(() => schoolDayLoads(schedule.slots), [schedule.slots]);
  const heavy = [...loads].sort((a, b) => b.hours - a.hours).slice(0, 2);
  const weekHours = loads.reduce((s, d) => s + d.hours, 0);
  const subjectNames = [...new Set(schedule.slots.map((s) => s.subjectName))].sort((a, b) => a.localeCompare(b, 'fr'));
  const classes = ai?.classes || [];

  return (
    <div className={`flex min-h-[100dvh] flex-col ${KB_BG}`}>
      <TopBar onBack={onRetake} />
      <div className="kb-stagger mx-auto flex w-full max-w-md flex-1 flex-col px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2">
        <h1 className="m-0 text-[25px] font-extrabold leading-tight tracking-tight text-[#0F172A]">Vérifie ta semaine</h1>
        <p className="m-0 mt-1.5 text-[14.5px] text-[#64748B]">Touche un cours pour le corriger.</p>

        {classes.length > 1 && (
          <div className="mt-4">
            <p className="m-0 text-[13px] font-medium text-[#64748B]">J’ai trouvé {classes.length} classes. Laquelle est la tienne ?</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {classes.map((c) => (
                <button key={c.name} type="button" onClick={() => onPickClass(c.name, c.text)} aria-pressed={c.name === chosenClass}
                  className={`h-9 rounded-full px-3.5 text-[13px] font-medium cursor-pointer ${c.name === chosenClass ? 'bg-blue-600 text-white' : 'border border-slate-200 bg-white text-[#0F172A]'}`}>
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className={`mt-4 px-4 py-3 ${KB_CARD}`}>
          <p className="m-0 text-[14.5px] text-[#0F172A]"><b className="font-semibold">{schedule.slots.length} cours</b> · {formatHours(weekHours)} par semaine</p>
          {heavy.length > 0 && (
            <p className="m-0 mt-0.5 text-[13.5px] text-[#64748B]">
              {/* Jours tous pareils : pas de « jours les plus chargés » */}
              {loads.length > 1 && heavy[0].hours - Math.min(...loads.map((d) => d.hours)) >= 0.5
                ? `Jours les plus chargés : ${heavy.map((d) => `${DAY_NAMES[d.day].toLowerCase()} (${formatHours(d.hours)})`).join(' et ')}`
                : `Journées régulières : ${formatHours(heavy[0].hours)} de cours par jour`}
            </p>
          )}
        </div>

        <div className="kb-stagger mt-4 space-y-4">
          {[0, 1, 2, 3, 4, 5, 6].map((day) => {
            const daySlots = schedule.slots.filter((s) => s.dayOfWeek === day).sort((a, b) => toMin(a.startTime) - toMin(b.startTime));
            if (!daySlots.length) return null;
            const dl = loads.find((d) => d.day === day);
            return (
              <section key={day}>
                <div className="flex items-baseline justify-between">
                  <h2 className="m-0 text-[14.5px] font-extrabold text-[#0F172A]">{DAY_NAMES[day]}</h2>
                  {dl && <span className="text-[12.5px] tabular-nums text-[#64748B]">{formatHours(dl.hours)} de cours</span>}
                </div>
                <ul className={`m-0 mt-1.5 list-none divide-y divide-slate-100 overflow-hidden p-0 ${KB_CARD}`}>
                  {daySlots.map((s) => (
                    <li key={s.id}>
                      <button type="button" onClick={() => setDraft({ id: s.id, day: s.dayOfWeek, subject: s.subjectName, start: s.startTime, end: s.endTime })}
                        className="flex w-full items-center gap-3 px-3.5 py-3 text-left hover:bg-slate-50 cursor-pointer">
                        <span className="w-[92px] shrink-0 text-[13px] tabular-nums text-[#64748B]">{clock(s.startTime)} – {clock(s.endTime)}</span>
                        <span className="min-w-0 flex-1 truncate text-[15px] text-[#0F172A]">{s.subjectName}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        <button type="button" onClick={() => setDraft({ id: null, day: 0, subject: '', start: '08:00', end: '10:00' })}
          className="mt-3 inline-flex h-11 items-center justify-center gap-1.5 self-start rounded-xl px-2 text-[14px] font-semibold text-blue-600 hover:bg-blue-50 cursor-pointer">
          <Plus className="h-4 w-4" /> Ajouter un cours
        </button>

        {/* Place laissée au bouton fixe du bas */}
        <div aria-hidden="true" className="h-28 shrink-0" />
      </div>

      {/* Action principale toujours au pouce, même avec une longue semaine */}
      <div className="kb-dock fixed inset-x-0 bottom-0 z-30 border-t border-slate-100 bg-white/95 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur">
        <div className="mx-auto max-w-md">
          <button type="button" disabled={!schedule.slots.length} onClick={onConfirm} className={PRIMARY}>C’est bon, continuer</button>
        </div>
      </div>

      {draft && (
        <SlotSheet
          draft={draft}
          subjects={subjectNames}
          onClose={() => setDraft(null)}
          onSave={(d) => { onChange(applyDraft(schedule, d)); setDraft(null); }}
          onDelete={draft.id ? () => { onChange({ ...schedule, slots: schedule.slots.filter((s) => s.id !== draft.id) }); setDraft(null); } : undefined}
        />
      )}
    </div>
  );
};

// ---------------------------------------------------------------------------------------------
// 4. Sans emploi du temps : horaires moyens
// ---------------------------------------------------------------------------------------------
const END_CHOICES = [12 * 60, 14 * 60, 16 * 60, 17 * 60, 18 * 60, 19 * 60];

const ManualScreen: React.FC<{ initial?: { hoursPerDay: number; endMinutes: number }; onBack: () => void; onDone: (v: { hoursPerDay: number; endMinutes: number }) => void }> = ({ initial, onBack, onDone }) => {
  const [hours, setHours] = useState(initial?.hoursPerDay ?? 7);
  const [end, setEnd] = useState<number | null>(initial?.endMinutes ?? null);
  return (
    <div className={`flex min-h-[100dvh] flex-col ${KB_BG}`}>
      <TopBar onBack={onBack} />
      <div className="kb-stagger mx-auto flex w-full max-w-md flex-1 flex-col px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4">
        <h1 className="m-0 text-[25px] font-extrabold leading-tight tracking-tight text-[#0F172A]">Pas de souci</h1>
        <p className="m-0 mt-1.5 text-[15px] text-[#64748B]">Donne-moi juste tes horaires moyens. Tu pourras ajouter ta photo plus tard.</p>

        <p className="m-0 mt-8 text-[16px] font-medium text-[#0F172A]">Tu as cours combien d’heures par jour ?</p>
        <p className="m-0 mt-3 text-center text-[38px] font-extrabold tabular-nums text-violet-600">{formatHours(hours)}</p>
        <input type="range" min={3} max={10} step={0.5} value={hours} onChange={(e) => setHours(Number(e.target.value))}
          aria-label="Heures de cours par jour" aria-valuetext={formatHours(hours)} className="kb-range mt-3 w-full" />
        <div className="mt-1 flex justify-between text-[13px] text-[#64748B]"><span>3 h</span><span>10 h</span></div>

        <p className="m-0 mt-8 text-[16px] font-medium text-[#0F172A]">Tes cours finissent vers quelle heure ?</p>
        <div className="kb-stagger mt-3 grid grid-cols-3 gap-2">
          {END_CHOICES.map((m) => (
            <button key={m} type="button" onClick={() => setEnd(m)} aria-pressed={end === m}
              className={`h-12 rounded-2xl border text-[15px] font-medium transition-colors cursor-pointer ${end === m ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-[#E2E8F0] bg-white text-[#0F172A] shadow-[0_2px_0_#E2E8F0]'}`}>
              {formatClock(m)}
            </button>
          ))}
        </div>

        <div className="mt-auto pt-8">
          <button type="button" disabled={end === null} onClick={() => end !== null && onDone({ hoursPerDay: hours, endMinutes: end })} className={PRIMARY}>Continuer</button>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------------------------
// Étape complète
// ---------------------------------------------------------------------------------------------
export const EdtStep: React.FC<{
  initial?: SchoolWeek | null;
  onBack?: () => void;
  /** Élève qui a déjà un compte : page de connexion */
  onLogin?: () => void;
  /** Pays ou filière absents : « Demander mes cours » */
  onRequest?: () => void;
  onDone: (week: SchoolWeek) => void;
}> = ({ initial, onBack, onLogin, onRequest, onDone }) => {
  const [screen, setScreen] = useState<Screen>(initial?.mode === 'photo' ? 'review' : initial?.mode === 'manual' ? 'manual' : 'import');
  const [format, setFormat] = useState<EdtFormat>(initial?.mode === 'photo' ? initial.format : 'scolaire');
  const [error, setError] = useState('');
  const [result, setResult] = useState<EdtReadResult | null>(initial?.mode === 'photo' ? { schedule: initial.schedule, ai: null } : null);
  const [chosenClass, setChosenClass] = useState(initial?.mode === 'photo' ? initial.chosenClass || '' : '');
  const [analysisLoads, setAnalysisLoads] = useState<SchoolDayLoad[] | null>(null);
  const runId = useRef(0);

  const start = async (read: () => Promise<EdtReadResult>) => {
    const id = ++runId.current;
    setError('');
    setAnalysisLoads(null);
    setScreen('analysis');
    try {
      const r = await read();
      if (id !== runId.current) return;
      setResult(r);
      setChosenClass(r.ai?.chosenClass || '');
      setAnalysisLoads(schoolDayLoads(r.schedule.slots));
    } catch (err) {
      if (id !== runId.current) return;
      setError(err instanceof EdtReadError ? err.message : 'La lecture a échoué. Vérifie ta connexion Internet et réessaie.');
      setScreen('import');
    }
  };

  if (screen === 'analysis') {
    return <AnalysisScreen loads={analysisLoads} onFinished={() => setScreen('review')} />;
  }
  if (screen === 'review' && result) {
    return (
      <ReviewScreen
        schedule={result.schedule}
        ai={result.ai}
        chosenClass={chosenClass}
        onChange={(schedule) => setResult({ ...result, schedule })}
        onPickClass={async (name, text) => {
          try {
            const schedule = await parseEdtText(text, format);
            if (schedule.slots.length) { setResult({ ...result, schedule }); setChosenClass(name); }
          } catch { /* garder la classe actuelle */ }
        }}
        onRetake={() => { runId.current++; setScreen('import'); }}
        onConfirm={() => onDone({ mode: 'photo', schedule: result.schedule, format, chosenClass: chosenClass || undefined })}
      />
    );
  }
  if (screen === 'manual') {
    return (
      <ManualScreen
        initial={initial?.mode === 'manual' ? initial : undefined}
        onBack={() => setScreen('import')}
        onDone={(v) => onDone({ mode: 'manual', ...v })}
      />
    );
  }
  return (
    <ImportScreen
      format={format}
      error={error}
      onFormat={setFormat}
      onFile={(file) => start(() => readEdtFile(file, format))}
      onManual={() => setScreen('manual')}
      onDemo={import.meta.env.DEV ? () => start(async () => { await new Promise((r) => setTimeout(r, 2500)); return demoEdt(); }) : undefined}
      onBack={onBack}
      onLogin={onLogin}
      onRequest={onRequest}
    />
  );
};
