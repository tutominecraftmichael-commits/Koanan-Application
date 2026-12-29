/**
 * Scénario : la courbe de résonance d'intensité I = f(N) d'un circuit RLC série (Tle C/D, leçon 14 « Résonance »,
 * mini-leçon 1). Explication « ciblée » n° 7 (fondateur, 2026-12-26).
 * Fil : le circuit (GBF, R, L, C, ampèremètre) → on balaie la fréquence à U constant, un point tous les 20 Hz → la
 * cloche → le sommet (N₀ = 210 Hz, I₀ = 54,4 mA) : résonance d'intensité → R = 200 Ω : sommet plus bas (20 mA), même
 * N₀ → I₀ = U/R → le piège (N réglée au GBF, I lue à l'ampèremètre) → l'élève trace → à retenir → relier.
 * Voix : « gé bé effe » (GBF), « ène » (N), « i » (I), « u » (U), « ère » (R), « i zéro », « ène zéro », nombres en lettres.
 */
import type { ExplainerDef } from '../types';
import { ResonanceStage, type ResonanceState } from '../stages/ResonanceStage';

export const resonanceExplainer: ExplainerDef<ResonanceState> = {
  id: 'terminale_c_physique_l14_p01_resonance',
  title: 'La résonance : le courant au sommet',
  question: 'À quelle fréquence le courant est-il le plus fort ?',
  Stage: ResonanceStage,
  scenes: [
    {
      id: 'intro',
      text: 'Voici un circuit **RLC série** : un résistor R, une bobine L et un condensateur C, branchés sur un **GBF**, un générateur basse fréquence. Un **ampèremètre** mesure l’intensité efficace I du courant.',
      say: 'Voici un circuit ère-èl-cé série : un résistor, ère, une bobine, èl, et un condensateur, cé, branchés sur un gé bé effe, un générateur basse fréquence. Un ampère-mètre mesure l’intensité efficace, i, du courant.',
      state: { mode: 'banc', N: 60, names: true },
      minMs: 13000,
    },
    {
      id: 'balayer',
      text: 'Le GBF garde la **même tension efficace U**. On tourne son bouton : la fréquence **N** monte de 60 à 480 Hz. À chaque réglage, on lit I sur l’ampèremètre et on place un **point**.',
      say: 'Le gé bé effe garde la même tension efficace, u. On tourne son bouton : la fréquence, ène, monte de soixante à quatre cent quatre-vingts hertz. À chaque réglage, on lit i sur l’ampèremètre, et on place un point.',
      state: { mode: 'banc', sweep: true, dots: [36], card: 'balayer' },
      minMs: 15000,
    },
    {
      id: 'q-protocole',
      text: 'Pour tracer la courbe de résonance d’intensité d’un circuit RLC série, on fait varier :',
      state: { mode: 'banc', N: 60 },
      quiz: {
        kind: 'mcq',
        options: [
          'La tension, à fréquence constante',
          'La résistance seulement',
          'La fréquence du GBF, à tension efficace constante, en relevant I',
          'La capacité seulement',
        ],
        answer: 2,
        explain: 'On fixe la tension efficace U du GBF, on fait varier sa fréquence N et on relève l’intensité efficace I pour chaque valeur.',
        details: [
          'Ce qu’on **garde fixe** : la tension efficace **U** du GBF.',
          'Ce qu’on **change** : la fréquence **N**, au bouton du GBF.',
          'Ce qu’on **mesure** : l’intensité **I**, à l’ampèremètre.',
        ],
      },
    },
    {
      id: 'cloche',
      text: 'On relie les points : I **monte**, passe par un **sommet**, puis **redescend**. Loin du sommet, le courant est **faible**. La courbe I = f(N) a la forme d’une **cloche**, avec un seul sommet.',
      say: 'On relie les points : i monte, passe par un sommet, puis redescend. Loin du sommet, le courant est faible. La courbe, i en fonction de ène, a la forme d’une cloche, avec un seul sommet.',
      state: { mode: 'banc', N: 210, curves: [36], dots: [36], sides: true, card: 'cloche' },
      minMs: 14000,
    },
    {
      id: 'sommet',
      text: 'Au sommet, N = 210 Hz et I = 54,4 mA : l’intensité est **maximale**. C’est la **résonance d’intensité**. On note **I₀** cette intensité maximale et **N₀** la fréquence de résonance.',
      say: 'Au sommet, ène vaut deux cent dix hertz, et i vaut cinquante-quatre virgule quatre milliampères : l’intensité est maximale. C’est la résonance d’intensité. On note i zéro cette intensité maximale, et ène zéro la fréquence de résonance.',
      state: { mode: 'banc', N: 210, curves: [36], dots: [36], peak: true, card: 'sommet' },
      minMs: 15000,
    },
    {
      id: 'q-resonance',
      text: 'La résonance d’intensité d’un circuit RLC série, alimenté à tension efficace constante, est le régime où :',
      state: { mode: 'banc', N: 210, curves: [36] },
      quiz: {
        kind: 'mcq',
        options: ['L’intensité efficace est minimale', 'La tension du GBF est maximale', 'Le courant est nul', 'L’intensité efficace est maximale, égale à I₀'],
        answer: 3,
        explain: 'À la résonance d’intensité, l’intensité efficace atteint son maximum I₀, au sommet de la courbe I = f(N).',
        details: [
          'La tension du GBF ne change pas : elle est **constante** pendant toute l’expérience.',
          'C’est l’**intensité** qui varie avec N.',
          'Au sommet de la courbe : intensité **maximale**, notée **I₀**.',
        ],
      },
    },
    {
      id: 'q-cloche',
      text: 'Vrai ou faux : la courbe I = f(N) d’un circuit RLC série, alimenté à tension efficace constante, présente un seul maximum, à la fréquence de résonance.',
      state: { mode: 'banc', N: 210, curves: [36] },
      quiz: {
        kind: 'true_false',
        answer: true,
        explain: 'Vrai : la courbe a la forme d’une cloche, avec un seul sommet, à la fréquence de résonance N₀. C’est la résonance d’intensité.',
        details: [
          'Avant N₀ : I **monte**.',
          'À N₀ : I est **maximale**.',
          'Après N₀ : I **redescend**. Un seul sommet.',
        ],
      },
    },
    {
      id: 'r200',
      text: 'On recommence avec un résistor **R = 200 Ω** au lieu de 36 Ω, sans rien changer d’autre. Les nouveaux points sont **beaucoup plus bas**.',
      say: 'On recommence avec un résistor de deux cents ohms au lieu de trente-six ohms, sans rien changer d’autre. Les nouveaux points sont beaucoup plus bas.',
      state: { mode: 'banc', sweep: true, R: 200, curves: [36], dots: [200], card: 'r200' },
      minMs: 14000,
    },
    {
      id: 'compare',
      text: 'Le sommet descend : **54,4 mA** avec 36 Ω, seulement **20 mA** avec 200 Ω. Mais il reste à la **même fréquence**, N₀ = 210 Hz. Et la courbe est plus **aplatie** : plus R est petit, plus le sommet est **pointu**.',
      say: 'Le sommet descend : cinquante-quatre virgule quatre milliampères avec trente-six ohms, seulement vingt milliampères avec deux cents ohms. Mais il reste à la même fréquence : ène zéro égale deux cent dix hertz. Et la courbe est plus aplatie : plus ère est petit, plus le sommet est pointu.',
      state: { mode: 'banc', R: 200, N: 210, curves: [36, 200], peak: true, card: 'compare' },
      minMs: 17000,
    },
    {
      id: 'q-valeurs',
      text: 'Un circuit RLC série (L = 0,1 H ; C = 5 700 nF) est alimenté à tension efficace constante, avec R = 36 Ω puis R = 200 Ω. Les sommets des deux courbes I = f(N) valent 54,4 mA et 20 mA. Les intensités maximales pour R = 36 Ω et pour R = 200 Ω valent respectivement :',
      state: { mode: 'banc', N: 210 },
      quiz: {
        kind: 'mcq',
        options: ['54,4 mA et 20 mA', '20 mA et 54,4 mA', '54,4 mA dans les deux cas', '211 mA et 90 mA'],
        answer: 0,
        explain: 'Le sommet le plus haut correspond à la plus petite résistance : 54,4 mA pour 36 Ω, 20 mA pour 200 Ω.',
        details: [
          'Plus la résistance est **petite**, plus le courant à la résonance est **grand**.',
          'R = 36 Ω : **54,4 mA**.',
          'R = 200 Ω : **20 mA**.',
        ],
      },
    },
    {
      id: 'formule',
      text: 'Pourquoi ? À la résonance, seule la **résistance** limite le courant. Alors **I₀ = U / R**, où R est la résistance **totale** du circuit. Plus R est grand, plus I₀ est petit.',
      say: 'Pourquoi ? À la résonance, seule la résistance limite le courant. Alors, i zéro égale u sur ère, où ère est la résistance totale du circuit. Plus ère est grand, plus i zéro est petit.',
      state: { mode: 'banc', R: 200, N: 210, curves: [36, 200], peak: true, card: 'formule' },
      minMs: 13000,
    },
    {
      id: 'q-R',
      text: 'Complète la phrase.',
      state: { mode: 'banc', N: 210, curves: [36, 200] },
      quiz: {
        kind: 'fill',
        sentence: 'Si l’on augmente la résistance totale d’un circuit RLC série alimenté à tension efficace constante, l’intensité à la résonance ___.',
        bank: ['augmente', 'double', 'diminue', 'ne change pas'],
        answer: 2,
        explain: 'À la résonance, I₀ = U/R : avec U constante, une résistance plus grande donne une intensité plus petite.',
        details: [
          '**I₀ = U / R** à la résonance.',
          'U reste **constante**.',
          'R plus **grand** : I₀ plus **petit**.',
        ],
      },
    },
    {
      id: 'piege',
      text: 'Attention à ne pas confondre : la fréquence N est **imposée par le GBF**, on la règle avec son bouton. L’**ampèremètre**, lui, **mesure** l’intensité I. N₀ se lit donc sur le GBF, au sommet de la courbe.',
      say: 'Attention à ne pas confondre : la fréquence, ène, est imposée par le gé bé effe, on la règle avec son bouton. L’ampèremètre, lui, mesure l’intensité, i. Ène zéro se lit donc sur le gé bé effe, au sommet de la courbe.',
      state: { mode: 'banc', N: 210, curves: [36], roles: true, card: 'gbf' },
      minMs: 14000,
    },
    {
      id: 'q-gbf',
      text: 'Complète la phrase.',
      state: { mode: 'banc', N: 210, curves: [36] },
      quiz: {
        kind: 'fill',
        sentence: 'Pour tracer la courbe de résonance, la fréquence N est imposée et réglée par le ___.',
        bank: ['condensateur', 'GBF', 'résistor', 'ampèremètre'],
        answer: 1,
        explain: 'Le générateur basse fréquence (GBF) fixe la fréquence ; l’ampèremètre mesure I.',
        details: [
          '**GBF** : on y **règle** la fréquence N.',
          '**Ampèremètre** : il **mesure** l’intensité I.',
          'Le condensateur et le résistor ne règlent pas la fréquence.',
        ],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Tourne le bouton du GBF avec le curseur : une basse fréquence, le sommet, puis une haute fréquence. Chaque réglage laisse un point. Essaie aussi R = 200 Ω.',
      say: 'À toi ! Tourne le bouton du gé bé effe avec le curseur : une basse fréquence, le sommet, puis une haute fréquence. Chaque réglage laisse un point. Essaie aussi deux cents ohms.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-lire',
      text: 'Un circuit RLC série est alimenté à tension efficace constante. On mesure : I = 22 mA à 100 Hz, I = 54 mA à 210 Hz, I = 39 mA à 300 Hz et I = 25 mA à 400 Hz. Quelle est la fréquence de résonance ?',
      state: { mode: 'banc', N: 100 },
      quiz: {
        kind: 'mcq',
        options: ['400 Hz', '100 Hz', '300 Hz', '210 Hz'],
        answer: 3,
        explain: 'La résonance d’intensité a lieu là où I est la plus grande : 54 mA, à 210 Hz.',
        details: [
          'On cherche la **plus grande** intensité du tableau : **54 mA**.',
          'Elle est mesurée à **210 Hz** : c’est N₀.',
          'Avant et après, I est plus faible : c’est bien le **sommet**.',
        ],
      },
    },
    {
      id: 'q-n0',
      text: 'Vrai ou faux : dans un circuit RLC série, si on remplace le résistor par un résistor de plus grande résistance, la fréquence de résonance N₀ augmente.',
      state: { mode: 'banc', N: 210, curves: [36, 200] },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux : changer R abaisse le sommet de la courbe, mais ne le déplace pas. N₀ reste la même (210 Hz dans notre exemple).',
        details: [
          'R plus grand : le sommet **descend** (I₀ plus petit).',
          'Mais il reste à la **même fréquence** N₀.',
          'Le piège : R change la **hauteur** du sommet, pas sa **position**.',
        ],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : à tension constante, on fait varier la fréquence et on relève l’intensité. La courbe est une cloche : son sommet, c’est la résonance d’intensité. Plus la résistance est grande, plus le sommet est bas, toujours à la même fréquence.',
      state: { mode: 'banc', N: 210, curves: [36, 200], overlay: 'recap' },
      minMs: 15000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque élément à ce qui lui correspond.',
      state: { mode: 'banc', N: 210, curves: [36, 200], overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Résonance d’intensité', 'I maximale'],
          ['Intensité à la résonance I₀', 'U / R'],
          ['R augmente', 'le sommet de la courbe s’abaisse'],
          ['Loin de la résonance', 'le courant devient très faible'],
        ],
        explain: 'À la résonance, I atteint son maximum I₀ = U/R : augmenter R abaisse le sommet sans le déplacer. Loin de la résonance, le courant devient très faible : la courbe a la forme d’une cloche.',
        details: [
          '**Résonance** : I est **maximale**.',
          '**I₀ = U / R**, R résistance totale.',
          '**R augmente** : sommet **plus bas**, même N₀.',
          '**Loin de N₀** : courant **faible**.',
        ],
      },
    },
  ],
};
