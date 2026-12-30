import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import koneSeriousImg from '../../assets/kone-calculator-serious.webp';
import { calcSound } from './soundEngine';

export interface CalculatorBootIntroProps {
  muted: boolean;
  imgFailed: boolean;
  fallbackMascot: React.ReactNode;
  onImgError: () => void;
  onToggleSound: () => void;
  onCloseDrawer: () => void;
  /** Appelé à la fin de l'intro (~2,65 s) ou immédiatement si l'élève touche l'écran pour passer. */
  onComplete: () => void;
  /** Appelé au début du fondu sortant (~2,35 s) pour révéler doucement le clavier en dessous. */
  onStartExit?: () => void;
}

/**
 * Séquence d'ouverture technologique UNIQUE (~2,65 s, lisible et posée) fidèle à la maquette KONAN :
 * - Médaillon circulaire double anneau bleu-cyan avec traces de circuits horizontales et Koné sérieux 100 % IMMOBILE.
 * - « Ouverture de la calculatrice » / « Chargement ».
 * - 3 points LED émeraude qui s'allument posément tour à tour (550 ms → 1150 ms → 1750 ms, maintien jusqu'à 2380 ms),
 *   le point actif étant entouré de son anneau concentrique vert lumineux comme sur la maquette.
 * - Jouée UNE SEULE FOIS (konan_calc_intro_seen_v2 enregistré dès 0 ms).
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
    // 0 ms : doux whoosh d'ouverture du tiroir
    calcSound.bootWhoosh();

    if (reducedMotion) {
      const tExit = window.setTimeout(() => {
        setExiting(true);
        onStartExit?.();
      }, 650);
      const tDone = window.setTimeout(() => {
        onComplete();
      }, 900);
      return () => {
        window.clearTimeout(tExit);
        window.clearTimeout(tDone);
      };
    }

    // Chronologie posée et lisible (~2,65 s au total) :
    // laisse le tiroir finir son entrée (380 ms), puis allume les 3 LED émeraude toutes les 600 ms,
    // puis maintient les 3 points allumés ~630 ms avant le fondu doux vers le clavier.
    const t1 = window.setTimeout(() => {
      setLitCount(1);
      calcSound.bootPim(1);
    }, 550);

    const t2 = window.setTimeout(() => {
      setLitCount(2);
      calcSound.bootPim(2);
    }, 1150);

    const t3 = window.setTimeout(() => {
      setLitCount(3);
      calcSound.bootPim(3);
    }, 1750);

    const tExit = window.setTimeout(() => {
      setExiting(true);
      onStartExit?.();
    }, 2380);

    const tDone = window.setTimeout(() => {
      onComplete();
    }, 2680);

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
        paddingTop: 'max(0.85rem, env(safe-area-inset-top, 0px))',
        paddingBottom: 'max(0.85rem, env(safe-area-inset-bottom, 0px))',
      }}
      className={`absolute inset-0 z-40 rounded-r-3xl bg-gradient-to-b from-[#080F22] via-[#0A1329] to-[#070D1C] flex flex-col justify-between px-4 sm:px-5 cursor-pointer select-none overflow-hidden transition-opacity duration-300 ease-out ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Décor technologique fidèle à la maquette : halo radial + pistes de circuits horizontales gauche/droite */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 680"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 w-full h-full"
      >
        <defs>
          <radialGradient id="konanBootAmbient" cx="50%" cy="44%" r="48%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.20" />
            <stop offset="48%" stopColor="#1D4ED8" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#070D1C" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="360" height="680" fill="url(#konanBootAmbient)" />

        {/* Pistes de circuit côté GAUCHE convergeant vers le médaillon central (y ≈ 296) */}
        <g stroke="#38BDF8" fill="none">
          <path d="M0 248 H44 L64 268 H82" strokeOpacity="0.22" strokeWidth="1" />
          <path d="M0 278 H36 L52 290 H76" strokeOpacity="0.30" strokeWidth="1.1" />
          <path d="M0 304 H74" strokeOpacity="0.34" strokeWidth="1.2" />
          <path d="M0 330 H42 L58 316 H78" strokeOpacity="0.24" strokeWidth="1" />
          <path d="M0 356 H30 L52 336 H84" strokeOpacity="0.18" strokeWidth="1" />
        </g>
        {/* Petits points lumineux & micro-blocs data à gauche */}
        <g fill="#38BDF8">
          <circle cx="44" cy="248" r="1.8" fillOpacity="0.55" />
          <circle cx="68" cy="304" r="2.2" fillOpacity="0.75" />
          <circle cx="42" cy="330" r="1.8" fillOpacity="0.45" />
          {/* Carrés data (▪ ▪ ▪ ▪) comme sur la maquette */}
          <rect x="18" y="232" width="3.5" height="3.5" rx="0.6" fillOpacity="0.25" />
          <rect x="25" y="232" width="3.5" height="3.5" rx="0.6" fillOpacity="0.25" />
          <rect x="32" y="232" width="3.5" height="3.5" rx="0.6" fillOpacity="0.25" />
          <rect x="39" y="232" width="3.5" height="3.5" rx="0.6" fillOpacity="0.25" />
          <rect x="8" y="294" width="3" height="3" rx="0.5" fillOpacity="0.22" />
          <rect x="14" y="294" width="3" height="3" rx="0.5" fillOpacity="0.22" />
          <rect x="20" y="294" width="3" height="3" rx="0.5" fillOpacity="0.22" />
        </g>

        {/* Pistes de circuit côté DROIT convergeant vers le médaillon central */}
        <g stroke="#38BDF8" fill="none">
          <path d="M360 246 H314 L294 266 H278" strokeOpacity="0.22" strokeWidth="1" />
          <path d="M360 278 H322 L306 290 H284" strokeOpacity="0.30" strokeWidth="1.1" />
          <path d="M360 304 H286" strokeOpacity="0.34" strokeWidth="1.2" />
          <path d="M360 330 H316 L300 316 H282" strokeOpacity="0.24" strokeWidth="1" />
          <path d="M360 358 H326 L304 338 H276" strokeOpacity="0.18" strokeWidth="1" />
        </g>
        {/* Petits points lumineux & micro-blocs data à droite */}
        <g fill="#38BDF8">
          <circle cx="314" cy="246" r="1.8" fillOpacity="0.55" />
          <circle cx="292" cy="304" r="2.2" fillOpacity="0.75" />
          <circle cx="300" cy="316" r="1.8" fillOpacity="0.5" />
          <rect x="268" y="366" width="3.5" height="3.5" rx="0.6" fillOpacity="0.26" />
          <rect x="275" y="366" width="3.5" height="3.5" rx="0.6" fillOpacity="0.26" />
          <rect x="282" y="366" width="3.5" height="3.5" rx="0.6" fillOpacity="0.26" />
          <rect x="289" y="366" width="3.5" height="3.5" rx="0.6" fillOpacity="0.26" />
        </g>
      </svg>

      {/* En-tête épuré fidèle à la maquette : point rouge corail à gauche, haut-parleur pur à droite */}
      <div className="relative z-10 flex items-center justify-between pt-1">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onCloseDrawer();
          }}
          aria-label="Fermer la calculatrice"
          className="p-2 -ml-1.5 rounded-full flex items-center justify-center cursor-pointer group"
        >
          <span className="w-3.5 h-3.5 rounded-full bg-[#F87171] group-hover:bg-[#EF4444] shadow-[0_0_10px_rgba(248,113,113,0.55)] block" />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSound();
          }}
          aria-label={muted ? 'Activer le son' : 'Couper le son'}
          className="p-2 -mr-1.5 rounded-full text-slate-300 hover:text-white transition-colors cursor-pointer"
        >
          {muted ? <VolumeX className="w-[18px] h-[18px] text-slate-500" /> : <Volume2 className="w-[18px] h-[18px]" />}
        </button>
      </div>

      {/* Bloc central : grand médaillon double-anneau + Koné sérieux IMMOBILE + Textes + 3 LED vertes */}
      <div className="relative z-10 flex flex-col items-center text-center my-auto px-3 -mt-4">
        {/* Médaillon technologique double cercle concentrique */}
        <div className="relative w-[204px] h-[204px] sm:w-[216px] sm:h-[216px] flex items-center justify-center">
          {/* Cercle extérieur fin bleu-cyan avec halo */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-[#38BDF8]/25 bg-[#0A162F]/35 shadow-[0_0_45px_rgba(56,189,248,0.16)]"
          />
          {/* Anneau intermédiaire lumineux */}
          <div
            aria-hidden="true"
            className="absolute inset-3.5 rounded-full border-[1.5px] border-[#38BDF8]/45 bg-gradient-to-b from-[#081226]/95 to-[#050B18]/95 shadow-[inset_0_0_30px_rgba(56,189,248,0.16),0_0_18px_rgba(37,99,235,0.2)]"
          />

          {/* Koné sérieux 100 % IMMOBILE au cœur du médaillon */}
          <div className="relative z-10 w-[124px] h-[124px] sm:w-[132px] sm:h-[132px] flex items-center justify-center pointer-events-none select-none">
            {imgFailed ? (
              <div className="scale-[2.2]">{fallbackMascot}</div>
            ) : (
              <img
                src={koneSeriousImg}
                alt="Koné concentré"
                draggable={false}
                onError={onImgError}
                className="w-full h-full object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.55)]"
              />
            )}
          </div>
        </div>

        {/* Titre et sous-titre fidèles à la maquette */}
        <h3 className="mt-7 text-[18px] sm:text-[19px] font-bold tracking-tight text-white">
          Ouverture de la calculatrice
        </h3>
        <p className="mt-1.5 text-[13.5px] font-normal text-slate-400">
          Chargement
        </p>

        {/* 3 points LED alignés : vert émeraude, avec anneau concentrique autour du point actif (et du 3e à la fin) */}
        <div className="mt-5 flex items-center justify-center gap-4" aria-hidden="true">
          {[1, 2, 3].map((step) => {
            const isLit = litCount >= step;
            const hasActiveRing = litCount === step;
            return (
              <span key={step} className="relative w-8 h-8 flex items-center justify-center">
                {/* Anneau concentrique vert émeraude autour du point qui vient de s'allumer (exactement comme la photo) */}
                <span
                  className={`absolute inset-0 rounded-full border-[1.5px] border-[#34D399]/65 bg-[#10B981]/12 shadow-[0_0_16px_rgba(16,185,129,0.35)] konan-calc-led-halo ${
                    hasActiveRing ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
                  }`}
                />
                {/* Point LED central */}
                <span
                  className={`relative block w-3.5 h-3.5 rounded-full konan-calc-led-dot ${
                    hasActiveRing
                      ? 'bg-[#34D399] shadow-[0_0_14px_#34D399] scale-105 opacity-100'
                      : isLit
                        ? 'bg-[#10B981] shadow-[0_0_10px_rgba(16,185,129,0.5)] scale-100 opacity-95'
                        : 'bg-slate-800/90 border border-slate-700/60 scale-95 opacity-55'
                  }`}
                />
              </span>
            );
          })}
        </div>
      </div>

      {/* Espace bas épuré (aucun texte superflu, fidèle à la photo) */}
      <div className="h-4" aria-hidden="true" />
    </div>
  );
};
