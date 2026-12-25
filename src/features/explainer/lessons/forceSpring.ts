/**
 * Scénario : effets d'une force, caractéristiques et tension d'un ressort (2nde C, leçon 2 « Actions mécaniques ou
 * forces », mini-leçon 1).
 * Fil : Koffi frappe le ballon (mettre en mouvement), un pied le dévie (trajectoire modifiée) : effet dynamique →
 * l'éponge écrasée, le panier retenu : effet statique → auteur / receveur → le vecteur force, ses quatre
 * caractéristiques (échelle 1 cm pour 20 N) → le dynamomètre (newtons) → le ressort : l₀ = 15 cm, 200 g, l = 20 cm,
 * x = 5 cm, tension T = P = 2,0 N → 100, 200, 300 g : T proportionnelle à x, T = k·x, k = 40 N/m → l'élève choisit
 * la masse et la raideur → à retenir → relier.
 * Voix : « effe », « té », « ka », « ixe », « elle », « elle zéro », « newtons par mètre ».
 */
import type { ExplainerDef } from '../types';
import { ForceStage, type ForceState } from '../stages/ForceStage';

const loaded: ForceState = { mode: 'spring', mass: 200, showX: true };

export const forceSpringExplainer: ExplainerDef<ForceState> = {
  id: 'seconde_c_physique_ch2_p1_force_ressort',
  title: 'Les effets d’une force, le ressort',
  question: 'Que fait une force, et comment la mesurer ?',
  Stage: ForceStage,
  scenes: [
    {
      id: 'intro',
      text: 'Le ballon est posé sur le terrain. Koffi le frappe : le ballon part. Son pied a exercé une **force**.',
      state: { mode: 'kick', card: 'question' },
      minMs: 6500,
    },
    {
      id: 'dynamique',
      text: 'Une force peut **mettre en mouvement** un objet qui était immobile : c’est un effet **dynamique**.',
      state: { mode: 'kick', card: 'dyn' },
      minMs: 7000,
    },
    {
      id: 'devie',
      text: 'Le ballon roule… un pied le touche : il change de direction. **Modifier la trajectoire** ou la vitesse, c’est aussi un effet dynamique.',
      state: { mode: 'deviate', card: 'dyn' },
      minMs: 8000,
    },
    {
      id: 'eponge',
      text: 'Maintenant, la main appuie sur une éponge : elle s’écrase. La force la **déforme** : c’est un effet **statique**.',
      state: { mode: 'squash', card: 'stat' },
      minMs: 7500,
    },
    {
      id: 'panier',
      text: 'Et la corde qui retient le panier ? Elle le **maintient en équilibre** : c’est aussi un effet statique.',
      state: { mode: 'squash', hold: true, card: 'stat' },
      minMs: 7000,
    },
    {
      id: 'q-effet',
      text: 'On tire sur un ressort et il s’allonge. Quel est l’effet de la force ?',
      state: { mode: 'squash', card: 'stat' },
      quiz: {
        kind: 'mcq',
        options: ['Un effet statique : le ressort est déformé', 'Un effet dynamique : le ressort est mis en mouvement', 'Aucun effet', 'Un effet dynamique : sa trajectoire change'],
        answer: 0,
        explain: 'Le ressort change de forme (il s’allonge) : la force le déforme. C’est un effet statique.',
        details: [
          'Effet **dynamique** : la force met en mouvement, ou change la vitesse ou la trajectoire.',
          'Effet **statique** : la force **déforme** un objet, ou le **retient** en équilibre.',
          'Le ressort qui s’allonge change de forme : c’est un effet **statique**.',
        ],
      },
    },
    {
      id: 'acteurs',
      text: 'Une force a toujours un **auteur**, celui qui agit (le pied), et un **receveur**, celui qui la subit (le ballon).',
      state: { mode: 'kick', actors: true },
      minMs: 8000,
    },
    {
      id: 'point',
      text: 'Pour la dessiner, on utilise une flèche : le **vecteur force**. D’abord, son **point d’application** : là où le pied touche le ballon.',
      say: 'Pour la dessiner, on utilise une flèche : le vecteur force. D’abord, son point d’application : là où le pied touche le ballon.',
      state: { mode: 'vector', chars: 1 },
      minMs: 8000,
    },
    {
      id: 'direction',
      text: 'Ensuite, sa **direction** : la droite suivant laquelle la force agit.',
      state: { mode: 'vector', chars: 2 },
      minMs: 6000,
    },
    {
      id: 'sens',
      text: 'Puis son **sens** : sur cette droite, la force pousse vers la droite et un peu vers le haut.',
      state: { mode: 'vector', chars: 3 },
      minMs: 6500,
    },
    {
      id: 'intensite',
      text: 'Enfin, son **intensité**, en **newtons** (N). Avec l’échelle 1 cm pour 20 N, une flèche de 3 cm représente 60 N.',
      say: 'Enfin, son intensité, en newtons. Avec l’échelle un centimètre pour vingt newtons, une flèche de trois centimètres représente soixante newtons.',
      state: { mode: 'vector', chars: 4, card: 'newton' },
      minMs: 9000,
    },
    {
      id: 'dynamometre',
      text: 'L’intensité d’une force se mesure avec un **dynamomètre** : un ressort et une graduation en newtons. Ici, il indique 4 N.',
      say: 'L’intensité d’une force se mesure avec un dynamomètre : un ressort et une graduation en newtons. Ici, il indique quatre newtons.',
      state: { mode: 'dyna' },
      minMs: 8000,
    },
    {
      id: 'q-carac',
      text: 'Complète la phrase.',
      state: { mode: 'vector', chars: 4 },
      quiz: {
        kind: 'fill',
        sentence: 'Une force a quatre caractéristiques : son point d’application, sa direction, son sens et son ___.',
        bank: ['intensité', 'vitesse', 'trajectoire', 'auteur'],
        answer: 0,
        explain: 'Point d’application, direction, sens et intensité (en newtons) : les quatre caractéristiques du vecteur force.',
        details: [
          'Le vecteur force se décrit comme tout vecteur : un **point de départ**, une **direction**, un **sens** et une **longueur**.',
          'Pour une force, la longueur représente l’**intensité**, en **newtons** (N).',
          'La vitesse et la trajectoire décrivent un mouvement, pas une force.',
        ],
      },
    },
    {
      id: 'vide',
      text: 'Prenons un ressort accroché. Sans rien, il mesure **l₀ = 15 cm** : c’est sa **longueur à vide**.',
      say: 'Prenons un ressort accroché. Sans rien, il mesure elle zéro égale quinze centimètres : c’est sa longueur à vide.',
      state: { mode: 'spring', mass: 0 },
      minMs: 7000,
    },
    {
      id: 'allonge',
      text: 'On accroche 200 g : il s’allonge et mesure l = 20 cm. Son **allongement** : x = l − l₀ = **5 cm**.',
      say: 'On accroche deux cents grammes : il s’allonge et mesure elle égale vingt centimètres. Son allongement : ixe égale elle moins elle zéro, cinq centimètres.',
      state: { ...loaded, card: 'x' },
      minMs: 9500,
    },
    {
      id: 'tension',
      text: 'Le crochet touche la masse en un seul point : force de contact **localisée**. Le ressort la retient avec sa **tension T**, vers le haut, égale à son poids : 2,0 N.',
      say: 'Le crochet touche la masse en un seul point : force de contact localisée. Le ressort la retient avec sa tension té, vers le haut, égale à son poids : deux newtons.',
      state: { ...loaded, forces: true, card: 'tp' },
      minMs: 11000,
    },
    {
      id: 'mesures',
      text: 'Essayons 100 g, 200 g, 300 g. La tension vaut 1, 2, 3 N, et l’allongement 2,5 ; 5 ; 7,5 cm. Quand T double, x double.',
      say: 'Essayons cent, deux cents, trois cents grammes. La tension vaut un, deux, trois newtons, et l’allongement deux virgule cinq, cinq, sept virgule cinq centimètres. Quand té double, ixe double.',
      state: { mode: 'graph', step: 'points', card: 'prop' },
      minMs: 10000,
    },
    {
      id: 'hooke',
      text: 'Les points forment une droite qui passe par l’origine : T est **proportionnelle** à x. C’est la loi de Hooke : **T = k × x**.',
      say: 'Les points forment une droite qui passe par l’origine : té est proportionnelle à ixe. C’est la loi de Hooke : té égale ka fois ixe.',
      state: { mode: 'graph', step: 'line', card: 'hooke' },
      minMs: 9000,
    },
    {
      id: 'raideur',
      text: 'k = T ÷ x = 2,0 N ÷ 0,05 m = **40 N/m** : la **raideur** du ressort. Attention : x en **mètres** !',
      say: 'Ka égale té divisé par ixe : deux newtons divisé par zéro virgule zéro cinq mètre, quarante newtons par mètre. C’est la raideur du ressort. Attention : ixe en mètres !',
      state: { mode: 'graph', step: 'k', card: 'k' },
      minMs: 10000,
    },
    {
      id: 'q-calcul',
      text: 'Un ressort de raideur k = 50 N/m est tendu par une force T = 2,0 N. Quel est son allongement x ?',
      state: { mode: 'graph', step: 'k', card: 'hooke' },
      quiz: {
        kind: 'mcq',
        options: ['4 cm', '25 cm', '100 cm', '0,4 cm'],
        answer: 0,
        explain: 'T = k × x donc x = T ÷ k = 2,0 ÷ 50 = 0,04 m = 4 cm.',
        details: [
          'On part de **T = k × x**, et on cherche x : **x = T ÷ k**.',
          'x = 2,0 N ÷ 50 N/m = **0,04 m**, soit **4 cm**.',
          'Les pièges : 25 cm, c’est k ÷ T (à l’envers) ; 100 cm, c’est k × T ; 0,4 cm, c’est une erreur de conversion (0,04 m = 4 cm).',
        ],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Choisis la masse accrochée et la raideur k du ressort, et regarde l’allongement.',
      say: 'À toi ! Choisis la masse accrochée et la raideur ka du ressort, et regarde l’allongement.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-raide',
      text: 'Vrai ou faux : plus un ressort est raide (dur à étirer), plus sa raideur k est grande.',
      state: { mode: 'lab' },
      quiz: {
        kind: 'true_false',
        answer: true,
        explain: 'Vrai. Pour une même tension, un ressort raide s’allonge peu : x = T ÷ k est petit, donc k est grand.',
        details: [
          'Avec la même masse, compare deux ressorts : celui qui s’allonge **le moins** est le plus raide.',
          'x = T ÷ k : si x est petit pour le même T, c’est que **k est grand**.',
          'Un ressort mou a donc un petit k, un ressort dur un grand k.',
        ],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : une force a deux sortes d’effets, et quatre caractéristiques. Son intensité est en newtons. Pour un ressort, T = k × x, avec x = l − l₀ en mètres.',
      say: 'Retenons : une force a deux sortes d’effets, et quatre caractéristiques. Son intensité est en newtons. Pour un ressort, té égale ka fois ixe, avec ixe égale elle moins elle zéro, en mètres.',
      state: { ...loaded, overlay: 'recap' },
      minMs: 12000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque mot à ce qu’il veut dire.',
      state: { ...loaded, overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Point d’application', 'là où la force agit sur l’objet'],
          ['Intensité', 'la valeur de la force, en newtons'],
          ['x = l − l₀', 'l’allongement du ressort'],
          ['k', 'la raideur du ressort, en N/m'],
        ],
        explain: 'Le point d’application : où la force agit ; l’intensité : sa valeur en N ; x = l − l₀ : l’allongement ; k : la raideur en N/m.',
        details: [
          '**Point d’application → là où la force agit** : le contact entre l’auteur et le receveur.',
          '**Intensité → la valeur en newtons**, mesurée au dynamomètre.',
          '**x = l − l₀ → l’allongement** : la longueur sous charge moins la longueur à vide.',
          '**k → la raideur**, en N/m : T = k × x.',
        ],
      },
    },
  ],
};
