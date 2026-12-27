/**
 * Scénario : qu'est-ce qu'une électrolyse ? (1re C/D, chimie, leçon 11 « Électrolyse », mini-leçon 1).
 * Explication « ciblée » n° 17 (fondateur, 2026-12-26).
 * Fil : la cuve de chlorure d'étain et ses électrodes en graphite → on allume : électrolyse, électrolyte → les ions
 * migrent (cations vers la cathode, anions vers l'anode) → à la cathode : réduction, dépôt d'étain → à l'anode :
 * oxydation, bulles de dichlore → la règle (cathode = réduction, anode = oxydation) → les plus forts réagissent →
 * piège : sans générateur, rien ne se passe (réaction forcée) → l'inverse d'une pile → l'élève allume et retourne le
 * générateur → à retenir → relier.
 * Voix : « ions étain », « ions chlorure », « dichlore » au lieu des formules.
 */
import type { ExplainerDef } from '../types';
import { ElectrolysisStage, type ElectrolysisState } from '../stages/ElectrolysisStage';

export const electrolysisExplainer: ExplainerDef<ElectrolysisState> = {
  id: 'premiere_c_chimie_l11_p01_electrolyse',
  title: 'Le courant force la réaction',
  question: 'Que se passe-t-il quand un courant traverse une solution ?',
  Stage: ElectrolysisStage,
  scenes: [
    {
      id: 'intro',
      text: 'Une cuve contient une solution de **chlorure d’étain** : des ions étain **Sn²⁺** et des ions chlorure **Cl⁻**. Deux électrodes en **graphite** y plongent, reliées à un **générateur**.',
      say: 'Une cuve contient une solution de chlorure d’étain : des ions étain et des ions chlorure. Deux électrodes en graphite y plongent, reliées à un générateur.',
      state: { mode: 'bench', off: true, card: 'cuve' },
      minMs: 12000,
    },
    {
      id: 'courant',
      text: 'On **allume** le générateur : un **courant** passe dans la solution, et des **réactions chimiques** se produisent sur les électrodes. C’est une **électrolyse**. La solution s’appelle l’**électrolyte**.',
      state: { mode: 'bench', card: 'electrolyse' },
      minMs: 15000,
    },
    {
      id: 'q-electrolyte',
      text: 'Complète la phrase.',
      state: { mode: 'bench' },
      quiz: {
        kind: 'fill',
        sentence: 'La solution utilisée au cours d’une électrolyse s’appelle un ___.',
        bank: ['indicateur', 'électrolyte', 'catalyseur'],
        answer: 1,
        explain: 'L’électrolyte est la solution dans laquelle plongent les électrodes ; ses ions conduisent le courant.',
        details: [
          'La solution où plongent les électrodes : l’**électrolyte**.',
          'Ses **ions** transportent le courant.',
          'Électrolyte → **électrolyse**.',
        ],
      },
    },
    {
      id: 'migration',
      text: 'Regarde les ions : les **cations** (positifs, Sn²⁺) vont vers l’électrode reliée au **pôle −** : la **cathode**. Les **anions** (négatifs, Cl⁻) vont vers l’**anode**, reliée au **pôle +**.',
      say: 'Regarde les ions : les cations, positifs, les ions étain, vont vers l’électrode reliée au pôle moins : la cathode. Les anions, négatifs, les ions chlorure, vont vers l’anode, reliée au pôle plus.',
      state: { mode: 'bench', labels: true, ions: true, card: 'migration' },
      minMs: 17000,
    },
    {
      id: 'q-migration',
      text: 'Complète la phrase.',
      state: { mode: 'bench', labels: true, ions: true },
      quiz: {
        kind: 'fill',
        sentence: 'Au cours d’une électrolyse, les cations migrent vers la ___.',
        bank: ['anode', 'surface', 'cathode'],
        answer: 2,
        explain: 'Les cations (ions positifs) sont attirés par l’électrode négative : la cathode. Les anions vont vers l’anode.',
        details: [
          'Cation = ion **positif**.',
          'Il est attiré par le **pôle −** : la **cathode**.',
          'Les anions vont vers l’**anode**.',
        ],
      },
    },
    {
      id: 'cathode',
      text: 'Tout près de la **cathode** : un ion Sn²⁺ **capte 2 électrons** et devient un **atome d’étain**. Un dépôt brillant, en forme d’**arbre**, pousse sur l’électrode. Capter des électrons : c’est une **réduction**.',
      say: 'Tout près de la cathode : un ion étain capte deux électrons, et devient un atome d’étain. Un dépôt brillant, en forme d’arbre, pousse sur l’électrode. Capter des électrons : c’est une réduction.',
      state: { mode: 'zoom', side: 'cathode', card: 'cathode' },
      minMs: 16000,
    },
    {
      id: 'q-cathode',
      text: 'Vrai ou faux : au cours d’une électrolyse, il se produit une oxydation à la cathode.',
      state: { mode: 'zoom', side: 'cathode' },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux : à la cathode, les cations captent des électrons, c’est une réduction. L’oxydation a lieu à l’anode.',
        details: [
          'À la cathode, les cations **captent** des électrons.',
          'Capter des électrons : **réduction**.',
          'L’**oxydation** a lieu à l’**anode**.',
        ],
      },
    },
    {
      id: 'anode',
      text: 'Tout près de l’**anode** : les ions chlorure **cèdent leurs électrons** à l’électrode et forment du **dichlore Cl₂**, un gaz : des **bulles**. Céder des électrons : c’est une **oxydation**.',
      say: 'Tout près de l’anode : les ions chlorure cèdent leurs électrons à l’électrode, et forment du dichlore, un gaz : des bulles. Céder des électrons : c’est une oxydation.',
      state: { mode: 'zoom', side: 'anode', card: 'anode' },
      minMs: 16000,
    },
    {
      id: 'q-anode',
      text: 'Au cours d’une électrolyse, il se produit à l’anode :',
      state: { mode: 'zoom', side: 'anode' },
      quiz: {
        kind: 'mcq',
        options: ['Une réduction', 'Un dépôt métallique toujours', 'Aucune réaction', 'Une oxydation'],
        answer: 3,
        explain: 'L’anode est le lieu de l’oxydation : des espèces y cèdent des électrons au circuit. C’est le miroir de la cathode.',
        details: [
          'À l’anode, des espèces **cèdent** des électrons.',
          'Céder des électrons : **oxydation**.',
          'Le dépôt métallique, lui, se fait à la **cathode**.',
        ],
      },
    },
    {
      id: 'regle',
      text: 'Pour **toutes** les électrolyses : **cathode = réduction**, **anode = oxydation**. Astuce : « anode » et « oxydation » commencent par une **voyelle** ; « cathode » et « réduction » par une **consonne**.',
      state: { mode: 'bench', labels: true, card: 'regle' },
      minMs: 16000,
    },
    {
      id: 'priorite',
      text: 'Toutes les espèces de l’électrolyte ne réagissent pas : c’est le **réducteur le plus fort** qui est **oxydé**, et l’**oxydant le plus fort** qui est **réduit**.',
      state: { mode: 'bench', labels: true, card: 'priorite' },
      minMs: 13000,
    },
    {
      id: 'q-priorite',
      text: 'Au cours d’une électrolyse, l’espèce qui est oxydée est :',
      state: { mode: 'bench', labels: true },
      quiz: {
        kind: 'mcq',
        options: ['Le réducteur le plus fort', 'Le réducteur le plus faible', 'L’oxydant le plus fort', 'L’espèce la moins concentrée dans tous les cas'],
        answer: 0,
        explain: 'C’est le réducteur le plus fort qui est oxydé à l’anode ; et symétriquement, l’oxydant le plus fort qui est réduit à la cathode.',
        details: [
          'Oxydé : le **réducteur le plus fort**.',
          'Réduit : l’**oxydant le plus fort**.',
          'Les **plus forts** réagissent en priorité.',
        ],
      },
    },
    {
      id: 'force',
      text: 'Piège : l’électrolyse ne se fait **pas toute seule**. On **éteint** le générateur : **tout s’arrête**. La réaction est **non naturelle** : c’est le courant qui la **force**.',
      state: { mode: 'bench', off: true, done: 9, labels: true, card: 'force' },
      minMs: 14000,
    },
    {
      id: 'pile',
      text: 'C’est l’**inverse d’une pile** : dans une pile, la réaction se fait **toute seule** et **fournit** du courant. Dans une électrolyse, il faut **fournir** du courant pour **forcer** la réaction.',
      state: { mode: 'compare', card: 'inverse' },
      minMs: 14000,
    },
    {
      id: 'q-force',
      text: 'La réaction chimique qui se produit au cours d’une électrolyse est qualifiée de :',
      state: { mode: 'compare' },
      quiz: {
        kind: 'mcq',
        options: ['Naturelle', 'Spontanée', 'Non naturelle', 'Instantanée et sans énergie'],
        answer: 2,
        explain: 'Elle ne se produit pas toute seule : elle exige un apport d’énergie électrique par le générateur. C’est une réaction forcée, non naturelle.',
        details: [
          'Sans générateur : **rien** ne se passe.',
          'Le courant **force** la réaction.',
          'Elle est **non naturelle**.',
        ],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Allume le générateur et regarde les électrodes. Puis retourne le générateur et rallume : où se forme le dépôt cette fois ?',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-inverse',
      text: 'On retourne le générateur : ses bornes sont inversées. Le dépôt d’étain se forme alors :',
      state: { mode: 'bench', labels: true },
      quiz: {
        kind: 'mcq',
        options: ['Toujours sur la même électrode', 'Sur l’autre électrode, devenue la cathode', 'Dans la solution, loin des électrodes', 'Nulle part'],
        answer: 1,
        explain: 'La cathode est toujours l’électrode reliée au pôle − : en retournant le générateur, c’est l’autre électrode qui devient la cathode, et l’étain s’y dépose.',
        details: [
          'Cathode = électrode reliée au **pôle −**.',
          'On retourne le générateur : la cathode **change d’électrode**.',
          'Le dépôt se forme sur la **nouvelle cathode**.',
        ],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : une électrolyse, ce sont les réactions provoquées par le passage du courant dans un électrolyte. Les cations vont vers la cathode, où ils sont réduits ; à l’anode se produit une oxydation. La réaction est forcée, non naturelle.',
      state: { mode: 'bench', overlay: 'recap' },
      minMs: 17000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque élément à ce qui lui correspond.',
      state: { mode: 'bench', overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Cathode', 'Siège d’une réduction'],
          ['Anode', 'Siège d’une oxydation'],
          ['Les cations migrent vers', 'La cathode, électrode négative'],
          ['Réaction d’électrolyse', 'Non naturelle, forcée'],
        ],
        explain: 'L’électrolyse est l’ensemble des réactions provoquées par le passage du courant. À la cathode, électrode négative, les cations captent des électrons : réduction. À l’anode, des espèces cèdent des électrons : oxydation. Les espèces les plus fortes réagissent en priorité. La réaction est forcée, non naturelle.',
        details: [
          'Cathode : **réduction**.',
          'Anode : **oxydation**.',
          'Les cations vont vers la **cathode** (pôle −).',
          'Réaction **forcée**, non naturelle.',
        ],
      },
    },
  ],
};
