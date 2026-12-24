/**
 * Scénario : la vitesse moyenne (2nde C, leçon 1 « Le mouvement », mini-leçon 5).
 * Fil : Awa fait 100 m en 20 s, Koffi 60 m en 10 s : qui va le plus vite ? Plus loin contre moins longtemps,
 * on ne peut pas comparer → ce que chacun fait en UNE seconde : 5 m contre 6 m → Vm = d / Δt, en m/s → le taxi
 * qui s'arrête au feu rouge : 400 m en 30 s ≈ 13,3 m/s, comme une voiture fantôme qui roulerait toujours à cette
 * vitesse ; l'arrêt compte dans Δt → le triangle pour retrouver d = Vm × Δt et Δt = d / Vm → l'élève règle une
 * course → à retenir → relier.
 * Voix : les lettres sont écrites comme elles se prononcent (« vé aime » pour Vm, « dé », « delta té »).
 */
import type { ExplainerDef } from '../types';
import { SpeedStage, type SpeedState } from '../stages/SpeedStage';

const duelDone: SpeedState = { mode: 'duel', run: 'done', results: true, perSecond: true };
const taxiDone: SpeedState = { mode: 'taxi', run: 'done', ghost: true };

export const averageSpeedExplainer: ExplainerDef<SpeedState> = {
  id: 'seconde_c_physique_ch1_p5_vitesse_moyenne',
  title: 'La vitesse moyenne',
  question: 'Comment savoir qui va le plus vite ?',
  Stage: SpeedStage,
  scenes: [
    {
      id: 'intro',
      text: 'Awa court **100 m en 20 s**. Koffi court **60 m en 10 s**. À ton avis : qui va le plus vite ?',
      say: 'Awa court cent mètres en vingt secondes. Koffi court soixante mètres en dix secondes. À ton avis : qui va le plus vite ?',
      state: { mode: 'duel', run: 'ready', card: 'question' },
      minMs: 6000,
    },
    {
      id: 'course',
      text: 'Regarde la course. Koffi s’arrête à 60 m, Awa continue jusqu’à 100 m.',
      say: 'Regarde la course. Koffi s’arrête à soixante mètres, Awa continue jusqu’à cent mètres.',
      state: { mode: 'duel', run: 'play', results: true },
      minMs: 8000,
    },
    {
      id: 'piege',
      text: 'Awa a couru **plus loin**. Koffi a couru **moins longtemps**. Comme ça, impossible de les comparer !',
      state: { mode: 'duel', run: 'done', results: true },
      minMs: 5500,
    },
    {
      id: 'chaque-seconde',
      text: 'L’astuce : regarde ce que chacun parcourt en **une seule seconde**. Une marque blanche à chaque seconde.',
      state: { mode: 'duel', run: 'play', perSecond: true },
      minMs: 8000,
    },
    {
      id: 'awa',
      text: 'Awa : 100 m en 20 s. Chaque seconde, elle fait 100 ÷ 20 = **5 m**. On dit **5 m/s**.',
      say: 'Awa : cent mètres en vingt secondes. Chaque seconde, elle fait cent divisé par vingt : cinq mètres. On dit cinq mètres par seconde.',
      state: { ...duelDone, card: 'awa', focus: 'awa' },
      minMs: 6500,
    },
    {
      id: 'koffi',
      text: 'Koffi : 60 m en 10 s. Chaque seconde, 60 ÷ 10 = **6 m**, donc **6 m/s**. C’est Koffi le plus rapide !',
      say: 'Koffi : soixante mètres en dix secondes. Chaque seconde, soixante divisé par dix : six mètres, donc six mètres par seconde. C’est Koffi le plus rapide !',
      state: { ...duelDone, card: 'koffi', focus: 'koffi' },
      minMs: 6500,
    },
    {
      id: 'formule',
      text: 'Ce calcul a un nom : la **vitesse moyenne**. On divise la distance par la durée : **Vm = d / Δt**.',
      say: 'Ce calcul a un nom : la vitesse moyenne. On divise la distance par la durée : vé aime égale dé sur delta té.',
      state: { ...duelDone, card: 'vm' },
      minMs: 6000,
    },
    {
      id: 'unites',
      text: 'La distance d en **mètres**, la durée Δt en **secondes** : la vitesse est en **mètres par seconde**, m/s.',
      say: 'La distance, dé, en mètres. La durée, delta té, en secondes. La vitesse est alors en mètres par seconde.',
      state: { ...duelDone, card: 'vm' },
      minMs: 5500,
    },
    {
      id: 'q-moussa',
      text: 'Moussa parcourt 90 m en 15 s. Quelle est sa vitesse moyenne ?',
      state: { ...duelDone, card: 'vm' },
      quiz: {
        kind: 'mcq',
        options: ['6 m/s', '1 350 m/s', '0,17 m/s', '75 m/s'],
        answer: 0,
        explain: 'Vm = d / Δt = 90 / 15 = 6 m/s : Moussa fait 6 m chaque seconde.',
        details: [
          'La formule : **Vm = d / Δt**, la distance **divisée** par la durée.',
          'Ici : 90 ÷ 15 = **6 m/s**. Vérifie : 6 m chaque seconde pendant 15 s, ça fait bien 90 m.',
          'Les pièges : 1 350, c’est 90 **×** 15 (on a multiplié) ; 0,17, c’est 15 ÷ 90 (on a divisé à l’envers) ; 75, c’est 90 − 15.',
        ],
      },
    },
    {
      id: 'q-unite',
      text: 'Complète la phrase.',
      state: { ...duelDone, card: 'vm' },
      quiz: {
        kind: 'fill',
        sentence: 'Une distance en mètres divisée par une durée en secondes donne une vitesse en ___.',
        bank: ['m/s', 'm', 's', 'm × s'],
        answer: 0,
        explain: 'Des mètres divisés par des secondes : des mètres par seconde, m/s.',
        details: [
          'L’unité suit le calcul : **mètres ÷ secondes** donne des **mètres par seconde**, notés **m/s**.',
          '« m » seul est une distance, « s » seul est une durée : ce ne sont pas des vitesses.',
          '« m × s » serait une multiplication : or la vitesse est une **division**.',
        ],
      },
    },
    {
      id: 'taxi-intro',
      text: 'Autre situation. Un taxi doit traverser **400 m** de quartier. Mais au milieu, il y a un **feu**.',
      say: 'Autre situation. Un taxi doit traverser quatre cents mètres de quartier. Mais au milieu, il y a un feu.',
      state: { mode: 'taxi', run: 'ready' },
      minMs: 5000,
    },
    {
      id: 'taxi-roule',
      text: 'Il roule à 20 m/s pendant 10 s, reste **10 s arrêté** au feu rouge, puis repart à 20 m/s pendant 10 s.',
      say: 'Il roule à vingt mètres par seconde pendant dix secondes, reste dix secondes arrêté au feu rouge, puis repart à vingt mètres par seconde pendant dix secondes.',
      state: { mode: 'taxi', run: 'play' },
      minMs: 9000,
    },
    {
      id: 'taxi-calc',
      text: 'Au total : **400 m en 30 s**. Vm = 400 / 30 ≈ **13,3 m/s**.',
      say: 'Au total : quatre cents mètres en trente secondes. Vé aime égale quatre cents sur trente : environ treize virgule trois mètres par seconde.',
      state: { mode: 'taxi', run: 'done', card: 'taxi' },
      minMs: 6000,
    },
    {
      id: 'fantome',
      text: 'Imagine une voiture qui roulerait **toujours** à 13,3 m/s, sans jamais s’arrêter. Regarde : elle arrive en même temps !',
      say: 'Imagine une voiture qui roulerait toujours à treize virgule trois mètres par seconde, sans jamais s’arrêter. Regarde : elle arrive en même temps !',
      state: { mode: 'taxi', run: 'play', ghost: true },
      minMs: 9000,
    },
    {
      id: 'moyenne',
      text: 'C’est ça, la vitesse **moyenne** : comme si le mobile allait toujours à la même vitesse. Elle ne dit rien des arrêts ni des ralentissements.',
      state: taxiDone,
      minMs: 6500,
    },
    {
      id: 'arret-compris',
      text: 'Attention : l’arrêt compte dans la durée ! On divise par **30 s**, pas par les 20 s où le taxi roulait.',
      say: 'Attention : l’arrêt compte dans la durée ! On divise par trente secondes, pas par les vingt secondes où le taxi roulait.',
      state: { ...taxiDone, card: 'taxi-faux' },
      minMs: 6000,
    },
    {
      id: 'q-bus',
      text: 'Un bus roule 300 m en 20 s, s’arrête 10 s à un arrêt, puis roule encore 300 m en 20 s. Quelle est sa vitesse moyenne sur tout le trajet ?',
      state: taxiDone,
      quiz: {
        kind: 'mcq',
        options: ['15 m/s', '12 m/s', '30 m/s', '10 m/s'],
        answer: 1,
        explain: 'd = 300 + 300 = 600 m ; Δt = 20 + 10 + 20 = 50 s, arrêt compris. Vm = 600 / 50 = 12 m/s.',
        details: [
          'La distance totale : 300 + 300 = **600 m**.',
          'La durée totale, **arrêt compris** : 20 + 10 + 20 = **50 s**.',
          'Vm = 600 ÷ 50 = **12 m/s**. Le piège : 15 m/s, c’est 600 ÷ 40, en oubliant les 10 s d’arrêt.',
        ],
      },
    },
    {
      id: 'triangle',
      text: 'Et si on cherche la distance, ou la durée ? L’astuce du **triangle** : d en haut, Vm et Δt en bas.',
      say: 'Et si on cherche la distance, ou la durée ? L’astuce du triangle : dé en haut, vé aime et delta té en bas.',
      state: { mode: 'triangle' },
      minMs: 5500,
    },
    {
      id: 'cache-d',
      text: 'Cache **d** avec ton doigt : il reste Vm à côté de Δt. Donc **d = Vm × Δt**.',
      say: 'Cache dé avec ton doigt : il reste vé aime à côté de delta té. Donc dé égale vé aime fois delta té.',
      state: { mode: 'triangle', hide: 'd' },
      minMs: 6000,
    },
    {
      id: 'cache-dt',
      text: 'Cache **Δt** : il reste d au-dessus de Vm. Donc **Δt = d / Vm**.',
      say: 'Cache delta té : il reste dé au-dessus de vé aime. Donc delta té égale dé sur vé aime.',
      state: { mode: 'triangle', hide: 'dt' },
      minMs: 6000,
    },
    {
      id: 'cache-vm',
      text: 'Et cache **Vm** : d au-dessus de Δt. On retrouve bien **Vm = d / Δt**.',
      say: 'Et cache vé aime : dé au-dessus de delta té. On retrouve bien vé aime égale dé sur delta té.',
      state: { mode: 'triangle', hide: 'vm' },
      minMs: 5500,
    },
    {
      id: 'q-pirogue',
      text: 'Une pirogue avance à la vitesse moyenne de 3 m/s pendant 40 s. Quelle distance parcourt-elle ?',
      state: { mode: 'triangle' },
      quiz: {
        kind: 'mcq',
        options: ['13,3 m', '120 m', '43 m', '0,075 m'],
        answer: 1,
        explain: 'On cherche la distance : d = Vm × Δt = 3 × 40 = 120 m.',
        details: [
          'On cherche **d** : avec le triangle, cache d, il reste **Vm × Δt**.',
          'd = 3 × 40 = **120 m** : 3 m chaque seconde, pendant 40 secondes.',
          'Les pièges : 13,3, c’est 40 ÷ 3 ; 43, c’est 3 + 40 ; 0,075, c’est 3 ÷ 40.',
        ],
      },
    },
    {
      id: 'q-vrai-faux',
      text: 'Vrai ou faux : pour trouver la durée d’un trajet, on calcule Δt = Vm / d.',
      state: { mode: 'triangle' },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux. Le triangle donne Δt = d / Vm : la distance divisée par la vitesse.',
        details: [
          'Cache **Δt** dans le triangle : il reste **d au-dessus de Vm**, donc **Δt = d / Vm**.',
          'Vérifie avec un exemple : 120 m à 3 m/s, c’est 120 ÷ 3 = **40 s**. Avec Vm / d, on trouverait 3 ÷ 120 = 0,025 s : absurde.',
        ],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Règle la distance et la durée de la course d’Awa, et regarde sa vitesse moyenne changer.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'retenir',
      text: 'Retenons. La vitesse moyenne, c’est Vm = d / Δt, en m/s. On en tire d = Vm × Δt et Δt = d / Vm. Et elle compte les arrêts.',
      say: 'Retenons. La vitesse moyenne, c’est vé aime égale dé sur delta té, en mètres par seconde. On en tire dé égale vé aime fois delta té, et delta té égale dé sur vé aime. Et elle compte les arrêts.',
      state: { ...duelDone, overlay: 'recap' },
      minMs: 10000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque élément à ce qu’il représente.',
      state: { ...duelDone, overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['d / Δt', 'la vitesse moyenne Vm'],
          ['Vm × Δt', 'la distance d'],
          ['d / Vm', 'la durée Δt'],
          ['m/s', 'l’unité de vitesse'],
        ],
        explain: 'd / Δt donne la vitesse moyenne ; Vm × Δt, la distance ; d / Vm, la durée ; et la vitesse se mesure en mètres par seconde.',
        details: [
          '**d / Δt → la vitesse moyenne Vm** : la distance divisée par la durée.',
          '**Vm × Δt → la distance d** : cache d dans le triangle.',
          '**d / Vm → la durée Δt** : cache Δt dans le triangle.',
          '**m/s → l’unité de vitesse** : des mètres par seconde.',
        ],
      },
    },
  ],
};
