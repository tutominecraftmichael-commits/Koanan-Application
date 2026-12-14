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

/**
 * KONAN parle (fondateur 2026-12-14 : « c'est lui qui explique les leçons ») : le personnage à gauche,
 * sa phrase dans une bulle dont la pointe va vers lui. La pose change selon le moment (explique, réfléchit, bien joué…).
 */
export const KonanSays: React.FC<{ pose: KonanMascotPose; size?: number; children: React.ReactNode; className?: string }> = ({ pose, size = 78, children, className = '' }) => (
  <div className={`flex items-end gap-2 ${className}`}>
    <span className="shrink-0 -mb-1">
      <KonanMascot pose={pose} size={size} />
    </span>
    <div className="relative mb-3 min-w-0 flex-1 rounded-2xl border-2 border-slate-200 bg-white px-4 py-3 shadow-[0_4px_14px_rgba(37,99,235,0.08)] dark:border-white/10 dark:bg-slate-900">
      <span
        aria-hidden="true"
        className="absolute -left-[9px] bottom-4 h-4 w-4 rotate-45 border-b-2 border-l-2 border-slate-200 bg-white dark:border-white/10 dark:bg-slate-900"
      />
      <div className="relative">{children}</div>
    </div>
  </div>
);

/** Barre d'avancement de la leçon : épaisse, arrondie, reflet clair, avance en douceur. */
export const LessonProgressBar: React.FC<{ done: number; total: number; tone?: 'blue' | 'orange' }> = ({ done, total, tone = 'blue' }) => {
  const pct = Math.min(100, Math.max(0, (done / Math.max(1, total)) * 100));
  const fill = tone === 'orange' ? '#F97316' : '#2563EB';
  return (
    <div
      className="relative h-3.5 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={done}
      aria-label="Avancement de la leçon"
    >
      <div
        className="absolute inset-y-0 left-0 rounded-full transition-[width] duration-500 ease-out"
        style={{ width: `${Math.max(pct, pct > 0 ? 6 : 0)}%`, background: fill }}
      >
        <span className="absolute left-2 right-2 top-[3px] h-[4px] rounded-full bg-white/35" />
      </div>
    </div>
  );
};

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
export const LessonFlame: React.FC<{ uid: string }> = ({ uid }) => {
  const candle = useCandle(uid);
  const level = candle.level > 0 ? candle.level : 1;
  return (
    <div className="relative mx-auto flex h-[150px] w-[150px] items-center justify-center" aria-hidden="true">
      <span className="k-flame-halo absolute inset-0 rounded-full" />
      <span className="k-flame-ring absolute inset-3 rounded-full border-2 border-sky-300/60 dark:border-sky-300/40" />
      <span className="k-flame-pop relative">
        <CandleIcon level={level} size={92} />
      </span>
    </div>
  );
};

/** « 3 jours d'affilée » sous la flamme (rien si la série est vide). */
export const LessonStreakLine: React.FC<{ uid: string }> = ({ uid }) => {
  const candle = useCandle(uid);
  if (!candle.litToday) return null;
  return (
    <p className="text-center text-[14px] font-bold text-sky-700 dark:text-sky-300">
      Bougie allumée{candle.streak > 1 ? ` · ${candle.streak} jours d’affilée` : ' aujourd’hui'}
    </p>
  );
};
