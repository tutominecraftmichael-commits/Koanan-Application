/**
 * Explication animée d'une mini-leçon (fondateur, 2026-12-23) : on ne plaque plus le cours. Chaque leçon a SA
 * propre animation, comme une vidéo bien faite : une scène dessinée (appareils, figures, frises…), des sous-titres
 * courts lus par une voix, et des moments où l'élève manipule lui-même.
 *
 * Une explication = une scène dessinée (Stage, propre à la leçon ou à une famille de leçons) + un scénario
 * (scenes) : chaque scène donne l'état que la scène dessinée doit atteindre ; la scène dessinée anime le passage.
 */
import type { ComponentType } from 'react';

export interface ExplainerScene<S> {
  id: string;
  /** Sous-titre affiché (1 ou 2 phrases courtes). **mot** = mot clé mis en valeur. */
  text: string;
  /** Texte lu par la voix si différent (formules dites en toutes lettres : « U égale R fois I »). */
  say?: string;
  /** État visé par la scène dessinée. */
  state: S;
  /** Scène où l'élève agit : la suite attend que la scène dessinée appelle onInteractiveDone. */
  interactive?: boolean;
  /** Temps d'animation minimal de la scène (ms), si la scène dessinée a besoin de plus que la lecture. */
  minMs?: number;
}

export interface StageProps<S> {
  state: S;
  /** Index de la scène en cours (pour réinitialiser ce qui doit l'être). */
  sceneIndex: number;
  /** La scène en cours attend une action de l'élève. */
  interactive: boolean;
  onInteractiveDone: () => void;
  /** Aperçu figé : pas de transition (captures d'écran). */
  still?: boolean;
}

export interface ExplainerDef<S> {
  id: string;
  title: string;
  /** Une ligne sous le titre (« Pourquoi U = R × I ? »). */
  question: string;
  Stage: ComponentType<StageProps<S>>;
  scenes: ExplainerScene<S>[];
}
