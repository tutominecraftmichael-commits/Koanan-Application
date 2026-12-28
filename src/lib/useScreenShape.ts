import { useSyncExternalStore } from 'react';

/**
 * Forme de l'écran (fondateur, 2026-12-28 : « sur PC c'est vilain, et le téléphone couché aussi ») :
 * - « wide » : ordinateur (menu à gauche, deux colonnes) ;
 * - « flat » : téléphone tenu couché (menu fin à gauche, deux colonnes) ;
 * - « tall » : téléphone debout et petite tablette, l'écran d'origine, inchangé.
 * Mêmes limites que les variantes `lg:`, `flat:` et `duo:` de src/index.css : les changer ensemble.
 * `min-width: 560px` : un clavier ouvert sur un téléphone debout ne doit pas passer pour un téléphone couché.
 */
export type ScreenShape = 'wide' | 'flat' | 'tall';

const WIDE = '(min-width: 1024px)';
const FLAT = '(orientation: landscape) and (max-height: 500px) and (min-width: 560px) and (max-width: 1023.98px)';

const read = (): ScreenShape => {
  if (typeof window === 'undefined' || !window.matchMedia) return 'tall';
  if (window.matchMedia(WIDE).matches) return 'wide';
  return window.matchMedia(FLAT).matches ? 'flat' : 'tall';
};

const subscribe = (notify: () => void) => {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {};
  const lists = [window.matchMedia(WIDE), window.matchMedia(FLAT)];
  // addListener : vieux Safari (avant iOS 14), sans addEventListener sur matchMedia
  lists.forEach((m) => (m.addEventListener ? m.addEventListener('change', notify) : m.addListener(notify)));
  return () => lists.forEach((m) => (m.removeEventListener ? m.removeEventListener('change', notify) : m.removeListener(notify)));
};

export const useScreenShape = (): ScreenShape => useSyncExternalStore(subscribe, read, () => 'tall');
