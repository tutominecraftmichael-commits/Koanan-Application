import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { AnimatedAvatar } from '../avatar/AnimatedAvatar';
import { KonanMascot } from '../../components/common/KonanMascot';
import type { AvatarConfig } from '../../lib/avatar/avatarCatalog';
import { playVictoryDrums } from '../../lib/sound/konanDrums';

/**
 * Danse de la victoire de fin de leçon (2026-12-01, idée du fondateur, inspirée de Duolingo mais style KONAN) :
 * l'avatar de l'élève (son vrai skin) danse avec KONAN, le cube.
 * Deux chorégraphies :
 *  - 'victoire' (score ≥ 80 % ou aucune erreur) : sauts en alternance, « tchek » au milieu (étincelle),
 *    saut final ensemble + confettis ;
 *  - 'groove' (les autres séances : bravo quand même) : balancement côte à côte en rythme, petites notes,
 *    puis un saut ensemble.
 * L'avatar est un buste (sans bras) et KONAN n'a ni bras ni jambes (charte) : la danse passe par le
 * mouvement des corps — sauts, balancements, écrasement à l'atterrissage, penchés l'un vers l'autre.
 */
export type DanceKind = 'victoire' | 'groove';

interface Props {
  kind: DanceKind;
  avatarConfig?: AvatarConfig | null;
  avatarSeed?: string;
}

export const VictoryDance: React.FC<Props> = ({ kind, avatarConfig, avatarSeed = 'konan' }) => {
  useEffect(() => {
    try { playVictoryDrums(kind); } catch { /* sons coupés ou indisponibles */ }
    if (kind === 'victoire') {
      const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (!reduce) {
        // Confettis au moment du « tchek » (0,9 s), aux couleurs KONAN
        const t = window.setTimeout(() => {
          try { confetti({ particleCount: 90, spread: 75, startVelocity: 38, origin: { y: 0.32 }, colors: ['#38BDF8', '#F5C451', '#0284C7', '#FFFFFF'] }); } catch { /* rien */ }
        }, 900);
        return () => window.clearTimeout(t);
      }
    }
    return undefined;
  }, [kind]);

  return (
    <div className={`konan-dance konan-dance--${kind}`} role="img" aria-label="Ton avatar fait la danse de la victoire avec KONAN">
      <div className="konan-dance-stage">
        {/* Étincelle du « tchek » (victoire) ou petites notes (groove) entre les deux danseurs */}
        {kind === 'victoire' ? (
          <span className="konan-dance-spark" aria-hidden="true">✦</span>
        ) : (
          <span className="konan-dance-notes" aria-hidden="true"><span>♪</span><span>♫</span><span>♪</span></span>
        )}
        <div className="konan-dancer konan-dancer--me">
          <div className="konan-dancer-body">
            <AnimatedAvatar config={avatarConfig} seed={avatarSeed} size={104} alt="Ton avatar" />
          </div>
          <span className="konan-dancer-shadow" />
        </div>
        <div className="konan-dancer konan-dancer--konan">
          <div className="konan-dancer-body">
            <KonanMascot pose="done" size={104} />
          </div>
          <span className="konan-dancer-shadow" />
        </div>
      </div>
    </div>
  );
};

export default VictoryDance;
