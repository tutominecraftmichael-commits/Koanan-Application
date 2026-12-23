/**
 * Explication animée d'une mini-leçon (fondateur, 2026-12-23) : on ne plaque plus le cours. Chaque leçon a SA
 * propre animation, comme une vidéo bien faite, racontée comme un grand frère qui explique à son petit frère :
 * une scène dessinée (appareils, figures, frises…), des phrases courtes dites par la voix de KONAN, des moments
 * où l'élève manipule, et des questions AU FIL de l'explication (QCM, vrai/faux, texte à trous ; « relier » à la fin).
 *
 * Une explication = une scène dessinée (Stage, propre à la leçon ou à une famille de leçons) + un scénario
 * (scenes) : chaque scène donne l'état que la scène dessinée doit atteindre ; la scène dessinée anime le passage.
 */
import type { ComponentType } from 'react';

export type ExplainerQuiz = (
  | { kind: 'mcq'; options: string[]; answer: number; explain: string }
  | { kind: 'true_false'; answer: boolean; explain: string }
  /** Phrase avec « ___ » à compléter avec une étiquette de la banque. */
  | { kind: 'fill'; sentence: string; bank: string[]; answer: number; explain: string }
  /** Relier chaque élément de gauche à celui de droite (même index). */
  | { kind: 'match'; pairs: [string, string][]; explain: string }
) & {
  /**
   * Explication détaillée, montrée après une erreur derrière « Voir plus de détails » (fondateur, 2026-12-23) :
   * quelques paragraphes courts, pas à pas, avec le piège à éviter. **mot** = mis en valeur.
   */
  details?: string[];
};

export interface ExplainerScene<S> {
  id: string;
  /** Sous-titre affiché (1 ou 2 phrases courtes). **mot** = mot clé mis en valeur. Pour une question : l'énoncé. */
  text: string;
  /** Texte dit par la voix s'il diffère de l'écrit (formules en toutes lettres : « U égale R fois I »). */
  say?: string;
  /** État visé par la scène dessinée. */
  state: S;
  /** Scène où l'élève manipule : la suite attend que la scène dessinée appelle onInteractiveDone. */
  interactive?: boolean;
  /** Question posée pendant l'explication : la suite attend la réponse puis « Continuer ». */
  quiz?: ExplainerQuiz;
  /** Temps d'animation minimal de la scène (ms), si la scène dessinée a besoin de plus que la phrase. */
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
  /**
   * Plein écran : le dessin remplit tout l'écran (le décor déborde du cadre 400 × 300, sans bord ni coins), et
   * les commandes de manipulation vont dans controlsHost, placé par le lecteur.
   */
  fill?: boolean;
  controlsHost?: HTMLElement | null;
}

export interface ExplainerDef<S> {
  /** Sert aussi de dossier des voix : public/explainer-audio/<id>/. */
  id: string;
  title: string;
  /** Une ligne sous le titre (« Quel lien entre U et I ? »). */
  question: string;
  Stage: ComponentType<StageProps<S>>;
  scenes: ExplainerScene<S>[];
}
