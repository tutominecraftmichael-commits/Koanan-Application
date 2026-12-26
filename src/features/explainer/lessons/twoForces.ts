/**
 * Scénario : équilibre d'un solide soumis à deux forces, types d'équilibre (2nde C, leçon 3 « Équilibre d'un solide
 * soumis à deux forces puis à trois forces », mini-leçon 1).
 * Fil : la lampe du salon immobile → P et T → même droite, même valeur, sens opposés, P + T = 0 (500 g → 5,0 N) →
 * la plaque tirée par deux fils pas alignés tourne jusqu'à l'alignement → le carton de 2 kg sur la table, R = P =
 * 20 N → le bloc de 500 g sur la planche à 30° : R verticale = 5,0 N = Rₙ + f, f = 2,5 N, Rₙ = 4,33 N, vérification
 * par Pythagore → planche savonnée : il glisse → bille au fond d'un bol (stable), sur un bol retourné (instable), sur
 * la table (indifférent) → la règle pendue (G dessous) et le crayon sur sa pointe (G dessus) → l'élève incline la
 * planche → à retenir → relier.
 * Voix : « pé », « té », « ère », « ère ène », « effe », « gé », « aime ».
 */
import type { ExplainerDef } from '../types';
import { TwoForcesStage, type TwoForcesState } from '../stages/TwoForcesStage';

const lamp: TwoForcesState = { mode: 'hang', forces: true, line: true, values: true };

export const twoForcesExplainer: ExplainerDef<TwoForcesState> = {
  id: 'seconde_c_physique_ch3_p1_equilibre_deux_forces',
  title: 'Équilibre sous deux forces',
  question: 'Pourquoi une lampe pendue reste-t-elle immobile ?',
  Stage: TwoForcesStage,
  scenes: [
    {
      id: 'intro',
      text: 'Dans le salon, une lampe pend au plafond, immobile. Elle est **en équilibre** : qu’est-ce qui la retient ?',
      state: { mode: 'hang' },
      minMs: 7000,
    },
    {
      id: 'forces',
      text: 'Deux forces agissent sur elle : son **poids P**, vers le bas, et la **tension T** du fil, vers le haut.',
      say: 'Deux forces agissent sur elle : son poids pé, vers le bas, et la tension té du fil, vers le haut.',
      state: { mode: 'hang', forces: true },
      minMs: 8000,
    },
    {
      id: 'conditions',
      text: 'Pour qu’elle reste immobile, ces deux forces ont la **même droite d’action**, la **même valeur** et des **sens opposés**.',
      state: { mode: 'hang', forces: true, line: true, card: 'cond' },
      minMs: 9000,
    },
    {
      id: 'vecteurs',
      text: 'En vecteurs : **P + T = 0**. Pour une lampe de 500 g : P = 0,5 × 10 = 5,0 N, donc **T = 5,0 N**.',
      say: 'En vecteurs : pé plus té égale zéro. Pour une lampe de cinq cents grammes : pé égale zéro virgule cinq fois dix, cinq newtons, donc té égale cinq newtons.',
      state: { ...lamp, card: 'vec' },
      minMs: 11000,
    },
    {
      id: 'plaque',
      text: 'Expérience : une plaque très légère, tirée par deux fils. **Même valeur**, **sens opposés**… mais pas sur la même droite. Regarde : **elle tourne** !',
      state: { mode: 'plate', turn: true, card: 'turn' },
      minMs: 9500,
    },
    {
      id: 'aligne',
      text: 'Elle s’arrête quand les deux fils sont **sur la même droite**. Là seulement, elle est en équilibre.',
      state: { mode: 'plate', card: 'line' },
      minMs: 7500,
    },
    {
      id: 'q-conditions',
      text: 'Un solide soumis à deux forces seulement est en équilibre. Que peut-on dire de ces deux forces ?',
      state: { mode: 'plate' },
      quiz: {
        kind: 'mcq',
        options: ['Même droite, même valeur, sens opposés', 'Même valeur et même sens', 'Perpendiculaires, de même valeur', 'Même droite, valeurs différentes'],
        answer: 0,
        explain: 'Leur somme est nulle (même valeur, sens opposés) et elles sont sur la même droite, sinon le solide tourne.',
        details: [
          'Somme nulle : les deux forces ont la **même valeur** et des **sens opposés**.',
          'Et la **même droite d’action** : sinon, comme la plaque, le solide **tourne**.',
          'Les pièges : même sens (elles s’ajoutent), perpendiculaires (elles ne se compensent pas).',
        ],
      },
    },
    {
      id: 'table',
      text: 'Un carton de 2 kg posé sur une table : son poids P vers le bas, la réaction R de la table vers le haut. **R = P = m × g = 20 N**.',
      say: 'Un carton de deux kilogrammes posé sur une table : son poids pé vers le bas, la réaction ère de la table vers le haut. Ère égale pé égale aime fois gé : vingt newtons.',
      state: { mode: 'flat', card: 'flat' },
      minMs: 10500,
    },
    {
      id: 'q-fil',
      text: 'Un sac de 1,2 kg pend, immobile, au bout d’une corde (g = 10 N/kg). Quelle est la tension T de la corde ?',
      state: lamp,
      quiz: {
        kind: 'mcq',
        options: ['12 N', '1,2 N', '120 N', '0 N, le sac est immobile'],
        answer: 0,
        explain: 'À l’équilibre, T = P = m × g = 1,2 × 10 = 12 N.',
        details: [
          'Deux forces sur le sac : le **poids P** et la **tension T**.',
          'Il est immobile : **T = P = m × g = 1,2 × 10 = 12 N**.',
          'Les pièges : oublier g (1,2 N), ou croire qu’un objet immobile ne subit aucune force.',
        ],
      },
    },
    {
      id: 'pente',
      text: 'Maintenant, un bloc de bois de 500 g posé sur une planche inclinée à 30°. Il ne glisse pas. Son poids : **P = 5,0 N**.',
      say: 'Maintenant, un bloc de bois de cinq cents grammes posé sur une planche inclinée à trente degrés. Il ne glisse pas. Son poids : pé égale cinq newtons.',
      state: { mode: 'incline', step: 'p' },
      minMs: 9000,
    },
    {
      id: 'reaction',
      text: 'Deux forces seulement : la réaction R de la planche est donc **verticale, vers le haut**, et vaut **5,0 N**, comme P.',
      say: 'Deux forces seulement : la réaction ère de la planche est donc verticale, vers le haut, et vaut cinq newtons, comme pé.',
      state: { mode: 'incline', step: 'r', card: 'rp' },
      minMs: 9000,
    },
    {
      id: 'decomp',
      text: 'On la coupe en deux : **Rₙ**, perpendiculaire à la planche, et **f**, le **frottement**, le long de la planche, vers le haut. **R = Rₙ + f**.',
      say: 'On la coupe en deux : ère ène, perpendiculaire à la planche, et effe, le frottement, le long de la planche, vers le haut. Ère égale ère ène plus effe.',
      state: { mode: 'incline', step: 'decomp', card: 'decomp' },
      minMs: 11500,
    },
    {
      id: 'calcul',
      text: 'f = P × sin 30° = 5,0 × 0,5 = **2,5 N**, et Rₙ = P × cos 30° = 5,0 × 0,866 = **4,33 N**.',
      say: 'Effe égale pé fois sinus trente degrés : cinq fois zéro virgule cinq, deux virgule cinq newtons. Et ère ène égale pé fois cosinus trente degrés : cinq fois zéro virgule huit cent soixante-six, quatre virgule trente-trois newtons.',
      state: { mode: 'incline', step: 'calc', card: 'calc' },
      minMs: 14000,
    },
    {
      id: 'verif',
      text: 'Vérifions avec Pythagore : R = √(4,33² + 2,5²) = √25 = **5,0 N**. C’est bien P !',
      say: 'Vérifions avec Pythagore : ère égale racine de quatre virgule trente-trois au carré plus deux virgule cinq au carré, racine de vingt-cinq : cinq newtons. C’est bien pé !',
      state: { mode: 'incline', step: 'calc', card: 'check' },
      minMs: 11000,
    },
    {
      id: 'lisse',
      text: 'Et si la planche est **savonnée**, lisse ? Plus de frottement : Rₙ seule ne peut pas retenir le bloc. **Il glisse !**',
      say: 'Et si la planche est savonnée, lisse ? Plus de frottement : ère ène seule ne peut pas retenir le bloc. Il glisse !',
      state: { mode: 'incline', smooth: true, card: 'lisse' },
      minMs: 9000,
    },
    {
      id: 'q-lisse',
      text: 'Vrai ou faux : sur une planche inclinée parfaitement lisse, un bloc posé seul, sans fil, peut rester en équilibre.',
      state: { mode: 'incline', smooth: true },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux. Sans frottement, la réaction est perpendiculaire à la planche : rien ne compense la partie du poids qui tire le long de la pente.',
        details: [
          'Sur une planche lisse, la réaction n’a **que Rₙ**, perpendiculaire à la planche.',
          'Le poids, lui, tire en partie **le long de la pente**, vers le bas.',
          'Rien ne s’y oppose : le bloc **glisse**. Pour l’équilibre, il faut des frottements (ou un fil).',
        ],
      },
    },
    {
      id: 'q-r',
      text: 'Complète la phrase.',
      state: { mode: 'incline', step: 'calc' },
      quiz: {
        kind: 'fill',
        sentence: 'Sur une planche inclinée, Rₙ = 12 N et f = 5 N. La réaction totale vaut R = ___ N.',
        bank: ['13', '17', '7', '60'],
        answer: 0,
        explain: 'Rₙ et f sont perpendiculaires : R = √(12² + 5²) = √(144 + 25) = √169 = 13 N.',
        details: [
          'Rₙ et f sont **perpendiculaires** : R est la diagonale, on utilise **Pythagore**.',
          'R = √(144 + 25) = √169 = **13 N**.',
          'Les pièges : 17 (on a additionné), 7 (soustrait), 60 (multiplié).',
        ],
      },
    },
    {
      id: 'stable',
      text: 'Il y a trois sortes d’équilibre. La bille au fond d’un bol : on l’écarte, elle oscille… et **revient**. Équilibre **stable**.',
      state: { mode: 'bowls', show: 1, card: 'stable' },
      minMs: 9000,
    },
    {
      id: 'instable',
      text: 'Sur un bol retourné : un tout petit écart, et elle **s’en va** pour de bon. Équilibre **instable**.',
      state: { mode: 'bowls', show: 2, card: 'instable' },
      minMs: 8000,
    },
    {
      id: 'indifferent',
      text: 'Sur la table : on la pousse, elle **reste là** où elle s’arrête. Équilibre **indifférent**.',
      state: { mode: 'bowls', show: 3, card: 'indiff' },
      minMs: 7500,
    },
    {
      id: 'regle',
      text: 'La règle pendue par un trou, G en dessous : elle revient, **stable**. Le crayon debout sur sa pointe, G au-dessus : il tombe, **instable**.',
      say: 'La règle pendue par un trou, gé en dessous : elle revient, stable. Le crayon debout sur sa pointe, gé au-dessus : il tombe, instable.',
      state: { mode: 'ruler', card: 'g' },
      minMs: 11000,
    },
    {
      id: 'q-type',
      text: 'On roule un peu un cylindre couché sur une table horizontale. Il s’arrête et reste à sa nouvelle place. Quel équilibre est-ce ?',
      state: { mode: 'bowls', show: 3 },
      quiz: {
        kind: 'mcq',
        options: ['Indifférent', 'Stable', 'Instable', 'Ce n’est pas un équilibre'],
        answer: 0,
        explain: 'Il reste en équilibre dans sa nouvelle position : c’est un équilibre indifférent, comme la bille sur la table.',
        details: [
          '**Stable** : il revient. **Instable** : il s’en va.',
          'Ici, il **reste là** où on l’a mis : c’est **indifférent**.',
          'Comme la bille sur la table, ou un ballon sur un sol bien plat.',
        ],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Incline la planche et change la masse du bloc : regarde le frottement f et Rₙ.',
      say: 'À toi ! Incline la planche et change la masse du bloc : regarde le frottement effe et ère ène.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'retenir',
      text: 'Retenons : deux forces en équilibre ont la même droite, la même valeur et des sens opposés. Sur un plan rugueux, R = Rₙ + f. Stable : il revient ; instable : il s’en va ; indifférent : il reste.',
      say: 'Retenons : deux forces en équilibre ont la même droite, la même valeur et des sens opposés. Sur un plan rugueux, ère égale ère ène plus effe. Stable : il revient ; instable : il s’en va ; indifférent : il reste.',
      state: { ...lamp, overlay: 'recap' },
      minMs: 15000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque cas à ce qui lui correspond.',
      state: { ...lamp, overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Deux forces en équilibre', 'même droite, même valeur, sens opposés'],
          ['R = Rₙ + f', 'la réaction d’un plan rugueux'],
          ['La bille au fond d’un bol', 'équilibre stable'],
          ['Le crayon sur sa pointe', 'équilibre instable'],
        ],
        explain: 'Deux forces en équilibre : même droite, même valeur, sens opposés ; R = Rₙ + f sur un plan rugueux ; la bille au fond du bol revient (stable) ; le crayon tombe (instable).',
        details: [
          '**Deux forces en équilibre → même droite, même valeur, sens opposés** : P + T = 0.',
          '**R = Rₙ + f → plan rugueux** : Rₙ perpendiculaire, f le long de la pente.',
          '**La bille au fond d’un bol → stable** : elle revient.',
          '**Le crayon sur sa pointe → instable** : G au-dessus, il tombe.',
        ],
      },
    },
  ],
};
