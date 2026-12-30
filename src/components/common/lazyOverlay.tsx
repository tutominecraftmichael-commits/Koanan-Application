import React, { useEffect, useState } from 'react';
import { loadWithRecovery } from '../../lib/chunkRecovery';

/**
 * Page ou fenêtre posée PAR-DESSUS l'application (profil, paramètres…), chargée à sa première ouverture
 * (lot 3, 2026-12-30) : l'ouverture de KONAN ne l'attend plus.
 * Si son fichier n'arrive pas (réseau coupé), rien ne plante : `onUnavailable` la referme et prévient l'élève,
 * et elle est redemandée à l'ouverture suivante.
 */
export function lazyOverlay<P extends object>(loader: () => Promise<React.ComponentType<P>>, fallback: React.ReactNode = null) {
  let ready: React.ComponentType<P> | null = null;

  return function LazyOverlay(allProps: P & { onUnavailable: () => void }) {
    const { onUnavailable, ...props } = allProps;
    const [View, setView] = useState<React.ComponentType<P> | null>(() => ready);

    useEffect(() => {
      if (View) return undefined;
      let alive = true;
      // Hors ligne, recharger l'appli ne servirait à rien : on prévient tout de suite
      const load = navigator.onLine === false ? loader() : loadWithRecovery(loader);
      load.then(
        (Loaded) => {
          ready = Loaded;
          if (alive) setView(() => Loaded);
        },
        () => { if (alive) onUnavailable(); },
      );
      return () => { alive = false; };
    }, [View, onUnavailable]);

    return View ? <View {...(props as unknown as P)} /> : <>{fallback}</>;
  };
}
