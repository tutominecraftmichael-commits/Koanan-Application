/**
 * « Exercices type devoir » des mini-leçons de maths de 2nde (fondateur, 2026-12-13).
 * Une entrée par mini-leçon : { id de la mini-leçon → exercice }. Chargé avec le paquet seconde_maths.
 * Règles : données NOUVELLES (jamais celles de la fiche), énoncé autonome, chaque résultat recalculé,
 * puis `npm run check:cours`.
 */
import type { DevoirExercise } from '../../lib/curriculum/types';

const L01 = 'seconde_c_maths_geometrie_l01_vecteurs_points';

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
};
