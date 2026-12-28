import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Leçon 07 : Fonction exponentielle et fonction puissance » (format v2 : mini-leçons de 5 à 8 étapes). Contenu vérifié : dans le livre 2025-2026, cette leçon est numérotée « Leçon 6 ».
// Source : https://lyc.ecole-ci.org/course/view.php?id=2850
export const MATHS_TLE_CD_L07_EXPONENTIELLE: CurriculumChapter = {
  "id": "terminale_c_maths_numerique_l07_exponentielle",
  "subjectId": "maths",
  "gradeLevel": "terminale_c",
  "alsoForGrades": [
    "terminale_d"
  ],
  "order": 7,
  "title": "Leçon 7 : Fonction exponentielle et fonction puissance",
  "summary": "Fonction exponentielle népérienne (réciproque de ln), équations et inéquations, limites et étude, dérivées et primitives de e^u, exponentielle de base a, fonctions puissances et croissances comparées.",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=2850",
  "points": [
    {
      "id": "terminale_c_maths_numerique_l07_exponentielle_p01",
      "order": 1,
      "title": "Définition et propriétés algébriques de exp",
      "summary": "exp est la réciproque de ln : e^x = y ⟺ x = ln y ; elle transforme les sommes en produits.",
      "conceptExplanation": "On appelle fonction exponentielle népérienne, notée $\\exp$, la bijection réciproque de la fonction logarithme népérien.\nPour tout nombre réel $x$, le nombre $\\exp(x)$ se note également $e^x$ : $\\exp(x) = e^x$.\nConséquences :\n- La fonction exponentielle est définie sur $\\mathbb{R}$.\n- Pour tout réel $x$ et tout réel strictement positif $y$ : $e^x = y \\iff x = \\ln y$.\n- Pour tout réel $x$, $e^x > 0$.\n- $e^0 = 1$ ; $e^1 = e$.\n- Pour tout $x \\in ]0 ; +\\infty[$, $e^{\\ln x} = x$.\n- Pour tout réel $y$, $\\ln(e^y) = y$.\n- La fonction exponentielle est strictement croissante sur $\\mathbb{R}$.\nPropriétés algébriques : pour tous réels $a$ et $b$ et tout rationnel $r$ : $e^a \\times e^b = e^{a+b}$ ; $e^{-b} = \\frac{1}{e^b}$ ; $\\frac{e^a}{e^b} = e^{a-b}$ ; $(e^a)^r = e^{a \\times r}$.",
      "keyRule": "e^x = y ⟺ x = ln y. e^{a+b} = e^a·e^b ; e^{a−b} = e^a/e^b ; (e^a)^r = e^{ar}. e^x > 0 toujours.",
      "formulas": [
        {
          "name": "Exponentielle et logarithme réciproques",
          "formula": "e^x = y \\iff x = \\ln y,\\quad e^{\\ln x} = x,\\quad \\ln(e^y) = y",
          "note": "exp est la bijection réciproque de ln."
        },
        {
          "name": "Propriétés algébriques",
          "formula": "e^a \\times e^b = e^{a+b},\\quad \\frac{e^a}{e^b} = e^{a-b},\\quad (e^a)^r = e^{ar}",
          "note": "Pour a, b réels et r rationnel."
        }
      ],
      "workedExample": {
        "title": "Simplifier $e^{x + \\ln 3}$",
        "statement": "Écris plus simplement $e^{x + \\ln 3}$ et $\\frac{e^{2x}}{e^x}$.",
        "methodSteps": [
          "$e^{x + \\ln 3} = e^x \\times e^{\\ln 3} = e^x \\times 3 = 3e^x$.",
          "$\\frac{e^{2x}}{e^x} = e^{2x - x} = e^x$."
        ],
        "conclusion": "$e^{x + \\ln 3} = 3e^x$ et $\\frac{e^{2x}}{e^x} = e^x$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La définition de exp",
          "stepTheme": "La définition de exp",
          "stepBadge": "La définition de exp",
          "paragraphText": "• On appelle fonction exponentielle népérienne, notée $\\exp$, la bijection réciproque de la fonction logarithme népérien.\nPour tout réel $x$, $\\exp(x)$ se note $e^x$.\nLa fonction exponentielle est définie sur $\\mathbb{R}$ et prend ses valeurs dans $]0 ; +\\infty[$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p01_q1",
            "type": "mcq",
            "prompt": "L'égalité $e^x = 7$ équivaut à :",
            "options": [
              "$x = \\ln 7$",
              "$x = e^7$",
              "$x = \\frac{7}{e}$",
              "$x = \\frac{1}{7}$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$\\exp$ est la réciproque de $\\ln$ : $e^x = y$ équivaut à $x = \\ln y$, pour $y > 0$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "Les premières conséquences",
          "stepTheme": "Les premières conséquences",
          "stepBadge": "Les premières conséquences",
          "paragraphText": "• Pour tout réel $x$, $e^x > 0$ : l'exponentielle ne s'annule jamais et ne prend jamais de valeur négative.\n• $e^0 = 1$ et $e^1 = e$.\n• Pour $x > 0$, $e^{\\ln x} = x$ ; pour tout réel $y$, $\\ln(e^y) = y$.\n• $e^x = y \\iff x = \\ln y$ (pour $y > 0$).",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p01_q2",
            "type": "mcq",
            "prompt": "Que vaut $e^0 + \\ln(e^3)$ ?",
            "options": ["$4$","$3$","$e + 3$","$1$"],
            "correctAnswerIndex": 0,
            "explanation": "$e^0 = 1$ et $\\ln(e^y) = y$, donc $\\ln(e^3) = 3$ : la somme vaut $1 + 3 = 4$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Les propriétés algébriques",
          "stepTheme": "Les propriétés algébriques",
          "stepBadge": "Les propriétés algébriques",
          "paragraphText": "• Pour tous réels $a$ et $b$ et tout rationnel $r$ : $e^a \\times e^b = e^{a+b}$ ; $e^{-b} = \\frac{1}{e^b}$ ; $\\frac{e^a}{e^b} = e^{a-b}$ ; $(e^a)^r = e^{a \\times r}$.\nL'exponentielle transforme les sommes en produits : c'est le miroir des propriétés du logarithme.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p01_q3",
            "type": "fill_words",
            "prompt": "Pour tout réel $x$, le produit $e^{2x} \\times e^{3-x}$ est égal à ___.",
            "options": [
              "$e^{x+3}$",
              "$e^{2x(3-x)}$",
              "$e^{3x+3}$",
              "$e^{2x} + e^{3-x}$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "On additionne les exposants : $2x + (3 - x) = x + 3$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Simplifier avec les propriétés",
          "stepTheme": "Simplifier avec les propriétés",
          "stepBadge": "Simplifier avec les propriétés",
          "paragraphText": "• $e^{x + \\ln 3} = e^x \\times e^{\\ln 3} = 3e^x$.\n• $\\frac{e^{2x}}{e^x} = e^{2x - x} = e^x$.\n• $\\ln(\\sqrt{e}) = \\ln(e^{\\frac{1}{2}}) = \\frac{1}{2}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p01_q4",
            "type": "fill_words",
            "prompt": "Comme $e^{\\ln 4} = 4$, l'expression $e^{x - \\ln 4}$ est égale à ___.",
            "options": ["$\\frac{e^x}{4}$","$e^x - 4$","$-4e^x$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Une soustraction dans l'exposant ne donne pas une soustraction en bas. À quelle opération correspond $e^{a-b}$ ?",
              "Le signe $-$ est dans l'exposant : il ne rend pas le résultat négatif. Une exponentielle est toujours positive."
            ],
            "explanation": "$e^{x - \\ln 4} = \\frac{e^x}{e^{\\ln 4}} = \\frac{e^x}{4}$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "exp est strictement croissante",
          "stepTheme": "exp est strictement croissante",
          "stepBadge": "exp est strictement croissante",
          "paragraphText": "• La fonction exponentielle est strictement croissante sur $\\mathbb{R}$.\nPour tous réels $a$ et $b$ : $e^a < e^b \\iff a < b$ et $e^a = e^b \\iff a = b$.\nC'est la réciproque d'une fonction strictement croissante : elle conserve l'ordre.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p01_q5",
            "type": "true_false",
            "prompt": "Pour tout réel $x$, on a $e^{-x} < e^x$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : $e^{-x} < e^x$ équivaut à $-x < x$, soit $x > 0$. Par exemple, pour $x = -1$, on a $e^1 > e^{-1}$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "$e^x$ ne s'annule jamais",
          "stepTheme": "$e^x$ ne s'annule jamais",
          "stepBadge": "$e^x$ ne s'annule jamais",
          "paragraphText": "• Pour tout réel $x$, $e^x > 0$ : l'équation $e^x = 0$ n'a pas de solution.\nPiège : dans un produit comme $(e^x - 2)(e^{-x} + 1) = 0$, le facteur $e^{-x} + 1$ ne s'annule jamais (il est strictement positif) : seule $e^x = 2$ donne une solution, $x = \\ln 2$.\nDe même, $2 - e^x = 0$ donne $x = \\ln 2$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p01_q6",
            "type": "mcq",
            "prompt": "Quel est l'ensemble des solutions dans $\\mathbb{R}$ de $(e^x - 5)(e^{2x} + 3) = 0$ ?",
            "options": [
              "$\\{\\ln 5\\}$",
              "$\\{\\ln 5 ; \\frac{\\ln(-3)}{2}\\}$",
              "$\\{5\\}$",
              "L'ensemble vide"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "$\\ln(-3)$ n'existe pas : $e^{2x}$ peut-il être égal à $-3$ ?",
              "$5$ est la valeur de $e^x$, pas celle de $x$.",
              "Le facteur $e^{2x} + 3$ ne s'annule jamais, mais l'autre ? Résous $e^x = 5$."
            ],
            "explanation": "$e^{2x} + 3 > 0$ pour tout $x$ : seul $e^x - 5 = 0$ donne une solution, $x = \\ln 5$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les propriétés de exp",
          "stepTheme": "Retenir : relier les propriétés de exp",
          "stepBadge": "Retenir : relier les propriétés de exp",
          "paragraphText": "L'exponentielle transforme les sommes en produits.\nAvant de continuer, vérifie que tu sais relier chaque expression à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p01_relier",
            "type": "match",
            "prompt": "Propriétés algébriques de l'exponentielle : relie chaque expression à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$e^{x + \\ln 3}$",
                "right": "$3e^x$"
              },
              {
                "left": "$\\ln(\\sqrt{e})$",
                "right": "$\\frac{1}{2}$"
              },
              {
                "left": "Équation $e^x = 0$",
                "right": "Aucune solution"
              },
              {
                "left": "$e^a < e^b$",
                "right": "$a < b$"
              }
            ],
            "explanation": "$e^{x + \\ln 3} = e^x \\times e^{\\ln 3} = 3e^x$. $\\ln(\\sqrt{e}) = \\ln\\left(e^{\\frac{1}{2}}\\right) = \\frac{1}{2}$. Comme $e^x > 0$ pour tout $x$, l'équation $e^x = 0$ n'a pas de solution. L'exponentielle est strictement croissante : $e^a < e^b \\iff a < b$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p01_q1",
          "type": "mcq",
          "prompt": "L'égalité $e^x = 7$ équivaut à :",
          "options": [
            "$x = \\ln 7$",
            "$x = e^7$",
            "$x = \\frac{7}{e}$",
            "$x = \\frac{1}{7}$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$\\exp$ est la réciproque de $\\ln$ : $e^x = y$ équivaut à $x = \\ln y$, pour $y > 0$."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p01_q2",
          "type": "mcq",
          "prompt": "Que vaut $e^0 + \\ln(e^3)$ ?",
          "options": ["$4$","$3$","$e + 3$","$1$"],
          "correctAnswerIndex": 0,
          "explanation": "$e^0 = 1$ et $\\ln(e^y) = y$, donc $\\ln(e^3) = 3$ : la somme vaut $1 + 3 = 4$."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p01_q3",
          "type": "fill_words",
          "prompt": "Pour tout réel $x$, le produit $e^{2x} \\times e^{3-x}$ est égal à ___.",
          "options": [
            "$e^{x+3}$",
            "$e^{2x(3-x)}$",
            "$e^{3x+3}$",
            "$e^{2x} + e^{3-x}$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "On additionne les exposants : $2x + (3 - x) = x + 3$."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p01_q4",
          "type": "fill_words",
          "prompt": "Comme $e^{\\ln 4} = 4$, l'expression $e^{x - \\ln 4}$ est égale à ___.",
          "options": ["$\\frac{e^x}{4}$","$e^x - 4$","$-4e^x$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Une soustraction dans l'exposant ne donne pas une soustraction en bas. À quelle opération correspond $e^{a-b}$ ?",
            "Le signe $-$ est dans l'exposant : il ne rend pas le résultat négatif. Une exponentielle est toujours positive."
          ],
          "explanation": "$e^{x - \\ln 4} = \\frac{e^x}{e^{\\ln 4}} = \\frac{e^x}{4}$."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p01_q5",
          "type": "true_false",
          "prompt": "Pour tout réel $x$, on a $e^{-x} < e^x$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Faux : $e^{-x} < e^x$ équivaut à $-x < x$, soit $x > 0$. Par exemple, pour $x = -1$, on a $e^1 > e^{-1}$."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p01_q6",
          "type": "mcq",
          "prompt": "Quel est l'ensemble des solutions dans $\\mathbb{R}$ de $(e^x - 5)(e^{2x} + 3) = 0$ ?",
          "options": [
            "$\\{\\ln 5\\}$",
            "$\\{\\ln 5 ; \\frac{\\ln(-3)}{2}\\}$",
            "$\\{5\\}$",
            "L'ensemble vide"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "$\\ln(-3)$ n'existe pas : $e^{2x}$ peut-il être égal à $-3$ ?",
            "$5$ est la valeur de $e^x$, pas celle de $x$.",
            "Le facteur $e^{2x} + 3$ ne s'annule jamais, mais l'autre ? Résous $e^x = 5$."
          ],
          "explanation": "$e^{2x} + 3 > 0$ pour tout $x$ : seul $e^x - 5 = 0$ donne une solution, $x = \\ln 5$."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p01_relier",
          "type": "match",
          "prompt": "Propriétés algébriques de l'exponentielle : relie chaque expression à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$e^{x + \\ln 3}$",
              "right": "$3e^x$"
            },
            {
              "left": "$\\ln(\\sqrt{e})$",
              "right": "$\\frac{1}{2}$"
            },
            {
              "left": "Équation $e^x = 0$",
              "right": "Aucune solution"
            },
            {
              "left": "$e^a < e^b$",
              "right": "$a < b$"
            }
          ],
          "explanation": "$e^{x + \\ln 3} = e^x \\times e^{\\ln 3} = 3e^x$. $\\ln(\\sqrt{e}) = \\ln\\left(e^{\\frac{1}{2}}\\right) = \\frac{1}{2}$. Comme $e^x > 0$ pour tout $x$, l'équation $e^x = 0$ n'a pas de solution. L'exponentielle est strictement croissante : $e^a < e^b \\iff a < b$."
        }
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l07_exponentielle_p02",
      "order": 2,
      "title": "Équations et inéquations avec exp",
      "summary": "On enlève les exp en comparant les exposants ; pour les équations en e^x, on pose X = e^x.",
      "conceptExplanation": "Propriété : pour tous réels $a$ et $b$, $e^a < e^b \\iff a < b$ et $e^a = e^b \\iff a = b$.\nMéthode pour les équations du type $e^{2x} + ae^x + b = 0$ : on pose $X = e^x$ (donc $X > 0$), on résout l'équation du second degré en $X$, puis on ne garde que les solutions strictement positives et on revient à $x = \\ln X$.",
      "keyRule": "e^a = e^b ⟺ a = b. Pour e^{2x} + a·e^x + b = 0 : poser X = e^x > 0.",
      "formulas": [
        {
          "name": "Équivalence fondamentale",
          "formula": "e^a = e^b \\iff a = b,\\quad e^a < e^b \\iff a < b",
          "note": "Pour tous réels a et b."
        }
      ],
      "workedExample": {
        "title": "Résoudre $e^{2x} + e^x - 6 = 0$",
        "statement": "Résous dans $\\mathbb{R}$ l'équation $e^{2x} + e^x - 6 = 0$.",
        "methodSteps": [
          "On pose $X = e^x$ : on a $X > 0$ et l'équation devient $X^2 + X - 6 = 0$.",
          "Le discriminant est $25$ : $X = \\frac{-1 - 5}{2} = -3$ ou $X = \\frac{-1 + 5}{2} = 2$.",
          "$X = -3$ est impossible car $X > 0$.",
          "$X = 2 \\iff e^x = 2 \\iff x = \\ln 2$."
        ],
        "conclusion": "$S_{\\mathbb{R}} = \\{\\ln 2\\}$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "methode",
          "stepTitle": "La méthode : comparer les exposants",
          "stepTheme": "La méthode : comparer les exposants",
          "stepBadge": "La méthode : comparer les exposants",
          "paragraphText": "• Pour résoudre $e^{2x-1} = e^{x+5}$, on compare les exposants : $2x - 1 = x + 5$, donc $x = 6$.\nL'ensemble de validité est $\\mathbb{R}$ (l'exponentielle est définie partout) : $S_{\\mathbb{R}} = \\{6\\}$.\nDe même, $e^{3-x} = 1$ donne $3 - x = \\ln 1 = 0$, donc $x = 3$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p02_q1",
            "type": "fill_words",
            "prompt": "L'équation $e^{4x-5} = e^{x+7}$ a pour unique solution $x$ = ___.",
            "options": [
              "$4$",
              "$12$",
              "$\\frac{2}{5}$",
              "$-4$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$e^a = e^b \\iff a = b$ : $4x - 5 = x + 7$, donc $3x = 12$ et $x = 4$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "Résoudre $e^{x-2} = 5$",
          "stepTheme": "Résoudre $e^{x-2} = 5$",
          "stepBadge": "Résoudre $e^{x-2} = 5$",
          "paragraphText": "• $e^{x-2} = 5$ équivaut à $e^{x-2} = e^{\\ln 5}$, donc à $x - 2 = \\ln 5$.\nDonc $x = 2 + \\ln 5$ et $S_{\\mathbb{R}} = \\{2 + \\ln 5\\}$.\nMéthode : on écrit le second membre sous la forme $e^{\\ln(\\ldots)}$ puis on compare les exposants.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p02_q2",
            "type": "fill_words",
            "prompt": "L'équation $e^{x+3} = 7$ a pour solution $x$ = ___.",
            "options": ["$\\ln 7 - 3$","$\\ln 7$","$\\ln 7 + 3$","$4$"],
            "correctAnswerIndex": 0,
            "explanation": "$e^{x+3} = e^{\\ln 7}$ donne $x + 3 = \\ln 7$, donc $x = \\ln 7 - 3$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "methode",
          "stepTitle": "Poser $X = e^x$",
          "stepTheme": "Poser $X = e^x$",
          "stepBadge": "Poser $X = e^x$",
          "paragraphText": "• Pour $e^{2x} + e^x - 6 = 0$, on pose $X = e^x$ (donc $X > 0$) : l'équation devient $X^2 + X - 6 = 0$.\nLes solutions sont $X = -3$ (impossible car $X > 0$) et $X = 2$.\n$X = 2 \\iff e^x = 2 \\iff x = \\ln 2$ : $S_{\\mathbb{R}} = \\{\\ln 2\\}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p02_q3",
            "type": "true_false",
            "prompt": "L'équation $e^{2x} + 2e^x - 8 = 0$ a une seule solution réelle : $\\ln 2$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : avec $X = e^x$, $X^2 + 2X - 8 = (X - 2)(X + 4)$. $X = -4$ est impossible, il reste $e^x = 2$, soit $x = \\ln 2$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Résoudre $e^{2x} - 3e^x + 2 = 0$",
          "stepTheme": "Résoudre $e^{2x} - 3e^x + 2 = 0$",
          "stepBadge": "Résoudre $e^{2x} - 3e^x + 2 = 0$",
          "paragraphText": "• On pose $X = e^x$ : l'équation devient $X^2 - 3X + 2 = 0$, soit $X = 1$ ou $X = 2$.\n$e^x = 1$ donne $x = 0$ et $e^x = 2$ donne $x = \\ln 2$.\nDonc $S_{\\mathbb{R}} = \\{0 ; \\ln 2\\}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p02_q4",
            "type": "mcq",
            "prompt": "Quel est l'ensemble des solutions dans $\\mathbb{R}$ de $e^{2x} - 5e^x + 4 = 0$ ?",
            "options": ["$\\{0 ; \\ln 4\\}$","$\\{\\ln 4\\}$","$\\{0\\}$","$\\{1 ; 4\\}$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Il manque une solution : l'autre valeur de $X$ est $1$. Résous $e^x = 1$.",
              "Il manque une solution : $X = 4$ est aussi positif. Résous $e^x = 4$.",
              "Ce sont les valeurs de $X = e^x$. Il reste à trouver $x$."
            ],
            "explanation": "En posant $X = e^x$ : $X^2 - 5X + 4 = (X - 1)(X - 4) = 0$, donc $e^x = 1$ ($x = 0$) ou $e^x = 4$ ($x = \\ln 4$)."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Résoudre $e^{2x-1} < 8$",
          "stepTheme": "Résoudre $e^{2x-1} < 8$",
          "stepBadge": "Résoudre $e^{2x-1} < 8$",
          "paragraphText": "• $e^{2x-1} < 8$ équivaut à $\\ln(e^{2x-1}) < \\ln 8$, soit $2x - 1 < \\ln 8$.\nDonc $x < \\frac{1 + \\ln 8}{2}$ et $S_{\\mathbb{R}} = \\left]-\\infty ; \\frac{1 + \\ln 8}{2}\\right[$.\nOn prend le logarithme des deux membres : comme $\\ln$ est strictement croissante, le sens est conservé.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p02_q5",
            "type": "mcq",
            "prompt": "Quel est l'ensemble des solutions dans $\\mathbb{R}$ de $e^{3x+2} < 5$ ?",
            "options": ["$\\left]-\\infty ; \\frac{\\ln 5 - 2}{3}\\right[$","$\\left]\\frac{\\ln 5 - 2}{3} ; +\\infty\\right[$","$\\left]-\\infty ; \\ln 5\\right[$","$\\left]-\\infty ; \\frac{\\ln 5 + 2}{3}\\right[$"],
            "correctAnswerIndex": 0,
            "explanation": "$e^{3x+2} < 5 \\iff 3x + 2 < \\ln 5 \\iff x < \\frac{\\ln 5 - 2}{3}$ ($\\ln$ est croissante, le sens est conservé)."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Résoudre $e^{2x} - 5e^x + 6 \\geq 0$",
          "stepTheme": "Résoudre $e^{2x} - 5e^x + 6 \\geq 0$",
          "stepBadge": "Résoudre $e^{2x} - 5e^x + 6 \\geq 0$",
          "paragraphText": "• On pose $X = e^x$ : $X^2 - 5X + 6 \\geq 0$ avec $X > 0$. Le trinôme a pour racines $2$ et $3$ : il est positif sur $]-\\infty ; 2] \\cup [3 ; +\\infty[$.\nDonc $e^x \\leq 2$ ou $e^x \\geq 3$, soit $x \\leq \\ln 2$ ou $x \\geq \\ln 3$.\nDonc $S_{\\mathbb{R}} = ]-\\infty ; \\ln 2] \\cup [\\ln 3 ; +\\infty[$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p02_q6",
            "type": "mcq",
            "prompt": "Quel est l'ensemble des solutions dans $\\mathbb{R}$ de $e^{2x} - 6e^x + 8 > 0$ ?",
            "options": ["$]-\\infty ; \\ln 2[ \\cup ]\\ln 4 ; +\\infty[$","$]\\ln 2 ; \\ln 4[$","$]-\\infty ; \\ln 4[$","$]\\ln 4 ; +\\infty[$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Le trinôme $X^2 - 6X + 8$ est-il positif entre ses racines, ou à l'extérieur ?",
              "Essaie $x = \\ln 3$ : $e^{2x} - 6e^x + 8 = 9 - 18 + 8$. Est-ce strictement positif ?",
              "Essaie $x = 0$ : $1 - 6 + 8 = 3$. Cette valeur convient aussi."
            ],
            "explanation": "Avec $X = e^x > 0$ : $X^2 - 6X + 8 = (X - 2)(X - 4) > 0$ pour $X < 2$ ou $X > 4$, soit $x < \\ln 2$ ou $x > \\ln 4$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les équations avec exp",
          "stepTheme": "Retenir : relier les équations avec exp",
          "stepBadge": "Retenir : relier les équations avec exp",
          "paragraphText": "On compare les exposants, ou on pose X = e^x.\nAvant de continuer, vérifie que tu sais relier chaque équation à ses solutions, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p02_relier",
            "type": "match",
            "prompt": "Équations et inéquations avec l'exponentielle : relie chaque énoncé à ses solutions.",
            "pairs": [
              {
                "left": "$e^{2x-1} = e^{x+5}$",
                "right": "$x = 6$"
              },
              {
                "left": "$e^{x-2} = 5$",
                "right": "$x = 2 + \\ln 5$"
              },
              {
                "left": "$e^{2x} - 3e^x + 2 = 0$",
                "right": "$x = 0$ ou $x = \\ln 2$"
              },
              {
                "left": "$e^{2x-1} < 8$",
                "right": "$x < \\frac{1 + \\ln 8}{2}$"
              }
            ],
            "explanation": "$e^a = e^b \\iff a = b$ : $2x - 1 = x + 5$ donne $x = 6$. $e^{x-2} = 5$ donne $x - 2 = \\ln 5$. Avec $X = e^x$, $X^2 - 3X + 2 = 0$ donne $X = 1$ ou $2$, soit $x = 0$ ou $\\ln 2$. Pour l'inéquation, on prend le logarithme : $2x - 1 < \\ln 8$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p02_q1",
          "type": "fill_words",
          "prompt": "L'équation $e^{4x-5} = e^{x+7}$ a pour unique solution $x$ = ___.",
          "options": [
            "$4$",
            "$12$",
            "$\\frac{2}{5}$",
            "$-4$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$e^a = e^b \\iff a = b$ : $4x - 5 = x + 7$, donc $3x = 12$ et $x = 4$."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p02_q2",
          "type": "fill_words",
          "prompt": "L'équation $e^{x+3} = 7$ a pour solution $x$ = ___.",
          "options": ["$\\ln 7 - 3$","$\\ln 7$","$\\ln 7 + 3$","$4$"],
          "correctAnswerIndex": 0,
          "explanation": "$e^{x+3} = e^{\\ln 7}$ donne $x + 3 = \\ln 7$, donc $x = \\ln 7 - 3$."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p02_q3",
          "type": "true_false",
          "prompt": "L'équation $e^{2x} + 2e^x - 8 = 0$ a une seule solution réelle : $\\ln 2$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : avec $X = e^x$, $X^2 + 2X - 8 = (X - 2)(X + 4)$. $X = -4$ est impossible, il reste $e^x = 2$, soit $x = \\ln 2$."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p02_q4",
          "type": "mcq",
          "prompt": "Quel est l'ensemble des solutions dans $\\mathbb{R}$ de $e^{2x} - 5e^x + 4 = 0$ ?",
          "options": ["$\\{0 ; \\ln 4\\}$","$\\{\\ln 4\\}$","$\\{0\\}$","$\\{1 ; 4\\}$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Il manque une solution : l'autre valeur de $X$ est $1$. Résous $e^x = 1$.",
            "Il manque une solution : $X = 4$ est aussi positif. Résous $e^x = 4$.",
            "Ce sont les valeurs de $X = e^x$. Il reste à trouver $x$."
          ],
          "explanation": "En posant $X = e^x$ : $X^2 - 5X + 4 = (X - 1)(X - 4) = 0$, donc $e^x = 1$ ($x = 0$) ou $e^x = 4$ ($x = \\ln 4$)."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p02_q5",
          "type": "mcq",
          "prompt": "Quel est l'ensemble des solutions dans $\\mathbb{R}$ de $e^{3x+2} < 5$ ?",
          "options": ["$\\left]-\\infty ; \\frac{\\ln 5 - 2}{3}\\right[$","$\\left]\\frac{\\ln 5 - 2}{3} ; +\\infty\\right[$","$\\left]-\\infty ; \\ln 5\\right[$","$\\left]-\\infty ; \\frac{\\ln 5 + 2}{3}\\right[$"],
          "correctAnswerIndex": 0,
          "explanation": "$e^{3x+2} < 5 \\iff 3x + 2 < \\ln 5 \\iff x < \\frac{\\ln 5 - 2}{3}$ ($\\ln$ est croissante, le sens est conservé)."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p02_q6",
          "type": "mcq",
          "prompt": "Quel est l'ensemble des solutions dans $\\mathbb{R}$ de $e^{2x} - 6e^x + 8 > 0$ ?",
          "options": ["$]-\\infty ; \\ln 2[ \\cup ]\\ln 4 ; +\\infty[$","$]\\ln 2 ; \\ln 4[$","$]-\\infty ; \\ln 4[$","$]\\ln 4 ; +\\infty[$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Le trinôme $X^2 - 6X + 8$ est-il positif entre ses racines, ou à l'extérieur ?",
            "Essaie $x = \\ln 3$ : $e^{2x} - 6e^x + 8 = 9 - 18 + 8$. Est-ce strictement positif ?",
            "Essaie $x = 0$ : $1 - 6 + 8 = 3$. Cette valeur convient aussi."
          ],
          "explanation": "Avec $X = e^x > 0$ : $X^2 - 6X + 8 = (X - 2)(X - 4) > 0$ pour $X < 2$ ou $X > 4$, soit $x < \\ln 2$ ou $x > \\ln 4$."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p02_relier",
          "type": "match",
          "prompt": "Équations et inéquations avec l'exponentielle : relie chaque énoncé à ses solutions.",
          "pairs": [
            {
              "left": "$e^{2x-1} = e^{x+5}$",
              "right": "$x = 6$"
            },
            {
              "left": "$e^{x-2} = 5$",
              "right": "$x = 2 + \\ln 5$"
            },
            {
              "left": "$e^{2x} - 3e^x + 2 = 0$",
              "right": "$x = 0$ ou $x = \\ln 2$"
            },
            {
              "left": "$e^{2x-1} < 8$",
              "right": "$x < \\frac{1 + \\ln 8}{2}$"
            }
          ],
          "explanation": "$e^a = e^b \\iff a = b$ : $2x - 1 = x + 5$ donne $x = 6$. $e^{x-2} = 5$ donne $x - 2 = \\ln 5$. Avec $X = e^x$, $X^2 - 3X + 2 = 0$ donne $X = 1$ ou $2$, soit $x = 0$ ou $\\ln 2$. Pour l'inéquation, on prend le logarithme : $2x - 1 < \\ln 8$."
        }
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l07_exponentielle_p03",
      "order": 3,
      "title": "Limites et étude de la fonction exp",
      "summary": "exp tend vers 0 en −∞ et vers +∞ en +∞ ; sa dérivée est elle-même ; elle croît plus vite que toute puissance.",
      "conceptExplanation": "Limites de référence : $\\lim_{x \\to -\\infty} e^x = 0$ ; $\\lim_{x \\to +\\infty} e^x = +\\infty$ ; $\\lim_{x \\to -\\infty} xe^x = 0$ ; $\\lim_{x \\to +\\infty} \\frac{e^x}{x} = +\\infty$ ; $\\lim_{x \\to 0} \\frac{e^x - 1}{x} = 1$.\nDérivée : la fonction exponentielle népérienne est dérivable sur $\\mathbb{R}$ et sa fonction dérivée est $x \\mapsto e^x$.\nTableau de variation : la fonction exponentielle est strictement croissante sur $\\mathbb{R}$, de $0$ (en $-\\infty$) à $+\\infty$.",
      "keyRule": "e^x → 0 en −∞ et → +∞ en +∞. (e^x)' = e^x. e^x/x → +∞ ; x·e^x → 0 en −∞.",
      "formulas": [
        {
          "name": "Limites de référence de exp",
          "formula": "\\lim_{x \\to -\\infty} e^x = 0,\\quad \\lim_{x \\to +\\infty} e^x = +\\infty,\\quad \\lim_{x \\to -\\infty} xe^x = 0,\\quad \\lim_{x \\to +\\infty} \\frac{e^x}{x} = +\\infty",
          "note": "exp croît plus vite que toute puissance de x."
        },
        {
          "name": "Dérivée de exp",
          "formula": "(e^x)' = e^x",
          "note": "exp est sa propre dérivée."
        }
      ],
      "workedExample": {
        "title": "La limite de $(x + 1)e^x$ en $-\\infty$",
        "statement": "Calcule $\\lim_{x \\to -\\infty} (x + 1)e^x$.",
        "methodSteps": [
          "On développe : $(x + 1)e^x = xe^x + e^x$.",
          "Or $\\lim_{x \\to -\\infty} xe^x = 0$ et $\\lim_{x \\to -\\infty} e^x = 0$.",
          "Donc $\\lim_{x \\to -\\infty} (x + 1)e^x = 0$."
        ],
        "conclusion": "La limite est $0$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Les limites aux bornes",
          "stepTheme": "Les limites aux bornes",
          "stepBadge": "Les limites aux bornes",
          "paragraphText": "• $\\lim_{x \\to -\\infty} e^x = 0$ et $\\lim_{x \\to +\\infty} e^x = +\\infty$.\nLa courbe de $\\exp$ a l'axe des abscisses pour asymptote horizontale en $-\\infty$.\nLa fonction exponentielle est strictement croissante sur $\\mathbb{R}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p03_q1",
            "type": "mcq",
            "prompt": "Que vaut $\\lim_{x \\to +\\infty} (3 - 2e^{-x})$ ?",
            "options": [
              "$3$",
              "$1$",
              "$+\\infty$",
              "$-\\infty$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Quand $x \\to +\\infty$, $-x \\to -\\infty$, donc $e^{-x} \\to 0$ et $3 - 2e^{-x} \\to 3$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "La dérivée de exp",
          "stepTheme": "La dérivée de exp",
          "stepBadge": "La dérivée de exp",
          "paragraphText": "• La fonction exponentielle népérienne est dérivable sur $\\mathbb{R}$ et sa fonction dérivée est $x \\mapsto e^x$.\n$\\exp$ est sa propre dérivée : c'est la seule fonction (à une constante multiplicative près) qui vérifie $f' = f$ avec $f(0) = 1$.\nComme $e^x > 0$ pour tout $x$, la dérivée est strictement positive : $\\exp$ est strictement croissante.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p03_q2",
            "type": "mcq",
            "prompt": "Que vaut la dérivée de la fonction $x \\mapsto 5e^x - x^2$ ?",
            "options": [
              "$5e^x - 2x$",
              "$5xe^{x-1} - 2x$",
              "$e^x - 2x$",
              "$5e^x - 2$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$(e^x)' = e^x$, donc $(5e^x)' = 5e^x$, et $(x^2)' = 2x$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "La limite de $(x + 1)e^x$ en $-\\infty$",
          "stepTheme": "La limite de $(x + 1)e^x$ en $-\\infty$",
          "stepBadge": "La limite de $(x + 1)e^x$ en $-\\infty$",
          "paragraphText": "• $\\lim_{x \\to -\\infty} (x + 1)e^x = \\lim_{x \\to -\\infty} (xe^x + e^x) = 0$ car $\\lim_{x \\to -\\infty} xe^x = 0$ et $\\lim_{x \\to -\\infty} e^x = 0$.\nC'est une forme indéterminée $\\infty \\times 0$ levée par la limite de référence $\\lim_{x \\to -\\infty} xe^x = 0$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p03_q3",
            "type": "fill_words",
            "prompt": "La limite de $(3x - 2)e^x + 4$ quand $x$ tend vers $-\\infty$ vaut ___.",
            "options": [
              "$4$",
              "$0$",
              "$-\\infty$",
              "$2$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$(3x - 2)e^x = 3xe^x - 2e^x \\to 0$ en $-\\infty$ : il reste $4$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "La limite de $x(e^{-x} + 1)$ en $+\\infty$",
          "stepTheme": "La limite de $x(e^{-x} + 1)$ en $+\\infty$",
          "stepBadge": "La limite de $x(e^{-x} + 1)$ en $+\\infty$",
          "paragraphText": "• $\\lim_{x \\to +\\infty} x(e^{-x} + 1) = \\lim_{x \\to +\\infty} x\\left(\\frac{1}{e^x} + 1\\right) = +\\infty$ car $\\lim_{x \\to +\\infty} x = +\\infty$ et $\\lim_{x \\to +\\infty} \\left(\\frac{1}{e^x} + 1\\right) = 1$.\nLe facteur $e^{-x}$ tend vers $0$ : il ne reste que $x \\times 1$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p03_q4",
            "type": "mcq",
            "prompt": "Que vaut $\\lim_{x \\to +\\infty} (x^2 + 1)(e^{-x} - 3)$ ?",
            "options": [
              "$0$",
              "$-3$",
              "$-\\infty$",
              "$+\\infty$"
            ],
            "correctAnswerIndex": 2,
            "wrongHints": [
              "$e^{-x}$ tend vers $0$, mais pas $e^{-x} - 3$. Vers quoi tend cette parenthèse ?",
              "C'est la limite de la seconde parenthèse. Il reste à multiplier par $x^2 + 1$, qui devient très grand.",
              null,
              "La première parenthèse tend bien vers $+\\infty$. Mais quel est le signe de la limite de la seconde ?"
            ],
            "explanation": "$x^2 + 1 \\to +\\infty$ et $e^{-x} - 3 \\to -3$ : le produit tend vers $-\\infty$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "L'étude de $f(x) = (x - 2)e^x$",
          "stepTheme": "L'étude de $f(x) = (x - 2)e^x$",
          "stepBadge": "L'étude de $f(x) = (x - 2)e^x$",
          "paragraphText": "• Soit $f(x) = (x - 2)e^x$ sur $\\mathbb{R}$. $\\lim_{x \\to +\\infty} f(x) = +\\infty$ et $\\lim_{x \\to -\\infty} f(x) = 0$ (car $xe^x \\to 0$ et $e^x \\to 0$).\n$f'(x) = e^x + (x - 2)e^x = (x - 1)e^x$ : $f'(x) < 0$ sur $]-\\infty ; 1[$ et $f'(x) > 0$ sur $]1 ; +\\infty[$.\nDonc $f$ est strictement décroissante sur $]-\\infty ; 1]$ et strictement croissante sur $[1 ; +\\infty[$, avec un minimum $f(1) = -e$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p03_q5",
            "type": "fill_words",
            "prompt": "Pour $f(x) = (2x + 3)e^x$, la dérivée $f'(x)$ vaut ___.",
            "options": ["$(2x + 5)e^x$","$(2x + 3)e^x$","$2e^x$","$(2x + 1)e^x$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Tu as gardé seulement le second morceau. Il manque la dérivée de $2x + 3$ multipliée par $e^x$.",
              "Ici, c'est un produit : $(uv)' = u'v + uv'$. Il manque un morceau.",
              "Vérifie le signe : on additionne $2$ et $2x + 3$."
            ],
            "explanation": "$f'(x) = 2 \\times e^x + (2x + 3)e^x = (2x + 5)e^x$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Les variations de $f(x) = (x - 2)e^x$",
          "stepTheme": "Les variations de $f(x) = (x - 2)e^x$",
          "stepBadge": "Les variations de $f(x) = (x - 2)e^x$",
          "paragraphText": "• $f'(x) = (x - 1)e^x$ s'annule en $x = 1$ : $f'(x) < 0$ sur $]-\\infty ; 1[$ et $f'(x) > 0$ sur $]1 ; +\\infty[$.\nDonc $f$ est strictement décroissante sur $]-\\infty ; 1]$ puis strictement croissante sur $[1 ; +\\infty[$.\nLe minimum de $f$ est $f(1) = (1 - 2)e^1 = -e$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p03_q6",
            "type": "true_false",
            "prompt": "Sur $\\mathbb{R}$, la fonction $g(x) = (x - 3)e^x$ atteint son minimum en $x = 3$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : $g'(x) = e^x + (x - 3)e^x = (x - 2)e^x$ change de signe en $2$ (négatif puis positif). Le minimum est atteint en $x = 2$ ; en $3$, la fonction s'annule."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier limites et étude de exp",
          "stepTheme": "Retenir : relier limites et étude de exp",
          "stepBadge": "Retenir : relier limites et étude de exp",
          "paragraphText": "Les limites de référence de exp servent dans toutes les études.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p03_relier",
            "type": "match",
            "prompt": "Limites et étude de $f(x) = (x - 2)e^x$ : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$\\lim_{x \\to -\\infty} e^x$",
                "right": "$0$"
              },
              {
                "left": "$\\lim_{x \\to +\\infty} \\frac{e^x}{x}$",
                "right": "$+\\infty$"
              },
              {
                "left": "$f'(x)$",
                "right": "$(x - 1)e^x$"
              },
              {
                "left": "Minimum de $f$",
                "right": "$-e$, atteint en $1$"
              }
            ],
            "explanation": "$e^x$ tend vers $0$ en $-\\infty$ et l'emporte sur $x$ en $+\\infty$ : $\\frac{e^x}{x} \\to +\\infty$. Pour $f(x) = (x - 2)e^x$ : $f'(x) = e^x + (x - 2)e^x = (x - 1)e^x$, négative puis positive. Le minimum est $f(1) = -e$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p03_q1",
          "type": "mcq",
          "prompt": "Que vaut $\\lim_{x \\to +\\infty} (3 - 2e^{-x})$ ?",
          "options": [
            "$3$",
            "$1$",
            "$+\\infty$",
            "$-\\infty$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Quand $x \\to +\\infty$, $-x \\to -\\infty$, donc $e^{-x} \\to 0$ et $3 - 2e^{-x} \\to 3$."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p03_q2",
          "type": "mcq",
          "prompt": "Que vaut la dérivée de la fonction $x \\mapsto 5e^x - x^2$ ?",
          "options": [
            "$5e^x - 2x$",
            "$5xe^{x-1} - 2x$",
            "$e^x - 2x$",
            "$5e^x - 2$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$(e^x)' = e^x$, donc $(5e^x)' = 5e^x$, et $(x^2)' = 2x$."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p03_q3",
          "type": "fill_words",
          "prompt": "La limite de $(3x - 2)e^x + 4$ quand $x$ tend vers $-\\infty$ vaut ___.",
          "options": [
            "$4$",
            "$0$",
            "$-\\infty$",
            "$2$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$(3x - 2)e^x = 3xe^x - 2e^x \\to 0$ en $-\\infty$ : il reste $4$."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p03_q4",
          "type": "mcq",
          "prompt": "Que vaut $\\lim_{x \\to +\\infty} (x^2 + 1)(e^{-x} - 3)$ ?",
          "options": [
            "$0$",
            "$-3$",
            "$-\\infty$",
            "$+\\infty$"
          ],
          "correctAnswerIndex": 2,
          "wrongHints": [
            "$e^{-x}$ tend vers $0$, mais pas $e^{-x} - 3$. Vers quoi tend cette parenthèse ?",
            "C'est la limite de la seconde parenthèse. Il reste à multiplier par $x^2 + 1$, qui devient très grand.",
            null,
            "La première parenthèse tend bien vers $+\\infty$. Mais quel est le signe de la limite de la seconde ?"
          ],
          "explanation": "$x^2 + 1 \\to +\\infty$ et $e^{-x} - 3 \\to -3$ : le produit tend vers $-\\infty$."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p03_q5",
          "type": "fill_words",
          "prompt": "Pour $f(x) = (2x + 3)e^x$, la dérivée $f'(x)$ vaut ___.",
          "options": ["$(2x + 5)e^x$","$(2x + 3)e^x$","$2e^x$","$(2x + 1)e^x$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Tu as gardé seulement le second morceau. Il manque la dérivée de $2x + 3$ multipliée par $e^x$.",
            "Ici, c'est un produit : $(uv)' = u'v + uv'$. Il manque un morceau.",
            "Vérifie le signe : on additionne $2$ et $2x + 3$."
          ],
          "explanation": "$f'(x) = 2 \\times e^x + (2x + 3)e^x = (2x + 5)e^x$."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p03_q6",
          "type": "true_false",
          "prompt": "Sur $\\mathbb{R}$, la fonction $g(x) = (x - 3)e^x$ atteint son minimum en $x = 3$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Faux : $g'(x) = e^x + (x - 3)e^x = (x - 2)e^x$ change de signe en $2$ (négatif puis positif). Le minimum est atteint en $x = 2$ ; en $3$, la fonction s'annule."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p03_relier",
          "type": "match",
          "prompt": "Limites et étude de $f(x) = (x - 2)e^x$ : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$\\lim_{x \\to -\\infty} e^x$",
              "right": "$0$"
            },
            {
              "left": "$\\lim_{x \\to +\\infty} \\frac{e^x}{x}$",
              "right": "$+\\infty$"
            },
            {
              "left": "$f'(x)$",
              "right": "$(x - 1)e^x$"
            },
            {
              "left": "Minimum de $f$",
              "right": "$-e$, atteint en $1$"
            }
          ],
          "explanation": "$e^x$ tend vers $0$ en $-\\infty$ et l'emporte sur $x$ en $+\\infty$ : $\\frac{e^x}{x} \\to +\\infty$. Pour $f(x) = (x - 2)e^x$ : $f'(x) = e^x + (x - 2)e^x = (x - 1)e^x$, négative puis positive. Le minimum est $f(1) = -e$."
        }
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l07_exponentielle_p04",
      "order": 4,
      "title": "Dérivées et primitives de $e^u$",
      "summary": "(e^u)' = u'·e^u ; une primitive de u'·e^u est e^u.",
      "conceptExplanation": "Dérivée de $e^u$ : si $u$ est dérivable sur un intervalle $K$, alors la fonction $x \\mapsto e^{u(x)}$ est dérivable sur $K$ et $(e^u)'(x) = u'(x) \\times e^{u(x)}$.\nPrimitive de $u'e^u$ : si $u$ est dérivable sur un intervalle $K$, alors la fonction $x \\mapsto u'(x) \\times e^{u(x)}$ a pour primitives sur $K$ les fonctions $x \\mapsto e^{u(x)} + c$ avec $c \\in \\mathbb{R}$.",
      "keyRule": "(e^u)' = u'·e^u. Primitive de u'·e^u : e^u + c. On reconnaît u' devant e^u.",
      "formulas": [
        {
          "name": "Dérivée de e^u",
          "formula": "(e^u)' = u' \\times e^u",
          "note": "u dérivable sur K."
        },
        {
          "name": "Primitive de u'e^u",
          "formula": "\\int u'e^u\\,dx = e^u + c",
          "note": "u dérivable sur K."
        }
      ],
      "workedExample": {
        "title": "La dérivée de $e^{2\\cos x}$",
        "statement": "Calcule la dérivée sur $\\mathbb{R}$ de $f(x) = e^{2\\cos x}$.",
        "methodSteps": [
          "On pose $u(x) = 2\\cos x$ : $u'(x) = -2\\sin x$.",
          "Par la formule $(e^u)' = u'e^u$, on a $f'(x) = (-2\\sin x)e^{2\\cos x}$."
        ],
        "conclusion": "$f'(x) = (-2\\sin x)e^{2\\cos x}$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La dérivée de $e^u$",
          "stepTheme": "La dérivée de $e^u$",
          "stepBadge": "La dérivée de $e^u$",
          "paragraphText": "• Si $u$ est dérivable sur un intervalle $K$, alors $x \\mapsto e^{u(x)}$ est dérivable sur $K$ et $(e^u)'(x) = u'(x) \\times e^{u(x)}$.\nC'est la dérivée composée : on dérive l'exposant, puis on multiplie par $e^u$.\nExemple : pour $f(x) = e^{2\\cos x}$, $u'(x) = -2\\sin x$ donc $f'(x) = (-2\\sin x)e^{2\\cos x}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p04_q1",
            "type": "mcq",
            "prompt": "Que vaut la dérivée de $x \\mapsto e^{-4x+1}$ ?",
            "options": [
              "$-4e^{-4x+1}$",
              "$e^{-4x+1}$",
              "$(-4x + 1)e^{-4x}$",
              "$e^{-4}$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$(e^u)' = u'e^u$ avec $u = -4x + 1$ et $u' = -4$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "La dérivée de $e^{2\\cos x}$",
          "stepTheme": "La dérivée de $e^{2\\cos x}$",
          "stepBadge": "La dérivée de $e^{2\\cos x}$",
          "paragraphText": "• Pour $f(x) = e^{2\\cos x}$ : on pose $u(x) = 2\\cos x$, donc $u'(x) = -2\\sin x$.\nPar la formule, $f'(x) = (-2\\sin x)e^{2\\cos x}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p04_q2",
            "type": "fill_words",
            "prompt": "Sur $\\mathbb{R}$, la dérivée de $f(x) = e^{3\\sin x}$ est $f'(x)$ = ___.",
            "options": ["$(3\\cos x)e^{3\\sin x}$","$(-3\\cos x)e^{3\\sin x}$","$(3\\sin x)e^{3\\sin x}$","$e^{3\\sin x}$"],
            "correctAnswerIndex": 0,
            "explanation": "$(e^u)' = u'e^u$ avec $u = 3\\sin x$ et $u' = 3\\cos x$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "La dérivée de $e^{x^3 - 4x - 1}$",
          "stepTheme": "La dérivée de $e^{x^3 - 4x - 1}$",
          "stepBadge": "La dérivée de $e^{x^3 - 4x - 1}$",
          "paragraphText": "• Pour $g(x) = e^{x^3 - 4x - 1}$ : on pose $u(x) = x^3 - 4x - 1$, donc $u'(x) = 3x^2 - 4$.\nPar la formule, $g'(x) = (3x^2 - 4)e^{x^3 - 4x - 1}$.\nAttention : la dérivée de $x^3$ est $3x^2$ (et non $-3x^2$) : le signe est positif.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p04_q3",
            "type": "fill_words",
            "prompt": "Sur $\\mathbb{R}$, la dérivée de $g(x) = e^{x^2 - 5x + 2}$ est $g'(x)$ = ___.",
            "options": [
              "$(2x - 5)e^{x^2 - 5x + 2}$",
              "$(2x + 2)e^{x^2 - 5x + 2}$",
              "$e^{x^2 - 5x + 2}$",
              "$e^{2x - 5}$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$(e^u)' = u'e^u$ avec $u = x^2 - 5x + 2$ et $u' = 2x - 5$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "definition",
          "stepTitle": "Une primitive de $u'e^u$",
          "stepTheme": "Une primitive de $u'e^u$",
          "stepBadge": "Une primitive de $u'e^u$",
          "paragraphText": "• Si $u$ est dérivable sur $K$, alors $x \\mapsto u'(x) \\times e^{u(x)}$ a pour primitives sur $K$ les fonctions $x \\mapsto e^{u(x)} + c$.\nExemple : pour $f(x) = (\\sin 2x)e^{\\cos 2x}$, on pose $u(x) = \\cos 2x$ : $u'(x) = -2\\sin 2x$ donc $f(x) = -\\frac{1}{2}u'(x)e^{u(x)}$.\nLes primitives de $f$ sont $F(x) = -\\frac{1}{2}e^{\\cos 2x} + \\alpha$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p04_q4",
            "type": "mcq",
            "prompt": "Quelles sont les primitives sur $\\mathbb{R}$ de $f(x) = (\\cos 3x)e^{\\sin 3x}$ ?",
            "options": [
              "$F(x) = \\frac{1}{3}e^{\\sin 3x} + \\alpha$, où $\\alpha \\in \\mathbb{R}$",
              "$F(x) = e^{\\sin 3x} + \\alpha$, où $\\alpha \\in \\mathbb{R}$",
              "$F(x) = 3e^{\\sin 3x} + \\alpha$, où $\\alpha \\in \\mathbb{R}$",
              "$F(x) = -\\frac{1}{3}e^{\\sin 3x} + \\alpha$, où $\\alpha \\in \\mathbb{R}$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Vérifie en dérivant : la dérivée de $\\sin 3x$ fait apparaître un facteur en plus. Lequel ?",
              "Vérifie en dérivant : le facteur $3$ apparaît déjà tout seul. Faut-il multiplier ou diviser ?",
              "Vérifie le signe : la dérivée de $\\sin 3x$ est $3\\cos 3x$, sans signe $-$."
            ],
            "explanation": "Avec $u(x) = \\sin 3x$, $u'(x) = 3\\cos 3x$ : $f = \\frac{1}{3}u'e^u$, une primitive est $\\frac{1}{3}e^{\\sin 3x}$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Une primitive de $xe^{x^2}$",
          "stepTheme": "Une primitive de $xe^{x^2}$",
          "stepBadge": "Une primitive de $xe^{x^2}$",
          "paragraphText": "• Pour $f(x) = xe^{x^2}$ sur $\\mathbb{R}$ : on pose $u(x) = x^2$, donc $u'(x) = 2x$ et $f(x) = \\frac{1}{2}u'(x)e^{u(x)}$.\nLes primitives de $f$ sont $F(x) = \\frac{1}{2}e^{x^2} + \\alpha$, où $\\alpha \\in \\mathbb{R}$.\nDe même, les primitives de $f(x) = e^x$ sont $F(x) = e^x + \\alpha$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p04_q5",
            "type": "true_false",
            "prompt": "Les primitives sur $\\mathbb{R}$ de $f(x) = x^2e^{x^3}$ sont les fonctions $F(x) = \\frac{1}{3}e^{x^3} + \\alpha$, $\\alpha \\in \\mathbb{R}$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : $(e^{x^3})' = 3x^2e^{x^3}$, donc $\\left(\\frac{1}{3}e^{x^3}\\right)' = x^2e^{x^3}$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Une primitive de $(x^2 - 4)e^{2x}$",
          "stepTheme": "Une primitive de $(x^2 - 4)e^{2x}$",
          "stepBadge": "Une primitive de $(x^2 - 4)e^{2x}$",
          "paragraphText": "• Soit $f(x) = (x^2 - 4)e^{2x}$ sur $\\mathbb{R}$. On cherche $F(x) = (\\alpha x^2 + \\beta x + \\gamma)e^{2x}$.\n$F'(x) = [2\\alpha x^2 + (2\\alpha + 2\\beta)x + (\\beta + 2\\gamma)]e^{2x}$ : par identification, $2\\alpha = 1$, $2\\alpha + 2\\beta = 0$ et $\\beta + 2\\gamma = -4$.\nDonc $\\alpha = \\frac{1}{2}$, $\\beta = -\\frac{1}{2}$ et $\\gamma = -\\frac{7}{4}$.\nLa primitive de $f$ qui s'annule en $0$ est $F(x) = \\left(\\frac{1}{2}x^2 - \\frac{1}{2}x - \\frac{7}{4}\\right)e^{2x} + \\frac{7}{4}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p04_q6",
            "type": "mcq",
            "prompt": "Quelle est la primitive sur $\\mathbb{R}$ de $f(x) = (2x + 1)e^x$ qui s'annule en $0$ ?",
            "options": [
              "$F(x) = (2x - 1)e^x + 1$",
              "$F(x) = (2x - 1)e^x$",
              "$F(x) = (x^2 + x)e^x$",
              "$F(x) = (2x + 3)e^x - 3$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "C'est bien une primitive de $f$. Mais que vaut-elle en $0$ ?",
              "On ne primitive pas un produit facteur par facteur. Dérive ta réponse pour vérifier.",
              "Vérifie en dérivant : $(2x + 3)e^x$ donne $(2x + 5)e^x$. Cherche $F(x) = (\\alpha x + \\beta)e^x + c$."
            ],
            "explanation": "Avec $F(x) = (\\alpha x + \\beta)e^x + c$, $F'(x) = (\\alpha x + \\alpha + \\beta)e^x$ : $\\alpha = 2$ et $\\beta = -1$. Puis $F(0) = -1 + c = 0$ donne $c = 1$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier dérivées et primitives de e^u",
          "stepTheme": "Retenir : relier dérivées et primitives de e^u",
          "stepBadge": "Retenir : relier dérivées et primitives de e^u",
          "paragraphText": "On reconnaît u' devant e^u.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p04_relier",
            "type": "match",
            "prompt": "Dérivées et primitives de $e^u$ : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$(e^u)'$",
                "right": "$u'e^u$"
              },
              {
                "left": "$(e^{2\\cos x})'$",
                "right": "$-2\\sin x \\times e^{2\\cos x}$"
              },
              {
                "left": "Primitives de $u'e^u$",
                "right": "$e^u + c$"
              },
              {
                "left": "Une primitive de $xe^{x^2}$",
                "right": "$\\frac{1}{2}e^{x^2}$"
              }
            ],
            "explanation": "$(e^u)' = u'e^u$ : pour $e^{2\\cos x}$, $u' = -2\\sin x$. Réciproquement, $u'e^u$ a pour primitives $e^u + c$. $xe^{x^2} = \\frac{1}{2} \\times 2x e^{x^2}$ : une primitive est $\\frac{1}{2}e^{x^2}$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p04_q1",
          "type": "mcq",
          "prompt": "Que vaut la dérivée de $x \\mapsto e^{-4x+1}$ ?",
          "options": [
            "$-4e^{-4x+1}$",
            "$e^{-4x+1}$",
            "$(-4x + 1)e^{-4x}$",
            "$e^{-4}$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$(e^u)' = u'e^u$ avec $u = -4x + 1$ et $u' = -4$."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p04_q2",
          "type": "fill_words",
          "prompt": "Sur $\\mathbb{R}$, la dérivée de $f(x) = e^{3\\sin x}$ est $f'(x)$ = ___.",
          "options": ["$(3\\cos x)e^{3\\sin x}$","$(-3\\cos x)e^{3\\sin x}$","$(3\\sin x)e^{3\\sin x}$","$e^{3\\sin x}$"],
          "correctAnswerIndex": 0,
          "explanation": "$(e^u)' = u'e^u$ avec $u = 3\\sin x$ et $u' = 3\\cos x$."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p04_q3",
          "type": "fill_words",
          "prompt": "Sur $\\mathbb{R}$, la dérivée de $g(x) = e^{x^2 - 5x + 2}$ est $g'(x)$ = ___.",
          "options": [
            "$(2x - 5)e^{x^2 - 5x + 2}$",
            "$(2x + 2)e^{x^2 - 5x + 2}$",
            "$e^{x^2 - 5x + 2}$",
            "$e^{2x - 5}$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$(e^u)' = u'e^u$ avec $u = x^2 - 5x + 2$ et $u' = 2x - 5$."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p04_q4",
          "type": "mcq",
          "prompt": "Quelles sont les primitives sur $\\mathbb{R}$ de $f(x) = (\\cos 3x)e^{\\sin 3x}$ ?",
          "options": [
            "$F(x) = \\frac{1}{3}e^{\\sin 3x} + \\alpha$, où $\\alpha \\in \\mathbb{R}$",
            "$F(x) = e^{\\sin 3x} + \\alpha$, où $\\alpha \\in \\mathbb{R}$",
            "$F(x) = 3e^{\\sin 3x} + \\alpha$, où $\\alpha \\in \\mathbb{R}$",
            "$F(x) = -\\frac{1}{3}e^{\\sin 3x} + \\alpha$, où $\\alpha \\in \\mathbb{R}$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Vérifie en dérivant : la dérivée de $\\sin 3x$ fait apparaître un facteur en plus. Lequel ?",
            "Vérifie en dérivant : le facteur $3$ apparaît déjà tout seul. Faut-il multiplier ou diviser ?",
            "Vérifie le signe : la dérivée de $\\sin 3x$ est $3\\cos 3x$, sans signe $-$."
          ],
          "explanation": "Avec $u(x) = \\sin 3x$, $u'(x) = 3\\cos 3x$ : $f = \\frac{1}{3}u'e^u$, une primitive est $\\frac{1}{3}e^{\\sin 3x}$."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p04_q5",
          "type": "true_false",
          "prompt": "Les primitives sur $\\mathbb{R}$ de $f(x) = x^2e^{x^3}$ sont les fonctions $F(x) = \\frac{1}{3}e^{x^3} + \\alpha$, $\\alpha \\in \\mathbb{R}$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : $(e^{x^3})' = 3x^2e^{x^3}$, donc $\\left(\\frac{1}{3}e^{x^3}\\right)' = x^2e^{x^3}$."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p04_q6",
          "type": "mcq",
          "prompt": "Quelle est la primitive sur $\\mathbb{R}$ de $f(x) = (2x + 1)e^x$ qui s'annule en $0$ ?",
          "options": [
            "$F(x) = (2x - 1)e^x + 1$",
            "$F(x) = (2x - 1)e^x$",
            "$F(x) = (x^2 + x)e^x$",
            "$F(x) = (2x + 3)e^x - 3$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "C'est bien une primitive de $f$. Mais que vaut-elle en $0$ ?",
            "On ne primitive pas un produit facteur par facteur. Dérive ta réponse pour vérifier.",
            "Vérifie en dérivant : $(2x + 3)e^x$ donne $(2x + 5)e^x$. Cherche $F(x) = (\\alpha x + \\beta)e^x + c$."
          ],
          "explanation": "Avec $F(x) = (\\alpha x + \\beta)e^x + c$, $F'(x) = (\\alpha x + \\alpha + \\beta)e^x$ : $\\alpha = 2$ et $\\beta = -1$. Puis $F(0) = -1 + c = 0$ donne $c = 1$."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p04_relier",
          "type": "match",
          "prompt": "Dérivées et primitives de $e^u$ : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$(e^u)'$",
              "right": "$u'e^u$"
            },
            {
              "left": "$(e^{2\\cos x})'$",
              "right": "$-2\\sin x \\times e^{2\\cos x}$"
            },
            {
              "left": "Primitives de $u'e^u$",
              "right": "$e^u + c$"
            },
            {
              "left": "Une primitive de $xe^{x^2}$",
              "right": "$\\frac{1}{2}e^{x^2}$"
            }
          ],
          "explanation": "$(e^u)' = u'e^u$ : pour $e^{2\\cos x}$, $u' = -2\\sin x$. Réciproquement, $u'e^u$ a pour primitives $e^u + c$. $xe^{x^2} = \\frac{1}{2} \\times 2x e^{x^2}$ : une primitive est $\\frac{1}{2}e^{x^2}$."
        }
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l07_exponentielle_p05",
      "order": 5,
      "title": "Exponentielle de base a et fonctions puissances",
      "summary": "a^x = e^{x·ln a} ; x^α = e^{α·ln x} ; l'exponentielle croît plus vite que toute puissance, le logarithme moins vite.",
      "conceptExplanation": "Exponentielle de base $a$ : soit $a$ un nombre réel strictement positif. On appelle fonction exponentielle de base $a$, notée $\\exp_a$, la fonction $x \\mapsto a^x$ définie sur $\\mathbb{R}$ par $a^x = e^{x\\ln a}$.\nRemarques : pour tout réel $x$, $a^x > 0$ ; la fonction exponentielle de base $1$ est la fonction constante $x \\mapsto 1$ ; la fonction exponentielle de base $e$ est la fonction exponentielle népérienne.\nDérivée et sens de variation : pour $a > 0$ et $a \\neq 1$, $\\exp_a$ est dérivable sur $\\mathbb{R}$ et $\\exp_a'(x) = \\ln(a) \\times a^x$. Si $0 < a < 1$, $\\ln(a) < 0$ donc $\\exp_a$ est strictement décroissante ; si $a > 1$, $\\ln(a) > 0$ donc $\\exp_a$ est strictement croissante.\nConséquence : $a^x = a^y \\iff x = y$ ; si $0 < a < 1$, $a^x < a^y \\iff x > y$ ; si $a > 1$, $a^x < a^y \\iff x < y$.\nLimites : si $0 < a < 1$, $\\lim_{x \\to +\\infty} a^x = 0$ et $\\lim_{x \\to -\\infty} a^x = +\\infty$ ; si $a > 1$, $\\lim_{x \\to +\\infty} a^x = +\\infty$ et $\\lim_{x \\to -\\infty} a^x = 0$.\nFonctions puissances : soit $\\alpha$ un nombre réel non nul. On appelle fonction puissance d'exposant $\\alpha$ la fonction $x \\mapsto x^\\alpha$, définie sur $]0 ; +\\infty[$ par $x^\\alpha = e^{\\alpha\\ln x}$.\nCroissances comparées : soit $\\alpha > 0$. On a $\\lim_{x \\to +\\infty} \\frac{\\ln x}{x^\\alpha} = 0$ ; $\\lim_{x \\to 0^+} x^\\alpha\\ln x = 0$ ; $\\lim_{x \\to +\\infty} \\frac{e^x}{x^\\alpha} = +\\infty$ ; $\\lim_{x \\to +\\infty} x^\\alpha e^{-x} = 0$.",
      "keyRule": "a^x = e^{x·ln a} ; (a^x)' = ln a · a^x. x^α = e^{α·ln x}. e^x l'emporte sur x^α ; ln x est dominé par x^α.",
      "formulas": [
        {
          "name": "Exponentielle de base a",
          "formula": "a^x = e^{x\\ln a},\\quad (a^x)' = \\ln(a) \\times a^x",
          "note": "Pour a > 0, a ≠ 1."
        },
        {
          "name": "Croissances comparées",
          "formula": "\\lim_{x \\to +\\infty} \\frac{\\ln x}{x^\\alpha} = 0,\\quad \\lim_{x \\to +\\infty} \\frac{e^x}{x^\\alpha} = +\\infty,\\quad \\lim_{x \\to +\\infty} x^\\alpha e^{-x} = 0",
          "note": "Pour α > 0."
        }
      ],
      "workedExample": {
        "title": "Résoudre $2^{x-9} = 8^{3x+1}$",
        "statement": "Résous dans $\\mathbb{R}$ l'équation $2^{x-9} = 8^{3x+1}$.",
        "methodSteps": [
          "On écrit $8$ comme une puissance de $2$ : $8^{3x+1} = 2^{3(3x+1)}$.",
          "L'équation devient $2^{x-9} = 2^{3(3x+1)}$, donc $x - 9 = 3(3x + 1)$.",
          "On résout : $x - 9 = 9x + 3$, donc $-8x = 12$ et $x = -\\frac{3}{2}$."
        ],
        "conclusion": "$S_{\\mathbb{R}} = \\{-\\frac{3}{2}\\}$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "L'exponentielle de base a",
          "stepTheme": "L'exponentielle de base a",
          "stepBadge": "L'exponentielle de base a",
          "paragraphText": "• Soit $a > 0$. On appelle fonction exponentielle de base $a$ la fonction $x \\mapsto a^x$ définie sur $\\mathbb{R}$ par $a^x = e^{x\\ln a}$.\nExemples : $5^x = e^{x\\ln 5}$ et $12^x = e^{x\\ln 12}$.\nPour tout réel $x$, $a^x > 0$ ; la fonction de base $1$ est constante égale à $1$ ; celle de base $e$ est l'exponentielle népérienne.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p05_q1",
            "type": "fill_words",
            "prompt": "À l'aide de l'exponentielle népérienne, le nombre $(0{,}5)^x$ s'écrit ___.",
            "options": ["$e^{-x\\ln 2}$","$e^{x\\ln 2}$","$e^{0{,}5\\ln x}$","$-e^{x\\ln 2}$"],
            "correctAnswerIndex": 0,
            "explanation": "$(0{,}5)^x = e^{x\\ln 0{,}5}$ et $\\ln 0{,}5 = \\ln\\frac{1}{2} = -\\ln 2$ : $(0{,}5)^x = e^{-x\\ln 2}$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Dérivée et sens de variation de $a^x$",
          "stepTheme": "Dérivée et sens de variation de $a^x$",
          "stepBadge": "Dérivée et sens de variation de $a^x$",
          "paragraphText": "• Pour $a > 0$ et $a \\neq 1$, $\\exp_a$ est dérivable sur $\\mathbb{R}$ et $\\exp_a'(x) = \\ln(a) \\times a^x$.\nSi $0 < a < 1$, $\\ln(a) < 0$ donc $\\exp_a$ est strictement décroissante ; si $a > 1$, $\\ln(a) > 0$ donc $\\exp_a$ est strictement croissante.\nConséquence : si $0 < a < 1$, $a^x < a^y \\iff x > y$ (le sens s'inverse) ; si $a > 1$, $a^x < a^y \\iff x < y$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p05_q2",
            "type": "mcq",
            "prompt": "Que vaut la dérivée de $x \\mapsto 5^x - x^5$ sur $]0 ; +\\infty[$ ?",
            "options": [
              "$\\ln(5) \\times 5^x - 5x^4$",
              "$x5^{x-1} - 5x^4$",
              "$5^x - 5x^4$",
              "$\\ln(5) \\times 5^x - \\ln(5) \\times x^5$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "La règle $nx^{n-1}$ marche quand la variable est en bas. Dans $5^x$, la variable est en exposant : écris $5^x = e^{x\\ln 5}$.",
              "Seule $e^x$ est égale à sa dérivée. Écris $5^x = e^{x\\ln 5}$ et dérive l'exposant.",
              "Le premier terme est bon. Dans $x^5$, la variable est en bas : quelle règle utilise-t-on ?"
            ],
            "explanation": "$(5^x)' = \\ln(5) \\times 5^x$ (variable en exposant) et $(x^5)' = 5x^4$ (variable en bas)."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "Résoudre $2^{x-9} = 8^{3x+1}$",
          "stepTheme": "Résoudre $2^{x-9} = 8^{3x+1}$",
          "stepBadge": "Résoudre $2^{x-9} = 8^{3x+1}$",
          "paragraphText": "• $2^{x-9} = 8^{3x+1} \\iff 2^{x-9} = 2^{3(3x+1)} \\iff x - 9 = 3(3x + 1)$.\nOn résout : $x - 9 = 9x + 3$, donc $-8x = 12$ et $x = -\\frac{3}{2}$.\nDonc $S_{\\mathbb{R}} = \\{-\\frac{3}{2}\\}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p05_q3",
            "type": "fill_words",
            "prompt": "L'équation $3^{x+4} = 9^{x-1}$ a pour solution $x$ = ___.",
            "options": ["$6$","$-6$","$2$","$5$"],
            "correctAnswerIndex": 0,
            "explanation": "$9^{x-1} = 3^{2(x-1)}$, donc $x + 4 = 2x - 2$ et $x = 6$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Résoudre $(0{,}7)^{-x} < (0{,}7)^{-5x+1}$",
          "stepTheme": "Résoudre $(0{,}7)^{-x} < (0{,}7)^{-5x+1}$",
          "stepBadge": "Résoudre $(0{,}7)^{-x} < (0{,}7)^{-5x+1}$",
          "paragraphText": "• La base $0{,}7$ est entre $0$ et $1$ : la fonction $x \\mapsto (0{,}7)^x$ est strictement décroissante, donc l'inégalité s'inverse sur les exposants.\n$(0{,}7)^{-x} < (0{,}7)^{-5x+1} \\iff -x > -5x + 1 \\iff 4x > 1 \\iff x > \\frac{1}{4}$.\nDonc $S_{\\mathbb{R}} = \\left]\\frac{1}{4} ; +\\infty\\right[$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p05_q4",
            "type": "mcq",
            "prompt": "Quel est l'ensemble des solutions dans $\\mathbb{R}$ de $(0{,}4)^{2x} > (0{,}4)^{x+3}$ ?",
            "options": ["$]-\\infty ; 3[$","$]3 ; +\\infty[$","$]-\\infty ; 3]$","$]-3 ; +\\infty[$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "La base $0{,}4$ est plus petite que $1$ : la fonction $x \\mapsto (0{,}4)^x$ monte-t-elle ou descend-elle ?",
              "L'inégalité de départ est stricte : la borne est-elle solution ?",
              "Compare les exposants $2x$ et $x + 3$, en inversant le sens. Que vaut la borne ?"
            ],
            "explanation": "Comme $0 < 0{,}4 < 1$, la fonction $x \\mapsto (0{,}4)^x$ est décroissante : l'inégalité s'inverse, $2x < x + 3$, soit $x < 3$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "definition",
          "stepTitle": "Les fonctions puissances $x^\\alpha$",
          "stepTheme": "Les fonctions puissances $x^\\alpha$",
          "stepBadge": "Les fonctions puissances $x^\\alpha$",
          "paragraphText": "• Soit $\\alpha$ un réel non nul. La fonction puissance d'exposant $\\alpha$ est $x \\mapsto x^\\alpha$, définie sur $]0 ; +\\infty[$ par $x^\\alpha = e^{\\alpha\\ln x}$.\nLes règles de calcul sur les puissances d'exposants rationnels s'appliquent à ces fonctions puissances d'exposants réels.\nExemples : $x^{\\frac{1}{2}} = \\sqrt{x}$ ; $x^{-1} = \\frac{1}{x}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p05_q5",
            "type": "mcq",
            "prompt": "Pour $x > 0$, le nombre $e^{-2\\ln x}$ est égal à :",
            "options": [
              "$\\frac{1}{x^2}$",
              "$-2x$",
              "$-x^2$",
              "$\\frac{1}{2x}$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$x^\\alpha = e^{\\alpha\\ln x}$ : avec $\\alpha = -2$, on obtient $x^{-2} = \\frac{1}{x^2}$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Les croissances comparées",
          "stepTheme": "Les croissances comparées",
          "stepBadge": "Les croissances comparées",
          "paragraphText": "• Pour $\\alpha > 0$ : $\\lim_{x \\to +\\infty} \\frac{\\ln x}{x^\\alpha} = 0$ ; $\\lim_{x \\to 0^+} x^\\alpha\\ln x = 0$ ; $\\lim_{x \\to +\\infty} \\frac{e^x}{x^\\alpha} = +\\infty$ ; $\\lim_{x \\to +\\infty} x^\\alpha e^{-x} = 0$.\nExemples : $\\lim_{x \\to +\\infty} \\frac{\\ln x}{x^5} = 0$ ; $\\lim_{x \\to 0^+} x^2\\ln x = 0$ ; $\\lim_{x \\to +\\infty} \\frac{e^x}{x^3} = +\\infty$ ; $\\lim_{x \\to +\\infty} x^8 e^{-x} = 0$.\nL'exponentielle l'emporte sur toute puissance, qui l'emporte sur le logarithme.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p05_q6",
            "type": "true_false",
            "prompt": "On a $\\lim_{x \\to +\\infty} x^{10}e^{-x} = +\\infty$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : en $+\\infty$, l'exponentielle l'emporte sur toute puissance de $x$, même $x^{10}$. La limite est $0$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier base a et puissances",
          "stepTheme": "Retenir : relier base a et puissances",
          "stepBadge": "Retenir : relier base a et puissances",
          "paragraphText": "Toute puissance réelle se ramène à l'exponentielle.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p05_relier",
            "type": "match",
            "prompt": "Exponentielle de base $a > 0$ et fonctions puissances : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$a^x$",
                "right": "$e^{x\\ln a}$"
              },
              {
                "left": "$(a^x)'$",
                "right": "$\\ln(a) \\times a^x$"
              },
              {
                "left": "$2^{x-9} = 8^{3x+1}$",
                "right": "$x = -\\frac{3}{2}$"
              },
              {
                "left": "$\\lim_{x \\to +\\infty} \\frac{\\ln x}{x^\\alpha}$, $\\alpha > 0$",
                "right": "$0$"
              }
            ],
            "explanation": "$a^x = e^{x\\ln a}$, donc $(a^x)' = \\ln(a) \\times a^x$. $8 = 2^3$, donc $x - 9 = 3(3x + 1)$, soit $-8x = 12$ et $x = -\\frac{3}{2}$. Par croissances comparées, $\\ln x$ est dominé par $x^\\alpha$ : le quotient tend vers $0$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p05_q1",
          "type": "fill_words",
          "prompt": "À l'aide de l'exponentielle népérienne, le nombre $(0{,}5)^x$ s'écrit ___.",
          "options": ["$e^{-x\\ln 2}$","$e^{x\\ln 2}$","$e^{0{,}5\\ln x}$","$-e^{x\\ln 2}$"],
          "correctAnswerIndex": 0,
          "explanation": "$(0{,}5)^x = e^{x\\ln 0{,}5}$ et $\\ln 0{,}5 = \\ln\\frac{1}{2} = -\\ln 2$ : $(0{,}5)^x = e^{-x\\ln 2}$."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p05_q2",
          "type": "mcq",
          "prompt": "Que vaut la dérivée de $x \\mapsto 5^x - x^5$ sur $]0 ; +\\infty[$ ?",
          "options": [
            "$\\ln(5) \\times 5^x - 5x^4$",
            "$x5^{x-1} - 5x^4$",
            "$5^x - 5x^4$",
            "$\\ln(5) \\times 5^x - \\ln(5) \\times x^5$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "La règle $nx^{n-1}$ marche quand la variable est en bas. Dans $5^x$, la variable est en exposant : écris $5^x = e^{x\\ln 5}$.",
            "Seule $e^x$ est égale à sa dérivée. Écris $5^x = e^{x\\ln 5}$ et dérive l'exposant.",
            "Le premier terme est bon. Dans $x^5$, la variable est en bas : quelle règle utilise-t-on ?"
          ],
          "explanation": "$(5^x)' = \\ln(5) \\times 5^x$ (variable en exposant) et $(x^5)' = 5x^4$ (variable en bas)."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p05_q3",
          "type": "fill_words",
          "prompt": "L'équation $3^{x+4} = 9^{x-1}$ a pour solution $x$ = ___.",
          "options": ["$6$","$-6$","$2$","$5$"],
          "correctAnswerIndex": 0,
          "explanation": "$9^{x-1} = 3^{2(x-1)}$, donc $x + 4 = 2x - 2$ et $x = 6$."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p05_q4",
          "type": "mcq",
          "prompt": "Quel est l'ensemble des solutions dans $\\mathbb{R}$ de $(0{,}4)^{2x} > (0{,}4)^{x+3}$ ?",
          "options": ["$]-\\infty ; 3[$","$]3 ; +\\infty[$","$]-\\infty ; 3]$","$]-3 ; +\\infty[$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "La base $0{,}4$ est plus petite que $1$ : la fonction $x \\mapsto (0{,}4)^x$ monte-t-elle ou descend-elle ?",
            "L'inégalité de départ est stricte : la borne est-elle solution ?",
            "Compare les exposants $2x$ et $x + 3$, en inversant le sens. Que vaut la borne ?"
          ],
          "explanation": "Comme $0 < 0{,}4 < 1$, la fonction $x \\mapsto (0{,}4)^x$ est décroissante : l'inégalité s'inverse, $2x < x + 3$, soit $x < 3$."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p05_q5",
          "type": "mcq",
          "prompt": "Pour $x > 0$, le nombre $e^{-2\\ln x}$ est égal à :",
          "options": [
            "$\\frac{1}{x^2}$",
            "$-2x$",
            "$-x^2$",
            "$\\frac{1}{2x}$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$x^\\alpha = e^{\\alpha\\ln x}$ : avec $\\alpha = -2$, on obtient $x^{-2} = \\frac{1}{x^2}$."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p05_q6",
          "type": "true_false",
          "prompt": "On a $\\lim_{x \\to +\\infty} x^{10}e^{-x} = +\\infty$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Faux : en $+\\infty$, l'exponentielle l'emporte sur toute puissance de $x$, même $x^{10}$. La limite est $0$."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p05_relier",
          "type": "match",
          "prompt": "Exponentielle de base $a > 0$ et fonctions puissances : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$a^x$",
              "right": "$e^{x\\ln a}$"
            },
            {
              "left": "$(a^x)'$",
              "right": "$\\ln(a) \\times a^x$"
            },
            {
              "left": "$2^{x-9} = 8^{3x+1}$",
              "right": "$x = -\\frac{3}{2}$"
            },
            {
              "left": "$\\lim_{x \\to +\\infty} \\frac{\\ln x}{x^\\alpha}$, $\\alpha > 0$",
              "right": "$0$"
            }
          ],
          "explanation": "$a^x = e^{x\\ln a}$, donc $(a^x)' = \\ln(a) \\times a^x$. $8 = 2^3$, donc $x - 9 = 3(3x + 1)$, soit $-8x = 12$ et $x = -\\frac{3}{2}$. Par croissances comparées, $\\ln x$ est dominé par $x^\\alpha$ : le quotient tend vers $0$."
        }
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l07_exponentielle_p06",
      "order": 6,
      "title": "Applications : médicament, publicité, population",
      "summary": "L'exponentielle modélise la décroissance d'un médicament, la diffusion d'une publicité et la croissance d'une population.",
      "conceptExplanation": "Application 1 (médicament) : la masse $M$ (en mg) d'un médicament encore présent dans le sang, $t$ heures après sa prise, est $M(t) = 50e^{-0{,}75t}$. La prochaine prise se fera lorsque le taux de présence est en dessous de $20\\%$ de la dose initiale, soit $M(t) < 10$ : $50e^{-0{,}75t} < 10$ donne $e^{-0{,}75t} < 0{,}2$, soit $-0{,}75t < \\ln(0{,}2)$ et $t > \\frac{\\ln(0{,}2)}{-0{,}75} \\approx 2{,}15$ heures.\nApplication 2 (publicité) : la proportion $P$ de la population au courant des offres après $t$ jours est $P(t) = 1 - e^{-0{,}21t}$. On veut $P(t) \\geq 0{,}9$ : $1 - e^{-0{,}21t} \\geq 0{,}9$ donne $e^{-0{,}21t} \\leq 0{,}1$, soit $-0{,}21t \\leq \\ln(0{,}1)$ et $t \\geq \\frac{\\ln(0{,}1)}{-0{,}21} \\approx 10{,}96$. Il faut donc $11$ jours de publicité : l'affirmation « cela n'excédera pas une semaine » est fausse.\nApplication 3 (population) : une zone compte $10200$ habitants et sa population évolue suivant $10200e^{0{,}5n}$ où $n$ est le nombre d'années. Elle dépassera $20000$ habitants quand $10200e^{0{,}5n} > 20000$, soit $e^{0{,}5n} > \\frac{200}{102}$, donc $n > 2\\ln\\left(\\frac{200}{102}\\right) \\approx 1{,}35$ : dès la $2$ème année.\nApplication 4 (pouvoir d'achat) : le pouvoir d'achat d'un dollar actuel dans $t$ années est $A(t) = 0{,}95^t$. Il sera la moitié de ce qu'il est aujourd'hui quand $0{,}95^t = 0{,}5$, soit $t = \\frac{\\ln(0{,}5)}{\\ln(0{,}95)} \\approx 13{,}5$ années.",
      "keyRule": "Modéliser avec e^{kt}, puis résoudre l'inéquation en prenant le logarithme (attention au signe quand on divise).",
      "formulas": [],
      "workedExample": {
        "title": "La durée de la publicité",
        "statement": "La proportion de la population au courant des offres après $t$ jours est $P(t) = 1 - e^{-0{,}21t}$. Combien de jours de publicité faut-il pour que $90\\%$ de la population soit au courant ?",
        "methodSteps": [
          "On résout $P(t) \\geq 0{,}9$ : $1 - e^{-0{,}21t} \\geq 0{,}9$ donne $e^{-0{,}21t} \\leq 0{,}1$.",
          "En prenant le logarithme : $-0{,}21t \\leq \\ln(0{,}1)$.",
          "On divise par $-0{,}21 < 0$ (le sens change) : $t \\geq \\frac{\\ln(0{,}1)}{-0{,}21} \\approx 10{,}96$.",
          "Il faut donc $11$ jours de publicité."
        ],
        "conclusion": "Il faut 11 jours : l'affirmation « pas plus d'une semaine » est fausse."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "exemple",
          "stepTitle": "Le médicament dans le sang",
          "stepTheme": "Le médicament dans le sang",
          "stepBadge": "Le médicament dans le sang",
          "paragraphText": "• La masse de médicament encore présente dans le sang $t$ heures après la prise est $M(t) = 50e^{-0{,}75t}$ (en mg).\nLa prochaine prise se fera quand le taux est en dessous de $20\\%$ de la dose initiale, soit $M(t) < 10$.\n$50e^{-0{,}75t} < 10$ donne $e^{-0{,}75t} < 0{,}2$, soit $-0{,}75t < \\ln(0{,}2)$ et $t > \\frac{\\ln(0{,}2)}{-0{,}75} \\approx 2{,}15$ heures.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p06_q1",
            "type": "fill_words",
            "prompt": "Avec $M(t) = 80e^{-0{,}5t}$, la masse de médicament (en mg) passe sous $20$ mg au bout d'environ ___ heures.",
            "options": [
              "$2{,}77$",
              "$1{,}39$",
              "$4$",
              "$0{,}69$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$e^{-0{,}5t} < \\frac{20}{80} = 0{,}25$ donne $t > \\frac{\\ln 4}{0{,}5} \\approx 2{,}77$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "La durée de la publicité",
          "stepTheme": "La durée de la publicité",
          "stepBadge": "La durée de la publicité",
          "paragraphText": "• La proportion de la population au courant des offres après $t$ jours est $P(t) = 1 - e^{-0{,}21t}$.\nOn veut $P(t) \\geq 0{,}9$ : $e^{-0{,}21t} \\leq 0{,}1$, soit $t \\geq \\frac{\\ln(0{,}1)}{-0{,}21} \\approx 10{,}96$.\nIl faut donc $11$ jours de publicité.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p06_q2",
            "type": "fill_words",
            "prompt": "La proportion de la population au courant d'une offre après $t$ jours est $P(t) = 1 - e^{-0{,}3t}$. Pour que $95\\%$ de la population soit au courant, il faut ___ jours de publicité.",
            "options": ["$10$","$9$","$20$","$95$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Vérifie : $P(9) = 1 - e^{-2{,}7} \\approx 0{,}933$. Est-ce au moins $0{,}95$ ?",
              "Tu as trouvé $e^{0{,}3t} \\geq 20$. Il reste à prendre le logarithme, puis à diviser par $0{,}3$.",
              "$95$ est un pourcentage. Résous $1 - e^{-0{,}3t} \\geq 0{,}95$."
            ],
            "explanation": "$P(t) \\geq 0{,}95$ donne $e^{-0{,}3t} \\leq 0{,}05$, soit $t \\geq \\frac{\\ln 20}{0{,}3} \\approx 9{,}99$ : il faut $10$ jours."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "methode",
          "stepTitle": "L'affirmation « pas plus d'une semaine » est fausse",
          "stepTheme": "L'affirmation « pas plus d'une semaine » est fausse",
          "stepBadge": "L'affirmation « pas plus d'une semaine » est fausse",
          "paragraphText": "• Un camarade affirme que la publicité n'excédera pas une semaine ($7$ jours).\nOr il faut $11$ jours pour atteindre $90\\%$ de la population : $11 > 7$, donc l'affirmation est fausse.\nC'est l'intérêt de la modélisation : trancher une affirmation par le calcul.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p06_q3",
            "type": "true_false",
            "prompt": "La proportion de la population au courant d'une offre après $t$ jours est $P(t) = 1 - e^{-0{,}25t}$. Cinq jours suffisent pour que $70\\%$ de la population soit au courant.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : $P(5) = 1 - e^{-1{,}25} \\approx 0{,}71$, ce qui dépasse $0{,}70$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "La croissance de la population",
          "stepTheme": "La croissance de la population",
          "stepBadge": "La croissance de la population",
          "paragraphText": "• Une zone compte $10200$ habitants et sa population évolue suivant $10200e^{0{,}5n}$ où $n$ est le nombre d'années.\nElle dépassera $20000$ habitants quand $10200e^{0{,}5n} > 20000$, soit $e^{0{,}5n} > \\frac{200}{102}$.\nDonc $0{,}5n > \\ln\\left(\\frac{200}{102}\\right)$ et $n > 2\\ln\\left(\\frac{200}{102}\\right) \\approx 1{,}35$ : la population dépassera $20000$ habitants dès la $2$ème année.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p06_q4",
            "type": "mcq",
            "prompt": "Une population de $8000$ habitants évolue suivant $8000e^{0{,}2n}$, où $n$ est le nombre d'années. Au bout de combien d'années dépassera-t-elle $20000$ habitants ?",
            "options": ["Dès la $1$ère année","Dès la $3$ème année","Dès la $5$ème année","Dès la $10$ème année"],
            "correctAnswerIndex": 2,
            "wrongHints": [
              "Vérifie : au bout d'un an, $8000e^{0{,}2} \\approx 9771$ habitants.",
              "Vérifie : au bout de $3$ ans, $8000e^{0{,}6} \\approx 14577$ habitants.",
              null,
              "Au bout de $10$ ans, c'est dépassé depuis longtemps. Résous $e^{0{,}2n} > 2{,}5$ avec le logarithme."
            ],
            "explanation": "$8000e^{0{,}2n} > 20000$ donne $e^{0{,}2n} > 2{,}5$, soit $n > 5\\ln(2{,}5) \\approx 4{,}58$ : c'est dès la $5$ème année."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Le pouvoir d'achat d'un dollar",
          "stepTheme": "Le pouvoir d'achat d'un dollar",
          "stepBadge": "Le pouvoir d'achat d'un dollar",
          "paragraphText": "• Le pouvoir d'achat d'un dollar actuel dans $t$ années est $A(t) = 0{,}95^t$.\nIl sera la moitié de ce qu'il est aujourd'hui quand $0{,}95^t = 0{,}5$.\nEn prenant le logarithme : $t\\ln(0{,}95) = \\ln(0{,}5)$, donc $t = \\frac{\\ln(0{,}5)}{\\ln(0{,}95)} \\approx 13{,}5$ années.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p06_q5",
            "type": "mcq",
            "prompt": "La valeur d'une moto est multipliée par $0{,}8$ chaque année : après $t$ années, il en reste la fraction $V(t) = 0{,}8^t$. Au bout de combien de temps a-t-elle perdu la moitié de sa valeur ?",
            "options": [
              "Environ $2{,}5$ ans",
              "Environ $3{,}1$ ans",
              "Environ $5$ ans",
              "Environ $1{,}6$ an"
            ],
            "correctAnswerIndex": 1,
            "explanation": "$0{,}8^t = 0{,}5$ donne $t = \\frac{\\ln(0{,}5)}{\\ln(0{,}8)} \\approx 3{,}1$ années. (On ne divise pas $50\\%$ par $20\\%$ : la baisse se calcule chaque année sur une valeur plus petite.)"
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Diviser par un nombre négatif inverse le sens",
          "stepTheme": "Diviser par un nombre négatif inverse le sens",
          "stepBadge": "Diviser par un nombre négatif inverse le sens",
          "paragraphText": "• Dans la publicité, on passe de $-0{,}21t \\leq \\ln(0{,}1)$ à $t \\geq \\frac{\\ln(0{,}1)}{-0{,}21}$ : le sens change car on divise par $-0{,}21 < 0$.\nPiège : oublier d'inverser le sens donne $t \\leq 10{,}96$, ce qui est faux (à $t = 0$, $P(0) = 0 < 0{,}9$).\nVérification : $P(11) = 1 - e^{-2{,}31} \\approx 1 - 0{,}099 = 0{,}901 \\geq 0{,}9$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p06_q6",
            "type": "mcq",
            "prompt": "L'inégalité $-0{,}4t \\leq \\ln(0{,}05)$ équivaut à :",
            "options": [
              "$t \\geq \\frac{\\ln(0{,}05)}{-0{,}4}$",
              "$t \\leq \\frac{\\ln(0{,}05)}{-0{,}4}$",
              "$t \\geq \\frac{-0{,}4}{\\ln(0{,}05)}$",
              "$t \\leq \\ln(0{,}05) + 0{,}4$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "On divise par $-0{,}4$, un nombre négatif : le sens de l'inégalité s'inverse."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les applications",
          "stepTheme": "Retenir : relier les applications",
          "stepBadge": "Retenir : relier les applications",
          "paragraphText": "On modélise avec e^(kt), puis on résout avec le logarithme.\nAvant de continuer, vérifie que tu sais relier chaque situation à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l07_exponentielle_p06_relier",
            "type": "match",
            "prompt": "Médicament $M(t) = 50e^{-0{,}75t}$, publicité $P(t) = 1 - e^{-0{,}21t}$, pouvoir d'achat $0{,}95^t$ : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$M(0)$",
                "right": "$50$ mg"
              },
              {
                "left": "$P(t) \\geq 0{,}9$",
                "right": "Au moins $11$ jours"
              },
              {
                "left": "Diviser par $-0{,}21$",
                "right": "Le sens de l'inégalité change"
              },
              {
                "left": "Pouvoir d'achat divisé par $2$",
                "right": "Environ $13{,}5$ années"
              }
            ],
            "explanation": "$M(0) = 50e^0 = 50$ mg. $P(t) \\geq 0{,}9$ donne $-0{,}21t \\leq \\ln(0{,}1)$ : on divise par un négatif, le sens change, et $t \\geq 10{,}96$, soit $11$ jours. $0{,}95^t = 0{,}5$ donne $t = \\frac{\\ln(0{,}5)}{\\ln(0{,}95)} \\approx 13{,}5$ années."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p06_q1",
          "type": "fill_words",
          "prompt": "Avec $M(t) = 80e^{-0{,}5t}$, la masse de médicament (en mg) passe sous $20$ mg au bout d'environ ___ heures.",
          "options": [
            "$2{,}77$",
            "$1{,}39$",
            "$4$",
            "$0{,}69$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$e^{-0{,}5t} < \\frac{20}{80} = 0{,}25$ donne $t > \\frac{\\ln 4}{0{,}5} \\approx 2{,}77$."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p06_q2",
          "type": "fill_words",
          "prompt": "La proportion de la population au courant d'une offre après $t$ jours est $P(t) = 1 - e^{-0{,}3t}$. Pour que $95\\%$ de la population soit au courant, il faut ___ jours de publicité.",
          "options": ["$10$","$9$","$20$","$95$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Vérifie : $P(9) = 1 - e^{-2{,}7} \\approx 0{,}933$. Est-ce au moins $0{,}95$ ?",
            "Tu as trouvé $e^{0{,}3t} \\geq 20$. Il reste à prendre le logarithme, puis à diviser par $0{,}3$.",
            "$95$ est un pourcentage. Résous $1 - e^{-0{,}3t} \\geq 0{,}95$."
          ],
          "explanation": "$P(t) \\geq 0{,}95$ donne $e^{-0{,}3t} \\leq 0{,}05$, soit $t \\geq \\frac{\\ln 20}{0{,}3} \\approx 9{,}99$ : il faut $10$ jours."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p06_q3",
          "type": "true_false",
          "prompt": "La proportion de la population au courant d'une offre après $t$ jours est $P(t) = 1 - e^{-0{,}25t}$. Cinq jours suffisent pour que $70\\%$ de la population soit au courant.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : $P(5) = 1 - e^{-1{,}25} \\approx 0{,}71$, ce qui dépasse $0{,}70$."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p06_q4",
          "type": "mcq",
          "prompt": "Une population de $8000$ habitants évolue suivant $8000e^{0{,}2n}$, où $n$ est le nombre d'années. Au bout de combien d'années dépassera-t-elle $20000$ habitants ?",
          "options": ["Dès la $1$ère année","Dès la $3$ème année","Dès la $5$ème année","Dès la $10$ème année"],
          "correctAnswerIndex": 2,
          "wrongHints": [
            "Vérifie : au bout d'un an, $8000e^{0{,}2} \\approx 9771$ habitants.",
            "Vérifie : au bout de $3$ ans, $8000e^{0{,}6} \\approx 14577$ habitants.",
            null,
            "Au bout de $10$ ans, c'est dépassé depuis longtemps. Résous $e^{0{,}2n} > 2{,}5$ avec le logarithme."
          ],
          "explanation": "$8000e^{0{,}2n} > 20000$ donne $e^{0{,}2n} > 2{,}5$, soit $n > 5\\ln(2{,}5) \\approx 4{,}58$ : c'est dès la $5$ème année."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p06_q5",
          "type": "mcq",
          "prompt": "La valeur d'une moto est multipliée par $0{,}8$ chaque année : après $t$ années, il en reste la fraction $V(t) = 0{,}8^t$. Au bout de combien de temps a-t-elle perdu la moitié de sa valeur ?",
          "options": [
            "Environ $2{,}5$ ans",
            "Environ $3{,}1$ ans",
            "Environ $5$ ans",
            "Environ $1{,}6$ an"
          ],
          "correctAnswerIndex": 1,
          "explanation": "$0{,}8^t = 0{,}5$ donne $t = \\frac{\\ln(0{,}5)}{\\ln(0{,}8)} \\approx 3{,}1$ années. (On ne divise pas $50\\%$ par $20\\%$ : la baisse se calcule chaque année sur une valeur plus petite.)"
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p06_q6",
          "type": "mcq",
          "prompt": "L'inégalité $-0{,}4t \\leq \\ln(0{,}05)$ équivaut à :",
          "options": [
            "$t \\geq \\frac{\\ln(0{,}05)}{-0{,}4}$",
            "$t \\leq \\frac{\\ln(0{,}05)}{-0{,}4}$",
            "$t \\geq \\frac{-0{,}4}{\\ln(0{,}05)}$",
            "$t \\leq \\ln(0{,}05) + 0{,}4$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "On divise par $-0{,}4$, un nombre négatif : le sens de l'inégalité s'inverse."
        },
        {
          "id": "terminale_c_maths_numerique_l07_exponentielle_p06_relier",
          "type": "match",
          "prompt": "Médicament $M(t) = 50e^{-0{,}75t}$, publicité $P(t) = 1 - e^{-0{,}21t}$, pouvoir d'achat $0{,}95^t$ : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$M(0)$",
              "right": "$50$ mg"
            },
            {
              "left": "$P(t) \\geq 0{,}9$",
              "right": "Au moins $11$ jours"
            },
            {
              "left": "Diviser par $-0{,}21$",
              "right": "Le sens de l'inégalité change"
            },
            {
              "left": "Pouvoir d'achat divisé par $2$",
              "right": "Environ $13{,}5$ années"
            }
          ],
          "explanation": "$M(0) = 50e^0 = 50$ mg. $P(t) \\geq 0{,}9$ donne $-0{,}21t \\leq \\ln(0{,}1)$ : on divise par un négatif, le sens change, et $t \\geq 10{,}96$, soit $11$ jours. $0{,}95^t = 0{,}5$ donne $t = \\frac{\\ln(0{,}5)}{\\ln(0{,}95)} \\approx 13{,}5$ années."
        }
      ]
    }
  ]
};
