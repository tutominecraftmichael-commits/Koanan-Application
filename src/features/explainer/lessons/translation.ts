/**
 * Scénario : la traduction, initiation, élongation et terminaison au ribosome (1re C, SVT, leçon 6, mini-leçon 4 ;
 * même sujet en 1re D, leçon 5, mini-leçon 4). Explication « ciblée » n° 22 (fondateur, 2026-12-26).
 * Fil : la traduction en entier, dans le cytoplasme → les acteurs (ARNm, codons, ARNt, anticodon, ribosome) → le code
 * génétique et la complémentarité → initiation (AUG, méthionine au site P) → un ARNt au site A → liaison peptidique →
 * l'ARNt déchargé part, le ribosome avance d'un codon → et ainsi de suite → terminaison au codon stop → polysome →
 * l'élève choisit les ARNt → à retenir → relier.
 * Voix : les codons sont lus lettre par lettre (« A, U, gé »), « a-ère-ène messager » et « a-ère-ène de transfert »
 * en entier, « site pé » (la voix lisait « arne », « si » pour C, « dji » pour G, « pa » pour P).
 */
import type { ExplainerDef } from '../types';
import { CY, TranslationStage, T_END, T_INIT, T_TERM, type TranslationState } from '../stages/TranslationStage';

export const translationExplainer: ExplainerDef<TranslationState> = {
  id: 'premiere_c_svt_l06_p04_traduction',
  title: 'Le ribosome lit l’ARN messager',
  question: 'Comment la cellule assemble-t-elle une protéine ?',
  Stage: TranslationStage,
  scenes: [
    {
      id: 'intro',
      text: 'La traduction se fait dans le **cytoplasme**. Elle utilise l’**ARN messager**, des **ARN de transfert** et les **ribosomes**, avec le code génétique. Elle se déroule en trois étapes : l’**initiation**, l’**élongation** et la **terminaison**.',
      say: 'La traduction se fait dans le cytoplasme. Elle utilise l’a-ère-ène messager, des a-ère-ène de transfert et les ribosomes, avec le code génétique. Elle se déroule en trois étapes : l’initiation, l’élongation et la terminaison.',
      state: { mode: 'ribo', from: 0, to: T_END, card: 'lieu' },
      minMs: 16000,
    },
    {
      id: 'acteurs',
      text: 'Sur l’ARN messager, les bases se lisent **trois par trois** : chaque triplet est un **codon**. L’**ARN de transfert** porte un acide aminé en haut et, en bas, un **anticodon** : trois bases complémentaires du codon.',
      say: 'Sur l’a-ère-ène messager, les bases se lisent trois par trois : chaque triplet est un codon. L’a-ère-ène de transfert porte un acide aminé en haut et, en bas, un anticodon : trois bases complémentaires du codon.',
      state: { mode: 'ribo', from: T_INIT - 0.01, to: T_INIT - 0.01, marks: true },
      minMs: 14000,
    },
    {
      id: 'code',
      text: 'L’anticodon est **complémentaire** du codon : A en face de U, G en face de C. Et selon le **code génétique**, chaque codon correspond à un acide aminé : AUG à la **méthionine**, GCU à l’alanine… Les codons **stop** n’en codent aucun.',
      say: 'L’anticodon est complémentaire du codon : A en face de U, gé en face de cé. Et selon le code génétique, chaque codon correspond à un acide aminé : A, U, gé, à la méthionine ; gé, cé, U, à l’alanine… Les codons stop n’en codent aucun.',
      state: { mode: 'code', card: 'code' },
      minMs: 15000,
    },
    {
      id: 'q-anticodon',
      text: 'Le codon GCU de l’ARN messager est lu par l’ARN de transfert dont l’anticodon est :',
      say: 'Le codon G, C, U de l’ARN messager est lu par l’ARN de transfert dont l’anticodon est :',
      state: { mode: 'code' },
      quiz: {
        kind: 'mcq',
        options: ['GCU', 'CGA', 'UGC', 'AGC'],
        answer: 1,
        explain: 'L’anticodon est complémentaire du codon, base par base : G en face de C, C en face de G, U en face de A. Pour GCU, c’est donc CGA.',
        details: ['G ↔ **C**', 'C ↔ **G**', 'U ↔ **A** : anticodon **CGA**.'],
      },
    },
    {
      id: 'init',
      text: '**Initiation** : le premier codon est toujours **AUG**, le codon initiateur. La **petite sous-unité** du ribosome et un ARN de transfert se lient à l’ARN messager. Cet ARN de transfert porte la **méthionine** et se place sur le **site P**.',
      say: 'Initiation : le premier codon est toujours A, U, gé, le codon initiateur. La petite sous-unité du ribosome et un a-ère-ène de transfert se lient à l’a-ère-ène messager. Cet a-ère-ène de transfert porte la méthionine, et se place sur le site pé.',
      state: { mode: 'ribo', from: 0, to: T_INIT, card: 'init' },
      minMs: 15000,
    },
    {
      id: 'q-init',
      text: 'À l’initiation, l’ARN de transfert qui porte la méthionine se place sur :',
      state: { mode: 'ribo', from: T_INIT - 0.01, to: T_INIT - 0.01 },
      quiz: {
        kind: 'mcq',
        options: ['Le site A', 'L’ADN', 'Le codon stop', 'Le site P du ribosome'],
        answer: 3,
        explain: 'À l’initiation, l’ARN de transfert de la méthionine se place sur le site P du ribosome, en face du codon initiateur AUG.',
        details: ['Premier codon : **AUG**.', 'Il porte la **méthionine**.', 'Il se place au **site P**.'],
      },
    },
    {
      id: 'site-a',
      text: '**Élongation** : un nouvel ARN de transfert se place au **site A**, en face du **deuxième codon**. Son anticodon est complémentaire, et il apporte l’acide aminé qui correspond à ce codon.',
      say: 'Élongation : un nouvel a-ère-ène de transfert se place au site A, en face du deuxième codon. Son anticodon est complémentaire, et il apporte l’acide aminé qui correspond à ce codon.',
      state: { mode: 'ribo', from: T_INIT, to: T_INIT + 1.19, card: 'siteA' },
      minMs: 12000,
    },
    {
      id: 'q-site-a',
      text: 'Pendant l’élongation, le nouvel ARN de transfert se place :',
      state: { mode: 'ribo', from: T_INIT + 1.19, to: T_INIT + 1.19 },
      quiz: {
        kind: 'mcq',
        options: ['Sur l’ADN du noyau', 'Au site A, en face du deuxième codon', 'Sur un codon stop', 'Au site P, déjà occupé'],
        answer: 1,
        explain: 'Le site P est déjà occupé par l’ARN de transfert de la méthionine : le nouvel ARN de transfert se place au site A, en face du deuxième codon.',
        details: ['Site P : **déjà occupé**.', 'Site A : le **nouvel** ARN de transfert.', 'En face du **deuxième codon**.'],
      },
    },
    {
      id: 'liaison',
      text: 'Une **liaison peptidique** s’établit entre les deux acides aminés voisins : la méthionine quitte son ARN de transfert et s’accroche à l’acide aminé du site A. La chaîne commence.',
      say: 'Une liaison peptidique s’établit entre les deux acides aminés voisins : la méthionine quitte son a-ère-ène de transfert et s’accroche à l’acide aminé du site A. La chaîne commence.',
      state: { mode: 'ribo', from: T_INIT + 0.9, to: T_INIT + 1.95, card: 'liaison' },
      minMs: 12000,
    },
    {
      id: 'q-liaison',
      text: 'Complète la phrase.',
      state: { mode: 'ribo', from: T_INIT + 1.95, to: T_INIT + 1.95 },
      quiz: {
        kind: 'fill',
        sentence: 'Entre les acides aminés qui se succèdent dans la chaîne, il s’établit une liaison ___.',
        bank: ['ionique', 'calcique', 'peptidique'],
        answer: 2,
        explain: 'La liaison peptidique relie deux acides aminés voisins : elle construit, pas à pas, la chaîne polypeptidique.',
        details: ['Deux acides aminés **voisins**…', '… unis par une liaison **peptidique**.', 'La chaîne s’allonge ainsi.'],
      },
    },
    {
      id: 'avance',
      text: 'Le premier ARN de transfert, **déchargé**, est libéré, et le ribosome **avance d’un codon** : le site P porte maintenant le deuxième ARN de transfert, et le site A est **libre** pour un nouveau.',
      say: 'Le premier a-ère-ène de transfert, déchargé, est libéré, et le ribosome avance d’un codon : le site pé porte maintenant le deuxième a-ère-ène de transfert, et le site A est libre pour un nouveau.',
      state: { mode: 'ribo', from: T_INIT + 1.9, to: T_INIT + CY - 0.01, card: 'avance' },
      minMs: 13000,
    },
    {
      id: 'q-avance',
      text: 'Après la liaison peptidique, le ribosome :',
      state: { mode: 'ribo', from: T_INIT + CY - 0.01, to: T_INIT + CY - 0.01 },
      quiz: {
        kind: 'mcq',
        options: ['Retourne dans le noyau', 'Se détruit', 'Se déplace d’un codon, et libère le site A', 'Recopie l’ADN'],
        answer: 2,
        explain: 'Le ribosome avance d’un codon : le deuxième ARN de transfert passe au site P, et le site A se libère pour le suivant. Le premier ARN de transfert, déchargé, s’en va.',
        details: ['Le ribosome **avance d’un codon**.', 'Site P : le deuxième ARN de transfert.', 'Site A : **libre** pour le suivant.'],
      },
    },
    {
      id: 'suite',
      text: 'Et ainsi de suite : à chaque codon, un ARN de transfert arrive, une liaison peptidique se forme, le ribosome avance. La **chaîne polypeptidique** s’allonge : méthionine, alanine, phénylalanine, glycine, lysine…',
      say: 'Et ainsi de suite : à chaque codon, un a-ère-ène de transfert arrive, une liaison peptidique se forme, le ribosome avance. La chaîne polypeptidique s’allonge : méthionine, alanine, phénylalanine, glycine, lysine…',
      state: { mode: 'ribo', from: T_INIT + CY, to: T_TERM - 0.01, card: 'suite' },
      minMs: 14000,
    },
    {
      id: 'stop',
      text: '**Terminaison** : le ribosome rencontre un **codon stop**, ou codon non-sens, qui ne correspond à **aucun acide aminé**. L’ARN messager et la chaîne polypeptidique se **séparent** : la protéine est libérée.',
      say: 'Terminaison : le ribosome rencontre un codon stop, ou codon non-sens, qui ne correspond à aucun acide aminé. L’a-ère-ène messager et la chaîne polypeptidique se séparent : la protéine est libérée.',
      state: { mode: 'ribo', from: T_TERM, to: T_END, card: 'stop' },
      minMs: 13000,
    },
    {
      id: 'q-stop',
      text: 'Vrai ou faux : la traduction s’arrête quand le ribosome rencontre le codon AUG.',
      say: 'Vrai ou faux : la traduction s’arrête quand le ribosome rencontre le codon A, U, G.',
      state: { mode: 'ribo', from: T_END, to: T_END },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux : AUG est le codon initiateur, celui du début. La traduction s’arrête sur un codon stop (UAA, UAG ou UGA), qui ne correspond à aucun acide aminé.',
        details: ['AUG : le **début** (méthionine).', 'Codon **stop** : la fin.', 'UAA, UAG, UGA : **aucun** acide aminé.'],
      },
    },
    {
      id: 'polysome',
      text: 'Un même ARN messager est souvent lu par **plusieurs ribosomes à la fois** : c’est un **polysome**. Chaque ribosome fabrique sa chaîne ; plus il a avancé, plus elle est longue.',
      say: 'Un même a-ère-ène messager est souvent lu par plusieurs ribosomes à la fois : c’est un polysome. Chaque ribosome fabrique sa chaîne ; plus il a avancé, plus elle est longue.',
      state: { mode: 'polysome', card: 'polysome' },
      minMs: 12000,
    },
    {
      id: 'q-polysome',
      text: 'Complète la phrase.',
      state: { mode: 'polysome' },
      quiz: {
        kind: 'fill',
        sentence: 'La formation de polysomes appartient à l’étape de ___.',
        bank: ['transcription', 'traduction', 'réplication'],
        answer: 1,
        explain: 'Un polysome est un ARN messager lu en même temps par plusieurs ribosomes : cela se passe pendant la traduction, dans le cytoplasme.',
        details: ['Polysome : **plusieurs ribosomes**…', '… sur un **même** ARN messager.', 'C’est la **traduction**.'],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! À chaque codon du site A, choisis l’ARN de transfert dont l’anticodon est **complémentaire**. Va jusqu’au bout de l’ARN messager.',
      say: 'À toi ! À chaque codon du site A, choisis l’a-ère-ène de transfert dont l’anticodon est complémentaire. Va jusqu’au bout de l’a-ère-ène messager.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-lab',
      text: 'Un ARN messager se lit AUG, UUC, GGA, puis UAA. Combien d’acides aminés aura la chaîne traduite ?',
      say: 'Un ARN messager se lit : A, U, G ; U, U, C ; G, G, A ; puis U, A, A. Combien d’acides aminés aura la chaîne traduite ?',
      state: { mode: 'code' },
      quiz: {
        kind: 'mcq',
        options: ['Quatre', 'Trois', 'Douze', 'Deux'],
        answer: 1,
        explain: 'Trois codons codent un acide aminé chacun : AUG (méthionine), UUC (phénylalanine), GGA (glycine). UAA est un codon stop : il ne code aucun acide aminé, il arrête la traduction.',
        details: ['Un acide aminé **par codon**…', '… sauf le codon **stop** UAA.', 'Donc **trois** acides aminés.'],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : la traduction se fait dans le cytoplasme, au ribosome. Initiation : l’ARN de transfert de la méthionine au site P. Élongation : un ARN de transfert au site A, une liaison peptidique, le ribosome avance. Terminaison : au codon stop.',
      say: 'Retenons : la traduction se fait dans le cytoplasme, au ribosome. Initiation : l’a-ère-ène de transfert de la méthionine au site pé. Élongation : un a-ère-ène de transfert au site A, une liaison peptidique, le ribosome avance. Terminaison : au codon stop.',
      state: { mode: 'ribo', from: T_TERM, to: T_TERM, overlay: 'recap' },
      minMs: 17000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque élément à ce qui lui correspond.',
      state: { mode: 'ribo', from: T_TERM, to: T_TERM, overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Initiation', 'Ribosome et ARNt fixés au codon initiateur'],
          ['Site A du ribosome', 'Accueille le nouvel ARNt'],
          ['Liaison peptidique', 'Unit deux acides aminés voisins'],
          ['Codon non-sens', 'Arrête la traduction'],
        ],
        explain: 'À l’initiation, la petite sous-unité du ribosome et un premier ARN de transfert se fixent sur l’ARN messager au codon initiateur. À l’élongation, un nouvel ARN de transfert arrive au site A, une liaison peptidique unit les acides aminés, puis le ribosome avance d’un codon. La traduction s’arrête au codon stop (non-sens).',
        details: [
          'Initiation : au codon **AUG**, site P.',
          'Site A : le **nouvel** ARN de transfert.',
          'Liaison **peptidique** : deux acides aminés voisins.',
          'Codon **stop** : la fin.',
        ],
      },
    },
  ],
};
