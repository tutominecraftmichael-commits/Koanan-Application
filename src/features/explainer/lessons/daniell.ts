/**
 * Scénario : le fonctionnement de la pile de Daniell (1re C/D, chimie, leçon 8 « Classification quantitative »,
 * mini-leçon 2). Explication « ciblée » n° 16 (fondateur, 2026-12-26).
 * Fil : la pile (zinc, cuivre, pont salin) → on ferme : la lampe brille, les électrons vont du zinc vers le cuivre →
 * tout près du zinc : oxydation → tout près du cuivre : réduction → pôle − = oxydation, pôle + = réduction → le
 * bilan (les 2 e⁻ se compensent) → masses et concentrations → piège : le zinc est le pôle − → la notation → la
 * pile cuivre-argent → l'élève fait fonctionner les deux piles → à retenir → relier.
 * Voix : les formules sont dites en mots (« un ion zinc deux plus ») ; nombres en toutes lettres.
 */
import type { ExplainerDef } from '../types';
import { DaniellStage, type DaniellState } from '../stages/DaniellStage';

export const daniellExplainer: ExplainerDef<DaniellState> = {
  id: 'premiere_c_chimie_l08_p02_pile_daniell',
  title: 'La pile de Daniell en marche',
  question: 'Que se passe-t-il dans une pile qui fonctionne ?',
  Stage: DaniellStage,
  scenes: [
    {
      id: 'intro',
      text: 'Voici la **pile de Daniell** : une lame de **zinc** dans du sulfate de zinc, une lame de **cuivre** dans du sulfate de cuivre (bleu), et un **pont salin** qui relie les deux béchers.',
      state: { mode: 'bench', open: true, card: 'pile' },
      minMs: 12000,
    },
    {
      id: 'marche',
      text: 'On ferme le circuit : la **lampe brille**. Dans les fils, des **électrons** circulent, du **zinc** vers le **cuivre**.',
      state: { mode: 'bench', card: 'electrons' },
      minMs: 13000,
    },
    {
      id: 'oxydation',
      text: 'Tout près de la lame de zinc : un atome de zinc **laisse 2 électrons** dans le métal et part dans la solution en **ion Zn²⁺**. C’est une **oxydation** : Zn → Zn²⁺ + 2 e⁻.',
      say: 'Tout près de la lame de zinc : un atome de zinc laisse deux électrons dans le métal, et part dans la solution en ion zinc deux plus. C’est une oxydation : le zinc donne un ion zinc deux plus et deux électrons.',
      state: { mode: 'zoom', side: 'neg', card: 'oxydation' },
      minMs: 16000,
    },
    {
      id: 'q-oxydation',
      text: 'La demi-équation qui se déroule à l’électrode de zinc de la pile de Daniell est :',
      state: { mode: 'zoom', side: 'neg' },
      quiz: {
        kind: 'mcq',
        options: ['Cu²⁺ + 2 e⁻ → Cu', 'Zn²⁺ + 2 e⁻ → Zn', 'Zn → Zn²⁺ + 2 e⁻', 'Cu → Cu²⁺ + 2 e⁻'],
        answer: 2,
        explain: 'À l’électrode de zinc, les atomes de zinc cèdent des électrons : c’est l’oxydation Zn → Zn²⁺ + 2 e⁻.',
        details: [
          'Le zinc **cède** 2 électrons.',
          'Il devient un **ion Zn²⁺**.',
          'Céder des électrons : **oxydation**.',
        ],
      },
    },
    {
      id: 'reduction',
      text: 'Tout près de la lame de cuivre : un ion **Cu²⁺** de la solution **capte 2 électrons** arrivés par le fil et devient un **atome de cuivre**. C’est une **réduction** : Cu²⁺ + 2 e⁻ → Cu.',
      say: 'Tout près de la lame de cuivre : un ion cuivre deux plus de la solution capte deux électrons arrivés par le fil, et devient un atome de cuivre. C’est une réduction : l’ion cuivre deux plus et deux électrons donnent du cuivre.',
      state: { mode: 'zoom', side: 'pos', card: 'reduction' },
      minMs: 16000,
    },
    {
      id: 'q-reduction',
      text: 'Complète la phrase.',
      state: { mode: 'zoom', side: 'pos' },
      quiz: {
        kind: 'fill',
        sentence: 'À l’électrode de cuivre de la pile de Daniell, les ions Cu²⁺ captent des électrons et deviennent du ___ métallique.',
        bank: ['zinc', 'fer', 'cuivre'],
        answer: 2,
        explain: 'Réduction : Cu²⁺ + 2 e⁻ → Cu ; du cuivre se dépose sur la lame.',
        details: [
          'L’ion **Cu²⁺** capte 2 électrons.',
          'Il devient un **atome de cuivre**.',
          'Capter des électrons : **réduction**.',
        ],
      },
    },
    {
      id: 'poles',
      text: 'Pour **toutes** les piles : le **pôle négatif** est le siège d’une **oxydation**, le **pôle positif** le siège d’une **réduction**. Ici : le zinc est le pôle −, le cuivre le pôle +.',
      say: 'Pour toutes les piles : le pôle négatif est le siège d’une oxydation, le pôle positif le siège d’une réduction. Ici : le zinc est le pôle moins, le cuivre le pôle plus.',
      state: { mode: 'bench', poles: true, card: 'poles' },
      minMs: 15000,
    },
    {
      id: 'q-poles',
      text: 'Complète la phrase.',
      state: { mode: 'bench', poles: true },
      quiz: {
        kind: 'fill',
        sentence: 'Dans une pile, le pôle négatif est toujours le siège d’une ___.',
        bank: ['réduction', 'oxydation', 'combustion'],
        answer: 1,
        explain: 'Au pôle négatif, le métal perd des électrons, qui partent dans le circuit extérieur : c’est une oxydation.',
        details: [
          'Pôle **−** : le métal **cède** des électrons.',
          'Céder des électrons : **oxydation**.',
          'Pôle **+** : **réduction**.',
        ],
      },
    },
    {
      id: 'bilan',
      text: 'Pour le **bilan**, on additionne les deux demi-équations. Les **2 électrons cédés** par le zinc sont **captés** par l’ion cuivre : ils se compensent. Il reste **Zn + Cu²⁺ → Cu + Zn²⁺**.',
      say: 'Pour le bilan, on additionne les deux demi-équations. Les deux électrons cédés par le zinc sont captés par l’ion cuivre : ils se compensent. Il reste : zinc, plus ion cuivre deux plus, donne cuivre, plus ion zinc deux plus.',
      state: { mode: 'bilan', card: 'bilan' },
      minMs: 17000,
    },
    {
      id: 'q-bilan',
      text: 'L’équation-bilan du fonctionnement de la pile de Daniell est :',
      state: { mode: 'bilan' },
      quiz: {
        kind: 'mcq',
        options: ['Zn + Cu²⁺ → Cu + Zn²⁺', 'Cu + Zn²⁺ → Zn + Cu²⁺', 'Zn + Cu → Zn²⁺ + Cu²⁺', 'Zn²⁺ + Cu²⁺ → Zn + Cu'],
        answer: 0,
        explain: 'On additionne l’oxydation du zinc et la réduction des ions cuivre II ; les 2 électrons échangés se compensent.',
        details: [
          'Oxydation : **Zn → Zn²⁺ + 2 e⁻**.',
          'Réduction : **Cu²⁺ + 2 e⁻ → Cu**.',
          'Somme : **Zn + Cu²⁺ → Cu + Zn²⁺**.',
        ],
      },
    },
    {
      id: 'masses',
      text: 'Au fil du temps : la **lame de zinc s’use** (sa masse diminue) et les **ions Zn²⁺** sont de plus en plus nombreux ; du **cuivre se dépose** (brun-rouge) sur l’autre lame, et la solution bleue **pâlit** : il reste moins d’ions Cu²⁺.',
      say: 'Au fil du temps : la lame de zinc s’use, sa masse diminue, et les ions zinc sont de plus en plus nombreux. Du cuivre se dépose, brun-rouge, sur l’autre lame, et la solution bleue pâlit : il reste moins d’ions cuivre.',
      state: { mode: 'bench', masses: true, card: 'masses' },
      minMs: 18000,
    },
    {
      id: 'q-masses',
      text: 'Vrai ou faux : quand la pile de Daniell fonctionne, la masse de la lame de zinc augmente.',
      state: { mode: 'bench', masses: true },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux : le zinc s’oxyde en ions Zn²⁺ qui partent dans la solution, donc la lame s’use et sa masse diminue. C’est la lame de cuivre qui grossit.',
        details: [
          'Les atomes de zinc **partent** en ions Zn²⁺.',
          'La lame de zinc **s’use** : sa masse **diminue**.',
          'C’est le **cuivre** qui se dépose et grossit.',
        ],
      },
    },
    {
      id: 'piege',
      text: 'Piège : « le zinc fournit les électrons, donc c’est le pôle plus » : **faux** ! L’électrode qui **cède** les électrons, par oxydation, est le **pôle négatif** : le zinc. Le cuivre est le pôle positif.',
      state: { mode: 'bench', poles: true, card: 'piege' },
      minMs: 15000,
    },
    {
      id: 'notation',
      text: 'On écrit la pile **du pôle négatif au pôle positif** : (−) Zn | Zn²⁺ ‖ Cu²⁺ | Cu (+). Le **double trait**, c’est le pont salin.',
      say: 'On écrit la pile du pôle négatif au pôle positif : d’abord le zinc et son ion, puis le pont salin, puis l’ion cuivre et le cuivre. Le double trait, c’est le pont salin.',
      state: { mode: 'bench', poles: true, card: 'notation' },
      minMs: 14000,
    },
    {
      id: 'q-notation',
      text: 'Dans la notation conventionnelle de la pile de Daniell, on écrit, du pôle négatif vers le pôle positif :',
      state: { mode: 'bench', poles: true, card: 'notation' },
      quiz: {
        kind: 'mcq',
        options: ['Cuivre avec le couple cuivre, puis zinc avec le couple zinc', 'Zinc avec le couple cuivre, puis cuivre avec le couple zinc', 'Le pont salin d’abord, puis les deux lames', 'Zinc avec le couple zinc, puis cuivre avec le couple cuivre'],
        answer: 3,
        explain: 'La notation commence par le pôle négatif, l’électrode de zinc et son couple, et se termine par le pôle positif, l’électrode de cuivre et son couple : (−) Zn | Zn²⁺ ‖ Cu²⁺ | Cu (+).',
        details: [
          'On commence par le **pôle −** : Zn | Zn²⁺.',
          'Puis le **pont salin** : ‖.',
          'On finit par le **pôle +** : Cu²⁺ | Cu.',
        ],
      },
    },
    {
      id: 'argent',
      text: 'Autre pile : **cuivre** (Cu²⁺/Cu : 0,34 V) et **argent** (Ag⁺/Ag : 0,80 V). Le cuivre, au potentiel le plus bas, **s’oxyde** : c’est le pôle −, sa lame s’use. Les ions **Ag⁺ se réduisent** : la lame d’argent grossit.',
      say: 'Autre pile : cuivre, de potentiel zéro virgule trente-quatre volt, et argent, zéro virgule quatre-vingts volt. Le cuivre, au potentiel le plus bas, s’oxyde : c’est le pôle moins, sa lame s’use. Les ions argent se réduisent : la lame d’argent grossit.',
      state: { mode: 'bench', pair: 'cuag', masses: true, card: 'argent' },
      minMs: 18000,
    },
    {
      id: 'q-argent',
      text: 'On réalise une pile avec les couples Cu²⁺/Cu (0,34 V) et Ag⁺/Ag (0,80 V). Pendant son fonctionnement, la masse de l’électrode d’argent :',
      say: 'On réalise une pile avec le couple de l’ion cuivre deux plus et du cuivre, zéro virgule trente-quatre volt, et le couple de l’ion argent et de l’argent, zéro virgule quatre-vingts volt. Pendant son fonctionnement, la masse de l’électrode d’argent :',
      state: { mode: 'bench', pair: 'cuag', open: true },
      quiz: {
        kind: 'mcq',
        options: ['Diminue', 'Augmente', 'Reste constante', 'Disparaît complètement'],
        answer: 1,
        explain: 'L’argent est le pôle positif (potentiel le plus élevé) : les ions Ag⁺ se réduisent et se déposent en métal sur l’électrode, dont la masse augmente.',
        details: [
          'Potentiel le plus **élevé** : l’argent, **pôle +**.',
          'Au pôle + : **réduction**, Ag⁺ + e⁻ → Ag.',
          'L’argent se dépose : la masse **augmente**.',
        ],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Ferme le circuit et regarde les deux lames. Puis change de pile et recommence.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'retenir',
      text: 'Retenons : au pôle négatif, le zinc s’oxyde ; au pôle positif, les ions cuivre se réduisent. Les électrons vont du zinc vers le cuivre par les fils. Le bilan est Zn + Cu²⁺ → Cu + Zn²⁺ : le zinc s’use et du cuivre se dépose.',
      say: 'Retenons : au pôle négatif, le zinc s’oxyde ; au pôle positif, les ions cuivre se réduisent. Les électrons vont du zinc vers le cuivre par les fils. Le bilan : zinc plus ion cuivre donne cuivre plus ion zinc : le zinc s’use, et du cuivre se dépose.',
      state: { mode: 'bench', overlay: 'recap' },
      minMs: 18000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque élément à ce qui lui correspond.',
      state: { mode: 'bench', overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Pôle négatif d’une pile', 'Siège d’une oxydation'],
          ['Pôle positif d’une pile', 'Siège d’une réduction'],
          ['Pôle négatif de la pile de Daniell', 'Le zinc'],
          ['Bilan de la pile de Daniell', 'Zn + Cu²⁺ → Cu + Zn²⁺'],
        ],
        explain: 'Au pôle négatif, toujours une oxydation : Zn → Zn²⁺ + 2 e⁻. Au pôle positif, toujours une réduction : Cu²⁺ + 2 e⁻ → Cu. Bilan : Zn + Cu²⁺ → Cu + Zn²⁺. La lame de zinc s’use, du cuivre se dépose et la concentration en ions Cu²⁺ diminue.',
        details: [
          'Pôle − : **oxydation**.',
          'Pôle + : **réduction**.',
          'Daniell : le **zinc** est le pôle −.',
          'Bilan : **Zn + Cu²⁺ → Cu + Zn²⁺**.',
        ],
      },
    },
  ],
};
