/**
 * Scénario : mise en évidence de l'auto-induction (Tle C/D, leçon 10 « Auto-induction », mini-leçon 1).
 * Explication « ciblée » n° 6 (fondateur, 2026-12-26).
 * Fil : deux lampes identiques en parallèle, L1 + R, L2 + bobine → on ferme K : L2 en retard → même éclat ensuite
 * → on ouvre K : L2 s'éteint en retard → sans bobine : pas de retard → sans noyau : retard plus court → définition
 * → la cause : le flux propre qui varie → l'oscilloscope (u = R·i) : régime transitoire, régime permanent → à
 * l'ouverture → l'élève manipule → piège (pas d'aimant extérieur) → à retenir → relier.
 * Voix : « èl un », « èl deux » (L1, L2), « ka » (K), « ère » (R), « i » (i).
 */
import type { ExplainerDef } from '../types';
import { SelfInductionStage, type SelfInductionState } from '../stages/SelfInductionStage';

export const selfInductionExplainer: ExplainerDef<SelfInductionState> = {
  id: 'terminale_c_physique_l10_p01_auto_induction',
  title: 'L’auto-induction : la bobine qui freine',
  question: 'Pourquoi une lampe s’allume-t-elle en retard ?',
  Stage: SelfInductionStage,
  scenes: [
    {
      id: 'intro',
      text: 'Voici le montage. Deux lampes **identiques**, L1 et L2, sur deux branches en parallèle. L1 est en série avec une **résistance R** ; L2 est en série avec une **bobine** à noyau de fer. R est égale à la résistance de la bobine.',
      say: 'Voici le montage. Deux lampes identiques, èl un et èl deux, sur deux branches en parallèle. Èl un est en série avec une résistance, ère ; èl deux est en série avec une bobine à noyau de fer. Ère est égale à la résistance de la bobine.',
      state: { mode: 'circuit', closed: false, names: true },
      minMs: 13000,
    },
    {
      id: 'fermer',
      text: 'On **ferme K**. Regarde bien : L1 s’allume **tout de suite**… L2 s’allume **peu à peu**, en retard.',
      say: 'On ferme ka. Regarde bien : èl un s’allume tout de suite… èl deux s’allume peu à peu, en retard.',
      state: { mode: 'circuit', from: false, closed: true, card: 'fermer' },
      minMs: 9000,
    },
    {
      id: 'permanent',
      text: 'Ensuite, les deux lampes brillent **autant** l’une que l’autre : les deux branches ont la même résistance, donc le même courant. Dans la vraie expérience, le retard dure une fraction de seconde : ici, on le montre **au ralenti**.',
      say: 'Ensuite, les deux lampes brillent autant l’une que l’autre : les deux branches ont la même résistance, donc le même courant. Dans la vraie expérience, le retard dure une fraction de seconde : ici, on le montre au ralenti.',
      state: { mode: 'circuit', closed: true, card: 'permanent' },
      minMs: 12000,
    },
    {
      id: 'q-fermer',
      text: 'Vrai ou faux : deux lampes identiques sont en parallèle, l’une en série avec une résistance, l’autre en série avec une bobine. À la fermeture de l’interrupteur, la lampe en série avec la bobine s’allume peu à peu, après l’autre.',
      state: { mode: 'circuit', closed: false },
      quiz: {
        kind: 'true_false',
        answer: true,
        explain: 'Vrai : la bobine s’oppose à l’installation du courant dans sa branche, la lampe en série avec elle s’allume en retard.',
        details: [
          'Branche avec la **résistance** : le courant s’installe **tout de suite**.',
          'Branche avec la **bobine** : le courant met un peu de temps à s’installer.',
          'La lampe en série avec la bobine s’allume donc **en retard**.',
        ],
      },
    },
    {
      id: 'ouvrir',
      text: 'Maintenant, on **ouvre K**. L1 s’éteint **aussitôt**… L2 s’éteint **en retard** : la bobine maintient le courant un instant dans sa branche.',
      say: 'Maintenant, on ouvre ka. Èl un s’éteint aussitôt… èl deux s’éteint en retard : la bobine maintient le courant un instant dans sa branche.',
      state: { mode: 'circuit', from: true, closed: false, card: 'ouvrir' },
      minMs: 10000,
    },
    {
      id: 'q-ouvrir',
      text: 'Deux lampes identiques sont en parallèle : L1 en série avec une résistance, L2 en série avec une bobine. Les deux lampes brillent. On ouvre l’interrupteur. Qu’observe-t-on ?',
      state: { mode: 'circuit', closed: true },
      quiz: {
        kind: 'mcq',
        options: ['Les deux lampes s’éteignent en même temps', 'L2 s’éteint la première', 'L1 s’éteint avant L2', 'Les deux lampes restent allumées'],
        answer: 2,
        explain: 'À l’ouverture, la bobine s’oppose à l’annulation du courant : elle le maintient un instant dans sa branche, donc L2 s’éteint après L1.',
        details: [
          'L1, avec la **résistance**, s’éteint **aussitôt**.',
          'L2, avec la **bobine**, s’éteint **en retard**.',
          'La bobine freine aussi la **disparition** du courant.',
        ],
      },
    },
    {
      id: 'sans-bobine',
      text: 'Et si on remplace la bobine par une **résistance** de même valeur ? On ferme K : les deux lampes s’allument **en même temps**. Le retard vient donc bien de la **bobine**.',
      say: 'Et si on remplace la bobine par une résistance de même valeur ? On ferme ka : les deux lampes s’allument en même temps. Le retard vient donc bien de la bobine.',
      state: { mode: 'circuit', coil: false, from: false, closed: true, card: 'sansBobine' },
      minMs: 11000,
    },
    {
      id: 'q-sans',
      text: 'Dans le montage des deux lampes, on remplace la bobine par un conducteur ohmique de même résistance. On ferme l’interrupteur. Qu’observe-t-on ?',
      state: { mode: 'circuit', coil: false, closed: false },
      quiz: {
        kind: 'mcq',
        options: ['L2 s’allume encore en retard', 'Les deux lampes s’allument en même temps', 'Aucune lampe ne s’allume', 'L1 s’allume en retard'],
        answer: 1,
        explain: 'Sans bobine, les deux branches sont identiques : rien ne freine le courant, les deux lampes s’allument en même temps.',
        details: [
          'Les deux branches ont maintenant **la même composition** : lampe + résistance.',
          'Plus de bobine : **plus rien ne freine** l’installation du courant.',
          'Le retard venait donc **de la bobine**.',
        ],
      },
    },
    {
      id: 'noyau',
      text: 'On remet la bobine, mais **sans son noyau de fer**. Le retard existe toujours, mais il est **plus court** : le noyau de fer renforce l’effet de la bobine.',
      state: { mode: 'circuit', core: false, from: false, closed: true, card: 'noyau' },
      minMs: 10000,
    },
    {
      id: 'definition',
      text: 'La bobine **s’oppose** à l’installation du courant (retard à l’allumage) et à son annulation (retard à l’extinction). Ce phénomène s’appelle l’**auto-induction**.',
      state: { mode: 'circuit', closed: true, card: 'def' },
      minMs: 11000,
    },
    {
      id: 'q-def',
      text: 'L’auto-induction est le phénomène par lequel une bobine :',
      state: { mode: 'circuit', closed: true },
      quiz: {
        kind: 'mcq',
        options: [
          'Amplifie le courant',
          'Transforme le courant continu en courant alternatif',
          'Supprime la résistance du circuit',
          'S’oppose à l’installation et à l’annulation du courant qui la traverse',
        ],
        answer: 3,
        explain: 'Une bobine s’oppose à toute variation du courant qui la traverse : à son installation comme à son annulation. C’est l’auto-induction.',
        details: [
          'À la **fermeture** : elle retarde l’**installation** du courant.',
          'À l’**ouverture** : elle retarde son **annulation**.',
          'Elle n’amplifie rien : elle **freine les changements** du courant.',
        ],
      },
    },
    {
      id: 'cause',
      text: 'Pourquoi ? Le courant i qui traverse la bobine crée un **champ magnétique**, donc un flux à travers la bobine elle-même : son **flux propre**. Quand i varie, ce flux varie… et, comme dans l’induction, la bobine réagit en **freinant** ce changement. Elle est à la fois l’**inducteur** et l’**induit** : c’est l’**auto-induction**.',
      say: 'Pourquoi ? Le courant, i, qui traverse la bobine crée un champ magnétique, donc un flux à travers la bobine elle-même : son flux propre. Quand i varie, ce flux varie… et, comme dans l’induction, la bobine réagit en freinant ce changement. Elle est à la fois l’inducteur et l’induit : c’est l’auto-induction.',
      state: { mode: 'circuit', field: true, from: false, closed: true, card: 'cause' },
      minMs: 18000,
    },
    {
      id: 'q-cause',
      text: 'Complète la phrase.',
      state: { mode: 'circuit', field: true, closed: true },
      quiz: {
        kind: 'fill',
        sentence: 'L’auto-induction est due à la variation du flux ___ créé par la bobine à travers elle-même.',
        bank: ['lumineux', 'thermique', 'magnétique', 'électrique'],
        answer: 2,
        explain: 'Le courant de la bobine crée son propre champ magnétique : quand le courant varie, ce flux magnétique propre varie.',
        details: [
          'Le courant dans la bobine crée un **champ magnétique**.',
          'Ce champ traverse la bobine elle-même : c’est son **flux propre**.',
          'Quand i varie, ce **flux magnétique** varie : auto-induction.',
        ],
      },
    },
    {
      id: 'scope',
      text: 'Pour voir le courant i en détail, on utilise un **oscilloscope**. Mais il ne mesure que des **tensions** ! On regarde donc la tension aux bornes d’une résistance R : u = R·i a **la même forme** que i.',
      say: 'Pour voir le courant, i, en détail, on utilise un oscilloscope. Mais il ne mesure que des tensions ! On regarde donc la tension aux bornes d’une résistance, ère : u égale ère fois i, elle a la même forme que i.',
      state: { mode: 'scope', scope: 'fermeture', card: 'scope' },
      minMs: 13000,
    },
    {
      id: 'q-oscillo',
      text: 'Pour visualiser l’intensité i(t) à l’oscilloscope, on observe la tension aux bornes d’un conducteur ohmique de résistance R. Pourquoi ?',
      state: { mode: 'scope', scope: 'fermeture' },
      quiz: {
        kind: 'mcq',
        options: [
          'L’oscilloscope mesure directement les courants',
          'La tension u = R·i a la même forme que i(t)',
          'La résistance amplifie le signal',
          'Le courant i est toujours constant',
        ],
        answer: 1,
        explain: 'L’oscilloscope ne mesure que des tensions : comme u = R·i, la courbe de u a exactement la forme de i(t).',
        details: [
          'Un oscilloscope affiche des **tensions**, pas des courants.',
          'Aux bornes d’une résistance : **u = R·i**.',
          'R est constante : u suit **exactement** les variations de i.',
        ],
      },
    },
    {
      id: 'regimes',
      text: 'Sur la courbe : d’abord, i **monte** peu à peu : c’est le **régime transitoire**. Puis i reste **constant**, égal à Imax : c’est le **régime permanent**. Là, la bobine ne gêne plus le courant.',
      say: 'Sur la courbe : d’abord, i monte peu à peu : c’est le régime transitoire. Puis i reste constant, égal à i max : c’est le régime permanent. Là, la bobine ne gêne plus le courant.',
      state: { mode: 'scope', scope: 'fermeture', card: 'regimes' },
      minMs: 14000,
    },
    {
      id: 'q-regime',
      text: 'Complète la phrase.',
      state: { mode: 'scope', scope: 'fermeture' },
      quiz: {
        kind: 'fill',
        sentence: 'Le régime pendant lequel l’intensité du courant varie est appelé régime ___.',
        bank: ['transitoire', 'permanent', 'continu', 'alternatif'],
        answer: 0,
        explain: 'Pendant que i varie, on est en régime transitoire. Une fois le courant constant, on est en régime permanent.',
        details: [
          'i **varie** (monte ou descend) : régime **transitoire**.',
          'i est **constant** (i = Imax) : régime **permanent**.',
        ],
      },
    },
    {
      id: 'scope-ouvrir',
      text: 'À l’ouverture, c’est l’inverse : i ne tombe **pas d’un coup** à zéro, il **baisse peu à peu**. C’est encore un régime transitoire, avant d’arriver à zéro.',
      say: 'À l’ouverture, c’est l’inverse : i ne tombe pas d’un coup à zéro, il baisse peu à peu. C’est encore un régime transitoire, avant d’arriver à zéro.',
      state: { mode: 'scope', scope: 'ouverture', card: 'scopeOuv' },
      minMs: 12000,
    },
    {
      id: 'a-toi',
      text: 'À toi ! Ferme K, puis ouvre-le, et regarde les deux lampes. Essaie aussi sans le noyau de fer.',
      say: 'À toi ! Ferme ka, puis ouvre-le, et regarde les deux lampes. Essaie aussi sans le noyau de fer.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-piege',
      text: 'Vrai ou faux : pour observer l’auto-induction dans une bobine, il faut approcher un aimant de cette bobine.',
      state: { mode: 'circuit', field: true, closed: true },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux : aucun aimant extérieur n’est nécessaire. C’est le courant de la bobine elle-même qui crée le flux qui varie.',
        details: [
          'Dans l’induction « classique », le champ vient de l’**extérieur** (un aimant).',
          'Dans l’auto-induction, le champ vient de la **bobine elle-même**.',
          'Il suffit que **son courant varie** : fermeture ou ouverture de K.',
        ],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : une bobine s’oppose aux variations du courant qui la traverse. La lampe en série avec elle s’allume et s’éteint en retard. Pendant que i varie, c’est le régime transitoire ; quand i est constant, c’est le régime permanent.',
      state: { mode: 'circuit', closed: true, overlay: 'recap' },
      minMs: 15000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque élément à ce qui lui correspond.',
      state: { mode: 'circuit', closed: true, overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Lampe en série avec la bobine', 's’allume et s’éteint en retard'],
          ['Auto-induction', 'la bobine s’oppose aux variations de son courant'],
          ['Régime transitoire', 'l’intensité varie'],
          ['Régime permanent', 'l’intensité est constante'],
        ],
        explain: 'La bobine s’oppose à l’installation et à l’annulation du courant qui la traverse : la lampe en série avec elle s’allume et s’éteint en retard. Pendant le régime transitoire, i varie ; en régime permanent, i est constante.',
        details: [
          '**Lampe avec la bobine** : allumage et extinction **en retard**.',
          '**Auto-induction** : la bobine **freine** les variations de son courant.',
          '**Transitoire** : i **varie**.',
          '**Permanent** : i est **constante**.',
        ],
      },
    },
  ],
};
