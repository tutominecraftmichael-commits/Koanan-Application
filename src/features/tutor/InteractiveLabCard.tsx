import React, { useState } from 'react';
import { Beaker, Droplets, RotateCcw } from 'lucide-react';
import type { InteractiveLabSpec } from '../../lib/curriculum/types';
import { KonanMascot } from '../../components/common/KonanMascot';
import { soundFX } from '../../lib/audioEffects';

interface InteractiveLabCardProps {
  lab: InteractiveLabSpec;
}

/**
 * Expérience de laboratoire interactive : dosage colorimétrique acido-basique au BBT.
 * 0 : initial (incolore, 0 mL)
 * 1 : BBT ajouté (jaune, milieu acide)
 * 2 : robinet ouvert, versement jusqu'à Véq (jaune -> début de virage)
 * 3 : agitation magnétique, équivalence atteinte (vert net, Véq)
 * 4 : +1 goutte en excès (bleu, milieu basique)
 */
type LabStage = 0 | 1 | 2 | 3 | 4;

export const InteractiveLabCard: React.FC<InteractiveLabCardProps> = ({ lab }) => {
  const [stage, setStage] = useState<LabStage>(0);

  const veq = lab.equivalenceVolumeMl;
  const pouredVolume =
    stage <= 1 ? 0 : stage === 2 || stage === 3 ? veq : Number((veq + 0.1).toFixed(1));

  // Niveau du ménisque dans la burette (0 mL -> haut y=34, 25 mL -> bas y=110)
  const buretteLiquidTop = 34 + (pouredVolume / 25) * 62;

  const liquidColor =
    stage === 0
      ? 'rgba(203, 213, 225, 0.45)' // incolore
      : stage === 1
      ? '#FACC15' // jaune BBT en milieu acide
      : stage === 2
      ? '#BEF264' // début du virage avant agitation complète
      : stage === 3
      ? '#10B981' // vert à l'équivalence
      : '#2563EB'; // bleu en milieu basique (excès)

  const stateBadge =
    stage === 0
      ? { label: 'Solution incolore · 0,0 mL', tone: 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200' }
      : stage === 1
      ? { label: 'Milieu acide · Jaune (BBT)', tone: 'bg-amber-100 text-amber-900 dark:bg-amber-400/20 dark:text-amber-200' }
      : stage === 2
      ? { label: `${veq.toFixed(1).replace('.', ',')} mL versés · À mélanger`, tone: 'bg-lime-100 text-lime-900 dark:bg-lime-400/20 dark:text-lime-200' }
      : stage === 3
      ? { label: `Équivalence atteinte · Véq = ${veq.toFixed(1).replace('.', ',')} mL · Vert`, tone: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-400/20 dark:text-emerald-200' }
      : { label: `Excès de soude · ${(veq + 0.1).toFixed(1).replace('.', ',')} mL · Bleu`, tone: 'bg-sky-100 text-sky-900 dark:bg-sky-400/20 dark:text-sky-200' };

  const konanFeedback =
    stage === 0
      ? 'Commence l’expérience : ajoute d’abord l’indicateur coloré dans l’Erlenmeyer.'
      : stage === 1
      ? `Bien vu ! En milieu acide, le ${lab.indicatorName} colore la solution en jaune.`
      : stage === 2
      ? 'La soude de la burette arrive dans l’Erlenmeyer. Active l’agitateur magnétique pour homogénéiser.'
      : stage === 3
      ? lab.konanFinishNote
      : 'Une seule goutte de soude en trop et la solution bascule en milieu basique (bleu) !';

  const konanPose = stage === 3 ? 'jump' : stage === 4 ? 'whoa' : 'notes';

  const handleStep = (next: LabStage) => {
    setStage(next);
    try {
      if (next === 3) {
        soundFX.playCheckmarkPop();
      } else {
        soundFX.playClick();
      }
    } catch {
      // Safe fail audio
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/90 dark:bg-slate-900/80 overflow-hidden shadow-xs">
      {/* En-tête */}
      <div className="px-4 py-2.5 border-b border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 bg-white/80 dark:bg-slate-950/50">
        <div className="flex items-center gap-2 min-w-0">
          <Beaker className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <div className="min-w-0">
            <div className="text-[11px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Expérience interactive · Laboratoire
            </div>
            <div className="text-sm font-bold text-slate-900 dark:text-white truncate">
              {lab.title}
            </div>
          </div>
        </div>
        <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${stateBadge.tone}`}>
          {stateBadge.label}
        </span>
      </div>

      {/* Banc expérimental + Contrôles */}
      <div className="p-4 grid grid-cols-1 sm:grid-cols-[230px_1fr] gap-4 items-center">
        {/* Schéma SVG animé burette + Erlenmeyer + agitateur */}
        <div className="mx-auto w-full max-w-[230px] rounded-xl bg-slate-950 border border-slate-800 p-2">
          <svg viewBox="0 0 220 265" className="w-full h-auto" role="img" aria-label="Montage de dosage acido-basique">
            {/* Potence */}
            <rect x="26" y="16" width="6" height="225" rx="2" fill="#475569" />
            <rect x="18" y="236" width="52" height="8" rx="3" fill="#334155" />
            <rect x="32" y="54" width="68" height="4" rx="2" fill="#64748B" />

            {/* Burette graduée */}
            <rect x="98" y="24" width="16" height="90" rx="3" fill="rgba(148,163,184,0.12)" stroke="#94A3B8" strokeWidth="1.5" />
            {/* Liquide titrant (NaOH) dans la burette */}
            <rect
              x="100"
              y={buretteLiquidTop}
              width="12"
              height={Math.max(8, 112 - buretteLiquidTop)}
              fill="#38BDF8"
              opacity="0.72"
              style={{ transition: 'y 600ms ease, height 600ms ease' }}
            />
            {/* Graduations */}
            {[36, 52, 68, 84, 100].map((y) => (
              <line key={y} x1="99" y1={y} x2="106" y2={y} stroke="#E2E8F0" strokeWidth="1" opacity="0.65" />
            ))}
            {/* Pointe + robinet */}
            <path d="M102 114 L110 114 L108 138 L104 138 Z" fill="#94A3B8" opacity="0.7" />
            <g
              style={{
                transformOrigin: '106px 124px',
                transform: stage === 2 ? 'rotate(90deg)' : 'rotate(0deg)',
                transition: 'transform 320ms ease',
              }}
            >
              <rect x="95" y="122" width="22" height="4" rx="2" fill={stage === 2 ? '#10B981' : '#F59E0B'} />
            </g>

            {/* Étiquette burette */}
            <text x="122" y="42" fill="#BAE6FD" fontSize="9.5" fontWeight="700">Burette</text>
            <text x="122" y="54" fill="#94A3B8" fontSize="8.5">{lab.titrantLabel}</text>
            <text x="122" y="72" fill="#FDE68A" fontSize="10" fontWeight="800">
              {pouredVolume.toFixed(1).replace('.', ',')} mL
            </text>

            {/* Gouttes animées lors de l'ajout BBT / versement / +1 goutte */}
            {(stage === 1 || stage === 2 || stage === 4) && (
              <g>
                <circle cx="106" cy="144" r="3" fill={stage === 1 ? '#FACC15' : '#38BDF8'} className="konan-drop" />
                {stage === 2 && (
                  <circle
                    cx="106"
                    cy="144"
                    r="2.6"
                    fill="#38BDF8"
                    className="konan-drop"
                    style={{ animationDelay: '0.42s' }}
                  />
                )}
              </g>
            )}

            {/* Erlenmeyer */}
            <path
              d="M94 152 L118 152 L118 172 L144 218 Q147 224 140 224 L72 224 Q65 224 68 218 L94 172 Z"
              fill="rgba(255,255,255,0.06)"
              stroke="#CBD5E1"
              strokeWidth="1.8"
            />
            {/* Liquide coloré dans l'Erlenmeyer */}
            <path
              d="M84 190 L128 190 L142 217 Q144 222 138 222 L74 222 Q68 222 70 217 Z"
              fill={liquidColor}
              style={{ transition: 'fill 650ms ease' }}
            />

            {/* Barreau aimanté au fond */}
            <rect
              x="98"
              y="214"
              width="16"
              height="4.5"
              rx="2.2"
              fill="#F8FAFC"
              className={stage === 3 ? 'konan-stir' : ''}
            />

            {/* Agitateur magnétique */}
            <rect x="64" y="226" width="84" height="18" rx="4" fill="#1E293B" stroke="#475569" strokeWidth="1" />
            <circle cx="78" cy="235" r="3" fill={stage === 3 ? '#10B981' : '#64748B'} />
            <text x="114" y="238" textAnchor="middle" fill="#94A3B8" fontSize="8" fontWeight="700">
              Agitateur
            </text>
          </svg>
        </div>

        {/* Étapes guidées & réaction de KONAN */}
        <div className="space-y-3">
          <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
            <div>
              <span className="font-bold text-slate-800 dark:text-slate-100">Erlenmeyer :</span> {lab.analyteLabel}
            </div>
            <div>
              <span className="font-bold text-slate-800 dark:text-slate-100">Indicateur :</span> {lab.indicatorName}
            </div>
          </div>

          {/* Boutons d'action réels selon la progression */}
          <div className="flex flex-wrap gap-2">
            {stage === 0 && (
              <button
                type="button"
                onClick={() => handleStep(1)}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold shadow-xs cursor-pointer"
              >
                <Droplets className="w-4 h-4" />
                <span>1. Ajouter 3 gouttes de BBT</span>
              </button>
            )}

            {stage === 1 && (
              <button
                type="button"
                onClick={() => handleStep(2)}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold shadow-xs cursor-pointer"
              >
                <Droplets className="w-4 h-4" />
                <span>2. Ouvrir le robinet (verser NaOH)</span>
              </button>
            )}

            {stage === 2 && (
              <button
                type="button"
                onClick={() => handleStep(3)}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs cursor-pointer"
              >
                <Beaker className="w-4 h-4" />
                <span>3. Mélanger (agitateur magnétique)</span>
              </button>
            )}

            {stage === 3 && (
              <button
                type="button"
                onClick={() => handleStep(4)}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-sky-300 dark:border-sky-400/40 bg-white dark:bg-slate-800 text-sky-800 dark:text-sky-200 text-xs font-bold hover:bg-sky-50 dark:hover:bg-sky-950/40 cursor-pointer"
              >
                <Droplets className="w-3.5 h-3.5" />
                <span>+1 goutte (voir l’excès basique)</span>
              </button>
            )}

            {stage > 0 && (
              <button
                type="button"
                onClick={() => handleStep(0)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Recommencer</span>
              </button>
            )}
          </div>

          {/* Bulle de réaction de KONAN */}
          <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-white dark:bg-slate-950/60 border border-slate-200/80 dark:border-white/10">
            <div className="shrink-0">
              <KonanMascot key={`lab-konan-${stage}`} pose={konanPose} size={42} />
            </div>
            <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 leading-snug">
              {konanFeedback}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
