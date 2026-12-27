/**
 * Scénario : le déroulement détaillé des phases de la méiose (1re D, SVT, leçon 3, mini-leçon 4).
 * Explication « ciblée » n° 23 (fondateur, 2026-12-26).
 * Fil : la méiose en entier → prophase I (bivalents) → métaphase I (de part et d'autre du plan équatorial) →
 * anaphase I (les homologues se séparent, centromères intacts) → télophase I (deux cellules haploïdes) → deuxième
 * division comme une mitose → anaphase II (clivage des centromères) → télophase II (quatre cellules haploïdes) →
 * piège : mitose ou méiose → l'élève fait avancer la méiose → à retenir → relier.
 * Voix : nombres en lettres ; « deux n » et « n » ne sont jamais lus (on dit « diploïde », « haploïde »).
 */
import type { ExplainerDef } from '../types';
import { MeiosisStage, type MeiosisState } from '../stages/MeiosisStage';

export const meiosisExplainer: ExplainerDef<MeiosisState> = {
  id: 'premiere_d_svt_l03_p04_meiose',
  title: 'Deux divisions, quatre cellules',
  question: 'Comment une cellule diploïde donne-t-elle quatre cellules haploïdes ?',
  Stage: MeiosisStage,
  scenes: [
    {
      id: 'intro',
      text: 'La méiose, ce sont **deux divisions** à la suite. On part d’une cellule **diploïde** : ici, quatre chromosomes, soit **deux paires d’homologues** (la paire longue en bleu, la courte en rouge). Chaque chromosome a déjà **deux chromatides**.',
      state: { mode: 'cell', from: 0, to: 8, card: 'meiose' },
      minMs: 15000,
    },
    {
      id: 'prophase-1',
      text: '**Prophase I** : les chromosomes se condensent, et les chromosomes **homologues s’apparient** sur toute leur longueur. On obtient des paires d’homologues : les **bivalents**.',
      say: 'Prophase un : les chromosomes se condensent, et les chromosomes homologues s’apparient sur toute leur longueur. On obtient des paires d’homologues : les bivalents.',
      state: { mode: 'cell', from: 0, to: 0.98, card: 'bivalents' },
      minMs: 12000,
    },
    {
      id: 'q-bivalents',
      text: 'Complète la phrase.',
      state: { mode: 'cell', from: 0.98, to: 0.98 },
      quiz: {
        kind: 'fill',
        sentence: 'En prophase de première division, les chromosomes homologues s’apparient pour former des ___.',
        bank: ['gamètes', 'bivalents', 'centromères'],
        answer: 1,
        explain: 'Chaque bivalent est formé de deux chromosomes homologues appariés sur toute leur longueur.',
        details: ['Deux **homologues** côte à côte…', '… appariés sur **toute leur longueur**…', '… forment un **bivalent**.'],
      },
    },
    {
      id: 'metaphase-1',
      text: '**Métaphase I** : le fuseau s’est formé. Les chromosomes de chaque paire se placent **de part et d’autre du plan équatorial** : un homologue d’un côté, l’autre en face.',
      say: 'Métaphase un : le fuseau s’est formé. Les chromosomes de chaque paire se placent de part et d’autre du plan équatorial : un homologue d’un côté, l’autre en face.',
      state: { mode: 'cell', from: 1, to: 1.98, card: 'metaI' },
      minMs: 12000,
    },
    {
      id: 'q-metaphase-1',
      text: 'En métaphase de première division, les chromosomes de chaque paire se placent :',
      state: { mode: 'cell', from: 1.98, to: 1.98 },
      quiz: {
        kind: 'mcq',
        options: ['De part et d’autre du plan équatorial', 'Sur un seul côté du fuseau', 'Aux deux pôles de la cellule', 'Dans le nucléole'],
        answer: 0,
        explain: 'En métaphase I, chaque bivalent se place à l’équateur : un homologue de chaque côté du plan équatorial. C’est ce qui prépare leur séparation.',
        details: ['Chaque paire : **à l’équateur**.', 'Un homologue **de chaque côté**.', 'Prêts à **se séparer**.'],
      },
    },
    {
      id: 'anaphase-1',
      text: '**Anaphase I** : les deux homologues de chaque bivalent **se séparent** et migrent chacun vers un pôle. Il n’y a **pas de division des centromères** : chaque chromosome garde ses **deux chromatides**.',
      say: 'Anaphase un : les deux homologues de chaque bivalent se séparent et migrent chacun vers un pôle. Il n’y a pas de division des centromères : chaque chromosome garde ses deux chromatides.',
      state: { mode: 'cell', from: 2, to: 2.98, card: 'anaI' },
      minMs: 13000,
    },
    {
      id: 'q-anaphase-1',
      text: 'Vrai ou faux : en anaphase de première division, les centromères se clivent et les chromatides sœurs se séparent.',
      state: { mode: 'cell', from: 2.98, to: 2.98 },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux : en anaphase I, ce sont les chromosomes homologues qui se séparent, sans division des centromères. Chaque chromosome garde ses deux chromatides.',
        details: ['Anaphase I : les **homologues** se séparent.', 'Les centromères restent **intacts**.', 'Toujours **deux chromatides** par chromosome.'],
      },
    },
    {
      id: 'telophase-1',
      text: '**Télophase I** : chaque pôle reçoit un chromosome de chaque paire, l’enveloppe du noyau se reforme, et la cellule se coupe en deux : **deux cellules filles haploïdes**, avec deux chromosomes chacune.',
      say: 'Télophase un : chaque pôle reçoit un chromosome de chaque paire, l’enveloppe du noyau se reforme, et la cellule se coupe en deux : deux cellules filles haploïdes, avec deux chromosomes chacune.',
      state: { mode: 'cell', from: 3, to: 3.98, card: 'teloI' },
      minMs: 13000,
    },
    {
      id: 'division-2',
      text: 'La **deuxième division** se déroule comme une **mitose**. En prophase, l’enveloppe du noyau disparaît à nouveau ; en métaphase, chaque chromosome se place **par son centromère** sur le plan équatorial.',
      state: { mode: 'cell', from: 4, to: 5.98, card: 'metaII' },
      minMs: 13000,
    },
    {
      id: 'anaphase-2',
      text: '**Anaphase II** : **tous les centromères se clivent**. Chaque chromosome donne deux chromosomes fils d’**une seule chromatide**, qui s’éloignent vers les pôles.',
      say: 'Anaphase deux : tous les centromères se clivent. Chaque chromosome donne deux chromosomes fils d’une seule chromatide, qui s’éloignent vers les pôles.',
      state: { mode: 'cell', from: 6, to: 6.98, card: 'anaII' },
      minMs: 12000,
    },
    {
      id: 'q-anaphase-2',
      text: 'Complète la phrase.',
      state: { mode: 'cell', from: 6.98, to: 6.98 },
      quiz: {
        kind: 'fill',
        sentence: 'Le clivage des centromères a lieu en anaphase de la ___ division de la méiose.',
        bank: ['première', 'troisième', 'deuxième'],
        answer: 2,
        explain: 'À l’anaphase I, les homologues se séparent sans clivage des centromères ; à l’anaphase II, les centromères se clivent et les chromatides sœurs se séparent.',
        details: ['Anaphase I : les **homologues**.', 'Anaphase II : **clivage** des centromères.', 'Puis les **chromatides** se séparent.'],
      },
    },
    {
      id: 'telophase-2',
      text: '**Télophase II** : chaque cellule issue de la première division se divise en deux. Bilan : **quatre cellules filles haploïdes**, de même forme chez le mâle.',
      say: 'Télophase deux : chaque cellule issue de la première division se divise en deux. Bilan : quatre cellules filles haploïdes, de même forme chez le mâle.',
      state: { mode: 'cell', from: 7, to: 8, card: 'teloII' },
      minMs: 12000,
    },
    {
      id: 'q-bilan',
      text: 'Au terme de la méiose d’une cellule diploïde mâle, on obtient :',
      state: { mode: 'cell', from: 8, to: 8 },
      quiz: {
        kind: 'mcq',
        options: ['Deux cellules diploïdes', 'Une seule cellule haploïde', 'Huit cellules haploïdes', 'Quatre cellules filles haploïdes'],
        answer: 3,
        explain: 'Deux divisions à la suite : une cellule en donne deux, puis quatre. Ces quatre cellules filles sont haploïdes.',
        details: ['Première division : **2** cellules.', 'Deuxième division : **4** cellules.', 'Toutes **haploïdes**.'],
      },
    },
    {
      id: 'compare',
      text: 'Piège : ne confonds pas avec la **mitose**. La mitose fait **une** division : deux cellules identiques à la cellule mère. La méiose en fait **deux** : la première sépare les **homologues**, la deuxième les **chromatides**.',
      state: { mode: 'compare', card: 'compare' },
      minMs: 14000,
    },
    {
      id: 'q-compare',
      text: 'Une cellule diploïde à six chromosomes (trois paires d’homologues) subit une méiose. Chaque cellule obtenue a :',
      state: { mode: 'compare' },
      quiz: {
        kind: 'mcq',
        options: ['Six chromosomes', 'Trois chromosomes', 'Douze chromosomes', 'Deux chromosomes'],
        answer: 1,
        explain: 'La première division sépare les homologues : chaque cellule garde un chromosome de chaque paire, soit trois. La deuxième division sépare les chromatides sans changer ce nombre : trois chromosomes par cellule.',
        details: ['Trois paires d’homologues…', '… un chromosome **de chaque paire**…', '… soit **trois** chromosomes.'],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Fais avancer la méiose avec le curseur. Arrête-toi sur les bivalents, la métaphase I, l’anaphase I, l’anaphase II et les quatre cellules finales.',
      say: 'À toi ! Fais avancer la méiose avec le curseur. Arrête-toi sur les bivalents, la métaphase un, l’anaphase un, l’anaphase deux et les quatre cellules finales.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-lab',
      text: 'À la fin de la première division de la méiose, combien de chromatides porte chaque chromosome ?',
      state: { mode: 'cell', from: 3.98, to: 3.98 },
      quiz: {
        kind: 'mcq',
        options: ['Une seule', 'Deux', 'Quatre', 'Aucune'],
        answer: 1,
        explain: 'À la première division, les centromères ne se clivent pas : chaque chromosome garde ses deux chromatides. Elles ne se sépareront qu’à l’anaphase II.',
        details: ['Anaphase I : centromères **intacts**.', 'Chaque chromosome : **deux** chromatides.', 'Séparées seulement à l’**anaphase II**.'],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : en prophase I, les homologues s’apparient en bivalents ; en métaphase I, ils se placent de part et d’autre de l’équateur ; en anaphase I, ils se séparent, centromères intacts. En anaphase II, les centromères se clivent. Bilan : quatre cellules haploïdes.',
      say: 'Retenons : en prophase un, les homologues s’apparient en bivalents ; en métaphase un, ils se placent de part et d’autre de l’équateur ; en anaphase un, ils se séparent, centromères intacts. En anaphase deux, les centromères se clivent. Bilan : quatre cellules haploïdes.',
      state: { mode: 'cell', from: 8, to: 8, overlay: 'recap' },
      minMs: 17000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque phase à ce qui s’y passe.',
      state: { mode: 'cell', from: 8, to: 8, overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Prophase I', 'Appariement des homologues en bivalents'],
          ['Métaphase I', 'Homologues de part et d’autre de l’équateur'],
          ['Anaphase I', 'Homologues séparés, centromères intacts'],
          ['Anaphase II', 'Clivage des centromères'],
        ],
        explain: 'En prophase I, les homologues s’apparient en bivalents. En métaphase I, chaque paire se place de part et d’autre du plan équatorial. En anaphase I, les homologues se séparent sans clivage des centromères. En anaphase II, les centromères se clivent et les chromatides se séparent ; la télophase II donne quatre cellules haploïdes.',
        details: [
          'Prophase I : les **bivalents**.',
          'Métaphase I : **de part et d’autre** de l’équateur.',
          'Anaphase I : les **homologues** se séparent.',
          'Anaphase II : **clivage** des centromères.',
        ],
      },
    },
  ],
};
