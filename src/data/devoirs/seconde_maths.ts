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
};
