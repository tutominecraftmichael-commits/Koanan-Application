/**
 * « Exercices type devoir » des mini-leçons de maths de 2nde (fondateur, 2026-12-13).
 * Une entrée par mini-leçon : { id de la mini-leçon → exercice }. Chargé avec le paquet seconde_maths.
 * Règles : données NOUVELLES (jamais celles de la fiche), énoncé autonome, chaque résultat recalculé,
 * puis `npm run check:cours`.
 */
import type { DevoirExercise } from '../../lib/curriculum/types';

const L01 = 'seconde_c_maths_geometrie_l01_vecteurs_points';
const G = 'seconde_c_maths_geometrie';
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
};
