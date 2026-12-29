/**
 * Scénario : descente de gradient à pas fixe (LMD, ENTD L2, analyse convexe, chapitre 5, mini-leçon 1).
 * Explication « ciblée » n° 34 (fondateur, 2026-12-28).
 * Fil : la pente dit où descendre → un pas après l'autre → deux variables → pas trop petit, à la limite, trop grand →
 * la courbure décide du pas (α < 2 / L) → quand s'arrêter → l'élève règle le pas → à retenir → relier.
 * Fonction dessinée : f(x) = (x − 3)², minimum en 3.
 * Voix : x = « iks », α = « alpha », f′ = « la dérivée », L = « èle ».
 */
import type { ExplainerDef } from '../types';
import { GradientStage, type GradientState } from '../stages/GradientStage';

export const gradientExplainer: ExplainerDef<GradientState> = {
  id: 'lmd_entd_l2_analyse_convexe_ch5_p1_gradient',
  title: 'La descente de gradient',
  question: 'Comment trouver le point le plus bas quand on ne voit que sous ses pieds ?',
  Stage: GradientStage,
  scenes: [
    {
      id: 'pente',
      text: 'On cherche le point le plus bas d’une courbe. On ne voit pas toute la vallée, seulement la **pente** sous nos pieds. Pente négative : on descend vers la **droite**. Pente positive : vers la **gauche**. Toujours **à l’opposé** de la pente.',
      say: 'On cherche le point le plus bas d’une courbe. On ne voit pas toute la vallée, seulement la pente sous nos pieds. Pente négative : on descend vers la droite. Pente positive : vers la gauche. Toujours à l’opposé de la pente.',
      state: { mode: 'pente', card: 'pente' },
      minMs: 14000,
    },
    {
      id: 'q-pente',
      text: 'Pour f(x) = (x − 5)², la dérivée est 2(x − 5). On se trouve en x = 8.',
      state: { mode: 'repos' },
      quiz: {
        kind: 'fill',
        sentence: 'Pour descendre, il faut aller vers ___.',
        bank: ['la droite, car la pente vaut 6', 'la gauche, car la pente vaut 6', 'la gauche, car la pente vaut − 6'],
        answer: 1,
        explain: 'En 8, la pente vaut 2 × (8 − 5) = 6 : positive. On va à l’opposé, donc vers la gauche, vers le minimum 5.',
        details: ['Pente : 2 × 3 = **6**.', 'Positive : ça **monte** vers la droite.', 'On descend donc vers la **gauche**.'],
      },
    },
    {
      id: 'pas',
      text: 'La règle : nouveau x = ancien x **− α × pente**. **α** est le **pas**, choisi à l’avance. Ici α = 0,25 : on part de 0, puis 1,5, puis 2,25… On se rapproche de 3. Et plus on approche, plus la pente est faible, plus les sauts sont petits.',
      say: 'La règle : nouveau iks égale ancien iks, moins alpha fois la pente. Alpha est le pas, choisi à l’avance. Ici, alpha égale zéro virgule vingt-cinq : on part de zéro, puis un et demi, puis deux virgule vingt-cinq. On se rapproche de trois. Et plus on approche, plus la pente est faible, plus les sauts sont petits.',
      state: { mode: 'pas', card: 'pas' },
      minMs: 16000,
    },
    {
      id: 'q-pas',
      text: 'Pour f(x) = (x − 5)², la dérivée est 2(x − 5). On part de x = 1 avec le pas α = 0,25. Où arrive-t-on après un pas ?',
      state: { mode: 'repos' },
      quiz: {
        kind: 'mcq',
        options: ['x = − 1', 'x = 2', 'x = 5', 'x = 3'],
        answer: 3,
        explain: 'La pente en 1 vaut 2 × (1 − 5) = − 8. On calcule 1 − 0,25 × (− 8) = 1 + 2 = 3. L’écart à 5 passe de 4 à 2.',
        details: ['Pente : 2 × (− 4) = **− 8**.', 'α × pente = **− 2**.', '1 − (− 2) = **3**. Attention au double signe moins.'],
      },
    },
    {
      id: 'deux',
      text: 'Avec deux variables, la vallée se voit **d’en haut** : chaque courbe est une même altitude. La pente devient le **gradient**, une flèche. On part à son opposé, et on change x et y **en même temps**, à partir de l’ancien point.',
      say: 'Avec deux variables, la vallée se voit d’en haut : chaque courbe est une même altitude. La pente devient le gradient, une flèche. On part à son opposé, et on change iks et i grec en même temps, à partir de l’ancien point.',
      state: { mode: 'deux', card: 'deux' },
      minMs: 13500,
    },
    {
      id: 'q-deux',
      text: 'Pour F(x, y) = x² + 3y², le gradient est (2x ; 6y). On est au point (2 ; 1), avec le pas α = 0,1. Quel est le point suivant ?',
      state: { mode: 'repos' },
      quiz: {
        kind: 'mcq',
        options: ['(1,6 ; 0,4)', '(2,4 ; 1,6)', '(1,8 ; 0,9)', '(1,6 ; 1,6)'],
        answer: 0,
        explain: 'Le gradient en (2 ; 1) est (4 ; 6). On retire 0,1 fois chaque coordonnée : 2 − 0,4 = 1,6 et 1 − 0,6 = 0,4.',
        details: ['Gradient : **(4 ; 6)**.', '× 0,1 : **(0,4 ; 0,6)**.', 'On soustrait : **(1,6 ; 0,4)**.'],
      },
    },
    {
      id: 'petit',
      text: 'Tout dépend du **pas**. Trop petit, ici α = 0,04 : on avance dans le bon sens, mais **très lentement**. Après 6 sauts, on est encore loin du minimum.',
      say: 'Tout dépend du pas. Trop petit, ici alpha égale zéro virgule zéro quatre : on avance dans le bon sens, mais très lentement. Après six sauts, on est encore loin du minimum.',
      state: { mode: 'petit', card: 'petit' },
      minMs: 13000,
    },
    {
      id: 'limite',
      text: 'Plus grand : α = 1. On saute **par-dessus** le minimum, exactement de l’autre côté. 0, 6, 0, 6… On **oscille** sans jamais descendre.',
      say: 'Plus grand : alpha égale un. On saute par-dessus le minimum, exactement de l’autre côté. Zéro, six, zéro, six… On oscille sans jamais descendre.',
      state: { mode: 'limite', card: 'limite' },
      minMs: 11500,
    },
    {
      id: 'diverge',
      text: 'Encore plus grand : α = 1,1. Chaque saut va **plus loin** que le précédent, et on **remonte** la pente. La suite **diverge**. Pour cette fonction, il faut α entre 0 et 1.',
      say: 'Encore plus grand : alpha égale un virgule un. Chaque saut va plus loin que le précédent, et on remonte la pente. La suite diverge. Pour cette fonction, il faut alpha entre zéro et un.',
      state: { mode: 'diverge', card: 'diverge' },
      minMs: 13000,
    },
    {
      id: 'q-limite',
      text: 'Vrai ou faux : pour f(x) = (x − 3)², avec α = 1 et un départ en x = 1, la suite arrive sur 3 en deux pas. (La dérivée est 2(x − 3).)',
      state: { mode: 'repos' },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux : en 1, la pente vaut − 4, donc on saute en 1 + 4 = 5. En 5, elle vaut 4, donc on revient en 1. La suite fait 1, 5, 1, 5… sans jamais toucher 3.',
        details: ['x = 1 : pente **− 4**, on va en **5**.', 'x = 5 : pente **4**, on revient en **1**.', 'Elle **oscille** pour toujours.'],
      },
    },
    {
      id: 'courbure',
      text: 'Le bon pas dépend de la **courbure**. Même pas, α = 0,3 : dans la cuvette large, ça descend ; dans la cuvette serrée, ça s’échappe. On note **L** la plus forte courbure. La règle : **α < 2 / L**.',
      say: 'Le bon pas dépend de la courbure. Prenons le même pas, alpha égale zéro virgule trois. Dans la cuvette large, ça descend. Dans la cuvette serrée, ça s’échappe. On note èle la plus forte courbure. La règle : alpha plus petit que deux sur èle.',
      state: { mode: 'courbure', card: 'courbure' },
      minMs: 14000,
    },
    {
      id: 'q-courbure',
      text: 'Le gradient d’une fonction est 5-lipschitzien : sa plus forte courbure est L = 5. On veut un pas qui fait descendre à coup sûr (α < 2 / L).',
      state: { mode: 'repos' },
      quiz: {
        kind: 'fill',
        sentence: 'Parmi ces pas, seul ___ convient.',
        bank: ['α = 2,5', 'α = 0,5', 'α = 0,3', 'α = 5'],
        answer: 2,
        explain: 'La limite est 2 / 5 = 0,4. Seul 0,3 est en dessous. 0,5 semble petit, mais il est déjà trop grand pour cette courbure.',
        details: ['2 / L = 2 / 5 = **0,4**.', '0,3 < 0,4 : **sûr**.', '0,5 > 0,4 : **pas garanti**.'],
      },
    },
    {
      id: 'stop',
      text: 'Quand s’arrêter ? Piège : ici le point ne bouge presque plus. Est-il arrivé ? **Non** : le pas est minuscule, et la **pente** est encore forte. On regarde donc aussi la pente, et on fixe un **nombre maximal** de pas.',
      say: 'Quand s’arrêter ? Piège : ici, le point ne bouge presque plus. Est-il arrivé ? Non : le pas est minuscule, et la pente est encore forte. On regarde donc aussi la pente, et on fixe un nombre maximal de pas.',
      state: { mode: 'stop', card: 'stop' },
      minMs: 13500,
    },
    {
      id: 'q-stop',
      text: 'Un programme s’arrête parce que le déplacement est devenu inférieur à 0,001. Quel contrôle montre le mieux qu’on est vraiment près du minimum ?',
      state: { mode: 'repos' },
      quiz: {
        kind: 'mcq',
        options: ['Le temps de calcul est court', 'Le gradient est presque nul', 'Le pas α est très petit', 'Le nombre de pas est élevé'],
        answer: 1,
        explain: 'Au minimum, la pente est nulle. Si le gradient est encore grand, c’est que le petit déplacement vient seulement d’un pas trop petit.',
        details: ['Déplacement = **α × pente**.', 'Il peut être petit à cause de **α**.', 'Une **pente** presque nulle, elle, ne trompe pas ici.'],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Le minimum est en 3. Trouve un pas **α** qui y arrive en 4 sauts. Puis trouve un pas qui fait **s’échapper** le point.',
      say: 'À toi ! Le minimum est en trois. Trouve un pas alpha qui y arrive en quatre sauts. Puis trouve un pas qui fait s’échapper le point.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-lab',
      text: 'Tu lances une descente de gradient. À chaque pas, la valeur de la fonction augmente : 4, puis 9, puis 20. Que fais-tu d’abord ?',
      state: { mode: 'repos' },
      quiz: {
        kind: 'mcq',
        options: ['Je fais beaucoup plus de pas', 'J’augmente le pas α', 'Je garde tout : ça va finir par baisser', 'Je diminue le pas α'],
        answer: 3,
        explain: 'La fonction grandit : on saute par-dessus le minimum, de plus en plus loin. Le pas est trop grand pour la courbure, il faut le réduire.',
        details: ['La valeur **monte** : ça diverge.', 'Cause : un pas **trop grand**.', 'Remède : un **α plus petit**.'],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : on avance **à l’opposé de la pente**, avec un pas α. Trop petit, c’est lent ; trop grand, ça diverge ; et **α < 2 / L** garantit la descente. Pour s’arrêter, on regarde **la pente**.',
      say: 'Retenons : on avance à l’opposé de la pente, avec un pas alpha. Trop petit, c’est lent ; trop grand, ça diverge ; et alpha plus petit que deux sur èle garantit la descente. Pour s’arrêter, on regarde la pente.',
      state: { mode: 'pas', overlay: 'recap' },
      minMs: 13000,
    },
    {
      id: 'q-relier',
      text: 'On minimise f(x) = (x − 3)², avec des pas α différents. Relie chaque pas à ce qui se passe.',
      state: { mode: 'pas', overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['α = 0,001', 'Presque aucun mouvement'],
          ['α = 0,25', 'L’écart est divisé par 2'],
          ['α = 1', 'La suite oscille sans fin'],
          ['α = 1,5', 'La suite s’échappe'],
        ],
        explain: 'Pour cette fonction, l’écart à 3 est multiplié par 1 − 2α à chaque pas. Avec 0,25 : par 0,5. Avec 1 : par − 1. Avec 1,5 : par − 2, donc il double en changeant de côté.',
        details: ['Multiplicateur : **1 − 2α**.', '0,25 : **0,5**.', '1 : **− 1**, on oscille.', '1,5 : **− 2**, on diverge.'],
      },
    },
  ],
};
