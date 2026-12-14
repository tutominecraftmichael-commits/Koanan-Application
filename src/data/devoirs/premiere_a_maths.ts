/**
 * « Exercices type devoir » des mini-leçons de maths de 1re A (fondateur, 2026-12-13).
 * Fusionné dans DEVOIRS de premiere_maths.ts (même paquet premiere_maths).
 * Règles : données NOUVELLES (jamais celles de la fiche), énoncé autonome, chaque résultat recalculé,
 * puis `npm run check:cours`.
 */
import type { DevoirExercise } from '../../lib/curriculum/types';

const A1 = 'premiere_a1_maths_numerique_l01_equations_inequations_dans_r';
const A2 = 'premiere_a1_maths_numerique_l02_denombrement';

/** Texte brut : les « \ » du LaTeX s'écrivent une seule fois. */
const r = String.raw;

export const DEVOIRS_1A: Record<string, DevoirExercise> = {
  // ===========================================================================
  // 1re A — Leçon 1 : Équations et inéquations dans ℝ
  // ===========================================================================
  [`${A1}_p01`]: {
    id: `${A1}_p01_devoir`,
    statement: r`On considère $A(x)=5x^2-2x+7$, $B(x)=-x^2+6$, $D(x)=(x+3)(2x-1)$ et $C(x)=(m-2)x^2+3x-1$, où $m$ est un nombre réel.`,
    questions: [
      {
        ask: r`Donne les coefficients $a$, $b$ et $c$ de $A(x)$.`,
        steps: [r`On lit $a$ devant $x^2$, $b$ devant $x$ et $c$ seul.`, r`$a=5$, $b=-2$, $c=7$.`],
        check: { options: [r`$a=5$, $b=-2$, $c=7$`, r`$a=5$, $b=2$, $c=7$`, r`$a=7$, $b=-2$, $c=5$`, r`$a=-2$, $b=5$, $c=7$`], correct: 0 },
      },
      {
        ask: r`Donne les coefficients de $B(x)$.`,
        steps: [r`Il n’y a pas de terme en $x$ : $b=0$.`, r`$a=-1$ (le signe moins devant $x^2$), $b=0$, $c=6$.`],
        check: { options: [r`$a=-1$, $b=0$, $c=6$`, r`$a=1$, $b=0$, $c=6$`, r`$a=-1$, $b=6$, $c=0$`, r`$a=0$, $b=-1$, $c=6$`], correct: 0 },
      },
      {
        ask: r`Développe $D(x)$ et donne ses coefficients.`,
        steps: [r`$D(x)=2x^2-x+6x-3$.`, r`$D(x)=2x^2+5x-3$ : $a=2$, $b=5$, $c=-3$.`],
        check: { options: [r`$a=2$, $b=5$, $c=-3$`, r`$a=2$, $b=-5$, $c=-3$`, r`$a=2$, $b=7$, $c=-3$`, r`$a=1$, $b=5$, $c=-3$`], correct: 0 },
      },
      {
        ask: r`Pour quelles valeurs de $m$ l’expression $C(x)$ est-elle un polynôme du second degré ?`,
        steps: [r`Il faut que le coefficient de $x^2$ ne soit pas nul : $m-2\neq 0$.`, r`Donc $m\neq 2$ (si $m=2$, $C(x)=3x-1$ est du premier degré).`],
        check: { options: [r`Pour tout $m\neq 2$`, r`Seulement pour $m=2$`, r`Pour tout réel $m$`, r`Pour tout $m\neq -2$`], correct: 0 },
      },
    ],
  },
  [`${A1}_p02`]: {
    id: `${A1}_p02_devoir`,
    statement: r`On considère les polynômes $P(x)=3x^2-5x+2$, $Q(x)=x^2+6x+9$, $R(x)=2x^2+x+4$ et $S(x)=-x^2+2x+8$.`,
    questions: [
      {
        ask: r`Calcule le discriminant de $P$.`,
        steps: [r`$a=3$, $b=-5$, $c=2$.`, r`$\Delta=(-5)^2-4\times 3\times 2=25-24=1$.`],
        check: { options: [r`$1$`, r`$49$`, r`$-1$`, r`$25$`], correct: 0 },
      },
      {
        ask: r`Calcule le discriminant de $Q$.`,
        steps: [r`$a=1$, $b=6$, $c=9$.`, r`$\Delta=6^2-4\times 1\times 9=36-36=0$.`],
        check: { options: [r`$0$`, r`$72$`, r`$-36$`, r`$36$`], correct: 0 },
      },
      {
        ask: r`Calcule le discriminant de $R$.`,
        steps: [r`$a=2$, $b=1$, $c=4$.`, r`$\Delta=1^2-4\times 2\times 4=1-32=-31$.`],
        check: { options: [r`$-31$`, r`$33$`, r`$-7$`, r`$31$`], correct: 0 },
      },
      {
        ask: r`Calcule le discriminant de $S$ (attention au signe de $a$).`,
        steps: [r`$a=-1$, $b=2$, $c=8$.`, r`$\Delta=2^2-4\times(-1)\times 8=4+32=36$.`],
        check: { options: [r`$36$`, r`$-28$`, r`$28$`, r`$-36$`], correct: 0 },
      },
    ],
  },
  [`${A1}_p03`]: {
    id: `${A1}_p03_devoir`,
    statement: r`Résous dans $\mathbb{R}$ les équations $x^2-7x+10=0$, $9x^2-6x+1=0$ et $2x^2+3x+5=0$, puis le problème suivant : un rectangle a une longueur qui dépasse sa largeur de $4$ m et une aire de $60$ m².`,
    questions: [
      {
        ask: r`Résous $x^2-7x+10=0$.`,
        steps: [r`$\Delta=49-40=9>0$, $\sqrt{\Delta}=3$.`, r`$x_1=\dfrac{7-3}{2}=2$ et $x_2=\dfrac{7+3}{2}=5$ : $S=\{2 ; 5\}$.`],
        check: { options: [r`$S=\{2 ; 5\}$`, r`$S=\{-2 ; -5\}$`, r`$S=\{2\}$`, r`$S=\emptyset$`], correct: 0 },
      },
      {
        ask: r`Résous $9x^2-6x+1=0$.`,
        steps: [r`$\Delta=36-36=0$ : une solution unique.`, r`$x_0=\dfrac{6}{18}=\dfrac{1}{3}$ : $S=\left\{\dfrac{1}{3}\right\}$.`],
        check: { options: [r`$S=\left\{\dfrac{1}{3}\right\}$`, r`$S=\left\{-\dfrac{1}{3}\right\}$`, r`$S=\{3\}$`, r`$S=\emptyset$`], correct: 0 },
      },
      {
        ask: r`Résous $2x^2+3x+5=0$.`,
        steps: [r`$\Delta=9-40=-31<0$.`, r`Pas de solution dans $\mathbb{R}$ : $S=\emptyset$.`],
        check: { options: [r`$S=\emptyset$`, r`$S=\{-1 ; 5\}$`, r`$S=\left\{-\dfrac{3}{4}\right\}$`, r`$S=\mathbb{R}$`], correct: 0 },
      },
      {
        ask: r`On note $x$ la largeur du rectangle (en m). Écris l’équation, résous-la et donne les dimensions.`,
        steps: [r`$x(x+4)=60$, soit $x^2+4x-60=0$.`, r`$\Delta=16+240=256$, $\sqrt{\Delta}=16$ : $x=\dfrac{-4+16}{2}=6$ ou $x=\dfrac{-4-16}{2}=-10$.`, r`Une largeur est positive : largeur $6$ m et longueur $10$ m.`],
        check: { options: [r`Largeur $6$ m, longueur $10$ m`, r`Largeur $10$ m, longueur $14$ m`, r`Largeur $5$ m, longueur $12$ m`, r`Largeur $4$ m, longueur $15$ m`], correct: 0 },
      },
    ],
  },
  [`${A1}_p04`]: {
    id: `${A1}_p04_devoir`,
    statement: r`On considère $P(x)=2x^2-2x-12$, $Q(x)=-3x^2+12x-12$, $R(x)=x^2+x+3$ et $S(x)=4x^2-9$.`,
    questions: [
      {
        ask: r`Factorise $P(x)$.`,
        steps: [r`$\Delta=4+96=100$, zéros $\dfrac{2-10}{4}=-2$ et $\dfrac{2+10}{4}=3$.`, r`$P(x)=2(x-3)(x+2)$ (on n’oublie pas $a=2$ devant).`],
        check: { options: [r`$2(x-3)(x+2)$`, r`$(x-3)(x+2)$`, r`$2(x+3)(x-2)$`, r`$2(x-6)(x+1)$`], correct: 0 },
      },
      {
        ask: r`Factorise $Q(x)$.`,
        steps: [r`$\Delta=144-4\times(-3)\times(-12)=144-144=0$.`, r`$x_0=\dfrac{-12}{2\times(-3)}=2$, donc $Q(x)=-3(x-2)^2$.`],
        check: { options: [r`$-3(x-2)^2$`, r`$3(x-2)^2$`, r`$-3(x+2)^2$`, r`$(x-2)^2$`], correct: 0 },
      },
      {
        ask: r`$R(x)$ est-il factorisable dans $\mathbb{R}$ ?`,
        steps: [r`$\Delta=1-12=-11<0$.`, r`$R$ n’a pas de zéro : il n’est pas factorisable dans $\mathbb{R}$.`],
        check: { options: [r`Non, car $\Delta<0$`, r`Oui : $R(x)=(x+1)(x+3)$`, r`Oui : $R(x)=(x+1)^2$`, r`Non, car $\Delta=0$`], correct: 0 },
      },
      {
        ask: r`Factorise $S(x)$ à l’aide du discriminant.`,
        steps: [r`$a=4$, $b=0$, $c=-9$ : $\Delta=0+144=144$, $\sqrt{\Delta}=12$.`, r`Zéros $\pm\dfrac{12}{8}=\pm\dfrac{3}{2}$, donc $S(x)=4\left(x-\dfrac{3}{2}\right)\left(x+\dfrac{3}{2}\right)=(2x-3)(2x+3)$.`],
        check: { options: [r`$(2x-3)(2x+3)$`, r`$(4x-3)(4x+3)$`, r`$(2x-9)(2x+9)$`, r`$4(x-3)(x+3)$`], correct: 0 },
      },
    ],
  },
  [`${A1}_p05`]: {
    id: `${A1}_p05_devoir`,
    statement: r`On considère $P(x)=x^2-2x-8$, $Q(x)=-2x^2+3x-5$ et $R(x)=4x^2+12x+9$.`,
    questions: [
      {
        ask: r`Détermine les zéros de $P$.`,
        steps: [r`$\Delta=4+32=36$, $\sqrt{\Delta}=6$.`, r`$x_1=\dfrac{2-6}{2}=-2$ et $x_2=\dfrac{2+6}{2}=4$.`],
        check: { options: [r`$-2$ et $4$`, r`$2$ et $-4$`, r`$-1$ et $8$`, r`$-4$ et $-2$`], correct: 0 },
      },
      {
        ask: r`Quel est le signe de $P(x)$ pour $x$ dans $]-2 ; 4[$ ?`,
        steps: [r`$a=1>0$ : $P$ est positif à l’extérieur des zéros.`, r`Entre les zéros, il est du signe contraire de $a$ : négatif.`],
        check: { options: [r`Négatif`, r`Positif`, r`Nul`, r`Positif puis négatif`], correct: 0 },
      },
      {
        ask: r`Donne le signe de $Q(x)$ pour tout réel $x$.`,
        steps: [r`$\Delta=9-40=-31<0$ : aucun zéro.`, r`$Q$ est toujours du signe de $a=-2$ : $Q(x)<0$ pour tout $x$.`],
        check: { options: [r`Toujours négatif`, r`Toujours positif`, r`Positif entre ses zéros`, r`Nul en $x=\dfrac{3}{4}$`], correct: 0 },
      },
      {
        ask: r`Donne le signe de $R(x)$.`,
        steps: [r`$\Delta=144-144=0$, zéro $x_0=\dfrac{-12}{8}=-\dfrac{3}{2}$.`, r`$a=4>0$ : $R(x)>0$ pour $x\neq-\dfrac{3}{2}$ et $R\left(-\dfrac{3}{2}\right)=0$.`],
        check: { options: [r`Positif, nul seulement en $-\dfrac{3}{2}$`, r`Négatif, nul seulement en $-\dfrac{3}{2}$`, r`Toujours strictement positif`, r`Positif, nul seulement en $\dfrac{3}{2}$`], correct: 0 },
      },
    ],
  },
  [`${A1}_p06`]: {
    id: `${A1}_p06_devoir`,
    statement: r`Résous dans $\mathbb{R}$ les inéquations $x^2-5x+6\leq 0$, $-x^2-x+6<0$, $x^2+2x+5>0$ et $9x^2-12x+4\leq 0$.`,
    questions: [
      {
        ask: r`Résous $x^2-5x+6\leq 0$.`,
        steps: [r`$\Delta=25-24=1$ : zéros $2$ et $3$.`, r`$a=1>0$ : négatif entre les zéros, bornes comprises (inégalité large) : $S=[2 ; 3]$.`],
        check: { options: [r`$S=[2 ; 3]$`, r`$S=]2 ; 3[$`, r`$S=]-\infty ; 2]\cup[3 ; +\infty[$`, r`$S=\{2 ; 3\}$`], correct: 0 },
      },
      {
        ask: r`Résous $-x^2-x+6<0$.`,
        steps: [r`$\Delta=1+24=25$ : zéros $\dfrac{1-5}{-2}=2$ et $\dfrac{1+5}{-2}=-3$.`, r`$a=-1<0$ : négatif à l’extérieur des zéros, bornes exclues : $S=]-\infty ; -3[\cup]2 ; +\infty[$.`],
        check: { options: [r`$S=]-\infty ; -3[\cup]2 ; +\infty[$`, r`$S=]-3 ; 2[$`, r`$S=]-\infty ; -2[\cup]3 ; +\infty[$`, r`$S=[-3 ; 2]$`], correct: 0 },
      },
      {
        ask: r`Résous $x^2+2x+5>0$.`,
        steps: [r`$\Delta=4-20=-16<0$ : aucun zéro.`, r`$a=1>0$ : toujours strictement positif, donc $S=\mathbb{R}$.`],
        check: { options: [r`$S=\mathbb{R}$`, r`$S=\emptyset$`, r`$S=]-1 ; +\infty[$`, r`$S=]-5 ; 1[$`], correct: 0 },
      },
      {
        ask: r`Résous $9x^2-12x+4\leq 0$.`,
        steps: [r`$\Delta=144-144=0$, zéro $x_0=\dfrac{12}{18}=\dfrac{2}{3}$.`, r`$a=9>0$ : positif sauf en $\dfrac{2}{3}$ où il est nul. Seul $\dfrac{2}{3}$ convient : $S=\left\{\dfrac{2}{3}\right\}$.`],
        check: { options: [r`$S=\left\{\dfrac{2}{3}\right\}$`, r`$S=\emptyset$`, r`$S=\mathbb{R}$`, r`$S=\left]-\infty ; \dfrac{2}{3}\right]$`], correct: 0 },
      },
    ],
  },
  [`${A1}_p07`]: {
    id: `${A1}_p07_devoir`,
    statement: r`Résous dans $\mathbb{R}$ les équations $\dfrac{2x+6}{x-4}=0$, $\dfrac{4x-8}{x-2}=0$ et $\dfrac{x+5}{3x+1}=1$.`,
    questions: [
      {
        ask: r`Résous $\dfrac{2x+6}{x-4}=0$.`,
        steps: [r`Contrainte : $x-4\neq 0$, soit $x\neq 4$.`, r`Numérateur nul : $2x+6=0$, $x=-3$, qui vérifie la contrainte : $S=\{-3\}$.`],
        check: { options: [r`$S=\{-3\}$`, r`$S=\{4\}$`, r`$S=\{-3 ; 4\}$`, r`$S=\{3\}$`], correct: 0 },
      },
      {
        ask: r`Résous $\dfrac{4x-8}{x-2}=0$.`,
        steps: [r`Contrainte : $x\neq 2$.`, r`Numérateur nul : $x=2$, valeur interdite. Aucune solution : $S=\emptyset$.`],
        check: { options: [r`$S=\emptyset$`, r`$S=\{2\}$`, r`$S=\mathbb{R}$`, r`$S=\{4\}$`], correct: 0 },
      },
      {
        ask: r`Ramène $\dfrac{x+5}{3x+1}=1$ à une équation « quotient égal à zéro ».`,
        steps: [r`Contrainte : $x\neq-\dfrac{1}{3}$. On écrit $\dfrac{x+5}{3x+1}-\dfrac{3x+1}{3x+1}=0$.`, r`$\dfrac{x+5-3x-1}{3x+1}=\dfrac{-2x+4}{3x+1}=0$.`],
        check: { options: [r`$\dfrac{-2x+4}{3x+1}=0$`, r`$\dfrac{4x+6}{3x+1}=0$`, r`$\dfrac{-2x+6}{3x+1}=0$`, r`$\dfrac{x+4}{3x+1}=0$`], correct: 0 },
      },
      {
        ask: r`Termine la résolution de $\dfrac{x+5}{3x+1}=1$.`,
        steps: [r`$-2x+4=0$ donne $x=2$.`, r`$2\neq-\dfrac{1}{3}$ : la contrainte est respectée, $S=\{2\}$.`],
        check: { options: [r`$S=\{2\}$`, r`$S=\left\{-\dfrac{1}{3}\right\}$`, r`$S=\emptyset$`, r`$S=\{-2\}$`], correct: 0 },
      },
    ],
  },
  [`${A1}_p08`]: {
    id: `${A1}_p08_devoir`,
    statement: r`On considère $F(x)=\dfrac{x+2}{x-3}$.`,
    questions: [
      {
        ask: r`Quelle est la valeur interdite de $F$ ?`,
        steps: [r`Le dénominateur ne doit pas s’annuler : $x-3\neq 0$.`, r`La valeur interdite est $3$.`],
        check: { options: [r`$3$`, r`$-2$`, r`$-3$`, r`$2$`], correct: 0 },
      },
      {
        ask: r`Quel est le signe de $F(x)$ pour $x$ dans $]-2 ; 3[$ ?`,
        steps: [r`Pour $-2<x<3$ : $x+2>0$ et $x-3<0$.`, r`Un positif divisé par un négatif : $F(x)<0$.`],
        check: { options: [r`Négatif`, r`Positif`, r`Nul`, r`Non défini`], correct: 0 },
      },
      {
        ask: r`Résous $F(x)\leq 0$.`,
        steps: [r`$F$ est négatif sur $]-2 ; 3[$, nul en $-2$ (numérateur nul), non défini en $3$.`, r`Inégalité large : on inclut $-2$, jamais $3$ : $S=[-2 ; 3[$.`],
        check: { options: [r`$S=[-2 ; 3[$`, r`$S=[-2 ; 3]$`, r`$S=]-2 ; 3[$`, r`$S=]-\infty ; -2]\cup]3 ; +\infty[$`], correct: 0 },
      },
      {
        ask: r`Résous $F(x)\geq 2$.`,
        steps: [r`$\dfrac{x+2}{x-3}-2=\dfrac{x+2-2x+6}{x-3}=\dfrac{-x+8}{x-3}\geq 0$.`, r`Le numérateur s’annule en $8$, le dénominateur en $3$. Le quotient est positif entre $3$ et $8$, négatif ailleurs.`, r`$8$ est inclus (quotient nul), $3$ est exclu : $S=]3 ; 8]$.`],
        check: { options: [r`$S=]3 ; 8]$`, r`$S=[3 ; 8]$`, r`$S=]-\infty ; 3[\cup[8 ; +\infty[$`, r`$S=]3 ; 8[$`], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 1re A — Leçon 2 : Dénombrement
  // ===========================================================================
  [`${A2}_p01`]: {
    id: `${A2}_p01_devoir`,
    statement: r`On donne $E=\{1 ; 2 ; 3 ; 4 ; 5 ; 6 ; 7 ; 8 ; 9 ; 10 ; 11 ; 12\}$, $A$ l’ensemble des multiples de $3$ de $E$ et $B$ l’ensemble des diviseurs de $12$ de $E$.`,
    questions: [
      {
        ask: r`Donne $Card(E)$ et $Card(A)$.`,
        steps: [r`$E$ contient les entiers de $1$ à $12$ : $Card(E)=12$.`, r`$A=\{3 ; 6 ; 9 ; 12\}$ : $Card(A)=4$.`],
        check: { options: [r`$Card(E)=12$ et $Card(A)=4$`, r`$Card(E)=12$ et $Card(A)=3$`, r`$Card(E)=11$ et $Card(A)=4$`, r`$Card(E)=12$ et $Card(A)=5$`], correct: 0 },
      },
      {
        ask: r`Combien d’éléments a le complémentaire de $A$ dans $E$ ?`,
        steps: [r`$Card(\bar{A})=Card(E)-Card(A)$.`, r`$Card(\bar{A})=12-4=8$.`],
        check: { options: [r`$8$`, r`$4$`, r`$16$`, r`$9$`], correct: 0 },
      },
      {
        ask: r`Écris $B$ et donne son cardinal.`,
        steps: [r`Les diviseurs de $12$ sont $1$, $2$, $3$, $4$, $6$ et $12$.`, r`$B=\{1 ; 2 ; 3 ; 4 ; 6 ; 12\}$ et $Card(B)=6$.`],
        check: { options: [r`$B=\{1 ; 2 ; 3 ; 4 ; 6 ; 12\}$, $Card(B)=6$`, r`$B=\{2 ; 3 ; 4 ; 6\}$, $Card(B)=4$`, r`$B=\{1 ; 2 ; 3 ; 4 ; 6\}$, $Card(B)=5$`, r`$B=\{12 ; 24\}$, $Card(B)=2$`], correct: 0 },
      },
      {
        ask: r`Écris le complémentaire de $B$ dans $E$.`,
        steps: [r`On garde les éléments de $E$ qui ne divisent pas $12$.`, r`$\bar{B}=\{5 ; 7 ; 8 ; 9 ; 10 ; 11\}$, et on vérifie : $12-6=6$ éléments.`],
        check: { options: [r`$\{5 ; 7 ; 8 ; 9 ; 10 ; 11\}$`, r`$\{5 ; 7 ; 9 ; 11\}$`, r`$\{1 ; 2 ; 3 ; 4 ; 6 ; 12\}$`, r`$\{7 ; 8 ; 9 ; 10 ; 11\}$`], correct: 0 },
      },
    ],
  },
  [`${A2}_p02`]: {
    id: `${A2}_p02_devoir`,
    statement: r`Une boutique propose un T-shirt dont on choisit la couleur dans $C=\{\text{rouge} ; \text{vert} ; \text{bleu} ; \text{noir}\}$ puis la taille dans $T=\{S ; M ; L\}$.`,
    questions: [
      {
        ask: r`Un choix s’écrit (couleur ; taille). De quel ensemble est-il un élément ?`,
        steps: [r`Le premier élément est pris dans $C$, le second dans $T$.`, r`C’est un élément du produit cartésien $C\times T$.`],
        check: { options: [r`$C\times T$`, r`$T\times C$`, r`$C$`, r`$T\times T$`], correct: 0 },
      },
      {
        ask: r`Combien de T-shirts différents peut-on choisir ?`,
        steps: [r`$Card(C\times T)=Card(C)\times Card(T)$.`, r`$4\times 3=12$ choix.`],
        check: { options: [r`$12$`, r`$7$`, r`$64$`, r`$81$`], correct: 0 },
      },
      {
        ask: r`Le couple $(M ; \text{vert})$ est-il un élément de $C\times T$ ?`,
        steps: [r`Dans $C\times T$, le premier élément doit être une couleur.`, r`Ici le premier élément est une taille : $(M ; \text{vert})$ est un élément de $T\times C$, pas de $C\times T$.`],
        check: { options: [r`Non, c’est un élément de $T\times C$`, r`Oui`, r`Non, il n’appartient à aucun produit`, r`Oui, l’ordre ne compte pas`], correct: 0 },
      },
      {
        ask: r`On ajoute le choix du motif dans $\{\text{uni} ; \text{rayé}\}$. Combien de T-shirts différents ?`,
        steps: [r`On multiplie encore par le nombre de motifs.`, r`$4\times 3\times 2=24$ choix.`],
        check: { options: [r`$24$`, r`$14$`, r`$9$`, r`$12$`], correct: 0 },
      },
    ],
  },
  [`${A2}_p03`]: {
    id: `${A2}_p03_devoir`,
    statement: r`Le code d’un cadenas est une suite de $4$ chiffres choisis dans $E=\{1 ; 2 ; 3 ; 4 ; 5\}$, un même chiffre pouvant être répété.`,
    questions: [
      {
        ask: r`Qu’est-ce qu’un code, mathématiquement ?`,
        steps: [r`L’ordre compte et les répétitions sont permises.`, r`Un code est une $4$-liste de $E$, élément de $E^4$.`],
        check: { options: [r`Une $4$-liste de $E$`, r`Une combinaison de $4$ éléments de $E$`, r`Un sous-ensemble de $E$`, r`Une $5$-liste de $E$`], correct: 0 },
      },
      {
        ask: r`Combien de codes différents existe-t-il ?`,
        steps: [r`$Card(E^4)=Card(E)^4$.`, r`$5^4=625$ codes.`],
        check: { options: [r`$625$`, r`$20$`, r`$1\,024$`, r`$120$`], correct: 0 },
      },
      {
        ask: r`Combien de codes se terminent par le chiffre $5$ ?`,
        steps: [r`Le dernier chiffre est imposé ; il reste $3$ positions libres.`, r`$5^3=125$ codes.`],
        check: { options: [r`$125$`, r`$625$`, r`$25$`, r`$60$`], correct: 0 },
      },
      {
        ask: r`Combien de codes n’utilisent que des chiffres impairs ?`,
        steps: [r`Les chiffres impairs de $E$ sont $1$, $3$ et $5$ : $3$ choix par position.`, r`$3^4=81$ codes.`],
        check: { options: [r`$81$`, r`$64$`, r`$12$`, r`$243$`], correct: 0 },
      },
    ],
  },
  [`${A2}_p04`]: {
    id: `${A2}_p04_devoir`,
    statement: r`Une association de $7$ membres élit un président, un secrétaire et un trésorier : trois personnes différentes. Par ailleurs, $9$ coureurs disputent une course et on s’intéresse au podium (1er, 2e, 3e).`,
    questions: [
      {
        ask: r`Pourquoi un bureau (président ; secrétaire ; trésorier) est-il un arrangement ?`,
        steps: [r`Les postes sont différents, donc l’ordre compte.`, r`Une même personne ne peut pas avoir deux postes : les éléments sont distincts. C’est un arrangement de $3$ éléments parmi $7$.`],
        check: { options: [r`L’ordre compte et les $3$ personnes sont distinctes`, r`L’ordre ne compte pas`, r`Les répétitions sont permises`, r`On choisit les $7$ membres`], correct: 0 },
      },
      {
        ask: r`Combien de bureaux différents peut-on former ?`,
        steps: [r`$A_7^3=7\times 6\times 5$.`, r`$A_7^3=210$.`],
        check: { options: [r`$210$`, r`$35$`, r`$343$`, r`$21$`], correct: 0 },
      },
      {
        ask: r`Un membre précis doit être président. Combien de bureaux possibles ?`,
        steps: [r`Le président est fixé ; il reste $6$ membres pour $2$ postes.`, r`$A_6^2=6\times 5=30$.`],
        check: { options: [r`$30$`, r`$36$`, r`$15$`, r`$210$`], correct: 0 },
      },
      {
        ask: r`Combien de podiums différents la course peut-elle donner ?`,
        steps: [r`Un podium est un arrangement de $3$ coureurs parmi $9$.`, r`$A_9^3=9\times 8\times 7=504$.`],
        check: { options: [r`$504$`, r`$84$`, r`$729$`, r`$27$`], correct: 0 },
      },
    ],
  },
  [`${A2}_p05`]: {
    id: `${A2}_p05_devoir`,
    statement: r`Calcule à la main, sans calculatrice, puis applique : $5$ livres différents sont rangés côte à côte sur une étagère.`,
    questions: [
      {
        ask: r`Calcule $7!$.`,
        steps: [r`$7!=7\times 6\times 5\times 4\times 3\times 2\times 1$.`, r`$7!=5\,040$.`],
        check: { options: [r`$5\,040$`, r`$720$`, r`$28$`, r`$40\,320$`], correct: 0 },
      },
      {
        ask: r`Simplifie et calcule $\dfrac{9!}{7!}$.`,
        steps: [r`$\dfrac{9!}{7!}=\dfrac{9\times 8\times 7!}{7!}=9\times 8$.`, r`$\dfrac{9!}{7!}=72$.`],
        check: { options: [r`$72$`, r`$2$`, r`$63$`, r`$504$`], correct: 0 },
      },
      {
        ask: r`Calcule $A_8^2$ avec la formule $A_n^p=\dfrac{n!}{(n-p)!}$.`,
        steps: [r`$A_8^2=\dfrac{8!}{6!}=8\times 7$.`, r`$A_8^2=56$.`],
        check: { options: [r`$56$`, r`$28$`, r`$64$`, r`$16$`], correct: 0 },
      },
      {
        ask: r`De combien de façons peut-on ranger les $5$ livres ?`,
        steps: [r`Un rangement est une permutation des $5$ livres.`, r`$5!=5\times 4\times 3\times 2\times 1=120$.`],
        check: { options: [r`$120$`, r`$25$`, r`$3\,125$`, r`$60$`], correct: 0 },
      },
    ],
  },
  [`${A2}_p06`]: {
    id: `${A2}_p06_devoir`,
    statement: r`Un club compte $10$ membres : $6$ filles et $4$ garçons. On forme un comité de $3$ membres (l’ordre ne compte pas).`,
    questions: [
      {
        ask: r`Combien de comités différents peut-on former ?`,
        steps: [r`Un comité est une combinaison de $3$ membres parmi $10$.`, r`$C_{10}^3=\dfrac{10\times 9\times 8}{3\times 2\times 1}=\dfrac{720}{6}=120$.`],
        check: { options: [r`$120$`, r`$720$`, r`$30$`, r`$1\,000$`], correct: 0 },
      },
      {
        ask: r`Combien de comités sont formés uniquement de filles ?`,
        steps: [r`On choisit $3$ filles parmi $6$.`, r`$C_6^3=\dfrac{6\times 5\times 4}{6}=20$.`],
        check: { options: [r`$20$`, r`$120$`, r`$18$`, r`$4$`], correct: 0 },
      },
      {
        ask: r`Combien de comités comptent exactement $2$ filles et $1$ garçon ?`,
        steps: [r`$2$ filles parmi $6$ : $C_6^2=15$ ; $1$ garçon parmi $4$ : $C_4^1=4$.`, r`Choix indépendants : $15\times 4=60$.`],
        check: { options: [r`$60$`, r`$19$`, r`$24$`, r`$120$`], correct: 0 },
      },
      {
        ask: r`Combien de comités comptent au moins un garçon ?`,
        steps: [r`Le contraire de « au moins un garçon » est « que des filles ».`, r`$120-20=100$ comités.`],
        check: { options: [r`$100$`, r`$60$`, r`$4$`, r`$80$`], correct: 0 },
      },
    ],
  },
  [`${A2}_p07`]: {
    id: `${A2}_p07_devoir`,
    statement: r`Une urne contient $8$ boules : $5$ rouges et $3$ noires. On tire $2$ boules.`,
    questions: [
      {
        ask: r`Combien de tirages simultanés de $2$ boules ?`,
        steps: [r`Tirage simultané : l’ordre ne compte pas, on utilise les combinaisons.`, r`$C_8^2=\dfrac{8\times 7}{2}=28$.`],
        check: { options: [r`$28$`, r`$56$`, r`$64$`, r`$16$`], correct: 0 },
      },
      {
        ask: r`Combien de tirages successifs avec remise ?`,
        steps: [r`Avec remise : l’ordre compte et les répétitions sont possibles, ce sont des $2$-listes.`, r`$8^2=64$.`],
        check: { options: [r`$64$`, r`$56$`, r`$28$`, r`$16$`], correct: 0 },
      },
      {
        ask: r`Combien de tirages successifs sans remise ?`,
        steps: [r`Sans remise : l’ordre compte, pas de répétition, ce sont des arrangements.`, r`$A_8^2=8\times 7=56$.`],
        check: { options: [r`$56$`, r`$64$`, r`$28$`, r`$15$`], correct: 0 },
      },
      {
        ask: r`Tirage simultané : combien de tirages donnent $2$ boules rouges ?`,
        steps: [r`On choisit $2$ boules parmi les $5$ rouges.`, r`$C_5^2=\dfrac{5\times 4}{2}=10$.`],
        check: { options: [r`$10$`, r`$20$`, r`$25$`, r`$3$`], correct: 0 },
      },
    ],
  },
};
