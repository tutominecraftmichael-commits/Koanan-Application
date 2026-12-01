import React, { useEffect, useRef, useState } from 'react';
import { Play, Zap } from 'lucide-react';
import { lessonXp } from '../../lib/gamification/gamification';
import { playReadyHit, startTamTam, stopTamTam } from '../../lib/sound/konanDrums';
import { subjectSymbols } from './subjectEffects';

/**
 * Lancement d'une séance en deux temps (2026-12-01, idée du fondateur, style KONAN) :
 *  1. « Commencer » : gros bouton en relief (sans XP, choix du fondateur) ;
 *  2. le bouton « Prêt ! » apparaît : deux barres de lumière le traversent, des symboles de la matière flottent
 *     au-dessus (à la place des étoiles), un tam-tam doux joue ; au toucher, il s'enfonce tout de suite,
 *     « Gbannnhh », la séance démarre en plein écran.
 * « Jusqu'à » : chaque erreur de la séance retire 1 XP (on ne promet jamais plus que ce que l'élève peut gagner).
 */
interface Props {
  durationMinutes: number;
  /** Nom de la matière (ou titre de la séance) : choisit les symboles qui flottent */
  subject?: string;
  /** Séance ratée reprise le soir : bouton doré « Rattraper » */
  rescheduled?: boolean;
  /** 'lg' : carte de l'accueil ; 'md' : liste du planning */
  size?: 'lg' | 'md';
  onStart: () => void;
}

export const StartSessionButton: React.FC<Props> = ({ durationMinutes, subject, rescheduled = false, size = 'lg', onStart }) => {
  const [ready, setReady] = useState(false);
  const launching = useRef(false);
  const xp = lessonXp(durationMinutes);
  const symbols = subjectSymbols(subject);
  const big = size === 'lg';

  // Musique coupée dès que le bouton disparaît (séance lancée, autre écran…)
  useEffect(() => () => stopTamTam(), []);

  // Plus de « Pas maintenant » (choix du fondateur, 2026-12-01) : sans toucher pendant 25 s, la musique s'arrête
  // et le bouton redevient « Commencer » tout seul.
  useEffect(() => {
    if (!ready) return;
    const t = window.setTimeout(() => {
      if (launching.current) return;
      stopTamTam();
      setReady(false);
    }, 25_000);
    return () => window.clearTimeout(t);
  }, [ready]);

  const open = () => {
    setReady(true);
    startTamTam();
  };
  const go = () => {
    if (launching.current) return;
    launching.current = true;
    playReadyHit();
    // Le plein écran est demandé par l'appli à l'ouverture de la séance (App.tsx), juste après ce toucher
    window.setTimeout(() => {
      launching.current = false;
      setReady(false);
      onStart();
    }, 230);
  };

  if (!ready) {
    return (
      <button
        type="button"
        onClick={open}
        className={`konan-start-btn ${rescheduled ? 'konan-start-btn--gold' : ''} ${big ? 'h-[58px] text-[16px]' : 'h-12 text-[14px]'} w-full`}
      >
        <Play className={`${big ? 'w-[18px] h-[18px]' : 'w-4 h-4'} fill-current shrink-0`} />
        {/* Pas d'XP ici (choix du fondateur, 2026-12-01) : les XP s'affichent seulement sur « PRÊT ! » */}
        <span className="font-black">{rescheduled ? 'Rattraper' : 'Commencer'}</span>
      </button>
    );
  }

  return (
    <div className="konan-ready-wrap" role="group" aria-label="Lancer la séance">
      {/* Symboles de la matière qui flottent au-dessus du bouton (décoratifs) */}
      <div className="konan-ready-symbols" aria-hidden="true">
        {symbols.map((s, i) => (
          <span key={`${s}-${i}`} className="konan-ready-symbol" style={{ left: `${10 + i * 19}%`, animationDelay: `${i * 0.45}s` }}>{s}</span>
        ))}
      </div>
      <button
        type="button"
        onClick={go}
        autoFocus
        className={`konan-ready-btn ${rescheduled ? 'konan-ready-btn--gold' : ''} ${big ? 'h-[64px] text-[20px]' : 'h-14 text-[17px]'} w-full`}
      >
        <span className="relative z-[1] tracking-wide">PRÊT !</span>
        <span className="relative z-[1] konan-start-xp konan-start-xp--light"><Zap className="w-4 h-4 fill-current" /> {xp} XP</span>
      </button>
    </div>
  );
};

export default StartSessionButton;
