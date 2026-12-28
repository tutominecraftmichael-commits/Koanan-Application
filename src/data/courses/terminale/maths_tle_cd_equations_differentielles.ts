import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Leçon 12 : Équations différentielles » (format v2 : mini-leçons de 5 à 8 étapes). La situation de dissolution de la section A n'est jamais résolue dans le PDF : elle n'est pas convertie.
// Source : https://lyc.ecole-ci.org/course/view.php?id=2855
export const MATHS_TLE_CD_L12_EQUATIONS_DIFFERENTIELLES: CurriculumChapter = {
  "id": "terminale_c_maths_numerique_l12_equations_differentielles",
  "subjectId": "maths",
  "gradeLevel": "terminale_c",
  "alsoForGrades": [
    "terminale_d"
  ],
  "order": 12,
  "title": "Leçon 12 : Équations différentielles",
  "summary": "Notion d'équation différentielle, résolution des équations y'+ay=b et y''+my=0, solutions vérifiant des conditions initiales, équations avec second membre et modélisation d'une croissance de population.",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=2855",
  "points": [
    {
      "id": "terminale_c_maths_numerique_l12_equations_differentielles_p01",
      "order": 1,
      "title": "Notion d'équation différentielle",
      "summary": "Définition d'une équation différentielle, exemples et identification parmi plusieurs équations.",
      "conceptExplanation": "On appelle équation différentielle toute équation ayant pour inconnue une fonction et dans laquelle figure au moins une des dérivées successives de la fonction inconnue.\nPar exemple, $(E_1) : -2f' + 5f = 0$ et $(E_2) : f'' - 25f = 2x + 1$ sont des équations différentielles d'inconnue $f$.\nToute autre lettre désignant une fonction peut être utilisée à la place de $f$ ; dans la suite du cours, on utilise $y$ comme fonction inconnue.\nRésoudre une équation différentielle sur un intervalle $K$, c'est déterminer l'ensemble des fonctions définies sur $K$ qui sont solutions de cette équation différentielle.",
      "keyRule": "Équation différentielle = équation d'inconnue une fonction, avec au moins une de ses dérivées. Résoudre = trouver toutes les fonctions solutions.",
      "formulas": [
        {
          "name": "Exemple d'équation du premier ordre",
          "formula": "-2f' + 5f = 0",
          "note": "Inconnue : la fonction f."
        },
        {
          "name": "Exemple d'équation du second ordre",
          "formula": "f'' - 25f = 2x + 1",
          "note": "Inconnue : la fonction f."
        }
      ],
      "workedExample": {
        "title": "Identifier les équations différentielles",
        "statement": "Parmi les équations $2y^2 + y = 2$, $y' + 4 = 0$, $y^2 = 1$, $y'' + 2y' + y = 5$ et $y + 3 = 0$, indique celles qui sont des équations différentielles.",
        "methodSteps": [
          "$2y^2 + y = 2$, $y^2 = 1$ et $y + 3 = 0$ ne font intervenir aucune dérivée de $y$ : ce ne sont pas des équations différentielles.",
          "$y' + 4 = 0$ fait intervenir la dérivée première de $y$ : c'est une équation différentielle.",
          "$y'' + 2y' + y = 5$ fait intervenir les dérivées première et seconde de $y$ : c'est une équation différentielle."
        ],
        "conclusion": "Les équations différentielles sont $y' + 4 = 0$ et $y'' + 2y' + y = 5$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La définition d'une équation différentielle",
          "stepTheme": "La définition d'une équation différentielle",
          "stepBadge": "La définition d'une équation différentielle",
          "paragraphText": "• On appelle équation différentielle toute équation ayant pour inconnue une fonction et dans laquelle figure au moins une des dérivées successives de la fonction inconnue.\nL'inconnue n'est donc pas un nombre, mais une fonction.\nToute autre lettre désignant une fonction peut être utilisée à la place de $f$ ; dans la suite du cours, on utilise $y$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p01_q1",
            "type": "mcq",
            "prompt": "La fonction $f(x) = x^2$ est solution, sur $\\mathbb{R}$, de quelle équation différentielle ?",
            "options": [
              "$xy' = 2y$",
              "$y' = 2y$",
              "$y' = x$",
              "$y'' = x$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "$f'(x) = 2x$ et $2f(x) = 2x^2$ : sont-ils égaux pour tout $x$ ?",
              "Calcule $f'(x)$ : trouves-tu $x$ ?",
              "Dérive deux fois : $f'(x) = 2x$, puis $f''(x)$ est une constante."
            ],
            "explanation": "$f'(x) = 2x$, donc $xf'(x) = 2x^2 = 2f(x)$ pour tout $x$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "Les équations $(E_1)$ et $(E_2)$",
          "stepTheme": "Les équations $(E_1)$ et $(E_2)$",
          "stepBadge": "Les équations $(E_1)$ et $(E_2)$",
          "paragraphText": "• $(E_1) : -2f' + 5f = 0$ fait intervenir la dérivée première de $f$ : c'est une équation différentielle du premier ordre.\n$(E_2) : f'' - 25f = 2x + 1$ fait intervenir la dérivée seconde de $f$ : c'est une équation différentielle du second ordre.\nLes deux ont pour inconnue la fonction $f$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p01_q2",
            "type": "true_false",
            "prompt": "$(y')^2 + y = 3$ est une équation différentielle du second ordre, car il y a un carré.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : l'ordre est celui de la dérivée la plus haute, pas la puissance. Ici, on ne trouve que $y'$ : elle est du premier ordre."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "Identifier les équations différentielles parmi cinq équations",
          "stepTheme": "Identifier les équations différentielles parmi cinq équations",
          "stepBadge": "Identifier les équations différentielles parmi cinq équations",
          "paragraphText": "• Parmi $2y^2 + y = 2$, $y' + 4 = 0$, $y^2 = 1$, $y'' + 2y' + y = 5$ et $y + 3 = 0$ :\n$2y^2 + y = 2$, $y^2 = 1$ et $y + 3 = 0$ ne font intervenir aucune dérivée : ce ne sont pas des équations différentielles.\n$y' + 4 = 0$ et $y'' + 2y' + y = 5$ font intervenir des dérivées de $y$ : ce sont des équations différentielles.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p01_q3",
            "type": "mcq",
            "prompt": "Parmi $y'' - y = 0$, $3y + 1 = 0$, $y^2 + y = 6$ et $y' = 2y$, lesquelles sont des équations différentielles ?",
            "options": ["$y'' - y = 0$ et $y' = 2y$","$3y + 1 = 0$ et $y^2 + y = 6$","$y^2 + y = 6$ et $y' = 2y$","$y'' - y = 0$ et $3y + 1 = 0$"],
            "correctAnswerIndex": 0,
            "explanation": "Seules $y'' - y = 0$ et $y' = 2y$ font intervenir des dérivées de $y$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Les équations $(F)$ et $(G)$ sont des équations différentielles",
          "stepTheme": "Les équations $(F)$ et $(G)$ sont des équations différentielles",
          "stepBadge": "Les équations $(F)$ et $(G)$ sont des équations différentielles",
          "paragraphText": "• Parmi $(E) : y^2 + y = 2$, $(F) : y' - (\\ln 2)y = 3$, $(G) : y'' - y' = 3x^2$ et $(H) : y = 3x$ :\n$(E)$ et $(H)$ ne font intervenir aucune dérivée : ce ne sont pas des équations différentielles.\n$(F)$ fait intervenir $y'$ et $(G)$ fait intervenir $y''$ et $y'$ : ce sont des équations différentielles.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p01_q4",
            "type": "mcq",
            "prompt": "Parmi $(E) : y^2 = 4y$, $(F) : y'' = x$, $(G) : y'y = 1$ et $(H) : e^y = x$, lesquelles sont des équations différentielles ?",
            "options": [
              "$(F)$ et $(G)$",
              "$(E)$ et $(H)$",
              "$(E)$ et $(G)$",
              "$(F)$ et $(H)$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$(F)$ fait intervenir $y''$ et $(G)$ fait intervenir $y'$. Dans $(E)$ et $(H)$, il n'y a aucune dérivée."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "definition",
          "stepTitle": "Résoudre une équation différentielle",
          "stepTheme": "Résoudre une équation différentielle",
          "stepBadge": "Résoudre une équation différentielle",
          "paragraphText": "• Résoudre une équation différentielle sur un intervalle $K$, c'est déterminer l'ensemble des fonctions définies sur $K$ qui sont solutions de cette équation différentielle.\nOn cherche donc toutes les fonctions qui vérifient l'équation, et pas une seule.\nPar exemple, les solutions de $y' + 2y = 0$ sur $\\mathbb{R}$ sont toutes les fonctions $x \\mapsto ke^{-2x}$, $k \\in \\mathbb{R}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p01_q5",
            "type": "fill_words",
            "prompt": "Sur $\\mathbb{R}$, l'équation différentielle $y' = 2x$ a ___.",
            "options": [
              "une infinité de solutions",
              "une seule solution",
              "deux solutions"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Toutes les fonctions $x \\mapsto x^2 + c$, avec $c \\in \\mathbb{R}$, sont solutions : résoudre, c'est les trouver toutes."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Les solutions de $y' = 3y$",
          "stepTheme": "Les solutions de $y' = 3y$",
          "stepBadge": "Les solutions de $y' = 3y$",
          "paragraphText": "• L'équation $y' = 3y$ est du type $y' + ay = 0$ avec $a = -3$ : ses solutions sont $x \\mapsto ke^{-ax} = ke^{3x}$, $k \\in \\mathbb{R}$.\nOn peut le vérifier : si $y(x) = ke^{3x}$, alors $y'(x) = 3ke^{3x} = 3y(x)$.\nLes autres formes proposées ne vérifient pas l'équation : par exemple, $ke^{-3x}$ donne $y' = -3y$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p01_q6",
            "type": "fill_words",
            "prompt": "Les solutions de $y' = -5y$ sont les fonctions $x \\mapsto$ ___, avec $k \\in \\mathbb{R}$.",
            "options": ["$ke^{-5x}$","$ke^{5x}$","$-5e^{kx}$","$5e^{-kx}$"],
            "correctAnswerIndex": 0,
            "explanation": "$y' + 5y = 0$ : type $y' + ay = 0$ avec $a = 5$, solutions $ke^{-5x}$. Vérification : $(ke^{-5x})' = -5ke^{-5x}$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les équations différentielles",
          "stepTheme": "Retenir : relier les équations différentielles",
          "stepBadge": "Retenir : relier les équations différentielles",
          "paragraphText": "Une équation différentielle contient au moins une dérivée de l'inconnue.\nAvant de continuer, vérifie que tu sais relier chaque équation à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p01_relier",
            "type": "match",
            "prompt": "Reconnaître une équation différentielle et son ordre : relie chaque équation à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$-2f' + 5f = 0$",
                "right": "Premier ordre"
              },
              {
                "left": "$f'' - 25f = 2x + 1$",
                "right": "Second ordre"
              },
              {
                "left": "$y^2 + y = 2$",
                "right": "Pas une équation différentielle"
              },
              {
                "left": "$y' = 3y$",
                "right": "Solutions $x \\mapsto ke^{3x}$"
              }
            ],
            "explanation": "L'ordre est celui de la plus haute dérivée : $f'$ pour le premier ordre, $f''$ pour le second. $y^2 + y = 2$ ne contient aucune dérivée : ce n'est pas une équation différentielle. $y' = 3y$ s'écrit $y' + ay = 0$ avec $a = -3$ : solutions $ke^{3x}$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p01_q1",
          "type": "mcq",
          "prompt": "La fonction $f(x) = x^2$ est solution, sur $\\mathbb{R}$, de quelle équation différentielle ?",
          "options": [
            "$xy' = 2y$",
            "$y' = 2y$",
            "$y' = x$",
            "$y'' = x$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "$f'(x) = 2x$ et $2f(x) = 2x^2$ : sont-ils égaux pour tout $x$ ?",
            "Calcule $f'(x)$ : trouves-tu $x$ ?",
            "Dérive deux fois : $f'(x) = 2x$, puis $f''(x)$ est une constante."
          ],
          "explanation": "$f'(x) = 2x$, donc $xf'(x) = 2x^2 = 2f(x)$ pour tout $x$."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p01_q2",
          "type": "true_false",
          "prompt": "$(y')^2 + y = 3$ est une équation différentielle du second ordre, car il y a un carré.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Faux : l'ordre est celui de la dérivée la plus haute, pas la puissance. Ici, on ne trouve que $y'$ : elle est du premier ordre."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p01_q3",
          "type": "mcq",
          "prompt": "Parmi $y'' - y = 0$, $3y + 1 = 0$, $y^2 + y = 6$ et $y' = 2y$, lesquelles sont des équations différentielles ?",
          "options": ["$y'' - y = 0$ et $y' = 2y$","$3y + 1 = 0$ et $y^2 + y = 6$","$y^2 + y = 6$ et $y' = 2y$","$y'' - y = 0$ et $3y + 1 = 0$"],
          "correctAnswerIndex": 0,
          "explanation": "Seules $y'' - y = 0$ et $y' = 2y$ font intervenir des dérivées de $y$."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p01_q4",
          "type": "mcq",
          "prompt": "Parmi $(E) : y^2 = 4y$, $(F) : y'' = x$, $(G) : y'y = 1$ et $(H) : e^y = x$, lesquelles sont des équations différentielles ?",
          "options": [
            "$(F)$ et $(G)$",
            "$(E)$ et $(H)$",
            "$(E)$ et $(G)$",
            "$(F)$ et $(H)$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$(F)$ fait intervenir $y''$ et $(G)$ fait intervenir $y'$. Dans $(E)$ et $(H)$, il n'y a aucune dérivée."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p01_q5",
          "type": "fill_words",
          "prompt": "Sur $\\mathbb{R}$, l'équation différentielle $y' = 2x$ a ___.",
          "options": [
            "une infinité de solutions",
            "une seule solution",
            "deux solutions"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Toutes les fonctions $x \\mapsto x^2 + c$, avec $c \\in \\mathbb{R}$, sont solutions : résoudre, c'est les trouver toutes."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p01_q6",
          "type": "fill_words",
          "prompt": "Les solutions de $y' = -5y$ sont les fonctions $x \\mapsto$ ___, avec $k \\in \\mathbb{R}$.",
          "options": ["$ke^{-5x}$","$ke^{5x}$","$-5e^{kx}$","$5e^{-kx}$"],
          "correctAnswerIndex": 0,
          "explanation": "$y' + 5y = 0$ : type $y' + ay = 0$ avec $a = 5$, solutions $ke^{-5x}$. Vérification : $(ke^{-5x})' = -5ke^{-5x}$."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p01_relier",
          "type": "match",
          "prompt": "Reconnaître une équation différentielle et son ordre : relie chaque équation à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$-2f' + 5f = 0$",
              "right": "Premier ordre"
            },
            {
              "left": "$f'' - 25f = 2x + 1$",
              "right": "Second ordre"
            },
            {
              "left": "$y^2 + y = 2$",
              "right": "Pas une équation différentielle"
            },
            {
              "left": "$y' = 3y$",
              "right": "Solutions $x \\mapsto ke^{3x}$"
            }
          ],
          "explanation": "L'ordre est celui de la plus haute dérivée : $f'$ pour le premier ordre, $f''$ pour le second. $y^2 + y = 2$ ne contient aucune dérivée : ce n'est pas une équation différentielle. $y' = 3y$ s'écrit $y' + ay = 0$ avec $a = -3$ : solutions $ke^{3x}$."
        }
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l12_equations_differentielles_p02",
      "order": 2,
      "title": "Équations du type $y' + ay = b$",
      "summary": "Les solutions de y'+ay=0 et de y'+ay=b (b≠0) : exponentielles et solution particulière constante.",
      "conceptExplanation": "Cas $b = 0$ : les solutions sur $\\mathbb{R}$ de $y' + ay = 0$ ($a \\in \\mathbb{R}$) sont les fonctions $x \\mapsto ke^{-ax}$, $k \\in \\mathbb{R}$.\nCas $b \\neq 0$ : les solutions sur $\\mathbb{R}$ de $y' + ay = b$ ($a \\in \\mathbb{R}^*$, $b \\in \\mathbb{R}^*$) sont les fonctions $x \\mapsto ke^{-ax} + \\frac{b}{a}$, $k \\in \\mathbb{R}$.\nCas $a = 0$ : l'équation devient $y' = b$ ; ses solutions sont les primitives de $x \\mapsto b$, c'est-à-dire les fonctions $x \\mapsto bx + c$, $c \\in \\mathbb{R}$.",
      "keyRule": "y'+ay=0 → ke^(−ax). y'+ay=b → ke^(−ax)+b/a. y'=b → bx+c.",
      "formulas": [
        {
          "name": "Solutions de y' + ay = 0",
          "formula": "x \\mapsto ke^{-ax}, \\quad k \\in \\mathbb{R}",
          "note": "Pour a ∈ ℝ."
        },
        {
          "name": "Solutions de y' + ay = b",
          "formula": "x \\mapsto ke^{-ax} + \\frac{b}{a}, \\quad k \\in \\mathbb{R}",
          "note": "Pour a ∈ ℝ*, b ∈ ℝ*."
        },
        {
          "name": "Solutions de y' = b",
          "formula": "x \\mapsto bx + c, \\quad c \\in \\mathbb{R}",
          "note": "Cas a = 0."
        }
      ],
      "workedExample": {
        "title": "Résoudre $y' + 2y = 6$",
        "statement": "Résous sur $\\mathbb{R}$ l'équation différentielle $y' + 2y = 6$.",
        "methodSteps": [
          "L'équation est du type $y' + ay = b$ avec $a = 2$ et $b = 6$.",
          "Les solutions sont donc $x \\mapsto ke^{-2x} + \\frac{6}{2}$, $k \\in \\mathbb{R}$.",
          "Soit $x \\mapsto ke^{-2x} + 3$, $k \\in \\mathbb{R}$."
        ],
        "conclusion": "Les solutions de $y' + 2y = 6$ sont les fonctions $x \\mapsto ke^{-2x} + 3$, $k \\in \\mathbb{R}$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Les solutions de $y' + ay = 0$",
          "stepTheme": "Les solutions de $y' + ay = 0$",
          "stepBadge": "Les solutions de $y' + ay = 0$",
          "paragraphText": "• Les solutions sur $\\mathbb{R}$ de $y' + ay = 0$ ($a \\in \\mathbb{R}$) sont les fonctions $x \\mapsto ke^{-ax}$, $k \\in \\mathbb{R}$.\nL'exposant est $-ax$ : le signe est important.\nPar exemple, les solutions de $y' + 2y = 0$ sont $x \\mapsto ke^{-2x}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p02_q1",
            "type": "mcq",
            "prompt": "La fonction $f(x) = 5e^{-3x}$ est solution, sur $\\mathbb{R}$, de quelle équation ?",
            "options": [
              "$y' + 3y = 0$",
              "$y' - 3y = 0$",
              "$y' + 5y = 0$",
              "$y' + 3y = 5$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$f'(x) = -15e^{-3x} = -3f(x)$, donc $f' + 3f = 0$. C'est la forme $ke^{-ax}$ avec $k = 5$ et $a = 3$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "Les solutions de $y' + 2y = 0$",
          "stepTheme": "Les solutions de $y' + 2y = 0$",
          "stepBadge": "Les solutions de $y' + 2y = 0$",
          "paragraphText": "• L'équation $y' + 2y = 0$ est du type $y' + ay = 0$ avec $a = 2$.\nSes solutions sont donc $x \\mapsto ke^{-2x}$, $k \\in \\mathbb{R}$.\nOn vérifie : si $y(x) = ke^{-2x}$, alors $y'(x) = -2ke^{-2x} = -2y(x)$, donc $y' + 2y = 0$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p02_q2",
            "type": "fill_words",
            "prompt": "Les solutions sur $\\mathbb{R}$ de $y' + \\frac{1}{2}y = 0$ sont les fonctions $x \\mapsto$ ___, avec $k \\in \\mathbb{R}$.",
            "options": ["$ke^{-\\frac{1}{2}x}$","$ke^{\\frac{1}{2}x}$","$\\frac{1}{2}e^{-kx}$","$ke^{-2x}$"],
            "correctAnswerIndex": 0,
            "explanation": "$y' + ay = 0$ a pour solutions $x \\mapsto ke^{-ax}$, ici $a = \\frac{1}{2}$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "Les solutions de $7y' = 3y$",
          "stepTheme": "Les solutions de $7y' = 3y$",
          "stepBadge": "Les solutions de $7y' = 3y$",
          "paragraphText": "• L'équation $7y' = 3y$ s'écrit $y' = \\frac{3}{7}y$, soit $y' - \\frac{3}{7}y = 0$ : c'est du type $y' + ay = 0$ avec $a = -\\frac{3}{7}$.\nSes solutions sont donc $x \\mapsto ke^{-ax} = ke^{\\frac{3}{7}x}$, $k \\in \\mathbb{R}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p02_q3",
            "type": "true_false",
            "prompt": "Les solutions de $5y' + 2y = 0$ sont les fonctions $x \\mapsto ke^{-\\frac{2}{5}x}$, avec $k \\in \\mathbb{R}$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : en divisant par $5$, on obtient $y' + \\frac{2}{5}y = 0$, donc $a = \\frac{2}{5}$ et les solutions sont $ke^{-\\frac{2}{5}x}$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Les solutions de $y' + 2y = 6$",
          "stepTheme": "Les solutions de $y' + 2y = 6$",
          "stepBadge": "Les solutions de $y' + 2y = 6$",
          "paragraphText": "• L'équation $y' + 2y = 6$ est du type $y' + ay = b$ avec $a = 2$ et $b = 6$.\nSes solutions sont $x \\mapsto ke^{-ax} + \\frac{b}{a} = ke^{-2x} + \\frac{6}{2}$, $k \\in \\mathbb{R}$.\nSoit $x \\mapsto ke^{-2x} + 3$, $k \\in \\mathbb{R}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p02_q4",
            "type": "fill_words",
            "prompt": "Les solutions sur $\\mathbb{R}$ de $y' + 4y = 12$ sont les fonctions $x \\mapsto$ ___, avec $k \\in \\mathbb{R}$.",
            "options": [
              "$ke^{-4x} + 3$",
              "$ke^{-4x} - 3$",
              "$ke^{4x} + 3$",
              "$ke^{-4x} + 12$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Vérifie avec la constante seule : si $y = -3$, combien vaut $y' + 4y$ ?",
              "La constante est bonne. Mais $ke^{4x}$ doit être solution de $y' + 4y = 0$ : vérifie en dérivant.",
              "Si $y = 12$, alors $y' + 4y = 48$. Quelle constante donne $12$ ?"
            ],
            "explanation": "Solution constante : $4y = 12$, soit $y = 3$ ; on ajoute les solutions $ke^{-4x}$ de $y' + 4y = 0$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Les solutions de $y' = 2y + 5$",
          "stepTheme": "Les solutions de $y' = 2y + 5$",
          "stepBadge": "Les solutions de $y' = 2y + 5$",
          "paragraphText": "• L'équation $y' = 2y + 5$ s'écrit $y' - 2y = 5$ : c'est du type $y' + ay = b$ avec $a = -2$ et $b = 5$.\nSes solutions sont $x \\mapsto ke^{-ax} + \\frac{b}{a} = ke^{2x} + \\frac{5}{-2}$, $k \\in \\mathbb{R}$.\nSoit $x \\mapsto ke^{2x} - \\frac{5}{2}$, $k \\in \\mathbb{R}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p02_q5",
            "type": "mcq",
            "prompt": "Quelles sont les solutions sur $\\mathbb{R}$ de l'équation $y' = 3y + 6$ ?",
            "options": [
              "$x \\mapsto ke^{3x} - 2$ ; $k \\in \\mathbb{R}$",
              "$x \\mapsto ke^{3x} + 2$ ; $k \\in \\mathbb{R}$",
              "$x \\mapsto ke^{-3x} - 2$ ; $k \\in \\mathbb{R}$",
              "$x \\mapsto ke^{3x} + 6$ ; $k \\in \\mathbb{R}$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Vérifie avec la constante seule : si $y = 2$, alors $y' = 0$. Et $3y + 6$, vaut-il $0$ ?",
              "La constante est bonne. Mais $ke^{-3x}$ a pour dérivée $-3ke^{-3x}$ : est-ce $3y$ ?",
              "Si $y = 6$, alors $y' = 0$, mais $3y + 6 = 24$. Cherche la constante qui annule $3y + 6$."
            ],
            "explanation": "$y' - 3y = 6$ : $a = -3$ et $b = 6$, donc $ke^{3x} + \\frac{6}{-3} = ke^{3x} - 2$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Les solutions de $y' = 4y - 24$",
          "stepTheme": "Les solutions de $y' = 4y - 24$",
          "stepBadge": "Les solutions de $y' = 4y - 24$",
          "paragraphText": "• L'équation $y' = 4y - 24$ s'écrit $y' - 4y = -24$ : c'est du type $y' + ay = b$ avec $a = -4$ et $b = -24$.\nSes solutions sont $x \\mapsto ke^{-ax} + \\frac{b}{a} = ke^{4x} + \\frac{-24}{-4}$, $k \\in \\mathbb{R}$.\nSoit $x \\mapsto ke^{4x} + 6$, $k \\in \\mathbb{R}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p02_q6",
            "type": "mcq",
            "prompt": "Quelles sont les solutions sur $\\mathbb{R}$ de l'équation $y' = -2y + 10$ ?",
            "options": [
              "$x \\mapsto ke^{-2x} + 5$ ; $k \\in \\mathbb{R}$",
              "$x \\mapsto ke^{2x} - 5$ ; $k \\in \\mathbb{R}$",
              "$x \\mapsto ke^{-2x} - 5$ ; $k \\in \\mathbb{R}$",
              "$x \\mapsto ke^{2x} + 5$ ; $k \\in \\mathbb{R}$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$y' + 2y = 10$ : $a = 2$ et $b = 10$, donc $ke^{-2x} + \\frac{10}{2} = ke^{-2x} + 5$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier y' + ay = b",
          "stepTheme": "Retenir : relier y' + ay = b",
          "stepBadge": "Retenir : relier y' + ay = b",
          "paragraphText": "On ramène toujours l'équation à la forme y' + ay = b.\nAvant de continuer, vérifie que tu sais relier chaque équation à ses solutions, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p02_relier",
            "type": "match",
            "prompt": "Équations du type $y' + ay = b$ : relie chaque équation à ses solutions ($k \\in \\mathbb{R}$).",
            "pairs": [
              {
                "left": "$y' + 2y = 0$",
                "right": "$x \\mapsto ke^{-2x}$"
              },
              {
                "left": "$7y' = 3y$",
                "right": "$x \\mapsto ke^{\\frac{3}{7}x}$"
              },
              {
                "left": "$y' + 2y = 6$",
                "right": "$x \\mapsto ke^{-2x} + 3$"
              },
              {
                "left": "$y' = 4y - 24$",
                "right": "$x \\mapsto ke^{4x} + 6$"
              }
            ],
            "explanation": "$y' + ay = b$ a pour solutions $ke^{-ax} + \\frac{b}{a}$. $y' + 2y = 6$ : $a = 2$, $b = 6$, d'où $ke^{-2x} + 3$. $7y' = 3y$ s'écrit $y' - \\frac{3}{7}y = 0$ : $ke^{\\frac{3}{7}x}$. $y' = 4y - 24$ s'écrit $y' - 4y = -24$ : $ke^{4x} + 6$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p02_q1",
          "type": "mcq",
          "prompt": "La fonction $f(x) = 5e^{-3x}$ est solution, sur $\\mathbb{R}$, de quelle équation ?",
          "options": [
            "$y' + 3y = 0$",
            "$y' - 3y = 0$",
            "$y' + 5y = 0$",
            "$y' + 3y = 5$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$f'(x) = -15e^{-3x} = -3f(x)$, donc $f' + 3f = 0$. C'est la forme $ke^{-ax}$ avec $k = 5$ et $a = 3$."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p02_q2",
          "type": "fill_words",
          "prompt": "Les solutions sur $\\mathbb{R}$ de $y' + \\frac{1}{2}y = 0$ sont les fonctions $x \\mapsto$ ___, avec $k \\in \\mathbb{R}$.",
          "options": ["$ke^{-\\frac{1}{2}x}$","$ke^{\\frac{1}{2}x}$","$\\frac{1}{2}e^{-kx}$","$ke^{-2x}$"],
          "correctAnswerIndex": 0,
          "explanation": "$y' + ay = 0$ a pour solutions $x \\mapsto ke^{-ax}$, ici $a = \\frac{1}{2}$."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p02_q3",
          "type": "true_false",
          "prompt": "Les solutions de $5y' + 2y = 0$ sont les fonctions $x \\mapsto ke^{-\\frac{2}{5}x}$, avec $k \\in \\mathbb{R}$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : en divisant par $5$, on obtient $y' + \\frac{2}{5}y = 0$, donc $a = \\frac{2}{5}$ et les solutions sont $ke^{-\\frac{2}{5}x}$."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p02_q4",
          "type": "fill_words",
          "prompt": "Les solutions sur $\\mathbb{R}$ de $y' + 4y = 12$ sont les fonctions $x \\mapsto$ ___, avec $k \\in \\mathbb{R}$.",
          "options": [
            "$ke^{-4x} + 3$",
            "$ke^{-4x} - 3$",
            "$ke^{4x} + 3$",
            "$ke^{-4x} + 12$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Vérifie avec la constante seule : si $y = -3$, combien vaut $y' + 4y$ ?",
            "La constante est bonne. Mais $ke^{4x}$ doit être solution de $y' + 4y = 0$ : vérifie en dérivant.",
            "Si $y = 12$, alors $y' + 4y = 48$. Quelle constante donne $12$ ?"
          ],
          "explanation": "Solution constante : $4y = 12$, soit $y = 3$ ; on ajoute les solutions $ke^{-4x}$ de $y' + 4y = 0$."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p02_q5",
          "type": "mcq",
          "prompt": "Quelles sont les solutions sur $\\mathbb{R}$ de l'équation $y' = 3y + 6$ ?",
          "options": [
            "$x \\mapsto ke^{3x} - 2$ ; $k \\in \\mathbb{R}$",
            "$x \\mapsto ke^{3x} + 2$ ; $k \\in \\mathbb{R}$",
            "$x \\mapsto ke^{-3x} - 2$ ; $k \\in \\mathbb{R}$",
            "$x \\mapsto ke^{3x} + 6$ ; $k \\in \\mathbb{R}$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Vérifie avec la constante seule : si $y = 2$, alors $y' = 0$. Et $3y + 6$, vaut-il $0$ ?",
            "La constante est bonne. Mais $ke^{-3x}$ a pour dérivée $-3ke^{-3x}$ : est-ce $3y$ ?",
            "Si $y = 6$, alors $y' = 0$, mais $3y + 6 = 24$. Cherche la constante qui annule $3y + 6$."
          ],
          "explanation": "$y' - 3y = 6$ : $a = -3$ et $b = 6$, donc $ke^{3x} + \\frac{6}{-3} = ke^{3x} - 2$."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p02_q6",
          "type": "mcq",
          "prompt": "Quelles sont les solutions sur $\\mathbb{R}$ de l'équation $y' = -2y + 10$ ?",
          "options": [
            "$x \\mapsto ke^{-2x} + 5$ ; $k \\in \\mathbb{R}$",
            "$x \\mapsto ke^{2x} - 5$ ; $k \\in \\mathbb{R}$",
            "$x \\mapsto ke^{-2x} - 5$ ; $k \\in \\mathbb{R}$",
            "$x \\mapsto ke^{2x} + 5$ ; $k \\in \\mathbb{R}$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$y' + 2y = 10$ : $a = 2$ et $b = 10$, donc $ke^{-2x} + \\frac{10}{2} = ke^{-2x} + 5$."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p02_relier",
          "type": "match",
          "prompt": "Équations du type $y' + ay = b$ : relie chaque équation à ses solutions ($k \\in \\mathbb{R}$).",
          "pairs": [
            {
              "left": "$y' + 2y = 0$",
              "right": "$x \\mapsto ke^{-2x}$"
            },
            {
              "left": "$7y' = 3y$",
              "right": "$x \\mapsto ke^{\\frac{3}{7}x}$"
            },
            {
              "left": "$y' + 2y = 6$",
              "right": "$x \\mapsto ke^{-2x} + 3$"
            },
            {
              "left": "$y' = 4y - 24$",
              "right": "$x \\mapsto ke^{4x} + 6$"
            }
          ],
          "explanation": "$y' + ay = b$ a pour solutions $ke^{-ax} + \\frac{b}{a}$. $y' + 2y = 6$ : $a = 2$, $b = 6$, d'où $ke^{-2x} + 3$. $7y' = 3y$ s'écrit $y' - \\frac{3}{7}y = 0$ : $ke^{\\frac{3}{7}x}$. $y' = 4y - 24$ s'écrit $y' - 4y = -24$ : $ke^{4x} + 6$."
        }
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l12_equations_differentielles_p03",
      "order": 3,
      "title": "Solutions vérifiant une condition initiale (premier ordre)",
      "summary": "Unicité de la solution vérifiant une condition initiale pour y'+ay=b, et détermination de la constante k.",
      "conceptExplanation": "Pour tout couple $(x_0 ; y_0)$ de nombres réels, l'équation différentielle $y' + ay = b$ ($a \\in \\mathbb{R}$, $b \\in \\mathbb{R}$) admet une unique solution sur $\\mathbb{R}$ qui prend la valeur $y_0$ en $x_0$ (c'est-à-dire telle que $y(x_0) = y_0$).\nPour la déterminer, on écrit la solution générale $x \\mapsto ke^{-ax} + \\frac{b}{a}$, puis on utilise la condition $y(x_0) = y_0$ pour trouver $k$.\nCas $a = 0$ : l'équation devient $y' = b$ ; ses solutions sont les primitives de $x \\mapsto b$, soit $x \\mapsto bx + c$, $c \\in \\mathbb{R}$.",
      "keyRule": "y'+ay=b : une unique solution vérifie y(x0)=y0. On trouve k avec la condition initiale.",
      "formulas": [
        {
          "name": "Unicité de la solution",
          "formula": "\\forall (x_0, y_0), \\exists! y, \\quad y' + ay = b \\text{ et } y(x_0) = y_0",
          "note": "Pour a, b réels."
        },
        {
          "name": "Solutions de y' = b",
          "formula": "x \\mapsto bx + c, \\quad c \\in \\mathbb{R}",
          "note": "Cas a = 0."
        }
      ],
      "workedExample": {
        "title": "La solution de $y' - 3y = 7$ avec $f(0) = 1$",
        "statement": "On donne l'équation différentielle $(E) : y' - 3y = 7$. Détermine la solution $f$ de $(E)$ qui vérifie $f(0) = 1$.",
        "methodSteps": [
          "Les solutions sur $\\mathbb{R}$ sont $x \\mapsto ce^{3x} - \\frac{7}{3}$, $c \\in \\mathbb{R}$ (ici $a = -3$ et $b = 7$).",
          "La condition $f(0) = 1$ donne $c - \\frac{7}{3} = 1$, soit $c = \\frac{10}{3}$.",
          "Donc $f(x) = \\frac{10}{3}e^{3x} - \\frac{7}{3}$."
        ],
        "conclusion": "La solution de $(E)$ qui vérifie $f(0) = 1$ est $f(x) = \\frac{10}{3}e^{3x} - \\frac{7}{3}$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "L'unicité de la solution vérifiant une condition initiale",
          "stepTheme": "L'unicité de la solution vérifiant une condition initiale",
          "stepBadge": "L'unicité de la solution vérifiant une condition initiale",
          "paragraphText": "• Pour tout couple $(x_0 ; y_0)$ de nombres réels, l'équation $y' + ay = b$ admet une unique solution sur $\\mathbb{R}$ qui prend la valeur $y_0$ en $x_0$.\nAutrement dit, il existe une seule fonction solution telle que $y(x_0) = y_0$.\nC'est la condition initiale qui fixe la constante $k$ de la solution générale.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p03_q1",
            "type": "mcq",
            "prompt": "$f$ et $g$ sont deux solutions sur $\\mathbb{R}$ de la même équation $y' + 2y = 6$, et $f(0) = g(0) = 5$. Que peut-on dire de $f$ et $g$ ?",
            "options": [
              "$f(x) = g(x)$ pour tout $x$",
              "Elles sont égales en $0$, mais peuvent être différentes ailleurs",
              "$f(x) = g(x) + 5$ pour tout $x$",
              "$f(x) = -g(x)$ pour tout $x$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Une seule solution vérifie une condition initiale donnée : $f$ et $g$ sont donc la même fonction."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "La solution de $y' - 3y = 7$ avec $f(0) = 1$",
          "stepTheme": "La solution de $y' - 3y = 7$ avec $f(0) = 1$",
          "stepBadge": "La solution de $y' - 3y = 7$ avec $f(0) = 1$",
          "paragraphText": "• Les solutions de $(E) : y' - 3y = 7$ sont $x \\mapsto ce^{3x} - \\frac{7}{3}$, $c \\in \\mathbb{R}$.\nLa condition $f(0) = 1$ donne $c - \\frac{7}{3} = 1$, soit $c = \\frac{10}{3}$.\nDonc $f(x) = \\frac{10}{3}e^{3x} - \\frac{7}{3}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p03_q2",
            "type": "true_false",
            "prompt": "La solution de $y' - 2y = 4$ qui vérifie $f(0) = 1$ est $f(x) = 3e^{2x} - 2$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : $f(0) = 3 - 2 = 1$ et $f'(x) - 2f(x) = 6e^{2x} - 6e^{2x} + 4 = 4$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "La solution de $y' = -2y$ avec $f(0) = 1$",
          "stepTheme": "La solution de $y' = -2y$ avec $f(0) = 1$",
          "stepBadge": "La solution de $y' = -2y$ avec $f(0) = 1$",
          "paragraphText": "• Les solutions de $y' = -2y$ sont les fonctions $f(x) = ke^{-2x}$, $k \\in \\mathbb{R}$.\nLa condition $f(0) = 1$ donne $k \\times e^0 = 1$, soit $k = 1$.\nDonc la solution cherchée est $f(x) = e^{-2x}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p03_q3",
            "type": "fill_words",
            "prompt": "La solution de $y' = 3y$ qui vérifie $f(0) = 4$ est $f(x)$ = ___.",
            "options": ["$4e^{3x}$","$e^{3x}$","$3e^{4x}$","$4e^{-3x}$"],
            "correctAnswerIndex": 0,
            "explanation": "$f(x) = ke^{3x}$ et $f(0) = k \\times e^0 = k = 4$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "La solution de $y' - (\\ln 2)y = 0$ avec $f(2) = \\frac{1}{2}$",
          "stepTheme": "La solution de $y' - (\\ln 2)y = 0$ avec $f(2) = \\frac{1}{2}$",
          "stepBadge": "La solution de $y' - (\\ln 2)y = 0$ avec $f(2) = \\frac{1}{2}$",
          "paragraphText": "• Les solutions de $y' - (\\ln 2)y = 0$ sont les fonctions $f(x) = ke^{x\\ln 2}$, $k \\in \\mathbb{R}$.\nLa condition $f(2) = \\frac{1}{2}$ donne $ke^{2\\ln 2} = \\frac{1}{2}$, soit $k \\times 4 = \\frac{1}{2}$ (car $e^{2\\ln 2} = 4$), donc $k = \\frac{1}{8}$.\nDonc $f(x) = \\frac{1}{8}e^{x\\ln 2}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p03_q4",
            "type": "mcq",
            "prompt": "Quelle est la solution de $y' - (\\ln 3)y = 0$ qui vérifie $f(2) = 18$ ?",
            "options": [
              "$f(x) = 2e^{x\\ln 3}$",
              "$f(x) = 18e^{x\\ln 3}$",
              "$f(x) = 9e^{x\\ln 3}$",
              "$f(x) = 3e^{x\\ln 3}$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Cette fonction vaut $18$ en $0$, pas en $2$. Combien vaut $e^{2\\ln 3}$ ?",
              "$9$ est la valeur de $e^{2\\ln 3}$. Il faut $k \\times 9 = 18$.",
              "Vérifie : $e^{2\\ln 3} = 3^2$, et non $3 \\times 2$. Refais le calcul de $k$."
            ],
            "explanation": "$f(x) = ke^{x\\ln 3}$ et $f(2) = ke^{2\\ln 3} = 9k = 18$, donc $k = 2$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "definition",
          "stepTitle": "Le cas $a = 0$ : $y' = b$",
          "stepTheme": "Le cas $a = 0$ : $y' = b$",
          "stepBadge": "Le cas $a = 0$ : $y' = b$",
          "paragraphText": "• Si $a = 0$, l'équation $y' + ay = b$ devient $y' = b$.\nSes solutions sont les primitives sur $\\mathbb{R}$ de la fonction $x \\mapsto b$.\nCe sont donc les fonctions $x \\mapsto bx + c$, $c \\in \\mathbb{R}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p03_q5",
            "type": "fill_words",
            "prompt": "Les solutions sur $\\mathbb{R}$ de $y' = -4$ sont les fonctions $x \\mapsto$ ___, avec $c \\in \\mathbb{R}$.",
            "options": [
              "$-4x + c$",
              "$ce^{-4x}$",
              "$-4 + c$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Ce sont les primitives de la constante $-4$. ($ce^{-4x}$ serait pour $y' = -4y$.)"
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "La solution de $y' = 3y - 1$ avec $y(0) = 1$",
          "stepTheme": "La solution de $y' = 3y - 1$ avec $y(0) = 1$",
          "stepBadge": "La solution de $y' = 3y - 1$ avec $y(0) = 1$",
          "paragraphText": "• L'équation $(A) : y' = 3y - 1$ s'écrit $y' - 3y = -1$ : ses solutions sont $x \\mapsto ke^{3x} + \\frac{1}{3}$, $k \\in \\mathbb{R}$.\nLa condition $y(0) = 1$ donne $k + \\frac{1}{3} = 1$, soit $k = \\frac{2}{3}$.\nDonc la solution cherchée est $h(x) = \\frac{2}{3}e^{3x} + \\frac{1}{3}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p03_q6",
            "type": "mcq",
            "prompt": "Quelle est la solution de $y' = 2y - 6$ qui vérifie $y(0) = 5$ ?",
            "options": [
              "$x \\mapsto 2e^{2x} + 3$",
              "$x \\mapsto 5e^{2x} + 3$",
              "$x \\mapsto 8e^{2x} - 3$",
              "$x \\mapsto 5e^{2x}$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "La forme est bonne. Mais en $0$, cette fonction vaut $5 + 3$. Que doit valoir $k$ ?",
              "Vérifie la constante : pour $y = -3$, on a $y' = 0$. Et $2y - 6$, vaut-il $0$ ?",
              "C'est la solution de $y' = 2y$. Il manque la constante qui vient du $-6$."
            ],
            "explanation": "Les solutions sont $x \\mapsto ke^{2x} + 3$. $y(0) = k + 3 = 5$ donne $k = 2$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la condition initiale",
          "stepTheme": "Retenir : relier la condition initiale",
          "stepBadge": "Retenir : relier la condition initiale",
          "paragraphText": "Une condition initiale fixe la constante k.\nAvant de continuer, vérifie que tu sais relier chaque problème à sa solution, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p03_relier",
            "type": "match",
            "prompt": "Équations du premier ordre avec condition initiale : relie chaque problème à sa solution.",
            "pairs": [
              {
                "left": "$y' = -2y$, $f(0) = 1$",
                "right": "$x \\mapsto e^{-2x}$"
              },
              {
                "left": "$y' - 3y = 7$, $f(0) = 1$",
                "right": "$x \\mapsto \\frac{10}{3}e^{3x} - \\frac{7}{3}$"
              },
              {
                "left": "$y' = 3y - 1$, $y(0) = 1$",
                "right": "$x \\mapsto \\frac{2}{3}e^{3x} + \\frac{1}{3}$"
              },
              {
                "left": "Une condition $y(x_0) = y_0$",
                "right": "Une seule solution"
              }
            ],
            "explanation": "On écrit d'abord toutes les solutions, puis la condition donne $k$. $y' = -2y$ : $k = 1$. $y' - 3y = 7$ : $c - \\frac{7}{3} = 1$, donc $c = \\frac{10}{3}$. $y' = 3y - 1$ : $k + \\frac{1}{3} = 1$, donc $k = \\frac{2}{3}$. Une condition initiale donne toujours une unique solution."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p03_q1",
          "type": "mcq",
          "prompt": "$f$ et $g$ sont deux solutions sur $\\mathbb{R}$ de la même équation $y' + 2y = 6$, et $f(0) = g(0) = 5$. Que peut-on dire de $f$ et $g$ ?",
          "options": [
            "$f(x) = g(x)$ pour tout $x$",
            "Elles sont égales en $0$, mais peuvent être différentes ailleurs",
            "$f(x) = g(x) + 5$ pour tout $x$",
            "$f(x) = -g(x)$ pour tout $x$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Une seule solution vérifie une condition initiale donnée : $f$ et $g$ sont donc la même fonction."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p03_q2",
          "type": "true_false",
          "prompt": "La solution de $y' - 2y = 4$ qui vérifie $f(0) = 1$ est $f(x) = 3e^{2x} - 2$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : $f(0) = 3 - 2 = 1$ et $f'(x) - 2f(x) = 6e^{2x} - 6e^{2x} + 4 = 4$."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p03_q3",
          "type": "fill_words",
          "prompt": "La solution de $y' = 3y$ qui vérifie $f(0) = 4$ est $f(x)$ = ___.",
          "options": ["$4e^{3x}$","$e^{3x}$","$3e^{4x}$","$4e^{-3x}$"],
          "correctAnswerIndex": 0,
          "explanation": "$f(x) = ke^{3x}$ et $f(0) = k \\times e^0 = k = 4$."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p03_q4",
          "type": "mcq",
          "prompt": "Quelle est la solution de $y' - (\\ln 3)y = 0$ qui vérifie $f(2) = 18$ ?",
          "options": [
            "$f(x) = 2e^{x\\ln 3}$",
            "$f(x) = 18e^{x\\ln 3}$",
            "$f(x) = 9e^{x\\ln 3}$",
            "$f(x) = 3e^{x\\ln 3}$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Cette fonction vaut $18$ en $0$, pas en $2$. Combien vaut $e^{2\\ln 3}$ ?",
            "$9$ est la valeur de $e^{2\\ln 3}$. Il faut $k \\times 9 = 18$.",
            "Vérifie : $e^{2\\ln 3} = 3^2$, et non $3 \\times 2$. Refais le calcul de $k$."
          ],
          "explanation": "$f(x) = ke^{x\\ln 3}$ et $f(2) = ke^{2\\ln 3} = 9k = 18$, donc $k = 2$."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p03_q5",
          "type": "fill_words",
          "prompt": "Les solutions sur $\\mathbb{R}$ de $y' = -4$ sont les fonctions $x \\mapsto$ ___, avec $c \\in \\mathbb{R}$.",
          "options": [
            "$-4x + c$",
            "$ce^{-4x}$",
            "$-4 + c$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Ce sont les primitives de la constante $-4$. ($ce^{-4x}$ serait pour $y' = -4y$.)"
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p03_q6",
          "type": "mcq",
          "prompt": "Quelle est la solution de $y' = 2y - 6$ qui vérifie $y(0) = 5$ ?",
          "options": [
            "$x \\mapsto 2e^{2x} + 3$",
            "$x \\mapsto 5e^{2x} + 3$",
            "$x \\mapsto 8e^{2x} - 3$",
            "$x \\mapsto 5e^{2x}$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "La forme est bonne. Mais en $0$, cette fonction vaut $5 + 3$. Que doit valoir $k$ ?",
            "Vérifie la constante : pour $y = -3$, on a $y' = 0$. Et $2y - 6$, vaut-il $0$ ?",
            "C'est la solution de $y' = 2y$. Il manque la constante qui vient du $-6$."
          ],
          "explanation": "Les solutions sont $x \\mapsto ke^{2x} + 3$. $y(0) = k + 3 = 5$ donne $k = 2$."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p03_relier",
          "type": "match",
          "prompt": "Équations du premier ordre avec condition initiale : relie chaque problème à sa solution.",
          "pairs": [
            {
              "left": "$y' = -2y$, $f(0) = 1$",
              "right": "$x \\mapsto e^{-2x}$"
            },
            {
              "left": "$y' - 3y = 7$, $f(0) = 1$",
              "right": "$x \\mapsto \\frac{10}{3}e^{3x} - \\frac{7}{3}$"
            },
            {
              "left": "$y' = 3y - 1$, $y(0) = 1$",
              "right": "$x \\mapsto \\frac{2}{3}e^{3x} + \\frac{1}{3}$"
            },
            {
              "left": "Une condition $y(x_0) = y_0$",
              "right": "Une seule solution"
            }
          ],
          "explanation": "On écrit d'abord toutes les solutions, puis la condition donne $k$. $y' = -2y$ : $k = 1$. $y' - 3y = 7$ : $c - \\frac{7}{3} = 1$, donc $c = \\frac{10}{3}$. $y' = 3y - 1$ : $k + \\frac{1}{3} = 1$, donc $k = \\frac{2}{3}$. Une condition initiale donne toujours une unique solution."
        }
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l12_equations_differentielles_p04",
      "order": 4,
      "title": "Équations du type $y'' + my = 0$",
      "summary": "Les solutions de y''=0, de y''−ω²y=0 (exponentielles) et de y''+ω²y=0 (cosinus et sinus) selon le signe de m.",
      "conceptExplanation": "Cas $m = 0$ : l'équation devient $y'' = 0$ ; ses solutions sur $\\mathbb{R}$ sont les fonctions $x \\mapsto ax + b$, $a \\in \\mathbb{R}$, $b \\in \\mathbb{R}$.\nCas $m < 0$ : on pose $m = -\\omega^2$ ($\\omega \\in \\mathbb{R}^*$) ; l'équation devient $y'' - \\omega^2 y = 0$ ; ses solutions sur $\\mathbb{R}$ sont les fonctions $x \\mapsto ae^{-\\omega x} + be^{\\omega x}$, $a \\in \\mathbb{R}$, $b \\in \\mathbb{R}$.\nCas $m > 0$ : on pose $m = \\omega^2$ ($\\omega \\in \\mathbb{R}^*$) ; l'équation devient $y'' + \\omega^2 y = 0$ ; ses solutions sur $\\mathbb{R}$ sont les fonctions $x \\mapsto a\\cos(\\omega x) + b\\sin(\\omega x)$, $a \\in \\mathbb{R}$, $b \\in \\mathbb{R}$.",
      "keyRule": "y''=0 → ax+b. y''−ω²y=0 → ae^(−ωx)+be^(ωx). y''+ω²y=0 → a·cos(ωx)+b·sin(ωx).",
      "formulas": [
        {
          "name": "Solutions de y'' = 0",
          "formula": "x \\mapsto ax + b, \\quad a, b \\in \\mathbb{R}",
          "note": "Cas m = 0."
        },
        {
          "name": "Solutions de y'' - ω²y = 0",
          "formula": "x \\mapsto ae^{-\\omega x} + be^{\\omega x}, \\quad a, b \\in \\mathbb{R}",
          "note": "Cas m = −ω² < 0."
        },
        {
          "name": "Solutions de y'' + ω²y = 0",
          "formula": "x \\mapsto a\\cos(\\omega x) + b\\sin(\\omega x), \\quad a, b \\in \\mathbb{R}",
          "note": "Cas m = ω² > 0."
        }
      ],
      "workedExample": {
        "title": "Résoudre $y'' - 4y = 0$ et $y'' + 4y = 0$",
        "statement": "Résous sur $\\mathbb{R}$ les équations $y'' - 4y = 0$ et $y'' + 4y = 0$.",
        "methodSteps": [
          "Pour $y'' - 4y = 0$, on a $\\omega^2 = 4$, soit $\\omega = 2$ : les solutions sont $x \\mapsto ae^{-2x} + be^{2x}$.",
          "Pour $y'' + 4y = 0$, on a $\\omega^2 = 4$, soit $\\omega = 2$ : les solutions sont $x \\mapsto a\\cos 2x + b\\sin 2x$.",
          "Le signe de $m$ décide de la forme : exponentielles si $m < 0$, cosinus et sinus si $m > 0$."
        ],
        "conclusion": "$y'' - 4y = 0$ a pour solutions $ae^{-2x} + be^{2x}$ ; $y'' + 4y = 0$ a pour solutions $a\\cos 2x + b\\sin 2x$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Les solutions de $y'' = 0$",
          "stepTheme": "Les solutions de $y'' = 0$",
          "stepBadge": "Les solutions de $y'' = 0$",
          "paragraphText": "• Si $m = 0$, l'équation $y'' + my = 0$ devient $y'' = 0$.\nSes solutions sur $\\mathbb{R}$ sont les fonctions $x \\mapsto ax + b$, $a \\in \\mathbb{R}$, $b \\in \\mathbb{R}$.\nCe sont les fonctions affines : leur dérivée seconde est nulle.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p04_q1",
            "type": "fill_words",
            "prompt": "Une solution de $y'' = 0$ a une courbe qui passe par les points $(0 ; 2)$ et $(1 ; 5)$. C'est la fonction $x \\mapsto$ ___.",
            "options": [
              "$3x + 2$",
              "$2x + 3$",
              "$3x^2 + 2$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$y'' = 0$ donne $y = ax + b$. $y(0) = b = 2$ et $y(1) = a + 2 = 5$, donc $a = 3$. ($3x^2 + 2$ a pour dérivée seconde $6$.)"
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "Les solutions de $y'' - \\omega^2 y = 0$",
          "stepTheme": "Les solutions de $y'' - \\omega^2 y = 0$",
          "stepBadge": "Les solutions de $y'' - \\omega^2 y = 0$",
          "paragraphText": "• Si $m < 0$, on pose $m = -\\omega^2$ ($\\omega \\in \\mathbb{R}^*$) : l'équation devient $y'' - \\omega^2 y = 0$.\nSes solutions sur $\\mathbb{R}$ sont les fonctions $x \\mapsto ae^{-\\omega x} + be^{\\omega x}$, $a \\in \\mathbb{R}$, $b \\in \\mathbb{R}$.\nCe sont des combinaisons d'exponentielles.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p04_q2",
            "type": "mcq",
            "prompt": "Quelles sont les solutions sur $\\mathbb{R}$ de l'équation $y'' - 9y = 0$ ?",
            "options": [
              "$x \\mapsto ae^{-3x} + be^{3x}$ ; $a, b \\in \\mathbb{R}$",
              "$x \\mapsto a\\cos 3x + b\\sin 3x$ ; $a, b \\in \\mathbb{R}$",
              "$x \\mapsto ae^{-9x} + be^{9x}$ ; $a, b \\in \\mathbb{R}$",
              "$x \\mapsto ae^{-3x}$ ; $a \\in \\mathbb{R}$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Dérive deux fois $\\cos 3x$ : on obtient $-9\\cos 3x$. Le signe convient-il ?",
              "Dérive deux fois $e^{9x}$ : on obtient $81e^{9x}$. Quel nombre au carré donne $9$ ?",
              "Ces fonctions sont bien solutions, mais il en manque : pour le second ordre, il faut deux constantes."
            ],
            "explanation": "$y'' - \\omega^2 y = 0$ avec $\\omega^2 = 9$, soit $\\omega = 3$ : les solutions sont $ae^{-3x} + be^{3x}$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "Les solutions de $y'' + \\omega^2 y = 0$",
          "stepTheme": "Les solutions de $y'' + \\omega^2 y = 0$",
          "stepBadge": "Les solutions de $y'' + \\omega^2 y = 0$",
          "paragraphText": "• Si $m > 0$, on pose $m = \\omega^2$ ($\\omega \\in \\mathbb{R}^*$) : l'équation devient $y'' + \\omega^2 y = 0$.\nSes solutions sur $\\mathbb{R}$ sont les fonctions $x \\mapsto a\\cos(\\omega x) + b\\sin(\\omega x)$, $a \\in \\mathbb{R}$, $b \\in \\mathbb{R}$.\nCe sont des combinaisons de cosinus et de sinus.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p04_q3",
            "type": "mcq",
            "prompt": "La fonction $f(x) = 2\\cos 3x$ est solution, sur $\\mathbb{R}$, de quelle équation ?",
            "options": [
              "$y'' + 9y = 0$",
              "$y'' - 9y = 0$",
              "$y'' + 3y = 0$",
              "$y'' + 4y = 0$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$f'(x) = -6\\sin 3x$ et $f''(x) = -18\\cos 3x = -9f(x)$, donc $f'' + 9f = 0$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Les solutions de $y'' - 4y = 0$",
          "stepTheme": "Les solutions de $y'' - 4y = 0$",
          "stepBadge": "Les solutions de $y'' - 4y = 0$",
          "paragraphText": "• L'équation $y'' - 4y = 0$ est du type $y'' - \\omega^2 y = 0$ avec $\\omega^2 = 4$, soit $\\omega = 2$.\nSes solutions sont donc $x \\mapsto ae^{-2x} + be^{2x}$, $a \\in \\mathbb{R}$, $b \\in \\mathbb{R}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p04_q4",
            "type": "true_false",
            "prompt": "Les solutions de $y'' - 36y = 0$ sont les fonctions $x \\mapsto a\\cos 6x + b\\sin 6x$, avec $a, b \\in \\mathbb{R}$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : avec un signe $-$ devant $36y$, on a des exponentielles : $x \\mapsto ae^{-6x} + be^{6x}$. Les cosinus et sinus correspondent à $y'' + 36y = 0$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Les solutions de $y'' + 4y = 0$",
          "stepTheme": "Les solutions de $y'' + 4y = 0$",
          "stepBadge": "Les solutions de $y'' + 4y = 0$",
          "paragraphText": "• L'équation $y'' + 4y = 0$ est du type $y'' + \\omega^2 y = 0$ avec $\\omega^2 = 4$, soit $\\omega = 2$.\nSes solutions sont donc $x \\mapsto a\\cos 2x + b\\sin 2x$, $a \\in \\mathbb{R}$, $b \\in \\mathbb{R}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p04_q5",
            "type": "fill_words",
            "prompt": "Les solutions sur $\\mathbb{R}$ de $y'' + 25y = 0$ sont les fonctions $x \\mapsto$ ___, avec $a, b \\in \\mathbb{R}$.",
            "options": ["$a\\cos 5x + b\\sin 5x$","$ae^{-5x} + be^{5x}$","$a\\cos 25x + b\\sin 25x$","$ax + b$"],
            "correctAnswerIndex": 0,
            "explanation": "$y'' + \\omega^2 y = 0$ avec $\\omega^2 = 25$, soit $\\omega = 5$ (et non $25$)."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Les solutions de $y'' = 4y$",
          "stepTheme": "Les solutions de $y'' = 4y$",
          "stepBadge": "Les solutions de $y'' = 4y$",
          "paragraphText": "• L'équation $y'' = 4y$ s'écrit $y'' - 4y = 0$ : c'est du type $y'' - \\omega^2 y = 0$ avec $\\omega = 2$.\nSes solutions sont donc $x \\mapsto ae^{2x} + be^{-2x}$, $a \\in \\mathbb{R}$, $b \\in \\mathbb{R}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p04_q6",
            "type": "mcq",
            "prompt": "Quelles sont les solutions sur $\\mathbb{R}$ de l'équation $4y'' = y$ ?",
            "options": [
              "$x \\mapsto ae^{\\frac{x}{2}} + be^{-\\frac{x}{2}}$ ; $a, b \\in \\mathbb{R}$",
              "$x \\mapsto ae^{2x} + be^{-2x}$ ; $a, b \\in \\mathbb{R}$",
              "$x \\mapsto ae^{\\frac{x}{4}} + be^{-\\frac{x}{4}}$ ; $a, b \\in \\mathbb{R}$",
              "$x \\mapsto a\\cos\\frac{x}{2} + b\\sin\\frac{x}{2}$ ; $a, b \\in \\mathbb{R}$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Celles-ci vérifient $y'' = 4y$. Ici, isole $y''$ : par quel nombre $y$ est-il multiplié ?",
              "On a bien $y'' = \\frac{1}{4}y$. Mais $\\omega^2 = \\frac{1}{4}$ : combien vaut $\\omega$ ?",
              "Dérive deux fois $\\cos\\frac{x}{2}$ : on obtient $-\\frac{1}{4}\\cos\\frac{x}{2}$. Le signe convient-il ?"
            ],
            "explanation": "$y'' - \\frac{1}{4}y = 0$ : $\\omega^2 = \\frac{1}{4}$, soit $\\omega = \\frac{1}{2}$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier y'' + my = 0",
          "stepTheme": "Retenir : relier y'' + my = 0",
          "stepBadge": "Retenir : relier y'' + my = 0",
          "paragraphText": "Le signe de m décide de la forme des solutions.\nAvant de continuer, vérifie que tu sais relier chaque équation à ses solutions, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p04_relier",
            "type": "match",
            "prompt": "Équations du type $y'' + my = 0$ : relie chaque équation à ses solutions ($a, b \\in \\mathbb{R}$).",
            "pairs": [
              {
                "left": "$y'' = 0$",
                "right": "$x \\mapsto ax + b$"
              },
              {
                "left": "$y'' - 4y = 0$",
                "right": "$x \\mapsto ae^{-2x} + be^{2x}$"
              },
              {
                "left": "$y'' + 4y = 0$",
                "right": "$x \\mapsto a\\cos(2x) + b\\sin(2x)$"
              },
              {
                "left": "$y'' + my = 0$ avec $m < 0$",
                "right": "On pose $m = -\\omega^2$"
              }
            ],
            "explanation": "Si $m = 0$ : fonctions affines. Si $m < 0$, on pose $m = -\\omega^2$ : solutions $ae^{-\\omega x} + be^{\\omega x}$, d'où $ae^{-2x} + be^{2x}$ pour $y'' - 4y = 0$. Si $m = \\omega^2 > 0$ : $a\\cos(\\omega x) + b\\sin(\\omega x)$, d'où $a\\cos(2x) + b\\sin(2x)$ pour $y'' + 4y = 0$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p04_q1",
          "type": "fill_words",
          "prompt": "Une solution de $y'' = 0$ a une courbe qui passe par les points $(0 ; 2)$ et $(1 ; 5)$. C'est la fonction $x \\mapsto$ ___.",
          "options": [
            "$3x + 2$",
            "$2x + 3$",
            "$3x^2 + 2$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$y'' = 0$ donne $y = ax + b$. $y(0) = b = 2$ et $y(1) = a + 2 = 5$, donc $a = 3$. ($3x^2 + 2$ a pour dérivée seconde $6$.)"
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p04_q2",
          "type": "mcq",
          "prompt": "Quelles sont les solutions sur $\\mathbb{R}$ de l'équation $y'' - 9y = 0$ ?",
          "options": [
            "$x \\mapsto ae^{-3x} + be^{3x}$ ; $a, b \\in \\mathbb{R}$",
            "$x \\mapsto a\\cos 3x + b\\sin 3x$ ; $a, b \\in \\mathbb{R}$",
            "$x \\mapsto ae^{-9x} + be^{9x}$ ; $a, b \\in \\mathbb{R}$",
            "$x \\mapsto ae^{-3x}$ ; $a \\in \\mathbb{R}$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Dérive deux fois $\\cos 3x$ : on obtient $-9\\cos 3x$. Le signe convient-il ?",
            "Dérive deux fois $e^{9x}$ : on obtient $81e^{9x}$. Quel nombre au carré donne $9$ ?",
            "Ces fonctions sont bien solutions, mais il en manque : pour le second ordre, il faut deux constantes."
          ],
          "explanation": "$y'' - \\omega^2 y = 0$ avec $\\omega^2 = 9$, soit $\\omega = 3$ : les solutions sont $ae^{-3x} + be^{3x}$."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p04_q3",
          "type": "mcq",
          "prompt": "La fonction $f(x) = 2\\cos 3x$ est solution, sur $\\mathbb{R}$, de quelle équation ?",
          "options": [
            "$y'' + 9y = 0$",
            "$y'' - 9y = 0$",
            "$y'' + 3y = 0$",
            "$y'' + 4y = 0$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$f'(x) = -6\\sin 3x$ et $f''(x) = -18\\cos 3x = -9f(x)$, donc $f'' + 9f = 0$."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p04_q4",
          "type": "true_false",
          "prompt": "Les solutions de $y'' - 36y = 0$ sont les fonctions $x \\mapsto a\\cos 6x + b\\sin 6x$, avec $a, b \\in \\mathbb{R}$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Faux : avec un signe $-$ devant $36y$, on a des exponentielles : $x \\mapsto ae^{-6x} + be^{6x}$. Les cosinus et sinus correspondent à $y'' + 36y = 0$."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p04_q5",
          "type": "fill_words",
          "prompt": "Les solutions sur $\\mathbb{R}$ de $y'' + 25y = 0$ sont les fonctions $x \\mapsto$ ___, avec $a, b \\in \\mathbb{R}$.",
          "options": ["$a\\cos 5x + b\\sin 5x$","$ae^{-5x} + be^{5x}$","$a\\cos 25x + b\\sin 25x$","$ax + b$"],
          "correctAnswerIndex": 0,
          "explanation": "$y'' + \\omega^2 y = 0$ avec $\\omega^2 = 25$, soit $\\omega = 5$ (et non $25$)."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p04_q6",
          "type": "mcq",
          "prompt": "Quelles sont les solutions sur $\\mathbb{R}$ de l'équation $4y'' = y$ ?",
          "options": [
            "$x \\mapsto ae^{\\frac{x}{2}} + be^{-\\frac{x}{2}}$ ; $a, b \\in \\mathbb{R}$",
            "$x \\mapsto ae^{2x} + be^{-2x}$ ; $a, b \\in \\mathbb{R}$",
            "$x \\mapsto ae^{\\frac{x}{4}} + be^{-\\frac{x}{4}}$ ; $a, b \\in \\mathbb{R}$",
            "$x \\mapsto a\\cos\\frac{x}{2} + b\\sin\\frac{x}{2}$ ; $a, b \\in \\mathbb{R}$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Celles-ci vérifient $y'' = 4y$. Ici, isole $y''$ : par quel nombre $y$ est-il multiplié ?",
            "On a bien $y'' = \\frac{1}{4}y$. Mais $\\omega^2 = \\frac{1}{4}$ : combien vaut $\\omega$ ?",
            "Dérive deux fois $\\cos\\frac{x}{2}$ : on obtient $-\\frac{1}{4}\\cos\\frac{x}{2}$. Le signe convient-il ?"
          ],
          "explanation": "$y'' - \\frac{1}{4}y = 0$ : $\\omega^2 = \\frac{1}{4}$, soit $\\omega = \\frac{1}{2}$."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p04_relier",
          "type": "match",
          "prompt": "Équations du type $y'' + my = 0$ : relie chaque équation à ses solutions ($a, b \\in \\mathbb{R}$).",
          "pairs": [
            {
              "left": "$y'' = 0$",
              "right": "$x \\mapsto ax + b$"
            },
            {
              "left": "$y'' - 4y = 0$",
              "right": "$x \\mapsto ae^{-2x} + be^{2x}$"
            },
            {
              "left": "$y'' + 4y = 0$",
              "right": "$x \\mapsto a\\cos(2x) + b\\sin(2x)$"
            },
            {
              "left": "$y'' + my = 0$ avec $m < 0$",
              "right": "On pose $m = -\\omega^2$"
            }
          ],
          "explanation": "Si $m = 0$ : fonctions affines. Si $m < 0$, on pose $m = -\\omega^2$ : solutions $ae^{-\\omega x} + be^{\\omega x}$, d'où $ae^{-2x} + be^{2x}$ pour $y'' - 4y = 0$. Si $m = \\omega^2 > 0$ : $a\\cos(\\omega x) + b\\sin(\\omega x)$, d'où $a\\cos(2x) + b\\sin(2x)$ pour $y'' + 4y = 0$."
        }
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l12_equations_differentielles_p05",
      "order": 5,
      "title": "Solutions vérifiant des conditions initiales (second ordre)",
      "summary": "Unicité de la solution de y''+my=0 vérifiant y(x0)=y0 et y'(x0)=z0, et détermination des constantes a et b.",
      "conceptExplanation": "Pour tout triplet $(x_0 ; y_0 ; z_0)$ de nombres réels, l'équation différentielle $y'' + my = 0$ ($m \\in \\mathbb{R}$) admet une unique solution sur $\\mathbb{R}$ telle que $y(x_0) = y_0$ et $y'(x_0) = z_0$.\nPour la déterminer, on écrit la solution générale (avec les constantes $a$ et $b$), on calcule sa dérivée, puis on utilise les deux conditions pour trouver $a$ et $b$.",
      "keyRule": "y''+my=0 : une unique solution vérifie y(x0)=y0 et y'(x0)=z0. On trouve a et b avec les deux conditions.",
      "formulas": [
        {
          "name": "Unicité de la solution",
          "formula": "\\forall (x_0, y_0, z_0), \\exists! y, \\quad y'' + my = 0, y(x_0) = y_0, y'(x_0) = z_0",
          "note": "Pour m ∈ ℝ."
        }
      ],
      "workedExample": {
        "title": "La solution de $y'' + 25y = 0$ avec $f(0) = 1$ et $f'\\left(\\frac{\\pi}{5}\\right) = -2$",
        "statement": "Résous sur $\\mathbb{R}$ l'équation $(E) : y'' + 25y = 0$, puis détermine la solution $f$ de $(E)$ qui vérifie $f(0) = 1$ et $f'\\left(\\frac{\\pi}{5}\\right) = -2$.",
        "methodSteps": [
          "On a $y'' + 25y = 0$, soit $y'' + 5^2 y = 0$ : les solutions sont $x \\mapsto a\\cos(5x) + b\\sin(5x)$.",
          "La condition $f(0) = 1$ donne $a\\cos 0 + b\\sin 0 = 1$, soit $a = 1$.",
          "On a $f'(x) = -5a\\sin(5x) + 5b\\cos(5x)$ ; la condition $f'\\left(\\frac{\\pi}{5}\\right) = -2$ donne $-5b = -2$, soit $b = \\frac{2}{5}$.",
          "Donc $f(x) = \\cos(5x) + \\frac{2}{5}\\sin(5x)$."
        ],
        "conclusion": "La solution cherchée est $f(x) = \\cos(5x) + \\frac{2}{5}\\sin(5x)$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "L'unicité de la solution vérifiant deux conditions initiales",
          "stepTheme": "L'unicité de la solution vérifiant deux conditions initiales",
          "stepBadge": "L'unicité de la solution vérifiant deux conditions initiales",
          "paragraphText": "• Pour tout triplet $(x_0 ; y_0 ; z_0)$ de nombres réels, l'équation $y'' + my = 0$ admet une unique solution sur $\\mathbb{R}$ telle que $y(x_0) = y_0$ et $y'(x_0) = z_0$.\nDeux conditions sont nécessaires : la valeur de la fonction et celle de sa dérivée au point $x_0$.\nElles fixent les deux constantes $a$ et $b$ de la solution générale.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p05_q1",
            "type": "fill_words",
            "prompt": "Pour l'équation $y'' + 9y = 0$, si on impose seulement la condition $y(0) = 2$, il y a ___.",
            "options": [
              "une infinité de solutions",
              "une seule solution",
              "aucune solution"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$y = a\\cos 3x + b\\sin 3x$ et $y(0) = a = 2$, mais $b$ reste libre. Il faut une deuxième condition, sur $y'$, pour n'avoir qu'une solution."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "La solution de $y'' + 25y = 0$ avec $f(0) = 1$ et $f'\\left(\\frac{\\pi}{5}\\right) = -2$",
          "stepTheme": "La solution de $y'' + 25y = 0$ avec $f(0) = 1$ et $f'\\left(\\frac{\\pi}{5}\\right) = -2$",
          "stepBadge": "La solution de $y'' + 25y = 0$ avec $f(0) = 1$ et $f'\\left(\\frac{\\pi}{5}\\right) = -2$",
          "paragraphText": "• Les solutions de $y'' + 25y = 0$ sont $x \\mapsto a\\cos(5x) + b\\sin(5x)$.\nLa condition $f(0) = 1$ donne $a = 1$.\nAvec $f'(x) = -5a\\sin(5x) + 5b\\cos(5x)$, la condition $f'\\left(\\frac{\\pi}{5}\\right) = -2$ donne $-5b = -2$, soit $b = \\frac{2}{5}$.\nDonc $f(x) = \\cos(5x) + \\frac{2}{5}\\sin(5x)$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p05_q2",
            "type": "true_false",
            "prompt": "La solution de $y'' + 4y = 0$ qui vérifie $f(0) = 3$ et $f'(0) = 2$ est $f(x) = 3\\cos 2x + 2\\sin 2x$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : pour cette fonction, $f'(0) = 4$. Avec $f(x) = 3\\cos 2x + b\\sin 2x$, $f'(0) = 2b = 2$ donne $b = 1$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "La solution de $y'' = 4y$ avec $y(0) = 0$ et $y'(0) = 1$",
          "stepTheme": "La solution de $y'' = 4y$ avec $y(0) = 0$ et $y'(0) = 1$",
          "stepBadge": "La solution de $y'' = 4y$ avec $y(0) = 0$ et $y'(0) = 1$",
          "paragraphText": "• Les solutions de $y'' = 4y$ sont $x \\mapsto ae^{2x} + be^{-2x}$, de dérivée $x \\mapsto 2ae^{2x} - 2be^{-2x}$.\nLa condition $y(0) = 0$ donne $a + b = 0$ ; la condition $y'(0) = 1$ donne $2a - 2b = 1$.\nOn obtient $a = \\frac{1}{4}$ et $b = -\\frac{1}{4}$ : la solution est $x \\mapsto \\frac{1}{4}e^{2x} - \\frac{1}{4}e^{-2x}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p05_q3",
            "type": "mcq",
            "prompt": "Quelle est la solution de $y'' = 9y$ qui vérifie $y(0) = 2$ et $y'(0) = 0$ ?",
            "options": ["$x \\mapsto e^{3x} + e^{-3x}$","$x \\mapsto e^{3x} - e^{-3x}$","$x \\mapsto 2e^{3x}$","$x \\mapsto 2\\cos 3x$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Calcule la valeur en $0$ : $1 - 1$. Est-ce bien $2$ ?",
              "La valeur en $0$ est bonne. Mais la dérivée est $6e^{3x}$ : vaut-elle $0$ en $0$ ?",
              "Dérive deux fois $2\\cos 3x$ : on obtient $-9y$, et non $9y$."
            ],
            "explanation": "Solutions $ae^{3x} + be^{-3x}$, de dérivée $3ae^{3x} - 3be^{-3x}$. $y(0) = 2$ donne $a + b = 2$ et $y'(0) = 0$ donne $3a - 3b = 0$ : $a = b = 1$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "La solution de $y'' = 0$ avec $y(1) = 0$ et $y'(1) = 1$",
          "stepTheme": "La solution de $y'' = 0$ avec $y(1) = 0$ et $y'(1) = 1$",
          "stepBadge": "La solution de $y'' = 0$ avec $y(1) = 0$ et $y'(1) = 1$",
          "paragraphText": "• Les solutions de $y'' = 0$ sont $x \\mapsto ax + b$, de dérivée $x \\mapsto a$.\nLa condition $y'(1) = 1$ donne $a = 1$ ; la condition $y(1) = 0$ donne $1 + b = 0$, soit $b = -1$.\nDonc la solution est $x \\mapsto x - 1$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p05_q4",
            "type": "fill_words",
            "prompt": "La solution de $y'' = 0$ qui vérifie $y(2) = 1$ et $y'(2) = 3$ est $x \\mapsto$ ___.",
            "options": [
              "$3x - 5$",
              "$3x + 1$",
              "$3x - 1$",
              "$x + 3$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$y = ax + b$ avec $y' = a = 3$, puis $y(2) = 6 + b = 1$, donc $b = -5$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "La solution de $y'' - y = 0$ avec $y(0) = 0$ et $y'(0) = 1$",
          "stepTheme": "La solution de $y'' - y = 0$ avec $y(0) = 0$ et $y'(0) = 1$",
          "stepBadge": "La solution de $y'' - y = 0$ avec $y(0) = 0$ et $y'(0) = 1$",
          "paragraphText": "• Les solutions de $y'' - y = 0$ sont $x \\mapsto ae^{x} + be^{-x}$, de dérivée $x \\mapsto ae^{x} - be^{-x}$.\nLa condition $y(0) = 0$ donne $a + b = 0$ ; la condition $y'(0) = 1$ donne $a - b = 1$.\nOn obtient $a = \\frac{1}{2}$ et $b = -\\frac{1}{2}$ : la solution est $x \\mapsto \\frac{1}{2}e^{x} - \\frac{1}{2}e^{-x}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p05_q5",
            "type": "mcq",
            "prompt": "Quelle est la solution de $y'' - y = 0$ qui vérifie $y(0) = 3$ et $y'(0) = 1$ ?",
            "options": ["$x \\mapsto 2e^{x} + e^{-x}$","$x \\mapsto e^{x} + 2e^{-x}$","$x \\mapsto 3e^{x} + e^{-x}$","$x \\mapsto 2e^{x} - e^{-x}$"],
            "correctAnswerIndex": 0,
            "explanation": "Solutions $ae^x + be^{-x}$, de dérivée $ae^x - be^{-x}$ : $a + b = 3$ et $a - b = 1$, donc $a = 2$ et $b = 1$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "La solution de $y'' = -9y$ avec $y\\left(\\frac{\\pi}{9}\\right) = 0$ et $y'\\left(\\frac{\\pi}{9}\\right) = 1$",
          "stepTheme": "La solution de $y'' = -9y$ avec $y\\left(\\frac{\\pi}{9}\\right) = 0$ et $y'\\left(\\frac{\\pi}{9}\\right) = 1$",
          "stepBadge": "La solution de $y'' = -9y$ avec $y\\left(\\frac{\\pi}{9}\\right) = 0$ et $y'\\left(\\frac{\\pi}{9}\\right) = 1$",
          "paragraphText": "• Les solutions de $y'' = -9y$ sont $x \\mapsto a\\cos 3x + b\\sin 3x$, de dérivée $x \\mapsto -3a\\sin 3x + 3b\\cos 3x$.\nLa condition $y\\left(\\frac{\\pi}{9}\\right) = 0$ donne $\\frac{a}{2} + \\frac{b\\sqrt{3}}{2} = 0$ ; la condition $y'\\left(\\frac{\\pi}{9}\\right) = 1$ donne $-\\frac{3a\\sqrt{3}}{2} + \\frac{3b}{2} = 1$.\nOn obtient $a = -\\frac{\\sqrt{3}}{6}$ et $b = \\frac{1}{6}$ : la solution est $x \\mapsto -\\frac{\\sqrt{3}}{6}\\cos 3x + \\frac{1}{6}\\sin 3x$.",
          "konanTip": "Lis bien les coefficients : la solution s'écrit −(√3/6)cos 3x + (1/6)sin 3x. Le coefficient de cos 3x est −√3/6 (et non −3√6) ; vérifie-le en remplaçant x par π/9.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p05_q6",
            "type": "mcq",
            "prompt": "Quelle est la solution de $y'' = -4y$ qui vérifie $y(0) = 1$ et $y'(0) = 6$ ?",
            "options": ["$x \\mapsto \\cos 2x + 3\\sin 2x$","$x \\mapsto \\cos 2x + 6\\sin 2x$","$x \\mapsto 3\\cos 2x + \\sin 2x$","$x \\mapsto e^{2x} + 3e^{-2x}$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Dérive $b\\sin 2x$ : on obtient $2b\\cos 2x$. Alors $y'(0)$ vaut-il $b$ ou $2b$ ?",
              "Calcule la valeur en $0$ : on trouve $3$. Quelle condition concerne $a$ ?",
              "Les exponentielles vérifient $y'' = 4y$. Ici, il y a un signe $-$."
            ],
            "explanation": "Solutions $a\\cos 2x + b\\sin 2x$, de dérivée $-2a\\sin 2x + 2b\\cos 2x$ : $y(0) = a = 1$ et $y'(0) = 2b = 6$, donc $b = 3$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les conditions du second ordre",
          "stepTheme": "Retenir : relier les conditions du second ordre",
          "stepBadge": "Retenir : relier les conditions du second ordre",
          "paragraphText": "Au second ordre, il faut deux conditions pour fixer a et b.\nAvant de continuer, vérifie que tu sais relier chaque problème à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p05_relier",
            "type": "match",
            "prompt": "Équations du second ordre avec conditions initiales : relie chaque problème à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$y'' = 0$, $y(1) = 0$, $y'(1) = 1$",
                "right": "$x \\mapsto x - 1$"
              },
              {
                "left": "$y'' = 4y$, $y(0) = 0$, $y'(0) = 1$",
                "right": "$x \\mapsto \\frac{1}{4}(e^{2x} - e^{-2x})$"
              },
              {
                "left": "$y'' + 25y = 0$ avec $f(0) = 1$",
                "right": "$a = 1$ dans $a\\cos(5x) + b\\sin(5x)$"
              },
              {
                "left": "Conditions sur $y(x_0)$ et $y'(x_0)$",
                "right": "Fixent $a$ et $b$ : solution unique"
              }
            ],
            "explanation": "On dérive la forme générale, puis on traduit les deux conditions. $y'' = 0$ : $a = 1$, puis $1 + b = 0$, d'où $x - 1$. $y'' = 4y$ : $a + b = 0$ et $2a - 2b = 1$, d'où $a = \\frac{1}{4}$, $b = -\\frac{1}{4}$. Pour $y'' + 25y = 0$, $f(0) = a = 1$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p05_q1",
          "type": "fill_words",
          "prompt": "Pour l'équation $y'' + 9y = 0$, si on impose seulement la condition $y(0) = 2$, il y a ___.",
          "options": [
            "une infinité de solutions",
            "une seule solution",
            "aucune solution"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$y = a\\cos 3x + b\\sin 3x$ et $y(0) = a = 2$, mais $b$ reste libre. Il faut une deuxième condition, sur $y'$, pour n'avoir qu'une solution."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p05_q2",
          "type": "true_false",
          "prompt": "La solution de $y'' + 4y = 0$ qui vérifie $f(0) = 3$ et $f'(0) = 2$ est $f(x) = 3\\cos 2x + 2\\sin 2x$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Faux : pour cette fonction, $f'(0) = 4$. Avec $f(x) = 3\\cos 2x + b\\sin 2x$, $f'(0) = 2b = 2$ donne $b = 1$."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p05_q3",
          "type": "mcq",
          "prompt": "Quelle est la solution de $y'' = 9y$ qui vérifie $y(0) = 2$ et $y'(0) = 0$ ?",
          "options": ["$x \\mapsto e^{3x} + e^{-3x}$","$x \\mapsto e^{3x} - e^{-3x}$","$x \\mapsto 2e^{3x}$","$x \\mapsto 2\\cos 3x$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Calcule la valeur en $0$ : $1 - 1$. Est-ce bien $2$ ?",
            "La valeur en $0$ est bonne. Mais la dérivée est $6e^{3x}$ : vaut-elle $0$ en $0$ ?",
            "Dérive deux fois $2\\cos 3x$ : on obtient $-9y$, et non $9y$."
          ],
          "explanation": "Solutions $ae^{3x} + be^{-3x}$, de dérivée $3ae^{3x} - 3be^{-3x}$. $y(0) = 2$ donne $a + b = 2$ et $y'(0) = 0$ donne $3a - 3b = 0$ : $a = b = 1$."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p05_q4",
          "type": "fill_words",
          "prompt": "La solution de $y'' = 0$ qui vérifie $y(2) = 1$ et $y'(2) = 3$ est $x \\mapsto$ ___.",
          "options": [
            "$3x - 5$",
            "$3x + 1$",
            "$3x - 1$",
            "$x + 3$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$y = ax + b$ avec $y' = a = 3$, puis $y(2) = 6 + b = 1$, donc $b = -5$."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p05_q5",
          "type": "mcq",
          "prompt": "Quelle est la solution de $y'' - y = 0$ qui vérifie $y(0) = 3$ et $y'(0) = 1$ ?",
          "options": ["$x \\mapsto 2e^{x} + e^{-x}$","$x \\mapsto e^{x} + 2e^{-x}$","$x \\mapsto 3e^{x} + e^{-x}$","$x \\mapsto 2e^{x} - e^{-x}$"],
          "correctAnswerIndex": 0,
          "explanation": "Solutions $ae^x + be^{-x}$, de dérivée $ae^x - be^{-x}$ : $a + b = 3$ et $a - b = 1$, donc $a = 2$ et $b = 1$."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p05_q6",
          "type": "mcq",
          "prompt": "Quelle est la solution de $y'' = -4y$ qui vérifie $y(0) = 1$ et $y'(0) = 6$ ?",
          "options": ["$x \\mapsto \\cos 2x + 3\\sin 2x$","$x \\mapsto \\cos 2x + 6\\sin 2x$","$x \\mapsto 3\\cos 2x + \\sin 2x$","$x \\mapsto e^{2x} + 3e^{-2x}$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Dérive $b\\sin 2x$ : on obtient $2b\\cos 2x$. Alors $y'(0)$ vaut-il $b$ ou $2b$ ?",
            "Calcule la valeur en $0$ : on trouve $3$. Quelle condition concerne $a$ ?",
            "Les exponentielles vérifient $y'' = 4y$. Ici, il y a un signe $-$."
          ],
          "explanation": "Solutions $a\\cos 2x + b\\sin 2x$, de dérivée $-2a\\sin 2x + 2b\\cos 2x$ : $y(0) = a = 1$ et $y'(0) = 2b = 6$, donc $b = 3$."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p05_relier",
          "type": "match",
          "prompt": "Équations du second ordre avec conditions initiales : relie chaque problème à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$y'' = 0$, $y(1) = 0$, $y'(1) = 1$",
              "right": "$x \\mapsto x - 1$"
            },
            {
              "left": "$y'' = 4y$, $y(0) = 0$, $y'(0) = 1$",
              "right": "$x \\mapsto \\frac{1}{4}(e^{2x} - e^{-2x})$"
            },
            {
              "left": "$y'' + 25y = 0$ avec $f(0) = 1$",
              "right": "$a = 1$ dans $a\\cos(5x) + b\\sin(5x)$"
            },
            {
              "left": "Conditions sur $y(x_0)$ et $y'(x_0)$",
              "right": "Fixent $a$ et $b$ : solution unique"
            }
          ],
          "explanation": "On dérive la forme générale, puis on traduit les deux conditions. $y'' = 0$ : $a = 1$, puis $1 + b = 0$, d'où $x - 1$. $y'' = 4y$ : $a + b = 0$ et $2a - 2b = 1$, d'où $a = \\frac{1}{4}$, $b = -\\frac{1}{4}$. Pour $y'' + 25y = 0$, $f(0) = a = 1$."
        }
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l12_equations_differentielles_p06",
      "order": 6,
      "title": "Équations avec second membre et croissance d'une population",
      "summary": "Méthode de la solution particulière pour les équations y'+ay=b(x), et modélisation de la croissance d'une population par y'=ay.",
      "conceptExplanation": "Pour résoudre une équation du type $y' + ay = b(x)$ avec un second membre non constant, on cherche d'abord une solution particulière $g$, puis on ajoute la solution générale de l'équation homogène $y' + ay = 0$.\nExemple : pour $(E) : y' + 2y = e^{-2x}$, la fonction $g(x) = (x + 1)e^{-2x}$ est une solution particulière ; les solutions de $(E)$ sont donc $x \\mapsto (k + x + 1)e^{-2x}$, $k \\in \\mathbb{R}$.\nAutre exemple : pour $(E) : y' + 3y = 2e^{-x}$, la fonction $h(x) = e^{-x}$ est une solution particulière (avec $m = 1$) ; les solutions sont $x \\mapsto e^{-x} + ke^{-3x}$.\nApplication : si la vitesse d'accroissement d'une population est proportionnelle au nombre d'habitants, on a $f'(t) = af(t)$ ; avec $f(0) = 4{,}75$ millions en 1990 et $f(5) = 5{,}5$ millions en 1995, on obtient $f(t) = 4{,}75e^{at}$ avec $a = \\frac{\\ln(22/19)}{5}$.\nAutre application : le refroidissement d'un corps, $\\theta(t) = 40e^{\\frac{1}{5}\\ln\\frac{3}{4}t} + 30$, donne $\\theta(20) \\approx 42{,}66$ °C.",
      "keyRule": "Second membre : solution particulière + solution homogène. Croissance proportionnelle : f(t) = f(0)·e^(at).",
      "formulas": [
        {
          "name": "Solutions avec second membre",
          "formula": "y = g + y_h",
          "note": "g solution particulière, y_h solution de l'équation homogène."
        },
        {
          "name": "Croissance proportionnelle",
          "formula": "f'(t) = af(t) \\Rightarrow f(t) = f(0)e^{at}",
          "note": "Modèle de croissance d'une population."
        }
      ],
      "workedExample": {
        "title": "La croissance de la population d'un pays",
        "statement": "La population d'un pays était de $4{,}75$ millions d'habitants en 1990 et de $5{,}5$ millions en 1995. En supposant que la vitesse d'accroissement est proportionnelle au nombre d'habitants, donne l'expression de la population $f(t)$ en fonction de $t$ (t = 0 en 1990).",
        "methodSteps": [
          "L'hypothèse se traduit par $f'(t) = af(t)$ avec $a \\neq 0$ : les solutions sont $t \\mapsto ke^{at}$.",
          "Comme $f(0) = 4{,}75$, on a $k = 4{,}75$, donc $f(t) = 4{,}75e^{at}$.",
          "Comme $f(5) = 5{,}5$, on a $4{,}75e^{5a} = 5{,}5$, soit $a = \\frac{\\ln(5{,}5/4{,}75)}{5} = \\frac{\\ln(22/19)}{5}$.",
          "Donc $f(t) = 4{,}75e^{\\frac{\\ln(22/19)}{5}t}$."
        ],
        "conclusion": "La population est modélisée par $f(t) = 4{,}75e^{\\frac{\\ln(22/19)}{5}t}$ millions d'habitants."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "exemple",
          "stepTitle": "Vérifier qu'une fonction est solution : $g(x) = (x + 1)e^{-2x}$",
          "stepTheme": "Vérifier qu'une fonction est solution : $g(x) = (x + 1)e^{-2x}$",
          "stepBadge": "Vérifier qu'une fonction est solution : $g(x) = (x + 1)e^{-2x}$",
          "paragraphText": "• On considère $(E) : y' + 2y = e^{-2x}$ et $g(x) = (x + 1)e^{-2x}$.\nOn a $g'(x) = e^{-2x} - 2(x + 1)e^{-2x} = (-2x - 1)e^{-2x}$.\nDonc $g'(x) + 2g(x) = (-2x - 1)e^{-2x} + 2(x + 1)e^{-2x} = e^{-2x}$ : $g$ est bien une solution de $(E)$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p06_q1",
            "type": "fill_words",
            "prompt": "Pour $g(x) = (2x + 1)e^{-x}$, l'expression $g'(x) + g(x)$ vaut ___.",
            "options": ["$2e^{-x}$","$0$","$e^{-x}$","$(2x + 1)e^{-x}$"],
            "correctAnswerIndex": 0,
            "explanation": "$g'(x) = 2e^{-x} - (2x + 1)e^{-x}$ ; en ajoutant $g(x) = (2x + 1)e^{-x}$, il reste $2e^{-x}$ : $g$ est solution de $y' + y = 2e^{-x}$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "methode",
          "stepTitle": "Les solutions de $y' + 2y = e^{-2x}$",
          "stepTheme": "Les solutions de $y' + 2y = e^{-2x}$",
          "stepBadge": "Les solutions de $y' + 2y = e^{-2x}$",
          "paragraphText": "• On sait que $g(x) = (x + 1)e^{-2x}$ est une solution particulière de $(E) : y' + 2y = e^{-2x}$.\nUne fonction $h + g$ est solution de $(E)$ si et seulement si $h$ est solution de l'équation homogène $(E') : y' + 2y = 0$.\nLes solutions de $(E')$ sont $x \\mapsto ke^{-2x}$ : les solutions de $(E)$ sont donc $x \\mapsto ke^{-2x} + (x + 1)e^{-2x} = (k + x + 1)e^{-2x}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p06_q2",
            "type": "mcq",
            "prompt": "On sait que $g(x) = 2xe^{-x}$ est une solution de $y' + y = 2e^{-x}$. Quelles sont toutes les solutions de cette équation sur $\\mathbb{R}$ ?",
            "options": [
              "$x \\mapsto 2xe^{-x} + ke^{-x}$ ; $k \\in \\mathbb{R}$",
              "$x \\mapsto 2xe^{-x} + k$ ; $k \\in \\mathbb{R}$",
              "$x \\mapsto 2xe^{-x} + ke^x$ ; $k \\in \\mathbb{R}$",
              "$x \\mapsto 2kxe^{-x}$ ; $k \\in \\mathbb{R}$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "On n'ajoute pas une constante, mais une solution de $y' + y = 0$. Une constante non nulle en est-elle une ?",
              "Vérifie que $ke^x$ est solution de $y' + y = 0$ : sa dérivée est $ke^x$, et la somme ?",
              "Pour $k = 0$, on obtient la fonction nulle : est-elle solution de $y' + y = 2e^{-x}$ ?"
            ],
            "explanation": "On ajoute à $g$ toutes les solutions de $y' + y = 0$, qui sont $x \\mapsto ke^{-x}$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "La solution de $y' + 2y = e^{-2x}$ avec $f(0) = -2$",
          "stepTheme": "La solution de $y' + 2y = e^{-2x}$ avec $f(0) = -2$",
          "stepBadge": "La solution de $y' + 2y = e^{-2x}$ avec $f(0) = -2$",
          "paragraphText": "• Les solutions de $(E) : y' + 2y = e^{-2x}$ sont $f(x) = (k + x + 1)e^{-2x}$, $k \\in \\mathbb{R}$.\nLa condition $f(0) = -2$ donne $(k + 1)e^0 = -2$, soit $k + 1 = -2$ et $k = -3$.\nDonc $f(x) = (x - 2)e^{-2x}$.",
          "konanTip": "Ne confonds pas avec la condition f(0) = 1, qui donnerait k = 0 : ici f(0) = −2 impose k + 1 = −2, donc k = −3.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p06_q3",
            "type": "true_false",
            "prompt": "Les solutions de $y' + y = 2e^{-x}$ sont les fonctions $x \\mapsto (2x + k)e^{-x}$, $k \\in \\mathbb{R}$. Celle qui vérifie $f(0) = 3$ est $f(x) = (2x + 3)e^{-x}$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : $f(0) = (0 + k)e^0 = k$, donc $k = 3$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Trouver $m$ pour que $h(x) = me^{-x}$ soit solution de $y' + 3y = 2e^{-x}$",
          "stepTheme": "Trouver $m$ pour que $h(x) = me^{-x}$ soit solution de $y' + 3y = 2e^{-x}$",
          "stepBadge": "Trouver $m$ pour que $h(x) = me^{-x}$ soit solution de $y' + 3y = 2e^{-x}$",
          "paragraphText": "• Soit $h(x) = me^{-x}$ : on a $h'(x) = -me^{-x}$.\n$h$ est solution de $y' + 3y = 2e^{-x}$ si et seulement si $h'(x) + 3h(x) = 2e^{-x}$, soit $-me^{-x} + 3me^{-x} = 2e^{-x}$.\nDonc $2m = 2$, soit $m = 1$ : la fonction $h(x) = e^{-x}$ est solution de $(E)$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p06_q4",
            "type": "fill_words",
            "prompt": "Pour que $h(x) = me^{-x}$ soit solution de $y' + 5y = 12e^{-x}$, il faut $m$ = ___.",
            "options": [
              "$3$",
              "$12$",
              "$2$",
              "$\\frac{12}{5}$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$h' + 5h = -me^{-x} + 5me^{-x} = 4me^{-x}$, et $4m = 12$ donne $m = 3$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Les solutions de $y' + 3y = 2e^{-x}$",
          "stepTheme": "Les solutions de $y' + 3y = 2e^{-x}$",
          "stepBadge": "Les solutions de $y' + 3y = 2e^{-x}$",
          "paragraphText": "• La fonction $h(x) = e^{-x}$ est une solution particulière de $(E) : y' + 3y = 2e^{-x}$.\nLes solutions de l'équation homogène $(E') : y' + 3y = 0$ sont $x \\mapsto ke^{-3x}$.\nLes solutions de $(E)$ sont donc les fonctions $x \\mapsto e^{-x} + ke^{-3x}$, $k \\in \\mathbb{R}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p06_q5",
            "type": "mcq",
            "prompt": "On sait que $h(x) = e^{2x}$ est une solution de $y' - y = e^{2x}$. Quelles sont toutes les solutions de cette équation sur $\\mathbb{R}$ ?",
            "options": [
              "$x \\mapsto e^{2x} + ke^x$ ; $k \\in \\mathbb{R}$",
              "$x \\mapsto e^{2x} + ke^{-x}$ ; $k \\in \\mathbb{R}$",
              "$x \\mapsto ke^{2x} + e^x$ ; $k \\in \\mathbb{R}$",
              "$x \\mapsto e^{2x} + k$ ; $k \\in \\mathbb{R}$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "On ajoute à $h$ les solutions de $y' - y = 0$, qui sont $x \\mapsto ke^x$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "La croissance de la population : $f(t) = 4{,}75e^{at}$",
          "stepTheme": "La croissance de la population : $f(t) = 4{,}75e^{at}$",
          "stepBadge": "La croissance de la population : $f(t) = 4{,}75e^{at}$",
          "paragraphText": "• La vitesse d'accroissement de la population est proportionnelle au nombre d'habitants : $f'(t) = af(t)$ avec $a \\neq 0$.\nLes solutions sont $t \\mapsto ke^{at}$ ; avec $f(0) = 4{,}75$ (en 1990), on a $k = 4{,}75$, donc $f(t) = 4{,}75e^{at}$.\nAvec $f(5) = 5{,}5$ (en 1995), on a $4{,}75e^{5a} = 5{,}5$, soit $a = \\frac{\\ln(5{,}5/4{,}75)}{5} = \\frac{\\ln(22/19)}{5}$.",
          "konanTip": "Le PDF donne t ≈ 48 et l'année 2038 pour atteindre 20 millions d'habitants, mais le calcul exact donne t = 5·ln(80/19)/ln(22/19) ≈ 49, soit l'année 2039.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p06_q6",
            "type": "mcq",
            "prompt": "Une culture compte $200$ bactéries à $t = 0$ et $600$ à $t = 2$ heures. Sa vitesse d'accroissement est proportionnelle au nombre de bactéries. Quelle est l'expression de $f(t)$ ?",
            "options": [
              "$f(t) = 200e^{\\frac{\\ln 3}{2}t}$",
              "$f(t) = 200e^{3t}$",
              "$f(t) = 600e^{\\frac{\\ln 3}{2}t}$",
              "$f(t) = 200e^{(\\ln 3)t}$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Vérifie en $t = 2$ : on trouve $200e^6$. Écris plutôt $200e^{2a} = 600$ et prends le logarithme.",
              "Vérifie en $t = 0$ : cette fonction vaut $600$. Combien y avait-il de bactéries au départ ?",
              "Vérifie en $t = 2$ : on trouve $200 \\times 3^2$. Il manque une division."
            ],
            "explanation": "$f(t) = 200e^{at}$ et $200e^{2a} = 600$ donne $e^{2a} = 3$, soit $a = \\frac{\\ln 3}{2}$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier second membre et croissance",
          "stepTheme": "Retenir : relier second membre et croissance",
          "stepBadge": "Retenir : relier second membre et croissance",
          "paragraphText": "Solution générale = solution particulière + solution de l'équation homogène.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l12_equations_differentielles_p06_relier",
            "type": "match",
            "prompt": "Équations avec second membre et croissance d'une population : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Solutions de $y' + 2y = e^{-2x}$",
                "right": "$x \\mapsto (k + x + 1)e^{-2x}$"
              },
              {
                "left": "Celle qui vérifie $f(0) = -2$",
                "right": "$x \\mapsto (x - 2)e^{-2x}$"
              },
              {
                "left": "$me^{-x}$ solution de $y' + 3y = 2e^{-x}$",
                "right": "$m = 1$"
              },
              {
                "left": "$f'(t) = af(t)$",
                "right": "$f(t) = f(0)e^{at}$"
              }
            ],
            "explanation": "$g(x) = (x + 1)e^{-2x}$ est une solution particulière ; on lui ajoute $ke^{-2x}$. $f(0) = k + 1 = -2$ donne $k = -3$, donc $(x - 2)e^{-2x}$. $-me^{-x} + 3me^{-x} = 2me^{-x} = 2e^{-x}$ donne $m = 1$. Une croissance proportionnelle donne $f(t) = f(0)e^{at}$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p06_q1",
          "type": "fill_words",
          "prompt": "Pour $g(x) = (2x + 1)e^{-x}$, l'expression $g'(x) + g(x)$ vaut ___.",
          "options": ["$2e^{-x}$","$0$","$e^{-x}$","$(2x + 1)e^{-x}$"],
          "correctAnswerIndex": 0,
          "explanation": "$g'(x) = 2e^{-x} - (2x + 1)e^{-x}$ ; en ajoutant $g(x) = (2x + 1)e^{-x}$, il reste $2e^{-x}$ : $g$ est solution de $y' + y = 2e^{-x}$."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p06_q2",
          "type": "mcq",
          "prompt": "On sait que $g(x) = 2xe^{-x}$ est une solution de $y' + y = 2e^{-x}$. Quelles sont toutes les solutions de cette équation sur $\\mathbb{R}$ ?",
          "options": [
            "$x \\mapsto 2xe^{-x} + ke^{-x}$ ; $k \\in \\mathbb{R}$",
            "$x \\mapsto 2xe^{-x} + k$ ; $k \\in \\mathbb{R}$",
            "$x \\mapsto 2xe^{-x} + ke^x$ ; $k \\in \\mathbb{R}$",
            "$x \\mapsto 2kxe^{-x}$ ; $k \\in \\mathbb{R}$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "On n'ajoute pas une constante, mais une solution de $y' + y = 0$. Une constante non nulle en est-elle une ?",
            "Vérifie que $ke^x$ est solution de $y' + y = 0$ : sa dérivée est $ke^x$, et la somme ?",
            "Pour $k = 0$, on obtient la fonction nulle : est-elle solution de $y' + y = 2e^{-x}$ ?"
          ],
          "explanation": "On ajoute à $g$ toutes les solutions de $y' + y = 0$, qui sont $x \\mapsto ke^{-x}$."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p06_q3",
          "type": "true_false",
          "prompt": "Les solutions de $y' + y = 2e^{-x}$ sont les fonctions $x \\mapsto (2x + k)e^{-x}$, $k \\in \\mathbb{R}$. Celle qui vérifie $f(0) = 3$ est $f(x) = (2x + 3)e^{-x}$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : $f(0) = (0 + k)e^0 = k$, donc $k = 3$."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p06_q4",
          "type": "fill_words",
          "prompt": "Pour que $h(x) = me^{-x}$ soit solution de $y' + 5y = 12e^{-x}$, il faut $m$ = ___.",
          "options": [
            "$3$",
            "$12$",
            "$2$",
            "$\\frac{12}{5}$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$h' + 5h = -me^{-x} + 5me^{-x} = 4me^{-x}$, et $4m = 12$ donne $m = 3$."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p06_q5",
          "type": "mcq",
          "prompt": "On sait que $h(x) = e^{2x}$ est une solution de $y' - y = e^{2x}$. Quelles sont toutes les solutions de cette équation sur $\\mathbb{R}$ ?",
          "options": [
            "$x \\mapsto e^{2x} + ke^x$ ; $k \\in \\mathbb{R}$",
            "$x \\mapsto e^{2x} + ke^{-x}$ ; $k \\in \\mathbb{R}$",
            "$x \\mapsto ke^{2x} + e^x$ ; $k \\in \\mathbb{R}$",
            "$x \\mapsto e^{2x} + k$ ; $k \\in \\mathbb{R}$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "On ajoute à $h$ les solutions de $y' - y = 0$, qui sont $x \\mapsto ke^x$."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p06_q6",
          "type": "mcq",
          "prompt": "Une culture compte $200$ bactéries à $t = 0$ et $600$ à $t = 2$ heures. Sa vitesse d'accroissement est proportionnelle au nombre de bactéries. Quelle est l'expression de $f(t)$ ?",
          "options": [
            "$f(t) = 200e^{\\frac{\\ln 3}{2}t}$",
            "$f(t) = 200e^{3t}$",
            "$f(t) = 600e^{\\frac{\\ln 3}{2}t}$",
            "$f(t) = 200e^{(\\ln 3)t}$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Vérifie en $t = 2$ : on trouve $200e^6$. Écris plutôt $200e^{2a} = 600$ et prends le logarithme.",
            "Vérifie en $t = 0$ : cette fonction vaut $600$. Combien y avait-il de bactéries au départ ?",
            "Vérifie en $t = 2$ : on trouve $200 \\times 3^2$. Il manque une division."
          ],
          "explanation": "$f(t) = 200e^{at}$ et $200e^{2a} = 600$ donne $e^{2a} = 3$, soit $a = \\frac{\\ln 3}{2}$."
        },
        {
          "id": "terminale_c_maths_numerique_l12_equations_differentielles_p06_relier",
          "type": "match",
          "prompt": "Équations avec second membre et croissance d'une population : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Solutions de $y' + 2y = e^{-2x}$",
              "right": "$x \\mapsto (k + x + 1)e^{-2x}$"
            },
            {
              "left": "Celle qui vérifie $f(0) = -2$",
              "right": "$x \\mapsto (x - 2)e^{-2x}$"
            },
            {
              "left": "$me^{-x}$ solution de $y' + 3y = 2e^{-x}$",
              "right": "$m = 1$"
            },
            {
              "left": "$f'(t) = af(t)$",
              "right": "$f(t) = f(0)e^{at}$"
            }
          ],
          "explanation": "$g(x) = (x + 1)e^{-2x}$ est une solution particulière ; on lui ajoute $ke^{-2x}$. $f(0) = k + 1 = -2$ donne $k = -3$, donc $(x - 2)e^{-2x}$. $-me^{-x} + 3me^{-x} = 2me^{-x} = 2e^{-x}$ donne $m = 1$. Une croissance proportionnelle donne $f(t) = f(0)e^{at}$."
        }
      ]
    }
  ]
};
