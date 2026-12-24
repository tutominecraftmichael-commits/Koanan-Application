/**
 * Scénario : convertir une vitesse, m/s ↔ km/h (2nde C, leçon 1 « Le mouvement », mini-leçon 6).
 * Fil : le compteur de la voiture affiche 90 km/h, mais en physique l'unité officielle est le m/s → que veut dire
 * 1 m/s ? un mètre chaque seconde → en une minute 60 m, en une heure 3 600 m = 3,6 km → 1 m/s = 3,6 km/h → le pont :
 * × 3,6 vers les km/h, ÷ 3,6 vers les m/s ; en km/h le nombre est le plus grand → 90 ÷ 3,6 = 25 m/s, on le voit sur
 * la route (25 m chaque seconde) → piège : 10 s à 90 km/h, 90 × 10 = 900 m est absurde ; 25 × 10 = 250 m → l'élève
 * tourne le compteur → à retenir → relier.
 * Voix : les unités sont dites en toutes lettres (« kilomètres par heure », « mètres par seconde »).
 */
import type { ExplainerDef } from '../types';
import { ConvertStage, type ConvertState } from '../stages/ConvertStage';

const roadDone: ConvertState = { mode: 'road', run: 'done', marks: true };
const bridgeAll: ConvertState = { mode: 'bridge', bridge: 'tip' };

export const speedUnitsExplainer: ExplainerDef<ConvertState> = {
  id: 'seconde_c_physique_ch1_p6_conversion_vitesse',
  title: 'Convertir une vitesse',
  question: 'Comment passer des km/h aux m/s ?',
  Stage: ConvertStage,
  scenes: [
    {
      id: 'intro',
      text: 'Sur la route, le compteur de la voiture affiche **90 km/h** : 90 kilomètres en une heure.',
      say: 'Sur la route, le compteur de la voiture affiche quatre-vingt-dix kilomètres par heure : quatre-vingt-dix kilomètres en une heure.',
      state: { mode: 'road', run: 'ready' },
      minMs: 5500,
    },
    {
      id: 'officielle',
      text: 'Mais en physique, l’unité officielle de la vitesse, c’est le **m/s**. Alors, 90 km/h, ça fait combien de mètres chaque seconde ?',
      say: 'Mais en physique, l’unité officielle de la vitesse, c’est le mètre par seconde. Alors, quatre-vingt-dix kilomètres par heure, ça fait combien de mètres chaque seconde ?',
      state: { mode: 'road', run: 'ready', card: 'question' },
      minMs: 6500,
    },
    {
      id: 'un-metre',
      text: 'Partons du plus simple : **1 m/s**. C’est marcher tranquillement : **1 mètre chaque seconde**.',
      say: 'Partons du plus simple : un mètre par seconde. C’est marcher tranquillement : un mètre chaque seconde.',
      state: { mode: 'hour', hour: 'sec' },
      minMs: 6000,
    },
    {
      id: 'minute',
      text: 'En une minute, il y a 60 secondes. Donc à 1 m/s, on fait **60 mètres** en une minute.',
      say: 'En une minute, il y a soixante secondes. Donc à un mètre par seconde, on fait soixante mètres en une minute.',
      state: { mode: 'hour', hour: 'min' },
      minMs: 6000,
    },
    {
      id: 'heure',
      text: 'Et en une heure ? 1 h = **3 600 s**. Donc on fait **3 600 mètres** en une heure.',
      say: 'Et en une heure ? Une heure, c’est trois mille six cents secondes. Donc on fait trois mille six cents mètres en une heure.',
      state: { mode: 'hour', hour: 'hour' },
      minMs: 7500,
    },
    {
      id: 'egal',
      text: 'Or 3 600 m, c’est **3,6 km**. Faire 3,6 km en une heure, c’est 3,6 km/h. Donc **1 m/s = 3,6 km/h**.',
      say: 'Or trois mille six cents mètres, c’est trois virgule six kilomètres. Faire trois virgule six kilomètres en une heure, c’est trois virgule six kilomètres par heure. Donc un mètre par seconde égale trois virgule six kilomètres par heure.',
      state: { mode: 'hour', hour: 'hour', card: 'one' },
      minMs: 7000,
    },
    {
      id: 'q-relation',
      text: 'Quelle est la bonne relation entre les deux unités ?',
      state: { mode: 'hour', hour: 'hour', card: 'one' },
      quiz: {
        kind: 'mcq',
        options: ['1 m/s = 10 km/h', '1 m/s = 0,36 km/h', '1 m/s = 3,6 km/h', '1 m/s = 60 km/h'],
        answer: 2,
        explain: 'À 1 m/s, on fait 3 600 m en une heure (3 600 s), soit 3,6 km : 1 m/s = 3,6 km/h.',
        details: [
          '1 m/s, c’est **1 mètre chaque seconde**.',
          'Une heure dure **3 600 s** : on fait donc 3 600 m, c’est-à-dire **3,6 km**, en une heure.',
          'D’où **1 m/s = 3,6 km/h**. Le piège 60 : il y a 60 secondes dans une minute, mais 3 600 dans une heure.',
        ],
      },
    },
    {
      id: 'pont-mult',
      text: 'Retiens le pont entre les deux unités. Des m/s vers les km/h : on **multiplie par 3,6**.',
      say: 'Retiens le pont entre les deux unités. Des mètres par seconde vers les kilomètres par heure : on multiplie par trois virgule six.',
      state: { mode: 'bridge', bridge: 'mult' },
      minMs: 6000,
    },
    {
      id: 'pont-div',
      text: 'Dans l’autre sens, des km/h vers les m/s : on **divise par 3,6**.',
      say: 'Dans l’autre sens, des kilomètres par heure vers les mètres par seconde : on divise par trois virgule six.',
      state: { mode: 'bridge', bridge: 'both' },
      minMs: 5000,
    },
    {
      id: 'astuce',
      text: 'L’astuce pour ne pas se tromper : pour la même vitesse, le nombre en **km/h est toujours le plus grand**. 25 m/s, c’est 90 km/h.',
      say: 'L’astuce pour ne pas se tromper : pour la même vitesse, le nombre en kilomètres par heure est toujours le plus grand. Vingt-cinq mètres par seconde, c’est quatre-vingt-dix kilomètres par heure.',
      state: bridgeAll,
      minMs: 7000,
    },
    {
      id: 'voiture',
      text: 'Revenons à la voiture : 90 ÷ 3,6 = **25 m/s**. Regarde : chaque seconde, elle avance de **25 mètres**.',
      say: 'Revenons à la voiture : quatre-vingt-dix divisé par trois virgule six, ça fait vingt-cinq mètres par seconde. Regarde : chaque seconde, elle avance de vingt-cinq mètres.',
      state: { mode: 'road', run: 'play', marks: true, card: 'car' },
      minMs: 7500,
    },
    {
      id: 'q-72',
      text: 'Une moto roule à 72 km/h. Quelle est sa vitesse en m/s ?',
      state: { ...roadDone, card: 'car' },
      quiz: {
        kind: 'mcq',
        options: ['259,2 m/s', '20 m/s', '72 m/s', '7,2 m/s'],
        answer: 1,
        explain: 'Des km/h vers les m/s, on divise par 3,6 : 72 ÷ 3,6 = 20 m/s.',
        details: [
          'On va **des km/h vers les m/s** : on **divise** par 3,6.',
          '72 ÷ 3,6 = **20 m/s**. Vérifie : 20 × 3,6 = 72.',
          'Le piège : 259,2, c’est 72 **×** 3,6. Le nombre en m/s doit être **plus petit** que celui en km/h.',
        ],
      },
    },
    {
      id: 'q-sens',
      text: 'Complète la phrase.',
      state: bridgeAll,
      quiz: {
        kind: 'fill',
        sentence: 'Pour passer une vitesse des m/s aux km/h, on la ___ par 3,6.',
        bank: ['multiplie', 'divise', 'additionne', 'soustrait'],
        answer: 0,
        explain: 'Des m/s vers les km/h, on multiplie par 3,6 : le nombre devient plus grand.',
        details: [
          'Vers les **km/h**, le nombre doit **grossir** : on **multiplie** par 3,6.',
          'Exemple : 25 m/s × 3,6 = **90 km/h**.',
          'On ne fait jamais d’addition ni de soustraction pour changer d’unité.',
        ],
      },
    },
    {
      id: 'q-sprinter',
      text: 'Un sprinteur court à 10 m/s. Quelle est sa vitesse en km/h ?',
      state: bridgeAll,
      quiz: {
        kind: 'mcq',
        options: ['2,8 km/h', '3,6 km/h', '10 km/h', '36 km/h'],
        answer: 3,
        explain: 'Des m/s vers les km/h, on multiplie par 3,6 : 10 × 3,6 = 36 km/h.',
        details: [
          'On va **des m/s vers les km/h** : on **multiplie** par 3,6.',
          '10 × 3,6 = **36 km/h**.',
          'Le piège : 2,8 km/h, c’est 10 ÷ 3,6, la vitesse d’un piéton lent. Un sprinteur va bien plus vite !',
        ],
      },
    },
    {
      id: 'piege',
      text: 'Attention, gros piège ! La voiture roule **10 s** à 90 km/h. Quelle distance parcourt-elle ?',
      say: 'Attention, gros piège ! La voiture roule dix secondes à quatre-vingt-dix kilomètres par heure. Quelle distance parcourt-elle ?',
      state: { mode: 'trap', trap: 'ask', card: 'trap-ask' },
      minMs: 6000,
    },
    {
      id: 'faux',
      text: 'Si on fait 90 × 10, on trouve **900 m** : presque un kilomètre en 10 secondes ! Impossible pour une voiture sur la route.',
      say: 'Si on fait quatre-vingt-dix fois dix, on trouve neuf cents mètres : presque un kilomètre en dix secondes ! Impossible pour une voiture sur la route.',
      state: { mode: 'trap', trap: 'wrong', card: 'trap-wrong' },
      minMs: 7000,
    },
    {
      id: 'pourquoi',
      text: 'L’erreur ? On a mélangé des **km/h** avec des **secondes**. Les unités doivent aller ensemble.',
      say: 'L’erreur ? On a mélangé des kilomètres par heure avec des secondes. Les unités doivent aller ensemble.',
      state: { mode: 'trap', trap: 'wrong' },
      minMs: 5000,
    },
    {
      id: 'juste',
      text: 'On convertit d’abord : 90 km/h = 25 m/s. Puis d = 25 × 10 = **250 m**. Ça, c’est la vraie distance.',
      say: 'On convertit d’abord : quatre-vingt-dix kilomètres par heure, c’est vingt-cinq mètres par seconde. Puis la distance : vingt-cinq fois dix, deux cent cinquante mètres. Ça, c’est la vraie distance.',
      state: { mode: 'trap', trap: 'right', card: 'trap-right' },
      minMs: 7500,
    },
    {
      id: 'regle',
      text: 'Retiens : avant un calcul avec des **mètres** et des **secondes**, passe toujours la vitesse en **m/s**.',
      say: 'Retiens : avant un calcul avec des mètres et des secondes, passe toujours la vitesse en mètres par seconde.',
      state: { mode: 'trap', trap: 'right' },
      minMs: 5500,
    },
    {
      id: 'q-moto',
      text: 'Vrai ou faux : une moto qui roule à 54 km/h pendant 10 s parcourt 540 m.',
      state: { mode: 'trap', trap: 'right' },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux. 54 km/h = 54 ÷ 3,6 = 15 m/s, donc d = 15 × 10 = 150 m. 540 m mélange les km/h et les secondes.',
        details: [
          'D’abord, on convertit : 54 ÷ 3,6 = **15 m/s**.',
          'Puis d = Vm × Δt = 15 × 10 = **150 m**.',
          '540 m, c’est 54 × 10 : on a gardé des **km/h** avec des **secondes**. Les unités ne vont pas ensemble.',
        ],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Tourne le compteur de vitesse, et regarde combien de mètres la voiture fait chaque seconde.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'retenir',
      text: 'Retenons. 1 m/s = 3,6 km/h. Des m/s vers les km/h, on multiplie par 3,6 ; des km/h vers les m/s, on divise par 3,6. Et on calcule toujours en m/s.',
      say: 'Retenons. Un mètre par seconde égale trois virgule six kilomètres par heure. Des mètres par seconde vers les kilomètres par heure, on multiplie par trois virgule six ; dans l’autre sens, on divise par trois virgule six. Et on calcule toujours en mètres par seconde.',
      state: { ...roadDone, overlay: 'recap' },
      minMs: 10000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque élément à ce qui lui correspond.',
      state: { ...roadDone, overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['× 3,6', 'des m/s vers les km/h'],
          ['÷ 3,6', 'des km/h vers les m/s'],
          ['90 km/h', '25 m/s'],
          ['1 h', '3 600 s'],
        ],
        explain: 'On multiplie par 3,6 pour aller vers les km/h, on divise par 3,6 pour aller vers les m/s ; 90 km/h = 25 m/s ; et une heure dure 3 600 secondes.',
        details: [
          '**× 3,6 → des m/s vers les km/h** : le nombre grossit.',
          '**÷ 3,6 → des km/h vers les m/s** : le nombre diminue.',
          '**90 km/h → 25 m/s** : 90 ÷ 3,6 = 25.',
          '**1 h → 3 600 s** : 60 minutes de 60 secondes.',
        ],
      },
    },
  ],
};
