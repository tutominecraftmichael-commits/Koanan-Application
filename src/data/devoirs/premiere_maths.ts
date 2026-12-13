/**
 * « Exercices type devoir » des mini-leçons de maths de 1re (fondateur, 2026-12-13).
 * Une entrée par mini-leçon : { id de la mini-leçon → exercice }. Chargé avec le paquet premiere_maths.
 * Règles : données NOUVELLES (jamais celles de la fiche), énoncé autonome, chaque résultat recalculé,
 * puis `npm run check:cours`.
 */
import type { DevoirExercise } from '../../lib/curriculum/types';

const S2 = 'premiere_c_maths_numerique_l01_equations_inequations_second_degre';
const BA = 'premiere_c_maths_geometrie_l02_barycentre';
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
};
