/**
 * Scénario : décibels et diagramme de Bode (LMD, SRIT L2, filtrage, chapitre 2, mini-leçon 4).
 * Explication « ciblée » n° 29 (fondateur, 2026-12-28).
 * Fil : le gain en dB et ses repères → la cascade → 20 log ou 10 log → l'échelle logarithmique → on balaie un passe-bas
 * RC et la courbe se trace → plateau → pente → piège de la coupure → phase → l'élève cherche fc → à retenir → relier.
 * Le filtre dessiné a fc = 1 kHz.
 * Voix : dB = « décibels », fc = « la fréquence de coupure », « √2 » = « racine de deux ».
 */
import type { ExplainerDef } from '../types';
import { BodeStage, type BodeState } from '../stages/BodeStage';

export const bodeExplainer: ExplainerDef<BodeState> = {
  id: 'lmd_srit_l2_filtrage_ch2_p4_bode',
  title: 'Décibels et diagramme de Bode',
  question: 'Comment lire, d’un seul coup d’œil, ce qu’un filtre laisse passer ?',
  Stage: BodeStage,
  scenes: [
    {
      id: 'intro',
      text: 'Un montage change l’amplitude d’un signal : c’est son **gain G**. On le compte en **décibels** : 20 fois le logarithme de G. Amplitude multipliée par 10 : + 20 dB. Par 2 : + 6 dB. Inchangée : 0 dB. Et divisée : des décibels **négatifs**.',
      say: 'Un montage change l’amplitude d’un signal : c’est son gain. On le compte en décibels : vingt fois le logarithme du gain. Amplitude multipliée par dix : plus vingt décibels. Par deux : plus six décibels. Inchangée : zéro décibel. Et divisée : des décibels négatifs.',
      state: { mode: 'db', marks: 'tous', card: 'db' },
      minMs: 18000,
    },
    {
      id: 'q-1000',
      text: 'Un amplificateur multiplie l’amplitude de la tension par 100.',
      state: { mode: 'db', marks: 'tous' },
      quiz: {
        kind: 'fill',
        sentence: 'Son gain vaut ___.',
        bank: ['+ 20 dB', '+ 40 dB', '+ 100 dB', '+ 200 dB'],
        answer: 1,
        explain: 'Multiplier par 100, c’est multiplier par 10 deux fois : + 20 dB puis encore + 20 dB. Par la formule : 20 × log 100 = 20 × 2 = 40.',
        details: ['100 = 10 × 10.', 'Chaque « × 10 » vaut **+ 20 dB**.', 'Total : **+ 40 dB**.'],
      },
    },
    {
      id: 'moins3',
      text: 'Un repère à connaître par cœur : quand l’amplitude est divisée par **√2**, il en reste environ 71 %. Cela fait **− 3 dB**. Tu vas le retrouver sur tous les filtres.',
      say: 'Un repère à connaître par cœur : quand l’amplitude est divisée par racine de deux, il en reste environ soixante et onze pour cent. Cela fait moins trois décibels. Tu vas le retrouver sur tous les filtres.',
      state: { mode: 'db', marks: 'moins3', card: 'moins3' },
      minMs: 10000,
    },
    {
      id: 'cascade',
      text: 'Pourquoi les décibels ? Parce que, le long d’une chaîne, les gains se multiplient, mais les décibels **s’additionnent**. Un amplificateur de + 40 dB, puis un câble de − 12 dB : il reste + 28 dB. Une simple addition.',
      say: 'Pourquoi les décibels ? Parce que, le long d’une chaîne, les gains se multiplient, mais les décibels s’additionnent. Un amplificateur de plus quarante décibels, puis un câble de moins douze : il reste plus vingt-huit décibels. Une simple addition.',
      state: { mode: 'chain', card: 'cascade' },
      minMs: 13000,
    },
    {
      id: 'q-cascade',
      text: 'Un signal traverse un câble de − 8 dB, puis un amplificateur de + 26 dB, puis un filtre de − 3 dB. Quel est le gain total ?',
      state: { mode: 'chain' },
      quiz: {
        kind: 'mcq',
        options: ['+ 37 dB', '− 624 dB', '+ 21 dB', '+ 15 dB'],
        answer: 3,
        explain: 'On additionne avec les signes : − 8 + 26 − 3 = + 15 dB. On ne multiplie jamais des décibels entre eux.',
        details: ['− 8 + 26 = **+ 18**.', '18 − 3 = **+ 15**.', 'Les dB s’**additionnent**, ils ne se multiplient pas.'],
      },
    },
    {
      id: 'puissance',
      text: 'Piège : pour une **tension**, on prend 20 log ; pour une **puissance**, 10 log, car la puissance varie comme le carré de la tension. En radio, on parle souvent en **dBm** : la puissance comparée à 1 milliwatt.',
      say: 'Piège : pour une tension, on prend vingt log ; pour une puissance, dix log, car la puissance varie comme le carré de la tension. En radio, on parle souvent en dé bé èm : la puissance comparée à un milliwatt.',
      state: { mode: 'power', card: 'puissance' },
      minMs: 12000,
    },
    {
      id: 'q-puissance',
      text: 'Un émetteur rayonne 1 000 mW. On veut son niveau par rapport à 1 mW.',
      state: { mode: 'power' },
      quiz: {
        kind: 'fill',
        sentence: 'Ce niveau de puissance vaut ___.',
        bank: ['30 dBm', '60 dBm', '1 000 dBm'],
        answer: 0,
        explain: 'C’est une puissance : 10 × log 1 000 = 10 × 3 = 30 dBm. Avec 20 log, on trouverait 60 : c’est l’erreur classique.',
        details: ['Puissance : on prend **10 log**.', 'log 1 000 = **3**.', '10 × 3 = **30 dBm**.'],
      },
    },
    {
      id: 'log',
      text: 'Maintenant, les fréquences. Sur une règle ordinaire, tout ce qui est grave est écrasé à gauche. Sur une **échelle logarithmique**, chaque fois qu’on multiplie par 10, on avance de la **même largeur** : c’est une **décade**.',
      say: 'Maintenant, les fréquences. Sur une règle ordinaire, tout ce qui est grave est écrasé à gauche. Sur une échelle logarithmique, chaque fois qu’on multiplie par dix, on avance de la même largeur : c’est une décade.',
      state: { mode: 'log', card: 'decade' },
      minMs: 12000,
    },
    {
      id: 'q-decade',
      text: 'Combien de décades y a-t-il entre 50 Hz et 50 kHz ?',
      state: { mode: 'log' },
      quiz: {
        kind: 'mcq',
        options: ['1 000 décades', '2 décades', '3 décades', '5 décades'],
        answer: 2,
        explain: '50 kHz = 50 000 Hz, soit 1 000 fois plus que 50 Hz. Et 1 000 = 10 × 10 × 10 : trois multiplications par 10, donc trois décades.',
        details: ['50 → 500 : **1 décade**.', '500 → 5 000 : **2 décades**.', '5 000 → 50 000 : **3 décades**.'],
      },
    },
    {
      id: 'balayage',
      text: 'Prenons un filtre RC **passe-bas** et montons la fréquence. Regarde la sortie : elle garde sa taille, puis rétrécit de plus en plus. À droite, le gain en dB se trace tout seul : c’est le **diagramme de Bode**.',
      say: 'Prenons un filtre ère cé passe-bas et montons la fréquence. Regarde la sortie : elle garde sa taille, puis rétrécit de plus en plus. À droite, le gain en décibels se trace tout seul : c’est le diagramme de Bode.',
      state: { mode: 'bode', draw: 'sweep' },
      minMs: 14000,
    },
    {
      id: 'plateau',
      text: 'Pour le tracer à la main, deux droites suffisent : les **asymptotes**. Première droite : loin **sous** la fréquence de coupure fc, le filtre laisse tout passer. Le gain reste à **0 dB** : une ligne horizontale.',
      say: 'Pour le tracer à la main, deux droites suffisent : les asymptotes. Première droite : loin sous la fréquence de coupure, le filtre laisse tout passer. Le gain reste à zéro décibel : une ligne horizontale.',
      state: { mode: 'bode', draw: 'plateau', card: 'plateau' },
      minMs: 12000,
    },
    {
      id: 'pente',
      text: 'Deuxième droite : loin **au-dessus** de fc, le gain descend toujours au même rythme. Chaque fois que la fréquence est multipliée par 10, on perd 20 dB : une pente de **− 20 dB par décade**.',
      say: 'Deuxième droite : loin au-dessus de la fréquence de coupure, le gain descend toujours au même rythme. Chaque fois que la fréquence est multipliée par dix, on perd vingt décibels : une pente de moins vingt décibels par décade.',
      state: { mode: 'bode', draw: 'pente', card: 'pente' },
      minMs: 12000,
    },
    {
      id: 'q-pente',
      text: 'Un passe-bas du premier ordre, de gain maximal 0 dB, coupe à fc = 200 Hz. Que vaut environ son gain à 200 kHz ?',
      state: { mode: 'bode', draw: 'plateau' },
      quiz: {
        kind: 'mcq',
        options: ['− 60 dB', '− 40 dB', '− 20 dB', '− 1 000 dB'],
        answer: 0,
        explain: '200 kHz, c’est 1 000 fois fc : trois décades au-dessus. On perd 20 dB à chaque décade : 3 × (− 20) = − 60 dB.',
        details: ['200 000 / 200 = **1 000**.', '1 000, c’est **3 décades**.', '3 × (− 20) = **− 60 dB**.'],
      },
    },
    {
      id: 'coupure',
      text: 'Piège : les deux droites se croisent à fc, à 0 dB. Mais la **vraie courbe** ne passe pas par ce point : à fc, elle est déjà à **− 3 dB**. C’est comme ça qu’on repère fc sur une mesure : 3 dB sous le plateau.',
      say: 'Piège : les deux droites se croisent à la fréquence de coupure, à zéro décibel. Mais la vraie courbe ne passe pas par ce point : elle est déjà à moins trois décibels. C’est comme ça qu’on repère la coupure sur une mesure : trois décibels sous le plateau.',
      state: { mode: 'bode', draw: 'coupure', card: 'coupure' },
      minMs: 14000,
    },
    {
      id: 'q-coupure',
      text: 'Vrai ou faux : on mesure un passe-bas dont le plateau est à + 12 dB. Sa fréquence de coupure est celle où le gain vaut + 9 dB.',
      state: { mode: 'bode', draw: 'sweep' },
      quiz: {
        kind: 'true_false',
        answer: true,
        explain: 'Vrai : la coupure se lit 3 dB sous le plateau, quelle que soit sa hauteur. Ici, 12 − 3 = 9 dB.',
        details: ['Le plateau est à **+ 12 dB**.', 'On descend de **3 dB**.', 'La coupure est à **+ 9 dB**.'],
      },
    },
    {
      id: 'phase',
      text: 'Bode, c’est aussi une deuxième courbe : la **phase**. La sortie prend du retard sur l’entrée. Loin sous fc, aucun retard : 0°. À fc, **− 45°**. Loin au-dessus, on s’approche de **− 90°**, un quart de période.',
      say: 'Bode, c’est aussi une deuxième courbe : la phase. La sortie prend du retard sur l’entrée. Loin sous la coupure, aucun retard : zéro degré. À la coupure, moins quarante-cinq degrés. Loin au-dessus, on s’approche de moins quatre-vingt-dix degrés, un quart de période.',
      state: { mode: 'bode', draw: 'phase', card: 'phase' },
      minMs: 15000,
    },
    {
      id: 'q-phase',
      text: 'Sur un passe-bas du premier ordre, on mesure un retard de phase de 45° entre l’entrée et la sortie. À quelle fréquence est-on ?',
      state: { mode: 'bode', draw: 'coupure' },
      quiz: {
        kind: 'mcq',
        options: ['Très loin sous la coupure', 'À une décade au-dessus de la coupure', 'À la fréquence nulle', 'Exactement à la fréquence de coupure'],
        answer: 3,
        explain: 'La phase vaut − 45° juste à fc : le milieu entre 0° (très basses fréquences) et − 90° (très hautes fréquences).',
        details: ['Très bas : **0°**.', 'À fc : **− 45°**.', 'Très haut : **− 90°**.'],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Pars d’une fréquence très basse, puis monte. Trouve la **coupure**, là où le gain vaut − 3 dB. Ensuite, va exactement **une décade** plus haut et lis le gain.',
      say: 'À toi ! Pars d’une fréquence très basse, puis monte. Trouve la coupure, là où le gain vaut moins trois décibels. Ensuite, va exactement une décade plus haut et lis le gain.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-lab',
      text: 'Un parasite à 10 kHz doit être divisé au moins par 10. On utilise un passe-bas du premier ordre.',
      state: { mode: 'bode', draw: 'pente' },
      quiz: {
        kind: 'fill',
        sentence: 'La fréquence de coupure doit être d’environ ___ au maximum.',
        bank: ['10 kHz', '1 kHz', '100 kHz'],
        answer: 1,
        explain: 'Diviser par 10, c’est − 20 dB : il faut être une décade au-dessus de fc. Donc fc = 10 kHz / 10 = 1 kHz.',
        details: ['÷ 10 correspond à **− 20 dB**.', '− 20 dB : **une décade** au-dessus de fc.', 'fc = 10 kHz / 10 = **1 kHz**.'],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : en cascade, les décibels **s’additionnent**. Un passe-bas du premier ordre, c’est un plateau, puis **− 20 dB par décade**. Et à la coupure : **− 3 dB** et − 45°.',
      say: 'Retenons : en cascade, les décibels s’additionnent. Un passe-bas du premier ordre, c’est un plateau, puis moins vingt décibels par décade. Et à la coupure : moins trois décibels et moins quarante-cinq degrés.',
      state: { mode: 'bode', draw: 'full', overlay: 'recap' },
      minMs: 13000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque situation à sa valeur.',
      state: { mode: 'bode', draw: 'full', overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Amplitude doublée', '+ 6 dB'],
          ['À la fréquence de coupure', '− 3 dB'],
          ['Pente au-dessus de fc', '− 20 dB par décade'],
          ['Puissance de 1 mW', '0 dBm'],
        ],
        explain: 'Doubler l’amplitude ajoute 6 dB. La coupure est 3 dB sous le plateau. Au-dessus, un premier ordre perd 20 dB à chaque décade. Et 1 mW est la référence des dBm : 0 dBm.',
        details: ['× 2 : **+ 6 dB**.', 'Coupure : **− 3 dB**.', 'Pente : **− 20 dB par décade**.', '1 mW : **0 dBm**.'],
      },
    },
  ],
};
