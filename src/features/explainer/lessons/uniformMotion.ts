/**
 * Scénario : le mouvement rectiligne uniforme (2nde C, leçon 1 « Le mouvement », mini-leçon 10).
 * Fil : le taxi de Yao sur l'autoroute, régulateur à 20 m/s, une marque chaque seconde : alignées, toujours 20 m →
 * rectiligne + uniforme = MRU → il faut les deux (trois photos A, B, C) → le vecteur-vitesse est le même partout :
 * constant → un axe (Ox), v = 4 m/s, x₀ = 2 m : +4 m chaque seconde → x(t) = v·t + x₀ → x(5) = 22 m, mais 20 m
 * parcourus → le graphe x(t) est une droite qui part de x₀, de pente v → l'élève règle v et x₀ → à retenir → relier.
 * Voix : « ixe de té », « ixe zéro », « vé », « té » ; MRU dit en entier.
 */
import type { ExplainerDef } from '../types';
import { UniformStage, type UniformState } from '../stages/UniformStage';

const parked: UniformState = { mode: 'road', marks: true, vectors: true };
const axisEnd: UniformState = { mode: 'axis', step: 'end' };

export const uniformMotionExplainer: ExplainerDef<UniformState> = {
  id: 'seconde_c_physique_ch1_p10_mru',
  title: 'Le mouvement rectiligne uniforme',
  question: 'Tout droit, sans jamais changer de vitesse : comment on l’appelle ?',
  Stage: UniformStage,
  scenes: [
    {
      id: 'intro',
      text: 'Sur l’autoroute toute droite, Yao met le **régulateur** : son taxi roule à **20 m/s**, sans accélérer ni freiner.',
      say: 'Sur l’autoroute toute droite, Yao met le régulateur : son taxi roule à vingt mètres par seconde, sans accélérer ni freiner.',
      state: { mode: 'road', card: 'question' },
      minMs: 7000,
    },
    {
      id: 'marques',
      text: 'Chaque seconde, on marque où il est. Les marques sont **alignées**, et toujours à **20 m** l’une de l’autre.',
      say: 'Chaque seconde, on marque où il est. Les marques sont alignées, et toujours à vingt mètres l’une de l’autre.',
      state: { mode: 'road', marks: true },
      minMs: 8500,
    },
    {
      id: 'nom',
      text: 'Ce mouvement a un nom : **rectiligne uniforme** (MRU). **Rectiligne** : la trajectoire est une droite. **Uniforme** : la valeur de la vitesse ne change pas.',
      say: 'Ce mouvement a un nom : rectiligne uniforme. Rectiligne : la trajectoire est une droite. Uniforme : la valeur de la vitesse ne change pas.',
      state: { mode: 'road', marks: true, card: 'mru' },
      minMs: 9000,
    },
    {
      id: 'trois',
      text: 'Il faut les **deux à la fois**. Regarde ces trois chronophotographies : lesquelles sont des MRU ?',
      say: 'Il faut les deux à la fois. Regarde ces trois chronophotographies : lesquelles sont des mouvements rectilignes uniformes ?',
      state: { mode: 'compare' },
      minMs: 6000,
    },
    {
      id: 'verdict',
      text: 'A : droite, écarts égaux, c’est un **MRU**. B : droite, mais les écarts grandissent, il **accélère**. C : écarts égaux, mais **courbe**.',
      say: 'A : droite, écarts égaux, c’est un mouvement rectiligne uniforme. B : droite, mais les écarts grandissent, il accélère. C : écarts égaux, mais courbe.',
      state: { mode: 'compare', verdict: true },
      minMs: 10000,
    },
    {
      id: 'q-photo',
      text: 'Sur une chronophotographie, les points sont sur une courbe, et les écarts entre deux points qui se suivent sont tous égaux. Quel est ce mouvement ?',
      state: { mode: 'compare', verdict: true },
      quiz: {
        kind: 'mcq',
        options: ['Rectiligne uniforme', 'Uniforme, mais pas rectiligne', 'Rectiligne, mais pas uniforme', 'Ni rectiligne, ni uniforme'],
        answer: 1,
        explain: 'Écarts égaux : la valeur de la vitesse ne change pas, il est uniforme. Mais la trajectoire est courbe : il n’est pas rectiligne.',
        details: [
          '**Uniforme** se lit dans les écarts : tous égaux, donc la valeur de la vitesse ne change pas.',
          '**Rectiligne** se lit dans la forme : ici une courbe, donc pas rectiligne.',
          'Pour un MRU, il faut **les deux** : des points alignés **et** des écarts égaux. C’est la photo C.',
        ],
      },
    },
    {
      id: 'vecteurs',
      text: 'Et le vecteur-vitesse du taxi ? Traçons-le à chaque marque.',
      say: 'Et le vecteur-vitesse du taxi ? Traçons-le à chaque marque.',
      state: parked,
      minMs: 5000,
    },
    {
      id: 'constant',
      text: 'Même direction (la route), même sens (vers l’avant), même longueur (20 m/s) : il ne change **jamais**. Le vecteur-vitesse est **constant**.',
      say: 'Même direction, la route ; même sens, vers l’avant ; même longueur, vingt mètres par seconde : il ne change jamais. Le vecteur-vitesse est constant.',
      state: { ...parked, card: 'constant' },
      minMs: 9000,
    },
    {
      id: 'q-virage',
      text: 'Vrai ou faux : une voiture qui prend un virage en gardant 15 m/s au compteur a un vecteur-vitesse constant.',
      state: { ...parked, card: 'constant' },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux. La valeur reste 15 m/s, mais dans le virage la direction change : la flèche tourne, elle n’est pas constante.',
        details: [
          'Un vecteur est constant seulement si **tout** reste pareil : direction, sens **et** valeur.',
          'Dans un virage, le vecteur-vitesse reste tangent à la route : sa **direction tourne**.',
          'Ce mouvement est uniforme, mais pas rectiligne : ce n’est pas un MRU.',
        ],
      },
    },
    {
      id: 'axe',
      text: 'Pour calculer, on pose un **axe (Ox)** le long de la route, avec une origine O. Un taxi roule à **v = 4 m/s** ; à t = 0 s, il est déjà à **x₀ = 2 m**.',
      say: 'Pour calculer, on pose un axe, ô ixe, le long de la route, avec une origine ô. Un taxi roule à vé égale quatre mètres par seconde ; à té égale zéro seconde, il est déjà à ixe zéro égale deux mètres.',
      state: { mode: 'axis', step: 'start' },
      minMs: 10000,
    },
    {
      id: 'avance',
      text: 'Chaque seconde, il avance de **4 m** : 2 m, puis 6 m, 10 m, 14 m… Le tableau se remplit.',
      say: 'Chaque seconde, il avance de quatre mètres : deux mètres, puis six, dix, quatorze… Le tableau se remplit.',
      state: { mode: 'axis', step: 'run' },
      minMs: 8500,
    },
    {
      id: 'loi',
      text: 'Après t secondes, il a ajouté t fois 4 m à ses 2 m de départ : **x(t) = v·t + x₀**. C’est la **loi horaire** du MRU.',
      say: 'Après té secondes, il a ajouté té fois quatre mètres à ses deux mètres de départ : ixe de té égale vé fois té, plus ixe zéro. C’est la loi horaire du mouvement rectiligne uniforme.',
      state: { ...axisEnd, card: 'law' },
      minMs: 10000,
    },
    {
      id: 'x5',
      text: 'Où est-il à t = 5 s ? On remplace : x(5) = 4 × 5 + 2 = **22 m**.',
      say: 'Où est-il à té égale cinq secondes ? On remplace : ixe de cinq égale quatre fois cinq, plus deux : vingt-deux mètres.',
      state: { ...axisEnd, card: 'x5' },
      minMs: 7500,
    },
    {
      id: 'piege',
      text: 'Attention : x est une **position**, pas la distance parcourue. Depuis le départ, il a roulé 22 − 2 = **20 m**, c’est-à-dire v × t.',
      say: 'Attention : ixe est une position, pas la distance parcourue. Depuis le départ, il a roulé vingt-deux moins deux, vingt mètres, c’est-à-dire vé fois té.',
      state: { mode: 'axis', step: 'distance', card: 'distance' },
      minMs: 9000,
    },
    {
      id: 'q-position',
      text: 'Un mobile en MRU a pour loi horaire x(t) = 3t + 5 (x en m, t en s). Quelle est sa position à t = 4 s ?',
      state: { mode: 'axis', step: 'distance' },
      quiz: {
        kind: 'mcq',
        options: ['12 m', '17 m', '32 m', '8 m'],
        answer: 1,
        explain: 'On remplace t par 4 : x(4) = 3 × 4 + 5 = 12 + 5 = 17 m.',
        details: [
          'On remplace **t par 4** dans la loi horaire : x(4) = 3 × 4 + 5.',
          'On calcule d’abord la multiplication : 3 × 4 = 12, puis 12 + 5 = **17 m**.',
          'Les pièges : 12 m, c’est oublier x₀ = 5 m ; 32 m, c’est (3 + 5) × 4 ; 8 m, c’est 3 + 5 sans le temps.',
        ],
      },
    },
    {
      id: 'graphe',
      text: 'Plaçons les points du tableau sur un graphique : t en bas, x en hauteur.',
      say: 'Plaçons les points du tableau sur un graphique : té en bas, ixe en hauteur.',
      state: { mode: 'graph', plot: 'points' },
      minMs: 6500,
    },
    {
      id: 'droite',
      text: 'Ils sont **alignés** : le graphe de x(t) en MRU est une **droite**. Elle part de **x₀ = 2 m**, la position à t = 0 s.',
      say: 'Ils sont alignés : le graphe de ixe de té, en mouvement rectiligne uniforme, est une droite. Elle part de ixe zéro égale deux mètres, la position à té égale zéro seconde.',
      state: { mode: 'graph', plot: 'line' },
      minMs: 9000,
    },
    {
      id: 'pente',
      text: 'Et chaque seconde, elle monte de 4 m : sa **pente**, c’est la **vitesse v**.',
      say: 'Et chaque seconde, elle monte de quatre mètres : sa pente, c’est la vitesse vé.',
      state: { mode: 'graph', plot: 'slope', card: 'slope' },
      minMs: 7000,
    },
    {
      id: 'q-vitesse',
      text: 'Complète la phrase.',
      state: { mode: 'graph', plot: 'slope' },
      quiz: {
        kind: 'fill',
        sentence: 'Pour la loi horaire x(t) = 3t + 5 (x en m, t en s), la vitesse du mobile vaut ___ m/s.',
        bank: ['3', '5', '8', '15'],
        answer: 0,
        explain: 'Dans x(t) = v·t + x₀, la vitesse est le nombre devant t : v = 3 m/s (et x₀ = 5 m).',
        details: [
          'On compare avec **x(t) = v·t + x₀** : le nombre qui multiplie t, c’est la vitesse.',
          'Ici **v = 3 m/s**, et le nombre seul, **5 m**, c’est la position de départ x₀.',
          '8 et 15 viennent de calculs qui mélangent les deux : 3 + 5 et 3 × 5.',
        ],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Règle la vitesse v et la position de départ x₀, et regarde la droite changer.',
      say: 'À toi ! Règle la vitesse vé et la position de départ ixe zéro, et regarde la droite changer.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'retenir',
      text: 'Retenons : MRU = trajectoire droite + vitesse de valeur constante. Le vecteur-vitesse est constant, et x(t) = v·t + x₀.',
      say: 'Retenons : mouvement rectiligne uniforme, c’est une trajectoire droite et une vitesse de valeur constante. Le vecteur-vitesse est constant, et ixe de té égale vé fois té, plus ixe zéro.',
      state: { ...axisEnd, overlay: 'recap' },
      minMs: 11000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque mot à ce qu’il veut dire.',
      state: { ...axisEnd, overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Rectiligne', 'la trajectoire est une droite'],
          ['Uniforme', 'la valeur de la vitesse est constante'],
          ['x₀', 'la position à t = 0 s'],
          ['v', 'la pente de la droite x(t)'],
        ],
        explain: 'Rectiligne : une droite ; uniforme : une vitesse constante ; x₀ : la position de départ ; v : la pente du graphe x(t).',
        details: [
          '**Rectiligne → la trajectoire est une droite** : les points sont alignés.',
          '**Uniforme → la valeur de la vitesse est constante** : les écarts sont égaux.',
          '**x₀ → la position à t = 0 s** : là où la droite coupe l’axe des x.',
          '**v → la pente de la droite x(t)** : de combien x augmente chaque seconde.',
        ],
      },
    },
  ],
};
