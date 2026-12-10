import { useEffect, useState } from 'react';
import { CANDLE_EVENT, getCandleSnapshot, type CandleSnapshot } from '../../lib/candle';

/** Bougie bleue du jour, tenue à jour (mini-leçon validée, réponse du serveur, retour dans l'appli). */
export function useCandle(uid: string): CandleSnapshot {
  const [candle, setCandle] = useState<CandleSnapshot>(() => getCandleSnapshot(uid));
  useEffect(() => {
    const update = () => setCandle(getCandleSnapshot(uid));
    update();
    window.addEventListener(CANDLE_EVENT, update);
    document.addEventListener('visibilitychange', update);
    return () => {
      window.removeEventListener(CANDLE_EVENT, update);
      document.removeEventListener('visibilitychange', update);
    };
  }, [uid]);
  return candle;
}
