import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from './_helpers';
import { courbe, ellipse, plan, processus } from './_figures';

const C5 = 'lmd_entd_l2_analyse_convexe_ch5';

// Figures dessinées par le code : elles reprennent les nombres de la carte, jamais ceux de la question.
const FIG = {
  descente: courbe(
    'Trois pas de descente de gradient',
    'f(x) = (x − 3)², x₀ = 0 et α = 1 ÷ 4 : x₁ = 1,5, x₂ = 2,25, x₃ = 2,625. À chaque pas, l’écart à 3 est divisé par 2 et f diminue.',
    {
      xMin: -0.5, xMax: 6.5, yMin: 0, yMax: 10, xStep: 1, yStep: 2, xLabel: 'x', yLabel: 'y',
      curves: [{ label: 'f(x) = (x − 3)²', color: 'blue', pieces: [{ expr: '(x-3)^2', from: -0.5, to: 6.5 }] }],
      points: [
        { x: 0, y: 9, label: 'x₀', color: 'orange' },
        { x: 1.5, y: 2.25, label: 'x₁', color: 'orange' },
        { x: 2.25, y: 0.5625, label: 'x₂', color: 'orange' },
        { x: 2.625, y: 0.140625, label: 'x₃', color: 'green' },
      ],
    },
  ),
  pas: courbe(
    'Le pas décide de tout',
    'Écart xₖ − 3 pour f(x) = (x − 3)² depuis x₀ = 0 : il est multiplié par 1 − 2α à chaque pas. α = 0,4 : facteur 0,2, convergence ; α = 1 : facteur −1, la suite alterne entre 0 et 6 ; α = 1,1 : facteur −1,2, divergence.',
    {
      xMin: 0, xMax: 4, yMin: -8, yMax: 8, xStep: 1, yStep: 2, xLabel: 'k', yLabel: 'xₖ − 3',
      curves: [
        {
          label: 'α = 0,4 : converge',
          color: 'green',
          pieces: [
            { expr: '-3+2.4*x', from: 0, to: 1 },
            { expr: '0.48*x-1.08', from: 1, to: 2 },
            { expr: '0.096*x-0.312', from: 2, to: 3 },
            { expr: '0.0192*x-0.0816', from: 3, to: 4 },
          ],
        },
        {
          label: 'α = 1 : alterne',
          color: 'orange',
          pieces: [
            { expr: '-3+6*x', from: 0, to: 1 },
            { expr: '9-6*x', from: 1, to: 2 },
            { expr: '6*x-15', from: 2, to: 3 },
            { expr: '21-6*x', from: 3, to: 4 },
          ],
        },
        {
          label: 'α = 1,1 : diverge',
          color: 'violet',
          pieces: [
            { expr: '-3+6.6*x', from: 0, to: 1 },
            { expr: '11.52-7.92*x', from: 1, to: 2 },
            { expr: '9.504*x-23.328', from: 2, to: 3 },
            { expr: '39.4064-11.4048*x', from: 3, to: 4 },
          ],
        },
      ],
      horizontalLines: [{ y: 0, label: 'cible : écart nul', color: 'slate' }],
    },
  ),
  direction: plan(
    'Les directions de descente forment un demi-plan',
    'En un point où ∇f = (1 ; 2), les directions d avec ∇f · d < 0 sont du côté opposé au gradient (zone colorée). −∇f = (−1 ; −2) en fait partie.',
    {
      xMin: -4, xMax: 4, yMin: -3, yMax: 3, pas: 1,
      zones: [{ pts: [[-4, 2], [4, -2], [4, -3], [-4, -3]], color: 'orange', label: 'directions de descente', labelAt: [1.9, -2.4], opacity: 0.55 }],
      droites: [{ a: 1, b: 2, c: 0, color: 'slate', dashed: true, label: '∇f · d = 0', labelAt: [-2.7, 2.2] }],
      segments: [
        { a: [0, 0], b: [1, 2], color: 'green', arrow: true, label: '∇f = (1 ; 2)', labelAt: [2.2, 2.2] },
        { a: [0, 0], b: [-1, -2], color: 'orange', arrow: true, label: '−∇f', labelAt: [-1.7, -2.2] },
      ],
    },
  ),
  armijo: courbe(
    'Le seuil d’Armijo',
    'f(x) = (x − 3)² en x = 0, direction d = 6, donc ∇f · d = −36 ; avec c = 0,25 le seuil est 9 − 9α. Un pas est accepté tant que la courbe bleue reste sous la droite orange : ici α ≤ 0,75.',
    {
      xMin: 0, xMax: 1, yMin: -2, yMax: 10, xStep: 0.25, yStep: 2, xLabel: 'α',
      curves: [
        { label: 'f(x + αd)', color: 'blue', pieces: [{ expr: '(6*x-3)^2', from: 0, to: 1 }] },
        { label: 'premier ordre : 9 − 36α', color: 'violet', pieces: [{ expr: '9-36*x', from: 0, to: 0.3 }] },
        { label: 'seuil d’Armijo : 9 − 9α', color: 'orange', pieces: [{ expr: '9-9*x', from: 0, to: 1 }] },
      ],
      verticalLines: [{ x: 0.75, label: 'α ≤ 0,75 accepté', color: 'green' }],
    },
  ),
  reductions: processus(
    'La recherche par réductions',
    'On part d’un pas α₀ et on le multiplie par β (entre 0 et 1) tant qu’il ne convient pas, avec une limite d’essais.',
    {
      direction: 'vertical',
      steps: [
        { label: 'Essayer α = α₀', kind: 'start', color: 'blue' },
        { label: 'Le point x + αd est-il dans le domaine et vérifie-t-il Armijo ?', kind: 'decision', color: 'violet', branchLabel: 'Non', branchTarget: 'α devient βα, puis on réessaie' },
        { label: 'Oui : pas accepté', sublabel: 'au-delà de la limite d’essais : échec signalé', kind: 'end', color: 'green' },
      ],
    },
  ),
  newton1: courbe(
    'Newton : minimiser le modèle de Taylor',
    'f(x) = x⁴ + x² ÷ 2 en x₀ = 1 : f′(1) = 5, f″(1) = 13. Le modèle quadratique (orange) a son minimum en 1 − 5 ÷ 13 = 8 ÷ 13 ≈ 0,62 : c’est x₁.',
    {
      xMin: -0.5, xMax: 1.3, yMin: 0, yMax: 2.5, xStep: 0.25, yStep: 0.5, xLabel: 'x', yLabel: 'y',
      curves: [
        { label: 'f(x) = x⁴ + x² ÷ 2', color: 'blue', pieces: [{ expr: 'x^4+x^2/2', from: -0.5, to: 1.15 }] },
        { label: 'modèle de Taylor en 1', color: 'orange', pieces: [{ expr: '1.5+5*(x-1)+6.5*(x-1)^2', from: 0.15, to: 1.15 }] },
      ],
      points: [
        { x: 1, y: 1.5, label: 'x₀ = 1', color: 'slate' },
        { x: 0.6154, y: 0.5385, label: 'min du modèle', color: 'orange' },
        { x: 0.6154, y: 0.3327, label: 'x₁ = 8 ÷ 13', color: 'green' },
      ],
    },
  ),
  newtonQuad: plan(
    'Sur une quadratique, Newton arrive en un pas',
    'f = (x − 3)² + 2(y − 2)² depuis (0 ; 0) : Newton va droit au minimum (3 ; 2) ; un pas de gradient (α = 0,25) s’arrête en (1,5 ; 2).',
    {
      xMin: -1.5, xMax: 8, yMin: -1.5, yMax: 5.5, pas: 1,
      courbes: [
        { pts: ellipse(3, 2, Math.sqrt(17), Math.sqrt(8.5)), color: 'slate', dashed: true },
        { pts: ellipse(3, 2, 1.5, Math.sqrt(1.125)), color: 'slate', dashed: true },
      ],
      segments: [
        { a: [0, 0], b: [2.85, 1.9], color: 'green', arrow: true, label: 'Newton : un pas', labelAt: [3.4, 0.4] },
        { a: [0, 0], b: [1.38, 1.84], color: 'violet', arrow: true, label: 'gradient', labelAt: [0, 2.3] },
      ],
      points: [
        { at: [0, 0], color: 'slate' },
        { at: [3, 2], label: 'minimum (3 ; 2)', color: 'green' },
        { at: [1.5, 2], color: 'violet' },
      ],
    },
  ),
  limites: courbe(
    'Newton peut diverger loin du minimum',
    'f(x) = √(1 + x²), strictement convexe, minimum en 0. Newton à pas entier donne xₖ₊₁ = −xₖ³ : depuis x₀ = 1,2, x₁ ≈ −1,73 puis x₂ ≈ 5,16. Les itérés s’éloignent en changeant de côté.',
    {
      xMin: -6, xMax: 6, yMin: 0, yMax: 6.5, xStep: 1, yStep: 1, xLabel: 'x', yLabel: 'y',
      curves: [{ label: 'f(x) = √(1 + x²)', color: 'blue', pieces: [{ expr: 'sqrt(1+x^2)', from: -6, to: 6 }] }],
      points: [
        { x: 1.2, y: 1.562, label: 'x₀', color: 'orange' },
        { x: -1.728, y: 1.997, label: 'x₁', color: 'orange' },
        { x: 5.16, y: 5.256, label: 'x₂', color: 'violet' },
        { x: 0, y: 1, label: 'minimum', color: 'green' },
      ],
    },
  ),
};

// ==========================================================================
// CHAPITRE 5 : INTRODUCTION AUX MÉTHODES NUMÉRIQUES
// ==========================================================================
export const ANALYSE_CONVEXE_CH5: CurriculumChapter = {
  id: C5,
  subjectId: 'lmd_analyse_convexe',
  gradeLevel: 'lmd_entd_l2',
  order: 5,
  title: 'Chapitre 5 — Introduction aux méthodes numériques',
  summary:
    "Effectuer des itérations de descente de gradient, choisir un pas fixe ou une recherche d’Armijo, appliquer la méthode de Newton, comparer les deux méthodes et contrôler un résultat numérique.",
  contentVersion: 2,
  source: 'ENTD L2 — Analyse convexe et optimisation, chapitre 5',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p1`,
      order: 1,
      title: 'Descente de gradient à pas fixe',
      summary:
        "Écrire l’itération de descente de gradient, calculer quelques itérations à la main, comprendre le rôle du pas et la condition α < 2 ÷ L, et savoir quand arrêter.",
      conceptExplanation:
        "Avec beaucoup de variables ou de données, on ne résout plus les équations à la main : un algorithme produit une suite de décisions qui réduit progressivement l’objectif. La convexité et la vérification finale restent indispensables.\n\n" +
        "Descente de gradient : on choisit un point initial z₀ et un pas α > 0, puis zₖ₊₁ = zₖ − α∇F(zₖ). En une variable, xₖ₊₁ = xₖ − αf′(xₖ) ; en deux variables, on met à jour les deux coordonnées à partir du même ancien point. −∇F est une direction de diminution si le gradient est non nul et si le déplacement est assez petit : un pas trop grand peut faire augmenter l’objectif.\n\n" +
        "Exemple exact : f(x) = (x − 3)², f′(x) = 2(x − 3), d’où xₖ₊₁ − 3 = (1 − 2α)(xₖ − 3). La convergence vers 3 est garantie pour tout point initial si |1 − 2α| < 1, soit 0 < α < 1. Avec x₀ = 0 et α = 1 ÷ 4 : x₁ = 1,5, x₂ = 2,25, x₃ = 2,625 et f passe de 9 à 2,25 puis 0,5625. Avec α = 1 ÷ 2, on atteint 3 en une étape ; avec α = 1, la suite alterne entre 0 et 6 ; avec α > 1, elle diverge. Ces seuils sont propres à cette fonction.\n\n" +
        "Gradient L-lipschitzien : ‖∇F(x) − ∇F(y)‖ ≤ L‖x − y‖ (pour (x − 3)², L = 2). Alors F(z − α∇F(z)) ≤ F(z) − α(1 − Lα ÷ 2)‖∇F(z)‖² : tout pas 0 < α < 2 ÷ L fait strictement diminuer l’objectif tant que le gradient est non nul. Pour F convexe avec 0 < α ≤ 1 ÷ L, on a de plus F(zₖ) − F(z*) ≤ ‖z₀ − z*‖² ÷ (2αk).\n\n" +
        "Contrôler une sortie numérique : imposer un nombre maximal d’itérations ; suivre l’objectif, le déplacement et la norme du gradient ; vérifier les contraintes avec une tolérance annoncée ; comparer à un cas calculable à la main ; donner des chiffres cohérents avec la précision des données. Un petit déplacement peut venir d’un pas trop petit, pas forcément de la proximité de l’optimum.",
      formulas: [
        { name: 'Itération de descente', formula: 'z_{k+1} = z_k - \\alpha \\nabla F(z_k)' },
        { name: 'Diminution garantie', formula: 'F(z^+) \\le F(z) - \\alpha \\left(1 - \\tfrac{L\\alpha}{2}\\right) \\|\\nabla F(z)\\|^2' },
      ],
      keyRule:
        "zₖ₊₁ = zₖ − α∇F(zₖ) ; un pas trop grand fait osciller ou diverger ; si le gradient est L-lipschitzien, tout pas 0 < α < 2 ÷ L fait diminuer l’objectif ; un résultat numérique se contrôle toujours.",
      workedExample: {
        title: 'Rejoindre une cible pas à pas',
        statement:
          "Pour f(x) = (x − 3)², partir de x₀ = 0 avec le pas α = 1 ÷ 4 et calculer trois itérations.",
        methodSteps: [
          "f′(x) = 2(x − 3), donc xₖ₊₁ = xₖ − (1 ÷ 2)(xₖ − 3).",
          "x₁ = 0 + 1,5 = 1,5 ; f(x₁) = 2,25.",
          "x₂ = 1,5 + 0,75 = 2,25 ; f(x₂) = 0,5625.",
          "x₃ = 2,25 + 0,375 = 2,625 ; f(x₃) = 0,140625.",
        ],
        conclusion:
          "L’écart à 3 est divisé par 2 à chaque itération, car 1 − 2α = 1 ÷ 2 : la suite converge vers le minimum 3.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Itération',
          stepTheme: 'Suivre −∇F',
          stepTitle: 'Écrire l’itération de descente',
          paragraphText:
            "On choisit z₀ et un pas α > 0, puis zₖ₊₁ = zₖ − α∇F(zₖ).\n" +
            "• **Une variable** : xₖ₊₁ = xₖ − αf′(xₖ).\n" +
            "• **Exemple** : f = (x − 3)², x₀ = 0, α = 1 ÷ 4 : x₁ = 1,5.",
          formula: { name: 'Descente de gradient', formula: 'x_{k+1} = x_k - \\alpha f\'(x_k)' },
          visualSchema: FIG.descente,
          exercise: qcm(
            `${C5}_p1_q1`,
            "Pour f(x) = x², avec x₀ = 4 et le pas α = 0,25, que valent x₁ et x₂ ?",
            ['x₁ = 2 et x₂ = 1', 'x₁ = 3 et x₂ = 2', 'x₁ = 2 et x₂ = 0', 'x₁ = −4 et x₂ = 4'],
            0,
            "f′(x) = 2x. x₁ = 4 − 0,25 × 8 = 2, puis x₂ = 2 − 0,25 × 4 = 1 : l’écart à 0 est divisé par 2 à chaque pas.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Deux variables',
          stepTheme: 'Même ancien point',
          stepTitle: 'Itérer en deux variables',
          paragraphText:
            "En deux variables, on calcule le gradient au point courant, puis on met à jour les deux coordonnées ensemble.\n" +
            "• **Erreur à éviter** : utiliser la nouvelle valeur de x pour calculer la mise à jour de y.\n" +
            "• **Vérifier** que l’objectif a bien diminué.",
          exercise: qcm(
            `${C5}_p1_q2`,
            "Pour F(x, y) = x² + 2y², depuis le point (2 ; 1) avec le pas α = 0,1, quel est le point suivant ?",
            ['(1,6 ; 0,6)', '(2,4 ; 1,4)', '(1,6 ; 1,4)', '(1,8 ; 0,8)'],
            0,
            "∇F = (2x ; 4y) = (4 ; 4) en (2 ; 1). Nouveau point : (2 − 0,4 ; 1 − 0,4) = (1,6 ; 0,6). F passe de 6 à 2,56 + 0,72 = 3,28.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Le pas',
          stepTitle: 'Choisir un pas convenable',
          paragraphText:
            "Le pas décide de la convergence.\n" +
            "• **Pour (x − 3)²** : xₖ₊₁ − 3 = (1 − 2α)(xₖ − 3), convergence si 0 < α < 1.\n" +
            "• **α = 1** : la suite alterne entre 0 et 6 ; **α > 1** : elle diverge.\n" +
            "• **Un pas** qui convient à une fonction n’est pas bon pour toutes.",
          visualSchema: FIG.pas,
          exercise: qcm(
            `${C5}_p1_q3`,
            "Pour f(x) = 4(x − 1)², l’itération s’écrit xₖ₊₁ − 1 = (1 − 8α)(xₖ − 1). Pour quels pas la convergence est-elle garantie pour tout point initial ?",
            ['0 < α < 0,25', '0 < α < 1', '0 < α < 2', '0 < α < 0,125'],
            0,
            "Il faut |1 − 8α| < 1, soit 0 < 8α < 2, donc 0 < α < 0,25. Un pas de 0,5, correct pour d’autres fonctions, ferait diverger celle-ci.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Lipschitz',
          stepTheme: 'Borne sur le pas',
          stepTitle: 'Utiliser un gradient lipschitzien',
          paragraphText:
            "Le gradient est L-lipschitzien si ‖∇F(x) − ∇F(y)‖ ≤ L‖x − y‖.\n" +
            "• **Conséquence** : F(z − α∇F) ≤ F(z) − α(1 − Lα ÷ 2)‖∇F(z)‖².\n" +
            "• **Exemple** : pour (x − 3)², L = 2.\n" +
            "• **La seule diminution** de l’objectif ne prouve pas la convergence des points.",
          formula: { name: 'Diminution', formula: 'F(z^+) \\le F(z) - \\alpha\\left(1 - \\tfrac{L\\alpha}{2}\\right)\\|\\nabla F(z)\\|^2' },
          exercise: trou(
            `${C5}_p1_q4`,
            "Si le gradient est L-lipschitzien, tout pas fixe 0 < α < ___ fait diminuer strictement l’objectif tant que le gradient est non nul.",
            ['2 ÷ L', 'L', '1 ÷ (2L)', '2L'],
            0,
            "Le facteur 1 − Lα ÷ 2 est strictement positif exactement quand α < 2 ÷ L.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Application',
          stepTheme: 'Choisir α',
          stepTitle: 'Choisir un pas à partir de L',
          paragraphText:
            "En pratique :\n" +
            "• **Estimer L**, la plus grande courbure (pour une quadratique, la plus grande valeur propre de la hessienne).\n" +
            "• **Choisir α < 2 ÷ L** ; pour la garantie convexe, α ≤ 1 ÷ L.\n" +
            "• **Exemple** : (x − 3)² a L = 2, donc α < 1.",
          exercise: qcm(
            `${C5}_p1_q5`,
            "Le gradient d’une fonction est 10-lipschitzien. Parmi ces pas fixes, lequel garantit une diminution de l’objectif ?",
            ['α = 0,1', 'α = 0,3', 'α = 1', 'α = 2'],
            0,
            "Il faut α < 2 ÷ 10 = 0,2 : seul α = 0,1 convient ; c’est aussi 1 ÷ L, le pas de la garantie convexe.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Arrêt',
          stepTheme: 'Contrôler la sortie',
          stepTitle: 'Savoir quand arrêter',
          paragraphText:
            "Une sortie numérique se contrôle :\n" +
            "• **Nombre maximal** d’itérations.\n" +
            "• **Suivre** l’objectif, le déplacement et la norme du gradient.\n" +
            "• **Vérifier** les contraintes et comparer à un cas calculable à la main.\n" +
            "• **Piège** : un petit déplacement peut venir d’un pas trop petit.",
          exercise: vraiFaux(
            `${C5}_p1_q6`,
            "Vrai ou faux : si le déplacement entre deux itérations est très petit, on est forcément proche de l’optimum.",
            false,
            "Un pas trop petit donne de petits déplacements loin de l’optimum ; il faut aussi regarder la norme du gradient et l’objectif.",
          ),
        },
        relierStep(
          7,
          'la descente de gradient',
          "Le pas et l’arrêt se contrôlent.\nAvant de continuer, vérifie que tu sais relier chaque notion à son rôle, de tête.",
          relier(
            `${C5}_p1_relier`,
            "Descente de gradient : relie chaque notion à son rôle.",
            [
              ['zₖ − α∇F(zₖ)', 'Itération de descente'],
              ['Pas trop grand', 'Oscillation ou divergence'],
              ['Pas α < 2 ÷ L', 'Diminution garantie de l’objectif'],
              ['Nombre maximal d’itérations', 'Éviter une boucle sans fin'],
            ],
            "La descente suit −∇F avec un pas maîtrisé, et chaque calcul s’arrête et se vérifie selon des règles annoncées.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p2`,
      order: 2,
      title: 'Recherche de pas d’Armijo',
      summary:
        "Reconnaître une direction de descente, tester la condition d’Armijo, appliquer la recherche par réductions successives et connaître les limites de ses garanties.",
      conceptExplanation:
        "Le pas fixe est simple mais demande une bonne échelle. Une recherche linéaire ajuste le pas en testant la diminution réellement obtenue.\n\n" +
        "Au point x, une direction d est une direction de descente si ∇f(x) · d < 0 ; d = −∇f(x) en est une dès que le gradient est non nul. Pour c entre 0 et 1, un pas α > 0 satisfait la condition d’Armijo si f(x + αd) ≤ f(x) + cα ∇f(x) · d. Le membre de droite est strictement inférieur à f(x) : on exige une baisse au moins égale à une fraction c de celle annoncée par le premier ordre. Des valeurs comme c = 10⁻⁴ sont des choix d’implémentation usuels.\n\n" +
        "Recherche par réductions successives : fixer α₀ > 0, 0 < β < 1 et 0 < c < 1 ; essayer α = α₀ ; tant que x + αd sort du domaine ou ne vérifie pas Armijo, remplacer α par βα ; poser ensuite x⁺ = x + αd. Un programme prévoit une limite de réductions et signale un échec éventuel. Exemple : avec α₀ = 1 et β = 1 ÷ 2, on essaie 1, puis 0,5, puis 0,25, etc.\n\n" +
        "Propriété : si f est différentiable sur un ouvert contenant x et si ∇f(x) · d < 0, tous les pas assez petits vérifient Armijo et restent dans le domaine ; la recherche termine donc en un nombre fini d’essais. Mais cette terminaison ne prouve pas, à elle seule, la convergence globale de l’algorithme : il faut aussi des hypothèses de régularité, de bornitude et de choix des directions.",
      formulas: [
        { name: 'Direction de descente', formula: '\\nabla f(x)^T d < 0' },
        { name: 'Condition d’Armijo', formula: 'f(x + \\alpha d) \\le f(x) + c\\,\\alpha\\, \\nabla f(x)^T d, \\qquad 0 < c < 1' },
      ],
      keyRule:
        "d est une direction de descente si ∇f · d < 0 ; on accepte un pas qui vérifie Armijo, sinon on le multiplie par β ; la recherche termine toujours, mais cela ne prouve pas à elle seule la convergence globale.",
      workedExample: {
        title: 'Tester des pas avec Armijo',
        statement:
          "Pour f(x) = (x − 3)², au point x = 0, avec d = −f′(0) = 6, c = 1 ÷ 2, α₀ = 1 et β = 1 ÷ 2, trouver le pas accepté.",
        methodSteps: [
          "f(0) = 9 et f′(0) · d = −6 × 6 = −36.",
          "α = 1 : x + αd = 6, f(6) = 9 ; seuil 9 + 0,5 × 1 × (−36) = −9 ; 9 > −9, refusé.",
          "α = 0,5 : x + αd = 3, f(3) = 0 ; seuil 9 − 9 = 0 ; 0 ≤ 0, accepté.",
        ],
        conclusion:
          "Le pas 0,5 est retenu et le nouveau point est 3, le minimum : le pas 1, trop grand, aurait fait osciller la suite.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Descente',
          stepTheme: 'Produit scalaire négatif',
          stepTitle: 'Reconnaître une direction de descente',
          paragraphText:
            "d est une direction de descente en x si ∇f(x) · d < 0.\n" +
            "• **Exemple** : d = −∇f(x) dès que le gradient est non nul.\n" +
            "• **Sens** : f diminue au premier ordre quand on avance un peu dans la direction d.",
          visualSchema: FIG.direction,
          formula: { name: 'Direction de descente', formula: '\\nabla f(x)^T d < 0' },
          exercise: qcm(
            `${C5}_p2_q1`,
            "En un point, le gradient vaut (2 ; −1). Laquelle de ces directions est une direction de descente ?",
            ['(−1 ; 0)', '(1 ; 0)', '(0 ; −1)', '(1 ; 1)'],
            0,
            "(2 ; −1) · (−1 ; 0) = −2 < 0. Pour les autres : 2, puis 1, puis 2 − 1 = 1, tous positifs.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Armijo',
          stepTheme: 'Baisse suffisante',
          stepTitle: 'Comprendre la condition d’Armijo',
          paragraphText:
            "Un pas α vérifie Armijo si f(x + αd) ≤ f(x) + cα ∇f(x) · d, avec 0 < c < 1.\n" +
            "• **Sens** : la baisse obtenue doit être au moins une fraction c de la baisse prévue au premier ordre.\n" +
            "• **c** est un choix d’implémentation (souvent très petit).",
          visualSchema: FIG.armijo,
          formula: { name: 'Armijo', formula: 'f(x+\\alpha d) \\le f(x) + c\\,\\alpha\\,\\nabla f(x)^T d' },
          exercise: trou(
            `${C5}_p2_q2`,
            "La condition d’Armijo exige une baisse au moins proportionnelle à celle annoncée par le développement au ___ ordre.",
            ['premier', 'second', 'troisième', 'quatrième'],
            0,
            "Le terme cα∇f(x) · d est une fraction de la variation prévue par l’approximation du premier ordre.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Tester',
          stepTheme: 'Accepter ou refuser',
          stepTitle: 'Tester un pas',
          paragraphText:
            "Pour tester un pas :\n" +
            "• **Calculer** f(x) et ∇f(x) · d.\n" +
            "• **Calculer** le seuil f(x) + cα ∇f(x) · d.\n" +
            "• **Comparer** f(x + αd) au seuil : accepté si inférieur ou égal.",
          exercise: qcm(
            `${C5}_p2_q3`,
            "Pour f(x) = x², au point x = 2, avec d = −4 et c = 0,5 : le pas α = 1 est-il accepté ? Et α = 0,5 ?",
            ['α = 1 refusé, α = 0,5 accepté', 'Les deux sont acceptés', 'Les deux sont refusés', 'α = 1 accepté, α = 0,5 refusé'],
            0,
            "f(2) = 4 et f′(2) · d = −16. α = 1 : f(−2) = 4 > 4 − 8 = −4, refusé. α = 0,5 : f(0) = 0 ≤ 4 − 4 = 0, accepté.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Réductions',
          stepTheme: 'Multiplier par β',
          stepTitle: 'Appliquer la recherche par réductions',
          paragraphText:
            "Recherche par réductions successives :\n" +
            "• **Essayer** α = α₀.\n" +
            "• **Tant que** le point sort du domaine ou que Armijo échoue : α devient βα.\n" +
            "• **Prévoir** une limite de réductions et signaler un échec.",
          visualSchema: FIG.reductions,
          exercise: qcm(
            `${C5}_p2_q4`,
            "Avec α₀ = 2 et β = 0,5, les essais α = 2 puis α = 1 sont refusés. Quel pas essaie-t-on ensuite ?",
            ['0,5', '1,5', '0', '4'],
            0,
            "Chaque refus multiplie le pas par β = 0,5 : 2, puis 1, puis 0,5.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Terminaison',
          stepTheme: 'Un petit pas finit par convenir',
          stepTitle: 'Savoir que la recherche termine',
          paragraphText:
            "Si f est différentiable sur un ouvert contenant x et si ∇f(x) · d < 0 :\n" +
            "• **Tous les pas assez petits** vérifient Armijo et restent dans le domaine.\n" +
            "• **Donc** la recherche termine en un nombre fini d’essais.\n" +
            "• **Preuve** : f(x + αd) = f(x) + α∇f(x) · d + o(α).",
          exercise: vraiFaux(
            `${C5}_p2_q5`,
            "Vrai ou faux : si d est une direction de descente pour une fonction différentiable, la recherche par réductions trouve un pas acceptable en un nombre fini d’essais.",
            true,
            "Pour α assez petit, le reste o(α) devient négligeable devant (1 − c)α∇f(x) · d < 0 : Armijo est alors vérifié.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Terminer ≠ converger',
          stepTitle: 'Ne pas surestimer la garantie',
          paragraphText:
            "La recherche de pas termine, mais cela ne suffit pas.\n" +
            "• **La convergence globale** demande aussi régularité, bornitude et bon choix des directions.\n" +
            "• **Sans convexité**, l’algorithme peut s’arrêter près d’un point critique qui n’est pas le minimum global.",
          exercise: vraiFaux(
            `${C5}_p2_q6`,
            "Vrai ou faux : comme la recherche d’Armijo termine toujours, l’algorithme de descente converge forcément vers le minimum global.",
            false,
            "La terminaison de la recherche de pas ne garantit ni la convergence des points ni la globalité, surtout sans convexité.",
          ),
        },
        relierStep(
          7,
          'la recherche d’Armijo',
          "Chaque élément de la recherche a son rôle.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C5}_p2_relier`,
            "Armijo : relie chaque notion à sa définition.",
            [
              ['Direction de descente', '∇f(x) · d < 0'],
              ['Condition d’Armijo', 'Baisse au moins c fois la baisse prévue'],
              ['Réduction du pas', 'α remplacé par βα'],
              ['Limite de réductions', 'Signaler un échec éventuel'],
            ],
            "On teste la baisse réelle, on réduit le pas si elle est insuffisante, et on prévoit un arrêt en cas d’échec.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p3`,
      order: 3,
      title: 'Méthode de Newton et comparaison des méthodes',
      summary:
        "Calculer une direction de Newton, appliquer la formule en une variable, comprendre la convergence quadratique locale et ses limites, et comparer gradient et Newton.",
      conceptExplanation:
        "Pour f de classe C², la direction de Newton au point xₖ est la solution dₖ du système H_f(xₖ) dₖ = −∇f(xₖ), si la hessienne est inversible. L’itération à pas entier est xₖ₊₁ = xₖ + dₖ ; la version amortie utilise xₖ₊₁ = xₖ + αₖdₖ avec 0 < αₖ ≤ 1. On résout le système linéaire plutôt que de calculer l’inverse de la hessienne. En une variable : xₖ₊₁ = xₖ − f′(xₖ) ÷ f″(xₖ). Cette formule cherche un zéro de f′ ; elle diffère de x − f(x) ÷ f′(x), qui cherche un zéro de f.\n\n" +
        "Pourquoi cette direction : le modèle de Taylor quadratique mₖ(d) = f(xₖ) + ∇f(xₖ) · d + (1 ÷ 2)dᵀH d est minimal exactement en la direction de Newton lorsque H est définie positive. Si H est définie positive et ∇f ≠ 0, alors ∇f · d = −dᵀHd < 0 : c’est une direction de descente, et une recherche d’Armijo est possible. Si H est indéfinie, la direction peut monter : on prend alors −∇f ou on régularise H en H + τI.\n\n" +
        "Exemples : pour f(x, y) = (x − 3)² + 2(y − 2)², un pas de Newton atteint exactement (3 ; 2) depuis n’importe quel point (fonction quadratique). Pour f(x) = x⁴ + x² ÷ 2, Newton donne xₖ₊₁ = 8xₖ³ ÷ (12xₖ² + 1) ; depuis x₀ = 1, x₁ = 8 ÷ 13 ≈ 0,6154 puis x₂ ≈ 0,3363. Échec possible : pour f(x) = √(1 + x²), strictement convexe, Newton donne xₖ₊₁ = −xₖ³ ; depuis x₀ = 2, les écarts explosent en alternant de signe. Un amortissement et une recherche de pas sont alors utiles.\n\n" +
        "Convergence locale quadratique : si ∇f(x*) = 0, H(x*) est définie positive et la hessienne est localement lipschitzienne, alors, pour x₀ assez proche de x*, ‖xₖ₊₁ − x*‖ ≤ C‖xₖ − x*‖² : le nombre de chiffres exacts double environ à chaque itération.\n\n" +
        "Comparaison : le gradient utilise les dérivées premières, des étapes peu coûteuses, et sa vitesse dépend de la courbure ; Newton utilise aussi les dérivées secondes et résout un système à chaque étape, plus coûteux, mais converge très vite près d’un minimum régulier. Moins d’itérations ne veut pas dire moins de temps de calcul : avec un très grand nombre de paramètres, stocker et résoudre le système devient trop coûteux. Avec des égalités, une solution doit vérifier g(x) ≈ 0 et ∇f(x) + Jᵀλ ≈ 0 ; trouver un zéro du système ne prouve pas l’optimalité.",
      formulas: [
        { name: 'Direction de Newton', formula: 'H_f(x_k)\\, d_k = -\\nabla f(x_k), \\qquad x_{k+1} = x_k + d_k' },
        { name: 'Newton en une variable', formula: "x_{k+1} = x_k - \\dfrac{f'(x_k)}{f''(x_k)}" },
        { name: 'Convergence quadratique locale', formula: '\\|x_{k+1} - x^*\\| \\le C \\, \\|x_k - x^*\\|^2' },
      ],
      keyRule:
        "Newton résout H d = −∇f : en une variable, x − f′ ÷ f″ ; très rapide près d’un minimum non dégénéré, il peut échouer loin de lui et coûte cher en grande dimension.",
      workedExample: {
        title: 'Deux itérations de Newton',
        statement:
          "Pour f(x) = x⁴ + x² ÷ 2, appliquer Newton depuis x₀ = 1.",
        methodSteps: [
          "f′(x) = 4x³ + x et f″(x) = 12x² + 1 > 0 : f est strictement convexe, de minimum 0.",
          "xₖ₊₁ = xₖ − (4xₖ³ + xₖ) ÷ (12xₖ² + 1) = 8xₖ³ ÷ (12xₖ² + 1).",
          "x₁ = 8 ÷ 13 ≈ 0,6154.",
          "x₂ = 8 × 0,6154³ ÷ (12 × 0,6154² + 1) ≈ 0,3363.",
        ],
        conclusion:
          "La suite se rapproche de 0 ; ici |xₖ₊₁| ≤ (2 ÷ 3)|xₖ|, et près de 0 l’erreur diminue encore beaucoup plus vite.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Newton',
          stepTheme: 'Pente et courbure',
          stepTitle: 'Définir la direction de Newton',
          paragraphText:
            "La direction de Newton résout le système H_f(xₖ) dₖ = −∇f(xₖ).\n" +
            "• **Pas entier** : xₖ₊₁ = xₖ + dₖ ; **amorti** : xₖ + αₖdₖ.\n" +
            "• **Interprétation** : minimum du modèle de Taylor quadratique.\n" +
            "• **On résout** le système, sans calculer l’inverse.",
          formula: { name: 'Direction de Newton', formula: 'H_f(x_k)\\, d_k = -\\nabla f(x_k)' },
          exercise: trou(
            `${C5}_p3_q1`,
            "La direction de Newton d est la solution du système linéaire H d = ___, où H est la hessienne au point courant.",
            ['−∇f(x)', '∇f(x)', '0', 'f(x)'],
            0,
            "Newton corrige la pente par la courbure : H d = −∇f(x), qui annule le gradient du modèle quadratique.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Une variable',
          stepTheme: 'x − f′ ÷ f″',
          stepTitle: 'Appliquer Newton en une variable',
          paragraphText:
            "En une variable : xₖ₊₁ = xₖ − f′(xₖ) ÷ f″(xₖ), si f″(xₖ) ≠ 0.\n" +
            "• **Exemple** : x⁴ + x² ÷ 2 depuis 1 donne 8 ÷ 13.\n" +
            "• **Contrôle** : vérifier que f diminue.",
          visualSchema: FIG.newton1,
          formula: { name: 'Newton (une variable)', formula: "x_{k+1} = x_k - \\dfrac{f'(x_k)}{f''(x_k)}" },
          exercise: qcm(
            `${C5}_p3_q2`,
            "Pour f(x) = x⁴ ÷ 4 − x, on a f′(x) = x³ − 1 et f″(x) = 3x². Que donne une itération de Newton depuis x₀ = 2 ?",
            ['17 ÷ 12, soit environ 1,42', '7 ÷ 12, soit environ 0,58', 'Environ 2,58', 'Exactement 1'],
            0,
            "x₁ = 2 − (8 − 1) ÷ (3 × 4) = 2 − 7 ÷ 12 = 17 ÷ 12 ≈ 1,42 ; la suite se rapproche du minimum 1, où f′ s’annule.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'exemple',
          stepBadge: 'Quadratique',
          stepTheme: 'Une seule étape',
          stepTitle: 'Newton sur une fonction quadratique',
          paragraphText:
            "Pour une quadratique de hessienne définie positive, le modèle de Taylor est exact.\n" +
            "• **Conséquence** : un pas entier atteint le minimum en une seule étape.\n" +
            "• **Exemple** : (x − 3)² + 2(y − 2)², d = (3 − x ; 2 − y).",
          visualSchema: FIG.newtonQuad,
          exercise: qcm(
            `${C5}_p3_q3`,
            "Pour f(x, y) = (x − 1)² + 3(y + 2)², que donne un pas entier de Newton depuis le point (5 ; 5) ?",
            [
              "Le point (1 ; −2), le minimum, en une seule étape",
              "Le point (3 ; 1,5), à mi-chemin",
              "Le point (5 ; 5) : Newton ne bouge pas",
              "Un point plus éloigné du minimum",
            ],
            0,
            "∇f = (2(x − 1) ; 6(y + 2)) et H = diagonale (2, 6) : d = (1 − x ; −2 − y) = (−4 ; −7), d’où (1 ; −2). Pour une quadratique, le modèle est exact.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Deux formules',
          stepTitle: 'Ne pas confondre les deux formules de Newton',
          paragraphText:
            "Deux formules à ne pas mélanger :\n" +
            "• **Pour minimiser f** : x − f′(x) ÷ f″(x), qui cherche un zéro de f′.\n" +
            "• **Pour résoudre f(x) = 0** : x − f(x) ÷ f′(x).\n" +
            "• **Se tromper** revient à chercher la mauvaise chose.",
          exercise: vraiFaux(
            `${C5}_p3_q4`,
            "Vrai ou faux : pour minimiser une fonction f, la méthode de Newton utilise l’itération x − f(x) ÷ f′(x).",
            false,
            "x − f(x) ÷ f′(x) cherche un zéro de f. Pour minimiser, on cherche un zéro de f′ : x − f′(x) ÷ f″(x).",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Limites',
          stepTheme: 'Loin du minimum',
          stepTitle: 'Connaître les limites de Newton',
          paragraphText:
            "La convergence quadratique est locale.\n" +
            "• **Près d’un minimum non dégénéré** : ‖xₖ₊₁ − x*‖ ≤ C‖xₖ − x*‖².\n" +
            "• **Loin** : même une fonction strictement convexe peut faire diverger le pas entier.\n" +
            "• **Exemple** : √(1 + x²) donne xₖ₊₁ = −xₖ³.\n" +
            "• **Remèdes** : amortissement, recherche d’Armijo, régularisation H + τI.",
          visualSchema: FIG.limites,
          exercise: qcm(
            `${C5}_p3_q5`,
            "Pour f(x) = √(1 + x²), Newton à pas entier donne xₖ₊₁ = −xₖ³. Depuis x₀ = 1,5, que vaut x₁ et que conclure ?",
            [
              "Environ −3,4 : l’itération s’éloigne du minimum 0",
              "0 : le minimum est atteint",
              "Environ 1,1 : la suite converge",
              "1,5 : la suite est immobile",
            ],
            0,
            "x₁ = −1,5³ = −3,375 : l’écart au minimum 0 a plus que doublé. Loin du minimum, il faut amortir le pas.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Comparer',
          stepTheme: 'Gradient ou Newton',
          stepTitle: 'Comparer gradient et Newton',
          paragraphText:
            "Deux méthodes, deux profils :\n" +
            "• **Gradient** : dérivées premières, étapes peu coûteuses, vitesse dépendant de la courbure.\n" +
            "• **Newton** : dérivées secondes, système à résoudre, très rapide près d’un minimum régulier.\n" +
            "• **Moins d’itérations** ne veut pas dire moins de temps de calcul.",
          exercise: qcm(
            `${C5}_p3_q6`,
            "Pour un modèle comportant des millions de paramètres, pourquoi préfère-t-on souvent la descente de gradient à Newton ?",
            [
              "Stocker et résoudre le système de la hessienne coûte trop cher",
              "Newton ne converge jamais",
              "Le gradient n’a pas besoin de dérivées",
              "Newton ne s’applique qu’aux fonctions concaves",
            ],
            0,
            "La hessienne a autant de lignes et de colonnes que de paramètres : avec des millions de paramètres, chaque étape de Newton devient très coûteuse.",
          ),
        },
        relierStep(
          7,
          'les méthodes numériques',
          "Chaque méthode a ses ingrédients et ses garanties.\nAvant de terminer, vérifie que tu sais relier chaque notion à sa description, de tête.",
          relier(
            `${C5}_p3_relier`,
            "Méthodes numériques : relie chaque notion à sa description.",
            [
              ['Descente de gradient', 'Dérivées premières et un pas'],
              ['Méthode de Newton', 'Dérivées secondes et un système linéaire'],
              ['Convergence quadratique', 'Locale, près d’un minimum non dégénéré'],
              ['Régularisation H + τI', 'Rendre la hessienne définie positive'],
            ],
            "Le gradient est simple et peu coûteux ; Newton est rapide près du minimum mais demande la hessienne et des précautions.",
          ),
        ),
      ],
    }),
  ],
};
