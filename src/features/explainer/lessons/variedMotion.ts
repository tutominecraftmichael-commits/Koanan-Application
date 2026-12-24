/**
 * Scénario : les mouvements rectilignes variés (2nde C, leçon 1 « Le mouvement », mini-leçon 11).
 * Fil : au feu vert le taxi démarre, écarts 2, 6, 10, 14, 18 m → accéléré, la flèche s'allonge → au feu rouge il
 * freine, 18 → 2 m → ralenti, la flèche raccourcit jusqu'à zéro → trois bandes : sur une droite seule la longueur
 * change → à la verticale : chute accélérée, montée ralentie → l'exercice du cours (τ = 40 ms, 5,0 / 3,8 / 2,6 /
 * 1,4 cm) : ralenti, v₂ = 0,80 m/s → l'élève choisit le mouvement → à retenir → relier.
 * Voix : « aime un aime trois », « vé deux », « tau », unités en toutes lettres.
 */
import type { ExplainerDef } from '../types';
import { VariedStage, type VariedState } from '../stages/VariedStage';

const recapState: VariedState = { mode: 'compare', overlay: 'recap' };

export const variedMotionExplainer: ExplainerDef<VariedState> = {
  id: 'seconde_c_physique_ch1_p11_mouvements_varies',
  title: 'Accéléré ou ralenti ?',
  question: 'Tout droit, mais la vitesse change : comment le voir ?',
  Stage: VariedStage,
  scenes: [
    {
      id: 'intro',
      text: 'Le feu passe au vert : le taxi démarre, sur une route toute droite. Il va de **plus en plus vite**.',
      state: { mode: 'road', motion: 'accel', card: 'question' },
      minMs: 7000,
    },
    {
      id: 'marques',
      text: 'Chaque seconde, une marque. Les écarts **grandissent** : 2 m, 6 m, 10 m, 14 m, 18 m.',
      say: 'Chaque seconde, une marque. Les écarts grandissent : deux mètres, six, dix, quatorze, dix-huit mètres.',
      state: { mode: 'road', motion: 'accel', marks: true },
      minMs: 8000,
    },
    {
      id: 'accelere',
      text: 'Trajectoire droite, vitesse qui augmente : c’est un mouvement **rectiligne accéléré**.',
      state: { mode: 'road', motion: 'accel', marks: true, card: 'accel' },
      minMs: 6500,
    },
    {
      id: 'fleche-longue',
      text: 'Son vecteur-vitesse garde la même direction et le même sens… mais il **s’allonge** à chaque seconde. Au départ, arrêté : pas de flèche du tout.',
      state: { mode: 'road', motion: 'accel', vectors: true },
      minMs: 9000,
    },
    {
      id: 'q-ecarts',
      text: 'Sur une chronophotographie rectiligne, on mesure M₀M₁ = 1 cm, M₁M₂ = 3 cm, M₂M₃ = 5 cm, M₃M₄ = 7 cm. Quel est ce mouvement ?',
      state: { mode: 'road', motion: 'accel', vectors: true },
      quiz: {
        kind: 'mcq',
        options: ['Rectiligne ralenti', 'Rectiligne uniforme', 'Rectiligne accéléré', 'Circulaire uniforme'],
        answer: 2,
        explain: 'Les écarts grandissent (1, 3, 5, 7 cm) pendant des durées égales : le mobile va de plus en plus vite, il accélère.',
        details: [
          'Entre deux points, il s’écoule toujours la **même durée** τ.',
          'Les écarts **grandissent** : 1 cm, puis 3, 5, 7 cm. En une même durée, il fait de plus en plus de chemin.',
          'Trajectoire droite + vitesse qui augmente : **rectiligne accéléré**.',
        ],
      },
    },
    {
      id: 'frein',
      text: 'Au feu rouge suivant, il freine. Les écarts **rétrécissent** : 18 m, 14 m, 10 m, 6 m, 2 m… et il s’arrête.',
      say: 'Au feu rouge suivant, il freine. Les écarts rétrécissent : dix-huit mètres, quatorze, dix, six, deux… et il s’arrête.',
      state: { mode: 'road', motion: 'decel', marks: true },
      minMs: 8500,
    },
    {
      id: 'ralenti',
      text: 'Trajectoire droite, vitesse qui diminue : c’est un mouvement **rectiligne ralenti** (on dit aussi **décéléré**).',
      state: { mode: 'road', motion: 'decel', marks: true, card: 'decel' },
      minMs: 7000,
    },
    {
      id: 'fleche-courte',
      text: 'Cette fois, la flèche **raccourcit** à chaque seconde… jusqu’à disparaître : vitesse nulle, le taxi est arrêté.',
      state: { mode: 'road', motion: 'decel', vectors: true },
      minMs: 8500,
    },
    {
      id: 'trois',
      text: 'Mettons les trois côte à côte. Sur une droite, la flèche garde toujours la même direction et le même sens : seule sa **longueur** change.',
      state: { mode: 'compare' },
      minMs: 9000,
    },
    {
      id: 'q-direction',
      text: 'Vrai ou faux : quand une voiture freine en ligne droite, son vecteur-vitesse change de direction.',
      state: { mode: 'compare' },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux. En ligne droite, la direction reste celle de la route. En freinant, seule la valeur diminue : la flèche raccourcit.',
        details: [
          'La direction du vecteur-vitesse suit la **trajectoire** : ici, une droite, donc elle ne change pas.',
          'Le sens reste aussi le même : la voiture avance toujours, de plus en plus lentement.',
          'Ce qui change, c’est la **valeur** : la flèche **raccourcit**.',
        ],
      },
    },
    {
      id: 'chute',
      text: 'Et à la verticale ? Une bille tombe du balcon, tout droit : les écarts grandissent vers le bas. Elle **accélère**.',
      state: { mode: 'fall', fall: 'drop' },
      minMs: 7500,
    },
    {
      id: 'montee',
      text: 'Une balle lancée vers le haut ? En montant, les écarts rétrécissent : elle **ralentit**. Au sommet, elle s’arrête, puis retombe.',
      state: { mode: 'fall', fall: 'both' },
      minMs: 8500,
    },
    {
      id: 'q-montee',
      text: 'On lance une balle verticalement vers le haut. Pendant qu’elle monte, quel est son mouvement ?',
      state: { mode: 'fall', fall: 'both' },
      quiz: {
        kind: 'mcq',
        options: ['Rectiligne accéléré', 'Rectiligne ralenti', 'Rectiligne uniforme', 'Circulaire'],
        answer: 1,
        explain: 'Elle monte tout droit, de moins en moins vite, jusqu’à s’arrêter au sommet : rectiligne ralenti.',
        details: [
          'La trajectoire est une **droite verticale** : le mouvement est rectiligne.',
          'En montant, les écarts **rétrécissent** : la balle va de moins en moins vite.',
          'Au sommet sa vitesse est nulle, puis elle retombe : à la descente, elle accélère.',
        ],
      },
    },
    {
      id: 'enregistrement',
      text: 'Un exercice type : un enregistrement rectiligne, un point toutes les **τ = 40 ms**. On mesure les écarts à la règle.',
      say: 'Un exercice type : un enregistrement rectiligne, un point toutes les tau égale quarante millisecondes. On mesure les écarts à la règle.',
      state: { mode: 'record', step: 'gaps', card: 'tau' },
      minMs: 8000,
    },
    {
      id: 'verdict',
      text: 'Les écarts diminuent : 5,0 cm, 3,8 cm, 2,6 cm, 1,4 cm. Le mouvement est **rectiligne ralenti**.',
      say: 'Les écarts diminuent : cinq centimètres, trois virgule huit, deux virgule six, un virgule quatre. Le mouvement est rectiligne ralenti.',
      state: { mode: 'record', step: 'verdict' },
      minMs: 8000,
    },
    {
      id: 'v2',
      text: 'Et la vitesse en M₂ ? Point d’avant, point d’après : M₁M₃ = 6,4 cm = 0,064 m, parcourus en 2τ = 0,080 s. Donc v₂ = **0,80 m/s**.',
      say: 'Et la vitesse en aime deux ? Point d’avant, point d’après : aime un aime trois égale six virgule quatre centimètres, soit zéro virgule zéro soixante-quatre mètre, parcourus en deux tau, zéro virgule zéro quatre-vingts seconde. Donc vé deux égale zéro virgule quatre-vingts mètre par seconde.',
      state: { mode: 'record', step: 'v2', card: 'v2' },
      minMs: 12000,
    },
    {
      id: 'q-v3',
      text: 'Complète la phrase.',
      state: { mode: 'record', step: 'v2' },
      quiz: {
        kind: 'fill',
        sentence: 'Sur un enregistrement rectiligne avec τ = 40 ms, on mesure M₂M₃ = 2,6 cm et M₃M₄ = 1,4 cm. La vitesse au point M₃ vaut v₃ = ___ m/s.',
        bank: ['0,50', '1,0', '0,80', '0,05'],
        answer: 0,
        explain: 'M₂M₄ = 2,6 + 1,4 = 4,0 cm = 0,040 m, parcourus en 2τ = 0,080 s : v₃ = 0,040 ÷ 0,080 = 0,50 m/s.',
        details: [
          'Pour v₃, on encadre M₃ : **M₂M₄** = 2,6 + 1,4 = 4,0 cm = **0,040 m**.',
          'La durée de M₂ à M₄, c’est **2τ** = 80 ms = **0,080 s**.',
          'v₃ = 0,040 ÷ 0,080 = **0,50 m/s**. Le piège 1,0 : diviser par τ au lieu de 2τ.',
        ],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Choisis comment roule le taxi, et compare les écarts et les flèches.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'retenir',
      text: 'Retenons : écarts égaux, uniforme ; écarts qui grandissent, accéléré ; écarts qui rétrécissent, ralenti. Sur une droite, seule la longueur de la flèche change.',
      state: recapState,
      minMs: 11000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque observation à ce qu’elle veut dire.',
      state: recapState,
      quiz: {
        kind: 'match',
        pairs: [
          ['des écarts égaux', 'mouvement uniforme'],
          ['des écarts qui grandissent', 'mouvement accéléré'],
          ['des écarts qui rétrécissent', 'mouvement ralenti'],
          ['la direction du vecteur sur une droite', 'elle ne change pas'],
        ],
        explain: 'Écarts égaux : uniforme ; qui grandissent : accéléré ; qui rétrécissent : ralenti. Sur une droite, la direction du vecteur-vitesse ne change jamais.',
        details: [
          '**Des écarts égaux → uniforme** : la même distance à chaque durée τ.',
          '**Des écarts qui grandissent → accéléré** : la flèche s’allonge.',
          '**Des écarts qui rétrécissent → ralenti** : la flèche raccourcit.',
          '**La direction sur une droite → elle ne change pas** : seule la valeur varie.',
        ],
      },
    },
  ],
};
