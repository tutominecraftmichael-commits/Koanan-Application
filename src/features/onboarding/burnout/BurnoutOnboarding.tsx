/**
 * ACCUEIL ANTI-BURNOUT (spécification du fondateur, 2026-12-12) : remplacera l'ancien parcours d'accueil.
 * Étapes : 1. emploi du temps · 2. 5 questions · 3. verdict · 4. négociation ·
 * 5. classe, planning et inscription (lot D).
 * Le score est calculé sur le téléphone (lib/burnout) à partir de la vraie semaine de cours.
 * Aperçu : ouvrir l'appli avec « ?accueil=nouveau ».
 */
import React, { useMemo, useState } from 'react';
import { computeBurnout, formatClock, formatHours, heavyDaysSchoolHours, localCauses } from '../../../lib/burnout/burnoutScore';
import { baseRhythm, finalizeRhythm, windowLabel, type NegotiatedRhythm, type NegotiationContext } from '../../../lib/burnout/negotiation';
import { EdtStep } from './EdtStep';
import { HabitQuestions, type HabitAnswers } from './HabitQuestions';
import { NegotiationScreen } from './NegotiationScreen';
import { VerdictScreen } from './VerdictScreen';
import { inputsFromAnswers, usualSchoolEnd, weekLoads, type SchoolWeek } from './model';

type Step = 'edt' | 'questions' | 'verdict' | 'negotiation' | 'next';

export const BurnoutOnboarding: React.FC<{ onExit?: () => void }> = ({ onExit }) => {
  const [step, setStep] = useState<Step>('edt');
  const [week, setWeek] = useState<SchoolWeek | null>(null);
  const [answers, setAnswers] = useState<HabitAnswers | null>(null);
  const [rhythm, setRhythm] = useState<NegotiatedRhythm | null>(null);

  const loads = useMemo(() => weekLoads(week), [week]);
  const schoolHours = useMemo(() => heavyDaysSchoolHours(loads), [loads]);
  const inputs = useMemo(() => (answers ? inputsFromAnswers(answers, schoolHours) : null), [answers, schoolHours]);
  const breakdown = inputs ? computeBurnout(inputs) : null;
  const causes = inputs && breakdown ? localCauses(inputs, breakdown, week?.mode === 'photo' ? loads : []) : [];

  const ctx = useMemo<NegotiationContext | null>(() => {
    if (!answers || !inputs) return null;
    const starts = week?.mode === 'photo' ? loads.map((d) => d.startMinutes).sort((a, b) => a - b) : [];
    return {
      schoolHours: inputs.schoolHours,
      loads,
      manualWeek: week?.mode !== 'photo',
      schoolEnd: usualSchoolEnd(loads),
      firstClass: starts.length ? starts[Math.floor(starts.length / 2)] : null,
      declaredSleep: answers.sleepHours,
      declaredEnd: inputs.endMinutes,
    };
  }, [answers, inputs, loads, week]);
  const base = useMemo(() => (answers ? baseRhythm(answers) : null), [answers]);

  if (step === 'edt') {
    return <EdtStep initial={week} onBack={onExit} onDone={(w) => { setWeek(w); setStep('questions'); }} />;
  }

  if (step === 'questions' || !answers || !breakdown || !ctx || !base) {
    return (
      <HabitQuestions
        initial={answers || undefined}
        onBack={() => setStep('edt')}
        onDone={(a) => { setAnswers(a); setStep('verdict'); }}
      />
    );
  }

  if (step === 'verdict') {
    return (
      <VerdictScreen
        breakdown={breakdown}
        causes={causes}
        onNegotiate={() => setStep('negotiation')}
        onContinue={() => { setRhythm(finalizeRhythm(base, ctx, breakdown.score)); setStep('next'); }}
      />
    );
  }

  if (step === 'negotiation') {
    return (
      <NegotiationScreen
        base={base}
        ctx={ctx}
        initialScore={breakdown.score}
        onValidate={(r) => { setRhythm(r); setStep('next'); }}
      />
    );
  }

  // Lot D : classe, planning, inscription
  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center gap-3 bg-white px-6 text-center">
      <p className="m-0 text-[17px] font-semibold text-[#0F172A]">Rythme validé : {rhythm?.score ?? breakdown.score} %</p>
      {rhythm && (
        <p className="m-0 text-[14px] text-[#64748B]">
          Révision {windowLabel(rhythm.start, rhythm.end)} · coucher {formatClock(rhythm.bedtime)} · {formatHours((rhythm.end - rhythm.start) / 60)}
        </p>
      )}
      <p className="m-0 text-[14px] text-[#64748B]">Classe, planning et inscription : prochain lot.</p>
      <button type="button" onClick={() => setStep('negotiation')} className="h-12 rounded-2xl border border-slate-200 px-5 text-[15px] font-semibold text-blue-600 cursor-pointer">
        Revenir à la négociation
      </button>
    </div>
  );
};

export default BurnoutOnboarding;
