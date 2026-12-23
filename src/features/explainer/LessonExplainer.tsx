/**
 * L'explication animée d'une mini-leçon, ouverte par la leçon (chargée à la demande, voir registry.ts).
 * Elle démarre seule, en plein écran : l'appui sur « Commencer la leçon » autorise le plein écran et le son.
 * À la fin, on passe aux questions de la leçon (pas de croix pour sauter l'explication, fondateur 2026-12-23).
 */
import { useEffect, useState } from 'react';
import { ExplainerPlayer } from './ExplainerPlayer';
import { loadExplainer } from './registry';
import type { ExplainerDef } from './types';

export default function LessonExplainer({ pointId, onFinish }: { pointId: string; onFinish: (completed: boolean) => void }) {
  const [def, setDef] = useState<ExplainerDef<unknown> | null>(null);

  useEffect(() => {
    let alive = true;
    const p = loadExplainer(pointId);
    if (!p) {
      onFinish(false);
      return;
    }
    p.then((d) => alive && setDef(d)).catch(() => alive && onFinish(false));
    return () => {
      alive = false;
    };
    // onFinish change à chaque rendu de la leçon : seul l'id compte
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pointId]);

  if (!def) {
    return (
      <div className="keep-dark fixed inset-0 z-[80] flex items-center justify-center bg-[#050B1A]">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-sky-400/30 border-t-sky-400" aria-label="Chargement de l’explication" />
      </div>
    );
  }
  return <ExplainerPlayer def={def} autoStart onDone={() => onFinish(true)} />;
}
