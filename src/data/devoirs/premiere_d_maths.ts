/**
 * « Exercices type devoir » des mini-leçons de maths de 1re D (fondateur, 2026-12-13).
 * Fusionné dans DEVOIRS de premiere_maths.ts (même paquet premiere_maths).
 * Règles : données NOUVELLES (jamais celles de la fiche), énoncé autonome, chaque résultat recalculé,
 * puis `npm run check:cours`.
 */
import type { DevoirExercise } from '../../lib/curriculum/types';

const D1 = 'premiere_d_maths_numerique_l01_equations_inequations_second_degre';
const D2 = 'premiere_d_maths_numerique_l02_denombrement';
/** Texte brut : les « \ » du LaTeX s'écrivent une seule fois. */
const r = String.raw;

export const DEVOIRS_1D: Record<string, DevoirExercise> = {
  // ===========================================================================
  // 1re D — Leçon 1 : Équations et inéquations du second degré dans ℝ
  // ===========================================================================
  [`${D1}_p01`]: {
    id: `${D1}_p01_devoir`,
    statement: r`On considère les polynômes $P(x)=2x^2-5x-3$, $Q(x)=9x^2-12x+4$ et $R(x)=x^2+x+3$.`,
    questions: [
      {
        ask: r`Calcule le discriminant de $P$.`,
        steps: [r`$a=2$, $b=-5$, $c=-3$.`, r`$\Delta=(-5)^2-4\times 2\times(-3)=25+24=49$.`],
        check: { options: [r`$49$`, r`$1$`, r`$-49$`, r`$31$`], correct: 0 },
      },
      {
        ask: r`Détermine les zéros de $P$.`,
        steps: [r`$\sqrt{\Delta}=7$ : $x_1=\dfrac{5-7}{4}=-\dfrac{1}{2}$.`, r`$x_2=\dfrac{5+7}{4}=3$.`],
        check: { options: [r`$-\dfrac{1}{2}$ et $3$`, r`$\dfrac{1}{2}$ et $-3$`, r`$-1$ et $6$`, r`$-3$ et $\dfrac{1}{2}$`], correct: 0 },
      },
      {
        ask: r`Écris la forme factorisée de $P(x)$.`,
        steps: [r`$P(x)=a(x-x_1)(x-x_2)$ avec $a=2$.`, r`$P(x)=2\left(x+\dfrac{1}{2}\right)(x-3)$.`],
        check: { options: [r`$2\left(x+\dfrac{1}{2}\right)(x-3)$`, r`$\left(x+\dfrac{1}{2}\right)(x-3)$`, r`$2\left(x-\dfrac{1}{2}\right)(x+3)$`, r`$(2x-1)(x+3)$`], correct: 0 },
      },
      {
        ask: r`Combien de zéros ont $Q$ et $R$ ?`,
        steps: [r`$Q$ : $\Delta=144-144=0$, un zéro double $\dfrac{12}{18}=\dfrac{2}{3}$.`, r`$R$ : $\Delta=1-12=-11<0$, aucun zéro.`],
        check: { options: [r`$Q$ : un zéro double $\dfrac{2}{3}$ ; $R$ : aucun`, r`$Q$ : deux zéros ; $R$ : aucun`, r`$Q$ : aucun ; $R$ : deux zéros`, r`$Q$ : un zéro double $-\dfrac{2}{3}$ ; $R$ : un zéro`], correct: 0 },
      },
    ],
  },

  [`${D1}_p02`]: {
    id: `${D1}_p02_devoir`,
    statement: r`Résous dans $\mathbb{R}$ les équations $(E_1) : x^2-2x-15=0$, $(E_2) : 4x^2+4x+1=0$, $(E_3) : -x^2+2x-5=0$ et étudie $(E_4) : 3x^2+7x-11=0$.`,
    questions: [
      {
        ask: r`Résous $(E_1)$.`,
        steps: [r`$\Delta=4+60=64$, $\sqrt{\Delta}=8$.`, r`$x=\dfrac{2-8}{2}=-3$ ou $x=\dfrac{2+8}{2}=5$ : $S=\{-3 ; 5\}$.`],
        check: { options: [r`$\{-3 ; 5\}$`, r`$\{3 ; -5\}$`, r`$\{-5 ; 3\}$`, r`$\emptyset$`], correct: 0 },
      },
      {
        ask: r`Résous $(E_2)$.`,
        steps: [r`$\Delta=16-16=0$ : une solution double.`, r`$x_0=\dfrac{-4}{8}=-\dfrac{1}{2}$ : $S=\left\{-\dfrac{1}{2}\right\}$.`],
        check: { options: [r`$\left\{-\dfrac{1}{2}\right\}$`, r`$\left\{\dfrac{1}{2}\right\}$`, r`$\{-1\}$`, r`$\emptyset$`], correct: 0 },
      },
      {
        ask: r`Résous $(E_3)$.`,
        steps: [r`$\Delta=4-4\times(-1)\times(-5)=4-20=-16$.`, r`$\Delta<0$ : aucune solution, $S=\emptyset$.`],
        check: { options: [r`$\emptyset$`, r`$\{1\}$`, r`$\{-1 ; 5\}$`, r`$\mathbb{R}$`], correct: 0 },
      },
      {
        ask: r`Sans calculer $\Delta$, combien de solutions a $(E_4)$ ?`,
        steps: [r`$a=3>0$ et $c=-11<0$ sont de signes contraires.`, r`Donc $\Delta>0$ : deux solutions distinctes.`],
        check: { options: [r`Deux solutions distinctes`, r`Une solution double`, r`Aucune solution`, r`On ne peut pas savoir sans calcul`], correct: 0 },
      },
    ],
  },

  [`${D1}_p03`]: {
    id: `${D1}_p03_devoir`,
    statement: r`On utilise les relations entre coefficients et solutions : $x_1+x_2=-\dfrac{b}{a}$ et $x_1x_2=\dfrac{c}{a}$.`,
    questions: [
      {
        ask: r`L’équation $3x^2+6x-2=0$ a deux solutions. Donne leur somme et leur produit.`,
        steps: [r`$S=-\dfrac{6}{3}=-2$.`, r`$P=\dfrac{-2}{3}=-\dfrac{2}{3}$.`],
        check: { options: [r`$S=-2$ ; $P=-\dfrac{2}{3}$`, r`$S=2$ ; $P=-\dfrac{2}{3}$`, r`$S=-2$ ; $P=\dfrac{2}{3}$`, r`$S=6$ ; $P=-2$`], correct: 0 },
      },
      {
        ask: r`L’équation $x^2-7x+10=0$ admet $2$ pour solution. Trouve l’autre sans calculer $\Delta$.`,
        steps: [r`La somme des solutions vaut $7$.`, r`$2+x_2=7$, donc $x_2=5$ (contrôle : $2\times 5=10$).`],
        check: { options: [r`$5$`, r`$-5$`, r`$9$`, r`$-9$`], correct: 0 },
      },
      {
        ask: r`Trouve deux nombres de somme $9$ et de produit $14$.`,
        steps: [r`$S^2-4P=81-56=25\geq 0$ : ils existent.`, r`Ce sont les solutions de $x^2-9x+14=0$ : $\dfrac{9\pm 5}{2}$, soit $2$ et $7$.`],
        check: { options: [r`$2$ et $7$`, r`$-2$ et $-7$`, r`$3$ et $6$`, r`$1$ et $14$`], correct: 0 },
      },
      {
        ask: r`Existe-t-il deux réels de somme $4$ et de produit $5$ ?`,
        steps: [r`$S^2-4P=16-20=-4$.`, r`$-4<0$ : il n’existe pas de tels réels.`],
        check: { options: [r`Non, car $S^2-4P<0$`, r`Oui : $1$ et $5$`, r`Oui : $-1$ et $5$`, r`Oui : $2$ et $2$`], correct: 0 },
      },
    ],
  },

  [`${D1}_p04`]: {
    id: `${D1}_p04_devoir`,
    statement: r`On considère $P(x)=-x^2+2x+8$ et $R(x)=3x^2-x+1$.`,
    questions: [
      {
        ask: r`Détermine les zéros de $P$.`,
        steps: [r`$\Delta=4+32=36$, $\sqrt{\Delta}=6$.`, r`$x=\dfrac{-2+6}{-2}=-2$ et $x=\dfrac{-2-6}{-2}=4$.`],
        check: { options: [r`$-2$ et $4$`, r`$2$ et $-4$`, r`$-4$ et $2$`, r`$-1$ et $8$`], correct: 0 },
      },
      {
        ask: r`Quel est le signe de $P(x)$ sur $]-2 ; 4[$ ?`,
        steps: [r`Entre les racines, le signe est celui de $-a$.`, r`$a=-1$, donc $-a=1>0$ : $P(x)>0$ sur $]-2 ; 4[$.`],
        check: { options: [r`Positif`, r`Négatif`, r`Nul`, r`Il change de signe en $1$`], correct: 0 },
      },
      {
        ask: r`Quel est le signe de $P(5)$ ? Vérifie par le calcul.`,
        steps: [r`$5$ est à l’extérieur des racines : signe de $a$, négatif.`, r`$P(5)=-25+10+8=-7<0$.`],
        check: { options: [r`Négatif : $P(5)=-7$`, r`Positif : $P(5)=7$`, r`Nul`, r`Positif : $P(5)=43$`], correct: 0 },
      },
      {
        ask: r`Quel est le signe de $R(x)$ ?`,
        steps: [r`$\Delta=1-12=-11<0$ : $R$ n’a pas de zéro.`, r`$R$ garde le signe de $a=3$ : $R(x)>0$ pour tout réel $x$.`],
        check: { options: [r`Strictement positif sur $\mathbb{R}$`, r`Strictement négatif sur $\mathbb{R}$`, r`Positif sauf en un point`, r`Il change de signe`], correct: 0 },
      },
    ],
  },

  [`${D1}_p05`]: {
    id: `${D1}_p05_devoir`,
    statement: r`Résous dans $\mathbb{R}$ les inéquations $(I_1) : x^2-x-6\leq 0$, $(I_2) : -2x^2+5x-2>0$, $(I_3) : x^2+6x+9>0$ et $(I_4) : -x^2+x-1\geq 0$.`,
    questions: [
      {
        ask: r`Résous $(I_1)$.`,
        steps: [r`$\Delta=1+24=25$ : zéros $-2$ et $3$ ; $a>0$, donc négatif entre les racines.`, r`Inégalité large : bornes comprises, $S=[-2 ; 3]$.`],
        check: { options: [r`$[-2 ; 3]$`, r`$]-2 ; 3[$`, r`$]-\infty ; -2]\cup[3 ; +\infty[$`, r`$[-3 ; 2]$`], correct: 0 },
      },
      {
        ask: r`Résous $(I_2)$.`,
        steps: [r`$\Delta=25-16=9$ : zéros $\dfrac{-5+3}{-4}=\dfrac{1}{2}$ et $\dfrac{-5-3}{-4}=2$.`, r`$a<0$ : positif entre les racines ; inégalité stricte : $S=\left]\dfrac{1}{2} ; 2\right[$.`],
        check: { options: [r`$\left]\dfrac{1}{2} ; 2\right[$`, r`$\left[\dfrac{1}{2} ; 2\right]$`, r`$\left]-\infty ; \dfrac{1}{2}\right[\cup]2 ; +\infty[$`, r`$\left]-2 ; -\dfrac{1}{2}\right[$`], correct: 0 },
      },
      {
        ask: r`Résous $(I_3)$.`,
        steps: [r`$x^2+6x+9=(x+3)^2$ : $\Delta=0$, zéro double $-3$.`, r`Strictement positif sauf en $-3$ : $S=\mathbb{R}\setminus\{-3\}$.`],
        check: { options: [r`$\mathbb{R}\setminus\{-3\}$`, r`$\mathbb{R}$`, r`$\{-3\}$`, r`$\emptyset$`], correct: 0 },
      },
      {
        ask: r`Résous $(I_4)$.`,
        steps: [r`$\Delta=1-4=-3<0$ et $a=-1<0$ : le polynôme est toujours strictement négatif.`, r`Il n’est jamais positif ou nul : $S=\emptyset$.`],
        check: { options: [r`$\emptyset$`, r`$\mathbb{R}$`, r`$\{1\}$`, r`$[0 ; 1]$`], correct: 0 },
      },
    ],
  },

  [`${D1}_p06`]: {
    id: `${D1}_p06_devoir`,
    statement: r`On veut résoudre dans $\mathbb{R}$ les équations bicarrées $(E) : x^4-5x^2+4=0$ et $(F) : x^4+3x^2-4=0$.`,
    questions: [
      {
        ask: r`En posant $X=x^2$, quelle équation obtient-on à partir de $(E)$ ?`,
        steps: [r`$x^4=(x^2)^2=X^2$.`, r`$(E)$ devient $X^2-5X+4=0$.`],
        check: { options: [r`$X^2-5X+4=0$`, r`$X^4-5X^2+4=0$`, r`$X^2-5X^2+4=0$`, r`$2X-5X+4=0$`], correct: 0 },
      },
      {
        ask: r`Résous cette équation en $X$.`,
        steps: [r`$\Delta=25-16=9$.`, r`$X=\dfrac{5-3}{2}=1$ ou $X=\dfrac{5+3}{2}=4$.`],
        check: { options: [r`$X=1$ ou $X=4$`, r`$X=-1$ ou $X=-4$`, r`$X=2$ ou $X=3$`, r`$X=1$ seulement`], correct: 0 },
      },
      {
        ask: r`Donne l’ensemble des solutions de $(E)$.`,
        steps: [r`$x^2=1$ donne $x=\pm 1$ ; $x^2=4$ donne $x=\pm 2$.`, r`$S=\{-2 ; -1 ; 1 ; 2\}$.`],
        check: { options: [r`$\{-2 ; -1 ; 1 ; 2\}$`, r`$\{1 ; 4\}$`, r`$\{1 ; 2\}$`, r`$\{-4 ; -1 ; 1 ; 4\}$`], correct: 0 },
      },
      {
        ask: r`Résous $(F)$.`,
        steps: [r`$X^2+3X-4=0$ : $\Delta=25$, $X=1$ ou $X=-4$.`, r`$x^2=-4$ est impossible ; $x^2=1$ donne $S=\{-1 ; 1\}$.`],
        check: { options: [r`$\{-1 ; 1\}$`, r`$\{-2 ; -1 ; 1 ; 2\}$`, r`$\{1 ; -4\}$`, r`$\emptyset$`], correct: 0 },
      },
    ],
  },

  [`${D1}_p07`]: {
    id: `${D1}_p07_devoir`,
    statement: r`Résous dans $\mathbb{R}$ l’équation $(E) : \sqrt{2x+3}=x$, puis les inéquations $(I) : \sqrt{x-1}<3$ et $(J) : \sqrt{x+3}\geq x+1$.`,
    questions: [
      {
        ask: r`Écris le système équivalent à $(E)$ et résous l’équation sans racine.`,
        steps: [r`$(E)$ équivaut à $x\geq 0$ et $2x+3=x^2$, soit $x^2-2x-3=0$.`, r`$\Delta=16$ : $x=-1$ ou $x=3$.`],
        check: { options: [r`$x\geq 0$ et $x^2-2x-3=0$ ; $x=-1$ ou $x=3$`, r`$x\geq 0$ et $x^2+2x+3=0$ ; aucune`, r`$2x+3\geq 0$ et $x^2=2x$ ; $x=0$ ou $x=2$`, r`$x\geq 0$ et $x^2-2x-3=0$ ; $x=1$ ou $x=-3$`], correct: 0 },
      },
      {
        ask: r`Quelle est la solution de $(E)$ ?`,
        steps: [r`$-1$ ne vérifie pas $x\geq 0$ (d’ailleurs $\sqrt{1}=1\neq -1$).`, r`$3$ convient : $\sqrt{9}=3$ ; $S=\{3\}$.`],
        check: { options: [r`$\{3\}$`, r`$\{-1 ; 3\}$`, r`$\{-1\}$`, r`$\emptyset$`], correct: 0 },
      },
      {
        ask: r`Résous $(I)$.`,
        steps: [r`$(I)$ équivaut à $x-1\geq 0$, $3\geq 0$ et $x-1<9$.`, r`$1\leq x<10$ : $S=[1 ; 10[$.`],
        check: { options: [r`$[1 ; 10[$`, r`$]-\infty ; 10[$`, r`$[1 ; 4[$`, r`$]1 ; 10]$`], correct: 0 },
      },
      {
        ask: r`Résous $(J)$.`,
        steps: [r`Cas 1 : $x+1\geq 0$ et $x+3\geq(x+1)^2$, soit $x^2+x-2\leq 0$, d’où $x\in[-1 ; 1]$.`, r`Cas 2 : $x+3\geq 0$ et $x+1\leq 0$, d’où $x\in[-3 ; -1]$. Réunion : $S=[-3 ; 1]$.`],
        check: { options: [r`$[-3 ; 1]$`, r`$[-1 ; 1]$`, r`$[-2 ; 1]$`, r`$[-3 ; -1]$`], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 1re D — Leçon 2 : Dénombrement
  // ===========================================================================
  [`${D2}_p01`]: {
    id: `${D2}_p01_devoir`,
    statement: r`On considère $A=\{a ; b ; c ; d ; e\}$ et $B=\{c ; e ; f ; g\}$. Par ailleurs, dans une classe de $40$ élèves, $22$ sont inscrits au club d’anglais, $15$ au club de sciences et $6$ aux deux clubs.`,
    questions: [
      {
        ask: r`Détermine $A\cap B$.`,
        steps: [r`On garde les éléments communs à $A$ et à $B$.`, r`$A\cap B=\{c ; e\}$.`],
        check: { options: [r`$\{c ; e\}$`, r`$\{a ; b ; d\}$`, r`$\{c ; e ; f ; g\}$`, r`$\emptyset$`], correct: 0 },
      },
      {
        ask: r`Calcule $Card(A\cup B)$.`,
        steps: [r`$Card(A\cup B)=Card(A)+Card(B)-Card(A\cap B)$.`, r`$=5+4-2=7$.`],
        check: { options: [r`$7$`, r`$9$`, r`$2$`, r`$11$`], correct: 0 },
      },
      {
        ask: r`Combien d’élèves de la classe sont inscrits à au moins un club ?`,
        steps: [r`$22+15-6$ : on retire les $6$ élèves comptés deux fois.`, r`$31$ élèves.`],
        check: { options: [r`$31$`, r`$37$`, r`$43$`, r`$25$`], correct: 0 },
      },
      {
        ask: r`Combien d’élèves ne sont inscrits à aucun club ?`,
        steps: [r`On retire de l’effectif total ceux qui sont inscrits à au moins un club.`, r`$40-31=9$ élèves.`],
        check: { options: [r`$9$`, r`$3$`, r`$18$`, r`$15$`], correct: 0 },
      },
    ],
  },

  [`${D2}_p02`]: {
    id: `${D2}_p02_devoir`,
    statement: r`On considère $E=\{1 ; 2 ; 3 ; 4 ; 5 ; 6 ; 7 ; 8 ; 9 ; 10 ; 11 ; 12\}$ et la partie $A$ des multiples de $3$ de $E$. Par ailleurs, un lycée compte $35$ élèves de 1re D, dont $12$ demi-pensionnaires.`,
    questions: [
      {
        ask: r`Donne $A$ puis son complémentaire $\bar{A}$ dans $E$.`,
        steps: [r`$A=\{3 ; 6 ; 9 ; 12\}$.`, r`$\bar{A}=\{1 ; 2 ; 4 ; 5 ; 7 ; 8 ; 10 ; 11\}$.`],
        check: { options: [r`$\bar{A}=\{1 ; 2 ; 4 ; 5 ; 7 ; 8 ; 10 ; 11\}$`, r`$\bar{A}=\{3 ; 6 ; 9 ; 12\}$`, r`$\bar{A}=\{1 ; 2 ; 4 ; 5 ; 7 ; 8\}$`, r`$\bar{A}=\{2 ; 4 ; 6 ; 8 ; 10 ; 12\}$`], correct: 0 },
      },
      {
        ask: r`Calcule $Card(\bar{A})$ par une soustraction.`,
        steps: [r`$Card(\bar{A})=Card(E)-Card(A)$.`, r`$=12-4=8$.`],
        check: { options: [r`$8$`, r`$4$`, r`$12$`, r`$16$`], correct: 0 },
      },
      {
        ask: r`Que valent $A\cap\bar{A}$ et $A\cup\bar{A}$ ?`,
        steps: [r`Aucun élément n’est à la fois dans $A$ et hors de $A$ : $A\cap\bar{A}=\emptyset$.`, r`Tout élément de $E$ est dans $A$ ou dans $\bar{A}$ : $A\cup\bar{A}=E$.`],
        check: { options: [r`$\emptyset$ et $E$`, r`$E$ et $\emptyset$`, r`$A$ et $E$`, r`$\emptyset$ et $A$`], correct: 0 },
      },
      {
        ask: r`Combien d’élèves de 1re D ne sont pas demi-pensionnaires ?`,
        steps: [r`C’est le cardinal du complémentaire dans l’ensemble des $35$ élèves.`, r`$35-12=23$ élèves.`],
        check: { options: [r`$23$`, r`$12$`, r`$47$`, r`$35$`], correct: 0 },
      },
    ],
  },

  [`${D2}_p03`]: {
    id: `${D2}_p03_devoir`,
    statement: r`On considère $A=\{1 ; 2 ; 3 ; 4\}$ et $B=\{x ; y ; z\}$. Par ailleurs, une cantine propose $3$ entrées, $4$ plats et $2$ desserts ; un menu comporte une entrée, un plat et un dessert.`,
    questions: [
      {
        ask: r`Calcule $Card(A\times B)$.`,
        steps: [r`$Card(A\times B)=Card(A)\times Card(B)$.`, r`$=4\times 3=12$.`],
        check: { options: [r`$12$`, r`$7$`, r`$64$`, r`$81$`], correct: 0 },
      },
      {
        ask: r`Le couple $(y ; 2)$ appartient-il à $A\times B$ ?`,
        steps: [r`Dans $A\times B$, le premier élément doit être dans $A$.`, r`$y\notin A$ : $(y ; 2)$ appartient à $B\times A$, pas à $A\times B$.`],
        check: { options: [r`Non, il appartient à $B\times A$`, r`Oui`, r`Oui, car l’ordre ne compte pas`, r`Non, il n’appartient à aucun des deux`], correct: 0 },
      },
      {
        ask: r`Calcule $Card(A\times A)$.`,
        steps: [r`$Card(A\times A)=Card(A)\times Card(A)$.`, r`$=4\times 4=16$.`],
        check: { options: [r`$16$`, r`$8$`, r`$12$`, r`$6$`], correct: 0 },
      },
      {
        ask: r`Combien de menus différents la cantine peut-elle proposer ?`,
        steps: [r`Un menu est un triplet (entrée ; plat ; dessert).`, r`$3\times 4\times 2=24$ menus.`],
        check: { options: [r`$24$`, r`$9$`, r`$12$`, r`$14$`], correct: 0 },
      },
    ],
  },

  [`${D2}_p04`]: {
    id: `${D2}_p04_devoir`,
    statement: r`On forme des codes et des mots où l’ordre compte et où les répétitions sont permises.`,
    questions: [
      {
        ask: r`Combien de « mots » de $3$ lettres (avec ou sans sens) peut-on former avec les $26$ lettres de l’alphabet ?`,
        steps: [r`C’est un $3$-uplet d’un ensemble à $26$ éléments.`, r`$26^3=17\ 576$.`],
        check: { options: [r`$17\ 576$`, r`$15\ 600$`, r`$2\ 600$`, r`$78$`], correct: 0 },
      },
      {
        ask: r`Combien de suites de $5$ chiffres peut-on écrire avec seulement les chiffres $0$ et $1$ ?`,
        steps: [r`$5$-uplets de l’ensemble $\{0 ; 1\}$.`, r`$2^5=32$.`],
        check: { options: [r`$32$`, r`$10$`, r`$25$`, r`$120$`], correct: 0 },
      },
      {
        ask: r`Avec $E=\{1 ; 3 ; 5\}$, lequel de ces triplets est un élément de $E^3$ : $(5 ; 5 ; 1)$, $(1 ; 2 ; 3)$, $(3 ; 5 ; 7)$ ?`,
        steps: [r`Chaque composante doit appartenir à $E$ ; les répétitions sont permises.`, r`$(5 ; 5 ; 1)$ convient ; $2\notin E$ et $7\notin E$.`],
        check: { options: [r`$(5 ; 5 ; 1)$`, r`$(1 ; 2 ; 3)$`, r`$(3 ; 5 ; 7)$`, r`Aucun`], correct: 0 },
      },
      {
        ask: r`On lance $4$ fois de suite un dé à six faces et on note les résultats dans l’ordre. Combien de résultats sont possibles ?`,
        steps: [r`$4$-uplets de l’ensemble $\{1 ; 2 ; 3 ; 4 ; 5 ; 6\}$.`, r`$6^4=1\ 296$.`],
        check: { options: [r`$1\ 296$`, r`$360$`, r`$24$`, r`$4\ 096$`], correct: 0 },
      },
    ],
  },

  [`${D2}_p05`]: {
    id: `${D2}_p05_devoir`,
    statement: r`Rappel : $A_n^p=n\times(n-1)\times\dots\times(n-p+1)$, produit de $p$ entiers consécutifs dont le plus grand est $n$.`,
    questions: [
      {
        ask: r`Calcule $A_8^3$.`,
        steps: [r`$3$ facteurs consécutifs à partir de $8$.`, r`$8\times 7\times 6=336$.`],
        check: { options: [r`$336$`, r`$512$`, r`$56$`, r`$24$`], correct: 0 },
      },
      {
        ask: r`Calcule $A_6^2$.`,
        steps: [r`$2$ facteurs consécutifs à partir de $6$.`, r`$6\times 5=30$.`],
        check: { options: [r`$30$`, r`$36$`, r`$15$`, r`$12$`], correct: 0 },
      },
      {
        ask: r`$10$ coureurs disputent une course. Combien de podiums (or, argent, bronze) sont possibles ?`,
        steps: [r`Ordre important, pas de répétition : arrangement de $3$ parmi $10$.`, r`$A_{10}^3=10\times 9\times 8=720$.`],
        check: { options: [r`$720$`, r`$120$`, r`$1\ 000$`, r`$30$`], correct: 0 },
      },
      {
        ask: r`Avec $E=\{1 ; 2 ; 3 ; 4 ; 5\}$, lequel est un arrangement de $3$ éléments : $(2 ; 5 ; 1)$, $(4 ; 4 ; 2)$, $(1 ; 6 ; 3)$ ?`,
        steps: [r`Il faut $3$ éléments de $E$, deux à deux distincts.`, r`$(2 ; 5 ; 1)$ convient ; $(4 ; 4 ; 2)$ répète $4$ et $6\notin E$.`],
        check: { options: [r`$(2 ; 5 ; 1)$`, r`$(4 ; 4 ; 2)$`, r`$(1 ; 6 ; 3)$`, r`Aucun`], correct: 0 },
      },
    ],
  },

  [`${D2}_p06`]: {
    id: `${D2}_p06_devoir`,
    statement: r`Rappel : $n!=n\times(n-1)\times\dots\times 2\times 1$ et $A_n^p=\dfrac{n!}{(n-p)!}$.`,
    questions: [
      {
        ask: r`Calcule $5!$.`,
        steps: [r`$5!=5\times 4\times 3\times 2\times 1$.`, r`$=120$.`],
        check: { options: [r`$120$`, r`$15$`, r`$25$`, r`$60$`], correct: 0 },
      },
      {
        ask: r`De combien de façons $7$ personnes peuvent-elles s’asseoir sur $7$ chaises alignées ?`,
        steps: [r`C’est une permutation des $7$ personnes.`, r`$7!=5\ 040$.`],
        check: { options: [r`$5\ 040$`, r`$49$`, r`$720$`, r`$823\ 543$`], correct: 0 },
      },
      {
        ask: r`Simplifie puis calcule $\dfrac{8!}{6!}$.`,
        steps: [r`$8!=8\times 7\times 6!$.`, r`$\dfrac{8!}{6!}=8\times 7=56$.`],
        check: { options: [r`$56$`, r`$\dfrac{4}{3}$`, r`$2$`, r`$336$`], correct: 0 },
      },
      {
        ask: r`Calcule $A_9^3$ à l’aide des factorielles.`,
        steps: [r`$A_9^3=\dfrac{9!}{6!}$.`, r`$=9\times 8\times 7=504$.`],
        check: { options: [r`$504$`, r`$84$`, r`$729$`, r`$3\ 024$`], correct: 0 },
      },
    ],
  },

  [`${D2}_p07`]: {
    id: `${D2}_p07_devoir`,
    statement: r`Rappel : $C_n^p=\dfrac{n!}{p!\,(n-p)!}$, $C_n^p=C_n^{n-p}$ et $C_{n-1}^{p-1}+C_{n-1}^{p}=C_n^p$.`,
    questions: [
      {
        ask: r`Calcule $C_8^3$.`,
        steps: [r`$C_8^3=\dfrac{8\times 7\times 6}{3\times 2\times 1}$.`, r`$=\dfrac{336}{6}=56$.`],
        check: { options: [r`$56$`, r`$336$`, r`$24$`, r`$112$`], correct: 0 },
      },
      {
        ask: r`$12$ équipes se rencontrent une fois chacune. Combien de matchs ont lieu ?`,
        steps: [r`Un match est une paire d’équipes : l’ordre ne compte pas.`, r`$C_{12}^2=\dfrac{12\times 11}{2}=66$.`],
        check: { options: [r`$66$`, r`$132$`, r`$144$`, r`$24$`], correct: 0 },
      },
      {
        ask: r`Calcule $C_{20}^{18}$ en utilisant la symétrie.`,
        steps: [r`$C_{20}^{18}=C_{20}^{2}$.`, r`$=\dfrac{20\times 19}{2}=190$.`],
        check: { options: [r`$190$`, r`$380$`, r`$18$`, r`$20$`], correct: 0 },
      },
      {
        ask: r`Calcule $C_7^2+C_7^3$ et retrouve le résultat par la relation de Pascal.`,
        steps: [r`$C_7^2=21$ et $C_7^3=35$ : la somme vaut $56$.`, r`Pascal : $C_7^2+C_7^3=C_8^3=56$.`],
        check: { options: [r`$56=C_8^3$`, r`$56=C_8^2$`, r`$42=C_7^5$`, r`$70=C_8^4$`], correct: 0 },
      },
    ],
  },

  [`${D2}_p08`]: {
    id: `${D2}_p08_devoir`,
    statement: r`Une urne contient $6$ boules numérotées de $1$ à $6$. On en tire $3$ selon trois protocoles différents. On s’intéresse aussi au développement de $(2+x)^3$.`,
    questions: [
      {
        ask: r`On tire simultanément $3$ boules. Combien de tirages sont possibles ?`,
        steps: [r`Tirage simultané : combinaison.`, r`$C_6^3=\dfrac{6\times 5\times 4}{6}=20$.`],
        check: { options: [r`$20$`, r`$120$`, r`$216$`, r`$18$`], correct: 0 },
      },
      {
        ask: r`On tire successivement $3$ boules sans remise. Combien de tirages sont possibles ?`,
        steps: [r`Successif sans remise : arrangement.`, r`$A_6^3=6\times 5\times 4=120$.`],
        check: { options: [r`$120$`, r`$20$`, r`$216$`, r`$720$`], correct: 0 },
      },
      {
        ask: r`On tire successivement $3$ boules avec remise. Combien de tirages sont possibles ?`,
        steps: [r`Successif avec remise : $3$-uplet.`, r`$6^3=216$.`],
        check: { options: [r`$216$`, r`$120$`, r`$18$`, r`$729$`], correct: 0 },
      },
      {
        ask: r`Dans le développement de $(2+x)^3$, quel est le coefficient de $x$ ?`,
        steps: [r`Le terme en $x$ est $C_3^1\times 2^2\times x$.`, r`$3\times 4=12$ : $(2+x)^3=8+12x+6x^2+x^3$.`],
        check: { options: [r`$12$`, r`$6$`, r`$3$`, r`$8$`], correct: 0 },
      },
    ],
  },
};
