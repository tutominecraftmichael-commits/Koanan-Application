import React, { useEffect, useRef, useState } from 'react';
import { Beaker, RotateCcw } from 'lucide-react';
import type { InteractiveLabSpec } from '../../lib/curriculum/types';
import { KonanMascot } from '../../components/common/KonanMascot';
import { soundFX } from '../../lib/audioEffects';

interface InteractiveLabCardProps {
  lab: InteractiveLabSpec;
}

/**
 * Expérience de laboratoire 100 % manipulation directe sur le schéma :
 * - Étape 0 ('add_bbt')          : toucher le flacon de BBT pour verser 3 gouttes dans l'Erlenmeyer
 * - Étape 1 ('open_stopcock')    : toucher/tourner le robinet sous la burette pour verser NaOH (0 -> 12 mL)
 * - Étape 2 ('mix_flask')        : glisser gauche <-> droite sur l'Erlenmeyer pour mélanger soi-même (0 -> 100 %)
 * - Étape 3 ('done_equivalence') : équivalence atteinte (vert, Véq) ; retoucher le robinet ajoute +1 goutte
 * - Étape 4 ('over_titrated')    : excès de soude (bleu basique, Véq + 0,1 mL)
 */
type LabStage = 'add_bbt' | 'open_stopcock' | 'mix_flask' | 'done_equivalence' | 'over_titrated';

export const InteractiveLabCard: React.FC<InteractiveLabCardProps> = ({ lab }) => {
  const [stage, setStage] = useState<LabStage>('add_bbt');
  const [pouredMl, setPouredMl] = useState(0);
  const [isPouring, setIsPouring] = useState(false);
  const [isDroppingBbt, setIsDroppingBbt] = useState(false);
  const [mixPercent, setMixPercent] = useState(0);
  const [flaskTilt, setFlaskTilt] = useState(0);

  const dragStateRef = useRef<{ active: boolean; lastX: number; lastDir: number }>({
    active: false,
    lastX: 0,
    lastDir: 0,
  });
  const timerRef = useRef<number | null>(null);
  const veq = lab.equivalenceVolumeMl;

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => () => clearTimer(), []);

  // Niveau du ménisque dans la burette (0 mL -> y=34, 25 mL -> y=108)
  const buretteLiquidTop = 34 + (pouredMl / 25) * 66;

  // Couleur de la solution dans l'Erlenmeyer selon l'étape et le mélange
  const liquidColor =
    stage === 'add_bbt'
      ? isDroppingBbt
        ? '#FEF08A'
        : 'rgba(203, 213, 225, 0.45)'
      : stage === 'open_stopcock'
      ? isPouring
        ? '#D9F99D'
        : '#FACC15'
      : stage === 'mix_flask'
      ? mixPercent >= 65
        ? '#34D399'
        : mixPercent >= 30
        ? '#86EFAC'
        : '#BEF264'
      : stage === 'done_equivalence'
      ? '#10B981'
      : '#2563EB';

  const statusPill =
    stage === 'add_bbt'
      ? { label: 'Solution incolore · 0,0 mL', tone: 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200' }
      : stage === 'open_stopcock'
      ? {
          label: isPouring
            ? `Versement en cours · ${pouredMl.toFixed(1).replace('.', ',')} mL`
            : 'Milieu acide · Jaune (BBT)',
          tone: 'bg-amber-100 text-amber-900 dark:bg-amber-400/20 dark:text-amber-200',
        }
      : stage === 'mix_flask'
      ? { label: `Mélange : ${Math.round(mixPercent)} % · ${veq.toFixed(1).replace('.', ',')} mL`, tone: 'bg-lime-100 text-lime-900 dark:bg-lime-400/20 dark:text-lime-200' }
      : stage === 'done_equivalence'
      ? { label: `Équivalence · Véq = ${veq.toFixed(1).replace('.', ',')} mL · Vert`, tone: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-400/20 dark:text-emerald-200' }
      : { label: `Excès de soude · ${(veq + 0.1).toFixed(1).replace('.', ',')} mL · Bleu`, tone: 'bg-sky-100 text-sky-900 dark:bg-sky-400/20 dark:text-sky-200' };

  const konanGuidance =
    stage === 'add_bbt'
      ? 'Touche le flacon de BBT sur la paillasse pour verser 3 gouttes d’indicateur dans l’Erlenmeyer.'
      : stage === 'open_stopcock'
      ? isPouring
        ? 'Bien ! La soude coule dans l’Erlenmeyer jusqu’au point d’équivalence…'
        : 'Bien vu ! Le BBT devient jaune en milieu acide. Trouve maintenant le robinet sous la burette et touche-le pour le tourner.'
      : stage === 'mix_flask'
      ? 'Maintenant mélange toi-même : frotte l’Erlenmeyer de gauche à droite avec ton doigt ou la souris !'
      : stage === 'done_equivalence'
      ? `${lab.konanFinishNote} (Tu peux encore toucher le robinet pour tester 1 goutte de trop.)`
      : 'Une seule goutte en trop fait basculer la solution en milieu basique (bleu) !';

  const konanPose = stage === 'done_equivalence' ? 'jump' : stage === 'over_titrated' ? 'whoa' : 'notes';

  // Action directe 1 : toucher le flacon BBT
  const handleTouchBbt = () => {
    if (stage !== 'add_bbt' || isDroppingBbt) return;
    setIsDroppingBbt(true);
    try { soundFX.playClick(); } catch { /* noop */ }
    window.setTimeout(() => {
      setIsDroppingBbt(false);
      setStage('open_stopcock');
    }, 650);
  };

  // Action directe 2 (ou bonus) : toucher / tourner le robinet
  const handleTurnStopcock = () => {
    if (stage === 'open_stopcock' && !isPouring) {
      setIsPouring(true);
      try { soundFX.playClick(); } catch { /* noop */ }
      clearTimer();
      const startTime = Date.now();
      const durationMs = 1350;
      timerRef.current = window.setInterval(() => {
        const ratio = Math.min(1, (Date.now() - startTime) / durationMs);
        setPouredMl(Number((veq * ratio).toFixed(1)));
        if (ratio >= 1) {
          clearTimer();
          setIsPouring(false);
          setMixPercent(0);
          setStage('mix_flask');
        }
      }, 50);
      return;
    }

    if (stage === 'done_equivalence') {
      setPouredMl(Number((veq + 0.1).toFixed(1)));
      setStage('over_titrated');
      try { soundFX.playWrong(); } catch { /* noop */ }
    }
  };

  // Action directe 3 : mélanger l'Erlenmeyer par glissement gauche/droite (ou tap progressif en secours)
  const addMixProgress = (deltaPct: number) => {
    setMixPercent((prev) => {
      const next = Math.min(100, prev + deltaPct);
      if (next >= 100 && prev < 100) {
        setFlaskTilt(0);
        setStage('done_equivalence');
        try { soundFX.playCheckmarkPop(); } catch { /* noop */ }
      }
      return next;
    });
  };

  const handleFlaskPointerDown = (e: React.PointerEvent<SVGGElement>) => {
    if (stage !== 'mix_flask') return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragStateRef.current = { active: true, lastX: e.clientX, lastDir: 0 };
    addMixProgress(12);
    setFlaskTilt(6);
  };

  const handleFlaskPointerMove = (e: React.PointerEvent<SVGGElement>) => {
    if (stage !== 'mix_flask' || !dragStateRef.current.active) return;
    const dx = e.clientX - dragStateRef.current.lastX;
    if (Math.abs(dx) < 3) return;
    const dir = dx > 0 ? 1 : -1;
    const bonus = dir !== dragStateRef.current.lastDir ? 14 : Math.min(10, Math.abs(dx) * 0.45);
    dragStateRef.current.lastX = e.clientX;
    dragStateRef.current.lastDir = dir;
    setFlaskTilt(Math.max(-9, Math.min(9, dx * 0.4)));
    addMixProgress(bonus);
  };

  const handleFlaskPointerEnd = () => {
    dragStateRef.current.active = false;
    setFlaskTilt(0);
  };

  const handleReset = () => {
    clearTimer();
    setStage('add_bbt');
    setPouredMl(0);
    setIsPouring(false);
    setIsDroppingBbt(false);
    setMixPercent(0);
    setFlaskTilt(0);
    try { soundFX.playClick(); } catch { /* noop */ }
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/90 dark:bg-slate-900/80 overflow-hidden shadow-xs">
      {/* En-tête */}
      <div className="px-4 py-2.5 border-b border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 bg-white/80 dark:bg-slate-950/50">
        <div className="flex items-center gap-2 min-w-0">
          <Beaker className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <div className="min-w-0">
            <div className="text-[11px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Laboratoire interactif · Touche le schéma pour agir
            </div>
            <div className="text-sm font-bold text-slate-900 dark:text-white truncate">{lab.title}</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${statusPill.tone}`}>
            {statusPill.label}
          </span>
          {stage !== 'add_bbt' && (
            <button
              type="button"
              onClick={handleReset}
              title="Recommencer l'expérience"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-800 text-[11px] font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Recommencer</span>
            </button>
          )}
        </div>
      </div>

      {/* Consigne directe de KONAN au-dessus du schéma */}
      <div className="px-4 pt-3">
        <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-white dark:bg-slate-950/60 border border-slate-200/80 dark:border-white/10">
          <div className="shrink-0">
            <KonanMascot key={`lab-konan-${stage}-${isPouring ? 'p' : 'i'}`} pose={konanPose} size={44} />
          </div>
          <div className="min-w-0 flex-1 space-y-0.5">
            <div className="text-[10.5px] font-black uppercase tracking-wider text-sky-600 dark:text-sky-400">
              Consigne du Professeur Konan
            </div>
            <p className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 leading-snug">
              {konanGuidance}
            </p>
          </div>
        </div>
      </div>

      {/* Paillasse interactive pleine largeur */}
      <div className="p-4 flex flex-col items-center gap-2">
        <div className="w-full max-w-[440px] rounded-2xl bg-slate-950 border border-slate-800 p-2 sm:p-3">
          <svg
            viewBox="0 0 380 300"
            className="w-full h-auto select-none"
            role="img"
            aria-label="Paillasse interactive : flacon de BBT, burette avec robinet et Erlenmeyer sur agitateur"
          >
            {/* Paillasse */}
            <rect x="8" y="276" width="364" height="14" rx="4" fill="#1E293B" />

            {/* POTENCE & BRAS */}
            <rect x="116" y="16" width="7" height="260" rx="2" fill="#475569" />
            <rect x="104" y="268" width="54" height="8" rx="3" fill="#334155" />
            <rect x="122" y="54" width="68" height="5" rx="2" fill="#64748B" />

            {/* FLACON DE BBT INTERACTIF À GAUCHE */}
            <g
              onClick={handleTouchBbt}
              className={stage === 'add_bbt' ? 'cursor-pointer' : 'opacity-85'}
              role="button"
              aria-label="Flacon compte-gouttes de Bleu de Bromothymol"
              tabIndex={stage === 'add_bbt' ? 0 : -1}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && stage === 'add_bbt') {
                  e.preventDefault();
                  handleTouchBbt();
                }
              }}
            >
              {stage === 'add_bbt' && (
                <rect
                  x="20"
                  y="188"
                  width="66"
                  height="88"
                  rx="12"
                  fill="rgba(250, 204, 21, 0.12)"
                  stroke="#FACC15"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                  className="konan-guide-pulse"
                />
              )}
              {/* Corps flacon */}
              <rect x="34" y="216" width="38" height="56" rx="8" fill="#1E293B" stroke="#CBD5E1" strokeWidth="1.8" />
              {/* Liquide jaune BBT dedans */}
              <rect x="36" y="238" width="34" height="32" rx="6" fill="#FACC15" opacity="0.9" />
              {/* Col et compte-gouttes */}
              <rect x="46" y="202" width="14" height="14" rx="2" fill="#334155" stroke="#CBD5E1" strokeWidth="1.4" />
              <path d="M47 202 L50 186 Q53 181 56 186 L59 202 Z" fill="#EF4444" />
              <text x="53" y="257" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="900">
                BBT
              </text>
              {/* Zone tactile large */}
              <rect x="18" y="182" width="70" height="96" fill="transparent" />
            </g>

            {/* FLÈCHE DE GUIDAGE ÉTAPE 0 : Flacon BBT -> Erlenmeyer */}
            {stage === 'add_bbt' && (
              <g className="konan-guide-pulse pointer-events-none">
                <path
                  d="M72 184 Q112 140 176 164"
                  fill="none"
                  stroke="#FDE047"
                  strokeWidth="2.8"
                  strokeDasharray="5 4"
                  strokeLinecap="round"
                />
                <polygon points="178,165 168,158 170,169" fill="#FDE047" />
                <rect x="14" y="152" width="84" height="22" rx="8" fill="#FDE047" />
                <text x="56" y="167" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="900">
                  Touche BBT
                </text>
              </g>
            )}

            {/* Gouttes de BBT tombant dans l'Erlenmeyer lors du clic */}
            {isDroppingBbt && (
              <g className="pointer-events-none">
                <circle cx="192" cy="170" r="3.5" fill="#FACC15" className="konan-drop" />
                <circle cx="196" cy="170" r="3" fill="#FACC15" className="konan-drop" style={{ animationDelay: '0.25s' }} />
              </g>
            )}

            {/* BURETTE GRADUÉE CENTRALE (x=185..203) */}
            <rect x="186" y="20" width="18" height="106" rx="3" fill="rgba(148,163,184,0.12)" stroke="#CBD5E1" strokeWidth="1.8" />
            <rect
              x="188"
              y={buretteLiquidTop}
              width="14"
              height={Math.max(8, 124 - buretteLiquidTop)}
              fill="#38BDF8"
              opacity="0.78"
              style={{ transition: 'y 120ms linear, height 120ms linear' }}
            />
            {[34, 52, 70, 88, 106].map((y) => (
              <line key={y} x1="187" y1={y} x2="195" y2={y} stroke="#F8FAFC" strokeWidth="1.1" opacity="0.7" />
            ))}
            {/* Pointe sous la burette */}
            <path d="M191 126 L199 126 L197 154 L193 154 Z" fill="#94A3B8" opacity="0.85" />

            {/* ROBINET INTERACTIF (cx=195, cy=138) */}
            <g
              onClick={handleTurnStopcock}
              className={
                stage === 'open_stopcock' || stage === 'done_equivalence'
                  ? 'cursor-pointer'
                  : 'cursor-default'
              }
              role="button"
              aria-label="Robinet de la burette graduée"
              tabIndex={stage === 'open_stopcock' || stage === 'done_equivalence' ? 0 : -1}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && (stage === 'open_stopcock' || stage === 'done_equivalence')) {
                  e.preventDefault();
                  handleTurnStopcock();
                }
              }}
            >
              {/* Halo de cible si actif */}
              {stage === 'open_stopcock' && !isPouring && (
                <circle
                  cx="195"
                  cy="138"
                  r="19"
                  fill="rgba(56, 189, 248, 0.16)"
                  stroke="#38BDF8"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                  className="konan-guide-pulse"
                />
              )}
              <circle cx="195" cy="138" r="7" fill="#334155" stroke="#E2E8F0" strokeWidth="1.5" />
              <g
                style={{
                  transformOrigin: '195px 138px',
                  transform: isPouring ? 'rotate(90deg)' : 'rotate(0deg)',
                  transition: 'transform 260ms ease',
                }}
              >
                <rect
                  x="181"
                  y="135"
                  width="28"
                  height="6"
                  rx="3"
                  fill={isPouring ? '#10B981' : stage === 'open_stopcock' ? '#38BDF8' : '#F59E0B'}
                />
              </g>
              {/* Zone tactile généreuse */}
              <circle cx="195" cy="138" r="24" fill="transparent" />
            </g>

            {/* FLÈCHE COURBE DE ROTATION ÉTAPE 1 : Indique le robinet et comment le tourner */}
            {stage === 'open_stopcock' && !isPouring && (
              <g className="konan-guide-pulse pointer-events-none">
                <path
                  d="M220 120 A24 24 0 0 1 222 154"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <polygon points="219,156 228,151 220,145" fill="#38BDF8" />
                <rect x="234" y="124" width="112" height="24" rx="8" fill="#0284C7" />
                <text x="290" y="140" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="900">
                  Tourne le robinet ↻
                </text>
              </g>
            )}

            {/* Gouttes de NaOH qui coulent pendant le versement ou l'excès */}
            {(isPouring || stage === 'over_titrated') && (
              <g className="pointer-events-none">
                <circle cx="195" cy="158" r="3" fill="#38BDF8" className="konan-drop" />
                {isPouring && (
                  <circle cx="195" cy="158" r="2.6" fill="#7DD3FC" className="konan-drop" style={{ animationDelay: '0.35s' }} />
                )}
              </g>
            )}

            {/* Étiquettes Burette & Volume versé */}
            <text x="218" y="38" fill="#BAE6FD" fontSize="12" fontWeight="800">
              Burette (NaOH)
            </text>
            <rect x="218" y="48" width="94" height="26" rx="7" fill="#0F172A" stroke="#334155" strokeWidth="1.2" />
            <text x="265" y="65" textAnchor="middle" fill="#FDE68A" fontSize="13" fontWeight="900">
              {pouredMl.toFixed(1).replace('.', ',')} mL
            </text>

            {/* ERLENMEYER INTERACTIF (glisser gauche <-> droite pour mélanger) */}
            <g
              onPointerDown={handleFlaskPointerDown}
              onPointerMove={handleFlaskPointerMove}
              onPointerUp={handleFlaskPointerEnd}
              onPointerCancel={handleFlaskPointerEnd}
              className={stage === 'mix_flask' ? 'cursor-grab active:cursor-grabbing touch-none' : ''}
              style={{
                transformOrigin: '195px 256px',
                transform: `rotate(${flaskTilt}deg)`,
                transition: dragStateRef.current.active ? 'none' : 'transform 220ms ease',
              }}
              role={stage === 'mix_flask' ? 'slider' : undefined}
              aria-label="Erlenmeyer à mélanger de gauche à droite"
              aria-valuenow={stage === 'mix_flask' ? Math.round(mixPercent) : undefined}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              {/* Halo cible pendant l'étape de mélange */}
              {stage === 'mix_flask' && (
                <ellipse
                  cx="195"
                  cy="228"
                  rx="54"
                  ry="40"
                  fill="rgba(16, 185, 129, 0.1)"
                  stroke="#34D399"
                  strokeWidth="2"
                  strokeDasharray="5 3"
                  className="konan-guide-pulse"
                />
              )}

              {/* Verre de l'Erlenmeyer */}
              <path
                d="M180 168 L210 168 L210 190 L240 246 Q244 254 235 254 L155 254 Q146 254 150 246 L180 190 Z"
                fill="rgba(255,255,255,0.06)"
                stroke="#E2E8F0"
                strokeWidth="2"
              />
              {/* Liquide coloré */}
              <path
                d="M167 214 L223 214 L238 245 Q240 251 233 251 L157 251 Q150 251 152 245 Z"
                fill={liquidColor}
                style={{ transition: 'fill 450ms ease' }}
              />
              {/* Barreau aimanté */}
              <rect
                x="185"
                y="243"
                width="20"
                height="5"
                rx="2.5"
                fill="#FFFFFF"
                className={(stage === 'mix_flask' && mixPercent > 0) || stage === 'done_equivalence' ? 'konan-stir' : ''}
              />
              {/* Zone tactile large sur l'Erlenmeyer */}
              <rect x="140" y="164" width="110" height="96" fill="transparent" />
            </g>

            {/* FLÈCHE DOUBLE HORIZONTALE ÉTAPE 2 : Indique à l'élève de mélanger lui-même */}
            {stage === 'mix_flask' && (
              <g className="konan-guide-pulse pointer-events-none">
                <line x1="126" y1="224" x2="150" y2="224" stroke="#34D399" strokeWidth="3" strokeLinecap="round" />
                <polygon points="122,224 132,218 132,230" fill="#34D399" />
                <line x1="240" y1="224" x2="264" y2="224" stroke="#34D399" strokeWidth="3" strokeLinecap="round" />
                <polygon points="268,224 258,218 258,230" fill="#34D399" />
                <rect x="252" y="182" width="116" height="24" rx="8" fill="#059669" />
                <text x="310" y="198" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="900">
                  Mélange ⇄ ici
                </text>
              </g>
            )}

            {/* Indication libre après équivalence : +1 goutte */}
            {stage === 'done_equivalence' && (
              <g className="pointer-events-none">
                <rect x="234" y="124" width="128" height="22" rx="7" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.2" />
                <text x="298" y="139" textAnchor="middle" fill="#BAE6FD" fontSize="11" fontWeight="800">
                  Touche = +1 goutte
                </text>
              </g>
            )}

            {/* Support sous l'Erlenmeyer */}
            <rect x="148" y="256" width="94" height="18" rx="4" fill="#1E293B" stroke="#475569" strokeWidth="1.2" />
            <circle cx="162" cy="265" r="3" fill={stage === 'done_equivalence' ? '#10B981' : '#64748B'} />
            <text x="199" y="269" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontWeight="700">
              Erlenmeyer
            </text>
          </svg>
        </div>

        {/* Barre de progression réelle du geste de mélange */}
        {stage === 'mix_flask' && (
          <div className="w-full max-w-[440px] space-y-1">
            <div className="flex items-center justify-between text-xs font-bold text-emerald-700 dark:text-emerald-300">
              <span>Homogénéisation du mélange</span>
              <span>{Math.round(mixPercent)} %</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-150"
                style={{ width: `${mixPercent}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
