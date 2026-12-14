import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from './_helpers';
import { courbe, param, plan, processus } from './_figures';

const C4 = 'lmd_entd_l2_analyse_convexe_ch4';

// Figures dessinées par le code : elles reprennent les nombres de la carte, jamais ceux de la question.
const FIG = {
  tangent: plan(
    'Gradient et direction tangente',
    'Sur la contrainte x + y = 12, au point (6 ; 6) : le gradient (1 ; 1) est perpendiculaire à la droite, la direction d = (1 ; −1) glisse le long de la contrainte.',
    {
      xMin: 0, xMax: 12.5, yMin: 0, yMax: 12.5, pas: 2,
      droites: [{ a: 1, b: 1, c: 12, color: 'blue', label: 'x + y = 12', labelAt: [10.2, 3.2] }],
      segments: [
        { a: [6, 6], b: [8.6, 8.6], color: 'green', arrow: true, label: '∇g = (1 ; 1)', labelAt: [9.6, 9.6] },
        { a: [6, 6], b: [8.6, 3.4], color: 'orange', arrow: true, label: 'd = (1 ; −1)', labelAt: [9.8, 2.2] },
        { a: [6, 6], b: [3.4, 8.6], color: 'orange', arrow: true, label: '−d', labelAt: [3, 9.5] },
        { a: [6.5, 6.5], b: [7, 6], color: 'slate', width: 1.5 },
        { a: [6.5, 5.5], b: [7, 6], color: 'slate', width: 1.5 },
      ],
      points: [{ at: [6, 6], label: '(6 ; 6)', color: 'slate', dx: -52, dy: 4 }],
    },
  ),
  hyperboles: plan(
    'Une selle dans le plan, un maximum sur la contrainte',
    'Le long de la droite x + y = 6, xy = 9 − (x − 3)² : la courbe de niveau xy = 9 touche la droite en (3 ; 3), la courbe xy = 4 la coupe deux fois. Sur la contrainte, le maximum vaut 9.',
    {
      xMin: 0, xMax: 8, yMin: 0, yMax: 8, pas: 1,
      droites: [{ a: 1, b: 1, c: 6, color: 'blue' }],
      textes: [{ at: [6.2, 7.4], text: 'droite x + y = 6', color: 'blue', bold: true }],
      courbes: [
        { pts: param((t) => t, (t) => 9 / t, 1.13, 8), color: 'orange', label: 'xy = 9', labelAt: [6.9, 1.9] },
        { pts: param((t) => t, (t) => 4 / t, 0.5, 8), color: 'violet', dashed: true, label: 'xy = 4', labelAt: [7.2, 0.95] },
      ],
      points: [{ at: [3, 3], label: 'maximum (3 ; 3)', color: 'green' }],
    },
  ),
  methode: processus(
    'La méthode complète en un coup d’œil',
    'Chaque problème avec contraintes d’égalité suit le même chemin, de la formulation à la conclusion chiffrée.',
    {
      direction: 'vertical',
      steps: [
        { label: 'Formuler', sublabel: 'existence, régularité des contraintes', kind: 'start', color: 'blue' },
        { label: 'Lagrangien et premier ordre', sublabel: 'candidats, points non admissibles écartés', kind: 'process', color: 'violet' },
        { label: 'Second ordre', sublabel: 'hessienne bordée ou réduite', kind: 'process', color: 'orange' },
        { label: 'Local ou global ?', sublabel: 'convexité, substitution, comparaison', kind: 'decision', color: 'slate' },
        { label: 'Conclure', sublabel: 'valeur chiffrée, avec unités', kind: 'end', color: 'green' },
      ],
    },
  ),
  cloture: plan(
    'Rectangle adossé à un mur',
    'Avec 60 m de clôture sur trois côtés (2x + y = 60), Lagrange donne y = 2x : 15 m de profondeur, 30 m le long du mur, soit 450 m².',
    {
      xMin: -4, xMax: 36, yMin: -4, yMax: 19, pas: 0, axes: false,
      zones: [{ pts: [[2, 0], [32, 0], [32, 15], [2, 15]], color: 'green', label: 'aire 450 m²', labelAt: [17, 7.5], opacity: 0.6 }],
      segments: [
        { a: [-2, 15], b: [36, 15], color: 'slate', width: 7 },
        { a: [2, 15], b: [2, 0], color: 'orange', width: 3.5 },
        { a: [2, 0], b: [32, 0], color: 'orange', width: 3.5 },
        { a: [32, 0], b: [32, 15], color: 'orange', width: 3.5 },
      ],
      textes: [
        { at: [17, 17.2], text: 'mur (pas de clôture)', color: 'slate', bold: true },
        { at: [-1.4, 7.5], text: 'x = 15 m', color: 'orange', bold: true },
        { at: [35.4, 7.5], text: 'x = 15 m', color: 'orange', bold: true },
        { at: [17, -2.4], text: 'y = 30 m', color: 'orange', bold: true },
      ],
    },
  ),
  budget: plan(
    'Droite de budget et courbe de niveau tangente',
    'Maximiser ln x + ln y sous x + y = 10 (a = b = 1) : la courbe de niveau xy = 25 touche la droite de budget en (5 ; 5), moitié du budget pour chaque bien. Les niveaux plus bas, comme xy = 16, la coupent.',
    {
      xMin: 0, xMax: 11, yMin: 0, yMax: 11, pas: 1,
      droites: [{ a: 1, b: 1, c: 10, color: 'blue' }],
      textes: [{ at: [8.4, 10.2], text: 'droite x + y = 10', color: 'blue', bold: true }],
      courbes: [
        { pts: param((t) => t, (t) => 25 / t, 2.28, 11), color: 'green', label: 'xy = 25', labelAt: [9.4, 3.4] },
        { pts: param((t) => t, (t) => 16 / t, 1.46, 11), color: 'violet', dashed: true, label: 'xy = 16', labelAt: [10, 1] },
      ],
      points: [{ at: [5, 5], label: 'optimum (5 ; 5)', color: 'green' }],
    },
  ),
  multiplicateur: courbe(
    'Valeur optimale et multiplicateur',
    'V(B) = 2B² ÷ 3 : en B = 12, la tangente a pour pente V′(12) = 16 = −λ*. Une unité de contrainte en plus coûte donc environ 16.',
    {
      xMin: 0, xMax: 15, yMin: 0, yMax: 160, xStep: 1, yStep: 20, xLabel: 'B', yLabel: 'V',
      curves: [
        { label: 'V(B) = 2B² ÷ 3', color: 'blue', pieces: [{ expr: '2*x^2/3', from: 0, to: 15 }] },
        { label: 'tangente de pente 16', color: 'orange', pieces: [{ expr: '16*x-96', from: 7.5, to: 15 }] },
      ],
      points: [{ x: 12, y: 96, label: '(12 ; 96)', color: 'orange' }],
    },
  ),
  marge: plan(
    'Programme linéaire : l’optimum est un sommet',
    'Marge 350x + 600y avec 10x + 20y ≤ 480 et x ≤ 40 : la droite de niveau « marge = 16 400 » (pointillés) touche la zone admissible au sommet (40 ; 4).',
    {
      xMin: 0, xMax: 50, yMin: 0, yMax: 28, pas: 5,
      zones: [{ pts: [[0, 0], [40, 0], [40, 4], [0, 24]], color: 'blue', label: 'admissible', labelAt: [15, 7] }],
      droites: [
        { a: 10, b: 20, c: 480, color: 'blue', label: '10x + 20y = 480', labelAt: [10, 13.5] },
        { a: 1, b: 0, c: 40, color: 'slate', dashed: true, label: 'x = 40', labelAt: [44, 25] },
        { a: 350, b: 600, c: 16400, color: 'orange', dashed: true, label: 'marge = 16 400', labelAt: [33, 12.5] },
      ],
      points: [{ at: [40, 4], label: 'optimum (40 ; 4)', color: 'green', dx: 6, dy: -10 }],
    },
  ),
};

// ==========================================================================
// CHAPITRE 4 : OPTIMISATION AVEC CONTRAINTES D'ÉGALITÉ
// ==========================================================================
export const ANALYSE_CONVEXE_CH4: CurriculumChapter = {
  id: C4,
  subjectId: 'lmd_analyse_convexe',
  gradeLevel: 'lmd_entd_l2',
  order: 4,
  title: 'Chapitre 4 — Optimisation avec contraintes d’égalité',
  summary:
    "Traduire un énoncé en programme, écrire le système de Lagrange, appliquer le second ordre avec la hessienne réduite ou la hessienne bordée, traiter plusieurs contraintes, certifier la globalité et interpréter le multiplicateur.",
  contentVersion: 2,
  source: 'ENTD L2 — Analyse convexe et optimisation, chapitre 4',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p1`,
      order: 1,
      title: 'Programme sous contraintes et système de Lagrange',
      summary:
        "Écrire un programme avec égalités, vérifier la régularité des contraintes, trouver l’espace tangent, construire le lagrangien et résoudre le système du premier ordre.",
      conceptExplanation:
        "Un programme sous contraintes d’égalité s’écrit : minimiser f(x) sous g₁(x) = 0, …, gₘ(x) = 0, avec x dans un ouvert U de ℝⁿ. f est la fonction objectif et K, l’ensemble des points de U qui vérifient toutes les contraintes, est l’ensemble admissible. Une égalité exprime une quantité exactement imposée ; un plafond s’écrit avec ≤ et un minimum à assurer avec ≥. Exemple : deux canaux doivent traiter ensemble 12 unités, avec des coûts x² et 2y² ; on minimise C(x, y) = x² + 2y² sous x + y = 12.\n\n" +
        "Les contraintes sont régulières en un point admissible a si la jacobienne des contraintes est de rang m : les gradients des contraintes sont linéairement indépendants. Pour une seule égalité, il suffit que ∇g(a) ≠ 0. On suppose en général m < n, pour garder des directions de déplacement. L’espace tangent en a est l’ensemble des directions d telles que ∇gⱼ(a) · d = 0 pour tout j ; sa dimension est n − m. Pour x + y = 12 : d₁ + d₂ = 0, donc toute direction tangente s’écrit t(1 ; −1).\n\n" +
        "Le lagrangien est L(x, λ) = f(x) + λ₁g₁(x) + … + λₘgₘ(x). Les multiplicateurs d’égalité sont libres en signe. Théorème de Lagrange : si a est un extremum local sur K et si les contraintes y sont régulières, il existe un unique λ* tel que ∇f(a) + Σλⱼ*∇gⱼ(a) = 0 et g(a) = 0. C’est un système de n + m équations à n + m inconnues ; ses solutions sont des candidats, que le second ordre devra classer.\n\n" +
        "Deux variables et une égalité : Lₓ = fₓ + λgₓ = 0, L_y = f_y + λg_y = 0 et g(x, y) = 0. Pour C = x² + 2y² sous x + y = 12 : 2x + λ = 0, 4y + λ = 0 et x + y = 12, d’où (x*, y*, λ*) = (8 ; 4 ; −16).",
      formulas: [
        { name: 'Lagrangien', formula: 'L(x, \\lambda) = f(x) + \\sum_{j=1}^{m} \\lambda_j g_j(x)' },
        { name: 'Système de Lagrange', formula: '\\nabla f(a) + \\sum_{j=1}^{m} \\lambda_j^* \\nabla g_j(a) = 0, \\qquad g_j(a) = 0' },
      ],
      keyRule:
        "Lagrangien L = f + Σλⱼgⱼ, multiplicateurs libres en signe ; en un point régulier, un extremum contraint annule toutes les dérivées de L : ses solutions sont des candidats, pas encore des optimums.",
      workedExample: {
        title: 'Répartir une production imposée',
        statement:
          "Minimiser C(x, y) = x² + 2y² sous la contrainte x + y = 12.",
        methodSteps: [
          "Contrainte g = x + y − 12, de gradient (1 ; 1) non nul : régulière partout.",
          "L = x² + 2y² + λ(x + y − 12).",
          "Lₓ = 2x + λ = 0, L_y = 4y + λ = 0, donc x = 2y.",
          "x + y = 12 donne 3y = 12, y = 4, x = 8, λ = −16.",
        ],
        conclusion:
          "L’unique candidat est (8 ; 4) avec λ* = −16 ; il reste à le classer par le second ordre.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Programme',
          stepTheme: 'Objectif et contraintes',
          stepTitle: 'Écrire un programme sous contraintes',
          paragraphText:
            "Un programme précise dans un même bloc :\n" +
            "• **L’objectif** f à minimiser ou maximiser.\n" +
            "• **Les contraintes** : égalité = quantité imposée, ≤ = plafond, ≥ = minimum à assurer.\n" +
            "• **Le domaine** des variables.\n" +
            "• **Ensemble admissible** K : points qui vérifient toutes les contraintes.",
          exercise: trou(
            `${C4}_p1_q1`,
            "Dans un programme d’optimisation, l’ensemble des points qui respectent toutes les contraintes s’appelle l’ensemble ___.",
            ['admissible', 'critique', 'tangent', 'bordé'],
            0,
            "L’ensemble admissible K regroupe les décisions qui respectent toutes les contraintes et le domaine.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Régularité',
          stepTheme: 'Gradients indépendants',
          stepTitle: 'Vérifier la régularité des contraintes',
          paragraphText:
            "Les contraintes sont régulières en a si leurs gradients sont linéairement indépendants.\n" +
            "• **Une seule égalité** : il suffit que ∇g(a) ≠ 0.\n" +
            "• **Exemple** : g = x + y − 12 a pour gradient (1 ; 1), jamais nul.\n" +
            "• **Sans régularité**, le théorème de Lagrange ne s’applique pas.",
          exercise: qcm(
            `${C4}_p1_q2`,
            "La contrainte x² + y² = 25 est-elle régulière au point (3 ; 4) ?",
            [
              "Oui : son gradient (6 ; 8) n’est pas nul",
              "Non : son gradient est nul en ce point",
              "Oui, car 3 + 4 = 7",
              "Non : une contrainte courbe n’est jamais régulière",
            ],
            0,
            "Le gradient de g = x² + y² − 25 est (2x ; 2y), qui vaut (6 ; 8) en (3 ; 4) : non nul, la contrainte est régulière.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Tangente',
          stepTheme: 'Directions autorisées',
          stepTitle: 'Trouver l’espace tangent',
          paragraphText:
            "L’espace tangent regroupe les directions d telles que ∇gⱼ(a) · d = 0 pour chaque contrainte.\n" +
            "• **Dimension** : n − m.\n" +
            "• **Exemple** : pour x + y = 12, d₁ + d₂ = 0, soit d = t(1 ; −1).\n" +
            "• **Sur une contrainte courbe**, la tangente ne décrit les déplacements qu’au premier ordre.",
          visualSchema: FIG.tangent,
          exercise: qcm(
            `${C4}_p1_q3`,
            "Quelle direction engendre l’espace tangent de la contrainte 2x + 3y = 12 ?",
            ['(3 ; −2)', '(2 ; 3)', '(1 ; 1)', '(3 ; 2)'],
            0,
            "Une direction tangente vérifie 2d₁ + 3d₂ = 0 ; (3 ; −2) convient car 6 − 6 = 0. (2 ; 3) est au contraire le gradient, orthogonal à la contrainte.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Signe',
          stepTheme: 'Multiplicateurs libres',
          stepTitle: 'Construire le lagrangien',
          paragraphText:
            "Le lagrangien est L(x, λ) = f(x) + Σλⱼgⱼ(x).\n" +
            "• **Pour des égalités**, les multiplicateurs sont libres en signe.\n" +
            "• **La convention** (+ ou −) doit être annoncée : elle change le signe de λ, pas la solution x.\n" +
            "• **Exemple** : pour C, λ* = −16.",
          formula: { name: 'Lagrangien', formula: 'L(x,\\lambda) = f(x) + \\sum_j \\lambda_j g_j(x)' },
          exercise: vraiFaux(
            `${C4}_p1_q4`,
            "Vrai ou faux : dans le lagrangien d’un problème avec une contrainte d’égalité, le multiplicateur λ doit obligatoirement être positif.",
            false,
            "Pour une égalité, λ est libre en signe ; son signe dépend aussi de la convention choisie pour écrire le lagrangien.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Lagrange',
          stepTheme: 'Trois équations',
          stepTitle: 'Résoudre le système de Lagrange',
          paragraphText:
            "Deux variables, une égalité :\n" +
            "• **Lₓ** = fₓ + λgₓ = 0.\n" +
            "• **L_y** = f_y + λg_y = 0.\n" +
            "• **Contrainte** : g(x, y) = 0.\n" +
            "• **Astuce** : éliminer λ entre les deux premières équations, puis utiliser la contrainte.",
          exercise: qcm(
            `${C4}_p1_q5`,
            "On minimise x² + y² sous la contrainte x + 2y = 10, avec L = x² + y² + λ(x + 2y − 10). Quel est le candidat ?",
            ['(2 ; 4), avec λ = −4', '(4 ; 2), avec λ = −8', '(5 ; 2,5), avec λ = −10', '(2 ; 4), avec λ = 4'],
            0,
            "2x + λ = 0 et 2y + 2λ = 0 donnent x = −λ ÷ 2 et y = −λ. Alors −λ ÷ 2 − 2λ = 10, soit λ = −4, x = 2, y = 4.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Candidat ≠ optimum',
          stepTitle: 'Ne pas conclure trop vite',
          paragraphText:
            "Le système de Lagrange donne des candidats.\n" +
            "• **Il ne dit pas** s’il s’agit d’un minimum, d’un maximum ou d’une selle.\n" +
            "• **Compter les équations** ne garantit ni existence ni unicité des solutions.\n" +
            "• **Étape suivante** : le second ordre, puis la globalité.",
          exercise: vraiFaux(
            `${C4}_p1_q6`,
            "Vrai ou faux : toute solution du système de Lagrange est un minimum de l’objectif sur la contrainte.",
            false,
            "Une solution du système peut être un minimum, un maximum ou une selle sur la contrainte : il faut la classer par le second ordre.",
          ),
        },
        relierStep(
          7,
          'le système de Lagrange',
          "Chaque objet du premier ordre a sa définition.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C4}_p1_relier`,
            "Lagrange : relie chaque notion à sa définition.",
            [
              ['Lagrangien', 'f plus la somme des λⱼgⱼ'],
              ['Contraintes régulières', 'Gradients des contraintes indépendants'],
              ['Espace tangent', 'Directions d avec ∇gⱼ · d = 0'],
              ['Système de Lagrange', 'n + m équations à n + m inconnues'],
            ],
            "Le lagrangien combine objectif et contraintes ; en un point régulier, ses dérivées nulles donnent les candidats.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p2`,
      order: 2,
      title: 'Second ordre et hessienne bordée',
      summary:
        "Classer un candidat de Lagrange avec la hessienne du lagrangien sur l’espace tangent, la hessienne réduite ou la hessienne bordée, et appliquer le test du déterminant en dimension 2.",
      conceptExplanation:
        "Au candidat (a, λ*), on calcule la hessienne du lagrangien par rapport aux seules variables de décision : H = H_f(a) + Σλⱼ* H_gⱼ(a). Pour des contraintes affines, H = H_f(a). On étudie la forme q(d) = dᵀHd uniquement sur l’espace tangent : si q(d) > 0 pour toute direction tangente non nulle, a est un minimum local strict contraint ; si q(d) < 0, un maximum local strict ; si q prend les deux signes, une selle sur la contrainte.\n\n" +
        "Hessienne réduite : si les colonnes de Z forment une base de l’espace tangent, R = ZᵀHZ. Pour C = x² + 2y² sous x + y = 12 : H a pour diagonale (2, 4), Z = (1 ; −1) et R = 2 + 4 = 6 > 0 : minimum local strict.\n\n" +
        "Hessienne bordée, deux variables et une égalité : B est la matrice symétrique 3 × 3 de lignes (0, gₓ, g_y), (gₓ, Lₓₓ, Lₓ_y), (g_y, L_yₓ, L_yy), évaluée au candidat. Son déterminant vaut det B = −gₓ² L_yy + 2gₓg_y Lₓ_y − g_y² Lₓₓ. Avec v = (g_y ; −gₓ), qui engendre la tangente, vᵀHv = −det B. Test : det B < 0 donne un minimum local strict, det B > 0 un maximum local strict, det B = 0 ne permet pas de conclure.\n\n" +
        "Précautions : ces signes concernent la hessienne bordée, pas la hessienne ordinaire ; on n’applique pas Sylvester à B (son premier coefficient est nul). Exemple : maximiser xy sous x + y = 6 donne (3 ; 3) avec λ* = −3 ; la hessienne ordinaire de xy est indéfinie, mais B a pour lignes (0, 1, 1), (1, 0, 1), (1, 1, 0) et det B = 2 > 0 : maximum. Sur la contrainte, xy = 9 − (x − 3)² ≤ 9. Pour une contrainte courbe, la courbure vient aussi de la contrainte : pour f = y sur le cercle x² + y² = 1, H_f = 0 mais la hessienne du lagrangien vaut 2λI, ce qui sépare le maximum (0 ; 1) du minimum (0 ; −1).",
      formulas: [
        { name: 'Hessienne bordée (2 variables, 1 égalité)', formula: 'B = \\begin{pmatrix} 0 & g_x & g_y \\\\ g_x & L_{xx} & L_{xy} \\\\ g_y & L_{yx} & L_{yy} \\end{pmatrix}' },
        { name: 'Déterminant', formula: '\\det B = -g_x^2 L_{yy} + 2 g_x g_y L_{xy} - g_y^2 L_{xx}' },
        { name: 'Hessienne réduite', formula: 'R = Z^T H_{xx} L \\, Z' },
      ],
      keyRule:
        "On teste la hessienne du lagrangien sur les seules directions tangentes ; avec deux variables et une égalité : det B < 0 donne un minimum local strict, det B > 0 un maximum local strict, det B = 0 ne décide pas.",
      workedExample: {
        title: 'Classer le candidat du coût minimal',
        statement:
          "Pour C = x² + 2y² sous x + y = 12, le candidat est (8 ; 4) avec λ* = −16. Le classer avec la hessienne bordée, puis vérifier la globalité.",
        methodSteps: [
          "gₓ = g_y = 1 ; Lₓₓ = 2, L_yy = 4, Lₓ_y = 0.",
          "det B = −1 × 4 + 0 − 1 × 2 = −6 < 0 : minimum local strict.",
          "Globalité par substitution : C(x, 12 − x) = 3(x − 8)² + 96.",
        ],
        conclusion:
          "(8 ; 4) est l’unique minimum global, de coût 96 ; il reste admissible si l’on impose x ≥ 0 et y ≥ 0.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Hessienne de L',
          stepTheme: 'Courbure admissible',
          stepTitle: 'Calculer la hessienne du lagrangien',
          paragraphText:
            "Au candidat, H = H_f(a) + Σλⱼ* H_gⱼ(a), les multiplicateurs étant fixés.\n" +
            "• **Contraintes affines** : H_g = 0, donc H = H_f.\n" +
            "• **Contraintes courbes** : la courbure de la contrainte compte.\n" +
            "• **On teste** dᵀHd seulement sur les directions tangentes.",
          exercise: trou(
            `${C4}_p2_q1`,
            "Lorsque toutes les contraintes sont affines, la hessienne du lagrangien en x est égale à la hessienne de ___.",
            ['l’objectif f', 'la contrainte g', 'la matrice bordée', 'l’identité'],
            0,
            "Une contrainte affine a une hessienne nulle : seul l’objectif apporte de la courbure.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Réduite',
          stepTheme: 'R = ZᵀHZ',
          stepTitle: 'Utiliser la hessienne réduite',
          paragraphText:
            "Si Z contient une base de l’espace tangent, on étudie R = ZᵀHZ.\n" +
            "• **R définie positive** : minimum local strict.\n" +
            "• **R définie négative** : maximum local strict.\n" +
            "• **Exemple** : H de diagonale (2, 4), Z = (1 ; −1), R = 6.",
          formula: { name: 'Hessienne réduite', formula: 'R = Z^T H Z' },
          exercise: qcm(
            `${C4}_p2_q2`,
            "On minimise x² + 3y² sous x + y = 8. La hessienne a pour diagonale (2, 6) et la tangente est engendrée par Z = (1 ; −1). Que vaut R et que conclure ?",
            ['R = 8 > 0 : minimum local strict', 'R = −4 : maximum local strict', 'R = 12 > 0 : minimum local strict', 'R = 0 : pas de conclusion'],
            0,
            "R = 1 × 2 × 1 + (−1) × 6 × (−1) = 2 + 6 = 8 > 0 : la courbure tangentielle est positive, le candidat est un minimum local strict.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Bordée',
          stepTheme: 'Le déterminant',
          stepTitle: 'Calculer le déterminant de la hessienne bordée',
          paragraphText:
            "Pour deux variables et une égalité : det B = −gₓ² L_yy + 2gₓg_y Lₓ_y − g_y² Lₓₓ.\n" +
            "• **Toutes les dérivées** sont évaluées au même candidat.\n" +
            "• **Exemple** : gₓ = g_y = 1, Lₓₓ = 2, L_yy = 4 : det B = −6.",
          formula: { name: 'Déterminant', formula: '\\det B = -g_x^2 L_{yy} + 2 g_x g_y L_{xy} - g_y^2 L_{xx}' },
          exercise: qcm(
            `${C4}_p2_q3`,
            "Pour la contrainte x + 2y = 10 et un lagrangien de dérivées secondes Lₓₓ = 2, L_yy = 2 et Lₓ_y = 0, que vaut det B et que conclure ?",
            ['−10 : minimum local strict', '10 : maximum local strict', '−6 : minimum local strict', '0 : pas de conclusion'],
            0,
            "gₓ = 1 et g_y = 2 : det B = −1 × 2 + 0 − 4 × 2 = −10 < 0, donc minimum local strict.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Test',
          stepTheme: 'Signe de det B',
          stepTitle: 'Appliquer le test bordé',
          paragraphText:
            "Deux variables, une égalité régulière :\n" +
            "• **det B < 0** : minimum local strict.\n" +
            "• **det B > 0** : maximum local strict.\n" +
            "• **det B = 0** : test insuffisant, réduire à une variable.\n" +
            "• **Raison** : la courbure tangentielle vaut −det B.",
          exercise: trou(
            `${C4}_p2_q4`,
            "Avec deux variables et une seule égalité, un déterminant de la hessienne bordée strictement positif indique un ___ local strict.",
            ['maximum', 'minimum', 'point selle', 'point singulier'],
            0,
            "La courbure tangentielle vaut −det B : si det B > 0, elle est négative, et le candidat est un maximum local strict.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Hessienne ordinaire',
          stepTitle: 'Ne pas tester la hessienne ordinaire partout',
          paragraphText:
            "La hessienne ordinaire de f ne doit pas être testée dans toutes les directions du plan.\n" +
            "• **Exemple** : xy a une hessienne indéfinie, pourtant xy sous x + y = 6 a un maximum en (3 ; 3).\n" +
            "• **Sylvester** ne s’applique pas à B : son premier coefficient est nul.\n" +
            "• **Seule compte** la courbure le long de la contrainte.",
          visualSchema: FIG.hyperboles,
          exercise: vraiFaux(
            `${C4}_p2_q5`,
            "Vrai ou faux : comme la hessienne ordinaire de f(x, y) = xy est indéfinie, le problème « maximiser xy sous x + y = 6 » ne peut pas avoir de maximum.",
            false,
            "Sur la contrainte, xy = 9 − (x − 3)² ≤ 9 : le maximum existe en (3 ; 3). Seule la courbure dans la direction tangente compte.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Produit sous somme fixée',
          stepTitle: 'Résoudre un problème complet',
          paragraphText:
            "Démarche complète pour maximiser xy sous x + y = s :\n" +
            "• **Premier ordre** : y + λ = 0, x + λ = 0, x + y = s, donc x = y = s ÷ 2.\n" +
            "• **Second ordre** : B de lignes (0, 1, 1), (1, 0, 1), (1, 1, 0), det B = 2 > 0.\n" +
            "• **Globalité** : par substitution, une parabole tournée vers le bas.",
          exercise: qcm(
            `${C4}_p2_q6`,
            "Quel est le maximum de xy sous la contrainte x + y = 10 ?",
            ['25, en (5 ; 5)', '25, mais c’est un minimum', '0, en (10 ; 0)', '16, en (2 ; 8)'],
            0,
            "Le système donne x = y = 5 ; det B = 2 > 0 confirme un maximum ; par substitution, xy = 25 − (x − 5)² ≤ 25.",
          ),
        },
        relierStep(
          7,
          'la hessienne bordée',
          "Chaque signe du déterminant a sa conclusion.\nAvant de continuer, vérifie que tu sais relier chaque cas à sa conclusion, de tête.",
          relier(
            `${C4}_p2_relier`,
            "Test bordé : relie chaque cas à sa conclusion.",
            [
              ['det B < 0', 'Minimum local strict'],
              ['det B > 0', 'Maximum local strict'],
              ['det B = 0', 'Test insuffisant'],
              ['Hessienne réduite', 'ZᵀHZ sur les directions tangentes'],
            ],
            "Avec deux variables et une égalité, le signe de det B est l’opposé de la courbure tangentielle.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p3`,
      order: 3,
      title: 'Plusieurs contraintes, méthode complète et globalité',
      summary:
        "Construire la matrice bordée par blocs, utiliser les mineurs bordés, suivre la méthode en huit étapes, certifier la globalité et traiter les cas limites (déterminant nul, point singulier).",
      conceptExplanation:
        "Pour m < n égalités régulières, avec J la jacobienne des contraintes et H la hessienne du lagrangien, la matrice bordée s’écrit par blocs : en haut un bloc nul m × m et J, en bas Jᵀ et H. Elle est de taille (m + n) × (m + n), les multiplicateurs d’abord, puis les variables. On note D_r le déterminant du bloc principal supérieur gauche de taille r. Test des mineurs bordés (les m premières colonnes de J doivent former une matrice inversible) : pour k = 1, …, n − m, si (−1)ᵐ D₂ₘ₊ₖ > 0 pour tout k, minimum local strict ; si (−1)ᵐ⁺ᵏ D₂ₘ₊ₖ > 0 pour tout k, maximum local strict. Pour un minimum, tous les mineurs testés ont le signe de (−1)ᵐ ; pour un maximum, ils alternent. Un mineur nul rend le test insuffisant.\n\n" +
        "Exemple : minimiser x² + y² + z² sous x + y + z = 6 donne (2 ; 2 ; 2) avec λ = −4 ; D₃ = −4 et D₄ = −12 sont négatifs (m = 1) : minimum local strict, global par convexité, de valeur 12. Avec en plus x − y = 0 (m = 2), D₅ = 12 > 0 : minimum strict.\n\n" +
        "Méthode en huit étapes : 1) formuler le programme ; 2) examiner l’existence (compacité, coercivité) ; 3) vérifier la régularité et mettre à part les points singuliers ; 4) construire L avec une convention annoncée ; 5) résoudre le premier ordre et éliminer les points non admissibles ; 6) calculer le second ordre ; 7) vérifier la portée (locale ou globale, frontières, singularités) ; 8) conclure avec la décision, la valeur, les unités et une vérification.\n\n" +
        "Certificats de globalité : si f est convexe et les contraintes affines, toute solution admissible du système de Lagrange est un minimum global (unique si f est strictement convexe) ; plus généralement, si x ↦ L(x, λ*) est convexe et stationnaire en a admissible, a est un minimum global. Cas limites : sous y = 0, x⁴, −x⁴ et x³ ont toutes det B = 0 en (0 ; 0), avec un minimum, un maximum et aucun extremum : la substitution décide. Sans régularité, Lagrange peut manquer l’optimum : pour minimiser x sous x² = 0, le seul point admissible 0 est optimal mais f′(0) + λg′(0) = 1 ≠ 0. On étudie donc toujours les points singuliers à part.",
      formulas: [
        { name: 'Matrice bordée par blocs', formula: 'B = \\begin{pmatrix} 0_{m \\times m} & J \\\\ J^T & H \\end{pmatrix}' },
        { name: 'Mineurs bordés (minimum)', formula: '(-1)^m D_{2m+k} > 0, \\quad k = 1, \\dots, n - m' },
      ],
      keyRule:
        "Matrice bordée de taille (m + n) ; minimum si les mineurs D₂ₘ₊ₖ ont tous le signe de (−1)ᵐ ; objectif convexe et contraintes affines : tout candidat de Lagrange est un minimum global ; les points singuliers s’étudient à part.",
      workedExample: {
        title: 'Répartition équilibrée sur trois postes',
        statement:
          "Minimiser x² + y² + z² sous x + y + z = 6.",
        methodSteps: [
          "Premier ordre : 2x + λ = 2y + λ = 2z + λ = 0, donc x = y = z ; la contrainte donne (2 ; 2 ; 2) et λ = −4.",
          "Matrice bordée 4 × 4 : lignes (0, 1, 1, 1), (1, 2, 0, 0), (1, 0, 2, 0), (1, 0, 0, 2).",
          "Mineurs : D₃ = −4 et D₄ = −12, tous du signe de (−1)¹ : minimum local strict.",
          "Objectif strictement convexe et contrainte affine : minimum global unique, de valeur 12.",
        ],
        conclusion:
          "La répartition égale (2 ; 2 ; 2) minimise le coût, qui vaut 12 ; on le vérifie aussi par x² + y² + z² ≥ (x + y + z)² ÷ 3 = 12.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Blocs',
          stepTheme: 'Taille de B',
          stepTitle: 'Construire la matrice bordée par blocs',
          paragraphText:
            "Avec m égalités et n variables :\n" +
            "• **En haut** : un bloc nul m × m, puis la jacobienne J.\n" +
            "• **En bas** : Jᵀ, puis la hessienne H du lagrangien.\n" +
            "• **Taille** : (m + n) × (m + n), multiplicateurs d’abord.",
          formula: { name: 'Matrice bordée', formula: 'B = \\begin{pmatrix} 0 & J \\\\ J^T & H \\end{pmatrix}' },
          exercise: qcm(
            `${C4}_p3_q1`,
            "Un problème comporte 4 variables et 2 contraintes d’égalité. Quelle est la taille de sa matrice bordée ?",
            ['6 × 6', '4 × 4', '8 × 8', '2 × 4'],
            0,
            "La taille est (m + n) × (m + n) = (2 + 4) × (2 + 4) = 6 × 6.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Mineurs',
          stepTheme: 'Signes à tester',
          stepTitle: 'Utiliser les mineurs bordés',
          paragraphText:
            "On teste les n − m mineurs D₂ₘ₊ₖ, pour k = 1, …, n − m.\n" +
            "• **Minimum strict** : tous du signe de (−1)ᵐ.\n" +
            "• **Maximum strict** : ils alternent, (−1)ᵐ⁺ᵏ D₂ₘ₊ₖ > 0.\n" +
            "• **Cas n = 2, m = 1** : un seul mineur, D₃ = det B.\n" +
            "• **Un mineur nul** : test insuffisant.",
          exercise: qcm(
            `${C4}_p3_q2`,
            "Pour 3 variables et une seule contrainte d’égalité, quels signes des mineurs bordés D₃ et D₄ certifient un minimum local strict ?",
            ['D₃ < 0 et D₄ < 0', 'D₃ > 0 et D₄ < 0', 'D₃ > 0 et D₄ > 0', 'D₃ < 0 et D₄ > 0'],
            0,
            "Avec m = 1, les mineurs testés doivent avoir le signe de (−1)¹, donc être tous négatifs. L’alternance D₃ > 0, D₄ < 0 correspondrait à un maximum.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Trois décisions',
          stepTitle: 'Résoudre un problème à trois variables',
          paragraphText:
            "Pour minimiser x² + y² + z² sous x + y + z = s :\n" +
            "• **Premier ordre** : 2x + λ = 2y + λ = 2z + λ = 0, donc x = y = z.\n" +
            "• **Second ordre** : mineurs bordés négatifs.\n" +
            "• **Globalité** : objectif strictement convexe, contrainte affine.",
          exercise: qcm(
            `${C4}_p3_q3`,
            "Quel est le minimum de x² + y² + z² sous la contrainte x + y + z = 9 ?",
            ['27, en (3 ; 3 ; 3)', '81, en (9 ; 0 ; 0)', '9, en (3 ; 3 ; 3)', '29, en (2 ; 3 ; 4)'],
            0,
            "x = y = z et x + y + z = 9 donnent (3 ; 3 ; 3), de valeur 9 + 9 + 9 = 27 ; c’est le minimum global car l’objectif est strictement convexe et la contrainte affine.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Globalité',
          stepTheme: 'Certificats',
          stepTitle: 'Certifier un minimum global',
          paragraphText:
            "Deux certificats de globalité :\n" +
            "• **f convexe et contraintes affines** : toute solution admissible de Lagrange est un minimum global.\n" +
            "• **L(x, λ*) convexe en x** et stationnaire en a admissible : a est un minimum global.\n" +
            "• **Pour un maximum** : remplacer convexe par concave.\n" +
            "• **Comparer quelques candidats** ne suffit pas toujours.",
          exercise: trou(
            `${C4}_p3_q4`,
            "Si l’objectif est convexe et les contraintes d’égalité sont ___, toute solution admissible du système de Lagrange est un minimum global.",
            ['affines', 'quelconques', 'circulaires', 'absentes'],
            0,
            "Avec des contraintes affines, l’inégalité du gradient montre que le candidat minimise f sur tout l’ensemble admissible.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Cas limites',
          stepTitle: 'Traiter les cas limites',
          paragraphText:
            "Deux situations où le calcul standard ne suffit pas :\n" +
            "• **det B = 0** : sous y = 0, x⁴, −x⁴ et x³ donnent un minimum, un maximum, aucun extremum ; la substitution décide.\n" +
            "• **Point singulier** (contrainte non régulière) : Lagrange peut manquer l’optimum.\n" +
            "• **Exemple** : minimiser x sous x² = 0 ; l’optimum 0 ne vérifie pas le système.",
          exercise: vraiFaux(
            `${C4}_p3_q5`,
            "Vrai ou faux : un point admissible où la contrainte n’est pas régulière peut être écarté sans étude, puisque le système de Lagrange ne le fait pas apparaître.",
            false,
            "Un point singulier peut être l’optimum (minimiser x sous x² = 0) : on l’étudie directement, on ne l’écarte jamais.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Huit étapes',
          stepTitle: 'Suivre la méthode complète',
          paragraphText:
            "Les huit étapes :\n" +
            "• **1-3** : formuler, examiner l’existence, vérifier la régularité.\n" +
            "• **4-5** : construire L, résoudre le premier ordre, éliminer les points non admissibles.\n" +
            "• **6** : second ordre (bordée ou réduite).\n" +
            "• **7-8** : portée locale ou globale, puis conclusion chiffrée avec unités.",
          visualSchema: FIG.methode,
          exercise: qcm(
            `${C4}_p3_q6`,
            "Dans la méthode complète, que fait-on juste après avoir résolu le système du premier ordre et éliminé les points non admissibles ?",
            [
              "Calculer le second ordre : hessienne bordée ou réduite",
              "Conclure directement que le candidat est optimal",
              "Construire le lagrangien",
              "Formuler le programme",
            ],
            0,
            "Le premier ordre ne fournit que des candidats ; l’étape suivante est le second ordre, puis la vérification de la portée globale.",
          ),
        },
        relierStep(
          7,
          'les contraintes multiples',
          "Chaque outil a son rôle dans la méthode.\nAvant de continuer, vérifie que tu sais relier chaque notion à son rôle, de tête.",
          relier(
            `${C4}_p3_relier`,
            "Méthode : relie chaque notion à son rôle.",
            [
              ['Matrice bordée', 'Bloc nul, jacobienne J et hessienne H'],
              ['Mineurs bordés, minimum', 'Tous du signe de (−1)ᵐ'],
              ['f convexe, contraintes affines', 'Lagrange donne un minimum global'],
              ['Point singulier', 'À étudier directement'],
            ],
            "La matrice bordée et ses mineurs classent les candidats ; la convexité certifie la globalité ; les points singuliers s’étudient à part.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p4`,
      order: 4,
      title: 'Modéliser, interpréter et analyser la sensibilité',
      summary:
        "Passer d’un énoncé à un programme, justifier qu’une inégalité devient active, résoudre des problèmes de budget, de surface et de marge, et interpréter le multiplicateur comme une sensibilité.",
      conceptExplanation:
        "Grille de lecture avant de calculer : 1) décisions, nommées avec leurs unités ; 2) objectif (recette, marge, coût, surface, indicateur) ; 3) contraintes traduites en égalités ou inégalités, avec la non-négativité ; 4) type de modèle (continu ou entier, linéaire ou non, convexe ou non) ; 5) validation de la solution.\n\n" +
        "Marge sous ressources limitées : un atelier maximise 350x + 600y (FCFA) sous des capacités en minutes, dont 10x + 20y ≤ 480 et x ≤ 40, avec x et y entiers. Certificat : 350x + 600y = 30(10x + 20y) + 50x ≤ 30 × 480 + 50 × 40 = 16 400, borne atteinte en (40 ; 4) : c’est l’optimum. Certaines ressources restent inutilisées (32 minutes de repassage).\n\n" +
        "Budget à saturer : maximiser l’indicateur S(x, y) = 2 ln(1 + x) + ln(1 + y) sous 2x + y ≤ 12 (dizaines de milliers de FCFA). Les deux dérivées de S sont positives, donc tout budget non dépensé peut être utilisé pour améliorer S : l’optimum vérifie 2x + y = 12. On obtient (4 ; 4). Pour U = a ln x + b ln y sous px + qy = M, la solution est x* = aM ÷ (p(a + b)) et y* = bM ÷ (q(a + b)).\n\n" +
        "Surface : un rectangle adossé à un mur, clôturé sur trois côtés par 60 m (deux largeurs x et une longueur y) ; maximiser xy sous 2x + y = 60 donne (15 ; 30) avec λ = −15 et une aire de 450 m², car A = −2(x − 15)² + 450. Demande minimale : minimiser x² + 2y² sous x + y ≥ 12 avec des plafonds 9 et 8 ; si x + y > 12, on peut réduire une coordonnée et baisser le coût, donc l’optimum vérifie x + y = 12 et vaut (8 ; 4). On ne remplace jamais une inégalité par une égalité sans l’avoir justifié.\n\n" +
        "Sensibilité : pour le coût x² + 2y² sous x + y = B, la valeur optimale est V(B) = 2B² ÷ 3 et λ*(B) = −4B ÷ 3, d’où V′(B) = −λ*(B). À B = 12, une unité supplémentaire à traiter augmente le coût optimal d’environ 16. Le signe du multiplicateur dépend de la convention du lagrangien.",
      formulas: [
        { name: 'Allocation logarithmique', formula: 'x^* = \\dfrac{a M}{p(a+b)}, \\qquad y^* = \\dfrac{b M}{q(a+b)}' },
        { name: 'Sensibilité', formula: "V'(B) = -\\lambda^*(B)" },
      ],
      keyRule:
        "Nommer décisions, objectif et contraintes avant de calculer ; une inégalité ne devient une égalité qu’après justification (monotonie) ; le multiplicateur mesure la variation de la valeur optimale quand la contrainte bouge.",
      workedExample: {
        title: 'Aménager un terrain avec une clôture limitée',
        statement:
          "Un rectangle s’appuie sur un mur ; ses trois autres côtés (deux largeurs x et une longueur y) utilisent 60 m de clôture. Maximiser l’aire.",
        methodSteps: [
          "Programme : maximiser A = xy sous 2x + y = 60, avec x, y ≥ 0 (mètres).",
          "L = xy + λ(2x + y − 60) : y + 2λ = 0 et x + λ = 0, donc y = 2x ; puis 4x = 60.",
          "Candidat : x = 15, y = 30, λ = −15.",
          "Globalité : A(x, 60 − 2x) = −2(x − 15)² + 450 sur 0 ≤ x ≤ 30.",
        ],
        conclusion:
          "L’aire maximale est 450 m², pour une largeur de 15 m et une longueur de 30 m ; les extrémités donnent une aire nulle.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'methode',
          stepBadge: 'Modéliser',
          stepTheme: 'Grille de lecture',
          stepTitle: 'Traduire un énoncé en programme',
          paragraphText:
            "Avant tout calcul :\n" +
            "• **Décisions** et unités : que choisit-on ?\n" +
            "• **Objectif** : recette, marge, coût, surface ou indicateur.\n" +
            "• **Contraintes** : égalités, inégalités, non-négativité.\n" +
            "• **Type** : continu ou entier, convexe ou non ; puis **validation**.",
          exercise: trou(
            `${C4}_p4_q1`,
            "Avant de calculer, on nomme les ___ et leurs unités, c’est-à-dire ce que l’on choisit.",
            ['décisions', 'contraintes', 'multiplicateurs', 'résidus'],
            0,
            "La première ligne de la grille identifie les décisions (variables) et leurs unités ; viennent ensuite l’objectif et les contraintes.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'exemple',
          stepBadge: 'Surface',
          stepTheme: 'Clôture limitée',
          stepTitle: 'Maximiser une surface',
          paragraphText:
            "Rectangle adossé à un mur, clôture sur trois côtés :\n" +
            "• **Programme** : maximiser xy sous 2x + y = longueur de clôture.\n" +
            "• **Lagrange** : y = 2x.\n" +
            "• **Exemple** : 60 m donnent 15 m × 30 m, soit 450 m².",
          visualSchema: FIG.cloture,
          exercise: qcm(
            `${C4}_p4_q2`,
            "Un rectangle adossé à un mur est clôturé sur trois côtés (deux largeurs x et une longueur y) avec 80 m de clôture. Quelle est l’aire maximale ?",
            ['800 m², avec x = 20 m et y = 40 m', '1 600 m², avec x = y = 40 m', '800 m², avec x = 40 m et y = 20 m', '400 m², avec x = y = 20 m'],
            0,
            "Maximiser xy sous 2x + y = 80 : y = 2x, donc 4x = 80, x = 20, y = 40 et l’aire vaut 800 m². Le carré de 40 m demanderait 120 m de clôture.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Inégalité active ?',
          stepTitle: 'Justifier qu’une inégalité devient une égalité',
          paragraphText:
            "Une contrainte ≤ ou ≥ n’est pas forcément active à l’optimum.\n" +
            "• **Argument de monotonie** : si l’objectif croît avec chaque variable, le budget sera entièrement dépensé.\n" +
            "• **Contre-exemple** : dans un atelier, certaines ressources restent inutilisées.\n" +
            "• **Sinon** : étudier les cas actifs avec les conditions KKT.",
          exercise: vraiFaux(
            `${C4}_p4_q3`,
            "Vrai ou faux : une contrainte de budget 2x + y ≤ 12 peut toujours être remplacée par 2x + y = 12, sans justification.",
            false,
            "Il faut d’abord justifier que le budget est entièrement utilisé, par exemple parce que l’objectif croît avec x et y ; sinon la contrainte peut rester inactive.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'exemple',
          stepBadge: 'Budget',
          stepTheme: 'Allocation',
          stepTitle: 'Répartir un budget',
          paragraphText:
            "Pour maximiser a ln x + b ln y sous px + qy = M :\n" +
            "• **Part du budget** pour le premier bien : a ÷ (a + b).\n" +
            "• **Solution** : x* = aM ÷ (p(a + b)) et y* = bM ÷ (q(a + b)).\n" +
            "• **Ce sont des modèles pédagogiques**, pas des lois du comportement.",
          formula: { name: 'Allocation', formula: 'x^* = \\dfrac{aM}{p(a+b)}, \\quad y^* = \\dfrac{bM}{q(a+b)}' },
          visualSchema: FIG.budget,
          exercise: qcm(
            `${C4}_p4_q4`,
            "Quelle est la solution de « maximiser 2 ln x + ln y sous x + y = 9 », avec x > 0 et y > 0 ?",
            ['(6 ; 3)', '(3 ; 6)', '(4,5 ; 4,5)', '(9 ; 0)'],
            0,
            "a = 2, b = 1, p = q = 1, M = 9 : x* = 2 × 9 ÷ 3 = 6 et y* = 1 × 9 ÷ 3 = 3. Les deux tiers du budget vont au premier bien.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Sensibilité',
          stepTheme: 'Valeur du multiplicateur',
          stepTitle: 'Interpréter le multiplicateur',
          paragraphText:
            "Le multiplicateur mesure la sensibilité de la valeur optimale à la contrainte.\n" +
            "• **Exemple** : coût x² + 2y² sous x + y = B, V(B) = 2B² ÷ 3.\n" +
            "• **Relation** : V′(B) = −λ*(B) avec la convention L = f + λg.\n" +
            "• **À B = 12** : une unité de plus coûte environ 16.",
          formula: { name: 'Sensibilité', formula: "V'(B) = -\\lambda^*(B)" },
          visualSchema: FIG.multiplicateur,
          exercise: qcm(
            `${C4}_p4_q5`,
            "Pour le coût x² + 2y² sous x + y = B, le coût optimal vaut V(B) = 2B² ÷ 3. Environ de combien augmente-t-il quand B passe de 9 à 10 ?",
            ['Environ 12', 'Environ 6', 'Environ 54', 'Environ 1'],
            0,
            "V′(B) = 4B ÷ 3, donc V′(9) = 12 : le coût optimal augmente d’environ 12 (exactement 38 ÷ 3 ≈ 12,7).",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Certificat',
          stepTheme: 'Programme linéaire',
          stepTitle: 'Certifier l’optimum d’une marge linéaire',
          paragraphText:
            "Pour un programme linéaire, on peut majorer l’objectif par une combinaison des contraintes.\n" +
            "• **Exemple** : 350x + 600y = 30(10x + 20y) + 50x ≤ 30 × 480 + 50 × 40.\n" +
            "• **Si un point admissible atteint la borne**, il est optimal.\n" +
            "• **Vérifier** ensuite chaque ressource : certaines restent inutilisées.",
          visualSchema: FIG.marge,
          exercise: qcm(
            `${C4}_p4_q6`,
            "Une marge vaut 300x + 500y, avec 10x + 20y ≤ 400, x ≤ 30 et x, y ≥ 0. En écrivant 300x + 500y = 25(10x + 20y) + 50x, quelle borne obtient-on, et quel point l’atteint ?",
            ['11 500, atteinte en (30 ; 5)', '10 000, atteinte en (0 ; 20)', '11 500, atteinte en (30 ; 0)', '13 000, atteinte en (30 ; 10)'],
            0,
            "25 × 400 + 50 × 30 = 10 000 + 1 500 = 11 500. En (30 ; 5) : 10 × 30 + 20 × 5 = 400 et la marge vaut 9 000 + 2 500 = 11 500 : c’est l’optimum.",
          ),
        },
        relierStep(
          7,
          'la modélisation',
          "Chaque phrase d’un énoncé se traduit en contrainte.\nAvant de terminer, vérifie que tu sais relier chaque phrase à sa traduction, de tête.",
          relier(
            `${C4}_p4_relier`,
            "Modélisation : relie chaque élément à sa traduction.",
            [
              ['Quantité exactement imposée', 'Contrainte d’égalité'],
              ['Plafond à ne pas dépasser', 'Contrainte ≤'],
              ['Minimum à assurer', 'Contrainte ≥'],
              ['Dérivée de la valeur optimale', 'Opposé du multiplicateur'],
            ],
            "Égalités, plafonds et minimums se traduisent différemment ; le multiplicateur mesure la sensibilité de l’optimum.",
          ),
        ),
      ],
    }),
  ],
};
