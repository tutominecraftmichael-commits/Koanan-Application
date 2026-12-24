/**
 * Scénario : le mouvement circulaire uniforme (2nde C, leçon 1 « Le mouvement », mini-leçon 12).
 * Fil : Awa sur le manège de la foire, vu d'en haut ; positions à intervalles égaux sur un cercle, écarts égaux → MCU →
 * le vecteur-vitesse : tangent (perpendiculaire au rayon), même longueur partout… mais il tourne : PAS constant →
 * un tour en T = 10 s, 2πR = 25,1 m (R = 4,0 m) → v = 2πR / T ≈ 2,51 m/s → fréquence N = 1 / T = 0,1 Hz, ventilateur à
 * 1 200 tours par minute = 20 Hz → l'élève règle R et T → à retenir → relier.
 * Voix : « ère », « té », « ène », « deux pi ère », « aime zéro », « hertz ».
 */
import type { ExplainerDef } from '../types';
import { CircularStage, type CircularState } from '../stages/CircularStage';

const vecs: CircularState = { mode: 'ride', vectors: true };
const pair: CircularState = { mode: 'ride', vectors: true, pair: true };
const lengthState: CircularState = { mode: 'period', step: 'length' };

export const circularMotionExplainer: ExplainerDef<CircularState> = {
  id: 'seconde_c_physique_ch1_p12_mcu',
  title: 'Le mouvement circulaire uniforme',
  question: 'Sur un manège qui tourne toujours pareil, la vitesse est-elle constante ?',
  Stage: CircularStage,
  scenes: [
    {
      id: 'intro',
      text: 'À la foire, Awa monte sur le manège. Il tourne, toujours à la même allure.',
      state: { mode: 'ride', card: 'question' },
      minMs: 6500,
    },
    {
      id: 'marques',
      text: 'Vu d’en haut, on marque où elle est à intervalles de temps égaux : les points sont sur un **cercle**, et les écarts sont **égaux**.',
      state: { mode: 'ride', marks: true },
      minMs: 9000,
    },
    {
      id: 'nom',
      text: 'Trajectoire en cercle, valeur de la vitesse constante : c’est un mouvement **circulaire uniforme** (MCU).',
      say: 'Trajectoire en cercle, valeur de la vitesse constante : c’est un mouvement circulaire uniforme.',
      state: { mode: 'ride', marks: true, card: 'mcu' },
      minMs: 7000,
    },
    {
      id: 'vecteurs',
      text: 'Traçons le vecteur-vitesse à chaque point : toujours **tangent** au cercle, dans le sens du mouvement, et toujours de la **même longueur**.',
      state: vecs,
      minMs: 8500,
    },
    {
      id: 'rayon',
      text: 'Tangent, ici, ça veut dire **perpendiculaire au rayon** : la flèche fait un angle droit avec le rayon qui va vers le centre.',
      state: { ...vecs, radius: true },
      minMs: 8000,
    },
    {
      id: 'deux',
      text: 'Mais regarde : en M₀, la flèche va vers le haut ; en M₂, vers la gauche. **Même longueur**, mais **pas la même direction** !',
      say: 'Mais regarde : en aime zéro, la flèche va vers le haut ; en aime deux, vers la gauche. Même longueur, mais pas la même direction !',
      state: pair,
      minMs: 8500,
    },
    {
      id: 'piege',
      text: 'Donc en MCU, le vecteur-vitesse n’est **pas constant** : sa valeur ne change pas, mais sa direction tourne sans arrêt.',
      say: 'Donc en mouvement circulaire uniforme, le vecteur-vitesse n’est pas constant : sa valeur ne change pas, mais sa direction tourne sans arrêt.',
      state: { ...pair, card: 'notconst' },
      minMs: 8500,
    },
    {
      id: 'q-constant',
      text: 'En mouvement circulaire uniforme, le vecteur-vitesse est-il constant ?',
      state: { ...pair, card: 'notconst' },
      quiz: {
        kind: 'mcq',
        options: ['Oui, car la valeur de la vitesse ne change pas', 'Non, car sa direction change sans arrêt', 'Oui, car le rayon du cercle ne change pas', 'Non, car sa valeur augmente'],
        answer: 1,
        explain: 'Un vecteur constant garde sa direction, son sens et sa valeur. En MCU, la valeur reste la même, mais la direction tourne : il n’est pas constant.',
        details: [
          'Pour qu’un vecteur soit constant, il faut que **tout** reste pareil : direction, sens **et** valeur.',
          'En MCU, la **valeur** est constante (uniforme), mais la flèche reste tangente au cercle : sa **direction tourne**.',
          'Le piège : « la valeur ne change pas » ne suffit pas. C’est la différence avec le MRU, où le vecteur est vraiment constant.',
        ],
      },
    },
    {
      id: 'q-centre',
      text: 'Vrai ou faux : en mouvement circulaire, le vecteur-vitesse est dirigé vers le centre du cercle.',
      state: { ...vecs, radius: true },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux. Le vecteur-vitesse est tangent au cercle : il fait un angle droit avec le rayon, il ne va pas vers le centre.',
        details: [
          'Le vecteur-vitesse est toujours **tangent** à la trajectoire.',
          'Sur un cercle, la tangente est **perpendiculaire au rayon** : angle droit.',
          'Une flèche vers le centre suivrait le rayon : ce n’est pas la direction du mouvement.',
        ],
      },
    },
    {
      id: 'periode',
      text: 'Combien de temps pour faire un tour ? On chronomètre : **10 s**. C’est la **période T**, en secondes.',
      say: 'Combien de temps pour faire un tour ? On chronomètre : dix secondes. C’est la période té, en secondes.',
      state: { mode: 'period', step: 'lap', card: 'period' },
      minMs: 8500,
    },
    {
      id: 'tour',
      text: 'Awa est assise à **R = 4,0 m** du centre. En un tour, elle parcourt tout le cercle : 2πR ≈ **25,1 m**.',
      say: 'Awa est assise à ère égale quatre mètres du centre. En un tour, elle parcourt tout le cercle : deux pi ère, environ vingt-cinq virgule un mètres.',
      state: { ...lengthState, card: 'tour' },
      minMs: 9000,
    },
    {
      id: 'vitesse',
      text: 'Une distance divisée par une durée : **v = 2πR / T** = 25,1 m ÷ 10 s ≈ **2,51 m/s**.',
      say: 'Une distance divisée par une durée : vé égale deux pi ère divisé par té, vingt-cinq virgule un mètres divisé par dix secondes, environ deux virgule cinquante et un mètres par seconde.',
      state: { ...lengthState, card: 'v' },
      minMs: 10000,
    },
    {
      id: 'q-calcul',
      text: 'Un point tourne sur un cercle de rayon R = 0,40 m, avec une période T = 0,50 s (π ≈ 3,14). Quelle est la valeur de sa vitesse ?',
      state: { ...lengthState, card: 'v' },
      quiz: {
        kind: 'mcq',
        options: ['2,5 m/s', '5,0 m/s', '0,80 m/s', '10 m/s'],
        answer: 1,
        explain: 'Un tour : 2πR = 2 × 3,14 × 0,40 ≈ 2,51 m, en T = 0,50 s. v = 2,51 ÷ 0,50 ≈ 5,0 m/s.',
        details: [
          'D’abord la longueur d’un tour : **2πR** = 2 × 3,14 × 0,40 ≈ **2,51 m**.',
          'Puis on divise par la durée d’un tour : v = 2,51 ÷ 0,50 ≈ **5,0 m/s**.',
          'Les pièges : 2,5 m/s, c’est oublier de diviser par T ; 0,80 m/s, c’est R ÷ T, sans le 2π.',
        ],
      },
    },
    {
      id: 'frequence',
      text: 'Autre mesure : la **fréquence N**, le nombre de tours par seconde. N = 1 / T = 1 / 10 = **0,1 Hz** (hertz).',
      say: 'Autre mesure : la fréquence ène, le nombre de tours par seconde. Ène égale un divisé par té, un divisé par dix : zéro virgule un hertz.',
      state: { mode: 'period', step: 'freq', card: 'n' },
      minMs: 9000,
    },
    {
      id: 'ventilo',
      text: 'Un ventilateur fait 1 200 tours par minute : 1 200 tours en 60 s, soit **20 tours par seconde**. N = 20 Hz.',
      say: 'Un ventilateur fait mille deux cents tours par minute : mille deux cents tours en soixante secondes, soit vingt tours par seconde. Ène égale vingt hertz.',
      state: { mode: 'fan', card: 'fan' },
      minMs: 9000,
    },
    {
      id: 'q-freq',
      text: 'Complète la phrase.',
      state: { mode: 'fan', card: 'fan' },
      quiz: {
        kind: 'fill',
        sentence: 'Un disque fait 600 tours en une minute. Sa fréquence vaut N = ___ Hz.',
        bank: ['10', '600', '36 000', '0,1'],
        answer: 0,
        explain: 'Une minute = 60 s : N = 600 ÷ 60 = 10 tours par seconde = 10 Hz.',
        details: [
          'Le hertz compte les tours **par seconde**. Une minute, c’est **60 s**.',
          'N = 600 ÷ 60 = **10 Hz**.',
          'Les pièges : 600 (on a oublié de convertir), 36 000 (on a multiplié par 60), 0,1 (on a divisé à l’envers).',
        ],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Règle le rayon R et la période T du manège, et regarde la vitesse.',
      say: 'À toi ! Règle le rayon ère et la période té du manège, et regarde la vitesse.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'retenir',
      text: 'Retenons : en MCU, la trajectoire est un cercle et la valeur de la vitesse est constante. Le vecteur-vitesse est tangent, mais pas constant. v = 2πR / T.',
      say: 'Retenons : en mouvement circulaire uniforme, la trajectoire est un cercle et la valeur de la vitesse est constante. Le vecteur-vitesse est tangent, mais pas constant. Vé égale deux pi ère divisé par té.',
      state: { ...pair, overlay: 'recap' },
      minMs: 12000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque grandeur à ce qu’elle veut dire.',
      state: { ...pair, overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['T', 'la durée d’un tour, en s'],
          ['N', 'le nombre de tours par seconde, en Hz'],
          ['2πR', 'la longueur d’un tour, en m'],
          ['v = 2πR / T', 'la valeur de la vitesse, en m/s'],
        ],
        explain: 'T : la durée d’un tour ; N = 1 / T : les tours par seconde ; 2πR : la longueur d’un tour ; v = 2πR / T : la vitesse.',
        details: [
          '**T → la durée d’un tour**, en secondes : la période.',
          '**N → le nombre de tours par seconde**, en hertz : N = 1 / T.',
          '**2πR → la longueur d’un tour** : le périmètre du cercle.',
          '**v = 2πR / T → la valeur de la vitesse** : un tour divisé par sa durée.',
        ],
      },
    },
  ],
};
