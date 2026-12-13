/**
 * « Exercices type devoir » des mini-leçons de maths de 1re (fondateur, 2026-12-13).
 * Une entrée par mini-leçon : { id de la mini-leçon → exercice }. Chargé avec le paquet premiere_maths.
 * Règles : données NOUVELLES (jamais celles de la fiche), énoncé autonome, chaque résultat recalculé,
 * puis `npm run check:cours`.
 */
import type { DevoirExercise } from '../../lib/curriculum/types';

const S2 = 'premiere_c_maths_numerique_l01_equations_inequations_second_degre';
const BA = 'premiere_c_maths_geometrie_l02_barycentre';
const GF = 'premiere_c_maths_numerique_l03_generalites_fonctions';
const DE = 'premiere_c_maths_numerique_l04_denombrement';
/** Texte brut : les « \ » du LaTeX s'écrivent une seule fois. */
const r = String.raw;

export const DEVOIRS: Record<string, DevoirExercise> = {
  // ===========================================================================
  // 1re C — Leçon 1 : Équations et inéquations du second degré
  // ===========================================================================
  [`${S2}_p01`]: {
    id: `${S2}_p01_devoir`,
    statement: r`On considère les polynômes $P(x)=2x^2-7x+3$, $Q(x)=4x^2-12x+9$ et $R(x)=x^2+2x+5$.`,
    questions: [
      {
        ask: r`Calcule le discriminant de $P$.`,
        steps: [r`$a=2$, $b=-7$, $c=3$.`, r`$\Delta=(-7)^2-4\times 2\times 3=49-24=25$.`],
        check: { options: [r`$25$`, r`$73$`, r`$-25$`, r`$1$`], correct: 0 },
      },
      {
        ask: r`Détermine les zéros de $P$.`,
        steps: [r`$\Delta=25>0$ : deux zéros $x=\dfrac{7\pm 5}{4}$.`, r`$x_1=\dfrac{2}{4}=\dfrac{1}{2}$ et $x_2=\dfrac{12}{4}=3$.`],
        check: { options: [r`$\dfrac{1}{2}$ et $3$`, r`$-\dfrac{1}{2}$ et $-3$`, r`$1$ et $6$`, r`$\dfrac{1}{4}$ et $3$`], correct: 0 },
      },
      {
        ask: r`Écris la forme factorisée de $P$.`,
        steps: [r`$P(x)=a(x-x_1)(x-x_2)$ avec $a=2$.`, r`$P(x)=2\left(x-\dfrac{1}{2}\right)(x-3)=(2x-1)(x-3)$.`],
        check: { options: [r`$(2x-1)(x-3)$`, r`$\left(x-\dfrac{1}{2}\right)(x-3)$`, r`$(2x+1)(x+3)$`, r`$2(x-1)(x-3)$`], correct: 0 },
      },
      {
        ask: r`Combien de zéros ont $Q$ et $R$ ? Factorise $Q$.`,
        steps: [r`$Q$ : $\Delta=144-144=0$, zéro double $x_0=\dfrac{12}{8}=\dfrac{3}{2}$, et $Q(x)=4\left(x-\dfrac{3}{2}\right)^2=(2x-3)^2$.`, r`$R$ : $\Delta=4-20=-16<0$, aucun zéro.`],
        check: { options: [r`$Q$ : un zéro double, $Q(x)=(2x-3)^2$ ; $R$ : aucun`, r`$Q$ : aucun ; $R$ : deux zéros`, r`$Q$ : deux zéros ; $R$ : un zéro double`, r`$Q$ : un zéro double, $Q(x)=(4x-3)^2$ ; $R$ : aucun`], correct: 0 },
      },
    ],
  },

  [`${S2}_p02`]: {
    id: `${S2}_p02_devoir`,
    statement: r`Résous dans $\mathbb{R}$ les équations suivantes : (E₁) $3x^2+5x-2=0$ ; (E₂) $-2x^2+4x-2=0$ ; (E₃) $x^2-x+3=0$ ; (E₄) $5x^2+x-7=0$.`,
    questions: [
      {
        ask: r`Résous (E₁).`,
        steps: [r`$\Delta=25+24=49$, donc $\sqrt{\Delta}=7$.`, r`$x=\dfrac{-5\pm 7}{6}$ : $x_1=-2$ et $x_2=\dfrac{1}{3}$. $S=\left\{-2\,;\dfrac{1}{3}\right\}$.`],
        check: { options: [r`$\left\{-2\,;\dfrac{1}{3}\right\}$`, r`$\left\{2\,;-\dfrac{1}{3}\right\}$`, r`$\left\{-\dfrac{1}{3}\right\}$`, r`$\varnothing$`], correct: 0 },
      },
      {
        ask: r`Résous (E₂).`,
        steps: [r`$\Delta=16-16=0$ : une solution double $x_0=\dfrac{-4}{2\times(-2)}=1$.`, r`$S=\{1\}$.`],
        check: { options: [r`$\{1\}$`, r`$\{-1\}$`, r`$\{-1\,;1\}$`, r`$\varnothing$`], correct: 0 },
      },
      {
        ask: r`Résous (E₃).`,
        steps: [r`$\Delta=1-12=-11<0$.`, r`Aucune solution réelle : $S=\varnothing$.`],
        check: { options: [r`$\varnothing$`, r`$\left\{\dfrac{1}{2}\right\}$`, r`$\{-3\,;1\}$`, r`$\mathbb{R}$`], correct: 0 },
      },
      {
        ask: r`Sans calculer le discriminant, combien de solutions a (E₄) ?`,
        steps: [r`$a=5>0$ et $c=-7<0$ sont de signes contraires, donc $ac<0$ et $\Delta=b^2-4ac>0$.`, r`L’équation a deux solutions distinctes.`],
        check: { options: ['Deux solutions distinctes', 'Une solution double', 'Aucune solution', 'On ne peut pas savoir'], correct: 0 },
      },
    ],
  },

  [`${S2}_p03`]: {
    id: `${S2}_p03_devoir`,
    statement: r`On considère l’équation (E) $2x^2-9x+4=0$, dont $4$ est une solution. On cherche aussi deux réels de somme $10$ et de produit $21$, puis deux réels de somme $2$ et de produit $5$.`,
    questions: [
      {
        ask: r`Sans résoudre (E), donne la somme et le produit de ses solutions.`,
        steps: [r`$x_1+x_2=-\dfrac{b}{a}=\dfrac{9}{2}$.`, r`$x_1x_2=\dfrac{c}{a}=\dfrac{4}{2}=2$.`],
        check: { options: [r`Somme $\dfrac{9}{2}$, produit $2$`, r`Somme $-\dfrac{9}{2}$, produit $2$`, r`Somme $9$, produit $4$`, r`Somme $\dfrac{9}{2}$, produit $4$`], correct: 0 },
      },
      {
        ask: r`Déduis-en l’autre solution de (E).`,
        steps: [r`$4\times x_2=2$, donc $x_2=\dfrac{1}{2}$.`, r`Vérification avec la somme : $4+\dfrac{1}{2}=\dfrac{9}{2}$.`],
        check: { options: [r`$\dfrac{1}{2}$`, r`$-\dfrac{1}{2}$`, r`$\dfrac{1}{4}$`, r`$2$`], correct: 0 },
      },
      {
        ask: r`Détermine les deux réels de somme $10$ et de produit $21$.`,
        steps: [r`$S^2-4P=100-84=16\geq 0$ : ils existent et sont solutions de $x^2-10x+21=0$.`, r`$x=\dfrac{10\pm 4}{2}$ : $3$ et $7$.`],
        check: { options: [r`$3$ et $7$`, r`$-3$ et $-7$`, r`$1$ et $21$`, r`$4$ et $6$`], correct: 0 },
      },
      {
        ask: r`Existe-t-il deux réels de somme $2$ et de produit $5$ ?`,
        steps: [r`$S^2-4P=4-20=-16<0$.`, r`Non : l’équation $x^2-2x+5=0$ n’a pas de solution réelle.`],
        check: { options: [r`Non, car $S^2-4P<0$`, r`Oui : $1$ et $5$`, r`Oui : $-1$ et $-5$`, r`Oui : un nombre double`], correct: 0 },
      },
    ],
  },

  [`${S2}_p04`]: {
    id: `${S2}_p04_devoir`,
    statement: r`On considère $P(x)=-x^2+2x+8$, $Q(x)=9x^2-6x+1$ et $R(x)=-2x^2+x-1$.`,
    questions: [
      {
        ask: r`Détermine les zéros de $P$.`,
        steps: [r`$\Delta=4+32=36$, $\sqrt{\Delta}=6$.`, r`$x=\dfrac{-2\pm 6}{-2}$ : $x_1=-2$ et $x_2=4$.`],
        check: { options: [r`$-2$ et $4$`, r`$2$ et $-4$`, r`$-4$ et $8$`, r`$1$ et $8$`], correct: 0 },
      },
      {
        ask: r`Donne le signe de $P(x)$ selon les valeurs de $x$.`,
        steps: [r`$a=-1<0$ : $P(x)$ est du signe de $a$ à l’extérieur des zéros.`, r`$P(x)>0$ sur $]-2\,;4[$ ; $P(x)<0$ sur $]-\infty\,;-2[\,\cup\,]4\,;+\infty[$.`],
        check: { options: [r`Positif sur $]-2\,;4[$, négatif à l’extérieur`, r`Négatif sur $]-2\,;4[$, positif à l’extérieur`, r`Toujours positif`, r`Toujours négatif`], correct: 0 },
      },
      {
        ask: r`Étudie le signe de $Q(x)$.`,
        steps: [r`$\Delta=36-36=0$ : zéro double $\dfrac{1}{3}$, et $Q(x)=(3x-1)^2$.`, r`$a=9>0$ : $Q(x)>0$ pour $x\neq\dfrac{1}{3}$, et $Q\left(\dfrac{1}{3}\right)=0$.`],
        check: { options: [r`Positif, nul seulement en $\dfrac{1}{3}$`, r`Négatif, nul seulement en $\dfrac{1}{3}$`, r`Positif, nul en $-\dfrac{1}{3}$`, r`Change de signe en $\dfrac{1}{3}$`], correct: 0 },
      },
      {
        ask: r`Étudie le signe de $R(x)$.`,
        steps: [r`$\Delta=1-8=-7<0$ : pas de zéro.`, r`$R(x)$ a le signe de $a=-2$ : $R(x)<0$ pour tout réel $x$.`],
        check: { options: [r`$R(x)<0$ pour tout $x$`, r`$R(x)>0$ pour tout $x$`, r`$R(x)$ change de signe deux fois`, r`$R(x)\geq 0$ seulement sur $[0\,;1]$`], correct: 0 },
      },
    ],
  },

  [`${S2}_p05`]: {
    id: `${S2}_p05_devoir`,
    statement: r`Résous dans $\mathbb{R}$ les inéquations : (I₁) $x^2-x-6\leq 0$ ; (I₂) $-x^2+3x-2<0$ ; (I₃) $4x^2+4x+1>0$ ; (I₄) $2x^2+x+3\leq 0$.`,
    questions: [
      {
        ask: r`Résous (I₁).`,
        steps: [r`$\Delta=1+24=25$ : zéros $\dfrac{1\pm 5}{2}$, soit $-2$ et $3$.`, r`$a=1>0$ : le polynôme est négatif ou nul entre ses zéros. $S=[-2\,;3]$.`],
        check: { options: [r`$[-2\,;3]$`, r`$]-\infty\,;-2]\cup[3\,;+\infty[$`, r`$[-3\,;2]$`, r`$]-2\,;3[$`], correct: 0 },
      },
      {
        ask: r`Résous (I₂).`,
        steps: [r`Zéros : $\Delta=9-8=1$, $x=\dfrac{-3\pm 1}{-2}$, soit $1$ et $2$.`, r`$a=-1<0$ : le polynôme est négatif à l’extérieur des zéros. $S=]-\infty\,;1[\,\cup\,]2\,;+\infty[$.`],
        check: { options: [r`$]-\infty\,;1[\,\cup\,]2\,;+\infty[$`, r`$]1\,;2[$`, r`$[1\,;2]$`, r`$\varnothing$`], correct: 0 },
      },
      {
        ask: r`Résous (I₃).`,
        steps: [r`$4x^2+4x+1=(2x+1)^2$ : zéro double $-\dfrac{1}{2}$.`, r`Le carré est strictement positif sauf en $-\dfrac{1}{2}$. $S=\mathbb{R}\setminus\left\{-\dfrac{1}{2}\right\}$.`],
        check: { options: [r`$\mathbb{R}\setminus\left\{-\dfrac{1}{2}\right\}$`, r`$\mathbb{R}$`, r`$\left\{-\dfrac{1}{2}\right\}$`, r`$\varnothing$`], correct: 0 },
      },
      {
        ask: r`Résous (I₄).`,
        steps: [r`$\Delta=1-24=-23<0$ et $a=2>0$ : le polynôme est strictement positif pour tout réel.`, r`Il n’est jamais négatif ou nul : $S=\varnothing$.`],
        check: { options: [r`$\varnothing$`, r`$\mathbb{R}$`, r`$\left]-\infty\,;-\dfrac{1}{4}\right]$`, r`$\left\{-\dfrac{1}{4}\right\}$`], correct: 0 },
      },
    ],
  },

  [`${S2}_p06`]: {
    id: `${S2}_p06_devoir`,
    statement: r`On veut résoudre dans $\mathbb{R}$ l’équation bicarrée (E) $x^4-5x^2+4=0$, puis (F) $x^4+2x^2-3=0$.`,
    questions: [
      {
        ask: r`En posant $X=x^2$, quelle équation obtient-on à partir de (E) ?`,
        steps: [r`$x^4=(x^2)^2=X^2$.`, r`(E) devient $X^2-5X+4=0$, avec $X\geq 0$.`],
        check: { options: [r`$X^2-5X+4=0$`, r`$X^4-5X+4=0$`, r`$X^2-5X^2+4=0$`, r`$X-5X+4=0$`], correct: 0 },
      },
      {
        ask: r`Résous l’équation en $X$.`,
        steps: [r`$\Delta=25-16=9$ : $X=\dfrac{5\pm 3}{2}$.`, r`$X_1=1$ et $X_2=4$, tous deux positifs.`],
        check: { options: [r`$1$ et $4$`, r`$-1$ et $-4$`, r`$1$ et $-4$`, r`$2$ et $3$`], correct: 0 },
      },
      {
        ask: r`Déduis-en les solutions de (E).`,
        steps: [r`$x^2=1$ donne $x=-1$ ou $x=1$ ; $x^2=4$ donne $x=-2$ ou $x=2$.`, r`$S=\{-2\,;-1\,;1\,;2\}$.`],
        check: { options: [r`$\{-2\,;-1\,;1\,;2\}$`, r`$\{1\,;4\}$`, r`$\{1\,;2\}$`, r`$\{-4\,;-1\,;1\,;4\}$`], correct: 0 },
      },
      {
        ask: r`Résous (F).`,
        steps: [r`$X^2+2X-3=0$ : $\Delta=16$, $X=1$ ou $X=-3$.`, r`$X=-3$ est rejeté ($x^2\geq 0$) ; $x^2=1$ donne $S=\{-1\,;1\}$.`],
        check: { options: [r`$\{-1\,;1\}$`, r`$\{-1\,;1\,;-\sqrt{3}\,;\sqrt{3}\}$`, r`$\{1\,;-3\}$`, r`$\varnothing$`], correct: 0 },
      },
    ],
  },

  [`${S2}_p07`]: {
    id: `${S2}_p07_devoir`,
    statement: r`On veut résoudre dans $\mathbb{R}$ l’équation (E) $\sqrt{x+5}=x-1$, puis l’inéquation (I) $\sqrt{x+5}<x-1$.`,
    questions: [
      {
        ask: r`Écris le système équivalent à (E).`,
        steps: [r`$\sqrt{P(x)}=Q(x)$ équivaut à $Q(x)\geq 0$ et $P(x)=(Q(x))^2$.`, r`Ici : $x-1\geq 0$ et $x+5=(x-1)^2$.`],
        check: { options: [r`$x-1\geq 0$ et $x+5=(x-1)^2$`, r`$x+5=(x-1)^2$ seulement`, r`$x+5\geq 0$ et $x+5=x-1$`, r`$x-1\leq 0$ et $x+5=(x-1)^2$`], correct: 0 },
      },
      {
        ask: r`Résous l’équation $x+5=(x-1)^2$.`,
        steps: [r`$x+5=x^2-2x+1$, soit $x^2-3x-4=0$.`, r`$\Delta=9+16=25$ : $x=\dfrac{3\pm 5}{2}$, soit $-1$ et $4$.`],
        check: { options: [r`$-1$ et $4$`, r`$1$ et $-4$`, r`$2$ et $3$`, r`$-2$ et $5$`], correct: 0 },
      },
      {
        ask: r`Donne l’ensemble des solutions de (E).`,
        steps: [r`$x=-1$ ne vérifie pas $x-1\geq 0$ : on le rejette. $x=4$ convient.`, r`Vérification : $\sqrt{9}=3=4-1$. $S=\{4\}$.`],
        check: { options: [r`$\{4\}$`, r`$\{-1\,;4\}$`, r`$\{-1\}$`, r`$\varnothing$`], correct: 0 },
      },
      {
        ask: r`Résous (I).`,
        steps: [r`Système : $x+5\geq 0$, $x-1>0$ et $x+5<(x-1)^2$, soit $x^2-3x-4>0$, vrai pour $x<-1$ ou $x>4$.`, r`Avec $x>1$, il reste $x>4$ : $S=]4\,;+\infty[$.`],
        check: { options: [r`$]4\,;+\infty[$`, r`$]-1\,;4[$`, r`$[1\,;4[$`, r`$]-\infty\,;-1[\,\cup\,]4\,;+\infty[$`], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 1re C — Leçon 2 : Barycentre
  // ===========================================================================
  [`${BA}_p01`]: {
    id: `${BA}_p01_devoir`,
    statement: r`$A$ et $B$ sont deux points distincts du plan. Un point $G$ vérifie $3\overrightarrow{GA}+2\overrightarrow{BG}=\vec 0$. On note $K=\mathrm{bar}\{(A,1)\,;(B,3)\}$. On considère aussi le système $\{(A,5)\,;(B,-5)\}$.`,
    questions: [
      {
        ask: r`De quels points pondérés $G$ est-il le barycentre ?`,
        steps: [r`$\overrightarrow{BG}=-\overrightarrow{GB}$, donc l’égalité s’écrit $3\overrightarrow{GA}-2\overrightarrow{GB}=\vec 0$.`, r`$3+(-2)=1\neq 0$ : $G=\mathrm{bar}\{(A,3)\,;(B,-2)\}$.`],
        check: { options: [r`$\{(A,3)\,;(B,-2)\}$`, r`$\{(A,3)\,;(B,2)\}$`, r`$\{(A,-3)\,;(B,-2)\}$`, r`$\{(A,2)\,;(B,3)\}$`], correct: 0 },
      },
      {
        ask: r`Exprime $\overrightarrow{AG}$ en fonction de $\overrightarrow{AB}$. Où se trouve $G$ ?`,
        steps: [r`$\overrightarrow{AG}=\dfrac{b}{a+b}\overrightarrow{AB}=\dfrac{-2}{1}\overrightarrow{AB}=-2\overrightarrow{AB}$.`, r`Coefficients de signes contraires : $G$ est sur la droite $(AB)$, hors du segment $[AB]$ (du côté de $A$).`],
        check: { options: [r`$-2\overrightarrow{AB}$ ; hors de $[AB]$`, r`$2\overrightarrow{AB}$ ; hors de $[AB]$`, r`$\dfrac{2}{5}\overrightarrow{AB}$ ; sur $[AB]$`, r`$-\dfrac{2}{5}\overrightarrow{AB}$ ; sur $[AB]$`], correct: 0 },
      },
      {
        ask: r`Exprime $\overrightarrow{AK}$ en fonction de $\overrightarrow{AB}$. Où se trouve $K$ ?`,
        steps: [r`$\overrightarrow{AK}=\dfrac{3}{1+3}\overrightarrow{AB}=\dfrac{3}{4}\overrightarrow{AB}$.`, r`Coefficients de même signe : $K$ est sur le segment $[AB]$, plus près de $B$.`],
        check: { options: [r`$\dfrac{3}{4}\overrightarrow{AB}$ ; sur $[AB]$`, r`$\dfrac{1}{4}\overrightarrow{AB}$ ; sur $[AB]$`, r`$3\overrightarrow{AB}$ ; hors de $[AB]$`, r`$\dfrac{4}{3}\overrightarrow{AB}$ ; hors de $[AB]$`], correct: 0 },
      },
      {
        ask: r`Le système $\{(A,5)\,;(B,-5)\}$ admet-il un barycentre ?`,
        steps: [r`La somme des coefficients vaut $5+(-5)=0$.`, r`Non : il n’existe pas de barycentre.`],
        check: { options: ['Non, car la somme des coefficients est nulle', 'Oui, c’est le milieu de [AB]', 'Oui, c’est le point A', 'Oui, il est à l’infini sur (AB)'], correct: 0 },
      },
    ],
  },

  [`${BA}_p02`]: {
    id: `${BA}_p02_devoir`,
    statement: r`$G=\mathrm{bar}\{(A,4)\,;(B,10)\}$. Sur une droite graduée $\Delta$, on projette les points $A$ et $B$ en $A'$ d’abscisse $1$ et $B'$ d’abscisse $7$ ; on étudie aussi $L=\mathrm{bar}\{(A,1)\,;(B,2)\}$ et son projeté $L'$.`,
    questions: [
      {
        ask: r`Simplifie les coefficients du système qui définit $G$.`,
        steps: [r`On divise les deux coefficients par $k=2$ (homogénéité).`, r`$G=\mathrm{bar}\{(A,2)\,;(B,5)\}$.`],
        check: { options: [r`$\{(A,2)\,;(B,5)\}$`, r`$\{(A,1)\,;(B,10)\}$`, r`$\{(A,0)\,;(B,6)\}$`, r`$\{(A,4)\,;(B,5)\}$`], correct: 0 },
      },
      {
        ask: r`On veut écrire $G$ avec le coefficient $-6$ pour $A$. Quel coefficient affecter à $B$ ?`,
        steps: [r`$-6=k\times 4$ donne $k=-\dfrac{3}{2}$.`, r`Pour $B$ : $-\dfrac{3}{2}\times 10=-15$.`],
        check: { options: [r`$-15$`, r`$15$`, r`$-12$`, r`$0$`], correct: 0 },
      },
      {
        ask: r`Que représente le point $\mathrm{bar}\{(A,-2)\,;(B,-2)\}$ ?`,
        steps: [r`Les coefficients sont égaux et non nuls.`, r`C’est l’isobarycentre de $A$ et $B$ : le milieu de $[AB]$.`],
        check: { options: [r`Le milieu de $[AB]$`, r`Il n’existe pas`, r`Le point $A$`, r`Le symétrique de $A$ par rapport à $B$`], correct: 0 },
      },
      {
        ask: r`Calcule l’abscisse de $L'$, projeté de $L$ sur $\Delta$.`,
        steps: [r`Le projeté du barycentre est le barycentre des projetés : $L'=\mathrm{bar}\{(A',1)\,;(B',2)\}$.`, r`$x_{L'}=\dfrac{1\times 1+2\times 7}{3}=\dfrac{15}{3}=5$.`],
        check: { options: [r`$5$`, r`$3$`, r`$15$`, r`$4$`], correct: 0 },
      },
    ],
  },

  [`${BA}_p03`]: {
    id: `${BA}_p03_devoir`,
    statement: r`Dans un repère, on donne $A(2\,;-1)$ et $B(5\,;3)$. On note $G=\mathrm{bar}\{(A,2)\,;(B,1)\}$ et $H=\mathrm{bar}\{(A,3)\,;(B,-1)\}$. Par ailleurs, $K=\mathrm{bar}\{(C,4)\,;(D,-1)\}$ pour deux points $C$ et $D$.`,
    questions: [
      {
        ask: r`Pour tout point $M$, réduis $4\overrightarrow{MC}-\overrightarrow{MD}$.`,
        steps: [r`$4+(-1)=3\neq 0$ et $K$ est le barycentre de ce système.`, r`$4\overrightarrow{MC}-\overrightarrow{MD}=3\overrightarrow{MK}$.`],
        check: { options: [r`$3\overrightarrow{MK}$`, r`$5\overrightarrow{MK}$`, r`$4\overrightarrow{MK}$`, r`$\overrightarrow{DC}$`], correct: 0 },
      },
      {
        ask: r`Pour tout point $M$, à quoi est égal $2\overrightarrow{MA}-2\overrightarrow{MB}$ ?`,
        steps: [r`La somme des coefficients est nulle : pas de barycentre.`, r`$2(\overrightarrow{MA}-\overrightarrow{MB})=2(\overrightarrow{MA}+\overrightarrow{BM})=2\overrightarrow{BA}$, indépendant de $M$.`],
        check: { options: [r`$2\overrightarrow{BA}$`, r`$2\overrightarrow{AB}$`, r`$\vec 0$`, r`$4\overrightarrow{MG}$`], correct: 0 },
      },
      {
        ask: r`Calcule les coordonnées de $G$.`,
        steps: [r`$x_G=\dfrac{2\times 2+1\times 5}{3}=\dfrac{9}{3}=3$.`, r`$y_G=\dfrac{2\times(-1)+1\times 3}{3}=\dfrac{1}{3}$.`],
        check: { options: [r`$\left(3\,;\dfrac{1}{3}\right)$`, r`$(9\,;1)$`, r`$\left(\dfrac{7}{2}\,;1\right)$`, r`$\left(4\,;\dfrac{5}{3}\right)$`], correct: 0 },
      },
      {
        ask: r`Calcule les coordonnées de $H$.`,
        steps: [r`Somme des coefficients : $3+(-1)=2$.`, r`$x_H=\dfrac{6-5}{2}=\dfrac{1}{2}$ et $y_H=\dfrac{-3-3}{2}=-3$.`],
        check: { options: [r`$\left(\dfrac{1}{2}\,;-3\right)$`, r`$(1\,;-6)$`, r`$\left(\dfrac{11}{2}\,;0\right)$`, r`$\left(\dfrac{11}{4}\,;0\right)$`], correct: 0 },
      },
    ],
  },

  [`${BA}_p04`]: {
    id: `${BA}_p04_devoir`,
    statement: r`$ABC$ est un triangle. Un point $G$ vérifie $2\overrightarrow{AG}+\overrightarrow{GB}+3\overrightarrow{GC}=\vec 0$. On note aussi $E=\mathrm{bar}\{(A,2)\,;(B,-4)\,;(C,6)\}$ et $A'$ le milieu de $[BC]$.`,
    questions: [
      {
        ask: r`De quels points pondérés $G$ est-il le barycentre ?`,
        steps: [r`$\overrightarrow{AG}=-\overrightarrow{GA}$ : l’égalité devient $-2\overrightarrow{GA}+\overrightarrow{GB}+3\overrightarrow{GC}=\vec 0$.`, r`$-2+1+3=2\neq 0$ : $G=\mathrm{bar}\{(A,-2)\,;(B,1)\,;(C,3)\}$.`],
        check: { options: [r`$\{(A,-2)\,;(B,1)\,;(C,3)\}$`, r`$\{(A,2)\,;(B,1)\,;(C,3)\}$`, r`$\{(A,2)\,;(B,-1)\,;(C,-3)\}$`, r`$\{(A,-2)\,;(B,-1)\,;(C,3)\}$`], correct: 0 },
      },
      {
        ask: r`Exprime $\overrightarrow{AG}$ en fonction de $\overrightarrow{AB}$ et $\overrightarrow{AC}$.`,
        steps: [r`$\overrightarrow{AG}=\dfrac{b}{a+b+c}\overrightarrow{AB}+\dfrac{c}{a+b+c}\overrightarrow{AC}$ avec $a+b+c=2$.`, r`$\overrightarrow{AG}=\dfrac{1}{2}\overrightarrow{AB}+\dfrac{3}{2}\overrightarrow{AC}$.`],
        check: { options: [r`$\dfrac{1}{2}\overrightarrow{AB}+\dfrac{3}{2}\overrightarrow{AC}$`, r`$\overrightarrow{AB}+3\overrightarrow{AC}$`, r`$\dfrac{1}{6}\overrightarrow{AB}+\dfrac{1}{2}\overrightarrow{AC}$`, r`$-\dfrac{1}{2}\overrightarrow{AB}+\dfrac{3}{2}\overrightarrow{AC}$`], correct: 0 },
      },
      {
        ask: r`On veut écrire $E$ avec le coefficient $-3$ pour $A$. Quels coefficients affecter à $B$ et $C$ ?`,
        steps: [r`$-3=k\times 2$ donne $k=-\dfrac{3}{2}$.`, r`$B$ : $-\dfrac{3}{2}\times(-4)=6$ ; $C$ : $-\dfrac{3}{2}\times 6=-9$.`],
        check: { options: [r`$6$ et $-9$`, r`$-6$ et $9$`, r`$-4$ et $6$`, r`$-5$ et $3$`], correct: 0 },
      },
      {
        ask: r`Qu’est-ce que l’isobarycentre $I$ de $A$, $B$, $C$ ? Exprime $\overrightarrow{AI}$ avec $\overrightarrow{AA'}$.`,
        steps: [r`C’est le centre de gravité du triangle : $\overrightarrow{AI}=\dfrac{1}{3}\overrightarrow{AB}+\dfrac{1}{3}\overrightarrow{AC}$.`, r`Or $\overrightarrow{AB}+\overrightarrow{AC}=2\overrightarrow{AA'}$, donc $\overrightarrow{AI}=\dfrac{2}{3}\overrightarrow{AA'}$.`],
        check: { options: [r`Centre de gravité ; $\dfrac{2}{3}\overrightarrow{AA'}$`, r`Centre de gravité ; $\dfrac{1}{3}\overrightarrow{AA'}$`, r`Milieu de $[BC]$ ; $\overrightarrow{AA'}$`, r`Orthocentre ; $\dfrac{2}{3}\overrightarrow{AA'}$`], correct: 0 },
      },
    ],
  },

  [`${BA}_p05`]: {
    id: `${BA}_p05_devoir`,
    statement: r`Dans un repère, on donne $A(2\,;0)$, $B(-1\,;4)$ et $C(3\,;-2)$. On note $G=\mathrm{bar}\{(A,1)\,;(B,2)\,;(C,-1)\}$ et $H=\mathrm{bar}\{(A,1)\,;(B,2)\}$.`,
    questions: [
      {
        ask: r`Pour tout point $M$, réduis $\overrightarrow{MA}+2\overrightarrow{MB}-\overrightarrow{MC}$.`,
        steps: [r`La somme des coefficients vaut $1+2-1=2\neq 0$.`, r`$\overrightarrow{MA}+2\overrightarrow{MB}-\overrightarrow{MC}=2\overrightarrow{MG}$.`],
        check: { options: [r`$2\overrightarrow{MG}$`, r`$4\overrightarrow{MG}$`, r`$\overrightarrow{MG}$`, r`$\vec 0$`], correct: 0 },
      },
      {
        ask: r`Calcule les coordonnées de $G$.`,
        steps: [r`$x_G=\dfrac{1\times 2+2\times(-1)-1\times 3}{2}=\dfrac{-3}{2}$.`, r`$y_G=\dfrac{0+2\times 4-1\times(-2)}{2}=\dfrac{10}{2}=5$.`],
        check: { options: [r`$\left(-\dfrac{3}{2}\,;5\right)$`, r`$\left(\dfrac{3}{2}\,;3\right)$`, r`$(-3\,;10)$`, r`$\left(-\dfrac{1}{2}\,;5\right)$`], correct: 0 },
      },
      {
        ask: r`En utilisant le barycentre partiel $H$, de quels points pondérés $G$ est-il le barycentre ?`,
        steps: [r`On remplace $(A,1)$ et $(B,2)$ par $H$ affecté de $1+2=3$.`, r`$G=\mathrm{bar}\{(H,3)\,;(C,-1)\}$.`],
        check: { options: [r`$\{(H,3)\,;(C,-1)\}$`, r`$\{(H,2)\,;(C,-1)\}$`, r`$\{(H,1)\,;(C,-1)\}$`, r`$\{(H,3)\,;(C,1)\}$`], correct: 0 },
      },
      {
        ask: r`Le système $\{(A,1)\,;(B,1)\,;(C,-2)\}$ a-t-il un barycentre ? Réduis $\overrightarrow{MA}+\overrightarrow{MB}-2\overrightarrow{MC}$.`,
        steps: [r`$1+1-2=0$ : pas de barycentre, la somme ne dépend pas de $M$.`, r`Avec $M=C$ : $\overrightarrow{CA}+\overrightarrow{CB}-2\overrightarrow{CC}=\overrightarrow{CA}+\overrightarrow{CB}$.`],
        check: { options: [r`Non ; $\overrightarrow{CA}+\overrightarrow{CB}$`, r`Oui ; $0\overrightarrow{MG}$`, r`Non ; $\vec 0$`, r`Oui ; $2\overrightarrow{MC}$`], correct: 0 },
      },
    ],
  },

  [`${BA}_p06`]: {
    id: `${BA}_p06_devoir`,
    statement: r`Un point $G$ vérifie $\overrightarrow{GA}+2\overrightarrow{GB}-\overrightarrow{GC}+3\overrightarrow{GD}=\vec 0$. On considère aussi le système $\{(A,2)\,;(B,-1)\,;(C,3)\,;(D,-4)\}$, et le rectangle de sommets $P(0\,;0)$, $Q(4\,;0)$, $R(4\,;2)$, $S(0\,;2)$.`,
    questions: [
      {
        ask: r`Justifie que $G$ est un barycentre et donne le système.`,
        steps: [r`Somme des coefficients : $1+2-1+3=5\neq 0$.`, r`$G=\mathrm{bar}\{(A,1)\,;(B,2)\,;(C,-1)\,;(D,3)\}$.`],
        check: { options: [r`Somme $5$ ; $\{(A,1)\,;(B,2)\,;(C,-1)\,;(D,3)\}$`, r`Somme $7$ ; $\{(A,1)\,;(B,2)\,;(C,1)\,;(D,3)\}$`, r`Somme $0$ : pas de barycentre`, r`Somme $5$ ; $\{(A,-1)\,;(B,-2)\,;(C,1)\,;(D,-3)\}$`], correct: 0 },
      },
      {
        ask: r`Pour tout point $M$, réduis $\overrightarrow{MA}+2\overrightarrow{MB}-\overrightarrow{MC}+3\overrightarrow{MD}$.`,
        steps: [r`Le coefficient est la somme des coefficients : $5$.`, r`La somme vaut $5\overrightarrow{MG}$.`],
        check: { options: [r`$5\overrightarrow{MG}$`, r`$7\overrightarrow{MG}$`, r`$\overrightarrow{MG}$`, r`$\vec 0$`], correct: 0 },
      },
      {
        ask: r`Le système $\{(A,2)\,;(B,-1)\,;(C,3)\,;(D,-4)\}$ admet-il un barycentre ?`,
        steps: [r`Somme : $2-1+3-4=0$.`, r`Non : la somme est nulle (même si aucun coefficient n’est nul).`],
        check: { options: ['Non, la somme est nulle', 'Oui, car aucun coefficient n’est nul', 'Oui, c’est le point C', 'Oui, c’est l’isobarycentre'], correct: 0 },
      },
      {
        ask: r`Calcule les coordonnées de l’isobarycentre $O$ des sommets du rectangle $PQRS$.`,
        steps: [r`$x_O=\dfrac{0+4+4+0}{4}=2$ et $y_O=\dfrac{0+0+2+2}{4}=1$.`, r`$O(2\,;1)$ : c’est le centre du rectangle (milieu des diagonales).`],
        check: { options: [r`$(2\,;1)$`, r`$(4\,;2)$`, r`$(1\,;2)$`, r`$(8\,;4)$`], correct: 0 },
      },
    ],
  },

  [`${BA}_p07`]: {
    id: `${BA}_p07_devoir`,
    statement: r`$A$ et $B$ sont deux points tels que $AB=8$ ; $I$ est le milieu de $[AB]$. On considère $f(M)=MA^2+MB^2$ et $g(M)=\dfrac{MA}{MB}$. On admet que $MA^2+MB^2=2MI^2+\dfrac{AB^2}{2}$.`,
    questions: [
      {
        ask: r`Exprime $f(M)$ en fonction de $MI$.`,
        steps: [r`$\dfrac{AB^2}{2}=\dfrac{64}{2}=32$.`, r`$f(M)=2MI^2+32$.`],
        check: { options: [r`$2MI^2+32$`, r`$2MI^2+64$`, r`$MI^2+16$`, r`$2MI^2+16$`], correct: 0 },
      },
      {
        ask: r`Détermine la ligne de niveau $50$ de $f$.`,
        steps: [r`$2MI^2+32=50$ donne $MI^2=9$, soit $MI=3$.`, r`C’est le cercle de centre $I$ et de rayon $3$.`],
        check: { options: [r`Le cercle de centre $I$ et de rayon $3$`, r`Le cercle de centre $I$ et de rayon $9$`, r`Le point $I$`, r`L’ensemble vide`], correct: 0 },
      },
      {
        ask: r`Détermine les lignes de niveau $32$ et $20$ de $f$.`,
        steps: [r`Niveau $32$ : $MI^2=0$, donc $M=I$ : la ligne est réduite au point $I$.`, r`Niveau $20$ : $MI^2=-6<0$, impossible : la ligne est vide.`],
        check: { options: [r`$\{I\}$ et $\varnothing$`, r`$\varnothing$ et $\{I\}$`, r`Deux cercles de centre $I$`, r`$\{I\}$ et un cercle de rayon $\sqrt{6}$`], correct: 0 },
      },
      {
        ask: r`Sur quel ensemble $g$ est-elle définie ? Quelle est sa ligne de niveau $1$ ?`,
        steps: [r`$MB$ ne doit pas être nul : $g$ est définie sur le plan privé du point $B$.`, r`$\dfrac{MA}{MB}=1$ équivaut à $MA=MB$ : c’est la médiatrice de $[AB]$.`],
        check: { options: [r`Plan privé de $B$ ; médiatrice de $[AB]$`, r`Tout le plan ; cercle de centre $I$`, r`Plan privé de $A$ ; droite $(AB)$`, r`Plan privé de $B$ ; cercle de diamètre $[AB]$`], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 1re C — Leçon 3 : Généralités sur les fonctions
  // ===========================================================================
  [`${GF}_p01`]: {
    id: `${GF}_p01_devoir`,
    statement: r`On considère les applications $f:\mathbb{R}\to\mathbb{R}$, $f(x)=3x-2$ ; $g:\mathbb{R}\to\mathbb{R}$, $g(x)=x^2$ ; $h:[0\,;+\infty[\to\mathbb{R}$, $h(x)=x^2+3$.`,
    questions: [
      {
        ask: r`Calcule l’image de $-1$ par $f$, puis l’antécédent de $7$ par $f$.`,
        steps: [r`$f(-1)=3\times(-1)-2=-5$.`, r`$3x-2=7$ donne $x=3$ : l’antécédent de $7$ est $3$.`],
        check: { options: [r`$-5$ et $3$`, r`$-1$ et $7$`, r`$5$ et $3$`, r`$-5$ et $\dfrac{5}{3}$`], correct: 0 },
      },
      {
        ask: r`Démontre que $f$ est injective.`,
        steps: [r`Soient $a$ et $b$ réels tels que $f(a)=f(b)$ : $3a-2=3b-2$.`, r`Donc $3a=3b$, puis $a=b$ : $f$ est injective.`],
        check: { options: [r`$f(a)=f(b)\Rightarrow a=b$`, r`$f(0)\neq f(1)$ suffit`, r`$f$ est croissante en un point`, r`$f(a)=f(b)\Rightarrow a=-b$`], correct: 0 },
      },
      {
        ask: r`$g$ est-elle injective ? Justifie.`,
        steps: [r`$g(-2)=4$ et $g(2)=4$ : le réel $4$ a deux antécédents, $-2$ et $2$.`, r`$g$ n’est donc pas injective.`],
        check: { options: [r`Non : $4$ a deux antécédents, $-2$ et $2$`, r`Oui : $g(a)=g(b)\Rightarrow a=b$`, r`Non : $-1$ n’a pas d’antécédent`, r`Oui : c’est une fonction carré`], correct: 0 },
      },
      {
        ask: r`Démontre que $h$ est injective.`,
        steps: [r`Si $h(a)=h(b)$ avec $a\geq 0$, $b\geq 0$ : $a^2+3=b^2+3$, donc $a^2=b^2$.`, r`$a$ et $b$ étant positifs, $a=b$ : $h$ est injective.`],
        check: { options: [r`$a^2=b^2$ et $a,b\geq 0$ donnent $a=b$`, r`$a^2=b^2$ donne toujours $a=b$`, r`$h$ n’est pas injective`, r`$h(a)=h(b)$ donne $a=-b$`], correct: 0 },
      },
    ],
  },

  [`${GF}_p02`]: {
    id: `${GF}_p02_devoir`,
    statement: r`On utilise la formule $x\mapsto x^2-4$ avec différents ensembles, et l’application $k:\mathbb{R}\to\mathbb{R}$, $k(x)=-2x+5$. On note $m:[0\,;+\infty[\to[-4\,;+\infty[$, $m(x)=x^2-4$.`,
    questions: [
      {
        ask: r`L’application $\mathbb{R}\to\mathbb{R}$, $x\mapsto x^2-4$ est-elle surjective ?`,
        steps: [r`$x^2-4=-5$ donne $x^2=-1$ : pas de solution réelle.`, r`$-5$ n’a pas d’antécédent : elle n’est pas surjective.`],
        check: { options: [r`Non : $-5$ n’a pas d’antécédent`, r`Oui : tout réel a un antécédent`, r`Oui : $0$ a deux antécédents`, r`Non : $0$ a deux antécédents`], correct: 0 },
      },
      {
        ask: r`L’application $\mathbb{R}\to[-4\,;+\infty[$, $x\mapsto x^2-4$ est-elle surjective ?`,
        steps: [r`Pour $y\geq -4$, l’équation $x^2=y+4$ a au moins une solution car $y+4\geq 0$.`, r`Oui : tout élément de l’ensemble d’arrivée a au moins un antécédent.`],
        check: { options: [r`Oui, car $y+4\geq 0$`, r`Non, car $-5$ n’a pas d’antécédent`, r`Non, car elle n’est pas injective`, r`Oui, car elle est bijective`], correct: 0 },
      },
      {
        ask: r`Montre que $k$ est bijective et donne l’antécédent d’un réel $y$.`,
        steps: [r`$-2x+5=y$ équivaut à $x=\dfrac{5-y}{2}$ : une solution et une seule.`, r`$k$ est bijective ; l’antécédent de $y$ est $\dfrac{5-y}{2}$.`],
        check: { options: [r`$\dfrac{5-y}{2}$`, r`$\dfrac{y-5}{2}$`, r`$-2y+5$`, r`$\dfrac{y+5}{-2}$`], correct: 0 },
      },
      {
        ask: r`$m$ est bijective. Quel est l’unique antécédent de $5$ par $m$ ?`,
        steps: [r`$x^2-4=5$ donne $x^2=9$, donc $x=3$ ou $x=-3$.`, r`Seul $x=3$ est dans $[0\,;+\infty[$ : l’antécédent est $3$.`],
        check: { options: [r`$3$`, r`$-3$`, r`$-3$ et $3$`, r`$\sqrt{5}$`], correct: 0 },
      },
    ],
  },

  [`${GF}_p03`]: {
    id: `${GF}_p03_devoir`,
    statement: r`On considère les bijections $f:\mathbb{R}\to\mathbb{R}$, $f(x)=2x+6$, et $g:[0\,;+\infty[\to[1\,;+\infty[$, $g(x)=x^2+1$. Le plan est muni d’un repère orthonormé.`,
    questions: [
      {
        ask: r`Détermine la bijection réciproque de $f$.`,
        steps: [r`$2x+6=y$ équivaut à $x=\dfrac{y-6}{2}$.`, r`$f^{-1}:\mathbb{R}\to\mathbb{R}$, $f^{-1}(x)=\dfrac{x-6}{2}$.`],
        check: { options: [r`$f^{-1}(x)=\dfrac{x-6}{2}$`, r`$f^{-1}(x)=\dfrac{1}{2x+6}$`, r`$f^{-1}(x)=2x-6$`, r`$f^{-1}(x)=\dfrac{x+6}{2}$`], correct: 0 },
      },
      {
        ask: r`Calcule $f^{-1}(10)$.`,
        steps: [r`$f^{-1}(10)=\dfrac{10-6}{2}=2$.`, r`Vérification : $f(2)=4+6=10$.`],
        check: { options: [r`$2$`, r`$26$`, r`$8$`, r`$\dfrac{1}{26}$`], correct: 0 },
      },
      {
        ask: r`Détermine la bijection réciproque de $g$ (ensembles et formule).`,
        steps: [r`Pour $y\geq 1$, $x^2+1=y$ donne $x=\sqrt{y-1}$ (on garde $x\geq 0$).`, r`$g^{-1}:[1\,;+\infty[\to[0\,;+\infty[$, $g^{-1}(x)=\sqrt{x-1}$.`],
        check: { options: [r`De $[1\,;+\infty[$ vers $[0\,;+\infty[$ : $\sqrt{x-1}$`, r`De $[0\,;+\infty[$ vers $[1\,;+\infty[$ : $\sqrt{x}-1$`, r`De $[1\,;+\infty[$ vers $[0\,;+\infty[$ : $-\sqrt{x-1}$`, r`De $\mathbb{R}$ vers $\mathbb{R}$ : $x^2-1$`], correct: 0 },
      },
      {
        ask: r`Le point $(1\,;8)$ est sur la courbe de $f$. Quel point correspondant est sur la courbe de $f^{-1}$ ?`,
        steps: [r`Les deux courbes sont symétriques par rapport à la droite $y=x$ : on échange abscisse et ordonnée.`, r`Le point $(8\,;1)$, et en effet $f^{-1}(8)=1$.`],
        check: { options: [r`$(8\,;1)$`, r`$(-1\,;-8)$`, r`$(1\,;-8)$`, r`$\left(1\,;\dfrac{1}{8}\right)$`], correct: 0 },
      },
    ],
  },

  [`${GF}_p04`]: {
    id: `${GF}_p04_devoir`,
    statement: r`On considère $f(x)=\sqrt{x-2}$ et $g(x)=\dfrac{1}{x-5}$, puis $u(x)=\dfrac{x+4}{x-1}$ et $v(x)=x-1$.`,
    questions: [
      {
        ask: r`Détermine l’ensemble de définition de $f+g$.`,
        steps: [r`$D_f=[2\,;+\infty[$ et $D_g=\mathbb{R}\setminus\{5\}$.`, r`$D_{f+g}=D_f\cap D_g=[2\,;5[\,\cup\,]5\,;+\infty[$.`],
        check: { options: [r`$[2\,;5[\,\cup\,]5\,;+\infty[$`, r`$[2\,;+\infty[$`, r`$\mathbb{R}\setminus\{5\}$`, r`$]2\,;5[$`], correct: 0 },
      },
      {
        ask: r`Détermine l’ensemble de définition de $\dfrac{g}{f}$.`,
        steps: [r`Il faut $x\in D_f\cap D_g$ et $f(x)\neq 0$, c’est-à-dire $x\neq 2$.`, r`$D=]2\,;5[\,\cup\,]5\,;+\infty[$.`],
        check: { options: [r`$]2\,;5[\,\cup\,]5\,;+\infty[$`, r`$[2\,;5[\,\cup\,]5\,;+\infty[$`, r`$]2\,;+\infty[$`, r`$\mathbb{R}\setminus\{2\,;5\}$`], correct: 0 },
      },
      {
        ask: r`Simplifie $uv$ et donne son ensemble de définition.`,
        steps: [r`$u(x)v(x)=\dfrac{x+4}{x-1}\times(x-1)=x+4$.`, r`Mais $u$ n’est pas définie en $1$ : $uv(x)=x+4$ sur $\mathbb{R}\setminus\{1\}$.`],
        check: { options: [r`$x+4$ sur $\mathbb{R}\setminus\{1\}$`, r`$x+4$ sur $\mathbb{R}$`, r`$x-4$ sur $\mathbb{R}\setminus\{1\}$`, r`$x+4$ sur $\mathbb{R}\setminus\{-4\,;1\}$`], correct: 0 },
      },
      {
        ask: r`Quelle est la restriction de $x\mapsto|x-3|$ à $[3\,;+\infty[$ ?`,
        steps: [r`Pour $x\geq 3$, $x-3\geq 0$, donc $|x-3|=x-3$.`, r`La restriction est $x\mapsto x-3$ sur $[3\,;+\infty[$.`],
        check: { options: [r`$x\mapsto x-3$`, r`$x\mapsto 3-x$`, r`$x\mapsto x+3$`, r`$x\mapsto|x|-3$`], correct: 0 },
      },
    ],
  },

  [`${GF}_p05`]: {
    id: `${GF}_p05_devoir`,
    statement: r`On considère $f(x)=x^2+9$ et $g(x)=6x$ sur $\mathbb{R}$, puis les fonctions $x\mapsto x$ et $x\mapsto x^2$ sur $[0\,;1]$, et enfin $x\mapsto x+\dfrac{1}{x}$ sur $]0\,;+\infty[$.`,
    questions: [
      {
        ask: r`Calcule et factorise $f(x)-g(x)$.`,
        steps: [r`$f(x)-g(x)=x^2-6x+9$.`, r`C’est une identité remarquable : $(x-3)^2$.`],
        check: { options: [r`$(x-3)^2$`, r`$(x+3)^2$`, r`$(x-3)(x+3)$`, r`$x^2+6x+9$`], correct: 0 },
      },
      {
        ask: r`Compare $f$ et $g$ sur $\mathbb{R}$.`,
        steps: [r`$(x-3)^2\geq 0$ pour tout réel $x$, donc $f(x)\geq g(x)$.`, r`$f\geq g$ sur $\mathbb{R}$, avec égalité seulement en $x=3$.`],
        check: { options: [r`$f\geq g$ sur $\mathbb{R}$`, r`$f\leq g$ sur $\mathbb{R}$`, r`$f\geq g$ seulement pour $x\geq 3$`, r`On ne peut pas comparer`], correct: 0 },
      },
      {
        ask: r`Compare $x^2$ et $x$ sur $[0\,;1]$.`,
        steps: [r`$x-x^2=x(1-x)$ ; sur $[0\,;1]$, $x\geq 0$ et $1-x\geq 0$, donc $x(1-x)\geq 0$.`, r`$x^2\leq x$ sur $[0\,;1]$.`],
        check: { options: [r`$x^2\leq x$`, r`$x^2\geq x$`, r`$x^2=x$`, r`Cela dépend du point`], correct: 0 },
      },
      {
        ask: r`Démontre que $x+\dfrac{1}{x}\geq 2$ pour tout $x>0$.`,
        steps: [r`$x+\dfrac{1}{x}-2=\dfrac{x^2-2x+1}{x}=\dfrac{(x-1)^2}{x}$.`, r`Numérateur $\geq 0$, dénominateur $>0$ : la différence est positive ou nulle, d’où l’inégalité.`],
        check: { options: [r`Car $x+\dfrac{1}{x}-2=\dfrac{(x-1)^2}{x}\geq 0$`, r`Car l’inégalité est vraie pour $x=1$`, r`Car $x\geq 1$`, r`Car $\dfrac{1}{x}\geq 1$`], correct: 0 },
      },
    ],
  },

  [`${GF}_p06`]: {
    id: `${GF}_p06_devoir`,
    statement: r`On considère $f(x)=x+3$ et $g(x)=x^2$ sur $\mathbb{R}$, puis $u(x)=\sqrt{x}$ et $v(x)=\dfrac{1}{x-4}$, et enfin $h(x)=\sqrt{2x+1}$.`,
    questions: [
      {
        ask: r`Calcule $g\circ f(x)$.`,
        steps: [r`On applique d’abord $f$ : $f(x)=x+3$.`, r`Puis $g$ : $g\circ f(x)=g(x+3)=(x+3)^2$.`],
        check: { options: [r`$(x+3)^2$`, r`$x^2+3$`, r`$x^2+9$`, r`$3x^2$`], correct: 0 },
      },
      {
        ask: r`Calcule $f\circ g(x)$, puis compare $g\circ f(1)$ et $f\circ g(1)$.`,
        steps: [r`$f\circ g(x)=f(x^2)=x^2+3$.`, r`$g\circ f(1)=16$ et $f\circ g(1)=4$ : les deux composées sont différentes.`],
        check: { options: [r`$x^2+3$ ; $16$ et $4$`, r`$(x+3)^2$ ; $16$ et $16$`, r`$x^2+3$ ; $4$ et $16$`, r`$x^2+9$ ; $16$ et $10$`], correct: 0 },
      },
      {
        ask: r`Détermine l’ensemble de définition de $v\circ u$.`,
        steps: [r`Il faut $x\geq 0$ (pour $u$) et $u(x)\neq 4$, soit $\sqrt{x}\neq 4$, c’est-à-dire $x\neq 16$.`, r`$D=[0\,;16[\,\cup\,]16\,;+\infty[$.`],
        check: { options: [r`$[0\,;16[\,\cup\,]16\,;+\infty[$`, r`$[0\,;4[\,\cup\,]4\,;+\infty[$`, r`$\mathbb{R}\setminus\{4\}$`, r`$]0\,;+\infty[$`], correct: 0 },
      },
      {
        ask: r`Écris $h$ comme une composée de deux fonctions simples.`,
        steps: [r`On calcule d’abord $2x+1$, puis on prend la racine carrée.`, r`$h=q\circ p$ avec $p(x)=2x+1$ et $q(x)=\sqrt{x}$.`],
        check: { options: [r`$q\circ p$ avec $p(x)=2x+1$, $q(x)=\sqrt{x}$`, r`$p\circ q$ avec $p(x)=2x+1$, $q(x)=\sqrt{x}$`, r`$q\circ p$ avec $p(x)=\sqrt{x}$, $q(x)=2x+1$`, r`Le produit de $2x+1$ par $\sqrt{x}$`], correct: 0 },
      },
    ],
  },

  [`${GF}_p07`]: {
    id: `${GF}_p07_devoir`,
    statement: r`Le plan est muni d’un repère orthonormé $(O\,;I\,;J)$. On note $(C_f)$ la courbe de $f(x)=x^2$ et $g(x)=(x+2)^2-5$. On considère aussi la fonction racine carrée, et une fonction $\varphi$ dont la courbe passe par $A(1\,;2)$.`,
    questions: [
      {
        ask: r`Par quelle transformation obtient-on la courbe de $g$ à partir de $(C_f)$ ?`,
        steps: [r`$g(x)=f(x-(-2))+(-5)$.`, r`C’est la translation de vecteur de coordonnées $(-2\,;-5)$.`],
        check: { options: [r`Translation de vecteur $(-2\,;-5)$`, r`Translation de vecteur $(2\,;-5)$`, r`Translation de vecteur $(-2\,;5)$`, r`Symétrie d’axe $(OJ)$`], correct: 0 },
      },
      {
        ask: r`Quel est le sommet de la parabole représentant $g$ ?`,
        steps: [r`Le sommet de $(C_f)$ est $O(0\,;0)$.`, r`Son image par la translation est $(-2\,;-5)$.`],
        check: { options: [r`$(-2\,;-5)$`, r`$(2\,;5)$`, r`$(2\,;-5)$`, r`$(0\,;-5)$`], correct: 0 },
      },
      {
        ask: r`Comment obtient-on la courbe de $x\mapsto\sqrt{-x}$ à partir de celle de $x\mapsto\sqrt{x}$ ? Sur quel ensemble est-elle définie ?`,
        steps: [r`$x\mapsto f(-x)$ : symétrie orthogonale d’axe $(OJ)$.`, r`Il faut $-x\geq 0$ : elle est définie sur $]-\infty\,;0]$.`],
        check: { options: [r`Symétrie d’axe $(OJ)$ ; $]-\infty\,;0]$`, r`Symétrie d’axe $(OI)$ ; $[0\,;+\infty[$`, r`Symétrie de centre $O$ ; $\mathbb{R}$`, r`Symétrie d’axe $(OJ)$ ; $[0\,;+\infty[$`], correct: 0 },
      },
      {
        ask: r`Quel point correspond à $A(1\,;2)$ sur la courbe de $x\mapsto-\varphi(-x)$ ?`,
        steps: [r`La courbe de $x\mapsto-\varphi(-x)$ est l’image de celle de $\varphi$ par la symétrie de centre $O$.`, r`L’image de $A(1\,;2)$ est $(-1\,;-2)$.`],
        check: { options: [r`$(-1\,;-2)$`, r`$(-1\,;2)$`, r`$(1\,;-2)$`, r`$(2\,;1)$`], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 1re C — Leçon 4 : Dénombrement
  // ===========================================================================
  [`${DE}_p01`]: {
    id: `${DE}_p01_devoir`,
    statement: r`On donne $A=\{a\,;b\,;c\,;d\,;e\}$ et $B=\{c\,;e\,;f\,;g\}$. Dans une classe de $40$ élèves, $22$ jouent au football, $15$ au basket et $6$ pratiquent les deux sports.`,
    questions: [
      {
        ask: r`Détermine $A\cap B$.`,
        steps: [r`On garde les éléments communs aux deux ensembles.`, r`$A\cap B=\{c\,;e\}$.`],
        check: { options: [r`$\{c\,;e\}$`, r`$\{a\,;b\,;d\}$`, r`$\{a\,;b\,;c\,;d\,;e\,;f\,;g\}$`, r`$\{c\}$`], correct: 0 },
      },
      {
        ask: r`Calcule $\mathrm{Card}(A\cup B)$ avec la formule.`,
        steps: [r`$\mathrm{Card}(A\cup B)=5+4-2$.`, r`$\mathrm{Card}(A\cup B)=7$.`],
        check: { options: [r`$7$`, r`$9$`, r`$2$`, r`$11$`], correct: 0 },
      },
      {
        ask: r`Combien d’élèves pratiquent au moins l’un des deux sports ?`,
        steps: [r`On note $\mathcal{F}$ les footballeurs et $\mathcal{K}$ les basketteurs : $\mathrm{Card}(\mathcal{F}\cup\mathcal{K})=22+15-6$.`, r`$31$ élèves.`],
        check: { options: [r`$31$`, r`$37$`, r`$43$`, r`$25$`], correct: 0 },
      },
      {
        ask: r`Combien d’élèves ne pratiquent aucun des deux sports ?`,
        steps: [r`Ce sont les élèves du complémentaire de la réunion.`, r`$40-31=9$ élèves.`],
        check: { options: [r`$9$`, r`$3$`, r`$18$`, r`$34$`], correct: 0 },
      },
    ],
  },

  [`${DE}_p02`]: {
    id: `${DE}_p02_devoir`,
    statement: r`On note $E=\{1\,;2\,;3\,;\dots\,;12\}$ et $A$ l’ensemble des multiples de $3$ appartenant à $E$. Dans un groupe de $50$ élèves, $18$ portent des lunettes.`,
    questions: [
      {
        ask: r`Détermine $\bar A$, le complémentaire de $A$ dans $E$.`,
        steps: [r`$A=\{3\,;6\,;9\,;12\}$.`, r`$\bar A=\{1\,;2\,;4\,;5\,;7\,;8\,;10\,;11\}$.`],
        check: { options: [r`$\{1\,;2\,;4\,;5\,;7\,;8\,;10\,;11\}$`, r`$\{3\,;6\,;9\,;12\}$`, r`$\{2\,;4\,;6\,;8\,;10\,;12\}$`, r`$\{1\,;2\,;4\,;5\,;7\,;8\}$`], correct: 0 },
      },
      {
        ask: r`Calcule $\mathrm{Card}(\bar A)$ sans compter un par un.`,
        steps: [r`$\mathrm{Card}(E)=\mathrm{Card}(A)+\mathrm{Card}(\bar A)$.`, r`$\mathrm{Card}(\bar A)=12-4=8$.`],
        check: { options: [r`$8$`, r`$4$`, r`$16$`, r`$9$`], correct: 0 },
      },
      {
        ask: r`Que valent $A\cap\bar A$ et $A\cup\bar A$ ?`,
        steps: [r`Aucun élément n’est à la fois dans $A$ et hors de $A$ : $A\cap\bar A=\varnothing$.`, r`Réunis, ils redonnent tout l’ensemble : $A\cup\bar A=E$.`],
        check: { options: [r`$\varnothing$ et $E$`, r`$E$ et $\varnothing$`, r`$A$ et $E$`, r`$\varnothing$ et $A$`], correct: 0 },
      },
      {
        ask: r`Combien d’élèves du groupe ne portent pas de lunettes ?`,
        steps: [r`C’est le cardinal du complémentaire dans le groupe.`, r`$50-18=32$ élèves.`],
        check: { options: [r`$32$`, r`$68$`, r`$18$`, r`$22$`], correct: 0 },
      },
    ],
  },

  [`${DE}_p03`]: {
    id: `${DE}_p03_devoir`,
    statement: r`On donne $A=\{x\,;y\}$ et $B=\{1\,;2\,;3\}$. Un maquis propose $4$ entrées, $5$ plats et $3$ desserts.`,
    questions: [
      {
        ask: r`Liste les éléments de $A\times B$. Combien y en a-t-il ?`,
        steps: [r`$(x;1)$, $(x;2)$, $(x;3)$, $(y;1)$, $(y;2)$, $(y;3)$.`, r`$\mathrm{Card}(A\times B)=2\times 3=6$.`],
        check: { options: [r`$6$`, r`$5$`, r`$8$`, r`$9$`], correct: 0 },
      },
      {
        ask: r`Le couple $(1\,;x)$ appartient-il à $A\times B$ ?`,
        steps: [r`Dans $A\times B$, le premier élément vient de $A$ et le second de $B$.`, r`Non : $(1\,;x)$ appartient à $B\times A$. L’ordre compte.`],
        check: { options: [r`Non, il appartient à $B\times A$`, r`Oui, c’est le même que $(x\,;1)$`, r`Oui, car $1\in B$ et $x\in A$`, r`Non, car $1\notin B$`], correct: 0 },
      },
      {
        ask: r`Combien de menus « entrée + plat » différents peut-on composer ?`,
        steps: [r`Un menu est un couple (entrée ; plat).`, r`$4\times 5=20$ menus.`],
        check: { options: [r`$20$`, r`$9$`, r`$45$`, r`$10$`], correct: 0 },
      },
      {
        ask: r`Combien de menus « entrée + plat + dessert » ?`,
        steps: [r`Un menu est un triplet (entrée ; plat ; dessert).`, r`$4\times 5\times 3=60$ menus.`],
        check: { options: [r`$60$`, r`$12$`, r`$23$`, r`$120$`], correct: 0 },
      },
    ],
  },

  [`${DE}_p04`]: {
    id: `${DE}_p04_devoir`,
    statement: r`Un cadenas s’ouvre avec un code de $4$ chiffres (de $0$ à $9$). On forme aussi des « mots » de $3$ lettres (avec ou sans sens) avec les lettres A, B, C, D, E. Un QCM comporte $5$ questions, chacune avec $3$ réponses possibles. Enfin, $E=\{2\,;7\,;9\}$.`,
    questions: [
      {
        ask: r`Combien de codes différents existe-t-il pour le cadenas ?`,
        steps: [r`Un code est un $4$-uplet de l’ensemble des $10$ chiffres (répétitions permises).`, r`$10^4=10\,000$ codes.`],
        check: { options: [r`$10\,000$`, r`$5\,040$`, r`$40$`, r`$210$`], correct: 0 },
      },
      {
        ask: r`Combien de mots de $3$ lettres peut-on former ?`,
        steps: [r`Un mot est un triplet de $\{A\,;B\,;C\,;D\,;E\}$, lettres répétables.`, r`$5^3=125$ mots.`],
        check: { options: [r`$125$`, r`$60$`, r`$15$`, r`$243$`], correct: 0 },
      },
      {
        ask: r`La liste $(2\,;2\,;7)$ est-elle un triplet de $E$ ?`,
        steps: [r`Ses trois éléments appartiennent à $E$.`, r`Oui : dans un $p$-uplet, un élément peut être répété.`],
        check: { options: ['Oui, la répétition est permise', 'Non, 2 est répété', 'Non, 9 manque', 'Oui, mais seulement si l’ordre ne compte pas'], correct: 0 },
      },
      {
        ask: r`De combien de façons peut-on remplir la grille du QCM (une réponse par question) ?`,
        steps: [r`Une grille remplie est un $5$-uplet de l’ensemble des $3$ réponses.`, r`$3^5=243$ façons.`],
        check: { options: [r`$243$`, r`$125$`, r`$15$`, r`$60$`], correct: 0 },
      },
    ],
  },

  [`${DE}_p05`]: {
    id: `${DE}_p05_devoir`,
    statement: r`$10$ coureurs disputent une course ; on récompense les trois premiers (or, argent, bronze). On range aussi $5$ livres différents sur une étagère. Enfin, $E=\{2\,;5\,;8\,;9\}$.`,
    questions: [
      {
        ask: r`Calcule $A_8^3$.`,
        steps: [r`Produit de $3$ entiers consécutifs dont le plus grand est $8$.`, r`$A_8^3=8\times 7\times 6=336$.`],
        check: { options: [r`$336$`, r`$56$`, r`$512$`, r`$24$`], correct: 0 },
      },
      {
        ask: r`Combien de podiums différents sont possibles ?`,
        steps: [r`Un podium est un arrangement de $3$ coureurs parmi $10$ (ordre important, pas de répétition).`, r`$A_{10}^3=10\times 9\times 8=720$.`],
        check: { options: [r`$720$`, r`$120$`, r`$1\,000$`, r`$30$`], correct: 0 },
      },
      {
        ask: r`De combien de façons peut-on ranger les $5$ livres ?`,
        steps: [r`C’est une permutation des $5$ livres.`, r`$5!=5\times 4\times 3\times 2\times 1=120$.`],
        check: { options: [r`$120$`, r`$25$`, r`$3\,125$`, r`$60$`], correct: 0 },
      },
      {
        ask: r`La liste $(2\,;5\,;2)$ est-elle un arrangement d’éléments de $E$ ?`,
        steps: [r`Dans un arrangement, les éléments sont deux à deux distincts.`, r`Non : $2$ apparaît deux fois.`],
        check: { options: ['Non, 2 est répété', 'Oui, ce sont des éléments de E', 'Oui, l’ordre est respecté', 'Non, 8 et 9 manquent'], correct: 0 },
      },
    ],
  },

  [`${DE}_p06`]: {
    id: `${DE}_p06_devoir`,
    statement: r`Une classe doit choisir une délégation de $3$ élèves parmi $8$ volontaires. On forme aussi un comité de $2$ filles choisies parmi $5$ et d’$1$ garçon choisi parmi $4$.`,
    questions: [
      {
        ask: r`Combien de délégations différentes sont possibles ?`,
        steps: [r`L’ordre ne compte pas : c’est une combinaison de $3$ parmi $8$.`, r`$C_8^3=\dfrac{8\times 7\times 6}{3!}=\dfrac{336}{6}=56$.`],
        check: { options: [r`$56$`, r`$336$`, r`$24$`, r`$512$`], correct: 0 },
      },
      {
        ask: r`Les délégations {Awa, Koffi, Yao} et {Yao, Awa, Koffi} sont-elles différentes ?`,
        steps: [r`Une combinaison est un ensemble : l’ordre d’écriture n’a pas d’importance.`, r`Non, c’est la même délégation.`],
        check: { options: ['Non, c’est la même délégation', 'Oui, l’ordre change', 'Oui, Yao est en premier', 'Cela dépend du chef de délégation'], correct: 0 },
      },
      {
        ask: r`Calcule $C_9^7$ en utilisant la symétrie.`,
        steps: [r`$C_9^7=C_9^{9-7}=C_9^2$.`, r`$C_9^2=\dfrac{9\times 8}{2}=36$.`],
        check: { options: [r`$36$`, r`$72$`, r`$63$`, r`$181\,440$`], correct: 0 },
      },
      {
        ask: r`Combien de comités différents peut-on former ?`,
        steps: [r`Filles : $C_5^2=10$ ; garçon : $C_4^1=4$.`, r`Principe multiplicatif : $10\times 4=40$ comités.`],
        check: { options: [r`$40$`, r`$14$`, r`$84$`, r`$20$`], correct: 0 },
      },
    ],
  },

  [`${DE}_p07`]: {
    id: `${DE}_p07_devoir`,
    statement: r`Une urne contient $6$ boules numérotées de $1$ à $6$. On tire $2$ boules de trois façons : simultanément ; successivement sans remise ; successivement avec remise. On veut aussi développer $(x+2)^3$.`,
    questions: [
      {
        ask: r`Combien de tirages simultanés sont possibles ?`,
        steps: [r`L’ordre ne compte pas : combinaison.`, r`$C_6^2=\dfrac{6\times 5}{2}=15$.`],
        check: { options: [r`$15$`, r`$30$`, r`$36$`, r`$12$`], correct: 0 },
      },
      {
        ask: r`Combien de tirages successifs sans remise ?`,
        steps: [r`Ordre et pas de répétition : arrangement.`, r`$A_6^2=6\times 5=30$.`],
        check: { options: [r`$30$`, r`$15$`, r`$36$`, r`$11$`], correct: 0 },
      },
      {
        ask: r`Combien de tirages successifs avec remise ?`,
        steps: [r`Ordre et répétitions : $2$-uplets.`, r`$6^2=36$.`],
        check: { options: [r`$36$`, r`$30$`, r`$12$`, r`$64$`], correct: 0 },
      },
      {
        ask: r`Développe $(x+2)^3$ avec la formule du binôme.`,
        steps: [r`Coefficients $C_3^0=1$, $C_3^1=3$, $C_3^2=3$, $C_3^3=1$ : $x^3+3x^2\times 2+3x\times 2^2+2^3$.`, r`$(x+2)^3=x^3+6x^2+12x+8$.`],
        check: { options: [r`$x^3+6x^2+12x+8$`, r`$x^3+8$`, r`$x^3+3x^2+3x+8$`, r`$x^3+6x^2+6x+8$`], correct: 0 },
      },
    ],
  },
};
