/**
 * Scénario : diodes, DEL, diode Zener et lampe (2nde, leçon 9 « dipôles passifs », mini-leçon 2).
 * Même ton que la loi d'Ohm : un grand frère qui explique, mots simples d'abord, mot officiel ensuite.
 * Fil : le résistor (droite) → la diode, son symbole → le clapet → l'élève monte la tension et trouve le seuil →
 * passante / bloquée → à l'envers → non linéaire, dissymétrique → diode idéale → la DEL et sa résistance de
 * protection (exemple du cours : 350 Ω) → la Zener → la lampe (R augmente en chauffant) → le pont de diodes →
 * à retenir → relier.
 */
import type { ExplainerDef } from '../types';
import { DiodeBench, type DiodeState } from '../stages/DiodeBench';

const diode: DiodeState = { part: 'diode', volts: 0 };
const graphDiode: DiodeState = { ...diode, volts: 0.66, graph: 2, graphKind: 'diode' };

export const diodesExplainer: ExplainerDef<DiodeState> = {
  id: 'seconde_c_physique_ch9_p2_diodes',
  title: 'Diodes, DEL et lampe',
  question: 'Pourquoi certains composants ne suivent-ils pas la loi d’Ohm ?',
  Stage: DiodeBench,
  scenes: [
    {
      id: 'intro',
      text: 'Bon. Le résistor, tu le connais : sa courbe est une droite. Aujourd’hui, on rencontre des composants qui ne font pas du tout ça. Et le premier, c’est la **diode**.',
      state: { ...diode },
    },
    {
      id: 'symbole',
      text: 'Regarde son symbole : un triangle qui pointe vers une barre. Le côté du triangle, c’est l’**anode**, A. Le côté de la barre, c’est la **cathode**, K.',
      state: { ...diode, zoom: true, names: true },
      minMs: 4000,
    },
    {
      id: 'clapet',
      text: 'Une diode, c’est comme un **clapet** dans un tuyau. Si l’eau pousse dans le bon sens, le clapet s’ouvre, et l’eau passe.',
      state: { ...diode, overlay: 'valve-open' },
      minMs: 4500,
    },
    {
      id: 'clapet-ferme',
      text: 'Mais si l’eau pousse dans l’autre sens, le clapet se plaque contre son bord : rien ne passe. La diode fait pareil avec le courant.',
      state: { ...diode, overlay: 'valve-closed' },
      minMs: 4500,
    },
    {
      id: 'a-toi',
      text: 'À toi ! Monte la tension aux bornes de la diode, tout doucement, et regarde l’ampèremètre. Va jusqu’à ce que le courant passe.',
      state: { ...diode, graph: 1, graphKind: 'diode' },
      interactive: true,
    },
    {
      id: 'seuil',
      text: 'Tu as vu ? Jusqu’à 0,6 V environ, rien ne passe : la diode est **bloquée**. Puis, d’un coup, le courant monte très vite : elle est **passante**.',
      say: 'Tu as vu ? Jusqu’à zéro virgule six volt environ, rien ne passe : la diode est bloquée. Puis, d’un coup, le courant monte très vite : elle est passante.',
      state: { ...graphDiode, marks: ['regions'] },
      minMs: 5000,
    },
    {
      id: 'tension-seuil',
      text: 'Cette tension de départ, c’est la **tension de seuil**, Us. Pour une diode au silicium, c’est environ 0,6 à 0,7 V. Au germanium, seulement 0,2 à 0,3 V.',
      say: 'Cette tension de départ, c’est la tension de seuil, U s. Pour une diode au silicium, c’est environ zéro virgule six à zéro virgule sept volt. Au germanium, seulement zéro virgule deux à zéro virgule trois volt.',
      state: { ...graphDiode, marks: ['seuil'] },
      minMs: 5000,
    },
    {
      id: 'q-seuil',
      text: 'Complète :',
      state: { ...graphDiode, marks: ['seuil'] },
      quiz: {
        kind: 'fill',
        sentence: 'Une diode au silicium devient passante à partir d’environ ___ .',
        bank: ['0 V', '0,6 V', '6 V', '12 V'],
        answer: 1,
        explain: 'C’est la tension de seuil : environ 0,6 à 0,7 volt pour le silicium. Avant, la diode est bloquée.',
        details: [
          'Sur la courbe : de 0 V jusqu’au seuil, le courant reste à **zéro**. La diode est **bloquée**, comme un interrupteur ouvert.',
          'Au seuil, le courant démarre, puis il monte très vite. La diode est **passante**, et sa tension reste presque à Us.',
          'Pour une diode au **silicium**, Us ≈ **0,6 à 0,7 V**. Pour une diode au germanium, Us ≈ 0,2 à 0,3 V.',
          'Le piège : 0 V, c’est seulement pour la diode **idéale**, un modèle simplifié. Une vraie diode au silicium a besoin d’environ 0,6 V.',
        ],
      },
    },
    {
      id: 'inverse',
      text: 'Maintenant, je retourne la diode. Je pousse fort, 6 volts… et l’ampèremètre reste à zéro. Dans ce sens-là, la diode est **bloquée**.',
      say: 'Maintenant, je retourne la diode. Je pousse fort, six volts… et l’ampèremètre reste à zéro. Dans ce sens-là, la diode est bloquée.',
      state: { ...diode, reversed: true, volts: -6 },
      minMs: 4500,
    },
    {
      id: 'non-lineaire',
      text: 'Donc sa courbe n’est pas une droite : la diode est **non linéaire**. Et elle ne marche pas pareil dans les deux sens : elle est **dissymétrique**. Tout le contraire du résistor !',
      state: { ...diode, volts: 0.66, graph: 2, graphKind: 'diode-neg' },
      minMs: 5000,
    },
    {
      id: 'ideale',
      text: 'Dans beaucoup d’exercices, on simplifie : on prend un seuil de zéro. C’est la **diode idéale** : un interrupteur fermé dans un sens, ouvert dans l’autre.',
      state: { ...diode, volts: 0.66, graph: 2, graphKind: 'diode-neg', marks: ['ideal'] },
      minMs: 4500,
    },
    {
      id: 'q-sens',
      text: 'Vrai ou faux : une diode branchée à l’envers laisse passer un peu de courant, comme un résistor.',
      state: { ...diode, reversed: true, volts: -6 },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'C’est faux : à l’envers, la diode est bloquée. Le courant est pratiquement nul, I = 0.',
        details: [
          'Souviens-toi du **clapet** : quand l’eau pousse dans l’autre sens, il se ferme complètement. Rien ne passe.',
          'Pour la diode, c’est pareil : branchée à l’envers (U_AK négative), elle est **bloquée**. L’ampèremètre affiche 0.',
          'Un résistor, lui, laisse passer le courant dans les deux sens : il est **symétrique**. La diode, non : elle est **dissymétrique**.',
        ],
      },
    },
    {
      id: 'del',
      text: 'La **DEL**, c’est une diode qui s’allume ! Elle aussi a un seuil, mais plus haut : environ 1,8 V pour une rouge, jusqu’à 3,2 V pour une bleue ou une blanche.',
      say: 'La DEL, c’est une diode qui s’allume ! Elle aussi a un seuil, mais plus haut : environ un virgule huit volt pour une rouge, jusqu’à trois virgule deux volts pour une bleue ou une blanche.',
      state: { part: 'led', volts: 1.85 },
      minMs: 4500,
    },
    {
      id: 'protection',
      text: 'Attention : une DEL branchée toute seule sur une pile grille tout de suite. On met toujours une **résistance de protection** en série, pour limiter le courant.',
      state: { part: 'led', volts: 1.85, overlay: 'protection' },
      minMs: 4500,
    },
    {
      id: 'protection-calc',
      text: 'Exemple : une DEL de seuil 2 V, sur une pile de 9 V, avec 20 mA. La résistance reçoit le reste : 9 moins 2, 7 V. Donc R = 7 ÷ 0,020 = **350 Ω**.',
      say: 'Exemple : une DEL de seuil deux volts, sur une pile de neuf volts, avec vingt milliampères. La résistance reçoit le reste : neuf moins deux, sept volts. Donc R égale sept divisé par zéro virgule zéro deux : trois cent cinquante ohms.',
      state: { part: 'led', volts: 1.85, overlay: 'protection-calc' },
      minMs: 7000,
    },
    {
      id: 'q-protection',
      text: 'La même DEL (seuil 2 V), mais sur une pile de 6 V, toujours avec 20 mA. La résistance de protection vaut combien ?',
      say: 'La même DEL, seuil deux volts, mais sur une pile de six volts, toujours avec vingt milliampères. La résistance de protection vaut combien ?',
      state: { part: 'led', volts: 1.85, overlay: 'protection-calc' },
      quiz: {
        kind: 'mcq',
        options: ['100 Ω', '200 Ω', '300 Ω', '400 Ω'],
        answer: 1,
        explain: 'La résistance reçoit 6 moins 2, soit 4 volts. Et 4 divisé par 0,020, ça fait 200 ohms.',
        details: [
          'La pile donne **6 V** en tout. La DEL allumée en garde **2 V** (son seuil). La résistance reçoit le reste : 6 − 2 = **4 V**.',
          'On convertit le courant en ampères : 20 mA = **0,020 A**.',
          'Loi d’Ohm pour la résistance : R = U ÷ I = 4 ÷ 0,020 = **200 Ω**.',
          'Les pièges : 300 Ω, c’est 6 ÷ 0,020 (on a oublié d’enlever les 2 V de la DEL). 100 Ω, c’est 2 ÷ 0,020 (la tension de la DEL au lieu de celle de la résistance). 400 Ω, c’est 8 ÷ 0,020 (on a ajouté au lieu d’enlever).',
        ],
      },
    },
    {
      id: 'zener',
      text: 'La diode **Zener**, elle, on la branche exprès à l’envers. Elle bloque jusqu’à une tension appelée UZ. Puis elle laisse passer, et sa tension reste **fixe**.',
      say: 'La diode Zener, elle, on la branche exprès à l’envers. Elle bloque jusqu’à une tension appelée U Z. Puis elle laisse passer, et sa tension reste fixe.',
      state: { part: 'zener', reversed: true, volts: -5.64, graph: 2, graphKind: 'zener', marks: ['zener'] },
      minMs: 5500,
    },
    {
      id: 'zener-usage',
      text: 'C’est pour ça qu’on l’utilise pour **stabiliser** une tension : même si la pile varie un peu, la Zener garde toujours la même tension à ses bornes.',
      state: { part: 'zener', reversed: true, volts: -5.64 },
      minMs: 4000,
    },
    {
      id: 'q-zener',
      text: 'Une Zener de UZ = 6,8 V est branchée à l’envers et laisse passer le courant. Quelle tension a-t-elle à ses bornes ?',
      say: 'Une Zener de U Z égale six virgule huit volts est branchée à l’envers et laisse passer le courant. Quelle tension a-t-elle à ses bornes ?',
      state: { part: 'zener', reversed: true, volts: -5.64 },
      quiz: {
        kind: 'mcq',
        options: ['0 V', '0,7 V', '6,8 V', '7,5 V'],
        answer: 2,
        explain: 'Quand elle conduit à l’envers, la Zener garde sa tension UZ à ses bornes : 6,8 volts.',
        details: [
          'À l’envers, la Zener reste **bloquée** tant que la tension n’atteint pas UZ.',
          'Quand elle atteint UZ, elle laisse passer le courant, et sa tension **ne bouge plus** : elle reste égale à **UZ = 6,8 V**.',
          'Les pièges : 0,7 V, c’est son seuil dans le **bon sens** (elle marche alors comme une diode normale). 7,5 V, c’est 6,8 + 0,7 : on n’additionne pas les deux.',
        ],
      },
    },
    {
      id: 'lampe',
      text: 'Dernier composant : la **lampe**. Plus on monte la tension, plus le courant passe, plus le filament chauffe… et il brille !',
      state: { part: 'lamp', volts: 6 },
      minMs: 4000,
    },
    {
      id: 'lampe-courbe',
      text: 'Sa courbe passe par zéro, et elle est pareille dans les deux sens : la lampe est **symétrique**. Mais regarde : ce n’est pas une droite, elle se courbe.',
      state: { part: 'lamp', volts: 6, graph: 2, graphKind: 'lamp' },
      minMs: 5000,
    },
    {
      id: 'lampe-r',
      text: 'Pourquoi ? À 1,5 V, la lampe vaut 30 Ω. À 6 V, elle est chaude, et elle vaut 60 Ω. Quand le filament chauffe, sa **résistance augmente**.',
      say: 'Pourquoi ? À un virgule cinq volt, la lampe vaut trente ohms. À six volts, elle est chaude, et elle vaut soixante ohms. Quand le filament chauffe, sa résistance augmente.',
      state: { part: 'lamp', volts: 6, graph: 2, graphKind: 'lamp', marks: ['lamp-r'] },
      minMs: 6000,
    },
    {
      id: 'q-lampe',
      text: 'Vrai ou faux : la lampe à incandescence est linéaire, comme le résistor.',
      state: { part: 'lamp', volts: 6, graph: 2, graphKind: 'lamp' },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'C’est faux : sa courbe n’est pas une droite. Sa résistance augmente quand le filament chauffe, donc elle n’est pas linéaire.',
        details: [
          '« Linéaire », ça veut dire que la courbe I = f(U) est une **droite** qui passe par l’origine. Pour la lampe, la courbe **se courbe**.',
          'Pourquoi : quand le courant augmente, le filament chauffe (effet Joule), et sa **résistance augmente**. À 1,5 V : R = 1,5 ÷ 0,05 = 30 Ω. À 6 V : R = 6 ÷ 0,1 = 60 Ω.',
          'Mais attention : la lampe est quand même **symétrique** (pareille dans les deux sens) et **passive** (sa courbe passe par zéro). Ce qui lui manque, c’est seulement d’être linéaire.',
        ],
      },
    },
    {
      id: 'pont',
      text: 'Un dernier secret : avec 4 diodes en pont, le **pont de Graetz**, le courant de la prise, qui va et vient, ressort toujours dans le même sens. C’est ce que font les chargeurs.',
      say: 'Un dernier secret : avec quatre diodes en pont, le pont de Graetz, le courant de la prise, qui va et vient, ressort toujours dans le même sens. C’est ce que font les chargeurs.',
      state: { ...diode, overlay: 'bridge' },
      minMs: 5500,
    },
    {
      id: 'retenir',
      text: 'Bon, retenons tout ça : la diode passe dans un seul sens, après son seuil. La DEL s’allume, avec sa résistance de protection. La Zener stabilise. Et la lampe freine plus quand elle chauffe.',
      state: { ...diode, overlay: 'recap' },
      minMs: 7000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque composant à ce qu’il fait.',
      state: { ...diode, overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Diode', 'Passe dans un seul sens'],
          ['DEL', 'S’allume après son seuil'],
          ['Diode Zener', 'Garde une tension fixe à l’envers'],
          ['Lampe', 'Sa résistance augmente en chauffant'],
        ],
        explain: 'La diode passe dans un seul sens, la DEL s’allume, la Zener stabilise une tension et la lampe freine plus quand elle chauffe.',
        details: [
          '**Diode → un seul sens** : passante de A vers K après le seuil Us ≈ 0,6 V, bloquée à l’envers.',
          '**DEL → s’allume** après son seuil (1,8 V en rouge à 3,2 V en bleu ou blanc), toujours avec une résistance de protection.',
          '**Zener → tension fixe à l’envers** : quand elle conduit en inverse, sa tension reste à UZ. Elle sert à stabiliser.',
          '**Lampe → R augmente en chauffant** : symétrique, mais non linéaire.',
        ],
      },
    },
  ],
};
