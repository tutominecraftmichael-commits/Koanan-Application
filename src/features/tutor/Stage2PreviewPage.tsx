import { useEffect, useState } from 'react';
import { ArrowLeft, BookOpen, CheckCircle2, FlaskConical, Moon, Sun, XCircle } from 'lucide-react';
import { HIST_1ERE_T2_L03_COLONISATION_RESISTANCES_CI } from '../../data/courses/premiere/hist_1ere_colonisation_resistances_ci';
import { CHIMIE_TLE_CD_L11_DOSAGE } from '../../data/courses/terminale/chimie_tle_cd_dosage';
import { OralStoryCard } from './OralStoryCard';
import { InteractiveLabCard } from './InteractiveLabCard';
import { KonanMascot } from '../../components/common/KonanMascot';
import { useTheme } from '../../context/ThemeContext';
import type { InteractiveExercise } from '../../lib/curriculum/types';
import { soundFX } from '../../lib/audioEffects';

function MiniQuestionCheck({ exercise }: { exercise: InteractiveExercise }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);

  const isCorrect = checked && selected === exercise.correctAnswerIndex;

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/90 p-4 space-y-3">
      <div className="flex items-end gap-2.5">
        <div className="shrink-0">
          <KonanMascot
            pose={checked ? (isCorrect ? 'jump' : 'encourage') : selected !== null ? 'notes' : 'idle'}
            size={50}
          />
        </div>
        <div className="flex-1 px-3.5 py-2.5 rounded-2xl rounded-bl-xs bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-white/10 text-sm font-bold text-slate-900 dark:text-white">
          {exercise.prompt}
        </div>
      </div>

      <div className="grid gap-2">
        {(exercise.options ?? []).map((opt, idx) => {
          const picked = selected === idx;
          const right = checked && idx === exercise.correctAnswerIndex;
          const wrong = checked && picked && !right;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => {
                if (checked) return;
                setSelected(idx);
                try { soundFX.playClick(); } catch { /* noop */ }
              }}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold flex items-center gap-2.5 transition cursor-pointer ${
                right
                  ? 'bg-emerald-50 dark:bg-emerald-400/15 border-emerald-500 text-emerald-950 dark:text-emerald-100 konan-tile-pop'
                  : wrong
                  ? 'bg-orange-50 dark:bg-orange-400/15 border-orange-400 text-orange-950 dark:text-orange-100 konan-tile-nudge'
                  : picked
                  ? 'bg-sky-50 dark:bg-sky-400/15 border-sky-500 text-slate-900 dark:text-white'
                  : 'bg-white dark:bg-slate-950/40 border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-200 hover:border-slate-300 dark:hover:border-white/20'
              }`}
            >
              <span className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-white/10 flex items-center justify-center text-xs font-black shrink-0">
                {String.fromCharCode(65 + idx)}
              </span>
              <span className="flex-1">{opt}</span>
              {right && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
              {wrong && <XCircle className="w-4 h-4 text-orange-500 shrink-0" />}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        {!checked ? (
          <button
            type="button"
            disabled={selected === null}
            onClick={() => {
              if (selected === null) return;
              const ok = selected === exercise.correctAnswerIndex;
              setChecked(true);
              try {
                if (ok) soundFX.playCorrectCombo(2);
                else soundFX.playWrong();
              } catch { /* noop */ }
            }}
            className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-40 text-white text-xs font-extrabold cursor-pointer disabled:cursor-default"
          >
            Vérifier la réponse
          </button>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-2 w-full">
            <span className={`text-xs font-bold ${isCorrect ? 'text-emerald-600 dark:text-emerald-300' : 'text-orange-600 dark:text-orange-300'}`}>
              {isCorrect ? 'Exact ! ' : 'À revoir : '}
              {exercise.explanation}
            </span>
            <button
              type="button"
              onClick={() => {
                setSelected(null);
                setChecked(false);
              }}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              Réessayer
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Stage2PreviewPage() {
  const { isLight, toggleTheme } = useTheme();
  const historyStep = HIST_1ERE_T2_L03_COLONISATION_RESISTANCES_CI.points[0].structuredSteps![0];
  const chimieStep = CHIMIE_TLE_CD_L11_DOSAGE.points[0].structuredSteps![3];

  useEffect(() => {
    (window as Window & { __konanHideSplash?: () => void }).__konanHideSplash?.();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-[#090D16] text-slate-900 dark:text-slate-100 py-6 px-4">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Barre d'en-tête aperçu */}
        <header className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-white/10">
          <div className="space-y-0.5">
            <div className="text-[11px] font-black uppercase tracking-widest text-sky-600 dark:text-sky-400">
              KONAN · Aperçu Étape 2
            </div>
            <h1 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
              Récit oral animé (Histoire-Géo) & Labo interactif (Chimie)
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 text-xs font-bold cursor-pointer"
            >
              {isLight ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5 text-amber-400" />}
              <span>{isLight ? 'Mode sombre' : 'Mode clair'}</span>
            </button>
            <a
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-extrabold"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Application</span>
            </a>
          </div>
        </header>

        {/* Prototype A : Histoire-Géo */}
        <section id="preview-histoire" className="space-y-3">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <h2 className="text-sm sm:text-base font-extrabold">
              A. Histoire 1ère — {HIST_1ERE_T2_L03_COLONISATION_RESISTANCES_CI.title}
            </h2>
          </div>
          {historyStep.oralStory && <OralStoryCard story={historyStep.oralStory} />}
          <MiniQuestionCheck exercise={historyStep.exercise} />
        </section>

        {/* Prototype B : Chimie */}
        <section id="preview-chimie" className="space-y-3 pt-2">
          <div className="flex items-center gap-2">
            <FlaskConical className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-sm sm:text-base font-extrabold">
              B. Chimie Terminale — {CHIMIE_TLE_CD_L11_DOSAGE.title}
            </h2>
          </div>
          {chimieStep.interactiveLab && <InteractiveLabCard lab={chimieStep.interactiveLab} />}
          <MiniQuestionCheck exercise={chimieStep.exercise} />
        </section>
      </div>
    </div>
  );
}
