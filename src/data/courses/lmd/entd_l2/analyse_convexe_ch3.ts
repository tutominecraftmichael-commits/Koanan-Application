import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from './_helpers';
import { courbe, plan } from './_figures';

const C3 = 'lmd_entd_l2_analyse_convexe_ch3';

const FIG = {
  bord: courbe(
    'Un minimum au bord, sans dérivée nulle',
    'f(x) = x sur [0 ; 1] : le minimum est atteint en 0, au bord, alors que f′(0) = 1 n’est pas nul.',
    {
      xMin: -0.5, xMax: 1.5, yMin: -0.5, yMax: 1.5, xStep: 0.5, yStep: 0.5,
      curves: [{ label: 'y = x sur [0 ; 1]', color: 'blue', pieces: [{ expr: 'x', from: 0, to: 1, includeFrom: true, includeTo: true }] }],
      points: [{ x: 0, y: 0, label: 'minimum au bord', color: 'green' }],
    },
  ),
  niveaux: plan(
    'Courbes de niveau d’une perte',
    'F(x, y) = (x − 8)² + (y − 6)² : la courbe F = c est le cercle de centre (8 ; 6) et de rayon √c. Plus on se rapproche du centre, plus la perte est faible.',
    {
      xMin: 0, xMax: 14, yMin: 0, yMax: 12, pas: 2,
      cercles: [
        { c: [8, 6], r: 2, color: 'blue', label: 'F = 4', labelAt: [8, 8.5] },
        { c: [8, 6], r: 4, color: 'violet', label: 'F = 16', labelAt: [8, 10.5] },
      ],
      points: [{ at: [8, 6], label: '(8 ; 6) : perte nulle', color: 'green' }],
    },
  ),
  selle: courbe(
    'Un point selle : deux courbures opposées',
    'f(x, y) = x² − y² en (0 ; 0) : sur l’axe des x, f = x² monte des deux côtés ; sur l’axe des y, f = −y² descend. Ni minimum ni maximum : un point selle.',
    {
      xMin: -2, xMax: 2, yMin: -4, yMax: 4, xStep: 1, yStep: 1, xLabel: 'x ou y',
      curves: [
        { label: 'sur l’axe des x : x²', color: 'blue', pieces: [{ expr: 'x^2', from: -2, to: 2 }] },
        { label: 'sur l’axe des y : −y²', color: 'orange', pieces: [{ expr: '-x^2', from: -2, to: 2 }] },
      ],
      points: [{ x: 0, y: 0, label: 'selle', color: 'violet' }],
    },
  ),
  plusieurs: courbe(
    'Plusieurs points critiques de natures différentes',
    'Coupe y = 0 de (x² − 1)² + y² : deux minimums en x = −1 et x = 1, et en x = 0 un point qui est un maximum sur cette coupe mais un minimum dans la direction y : un point selle.',
    {
      xMin: -1.8, xMax: 1.8, yMin: -0.5, yMax: 5.5, xStep: 0.5, yStep: 1,
      curves: [{ label: 'y = (x² − 1)²', color: 'blue', pieces: [{ expr: '(x^2-1)^2', from: -1.8, to: 1.8 }] }],
      points: [
        { x: -1, y: 0, label: 'minimum', color: 'green' },
        { x: 1, y: 0, label: 'minimum', color: 'green' },
        { x: 0, y: 1, label: 'selle', color: 'violet' },
      ],
    },
  ),
  localGlobal: courbe(
    'Minimum local, mais pas global',
    'f(x) = x³ − 3x : x = 1 est un minimum local strict (valeur −2), mais f descend vers −∞ à gauche, donc ce minimum n’est pas global.',
    {
      xMin: -2.5, xMax: 2.5, yMin: -9, yMax: 9, xStep: 0.5, yStep: 2,
      curves: [{ label: 'y = x³ − 3x', color: 'blue', pieces: [{ expr: 'x^3-3x', from: -2.5, to: 2.5 }] }],
      points: [{ x: 1, y: -2, label: 'minimum local (1 ; −2)', color: 'green' }],
    },
  ),
  exp: courbe(
    'Strictement convexe, sans minimum atteint',
    'eˣ est strictement convexe et s’approche de 0 vers la gauche sans jamais l’atteindre : son infimum 0 n’est pas un minimum.',
    {
      xMin: -4, xMax: 2, yMin: -0.5, yMax: 7.5, xStep: 1, yStep: 1,
      curves: [{ label: 'y = eˣ', color: 'blue', pieces: [{ expr: 'exp(x)', from: -4, to: 2 }] }],
      horizontalLines: [{ y: 0, label: 'infimum 0, jamais atteint', color: 'orange' }],
    },
  ),
  benefice: courbe(
    'Maximiser un bénéfice concave',
    'Π(q) = −3q² + 90q − 100 : la courbe est en cloche (Π″ = −6 < 0) ; le sommet est en q = 15, pour un bénéfice de 575.',
    {
      xMin: 0, xMax: 30, yMin: -150, yMax: 650, xStep: 5, yStep: 100, xLabel: 'q', yLabel: 'Π',
      curves: [{ label: 'Π(q)', color: 'green', pieces: [{ expr: '-3x^2+90x-100', from: 0, to: 30 }] }],
      points: [{ x: 15, y: 575, label: 'maximum (15 ; 575)', color: 'green' }],
    },
  ),
  plafond: courbe(
    'Un optimum bloqué par un plafond',
    'N(x) = 80 ln(1 + x) − 10x culmine en x = 7 ; avec le plafond x ≤ 4, N est encore croissante, et l’optimum est au bord x = 4.',
    {
      xMin: 0, xMax: 12, yMin: 0, yMax: 110, xStep: 1, yStep: 20,
      curves: [{ label: 'N(x)', color: 'blue', pieces: [{ expr: '80*ln(1+x)-10*x', from: 0, to: 12 }] }],
      verticalLines: [{ x: 4, label: 'plafond x = 4', color: 'orange' }],
      points: [
        { x: 7, y: 96.4, label: 'sommet libre x = 7', color: 'slate' },
        { x: 4, y: 88.8, label: 'optimum sous plafond', color: 'orange' },
      ],
    },
  ),
  coutMoyen: courbe(
    'Minimiser un coût moyen',
    'A(q) = q + 36 ÷ q : la charge fixe répartie domine pour q petit, le terme q pour q grand ; le minimum est en q = 6, de valeur 12.',
    {
      xMin: 0, xMax: 15, yMin: 0, yMax: 30, xStep: 1, yStep: 5, xLabel: 'q', yLabel: 'A',
      curves: [{ label: 'A(q) = q + 36 ÷ q', color: 'blue', pieces: [{ expr: 'x+36/x', from: 1.5, to: 15 }] }],
      points: [{ x: 6, y: 12, label: 'minimum (6 ; 12)', color: 'green' }],
    },
  ),
  moindresCarres: plan(
    'Droite des moindres carrés et résidus',
    'Données t = 0, 1, 2, 3 et y = 2, 3, 5, 6 : les équations normales 4a + 6b = 16 et 6a + 14b = 31 donnent la droite 1,9 + 1,4t. Les petits traits rouges sont les résidus (−0,1 ; 0,3 ; −0,3 ; 0,1), dont on minimise la moyenne des carrés.',
    {
      xMin: -0.5, xMax: 4, yMin: 0, yMax: 7.5, pas: 1, xLabel: 't',
      droites: [{ a: -1.4, b: 1, c: 1.9, color: 'blue', label: 'y = 1,9 + 1,4t', labelAt: [3.1, 7.1] }],
      segments: [
        { a: [0, 2], b: [0, 1.9], color: 'red', width: 4 },
        { a: [1, 3], b: [1, 3.3], color: 'red', width: 4 },
        { a: [2, 5], b: [2, 4.7], color: 'red', width: 4 },
        { a: [3, 6], b: [3, 6.1], color: 'red', width: 4 },
      ],
      points: [
        { at: [0, 2], color: 'orange' },
        { at: [1, 3], color: 'orange' },
        { at: [2, 5], color: 'orange' },
        { at: [3, 6], color: 'orange' },
      ],
    },
  ),
};

// ==========================================================================
// CHAPITRE 3 : OPTIMISATION SANS CONTRAINTES
// ==========================================================================
export const ANALYSE_CONVEXE_CH3: CurriculumChapter = {
  id: C3,
  subjectId: 'lmd_analyse_convexe',
  gradeLevel: 'lmd_entd_l2',
  order: 3,
  title: 'Chapitre 3 — Optimisation sans contraintes',
  summary:
    "Chercher les points critiques d’une fonction, les classer par la hessienne, utiliser la convexité pour certifier un minimum global, optimiser un bénéfice, un gain net ou un coût moyen, et ajuster une droite par moindres carrés.",
  contentVersion: 2,
  source: 'ENTD L2 — Analyse convexe et optimisation, chapitre 3',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p1`,
      order: 1,
      title: 'Conditions du premier ordre',
      summary:
        "Écrire un programme sans contrainte, chercher les points critiques en annulant le gradient, savoir que cette condition est nécessaire mais pas suffisante, et traiter le cas d’un intervalle fermé où le bord compte.",
      conceptExplanation:
        "Le problème sans contrainte consiste à minimiser f(x) pour x dans un ouvert U de ℝⁿ. Pour trouver les extrema intérieurs, on résout d’abord le système ∇f(x) = 0, c’est-à-dire toutes les dérivées partielles nulles. Les solutions sont des candidats ; le second ordre servira ensuite à les classer.\n\n" +
        "Exemple : F(x, y) = (x − 8)² + (y − 6)², où 8 et 6 sont des niveaux cibles de deux budgets. F mesure un écart quadratique, ce n’est pas un bénéfice. Ses courbes de niveau F = c sont des cercles de centre (8 ; 6) et de rayon √c. On a Fₓ = 2(x − 8) et F_y = 2(y − 6) ; au point (6 ; 4), le gradient vaut (−4 ; −4) : augmenter légèrement l’un des budgets réduit la perte. Pour un petit déplacement d, F(x + d) ≈ F(x) + ∇F(x) · d.\n\n" +
        "Un point critique est un point où le gradient est nul. Un point selle est un point critique près duquel la fonction prend des valeurs plus grandes et plus petites. Théorème : si a est un extremum local intérieur d’une fonction différentiable, alors ∇f(a) = 0. La condition est nécessaire, pas suffisante (f(x) = x³ a f′(0) = 0 sans extremum en 0), et elle ne s’impose pas au bord : f(x) = x sur [0 ; 1] atteint son minimum en 0 alors que f′(0) = 1.\n\n" +
        "Méthode sur un intervalle fermé [a ; b] : vérifier la continuité (l’existence est alors garantie) ; calculer f′ et chercher ses zéros intérieurs ; ajouter les points où f n’est pas dérivable ; comparer les valeurs aux candidats et aux deux extrémités ; conclure avec la décision, la valeur et les unités.",
      formulas: [
        { name: 'Système du premier ordre', formula: '\\nabla f(x) = 0 \\iff \\dfrac{\\partial f}{\\partial x_1}(x) = \\dots = \\dfrac{\\partial f}{\\partial x_n}(x) = 0' },
        { name: 'Approximation locale', formula: 'F(x + d) \\approx F(x) + \\nabla F(x)^T d' },
      ],
      keyRule:
        "Un extremum intérieur annule le gradient, mais un gradient nul ne prouve pas un extremum ; sur un intervalle fermé, on compare toujours les points critiques intérieurs et les extrémités.",
      workedExample: {
        title: 'Optimiser sur un intervalle fermé',
        statement:
          "Trouver le minimum et le maximum de f(x) = x² − 4x + 1 sur [0 ; 5].",
        methodSteps: [
          "f est continue sur le fermé borné [0 ; 5] : minimum et maximum existent.",
          "f′(x) = 2x − 4 s’annule en x = 2, point intérieur.",
          "Valeurs : f(0) = 1, f(2) = −3, f(5) = 6.",
        ],
        conclusion:
          "Le minimum vaut −3 en x = 2 (point critique) et le maximum vaut 6 en x = 5 (extrémité, où f′ n’est pas nulle).",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Point critique',
          stepTheme: 'Gradient nul',
          stepTitle: 'Chercher les points critiques',
          paragraphText:
            "Un point critique annule toutes les dérivées partielles.\n" +
            "• **Exemple** : F(x, y) = (x − 8)² + (y − 6)², Fₓ = 2(x − 8), F_y = 2(y − 6).\n" +
            "• **Point critique** : (8 ; 6).\n" +
            "• **Point selle** : point critique près duquel f prend des valeurs plus grandes et plus petites.",
          formula: { name: 'Premier ordre', formula: '\\nabla f(x) = 0' },
          exercise: qcm(
            `${C3}_p1_q1`,
            "Quel est le point critique de f(x, y) = x² + y² − 4x + 6y ?",
            ['(2 ; −3)', '(−2 ; 3)', '(4 ; −6)', '(0 ; 0)'],
            0,
            "fₓ = 2x − 4 = 0 donne x = 2 ; f_y = 2y + 6 = 0 donne y = −3. Le point critique est (2 ; −3).",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Nécessaire',
          stepTheme: 'Pas suffisant',
          stepTitle: 'Comprendre la condition nécessaire',
          paragraphText:
            "Si a est un extremum local intérieur d’une fonction différentiable, alors ∇f(a) = 0.\n" +
            "• **Preuve** : chaque fonction t ↦ f(a + teᵢ) a un extremum en 0, donc une dérivée nulle.\n" +
            "• **Pas suffisant** : un point critique peut n’être ni un minimum ni un maximum.\n" +
            "• **Les candidats** doivent ensuite être classés.",
          exercise: vraiFaux(
            `${C3}_p1_q2`,
            "Vrai ou faux : la fonction f(x) = x³ vérifie f′(0) = 0, donc 0 est un extremum local de f.",
            false,
            "x³ est négative avant 0 et positive après : 0 est un point critique sans être un extremum. La condition f′ = 0 est nécessaire, pas suffisante.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Le bord',
          stepTitle: 'Ne pas oublier le bord',
          paragraphText:
            "La condition f′ = 0 ne concerne que les points intérieurs.\n" +
            "• **Exemple** : f(x) = x sur [0 ; 1] atteint son minimum en 0, alors que f′(0) = 1.\n" +
            "• **Réflexe** : sur un domaine fermé, étudier aussi le bord.",
          visualSchema: FIG.bord,
          exercise: qcm(
            `${C3}_p1_q3`,
            "Où la fonction f(x) = 3x + 1 atteint-elle son minimum sur [2 ; 5] ?",
            [
              "En x = 2, où pourtant f′(2) = 3 n’est pas nul",
              "En un point où f′ s’annule",
              "En x = 5",
              "Elle n’a pas de minimum",
            ],
            0,
            "f est croissante (f′ = 3 > 0), donc son minimum est à l’extrémité gauche x = 2 : un minimum au bord n’annule pas la dérivée.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Intervalle fermé',
          stepTitle: 'Optimiser sur un intervalle fermé',
          paragraphText:
            "Sur [a ; b] :\n" +
            "• **Continuité** : l’existence est garantie.\n" +
            "• **Zéros intérieurs** de f′, et points où f n’est pas dérivable.\n" +
            "• **Comparer** les valeurs aux candidats et aux deux extrémités.\n" +
            "• **Conclure** : décision, valeur, unités.",
          exercise: qcm(
            `${C3}_p1_q4`,
            "Quel est le maximum de f(x) = x³ − 3x sur [0 ; 3] ?",
            ['18, atteint en x = 3', '−2, atteint en x = 1', '0, atteint en x = 0', '2, atteint en x = 1'],
            0,
            "f′(x) = 3x² − 3 s’annule en x = 1 (intérieur). f(0) = 0, f(1) = −2, f(3) = 27 − 9 = 18 : le maximum est 18 en x = 3, au bord.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'definition',
          stepBadge: 'Niveaux',
          stepTheme: 'Lire une fonction',
          stepTitle: 'Utiliser les courbes de niveau',
          paragraphText:
            "Une courbe de niveau de F est l’ensemble des points où F(x, y) = c.\n" +
            "• **Pour (x − 8)² + (y − 6)²** : cercles de centre (8 ; 6) et de rayon √c.\n" +
            "• **Se rapprocher du centre** réduit la perte.\n" +
            "• **Le gradient** est orthogonal aux courbes de niveau.",
          visualSchema: FIG.niveaux,
          exercise: trou(
            `${C3}_p1_q5`,
            "Pour F(x, y) = (x − 1)² + (y + 2)², la courbe de niveau F = 9 est un cercle de centre (1 ; −2) et de rayon ___.",
            ['3', '9', '81', '1'],
            0,
            "(x − 1)² + (y + 2)² = 9 est le cercle de centre (1 ; −2) et de rayon √9 = 3.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Approximation',
          stepTheme: 'Petit déplacement',
          stepTitle: 'Estimer l’effet d’un petit déplacement',
          paragraphText:
            "Pour un petit déplacement d : F(x + d) ≈ F(x) + ∇F(x) · d.\n" +
            "• **Exemple** : en (6 ; 4), ∇F = (−4 ; −4) ; augmenter un budget fait baisser la perte.\n" +
            "• **C’est une approximation**, valable pour de petits déplacements.",
          exercise: qcm(
            `${C3}_p1_q6`,
            "En un point, F vaut 10 et son gradient vaut (3 ; −1). Quelle valeur approchée de F obtient-on après le déplacement d = (0,2 ; 0,1) ?",
            ['10,5', '10,7', '10,4', '9,5'],
            0,
            "∇F · d = 3 × 0,2 + (−1) × 0,1 = 0,6 − 0,1 = 0,5, donc F ≈ 10 + 0,5 = 10,5.",
          ),
        },
        relierStep(
          7,
          'le premier ordre',
          "Le premier ordre donne des candidats, pas des certitudes.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C3}_p1_relier`,
            "Premier ordre : relie chaque notion à sa définition.",
            [
              ['Point critique', 'Point où le gradient est nul'],
              ['Point selle', 'Valeurs plus grandes et plus petites tout près'],
              ['Extremum intérieur', 'Annule forcément le gradient'],
              ['Minimum au bord', 'La dérivée peut y être non nulle'],
            ],
            "Le gradient nul est nécessaire pour un extremum intérieur, mais il ne suffit pas, et il ne concerne pas le bord.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p2`,
      order: 2,
      title: 'Conditions du second ordre',
      summary:
        "Classer un point critique avec la hessienne : minimum, maximum ou point selle ; utiliser le déterminant D en dimension 2 ; reconnaître les cas où le test ne conclut pas.",
      conceptExplanation:
        "Soit f de classe C² sur un ouvert et a un point critique. Si a est un minimum local, la hessienne H(a) est semi-définie positive (semi-définie négative pour un maximum). Si H(a) est définie positive, a est un minimum local strict ; si elle est définie négative, un maximum local strict ; si elle est indéfinie, a est un point selle. L’idée vient de Taylor : en un point critique, f(a + h) − f(a) ≈ (1 ÷ 2) hᵀ H(a) h.\n\n" +
        "En dimension 2, on calcule D = fₓₓ(a) f_yy(a) − fₓ_y(a)². Si D > 0 et fₓₓ > 0 : minimum local strict ; si D > 0 et fₓₓ < 0 : maximum local strict ; si D < 0 : point selle ; si D = 0 : le test ne permet pas de conclure. Le caractère global se vérifie séparément.\n\n" +
        "Trois géométries de base en (0 ; 0) : x² + 2y² a un minimum (valeurs propres 2 et 4), −x² − 2y² un maximum, x² − y² un point selle (positive sur l’axe des x, négative sur l’axe des y).\n\n" +
        "Lorsque la hessienne ne décide pas : x⁴ + y⁴, −x⁴ − y⁴ et x⁴ − y⁴ ont toutes en 0 un gradient nul et une hessienne nulle, mais la première a un minimum, la deuxième un maximum et la troisième une selle. La bonne conclusion d’un test dégénéré est « le test ne permet pas de conclure ».\n\n" +
        "Étude complète d’un cas non convexe : f(x, y) = (x² − 1)² + y² a pour gradient (4x(x² − 1), 2y) et pour points critiques (−1 ; 0), (0 ; 0) et (1 ; 0). En (±1 ; 0), les valeurs propres de la hessienne sont 8 et 2 : minimums locaux stricts, et même globaux car f ≥ 0 et f(±1 ; 0) = 0. En (0 ; 0), elles valent −4 et 2 : point selle. La fonction a deux minimiseurs distincts.",
      formulas: [
        { name: 'Déterminant de classement', formula: 'D = f_{xx}(a)\\, f_{yy}(a) - f_{xy}(a)^2' },
        { name: 'Taylor en un point critique', formula: 'f(a+h) - f(a) = \\tfrac{1}{2} h^T H_f(a) h + o(\\|h\\|^2)' },
      ],
      keyRule:
        "En un point critique : D > 0 et fₓₓ > 0 donnent un minimum local strict, D > 0 et fₓₓ < 0 un maximum local strict, D < 0 un point selle, D = 0 ne permet pas de conclure.",
      workedExample: {
        title: 'Classer les points critiques d’une fonction non convexe',
        statement:
          "Étudier les points critiques de f(x, y) = (x² − 1)² + y².",
        methodSteps: [
          "Gradient : (4x(x² − 1), 2y), nul pour y = 0 et x ∈ {−1 ; 0 ; 1}.",
          "Hessienne : diagonale (12x² − 4, 2).",
          "En (±1 ; 0) : coefficients 8 et 2, définie positive, minimums locaux stricts.",
          "En (0 ; 0) : coefficients −4 et 2, indéfinie, point selle.",
          "Comme f ≥ 0 et f(±1 ; 0) = 0, les deux minimums sont globaux.",
        ],
        conclusion:
          "Deux minimums globaux en (−1 ; 0) et (1 ; 0), un point selle en (0 ; 0) : sans convexité, plusieurs minimiseurs peuvent coexister.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Second ordre',
          stepTheme: 'Signe de la hessienne',
          stepTitle: 'Énoncer les conditions du second ordre',
          paragraphText:
            "En un point critique a d’une fonction C² :\n" +
            "• **H(a) définie positive** : minimum local strict.\n" +
            "• **H(a) définie négative** : maximum local strict.\n" +
            "• **H(a) indéfinie** : point selle.\n" +
            "• **Nécessité** : un minimum local impose H(a) semi-définie positive.",
          exercise: trou(
            `${C3}_p2_q1`,
            "En un point critique, si la hessienne est définie négative, ce point est un ___ local strict.",
            ['maximum', 'minimum', 'point selle', 'point de bord'],
            0,
            "Une hessienne définie négative signifie une courbure vers le bas dans toutes les directions : maximum local strict.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Test D',
          stepTheme: 'Dimension 2',
          stepTitle: 'Classer un point critique en dimension 2',
          paragraphText:
            "Méthode :\n" +
            "• **Résoudre** ∇f = 0.\n" +
            "• **Calculer** D = fₓₓ f_yy − fₓ_y² au point critique.\n" +
            "• **D > 0 et fₓₓ > 0** : minimum ; **D > 0 et fₓₓ < 0** : maximum ; **D < 0** : selle ; **D = 0** : pas de conclusion.",
          formula: { name: 'Déterminant', formula: 'D = f_{xx} f_{yy} - f_{xy}^2' },
          exercise: qcm(
            `${C3}_p2_q2`,
            "Quel est le point critique de f(x, y) = x² + xy + y² − 3x, et quelle est sa nature ?",
            [
              "(2 ; −1), minimum local strict",
              "(2 ; −1), point selle",
              "(−1 ; 2), minimum local strict",
              "(1 ; 1), maximum local strict",
            ],
            0,
            "fₓ = 2x + y − 3 = 0 et f_y = x + 2y = 0 donnent x = 2, y = −1. D = 2 × 2 − 1² = 3 > 0 et fₓₓ = 2 > 0 : minimum local strict.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'exemple',
          stepBadge: 'Géométries',
          stepTheme: 'Minimum, maximum, selle',
          stepTitle: 'Reconnaître les trois géométries de base',
          paragraphText:
            "Trois cas types en (0 ; 0) :\n" +
            "• **x² + 2y²** : minimum, courbures 2 et 4.\n" +
            "• **−x² − 2y²** : maximum.\n" +
            "• **x² − y²** : point selle, positive sur un axe, négative sur l’autre.",
          visualSchema: FIG.selle,
          exercise: qcm(
            `${C3}_p2_q3`,
            "Quelle est la nature du point critique (0 ; 0) de f(x, y) = 3x² − 5y² ?",
            ['Point selle', 'Minimum local strict', 'Maximum local strict', 'Le test ne conclut pas'],
            0,
            "Hessienne diagonale (6, −10) : D = −60 < 0. f est positive sur l’axe des x et négative sur l’axe des y : point selle.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'D = 0',
          stepTitle: 'Savoir quand la hessienne ne décide pas',
          paragraphText:
            "Si D = 0 ou si la hessienne est seulement semi-définie, le test ne conclut pas.\n" +
            "• **Exemple** : x⁴ + y⁴, −x⁴ − y⁴ et x⁴ − y⁴ ont une hessienne nulle en 0.\n" +
            "• **Pourtant** : minimum, maximum et selle.\n" +
            "• **Bonne conclusion** : « le test ne permet pas de conclure ».",
          exercise: vraiFaux(
            `${C3}_p2_q4`,
            "Vrai ou faux : si la hessienne est nulle en un point critique, la fonction n’a pas d’extremum en ce point.",
            false,
            "x⁴ + y⁴ a une hessienne nulle en 0 et pourtant un minimum strict : une hessienne nulle signifie seulement que le test ne conclut pas.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Cas non convexe',
          stepTitle: 'Étudier tous les points critiques',
          paragraphText:
            "Une fonction non convexe peut avoir plusieurs points critiques de natures différentes.\n" +
            "• **Exemple** : (x² − 1)² + y², points critiques (−1 ; 0), (0 ; 0), (1 ; 0).\n" +
            "• **En (±1 ; 0)** : minimums ; **en (0 ; 0)** : selle.\n" +
            "• **Méthode** : classer chaque point, puis comparer les valeurs.",
          visualSchema: FIG.plusieurs,
          exercise: qcm(
            `${C3}_p2_q5`,
            "Pour f(x, y) = (x² − 4)² + y², dont les points critiques sont (−2 ; 0), (0 ; 0) et (2 ; 0), que peut-on dire ?",
            [
              "Deux minimums en (−2 ; 0) et (2 ; 0), un point selle en (0 ; 0)",
              "Un seul minimum en (0 ; 0)",
              "Trois minimums locaux",
              "Aucun extremum",
            ],
            0,
            "fₓₓ = 12x² − 16 et f_yy = 2. En (±2 ; 0) : 32 et 2, minimums. En (0 ; 0) : −16 et 2, point selle.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Local ou global',
          stepTitle: 'Ne pas confondre local et global',
          paragraphText:
            "Le second ordre ne donne qu’une conclusion locale.\n" +
            "• **Pour la globalité** : convexité, comparaison des valeurs, ou minoration directe (f ≥ 0).\n" +
            "• **Un minimum local strict** peut ne pas être global si la fonction descend ailleurs.",
          visualSchema: FIG.localGlobal,
          exercise: vraiFaux(
            `${C3}_p2_q6`,
            "Vrai ou faux : un minimum local strict obtenu par le test de la hessienne est toujours un minimum global.",
            false,
            "Pour f(x) = x³ − 3x, x = 1 est un minimum local strict (f″(1) = 6 > 0), mais f tend vers −∞ quand x tend vers −∞ : ce minimum n’est pas global.",
          ),
        },
        relierStep(
          7,
          'le test du second ordre',
          "Chaque signe du test conduit à une conclusion.\nAvant de continuer, vérifie que tu sais relier chaque cas à sa conclusion, de tête.",
          relier(
            `${C3}_p2_relier`,
            "Test en dimension 2 : relie chaque cas à sa conclusion.",
            [
              ['D > 0 et fₓₓ > 0', 'Minimum local strict'],
              ['D > 0 et fₓₓ < 0', 'Maximum local strict'],
              ['D < 0', 'Point selle'],
              ['D = 0', 'Le test ne conclut pas'],
            ],
            "Le signe de D et de fₓₓ classe un point critique en dimension 2 ; D = 0 demande une autre étude.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p3`,
      order: 3,
      title: 'Le cas convexe : du local au global',
      summary:
        "Utiliser la convexité pour passer d’un minimum local à un minimum global, garantir l’unicité, et résoudre des problèmes économiques : bénéfice concave, gain net, coût moyen.",
      conceptExplanation:
        "Si K est convexe et f convexe sur K, tout minimum local est global ; si f est strictement convexe, il existe au plus un minimiseur. Preuve : si un minimum local x* n’était pas global, un point y de K vérifierait f(y) < f(x*) ; les points (1 − t)x* + ty, proches de x* pour t petit, auraient une valeur strictement inférieure, contradiction.\n\n" +
        "Sur un ouvert convexe U, pour f convexe et différentiable : ∇f(a) = 0 si et seulement si a est un minimum global sur U. Attention : la convexité ne garantit pas l’existence (eˣ est strictement convexe sur ℝ mais n’atteint jamais son infimum 0), et sur un domaine fermé un minimum peut avoir un gradient non nul (f(x) = x sur [0 ; 1]).\n\n" +
        "Certificat d’erreur : si f est m-fortement convexe de minimiseur libre x*, alors ‖x − x*‖ ≤ ‖∇f(x)‖ ÷ m et 0 ≤ f(x) − f(x*) ≤ ‖∇f(x)‖² ÷ (2m). Un petit gradient garantit alors d’être proche de l’optimum.\n\n" +
        "Exemples économiques. Bénéfice : Π(q) = −3q² + 90q − 100 sur [0 ; 50] (en milliers de FCFA, q en lots) ; Π′ = 90 − 6q, Π″ = −6 < 0 : strictement concave ; q* = 15 et Π(15) = 575, soit un bénéfice de 575 000 FCFA ; la forme Π(q) = −3(q − 15)² + 575 le confirme. Gain net : N(x) = 80 ln(1 + x) − 10x sur [0 ; 12] ; N′ = 80 ÷ (1 + x) − 10 s’annule en x* = 7 ; si le budget est limité à x ≤ 4, l’optimum devient 4 car N est encore croissante. Coût moyen : A(q) = q + 36 ÷ q pour q > 0 ; A′ = 1 − 36 ÷ q² est négative avant 6 et positive après : minimum A(6) = 12, confirmé par A(q) − 12 = (q − 6)² ÷ q ≥ 0.",
      formulas: [
        { name: 'Cas convexe', formula: 'f \\text{ convexe sur } U \\text{ ouvert convexe} : \\ \\nabla f(a) = 0 \\iff a \\text{ minimum global}' },
        { name: 'Certificat (forte convexité)', formula: '\\|x - x^*\\| \\le \\dfrac{\\|\\nabla f(x)\\|}{m}, \\qquad f(x) - f(x^*) \\le \\dfrac{\\|\\nabla f(x)\\|^2}{2m}' },
      ],
      keyRule:
        "Pour une fonction convexe sur un convexe, tout minimum local est global et un gradient nul suffit ; la stricte convexité donne l’unicité, mais pas l’existence.",
      workedExample: {
        title: 'Quantité optimale d’un service numérique',
        statement:
          "Une plateforme vend des lots ; son bénéfice est Π(q) = −3q² + 90q − 100 (milliers de FCFA) pour 0 ≤ q ≤ 50. Trouver la quantité optimale.",
        methodSteps: [
          "Π est continue sur un fermé borné : le maximum existe.",
          "Π′(q) = 90 − 6q et Π″(q) = −6 < 0 : Π est strictement concave.",
          "Π′(q) = 0 donne q* = 15, qui appartient à [0 ; 50].",
          "Π(15) = −675 + 1 350 − 100 = 575 ; contrôle des bornes : Π(0) = −100 et Π(50) = −3 100.",
        ],
        conclusion:
          "Il faut vendre 15 lots, pour un bénéfice modélisé de 575 000 FCFA ; la concavité garantit que ce maximum est global et unique.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Local → global',
          stepTheme: 'La force de la convexité',
          stepTitle: 'Passer du local au global',
          paragraphText:
            "Si K est convexe et f convexe sur K :\n" +
            "• **Tout minimum local est global.**\n" +
            "• **Si f est strictement convexe** : au plus un minimiseur.\n" +
            "• **Sur un ouvert convexe** : ∇f(a) = 0 équivaut à « a est un minimum global ».",
          exercise: trou(
            `${C3}_p3_q1`,
            "Pour une fonction convexe définie sur un ensemble convexe, tout minimum local est aussi un minimum ___.",
            ['global', 'strict', 'nul', 'de bord'],
            0,
            "C’est le résultat central du cas convexe : un minimum local est global. L’unicité demande en plus la stricte convexité.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Existence',
          stepTitle: 'La convexité ne garantit pas l’existence',
          paragraphText:
            "La convexité aide à certifier un minimum, pas à le faire exister.\n" +
            "• **Exemple** : eˣ est strictement convexe sur ℝ, mais son infimum 0 n’est jamais atteint.\n" +
            "• **L’existence** vient d’ailleurs : compacité, coercivité ou candidat explicite.",
          visualSchema: FIG.exp,
          exercise: vraiFaux(
            `${C3}_p3_q2`,
            "Vrai ou faux : une fonction strictement convexe sur ℝ atteint toujours son minimum.",
            false,
            "eˣ est strictement convexe sur ℝ mais ne vaut jamais 0, son infimum : la stricte convexité donne l’unicité, pas l’existence.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Bénéfice',
          stepTheme: 'Fonction concave',
          stepTitle: 'Maximiser un bénéfice concave',
          paragraphText:
            "Pour maximiser un bénéfice Π(q) sur un intervalle :\n" +
            "• **Vérifier** la concavité : Π″ < 0.\n" +
            "• **Résoudre** Π′(q) = 0 et vérifier que la solution est dans le domaine.\n" +
            "• **Exemple** : Π(q) = −3q² + 90q − 100, q* = 15, Π = 575.",
          visualSchema: FIG.benefice,
          exercise: qcm(
            `${C3}_p3_q3`,
            "Un bénéfice vaut Π(q) = −2q² + 80q − 150 (milliers de FCFA) pour 0 ≤ q ≤ 40. Quel est le bénéfice maximal ?",
            ['650, pour q = 20', '800, pour q = 20', '650, pour q = 40', '−150, pour q = 0'],
            0,
            "Π′(q) = 80 − 4q = 0 donne q = 20 ; Π″ = −4 < 0. Π(20) = −800 + 1 600 − 150 = 650 milliers de FCFA.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'exemple',
          stepBadge: 'Gain net',
          stepTheme: 'Avec un plafond',
          stepTitle: 'Optimiser un gain net sous un plafond',
          paragraphText:
            "Un gain concave peut voir son optimum bloqué par un plafond.\n" +
            "• **Exemple** : N(x) = 80 ln(1 + x) − 10x, N′ = 0 en x = 7.\n" +
            "• **Avec x ≤ 4** : N est encore croissante, l’optimum est 4, au bord.\n" +
            "• **Règle** : si le point critique sort du domaine, l’optimum est au bord le plus proche.",
          visualSchema: FIG.plafond,
          exercise: qcm(
            `${C3}_p3_q4`,
            "Un gain net vaut N(x) = 60 ln(1 + x) − 12x pour x ≥ 0. Où est son maximum, et que devient-il si l’on impose x ≤ 3 ?",
            [
              "En x = 4 ; avec x ≤ 3, en x = 3",
              "En x = 5 ; avec x ≤ 3, en x = 0",
              "En x = 4 ; avec x ≤ 3, en x = 0",
              "En x = 4 dans les deux cas",
            ],
            0,
            "N′(x) = 60 ÷ (1 + x) − 12 = 0 donne 1 + x = 5, soit x = 4 ; N″ < 0. Sur [0 ; 3], N est croissante, donc l’optimum est le bord x = 3.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Coût moyen',
          stepTheme: 'Équilibre de deux effets',
          stepTitle: 'Minimiser un coût moyen',
          paragraphText:
            "Un coût moyen équilibre un terme croissant et une charge fixe répartie.\n" +
            "• **Exemple** : A(q) = q + 36 ÷ q, A′ = 1 − 36 ÷ q².\n" +
            "• **Minimum** en q = 6, valeur 12.\n" +
            "• **Certificat** : A(q) − 12 = (q − 6)² ÷ q ≥ 0 pour q > 0.",
          visualSchema: FIG.coutMoyen,
          exercise: qcm(
            `${C3}_p3_q5`,
            "Quel est le minimum du coût moyen A(q) = q + 49 ÷ q pour q > 0 ?",
            ['14, pour q = 7', '7, pour q = 14', '50, pour q = 1', '14, pour q = 49'],
            0,
            "A′(q) = 1 − 49 ÷ q² s’annule en q = 7 (négative avant, positive après). A(7) = 7 + 7 = 14.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Certificat',
          stepTheme: 'Mesurer l’erreur',
          stepTitle: 'Utiliser le certificat de forte convexité',
          paragraphText:
            "Si f est m-fortement convexe de minimiseur libre x* :\n" +
            "• **Distance** : ‖x − x*‖ ≤ ‖∇f(x)‖ ÷ m.\n" +
            "• **Écart de valeur** : f(x) − f(x*) ≤ ‖∇f(x)‖² ÷ (2m).\n" +
            "• **Limite** : ne s’applique pas à un optimum situé sur un bord contraint.",
          formula: { name: 'Certificat', formula: '\\|x - x^*\\| \\le \\dfrac{\\|\\nabla f(x)\\|}{m}, \\quad f(x) - f(x^*) \\le \\dfrac{\\|\\nabla f(x)\\|^2}{2m}' },
          exercise: qcm(
            `${C3}_p3_q6`,
            "Une fonction est 2-fortement convexe. En un point x, la norme de son gradient vaut 3. Que garantit le certificat ?",
            [
              "Distance à l’optimum au plus 1,5 et écart de valeur au plus 2,25",
              "Distance au plus 6 et écart au plus 9",
              "Distance au plus 1,5 et écart au plus 4,5",
              "Distance au plus 0,67 et écart au plus 2,25",
            ],
            0,
            "‖x − x*‖ ≤ 3 ÷ 2 = 1,5 et f(x) − f(x*) ≤ 3² ÷ (2 × 2) = 9 ÷ 4 = 2,25.",
          ),
        },
        relierStep(
          7,
          'le cas convexe',
          "La convexité change ce que l’on peut affirmer.\nAvant de continuer, vérifie que tu sais relier chaque situation à sa conclusion, de tête.",
          relier(
            `${C3}_p3_relier`,
            "Cas convexe : relie chaque situation à sa conclusion.",
            [
              ['f convexe, minimum local', 'C’est un minimum global'],
              ['f strictement convexe', 'Au plus un minimiseur'],
              ['eˣ sur ℝ', 'Convexe, minimum jamais atteint'],
              ['Point critique hors du domaine', 'Optimum au bord'],
            ],
            "La convexité certifie la globalité et la stricte convexité l’unicité ; l’existence et le bord se vérifient à part.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p4`,
      order: 4,
      title: 'Interactions entre décisions et moindres carrés',
      summary:
        "Résoudre un système du premier ordre avec termes croisés, et ajuster une droite à des données par la méthode des moindres carrés : résidus, perte, équations normales et limites d’interprétation.",
      conceptExplanation:
        "Quand deux décisions interagissent, on ne peut pas les optimiser séparément. Exemple : la pénalité Q(x, y) = (x − 3)² + (y − 2)² + (x − y)² pénalise des niveaux trop différents. Qₓ = 4x − 2y − 6 et Q_y = 4y − 2x − 4 ; le système 2x − y = 3, −x + 2y = 2 donne x* = 8 ÷ 3 et y* = 7 ÷ 3. Certificat : Q(x* + s, y* + t) = Q(x*, y*) + s² + t² + (s − t)², donc ce point est l’unique minimum global, de valeur 1 ÷ 3.\n\n" +
        "Moindres carrés : un analyste possède des couples (tᵢ ; yᵢ) et veut approcher yᵢ par la droite a + btᵢ (a ordonnée à l’origine, b pente). Le résidu de l’observation i est rᵢ = a + btᵢ − yᵢ. Pour m observations, la perte est J(a, b) = (1 ÷ m) Σ (a + btᵢ − yᵢ)². Chaque résidu est affine en (a, b), son carré est convexe, donc J est convexe. Les équations normales Jₐ = 0 et J_b = 0 s’écrivent ma + bΣtᵢ = Σyᵢ et aΣtᵢ + bΣtᵢ² = Σtᵢyᵢ.\n\n" +
        "Exemple : t = 0, 1, 2, 3 et y = 2, 3, 5, 6 ; m = 4, Σt = 6, Σt² = 14, Σy = 16, Σty = 31. Le système 4a + 6b = 16, 6a + 14b = 31 donne b = 1,4 et a = 1,9. Prédictions 1,9 ; 3,3 ; 4,7 ; 6,1 ; résidus −0,1 ; 0,3 ; −0,3 ; 0,1 ; perte J = 0,05.\n\n" +
        "Si les tᵢ ne sont pas tous égaux, J est strictement convexe et son point stationnaire est l’unique ajustement. Une droite ajustée décrit des données ; elle n’établit ni une causalité ni une certitude de prévision.",
      formulas: [
        { name: 'Perte quadratique moyenne', formula: 'J(a,b) = \\dfrac{1}{m} \\sum_{i=1}^{m} (a + b t_i - y_i)^2' },
        { name: 'Équations normales', formula: '\\begin{cases} m a + b \\sum t_i = \\sum y_i \\\\ a \\sum t_i + b \\sum t_i^2 = \\sum t_i y_i \\end{cases}' },
      ],
      keyRule:
        "Les termes croisés obligent à résoudre le système complet ; en moindres carrés, la perte est convexe et les équations normales donnent l’unique droite si les tᵢ ne sont pas tous égaux.",
      workedExample: {
        title: 'Ajuster une tendance d’activité',
        statement:
          "Sur quatre périodes t = 0, 1, 2, 3, une activité vaut y = 2, 3, 5, 6. Trouver la droite des moindres carrés.",
        methodSteps: [
          "Sommes : m = 4, Σt = 6, Σt² = 14, Σy = 16, Σty = 0 + 3 + 10 + 18 = 31.",
          "Équations normales : 4a + 6b = 16 et 6a + 14b = 31.",
          "Première équation × 3 ÷ 2 : 6a + 9b = 24 ; soustraction : 5b = 7, b = 1,4 ; puis a = (16 − 8,4) ÷ 4 = 1,9.",
          "Résidus : −0,1 ; 0,3 ; −0,3 ; 0,1, d’où J = 0,2 ÷ 4 = 0,05.",
        ],
        conclusion:
          "La tendance est y ≈ 1,9 + 1,4t : environ 1,4 unité d’activité de plus par période, sans que cela prouve une cause.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'methode',
          stepBadge: 'Interaction',
          stepTheme: 'Termes croisés',
          stepTitle: 'Optimiser des décisions qui interagissent',
          paragraphText:
            "Avec un terme croisé, les deux dérivées partielles dépendent des deux variables.\n" +
            "• **Exemple** : Q = (x − 3)² + (y − 2)² + (x − y)².\n" +
            "• **Système** : 2x − y = 3 et −x + 2y = 2, d’où (8 ÷ 3 ; 7 ÷ 3).\n" +
            "• **Piège** : optimiser chaque variable séparément donnerait (3 ; 2), qui n’est pas l’optimum.",
          exercise: qcm(
            `${C3}_p4_q1`,
            "Où est le minimum de Q(x, y) = (x − 4)² + (y − 1)² + (x − y)², et quelle est sa valeur ?",
            ['En (3 ; 2), valeur 3', 'En (4 ; 1), valeur 9', 'En (3 ; 2), valeur 0', 'En (2,5 ; 2,5), valeur 4,5'],
            0,
            "Qₓ = 4x − 2y − 8 = 0 et Q_y = 4y − 2x − 2 = 0 donnent 2x − y = 4 et −x + 2y = 1, soit x = 3, y = 2. Q(3 ; 2) = 1 + 1 + 1 = 3.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Résidu',
          stepTheme: 'Écart à la droite',
          stepTitle: 'Définir résidu et perte',
          paragraphText:
            "Pour la droite a + bt :\n" +
            "• **Résidu** de l’observation i : rᵢ = a + btᵢ − yᵢ.\n" +
            "• **Perte** : J(a, b) = moyenne des carrés des résidus.\n" +
            "• **Les décisions** sont a et b, pas les données.",
          formula: { name: 'Perte', formula: 'J(a,b) = \\dfrac{1}{m} \\sum_i (a + b t_i - y_i)^2' },
          exercise: qcm(
            `${C3}_p4_q2`,
            "Pour la droite a + bt avec a = 1 et b = 2, quel est le résidu de l’observation t = 3, y = 8 ?",
            ['−1', '1', '7', '−7'],
            0,
            "r = a + bt − y = 1 + 2 × 3 − 8 = 7 − 8 = −1 : la droite passe 1 unité sous l’observation.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Convexité',
          stepTheme: 'Pourquoi ça marche',
          stepTitle: 'Justifier la convexité de la perte',
          paragraphText:
            "La perte des moindres carrés est convexe.\n" +
            "• **Chaque résidu** est affine en (a, b).\n" +
            "• **Son carré** est convexe (composition affine).\n" +
            "• **La moyenne** de fonctions convexes est convexe.\n" +
            "• **Conséquence** : le point stationnaire est un minimum global.",
          exercise: trou(
            `${C3}_p4_q3`,
            "Chaque résidu étant affine en (a, b), son carré est convexe ; la perte quadratique moyenne J est donc ___.",
            ['convexe', 'concave', 'linéaire', 'constante'],
            0,
            "Une moyenne (somme à poids positifs) de fonctions convexes est convexe : tout point stationnaire de J est un minimum global.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Équations normales',
          stepTheme: 'Calculer la droite',
          stepTitle: 'Résoudre les équations normales',
          paragraphText:
            "Méthode :\n" +
            "• **Calculer** m, Σtᵢ, Σtᵢ², Σyᵢ et Σtᵢyᵢ.\n" +
            "• **Écrire** ma + bΣtᵢ = Σyᵢ et aΣtᵢ + bΣtᵢ² = Σtᵢyᵢ.\n" +
            "• **Résoudre** le système 2 × 2.\n" +
            "• **Exemple** : 4a + 6b = 16, 6a + 14b = 31, d’où a = 1,9 et b = 1,4.",
          visualSchema: FIG.moindresCarres,
          exercise: qcm(
            `${C3}_p4_q4`,
            "Pour t = 0, 1, 2 et y = 1, 4, 4, les équations normales sont 3a + 3b = 9 et 3a + 5b = 12. Quelle est la droite ajustée ?",
            ['a = 1,5 et b = 1,5', 'a = 1 et b = 2', 'a = 3 et b = 0', 'a = 2 et b = 1,5'],
            0,
            "En soustrayant : 2b = 3, donc b = 1,5 ; puis 3a = 9 − 4,5 = 4,5, donc a = 1,5. La droite est 1,5 + 1,5t.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Unicité',
          stepTheme: 'Une seule droite',
          stepTitle: 'Garantir l’unicité de l’ajustement',
          paragraphText:
            "Si les tᵢ ne sont pas tous égaux, J est strictement convexe.\n" +
            "• **Conséquence** : un seul ajustement optimal.\n" +
            "• **Si tous les tᵢ sont égaux**, la pente ne peut pas être déterminée : une infinité de droites conviennent.",
          exercise: qcm(
            `${C3}_p4_q5`,
            "À quelle condition la droite des moindres carrés est-elle unique ?",
            [
              "Quand les valeurs tᵢ ne sont pas toutes égales",
              "Quand toutes les valeurs yᵢ sont positives",
              "Quand il y a exactement deux observations",
              "Quand la pente est positive",
            ],
            0,
            "Deux valeurs distinctes de t suffisent à rendre J strictement convexe ; si tous les tᵢ sont égaux, la pente reste indéterminée.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Décrire n’est pas expliquer',
          stepTitle: 'Interpréter une droite ajustée',
          paragraphText:
            "Une droite ajustée résume des données.\n" +
            "• **Elle ne prouve pas** que t cause y.\n" +
            "• **Elle ne garantit pas** la prévision hors des données observées.\n" +
            "• **Annoncer** les unités et la période d’observation.",
          exercise: vraiFaux(
            `${C3}_p4_q6`,
            "Vrai ou faux : si la droite des moindres carrés a une pente positive, cela prouve que la variable t cause l’augmentation de y.",
            false,
            "Une droite ajustée décrit une tendance dans les données ; elle n’établit pas de causalité.",
          ),
        },
        relierStep(
          7,
          'les moindres carrés',
          "Chaque objet des moindres carrés a son rôle.\nAvant de terminer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C3}_p4_relier`,
            "Moindres carrés : relie chaque notion à sa définition.",
            [
              ['Résidu', 'a + btᵢ − yᵢ'],
              ['Perte J', 'Moyenne des carrés des résidus'],
              ['Équations normales', 'Dérivées de J par rapport à a et b nulles'],
              ['Droite ajustée', 'Décrit les données sans prouver de cause'],
            ],
            "On minimise la moyenne des carrés des résidus en annulant ses deux dérivées ; le résultat décrit, il n’explique pas.",
          ),
        ),
      ],
    }),
  ],
};
