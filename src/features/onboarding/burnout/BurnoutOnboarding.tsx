/**
 * ACCUEIL ANTI-BURNOUT (spécification du fondateur, 2026-12-12) : remplacera l'ancien parcours d'accueil.
 * Étapes : 1. emploi du temps (lot B) · 2. 5 questions · 3. verdict · 4. négociation (lot C) ·
 * 5. classe, planning et inscription (lot D).
 * Lot A : étapes 2 et 3, avec le score calculé sur le téléphone (lib/burnout/burnoutScore).
 * Aperçu : ouvrir l'appli avec « ?accueil=nouveau ».
 */
import React, { useMemo, useState } from 'react';
import type { ClassSlot } from '../../../types';
import { computeBurnout, heavyDaysSchoolHours, localCauses, schoolDayLoads } from '../../../lib/burnout/burnoutScore';
import { HabitQuestions, type HabitAnswers } from './HabitQuestions';
import { VerdictScreen } from './VerdictScreen';
import { inputsFromAnswers } from './model';

type Step = 'questions' | 'verdict' | 'next';

export const BurnoutOnboarding: React.FC<{
  /** Créneaux de cours lus sur l'emploi du temps (lot B) */
  classSlots?: ClassSlot[];
  onExit?: () => void;
}> = ({ classSlots = [], onExit }) => {
  const [step, setStep] = useState<Step>('questions');
  const [answers, setAnswers] = useState<HabitAnswers | null>(null);

  const loads = useMemo(() => schoolDayLoads(classSlots), [classSlots]);
  const schoolHours = useMemo(() => heavyDaysSchoolHours(loads), [loads]);
  const inputs = answers ? inputsFromAnswers(answers, schoolHours) : null;
  const breakdown = inputs ? computeBurnout(inputs) : null;
  const causes = inputs && breakdown ? localCauses(inputs, breakdown, loads) : [];

  if (step === 'questions' || !answers || !breakdown) {
    return (
      <HabitQuestions
        initial={answers || undefined}
        onBack={onExit}
        onDone={(a) => { setAnswers(a); setStep('verdict'); }}
      />
    );
  }

  if (step === 'verdict') {
    return <VerdictScreen breakdown={breakdown} causes={causes} onNegotiate={() => setStep('next')} onContinue={() => setStep('next')} />;
  }

  // Lots C et D : négociation, classe, planning, inscription
  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center gap-4 bg-white px-6 text-center">
      <p className="m-0 text-[17px] font-semibold text-[#0F172A]">Suite du parcours en préparation</p>
      <p className="m-0 text-[14px] text-[#64748B]">Négociation du rythme, classe et inscription : prochains lots.</p>
      <button type="button" onClick={() => setStep('questions')} className="h-12 rounded-2xl border border-slate-200 px-5 text-[15px] font-semibold text-blue-600 cursor-pointer">
        Recommencer les questions
      </button>
    </div>
  );
};

export default BurnoutOnboarding;
