import React, { useEffect, useRef, useState } from 'react';
import { KonanPlush } from '../../components/common/KonanPlush';
import { CandleIcon } from '../v2/CandleIcon';
import type { CandleLevel } from '../../lib/candle';

const SIZE = 84;
const HINT_KEY = 'konan_plush_hint_day';

export interface TutorFabProps {
  /** Ouvre le chat IA de KONÉ (comptes Pro / Plus) */
  onOpen?: () => void;
  /** Mène à une mini-leçon pour allumer la bougie */
  onLightCandle?: () => void;
  /** KONAN V2 : bougie bleue du jour (0 éteinte … 3 grande flamme) */
  candleLevel?: CandleLevel;
  /** L'utilisateur a-t-il accès au chat IA de KONÉ ? */
  canChat?: boolean;
  /** Nom de l'élève pour personnaliser les petites bulles pré-écrites */
  studentName?: string;
}

function bubblesFor(level: CandleLevel, name?: string): string[] {
  const p = name ? `${name}, ` : '';
  if (level === 0) {
    return [
      `Hmm… ${p}ta bougie est éteinte aujourd’hui. Une mini-leçon et elle se rallume !`,
      'Je boude un peu… Allume ta bougie avec une mini-leçon, ça prend quelques minutes.',
    ];
  }
  if (level === 1) {
    return [
      `${p}ta bougie est allumée, je suis content ! Une 2ᵉ matière et la flamme grandit (XP ×2).`,
      'Bien joué pour aujourd’hui ! On tente une autre matière ?',
    ];
  }
  if (level === 2) {
    return [
      `${name ? `Belle flamme ${name} !` : 'Belle flamme !'} Une 3ᵉ matière et c’est la grande flamme (XP ×3).`,
      'Tu avances dans deux matières aujourd’hui, continue !',
    ];
  }
  return [
    `Grande flamme ! ${p}tes XP comptent triple aujourd’hui.`,
    'Quelle journée ! Je suis fier de toi.',
  ];
}

/**
 * Mascotte KONÉ flottante en bas à droite, avec la bougie bleue du jour juste au-dessus de sa tête.
 * KONAN V2 : plus de batterie ni de grève. Bougie éteinte → KONÉ boude un peu, jamais bloqué.
 * - Pro / Plus : toucher ouvre le chat IA de KONÉ.
 * - Gratuit : toucher affiche les petites bulles pré-écrites selon la bougie.
 */
export const TutorFab: React.FC<TutorFabProps> = ({
  onOpen,
  onLightCandle,
  candleLevel = 0,
  canChat = false,
  studentName,
}) => {
  const firstName = String(studentName || '').trim().split(/\s+/)[0];
  const cleanFirstName = firstName && firstName !== 'Étudiant' ? firstName : undefined;
  const lit = candleLevel > 0;
  const bubbles = bubblesFor(candleLevel, cleanFirstName);

  const [boing, setBoing] = useState(0);
  const [hint, setHint] = useState(false);
  const [bubbleIdx, setBubbleIdx] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const bubbleHideTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    let seen = '';
    try { seen = localStorage.getItem(HINT_KEY) || ''; } catch { /* stockage bloqué */ }
    if (seen === today) return;
    const show = setTimeout(() => {
      setHint(true);
      try { localStorage.setItem(HINT_KEY, today); } catch { /* sans effet */ }
    }, 1500);
    const hide = setTimeout(() => setHint(false), 7500);
    return () => { clearTimeout(show); clearTimeout(hide); };
  }, []);

  useEffect(() => () => {
    clearTimeout(timer.current);
    clearTimeout(bubbleHideTimer.current);
  }, []);

  const handlePressKone = () => {
    setBoing((n) => n + 1);
    if (canChat && onOpen) {
      setHint(false);
      clearTimeout(timer.current);
      timer.current = setTimeout(onOpen, 240);
      return;
    }
    setBubbleIdx((i) => (hint ? (i + 1) % bubbles.length : i));
    setHint(true);
    clearTimeout(bubbleHideTimer.current);
    bubbleHideTimer.current = setTimeout(() => setHint(false), 7000);
  };

  const candleLabel = lit ? 'Bougie allumée' : 'Bougie éteinte';

  return (
    <div className="fixed right-3 sm:right-6 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] lg:bottom-8 z-40 flex items-end gap-2.5 pointer-events-none">
      {hint && (
        <div
          className={`kp-hint pointer-events-auto max-w-[13.5rem] px-3.5 py-2.5 mb-2 rounded-2xl rounded-br-md bg-white dark:bg-slate-900 border-2 ${
            lit ? 'border-sky-200 dark:border-sky-400/50' : 'border-slate-300 dark:border-slate-600'
          } text-[12.5px] font-bold text-slate-900 dark:text-white shadow-xl text-left leading-snug space-y-2`}
        >
          <p>{bubbles[bubbleIdx % bubbles.length]}</p>
          {!lit && onLightCandle && !canChat && (
            <button
              type="button"
              onClick={() => { setHint(false); onLightCandle(); }}
              className="w-full py-1.5 px-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-[11px] font-extrabold flex items-center justify-center gap-1 cursor-pointer"
            >
              <CandleIcon level={1} size={14} />
              <span>Allumer ma bougie</span>
            </button>
          )}
        </div>
      )}

      <div className="pointer-events-auto flex flex-col items-center gap-1">
        {/* Bougie bleue du jour, juste au-dessus de KONÉ */}
        <button
          type="button"
          onClick={!lit && onLightCandle && !canChat ? onLightCandle : handlePressKone}
          title={candleLabel}
          aria-label={candleLabel}
          className={`flex items-center justify-center w-9 h-9 rounded-full border-2 bg-white/95 dark:bg-[#0B1324]/95 shadow-md cursor-pointer transition-transform hover:scale-105 active:scale-95 focus:outline-none ${
            lit ? 'border-sky-300 dark:border-sky-400/70' : 'border-slate-300 dark:border-slate-600'
          }`}
        >
          <CandleIcon level={candleLevel} size={24} />
        </button>

        <button
          type="button"
          onClick={handlePressKone}
          aria-label={canChat ? 'Discuter avec KONÉ' : `KONÉ (${candleLabel.toLowerCase()})`}
          title={canChat ? 'Je ne comprends pas ? KONÉ t’explique' : candleLabel}
          className="relative rounded-full cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400/60"
          style={{ width: SIZE, height: SIZE }}
        >
          <span className="kp-halo" style={lit ? undefined : { background: 'rgba(148, 163, 184, 0.35)' }} />
          <KonanPlush variant="bust" size={SIZE} battery={lit ? 100 : 40} enter waves={lit} preload="idle" boing={boing} className="kp--ringed">
            {canChat && (
              <span className="kp-ask bg-white dark:bg-slate-900 border-2 shadow-md z-10 text-sky-700 dark:text-sky-300 border-sky-300 dark:border-sky-400/60">
                ?
              </span>
            )}
          </KonanPlush>
        </button>
      </div>
    </div>
  );
};
