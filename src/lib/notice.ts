import { soundFX } from './audioEffects';

/**
 * Petite notification qui descend du haut de l'écran (fondateur, 2026-12-31 : plus de bande en bas).
 * Affichée par components/common/TopNotice.tsx. Gardée hors de l'état de l'appli : l'appli ne se redessine pas
 * pendant que la carte descend, le mouvement reste fluide sur un petit téléphone.
 *
 *  - « ok »   : c'est fait → coche verte + le son d'une bonne réponse ;
 *  - « done » : c'est fait, mais un autre son joue déjà (fanfare de fin de séance…) → coche verte, sans son ;
 *  - « info » : explication, refus, connexion faible → pictogramme bleu, jamais le son d'une réussite.
 */
export type NoticeTone = 'ok' | 'done' | 'info';

export interface Notice {
  id: number;
  text: string;
  tone: NoticeTone;
  /** La carte est en train de remonter. */
  leaving: boolean;
}

/** Durée de la remontée : la même que `.k-notice-out` dans index.css. */
const LEAVE_MS = 360;

let current: Notice | null = null;
let nextId = 1;
let hideTimer = 0;
let clearTimer = 0;
const listeners = new Set<() => void>();

function publish(next: Notice | null) {
  current = next;
  listeners.forEach((l) => l());
}

export const getNotice = () => current;

export function subscribeNotice(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

/** Le temps de lire, sans rester devant l'écran : 3 s pour deux mots, 9 s au plus. */
const readingTime = (text: string) => Math.min(9000, Math.max(3000, 1500 + text.length * 55));

/** Fait remonter la notification (toucher, glisser vers le haut, ou fin du temps de lecture). */
export function closeNotice() {
  window.clearTimeout(hideTimer);
  if (!current || current.leaving) return;
  publish({ ...current, leaving: true });
  clearTimer = window.setTimeout(() => publish(null), LEAVE_MS);
}

export function showNotice(message: string, tone: NoticeTone = 'ok') {
  // Interface sobre : aucun émoji dans ces messages
  const text = message
    .replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1FA00}-\u{1FAFF}\u{1F000}-\u{1F02F}\u{1F0A0}-\u{1F0FF}]/gu, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
  if (!text) return;

  window.clearTimeout(hideTimer);
  hideTimer = window.setTimeout(closeNotice, readingTime(text));
  // Même message déjà affiché (bouton touché deux fois) : il reste, sans redescendre ni resonner
  if (current && !current.leaving && current.text === text) return;

  window.clearTimeout(clearTimer);
  publish({ id: nextId++, text, tone, leaving: false });
  if (tone === 'ok') void soundFX.playNotification().catch(() => { /* son facultatif */ });
}
