/**
 * Scénario : les étapes de la mitose et la cytodiérèse (2nde C, SVT, leçon 9 « La division cellulaire »,
 * mini-leçon 1). Explication « ciblée » n° 18 (fondateur, 2026-12-26).
 * Fil : la cellule avant la division (chromatine, noyau, centrosome) → la mitose en entier (2n → 2n) → prophase →
 * un chromosome de près (2 chromatides, centromère) → métaphase (plaque équatoriale) → anaphase → l'étape clé (le
 * centromère se coupe) → télophase (deux noyaux) → cytodiérèse animale (étranglement) → cellule végétale (calottes
 * polaires, paroi) → cytodiérèse végétale (phragmoplaste, nouvelle paroi) → les 4 cellules d'oignon du cours rangées
 * P-M-A-T → piège : 2n → 2n → l'élève fait avancer la mitose → à retenir → relier.
 * Voix : nombres en lettres, « deux n » jamais lu (on dit « quatre chromosomes »).
 */
import type { ExplainerDef } from '../types';
import { MitosisStage, type MitosisState } from '../stages/MitosisStage';

export const mitosisExplainer: ExplainerDef<MitosisState> = {
  id: 'seconde_c_svt_ch9_p1_mitose',
  title: 'Une cellule devient deux',
  question: 'Comment une cellule se divise-t-elle en deux cellules identiques ?',
  Stage: MitosisStage,
  scenes: [
    {
      id: 'intro',
      text: 'Voici une cellule **animale** avant sa division. Dans son **noyau**, l’ADN forme de fins filaments : la **chromatine**. Pour bien voir, elle n’a que **4 chromosomes** (2n = 4) ; chez l’Homme, il y en a 46.',
      say: 'Voici une cellule animale avant sa division. Dans son noyau, l’a-dé-ène forme de fins filaments : la chromatine. Pour bien voir, elle n’a que quatre chromosomes ; chez l’Homme, il y en a quarante-six.',
      state: { mode: 'cell', from: 0, to: 0, marks: ['chromatine', 'noyau', 'centrosome'], card: 'cellule' },
      minMs: 14000,
    },
    {
      id: 'mitose',
      text: 'La **mitose** : une cellule mère donne **deux cellules filles**, identiques entre elles et identiques à la mère. Elles gardent le **même nombre de chromosomes** : 2n → 2n. Elle se fait en **4 phases**.',
      say: 'La mitose : une cellule mère donne deux cellules filles, identiques entre elles et identiques à la mère. Elles gardent le même nombre de chromosomes. Elle se fait en quatre phases.',
      state: { mode: 'cell', from: 0, to: 5, dur: 16, stillP: 2.6, card: 'mitose' },
      minMs: 18000,
    },
    {
      id: 'prophase',
      text: '**Prophase**, la plus longue : le noyau gonfle et la chromatine se **condense** en chromosomes bien visibles. Les deux **centrosomes** partent vers les pôles, entourés d’**asters**, et le **fuseau** se construit. À la fin, l’**enveloppe du noyau** disparaît.',
      state: { mode: 'cell', from: 0, to: 0.98, dur: 7, marks: ['aster', 'fuseau'], card: 'prophase' },
      minMs: 18000,
    },
    {
      id: 'chromosome',
      text: 'Regarde un chromosome de près : il est fait de **deux chromatides sœurs**, identiques, réunies par le **centromère**. Son ADN a été **copié** avant la mitose.',
      say: 'Regarde un chromosome de près : il est fait de deux chromatides sœurs, identiques, réunies par le centromère. Son a-dé-ène a été copié avant la mitose.',
      state: { mode: 'chromo', card: 'chromosome' },
      minMs: 12000,
    },
    {
      id: 'q-chromo',
      text: 'Pendant la prophase et la métaphase, un chromosome est formé :',
      state: { mode: 'chromo' },
      quiz: {
        kind: 'mcq',
        options: ['D’une seule chromatide', 'De quatre morceaux séparés, sans centromère', 'D’une boucle fermée', 'De 2 chromatides sœurs unies par un centromère'],
        answer: 3,
        explain: 'L’ADN a été copié avant la mitose : chaque chromosome a deux chromatides sœurs identiques, réunies par le centromère.',
        details: ['Avant la mitose, l’ADN est **copié**.', 'Chaque chromosome a **2 chromatides sœurs**.', 'Elles sont unies par le **centromère**.'],
      },
    },
    {
      id: 'metaphase',
      text: '**Métaphase** : les chromosomes sont **le plus condensés**. Le fuseau s’accroche à leurs **centromères** et les aligne au milieu de la cellule : c’est la **plaque équatoriale**.',
      state: { mode: 'cell', from: 1, to: 1.98, dur: 5, marks: ['plaque'], card: 'metaphase' },
      minMs: 14000,
    },
    {
      id: 'q-metaphase',
      text: 'Complète la phrase.',
      state: { mode: 'cell', from: 1.95, to: 1.95, marks: ['plaque'] },
      quiz: {
        kind: 'fill',
        sentence: 'À la métaphase, les centromères des chromosomes s’alignent sur la plaque ___.',
        bank: ['polaire', 'équatoriale', 'nucléaire'],
        answer: 1,
        explain: 'Au milieu de la cellule, à égale distance des deux pôles, les centromères forment la plaque équatoriale.',
        details: ['Métaphase : les chromosomes s’**alignent**.', 'Au milieu de la cellule : la plaque **équatoriale**.', 'Ils y sont **le plus condensés**.'],
      },
    },
    {
      id: 'anaphase',
      text: '**Anaphase** : chaque **centromère se coupe** en deux. Les deux chromatides se séparent et deviennent deux **chromosomes simples**. Tirés par le fuseau, deux lots identiques partent vers les **deux pôles**.',
      state: { mode: 'cell', from: 2, to: 2.98, dur: 5, stillP: 2.6, card: 'anaphase' },
      minMs: 15000,
    },
    {
      id: 'cle',
      text: 'C’est l’**étape clé** : un chromosome à **2 chromatides** devient **2 chromosomes à 1 chromatide**. Chaque pôle reçoit **un exemplaire de chaque** chromosome : les deux lots sont identiques.',
      say: 'C’est l’étape clé : un chromosome à deux chromatides devient deux chromosomes à une chromatide. Chaque pôle reçoit un exemplaire de chaque chromosome : les deux lots sont identiques.',
      state: { mode: 'chromo', split: true, card: 'cle' },
      minMs: 15000,
    },
    {
      id: 'q-anaphase',
      text: 'Quel événement marque le début de l’anaphase ?',
      state: { mode: 'chromo', split: true },
      quiz: {
        kind: 'mcq',
        options: [
          'La coupure des centromères et la séparation des chromatides sœurs',
          'La disparition de l’enveloppe du noyau',
          'L’alignement des chromosomes sur la plaque équatoriale',
          'La formation d’une nouvelle paroi',
        ],
        answer: 0,
        explain: 'L’anaphase commence quand chaque centromère se coupe : les chromatides sœurs se séparent et partent vers des pôles opposés.',
        details: ['Chaque **centromère** se coupe.', 'Les chromatides sœurs **se séparent**.', 'Elles partent vers les **pôles**.'],
      },
    },
    {
      id: 'telophase',
      text: '**Télophase** : arrivés aux pôles, les chromosomes se **décondensent** et redeviennent de la chromatine. Le fuseau disparaît, une **enveloppe** se reforme autour de chaque lot, les **nucléoles** réapparaissent : la cellule a **deux noyaux**.',
      state: { mode: 'cell', from: 3, to: 3.98, dur: 5, stillP: 3.95, card: 'telophase' },
      minMs: 16000,
    },
    {
      id: 'q-telophase',
      text: 'Complète la phrase.',
      state: { mode: 'cell', from: 3.97, to: 3.97 },
      quiz: {
        kind: 'fill',
        sentence: 'L’enveloppe nucléaire et les nucléoles réapparaissent à la ___.',
        bank: ['prophase', 'métaphase', 'télophase'],
        answer: 2,
        explain: 'En télophase, une nouvelle enveloppe se forme autour de chaque lot de chromosomes et les nucléoles réapparaissent : deux noyaux.',
        details: ['Les chromosomes se **décondensent**.', 'L’**enveloppe** et les **nucléoles** réapparaissent.', 'Résultat : **deux noyaux**.'],
      },
    },
    {
      id: 'cyto-animale',
      text: 'Puis le cytoplasme se partage : c’est la **cytodiérèse**. Chez la cellule animale, un **anneau contractile** serre le milieu de la cellule : un **étranglement** la coupe en deux.',
      state: { mode: 'cell', from: 3.5, to: 5, dur: 5, stillP: 4.6, marks: ['anneau'], card: 'cytoA' },
      minMs: 14000,
    },
    {
      id: 'vegetale',
      text: 'Chez la cellule **végétale**, les phases sont les mêmes. Mais il n’y a **pas de centrosome** : le fuseau part des **calottes polaires**. Et une **paroi** rigide entoure la cellule.',
      state: { mode: 'cell', plant: true, from: 0, to: 1.98, dur: 8, stillP: 1.7, marks: ['calotte', 'paroi'], card: 'vegetal' },
      minMs: 14000,
    },
    {
      id: 'q-calottes',
      text: 'Complète la phrase.',
      state: { mode: 'cell', plant: true, from: 1.7, to: 1.7, marks: ['calotte'] },
      quiz: {
        kind: 'fill',
        sentence: 'Chez la cellule végétale, sans centrosomes, les pôles du fuseau sont formés par les calottes ___.',
        bank: ['polaires', 'nucléaires', 'stomatiques'],
        answer: 0,
        explain: 'Les cellules végétales n’ont pas de centrosome : leur fuseau s’organise à partir des calottes polaires.',
        details: ['Cellule végétale : **pas de centrosome**.', 'Les pôles du fuseau : les **calottes polaires**.', 'Chez l’animal : les **centrosomes** et leurs asters.'],
      },
    },
    {
      id: 'cyto-vegetale',
      text: 'La paroi empêche tout étranglement. Des **vésicules** se rassemblent au centre et fusionnent : le **phragmoplaste**. Il s’étend **du centre vers les bords** et forme une **nouvelle paroi** entre les deux cellules filles.',
      state: { mode: 'cell', plant: true, from: 3.5, to: 5, dur: 6, stillP: 4.5, marks: ['phragmo'], card: 'cytoV' },
      minMs: 16000,
    },
    {
      id: 'q-cyto',
      text: 'Chez la cellule végétale, la cytodiérèse se fait :',
      state: { mode: 'cell', plant: true, from: 5, to: 5 },
      quiz: {
        kind: 'mcq',
        options: ['Par un étranglement, comme chez l’animal', 'Par l’éclatement de la paroi', 'Par une nouvelle paroi construite du centre vers les bords', 'Sans partage du cytoplasme'],
        answer: 2,
        explain: 'La paroi rigide empêche l’étranglement : des vésicules fusionnent au centre (phragmoplaste) et la nouvelle paroi s’étend vers les bords.',
        details: ['La paroi est **rigide** : pas d’étranglement.', 'Les vésicules forment le **phragmoplaste**.', 'La nouvelle paroi pousse **du centre vers les bords**.'],
      },
    },
    {
      id: 'ordre',
      text: 'Dans une racine d’**oignon**, on observe 4 cellules en division. On les range : **prophase** (cellule 3), **métaphase** (1), **anaphase** (2), **télophase** (4). Retiens : **P-M-A-T**.',
      say: 'Dans une racine d’oignon, on observe quatre cellules en division. On les range : prophase, la cellule trois ; métaphase, la une ; anaphase, la deux ; télophase, la quatre. Retiens les initiales : pé, èm, a, té.',
      state: { mode: 'order', card: 'ordre' },
      minMs: 16000,
    },
    {
      id: 'q-ordre',
      text: 'Quel ordre décrit la succession des phases de la mitose ?',
      state: { mode: 'order' },
      quiz: {
        kind: 'mcq',
        options: [
          'Métaphase → Prophase → Télophase → Anaphase',
          'Prophase → Métaphase → Anaphase → Télophase',
          'Prophase → Anaphase → Métaphase → Télophase',
          'Anaphase → Télophase → Prophase → Métaphase',
        ],
        answer: 1,
        explain: 'Prophase (les chromosomes se forment), métaphase (alignement), anaphase (séparation), télophase (deux noyaux) : P-M-A-T.',
        details: ['**P**rophase : les chromosomes se forment.', '**M**étaphase : la plaque équatoriale.', '**A**naphase, puis **T**élophase.'],
      },
    },
    {
      id: 'piege',
      text: 'Piège : on ne divise **pas** le nombre de chromosomes par deux ! On sépare les **chromatides**. Chaque cellule fille garde **4 chromosomes**, autant que la mère, mais à **une** chromatide.',
      say: 'Piège : on ne divise pas le nombre de chromosomes par deux ! On sépare les chromatides. Chaque cellule fille garde quatre chromosomes, autant que la mère, mais à une chromatide.',
      state: { mode: 'bilan', card: 'piege' },
      minMs: 14000,
    },
    {
      id: 'q-bilan',
      text: 'Une cellule de racine d’oignon (2n = 16) fait une mitose. Chaque cellule fille contient :',
      say: 'Une cellule de racine d’oignon, à seize chromosomes, fait une mitose. Chaque cellule fille contient :',
      state: { mode: 'bilan' },
      quiz: {
        kind: 'mcq',
        options: ['16 chromosomes à 1 chromatide', '8 chromosomes à 1 chromatide', '16 chromosomes à 2 chromatides', '32 chromosomes à 1 chromatide'],
        answer: 0,
        explain: 'La mitose conserve le nombre de chromosomes : 2n = 16 dans chaque cellule fille, chacun à une chromatide après l’anaphase.',
        details: ['La mitose garde **2n** : ici **16**.', 'Les chromatides ont été **séparées** à l’anaphase.', 'Donc **16 chromosomes à 1 chromatide**.'],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Fais avancer la mitose avec le curseur, phase par phase. Puis change de cellule : compare la fin chez l’animal et chez le végétal.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-lab',
      text: 'Au microscope, une cellule montre deux lots de chromosomes simples qui s’écartent vers les deux pôles. C’est :',
      state: { mode: 'cell', from: 2.6, to: 2.6 },
      quiz: {
        kind: 'mcq',
        options: ['La prophase', 'La métaphase', 'La télophase', 'L’anaphase'],
        answer: 3,
        explain: 'Deux lots de chromosomes simples qui migrent vers les pôles : les chromatides viennent de se séparer, c’est l’anaphase.',
        details: ['Chromosomes **simples** : les chromatides sont séparées.', 'Ils **migrent** vers les pôles.', 'C’est l’**anaphase**.'],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : la mitose donne deux cellules filles identiques à la cellule mère. Prophase, métaphase, anaphase, télophase, puis la cytodiérèse : un étranglement chez l’animal, une nouvelle paroi chez le végétal.',
      state: { mode: 'cell', from: 5, to: 5, overlay: 'recap' },
      minMs: 17000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque phase à ce qui s’y passe.',
      state: { mode: 'cell', from: 5, to: 5, overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Prophase', 'Les chromosomes se condensent'],
          ['Métaphase', 'La plaque équatoriale'],
          ['Anaphase', 'Les chromatides se séparent'],
          ['Télophase', 'Deux noyaux se reforment'],
        ],
        explain: 'La mitose se fait toujours dans le même ordre : prophase (les chromosomes se condensent), métaphase (ils s’alignent sur la plaque équatoriale), anaphase (les chromatides sœurs partent vers les pôles), télophase (deux noyaux se reforment). Puis la cytodiérèse partage le cytoplasme : deux cellules filles identiques, 2n → 2n.',
        details: [
          'Prophase : les chromosomes se **condensent**.',
          'Métaphase : la plaque **équatoriale**.',
          'Anaphase : les chromatides **se séparent**.',
          'Télophase : **deux noyaux**.',
        ],
      },
    },
  ],
};
