import React from 'react';
import { Play } from 'lucide-react';
import { KonanPlush } from '../../components/common/KonanPlush';
import type { KoneNudge } from '../../lib/koneNudge';

interface Props {
  nudge: KoneNudge;
  color: string;
  onLaunch: () => void;
  onLater: () => void;
}

/** Lot F : KONÉ apparaît dans une bulle taquine quand une matière est délaissée. */
export const KoneNudgeBubble: React.FC<Props> = ({ nudge, color, onLaunch, onLater }) => (
  <section
    className="konan-kone-nudge mb-4 rounded-2xl border border-amber-200 bg-amber-50 p-3.5 dark:border-amber-400/30 dark:bg-amber-400/10"
    aria-live="polite"
  >
    <div className="flex items-start gap-3">
      <div className="shrink-0">
        <KonanPlush variant="bust" size={58} waves enter preload="idle" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-amber-700 dark:text-amber-300">KONÉ</p>
        <p className="mt-0.5 text-[14px] font-semibold leading-snug text-slate-800 dark:text-slate-100">{nudge.message}</p>
      </div>
    </div>
    <div className="mt-3 flex gap-2">
      <button
        type="button"
        onClick={onLaunch}
        className="flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-[13px] font-extrabold text-white active:translate-y-px cursor-pointer"
        style={{ backgroundColor: color }}
      >
        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
        <span className="truncate">Lancer 1 mini-leçon de {nudge.laggardTitle}</span>
      </button>
      <button
        type="button"
        onClick={onLater}
        className="shrink-0 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[13px] font-bold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 cursor-pointer"
      >
        Plus tard
      </button>
    </div>
  </section>
);
