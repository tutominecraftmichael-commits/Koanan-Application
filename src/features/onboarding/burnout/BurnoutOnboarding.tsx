/**
 * ACCUEIL ANTI-BURNOUT (spécification du fondateur, 2026-12-12) : le parcours des nouveaux élèves.
 * Étapes : 1. emploi du temps · 2. 5 questions · 3. verdict · 4. négociation ·
 * 5. classe → aperçu de la semaine → inscription.
 * Le score est calculé sur le téléphone (lib/burnout) à partir de la vraie semaine de cours.
 * Gemini n'est appelé que 2 fois : lecture de l'emploi du temps, puis phrases du diagnostic.
 */
import React, { useEffect, useMemo, useState } from 'react';
import { computeBurnout, heavyDaysSchoolHours, localCauses, zoneOf } from '../../../lib/burnout/burnoutScore';
import { baseRhythm, finalizeRhythm, type NegotiatedRhythm, type NegotiationContext } from '../../../lib/burnout/negotiation';
import { toBurnoutPlan } from '../../../lib/burnout/weekPlan';
import { PROGRAM_COUNTRY } from '../../../lib/country';
import { setCurriculumCountry } from '../../../lib/curriculum/subjectVisibility';
import type { CurriculumGradeLevel } from '../../../lib/curriculum/types';
import type { UserAccount } from '../../../types';
import { useTheme } from '../../../context/ThemeContext';
import { LandingFilm } from '../../landing/film/LandingFilm';
import { ClassStep } from './ClassStep';
import { CourseRequestStep } from './CourseRequestStep';
import { fetchDiagnostic } from './diagnostic';
import { EdtStep } from './EdtStep';
import { HabitQuestions, type HabitAnswers } from './HabitQuestions';
import { NegotiationScreen } from './NegotiationScreen';
import { PlanPreview } from './PlanPreview';
import { SignupStep, markOnboardingInProgress } from './SignupStep';
import { VerdictScreen } from './VerdictScreen';
import { inputsFromAnswers, usualSchoolEnd, weekLoads, type SchoolWeek } from './model';
import {
  PENDING_ONBOARDING_PAYLOAD_KEY, buildOnboardingPayload, detectGrade, gradeLabel, weekSubjects,
  type OnboardingPayload,
} from './payload';

type Step = 'film' | 'edt' | 'questions' | 'verdict' | 'negotiation' | 'class' | 'preview' | 'signup' | 'request';

export interface BurnoutOnboardingProps {
  /** Élève qui a déjà un compte : page de connexion */
  onOpenLogin: () => void;
  /** Compte créé : l'appli l'ouvre (confidentialité, sauvegarde) */
  onLoginSuccess: (profile: UserAccount) => void;
  /** Matières, cours et rythme négocié, appliqués à l'appli */
  onComplete: (payload: OnboardingPayload) => void;
}

export const BurnoutOnboarding: React.FC<BurnoutOnboardingProps> = ({ onOpenLogin, onLoginSuccess, onComplete }) => {
  // Fondateur, 2026-12-14 : le visiteur arrive d'abord sur le « film » (landing), puis le parcours commence
  const [step, setStep] = useState<Step>('film');
  const [week, setWeek] = useState<SchoolWeek | null>(null);
  const [answers, setAnswers] = useState<HabitAnswers | null>(null);
  const [rhythm, setRhythm] = useState<NegotiatedRhythm | null>(null);
  const [cameFrom, setCameFrom] = useState<'verdict' | 'negotiation'>('negotiation');
  // « Demander mes cours » s'ouvre depuis la première page ou l'étape « classe », et y revient
  const [requestFrom, setRequestFrom] = useState<Step>('edt');
  const openRequest = (from: Step) => { setRequestFrom(from); setStep('request'); };
  const [grade, setGrade] = useState<CurriculumGradeLevel | null>(null);
  const [country, setCountry] = useState(PROGRAM_COUNTRY);
  const [diag, setDiag] = useState<{ key: string; causes: string[] | null; loading: boolean } | null>(null);
  const { setTheme } = useTheme();

  // Barre du haut du téléphone bleu ciel pendant l'accueil (comme le fond), couleur de l'appli ensuite
  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta && !document.getElementById('konan-splash')) meta.setAttribute('content', '#DCEBFF');
    return () => {
      const app = meta?.getAttribute('data-app-color');
      if (meta && app && !document.getElementById('konan-splash')) meta.setAttribute('content', app);
    };
  }, []);

  const loads = useMemo(() => weekLoads(week), [week]);
  const schoolHours = useMemo(() => heavyDaysSchoolHours(loads), [loads]);
  const inputs = useMemo(() => (answers ? inputsFromAnswers(answers, schoolHours) : null), [answers, schoolHours]);
  const breakdown = useMemo(() => (inputs ? computeBurnout(inputs) : null), [inputs]);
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

  // Diagnostic écrit par l'IA (seulement si le rythme n'est pas sain) ; sinon les causes locales restent
  const diagKey = inputs && breakdown && zoneOf(breakdown.score) !== 'healthy' ? JSON.stringify(inputs) : null;
  useEffect(() => {
    if (!diagKey || !inputs || !breakdown || !ctx) return;
    let alive = true;
    setDiag({ key: diagKey, causes: null, loading: true });
    fetchDiagnostic(inputs, breakdown, ctx.manualWeek ? [] : loads, ctx.firstClass)
      .then((c) => { if (alive) setDiag({ key: diagKey, causes: c, loading: false }); });
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [diagKey]);
  const aiCauses = diag && diag.key === diagKey ? diag : null;

  // Chaque étape s'ouvre en haut de l'écran (sinon le défilement de l'écran précédent est gardé)
  useEffect(() => { window.scrollTo(0, 0); }, [step]);

  // Matières et cours (aperçu), classe proposée d'après l'emploi du temps
  const content = useMemo(() => (grade ? weekSubjects(week, grade, country) : null), [week, grade, country]);
  const plan = useMemo(() => (rhythm ? toBurnoutPlan(rhythm) : null), [rhythm]);
  const suggestedGrade = useMemo(() => {
    if (week?.mode !== 'photo') return null;
    return detectGrade(`${week.chosenClass || ''} ${week.schedule.rawText || ''} ${week.schedule.fileName || ''}`);
  }, [week]);

  const finish = async (profile: UserAccount) => {
    if (!plan || !grade) return;
    const payload = await buildOnboardingPayload({ week, grade, country, plan, studentName: profile.name });
    try { sessionStorage.setItem(PENDING_ONBOARDING_PAYLOAD_KEY, JSON.stringify(payload)); } catch { /* stockage indisponible */ }
    // Fondateur, 2026-12-26 : mode jour par défaut, même le soir ; le mode nuit se choisit dans les paramètres.
    setTheme('light');
    // Même ordre que l'ancien accueil : l'appli lit d'abord le parcours enregistré, puis l'applique
    onLoginSuccess(profile);
    onComplete(payload);
    markOnboardingInProgress(false);
  };

  // Le film a ses propres couleurs (nuit puis jour) : hors de l'habillage clair de l'accueil
  if (step === 'film') {
    return <LandingFilm onStart={() => setStep('edt')} onLogin={onOpenLogin} />;
  }

  const screen = (() => {
  if (step === 'request') {
    return <CourseRequestStep onBack={() => setStep(requestFrom)} />;
  }

  if (step === 'edt') {
    return <EdtStep initial={week} onLogin={onOpenLogin} onRequest={() => openRequest('edt')} onDone={(w) => { setWeek(w); setStep('questions'); }} />;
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
        causes={aiCauses?.causes || causes}
        causesKey={aiCauses?.causes ? 'ia' : 'local'}
        causesLoading={Boolean(aiCauses?.loading)}
        onNegotiate={() => setStep('negotiation')}
        onContinue={() => { setRhythm(finalizeRhythm(base, ctx, breakdown.score)); setCameFrom('verdict'); setStep('class'); }}
      />
    );
  }

  if (step === 'negotiation') {
    return (
      <NegotiationScreen
        base={base}
        ctx={ctx}
        initialScore={breakdown.score}
        onValidate={(r) => { setRhythm(r); setCameFrom('negotiation'); setStep('class'); }}
      />
    );
  }

  if (step === 'class' || !grade || !content || !plan) {
    return (
      <ClassStep
        initialGrade={grade || suggestedGrade}
        initialCountry={country}
        onBack={() => setStep(cameFrom)}
        onRequest={() => openRequest('class')}
        onDone={(g, c) => { setGrade(g); setCountry(c); setCurriculumCountry(c); setStep('preview'); }}
      />
    );
  }

  if (step === 'preview') {
    return (
      <PlanPreview
        plan={plan}
        subjects={content.subjects}
        slots={content.slots}
        grade={grade}
        onBack={() => setStep('class')}
        onContinue={() => setStep('signup')}
      />
    );
  }

  return (
    <SignupStep
      academicLevel={gradeLabel(grade)}
      onBack={() => setStep('preview')}
      onLogin={onOpenLogin}
      onRegistered={finish}
    />
  );
  })();

  // Toujours en clair (même si l'appli est en mode nuit) ; la clé rejoue les animations à chaque étape
  return <div key={step} className="kb-light">{screen}</div>;
};

export default BurnoutOnboarding;
