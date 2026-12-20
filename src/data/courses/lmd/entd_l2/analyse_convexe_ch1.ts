import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from './_helpers';
import { ellipse, param, plan } from './_figures';

const C1 = 'lmd_entd_l2_analyse_convexe_ch1';

const FIG = {
  scalaire: plan(
    'Deux vecteurs orthogonaux',
    'a = (1 ; 1) et d = (2 ; −2) : ⟨a, d⟩ = 2 − 2 = 0, les vecteurs sont perpendiculaires ; se déplacer selon d garde x₁ + x₂ constant.',
    {
      xMin: -1, xMax: 4, yMin: -3, yMax: 3, pas: 1, xLabel: 'x₁', yLabel: 'x₂',
      segments: [
        { a: [0, 0], b: [1, 1], color: 'blue', arrow: true },
        { a: [0, 0], b: [2, -2], color: 'orange', arrow: true },
      ],
      courbes: [{ pts: [[0.25, 0.25], [0.5, 0], [0.25, -0.25]], color: 'slate', width: 1.5 }],
      textes: [
        { at: [1.6, 1.3], text: 'a = (1 ; 1)', color: 'blue', bold: true },
        { at: [2.9, -2.2], text: 'd = (2 ; −2)', color: 'orange', bold: true },
        { at: [2.6, 0.6], text: '⟨a, d⟩ = 0', color: 'violet', bold: true, size: 12 },
      ],
    },
  ),
  normes: plan(
    'Les boules unité des trois normes',
    '‖x‖₁ ≤ 1 est un losange, ‖x‖₂ ≤ 1 un disque, ‖x‖∞ ≤ 1 un carré : le losange est dans le disque, lui-même dans le carré, ce qui traduit ‖x‖∞ ≤ ‖x‖₂ ≤ ‖x‖₁.',
    {
      xMin: -1.5, xMax: 3.4, yMin: -1.5, yMax: 1.5, pas: 0.5, xLabel: 'x₁', yLabel: 'x₂',
      courbes: [
        { pts: [[1, 1], [-1, 1], [-1, -1], [1, -1], [1, 1]], color: 'green', width: 2.5 },
        { pts: [[1, 0], [0, 1], [-1, 0], [0, -1], [1, 0]], color: 'orange', width: 2.5 },
      ],
      cercles: [{ c: [0, 0], r: 1, color: 'blue' }],
      textes: [
        { at: [2.4, 1.25], text: 'carré : norme ∞', color: 'green', bold: true },
        { at: [2.4, 0.85], text: 'disque : norme 2', color: 'blue', bold: true },
        { at: [2.4, 0.45], text: 'losange : norme 1', color: 'orange', bold: true },
      ],
    },
  ),
  distance: plan(
    'Distance euclidienne entre deux plans d’action',
    'A = (2 ; 5) et B = (5 ; 1) : B − A = (3 ; −4), donc d₂(A, B) = √(9 + 16) = 5, l’hypoténuse du triangle rectangle de côtés 3 et 4.',
    {
      xMin: 0, xMax: 7, yMin: 0, yMax: 6, pas: 1,
      segments: [
        { a: [2, 5], b: [5, 1], color: 'blue', width: 3 },
        { a: [2, 5], b: [2, 1], color: 'slate', dashed: true },
        { a: [2, 1], b: [5, 1], color: 'slate', dashed: true },
      ],
      points: [
        { at: [2, 5], label: 'A', color: 'blue' },
        { at: [5, 1], label: 'B', color: 'blue' },
      ],
      textes: [
        { at: [4.3, 3.4], text: 'd₂ = 5', color: 'blue', bold: true, size: 13 },
        { at: [1.6, 3.1], text: '4', color: 'slate', bold: true },
        { at: [3.5, 0.6], text: '3', color: 'slate', bold: true },
      ],
    },
  ),
  boules: plan(
    'Boule ouverte et boule fermée',
    'À gauche, la boule ouverte ‖x − a‖ < r : le bord (en pointillés) n’en fait pas partie. À droite, la boule fermée ‖x − a‖ ≤ r contient son bord.',
    {
      xMin: -0.5, xMax: 9, yMin: -0.6, yMax: 4, pas: 0, axes: false,
      cercles: [
        { c: [2, 1.5], r: 1.5, color: 'blue', fill: true, dashed: true },
        { c: [6.5, 1.5], r: 1.5, color: 'green', fill: true },
      ],
      segments: [
        { a: [2, 1.5], b: [3.5, 1.5], color: 'slate', width: 1.5 },
        { a: [6.5, 1.5], b: [8, 1.5], color: 'slate', width: 1.5 },
      ],
      points: [
        { at: [2, 1.5], label: 'a', color: 'blue', dx: -4, dy: 16 },
        { at: [6.5, 1.5], label: 'a', color: 'green', dx: -4, dy: 16 },
      ],
      textes: [
        { at: [2.8, 1.8], text: 'r', color: 'slate', bold: true },
        { at: [7.3, 1.8], text: 'r', color: 'slate', bold: true },
        { at: [2, 3.5], text: 'ouverte : <', color: 'blue', bold: true, size: 12 },
        { at: [6.5, 3.5], text: 'fermée : ≤', color: 'green', bold: true, size: 12 },
      ],
    },
  ),
  position: plan(
    'Intérieur, frontière, extérieur',
    'Pour x ≥ 0, y ≥ 0, x + y ≤ 10 : (3 ; 3) vérifie tout strictement (intérieur), (6 ; 4) sature x + y = 10 (frontière), (8 ; 5) viole x + y ≤ 10 (extérieur).',
    {
      xMin: 0, xMax: 11, yMin: 0, yMax: 11, pas: 1,
      zones: [{ pts: [[0, 0], [10, 0], [0, 10]], color: 'blue' }],
      points: [
        { at: [3, 3], label: 'intérieur', color: 'green' },
        { at: [6, 4], label: 'frontière', color: 'orange' },
        { at: [8, 5], label: 'extérieur', color: 'red' },
      ],
    },
  ),
  chemins: plan(
    'Une limite doit être la même par tous les chemins',
    'F(x, y) = xy ÷ (x² + y²) : en arrivant vers (0 ; 0) par l’axe y = 0, F vaut 0 ; par la droite y = x, F vaut 1 ÷ 2. Les deux valeurs diffèrent : pas de limite en (0 ; 0).',
    {
      xMin: -1, xMax: 4, yMin: -1.5, yMax: 3.5, pas: 1,
      segments: [
        { a: [3.6, 0], b: [0.25, 0], color: 'blue', arrow: true, width: 3 },
        { a: [3.1, 3.1], b: [0.25, 0.25], color: 'orange', arrow: true, width: 3 },
      ],
      points: [{ at: [0, 0], color: 'red', hollow: true }],
      textes: [
        { at: [2.4, -0.6], text: 'chemin y = 0 : F = 0', color: 'blue', bold: true },
        { at: [1.2, 2.3], text: 'chemin y = x : F = 1 ÷ 2', color: 'orange', bold: true },
      ],
    },
  ),
  gradient: plan(
    'Gradient, plus forte descente et ligne de niveau',
    'f(x, y) = x² + y² au point a = (3 ; 4) : ∇f(a) = (6 ; 8) est perpendiculaire à la ligne de niveau ; −∇f(a) donne la plus forte descente ; le long de la ligne de niveau, la dérivée directionnelle est nulle.',
    {
      xMin: -1, xMax: 7, yMin: -1, yMax: 7, pas: 1,
      cercles: [
        { c: [0, 0], r: 3, color: 'slate', dashed: true },
        { c: [0, 0], r: 5, color: 'blue' },
      ],
      segments: [
        { a: [3, 4], b: [4.2, 5.6], color: 'green', arrow: true, width: 3 },
        { a: [3, 4], b: [1.8, 2.4], color: 'red', arrow: true, width: 3 },
        { a: [3, 4], b: [4.44, 2.92], color: 'violet', arrow: true, width: 2 },
      ],
      points: [{ at: [3, 4], label: 'a', color: 'slate', dx: -14, dy: -6 }],
      textes: [
        { at: [4.6, 6.1], text: '∇f(a)', color: 'green', bold: true, size: 12 },
        { at: [1.2, 1.9], text: '−∇f(a)', color: 'red', bold: true, size: 12 },
        { at: [5.4, 2.6], text: 'tangente : 0', color: 'violet', bold: true },
        { at: [5.6, 0.5], text: 'f = 25', color: 'blue', bold: true },
      ],
    },
  ),
  formes: plan(
    'Lignes de niveau : forme définie positive ou indéfinie',
    'À gauche, q(x, y) = x² + 2y², définie positive : ses lignes de niveau sont des ellipses autour d’un minimum. À droite, q(x, y) = x² − y², indéfinie : des hyperboles, avec un col au centre.',
    {
      xMin: -7, xMax: 7, yMin: -3, yMax: 3.6, pas: 0, axes: false,
      courbes: [
        { pts: ellipse(-4, 0, 2, Math.SQRT2), color: 'blue' },
        { pts: ellipse(-4, 0, 1, Math.SQRT1_2), color: 'blue' },
        { pts: param((t) => 4 + Math.cosh(t), (t) => Math.sinh(t), -1.5, 1.5), color: 'orange' },
        { pts: param((t) => 4 - Math.cosh(t), (t) => Math.sinh(t), -1.5, 1.5), color: 'orange' },
        { pts: param((t) => 4 + Math.sinh(t), (t) => Math.cosh(t), -1.5, 1.5), color: 'violet' },
        { pts: param((t) => 4 + Math.sinh(t), (t) => -Math.cosh(t), -1.5, 1.5), color: 'violet' },
      ],
      segments: [
        { a: [1.7, -2.3], b: [6.3, 2.3], color: 'slate', dashed: true, width: 1.2 },
        { a: [1.7, 2.3], b: [6.3, -2.3], color: 'slate', dashed: true, width: 1.2 },
      ],
      points: [
        { at: [-4, 0], color: 'green' },
        { at: [4, 0], color: 'red' },
      ],
      textes: [
        { at: [-4, 3.1], text: 'définie positive : ellipses', color: 'blue', bold: true, size: 12 },
        { at: [4, 3.1], text: 'indéfinie : hyperboles', color: 'orange', bold: true, size: 12 },
        { at: [-4, -2], text: 'minimum au centre', color: 'green', bold: true },
        { at: [4.9, -0.35], text: 'col', color: 'red', bold: true },
      ],
    },
  ),
};

// ==========================================================================
// CHAPITRE 1 : RAPPELS ET FONDATIONS TOPOLOGIQUES
// ==========================================================================
export const ANALYSE_CONVEXE_CH1: CurriculumChapter = {
  id: C1,
  subjectId: 'lmd_analyse_convexe',
  gradeLevel: 'lmd_entd_l2',
  order: 1,
  title: 'Chapitre 1 — Rappels et fondations topologiques',
  summary:
    "Calculer avec des vecteurs, des produits scalaires, des normes et des distances ; reconnaître ouverts, fermés, frontières et compacts pour justifier l’existence d’un optimum ; calculer dérivées partielles, gradient et jacobienne ; écrire une formule de Taylor d’ordre 2 et lire le signe d’une hessienne.",
  contentVersion: 2,
  source: 'ENTD L2 — Analyse convexe et optimisation, chapitre 1',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p1`,
      order: 1,
      title: 'Vecteurs, produit scalaire, normes et distances',
      summary:
        "Représenter une décision par un vecteur de ℝⁿ, calculer un produit scalaire, les trois normes usuelles et une distance, et comprendre pourquoi il faut mettre les variables à l’échelle.",
      conceptExplanation:
        "Une décision portant sur plusieurs quantités se représente par un vecteur. Un budget réparti sur trois canaux s’écrit x = (x₁, x₂, x₃) ; en dizaines de milliers de FCFA, le vecteur (2, 3, 1) signifie 20 000, 30 000 et 10 000 FCFA. Dans ℝⁿ, les opérations se font coordonnée par coordonnée : (2, 3) + (1, −1) = (3, 2) et 2 × (2, 3) = (4, 6). Un sous-espace vectoriel contient le vecteur nul et est stable par addition et multiplication par un réel ; un espace affine est de la forme a + V. La droite x + y = 0 est un sous-espace ; la droite budgétaire x + y = 10 est affine mais n’est pas un sous-espace, car elle ne contient pas zéro. La base canonique de ℝⁿ est formée des vecteurs eᵢ (1 en position i, 0 ailleurs).\n\n" +
        "Le produit scalaire euclidien est ⟨x, y⟩ = x₁y₁ + x₂y₂ + … + xₙyₙ. Deux vecteurs sont orthogonaux si leur produit scalaire est nul. Exemple : la normale au budget x₁ + x₂ = 10 est a = (1, 1) ; le déplacement d = (2, −2) vérifie ⟨a, d⟩ = 2 − 2 = 0 : il reste sur la droite budgétaire (depuis (4, 6), il mène à (6, 4)). L’inégalité de Cauchy-Schwarz affirme |⟨x, y⟩| ≤ ‖x‖₂ × ‖y‖₂.\n\n" +
        "Une norme mesure la taille d’un vecteur : elle est nulle seulement pour le vecteur nul, vérifie ‖λx‖ = |λ| ‖x‖ et l’inégalité triangulaire ‖x + y‖ ≤ ‖x‖ + ‖y‖. Trois normes sont utiles : la norme 1 (somme des valeurs absolues), la norme 2 ou euclidienne (racine de la somme des carrés) et la norme infinie (plus grande valeur absolue). Pour x = (3, −4) : ‖x‖₁ = 7, ‖x‖₂ = 5, ‖x‖∞ = 4. On a toujours ‖x‖∞ ≤ ‖x‖₂ ≤ ‖x‖₁. La distance associée est d(x, y) = ‖x − y‖ ; pour A = (2, 5) et B = (5, 1), d₂(A, B) = √(9 + 16) = 5. Une distance s’exprime dans l’unité des coordonnées : ce n’est pas un bénéfice. Comparer directement un montant en FCFA et un taux en pourcentage n’a pas de sens : on met d’abord les variables à l’échelle (en divisant chacune par une unité de référence annoncée), ce qui modifie les distances et le comportement des algorithmes.",
      formulas: [
        { name: 'Produit scalaire', formula: '\\langle x, y \\rangle = \\sum_{i=1}^{n} x_i y_i' },
        { name: 'Normes usuelles', formula: '\\|x\\|_1 = \\sum_i |x_i| \\qquad \\|x\\|_2 = \\sqrt{\\sum_i x_i^2} \\qquad \\|x\\|_\\infty = \\max_i |x_i|' },
        { name: 'Cauchy-Schwarz et comparaison', formula: '|\\langle x, y \\rangle| \\le \\|x\\|_2 \\, \\|y\\|_2 \\qquad \\|x\\|_\\infty \\le \\|x\\|_2 \\le \\|x\\|_1' },
      ],
      keyRule:
        "‖x‖₁ additionne les écarts, ‖x‖₂ est la longueur euclidienne, ‖x‖∞ retient le plus grand écart ; d(x, y) = ‖x − y‖, et deux vecteurs sont orthogonaux quand leur produit scalaire est nul.",
      workedExample: {
        title: 'Comparer deux répartitions de budget',
        statement:
          "Deux répartitions d’un budget sur deux canaux, en centaines de milliers de FCFA, sont A = (2, 5) et B = (5, 1). Calculer l’écart B − A, puis les distances d₁, d₂ et d∞ entre A et B.",
        methodSteps: [
          "Écart : B − A = (5 − 2, 1 − 5) = (3, −4).",
          "d₁ = |3| + |−4| = 7.",
          "d₂ = √(3² + (−4)²) = √25 = 5.",
          "d∞ = max(3, 4) = 4.",
        ],
        conclusion:
          "Les trois distances diffèrent (7, 5 et 4) mais respectent d∞ ≤ d₂ ≤ d₁ ; elles sont exprimées en centaines de milliers de FCFA, pas en bénéfice.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Vecteurs',
          stepTheme: 'Une décision, un vecteur',
          stepTitle: 'Représenter une décision par un vecteur',
          paragraphText:
            "Une décision à plusieurs quantités est un vecteur de ℝⁿ.\n" +
            "• **Exemple** : x = (2, 3, 1) en dizaines de milliers de FCFA signifie 20 000, 30 000 et 10 000 FCFA.\n" +
            "• **Opérations** coordonnée par coordonnée : (2, 3) + (1, −1) = (3, 2).\n" +
            "• **Sous-espace** : contient 0, stable par addition et produit par un réel ; x + y = 10 est seulement affine.",
          exercise: qcm(
            `${C1}_p1_q1`,
            "Lequel de ces ensembles de ℝ² est un sous-espace vectoriel ?",
            [
              "La droite d’équation x + y = 10",
              "La droite d’équation 2x − y = 0",
              "Le triangle x ≥ 0, y ≥ 0, x + y ≤ 10",
              "Le demi-plan x ≥ 1",
            ],
            1,
            "La droite 2x − y = 0 contient (0, 0) et est stable par addition et produit par un réel ; x + y = 10 ne contient pas 0, et les deux autres ne sont pas stables par multiplication par −1.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Produit scalaire',
          stepTheme: 'Orthogonalité',
          stepTitle: 'Calculer un produit scalaire',
          paragraphText:
            "Le produit scalaire de x et y est ⟨x, y⟩ = x₁y₁ + x₂y₂ + … + xₙyₙ.\n" +
            "• **Orthogonaux** : produit scalaire nul.\n" +
            "• **Exemple** : a = (1, 1), d = (2, −2) ; ⟨a, d⟩ = 2 − 2 = 0, le déplacement d garde le budget x₁ + x₂ constant.",
          formula: { name: 'Produit scalaire', formula: '\\langle x, y \\rangle = x_1 y_1 + x_2 y_2 + \\dots + x_n y_n' },
          visualSchema: FIG.scalaire,
          exercise: qcm(
            `${C1}_p1_q2`,
            "Calculer le produit scalaire de u = (2, 3) et v = (4, −1).",
            ['5', '8', '11', '−3'],
            0,
            "⟨u, v⟩ = 2 × 4 + 3 × (−1) = 8 − 3 = 5. Les vecteurs ne sont donc pas orthogonaux.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Normes',
          stepTheme: 'Trois tailles',
          stepTitle: 'Calculer les trois normes usuelles',
          paragraphText:
            "Trois normes usuelles :\n" +
            "• **Norme 1** : ‖x‖₁ = somme des |xᵢ|.\n" +
            "• **Norme 2** : ‖x‖₂ = racine de la somme des xᵢ².\n" +
            "• **Norme infinie** : ‖x‖∞ = plus grand |xᵢ|.\n" +
            "• **Exemple** : x = (3, −4) donne 7, 5 et 4.",
          visualSchema: FIG.normes,
          formula: { name: 'Normes', formula: '\\|x\\|_1 = \\sum_i |x_i| \\qquad \\|x\\|_2 = \\sqrt{\\sum_i x_i^2} \\qquad \\|x\\|_\\infty = \\max_i |x_i|' },
          exercise: qcm(
            `${C1}_p1_q3`,
            "Pour le vecteur x = (−5, 12), quelles sont ses normes 1, 2 et infinie ?",
            ['17, 13 et 12', '7, 13 et 12', '17, 169 et 12', '17, 13 et 5'],
            0,
            "‖x‖₁ = 5 + 12 = 17 ; ‖x‖₂ = √(25 + 144) = √169 = 13 ; ‖x‖∞ = max(5, 12) = 12.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Distance',
          stepTheme: 'Écart entre deux décisions',
          stepTitle: 'Calculer une distance',
          paragraphText:
            "La distance associée à une norme est d(x, y) = ‖x − y‖.\n" +
            "• **Propriétés** : positive, symétrique, nulle seulement si x = y, inégalité triangulaire.\n" +
            "• **Exemple** : A = (2, 5), B = (5, 1) ; B − A = (3, −4) ; d₂ = 5.\n" +
            "• **Unité** : celle des coordonnées, ce n’est pas un bénéfice.",
          visualSchema: FIG.distance,
          exercise: qcm(
            `${C1}_p1_q4`,
            "Deux plans d’action sont P = (1, 2) et Q = (7, 10). Quelle est la distance euclidienne d₂(P, Q) ?",
            ['8', '10', '14', '100'],
            1,
            "Q − P = (6, 8) ; d₂ = √(36 + 64) = √100 = 10. La distance en norme 1 vaudrait 14.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Inégalités',
          stepTheme: 'Cauchy-Schwarz et comparaison',
          stepTitle: 'Connaître les inégalités fondamentales',
          paragraphText:
            "Deux inégalités à connaître.\n" +
            "• **Cauchy-Schwarz** : |⟨x, y⟩| ≤ ‖x‖₂ × ‖y‖₂.\n" +
            "• **Comparaison des normes** : ‖x‖∞ ≤ ‖x‖₂ ≤ ‖x‖₁.\n" +
            "• **Conséquence** : en dimension finie, les trois normes donnent les mêmes notions de convergence et d’ouvert.",
          exercise: trou(
            `${C1}_p1_q5`,
            "Pour tout vecteur x de ℝⁿ, la norme 2 est toujours inférieure ou égale à la norme ___.",
            ['1', 'infinie', 'nulle', 'négative'],
            0,
            "On a ‖x‖∞ ≤ ‖x‖₂ ≤ ‖x‖₁ : la norme 2 est majorée par la norme 1 et minorée par la norme infinie.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Unités incompatibles',
          stepTitle: 'Mettre les variables à l’échelle',
          paragraphText:
            "Une norme additionne des coordonnées : elles doivent être comparables.\n" +
            "• **Piège** : mélanger un budget en FCFA (de l’ordre de 100 000) et un taux en pourcentage (de l’ordre de 10).\n" +
            "• **Remède** : utiliser des variables normalisées, par exemple z₁ = x₁ divisé par 100 000 et z₂ = x₂ divisé par 10, en annonçant ce choix.\n" +
            "• **Effet** : la mise à l’échelle change les distances et le comportement des algorithmes.",
          exercise: vraiFaux(
            `${C1}_p1_q6`,
            "Vrai ou faux : on peut calculer directement la norme 2 d’un vecteur dont une coordonnée est un budget en FCFA et l’autre un taux en pourcentage, sans aucune précaution.",
            false,
            "Le budget écraserait totalement le taux dans la norme ; il faut d’abord mettre les variables à l’échelle avec des unités annoncées.",
          ),
        },
        relierStep(
          7,
          'les normes et le produit scalaire',
          "Chaque outil mesure quelque chose de précis.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C1}_p1_relier`,
            "Normes : relie chaque notion à sa définition.",
            [
              ['Norme 1', 'Somme des valeurs absolues'],
              ['Norme 2', 'Racine de la somme des carrés'],
              ['Norme infinie', 'Plus grande valeur absolue'],
              ['Vecteurs orthogonaux', 'Produit scalaire nul'],
            ],
            "Les trois normes mesurent la taille d’un vecteur de façons différentes ; l’orthogonalité se lit sur le produit scalaire.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p2`,
      order: 2,
      title: 'Ouverts, fermés, frontière et existence d’un optimum',
      summary:
        "Reconnaître boules, ouverts, fermés, intérieur et frontière, comprendre la compacité et utiliser les théorèmes de Weierstrass et de coercivité pour justifier l’existence d’un optimum.",
      conceptExplanation:
        "Pour un point a et un rayon r > 0, la boule ouverte B(a, r) est l’ensemble des x tels que ‖x − a‖ < r ; la boule fermée utilise ≤. Un voisinage de a contient une boule ouverte centrée en a. Un ensemble U est ouvert si chaque point de U possède une boule entièrement contenue dans U. Un ensemble est fermé si son complémentaire est ouvert ; de façon équivalente, il contient les limites de toutes ses suites convergentes. L’intérieur d’un ensemble K regroupe les points ayant une boule contenue dans K ; l’adhérence regroupe les points dont toute boule rencontre K ; la frontière est l’adhérence privée de l’intérieur.\n\n" +
        "Exemple : pour le triangle budgétaire K = {x ≥ 0, y ≥ 0, x + y ≤ 10}, l’intérieur est x > 0, y > 0, x + y < 10 et la frontière est formée des trois côtés. (3, 4) est intérieur, (6, 4) est sur la frontière et (8, 5) est extérieur. La droite x + y = 10 est fermée mais n’a aucun point intérieur dans ℝ².\n\n" +
        "Opérations : une union quelconque d’ouverts est ouverte, mais seule une intersection finie d’ouverts l’est (l’intersection des intervalles ]−1 ÷ k ; 1 ÷ k[ pour k ≥ 1 vaut {0}, qui n’est pas ouvert). Une intersection quelconque de fermés est fermée. Si g est continue, l’ensemble {g(x) ≤ 0} est fermé.\n\n" +
        "Un ensemble est borné s’il tient dans une boule de rayon fini. Dans ℝⁿ, un ensemble est compact s’il est fermé et borné (Heine-Borel). Théorème de Weierstrass : une fonction continue sur un compact non vide atteint son minimum et son maximum. Les hypothèses comptent : f(x) = x sur ]0, 1[ n’atteint pas son infimum (domaine non fermé) ; e⁻ˣ sur [0, +∞[ non plus (domaine non borné). Sans domaine borné, on utilise la coercivité : f est coercive si f(x) tend vers +∞ quand ‖x‖ tend vers +∞ ; une fonction continue et coercive atteint son minimum sur tout fermé non vide. Ainsi (x − 8)² + (y − 6)² admet un minimum. L’existence et l’unicité sont deux questions distinctes.",
      keyRule:
        "Compact = fermé et borné dans ℝⁿ ; une fonction continue sur un compact non vide atteint son minimum et son maximum (Weierstrass) ; une fonction continue et coercive atteint son minimum sur tout fermé non vide.",
      workedExample: {
        title: 'Justifier l’existence d’un optimum budgétaire',
        statement:
          "On cherche à minimiser un coût continu C(x, y) sur le triangle K = {x ≥ 0, y ≥ 0, x + y ≤ 10}. Le minimum existe-t-il ? Et si l’on retire la contrainte x + y ≤ 10 ?",
        methodSteps: [
          "K est fermé : il est défini par des inégalités larges sur des fonctions continues.",
          "K est borné : 0 ≤ x ≤ 10 et 0 ≤ y ≤ 10, donc K tient dans une boule de rayon fini.",
          "K est donc compact et non vide ; C étant continue, Weierstrass garantit un minimum et un maximum.",
          "Sans la contrainte x + y ≤ 10, le quadrant n’est plus borné : il faut un autre argument, par exemple la coercivité de C.",
        ],
        conclusion:
          "Sur le triangle, l’existence est garantie par Weierstrass ; sur un domaine non borné, il faut vérifier la coercivité.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Boules',
          stepTheme: 'Ouvert et fermé',
          stepTitle: 'Définir boules, ouverts et fermés',
          paragraphText:
            "Les notions de base de la topologie :\n" +
            "• **Boule ouverte** B(a, r) : points x tels que ‖x − a‖ < r ; boule fermée avec ≤.\n" +
            "• **Ouvert** : chaque point possède une boule contenue dans l’ensemble.\n" +
            "• **Fermé** : complémentaire ouvert ; il contient les limites de ses suites convergentes.",
          visualSchema: FIG.boules,
          exercise: vraiFaux(
            `${C1}_p2_q1`,
            "Vrai ou faux : le quadrant strictement positif {x > 0, y > 0} est fermé, car il contient la limite de la suite (1 ÷ k, 2 ÷ k).",
            false,
            "La suite (1 ÷ k, 2 ÷ k) converge vers (0, 0), qui n’appartient pas au quadrant strictement positif : celui-ci n’est donc pas fermé.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Frontière',
          stepTheme: 'Intérieur ou bord',
          stepTitle: 'Situer un point : intérieur, frontière ou extérieur',
          paragraphText:
            "Pour un ensemble défini par des inégalités larges :\n" +
            "• **Intérieur** : toutes les inégalités sont strictes.\n" +
            "• **Frontière** : le point est admissible et au moins une inégalité est une égalité.\n" +
            "• **Extérieur** : au moins une inégalité est violée.\n" +
            "• **Exemple** : pour x ≥ 0, y ≥ 0, x + y ≤ 10, le point (6, 4) est sur la frontière.",
          visualSchema: FIG.position,
          exercise: qcm(
            `${C1}_p2_q2`,
            "On considère K = {x ≥ 0, y ≥ 0, 2x + y ≤ 8}. Où se situe le point (2, 4) ?",
            ['À l’intérieur de K', 'Sur la frontière de K', 'À l’extérieur de K', 'Au centre de K'],
            1,
            "2 × 2 + 4 = 8 : la contrainte est saturée (égalité) et les autres sont respectées, donc le point est sur la frontière.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Le mot « finie »',
          stepTitle: 'Connaître les opérations sur ouverts et fermés',
          paragraphText:
            "Les opérations ne se comportent pas toutes pareil.\n" +
            "• **Union quelconque d’ouverts** : ouverte.\n" +
            "• **Intersection finie d’ouverts** : ouverte ; une intersection infinie peut ne pas l’être.\n" +
            "• **Intersection quelconque de fermés** : fermée ; union finie de fermés : fermée.\n" +
            "• **Exemple** : l’intersection des intervalles ]−1 ÷ k ; 1 ÷ k[ vaut {0}, non ouvert.",
          exercise: vraiFaux(
            `${C1}_p2_q3`,
            "Vrai ou faux : l’intersection d’une infinité d’ensembles ouverts est toujours un ensemble ouvert.",
            false,
            "Seule une intersection finie d’ouverts est forcément ouverte ; l’intersection des ]−1 ÷ k ; 1 ÷ k[ donne {0}, qui n’est pas ouvert.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Compacité',
          stepTheme: 'Heine-Borel et Weierstrass',
          stepTitle: 'Utiliser la compacité',
          paragraphText:
            "Deux théorèmes clés.\n" +
            "• **Heine-Borel** : dans ℝⁿ, compact équivaut à fermé et borné.\n" +
            "• **Weierstrass** : une fonction continue sur un compact non vide atteint son minimum et son maximum.\n" +
            "• **Les hypothèses comptent** : f(x) = x sur ]0, 1[ (non fermé) et e⁻ˣ sur [0, +∞[ (non borné) n’atteignent pas leur infimum.",
          exercise: qcm(
            `${C1}_p2_q4`,
            "La fonction f(x) = 1 ÷ x sur [1, +∞[ a pour infimum 0, mais ne l’atteint jamais. Quelle hypothèse du théorème de Weierstrass manque ?",
            ['La continuité de f', 'Le caractère fermé du domaine', 'Le caractère borné du domaine', 'Le domaine est vide'],
            2,
            "[1, +∞[ est fermé et f y est continue, mais le domaine n’est pas borné : il n’est donc pas compact.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'definition',
          stepBadge: 'Coercivité',
          stepTheme: 'Sans domaine borné',
          stepTitle: 'Utiliser la coercivité',
          paragraphText:
            "Sur un domaine non borné, on utilise la coercivité.\n" +
            "• **Définition** : f(x) tend vers +∞ quand ‖x‖ tend vers +∞.\n" +
            "• **Théorème** : une fonction continue et coercive atteint son minimum sur ℝⁿ, et plus généralement sur tout fermé non vide.\n" +
            "• **Exemple** : (x − 8)² + (y − 6)² est coercive.",
          exercise: trou(
            `${C1}_p2_q5`,
            "La fonction g(x, y) = (x − 3)² + (y + 1)² tend vers +∞ quand ‖(x, y)‖ tend vers +∞ : elle est ___ et admet donc un minimum sur ℝ².",
            ['coercive', 'bornée', 'périodique', 'linéaire'],
            0,
            "Une fonction continue et coercive atteint son minimum ; ici il est atteint en (3, −1).",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Exister ou être unique',
          stepTitle: 'Distinguer existence et unicité',
          paragraphText:
            "Weierstrass et la coercivité garantissent l’existence, pas l’unicité.\n" +
            "• **Exemple** : la fonction constante nulle a une infinité de minimiseurs sur le triangle budgétaire.\n" +
            "• **L’unicité** viendra plus tard de la convexité stricte.\n" +
            "• **Deux arguments distincts** : existence (compacité ou coercivité), unicité (convexité stricte).",
          exercise: vraiFaux(
            `${C1}_p2_q6`,
            "Vrai ou faux : d’après le théorème de Weierstrass, une fonction continue sur un compact non vide atteint son minimum en un seul point.",
            false,
            "Weierstrass garantit seulement l’existence d’un minimum ; il peut y avoir plusieurs minimiseurs, comme pour une fonction constante.",
          ),
        },
        relierStep(
          7,
          'la topologie et l’existence',
          "Chaque notion prépare l’existence d’un optimum.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C1}_p2_relier`,
            "Topologie : relie chaque notion à sa définition.",
            [
              ['Ouvert', 'Chaque point a une boule incluse'],
              ['Compact de ℝⁿ', 'Ensemble fermé et borné'],
              ['Weierstrass', 'Continue sur un compact : extrema atteints'],
              ['Coercive', 'Tend vers +∞ quand ‖x‖ tend vers +∞'],
            ],
            "Ouverts et compacts décrivent le domaine ; Weierstrass et la coercivité garantissent l’existence d’un optimum.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p3`,
      order: 3,
      title: 'Dérivées partielles, gradient et jacobienne',
      summary:
        "Calculer des dérivées partielles et directionnelles, comprendre la différentiabilité, construire une jacobienne, appliquer la règle de la chaîne et interpréter le gradient.",
      conceptExplanation:
        "Une limite à plusieurs variables doit être la même par tous les chemins. Pour F(x, y) = xy ÷ (x² + y²), la valeur vaut 0 sur l’axe y = 0 et 1 ÷ 2 sur la droite y = x : il n’existe aucune limite en (0, 0). Sommes, produits et compositions de fonctions continues sont continus ; un quotient l’est là où le dénominateur ne s’annule pas.\n\n" +
        "La dérivée partielle ∂ᵢf(a) est la dérivée de f par rapport à la seule variable xᵢ, les autres étant fixées. Le gradient est le vecteur colonne ∇f(a) = (∂₁f(a), …, ∂ₙf(a)). La dérivée directionnelle dans la direction d mesure la variation de f quand on se déplace selon d ; si f est différentiable, elle vaut ∇f(a) · d. Exemple : pour C(x, y) = 100 + 10x + 8y + x² + xy + 2y², Cₓ = 10 + 2x + y et C_y = 8 + x + 4y ; en a = (2, 1), C(a) = 136 et ∇C(a) = (15, 14) ; pour d = (1, −1), la dérivée directionnelle vaut 15 − 14 = 1.\n\n" +
        "f est différentiable en a s’il existe une application linéaire L telle que f(a + h) = f(a) + Lh + o(‖h‖) : l’erreur doit être petite devant ‖h‖ dans toutes les directions. Une fonction différentiable est continue et possède toutes ses dérivées partielles ; la réciproque est fausse (f(x, y) = xy ÷ √(x² + y²) a des dérivées partielles nulles en 0 sans être différentiable). Critère pratique : si les dérivées partielles existent et sont continues près de a (classe C¹), f est différentiable en a.\n\n" +
        "Pour F = (F₁, …, Fₘ) de ℝⁿ dans ℝᵐ, la jacobienne est la matrice m × n des dérivées ∂Fᵢ ÷ ∂xⱼ : une ligne par sortie, une colonne par entrée. Exemple : F(x, y) = (3x + 2y, x² + y) a pour jacobienne les lignes (3, 2) et (2x, 1). Règle de la chaîne : J(G∘F)(a) = J_G(F(a)) × J_F(a), avec des tailles (p × m)(m × n) = p × n ; l’ordre des facteurs ne s’échange pas. Enfin, si ∇f(a) ≠ 0, la direction −∇f(a) est celle de plus forte décroissance locale, et le gradient est orthogonal à la courbe de niveau.",
      formulas: [
        { name: 'Gradient et dérivée directionnelle', formula: '\\nabla f(a) = \\begin{pmatrix} \\partial_1 f(a) \\\\ \\vdots \\\\ \\partial_n f(a) \\end{pmatrix} \\qquad D_d f(a) = \\nabla f(a)^T d' },
        { name: 'Jacobienne', formula: 'J_F(a) = \\left( \\dfrac{\\partial F_i}{\\partial x_j}(a) \\right)_{1 \\le i \\le m,\\ 1 \\le j \\le n}' },
        { name: 'Règle de la chaîne', formula: 'J_{G \\circ F}(a) = J_G(F(a)) \\, J_F(a)' },
      ],
      keyRule:
        "Gradient = vecteur des dérivées partielles ; dérivée dans la direction d = ∇f(a) · d (si f est différentiable) ; jacobienne m × n : une ligne par sortie ; −∇f est la direction de plus forte descente.",
      workedExample: {
        title: 'Mesurer l’effet marginal d’un déplacement',
        statement:
          "Le coût de deux opérations est C(x, y) = 100 + 10x + 8y + x² + xy + 2y². Au point a = (2, 1), calculer C(a), le gradient, puis l’effet marginal du déplacement d = (1, −1) qui transfère une unité de la seconde activité vers la première.",
        methodSteps: [
          "C(2, 1) = 100 + 20 + 8 + 4 + 2 + 2 = 136.",
          "Cₓ = 10 + 2x + y, donc Cₓ(2, 1) = 15 ; C_y = 8 + x + 4y, donc C_y(2, 1) = 14 ; ∇C(a) = (15, 14).",
          "Dérivée directionnelle : ∇C(a) · d = 15 × 1 + 14 × (−1) = 1.",
        ],
        conclusion:
          "Le transfert augmente localement le coût d’environ 1 par unité transférée : il n’est pas intéressant dans ce modèle, sous réserve des contraintes.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'piege',
          stepBadge: 'Limites',
          stepTheme: 'Tous les chemins',
          stepTitle: 'Tester une limite à deux variables',
          paragraphText:
            "Une limite à plusieurs variables doit être la même par tous les chemins.\n" +
            "• **Exemple** : F(x, y) = xy ÷ (x² + y²) vaut 0 sur y = 0 et 1 ÷ 2 sur y = x.\n" +
            "• **Conclusion** : pas de limite en (0, 0).\n" +
            "• **Piège** : tester seulement les deux axes ne suffit pas.",
          visualSchema: FIG.chemins,
          exercise: vraiFaux(
            `${C1}_p3_q1`,
            "Vrai ou faux : si une fonction de deux variables tend vers la même valeur le long de l’axe des x et le long de l’axe des y, elle admet forcément une limite en (0, 0).",
            false,
            "Il faut que la limite soit la même par tous les chemins : xy ÷ (x² + y²) vaut 0 sur les deux axes mais 1 ÷ 2 sur la droite y = x.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Gradient',
          stepTheme: 'Dérivées partielles',
          stepTitle: 'Calculer un gradient',
          paragraphText:
            "On dérive par rapport à une variable en fixant les autres.\n" +
            "• **Exemple** : C(x, y) = 100 + 10x + 8y + x² + xy + 2y².\n" +
            "• **Cₓ** = 10 + 2x + y ; **C_y** = 8 + x + 4y.\n" +
            "• **En (2, 1)** : ∇C = (15, 14).",
          exercise: qcm(
            `${C1}_p3_q2`,
            "Pour f(x, y) = x² + 3xy + y², quel est le gradient au point (1, 2) ?",
            ['(8, 7)', '(2, 4)', '(7, 8)', '(5, 5)'],
            0,
            "fₓ = 2x + 3y = 2 + 6 = 8 ; f_y = 3x + 2y = 3 + 4 = 7 ; donc ∇f(1, 2) = (8, 7).",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Direction',
          stepTheme: 'Effet d’un déplacement',
          stepTitle: 'Calculer une dérivée directionnelle',
          paragraphText:
            "Si f est différentiable, la dérivée dans la direction d est ∇f(a) · d.\n" +
            "• **Positive** : f augmente localement dans cette direction.\n" +
            "• **Négative** : f diminue.\n" +
            "• **Plus forte descente** : d = −∇f(a), quand le gradient est non nul.",
          formula: { name: 'Dérivée directionnelle', formula: 'D_d f(a) = \\nabla f(a)^T d' },
          visualSchema: FIG.gradient,
          exercise: qcm(
            `${C1}_p3_q3`,
            "En un point a, le gradient d’un coût vaut ∇f(a) = (4, −3). Quelle est la dérivée dans la direction d = (1, 2), et que conclure ?",
            [
              "−2 : le coût diminue localement dans cette direction",
              "10 : le coût augmente",
              "1 : le coût est stable",
              "−10 : le coût diminue fortement",
            ],
            0,
            "∇f(a) · d = 4 × 1 + (−3) × 2 = 4 − 6 = −2 < 0 : le coût diminue localement dans la direction d.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Différentiabilité',
          stepTheme: 'Une seule approximation linéaire',
          stepTitle: 'Comprendre la différentiabilité',
          paragraphText:
            "f est différentiable en a si f(a + h) = f(a) + Lh + o(‖h‖), avec L linéaire.\n" +
            "• **Conséquences** : f est continue en a et a toutes ses dérivées partielles et directionnelles.\n" +
            "• **Réciproque fausse** : xy ÷ √(x² + y²) a des dérivées partielles nulles en 0 sans être différentiable.\n" +
            "• **Critère C¹** : dérivées partielles continues près de a, donc f différentiable en a.",
          exercise: trou(
            `${C1}_p3_q4`,
            "Une fonction dont toutes les dérivées partielles existent et sont continues sur un ouvert est dite de classe ___ : elle y est différentiable.",
            ['C¹', 'C⁰', 'convexe', 'affine'],
            0,
            "Le critère pratique : dérivées partielles continues (classe C¹) entraîne la différentiabilité.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Jacobienne',
          stepTheme: 'Plusieurs sorties',
          stepTitle: 'Construire une jacobienne',
          paragraphText:
            "Pour F de ℝⁿ dans ℝᵐ, la jacobienne a m lignes (une par sortie) et n colonnes (une par entrée).\n" +
            "• **Exemple** : F(x, y) = (3x + 2y, x² + y).\n" +
            "• **Ligne 1** : (3, 2) ; **ligne 2** : (2x, 1).\n" +
            "• **Pour une fonction scalaire**, la jacobienne est une ligne, le gradient une colonne.",
          formula: { name: 'Jacobienne', formula: 'J_F(x, y) = \\begin{pmatrix} 3 & 2 \\\\ 2x & 1 \\end{pmatrix}' },
          exercise: qcm(
            `${C1}_p3_q5`,
            "Pour F(x, y) = (x² + y, xy), quelle est la jacobienne au point (1, 3) ?",
            [
              "Lignes (2, 1) et (3, 1)",
              "Lignes (2, 3) et (1, 1)",
              "Lignes (1, 1) et (3, 2)",
              "Lignes (2, 0) et (0, 1)",
            ],
            0,
            "Première sortie x² + y : dérivées (2x, 1) = (2, 1). Seconde sortie xy : dérivées (y, x) = (3, 1).",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Chaîne',
          stepTheme: 'Composer',
          stepTitle: 'Appliquer la règle de la chaîne',
          paragraphText:
            "Pour une composée G ∘ F : J(G∘F)(a) = J_G(F(a)) × J_F(a).\n" +
            "• **Tailles** : (p × m)(m × n) = p × n.\n" +
            "• **L’ordre des facteurs ne s’échange pas.**\n" +
            "• **Le long d’un chemin x(t)** : la dérivée de f(x(t)) est ∇f(x(t)) · x′(t).",
          exercise: trou(
            `${C1}_p3_q6`,
            "Une application F de ℝ³ dans ℝ² a une matrice jacobienne de taille ___.",
            ['2 × 3', '3 × 2', '3 × 3', '2 × 2'],
            0,
            "La jacobienne a autant de lignes que de sorties (2) et autant de colonnes que d’entrées (3) : 2 × 3.",
          ),
        },
        relierStep(
          7,
          'le calcul différentiel',
          "Chaque objet du calcul différentiel a sa forme.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C1}_p3_relier`,
            "Calcul différentiel : relie chaque notion à sa définition.",
            [
              ['Gradient', 'Vecteur des dérivées partielles'],
              ['Dérivée directionnelle', 'Produit scalaire du gradient et de d'],
              ['Jacobienne', 'Matrice m × n des dérivées des sorties'],
              ['−∇f(a)', 'Direction de plus forte descente'],
            ],
            "Le gradient rassemble les pentes, la jacobienne généralise aux sorties multiples, et −∇f donne la descente la plus rapide.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p4`,
      order: 4,
      title: 'Formule de Taylor, hessienne et formes quadratiques',
      summary:
        "Écrire un développement de Taylor d’ordre 1 et 2, calculer une hessienne, étudier le signe d’une forme quadratique par le déterminant, les mineurs ou les valeurs propres.",
      conceptExplanation:
        "L’écriture r(h) = o(‖h‖ᵖ) signifie que r(h) divisé par ‖h‖ᵖ tend vers 0 quand h tend vers 0 ; ce n’est pas une égalité sans reste. Taylor à l’ordre 1 : f(a + h) = f(a) + ∇f(a) · h + o(‖h‖). Le plan tangent du graphe d’une fonction de deux variables est z = f(a) + fₓ(a)(x − a₁) + f_y(a)(y − a₂).\n\n" +
        "Pour f de classe C², la hessienne est la matrice des dérivées secondes ; en deux variables, ses lignes sont (fₓₓ, fₓ_y) et (f_yₓ, f_yy). Le théorème de Schwarz assure fₓ_y = f_yₓ : la hessienne est symétrique. Exemple : C(x, y) = 100 + 10x + 8y + x² + xy + 2y² a pour hessienne les lignes (2, 1) et (1, 4) ; le terme croisé xy crée une interaction entre les deux activités.\n\n" +
        "Taylor-Young à l’ordre 2 : f(a + h) = f(a) + ∇f(a) · h + (1 ÷ 2) hᵀ H h + o(‖h‖²). En deux variables, pour h = (s, t), le terme quadratique vaut (1 ÷ 2)(fₓₓ s² + 2fₓ_y st + f_yy t²). Exemple : pour C en a = (2, 1), avec h = (0,1 ; −0,2), la variation linéaire vaut 15 × 0,1 + 14 × (−0,2) = −1,3 et le terme quadratique (1 ÷ 2)(2 × 0,01 − 2 × 0,02 + 4 × 0,04) = 0,07 ; l’ordre 1 prédit 134,7 et l’ordre 2 donne 134,77, valeur exacte puisque C est de degré 2. Erreur fréquente : oublier le facteur 1 ÷ 2 ou le double comptage du terme croisé.\n\n" +
        "Une forme quadratique q(d) = dᵀ H d est définie positive si q(d) > 0 pour tout d ≠ 0, semi-définie positive si q(d) ≥ 0, indéfinie si elle prend des valeurs des deux signes. Pour H de lignes (a, b) et (b, c) : définie positive si a > 0 et ac − b² > 0 ; définie négative si a < 0 et ac − b² > 0 ; indéfinie si ac − b² < 0. Le déterminant seul ne distingue pas un minimum d’un maximum. Critère de Sylvester : H est définie positive si et seulement si tous ses mineurs principaux dominants sont strictement positifs. Valeurs propres : solutions de det(H − λI) = 0 ; une matrice symétrique est définie positive si et seulement si toutes ses valeurs propres sont strictement positives, indéfinie si elles sont de signes opposés. Exemple : la matrice de lignes (4, −2) et (−2, 4) a pour valeurs propres 2 et 6 : elle est définie positive. En un point critique, f(a + h) − f(a) ≈ (1 ÷ 2) hᵀ H h : le signe de la hessienne classera le point.",
      formulas: [
        { name: 'Taylor-Young à l’ordre 2', formula: 'f(a+h) = f(a) + \\nabla f(a)^T h + \\tfrac{1}{2} h^T H_f(a) h + o(\\|h\\|^2)' },
        { name: 'Hessienne en deux variables', formula: 'H_f = \\begin{pmatrix} f_{xx} & f_{xy} \\\\ f_{yx} & f_{yy} \\end{pmatrix}' },
        { name: 'Signe d’une matrice 2 × 2', formula: 'H = \\begin{pmatrix} a & b \\\\ b & c \\end{pmatrix} : \\ a > 0 \\text{ et } ac - b^2 > 0 \\iff H \\text{ définie positive}' },
      ],
      keyRule:
        "Taylor d’ordre 1 donne la pente, l’ordre 2 ajoute la courbure (1 ÷ 2) hᵀ H h ; une matrice 2 × 2 symétrique est définie positive si a > 0 et ac − b² > 0, indéfinie si ac − b² < 0.",
      workedExample: {
        title: 'Classer une hessienne par ses valeurs propres',
        statement:
          "Soit H la matrice symétrique de lignes (4, −2) et (−2, 4). Calculer ses valeurs propres et dire si elle est définie positive.",
        methodSteps: [
          "det(H − λI) = (4 − λ)² − (−2)² = (4 − λ)² − 4.",
          "(4 − λ)² − 4 = (4 − λ − 2)(4 − λ + 2) = (2 − λ)(6 − λ).",
          "Les valeurs propres sont 2 et 6, toutes deux strictement positives.",
          "Vérification par le critère : a = 4 > 0 et ac − b² = 16 − 4 = 12 > 0.",
        ],
        conclusion:
          "H est définie positive ; la courbure est trois fois plus forte dans une direction que dans l’autre, ce qui ralentira une descente de gradient.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'methode',
          stepBadge: 'Hessienne',
          stepTheme: 'Dérivées secondes',
          stepTitle: 'Calculer une hessienne',
          paragraphText:
            "La hessienne rassemble les dérivées secondes.\n" +
            "• **Deux variables** : lignes (fₓₓ, fₓ_y) et (f_yₓ, f_yy).\n" +
            "• **Schwarz** : pour f de classe C², fₓ_y = f_yₓ, la hessienne est symétrique.\n" +
            "• **Exemple** : x² + xy + 2y² (plus des termes affines) donne les lignes (2, 1) et (1, 4).",
          formula: { name: 'Hessienne', formula: 'H_f = \\begin{pmatrix} f_{xx} & f_{xy} \\\\ f_{yx} & f_{yy} \\end{pmatrix}' },
          exercise: qcm(
            `${C1}_p4_q1`,
            "Quelle est la hessienne de f(x, y) = 3x² + 4xy + y² ?",
            [
              "Lignes (6, 4) et (4, 2)",
              "Lignes (3, 4) et (4, 1)",
              "Lignes (6, 2) et (2, 2)",
              "Lignes (6, 4) et (4, 1)",
            ],
            0,
            "fₓₓ = 6, fₓ_y = f_yₓ = 4, f_yy = 2 : la hessienne a pour lignes (6, 4) et (4, 2).",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Taylor',
          stepTheme: 'Ordre 2',
          stepTitle: 'Écrire un développement de Taylor d’ordre 2',
          paragraphText:
            "Taylor-Young : f(a + h) ≈ f(a) + ∇f(a) · h + (1 ÷ 2) hᵀ H h.\n" +
            "• **Terme quadratique** en deux variables : $\\dfrac{1}{2}(f_{xx} s^2 + 2 f_{xy} st + f_{yy} t^2)$.\n" +
            "• **Exemple** : C en (2, 1), h = (0,1 ; −0,2) ; ordre 1 : 134,7 ; ordre 2 : 134,77.",
          formula: { name: 'Taylor-Young', formula: 'f(a+h) = f(a) + \\nabla f(a)^T h + \\tfrac{1}{2} h^T H h + o(\\|h\\|^2)' },
          exercise: qcm(
            `${C1}_p4_q2`,
            "Pour f(x, y) = x² + xy + y², on a f(1, 1) = 3, ∇f(1, 1) = (3, 3) et une hessienne de lignes (2, 1) et (1, 2). Avec h = (0,1 ; 0,1), quelle valeur donne Taylor à l’ordre 2 pour f(1,1 ; 1,1) ?",
            ['3,6', '3,63', '3,66', '3,06'],
            1,
            "Terme linéaire : 3 × 0,1 + 3 × 0,1 = 0,6. Terme quadratique : (1 ÷ 2)(2 × 0,01 + 2 × 0,01 + 2 × 0,01) = 0,03. Total : 3 + 0,6 + 0,03 = 3,63, valeur exacte car f est de degré 2.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Le facteur 1 ÷ 2',
          stepTitle: 'Éviter les erreurs dans le terme quadratique',
          paragraphText:
            "Deux erreurs fréquentes faussent l’approximation.\n" +
            "• **Oublier le facteur 1 ÷ 2** devant hᵀ H h.\n" +
            "• **Oublier le double comptage** : le terme croisé fₓ_y apparaît deux fois dans hᵀ H h (2fₓ_y st).\n" +
            "• **Conséquence** : une mauvaise approximation peut fausser le diagnostic d’un minimum.",
          exercise: vraiFaux(
            `${C1}_p4_q3`,
            "Vrai ou faux : dans le terme quadratique de Taylor en deux variables, le terme croisé s’écrit $f_{xy} \\times s \\times t$, sans facteur $2$, avant la multiplication par $\\dfrac{1}{2}$.",
            false,
            "Dans $h^{\\top} H h$, le terme croisé apparaît deux fois : on écrit $2 f_{xy} st$, puis on multiplie le tout par $\\dfrac{1}{2}$.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Signe',
          stepTheme: 'Critère 2 × 2',
          stepTitle: 'Classer une forme quadratique en dimension 2',
          paragraphText:
            "Pour H de lignes (a, b) et (b, c) :\n" +
            "• **Définie positive** : a > 0 et ac − b² > 0.\n" +
            "• **Définie négative** : a < 0 et ac − b² > 0.\n" +
            "• **Indéfinie** : ac − b² < 0.\n" +
            "• **Piège** : le déterminant seul ne distingue pas positive et négative.",
          visualSchema: FIG.formes,
          exercise: qcm(
            `${C1}_p4_q4`,
            "Comment se classe la matrice symétrique H de lignes (−3, 1) et (1, −2) ?",
            ['Définie positive', 'Définie négative', 'Indéfinie', 'Nulle'],
            1,
            "a = −3 < 0 et ac − b² = (−3)(−2) − 1 = 6 − 1 = 5 > 0 : la matrice est définie négative.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Valeurs propres',
          stepTheme: 'Courbures principales',
          stepTitle: 'Calculer des valeurs propres',
          paragraphText:
            "Les valeurs propres λ vérifient det(H − λI) = 0.\n" +
            "• **Matrice symétrique** : valeurs propres réelles, base orthonormée de vecteurs propres.\n" +
            "• **Toutes > 0** : définie positive ; **toutes ≥ 0** : semi-définie positive ; **signes opposés** : indéfinie.\n" +
            "• **Exemple** : lignes (4, −2) et (−2, 4), valeurs propres 2 et 6.",
          exercise: qcm(
            `${C1}_p4_q5`,
            "Quelles sont les valeurs propres de la matrice symétrique H de lignes (5, 2) et (2, 2) ?",
            ['1 et 6', '2 et 5', '3 et 4', '−1 et 8'],
            0,
            "det(H − λI) = (5 − λ)(2 − λ) − 4 = λ² − 7λ + 6 = (λ − 1)(λ − 6) : valeurs propres 1 et 6, toutes deux positives, donc H est définie positive.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Sylvester',
          stepTheme: 'Mineurs dominants',
          stepTitle: 'Utiliser le critère de Sylvester',
          paragraphText:
            "Pour une matrice symétrique de taille n, on calcule les mineurs principaux dominants D₁, D₂, …, Dₙ (déterminants des k premières lignes et colonnes).\n" +
            "• **Définie positive** : tous les Dₖ > 0.\n" +
            "• **Définie négative** : les Dₖ alternent de signe en commençant par D₁ < 0.\n" +
            "• **Piège** : pour le cas semi-défini, les mineurs dominants ne suffisent pas.",
          exercise: trou(
            `${C1}_p4_q6`,
            "La matrice symétrique de lignes (2, 3) et (3, 4) a pour déterminant 2 × 4 − 3 × 3 = −1 : elle est donc ___.",
            ['indéfinie', 'définie positive', 'définie négative', 'nulle'],
            0,
            "ac − b² = 8 − 9 = −1 < 0 : la forme prend des valeurs des deux signes, la matrice est indéfinie.",
          ),
        },
        relierStep(
          7,
          'les formes quadratiques',
          "Chaque cas de signe a sa conséquence.\nAvant de terminer, vérifie que tu sais relier chaque cas à son critère, de tête.",
          relier(
            `${C1}_p4_relier`,
            "Formes quadratiques : relie chaque cas à son critère en dimension 2.",
            [
              ['Définie positive', 'a > 0 et ac − b² > 0'],
              ['Définie négative', 'a < 0 et ac − b² > 0'],
              ['Indéfinie', 'ac − b² < 0'],
              ['Schwarz', 'Hessienne symétrique pour f de classe C²'],
            ],
            "Le signe de a et de ac − b² classe une matrice 2 × 2 ; Schwarz garantit la symétrie de la hessienne.",
          ),
        ),
      ],
    }),
  ],
};
