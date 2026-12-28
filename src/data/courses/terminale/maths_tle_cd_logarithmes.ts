import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Leçon 05 : Fonction logarithme népérien » (format v2 : mini-leçons de 5 à 8 étapes).
// Source : https://lyc.ecole-ci.org/course/view.php?id=2848
export const MATHS_TLE_CD_L05_LOGARITHMES: CurriculumChapter = {
  "id": "terminale_c_maths_numerique_l05_logarithmes",
  "subjectId": "maths",
  "gradeLevel": "terminale_c",
  "alsoForGrades": [
    "terminale_d"
  ],
  "order": 5,
  "title": "Leçon 5 : Fonction logarithme népérien",
  "summary": "Définition du logarithme népérien, propriétés algébriques, résolution d'équations et d'inéquations, limites et étude de ln, fonctions ln u et primitives en u'/u, logarithme de base a et applications.",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=2848",
  "points": [
    {
      "id": "terminale_c_maths_numerique_l05_logarithmes_p01",
      "order": 1,
      "title": "Définition de la fonction logarithme népérien",
      "summary": "ln est la primitive de 1/x qui s'annule en 1 ; elle est définie et strictement croissante sur ]0 ; +∞[.",
      "conceptExplanation": "La fonction logarithme népérien, notée $\\ln$, est la primitive de la fonction $x \\mapsto \\frac{1}{x}$ définie sur $]0 ; +\\infty[$ et qui s'annule en $1$.\nConséquences :\n- $\\ln 1 = 0$.\n- L'ensemble de définition de la fonction $\\ln$ est $]0 ; +\\infty[$.\n- La fonction logarithme népérien est dérivable sur $]0 ; +\\infty[$ et pour tout $x > 0$, $\\ln'(x) = \\frac{1}{x}$.\n- Pour tout $x > 0$, $\\frac{1}{x} > 0$, donc la fonction $\\ln$ est strictement croissante sur $]0 ; +\\infty[$.",
      "keyRule": "ln est la primitive de 1/x qui s'annule en 1. ln 1 = 0, ln'(x) = 1/x, ln est strictement croissante.",
      "formulas": [
        {
          "name": "Définition de ln",
          "formula": "\\ln \\text{ est la primitive de } x \\mapsto \\frac{1}{x} \\text{ sur } ]0 ; +\\infty[ \\text{ telle que } \\ln 1 = 0",
          "note": "ln est définie sur ]0 ; +∞[."
        },
        {
          "name": "Dérivée de ln",
          "formula": "\\ln'(x) = \\frac{1}{x} \\quad \\text{pour tout } x > 0",
          "note": "Comme 1/x > 0, ln est strictement croissante."
        }
      ],
      "workedExample": {
        "title": "Pourquoi ln est-elle strictement croissante ?",
        "statement": "Justifie que la fonction $\\ln$ est strictement croissante sur $]0 ; +\\infty[$.",
        "methodSteps": [
          "La fonction $\\ln$ est dérivable sur $]0 ; +\\infty[$ et $\\ln'(x) = \\frac{1}{x}$.",
          "Pour tout $x > 0$, $\\frac{1}{x} > 0$ : la dérivée est strictement positive.",
          "Donc $\\ln$ est strictement croissante sur $]0 ; +\\infty[$."
        ],
        "conclusion": "ln est strictement croissante sur ]0 ; +∞[ car sa dérivée 1/x est strictement positive."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La définition de ln",
          "stepTheme": "La définition de ln",
          "stepBadge": "La définition de ln",
          "paragraphText": "• La fonction logarithme népérien, notée $\\ln$, est la primitive de la fonction $x \\mapsto \\frac{1}{x}$ définie sur $]0 ; +\\infty[$ et qui s'annule en $1$.\nC'est la seule primitive de $\\frac{1}{x}$ sur $]0 ; +\\infty[$ qui prend la valeur $0$ en $1$.\nOn retient : $\\ln$ « remonte » la fonction $\\frac{1}{x}$ en partant de $0$ en $x = 1$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p01_q1",
            "type": "mcq",
            "prompt": "$F$ est la primitive de $x \\mapsto \\frac{1}{x}$ sur $]0 ; +\\infty[$ qui vaut $5$ en $1$. Que vaut $F(x)$ ?",
            "options": [
              "$\\ln x + 5$",
              "$5\\ln x$",
              "$\\ln(x + 5)$",
              "$\\ln(5x)$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Les primitives de $\\frac{1}{x}$ sur $]0 ; +\\infty[$ sont $\\ln x + c$. Comme $\\ln 1 = 0$, $F(1) = c = 5$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "Les premières conséquences",
          "stepTheme": "Les premières conséquences",
          "stepBadge": "Les premières conséquences",
          "paragraphText": "• $\\ln 1 = 0$ (par définition).\n• L'ensemble de définition de $\\ln$ est $]0 ; +\\infty[$ : on ne peut pas prendre le logarithme d'un nombre négatif ou nul.\n• $\\ln$ est dérivable sur $]0 ; +\\infty[$ et $\\ln'(x) = \\frac{1}{x}$ pour tout $x > 0$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p01_q2",
            "type": "fill_words",
            "prompt": "L'ensemble de définition de la fonction $x \\mapsto \\ln(6 - 2x)$ est ___.",
            "options": [
              "$]-\\infty ; 3[$",
              "$]3 ; +\\infty[$",
              "$]0 ; +\\infty[$",
              "$]-\\infty ; 3]$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Il faut $6 - 2x > 0$, soit $x < 3$. En $3$, on aurait $\\ln 0$, qui n'existe pas."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "ln est strictement croissante",
          "stepTheme": "ln est strictement croissante",
          "stepBadge": "ln est strictement croissante",
          "paragraphText": "• Pour tout $x > 0$, $\\ln'(x) = \\frac{1}{x} > 0$ : la dérivée de $\\ln$ est strictement positive sur $]0 ; +\\infty[$.\nDonc la fonction $\\ln$ est strictement croissante sur $]0 ; +\\infty[$.\nConséquence : $\\ln$ conserve l'ordre : $a > b$ équivaut à $\\ln a > \\ln b$ (pour $a, b > 0$).",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p01_q3",
            "type": "mcq",
            "prompt": "Laquelle de ces inégalités est vraie ?",
            "options": [
              "$\\ln 0{,}3 < \\ln 0{,}7$",
              "$\\ln 5 < \\ln 4$",
              "$\\ln 0{,}9 > \\ln 1$",
              "$\\ln 0{,}2 > \\ln 0{,}5$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$\\ln$ est strictement croissante : elle garde l'ordre. Comme $0{,}3 < 0{,}7$, on a $\\ln 0{,}3 < \\ln 0{,}7$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Le nombre e",
          "stepTheme": "Le nombre e",
          "stepBadge": "Le nombre e",
          "paragraphText": "• La fonction $\\ln$ est continue et strictement croissante sur $]2 ; 3[$, avec $\\ln 2 \\approx 0{,}69$ et $\\ln 3 \\approx 1{,}09$.\nComme $1 \\in ]\\ln 2 ; \\ln 3[$, il existe un unique réel noté $e \\in ]2 ; 3[$ tel que $\\ln(e) = 1$.\nOn a $e \\approx 2{,}718$. Pour tout nombre rationnel $r$, $\\ln(e^r) = r$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p01_q4",
            "type": "true_false",
            "prompt": "On a $\\ln(e^3) - \\ln(e^{-2}) = 1$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : $\\ln(e^3) = 3$ et $\\ln(e^{-2}) = -2$, donc la différence vaut $3 - (-2) = 5$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Le signe de ln",
          "stepTheme": "Le signe de ln",
          "stepBadge": "Le signe de ln",
          "paragraphText": "• Pour tout $x > 0$ : $\\ln x = 0$ équivaut à $x = 1$ ; $\\ln x < 0$ équivaut à $0 < x < 1$ ; $\\ln x \\geq 0$ équivaut à $x \\geq 1$.\nCela vient de la croissance stricte de $\\ln$ et de $\\ln 1 = 0$ : avant $1$, le logarithme est négatif ; après $1$, il est positif.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p01_q5",
            "type": "fill_words",
            "prompt": "L'inégalité $\\ln(x - 2) < 0$ équivaut à ___.",
            "options": ["$2 < x < 3$","$x > 3$","$x < 3$","$x = 3$"],
            "correctAnswerIndex": 0,
            "explanation": "$\\ln X < 0$ équivaut à $0 < X < 1$ : ici $0 < x - 2 < 1$, soit $2 < x < 3$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "ln n'existe pas pour $x \\leq 0$",
          "stepTheme": "ln n'existe pas pour $x \\leq 0$",
          "stepBadge": "ln n'existe pas pour $x \\leq 0$",
          "paragraphText": "• L'ensemble de définition de $\\ln$ est $]0 ; +\\infty[$ : $\\ln 0$ et $\\ln(-2)$ n'existent pas.\nPiège : avant de résoudre une équation ou une inéquation avec $\\ln$, on détermine toujours l'ensemble de validité (les $x$ tels que chaque argument de $\\ln$ est strictement positif).\nExemple : $\\ln(x - 10) < 0$ ne se résout que sur $]10 ; +\\infty[$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p01_q6",
            "type": "mcq",
            "prompt": "Laquelle de ces écritures est correcte ?",
            "options": [
              "$\\ln(-2) = -\\ln 2$",
              "$\\ln 0 = -\\infty$",
              "$\\ln 1 = 0$",
              "$\\ln(-1) = 0$"
            ],
            "correctAnswerIndex": 2,
            "explanation": "$\\ln$ n'est définie que sur $]0 ; +\\infty[$ : $\\ln(-2)$ et $\\ln(-1)$ n'existent pas, et $\\ln 0$ n'existe pas non plus. Seul $\\ln 1 = 0$ est correct."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la fonction ln",
          "stepTheme": "Retenir : relier la fonction ln",
          "stepBadge": "Retenir : relier la fonction ln",
          "paragraphText": "ln est la primitive de 1/x qui s'annule en 1.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p01_relier",
            "type": "match",
            "prompt": "Définition et premières propriétés de la fonction $\\ln$ : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$\\ln 1$",
                "right": "$0$"
              },
              {
                "left": "$\\ln e$",
                "right": "$1$"
              },
              {
                "left": "$\\ln x < 0$",
                "right": "$0 < x < 1$"
              },
              {
                "left": "Ensemble de définition de $\\ln$",
                "right": "$]0 ; +\\infty[$"
              }
            ],
            "explanation": "Par définition, $\\ln 1 = 0$, et $e$ est le nombre tel que $\\ln e = 1$ (entre $2$ et $3$). Comme $\\ln$ est strictement croissante, $\\ln x < 0$ pour $0 < x < 1$ et $\\ln x > 0$ pour $x > 1$. $\\ln$ n'existe que sur $]0 ; +\\infty[$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p01_q1",
          "type": "mcq",
          "prompt": "$F$ est la primitive de $x \\mapsto \\frac{1}{x}$ sur $]0 ; +\\infty[$ qui vaut $5$ en $1$. Que vaut $F(x)$ ?",
          "options": [
            "$\\ln x + 5$",
            "$5\\ln x$",
            "$\\ln(x + 5)$",
            "$\\ln(5x)$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Les primitives de $\\frac{1}{x}$ sur $]0 ; +\\infty[$ sont $\\ln x + c$. Comme $\\ln 1 = 0$, $F(1) = c = 5$."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p01_q2",
          "type": "fill_words",
          "prompt": "L'ensemble de définition de la fonction $x \\mapsto \\ln(6 - 2x)$ est ___.",
          "options": [
            "$]-\\infty ; 3[$",
            "$]3 ; +\\infty[$",
            "$]0 ; +\\infty[$",
            "$]-\\infty ; 3]$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Il faut $6 - 2x > 0$, soit $x < 3$. En $3$, on aurait $\\ln 0$, qui n'existe pas."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p01_q3",
          "type": "mcq",
          "prompt": "Laquelle de ces inégalités est vraie ?",
          "options": [
            "$\\ln 0{,}3 < \\ln 0{,}7$",
            "$\\ln 5 < \\ln 4$",
            "$\\ln 0{,}9 > \\ln 1$",
            "$\\ln 0{,}2 > \\ln 0{,}5$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$\\ln$ est strictement croissante : elle garde l'ordre. Comme $0{,}3 < 0{,}7$, on a $\\ln 0{,}3 < \\ln 0{,}7$."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p01_q4",
          "type": "true_false",
          "prompt": "On a $\\ln(e^3) - \\ln(e^{-2}) = 1$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Faux : $\\ln(e^3) = 3$ et $\\ln(e^{-2}) = -2$, donc la différence vaut $3 - (-2) = 5$."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p01_q5",
          "type": "fill_words",
          "prompt": "L'inégalité $\\ln(x - 2) < 0$ équivaut à ___.",
          "options": ["$2 < x < 3$","$x > 3$","$x < 3$","$x = 3$"],
          "correctAnswerIndex": 0,
          "explanation": "$\\ln X < 0$ équivaut à $0 < X < 1$ : ici $0 < x - 2 < 1$, soit $2 < x < 3$."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p01_q6",
          "type": "mcq",
          "prompt": "Laquelle de ces écritures est correcte ?",
          "options": [
            "$\\ln(-2) = -\\ln 2$",
            "$\\ln 0 = -\\infty$",
            "$\\ln 1 = 0$",
            "$\\ln(-1) = 0$"
          ],
          "correctAnswerIndex": 2,
          "explanation": "$\\ln$ n'est définie que sur $]0 ; +\\infty[$ : $\\ln(-2)$ et $\\ln(-1)$ n'existent pas, et $\\ln 0$ n'existe pas non plus. Seul $\\ln 1 = 0$ est correct."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p01_relier",
          "type": "match",
          "prompt": "Définition et premières propriétés de la fonction $\\ln$ : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$\\ln 1$",
              "right": "$0$"
            },
            {
              "left": "$\\ln e$",
              "right": "$1$"
            },
            {
              "left": "$\\ln x < 0$",
              "right": "$0 < x < 1$"
            },
            {
              "left": "Ensemble de définition de $\\ln$",
              "right": "$]0 ; +\\infty[$"
            }
          ],
          "explanation": "Par définition, $\\ln 1 = 0$, et $e$ est le nombre tel que $\\ln e = 1$ (entre $2$ et $3$). Comme $\\ln$ est strictement croissante, $\\ln x < 0$ pour $0 < x < 1$ et $\\ln x > 0$ pour $x > 1$. $\\ln$ n'existe que sur $]0 ; +\\infty[$."
        }
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l05_logarithmes_p02",
      "order": 2,
      "title": "Propriétés algébriques de ln",
      "summary": "ln transforme les produits en sommes, les quotients en différences et les puissances en produits.",
      "conceptExplanation": "Propriété fondamentale : pour tous réels $a$ et $b$ strictement positifs, $\\ln(a \\times b) = \\ln a + \\ln b$.\nConséquences (pour tous réels $a$ et $b$ strictement positifs) :\n- $\\ln\\left(\\frac{1}{b}\\right) = -\\ln(b)$.\n- $\\ln\\left(\\frac{a}{b}\\right) = \\ln(a) - \\ln(b)$.\n- Pour tout $r \\in \\mathbb{Q}$, $\\ln(a^r) = r\\ln(a)$ ; en particulier, $\\ln(\\sqrt{a}) = \\frac{1}{2}\\ln(a)$.",
      "keyRule": "ln(ab) = ln a + ln b ; ln(a/b) = ln a − ln b ; ln(a^r) = r·ln a. Le logarithme transforme les produits en sommes.",
      "formulas": [
        {
          "name": "Propriété fondamentale",
          "formula": "\\ln(a \\times b) = \\ln a + \\ln b \\quad (a > 0,\\ b > 0)",
          "note": "C'est la propriété qui définit le logarithme."
        },
        {
          "name": "Quotient et puissance",
          "formula": "\\ln\\left(\\frac{a}{b}\\right) = \\ln a - \\ln b,\\quad \\ln(a^r) = r\\ln a",
          "note": "Pour a, b > 0 et r rationnel."
        }
      ],
      "workedExample": {
        "title": "Écrire sous la forme $\\ln a$",
        "statement": "Écris sous la forme $\\ln a$, où $a > 0$, chacune des expressions suivantes : $A = \\ln 8 + \\ln 10 + \\ln 40$ ; $B = \\ln 3x - \\ln 3$ avec $x > 0$ ; $C = \\ln\\frac{3}{4} + \\ln\\frac{8}{3} - \\ln(2^3)$.",
        "methodSteps": [
          "$A = \\ln(8 \\times 10 \\times 40) = \\ln 3200$.",
          "$B = \\ln\\left(\\frac{3x}{3}\\right) = \\ln x$.",
          "$C = \\ln 2 - \\ln(2^3) = \\ln\\left(\\frac{2}{8}\\right) = \\ln\\frac{1}{4}$."
        ],
        "conclusion": "$A = \\ln 3200$, $B = \\ln x$, $C = \\ln\\frac{1}{4}$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La propriété fondamentale",
          "stepTheme": "La propriété fondamentale",
          "stepBadge": "La propriété fondamentale",
          "paragraphText": "• Pour tous réels $a$ et $b$ strictement positifs : $\\ln(a \\times b) = \\ln a + \\ln b$.\nLe logarithme transforme un produit en somme : c'est la propriété fondamentale du logarithme.\nExemple : $\\ln 8 + \\ln 10 + \\ln 40 = \\ln(8 \\times 10 \\times 40) = \\ln 3200$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p02_q1",
            "type": "fill_words",
            "prompt": "La somme $\\ln 5 + \\ln 6 + \\ln 2$ est égale à ___.",
            "options": [
              "$\\ln 60$",
              "$\\ln 13$",
              "$\\ln 32$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$\\ln a + \\ln b = \\ln(ab)$ : $5 \\times 6 \\times 2 = 60$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "Le logarithme d'un quotient",
          "stepTheme": "Le logarithme d'un quotient",
          "stepBadge": "Le logarithme d'un quotient",
          "paragraphText": "• Pour $a, b > 0$ : $\\ln\\left(\\frac{a}{b}\\right) = \\ln a - \\ln b$ et $\\ln\\left(\\frac{1}{b}\\right) = -\\ln b$.\nExemple : pour $x > 0$, $B = \\ln 3x - \\ln 3 = \\ln\\left(\\frac{3x}{3}\\right) = \\ln x$.\nAutre exemple : $C = \\ln\\frac{3}{4} + \\ln\\frac{8}{3} - \\ln(2^3) = \\ln 2 - \\ln 8 = \\ln\\frac{1}{4}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p02_q2",
            "type": "mcq",
            "prompt": "Pour $x > 0$, que vaut $\\ln 20x - \\ln 4$ ?",
            "options": [
              "$\\ln 5x$",
              "$\\ln(20x - 4)$",
              "$\\ln 80x$",
              "$\\frac{\\ln 20x}{\\ln 4}$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$\\ln 20x - \\ln 4 = \\ln\\left(\\frac{20x}{4}\\right) = \\ln 5x$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "Le logarithme d'une puissance",
          "stepTheme": "Le logarithme d'une puissance",
          "stepBadge": "Le logarithme d'une puissance",
          "paragraphText": "• Pour $a > 0$ et $r \\in \\mathbb{Q}$ : $\\ln(a^r) = r\\ln(a)$.\nExemples : $D = \\ln(7^{-3}) + 2\\ln 49 = \\ln(7^{-3}) + \\ln(49^2) = \\ln(7^{-3} \\times 7^4) = \\ln 7$.\n$E = 4\\ln 25 - 2\\ln 5 = 8\\ln 5 - 2\\ln 5 = 6\\ln 5 = \\ln(5^6)$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p02_q3",
            "type": "fill_words",
            "prompt": "L'expression $3\\ln 4 - \\ln 8$ est égale à ___.",
            "options": [
              "$3\\ln 2$",
              "$9\\ln 2$",
              "$\\ln 4$",
              "$-\\ln 2$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "$3\\ln 4 = 6\\ln 2$ et $\\ln 8 = \\ln(2^3)$ : les deux sont bons. Mais regarde le signe entre les deux.",
              "$3\\ln 4$ n'est pas $\\ln 12$ : le nombre devant devient un exposant. Écris $4$ et $8$ comme des puissances de $2$.",
              "Le facteur $3$ a disparu : $\\ln 4 = 2\\ln 2$, alors combien fait $3\\ln 4$ ?"
            ],
            "explanation": "$3\\ln 4 = 3 \\times 2\\ln 2 = 6\\ln 2$ et $\\ln 8 = 3\\ln 2$, donc $6\\ln 2 - 3\\ln 2 = 3\\ln 2$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Le logarithme d'une racine carrée",
          "stepTheme": "Le logarithme d'une racine carrée",
          "stepBadge": "Le logarithme d'une racine carrée",
          "paragraphText": "• Pour $a > 0$ : $\\ln(\\sqrt{a}) = \\frac{1}{2}\\ln(a)$ (cas particulier de $\\ln(a^r) = r\\ln a$ avec $r = \\frac{1}{2}$).\nExemple : $\\ln(\\sqrt{7}) = \\frac{1}{2}\\ln 7$.\nOn utilise cette propriété pour simplifier les expressions avec des racines.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p02_q4",
            "type": "mcq",
            "prompt": "On sait que $a > 0$ et $\\ln a = 10$. Que vaut $\\ln(\\sqrt{a})$ ?",
            "options": [
              "$20$",
              "$5$",
              "$\\sqrt{10}$",
              "$100$"
            ],
            "correctAnswerIndex": 1,
            "explanation": "$\\ln(\\sqrt{a}) = \\frac{1}{2}\\ln a = \\frac{10}{2} = 5$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "methode",
          "stepTitle": "Simplifier avec les propriétés",
          "stepTheme": "Simplifier avec les propriétés",
          "stepBadge": "Simplifier avec les propriétés",
          "paragraphText": "• Pour simplifier une expression avec des $\\ln$ : on regroupe les produits en sommes, les quotients en différences, et on fait « descendre » les exposants devant le $\\ln$.\nExemple : $\\ln(7^{-3}) + 2\\ln 49 = \\ln(7^{-3}) + \\ln(7^4) = \\ln 7$.\nLa méthode : repérer les mêmes bases, utiliser $\\ln(a^r) = r\\ln a$ puis $\\ln(ab) = \\ln a + \\ln b$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p02_q5",
            "type": "mcq",
            "prompt": "Que vaut $\\ln(5^{-2}) + 2\\ln 125$ ?",
            "options": [
              "$4\\ln 5$",
              "$\\ln 5$",
              "$8\\ln 5$",
              "$-12\\ln 5$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Tu as oublié le $2$ devant $\\ln 125$ : $\\ln 125 = 3\\ln 5$, donc combien fait $2\\ln 125$ ?",
              "Attention au signe : $\\ln(5^{-2}) = -2\\ln 5$.",
              "Il y a un $+$ entre les deux termes : on additionne les nombres devant $\\ln 5$, on ne les multiplie pas."
            ],
            "explanation": "$\\ln(5^{-2}) = -2\\ln 5$ et $2\\ln 125 = 2 \\times 3\\ln 5 = 6\\ln 5$ : la somme vaut $4\\ln 5$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Pas de formule pour ln(a + b)",
          "stepTheme": "Pas de formule pour ln(a + b)",
          "stepBadge": "Pas de formule pour ln(a + b)",
          "paragraphText": "• Il n'existe pas de formule simple pour $\\ln(a + b)$ : on ne peut pas écrire $\\ln(a + b) = \\ln a + \\ln b$.\nLes propriétés ne concernent que les produits, les quotients et les puissances.\nPiège : $\\ln(3 + 5) = \\ln 8$, et non $\\ln 3 + \\ln 5 = \\ln 15$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p02_q6",
            "type": "true_false",
            "prompt": "On a $\\ln 6 + \\ln 2 = \\ln(4 + 8)$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : $\\ln 6 + \\ln 2 = \\ln(6 \\times 2) = \\ln 12$ et $\\ln(4 + 8) = \\ln 12$. Attention, ce n'est pas $\\ln 4 + \\ln 8$, qui vaut $\\ln 32$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les propriétés de ln",
          "stepTheme": "Retenir : relier les propriétés de ln",
          "stepBadge": "Retenir : relier les propriétés de ln",
          "paragraphText": "Le logarithme transforme les produits en sommes.\nAvant de continuer, vérifie que tu sais relier chaque expression à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p02_relier",
            "type": "match",
            "prompt": "Propriétés algébriques de $\\ln$ ($a, b > 0$) : relie chaque expression à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$\\ln(ab)$",
                "right": "$\\ln a + \\ln b$"
              },
              {
                "left": "$\\ln\\left(\\frac{1}{b}\\right)$",
                "right": "$-\\ln b$"
              },
              {
                "left": "$\\ln(\\sqrt{a})$",
                "right": "$\\frac{1}{2}\\ln a$"
              },
              {
                "left": "$\\ln(7^{-3}) + 2\\ln 49$",
                "right": "$\\ln 7$"
              }
            ],
            "explanation": "$\\ln(ab) = \\ln a + \\ln b$, $\\ln\\left(\\frac{1}{b}\\right) = -\\ln b$ et $\\ln(a^r) = r\\ln a$, d'où $\\ln(\\sqrt{a}) = \\frac{1}{2}\\ln a$. $\\ln(7^{-3}) + 2\\ln 49 = -3\\ln 7 + 4\\ln 7 = \\ln 7$. Attention : il n'y a pas de formule pour $\\ln(a + b)$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p02_q1",
          "type": "fill_words",
          "prompt": "La somme $\\ln 5 + \\ln 6 + \\ln 2$ est égale à ___.",
          "options": [
            "$\\ln 60$",
            "$\\ln 13$",
            "$\\ln 32$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$\\ln a + \\ln b = \\ln(ab)$ : $5 \\times 6 \\times 2 = 60$."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p02_q2",
          "type": "mcq",
          "prompt": "Pour $x > 0$, que vaut $\\ln 20x - \\ln 4$ ?",
          "options": [
            "$\\ln 5x$",
            "$\\ln(20x - 4)$",
            "$\\ln 80x$",
            "$\\frac{\\ln 20x}{\\ln 4}$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$\\ln 20x - \\ln 4 = \\ln\\left(\\frac{20x}{4}\\right) = \\ln 5x$."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p02_q3",
          "type": "fill_words",
          "prompt": "L'expression $3\\ln 4 - \\ln 8$ est égale à ___.",
          "options": [
            "$3\\ln 2$",
            "$9\\ln 2$",
            "$\\ln 4$",
            "$-\\ln 2$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "$3\\ln 4 = 6\\ln 2$ et $\\ln 8 = \\ln(2^3)$ : les deux sont bons. Mais regarde le signe entre les deux.",
            "$3\\ln 4$ n'est pas $\\ln 12$ : le nombre devant devient un exposant. Écris $4$ et $8$ comme des puissances de $2$.",
            "Le facteur $3$ a disparu : $\\ln 4 = 2\\ln 2$, alors combien fait $3\\ln 4$ ?"
          ],
          "explanation": "$3\\ln 4 = 3 \\times 2\\ln 2 = 6\\ln 2$ et $\\ln 8 = 3\\ln 2$, donc $6\\ln 2 - 3\\ln 2 = 3\\ln 2$."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p02_q4",
          "type": "mcq",
          "prompt": "On sait que $a > 0$ et $\\ln a = 10$. Que vaut $\\ln(\\sqrt{a})$ ?",
          "options": [
            "$20$",
            "$5$",
            "$\\sqrt{10}$",
            "$100$"
          ],
          "correctAnswerIndex": 1,
          "explanation": "$\\ln(\\sqrt{a}) = \\frac{1}{2}\\ln a = \\frac{10}{2} = 5$."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p02_q5",
          "type": "mcq",
          "prompt": "Que vaut $\\ln(5^{-2}) + 2\\ln 125$ ?",
          "options": [
            "$4\\ln 5$",
            "$\\ln 5$",
            "$8\\ln 5$",
            "$-12\\ln 5$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Tu as oublié le $2$ devant $\\ln 125$ : $\\ln 125 = 3\\ln 5$, donc combien fait $2\\ln 125$ ?",
            "Attention au signe : $\\ln(5^{-2}) = -2\\ln 5$.",
            "Il y a un $+$ entre les deux termes : on additionne les nombres devant $\\ln 5$, on ne les multiplie pas."
          ],
          "explanation": "$\\ln(5^{-2}) = -2\\ln 5$ et $2\\ln 125 = 2 \\times 3\\ln 5 = 6\\ln 5$ : la somme vaut $4\\ln 5$."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p02_q6",
          "type": "true_false",
          "prompt": "On a $\\ln 6 + \\ln 2 = \\ln(4 + 8)$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : $\\ln 6 + \\ln 2 = \\ln(6 \\times 2) = \\ln 12$ et $\\ln(4 + 8) = \\ln 12$. Attention, ce n'est pas $\\ln 4 + \\ln 8$, qui vaut $\\ln 32$."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p02_relier",
          "type": "match",
          "prompt": "Propriétés algébriques de $\\ln$ ($a, b > 0$) : relie chaque expression à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$\\ln(ab)$",
              "right": "$\\ln a + \\ln b$"
            },
            {
              "left": "$\\ln\\left(\\frac{1}{b}\\right)$",
              "right": "$-\\ln b$"
            },
            {
              "left": "$\\ln(\\sqrt{a})$",
              "right": "$\\frac{1}{2}\\ln a$"
            },
            {
              "left": "$\\ln(7^{-3}) + 2\\ln 49$",
              "right": "$\\ln 7$"
            }
          ],
          "explanation": "$\\ln(ab) = \\ln a + \\ln b$, $\\ln\\left(\\frac{1}{b}\\right) = -\\ln b$ et $\\ln(a^r) = r\\ln a$, d'où $\\ln(\\sqrt{a}) = \\frac{1}{2}\\ln a$. $\\ln(7^{-3}) + 2\\ln 49 = -3\\ln 7 + 4\\ln 7 = \\ln 7$. Attention : il n'y a pas de formule pour $\\ln(a + b)$."
        }
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l05_logarithmes_p03",
      "order": 3,
      "title": "Équations et inéquations avec ln",
      "summary": "ln conserve l'ordre : on résout ln u = ln v en résolvant u = v sur l'ensemble de validité.",
      "conceptExplanation": "Propriété : pour tous réels $a$ et $b$ strictement positifs, $\\ln a > \\ln b$ équivaut à $a > b$ et $\\ln a = \\ln b$ équivaut à $a = b$.\nMéthode pour résoudre une équation du type $\\ln u(x) = \\ln v(x)$ (ou une inéquation du type $\\ln u(x) \\geq \\ln v(x)$) : on détermine l'ensemble de validité, c'est-à-dire l'ensemble des réels $x$ tels que $u(x) > 0$ et $v(x) > 0$ ; on résout dans cet ensemble l'équation $u(x) = v(x)$ (ou l'inéquation $u(x) \\geq v(x)$).\nPour une équation du type $\\ln u(x) = m$, on écrit $m = \\ln(e^m)$ puis on résout $u(x) = e^m$ sur l'ensemble de validité.\nPour une équation du type $a(\\ln x)^2 + b\\ln x + c = 0$, on pose $X = \\ln x$ et on résout l'équation du second degré en $X$, puis on revient à $x = e^X$.",
      "keyRule": "D'abord l'ensemble de validité (arguments > 0), puis on enlève les ln : ln u = ln v devient u = v.",
      "formulas": [
        {
          "name": "Équivalence fondamentale",
          "formula": "\\ln a = \\ln b \\iff a = b,\\quad \\ln a > \\ln b \\iff a > b \\quad (a > 0,\\ b > 0)",
          "note": "ln conserve l'ordre car elle est strictement croissante."
        }
      ],
      "workedExample": {
        "title": "Résoudre $\\ln(x^2 - 4) = \\ln(3x)$",
        "statement": "Résous dans $\\mathbb{R}$ l'équation $\\ln(x^2 - 4) = \\ln(3x)$.",
        "methodSteps": [
          "Ensemble de validité : $x^2 - 4 > 0$ et $3x > 0$, soit $x \\in ]2 ; +\\infty[$.",
          "Dans cet ensemble, l'équation équivaut à $x^2 - 4 = 3x$, soit $x^2 - 3x - 4 = 0$.",
          "Le discriminant est $25$ : les solutions sont $x_1 = -1$ et $x_2 = 4$.",
          "Or $4 \\in ]2 ; +\\infty[$ et $-1 \\notin ]2 ; +\\infty[$ : la seule solution est $4$."
        ],
        "conclusion": "$S_{\\mathbb{R}} = \\{4\\}$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "methode",
          "stepTitle": "La méthode en deux temps",
          "stepTheme": "La méthode en deux temps",
          "stepBadge": "La méthode en deux temps",
          "paragraphText": "• Pour résoudre $\\ln u(x) = \\ln v(x)$ : on détermine d'abord l'ensemble de validité (les $x$ tels que $u(x) > 0$ et $v(x) > 0$) ; on résout ensuite $u(x) = v(x)$ dans cet ensemble.\nExemple : $\\ln(x^2 - 4) = \\ln(3x)$ se résout dans $]2 ; +\\infty[$, puis $x^2 - 3x - 4 = 0$ donne $x = -1$ ou $x = 4$ ; seule $x = 4$ est dans l'ensemble de validité.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p03_q1",
            "type": "true_false",
            "prompt": "Le nombre $-3$ est solution de l'équation $\\ln(x^2 - 6) = \\ln(-x)$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : pour $x = -3$, $x^2 - 6 = 3$ et $-x = 3$. Les deux sont strictement positifs et égaux. Une solution négative n'est pas toujours à rejeter."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "Résoudre $\\ln x = 3$",
          "stepTheme": "Résoudre $\\ln x = 3$",
          "stepBadge": "Résoudre $\\ln x = 3$",
          "paragraphText": "• $\\ln(x) = 3$ équivaut à $x \\in ]0 ; +\\infty[$ et $x = e^3$.\nDonc $S_{\\mathbb{R}} = \\{e^3\\}$.\nDe même, $\\ln(2x - 1) = -5$ équivaut à $x \\in ]\\frac{1}{2} ; +\\infty[$ et $2x - 1 = e^{-5}$, donc $x = \\frac{e^{-5} + 1}{2}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p03_q2",
            "type": "fill_words",
            "prompt": "L'équation $\\ln x = -2$ a pour solution $x$ = ___.",
            "options": ["$e^{-2}$","$-2$","$-e^2$","$\\ln 2$"],
            "correctAnswerIndex": 0,
            "explanation": "$\\ln x = -2$ équivaut à $x > 0$ et $x = e^{-2}$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "Résoudre $\\ln(x + 1) \\leq 2$",
          "stepTheme": "Résoudre $\\ln(x + 1) \\leq 2$",
          "stepBadge": "Résoudre $\\ln(x + 1) \\leq 2$",
          "paragraphText": "• $\\ln(x + 1) \\leq 2$ équivaut à $x \\in ]-1 ; +\\infty[$ et $\\ln(x + 1) \\leq \\ln(e^2)$.\nComme $\\ln$ est strictement croissante, cela équivaut à $0 < x + 1 \\leq e^2$, soit $-1 < x \\leq e^2 - 1$.\nDonc $S_{\\mathbb{R}} = ]-1 ; e^2 - 1]$.\nDe même, $\\ln(x - 10) < 0$ se résout sur $]10 ; +\\infty[$ et donne $x - 10 < 1$, soit $S_{\\mathbb{R}} = ]10 ; 11[$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p03_q3",
            "type": "mcq",
            "prompt": "Quel est l'ensemble des solutions dans $\\mathbb{R}$ de $\\ln(x - 3) \\leq 1$ ?",
            "options": ["$]3 ; e + 3]$","$]3 ; e]$","$[3 ; e + 3]$","$]0 ; e + 3]$"],
            "correctAnswerIndex": 0,
            "explanation": "Il faut $x > 3$, et $\\ln(x - 3) \\leq \\ln e$ équivaut à $0 < x - 3 \\leq e$, soit $3 < x \\leq e + 3$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Une équation en $(\\ln x)^2$",
          "stepTheme": "Une équation en $(\\ln x)^2$",
          "stepBadge": "Une équation en $(\\ln x)^2$",
          "paragraphText": "• Résous $(\\ln x)^2 - 3\\ln x - 4 = 0$ dans $\\mathbb{R}$.\nL'ensemble de validité est $]0 ; +\\infty[$. On pose $X = \\ln x$ : on obtient $X^2 - 3X - 4 = 0$.\nLe discriminant est $25$ : les solutions sont $X_1 = -1$ et $X_2 = 4$.\nOn résout $\\ln x = -1$ (donc $x = e^{-1}$) et $\\ln x = 4$ (donc $x = e^4$). Donc $S_{\\mathbb{R}} = \\{e^{-1} ; e^4\\}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p03_q4",
            "type": "fill_words",
            "prompt": "L'ensemble des solutions de $(\\ln x)^2 - \\ln x - 6 = 0$ est ___.",
            "options": ["$\\{e^{-2} ; e^3\\}$","$\\{-2 ; 3\\}$","$\\{e^2 ; e^{-3}\\}$","$\\{e^{-2} ; e^{-3}\\}$"],
            "correctAnswerIndex": 0,
            "explanation": "Avec $X = \\ln x$ : $X^2 - X - 6 = (X - 3)(X + 2)$, donc $\\ln x = 3$ ou $\\ln x = -2$, soit $x = e^3$ ou $x = e^{-2}$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Résoudre $\\ln(x^2 - 4) = \\ln(3x)$",
          "stepTheme": "Résoudre $\\ln(x^2 - 4) = \\ln(3x)$",
          "stepBadge": "Résoudre $\\ln(x^2 - 4) = \\ln(3x)$",
          "paragraphText": "• L'équation $\\ln(x^2 - 4) = \\ln(3x)$ se résout dans $E = ]2 ; +\\infty[$ (il faut $x^2 - 4 > 0$ et $3x > 0$).\nElle équivaut à $x^2 - 4 = 3x$, soit $x^2 - 3x - 4 = 0$ : les solutions sont $x_1 = -1$ et $x_2 = 4$.\nOr $4 \\in E$ et $-1 \\notin E$ : la seule solution est $4$. Donc $S_{\\mathbb{R}} = \\{4\\}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p03_q5",
            "type": "mcq",
            "prompt": "Quel est l'ensemble des solutions dans $\\mathbb{R}$ de $\\ln(x^2 - 1) = \\ln(2x + 2)$ ?",
            "options": ["$\\{3\\}$","$\\{-1 ; 3\\}$","$\\{-1\\}$","$\\{1 ; 3\\}$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Vérifie dans l'équation de départ : pour $x = -1$, combien valent $x^2 - 1$ et $2x + 2$ ? Peut-on en prendre le logarithme ?",
              "Pour $x = -1$, on obtient $\\ln 0$ : cette valeur est-elle permise ? Cherche l'autre racine de $x^2 - 2x - 3 = 0$.",
              "Remplace $x$ par $1$ dans $x^2 - 2x - 3$ : trouves-tu $0$ ?"
            ],
            "explanation": "Il faut $x^2 - 1 > 0$ et $2x + 2 > 0$, soit $x > 1$. Puis $x^2 - 1 = 2x + 2$ donne $x^2 - 2x - 3 = 0$ : $x = -1$ (rejetée) ou $x = 3$ (acceptée)."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Résoudre $\\ln(2x + 4) \\geq \\ln(6 - 2x)$",
          "stepTheme": "Résoudre $\\ln(2x + 4) \\geq \\ln(6 - 2x)$",
          "stepBadge": "Résoudre $\\ln(2x + 4) \\geq \\ln(6 - 2x)$",
          "paragraphText": "• On cherche les $x$ tels que $2x + 4 > 0$ et $6 - 2x > 0$, soit $x > -2$ et $x < 3$ : l'inéquation se résout dans $E = ]-2 ; 3[$.\nDe plus, $2x + 4 \\geq 6 - 2x$ équivaut à $x \\geq \\frac{1}{2}$.\nL'ensemble des solutions est $E \\cap [\\frac{1}{2} ; +\\infty[$, c'est-à-dire $[\\frac{1}{2} ; 3[$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p03_q6",
            "type": "mcq",
            "prompt": "Quel est l'ensemble des solutions dans $\\mathbb{R}$ de $\\ln(x + 5) \\geq \\ln(7 - x)$ ?",
            "options": ["$[1 ; 7[$","$[1 ; +\\infty[$","$]-5 ; 7[$","$[1 ; 7]$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Il manque une condition : $\\ln(7 - x)$ n'existe que si $7 - x > 0$.",
              "C'est l'ensemble où l'inéquation a un sens. Il reste à résoudre $x + 5 \\geq 7 - x$.",
              "Peut-on calculer $\\ln(7 - x)$ pour $x = 7$ ?"
            ],
            "explanation": "Il faut $x + 5 > 0$ et $7 - x > 0$ : $E = ]-5 ; 7[$. Puis $x + 5 \\geq 7 - x$ donne $x \\geq 1$ : $S_{\\mathbb{R}} = [1 ; 7[$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les équations avec ln",
          "stepTheme": "Retenir : relier les équations avec ln",
          "stepBadge": "Retenir : relier les équations avec ln",
          "paragraphText": "D'abord l'ensemble de validité, ensuite on enlève les ln.\nAvant de continuer, vérifie que tu sais relier chaque énoncé à ses solutions, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p03_relier",
            "type": "match",
            "prompt": "Équations et inéquations avec $\\ln$ : relie chaque énoncé à ses solutions.",
            "pairs": [
              {
                "left": "$\\ln x = 3$",
                "right": "$x = e^3$"
              },
              {
                "left": "$\\ln(x + 1) \\leq 2$",
                "right": "$]-1 ; e^2 - 1]$"
              },
              {
                "left": "$\\ln(x^2 - 4) = \\ln(3x)$",
                "right": "$x = 4$"
              },
              {
                "left": "$\\ln(2x + 4) \\geq \\ln(6 - 2x)$",
                "right": "$\\left[\\frac{1}{2} ; 3\\right[$"
              }
            ],
            "explanation": "$\\ln x = 3 \\iff x = e^3$. $\\ln(x + 1) \\leq 2$ : $x > -1$ et $x + 1 \\leq e^2$. $\\ln(x^2 - 4) = \\ln(3x)$ sur $]2 ; +\\infty[$ : $x^2 - 3x - 4 = 0$ donne $4$ ou $-1$, et seul $4$ est valide. Sur $]-2 ; 3[$, $2x + 4 \\geq 6 - 2x$ donne $x \\geq \\frac{1}{2}$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p03_q1",
          "type": "true_false",
          "prompt": "Le nombre $-3$ est solution de l'équation $\\ln(x^2 - 6) = \\ln(-x)$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : pour $x = -3$, $x^2 - 6 = 3$ et $-x = 3$. Les deux sont strictement positifs et égaux. Une solution négative n'est pas toujours à rejeter."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p03_q2",
          "type": "fill_words",
          "prompt": "L'équation $\\ln x = -2$ a pour solution $x$ = ___.",
          "options": ["$e^{-2}$","$-2$","$-e^2$","$\\ln 2$"],
          "correctAnswerIndex": 0,
          "explanation": "$\\ln x = -2$ équivaut à $x > 0$ et $x = e^{-2}$."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p03_q3",
          "type": "mcq",
          "prompt": "Quel est l'ensemble des solutions dans $\\mathbb{R}$ de $\\ln(x - 3) \\leq 1$ ?",
          "options": ["$]3 ; e + 3]$","$]3 ; e]$","$[3 ; e + 3]$","$]0 ; e + 3]$"],
          "correctAnswerIndex": 0,
          "explanation": "Il faut $x > 3$, et $\\ln(x - 3) \\leq \\ln e$ équivaut à $0 < x - 3 \\leq e$, soit $3 < x \\leq e + 3$."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p03_q4",
          "type": "fill_words",
          "prompt": "L'ensemble des solutions de $(\\ln x)^2 - \\ln x - 6 = 0$ est ___.",
          "options": ["$\\{e^{-2} ; e^3\\}$","$\\{-2 ; 3\\}$","$\\{e^2 ; e^{-3}\\}$","$\\{e^{-2} ; e^{-3}\\}$"],
          "correctAnswerIndex": 0,
          "explanation": "Avec $X = \\ln x$ : $X^2 - X - 6 = (X - 3)(X + 2)$, donc $\\ln x = 3$ ou $\\ln x = -2$, soit $x = e^3$ ou $x = e^{-2}$."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p03_q5",
          "type": "mcq",
          "prompt": "Quel est l'ensemble des solutions dans $\\mathbb{R}$ de $\\ln(x^2 - 1) = \\ln(2x + 2)$ ?",
          "options": ["$\\{3\\}$","$\\{-1 ; 3\\}$","$\\{-1\\}$","$\\{1 ; 3\\}$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Vérifie dans l'équation de départ : pour $x = -1$, combien valent $x^2 - 1$ et $2x + 2$ ? Peut-on en prendre le logarithme ?",
            "Pour $x = -1$, on obtient $\\ln 0$ : cette valeur est-elle permise ? Cherche l'autre racine de $x^2 - 2x - 3 = 0$.",
            "Remplace $x$ par $1$ dans $x^2 - 2x - 3$ : trouves-tu $0$ ?"
          ],
          "explanation": "Il faut $x^2 - 1 > 0$ et $2x + 2 > 0$, soit $x > 1$. Puis $x^2 - 1 = 2x + 2$ donne $x^2 - 2x - 3 = 0$ : $x = -1$ (rejetée) ou $x = 3$ (acceptée)."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p03_q6",
          "type": "mcq",
          "prompt": "Quel est l'ensemble des solutions dans $\\mathbb{R}$ de $\\ln(x + 5) \\geq \\ln(7 - x)$ ?",
          "options": ["$[1 ; 7[$","$[1 ; +\\infty[$","$]-5 ; 7[$","$[1 ; 7]$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Il manque une condition : $\\ln(7 - x)$ n'existe que si $7 - x > 0$.",
            "C'est l'ensemble où l'inéquation a un sens. Il reste à résoudre $x + 5 \\geq 7 - x$.",
            "Peut-on calculer $\\ln(7 - x)$ pour $x = 7$ ?"
          ],
          "explanation": "Il faut $x + 5 > 0$ et $7 - x > 0$ : $E = ]-5 ; 7[$. Puis $x + 5 \\geq 7 - x$ donne $x \\geq 1$ : $S_{\\mathbb{R}} = [1 ; 7[$."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p03_relier",
          "type": "match",
          "prompt": "Équations et inéquations avec $\\ln$ : relie chaque énoncé à ses solutions.",
          "pairs": [
            {
              "left": "$\\ln x = 3$",
              "right": "$x = e^3$"
            },
            {
              "left": "$\\ln(x + 1) \\leq 2$",
              "right": "$]-1 ; e^2 - 1]$"
            },
            {
              "left": "$\\ln(x^2 - 4) = \\ln(3x)$",
              "right": "$x = 4$"
            },
            {
              "left": "$\\ln(2x + 4) \\geq \\ln(6 - 2x)$",
              "right": "$\\left[\\frac{1}{2} ; 3\\right[$"
            }
          ],
          "explanation": "$\\ln x = 3 \\iff x = e^3$. $\\ln(x + 1) \\leq 2$ : $x > -1$ et $x + 1 \\leq e^2$. $\\ln(x^2 - 4) = \\ln(3x)$ sur $]2 ; +\\infty[$ : $x^2 - 3x - 4 = 0$ donne $4$ ou $-1$, et seul $4$ est valide. Sur $]-2 ; 3[$, $2x + 4 \\geq 6 - 2x$ donne $x \\geq \\frac{1}{2}$."
        }
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l05_logarithmes_p04",
      "order": 4,
      "title": "Limites et étude de la fonction ln",
      "summary": "ln tend vers +∞ en +∞ et vers −∞ en 0 ; sa courbe a l'axe des ordonnées pour asymptote et la droite y = x − 1 pour tangente en 1.",
      "conceptExplanation": "Limites : $\\lim_{x \\to +\\infty} \\ln x = +\\infty$ et $\\lim_{x \\to 0^+} \\ln x = -\\infty$.\nConséquence : l'axe des ordonnées est une asymptote verticale à la courbe représentative de la fonction $\\ln$.\nVariations : la fonction $\\ln$ est dérivable et strictement croissante sur $]0 ; +\\infty[$.\nLa tangente à la courbe au point $A$ d'abscisse $1$ a pour équation $y = x - 1$. La courbe est au-dessous de cette tangente sur $]0 ; +\\infty[$, donc pour tout $x > 0$, $\\ln x \\leq x - 1$.\nAutres limites : $\\lim_{x \\to +\\infty} \\frac{\\ln x}{x} = 0$ ; $\\lim_{x \\to 0^+} x\\ln x = 0$ ; $\\lim_{x \\to 0} \\frac{\\ln(1+x)}{x} = 1$ ; $\\lim_{x \\to 1} \\frac{\\ln x}{x-1} = 1$.",
      "keyRule": "ln x → +∞ en +∞ et → −∞ en 0. (ln x)/x → 0 en +∞ ; x·ln x → 0 en 0. ln x ≤ x − 1.",
      "formulas": [
        {
          "name": "Limites de référence de ln",
          "formula": "\\lim_{x \\to +\\infty} \\frac{\\ln x}{x} = 0,\\quad \\lim_{x \\to 0^+} x\\ln x = 0,\\quad \\lim_{x \\to 0} \\frac{\\ln(1+x)}{x} = 1",
          "note": "ln croît moins vite que toute puissance de x."
        }
      ],
      "workedExample": {
        "title": "La limite de $2x - 3 - \\ln x$ en $+\\infty$",
        "statement": "Calcule la limite en $+\\infty$ de la fonction $x \\mapsto 2x - 3 - \\ln x$.",
        "methodSteps": [
          "On factorise par $x$ : $2x - 3 - \\ln x = x\\left(2 - \\frac{3}{x} - \\frac{\\ln x}{x}\\right)$.",
          "Or $\\lim_{x \\to +\\infty} x = +\\infty$ et $\\lim_{x \\to +\\infty} \\left(2 - \\frac{3}{x} - \\frac{\\ln x}{x}\\right) = 2$.",
          "Donc $\\lim_{x \\to +\\infty} (2x - 3 - \\ln x) = +\\infty$."
        ],
        "conclusion": "La limite est $+\\infty$ : le terme $2x$ l'emporte sur $\\ln x$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Les limites aux bornes",
          "stepTheme": "Les limites aux bornes",
          "stepBadge": "Les limites aux bornes",
          "paragraphText": "• $\\lim_{x \\to +\\infty} \\ln x = +\\infty$ et $\\lim_{x \\to 0^+} \\ln x = -\\infty$.\nConséquence : l'axe des ordonnées (la droite d'équation $x = 0$) est une asymptote verticale à la courbe représentative de la fonction $\\ln$.\nLe tableau de variation : $\\ln$ croît de $-\\infty$ à $+\\infty$ sur $]0 ; +\\infty[$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p04_q1",
            "type": "mcq",
            "prompt": "Que vaut $\\lim_{x \\to 3^+} \\ln(x - 3)$ ?",
            "options": [
              "$-\\infty$",
              "$+\\infty$",
              "$0$",
              "$\\ln 3$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Quand $x \\to 3^+$, $x - 3 \\to 0^+$, et $\\ln X \\to -\\infty$ quand $X \\to 0^+$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "La tangente au point d'abscisse 1",
          "stepTheme": "La tangente au point d'abscisse 1",
          "stepBadge": "La tangente au point d'abscisse 1",
          "paragraphText": "• La tangente $(T)$ à la courbe représentative de $\\ln$ au point $A$ d'abscisse $1$ a pour équation $y = x - 1$.\nLa courbe est au-dessous de $(T)$ sur $]0 ; +\\infty[$, donc pour tout $x > 0$, $\\ln x \\leq x - 1$.\nCette inégalité est très utile : elle majore le logarithme par une fonction affine.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p04_q2",
            "type": "fill_words",
            "prompt": "La tangente à la courbe de $\\ln$ au point d'abscisse $e$ a pour équation ___.",
            "options": [
              "$y = \\frac{x}{e}$",
              "$y = x - 1$",
              "$y = \\frac{x}{e} + 1$",
              "$y = x - e$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "C'est la tangente au point d'abscisse $1$. Ici, le coefficient directeur est $\\ln'(e)$ : combien vaut-il ?",
              "Le coefficient directeur est bon. Développe jusqu'au bout $\\frac{1}{e}(x - e) + \\ln e$.",
              "Le coefficient directeur est $\\ln'(e)$, avec $\\ln'(x) = \\frac{1}{x}$. Vaut-il $1$ ?"
            ],
            "explanation": "$y = \\ln'(e)(x - e) + \\ln e = \\frac{1}{e}(x - e) + 1 = \\frac{x}{e}$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "La limite de $\\frac{\\ln x}{x}$ en $+\\infty$",
          "stepTheme": "La limite de $\\frac{\\ln x}{x}$ en $+\\infty$",
          "stepBadge": "La limite de $\\frac{\\ln x}{x}$ en $+\\infty$",
          "paragraphText": "• Propriété : $\\lim_{x \\to +\\infty} \\frac{\\ln x}{x} = 0$.\nLe logarithme croît moins vite que $x$ : le quotient tend vers $0$.\nOn démontre ce résultat en étudiant $f(x) = \\ln x - 2\\sqrt{x}$ : on montre que $\\ln x < 2\\sqrt{x}$ pour tout $x > 0$, puis on conclut par encadrement.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p04_q3",
            "type": "fill_words",
            "prompt": "La limite de $\\frac{x + 5\\ln x}{x}$ quand $x$ tend vers $+\\infty$ vaut ___.",
            "options": [
              "$1$",
              "$0$",
              "$5$",
              "$+\\infty$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$\\frac{x + 5\\ln x}{x} = 1 + 5 \\times \\frac{\\ln x}{x}$, et $\\frac{\\ln x}{x} \\to 0$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Les limites en 0 : $x\\ln x$ et $x^3\\ln x$",
          "stepTheme": "Les limites en 0 : $x\\ln x$ et $x^3\\ln x$",
          "stepBadge": "Les limites en 0 : $x\\ln x$ et $x^3\\ln x$",
          "paragraphText": "• $\\lim_{x \\to 0^+} x\\ln x = 0$.\nExemple : $\\lim_{x \\to 0^+} x^3\\ln x = \\lim_{x \\to 0^+} x^2 \\times x\\ln x = 0 \\times 0 = 0$, car $\\lim_{x \\to 0^+} x^2 = 0$ et $\\lim_{x \\to 0^+} x\\ln x = 0$.\nOn factorise pour faire apparaître la forme de référence $x\\ln x$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p04_q4",
            "type": "mcq",
            "prompt": "Que vaut $\\lim_{x \\to 0^+} (3 - 2x\\ln x)$ ?",
            "options": [
              "$3$",
              "$+\\infty$",
              "$-\\infty$",
              "$1$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$x\\ln x \\to 0$ quand $x \\to 0^+$, donc $3 - 2x\\ln x \\to 3 - 0 = 3$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "La limite de $x\\ln\\left(1 + \\frac{2}{x}\\right)$",
          "stepTheme": "La limite de $x\\ln\\left(1 + \\frac{2}{x}\\right)$",
          "stepBadge": "La limite de $x\\ln\\left(1 + \\frac{2}{x}\\right)$",
          "paragraphText": "• On a $x\\ln\\left(1 + \\frac{2}{x}\\right) = 2 \\times \\frac{\\ln\\left(1 + \\frac{2}{x}\\right)}{\\frac{2}{x}}$.\nQuand $x \\to +\\infty$, $\\frac{2}{x} \\to 0$ et $\\lim_{t \\to 0} \\frac{\\ln(1+t)}{t} = 1$, donc $\\frac{\\ln\\left(1 + \\frac{2}{x}\\right)}{\\frac{2}{x}} \\to 1$.\nDonc $\\lim_{x \\to +\\infty} x\\ln\\left(1 + \\frac{2}{x}\\right) = 2 \\times 1 = 2$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p04_q5",
            "type": "true_false",
            "prompt": "On a $\\lim_{x \\to +\\infty} x\\ln\\left(1 + \\frac{5}{x}\\right) = 5$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : avec $h = \\frac{5}{x}$, l'expression vaut $5 \\times \\frac{\\ln(1 + h)}{h}$, qui tend vers $5 \\times 1 = 5$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "La limite de $2x - 3 - \\ln x$ en $+\\infty$",
          "stepTheme": "La limite de $2x - 3 - \\ln x$ en $+\\infty$",
          "stepBadge": "La limite de $2x - 3 - \\ln x$ en $+\\infty$",
          "paragraphText": "• On factorise par $x$ : $2x - 3 - \\ln x = x\\left(2 - \\frac{3}{x} - \\frac{\\ln x}{x}\\right)$.\nOr $\\lim_{x \\to +\\infty} x = +\\infty$ et $\\lim_{x \\to +\\infty} \\left(2 - \\frac{3}{x} - \\frac{\\ln x}{x}\\right) = 2$.\nDonc $\\lim_{x \\to +\\infty} (2x - 3 - \\ln x) = +\\infty$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p04_q6",
            "type": "mcq",
            "prompt": "Que vaut $\\lim_{x \\to +\\infty} (\\ln x - 4x + 1)$ ?",
            "options": [
              "$+\\infty$",
              "$0$",
              "$-\\infty$",
              "$-4$"
            ],
            "correctAnswerIndex": 2,
            "wrongHints": [
              "$\\ln x$ tend bien vers $+\\infty$, mais $4x$ grandit beaucoup plus vite. Factorise par $x$ et regarde le signe de la parenthèse.",
              "Deux termes très grands ne se compensent pas forcément. Factorise par $x$ : $x\\left(\\frac{\\ln x}{x} - 4 + \\frac{1}{x}\\right)$.",
              null,
              "C'est la limite de la parenthèse une fois $x$ en facteur. N'oublie pas de la multiplier par $x$, qui tend vers $+\\infty$."
            ],
            "explanation": "$\\ln x - 4x + 1 = x\\left(\\frac{\\ln x}{x} - 4 + \\frac{1}{x}\\right)$ : la parenthèse tend vers $-4$ et $x$ vers $+\\infty$, donc la limite est $-\\infty$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier limites et étude de ln",
          "stepTheme": "Retenir : relier limites et étude de ln",
          "stepBadge": "Retenir : relier limites et étude de ln",
          "paragraphText": "Le logarithme croît moins vite que x.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p04_relier",
            "type": "match",
            "prompt": "Limites et étude de la fonction $\\ln$ : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$\\lim_{x \\to 0^+} \\ln x$",
                "right": "$-\\infty$"
              },
              {
                "left": "$\\lim_{x \\to +\\infty} \\frac{\\ln x}{x}$",
                "right": "$0$"
              },
              {
                "left": "$\\lim_{x \\to +\\infty} x\\ln\\left(1 + \\frac{2}{x}\\right)$",
                "right": "$2$"
              },
              {
                "left": "Tangente à la courbe de $\\ln$ en $1$",
                "right": "$y = x - 1$"
              }
            ],
            "explanation": "$\\ln x \\to -\\infty$ en $0^+$ : l'axe des ordonnées est asymptote. $\\frac{\\ln x}{x} \\to 0$ en $+\\infty$. $x\\ln\\left(1 + \\frac{2}{x}\\right) = 2 \\times \\frac{\\ln(1 + X)}{X}$ avec $X = \\frac{2}{x} \\to 0$ : limite $2$. La tangente en $1$ est $y = x - 1$, et $\\ln x \\leq x - 1$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p04_q1",
          "type": "mcq",
          "prompt": "Que vaut $\\lim_{x \\to 3^+} \\ln(x - 3)$ ?",
          "options": [
            "$-\\infty$",
            "$+\\infty$",
            "$0$",
            "$\\ln 3$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Quand $x \\to 3^+$, $x - 3 \\to 0^+$, et $\\ln X \\to -\\infty$ quand $X \\to 0^+$."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p04_q2",
          "type": "fill_words",
          "prompt": "La tangente à la courbe de $\\ln$ au point d'abscisse $e$ a pour équation ___.",
          "options": [
            "$y = \\frac{x}{e}$",
            "$y = x - 1$",
            "$y = \\frac{x}{e} + 1$",
            "$y = x - e$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "C'est la tangente au point d'abscisse $1$. Ici, le coefficient directeur est $\\ln'(e)$ : combien vaut-il ?",
            "Le coefficient directeur est bon. Développe jusqu'au bout $\\frac{1}{e}(x - e) + \\ln e$.",
            "Le coefficient directeur est $\\ln'(e)$, avec $\\ln'(x) = \\frac{1}{x}$. Vaut-il $1$ ?"
          ],
          "explanation": "$y = \\ln'(e)(x - e) + \\ln e = \\frac{1}{e}(x - e) + 1 = \\frac{x}{e}$."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p04_q3",
          "type": "fill_words",
          "prompt": "La limite de $\\frac{x + 5\\ln x}{x}$ quand $x$ tend vers $+\\infty$ vaut ___.",
          "options": [
            "$1$",
            "$0$",
            "$5$",
            "$+\\infty$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$\\frac{x + 5\\ln x}{x} = 1 + 5 \\times \\frac{\\ln x}{x}$, et $\\frac{\\ln x}{x} \\to 0$."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p04_q4",
          "type": "mcq",
          "prompt": "Que vaut $\\lim_{x \\to 0^+} (3 - 2x\\ln x)$ ?",
          "options": [
            "$3$",
            "$+\\infty$",
            "$-\\infty$",
            "$1$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$x\\ln x \\to 0$ quand $x \\to 0^+$, donc $3 - 2x\\ln x \\to 3 - 0 = 3$."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p04_q5",
          "type": "true_false",
          "prompt": "On a $\\lim_{x \\to +\\infty} x\\ln\\left(1 + \\frac{5}{x}\\right) = 5$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : avec $h = \\frac{5}{x}$, l'expression vaut $5 \\times \\frac{\\ln(1 + h)}{h}$, qui tend vers $5 \\times 1 = 5$."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p04_q6",
          "type": "mcq",
          "prompt": "Que vaut $\\lim_{x \\to +\\infty} (\\ln x - 4x + 1)$ ?",
          "options": [
            "$+\\infty$",
            "$0$",
            "$-\\infty$",
            "$-4$"
          ],
          "correctAnswerIndex": 2,
          "wrongHints": [
            "$\\ln x$ tend bien vers $+\\infty$, mais $4x$ grandit beaucoup plus vite. Factorise par $x$ et regarde le signe de la parenthèse.",
            "Deux termes très grands ne se compensent pas forcément. Factorise par $x$ : $x\\left(\\frac{\\ln x}{x} - 4 + \\frac{1}{x}\\right)$.",
            null,
            "C'est la limite de la parenthèse une fois $x$ en facteur. N'oublie pas de la multiplier par $x$, qui tend vers $+\\infty$."
          ],
          "explanation": "$\\ln x - 4x + 1 = x\\left(\\frac{\\ln x}{x} - 4 + \\frac{1}{x}\\right)$ : la parenthèse tend vers $-4$ et $x$ vers $+\\infty$, donc la limite est $-\\infty$."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p04_relier",
          "type": "match",
          "prompt": "Limites et étude de la fonction $\\ln$ : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$\\lim_{x \\to 0^+} \\ln x$",
              "right": "$-\\infty$"
            },
            {
              "left": "$\\lim_{x \\to +\\infty} \\frac{\\ln x}{x}$",
              "right": "$0$"
            },
            {
              "left": "$\\lim_{x \\to +\\infty} x\\ln\\left(1 + \\frac{2}{x}\\right)$",
              "right": "$2$"
            },
            {
              "left": "Tangente à la courbe de $\\ln$ en $1$",
              "right": "$y = x - 1$"
            }
          ],
          "explanation": "$\\ln x \\to -\\infty$ en $0^+$ : l'axe des ordonnées est asymptote. $\\frac{\\ln x}{x} \\to 0$ en $+\\infty$. $x\\ln\\left(1 + \\frac{2}{x}\\right) = 2 \\times \\frac{\\ln(1 + X)}{X}$ avec $X = \\frac{2}{x} \\to 0$ : limite $2$. La tangente en $1$ est $y = x - 1$, et $\\ln x \\leq x - 1$."
        }
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l05_logarithmes_p05",
      "order": 5,
      "title": "Dérivées de ln u et primitive de u'/u",
      "summary": "(ln u)' = u'/u ; une primitive de u'/u est ln|u|.",
      "conceptExplanation": "Dérivées de $\\ln u$ et $\\ln|u|$ :\n- Si $u$ est une fonction dérivable et strictement positive sur un intervalle $I$, alors la fonction $\\ln u$ est dérivable sur $I$ et $(\\ln u)' = \\frac{u'}{u}$.\n- Si $u$ est une fonction dérivable et ne s'annulant pas sur un intervalle $I$, alors la fonction $\\ln|u|$ est dérivable sur $I$ et $(\\ln|u|)' = \\frac{u'}{u}$.\nPrimitive de $\\frac{u'}{u}$ : si $u$ est une fonction dérivable sur un intervalle $I$, ne s'annulant pas sur $I$, alors une primitive sur $I$ de la fonction $\\frac{u'}{u}$ est la fonction $\\ln|u|$.\nRemarque : $\\ln|u| = \\ln u$ si $u > 0$ sur $I$ ; $\\ln|u| = \\ln(-u)$ si $u < 0$ sur $I$.",
      "keyRule": "(ln u)' = u'/u. Primitive de u'/u : ln|u|. On reconnaît la forme u'/u pour primitiver.",
      "formulas": [
        {
          "name": "Dérivée de ln u",
          "formula": "(\\ln u)' = \\frac{u'}{u},\\quad (\\ln|u|)' = \\frac{u'}{u}",
          "note": "u dérivable, strictement positive pour ln u, ne s'annulant pas pour ln|u|."
        },
        {
          "name": "Primitive de u'/u",
          "formula": "\\int \\frac{u'}{u}\\,dx = \\ln|u| + c",
          "note": "u dérivable et ne s'annulant pas sur I."
        }
      ],
      "workedExample": {
        "title": "La dérivée de $\\ln(x^2 + 1)$",
        "statement": "Précise l'ensemble de dérivabilité, puis détermine la dérivée de $f(x) = \\ln(x^2 + 1)$.",
        "methodSteps": [
          "Le polynôme $u(x) = x^2 + 1$ est strictement positif et dérivable sur $\\mathbb{R}$.",
          "Donc $f$ est dérivable sur $\\mathbb{R}$ et $f'(x) = \\frac{u'(x)}{u(x)} = \\frac{2x}{x^2+1}$."
        ],
        "conclusion": "$f$ est dérivable sur $\\mathbb{R}$ et $f'(x) = \\frac{2x}{x^2+1}$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La dérivée de ln u",
          "stepTheme": "La dérivée de ln u",
          "stepBadge": "La dérivée de ln u",
          "paragraphText": "• Si $u$ est dérivable et strictement positive sur $I$, alors $\\ln u$ est dérivable sur $I$ et $(\\ln u)' = \\frac{u'}{u}$.\nSi $u$ est dérivable et ne s'annule pas sur $I$, alors $\\ln|u|$ est dérivable sur $I$ et $(\\ln|u|)' = \\frac{u'}{u}$.\nC'est la dérivée composée : on dérive $u$, puis on divise par $u$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p05_q1",
            "type": "true_false",
            "prompt": "Sur $]0 ; +\\infty[$, la dérivée de $x \\mapsto \\ln(5x)$ est $x \\mapsto \\frac{5}{x}$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : avec $u = 5x$ et $u' = 5$, $\\frac{u'}{u} = \\frac{5}{5x} = \\frac{1}{x}$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "La dérivée de $\\ln(x^2 + 1)$",
          "stepTheme": "La dérivée de $\\ln(x^2 + 1)$",
          "stepBadge": "La dérivée de $\\ln(x^2 + 1)$",
          "paragraphText": "• Soit $f(x) = \\ln(x^2 + 1)$. Le polynôme $u(x) = x^2 + 1$ est strictement positif et dérivable sur $\\mathbb{R}$.\nDonc $f$ est dérivable sur $\\mathbb{R}$ et $f'(x) = \\frac{2x}{x^2+1}$.\nDe même, pour $f(x) = \\ln|2x - 1|$ : $f$ est dérivable sur $]-\\infty ; \\frac{1}{2}[$ et sur $]\\frac{1}{2} ; +\\infty[$ et $f'(x) = \\frac{2}{2x-1}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p05_q2",
            "type": "fill_words",
            "prompt": "Sur $\\mathbb{R}$, la dérivée de $f(x) = \\ln(x^4 + 3)$ est $f'(x)$ = ___.",
            "options": [
              "$\\frac{4x^3}{x^4+3}$",
              "$\\frac{1}{x^4+3}$",
              "$\\frac{4}{x^4+3}$",
              "$\\frac{4x^3}{(x^4+3)^2}$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$(\\ln u)' = \\frac{u'}{u}$ avec $u = x^4 + 3$ et $u' = 4x^3$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "La dérivée de $\\ln|2x - 1|$",
          "stepTheme": "La dérivée de $\\ln|2x - 1|$",
          "stepBadge": "La dérivée de $\\ln|2x - 1|$",
          "paragraphText": "• Soit $f(x) = \\ln|2x - 1|$. On a $2x - 1 \\neq 0$ pour $x \\neq \\frac{1}{2}$.\nLa fonction $f$ est dérivable sur $]-\\infty ; \\frac{1}{2}[$ et sur $]\\frac{1}{2} ; +\\infty[$ et, pour tout $x \\in \\mathbb{R} \\setminus \\{\\frac{1}{2}\\}$, $f'(x) = \\frac{2}{2x-1}$.\nLa valeur absolue ne change pas la formule : $(\\ln|u|)' = \\frac{u'}{u}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p05_q3",
            "type": "mcq",
            "prompt": "Sur quel ensemble $f(x) = \\ln|3x + 6|$ est-elle dérivable, et que vaut $f'(x)$ ?",
            "options": [
              "Sur $\\mathbb{R} \\setminus \\{-2\\}$ et $f'(x) = \\frac{3}{3x+6}$",
              "Sur $\\mathbb{R}$ et $f'(x) = \\frac{3}{3x+6}$",
              "Sur $\\mathbb{R} \\setminus \\{-2\\}$ et $f'(x) = \\frac{1}{3x+6}$",
              "Sur $]0 ; +\\infty[$ et $f'(x) = \\frac{3}{3x+6}$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$3x + 6$ s'annule en $-2$ : $f$ est dérivable sur $\\mathbb{R} \\setminus \\{-2\\}$ et $f'(x) = \\frac{u'}{u} = \\frac{3}{3x+6}$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "definition",
          "stepTitle": "Une primitive de $\\frac{u'}{u}$",
          "stepTheme": "Une primitive de $\\frac{u'}{u}$",
          "stepBadge": "Une primitive de $\\frac{u'}{u}$",
          "paragraphText": "• Si $u$ est dérivable sur $I$ et ne s'annule pas sur $I$, alors une primitive sur $I$ de $\\frac{u'}{u}$ est $\\ln|u|$.\nExemples : une primitive sur $]-\\infty ; 0[$ de $x \\mapsto \\frac{1}{x}$ est $x \\mapsto \\ln|x| = \\ln(-x)$ (car $x < 0$).\nUne primitive sur $\\mathbb{R}$ de $f(x) = \\frac{4x^3}{x^4+2}$ est $F(x) = \\ln(x^4+2)$ (car $x^4 + 2 > 0$).",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p05_q4",
            "type": "fill_words",
            "prompt": "Une primitive sur $\\mathbb{R}$ de $f(x) = \\frac{2x}{x^2+5}$ est ___.",
            "options": ["$\\ln(x^2+5)$","$\\frac{1}{x^2+5}$","$2\\ln(x^2+5)$","$\\ln(2x)$"],
            "correctAnswerIndex": 0,
            "explanation": "$f = \\frac{u'}{u}$ avec $u = x^2 + 5 > 0$ et $u' = 2x$ : une primitive est $\\ln(x^2 + 5)$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Une primitive de $2x - 7 + \\frac{4}{x-9}$",
          "stepTheme": "Une primitive de $2x - 7 + \\frac{4}{x-9}$",
          "stepBadge": "Une primitive de $2x - 7 + \\frac{4}{x-9}$",
          "paragraphText": "• Soit $f(x) = 2x - 7 + \\frac{4}{x-9}$ sur $K = ]9 ; +\\infty[$.\nOn primitive terme à terme : $2x \\mapsto x^2$ ; $-7 \\mapsto -7x$ ; $\\frac{4}{x-9} \\mapsto 4\\ln|x - 9|$ (forme $\\frac{u'}{u}$ avec $u(x) = x - 9$).\nDonc $f$ admet pour primitive $F(x) = x^2 - 7x + 4\\ln|x - 9|$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p05_q5",
            "type": "mcq",
            "prompt": "Quelle est une primitive sur $]2 ; +\\infty[$ de $f(x) = 4x + 1 + \\frac{3}{x-2}$ ?",
            "options": ["$2x^2 + x + 3\\ln|x - 2|$","$2x^2 + x + \\ln|x - 2|$","$4x^2 + x + 3\\ln|x - 2|$","$2x^2 - x + 3\\ln|x - 2|$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Vérifie en dérivant : la dérivée de $\\ln|x - 2|$ est $\\frac{1}{x-2}$. Il manque un facteur.",
              "Vérifie en dérivant : la dérivée de $4x^2$ est-elle $4x$ ?",
              "Regarde le terme $+1$ de $f$ : quelle est sa primitive, avec quel signe ?"
            ],
            "explanation": "Terme à terme : $4x \\mapsto 2x^2$, $1 \\mapsto x$, $\\frac{3}{x-2} \\mapsto 3\\ln|x-2|$ (forme $\\frac{u'}{u}$ avec $u(x) = x - 2$)."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "L'étude de $f(x) = \\frac{1 + \\ln x}{1 - \\ln x}$",
          "stepTheme": "L'étude de $f(x) = \\frac{1 + \\ln x}{1 - \\ln x}$",
          "stepBadge": "L'étude de $f(x) = \\frac{1 + \\ln x}{1 - \\ln x}$",
          "paragraphText": "• Soit $f(x) = \\frac{1 + \\ln x}{1 - \\ln x}$ , définie pour $x > 0$ et $x \\neq e$ (car $\\ln e = 1$). $f$ est dérivable sur $]0 ; e[$ et sur $]e ; +\\infty[$, et $f'(x) = \\frac{2}{x(1 - \\ln x)^2}$.\nComme $f'(x) > 0$ sur ces deux intervalles, $f$ est strictement croissante sur $]0 ; e[$ et sur $]e ; +\\infty[$.\nLe tableau de variation : $f$ croît de $-1$ à $+\\infty$ sur $]0 ; e[$, puis de $-\\infty$ à $-1$ sur $]e ; +\\infty[$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p05_q6",
            "type": "mcq",
            "prompt": "Que vaut la dérivée de $g(x) = \\frac{\\ln x + 2}{\\ln x - 1}$ sur $]e ; +\\infty[$ ?",
            "options": [
              "$-\\frac{3}{x(\\ln x - 1)^2}$",
              "$\\frac{3}{x(\\ln x - 1)^2}$",
              "$\\frac{2\\ln x + 1}{x(\\ln x - 1)^2}$",
              "$-\\frac{3}{(\\ln x - 1)^2}$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Vérifie l'ordre dans la formule : on commence par $u'v$, puis on soustrait $uv'$.",
              "Au numérateur, tu as additionné. La dérivée d'un quotient a un signe $-$ entre $u'v$ et $uv'$.",
              "Les dérivées de $\\ln x + 2$ et de $\\ln x - 1$ valent toutes les deux $\\frac{1}{x}$ : ce $\\frac{1}{x}$ a disparu."
            ],
            "explanation": "$g'(x) = \\frac{\\frac{1}{x}(\\ln x - 1) - \\frac{1}{x}(\\ln x + 2)}{(\\ln x - 1)^2} = -\\frac{3}{x(\\ln x - 1)^2}$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier ln u et u'/u",
          "stepTheme": "Retenir : relier ln u et u'/u",
          "stepBadge": "Retenir : relier ln u et u'/u",
          "paragraphText": "On reconnaît la forme u'/u pour trouver une primitive.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p05_relier",
            "type": "match",
            "prompt": "Dérivées de $\\ln u$ et primitives de $\\frac{u'}{u}$ : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$(\\ln(x^2 + 1))'$",
                "right": "$\\frac{2x}{x^2 + 1}$"
              },
              {
                "left": "$(\\ln|2x - 1|)'$",
                "right": "$\\frac{2}{2x - 1}$"
              },
              {
                "left": "Primitives de $\\frac{u'}{u}$",
                "right": "$\\ln|u| + c$"
              },
              {
                "left": "Primitive de $2x - 7 + \\frac{4}{x - 9}$ sur $]9 ; +\\infty[$",
                "right": "$x^2 - 7x + 4\\ln(x - 9)$"
              }
            ],
            "explanation": "$(\\ln u)' = \\frac{u'}{u}$, même avec une valeur absolue : $(\\ln|2x - 1|)' = \\frac{2}{2x - 1}$. Réciproquement, $\\frac{u'}{u}$ a pour primitives $\\ln|u| + c$. On primitive terme à terme : $x^2 - 7x + 4\\ln(x - 9)$, car $x - 9 > 0$ sur $]9 ; +\\infty[$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p05_q1",
          "type": "true_false",
          "prompt": "Sur $]0 ; +\\infty[$, la dérivée de $x \\mapsto \\ln(5x)$ est $x \\mapsto \\frac{5}{x}$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Faux : avec $u = 5x$ et $u' = 5$, $\\frac{u'}{u} = \\frac{5}{5x} = \\frac{1}{x}$."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p05_q2",
          "type": "fill_words",
          "prompt": "Sur $\\mathbb{R}$, la dérivée de $f(x) = \\ln(x^4 + 3)$ est $f'(x)$ = ___.",
          "options": [
            "$\\frac{4x^3}{x^4+3}$",
            "$\\frac{1}{x^4+3}$",
            "$\\frac{4}{x^4+3}$",
            "$\\frac{4x^3}{(x^4+3)^2}$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$(\\ln u)' = \\frac{u'}{u}$ avec $u = x^4 + 3$ et $u' = 4x^3$."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p05_q3",
          "type": "mcq",
          "prompt": "Sur quel ensemble $f(x) = \\ln|3x + 6|$ est-elle dérivable, et que vaut $f'(x)$ ?",
          "options": [
            "Sur $\\mathbb{R} \\setminus \\{-2\\}$ et $f'(x) = \\frac{3}{3x+6}$",
            "Sur $\\mathbb{R}$ et $f'(x) = \\frac{3}{3x+6}$",
            "Sur $\\mathbb{R} \\setminus \\{-2\\}$ et $f'(x) = \\frac{1}{3x+6}$",
            "Sur $]0 ; +\\infty[$ et $f'(x) = \\frac{3}{3x+6}$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$3x + 6$ s'annule en $-2$ : $f$ est dérivable sur $\\mathbb{R} \\setminus \\{-2\\}$ et $f'(x) = \\frac{u'}{u} = \\frac{3}{3x+6}$."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p05_q4",
          "type": "fill_words",
          "prompt": "Une primitive sur $\\mathbb{R}$ de $f(x) = \\frac{2x}{x^2+5}$ est ___.",
          "options": ["$\\ln(x^2+5)$","$\\frac{1}{x^2+5}$","$2\\ln(x^2+5)$","$\\ln(2x)$"],
          "correctAnswerIndex": 0,
          "explanation": "$f = \\frac{u'}{u}$ avec $u = x^2 + 5 > 0$ et $u' = 2x$ : une primitive est $\\ln(x^2 + 5)$."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p05_q5",
          "type": "mcq",
          "prompt": "Quelle est une primitive sur $]2 ; +\\infty[$ de $f(x) = 4x + 1 + \\frac{3}{x-2}$ ?",
          "options": ["$2x^2 + x + 3\\ln|x - 2|$","$2x^2 + x + \\ln|x - 2|$","$4x^2 + x + 3\\ln|x - 2|$","$2x^2 - x + 3\\ln|x - 2|$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Vérifie en dérivant : la dérivée de $\\ln|x - 2|$ est $\\frac{1}{x-2}$. Il manque un facteur.",
            "Vérifie en dérivant : la dérivée de $4x^2$ est-elle $4x$ ?",
            "Regarde le terme $+1$ de $f$ : quelle est sa primitive, avec quel signe ?"
          ],
          "explanation": "Terme à terme : $4x \\mapsto 2x^2$, $1 \\mapsto x$, $\\frac{3}{x-2} \\mapsto 3\\ln|x-2|$ (forme $\\frac{u'}{u}$ avec $u(x) = x - 2$)."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p05_q6",
          "type": "mcq",
          "prompt": "Que vaut la dérivée de $g(x) = \\frac{\\ln x + 2}{\\ln x - 1}$ sur $]e ; +\\infty[$ ?",
          "options": [
            "$-\\frac{3}{x(\\ln x - 1)^2}$",
            "$\\frac{3}{x(\\ln x - 1)^2}$",
            "$\\frac{2\\ln x + 1}{x(\\ln x - 1)^2}$",
            "$-\\frac{3}{(\\ln x - 1)^2}$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Vérifie l'ordre dans la formule : on commence par $u'v$, puis on soustrait $uv'$.",
            "Au numérateur, tu as additionné. La dérivée d'un quotient a un signe $-$ entre $u'v$ et $uv'$.",
            "Les dérivées de $\\ln x + 2$ et de $\\ln x - 1$ valent toutes les deux $\\frac{1}{x}$ : ce $\\frac{1}{x}$ a disparu."
          ],
          "explanation": "$g'(x) = \\frac{\\frac{1}{x}(\\ln x - 1) - \\frac{1}{x}(\\ln x + 2)}{(\\ln x - 1)^2} = -\\frac{3}{x(\\ln x - 1)^2}$."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p05_relier",
          "type": "match",
          "prompt": "Dérivées de $\\ln u$ et primitives de $\\frac{u'}{u}$ : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$(\\ln(x^2 + 1))'$",
              "right": "$\\frac{2x}{x^2 + 1}$"
            },
            {
              "left": "$(\\ln|2x - 1|)'$",
              "right": "$\\frac{2}{2x - 1}$"
            },
            {
              "left": "Primitives de $\\frac{u'}{u}$",
              "right": "$\\ln|u| + c$"
            },
            {
              "left": "Primitive de $2x - 7 + \\frac{4}{x - 9}$ sur $]9 ; +\\infty[$",
              "right": "$x^2 - 7x + 4\\ln(x - 9)$"
            }
          ],
          "explanation": "$(\\ln u)' = \\frac{u'}{u}$, même avec une valeur absolue : $(\\ln|2x - 1|)' = \\frac{2}{2x - 1}$. Réciproquement, $\\frac{u'}{u}$ a pour primitives $\\ln|u| + c$. On primitive terme à terme : $x^2 - 7x + 4\\ln(x - 9)$, car $x - 9 > 0$ sur $]9 ; +\\infty[$."
        }
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l05_logarithmes_p06",
      "order": 6,
      "title": "Logarithme de base a et applications",
      "summary": "log_a(x) = ln x / ln a ; le logarithme résout les inéquations exponentielles et modélise l'évolution des recettes.",
      "conceptExplanation": "Définition : on appelle fonction logarithme de base $a$ (avec $a > 0$ et $a \\neq 1$), notée $\\log_a$, la fonction définie sur $]0 ; +\\infty[$ par $\\log_a(x) = \\frac{\\ln(x)}{\\ln(a)}$.\nRemarques :\n- La fonction logarithme décimal, notée $\\log$, est définie sur $]0 ; +\\infty[$ par $\\log x = \\frac{\\ln x}{\\ln 10}$.\n- Pour tout entier relatif $n$, $\\log(10^n) = n$.\n- $\\log_a(a) = 1$ ; $\\log(1) = 0$, $\\log(10) = 1$.\nApplication 1 (dépistage de la fièvre typhoïde) : après avoir examiné $n$ élèves, la probabilité d'avoir au moins un élève non atteint est $1 - (0{,}325)^n$. On cherche le nombre minimum $n$ tel que cette probabilité soit supérieure à $98\\%$ : $1 - (0{,}325)^n > 0{,}98$ donne $(0{,}325)^n < 0{,}02$, soit $n\\ln(0{,}325) < \\ln(0{,}02)$ ; comme $\\ln(0{,}325) < 0$, on obtient $n > \\frac{\\ln(0{,}02)}{\\ln(0{,}325)} \\approx 3{,}48$ : le nombre minimum est $n = 4$.\nApplication 2 (recettes de l'entreprise) : pour $x \\geq 1$, $r(x) = 3x - x\\ln\\left(\\frac{x}{2}\\right)$ (en millions de FCFA), où $x$ est le nombre de mois d'existence. On a $r'(x) = 2 - \\ln\\left(\\frac{x}{2}\\right)$ ; $r'(x) > 0 \\iff x < 2e^2$. Donc $r$ est strictement croissante sur $[1 ; 2e^2[$ et strictement décroissante sur $]2e^2 ; +\\infty[$. Comme $14 < 2e^2 < 15$, l'entreprise enregistrera une baisse de ses recettes à partir de son $15$ème mois d'existence.",
      "keyRule": "log_a(x) = ln x / ln a. Le logarithme permet de résoudre les inéquations du type a^n < b.",
      "formulas": [
        {
          "name": "Logarithme de base a",
          "formula": "\\log_a(x) = \\frac{\\ln x}{\\ln a} \\quad (a > 0,\\ a \\neq 1,\\ x > 0)",
          "note": "Le logarithme décimal est log x = ln x / ln 10."
        }
      ],
      "workedExample": {
        "title": "Le mois de la baisse des recettes",
        "statement": "Les recettes mensuelles d'une entreprise (en millions de FCFA) sont modélisées par $r(x) = 3x - x\\ln\\left(\\frac{x}{2}\\right)$ pour $x \\geq 1$ (nombre de mois d'existence). À partir de quel mois les recettes baissent-elles ?",
        "methodSteps": [
          "On étudie le sens de variation de $r$ : $r'(x) = 2 - \\ln\\left(\\frac{x}{2}\\right)$.",
          "$r'(x) > 0 \\iff \\ln\\left(\\frac{x}{2}\\right) < 2 \\iff x < 2e^2$.",
          "Donc $r$ est croissante sur $[1 ; 2e^2[$ et décroissante sur $]2e^2 ; +\\infty[$.",
          "Comme $14 < 2e^2 < 15$, la baisse commence à partir du $15$ème mois."
        ],
        "conclusion": "L'entreprise enregistrera une baisse de ses recettes à partir de son 15ème mois d'existence."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Le logarithme de base a",
          "stepTheme": "Le logarithme de base a",
          "stepBadge": "Le logarithme de base a",
          "paragraphText": "• On appelle fonction logarithme de base $a$ (avec $a > 0$ et $a \\neq 1$), notée $\\log_a$, la fonction définie sur $]0 ; +\\infty[$ par $\\log_a(x) = \\frac{\\ln(x)}{\\ln(a)}$.\nLa fonction logarithme décimal, notée $\\log$, est définie par $\\log x = \\frac{\\ln x}{\\ln 10}$.\nOn a $\\log_a(a) = 1$, $\\log(1) = 0$ et $\\log(10) = 1$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p06_q1",
            "type": "true_false",
            "prompt": "On a $\\log_2(32) = 5$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : $\\log_2(32) = \\frac{\\ln 32}{\\ln 2} = \\frac{5\\ln 2}{\\ln 2} = 5$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "Le logarithme décimal",
          "stepTheme": "Le logarithme décimal",
          "stepBadge": "Le logarithme décimal",
          "paragraphText": "• Le logarithme décimal est $\\log x = \\frac{\\ln x}{\\ln 10}$.\nPour tout entier relatif $n$, $\\log(10^n) = n$ : par exemple $\\log(1000) = 3$ et $\\log(0{,}01) = -2$.\nOn a aussi $\\log(1) = 0$ et $\\log(10) = 1$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p06_q2",
            "type": "fill_words",
            "prompt": "Le logarithme décimal $\\log(0{,}0001)$ vaut ___.",
            "options": [
              "$-4$",
              "$4$",
              "$-3$",
              "$0{,}4$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$0{,}0001 = 10^{-4}$ et $\\log(10^n) = n$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "methode",
          "stepTitle": "Résoudre une inéquation exponentielle avec ln",
          "stepTheme": "Résoudre une inéquation exponentielle avec ln",
          "stepBadge": "Résoudre une inéquation exponentielle avec ln",
          "paragraphText": "• Situation : la probabilité d'avoir au moins un élève non atteint de la fièvre typhoïde après avoir examiné $n$ élèves est $1 - (0{,}325)^n$.\nOn cherche le nombre minimum $n$ tel que cette probabilité soit supérieure à $98\\%$ : $1 - (0{,}325)^n > 0{,}98$ donne $(0{,}325)^n < 0{,}02$.\nEn prenant le logarithme : $n\\ln(0{,}325) < \\ln(0{,}02)$ ; comme $\\ln(0{,}325) < 0$, on divise en changeant le sens : $n > \\frac{\\ln(0{,}02)}{\\ln(0{,}325)} \\approx 3{,}48$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p06_q3",
            "type": "mcq",
            "prompt": "On répète $n$ fois une expérience. La probabilité d'obtenir au moins un succès est $1 - (0{,}6)^n$. Quel est le plus petit $n$ pour que cette probabilité dépasse $0{,}95$ ?",
            "options": [
              "$5$",
              "$6$",
              "$7$",
              "$2$"
            ],
            "correctAnswerIndex": 1,
            "wrongHints": [
              "Vérifie : $(0{,}6)^5 \\approx 0{,}078$. Est-ce plus petit que $0{,}05$ ?",
              null,
              "Cette valeur convient, mais est-ce la plus petite ? Calcule $\\frac{\\ln(0{,}05)}{\\ln(0{,}6)}$.",
              "Vérifie : $1 - (0{,}6)^2 = 0{,}64$. On veut dépasser $0{,}95$ : écris $(0{,}6)^n < 0{,}05$ et prends le logarithme."
            ],
            "explanation": "$(0{,}6)^n < 0{,}05$ donne $n > \\frac{\\ln(0{,}05)}{\\ln(0{,}6)} \\approx 5{,}86$ : le plus petit entier est $6$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "La dérivée des recettes $r$",
          "stepTheme": "La dérivée des recettes $r$",
          "stepBadge": "La dérivée des recettes $r$",
          "paragraphText": "• Les recettes de l'entreprise sont modélisées par $r(x) = 3x - x\\ln\\left(\\frac{x}{2}\\right)$ pour $x \\geq 1$.\nOn calcule $r'(x) = 3 - \\left[\\ln\\left(\\frac{x}{2}\\right) + 1\\right] = 2 - \\ln\\left(\\frac{x}{2}\\right)$.\nOn a $r(1) = 3 - \\ln\\left(\\frac{1}{2}\\right) = 3 + \\ln 2$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p06_q4",
            "type": "fill_words",
            "prompt": "Pour $r(x) = 5x - x\\ln\\left(\\frac{x}{4}\\right)$, la dérivée $r'(x)$ vaut ___.",
            "options": [
              "$4 - \\ln\\frac{x}{4}$",
              "$5 - \\ln\\frac{x}{4}$",
              "$6 - \\ln\\frac{x}{4}$",
              "$5 - \\frac{4}{x}$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$r'(x) = 5 - \\left[\\ln\\left(\\frac{x}{4}\\right) + x \\times \\frac{1}{x}\\right] = 4 - \\ln\\left(\\frac{x}{4}\\right)$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "methode",
          "stepTitle": "Le sens de variation des recettes",
          "stepTheme": "Le sens de variation des recettes",
          "stepBadge": "Le sens de variation des recettes",
          "paragraphText": "• $r'(x) > 0 \\iff \\ln\\left(\\frac{x}{2}\\right) < 2 \\iff \\frac{x}{2} < e^2 \\iff x < 2e^2$.\nDonc $r$ est strictement croissante sur $[1 ; 2e^2[$ et strictement décroissante sur $]2e^2 ; +\\infty[$.\nComme $14 < 2e^2 < 15$ (car $2e^2 \\approx 14{,}78$), la baisse des recettes commence à partir du $15$ème mois.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p06_q5",
            "type": "mcq",
            "prompt": "Au mois numéro $x$, les recettes d'une entreprise sont $r(x)$, avec $r'(x) = 1 - \\ln\\left(\\frac{x}{3}\\right)$. À partir de quel mois baissent-elles ? (On donne $e \\approx 2{,}718$.)",
            "options": [
              "À partir du $8$ème mois",
              "À partir du $9$ème mois",
              "À partir du $3$ème mois",
              "À partir du $4$ème mois"
            ],
            "correctAnswerIndex": 1,
            "wrongHints": [
              "Le maximum est atteint pour $x = 3e$. Calcule cette valeur : le mois $8$ est-il avant ou après ?",
              null,
              "Pour $x = 3$, $\\ln\\left(\\frac{x}{3}\\right) = 0$, donc $r'(3) = 1$ : les recettes montent-elles ou baissent-elles ?",
              "Résous $\\ln\\left(\\frac{x}{3}\\right) = 1$ : cela donne $\\frac{x}{3} = e$, et pas $x = 3 + 1$."
            ],
            "explanation": "$r'(x) > 0$ équivaut à $\\frac{x}{3} < e$, soit $x < 3e \\approx 8{,}15$. Les recettes montent jusque-là, puis baissent : la baisse commence à partir du $9$ème mois."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Diviser par un logarithme négatif change le sens",
          "stepTheme": "Diviser par un logarithme négatif change le sens",
          "stepBadge": "Diviser par un logarithme négatif change le sens",
          "paragraphText": "• Dans la situation du dépistage, on passe de $n\\ln(0{,}325) < \\ln(0{,}02)$ à $n > \\frac{\\ln(0{,}02)}{\\ln(0{,}325)}$ : le sens de l'inégalité change car $\\ln(0{,}325) < 0$.\nPiège : quand on divise une inégalité par un nombre négatif, on inverse le sens — et $\\ln$ d'un nombre entre $0$ et $1$ est négatif.\nVérification : $(0{,}325)^3 \\approx 0{,}034 > 0{,}02$ mais $(0{,}325)^4 \\approx 0{,}011 < 0{,}02$ : il faut bien $4$ élèves.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p06_q6",
            "type": "mcq",
            "prompt": "L'inégalité $n\\ln(0{,}7) < \\ln(0{,}1)$ équivaut à :",
            "options": [
              "$n > \\frac{\\ln(0{,}1)}{\\ln(0{,}7)}$",
              "$n < \\frac{\\ln(0{,}1)}{\\ln(0{,}7)}$",
              "$n > \\frac{\\ln(0{,}7)}{\\ln(0{,}1)}$",
              "$n < \\ln(0{,}1) - \\ln(0{,}7)$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$0 < 0{,}7 < 1$, donc $\\ln(0{,}7) < 0$ : en divisant par ce nombre négatif, le sens de l'inégalité s'inverse."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier logarithme de base a et applications",
          "stepTheme": "Retenir : relier logarithme de base a et applications",
          "stepBadge": "Retenir : relier logarithme de base a et applications",
          "paragraphText": "Tout logarithme se ramène au logarithme népérien.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l05_logarithmes_p06_relier",
            "type": "match",
            "prompt": "Logarithme de base $a$, dépistage ($n\\ln(0{,}325) < \\ln(0{,}02)$) et recettes $r(x) = 3x - x\\ln\\left(\\frac{x}{2}\\right)$ : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$\\log_a(x)$",
                "right": "$\\frac{\\ln x}{\\ln a}$"
              },
              {
                "left": "$\\log(10^n)$",
                "right": "$n$"
              },
              {
                "left": "Diviser par $\\ln(0{,}325)$",
                "right": "Inverse le sens, car $\\ln(0{,}325) < 0$"
              },
              {
                "left": "$r$ strictement croissante",
                "right": "Pour $x < 2e^2$"
              }
            ],
            "explanation": "$\\log_a(x) = \\frac{\\ln x}{\\ln a}$ ; le logarithme décimal vérifie $\\log(10^n) = n$. Comme $0{,}325 < 1$, $\\ln(0{,}325) < 0$ : diviser par ce nombre change le sens de l'inégalité. $r'(x) = 2 - \\ln\\left(\\frac{x}{2}\\right) > 0 \\iff x < 2e^2$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p06_q1",
          "type": "true_false",
          "prompt": "On a $\\log_2(32) = 5$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : $\\log_2(32) = \\frac{\\ln 32}{\\ln 2} = \\frac{5\\ln 2}{\\ln 2} = 5$."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p06_q2",
          "type": "fill_words",
          "prompt": "Le logarithme décimal $\\log(0{,}0001)$ vaut ___.",
          "options": [
            "$-4$",
            "$4$",
            "$-3$",
            "$0{,}4$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$0{,}0001 = 10^{-4}$ et $\\log(10^n) = n$."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p06_q3",
          "type": "mcq",
          "prompt": "On répète $n$ fois une expérience. La probabilité d'obtenir au moins un succès est $1 - (0{,}6)^n$. Quel est le plus petit $n$ pour que cette probabilité dépasse $0{,}95$ ?",
          "options": [
            "$5$",
            "$6$",
            "$7$",
            "$2$"
          ],
          "correctAnswerIndex": 1,
          "wrongHints": [
            "Vérifie : $(0{,}6)^5 \\approx 0{,}078$. Est-ce plus petit que $0{,}05$ ?",
            null,
            "Cette valeur convient, mais est-ce la plus petite ? Calcule $\\frac{\\ln(0{,}05)}{\\ln(0{,}6)}$.",
            "Vérifie : $1 - (0{,}6)^2 = 0{,}64$. On veut dépasser $0{,}95$ : écris $(0{,}6)^n < 0{,}05$ et prends le logarithme."
          ],
          "explanation": "$(0{,}6)^n < 0{,}05$ donne $n > \\frac{\\ln(0{,}05)}{\\ln(0{,}6)} \\approx 5{,}86$ : le plus petit entier est $6$."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p06_q4",
          "type": "fill_words",
          "prompt": "Pour $r(x) = 5x - x\\ln\\left(\\frac{x}{4}\\right)$, la dérivée $r'(x)$ vaut ___.",
          "options": [
            "$4 - \\ln\\frac{x}{4}$",
            "$5 - \\ln\\frac{x}{4}$",
            "$6 - \\ln\\frac{x}{4}$",
            "$5 - \\frac{4}{x}$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$r'(x) = 5 - \\left[\\ln\\left(\\frac{x}{4}\\right) + x \\times \\frac{1}{x}\\right] = 4 - \\ln\\left(\\frac{x}{4}\\right)$."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p06_q5",
          "type": "mcq",
          "prompt": "Au mois numéro $x$, les recettes d'une entreprise sont $r(x)$, avec $r'(x) = 1 - \\ln\\left(\\frac{x}{3}\\right)$. À partir de quel mois baissent-elles ? (On donne $e \\approx 2{,}718$.)",
          "options": [
            "À partir du $8$ème mois",
            "À partir du $9$ème mois",
            "À partir du $3$ème mois",
            "À partir du $4$ème mois"
          ],
          "correctAnswerIndex": 1,
          "wrongHints": [
            "Le maximum est atteint pour $x = 3e$. Calcule cette valeur : le mois $8$ est-il avant ou après ?",
            null,
            "Pour $x = 3$, $\\ln\\left(\\frac{x}{3}\\right) = 0$, donc $r'(3) = 1$ : les recettes montent-elles ou baissent-elles ?",
            "Résous $\\ln\\left(\\frac{x}{3}\\right) = 1$ : cela donne $\\frac{x}{3} = e$, et pas $x = 3 + 1$."
          ],
          "explanation": "$r'(x) > 0$ équivaut à $\\frac{x}{3} < e$, soit $x < 3e \\approx 8{,}15$. Les recettes montent jusque-là, puis baissent : la baisse commence à partir du $9$ème mois."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p06_q6",
          "type": "mcq",
          "prompt": "L'inégalité $n\\ln(0{,}7) < \\ln(0{,}1)$ équivaut à :",
          "options": [
            "$n > \\frac{\\ln(0{,}1)}{\\ln(0{,}7)}$",
            "$n < \\frac{\\ln(0{,}1)}{\\ln(0{,}7)}$",
            "$n > \\frac{\\ln(0{,}7)}{\\ln(0{,}1)}$",
            "$n < \\ln(0{,}1) - \\ln(0{,}7)$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$0 < 0{,}7 < 1$, donc $\\ln(0{,}7) < 0$ : en divisant par ce nombre négatif, le sens de l'inégalité s'inverse."
        },
        {
          "id": "terminale_c_maths_numerique_l05_logarithmes_p06_relier",
          "type": "match",
          "prompt": "Logarithme de base $a$, dépistage ($n\\ln(0{,}325) < \\ln(0{,}02)$) et recettes $r(x) = 3x - x\\ln\\left(\\frac{x}{2}\\right)$ : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$\\log_a(x)$",
              "right": "$\\frac{\\ln x}{\\ln a}$"
            },
            {
              "left": "$\\log(10^n)$",
              "right": "$n$"
            },
            {
              "left": "Diviser par $\\ln(0{,}325)$",
              "right": "Inverse le sens, car $\\ln(0{,}325) < 0$"
            },
            {
              "left": "$r$ strictement croissante",
              "right": "Pour $x < 2e^2$"
            }
          ],
          "explanation": "$\\log_a(x) = \\frac{\\ln x}{\\ln a}$ ; le logarithme décimal vérifie $\\log(10^n) = n$. Comme $0{,}325 < 1$, $\\ln(0{,}325) < 0$ : diviser par ce nombre change le sens de l'inégalité. $r'(x) = 2 - \\ln\\left(\\frac{x}{2}\\right) > 0 \\iff x < 2e^2$."
        }
      ]
    }
  ]
};
