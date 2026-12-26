/**
 * Réactions des mascottes KONAN et KONÉ (fondateur 2026-12-26 : « Fais-les bouger ») : calmes au repos
 * (pas de respiration), elles réagissent vivement à ce que fait l'élève.
 *  - hop   : petit saut (bonne réponse) ;
 *  - cheer : double saut joyeux avec un pas de côté (5 bonnes réponses d'affilée, fin de leçon) ;
 *  - nod   : se penche d'un côté puis de l'autre, bienveillant (erreur).
 * Web Animations : rien à charger, seulement transform (fluide sur les petits téléphones).
 * Téléphone réglé sur « moins d'animations » : aucun mouvement.
 */
export type MascotReaction = 'hop' | 'cheer' | 'nod';

const FRAMES: Record<MascotReaction, { keyframes: Keyframe[]; duration: number }> = {
  hop: {
    duration: 520,
    keyframes: [
      { transform: 'none' },
      { transform: 'translateY(-16%) scale(1.04, 0.97)', offset: 0.35 },
      { transform: 'translateY(0) scale(1.06, 0.93)', offset: 0.7 },
      { transform: 'none' },
    ],
  },
  cheer: {
    duration: 950,
    keyframes: [
      { transform: 'none' },
      { transform: 'translateY(-24%) rotate(-7deg) scale(1.08)', offset: 0.22 },
      { transform: 'translateY(0) scale(1.07, 0.9)', offset: 0.42 },
      { transform: 'translateY(-14%) rotate(6deg) scale(1.05)', offset: 0.62 },
      { transform: 'translateY(0) scale(1.04, 0.95)', offset: 0.82 },
      { transform: 'none' },
    ],
  },
  nod: {
    duration: 640,
    keyframes: [
      { transform: 'none' },
      { transform: 'rotate(-8deg) translateX(-3%)', offset: 0.22 },
      { transform: 'rotate(6deg) translateX(3%)', offset: 0.5 },
      { transform: 'rotate(-3deg)', offset: 0.75 },
      { transform: 'none' },
    ],
  },
};

function reducedMotion(): boolean {
  try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; }
}

/** Fait réagir un élément (la mascotte) ; sans effet si le téléphone limite les animations. */
export function playMascotReaction(el: HTMLElement | null | undefined, kind: MascotReaction): void {
  if (!el || typeof el.animate !== 'function' || reducedMotion()) return;
  const f = FRAMES[kind];
  try {
    el.style.transformOrigin = '50% 100%';
    // Courbe de vitesse sur chaque mouvement (sur toute l'animation, le saut se tassait au début et ne se voyait pas)
    el.animate(f.keyframes.map((k) => ({ easing: 'cubic-bezier(.3, .7, .4, 1)', ...k })), { duration: f.duration });
  } catch { /* animation indisponible */ }
}

/**
 * Les mascottes de l'appli (KONAN de l'en-tête, peluche de l'accueil) font la fête quand une leçon vient
 * d'être validée : tout de suite si elles sont à l'écran, sinon à leur arrivée dans les 45 s qui suivent
 * (retour à l'accueil après la leçon).
 */
export const MASCOT_CHEER_EVENT = 'konan-mascot-cheer';
const CHEER_KEY = 'konan_mascot_cheer_at';
const CHEER_WINDOW_MS = 45_000;
export function cheerMascots(): void {
  try { sessionStorage.setItem(CHEER_KEY, String(Date.now())); } catch { /* stockage indisponible */ }
  try { window.dispatchEvent(new Event(MASCOT_CHEER_EVENT)); } catch { /* hors navigateur */ }
}
/** Une leçon vient d'être validée (moins de 45 s) : la mascotte qui arrive à l'écran fait la fête. */
export function recentCheer(): boolean {
  try { return Date.now() - Number(sessionStorage.getItem(CHEER_KEY) || 0) < CHEER_WINDOW_MS; } catch { return false; }
}
