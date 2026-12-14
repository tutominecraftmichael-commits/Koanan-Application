/**
 * « Exercices type devoir » des mini-leçons de maths de 1re D (fondateur, 2026-12-13).
 * Fusionné dans DEVOIRS de premiere_maths.ts (même paquet premiere_maths).
 * Règles : données NOUVELLES (jamais celles de la fiche), énoncé autonome, chaque résultat recalculé,
 * puis `npm run check:cours`.
 */
import type { DevoirExercise } from '../../lib/curriculum/types';

const D1 = 'premiere_d_maths_numerique_l01_equations_inequations_second_degre';
const D2 = 'premiere_d_maths_numerique_l02_denombrement';
const D3 = 'premiere_d_maths_numerique_l03_generalites_fonctions';
const D4 = 'premiere_d_maths_numerique_l04_limites_continuite';
const D5 = 'premiere_d_maths_numerique_l05_probabilite';
const D6 = 'premiere_d_maths_numerique_l06_derivation';
const D7 = 'premiere_d_maths_geometrie_l07_barycentre';
const D8 = 'premiere_d_maths_numerique_l08_extension_limite';
const D9 = 'premiere_d_maths_numerique_l09_etude_representation_fonction';
const D10 = 'premiere_d_maths_geometrie_l10_angles_orientes';
const D11 = 'premiere_d_maths_numerique_l11_systemes_equations_lineaires';
const D12 = 'premiere_d_maths_numerique_l12_suites_numeriques';
const D13 = 'premiere_d_maths_geometrie_l13_orthogonalite_espace';
const D15 = 'premiere_d_maths_numerique_l15_statistiques';

/** Le cube décrit en mots (aucune figure affichée). */
const CUBE = 'Dans le cube $ABCDEFGH$, la face $ABCD$ est en bas, la face $EFGH$ en haut, et les arêtes verticales sont $[AE]$, $[BF]$, $[CG]$ et $[DH]$.';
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

  // ===========================================================================
  // 1re D — Leçon 3 : Généralités sur les fonctions
  // ===========================================================================
  [`${D3}_p01`]: {
    id: `${D3}_p01_devoir`,
    statement: r`On considère l’application $h$ de $\mathbb{R}$ dans $\mathbb{R}$ définie par $h(x)=x^2-3$. Par ailleurs, on définit une correspondance $k$ de $\{1 ; 2 ; 3 ; 4\}$ vers $\{a ; b ; c\}$ par : $1$ est associé à $a$, $2$ à $b$, $3$ à $a$, et $4$ n’est associé à aucun élément.`,
    questions: [
      {
        ask: r`Calcule l’image de $-2$ par $h$.`,
        steps: [r`$h(-2)=(-2)^2-3$.`, r`$=4-3=1$.`],
        check: { options: [r`$1$`, r`$-7$`, r`$7$`, r`$-1$`], correct: 0 },
      },
      {
        ask: r`Détermine les antécédents de $6$ par $h$.`,
        steps: [r`$x^2-3=6$ donne $x^2=9$.`, r`$x=-3$ ou $x=3$ : deux antécédents.`],
        check: { options: [r`$-3$ et $3$`, r`$3$ seulement`, r`$33$`, r`$\sqrt{3}$ et $-\sqrt{3}$`], correct: 0 },
      },
      {
        ask: r`Détermine les antécédents de $0$ par $h$.`,
        steps: [r`$x^2-3=0$ donne $x^2=3$.`, r`$x=-\sqrt{3}$ ou $x=\sqrt{3}$.`],
        check: { options: [r`$-\sqrt{3}$ et $\sqrt{3}$`, r`$-3$ et $3$`, r`$0$`, r`Aucun`], correct: 0 },
      },
      {
        ask: r`La correspondance $k$ est-elle une application ?`,
        steps: [r`Une application associe à chaque élément de départ exactement une image.`, r`$4$ n’a pas d’image : $k$ n’est pas une application (le fait que $1$ et $3$ aient la même image n’est pas un problème).`],
        check: { options: [r`Non, car $4$ n’a pas d’image`, r`Non, car $1$ et $3$ ont la même image`, r`Oui`, r`Oui, car $c$ n’a pas d’antécédent`], correct: 0 },
      },
    ],
  },

  [`${D3}_p02`]: {
    id: `${D3}_p02_devoir`,
    statement: r`On considère $f(x)=3x-7$ de $\mathbb{R}$ dans $\mathbb{R}$, $g(x)=\dfrac{x+2}{x-3}$ de $\mathbb{R}\setminus\{3\}$ dans $\mathbb{R}$, $h(x)=x^2$ de $\mathbb{R}$ dans $\mathbb{R}$ et $k(x)=\sqrt{x-1}$ de $[1 ; +\infty[$ dans $\mathbb{R}$.`,
    questions: [
      {
        ask: r`Montre que $f$ est injective.`,
        steps: [r`Si $f(a)=f(b)$, alors $3a-7=3b-7$, donc $3a=3b$.`, r`Donc $a=b$ : $f$ est injective.`],
        check: { options: [r`$f(a)=f(b)$ entraîne $a=b$`, r`$f(0)=-7$`, r`$f$ est croissante sur $[0 ; 1]$ seulement`, r`$f$ prend des valeurs négatives`], correct: 0 },
      },
      {
        ask: r`Pour $g$, l’égalité $g(a)=g(b)$ donne après produit en croix $(a+2)(b-3)=(b+2)(a-3)$. À quoi aboutit-on ?`,
        steps: [r`$ab-3a+2b-6=ab-3b+2a-6$.`, r`$-5a=-5b$, donc $a=b$ : $g$ est injective.`],
        check: { options: [r`$-5a=-5b$, donc $a=b$`, r`$a=-b$`, r`$ab=6$`, r`$a+b=1$`], correct: 0 },
      },
      {
        ask: r`$h$ est-elle injective ?`,
        steps: [r`$h(2)=4$ et $h(-2)=4$ : $4$ a deux antécédents.`, r`$h$ n’est pas injective.`],
        check: { options: [r`Non, car $h(2)=h(-2)$`, r`Oui, car $h(0)=0$`, r`Oui, car $x^2\geq 0$`, r`Non, car $h(-1)<0$`], correct: 0 },
      },
      {
        ask: r`Montre que $k$ est injective par la méthode de l’équation.`,
        steps: [r`$\sqrt{x-1}=y$ : si $y<0$, aucune solution ; si $y\geq 0$, $x=y^2+1$, une seule solution.`, r`Toujours au plus une solution : $k$ est injective.`],
        check: { options: [r`$k(x)=y$ a au plus une solution`, r`$k(x)=y$ a toujours deux solutions`, r`$k(x)=y$ a toujours une solution`, r`$k(1)=0$`], correct: 0 },
      },
    ],
  },

  [`${D3}_p03`]: {
    id: `${D3}_p03_devoir`,
    statement: r`On considère $f(x)=x^2-4$ de $\mathbb{R}$ dans $[-4 ; +\infty[$, $g(x)=x^2$ de $\mathbb{R}$ dans $\mathbb{R}$, et $h(x)=2-x^2$ de $\mathbb{R}$ dans $]-\infty ; 2]$.`,
    questions: [
      {
        ask: r`Détermine les antécédents de $5$ par $f$.`,
        steps: [r`$x^2-4=5$ donne $x^2=9$.`, r`$x=-3$ ou $x=3$.`],
        check: { options: [r`$-3$ et $3$`, r`$3$ seulement`, r`$1$ et $-1$`, r`$\sqrt{5}$`], correct: 0 },
      },
      {
        ask: r`Montre que $f$ est surjective.`,
        steps: [r`Pour $y\geq -4$, $x^2=y+4\geq 0$.`, r`$x=\sqrt{y+4}$ convient : tout $y$ de l’arrivée a au moins un antécédent.`],
        check: { options: [r`Tout $y\geq -4$ a l’antécédent $\sqrt{y+4}$`, r`$f(0)=-4$ suffit`, r`$f$ est injective`, r`$f(x)\geq 0$ pour tout $x$`], correct: 0 },
      },
      {
        ask: r`$g$ est-elle surjective ?`,
        steps: [r`$x^2=-1$ n’a pas de solution réelle.`, r`$-1$ n’a pas d’antécédent : $g$ n’est pas surjective.`],
        check: { options: [r`Non, $-1$ n’a pas d’antécédent`, r`Oui`, r`Non, $4$ a deux antécédents`, r`Oui, car $g(0)=0$`], correct: 0 },
      },
      {
        ask: r`Pour $b\leq 2$, donne les antécédents de $b$ par $h$.`,
        steps: [r`$2-x^2=b$ donne $x^2=2-b\geq 0$.`, r`$x=\sqrt{2-b}$ ou $x=-\sqrt{2-b}$ : $h$ est surjective.`],
        check: { options: [r`$\sqrt{2-b}$ et $-\sqrt{2-b}$`, r`$\sqrt{b-2}$ et $-\sqrt{b-2}$`, r`$2-b$`, r`$\sqrt{2+b}$`], correct: 0 },
      },
    ],
  },

  [`${D3}_p04`]: {
    id: `${D3}_p04_devoir`,
    statement: r`On considère $f(x)=2x+5$ de $\mathbb{R}$ dans $\mathbb{R}$, et $g(x)=x^2+4x+1$, d’abord de $[-2 ; +\infty[$ dans $[-3 ; +\infty[$, puis de $\mathbb{R}$ dans $\mathbb{R}$.`,
    questions: [
      {
        ask: r`Résous $f(x)=y$ pour $y$ réel.`,
        steps: [r`$2x+5=y$ donne $2x=y-5$.`, r`$x=\dfrac{y-5}{2}$, unique solution.`],
        check: { options: [r`$x=\dfrac{y-5}{2}$`, r`$x=\dfrac{y+5}{2}$`, r`$x=2y+5$`, r`$x=\dfrac{y}{2}-5$`], correct: 0 },
      },
      {
        ask: r`$f$ est-elle bijective ?`,
        steps: [r`Tout réel $y$ a un unique antécédent $\dfrac{y-5}{2}$.`, r`$f$ est bijective de $\mathbb{R}$ dans $\mathbb{R}$.`],
        check: { options: [r`Oui`, r`Non, elle n’est pas surjective`, r`Non, elle n’est pas injective`, r`Seulement sur $[0 ; +\infty[$`], correct: 0 },
      },
      {
        ask: r`Écris $g(x)=(x+2)^2-3$ et donne l’antécédent de $y\geq -3$ dans $[-2 ; +\infty[$.`,
        steps: [r`$(x+2)^2=y+3$, avec $x+2\geq 0$.`, r`$x+2=\sqrt{y+3}$, donc $x=-2+\sqrt{y+3}$ : $g$ est bijective sur ces ensembles.`],
        check: { options: [r`$-2+\sqrt{y+3}$`, r`$-2-\sqrt{y+3}$`, r`$2+\sqrt{y-3}$`, r`$\sqrt{y+3}$`], correct: 0 },
      },
      {
        ask: r`De $\mathbb{R}$ dans $\mathbb{R}$, $g$ est-elle bijective ? Calcule $g(0)$ et $g(-4)$.`,
        steps: [r`$g(0)=1$ et $g(-4)=16-16+1=1$.`, r`$1$ a deux antécédents : $g$ n’est pas injective, donc pas bijective.`],
        check: { options: [r`Non : $g(0)=g(-4)=1$`, r`Oui`, r`Non : $g(0)=0$`, r`Oui, car $g$ est un polynôme`], correct: 0 },
      },
    ],
  },

  [`${D3}_p05`]: {
    id: `${D3}_p05_devoir`,
    statement: r`On considère la bijection $f$ de $\mathbb{R}$ dans $\mathbb{R}$ définie par $f(x)=3x-2$, et la bijection $g$ de $[0 ; +\infty[$ dans $[-1 ; +\infty[$ définie par $g(x)=x^2-1$.`,
    questions: [
      {
        ask: r`Détermine $f^{-1}(x)$.`,
        steps: [r`$3y-2=x$ donne $y=\dfrac{x+2}{3}$.`, r`$f^{-1}(x)=\dfrac{x+2}{3}$.`],
        check: { options: [r`$\dfrac{x+2}{3}$`, r`$\dfrac{1}{3x-2}$`, r`$3x+2$`, r`$\dfrac{x-2}{3}$`], correct: 0 },
      },
      {
        ask: r`Détermine $g^{-1}(x)$ pour $x\geq -1$.`,
        steps: [r`$y^2-1=x$ avec $y\geq 0$ donne $y^2=x+1$.`, r`$y=\sqrt{x+1}$ : $g^{-1}(x)=\sqrt{x+1}$.`],
        check: { options: [r`$\sqrt{x+1}$`, r`$-\sqrt{x+1}$`, r`$\sqrt{x}+1$`, r`$x^2+1$`], correct: 0 },
      },
      {
        ask: r`Le point $(2 ; 3)$ est sur la courbe de $g$. Quel point de la courbe de $g^{-1}$ lui correspond ?`,
        steps: [r`Les deux courbes sont symétriques par rapport à la droite $y=x$ : on échange les coordonnées.`, r`Point $(3 ; 2)$ ; contrôle : $\sqrt{3+1}=2$.`],
        check: { options: [r`$(3 ; 2)$`, r`$(-2 ; -3)$`, r`$(2 ; -3)$`, r`$(3 ; -2)$`], correct: 0 },
      },
      {
        ask: r`Calcule $f^{-1}(4)$ et $\dfrac{1}{f(4)}$. Sont-ils égaux ?`,
        steps: [r`$f^{-1}(4)=\dfrac{4+2}{3}=2$ ; $f(4)=10$, donc $\dfrac{1}{f(4)}=\dfrac{1}{10}$.`, r`Non : $f^{-1}$ n’est pas la fonction inverse $\dfrac{1}{f}$.`],
        check: { options: [r`$2$ et $\dfrac{1}{10}$ : non`, r`$2$ et $2$ : oui`, r`$\dfrac{1}{10}$ et $\dfrac{1}{10}$ : oui`, r`$10$ et $\dfrac{1}{10}$ : non`], correct: 0 },
      },
    ],
  },

  [`${D3}_p06`]: {
    id: `${D3}_p06_devoir`,
    statement: r`On considère $f(x)=|x-3|+1$ sur $\mathbb{R}$, puis $u(x)=\sqrt{x+2}$, $v(x)=\dfrac{1}{x-1}$, $p(x)=x+4$ et $q(x)=x^2-9$.`,
    questions: [
      {
        ask: r`Donne la restriction de $f$ à $[3 ; +\infty[$.`,
        steps: [r`Sur $[3 ; +\infty[$, $x-3\geq 0$, donc $|x-3|=x-3$.`, r`$f(x)=x-3+1=x-2$.`],
        check: { options: [r`$x\mapsto x-2$`, r`$x\mapsto 4-x$`, r`$x\mapsto x+4$`, r`$x\mapsto x-3$`], correct: 0 },
      },
      {
        ask: r`Donne la restriction de $f$ à $]-\infty ; 3]$.`,
        steps: [r`Sur $]-\infty ; 3]$, $x-3\leq 0$, donc $|x-3|=3-x$.`, r`$f(x)=3-x+1=4-x$.`],
        check: { options: [r`$x\mapsto 4-x$`, r`$x\mapsto x-2$`, r`$x\mapsto 2-x$`, r`$x\mapsto -x-2$`], correct: 0 },
      },
      {
        ask: r`Détermine l’ensemble de définition de $u+v$.`,
        steps: [r`$D_u=[-2 ; +\infty[$ et $D_v=\mathbb{R}\setminus\{1\}$.`, r`$D_{u+v}=D_u\cap D_v=[-2 ; 1[\cup]1 ; +\infty[$.`],
        check: { options: [r`$[-2 ; 1[\cup]1 ; +\infty[$`, r`$[-2 ; +\infty[$`, r`$\mathbb{R}\setminus\{1\}$`, r`$]-2 ; 1[$`], correct: 0 },
      },
      {
        ask: r`Détermine l’ensemble de définition de $\dfrac{p}{q}$.`,
        steps: [r`$p$ et $q$ sont définis sur $\mathbb{R}$ ; il faut en plus $q(x)\neq 0$.`, r`$x^2-9=0$ pour $x=\pm 3$ : $D=\mathbb{R}\setminus\{-3 ; 3\}$.`],
        check: { options: [r`$\mathbb{R}\setminus\{-3 ; 3\}$`, r`$\mathbb{R}\setminus\{-4\}$`, r`$\mathbb{R}\setminus\{9\}$`, r`$\mathbb{R}$`], correct: 0 },
      },
    ],
  },

  [`${D3}_p07`]: {
    id: `${D3}_p07_devoir`,
    statement: r`On compare et on compose des fonctions définies par $f(x)=x+1$, $g(x)=x^2$, $s(x)=\sqrt{x}$ et $t(x)=x-2$.`,
    questions: [
      {
        ask: r`Compare $x^2+4$ et $4x$ pour tout réel $x$.`,
        steps: [r`$x^2+4-4x=(x-2)^2\geq 0$.`, r`Donc $x^2+4\geq 4x$ pour tout réel $x$.`],
        check: { options: [r`$x^2+4\geq 4x$`, r`$x^2+4\leq 4x$`, r`Cela dépend de $x$`, r`$x^2+4=4x$`], correct: 0 },
      },
      {
        ask: r`Compare $g$ et la fonction $x\mapsto x$ sur $[0 ; 1]$.`,
        steps: [r`$x-x^2=x(1-x)$, positif sur $[0 ; 1]$.`, r`Donc $x^2\leq x$ sur $[0 ; 1]$ : $g$ est au-dessous de $x\mapsto x$.`],
        check: { options: [r`$g(x)\leq x$ sur $[0 ; 1]$`, r`$g(x)\geq x$ sur $[0 ; 1]$`, r`$g(x)=x$ sur $[0 ; 1]$`, r`On ne peut pas comparer`], correct: 0 },
      },
      {
        ask: r`Calcule $g\circ f(x)$ et $f\circ g(x)$.`,
        steps: [r`$g\circ f(x)=g(x+1)=(x+1)^2$.`, r`$f\circ g(x)=f(x^2)=x^2+1$ : les deux composées sont différentes.`],
        check: { options: [r`$(x+1)^2$ et $x^2+1$`, r`$x^2+1$ et $(x+1)^2$`, r`$(x+1)^2$ dans les deux cas`, r`$x^2+x$ et $x^3+1$`], correct: 0 },
      },
      {
        ask: r`Détermine l’ensemble de définition de $s\circ t$.`,
        steps: [r`$x\in D_t=\mathbb{R}$ et il faut $t(x)=x-2\in D_s=[0 ; +\infty[$.`, r`$x-2\geq 0$ : $D_{s\circ t}=[2 ; +\infty[$.`],
        check: { options: [r`$[2 ; +\infty[$`, r`$[0 ; +\infty[$`, r`$[-2 ; +\infty[$`, r`$\mathbb{R}$`], correct: 0 },
      },
    ],
  },

  [`${D3}_p08`]: {
    id: `${D3}_p08_devoir`,
    statement: r`Dans un repère $(O, I, J)$, $(C)$ est la courbe de $f(x)=x^2$. Par ailleurs, une fonction $\varphi$ a une courbe qui passe par le point $A(2 ; 5)$.`,
    questions: [
      {
        ask: r`Comment obtient-on la courbe de $x\mapsto(x+2)^2$ à partir de $(C)$ ?`,
        steps: [r`$(x+2)^2=f(x-(-2))$ : c’est $f(x-a)$ avec $a=-2$.`, r`Translation de vecteur $-2\overrightarrow{OI}$ : on décale de $2$ unités vers la gauche.`],
        check: { options: [r`Translation de $2$ unités vers la gauche`, r`Translation de $2$ unités vers la droite`, r`Translation de $2$ unités vers le haut`, r`Symétrie d’axe $(OJ)$`], correct: 0 },
      },
      {
        ask: r`Comment obtient-on la courbe de $x\mapsto x^2-3$ ?`,
        steps: [r`C’est $f(x)+b$ avec $b=-3$.`, r`Translation de vecteur $-3\overrightarrow{OJ}$ : $3$ unités vers le bas.`],
        check: { options: [r`Translation de $3$ unités vers le bas`, r`Translation de $3$ unités vers la droite`, r`Translation de $3$ unités vers le haut`, r`Symétrie d’axe $(OI)$`], correct: 0 },
      },
      {
        ask: r`Par quelle translation obtient-on la courbe de $x\mapsto(x-1)^2+4$ ?`,
        steps: [r`C’est $f(x-1)+4$.`, r`Translation de vecteur de coordonnées $(1 ; 4)$.`],
        check: { options: [r`Vecteur $(1 ; 4)$`, r`Vecteur $(-1 ; 4)$`, r`Vecteur $(4 ; 1)$`, r`Vecteur $(1 ; -4)$`], correct: 0 },
      },
      {
        ask: r`Quel point de la courbe de $x\mapsto-\varphi(-x)$ correspond à $A(2 ; 5)$ ?`,
        steps: [r`La courbe de $-\varphi(-x)$ est l’image de celle de $\varphi$ par la symétrie de centre $O$.`, r`$A(2 ; 5)$ a pour image $(-2 ; -5)$.`],
        check: { options: [r`$(-2 ; -5)$`, r`$(-2 ; 5)$`, r`$(2 ; -5)$`, r`$(5 ; 2)$`], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 1re D — Leçon 4 : Limites et continuité
  // ===========================================================================
  [`${D4}_p01`]: {
    id: `${D4}_p01_devoir`,
    statement: r`On étudie le comportement de quelques fonctions polynômes quand $x$ se rapproche d’un réel donné.`,
    questions: [
      {
        ask: r`Calcule $\lim\limits_{x\to 3}(x^2+1)$.`,
        steps: [r`Quand $x$ se rapproche de $3$, $x^2+1$ se rapproche de $3^2+1$.`, r`La limite vaut $10$.`],
        check: { options: [r`$10$`, r`$7$`, r`$9$`, r`$4$`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim\limits_{x\to -1}(4x+7)$.`,
        steps: [r`On remplace $x$ par $-1$.`, r`$4\times(-1)+7=3$.`],
        check: { options: [r`$3$`, r`$11$`, r`$-3$`, r`$7$`], correct: 0 },
      },
      {
        ask: r`Pour $f(x)=x^3$, on calcule $f(1{,}99)\approx 7{,}88$ et $f(2{,}01)\approx 8{,}12$. Quelle est la limite de $f$ en $2$ ?`,
        steps: [r`Plus $x$ est proche de $2$, plus $x^3$ est proche de $2^3$.`, r`$\lim\limits_{x\to 2}x^3=8$.`],
        check: { options: [r`$8$`, r`$6$`, r`$7{,}88$`, r`$4$`], correct: 0 },
      },
      {
        ask: r`Une fonction peut-elle avoir pour limite $3$ et $5$ au même point $a$ ?`,
        steps: [r`La limite d’une fonction en un point, lorsqu’elle existe, est unique.`, r`Non.`],
        check: { options: [r`Non, la limite est unique`, r`Oui, si la fonction est un polynôme`, r`Oui, une à gauche et une à droite, c’est la même chose`, r`Oui, toujours`], correct: 0 },
      },
    ],
  },

  [`${D4}_p02`]: {
    id: `${D4}_p02_devoir`,
    statement: r`On considère la fonction $f$ définie par $f(x)=x^2-1$ si $x\leq 2$ et $f(x)=3x-3$ si $x>2$, et la fonction $g(x)=\dfrac{1}{x-4}$, définie sur $\mathbb{R}\setminus\{4\}$.`,
    questions: [
      {
        ask: r`Calcule $f(2)$.`,
        steps: [r`$2\leq 2$ : on utilise la première expression.`, r`$f(2)=4-1=3$.`],
        check: { options: [r`$3$`, r`$5$`, r`$1$`, r`$4$`], correct: 0 },
      },
      {
        ask: r`Vers quoi tend $f(x)$ quand $x$ tend vers $2$ par valeurs supérieures ?`,
        steps: [r`Pour $x>2$, $f(x)=3x-3$.`, r`$3\times 2-3=3$.`],
        check: { options: [r`$3$`, r`$6$`, r`$0$`, r`$9$`], correct: 0 },
      },
      {
        ask: r`$f$ est-elle continue en $2$ ?`,
        steps: [r`À gauche, $x^2-1$ tend vers $3$ ; à droite, $3x-3$ tend vers $3$.`, r`La limite en $2$ vaut $3=f(2)$ : $f$ est continue en $2$.`],
        check: { options: [r`Oui`, r`Non, la courbe fait un saut`, r`Non, $f$ n’est pas définie en $2$`, r`On ne peut pas savoir`], correct: 0 },
      },
      {
        ask: r`$g$ est-elle continue en $4$ ?`,
        steps: [r`$g$ n’est pas définie en $4$.`, r`Elle ne peut donc pas être continue en $4$.`],
        check: { options: [r`Non, elle n’y est pas définie`, r`Oui`, r`Oui, sa limite est $0$`, r`Non, car $g(4)=0$`], correct: 0 },
      },
    ],
  },

  [`${D4}_p03`]: {
    id: `${D4}_p03_devoir`,
    statement: r`On utilise la continuité des fonctions élémentaires et des opérations sur les fonctions continues.`,
    questions: [
      {
        ask: r`Calcule $\lim\limits_{x\to 16}\sqrt{x}$.`,
        steps: [r`$x\mapsto\sqrt{x}$ est continue en $16$.`, r`La limite est $\sqrt{16}=4$.`],
        check: { options: [r`$4$`, r`$8$`, r`$256$`, r`$16$`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim\limits_{x\to\frac{\pi}{3}}\cos x$.`,
        steps: [r`Le cosinus est continu sur $\mathbb{R}$.`, r`La limite est $\cos\dfrac{\pi}{3}=\dfrac{1}{2}$.`],
        check: { options: [r`$\dfrac{1}{2}$`, r`$\dfrac{\sqrt{3}}{2}$`, r`$0$`, r`$1$`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim\limits_{x\to 9}(x^2+\sqrt{x})$.`,
        steps: [r`Somme de deux fonctions continues en $9$ : la somme est continue en $9$.`, r`$81+3=84$.`],
        check: { options: [r`$84$`, r`$90$`, r`$81$`, r`$12$`], correct: 0 },
      },
      {
        ask: r`$h(x)=\dfrac{x+1}{x-2}$ est-elle continue en $0$ ? en $2$ ?`,
        steps: [r`En $0$, le dénominateur vaut $-2\neq 0$ : continue, $h(0)=-\dfrac{1}{2}$.`, r`En $2$, le dénominateur s’annule : $h$ n’y est pas définie, donc pas continue.`],
        check: { options: [r`En $0$ oui, en $2$ non`, r`En $0$ non, en $2$ oui`, r`Oui aux deux points`, r`Non aux deux points`], correct: 0 },
      },
    ],
  },

  [`${D4}_p04`]: {
    id: `${D4}_p04_devoir`,
    statement: r`On considère la fonction $f$ définie par $f(x)=x^2+1$ si $x<2$ et $f(x)=3x-2$ si $x\geq 2$.`,
    questions: [
      {
        ask: r`Quelle expression utilise-t-on pour la limite à gauche en $2$ ? Calcule cette limite.`,
        steps: [r`À gauche, $x<2$ : on utilise $x^2+1$.`, r`La limite à gauche vaut $4+1=5$.`],
        check: { options: [r`$x^2+1$ ; $5$`, r`$3x-2$ ; $4$`, r`$x^2+1$ ; $4$`, r`$3x-2$ ; $5$`], correct: 0 },
      },
      {
        ask: r`Calcule la limite à droite de $f$ en $2$.`,
        steps: [r`À droite, $x>2$ : on utilise $3x-2$.`, r`$3\times 2-2=4$.`],
        check: { options: [r`$4$`, r`$5$`, r`$6$`, r`$2$`], correct: 0 },
      },
      {
        ask: r`Calcule $f(2)$.`,
        steps: [r`$2\geq 2$ : expression $3x-2$.`, r`$f(2)=4$.`],
        check: { options: [r`$4$`, r`$5$`, r`$3$`, r`$0$`], correct: 0 },
      },
      {
        ask: r`Comment s’écrit la limite à gauche de $f$ en $2$ ?`,
        steps: [r`La condition sous la limite indique le côté d’approche.`, r`À gauche : $\lim\limits_{x\to 2,\ x<2}f(x)=5$.`],
        check: { options: [r`$\lim\limits_{x\to 2,\ x<2}f(x)=5$`, r`$\lim\limits_{x\to 2,\ x>2}f(x)=5$`, r`$\lim\limits_{x\to 2,\ x<2}f(x)=4$`, r`$\lim\limits_{x\to 5}f(x)=2$`], correct: 0 },
      },
    ],
  },

  [`${D4}_p05`]: {
    id: `${D4}_p05_devoir`,
    statement: r`On considère $g$ définie par $g(x)=2x+1$ si $x<1$ et $g(x)=x^2+2$ si $x\geq 1$. Par ailleurs, une fonction $k$ vérifie $k(0)=1$, et ses limites à gauche et à droite en $0$ valent toutes deux $4$.`,
    questions: [
      {
        ask: r`Calcule la limite à gauche de $g$ en $1$.`,
        steps: [r`Pour $x<1$, $g(x)=2x+1$.`, r`$2\times 1+1=3$.`],
        check: { options: [r`$3$`, r`$2$`, r`$1$`, r`$4$`], correct: 0 },
      },
      {
        ask: r`Calcule la limite à droite de $g$ en $1$ et $g(1)$.`,
        steps: [r`Pour $x\geq 1$, $g(x)=x^2+2$.`, r`Limite à droite : $3$ ; et $g(1)=1+2=3$.`],
        check: { options: [r`$3$ et $3$`, r`$2$ et $3$`, r`$3$ et $2$`, r`$1$ et $3$`], correct: 0 },
      },
      {
        ask: r`$g$ est-elle continue en $1$ ?`,
        steps: [r`Les limites à gauche et à droite valent $3$, et $g(1)=3$.`, r`Les trois valeurs coïncident : $g$ est continue en $1$.`],
        check: { options: [r`Oui`, r`Non, les limites latérales diffèrent`, r`Non, $g(1)$ n’existe pas`, r`On ne peut pas conclure`], correct: 0 },
      },
      {
        ask: r`La fonction $k$ admet-elle une limite en $0$ ?`,
        steps: [r`$k$ est définie en $0$ : il faudrait des limites latérales égales à $k(0)=1$.`, r`Elles valent $4\neq 1$ : $k$ n’admet pas de limite en $0$.`],
        check: { options: [r`Non, car $4\neq k(0)$`, r`Oui, elle vaut $4$`, r`Oui, elle vaut $1$`, r`Oui, elle vaut $\dfrac{5}{2}$`], correct: 0 },
      },
    ],
  },

  [`${D4}_p06`]: {
    id: `${D4}_p06_devoir`,
    statement: r`On sait que $\lim\limits_{x\to 2}f(x)=3$ et $\lim\limits_{x\to 2}g(x)=-4$. On calcule aussi d’autres limites par substitution ou par factorisation.`,
    questions: [
      {
        ask: r`Calcule $\lim\limits_{x\to 2}(f\times g)(x)$.`,
        steps: [r`La limite d’un produit est le produit des limites.`, r`$3\times(-4)=-12$.`],
        check: { options: [r`$-12$`, r`$-1$`, r`$12$`, r`$7$`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim\limits_{x\to 2}\dfrac{f(x)}{g(x)}$.`,
        steps: [r`La limite de $g$ est $-4\neq 0$ : on peut diviser.`, r`$\dfrac{3}{-4}=-\dfrac{3}{4}$.`],
        check: { options: [r`$-\dfrac{3}{4}$`, r`$-\dfrac{4}{3}$`, r`$\dfrac{3}{4}$`, r`$-1$`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim\limits_{x\to 1}\dfrac{x^2+3x-1}{x+3}$.`,
        steps: [r`Le dénominateur vaut $4\neq 0$ en $1$ : substitution.`, r`$\dfrac{1+3-1}{4}=\dfrac{3}{4}$.`],
        check: { options: [r`$\dfrac{3}{4}$`, r`$\dfrac{5}{4}$`, r`$\dfrac{3}{2}$`, r`$-\dfrac{1}{4}$`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim\limits_{x\to 2}\dfrac{x^2+x-6}{x-2}$.`,
        steps: [r`Substitution directe : $\dfrac{0}{0}$. On factorise : $x^2+x-6=(x-2)(x+3)$.`, r`Pour $x\neq 2$, le quotient vaut $x+3$, qui tend vers $5$.`],
        check: { options: [r`$5$`, r`$0$`, r`$3$`, r`Pas de limite`], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 1re D — Leçon 5 : Probabilité
  // ===========================================================================
  [`${D5}_p01`]: {
    id: `${D5}_p01_devoir`,
    statement: r`On étudie trois expériences : (1) on lance une pièce de monnaie puis un dé tétraédrique dont les faces sont numérotées de $1$ à $4$ ; (2) on tire simultanément $2$ boules d’une urne contenant $5$ boules numérotées de $1$ à $5$, indiscernables au toucher ; (3) on prend le stylo bleu parmi trois stylos de couleurs différentes posés en vue sur une table.`,
    questions: [
      {
        ask: r`Laquelle de ces trois expériences n’est pas aléatoire ?`,
        steps: [r`Une expérience est aléatoire si l’on connaît les résultats possibles sans connaître d’avance le résultat.`, r`En (3), on sait d’avance qu’on obtient le stylo bleu : ce n’est pas aléatoire.`],
        check: { options: [r`L’expérience (3)`, r`L’expérience (1)`, r`L’expérience (2)`, r`Aucune`], correct: 0 },
      },
      {
        ask: r`Combien d’éventualités compte l’univers de l’expérience (1) ?`,
        steps: [r`Chaque éventualité est un couple (pièce ; dé) : $2$ choix puis $4$ choix.`, r`$2\times 4=8$ éventualités.`],
        check: { options: [r`$8$`, r`$6$`, r`$16$`, r`$4$`], correct: 0 },
      },
      {
        ask: r`Lequel de ces couples est une éventualité de l’expérience (1) : $(F ; 3)$, $(3 ; P)$, $(F ; 5)$ ?`,
        steps: [r`Le premier élément est $P$ ou $F$, le second un entier de $1$ à $4$.`, r`$(F ; 3)$ convient ; $(3 ; P)$ est dans le mauvais ordre et $5$ n’existe pas sur le dé.`],
        check: { options: [r`$(F ; 3)$`, r`$(3 ; P)$`, r`$(F ; 5)$`, r`Aucun`], correct: 0 },
      },
      {
        ask: r`Combien d’éventualités compte l’univers de l’expérience (2) ?`,
        steps: [r`Une éventualité est une paire de boules, sans ordre : combinaison.`, r`$C_5^2=10$ éventualités.`],
        check: { options: [r`$10$`, r`$20$`, r`$25$`, r`$5$`], correct: 0 },
      },
    ],
  },

  [`${D5}_p02`]: {
    id: `${D5}_p02_devoir`,
    statement: r`On lance un dé à $8$ faces numérotées de $1$ à $8$. On considère $A$ : « obtenir un multiple de $3$ », $B$ : « obtenir $9$ », $C$ : « obtenir un nombre inférieur ou égal à $8$ ». Par ailleurs, on lance deux pièces et on note $D$ : « obtenir deux faces identiques ».`,
    questions: [
      {
        ask: r`Écris l’événement $A$ en extension.`,
        steps: [r`Multiples de $3$ entre $1$ et $8$.`, r`$A=\{3 ; 6\}$.`],
        check: { options: [r`$\{3 ; 6\}$`, r`$\{3 ; 6 ; 9\}$`, r`$\{3\}$`, r`$\{1 ; 3 ; 6\}$`], correct: 0 },
      },
      {
        ask: r`Quel est le type de l’événement $B$ ?`,
        steps: [r`Aucune face ne porte $9$ : $B=\emptyset$.`, r`$B$ est un événement impossible.`],
        check: { options: [r`Impossible`, r`Certain`, r`Élémentaire`, r`Contraire de $A$`], correct: 0 },
      },
      {
        ask: r`Quel est le type de l’événement $C$ ?`,
        steps: [r`Toutes les faces portent un nombre inférieur ou égal à $8$ : $C=U$.`, r`$C$ est un événement certain.`],
        check: { options: [r`Certain`, r`Impossible`, r`Élémentaire`, r`Incompatible avec $A$`], correct: 0 },
      },
      {
        ask: r`Écris $D$ en extension. Est-ce un événement élémentaire ?`,
        steps: [r`$D=\{(P, P) ; (F, F)\}$.`, r`$D$ contient deux éventualités : ce n’est pas un singleton, donc pas élémentaire.`],
        check: { options: [r`$\{(P, P) ; (F, F)\}$ ; non`, r`$\{(P, P)\}$ ; oui`, r`$\{(P, F) ; (F, P)\}$ ; non`, r`$\{(P, P) ; (F, F)\}$ ; oui`], correct: 0 },
      },
    ],
  },

  [`${D5}_p03`]: {
    id: `${D5}_p03_devoir`,
    statement: r`On lance un dé numéroté de $1$ à $6$. On considère $A$ : « obtenir un nombre pair », $B$ : « obtenir un nombre supérieur ou égal à $4$ » et $C$ : « obtenir $1$ ».`,
    questions: [
      {
        ask: r`Écris l’événement « $A$ et $B$ ».`,
        steps: [r`$A=\{2 ; 4 ; 6\}$ et $B=\{4 ; 5 ; 6\}$.`, r`$A\cap B=\{4 ; 6\}$.`],
        check: { options: [r`$\{4 ; 6\}$`, r`$\{2 ; 4 ; 5 ; 6\}$`, r`$\{6\}$`, r`$\emptyset$`], correct: 0 },
      },
      {
        ask: r`Écris l’événement « $A$ ou $B$ ».`,
        steps: [r`On réunit les éventualités de $A$ et de $B$.`, r`$A\cup B=\{2 ; 4 ; 5 ; 6\}$.`],
        check: { options: [r`$\{2 ; 4 ; 5 ; 6\}$`, r`$\{4 ; 6\}$`, r`$\{2 ; 4 ; 4 ; 5 ; 6 ; 6\}$`, r`$\{1 ; 3\}$`], correct: 0 },
      },
      {
        ask: r`Écris l’événement contraire de $A$.`,
        steps: [r`Ce sont les éventualités qui ne réalisent pas $A$.`, r`$\bar{A}=\{1 ; 3 ; 5\}$ : « obtenir un nombre impair ».`],
        check: { options: [r`$\{1 ; 3 ; 5\}$`, r`$\{2 ; 4 ; 6\}$`, r`$\{1 ; 2 ; 3\}$`, r`$\emptyset$`], correct: 0 },
      },
      {
        ask: r`Les événements $A$ et $C$ sont-ils incompatibles ? et $A$ et $B$ ?`,
        steps: [r`$A\cap C=\emptyset$ : $A$ et $C$ sont incompatibles.`, r`$A\cap B=\{4 ; 6\}\neq\emptyset$ : $A$ et $B$ ne le sont pas.`],
        check: { options: [r`$A$ et $C$ oui ; $A$ et $B$ non`, r`$A$ et $C$ non ; $A$ et $B$ oui`, r`Oui dans les deux cas`, r`Non dans les deux cas`], correct: 0 },
      },
    ],
  },

  [`${D5}_p04`]: {
    id: `${D5}_p04_devoir`,
    statement: r`Un dé truqué numéroté de $1$ à $6$ vérifie : $P(\{1\})=P(\{2\})=P(\{3\})=0{,}1$ et $P(\{4\})=P(\{5\})=0{,}2$. On note $A$ : « obtenir un nombre pair » et $B$ : « obtenir un nombre supérieur ou égal à $4$ ».`,
    questions: [
      {
        ask: r`Calcule $P(\{6\})$.`,
        steps: [r`La somme des probabilités des six faces vaut $1$.`, r`$P(\{6\})=1-(0{,}1\times 3+0{,}2\times 2)=1-0{,}7=0{,}3$.`],
        check: { options: [r`$0{,}3$`, r`$0{,}1$`, r`$0{,}2$`, r`$0{,}7$`], correct: 0 },
      },
      {
        ask: r`Calcule $P(A)$.`,
        steps: [r`$P(A)=P(\{2\})+P(\{4\})+P(\{6\})$.`, r`$=0{,}1+0{,}2+0{,}3=0{,}6$.`],
        check: { options: [r`$0{,}6$`, r`$0{,}5$`, r`$0{,}4$`, r`$0{,}3$`], correct: 0 },
      },
      {
        ask: r`Calcule $P(A\cup B)$ avec la formule, sachant $P(B)=0{,}7$.`,
        steps: [r`$A\cap B=\{4 ; 6\}$, donc $P(A\cap B)=0{,}2+0{,}3=0{,}5$.`, r`$P(A\cup B)=0{,}6+0{,}7-0{,}5=0{,}8$.`],
        check: { options: [r`$0{,}8$`, r`$1{,}3$`, r`$0{,}5$`, r`$0{,}9$`], correct: 0 },
      },
      {
        ask: r`Calcule la probabilité de l’événement contraire de $A$.`,
        steps: [r`$P(\bar{A})=1-P(A)$.`, r`$=1-0{,}6=0{,}4$.`],
        check: { options: [r`$0{,}4$`, r`$0{,}6$`, r`$0{,}3$`, r`$0{,}5$`], correct: 0 },
      },
    ],
  },

  [`${D5}_p05`]: {
    id: `${D5}_p05_devoir`,
    statement: r`Un sac contient $12$ jetons indiscernables au toucher, numérotés de $1$ à $12$. On tire un jeton au hasard. Par ailleurs, on dispose d’un dé truqué dont la face $6$ sort plus souvent que les autres.`,
    questions: [
      {
        ask: r`Le tirage est-il en situation d’équiprobabilité ? Quelle est la probabilité de chaque jeton ?`,
        steps: [r`« Indiscernables au toucher » : tous les jetons ont la même chance.`, r`$Card(U)=12$ : chaque jeton a la probabilité $\dfrac{1}{12}$.`],
        check: { options: [r`Oui ; $\dfrac{1}{12}$`, r`Non ; $\dfrac{1}{12}$`, r`Oui ; $\dfrac{1}{2}$`, r`Oui ; $12$`], correct: 0 },
      },
      {
        ask: r`Calcule la probabilité de tirer un multiple de $4$.`,
        steps: [r`Cas favorables : $4$, $8$, $12$, soit $3$ cas sur $12$.`, r`$P=\dfrac{3}{12}=\dfrac{1}{4}$.`],
        check: { options: [r`$\dfrac{1}{4}$`, r`$\dfrac{1}{3}$`, r`$\dfrac{4}{12}$`, r`$\dfrac{1}{12}$`], correct: 0 },
      },
      {
        ask: r`Calcule la probabilité de tirer un nombre premier.`,
        steps: [r`Nombres premiers entre $1$ et $12$ : $2$, $3$, $5$, $7$, $11$.`, r`$P=\dfrac{5}{12}$.`],
        check: { options: [r`$\dfrac{5}{12}$`, r`$\dfrac{1}{2}$`, r`$\dfrac{6}{12}$`, r`$\dfrac{4}{12}$`], correct: 0 },
      },
      {
        ask: r`Pour le dé truqué, peut-on calculer la probabilité d’obtenir $6$ par « cas favorables sur cas possibles » ?`,
        steps: [r`Les faces n’ont pas la même probabilité : pas d’équiprobabilité.`, r`Non : le quotient des cardinaux ne s’applique pas.`],
        check: { options: [r`Non, ce n’est pas une situation d’équiprobabilité`, r`Oui, elle vaut $\dfrac{1}{6}$`, r`Oui, elle vaut $\dfrac{1}{2}$`, r`Oui, toujours`], correct: 0 },
      },
    ],
  },

  [`${D5}_p06`]: {
    id: `${D5}_p06_devoir`,
    statement: r`(1) Une roue a $10$ secteurs équiprobables : $5$ font perdre, $3$ font gagner $1\,000$ F et $2$ font gagner $5\,000$ F. (2) On lance deux fois de suite un dé équilibré à $6$ faces. (3) Dans un groupe de $8$ élèves, on choisit au hasard un comité de $3$ élèves ; Awa et Yao font partie du groupe.`,
    questions: [
      {
        ask: r`(1) Quelle est la probabilité de gagner de l’argent ?`,
        steps: [r`Les événements « gagner $1\,000$ F » et « gagner $5\,000$ F » sont incompatibles.`, r`$\dfrac{3}{10}+\dfrac{2}{10}=\dfrac{5}{10}=\dfrac{1}{2}$.`],
        check: { options: [r`$\dfrac{1}{2}$`, r`$\dfrac{3}{10}$`, r`$\dfrac{1}{5}$`, r`$\dfrac{2}{5}$`], correct: 0 },
      },
      {
        ask: r`(2) Quelle est la probabilité que la somme des deux nombres vaille $7$ ?`,
        steps: [r`$36$ couples possibles ; favorables : $(1;6)$, $(2;5)$, $(3;4)$, $(4;3)$, $(5;2)$, $(6;1)$.`, r`$P=\dfrac{6}{36}=\dfrac{1}{6}$.`],
        check: { options: [r`$\dfrac{1}{6}$`, r`$\dfrac{7}{36}$`, r`$\dfrac{1}{12}$`, r`$\dfrac{1}{3}$`], correct: 0 },
      },
      {
        ask: r`(3) Combien de comités différents peut-on former ?`,
        steps: [r`Un comité est un sous-ensemble de $3$ élèves parmi $8$.`, r`$C_8^3=56$.`],
        check: { options: [r`$56$`, r`$336$`, r`$24$`, r`$512$`], correct: 0 },
      },
      {
        ask: r`(3) Quelle est la probabilité qu’Awa et Yao fassent tous les deux partie du comité ?`,
        steps: [r`Il reste $1$ élève à choisir parmi les $6$ autres : $C_6^1=6$ comités favorables.`, r`$P=\dfrac{6}{56}=\dfrac{3}{28}$.`],
        check: { options: [r`$\dfrac{3}{28}$`, r`$\dfrac{1}{4}$`, r`$\dfrac{2}{8}$`, r`$\dfrac{1}{56}$`], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 1re D — Leçon 6 : Dérivation
  // ===========================================================================
  [`${D6}_p01`]: {
    id: `${D6}_p01_devoir`,
    statement: r`On considère $f(x)=x^2+3x$, $g(x)=\dfrac{1}{x}$ pour $x\neq 0$, et $h(x)=|x|$. On calcule des nombres dérivés à l’aide du taux d’accroissement.`,
    questions: [
      {
        ask: r`Simplifie le taux d’accroissement de $f$ entre $1$ et $x$ ($x\neq 1$).`,
        steps: [r`$\dfrac{f(x)-f(1)}{x-1}=\dfrac{x^2+3x-4}{x-1}=\dfrac{(x-1)(x+4)}{x-1}$.`, r`Le taux vaut $x+4$.`],
        check: { options: [r`$x+4$`, r`$x+3$`, r`$x-4$`, r`$2x+3$`], correct: 0 },
      },
      {
        ask: r`Déduis-en $f^\prime(1)$.`,
        steps: [r`Quand $x$ tend vers $1$, $x+4$ tend vers $5$.`, r`$f^\prime(1)=5$.`],
        check: { options: [r`$5$`, r`$4$`, r`$1$`, r`$3$`], correct: 0 },
      },
      {
        ask: r`Calcule $g^\prime(2)$ par le taux d’accroissement.`,
        steps: [r`$\dfrac{\frac{1}{x}-\frac{1}{2}}{x-2}=\dfrac{2-x}{2x(x-2)}=-\dfrac{1}{2x}$.`, r`Quand $x$ tend vers $2$ : $g^\prime(2)=-\dfrac{1}{4}$.`],
        check: { options: [r`$-\dfrac{1}{4}$`, r`$\dfrac{1}{4}$`, r`$-\dfrac{1}{2}$`, r`$\dfrac{1}{2}$`], correct: 0 },
      },
      {
        ask: r`Le taux d’accroissement de $h$ en $0$ vaut $\dfrac{|x|}{x}$. $h$ est-elle dérivable en $0$ ?`,
        steps: [r`Pour $x>0$ il vaut $1$ ; pour $x<0$ il vaut $-1$.`, r`Pas de limite unique en $0$ : $h$ n’est pas dérivable en $0$.`],
        check: { options: [r`Non, le taux n’a pas de limite en $0$`, r`Oui, $h^\prime(0)=0$`, r`Oui, $h^\prime(0)=1$`, r`Non, $h$ n’est pas définie en $0$`], correct: 0 },
      },
    ],
  },

  [`${D6}_p02`]: {
    id: `${D6}_p02_devoir`,
    statement: r`On considère $f(x)=x^2-4x+1$ sur $\mathbb{R}$, de dérivée $f^\prime(x)=2x-4$, et sa courbe $(C)$.`,
    questions: [
      {
        ask: r`Calcule $f(3)$ et $f^\prime(3)$.`,
        steps: [r`$f(3)=9-12+1=-2$.`, r`$f^\prime(3)=6-4=2$.`],
        check: { options: [r`$f(3)=-2$ ; $f^\prime(3)=2$`, r`$f(3)=2$ ; $f^\prime(3)=-2$`, r`$f(3)=-2$ ; $f^\prime(3)=6$`, r`$f(3)=4$ ; $f^\prime(3)=2$`], correct: 0 },
      },
      {
        ask: r`Détermine une équation de la tangente à $(C)$ au point d’abscisse $3$.`,
        steps: [r`$y=f^\prime(3)(x-3)+f(3)=2(x-3)-2$.`, r`$y=2x-8$.`],
        check: { options: [r`$y=2x-8$`, r`$y=2x-2$`, r`$y=-2x+4$`, r`$y=2x+4$`], correct: 0 },
      },
      {
        ask: r`Quelle est la tangente à $(C)$ au point d’abscisse $2$ ?`,
        steps: [r`$f^\prime(2)=0$ : la tangente est horizontale.`, r`$f(2)=4-8+1=-3$ : tangente d’équation $y=-3$.`],
        check: { options: [r`$y=-3$`, r`$x=2$`, r`$y=0$`, r`$y=2x-3$`], correct: 0 },
      },
      {
        ask: r`Le point $(5 ; 2)$ appartient-il à la tangente au point d’abscisse $3$ ?`,
        steps: [r`On remplace $x$ par $5$ dans $y=2x-8$.`, r`$2\times 5-8=2$ : oui.`],
        check: { options: [r`Oui`, r`Non, on trouve $y=-2$`, r`Non, on trouve $y=10$`, r`Non, le point est sur $(C)$`], correct: 0 },
      },
    ],
  },

  [`${D6}_p03`]: {
    id: `${D6}_p03_devoir`,
    statement: r`On considère $f$ définie par $f(x)=x+1$ si $x<0$ et $f(x)=3$ si $x\geq 0$, puis $g(x)=|x-2|$ sur $\mathbb{R}$.`,
    questions: [
      {
        ask: r`$f$ est-elle continue en $0$ ?`,
        steps: [r`À gauche, $x+1$ tend vers $1$ ; or $f(0)=3$.`, r`$1\neq 3$ : $f$ n’est pas continue en $0$.`],
        check: { options: [r`Non`, r`Oui`, r`Oui, car $f(0)=3$`, r`On ne peut pas savoir`], correct: 0 },
      },
      {
        ask: r`$f$ est-elle dérivable en $0$ ?`,
        steps: [r`Une fonction dérivable en un point y est continue.`, r`$f$ n’est pas continue en $0$, donc elle n’y est pas dérivable.`],
        check: { options: [r`Non, car elle n’est pas continue en $0$`, r`Oui, $f^\prime(0)=0$`, r`Oui, $f^\prime(0)=1$`, r`On ne peut pas conclure`], correct: 0 },
      },
      {
        ask: r`$g$ est continue en $2$. Est-elle dérivable en $2$ ?`,
        steps: [r`Taux en $2$ : $\dfrac{|x-2|}{x-2}$, qui vaut $1$ à droite et $-1$ à gauche.`, r`Pas de limite : $g$ est continue mais pas dérivable en $2$.`],
        check: { options: [r`Non : continue mais pas dérivable`, r`Oui, $g^\prime(2)=0$`, r`Oui, $g^\prime(2)=1$`, r`Non, elle n’est pas continue`], correct: 0 },
      },
      {
        ask: r`Une fonction $k$ vérifie $k^\prime(5)=2$. Que peut-on dire de $k$ en $5$ ?`,
        steps: [r`$k$ est dérivable en $5$.`, r`Donc $k$ est continue en $5$.`],
        check: { options: [r`$k$ est continue en $5$`, r`$k(5)=2$`, r`$k$ n’est pas continue en $5$`, r`Rien`], correct: 0 },
      },
    ],
  },

  [`${D6}_p04`]: {
    id: `${D6}_p04_devoir`,
    statement: r`On utilise les dérivées des fonctions de référence : $(x^n)^\prime=nx^{n-1}$, $(\sqrt{x})^\prime=\dfrac{1}{2\sqrt{x}}$ sur $]0 ; +\infty[$, $(\sin x)^\prime=\cos x$ et $(\cos x)^\prime=-\sin x$.`,
    questions: [
      {
        ask: r`Donne la dérivée de $x\mapsto x^5$.`,
        steps: [r`$n=5$ : $nx^{n-1}=5x^4$.`, r`La dérivée est $x\mapsto 5x^4$.`],
        check: { options: [r`$5x^4$`, r`$4x^5$`, r`$x^4$`, r`$5x^5$`], correct: 0 },
      },
      {
        ask: r`Pour $f(x)=x^7$, calcule $f^\prime(1)$.`,
        steps: [r`$f^\prime(x)=7x^6$.`, r`$f^\prime(1)=7$.`],
        check: { options: [r`$7$`, r`$1$`, r`$6$`, r`$42$`], correct: 0 },
      },
      {
        ask: r`Pour $s(x)=\sqrt{x}$, calcule $s^\prime(9)$.`,
        steps: [r`$s^\prime(9)=\dfrac{1}{2\sqrt{9}}$.`, r`$=\dfrac{1}{6}$.`],
        check: { options: [r`$\dfrac{1}{6}$`, r`$\dfrac{1}{3}$`, r`$\dfrac{1}{18}$`, r`$6$`], correct: 0 },
      },
      {
        ask: r`Pour $c(x)=\cos x$, calcule $c^\prime\!\left(\dfrac{\pi}{2}\right)$.`,
        steps: [r`$c^\prime(x)=-\sin x$.`, r`$c^\prime\!\left(\dfrac{\pi}{2}\right)=-\sin\dfrac{\pi}{2}=-1$.`],
        check: { options: [r`$-1$`, r`$1$`, r`$0$`, r`$-\dfrac{\pi}{2}$`], correct: 0 },
      },
    ],
  },

  [`${D6}_p05`]: {
    id: `${D6}_p05_devoir`,
    statement: r`Calcule les dérivées des fonctions $f(x)=4x^3-2x+7$, $g(x)=(2x+1)(x^2-3)$, $h(x)=\dfrac{3x-1}{x+2}$ pour $x\neq -2$, et $k(x)=\sqrt{4x+1}$ pour $x>-\dfrac{1}{4}$.`,
    questions: [
      {
        ask: r`Calcule $f^\prime(x)$.`,
        steps: [r`On dérive terme à terme : $4\times 3x^2-2+0$.`, r`$f^\prime(x)=12x^2-2$.`],
        check: { options: [r`$12x^2-2$`, r`$12x^2-2x$`, r`$4x^2-2$`, r`$12x^2+5$`], correct: 0 },
      },
      {
        ask: r`Calcule $g^\prime(x)$.`,
        steps: [r`$(uv)^\prime=u^\prime v+uv^\prime$ : $2(x^2-3)+(2x+1)\times 2x$.`, r`$=2x^2-6+4x^2+2x=6x^2+2x-6$.`],
        check: { options: [r`$6x^2+2x-6$`, r`$4x$`, r`$2x^2+2x-6$`, r`$6x^2-6$`], correct: 0 },
      },
      {
        ask: r`Calcule $h^\prime(x)$.`,
        steps: [r`$\dfrac{u^\prime v-uv^\prime}{v^2}=\dfrac{3(x+2)-(3x-1)\times 1}{(x+2)^2}$.`, r`$=\dfrac{7}{(x+2)^2}$.`],
        check: { options: [r`$\dfrac{7}{(x+2)^2}$`, r`$\dfrac{5}{(x+2)^2}$`, r`$\dfrac{-7}{(x+2)^2}$`, r`$3$`], correct: 0 },
      },
      {
        ask: r`Calcule $k^\prime(x)$.`,
        steps: [r`$(\sqrt{ax+b})^\prime=\dfrac{a}{2\sqrt{ax+b}}$ avec $a=4$.`, r`$k^\prime(x)=\dfrac{4}{2\sqrt{4x+1}}=\dfrac{2}{\sqrt{4x+1}}$.`],
        check: { options: [r`$\dfrac{2}{\sqrt{4x+1}}$`, r`$\dfrac{1}{2\sqrt{4x+1}}$`, r`$\dfrac{4}{\sqrt{4x+1}}$`, r`$2\sqrt{4x+1}$`], correct: 0 },
      },
    ],
  },

  [`${D6}_p06`]: {
    id: `${D6}_p06_devoir`,
    statement: r`On étudie les variations de $f(x)=x^3-12x+1$ sur $\mathbb{R}$, puis de $g(x)=-2x+5$ sur $[0 ; 1]$.`,
    questions: [
      {
        ask: r`Calcule et factorise $f^\prime(x)$.`,
        steps: [r`$f^\prime(x)=3x^2-12$.`, r`$=3(x^2-4)=3(x-2)(x+2)$.`],
        check: { options: [r`$3(x-2)(x+2)$`, r`$3(x-4)(x+4)$`, r`$3x(x-4)$`, r`$(x-2)(x+6)$`], correct: 0 },
      },
      {
        ask: r`Sur quel intervalle $f$ est-elle strictement décroissante ?`,
        steps: [r`$f^\prime(x)<0$ entre les racines $-2$ et $2$ (coefficient $3>0$).`, r`$f$ est strictement décroissante sur $[-2 ; 2]$.`],
        check: { options: [r`$[-2 ; 2]$`, r`$]-\infty ; -2]$`, r`$[2 ; +\infty[$`, r`$[0 ; 4]$`], correct: 0 },
      },
      {
        ask: r`Sur quels intervalles $f$ est-elle strictement croissante ?`,
        steps: [r`$f^\prime(x)>0$ à l’extérieur des racines.`, r`$]-\infty ; -2]$ et $[2 ; +\infty[$.`],
        check: { options: [r`$]-\infty ; -2]$ et $[2 ; +\infty[$`, r`$[-2 ; 2]$`, r`$\mathbb{R}$`, r`$[0 ; +\infty[$`], correct: 0 },
      },
      {
        ask: r`$g$ est positive sur $[0 ; 1]$. Est-elle croissante sur cet intervalle ?`,
        steps: [r`$g^\prime(x)=-2<0$.`, r`$g$ est strictement décroissante sur $[0 ; 1]$, bien qu’elle soit positive.`],
        check: { options: [r`Non, elle est décroissante car $g^\prime=-2$`, r`Oui, car elle est positive`, r`Oui, car $g(0)=5$`, r`Elle est constante`], correct: 0 },
      },
    ],
  },

  [`${D6}_p07`]: {
    id: `${D6}_p07_devoir`,
    statement: r`La fonction $f(x)=x^3-12x+1$ a pour dérivée $f^\prime(x)=3(x-2)(x+2)$. Par ailleurs, on cherche le rectangle d’aire maximale parmi les rectangles de périmètre $20$ cm, et on étudie $k(x)=x^3$.`,
    questions: [
      {
        ask: r`Quel extremum relatif $f$ admet-elle en $-2$ ?`,
        steps: [r`$f^\prime$ s’annule en $-2$ et passe du signe plus au signe moins : maximum relatif.`, r`$f(-2)=-8+24+1=17$.`],
        check: { options: [r`Un maximum relatif égal à $17$`, r`Un minimum relatif égal à $17$`, r`Un maximum relatif égal à $-15$`, r`Aucun`], correct: 0 },
      },
      {
        ask: r`Quel extremum relatif $f$ admet-elle en $2$ ?`,
        steps: [r`$f^\prime$ s’annule en $2$ et passe du signe moins au signe plus : minimum relatif.`, r`$f(2)=8-24+1=-15$.`],
        check: { options: [r`Un minimum relatif égal à $-15$`, r`Un maximum relatif égal à $-15$`, r`Un minimum relatif égal à $17$`, r`Aucun`], correct: 0 },
      },
      {
        ask: r`Un rectangle de périmètre $20$ cm a un côté $x$ (en cm, $0<x<10$). Pour quelle valeur de $x$ son aire est-elle maximale ?`,
        steps: [r`L’autre côté vaut $10-x$ : $A(x)=x(10-x)=10x-x^2$ et $A^\prime(x)=10-2x$.`, r`$A^\prime$ s’annule en $5$ en passant de $+$ à $-$ : aire maximale $A(5)=25$ cm², pour un carré.`],
        check: { options: [r`$x=5$ ; aire $25$ cm²`, r`$x=10$ ; aire $100$ cm²`, r`$x=4$ ; aire $24$ cm²`, r`$x=5$ ; aire $50$ cm²`], correct: 0 },
      },
      {
        ask: r`$k^\prime(0)=0$. La fonction $k(x)=x^3$ a-t-elle un extremum relatif en $0$ ?`,
        steps: [r`$k^\prime(x)=3x^2$ est positive des deux côtés de $0$ : pas de changement de signe.`, r`Non : $k$ est croissante, sans extremum en $0$.`],
        check: { options: [r`Non, car $k^\prime$ ne change pas de signe`, r`Oui, un minimum égal à $0$`, r`Oui, un maximum égal à $0$`, r`Oui, car $k^\prime(0)=0$`], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 1re D — Leçon 7 : Barycentre
  // ===========================================================================
  [`${D7}_p01`]: {
    id: `${D7}_p01_devoir`,
    statement: r`$A$ et $B$ sont deux points distincts du plan. Un point $G$ vérifie $3\overrightarrow{GA}-2\overrightarrow{BG}=\vec{0}$. On note $H=\mathrm{bar}\{(A, 1) ; (B, -3)\}$ et on considère aussi le système $\{(A, 5) ; (B, -5)\}$.`,
    questions: [
      {
        ask: r`De quel système $G$ est-il le barycentre ?`,
        steps: [r`$-2\overrightarrow{BG}=2\overrightarrow{GB}$ : l’égalité devient $3\overrightarrow{GA}+2\overrightarrow{GB}=\vec{0}$.`, r`$3+2=5\neq 0$ : $G=\mathrm{bar}\{(A, 3) ; (B, 2)\}$.`],
        check: { options: [r`$\{(A, 3) ; (B, 2)\}$`, r`$\{(A, 3) ; (B, -2)\}$`, r`$\{(A, 2) ; (B, 3)\}$`, r`Il n’existe pas`], correct: 0 },
      },
      {
        ask: r`Exprime $\overrightarrow{AG}$ en fonction de $\overrightarrow{AB}$.`,
        steps: [r`$\overrightarrow{AG}=\dfrac{b}{a+b}\overrightarrow{AB}$ avec $a=3$, $b=2$.`, r`$\overrightarrow{AG}=\dfrac{2}{5}\overrightarrow{AB}$ : $G$ est sur le segment $[AB]$.`],
        check: { options: [r`$\dfrac{2}{5}\overrightarrow{AB}$`, r`$\dfrac{3}{5}\overrightarrow{AB}$`, r`$\dfrac{2}{3}\overrightarrow{AB}$`, r`$2\overrightarrow{AB}$`], correct: 0 },
      },
      {
        ask: r`Exprime $\overrightarrow{AH}$ en fonction de $\overrightarrow{AB}$. $H$ est-il sur le segment $[AB]$ ?`,
        steps: [r`$\overrightarrow{AH}=\dfrac{-3}{1+(-3)}\overrightarrow{AB}=\dfrac{3}{2}\overrightarrow{AB}$.`, r`Coefficients de signes contraires : $H$ est sur $(AB)$, hors du segment $[AB]$.`],
        check: { options: [r`$\dfrac{3}{2}\overrightarrow{AB}$ ; non`, r`$-\dfrac{3}{2}\overrightarrow{AB}$ ; non`, r`$\dfrac{3}{4}\overrightarrow{AB}$ ; oui`, r`$3\overrightarrow{AB}$ ; non`], correct: 0 },
      },
      {
        ask: r`Le système $\{(A, 5) ; (B, -5)\}$ a-t-il un barycentre ?`,
        steps: [r`La somme des coefficients vaut $5+(-5)=0$.`, r`Il n’y a pas de barycentre.`],
        check: { options: [r`Non, la somme des coefficients est nulle`, r`Oui, le milieu de $[AB]$`, r`Oui, le point $A$`, r`Oui, le point $B$`], correct: 0 },
      },
    ],
  },

  [`${D7}_p02`]: {
    id: `${D7}_p02_devoir`,
    statement: r`On considère $G=\mathrm{bar}\{(A, 3) ; (B, 9)\}$, $K=\mathrm{bar}\{(A, 4) ; (B, -6)\}$ et $I=\mathrm{bar}\{(A, -2) ; (B, -2)\}$. Sur une droite graduée, les projetés de $A$ et $B$ ont pour abscisses $0$ et $8$.`,
    questions: [
      {
        ask: r`Écris $G$ avec les coefficients les plus simples.`,
        steps: [r`On divise les deux coefficients par $k=3$.`, r`$G=\mathrm{bar}\{(A, 1) ; (B, 3)\}$.`],
        check: { options: [r`$\mathrm{bar}\{(A, 1) ; (B, 3)\}$`, r`$\mathrm{bar}\{(A, 1) ; (B, 9)\}$`, r`$\mathrm{bar}\{(A, 3) ; (B, 1)\}$`, r`$\mathrm{bar}\{(A, 0) ; (B, 6)\}$`], correct: 0 },
      },
      {
        ask: r`On veut écrire $K$ avec le coefficient $3$ pour $B$. Quel coefficient faut-il donner à $A$ ?`,
        steps: [r`$3=k\times(-6)$ donne $k=-\dfrac{1}{2}$.`, r`Coefficient de $A$ : $-\dfrac{1}{2}\times 4=-2$.`],
        check: { options: [r`$-2$`, r`$2$`, r`$1$`, r`$-\dfrac{1}{2}$`], correct: 0 },
      },
      {
        ask: r`Quel point est $I$ ?`,
        steps: [r`Les coefficients sont égaux et non nuls.`, r`$I$ est l’isobarycentre de $A$ et $B$ : le milieu de $[AB]$.`],
        check: { options: [r`Le milieu de $[AB]$`, r`Le point $A$`, r`Il n’existe pas`, r`Le symétrique de $A$ par rapport à $B$`], correct: 0 },
      },
      {
        ask: r`Quelle est l’abscisse du projeté $G^\prime$ de $G$ sur la droite graduée ?`,
        steps: [r`$G^\prime=\mathrm{bar}\{(A^\prime, 1) ; (B^\prime, 3)\}$ : on garde les mêmes coefficients.`, r`$x_{G^\prime}=\dfrac{1\times 0+3\times 8}{4}=6$.`],
        check: { options: [r`$6$`, r`$2$`, r`$4$`, r`$24$`], correct: 0 },
      },
    ],
  },

  [`${D7}_p03`]: {
    id: `${D7}_p03_devoir`,
    statement: r`On considère $K=\mathrm{bar}\{(C, 2) ; (D, 5)\}$. Dans un repère, on donne $A(2 ; -1)$ et $B(5 ; 3)$.`,
    questions: [
      {
        ask: r`Réduis la somme $2\overrightarrow{MC}+5\overrightarrow{MD}$ pour tout point $M$.`,
        steps: [r`$a\overrightarrow{MA}+b\overrightarrow{MB}=(a+b)\overrightarrow{MG}$.`, r`$2\overrightarrow{MC}+5\overrightarrow{MD}=7\overrightarrow{MK}$.`],
        check: { options: [r`$7\overrightarrow{MK}$`, r`$3\overrightarrow{MK}$`, r`$10\overrightarrow{MK}$`, r`$\overrightarrow{MK}$`], correct: 0 },
      },
      {
        ask: r`Que vaut $3\overrightarrow{MA}-3\overrightarrow{MB}$ pour tout point $M$ ?`,
        steps: [r`La somme des coefficients est nulle : on ne peut pas réduire avec un barycentre.`, r`$3(\overrightarrow{MA}-\overrightarrow{MB})=3\overrightarrow{BA}$, vecteur indépendant de $M$.`],
        check: { options: [r`$3\overrightarrow{BA}$`, r`$\vec{0}$`, r`$6\overrightarrow{MA}$`, r`$3\overrightarrow{AB}$`], correct: 0 },
      },
      {
        ask: r`Calcule les coordonnées de $G=\mathrm{bar}\{(A, 2) ; (B, 1)\}$.`,
        steps: [r`$x_G=\dfrac{2\times 2+1\times 5}{3}=3$.`, r`$y_G=\dfrac{2\times(-1)+1\times 3}{3}=\dfrac{1}{3}$.`],
        check: { options: [r`$\left(3 ; \dfrac{1}{3}\right)$`, r`$(9 ; 1)$`, r`$\left(\dfrac{7}{2} ; 1\right)$`, r`$\left(4 ; \dfrac{5}{3}\right)$`], correct: 0 },
      },
      {
        ask: r`Calcule les coordonnées de $L=\mathrm{bar}\{(A, 3) ; (B, -1)\}$.`,
        steps: [r`Somme des coefficients : $2$. $x_L=\dfrac{6-5}{2}=\dfrac{1}{2}$.`, r`$y_L=\dfrac{-3-3}{2}=-3$.`],
        check: { options: [r`$\left(\dfrac{1}{2} ; -3\right)$`, r`$(1 ; -6)$`, r`$\left(\dfrac{11}{2} ; 0\right)$`, r`$\left(\dfrac{1}{4} ; -\dfrac{3}{2}\right)$`], correct: 0 },
      },
    ],
  },

  [`${D7}_p04`]: {
    id: `${D7}_p04_devoir`,
    statement: r`Un point $G$ vérifie $2\overrightarrow{AG}+\overrightarrow{GB}+3\overrightarrow{GC}=\vec{0}$. Dans un repère, on donne $A(0 ; 0)$, $B(4 ; 0)$ et $C(0 ; 6)$.`,
    questions: [
      {
        ask: r`De quel système $G$ est-il le barycentre ?`,
        steps: [r`$2\overrightarrow{AG}=-2\overrightarrow{GA}$ : l’égalité devient $-2\overrightarrow{GA}+\overrightarrow{GB}+3\overrightarrow{GC}=\vec{0}$.`, r`Somme $-2+1+3=2\neq 0$ : $G=\mathrm{bar}\{(A, -2) ; (B, 1) ; (C, 3)\}$.`],
        check: { options: [r`$\{(A, -2) ; (B, 1) ; (C, 3)\}$`, r`$\{(A, 2) ; (B, 1) ; (C, 3)\}$`, r`$\{(A, -2) ; (B, -1) ; (C, 3)\}$`, r`Il n’existe pas`], correct: 0 },
      },
      {
        ask: r`Exprime $\overrightarrow{AG}$ en fonction de $\overrightarrow{AB}$ et $\overrightarrow{AC}$.`,
        steps: [r`$\overrightarrow{AG}=\dfrac{b}{a+b+c}\overrightarrow{AB}+\dfrac{c}{a+b+c}\overrightarrow{AC}$ avec une somme égale à $2$.`, r`$\overrightarrow{AG}=\dfrac{1}{2}\overrightarrow{AB}+\dfrac{3}{2}\overrightarrow{AC}$.`],
        check: { options: [r`$\dfrac{1}{2}\overrightarrow{AB}+\dfrac{3}{2}\overrightarrow{AC}$`, r`$\overrightarrow{AB}+3\overrightarrow{AC}$`, r`$\dfrac{1}{6}\overrightarrow{AB}+\dfrac{1}{2}\overrightarrow{AC}$`, r`$-\overrightarrow{AB}+\dfrac{3}{2}\overrightarrow{AC}$`], correct: 0 },
      },
      {
        ask: r`Calcule les coordonnées du centre de gravité du triangle $ABC$.`,
        steps: [r`C’est l’isobarycentre : moyenne des coordonnées.`, r`$\left(\dfrac{0+4+0}{3} ; \dfrac{0+0+6}{3}\right)=\left(\dfrac{4}{3} ; 2\right)$.`],
        check: { options: [r`$\left(\dfrac{4}{3} ; 2\right)$`, r`$(2 ; 3)$`, r`$(4 ; 6)$`, r`$\left(\dfrac{4}{3} ; 3\right)$`], correct: 0 },
      },
      {
        ask: r`Calcule les coordonnées de $E=\mathrm{bar}\{(A, 1) ; (B, 2) ; (C, 1)\}$.`,
        steps: [r`Somme des coefficients : $4$. $x_E=\dfrac{0+8+0}{4}=2$.`, r`$y_E=\dfrac{0+0+6}{4}=\dfrac{3}{2}$.`],
        check: { options: [r`$\left(2 ; \dfrac{3}{2}\right)$`, r`$\left(\dfrac{8}{3} ; 2\right)$`, r`$(2 ; 6)$`, r`$\left(1 ; \dfrac{3}{2}\right)$`], correct: 0 },
      },
    ],
  },

  [`${D7}_p05`]: {
    id: `${D7}_p05_devoir`,
    statement: r`On considère $G=\mathrm{bar}\{(A, 2) ; (B, 2) ; (C, 1)\}$ et $H$ le milieu de $[AB]$. Un point $P$ vérifie $2\overrightarrow{PA}+\overrightarrow{PB}-\overrightarrow{PC}+3\overrightarrow{PD}=\vec{0}$. Enfin, $EFRS$ est un parallélogramme avec $E(0 ; 0)$, $F(6 ; 0)$, $R(8 ; 4)$ et $S(2 ; 4)$.`,
    questions: [
      {
        ask: r`Par quel point pondéré peut-on remplacer $(A, 2)$ et $(B, 2)$ dans le calcul de $G$ ?`,
        steps: [r`$H=\mathrm{bar}\{(A, 2) ; (B, 2)\}$, barycentre partiel.`, r`On le remplace par $(H, 2+2)=(H, 4)$.`],
        check: { options: [r`$(H, 4)$`, r`$(H, 2)$`, r`$(H, 1)$`, r`$(H, 5)$`], correct: 0 },
      },
      {
        ask: r`Déduis-en $\overrightarrow{HG}$ en fonction de $\overrightarrow{HC}$.`,
        steps: [r`$G=\mathrm{bar}\{(H, 4) ; (C, 1)\}$.`, r`$\overrightarrow{HG}=\dfrac{1}{5}\overrightarrow{HC}$.`],
        check: { options: [r`$\dfrac{1}{5}\overrightarrow{HC}$`, r`$\dfrac{4}{5}\overrightarrow{HC}$`, r`$\dfrac{1}{4}\overrightarrow{HC}$`, r`$5\overrightarrow{HC}$`], correct: 0 },
      },
      {
        ask: r`Réduis $2\overrightarrow{MA}+\overrightarrow{MB}-\overrightarrow{MC}+3\overrightarrow{MD}$ pour tout point $M$.`,
        steps: [r`$P=\mathrm{bar}\{(A, 2) ; (B, 1) ; (C, -1) ; (D, 3)\}$, de somme $5$.`, r`La somme vaut $5\overrightarrow{MP}$.`],
        check: { options: [r`$5\overrightarrow{MP}$`, r`$7\overrightarrow{MP}$`, r`$\overrightarrow{MP}$`, r`$\vec{0}$`], correct: 0 },
      },
      {
        ask: r`Calcule les coordonnées de l’isobarycentre de $E$, $F$, $R$, $S$.`,
        steps: [r`$\left(\dfrac{0+6+8+2}{4} ; \dfrac{0+0+4+4}{4}\right)=(4 ; 2)$.`, r`C’est le centre du parallélogramme (milieu de $[ER]$ : $(4 ; 2)$ ✓).`],
        check: { options: [r`$(4 ; 2)$`, r`$(3 ; 2)$`, r`$(4 ; 4)$`, r`$(16 ; 8)$`], correct: 0 },
      },
    ],
  },

  [`${D7}_p06`]: {
    id: `${D7}_p06_devoir`,
    statement: r`$O$ est un point du plan et $f(M)=OM$. Par ailleurs, $A$ et $B$ sont deux points tels que $AB=8$ ; $G$ est le milieu de $[AB]$, et on admet que $MA^2+MB^2=2MG^2+32$ pour tout point $M$.`,
    questions: [
      {
        ask: r`Quelle est la ligne de niveau $5$ de $f$ ? et la ligne de niveau $-2$ ?`,
        steps: [r`$OM=5$ : cercle de centre $O$ et de rayon $5$.`, r`Une distance n’est jamais négative : la ligne de niveau $-2$ est vide.`],
        check: { options: [r`Un cercle de rayon $5$ ; l’ensemble vide`, r`Un cercle de rayon $5$ ; un cercle de rayon $2$`, r`Un disque ; l’ensemble vide`, r`Le point $O$ ; l’ensemble vide`], correct: 0 },
      },
      {
        ask: r`Détermine la ligne de niveau $50$ de $M\mapsto MA^2+MB^2$.`,
        steps: [r`$2MG^2+32=50$ donne $MG^2=9$.`, r`$MG=3$ : cercle de centre $G$ et de rayon $3$.`],
        check: { options: [r`Le cercle de centre $G$ et de rayon $3$`, r`Le cercle de centre $G$ et de rayon $9$`, r`Le cercle de centre $A$ et de rayon $3$`, r`L’ensemble vide`], correct: 0 },
      },
      {
        ask: r`Détermine la ligne de niveau $20$ de $M\mapsto MA^2+MB^2$.`,
        steps: [r`$2MG^2+32=20$ donne $MG^2=-6$.`, r`Impossible : la ligne de niveau $20$ est vide.`],
        check: { options: [r`L’ensemble vide`, r`Le point $G$`, r`Le cercle de rayon $\sqrt{6}$`, r`La médiatrice de $[AB]$`], correct: 0 },
      },
      {
        ask: r`Quelle est la ligne de niveau $1$ de $M\mapsto\dfrac{MA}{MB}$ ?`,
        steps: [r`$\dfrac{MA}{MB}=1$ équivaut à $MA=MB$.`, r`C’est la médiatrice du segment $[AB]$.`],
        check: { options: [r`La médiatrice de $[AB]$`, r`La droite $(AB)$`, r`Le cercle de diamètre $[AB]$`, r`Le point $G$ seulement`], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 1re D — Leçon 8 : Extension de la notion de limite
  // ===========================================================================
  [`${D8}_p01`]: {
    id: `${D8}_p01_devoir`,
    statement: r`On étudie des limites infinies en un réel, pour des fonctions de la forme $\dfrac{k}{(x-a)^n}$.`,
    questions: [
      {
        ask: r`Calcule $\lim\limits_{x\to 3}\dfrac{1}{(x-3)^4}$.`,
        steps: [r`Exposant pair : $(x-3)^4$ tend vers $0$ en restant positif.`, r`La limite vaut $+\infty$ des deux côtés.`],
        check: { options: [r`$+\infty$`, r`$-\infty$`, r`$0$`, r`$+\infty$ à droite, $-\infty$ à gauche`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim\limits_{x\to -1,\ x<-1}\dfrac{1}{(x+1)^3}$.`,
        steps: [r`Pour $x<-1$, $x+1<0$, donc $(x+1)^3<0$ (exposant impair) et tend vers $0$.`, r`La limite vaut $-\infty$.`],
        check: { options: [r`$-\infty$`, r`$+\infty$`, r`$0$`, r`$-1$`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim\limits_{x\to 2,\ x>2}\dfrac{1}{x-2}$.`,
        steps: [r`Juste à droite de $2$, $x-2$ est petit et positif.`, r`Son inverse tend vers $+\infty$.`],
        check: { options: [r`$+\infty$`, r`$-\infty$`, r`$0$`, r`$\dfrac{1}{2}$`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim\limits_{x\to 0}\dfrac{-5}{x^2}$.`,
        steps: [r`$\dfrac{1}{x^2}$ tend vers $+\infty$ (exposant pair).`, r`On multiplie par $-5<0$ : la limite vaut $-\infty$.`],
        check: { options: [r`$-\infty$`, r`$+\infty$`, r`$-5$`, r`$0$`], correct: 0 },
      },
    ],
  },

  [`${D8}_p02`]: {
    id: `${D8}_p02_devoir`,
    statement: r`On considère $f(x)=\dfrac{3}{x-5}$ sur $\mathbb{R}\setminus\{5\}$ et $g(x)=\dfrac{1}{(x+4)^2}$ sur $\mathbb{R}\setminus\{-4\}$. Une autre fonction $h$ vérifie $\lim\limits_{x\to 2}h(x)=-\infty$.`,
    questions: [
      {
        ask: r`Calcule la limite de $f$ à droite en $5$ et donne l’asymptote correspondante.`,
        steps: [r`Pour $x>5$, $x-5$ est petit et positif : $\dfrac{3}{x-5}$ tend vers $+\infty$.`, r`La droite d’équation $x=5$ est asymptote verticale.`],
        check: { options: [r`$+\infty$ ; asymptote $x=5$`, r`$-\infty$ ; asymptote $y=5$`, r`$0$ ; asymptote $y=0$`, r`$+\infty$ ; asymptote $y=5$`], correct: 0 },
      },
      {
        ask: r`Calcule la limite de $f$ à gauche en $5$.`,
        steps: [r`Pour $x<5$, $x-5$ est petit et négatif.`, r`$\dfrac{3}{x-5}$ tend vers $-\infty$.`],
        check: { options: [r`$-\infty$`, r`$+\infty$`, r`$0$`, r`$3$`], correct: 0 },
      },
      {
        ask: r`La courbe de $g$ admet-elle une asymptote verticale ? Laquelle ?`,
        steps: [r`$(x+4)^2$ tend vers $0$ en restant positif : $g$ tend vers $+\infty$ en $-4$.`, r`La droite d’équation $x=-4$ est asymptote verticale.`],
        check: { options: [r`Oui, la droite $x=-4$`, r`Oui, la droite $x=4$`, r`Oui, la droite $y=-4$`, r`Non`], correct: 0 },
      },
      {
        ask: r`Que traduit graphiquement $\lim\limits_{x\to 2}h(x)=-\infty$ ?`,
        steps: [r`Une limite infinie en un réel donne une asymptote verticale.`, r`La droite d’équation $x=2$ est asymptote verticale à la courbe de $h$.`],
        check: { options: [r`La droite $x=2$ est asymptote verticale`, r`La droite $y=2$ est asymptote horizontale`, r`La droite $x=2$ est asymptote horizontale`, r`La courbe passe par $(2 ; 0)$`], correct: 0 },
      },
    ],
  },

  [`${D8}_p03`]: {
    id: `${D8}_p03_devoir`,
    statement: r`On calcule des limites à l’infini de fonctions élémentaires, et on interprète graphiquement.`,
    questions: [
      {
        ask: r`Calcule $\lim\limits_{x\to -\infty}x^4$.`,
        steps: [r`L’exposant $4$ est pair.`, r`La limite vaut $+\infty$.`],
        check: { options: [r`$+\infty$`, r`$-\infty$`, r`$0$`, r`$4$`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim\limits_{x\to -\infty}x^9$.`,
        steps: [r`L’exposant $9$ est impair.`, r`La limite vaut $-\infty$.`],
        check: { options: [r`$-\infty$`, r`$+\infty$`, r`$0$`, r`$9$`], correct: 0 },
      },
      {
        ask: r`Pour $f(x)=3+\dfrac{1}{x^2}$, calcule la limite en $+\infty$ et donne l’asymptote.`,
        steps: [r`$\dfrac{1}{x^2}$ tend vers $0$, donc $f(x)$ tend vers $3$.`, r`La droite d’équation $y=3$ est asymptote horizontale en $+\infty$.`],
        check: { options: [r`$3$ ; $y=3$`, r`$+\infty$ ; aucune`, r`$0$ ; $y=0$`, r`$3$ ; $x=3$`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim\limits_{x\to -\infty}\dfrac{1}{x^6}$.`,
        steps: [r`$x^6$ tend vers $+\infty$ en valeur absolue.`, r`Son inverse tend vers $0$ (quelle que soit la parité).`],
        check: { options: [r`$0$`, r`$+\infty$`, r`$-\infty$`, r`$1$`], correct: 0 },
      },
    ],
  },

  [`${D8}_p04`]: {
    id: `${D8}_p04_devoir`,
    statement: r`On calcule des limites de sommes et de produits de fonctions, en repérant les formes indéterminées.`,
    questions: [
      {
        ask: r`Calcule $\lim\limits_{x\to +\infty}\left(x^2+\dfrac{1}{x}\right)$.`,
        steps: [r`$x^2$ tend vers $+\infty$ et $\dfrac{1}{x}$ tend vers $0$.`, r`La somme tend vers $+\infty$.`],
        check: { options: [r`$+\infty$`, r`$0$`, r`$1$`, r`Forme indéterminée`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim\limits_{x\to -\infty}(-3x^5)$.`,
        steps: [r`$x^5$ tend vers $-\infty$ (exposant impair).`, r`On multiplie par $-3<0$ : la limite vaut $+\infty$.`],
        check: { options: [r`$+\infty$`, r`$-\infty$`, r`$-3$`, r`$0$`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim\limits_{x\to -\infty}(x^4\times x^3)$.`,
        steps: [r`$x^4$ tend vers $+\infty$ et $x^3$ vers $-\infty$.`, r`Règle des signes : le produit tend vers $-\infty$.`],
        check: { options: [r`$-\infty$`, r`$+\infty$`, r`$0$`, r`Forme indéterminée`], correct: 0 },
      },
      {
        ask: r`$\lim\limits_{x\to +\infty}(x^2-x)$ est une forme « $+\infty-\infty$ ». Lève l’indétermination.`,
        steps: [r`On factorise : $x^2-x=x(x-1)$.`, r`$x$ et $x-1$ tendent vers $+\infty$ : la limite vaut $+\infty$.`],
        check: { options: [r`$+\infty$`, r`$0$`, r`$-\infty$`, r`On ne peut pas conclure`], correct: 0 },
      },
    ],
  },

  [`${D8}_p05`]: {
    id: `${D8}_p05_devoir`,
    statement: r`On calcule des limites d’inverses et de quotients. Par ailleurs, deux fonctions vérifient $\lim\limits_{x\to 0}f(x)=-\infty$ et $\lim\limits_{x\to 0}g(x)=4$.`,
    questions: [
      {
        ask: r`Calcule $\lim\limits_{x\to 2}\dfrac{1}{x^2+1}$.`,
        steps: [r`$x^2+1$ tend vers $5\neq 0$.`, r`L’inverse tend vers $\dfrac{1}{5}$.`],
        check: { options: [r`$\dfrac{1}{5}$`, r`$5$`, r`$\dfrac{1}{3}$`, r`$0$`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim\limits_{x\to +\infty}\dfrac{1}{x^3+2}$.`,
        steps: [r`$x^3+2$ tend vers $+\infty$.`, r`Son inverse tend vers $0$.`],
        check: { options: [r`$0$`, r`$\dfrac{1}{2}$`, r`$+\infty$`, r`$-\infty$`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim\limits_{x\to 1,\ x>1}\dfrac{1}{1-x}$.`,
        steps: [r`Pour $x>1$, $1-x$ tend vers $0$ en restant négatif.`, r`L’inverse tend vers $-\infty$.`],
        check: { options: [r`$-\infty$`, r`$+\infty$`, r`$0$`, r`$1$`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim\limits_{x\to 0}\dfrac{f(x)}{g(x)}$.`,
        steps: [r`$\dfrac{f}{g}=f\times\dfrac{1}{g}$, avec $\dfrac{1}{g}$ qui tend vers $\dfrac{1}{4}>0$.`, r`$-\infty$ fois un nombre positif : $-\infty$.`],
        check: { options: [r`$-\infty$`, r`$+\infty$`, r`$-\dfrac{1}{4}$`, r`Forme indéterminée`], correct: 0 },
      },
    ],
  },

  [`${D8}_p06`]: {
    id: `${D8}_p06_devoir`,
    statement: r`On calcule des limites à l’infini de polynômes et de fonctions rationnelles à l’aide des termes de plus haut degré.`,
    questions: [
      {
        ask: r`Calcule $\lim\limits_{x\to +\infty}(2x^3-5x^4+x)$.`,
        steps: [r`Terme de plus haut degré : $-5x^4$.`, r`$x^4$ tend vers $+\infty$, donc $-5x^4$ tend vers $-\infty$.`],
        check: { options: [r`$-\infty$`, r`$+\infty$`, r`$0$`, r`$-5$`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim\limits_{x\to -\infty}\dfrac{4x^3-x^2+1}{2x^3+7}$ et interprète.`,
        steps: [r`Quotient des termes de plus haut degré : $\dfrac{4x^3}{2x^3}=2$.`, r`La limite vaut $2$ : la droite $y=2$ est asymptote horizontale en $-\infty$.`],
        check: { options: [r`$2$ ; asymptote $y=2$`, r`$+\infty$ ; aucune`, r`$\dfrac{1}{7}$ ; asymptote $y=\dfrac{1}{7}$`, r`$-\infty$ ; aucune`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim\limits_{x\to +\infty}\dfrac{x^2+1}{3x-2}$.`,
        steps: [r`$\dfrac{x^2}{3x}=\dfrac{x}{3}$.`, r`$\dfrac{x}{3}$ tend vers $+\infty$.`],
        check: { options: [r`$+\infty$`, r`$\dfrac{1}{3}$`, r`$0$`, r`$-\dfrac{1}{2}$`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim\limits_{x\to -\infty}\dfrac{5x+1}{x^2+4}$.`,
        steps: [r`$\dfrac{5x}{x^2}=\dfrac{5}{x}$.`, r`$\dfrac{5}{x}$ tend vers $0$.`],
        check: { options: [r`$0$`, r`$5$`, r`$-\infty$`, r`$\dfrac{1}{4}$`], correct: 0 },
      },
    ],
  },

  [`${D8}_p07`]: {
    id: `${D8}_p07_devoir`,
    statement: r`On considère $f(x)=3x+\sin x$ sur $\mathbb{R}$. Par ailleurs, une fonction $h$ vérifie seulement $h(x)\leq x^2$ pour tout réel $x$.`,
    questions: [
      {
        ask: r`Encadre $f(x)$ pour tout réel $x$.`,
        steps: [r`$-1\leq\sin x\leq 1$.`, r`Donc $3x-1\leq f(x)\leq 3x+1$.`],
        check: { options: [r`$3x-1\leq f(x)\leq 3x+1$`, r`$-1\leq f(x)\leq 1$`, r`$3x\leq f(x)\leq 3x+3$`, r`$2x\leq f(x)\leq 4x$`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim\limits_{x\to +\infty}f(x)$.`,
        steps: [r`$f(x)\geq 3x-1$ et $3x-1$ tend vers $+\infty$.`, r`Par comparaison (minoration), $f$ tend vers $+\infty$.`],
        check: { options: [r`$+\infty$`, r`$-\infty$`, r`$3$`, r`Pas de limite`], correct: 0 },
      },
      {
        ask: r`Calcule $\lim\limits_{x\to -\infty}f(x)$.`,
        steps: [r`$f(x)\leq 3x+1$ et $3x+1$ tend vers $-\infty$.`, r`Par comparaison (majoration), $f$ tend vers $-\infty$.`],
        check: { options: [r`$-\infty$`, r`$+\infty$`, r`$-3$`, r`Pas de limite`], correct: 0 },
      },
      {
        ask: r`Que peut-on dire de la limite de $h$ en $+\infty$ ?`,
        steps: [r`$h$ est majorée par $x^2$, qui tend vers $+\infty$.`, r`Une majoration par une fonction qui tend vers $+\infty$ ne permet aucune conclusion.`],
        check: { options: [r`On ne peut rien conclure`, r`Elle vaut $+\infty$`, r`Elle vaut $-\infty$`, r`Elle vaut $0$`], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 1re D — Leçon 9 : Étude et représentation graphique d’une fonction
  // ===========================================================================
  [`${D9}_p01`]: {
    id: `${D9}_p01_devoir`,
    statement: r`On considère $f(x)=\dfrac{5}{2+x^2}$ et $g(x)=x^4-3|x|+2$, définies sur $\mathbb{R}$, ainsi que $h(x)=\dfrac{x^2}{x+3}$. Une fonction $p$, paire et définie sur $\mathbb{R}$, vérifie $p(2)=7$.`,
    questions: [
      {
        ask: r`La fonction $f$ est-elle paire ?`,
        steps: [r`$D_f=\mathbb{R}$ est symétrique par rapport à $0$.`, r`$(-x)^2=x^2$ donne $f(-x)=\dfrac{5}{2+x^2}=f(x)$ : $f$ est paire.`],
        check: { options: [r`Oui`, r`Non, elle est impaire`, r`Non, ni paire ni impaire`, r`On ne peut pas savoir`], correct: 0 },
      },
      {
        ask: r`Calcule $g(-x)$.`,
        steps: [r`$(-x)^4=x^4$ et $|-x|=|x|$.`, r`$g(-x)=x^4-3|x|+2=g(x)$ : $g$ est paire.`],
        check: { options: [r`$x^4-3|x|+2$`, r`$-x^4+3|x|-2$`, r`$x^4+3|x|+2$`, r`$-x^4-3|x|+2$`], correct: 0 },
      },
      {
        ask: r`La fonction $h$ est-elle paire ?`,
        steps: [r`$D_h=\mathbb{R}\setminus\{-3\}$ : $3\in D_h$ mais $-3\notin D_h$.`, r`$D_h$ n’est pas symétrique par rapport à $0$ : $h$ n’est ni paire ni impaire.`],
        check: { options: [r`Non, ni paire ni impaire`, r`Oui`, r`Non, elle est impaire`, r`Oui, car $(-x)^2=x^2$`], correct: 0 },
      },
      {
        ask: r`Que vaut $p(-2)$ ?`,
        steps: [r`$p$ est paire : $p(-2)=p(2)$.`, r`$p(-2)=7$ ; sa courbe est symétrique par rapport à l’axe des ordonnées.`],
        check: { options: [r`$7$`, r`$-7$`, r`$0$`, r`$\dfrac{1}{7}$`], correct: 0 },
      },
    ],
  },

  [`${D9}_p02`]: {
    id: `${D9}_p02_devoir`,
    statement: r`On considère, sur $\mathbb{R}$, $f(x)=x^3-4x$, $g(x)=\dfrac{2x}{x^2+3}$ et $h(x)=x^3+1$. Une fonction $k$, impaire et définie sur $\mathbb{R}$, vérifie $k(3)=-5$.`,
    questions: [
      {
        ask: r`Calcule $f(-x)$ et conclus.`,
        steps: [r`$f(-x)=(-x)^3-4(-x)=-x^3+4x$.`, r`$-x^3+4x=-(x^3-4x)=-f(x)$ : $f$ est impaire.`],
        check: { options: [r`$-f(x)$ : $f$ est impaire`, r`$f(x)$ : $f$ est paire`, r`$x^3+4x$ : ni paire ni impaire`, r`$-x^3-4x$ : ni paire ni impaire`], correct: 0 },
      },
      {
        ask: r`La fonction $g$ est-elle impaire ?`,
        steps: [r`$D_g=\mathbb{R}$ car $x^2+3>0$. $g(-x)=\dfrac{-2x}{x^2+3}$.`, r`$g(-x)=-g(x)$ : $g$ est impaire.`],
        check: { options: [r`Oui`, r`Non, elle est paire`, r`Non, ni paire ni impaire`, r`Non, car $D_g$ n’est pas symétrique`], correct: 0 },
      },
      {
        ask: r`La fonction $h$ est-elle impaire ?`,
        steps: [r`$h(-x)=-x^3+1$, alors que $-h(x)=-x^3-1$.`, r`$h(-x)$ n’est ni $h(x)$ ni $-h(x)$ : $h$ n’est ni paire ni impaire.`],
        check: { options: [r`Non, ni paire ni impaire`, r`Oui`, r`Non, elle est paire`, r`Oui, car $x^3$ est impaire`], correct: 0 },
      },
      {
        ask: r`Que vaut $k(-3)$ ?`,
        steps: [r`$k$ est impaire : $k(-3)=-k(3)$.`, r`$k(-3)=5$ ; sa courbe est symétrique par rapport à l’origine $O$.`],
        check: { options: [r`$5$`, r`$-5$`, r`$0$`, r`$-\dfrac{1}{5}$`], correct: 0 },
      },
    ],
  },

  [`${D9}_p03`]: {
    id: `${D9}_p03_devoir`,
    statement: r`On considère $f(x)=3(x+2)^2-1$, $u(x)=x^2+6x+4$ et $g(x)=(x+1)^3+2$ sur $\mathbb{R}$, ainsi que $q(x)=2+\dfrac{3}{x-1}$ sur $\mathbb{R}\setminus\{1\}$.`,
    questions: [
      {
        ask: r`Pour montrer que la droite d’équation $x=-2$ est un axe de symétrie de la courbe de $f$, quelle égalité établit-on ?`,
        steps: [r`Avec $a=-2$, on a $2a-x=-4-x$.`, r`On montre $f(-4-x)=f(x)$ : en effet $(-4-x+2)^2=(x+2)^2$.`],
        check: { options: [r`$f(-4-x)=f(x)$`, r`$f(4-x)=f(x)$`, r`$f(-4-x)+f(x)=-2$`, r`$f(-x)=f(x)$`], correct: 0 },
      },
      {
        ask: r`On pose $v(x)=u(x-3)$. Développe $v(x)$.`,
        steps: [r`$v(x)=(x-3)^2+6(x-3)+4=x^2-6x+9+6x-18+4$.`, r`$v(x)=x^2-5$ est paire : la droite $x=-3$ est un axe de symétrie de la courbe de $u$.`],
        check: { options: [r`$x^2-5$`, r`$x^2+5$`, r`$x^2-12x+31$`, r`$x^2-13$`], correct: 0 },
      },
      {
        ask: r`Calcule $g(-2-x)+g(x)$.`,
        steps: [r`$g(-2-x)=(-1-x)^3+2=-(x+1)^3+2$.`, r`La somme vaut $4=2\times 2$ : $A(-1 ; 2)$ est centre de symétrie.`],
        check: { options: [r`$4$`, r`$2$`, r`$0$`, r`$2(x+1)^3+4$`], correct: 0 },
      },
      {
        ask: r`Quel point est centre de symétrie de la courbe de $q$ ?`,
        steps: [r`$q(2-x)+q(x)=2+\dfrac{3}{1-x}+2+\dfrac{3}{x-1}=4$.`, r`$4=2\times 2$ avec $a=1$ : le centre est $A(1 ; 2)$.`],
        check: { options: [r`$A(1 ; 2)$`, r`$A(2 ; 1)$`, r`$A(1 ; 4)$`, r`$O(0 ; 0)$`], correct: 0 },
      },
    ],
  },

  [`${D9}_p04`]: {
    id: `${D9}_p04_devoir`,
    statement: r`On considère $f(x)=\cos(3x)$, $g(x)=\sin\left(\dfrac{x}{2}+\dfrac{\pi}{3}\right)$ et $h(x)=\tan(2x)$. Une fonction $p$ définie sur $\mathbb{R}$ est périodique de période $5$ et vérifie $p(1)=3$.`,
    questions: [
      {
        ask: r`Quelle est la période de $f$ ?`,
        steps: [r`$f\left(x+\dfrac{2\pi}{3}\right)=\cos(3x+2\pi)$.`, r`Le cosinus est $2\pi$-périodique : la période est $\dfrac{2\pi}{3}$.`],
        check: { options: [r`$\dfrac{2\pi}{3}$`, r`$6\pi$`, r`$2\pi$`, r`$\dfrac{\pi}{3}$`], correct: 0 },
      },
      {
        ask: r`Quelle est la période de $g$ ?`,
        steps: [r`$g(x+4\pi)=\sin\left(\dfrac{x}{2}+2\pi+\dfrac{\pi}{3}\right)$.`, r`Le sinus est $2\pi$-périodique : la période est $4\pi$.`],
        check: { options: [r`$4\pi$`, r`$\pi$`, r`$2\pi$`, r`$\dfrac{2\pi}{3}$`], correct: 0 },
      },
      {
        ask: r`Quelle est la période de $h$ ?`,
        steps: [r`$h\left(x+\dfrac{\pi}{2}\right)=\tan(2x+\pi)$.`, r`La tangente est $\pi$-périodique : la période est $\dfrac{\pi}{2}$.`],
        check: { options: [r`$\dfrac{\pi}{2}$`, r`$\pi$`, r`$2\pi$`, r`$4\pi$`], correct: 0 },
      },
      {
        ask: r`Que vaut $p(16)$ ?`,
        steps: [r`$16=1+3\times 5$ : $p(16)=p(1+3T)$.`, r`Tout multiple de la période est une période : $p(16)=p(1)=3$.`],
        check: { options: [r`$3$`, r`$48$`, r`$15$`, r`On ne peut pas savoir`], correct: 0 },
      },
    ],
  },

  [`${D9}_p05`]: {
    id: `${D9}_p05_devoir`,
    statement: r`On considère $f(x)=\dfrac{x^2+2x-1}{x-3}$ sur $\mathbb{R}\setminus\{3\}$, et $g(x)=-4+\dfrac{1}{x^2}$ sur $\mathbb{R}^*$.`,
    questions: [
      {
        ask: r`Détermine les réels $a$, $b$, $c$ tels que $f(x)=ax+b+\dfrac{c}{x-3}$.`,
        steps: [r`Division euclidienne : $x^2+2x-1=(x-3)(x+5)+14$.`, r`Vérification : $(x-3)(x+5)=x^2+2x-15$, et $-15+14=-1$. Donc $a=1$, $b=5$, $c=14$.`],
        check: { options: [r`$a=1$, $b=5$, $c=14$`, r`$a=1$, $b=-1$, $c=2$`, r`$a=1$, $b=2$, $c=-1$`, r`$a=1$, $b=5$, $c=-16$`], correct: 0 },
      },
      {
        ask: r`Quelle droite est asymptote oblique à la courbe de $f$, et en quels infinis ?`,
        steps: [r`$f(x)-(x+5)=\dfrac{14}{x-3}$ tend vers $0$ en $+\infty$ et en $-\infty$.`, r`La droite $y=x+5$ est asymptote en $+\infty$ et en $-\infty$.`],
        check: { options: [r`$y=x+5$, en $+\infty$ et en $-\infty$`, r`$y=x+5$, en $+\infty$ seulement`, r`$y=x-3$, en $+\infty$ et en $-\infty$`, r`$x=3$, en $+\infty$`], correct: 0 },
      },
      {
        ask: r`Sur $]3 ; +\infty[$, la courbe de $f$ est-elle au-dessus ou au-dessous de cette droite ?`,
        steps: [r`On étudie le signe de $f(x)-(x+5)=\dfrac{14}{x-3}$.`, r`Pour $x>3$, il est positif : la courbe est au-dessus de la droite.`],
        check: { options: [r`Au-dessus`, r`Au-dessous`, r`Elles se coupent en $x=4$`, r`Elles sont confondues`], correct: 0 },
      },
      {
        ask: r`La droite d’équation $y=-4$ est-elle une asymptote oblique à la courbe de $g$ ?`,
        steps: [r`$g(x)-(-4)=\dfrac{1}{x^2}$ tend vers $0$ à l’infini.`, r`Mais le coefficient directeur est nul : c’est une asymptote horizontale, pas oblique.`],
        check: { options: [r`Non, c’est une asymptote horizontale`, r`Oui, en $+\infty$ seulement`, r`Oui, en $+\infty$ et en $-\infty$`, r`Non, c’est une asymptote verticale`], correct: 0 },
      },
    ],
  },

  [`${D9}_p06`]: {
    id: `${D9}_p06_devoir`,
    statement: r`On étudie $f(x)=x^3-12x+3$ sur $\mathbb{R}$. Par ailleurs, le coût moyen de fabrication de $x$ objets est $C(x)=x-4+\dfrac{100}{x}$ pour $x\in[2 ; 40]$, avec $C^\prime(x)=\dfrac{(x-10)(x+10)}{x^2}$.`,
    questions: [
      {
        ask: r`Calcule $f^\prime(x)$ et factorise-la.`,
        steps: [r`$f^\prime(x)=3x^2-12$.`, r`$f^\prime(x)=3(x^2-4)=3(x-2)(x+2)$.`],
        check: { options: [r`$3(x-2)(x+2)$`, r`$3(x-4)(x+4)$`, r`$3x^2-12x$`, r`$(x-2)(x+2)$`], correct: 0 },
      },
      {
        ask: r`Sur quel intervalle $f$ est-elle décroissante ?`,
        steps: [r`$3(x-2)(x+2)$ est négatif entre ses racines $-2$ et $2$.`, r`$f$ est décroissante sur $[-2 ; 2]$, croissante ailleurs.`],
        check: { options: [r`$[-2 ; 2]$`, r`$]-\infty ; -2]$`, r`$[2 ; +\infty[$`, r`$[-4 ; 4]$`], correct: 0 },
      },
      {
        ask: r`Calcule le maximum local de $f$.`,
        steps: [r`$f$ croît puis décroît en $-2$ : maximum local en $-2$.`, r`$f(-2)=-8+24+3=19$.`],
        check: { options: [r`$19$`, r`$-13$`, r`$3$`, r`$-5$`], correct: 0 },
      },
      {
        ask: r`Pour combien d’objets le coût moyen est-il minimal, et que vaut-il ?`,
        steps: [r`Sur $[2 ; 40]$, $C^\prime$ est négative avant $10$ et positive après : minimum en $x=10$.`, r`$C(10)=10-4+\dfrac{100}{10}=16$.`],
        check: { options: [r`$10$ objets, coût $16$`, r`$10$ objets, coût $6$`, r`$40$ objets, coût $38{,}5$`, r`$2$ objets, coût $48$`], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 1re D — Leçon 10 : Angles orientés et trigonométrie
  // ===========================================================================
  [`${D10}_p01`]: {
    id: `${D10}_p01_devoir`,
    statement: r`On cherche des mesures principales d’angles orientés, c’est-à-dire des mesures dans $]-\pi ; \pi]$.`,
    questions: [
      {
        ask: r`Un angle orienté a pour mesure principale $\dfrac{\pi}{5}$. Lequel de ces nombres est aussi une mesure de cet angle ?`,
        steps: [r`Les mesures sont de la forme $\dfrac{\pi}{5}+2k\pi$.`, r`Avec $k=1$ : $\dfrac{\pi}{5}+\dfrac{10\pi}{5}=\dfrac{11\pi}{5}$.`],
        check: { options: [r`$\dfrac{11\pi}{5}$`, r`$\dfrac{6\pi}{5}$`, r`$-\dfrac{\pi}{5}$`, r`$\dfrac{9\pi}{5}$`], correct: 0 },
      },
      {
        ask: r`Quelle est la mesure principale de l’angle de mesure $-\dfrac{45\pi}{4}$ ?`,
        steps: [r`On ajoute $12\pi=\dfrac{48\pi}{4}$ (soit $6\times 2\pi$).`, r`$-\dfrac{45\pi}{4}+\dfrac{48\pi}{4}=\dfrac{3\pi}{4}$, qui est dans $]-\pi ; \pi]$.`],
        check: { options: [r`$\dfrac{3\pi}{4}$`, r`$-\dfrac{3\pi}{4}$`, r`$\dfrac{\pi}{4}$`, r`$-\dfrac{\pi}{4}$`], correct: 0 },
      },
      {
        ask: r`Quelle est la mesure principale de l’angle de mesure $\dfrac{31\pi}{6}$ ?`,
        steps: [r`On retire $6\pi=\dfrac{36\pi}{6}$ (soit $3\times 2\pi$).`, r`$\dfrac{31\pi}{6}-\dfrac{36\pi}{6}=-\dfrac{5\pi}{6}$, qui est dans $]-\pi ; \pi]$.`],
        check: { options: [r`$-\dfrac{5\pi}{6}$`, r`$\dfrac{7\pi}{6}$`, r`$\dfrac{5\pi}{6}$`, r`$\dfrac{\pi}{6}$`], correct: 0 },
      },
      {
        ask: r`Quelle est la mesure principale de l’angle de mesure $\dfrac{100\pi}{3}$ ?`,
        steps: [r`$\dfrac{100}{3}\approx 33{,}3$ : on retire $34\pi=\dfrac{102\pi}{3}$ (soit $17\times 2\pi$).`, r`$\dfrac{100\pi}{3}-\dfrac{102\pi}{3}=-\dfrac{2\pi}{3}$.`],
        check: { options: [r`$-\dfrac{2\pi}{3}$`, r`$\dfrac{\pi}{3}$`, r`$\dfrac{2\pi}{3}$`, r`$\dfrac{4\pi}{3}$`], correct: 0 },
      },
    ],
  },

  [`${D10}_p02`]: {
    id: `${D10}_p02_devoir`,
    statement: r`$\vec{u}$, $\vec{v}$ et $\vec{w}$ sont trois vecteurs non nuls. $\dfrac{\pi}{5}$ est une mesure de $(\vec{u}, \vec{v})$, $\dfrac{\pi}{3}$ une mesure de $(\vec{v}, \vec{w})$.`,
    questions: [
      {
        ask: r`Donne une mesure de $(\vec{u}, \vec{w})$.`,
        steps: [r`Chasles : $(\vec{u}, \vec{w})=(\vec{u}, \vec{v})+(\vec{v}, \vec{w})$.`, r`$\dfrac{\pi}{5}+\dfrac{\pi}{3}=\dfrac{3\pi+5\pi}{15}=\dfrac{8\pi}{15}$.`],
        check: { options: [r`$\dfrac{8\pi}{15}$`, r`$\dfrac{2\pi}{15}$`, r`$\dfrac{\pi}{8}$`, r`$\dfrac{2\pi}{8}$`], correct: 0 },
      },
      {
        ask: r`Donne une mesure de $(\vec{v}, \vec{u})$.`,
        steps: [r`$(\vec{v}, \vec{u})=-(\vec{u}, \vec{v})$.`, r`Une mesure est $-\dfrac{\pi}{5}$.`],
        check: { options: [r`$-\dfrac{\pi}{5}$`, r`$\dfrac{\pi}{5}$`, r`$\dfrac{4\pi}{5}$`, r`$\pi-\dfrac{\pi}{5}$`], correct: 0 },
      },
      {
        ask: r`Donne une mesure de $(3\vec{u}, \vec{v})$.`,
        steps: [r`Un coefficient strictement positif ne change pas l’angle.`, r`$(3\vec{u}, \vec{v})=(\vec{u}, \vec{v})$ : une mesure est $\dfrac{\pi}{5}$.`],
        check: { options: [r`$\dfrac{\pi}{5}$`, r`$\dfrac{3\pi}{5}$`, r`$\dfrac{6\pi}{5}$`, r`$-\dfrac{\pi}{5}$`], correct: 0 },
      },
      {
        ask: r`Donne une mesure de $(-4\vec{u}, \vec{v})$.`,
        steps: [r`Un coefficient négatif ajoute un angle plat : $(-4\vec{u}, \vec{v})=\hat{\pi}+(\vec{u}, \vec{v})$.`, r`$\pi+\dfrac{\pi}{5}=\dfrac{6\pi}{5}$.`],
        check: { options: [r`$\dfrac{6\pi}{5}$`, r`$\dfrac{\pi}{5}$`, r`$-\dfrac{\pi}{5}$`, r`$\dfrac{4\pi}{5}$`], correct: 0 },
      },
    ],
  },

  [`${D10}_p03`]: {
    id: `${D10}_p03_devoir`,
    statement: r`$\hat{\alpha}$ est un angle orienté de mesure $\dfrac{2\pi}{3}$. $(\mathcal{C})$ est un cercle de centre $O$ passant par deux points distincts $A$ et $B$, et $M$ est un point de $(\mathcal{C})$ distinct de $A$ et $B$. Enfin, $P$, $Q$, $R$, $S$ sont quatre points distincts, trois à trois non alignés.`,
    questions: [
      {
        ask: r`Quelle est la mesure principale du double $2\hat{\alpha}$ ?`,
        steps: [r`Une mesure du double est $2\times\dfrac{2\pi}{3}=\dfrac{4\pi}{3}$.`, r`$\dfrac{4\pi}{3}-2\pi=-\dfrac{2\pi}{3}$, dans $]-\pi ; \pi]$.`],
        check: { options: [r`$-\dfrac{2\pi}{3}$`, r`$\dfrac{4\pi}{3}$`, r`$\dfrac{2\pi}{3}$`, r`$\dfrac{\pi}{3}$`], correct: 0 },
      },
      {
        ask: r`Un angle $\hat{\beta}$ vérifie $2\hat{\beta}=2\times\dfrac{\hat{\pi}}{6}$. Quelles peuvent être ses mesures principales ?`,
        steps: [r`$2\hat{\beta}=2\hat{\gamma}$ équivaut à $\hat{\beta}=\hat{\gamma}$ ou $\hat{\beta}=\hat{\gamma}+\hat{\pi}$.`, r`$\dfrac{\pi}{6}$ ou $\dfrac{\pi}{6}+\pi=\dfrac{7\pi}{6}$, de mesure principale $-\dfrac{5\pi}{6}$.`],
        check: { options: [r`$\dfrac{\pi}{6}$ ou $-\dfrac{5\pi}{6}$`, r`$\dfrac{\pi}{6}$ seulement`, r`$\dfrac{\pi}{6}$ ou $-\dfrac{\pi}{6}$`, r`$\dfrac{\pi}{3}$ ou $-\dfrac{2\pi}{3}$`], correct: 0 },
      },
      {
        ask: r`$\dfrac{3\pi}{10}$ est une mesure de $(\overrightarrow{MA}, \overrightarrow{MB})$. Donne une mesure de $(\overrightarrow{OA}, \overrightarrow{OB})$.`,
        steps: [r`Pour $M$ sur le cercle : $2(\overrightarrow{MA}, \overrightarrow{MB})=(\overrightarrow{OA}, \overrightarrow{OB})$.`, r`$2\times\dfrac{3\pi}{10}=\dfrac{3\pi}{5}$.`],
        check: { options: [r`$\dfrac{3\pi}{5}$`, r`$\dfrac{3\pi}{20}$`, r`$\dfrac{3\pi}{10}$`, r`$\dfrac{6\pi}{5}$`], correct: 0 },
      },
      {
        ask: r`$\dfrac{\pi}{7}$ est une mesure de $(\overrightarrow{RP}, \overrightarrow{RQ})$ et $-\dfrac{6\pi}{7}$ une mesure de $(\overrightarrow{SP}, \overrightarrow{SQ})$. Les points $P$, $Q$, $R$, $S$ sont-ils cocycliques ?`,
        steps: [r`Les doubles ont pour mesures $\dfrac{2\pi}{7}$ et $-\dfrac{12\pi}{7}=\dfrac{2\pi}{7}-2\pi$.`, r`$2(\overrightarrow{RP}, \overrightarrow{RQ})=2(\overrightarrow{SP}, \overrightarrow{SQ})$ : les points sont cocycliques.`],
        check: { options: [r`Oui, les doubles des angles sont égaux`, r`Non, les angles sont différents`, r`Non, les angles sont opposés`, r`On ne peut pas savoir`], correct: 0 },
      },
    ],
  },

  [`${D10}_p04`]: {
    id: `${D10}_p04_devoir`,
    statement: r`On travaille sur le cercle trigonométrique. On sait que $\sin\dfrac{\pi}{3}=\dfrac{\sqrt{3}}{2}$ et $\cos\dfrac{\pi}{3}=\dfrac{1}{2}$. Un angle de mesure $\alpha$, avec $0<\alpha<\dfrac{\pi}{2}$, vérifie $\cos\alpha=\dfrac{4}{5}$.`,
    questions: [
      {
        ask: r`Le point image de $\dfrac{\pi}{2}$ est $J(0 ; 1)$. Que valent $\cos\dfrac{\pi}{2}$ et $\sin\dfrac{\pi}{2}$ ?`,
        steps: [r`Le cosinus est l’abscisse du point image, le sinus son ordonnée.`, r`$\cos\dfrac{\pi}{2}=0$ et $\sin\dfrac{\pi}{2}=1$.`],
        check: { options: [r`$0$ et $1$`, r`$1$ et $0$`, r`$0$ et $0$`, r`$1$ et $1$`], correct: 0 },
      },
      {
        ask: r`Calcule $\tan\dfrac{\pi}{3}$.`,
        steps: [r`$\tan\dfrac{\pi}{3}=\dfrac{\sin\frac{\pi}{3}}{\cos\frac{\pi}{3}}=\dfrac{\sqrt{3}}{2}\times\dfrac{2}{1}$.`, r`$\tan\dfrac{\pi}{3}=\sqrt{3}$.`],
        check: { options: [r`$\sqrt{3}$`, r`$\dfrac{\sqrt{3}}{3}$`, r`$\dfrac{\sqrt{3}}{4}$`, r`$1$`], correct: 0 },
      },
      {
        ask: r`Pour lequel de ces réels la tangente n’est-elle pas définie ?`,
        steps: [r`La tangente n’existe pas pour $\dfrac{\pi}{2}+k\pi$, où le cosinus est nul.`, r`$\dfrac{3\pi}{2}=\dfrac{\pi}{2}+\pi$ : la tangente n’y est pas définie.`],
        check: { options: [r`$\dfrac{3\pi}{2}$`, r`$\pi$`, r`$\dfrac{\pi}{4}$`, r`$0$`], correct: 0 },
      },
      {
        ask: r`Calcule $\tan\alpha$.`,
        steps: [r`$\sin^2\alpha=1-\dfrac{16}{25}=\dfrac{9}{25}$ et $\sin\alpha>0$, donc $\sin\alpha=\dfrac{3}{5}$.`, r`$\tan\alpha=\dfrac{3/5}{4/5}=\dfrac{3}{4}$.`],
        check: { options: [r`$\dfrac{3}{4}$`, r`$\dfrac{4}{3}$`, r`$\dfrac{3}{5}$`, r`$\dfrac{4}{5}$`], correct: 0 },
      },
    ],
  },

  [`${D10}_p05`]: {
    id: `${D10}_p05_devoir`,
    statement: r`On utilise les valeurs remarquables : $\cos\dfrac{\pi}{3}=\dfrac{1}{2}$, $\sin\dfrac{\pi}{3}=\dfrac{\sqrt{3}}{2}$, $\cos\dfrac{\pi}{6}=\dfrac{\sqrt{3}}{2}$, $\sin\dfrac{\pi}{6}=\dfrac{1}{2}$, $\cos\dfrac{\pi}{4}=\sin\dfrac{\pi}{4}=\dfrac{\sqrt{2}}{2}$. Un réel $a$ vérifie $\sin a=\dfrac{1}{3}$.`,
    questions: [
      {
        ask: r`Calcule $\cos\dfrac{2\pi}{3}$.`,
        steps: [r`$\dfrac{2\pi}{3}=\pi-\dfrac{\pi}{3}$ et $\cos(\pi-x)=-\cos x$.`, r`$\cos\dfrac{2\pi}{3}=-\dfrac{1}{2}$.`],
        check: { options: [r`$-\dfrac{1}{2}$`, r`$\dfrac{1}{2}$`, r`$-\dfrac{\sqrt{3}}{2}$`, r`$\dfrac{\sqrt{3}}{2}$`], correct: 0 },
      },
      {
        ask: r`Calcule $\sin\dfrac{7\pi}{6}$.`,
        steps: [r`$\dfrac{7\pi}{6}=\pi+\dfrac{\pi}{6}$ et $\sin(\pi+x)=-\sin x$.`, r`$\sin\dfrac{7\pi}{6}=-\dfrac{1}{2}$.`],
        check: { options: [r`$-\dfrac{1}{2}$`, r`$\dfrac{1}{2}$`, r`$-\dfrac{\sqrt{3}}{2}$`, r`$\dfrac{\sqrt{3}}{2}$`], correct: 0 },
      },
      {
        ask: r`Calcule $\cos\dfrac{\pi}{12}$ en écrivant $\dfrac{\pi}{12}=\dfrac{\pi}{3}-\dfrac{\pi}{4}$.`,
        steps: [r`$\cos(a-b)=\cos a\cos b+\sin a\sin b=\dfrac{1}{2}\times\dfrac{\sqrt{2}}{2}+\dfrac{\sqrt{3}}{2}\times\dfrac{\sqrt{2}}{2}$.`, r`$\cos\dfrac{\pi}{12}=\dfrac{\sqrt{2}+\sqrt{6}}{4}$.`],
        check: { options: [r`$\dfrac{\sqrt{2}+\sqrt{6}}{4}$`, r`$\dfrac{\sqrt{6}-\sqrt{2}}{4}$`, r`$\dfrac{1+\sqrt{3}}{2}$`, r`$\dfrac{\sqrt{2}}{4}$`], correct: 0 },
      },
      {
        ask: r`Calcule $\cos 2a$.`,
        steps: [r`$\cos 2a=1-2\sin^2 a$.`, r`$1-2\times\dfrac{1}{9}=\dfrac{7}{9}$.`],
        check: { options: [r`$\dfrac{7}{9}$`, r`$\dfrac{1}{9}$`, r`$\dfrac{2}{3}$`, r`$-\dfrac{7}{9}$`], correct: 0 },
      },
    ],
  },

  [`${D10}_p06`]: {
    id: `${D10}_p06_devoir`,
    statement: r`Dans un repère orthonormé $(O, I, J)$, on étudie les fonctions sinus, cosinus et tangente, ainsi que $f(x)=\sin(3x+1)$ sur $\mathbb{R}$.`,
    questions: [
      {
        ask: r`Le réel $\dfrac{3\pi}{2}$ appartient-il à l’ensemble de définition de la tangente ?`,
        steps: [r`La tangente est définie sur $\mathbb{R}$ privé des $\dfrac{\pi}{2}+k\pi$, $k\in\mathbb{Z}$.`, r`$\dfrac{3\pi}{2}=\dfrac{\pi}{2}+\pi$ : il est exclu.`],
        check: { options: [r`Non`, r`Oui`, r`Oui, et $\tan\dfrac{3\pi}{2}=0$`, r`Oui, et $\tan\dfrac{3\pi}{2}=-1$`], correct: 0 },
      },
      {
        ask: r`On trace la courbe de la tangente sur $\left]-\dfrac{\pi}{2} ; \dfrac{\pi}{2}\right[$. Par quelles translations complète-t-on le tracé ?`,
        steps: [r`La tangente est $\pi$-périodique.`, r`On utilise les vecteurs $\pi\overrightarrow{OI}$ et $-\pi\overrightarrow{OI}$.`],
        check: { options: [r`$\pi\overrightarrow{OI}$ et $-\pi\overrightarrow{OI}$`, r`$2\pi\overrightarrow{OI}$ et $-2\pi\overrightarrow{OI}$`, r`$\pi\overrightarrow{OJ}$ et $-\pi\overrightarrow{OJ}$`, r`$\dfrac{\pi}{2}\overrightarrow{OI}$ seulement`], correct: 0 },
      },
      {
        ask: r`La courbe de la fonction cosinus admet quel élément de symétrie ?`,
        steps: [r`$\cos(-x)=\cos x$ : la fonction cosinus est paire.`, r`Sa courbe est symétrique par rapport à l’axe des ordonnées $(OJ)$.`],
        check: { options: [r`L’axe $(OJ)$`, r`L’origine $O$`, r`L’axe $(OI)$`, r`Aucun`], correct: 0 },
      },
      {
        ask: r`Quelle est la période de $f$ ?`,
        steps: [r`$f\left(x+\dfrac{2\pi}{3}\right)=\sin(3x+2\pi+1)$.`, r`Le sinus est $2\pi$-périodique : la période est $\dfrac{2\pi}{3}$.`],
        check: { options: [r`$\dfrac{2\pi}{3}$`, r`$2\pi$`, r`$6\pi$`, r`$\dfrac{\pi}{3}$`], correct: 0 },
      },
    ],
  },

  [`${D10}_p07`]: {
    id: `${D10}_p07_devoir`,
    statement: r`On résout dans $\mathbb{R}$ des équations trigonométriques ($k\in\mathbb{Z}$). On sait que $\sin\dfrac{\pi}{6}=\dfrac{1}{2}$, $\tan\dfrac{\pi}{3}=\sqrt{3}$ et $\cos\dfrac{\pi}{4}=\sin\dfrac{\pi}{4}=\dfrac{\sqrt{2}}{2}$.`,
    questions: [
      {
        ask: r`Résous $\sin x=\dfrac{1}{2}$.`,
        steps: [r`$\sin x=\sin\dfrac{\pi}{6}$ : $x=\dfrac{\pi}{6}+2k\pi$ ou $x=\pi-\dfrac{\pi}{6}+2k\pi$.`, r`$x=\dfrac{\pi}{6}+2k\pi$ ou $x=\dfrac{5\pi}{6}+2k\pi$.`],
        check: { options: [r`$\dfrac{\pi}{6}+2k\pi$ ou $\dfrac{5\pi}{6}+2k\pi$`, r`$\dfrac{\pi}{6}+2k\pi$ ou $-\dfrac{\pi}{6}+2k\pi$`, r`$\dfrac{\pi}{6}+k\pi$`, r`$\dfrac{\pi}{3}+2k\pi$ ou $\dfrac{2\pi}{3}+2k\pi$`], correct: 0 },
      },
      {
        ask: r`Résous $\tan x=\sqrt{3}$.`,
        steps: [r`$\tan x=\tan\dfrac{\pi}{3}$.`, r`Une seule famille, de pas $\pi$ : $x=\dfrac{\pi}{3}+k\pi$.`],
        check: { options: [r`$\dfrac{\pi}{3}+k\pi$`, r`$\dfrac{\pi}{3}+2k\pi$`, r`$\dfrac{\pi}{6}+k\pi$`, r`$\dfrac{\pi}{3}+2k\pi$ ou $-\dfrac{\pi}{3}+2k\pi$`], correct: 0 },
      },
      {
        ask: r`Pour résoudre $\cos x+\sin x=1$, par quel nombre factorise-t-on le membre de gauche ?`,
        steps: [r`Ici $a=1$ et $b=1$ : on factorise par $\sqrt{a^2+b^2}$.`, r`$\sqrt{1+1}=\sqrt{2}$, et $\cos x+\sin x=\sqrt{2}\cos\left(x-\dfrac{\pi}{4}\right)$.`],
        check: { options: [r`$\sqrt{2}$`, r`$2$`, r`$1$`, r`$\dfrac{\sqrt{2}}{2}$`], correct: 0 },
      },
      {
        ask: r`Donne les solutions de $\cos x+\sin x=1$.`,
        steps: [r`$\cos\left(x-\dfrac{\pi}{4}\right)=\dfrac{1}{\sqrt{2}}=\cos\dfrac{\pi}{4}$, donc $x-\dfrac{\pi}{4}=\pm\dfrac{\pi}{4}+2k\pi$.`, r`$x=\dfrac{\pi}{2}+2k\pi$ ou $x=2k\pi$ (vérification : $\cos 0+\sin 0=1$).`],
        check: { options: [r`$\dfrac{\pi}{2}+2k\pi$ ou $2k\pi$`, r`$\dfrac{\pi}{4}+2k\pi$`, r`$\dfrac{\pi}{4}+k\pi$`, r`$\pi+2k\pi$ ou $2k\pi$`], correct: 0 },
      },
    ],
  },

  [`${D10}_p08`]: {
    id: `${D10}_p08_devoir`,
    statement: r`On résout des inéquations trigonométriques sur le cercle trigonométrique. On sait que $\cos\dfrac{\pi}{3}=\dfrac{1}{2}$ et $\sin\dfrac{\pi}{4}=\sin\dfrac{3\pi}{4}=\dfrac{\sqrt{2}}{2}$.`,
    questions: [
      {
        ask: r`Dans $]-\pi ; \pi]$, quels points du cercle ont pour abscisse $\dfrac{1}{2}$ ?`,
        steps: [r`$\cos x=\dfrac{1}{2}$ donne $x=\dfrac{\pi}{3}$ ou $x=-\dfrac{\pi}{3}$ dans $]-\pi ; \pi]$.`, r`Ce sont les images de $-\dfrac{\pi}{3}$ et de $\dfrac{\pi}{3}$.`],
        check: { options: [r`Les images de $-\dfrac{\pi}{3}$ et $\dfrac{\pi}{3}$`, r`Les images de $\dfrac{\pi}{3}$ et $\dfrac{2\pi}{3}$`, r`Les images de $\dfrac{\pi}{6}$ et $\dfrac{5\pi}{6}$`, r`L’image de $\dfrac{\pi}{3}$ seulement`], correct: 0 },
      },
      {
        ask: r`Résous $\cos x>\dfrac{1}{2}$ dans $]-\pi ; \pi]$.`,
        steps: [r`Les points d’abscisse strictement supérieure à $\dfrac{1}{2}$ forment le petit arc autour de $I$.`, r`Bornes exclues : $S=\left]-\dfrac{\pi}{3} ; \dfrac{\pi}{3}\right[$.`],
        check: { options: [r`$\left]-\dfrac{\pi}{3} ; \dfrac{\pi}{3}\right[$`, r`$\left[-\dfrac{\pi}{3} ; \dfrac{\pi}{3}\right]$`, r`$\left]\dfrac{\pi}{3} ; \pi\right]$`, r`$\left]-\pi ; -\dfrac{\pi}{3}\right[$`], correct: 0 },
      },
      {
        ask: r`Le réel $\dfrac{\pi}{3}$ est-il solution de $\cos x>\dfrac{1}{2}$ ?`,
        steps: [r`$\cos\dfrac{\pi}{3}=\dfrac{1}{2}$ exactement.`, r`L’inégalité est stricte : $\dfrac{\pi}{3}$ n’est pas solution.`],
        check: { options: [r`Non`, r`Oui`, r`Oui, c’est une borne`, r`On ne peut pas savoir`], correct: 0 },
      },
      {
        ask: r`Résous $\sin x\geq\dfrac{\sqrt{2}}{2}$ dans $[0 ; 2\pi]$.`,
        steps: [r`Les points d’ordonnée $\dfrac{\sqrt{2}}{2}$ sont les images de $\dfrac{\pi}{4}$ et $\dfrac{3\pi}{4}$.`, r`Ordonnée supérieure ou égale, bornes incluses : $S=\left[\dfrac{\pi}{4} ; \dfrac{3\pi}{4}\right]$.`],
        check: { options: [r`$\left[\dfrac{\pi}{4} ; \dfrac{3\pi}{4}\right]$`, r`$\left]\dfrac{\pi}{4} ; \dfrac{3\pi}{4}\right[$`, r`$\left[0 ; \dfrac{\pi}{4}\right]$`, r`$\left[\dfrac{3\pi}{4} ; 2\pi\right]$`], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 1re D — Leçon 11 : Systèmes d’équations linéaires dans R2 et R3
  // ===========================================================================
  [`${D11}_p01`]: {
    id: `${D11}_p01_devoir`,
    statement: r`On considère le système $(S_1)$ formé de $4x-3y=2$ et de $2x+5y=7$, et le système $(S_2)$ formé de $2x-6y=3$ et de $-x+3y=1$.`,
    questions: [
      {
        ask: r`Calcule le déterminant de $(S_1)$.`,
        steps: [r`Déterminant $ab^\prime-a^\prime b$ avec $a=4$, $b=-3$, $a^\prime=2$, $b^\prime=5$.`, r`$4\times 5-2\times(-3)=20+6=26$.`],
        check: { options: [r`$26$`, r`$14$`, r`$-26$`, r`$23$`], correct: 0 },
      },
      {
        ask: r`Combien de solutions $(S_1)$ admet-il ?`,
        steps: [r`Son déterminant vaut $26\neq 0$.`, r`Il admet un unique couple solution.`],
        check: { options: [r`Une seule`, r`Aucune`, r`Une infinité`, r`Deux`], correct: 0 },
      },
      {
        ask: r`Calcule le déterminant de $(S_2)$.`,
        steps: [r`$a=2$, $b=-6$, $a^\prime=-1$, $b^\prime=3$.`, r`$2\times 3-(-1)\times(-6)=6-6=0$.`],
        check: { options: [r`$0$`, r`$12$`, r`$-12$`, r`$6$`], correct: 0 },
      },
      {
        ask: r`Le couple $\left(\dfrac{3}{2} ; 0\right)$ vérifie la première équation de $(S_2)$. Combien de solutions $(S_2)$ admet-il ?`,
        steps: [r`Dans la deuxième : $-\dfrac{3}{2}+0=-\dfrac{3}{2}\neq 1$ ; le couple ne la vérifie pas.`, r`Déterminant nul et équations non équivalentes : aucune solution (en multipliant la deuxième par $-2$, on obtient $2x-6y=-2$, incompatible avec $2x-6y=3$).`],
        check: { options: [r`Aucune`, r`Une seule`, r`Une infinité`, r`Le couple $\left(\dfrac{3}{2} ; 0\right)$`], correct: 0 },
      },
    ],
  },

  [`${D11}_p02`]: {
    id: `${D11}_p02_devoir`,
    statement: r`On résout le système formé de $3x+2y=7$ et de $x-y=4$.`,
    questions: [
      {
        ask: r`Pour la substitution, quelle expression de $x$ tire-t-on de la deuxième équation ?`,
        steps: [r`$x-y=4$.`, r`On ajoute $y$ aux deux membres : $x=y+4$.`],
        check: { options: [r`$x=y+4$`, r`$x=4-y$`, r`$x=\dfrac{7-2y}{3}$`, r`$x=y-4$`], correct: 0 },
      },
      {
        ask: r`En remplaçant dans la première équation, que vaut $y$ ?`,
        steps: [r`$3(y+4)+2y=7$ donne $5y+12=7$.`, r`$5y=-5$, donc $y=-1$.`],
        check: { options: [r`$-1$`, r`$1$`, r`$\dfrac{19}{5}$`, r`$-5$`], correct: 0 },
      },
      {
        ask: r`Avec la méthode des déterminants, calcule $D_x$.`,
        steps: [r`On remplace la colonne des coefficients de $x$ par les seconds membres : $D_x=7\times(-1)-4\times 2$.`, r`$D_x=-7-8=-15$ (et $D=3\times(-1)-1\times 2=-5$).`],
        check: { options: [r`$-15$`, r`$1$`, r`$-5$`, r`$15$`], correct: 0 },
      },
      {
        ask: r`Quel est le couple solution du système ?`,
        steps: [r`$x=\dfrac{D_x}{D}=\dfrac{-15}{-5}=3$ et $y=-1$.`, r`Vérification : $9-2=7$ et $3-(-1)=4$.`],
        check: { options: [r`$(3 ; -1)$`, r`$(-1 ; 3)$`, r`$(5 ; 1)$`, r`$(3 ; 1)$`], correct: 0 },
      },
    ],
  },

  [`${D11}_p03`]: {
    id: `${D11}_p03_devoir`,
    statement: r`Dans un repère orthonormé, on étudie graphiquement trois systèmes : $(S_1)$ formé de $x+y-1=0$ et de $x-y+5=0$ ; $(S_2)$ formé de $2x+y=1$ et de $4x+2y=5$ ; $(S_3)$ formé de $x-2y=3$ et de $-2x+4y=-6$.`,
    questions: [
      {
        ask: r`Les droites de $(S_1)$ se coupent en un point. Quelles sont ses coordonnées ?`,
        steps: [r`En ajoutant les deux équations : $2x+4=0$, soit $x=-2$.`, r`Puis $y=1-x=3$ : le point est $(-2 ; 3)$.`],
        check: { options: [r`$(-2 ; 3)$`, r`$(3 ; -2)$`, r`$(2 ; -1)$`, r`$(-3 ; 2)$`], correct: 0 },
      },
      {
        ask: r`Quel est alors l’ensemble des solutions de $(S_1)$ ?`,
        steps: [r`Droites sécantes : un seul point commun.`, r`La solution est le couple $(-2 ; 3)$, abscisse d’abord.`],
        check: { options: [r`$\{(-2 ; 3)\}$`, r`$\{(3 ; -2)\}$`, r`L’ensemble vide`, r`Une infinité de couples`], correct: 0 },
      },
      {
        ask: r`Comment sont les droites de $(S_2)$, et combien de solutions a-t-il ?`,
        steps: [r`Déterminant $2\times 2-4\times 1=0$ ; la deuxième équation équivaut à $2x+y=2{,}5$.`, r`Droites parallèles distinctes : aucune solution.`],
        check: { options: [r`Parallèles distinctes ; aucune`, r`Confondues ; une infinité`, r`Sécantes ; une seule`, r`Perpendiculaires ; une seule`], correct: 0 },
      },
      {
        ask: r`Comment sont les droites de $(S_3)$, et combien de solutions a-t-il ?`,
        steps: [r`La deuxième équation est la première multipliée par $-2$.`, r`Droites confondues : une infinité de solutions.`],
        check: { options: [r`Confondues ; une infinité`, r`Parallèles distinctes ; aucune`, r`Sécantes ; une seule`, r`Sécantes ; deux`], correct: 0 },
      },
    ],
  },

  [`${D11}_p04`]: {
    id: `${D11}_p04_devoir`,
    statement: r`On résout dans $\mathbb{R}^3$ le système triangulaire formé de $2x+y-z=3$, de $3y+2z=5$ et de $4z=-8$.`,
    questions: [
      {
        ask: r`Quelle inconnue calcule-t-on en premier ?`,
        steps: [r`La dernière équation ne contient que $z$.`, r`On commence par $z$, puis on remonte.`],
        check: { options: [r`$z$`, r`$x$`, r`$y$`, r`Les trois en même temps`], correct: 0 },
      },
      {
        ask: r`Que vaut $z$ ?`,
        steps: [r`$4z=-8$.`, r`$z=-2$.`],
        check: { options: [r`$-2$`, r`$2$`, r`$-12$`, r`$-\dfrac{1}{2}$`], correct: 0 },
      },
      {
        ask: r`Que vaut $y$ ?`,
        steps: [r`$3y+2\times(-2)=5$, soit $3y-4=5$.`, r`$3y=9$, donc $y=3$.`],
        check: { options: [r`$3$`, r`$\dfrac{1}{3}$`, r`$-3$`, r`$1$`], correct: 0 },
      },
      {
        ask: r`Quel est le triplet solution ?`,
        steps: [r`$2x+3-(-2)=3$ donne $2x+5=3$, soit $x=-1$.`, r`Le triplet $(x ; y ; z)$ est $(-1 ; 3 ; -2)$.`],
        check: { options: [r`$(-1 ; 3 ; -2)$`, r`$(-2 ; 3 ; -1)$`, r`$(1 ; 3 ; -2)$`, r`$(-1 ; -2 ; 3)$`], correct: 0 },
      },
    ],
  },

  [`${D11}_p05`]: {
    id: `${D11}_p05_devoir`,
    statement: r`On résout par substitution le système formé de $x+y+z=2$, de $2x-y+3z=9$ et de $x+2y-z=-3$. On pose $x=2-y-z$.`,
    questions: [
      {
        ask: r`Que devient la deuxième équation ?`,
        steps: [r`$2(2-y-z)-y+3z=9$ donne $4-3y+z=9$.`, r`Soit $-3y+z=5$.`],
        check: { options: [r`$-3y+z=5$`, r`$-y+z=5$`, r`$-3y+5z=9$`, r`$3y+z=13$`], correct: 0 },
      },
      {
        ask: r`Que devient la troisième équation ?`,
        steps: [r`$(2-y-z)+2y-z=-3$ donne $2+y-2z=-3$.`, r`Soit $y-2z=-5$.`],
        check: { options: [r`$y-2z=-5$`, r`$y-2z=-1$`, r`$3y-2z=-5$`, r`$y=-5$`], correct: 0 },
      },
      {
        ask: r`Résous le système réduit formé de $-3y+z=5$ et de $y-2z=-5$.`,
        steps: [r`$z=5+3y$, puis $y-2(5+3y)=-5$ donne $-5y-10=-5$.`, r`$y=-1$ et $z=5-3=2$.`],
        check: { options: [r`$y=-1$ et $z=2$`, r`$y=1$ et $z=8$`, r`$y=-1$ et $z=-2$`, r`$y=2$ et $z=-1$`], correct: 0 },
      },
      {
        ask: r`Quel est le triplet solution ?`,
        steps: [r`$x=2-(-1)-2=1$.`, r`Vérification : $2+1+6=9$ et $1-2-2=-3$. Le triplet est $(1 ; -1 ; 2)$.`],
        check: { options: [r`$(1 ; -1 ; 2)$`, r`$(2 ; -1 ; 1)$`, r`$(-1 ; 1 ; 2)$`, r`$(1 ; 2 ; -1)$`], correct: 0 },
      },
    ],
  },

  [`${D11}_p06`]: {
    id: `${D11}_p06_devoir`,
    statement: r`On applique le pivot de Gauss au système formé de $x+y-z=0$ $(L_1)$, de $2x-y+z=6$ $(L_2)$ et de $3x+2y+2z=14$ $(L_3)$.`,
    questions: [
      {
        ask: r`Quelle équation donne la combinaison $L_2-2L_1$ ?`,
        steps: [r`$(2-2)x+(-1-2)y+(1+2)z=6-0$.`, r`$-3y+3z=6$, soit $-y+z=2$ après division par $3$.`],
        check: { options: [r`$-3y+3z=6$`, r`$-3y-z=6$`, r`$y+3z=6$`, r`$-3y+3z=0$`], correct: 0 },
      },
      {
        ask: r`Quelle équation donne la combinaison $L_3-3L_1$ ?`,
        steps: [r`$(3-3)x+(2-3)y+(2+3)z=14-0$.`, r`$-y+5z=14$.`],
        check: { options: [r`$-y+5z=14$`, r`$-y-z=14$`, r`$5y+5z=14$`, r`$-y+5z=0$`], correct: 0 },
      },
      {
        ask: r`En éliminant $y$ entre $-y+z=2$ et $-y+5z=14$, que vaut $z$ ?`,
        steps: [r`La différence des deux équations donne $4z=12$.`, r`$z=3$.`],
        check: { options: [r`$3$`, r`$4$`, r`$\dfrac{7}{3}$`, r`$-3$`], correct: 0 },
      },
      {
        ask: r`Quel est le triplet solution ?`,
        steps: [r`$-y+3=2$ donne $y=1$ ; puis $x+1-3=0$ donne $x=2$.`, r`Vérification dans $L_3$ : $6+2+6=14$. Le triplet est $(2 ; 1 ; 3)$.`],
        check: { options: [r`$(2 ; 1 ; 3)$`, r`$(3 ; 1 ; 2)$`, r`$(1 ; 2 ; 3)$`, r`$(2 ; -1 ; 3)$`], correct: 0 },
      },
    ],
  },

  [`${D11}_p07`]: {
    id: `${D11}_p07_devoir`,
    statement: r`Un éleveur a des poules et des chèvres : on compte $30$ têtes et $84$ pattes en tout. On note $x$ le nombre de poules et $y$ le nombre de chèvres. Par ailleurs, on cherche la parabole d’équation $y=ax^2+bx+c$ passant par $A(0 ; 2)$, $B(1 ; 5)$ et $C(-1 ; 3)$.`,
    questions: [
      {
        ask: r`Quelle équation traduit le comptage des pattes ?`,
        steps: [r`Une poule a $2$ pattes, une chèvre $4$.`, r`$2x+4y=84$.`],
        check: { options: [r`$2x+4y=84$`, r`$4x+2y=84$`, r`$x+y=84$`, r`$2x+4y=30$`], correct: 0 },
      },
      {
        ask: r`Combien l’éleveur a-t-il de chèvres ?`,
        steps: [r`$x=30-y$, donc $2(30-y)+4y=84$, soit $60+2y=84$.`, r`$y=12$ chèvres (et $18$ poules).`],
        check: { options: [r`$12$`, r`$18$`, r`$21$`, r`$6$`], correct: 0 },
      },
      {
        ask: r`Quelle équation donne le passage de la parabole par $A(0 ; 2)$ ?`,
        steps: [r`On remplace $x$ par $0$ et $y$ par $2$.`, r`$a\times 0+b\times 0+c=2$, soit $c=2$.`],
        check: { options: [r`$c=2$`, r`$a+b+c=2$`, r`$2a=0$`, r`$a-b+c=2$`], correct: 0 },
      },
      {
        ask: r`Quels sont les coefficients de la parabole ?`,
        steps: [r`$B$ donne $a+b+2=5$, soit $a+b=3$ ; $C$ donne $a-b+2=3$, soit $a-b=1$.`, r`$a=2$, $b=1$, $c=2$ : $y=2x^2+x+2$.`],
        check: { options: [r`$a=2$, $b=1$, $c=2$`, r`$a=1$, $b=2$, $c=2$`, r`$a=2$, $b=-1$, $c=2$`, r`$a=3$, $b=0$, $c=2$`], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 1re D — Leçon 12 : Suites numériques
  // ===========================================================================
  [`${D12}_p01`]: {
    id: `${D12}_p01_devoir`,
    statement: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=x^3$, la fonction $u$ définie sur $\mathbb{N}$ par $u(n)=\dfrac{n}{n+2}$, et la suite $(U_n)$ de terme général $U_n=n^2-3n$, $n\in\mathbb{N}$.`,
    questions: [
      {
        ask: r`Laquelle des fonctions $f$ et $u$ est une suite numérique ?`,
        steps: [r`Une suite est une fonction de $\mathbb{N}$ vers $\mathbb{R}$.`, r`$u$ est définie sur $\mathbb{N}$ : c’est une suite ; $f$ est définie sur $\mathbb{R}$ : ce n’en est pas une.`],
        check: { options: [r`$u$ seulement`, r`$f$ seulement`, r`Les deux`, r`Aucune`], correct: 0 },
      },
      {
        ask: r`Calcule $U_5$.`,
        steps: [r`$U_5=5^2-3\times 5$.`, r`$U_5=25-15=10$.`],
        check: { options: [r`$10$`, r`$40$`, r`$-10$`, r`$4$`], correct: 0 },
      },
      {
        ask: r`Exprime $U_{n+1}$ en fonction de $n$.`,
        steps: [r`$U_{n+1}=(n+1)^2-3(n+1)=n^2+2n+1-3n-3$.`, r`$U_{n+1}=n^2-n-2$.`],
        check: { options: [r`$n^2-n-2$`, r`$n^2-3n+1$`, r`$n^2-n+4$`, r`$n^2+2n-2$`], correct: 0 },
      },
      {
        ask: r`Pour quels entiers naturels $n$ a-t-on $U_n=0$ ?`,
        steps: [r`$n^2-3n=n(n-3)=0$.`, r`$n=0$ ou $n=3$.`],
        check: { options: [r`$n=0$ ou $n=3$`, r`$n=3$ seulement`, r`$n=0$ seulement`, r`Aucun`], correct: 0 },
      },
    ],
  },

  [`${D12}_p02`]: {
    id: `${D12}_p02_devoir`,
    statement: r`On considère la suite $(W_n)$ définie par $W_n=8-4\left(\dfrac{1}{2}\right)^n$, et la suite $(V_n)$ définie par $V_0=3$ et $V_{n+1}=3V_n-4$ pour tout $n\in\mathbb{N}$.`,
    questions: [
      {
        ask: r`Calcule $W_0$.`,
        steps: [r`$\left(\dfrac{1}{2}\right)^0=1$.`, r`$W_0=8-4=4$.`],
        check: { options: [r`$4$`, r`$8$`, r`$6$`, r`$0$`], correct: 0 },
      },
      {
        ask: r`Calcule $W_3$.`,
        steps: [r`$\left(\dfrac{1}{2}\right)^3=\dfrac{1}{8}$, donc $W_3=8-\dfrac{4}{8}$.`, r`$W_3=8-\dfrac{1}{2}=\dfrac{15}{2}$.`],
        check: { options: [r`$\dfrac{15}{2}$`, r`$\dfrac{13}{2}$`, r`$2$`, r`$\dfrac{31}{4}$`], correct: 0 },
      },
      {
        ask: r`Calcule $V_1$.`,
        steps: [r`$V_1=3V_0-4$.`, r`$V_1=9-4=5$.`],
        check: { options: [r`$5$`, r`$9$`, r`$-1$`, r`$11$`], correct: 0 },
      },
      {
        ask: r`Calcule $V_3$.`,
        steps: [r`$V_2=3\times 5-4=11$.`, r`$V_3=3\times 11-4=29$.`],
        check: { options: [r`$29$`, r`$11$`, r`$33$`, r`$23$`], correct: 0 },
      },
    ],
  },

  [`${D12}_p03`]: {
    id: `${D12}_p03_devoir`,
    statement: r`On considère la suite $(U_n)$ définie par $U_n=3-2n$, et la suite $(T_n)$ définie par $T_0=6$ et $T_{n+1}=f(T_n)$ avec $f(x)=\dfrac{x}{2}+1$.`,
    questions: [
      {
        ask: r`Calcule $U_2$.`,
        steps: [r`$U_2=3-2\times 2$.`, r`$U_2=-1$.`],
        check: { options: [r`$-1$`, r`$1$`, r`$-4$`, r`$7$`], correct: 0 },
      },
      {
        ask: r`Sur quelle droite sont placés les points de coordonnées $(n ; U_n)$ ?`,
        steps: [r`$U_n=g(n)$ avec $g(x)=-2x+3$.`, r`Les points sont sur la droite d’équation $y=-2x+3$.`],
        check: { options: [r`$y=-2x+3$`, r`$y=3x-2$`, r`$y=x$`, r`$y=2x+3$`], correct: 0 },
      },
      {
        ask: r`Pour représenter $(T_n)$, quelle droite auxiliaire trace-t-on avec la courbe de $f$ ?`,
        steps: [r`On reporte chaque terme sur l’axe des abscisses grâce à la première bissectrice.`, r`C’est la droite d’équation $y=x$.`],
        check: { options: [r`$y=x$`, r`$y=-x$`, r`$y=\dfrac{x}{2}+1$`, r`$x=0$`], correct: 0 },
      },
      {
        ask: r`Calcule $T_2$.`,
        steps: [r`$T_1=\dfrac{6}{2}+1=4$.`, r`$T_2=\dfrac{4}{2}+1=3$.`],
        check: { options: [r`$3$`, r`$4$`, r`$2{,}5$`, r`$7$`], correct: 0 },
      },
    ],
  },

  [`${D12}_p04`]: {
    id: `${D12}_p04_devoir`,
    statement: r`On considère la suite $(A_n)$ définie par $A_n=5n-7$ ; la suite arithmétique $(B_n)$ de raison $-3$ et de premier terme $B_0=10$ ; la suite arithmétique $(C_n)$ de premier terme $C_1=7$ et de raison $4$ ; enfin une suite arithmétique $(D_n)$ telle que $D_3=11$ et $D_8=31$.`,
    questions: [
      {
        ask: r`Quelle est la raison de $(A_n)$ ?`,
        steps: [r`$A_{n+1}=5(n+1)-7=A_n+5$.`, r`La raison est $5$ (et $A_0=-7$).`],
        check: { options: [r`$5$`, r`$-7$`, r`$7$`, r`$-5$`], correct: 0 },
      },
      {
        ask: r`Donne le terme général de $(B_n)$.`,
        steps: [r`$B_n=B_0+nr$.`, r`$B_n=10-3n$.`],
        check: { options: [r`$10-3n$`, r`$-3+10n$`, r`$10+3n$`, r`$13-3n$`], correct: 0 },
      },
      {
        ask: r`Calcule $C_{15}$.`,
        steps: [r`Le premier terme est $C_1$ : $C_{15}=C_1+(15-1)\times 4$.`, r`$C_{15}=7+56=63$.`],
        check: { options: [r`$63$`, r`$67$`, r`$60$`, r`$59$`], correct: 0 },
      },
      {
        ask: r`Quelle est la raison de $(D_n)$ ?`,
        steps: [r`$D_8=D_3+(8-3)r$, soit $31=11+5r$.`, r`$5r=20$, donc $r=4$.`],
        check: { options: [r`$4$`, r`$5$`, r`$20$`, r`$\dfrac{20}{11}$`], correct: 0 },
      },
    ],
  },

  [`${D12}_p05`]: {
    id: `${D12}_p05_devoir`,
    statement: r`On calcule des sommes de termes consécutifs de suites arithmétiques. $(U_n)$ est la suite arithmétique de raison $3$ et de premier terme $U_0=1$.`,
    questions: [
      {
        ask: r`Calcule $1+2+3+\ldots+150$.`,
        steps: [r`$150$ termes, d’extrêmes $1$ et $150$.`, r`$150\times\dfrac{1+150}{2}=75\times 151=11\ 325$.`],
        check: { options: [r`$11\ 325$`, r`$22\ 650$`, r`$11\ 250$`, r`$11\ 475$`], correct: 0 },
      },
      {
        ask: r`Combien de termes comporte la somme $U_4+U_5+\ldots+U_{30}$ ?`,
        steps: [r`De $U_k$ à $U_j$ : $j-k+1$ termes.`, r`$30-4+1=27$.`],
        check: { options: [r`$27$`, r`$26$`, r`$30$`, r`$34$`], correct: 0 },
      },
      {
        ask: r`Calcule $U_4+U_5+\ldots+U_{30}$.`,
        steps: [r`$U_4=1+4\times 3=13$ et $U_{30}=1+30\times 3=91$.`, r`$27\times\dfrac{13+91}{2}=27\times 52=1\ 404$.`],
        check: { options: [r`$1\ 404$`, r`$1\ 352$`, r`$2\ 808$`, r`$1\ 456$`], correct: 0 },
      },
      {
        ask: r`Calcule $1+3+5+\ldots+39$.`,
        steps: [r`Raison $2$ : $\dfrac{39-1}{2}+1=20$ termes.`, r`$20\times\dfrac{1+39}{2}=20\times 20=400$.`],
        check: { options: [r`$400$`, r`$380$`, r`$420$`, r`$800$`], correct: 0 },
      },
    ],
  },

  [`${D12}_p06`]: {
    id: `${D12}_p06_devoir`,
    statement: r`On considère la suite $(U_n)$ définie par $U_0=4$ et $U_{n+1}=-2U_n$ ; la suite $(V_n)$ définie par $V_n=7\times 3^n$ ; la suite géométrique $(W_n)$ de premier terme $W_1=5$ et de raison $2$ ; enfin une suite géométrique $(T_n)$ à termes positifs telle que $T_2=12$ et $T_4=108$.`,
    questions: [
      {
        ask: r`Calcule $U_3$.`,
        steps: [r`Suite géométrique de raison $-2$ : $U_3=(-2)^3\times U_0$.`, r`$U_3=-8\times 4=-32$.`],
        check: { options: [r`$-32$`, r`$32$`, r`$-24$`, r`$-16$`], correct: 0 },
      },
      {
        ask: r`Quelle est la raison de $(V_n)$ ?`,
        steps: [r`$V_{n+1}=7\times 3^{n+1}=3\times 7\times 3^n$.`, r`$V_{n+1}=3V_n$ : la raison est $3$.`],
        check: { options: [r`$3$`, r`$7$`, r`$21$`, r`$10$`], correct: 0 },
      },
      {
        ask: r`Calcule $W_6$.`,
        steps: [r`$W_n=W_1\times 2^{n-1}$, donc $W_6=5\times 2^5$.`, r`$W_6=5\times 32=160$.`],
        check: { options: [r`$160$`, r`$320$`, r`$15$`, r`$80$`], correct: 0 },
      },
      {
        ask: r`Quelle est la raison de $(T_n)$ ?`,
        steps: [r`$T_4=q^2\times T_2$, soit $108=12q^2$, d’où $q^2=9$.`, r`Termes positifs : $q=3$.`],
        check: { options: [r`$3$`, r`$9$`, r`$-3$`, r`$48$`], correct: 0 },
      },
    ],
  },

  [`${D12}_p07`]: {
    id: `${D12}_p07_devoir`,
    statement: r`On calcule des sommes de termes de suites géométriques. Par ailleurs, un atelier produit $20\ 000$ objets la première année, puis sa production augmente de $5\,\%$ chaque année.`,
    questions: [
      {
        ask: r`Calcule $1+2+2^2+\ldots+2^9$.`,
        steps: [r`Premier terme $1$, raison $2$, $10$ termes.`, r`$1\times\dfrac{1-2^{10}}{1-2}=\dfrac{-1\ 023}{-1}=1\ 023$.`],
        check: { options: [r`$1\ 023$`, r`$511$`, r`$1\ 024$`, r`$2\ 047$`], correct: 0 },
      },
      {
        ask: r`Combien de termes comporte la somme $U_3+U_4+\ldots+U_{10}$ ?`,
        steps: [r`De $U_3$ à $U_{10}$ : $10-3+1$ termes.`, r`$8$ termes.`],
        check: { options: [r`$8$`, r`$7$`, r`$10$`, r`$13$`], correct: 0 },
      },
      {
        ask: r`Calcule $\dfrac{1}{2}+\dfrac{1}{2^2}+\ldots+\dfrac{1}{2^6}$.`,
        steps: [r`Premier terme $\dfrac{1}{2}$, raison $\dfrac{1}{2}$, $6$ termes : $\dfrac{1}{2}\times\dfrac{1-\left(\frac{1}{2}\right)^6}{1-\frac{1}{2}}$.`, r`$=1-\dfrac{1}{64}=\dfrac{63}{64}$.`],
        check: { options: [r`$\dfrac{63}{64}$`, r`$\dfrac{31}{32}$`, r`$\dfrac{127}{128}$`, r`$\dfrac{63}{32}$`], correct: 0 },
      },
      {
        ask: r`Combien d’objets l’atelier produit-il deux ans après la première année ?`,
        steps: [r`Une hausse de $5\,\%$ multiplie par $1{,}05$ : raison $1{,}05$.`, r`$20\ 000\times 1{,}05^2=20\ 000\times 1{,}1025=22\ 050$.`],
        check: { options: [r`$22\ 050$`, r`$22\ 000$`, r`$21\ 000$`, r`$24\ 000$`], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 1re D — Leçon 13 : Orthogonalité dans l’espace
  // ===========================================================================
  [`${D13}_p01`]: {
    id: `${D13}_p01_devoir`,
    statement: `${CUBE} On étudie des droites orthogonales de ce cube.`,
    questions: [
      {
        ask: r`Pourquoi les droites $(BF)$ et $(DC)$ sont-elles orthogonales ?`,
        steps: [r`$(CG)$ est parallèle à $(BF)$, et $(CG)$ est perpendiculaire à $(DC)$ dans la face carrée $CDHG$.`, r`La définition s’applique avec les droites auxiliaires $(CG)$ et $(DC)$.`],
        check: { options: [r`$(CG)$ est parallèle à $(BF)$ et perpendiculaire à $(DC)$`, r`$(BF)$ et $(DC)$ sont sécantes en $C$`, r`$(BF)$ et $(DC)$ sont parallèles`, r`$(AB)$ est parallèle à $(BF)$`], correct: 0 },
      },
      {
        ask: r`Les droites $(BF)$ et $(DC)$ sont-elles perpendiculaires ?`,
        steps: [r`Perpendiculaires veut dire orthogonales ET sécantes.`, r`$(BF)$ et $(DC)$ ne se coupent pas : elles sont orthogonales, pas perpendiculaires.`],
        check: { options: [r`Non, elles ne sont pas sécantes`, r`Oui, car elles sont orthogonales`, r`Oui, elles se coupent en $C$`, r`Non, elles sont parallèles`], correct: 0 },
      },
      {
        ask: r`$(AB)$ est orthogonale à $(DH)$, et $(CG)$ est parallèle à $(DH)$. Que dire de $(AB)$ et $(CG)$ ?`,
        steps: [r`Toute droite parallèle à l’une de deux droites orthogonales est orthogonale à l’autre.`, r`$(CG)$ est orthogonale à $(AB)$.`],
        check: { options: [r`Elles sont orthogonales`, r`Elles sont parallèles`, r`Elles sont sécantes`, r`On ne peut rien dire`], correct: 0 },
      },
      {
        ask: r`$(AB)$ et $(AD)$ sont toutes deux orthogonales à $(AE)$. Sont-elles parallèles ?`,
        steps: [r`Dans l’espace, deux droites orthogonales à une même troisième ne sont pas forcément parallèles.`, r`Ici, $(AB)$ et $(AD)$ se coupent en $A$ : elles ne sont pas parallèles.`],
        check: { options: [r`Non, elles sont sécantes en $A$`, r`Oui, comme dans le plan`, r`Oui, car elles sont orthogonales à $(AE)$`, r`Non, elles sont confondues`], correct: 0 },
      },
    ],
  },

  [`${D13}_p02`]: {
    id: `${D13}_p02_devoir`,
    statement: `${CUBE} On étudie des droites perpendiculaires à des plans de ce cube.`,
    questions: [
      {
        ask: r`À quelles deux droites sécantes du plan $(ABC)$ la droite $(CG)$ est-elle orthogonale ?`,
        steps: [r`Les faces $BCGF$ et $CDHG$ sont des carrés : $(CG)\perp(CB)$ et $(CG)\perp(CD)$.`, r`$(CB)$ et $(CD)$ sont sécantes en $C$ et incluses dans $(ABC)$ : $(CG)\perp(ABC)$.`],
        check: { options: [r`$(CB)$ et $(CD)$`, r`$(CB)$ et $(AD)$`, r`$(AB)$ et $(DC)$`, r`$(GH)$ et $(GF)$`], correct: 0 },
      },
      {
        ask: r`Que dire des droites $(CG)$ et $(BD)$ ?`,
        steps: [r`$(CG)$ est perpendiculaire au plan $(ABC)$, qui contient $(BD)$.`, r`Une droite perpendiculaire à un plan est orthogonale à toute droite de ce plan : $(CG)$ et $(BD)$ sont orthogonales.`],
        check: { options: [r`Elles sont orthogonales`, r`Elles sont parallèles`, r`Elles sont sécantes en $B$`, r`On ne peut rien dire`], correct: 0 },
      },
      {
        ask: r`Quelle est l’unique droite passant par $F$ et perpendiculaire au plan $(ABC)$ ?`,
        steps: [r`$(BF)$ est orthogonale à $(BA)$ et à $(BC)$, sécantes en $B$ dans $(ABC)$.`, r`Par un point, il passe une seule perpendiculaire à un plan : c’est $(FB)$.`],
        check: { options: [r`$(FB)$`, r`$(FA)$`, r`$(FC)$`, r`$(FG)$`], correct: 0 },
      },
      {
        ask: r`Quel est l’unique plan passant par $E$ et perpendiculaire à la droite $(EF)$ ?`,
        steps: [r`$(EF)$ est orthogonale à $(EH)$ et à $(EA)$, sécantes en $E$.`, r`Le plan $(EHA)$, c’est-à-dire la face $ADHE$, est perpendiculaire à $(EF)$.`],
        check: { options: [r`Le plan $(EHA)$`, r`Le plan $(EFG)$`, r`Le plan $(EFB)$`, r`Le plan $(ABC)$`], correct: 0 },
      },
    ],
  },

  [`${D13}_p03`]: {
    id: `${D13}_p03_devoir`,
    statement: `${CUBE} On sait que $(CG)$ est perpendiculaire au plan $(ABC)$ et que les plans $(ABC)$ et $(EFG)$ sont parallèles.`,
    questions: [
      {
        ask: r`$(BF)$ est parallèle à $(CG)$. Que dire de $(BF)$ et du plan $(ABC)$ ?`,
        steps: [r`Si deux droites sont parallèles et que l’une est perpendiculaire à un plan, l’autre l’est aussi.`, r`$(BF)$ est perpendiculaire au plan $(ABC)$.`],
        check: { options: [r`$(BF)$ est perpendiculaire à $(ABC)$`, r`$(BF)$ est parallèle à $(ABC)$`, r`$(BF)$ est incluse dans $(ABC)$`, r`On ne peut rien dire`], correct: 0 },
      },
      {
        ask: r`$(AE)$ et $(CG)$ sont toutes deux perpendiculaires au plan $(EFG)$. Que peut-on en conclure ?`,
        steps: [r`Deux droites perpendiculaires à un même plan sont parallèles.`, r`$(AE)$ et $(CG)$ sont parallèles.`],
        check: { options: [r`$(AE)$ et $(CG)$ sont parallèles`, r`$(AE)$ et $(CG)$ sont perpendiculaires`, r`$(AE)$ et $(CG)$ sont sécantes`, r`$(AE)$ et $(CG)$ sont orthogonales`], correct: 0 },
      },
      {
        ask: r`$(DH)$ est perpendiculaire au plan $(ABC)$. Que dire de $(DH)$ et du plan $(EFG)$ ?`,
        steps: [r`Les plans $(ABC)$ et $(EFG)$ sont parallèles.`, r`Toute droite perpendiculaire à l’un est perpendiculaire à l’autre : $(DH)\perp(EFG)$.`],
        check: { options: [r`$(DH)$ est perpendiculaire à $(EFG)$`, r`$(DH)$ est parallèle à $(EFG)$`, r`$(DH)$ est incluse dans $(EFG)$`, r`On ne peut rien dire`], correct: 0 },
      },
      {
        ask: r`Les plans $(ABC)$ et $(EFG)$ sont tous deux perpendiculaires à la droite $(AE)$. Que peut-on en conclure ?`,
        steps: [r`Deux plans perpendiculaires à une même droite sont parallèles.`, r`Les plans $(ABC)$ et $(EFG)$ sont parallèles (ce qu’on savait déjà).`],
        check: { options: [r`Ils sont parallèles`, r`Ils sont perpendiculaires`, r`Ils sont sécants selon $(AE)$`, r`On ne peut rien dire`], correct: 0 },
      },
    ],
  },

  [`${D13}_p04`]: {
    id: `${D13}_p04_devoir`,
    statement: `${CUBE} On sait que $(CG)$ et $(BF)$ sont perpendiculaires au plan $(ABC)$, et que $(DH)$ est parallèle à $(CG)$.`,
    questions: [
      {
        ask: r`Quelle droite permet de montrer que les plans $(BCG)$ et $(ABC)$ sont perpendiculaires ?`,
        steps: [r`Deux plans sont perpendiculaires si l’un contient une droite orthogonale à l’autre.`, r`$(CG)$ est incluse dans $(BCG)$ et perpendiculaire à $(ABC)$.`],
        check: { options: [r`$(CG)$`, r`$(BC)$`, r`$(AB)$`, r`$(EH)$`], correct: 0 },
      },
      {
        ask: r`Les plans $(ABC)$ et $(BCG)$ sont perpendiculaires, et $(DH)$ est perpendiculaire à $(ABC)$. Que dire de $(DH)$ et du plan $(BCG)$ ?`,
        steps: [r`Si deux plans sont perpendiculaires, toute droite perpendiculaire à l’un est parallèle à l’autre.`, r`$(DH)$ est parallèle au plan $(BCG)$ (elle est parallèle à $(CG)$).`],
        check: { options: [r`$(DH)$ est parallèle au plan $(BCG)$`, r`$(DH)$ est perpendiculaire au plan $(BCG)$`, r`$(DH)$ coupe le plan $(BCG)$ en $C$`, r`On ne peut rien dire`], correct: 0 },
      },
      {
        ask: r`Quelle est la droite d’intersection des plans $(ABF)$ et $(BCG)$ ?`,
        steps: [r`Les points $B$ et $F$ appartiennent aux deux plans.`, r`L’intersection est la droite $(BF)$.`],
        check: { options: [r`$(BF)$`, r`$(BC)$`, r`$(AB)$`, r`$(CG)$`], correct: 0 },
      },
      {
        ask: r`Le plan $(ABC)$ est perpendiculaire à $(BF)$. Que dire de $(ABC)$ et des plans $(ABF)$ et $(BCG)$ ?`,
        steps: [r`Un plan est perpendiculaire à deux plans sécants si et seulement s’il est perpendiculaire à leur droite d’intersection.`, r`$(BF)$ est cette intersection : $(ABC)$ est perpendiculaire aux deux plans.`],
        check: { options: [r`Il est perpendiculaire aux deux`, r`Il est parallèle aux deux`, r`Il est perpendiculaire à $(ABF)$ seulement`, r`On ne peut rien dire`], correct: 0 },
      },
    ],
  },

  [`${D13}_p05`]: {
    id: `${D13}_p05_devoir`,
    statement: `${CUBE} L’arête du cube mesure $4$ cm. On note $p$ la projection orthogonale sur le plan $(ABC)$.`,
    questions: [
      {
        ask: r`Quelle est l’image $p(G)$ du point $G$ ?`,
        steps: [r`La perpendiculaire au plan $(ABC)$ passant par $G$ est $(GC)$.`, r`Elle coupe le plan en $C$ : $p(G)=C$.`],
        check: { options: [r`$C$`, r`$B$`, r`$D$`, r`$G$`], correct: 0 },
      },
      {
        ask: r`Quelle est l’image $p(A)$ du point $A$ ?`,
        steps: [r`$A$ appartient déjà au plan $(ABC)$.`, r`Un point du plan est son propre projeté : $p(A)=A$.`],
        check: { options: [r`$A$`, r`$E$`, r`$B$`, r`$D$`], correct: 0 },
      },
      {
        ask: r`Quel est le projeté orthogonal de $G$ sur la droite $(AB)$ ?`,
        steps: [r`Le plan $(BCG)$ passe par $G$ et est perpendiculaire à $(AB)$, car $(AB)\perp(BC)$ et $(AB)\perp(BF)$.`, r`Ce plan coupe $(AB)$ en $B$ : le projeté est $B$.`],
        check: { options: [r`$B$`, r`$A$`, r`$C$`, r`Le milieu de $[AB]$`], correct: 0 },
      },
      {
        ask: r`Quelle est la distance du point $G$ à la droite $(AB)$ ?`,
        steps: [r`C’est la distance $GB$, diagonale de la face carrée $BCGF$.`, r`$GB=\sqrt{4^2+4^2}=4\sqrt{2}$ cm.`],
        check: { options: [r`$4\sqrt{2}$ cm`, r`$4$ cm`, r`$4\sqrt{3}$ cm`, r`$8$ cm`], correct: 0 },
      },
    ],
  },

  [`${D13}_p06`]: {
    id: `${D13}_p06_devoir`,
    statement: `${CUBE} $I$ est le centre du carré $EFGH$ et $J$ le centre du carré $ABCD$. On projette orthogonalement sur le plan $(ABC)$, puis sur le plan $(ABF)$.`,
    questions: [
      {
        ask: r`Quelle est l’image de la droite $(CG)$ par la projection sur $(ABC)$ ?`,
        steps: [r`$(CG)$ est perpendiculaire au plan $(ABC)$.`, r`Son image est un singleton : le point $C$.`],
        check: { options: [r`Le point $C$`, r`La droite $(BC)$`, r`Le segment $[CG]$`, r`La droite $(CG)$`], correct: 0 },
      },
      {
        ask: r`Quelle est l’image du segment $[EG]$ par la projection sur $(ABC)$ ?`,
        steps: [r`$E$ se projette en $A$ et $G$ en $C$.`, r`$(EG)$ n’est pas perpendiculaire au plan : l’image est le segment $[AC]$.`],
        check: { options: [r`Le segment $[AC]$`, r`Le segment $[BD]$`, r`Le point $J$`, r`Le segment $[EG]$`], correct: 0 },
      },
      {
        ask: r`Quel est le projeté de $I$ sur le plan $(ABC)$ ?`,
        steps: [r`$I$ est le milieu de $[EG]$, dont l’image est $[AC]$.`, r`La projection conserve le milieu : le projeté est le milieu de $[AC]$, c’est-à-dire $J$.`],
        check: { options: [r`Le point $J$`, r`Le point $A$`, r`Le point $C$`, r`Le point $I$`], correct: 0 },
      },
      {
        ask: r`Quelle est l’image du segment $[DG]$ par la projection orthogonale sur le plan $(ABF)$ ?`,
        steps: [r`$(DA)$ et $(GF)$ sont perpendiculaires au plan $(ABF)$ : $D$ se projette en $A$ et $G$ en $F$.`, r`L’image est le segment $[AF]$.`],
        check: { options: [r`Le segment $[AF]$`, r`Le segment $[BE]$`, r`Le segment $[DG]$`, r`Le point $A$`], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 1re D — Leçon 15 : Statistiques
  // ===========================================================================
  [`${D15}_p01`]: {
    id: `${D15}_p01_devoir`,
    statement: r`Une série est regroupée en classes. Voici chaque classe avec son effectif : $[0 ; 10[$ : $8$ ; $[10 ; 15[$ : $12$ ; $[15 ; 20[$ : $15$ ; $[20 ; 40[$ : $20$.`,
    questions: [
      {
        ask: r`Quel est l’effectif total $N$ ?`,
        steps: [r`On additionne les effectifs.`, r`$N=8+12+15+20=55$.`],
        check: { options: [r`$55$`, r`$40$`, r`$4$`, r`$50$`], correct: 0 },
      },
      {
        ask: r`Quelle est l’amplitude de la classe $[20 ; 40[$ ?`,
        steps: [r`Amplitude = borne supérieure − borne inférieure.`, r`$40-20=20$.`],
        check: { options: [r`$20$`, r`$30$`, r`$40$`, r`$60$`], correct: 0 },
      },
      {
        ask: r`Quel est le centre de la classe $[10 ; 15[$ ?`,
        steps: [r`Centre = moyenne des deux bornes.`, r`$\dfrac{10+15}{2}=12{,}5$.`],
        check: { options: [r`$12{,}5$`, r`$5$`, r`$12$`, r`$25$`], correct: 0 },
      },
      {
        ask: r`Quelle est la densité de la classe $[20 ; 40[$ ?`,
        steps: [r`Densité = effectif ÷ amplitude.`, r`$\dfrac{20}{20}=1$ (alors que $[15 ; 20[$ a une densité de $3$).`],
        check: { options: [r`$1$`, r`$20$`, r`$0{,}5$`, r`$400$`], correct: 0 },
      },
    ],
  },

  [`${D15}_p02`]: {
    id: `${D15}_p02_devoir`,
    statement: r`Une série est regroupée en classes. Voici chaque classe avec son effectif : $[0 ; 4[$ : $6$ ; $[4 ; 6[$ : $10$ ; $[6 ; 10[$ : $12$ ; $[10 ; 20[$ : $12$. L’effectif total est $40$.`,
    questions: [
      {
        ask: r`Calcule la densité de la classe $[4 ; 6[$.`,
        steps: [r`Amplitude $6-4=2$.`, r`Densité $\dfrac{10}{2}=5$.`],
        check: { options: [r`$5$`, r`$10$`, r`$2$`, r`$2{,}5$`], correct: 0 },
      },
      {
        ask: r`Quelle est la classe modale ?`,
        steps: [r`Densités : $\dfrac{6}{4}=1{,}5$ ; $5$ ; $\dfrac{12}{4}=3$ ; $\dfrac{12}{10}=1{,}2$.`, r`La densité maximale est $5$ : classe modale $[4 ; 6[$, même si son effectif n’est pas le plus grand.`],
        check: { options: [r`$[4 ; 6[$`, r`$[6 ; 10[$`, r`$[10 ; 20[$`, r`$[0 ; 4[$`], correct: 0 },
      },
      {
        ask: r`Calcule la somme des produits $n_i c_i$ (effectif × centre).`,
        steps: [r`Centres : $2$, $5$, $8$, $15$. Produits : $12$, $50$, $96$, $180$.`, r`Somme : $12+50+96+180=338$.`],
        check: { options: [r`$338$`, r`$300$`, r`$298$`, r`$378$`], correct: 0 },
      },
      {
        ask: r`Calcule la moyenne de la série.`,
        steps: [r`Moyenne $=\dfrac{338}{40}$.`, r`Moyenne $=8{,}45$.`],
        check: { options: [r`$8{,}45$`, r`$7{,}5$`, r`$10$`, r`$84{,}5$`], correct: 0 },
      },
    ],
  },

  [`${D15}_p03`]: {
    id: `${D15}_p03_devoir`,
    statement: r`Une série continue est regroupée en classes. Voici chaque classe avec son effectif : $[0 ; 5[$ : $10$ ; $[5 ; 10[$ : $20$ ; $[10 ; 20[$ : $40$ ; $[20 ; 30[$ : $10$.`,
    questions: [
      {
        ask: r`À quelle ordonnée lit-on la médiane sur la courbe cumulative des effectifs ?`,
        steps: [r`Effectif total : $10+20+40+10=80$.`, r`On lit la médiane à la moitié : $40$.`],
        check: { options: [r`$40$`, r`$80$`, r`$20$`, r`$50$`], correct: 0 },
      },
      {
        ask: r`Quels sont les effectifs cumulés croissants ?`,
        steps: [r`On additionne pas à pas : $10$, $10+20=30$, $30+40=70$, $70+10=80$.`, r`Effectifs cumulés : $10$ ; $30$ ; $70$ ; $80$.`],
        check: { options: [r`$10$ ; $30$ ; $70$ ; $80$`, r`$10$ ; $20$ ; $40$ ; $10$`, r`$80$ ; $70$ ; $50$ ; $10$`, r`$10$ ; $30$ ; $60$ ; $80$`], correct: 0 },
      },
      {
        ask: r`À quelle classe appartient la médiane ?`,
        steps: [r`Le rang $40$ est entre le $30$e et le $70$e rang.`, r`La médiane est dans la classe $[10 ; 20[$.`],
        check: { options: [r`$[10 ; 20[$`, r`$[5 ; 10[$`, r`$[20 ; 30[$`, r`$[0 ; 5[$`], correct: 0 },
      },
      {
        ask: r`Calcule la médiane par interpolation linéaire.`,
        steps: [r`$M=10+\dfrac{40-30}{70-30}\times(20-10)=10+\dfrac{10}{40}\times 10$.`, r`$M=12{,}5$.`],
        check: { options: [r`$12{,}5$`, r`$15$`, r`$10{,}25$`, r`$13{,}75$`], correct: 0 },
      },
    ],
  },

  [`${D15}_p04`]: {
    id: `${D15}_p04_devoir`,
    statement: r`Une série continue est regroupée en classes. Voici chaque classe avec son effectif : $[0 ; 4[$ : $20$ ; $[4 ; 8[$ : $40$ ; $[8 ; 12[$ : $80$ ; $[12 ; 20[$ : $20$. Les effectifs cumulés croissants sont $20$ ; $60$ ; $140$ ; $160$.`,
    questions: [
      {
        ask: r`Quels rangs correspondent au premier et au troisième quartile ?`,
        steps: [r`Effectif total $160$ : un quart vaut $40$, trois quarts valent $120$.`, r`$Q_1$ au rang $40$, $Q_3$ au rang $120$.`],
        check: { options: [r`$40$ et $120$`, r`$120$ et $40$`, r`$25$ et $75$`, r`$40$ et $80$`], correct: 0 },
      },
      {
        ask: r`Calcule $Q_1$ par interpolation linéaire.`,
        steps: [r`Le rang $40$ est entre $20$ et $60$ : classe $[4 ; 8[$.`, r`$Q_1=4+\dfrac{40-20}{60-20}\times 4=4+2=6$.`],
        check: { options: [r`$6$`, r`$5$`, r`$4$`, r`$7$`], correct: 0 },
      },
      {
        ask: r`Calcule $Q_3$ par interpolation linéaire.`,
        steps: [r`Le rang $120$ est entre $60$ et $140$ : classe $[8 ; 12[$.`, r`$Q_3=8+\dfrac{120-60}{140-60}\times 4=8+3=11$.`],
        check: { options: [r`$11$`, r`$12$`, r`$10$`, r`$9$`], correct: 0 },
      },
      {
        ask: r`Calcule l’écart interquartile.`,
        steps: [r`Écart interquartile $=Q_3-Q_1$.`, r`$11-6=5$ : la moitié centrale des valeurs est entre $6$ et $11$.`],
        check: { options: [r`$5$`, r`$20$`, r`$17$`, r`$8{,}5$`], correct: 0 },
      },
    ],
  },

  [`${D15}_p05`]: {
    id: `${D15}_p05_devoir`,
    statement: r`Une série est regroupée en classes. Voici chaque classe avec sa fréquence : $[0 ; 2[$ : $0{,}2$ ; $[2 ; 3[$ : $0{,}3$ ; $[3 ; 6[$ : $0{,}3$ ; $[6 ; 8[$ : $0{,}2$. On veut tracer l’histogramme et la courbe cumulative.`,
    questions: [
      {
        ask: r`À quoi les hauteurs des rectangles de l’histogramme sont-elles proportionnelles ?`,
        steps: [r`Les largeurs suivent les amplitudes, les aires suivent les fréquences.`, r`Les hauteurs sont donc proportionnelles aux densités.`],
        check: { options: [r`Aux densités des classes`, r`Aux fréquences des classes`, r`Aux amplitudes des classes`, r`Aux centres des classes`], correct: 0 },
      },
      {
        ask: r`Quelle est la densité de fréquence de la classe $[2 ; 3[$ ?`,
        steps: [r`Amplitude $3-2=1$.`, r`Densité $\dfrac{0{,}3}{1}=0{,}3$ (contre $\dfrac{0{,}3}{3}=0{,}1$ pour $[3 ; 6[$).`],
        check: { options: [r`$0{,}3$`, r`$0{,}1$`, r`$3$`, r`$0{,}15$`], correct: 0 },
      },
      {
        ask: r`Quelles sont les fréquences cumulées croissantes ?`,
        steps: [r`On additionne pas à pas : $0{,}2$ ; $0{,}5$ ; $0{,}8$ ; $1$.`, r`La courbe cumulative croissante finit à $1$.`],
        check: { options: [r`$0{,}2$ ; $0{,}5$ ; $0{,}8$ ; $1$`, r`$0{,}2$ ; $0{,}3$ ; $0{,}3$ ; $0{,}2$`, r`$1$ ; $0{,}8$ ; $0{,}5$ ; $0{,}2$`, r`$0{,}2$ ; $0{,}5$ ; $0{,}6$ ; $0{,}8$`], correct: 0 },
      },
      {
        ask: r`Quelle est la médiane de cette série ?`,
        steps: [r`La fréquence cumulée vaut exactement $0{,}5$ à la borne $3$.`, r`La médiane est $3$.`],
        check: { options: [r`$3$`, r`$4{,}5$`, r`$2{,}5$`, r`$4$`], correct: 0 },
      },
    ],
  },

  [`${D15}_p06`]: {
    id: `${D15}_p06_devoir`,
    statement: r`Une série est regroupée en classes. Voici chaque classe avec son effectif : $[0 ; 4[$ : $5$ ; $[4 ; 8[$ : $10$ ; $[8 ; 12[$ : $5$. L’effectif total est $20$.`,
    questions: [
      {
        ask: r`Calcule la moyenne.`,
        steps: [r`Centres : $2$, $6$, $10$. Produits : $10$, $60$, $50$.`, r`Moyenne $=\dfrac{120}{20}=6$.`],
        check: { options: [r`$6$`, r`$5$`, r`$40$`, r`$6{,}5$`], correct: 0 },
      },
      {
        ask: r`Calcule la somme des produits $n_i c_i^2$.`,
        steps: [r`$5\times 4=20$ ; $10\times 36=360$ ; $5\times 100=500$.`, r`Somme : $880$.`],
        check: { options: [r`$880$`, r`$140$`, r`$720$`, r`$1\ 760$`], correct: 0 },
      },
      {
        ask: r`Calcule la variance.`,
        steps: [r`$V=\dfrac{880}{20}-6^2=44-36$.`, r`$V=8$.`],
        check: { options: [r`$8$`, r`$44$`, r`$38$`, r`$2{,}83$`], correct: 0 },
      },
      {
        ask: r`Calcule l’écart type.`,
        steps: [r`$\sigma=\sqrt{V}=\sqrt{8}$.`, r`$\sigma=2\sqrt{2}\approx 2{,}83$.`],
        check: { options: [r`$2\sqrt{2}\approx 2{,}83$`, r`$4$`, r`$64$`, r`$8$`], correct: 0 },
      },
    ],
  },

  [`${D15}_p07`]: {
    id: `${D15}_p07_devoir`,
    statement: r`Une série continue est regroupée en classes. Voici chaque classe avec son effectif : $[0 ; 10[$ : $4$ ; $[10 ; 20[$ : $8$ ; $[20 ; 30[$ : $8$. L’effectif total est $20$ et la moyenne vaut $17$.`,
    questions: [
      {
        ask: r`Quel est l’écart absolu du centre de la classe $[20 ; 30[$ par rapport à la moyenne ?`,
        steps: [r`Le centre est $25$.`, r`$|25-17|=8$.`],
        check: { options: [r`$8$`, r`$25$`, r`$13$`, r`$-8$`], correct: 0 },
      },
      {
        ask: r`Calcule l’écart absolu moyen.`,
        steps: [r`Écarts : $|5-17|=12$, $|15-17|=2$, $8$ ; produits : $48$, $16$, $64$, de somme $128$.`, r`$e_m=\dfrac{128}{20}=6{,}4$.`],
        check: { options: [r`$6{,}4$`, r`$7{,}33$`, r`$22$`, r`$12{,}8$`], correct: 0 },
      },
      {
        ask: r`Calcule le premier quartile par interpolation linéaire.`,
        steps: [r`Effectifs cumulés : $4$ ; $12$ ; $20$. Rang $\dfrac{20}{4}=5$, dans $[10 ; 20[$.`, r`$Q_1=10+\dfrac{5-4}{12-4}\times 10=11{,}25$.`],
        check: { options: [r`$11{,}25$`, r`$12{,}5$`, r`$5$`, r`$10{,}5$`], correct: 0 },
      },
      {
        ask: r`Calcule l’écart interquartile.`,
        steps: [r`Rang $15$, dans $[20 ; 30[$ : $Q_3=20+\dfrac{15-12}{20-12}\times 10=23{,}75$.`, r`$Q_3-Q_1=23{,}75-11{,}25=12{,}5$ (à ne pas confondre avec l’étendue, $30$).`],
        check: { options: [r`$12{,}5$`, r`$30$`, r`$23{,}75$`, r`$15$`], correct: 0 },
      },
    ],
  },
};
