/**
 * Affiche d'un cours animé, avant de le lancer : la première image de l'animation, avec le bouton de lecture au
 * milieu, comme une vidéo. Toucher l'affiche lance la leçon. Le dessin est chargé à la demande (et la leçon
 * s'ouvre ensuite sans attendre) ; sans réseau, l'affiche reste un fond bleu nuit avec le bouton.
 */
import { useEffect, useState } from 'react';
import { loadExplainer } from './registry';
import type { ExplainerDef } from './types';
import { PlayTriangle } from './PlayButton';

const noop = () => {};

export function VideoPoster({ pointId, onPlay, className = '' }: { pointId: string; onPlay: () => void; className?: string }) {
  const [loaded, setLoaded] = useState<{ pointId: string; def: ExplainerDef<unknown> } | null>(null);

  useEffect(() => {
    let alive = true;
    loadExplainer(pointId)
      ?.then((def) => alive && setLoaded({ pointId, def }))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [pointId]);

  const def = loaded?.pointId === pointId ? loaded.def : null;
  const first = def ? Math.max(0, def.scenes.findIndex((s) => !s.quiz)) : 0;

  return (
    <button
      type="button"
      onClick={onPlay}
      aria-label="Lire la leçon animée"
      className={`keep-dark group relative block aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-2xl bg-[#10284A] text-left shadow-[0_6px_20px_rgba(2,6,23,0.18)] ring-1 ring-slate-900/10 ${className}`}
    >
      {def && (
        <span className="pointer-events-none absolute inset-0 block" aria-hidden="true">
          <def.Stage state={def.scenes[first].state} sceneIndex={first} interactive={false} onInteractiveDone={noop} still fill controlsHost={null} />
        </span>
      )}
      <span className="absolute inset-0 bg-slate-950/25 transition-colors group-hover:bg-slate-950/15" />
      <span className="absolute inset-0 flex items-center justify-center">
        {/* Rond bleu de l'appli (fondateur 2026-12-30 : ni rouge, ni rectangle, ni badge « Vidéo ») */}
        <span className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[#2563EB] text-white shadow-[0_8px_24px_rgba(2,6,23,0.45)] ring-[3px] ring-white/90 transition-transform group-active:scale-95" aria-hidden="true">
          <PlayTriangle size={34} />
        </span>
      </span>
    </button>
  );
}
