/**
 * Éléments communs de la mini-leçon, design « aube » (lot 2, fondateur 2026-12-14) :
 * barre d'avancement épaisse, petite icône « plein écran » dans l'en-tête (avant : un bouton flottant
 * qui cachait le bouton « Continuer »), et la flamme bleue de fin de leçon.
 */
import React, { useEffect, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { enterSessionFullscreen, isFullscreenSupported, isInFullscreen } from '../../lib/fullscreen';
import { CANDLE_EVENT, getCandleSnapshot, type CandleSnapshot } from '../../lib/candle';
import { CandleIcon } from '../v2/CandleIcon';
import { KonanMascot, type KonanMascotPose } from '../../components/common/KonanMascot';
import { buzz } from './lessonFxHooks';
import type { MascotReaction } from '../../lib/mascotMotion';
import { soundFX } from '../../lib/audioEffects';
import { deLabel } from '../../lib/frenchText';

/**
 * KONAN parle (fondateur 2026-12-14 : « c'est lui qui explique les leçons ») : le personnage à gauche,
 * sa phrase dans une bulle dont la pointe va vers lui. La pose change selon le moment (explique, réfléchit, bien joué…).
 */
export const KonanSays: React.FC<{
  pose: KonanMascotPose; size?: number; children: React.ReactNode; className?: string;
  /** Réaction de KONAN (saut, fête, mine penchée), rejouée à chaque changement de `reactKey`. */
  react?: MascotReaction | null; reactKey?: number | string;
  /** Petit mot d'encouragement au-dessus de KONAN (« Déjà la moitié ! »). */
  cheer?: string | null;
}> = ({ pose, size = 78, children, className = '', react = null, reactKey, cheer = null }) => (
  <div className={`relative flex items-end gap-2 ${className}`}>
    {cheer && (
      <span key={cheer} className="k-pop absolute -top-3 left-0 z-[3] rounded-full bg-amber-400 px-2.5 py-1 font-display text-[12.5px] font-black text-amber-950 shadow-[0_3px_0_#D97706]">
        {cheer}
      </span>
    )}
    <span className="shrink-0 -mb-1">
      <KonanMascot pose={pose} size={size} react={react} reactKey={reactKey} />
    </span>
    <div className="relative mb-3 min-w-0 flex-1 rounded-2xl border-2 border-slate-200 bg-white px-4 py-3 flat:mb-1 flat:px-3 flat:py-2 shadow-[0_4px_14px_rgba(37,99,235,0.08)] dark:border-white/10 dark:bg-slate-900">
      <span
        aria-hidden="true"
        className="absolute -left-[9px] bottom-4 h-4 w-4 rotate-45 border-b-2 border-l-2 border-slate-200 bg-white dark:border-white/10 dark:bg-slate-900"
      />
      <div className="relative">{children}</div>
    </div>
  </div>
);

/** Séance sortie du plein écran : petite icône pour y revenir (dans l'en-tête, jamais sur un bouton). */
export const FullscreenReturnIcon: React.FC = () => {
  const [inFs, setInFs] = useState(() => isInFullscreen());
  useEffect(() => {
    const onChange = () => setInFs(isInFullscreen());
    document.addEventListener('fullscreenchange', onChange);
    document.addEventListener('webkitfullscreenchange', onChange as EventListener);
    return () => {
      document.removeEventListener('fullscreenchange', onChange);
      document.removeEventListener('webkitfullscreenchange', onChange as EventListener);
    };
  }, []);
  if (inFs || !isFullscreenSupported()) return null;
  return (
    <button
      type="button"
      onClick={enterSessionFullscreen}
      aria-label="Revenir en plein écran"
      title="Plein écran"
      className="shrink-0 flex h-9 w-9 items-center justify-center rounded-full text-slate-500 hover:bg-slate-200/70 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
    >
      <Maximize2 className="h-[18px] w-[18px]" />
    </button>
  );
};

function useCandle(uid: string): CandleSnapshot {
  const [snap, setSnap] = useState<CandleSnapshot>(() => getCandleSnapshot(uid));
  useEffect(() => {
    const update = () => setSnap(getCandleSnapshot(uid));
    update();
    window.addEventListener(CANDLE_EVENT, update);
    return () => window.removeEventListener(CANDLE_EVENT, update);
  }, [uid]);
  return snap;
}

/**
 * Fin de mini-leçon, le moment « film » : la bougie bleue au centre, son halo qui s'allume puis respire,
 * et la série du jour. Seulement transform et opacity (fluide sur les petits téléphones).
 */
/**
 * `igniteAfterMs` (fondateur 2026-12-25 : « la bougie doit s'allumer d'abord ») : la bougie arrive éteinte,
 * puis s'allume à ce moment-là avec un éclat de lumière, et le téléphone vibre.
 */
export const LessonFlame: React.FC<{ uid: string; igniteAfterMs?: number }> = ({ uid, igniteAfterMs }) => {
  const candle = useCandle(uid);
  const level = candle.level > 0 ? candle.level : 1;
  const [lit, setLit] = useState(!igniteAfterMs);
  useEffect(() => {
    if (!igniteAfterMs) return;
    const t = window.setTimeout(() => {
      setLit(true);
      buzz([70, 40, 160]);
      // Petite fanfare quand la bougie s'allume (fondateur 2026-12-26 : « une vraie mini-fanfare à la fin »)
      try { soundFX.playLessonFanfare(); } catch { /* le son ne bloque jamais la fin */ }
    }, igniteAfterMs);
    return () => window.clearTimeout(t);
  }, [igniteAfterMs]);
  return (
    <div className="relative mx-auto flex h-[150px] w-[150px] items-center justify-center" aria-hidden="true">
      {lit && <span className="k-flame-halo absolute inset-0 rounded-full" />}
      {lit && <span className="k-flame-ring absolute inset-3 rounded-full border-2 border-sky-300/60 dark:border-sky-300/40" />}
      {lit && igniteAfterMs ? <span className="kfx-ignite pointer-events-none absolute inset-4 z-[2] rounded-full" /> : null}
      <span className="k-flame-pop relative">
        <CandleIcon level={lit ? level : 0} size={92} />
      </span>
    </div>
  );
};

// Astuces vraies et courtes, montrées pendant le chargement d'une leçon
const LOADING_TIPS = [
  'Une mini-leçon par jour suffit pour garder ta bougie allumée.',
  'Répondre de mémoire, sans regarder la fiche, aide à mieux retenir.',
  '3 bonnes réponses d’affilée : COMBO ! Ta barre devient dorée.',
  'Tes erreurs reviennent à la fin : c’est ta deuxième chance.',
  'Revoir une leçon quelques jours plus tard, c’est le secret pour ne pas oublier.',
  'Juste du premier coup, c’est ce qui rapporte le plus d’XP : prends le temps de lire la question.',
];

/**
 * Chargement d'une leçon (fondateur 2026-12-26 : avant, une phrase seule sur un écran vide,
 * « Chargement du programme officiel de Assurance… »). KONAN réfléchit, trois points sautent, une astuce.
 */
export const LessonLoading: React.FC<{ label?: string }> = ({ label = '' }) => {
  const [tip] = useState(() => LOADING_TIPS[Math.floor(Math.random() * LOADING_TIPS.length)]);
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-sm flex-col items-center justify-center px-4 py-10 text-center" role="status" aria-live="polite">
      <KonanMascot pose="notes" size={112} still />
      <p className="mt-4 font-display text-[19px] font-black text-slate-900 dark:text-white">
        Je prépare ta leçon{label ? ' ' : ''}{label && <span className="whitespace-nowrap">{deLabel(label)}</span>}
      </p>
      <span className="mt-3 flex items-center gap-1.5" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span key={i} className="k-dot h-2.5 w-2.5 rounded-full bg-blue-500" style={{ animationDelay: `${i * 0.16}s` }} />
        ))}
      </span>
      <p className="mt-5 rounded-2xl border-2 border-amber-200 bg-amber-50 px-4 py-3 text-[14px] font-semibold leading-snug text-amber-900 dark:border-amber-400/25 dark:bg-amber-400/10 dark:text-amber-100">
        <span className="mr-1 font-black uppercase tracking-wide text-[11.5px] text-amber-700 dark:text-amber-300">Astuce</span> {tip}
      </p>
    </div>
  );
};

/** « 3 jours d'affilée » sous la flamme (rien si la série est vide). */
export const LessonStreakLine: React.FC<{ uid: string }> = ({ uid }) => {
  const candle = useCandle(uid);
  if (!candle.litToday) return null;
  return (
    <p className="text-center text-[14px] font-bold text-blue-700 dark:text-blue-300">
      Bougie allumée{candle.streak > 1 ? ` · ${candle.streak} jours d’affilée` : ' aujourd’hui'}
    </p>
  );
};
