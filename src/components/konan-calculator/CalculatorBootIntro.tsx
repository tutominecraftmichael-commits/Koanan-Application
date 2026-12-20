import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import koneSeriousImg from '../../assets/kone-calculator-serious.png';
import { calcSound } from './soundEngine';

export interface CalculatorBootIntroProps {
  muted: boolean;
  imgFailed: boolean;
  fallbackMascot: React.ReactNode;
  onImgError: () => void;
  onToggleSound: () => void;
  onCloseDrawer: () => void;
  /** Appelé à la fin de l'intro (~850 ms) ou immédiatement si l'élève touche l'écran pour passer. */
  onComplete: () => void;
  /** Appelé vers 720 ms pour amorcer en fondu la légère montée du clavier sous l'intro. */
  onStartExit?: () => void;
}

/**
 * Séquence d'ouverture technologique UNIQUE (~850 ms max) de la Calculatrice KONAN.
 * - Koné sérieux (lunettes + tablette) reste 100 % IMMOBILE au centre.
 * - 3 points LED s'allument tour à tour en vert émeraude (#10B981 / #34D399) à 150 ms, 330 ms et 510 ms
 *   synchronisés avec Do5 → Mi5 → Sol5 (Web Audio API hors-ligne).
 * - Un tap n'importe où passe immédiatement au clavier.
 */
export const CalculatorBootIntro: React.FC<CalculatorBootIntroProps> = ({
  muted,
  imgFailed,
  fallbackMascot,
  onImgError,
  onToggleSound,
  onCloseDrawer,
  onComplete,
  onStartExit,
}) => {
  const reducedMotion =
    typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

  const [litCount, setLitCount] = useState<number>(() => (reducedMotion ? 3 : 0));
  const [exiting, setExiting] = useState<boolean>(false);

  useEffect(() => {
    // 0 ms : léger whoosh d'entrée
    calcSound.bootWhoosh();

    if (reducedMotion) {
      const tExit = window.setTimeout(() => {
        setExiting(true);
        onStartExit?.();
      }, 180);
      const tDone = window.setTimeout(() => {
        onComplete();
      }, 280);
      return () => {
        window.clearTimeout(tExit);
        window.clearTimeout(tDone);
      };
    }

    // Chronologie exacte : 150 ms (pim 1) -> 330 ms (pim 2) -> 510 ms (pim 3) -> 720 ms (fondu) -> 850 ms (fin)
    const t1 = window.setTimeout(() => {
      setLitCount(1);
      calcSound.bootPim(1);
    }, 150);

    const t2 = window.setTimeout(() => {
      setLitCount(2);
      calcSound.bootPim(2);
    }, 330);

    const t3 = window.setTimeout(() => {
      setLitCount(3);
      calcSound.bootPim(3);
    }, 510);

    const tExit = window.setTimeout(() => {
      setExiting(true);
      onStartExit?.();
    }, 720);

    const tDone = window.setTimeout(() => {
      onComplete();
    }, 850);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(tExit);
      window.clearTimeout(tDone);
    };
    // Exécuté une seule fois au montage de l'intro unique
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      onClick={onComplete}
      role="status"
      aria-live="polite"
      aria-label="Ouverture de la calculatrice, chargement"
      style={{
        paddingTop: 'max(0.65rem, env(safe-area-inset-top, 0px))',
        paddingBottom: 'max(0.65rem, env(safe-area-inset-bottom, 0px))',
      }}
      className={`absolute inset-0 z-40 rounded-r-3xl bg-gradient-to-b from-[#0A1128] via-[#0C152E] to-[#0F172A] flex flex-col justify-between px-3 sm:px-4 cursor-pointer select-none overflow-hidden transition-opacity duration-150 ease-out ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Fines lignes technologiques discrètes en arrière-plan */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 640"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.16]"
      >
        <defs>
          <radialGradient id="konanBootGlow" cx="50%" cy="46%" r="44%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#2563EB" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#0A1128" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="360" height="640" fill="url(#konanBootGlow)" />
        {/* Anneaux concentriques fins autour du centre */}
        <circle cx="180" cy="285" r="72" fill="none" stroke="#38BDF8" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="180" cy="285" r="108" fill="none" stroke="#2563EB" strokeWidth="0.9" />
        <circle cx="180" cy="285" r="146" fill="none" stroke="#38BDF8" strokeWidth="0.6" strokeOpacity="0.55" />
        {/* Lignes de circuit technologiques subtiles */}
        <path d="M18 285 H92 L108 269 H124" fill="none" stroke="#38BDF8" strokeWidth="1" />
        <path d="M342 285 H268 L252 301 H236" fill="none" stroke="#38BDF8" strokeWidth="1" />
        <path d="M180 110 V162" fill="none" stroke="#2563EB" strokeWidth="1" strokeDasharray="3 5" />
        <path d="M180 408 V462" fill="none" stroke="#2563EB" strokeWidth="1" strokeDasharray="3 5" />
        <circle cx="124" cy="269" r="2.2" fill="#38BDF8" />
        <circle cx="236" cy="301" r="2.2" fill="#38BDF8" />
      </svg>

      {/* En-tête de l'intro : point rouge corail en haut à gauche + icône son en haut à droite */}
      <div className="relative z-10 flex items-center justify-between pt-0.5">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onCloseDrawer();
          }}
          aria-label="Fermer la calculatrice"
          className="group p-2 -ml-1.5 rounded-full flex items-center justify-center cursor-pointer"
        >
          <span className="w-3.5 h-3.5 rounded-full bg-[#F87171] group-hover:bg-[#EF4444] shadow-[0_0_10px_rgba(248,113,113,0.65)] ring-2 ring-[#EF4444]/30 block" />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSound();
          }}
          aria-label={muted ? 'Activer le son' : 'Couper le son'}
          className="p-1.5 rounded-xl bg-slate-800/75 hover:bg-slate-700/85 text-white/90 border border-slate-700/70 cursor-pointer"
        >
          {muted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4 text-white" />}
        </button>
      </div>

      {/* Bloc central : Koné sérieux STRICTEMENT IMMOBILE + Titre + 3 LED vert émeraude */}
      <div className="relative z-10 flex flex-col items-center text-center my-auto px-4 -mt-6">
        {/* Halo circulaire bleu-cyan discret derrière Koné (Koné lui-même ne bouge absolument pas) */}
        <div className="relative w-28 h-28 flex items-center justify-center mb-4">
          <div
            aria-hidden="true"
            className="absolute inset-1 rounded-full bg-gradient-to-tr from-[#2563EB]/25 via-[#38BDF8]/20 to-transparent border border-[#38BDF8]/35 shadow-[0_0_28px_rgba(56,189,248,0.25)]"
          />
          <div className="relative z-10 w-20 h-20 flex items-center justify-center pointer-events-none select-none">
            {imgFailed ? (
              <div className="scale-[1.75]">{fallbackMascot}</div>
            ) : (
              <img
                src={koneSeriousImg}
                alt="Koné concentré"
                draggable={false}
                onError={onImgError}
                className="w-full h-full object-contain"
              />
            )}
          </div>
        </div>

        <h3 className="text-[15px] sm:text-base font-extrabold tracking-tight text-white">
          Ouverture de la calculatrice
        </h3>
        <p className="mt-1 text-xs font-medium tracking-wide text-slate-400">
          Chargement
        </p>

        {/* 3 points LED alignés qui s'allument tour à tour en vert émeraude lumineux */}
        <div className="mt-5 flex items-center justify-center gap-3.5" aria-hidden="true">
          {[1, 2, 3].map((step) => {
            const lit = litCount >= step;
            return (
              <span key={step} className="relative w-3.5 h-3.5 flex items-center justify-center">
                {/* Anneau de halo émeraude */}
                <span
                  className={`absolute -inset-1.5 rounded-full border border-[#34D399]/60 bg-[#10B981]/20 konan-calc-led-halo ${
                    lit ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
                  }`}
                />
                {/* Cœur de la LED */}
                <span
                  className={`relative block w-2.5 h-2.5 rounded-full konan-calc-led-dot ${
                    lit
                      ? 'bg-[#34D399] shadow-[0_0_12px_#10B981,0_0_4px_#34D399] scale-110 opacity-100'
                      : 'bg-slate-700/80 scale-90 opacity-45'
                  }`}
                />
              </span>
            );
          })}
        </div>
      </div>

      {/* Indication discrète en bas */}
      <div className="relative z-10 pb-1 text-center">
        <span className="text-[10px] font-medium text-slate-500/80">Toucher pour passer</span>
      </div>
    </div>
  );
};
