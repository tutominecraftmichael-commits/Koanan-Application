/**
 * « Exercices type devoir » des mini-leçons de maths de 2nde (fondateur, 2026-12-13).
 * Une entrée par mini-leçon : { id de la mini-leçon → exercice }. Chargé avec le paquet seconde_maths.
 * Règles : données NOUVELLES (jamais celles de la fiche), énoncé autonome, chaque résultat recalculé,
 * puis `npm run check:cours`.
 */
import type { DevoirExercise } from '../../lib/curriculum/types';

const L01 = 'seconde_c_maths_geometrie_l01_vecteurs_points';
const G = 'seconde_c_maths_geometrie';
const N1 = 'seconde_c_maths_numerique_ch1';
const PS = 'seconde_c_maths_geometrie_l10_produit_scalaire';
const N2 = 'seconde_c_maths_numerique_ch2';
const EQ = 'seconde_c_maths_numerique_l11_equations_inequations';
const HO = 'seconde_c_maths_geometrie_l12_homothetie';
const N4 = 'seconde_c_maths_numerique_ch4';
const FE = 'seconde_c_maths_numerique_l13_fonctions_elementaires';
const RO = 'seconde_c_maths_geometrie_l14_rotation';
const SA = 'seconde_a_maths_ch1';
/** Texte brut : les « \ » du LaTeX s'écrivent une seule fois. */
const r = String.raw;

export const DEVOIRS: Record<string, DevoirExercise> = {
  // ---------------------------------------------------------------------------
  // Leçon 1 : Vecteurs et points du plan (2nde C)
  // ---------------------------------------------------------------------------
  [`${L01}_p01`]: {
    id: `${L01}_p01_devoir`,
    statement: '$ABCD$ est un parallélogramme. On place le point $E$ tel que $\\vec{BE}=\\vec{AB}$.',
    questions: [
      {
        ask: 'Avec les points $A$, $B$, $C$, $D$, écris un vecteur égal à $\\vec{AB}$.',
        steps: [
          '$ABCD$ est un parallélogramme.',
          'Or $\\vec{AB}=\\vec{DC}$ équivaut à « $ABCD$ est un parallélogramme » (attention à l’ordre des lettres).',
          'Donc $\\vec{AB}=\\vec{DC}$.',
        ],
        check: { options: ['$\\vec{DC}$', '$\\vec{CD}$', '$\\vec{BC}$', '$\\vec{AD}$'], correct: 0 },
      },
      {
        ask: 'Démontre que $B$ est le milieu du segment $[AE]$.',
        steps: [
          'Par construction, $\\vec{BE}=\\vec{AB}$, c’est-à-dire $\\vec{AB}=\\vec{BE}$.',
          'Les vecteurs $\\vec{AB}$ et $\\vec{BE}$ ont même direction, même sens et même longueur : $A$, $B$, $E$ sont alignés dans cet ordre et $AB=BE$.',
          'Donc $B$ est le milieu de $[AE]$.',
        ],
        check: { options: ['$\\vec{AB}=\\vec{BE}$', '$\\vec{AB}=\\vec{EB}$', '$\\vec{AE}=\\vec{AB}$', '$\\vec{BA}=\\vec{BE}$'], correct: 0 },
      },
      {
        ask: 'Démontre que $BECD$ est un parallélogramme.',
        steps: [
          'On sait que $\\vec{BE}=\\vec{AB}$ (construction) et $\\vec{AB}=\\vec{DC}$ (question 1).',
          'Donc $\\vec{BE}=\\vec{DC}$.',
          'Or $\\vec{BE}=\\vec{DC}$ équivaut à « $BECD$ est un parallélogramme ».',
        ],
        check: { options: ['$\\vec{BE}=\\vec{DC}$', '$\\vec{BE}=\\vec{CD}$', '$\\vec{BE}=\\vec{AD}$', '$\\vec{BC}=\\vec{ED}$'], correct: 0 },
      },
      {
        ask: 'Exprime le vecteur $\\vec{EB}$ à l’aide d’un vecteur formé avec $C$ et $D$.',
        steps: [
          '$\\vec{EB}$ est l’opposé de $\\vec{BE}$ : $\\vec{EB}=-\\vec{BE}$.',
          'Avec la question 3 : $\\vec{EB}=-\\vec{DC}$.',
          'L’opposé de $\\vec{DC}$ est $\\vec{CD}$ (même direction, même longueur, sens contraire) : $\\vec{EB}=\\vec{CD}$.',
        ],
        check: { options: ['$\\vec{CD}$', '$\\vec{DC}$', '$\\vec{DE}$', '$\\vec{BC}$'], correct: 0 },
      },
    ],
  },

  [`${L01}_p02`]: {
    id: `${L01}_p02_devoir`,
    statement: 'Le plan est muni d’une unité de longueur. $ABC$ est un triangle rectangle en $A$ avec $AB=5$ et $AC=12$. On pose $\\vec u=\\vec{BC}$ et $\\vec v=\\vec{AB}$.',
    questions: [
      {
        ask: 'Calcule $\\|\\vec u\\|$.',
        steps: [
          '$\\|\\vec u\\|=\\|\\vec{BC}\\|=BC$.',
          'Le triangle est rectangle en $A$ : d’après le théorème de Pythagore, $BC^2=AB^2+AC^2=25+144=169$.',
          'Donc $\\|\\vec u\\|=\\sqrt{169}=13$.',
        ],
        check: { options: ['$13$', '$17$', '$\\sqrt{119}$', '$7$'], correct: 0 },
      },
      {
        ask: 'Que vaut $\\|-\\vec u\\|$ ? Justifie.',
        steps: [
          'Un vecteur et son opposé ont la même norme : $\\|-\\vec u\\|=\\|\\vec u\\|$.',
          'Donc $\\|-\\vec u\\|=13$ (une norme n’est jamais négative).',
        ],
        check: { options: ['$13$', '$-13$', '$0$', '$26$'], correct: 0 },
      },
      {
        ask: 'Écris la majoration de $\\|\\vec u+\\vec v\\|$ donnée par l’inégalité triangulaire.',
        steps: [
          'Inégalité triangulaire : $\\|\\vec u+\\vec v\\|\\le\\|\\vec u\\|+\\|\\vec v\\|$.',
          '$\\|\\vec v\\|=AB=5$ et $\\|\\vec u\\|=13$.',
          'Donc $\\|\\vec u+\\vec v\\|\\le 13+5$, soit $\\|\\vec u+\\vec v\\|\\le 18$.',
        ],
        check: { options: ['$\\|\\vec u+\\vec v\\|\\le 18$', '$\\|\\vec u+\\vec v\\|\\le 13$', '$\\|\\vec u+\\vec v\\|=18$', '$\\|\\vec u+\\vec v\\|\\le 8$'], correct: 0 },
      },
      {
        ask: 'Donne un vecteur unitaire de même direction et de même sens que $\\vec u$.',
        steps: [
          '$\\vec u\\neq\\vec 0$ : on divise $\\vec u$ par sa norme.',
          'Le vecteur $\\dfrac{\\vec u}{\\|\\vec u\\|}=\\dfrac{1}{13}\\vec u$ a pour norme $\\dfrac{13}{13}=1$.',
          'Le coefficient $\\dfrac{1}{13}$ est positif : même sens que $\\vec u$.',
        ],
        check: { options: ['$\\dfrac{1}{13}\\vec u$', '$13\\vec u$', '$-\\dfrac{1}{13}\\vec u$', '$\\dfrac{1}{\\sqrt{13}}\\vec u$'], correct: 0 },
      },
    ],
  },

  [`${L01}_p03`]: {
    id: `${L01}_p03_devoir`,
    statement: '$A$, $B$, $C$, $D$ sont quatre points du plan. $\\vec u$, $\\vec v$, $\\vec w$ sont trois vecteurs, avec $\\|\\vec u\\|=4$.',
    questions: [
      {
        ask: 'Simplifie $\\vec{AC}+\\vec{CD}+\\vec{DB}$.',
        steps: [
          'Relation de Chasles : $\\vec{AC}+\\vec{CD}=\\vec{AD}$.',
          'Puis $\\vec{AD}+\\vec{DB}=\\vec{AB}$.',
          'Donc $\\vec{AC}+\\vec{CD}+\\vec{DB}=\\vec{AB}$.',
        ],
        check: { options: ['$\\vec{AB}$', '$\\vec{AD}$', '$\\vec{BA}$', '$\\vec 0$'], correct: 0 },
      },
      {
        ask: 'Calcule $\\|-3\\vec u\\|$.',
        steps: [
          '$\\|\\lambda\\vec u\\|=|\\lambda|\\,\\|\\vec u\\|$.',
          '$\\|-3\\vec u\\|=|-3|\\times 4=3\\times 4=12$.',
        ],
        check: { options: ['$12$', '$-12$', '$4$', '$7$'], correct: 0 },
      },
      {
        ask: 'Réduis $\\vec a=5\\vec u-3\\vec v+2(\\vec v-2\\vec u)+4\\vec w$.',
        steps: [
          'On développe : $2(\\vec v-2\\vec u)=2\\vec v-4\\vec u$.',
          '$\\vec a=5\\vec u-3\\vec v+2\\vec v-4\\vec u+4\\vec w$.',
          'On regroupe : $(5-4)\\vec u+(-3+2)\\vec v+4\\vec w=\\vec u-\\vec v+4\\vec w$.',
        ],
        check: { options: ['$\\vec u-\\vec v+4\\vec w$', '$9\\vec u-\\vec v+4\\vec w$', '$\\vec u-5\\vec v+4\\vec w$', '$3\\vec u-\\vec v+4\\vec w$'], correct: 0 },
      },
      {
        ask: 'Réduis $\\vec b=-2(3\\vec u-\\vec w)+3(2\\vec u+\\vec v)-\\vec w$.',
        steps: [
          '$-2(3\\vec u-\\vec w)=-6\\vec u+2\\vec w$ (le signe « − » change aussi le signe de $\\vec w$).',
          '$3(2\\vec u+\\vec v)=6\\vec u+3\\vec v$.',
          '$\\vec b=-6\\vec u+2\\vec w+6\\vec u+3\\vec v-\\vec w=3\\vec v+\\vec w$.',
        ],
        check: { options: ['$3\\vec v+\\vec w$', '$12\\vec u+3\\vec v+\\vec w$', '$3\\vec v-3\\vec w$', '$3\\vec v+3\\vec w$'], correct: 0 },
      },
    ],
  },

  [`${L01}_p04`]: {
    id: `${L01}_p04_devoir`,
    statement: '$\\vec a$ et $\\vec b$ sont deux vecteurs non colinéaires. On pose $\\vec u=\\vec a+3\\vec b$ et $\\vec v=2\\vec a-\\vec b$. Les points $A$, $B$, $C$, $D$ vérifient $\\vec{AB}=2\\vec a-6\\vec b$ et $\\vec{CD}=-\\vec a+3\\vec b$.',
    questions: [
      {
        ask: 'Exprime $\\vec b$ en fonction de $\\vec u$ et $\\vec v$.',
        steps: [
          'On élimine $\\vec a$ : $2\\vec u=2\\vec a+6\\vec b$.',
          '$2\\vec u-\\vec v=2\\vec a+6\\vec b-2\\vec a+\\vec b=7\\vec b$.',
          'Donc $\\vec b=\\dfrac{2}{7}\\vec u-\\dfrac{1}{7}\\vec v$.',
        ],
        check: { options: ['$\\dfrac{2}{7}\\vec u-\\dfrac{1}{7}\\vec v$', '$2\\vec u-\\vec v$', '$\\dfrac{1}{7}\\vec u-\\dfrac{2}{7}\\vec v$', '$\\dfrac{2}{7}\\vec u+\\dfrac{1}{7}\\vec v$'], correct: 0 },
      },
      {
        ask: 'Exprime $\\vec a$ en fonction de $\\vec u$ et $\\vec v$.',
        steps: [
          'On élimine $\\vec b$ : $3\\vec v=6\\vec a-3\\vec b$.',
          '$\\vec u+3\\vec v=\\vec a+3\\vec b+6\\vec a-3\\vec b=7\\vec a$.',
          'Donc $\\vec a=\\dfrac{1}{7}\\vec u+\\dfrac{3}{7}\\vec v$.',
        ],
        check: { options: ['$\\dfrac{1}{7}\\vec u+\\dfrac{3}{7}\\vec v$', '$\\vec u+3\\vec v$', '$\\dfrac{3}{7}\\vec u+\\dfrac{1}{7}\\vec v$', '$\\dfrac{1}{7}\\vec u-\\dfrac{3}{7}\\vec v$'], correct: 0 },
      },
      {
        ask: 'Montre que les vecteurs $\\vec{AB}$ et $\\vec{CD}$ sont colinéaires.',
        steps: [
          'On cherche un réel $\\lambda$ tel que $\\vec{AB}=\\lambda\\vec{CD}$.',
          '$-2\\vec{CD}=-2(-\\vec a+3\\vec b)=2\\vec a-6\\vec b=\\vec{AB}$.',
          'Donc $\\vec{AB}=-2\\vec{CD}$ : les vecteurs sont colinéaires.',
        ],
        check: { options: ['$\\vec{AB}=-2\\vec{CD}$', '$\\vec{AB}=2\\vec{CD}$', '$\\vec{AB}=-\\dfrac{1}{2}\\vec{CD}$', 'Ils ne sont pas colinéaires'], correct: 0 },
      },
      {
        ask: 'Que peux-tu en déduire pour les droites $(AB)$ et $(CD)$ ?',
        steps: [
          '$\\vec{AB}$ et $\\vec{CD}$ sont colinéaires (question 3).',
          'Deux droites dirigées par des vecteurs colinéaires ont la même direction.',
          'Donc $(AB)$ et $(CD)$ sont parallèles.',
        ],
        check: { options: ['Elles sont parallèles', 'Elles sont perpendiculaires', 'Elles sont sécantes', 'On ne peut rien dire'], correct: 0 },
      },
    ],
  },

  [`${L01}_p05`]: {
    id: `${L01}_p05_devoir`,
    statement: '$ABC$ est un triangle, $A\'$ est le milieu de $[BC]$ et $G$ est le centre de gravité du triangle, avec $AA\'=9$ cm. Sur une droite graduée de repère $(O\\,;\\vec i)$, les points $P$, $Q$ et $R$ ont pour abscisses $-3$, $5$ et $2$.',
    questions: [
      {
        ask: 'Calcule la longueur $AG$.',
        steps: [
          'Le centre de gravité vérifie $\\vec{AG}=\\dfrac{2}{3}\\vec{AA\'}$.',
          'Donc $AG=\\dfrac{2}{3}\\times 9=6$ cm.',
        ],
        check: { options: ['$6$ cm', '$3$ cm', '$4{,}5$ cm', '$12$ cm'], correct: 0 },
      },
      {
        ask: 'Calcule la longueur $GA\'$.',
        steps: [
          '$\\vec{GA\'}=\\dfrac{1}{3}\\vec{AA\'}$.',
          'Donc $GA\'=\\dfrac{1}{3}\\times 9=3$ cm (et on vérifie : $AG+GA\'=6+3=9$ cm).',
        ],
        check: { options: ['$3$ cm', '$6$ cm', '$1{,}5$ cm', '$9$ cm'], correct: 0 },
      },
      {
        ask: 'Calcule les mesures algébriques $\\overline{PQ}$ et $\\overline{QR}$.',
        steps: [
          '$\\overline{PQ}=x_Q-x_P=5-(-3)=8$.',
          '$\\overline{QR}=x_R-x_Q=2-5=-3$ (négative : de $Q$ vers $R$ on va dans le sens contraire de $\\vec i$).',
        ],
        check: { options: ['$\\overline{PQ}=8$ et $\\overline{QR}=-3$', '$\\overline{PQ}=2$ et $\\overline{QR}=-3$', '$\\overline{PQ}=8$ et $\\overline{QR}=3$', '$\\overline{PQ}=-8$ et $\\overline{QR}=3$'], correct: 0 },
      },
      {
        ask: 'Calcule $\\overline{PR}$ de deux façons et vérifie la relation de Chasles.',
        steps: [
          'Directement : $\\overline{PR}=x_R-x_P=2-(-3)=5$.',
          'Avec Chasles : $\\overline{PQ}+\\overline{QR}=8+(-3)=5$.',
          'Les deux résultats sont égaux : $\\overline{PR}=5$.',
        ],
        check: { options: ['$5$', '$11$', '$-5$', '$-1$'], correct: 0 },
      },
    ],
  },

  [`${L01}_p06`]: {
    id: `${L01}_p06_devoir`,
    statement: 'Le plan est muni d’un repère orthonormé $(O\\,;\\vec i,\\vec j)$. On donne les points $A(1\\,;2)$, $B(4\\,;-2)$, $C(-2\\,;3)$ et les vecteurs $\\vec u(3\\,;-1)$ et $\\vec v(-6\\,;2)$.',
    questions: [
      {
        ask: 'Calcule les coordonnées du vecteur $\\vec{AB}$, puis la distance $AB$.',
        steps: [
          '$\\vec{AB}(x_B-x_A\\,;y_B-y_A)=(4-1\\,;-2-2)=(3\\,;-4)$.',
          'Le repère est orthonormé : $AB=\\sqrt{3^2+(-4)^2}=\\sqrt{9+16}=\\sqrt{25}=5$.',
        ],
        check: { options: ['$\\vec{AB}(3\\,;-4)$ et $AB=5$', '$\\vec{AB}(3\\,;-4)$ et $AB=7$', '$\\vec{AB}(5\\,;0)$ et $AB=5$', '$\\vec{AB}(-3\\,;4)$ et $AB=1$'], correct: 0 },
      },
      {
        ask: 'Calcule $\\det(\\vec u,\\vec v)$. Le couple $(\\vec u,\\vec v)$ est-il une base du plan ?',
        steps: [
          '$\\det(\\vec u,\\vec v)=xy\'-yx\'=3\\times 2-(-1)\\times(-6)=6-6=0$.',
          'Un déterminant nul signifie que $\\vec u$ et $\\vec v$ sont colinéaires (ici $\\vec v=-2\\vec u$).',
          'Donc $(\\vec u,\\vec v)$ n’est pas une base.',
        ],
        check: { options: ['$0$ : ce n’est pas une base', '$12$ : c’est une base', '$0$ : c’est une base', '$-12$ : c’est une base'], correct: 0 },
      },
      {
        ask: 'Calcule les coordonnées du centre de gravité $G$ du triangle $ABC$.',
        steps: [
          '$x_G=\\dfrac{x_A+x_B+x_C}{3}=\\dfrac{1+4-2}{3}=\\dfrac{3}{3}=1$.',
          '$y_G=\\dfrac{y_A+y_B+y_C}{3}=\\dfrac{2-2+3}{3}=\\dfrac{3}{3}=1$.',
          'Donc $G(1\\,;1)$.',
        ],
        check: { options: ['$G(1\\,;1)$', '$G(3\\,;3)$', '$G(1{,}5\\,;1{,}5)$', '$G(1\\,;0)$'], correct: 0 },
      },
      {
        ask: 'Détermine le réel $y$ pour que le point $M(7\\,;y)$ soit aligné avec $A$ et $B$.',
        steps: [
          '$A$, $B$, $M$ alignés $\\iff\\det(\\vec{AM},\\vec{AB})=0$, avec $\\vec{AM}(6\\,;y-2)$ et $\\vec{AB}(3\\,;-4)$.',
          '$\\det(\\vec{AM},\\vec{AB})=6\\times(-4)-(y-2)\\times 3=-24-3y+6=-18-3y$.',
          '$-18-3y=0\\iff y=-6$. Donc $M(7\\,;-6)$.',
        ],
        check: { options: ['$y=-6$', '$y=6$', '$y=-10$', '$y=\\dfrac{10}{3}$'], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Leçon 2 : Symétries et translations (2nde C)
  // ---------------------------------------------------------------------------
  [`${G}_ch2_p1`]: {
    id: `${G}_ch2_p1_devoir`,
    statement: r`Le plan est muni d’un repère orthonormé. On donne $A(2\,;-1)$, $B(-3\,;4)$, $I(1\,;1)$ et le vecteur $\vec u(4\,;-2)$. On note $t$ la translation de vecteur $\vec u$ et $S_I$ la symétrie centrale de centre $I$.`,
    questions: [
      {
        ask: r`Calcule les coordonnées de $A'=t(A)$.`,
        steps: [
          r`$A'=t(A)$ signifie $\vec{AA'}=\vec u$.`,
          r`Donc $x_{A'}=x_A+4=2+4=6$ et $y_{A'}=y_A-2=-1-2=-3$.`,
          r`$A'(6\,;-3)$.`,
        ],
        check: { options: [r`$A'(6\,;-3)$`, r`$A'(-2\,;1)$`, r`$A'(6\,;1)$`, r`$A'(2\,;-3)$`], correct: 0 },
      },
      {
        ask: r`Calcule les coordonnées de $B'=S_I(B)$.`,
        steps: [
          r`$B'=S_I(B)$ signifie que $I$ est le milieu de $[BB']$.`,
          r`$x_I=\dfrac{x_B+x_{B'}}{2}$ donne $x_{B'}=2x_I-x_B=2-(-3)=5$.`,
          r`$y_{B'}=2y_I-y_B=2-4=-2$. Donc $B'(5\,;-2)$.`,
        ],
        check: { options: [r`$B'(5\,;-2)$`, r`$B'(-1\,;2{,}5)$`, r`$B'(-7\,;6)$`, r`$B'(4\,;-3)$`], correct: 0 },
      },
      {
        ask: r`Détermine les coordonnées du point $C$ tel que $t(C)=B$.`,
        steps: [
          r`$t(C)=B$ signifie $\vec{CB}=\vec u$, donc $C$ s’obtient en retranchant $\vec u$ à $B$.`,
          r`$x_C=-3-4=-7$ et $y_C=4-(-2)=6$.`,
          r`$C(-7\,;6)$.`,
        ],
        check: { options: [r`$C(-7\,;6)$`, r`$C(1\,;2)$`, r`$C(-7\,;2)$`, r`$C(7\,;-6)$`], correct: 0 },
      },
      {
        ask: r`Quels sont les points invariants de $S_I$ ? Et ceux de $t$ ?`,
        steps: [
          r`$S_I(M)=M$ signifie que $I$ est le milieu de $[MM]$, donc $M=I$ : seul $I$ est invariant.`,
          r`$t(M)=M$ signifie $\vec{MM}=\vec u$, soit $\vec u=\vec 0$ : impossible car $\vec u\neq\vec 0$.`,
          r`Donc $t$ n’a aucun point invariant.`,
        ],
        check: { options: [r`$I$ seulement ; aucun pour $t$`, r`$I$ et $O$ ; aucun pour $t$`, r`$I$ seulement ; tous les points pour $t$`, 'Aucun ; aucun'], correct: 0 },
      },
    ],
  },

  [`${G}_ch2_p2`]: {
    id: `${G}_ch2_p2_devoir`,
    statement: r`Le plan est muni d’un repère orthonormé (unité : le cm). $(C)$ est le cercle de centre $\Omega(2\,;3)$ et de rayon $5$. $t$ est la translation de vecteur $\vec u(-4\,;1)$ et $S_I$ la symétrie centrale de centre $I(0\,;1)$. $ABC$ est un triangle d’aire $18$ cm² avec $AB=6$ cm. $(d)$ est la droite d’équation $y=2x-3$.`,
    questions: [
      {
        ask: r`Détermine l’image du cercle $(C)$ par la translation $t$.`,
        steps: [
          r`Une translation conserve les distances : l’image d’un cercle est un cercle de même rayon.`,
          r`Son centre est $t(\Omega)$ : $(2-4\,;3+1)=(-2\,;4)$.`,
          r`Image : le cercle de centre $(-2\,;4)$ et de rayon $5$.`,
        ],
        check: { options: [r`Centre $(-2\,;4)$, rayon $5$`, r`Centre $(-2\,;4)$, rayon $10$`, r`Centre $(6\,;2)$, rayon $5$`, r`Centre $(-2\,;4)$, rayon $\sqrt{17}$`], correct: 0 },
      },
      {
        ask: r`Détermine l’image du cercle $(C)$ par la symétrie $S_I$.`,
        steps: [
          r`Une symétrie centrale conserve les distances : même rayon $5$.`,
          r`Centre : $S_I(\Omega)$, avec $I$ milieu : $(2\times 0-2\,;2\times 1-3)=(-2\,;-1)$.`,
          r`Image : le cercle de centre $(-2\,;-1)$ et de rayon $5$.`,
        ],
        check: { options: [r`Centre $(-2\,;-1)$, rayon $5$`, r`Centre $(1\,;2)$, rayon $5$`, r`Centre $(-2\,;-1)$, rayon $2{,}5$`, r`Centre $(2\,;-1)$, rayon $5$`], correct: 0 },
      },
      {
        ask: r`$A'B'C'$ est l’image du triangle $ABC$ par $S_I$. Donne son aire et la longueur $A'B'$.`,
        steps: [
          r`Une symétrie centrale est une isométrie : elle conserve les distances et les aires.`,
          r`Donc $A'B'=AB=6$ cm et l’aire de $A'B'C'$ est $18$ cm².`,
        ],
        check: { options: ['$18$ cm² et $6$ cm', '$36$ cm² et $12$ cm', '$18$ cm² et $12$ cm', '$9$ cm² et $3$ cm'], correct: 0 },
      },
      {
        ask: r`Un point $M$ décrit la droite $(d)$ et $N=S_I(M)$. Quel est le lieu du point $N$ ?`,
        steps: [
          r`Le lieu de $N$ est l’image de $(d)$ par $S_I$ : une droite parallèle à $(d)$, donc de coefficient directeur $2$.`,
          r`$M(0\,;-3)\in(d)$ a pour image $N(0\,;2\times 1+3)=(0\,;5)$.`,
          r`La droite de coefficient $2$ passant par $(0\,;5)$ : $y=2x+5$.`,
        ],
        check: { options: [r`La droite $y=2x+5$`, r`La droite $y=2x-3$`, r`La droite $y=-2x+5$`, r`La droite $y=2x+1$`], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Leçon 3 : Droites et plans dans l'espace (2nde C)
  // ---------------------------------------------------------------------------
  [`${G}_ch3_p1`]: {
    id: `${G}_ch3_p1_devoir`,
    statement: r`$ABCDEFGH$ est un cube : la face $ABCD$ est en bas, la face $EFGH$ en haut, et $E$, $F$, $G$, $H$ sont respectivement au-dessus de $A$, $B$, $C$, $D$.`,
    questions: [
      {
        ask: r`Quelle est la position relative des droites $(AE)$ et $(CG)$ ?`,
        steps: [
          r`$(AE)$ et $(CG)$ sont deux arêtes verticales du cube : $\vec{AE}=\vec{CG}$.`,
          r`Elles sont coplanaires (plan $ACGE$) et n’ont aucun point commun.`,
          r`Elles sont donc strictement parallèles.`,
        ],
        check: { options: ['Parallèles', 'Sécantes', 'Non coplanaires', 'Confondues'], correct: 0 },
      },
      {
        ask: r`Quelle est la position relative des droites $(EG)$ et $(BD)$ ?`,
        steps: [
          r`$(EG)$ est dans le plan du haut $(EFG)$, $(BD)$ dans le plan du bas $(ABC)$ : ces plans sont parallèles, donc les droites n’ont aucun point commun.`,
          r`$(EG)$ est parallèle à $(AC)$, qui n’est pas parallèle à $(BD)$ (diagonales du carré $ABCD$, sécantes).`,
          r`Ni sécantes ni parallèles : elles sont non coplanaires.`,
        ],
        check: { options: ['Non coplanaires', 'Parallèles', 'Sécantes', 'Perpendiculaires et sécantes'], correct: 0 },
      },
      {
        ask: r`Quelle est la position relative des droites $(AG)$ et $(CE)$ ?`,
        steps: [
          r`Les quatre points $A$, $C$, $G$, $E$ sont dans le plan $(ACGE)$ (rectangle diagonal du cube).`,
          r`$(AG)$ et $(CE)$ sont les diagonales de ce rectangle.`,
          r`Elles sont donc sécantes (en son centre, qui est aussi le centre du cube).`,
        ],
        check: { options: ['Sécantes', 'Parallèles', 'Non coplanaires', 'Confondues'], correct: 0 },
      },
      {
        ask: r`Détermine l’intersection des plans $(ABG)$ et $(ADH)$.`,
        steps: [
          r`$\vec{AB}=\vec{HG}$, donc $ABGH$ est un rectangle : $H$ appartient au plan $(ABG)$.`,
          r`$A$ et $H$ appartiennent aussi au plan $(ADH)$ (face $ADHE$).`,
          r`Les deux plans sont distincts et ont en commun $A$ et $H$ : leur intersection est la droite $(AH)$.`,
        ],
        check: { options: [r`La droite $(AH)$`, r`La droite $(AD)$`, r`Le point $A$ seulement`, 'Ils sont parallèles'], correct: 0 },
      },
    ],
  },

  [`${G}_ch3_p2`]: {
    id: `${G}_ch3_p2_devoir`,
    statement: r`$SABCD$ est une pyramide de sommet $S$ dont la base $ABCD$ est un carré. $I$ est le milieu de $[SA]$ et $J$ le milieu de $[SB]$.`,
    questions: [
      {
        ask: r`Démontre que les droites $(IJ)$ et $(AB)$ sont parallèles.`,
        steps: [
          r`Dans le triangle $SAB$, $I$ est le milieu de $[SA]$ et $J$ le milieu de $[SB]$.`,
          r`D’après le théorème de la droite des milieux, $(IJ)\parallel(AB)$ et $IJ=\dfrac{AB}{2}$.`,
        ],
        check: { options: [r`Droite des milieux dans $SAB$`, r`Théorème du toit dans $SAB$`, r`$I$ et $J$ sont dans le plan $(ABC)$`, 'Thalès dans le carré $ABCD$'], correct: 0 },
      },
      {
        ask: r`Déduis-en la position de la droite $(IJ)$ par rapport au plan $(ABC)$.`,
        steps: [
          r`$(IJ)$ est parallèle à la droite $(AB)$, qui est contenue dans le plan $(ABC)$.`,
          r`Une droite parallèle à une droite d’un plan est parallèle à ce plan.`,
          r`Et $I\notin(ABC)$ : $(IJ)$ est strictement parallèle au plan $(ABC)$.`,
        ],
        check: { options: [r`Parallèle au plan $(ABC)$`, r`Sécante au plan $(ABC)$`, r`Contenue dans le plan $(ABC)$`, 'On ne peut pas savoir'], correct: 0 },
      },
      {
        ask: r`Détermine l’intersection des plans $(SAB)$ et $(SCD)$.`,
        steps: [
          r`$S$ est commun aux deux plans : ils sont sécants selon une droite $(\Delta)$ passant par $S$.`,
          r`$(AB)\subset(SAB)$, $(CD)\subset(SCD)$ et $(AB)\parallel(CD)$ (côtés opposés du carré).`,
          r`Théorème du toit : $(\Delta)$ est la droite passant par $S$ et parallèle à $(AB)$.`,
        ],
        check: { options: [r`La droite passant par $S$ parallèle à $(AB)$`, r`La droite $(SA)$`, r`Le point $S$ seulement`, r`La droite $(SC)$`], correct: 0 },
      },
      {
        ask: r`Quelle est la nature de la section de la pyramide par le plan $(IJC)$ ?`,
        steps: [
          r`$(IJ)\parallel(AB)$ et $(AB)\parallel(CD)$, donc $(IJ)\parallel(CD)$.`,
          r`Le plan $(IJC)$ contient $C$ et la direction de $(CD)$ : il contient donc toute la droite $(CD)$, et le point $D$.`,
          r`La section est $IJCD$, avec $(IJ)\parallel(DC)$ et $IJ=\dfrac{AB}{2}\neq DC$ : c’est un trapèze.`,
        ],
        check: { options: [r`Un trapèze $IJCD$`, r`Un triangle $IJC$`, 'Un carré', 'Un parallélogramme'], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Leçon 4 : Angles inscrits et relations métriques (2nde C)
  // ---------------------------------------------------------------------------
  [`${G}_ch4_p1`]: {
    id: `${G}_ch4_p1_devoir`,
    statement: r`$(C)$ est un cercle de centre $O$. $A$ et $B$ sont deux points de $(C)$ tels que l’angle au centre $\widehat{AOB}$ mesure $136°$. $M$ est un point de l’arc majeur $AB$ et $N$ un point de l’arc mineur $AB$. $[AA']$ est un diamètre de $(C)$ et $P$ un point de $(C)$ distinct de $A$ et de $A'$. Enfin, $RSTU$ est un quadrilatère convexe inscrit dans un autre cercle, avec $\widehat{RST}=74°$.`,
    questions: [
      {
        ask: r`Calcule la mesure de l’angle inscrit $\widehat{AMB}$.`,
        steps: [
          r`$M$ est sur l’arc majeur : l’angle inscrit vaut la moitié de l’angle au centre qui intercepte le même arc.`,
          r`$\widehat{AMB}=\dfrac{136°}{2}=68°$.`,
        ],
        check: { options: ['$68°$', '$136°$', '$44°$', '$112°$'], correct: 0 },
      },
      {
        ask: r`Calcule la mesure de l’angle $\widehat{ANB}$.`,
        steps: [
          r`$A$, $M$, $B$, $N$ sont sur le cercle, dans cet ordre : $AMBN$ est un quadrilatère inscrit.`,
          r`Ses angles opposés sont supplémentaires : $\widehat{ANB}=180°-\widehat{AMB}$.`,
          r`$\widehat{ANB}=180°-68°=112°$.`,
        ],
        check: { options: ['$112°$', '$68°$', '$136°$', '$224°$'], correct: 0 },
      },
      {
        ask: r`Calcule la mesure de l’angle $\widehat{TUR}$ du quadrilatère $RSTU$.`,
        steps: [
          r`$RSTU$ est inscrit dans un cercle : ses angles opposés sont supplémentaires.`,
          r`L’angle opposé à $\widehat{RST}$ est $\widehat{TUR}$.`,
          r`$\widehat{TUR}=180°-74°=106°$.`,
        ],
        check: { options: ['$106°$', '$74°$', '$116°$', '$37°$'], correct: 0 },
      },
      {
        ask: r`Calcule la mesure de l’angle $\widehat{APA'}$.`,
        steps: [
          r`L’angle inscrit $\widehat{APA'}$ intercepte le diamètre $[AA']$.`,
          r`Un angle inscrit qui intercepte un diamètre est droit.`,
          r`$\widehat{APA'}=90°$ : le triangle $APA'$ est rectangle en $P$.`,
        ],
        check: { options: ['$90°$', '$180°$', '$45°$', '$68°$'], correct: 0 },
      },
    ],
  },

  [`${G}_ch4_p2`]: {
    id: `${G}_ch4_p2_devoir`,
    statement: r`Dans le triangle $ABC$, on note $b=AC=7$ cm, $c=AB=12$ cm et $\widehat{A}=30°$. Dans un autre triangle $MNP$, on note $m=NP=9$ cm, $n=MP$, $\widehat{M}=45°$ et $\widehat{N}=60°$. On rappelle : $\sin 30°=\dfrac12$, $\sin 45°=\dfrac{\sqrt2}{2}$, $\sin 60°=\dfrac{\sqrt3}{2}$.`,
    questions: [
      {
        ask: r`Calcule l’aire du triangle $ABC$.`,
        steps: [
          r`$\mathcal{A}=\dfrac12\,b\,c\,\sin\widehat{A}$.`,
          r`$\mathcal{A}=\dfrac12\times 7\times 12\times\dfrac12=\dfrac{84}{4}=21$ cm².`,
        ],
        check: { options: ['$21$ cm²', '$42$ cm²', '$84$ cm²', '$10{,}5$ cm²'], correct: 0 },
      },
      {
        ask: r`Calcule la hauteur du triangle $ABC$ issue de $B$.`,
        steps: [
          r`La hauteur issue de $B$ tombe sur la droite $(AC)$ : $\mathcal{A}=\dfrac{AC\times h}{2}$.`,
          r`$h=\dfrac{2\mathcal{A}}{AC}=\dfrac{2\times 21}{7}=6$ cm.`,
        ],
        check: { options: ['$6$ cm', '$3$ cm', '$12$ cm', '$3{,}5$ cm'], correct: 0 },
      },
      {
        ask: r`Calcule le rayon $R$ du cercle circonscrit au triangle $MNP$.`,
        steps: [
          r`Théorème des sinus : $\dfrac{m}{\sin\widehat{M}}=2R$.`,
          r`$2R=\dfrac{9}{\frac{\sqrt2}{2}}=\dfrac{18}{\sqrt2}=9\sqrt2$.`,
          r`$R=\dfrac{9\sqrt2}{2}$ cm (environ $6{,}36$ cm).`,
        ],
        check: { options: [r`$\dfrac{9\sqrt2}{2}$ cm`, r`$9\sqrt2$ cm`, r`$\dfrac{9}{2}$ cm`, '$18$ cm'], correct: 0 },
      },
      {
        ask: r`Calcule la longueur $n=MP$.`,
        steps: [
          r`Théorème des sinus : $\dfrac{n}{\sin\widehat{N}}=2R=9\sqrt2$.`,
          r`$n=9\sqrt2\times\dfrac{\sqrt3}{2}=\dfrac{9\sqrt6}{2}$ cm (environ $11{,}0$ cm).`,
        ],
        check: { options: [r`$\dfrac{9\sqrt6}{2}$ cm`, r`$9\sqrt6$ cm`, r`$\dfrac{9\sqrt3}{2}$ cm`, r`$6\sqrt6$ cm`], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Leçon 5 : Angles orientés et trigonométrie (2nde C)
  // ---------------------------------------------------------------------------
  [`${G}_ch5_p1`]: {
    id: `${G}_ch5_p1_devoir`,
    statement: r`Un cercle a pour rayon $R=4$ cm. Un angle géométrique mesure $150°$. Par ailleurs, $\vec u$, $\vec v$, $\vec w$ sont trois vecteurs non nuls tels que $(\vec u,\vec v)=\dfrac{2\pi}{7}\;[2\pi]$ et $(\vec v,\vec w)=-\dfrac{\pi}{3}\;[2\pi]$. Enfin, un angle orienté mesure $\dfrac{17\pi}{6}$.`,
    questions: [
      {
        ask: r`Convertis $150°$ en radians.`,
        steps: [
          r`$\alpha=d\times\dfrac{\pi}{180}$.`,
          r`$\alpha=150\times\dfrac{\pi}{180}=\dfrac{150\pi}{180}=\dfrac{5\pi}{6}$ rad.`,
        ],
        check: { options: [r`$\dfrac{5\pi}{6}$`, r`$\dfrac{3\pi}{4}$`, r`$\dfrac{5\pi}{3}$`, r`$\dfrac{2\pi}{3}$`], correct: 0 },
      },
      {
        ask: r`Calcule la longueur de l’arc intercepté par un angle au centre de $150°$ sur ce cercle.`,
        steps: [
          r`$L=R\times\alpha$, avec $\alpha$ en radians.`,
          r`$L=4\times\dfrac{5\pi}{6}=\dfrac{20\pi}{6}=\dfrac{10\pi}{3}$ cm (environ $10{,}5$ cm).`,
        ],
        check: { options: [r`$\dfrac{10\pi}{3}$ cm`, r`$\dfrac{5\pi}{24}$ cm`, r`$\dfrac{20\pi}{3}$ cm`, '$600$ cm'], correct: 0 },
      },
      {
        ask: r`Détermine la mesure principale de l’angle orienté $\dfrac{17\pi}{6}$.`,
        steps: [
          r`On retire des tours ($2\pi=\dfrac{12\pi}{6}$) jusqu’à tomber dans $]-\pi\,;\pi]$.`,
          r`$\dfrac{17\pi}{6}-\dfrac{12\pi}{6}=\dfrac{5\pi}{6}$.`,
          r`$\dfrac{5\pi}{6}\in\,]-\pi\,;\pi]$ : c’est la mesure principale.`,
        ],
        check: { options: [r`$\dfrac{5\pi}{6}$`, r`$-\dfrac{\pi}{6}$`, r`$\dfrac{17\pi}{6}$`, r`$-\dfrac{7\pi}{6}$`], correct: 0 },
      },
      {
        ask: r`Calcule une mesure de l’angle orienté $(\vec u,\vec w)$.`,
        steps: [
          r`Relation de Chasles : $(\vec u,\vec w)=(\vec u,\vec v)+(\vec v,\vec w)\;[2\pi]$.`,
          r`$(\vec u,\vec w)=\dfrac{2\pi}{7}-\dfrac{\pi}{3}=\dfrac{6\pi}{21}-\dfrac{7\pi}{21}=-\dfrac{\pi}{21}\;[2\pi]$.`,
        ],
        check: { options: [r`$-\dfrac{\pi}{21}$`, r`$\dfrac{\pi}{21}$`, r`$\dfrac{13\pi}{21}$`, r`$-\dfrac{13\pi}{21}$`], correct: 0 },
      },
    ],
  },

  [`${G}_ch5_p2`]: {
    id: `${G}_ch5_p2_devoir`,
    statement: r`$x$ est un réel de l’intervalle $\left]\dfrac{\pi}{2}\,;\pi\right[$ tel que $\sin x=\dfrac{5}{13}$. On considère aussi l’équation $\sin t=\dfrac{\sqrt2}{2}$, d’inconnue $t$ dans $]-\pi\,;\pi]$.`,
    questions: [
      {
        ask: r`Calcule $\cos x$.`,
        steps: [
          r`$\cos^2x+\sin^2x=1$, donc $\cos^2x=1-\dfrac{25}{169}=\dfrac{144}{169}$.`,
          r`$\cos x=\dfrac{12}{13}$ ou $\cos x=-\dfrac{12}{13}$.`,
          r`$x\in\left]\dfrac{\pi}{2}\,;\pi\right[$ : le cosinus est négatif, donc $\cos x=-\dfrac{12}{13}$.`,
        ],
        check: { options: [r`$-\dfrac{12}{13}$`, r`$\dfrac{12}{13}$`, r`$\dfrac{8}{13}$`, r`$-\dfrac{8}{13}$`], correct: 0 },
      },
      {
        ask: r`Calcule $\tan x$.`,
        steps: [
          r`$\tan x=\dfrac{\sin x}{\cos x}=\dfrac{5}{13}\times\left(-\dfrac{13}{12}\right)$.`,
          r`$\tan x=-\dfrac{5}{12}$.`,
        ],
        check: { options: [r`$-\dfrac{5}{12}$`, r`$\dfrac{5}{12}$`, r`$-\dfrac{12}{5}$`, r`$\dfrac{12}{5}$`], correct: 0 },
      },
      {
        ask: r`Calcule $\cos(\pi-x)$ et $\sin(-x)$.`,
        steps: [
          r`Angles supplémentaires : $\cos(\pi-x)=-\cos x=\dfrac{12}{13}$.`,
          r`Angles opposés : $\sin(-x)=-\sin x=-\dfrac{5}{13}$.`,
        ],
        check: { options: [r`$\dfrac{12}{13}$ et $-\dfrac{5}{13}$`, r`$-\dfrac{12}{13}$ et $-\dfrac{5}{13}$`, r`$\dfrac{12}{13}$ et $\dfrac{5}{13}$`, r`$-\dfrac{12}{13}$ et $\dfrac{5}{13}$`], correct: 0 },
      },
      {
        ask: r`Résous l’équation $\sin t=\dfrac{\sqrt2}{2}$ dans $]-\pi\,;\pi]$.`,
        steps: [
          r`$\sin\dfrac{\pi}{4}=\dfrac{\sqrt2}{2}$ : $t=\dfrac{\pi}{4}$ est une solution.`,
          r`$\sin(\pi-t)=\sin t$ : $t=\pi-\dfrac{\pi}{4}=\dfrac{3\pi}{4}$ en est une autre.`,
          r`Dans $]-\pi\,;\pi]$, les solutions sont $\dfrac{\pi}{4}$ et $\dfrac{3\pi}{4}$.`,
        ],
        check: { options: [r`$\dfrac{\pi}{4}$ et $\dfrac{3\pi}{4}$`, r`$\dfrac{\pi}{4}$ et $-\dfrac{\pi}{4}$`, r`$\dfrac{\pi}{4}$ seulement`, r`$\dfrac{3\pi}{4}$ et $-\dfrac{3\pi}{4}$`], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Numérique, leçon 1 : Généralités sur les fonctions (2nde C)
  // ---------------------------------------------------------------------------
  [`${N1}_p1_definition_image_antecedent`]: {
    id: `${N1}_p1_definition_image_antecedent_devoir`,
    statement: r`On considère les fonctions $f$ et $g$ définies sur $\mathbb{R}$ par $f(x)=5-2x$ et $g(x)=x^2-16$.`,
    questions: [
      {
        ask: r`Calcule l’image de $-3$ par $f$.`,
        steps: [r`$f(-3)=5-2\times(-3)=5+6=11$.`],
        check: { options: ['$11$', '$-1$', '$1$', '$-11$'], correct: 0 },
      },
      {
        ask: r`Détermine l’antécédent de $-7$ par $f$.`,
        steps: [r`On résout $f(x)=-7$ : $5-2x=-7$.`, r`$-2x=-12$, donc $x=6$.`, r`Vérification : $f(6)=5-12=-7$.`],
        check: { options: ['$6$', '$-1$', '$19$', '$-6$'], correct: 0 },
      },
      {
        ask: r`Détermine les antécédents de $0$ par $g$.`,
        steps: [r`On résout $x^2-16=0$, soit $x^2=16$.`, r`$x=4$ ou $x=-4$.`, r`$0$ a deux antécédents : $-4$ et $4$.`],
        check: { options: ['$-4$ et $4$', '$4$ seulement', '$16$', '$-16$ et $16$'], correct: 0 },
      },
      {
        ask: r`Le nombre $-20$ a-t-il des antécédents par $g$ ?`,
        steps: [r`On résout $x^2-16=-20$, soit $x^2=-4$.`, r`Un carré n’est jamais négatif : pas de solution réelle.`, r`$-20$ n’a aucun antécédent par $g$.`],
        check: { options: ['Aucun antécédent', '$-2$ et $2$', '$2$ seulement', '$-4$'], correct: 0 },
      },
    ],
  },

  [`${N1}_p2_ensemble_definition_polynomes`]: {
    id: `${N1}_p2_ensemble_definition_polynomes_devoir`,
    statement: r`On considère les fonctions $f(x)=(2x-1)(x+3)-x^3$ et $g(x)=\dfrac{x^2-7}{3}$.`,
    questions: [
      {
        ask: r`Détermine l’ensemble de définition $D_f$.`,
        steps: [r`$f$ ne contient ni dénominateur variable ni racine carrée : c’est une fonction polynôme.`, r`Une fonction polynôme est définie pour tout réel : $D_f=\mathbb{R}=\,]-\infty\,;+\infty[$.`],
        check: { options: [r`$\mathbb{R}$`, r`$\mathbb{R}\setminus\left\{\frac12\,;-3\right\}$`, r`$[0\,;+\infty[$`, r`$\mathbb{R}\setminus\{0\}$`], correct: 0 },
      },
      {
        ask: r`Développe et réduis $f(x)$.`,
        steps: [r`$(2x-1)(x+3)=2x^2+6x-x-3=2x^2+5x-3$.`, r`$f(x)=2x^2+5x-3-x^3=-x^3+2x^2+5x-3$.`],
        check: { options: [r`$-x^3+2x^2+5x-3$`, r`$-x^3+2x^2+7x-3$`, r`$x^3+2x^2+5x-3$`, r`$-x^3+2x^2+5x+3$`], correct: 0 },
      },
      {
        ask: r`Donne le degré de $f$ et son coefficient dominant.`,
        steps: [r`Le terme de plus haut degré de $f(x)=-x^3+2x^2+5x-3$ est $-x^3$.`, r`Degré $3$, coefficient dominant $-1$.`],
        check: { options: ['Degré $3$, coefficient $-1$', 'Degré $2$, coefficient $2$', 'Degré $3$, coefficient $1$', 'Degré $4$, coefficient $-1$'], correct: 0 },
      },
      {
        ask: r`Détermine l’ensemble de définition $D_g$.`,
        steps: [r`On divise par $3$, un nombre constant non nul : aucune valeur de $x$ n’est interdite.`, r`$g(x)=\dfrac13x^2-\dfrac73$ est un polynôme : $D_g=\mathbb{R}$.`],
        check: { options: [r`$\mathbb{R}$`, r`$\mathbb{R}\setminus\{3\}$`, r`$\mathbb{R}\setminus\{-\sqrt7\,;\sqrt7\}$`, r`$[\sqrt7\,;+\infty[$`], correct: 0 },
      },
    ],
  },

  [`${N1}_p3_ensemble_definition_rationnelles`]: {
    id: `${N1}_p3_ensemble_definition_rationnelles_devoir`,
    statement: r`Détermine l’ensemble de définition de chacune des fonctions $f(x)=\dfrac{x+2}{5x+15}$, $g(x)=\dfrac{3}{x^2-16}$, $h(x)=\dfrac{x-2}{x^2-5x+6}$ et $k(x)=\dfrac{x}{x^2+1}$.`,
    questions: [
      {
        ask: r`Ensemble de définition de $f$.`,
        steps: [r`Valeur interdite : $5x+15=0$, soit $x=-3$.`, r`$D_f=\mathbb{R}\setminus\{-3\}$.`],
        check: { options: [r`$\mathbb{R}\setminus\{-3\}$`, r`$\mathbb{R}\setminus\{3\}$`, r`$\mathbb{R}\setminus\{-15\}$`, r`$\mathbb{R}\setminus\{-2\,;-3\}$`], correct: 0 },
      },
      {
        ask: r`Ensemble de définition de $g$.`,
        steps: [r`$x^2-16=0\iff x^2=16\iff x=-4$ ou $x=4$.`, r`$D_g=\mathbb{R}\setminus\{-4\,;4\}$.`],
        check: { options: [r`$\mathbb{R}\setminus\{-4\,;4\}$`, r`$\mathbb{R}\setminus\{4\}$`, r`$\mathbb{R}\setminus\{16\}$`, r`$\mathbb{R}$`], correct: 0 },
      },
      {
        ask: r`Ensemble de définition de $h$.`,
        steps: [r`$x^2-5x+6=(x-2)(x-3)$ (vérifie en développant : $x^2-3x-2x+6$).`, r`Le dénominateur s’annule pour $x=2$ et $x=3$.`, r`$D_h=\mathbb{R}\setminus\{2\,;3\}$, même si $x-2$ se simplifie ensuite.`],
        check: { options: [r`$\mathbb{R}\setminus\{2\,;3\}$`, r`$\mathbb{R}\setminus\{3\}$`, r`$\mathbb{R}\setminus\{-2\,;-3\}$`, r`$\mathbb{R}\setminus\{2\}$`], correct: 0 },
      },
      {
        ask: r`Ensemble de définition de $k$.`,
        steps: [r`Pour tout réel $x$, $x^2\ge 0$, donc $x^2+1\ge 1>0$.`, r`Le dénominateur ne s’annule jamais : $D_k=\mathbb{R}$.`],
        check: { options: [r`$\mathbb{R}$`, r`$\mathbb{R}\setminus\{-1\}$`, r`$\mathbb{R}\setminus\{-1\,;1\}$`, r`$\mathbb{R}\setminus\{0\}$`], correct: 0 },
      },
    ],
  },

  [`${N1}_p4_ensemble_definition_radicaux`]: {
    id: `${N1}_p4_ensemble_definition_radicaux_devoir`,
    statement: r`Détermine l’ensemble de définition de chacune des fonctions $f(x)=\sqrt{3x-12}$, $g(x)=\sqrt{10-2x}$, $h(x)=\sqrt{x^2-16}$ et $k(x)=\sqrt{25-x^2}$.`,
    questions: [
      {
        ask: r`Ensemble de définition de $f$.`,
        steps: [r`Condition : $3x-12\ge 0$.`, r`$3x\ge 12$, donc $x\ge 4$.`, r`$D_f=[4\,;+\infty[$.`],
        check: { options: [r`$[4\,;+\infty[$`, r`$]4\,;+\infty[$`, r`$[12\,;+\infty[$`, r`$]-\infty\,;4]$`], correct: 0 },
      },
      {
        ask: r`Ensemble de définition de $g$.`,
        steps: [r`Condition : $10-2x\ge 0$.`, r`$-2x\ge -10$ ; on divise par $-2$ (négatif) : le sens change, $x\le 5$.`, r`$D_g=\,]-\infty\,;5]$.`],
        check: { options: [r`$]-\infty\,;5]$`, r`$[5\,;+\infty[$`, r`$]-\infty\,;5[$`, r`$]-\infty\,;-5]$`], correct: 0 },
      },
      {
        ask: r`Ensemble de définition de $h$.`,
        steps: [r`Condition : $x^2-16\ge 0$, soit $x^2\ge 16$.`, r`C’est vrai pour $x\le -4$ ou $x\ge 4$.`, r`$D_h=\,]-\infty\,;-4]\cup[4\,;+\infty[$.`],
        check: { options: [r`$]-\infty\,;-4]\cup[4\,;+\infty[$`, r`$[-4\,;4]$`, r`$[4\,;+\infty[$`, r`$[16\,;+\infty[$`], correct: 0 },
      },
      {
        ask: r`Ensemble de définition de $k$.`,
        steps: [r`Condition : $25-x^2\ge 0$, soit $x^2\le 25$.`, r`C’est vrai pour $-5\le x\le 5$.`, r`$D_k=[-5\,;5]$.`],
        check: { options: [r`$[-5\,;5]$`, r`$]-\infty\,;-5]\cup[5\,;+\infty[$`, r`$[0\,;5]$`, r`$]-5\,;5[$`], correct: 0 },
      },
    ],
  },

  [`${N1}_p5_ensemble_definition_combines`]: {
    id: `${N1}_p5_ensemble_definition_combines_devoir`,
    statement: r`Détermine l’ensemble de définition de chacune des fonctions $f(x)=\dfrac{2}{\sqrt{x+5}}$, $g(x)=\dfrac{x-1}{\sqrt{12-3x}}$, $h(x)=\dfrac{\sqrt{x-1}}{x-4}$ et $k(x)=\dfrac{1}{\sqrt{x^2-36}}$.`,
    questions: [
      {
        ask: r`Ensemble de définition de $f$.`,
        steps: [r`La racine est au dénominateur : il faut $x+5>0$ (strictement, car $\sqrt0=0$ est interdit au dénominateur).`, r`$x>-5$, donc $D_f=\,]-5\,;+\infty[$.`],
        check: { options: [r`$]-5\,;+\infty[$`, r`$[-5\,;+\infty[$`, r`$]5\,;+\infty[$`, r`$\mathbb{R}\setminus\{-5\}$`], correct: 0 },
      },
      {
        ask: r`Ensemble de définition de $g$.`,
        steps: [r`Il faut $12-3x>0$.`, r`$-3x>-12$, donc $x<4$ (division par $-3$ : le sens change).`, r`$D_g=\,]-\infty\,;4[$.`],
        check: { options: [r`$]-\infty\,;4[$`, r`$]-\infty\,;4]$`, r`$]4\,;+\infty[$`, r`$]-\infty\,;1[\cup]1\,;4[$`], correct: 0 },
      },
      {
        ask: r`Ensemble de définition de $h$.`,
        steps: [r`Deux conditions : $x-1\ge 0$ (racine) et $x-4\neq 0$ (dénominateur).`, r`$x\ge 1$ et $x\neq 4$.`, r`$D_h=[1\,;4[\,\cup\,]4\,;+\infty[$.`],
        check: { options: [r`$[1\,;4[\,\cup\,]4\,;+\infty[$`, r`$]1\,;4[\,\cup\,]4\,;+\infty[$`, r`$[1\,;+\infty[$`, r`$\mathbb{R}\setminus\{4\}$`], correct: 0 },
      },
      {
        ask: r`Ensemble de définition de $k$.`,
        steps: [r`Il faut $x^2-36>0$, soit $x^2>36$.`, r`C’est vrai pour $x<-6$ ou $x>6$.`, r`$D_k=\,]-\infty\,;-6[\,\cup\,]6\,;+\infty[$.`],
        check: { options: [r`$]-\infty\,;-6[\,\cup\,]6\,;+\infty[$`, r`$]-\infty\,;-6]\cup[6\,;+\infty[$`, r`$]-6\,;6[$`, r`$]6\,;+\infty[$`], correct: 0 },
      },
    ],
  },

  [`${N1}_p6_calcul_algebrique_images`]: {
    id: `${N1}_p6_calcul_algebrique_images_devoir`,
    statement: r`On considère $f(x)=2x^2-5x+3$, $g(x)=\dfrac{3x+1}{x-4}$ (pour $x\neq 4$), $h(x)=-x^2+4x$ et $k(x)=\sqrt{5x+1}$ (pour $x\ge-\frac15$).`,
    questions: [
      {
        ask: r`Calcule $f(-3)$.`,
        steps: [r`On remplace $x$ par $(-3)$, avec les parenthèses : $f(-3)=2\times(-3)^2-5\times(-3)+3$.`, r`$(-3)^2=9$, donc $f(-3)=18+15+3=36$.`],
        check: { options: ['$36$', '$6$', '$0$', '$24$'], correct: 0 },
      },
      {
        ask: r`Calcule $g(-1)$.`,
        steps: [r`$g(-1)=\dfrac{3\times(-1)+1}{-1-4}=\dfrac{-2}{-5}$.`, r`$g(-1)=\dfrac25$.`],
        check: { options: [r`$\dfrac25$`, r`$-\dfrac25$`, r`$\dfrac45$`, r`$-\dfrac23$`], correct: 0 },
      },
      {
        ask: r`Calcule $h(-2)$.`,
        steps: [r`Attention : $-x^2$ signifie $-(x^2)$.`, r`$h(-2)=-(-2)^2+4\times(-2)=-4-8=-12$.`],
        check: { options: ['$-12$', '$-4$', '$4$', '$12$'], correct: 0 },
      },
      {
        ask: r`Calcule $k(3)$.`,
        steps: [r`$k(3)=\sqrt{5\times 3+1}=\sqrt{16}$.`, r`$k(3)=4$.`],
        check: { options: ['$4$', '$16$', r`$\sqrt{15}$`, '$2$'], correct: 0 },
      },
    ],
  },

  [`${N1}_p7_recherche_algebrique_antecedents`]: {
    id: `${N1}_p7_recherche_algebrique_antecedents_devoir`,
    statement: r`On considère $f(x)=6x-7$, $g(x)=3x^2-48$, $h(x)=\dfrac{3x-1}{x+2}$ (pour $x\neq-2$) et $k(x)=x^2-10x+25$.`,
    questions: [
      {
        ask: r`Détermine l’antécédent de $11$ par $f$.`,
        steps: [r`$6x-7=11\iff 6x=18\iff x=3$.`, r`Vérification : $f(3)=18-7=11$.`],
        check: { options: ['$3$', r`$\dfrac23$`, '$59$', '$-3$'], correct: 0 },
      },
      {
        ask: r`Détermine les antécédents de $0$ par $g$.`,
        steps: [r`$3x^2-48=0\iff x^2=16$.`, r`$x=-4$ ou $x=4$.`],
        check: { options: ['$-4$ et $4$', '$4$ seulement', '$-16$ et $16$', '$16$'], correct: 0 },
      },
      {
        ask: r`Détermine l’antécédent de $2$ par $h$.`,
        steps: [r`$\dfrac{3x-1}{x+2}=2$ avec $x\neq-2$ : $3x-1=2(x+2)=2x+4$.`, r`$x=5$, qui est bien différent de $-2$.`, r`Vérification : $h(5)=\dfrac{14}{7}=2$.`],
        check: { options: ['$5$', '$-5$', '$3$', r`$\dfrac{5}{3}$`], correct: 0 },
      },
      {
        ask: r`Détermine les antécédents de $0$ par $k$.`,
        steps: [r`On reconnaît une identité remarquable : $x^2-10x+25=(x-5)^2$.`, r`$(x-5)^2=0\iff x=5$.`, r`$0$ a un seul antécédent : $5$.`],
        check: { options: ['$5$ seulement', '$-5$ et $5$', '$25$', '$-5$ seulement'], correct: 0 },
      },
    ],
  },

  [`${N1}_p8_courbe_droite_verticale`]: {
    id: `${N1}_p8_courbe_droite_verticale_devoir`,
    statement: r`Dans un repère du plan, on considère quatre ensembles de points : $(\Gamma_1)$, la droite d’équation $x=-3$ ; $(\Gamma_2)$, la droite d’équation $y=5$ ; $(\Gamma_3)$, le cercle de centre $O$ et de rayon $2$ ; $(\Gamma_4)$, la courbe d’équation $y=x^2-1$.`,
    questions: [
      {
        ask: r`$(\Gamma_1)$ est-elle la courbe représentative d’une fonction ? Justifie.`,
        steps: [r`Test de la droite verticale : la droite d’équation $x=-3$ coupe $(\Gamma_1)$ en une infinité de points (elle est confondue avec elle).`, r`Une fonction associe UNE seule image à $-3$ : $(\Gamma_1)$ ne représente pas une fonction.`],
        check: { options: ['Non : la verticale $x=-3$ la coupe en une infinité de points', 'Oui : la fonction constante égale à $-3$', 'Oui : la fonction $x\\mapsto -3x$', 'Non : elle ne passe pas par l’origine'], correct: 0 },
      },
      {
        ask: r`$(\Gamma_2)$ représente-t-elle une fonction ? Si oui, laquelle ?`,
        steps: [r`Toute droite verticale coupe $(\Gamma_2)$ en un seul point (d’ordonnée $5$).`, r`C’est la courbe de la fonction constante $x\mapsto 5$.`],
        check: { options: [r`Oui : la fonction constante $x\mapsto 5$`, r`Oui : la fonction $x\mapsto 5x$`, 'Non : elle est horizontale', r`Oui : la fonction $x\mapsto x+5$`], correct: 0 },
      },
      {
        ask: r`$(\Gamma_3)$ représente-t-elle une fonction ? Justifie avec une droite verticale bien choisie.`,
        steps: [r`La droite verticale $x=0$ coupe le cercle en $(0\,;2)$ et en $(0\,;-2)$.`, r`Le nombre $0$ aurait deux images : $(\Gamma_3)$ ne représente pas une fonction.`],
        check: { options: [r`Non : $x=0$ la coupe en $(0\,;2)$ et $(0\,;-2)$`, 'Oui : un cercle est une courbe fermée', r`Non : $x=3$ ne la coupe pas`, r`Oui : la fonction $x\mapsto 2$`], correct: 0 },
      },
      {
        ask: r`$(\Gamma_4)$ est la courbe de quelle fonction ? Calcule l’ordonnée de son point d’abscisse $-2$.`,
        steps: [r`$(\Gamma_4)$ est la courbe de $f:x\mapsto x^2-1$ (toute verticale la coupe une seule fois).`, r`$f(-2)=(-2)^2-1=4-1=3$.`],
        check: { options: [r`$f(x)=x^2-1$ ; ordonnée $3$`, r`$f(x)=x^2-1$ ; ordonnée $-5$`, r`$f(x)=x^2-1$ ; ordonnée $5$`, 'Ce n’est pas une fonction'], correct: 0 },
      },
    ],
  },

  [`${N1}_p9_lecture_graphique_images_antecedents`]: {
    id: `${N1}_p9_lecture_graphique_images_antecedents_devoir`,
    statement: r`Une fonction $f$ est définie sur $[-4\,;5]$. Sa courbe $(C_f)$ est formée des segments qui relient, dans l’ordre, les points $A(-4\,;3)$, $B(-2\,;0)$, $C(0\,;-2)$, $D(2\,;0)$, $E(3\,;1)$ et $F(5\,;4)$. Trace-la sur ta feuille pour répondre.`,
    questions: [
      {
        ask: r`Donne $f(0)$ et l’image de $3$ par $f$.`,
        steps: [r`Le point de $(C_f)$ d’abscisse $0$ est $C(0\,;-2)$ : $f(0)=-2$.`, r`Le point d’abscisse $3$ est $E(3\,;1)$ : $f(3)=1$.`],
        check: { options: [r`$f(0)=-2$ et $f(3)=1$`, r`$f(0)=0$ et $f(3)=1$`, r`$f(0)=-2$ et $f(3)=3$`, r`$f(0)=2$ et $f(3)=1$`], correct: 0 },
      },
      {
        ask: r`Résous graphiquement l’équation $f(x)=0$.`,
        steps: [r`On cherche les abscisses des points de $(C_f)$ situés sur l’axe des abscisses.`, r`Ce sont $B(-2\,;0)$ et $D(2\,;0)$.`, r`$S=\{-2\,;2\}$.`],
        check: { options: [r`$S=\{-2\,;2\}$`, r`$S=\{-2\}$`, r`$S=\{0\}$`, r`$S=\{-2\,;0\,;2\}$`], correct: 0 },
      },
      {
        ask: r`Résous l’équation $f(x)=3$.`,
        steps: [
          r`Sur $[-4\,;-2]$, $f$ descend de $3$ à $0$ : seule solution $x=-4$.`,
          r`Sur $[3\,;5]$, le segment $[EF]$ monte de $1$ à $4$ : pente $\dfrac{4-1}{5-3}=\dfrac32$, donc $f(x)=1+\dfrac32(x-3)$.`,
          r`$1+\dfrac32(x-3)=3\iff x-3=\dfrac43\iff x=\dfrac{13}{3}$. Ailleurs, $f$ reste sous $3$.`,
          r`$S=\left\{-4\,;\dfrac{13}{3}\right\}$.`,
        ],
        check: { options: [r`$S=\left\{-4\,;\dfrac{13}{3}\right\}$`, r`$S=\{-4\}$`, r`$S=\{-4\,;5\}$`, r`$S=\{3\}$`], correct: 0 },
      },
      {
        ask: r`Résous l’inéquation $f(x)<0$.`,
        steps: [r`On cherche les abscisses des points de $(C_f)$ situés strictement sous l’axe des abscisses.`, r`C’est la partie entre $B$ et $D$ (bornes exclues, car $f(-2)=f(2)=0$).`, r`$S=\,]-2\,;2[$.`],
        check: { options: [r`$S=\,]-2\,;2[$`, r`$S=[-2\,;2]$`, r`$S=\,]-4\,;-2[\,\cup\,]2\,;5]$`, r`$S=\,]0\,;2[$`], correct: 0 },
      },
    ],
  },

  [`${N1}_p10_images_directes_reciproques`]: {
    id: `${N1}_p10_images_directes_reciproques_devoir`,
    statement: r`On considère $f(x)=-3x+4$ (strictement décroissante sur $\mathbb{R}$) et $g(x)=x^2$ définie sur $\mathbb{R}$.`,
    questions: [
      {
        ask: r`Détermine l’image directe $f([-1\,;2])$.`,
        steps: [r`$f$ est décroissante : elle inverse l’ordre des bornes.`, r`$f(2)=-6+4=-2$ et $f(-1)=3+4=7$.`, r`$f([-1\,;2])=[-2\,;7]$.`],
        check: { options: [r`$[-2\,;7]$`, r`$[7\,;-2]$`, r`$[1\,;10]$`, r`$[-7\,;2]$`], correct: 0 },
      },
      {
        ask: r`Détermine l’image directe $g([-3\,;1])$.`,
        steps: [r`$0\in[-3\,;1]$ et $g(0)=0$ : c’est la plus petite image.`, r`La plus grande : $g(-3)=9$ (car $g(1)=1$).`, r`$g([-3\,;1])=[0\,;9]$ (et non $[1\,;9]$).`],
        check: { options: [r`$[0\,;9]$`, r`$[1\,;9]$`, r`$[-9\,;1]$`, r`$[9\,;1]$`], correct: 0 },
      },
      {
        ask: r`Détermine l’image réciproque $g^{-1}([1\,;16])$.`,
        steps: [r`On cherche les $x$ tels que $1\le x^2\le 16$.`, r`$x^2\ge1$ : $x\le-1$ ou $x\ge1$ ; $x^2\le 16$ : $-4\le x\le 4$.`, r`$g^{-1}([1\,;16])=[-4\,;-1]\cup[1\,;4]$.`],
        check: { options: [r`$[-4\,;-1]\cup[1\,;4]$`, r`$[1\,;4]$`, r`$[1\,;256]$`, r`$[-4\,;4]$`], correct: 0 },
      },
      {
        ask: r`Détermine l’image réciproque $g^{-1}(]-\infty\,;-2])$.`,
        steps: [r`On cherche les $x$ tels que $x^2\le -2$.`, r`Un carré n’est jamais négatif : aucun réel ne convient.`, r`$g^{-1}(]-\infty\,;-2])=\varnothing$.`],
        check: { options: [r`$\varnothing$`, r`$]-\infty\,;-\sqrt2]$`, r`$[-\sqrt2\,;\sqrt2]$`, r`$]-\infty\,;4]$`], correct: 0 },
      },
    ],
  },

  [`${N1}_p11_egalite_de_deux_fonctions`]: {
    id: `${N1}_p11_egalite_de_deux_fonctions_devoir`,
    statement: r`On considère $f(x)=\dfrac{x^2-9}{x+3}$ et $g(x)=x-3$, ainsi que $u(x)=\sqrt{(x-1)^2}$ et $v(x)=x-1$.`,
    questions: [
      {
        ask: r`Donne les ensembles de définition $D_f$ et $D_g$.`,
        steps: [r`$f$ : le dénominateur s’annule pour $x=-3$, donc $D_f=\mathbb{R}\setminus\{-3\}$.`, r`$g$ est affine : $D_g=\mathbb{R}$.`],
        check: { options: [r`$D_f=\mathbb{R}\setminus\{-3\}$ et $D_g=\mathbb{R}$`, r`$D_f=\mathbb{R}\setminus\{3\}$ et $D_g=\mathbb{R}$`, r`$D_f=D_g=\mathbb{R}$`, r`$D_f=\mathbb{R}\setminus\{-3\,;3\}$ et $D_g=\mathbb{R}$`], correct: 0 },
      },
      {
        ask: r`Les fonctions $f$ et $g$ sont-elles égales ? Justifie.`,
        steps: [r`Deux fonctions égales ont le même ensemble de définition ET les mêmes images.`, r`Ici $D_f\neq D_g$ ($g$ est définie en $-3$, pas $f$).`, r`Donc $f$ et $g$ ne sont pas égales.`],
        check: { options: ['Non : leurs ensembles de définition sont différents', 'Oui : l’expression se simplifie', 'Oui : elles ont la même courbe', 'Non : elles n’ont jamais la même image'], correct: 0 },
      },
      {
        ask: r`Démontre que $f$ et $g$ sont égales sur $\mathbb{R}\setminus\{-3\}$.`,
        steps: [r`Pour $x\neq-3$ : $x^2-9=(x-3)(x+3)$.`, r`$f(x)=\dfrac{(x-3)(x+3)}{x+3}=x-3=g(x)$.`, r`Même ensemble ($\mathbb{R}\setminus\{-3\}$) et mêmes images : égales sur cet ensemble.`],
        check: { options: [r`$x^2-9=(x-3)(x+3)$, on simplifie par $x+3\neq0$`, r`$x^2-9=(x-3)^2$`, r`$x^2-9=(x-9)(x+1)$`, r`On simplifie par $x$`], correct: 0 },
      },
      {
        ask: r`Sur quel plus grand intervalle les fonctions $u$ et $v$ sont-elles égales ?`,
        steps: [r`Pour tout réel, $\sqrt{a^2}=|a|$ : $u(x)=|x-1|$.`, r`$|x-1|=x-1\iff x-1\ge 0\iff x\ge 1$.`, r`$u$ et $v$ sont égales sur $[1\,;+\infty[$.`],
        check: { options: [r`$[1\,;+\infty[$`, r`$\mathbb{R}$`, r`$]1\,;+\infty[$`, r`$]-\infty\,;1]$`], correct: 0 },
      },
    ],
  },

  [`${N1}_p12_sens_variation_extrema`]: {
    id: `${N1}_p12_sens_variation_extrema_devoir`,
    statement: r`On considère $f(x)=-2(x+1)^2+8$ et $g(x)=3(x-2)^2-5$, définies sur $\mathbb{R}$. Une fonction $h$ est strictement croissante sur $[-3\,;4]$, avec $h(-3)=-6$ et $h(4)=9$.`,
    questions: [
      {
        ask: r`Démontre que $f$ admet un extremum, et précise-le.`,
        steps: [r`Pour tout $x$, $(x+1)^2\ge 0$, donc $-2(x+1)^2\le 0$.`, r`Donc $f(x)\le 8$, et $f(-1)=8$.`, r`$f$ admet un maximum égal à $8$, atteint en $x=-1$.`],
        check: { options: [r`Maximum $8$ en $x=-1$`, r`Minimum $8$ en $x=-1$`, r`Maximum $8$ en $x=1$`, r`Maximum $-2$ en $x=-1$`], correct: 0 },
      },
      {
        ask: r`Démontre que $g$ admet un extremum, et précise-le.`,
        steps: [r`Pour tout $x$, $3(x-2)^2\ge 0$, donc $g(x)\ge -5$.`, r`$g(2)=-5$.`, r`$g$ admet un minimum égal à $-5$, atteint en $x=2$.`],
        check: { options: [r`Minimum $-5$ en $x=2$`, r`Maximum $-5$ en $x=2$`, r`Minimum $-5$ en $x=-2$`, r`Minimum $3$ en $x=2$`], correct: 0 },
      },
      {
        ask: r`Compare $h(-1)$ et $h(2)$.`,
        steps: [r`$-1$ et $2$ sont dans $[-3\,;4]$ et $-1<2$.`, r`$h$ est strictement croissante : elle conserve l’ordre.`, r`Donc $h(-1)<h(2)$.`],
        check: { options: [r`$h(-1)<h(2)$`, r`$h(-1)>h(2)$`, r`$h(-1)=h(2)$`, 'On ne peut pas comparer'], correct: 0 },
      },
      {
        ask: r`Donne un encadrement de $h(x)$ pour $x\in[-3\,;4]$.`,
        steps: [r`Pour $-3\le x\le 4$, $h$ croissante conserve l’ordre : $h(-3)\le h(x)\le h(4)$.`, r`Donc $-6\le h(x)\le 9$.`],
        check: { options: [r`$-6\le h(x)\le 9$`, r`$-3\le h(x)\le 4$`, r`$9\le h(x)\le -6$`, r`$-6\le h(x)\le 4$`], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Leçon 10 : Produit scalaire (2nde C)
  // ---------------------------------------------------------------------------
  [`${PS}_p01`]: {
    id: `${PS}_p01_devoir`,
    statement: r`$\vec u$ et $\vec v$ sont deux vecteurs tels que $\|\vec u\|=5$, $\|\vec v\|=4$ et $(\vec u,\vec v)=\dfrac{\pi}{3}$. $\vec a$ et $\vec b$ sont colinéaires de sens contraires, avec $\|\vec a\|=3$ et $\|\vec b\|=8$. Dans le triangle $ABC$, $AB=6$, $AC=5$ et $\widehat{BAC}=\dfrac{3\pi}{4}$. On rappelle : $\cos\dfrac{\pi}{3}=\dfrac12$ et $\cos\dfrac{3\pi}{4}=-\dfrac{\sqrt2}{2}$.`,
    questions: [
      {
        ask: r`Calcule $\vec u\cdot\vec v$.`,
        steps: [r`$\vec u\cdot\vec v=\|\vec u\|\times\|\vec v\|\times\cos(\vec u,\vec v)$.`, r`$\vec u\cdot\vec v=5\times 4\times\dfrac12=10$.`],
        check: { options: ['$10$', '$20$', r`$10\sqrt3$`, '$5$'], correct: 0 },
      },
      {
        ask: r`Calcule $\vec a\cdot\vec b$.`,
        steps: [r`Sens contraires : l’angle vaut $\pi$ et $\cos\pi=-1$.`, r`$\vec a\cdot\vec b=-\|\vec a\|\times\|\vec b\|=-3\times 8=-24$.`],
        check: { options: ['$-24$', '$24$', '$0$', '$-11$'], correct: 0 },
      },
      {
        ask: r`Calcule $\vec{AB}\cdot\vec{AC}$.`,
        steps: [r`$\vec{AB}\cdot\vec{AC}=AB\times AC\times\cos\widehat{BAC}$.`, r`$\vec{AB}\cdot\vec{AC}=6\times 5\times\left(-\dfrac{\sqrt2}{2}\right)=-15\sqrt2$.`, r`Négatif, comme prévu : l’angle est obtus.`],
        check: { options: [r`$-15\sqrt2$`, r`$15\sqrt2$`, '$-15$', r`$-30\sqrt2$`], correct: 0 },
      },
      {
        ask: r`Peut-on avoir $\vec u\cdot\vec v=21$ avec $\|\vec u\|=5$ et $\|\vec v\|=4$ ? Justifie.`,
        steps: [r`Toujours : $|\vec u\cdot\vec v|\le\|\vec u\|\times\|\vec v\|$, car $-1\le\cos\le 1$.`, r`Ici $\|\vec u\|\times\|\vec v\|=20$ : le produit scalaire reste entre $-20$ et $20$.`, r`$21>20$ : impossible.`],
        check: { options: [r`Non, car $|\vec u\cdot\vec v|\le 20$`, 'Oui, si l’angle est nul', 'Non, car un produit scalaire est toujours négatif', 'Oui, sans condition'], correct: 0 },
      },
    ],
  },

  [`${PS}_p02`]: {
    id: `${PS}_p02_devoir`,
    statement: r`$ABCD$ est un rectangle avec $AB=6$ et $AD=4$ (les sommets dans cet ordre).`,
    questions: [
      {
        ask: r`Calcule $\vec{AC}^{\,2}$.`,
        steps: [r`$\vec{AC}^{\,2}=AC^2$.`, r`Le triangle $ABC$ est rectangle en $B$ : $AC^2=AB^2+BC^2=36+16=52$.`],
        check: { options: ['$52$', '$10$', '$100$', r`$\sqrt{52}$`], correct: 0 },
      },
      {
        ask: r`Calcule $\vec{AB}\cdot\vec{AC}$ par projection orthogonale.`,
        steps: [r`Le projeté orthogonal de $C$ sur $(AB)$ est $B$ (car $(BC)\perp(AB)$).`, r`$\vec{AB}\cdot\vec{AC}=\vec{AB}\cdot\vec{AB}=AB^2=36$.`],
        check: { options: ['$36$', '$52$', '$24$', '$0$'], correct: 0 },
      },
      {
        ask: r`Calcule $\vec{AB}\cdot\vec{AD}$.`,
        steps: [r`Le projeté orthogonal de $D$ sur $(AB)$ est $A$ lui-même.`, r`$\vec{AB}\cdot\vec{AD}=\overline{AB}\times\overline{AA}=6\times 0=0$.`],
        check: { options: ['$0$', '$24$', '$10$', '$-24$'], correct: 0 },
      },
      {
        ask: r`Calcule $\vec{AB}\cdot\vec{CA}$.`,
        steps: [r`$\vec{CA}=-\vec{AC}$.`, r`$\vec{AB}\cdot\vec{CA}=-\vec{AB}\cdot\vec{AC}=-36$.`],
        check: { options: ['$-36$', '$36$', '$-52$', '$0$'], correct: 0 },
      },
    ],
  },

  [`${PS}_p03`]: {
    id: `${PS}_p03_devoir`,
    statement: r`$ABC$ est un triangle et $M$ un point distinct de $B$ tel que $\vec{AM}\cdot\vec{AC}=7$ et $\vec{AB}\cdot\vec{AC}=7$. $EFGH$ est un losange. $P$ est un point tel que $\vec{PE}\cdot\vec{PG}=0$.`,
    questions: [
      {
        ask: r`Calcule $\vec{MB}\cdot\vec{AC}$.`,
        steps: [r`Chasles : $\vec{MB}=\vec{MA}+\vec{AB}$.`, r`$\vec{MB}\cdot\vec{AC}=\vec{MA}\cdot\vec{AC}+\vec{AB}\cdot\vec{AC}=-\vec{AM}\cdot\vec{AC}+\vec{AB}\cdot\vec{AC}$.`, r`$\vec{MB}\cdot\vec{AC}=-7+7=0$.`],
        check: { options: ['$0$', '$14$', '$7$', '$-14$'], correct: 0 },
      },
      {
        ask: r`Que peux-tu en déduire pour les droites $(MB)$ et $(AC)$ ?`,
        steps: [r`$M\neq B$ et $A\neq C$, et $\vec{MB}\cdot\vec{AC}=0$.`, r`Les vecteurs sont orthogonaux : $(MB)\perp(AC)$.`],
        check: { options: ['Elles sont perpendiculaires', 'Elles sont parallèles', 'Elles sont confondues', 'On ne peut rien dire'], correct: 0 },
      },
      {
        ask: r`Calcule $\vec{EG}\cdot\vec{FH}$.`,
        steps: [r`$[EG]$ et $[FH]$ sont les diagonales du losange $EFGH$.`, r`Les diagonales d’un losange sont perpendiculaires.`, r`Donc $\vec{EG}\cdot\vec{FH}=0$.`],
        check: { options: ['$0$', r`$EG\times FH$`, r`$-EG\times FH$`, '$1$'], correct: 0 },
      },
      {
        ask: r`Sur quel ensemble se trouve le point $P$ ?`,
        steps: [r`$\vec{PE}\cdot\vec{PG}=0$ avec $E\neq G$ : l’angle $\widehat{EPG}$ est droit (ou $P=E$, ou $P=G$).`, r`$P$ appartient au cercle de diamètre $[EG]$.`],
        check: { options: [r`Le cercle de diamètre $[EG]$`, r`La médiatrice de $[EG]$`, r`La droite $(EG)$`, r`Le cercle de centre $E$ passant par $G$`], correct: 0 },
      },
    ],
  },

  [`${PS}_p04`]: {
    id: `${PS}_p04_devoir`,
    statement: r`$\vec u$ et $\vec v$ sont deux vecteurs tels que $\|\vec u\|=4$, $\|\vec v\|=3$ et $\vec u\cdot\vec v=-2$.`,
    questions: [
      {
        ask: r`Calcule $(-2\vec u)\cdot(3\vec v)$.`,
        steps: [r`$(k\vec u)\cdot(k'\vec v)=kk'(\vec u\cdot\vec v)$.`, r`$(-2\vec u)\cdot(3\vec v)=-6\times(-2)=12$.`],
        check: { options: ['$12$', '$-12$', '$6$', '$-6$'], correct: 0 },
      },
      {
        ask: r`Calcule $\|\vec u+\vec v\|^2$.`,
        steps: [r`$\|\vec u+\vec v\|^2=\vec u^{\,2}+2\,\vec u\cdot\vec v+\vec v^{\,2}$.`, r`$=16+2\times(-2)+9=21$.`],
        check: { options: ['$21$', '$25$', '$29$', '$17$'], correct: 0 },
      },
      {
        ask: r`Calcule $(\vec u-\vec v)\cdot(\vec u+\vec v)$.`,
        steps: [r`$(\vec u-\vec v)\cdot(\vec u+\vec v)=\vec u^{\,2}-\vec v^{\,2}$.`, r`$=16-9=7$.`],
        check: { options: ['$7$', '$25$', '$-7$', '$1$'], correct: 0 },
      },
      {
        ask: r`Calcule $(3\vec u+\vec v)\cdot(\vec u-2\vec v)$.`,
        steps: [
          r`On développe : $3\vec u^{\,2}-6\,\vec u\cdot\vec v+\vec v\cdot\vec u-2\vec v^{\,2}$.`,
          r`$=3\times 16-6\times(-2)+(-2)-2\times 9$.`,
          r`$=48+12-2-18=40$.`,
        ],
        check: { options: ['$40$', '$56$', '$28$', '$36$'], correct: 0 },
      },
    ],
  },

  [`${PS}_p05`]: {
    id: `${PS}_p05_devoir`,
    statement: r`Dans le triangle $ABC$ : $AB=7$, $AC=5$ et $BC=6$ ; $A'$ est le milieu de $[BC]$. Dans le triangle $DEF$ : $DE=4$, $DF=6$ et $\widehat{EDF}=\dfrac{2\pi}{3}$, avec $\cos\dfrac{2\pi}{3}=-\dfrac12$.`,
    questions: [
      {
        ask: r`Calcule $\vec{AB}\cdot\vec{AC}$.`,
        steps: [r`$\vec{AB}\cdot\vec{AC}=\dfrac12\left(AB^2+AC^2-BC^2\right)$.`, r`$=\dfrac12(49+25-36)=\dfrac{38}{2}=19$.`],
        check: { options: ['$19$', '$38$', '$12$', '$-19$'], correct: 0 },
      },
      {
        ask: r`Déduis-en $\cos\widehat{BAC}$.`,
        steps: [r`$\vec{AB}\cdot\vec{AC}=AB\times AC\times\cos\widehat{BAC}$.`, r`$\cos\widehat{BAC}=\dfrac{19}{7\times 5}=\dfrac{19}{35}$.`],
        check: { options: [r`$\dfrac{19}{35}$`, r`$\dfrac{35}{19}$`, r`$\dfrac{19}{38}$`, r`$\dfrac12$`], correct: 0 },
      },
      {
        ask: r`Calcule la longueur $EF$.`,
        steps: [r`Al-Kashi : $EF^2=DE^2+DF^2-2\times DE\times DF\times\cos\widehat{EDF}$.`, r`$EF^2=16+36-2\times 4\times 6\times\left(-\dfrac12\right)=52+24=76$.`, r`$EF=\sqrt{76}=2\sqrt{19}$ (environ $8{,}7$).`],
        check: { options: [r`$2\sqrt{19}$`, r`$2\sqrt7$`, r`$\sqrt{52}$`, '$76$'], correct: 0 },
      },
      {
        ask: r`Calcule la longueur de la médiane $AA'$.`,
        steps: [r`Théorème de la médiane : $AB^2+AC^2=2AA'^2+\dfrac{BC^2}{2}$.`, r`$74=2AA'^2+18$, donc $AA'^2=28$.`, r`$AA'=\sqrt{28}=2\sqrt7$.`],
        check: { options: [r`$2\sqrt7$`, '$28$', r`$\sqrt{37}$`, r`$\sqrt{56}$`], correct: 0 },
      },
    ],
  },

  [`${PS}_p06`]: {
    id: `${PS}_p06_devoir`,
    statement: r`Le plan est muni d’une base orthonormée. On donne $A(2\,;1)$, $B(5\,;3)$, $C(1\,;5)$, $\vec u(4\,;-1)$ et $\vec v(2\,;8)$.`,
    questions: [
      {
        ask: r`Calcule $\vec u\cdot\vec v$. Que peux-tu en conclure ?`,
        steps: [r`$\vec u\cdot\vec v=xx'+yy'=4\times 2+(-1)\times 8=8-8=0$.`, r`Les vecteurs $\vec u$ et $\vec v$ sont orthogonaux.`],
        check: { options: ['$0$ : orthogonaux', '$0$ : colinéaires', '$16$ : orthogonaux', '$-8$ : ni l’un ni l’autre'], correct: 0 },
      },
      {
        ask: r`Calcule $\vec{AB}\cdot\vec{AC}$.`,
        steps: [r`$\vec{AB}(3\,;2)$ et $\vec{AC}(-1\,;4)$.`, r`$\vec{AB}\cdot\vec{AC}=3\times(-1)+2\times 4=-3+8=5$.`],
        check: { options: ['$5$', '$11$', '$-5$', '$13$'], correct: 0 },
      },
      {
        ask: r`Déduis-en une valeur approchée de l’angle $\widehat{BAC}$ au degré près.`,
        steps: [r`$AB=\sqrt{9+4}=\sqrt{13}$ et $AC=\sqrt{1+16}=\sqrt{17}$.`, r`$\cos\widehat{BAC}=\dfrac{5}{\sqrt{13}\times\sqrt{17}}=\dfrac{5}{\sqrt{221}}\approx 0{,}336$.`, r`À la calculatrice : $\widehat{BAC}\approx 70°$.`],
        check: { options: ['$70°$', '$20°$', '$110°$', '$34°$'], correct: 0 },
      },
      {
        ask: r`Détermine le réel $m$ pour que le vecteur $\vec w(m\,;3)$ soit orthogonal à $\vec u$.`,
        steps: [r`$\vec w\perp\vec u\iff\vec w\cdot\vec u=0$.`, r`$4m+3\times(-1)=0\iff 4m=3\iff m=\dfrac34$.`],
        check: { options: [r`$\dfrac34$`, r`$-\dfrac34$`, r`$\dfrac43$`, '$12$'], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Numérique, leçon 2 : Polynômes et fractions rationnelles (2nde C)
  // ---------------------------------------------------------------------------
  [`${N2}_p1`]: {
    id: `${N2}_p1_devoir`,
    statement: r`On considère les trinômes $P(x)=2x^2-12x+10$ et $Q(x)=x^2+4x+7$.`,
    questions: [
      {
        ask: r`Écris $P(x)$ sous forme canonique.`,
        steps: [r`On factorise par $a=2$ : $P(x)=2(x^2-6x)+10$.`, r`$x^2-6x=(x-3)^2-9$.`, r`$P(x)=2\left[(x-3)^2-9\right]+10=2(x-3)^2-18+10=2(x-3)^2-8$.`],
        check: { options: [r`$2(x-3)^2-8$`, r`$2(x-3)^2+10$`, r`$(x-6)^2-26$`, r`$2(x+3)^2-8$`], correct: 0 },
      },
      {
        ask: r`Factorise $P(x)$.`,
        steps: [r`$\Delta=b^2-4ac=144-80=64>0$ : deux racines.`, r`$x_1=\dfrac{12-8}{4}=1$ et $x_2=\dfrac{12+8}{4}=5$.`, r`$P(x)=a(x-x_1)(x-x_2)=2(x-1)(x-5)$.`],
        check: { options: [r`$2(x-1)(x-5)$`, r`$(x-1)(x-5)$`, r`$2(x+1)(x+5)$`, r`$(2x-1)(x-5)$`], correct: 0 },
      },
      {
        ask: r`$Q(x)$ a-t-il des racines ? Quel est son signe ?`,
        steps: [r`$\Delta=16-28=-12<0$ : aucune racine réelle.`, r`Le trinôme garde le signe de $a=1>0$ : $Q(x)>0$ pour tout réel $x$.`],
        check: { options: [r`Aucune racine, $Q(x)>0$ pour tout $x$`, 'Deux racines distinctes', r`Une racine double $-2$`, r`Aucune racine, $Q(x)<0$ pour tout $x$`], correct: 0 },
      },
      {
        ask: r`Quel est l’extremum de $P$ sur $\mathbb{R}$ ?`,
        steps: [r`$P(x)=2(x-3)^2-8$ avec $2(x-3)^2\ge 0$.`, r`Donc $P(x)\ge -8$, avec égalité pour $x=3$.`, r`$P$ admet un minimum égal à $-8$ en $x=3$ ($a>0$ : parabole tournée vers le haut).`],
        check: { options: [r`Minimum $-8$ en $x=3$`, r`Maximum $-8$ en $x=3$`, r`Minimum $10$ en $x=0$`, r`Minimum $-8$ en $x=-3$`], correct: 0 },
      },
    ],
  },

  [`${N2}_p2`]: {
    id: `${N2}_p2_devoir`,
    statement: r`On considère $P(x)=x^3-2x^2-5x+6$, $F(x)=\dfrac{x^2-16}{3x+12}$ et $G(x)=\dfrac{2x-6}{x+1}$.`,
    questions: [
      {
        ask: r`Vérifie que $3$ est une racine de $P$.`,
        steps: [r`$P(3)=27-2\times 9-5\times 3+6=27-18-15+6$.`, r`$P(3)=0$ : $3$ est racine, donc $P(x)$ est factorisable par $(x-3)$.`],
        check: { options: [r`$P(3)=0$`, r`$P(3)=6$`, r`$P(3)=-12$`, r`$P(3)=3$`], correct: 0 },
      },
      {
        ask: r`Factorise complètement $P(x)$.`,
        steps: [
          r`On cherche $P(x)=(x-3)(x^2+bx+c)$. En développant : $x^3+(b-3)x^2+(c-3b)x-3c$.`,
          r`Identification : $b-3=-2$ donc $b=1$ ; $-3c=6$ donc $c=-2$ (et $c-3b=-5$ : correct).`,
          r`$x^2+x-2=(x-1)(x+2)$. Donc $P(x)=(x-3)(x-1)(x+2)$.`,
        ],
        check: { options: [r`$(x-3)(x-1)(x+2)$`, r`$(x-3)(x+1)(x-2)$`, r`$(x+3)(x-1)(x+2)$`, r`$(x-3)(x^2+x+2)$`], correct: 0 },
      },
      {
        ask: r`Donne l’ensemble de définition de $F$, puis simplifie $F(x)$.`,
        steps: [r`$3x+12=0\iff x=-4$ : $D_F=\mathbb{R}\setminus\{-4\}$.`, r`Pour $x\neq-4$ : $F(x)=\dfrac{(x-4)(x+4)}{3(x+4)}=\dfrac{x-4}{3}$.`],
        check: { options: [r`$\dfrac{x-4}{3}$ sur $\mathbb{R}\setminus\{-4\}$`, r`$\dfrac{x+4}{3}$ sur $\mathbb{R}\setminus\{-4\}$`, r`$x-4$ sur $\mathbb{R}$`, r`$\dfrac{x-4}{3x}$ sur $\mathbb{R}\setminus\{0\}$`], correct: 0 },
      },
      {
        ask: r`Résous l’inéquation $G(x)>0$.`,
        steps: [
          r`$2x-6$ s’annule en $3$ ; $x+1$ s’annule en $-1$ (valeur interdite, double barre).`,
          r`Tableau de signes : $G(x)>0$ quand les deux facteurs ont le même signe, soit $x<-1$ ou $x>3$.`,
          r`$S=\,]-\infty\,;-1[\,\cup\,]3\,;+\infty[$.`,
        ],
        check: { options: [r`$]-\infty\,;-1[\,\cup\,]3\,;+\infty[$`, r`$]-1\,;3[$`, r`$]-\infty\,;-1]\cup[3\,;+\infty[$`, r`$]3\,;+\infty[$`], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Leçon 11 : Équations et inéquations dans ℝ (2nde C)
  // ---------------------------------------------------------------------------
  [`${EQ}_p01`]: {
    id: `${EQ}_p01_devoir`,
    statement: r`On considère les équations $(E)$ : « $x\in\mathbb R$, $x^2+2=3x$ », $(F)$ : « $x\in\mathbb R$, $\dfrac{2}{x-3}=x$ » et $(G)$ : « $x\in\mathbb R_-$, $x^2=16$ ».`,
    questions: [
      {
        ask: r`Le nombre $2$ est-il solution de $(E)$ ? Justifie.`,
        steps: [r`On remplace $x$ par $2$ dans chaque membre.`, r`Membre de gauche : $2^2+2=6$. Membre de droite : $3\times 2=6$.`, r`Les deux membres sont égaux : $2$ est solution de $(E)$.`],
        check: { options: ['Oui : les deux membres valent $6$', 'Non : on trouve $6$ et $5$', 'Non : $2$ annule un membre', 'Oui : les deux membres valent $0$'], correct: 0 },
      },
      {
        ask: r`Écris une équation équivalente à $(E)$ de la forme « … $=0$ », puis résous $(E)$.`,
        steps: [r`$(E)\iff x^2-3x+2=0$.`, r`$x^2-3x+2=(x-1)(x-2)$ (on vérifie en développant : $x^2-2x-x+2$).`, r`Produit nul : $x=1$ ou $x=2$. $S_{\mathbb R}=\{1\,;2\}$.`],
        check: { options: [r`$S_{\mathbb R}=\{1\,;2\}$`, r`$S_{\mathbb R}=\{2\}$`, r`$S_{\mathbb R}=\{-1\,;-2\}$`, r`$S_{\mathbb R}=\{1\,;3\}$`], correct: 0 },
      },
      {
        ask: r`Donne l’ensemble de validité de $(F)$.`,
        steps: [r`Le membre de gauche existe seulement si son dénominateur n’est pas nul : $x-3\neq 0$.`, r`Le membre de droite existe toujours. Ensemble de validité : $\mathbb R\setminus\{3\}$.`],
        check: { options: [r`$\mathbb R\setminus\{3\}$`, r`$\mathbb R\setminus\{0\}$`, r`$\mathbb R\setminus\{-3\}$`, r`$\mathbb R$`], correct: 0 },
      },
      {
        ask: r`Résous $(G)$ dans son référentiel.`,
        steps: [r`Dans $\mathbb R$, $x^2=16$ a pour solutions $-4$ et $4$.`, r`Le référentiel est $\mathbb R_-$ : on ne garde que les nombres négatifs ou nuls.`, r`$S_{\mathbb R_-}=\{-4\}$.`],
        check: { options: [r`$\{-4\}$`, r`$\{-4\,;4\}$`, r`$\{4\}$`, r`$\varnothing$`], correct: 0 },
      },
    ],
  },

  [`${EQ}_p02`]: {
    id: `${EQ}_p02_devoir`,
    statement: r`Résous dans $\mathbb R$ les équations suivantes : $(E_1)$ : $x^2+4x=6x+8$ ; $(E_2)$ : $(3x-6)(x+4)=0$ ; $(E_3)$ : $(t+3)^2=t^2+21$ ; $(E_4)$ : $x^3-3x^2-x+3=0$.`,
    questions: [
      {
        ask: r`Résous $(E_1)$.`,
        steps: [r`$(E_1)\iff x^2-2x-8=0$.`, r`Forme canonique : $x^2-2x-8=(x-1)^2-9=(x-1-3)(x-1+3)=(x-4)(x+2)$.`, r`Produit nul : $x=4$ ou $x=-2$. $S=\{-2\,;4\}$.`],
        check: { options: [r`$\{-2\,;4\}$`, r`$\{2\,;-4\}$`, r`$\{-2\,;-4\}$`, r`$\{4\}$`], correct: 0 },
      },
      {
        ask: r`Résous $(E_2)$.`,
        steps: [r`Un produit est nul si et seulement si l’un de ses facteurs est nul.`, r`$3x-6=0\iff x=2$ ; $x+4=0\iff x=-4$.`, r`$S=\{-4\,;2\}$.`],
        check: { options: [r`$\{-4\,;2\}$`, r`$\{4\,;-2\}$`, r`$\{-4\,;6\}$`, r`$\{2\}$`], correct: 0 },
      },
      {
        ask: r`Résous $(E_3)$.`,
        steps: [r`On développe : $t^2+6t+9=t^2+21$.`, r`Les $t^2$ s’éliminent : $6t=12$, donc $t=2$.`, r`$S=\{2\}$.`],
        check: { options: [r`$\{2\}$`, r`$\{-2\}$`, r`$\{4\}$`, r`$\{2\,;-2\}$`], correct: 0 },
      },
      {
        ask: r`Factorise le membre de gauche de $(E_4)$ en regroupant les termes, puis résous $(E_4)$.`,
        steps: [r`$x^3-3x^2-x+3=x^2(x-3)-(x-3)=(x-3)(x^2-1)$.`, r`$x^2-1=(x-1)(x+1)$, donc $x^3-3x^2-x+3=(x-3)(x-1)(x+1)$.`, r`$S=\{-1\,;1\,;3\}$.`],
        check: { options: [r`$\{-1\,;1\,;3\}$`, r`$\{3\}$`, r`$\{1\,;3\}$`, r`$\{-3\,;-1\,;1\}$`], correct: 0 },
      },
    ],
  },

  [`${EQ}_p03`]: {
    id: `${EQ}_p03_devoir`,
    statement: r`On considère les équations $(E)$ : $\dfrac{2}{x^2-9}=\dfrac{1}{x-3}$ et $(F)$ : $\dfrac{2}{x}=x+1$.`,
    questions: [
      {
        ask: r`Donne l’ensemble de validité de $(E)$.`,
        steps: [r`Il faut $x^2-9\neq 0$, soit $x\neq-3$ et $x\neq 3$, et $x-3\neq 0$, soit $x\neq 3$.`, r`Ensemble de validité : $\mathbb R\setminus\{-3\,;3\}$.`],
        check: { options: [r`$\mathbb R\setminus\{-3\,;3\}$`, r`$\mathbb R\setminus\{3\}$`, r`$\mathbb R\setminus\{9\}$`, r`$\mathbb R\setminus\{-9\,;9\}$`], correct: 0 },
      },
      {
        ask: r`Sur cet ensemble, écris $(E)$ sous la forme d’une équation sans fraction.`,
        steps: [r`$\dfrac{a}{b}=\dfrac{c}{d}\iff ad=bc$.`, r`$(E)\iff 2(x-3)=1\times(x^2-9)$, soit $2(x-3)=x^2-9$.`],
        check: { options: [r`$2(x-3)=x^2-9$`, r`$2(x^2-9)=x-3$`, r`$2=x^2-9$`, r`$2(x+3)=x-3$`], correct: 0 },
      },
      {
        ask: r`Résous $(E)$.`,
        steps: [
          r`$x^2-9=(x-3)(x+3)$, donc $2(x-3)-(x-3)(x+3)=0\iff(x-3)\left[2-(x+3)\right]=0\iff(x-3)(-1-x)=0$.`,
          r`Les candidats sont $3$ et $-1$. Or $3$ annule un dénominateur : on l’élimine.`,
          r`Vérification pour $-1$ : $\dfrac{2}{-8}=-\dfrac14$ et $\dfrac{1}{-4}=-\dfrac14$. $S=\{-1\}$.`,
        ],
        check: { options: [r`$\{-1\}$`, r`$\{-1\,;3\}$`, r`$\{3\}$`, r`$\varnothing$`], correct: 0 },
      },
      {
        ask: r`Résous $(F)$.`,
        steps: [r`Validité : $x\neq 0$. Sur $\mathbb R\setminus\{0\}$, $(F)\iff 2=x(x+1)\iff x^2+x-2=0$.`, r`$x^2+x-2=(x+2)(x-1)$ : candidats $-2$ et $1$, tous deux différents de $0$.`, r`Vérification : $\dfrac{2}{-2}=-1=-2+1$ et $\dfrac21=2=1+1$. $S=\{-2\,;1\}$.`],
        check: { options: [r`$\{-2\,;1\}$`, r`$\{2\,;-1\}$`, r`$\{1\}$`, r`$\{-2\,;0\,;1\}$`], correct: 0 },
      },
    ],
  },

  [`${EQ}_p04`]: {
    id: `${EQ}_p04_devoir`,
    statement: r`Résous dans $\mathbb R$ : $(E_1)$ : $|2x-1|=|x+4|$ ; $(E_2)$ : $|x+2|=5$ ; $(E_3)$ : $|x-3|=-2$ ; $(E_4)$ : $|x^2-2x|=3$.`,
    questions: [
      {
        ask: r`Résous $(E_1)$.`,
        steps: [r`$|f(x)|=|g(x)|\iff f(x)=g(x)$ ou $f(x)=-g(x)$.`, r`$2x-1=x+4\iff x=5$ ; $2x-1=-x-4\iff 3x=-3\iff x=-1$.`, r`$S=\{-1\,;5\}$.`],
        check: { options: [r`$\{-1\,;5\}$`, r`$\{5\}$`, r`$\{1\,;-5\}$`, r`$\{-1\}$`], correct: 0 },
      },
      {
        ask: r`Résous $(E_2)$.`,
        steps: [r`$5>0$, donc $|x+2|=5\iff x+2=5$ ou $x+2=-5$.`, r`$x=3$ ou $x=-7$. $S=\{-7\,;3\}$.`],
        check: { options: [r`$\{-7\,;3\}$`, r`$\{3\}$`, r`$\{-3\,;7\}$`, r`$\{-7\}$`], correct: 0 },
      },
      {
        ask: r`Résous $(E_3)$.`,
        steps: [r`Une valeur absolue est toujours positive ou nulle.`, r`Elle ne peut pas valoir $-2$ : $S=\varnothing$.`],
        check: { options: [r`$\varnothing$`, r`$\{1\,;5\}$`, r`$\{1\}$`, r`$\{5\}$`], correct: 0 },
      },
      {
        ask: r`Résous $(E_4)$.`,
        steps: [
          r`$(E_4)\iff x^2-2x=3$ ou $x^2-2x=-3$.`,
          r`$x^2-2x-3=(x-3)(x+1)$ : solutions $3$ et $-1$.`,
          r`$x^2-2x+3=(x-1)^2+2>0$ : aucune solution. Donc $S=\{-1\,;3\}$.`,
        ],
        check: { options: [r`$\{-1\,;3\}$`, r`$\{-1\,;1\,;3\}$`, r`$\{1\,;-3\}$`, r`$\varnothing$`], correct: 0 },
      },
    ],
  },

  [`${EQ}_p05`]: {
    id: `${EQ}_p05_devoir`,
    statement: r`Résous dans $\mathbb R$ les inéquations : $(I_1)$ : $3x^2+2x-5\ge 3x^2-4x+7$ ; $(I_2)$ : $-4x+1<9$ ; $(I_3)$ : $x^2<3x+10$ ; $(I_4)$ : $(x-1)(4-x)\ge 0$.`,
    questions: [
      {
        ask: r`Résous $(I_1)$.`,
        steps: [r`Les $3x^2$ s’éliminent : $2x-5\ge-4x+7$.`, r`$6x\ge 12$, donc $x\ge 2$ (on divise par $6>0$ : le sens ne change pas).`, r`$S=[2\,;+\infty[$.`],
        check: { options: [r`$[2\,;+\infty[$`, r`$]2\,;+\infty[$`, r`$]-\infty\,;2]$`, r`$[-2\,;+\infty[$`], correct: 0 },
      },
      {
        ask: r`Résous $(I_2)$.`,
        steps: [r`$-4x<8$.`, r`On divise par $-4<0$ : le sens change, $x>-2$.`, r`$S=]-2\,;+\infty[$.`],
        check: { options: [r`$]-2\,;+\infty[$`, r`$]-\infty\,;-2[$`, r`$]2\,;+\infty[$`, r`$[-2\,;+\infty[$`], correct: 0 },
      },
      {
        ask: r`Résous $(I_3)$.`,
        steps: [r`$(I_3)\iff x^2-3x-10<0$, et $x^2-3x-10=(x-5)(x+2)$.`, r`Le produit est négatif quand les facteurs sont de signes contraires : entre les racines $-2$ et $5$.`, r`Inégalité stricte : racines exclues. $S=]-2\,;5[$.`],
        check: { options: [r`$]-2\,;5[$`, r`$[-2\,;5]$`, r`$]-\infty\,;-2[\,\cup\,]5\,;+\infty[$`, r`$]-5\,;2[$`], correct: 0 },
      },
      {
        ask: r`Résous $(I_4)$.`,
        steps: [r`$x-1$ s’annule en $1$ et est positif après ; $4-x$ s’annule en $4$ et est positif avant.`, r`Le produit est positif entre $1$ et $4$.`, r`Inégalité large : racines incluses. $S=[1\,;4]$.`],
        check: { options: [r`$[1\,;4]$`, r`$]1\,;4[$`, r`$]-\infty\,;1]\cup[4\,;+\infty[$`, r`$[-4\,;-1]$`], correct: 0 },
      },
    ],
  },

  [`${EQ}_p06`]: {
    id: `${EQ}_p06_devoir`,
    statement: r`1) Résous dans $\mathbb R$ : $(I_1)$ : $\dfrac{x-4}{x+3}\le 0$ et $(I_2)$ : $\dfrac{3}{x-1}\ge 2$. 2) Une mère partage une somme $S$ : 20 % à Awa, $\dfrac13$ à Yao, $\dfrac16$ à Ama, et le reste, $450\,000$ F, à Koffi. 3) Un club loue une machine $60\,000$ F pour la journée et chaque affiche coûte $200$ F de papier. Pour $n$ affiches, le prix de revient d’une affiche est $\dfrac{60\,000+200n}{n}$ F.`,
    questions: [
      {
        ask: r`Résous $(I_1)$.`,
        steps: [r`$x-4$ s’annule en $4$ ; $x+3$ s’annule en $-3$ (valeur interdite).`, r`Le quotient est négatif quand numérateur et dénominateur sont de signes contraires : entre $-3$ et $4$.`, r`$4$ est inclus (inégalité large), $-3$ jamais. $S=]-3\,;4]$.`],
        check: { options: [r`$]-3\,;4]$`, r`$[-3\,;4]$`, r`$]-3\,;4[$`, r`$]-\infty\,;-3[\,\cup\,[4\,;+\infty[$`], correct: 0 },
      },
      {
        ask: r`Résous $(I_2)$.`,
        steps: [
          r`On ne multiplie pas par $x-1$ (signe inconnu). On écrit $\dfrac{3}{x-1}-2\ge 0\iff\dfrac{3-2(x-1)}{x-1}\ge 0\iff\dfrac{5-2x}{x-1}\ge 0$.`,
          r`$5-2x$ s’annule en $\dfrac52$ (positif avant) ; $x-1$ s’annule en $1$ (valeur interdite, positif après).`,
          r`Même signe entre $1$ et $\dfrac52$ : $S=\left]1\,;\dfrac52\right]$.`,
        ],
        check: { options: [r`$\left]1\,;\dfrac52\right]$`, r`$\left]-\infty\,;\dfrac52\right]$`, r`$\left[1\,;\dfrac52\right]$`, r`$\left]\dfrac52\,;+\infty\right[$`], correct: 0 },
      },
      {
        ask: r`Calcule la somme $S$ partagée par la mère.`,
        steps: [r`Les trois premières parts : $0{,}2+\dfrac13+\dfrac16=0{,}2+0{,}5=0{,}7$ de la somme.`, r`Koffi reçoit donc $0{,}3\,S=450\,000$.`, r`$S=\dfrac{450\,000}{0{,}3}=1\,500\,000$ F.`],
        check: { options: [r`$1\,500\,000$ F`, r`$1\,350\,000$ F`, r`$642\,857$ F`, r`$900\,000$ F`], correct: 0 },
      },
      {
        ask: r`Combien d’affiches faut-il imprimer au minimum pour que le prix de revient d’une affiche soit inférieur à $500$ F ?`,
        steps: [r`$n>0$, donc $\dfrac{60\,000+200n}{n}<500\iff 60\,000+200n<500n$.`, r`$300n>60\,000\iff n>200$.`, r`$n$ est un entier : il faut au moins $201$ affiches.`],
        check: { options: ['$201$', '$200$', '$120$', '$300$'], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Leçon 12 : Homothétie (2nde C)
  // ---------------------------------------------------------------------------
  [`${HO}_p01`]: {
    id: `${HO}_p01_devoir`,
    statement: r`$A$, $B$, $C$ sont trois points d’une droite tels que $\overrightarrow{AC}=3\overrightarrow{AB}$. $E$, $F$, $G$ sont trois points tels que $2\overrightarrow{EG}+5\overrightarrow{FE}=\vec 0$. $O$ et $M$ sont deux points tels que $OM=2$ cm.`,
    questions: [
      {
        ask: r`Quelle homothétie de centre $A$ transforme $B$ en $C$ ?`,
        steps: [r`$h(A;k)(B)=C$ signifie $\overrightarrow{AC}=k\overrightarrow{AB}$.`, r`Ici $\overrightarrow{AC}=3\overrightarrow{AB}$ : c’est $h(A;3)$.`],
        check: { options: [r`$h(A;3)$`, r`$h\left(A;\frac13\right)$`, r`$h(B;3)$`, r`$h(A;-3)$`], correct: 0 },
      },
      {
        ask: r`Quelle est l’image de $C$ par $h\left(A;\frac13\right)$ ?`,
        steps: [r`On cherche $C'$ tel que $\overrightarrow{AC'}=\dfrac13\overrightarrow{AC}$.`, r`$\dfrac13\overrightarrow{AC}=\dfrac13\times 3\overrightarrow{AB}=\overrightarrow{AB}$, donc $C'=B$.`],
        check: { options: [r`$B$`, r`$C$`, r`$A$`, r`Le milieu de $[AC]$`], correct: 0 },
      },
      {
        ask: r`Quel est le rapport de l’homothétie de centre $E$ qui transforme $F$ en $G$ ?`,
        steps: [r`On cherche $k$ tel que $\overrightarrow{EG}=k\overrightarrow{EF}$.`, r`$2\overrightarrow{EG}=-5\overrightarrow{FE}=5\overrightarrow{EF}$, donc $\overrightarrow{EG}=\dfrac52\overrightarrow{EF}$.`, r`Le rapport vaut $\dfrac52$.`],
        check: { options: [r`$\dfrac52$`, r`$-\dfrac52$`, r`$\dfrac25$`, r`$-\dfrac25$`], correct: 0 },
      },
      {
        ask: r`$M'$ est l’image de $M$ par $h(O;-3)$. Calcule $OM'$ et précise où se trouve $M'$.`,
        steps: [r`$\overrightarrow{OM'}=-3\overrightarrow{OM}$ : $M'$ est sur la droite $(OM)$, de l’autre côté de $O$ par rapport à $M$.`, r`$OM'=|-3|\times OM=3\times 2=6$ cm.`],
        check: { options: [r`$6$ cm, de l’autre côté de $O$`, r`$6$ cm, du même côté que $M$`, r`$-6$ cm`, r`$\dfrac23$ cm, de l’autre côté de $O$`], correct: 0 },
      },
    ],
  },

  [`${HO}_p02`]: {
    id: `${HO}_p02_devoir`,
    statement: r`$h$ est l’homothétie de centre $O$ et de rapport $-2$ ; $A$ est un point tel que $OA=3$ cm et $A'=h(A)$. $ABCD$ est un trapèze tel que $\overrightarrow{DC}=\dfrac32\overrightarrow{AB}$ ; $h'$ est l’homothétie qui transforme $A$ en $D$ et $B$ en $C$. $I$, $J$, $K$ sont trois points alignés, $K$ sur la demi-droite $[IJ)$, avec $IJ=2$ et $IK=5$.`,
    questions: [
      {
        ask: r`Où se trouve le point $A'$ ?`,
        steps: [r`$\overrightarrow{OA'}=-2\overrightarrow{OA}$ : $O$, $A$, $A'$ sont alignés et les vecteurs sont de sens contraires.`, r`$A'$ est sur $(OA)$, de l’autre côté de $O$, avec $OA'=2\times 3=6$ cm.`],
        check: { options: [r`Sur $(OA)$, de l’autre côté de $O$, à $6$ cm de $O$`, r`Sur $[OA)$, à $6$ cm de $O$`, r`Sur $(OA)$, à $1{,}5$ cm de $O$`, r`Hors de la droite $(OA)$`], correct: 0 },
      },
      {
        ask: r`Quels sont les points invariants de $h$ ?`,
        steps: [r`Le rapport $-2$ est différent de $1$.`, r`Une homothétie de rapport $k\neq 1$ n’a qu’un seul point invariant : son centre $O$.`],
        check: { options: [r`Seulement $O$`, 'Tous les points', 'Aucun point', r`Les points de la droite $(OA)$`], correct: 0 },
      },
      {
        ask: r`Comment trouve-t-on le centre de $h'$ ?`,
        steps: [r`Le centre est aligné avec chaque point et son image : il est sur $(AD)$ et sur $(BC)$.`, r`C’est le point d’intersection des droites $(AD)$ et $(BC)$ (elles se coupent, car $\overrightarrow{DC}\neq\overrightarrow{AB}$).`],
        check: { options: [r`À l’intersection de $(AD)$ et $(BC)$`, r`À l’intersection des diagonales $(AC)$ et $(BD)$`, r`Au milieu de $[AB]$`, r`Sur la droite $(AB)$`], correct: 0 },
      },
      {
        ask: r`Quel est le rapport de l’homothétie de centre $I$ qui transforme $J$ en $K$ ?`,
        steps: [r`$K$ est sur $[IJ)$ : $\overrightarrow{IK}$ et $\overrightarrow{IJ}$ sont de même sens, donc $k>0$.`, r`$k=\dfrac{IK}{IJ}=\dfrac52$.`],
        check: { options: [r`$\dfrac52$`, r`$-\dfrac52$`, r`$\dfrac25$`, '$3$'], correct: 0 },
      },
    ],
  },

  [`${HO}_p03`]: {
    id: `${HO}_p03_devoir`,
    statement: r`$h$ est une homothétie de rapport $-3$ ; $h(P)=P'$ et $h(Q)=Q'$, avec $PQ=2{,}5$ cm. Une homothétie $h_1$ de rapport $\dfrac32$ transforme le triangle $RST$ en $R'S'T'$, avec $RS=4$, $RT=5$ et $ST=6$ (en cm). Une figure $\mathcal F$ a une aire de $10$ cm².`,
    questions: [
      {
        ask: r`Quelle égalité de vecteurs relie $\overrightarrow{P'Q'}$ et $\overrightarrow{PQ}$ ?`,
        steps: [r`Propriété fondamentale : $\overrightarrow{M'N'}=k\overrightarrow{MN}$.`, r`Ici $\overrightarrow{P'Q'}=-3\overrightarrow{PQ}$.`],
        check: { options: [r`$\overrightarrow{P'Q'}=-3\overrightarrow{PQ}$`, r`$\overrightarrow{P'Q'}=3\overrightarrow{PQ}$`, r`$\overrightarrow{PQ}=-3\overrightarrow{P'Q'}$`, r`$\overrightarrow{P'Q'}=-\dfrac13\overrightarrow{PQ}$`], correct: 0 },
      },
      {
        ask: r`Calcule $P'Q'$.`,
        steps: [r`Une longueur est multipliée par $|k|$.`, r`$P'Q'=|-3|\times 2{,}5=7{,}5$ cm.`],
        check: { options: [r`$7{,}5$ cm`, r`$-7{,}5$ cm`, r`$5{,}5$ cm`, r`$22{,}5$ cm`], correct: 0 },
      },
      {
        ask: r`Calcule le périmètre du triangle $R'S'T'$.`,
        steps: [r`Chaque côté est multiplié par $\dfrac32$ : $R'S'=6$, $R'T'=7{,}5$, $S'T'=9$.`, r`Périmètre : $6+7{,}5+9=22{,}5$ cm (c’est aussi $\dfrac32\times 15$).`],
        check: { options: [r`$22{,}5$ cm`, r`$15$ cm`, r`$33{,}75$ cm`, r`$16{,}5$ cm`], correct: 0 },
      },
      {
        ask: r`Calcule l’aire de l’image de $\mathcal F$ par $h$.`,
        steps: [r`Une homothétie de rapport $k$ multiplie les aires par $k^2$.`, r`$(-3)^2=9$, donc l’aire image vaut $9\times 10=90$ cm².`],
        check: { options: [r`$90$ cm²`, r`$30$ cm²`, r`$-30$ cm²`, r`$-90$ cm²`], correct: 0 },
      },
    ],
  },

  [`${HO}_p04`]: {
    id: `${HO}_p04_devoir`,
    statement: r`$h$ est l’homothétie de centre $I$ et de rapport $-\dfrac23$. $(D)$ est une droite qui ne passe pas par $I$, et $A$ un point de $(D)$ ; $(\Delta)$ est une droite qui passe par $I$. $(C)$ est le cercle de centre $O$ et de rayon $6$ cm. $[EF]$ est un segment de longueur $9$ cm.`,
    questions: [
      {
        ask: r`Comment construit-on l’image de $(D)$ ?`,
        steps: [r`L’image d’une droite par une homothétie est une droite parallèle.`, r`On construit $A'=h(A)$, puis la parallèle à $(D)$ passant par $A'$.`],
        check: { options: [r`La parallèle à $(D)$ passant par $h(A)$`, r`La perpendiculaire à $(D)$ passant par $h(A)$`, r`La droite $(D)$ elle-même`, r`La droite $(IA)$`], correct: 0 },
      },
      {
        ask: r`Quelle est l’image de $(\Delta)$ ?`,
        steps: [r`$I\in(\Delta)$ : pour tout $M$ de $(\Delta)$, $\overrightarrow{IM'}=-\dfrac23\overrightarrow{IM}$, donc $M'\in(\Delta)$.`, r`$(\Delta)$ est globalement invariante : son image est $(\Delta)$.`],
        check: { options: [r`$(\Delta)$ elle-même`, r`Une parallèle distincte de $(\Delta)$`, r`La perpendiculaire à $(\Delta)$ en $I$`, r`Le point $I$`], correct: 0 },
      },
      {
        ask: r`Décris l’image du cercle $(C)$.`,
        steps: [r`Son centre est l’image du centre : $O'=h(O)$.`, r`Son rayon vaut $\left|-\dfrac23\right|\times 6=4$ cm.`],
        check: { options: [r`Le cercle de centre $h(O)$ et de rayon $4$ cm`, r`Le cercle de centre $O$ et de rayon $4$ cm`, r`Le cercle de centre $h(O)$ et de rayon $9$ cm`, r`Le cercle de centre $I$ et de rayon $4$ cm`], correct: 0 },
      },
      {
        ask: r`Quelle est la longueur de l’image du segment $[EF]$ ?`,
        steps: [r`L’image de $[EF]$ est le segment $[E'F']$, avec $E'=h(E)$ et $F'=h(F)$.`, r`$E'F'=\dfrac23\times 9=6$ cm.`],
        check: { options: [r`$6$ cm`, r`$-6$ cm`, r`$13{,}5$ cm`, r`$4$ cm`], correct: 0 },
      },
    ],
  },

  [`${HO}_p05`]: {
    id: `${HO}_p05_devoir`,
    statement: r`$ABC$ est un triangle avec $BC=12$ cm. $E$ et $F$ sont les points tels que $\overrightarrow{AE}=\dfrac14\overrightarrow{AB}$ et $\overrightarrow{AF}=\dfrac14\overrightarrow{AC}$. $K$ est le milieu de $[BC]$ et $L$ le milieu de $[EF]$. On note $h=h\left(A;\frac14\right)$. Par ailleurs, $PQRS$ est un parallélogramme de centre $M$.`,
    questions: [
      {
        ask: r`Quelles sont les images de $B$ et de $C$ par $h$ ?`,
        steps: [r`$\overrightarrow{AE}=\dfrac14\overrightarrow{AB}$, donc $h(B)=E$.`, r`$\overrightarrow{AF}=\dfrac14\overrightarrow{AC}$, donc $h(C)=F$.`],
        check: { options: [r`$h(B)=E$ et $h(C)=F$`, r`$h(B)=F$ et $h(C)=E$`, r`$h(E)=B$ et $h(F)=C$`, r`$h(B)=K$ et $h(C)=L$`], correct: 0 },
      },
      {
        ask: r`Quelle est l’image de $K$ par $h$ ?`,
        steps: [r`Une homothétie conserve le milieu.`, r`$K$ est le milieu de $[BC]$, donc $h(K)$ est le milieu de $[h(B)h(C)]=[EF]$, soit $L$.`],
        check: { options: [r`$L$`, r`$K$`, r`$E$`, r`Le milieu de $[AK]$`], correct: 0 },
      },
      {
        ask: r`Que peux-tu dire des droites $(EF)$ et $(BC)$ ? Calcule $EF$.`,
        steps: [r`L’image de $(BC)$ est $(EF)$ : elles sont parallèles.`, r`$EF=\dfrac14\times BC=\dfrac14\times 12=3$ cm.`],
        check: { options: [r`Parallèles, $EF=3$ cm`, r`Perpendiculaires, $EF=3$ cm`, r`Parallèles, $EF=48$ cm`, r`Sécantes, $EF=4$ cm`], correct: 0 },
      },
      {
        ask: r`Quelle est l’image de $M$ par $h(P;2)$ ?`,
        steps: [r`Les diagonales d’un parallélogramme se coupent en leur milieu : $M$ est le milieu de $[PR]$.`, r`Donc $\overrightarrow{PR}=2\overrightarrow{PM}$ : l’image de $M$ est $R$.`],
        check: { options: [r`$R$`, r`$Q$`, r`$S$`, r`$P$`], correct: 0 },
      },
    ],
  },

  [`${HO}_p06`]: {
    id: `${HO}_p06_devoir`,
    statement: r`$ABC$ est un triangle, $A'$ le milieu de $[BC]$ et $G$ son centre de gravité, donc $\overrightarrow{AG}=\dfrac23\overrightarrow{AA'}$. $M$ et $N$ sont deux points distincts. Un logo de $6$ cm de haut doit être reproduit, par une homothétie, dans un cadre de $15$ cm de haut ; l’un de ses côtés mesure $4$ cm.`,
    questions: [
      {
        ask: r`Quelle est l’homothétie de centre $G$ qui transforme $A$ en $A'$ ?`,
        steps: [r`$G$ est aux deux tiers de $[AA']$ en partant de $A$ : $\overrightarrow{GA}=-\dfrac23\overrightarrow{AA'}$ et $\overrightarrow{GA'}=\dfrac13\overrightarrow{AA'}$.`, r`Donc $\overrightarrow{GA'}=-\dfrac12\overrightarrow{GA}$ : c’est $h\left(G;-\frac12\right)$.`],
        check: { options: [r`$h\left(G;-\frac12\right)$`, r`$h\left(G;\frac12\right)$`, r`$h(G;-2)$`, r`$h\left(G;\frac23\right)$`], correct: 0 },
      },
      {
        ask: r`Existe-t-il une homothétie de rapport $1$ qui transforme $M$ en $N$ ?`,
        steps: [r`L’homothétie de rapport $1$ est l’identité : chaque point reste à sa place.`, r`Comme $N\neq M$, c’est impossible. (Une transformation qui envoie $M$ sur $N$ sans rien tourner ni agrandir est une translation.)`],
        check: { options: [r`Non, car le rapport $1$ donne l’identité`, r`Oui, son centre est le milieu de $[MN]$`, r`Oui, son centre est $M$`, r`Oui, son centre est $N$`], correct: 0 },
      },
      {
        ask: r`Quel est le plus grand rapport possible pour la reproduction du logo ?`,
        steps: [r`La hauteur image vaut $k\times 6$ et doit rester au plus égale à $15$.`, r`$k\le\dfrac{15}{6}=\dfrac52$ : le plus grand rapport est $\dfrac52$.`],
        check: { options: [r`$\dfrac52$`, r`$\dfrac25$`, '$9$', '$2$'], correct: 0 },
      },
      {
        ask: r`Avec ce rapport, combien mesure l’image du côté de $4$ cm ?`,
        steps: [r`Les longueurs sont multipliées par le rapport.`, r`$\dfrac52\times 4=10$ cm.`],
        check: { options: [r`$10$ cm`, r`$1{,}6$ cm`, r`$25$ cm`, r`$6{,}5$ cm`], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Numérique, leçon 4 : Statistique (2nde C)
  // ---------------------------------------------------------------------------
  [`${N4}_p1`]: {
    id: `${N4}_p1_devoir`,
    statement: r`On a relevé la durée du trajet (en minutes) de $40$ élèves : $6$ élèves dans la classe $[0\,;10[$, $10$ dans $[10\,;20[$, $14$ dans $[20\,;30[$, $8$ dans $[30\,;40[$ et $2$ dans $[40\,;50[$.`,
    questions: [
      {
        ask: r`Calcule les effectifs cumulés croissants (ECC) de chaque classe.`,
        steps: [r`On additionne les effectifs au fur et à mesure : $6$ ; $6+10=16$ ; $16+14=30$ ; $30+8=38$ ; $38+2=40$.`, r`Le dernier ECC est bien l’effectif total $N=40$.`],
        check: { options: [r`$6$ ; $16$ ; $30$ ; $38$ ; $40$`, r`$6$ ; $10$ ; $14$ ; $8$ ; $2$`, r`$40$ ; $34$ ; $24$ ; $10$ ; $2$`, r`$6$ ; $16$ ; $30$ ; $36$ ; $40$`], correct: 0 },
      },
      {
        ask: r`Quelle est la fréquence de la classe $[10\,;20[$ ?`,
        steps: [r`$f=\dfrac{n}{N}=\dfrac{10}{40}=0{,}25$.`, r`Soit $25\,\%$.`],
        check: { options: [r`$25\,\%$`, r`$10\,\%$`, r`$40\,\%$`, r`$16\,\%$`], correct: 0 },
      },
      {
        ask: r`Combien d’élèves mettent au moins $30$ minutes ? (effectif cumulé décroissant à la borne $30$)`,
        steps: [r`L’ECD à la borne $30$ compte les élèves des classes $[30\,;40[$ et $[40\,;50[$.`, r`$8+2=10$ élèves (c’est aussi $40-30$).`],
        check: { options: ['$10$', '$30$', '$8$', '$38$'], correct: 0 },
      },
      {
        ask: r`Dans quelle classe se trouve la médiane ? Sur le polygone des ECC, à quelle ordonnée la lit-on ?`,
        steps: [r`On la lit à l’ordonnée $\dfrac N2=20$.`, r`L’ECC vaut $16$ à la borne $20$ et $30$ à la borne $30$ : il franchit $20$ dans la classe $[20\,;30[$.`],
        check: { options: [r`$[20\,;30[$, ordonnée $20$`, r`$[10\,;20[$, ordonnée $20$`, r`$[20\,;30[$, ordonnée $40$`, r`$[30\,;40[$, ordonnée $20$`], correct: 0 },
      },
    ],
  },

  [`${N4}_p2`]: {
    id: `${N4}_p2_devoir`,
    statement: r`Les notes d’un devoir sont : $6$ (effectif $2$), $10$ (effectif $3$), $12$ (effectif $5$), $15$ (effectif $6$) et $18$ (effectif $4$), pour $N=20$ élèves. Pour une autre série, groupée en classes, la classe médiane est $[40\,;60[$, avec une fréquence cumulée croissante de $35\,\%$ en $40$ et de $60\,\%$ en $60$.`,
    questions: [
      {
        ask: r`Calcule la moyenne des notes.`,
        steps: [r`$\bar x=\dfrac{2\times 6+3\times 10+5\times 12+6\times 15+4\times 18}{20}$.`, r`$\bar x=\dfrac{12+30+60+90+72}{20}=\dfrac{264}{20}=13{,}2$.`],
        check: { options: [r`$13{,}2$`, r`$12{,}2$`, r`$13{,}5$`, r`$12$`], correct: 0 },
      },
      {
        ask: r`Quel est le mode de la série de notes ?`,
        steps: [r`Le mode est la note qui a le plus grand effectif.`, r`La note $15$ a l’effectif $6$, le plus grand : $Mo=15$.`],
        check: { options: ['$15$', '$12$', '$18$', '$6$'], correct: 0 },
      },
      {
        ask: r`Détermine la médiane de la série de notes.`,
        steps: [
          r`$N=20$ est pair : la médiane est la moyenne de la $10^{\text{e}}$ et de la $11^{\text{e}}$ note, rangées dans l’ordre.`,
          r`ECC : $2$ ; $5$ ; $10$ ; $16$ ; $20$. La $10^{\text{e}}$ note vaut $12$ et la $11^{\text{e}}$ vaut $15$.`,
          r`$Me=\dfrac{12+15}{2}=13{,}5$.`,
        ],
        check: { options: [r`$13{,}5$`, r`$12$`, r`$15$`, r`$13{,}2$`], correct: 0 },
      },
      {
        ask: r`Calcule la médiane de la seconde série par interpolation linéaire.`,
        steps: [r`$Me=40+(60-40)\times\dfrac{50-35}{60-35}$.`, r`$Me=40+20\times\dfrac{15}{25}=40+12=52$.`],
        check: { options: ['$52$', '$50$', '$55$', '$48$'], correct: 0 },
      },
    ],
  },

  [`${N4}_p3`]: {
    id: `${N4}_p3_devoir`,
    statement: r`On étudie la série de $5$ notes : $3$ ; $7$ ; $8$ ; $10$ ; $12$.`,
    questions: [
      {
        ask: r`Calcule la moyenne et l’étendue de la série.`,
        steps: [r`$\bar x=\dfrac{3+7+8+10+12}{5}=\dfrac{40}{5}=8$.`, r`$e=x_{\max}-x_{\min}=12-3=9$.`],
        check: { options: [r`$\bar x=8$ et $e=9$`, r`$\bar x=8$ et $e=12$`, r`$\bar x=10$ et $e=9$`, r`$\bar x=8$ et $e=15$`], correct: 0 },
      },
      {
        ask: r`Calcule l’écart moyen.`,
        steps: [r`Écarts à la moyenne en valeur absolue : $5$ ; $1$ ; $0$ ; $2$ ; $4$.`, r`Écart moyen : $\dfrac{5+1+0+2+4}{5}=\dfrac{12}{5}=2{,}4$.`],
        check: { options: [r`$2{,}4$`, '$0$', r`$9{,}2$`, '$12$'], correct: 0 },
      },
      {
        ask: r`Calcule la variance et l’écart-type (arrondi au centième).`,
        steps: [
          r`Carrés des écarts : $25$ ; $1$ ; $0$ ; $4$ ; $16$, de somme $46$. $V=\dfrac{46}{5}=9{,}2$.`,
          r`Vérification (König-Huygens) : $\dfrac{9+49+64+100+144}{5}-8^2=73{,}2-64=9{,}2$.`,
          r`$\sigma=\sqrt{9{,}2}\approx 3{,}03$.`,
        ],
        check: { options: [r`$V=9{,}2$ et $\sigma\approx 3{,}03$`, r`$V=46$ et $\sigma\approx 6{,}78$`, r`$V=9{,}2$ et $\sigma\approx 84{,}64$`, r`$V=2{,}4$ et $\sigma\approx 1{,}55$`], correct: 0 },
      },
      {
        ask: r`Chaque note est multipliée par $2$, puis augmentée de $1$. Que devient l’écart-type ?`,
        steps: [r`Ajouter $1$ à toutes les valeurs ne change pas la dispersion : l’écart-type ne bouge pas.`, r`Multiplier par $2$ multiplie l’écart-type par $2$ : $\sigma'=2\sigma\approx 6{,}07$.`],
        check: { options: [r`$\sigma'=2\sigma\approx 6{,}07$`, r`$\sigma'=2\sigma+1\approx 7{,}07$`, r`$\sigma'=4\sigma\approx 12{,}13$`, r`Il ne change pas`], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Leçon 13 : Étude de fonctions élémentaires (2nde C)
  // ---------------------------------------------------------------------------
  [`${FE}_p01`]: {
    id: `${FE}_p01_devoir`,
    statement: r`On considère $f(x)=|2x+8|$ ; $g$ définie par $g(x)=2x-1$ si $x<1$ et $g(x)=\sqrt x$ si $x\ge 1$ ; $k$ définie par $k(x)=-x+3$ si $x\le 2$ et $k(x)=4x-7$ si $x>2$.`,
    questions: [
      {
        ask: r`$g$ est-elle affine par intervalles ? Justifie.`,
        steps: [r`Sur chaque intervalle, l’expression doit être de la forme $ax+b$.`, r`Sur $[1\,;+\infty[$, $g(x)=\sqrt x$ n’est pas de cette forme : $g$ n’est pas affine par intervalles.`],
        check: { options: [r`Non : $\sqrt x$ n’est pas affine`, r`Oui : elle a deux morceaux`, r`Non : $2x-1$ n’est pas affine`, r`Oui : elle est définie sur $\mathbb R$`], correct: 0 },
      },
      {
        ask: r`Pour quelle valeur de $x$ l’expression $2x+8$ s’annule-t-elle ?`,
        steps: [r`$2x+8=0\iff 2x=-8\iff x=-4$.`],
        check: { options: ['$-4$', '$4$', '$-8$', '$-2$'], correct: 0 },
      },
      {
        ask: r`Écris $f(x)$ sans valeur absolue sur chaque intervalle.`,
        steps: [r`Pour $x\le-4$ : $2x+8\le 0$, donc $f(x)=-(2x+8)=-2x-8$.`, r`Pour $x\ge-4$ : $2x+8\ge 0$, donc $f(x)=2x+8$.`, r`$f$ est donc affine par intervalles.`],
        check: { options: [r`$-2x-8$ si $x\le-4$ ; $2x+8$ si $x\ge-4$`, r`$2x+8$ si $x\le-4$ ; $-2x-8$ si $x\ge-4$`, r`$-2x+8$ si $x\le-4$ ; $2x+8$ si $x\ge-4$`, r`$2x+8$ pour tout $x$`], correct: 0 },
      },
      {
        ask: r`Calcule $k(2)$ et $k(3)$.`,
        steps: [r`$2\le 2$ : on prend $k(2)=-2+3=1$.`, r`$3>2$ : on prend $k(3)=4\times 3-7=5$.`],
        check: { options: [r`$k(2)=1$ et $k(3)=5$`, r`$k(2)=1$ et $k(3)=0$`, r`$k(2)=1$ et $k(3)=-2$`, r`$k(2)=5$ et $k(3)=1$`], correct: 0 },
      },
    ],
  },

  [`${FE}_p02`]: {
    id: `${FE}_p02_devoir`,
    statement: r`La fonction $f$ est définie par : $f(x)=2x+3$ sur $]-\infty\,;-1]$, $f(x)=-x+5$ sur $]-1\,;3[$ et $f(x)=3x-12$ sur $[3\,;+\infty[$.`,
    questions: [
      {
        ask: r`Calcule $f(5)$.`,
        steps: [r`$5\in[3\,;+\infty[$ : on utilise $3x-12$.`, r`$f(5)=15-12=3$.`],
        check: { options: ['$3$', '$0$', '$13$', '$-3$'], correct: 0 },
      },
      {
        ask: r`Calcule $f(-1)$.`,
        steps: [r`$-1$ appartient à $]-\infty\,;-1]$ (crochet fermé), pas à $]-1\,;3[$.`, r`$f(-1)=2\times(-1)+3=1$.`],
        check: { options: ['$1$', '$6$', '$-15$', '$-1$'], correct: 0 },
      },
      {
        ask: r`Calcule $f(0)$.`,
        steps: [r`$0\in\,]-1\,;3[$ : on utilise $-x+5$.`, r`$f(0)=5$.`],
        check: { options: ['$5$', '$3$', '$-12$', '$0$'], correct: 0 },
      },
      {
        ask: r`Résous l’équation $f(x)=0$.`,
        steps: [
          r`Sur $]-\infty\,;-1]$ : $2x+3=0\iff x=-\dfrac32$, qui appartient bien à l’intervalle : on le garde.`,
          r`Sur $]-1\,;3[$ : $-x+5=0\iff x=5$, qui n’est pas dans $]-1\,;3[$ : on le rejette.`,
          r`Sur $[3\,;+\infty[$ : $3x-12=0\iff x=4$ : on le garde. $S=\left\{-\dfrac32\,;4\right\}$.`,
        ],
        check: { options: [r`$\left\{-\dfrac32\,;4\right\}$`, r`$\left\{-\dfrac32\,;4\,;5\right\}$`, r`$\{4\,;5\}$`, r`$\left\{\dfrac32\,;4\right\}$`], correct: 0 },
      },
    ],
  },

  [`${FE}_p03`]: {
    id: `${FE}_p03_devoir`,
    statement: r`$E(x)$ désigne la partie entière de $x$ : le plus grand entier inférieur ou égal à $x$.`,
    questions: [
      {
        ask: r`Calcule $E(4{,}6)$ et $E(-3{,}2)$.`,
        steps: [r`$4\le 4{,}6<5$, donc $E(4{,}6)=4$.`, r`$-4\le-3{,}2<-3$, donc $E(-3{,}2)=-4$ (et non $-3$).`],
        check: { options: [r`$4$ et $-4$`, r`$4$ et $-3$`, r`$5$ et $-3$`, r`$4{,}6$ et $-3{,}2$`], correct: 0 },
      },
      {
        ask: r`Calcule $E(-6)$ et $E\left(\sqrt{10}\right)$.`,
        steps: [r`$-6$ est un entier : $E(-6)=-6$.`, r`$9<10<16$ donc $3<\sqrt{10}<4$ : $E\left(\sqrt{10}\right)=3$.`],
        check: { options: [r`$-6$ et $3$`, r`$-7$ et $3$`, r`$-6$ et $10$`, r`$-6$ et $4$`], correct: 0 },
      },
      {
        ask: r`Quels sont les réels $x$ tels que $E(x)=-2$ ?`,
        steps: [r`$E(x)=z\iff z\le x<z+1$.`, r`$E(x)=-2\iff-2\le x<-1$ : $x\in[-2\,;-1[$.`],
        check: { options: [r`$[-2\,;-1[$`, r`$]-3\,;-2]$`, r`$[-2\,;-1]$`, r`$]-2\,;-1[$`], correct: 0 },
      },
      {
        ask: r`Résous l’équation $E(2x+1)=3$.`,
        steps: [r`$E(2x+1)=3\iff 3\le 2x+1<4$.`, r`$\iff 2\le 2x<3\iff 1\le x<\dfrac32$.`, r`$S=\left[1\,;\dfrac32\right[$.`],
        check: { options: [r`$\left[1\,;\dfrac32\right[$`, r`$[1\,;2[$`, r`$\left]1\,;\dfrac32\right]$`, r`$[3\,;4[$`], correct: 0 },
      },
    ],
  },

  [`${FE}_p04`]: {
    id: `${FE}_p04_devoir`,
    statement: r`On étudie la fonction carré $x\mapsto x^2$ et la fonction valeur absolue $x\mapsto|x|$.`,
    questions: [
      {
        ask: r`Sans calculer, compare $(-5)^2$ et $(-4)^2$. Justifie.`,
        steps: [r`$-5<-4\le 0$ et la fonction carré est strictement décroissante sur $]-\infty\,;0]$ : elle renverse l’ordre.`, r`Donc $(-5)^2>(-4)^2$ (en effet $25>16$).`],
        check: { options: [r`$(-5)^2>(-4)^2$`, r`$(-5)^2<(-4)^2$`, r`$(-5)^2=(-4)^2$`, 'On ne peut pas comparer'], correct: 0 },
      },
      {
        ask: r`On sait que $-3\le x\le-1$. Donne un encadrement de $x^2$.`,
        steps: [r`Sur $[-3\,;-1]\subset\,]-\infty\,;0]$, la fonction carré est décroissante : l’ordre est renversé.`, r`$(-1)^2\le x^2\le(-3)^2$, soit $1\le x^2\le 9$.`],
        check: { options: [r`$1\le x^2\le 9$`, r`$9\le x^2\le 1$`, r`$-9\le x^2\le-1$`, r`$0\le x^2\le 9$`], correct: 0 },
      },
      {
        ask: r`On sait que $-2\le x\le 3$. Donne un encadrement de $x^2$.`,
        steps: [r`L’intervalle contient $0$ : il faut couper en deux.`, r`Sur $[-2\,;0]$ : $0\le x^2\le 4$. Sur $[0\,;3]$ : $0\le x^2\le 9$.`, r`Donc $0\le x^2\le 9$ (et non $4\le x^2\le 9$).`],
        check: { options: [r`$0\le x^2\le 9$`, r`$4\le x^2\le 9$`, r`$-4\le x^2\le 9$`, r`$0\le x^2\le 4$`], correct: 0 },
      },
      {
        ask: r`On sait que $-4\le x\le 1$. Donne un encadrement de $|x|$.`,
        steps: [r`Sur $[-4\,;0]$, $|x|=-x$ va de $4$ à $0$. Sur $[0\,;1]$, $|x|=x$ va de $0$ à $1$.`, r`La plus petite valeur est $0$ (en $x=0$), la plus grande est $4$ : $0\le|x|\le 4$.`],
        check: { options: [r`$0\le|x|\le 4$`, r`$1\le|x|\le 4$`, r`$-4\le|x|\le 1$`, r`$0\le|x|\le 1$`], correct: 0 },
      },
    ],
  },

  [`${FE}_p05`]: {
    id: `${FE}_p05_devoir`,
    statement: r`On étudie les fonctions racine carrée $x\mapsto\sqrt x$, inverse $x\mapsto\dfrac1x$ et cube $x\mapsto x^3$.`,
    questions: [
      {
        ask: r`On sait que $4\le x\le 9$. Donne un encadrement de $\sqrt x$.`,
        steps: [r`La fonction racine carrée est strictement croissante sur $[0\,;+\infty[$ : elle conserve l’ordre.`, r`$\sqrt4\le\sqrt x\le\sqrt9$, soit $2\le\sqrt x\le 3$.`],
        check: { options: [r`$2\le\sqrt x\le 3$`, r`$16\le\sqrt x\le 81$`, r`$3\le\sqrt x\le 2$`, r`$2\le\sqrt x\le 4{,}5$`], correct: 0 },
      },
      {
        ask: r`On sait que $2\le x\le 5$. Donne un encadrement de $\dfrac1x$.`,
        steps: [r`Sur $]0\,;+\infty[$, la fonction inverse est strictement décroissante : elle renverse l’ordre.`, r`$\dfrac15\le\dfrac1x\le\dfrac12$.`],
        check: { options: [r`$\dfrac15\le\dfrac1x\le\dfrac12$`, r`$\dfrac12\le\dfrac1x\le\dfrac15$`, r`$-5\le\dfrac1x\le-2$`, r`$\dfrac12\le\dfrac1x\le 5$`], correct: 0 },
      },
      {
        ask: r`On sait que $-4\le x\le-2$. Donne un encadrement de $\dfrac1x$.`,
        steps: [r`Sur $]-\infty\,;0[$, la fonction inverse est aussi strictement décroissante.`, r`$\dfrac{1}{-2}\le\dfrac1x\le\dfrac{1}{-4}$, soit $-\dfrac12\le\dfrac1x\le-\dfrac14$.`],
        check: { options: [r`$-\dfrac12\le\dfrac1x\le-\dfrac14$`, r`$-\dfrac14\le\dfrac1x\le-\dfrac12$`, r`$\dfrac14\le\dfrac1x\le\dfrac12$`, r`$2\le\dfrac1x\le 4$`], correct: 0 },
      },
      {
        ask: r`On sait que $-1\le x\le 2$. Donne un encadrement de $x^3$.`,
        steps: [r`La fonction cube est strictement croissante sur $\mathbb R$ : elle conserve l’ordre, même quand l’intervalle contient $0$.`, r`$(-1)^3\le x^3\le 2^3$, soit $-1\le x^3\le 8$.`],
        check: { options: [r`$-1\le x^3\le 8$`, r`$0\le x^3\le 8$`, r`$1\le x^3\le 8$`, r`$-1\le x^3\le 6$`], correct: 0 },
      },
    ],
  },

  [`${FE}_p06`]: {
    id: `${FE}_p06_devoir`,
    statement: r`1) La fonction $f$ est définie sur $[-5\,;8]$ par : $f(x)=2x+6$ sur $[-5\,;-2]$ ; $f(x)=-x$ sur $]-2\,;2[$ ; $f(x)=-2$ sur $[2\,;4]$ ; $f(x)=1{,}5x-8$ sur $]4\,;8]$. 2) Un opérateur propose deux forfaits pour $x$ minutes de dépassement : forfait A : $2\,000+50x$ francs ; forfait B : $3\,500+20x$ francs.`,
    questions: [
      {
        ask: r`Calcule $f(-4)$ et $f(6)$.`,
        steps: [r`$-4\in[-5\,;-2]$ : $f(-4)=2\times(-4)+6=-2$.`, r`$6\in\,]4\,;8]$ : $f(6)=1{,}5\times 6-8=1$.`],
        check: { options: [r`$f(-4)=-2$ et $f(6)=1$`, r`$f(-4)=4$ et $f(6)=1$`, r`$f(-4)=-2$ et $f(6)=-2$`, r`$f(-4)=14$ et $f(6)=-6$`], correct: 0 },
      },
      {
        ask: r`Donne le sens de variation de $f$ sur $]-2\,;2[$ et les valeurs (exclues) entre lesquelles varie $f(x)$.`,
        steps: [r`$f(x)=-x$ : le coefficient $-1$ est négatif, $f$ est strictement décroissante.`, r`$-(-2)=2$ et $-2$ : $f(x)$ varie entre $-2$ et $2$, bornes exclues.`],
        check: { options: [r`Décroissante, $f(x)\in\,]-2\,;2[$`, r`Croissante, $f(x)\in\,]-2\,;2[$`, r`Décroissante, $f(x)\in[-2\,;2]$`, r`Constante, $f(x)=-2$`], correct: 0 },
      },
      {
        ask: r`Résous l’équation $f(x)=0$.`,
        steps: [
          r`Sur $[-5\,;-2]$ : $2x+6=0\iff x=-3$ : convient. Sur $]-2\,;2[$ : $-x=0\iff x=0$ : convient.`,
          r`Sur $[2\,;4]$ : $f(x)=-2\neq 0$ : pas de solution.`,
          r`Sur $]4\,;8]$ : $1{,}5x=8\iff x=\dfrac{16}{3}\approx 5{,}33$ : convient. $S=\left\{-3\,;0\,;\dfrac{16}{3}\right\}$.`,
        ],
        check: { options: [r`$\left\{-3\,;0\,;\dfrac{16}{3}\right\}$`, r`$\{-3\,;0\}$`, r`$\left\{-3\,;\dfrac{16}{3}\right\}$`, r`$\left\{3\,;0\,;\dfrac{16}{3}\right\}$`], correct: 0 },
      },
      {
        ask: r`À partir de combien de minutes de dépassement le forfait B est-il strictement moins cher que le forfait A ?`,
        steps: [r`B moins cher que A $\iff 3\,500+20x<2\,000+50x\iff 1\,500<30x\iff x>50$.`, r`Le forfait B est moins cher au-delà de $50$ minutes (à $50$ min, les deux coûtent $4\,500$ F).`],
        check: { options: [r`Au-delà de $50$ minutes`, r`Au-delà de $30$ minutes`, r`Au-delà de $75$ minutes`, r`Jamais`], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Leçon 14 : Rotation (2nde C)
  // ---------------------------------------------------------------------------
  [`${RO}_p01`]: {
    id: `${RO}_p01_devoir`,
    statement: r`$PQR$ est un triangle équilatéral direct : $PQ=PR$ et $\mathrm{Mes}(\overrightarrow{PQ};\overrightarrow{PR})=\dfrac{\pi}{3}$. $O$ et $M$ sont deux points tels que $OM=4$ cm.`,
    questions: [
      {
        ask: r`Quelle rotation de centre $P$ transforme $Q$ en $R$ ?`,
        steps: [r`$r(P;\alpha)(Q)=R$ signifie $PR=PQ$ et $\mathrm{Mes}(\overrightarrow{PQ};\overrightarrow{PR})=\alpha$.`, r`Ici $\alpha=\dfrac{\pi}{3}$ : c’est $r\left(P;\frac{\pi}{3}\right)$.`],
        check: { options: [r`$r\left(P;\frac{\pi}{3}\right)$`, r`$r\left(P;-\frac{\pi}{3}\right)$`, r`$r\left(Q;\frac{\pi}{3}\right)$`, r`$r\left(P;\frac{2\pi}{3}\right)$`], correct: 0 },
      },
      {
        ask: r`Quelle est l’image de $R$ par $r\left(P;-\frac{\pi}{3}\right)$ ?`,
        steps: [r`$PQ=PR$ et $\mathrm{Mes}(\overrightarrow{PR};\overrightarrow{PQ})=-\dfrac{\pi}{3}$ (on lit l’angle dans l’autre sens).`, r`Donc l’image de $R$ est $Q$.`],
        check: { options: [r`$Q$`, r`$R$`, r`$P$`, 'Un point hors du triangle'], correct: 0 },
      },
      {
        ask: r`Une rotation a pour angle $\dfrac{7\pi}{4}$. Donne la mesure principale de cet angle.`,
        steps: [r`La mesure principale est dans $]-\pi\,;\pi]$ : on retire un tour, $2\pi=\dfrac{8\pi}{4}$.`, r`$\dfrac{7\pi}{4}-\dfrac{8\pi}{4}=-\dfrac{\pi}{4}$.`],
        check: { options: [r`$-\dfrac{\pi}{4}$`, r`$\dfrac{\pi}{4}$`, r`$\dfrac{3\pi}{4}$`, r`$\dfrac{7\pi}{4}$`], correct: 0 },
      },
      {
        ask: r`$M'$ est l’image de $M$ par $r(O;\pi)$. Que représente $O$ pour $[MM']$, et combien vaut $MM'$ ?`,
        steps: [r`$OM'=OM$ et l’angle est un demi-tour : $M'$ est de l’autre côté de $O$, sur la droite $(OM)$.`, r`$O$ est le milieu de $[MM']$ (c’est la symétrie de centre $O$), donc $MM'=2\times 4=8$ cm.`],
        check: { options: [r`Le milieu, $MM'=8$ cm`, r`Le milieu, $MM'=4$ cm`, r`Une extrémité, $MM'=4$ cm`, r`Le milieu, $MM'=16$ cm`], correct: 0 },
      },
    ],
  },

  [`${RO}_p02`]: {
    id: `${RO}_p02_devoir`,
    statement: r`$r$ est la rotation de centre $O$ et d’angle $\dfrac{3\pi}{4}$. $A$ est un point tel que $OA=5$ cm et $B=r(A)$. $s$ est une rotation inconnue telle que $s(E)=F$ et $s(G)=H$, avec $E\neq F$ et $G\neq H$.`,
    questions: [
      {
        ask: r`Convertis l’angle de $r$ en degrés.`,
        steps: [r`$\pi$ radians correspondent à $180°$.`, r`$\dfrac{3\pi}{4}=\dfrac{3\times 180°}{4}=135°$.`],
        check: { options: [r`$135°$`, r`$120°$`, r`$45°$`, r`$270°$`], correct: 0 },
      },
      {
        ask: r`Combien vaut $OB$ ? Sur quelle droite se trouve $O$ ?`,
        steps: [r`Une rotation conserve la distance au centre : $OB=OA=5$ cm.`, r`$O$ est à égale distance de $A$ et de $B$ : il est sur la médiatrice de $[AB]$.`],
        check: { options: [r`$OB=5$ cm ; médiatrice de $[AB]$`, r`$OB=5$ cm ; droite $(AB)$`, r`$OB=10$ cm ; médiatrice de $[AB]$`, r`$OB=\dfrac{15}{4}$ cm ; droite $(AB)$`], correct: 0 },
      },
      {
        ask: r`Quels sont les points invariants de $r$ ?`,
        steps: [r`L’angle $\dfrac{3\pi}{4}$ n’est pas nul.`, r`Une rotation d’angle non nul a un unique point invariant : son centre $O$.`],
        check: { options: [r`Seulement $O$`, 'Tous les points', 'Aucun point', r`Les points du cercle de centre $O$`], correct: 0 },
      },
      {
        ask: r`Comment trouve-t-on le centre de $s$ ?`,
        steps: [r`Le centre est à égale distance de $E$ et $F$ : il est sur la médiatrice de $[EF]$.`, r`De même, il est sur la médiatrice de $[GH]$ : c’est l’intersection de ces deux médiatrices.`],
        check: { options: [r`Intersection des médiatrices de $[EF]$ et de $[GH]$`, r`Intersection des droites $(EF)$ et $(GH)$`, r`Milieu de $[EG]$`, r`Intersection des droites $(EG)$ et $(FH)$`], correct: 0 },
      },
    ],
  },

  [`${RO}_p03`]: {
    id: `${RO}_p03_devoir`,
    statement: r`Une rotation $r$ d’angle $\dfrac{\pi}{2}$ transforme $M$ en $M'$ et $N$ en $N'$, avec $MN=7$ cm. Par ailleurs, $ABC$ est un triangle ; $AEB$ est rectangle isocèle en $A$ et direct ($AE=AB$, $\mathrm{Mes}(\overrightarrow{AE};\overrightarrow{AB})=\dfrac{\pi}{2}$) et $ACF$ est rectangle isocèle en $A$ et direct ($AC=AF$, $\mathrm{Mes}(\overrightarrow{AC};\overrightarrow{AF})=\dfrac{\pi}{2}$). On note $\rho=r\left(A;\frac{\pi}{2}\right)$.`,
    questions: [
      {
        ask: r`Calcule $M'N'$ et donne $\mathrm{Mes}(\overrightarrow{MN};\overrightarrow{M'N'})$.`,
        steps: [r`Une rotation conserve les distances : $M'N'=MN=7$ cm.`, r`Le vecteur $\overrightarrow{MN}$ tourne de l’angle de la rotation : $\mathrm{Mes}(\overrightarrow{MN};\overrightarrow{M'N'})=\dfrac{\pi}{2}$.`],
        check: { options: [r`$7$ cm et $\dfrac{\pi}{2}$`, r`$7$ cm et $0$`, r`$14$ cm et $\dfrac{\pi}{2}$`, r`$7$ cm et $-\dfrac{\pi}{2}$`], correct: 0 },
      },
      {
        ask: r`Quelles sont les images de $E$ et de $C$ par $\rho$ ?`,
        steps: [r`$AB=AE$ et $\mathrm{Mes}(\overrightarrow{AE};\overrightarrow{AB})=\dfrac{\pi}{2}$ : $\rho(E)=B$.`, r`$AF=AC$ et $\mathrm{Mes}(\overrightarrow{AC};\overrightarrow{AF})=\dfrac{\pi}{2}$ : $\rho(C)=F$.`],
        check: { options: [r`$\rho(E)=B$ et $\rho(C)=F$`, r`$\rho(E)=F$ et $\rho(C)=B$`, r`$\rho(B)=E$ et $\rho(F)=C$`, r`$\rho(E)=C$ et $\rho(B)=F$`], correct: 0 },
      },
      {
        ask: r`Compare les longueurs $EC$ et $BF$.`,
        steps: [r`$\rho$ transforme $E$ en $B$ et $C$ en $F$ : l’image du segment $[EC]$ est $[BF]$.`, r`Une rotation conserve les distances : $EC=BF$.`],
        check: { options: [r`$EC=BF$`, r`$BF=2EC$`, r`$EC=BF\sqrt2$`, 'On ne peut pas comparer'], correct: 0 },
      },
      {
        ask: r`Que peux-tu dire des droites $(EC)$ et $(BF)$ ?`,
        steps: [r`Propriété fondamentale : $\mathrm{Mes}(\overrightarrow{EC};\overrightarrow{BF})=\dfrac{\pi}{2}$, l’angle de $\rho$.`, r`Les droites $(EC)$ et $(BF)$ sont perpendiculaires.`],
        check: { options: ['Elles sont perpendiculaires', 'Elles sont parallèles', 'Elles sont confondues', r`Elles forment un angle de $\dfrac{\pi}{3}$`], correct: 0 },
      },
    ],
  },

  [`${RO}_p04`]: {
    id: `${RO}_p04_devoir`,
    statement: r`$r$ est la rotation de centre $I$ et d’angle $\dfrac{\pi}{6}$. $A$ et $B$ sont deux points tels que $AB=6$ cm, $A'=r(A)$ et $B'=r(B)$. $(\mathscr C)$ est le cercle de centre $O$ et de rayon $2{,}5$ cm. Enfin, $(\mathscr C')$ est le cercle de centre $K$ et de rayon $3$ cm ; pour tout point $M$ de $(\mathscr C')$, $AMN$ est un triangle équilatéral direct ($AM=AN$ et $\mathrm{Mes}(\overrightarrow{AM};\overrightarrow{AN})=\dfrac{\pi}{3}$).`,
    questions: [
      {
        ask: r`Quelle est l’image de la droite $(AB)$ par $r$ ? Combien de points faut-il construire ?`,
        steps: [r`Une droite est déterminée par deux de ses points.`, r`On construit $A'$ et $B'$ : l’image de $(AB)$ est la droite $(A'B')$.`],
        check: { options: [r`$(A'B')$, avec deux points`, r`$(A'B')$, avec un seul point`, r`La parallèle à $(AB)$ passant par $A'$`, r`$(AB)$ elle-même`], correct: 0 },
      },
      {
        ask: r`Quelle est la longueur de l’image de $[AB]$ ?`,
        steps: [r`L’image de $[AB]$ est $[A'B']$.`, r`Une rotation conserve les distances, quel que soit son angle : $A'B'=6$ cm.`],
        check: { options: [r`$6$ cm`, r`$3$ cm`, r`$6\cos\dfrac{\pi}{6}$ cm`, r`$12$ cm`], correct: 0 },
      },
      {
        ask: r`Décris l’image du cercle $(\mathscr C)$ par $r$.`,
        steps: [r`On fait tourner le centre : le centre image est $r(O)$.`, r`Le rayon est conservé : $2{,}5$ cm.`],
        check: { options: [r`Le cercle de centre $r(O)$ et de rayon $2{,}5$ cm`, r`Le cercle de centre $O$ et de rayon $2{,}5$ cm`, r`Le cercle de centre $I$ et de rayon $2{,}5$ cm`, r`Le cercle de centre $r(O)$ et de rayon $5$ cm`], correct: 0 },
      },
      {
        ask: r`Quand $M$ parcourt $(\mathscr C')$, quel ensemble décrit $N$ ?`,
        steps: [r`$AN=AM$ et $\mathrm{Mes}(\overrightarrow{AM};\overrightarrow{AN})=\dfrac{\pi}{3}$ : $N=r\left(A;\frac{\pi}{3}\right)(M)$.`, r`$N$ décrit l’image de $(\mathscr C')$ : le cercle de centre $K'=r\left(A;\frac{\pi}{3}\right)(K)$ et de rayon $3$ cm.`],
        check: { options: [r`Le cercle de centre $r\left(A;\frac{\pi}{3}\right)(K)$ et de rayon $3$ cm`, r`Le cercle $(\mathscr C')$ lui-même`, r`Le cercle de centre $A$ et de rayon $3$ cm`, r`La droite $(AK)$`], correct: 0 },
      },
    ],
  },

  [`${RO}_p05`]: {
    id: `${RO}_p05_devoir`,
    statement: r`$ABCD$ est un carré de centre $O$, de sens direct : $\mathrm{Mes}(\overrightarrow{OA};\overrightarrow{OB})=\dfrac{\pi}{2}$. On note $r=r\left(O;\frac{\pi}{2}\right)$, de sorte que $r(A)=B$, $r(B)=C$, $r(C)=D$ et $r(D)=A$. $I$ est le milieu de $[AB]$ et $J$ celui de $[BC]$. Le triangle $OAB$ a une aire de $9$ cm².`,
    questions: [
      {
        ask: r`Quelle est l’image du segment $[AB]$ par $r$ ?`,
        steps: [r`$r(A)=B$ et $r(B)=C$.`, r`L’image de $[AB]$ est donc $[BC]$.`],
        check: { options: [r`$[BC]$`, r`$[CD]$`, r`$[AB]$`, r`$[DA]$`], correct: 0 },
      },
      {
        ask: r`Quelle est l’image de $I$ par $r$ ?`,
        steps: [r`Une rotation conserve le milieu.`, r`$I$ est le milieu de $[AB]$, donc $r(I)$ est le milieu de $[BC]$ : $r(I)=J$.`],
        check: { options: [r`$J$`, r`$I$`, r`$B$`, r`Le milieu de $[CD]$`], correct: 0 },
      },
      {
        ask: r`Quelle est l’aire du triangle $OBC$ ? Justifie avec $r$.`,
        steps: [r`$r(O)=O$, $r(A)=B$, $r(B)=C$ : l’image du triangle $OAB$ est $OBC$.`, r`Une rotation conserve les distances, donc les aires : aire $OBC=9$ cm².`],
        check: { options: [r`$9$ cm²`, r`$18$ cm²`, r`$4{,}5$ cm²`, r`$36$ cm²`], correct: 0 },
      },
      {
        ask: r`Quelle est l’image de la diagonale $(AC)$ par $r$ ? Quelle est sa position par rapport à $(AC)$ ?`,
        steps: [r`$r(A)=B$ et $r(C)=D$ : l’image de $(AC)$ est $(BD)$.`, r`L’angle de $r$ vaut $\dfrac{\pi}{2}$ : l’image fait un angle droit avec $(AC)$. $(BD)\perp(AC)$.`],
        check: { options: [r`$(BD)$, perpendiculaire à $(AC)$`, r`$(BD)$, parallèle à $(AC)$`, r`$(AC)$ elle-même`, r`$(AB)$, perpendiculaire à $(AC)$`], correct: 0 },
      },
    ],
  },

  [`${RO}_p06`]: {
    id: `${RO}_p06_devoir`,
    statement: r`$OAB$ et $OBC$ sont deux triangles équilatéraux directs : $OA=OB=OC$, $\mathrm{Mes}(\overrightarrow{OA};\overrightarrow{OB})=\dfrac{\pi}{3}$ et $\mathrm{Mes}(\overrightarrow{OB};\overrightarrow{OC})=\dfrac{\pi}{3}$. Par ailleurs, $P$, $E$, $F$ sont trois points avec $PE=3$ cm et $PF=4$ cm. Enfin, une rotation $s$ vérifie $s(K)=L$ et $s(S)=T$, avec $\mathrm{Mes}(\overrightarrow{KS};\overrightarrow{LT})=-\dfrac{3\pi}{4}$.`,
    questions: [
      {
        ask: r`Quel est l’angle de la rotation de centre $O$ qui envoie $A$ sur $C$ ?`,
        steps: [r`$OC=OA$, et par Chasles : $\mathrm{Mes}(\overrightarrow{OA};\overrightarrow{OC})=\dfrac{\pi}{3}+\dfrac{\pi}{3}=\dfrac{2\pi}{3}$.`, r`L’angle est $\dfrac{2\pi}{3}$.`],
        check: { options: [r`$\dfrac{2\pi}{3}$`, r`$\dfrac{\pi}{3}$`, r`$-\dfrac{2\pi}{3}$`, r`$\pi$`], correct: 0 },
      },
      {
        ask: r`Quel est l’angle de la rotation de centre $O$ qui envoie $C$ sur $A$ ?`,
        steps: [r`$\mathrm{Mes}(\overrightarrow{OC};\overrightarrow{OA})=-\mathrm{Mes}(\overrightarrow{OA};\overrightarrow{OC})$.`, r`L’angle est $-\dfrac{2\pi}{3}$.`],
        check: { options: [r`$-\dfrac{2\pi}{3}$`, r`$\dfrac{2\pi}{3}$`, r`$-\dfrac{\pi}{3}$`, r`$\dfrac{4\pi}{3}$`], correct: 0 },
      },
      {
        ask: r`Existe-t-il une rotation de centre $P$ qui envoie $E$ sur $F$ ?`,
        steps: [r`Une rotation de centre $P$ conserve la distance à $P$ : il faudrait $PF=PE$.`, r`Or $PE=3$ cm et $PF=4$ cm : c’est impossible.`],
        check: { options: [r`Non, car $PE\neq PF$`, r`Oui, d’angle $\dfrac{\pi}{2}$`, r`Oui, d’angle $\dfrac34$`, r`Oui, si $P$ est sur $(EF)$`], correct: 0 },
      },
      {
        ask: r`Quel est l’angle de la rotation $s$ ?`,
        steps: [r`Si $s(K)=L$ et $s(S)=T$, l’angle de $s$ est $\mathrm{Mes}(\overrightarrow{KS};\overrightarrow{LT})$.`, r`L’angle de $s$ est $-\dfrac{3\pi}{4}$.`],
        check: { options: [r`$-\dfrac{3\pi}{4}$`, r`$\dfrac{3\pi}{4}$`, r`$\dfrac{\pi}{4}$`, r`$-\dfrac{\pi}{4}$`], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 2nde A — Leçon 1 : Calculs numériques
  // ---------------------------------------------------------------------------
  [`${SA}_p1`]: {
    id: `${SA}_p1_devoir`,
    statement: r`Calcule et donne chaque résultat sous forme de fraction irréductible : $A=\dfrac56+\dfrac34$ ; $B=3-\dfrac75$ ; $C=\dfrac{9}{10}\times\dfrac{5}{12}$ ; $D=\dfrac76\div\dfrac{14}{9}$.`,
    questions: [
      {
        ask: r`Calcule $A$.`,
        steps: [r`Dénominateur commun : $12$. $\dfrac56=\dfrac{10}{12}$ et $\dfrac34=\dfrac{9}{12}$.`, r`$A=\dfrac{10+9}{12}=\dfrac{19}{12}$.`],
        check: { options: [r`$\dfrac{19}{12}$`, r`$\dfrac{8}{10}$`, r`$\dfrac{15}{24}$`, r`$\dfrac{19}{24}$`], correct: 0 },
      },
      {
        ask: r`Calcule $B$.`,
        steps: [r`On écrit $3$ avec le dénominateur $5$ : $3=\dfrac{15}{5}$.`, r`$B=\dfrac{15-7}{5}=\dfrac85$.`],
        check: { options: [r`$\dfrac85$`, r`$-\dfrac45$`, r`$\dfrac{4}{5}$`, r`$\dfrac{22}{5}$`], correct: 0 },
      },
      {
        ask: r`Calcule $C$.`,
        steps: [r`On simplifie avant de multiplier : $\dfrac{9}{12}=\dfrac34$ et $\dfrac{5}{10}=\dfrac12$.`, r`$C=\dfrac34\times\dfrac12=\dfrac38$.`],
        check: { options: [r`$\dfrac38$`, r`$\dfrac{45}{12}$`, r`$\dfrac{14}{22}$`, r`$\dfrac{54}{25}$`], correct: 0 },
      },
      {
        ask: r`Calcule $D$.`,
        steps: [r`Diviser par une fraction, c’est multiplier par son inverse : $D=\dfrac76\times\dfrac{9}{14}$.`, r`$\dfrac{7}{14}=\dfrac12$ et $\dfrac96=\dfrac32$, donc $D=\dfrac12\times\dfrac32=\dfrac34$.`],
        check: { options: [r`$\dfrac34$`, r`$\dfrac{98}{54}$`, r`$\dfrac43$`, r`$\dfrac{49}{27}$`], correct: 0 },
      },
    ],
  },

  [`${SA}_p2`]: {
    id: `${SA}_p2_devoir`,
    statement: r`On donne $A=3^4\times 3^{-6}$, $B=\dfrac{2^9}{2^5}$ et $C=\left(2^3\right)^4\times 5^{12}$.`,
    questions: [
      {
        ask: r`Écris $A$ sous forme de fraction irréductible.`,
        steps: [r`Produit de même base : $3^4\times 3^{-6}=3^{4+(-6)}=3^{-2}$.`, r`$3^{-2}=\dfrac{1}{3^2}=\dfrac19$.`],
        check: { options: [r`$\dfrac19$`, r`$-9$`, r`$\dfrac16$`, '$9$'], correct: 0 },
      },
      {
        ask: r`Calcule $B$.`,
        steps: [r`Quotient de même base : $\dfrac{2^9}{2^5}=2^{9-5}=2^4$.`, r`$B=16$.`],
        check: { options: ['$16$', '$8$', '$32$', r`$2^{14}$`], correct: 0 },
      },
      {
        ask: r`Écris $C$ sous la forme $10^n$.`,
        steps: [r`Puissance d’une puissance : $\left(2^3\right)^4=2^{3\times 4}=2^{12}$.`, r`Puissance d’un produit : $2^{12}\times 5^{12}=(2\times 5)^{12}=10^{12}$.`],
        check: { options: [r`$10^{12}$`, r`$10^{19}$`, r`$10^{24}$`, r`$10^{7}$`], correct: 0 },
      },
      {
        ask: r`Calcule $-2^4$, $(-2)^4$ et $7^0$.`,
        steps: [r`$-2^4=-(2\times 2\times 2\times 2)=-16$ : le signe moins n’est pas élevé à la puissance.`, r`$(-2)^4=(-2)\times(-2)\times(-2)\times(-2)=16$.`, r`$7^0=1$ (tout nombre non nul à la puissance $0$ vaut $1$).`],
        check: { options: [r`$-16$ ; $16$ ; $1$`, r`$16$ ; $16$ ; $1$`, r`$-16$ ; $-16$ ; $0$`, r`$-8$ ; $16$ ; $7$`], correct: 0 },
      },
    ],
  },

  [`${SA}_p3`]: {
    id: `${SA}_p3_devoir`,
    statement: r`Donne la valeur exacte la plus simple de : $A=\sqrt{25\times 49}$ ; $B=\sqrt{48}$ ; $C=\sqrt{50}+3\sqrt2$ ; $D=\sqrt{36+64}$ et $E=\sqrt{36}+\sqrt{64}$.`,
    questions: [
      {
        ask: r`Calcule $A$.`,
        steps: [r`$\sqrt{a\times b}=\sqrt a\times\sqrt b$.`, r`$A=\sqrt{25}\times\sqrt{49}=5\times 7=35$.`],
        check: { options: ['$35$', '$74$', '$1225$', '$12$'], correct: 0 },
      },
      {
        ask: r`Écris $B$ sous la forme $a\sqrt b$, avec $b$ le plus petit possible.`,
        steps: [r`Le plus grand carré qui divise $48$ est $16$ : $48=16\times 3$.`, r`$B=\sqrt{16}\times\sqrt3=4\sqrt3$.`],
        check: { options: [r`$4\sqrt3$`, r`$2\sqrt{12}$`, r`$3\sqrt4$`, r`$16\sqrt3$`], correct: 0 },
      },
      {
        ask: r`Écris $C$ sous la forme $a\sqrt2$.`,
        steps: [r`$\sqrt{50}=\sqrt{25\times 2}=5\sqrt2$.`, r`$C=5\sqrt2+3\sqrt2=8\sqrt2$.`],
        check: { options: [r`$8\sqrt2$`, r`$3\sqrt{52}$`, r`$15\sqrt2$`, r`$8\sqrt4$`], correct: 0 },
      },
      {
        ask: r`Calcule $D$ et $E$. Sont-ils égaux ?`,
        steps: [r`$D=\sqrt{100}=10$.`, r`$E=6+8=14$.`, r`$D\neq E$ : la racine carrée ne se distribue pas sur une somme.`],
        check: { options: [r`$D=10$, $E=14$ : différents`, r`$D=E=14$`, r`$D=E=10$`, r`$D=14$, $E=10$ : différents`], correct: 0 },
      },
    ],
  },

  [`${SA}_p4`]: {
    id: `${SA}_p4_devoir`,
    statement: r`Au marché, le prix du riz est proportionnel à sa masse : $4$ kg coûtent $2\,400$ F. Une classe de $45$ élèves compte $60\,\%$ de filles. Un lycée de $1\,200$ élèves compte $360$ élèves en série A.`,
    questions: [
      {
        ask: r`Calcule le coefficient de proportionnalité $k$ (prix d’un kilogramme).`,
        steps: [r`$k=\dfrac{y}{x}=\dfrac{2\,400}{4}=600$.`, r`Un kilogramme coûte $600$ F.`],
        check: { options: [r`$600$ F`, r`$9\,600$ F`, r`$2\,396$ F`, r`$400$ F`], correct: 0 },
      },
      {
        ask: r`Combien coûtent $7$ kg de riz ?`,
        steps: [r`$y=k\times x=600\times 7$.`, r`$7$ kg coûtent $4\,200$ F.`],
        check: { options: [r`$4\,200$ F`, r`$3\,000$ F`, r`$16\,800$ F`, r`$4\,800$ F`], correct: 0 },
      },
      {
        ask: r`Combien y a-t-il de filles dans la classe ?`,
        steps: [r`$60\,\%$ de $45$ : $45\times\dfrac{60}{100}=45\times 0{,}6$.`, r`Il y a $27$ filles.`],
        check: { options: ['$27$', '$18$', '$60$', '$2{,}7$'], correct: 0 },
      },
      {
        ask: r`Quel pourcentage des élèves du lycée est en série A ?`,
        steps: [r`Pourcentage $=\dfrac{\text{partie}}{\text{total}}\times 100=\dfrac{360}{1\,200}\times 100$.`, r`$\dfrac{360}{1\,200}=0{,}3$, soit $30\,\%$.`],
        check: { options: [r`$30\,\%$`, r`$36\,\%$`, r`$3{,}3\,\%$`, r`$12\,\%$`], correct: 0 },
      },
    ],
  },

  [`${SA}_p5`]: {
    id: `${SA}_p5_devoir`,
    statement: r`Un sac coûte $12\,000$ F CFA.`,
    questions: [
      {
        ask: r`Quel est son prix après une augmentation de $25\,\%$ ?`,
        steps: [r`Coefficient multiplicateur d’une hausse de $25\,\%$ : $1+\dfrac{25}{100}=1{,}25$.`, r`$12\,000\times 1{,}25=15\,000$ F CFA.`],
        check: { options: [r`$15\,000$ F CFA`, r`$12\,025$ F CFA`, r`$3\,000$ F CFA`, r`$14\,500$ F CFA`], correct: 0 },
      },
      {
        ask: r`Quel est son prix après une réduction de $25\,\%$ (à partir de $12\,000$ F CFA) ?`,
        steps: [r`Coefficient multiplicateur : $1-0{,}25=0{,}75$.`, r`$12\,000\times 0{,}75=9\,000$ F CFA.`],
        check: { options: [r`$9\,000$ F CFA`, r`$3\,000$ F CFA`, r`$11\,975$ F CFA`, r`$9\,600$ F CFA`], correct: 0 },
      },
      {
        ask: r`Le prix augmente de $10\,\%$, puis baisse de $10\,\%$. Quel est le prix final ? Est-ce le prix de départ ?`,
        steps: [r`On multiplie les coefficients : $1{,}10\times 0{,}90=0{,}99$.`, r`$12\,000\times 0{,}99=11\,880$ F CFA : ce n’est pas le prix de départ (baisse globale de $1\,\%$).`],
        check: { options: [r`$11\,880$ F CFA : non`, r`$12\,000$ F CFA : oui`, r`$12\,120$ F CFA : non`, r`$10\,800$ F CFA : non`], correct: 0 },
      },
      {
        ask: r`Le prix passe de $12\,000$ F CFA à $13\,800$ F CFA. Quel est le pourcentage d’augmentation ?`,
        steps: [r`Augmentation : $13\,800-12\,000=1\,800$ F CFA.`, r`Taux : $\dfrac{1\,800}{12\,000}\times 100=15\,\%$ (coefficient $\dfrac{13\,800}{12\,000}=1{,}15$).`],
        check: { options: [r`$15\,\%$`, r`$18\,\%$`, r`$1{,}15\,\%$`, r`$13\,\%$`], correct: 0 },
      },
    ],
  },

  [`${SA}_p6`]: {
    id: `${SA}_p6_devoir`,
    statement: r`On donne $\sqrt7\approx 2{,}645751$ et $\dfrac23\approx 0{,}666666$.`,
    questions: [
      {
        ask: r`Donne un encadrement d’ordre $2$ de $\sqrt7$.`,
        steps: [r`Un encadrement d’ordre $2$ a une amplitude de $10^{-2}=0{,}01$.`, r`On garde deux chiffres après la virgule : $2{,}64<\sqrt7<2{,}65$.`],
        check: { options: [r`$2{,}64<\sqrt7<2{,}65$`, r`$2{,}6<\sqrt7<2{,}7$`, r`$2{,}645<\sqrt7<2{,}646$`, r`$2{,}65<\sqrt7<2{,}66$`], correct: 0 },
      },
      {
        ask: r`Donne les approximations d’ordre $4$ de $\sqrt7$ par défaut et par excès.`,
        steps: [r`Par défaut : on tronque après le $4^{\text{e}}$ chiffre, $2{,}6457$.`, r`Par excès : on ajoute $10^{-4}$, $2{,}6458$.`],
        check: { options: [r`$2{,}6457$ et $2{,}6458$`, r`$2{,}6458$ et $2{,}6457$`, r`$2{,}6457$ et $2{,}6460$`, r`$2{,}645$ et $2{,}646$`], correct: 0 },
      },
      {
        ask: r`Donne l’arrondi d’ordre $3$ de $\sqrt7$.`,
        steps: [r`On regarde le $4^{\text{e}}$ chiffre après la virgule : $2{,}645\underline{7}$, c’est un $7\ge 5$.`, r`On prend la valeur par excès : $2{,}646$.`],
        check: { options: [r`$2{,}646$`, r`$2{,}645$`, r`$2{,}65$`, r`$2{,}6458$`], correct: 0 },
      },
      {
        ask: r`Donne l’approximation par défaut et l’arrondi d’ordre $2$ de $\dfrac23$.`,
        steps: [r`Par défaut (on tronque) : $0{,}66$.`, r`Arrondi : le $3^{\text{e}}$ chiffre est un $6\ge 5$, donc on prend $0{,}67$.`],
        check: { options: [r`$0{,}66$ et $0{,}67$`, r`$0{,}66$ et $0{,}66$`, r`$0{,}67$ et $0{,}67$`, r`$0{,}6$ et $0{,}7$`], correct: 0 },
      },
    ],
  },
};
