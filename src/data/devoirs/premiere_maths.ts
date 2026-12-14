/**
 * « Exercices type devoir » des mini-leçons de maths de 1re (fondateur, 2026-12-13).
 * Une entrée par mini-leçon : { id de la mini-leçon → exercice }. Chargé avec le paquet premiere_maths.
 * Règles : données NOUVELLES (jamais celles de la fiche), énoncé autonome, chaque résultat recalculé,
 * puis `npm run check:cours`.
 */
import type { DevoirExercise } from '../../lib/curriculum/types';
import { DEVOIRS_1D } from './premiere_d_maths';
import { DEVOIRS_1A } from './premiere_a_maths';

const S2 = 'premiere_c_maths_numerique_l01_equations_inequations_second_degre';
const BA = 'premiere_c_maths_geometrie_l02_barycentre';
const GF = 'premiere_c_maths_numerique_l03_generalites_fonctions';
const DE = 'premiere_c_maths_numerique_l04_denombrement';
const LC = 'premiere_c_maths_numerique_l05_limites_continuite';
const AO = 'premiere_c_maths_geometrie_l06_angles_orientes';
const EL = 'premiere_c_maths_numerique_l07_extension_limite';
const CT = 'premiere_c_maths_geometrie_l08_composees_transformations';
const DV = 'premiere_c_maths_numerique_l09_derivation';
const PR = 'premiere_c_maths_numerique_l10_probabilite';
const ET = 'premiere_c_maths_numerique_l11_etude_representation_fonction';
const OS = 'premiere_c_maths_geometrie_l12_orthogonalite_espace';
const SY = 'premiere_c_maths_numerique_l13_systemes_equations_lineaires';
const SU = 'premiere_c_maths_numerique_l15_suites_numeriques';
const VE = 'premiere_c_maths_geometrie_l16_vecteurs_espace';
const ST = 'premiere_c_maths_numerique_l17_statistiques';
/** Cube décrit en toutes lettres (aucune figure affichée). */
const CUBE = 'Dans le cube $ABCDEFGH$, la face $ABCD$ est en bas, la face $EFGH$ en haut, et les arêtes verticales sont $[AE]$, $[BF]$, $[CG]$ et $[DH]$.';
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

  // ===========================================================================
  // 1re C — Leçon 5 : Limites et continuité
  // ===========================================================================
  [`${LC}_p01`]: {
    id: `${LC}_p01_devoir`,
    statement: r`On considère $f(x)=3x+4$ et $g(x)=x^2-x$, définies sur $\mathbb{R}$.`,
    questions: [
      {
        ask: r`Calcule $f(1{,}99)$ et $f(2{,}01)$. Que suggèrent ces valeurs ?`,
        steps: [r`$f(1{,}99)=5{,}97+4=9{,}97$ et $f(2{,}01)=6{,}03+4=10{,}03$.`, r`Quand $x$ est proche de $2$, $f(x)$ est proche de $10$.`],
        check: { options: [r`$9{,}97$ et $10{,}03$ : $f(x)$ s’approche de $10$`, r`$9{,}97$ et $10{,}03$ : $f(x)$ s’approche de $2$`, r`$5{,}97$ et $6{,}03$ : $f(x)$ s’approche de $6$`, r`$9{,}7$ et $10{,}3$ : $f(x)$ s’approche de $10$`], correct: 0 },
      },
      {
        ask: r`Détermine $\lim_{x\to 2}f(x)$.`,
        steps: [r`On remplace $x$ par $2$ : $3\times 2+4=10$.`, r`$\lim_{x\to 2}(3x+4)=10$.`],
        check: { options: [r`$10$`, r`$6$`, r`$2$`, r`$7$`], correct: 0 },
      },
      {
        ask: r`Détermine $\lim_{x\to -3}g(x)$.`,
        steps: [r`$(-3)^2-(-3)=9+3$.`, r`$\lim_{x\to -3}g(x)=12$.`],
        check: { options: [r`$12$`, r`$6$`, r`$-6$`, r`$-12$`], correct: 0 },
      },
      {
        ask: r`Un élève affirme que $f$ tend vers $10$ et aussi vers $11$ quand $x$ tend vers $2$. A-t-il raison ?`,
        steps: [r`Lorsqu’une fonction admet une limite en un point, cette limite est unique.`, r`Non : la seule limite est $10$.`],
        check: { options: ['Non : la limite est unique', 'Oui : une fonction peut avoir deux limites', 'Oui : tout dépend du côté', 'Non : la limite est 11'], correct: 0 },
      },
    ],
  },

  [`${LC}_p02`]: {
    id: `${LC}_p02_devoir`,
    statement: r`On considère : $f(x)=x^2+1$ si $x\leq 2$ et $f(x)=3x-1$ si $x>2$ ; $g(x)=x+1$ si $x<0$ et $g(x)=x^2-1$ si $x\geq 0$ ; $h(x)=\dfrac{1}{x-3}$ sur $\mathbb{R}\setminus\{3\}$.`,
    questions: [
      {
        ask: r`Calcule $f(2)$.`,
        steps: [r`Pour $x=2$, on a $x\leq 2$ : on utilise $x^2+1$.`, r`$f(2)=4+1=5$.`],
        check: { options: [r`$5$`, r`$7$`, r`$4$`, r`$3$`], correct: 0 },
      },
      {
        ask: r`$f$ est-elle continue en $2$ ?`,
        steps: [r`À gauche, $x^2+1$ tend vers $5$ ; à droite, $3x-1$ tend vers $3\times 2-1=5$.`, r`La limite en $2$ vaut $5=f(2)$ : $f$ est continue en $2$.`],
        check: { options: [r`Oui : $\lim_{x\to 2}f(x)=f(2)=5$`, r`Non : il y a deux expressions`, r`Non : $f(2)=7$`, r`Oui : car $f$ est définie en $2$, cela suffit`], correct: 0 },
      },
      {
        ask: r`$h$ est-elle continue en $3$ ? en $1$ ?`,
        steps: [r`$h$ n’est pas définie en $3$ : elle n’y est pas continue.`, r`En $1$ : $h(1)=-\dfrac{1}{2}$ et $\lim_{x\to 1}h(x)=-\dfrac{1}{2}$ : continue en $1$.`],
        check: { options: [r`Non en $3$ ; oui en $1$`, r`Oui en $3$ ; oui en $1$`, r`Non en $3$ ; non en $1$`, r`Oui en $3$ ; non en $1$`], correct: 0 },
      },
      {
        ask: r`$g$ est-elle continue en $0$ ?`,
        steps: [r`$g(0)=0^2-1=-1$ ; mais pour $x<0$ proche de $0$, $g(x)=x+1$ est proche de $1$.`, r`La courbe fait un saut en $0$ : $g$ n’est pas continue en $0$.`],
        check: { options: [r`Non : $g(0)=-1$ mais $g(x)$ est proche de $1$ à gauche`, r`Oui : $g(0)=-1$`, r`Oui : les deux expressions valent $1$ en $0$`, r`Non : $g$ n’est pas définie en $0$`], correct: 0 },
      },
    ],
  },

  [`${LC}_p03`]: {
    id: `${LC}_p03_devoir`,
    statement: r`On utilise la continuité des fonctions élémentaires ($x\mapsto x^n$, $\sqrt{x}$, $|x|$, $\dfrac{1}{x}$…) et les opérations sur les fonctions continues.`,
    questions: [
      {
        ask: r`Calcule $\lim_{x\to 81}\sqrt{x}$ et $\lim_{x\to -2{,}5}|x|$.`,
        steps: [r`Ces fonctions sont continues : la limite est l’image.`, r`$\sqrt{81}=9$ et $|-2{,}5|=2{,}5$.`],
        check: { options: [r`$9$ et $2{,}5$`, r`$81$ et $-2{,}5$`, r`$9$ et $-2{,}5$`, r`$40{,}5$ et $2{,}5$`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim_{x\to 4}\left(x^3-2x+\sqrt{x}\right)$.`,
        steps: [r`Somme de fonctions continues en $4$ : on substitue.`, r`$64-8+2=58$.`],
        check: { options: [r`$58$`, r`$62$`, r`$54$`, r`$66$`], correct: 0 },
      },
      {
        ask: r`Justifie que $\dfrac{x^2+1}{x+3}$ est continue en $2$ et calcule sa limite en $2$.`,
        steps: [r`Numérateur et dénominateur sont continus, et $2+3=5\neq 0$.`, r`Limite : $\dfrac{4+1}{5}=1$.`],
        check: { options: [r`Dénominateur non nul en $2$ ; limite $1$`, r`Dénominateur nul en $2$ ; pas de limite`, r`Dénominateur non nul ; limite $\dfrac{5}{3}$`, r`Numérateur nul ; limite $0$`], correct: 0 },
      },
      {
        ask: r`Peut-on affirmer que $\dfrac{x+2}{x-1}$ est continue en $1$ ?`,
        steps: [r`Le dénominateur s’annule en $1$.`, r`Non : le quotient n’est même pas défini en $1$.`],
        check: { options: ['Non : le dénominateur s’annule en 1', 'Oui : x + 2 est continu', 'Oui : sa limite vaut 3', 'Non : le numérateur s’annule en 1'], correct: 0 },
      },
    ],
  },

  [`${LC}_p04`]: {
    id: `${LC}_p04_devoir`,
    statement: r`On considère $f(x)=x^2+2$ si $x\leq 2$ et $f(x)=4x-1$ si $x>2$, ainsi que $g(x)=\dfrac{|x|}{x}$ sur $\mathbb{R}^*$.`,
    questions: [
      {
        ask: r`Calcule la limite à gauche de $f$ en $2$.`,
        steps: [r`À gauche de $2$, on utilise $x^2+2$.`, r`$\lim_{x\to 2,\,x<2}f(x)=4+2=6$.`],
        check: { options: [r`$6$`, r`$7$`, r`$4$`, r`$2$`], correct: 0 },
      },
      {
        ask: r`Calcule la limite à droite de $f$ en $2$.`,
        steps: [r`À droite de $2$, on utilise $4x-1$.`, r`$\lim_{x\to 2,\,x>2}f(x)=8-1=7$.`],
        check: { options: [r`$7$`, r`$6$`, r`$8$`, r`$9$`], correct: 0 },
      },
      {
        ask: r`Quelle notation correspond à « la limite à droite de $f$ en $2$ vaut $7$ » ?`,
        steps: [r`Le côté d’approche s’écrit sous la limite : $x>2$ pour la droite.`, r`$\lim_{x\to 2,\,x>2}f(x)=7$.`],
        check: { options: [r`$\lim_{x\to 2,\,x>2}f(x)=7$`, r`$\lim_{x\to 2,\,x<2}f(x)=7$`, r`$\lim_{x\to 7}f(x)=2$`, r`$f(2)=7$`], correct: 0 },
      },
      {
        ask: r`Calcule les limites à gauche et à droite de $g$ en $0$.`,
        steps: [r`Pour $x<0$, $|x|=-x$ donc $g(x)=-1$ ; pour $x>0$, $g(x)=1$.`, r`Limite à gauche : $-1$ ; limite à droite : $1$.`],
        check: { options: [r`$-1$ à gauche et $1$ à droite`, r`$1$ à gauche et $-1$ à droite`, r`$0$ des deux côtés`, r`$1$ des deux côtés`], correct: 0 },
      },
    ],
  },

  [`${LC}_p05`]: {
    id: `${LC}_p05_devoir`,
    statement: r`On considère $f(x)=\dfrac{x^2-1}{x+1}$ sur $\mathbb{R}\setminus\{-1\}$ ; $g$ définie par $g(x)=x+5$ si $x<2$, $g(2)=4$ et $g(x)=x^2+3$ si $x>2$ ; enfin $h(x)=2x+a$ si $x<3$ et $h(x)=x^2-1$ si $x\geq 3$, où $a$ est un réel.`,
    questions: [
      {
        ask: r`Détermine la limite de $f$ en $-1$.`,
        steps: [r`Pour $x\neq -1$ : $f(x)=\dfrac{(x-1)(x+1)}{x+1}=x-1$.`, r`Les limites à gauche et à droite valent $-2$ : $\lim_{x\to -1}f(x)=-2$.`],
        check: { options: [r`$-2$`, r`$0$`, r`$2$`, r`Pas de limite`], correct: 0 },
      },
      {
        ask: r`$g$ admet-elle une limite en $2$ ?`,
        steps: [r`Limites à gauche et à droite : $2+5=7$ et $4+3=7$.`, r`$g$ est définie en $2$ et $g(2)=4\neq 7$ : $g$ n’admet pas de limite en $2$.`],
        check: { options: [r`Non : les limites latérales valent $7$ mais $g(2)=4$`, r`Oui : elle vaut $7$`, r`Oui : elle vaut $4$`, r`Non : les limites latérales sont différentes`], correct: 0 },
      },
      {
        ask: r`Calcule $h(3)$ et la limite à gauche de $h$ en $3$ (en fonction de $a$).`,
        steps: [r`$h(3)=9-1=8$ ; à droite, $x^2-1$ tend aussi vers $8$.`, r`À gauche : $2\times 3+a=6+a$.`],
        check: { options: [r`$h(3)=8$ ; $6+a$`, r`$h(3)=6+a$ ; $8$`, r`$h(3)=8$ ; $3+a$`, r`$h(3)=9$ ; $6+a$`], correct: 0 },
      },
      {
        ask: r`Pour quelle valeur de $a$ la fonction $h$ est-elle continue en $3$ ?`,
        steps: [r`Il faut que les limites à gauche et à droite soient égales à $h(3)$ : $6+a=8$.`, r`$a=2$.`],
        check: { options: [r`$a=2$`, r`$a=8$`, r`$a=-2$`, r`$a=14$`], correct: 0 },
      },
    ],
  },

  [`${LC}_p06`]: {
    id: `${LC}_p06_devoir`,
    statement: r`On donne $\lim_{x\to 1}f(x)=4$ et $\lim_{x\to 1}g(x)=-3$. On étudie aussi trois limites de fractions rationnelles.`,
    questions: [
      {
        ask: r`Calcule les limites en $1$ de $f+g$, $fg$ et $\dfrac{f}{g}$.`,
        steps: [r`$4+(-3)=1$ et $4\times(-3)=-12$.`, r`$\dfrac{4}{-3}=-\dfrac{4}{3}$ (le dénominateur a une limite non nulle).`],
        check: { options: [r`$1$, $-12$ et $-\dfrac{4}{3}$`, r`$7$, $-12$ et $-\dfrac{3}{4}$`, r`$1$, $12$ et $\dfrac{4}{3}$`, r`$-1$, $-12$ et $-\dfrac{4}{3}$`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim_{x\to 2}\dfrac{x^2+3x-1}{x+4}$.`,
        steps: [r`La fraction est continue en $2$ (dénominateur $6\neq 0$) : on substitue.`, r`$\dfrac{4+6-1}{6}=\dfrac{9}{6}=\dfrac{3}{2}$.`],
        check: { options: [r`$\dfrac{3}{2}$`, r`$\dfrac{9}{2}$`, r`$\dfrac{11}{6}$`, r`$2$`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim_{x\to 4}\dfrac{x^2-16}{x-4}$.`,
        steps: [r`Forme $\dfrac{0}{0}$ : on factorise $x^2-16=(x-4)(x+4)$.`, r`Pour $x\neq 4$, la fraction vaut $x+4$ : la limite est $8$.`],
        check: { options: [r`$8$`, r`$0$`, r`$4$`, r`Pas de limite`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim_{x\to 2}\dfrac{x^2+x-6}{x^2-4}$.`,
        steps: [r`$x^2+x-6=(x-2)(x+3)$ et $x^2-4=(x-2)(x+2)$.`, r`Après simplification : $\dfrac{x+3}{x+2}$, qui tend vers $\dfrac{5}{4}$.`],
        check: { options: [r`$\dfrac{5}{4}$`, r`$\dfrac{3}{2}$`, r`$1$`, r`$0$`], correct: 0 },
      },
    ],
  },

  [`${LC}_p07`]: {
    id: `${LC}_p07_devoir`,
    statement: r`Une société facture l’eau consommée ($x$ en m³, coût $f(x)$ en francs CFA) : $f(x)=200x$ si $0\leq x\leq 10$ ; $f(x)=2\,000$ si $10<x<15$ ; $f(x)=150x-250$ si $15\leq x\leq 40$ ; $f(x)=5\,750+100(x-40)$ si $x>40$.`,
    questions: [
      {
        ask: r`Calcule $f(10)$ et la limite à gauche de $f$ en $10$.`,
        steps: [r`$f(10)=200\times 10=2\,000$.`, r`À gauche, $200x$ tend aussi vers $2\,000$.`],
        check: { options: [r`$2\,000$ et $2\,000$`, r`$2\,000$ et $1\,500$`, r`$1\,750$ et $2\,000$`, r`$200$ et $2\,000$`], correct: 0 },
      },
      {
        ask: r`$f$ est-elle continue en $10$ ?`,
        steps: [r`À droite de $10$, $f$ est constante égale à $2\,000$.`, r`Limites à gauche et à droite égales à $f(10)=2\,000$ : oui, $f$ est continue en $10$.`],
        check: { options: ['Oui', 'Non, la limite à droite vaut 2 250', 'Non, f n’est pas définie en 10', 'Non, il y a deux expressions'], correct: 0 },
      },
      {
        ask: r`$f$ est-elle continue en $15$ ?`,
        steps: [r`$f(15)=150\times 15-250=2\,000$ ; à droite, $150x-250$ tend vers $2\,000$.`, r`À gauche, la limite vaut $2\,000$ : $f$ est continue en $15$.`],
        check: { options: [r`Oui : les trois valeurs valent $2\,000$`, r`Non : $f(15)=2\,250$`, r`Non : la limite à gauche vaut $3\,000$`, r`Oui : car $f$ est croissante`], correct: 0 },
      },
      {
        ask: r`Combien paie un client qui consomme $50$ m³ ?`,
        steps: [r`$50>40$ : $f(50)=5\,750+100\times(50-40)$.`, r`$f(50)=5\,750+1\,000=6\,750$ francs CFA.`],
        check: { options: [r`$6\,750$ F`, r`$7\,250$ F`, r`$10\,000$ F`, r`$5\,750$ F`], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 1re C — Leçon 6 : Angles orientés et trigonométrie
  // ===========================================================================
  [`${AO}_p01`]: {
    id: `${AO}_p01_devoir`,
    statement: r`On rappelle que la mesure principale d’un angle orienté est sa mesure dans $]-\pi\,;\pi]$, et que deux mesures d’un même angle diffèrent d’un multiple de $2\pi$.`,
    questions: [
      {
        ask: r`Détermine la mesure principale de l’angle de mesure $\dfrac{17\pi}{4}$.`,
        steps: [r`$\dfrac{17\pi}{4}=\dfrac{\pi}{4}+\dfrac{16\pi}{4}=\dfrac{\pi}{4}+2\times 2\pi$.`, r`Mesure principale : $\dfrac{\pi}{4}$.`],
        check: { options: [r`$\dfrac{\pi}{4}$`, r`$-\dfrac{\pi}{4}$`, r`$\dfrac{3\pi}{4}$`, r`$\dfrac{17\pi}{4}$`], correct: 0 },
      },
      {
        ask: r`Détermine la mesure principale de l’angle de mesure $-\dfrac{23\pi}{6}$.`,
        steps: [r`On ajoute $2\times 2\pi=\dfrac{24\pi}{6}$ : $-\dfrac{23\pi}{6}+\dfrac{24\pi}{6}=\dfrac{\pi}{6}$.`, r`$\dfrac{\pi}{6}\in]-\pi\,;\pi]$ : c’est la mesure principale.`],
        check: { options: [r`$\dfrac{\pi}{6}$`, r`$-\dfrac{\pi}{6}$`, r`$\dfrac{5\pi}{6}$`, r`$-\dfrac{11\pi}{6}$`], correct: 0 },
      },
      {
        ask: r`Détermine la mesure principale de l’angle de mesure $\dfrac{31\pi}{3}$.`,
        steps: [r`$\dfrac{31\pi}{3}=\dfrac{\pi}{3}+\dfrac{30\pi}{3}=\dfrac{\pi}{3}+5\times 2\pi$.`, r`Mesure principale : $\dfrac{\pi}{3}$.`],
        check: { options: [r`$\dfrac{\pi}{3}$`, r`$-\dfrac{\pi}{3}$`, r`$\dfrac{2\pi}{3}$`, r`$\pi$`], correct: 0 },
      },
      {
        ask: r`Les nombres $\dfrac{9\pi}{5}$ et $-\dfrac{\pi}{5}$ sont-ils des mesures du même angle orienté ?`,
        steps: [r`$\dfrac{9\pi}{5}-\left(-\dfrac{\pi}{5}\right)=\dfrac{10\pi}{5}=2\pi$.`, r`Oui : ils diffèrent de $2\pi$, ils ont le même point image.`],
        check: { options: [r`Oui : ils diffèrent de $2\pi$`, r`Non : ils diffèrent de $\pi$`, r`Non : l’un est négatif`, r`Oui : ils diffèrent de $\dfrac{8\pi}{5}$`], correct: 0 },
      },
    ],
  },

  [`${AO}_p02`]: {
    id: `${AO}_p02_devoir`,
    statement: r`Deux angles orientés $\hat\alpha$ et $\hat\beta$ ont pour mesures respectives $\dfrac{\pi}{4}$ et $-\dfrac{2\pi}{3}$. Par ailleurs, $\vec u$ et $\vec v$ sont deux vecteurs non nuls tels que le double de $(\vec u,\vec v)$ est l’angle plat.`,
    questions: [
      {
        ask: r`Donne une mesure de $\hat\alpha+\hat\beta$.`,
        steps: [r`$\dfrac{\pi}{4}-\dfrac{2\pi}{3}=\dfrac{3\pi}{12}-\dfrac{8\pi}{12}$.`, r`$=-\dfrac{5\pi}{12}$.`],
        check: { options: [r`$-\dfrac{5\pi}{12}$`, r`$\dfrac{11\pi}{12}$`, r`$-\dfrac{\pi}{12}$`, r`$\dfrac{5\pi}{12}$`], correct: 0 },
      },
      {
        ask: r`Donne une mesure de $\hat\alpha-\hat\beta$.`,
        steps: [r`$\dfrac{\pi}{4}+\dfrac{2\pi}{3}=\dfrac{3\pi}{12}+\dfrac{8\pi}{12}$.`, r`$=\dfrac{11\pi}{12}$.`],
        check: { options: [r`$\dfrac{11\pi}{12}$`, r`$-\dfrac{5\pi}{12}$`, r`$-\dfrac{11\pi}{12}$`, r`$\dfrac{5\pi}{12}$`], correct: 0 },
      },
      {
        ask: r`Donne la mesure principale du double de $\hat\beta$.`,
        steps: [r`$2\times\left(-\dfrac{2\pi}{3}\right)=-\dfrac{4\pi}{3}$, qui n’est pas dans $]-\pi\,;\pi]$.`, r`$-\dfrac{4\pi}{3}+2\pi=\dfrac{2\pi}{3}$.`],
        check: { options: [r`$\dfrac{2\pi}{3}$`, r`$-\dfrac{4\pi}{3}$`, r`$-\dfrac{2\pi}{3}$`, r`$\dfrac{\pi}{3}$`], correct: 0 },
      },
      {
        ask: r`Que peut-on dire de $\vec u$ et $\vec v$ ?`,
        steps: [r`Le double est l’angle plat si et seulement si la mesure principale est $\dfrac{\pi}{2}$ ou $-\dfrac{\pi}{2}$.`, r`$\vec u$ et $\vec v$ sont orthogonaux.`],
        check: { options: [r`Ils sont orthogonaux`, r`Ils sont colinéaires`, r`Ils sont égaux`, r`Ils sont opposés`], correct: 0 },
      },
    ],
  },

  [`${AO}_p03`]: {
    id: `${AO}_p03_devoir`,
    statement: r`$\vec u$, $\vec v$ et $\vec w$ sont trois vecteurs non nuls tels que $(\vec u,\vec v)=\dfrac{\pi}{5}$ et $(\vec v,\vec w)=\dfrac{\pi}{3}$ (mesures en radians).`,
    questions: [
      {
        ask: r`Détermine une mesure de $(\vec u,\vec w)$.`,
        steps: [r`Chasles : $(\vec u,\vec w)=(\vec u,\vec v)+(\vec v,\vec w)$.`, r`$\dfrac{\pi}{5}+\dfrac{\pi}{3}=\dfrac{3\pi+5\pi}{15}=\dfrac{8\pi}{15}$.`],
        check: { options: [r`$\dfrac{8\pi}{15}$`, r`$\dfrac{2\pi}{15}$`, r`$\dfrac{\pi}{8}$`, r`$-\dfrac{8\pi}{15}$`], correct: 0 },
      },
      {
        ask: r`Détermine une mesure de $(\vec w,\vec u)$.`,
        steps: [r`Inverser l’ordre change le signe : $(\vec w,\vec u)=-(\vec u,\vec w)$.`, r`$(\vec w,\vec u)=-\dfrac{8\pi}{15}$.`],
        check: { options: [r`$-\dfrac{8\pi}{15}$`, r`$\dfrac{8\pi}{15}$`, r`$\dfrac{7\pi}{15}$`, r`$-\dfrac{2\pi}{15}$`], correct: 0 },
      },
      {
        ask: r`Donne la mesure principale de $(-2\vec u,\vec v)$.`,
        steps: [r`$-2<0$ : on ajoute l’angle plat, $(-2\vec u,\vec v)=\dfrac{\pi}{5}+\pi=\dfrac{6\pi}{5}$.`, r`$\dfrac{6\pi}{5}-2\pi=-\dfrac{4\pi}{5}$.`],
        check: { options: [r`$-\dfrac{4\pi}{5}$`, r`$\dfrac{\pi}{5}$`, r`$\dfrac{6\pi}{5}$`, r`$-\dfrac{\pi}{5}$`], correct: 0 },
      },
      {
        ask: r`Donne une mesure de $(-\vec u,-\vec v)$.`,
        steps: [r`Chaque signe moins ajoute l’angle plat : $\dfrac{\pi}{5}+\pi+\pi=\dfrac{\pi}{5}+2\pi$.`, r`$(-\vec u,-\vec v)=(\vec u,\vec v)=\dfrac{\pi}{5}$.`],
        check: { options: [r`$\dfrac{\pi}{5}$`, r`$-\dfrac{\pi}{5}$`, r`$\dfrac{6\pi}{5}$`, r`$-\dfrac{4\pi}{5}$`], correct: 0 },
      },
    ],
  },

  [`${AO}_p04`]: {
    id: `${AO}_p04_devoir`,
    statement: r`$A$ et $B$ sont deux points distincts d’un cercle de centre $O$, et $M$ un point du cercle distinct de $A$ et $B$. On sait que $(\overrightarrow{OA},\overrightarrow{OB})=\dfrac{\pi}{2}$. On rappelle : $(\overrightarrow{MA},\overrightarrow{MB})=\dfrac{1}{2}(\overrightarrow{OA},\overrightarrow{OB})$ ou $\dfrac{1}{2}(\overrightarrow{OA},\overrightarrow{OB})+\hat\pi$ selon la position de $M$.`,
    questions: [
      {
        ask: r`Pour une position de $M$ donnant la forme sans angle plat, donne une mesure de $(\overrightarrow{MA},\overrightarrow{MB})$.`,
        steps: [r`L’angle inscrit vaut la moitié de l’angle au centre.`, r`$\dfrac{1}{2}\times\dfrac{\pi}{2}=\dfrac{\pi}{4}$.`],
        check: { options: [r`$\dfrac{\pi}{4}$`, r`$\pi$`, r`$\dfrac{\pi}{2}$`, r`$\dfrac{3\pi}{4}$`], correct: 0 },
      },
      {
        ask: r`Pour l’autre position (forme avec angle plat), donne la mesure principale de $(\overrightarrow{MA},\overrightarrow{MB})$.`,
        steps: [r`$\dfrac{\pi}{4}+\pi=\dfrac{5\pi}{4}$, qui dépasse $\pi$.`, r`$\dfrac{5\pi}{4}-2\pi=-\dfrac{3\pi}{4}$.`],
        check: { options: [r`$-\dfrac{3\pi}{4}$`, r`$\dfrac{5\pi}{4}$`, r`$\dfrac{3\pi}{4}$`, r`$-\dfrac{\pi}{4}$`], correct: 0 },
      },
      {
        ask: r`Sur un autre cercle, un angle inscrit mesure $\dfrac{\pi}{6}$ (forme sans angle plat). Quelle est la mesure de l’angle au centre correspondant ?`,
        steps: [r`L’angle au centre est le double de l’angle inscrit.`, r`$2\times\dfrac{\pi}{6}=\dfrac{\pi}{3}$.`],
        check: { options: [r`$\dfrac{\pi}{3}$`, r`$\dfrac{\pi}{12}$`, r`$\dfrac{\pi}{6}$`, r`$\dfrac{2\pi}{3}$`], correct: 0 },
      },
      {
        ask: r`$A$, $B$, $C$, $D$ sont distincts, trois quelconques non alignés, avec $(\overrightarrow{CA},\overrightarrow{CB})=\dfrac{\pi}{3}$ et $(\overrightarrow{DA},\overrightarrow{DB})=\dfrac{\pi}{3}$. Sont-ils cocycliques ?`,
        steps: [r`Condition : $2(\overrightarrow{CA},\overrightarrow{CB})=2(\overrightarrow{DA},\overrightarrow{DB})$.`, r`$2\times\dfrac{\pi}{3}=2\times\dfrac{\pi}{3}$ : oui, ils sont cocycliques.`],
        check: { options: ['Oui, les doubles des angles sont égaux', 'Non, il faut des angles droits', 'Non, les angles sont aigus', 'On ne peut pas savoir'], correct: 0 },
      },
    ],
  },

  [`${AO}_p05`]: {
    id: `${AO}_p05_devoir`,
    statement: r`On utilise le cercle trigonométrique et les valeurs remarquables : $\cos\dfrac{\pi}{6}=\dfrac{\sqrt3}{2}$, $\sin\dfrac{\pi}{6}=\dfrac{1}{2}$, $\cos\dfrac{\pi}{3}=\dfrac{1}{2}$, $\sin\dfrac{\pi}{3}=\dfrac{\sqrt3}{2}$.`,
    questions: [
      {
        ask: r`Quel est le point image de $\pi$ ? Déduis-en $\cos\pi$ et $\sin\pi$.`,
        steps: [r`Le point image de $\pi$ est le point $I'(-1\,;0)$, diamétralement opposé à $I$.`, r`$\cos\pi=-1$ et $\sin\pi=0$.`],
        check: { options: [r`$\cos\pi=-1$ et $\sin\pi=0$`, r`$\cos\pi=0$ et $\sin\pi=-1$`, r`$\cos\pi=1$ et $\sin\pi=0$`, r`$\cos\pi=0$ et $\sin\pi=1$`], correct: 0 },
      },
      {
        ask: r`Calcule $\tan\dfrac{\pi}{6}$.`,
        steps: [r`$\tan\dfrac{\pi}{6}=\dfrac{1/2}{\sqrt3/2}=\dfrac{1}{\sqrt3}$.`, r`$=\dfrac{\sqrt3}{3}$.`],
        check: { options: [r`$\dfrac{\sqrt3}{3}$`, r`$\sqrt3$`, r`$\dfrac{1}{2}$`, r`$\dfrac{\sqrt3}{2}$`], correct: 0 },
      },
      {
        ask: r`Calcule $\cos^2\dfrac{\pi}{3}+\sin^2\dfrac{\pi}{3}$.`,
        steps: [r`$\left(\dfrac{1}{2}\right)^2+\left(\dfrac{\sqrt3}{2}\right)^2=\dfrac{1}{4}+\dfrac{3}{4}$.`, r`$=1$, comme pour tout angle (le point est sur le cercle de rayon $1$).`],
        check: { options: [r`$1$`, r`$\dfrac{1+\sqrt3}{2}$`, r`$\dfrac{1}{2}$`, r`$2$`], correct: 0 },
      },
      {
        ask: r`La tangente est-elle définie en $\dfrac{3\pi}{2}$ ?`,
        steps: [r`$\dfrac{3\pi}{2}=\dfrac{\pi}{2}+\pi$ est de la forme $\dfrac{\pi}{2}+k\pi$ : $\cos\dfrac{3\pi}{2}=0$.`, r`Non, la tangente n’y est pas définie.`],
        check: { options: [r`Non, car $\cos\dfrac{3\pi}{2}=0$`, r`Oui, elle vaut $0$`, r`Oui, elle vaut $-1$`, r`Non, car $\sin\dfrac{3\pi}{2}=0$`], correct: 0 },
      },
    ],
  },

  [`${AO}_p06`]: {
    id: `${AO}_p06_devoir`,
    statement: r`On utilise les formules des angles associés et les valeurs remarquables en $\dfrac{\pi}{6}$, $\dfrac{\pi}{4}$ et $\dfrac{\pi}{3}$.`,
    questions: [
      {
        ask: r`Calcule $\cos\left(-\dfrac{\pi}{4}\right)$ et $\sin\left(-\dfrac{\pi}{6}\right)$.`,
        steps: [r`$\cos(-\alpha)=\cos\alpha$ : $\cos\left(-\dfrac{\pi}{4}\right)=\dfrac{\sqrt2}{2}$.`, r`$\sin(-\alpha)=-\sin\alpha$ : $\sin\left(-\dfrac{\pi}{6}\right)=-\dfrac{1}{2}$.`],
        check: { options: [r`$\dfrac{\sqrt2}{2}$ et $-\dfrac{1}{2}$`, r`$-\dfrac{\sqrt2}{2}$ et $-\dfrac{1}{2}$`, r`$\dfrac{\sqrt2}{2}$ et $\dfrac{1}{2}$`, r`$-\dfrac{\sqrt2}{2}$ et $\dfrac{1}{2}$`], correct: 0 },
      },
      {
        ask: r`Calcule $\cos\dfrac{5\pi}{6}$.`,
        steps: [r`$\dfrac{5\pi}{6}=\pi-\dfrac{\pi}{6}$ et $\cos(\pi-\alpha)=-\cos\alpha$.`, r`$\cos\dfrac{5\pi}{6}=-\dfrac{\sqrt3}{2}$.`],
        check: { options: [r`$-\dfrac{\sqrt3}{2}$`, r`$\dfrac{\sqrt3}{2}$`, r`$-\dfrac{1}{2}$`, r`$\dfrac{1}{2}$`], correct: 0 },
      },
      {
        ask: r`Calcule $\sin\dfrac{7\pi}{6}$.`,
        steps: [r`$\dfrac{7\pi}{6}=\pi+\dfrac{\pi}{6}$ et $\sin(\pi+\alpha)=-\sin\alpha$.`, r`$\sin\dfrac{7\pi}{6}=-\dfrac{1}{2}$.`],
        check: { options: [r`$-\dfrac{1}{2}$`, r`$\dfrac{1}{2}$`, r`$-\dfrac{\sqrt3}{2}$`, r`$\dfrac{\sqrt3}{2}$`], correct: 0 },
      },
      {
        ask: r`Calcule $\cos\left(\dfrac{\pi}{2}+\dfrac{\pi}{6}\right)$.`,
        steps: [r`$\cos\left(\dfrac{\pi}{2}+\alpha\right)=-\sin\alpha$.`, r`$\cos\dfrac{2\pi}{3}=-\sin\dfrac{\pi}{6}=-\dfrac{1}{2}$.`],
        check: { options: [r`$-\dfrac{1}{2}$`, r`$\dfrac{1}{2}$`, r`$-\dfrac{\sqrt3}{2}$`, r`$\dfrac{\sqrt3}{2}$`], correct: 0 },
      },
    ],
  },

  [`${AO}_p07`]: {
    id: `${AO}_p07_devoir`,
    statement: r`On remarque que $\dfrac{\pi}{12}=\dfrac{\pi}{3}-\dfrac{\pi}{4}$. Par ailleurs, $a$ est un réel tel que $\cos a=\dfrac{3}{5}$ et $\sin a=\dfrac{4}{5}$.`,
    questions: [
      {
        ask: r`Calcule $\cos\dfrac{\pi}{12}$.`,
        steps: [r`$\cos(p-q)=\cos p\cos q+\sin p\sin q$ : $\dfrac{1}{2}\times\dfrac{\sqrt2}{2}+\dfrac{\sqrt3}{2}\times\dfrac{\sqrt2}{2}$.`, r`$\cos\dfrac{\pi}{12}=\dfrac{\sqrt2+\sqrt6}{4}$.`],
        check: { options: [r`$\dfrac{\sqrt6+\sqrt2}{4}$`, r`$\dfrac{\sqrt6-\sqrt2}{4}$`, r`$\dfrac{\sqrt2-\sqrt6}{4}$`, r`$\dfrac{1+\sqrt3}{2}$`], correct: 0 },
      },
      {
        ask: r`Calcule $\sin\dfrac{\pi}{12}$.`,
        steps: [r`$\sin(p-q)=\sin p\cos q-\cos p\sin q$ : $\dfrac{\sqrt3}{2}\times\dfrac{\sqrt2}{2}-\dfrac{1}{2}\times\dfrac{\sqrt2}{2}$.`, r`$\sin\dfrac{\pi}{12}=\dfrac{\sqrt6-\sqrt2}{4}$.`],
        check: { options: [r`$\dfrac{\sqrt6-\sqrt2}{4}$`, r`$\dfrac{\sqrt6+\sqrt2}{4}$`, r`$\dfrac{\sqrt2-\sqrt6}{4}$`, r`$\dfrac{\sqrt3-1}{2}$`], correct: 0 },
      },
      {
        ask: r`Calcule $\sin 2a$.`,
        steps: [r`$\sin 2a=2\sin a\cos a$.`, r`$2\times\dfrac{4}{5}\times\dfrac{3}{5}=\dfrac{24}{25}$.`],
        check: { options: [r`$\dfrac{24}{25}$`, r`$\dfrac{8}{5}$`, r`$\dfrac{12}{25}$`, r`$\dfrac{7}{25}$`], correct: 0 },
      },
      {
        ask: r`Calcule $\cos 2a$.`,
        steps: [r`$\cos 2a=\cos^2 a-\sin^2 a$.`, r`$\dfrac{9}{25}-\dfrac{16}{25}=-\dfrac{7}{25}$.`],
        check: { options: [r`$-\dfrac{7}{25}$`, r`$\dfrac{7}{25}$`, r`$\dfrac{6}{5}$`, r`$1$`], correct: 0 },
      },
    ],
  },

  [`${AO}_p08`]: {
    id: `${AO}_p08_devoir`,
    statement: r`Résous dans $\mathbb{R}$ : (E₁) $\cos x=\dfrac{\sqrt2}{2}$ ; (E₂) $\sin x=\dfrac{1}{2}$ ; (E₃) $\tan x=\sqrt3$. Puis résous dans $]-\pi\,;\pi]$ l’inéquation (I) $\cos x>\dfrac{1}{2}$. On note $k\in\mathbb{Z}$.`,
    questions: [
      {
        ask: r`Résous (E₁).`,
        steps: [r`$\dfrac{\sqrt2}{2}=\cos\dfrac{\pi}{4}$ : $\cos x=\cos\dfrac{\pi}{4}$.`, r`$x=\dfrac{\pi}{4}+2k\pi$ ou $x=-\dfrac{\pi}{4}+2k\pi$.`],
        check: { options: [r`$\dfrac{\pi}{4}+2k\pi$ ou $-\dfrac{\pi}{4}+2k\pi$`, r`$\dfrac{\pi}{4}+2k\pi$ ou $\dfrac{3\pi}{4}+2k\pi$`, r`$\dfrac{\pi}{4}+k\pi$`, r`$\dfrac{\pi}{3}+2k\pi$ ou $-\dfrac{\pi}{3}+2k\pi$`], correct: 0 },
      },
      {
        ask: r`Résous (E₂).`,
        steps: [r`$\dfrac{1}{2}=\sin\dfrac{\pi}{6}$ : solutions $a$ et $\pi-a$.`, r`$x=\dfrac{\pi}{6}+2k\pi$ ou $x=\dfrac{5\pi}{6}+2k\pi$.`],
        check: { options: [r`$\dfrac{\pi}{6}+2k\pi$ ou $\dfrac{5\pi}{6}+2k\pi$`, r`$\dfrac{\pi}{6}+2k\pi$ ou $-\dfrac{\pi}{6}+2k\pi$`, r`$\dfrac{\pi}{3}+2k\pi$ ou $\dfrac{2\pi}{3}+2k\pi$`, r`$\dfrac{\pi}{6}+k\pi$`], correct: 0 },
      },
      {
        ask: r`Résous (E₃).`,
        steps: [r`$\sqrt3=\tan\dfrac{\pi}{3}$.`, r`Une seule famille, de période $\pi$ : $x=\dfrac{\pi}{3}+k\pi$.`],
        check: { options: [r`$\dfrac{\pi}{3}+k\pi$`, r`$\dfrac{\pi}{3}+2k\pi$`, r`$\dfrac{\pi}{6}+k\pi$`, r`$\dfrac{\pi}{3}+2k\pi$ ou $\dfrac{2\pi}{3}+2k\pi$`], correct: 0 },
      },
      {
        ask: r`Résous (I) dans $]-\pi\,;\pi]$.`,
        steps: [r`On cherche les points du cercle d’abscisse supérieure à $\dfrac{1}{2}$ ; les frontières sont $-\dfrac{\pi}{3}$ et $\dfrac{\pi}{3}$, exclues (inégalité stricte).`, r`$S=\left]-\dfrac{\pi}{3}\,;\dfrac{\pi}{3}\right[$.`],
        check: { options: [r`$\left]-\dfrac{\pi}{3}\,;\dfrac{\pi}{3}\right[$`, r`$\left[-\dfrac{\pi}{3}\,;\dfrac{\pi}{3}\right]$`, r`$\left]\dfrac{\pi}{3}\,;\pi\right]$`, r`$\left]-\dfrac{\pi}{6}\,;\dfrac{\pi}{6}\right[$`], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 1re C — Leçon 7 : Extension de la notion de limite
  // ===========================================================================
  [`${EL}_p01`]: {
    id: `${EL}_p01_devoir`,
    statement: r`On étudie les limites, en un point, des fonctions $x\mapsto\dfrac{1}{(x-3)^2}$, $x\mapsto\dfrac{1}{x+1}$, $x\mapsto\dfrac{1}{(x-2)^5}$ et $x\mapsto\dfrac{5}{x^4}$.`,
    questions: [
      {
        ask: r`Calcule $\lim_{x\to 3}\dfrac{1}{(x-3)^2}$.`,
        steps: [r`L’exposant $2$ est pair : $(x-3)^2$ tend vers $0$ en restant positif, des deux côtés.`, r`La limite vaut $+\infty$.`],
        check: { options: [r`$+\infty$`, r`$-\infty$`, r`$0$`, r`$+\infty$ à droite et $-\infty$ à gauche`], correct: 0 },
      },
      {
        ask: r`Calcule les limites à gauche et à droite de $\dfrac{1}{x+1}$ en $-1$.`,
        steps: [r`Pour $x<-1$, $x+1<0$ et tend vers $0$ : limite $-\infty$.`, r`Pour $x>-1$, $x+1>0$ et tend vers $0$ : limite $+\infty$.`],
        check: { options: [r`$-\infty$ à gauche, $+\infty$ à droite`, r`$+\infty$ à gauche, $-\infty$ à droite`, r`$+\infty$ des deux côtés`, r`$0$ des deux côtés`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim_{x\to 2,\,x<2}\dfrac{1}{(x-2)^5}$.`,
        steps: [r`Exposant $5$ impair : pour $x<2$, $(x-2)^5<0$ et tend vers $0$.`, r`La limite à gauche vaut $-\infty$.`],
        check: { options: [r`$-\infty$`, r`$+\infty$`, r`$0$`, r`$\dfrac{1}{32}$`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim_{x\to 0}\dfrac{5}{x^4}$.`,
        steps: [r`$x^4$ tend vers $0$ en restant positif, donc $\dfrac{1}{x^4}$ tend vers $+\infty$.`, r`Multiplié par $5>0$ : la limite vaut $+\infty$.`],
        check: { options: [r`$+\infty$`, r`$-\infty$`, r`$5$`, r`$0$`], correct: 0 },
      },
    ],
  },

  [`${EL}_p02`]: {
    id: `${EL}_p02_devoir`,
    statement: r`On considère $f(x)=\dfrac{2}{x-5}$ sur $\mathbb{R}\setminus\{5\}$, $g(x)=-\dfrac{1}{(x+3)^2}$ sur $\mathbb{R}\setminus\{-3\}$, et une fonction $k$ telle que $\lim_{x\to 2}k(x)=7$.`,
    questions: [
      {
        ask: r`Calcule les limites de $f$ à gauche et à droite en $5$.`,
        steps: [r`À gauche, $x-5\to 0$ avec $x-5<0$ : $\dfrac{2}{x-5}\to-\infty$.`, r`À droite, $x-5\to 0$ avec $x-5>0$ : $\dfrac{2}{x-5}\to+\infty$.`],
        check: { options: [r`$-\infty$ à gauche, $+\infty$ à droite`, r`$+\infty$ à gauche, $-\infty$ à droite`, r`$2$ des deux côtés`, r`$+\infty$ des deux côtés`], correct: 0 },
      },
      {
        ask: r`Quelle asymptote la courbe de $f$ admet-elle ?`,
        steps: [r`Une limite infinie en $5$ suffit.`, r`La droite d’équation $x=5$ est asymptote verticale.`],
        check: { options: [r`La droite $x=5$ (verticale)`, r`La droite $y=5$ (horizontale)`, r`La droite $y=2$`, r`Aucune`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim_{x\to -3}g(x)$. Quelle droite est asymptote à la courbe de $g$ ?`,
        steps: [r`$(x+3)^2\to 0$ en restant positif, donc $\dfrac{1}{(x+3)^2}\to+\infty$ et $g(x)\to-\infty$.`, r`La droite d’équation $x=-3$ est asymptote verticale.`],
        check: { options: [r`$-\infty$ ; la droite $x=-3$`, r`$+\infty$ ; la droite $x=-3$`, r`$-\infty$ ; la droite $y=-3$`, r`$0$ ; aucune`], correct: 0 },
      },
      {
        ask: r`La droite d’équation $x=2$ est-elle asymptote verticale à la courbe de $k$ ?`,
        steps: [r`Une asymptote verticale exige une limite infinie en $2$.`, r`Ici la limite vaut $7$, un réel : non.`],
        check: { options: ['Non, la limite en 2 est finie', 'Oui, car k a une limite en 2', 'Oui, c’est la droite y = 7', 'Non, car k n’est pas définie en 2'], correct: 0 },
      },
    ],
  },

  [`${EL}_p03`]: {
    id: `${EL}_p03_devoir`,
    statement: r`On étudie les limites à l’infini des fonctions $x\mapsto x^4$, $x\mapsto x^9$, $x\mapsto\dfrac{1}{x^6}$, ainsi que $f(x)=3+\dfrac{1}{x}$ et $g(x)=\dfrac{1}{x^2}-2$ sur $\mathbb{R}^*$.`,
    questions: [
      {
        ask: r`Calcule $\lim_{x\to -\infty}x^4$ et $\lim_{x\to -\infty}x^9$.`,
        steps: [r`En $-\infty$, $x^n$ tend vers $+\infty$ si $n$ est pair, vers $-\infty$ si $n$ est impair.`, r`$x^4\to+\infty$ et $x^9\to-\infty$.`],
        check: { options: [r`$+\infty$ et $-\infty$`, r`$-\infty$ et $+\infty$`, r`$+\infty$ et $+\infty$`, r`$-\infty$ et $-\infty$`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim_{x\to -\infty}\dfrac{1}{x^6}$.`,
        steps: [r`$x^6$ devient immense en valeur absolue.`, r`Son inverse tend vers $0$.`],
        check: { options: [r`$0$`, r`$+\infty$`, r`$-\infty$`, r`$1$`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim_{x\to +\infty}f(x)$. Interprète graphiquement.`,
        steps: [r`$\dfrac{1}{x}\to 0$, donc $f(x)\to 3$.`, r`La droite d’équation $y=3$ est asymptote horizontale en $+\infty$.`],
        check: { options: [r`$3$ ; asymptote $y=3$`, r`$+\infty$ ; asymptote $x=3$`, r`$3$ ; asymptote $x=3$`, r`$4$ ; asymptote $y=4$`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim_{x\to -\infty}g(x)$. Quelle asymptote en déduis-tu ?`,
        steps: [r`$\dfrac{1}{x^2}\to 0$, donc $g(x)\to-2$.`, r`La droite d’équation $y=-2$ est asymptote horizontale en $-\infty$.`],
        check: { options: [r`$-2$ ; $y=-2$`, r`$+\infty$ ; $x=0$`, r`$-2$ ; $x=-2$`, r`$0$ ; $y=0$`], correct: 0 },
      },
    ],
  },

  [`${EL}_p04`]: {
    id: `${EL}_p04_devoir`,
    statement: r`On utilise les règles sur les limites de sommes et de produits, en transformant l’écriture quand la forme est indéterminée.`,
    questions: [
      {
        ask: r`Calcule $\lim_{x\to +\infty}\left(x^2+\dfrac{1}{x}\right)$.`,
        steps: [r`$x^2\to+\infty$ et $\dfrac{1}{x}\to 0$.`, r`La somme tend vers $+\infty$.`],
        check: { options: [r`$+\infty$`, r`$0$`, r`$1$`, r`Forme indéterminée`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim_{x\to -\infty}(-3x^4)$.`,
        steps: [r`$x^4\to+\infty$ en $-\infty$ (exposant pair).`, r`Produit par $-3<0$ : la limite vaut $-\infty$.`],
        check: { options: [r`$-\infty$`, r`$+\infty$`, r`$-3$`, r`$0$`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim_{x\to +\infty}(x^2-x)$.`,
        steps: [r`Forme « $+\infty-\infty$ » : on factorise, $x^2-x=x(x-1)$.`, r`$x\to+\infty$ et $x-1\to+\infty$ : le produit tend vers $+\infty$.`],
        check: { options: [r`$+\infty$`, r`$0$`, r`$-\infty$`, r`On ne peut pas conclure`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim_{x\to -\infty}\left(\dfrac{1}{x^2}\times x^5\right)$.`,
        steps: [r`Forme « $0\times\infty$ » : on simplifie, $\dfrac{x^5}{x^2}=x^3$.`, r`$x^3\to-\infty$ en $-\infty$.`],
        check: { options: [r`$-\infty$`, r`$+\infty$`, r`$0$`, r`$1$`], correct: 0 },
      },
    ],
  },

  [`${EL}_p05`]: {
    id: `${EL}_p05_devoir`,
    statement: r`On utilise les règles sur les limites de l’inverse et du quotient.`,
    questions: [
      {
        ask: r`Calcule $\lim_{x\to 2}\dfrac{1}{x^2+1}$.`,
        steps: [r`$x^2+1\to 5\neq 0$.`, r`L’inverse tend vers $\dfrac{1}{5}$.`],
        check: { options: [r`$\dfrac{1}{5}$`, r`$5$`, r`$0$`, r`$\dfrac{1}{3}$`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim_{x\to +\infty}\dfrac{1}{x^2+1}$.`,
        steps: [r`$x^2+1\to+\infty$.`, r`Son inverse tend vers $0$.`],
        check: { options: [r`$0$`, r`$1$`, r`$+\infty$`, r`$-\infty$`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim_{x\to 1,\,x>1}\dfrac{1}{x^2-1}$.`,
        steps: [r`Pour $x>1$, $x^2>1$ : $x^2-1$ tend vers $0$ en restant positif.`, r`L’inverse tend vers $+\infty$.`],
        check: { options: [r`$+\infty$`, r`$-\infty$`, r`$0$`, r`$\dfrac{1}{2}$`], correct: 0 },
      },
      {
        ask: r`En un point $a$, $f$ tend vers $-\infty$ et $g$ vers $4$. Vers quoi tend $\dfrac{f}{g}$ ?`,
        steps: [r`$\dfrac{f}{g}=f\times\dfrac{1}{g}$ avec $\dfrac{1}{g}\to\dfrac{1}{4}>0$.`, r`Règle des signes : $\dfrac{f}{g}\to-\infty$.`],
        check: { options: [r`$-\infty$`, r`$+\infty$`, r`$-\dfrac{1}{4}$`, r`$0$`], correct: 0 },
      },
    ],
  },

  [`${EL}_p06`]: {
    id: `${EL}_p06_devoir`,
    statement: r`Calcule les limites à l’infini suivantes, en ne gardant que les monômes de plus haut degré.`,
    questions: [
      {
        ask: r`$\lim_{x\to +\infty}(2x^3-5x^4+x-1)$.`,
        steps: [r`Le monôme de plus haut degré est $-5x^4$.`, r`$x^4\to+\infty$, donc $-5x^4\to-\infty$.`],
        check: { options: [r`$-\infty$`, r`$+\infty$`, r`$-5$`, r`$2$`], correct: 0 },
      },
      {
        ask: r`$\lim_{x\to +\infty}\dfrac{4x^2-x+1}{2x^2+3}$.`,
        steps: [r`On garde $\dfrac{4x^2}{2x^2}=2$.`, r`La limite vaut $2$ (asymptote horizontale $y=2$).`],
        check: { options: [r`$2$`, r`$+\infty$`, r`$\dfrac{1}{3}$`, r`$4$`], correct: 0 },
      },
      {
        ask: r`$\lim_{x\to -\infty}\dfrac{x^3+2}{x-4}$.`,
        steps: [r`On garde $\dfrac{x^3}{x}=x^2$.`, r`$x^2\to+\infty$ en $-\infty$.`],
        check: { options: [r`$+\infty$`, r`$-\infty$`, r`$1$`, r`$-\dfrac{1}{2}$`], correct: 0 },
      },
      {
        ask: r`$\lim_{x\to +\infty}\dfrac{5x+1}{x^3-2}$.`,
        steps: [r`On garde $\dfrac{5x}{x^3}=\dfrac{5}{x^2}$.`, r`$\dfrac{5}{x^2}\to 0$.`],
        check: { options: [r`$0$`, r`$5$`, r`$+\infty$`, r`$-\dfrac{1}{2}$`], correct: 0 },
      },
    ],
  },

  [`${EL}_p07`]: {
    id: `${EL}_p07_devoir`,
    statement: r`On considère $f(x)=3x-\sin(2x)$ et $g(x)=x^2+\cos x$, définies sur $\mathbb{R}$. On rappelle que $-1\leq\sin t\leq 1$ et $-1\leq\cos t\leq 1$ pour tout réel $t$.`,
    questions: [
      {
        ask: r`Encadre $f(x)$ pour tout réel $x$.`,
        steps: [r`$-1\leq\sin(2x)\leq 1$ donne $-1\leq-\sin(2x)\leq 1$.`, r`On ajoute $3x$ : $3x-1\leq f(x)\leq 3x+1$.`],
        check: { options: [r`$3x-1\leq f(x)\leq 3x+1$`, r`$3x\leq f(x)\leq 3x+2$`, r`$-1\leq f(x)\leq 1$`, r`$3x-2\leq f(x)\leq 3x$`], correct: 0 },
      },
      {
        ask: r`Déduis-en $\lim_{x\to +\infty}f(x)$.`,
        steps: [r`On minore : $f(x)\geq 3x-1$ et $\lim_{x\to +\infty}(3x-1)=+\infty$.`, r`Par comparaison, $\lim_{x\to +\infty}f(x)=+\infty$.`],
        check: { options: [r`$+\infty$`, r`$-\infty$`, r`$3$`, r`Pas de limite`], correct: 0 },
      },
      {
        ask: r`Déduis-en $\lim_{x\to -\infty}f(x)$.`,
        steps: [r`On majore : $f(x)\leq 3x+1$ et $\lim_{x\to -\infty}(3x+1)=-\infty$.`, r`Par comparaison, $\lim_{x\to -\infty}f(x)=-\infty$.`],
        check: { options: [r`$-\infty$`, r`$+\infty$`, r`$-3$`, r`Pas de limite`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim_{x\to -\infty}g(x)$.`,
        steps: [r`$\cos x\geq -1$, donc $g(x)\geq x^2-1$.`, r`$\lim_{x\to -\infty}(x^2-1)=+\infty$ : par comparaison, $g(x)\to+\infty$.`],
        check: { options: [r`$+\infty$`, r`$-\infty$`, r`$1$`, r`Pas de limite`], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 1re C — Leçon 8 : Composées de transformations
  // ===========================================================================
  [`${CT}_p01`]: {
    id: `${CT}_p01_devoir`,
    statement: r`Le plan est muni d’un repère orthonormé. On note $t_{\vec u}$ et $t_{\vec v}$ les translations de vecteurs $\vec u(3\,;-1)$ et $\vec v(-2\,;4)$, et $A(2\,;5)$.`,
    questions: [
      {
        ask: r`Quelle est la nature de $t_{\vec u}\circ t_{\vec v}$ ? Donne les coordonnées de son vecteur.`,
        steps: [r`C’est la translation de vecteur $\vec u+\vec v$.`, r`$\vec u+\vec v=(3-2\,;-1+4)=(1\,;3)$.`],
        check: { options: [r`Translation de vecteur $(1\,;3)$`, r`Translation de vecteur $(5\,;-5)$`, r`Rotation de centre $O$`, r`Translation de vecteur $(-6\,;-4)$`], correct: 0 },
      },
      {
        ask: r`Calcule les coordonnées de l’image de $A$ par $t_{\vec u}$.`,
        steps: [r`$x'=x+3$ et $y'=y-1$.`, r`$A'(5\,;4)$.`],
        check: { options: [r`$(5\,;4)$`, r`$(-1\,;6)$`, r`$(6\,;-5)$`, r`$(5\,;6)$`], correct: 0 },
      },
      {
        ask: r`Calcule les coordonnées de l’image de $A$ par $t_{\vec u}\circ t_{\vec v}$.`,
        steps: [r`On ajoute le vecteur $(1\,;3)$.`, r`$(2+1\,;5+3)=(3\,;8)$.`],
        check: { options: [r`$(3\,;8)$`, r`$(1\,;2)$`, r`$(5\,;4)$`, r`$(0\,;9)$`], correct: 0 },
      },
      {
        ask: r`Quelle est la transformation réciproque de $t_{\vec u}$ ?`,
        steps: [r`La réciproque d’une translation est la translation de vecteur opposé.`, r`C’est la translation de vecteur $(-3\,;1)$.`],
        check: { options: [r`La translation de vecteur $(-3\,;1)$`, r`La translation de vecteur $(3\,;-1)$`, r`La translation de vecteur $(-1\,;3)$`, r`La symétrie de centre $O$`], correct: 0 },
      },
    ],
  },

  [`${CT}_p02`]: {
    id: `${CT}_p02_devoir`,
    statement: r`$O$ est un point du plan. On note $r(O,\theta)$ la rotation de centre $O$ et d’angle $\theta$.`,
    questions: [
      {
        ask: r`Détermine $r\left(O,\dfrac{\pi}{3}\right)\circ r\left(O,\dfrac{\pi}{6}\right)$.`,
        steps: [r`Même centre : on additionne les angles.`, r`$\dfrac{\pi}{3}+\dfrac{\pi}{6}=\dfrac{\pi}{2}$ : c’est $r\left(O,\dfrac{\pi}{2}\right)$.`],
        check: { options: [r`$r\left(O,\dfrac{\pi}{2}\right)$`, r`$r\left(O,\dfrac{\pi}{18}\right)$`, r`$r\left(O,\dfrac{\pi}{6}\right)$`, r`Une translation`], correct: 0 },
      },
      {
        ask: r`Détermine $r\left(O,\dfrac{3\pi}{4}\right)\circ r\left(O,\dfrac{\pi}{2}\right)$ (mesure principale de l’angle).`,
        steps: [r`$\dfrac{3\pi}{4}+\dfrac{\pi}{2}=\dfrac{5\pi}{4}$, qui dépasse $\pi$.`, r`$\dfrac{5\pi}{4}-2\pi=-\dfrac{3\pi}{4}$ : c’est $r\left(O,-\dfrac{3\pi}{4}\right)$.`],
        check: { options: [r`$r\left(O,-\dfrac{3\pi}{4}\right)$`, r`$r\left(O,\dfrac{3\pi}{4}\right)$`, r`$r\left(O,\dfrac{\pi}{4}\right)$`, r`$r\left(O,\dfrac{3\pi}{8}\right)$`], correct: 0 },
      },
      {
        ask: r`Quelle est la transformation réciproque de $r\left(O,\dfrac{\pi}{3}\right)$ ?`,
        steps: [r`Même centre, angle opposé.`, r`$r\left(O,-\dfrac{\pi}{3}\right)$.`],
        check: { options: [r`$r\left(O,-\dfrac{\pi}{3}\right)$`, r`$r\left(O,\dfrac{3}{\pi}\right)$`, r`$r\left(O,\dfrac{2\pi}{3}\right)$`, r`La symétrie de centre $O$`], correct: 0 },
      },
      {
        ask: r`Détermine $r\left(O,\dfrac{2\pi}{3}\right)\circ r\left(O,\dfrac{4\pi}{3}\right)$.`,
        steps: [r`$\dfrac{2\pi}{3}+\dfrac{4\pi}{3}=2\pi$ : c’est l’angle nul.`, r`La composée est la rotation d’angle nul : l’identité du plan.`],
        check: { options: [r`L’identité du plan`, r`La symétrie de centre $O$`, r`Une translation non nulle`, r`$r(O,\pi)$`], correct: 0 },
      },
    ],
  },

  [`${CT}_p03`]: {
    id: `${CT}_p03_devoir`,
    statement: r`Dans un repère orthonormé direct, on donne $A(0\,;0)$ et $B(2\,;0)$. On note $r(P,\theta)$ la rotation de centre $P$ et d’angle $\theta$. On rappelle : si $r(A,\alpha)\circ r(B,\theta)$ est une translation, son vecteur est $\overrightarrow{BB'}$, où $B'$ est l’image de $B$ par $r(A,\alpha)$.`,
    questions: [
      {
        ask: r`Quelle est la nature de $r\left(A,\dfrac{\pi}{2}\right)\circ r\left(B,-\dfrac{\pi}{2}\right)$ ?`,
        steps: [r`Centres distincts et somme des angles $\dfrac{\pi}{2}-\dfrac{\pi}{2}=0$.`, r`C’est une translation.`],
        check: { options: ['Une translation', 'Une rotation de centre A', 'Une symétrie centrale', 'L’identité'], correct: 0 },
      },
      {
        ask: r`Donne les coordonnées du vecteur de cette translation.`,
        steps: [r`L’image de $B(2\,;0)$ par le quart de tour direct de centre $A$ est $B'(0\,;2)$.`, r`$\overrightarrow{BB'}(0-2\,;2-0)=(-2\,;2)$.`],
        check: { options: [r`$(-2\,;2)$`, r`$(2\,;-2)$`, r`$(0\,;2)$`, r`$(2\,;2)$`], correct: 0 },
      },
      {
        ask: r`Quelle est la nature de $r\left(A,\dfrac{\pi}{3}\right)\circ r\left(B,\dfrac{\pi}{6}\right)$ ?`,
        steps: [r`$\dfrac{\pi}{3}+\dfrac{\pi}{6}=\dfrac{\pi}{2}\neq 0$.`, r`C’est une rotation d’angle $\dfrac{\pi}{2}$.`],
        check: { options: [r`Une rotation d’angle $\dfrac{\pi}{2}$`, r`Une translation`, r`Une rotation d’angle $\dfrac{\pi}{6}$`, r`Une rotation de centre $A$ d’angle $\dfrac{\pi}{3}$`], correct: 0 },
      },
      {
        ask: r`Donne la mesure principale de l’angle de $r\left(A,\dfrac{5\pi}{6}\right)\circ r\left(B,\dfrac{\pi}{2}\right)$.`,
        steps: [r`$\dfrac{5\pi}{6}+\dfrac{\pi}{2}=\dfrac{8\pi}{6}=\dfrac{4\pi}{3}$.`, r`$\dfrac{4\pi}{3}-2\pi=-\dfrac{2\pi}{3}$.`],
        check: { options: [r`$-\dfrac{2\pi}{3}$`, r`$\dfrac{4\pi}{3}$`, r`$\dfrac{2\pi}{3}$`, r`$\dfrac{\pi}{3}$`], correct: 0 },
      },
    ],
  },

  [`${CT}_p04`]: {
    id: `${CT}_p04_devoir`,
    statement: r`Dans un repère d’origine $O$, on note $h(O,k)$ l’homothétie de centre $O$ et de rapport $k$, et $M(2\,;-4)$.`,
    questions: [
      {
        ask: r`Détermine $h(O,3)\circ h\left(O,-\dfrac{1}{2}\right)$.`,
        steps: [r`Même centre : on multiplie les rapports.`, r`$3\times\left(-\dfrac{1}{2}\right)=-\dfrac{3}{2}$ : c’est $h\left(O,-\dfrac{3}{2}\right)$.`],
        check: { options: [r`$h\left(O,-\dfrac{3}{2}\right)$`, r`$h\left(O,\dfrac{5}{2}\right)$`, r`$h\left(O,-6\right)$`, r`$h\left(O,\dfrac{3}{2}\right)$`], correct: 0 },
      },
      {
        ask: r`Calcule les coordonnées de l’image de $M$ par cette composée.`,
        steps: [r`$\overrightarrow{OM'}=-\dfrac{3}{2}\overrightarrow{OM}$.`, r`$M'\left(-\dfrac{3}{2}\times 2\,;-\dfrac{3}{2}\times(-4)\right)=(-3\,;6)$.`],
        check: { options: [r`$(-3\,;6)$`, r`$(3\,;-6)$`, r`$(-3\,;-6)$`, r`$(5\,;-10)$`], correct: 0 },
      },
      {
        ask: r`Détermine $h(O,2)\circ h\left(O,\dfrac{1}{2}\right)$.`,
        steps: [r`$2\times\dfrac{1}{2}=1$.`, r`L’homothétie de rapport $1$ est l’identité du plan.`],
        check: { options: [r`L’identité du plan`, r`$h\left(O,\dfrac{5}{2}\right)$`, r`Une translation non nulle`, r`La symétrie de centre $O$`], correct: 0 },
      },
      {
        ask: r`Quelle est la transformation réciproque de $h(O,4)$ ?`,
        steps: [r`Il faut un rapport $k'$ tel que $4\times k'=1$.`, r`C’est $h\left(O,\dfrac{1}{4}\right)$.`],
        check: { options: [r`$h\left(O,\dfrac{1}{4}\right)$`, r`$h(O,-4)$`, r`$h\left(O,-\dfrac{1}{4}\right)$`, r`$h(O,4)$`], correct: 0 },
      },
    ],
  },

  [`${CT}_p05`]: {
    id: `${CT}_p05_devoir`,
    statement: r`Dans un repère, on donne $A(0\,;0)$ et $B(4\,;0)$. On note $h(P,k)$ l’homothétie de centre $P$ et de rapport $k$. On rappelle : si $h(A,k)\circ h(B,k')$ est une translation, son vecteur est $\overrightarrow{BB'}$, où $B'$ est l’image de $B$ par $h(A,k)$.`,
    questions: [
      {
        ask: r`Quelle est la nature de $h(A,2)\circ h\left(B,\dfrac{1}{2}\right)$ ?`,
        steps: [r`Centres différents et produit des rapports $2\times\dfrac{1}{2}=1$.`, r`C’est une translation.`],
        check: { options: ['Une translation', 'Une homothétie de rapport 1', 'Une rotation', 'Une homothétie de rapport 5/2'], correct: 0 },
      },
      {
        ask: r`Donne les coordonnées du vecteur de cette translation.`,
        steps: [r`L’image de $B$ par $h(A,2)$ : $\overrightarrow{AB'}=2\overrightarrow{AB}$, soit $B'(8\,;0)$.`, r`$\overrightarrow{BB'}=(4\,;0)$.`],
        check: { options: [r`$(4\,;0)$`, r`$(8\,;0)$`, r`$(-4\,;0)$`, r`$(2\,;0)$`], correct: 0 },
      },
      {
        ask: r`Quelle est la nature de $h(A,-3)\circ h(B,2)$ ?`,
        steps: [r`Produit des rapports : $-3\times 2=-6\neq 1$.`, r`C’est une homothétie de rapport $-6$.`],
        check: { options: [r`Une homothétie de rapport $-6$`, r`Une homothétie de rapport $-1$`, r`Une translation`, r`Une homothétie de rapport $6$`], correct: 0 },
      },
      {
        ask: r`Où se trouve le centre de cette homothétie ?`,
        steps: [r`La droite $(AB)$ des centres est globalement invariante par la composée.`, r`Le centre appartient donc à la droite $(AB)$, ici l’axe des abscisses.`],
        check: { options: [r`Sur la droite $(AB)$`, r`Au milieu de $[AB]$, toujours`, r`En $A$`, r`Hors de la droite $(AB)$`], correct: 0 },
      },
    ],
  },

  [`${CT}_p06`]: {
    id: `${CT}_p06_devoir`,
    statement: r`Dans un repère orthonormé, on considère les droites parallèles $(D)$ d’équation $x=1$ et $(D')$ d’équation $x=4$, et le point $M(0\,;2)$. On note $S_{(D)}$ et $S_{(D')}$ les symétries orthogonales d’axes $(D)$ et $(D')$.`,
    questions: [
      {
        ask: r`Quelle est la nature de $S_{(D')}\circ S_{(D)}$ ?`,
        steps: [r`Les axes sont parallèles.`, r`La composée de deux symétries orthogonales d’axes parallèles est une translation.`],
        check: { options: ['Une translation', 'Une rotation', 'Une symétrie centrale', 'L’identité'], correct: 0 },
      },
      {
        ask: r`Donne le vecteur de $S_{(D')}\circ S_{(D)}$.`,
        steps: [r`$O(1\,;0)$ est sur $(D)$ ; son projeté orthogonal sur $(D')$ est $O'(4\,;0)$.`, r`Vecteur : $2\overrightarrow{OO'}=2(3\,;0)=(6\,;0)$.`],
        check: { options: [r`$(6\,;0)$`, r`$(3\,;0)$`, r`$(-6\,;0)$`, r`$(5\,;0)$`], correct: 0 },
      },
      {
        ask: r`Calcule l’image de $M$ par $S_{(D')}\circ S_{(D)}$ et vérifie.`,
        steps: [r`$S_{(D)}(M)=(2\,;2)$ puis $S_{(D')}$ envoie $(2\,;2)$ sur $(6\,;2)$.`, r`$M(0\,;2)$ devient $(6\,;2)$ : c’est bien la translation de vecteur $(6\,;0)$.`],
        check: { options: [r`$(6\,;2)$`, r`$(2\,;2)$`, r`$(8\,;2)$`, r`$(-6\,;2)$`], correct: 0 },
      },
      {
        ask: r`Donne le vecteur de $S_{(D)}\circ S_{(D')}$.`,
        steps: [r`Inverser l’ordre remplace le vecteur par son opposé.`, r`$(-6\,;0)$.`],
        check: { options: [r`$(-6\,;0)$`, r`$(6\,;0)$`, r`$(0\,;6)$`, r`$(-3\,;0)$`], correct: 0 },
      },
    ],
  },

  [`${CT}_p07`]: {
    id: `${CT}_p07_devoir`,
    statement: r`Dans un repère orthonormé direct d’origine $O$, on considère $(D)$ : $y=0$ (vecteur directeur $\vec u(1\,;0)$) et $(D')$ : $y=x$ (vecteur directeur $\vec v(1\,;1)$), sécantes en $O$, avec $(\vec u,\vec v)=\dfrac{\pi}{4}$. On note $S_{(D)}$ et $S_{(D')}$ les symétries orthogonales correspondantes.`,
    questions: [
      {
        ask: r`Détermine $S_{(D')}\circ S_{(D)}$.`,
        steps: [r`C’est la rotation de centre $O$ et d’angle $2(\vec u,\vec v)$.`, r`$2\times\dfrac{\pi}{4}=\dfrac{\pi}{2}$ : $r\left(O,\dfrac{\pi}{2}\right)$.`],
        check: { options: [r`$r\left(O,\dfrac{\pi}{2}\right)$`, r`$r\left(O,\dfrac{\pi}{4}\right)$`, r`$r\left(O,-\dfrac{\pi}{2}\right)$`, r`Une translation`], correct: 0 },
      },
      {
        ask: r`Calcule l’image de $M(3\,;0)$ par cette composée.`,
        steps: [r`$M$ est sur $(D)$ : $S_{(D)}(M)=M$ ; la symétrie d’axe $y=x$ échange les coordonnées : $(0\,;3)$.`, r`On retrouve l’image de $(3\,;0)$ par le quart de tour direct de centre $O$ : $(0\,;3)$.`],
        check: { options: [r`$(0\,;3)$`, r`$(0\,;-3)$`, r`$(-3\,;0)$`, r`$(3\,;3)$`], correct: 0 },
      },
      {
        ask: r`Détermine $S_{(D)}\circ S_{(D')}$.`,
        steps: [r`L’angle devient $2(\vec v,\vec u)=2\times\left(-\dfrac{\pi}{4}\right)$.`, r`C’est $r\left(O,-\dfrac{\pi}{2}\right)$.`],
        check: { options: [r`$r\left(O,-\dfrac{\pi}{2}\right)$`, r`$r\left(O,\dfrac{\pi}{2}\right)$`, r`$r\left(O,-\dfrac{\pi}{4}\right)$`, r`La symétrie de centre $O$`], correct: 0 },
      },
      {
        ask: r`Les axes $x=0$ et $y=0$ sont perpendiculaires en $O$. Quelle est la composée des deux symétries ? Quelle est l’image de $P(2\,;5)$ ?`,
        steps: [r`Axes perpendiculaires : l’angle est l’angle plat, la composée est la symétrie de centre $O$.`, r`$P(2\,;5)$ a pour image $(-2\,;-5)$.`],
        check: { options: [r`Symétrie de centre $O$ ; $(-2\,;-5)$`, r`Identité ; $(2\,;5)$`, r`Symétrie d’axe $y=x$ ; $(5\,;2)$`, r`Symétrie de centre $O$ ; $(-2\,;5)$`], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 1re C — Leçon 9 : Dérivation
  // ===========================================================================
  [`${DV}_p01`]: {
    id: `${DV}_p01_devoir`,
    statement: r`On considère $f(x)=x^2+3x$, $g(x)=\dfrac{3}{x}$ sur $\mathbb{R}^*$ et $h(x)=|x|$.`,
    questions: [
      {
        ask: r`Écris et simplifie le taux d’accroissement de $f$ en $1$.`,
        steps: [r`$f(1)=4$ : $\dfrac{f(x)-f(1)}{x-1}=\dfrac{x^2+3x-4}{x-1}$.`, r`$x^2+3x-4=(x-1)(x+4)$ : le taux vaut $x+4$ pour $x\neq 1$.`],
        check: { options: [r`$x+4$`, r`$x+3$`, r`$x-4$`, r`$2x+3$`], correct: 0 },
      },
      {
        ask: r`Déduis-en que $f$ est dérivable en $1$ et donne $f'(1)$.`,
        steps: [r`$\lim_{x\to 1}(x+4)=5$, limite finie.`, r`$f$ est dérivable en $1$ et $f'(1)=5$.`],
        check: { options: [r`$f'(1)=5$`, r`$f'(1)=4$`, r`$f'(1)=1$`, r`$f$ n’est pas dérivable en $1$`], correct: 0 },
      },
      {
        ask: r`Calcule $g'(1)$ à l’aide du taux d’accroissement.`,
        steps: [r`$\dfrac{\frac{3}{x}-3}{x-1}=\dfrac{3(1-x)}{x(x-1)}=-\dfrac{3}{x}$ pour $x\neq 1$.`, r`$\lim_{x\to 1}\left(-\dfrac{3}{x}\right)=-3$ : $g'(1)=-3$.`],
        check: { options: [r`$-3$`, r`$3$`, r`$-\dfrac{1}{3}$`, r`$0$`], correct: 0 },
      },
      {
        ask: r`$h$ est-elle dérivable en $0$ ?`,
        steps: [r`Le taux en $0$ vaut $\dfrac{|x|}{x}$ : $-1$ pour $x<0$ et $1$ pour $x>0$.`, r`Les limites à gauche et à droite sont différentes : $h$ n’est pas dérivable en $0$.`],
        check: { options: [r`Non : le taux tend vers $-1$ à gauche et $1$ à droite`, r`Oui : $h'(0)=0$`, r`Oui : $h'(0)=1$`, r`Non : $h$ n’est pas continue en $0$`], correct: 0 },
      },
    ],
  },

  [`${DV}_p02`]: {
    id: `${DV}_p02_devoir`,
    statement: r`On considère $f(x)=x^2-4x+1$, dont on admet que la dérivée est $f'(x)=2x-4$. On note $(T)$ la tangente à la courbe de $f$ au point d’abscisse $3$.`,
    questions: [
      {
        ask: r`Calcule $f(3)$ et $f'(3)$.`,
        steps: [r`$f(3)=9-12+1=-2$.`, r`$f'(3)=6-4=2$.`],
        check: { options: [r`$f(3)=-2$ et $f'(3)=2$`, r`$f(3)=2$ et $f'(3)=-2$`, r`$f(3)=-2$ et $f'(3)=6$`, r`$f(3)=4$ et $f'(3)=2$`], correct: 0 },
      },
      {
        ask: r`Écris une équation de $(T)$.`,
        steps: [r`$y=f'(3)(x-3)+f(3)=2(x-3)-2$.`, r`$y=2x-8$.`],
        check: { options: [r`$y=2x-8$`, r`$y=-2x+4$`, r`$y=2x-2$`, r`$y=-2x+8$`], correct: 0 },
      },
      {
        ask: r`Le point $E(5\,;2)$ appartient-il à $(T)$ ?`,
        steps: [r`Pour $x=5$ : $2\times 5-8=2$.`, r`Oui, $E$ appartient à $(T)$.`],
        check: { options: ['Oui', r`Non, car $2\times 5-8=0$`, r`Non, car $E$ n’est pas sur la courbe`, r`Oui, car $f(5)=2$`], correct: 0 },
      },
      {
        ask: r`En quel point la courbe a-t-elle une tangente horizontale ? Donne l’équation de cette tangente.`,
        steps: [r`Tangente horizontale : $f'(x)=0$, soit $2x-4=0$, donc $x=2$.`, r`$f(2)=4-8+1=-3$ : la tangente a pour équation $y=-3$.`],
        check: { options: [r`En $x=2$ ; $y=-3$`, r`En $x=0$ ; $y=1$`, r`En $x=2$ ; $y=0$`, r`En $x=4$ ; $y=1$`], correct: 0 },
      },
    ],
  },

  [`${DV}_p03`]: {
    id: `${DV}_p03_devoir`,
    statement: r`On considère $f(x)=|x-2|$, puis $g$ définie par $g(x)=x+1$ si $x<0$ et $g(x)=x^2+3$ si $x\geq 0$, et enfin $h(x)=x^3$ sur $\mathbb{R}$.`,
    questions: [
      {
        ask: r`$f$ est-elle continue en $2$ ?`,
        steps: [r`$\lim_{x\to 2}|x-2|=0=f(2)$.`, r`Oui, $f$ est continue en $2$.`],
        check: { options: ['Oui', r`Non, car $f(2)=0$`, r`Non, car $f$ a un angle en $2$`, r`On ne peut pas savoir`], correct: 0 },
      },
      {
        ask: r`$f$ est-elle dérivable en $2$ ?`,
        steps: [r`Le taux $\dfrac{|x-2|}{x-2}$ vaut $-1$ si $x<2$ et $1$ si $x>2$.`, r`Pas de limite commune : $f$ n’est pas dérivable en $2$, bien qu’elle soit continue.`],
        check: { options: [r`Non : le taux tend vers $-1$ et vers $1$`, r`Oui : $f'(2)=0$`, r`Oui, car elle est continue en $2$`, r`Oui : $f'(2)=1$`], correct: 0 },
      },
      {
        ask: r`$g$ est-elle dérivable en $0$ ?`,
        steps: [r`À gauche, $g(x)\to 1$ ; or $g(0)=3$ : $g$ n’est pas continue en $0$.`, r`Une fonction non continue en un point n’y est pas dérivable : non.`],
        check: { options: [r`Non, car $g$ n’est pas continue en $0$`, r`Oui, car $g$ est définie en $0$`, r`Oui : $g'(0)=1$`, r`Oui : $g'(0)=0$`], correct: 0 },
      },
      {
        ask: r`$h$ est dérivable en $5$. Que peut-on en déduire ?`,
        steps: [r`« Dérivable en $x_0$ » implique « continue en $x_0$ ».`, r`$h$ est continue en $5$.`],
        check: { options: [r`$h$ est continue en $5$`, r`$h$ n’est pas continue en $5$`, r`$h'(5)=0$`, r`Rien`], correct: 0 },
      },
    ],
  },

  [`${DV}_p04`]: {
    id: `${DV}_p04_devoir`,
    statement: r`Calcule les dérivées suivantes avec les formules des fonctions de référence : $x\mapsto x^6$, $x\mapsto 7x-2$, $x\mapsto\dfrac{1}{x^3}$, $x\mapsto\sqrt{x}$ et $x\mapsto\sin x$.`,
    questions: [
      {
        ask: r`Donne la dérivée de $x\mapsto x^6$ et celle de $x\mapsto 7x-2$.`,
        steps: [r`$(x^n)'=nx^{n-1}$ : $(x^6)'=6x^5$.`, r`$(ax+b)'=a$ : $(7x-2)'=7$.`],
        check: { options: [r`$6x^5$ et $7$`, r`$6x^6$ et $7x$`, r`$5x^6$ et $7$`, r`$6x^5$ et $-2$`], correct: 0 },
      },
      {
        ask: r`Donne la dérivée de $x\mapsto\dfrac{1}{x^3}$ sur $\mathbb{R}^*$.`,
        steps: [r`$\left(\dfrac{1}{x^n}\right)'=-\dfrac{n}{x^{n+1}}$ avec $n=3$.`, r`$-\dfrac{3}{x^4}$.`],
        check: { options: [r`$-\dfrac{3}{x^4}$`, r`$\dfrac{3}{x^2}$`, r`$-\dfrac{1}{3x^2}$`, r`$-\dfrac{3}{x^2}$`], correct: 0 },
      },
      {
        ask: r`Où la racine carrée est-elle dérivable ? Calcule sa dérivée en $4$.`,
        steps: [r`Sur $]0\,;+\infty[$, de dérivée $\dfrac{1}{2\sqrt{x}}$.`, r`En $4$ : $\dfrac{1}{2\times 2}=\dfrac{1}{4}$.`],
        check: { options: [r`Sur $]0\,;+\infty[$ ; $\dfrac{1}{4}$`, r`Sur $[0\,;+\infty[$ ; $\dfrac{1}{4}$`, r`Sur $]0\,;+\infty[$ ; $2$`, r`Sur $\mathbb{R}$ ; $\dfrac{1}{2}$`], correct: 0 },
      },
      {
        ask: r`Calcule le nombre dérivé de la fonction sinus en $\dfrac{\pi}{3}$.`,
        steps: [r`$\sin'=\cos$.`, r`$\cos\dfrac{\pi}{3}=\dfrac{1}{2}$.`],
        check: { options: [r`$\dfrac{1}{2}$`, r`$\dfrac{\sqrt3}{2}$`, r`$-\dfrac{\sqrt3}{2}$`, r`$-\dfrac{1}{2}$`], correct: 0 },
      },
    ],
  },

  [`${DV}_p05`]: {
    id: `${DV}_p05_devoir`,
    statement: r`Calcule les dérivées de : $f(x)=2x^3-5x+\dfrac{1}{x}$ sur $\mathbb{R}^*$ ; $g(x)=\dfrac{x+1}{x-2}$ sur $\mathbb{R}\setminus\{2\}$ ; $u(x)=x\sin x$ sur $\mathbb{R}$ ; $h(x)=\sqrt{4x-1}$ sur $\left]\dfrac{1}{4}\,;+\infty\right[$.`,
    questions: [
      {
        ask: r`Calcule $f'(x)$.`,
        steps: [r`On dérive terme à terme : $(2x^3)'=6x^2$, $(-5x)'=-5$, $\left(\dfrac{1}{x}\right)'=-\dfrac{1}{x^2}$.`, r`$f'(x)=6x^2-5-\dfrac{1}{x^2}$.`],
        check: { options: [r`$6x^2-5-\dfrac{1}{x^2}$`, r`$6x^2-5+\dfrac{1}{x^2}$`, r`$6x^3-5x-\dfrac{1}{x^2}$`, r`$2x^2-5-\dfrac{1}{x}$`], correct: 0 },
      },
      {
        ask: r`Calcule $g'(x)$.`,
        steps: [r`$\left(\dfrac{u}{v}\right)'=\dfrac{u'v-uv'}{v^2}$ : $\dfrac{1\times(x-2)-(x+1)\times 1}{(x-2)^2}$.`, r`$g'(x)=\dfrac{-3}{(x-2)^2}$.`],
        check: { options: [r`$\dfrac{-3}{(x-2)^2}$`, r`$\dfrac{3}{(x-2)^2}$`, r`$\dfrac{2x-1}{(x-2)^2}$`, r`$1$`], correct: 0 },
      },
      {
        ask: r`Calcule $u'(x)$.`,
        steps: [r`$(vw)'=v'w+vw'$ avec $v(x)=x$ et $w(x)=\sin x$.`, r`$u'(x)=\sin x+x\cos x$.`],
        check: { options: [r`$\sin x+x\cos x$`, r`$\cos x$`, r`$x\cos x$`, r`$\sin x-x\cos x$`], correct: 0 },
      },
      {
        ask: r`Calcule $h'(x)$.`,
        steps: [r`$\left(\sqrt{ax+b}\right)'=\dfrac{a}{2\sqrt{ax+b}}$ avec $a=4$.`, r`$h'(x)=\dfrac{4}{2\sqrt{4x-1}}=\dfrac{2}{\sqrt{4x-1}}$.`],
        check: { options: [r`$\dfrac{2}{\sqrt{4x-1}}$`, r`$\dfrac{1}{2\sqrt{4x-1}}$`, r`$\dfrac{4}{\sqrt{4x-1}}$`, r`$2\sqrt{4x-1}$`], correct: 0 },
      },
    ],
  },

  [`${DV}_p06`]: {
    id: `${DV}_p06_devoir`,
    statement: r`On considère $f(x)=x^3-6x^2+9x$ et $g(x)=x^3+x$, définies sur $\mathbb{R}$.`,
    questions: [
      {
        ask: r`Calcule et factorise $f'(x)$.`,
        steps: [r`$f'(x)=3x^2-12x+9=3(x^2-4x+3)$.`, r`$x^2-4x+3$ a pour racines $1$ et $3$ : $f'(x)=3(x-1)(x-3)$.`],
        check: { options: [r`$3(x-1)(x-3)$`, r`$3(x+1)(x+3)$`, r`$(x-1)(x-3)$`, r`$3x(x-4)$`], correct: 0 },
      },
      {
        ask: r`Étudie le signe de $f'(x)$.`,
        steps: [r`Trinôme de coefficient $3>0$ : négatif entre ses racines.`, r`$f'(x)<0$ sur $]1\,;3[$ et $f'(x)>0$ sur $]-\infty\,;1[\cup]3\,;+\infty[$.`],
        check: { options: [r`Négatif sur $]1\,;3[$, positif ailleurs (sauf en $1$ et $3$)`, r`Positif sur $]1\,;3[$, négatif ailleurs`, r`Toujours positif`, r`Négatif sur $]-\infty\,;1[$`], correct: 0 },
      },
      {
        ask: r`Donne le sens de variation de $f$.`,
        steps: [r`$f$ est croissante quand $f'\geq 0$, décroissante quand $f'\leq 0$.`, r`$f$ croissante sur $]-\infty\,;1]$, décroissante sur $[1\,;3]$, croissante sur $[3\,;+\infty[$.`],
        check: { options: [r`Croissante, décroissante sur $[1\,;3]$, puis croissante`, r`Décroissante, croissante sur $[1\,;3]$, puis décroissante`, r`Croissante sur $\mathbb{R}$`, r`Décroissante sur $\mathbb{R}$`], correct: 0 },
      },
      {
        ask: r`Étudie le sens de variation de $g$.`,
        steps: [r`$g'(x)=3x^2+1>0$ pour tout réel $x$.`, r`$g$ est strictement croissante sur $\mathbb{R}$.`],
        check: { options: [r`Strictement croissante sur $\mathbb{R}$`, r`Strictement décroissante sur $\mathbb{R}$`, r`Décroissante puis croissante`, r`Constante`], correct: 0 },
      },
    ],
  },

  [`${DV}_p07`]: {
    id: `${DV}_p07_devoir`,
    statement: r`On reprend $f(x)=x^3-6x^2+9x$, avec $f'(x)=3(x-1)(x-3)$. Par ailleurs, un enclos rectangulaire a un périmètre de $20$ m ; on note $x$ la longueur d’un côté (en m), avec $0<x<10$.`,
    questions: [
      {
        ask: r`Quel extremum relatif $f$ admet-elle en $1$ ?`,
        steps: [r`$f'$ s’annule en $1$ en passant du signe plus au signe moins : maximum relatif.`, r`$f(1)=1-6+9=4$.`],
        check: { options: [r`Un maximum relatif égal à $4$`, r`Un minimum relatif égal à $4$`, r`Un maximum relatif égal à $1$`, r`Aucun extremum`], correct: 0 },
      },
      {
        ask: r`Quel extremum relatif $f$ admet-elle en $3$ ?`,
        steps: [r`$f'$ s’annule en $3$ en passant du moins au plus : minimum relatif.`, r`$f(3)=27-54+27=0$.`],
        check: { options: [r`Un minimum relatif égal à $0$`, r`Un maximum relatif égal à $0$`, r`Un minimum relatif égal à $3$`, r`Un minimum relatif égal à $4$`], correct: 0 },
      },
      {
        ask: r`Exprime l’aire $A(x)$ de l’enclos, puis calcule $A'(x)$.`,
        steps: [r`L’autre côté mesure $\dfrac{20-2x}{2}=10-x$, donc $A(x)=x(10-x)=10x-x^2$.`, r`$A'(x)=10-2x$.`],
        check: { options: [r`$A(x)=x(10-x)$ ; $A'(x)=10-2x$`, r`$A(x)=x(20-x)$ ; $A'(x)=20-2x$`, r`$A(x)=2x+20$ ; $A'(x)=2$`, r`$A(x)=x(10-x)$ ; $A'(x)=10-x$`], correct: 0 },
      },
      {
        ask: r`Pour quelle valeur de $x$ l’aire est-elle maximale ? Quelle est cette aire ?`,
        steps: [r`$A'(x)=0$ pour $x=5$ ; $A'$ passe du plus au moins : maximum.`, r`$A(5)=5\times 5=25$ m² : l’enclos est un carré.`],
        check: { options: [r`$x=5$ ; $25$ m²`, r`$x=10$ ; $0$ m²`, r`$x=5$ ; $50$ m²`, r`$x=4$ ; $24$ m²`], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 1re C — Leçon 10 : Probabilité
  // ===========================================================================
  [`${PR}_p01`]: {
    id: `${PR}_p01_devoir`,
    statement: r`On réalise trois expériences : 1) tirer une boule d’un sac contenant une boule rouge (R), une verte (V) et une bleue (B) ; 2) lancer une pièce (P ou F) puis un dé tétraédrique numéroté de $1$ à $4$ ; 3) lancer trois fois une pièce.`,
    questions: [
      {
        ask: r`Écris l’univers de l’expérience 1.`,
        steps: [r`Chaque couleur est un résultat possible.`, r`$U=\{R\,;V\,;B\}$.`],
        check: { options: [r`$\{R\,;V\,;B\}$`, r`$\{R\}$`, r`$\{1\,;2\,;3\}$`, r`$\{(R,V)\,;(V,B)\}$`], correct: 0 },
      },
      {
        ask: r`Combien d’éventualités compte l’expérience 2 ? Donne un exemple.`,
        steps: [r`Une éventualité est un couple (pièce ; dé) : $2\times 4=8$ éventualités.`, r`Par exemple $(P\,;3)$.`],
        check: { options: [r`$8$ ; par exemple $(P\,;3)$`, r`$6$ ; par exemple $(P\,;3)$`, r`$8$ ; par exemple $(3\,;5)$`, r`$4$ ; par exemple $P$`], correct: 0 },
      },
      {
        ask: r`Combien d’éventualités compte l’expérience 3 ?`,
        steps: [r`Chaque éventualité est un triplet de $\{P\,;F\}$.`, r`$2^3=8$ éventualités.`],
        check: { options: [r`$8$`, r`$6$`, r`$3$`, r`$9$`], correct: 0 },
      },
      {
        ask: r`Au lancer d’un dé à six faces, « obtenir un nombre pair » est-il une éventualité ?`,
        steps: [r`Une éventualité est un seul résultat possible.`, r`Non : c’est un ensemble de trois éventualités, $\{2\,;4\,;6\}$ (un événement).`],
        check: { options: ['Non, c’est un événement de 3 éventualités', 'Oui, c’est une éventualité', 'Non, c’est l’univers', 'Oui, c’est un événement impossible'], correct: 0 },
      },
    ],
  },

  [`${PR}_p02`]: {
    id: `${PR}_p02_devoir`,
    statement: r`On lance un dé équilibré à huit faces numérotées de $1$ à $8$. On considère : $A$ « obtenir $9$ » ; $B$ « obtenir un nombre inférieur ou égal à $8$ » ; $C$ « obtenir $5$ » ; $D$ « obtenir un multiple de $3$ ».`,
    questions: [
      {
        ask: r`Quel est le type de l’événement $A$ ?`,
        steps: [r`Aucune face ne porte $9$ : $A=\varnothing$.`, r`$A$ est l’événement impossible.`],
        check: { options: ['Impossible', 'Certain', 'Élémentaire', 'Contraire de B'], correct: 0 },
      },
      {
        ask: r`Quel est le type de l’événement $B$ ?`,
        steps: [r`Toutes les faces vérifient « $\leq 8$ » : $B=U$.`, r`$B$ est l’événement certain.`],
        check: { options: ['Certain', 'Impossible', 'Élémentaire', 'Incompatible avec U'], correct: 0 },
      },
      {
        ask: r`Quel est le type de l’événement $C$ ?`,
        steps: [r`$C=\{5\}$ contient une seule éventualité.`, r`$C$ est un événement élémentaire.`],
        check: { options: ['Élémentaire', 'Certain', 'Impossible', 'Contraire'], correct: 0 },
      },
      {
        ask: r`Écris $D$ en extension. L’éventualité $4$ réalise-t-elle $D$ ?`,
        steps: [r`Multiples de $3$ entre $1$ et $8$ : $D=\{3\,;6\}$.`, r`$4\notin D$ : non, $4$ ne réalise pas $D$.`],
        check: { options: [r`$\{3\,;6\}$ ; non`, r`$\{3\,;6\,;9\}$ ; non`, r`$\{3\,;6\}$ ; oui`, r`$\{0\,;3\,;6\}$ ; non`], correct: 0 },
      },
    ],
  },

  [`${PR}_p03`]: {
    id: `${PR}_p03_devoir`,
    statement: r`On lance un dé à six faces. On considère $A$ « obtenir un nombre pair », $B$ « obtenir un nombre supérieur ou égal à $4$ » et $C$ « obtenir $1$ ».`,
    questions: [
      {
        ask: r`Écris $A$ et $B$ en extension, puis $A\cap B$.`,
        steps: [r`$A=\{2\,;4\,;6\}$ et $B=\{4\,;5\,;6\}$.`, r`$A\cap B=\{4\,;6\}$.`],
        check: { options: [r`$\{4\,;6\}$`, r`$\{2\,;4\,;5\,;6\}$`, r`$\{6\}$`, r`$\{2\,;5\}$`], correct: 0 },
      },
      {
        ask: r`Détermine $A\cup B$.`,
        steps: [r`On réunit les éléments de $A$ et de $B$, sans répétition.`, r`$A\cup B=\{2\,;4\,;5\,;6\}$.`],
        check: { options: [r`$\{2\,;4\,;5\,;6\}$`, r`$\{4\,;6\}$`, r`$\{2\,;4\,;4\,;5\,;6\,;6\}$`, r`$\{1\,;3\}$`], correct: 0 },
      },
      {
        ask: r`Détermine $\overline{A}$.`,
        steps: [r`Ce sont les éventualités qui ne réalisent pas $A$.`, r`$\overline{A}=\{1\,;3\,;5\}$ (« obtenir un nombre impair »).`],
        check: { options: [r`$\{1\,;3\,;5\}$`, r`$\{2\,;4\,;6\}$`, r`$\{1\,;2\,;3\}$`, r`$\varnothing$`], correct: 0 },
      },
      {
        ask: r`$A$ et $C$ sont-ils incompatibles ?`,
        steps: [r`$A\cap C=\{2\,;4\,;6\}\cap\{1\}=\varnothing$.`, r`Oui, ils sont incompatibles.`],
        check: { options: [r`Oui, car $A\cap C=\varnothing$`, r`Non, car $A\cup C\neq U$`, r`Non, car $C$ est élémentaire`, r`Oui, car $A\cup C=U$`], correct: 0 },
      },
    ],
  },

  [`${PR}_p04`]: {
    id: `${PR}_p04_devoir`,
    statement: r`Un dé truqué donne les probabilités suivantes : $P(1)=0{,}1$ ; $P(2)=0{,}2$ ; $P(3)=0{,}1$ ; $P(4)=0{,}2$ ; $P(5)=0{,}15$ ; $P(6)=p$. On note $A$ « obtenir un nombre pair » et $B$ « obtenir $5$ ou $6$ ».`,
    questions: [
      {
        ask: r`Calcule $p$.`,
        steps: [r`La somme des probabilités vaut $1$ : $0{,}1+0{,}2+0{,}1+0{,}2+0{,}15+p=1$.`, r`$0{,}75+p=1$, donc $p=0{,}25$.`],
        check: { options: [r`$0{,}25$`, r`$0{,}15$`, r`$0{,}75$`, r`$0{,}2$`], correct: 0 },
      },
      {
        ask: r`Calcule $P(A)$.`,
        steps: [r`$P(A)=P(2)+P(4)+P(6)$.`, r`$=0{,}2+0{,}2+0{,}25=0{,}65$.`],
        check: { options: [r`$0{,}65$`, r`$0{,}5$`, r`$0{,}35$`, r`$0{,}6$`], correct: 0 },
      },
      {
        ask: r`Calcule $P(\overline{A})$.`,
        steps: [r`$P(\overline{A})=1-P(A)$.`, r`$=1-0{,}65=0{,}35$.`],
        check: { options: [r`$0{,}35$`, r`$0{,}65$`, r`$0{,}5$`, r`$0{,}45$`], correct: 0 },
      },
      {
        ask: r`Calcule $P(A\cup B)$.`,
        steps: [r`$P(B)=0{,}15+0{,}25=0{,}4$ et $A\cap B=\{6\}$, donc $P(A\cap B)=0{,}25$.`, r`$P(A\cup B)=0{,}65+0{,}4-0{,}25=0{,}8$.`],
        check: { options: [r`$0{,}8$`, r`$1{,}05$`, r`$0{,}55$`, r`$0{,}9$`], correct: 0 },
      },
    ],
  },

  [`${PR}_p05`]: {
    id: `${PR}_p05_devoir`,
    statement: r`1) Un sachet contient $20$ jetons indiscernables au toucher, numérotés de $1$ à $20$ ; on en tire un. 2) On lance un dé tétraédrique équilibré (faces $1$ à $4$). 3) Un dé à six faces est truqué : la face $6$ a la probabilité $\dfrac{1}{3}$ et les cinq autres faces ont la même probabilité.`,
    questions: [
      {
        ask: r`L’expérience 1 est-elle en situation d’équiprobabilité ? Quelle est la probabilité de chaque jeton ?`,
        steps: [r`« Indiscernables au toucher » : tous les jetons ont la même chance.`, r`$\mathrm{Card}(U)=20$ : chaque jeton a la probabilité $\dfrac{1}{20}$.`],
        check: { options: [r`Oui ; $\dfrac{1}{20}$`, r`Non ; $\dfrac{1}{20}$`, r`Oui ; $\dfrac{1}{2}$`, r`Oui ; $20$`], correct: 0 },
      },
      {
        ask: r`Quelle est la probabilité de chaque face du dé tétraédrique ?`,
        steps: [r`Dé équilibré : équiprobabilité sur $4$ faces.`, r`Chaque face a la probabilité $\dfrac{1}{4}$.`],
        check: { options: [r`$\dfrac{1}{4}$`, r`$\dfrac{1}{6}$`, r`$\dfrac{1}{3}$`, r`$4$`], correct: 0 },
      },
      {
        ask: r`Dans l’expérience 3, quelle est la probabilité de la face $1$ ? Y a-t-il équiprobabilité ?`,
        steps: [r`Les cinq autres faces se partagent $1-\dfrac{1}{3}=\dfrac{2}{3}$ : chacune a $\dfrac{2}{3}\div 5=\dfrac{2}{15}$.`, r`$\dfrac{2}{15}\neq\dfrac{1}{3}$ : pas d’équiprobabilité.`],
        check: { options: [r`$\dfrac{2}{15}$ ; non`, r`$\dfrac{1}{6}$ ; oui`, r`$\dfrac{2}{3}$ ; non`, r`$\dfrac{1}{5}$ ; non`], correct: 0 },
      },
      {
        ask: r`Dans l’expérience 3, calcule la probabilité d’obtenir un nombre pair.`,
        steps: [r`$P(2)+P(4)+P(6)=\dfrac{2}{15}+\dfrac{2}{15}+\dfrac{5}{15}$.`, r`$=\dfrac{9}{15}=\dfrac{3}{5}$.`],
        check: { options: [r`$\dfrac{3}{5}$`, r`$\dfrac{1}{2}$`, r`$\dfrac{4}{15}$`, r`$\dfrac{7}{15}$`], correct: 0 },
      },
    ],
  },

  [`${PR}_p06`]: {
    id: `${PR}_p06_devoir`,
    statement: r`Une urne contient $10$ boules indiscernables au toucher : $5$ rouges, $3$ vertes et $2$ blanches. Par ailleurs, deux événements $A$ et $B$ d’une autre expérience vérifient $P(A)=0{,}4$, $P(B)=0{,}35$ et $P(A\cap B)=0{,}1$.`,
    questions: [
      {
        ask: r`On tire une boule. Quelle est la probabilité qu’elle soit rouge ?`,
        steps: [r`Équiprobabilité : $P=\dfrac{\text{cas favorables}}{\text{cas possibles}}=\dfrac{5}{10}$.`, r`$P=\dfrac{1}{2}$.`],
        check: { options: [r`$\dfrac{1}{2}$`, r`$\dfrac{1}{5}$`, r`$\dfrac{5}{3}$`, r`$\dfrac{1}{3}$`], correct: 0 },
      },
      {
        ask: r`On tire une boule. Quelle est la probabilité qu’elle ne soit pas blanche ?`,
        steps: [r`$P(\text{blanche})=\dfrac{2}{10}=\dfrac{1}{5}$.`, r`$P(\text{non blanche})=1-\dfrac{1}{5}=\dfrac{4}{5}$.`],
        check: { options: [r`$\dfrac{4}{5}$`, r`$\dfrac{1}{5}$`, r`$\dfrac{3}{5}$`, r`$\dfrac{1}{2}$`], correct: 0 },
      },
      {
        ask: r`On tire simultanément $2$ boules. Quelle est la probabilité d’obtenir $2$ boules rouges ?`,
        steps: [r`Cas possibles : $C_{10}^2=45$ ; cas favorables : $C_5^2=10$.`, r`$P=\dfrac{10}{45}=\dfrac{2}{9}$.`],
        check: { options: [r`$\dfrac{2}{9}$`, r`$\dfrac{1}{4}$`, r`$\dfrac{1}{2}$`, r`$\dfrac{1}{9}$`], correct: 0 },
      },
      {
        ask: r`Calcule $P(A\cup B)$.`,
        steps: [r`$P(A\cup B)=P(A)+P(B)-P(A\cap B)$.`, r`$=0{,}4+0{,}35-0{,}1=0{,}65$.`],
        check: { options: [r`$0{,}65$`, r`$0{,}75$`, r`$0{,}85$`, r`$0{,}14$`], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 1re C — Leçon 11 : Étude et représentation graphique d’une fonction
  // ===========================================================================
  [`${ET}_p01`]: {
    id: `${ET}_p01_devoir`,
    statement: r`On considère $f(x)=\dfrac{x^2-1}{x^2+4}$, définie sur $\mathbb{R}$, et $g(x)=\dfrac{x^2}{x-2}$, définie sur $\mathbb{R}\setminus\{2\}$.`,
    questions: [
      {
        ask: r`Étudie la parité de $f$.`,
        steps: [r`$D_f=\mathbb{R}$ : pour tout $x$, $-x\in D_f$.`, r`$f(-x)=\dfrac{(-x)^2-1}{(-x)^2+4}=\dfrac{x^2-1}{x^2+4}=f(x)$ : $f$ est paire.`],
        check: { options: [r`$f$ est paire`, r`$f$ est impaire`, r`$f$ n’est ni paire ni impaire`, r`$f$ est paire et impaire`], correct: 0 },
      },
      {
        ask: r`Calcule $f(3)$, puis déduis-en $f(-3)$ sans nouveau calcul.`,
        steps: [r`$f(3)=\dfrac{9-1}{9+4}=\dfrac{8}{13}$.`, r`$f$ est paire, donc $f(-3)=f(3)=\dfrac{8}{13}$.`],
        check: { options: [r`$\dfrac{8}{13}$`, r`$-\dfrac{8}{13}$`, r`$\dfrac{10}{13}$`, r`$\dfrac{8}{5}$`], correct: 0 },
      },
      {
        ask: r`La fonction $g$ peut-elle être paire ou impaire ?`,
        steps: [r`$-2\in D_g$, mais son opposé $2$ n’appartient pas à $D_g$.`, r`$D_g$ n’est pas symétrique par rapport à $0$ : $g$ n’est ni paire ni impaire.`],
        check: { options: [r`Non : $D_g$ n’est pas symétrique par rapport à $0$`, r`Oui, elle est paire car $x^2$ est paire`, r`Oui, elle est impaire`, r`On ne peut pas savoir`], correct: 0 },
      },
      {
        ask: r`Sur quel intervalle suffit-il d’étudier $f$, et comment compléter sa courbe ?`,
        steps: [r`$f$ est paire : on l’étudie sur $[0 ; +\infty[$.`, r`On complète par la symétrie par rapport à l’axe des ordonnées $(OJ)$.`],
        check: { options: [r`Sur $[0 ; +\infty[$, puis symétrie par rapport à $(OJ)$`, r`Sur $[0 ; +\infty[$, puis symétrie par rapport à $O$`, r`Sur $]-\infty ; 0]$, puis translation`, r`Sur $\mathbb{R}$ tout entier obligatoirement`], correct: 0 },
      },
    ],
  },

  [`${ET}_p02`]: {
    id: `${ET}_p02_devoir`,
    statement: r`On considère $f(x)=\dfrac{x^3}{x^2+2}$ et $g(x)=x^3+1$, toutes deux définies sur $\mathbb{R}$.`,
    questions: [
      {
        ask: r`Calcule $f(-x)$ et conclus sur la parité de $f$.`,
        steps: [r`$f(-x)=\dfrac{(-x)^3}{(-x)^2+2}=\dfrac{-x^3}{x^2+2}$.`, r`$f(-x)=-f(x)$ et $D_f=\mathbb{R}$ est symétrique : $f$ est impaire.`],
        check: { options: [r`$f$ est impaire`, r`$f$ est paire`, r`$f$ n’est ni paire ni impaire`, r`$f$ est périodique`], correct: 0 },
      },
      {
        ask: r`Calcule $f(1)$, puis déduis-en $f(-1)$.`,
        steps: [r`$f(1)=\dfrac{1}{1+2}=\dfrac{1}{3}$.`, r`$f$ est impaire : $f(-1)=-f(1)=-\dfrac{1}{3}$.`],
        check: { options: [r`$-\dfrac{1}{3}$`, r`$\dfrac{1}{3}$`, r`$-1$`, r`$-\dfrac{1}{2}$`], correct: 0 },
      },
      {
        ask: r`Étudie la parité de $g$.`,
        steps: [r`$g(-x)=-x^3+1$, tandis que $-g(x)=-x^3-1$.`, r`$g(-x)\neq g(x)$ et $g(-x)\neq -g(x)$ (par exemple en $x=1$) : $g$ n’est ni paire ni impaire.`],
        check: { options: [r`$g$ n’est ni paire ni impaire`, r`$g$ est impaire car $x^3$ l’est`, r`$g$ est paire`, r`$g$ est paire et impaire`], correct: 0 },
      },
      {
        ask: r`Quel élément de symétrie possède la courbe de $f$ dans un repère ?`,
        steps: [r`Une fonction impaire a une courbe symétrique par rapport à l’origine.`, r`Le point $O$ est centre de symétrie de la courbe de $f$.`],
        check: { options: [r`Le point $O$, centre de symétrie`, r`L’axe $(OJ)$`, r`La droite $y=x$`, r`Aucun`], correct: 0 },
      },
    ],
  },

  [`${ET}_p03`]: {
    id: `${ET}_p03_devoir`,
    statement: r`On considère $f(x)=x^2-6x+1$, définie sur $\mathbb{R}$, et $g(x)=\dfrac{2x+1}{x-1}$, définie sur $\mathbb{R}\setminus\{1\}$. On admet que $g(x)=2+\dfrac{3}{x-1}$.`,
    questions: [
      {
        ask: r`Quel est le symétrique de $x$ par rapport à $3$ ?`,
        steps: [r`Le symétrique de $x$ par rapport à $a$ est $2a-x$.`, r`Avec $a=3$ : $6-x$.`],
        check: { options: [r`$6-x$`, r`$3-x$`, r`$x-6$`, r`$-3x$`], correct: 0 },
      },
      {
        ask: r`Montre que la droite d’équation $x=3$ est un axe de symétrie de la courbe de $f$.`,
        steps: [r`$6-x\in\mathbb{R}$ et $f(6-x)=(6-x)^2-6(6-x)+1=36-12x+x^2-36+6x+1$.`, r`$f(6-x)=x^2-6x+1=f(x)$ : la droite $x=3$ est un axe de symétrie.`],
        check: { options: [r`$f(6-x)=f(x)$`, r`$f(6-x)=-f(x)$`, r`$f(6-x)+f(x)=6$`, r`$f(6-x)=f(x)+6$`], correct: 0 },
      },
      {
        ask: r`Calcule $g(2-x)+g(x)$ pour $x\neq 1$.`,
        steps: [r`$2-x\neq 1$ et $g(2-x)=2+\dfrac{3}{1-x}=2-\dfrac{3}{x-1}$.`, r`$g(2-x)+g(x)=2-\dfrac{3}{x-1}+2+\dfrac{3}{x-1}=4$.`],
        check: { options: [r`$4$`, r`$2$`, r`$0$`, r`$\dfrac{6}{x-1}$`], correct: 0 },
      },
      {
        ask: r`Déduis-en un centre de symétrie de la courbe de $g$.`,
        steps: [r`Le critère est $g(2a-x)+g(x)=2b$, ici avec $a=1$ et $2b=4$.`, r`Donc $b=2$ : le point $A(1 ; 2)$ est centre de symétrie.`],
        check: { options: [r`$A(1 ; 2)$`, r`$A(1 ; 4)$`, r`$A(2 ; 1)$`, r`$A(0 ; 2)$`], correct: 0 },
      },
    ],
  },

  [`${ET}_p04`]: {
    id: `${ET}_p04_devoir`,
    statement: r`On considère les fonctions définies sur $\mathbb{R}$ par $f(x)=\cos(3x)$ et $g(x)=\sin\!\left(\dfrac{x}{2}\right)$. On rappelle que $\cos$ et $\sin$ sont périodiques de période $2\pi$.`,
    questions: [
      {
        ask: r`Montre que $f$ est périodique de période $\dfrac{2\pi}{3}$.`,
        steps: [r`$x\pm\dfrac{2\pi}{3}\in\mathbb{R}$ et $f\!\left(x+\dfrac{2\pi}{3}\right)=\cos(3x+2\pi)$.`, r`$=\cos(3x)=f(x)$ : $f$ est $\dfrac{2\pi}{3}$-périodique.`],
        check: { options: [r`$f\!\left(x+\dfrac{2\pi}{3}\right)=\cos(3x+2\pi)=f(x)$`, r`$f\!\left(x+\dfrac{2\pi}{3}\right)=\cos(3x)+2\pi$`, r`$f\!\left(x+\dfrac{2\pi}{3}\right)=-f(x)$`, r`$f\!\left(x+\dfrac{2\pi}{3}\right)=\cos\!\left(3x+\dfrac{2\pi}{3}\right)$`], correct: 0 },
      },
      {
        ask: r`Quelle est la période de $g$ ?`,
        steps: [r`$g(x+T)=\sin\!\left(\dfrac{x}{2}+\dfrac{T}{2}\right)$ : il faut $\dfrac{T}{2}=2\pi$.`, r`Donc $T=4\pi$.`],
        check: { options: [r`$4\pi$`, r`$\pi$`, r`$2\pi$`, r`$\dfrac{\pi}{2}$`], correct: 0 },
      },
      {
        ask: r`Sans calcul, que vaut $f(x+2\pi)$ ?`,
        steps: [r`$2\pi=3\times\dfrac{2\pi}{3}$ : c’est un multiple entier de la période.`, r`Donc $f(x+2\pi)=f(x)$.`],
        check: { options: [r`$f(x)$`, r`$f(x)+2\pi$`, r`$-f(x)$`, r`$3f(x)$`], correct: 0 },
      },
      {
        ask: r`Sur quel intervalle suffit-il d’étudier $f$ ?`,
        steps: [r`On étudie $f$ sur un intervalle de longueur une période, par exemple $\left[0 ; \dfrac{2\pi}{3}\right[$.`, r`On complète la courbe par translations horizontales de $\pm\dfrac{2\pi}{3}$.`],
        check: { options: [r`$\left[0 ; \dfrac{2\pi}{3}\right[$`, r`$[0 ; 2\pi[$ obligatoirement`, r`$[0 ; 3[$`, r`$\left[0 ; \dfrac{\pi}{3}\right[$`], correct: 0 },
      },
    ],
  },

  [`${ET}_p05`]: {
    id: `${ET}_p05_devoir`,
    statement: r`On considère $f(x)=\dfrac{x^2+x+1}{x+2}$, définie sur $\mathbb{R}\setminus\{-2\}$, et sa courbe $(C_f)$.`,
    questions: [
      {
        ask: r`Écris $f(x)$ sous la forme $ax+b+\dfrac{c}{x+2}$.`,
        steps: [r`Division : $x^2+x+1=(x+2)(x-1)+3$, car $(x+2)(x-1)=x^2+x-2$.`, r`Donc $f(x)=x-1+\dfrac{3}{x+2}$.`],
        check: { options: [r`$x-1+\dfrac{3}{x+2}$`, r`$x+1+\dfrac{3}{x+2}$`, r`$x-1-\dfrac{1}{x+2}$`, r`$x+3+\dfrac{7}{x+2}$`], correct: 0 },
      },
      {
        ask: r`Montre que la droite $(\Delta)$ d’équation $y=x-1$ est asymptote à $(C_f)$ en $+\infty$ et en $-\infty$.`,
        steps: [r`$f(x)-(x-1)=\dfrac{3}{x+2}$.`, r`$\lim\limits_{x\to\pm\infty}\dfrac{3}{x+2}=0$ : $(\Delta)$ est asymptote oblique aux deux infinis.`],
        check: { options: [r`Car $f(x)-(x-1)=\dfrac{3}{x+2}$ tend vers $0$`, r`Car $f(x)$ tend vers $+\infty$`, r`Car $f(-2)$ n’existe pas`, r`Car le coefficient de $x$ vaut $1$`], correct: 0 },
      },
      {
        ask: r`Étudie la position de $(C_f)$ par rapport à $(\Delta)$ sur $]-2 ; +\infty[$, puis sur $]-\infty ; -2[$.`,
        steps: [r`Le signe de $f(x)-(x-1)=\dfrac{3}{x+2}$ est celui de $x+2$.`, r`Sur $]-2 ; +\infty[$ : positif, courbe au-dessus ; sur $]-\infty ; -2[$ : négatif, courbe en dessous.`],
        check: { options: [r`Au-dessus puis en dessous`, r`En dessous puis au-dessus`, r`Toujours au-dessus`, r`Toujours en dessous`], correct: 0 },
      },
      {
        ask: r`$(C_f)$ admet-elle une autre asymptote ? Laquelle ?`,
        steps: [r`En $-2$, $\dfrac{3}{x+2}$ tend vers l’infini alors que $x-1$ tend vers $-3$.`, r`La droite d’équation $x=-2$ est asymptote verticale.`],
        check: { options: [r`La droite $x=-2$`, r`La droite $y=-2$`, r`La droite $y=1$`, r`Aucune autre`], correct: 0 },
      },
    ],
  },

  [`${ET}_p06`]: {
    id: `${ET}_p06_devoir`,
    statement: r`Partie A : on étudie $f(x)=\dfrac{3x+2}{x-1}$ sur $\mathbb{R}\setminus\{1\}$ ; on admet que $f(x)=3+\dfrac{5}{x-1}$. Partie B : le coût de production de $x$ objets est $C(x)=x+\dfrac{400}{x}$, en milliers de francs, pour $x$ dans $[5 ; 50]$.`,
    questions: [
      {
        ask: r`Partie A : calcule les limites de $f$ en $\pm\infty$ et donne l’asymptote horizontale.`,
        steps: [r`$\dfrac{5}{x-1}$ tend vers $0$ en $\pm\infty$, donc $f(x)$ tend vers $3$.`, r`La droite d’équation $y=3$ est asymptote horizontale aux deux infinis.`],
        check: { options: [r`$3$ ; $y=3$`, r`$2$ ; $y=2$`, r`$-2$ ; $y=-2$`, r`$+\infty$ ; aucune`], correct: 0 },
      },
      {
        ask: r`Partie A : calcule $f^\prime(x)$ et donne le sens de variation de $f$.`,
        steps: [r`$f^\prime(x)=\dfrac{3(x-1)-(3x+2)}{(x-1)^2}=\dfrac{-5}{(x-1)^2}$.`, r`$f^\prime(x)<0$ : $f$ est décroissante sur $]-\infty ; 1[$ et sur $]1 ; +\infty[$.`],
        check: { options: [r`$\dfrac{-5}{(x-1)^2}$ ; décroissante sur chaque intervalle`, r`$\dfrac{5}{(x-1)^2}$ ; croissante sur chaque intervalle`, r`$\dfrac{-1}{(x-1)^2}$ ; décroissante`, r`$3$ ; croissante`], correct: 0 },
      },
      {
        ask: r`Partie A : vérifie que $A(1 ; 3)$ est centre de symétrie de la courbe.`,
        steps: [r`$f(2-x)=3+\dfrac{5}{1-x}=3-\dfrac{5}{x-1}$.`, r`$f(2-x)+f(x)=6=2\times 3$ : $A(1 ; 3)$ est centre de symétrie, au croisement des asymptotes.`],
        check: { options: [r`$f(2-x)+f(x)=6$`, r`$f(2-x)=f(x)$`, r`$f(2-x)+f(x)=3$`, r`$f(2-x)+f(x)=0$`], correct: 0 },
      },
      {
        ask: r`Partie B : pour quel nombre d’objets le coût est-il minimal, et quel est ce coût ?`,
        steps: [r`$C^\prime(x)=1-\dfrac{400}{x^2}=\dfrac{(x-20)(x+20)}{x^2}$ : négative sur $[5 ; 20]$, positive sur $[20 ; 50]$.`, r`Minimum en $x=20$ : $C(20)=20+\dfrac{400}{20}=40$ milliers de francs.`],
        check: { options: [r`$20$ objets ; $40$ milliers de francs`, r`$40$ objets ; $20$ milliers de francs`, r`$20$ objets ; $20$ milliers de francs`, r`$5$ objets ; $85$ milliers de francs`], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 1re C — Leçon 12 : Orthogonalité dans l’espace
  // ===========================================================================
  [`${OS}_p01`]: {
    id: `${OS}_p01_devoir`,
    statement: CUBE + r` Toutes ses faces sont des carrés.`,
    questions: [
      {
        ask: r`Les droites $(AB)$ et $(CG)$ sont-elles orthogonales ? Perpendiculaires ?`,
        steps: [r`$(AB)$ est parallèle à $(DC)$, et $(DC)\perp(CG)$ dans le carré $DCGH$ : donc $(AB)\perp(CG)$.`, r`$(AB)$ et $(CG)$ ne sont pas sécantes : elles sont orthogonales, mais pas perpendiculaires.`],
        check: { options: [r`Orthogonales, mais pas perpendiculaires`, r`Perpendiculaires`, r`Parallèles`, r`Ni orthogonales ni parallèles`], correct: 0 },
      },
      {
        ask: r`Montre que $(BF)$ et $(EH)$ sont orthogonales.`,
        steps: [r`$(BF)$ est parallèle à $(AE)$.`, r`$(AE)\perp(EH)$ dans le carré $ADHE$ : une parallèle à $(AE)$ est orthogonale à $(EH)$, donc $(BF)\perp(EH)$.`],
        check: { options: [r`Car $(BF)\parallel(AE)$ et $(AE)\perp(EH)$`, r`Car $(BF)$ et $(EH)$ sont sécantes`, r`Car $(BF)\parallel(EH)$`, r`Car $(EH)\parallel(AE)$`], correct: 0 },
      },
      {
        ask: r`$(AB)$ et $(AD)$ sont toutes deux orthogonales à $(AE)$. Sont-elles parallèles ?`,
        steps: [r`$(AB)$ et $(AD)$ se coupent en $A$.`, r`Non : dans l’espace, deux droites orthogonales à une même troisième ne sont pas forcément parallèles.`],
        check: { options: [r`Non, elles sont sécantes en $A$`, r`Oui, comme en géométrie plane`, r`Oui, car elles sont dans le même plan`, r`On ne peut pas savoir`], correct: 0 },
      },
      {
        ask: r`Sachant que $(AB)\perp(CG)$, que peut-on dire de $(AB)$ et $(DH)$ ?`,
        steps: [r`$(DH)$ est parallèle à $(CG)$.`, r`Toute droite orthogonale à l’une de deux parallèles est orthogonale à l’autre : $(AB)\perp(DH)$.`],
        check: { options: [r`Elles sont orthogonales`, r`Elles sont parallèles`, r`Elles sont sécantes`, r`Elles sont confondues`], correct: 0 },
      },
    ],
  },

  [`${OS}_p02`]: {
    id: `${OS}_p02_devoir`,
    statement: CUBE + r` Toutes ses faces sont des carrés ; on rappelle que les diagonales d’un carré sont perpendiculaires.`,
    questions: [
      {
        ask: r`Montre que $(BF)$ est perpendiculaire au plan $(ABC)$.`,
        steps: [r`$(BF)\perp(BA)$ dans le carré $ABFE$ et $(BF)\perp(BC)$ dans le carré $BCGF$.`, r`$(BA)$ et $(BC)$ sont sécantes en $B$ et incluses dans $(ABC)$ : $(BF)\perp(ABC)$.`],
        check: { options: [r`$(BF)$ est orthogonale à $(BA)$ et $(BC)$, sécantes en $B$`, r`$(BF)$ est orthogonale à $(AB)$ seulement`, r`$(BF)$ est parallèle à $(AE)$`, r`$(BF)$ coupe le plan en $B$`], correct: 0 },
      },
      {
        ask: r`Déduis-en la position de $(BF)$ par rapport à la diagonale $(AC)$.`,
        steps: [r`$(AC)$ est incluse dans le plan $(ABC)$.`, r`Une droite perpendiculaire à un plan est orthogonale à toute droite de ce plan : $(BF)\perp(AC)$.`],
        check: { options: [r`$(BF)\perp(AC)$`, r`$(BF)\parallel(AC)$`, r`$(BF)$ et $(AC)$ sont sécantes`, r`On ne peut rien dire`], correct: 0 },
      },
      {
        ask: r`Montre que $(AC)$ est perpendiculaire au plan $(BDF)$.`,
        steps: [r`$(AC)\perp(BD)$ (diagonales du carré $ABCD$) et $(AC)\perp(BF)$.`, r`$(BD)$ et $(BF)$ sont sécantes en $B$ dans $(BDF)$ : $(AC)\perp(BDF)$.`],
        check: { options: [r`Car $(AC)\perp(BD)$ et $(AC)\perp(BF)$, sécantes en $B$`, r`Car $(AC)\perp(BD)$ seulement`, r`Car $(AC)\parallel(BF)$`, r`Car $(AC)$ coupe $(BD)$`], correct: 0 },
      },
      {
        ask: r`Déduis-en que les droites $(AC)$ et $(DF)$ sont orthogonales.`,
        steps: [r`$(DF)$ est incluse dans le plan $(BDF)$.`, r`$(AC)\perp(BDF)$, donc $(AC)$ est orthogonale à $(DF)$.`],
        check: { options: [r`$(DF)\subset(BDF)$ et $(AC)\perp(BDF)$`, r`$(DF)\parallel(AC)$`, r`$(DF)$ et $(AC)$ sont sécantes`, r`$(DF)\perp(BD)$`], correct: 0 },
      },
    ],
  },

  [`${OS}_p03`]: {
    id: `${OS}_p03_devoir`,
    statement: CUBE + r` On admet que $(BF)$ est perpendiculaire au plan $(ABC)$ et que $(AE)$ est perpendiculaire au plan $(EFG)$.`,
    questions: [
      {
        ask: r`Montre que $(CG)$ est perpendiculaire au plan $(ABC)$.`,
        steps: [r`$(CG)$ est parallèle à $(BF)$.`, r`Si deux droites sont parallèles, tout plan perpendiculaire à l’une l’est à l’autre : $(CG)\perp(ABC)$.`],
        check: { options: [r`Car $(CG)\parallel(BF)$ et $(BF)\perp(ABC)$`, r`Car $(CG)$ coupe $(ABC)$ en $C$`, r`Car $(CG)\perp(BF)$`, r`Car $(CG)\parallel(ABC)$`], correct: 0 },
      },
      {
        ask: r`On montre de même que $(AE)\perp(ABC)$. Que peut-on dire de $(AE)$ et $(CG)$ ?`,
        steps: [r`$(AE)$ et $(CG)$ sont perpendiculaires au même plan $(ABC)$.`, r`Deux droites perpendiculaires à un même plan sont parallèles : $(AE)\parallel(CG)$.`],
        check: { options: [r`Elles sont parallèles`, r`Elles sont perpendiculaires`, r`Elles sont sécantes`, r`Elles sont orthogonales`], correct: 0 },
      },
      {
        ask: r`Les plans $(ABC)$ et $(EFG)$ sont perpendiculaires à $(AE)$. Que peut-on en conclure ?`,
        steps: [r`Deux plans perpendiculaires à une même droite sont parallèles.`, r`Donc $(ABC)\parallel(EFG)$.`],
        check: { options: [r`$(ABC)\parallel(EFG)$`, r`$(ABC)\perp(EFG)$`, r`Les plans sont sécants`, r`$(AE)$ est incluse dans $(ABC)$`], correct: 0 },
      },
      {
        ask: r`Déduis-en la position de $(CG)$ par rapport au plan $(EFG)$.`,
        steps: [r`$(CG)\perp(ABC)$ et $(ABC)\parallel(EFG)$.`, r`Toute droite perpendiculaire à l’un de deux plans parallèles l’est à l’autre : $(CG)\perp(EFG)$.`],
        check: { options: [r`$(CG)\perp(EFG)$`, r`$(CG)\parallel(EFG)$`, r`$(CG)$ est incluse dans $(EFG)$`, r`On ne peut rien dire`], correct: 0 },
      },
    ],
  },

  [`${OS}_p04`]: {
    id: `${OS}_p04_devoir`,
    statement: CUBE + r` On admet que $(BF)\perp(ABC)$ et que la diagonale $(AC)$ est perpendiculaire au plan $(BDF)$.`,
    questions: [
      {
        ask: r`Montre que les plans $(BDF)$ et $(ABC)$ sont perpendiculaires.`,
        steps: [r`$(BF)$ est incluse dans le plan $(BDF)$.`, r`$(BF)\perp(ABC)$ : le plan $(BDF)$ contient une droite perpendiculaire à $(ABC)$, donc $(BDF)\perp(ABC)$.`],
        check: { options: [r`$(BDF)$ contient $(BF)$, perpendiculaire à $(ABC)$`, r`$(BDF)$ contient $(BD)$, incluse dans $(ABC)$`, r`Les deux plans ont le point $B$ en commun`, r`$(BF)\parallel(ABC)$`], correct: 0 },
      },
      {
        ask: r`Les plans $(ACG)$ et $(BDF)$ sont-ils perpendiculaires ?`,
        steps: [r`$(AC)$ est incluse dans le plan $(ACG)$.`, r`$(AC)\perp(BDF)$ : oui, $(ACG)\perp(BDF)$.`],
        check: { options: [r`Oui, grâce à la droite témoin $(AC)$`, r`Non, ils sont parallèles`, r`Oui, grâce à la droite $(BD)$`, r`On ne peut pas savoir`], correct: 0 },
      },
      {
        ask: r`Le plan $(EFG)$ est parallèle à $(ABC)$. Quelle est sa position par rapport à $(BDF)$ ?`,
        steps: [r`$(BDF)\perp(ABC)$ et $(EFG)\parallel(ABC)$.`, r`Tout plan parallèle à l’un de deux plans perpendiculaires est perpendiculaire à l’autre : $(EFG)\perp(BDF)$.`],
        check: { options: [r`Perpendiculaire à $(BDF)$`, r`Parallèle à $(BDF)$`, r`Confondu avec $(BDF)$`, r`Ni l’un ni l’autre`], correct: 0 },
      },
      {
        ask: r`Les plans $(ABF)$ et $(BCG)$ se coupent suivant $(BF)$. Montre que $(ABC)$ est perpendiculaire à ces deux plans.`,
        steps: [r`Un plan est perpendiculaire à deux plans sécants si et seulement s’il est perpendiculaire à leur droite d’intersection.`, r`$(ABC)\perp(BF)$ : donc $(ABC)\perp(ABF)$ et $(ABC)\perp(BCG)$.`],
        check: { options: [r`Car $(ABC)$ est perpendiculaire à leur intersection $(BF)$`, r`Car $(ABC)$ contient le point $B$`, r`Car $(ABF)\parallel(BCG)$`, r`Car $(AB)\perp(BC)$ seulement`], correct: 0 },
      },
    ],
  },

  [`${OS}_p05`]: {
    id: `${OS}_p05_devoir`,
    statement: CUBE + r` L’arête du cube mesure $4$ cm.`,
    questions: [
      {
        ask: r`Quel est le projeté orthogonal de $G$ sur le plan $(ABC)$ ? Quelle est la distance de $G$ à ce plan ?`,
        steps: [r`$(GC)$ est perpendiculaire au plan $(ABC)$ et le coupe en $C$.`, r`Le projeté est $C$ et la distance vaut $GC=4$ cm.`],
        check: { options: [r`$C$ ; $4$ cm`, r`$A$ ; $4\sqrt{2}$ cm`, r`$B$ ; $4$ cm`, r`$C$ ; $0$ cm`], correct: 0 },
      },
      {
        ask: r`Quel est le projeté orthogonal de $F$ sur le plan $(ADH)$ ?`,
        steps: [r`$(FE)$ est perpendiculaire au plan $(ADH)$ : elle est orthogonale à $(EA)$ et $(EH)$, sécantes en $E$.`, r`$(FE)$ coupe ce plan en $E$ : le projeté de $F$ est $E$.`],
        check: { options: [r`$E$`, r`$A$`, r`$H$`, r`$D$`], correct: 0 },
      },
      {
        ask: r`Quel est le projeté orthogonal de $C$ sur la droite $(BF)$, et la distance de $C$ à cette droite ?`,
        steps: [r`Le plan passant par $C$ et perpendiculaire à $(BF)$ est le plan $(ABC)$ ; il coupe $(BF)$ en $B$.`, r`Le projeté est $B$ et la distance vaut $CB=4$ cm.`],
        check: { options: [r`$B$ ; $4$ cm`, r`$F$ ; $4\sqrt{2}$ cm`, r`$B$ ; $4\sqrt{2}$ cm`, r`$G$ ; $4$ cm`], correct: 0 },
      },
      {
        ask: r`Calcule la distance du point $G$ à la droite $(AE)$.`,
        steps: [r`Le plan passant par $G$ et perpendiculaire à $(AE)$ est $(EFG)$ ; il coupe $(AE)$ en $E$.`, r`La distance est $GE$, diagonale du carré $EFGH$ : $GE=4\sqrt{2}$ cm.`],
        check: { options: [r`$4\sqrt{2}$ cm`, r`$4$ cm`, r`$8$ cm`, r`$4\sqrt{3}$ cm`], correct: 0 },
      },
    ],
  },

  [`${OS}_p06`]: {
    id: `${OS}_p06_devoir`,
    statement: CUBE + r` L’arête du cube mesure $4$ cm. On note $p$ la projection orthogonale sur le plan $(ABC)$, et $M$ le milieu de $[EF]$.`,
    questions: [
      {
        ask: r`Quelle est l’image de la droite $(CG)$ par $p$ ?`,
        steps: [r`$(CG)$ est perpendiculaire au plan $(ABC)$.`, r`Son image est le singleton $\{C\}$.`],
        check: { options: [r`Le singleton $\{C\}$`, r`La droite $(CG)$`, r`La droite $(BC)$`, r`Le segment $[AC]$`], correct: 0 },
      },
      {
        ask: r`Quelle est l’image du segment $[EG]$ par $p$ ?`,
        steps: [r`$(EG)$ n’est pas perpendiculaire à $(ABC)$, et $p(E)=A$, $p(G)=C$.`, r`L’image de $[EG]$ est le segment $[AC]$.`],
        check: { options: [r`Le segment $[AC]$`, r`Le point $A$`, r`Le segment $[BD]$`, r`La droite $(EG)$`], correct: 0 },
      },
      {
        ask: r`Quelle est l’image de $M$, milieu de $[EF]$ ?`,
        steps: [r`$(EF)$ n’est pas perpendiculaire à $(ABC)$, $p(E)=A$ et $p(F)=B$.`, r`La projection conserve le milieu : $p(M)$ est le milieu de $[AB]$.`],
        check: { options: [r`Le milieu de $[AB]$`, r`Le point $A$`, r`Le centre du carré $ABCD$`, r`Le milieu de $[CD]$`], correct: 0 },
      },
      {
        ask: r`Quelle est la longueur de l’image du segment $[DG]$ ? Est-elle égale à $DG$ ?`,
        steps: [r`$p(D)=D$ et $p(G)=C$ : l’image est $[DC]$, de longueur $4$ cm.`, r`$DG=4\sqrt{2}$ cm (diagonale du carré $DCGH$) : la projection ne conserve pas les longueurs.`],
        check: { options: [r`$4$ cm ; non, car $DG=4\sqrt{2}$ cm`, r`$4\sqrt{2}$ cm ; oui`, r`$0$ cm ; non`, r`$8$ cm ; non`], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 1re C — Leçon 13 : Systèmes d’équations linéaires dans R2 et R3
  // ===========================================================================
  [`${SY}_p01`]: {
    id: `${SY}_p01_devoir`,
    statement: r`On considère le système $(S_1)$ formé de $4x-3y=2$ et $2x+5y=14$, le système $(S_2)$ formé de $3x-2y+1=0$ et $6x-4y+5=0$, et, pour un réel $m$, le système $(S_m)$ formé de $mx+2y=1$ et $3x+6y=4$.`,
    questions: [
      {
        ask: r`Calcule le déterminant $D_1$ de $(S_1)$.`,
        steps: [r`$a=4$, $b=-3$, $a^\prime=2$, $b^\prime=5$.`, r`$D_1=ab^\prime-a^\prime b=4\times 5-2\times(-3)=20+6=26$.`],
        check: { options: [r`$26$`, r`$14$`, r`$-26$`, r`$2$`], correct: 0 },
      },
      {
        ask: r`Calcule le déterminant $D_2$ de $(S_2)$.`,
        steps: [r`On lit $a=3$, $b=-2$, $a^\prime=6$, $b^\prime=-4$ (les constantes ne servent pas).`, r`$D_2=3\times(-4)-6\times(-2)=-12+12=0$.`],
        check: { options: [r`$0$`, r`$-24$`, r`$24$`, r`$-12$`], correct: 0 },
      },
      {
        ask: r`On écrit $(S_1)$ en commençant par l’équation $2x+5y=14$. Que devient le déterminant ?`,
        steps: [r`Nouveau calcul : $2\times(-3)-4\times 5=-6-20$.`, r`On obtient $-26$ : échanger les lignes change le signe.`],
        check: { options: [r`$-26$`, r`$26$`, r`$0$`, r`$14$`], correct: 0 },
      },
      {
        ask: r`Pour quelle valeur de $m$ le déterminant de $(S_m)$ est-il nul ?`,
        steps: [r`$D=m\times 6-3\times 2=6m-6$.`, r`$6m-6=0$ donne $m=1$.`],
        check: { options: [r`$m=1$`, r`$m=-1$`, r`$m=6$`, r`$m=\dfrac{1}{2}$`], correct: 0 },
      },
    ],
  },

  [`${SY}_p02`]: {
    id: `${SY}_p02_devoir`,
    statement: r`On considère trois systèmes d’inconnues $(x ; y)$ : $(S_1)$ formé de $x+3y=4$ et $2x-y=1$ ; $(S_2)$ formé de $2x-4y=6$ et $-x+2y=-3$ ; $(S_3)$ formé de $2x-4y=6$ et $-x+2y=5$.`,
    questions: [
      {
        ask: r`Calcule le déterminant de $(S_1)$. Combien de solutions ce système admet-il ?`,
        steps: [r`$D=1\times(-1)-2\times 3=-1-6=-7$.`, r`$D\neq 0$ : le système admet une unique solution.`],
        check: { options: [r`$D=-7$ ; une unique solution`, r`$D=7$ ; aucune solution`, r`$D=0$ ; une infinité`, r`$D=-5$ ; une unique solution`], correct: 0 },
      },
      {
        ask: r`Calcule le déterminant de $(S_2)$. Peut-on conclure directement ?`,
        steps: [r`$D=2\times 2-(-1)\times(-4)=4-4=0$.`, r`$D=0$ : aucune solution ou une infinité ; il faut tester un couple.`],
        check: { options: [r`$D=0$ ; non, il faut tester un couple`, r`$D=0$ ; oui, aucune solution`, r`$D=8$ ; une unique solution`, r`$D=0$ ; oui, une unique solution`], correct: 0 },
      },
      {
        ask: r`Le couple $(3 ; 0)$ vérifie la première équation de $(S_2)$. Teste-le dans la deuxième et conclus.`,
        steps: [r`$-3+2\times 0=-3$ : la deuxième équation est vérifiée.`, r`$D=0$ et un couple vérifie les deux équations : $(S_2)$ admet une infinité de solutions.`],
        check: { options: [r`Une infinité de solutions`, r`Aucune solution`, r`La seule solution $(3 ; 0)$`, r`Deux solutions`], correct: 0 },
      },
      {
        ask: r`$(S_3)$ a aussi un déterminant nul. Combien de solutions admet-il ?`,
        steps: [r`$(3 ; 0)$ vérifie $2x-4y=6$ mais $-3+0=-3\neq 5$.`, r`Le couple ne vérifie pas la deuxième équation : $(S_3)$ n’admet aucune solution.`],
        check: { options: [r`Aucune solution`, r`Une infinité de solutions`, r`Une unique solution`, r`Le couple $(3 ; 0)$`], correct: 0 },
      },
    ],
  },

  [`${SY}_p03`]: {
    id: `${SY}_p03_devoir`,
    statement: r`On veut résoudre, par la méthode des déterminants, le système formé de $3x+2y=7$ et $x-4y=7$.`,
    questions: [
      {
        ask: r`Calcule le déterminant $D$ du système.`,
        steps: [r`$D=3\times(-4)-1\times 2$.`, r`$D=-12-2=-14$, non nul.`],
        check: { options: [r`$-14$`, r`$-10$`, r`$14$`, r`$-12$`], correct: 0 },
      },
      {
        ask: r`Calcule $D_x$, obtenu en remplaçant la colonne des coefficients de $x$ par celle des seconds membres.`,
        steps: [r`$D_x=7\times(-4)-7\times 2$.`, r`$D_x=-28-14=-42$.`],
        check: { options: [r`$-42$`, r`$-14$`, r`$42$`, r`$-28$`], correct: 0 },
      },
      {
        ask: r`Calcule $D_y$.`,
        steps: [r`$D_y=3\times 7-1\times 7$.`, r`$D_y=21-7=14$.`],
        check: { options: [r`$14$`, r`$-14$`, r`$28$`, r`$0$`], correct: 0 },
      },
      {
        ask: r`Donne la solution du système et vérifie-la.`,
        steps: [r`$x=\dfrac{D_x}{D}=\dfrac{-42}{-14}=3$ et $y=\dfrac{D_y}{D}=\dfrac{14}{-14}=-1$.`, r`Vérification : $9-2=7$ et $3+4=7$.`],
        check: { options: [r`$(3 ; -1)$`, r`$(-3 ; 1)$`, r`$(3 ; 1)$`, r`$(-1 ; 3)$`], correct: 0 },
      },
    ],
  },

  [`${SY}_p04`]: {
    id: `${SY}_p04_devoir`,
    statement: r`On considère le système $(S_1)$ formé de $x+3y=5$ et $2x-y=3$, puis le système $(S_2)$ formé de $3x+2y=12$ et $5x-2y=4$.`,
    questions: [
      {
        ask: r`Par substitution dans $(S_1)$ : exprime $x$ en fonction de $y$ à l’aide de la première équation.`,
        steps: [r`On isole $x$ dans $x+3y=5$.`, r`$x=5-3y$.`],
        check: { options: [r`$x=5-3y$`, r`$x=5+3y$`, r`$x=\dfrac{3+y}{2}$`, r`$x=3y-5$`], correct: 0 },
      },
      {
        ask: r`Remplace $x$ dans la deuxième équation et calcule $y$.`,
        steps: [r`$2(5-3y)-y=3$, soit $10-7y=3$.`, r`$-7y=-7$, donc $y=1$.`],
        check: { options: [r`$y=1$`, r`$y=-1$`, r`$y=\dfrac{13}{7}$`, r`$y=2$`], correct: 0 },
      },
      {
        ask: r`Donne la solution de $(S_1)$ et vérifie-la dans les deux équations.`,
        steps: [r`$x=5-3\times 1=2$.`, r`Vérification : $2+3=5$ et $4-1=3$ : la solution est $(2 ; 1)$.`],
        check: { options: [r`$(2 ; 1)$`, r`$(1 ; 2)$`, r`$(8 ; -1)$`, r`$(2 ; -1)$`], correct: 0 },
      },
      {
        ask: r`Résous $(S_2)$ par combinaison, puis interprète graphiquement.`,
        steps: [r`En ajoutant les deux équations : $8x=16$, donc $x=2$ ; puis $6+2y=12$ donne $y=3$.`, r`Les droites d’équations $3x+2y=12$ et $5x-2y=4$ se coupent au point de coordonnées $(2 ; 3)$.`],
        check: { options: [r`$(2 ; 3)$, point d’intersection des deux droites`, r`$(3 ; 2)$, point d’intersection des deux droites`, r`$(2 ; 3)$, mais les droites sont parallèles`, r`$(16 ; 8)$`], correct: 0 },
      },
    ],
  },

  [`${SY}_p05`]: {
    id: `${SY}_p05_devoir`,
    statement: r`On considère le système triangulaire $(T)$ formé de $x+y-z=2$, $2y+z=7$ et $4z=12$, puis le système $(S)$ formé de $x+y+z=7$, $x-y+2z=9$ et $2x+y-z=1$.`,
    questions: [
      {
        ask: r`Par quelle équation commence-t-on la résolution de $(T)$ ? Calcule $z$.`,
        steps: [r`On commence par la dernière équation, qui ne contient que $z$.`, r`$4z=12$ donne $z=3$.`],
        check: { options: [r`La dernière ; $z=3$`, r`La première ; $z=2$`, r`La dernière ; $z=8$`, r`La deuxième ; $z=7$`], correct: 0 },
      },
      {
        ask: r`Termine la résolution de $(T)$.`,
        steps: [r`$2y+3=7$ donne $y=2$.`, r`$x+2-3=2$ donne $x=3$ : la solution est $(3 ; 2 ; 3)$.`],
        check: { options: [r`$(3 ; 2 ; 3)$`, r`$(2 ; 2 ; 3)$`, r`$(3 ; 5 ; 3)$`, r`$(1 ; 2 ; 3)$`], correct: 0 },
      },
      {
        ask: r`Dans $(S)$, on remplace $x=7-y-z$ dans les deux autres équations. Quel système en $y$ et $z$ obtient-on ?`,
        steps: [r`$(7-y-z)-y+2z=9$ donne $-2y+z=2$.`, r`$2(7-y-z)+y-z=1$ donne $-y-3z=-13$.`],
        check: { options: [r`$-2y+z=2$ et $-y-3z=-13$`, r`$-2y+z=9$ et $-y-3z=1$`, r`$2y+z=2$ et $y+3z=13$`, r`$-2y+3z=2$ et $-y-z=-13$`], correct: 0 },
      },
      {
        ask: r`Résous ce système, puis donne la solution de $(S)$.`,
        steps: [r`$y=13-3z$, puis $-2(13-3z)+z=2$, soit $7z=28$ : $z=4$, puis $y=1$.`, r`$x=7-1-4=2$ ; vérification : $2+1+4=7$, $2-1+8=9$, $4+1-4=1$.`],
        check: { options: [r`$(2 ; 1 ; 4)$`, r`$(1 ; 2 ; 4)$`, r`$(2 ; 4 ; 1)$`, r`$(4 ; 1 ; 2)$`], correct: 0 },
      },
    ],
  },

  [`${SY}_p06`]: {
    id: `${SY}_p06_devoir`,
    statement: r`On résout par le pivot de Gauss le système formé des lignes $L_1 : x+2y-z=3$, $L_2 : 2x+y+z=6$ et $L_3 : 3x-y+2z=7$.`,
    questions: [
      {
        ask: r`Quelle ligne obtient-on en remplaçant $L_2$ par $L_2-2L_1$ ?`,
        steps: [r`$(2x+y+z)-2(x+2y-z)=2x+y+z-2x-4y+2z$.`, r`$-3y+3z=6-6=0$.`],
        check: { options: [r`$-3y+3z=0$`, r`$-3y-z=0$`, r`$5y-z=12$`, r`$-3y+3z=12$`], correct: 0 },
      },
      {
        ask: r`Quelle ligne obtient-on en remplaçant $L_3$ par $L_3-3L_1$ ?`,
        steps: [r`$(3x-y+2z)-3(x+2y-z)=-7y+5z$.`, r`Second membre : $7-9=-2$, donc $-7y+5z=-2$.`],
        check: { options: [r`$-7y+5z=-2$`, r`$5y-z=-2$`, r`$-7y-z=16$`, r`$-7y+5z=16$`], correct: 0 },
      },
      {
        ask: r`Élimine $y$ entre ces deux nouvelles lignes, $-3y+3z=0$ et $-7y+5z=-2$, et calcule $z$.`,
        steps: [r`$3\times(-7y+5z)-7\times(-3y+3z)=-21y+15z+21y-21z=-6z$.`, r`Second membre : $3\times(-2)-7\times 0=-6$ ; donc $-6z=-6$ et $z=1$.`],
        check: { options: [r`$z=1$`, r`$z=-1$`, r`$z=6$`, r`$z=2$`], correct: 0 },
      },
      {
        ask: r`Remonte le système et donne la solution.`,
        steps: [r`$-3y+3=0$ donne $y=1$.`, r`$x+2-1=3$ donne $x=2$ : la solution est $(2 ; 1 ; 1)$.`],
        check: { options: [r`$(2 ; 1 ; 1)$`, r`$(1 ; 1 ; 2)$`, r`$(2 ; -1 ; 1)$`, r`$(3 ; 1 ; 1)$`], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 1re C — Leçon 15 : Suites numériques
  // ===========================================================================
  [`${SU}_p01`]: {
    id: `${SU}_p01_devoir`,
    statement: r`On considère la suite $(U_n)$ définie sur $\mathbb{N}$ par $U_n=n^2-4n+3$.`,
    questions: [
      {
        ask: r`Calcule les cinq premiers termes $U_0$, $U_1$, $U_2$, $U_3$ et $U_4$.`,
        steps: [r`$U_0=3$, $U_1=1-4+3=0$, $U_2=4-8+3=-1$.`, r`$U_3=9-12+3=0$, $U_4=16-16+3=3$.`],
        check: { options: [r`$3$ ; $0$ ; $-1$ ; $0$ ; $3$`, r`$3$ ; $0$ ; $-1$ ; $-2$ ; $-3$`, r`$0$ ; $3$ ; $-1$ ; $0$ ; $3$`, r`$3$ ; $1$ ; $-1$ ; $0$ ; $3$`], correct: 0 },
      },
      {
        ask: r`Calcule le terme d’indice $10$.`,
        steps: [r`$U_{10}=10^2-4\times 10+3$.`, r`$=100-40+3=63$.`],
        check: { options: [r`$63$`, r`$143$`, r`$57$`, r`$60$`], correct: 0 },
      },
      {
        ask: r`Quels indices donnent un terme nul ? Que montre ce résultat ?`,
        steps: [r`$U_1=0$ et $U_3=0$.`, r`Deux indices différents peuvent donner la même valeur : l’indice est une position, pas une valeur.`],
        check: { options: [r`$1$ et $3$ : deux positions, même valeur`, r`$0$ seulement`, r`$0$ et $4$`, r`Aucun indice`], correct: 0 },
      },
      {
        ask: r`Exprime $U_{n+1}$ en fonction de $n$.`,
        steps: [r`$U_{n+1}=(n+1)^2-4(n+1)+3=n^2+2n+1-4n-4+3$.`, r`$U_{n+1}=n^2-2n$ (contrôle : $n=1$ donne $-1=U_2$).`],
        check: { options: [r`$n^2-2n$`, r`$n^2-4n+4$`, r`$U_n+1$`, r`$n^2-2n+3$`], correct: 0 },
      },
    ],
  },

  [`${SU}_p02`]: {
    id: `${SU}_p02_devoir`,
    statement: r`On considère la suite $(W_n)$ définie par $W_n=8\times\left(\dfrac{1}{2}\right)^n-3$, et la suite $(V_n)$ définie par $V_0=3$ et, pour tout entier $n$, $V_{n+1}=3V_n-4$.`,
    questions: [
      {
        ask: r`Laquelle des deux suites est définie par une formule explicite ? Calcule son terme $W_0$.`,
        steps: [r`$(W_n)$ s’exprime directement en fonction de $n$ : formule explicite.`, r`$W_0=8\times 1-3=5$.`],
        check: { options: [r`$(W_n)$ ; $W_0=5$`, r`$(V_n)$ ; $V_0=3$`, r`$(W_n)$ ; $W_0=8$`, r`$(W_n)$ ; $W_0=-3$`], correct: 0 },
      },
      {
        ask: r`Calcule $W_3$.`,
        steps: [r`$\left(\dfrac{1}{2}\right)^3=\dfrac{1}{8}$, donc $W_3=8\times\dfrac{1}{8}-3$.`, r`$W_3=1-3=-2$.`],
        check: { options: [r`$-2$`, r`$1$`, r`$\dfrac{1}{8}$`, r`$-\dfrac{3}{2}$`], correct: 0 },
      },
      {
        ask: r`Calcule $V_1$ et $V_2$.`,
        steps: [r`$V_1=3\times 3-4=5$.`, r`$V_2=3\times 5-4=11$.`],
        check: { options: [r`$5$ et $11$`, r`$5$ et $15$`, r`$9$ et $23$`, r`$5$ et $7$`], correct: 0 },
      },
      {
        ask: r`Calcule $V_3$. Pouvait-on l’obtenir sans calculer $V_2$ ?`,
        steps: [r`$V_3=3\times 11-4=29$.`, r`Non : avec une récurrence, on avance pas à pas depuis $V_0$.`],
        check: { options: [r`$29$ ; non`, r`$29$ ; oui`, r`$33$ ; non`, r`$5$ ; oui`], correct: 0 },
      },
    ],
  },

  [`${SU}_p03`]: {
    id: `${SU}_p03_devoir`,
    statement: r`On considère la suite explicite $U_n=4-n$, et la suite $(V_n)$ définie par $V_0=1$ et $V_{n+1}=\dfrac{1}{2}V_n+2$, associée à la fonction $f(x)=\dfrac{1}{2}x+2$.`,
    questions: [
      {
        ask: r`Quels points représentent $U_0$, $U_1$ et $U_2$ dans un repère ?`,
        steps: [r`$U_0=4$, $U_1=3$, $U_2=2$.`, r`Ce sont les points isolés $(0 ; 4)$, $(1 ; 3)$ et $(2 ; 2)$ de la droite $y=4-x$.`],
        check: { options: [r`$(0 ; 4)$, $(1 ; 3)$, $(2 ; 2)$`, r`$(4 ; 0)$, $(3 ; 1)$, $(2 ; 2)$`, r`$(0 ; 4)$, $(1 ; 5)$, $(2 ; 6)$`, r`Toute la droite $y=4-x$`], correct: 0 },
      },
      {
        ask: r`Calcule $V_1$, $V_2$ et $V_3$.`,
        steps: [r`$V_1=\dfrac{1}{2}+2=\dfrac{5}{2}$ ; $V_2=\dfrac{5}{4}+2=\dfrac{13}{4}$.`, r`$V_3=\dfrac{13}{8}+2=\dfrac{29}{8}$.`],
        check: { options: [r`$\dfrac{5}{2}$ ; $\dfrac{13}{4}$ ; $\dfrac{29}{8}$`, r`$\dfrac{5}{2}$ ; $\dfrac{9}{2}$ ; $\dfrac{13}{2}$`, r`$3$ ; $\dfrac{7}{2}$ ; $\dfrac{15}{4}$`, r`$\dfrac{5}{2}$ ; $\dfrac{13}{4}$ ; $\dfrac{21}{8}$`], correct: 0 },
      },
      {
        ask: r`Dans la construction graphique de $(V_n)$, à quoi sert la droite d’équation $y=x$ ?`,
        steps: [r`On lit $V_1=f(V_0)$ en ordonnée sur la courbe de $f$.`, r`La droite $y=x$ permet de reporter cette valeur sur l’axe des abscisses pour recommencer.`],
        check: { options: [r`À reporter chaque terme sur l’axe des abscisses`, r`À calculer $f(0)$`, r`À relier tous les termes`, r`À trouver la raison`], correct: 0 },
      },
      {
        ask: r`En quel point la droite $y=\dfrac{1}{2}x+2$ coupe-t-elle la droite $y=x$ ?`,
        steps: [r`$\dfrac{1}{2}x+2=x$ donne $\dfrac{1}{2}x=2$.`, r`$x=4$ : le point est $(4 ; 4)$ ; la construction montre les termes $1$, $\dfrac{5}{2}$, $\dfrac{13}{4}$, $\dfrac{29}{8}$ qui se rapprochent de $4$.`],
        check: { options: [r`$(4 ; 4)$`, r`$(2 ; 2)$`, r`$(0 ; 2)$`, r`$(-4 ; -4)$`], correct: 0 },
      },
    ],
  },

  [`${SU}_p04`]: {
    id: `${SU}_p04_devoir`,
    statement: r`Toutes les suites de cet exercice sont arithmétiques. On considère d’abord la suite de terme général $U_n=5n-2$.`,
    questions: [
      {
        ask: r`Montre que $(U_n)$ est arithmétique ; donne sa raison et son premier terme.`,
        steps: [r`$U_{n+1}-U_n=5(n+1)-2-(5n-2)=5$.`, r`Raison $r=5$, premier terme $U_0=-2$.`],
        check: { options: [r`$r=5$ ; $U_0=-2$`, r`$r=-2$ ; $U_0=5$`, r`$r=5$ ; $U_0=3$`, r`$r=3$ ; $U_0=-2$`], correct: 0 },
      },
      {
        ask: r`Une suite arithmétique $(A_n)$ a pour premier terme $A_0=4$ et pour raison $-3$. Calcule $A_{10}$.`,
        steps: [r`$A_n=A_0+n\times r=4-3n$.`, r`$A_{10}=4-30=-26$.`],
        check: { options: [r`$-26$`, r`$-30$`, r`$34$`, r`$-23$`], correct: 0 },
      },
      {
        ask: r`Une suite arithmétique $(B_n)$ de raison $2$ vérifie $B_3=10$. Donne son terme général.`,
        steps: [r`$B_n=B_3+(n-3)\times 2=10+2n-6$.`, r`$B_n=2n+4$.`],
        check: { options: [r`$B_n=2n+4$`, r`$B_n=2n+10$`, r`$B_n=10n+2$`, r`$B_n=2n+7$`], correct: 0 },
      },
      {
        ask: r`Une suite arithmétique $(C_n)$ vérifie $C_4=11$ et $C_9=26$. Calcule sa raison.`,
        steps: [r`Cinq pas séparent les indices $4$ et $9$ : $C_9=C_4+5r$.`, r`$5r=26-11=15$, donc $r=3$.`],
        check: { options: [r`$3$`, r`$15$`, r`$5$`, r`$\dfrac{15}{13}$`], correct: 0 },
      },
    ],
  },

  [`${SU}_p05`]: {
    id: `${SU}_p05_devoir`,
    statement: r`Rappel : la somme de termes consécutifs d’une suite arithmétique vaut le nombre de termes multiplié par la demi-somme des termes extrêmes.`,
    questions: [
      {
        ask: r`Combien de termes compte la somme $U_5+U_6+\dots+U_{40}$ ?`,
        steps: [r`De l’indice $k$ à l’indice $j$, il y a $j-k+1$ termes.`, r`$40-5+1=36$ termes.`],
        check: { options: [r`$36$`, r`$35$`, r`$40$`, r`$45$`], correct: 0 },
      },
      {
        ask: r`Calcule la somme des entiers de $1$ à $100$.`,
        steps: [r`$100$ termes, de premier terme $1$ et de dernier terme $100$.`, r`$S=100\times\dfrac{1+100}{2}=5\ 050$.`],
        check: { options: [r`$5\ 050$`, r`$10\ 100$`, r`$5\ 000$`, r`$4\ 950$`], correct: 0 },
      },
      {
        ask: r`Calcule la somme des multiples de $3$ compris entre $3$ et $300$.`,
        steps: [r`$3$, $6$, …, $300$ : suite arithmétique de raison $3$, avec $100$ termes.`, r`$S=100\times\dfrac{3+300}{2}=15\ 150$.`],
        check: { options: [r`$15\ 150$`, r`$15\ 000$`, r`$30\ 300$`, r`$14\ 850$`], correct: 0 },
      },
      {
        ask: r`Une suite arithmétique a pour premier terme $U_0=2$ et pour raison $5$. Calcule $U_0+U_1+\dots+U_{19}$.`,
        steps: [r`$20$ termes et $U_{19}=2+19\times 5=97$.`, r`$S=20\times\dfrac{2+97}{2}=10\times 99=990$.`],
        check: { options: [r`$990$`, r`$1\ 980$`, r`$945$`, r`$1\ 040$`], correct: 0 },
      },
    ],
  },

  [`${SU}_p06`]: {
    id: `${SU}_p06_devoir`,
    statement: r`Toutes les suites de cet exercice sont géométriques. On considère d’abord la suite de terme général $V_n=4\times 3^n$.`,
    questions: [
      {
        ask: r`Montre que $(V_n)$ est géométrique ; donne sa raison et son premier terme.`,
        steps: [r`$V_{n+1}=4\times 3^{n+1}=3\times(4\times 3^n)=3V_n$.`, r`Raison $q=3$, premier terme $V_0=4$.`],
        check: { options: [r`$q=3$ ; $V_0=4$`, r`$q=4$ ; $V_0=3$`, r`$q=3$ ; $V_0=12$`, r`$q=12$ ; $V_0=4$`], correct: 0 },
      },
      {
        ask: r`Une suite géométrique $(A_n)$ a pour premier terme $A_0=5$ et pour raison $2$. Calcule $A_6$.`,
        steps: [r`$A_n=A_0\times q^n=5\times 2^n$.`, r`$A_6=5\times 64=320$.`],
        check: { options: [r`$320$`, r`$160$`, r`$60$`, r`$17$`], correct: 0 },
      },
      {
        ask: r`Une suite géométrique $(B_n)$ vérifie $B_1=6$ et a pour raison $-\dfrac{1}{2}$. Calcule $B_4$.`,
        steps: [r`$B_4=B_1\times q^{3}=6\times\left(-\dfrac{1}{2}\right)^3$.`, r`$=6\times\left(-\dfrac{1}{8}\right)=-\dfrac{3}{4}$.`],
        check: { options: [r`$-\dfrac{3}{4}$`, r`$\dfrac{3}{4}$`, r`$-\dfrac{3}{8}$`, r`$\dfrac{3}{8}$`], correct: 0 },
      },
      {
        ask: r`Une suite géométrique $(C_n)$ vérifie $C_2=12$ et $C_4=48$. Quelles sont les raisons possibles ?`,
        steps: [r`Deux multiplications séparent les indices : $C_4=q^2\times C_2$, donc $q^2=\dfrac{48}{12}=4$.`, r`$q=2$ ou $q=-2$ : les deux conviennent.`],
        check: { options: [r`$2$ ou $-2$`, r`$2$ seulement`, r`$4$`, r`$36$`], correct: 0 },
      },
    ],
  },

  [`${SU}_p07`]: {
    id: `${SU}_p07_devoir`,
    statement: r`Rappel : si $q\neq 1$, la somme de $n$ termes consécutifs d’une suite géométrique de premier terme $a$ et de raison $q$ vaut $a\times\dfrac{1-q^n}{1-q}$. Partie B : un appareil vaut $50\ 000$ francs neuf, et sa valeur baisse de $10$ % chaque année.`,
    questions: [
      {
        ask: r`Calcule $1+2+4+\dots+2^9$.`,
        steps: [r`Somme géométrique de premier terme $1$, de raison $2$, avec $10$ termes (exposants $0$ à $9$).`, r`$S=\dfrac{1-2^{10}}{1-2}=\dfrac{1-1\ 024}{-1}=1\ 023$.`],
        check: { options: [r`$1\ 023$`, r`$511$`, r`$1\ 024$`, r`$2\ 047$`], correct: 0 },
      },
      {
        ask: r`Pour $U_n=3\times\left(\dfrac{1}{2}\right)^n$, calcule $U_0+U_1+U_2+U_3+U_4$.`,
        steps: [r`$5$ termes, premier terme $3$, raison $\dfrac{1}{2}$ : $S=3\times\dfrac{1-\frac{1}{32}}{\frac{1}{2}}$.`, r`$S=6\times\dfrac{31}{32}=\dfrac{93}{16}$.`],
        check: { options: [r`$\dfrac{93}{16}$`, r`$\dfrac{45}{8}$`, r`$6$`, r`$\dfrac{189}{32}$`], correct: 0 },
      },
      {
        ask: r`Partie B : quelle est la raison de la suite des valeurs annuelles $(P_n)$, avec $P_0=50\ 000$ ?`,
        steps: [r`Une baisse de $10$ % multiplie la valeur par $1-\dfrac{10}{100}$.`, r`La raison est $0{,}9$ : $P_n=50\ 000\times 0{,}9^n$.`],
        check: { options: [r`$0{,}9$`, r`$0{,}1$`, r`$-5\ 000$`, r`$1{,}1$`], correct: 0 },
      },
      {
        ask: r`Partie B : au bout de combien d’années la valeur passe-t-elle sous $40\ 000$ francs ?`,
        steps: [r`$P_1=45\ 000$, $P_2=40\ 500$, $P_3=36\ 450$.`, r`Elle passe sous $40\ 000$ francs au bout de $3$ ans.`],
        check: { options: [r`$3$ ans`, r`$2$ ans`, r`$4$ ans`, r`$5$ ans`], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 1re C — Leçon 16 : Vecteurs de l’espace
  // ===========================================================================
  [`${VE}_p01`]: {
    id: `${VE}_p01_devoir`,
    statement: r`$ABCD$ est un parallélogramme de l’espace ; $I$ est le milieu de $[AB]$ et $J$ le milieu de $[DC]$. Pour un réel $k$, on note $M_k$ le point tel que $\overrightarrow{AM_k}=k\overrightarrow{AB}$.`,
    questions: [
      {
        ask: r`Exprime $\overrightarrow{JC}$ en fonction de $\overrightarrow{AI}$.`,
        steps: [r`$\overrightarrow{JC}=\dfrac{1}{2}\overrightarrow{DC}$ et $\overrightarrow{DC}=\overrightarrow{AB}$, donc $\overrightarrow{JC}=\dfrac{1}{2}\overrightarrow{AB}$.`, r`Or $\overrightarrow{AI}=\dfrac{1}{2}\overrightarrow{AB}$ : $\overrightarrow{JC}=\overrightarrow{AI}$ (coefficient $1$).`],
        check: { options: [r`$\overrightarrow{JC}=\overrightarrow{AI}$`, r`$\overrightarrow{JC}=2\overrightarrow{AI}$`, r`$\overrightarrow{JC}=-\overrightarrow{AI}$`, r`$\overrightarrow{JC}=\dfrac{1}{2}\overrightarrow{AI}$`], correct: 0 },
      },
      {
        ask: r`Trouve le réel $k$ tel que $\overrightarrow{AB}=k\overrightarrow{IB}$.`,
        steps: [r`$I$ milieu de $[AB]$ : $\overrightarrow{IB}=\dfrac{1}{2}\overrightarrow{AB}$.`, r`Donc $\overrightarrow{AB}=2\overrightarrow{IB}$ : $k=2$.`],
        check: { options: [r`$k=2$`, r`$k=\dfrac{1}{2}$`, r`$k=-2$`, r`$k=1$`], correct: 0 },
      },
      {
        ask: r`Quel est l’ensemble des points $M_k$ lorsque $k$ parcourt $[0 ; +\infty[$ ?`,
        steps: [r`$\overrightarrow{AM_k}=k\overrightarrow{AB}$ avec $k\geq 0$ : on part de $A$ dans le sens de $B$.`, r`C’est la demi-droite d’origine $A$ passant par $B$.`],
        check: { options: [r`La demi-droite d’origine $A$ passant par $B$`, r`La droite $(AB)$`, r`Le segment $[AB]$`, r`Le point $B$ seulement`], correct: 0 },
      },
      {
        ask: r`Le point $M_{-2}$ appartient-il au segment $[AB]$ ? à la droite $(AB)$ ?`,
        steps: [r`$k=-2$ n’est pas dans $[0 ; 1]$ : $M_{-2}$ n’est pas sur le segment.`, r`Tout réel $k$ donne un point de la droite $(AB)$ : $M_{-2}\in(AB)$.`],
        check: { options: [r`Pas au segment, mais à la droite`, r`Au segment et à la droite`, r`Ni au segment ni à la droite`, r`Au segment seulement`], correct: 0 },
      },
    ],
  },

  [`${VE}_p02`]: {
    id: `${VE}_p02_devoir`,
    statement: r`$ABCDEFGH$ est un pavé droit : la face $ABCD$ est en bas, la face $EFGH$ en haut, et les arêtes verticales $[AE]$, $[BF]$, $[CG]$, $[DH]$ sont perpendiculaires au plan de base $(ABC)$. Ses faces sont des rectangles.`,
    questions: [
      {
        ask: r`$\vec{u}$ dirige $(AE)$ et $\vec{v}$ dirige $(CD)$. Ces vecteurs sont-ils orthogonaux ?`,
        steps: [r`$(AE)$ est perpendiculaire au plan $(ABC)$, qui contient $(CD)$.`, r`Donc $(AE)\perp(CD)$, et $\vec{u}\perp\vec{v}$.`],
        check: { options: [r`Oui`, r`Non, car $(AE)$ et $(CD)$ ne se coupent pas`, r`Non, ils sont colinéaires`, r`On ne peut pas savoir`], correct: 0 },
      },
      {
        ask: r`Les droites $(AE)$ et $(CD)$ sont-elles sécantes ? Cela change-t-il la conclusion ?`,
        steps: [r`$(AE)$ et $(CD)$ ne sont pas coplanaires : elles ne se coupent pas.`, r`L’orthogonalité ne demande aucun point de rencontre : la conclusion reste valable.`],
        check: { options: [r`Non sécantes ; la conclusion reste vraie`, r`Sécantes en $A$`, r`Non sécantes ; donc pas orthogonales`, r`Sécantes en $D$`], correct: 0 },
      },
      {
        ask: r`Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{FG}$ sont-ils orthogonaux ?`,
        steps: [r`$\overrightarrow{FG}=\overrightarrow{BC}$, car $BCGF$ est un rectangle.`, r`$(AB)\perp(BC)$ dans le rectangle $ABCD$ : $\overrightarrow{AB}\perp\overrightarrow{FG}$.`],
        check: { options: [r`Oui, car $\overrightarrow{FG}=\overrightarrow{BC}$ et $(AB)\perp(BC)$`, r`Non, car ils ne sont pas dans la même face`, r`Non, car ils sont égaux`, r`Oui, car $F$ et $G$ sont en haut`], correct: 0 },
      },
      {
        ask: r`Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{HG}$ sont-ils orthogonaux ?`,
        steps: [r`$\overrightarrow{HG}=\overrightarrow{DC}=\overrightarrow{AB}$ : les deux vecteurs sont égaux, non nuls.`, r`Ils sont colinéaires, pas orthogonaux.`],
        check: { options: [r`Non : ils sont égaux, donc colinéaires`, r`Oui`, r`Oui, car ils sont dans deux faces différentes`, r`Non : ils sont opposés`], correct: 0 },
      },
    ],
  },

  [`${VE}_p03`]: {
    id: `${VE}_p03_devoir`,
    statement: CUBE + r` On note $I$ le milieu de $[EF]$. Par ailleurs, dans une base de l’espace, on considère $\vec{u}(1 ; 0 ; 1)$, $\vec{v}(0 ; 1 ; 1)$, $\vec{w}(2 ; 3 ; 5)$ et $\vec{t}(1 ; 1 ; 0)$.`,
    questions: [
      {
        ask: r`Décompose $\overrightarrow{AI}$ à l’aide de $\overrightarrow{AB}$ et $\overrightarrow{AE}$.`,
        steps: [r`$\overrightarrow{AI}=\overrightarrow{AE}+\overrightarrow{EI}$ et $\overrightarrow{EI}=\dfrac{1}{2}\overrightarrow{EF}=\dfrac{1}{2}\overrightarrow{AB}$.`, r`$\overrightarrow{AI}=\dfrac{1}{2}\overrightarrow{AB}+\overrightarrow{AE}$.`],
        check: { options: [r`$\dfrac{1}{2}\overrightarrow{AB}+\overrightarrow{AE}$`, r`$\overrightarrow{AB}+\dfrac{1}{2}\overrightarrow{AE}$`, r`$\dfrac{1}{2}\overrightarrow{AB}-\overrightarrow{AE}$`, r`$\overrightarrow{AB}+\overrightarrow{AE}$`], correct: 0 },
      },
      {
        ask: r`Que peut-on en déduire pour les vecteurs $\overrightarrow{AB}$, $\overrightarrow{AE}$ et $\overrightarrow{AI}$ ?`,
        steps: [r`$\overrightarrow{AB}$ et $\overrightarrow{AE}$ ne sont pas colinéaires, et $\overrightarrow{AI}$ est leur combinaison linéaire.`, r`Les trois vecteurs sont coplanaires : $I$ appartient au plan $(A, \overrightarrow{AB}, \overrightarrow{AE})$.`],
        check: { options: [r`Ils sont coplanaires`, r`Ils forment une base`, r`Ils sont colinéaires`, r`Ils sont deux à deux orthogonaux`], correct: 0 },
      },
      {
        ask: r`Montre que $\vec{w}$ est une combinaison linéaire de $\vec{u}$ et $\vec{v}$.`,
        steps: [r`$a\vec{u}+b\vec{v}=(a ; b ; a+b)$ : on prend $a=2$, $b=3$.`, r`Troisième coordonnée : $2+3=5$ ✓, donc $\vec{w}=2\vec{u}+3\vec{v}$ : $\vec{u}$, $\vec{v}$, $\vec{w}$ sont coplanaires.`],
        check: { options: [r`$\vec{w}=2\vec{u}+3\vec{v}$`, r`$\vec{w}=3\vec{u}+2\vec{v}$`, r`$\vec{w}=2\vec{u}+5\vec{v}$`, r`Ce n’est pas possible`], correct: 0 },
      },
      {
        ask: r`Les vecteurs $\vec{u}$, $\vec{v}$ et $\vec{t}$ sont-ils coplanaires ?`,
        steps: [r`$a\vec{u}+b\vec{v}=(1 ; 1 ; 0)$ impose $a=1$, $b=1$, puis $a+b=0$.`, r`Or $1+1=2\neq 0$ : impossible ; les trois vecteurs ne sont pas coplanaires.`],
        check: { options: [r`Non`, r`Oui, $\vec{t}=\vec{u}+\vec{v}$`, r`Oui, $\vec{t}=\vec{u}-\vec{v}$`, r`Oui, deux vecteurs suffisent`], correct: 0 },
      },
    ],
  },

  [`${VE}_p04`]: {
    id: `${VE}_p04_devoir`,
    statement: r`Dans une base $(\vec{i}, \vec{j}, \vec{k})$ de l’espace, on considère $\vec{u}(1 ; -2 ; 0)$ et $\vec{v}(3 ; 1 ; -1)$.`,
    questions: [
      {
        ask: r`Calcule les coordonnées de $\vec{u}+\vec{v}$.`,
        steps: [r`On ajoute les coordonnées de même rang.`, r`$(1+3 ; -2+1 ; 0-1)=(4 ; -1 ; -1)$.`],
        check: { options: [r`$(4 ; -1 ; -1)$`, r`$(4 ; -3 ; -1)$`, r`$(-2 ; -3 ; 1)$`, r`$(3 ; -2 ; 0)$`], correct: 0 },
      },
      {
        ask: r`Calcule les coordonnées de $2\vec{u}-\vec{v}$.`,
        steps: [r`$2\vec{u}=(2 ; -4 ; 0)$.`, r`$2\vec{u}-\vec{v}=(2-3 ; -4-1 ; 0+1)=(-1 ; -5 ; 1)$.`],
        check: { options: [r`$(-1 ; -5 ; 1)$`, r`$(-1 ; -3 ; -1)$`, r`$(5 ; -3 ; -1)$`, r`$(-1 ; -5 ; -1)$`], correct: 0 },
      },
      {
        ask: r`Quelles sont les coordonnées du vecteur $\vec{w}=2\vec{i}-\vec{j}+5\vec{k}$ ?`,
        steps: [r`Les coordonnées sont les coefficients, dans l’ordre de la base.`, r`$\vec{w}(2 ; -1 ; 5)$.`],
        check: { options: [r`$(2 ; -1 ; 5)$`, r`$(5 ; -1 ; 2)$`, r`$(2 ; 1 ; 5)$`, r`$(2 ; -1 ; 0)$`], correct: 0 },
      },
      {
        ask: r`Le vecteur $\vec{s}(-2 ; 4 ; 0)$ est-il colinéaire à $\vec{u}$ ? et $\vec{v}$ est-il colinéaire à $\vec{u}$ ?`,
        steps: [r`$-2\vec{u}=(-2 ; 4 ; 0)=\vec{s}$ : $\vec{s}$ est colinéaire à $\vec{u}$.`, r`Pour $\vec{v}$ : $3=k\times 1$ donne $k=3$, mais $3\times(-2)=-6\neq 1$ : pas colinéaire.`],
        check: { options: [r`$\vec{s}$ oui, $\vec{v}$ non`, r`$\vec{s}$ non, $\vec{v}$ oui`, r`Les deux oui`, r`Les deux non`], correct: 0 },
      },
    ],
  },

  [`${VE}_p05`]: {
    id: `${VE}_p05_devoir`,
    statement: CUBE + r` L’arête mesure $1$ et on utilise le repère orthonormé $(A ; \overrightarrow{AB}, \overrightarrow{AD}, \overrightarrow{AE})$. On note $I$ le milieu de $[CG]$.`,
    questions: [
      {
        ask: r`Quelles sont les coordonnées du point $F$ ?`,
        steps: [r`$\overrightarrow{AF}=\overrightarrow{AB}+\overrightarrow{BF}=\overrightarrow{AB}+\overrightarrow{AE}$.`, r`Donc $F(1 ; 0 ; 1)$.`],
        check: { options: [r`$(1 ; 0 ; 1)$`, r`$(1 ; 1 ; 0)$`, r`$(0 ; 1 ; 1)$`, r`$(1 ; 1 ; 1)$`], correct: 0 },
      },
      {
        ask: r`Quelles sont les coordonnées de $I$, milieu de $[CG]$ ?`,
        steps: [r`$C(1 ; 1 ; 0)$ et $G(1 ; 1 ; 1)$.`, r`$I\left(1 ; 1 ; \dfrac{1}{2}\right)$ ; sa cote est $\dfrac{1}{2}$.`],
        check: { options: [r`$\left(1 ; 1 ; \dfrac{1}{2}\right)$`, r`$\left(\dfrac{1}{2} ; 1 ; 1\right)$`, r`$\left(1 ; \dfrac{1}{2} ; 1\right)$`, r`$(1 ; 1 ; 1)$`], correct: 0 },
      },
      {
        ask: r`Calcule les coordonnées du vecteur $\overrightarrow{EC}$.`,
        steps: [r`$E(0 ; 0 ; 1)$ et $C(1 ; 1 ; 0)$.`, r`$\overrightarrow{EC}=(1-0 ; 1-0 ; 0-1)=(1 ; 1 ; -1)$.`],
        check: { options: [r`$(1 ; 1 ; -1)$`, r`$(-1 ; -1 ; 1)$`, r`$(1 ; 1 ; 1)$`, r`$(1 ; -1 ; 1)$`], correct: 0 },
      },
      {
        ask: r`Le triplet $(\overrightarrow{AB}, \overrightarrow{AD}, 2\overrightarrow{AE})$ est-il une base orthonormée ?`,
        steps: [r`Les trois vecteurs sont deux à deux orthogonaux : la base est orthogonale.`, r`Mais $2\overrightarrow{AE}$ a pour norme $2$, pas $1$ : elle n’est pas orthonormée.`],
        check: { options: [r`Orthogonale, mais pas orthonormée`, r`Orthonormée`, r`Ni orthogonale ni orthonormée`, r`Ce n’est pas une base`], correct: 0 },
      },
    ],
  },

  [`${VE}_p06`]: {
    id: `${VE}_p06_devoir`,
    statement: r`Dans une base orthonormée de l’espace, on considère $\vec{u}(2 ; -1 ; 3)$, $\vec{v}(1 ; 4 ; 2)$ et $\vec{w}(3 ; 0 ; -2)$. Par ailleurs, $ABCDEFGH$ est un cube d’arête $3$, de face inférieure $ABCD$ et de face supérieure $EFGH$, avec $E$ au-dessus de $A$, $F$ au-dessus de $B$ et $G$ au-dessus de $C$.`,
    questions: [
      {
        ask: r`Calcule $\vec{u}\cdot\vec{v}$.`,
        steps: [r`On ajoute les produits des coordonnées de même rang.`, r`$2\times 1+(-1)\times 4+3\times 2=2-4+6=4$.`],
        check: { options: [r`$4$`, r`$12$`, r`$-4$`, r`$8$`], correct: 0 },
      },
      {
        ask: r`Calcule la norme de $\vec{u}$.`,
        steps: [r`$\|\vec{u}\|^2=2^2+(-1)^2+3^2=4+1+9=14$.`, r`$\|\vec{u}\|=\sqrt{14}$.`],
        check: { options: [r`$\sqrt{14}$`, r`$14$`, r`$4$`, r`$\sqrt{12}$`], correct: 0 },
      },
      {
        ask: r`Les vecteurs $\vec{u}$ et $\vec{w}$ sont-ils orthogonaux ?`,
        steps: [r`$\vec{u}\cdot\vec{w}=2\times 3+(-1)\times 0+3\times(-2)=6+0-6$.`, r`$\vec{u}\cdot\vec{w}=0$ : ils sont orthogonaux.`],
        check: { options: [r`Oui, leur produit scalaire est nul`, r`Non, leur produit scalaire vaut $12$`, r`Non, ils sont colinéaires`, r`Oui, car $\vec{w}$ a une coordonnée nulle`], correct: 0 },
      },
      {
        ask: r`Dans le cube d’arête $3$, calcule $\overrightarrow{AB}\cdot\overrightarrow{AG}$.`,
        steps: [r`$\overrightarrow{AG}=\overrightarrow{AB}+\overrightarrow{BC}+\overrightarrow{CG}$, et $\overrightarrow{BC}$, $\overrightarrow{CG}$ sont orthogonaux à $\overrightarrow{AB}$.`, r`$\overrightarrow{AB}\cdot\overrightarrow{AG}=AB^2+0+0=9$.`],
        check: { options: [r`$9$`, r`$27$`, r`$0$`, r`$3\sqrt{3}$`], correct: 0 },
      },
    ],
  },

  [`${VE}_p07`]: {
    id: `${VE}_p07_devoir`,
    statement: r`Dans un repère orthonormé de l’espace, on considère les points $A(1 ; 2 ; -1)$, $B(3 ; 0 ; 0)$ et $C(2 ; 4 ; 1)$.`,
    questions: [
      {
        ask: r`Calcule les coordonnées de $\overrightarrow{AB}$ et la distance $AB$.`,
        steps: [r`$\overrightarrow{AB}=(3-1 ; 0-2 ; 0+1)=(2 ; -2 ; 1)$.`, r`$AB=\sqrt{4+4+1}=\sqrt{9}=3$.`],
        check: { options: [r`$(2 ; -2 ; 1)$ ; $AB=3$`, r`$(2 ; -2 ; -1)$ ; $AB=3$`, r`$(2 ; 2 ; 1)$ ; $AB=9$`, r`$(4 ; 2 ; -1)$ ; $AB=\sqrt{21}$`], correct: 0 },
      },
      {
        ask: r`Calcule la distance $AC$.`,
        steps: [r`$\overrightarrow{AC}=(1 ; 2 ; 2)$.`, r`$AC=\sqrt{1+4+4}=3$.`],
        check: { options: [r`$3$`, r`$\sqrt{5}$`, r`$9$`, r`$5$`], correct: 0 },
      },
      {
        ask: r`Calcule $\overrightarrow{AB}\cdot\overrightarrow{AC}$. Quelle est la nature du triangle $ABC$ ?`,
        steps: [r`$\overrightarrow{AB}\cdot\overrightarrow{AC}=2\times 1+(-2)\times 2+1\times 2=0$ : angle droit en $A$.`, r`Avec $AB=AC=3$, le triangle est rectangle isocèle en $A$.`],
        check: { options: [r`$0$ ; rectangle isocèle en $A$`, r`$0$ ; équilatéral`, r`$2$ ; isocèle en $A$`, r`$-2$ ; quelconque`], correct: 0 },
      },
      {
        ask: r`Calcule $BC$ de deux façons.`,
        steps: [r`Pythagore : $BC^2=3^2+3^2=18$, donc $BC=3\sqrt{2}$.`, r`Contrôle : $\overrightarrow{BC}=(-1 ; 4 ; 1)$ et $1+16+1=18$.`],
        check: { options: [r`$3\sqrt{2}$`, r`$6$`, r`$\sqrt{6}$`, r`$18$`], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 1re C — Leçon 17 : Statistiques
  // ===========================================================================
  [`${ST}_p01`]: {
    id: `${ST}_p01_devoir`,
    statement: r`Une série statistique est regroupée en quatre classes : $[0 ; 10[$ d’effectif $8$, $[10 ; 30[$ d’effectif $24$, $[30 ; 40[$ d’effectif $18$ et $[40 ; 60[$ d’effectif $10$.`,
    questions: [
      {
        ask: r`Donne l’amplitude et le centre de la classe $[10 ; 30[$.`,
        steps: [r`Amplitude : $30-10=20$.`, r`Centre : $\dfrac{10+30}{2}=20$.`],
        check: { options: [r`Amplitude $20$ ; centre $20$`, r`Amplitude $10$ ; centre $20$`, r`Amplitude $20$ ; centre $15$`, r`Amplitude $30$ ; centre $10$`], correct: 0 },
      },
      {
        ask: r`Calcule la densité de la classe $[30 ; 40[$.`,
        steps: [r`Densité $=\dfrac{\text{effectif}}{\text{amplitude}}=\dfrac{18}{10}$.`, r`$=1{,}8$.`],
        check: { options: [r`$1{,}8$`, r`$18$`, r`$0{,}45$`, r`$0{,}9$`], correct: 0 },
      },
      {
        ask: r`Calcule la densité des classes $[0 ; 10[$, $[10 ; 30[$ et $[40 ; 60[$.`,
        steps: [r`$\dfrac{8}{10}=0{,}8$ ; $\dfrac{24}{20}=1{,}2$.`, r`$\dfrac{10}{20}=0{,}5$.`],
        check: { options: [r`$0{,}8$ ; $1{,}2$ ; $0{,}5$`, r`$0{,}8$ ; $2{,}4$ ; $1$`, r`$8$ ; $24$ ; $10$`, r`$0{,}8$ ; $1{,}2$ ; $0{,}25$`], correct: 0 },
      },
      {
        ask: r`Quelle classe est la plus « concentrée » ? Est-ce celle de plus grand effectif ?`,
        steps: [r`La plus grande densité est $1{,}8$, pour $[30 ; 40[$.`, r`Le plus grand effectif ($24$) est celui de $[10 ; 30[$ : avec des amplitudes différentes, on compare les densités.`],
        check: { options: [r`$[30 ; 40[$ ; non`, r`$[10 ; 30[$ ; oui`, r`$[40 ; 60[$ ; non`, r`$[0 ; 10[$ ; oui`], correct: 0 },
      },
    ],
  },

  [`${ST}_p02`]: {
    id: `${ST}_p02_devoir`,
    statement: r`Partie A : les notes de $40$ élèves sont regroupées en classes de même amplitude : $[0 ; 4[$ d’effectif $5$, $[4 ; 8[$ d’effectif $12$, $[8 ; 12[$ d’effectif $15$ et $[12 ; 16[$ d’effectif $8$. Partie B : une autre série a deux classes, $[0 ; 10[$ d’effectif $20$ et $[10 ; 15[$ d’effectif $15$.`,
    questions: [
      {
        ask: r`Partie A : quelle est la classe modale ?`,
        steps: [r`Les classes ont toutes l’amplitude $4$ : on compare directement les effectifs.`, r`L’effectif maximal est $15$ : la classe modale est $[8 ; 12[$.`],
        check: { options: [r`$[8 ; 12[$`, r`$[4 ; 8[$`, r`$[12 ; 16[$`, r`$[0 ; 4[$`], correct: 0 },
      },
      {
        ask: r`Partie A : calcule la somme des produits des effectifs par les centres.`,
        steps: [r`Centres : $2$, $6$, $10$, $14$.`, r`$5\times 2+12\times 6+15\times 10+8\times 14=10+72+150+112=344$.`],
        check: { options: [r`$344$`, r`$320$`, r`$360$`, r`$296$`], correct: 0 },
      },
      {
        ask: r`Partie A : calcule la moyenne de la série.`,
        steps: [r`$\bar{x}=\dfrac{344}{40}$.`, r`$\bar{x}=8{,}6$.`],
        check: { options: [r`$8{,}6$`, r`$8{,}0$`, r`$86$`, r`$10$`], correct: 0 },
      },
      {
        ask: r`Partie B : quelle est la classe modale ?`,
        steps: [r`Densités : $\dfrac{20}{10}=2$ et $\dfrac{15}{5}=3$.`, r`La densité maximale est $3$ : la classe modale est $[10 ; 15[$, malgré son plus petit effectif.`],
        check: { options: [r`$[10 ; 15[$`, r`$[0 ; 10[$`, r`Les deux`, r`Aucune`], correct: 0 },
      },
    ],
  },

  [`${ST}_p03`]: {
    id: `${ST}_p03_devoir`,
    statement: r`Une série de $80$ valeurs est regroupée en classes : $[0 ; 5[$ d’effectif $10$, $[5 ; 10[$ d’effectif $22$, $[10 ; 15[$ d’effectif $28$ et $[15 ; 20[$ d’effectif $20$. On donne les résultats arrondis au centième.`,
    questions: [
      {
        ask: r`Donne les effectifs cumulés croissants.`,
        steps: [r`$10$, puis $10+22=32$, puis $32+28=60$.`, r`Puis $60+20=80$.`],
        check: { options: [r`$10$ ; $32$ ; $60$ ; $80$`, r`$10$ ; $22$ ; $28$ ; $20$`, r`$10$ ; $32$ ; $50$ ; $80$`, r`$80$ ; $70$ ; $48$ ; $20$`], correct: 0 },
      },
      {
        ask: r`Dans quelle classe se trouve la médiane ? Calcule-la par interpolation linéaire.`,
        steps: [r`Rang $40$ : entre $32$ et $60$, donc dans $[10 ; 15[$.`, r`$Me=10+5\times\dfrac{40-32}{60-32}=10+\dfrac{40}{28}\approx 11{,}43$.`],
        check: { options: [r`$[10 ; 15[$ ; environ $11{,}43$`, r`$[5 ; 10[$ ; environ $8{,}64$`, r`$[10 ; 15[$ ; environ $12{,}5$`, r`$[10 ; 15[$ ; environ $11{,}67$`], correct: 0 },
      },
      {
        ask: r`Calcule le premier quartile.`,
        steps: [r`Rang $20$ : entre $10$ et $32$, donc dans $[5 ; 10[$.`, r`$Q_1=5+5\times\dfrac{20-10}{32-10}=5+\dfrac{50}{22}\approx 7{,}27$.`],
        check: { options: [r`Environ $7{,}27$`, r`Environ $5{,}45$`, r`$10$`, r`Environ $7{,}5$`], correct: 0 },
      },
      {
        ask: r`Détermine le troisième quartile.`,
        steps: [r`Rang $60$ : c’est exactement l’effectif cumulé atteint à la fin de $[10 ; 15[$.`, r`$Q_3=15$.`],
        check: { options: [r`$15$`, r`$17{,}5$`, r`$12{,}5$`, r`$16$`], correct: 0 },
      },
    ],
  },

  [`${ST}_p04`]: {
    id: `${ST}_p04_devoir`,
    statement: r`Une série est donnée en fréquences : $[0 ; 2[$ de fréquence $0{,}10$, $[2 ; 6[$ de fréquence $0{,}40$, $[6 ; 8[$ de fréquence $0{,}30$ et $[8 ; 12[$ de fréquence $0{,}20$. On veut construire son histogramme des fréquences.`,
    questions: [
      {
        ask: r`Quelle est la hauteur du rectangle de la classe $[2 ; 6[$ ?`,
        steps: [r`La hauteur est la densité : fréquence divisée par l’amplitude.`, r`$\dfrac{0{,}40}{4}=0{,}10$.`],
        check: { options: [r`$0{,}10$`, r`$0{,}40$`, r`$1{,}6$`, r`$0{,}20$`], correct: 0 },
      },
      {
        ask: r`Quel rectangle est le plus haut ? Est-ce la classe de plus grande fréquence ?`,
        steps: [r`Densités : $0{,}05$ ; $0{,}10$ ; $0{,}15$ ; $0{,}05$.`, r`Le plus haut est celui de $[6 ; 8[$ ; la plus grande fréquence est celle de $[2 ; 6[$ : non.`],
        check: { options: [r`$[6 ; 8[$ ; non`, r`$[2 ; 6[$ ; oui`, r`$[8 ; 12[$ ; non`, r`$[6 ; 8[$ ; oui`], correct: 0 },
      },
      {
        ask: r`Quel point du polygone des fréquences correspond à la classe $[6 ; 8[$ ?`,
        steps: [r`On prend le milieu du côté supérieur du rectangle.`, r`Abscisse : le centre $7$ ; ordonnée : la hauteur $0{,}15$ ; point $(7 ; 0{,}15)$.`],
        check: { options: [r`$(7 ; 0{,}15)$`, r`$(7 ; 0{,}30)$`, r`$(6 ; 0{,}15)$`, r`$(8 ; 0{,}30)$`], correct: 0 },
      },
      {
        ask: r`Calcule les fréquences cumulées croissantes et lis la médiane sur la courbe cumulative.`,
        steps: [r`$0{,}10$ ; $0{,}50$ ; $0{,}80$ ; $1$.`, r`La courbe passe par $(6 ; 0{,}5)$ : la médiane vaut $6$.`],
        check: { options: [r`La médiane vaut $6$`, r`La médiane vaut $4$`, r`La médiane vaut $7$`, r`La médiane vaut $0{,}5$`], correct: 0 },
      },
    ],
  },

  [`${ST}_p05`]: {
    id: `${ST}_p05_devoir`,
    statement: r`Le temps de trajet de $20$ élèves, en minutes, est regroupé en classes : $[0 ; 10[$ d’effectif $4$, $[10 ; 20[$ d’effectif $10$ et $[20 ; 30[$ d’effectif $6$.`,
    questions: [
      {
        ask: r`Calcule le temps moyen $\bar{x}$.`,
        steps: [r`Centres $5$, $15$, $25$ : $4\times 5+10\times 15+6\times 25=20+150+150=320$.`, r`$\bar{x}=\dfrac{320}{20}=16$ minutes.`],
        check: { options: [r`$16$ minutes`, r`$15$ minutes`, r`$320$ minutes`, r`$18$ minutes`], correct: 0 },
      },
      {
        ask: r`Calcule $\dfrac{1}{20}\sum n_i c_i^2$, la moyenne des carrés des centres.`,
        steps: [r`$4\times 25+10\times 225+6\times 625=100+2\ 250+3\ 750=6\ 100$.`, r`$\dfrac{6\ 100}{20}=305$.`],
        check: { options: [r`$305$`, r`$6\ 100$`, r`$256$`, r`$275$`], correct: 0 },
      },
      {
        ask: r`Calcule la variance $V$.`,
        steps: [r`$V=\dfrac{1}{20}\sum n_i c_i^2-\bar{x}^2=305-16^2$.`, r`$V=305-256=49$.`],
        check: { options: [r`$49$`, r`$289$`, r`$305$`, r`$7$`], correct: 0 },
      },
      {
        ask: r`Calcule l’écart type $\sigma$.`,
        steps: [r`$\sigma=\sqrt{V}=\sqrt{49}$.`, r`$\sigma=7$ minutes.`],
        check: { options: [r`$7$ minutes`, r`$49$ minutes`, r`$24{,}5$ minutes`, r`$4$ minutes`], correct: 0 },
      },
    ],
  },

  [`${ST}_p06`]: {
    id: `${ST}_p06_devoir`,
    statement: r`Une série de $20$ valeurs est regroupée en classes : $[0 ; 10[$ d’effectif $6$, $[10 ; 20[$ d’effectif $8$ et $[20 ; 30[$ d’effectif $6$.`,
    questions: [
      {
        ask: r`Calcule la moyenne de la série.`,
        steps: [r`$6\times 5+8\times 15+6\times 25=30+120+150=300$.`, r`$\bar{x}=\dfrac{300}{20}=15$.`],
        check: { options: [r`$15$`, r`$10$`, r`$16$`, r`$300$`], correct: 0 },
      },
      {
        ask: r`Calcule l’écart absolu moyen $e_m$.`,
        steps: [r`Écarts absolus des centres à $15$ : $10$, $0$, $10$ ; $\sum n_i|c_i-\bar{x}|=60+0+60=120$.`, r`$e_m=\dfrac{120}{20}=6$.`],
        check: { options: [r`$6$`, r`$10$`, r`$0$`, r`$120$`], correct: 0 },
      },
      {
        ask: r`Calcule le premier quartile $Q_1$ et le troisième quartile $Q_3$ par interpolation linéaire.`,
        steps: [r`Cumulés : $6$, $14$, $20$. Rang $5$ dans $[0 ; 10[$ : $Q_1=10\times\dfrac{5}{6}=\dfrac{25}{3}\approx 8{,}33$.`, r`Rang $15$ dans $[20 ; 30[$ : $Q_3=20+10\times\dfrac{15-14}{6}=\dfrac{65}{3}\approx 21{,}67$.`],
        check: { options: [r`$Q_1\approx 8{,}33$ ; $Q_3\approx 21{,}67$`, r`$Q_1=5$ ; $Q_3=25$`, r`$Q_1\approx 8{,}33$ ; $Q_3=20$`, r`$Q_1=10$ ; $Q_3=20$`], correct: 0 },
      },
      {
        ask: r`Calcule l’écart interquartile et interprète-le.`,
        steps: [r`$Q_3-Q_1=\dfrac{65}{3}-\dfrac{25}{3}=\dfrac{40}{3}\approx 13{,}33$.`, r`La moitié centrale des valeurs est comprise dans un intervalle de largeur environ $13{,}33$.`],
        check: { options: [r`Environ $13{,}33$ ; largeur de la moitié centrale`, r`$30$ ; étendue de la série`, r`$6$ ; distance moyenne à la moyenne`, r`Environ $13{,}33$ ; moyenne de la série`], correct: 0 },
      },
    ],
  },

  [`${ST}_p07`]: {
    id: `${ST}_p07_devoir`,
    statement: r`Une coopérative remplit des sacs de $25$ kg. Une machine est retenue si trois conditions sont réunies : moyenne entre $24{,}8$ et $25{,}2$ kg, écart type inférieur à $0{,}5$ kg, et au moins $85$ % des sacs dans l’intervalle $[24{,}7 ; 25{,}3]$. La machine A a une moyenne de $24{,}96$ kg, un écart type de $0{,}31$ kg et $88$ % de sacs dans l’intervalle. Pour la machine B, $50$ sacs donnent : $[24{,}5 ; 24{,}7[$ : $5$ sacs ; $[24{,}7 ; 24{,}9[$ : $10$ ; $[24{,}9 ; 25{,}1[$ : $20$ ; $[25{,}1 ; 25{,}3[$ : $10$ ; $[25{,}3 ; 25{,}5[$ : $5$.`,
    questions: [
      {
        ask: r`Calcule la moyenne de la machine B.`,
        steps: [r`Centres : $24{,}6$ ; $24{,}8$ ; $25$ ; $25{,}2$ ; $25{,}4$, d’effectifs symétriques $5$, $10$, $20$, $10$, $5$.`, r`$\dfrac{5\times 24{,}6+10\times 24{,}8+20\times 25+10\times 25{,}2+5\times 25{,}4}{50}=\dfrac{1\ 250}{50}=25$ kg.`],
        check: { options: [r`$25$ kg`, r`$24{,}9$ kg`, r`$25{,}1$ kg`, r`$24{,}96$ kg`], correct: 0 },
      },
      {
        ask: r`Calcule l’écart type de la machine B.`,
        steps: [r`Écarts à $25$ : $\pm 0{,}4$ et $\pm 0{,}2$ ; $\sum n_i(c_i-25)^2=2\times 5\times 0{,}16+2\times 10\times 0{,}04=1{,}6+0{,}8=2{,}4$.`, r`$V=\dfrac{2{,}4}{50}=0{,}048$ et $\sigma=\sqrt{0{,}048}\approx 0{,}22$ kg.`],
        check: { options: [r`Environ $0{,}22$ kg`, r`Environ $0{,}048$ kg`, r`Environ $0{,}49$ kg`, r`$2{,}4$ kg`], correct: 0 },
      },
      {
        ask: r`Quelle proportion des sacs de B est dans l’intervalle $[24{,}7 ; 25{,}3]$ ?`,
        steps: [r`Les bornes coïncident avec des bornes de classes : on prend les classes de $24{,}7$ à $25{,}3$.`, r`$10+20+10=40$ sacs sur $50$, soit $80$ %.`],
        check: { options: [r`$80$ %`, r`$90$ %`, r`$40$ %`, r`$100$ %`], correct: 0 },
      },
      {
        ask: r`Quelle machine faut-il retenir ?`,
        steps: [r`B : moyenne et écart type conformes, mais $80$ % $<85$ % : B n’est pas retenue.`, r`A : $24{,}96$ est dans l’intervalle, $0{,}31<0{,}5$ et $88$ % $\geq 85$ % : on retient A.`],
        check: { options: [r`La machine A`, r`La machine B`, r`Les deux`, r`Aucune`], correct: 0 },
      },
    ],
  },

  // 1re D : fichier séparé (premiere_d_maths.ts), même paquet.
  ...DEVOIRS_1D,
  // 1re A : fichier séparé (premiere_a_maths.ts), même paquet.
  ...DEVOIRS_1A,
};
