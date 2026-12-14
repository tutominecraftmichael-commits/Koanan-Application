import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from './_helpers';
import { courbe, droiteNum, plan } from './_figures';

const C2 = 'lmd_entd_l2_analyse_convexe_ch2';

// Parabole y = x² échantillonnée (pour l’épigraphe).
const PARABOLE: [number, number][] = Array.from({ length: 25 }, (_, i) => {
  const x = -3 + i * 0.25;
  return [x, x * x];
});

const FIG = {
  convexe: plan(
    'Ensemble convexe et ensemble non convexe',
    'À gauche, tout segment entre deux points reste dans l’ensemble : il est convexe. À droite, le segment [x, y] sort de l’ensemble en forme de C : il n’est pas convexe.',
    {
      xMin: 0, xMax: 14, yMin: 0, yMax: 6.5, pas: 0, axes: false,
      zones: [
        { pts: [[1, 1], [4, 0.5], [6, 2.5], [5, 5.5], [2, 5.5], [0.5, 3]], color: 'blue', label: 'convexe', labelAt: [3.6, 1.4] },
        { pts: [[8, 0.5], [13, 0.5], [13, 2], [9.6, 2], [9.6, 4.2], [13, 4.2], [13, 5.7], [8, 5.7]], color: 'orange', label: 'non convexe', labelAt: [8.9, 6.3] },
      ],
      segments: [
        { a: [1.6, 2], b: [4.6, 4.6], color: 'green' },
        { a: [12, 1.2], b: [12, 5], color: 'red', dashed: true },
      ],
      points: [
        { at: [1.6, 2], label: 'x', color: 'green', dx: -14, dy: 4 },
        { at: [4.6, 4.6], label: 'y', color: 'green' },
        { at: [12, 1.2], label: 'x', color: 'red' },
        { at: [12, 5], label: 'y', color: 'red' },
      ],
      textes: [{ at: [12.2, 3.2], text: 'sort !', color: 'red', bold: true }],
    },
  ),
  triangle: plan(
    'Le triangle budgétaire, intersection de trois demi-plans',
    'x ≥ 0, y ≥ 0 et x + y ≤ 10 : le mélange z de A = (2 ; 6) et B = (8 ; 2) pour t = 1 ÷ 4 vaut (3,5 ; 5) et reste dans le triangle.',
    {
      xMin: 0, xMax: 11, yMin: 0, yMax: 11, pas: 1,
      zones: [{ pts: [[0, 0], [10, 0], [0, 10]], color: 'blue' }],
      droites: [{ a: 1, b: 1, c: 10, color: 'violet', label: 'x + y = 10', labelAt: [7.4, 4.4] }],
      segments: [{ a: [2, 6], b: [8, 2], color: 'green' }],
      points: [
        { at: [2, 6], label: 'A', color: 'green' },
        { at: [8, 2], label: 'B', color: 'green' },
        { at: [3.5, 5], label: 'z = (3,5 ; 5)', color: 'orange', dx: -40, dy: 22 },
      ],
    },
  ),
  union: droiteNum(
    'Une union d’intervalles n’est pas convexe',
    '1 et 3 appartiennent à [0 ; 1] ∪ [3 ; 4], mais leur milieu 2 n’y appartient pas.',
    {
      min: -1, max: 5,
      intervalles: [
        { from: 0, to: 1, color: 'blue' },
        { from: 3, to: 4, color: 'blue' },
      ],
      points: [
        { x: 1, color: 'blue', label: '1' },
        { x: 3, color: 'blue', label: '3' },
        { x: 2, color: 'red', hollow: true, label: '2 : absent', below: 'milieu' },
      ],
    },
  ),
  zone: plan(
    'Construire une zone admissible',
    'x ≥ 0, y ≥ 0, x + y ≤ 6 et x + 3y ≤ 12 : on trace les deux frontières, l’origine vérifie les deux inégalités, on garde l’intersection. Sommets : (0 ; 0), (6 ; 0), (3 ; 3) et (0 ; 4).',
    {
      xMin: 0, xMax: 12.5, yMin: 0, yMax: 7, pas: 1,
      zones: [{ pts: [[0, 0], [6, 0], [3, 3], [0, 4]], color: 'green', label: 'zone admissible', labelAt: [2.2, 1.6] }],
      droites: [
        { a: 1, b: 1, c: 6, color: 'blue', label: 'x + y = 6', labelAt: [1.9, 5.3] },
        { a: 1, b: 3, c: 12, color: 'violet', label: 'x + 3y = 12', labelAt: [9.4, 1.4] },
      ],
      points: [
        { at: [0, 0], label: 'O testé', color: 'slate' },
        { at: [3, 3], label: '(3 ; 3)', color: 'green' },
      ],
    },
  ),
  enveloppe: plan(
    'Enveloppe convexe d’un ensemble de points',
    'L’enveloppe convexe des cinq points est le quadrilatère formé par les quatre points extérieurs ; le point intérieur (4 ; 3) est un mélange des autres.',
    {
      xMin: 0, xMax: 8, yMin: 0, yMax: 7, pas: 1,
      zones: [{ pts: [[1, 1], [6, 0.5], [7, 4], [3, 6]], color: 'violet' }],
      points: [
        { at: [1, 1], color: 'violet' },
        { at: [6, 0.5], color: 'violet' },
        { at: [7, 4], color: 'violet' },
        { at: [3, 6], color: 'violet' },
        { at: [4, 3], label: 'intérieur', color: 'orange' },
      ],
    },
  ),
  polytope: plan(
    'Un polytope : fermé et borné',
    'La zone x ≥ 0, y ≥ 0, 2x + y ≤ 8 est le triangle de sommets (0 ; 0), (4 ; 0) et (0 ; 8) : compacte, elle garantit l’existence d’un optimum pour un coût continu.',
    {
      xMin: 0, xMax: 6, yMin: 0, yMax: 9, pas: 1,
      zones: [{ pts: [[0, 0], [4, 0], [0, 8]], color: 'blue', label: 'polytope', labelAt: [1.3, 2.4] }],
      droites: [{ a: 2, b: 1, c: 8, color: 'violet', label: '2x + y = 8', labelAt: [3.8, 3] }],
    },
  ),
  corde: courbe(
    'Une fonction convexe reste sous ses cordes',
    'Pour f(x) = x², entre −1 et 3 : au milieu x = 1, la courbe vaut 1 alors que la corde vaut 5.',
    {
      xMin: -2, xMax: 4, yMin: -1, yMax: 16, xStep: 1, yStep: 2,
      curves: [
        { label: 'y = x²', color: 'blue', pieces: [{ expr: 'x^2', from: -2, to: 4 }] },
        { label: 'corde', color: 'orange', pieces: [{ expr: '2x+3', from: -1, to: 3 }] },
      ],
      points: [
        { x: -1, y: 1, color: 'orange' },
        { x: 3, y: 9, color: 'orange' },
        { x: 1, y: 1, label: 'f(1) = 1', color: 'blue' },
        { x: 1, y: 5, label: 'corde : 5', color: 'orange' },
      ],
    },
  ),
  concave: courbe(
    'Une fonction concave reste au-dessus de ses cordes',
    'Pour √x, entre 1 et 9, la courbe passe au-dessus de la corde : rendements décroissants.',
    {
      xMin: 0, xMax: 10, yMin: 0, yMax: 4, xStep: 1, yStep: 1,
      curves: [
        { label: 'y = √x', color: 'green', pieces: [{ expr: 'sqrt(x)', from: 0, to: 10 }] },
        { label: 'corde', color: 'orange', pieces: [{ expr: '0.25x+0.75', from: 1, to: 9 }] },
      ],
      points: [
        { x: 1, y: 1, color: 'orange' },
        { x: 9, y: 3, color: 'orange' },
      ],
    },
  ),
  epigraphe: plan(
    'L’épigraphe : la région au-dessus du graphe',
    'L’épigraphe de x² (zone colorée) est un ensemble convexe : x² est une fonction convexe.',
    {
      xMin: -3, xMax: 3, yMin: 0, yMax: 9, pas: 1,
      zones: [{ pts: PARABOLE, color: 'blue', label: 'épigraphe : s ≥ x²', labelAt: [0, 6] }],
      points: [{ at: [0, 0], label: 'y = x²', color: 'blue', dx: 10, dy: -4 }],
    },
  ),
  tangente: courbe(
    'La courbe est au-dessus de ses tangentes',
    'Pour f(x) = x², la tangente en x = 1 est y = 2x − 1 : elle minore f partout.',
    {
      xMin: -2, xMax: 4, yMin: -3, yMax: 12, xStep: 1, yStep: 2,
      curves: [
        { label: 'y = x²', color: 'blue', pieces: [{ expr: 'x^2', from: -2, to: 3.5 }] },
        { label: 'y = 2x − 1', color: 'violet', pieces: [{ expr: '2x-1', from: -1, to: 4 }] },
      ],
      points: [{ x: 1, y: 1, label: 'contact (1 ; 1)', color: 'violet' }],
    },
  ),
  niveaux: plan(
    'Courbes de niveau d’une fonction strictement convexe',
    'Les niveaux de (x − 8)² + (y − 6)² sont des cercles centrés en (8 ; 6) : le gradient y est nul, c’est le minimum global.',
    {
      xMin: 0, xMax: 14, yMin: 0, yMax: 12, pas: 2,
      cercles: [
        { c: [8, 6], r: 1, color: 'blue' },
        { c: [8, 6], r: 2, color: 'blue' },
        { c: [8, 6], r: 3, color: 'blue' },
        { c: [8, 6], r: 4, color: 'blue', dashed: true },
      ],
      points: [{ at: [8, 6], label: 'minimum (8 ; 6)', color: 'green' }],
    },
  ),
  maximum: courbe(
    'Le maximum de deux fonctions convexes',
    '|x| est le maximum des droites y = x et y = −x : la partie haute (en bleu) est convexe.',
    {
      xMin: -4, xMax: 4, yMin: -4, yMax: 4, xStep: 1, yStep: 1,
      curves: [
        { label: 'y = x', color: 'slate', pieces: [{ expr: 'x', from: -4, to: 4 }] },
        { label: 'y = −x', color: 'slate', pieces: [{ expr: '-x', from: -4, to: 4 }] },
        { label: 'y = |x|', color: 'blue', pieces: [{ expr: 'abs(x)', from: -4, to: 4 }] },
      ],
    },
  ),
  jensen: courbe(
    'Jensen : f(moyenne) ≤ moyenne des f',
    'Coût x², charges 2 et 8 : la charge moyenne 5 coûte 25, alors que le coût moyen vaut 34 (milieu de la corde).',
    {
      xMin: 0, xMax: 9, yMin: 0, yMax: 80, xStep: 1, yStep: 10,
      curves: [
        { label: 'y = x²', color: 'blue', pieces: [{ expr: 'x^2', from: 0, to: 8.9 }] },
        { label: 'corde', color: 'orange', pieces: [{ expr: '10x-16', from: 2, to: 8 }] },
      ],
      points: [
        { x: 2, y: 4, color: 'orange' },
        { x: 8, y: 64, color: 'orange' },
        { x: 5, y: 25, label: 'f(5) = 25', color: 'blue' },
        { x: 5, y: 34, label: 'coût moyen 34', color: 'orange' },
      ],
    },
  ),
};

// ==========================================================================
// CHAPITRE 2 : ENSEMBLES CONVEXES ET FONCTIONS CONVEXES
// ==========================================================================
export const ANALYSE_CONVEXE_CH2: CurriculumChapter = {
  id: C2,
  subjectId: 'lmd_analyse_convexe',
  gradeLevel: 'lmd_entd_l2',
  order: 2,
  title: 'Chapitre 2 — Ensembles convexes et fonctions convexes',
  summary:
    "Reconnaître un ensemble convexe (segments, demi-plans, polyèdres, enveloppe convexe), vérifier qu’une fonction est convexe par la définition, la dérivée seconde ou la hessienne, et utiliser les opérations qui conservent la convexité, l’inégalité de Jensen et la forte convexité.",
  contentVersion: 2,
  source: 'ENTD L2 — Analyse convexe et optimisation, chapitre 2',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p1`,
      order: 1,
      title: 'Combinaisons convexes et ensembles convexes',
      summary:
        "Calculer une combinaison convexe, reconnaître un ensemble convexe, savoir que les demi-plans et les intersections sont convexes, et repérer les ensembles non convexes (unions, décisions entières).",
      conceptExplanation:
        "Une combinaison convexe de deux points A et B est un point (1 − t)A + tB avec t compris entre 0 et 1 : t = 0 donne A, t = 1 donne B, et les valeurs intermédiaires parcourent le segment [A, B]. Exemple : A = (2 ; 6), B = (8 ; 2) et t = 1 ÷ 4 donnent (3 ÷ 4)(2 ; 6) + (1 ÷ 4)(8 ; 2) = (3,5 ; 5). Plus généralement, une combinaison convexe de plusieurs points utilise des poids positifs dont la somme vaut 1 : c’est un mélange, comme une répartition de budget en pourcentages.\n\n" +
        "Un ensemble C est convexe si, pour tous points x et y de C, tout le segment [x, y] reste dans C : on ne sort jamais de C en allant en ligne droite d’un point à un autre. Un demi-plan ax + by ≤ c est convexe, car une inégalité linéaire est conservée par mélange. Une intersection quelconque d’ensembles convexes est convexe : c’est pourquoi un ensemble de contraintes linéaires (budget, capacités, positivité) définit toujours un ensemble convexe. Le triangle budgétaire x ≥ 0, y ≥ 0, x + y ≤ 10, de sommets (0 ; 0), (10 ; 0) et (0 ; 10), est l’intersection de trois demi-plans : il est convexe.\n\n" +
        "Une union de convexes n’est en général pas convexe : [0 ; 1] ∪ [3 ; 4] contient 1 et 3 mais pas leur milieu 2. De même, les décisions entières (nombre de serveurs, de véhicules) brisent la convexité : on ne peut pas acheter 2,5 serveurs, et l’ensemble {0 ; 2} n’est pas convexe. Les boules d’une norme sont convexes. Pour dessiner une zone admissible, on trace chaque droite frontière, on teste un point (souvent l’origine) pour choisir le bon côté, puis on garde l’intersection.",
      formulas: [
        { name: 'Combinaison convexe', formula: 'z = (1-t)\\,A + t\\,B, \\qquad t \\in [0, 1]' },
        { name: 'Ensemble convexe', formula: '\\forall x, y \\in C,\\ \\forall t \\in [0,1] : \\ (1-t)x + ty \\in C' },
      ],
      keyRule:
        "C est convexe si tout segment entre deux de ses points reste dans C ; demi-plans, boules et intersections de convexes sont convexes, mais pas les unions ni les ensembles de décisions entières.",
      workedExample: {
        title: 'Vérifier qu’un mélange reste admissible',
        statement:
          "Dans le triangle budgétaire x ≥ 0, y ≥ 0, x + y ≤ 10, on prend A = (2 ; 6) et B = (8 ; 2). Calculer le point de paramètre t = 1 ÷ 4 et vérifier qu’il est admissible.",
        methodSteps: [
          "z = (3 ÷ 4) × (2 ; 6) + (1 ÷ 4) × (8 ; 2) = (1,5 + 2 ; 4,5 + 0,5) = (3,5 ; 5).",
          "Positivité : 3,5 ≥ 0 et 5 ≥ 0.",
          "Budget : 3,5 + 5 = 8,5 ≤ 10.",
        ],
        conclusion:
          "Le mélange est admissible, comme l’annonce la convexité du triangle : tout mélange de deux plans admissibles reste admissible.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Combinaison',
          stepTheme: 'Mélanger deux points',
          stepTitle: 'Calculer une combinaison convexe',
          paragraphText:
            "Une combinaison convexe de A et B est (1 − t)A + tB avec t entre 0 et 1.\n" +
            "• **t = 0** donne A, **t = 1** donne B, **t = 1 ÷ 2** le milieu.\n" +
            "• **Exemple** : A = (2 ; 6), B = (8 ; 2), t = 1 ÷ 4 donne (3,5 ; 5).\n" +
            "• **Plusieurs points** : poids positifs de somme 1.",
          formula: { name: 'Combinaison convexe', formula: 'z = (1-t)A + tB, \\quad t \\in [0,1]' },
          exercise: qcm(
            `${C2}_p1_q1`,
            "Pour A = (0 ; 3), B = (9 ; 6) et t = 1 ÷ 3, quel est le point (1 − t)A + tB ?",
            ['(3 ; 4)', '(6 ; 5)', '(4,5 ; 4,5)', '(3 ; 5)'],
            0,
            "(2 ÷ 3) × (0 ; 3) + (1 ÷ 3) × (9 ; 6) = (0 + 3 ; 2 + 2) = (3 ; 4).",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Convexe',
          stepTheme: 'Le segment reste dedans',
          stepTitle: 'Définir un ensemble convexe',
          paragraphText:
            "C est convexe si, pour tous x et y de C, le segment [x, y] est inclus dans C.\n" +
            "• **Image** : on ne sort jamais de C en allant tout droit d’un point à un autre.\n" +
            "• **Exemples** : demi-plan, droite, boule, triangle budgétaire.\n" +
            "• **Contre-exemple** : une couronne ou un ensemble en forme de croissant.",
          visualSchema: FIG.convexe,
          exercise: trou(
            `${C2}_p1_q2`,
            "Un ensemble est convexe lorsque le ___ joignant deux quelconques de ses points reste entièrement dans l’ensemble.",
            ['segment', 'cercle', 'gradient', 'sommet'],
            0,
            "La définition porte sur le segment [x, y] : tous les points (1 − t)x + ty, t entre 0 et 1, doivent appartenir à l’ensemble.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Intersection',
          stepTheme: 'Contraintes empilées',
          stepTitle: 'Utiliser l’intersection de convexes',
          paragraphText:
            "Une intersection quelconque de convexes est convexe.\n" +
            "• **Demi-plan** ax + by ≤ c : convexe.\n" +
            "• **Conséquence** : un ensemble défini par des contraintes linéaires est convexe.\n" +
            "• **Triangle budgétaire** : intersection de x ≥ 0, y ≥ 0 et x + y ≤ 10.",
          visualSchema: FIG.triangle,
          exercise: vraiFaux(
            `${C2}_p1_q3`,
            "Vrai ou faux : l’ensemble des plans (x, y) vérifiant x ≥ 0, y ≥ 0, x + 2y ≤ 12 et 3x + y ≤ 15 est convexe.",
            true,
            "C’est l’intersection de quatre demi-plans, tous convexes ; une intersection de convexes est convexe.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Unions',
          stepTitle: 'Se méfier des unions',
          paragraphText:
            "Une union de convexes n’est en général pas convexe.\n" +
            "• **Exemple** : [0 ; 1] ∪ [3 ; 4] contient 1 et 3 mais pas leur milieu 2.\n" +
            "• **Méthode** : pour prouver la non-convexité, il suffit d’exhiber deux points et un point du segment hors de l’ensemble.",
          visualSchema: FIG.union,
          exercise: qcm(
            `${C2}_p1_q4`,
            "Pourquoi l’ensemble [−2 ; 0] ∪ [5 ; 6] n’est-il pas convexe ?",
            [
              "Il contient 0 et 5 mais pas 2,5, situé sur leur segment",
              "Il n’est pas borné",
              "Il contient des nombres négatifs",
              "Il n’est pas fermé",
            ],
            0,
            "0 et 5 appartiennent à l’ensemble, mais leur milieu 2,5 n’y est pas : un segment sort de l’ensemble.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Décisions entières',
          stepTitle: 'Repérer les décisions entières',
          paragraphText:
            "Les décisions entières brisent la convexité.\n" +
            "• **Exemple** : on ne peut pas acheter 2,5 serveurs.\n" +
            "• **L’ensemble {0 ; 2}** contient 0 et 2 mais pas 1.\n" +
            "• **Conséquence** : les outils convexes ne s’appliquent qu’à la version continue du problème (relaxation).",
          exercise: vraiFaux(
            `${C2}_p1_q5`,
            "Vrai ou faux : l’ensemble des nombres entiers de véhicules {0 ; 1 ; 2 ; 3} est un ensemble convexe de ℝ.",
            false,
            "1 et 2 sont dans l’ensemble mais pas 1,5 : un ensemble de valeurs entières isolées n’est pas convexe.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Zone',
          stepTheme: 'Dessiner',
          stepTitle: 'Construire une zone admissible',
          paragraphText:
            "Pour dessiner une zone définie par des inégalités linéaires :\n" +
            "• **Tracer** chaque droite frontière (par deux points, souvent les intersections avec les axes).\n" +
            "• **Tester** un point simple, souvent l’origine, pour choisir le bon côté.\n" +
            "• **Garder** l’intersection des côtés retenus ; les sommets sont les intersections de deux frontières.",
          visualSchema: FIG.zone,
          exercise: qcm(
            `${C2}_p1_q6`,
            "Quels sont les sommets de la zone x ≥ 0, y ≥ 0, 3x + y ≤ 9 ?",
            ['(0 ; 0), (3 ; 0) et (0 ; 9)', '(0 ; 0), (9 ; 0) et (0 ; 3)', '(0 ; 0), (3 ; 0) et (0 ; 3)', '(3 ; 9), (0 ; 0) et (9 ; 3)'],
            0,
            "La droite 3x + y = 9 coupe l’axe des x en x = 3 et l’axe des y en y = 9 ; avec l’origine, cela donne le triangle de sommets (0 ; 0), (3 ; 0), (0 ; 9).",
          ),
        },
        relierStep(
          7,
          'les ensembles convexes',
          "Certains ensembles sont convexes, d’autres non.\nAvant de continuer, vérifie que tu sais relier chaque ensemble à son statut, de tête.",
          relier(
            `${C2}_p1_relier`,
            "Convexité : relie chaque ensemble à son statut.",
            [
              ['Demi-plan ax + by ≤ c', 'Convexe'],
              ['Intersection de convexes', 'Toujours convexe'],
              ['Union de deux intervalles disjoints', 'Non convexe'],
              ['Ensemble de décisions entières', 'Non convexe en général'],
            ],
            "Les contraintes linéaires et leurs intersections donnent des convexes ; les unions disjointes et les valeurs entières non.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p2`,
      order: 2,
      title: 'Polyèdres, enveloppe convexe et existence',
      summary:
        "Écrire un polyèdre sous la forme Ax ≤ b, vérifier qu’un point est admissible, comprendre l’enveloppe convexe et relier compacité, convexité et existence d’un optimum.",
      conceptExplanation:
        "Un demi-espace de ℝⁿ est un ensemble {x : aᵀx ≤ b}, avec a non nul. Un polyèdre est une intersection finie de demi-espaces : il s’écrit P = {x : Ax ≤ b}, où chaque ligne de A et de b correspond à une contrainte. Un polytope est un polyèdre borné. Un polyèdre est convexe (intersection de convexes) et fermé (inégalités larges sur des fonctions continues).\n\n" +
        "Exemple : un service mobilise trois ressources x = (x₁, x₂, x₃) sous deux contraintes de capacité 2x₁ + x₂ + x₃ ≤ 12 et x₁ + 3x₂ + 2x₃ ≤ 18. Le point (2 ; 2 ; 2) utilise 8 unités de la première capacité et 12 de la seconde : il est admissible, avec des marges de 4 et 6. Pour vérifier un point, on calcule Ax ligne par ligne et on compare à b.\n\n" +
        "L’enveloppe convexe d’un ensemble S est le plus petit convexe contenant S ; c’est l’ensemble de toutes les combinaisons convexes de points de S. L’enveloppe convexe de trois points non alignés est le triangle qu’ils forment : tout point du triangle budgétaire s’écrit comme un mélange de ses trois sommets.\n\n" +
        "Un polytope non vide est compact (fermé et borné) : une fonction continue y atteint son minimum et son maximum (Weierstrass). La convexité de l’ensemble ne garantit pas à elle seule l’unicité : la fonction nulle a une infinité de minimiseurs. Exemple de vérification : la zone x ≥ 0, y ≥ 0, 2x + y ≤ 8 est le triangle de sommets (0 ; 0), (4 ; 0) et (0 ; 8) ; elle est convexe et compacte.",
      formulas: [
        { name: 'Polyèdre', formula: 'P = \\{ x \\in \\mathbb{R}^n : A x \\le b \\}' },
        { name: 'Enveloppe convexe', formula: '\\operatorname{conv}(S) = \\Big\\{ \\sum_i \\lambda_i x_i : x_i \\in S,\\ \\lambda_i \\ge 0,\\ \\sum_i \\lambda_i = 1 \\Big\\}' },
      ],
      keyRule:
        "Polyèdre = intersection finie de demi-espaces, Ax ≤ b : il est convexe et fermé ; borné, c’est un polytope compact, sur lequel toute fonction continue atteint ses extrema.",
      workedExample: {
        title: 'Vérifier un point dans un polyèdre',
        statement:
          "Les contraintes sont 2x₁ + x₂ + x₃ ≤ 12 et x₁ + 3x₂ + 2x₃ ≤ 18. Le point (2 ; 2 ; 2) est-il admissible ? Quelles marges reste-t-il ?",
        methodSteps: [
          "Première ligne : 2 × 2 + 2 + 2 = 8 ≤ 12, marge 4.",
          "Seconde ligne : 2 + 3 × 2 + 2 × 2 = 12 ≤ 18, marge 6.",
          "Les deux contraintes sont respectées (et l’on suppose les quantités positives).",
        ],
        conclusion:
          "Le point est admissible ; aucune contrainte n’est saturée, il est donc à l’intérieur du polyèdre.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Polyèdre',
          stepTheme: 'Ax ≤ b',
          stepTitle: 'Définir demi-espace, polyèdre et polytope',
          paragraphText:
            "Les ensembles linéaires de l’optimisation :\n" +
            "• **Demi-espace** : {x : aᵀx ≤ b}, a non nul.\n" +
            "• **Polyèdre** : intersection finie de demi-espaces, écrite Ax ≤ b.\n" +
            "• **Polytope** : polyèdre borné.\n" +
            "• **Propriétés** : convexe et fermé.",
          formula: { name: 'Polyèdre', formula: 'P = \\{ x : Ax \\le b \\}' },
          exercise: trou(
            `${C2}_p2_q1`,
            "Un polyèdre borné, comme un triangle ou un carré, s’appelle un ___.",
            ['polytope', 'demi-espace', 'cône', 'hyperplan'],
            0,
            "Un polyèdre est une intersection finie de demi-espaces ; lorsqu’il est borné, on parle de polytope.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Admissible',
          stepTheme: 'Ligne par ligne',
          stepTitle: 'Vérifier qu’un point est admissible',
          paragraphText:
            "Pour savoir si x appartient à {Ax ≤ b} :\n" +
            "• **Calculer** chaque ligne de Ax.\n" +
            "• **Comparer** à la composante correspondante de b.\n" +
            "• **Marge** : b moins la ligne ; une marge nulle signifie une contrainte saturée.",
          exercise: qcm(
            `${C2}_p2_q2`,
            "Les contraintes sont x₁ + 2x₂ ≤ 10 et 3x₁ + x₂ ≤ 9. Le point (2 ; 3) est-il admissible ?",
            [
              "Oui : 8 ≤ 10 et 9 ≤ 9, la seconde contrainte est saturée",
              "Non : la première contrainte est violée",
              "Non : la seconde contrainte est violée",
              "Oui : les deux contraintes ont une marge positive",
            ],
            0,
            "2 + 2 × 3 = 8 ≤ 10 (marge 2) et 3 × 2 + 3 = 9 ≤ 9 (marge nulle) : le point est admissible et sur la frontière de la seconde contrainte.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Enveloppe',
          stepTheme: 'Le plus petit convexe',
          stepTitle: 'Comprendre l’enveloppe convexe',
          paragraphText:
            "L’enveloppe convexe de S est le plus petit convexe contenant S.\n" +
            "• **Description** : toutes les combinaisons convexes de points de S.\n" +
            "• **Trois points non alignés** : leur enveloppe est le triangle qu’ils forment.\n" +
            "• **Interprétation** : tous les mélanges possibles de quelques plans de référence.",
          visualSchema: FIG.enveloppe,
          exercise: qcm(
            `${C2}_p2_q3`,
            "Quelle est l’enveloppe convexe des quatre points (0 ; 0), (5 ; 0), (5 ; 5) et (0 ; 5) ?",
            [
              "Le carré plein de côté 5",
              "Les quatre points seuls",
              "Le bord du carré seulement",
              "La droite passant par (0 ; 0) et (5 ; 5)",
            ],
            0,
            "Toute combinaison convexe des quatre sommets est dans le carré plein, et tout point du carré plein s’obtient ainsi : c’est le plus petit convexe contenant ces points.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Existence',
          stepTheme: 'Polytope compact',
          stepTitle: 'Relier polytope et existence',
          paragraphText:
            "Un polytope non vide est compact : fermé et borné.\n" +
            "• **Weierstrass** : toute fonction continue y atteint son minimum et son maximum.\n" +
            "• **Exemple** : la zone x ≥ 0, y ≥ 0, 2x + y ≤ 8 est un triangle compact.\n" +
            "• **Sans borne** (quadrant entier), l’existence n’est plus garantie.",
          visualSchema: FIG.polytope,
          exercise: vraiFaux(
            `${C2}_p2_q4`,
            "Vrai ou faux : une fonction continue de coût admet forcément un minimum sur le polyèdre non borné {x ≥ 0, y ≥ 0}.",
            false,
            "Le quadrant n’est pas borné, donc pas compact ; par exemple f(x, y) = e⁻ˣ n’y atteint pas son infimum 0.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Convexe ne veut pas dire unique',
          stepTitle: 'Ne pas confondre existence et unicité',
          paragraphText:
            "Un ensemble convexe et compact garantit l’existence, pas l’unicité.\n" +
            "• **Exemple** : la fonction nulle a tous les points comme minimiseurs.\n" +
            "• **Une fonction linéaire** sur un polytope peut être minimale sur tout un côté.\n" +
            "• **L’unicité** demande une fonction strictement convexe.",
          exercise: qcm(
            `${C2}_p2_q5`,
            "On minimise f(x, y) = x + y sur le triangle de sommets (0 ; 6), (6 ; 0) et (6 ; 6). Que peut-on dire des minimiseurs ?",
            [
              "Il y en a une infinité : tout le côté joignant (0 ; 6) et (6 ; 0)",
              "Il y en a un seul : (0 ; 6)",
              "Il n’y en a aucun",
              "Il y en a un seul : (6 ; 6)",
            ],
            0,
            "Sur le côté x + y = 6, f vaut 6, et partout ailleurs dans le triangle x + y > 6 : tout ce côté est formé de minimiseurs. Existence ne veut pas dire unicité.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Tout assembler',
          stepTitle: 'Analyser une zone de décision',
          paragraphText:
            "Démarche complète sur une zone linéaire :\n" +
            "• **Écrire** les contraintes sous la forme Ax ≤ b.\n" +
            "• **Conclure** : polyèdre, donc convexe et fermé.\n" +
            "• **Vérifier** qu’il est borné : c’est alors un polytope compact.\n" +
            "• **En déduire** l’existence d’un optimum pour un coût continu.",
          exercise: qcm(
            `${C2}_p2_q6`,
            "Une zone est définie par x ≥ 0, y ≥ 0, x + y ≤ 20 et x ≤ 15. Quelle conclusion est correcte pour un coût continu ?",
            [
              "La zone est un polytope compact : le minimum existe",
              "La zone n’est pas convexe : on ne peut rien dire",
              "La zone n’est pas bornée : le minimum peut ne pas exister",
              "Le minimum est forcément unique",
            ],
            0,
            "Intersection finie de demi-plans, donc polyèdre convexe et fermé ; 0 ≤ x ≤ 15 et 0 ≤ y ≤ 20 le bornent : c’est un compact, Weierstrass s’applique.",
          ),
        },
        relierStep(
          7,
          'les polyèdres',
          "Chaque objet linéaire a sa définition.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C2}_p2_relier`,
            "Polyèdres : relie chaque notion à sa définition.",
            [
              ['Demi-espace', 'Ensemble aᵀx ≤ b'],
              ['Polyèdre', 'Intersection finie de demi-espaces'],
              ['Polytope', 'Polyèdre borné'],
              ['Enveloppe convexe', 'Plus petit convexe contenant S'],
            ],
            "Demi-espaces et polyèdres décrivent les contraintes linéaires ; un polytope est compact ; l’enveloppe convexe rassemble tous les mélanges.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p3`,
      order: 3,
      title: 'Fonctions convexes et concaves',
      summary:
        "Définir une fonction convexe ou concave, interpréter l’inégalité de la corde, distinguer convexité et monotonie, et relier convexité, épigraphe et ensembles de sous-niveau.",
      conceptExplanation:
        "Soit C un ensemble convexe. Une fonction f définie sur C est convexe si, pour tous x et y de C et tout t entre 0 et 1, f((1 − t)x + ty) ≤ (1 − t)f(x) + tf(y). Elle est strictement convexe si l’inégalité est stricte pour x ≠ y et t strictement entre 0 et 1. Géométriquement, la courbe est sous chacune de ses cordes. Exemple : pour f(x) = x², entre 1 et 4, la valeur au milieu f(2,5) = 6,25 est inférieure à la moyenne des valeurs (1 + 16) ÷ 2 = 8,5. Preuve pour x² : (1 − t)x² + ty² − ((1 − t)x + ty)² = t(1 − t)(x − y)² ≥ 0. Économiquement, la convexité traduit souvent un coût marginal croissant.\n\n" +
        "f est concave si −f est convexe : la courbe est au-dessus de ses cordes, et l’on parle de rendements décroissants. Maximiser une fonction concave revient à minimiser son opposée, qui est convexe.\n\n" +
        "Convexe ne veut pas dire croissante : x² est convexe, décroissante puis croissante ; e⁻ˣ est convexe et décroissante ; ln x est concave et croissante ; une fonction affine est à la fois convexe et concave. La convexité dépend aussi du domaine : 1 ÷ x est convexe sur ]0, +∞[ et concave sur ]−∞, 0[.\n\n" +
        "Deux ensembles relient fonctions et ensembles convexes. L’ensemble de sous-niveau {x : f(x) ≤ α} d’une fonction convexe est convexe : une contrainte « coût ≤ budget » avec un coût convexe définit une zone convexe. L’épigraphe, ensemble des points (x, s) tels que s ≥ f(x), est la région au-dessus du graphe ; f est convexe si et seulement si son épigraphe est convexe. Attention : un sous-niveau convexe ne suffit pas à prouver que f est convexe.",
      formulas: [
        { name: 'Fonction convexe', formula: 'f((1-t)x + ty) \\le (1-t) f(x) + t f(y), \\quad t \\in [0,1]' },
        { name: 'Épigraphe', formula: '\\operatorname{epi}(f) = \\{ (x, s) : s \\ge f(x) \\}' },
      ],
      keyRule:
        "f est convexe si la courbe reste sous ses cordes ; f est concave si −f est convexe ; convexe ne veut pas dire croissante ; f est convexe si et seulement si son épigraphe est convexe.",
      workedExample: {
        title: 'Vérifier l’inégalité de la corde pour x²',
        statement:
          "Pour f(x) = x², x = 1, y = 4 et t = 1 ÷ 2, comparer la valeur de f au milieu avec la moyenne des valeurs.",
        methodSteps: [
          "Milieu : (1 + 4) ÷ 2 = 2,5, donc f(2,5) = 6,25.",
          "Moyenne des valeurs : (f(1) + f(4)) ÷ 2 = (1 + 16) ÷ 2 = 8,5.",
          "6,25 ≤ 8,5 : l’inégalité de la corde est vérifiée.",
          "En général, l’écart vaut t(1 − t)(x − y)², ici (1 ÷ 4) × 9 = 2,25.",
        ],
        conclusion:
          "La courbe de x² est sous sa corde : x² est convexe, et même strictement convexe car l’écart est strictement positif dès que x ≠ y.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Convexe',
          stepTheme: 'Sous la corde',
          stepTitle: 'Définir une fonction convexe',
          paragraphText:
            "f est convexe sur un convexe C si f((1 − t)x + ty) ≤ (1 − t)f(x) + tf(y).\n" +
            "• **Géométrie** : la courbe reste sous ses cordes.\n" +
            "• **Strictement convexe** : inégalité stricte pour x ≠ y et t entre 0 et 1 exclus.\n" +
            "• **Économie** : coût marginal croissant.",
          formula: { name: 'Inégalité de convexité', formula: 'f((1-t)x + ty) \\le (1-t)f(x) + t f(y)' },
          visualSchema: FIG.corde,
          exercise: qcm(
            `${C2}_p3_q1`,
            "Pour f(x) = x², x = 0 et y = 6, que valent f au milieu et la moyenne des valeurs f(0) et f(6) ?",
            ['9 et 18', '18 et 9', '9 et 36', '3 et 18'],
            0,
            "Milieu : 3, donc f(3) = 9 ; moyenne : (0 + 36) ÷ 2 = 18. On a bien 9 ≤ 18 : la courbe est sous la corde.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Concave',
          stepTheme: 'L’opposée',
          stepTitle: 'Définir une fonction concave',
          paragraphText:
            "f est concave si −f est convexe.\n" +
            "• **Géométrie** : la courbe est au-dessus de ses cordes.\n" +
            "• **Économie** : rendements décroissants (gain de visibilité, utilité).\n" +
            "• **Optimisation** : maximiser f concave revient à minimiser −f convexe.",
          visualSchema: FIG.concave,
          exercise: trou(
            `${C2}_p3_q2`,
            "Une fonction f est concave lorsque la fonction ___ est convexe.",
            ['−f', 'f²', '1 ÷ f', 'f + 1'],
            0,
            "Par définition, f est concave si son opposée −f est convexe ; c’est ce qui permet de transformer une maximisation en minimisation.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Forme et sens de variation',
          stepTitle: 'Distinguer convexité et monotonie',
          paragraphText:
            "La convexité décrit la forme, pas le sens de variation.\n" +
            "• **x²** : convexe, décroissante puis croissante.\n" +
            "• **e⁻ˣ** : convexe et décroissante.\n" +
            "• **ln x** : concave et croissante.\n" +
            "• **Affine** : à la fois convexe et concave.",
          exercise: vraiFaux(
            `${C2}_p3_q3`,
            "Vrai ou faux : une fonction convexe est forcément croissante sur tout son domaine.",
            false,
            "e⁻ˣ est convexe et décroissante, x² est décroissante puis croissante : la convexité ne dit rien sur le sens de variation.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Domaine',
          stepTheme: 'Préciser l’intervalle',
          stepTitle: 'Tenir compte du domaine',
          paragraphText:
            "La convexité dépend du domaine.\n" +
            "• **1 ÷ x** : convexe sur ]0, +∞[, concave sur ]−∞, 0[.\n" +
            "• **Le domaine doit être convexe** : la définition utilise des segments.\n" +
            "• **Toujours préciser** l’intervalle sur lequel on affirme la convexité.",
          exercise: qcm(
            `${C2}_p3_q4`,
            "Sur quel intervalle la fonction f(x) = x³ est-elle convexe ?",
            ['[0, +∞[', ']−∞, 0]', 'Sur ℝ tout entier', 'Sur aucun intervalle'],
            0,
            "f″(x) = 6x est positive pour x ≥ 0 et négative pour x ≤ 0 : x³ est convexe sur [0, +∞[ et concave sur ]−∞, 0].",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Sous-niveau',
          stepTheme: 'Coût ≤ budget',
          stepTitle: 'Utiliser les ensembles de sous-niveau',
          paragraphText:
            "Si f est convexe, l’ensemble {x : f(x) ≤ α} est convexe.\n" +
            "• **Application** : une contrainte « coût convexe ≤ budget » définit une zone convexe.\n" +
            "• **Exemple** : x² + y² ≤ 25 est un disque, donc convexe.\n" +
            "• **Réciproque fausse** : des sous-niveaux convexes ne prouvent pas que f est convexe.",
          exercise: vraiFaux(
            `${C2}_p3_q5`,
            "Vrai ou faux : si tous les ensembles de sous-niveau d’une fonction sont convexes, cette fonction est forcément convexe.",
            false,
            "La réciproque est fausse : √|x| a des sous-niveaux qui sont des intervalles (convexes) sans être une fonction convexe.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Épigraphe',
          stepTheme: 'Au-dessus du graphe',
          stepTitle: 'Relier fonction et épigraphe',
          paragraphText:
            "L’épigraphe de f est l’ensemble des points (x, s) tels que s ≥ f(x).\n" +
            "• **Image** : la région située au-dessus du graphe.\n" +
            "• **Équivalence** : f est convexe si et seulement si son épigraphe est convexe.\n" +
            "• **Intérêt** : on passe d’une question sur une fonction à une question sur un ensemble.",
          visualSchema: FIG.epigraphe,
          exercise: trou(
            `${C2}_p3_q6`,
            "Une fonction est convexe si et seulement si son ___, la région située au-dessus de son graphe, est un ensemble convexe.",
            ['épigraphe', 'gradient', 'domaine', 'image'],
            0,
            "L’épigraphe {(x, s) : s ≥ f(x)} est convexe exactement quand f est convexe.",
          ),
        },
        relierStep(
          7,
          'les fonctions convexes',
          "Chaque fonction usuelle a sa forme.\nAvant de continuer, vérifie que tu sais relier chaque fonction à sa nature, de tête.",
          relier(
            `${C2}_p3_relier`,
            "Fonctions usuelles : relie chaque fonction à sa nature.",
            [
              ['e⁻ˣ', 'Convexe et décroissante'],
              ['ln x', 'Concave et croissante'],
              ['ax + b', 'À la fois convexe et concave'],
              ['1 ÷ x sur ]0, +∞[', 'Convexe et décroissante sur ce domaine'],
            ],
            "La convexité décrit la forme de la courbe, indépendamment du sens de variation, et dépend du domaine.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p4`,
      order: 4,
      title: 'Critères différentiels de convexité',
      summary:
        "Prouver la convexité par la dérivée, la dérivée seconde, l’inégalité de la tangente ou la hessienne, et en déduire qu’un point critique d’une fonction convexe est un minimum global.",
      conceptExplanation:
        "Pour une fonction dérivable d’une variable sur un intervalle : f est convexe si et seulement si f′ est croissante. Si f est deux fois dérivable : f est convexe si et seulement si f″ ≥ 0 ; si f″ > 0 partout, f est strictement convexe. La réciproque de ce dernier point est fausse : x⁴ est strictement convexe alors que f″(0) = 0. Exemples : le coût C(q) = 100 + 10q + q² a C″ = 2 > 0, il est strictement convexe (coût marginal croissant) ; le gain G(x) = 80 ln(1 + x) a G″ = −80 ÷ (1 + x)² < 0, il est concave (rendements décroissants).\n\n" +
        "Tableau à retenir : ax + b est convexe et concave ; x², x⁴ et eˣ sont strictement convexes ; 1 ÷ x et −ln x sont strictement convexes sur ]0, +∞[ ; ln x et √x sont concaves ; |x| est convexe mais non dérivable en 0.\n\n" +
        "Inégalité de la tangente : f dérivable est convexe si et seulement si f(y) ≥ f(x) + f′(x)(y − x) pour tous x, y : la courbe est au-dessus de ses tangentes. En plusieurs variables : F(y) ≥ F(x) + ∇F(x) · (y − x). Conséquence majeure : si F est convexe et ∇F(x*) = 0, alors x* est un minimum global ; si F est strictement convexe, ce minimum est unique. Exemple : F(x, y) = (x − 8)² + (y − 6)² a un gradient nul en (8 ; 6), qui est son minimum global.\n\n" +
        "Critère hessien : si F est de classe C² sur un ouvert convexe, F est convexe si et seulement si sa hessienne est semi-définie positive en tout point ; si la hessienne est définie positive partout, F est strictement convexe. Exemple : f(x, y) = x² + xy + 2y² a pour hessienne les lignes (2, 1) et (1, 4) ; a = 2 > 0 et le déterminant vaut 7 > 0 : elle est définie positive, f est strictement convexe. À l’inverse, f(x, y) = xy a une hessienne de valeurs propres 1 et −1 : indéfinie, f n’est pas convexe.",
      formulas: [
        { name: 'Critère de la dérivée seconde', formula: "f'' \\ge 0 \\text{ sur } I \\iff f \\text{ convexe sur } I" },
        { name: 'Inégalité du gradient', formula: 'F(y) \\ge F(x) + \\nabla F(x)^T (y - x)' },
        { name: 'Critère hessien', formula: 'H_F(x) \\succeq 0 \\ \\forall x \\iff F \\text{ convexe}' },
      ],
      keyRule:
        "f″ ≥ 0 ⇔ f convexe ; hessienne semi-définie positive partout ⇔ F convexe ; pour une fonction convexe, un point où le gradient s’annule est un minimum global, unique si la convexité est stricte.",
      workedExample: {
        title: 'Prouver la convexité et trouver le minimum',
        statement:
          "Soit f(x, y) = x² + xy + 2y² − 4x. Montrer que f est strictement convexe et trouver son minimum global.",
        methodSteps: [
          "Hessienne : lignes (2, 1) et (1, 4) ; a = 2 > 0 et 2 × 4 − 1 = 7 > 0 : définie positive, f est strictement convexe.",
          "Gradient : fₓ = 2x + y − 4 et f_y = x + 4y.",
          "f_y = 0 donne x = −4y ; puis 2(−4y) + y − 4 = 0, soit −7y = 4, y = −4 ÷ 7 et x = 16 ÷ 7.",
        ],
        conclusion:
          "Le point (16 ÷ 7 ; −4 ÷ 7) annule le gradient d’une fonction strictement convexe : c’est l’unique minimum global.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Dérivées',
          stepTheme: 'Une variable',
          stepTitle: 'Utiliser f′ et f″',
          paragraphText:
            "Pour une fonction d’une variable sur un intervalle :\n" +
            "• **f′ croissante** ⇔ f convexe.\n" +
            "• **f″ ≥ 0** ⇔ f convexe.\n" +
            "• **f″ > 0** ⇒ f strictement convexe ; réciproque fausse (x⁴, avec f″(0) = 0).\n" +
            "• **Exemple** : C(q) = 100 + 10q + q², C″ = 2.",
          formula: { name: 'Dérivée seconde', formula: "f'' \\ge 0 \\iff f \\text{ convexe}" },
          exercise: qcm(
            `${C2}_p4_q1`,
            "Un coût de production vaut C(q) = 50 + 6q + 3q². Que vaut C″(q) et que conclure ?",
            [
              "C″(q) = 6 > 0 : coût strictement convexe",
              "C″(q) = 6q + 6 : coût convexe pour q positif seulement",
              "C″(q) = 3 : coût concave",
              "C″(q) = 0 : coût affine",
            ],
            0,
            "C′(q) = 6 + 6q et C″(q) = 6 > 0 : le coût est strictement convexe, le coût marginal est croissant.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'exemple',
          stepBadge: 'Tableau',
          stepTheme: 'Fonctions usuelles',
          stepTitle: 'Connaître la nature des fonctions usuelles',
          paragraphText:
            "À connaître par cœur :\n" +
            "• **Strictement convexes** : x², x⁴, eˣ ; 1 ÷ x et −ln x sur ]0, +∞[.\n" +
            "• **Concaves** : ln x, √x.\n" +
            "• **Convexe et concave** : ax + b.\n" +
            "• **|x|** : convexe mais non dérivable en 0.",
          exercise: qcm(
            `${C2}_p4_q2`,
            "Un gain de visibilité vaut G(x) = 40√x pour x > 0. Quelle est la nature de G ?",
            [
              "Concave : G″ est négative, rendements décroissants",
              "Convexe : G″ est positive",
              "Affine",
              "Ni convexe ni concave",
            ],
            0,
            "G′(x) = 20 ÷ √x est décroissante, donc G″ < 0 : G est concave, chaque unité supplémentaire rapporte moins que la précédente.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Tangente',
          stepTheme: 'Au-dessus des tangentes',
          stepTitle: 'Utiliser l’inégalité de la tangente',
          paragraphText:
            "f dérivable est convexe si et seulement si f(y) ≥ f(x) + f′(x)(y − x).\n" +
            "• **Géométrie** : la courbe est au-dessus de chacune de ses tangentes.\n" +
            "• **Plusieurs variables** : F(y) ≥ F(x) + ∇F(x) · (y − x).\n" +
            "• **Conséquence** : la tangente fournit une minoration globale.",
          formula: { name: 'Inégalité du gradient', formula: 'F(y) \\ge F(x) + \\nabla F(x)^T (y-x)' },
          visualSchema: FIG.tangente,
          exercise: qcm(
            `${C2}_p4_q3`,
            "Pour f(x) = x², la tangente en x = 3 est y = 9 + 6(x − 3). Quelle minoration obtient-on pour f(5) ?",
            ['f(5) ≥ 21', 'f(5) ≥ 25', 'f(5) ≥ 15', 'f(5) ≥ 30'],
            0,
            "9 + 6 × (5 − 3) = 21, et en effet f(5) = 25 ≥ 21 : la courbe convexe est au-dessus de sa tangente.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Minimum global',
          stepTheme: 'Gradient nul',
          stepTitle: 'Conclure à un minimum global',
          paragraphText:
            "Pour F convexe et différentiable :\n" +
            "• **Si ∇F(x*) = 0**, alors x* est un minimum global.\n" +
            "• **Si F est strictement convexe**, ce minimum est unique.\n" +
            "• **Exemple** : (x − 8)² + (y − 6)² a son minimum global en (8 ; 6).\n" +
            "• **Sans convexité**, un gradient nul peut être un maximum ou un col.",
          visualSchema: FIG.niveaux,
          exercise: qcm(
            `${C2}_p4_q4`,
            "Quel est le minimum global de la fonction strictement convexe F(x, y) = (x + 2)² + (y − 5)² ?",
            ['(−2 ; 5)', '(2 ; −5)', '(0 ; 0)', '(5 ; −2)'],
            0,
            "∇F = (2(x + 2), 2(y − 5)) s’annule en (−2 ; 5) ; F étant strictement convexe, c’est l’unique minimum global.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Hessienne',
          stepTheme: 'Plusieurs variables',
          stepTitle: 'Appliquer le critère hessien',
          paragraphText:
            "Pour F de classe C² sur un ouvert convexe :\n" +
            "• **Hessienne semi-définie positive partout** ⇔ F convexe.\n" +
            "• **Hessienne définie positive partout** ⇒ F strictement convexe.\n" +
            "• **Exemple** : x² + xy + 2y², lignes (2, 1) et (1, 4), a = 2, déterminant 7 : strictement convexe.",
          formula: { name: 'Critère hessien', formula: 'H_F \\succeq 0 \\iff F \\text{ convexe}' },
          exercise: qcm(
            `${C2}_p4_q5`,
            "La fonction f(x, y) = 2x² + 2xy + y² est-elle strictement convexe ?",
            [
              "Oui : hessienne de lignes (4, 2) et (2, 2), a = 4 > 0 et déterminant 4 > 0",
              "Non : le déterminant de la hessienne est négatif",
              "Non : le terme croisé empêche la convexité",
              "On ne peut pas conclure sans calculer le gradient",
            ],
            0,
            "Hessienne : fₓₓ = 4, fₓ_y = 2, f_yy = 2 ; déterminant 4 × 2 − 2 × 2 = 4 > 0 avec a = 4 > 0 : définie positive, f est strictement convexe.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Hessienne indéfinie',
          stepTitle: 'Reconnaître une fonction non convexe',
          paragraphText:
            "Une hessienne indéfinie en un point suffit à prouver la non-convexité.\n" +
            "• **Exemple** : xy a une hessienne de lignes (0, 1) et (1, 0), de valeurs propres 1 et −1.\n" +
            "• **Conséquence** : un point critique de xy est un col, pas un minimum.\n" +
            "• **Réflexe** : vérifier la hessienne avant de conclure à un minimum global.",
          exercise: vraiFaux(
            `${C2}_p4_q6`,
            "Vrai ou faux : la fonction f(x, y) = x² − 3y² est convexe sur ℝ².",
            false,
            "Sa hessienne a pour lignes (2, 0) et (0, −6) : les valeurs propres 2 et −6 sont de signes opposés, elle est indéfinie, donc f n’est pas convexe.",
          ),
        },
        relierStep(
          7,
          'les critères de convexité',
          "Chaque critère a sa condition.\nAvant de continuer, vérifie que tu sais relier chaque critère à sa conclusion, de tête.",
          relier(
            `${C2}_p4_relier`,
            "Critères : relie chaque condition à sa conclusion.",
            [
              ['f″ ≥ 0 sur un intervalle', 'f convexe sur cet intervalle'],
              ['Hessienne définie positive partout', 'F strictement convexe'],
              ['F convexe et gradient nul en x*', 'x* minimum global'],
              ['Hessienne indéfinie en un point', 'F non convexe'],
            ],
            "Dérivée seconde et hessienne prouvent la convexité ; pour une fonction convexe, un gradient nul donne un minimum global.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p5`,
      order: 5,
      title: 'Opérations sur les fonctions convexes, Jensen et forte convexité',
      summary:
        "Construire des fonctions convexes par somme pondérée, composition affine, maximum et composition monotone, appliquer l’inégalité de Jensen et comprendre la forte convexité.",
      conceptExplanation:
        "Plusieurs opérations conservent la convexité. Une somme pondérée af + bg avec a, b ≥ 0 de fonctions convexes est convexe : un coût total formé de coûts convexes reste convexe. La composition avec une application affine conserve la convexité : (2x − 3)² est convexe. Le maximum de fonctions convexes est convexe : |x| = max(x, −x). Si g est convexe et h est convexe et croissante, h ∘ g est convexe : e^(x²) est convexe. La condition « croissante » est indispensable : avec h(u) = −u, −x² n’est pas convexe. En revanche, le produit de deux fonctions convexes n’est pas toujours convexe : x²(x − 1)² a deux minimums, en 0 et en 1, avec une bosse entre les deux.\n\n" +
        "Une fonction convexe est continue à l’intérieur de son domaine, mais elle peut sauter au bord : la fonction valant 1 en 0 et 0 sur ]0, 1] est convexe sur [0, 1] sans être continue en 0.\n\n" +
        "Inégalité de Jensen : si f est convexe, f(moyenne) ≤ moyenne des f, soit f(Σλᵢxᵢ) ≤ Σλᵢf(xᵢ) pour des poids positifs de somme 1. Exemple : avec un coût f(x) = x² et deux charges égales à 2 et 8, la charge moyenne 5 donne f(5) = 25, alors que la moyenne des coûts vaut (4 + 64) ÷ 2 = 34. Les fluctuations coûtent plus qu’une charge régulière : lisser la charge réduit le coût moyen.\n\n" +
        "Forte convexité : f est m-fortement convexe (m > 0) si f(y) ≥ f(x) + ∇f(x) · (y − x) + (m ÷ 2)‖y − x‖². Pour une fonction C², cela revient à dire que la hessienne vérifie H ⪰ mI (toutes ses valeurs propres sont au moins m). Exemple : (x − 8)² + (y − 6)² a pour hessienne 2I, elle est 2-fortement convexe. La forte convexité garantit un minimum unique et une convergence rapide des algorithmes. Vérification : x² + 3x a un minimum en x = −3 ÷ 2 de valeur −9 ÷ 4 sur ℝ ; sur [0, +∞[, le minimum est atteint au bord, en 0.",
      formulas: [
        { name: 'Inégalité de Jensen', formula: 'f\\Big(\\sum_i \\lambda_i x_i\\Big) \\le \\sum_i \\lambda_i f(x_i), \\quad \\lambda_i \\ge 0,\\ \\sum_i \\lambda_i = 1' },
        { name: 'Forte convexité', formula: 'f(y) \\ge f(x) + \\nabla f(x)^T (y-x) + \\tfrac{m}{2} \\|y - x\\|^2' },
      ],
      keyRule:
        "Somme à poids positifs, composition affine, maximum et composition par une fonction convexe croissante conservent la convexité, pas le produit ; Jensen : f(moyenne) ≤ moyenne des f ; forte convexité : hessienne au moins mI.",
      workedExample: {
        title: 'Mesurer le coût des fluctuations avec Jensen',
        statement:
          "Un serveur a un coût f(x) = x² selon sa charge x. Deux journées ont des charges de 2 et 8. Comparer le coût d’une charge moyenne régulière avec le coût moyen observé.",
        methodSteps: [
          "Charge moyenne : (2 + 8) ÷ 2 = 5, coût f(5) = 25.",
          "Coût moyen observé : (f(2) + f(8)) ÷ 2 = (4 + 64) ÷ 2 = 34.",
          "Jensen : 25 ≤ 34, conformément à la convexité de f.",
        ],
        conclusion:
          "Les fluctuations de charge coûtent 9 de plus qu’une charge régulière : avec un coût convexe, lisser la charge est rentable.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Opérations',
          stepTheme: 'Construire du convexe',
          stepTitle: 'Utiliser somme et composition affine',
          paragraphText:
            "Deux opérations sûres :\n" +
            "• **Somme pondérée** af + bg avec a, b ≥ 0 : convexe si f et g le sont.\n" +
            "• **Composition affine** : x ↦ f(Ax + b) est convexe si f l’est.\n" +
            "• **Exemple** : (2x − 3)² est convexe.\n" +
            "• **Piège** : un poids négatif peut détruire la convexité.",
          exercise: vraiFaux(
            `${C2}_p5_q1`,
            "Vrai ou faux : la fonction 3x² + 5(x − 4)² + 2eˣ est convexe sur ℝ.",
            true,
            "C’est une somme à poids positifs (3, 5 et 2) de fonctions convexes ; (x − 4)² est convexe par composition affine.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Maximum',
          stepTheme: 'Le pire des cas',
          stepTitle: 'Utiliser le maximum de fonctions convexes',
          paragraphText:
            "Le maximum de fonctions convexes est convexe.\n" +
            "• **Exemple** : |x| = max(x, −x).\n" +
            "• **Application** : un risque « pire des scénarios » formé de coûts convexes reste convexe.\n" +
            "• **Attention** : le minimum de deux fonctions convexes n’est pas convexe en général.",
          visualSchema: FIG.maximum,
          exercise: trou(
            `${C2}_p5_q2`,
            "La fonction valeur absolue |x| est convexe car elle s’écrit comme le ___ des deux fonctions affines x et −x.",
            ['maximum', 'minimum', 'produit', 'quotient'],
            0,
            "|x| = max(x, −x), et le maximum de fonctions convexes (ici affines) est convexe.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Produit et composition',
          stepTitle: 'Éviter les opérations non sûres',
          paragraphText:
            "Deux opérations demandent de la prudence.\n" +
            "• **Composition** h ∘ g : convexe si g est convexe et h convexe et croissante (e^(x²)).\n" +
            "• **Sans la croissance** : h(u) = −u donne −x², non convexe.\n" +
            "• **Produit** : x²(x − 1)² n’est pas convexe, malgré deux facteurs convexes.",
          exercise: vraiFaux(
            `${C2}_p5_q3`,
            "Vrai ou faux : le produit de deux fonctions convexes est toujours une fonction convexe.",
            false,
            "x²(x − 1)² est le produit de deux fonctions convexes ; elle vaut 0 en 0 et en 1 mais 1 ÷ 16 en 1 ÷ 2, au-dessus de la corde : elle n’est pas convexe.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Jensen',
          stepTheme: 'Moyenne et fluctuations',
          stepTitle: 'Appliquer l’inégalité de Jensen',
          paragraphText:
            "Si f est convexe : f(moyenne) ≤ moyenne des f.\n" +
            "• **Poids** positifs de somme 1.\n" +
            "• **Exemple** : coût x², charges 2 et 8 : f(5) = 25 contre un coût moyen de 34.\n" +
            "• **Lecture** : avec un coût convexe, les fluctuations coûtent cher.",
          formula: { name: 'Jensen', formula: 'f\\Big(\\sum \\lambda_i x_i\\Big) \\le \\sum \\lambda_i f(x_i)' },
          visualSchema: FIG.jensen,
          exercise: qcm(
            `${C2}_p5_q4`,
            "Avec un coût f(x) = x² et deux charges égales à 1 et 7, que valent le coût de la charge moyenne et le coût moyen ?",
            ['16 et 25', '25 et 16', '16 et 50', '8 et 25'],
            0,
            "Charge moyenne 4, donc f(4) = 16 ; coût moyen (1 + 49) ÷ 2 = 25. Jensen : 16 ≤ 25.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'definition',
          stepBadge: 'Forte convexité',
          stepTheme: 'Une courbure minimale',
          stepTitle: 'Comprendre la forte convexité',
          paragraphText:
            "f est m-fortement convexe si f(y) ≥ f(x) + ∇f(x) · (y − x) + (m ÷ 2)‖y − x‖².\n" +
            "• **Pour f de classe C²** : toutes les valeurs propres de la hessienne sont au moins m.\n" +
            "• **Exemple** : (x − 8)² + (y − 6)² a pour hessienne 2I, elle est 2-fortement convexe.\n" +
            "• **Intérêt** : minimum unique et convergence rapide des algorithmes.",
          formula: { name: 'Forte convexité', formula: 'H_f(x) \\succeq m I' },
          exercise: qcm(
            `${C2}_p5_q5`,
            "La fonction f(x, y) = 3x² + 5y² a une hessienne diagonale de coefficients 6 et 10. Quel est le plus grand m tel que f soit m-fortement convexe ?",
            ['6', '10', '3', '16'],
            0,
            "Les valeurs propres de la hessienne sont 6 et 10 ; la plus petite, 6, est la constante de forte convexité.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Domaine et bord',
          stepTitle: 'Tenir compte du domaine',
          paragraphText:
            "Le domaine change le minimum.\n" +
            "• **x² + 3x sur ℝ** : minimum en −3 ÷ 2, valeur −9 ÷ 4.\n" +
            "• **Sur [0, +∞[** : le point critique est hors du domaine, le minimum est au bord, en 0.\n" +
            "• **Continuité** : une fonction convexe est continue à l’intérieur, mais peut sauter au bord.",
          exercise: qcm(
            `${C2}_p5_q6`,
            "La fonction convexe f(x) = x² − 6x a un point critique en x = 3. Où est son minimum sur l’intervalle [5, 9] ?",
            ['En x = 5', 'En x = 3', 'En x = 9', 'En x = 7'],
            0,
            "Le point critique 3 est hors de [5, 9] ; f′(x) = 2x − 6 > 0 sur cet intervalle, f y est croissante, donc le minimum est au bord gauche, x = 5.",
          ),
        },
        relierStep(
          7,
          'les opérations sur les fonctions convexes',
          "Certaines opérations conservent la convexité, d’autres non.\nAvant de terminer, vérifie que tu sais relier chaque opération à son effet, de tête.",
          relier(
            `${C2}_p5_relier`,
            "Opérations : relie chaque construction à son résultat.",
            [
              ['Somme à poids positifs', 'Conserve la convexité'],
              ['Maximum de fonctions convexes', 'Fonction convexe'],
              ['Produit de deux fonctions convexes', 'Pas forcément convexe'],
              ['Hessienne au moins mI', 'Forte convexité'],
            ],
            "Somme positive, maximum et composition affine sont sûrs ; le produit ne l’est pas ; la forte convexité impose une courbure minimale m.",
          ),
        ),
      ],
    }),
  ],
};
