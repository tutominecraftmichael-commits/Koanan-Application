/**
 * Scénario : la conservation de l'énergie mécanique (1re C/D, leçon 9 « Énergie mécanique », mini-leçon 3).
 * Explication « ciblée » n° 14 (fondateur, 2026-12-26).
 * Fil : le rocher du cours (300 kg, falaise de 240 m) → en haut, Em = Ep = 720 kJ → pendant la chute, Ep baisse,
 * Ec monte, Em reste à 720 kJ → pourquoi (théorème de l'énergie cinétique) → au quart de H : Ec = 540 kJ,
 * v = 60 m/s → une bille sur une piste sans frottements : même hauteur → la réaction ne travaille pas → avec
 * frottements, Em diminue → la condition (système conservatif) → piège : ni Ec ni Ep seule → l'élève lâche la
 * bille → à retenir → relier.
 * Voix : « E m », « E c », « E p » sont dits en mots (« l'énergie mécanique »…) ; nombres en toutes lettres.
 */
import type { ExplainerDef } from '../types';
import { EnergyStage, type EnergyState } from '../stages/EnergyStage';

export const energyExplainer: ExplainerDef<EnergyState> = {
  id: 'premiere_c_physique_l09_p03_conservation_energie',
  title: 'L’énergie qui se conserve',
  question: 'Que devient l’énergie d’un rocher qui tombe ?',
  Stage: EnergyStage,
  scenes: [
    {
      id: 'intro',
      text: 'Un **rocher** de 300 kg se détache d’une **falaise** de 240 m et tombe en **chute libre**. Regarde les barres : que devient son **énergie** pendant la chute ?',
      say: 'Un rocher de trois cents kilogrammes se détache d’une falaise de deux cent quarante mètres et tombe en chute libre. Regarde les barres : que devient son énergie pendant la chute ?',
      state: { mode: 'cliff' },
      minMs: 13000,
    },
    {
      id: 'haut',
      text: 'Au départ, le rocher est **immobile** : Ec = 0. Toute son énergie est **potentielle** : Em = Ep = m·g·H = 300 × 10 × 240 = **720 kJ**.',
      say: 'Au départ, le rocher est immobile : son énergie cinétique est nulle. Toute son énergie est potentielle : èm, gé, grand ache, trois cents fois dix fois deux cent quarante, soit sept cent vingt kilojoules.',
      state: { mode: 'cliff', hold: true, card: 'haut' },
      minMs: 14000,
    },
    {
      id: 'echange',
      text: 'Il tombe : son altitude baisse, donc **Ep diminue** ; sa vitesse augmente, donc **Ec augmente**. Et leur somme, l’énergie mécanique **Em**, reste à **720 kJ** du début à la fin !',
      say: 'Il tombe : son altitude baisse, donc l’énergie potentielle diminue ; sa vitesse augmente, donc l’énergie cinétique augmente. Et leur somme, l’énergie mécanique, reste à sept cent vingt kilojoules du début à la fin !',
      state: { mode: 'cliff', card: 'echange' },
      minMs: 16000,
    },
    {
      id: 'q-conservatif',
      text: 'Complète la phrase.',
      state: { mode: 'cliff' },
      quiz: {
        kind: 'fill',
        sentence: 'Un système dont l’énergie mécanique se conserve au cours du mouvement est dit ___.',
        bank: ['dissipatif', 'conservatif', 'statique'],
        answer: 1,
        explain: 'Un système dont l’énergie mécanique reste constante est conservatif. Avec des frottements, il perd de l’énergie : on le dit dissipatif.',
        details: [
          'L’énergie mécanique **ne change pas** : le système est **conservatif**.',
          'Avec des **frottements**, elle diminue : système **dissipatif**.',
          '« Statique » veut dire immobile : rien à voir.',
        ],
      },
    },
    {
      id: 'tec',
      text: 'Pourquoi ? Entre deux positions A et B, le **théorème de l’énergie cinétique** donne ΔEc = W(P). Le travail du poids, c’est l’énergie potentielle **perdue** : donc **EcB + EpB = EcA + EpA**.',
      say: 'Pourquoi ? Entre deux positions, le théorème de l’énergie cinétique dit : la variation d’énergie cinétique égale le travail du poids. Et le travail du poids, c’est l’énergie potentielle perdue. Donc ce que gagne l’énergie cinétique, l’énergie potentielle le perd : la somme ne change pas.',
      state: { mode: 'cliff', card: 'tec' },
      minMs: 18000,
    },
    {
      id: 'q-tec',
      text: 'La conservation de l’énergie mécanique en chute libre se démontre à partir :',
      state: { mode: 'cliff', card: 'tec' },
      quiz: {
        kind: 'mcq',
        options: ['De la seule définition de la vitesse', 'Du théorème de l’énergie cinétique et du lien entre travail du poids et énergie potentielle', 'De la loi d’Ohm', 'De l’équilibre des forces'],
        answer: 1,
        explain: 'ΔEc = W(P) et W(P) = −ΔEp donnent ΔEc + ΔEp = 0, soit EmB = EmA.',
        details: [
          'Théorème de l’énergie cinétique : **ΔEc = W(P)**.',
          'Le travail du poids : **W(P) = −ΔEp**.',
          'Donc **ΔEc + ΔEp = 0** : Em ne change pas.',
        ],
      },
    },
    {
      id: 'quart',
      text: 'Arrêtons l’image au **quart** de la hauteur : H/4 = 60 m. Là, Ep = 300 × 10 × 60 = **180 kJ**. Comme Em vaut toujours 720 kJ : Ec = 720 − 180 = **540 kJ**.',
      say: 'Arrêtons l’image au quart de la hauteur : soixante mètres. Là, l’énergie potentielle vaut trois cents fois dix fois soixante, soit cent quatre-vingts kilojoules. Comme l’énergie mécanique vaut toujours sept cent vingt kilojoules, l’énergie cinétique vaut sept cent vingt moins cent quatre-vingts : cinq cent quarante kilojoules.',
      state: { mode: 'cliff', quarter: true, card: 'quart' },
      minMs: 18000,
    },
    {
      id: 'vitesse',
      text: 'Les **trois quarts** de l’énergie sont devenus cinétiques. Vitesse : ½·m·v² = 540 000 J, donc v = √(2 × 540 000 / 300) = **60 m/s**.',
      say: 'Les trois quarts de l’énergie sont devenus cinétiques. Pour la vitesse : un demi de èm vé carré égale cinq cent quarante mille joules, donc vé égale racine de deux fois cinq cent quarante mille, divisé par trois cents : soixante mètres par seconde.',
      state: { mode: 'cliff', quarter: true, card: 'vitesse' },
      minMs: 16000,
    },
    {
      id: 'q-rocher',
      text: 'Un rocher de 150 kg se détache sans vitesse d’une falaise, à 80 m au-dessus du niveau de la mer pris comme référence (g = 10 N/kg). Son énergie mécanique initiale vaut :',
      say: 'Un rocher de cent cinquante kilogrammes se détache sans vitesse d’une falaise, à quatre-vingts mètres au-dessus du niveau de la mer pris comme référence, avec g égale dix newtons par kilogramme. Son énergie mécanique initiale vaut :',
      state: { mode: 'cliff', hold: true },
      quiz: {
        kind: 'mcq',
        options: ['120 kJ', '12 kJ', '1 200 kJ', '80 kJ'],
        answer: 0,
        explain: 'Lâché sans vitesse : Ec = 0, donc Em = Ep = m g H = 150 × 10 × 80 = 120 000 J = 120 kJ.',
        details: [
          'Sans vitesse : **Ec = 0**.',
          'Em = Ep = **m g H** = 150 × 10 × 80.',
          '= 120 000 J = **120 kJ**.',
        ],
      },
    },
    {
      id: 'piste',
      text: 'Autre cas : une **bille** sur une **piste** qui descend puis remonte, **sans frottements**. Elle remonte toujours **à la même hauteur** : son énergie mécanique ne change pas.',
      state: { mode: 'pipe', card: 'piste' },
      minMs: 14000,
    },
    {
      id: 'reaction',
      text: 'Deux forces agissent : le **poids P** et la **réaction R** de la piste. R est toujours **perpendiculaire** au déplacement : son **travail est nul**. Seul le poids travaille, donc encore **ΔEm = 0**.',
      say: 'Deux forces agissent : le poids et la réaction de la piste. La réaction est toujours perpendiculaire au déplacement : son travail est nul. Seul le poids travaille, donc l’énergie mécanique se conserve encore.',
      state: { mode: 'pipe', forces: true, card: 'reaction' },
      minMs: 17000,
    },
    {
      id: 'q-reaction',
      text: 'Complète la phrase.',
      state: { mode: 'pipe', forces: true },
      quiz: {
        kind: 'fill',
        sentence: 'Sur une piste sans frottements, la réaction de la piste est ___ au déplacement : son travail est nul.',
        bank: ['perpendiculaire', 'parallèle', 'opposée'],
        answer: 0,
        explain: 'Une force perpendiculaire au déplacement ne travaille pas : seule la force du poids travaille, et l’énergie mécanique se conserve.',
        details: [
          'Sans frottements, la réaction est **perpendiculaire** à la piste.',
          'Une force **perpendiculaire** au déplacement a un **travail nul**.',
          'Seul le **poids** travaille : **ΔEm = 0**.',
        ],
      },
    },
    {
      id: 'frottements',
      text: 'Avec des **frottements**, la bille remonte **de moins en moins haut** : une partie de l’énergie part en **chaleur**, et l’énergie mécanique **diminue**. Le système n’est plus conservatif.',
      state: { mode: 'pipe', friction: true, card: 'frottements' },
      minMs: 17000,
    },
    {
      id: 'condition',
      text: 'La condition est donc : **sans frottements**, l’énergie mécanique d’un système se **conserve**, sa variation est **nulle**. Le système est **conservatif** ; le poids est une force **conservative**.',
      state: { mode: 'pipe', card: 'condition' },
      minMs: 15000,
    },
    {
      id: 'q-condition',
      text: 'Vrai ou faux : sur une piste avec des frottements, l’énergie mécanique d’une bille reste constante.',
      state: { mode: 'pipe', friction: true },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux : les frottements transforment une partie de l’énergie en chaleur. L’énergie mécanique se conserve seulement en l’absence de frottements.',
        details: [
          'Avec frottements : la bille remonte **moins haut**.',
          'Une partie de l’énergie part en **chaleur** : **Em diminue**.',
          'Em se conserve **seulement sans frottements**.',
        ],
      },
    },
    {
      id: 'piege',
      text: 'Piège : ce qui se conserve, ce n’est **ni Ec seule, ni Ep seule** : pendant la chute, l’une monte pendant que l’autre descend. C’est leur **somme**, Em = Ec + Ep.',
      say: 'Piège : ce qui se conserve, ce n’est ni l’énergie cinétique seule, ni l’énergie potentielle seule : pendant la chute, l’une monte pendant que l’autre descend. C’est leur somme, l’énergie mécanique.',
      state: { mode: 'cliff', swap: true, card: 'somme' },
      minMs: 16000,
    },
    {
      id: 'q-piege',
      text: 'Dans un système conservatif en chute libre, on peut affirmer que :',
      state: { mode: 'cliff', swap: true },
      quiz: {
        kind: 'mcq',
        options: ['L’énergie cinétique reste constante', 'L’énergie potentielle reste constante', 'Toutes les énergies restent constantes', 'L’énergie mécanique reste constante, Ec et Ep variant en sens opposés'],
        answer: 3,
        explain: 'On retient la conservation de l’énergie mécanique, pas celle de Ec ou de Ep séparément : pendant la chute, Ep diminue et Ec augmente d’autant.',
        details: [
          'Pendant la chute, **Ep diminue**…',
          '… et **Ec augmente d’autant**.',
          'Seule leur somme **Em = Ec + Ep** reste constante.',
        ],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Choisis une hauteur et lâche la bille sans frottements. Recommence depuis une autre hauteur. Puis mets les frottements.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-bille',
      text: 'Une bille de 1 kg est lâchée sans vitesse à 2 m de haut sur une piste sans frottements (g = 10 N/kg). Au point le plus bas de la piste, son énergie cinétique vaut :',
      say: 'Une bille d’un kilogramme est lâchée sans vitesse à deux mètres de haut sur une piste sans frottements, avec g égale dix newtons par kilogramme. Au point le plus bas de la piste, son énergie cinétique vaut :',
      state: { mode: 'pipe' },
      quiz: {
        kind: 'mcq',
        options: ['0 J', '10 J', '20 J', '40 J'],
        answer: 2,
        explain: 'Au départ, Em = Ep = m g h = 1 × 10 × 2 = 20 J. Au point le plus bas, Ep = 0 : toute l’énergie est cinétique, Ec = 20 J.',
        details: [
          'Au départ : Em = **m g h** = 1 × 10 × 2 = **20 J**.',
          'En bas : **Ep = 0**.',
          'Em se conserve : **Ec = 20 J**.',
        ],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : l’énergie mécanique est la somme Ec + Ep. Sans frottements, elle se conserve : le système est conservatif, et on écrit EmA = EmB. Pendant une chute, Ep baisse et Ec monte d’autant. Avec des frottements, Em diminue.',
      say: 'Retenons : l’énergie mécanique est la somme de l’énergie cinétique et de l’énergie potentielle. Sans frottements, elle se conserve : le système est conservatif, et on écrit qu’elle est la même dans les deux positions. Pendant une chute, l’énergie potentielle baisse et l’énergie cinétique monte d’autant. Avec des frottements, l’énergie mécanique diminue.',
      state: { mode: 'cliff', overlay: 'recap' },
      minMs: 18000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque élément à ce qui lui correspond.',
      state: { mode: 'cliff', overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Système conservatif', 'Son énergie mécanique reste constante'],
          ['Condition de conservation', 'Pas de frottements'],
          ['Sans frottements', 'ΔEm = 0'],
          ['Em du rocher de 300 kg lâché de 240 m', '720 kJ'],
        ],
        explain: 'Un système conservatif garde une énergie mécanique constante : sans frottements, ΔEm = 0 et EmA = EmB. Le rocher part sans vitesse : Em = m g H = 300 × 10 × 240 = 720 000 J = 720 kJ. Ce n’est ni Ec ni Ep seule qui se conserve.',
        details: [
          'Conservatif : **Em constante**.',
          'Condition : **pas de frottements**.',
          'Sans frottements : **ΔEm = 0**.',
          'Rocher : m g H = **720 kJ**.',
        ],
      },
    },
  ],
};
