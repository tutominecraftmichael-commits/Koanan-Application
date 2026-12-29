/**
 * Scénario : verrous et bascules (LMD, SRIT L1, électronique numérique, chapitre 3, mini-leçon 2).
 * Explication « ciblée » n° 28 (fondateur, 2026-12-28).
 * Fil : deux portes NOR en boucle → S met à 1 et le circuit s'en souvient → R remet à 0 → l'état interdit → niveau ou
 * front d'horloge → la bascule D → la bascule JK → sa table d'excitation → le diviseur par 2 → Clear, sans attendre
 * l'horloge → l'élève commande une JK → à retenir → relier.
 * Voix : Q = « ku », S = « esse », R = « ère », D = « dé », J = « ji », K = « ka », NOR = « nor ».
 */
import type { ExplainerDef } from '../types';
import { FlipFlopStage, type FlipFlopState } from '../stages/FlipFlopStage';

export const flipFlopsExplainer: ExplainerDef<FlipFlopState> = {
  id: 'lmd_srit_l1_elecnum_ch3_p2_bascules',
  title: 'Verrous et bascules',
  question: 'Comment un circuit fait-il pour se souvenir d’un 0 ou d’un 1 ?',
  Stage: FlipFlopStage,
  scenes: [
    {
      id: 'intro',
      text: 'Voici le plus petit circuit qui a une **mémoire** : deux portes **NOR**, et la sortie de chacune revient à l’entrée de l’autre. Une porte NOR sort 1 seulement si ses deux entrées sont à 0. Un fil vert porte 1, un fil gris porte 0. Ici, la sortie Q vaut 0.',
      say: 'Voici le plus petit circuit qui a une mémoire : deux portes nor, et la sortie de chacune revient à l’entrée de l’autre. Une porte nor sort un seulement si ses deux entrées sont à zéro. Un fil vert porte un, un fil gris porte zéro. Ici, la sortie ku vaut zéro.',
      state: { mode: 'rs', rs: 'idle0', card: 'nor' },
      minMs: 15000,
    },
    {
      id: 'set',
      text: 'Envoyons 1 sur **S**, comme « Set ». La porte du bas tombe à 0, alors celle du haut passe à 1 : **Q = 1**. Maintenant, S revient à 0… et Q **reste à 1** ! Le circuit s’en souvient.',
      say: 'Envoyons un sur esse, comme set, mettre à un. La porte du bas tombe à zéro, alors celle du haut passe à un : ku vaut un. Maintenant, esse revient à zéro, et ku reste à un ! Le circuit s’en souvient.',
      state: { mode: 'rs', rs: 'set', card: 'set' },
      minMs: 13000,
    },
    {
      id: 'q-memoire',
      text: 'Vrai ou faux : dans un verrou RS à portes NOR, après une impulsion sur S, la sortie Q retombe à 0 dès que S revient à 0.',
      state: { mode: 'rs', rs: 'idle1' },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux : avec S = 0 et R = 0, le verrou garde son état. Q reste à 1 tant qu’on ne demande pas une remise à 0.',
        details: ['S = 1 : Q passe à **1**.', 'S = 0 et R = 0 : **mémoire**.', 'Seul R = 1 remettra Q à 0.'],
      },
    },
    {
      id: 'reset',
      text: 'Pour effacer, on envoie 1 sur **R**, comme « Reset ». La porte du haut tombe à 0 : **Q = 0**. Et quand R revient à 0, Q reste à 0. S met à 1, R remet à 0, et les deux au repos : le verrou **garde**.',
      say: 'Pour effacer, on envoie un sur ère, comme risète. La porte du haut tombe à zéro : la sortie ku vaut zéro. Et quand ère revient à zéro, la sortie ku reste à zéro. Esse met à un, ère remet à zéro. Et si les deux sont au repos, le verrou garde sa valeur.',
      state: { mode: 'rs', rs: 'reset', card: 'reset' },
      minMs: 13000,
    },
    {
      id: 'interdit',
      text: 'Piège : et si S **et** R valent 1 ? Les deux portes tombent à 0. Q et son inverse sont égaux : c’est absurde. Pire, si S et R reviennent à 0 ensemble, on ne sait pas quel état va gagner. C’est l’**état interdit**.',
      say: 'Piège : et si esse et ère valent un tous les deux ? Les deux portes tombent à zéro. La sortie et son inverse sont égales : c’est absurde. Pire, si les deux entrées reviennent à zéro ensemble, on ne sait pas quel état va gagner. C’est l’état interdit.',
      state: { mode: 'rs', rs: 'forbid', card: 'interdit' },
      minMs: 13000,
    },
    {
      id: 'q-interdit',
      text: 'Pourquoi interdit-on S = 1 et R = 1 sur un verrou RS à portes NOR ?',
      state: { mode: 'rs', rs: 'forbid' },
      quiz: {
        kind: 'mcq',
        options: ['Le circuit chauffe et se casse', 'Les deux sorties, qui devraient être inverses, valent 0 toutes les deux', 'Q et son inverse passent à 1 toutes les deux', 'Le verrou garde simplement son ancien état'],
        answer: 1,
        explain: 'Il suffit d’un 1 en entrée pour qu’une porte NOR sorte 0. Avec S = R = 1, les deux portes sortent 0 : les sorties ne sont plus inverses l’une de l’autre.',
        details: ['Un 1 en entrée d’un NOR donne **0** en sortie.', 'Ici, les **deux** portes reçoivent un 1.', 'Q et son inverse valent **0** : contradiction.'],
      },
    },
    {
      id: 'horloge',
      text: 'Dans un vrai système, une **horloge** donne le rythme. Le **verrou** suit D pendant tout le temps où l’horloge est à 1. La **bascule**, elle, ne lit D qu’à l’instant du **front montant**, le passage de 0 à 1. Compare les deux lignes du bas.',
      say: 'Dans un vrai système, une horloge donne le rythme. Le verrou suit l’entrée dé pendant tout le temps où l’horloge est à un. La bascule, elle, ne lit l’entrée qu’à l’instant du front montant, le passage de zéro à un. Compare les deux lignes du bas.',
      state: { mode: 'chrono', chrono: 'latch', card: 'niveau' },
      minMs: 14000,
    },
    {
      id: 'q-niveau',
      text: 'L’horloge est à 1 depuis un moment. L’entrée D change. Lequel réagit tout de suite ?',
      state: { mode: 'chrono', chrono: 'latch' },
      quiz: {
        kind: 'mcq',
        options: ['Le verrou commandé, car il est transparent', 'La bascule sur front montant', 'Les deux en même temps', 'Aucun des deux'],
        answer: 0,
        explain: 'Tant que l’horloge vaut 1, le verrou est transparent : sa sortie suit D. La bascule a déjà lu D au front, elle attend le front suivant.',
        details: ['Verrou : sensible au **niveau**.', 'Bascule : sensible au **front**.', 'Le front est déjà passé : la bascule **attend**.'],
      },
    },
    {
      id: 'bascule-d',
      text: 'Regardons la **bascule D** seule. À chaque front montant, elle prend une photo de D, le point orange, et Q garde cette valeur jusqu’au front suivant. Entre deux fronts, D peut faire ce qu’il veut : **Q ne bouge pas**.',
      say: 'Regardons la bascule dé seule. À chaque front montant, elle prend une photo de l’entrée, le point orange, et la sortie garde cette valeur jusqu’au front suivant. Entre deux fronts, l’entrée peut faire ce qu’elle veut : la sortie ne bouge pas.',
      state: { mode: 'chrono', chrono: 'd', card: 'bascule-d' },
      minMs: 13000,
    },
    {
      id: 'q-photo',
      text: 'Bascule D sur front montant, avec Q = 0. Entre deux fronts, D passe à 1 puis revient à 0. Au front suivant, D vaut 0.',
      state: { mode: 'chrono', chrono: 'd' },
      quiz: {
        kind: 'fill',
        sentence: 'Pendant tout ce temps, la sortie Q ___.',
        bank: ['passe à 1 puis à 0', 'passe à 1 et y reste', 'reste à 0'],
        answer: 2,
        explain: 'La bascule ne regarde D qu’au moment du front. À ce moment-là, D vaut 0 : Q reste à 0. L’impulsion entre les deux fronts est passée inaperçue.',
        details: ['Entre deux fronts : Q **ne bouge pas**.', 'Au front : D vaut **0**.', 'Donc Q reste à **0**.'],
      },
    },
    {
      id: 'jk',
      text: 'La **bascule JK** est la plus complète. J seul à 1 : Q passe à 1. K seul à 1 : Q passe à 0. Les deux à 0 : elle garde. Et les deux à 1, plus d’état interdit : Q **s’inverse** à chaque front.',
      say: 'La bascule ji ka est la plus complète. Ji seul à un : la sortie passe à un. Ka seul à un : la sortie passe à zéro. Les deux à zéro : elle garde. Et les deux à un, plus d’état interdit : la sortie s’inverse à chaque front.',
      state: { mode: 'chrono', chrono: 'jk', card: 'jk' },
      minMs: 14000,
    },
    {
      id: 'q-jk',
      text: 'Une bascule JK est à Q = 1. On garde J = 1 et K = 1, et l’horloge donne trois fronts actifs.',
      state: { mode: 'chrono', chrono: 'jk' },
      quiz: {
        kind: 'fill',
        sentence: 'Après ces trois fronts, Q vaut ___.',
        bank: ['1', '0', 'un état interdit'],
        answer: 1,
        explain: 'Avec J = K = 1, Q s’inverse à chaque front : 1 au départ, puis 0, puis 1, puis 0.',
        details: ['Premier front : Q passe à **0**.', 'Deuxième front : Q revient à **1**.', 'Troisième front : Q repasse à **0**.', 'L’état interdit n’existe **pas** sur une JK.'],
      },
    },
    {
      id: 'excitation',
      text: 'Pour concevoir un compteur, on fait l’inverse : on sait ce que Q doit faire, et on cherche J et K. Pour aller de 0 à 1, il faut J = 1, et K n’importe quoi : on écrit **X**. L’astuce : si Q vaut 0, c’est **J** qui décide ; si Q vaut 1, c’est **K**.',
      say: 'Pour concevoir un compteur, on fait l’inverse : on sait ce que la sortie doit faire, et on cherche ji et ka. Pour aller de zéro à un, il faut ji à un, et ka n’importe quoi : on écrit une croix. L’astuce : si la sortie vaut zéro, c’est ji qui décide ; si elle vaut un, c’est ka.',
      state: { mode: 'excit', card: 'excitation' },
      minMs: 17000,
    },
    {
      id: 'q-excitation',
      text: 'Une bascule JK doit passer de Q = 1 à Q = 0 au prochain front. Que faut-il sur ses entrées ?',
      state: { mode: 'chrono', chrono: 'jk' },
      quiz: {
        kind: 'mcq',
        options: ['J = 1 et K quelconque', 'J = 0 obligatoirement, K = 0', 'J quelconque et K = 0', 'J quelconque et K = 1'],
        answer: 3,
        explain: 'On part de Q = 1, donc c’est K qui décide. K = 1 remet à 0 si J = 0, et inverse si J = 1 : dans les deux cas, Q passe à 0.',
        details: ['Q vaut 1 : c’est **K** qui décide.', 'J = 0, K = 1 : **mise à 0**.', 'J = 1, K = 1 : **inverse**, donc 0 aussi.'],
      },
    },
    {
      id: 'diviseur',
      text: 'Une astuce très utilisée : relier D à l’**inverse de Q**. À chaque front, Q prend sa valeur inverse. Il faut donc **deux** périodes d’horloge pour un aller-retour de Q : la fréquence est **divisée par 2**.',
      say: 'Une astuce très utilisée : relier l’entrée dé à l’inverse de la sortie. À chaque front, la sortie prend sa valeur inverse. Il faut donc deux périodes d’horloge pour un aller-retour : la fréquence est divisée par deux.',
      state: { mode: 'chrono', chrono: 'div', card: 'diviseur' },
      minMs: 13000,
    },
    {
      id: 'q-diviseur',
      text: 'On met deux bascules à la suite, chacune montée en diviseur par 2. L’horloge d’entrée est à 20 MHz.',
      state: { mode: 'chrono', chrono: 'div' },
      quiz: {
        kind: 'fill',
        sentence: 'À la sortie de la deuxième, la fréquence vaut ___.',
        bank: ['5 MHz', '10 MHz', '20 MHz', '40 MHz'],
        answer: 0,
        explain: 'La première bascule donne 20 / 2 = 10 MHz. La deuxième divise encore : 10 / 2 = 5 MHz. C’est le début d’un compteur.',
        details: ['Première bascule : **10 MHz**.', 'Deuxième bascule : **5 MHz**.', 'Deux diviseurs par 2 divisent par **4**.'],
      },
    },
    {
      id: 'clear',
      text: 'Dernier point : l’entrée **Clear**. Elle est active à 0. Dès qu’elle passe à 0, Q tombe à 0 **tout de suite**, sans attendre l’horloge, et y reste. L’entrée **Preset** fait pareil, mais pour mettre à 1. Elles sont **prioritaires**.',
      say: 'Dernier point : l’entrée clire, pour effacer. Elle est active à zéro. Dès qu’elle passe à zéro, la sortie tombe à zéro tout de suite, sans attendre l’horloge, et y reste. L’entrée prisète fait pareil, mais pour mettre à un. Elles sont prioritaires.',
      state: { mode: 'chrono', chrono: 'clear', card: 'clear' },
      minMs: 14000,
    },
    {
      id: 'q-clear',
      text: 'Vrai ou faux : sur une bascule D dont l’entrée Clear, active à 0, est maintenue à 0, un front montant d’horloge avec D = 1 fait passer Q à 1.',
      state: { mode: 'chrono', chrono: 'clear' },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux : Clear est prioritaire. Tant qu’elle est à 0, elle est active et Q reste à 0, quels que soient D et l’horloge.',
        details: ['Clear est **asynchrone** : elle n’attend pas l’horloge.', 'Elle est **prioritaire** sur D.', 'Clear à 0 : Q reste à **0**.'],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Règle J et K, puis envoie un **front d’horloge**. Obtiens les quatre comportements de la bascule JK : mise à 1, mémoire, mise à 0, et inverse.',
      say: 'À toi ! Règle ji et ka, puis envoie un front d’horloge. Obtiens les quatre comportements de la bascule : mise à un, mémoire, mise à zéro, et inverse.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-lab',
      text: 'Tu veux qu’une bascule JK garde sa valeur, que Q soit à 0 ou à 1. Quel réglage choisis-tu ?',
      state: { mode: 'chrono', chrono: 'jk' },
      quiz: {
        kind: 'mcq',
        options: ['J = 1 et K = 1', 'J = 1 et K = 0', 'J = 0 et K = 0', 'J = 0 et K = 1'],
        answer: 2,
        explain: 'Avec J = 0 et K = 0, la bascule garde son état à chaque front, quel qu’il soit : c’est la mémoire.',
        details: ['J = 1 pousse vers **1**.', 'K = 1 pousse vers **0**.', 'Aucun des deux : elle **garde**.'],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : un verrou réagit au **niveau** de l’horloge, une bascule à son **front**. La D recopie, la JK garde, met à 1, met à 0 ou s’inverse. Et Clear et Preset passent **avant** l’horloge.',
      say: 'Retenons : un verrou réagit au niveau de l’horloge, une bascule à son front. La bascule dé recopie, la bascule ji ka garde, met à un, met à zéro ou s’inverse. Et clire et prisète passent avant l’horloge.',
      state: { mode: 'chrono', chrono: 'd', overlay: 'recap' },
      minMs: 13000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque élément à son comportement.',
      state: { mode: 'chrono', chrono: 'd', overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Bascule D', 'Recopie son entrée au front'],
          ['JK avec J = K = 1', 'S’inverse à chaque front'],
          ['Verrou commandé', 'Suit D tant que l’horloge est à 1'],
          ['Entrée Clear active', 'Met Q à 0 sans attendre'],
        ],
        explain: 'La bascule D prend une photo de D au front. La JK s’inverse quand ses deux entrées sont à 1. Le verrou, lui, est transparent pendant tout le niveau haut. Clear agit immédiatement, avant l’horloge.',
        details: ['Bascule D : **recopie** au front.', 'J = K = 1 : **inverse**.', 'Verrou : sensible au **niveau**.', 'Clear : **immédiate**.'],
      },
    },
  ],
};
