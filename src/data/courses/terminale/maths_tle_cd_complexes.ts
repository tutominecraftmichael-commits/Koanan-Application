import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Leçon 06 : Nombres complexes » (format v2 : mini-leçons de 5 à 8 étapes). Contenu vérifié : dans le livre 2025-2026, cette leçon est numérotée « Leçon 7 ».
// Source : https://lyc.ecole-ci.org/course/view.php?id=2849
export const MATHS_TLE_CD_L06_COMPLEXES: CurriculumChapter = {
  "id": "terminale_c_maths_numerique_l06_complexes",
  "subjectId": "maths",
  "gradeLevel": "terminale_c",
  "alsoForGrades": [
    "terminale_d"
  ],
  "order": 6,
  "title": "Leçon 6 : Nombres complexes",
  "summary": "Forme algébrique et opérations, conjugué et module, représentation géométrique, argument et formes trigonométrique et exponentielle, formules de Moivre et d'Euler, équations dans C et applications géométriques.",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=2849",
  "points": [
    {
      "id": "terminale_c_maths_numerique_l06_complexes_p01",
      "order": 1,
      "title": "Forme algébrique et opérations",
      "summary": "Un nombre complexe s'écrit z = a + ib avec i² = −1 ; on calcule dans C comme dans R.",
      "conceptExplanation": "On appelle nombre complexe tout nombre de la forme $a + ib$ où $a \\in \\mathbb{R}$, $b \\in \\mathbb{R}$ et $i^2 = -1$. L'ensemble des nombres complexes est noté $\\mathbb{C}$.\nTout nombre complexe $z$ s'écrit de façon unique sous la forme $z = a + ib$ : c'est sa forme algébrique. Le nombre réel $a$ est appelé la partie réelle du complexe, on note $a = \\mathcal{Re}(z)$ ; le nombre réel $b$ est appelé la partie imaginaire, on note $b = \\mathcal{Im}(z)$.\nUn nombre complexe dont la partie réelle est nulle est un imaginaire pur (ensemble $i\\mathbb{R}$) ; un nombre complexe dont la partie imaginaire est nulle est un nombre réel. On a $\\mathbb{R} \\subset \\mathbb{C}$ et $i\\mathbb{R} \\subset \\mathbb{C}$ ; le seul nombre complexe à la fois réel et imaginaire pur est $0$.\nLes calculs se font dans $\\mathbb{C}$ comme dans $\\mathbb{R}$ en tenant compte de $i^2 = -1$.\nOpérations : soient $z = a + ib$ et $z' = a' + ib'$.\n- $z + z' = (a + a') + i(b + b')$.\n- $z \\times z' = (aa' - bb') + i(ab' + a'b)$.\n- Pour $z \\neq 0$, $\\frac{1}{z} = \\frac{a}{a^2+b^2} - i\\frac{b}{a^2+b^2}$.\nÉgalité : $z = z' \\iff \\mathcal{Re}(z) = \\mathcal{Re}(z')$ et $\\mathcal{Im}(z) = \\mathcal{Im}(z')$ ; $z = 0 \\iff \\mathcal{Re}(z) = 0$ et $\\mathcal{Im}(z) = 0$.\nPuissances de $i$ : pour tout entier naturel $n$, $i^{4n} = 1$, $i^{4n+1} = i$, $i^{4n+2} = -1$, $i^{4n+3} = -i$.",
      "keyRule": "z = a + ib, i² = −1. Re(z) = a, Im(z) = b. Deux complexes sont égaux si leurs parties réelle et imaginaire sont égales.",
      "formulas": [
        {
          "name": "Produit de deux complexes",
          "formula": "(a + ib)(a' + ib') = (aa' - bb') + i(ab' + a'b)",
          "note": "On développe comme dans R en remplaçant i² par -1."
        },
        {
          "name": "Inverse d'un complexe non nul",
          "formula": "\\frac{1}{a + ib} = \\frac{a}{a^2+b^2} - i\\frac{b}{a^2+b^2}",
          "note": "On multiplie numérateur et dénominateur par le conjugué."
        }
      ],
      "workedExample": {
        "title": "La forme algébrique de $(2 - i)(3 + 2i)$",
        "statement": "Donne la forme algébrique de $z = (2 - i)(3 + 2i)$.",
        "methodSteps": [
          "On développe : $(2 - i)(3 + 2i) = 6 + 4i - 3i - 2i^2$.",
          "Comme $i^2 = -1$, on a $-2i^2 = 2$.",
          "Donc $z = 8 + i$."
        ],
        "conclusion": "$z = 8 + i$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La forme algébrique",
          "stepTheme": "La forme algébrique",
          "stepBadge": "La forme algébrique",
          "paragraphText": "• On appelle nombre complexe tout nombre de la forme $a + ib$ où $a \\in \\mathbb{R}$, $b \\in \\mathbb{R}$ et $i^2 = -1$.\nTout nombre complexe $z$ s'écrit de façon unique sous la forme $z = a + ib$ : c'est sa forme algébrique.\nLe nombre réel $a$ est la partie réelle, $a = \\mathcal{Re}(z)$ ; le nombre réel $b$ est la partie imaginaire, $b = \\mathcal{Im}(z)$.\nExemple : $z = 3 - 2i$ a pour partie réelle $3$ et pour partie imaginaire $-2$ ; $z = 5i$ est un imaginaire pur.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p01_q1",
            "type": "mcq",
            "prompt": "Soit $z = -7i + 4$. Que valent $\\mathcal{Re}(z)$ et $\\mathcal{Im}(z)$ ?",
            "options": [
              "$\\mathcal{Re}(z) = 4$ et $\\mathcal{Im}(z) = -7$",
              "$\\mathcal{Re}(z) = -7$ et $\\mathcal{Im}(z) = 4$",
              "$\\mathcal{Re}(z) = 4$ et $\\mathcal{Im}(z) = -7i$",
              "$\\mathcal{Re}(z) = 4$ et $\\mathcal{Im}(z) = 7$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$z = 4 - 7i$ : la partie réelle est $4$ et la partie imaginaire est le nombre réel $-7$, sans le $i$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "Addition et multiplication",
          "stepTheme": "Addition et multiplication",
          "stepBadge": "Addition et multiplication",
          "paragraphText": "• $(2 + 4i) + (-5 + i) = (2 - 5) + (4 + 1)i = -3 + 5i$.\n• $(2 - i)(3 + 2i) = (2 \\times 3 - (-1 \\times 2)) + (2 \\times 2 + 3 \\times (-1))i = 8 + i$.\nOn calcule dans $\\mathbb{C}$ comme dans $\\mathbb{R}$ en tenant compte de $i^2 = -1$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p01_q2",
            "type": "fill_words",
            "prompt": "Sous forme algébrique, le produit $(3 + i)(1 - 2i)$ vaut ___.",
            "options": ["$5 - 5i$","$1 - 5i$","$5 + 5i$","$3 - 2i$"],
            "correctAnswerIndex": 0,
            "explanation": "$3 - 6i + i - 2i^2 = 3 - 5i + 2 = 5 - 5i$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "L'inverse d'un complexe",
          "stepTheme": "L'inverse d'un complexe",
          "stepBadge": "L'inverse d'un complexe",
          "paragraphText": "• Pour $z = 1 - 3i$ non nul, $\\frac{2}{1 - 3i} = 2 \\times \\frac{1}{1 - 3i} = 2\\left(\\frac{1}{10} + i\\frac{3}{10}\\right) = \\frac{1}{5} + \\frac{3}{5}i$.\nMéthode : on multiplie le numérateur et le dénominateur par le conjugué du dénominateur, puis on utilise $i^2 = -1$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p01_q3",
            "type": "mcq",
            "prompt": "Que vaut $\\frac{5}{2 + i}$ sous forme algébrique ?",
            "options": ["$2 - i$","$2 + i$","$10 - 5i$","$\\frac{2}{5} - \\frac{1}{5}i$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Vérifie le conjugué du dénominateur : dans $2 + i$, on change le signe de la partie imaginaire.",
              "Le numérateur est bon. Il reste à diviser par $(2 + i)(2 - i)$, qui vaut $5$.",
              "C'est la valeur de $\\frac{1}{2 + i}$. Le numérateur de départ est $5$."
            ],
            "explanation": "On multiplie par le conjugué : $\\frac{5(2 - i)}{(2 + i)(2 - i)} = \\frac{5(2 - i)}{5} = 2 - i$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Égalité de deux complexes",
          "stepTheme": "Égalité de deux complexes",
          "stepBadge": "Égalité de deux complexes",
          "paragraphText": "• $z = z' \\iff \\mathcal{Re}(z) = \\mathcal{Re}(z')$ et $\\mathcal{Im}(z) = \\mathcal{Im}(z')$.\nExemple : soient $z = a + 2 + i(b + 5)$ et $z' = -1 + 3i$. On a $z = z'$ si et seulement si $a + 2 = -1$ et $b + 5 = 3$, soit $a = -3$ et $b = -2$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p01_q4",
            "type": "true_false",
            "prompt": "Avec $z = 2a - 1 + i(b - 4)$ et $z' = 5 - 2i$ ($a$, $b$ réels), on a $z = z'$ pour $a = 3$ et $b = -2$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : $2a - 1 = 5$ donne bien $a = 3$, mais $b - 4 = -2$ donne $b = 2$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "definition",
          "stepTitle": "Les puissances de i",
          "stepTheme": "Les puissances de i",
          "stepBadge": "Les puissances de i",
          "paragraphText": "• Pour tout entier naturel $n$ : $i^{4n} = 1$, $i^{4n+1} = i$, $i^{4n+2} = -1$, $i^{4n+3} = -i$.\nExemples : $i^{2019} = i^{4 \\times 504 + 3} = -i$ ; $i^{1000000000} = i^{4 \\times 250000000} = 1$.\nMéthode : on divise l'exposant par $4$ et on regarde le reste.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p01_q5",
            "type": "fill_words",
            "prompt": "Le nombre $i^{2026}$ vaut ___.",
            "options": [
              "$-1$",
              "$i$",
              "$1$",
              "$-i$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$2026 = 4 \\times 506 + 2$, donc $i^{2026} = i^2 = -1$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Le développement de $(1 - 2i)^5$",
          "stepTheme": "Le développement de $(1 - 2i)^5$",
          "stepBadge": "Le développement de $(1 - 2i)^5$",
          "paragraphText": "• On développe $(1 - 2i)^5$ avec la formule du binôme de Newton.\n$(1 - 2i)^5 = 1 - 10i - 40 + 80i + 80 - 32i = 41 + 38i$.\nOn regroupe les parties réelle et imaginaire après avoir remplacé les puissances de $i$ par leurs valeurs.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p01_q6",
            "type": "mcq",
            "prompt": "Que vaut $(1 + i)^5$ sous forme algébrique ?",
            "options": ["$-4 - 4i$","$4 + 4i$","$-4 + 4i$","$1 + 5i$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "$(1 + i)^2 = 2i$, donc $(1 + i)^4 = (2i)^2$. Quel est le signe de $(2i)^2$ ?",
              "Tu y es presque : dans $-4(1 + i)$, le $-4$ multiplie les deux termes.",
              "$(1 + i)^5$ n'est pas $1 + 5i$ : il manque des termes. Commence par calculer $(1 + i)^2$, puis $(1 + i)^4$."
            ],
            "explanation": "$(1 + i)^2 = 2i$, donc $(1 + i)^4 = (2i)^2 = -4$ et $(1 + i)^5 = -4(1 + i) = -4 - 4i$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les calculs algébriques",
          "stepTheme": "Retenir : relier les calculs algébriques",
          "stepBadge": "Retenir : relier les calculs algébriques",
          "paragraphText": "On calcule avec les complexes comme avec les réels, en remplaçant i² par −1.\nAvant de continuer, vérifie que tu sais relier chaque calcul à son résultat, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p01_relier",
            "type": "match",
            "prompt": "Calculs sous forme algébrique : relie chaque calcul à son résultat.",
            "pairs": [
              {
                "left": "$(2 + 4i) + (-5 + i)$",
                "right": "$-3 + 5i$"
              },
              {
                "left": "$(2 - i)(3 + 2i)$",
                "right": "$8 + i$"
              },
              {
                "left": "$i^{2019}$",
                "right": "$-i$"
              },
              {
                "left": "$\\frac{1}{1 - 3i}$",
                "right": "$\\frac{1}{10} + \\frac{3}{10}i$"
              }
            ],
            "explanation": "On additionne parties réelles et imaginaires : $-3 + 5i$. $(2 - i)(3 + 2i) = 6 + 4i - 3i - 2i^2 = 8 + i$. $2019 = 4 \\times 504 + 3$, donc $i^{2019} = i^3 = -i$. Pour l'inverse, on multiplie par le conjugué : $\\frac{1 + 3i}{10}$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p01_q1",
          "type": "mcq",
          "prompt": "Soit $z = -7i + 4$. Que valent $\\mathcal{Re}(z)$ et $\\mathcal{Im}(z)$ ?",
          "options": [
            "$\\mathcal{Re}(z) = 4$ et $\\mathcal{Im}(z) = -7$",
            "$\\mathcal{Re}(z) = -7$ et $\\mathcal{Im}(z) = 4$",
            "$\\mathcal{Re}(z) = 4$ et $\\mathcal{Im}(z) = -7i$",
            "$\\mathcal{Re}(z) = 4$ et $\\mathcal{Im}(z) = 7$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$z = 4 - 7i$ : la partie réelle est $4$ et la partie imaginaire est le nombre réel $-7$, sans le $i$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p01_q2",
          "type": "fill_words",
          "prompt": "Sous forme algébrique, le produit $(3 + i)(1 - 2i)$ vaut ___.",
          "options": ["$5 - 5i$","$1 - 5i$","$5 + 5i$","$3 - 2i$"],
          "correctAnswerIndex": 0,
          "explanation": "$3 - 6i + i - 2i^2 = 3 - 5i + 2 = 5 - 5i$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p01_q3",
          "type": "mcq",
          "prompt": "Que vaut $\\frac{5}{2 + i}$ sous forme algébrique ?",
          "options": ["$2 - i$","$2 + i$","$10 - 5i$","$\\frac{2}{5} - \\frac{1}{5}i$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Vérifie le conjugué du dénominateur : dans $2 + i$, on change le signe de la partie imaginaire.",
            "Le numérateur est bon. Il reste à diviser par $(2 + i)(2 - i)$, qui vaut $5$.",
            "C'est la valeur de $\\frac{1}{2 + i}$. Le numérateur de départ est $5$."
          ],
          "explanation": "On multiplie par le conjugué : $\\frac{5(2 - i)}{(2 + i)(2 - i)} = \\frac{5(2 - i)}{5} = 2 - i$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p01_q4",
          "type": "true_false",
          "prompt": "Avec $z = 2a - 1 + i(b - 4)$ et $z' = 5 - 2i$ ($a$, $b$ réels), on a $z = z'$ pour $a = 3$ et $b = -2$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Faux : $2a - 1 = 5$ donne bien $a = 3$, mais $b - 4 = -2$ donne $b = 2$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p01_q5",
          "type": "fill_words",
          "prompt": "Le nombre $i^{2026}$ vaut ___.",
          "options": [
            "$-1$",
            "$i$",
            "$1$",
            "$-i$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$2026 = 4 \\times 506 + 2$, donc $i^{2026} = i^2 = -1$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p01_q6",
          "type": "mcq",
          "prompt": "Que vaut $(1 + i)^5$ sous forme algébrique ?",
          "options": ["$-4 - 4i$","$4 + 4i$","$-4 + 4i$","$1 + 5i$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "$(1 + i)^2 = 2i$, donc $(1 + i)^4 = (2i)^2$. Quel est le signe de $(2i)^2$ ?",
            "Tu y es presque : dans $-4(1 + i)$, le $-4$ multiplie les deux termes.",
            "$(1 + i)^5$ n'est pas $1 + 5i$ : il manque des termes. Commence par calculer $(1 + i)^2$, puis $(1 + i)^4$."
          ],
          "explanation": "$(1 + i)^2 = 2i$, donc $(1 + i)^4 = (2i)^2 = -4$ et $(1 + i)^5 = -4(1 + i) = -4 - 4i$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p01_relier",
          "type": "match",
          "prompt": "Calculs sous forme algébrique : relie chaque calcul à son résultat.",
          "pairs": [
            {
              "left": "$(2 + 4i) + (-5 + i)$",
              "right": "$-3 + 5i$"
            },
            {
              "left": "$(2 - i)(3 + 2i)$",
              "right": "$8 + i$"
            },
            {
              "left": "$i^{2019}$",
              "right": "$-i$"
            },
            {
              "left": "$\\frac{1}{1 - 3i}$",
              "right": "$\\frac{1}{10} + \\frac{3}{10}i$"
            }
          ],
          "explanation": "On additionne parties réelles et imaginaires : $-3 + 5i$. $(2 - i)(3 + 2i) = 6 + 4i - 3i - 2i^2 = 8 + i$. $2019 = 4 \\times 504 + 3$, donc $i^{2019} = i^3 = -i$. Pour l'inverse, on multiplie par le conjugué : $\\frac{1 + 3i}{10}$."
        }
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l06_complexes_p02",
      "order": 2,
      "title": "Conjugué et module",
      "summary": "Le conjugué change le signe de la partie imaginaire ; le module est la racine carrée de z·z̄.",
      "conceptExplanation": "Soit $z = a + ib$ avec $a, b \\in \\mathbb{R}$. Le nombre complexe conjugué de $z$ est le nombre complexe noté $\\bar{z}$ tel que $\\bar{z} = a - ib$.\nExemples : $\\bar{1} = 1$ ; $\\bar{i} = -i$ ; $\\overline{1 + 3i} = 1 - 3i$ ; $\\overline{2i - 3} = -3 - 2i$.\nPropriétés : $\\bar{\\bar{z}} = z$ ; $\\overline{z + z'} = \\bar{z} + \\bar{z'}$ ; $z + \\bar{z} = 2\\mathcal{Re}(z)$ ; $z - \\bar{z} = 2i\\mathcal{Im}(z)$ ; $\\overline{z \\times z'} = \\bar{z} \\times \\bar{z'}$ ; $\\overline{z^n} = \\bar{z}^n$ ; $z \\times \\bar{z} = a^2 + b^2$.\nCaractérisations : $z \\in \\mathbb{R} \\iff \\mathcal{Im}(z) = 0 \\iff z = \\bar{z}$ ; $z \\in i\\mathbb{R} \\iff \\mathcal{Re}(z) = 0 \\iff z = -\\bar{z}$.\nModule : le module du nombre complexe $z = a + ib$ est le nombre réel positif noté $|z|$ tel que $|z| = \\sqrt{a^2 + b^2}$. On a $|z| = \\sqrt{z \\times \\bar{z}}$.\nPropriétés : $|z| = |-z| = |\\bar{z}|$ ; $|z \\times z'| = |z| \\times |z'|$ ; $|z^n| = |z|^n$ ; $|z + z'| \\leq |z| + |z'|$ (inégalité triangulaire) ; $|z|^2 = z \\times \\bar{z} = (\\mathcal{Re}(z))^2 + (\\mathcal{Im}(z))^2$.",
      "keyRule": "z̄ = a − ib. z·z̄ = a² + b² = |z|². |z×z'| = |z|·|z'|. z réel ⟺ z = z̄ ; z imaginaire pur ⟺ z = −z̄.",
      "formulas": [
        {
          "name": "Module d'un complexe",
          "formula": "|a + ib| = \\sqrt{a^2 + b^2} = \\sqrt{z \\times \\bar{z}}",
          "note": "Le module est un nombre réel positif."
        },
        {
          "name": "Conjugué et module",
          "formula": "z \\times \\bar{z} = |z|^2,\\quad z + \\bar{z} = 2\\mathcal{Re}(z),\\quad z - \\bar{z} = 2i\\mathcal{Im}(z)",
          "note": "Ces formules servent à calculer 1/z et à tester si z est réel."
        }
      ],
      "workedExample": {
        "title": "Le conjugué et le module de $1 - 3i$",
        "statement": "Soit $z = 1 - 3i$. Calcule $z \\times \\bar{z}$, $z + \\bar{z}$ et $z - \\bar{z}$.",
        "methodSteps": [
          "$z \\times \\bar{z} = (\\mathcal{Re}(z))^2 + (\\mathcal{Im}(z))^2 = 1^2 + (-3)^2 = 10$.",
          "$z + \\bar{z} = 2\\mathcal{Re}(z) = 2 \\times 1 = 2$.",
          "$z - \\bar{z} = 2i\\mathcal{Im}(z) = 2i \\times (-3) = -6i$."
        ],
        "conclusion": "$z \\times \\bar{z} = 10$, $z + \\bar{z} = 2$, $z - \\bar{z} = -6i$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Le conjugué d'un complexe",
          "stepTheme": "Le conjugué d'un complexe",
          "stepBadge": "Le conjugué d'un complexe",
          "paragraphText": "• Soit $z = a + ib$ avec $a, b \\in \\mathbb{R}$. Le conjugué de $z$ est $\\bar{z} = a - ib$ : on change le signe de la partie imaginaire.\nExemples : $\\overline{1 + 3i} = 1 - 3i$ ; $\\overline{2i - 3} = -3 - 2i$ ; $\\bar{i} = -i$ ; $\\bar{1} = 1$.\nPropriétés : $\\bar{\\bar{z}} = z$ ; $\\overline{z + z'} = \\bar{z} + \\bar{z'}$ ; $\\overline{z \\times z'} = \\bar{z} \\times \\bar{z'}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p02_q1",
            "type": "fill_words",
            "prompt": "Le conjugué de $z = -4 + 5i$ est ___.",
            "options": ["$-4 - 5i$","$4 - 5i$","$-4 + 5i$","$4 + 5i$"],
            "correctAnswerIndex": 0,
            "explanation": "On change le signe de la partie imaginaire seulement : la partie réelle $-4$ reste."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "Les formules avec le conjugué",
          "stepTheme": "Les formules avec le conjugué",
          "stepBadge": "Les formules avec le conjugué",
          "paragraphText": "• Pour $z = 1 - 3i$ : $z \\times \\bar{z} = 1^2 + (-3)^2 = 10$ ; $z + \\bar{z} = 2\\mathcal{Re}(z) = 2$ ; $z - \\bar{z} = 2i\\mathcal{Im}(z) = -6i$.\nCes formules permettent de retrouver la partie réelle et la partie imaginaire à partir de $z$ et de $\\bar{z}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p02_q2",
            "type": "true_false",
            "prompt": "Pour $z = 2 + 5i$, on a $z \\times \\bar{z} = 29$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : $z\\bar{z} = 2^2 + 5^2 = 4 + 25 = 29$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "Le module d'un complexe",
          "stepTheme": "Le module d'un complexe",
          "stepBadge": "Le module d'un complexe",
          "paragraphText": "• Le module de $z = a + ib$ est $|z| = \\sqrt{a^2 + b^2}$ ; on a $|z| = \\sqrt{z \\times \\bar{z}}$.\nExemples : $|3 - 4i| = \\sqrt{9 + 16} = \\sqrt{25} = 5$ ; $|i| = 1$.\nPropriétés : $|z \\times z'| = |z| \\times |z'|$ ; $|z^n| = |z|^n$ ; $|z + z'| \\leq |z| + |z'|$ (inégalité triangulaire).",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p02_q3",
            "type": "fill_words",
            "prompt": "Le module $|-5 + 12i|$ vaut ___.",
            "options": [
              "$13$",
              "$7$",
              "$17$",
              "$169$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$\\sqrt{(-5)^2 + 12^2} = \\sqrt{25 + 144} = \\sqrt{169} = 13$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Le module d'un produit et d'une puissance",
          "stepTheme": "Le module d'un produit et d'une puissance",
          "stepBadge": "Le module d'un produit et d'une puissance",
          "paragraphText": "• $|(3 - i)(3i - 2)| = |3 - i| \\times |3i - 2| = \\sqrt{10} \\times \\sqrt{13} = \\sqrt{130}$.\n• $|(3 + i)^3| = |3 + i|^3 = (\\sqrt{10})^3 = 10\\sqrt{10}$.\n• $\\left|\\frac{3 - i}{4 - i\\sqrt{2}}\\right| = \\frac{\\sqrt{10}}{\\sqrt{18}} = \\frac{\\sqrt{5}}{3}$.\nLe module d'un produit est le produit des modules : on évite de développer.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p02_q4",
            "type": "mcq",
            "prompt": "Que vaut $|(1 - 2i)^4|$ ?",
            "options": [
              "$25$",
              "$4\\sqrt{5}$",
              "$5$",
              "$625$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Tu as multiplié le module par $4$. Or $|z^n| = |z|^n$ : c'est une puissance.",
              "C'est $|1 - 2i|^2$. Il faut aller jusqu'à la puissance $4$.",
              "Recalcule $|1 - 2i| = \\sqrt{1^2 + 2^2}$ : n'oublie pas la racine carrée."
            ],
            "explanation": "$|1 - 2i| = \\sqrt{5}$, donc $|(1 - 2i)^4| = (\\sqrt{5})^4 = 25$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "methode",
          "stepTitle": "Tester si un complexe est réel ou imaginaire pur",
          "stepTheme": "Tester si un complexe est réel ou imaginaire pur",
          "stepBadge": "Tester si un complexe est réel ou imaginaire pur",
          "paragraphText": "• $z \\in \\mathbb{R} \\iff \\mathcal{Im}(z) = 0 \\iff z = \\bar{z}$ ; $z \\in i\\mathbb{R} \\iff \\mathcal{Re}(z) = 0 \\iff z = -\\bar{z}$.\nExemple : soit $z = \\frac{2 - 3i}{x + i}$ avec $x \\in \\mathbb{R}$. On a $z = \\frac{2x - 3}{x^2+1} - i\\frac{3x + 2}{x^2+1}$.\n$z$ est réel quand $3x + 2 = 0$, soit $x = -\\frac{2}{3}$ ; $z$ est imaginaire pur quand $2x - 3 = 0$, soit $x = \\frac{3}{2}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p02_q5",
            "type": "mcq",
            "prompt": "Soit $z = \\frac{1 + 2i}{x - i}$ avec $x \\in \\mathbb{R}$. Pour quelle valeur de $x$ le nombre $z$ est-il réel ?",
            "options": ["$x = -\\frac{1}{2}$","$x = 2$","$x = 0$","$x = \\frac{1}{2}$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Avec cette valeur, c'est la partie réelle qui est nulle : $z$ serait imaginaire pur. Regarde plutôt la partie imaginaire.",
              "Remplace $x$ par $0$ : $\\frac{1 + 2i}{-i} = -2 + i$. Est-ce un nombre réel ?",
              "La partie imaginaire est $\\frac{2x + 1}{x^2 + 1}$. Vérifie le signe quand tu résous $2x + 1 = 0$."
            ],
            "explanation": "$z = \\frac{(1 + 2i)(x + i)}{x^2 + 1} = \\frac{x - 2}{x^2 + 1} + i\\frac{2x + 1}{x^2 + 1}$ : $z$ est réel quand $2x + 1 = 0$, soit $x = -\\frac{1}{2}$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Le module n'est pas la partie réelle",
          "stepTheme": "Le module n'est pas la partie réelle",
          "stepBadge": "Le module n'est pas la partie réelle",
          "paragraphText": "• Le module $|z| = \\sqrt{a^2 + b^2}$ est un nombre réel positif ; ce n'est ni la partie réelle ni la valeur absolue de $z$.\nExemple : pour $z = 3 - 4i$, $\\mathcal{Re}(z) = 3$ mais $|z| = 5$.\nPiège : ne pas confondre $|z|$, $\\mathcal{Re}(z)$ et $\\mathcal{Im}(z)$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p02_q6",
            "type": "mcq",
            "prompt": "Pour $z = -6 + 8i$, que valent $|z|$, $\\mathcal{Re}(z)$ et $\\mathcal{Im}(z)$ ?",
            "options": [
              "$|z| = 10$, $\\mathcal{Re}(z) = -6$, $\\mathcal{Im}(z) = 8$",
              "$|z| = 6$, $\\mathcal{Re}(z) = -6$, $\\mathcal{Im}(z) = 8$",
              "$|z| = 2$, $\\mathcal{Re}(z) = -6$, $\\mathcal{Im}(z) = 8$",
              "$|z| = 10$, $\\mathcal{Re}(z) = 8$, $\\mathcal{Im}(z) = -6$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$|z| = \\sqrt{36 + 64} = 10$, $\\mathcal{Re}(z) = -6$ et $\\mathcal{Im}(z) = 8$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier conjugué et module",
          "stepTheme": "Retenir : relier conjugué et module",
          "stepBadge": "Retenir : relier conjugué et module",
          "paragraphText": "Le conjugué et le module vont toujours ensemble.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p02_relier",
            "type": "match",
            "prompt": "Conjugué et module d'un complexe $z = a + ib$ : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Conjugué $\\bar{z}$",
                "right": "$a - ib$"
              },
              {
                "left": "$z \\times \\bar{z}$",
                "right": "$|z|^2 = a^2 + b^2$"
              },
              {
                "left": "$z = -\\bar{z}$",
                "right": "$z$ imaginaire pur"
              },
              {
                "left": "$|3 - 4i|$",
                "right": "$5$"
              }
            ],
            "explanation": "Le conjugué change le signe de la partie imaginaire : $\\bar{z} = a - ib$. $z \\times \\bar{z} = a^2 + b^2 = |z|^2$, un réel positif. $z = \\bar{z}$ signifie $z$ réel ; $z = -\\bar{z}$, $z$ imaginaire pur. $|3 - 4i| = \\sqrt{9 + 16} = 5$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p02_q1",
          "type": "fill_words",
          "prompt": "Le conjugué de $z = -4 + 5i$ est ___.",
          "options": ["$-4 - 5i$","$4 - 5i$","$-4 + 5i$","$4 + 5i$"],
          "correctAnswerIndex": 0,
          "explanation": "On change le signe de la partie imaginaire seulement : la partie réelle $-4$ reste."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p02_q2",
          "type": "true_false",
          "prompt": "Pour $z = 2 + 5i$, on a $z \\times \\bar{z} = 29$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : $z\\bar{z} = 2^2 + 5^2 = 4 + 25 = 29$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p02_q3",
          "type": "fill_words",
          "prompt": "Le module $|-5 + 12i|$ vaut ___.",
          "options": [
            "$13$",
            "$7$",
            "$17$",
            "$169$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$\\sqrt{(-5)^2 + 12^2} = \\sqrt{25 + 144} = \\sqrt{169} = 13$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p02_q4",
          "type": "mcq",
          "prompt": "Que vaut $|(1 - 2i)^4|$ ?",
          "options": [
            "$25$",
            "$4\\sqrt{5}$",
            "$5$",
            "$625$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Tu as multiplié le module par $4$. Or $|z^n| = |z|^n$ : c'est une puissance.",
            "C'est $|1 - 2i|^2$. Il faut aller jusqu'à la puissance $4$.",
            "Recalcule $|1 - 2i| = \\sqrt{1^2 + 2^2}$ : n'oublie pas la racine carrée."
          ],
          "explanation": "$|1 - 2i| = \\sqrt{5}$, donc $|(1 - 2i)^4| = (\\sqrt{5})^4 = 25$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p02_q5",
          "type": "mcq",
          "prompt": "Soit $z = \\frac{1 + 2i}{x - i}$ avec $x \\in \\mathbb{R}$. Pour quelle valeur de $x$ le nombre $z$ est-il réel ?",
          "options": ["$x = -\\frac{1}{2}$","$x = 2$","$x = 0$","$x = \\frac{1}{2}$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Avec cette valeur, c'est la partie réelle qui est nulle : $z$ serait imaginaire pur. Regarde plutôt la partie imaginaire.",
            "Remplace $x$ par $0$ : $\\frac{1 + 2i}{-i} = -2 + i$. Est-ce un nombre réel ?",
            "La partie imaginaire est $\\frac{2x + 1}{x^2 + 1}$. Vérifie le signe quand tu résous $2x + 1 = 0$."
          ],
          "explanation": "$z = \\frac{(1 + 2i)(x + i)}{x^2 + 1} = \\frac{x - 2}{x^2 + 1} + i\\frac{2x + 1}{x^2 + 1}$ : $z$ est réel quand $2x + 1 = 0$, soit $x = -\\frac{1}{2}$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p02_q6",
          "type": "mcq",
          "prompt": "Pour $z = -6 + 8i$, que valent $|z|$, $\\mathcal{Re}(z)$ et $\\mathcal{Im}(z)$ ?",
          "options": [
            "$|z| = 10$, $\\mathcal{Re}(z) = -6$, $\\mathcal{Im}(z) = 8$",
            "$|z| = 6$, $\\mathcal{Re}(z) = -6$, $\\mathcal{Im}(z) = 8$",
            "$|z| = 2$, $\\mathcal{Re}(z) = -6$, $\\mathcal{Im}(z) = 8$",
            "$|z| = 10$, $\\mathcal{Re}(z) = 8$, $\\mathcal{Im}(z) = -6$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$|z| = \\sqrt{36 + 64} = 10$, $\\mathcal{Re}(z) = -6$ et $\\mathcal{Im}(z) = 8$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p02_relier",
          "type": "match",
          "prompt": "Conjugué et module d'un complexe $z = a + ib$ : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Conjugué $\\bar{z}$",
              "right": "$a - ib$"
            },
            {
              "left": "$z \\times \\bar{z}$",
              "right": "$|z|^2 = a^2 + b^2$"
            },
            {
              "left": "$z = -\\bar{z}$",
              "right": "$z$ imaginaire pur"
            },
            {
              "left": "$|3 - 4i|$",
              "right": "$5$"
            }
          ],
          "explanation": "Le conjugué change le signe de la partie imaginaire : $\\bar{z} = a - ib$. $z \\times \\bar{z} = a^2 + b^2 = |z|^2$, un réel positif. $z = \\bar{z}$ signifie $z$ réel ; $z = -\\bar{z}$, $z$ imaginaire pur. $|3 - 4i| = \\sqrt{9 + 16} = 5$."
        }
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l06_complexes_p03",
      "order": 3,
      "title": "Représentation géométrique",
      "summary": "À chaque complexe correspond un point du plan ; le module est la distance à l'origine.",
      "conceptExplanation": "Le plan est muni d'un repère orthonormé direct $(O ; \\vec{u}, \\vec{v})$ ; on l'appelle plan complexe.\nÀ tout nombre complexe $z = x + iy$ on associe le point $M(x ; y)$ du plan ; réciproquement, à tout point $A(a ; b)$ on associe le nombre complexe $z_0 = a + ib$. On établit ainsi une bijection entre $\\mathbb{C}$ et le plan.\nLe nombre complexe $z = x + iy$ est appelé affixe du point $M$ (on note $z_M$) ; le point $M(x ; y)$ est le point image du nombre complexe $z$ (on note $M(z)$).\nOn associe également à chaque vecteur $\\vec{w}(a ; b)$ le nombre complexe $z = a + ib$ appelé affixe du vecteur $\\vec{w}$.\n$(O, \\vec{u})$ est appelé l'axe réel ; $(O, \\vec{v})$ est l'axe imaginaire.\nSoient $\\vec{w}$ et $\\vec{w'}$ deux vecteurs, $M$ et $M'$ deux points et $k \\in \\mathbb{R}$ : $z_{\\vec{w} + \\vec{w'}} = z_{\\vec{w}} + z_{\\vec{w'}}$ ; $z_{\\overrightarrow{MM'}} = z_{M'} - z_M$ ; $z_{k\\vec{w}} = k \\times z_{\\vec{w}}$.\nInterprétation géométrique du module : si $z$ est un nombre complexe d'image $M$, alors $|z| = OM$ ; de plus, $|z_{M'} - z_M| = MM'$.",
      "keyRule": "Affixe du point M(x;y) : z = x + iy. z_MM' = z_M' − z_M. |z| = OM ; |z_M' − z_M| = MM'.",
      "formulas": [
        {
          "name": "Affixe d'un vecteur",
          "formula": "z_{\\overrightarrow{MM'}} = z_{M'} - z_M",
          "note": "L'affixe d'un vecteur est la différence des affixes de ses extrémités."
        },
        {
          "name": "Module et distance",
          "formula": "|z| = OM,\\quad |z_{M'} - z_M| = MM'",
          "note": "Le module mesure une distance dans le plan complexe."
        }
      ],
      "workedExample": {
        "title": "L'affixe du vecteur $\\overrightarrow{AB}$",
        "statement": "Soient $A(2 + i)$ et $B(-4 + 7i)$ deux points du plan complexe. Calcule $z_{\\overrightarrow{AB}}$ et $z_{3\\overrightarrow{AB}}$.",
        "methodSteps": [
          "$z_{\\overrightarrow{AB}} = z_B - z_A = -4 + 7i - 2 - i = -6 + 6i$.",
          "$z_{3\\overrightarrow{AB}} = 3 \\times z_{\\overrightarrow{AB}} = 3(-6 + 6i) = -18 + 18i$."
        ],
        "conclusion": "$z_{\\overrightarrow{AB}} = -6 + 6i$ et $z_{3\\overrightarrow{AB}} = -18 + 18i$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "L'affixe d'un point",
          "stepTheme": "L'affixe d'un point",
          "stepBadge": "L'affixe d'un point",
          "paragraphText": "• Dans le plan complexe muni du repère orthonormé direct $(O ; \\vec{u}, \\vec{v})$, à tout nombre complexe $z = x + iy$ on associe le point $M(x ; y)$.\nLe nombre complexe $z$ est appelé affixe du point $M$ (on note $z_M$) ; le point $M$ est le point image de $z$.\nC'est une bijection entre $\\mathbb{C}$ et le plan : chaque complexe a un point image, chaque point a une affixe.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p03_q1",
            "type": "fill_words",
            "prompt": "Dans le plan complexe, le point $M(3 ; -2)$ a pour affixe ___.",
            "options": ["$3 - 2i$","$3 + 2i$","$-2 + 3i$","$2 - 3i$"],
            "correctAnswerIndex": 0,
            "explanation": "L'abscisse donne la partie réelle, l'ordonnée la partie imaginaire."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "L'affixe d'un vecteur",
          "stepTheme": "L'affixe d'un vecteur",
          "stepBadge": "L'affixe d'un vecteur",
          "paragraphText": "• L'affixe du vecteur $\\overrightarrow{MM'}$ est $z_{\\overrightarrow{MM'}} = z_{M'} - z_M$.\nExemple : pour $A(2 + i)$ et $B(-4 + 7i)$, $z_{\\overrightarrow{AB}} = z_B - z_A = -4 + 7i - 2 - i = -6 + 6i$.\nEt $z_{3\\overrightarrow{AB}} = 3 \\times z_{\\overrightarrow{AB}} = -18 + 18i$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p03_q2",
            "type": "fill_words",
            "prompt": "Pour $A(1 - 3i)$ et $B(-2 + 4i)$, l'affixe du vecteur $\\overrightarrow{AB}$ est ___.",
            "options": ["$-3 + 7i$","$3 - 7i$","$-1 + i$","$-3 - 7i$"],
            "correctAnswerIndex": 0,
            "explanation": "$z_B - z_A = (-2 + 4i) - (1 - 3i) = -3 + 7i$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "Le module est une distance",
          "stepTheme": "Le module est une distance",
          "stepBadge": "Le module est une distance",
          "paragraphText": "• Si $z$ est un nombre complexe d'image $M$, alors $|z| = OM$ : le module est la distance entre l'origine et le point image.\nDe plus, $|z_{M'} - z_M| = MM'$ : le module de la différence des affixes est la distance entre les deux points.\nExemple : $|(2 + i) + (8 - i)| = |10| = 10$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p03_q3",
            "type": "mcq",
            "prompt": "Quel est l'ensemble des points $M$ du plan dont l'affixe $z$ vérifie $|z| = 3$ ?",
            "options": [
              "Le cercle de centre $O$ et de rayon $3$",
              "Le point d'affixe $3$",
              "La droite d'équation $x = 3$",
              "Le disque de centre $O$ et de rayon $3$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$|z| = OM$, donc $OM = 3$ : $M$ est à la distance $3$ de l'origine, c'est-à-dire sur le cercle de centre $O$ et de rayon $3$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "La distance entre deux points",
          "stepTheme": "La distance entre deux points",
          "stepBadge": "La distance entre deux points",
          "paragraphText": "• Pour deux points $M$ et $M'$ d'affixes $z_M$ et $z_{M'}$, on a $MM' = |z_{M'} - z_M|$.\nExemple : pour $A$ d'affixe $2 + i$ et $B$ d'affixe $-4 + 7i$, $AB = |(-4 + 7i) - (2 + i)| = |-6 + 6i| = \\sqrt{72} = 6\\sqrt{2}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p03_q4",
            "type": "mcq",
            "prompt": "Soient $A$ d'affixe $1 - 2i$ et $B$ d'affixe $6 + 10i$. Que vaut la distance $AB$ ?",
            "options": [
              "$13$",
              "$17$",
              "$169$",
              "$\\sqrt{113}$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Tu as additionné $5$ et $12$. Le module est $\\sqrt{a^2 + b^2}$.",
              "C'est $AB^2$. Il manque la racine carrée.",
              "Tu as additionné les affixes. La distance vient de la différence $z_B - z_A$."
            ],
            "explanation": "$z_B - z_A = 5 + 12i$, donc $AB = \\sqrt{25 + 144} = \\sqrt{169} = 13$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "definition",
          "stepTitle": "Les axes réel et imaginaire",
          "stepTheme": "Les axes réel et imaginaire",
          "stepBadge": "Les axes réel et imaginaire",
          "paragraphText": "• $(O, \\vec{u})$ est appelé l'axe réel : les points de cet axe ont une affixe réelle.\n• $(O, \\vec{v})$ est appelé l'axe imaginaire : les points de cet axe ont une affixe imaginaire pure.\nLe conjugué $\\bar{z}$ est le symétrique de $z$ par rapport à l'axe réel.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p03_q5",
            "type": "true_false",
            "prompt": "Les points d'affixes $4 - 3i$ et $-4 - 3i$ sont symétriques par rapport à l'axe réel.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : ils ont la même partie imaginaire et des parties réelles opposées, donc ils sont symétriques par rapport à l'axe imaginaire. Le symétrique de $4 - 3i$ par rapport à l'axe réel est $4 + 3i$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "L'affixe d'un vecteur n'est pas un point",
          "stepTheme": "L'affixe d'un vecteur n'est pas un point",
          "stepBadge": "L'affixe d'un vecteur n'est pas un point",
          "paragraphText": "• L'affixe du vecteur $\\overrightarrow{MM'}$ est $z_{M'} - z_M$ : c'est une différence, pas l'affixe d'un point.\nPiège : ne pas confondre $z_{\\overrightarrow{AB}} = z_B - z_A$ avec $z_B$ (l'affixe du point $B$).\nExemple : pour $A(2 + i)$ et $B(-4 + 7i)$, $z_{\\overrightarrow{AB}} = -6 + 6i$ alors que $z_B = -4 + 7i$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p03_q6",
            "type": "mcq",
            "prompt": "Soient $A$ d'affixe $3 - i$ et $B$ d'affixe $1 + 2i$. Quelle est l'affixe du vecteur $-2\\overrightarrow{AB}$ ?",
            "options": [
              "$4 - 6i$",
              "$-4 + 6i$",
              "$-2 - 4i$",
              "$-2 + 3i$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Vérifie l'ordre et le signe : $z_{\\overrightarrow{AB}} = z_B - z_A$, puis on multiplie par $-2$, pas par $2$.",
              "Tu as multiplié l'affixe du point $B$. Calcule d'abord celle du vecteur : $z_B - z_A$.",
              "C'est l'affixe de $\\overrightarrow{AB}$. Il reste à la multiplier par $-2$."
            ],
            "explanation": "$z_{\\overrightarrow{AB}} = (1 + 2i) - (3 - i) = -2 + 3i$, donc l'affixe de $-2\\overrightarrow{AB}$ est $-2(-2 + 3i) = 4 - 6i$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la représentation géométrique",
          "stepTheme": "Retenir : relier la représentation géométrique",
          "stepBadge": "Retenir : relier la représentation géométrique",
          "paragraphText": "Chaque complexe correspond à un point ou à un vecteur du plan.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p03_relier",
            "type": "match",
            "prompt": "Représentation géométrique dans le repère $(O ; \\vec{u}, \\vec{v})$ : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Affixe de $M(x ; y)$",
                "right": "$x + iy$"
              },
              {
                "left": "Affixe de $\\overrightarrow{MM'}$",
                "right": "$z_{M'} - z_M$"
              },
              {
                "left": "$|z_{M'} - z_M|$",
                "right": "La distance $MM'$"
              },
              {
                "left": "Point d'affixe réelle",
                "right": "Sur l'axe $(O, \\vec{u})$"
              }
            ],
            "explanation": "Le point $M(x ; y)$ a pour affixe $x + iy$. L'affixe de $\\overrightarrow{MM'}$ est la différence $z_{M'} - z_M$ (arrivée moins départ), et son module est la distance $MM'$. Les points d'affixe réelle sont sur l'axe réel $(O, \\vec{u})$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p03_q1",
          "type": "fill_words",
          "prompt": "Dans le plan complexe, le point $M(3 ; -2)$ a pour affixe ___.",
          "options": ["$3 - 2i$","$3 + 2i$","$-2 + 3i$","$2 - 3i$"],
          "correctAnswerIndex": 0,
          "explanation": "L'abscisse donne la partie réelle, l'ordonnée la partie imaginaire."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p03_q2",
          "type": "fill_words",
          "prompt": "Pour $A(1 - 3i)$ et $B(-2 + 4i)$, l'affixe du vecteur $\\overrightarrow{AB}$ est ___.",
          "options": ["$-3 + 7i$","$3 - 7i$","$-1 + i$","$-3 - 7i$"],
          "correctAnswerIndex": 0,
          "explanation": "$z_B - z_A = (-2 + 4i) - (1 - 3i) = -3 + 7i$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p03_q3",
          "type": "mcq",
          "prompt": "Quel est l'ensemble des points $M$ du plan dont l'affixe $z$ vérifie $|z| = 3$ ?",
          "options": [
            "Le cercle de centre $O$ et de rayon $3$",
            "Le point d'affixe $3$",
            "La droite d'équation $x = 3$",
            "Le disque de centre $O$ et de rayon $3$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$|z| = OM$, donc $OM = 3$ : $M$ est à la distance $3$ de l'origine, c'est-à-dire sur le cercle de centre $O$ et de rayon $3$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p03_q4",
          "type": "mcq",
          "prompt": "Soient $A$ d'affixe $1 - 2i$ et $B$ d'affixe $6 + 10i$. Que vaut la distance $AB$ ?",
          "options": [
            "$13$",
            "$17$",
            "$169$",
            "$\\sqrt{113}$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Tu as additionné $5$ et $12$. Le module est $\\sqrt{a^2 + b^2}$.",
            "C'est $AB^2$. Il manque la racine carrée.",
            "Tu as additionné les affixes. La distance vient de la différence $z_B - z_A$."
          ],
          "explanation": "$z_B - z_A = 5 + 12i$, donc $AB = \\sqrt{25 + 144} = \\sqrt{169} = 13$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p03_q5",
          "type": "true_false",
          "prompt": "Les points d'affixes $4 - 3i$ et $-4 - 3i$ sont symétriques par rapport à l'axe réel.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Faux : ils ont la même partie imaginaire et des parties réelles opposées, donc ils sont symétriques par rapport à l'axe imaginaire. Le symétrique de $4 - 3i$ par rapport à l'axe réel est $4 + 3i$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p03_q6",
          "type": "mcq",
          "prompt": "Soient $A$ d'affixe $3 - i$ et $B$ d'affixe $1 + 2i$. Quelle est l'affixe du vecteur $-2\\overrightarrow{AB}$ ?",
          "options": [
            "$4 - 6i$",
            "$-4 + 6i$",
            "$-2 - 4i$",
            "$-2 + 3i$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Vérifie l'ordre et le signe : $z_{\\overrightarrow{AB}} = z_B - z_A$, puis on multiplie par $-2$, pas par $2$.",
            "Tu as multiplié l'affixe du point $B$. Calcule d'abord celle du vecteur : $z_B - z_A$.",
            "C'est l'affixe de $\\overrightarrow{AB}$. Il reste à la multiplier par $-2$."
          ],
          "explanation": "$z_{\\overrightarrow{AB}} = (1 + 2i) - (3 - i) = -2 + 3i$, donc l'affixe de $-2\\overrightarrow{AB}$ est $-2(-2 + 3i) = 4 - 6i$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p03_relier",
          "type": "match",
          "prompt": "Représentation géométrique dans le repère $(O ; \\vec{u}, \\vec{v})$ : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Affixe de $M(x ; y)$",
              "right": "$x + iy$"
            },
            {
              "left": "Affixe de $\\overrightarrow{MM'}$",
              "right": "$z_{M'} - z_M$"
            },
            {
              "left": "$|z_{M'} - z_M|$",
              "right": "La distance $MM'$"
            },
            {
              "left": "Point d'affixe réelle",
              "right": "Sur l'axe $(O, \\vec{u})$"
            }
          ],
          "explanation": "Le point $M(x ; y)$ a pour affixe $x + iy$. L'affixe de $\\overrightarrow{MM'}$ est la différence $z_{M'} - z_M$ (arrivée moins départ), et son module est la distance $MM'$. Les points d'affixe réelle sont sur l'axe réel $(O, \\vec{u})$."
        }
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l06_complexes_p04",
      "order": 4,
      "title": "Argument et formes trigonométrique et exponentielle",
      "summary": "z = r(cos θ + i sin θ) = r·e^{iθ} ; l'argument du produit est la somme des arguments.",
      "conceptExplanation": "Soit $z \\in \\mathbb{C}^*$ d'image $M$ dans le plan complexe. Un argument de $z$ est une mesure en radian de l'angle orienté $(\\vec{u} ; \\overrightarrow{OM})$. Si $\\varphi$ est une mesure de cet angle, alors $\\arg(z) = \\varphi + 2k\\pi$, $k \\in \\mathbb{Z}$.\nSi $z = a + ib$ et $\\varphi = \\arg(z)$, alors $\\cos(\\varphi) = \\frac{a}{|z|}$ et $\\sin(\\varphi) = \\frac{b}{|z|}$ ; si $a \\neq 0$, $\\tan(\\varphi) = \\frac{b}{a}$.\nTout nombre complexe non nul admet un unique argument appartenant à $]-\\pi ; \\pi]$ appelé argument principal, noté $\\mathrm{Arg}(z)$.\nForme trigonométrique : soit $z = a + ib$ non nul, $r = |z|$ et $\\theta$ un argument de $z$. Alors $z = r(\\cos(\\theta) + i\\sin(\\theta))$.\nForme exponentielle : on pose $e^{i\\theta} = \\cos(\\theta) + i\\sin(\\theta)$. La forme exponentielle de $z$ est $z = re^{i\\theta}$.\nPropriétés : $\\arg(\\bar{z}) = -\\arg(z)$ ; $\\arg(z \\times z') = \\arg(z) + \\arg(z')$ ; $\\arg(z^n) = n\\arg(z)$ ; $\\arg\\left(\\frac{z'}{z}\\right) = \\arg(z') - \\arg(z)$ (à $2k\\pi$ près).\nFormule de Moivre : pour $\\theta \\in \\mathbb{R}$ et $n \\in \\mathbb{Z}$, $(\\cos(\\theta) + i\\sin(\\theta))^n = \\cos(n\\theta) + i\\sin(n\\theta)$.\nFormules d'Euler : $\\cos(\\theta) = \\frac{e^{i\\theta} + e^{-i\\theta}}{2}$ et $\\sin(\\theta) = \\frac{e^{i\\theta} - e^{-i\\theta}}{2i}$. Elles permettent de linéariser $\\cos^n(x)$ ou $\\sin^n(x)$ : par exemple $\\cos^4(\\alpha) = \\frac{1}{8}\\cos(4\\alpha) + \\frac{1}{2}\\cos(2\\alpha) + \\frac{3}{8}$.",
      "keyRule": "z = r(cos θ + i sin θ) = r·e^{iθ}. arg(z×z') = arg z + arg z'. (cos θ + i sin θ)^n = cos nθ + i sin nθ.",
      "formulas": [
        {
          "name": "Forme trigonométrique",
          "formula": "z = r(\\cos\\theta + i\\sin\\theta),\\quad \\cos\\theta = \\frac{a}{r},\\ \\sin\\theta = \\frac{b}{r}",
          "note": "r = |z|, θ = arg(z)."
        },
        {
          "name": "Formule de Moivre",
          "formula": "(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)",
          "note": "Pour tout θ réel et tout n entier relatif."
        },
        {
          "name": "Formules d'Euler",
          "formula": "\\cos\\theta = \\frac{e^{i\\theta} + e^{-i\\theta}}{2},\\quad \\sin\\theta = \\frac{e^{i\\theta} - e^{-i\\theta}}{2i}",
          "note": "Elles servent à linéariser cos^n et sin^n."
        }
      ],
      "workedExample": {
        "title": "La forme trigonométrique de $-\\sqrt{3} + i$",
        "statement": "Détermine la forme trigonométrique du nombre complexe $z = -\\sqrt{3} + i$.",
        "methodSteps": [
          "On calcule le module : $|z| = \\sqrt{(-\\sqrt{3})^2 + 1^2} = \\sqrt{4} = 2$.",
          "On cherche un argument $\\varphi$ : $\\cos(\\varphi) = \\frac{-\\sqrt{3}}{2}$ et $\\sin(\\varphi) = \\frac{1}{2}$.",
          "On en déduit qu'un argument de $z$ est $\\frac{5\\pi}{6}$ et la forme trigonométrique est $z = 2\\left(\\cos\\frac{5\\pi}{6} + i\\sin\\frac{5\\pi}{6}\\right)$."
        ],
        "conclusion": "$z = 2\\left(\\cos\\frac{5\\pi}{6} + i\\sin\\frac{5\\pi}{6}\\right)$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "L'argument d'un complexe",
          "stepTheme": "L'argument d'un complexe",
          "stepBadge": "L'argument d'un complexe",
          "paragraphText": "• Un argument de $z \\in \\mathbb{C}^*$ est une mesure en radian de l'angle orienté $(\\vec{u} ; \\overrightarrow{OM})$, où $M$ est l'image de $z$.\nSi $\\varphi$ est un argument de $z$, tous les arguments sont de la forme $\\varphi + 2k\\pi$, $k \\in \\mathbb{Z}$.\nSi $z = a + ib$, alors $\\cos(\\varphi) = \\frac{a}{|z|}$ et $\\sin(\\varphi) = \\frac{b}{|z|}$ ; si $a \\neq 0$, $\\tan(\\varphi) = \\frac{b}{a}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p04_q1",
            "type": "fill_words",
            "prompt": "Un argument de $z = \\sqrt{3} + i$ est ___.",
            "options": ["$\\frac{\\pi}{6}$","$\\frac{\\pi}{3}$","$\\frac{\\pi}{4}$","$-\\frac{\\pi}{6}$"],
            "correctAnswerIndex": 0,
            "explanation": "$|z| = 2$, $\\cos\\theta = \\frac{\\sqrt{3}}{2}$ et $\\sin\\theta = \\frac{1}{2}$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "Un argument de $1 - i\\sqrt{3}$",
          "stepTheme": "Un argument de $1 - i\\sqrt{3}$",
          "stepBadge": "Un argument de $1 - i\\sqrt{3}$",
          "paragraphText": "• Pour $z = 1 - i\\sqrt{3}$ : $|z| = \\sqrt{1 + 3} = 2$.\n$\\cos(\\varphi) = \\frac{1}{2}$ et $\\sin(\\varphi) = \\frac{-\\sqrt{3}}{2}$ : un argument de $z$ est $-\\frac{\\pi}{3}$.\nTous les arguments de $z$ sont de la forme $-\\frac{\\pi}{3} + 2k\\pi$, $k \\in \\mathbb{Z}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p04_q2",
            "type": "true_false",
            "prompt": "Un argument de $z = -2 - 2i$ est $\\frac{\\pi}{4}$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : les deux parties sont négatives. $\\cos\\theta = \\sin\\theta = -\\frac{\\sqrt{2}}{2}$, donc un argument est $-\\frac{3\\pi}{4}$. ($\\tan\\theta = 1$ ne suffit pas pour choisir.)"
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "La forme trigonométrique",
          "stepTheme": "La forme trigonométrique",
          "stepBadge": "La forme trigonométrique",
          "paragraphText": "• Soit $z = a + ib$ non nul, $r = |z|$ et $\\theta$ un argument de $z$ : $z = r(\\cos(\\theta) + i\\sin(\\theta))$.\nExemples : $2 + 2i = 2\\sqrt{2}\\left(\\cos\\frac{\\pi}{4} + i\\sin\\frac{\\pi}{4}\\right)$ ; $4i = 4\\left(\\cos\\frac{\\pi}{2} + i\\sin\\frac{\\pi}{2}\\right)$ ; $5 = 5(\\cos 0 + i\\sin 0)$.\nPour passer de la forme algébrique à la forme trigonométrique : on calcule d'abord le module, puis un argument.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p04_q3",
            "type": "mcq",
            "prompt": "Quelle est la forme trigonométrique de $z = -\\sqrt{3} + i$ ?",
            "options": [
              "$2\\left(\\cos\\frac{5\\pi}{6} + i\\sin\\frac{5\\pi}{6}\\right)$",
              "$2\\left(\\cos\\frac{\\pi}{6} + i\\sin\\frac{\\pi}{6}\\right)$",
              "$\\sqrt{2}\\left(\\cos\\frac{5\\pi}{6} + i\\sin\\frac{5\\pi}{6}\\right)$",
              "$2\\left(\\cos\\frac{7\\pi}{6} + i\\sin\\frac{7\\pi}{6}\\right)$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Regarde les signes : la partie réelle de $z$ est négative, alors que $\\cos\\frac{\\pi}{6}$ est positif.",
              "L'angle est bon. Recalcule le module : $\\sqrt{(-\\sqrt{3})^2 + 1^2}$.",
              "Regarde les signes : la partie imaginaire de $z$ est positive, alors que $\\sin\\frac{7\\pi}{6}$ est négatif."
            ],
            "explanation": "$|z| = 2$, $\\cos\\varphi = -\\frac{\\sqrt{3}}{2}$ et $\\sin\\varphi = \\frac{1}{2}$ : un argument est $\\frac{5\\pi}{6}$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "definition",
          "stepTitle": "La forme exponentielle",
          "stepTheme": "La forme exponentielle",
          "stepBadge": "La forme exponentielle",
          "paragraphText": "• On pose $e^{i\\theta} = \\cos(\\theta) + i\\sin(\\theta)$. La forme exponentielle de $z$ (de module $r$ et d'argument $\\theta$) est $z = re^{i\\theta}$.\nExemples : $2 + 2i = 2\\sqrt{2}e^{i\\frac{\\pi}{4}}$ ; $4i = 4e^{i\\frac{\\pi}{2}}$ ; $1 + i\\sqrt{3} = 2e^{i\\frac{\\pi}{3}}$.\nLa forme exponentielle est bien indiquée pour déterminer les produits, les quotients ou les puissances.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p04_q4",
            "type": "fill_words",
            "prompt": "La forme exponentielle de $z = \\sqrt{3} - i$ est ___.",
            "options": [
              "$2e^{-i\\frac{\\pi}{6}}$",
              "$2e^{i\\frac{\\pi}{6}}$",
              "$2e^{-i\\frac{\\pi}{3}}$",
              "$4e^{-i\\frac{\\pi}{6}}$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$|z| = \\sqrt{3 + 1} = 2$, $\\cos\\theta = \\frac{\\sqrt{3}}{2}$ et $\\sin\\theta = -\\frac{1}{2}$, donc $\\theta = -\\frac{\\pi}{6}$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "L'argument d'un produit et d'un quotient",
          "stepTheme": "L'argument d'un produit et d'un quotient",
          "stepBadge": "L'argument d'un produit et d'un quotient",
          "paragraphText": "• $\\arg(z \\times z') = \\arg(z) + \\arg(z')$ ; $\\arg\\left(\\frac{z'}{z}\\right) = \\arg(z') - \\arg(z)$ ; $\\arg(z^n) = n\\arg(z)$ (à $2k\\pi$ près).\nExemple : $z = (-\\sqrt{3} + i)(1 - i)$ a pour argument $\\frac{5\\pi}{6} + \\left(-\\frac{\\pi}{4}\\right) = \\frac{7\\pi}{12}$.\nExemple : $\\frac{1 + i}{1 + i\\sqrt{3}} = \\frac{\\sqrt{2}}{2}e^{i\\left(\\frac{\\pi}{4} - \\frac{\\pi}{3}\\right)} = \\frac{\\sqrt{2}}{2}e^{-i\\frac{\\pi}{12}}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p04_q5",
            "type": "mcq",
            "prompt": "Que vaut un argument de $z = (\\sqrt{3} + i)(-1 + i)$ ?",
            "options": [
              "$\\frac{11\\pi}{12}$",
              "$\\frac{5\\pi}{12}$",
              "$\\frac{\\pi}{8}$",
              "$\\frac{7\\pi}{12}$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "L'argument de $-1 + i$ n'est pas $\\frac{\\pi}{4}$ : sa partie réelle est négative.",
              "Les modules se multiplient, mais les arguments s'additionnent.",
              "Tu as soustrait les arguments : c'est la règle du quotient. Ici, c'est un produit."
            ],
            "explanation": "$\\arg(\\sqrt{3} + i) = \\frac{\\pi}{6}$ et $\\arg(-1 + i) = \\frac{3\\pi}{4}$ : la somme est $\\frac{2\\pi}{12} + \\frac{9\\pi}{12} = \\frac{11\\pi}{12}$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepTitle": "La formule de Moivre",
          "stepTheme": "La formule de Moivre",
          "stepBadge": "La formule de Moivre",
          "paragraphText": "• Formule de Moivre : pour $\\theta \\in \\mathbb{R}$ et $n \\in \\mathbb{Z}$, $(\\cos(\\theta) + i\\sin(\\theta))^n = \\cos(n\\theta) + i\\sin(n\\theta)$.\nExemple : soit $z = \\left(\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}\\right)^{300} = \\left(\\cos\\frac{\\pi}{3} + i\\sin\\frac{\\pi}{3}\\right)^{300} = \\cos(100\\pi) + i\\sin(100\\pi) = 1$.\nLes formules d'Euler permettent aussi de linéariser : $\\cos^4(\\alpha) = \\frac{1}{8}\\cos(4\\alpha) + \\frac{1}{2}\\cos(2\\alpha) + \\frac{3}{8}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p04_q6",
            "type": "mcq",
            "prompt": "Que vaut $\\left(\\frac{\\sqrt{2}}{2} + i\\frac{\\sqrt{2}}{2}\\right)^{10}$ ?",
            "options": [
              "$i$",
              "$-i$",
              "$1$",
              "$-1$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Par la formule de Moivre : $\\left(\\cos\\frac{\\pi}{4} + i\\sin\\frac{\\pi}{4}\\right)^{10} = \\cos\\frac{5\\pi}{2} + i\\sin\\frac{5\\pi}{2} = i$, car $\\frac{5\\pi}{2} = 2\\pi + \\frac{\\pi}{2}$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier argument et formes",
          "stepTheme": "Retenir : relier argument et formes",
          "stepBadge": "Retenir : relier argument et formes",
          "paragraphText": "Les formes trigonométrique et exponentielle simplifient produits et puissances.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p04_relier",
            "type": "match",
            "prompt": "Argument, forme exponentielle et formules : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$1 - i\\sqrt{3}$",
                "right": "$2e^{-i\\frac{\\pi}{3}}$"
              },
              {
                "left": "$\\arg(z \\times z')$",
                "right": "$\\arg(z) + \\arg(z')$"
              },
              {
                "left": "$(\\cos\\theta + i\\sin\\theta)^n$",
                "right": "$\\cos(n\\theta) + i\\sin(n\\theta)$"
              },
              {
                "left": "$\\cos\\theta$ (Euler)",
                "right": "$\\frac{e^{i\\theta} + e^{-i\\theta}}{2}$"
              }
            ],
            "explanation": "$|1 - i\\sqrt{3}| = 2$, $\\cos\\varphi = \\frac{1}{2}$ et $\\sin\\varphi = -\\frac{\\sqrt{3}}{2}$, donc $\\varphi = -\\frac{\\pi}{3}$. L'argument d'un produit est la somme des arguments. La formule de Moivre donne $\\cos(n\\theta) + i\\sin(n\\theta)$, et Euler écrit $\\cos\\theta = \\frac{e^{i\\theta} + e^{-i\\theta}}{2}$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p04_q1",
          "type": "fill_words",
          "prompt": "Un argument de $z = \\sqrt{3} + i$ est ___.",
          "options": ["$\\frac{\\pi}{6}$","$\\frac{\\pi}{3}$","$\\frac{\\pi}{4}$","$-\\frac{\\pi}{6}$"],
          "correctAnswerIndex": 0,
          "explanation": "$|z| = 2$, $\\cos\\theta = \\frac{\\sqrt{3}}{2}$ et $\\sin\\theta = \\frac{1}{2}$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p04_q2",
          "type": "true_false",
          "prompt": "Un argument de $z = -2 - 2i$ est $\\frac{\\pi}{4}$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Faux : les deux parties sont négatives. $\\cos\\theta = \\sin\\theta = -\\frac{\\sqrt{2}}{2}$, donc un argument est $-\\frac{3\\pi}{4}$. ($\\tan\\theta = 1$ ne suffit pas pour choisir.)"
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p04_q3",
          "type": "mcq",
          "prompt": "Quelle est la forme trigonométrique de $z = -\\sqrt{3} + i$ ?",
          "options": [
            "$2\\left(\\cos\\frac{5\\pi}{6} + i\\sin\\frac{5\\pi}{6}\\right)$",
            "$2\\left(\\cos\\frac{\\pi}{6} + i\\sin\\frac{\\pi}{6}\\right)$",
            "$\\sqrt{2}\\left(\\cos\\frac{5\\pi}{6} + i\\sin\\frac{5\\pi}{6}\\right)$",
            "$2\\left(\\cos\\frac{7\\pi}{6} + i\\sin\\frac{7\\pi}{6}\\right)$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Regarde les signes : la partie réelle de $z$ est négative, alors que $\\cos\\frac{\\pi}{6}$ est positif.",
            "L'angle est bon. Recalcule le module : $\\sqrt{(-\\sqrt{3})^2 + 1^2}$.",
            "Regarde les signes : la partie imaginaire de $z$ est positive, alors que $\\sin\\frac{7\\pi}{6}$ est négatif."
          ],
          "explanation": "$|z| = 2$, $\\cos\\varphi = -\\frac{\\sqrt{3}}{2}$ et $\\sin\\varphi = \\frac{1}{2}$ : un argument est $\\frac{5\\pi}{6}$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p04_q4",
          "type": "fill_words",
          "prompt": "La forme exponentielle de $z = \\sqrt{3} - i$ est ___.",
          "options": [
            "$2e^{-i\\frac{\\pi}{6}}$",
            "$2e^{i\\frac{\\pi}{6}}$",
            "$2e^{-i\\frac{\\pi}{3}}$",
            "$4e^{-i\\frac{\\pi}{6}}$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$|z| = \\sqrt{3 + 1} = 2$, $\\cos\\theta = \\frac{\\sqrt{3}}{2}$ et $\\sin\\theta = -\\frac{1}{2}$, donc $\\theta = -\\frac{\\pi}{6}$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p04_q5",
          "type": "mcq",
          "prompt": "Que vaut un argument de $z = (\\sqrt{3} + i)(-1 + i)$ ?",
          "options": [
            "$\\frac{11\\pi}{12}$",
            "$\\frac{5\\pi}{12}$",
            "$\\frac{\\pi}{8}$",
            "$\\frac{7\\pi}{12}$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "L'argument de $-1 + i$ n'est pas $\\frac{\\pi}{4}$ : sa partie réelle est négative.",
            "Les modules se multiplient, mais les arguments s'additionnent.",
            "Tu as soustrait les arguments : c'est la règle du quotient. Ici, c'est un produit."
          ],
          "explanation": "$\\arg(\\sqrt{3} + i) = \\frac{\\pi}{6}$ et $\\arg(-1 + i) = \\frac{3\\pi}{4}$ : la somme est $\\frac{2\\pi}{12} + \\frac{9\\pi}{12} = \\frac{11\\pi}{12}$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p04_q6",
          "type": "mcq",
          "prompt": "Que vaut $\\left(\\frac{\\sqrt{2}}{2} + i\\frac{\\sqrt{2}}{2}\\right)^{10}$ ?",
          "options": [
            "$i$",
            "$-i$",
            "$1$",
            "$-1$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Par la formule de Moivre : $\\left(\\cos\\frac{\\pi}{4} + i\\sin\\frac{\\pi}{4}\\right)^{10} = \\cos\\frac{5\\pi}{2} + i\\sin\\frac{5\\pi}{2} = i$, car $\\frac{5\\pi}{2} = 2\\pi + \\frac{\\pi}{2}$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p04_relier",
          "type": "match",
          "prompt": "Argument, forme exponentielle et formules : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$1 - i\\sqrt{3}$",
              "right": "$2e^{-i\\frac{\\pi}{3}}$"
            },
            {
              "left": "$\\arg(z \\times z')$",
              "right": "$\\arg(z) + \\arg(z')$"
            },
            {
              "left": "$(\\cos\\theta + i\\sin\\theta)^n$",
              "right": "$\\cos(n\\theta) + i\\sin(n\\theta)$"
            },
            {
              "left": "$\\cos\\theta$ (Euler)",
              "right": "$\\frac{e^{i\\theta} + e^{-i\\theta}}{2}$"
            }
          ],
          "explanation": "$|1 - i\\sqrt{3}| = 2$, $\\cos\\varphi = \\frac{1}{2}$ et $\\sin\\varphi = -\\frac{\\sqrt{3}}{2}$, donc $\\varphi = -\\frac{\\pi}{3}$. L'argument d'un produit est la somme des arguments. La formule de Moivre donne $\\cos(n\\theta) + i\\sin(n\\theta)$, et Euler écrit $\\cos\\theta = \\frac{e^{i\\theta} + e^{-i\\theta}}{2}$."
        }
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l06_complexes_p05",
      "order": 5,
      "title": "Équations dans C : racines carrées et second degré",
      "summary": "Tout complexe non nul a deux racines carrées opposées ; le second degré se résout avec le discriminant, même négatif.",
      "conceptExplanation": "Racines carrées : soit $z_0$ un nombre complexe ; on appelle racine carrée de $z_0$ tout nombre complexe $z$ tel que $z^2 = z_0$. Méthode : soit $z = x + iy$ ; $z^2 = z_0$ équivaut au système $x^2 + y^2 = |z_0|$, $x^2 - y^2 = \\mathcal{Re}(z_0)$, $2xy = \\mathcal{Im}(z_0)$.\nTout nombre complexe non nul admet deux racines carrées opposées. Si $z_0 \\in \\mathbb{R}$ avec $z_0 > 0$, ses racines carrées sont $-\\sqrt{z_0}$ et $\\sqrt{z_0}$ ; si $z_0 < 0$, elles sont $-i\\sqrt{-z_0}$ et $i\\sqrt{-z_0}$.\nÉquations du second degré : soient $a, b, c$ des nombres complexes avec $a \\neq 0$ et $\\Delta = b^2 - 4ac$. Si $\\delta$ est une racine carrée de $\\Delta$, alors les solutions de $az^2 + bz + c = 0$ sont $z_1 = \\frac{-b - \\delta}{2a}$ et $z_2 = \\frac{-b + \\delta}{2a}$.\nRemarque : si $a, b, c$ sont réels avec $a \\neq 0$ et $\\Delta < 0$, alors l'équation a deux solutions complexes conjuguées. Pour résoudre une équation du second degré dans $\\mathbb{C}$, on n'a pas besoin de déterminer les deux racines carrées de $\\Delta$.",
      "keyRule": "Racines carrées : système x²+y²=|z0|, x²−y²=Re(z0), 2xy=Im(z0). Second degré : z = (−b ± δ)/2a avec δ² = Δ.",
      "formulas": [
        {
          "name": "Solutions du second degré dans C",
          "formula": "z_1 = \\frac{-b - \\delta}{2a},\\quad z_2 = \\frac{-b + \\delta}{2a} \\quad \\text{avec } \\delta^2 = \\Delta = b^2 - 4ac",
          "note": "Valable pour a, b, c complexes, a ≠ 0."
        }
      ],
      "workedExample": {
        "title": "Les racines carrées de $8 - 6i$",
        "statement": "Détermine les racines carrées du nombre complexe $Z_0 = 8 - 6i$.",
        "methodSteps": [
          "$|Z_0| = \\sqrt{64 + 36} = 10$. Soit $z = x + iy$ une racine carrée : $x^2 + y^2 = 10$, $x^2 - y^2 = 8$, $2xy = -6$.",
          "En additionnant les deux premières équations : $2x^2 = 18$, donc $x^2 = 9$ et $x = 3$ ou $x = -3$.",
          "Pour $x = 3$, la troisième équation donne $y = -1$ ; pour $x = -3$, elle donne $y = 1$.",
          "Les racines carrées de $8 - 6i$ sont donc $3 - i$ et $-3 + i$."
        ],
        "conclusion": "Les racines carrées de $8 - 6i$ sont $3 - i$ et $-3 + i$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "methode",
          "stepTitle": "La méthode des racines carrées",
          "stepTheme": "La méthode des racines carrées",
          "stepBadge": "La méthode des racines carrées",
          "paragraphText": "• Pour trouver les racines carrées de $z_0$, on pose $z = x + iy$ et on résout le système : $x^2 + y^2 = |z_0|$, $x^2 - y^2 = \\mathcal{Re}(z_0)$, $2xy = \\mathcal{Im}(z_0)$.\nEn additionnant les deux premières équations, on trouve $x^2$ ; la troisième donne alors $y$.\nTout nombre complexe non nul admet deux racines carrées opposées.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p05_q1",
            "type": "mcq",
            "prompt": "Quelles sont les racines carrées de $8 - 6i$ ?",
            "options": [
              "$3 - i$ et $-3 + i$",
              "$3 + i$ et $-3 - i$",
              "$2 - 3i$ et $-2 + 3i$",
              "$4 - 3i$ et $-4 + 3i$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "On a $2xy = -6$ : $x$ et $y$ peuvent-ils avoir le même signe ?",
              "Vérifie en élevant au carré : $(2 - 3i)^2 = -5 - 12i$. Utilise plutôt $x^2 + y^2 = 10$ et $x^2 - y^2 = 8$.",
              "Une racine carrée, ce n'est pas la moitié. Vérifie : $(4 - 3i)^2 = 7 - 24i$."
            ],
            "explanation": "Avec $x^2 + y^2 = 10$, $x^2 - y^2 = 8$ et $2xy = -6$, on trouve $x = \\pm 3$ et $y = \\mp 1$ : les racines sont $3 - i$ et $-3 + i$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "Les racines carrées d'un réel négatif",
          "stepTheme": "Les racines carrées d'un réel négatif",
          "stepBadge": "Les racines carrées d'un réel négatif",
          "paragraphText": "• Si $z_0 \\in \\mathbb{R}$ avec $z_0 < 0$, ses racines carrées sont $-i\\sqrt{-z_0}$ et $i\\sqrt{-z_0}$.\nExemple : les racines carrées de $-5$ sont $-i\\sqrt{5}$ et $i\\sqrt{5}$ car $(i\\sqrt{5})^2 = -5$.\nC'est pour cela que l'équation $x^2 + 1 = 0$ admet des solutions dans $\\mathbb{C}$ : $i$ et $-i$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p05_q2",
            "type": "fill_words",
            "prompt": "Dans $\\mathbb{C}$, les racines carrées de $-49$ sont ___.",
            "options": [
              "$7i$ et $-7i$",
              "$7$ et $-7$",
              "$49i$ et $-49i$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$(7i)^2 = 49 \\times i^2 = -49$ et $(-7i)^2 = -49$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "Résoudre $z^2 + 5z - 14 = 0$",
          "stepTheme": "Résoudre $z^2 + 5z - 14 = 0$",
          "stepBadge": "Résoudre $z^2 + 5z - 14 = 0$",
          "paragraphText": "• Pour $(E_1) : z^2 + 5z - 14 = 0$, on a $\\Delta = 25 + 56 = 81$.\nLes solutions sont $z_1 = \\frac{-5 - 9}{2} = -7$ et $z_2 = \\frac{-5 + 9}{2} = 2$.\nDonc $S = \\{-7 ; 2\\}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p05_q3",
            "type": "fill_words",
            "prompt": "Dans $\\mathbb{C}$, l'ensemble des solutions de $z^2 - 2z - 15 = 0$ est ___.",
            "options": ["$\\{-3 ; 5\\}$","$\\{3 ; -5\\}$","$\\{-3 ; -5\\}$","$\\{3 ; 5\\}$"],
            "correctAnswerIndex": 0,
            "explanation": "$\\Delta = 4 + 60 = 64$, d'où $z = \\frac{2 \\pm 8}{2}$ : $5$ et $-3$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Résoudre $z^2 + 2iz + 3 = 0$",
          "stepTheme": "Résoudre $z^2 + 2iz + 3 = 0$",
          "stepBadge": "Résoudre $z^2 + 2iz + 3 = 0$",
          "paragraphText": "• Pour $(E_3) : z^2 + 2iz + 3 = 0$, on a $\\Delta = (2i)^2 - 12 = -16 = (4i)^2$ : une racine carrée de $\\Delta$ est $4i$.\nLes solutions sont $z_1 = \\frac{-2i - 4i}{2} = -3i$ et $z_2 = \\frac{-2i + 4i}{2} = i$.\nDonc $S = \\{-3i ; i\\}$. De même, $z^2 - 2iz - 1 = 0$ a pour discriminant $0$ et pour unique solution $i$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p05_q4",
            "type": "mcq",
            "prompt": "Quel est l'ensemble des solutions dans $\\mathbb{C}$ de $z^2 - 4iz - 3 = 0$ ?",
            "options": ["$\\{i ; 3i\\}$","$\\{-i ; -3i\\}$","$\\{1 ; 3\\}$","$\\{2i\\}$"],
            "correctAnswerIndex": 0,
            "explanation": "$\\Delta = (-4i)^2 - 4 \\times (-3) = -16 + 12 = -4 = (2i)^2$ : les solutions sont $\\frac{4i - 2i}{2} = i$ et $\\frac{4i + 2i}{2} = 3i$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Résoudre $z^2 - (1 + i)z + 2 - i = 0$",
          "stepTheme": "Résoudre $z^2 - (1 + i)z + 2 - i = 0$",
          "stepBadge": "Résoudre $z^2 - (1 + i)z + 2 - i = 0$",
          "paragraphText": "• Pour $(E_4) : z^2 - (1 + i)z + 2 - i = 0$, on a $\\Delta = (1 + i)^2 - 4(2 - i) = -8 + 6i$.\nUne racine carrée de $\\Delta$ est $\\delta = 1 + 3i$ (on vérifie : $(1 + 3i)^2 = 1 + 6i - 9 = -8 + 6i$).\nLes solutions sont $z_1 = \\frac{1 + i - (1 + 3i)}{2} = -i$ et $z_2 = \\frac{1 + i + (1 + 3i)}{2} = 1 + 2i$.\nDonc $S = \\{-i ; 1 + 2i\\}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p05_q5",
            "type": "mcq",
            "prompt": "Quel est l'ensemble des solutions dans $\\mathbb{C}$ de $z^2 - 3z + 3 + i = 0$ ?",
            "options": ["$\\{1 + i ; 2 - i\\}$","$\\{1 - i ; 2 + i\\}$","$\\{-1 - i ; -2 + i\\}$","$\\{3 ; i\\}$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Vérifie avec le produit des solutions, qui doit valoir $3 + i$. Or $(1 - i)(2 + i) = 3 - i$.",
              "Vérifie avec la somme des solutions : elle doit valoir $3$, pas $-3$.",
              "Vérifie avec le produit des solutions : il doit valoir $3 + i$, et non $3i$. Calcule le discriminant."
            ],
            "explanation": "$\\Delta = 9 - 4(3 + i) = -3 - 4i$, et $(1 - 2i)^2 = 1 - 4i - 4 = -3 - 4i$ : les solutions sont $\\frac{3 \\pm (1 - 2i)}{2}$, soit $2 - i$ et $1 + i$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepTitle": "Discriminant négatif : solutions conjuguées",
          "stepTheme": "Discriminant négatif : solutions conjuguées",
          "stepBadge": "Discriminant négatif : solutions conjuguées",
          "paragraphText": "• Si $a, b, c$ sont réels avec $a \\neq 0$ et $\\Delta = b^2 - 4ac < 0$, alors l'équation $az^2 + bz + c = 0$ a deux solutions complexes conjuguées.\nC'est le cas de $z^2 + 2iz + 3 = 0$ ? Non : ses coefficients ne sont pas réels. Mais pour une équation à coefficients réels comme $z^2 + z + 1 = 0$ ($\\Delta = -3$), les solutions sont $\\frac{-1 - i\\sqrt{3}}{2}$ et $\\frac{-1 + i\\sqrt{3}}{2}$, bien conjuguées.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p05_q6",
            "type": "true_false",
            "prompt": "Dans $\\mathbb{C}$, les solutions de $z^2 - 4z + 13 = 0$ sont $2 + 3i$ et $2 - 3i$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : $\\Delta = 16 - 52 = -36 = (6i)^2$, donc $z = \\frac{4 \\pm 6i}{2} = 2 \\pm 3i$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les équations dans ℂ",
          "stepTheme": "Retenir : relier les équations dans ℂ",
          "stepBadge": "Retenir : relier les équations dans ℂ",
          "paragraphText": "Dans ℂ, toute équation du second degré a des solutions.\nAvant de continuer, vérifie que tu sais relier chaque équation à ses solutions, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p05_relier",
            "type": "match",
            "prompt": "Équations dans $\\mathbb{C}$ : relie chaque équation à ses solutions.",
            "pairs": [
              {
                "left": "$z^2 + 5z - 14 = 0$",
                "right": "$-7$ et $2$"
              },
              {
                "left": "$z^2 + 2iz + 3 = 0$",
                "right": "$i$ et $-3i$"
              },
              {
                "left": "$z^2 = -4$",
                "right": "$2i$ et $-2i$"
              },
              {
                "left": "$az^2 + bz + c = 0$ réelle, $\\Delta < 0$",
                "right": "Deux solutions conjuguées"
              }
            ],
            "explanation": "$z^2 + 5z - 14 = 0$ : $\\Delta = 81$, solutions $-7$ et $2$. $z^2 + 2iz + 3 = 0$ : $\\Delta = -16 = (4i)^2$, solutions $\\frac{-2i \\pm 4i}{2}$, soit $i$ et $-3i$. Les racines carrées de $-4$ sont $\\pm 2i$. Avec des coefficients réels et $\\Delta < 0$, les deux solutions sont conjuguées."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p05_q1",
          "type": "mcq",
          "prompt": "Quelles sont les racines carrées de $8 - 6i$ ?",
          "options": [
            "$3 - i$ et $-3 + i$",
            "$3 + i$ et $-3 - i$",
            "$2 - 3i$ et $-2 + 3i$",
            "$4 - 3i$ et $-4 + 3i$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "On a $2xy = -6$ : $x$ et $y$ peuvent-ils avoir le même signe ?",
            "Vérifie en élevant au carré : $(2 - 3i)^2 = -5 - 12i$. Utilise plutôt $x^2 + y^2 = 10$ et $x^2 - y^2 = 8$.",
            "Une racine carrée, ce n'est pas la moitié. Vérifie : $(4 - 3i)^2 = 7 - 24i$."
          ],
          "explanation": "Avec $x^2 + y^2 = 10$, $x^2 - y^2 = 8$ et $2xy = -6$, on trouve $x = \\pm 3$ et $y = \\mp 1$ : les racines sont $3 - i$ et $-3 + i$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p05_q2",
          "type": "fill_words",
          "prompt": "Dans $\\mathbb{C}$, les racines carrées de $-49$ sont ___.",
          "options": [
            "$7i$ et $-7i$",
            "$7$ et $-7$",
            "$49i$ et $-49i$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$(7i)^2 = 49 \\times i^2 = -49$ et $(-7i)^2 = -49$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p05_q3",
          "type": "fill_words",
          "prompt": "Dans $\\mathbb{C}$, l'ensemble des solutions de $z^2 - 2z - 15 = 0$ est ___.",
          "options": ["$\\{-3 ; 5\\}$","$\\{3 ; -5\\}$","$\\{-3 ; -5\\}$","$\\{3 ; 5\\}$"],
          "correctAnswerIndex": 0,
          "explanation": "$\\Delta = 4 + 60 = 64$, d'où $z = \\frac{2 \\pm 8}{2}$ : $5$ et $-3$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p05_q4",
          "type": "mcq",
          "prompt": "Quel est l'ensemble des solutions dans $\\mathbb{C}$ de $z^2 - 4iz - 3 = 0$ ?",
          "options": ["$\\{i ; 3i\\}$","$\\{-i ; -3i\\}$","$\\{1 ; 3\\}$","$\\{2i\\}$"],
          "correctAnswerIndex": 0,
          "explanation": "$\\Delta = (-4i)^2 - 4 \\times (-3) = -16 + 12 = -4 = (2i)^2$ : les solutions sont $\\frac{4i - 2i}{2} = i$ et $\\frac{4i + 2i}{2} = 3i$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p05_q5",
          "type": "mcq",
          "prompt": "Quel est l'ensemble des solutions dans $\\mathbb{C}$ de $z^2 - 3z + 3 + i = 0$ ?",
          "options": ["$\\{1 + i ; 2 - i\\}$","$\\{1 - i ; 2 + i\\}$","$\\{-1 - i ; -2 + i\\}$","$\\{3 ; i\\}$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Vérifie avec le produit des solutions, qui doit valoir $3 + i$. Or $(1 - i)(2 + i) = 3 - i$.",
            "Vérifie avec la somme des solutions : elle doit valoir $3$, pas $-3$.",
            "Vérifie avec le produit des solutions : il doit valoir $3 + i$, et non $3i$. Calcule le discriminant."
          ],
          "explanation": "$\\Delta = 9 - 4(3 + i) = -3 - 4i$, et $(1 - 2i)^2 = 1 - 4i - 4 = -3 - 4i$ : les solutions sont $\\frac{3 \\pm (1 - 2i)}{2}$, soit $2 - i$ et $1 + i$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p05_q6",
          "type": "true_false",
          "prompt": "Dans $\\mathbb{C}$, les solutions de $z^2 - 4z + 13 = 0$ sont $2 + 3i$ et $2 - 3i$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : $\\Delta = 16 - 52 = -36 = (6i)^2$, donc $z = \\frac{4 \\pm 6i}{2} = 2 \\pm 3i$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p05_relier",
          "type": "match",
          "prompt": "Équations dans $\\mathbb{C}$ : relie chaque équation à ses solutions.",
          "pairs": [
            {
              "left": "$z^2 + 5z - 14 = 0$",
              "right": "$-7$ et $2$"
            },
            {
              "left": "$z^2 + 2iz + 3 = 0$",
              "right": "$i$ et $-3i$"
            },
            {
              "left": "$z^2 = -4$",
              "right": "$2i$ et $-2i$"
            },
            {
              "left": "$az^2 + bz + c = 0$ réelle, $\\Delta < 0$",
              "right": "Deux solutions conjuguées"
            }
          ],
          "explanation": "$z^2 + 5z - 14 = 0$ : $\\Delta = 81$, solutions $-7$ et $2$. $z^2 + 2iz + 3 = 0$ : $\\Delta = -16 = (4i)^2$, solutions $\\frac{-2i \\pm 4i}{2}$, soit $i$ et $-3i$. Les racines carrées de $-4$ sont $\\pm 2i$. Avec des coefficients réels et $\\Delta < 0$, les deux solutions sont conjuguées."
        }
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l06_complexes_p06",
      "order": 6,
      "title": "Racines n-ièmes et applications géométriques",
      "summary": "Les racines n-ièmes sont les sommets d'un polygone régulier ; les complexes démontrent des propriétés géométriques.",
      "conceptExplanation": "Racine n-ième : soit $Z_0 \\neq 0$ et $n \\in \\mathbb{N}$ avec $n \\geq 2$. On appelle racine n-ième de $Z_0$ tout nombre complexe $z$ tel que $z^n = Z_0$.\nSi $Z_0 = Re^{i\\theta}$, les racines n-ièmes de $Z_0$ sont $z_k = \\sqrt[n]{R} \\times e^{i\\frac{\\theta + 2k\\pi}{n}}$ avec $k \\in \\{0 ; 1 ; \\ldots ; n-1\\}$.\nLes racines n-ièmes d'un nombre complexe sont les affixes des sommets d'un polygone régulier de $n$ côtés inscrit dans un cercle de rayon $\\sqrt[n]{R}$.\nRacines n-ièmes de l'unité : ce sont les solutions de $z^n = 1$ : $z_k = e^{i\\frac{2k\\pi}{n}} = \\cos\\left(\\frac{2k\\pi}{n}\\right) + i\\sin\\left(\\frac{2k\\pi}{n}\\right)$ avec $k \\in \\{0 ; 1 ; \\ldots ; n-1\\}$.\nPour $n = 3$ : $z_0 = 1$, $z_1 = -\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}$ et $z_2 = -\\frac{1}{2} - i\\frac{\\sqrt{3}}{2}$. On pose $j = -\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}$ : on a $j^2 = \\bar{j}$ et $j^2 + j + 1 = 0$.\nApplication géométrique : soient $A$, $B$, $C$ d'affixes respectives $-1 - i$, $2 - 2i$ et $2i$. On a $\\frac{z_B - z_A}{z_C - z_A} = \\frac{3 - i}{1 + 3i} = -i$ : le triangle $ABC$ est rectangle et isocèle en $A$. Le point $D$ tel que $ABCD$ soit un parallélogramme a pour affixe $z_D = -3 + 3i$. Les points $A$, $B$, $C$ et $E$ (d'affixe $2 + 2i$) sont sur le cercle de diamètre $[BC]$, de centre le point $I$ d'affixe $1$ et de rayon $\\sqrt{5}$.\nSituation complexe : si $A = x^2 + y^2$ avec $x, y$ entiers, on pose $z = x + iy$ : $A = |z|^2$. Par récurrence, $z^n = x_n + iy_n$ avec $x_n, y_n$ entiers, donc $A^n = |z^n|^2 = x_n^2 + y_n^2$ : si $A$ est la somme de deux carrés, alors $A^n$ l'est aussi pour tout $n \\geq 1$.",
      "keyRule": "Racines n-ièmes de Re^{iθ} : module ⁿ√R, arguments (θ+2kπ)/n. Le quotient (z_B−z_A)/(z_C−z_A) donne la nature du triangle.",
      "formulas": [
        {
          "name": "Racines n-ièmes",
          "formula": "z_k = \\sqrt[n]{R} \\times e^{i\\frac{\\theta + 2k\\pi}{n}},\\quad k \\in \\{0 {;} 1 {;} \\ldots {;} n-1\\}",
          "note": "Pour Z0 = Re^{iθ} non nul."
        },
        {
          "name": "Racines n-ièmes de l'unité",
          "formula": "z_k = e^{i\\frac{2k\\pi}{n}},\\quad k \\in \\{0 {;} 1 {;} \\ldots {;} n-1\\}",
          "note": "Ce sont les solutions de z^n = 1."
        }
      ],
      "workedExample": {
        "title": "Les racines quatrièmes de $8(1 + i\\sqrt{3})$",
        "statement": "Détermine les racines quatrièmes de $Z = 8(1 + i\\sqrt{3})$.",
        "methodSteps": [
          "On écrit $Z$ sous forme trigonométrique : $Z = 16\\left(\\cos\\frac{\\pi}{3} + i\\sin\\frac{\\pi}{3}\\right)$.",
          "Soit $z = \\rho(\\cos x + i\\sin x)$ : $z^4 = Z$ donne $\\rho^4 = 16$ (donc $\\rho = 2$) et $4x = \\frac{\\pi}{3} + 2k\\pi$.",
          "Donc $x = \\frac{\\pi}{12} + \\frac{k\\pi}{2}$ avec $k \\in \\{0 ; 1 ; 2 ; 3\\}$.",
          "Les racines sont $z_k = 2\\left(\\cos\\left(\\frac{\\pi}{12} + \\frac{k\\pi}{2}\\right) + i\\sin\\left(\\frac{\\pi}{12} + \\frac{k\\pi}{2}\\right)\\right)$."
        ],
        "conclusion": "Les quatre racines quatrièmes ont pour module $2$ et pour arguments $\\frac{\\pi}{12}$, $\\frac{7\\pi}{12}$, $\\frac{13\\pi}{12}$ et $\\frac{19\\pi}{12}$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Les racines n-ièmes",
          "stepTheme": "Les racines n-ièmes",
          "stepBadge": "Les racines n-ièmes",
          "paragraphText": "• Soit $Z_0 \\neq 0$ et $n \\geq 2$. On appelle racine n-ième de $Z_0$ tout nombre complexe $z$ tel que $z^n = Z_0$.\nSi $Z_0 = Re^{i\\theta}$, les racines n-ièmes sont $z_k = \\sqrt[n]{R} \\times e^{i\\frac{\\theta + 2k\\pi}{n}}$ avec $k \\in \\{0 ; 1 ; \\ldots ; n-1\\}$.\nLes racines n-ièmes sont les affixes des sommets d'un polygone régulier de $n$ côtés inscrit dans un cercle de rayon $\\sqrt[n]{R}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p06_q1",
            "type": "mcq",
            "prompt": "Quelles sont les racines quatrièmes de $Z = 8(1 + i\\sqrt{3})$ ?",
            "options": [
              "Module $2$ et arguments $\\frac{\\pi}{12} + \\frac{k\\pi}{2}$ ($k = 0, 1, 2, 3$)",
              "Module $4$ et arguments $\\frac{\\pi}{3} + \\frac{k\\pi}{2}$ ($k = 0, 1, 2, 3$)",
              "Module $2$ et arguments $\\frac{\\pi}{3} + k\\pi$ ($k = 0, 1$)",
              "Module $16$ et arguments $\\frac{\\pi}{12}$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$Z = 16e^{i\\frac{\\pi}{3}}$ : les racines quatrièmes ont pour module $\\sqrt[4]{16} = 2$ et pour arguments $\\frac{\\pi}{12} + \\frac{k\\pi}{2}$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "Les racines cubiques de l'unité",
          "stepTheme": "Les racines cubiques de l'unité",
          "stepBadge": "Les racines cubiques de l'unité",
          "paragraphText": "• Les racines cubiques de l'unité sont les solutions de $z^3 = 1$ : $z_0 = 1$, $z_1 = -\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}$ et $z_2 = -\\frac{1}{2} - i\\frac{\\sqrt{3}}{2}$.\nOn pose $j = -\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}$ : on a $j^2 = \\bar{j}$ et $j^2 + j + 1 = 0$.\nPour $n = 2$ : $\\{1 ; -1\\}$ ; pour $n = 4$ : $\\{1 ; i ; -1 ; -i\\}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p06_q2",
            "type": "fill_words",
            "prompt": "Soit $j = -\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}$, qui vérifie $1 + j + j^2 = 0$ et $j^3 = 1$. Le produit $(2 + j)(2 + j^2)$ est égal à ___.",
            "options": [
              "$3$",
              "$5$",
              "$4$",
              "$7$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$(2 + j)(2 + j^2) = 4 + 2(j + j^2) + j^3 = 4 + 2 \\times (-1) + 1 = 3$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "Les valeurs exactes de $\\cos\\frac{5\\pi}{12}$ et $\\sin\\frac{5\\pi}{12}$",
          "stepTheme": "Les valeurs exactes de $\\cos\\frac{5\\pi}{12}$ et $\\sin\\frac{5\\pi}{12}$",
          "stepBadge": "Les valeurs exactes de $\\cos\\frac{5\\pi}{12}$ et $\\sin\\frac{5\\pi}{12}$",
          "paragraphText": "• Soit $Z = (1 + i)(\\sqrt{3} + i)$. Sous forme algébrique : $Z = \\sqrt{3} - 1 + i(1 + \\sqrt{3})$.\nSous forme trigonométrique : $|Z| = \\sqrt{2} \\times 2 = 2\\sqrt{2}$ et $\\arg(Z) = \\frac{\\pi}{4} + \\frac{\\pi}{6} = \\frac{5\\pi}{12}$, donc $Z = 2\\sqrt{2}\\left(\\cos\\frac{5\\pi}{12} + i\\sin\\frac{5\\pi}{12}\\right)$.\nEn identifiant : $\\cos\\frac{5\\pi}{12} = \\frac{\\sqrt{3} - 1}{2\\sqrt{2}}$ et $\\sin\\frac{5\\pi}{12} = \\frac{1 + \\sqrt{3}}{2\\sqrt{2}}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p06_q3",
            "type": "fill_words",
            "prompt": "Sachant que $\\frac{7\\pi}{12} = \\frac{\\pi}{3} + \\frac{\\pi}{4}$, la valeur exacte de $\\cos\\frac{7\\pi}{12}$ est ___.",
            "options": ["$\\frac{\\sqrt{2} - \\sqrt{6}}{4}$","$\\frac{\\sqrt{6} - \\sqrt{2}}{4}$","$\\frac{\\sqrt{2} + \\sqrt{6}}{4}$","$-\\frac{1}{2}$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "$\\frac{7\\pi}{12}$ est plus grand que $\\frac{\\pi}{2}$ : quel doit être le signe de son cosinus ?",
              "Vérifie la formule : $\\cos(a + b) = \\cos a\\cos b - \\sin a\\sin b$, avec un signe $-$.",
              "C'est $\\cos\\frac{2\\pi}{3}$. Utilise plutôt $\\cos(a + b)$ avec $a = \\frac{\\pi}{3}$ et $b = \\frac{\\pi}{4}$."
            ],
            "explanation": "$\\cos\\frac{\\pi}{3}\\cos\\frac{\\pi}{4} - \\sin\\frac{\\pi}{3}\\sin\\frac{\\pi}{4} = \\frac{1}{2} \\cdot \\frac{\\sqrt{2}}{2} - \\frac{\\sqrt{3}}{2} \\cdot \\frac{\\sqrt{2}}{2} = \\frac{\\sqrt{2} - \\sqrt{6}}{4}$, négatif car $\\frac{7\\pi}{12} > \\frac{\\pi}{2}$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "La nature du triangle ABC",
          "stepTheme": "La nature du triangle ABC",
          "stepBadge": "La nature du triangle ABC",
          "paragraphText": "• Soient $A$, $B$ et $C$ d'affixes respectives $-1 - i$, $2 - 2i$ et $2i$.\nOn calcule $\\frac{z_B - z_A}{z_C - z_A} = \\frac{3 - i}{1 + 3i} = -i$.\nLe quotient est imaginaire pur de module $1$ : le triangle $ABC$ est rectangle et isocèle en $A$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p06_q4",
            "type": "true_false",
            "prompt": "Les points $A$, $B$ et $C$ d'affixes $1$, $3 + i$ et $2i$ forment un triangle rectangle et isocèle en $A$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : $\\frac{z_B - z_A}{z_C - z_A} = \\frac{2 + i}{-1 + 2i} = -i$. Ce quotient est imaginaire pur et de module $1$ : le triangle est rectangle et isocèle en $A$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Le parallélogramme et le cercle",
          "stepTheme": "Le parallélogramme et le cercle",
          "stepBadge": "Le parallélogramme et le cercle",
          "paragraphText": "• Le point $D$ tel que $ABCD$ soit un parallélogramme vérifie $z_D - z_C = z_A - z_B$, donc $z_D = -3 + 3i$.\n• Le triangle $ABC$ étant rectangle en $A$, il est inscrit dans le cercle de diamètre $[BC]$.\nLe point $E$ d'affixe $2 + 2i$ vérifie $\\frac{z_C - z_E}{z_B - z_E} = -\\frac{1}{2}i \\in i\\mathbb{R}^*$ : le triangle $BCE$ est rectangle en $E$, donc $E$ est aussi sur ce cercle.\nSon centre est le milieu $I$ de $[BC]$, d'affixe $1$, et son rayon est $IC = |2i - 1| = \\sqrt{5}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p06_q5",
            "type": "mcq",
            "prompt": "Soient $B$ d'affixe $1 + 4i$ et $C$ d'affixe $3 - 2i$. Quels sont le centre et le rayon du cercle de diamètre $[BC]$ ?",
            "options": [
              "Centre d'affixe $2 + i$ et rayon $\\sqrt{10}$",
              "Centre d'affixe $2 + i$ et rayon $2\\sqrt{10}$",
              "Centre d'affixe $1 - 3i$ et rayon $\\sqrt{10}$",
              "Centre d'affixe $4 + 2i$ et rayon $\\sqrt{10}$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Le centre est bon. Mais $BC$ est le diamètre : que faut-il faire pour avoir le rayon ?",
              "Le centre est le milieu de $[BC]$ : on fait la demi-somme des affixes, pas la demi-différence.",
              "Pour le milieu, il reste à diviser la somme des affixes par $2$."
            ],
            "explanation": "Le centre est le milieu de $[BC]$ : $\\frac{(1 + 4i) + (3 - 2i)}{2} = 2 + i$. $BC = |2 - 6i| = \\sqrt{40} = 2\\sqrt{10}$, donc le rayon est $\\sqrt{10}$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "La somme de deux carrés",
          "stepTheme": "La somme de deux carrés",
          "stepBadge": "La somme de deux carrés",
          "paragraphText": "• Situation : si $A = x^2 + y^2$ avec $x, y$ entiers, alors $A^n$ est aussi la somme de deux carrés pour tout $n \\geq 1$.\nDémonstration : on pose $z = x + iy$, donc $A = |z|^2$. Par récurrence, $z^n = x_n + iy_n$ avec $x_n, y_n$ entiers.\nDonc $A^n = (|z|^2)^n = |z^n|^2 = x_n^2 + y_n^2$ : $A^n$ est bien la somme de deux carrés.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p06_q6",
            "type": "mcq",
            "prompt": "On a $|1 + 2i|^2 = 5$ et $(1 + 2i)^3 = -11 - 2i$. Quelle égalité peut-on en déduire ?",
            "options": [
              "$5^3 = 11^2 + 2^2$",
              "$5^2 = 11^2 + 2^2$",
              "$5^3 = 11^2 - 2^2$",
              "$5^3 = (11 + 2)^2$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$5^3 = (|1 + 2i|^2)^3 = |(1 + 2i)^3|^2 = (-11)^2 + (-2)^2 = 121 + 4 = 125$ : une puissance d'une somme de deux carrés est encore une somme de deux carrés."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier racines n-ièmes et géométrie",
          "stepTheme": "Retenir : relier racines n-ièmes et géométrie",
          "stepBadge": "Retenir : relier racines n-ièmes et géométrie",
          "paragraphText": "Les complexes servent aussi à étudier des figures.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l06_complexes_p06_relier",
            "type": "match",
            "prompt": "Racines n-ièmes, et points $A(-1 - i)$, $B(2 - 2i)$, $C(2i)$ : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Racines $n$-ièmes de $Re^{i\\theta}$",
                "right": "Module $\\sqrt[n]{R}$, arguments $\\frac{\\theta + 2k\\pi}{n}$"
              },
              {
                "left": "Racines cubiques de l'unité",
                "right": "$1$ et $-\\frac{1}{2} \\pm i\\frac{\\sqrt{3}}{2}$"
              },
              {
                "left": "$\\frac{z_B - z_A}{z_C - z_A} = -i$",
                "right": "$ABC$ rectangle isocèle en $A$"
              },
              {
                "left": "$D$ tel que $ABCD$ soit un parallélogramme",
                "right": "$z_D = -3 + 3i$"
              }
            ],
            "explanation": "Les racines $n$-ièmes de $Re^{i\\theta}$ ont pour module $\\sqrt[n]{R}$ et pour arguments $\\frac{\\theta + 2k\\pi}{n}$ ; pour $z^3 = 1$, on trouve $1$ et $-\\frac{1}{2} \\pm i\\frac{\\sqrt{3}}{2}$. Un quotient égal à $-i$ (module $1$, argument $-\\frac{\\pi}{2}$) donne un triangle rectangle isocèle en $A$. $z_D = z_A + z_C - z_B = -3 + 3i$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p06_q1",
          "type": "mcq",
          "prompt": "Quelles sont les racines quatrièmes de $Z = 8(1 + i\\sqrt{3})$ ?",
          "options": [
            "Module $2$ et arguments $\\frac{\\pi}{12} + \\frac{k\\pi}{2}$ ($k = 0, 1, 2, 3$)",
            "Module $4$ et arguments $\\frac{\\pi}{3} + \\frac{k\\pi}{2}$ ($k = 0, 1, 2, 3$)",
            "Module $2$ et arguments $\\frac{\\pi}{3} + k\\pi$ ($k = 0, 1$)",
            "Module $16$ et arguments $\\frac{\\pi}{12}$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$Z = 16e^{i\\frac{\\pi}{3}}$ : les racines quatrièmes ont pour module $\\sqrt[4]{16} = 2$ et pour arguments $\\frac{\\pi}{12} + \\frac{k\\pi}{2}$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p06_q2",
          "type": "fill_words",
          "prompt": "Soit $j = -\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}$, qui vérifie $1 + j + j^2 = 0$ et $j^3 = 1$. Le produit $(2 + j)(2 + j^2)$ est égal à ___.",
          "options": [
            "$3$",
            "$5$",
            "$4$",
            "$7$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$(2 + j)(2 + j^2) = 4 + 2(j + j^2) + j^3 = 4 + 2 \\times (-1) + 1 = 3$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p06_q3",
          "type": "fill_words",
          "prompt": "Sachant que $\\frac{7\\pi}{12} = \\frac{\\pi}{3} + \\frac{\\pi}{4}$, la valeur exacte de $\\cos\\frac{7\\pi}{12}$ est ___.",
          "options": ["$\\frac{\\sqrt{2} - \\sqrt{6}}{4}$","$\\frac{\\sqrt{6} - \\sqrt{2}}{4}$","$\\frac{\\sqrt{2} + \\sqrt{6}}{4}$","$-\\frac{1}{2}$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "$\\frac{7\\pi}{12}$ est plus grand que $\\frac{\\pi}{2}$ : quel doit être le signe de son cosinus ?",
            "Vérifie la formule : $\\cos(a + b) = \\cos a\\cos b - \\sin a\\sin b$, avec un signe $-$.",
            "C'est $\\cos\\frac{2\\pi}{3}$. Utilise plutôt $\\cos(a + b)$ avec $a = \\frac{\\pi}{3}$ et $b = \\frac{\\pi}{4}$."
          ],
          "explanation": "$\\cos\\frac{\\pi}{3}\\cos\\frac{\\pi}{4} - \\sin\\frac{\\pi}{3}\\sin\\frac{\\pi}{4} = \\frac{1}{2} \\cdot \\frac{\\sqrt{2}}{2} - \\frac{\\sqrt{3}}{2} \\cdot \\frac{\\sqrt{2}}{2} = \\frac{\\sqrt{2} - \\sqrt{6}}{4}$, négatif car $\\frac{7\\pi}{12} > \\frac{\\pi}{2}$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p06_q4",
          "type": "true_false",
          "prompt": "Les points $A$, $B$ et $C$ d'affixes $1$, $3 + i$ et $2i$ forment un triangle rectangle et isocèle en $A$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : $\\frac{z_B - z_A}{z_C - z_A} = \\frac{2 + i}{-1 + 2i} = -i$. Ce quotient est imaginaire pur et de module $1$ : le triangle est rectangle et isocèle en $A$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p06_q5",
          "type": "mcq",
          "prompt": "Soient $B$ d'affixe $1 + 4i$ et $C$ d'affixe $3 - 2i$. Quels sont le centre et le rayon du cercle de diamètre $[BC]$ ?",
          "options": [
            "Centre d'affixe $2 + i$ et rayon $\\sqrt{10}$",
            "Centre d'affixe $2 + i$ et rayon $2\\sqrt{10}$",
            "Centre d'affixe $1 - 3i$ et rayon $\\sqrt{10}$",
            "Centre d'affixe $4 + 2i$ et rayon $\\sqrt{10}$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Le centre est bon. Mais $BC$ est le diamètre : que faut-il faire pour avoir le rayon ?",
            "Le centre est le milieu de $[BC]$ : on fait la demi-somme des affixes, pas la demi-différence.",
            "Pour le milieu, il reste à diviser la somme des affixes par $2$."
          ],
          "explanation": "Le centre est le milieu de $[BC]$ : $\\frac{(1 + 4i) + (3 - 2i)}{2} = 2 + i$. $BC = |2 - 6i| = \\sqrt{40} = 2\\sqrt{10}$, donc le rayon est $\\sqrt{10}$."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p06_q6",
          "type": "mcq",
          "prompt": "On a $|1 + 2i|^2 = 5$ et $(1 + 2i)^3 = -11 - 2i$. Quelle égalité peut-on en déduire ?",
          "options": [
            "$5^3 = 11^2 + 2^2$",
            "$5^2 = 11^2 + 2^2$",
            "$5^3 = 11^2 - 2^2$",
            "$5^3 = (11 + 2)^2$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$5^3 = (|1 + 2i|^2)^3 = |(1 + 2i)^3|^2 = (-11)^2 + (-2)^2 = 121 + 4 = 125$ : une puissance d'une somme de deux carrés est encore une somme de deux carrés."
        },
        {
          "id": "terminale_c_maths_numerique_l06_complexes_p06_relier",
          "type": "match",
          "prompt": "Racines n-ièmes, et points $A(-1 - i)$, $B(2 - 2i)$, $C(2i)$ : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Racines $n$-ièmes de $Re^{i\\theta}$",
              "right": "Module $\\sqrt[n]{R}$, arguments $\\frac{\\theta + 2k\\pi}{n}$"
            },
            {
              "left": "Racines cubiques de l'unité",
              "right": "$1$ et $-\\frac{1}{2} \\pm i\\frac{\\sqrt{3}}{2}$"
            },
            {
              "left": "$\\frac{z_B - z_A}{z_C - z_A} = -i$",
              "right": "$ABC$ rectangle isocèle en $A$"
            },
            {
              "left": "$D$ tel que $ABCD$ soit un parallélogramme",
              "right": "$z_D = -3 + 3i$"
            }
          ],
          "explanation": "Les racines $n$-ièmes de $Re^{i\\theta}$ ont pour module $\\sqrt[n]{R}$ et pour arguments $\\frac{\\theta + 2k\\pi}{n}$ ; pour $z^3 = 1$, on trouve $1$ et $-\\frac{1}{2} \\pm i\\frac{\\sqrt{3}}{2}$. Un quotient égal à $-i$ (module $1$, argument $-\\frac{\\pi}{2}$) donne un triangle rectangle isocèle en $A$. $z_D = z_A + z_C - z_B = -3 + 3i$."
        }
      ]
    }
  ]
};
