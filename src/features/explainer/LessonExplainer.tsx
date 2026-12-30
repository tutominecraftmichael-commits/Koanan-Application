/**
 * L'explication animée d'une mini-leçon, ouverte par la leçon (chargée à la demande, voir registry.ts).
 * Elle démarre seule, en plein écran : l'appui sur « Lire » autorise le plein écran et le son.
 * L'explication EST la mini-leçon (fondateur, 2026-12-23 : ses questions sont posées pendant l'animation, on
 * n'en repose pas après) : à la fin, la leçon reçoit le score et valide la mini-leçon. Pas de croix pour sauter.
 */
import { useEffect, useState } from 'react';
import { ExplainerPlayer, type ExplainerCalcSubject, type ExplainerResult } from './ExplainerPlayer';
import { hasVoice, loadExplainer } from './registry';
import type { ExplainerDef } from './types';

export default function LessonExplainer({
  pointId,
  onFinish,
  calculator,
}: {
  pointId: string;
  onFinish: (result: ExplainerResult | null) => void;
  /** Matière de la leçon : la calculatrice suit la même règle que dans la mini-leçon. */
  calculator?: ExplainerCalcSubject;
}) {
  const [def, setDef] = useState<ExplainerDef<unknown> | null>(null);

  useEffect(() => {
    let alive = true;
    const p = loadExplainer(pointId);
    if (!p) {
      onFinish(null);
      return;
    }
    p.then((d) => alive && setDef(d)).catch(() => alive && onFinish(null));
    return () => {
      alive = false;
    };
    // onFinish change à chaque rendu de la leçon : seul l'id compte
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pointId]);

  if (!def) {
    return (
      <div className="keep-dark fixed inset-0 z-[80] flex items-center justify-center bg-[#050B1A]">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-400/30 border-t-blue-400" aria-label="Chargement de l’explication" />
      </div>
    );
  }
  return <ExplainerPlayer def={def} voice={hasVoice(pointId)} autoStart onDone={onFinish} calculator={calculator} />;
}
