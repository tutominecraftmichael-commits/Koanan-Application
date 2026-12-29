/**
 * Scénario : machines dithermes et cycle de Carnot (LMD, SRIT L2, thermodynamique, chapitre 4, mini-leçon 2).
 * Explication « ciblée » n° 30 (fondateur, 2026-12-28).
 * Fil : un moteur entre deux sources → son rendement → les quatre étapes du cycle, piston et diagramme ensemble → l'aire
 * est le travail → le rendement maximal → piège des degrés Celsius → le théorème → réfrigérateur → pompe à chaleur →
 * l'élève règle les deux sources → à retenir → relier.
 * Voix : T₁ = « té un », Q₁ = « ku un », W = « le travail », η = « le rendement ».
 */
import type { ExplainerDef } from '../types';
import { CarnotStage, type CarnotState } from '../stages/CarnotStage';

export const carnotExplainer: ExplainerDef<CarnotState> = {
  id: 'lmd_srit_l2_thermo_ch4_p2_carnot',
  title: 'Le cycle de Carnot',
  question: 'Quel est le meilleur moteur possible entre deux températures ?',
  Stage: CarnotStage,
  scenes: [
    {
      id: 'intro',
      text: 'Un moteur thermique travaille entre **deux sources**. Il prend de la chaleur Q₁ à la source chaude, en transforme une partie en **travail** W, et rejette le reste, Q₂, à la source froide. Il ne peut pas tout transformer.',
      say: 'Un moteur thermique travaille entre deux sources. Il prend de la chaleur à la source chaude, en transforme une partie en travail, et rejette le reste à la source froide. Il ne peut pas tout transformer.',
      state: { mode: 'machine', kind: 'moteur', card: 'moteur' },
      minMs: 12000,
    },
    {
      id: 'rendement',
      text: 'Ici, 1 000 MJ entrent et 600 MJ sont rejetés : il reste 400 MJ de travail. Le **rendement**, c’est ce qu’on récupère divisé par ce qu’on a payé : 400 / 1 000, soit **40 %**.',
      say: 'Ici, mille mégajoules entrent et six cents sont rejetés : il reste quatre cents mégajoules de travail. Le rendement, c’est ce qu’on récupère divisé par ce qu’on a payé : quatre cents sur mille, soit quarante pour cent.',
      state: { mode: 'machine', kind: 'moteur', calc: true, card: 'rendement' },
      minMs: 12000,
    },
    {
      id: 'q-rendement',
      text: 'Un moteur reçoit 4 000 J de la source chaude et cède 3 000 J à la source froide. Quel est son rendement ?',
      state: { mode: 'machine', kind: 'moteur' },
      quiz: {
        kind: 'mcq',
        options: ['0,75', '0,33', '0,25', '1,33'],
        answer: 2,
        explain: 'Le travail vaut 4 000 − 3 000 = 1 000 J. On divise par la chaleur reçue : 1 000 / 4 000 = 0,25.',
        details: ['Travail : 4 000 − 3 000 = **1 000 J**.', 'On divise par ce qu’on **reçoit** : 4 000 J.', 'Rendement : **0,25**, soit 25 %.'],
      },
    },
    {
      id: 'etape-1',
      text: 'En 1824, Sadi Carnot imagine le cycle parfait, en **quatre étapes**. Première étape : le gaz touche la source chaude et pousse le piston. Il reçoit de la chaleur, sa température reste T₁ : c’est une **détente isotherme**.',
      say: 'En mille huit cent vingt-quatre, Sadi Carnot imagine le cycle parfait, en quatre étapes. Première étape : le gaz touche la source chaude et pousse le piston. Il reçoit de la chaleur, sa température reste la même : c’est une détente iso-terme.',
      state: { mode: 'cycle', step: 1, card: 'e1' },
      minMs: 14000,
    },
    {
      id: 'etape-2',
      text: 'Deuxième étape : on **isole** le cylindre. Le gaz pousse encore, mais il ne reçoit plus de chaleur. Il puise dans sa propre énergie et **refroidit**, jusqu’à T₂ : c’est une **détente adiabatique**.',
      say: 'Deuxième étape : on isole le cylindre. Le gaz pousse encore, mais il ne reçoit plus de chaleur. Il puise dans sa propre énergie et refroidit, jusqu’à la température froide : c’est une détente adiabatique.',
      state: { mode: 'cycle', step: 2, card: 'e2' },
      minMs: 12000,
    },
    {
      id: 'q-adiabatique',
      text: 'Un gaz pousse un piston dans un cylindre parfaitement isolé.',
      state: { mode: 'cycle', step: 2 },
      quiz: {
        kind: 'fill',
        sentence: 'Pendant cette détente adiabatique, sa température ___.',
        bank: ['baisse', 'reste constante', 'monte'],
        answer: 0,
        explain: 'Le gaz fournit du travail sans recevoir de chaleur : l’énergie vient de lui-même. Il refroidit.',
        details: ['Isolé : **aucune chaleur** reçue.', 'Il pousse : il **donne** du travail.', 'Son énergie baisse : il **refroidit**.'],
      },
    },
    {
      id: 'etape-3',
      text: 'Troisième étape : on colle le cylindre à la source froide et on **comprime** le gaz. La chaleur s’échappe vers la source froide, la température reste T₂ : **compression isotherme**. C’est la chaleur perdue, impossible à éviter.',
      say: 'Troisième étape : on colle le cylindre à la source froide et on comprime le gaz. La chaleur s’échappe vers la source froide, la température reste la même : compression isotherme. C’est la chaleur perdue, impossible à éviter.',
      state: { mode: 'cycle', step: 3, card: 'e3' },
      minMs: 13000,
    },
    {
      id: 'etape-4',
      text: 'Quatrième étape : on isole de nouveau et on finit de comprimer. Sans perdre de chaleur, le gaz **se réchauffe** jusqu’à T₁. **Compression adiabatique** : retour au point de départ, prêt pour un nouveau tour.',
      say: 'Quatrième étape : on isole de nouveau et on finit de comprimer. Sans perdre de chaleur, le gaz se réchauffe jusqu’à la température chaude. Compression adiabatique : retour au point de départ, prêt pour un nouveau tour.',
      state: { mode: 'cycle', step: 4, card: 'e4' },
      minMs: 12000,
    },
    {
      id: 'q-etapes',
      text: 'Dans le cycle de Carnot d’un moteur, pendant quelle étape le gaz cède-t-il de la chaleur ?',
      state: { mode: 'cycle', step: 0 },
      quiz: {
        kind: 'mcq',
        options: ['La détente isotherme, à T₁', 'La détente adiabatique', 'La compression adiabatique', 'La compression isotherme, à T₂'],
        answer: 3,
        explain: 'Le gaz touche la source froide pendant la compression isotherme à T₂ : il lui cède Q₂. Pendant les deux adiabatiques, il n’échange aucune chaleur.',
        details: ['Isotherme à T₁ : il **reçoit** Q₁.', 'Adiabatiques : **aucun** échange de chaleur.', 'Isotherme à T₂ : il **cède** Q₂.'],
      },
    },
    {
      id: 'aire',
      text: 'Voici le tour complet. Le gaz pousse fort quand il est chaud, et on le comprime quand il est froid : c’est plus facile. La différence est gagnée. Sur le diagramme, le **travail fourni** est l’**aire** à l’intérieur du cycle.',
      say: 'Voici le tour complet. Le gaz pousse fort quand il est chaud, et on le comprime quand il est froid : c’est plus facile. La différence est gagnée. Sur le diagramme, le travail fourni est l’aire à l’intérieur du cycle.',
      state: { mode: 'cycle', step: 0, area: true, card: 'aire' },
      minMs: 15000,
    },
    {
      id: 'celsius',
      text: 'Le rendement de ce cycle parfait ne dépend que des deux températures : **1 − T₂ / T₁**. Piège : toujours en **kelvins**. Entre 327 °C et 27 °C, ce n’est pas 0,92, mais 1 − 300 / 600 = **0,50**.',
      say: 'Le rendement de ce cycle parfait ne dépend que des deux températures : un, moins la température froide sur la température chaude. Piège : toujours en kelvins. Entre trois cent vingt-sept degrés et vingt-sept degrés, ce n’est pas zéro virgule quatre-vingt-douze, mais zéro virgule cinq.',
      state: { mode: 'celsius', card: 'celsius' },
      minMs: 15000,
    },
    {
      id: 'q-celsius',
      text: 'Un moteur idéal travaille entre une source chaude à 227 °C et une source froide à 27 °C (on ajoute 273 pour passer en kelvins).',
      state: { mode: 'machine', kind: 'moteur' },
      quiz: {
        kind: 'fill',
        sentence: 'Son rendement maximal vaut ___.',
        bank: ['0,88', '0,40', '0,60', '0,12'],
        answer: 1,
        explain: 'En kelvins : 500 K et 300 K. Donc 1 − 300 / 500 = 0,40. Avec les degrés Celsius, on trouverait 0,88 : faux.',
        details: ['227 + 273 = **500 K**.', '27 + 273 = **300 K**.', '1 − 300 / 500 = **0,40**.'],
      },
    },
    {
      id: 'theoreme',
      text: 'Le **théorème de Carnot** : entre deux sources données, toutes les machines **réversibles** ont le même rendement, quel que soit le gaz. Une machine réelle a des frottements, des pertes : elle est toujours **en dessous**.',
      say: 'Le théorème de Carnot : entre deux sources données, toutes les machines réversibles ont le même rendement, quel que soit le gaz. Une machine réelle a des frottements, des pertes : elle est toujours en dessous.',
      state: { mode: 'theorem', card: 'theoreme' },
      minMs: 13000,
    },
    {
      id: 'q-inventeur',
      text: 'Vrai ou faux : un inventeur annonce un moteur de rendement 0,70 entre une source à 900 K et une source à 300 K. Il se trompe forcément.',
      state: { mode: 'cycle', step: 0 },
      quiz: {
        kind: 'true_false',
        answer: true,
        explain: 'Vrai : le maximum est 1 − 300 / 900 ≈ 0,67. Aucune machine ne peut faire 0,70 entre ces deux sources.',
        details: ['Limite de Carnot : 1 − 300 / 900.', 'Cela fait environ **0,67**.', '0,70 est **au-dessus** : impossible.'],
      },
    },
    {
      id: 'frigo',
      text: 'Tournons la machine à l’envers : on **paie du travail** pour prendre de la chaleur au froid. C’est le **réfrigérateur**. Ici, 100 J de travail retirent 650 J : efficacité **6,5**. Elle peut dépasser 1, car on déplace la chaleur, on ne la crée pas.',
      say: 'Tournons la machine à l’envers : on paie du travail pour prendre de la chaleur au froid. C’est le réfrigérateur. Ici, cent joules de travail retirent six cent cinquante joules : une efficacité de six et demi. Elle peut dépasser un, car on déplace la chaleur, on ne la fabrique pas.',
      state: { mode: 'machine', kind: 'frigo', card: 'frigo' },
      minMs: 14000,
    },
    {
      id: 'q-frigo',
      text: 'L’efficacité maximale d’un réfrigérateur est T₂ / (T₁ − T₂). L’intérieur est à T₂ = 250 K, la cuisine à T₁ = 300 K.',
      state: { mode: 'machine', kind: 'frigo' },
      quiz: {
        kind: 'fill',
        sentence: 'Son efficacité maximale vaut ___.',
        bank: ['0,17', '1,2', '5', '6'],
        answer: 2,
        explain: 'On calcule 250 / (300 − 250) = 250 / 50 = 5 : un joule payé peut retirer jusqu’à cinq joules de l’intérieur.',
        details: ['Écart : 300 − 250 = **50 K**.', 'On divise T₂ : 250 / 50.', 'Efficacité : **5**.'],
      },
    },
    {
      id: 'pac',
      text: 'Même machine, autre but : la **pompe à chaleur**. Cette fois, on veut la chaleur donnée au chaud, Q₁. Elle contient tout : les 650 J pris dehors **et** les 100 J payés, soit 750 J. Efficacité 7,5 : toujours **une unité de plus** que le réfrigérateur.',
      say: 'Même machine, autre but : la pompe à chaleur. Cette fois, on veut la chaleur donnée au chaud. Elle contient tout : les six cent cinquante joules pris dehors, et les cent joules payés, soit sept cent cinquante joules. Efficacité sept et demi : toujours une unité de plus que le réfrigérateur.',
      state: { mode: 'machine', kind: 'pac', card: 'pac' },
      minMs: 15000,
    },
    {
      id: 'q-pac',
      text: 'Entre deux sources, un réfrigérateur idéal a une efficacité de 9. On utilise la même machine comme pompe à chaleur, entre les mêmes sources. Son efficacité vaut :',
      state: { mode: 'machine', kind: 'pac' },
      quiz: {
        kind: 'mcq',
        options: ['10', '8', '9', '0,9'],
        answer: 0,
        explain: 'La pompe à chaleur livre la chaleur prise au froid plus le travail payé. Pour 1 J payé : 9 J + 1 J = 10 J. L’efficacité gagne une unité.',
        details: ['Pris au froid : **9 J** pour 1 J payé.', 'Le joule payé devient aussi de la chaleur.', 'Livré au chaud : **10 J**.'],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Règle les deux températures de ce moteur idéal. Fais monter son rendement à **60 % ou plus**, puis fais-le tomber à **15 % ou moins**. Regarde l’épaisseur des flèches.',
      say: 'À toi ! Règle les deux températures de ce moteur idéal. Fais monter son rendement à soixante pour cent ou plus, puis fais-le tomber à quinze pour cent ou moins. Regarde l’épaisseur des flèches.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-lab',
      text: 'Un moteur idéal travaille entre 600 K et 300 K. Pour améliorer son rendement, tu peux faire un seul changement de 100 K. Lequel est le meilleur ?',
      state: { mode: 'machine', kind: 'moteur' },
      quiz: {
        kind: 'mcq',
        options: ['Chauffer la source chaude à 700 K', 'Refroidir la source froide à 200 K', 'Les deux donnent le même résultat', 'Aucun ne change le rendement'],
        answer: 1,
        explain: 'À 700 K et 300 K : 1 − 300 / 700 ≈ 0,57. À 600 K et 200 K : 1 − 200 / 600 ≈ 0,67. Baisser la source froide rapporte plus, mais en pratique elle est imposée : l’air ou un fleuve.',
        details: ['Au départ : 1 − 300 / 600 = **0,50**.', 'Source chaude à 700 K : environ **0,57**.', 'Source froide à 200 K : environ **0,67**.'],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : le cycle de Carnot, c’est deux **isothermes** et deux **adiabatiques**. Son rendement, 1 − T₂ / T₁ en kelvins, est le **maximum possible**. Toute machine réelle fait moins bien.',
      say: 'Retenons : le cycle de Carnot, c’est deux isothermes et deux adiabatiques. Son rendement, un moins la température froide sur la température chaude, en kelvins, est le maximum possible. Toute machine réelle fait moins bien.',
      state: { mode: 'cycle', step: 0, area: true, overlay: 'recap' },
      minMs: 13000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque élément à ce qui lui correspond.',
      state: { mode: 'cycle', step: 0, overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Moteur idéal', '1 − T₂ / T₁'],
          ['Réfrigérateur idéal', 'T₂ / (T₁ − T₂)'],
          ['Pompe à chaleur idéale', 'T₁ / (T₁ − T₂)'],
          ['Machine réelle', 'Fait toujours moins bien'],
        ],
        explain: 'Ces trois maximums ne dépendent que des températures des sources, en kelvins. Le réfrigérateur veut la chaleur du froid, la pompe à chaleur celle donnée au chaud. Une machine réelle reste en dessous.',
        details: ['Moteur : **1 − T₂ / T₁**.', 'Réfrigérateur : **T₂** en haut.', 'Pompe à chaleur : **T₁** en haut.', 'Réelle : **en dessous** du maximum.'],
      },
    },
  ],
};
