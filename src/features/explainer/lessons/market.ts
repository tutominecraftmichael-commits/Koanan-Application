/**
 * Scénario : offre, demande et équilibre (LMD, ENTD L1, microéconomie, chapitre 1, mini-leçon 3).
 * Explication « ciblée » n° 32 (fondateur, 2026-12-28).
 * Fil : le prix bouge, on glisse sur la courbe → une autre cause, la courbe se déplace → pareil pour l'offre →
 * l'équilibre → surplus et pénurie, le prix revient tout seul → choc de demande, choc d'offre, les deux → l'élève
 * cherche le nouveau prix → à retenir → relier.
 * Le marché dessiné : demande Q = 120 − 2P, offre Q = 20 + 3P (équilibre : P = 20, Q = 80).
 */
import type { ExplainerDef } from '../types';
import { MarketStage, type MarketState } from '../stages/MarketStage';

export const marketExplainer: ExplainerDef<MarketState> = {
  id: 'lmd_entd_l1_microeconomie_ch1_p3_marche',
  title: 'Offre, demande et équilibre',
  question: 'Qui décide du prix sur un marché ?',
  Stage: MarketStage,
  scenes: [
    {
      id: 'demande',
      text: 'Côté acheteurs. Quand le prix **baisse**, on achète plus. Quand il monte, on achète moins. Regarde : le point **glisse le long** de la courbe de demande. La courbe, elle, ne bouge pas.',
      say: 'Côté acheteurs. Quand le prix baisse, on achète plus. Quand il monte, on achète moins. Regarde : le point glisse le long de la courbe de demande. La courbe, elle, ne bouge pas.',
      state: { mode: 'demande', card: 'demande' },
      minMs: 11000,
    },
    {
      id: 'deplace',
      text: 'Maintenant, le prix ne change pas, mais les **revenus augmentent**. Au même prix, on achète plus : c’est **toute la courbe** qui se déplace vers la droite. Les goûts ou le prix d’un produit concurrent font pareil.',
      say: 'Maintenant, le prix ne change pas, mais les revenus augmentent. Au même prix, on achète plus : c’est toute la courbe qui se déplace vers la droite. Les goûts ou le prix d’un produit concurrent font pareil.',
      state: { mode: 'deplace', card: 'deplace' },
      minMs: 12000,
    },
    {
      id: 'q-deplace',
      text: 'Le prix des billets de bus double. Beaucoup de gens se mettent à vouloir un vélo, alors que le prix des vélos n’a pas changé.',
      state: { mode: 'calme' },
      quiz: {
        kind: 'fill',
        sentence: 'Sur le marché des vélos, la courbe de demande ___.',
        bank: ['ne bouge pas', 'se déplace vers la gauche', 'se déplace vers la droite'],
        answer: 2,
        explain: 'Le prix du vélo n’a pas bougé : la cause est ailleurs. Au même prix, on veut plus de vélos : toute la courbe se déplace vers la droite.',
        details: ['Prix du vélo : **inchangé**.', 'Cause : le prix du **bus**, un produit concurrent.', 'Plus de demande au même prix : **vers la droite**.'],
      },
    },
    {
      id: 'offre',
      text: 'Côté vendeurs, c’est l’inverse. Quand le prix **monte**, vendre rapporte plus : on produit davantage. La courbe d’**offre** est croissante, et le point glisse dessus.',
      say: 'Côté vendeurs, c’est l’inverse. Quand le prix monte, vendre rapporte plus : on produit davantage. La courbe d’offre est croissante, et le point glisse dessus.',
      state: { mode: 'offre', card: 'offre' },
      minMs: 10000,
    },
    {
      id: 'deplace-offre',
      text: 'Et si produire coûte **moins cher** ? Une nouvelle machine, un composant en baisse : au même prix, on offre plus. La courbe d’offre va **vers la droite**. Un coût qui monte la pousse vers la gauche.',
      say: 'Et si produire coûte moins cher ? Une nouvelle machine, un composant en baisse : au même prix, on offre plus. La courbe d’offre va vers la droite. Un coût qui monte la pousse vers la gauche.',
      state: { mode: 'deplaceS', card: 'deplaceS' },
      minMs: 12000,
    },
    {
      id: 'q-offre',
      text: 'Le prix de la farine monte beaucoup. Que se passe-t-il sur le marché du pain ?',
      state: { mode: 'calme' },
      quiz: {
        kind: 'mcq',
        options: ['L’offre de pain se déplace vers la gauche', 'L’offre de pain se déplace vers la droite', 'La demande de pain se déplace vers la gauche', 'Rien ne change : la farine est un autre marché'],
        answer: 0,
        explain: 'La farine sert à fabriquer le pain : produire coûte plus cher. À chaque prix, les boulangers offrent moins : l’offre va vers la gauche.',
        details: ['La farine est un **coût de production**.', 'Coût en hausse : on offre **moins** à chaque prix.', 'La courbe d’offre va vers la **gauche**.'],
      },
    },
    {
      id: 'equilibre',
      text: 'Mets les deux courbes ensemble. Elles se croisent en un seul point : l’**équilibre**. Ici, au prix 20, on demande 80 et on offre 80. Personne n’est laissé de côté.',
      say: 'Mets les deux courbes ensemble. Elles se croisent en un seul point : l’équilibre. Ici, au prix vingt, on demande quatre-vingts et on offre quatre-vingts. Personne n’est laissé de côté.',
      state: { mode: 'equilibre', card: 'equilibre' },
      minMs: 10000,
    },
    {
      id: 'q-equilibre',
      text: 'La demande est Q = 150 − 3P et l’offre est Q = 30 + 3P. Quel est l’équilibre ?',
      state: { mode: 'calme' },
      quiz: {
        kind: 'mcq',
        options: ['P = 30 et Q = 60', 'P = 20 et Q = 90', 'P = 40 et Q = 30', 'P = 20 et Q = 60'],
        answer: 1,
        explain: 'On écrit demandé = offert : 150 − 3P = 30 + 3P, donc 6P = 120 et P = 20. Puis Q = 30 + 3 × 20 = 90, et on vérifie : 150 − 60 = 90.',
        details: ['150 − 3P = 30 + 3P.', '6P = 120, donc **P = 20**.', 'Q = 30 + 60 = **90**. Vérifie dans l’autre équation : 150 − 60 = 90.'],
      },
    },
    {
      id: 'surplus',
      text: 'Et si le prix est **trop haut** ? On offre plus qu’on ne demande : des produits restent invendus. C’est un **surplus**. Pour vendre, les vendeurs baissent le prix… jusqu’à l’équilibre.',
      say: 'Et si le prix est trop haut ? On offre plus qu’on ne demande : des produits restent invendus. C’est un surplus. Pour vendre, les vendeurs baissent le prix… jusqu’à l’équilibre.',
      state: { mode: 'surplus', card: 'surplus' },
      minMs: 13000,
    },
    {
      id: 'penurie',
      text: 'Et **trop bas** ? On demande plus qu’on n’offre : il en manque. C’est une **pénurie**. Des acheteurs acceptent de payer plus, et le prix remonte… jusqu’à l’équilibre. Il y revient toujours : c’est un équilibre **stable**.',
      say: 'Et trop bas ? On demande plus qu’on n’offre : il en manque. C’est une pénurie. Des acheteurs acceptent de payer plus, et le prix remonte… jusqu’à l’équilibre. Il y revient toujours : c’est un équilibre stable.',
      state: { mode: 'penurie', card: 'penurie' },
      minMs: 14000,
    },
    {
      id: 'q-surplus',
      text: 'La demande est Q = 150 − 3P et l’offre est Q = 30 + 3P. Le prix affiché est P = 30.',
      state: { mode: 'calme' },
      quiz: {
        kind: 'fill',
        sentence: 'À ce prix, il y a ___.',
        bank: ['une pénurie de 60', 'un surplus de 120', 'un surplus de 60', 'l’équilibre'],
        answer: 2,
        explain: 'On demande 150 − 90 = 60 et on offre 30 + 90 = 120. Offert − demandé = 60 : un surplus de 60 unités.',
        details: ['Demandé : 150 − 90 = **60**.', 'Offert : 30 + 90 = **120**.', '120 − 60 = **60** de trop.'],
      },
    },
    {
      id: 'choc-demande',
      text: 'Un choc : la **demande monte**. À l’ancien prix, il en manque. Le prix grimpe jusqu’au nouveau croisement. Résultat : prix **plus haut**, quantité **plus grande**. Les deux vont dans le même sens.',
      say: 'Un choc : la demande monte. À l’ancien prix, il en manque. Le prix grimpe jusqu’au nouveau croisement. Résultat : prix plus haut, quantité plus grande. Les deux vont dans le même sens.',
      state: { mode: 'chocD', card: 'chocD' },
      minMs: 14000,
    },
    {
      id: 'choc-offre',
      text: 'Autre choc : l’**offre monte**. À l’ancien prix, il y a des invendus. Le prix descend. Résultat : prix **plus bas**, quantité **plus grande**. Cette fois, ils vont en sens opposés.',
      say: 'Autre choc : l’offre monte. À l’ancien prix, il y a des invendus. Le prix descend. Résultat : prix plus bas, quantité plus grande. Cette fois, ils vont en sens opposés.',
      state: { mode: 'chocS', card: 'chocS' },
      minMs: 14000,
    },
    {
      id: 'q-choc',
      text: 'Une maladie détruit une partie des élevages de poulets. Les goûts des clients ne changent pas. Que deviennent le prix et la quantité vendue ?',
      state: { mode: 'calme' },
      quiz: {
        kind: 'mcq',
        options: ['Le prix baisse, la quantité monte', 'Les deux montent', 'Les deux baissent', 'Le prix monte, la quantité baisse'],
        answer: 3,
        explain: 'C’est l’offre qui baisse : la courbe d’offre va vers la gauche. Le croisement remonte le long de la demande : prix plus haut, quantité plus petite.',
        details: ['Quelle courbe bouge ? **L’offre**.', 'Dans quel sens ? Vers la **gauche**.', 'Choc d’offre : prix et quantité vont en **sens opposés**.'],
      },
    },
    {
      id: 'double',
      text: 'Et si les deux montent **en même temps** ? La quantité augmente à coup sûr. Mais le prix, lui, peut monter **ou** baisser : tout dépend du choc le plus fort. Regarde le point vert : il monte, il descend, mais reste à droite.',
      say: 'Et si les deux montent en même temps ? La quantité augmente à coup sûr. Mais le prix, lui, peut monter ou baisser : tout dépend du choc le plus fort. Regarde le point vert : il monte, il descend, mais reste à droite.',
      state: { mode: 'double', card: 'double' },
      minMs: 14000,
    },
    {
      id: 'q-double',
      text: 'Vrai ou faux : si la demande et l’offre baissent en même temps, le prix baisse forcément.',
      state: { mode: 'calme' },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux : une demande qui baisse pousse le prix vers le bas, une offre qui baisse le pousse vers le haut. Sans connaître la taille des chocs, on ne sait pas. Ce qui est sûr, c’est que la quantité baisse.',
        details: ['Demande en baisse : prix **vers le bas**.', 'Offre en baisse : prix **vers le haut**.', 'Seule la **quantité** est certaine : elle baisse.'],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Un choc vient de frapper le marché. Règle le **prix** pour retrouver l’équilibre : demandé = offert. Puis recommence avec **l’autre choc**.',
      say: 'À toi ! Un choc vient de frapper le marché. Règle le prix pour retrouver l’équilibre : demandé égale offert. Puis recommence avec l’autre choc.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-lab',
      text: 'Un nouveau procédé fait baisser le coût des panneaux solaires, et l’offre augmente. Le marché passe à un nouvel équilibre.',
      state: { mode: 'calme' },
      quiz: {
        kind: 'fill',
        sentence: 'Au nouvel équilibre, le prix ___.',
        bank: ['est plus haut et la quantité plus petite', 'est plus bas et la quantité plus grande', 'est plus bas et la quantité plus petite'],
        answer: 1,
        explain: 'Offre en hausse : à l’ancien prix il y a des invendus, le prix baisse, et de nouveaux acheteurs arrivent. La quantité vendue augmente.',
        details: ['La courbe d’offre va vers la **droite**.', 'Surplus : le prix **baisse**.', 'On descend le long de la demande : quantité **plus grande**.'],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : le prix du bien fait **glisser** le point, une autre cause **déplace** la courbe. Trop haut, surplus ; trop bas, pénurie : le prix revient à l’**équilibre**.',
      say: 'Retenons : le prix du bien fait glisser le point, une autre cause déplace la courbe. Trop haut, surplus ; trop bas, pénurie : le prix revient à l’équilibre.',
      state: { mode: 'equilibre', overlay: 'recap' },
      minMs: 11000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque situation à son effet.',
      state: { mode: 'equilibre', overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Prix au-dessus de l’équilibre', 'Surplus : le prix va baisser'],
          ['Prix en dessous de l’équilibre', 'Pénurie : le prix va monter'],
          ['La demande baisse', 'Prix et quantité baissent'],
          ['L’offre baisse', 'Prix en hausse, quantité en baisse'],
        ],
        explain: 'Hors équilibre, le prix corrige l’écart. Un choc de demande pousse prix et quantité dans le même sens ; un choc d’offre, en sens opposés.',
        details: ['Trop haut : **surplus**.', 'Trop bas : **pénurie**.', 'Choc de demande : **même sens**.', 'Choc d’offre : **sens opposés**.'],
      },
    },
  ],
};
