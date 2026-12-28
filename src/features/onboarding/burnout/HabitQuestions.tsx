/**
 * Étape 2 de l'accueil anti-burnout : 5 questions rapides sur les habitudes, 1 écran par question,
 * barre de progression fine en haut. Choix en 1 tap (passage automatique) ou curseur tactile.
 * La classe n'est PAS demandée ici (dernière question du parcours).
 */
import React, { useState } from 'react';
import { ArrowLeft, BedDouble, BookOpen, Check, Coffee, Hourglass, Moon } from 'lucide-react';
import { IconTile, KB_BG, KB_CARD, KB_PRIMARY, TONES, type Tone } from './ui';
import type { EndTimeChoice, PauseStyle, StartDelayChoice } from '../../../lib/burnout/burnoutScore';
import { END_TIME_MINUTES, formatHours } from '../../../lib/burnout/burnoutScore';

export interface HabitAnswers {
  startDelay: StartDelayChoice;
  revisionHours: number;
  endTime: EndTimeChoice;
  pauseStyle: PauseStyle;
  sleepHours: number;
}

export const DEFAULT_ANSWERS: HabitAnswers = {
  startDelay: 'real_break',
  revisionHours: 2,
  endTime: '2130_2230',
  pauseStyle: 'when_tired',
  sleepHours: 7,
};

type ChoiceQuestion<K extends keyof HabitAnswers> = {
  kind: 'choice';
  key: K;
  title: string;
  tone: Tone;
  icon: React.ElementType;
  options: Array<{ value: HabitAnswers[K]; label: string; hint?: string }>;
};
type SliderQuestion<K extends keyof HabitAnswers> = {
  kind: 'slider';
  key: K;
  title: string;
  tone: Tone;
  icon: React.ElementType;
  min: number;
  max: number;
  step: number;
  format: (v: number) => string;
  minLabel: string;
  maxLabel: string;
};
type Question = ChoiceQuestion<'startDelay'> | ChoiceQuestion<'endTime'> | ChoiceQuestion<'pauseStyle'> | SliderQuestion<'revisionHours'> | SliderQuestion<'sleepHours'>;

const QUESTIONS: Question[] = [
  {
    kind: 'choice',
    key: 'startDelay',
    tone: 'sky',
    icon: Hourglass,
    title: 'En général, tu commences à réviser combien de temps après la fin des cours ?',
    options: [
      { value: 'immediate', label: 'Tout de suite', hint: 'Moins de 30 min' },
      { value: 'real_break', label: 'Après une vraie pause', hint: '45 min à 1 h' },
      { value: 'late_evening', label: 'Plus tard en soirée' },
    ],
  },
  {
    kind: 'slider',
    key: 'revisionHours',
    tone: 'violet',
    icon: BookOpen,
    title: 'Combien de temps tu révises un soir de semaine normal ?',
    min: 0.5,
    max: 4,
    step: 0.5,
    format: (v) => (v >= 4 ? '4 h et plus' : formatHours(v)),
    minLabel: '30 min',
    maxLabel: '4 h +',
  },
  {
    kind: 'choice',
    key: 'endTime',
    tone: 'indigo',
    icon: Moon,
    title: 'Tu t’arrêtes de bosser vers quelle heure ?',
    options: [
      { value: 'before_2130', label: 'Avant 21 h 30' },
      { value: '2130_2230', label: '21 h 30 – 22 h 30' },
      { value: '2230_2330', label: '22 h 30 – 23 h 30' },
      { value: 'midnight', label: 'Vers minuit' },
      { value: 'one', label: 'Vers 1 h du matin' },
      { value: 'two', label: 'Vers 2 h du matin' },
      { value: 'three', label: '3 h du matin ou plus tard' },
    ],
  },
  {
    kind: 'choice',
    key: 'pauseStyle',
    tone: 'amber',
    icon: Coffee,
    title: 'Pendant que tu bosses, tu gères comment tes pauses ?',
    options: [
      { value: 'marathon', label: 'J’enchaîne tout d’un coup' },
      { value: 'when_tired', label: 'Une pause quand je fatigue' },
      { value: 'pomodoro_25_5', label: 'Pauses régulières', hint: '25/5 ou 50/10' },
    ],
  },
  {
    kind: 'slider',
    key: 'sleepHours',
    tone: 'teal',
    icon: BedDouble,
    title: 'En semaine, tu dors combien d’heures par nuit en moyenne ?',
    min: 3,
    max: 9,
    step: 0.5,
    format: (v) => (v >= 9 ? '9 h et plus' : v <= 3 ? '3 h ou moins' : formatHours(v)),
    minLabel: '3 h',
    maxLabel: '9 h +',
  },
];

export const HABIT_QUESTION_COUNT = QUESTIONS.length;

/** Point de départ du curseur « sommeil » : cohérent avec l'heure de fin (réveil vers 6 h), 7 h au plus. */
function likelySleep(endTime: EndTimeChoice): number {
  const room = Math.floor(((30 * 60 - END_TIME_MINUTES[endTime] - 30) / 60) * 2) / 2;
  return Math.min(7, Math.max(3, room));
}

export const HabitQuestions: React.FC<{
  initial?: Partial<HabitAnswers>;
  /** Écran précédent du parcours (retour depuis la 1re question) */
  onBack?: () => void;
  onDone: (answers: HabitAnswers) => void;
}> = ({ initial, onBack, onDone }) => {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<HabitAnswers>({ ...DEFAULT_ANSWERS, ...initial });
  // Réponses déjà touchées (un choix non touché n'est pas présélectionné)
  const [touched, setTouched] = useState<Set<keyof HabitAnswers>>(() => new Set(Object.keys(initial || {}) as Array<keyof HabitAnswers>));
  const [leaving, setLeaving] = useState(false);
  const q = QUESTIONS[index];

  const goNext = (next: HabitAnswers) => {
    if (index + 1 >= QUESTIONS.length) onDone(next);
    else setIndex(index + 1);
  };

  const pick = (key: keyof HabitAnswers, value: HabitAnswers[keyof HabitAnswers]) => {
    if (leaving) return;
    const next = { ...answers, [key]: value } as HabitAnswers;
    if (key === 'endTime' && !touched.has('sleepHours')) next.sleepHours = likelySleep(next.endTime);
    setAnswers(next);
    setTouched((s) => new Set(s).add(key));
    // La sélection reste visible pendant que la question s'efface, puis la suivante entre
    setLeaving(true);
    window.setTimeout(() => { setLeaving(false); goNext(next); }, 300);
  };

  const back = () => {
    if (index > 0) setIndex(index - 1);
    else onBack?.();
  };

  return (
    <div className={`flex min-h-[100dvh] flex-col ${KB_BG}`}>
      <div className="mx-auto flex w-full max-w-md items-center gap-3 px-4 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <button
          type="button"
          onClick={back}
          disabled={index === 0 && !onBack}
          aria-label="Question précédente"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#64748B] hover:bg-slate-100 disabled:invisible cursor-pointer"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/80 shadow-inner" role="progressbar" aria-valuemin={0} aria-valuemax={QUESTIONS.length} aria-valuenow={index + 1} aria-label={`Question ${index + 1} sur ${QUESTIONS.length}`}>
          <div
            className="h-full w-full origin-left rounded-full bg-blue-600"
            style={{ transform: `scaleX(${(index + 1) / QUESTIONS.length})`, transition: 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />
        </div>
        <span className="w-10 shrink-0 text-right text-[12px] font-bold tabular-nums text-[#475569]">{index + 1}/{QUESTIONS.length}</span>
      </div>

      <div key={index} className={`${leaving ? 'kb-leave' : 'kb-stagger'} mx-auto flex w-full max-w-md flex-1 flex-col px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-8`}>
        <IconTile tone={q.tone} icon={q.icon} size={56} solid className="kb-mascot-in" />
        <h1 className="m-0 mt-4 text-[23px] font-extrabold leading-snug tracking-tight text-[#0F172A]">{q.title}</h1>

        {q.kind === 'choice' ? (
          <div className={`kb-stagger ${q.options.length > 5 ? 'mt-5 space-y-2' : 'mt-7 space-y-2.5'}`}>
            {q.options.map((opt) => {
              const selected = touched.has(q.key) && answers[q.key] === opt.value;
              return (
                <button
                  key={String(opt.value)}
                  type="button"
                  onClick={() => pick(q.key, opt.value)}
                  aria-pressed={selected}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl border-2 px-4 ${q.options.length > 5 ? 'py-2.5' : 'py-4'} text-left shadow-[0_2px_0_#E2E8F0] transition-colors cursor-pointer ${selected
                    ? 'border-blue-600 bg-blue-50 shadow-[0_2px_0_#2563EB]'
                    : 'border-[#E2E8F0] bg-white hover:border-blue-300'}`}
                >
                  <span className="min-w-0 flex-1">
                    <span className={`block text-[16px] font-bold ${selected ? 'text-blue-700' : 'text-[#0F172A]'}`}>{opt.label}</span>
                    {opt.hint && <span className="block text-[13px] text-[#64748B]">{opt.hint}</span>}
                  </span>
                  <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${selected ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 bg-white'}`}>
                    {selected && <Check className="h-3.5 w-3.5" strokeWidth={3.5} />}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <>
            <div className={`mt-8 px-5 pb-4 pt-6 text-center ${KB_CARD}`}>
              <p className="m-0 text-[42px] font-extrabold tabular-nums" style={{ color: TONES[q.tone].fg }}>{q.format(answers[q.key])}</p>
            <div className="mt-4">
              <input
                type="range"
                min={q.min}
                max={q.max}
                step={q.step}
                value={answers[q.key]}
                onChange={(e) => { const v = Number(e.target.value); setAnswers((a) => ({ ...a, [q.key]: v })); setTouched((s) => new Set(s).add(q.key)); }}
                aria-label={q.title}
                aria-valuetext={q.format(answers[q.key])}
                className="kb-range w-full"
              />
              <div className="mt-2 flex justify-between text-[13px] text-[#64748B]">
                <span>{q.minLabel}</span>
                <span>{q.maxLabel}</span>
              </div>
            </div>
            </div>
            <div className="mt-auto pt-8">
              <button
                type="button"
                onClick={() => goNext(answers)}
                className={KB_PRIMARY}
              >
                Continuer
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
