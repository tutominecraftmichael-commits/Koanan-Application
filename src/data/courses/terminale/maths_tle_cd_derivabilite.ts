import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Leçon 03 : Dérivabilité et étude de fonctions » (format v2 : mini-leçons de 5 à 8 étapes).
// Source : https://lyc.ecole-ci.org/course/view.php?id=2846
export const MATHS_TLE_CD_L03_DERIVABILITE: CurriculumChapter = {
  "id": "terminale_c_maths_numerique_l03_derivabilite",
  "subjectId": "maths",
  "gradeLevel": "terminale_c",
  "alsoForGrades": [
    "terminale_d"
  ],
  "order": 3,
  "title": "Leçon 3 : Dérivabilité et étude de fonctions",
  "summary": "Dérivabilité à gauche et à droite, dérivée d'une fonction composée, dérivabilité de la bijection réciproque, dérivées successives, inégalités des accroissements finis et étude de fonctions.",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=2846",
  "points": [
    {
      "id": "terminale_c_maths_numerique_l03_derivabilite_p01",
      "order": 1,
      "title": "Dérivabilité à gauche et à droite",
      "summary": "Une fonction est dérivable en un point si les nombres dérivés à gauche et à droite existent et sont égaux.",
      "conceptExplanation": "Soit $f$ une fonction numérique définie sur un intervalle ouvert $K$ et $x_0$ un nombre réel de $K$.\n• $f$ est dérivable à gauche en $x_0$ si et seulement si $\\lim_{x \\to x_0^-} \\frac{f(x) - f(x_0)}{x - x_0}$ existe et est finie. Cette limite est le nombre dérivé de $f$ à gauche en $x_0$, noté $f_g'(x_0)$. La demi-droite passant par $M(x_0 ; f(x_0))$ et de coefficient directeur $f_g'(x_0)$ est appelée demi-tangente à gauche au point $M$.\n• $f$ est dérivable à droite en $x_0$ si et seulement si $\\lim_{x \\to x_0^+} \\frac{f(x) - f(x_0)}{x - x_0}$ existe et est finie. Cette limite est le nombre dérivé de $f$ à droite en $x_0$, noté $f_d'(x_0)$. La demi-droite de coefficient directeur $f_d'(x_0)$ est la demi-tangente à droite au point $M$.\nPropriété : $f$ est dérivable en $x_0$ si et seulement si $f$ est dérivable à gauche et à droite en $x_0$ et $f_d'(x_0) = f_g'(x_0)$.\nDemi-tangente verticale : si $\\frac{f(x) - f(x_0)}{x - x_0}$ admet une limite infinie à gauche ou à droite en $x_0$, alors la courbe admet une demi-tangente verticale au point $(x_0 ; f(x_0))$.\nDérivabilité sur un intervalle : $f$ est dérivable sur un intervalle ouvert $K$ si elle est dérivable en tout point de $K$ ; elle est dérivable sur $[a ; b]$ si elle est dérivable sur $]a ; b[$, dérivable à droite en $a$ et dérivable à gauche en $b$. Exemples : $x \\mapsto \\sqrt{x}$ est dérivable sur $]0 ; +\\infty[$ ; toute fonction polynôme est dérivable sur $\\mathbb{R}$.",
      "keyRule": "Dérivable en un point = dérivable à gauche ET à droite avec les mêmes nombres dérivés. Limite infinie = demi-tangente verticale.",
      "formulas": [
        {
          "name": "Nombre dérivé à gauche",
          "formula": "f_g'(x_0) = \\lim_{x \\to x_0^-} \\frac{f(x) - f(x_0)}{x - x_0}",
          "note": "La limite doit être finie."
        },
        {
          "name": "Dérivabilité en un point",
          "formula": "f \\text{ dérivable en } x_0 \\iff f_g'(x_0) = f_d'(x_0)",
          "note": "Les deux nombres dérivés latéraux doivent exister et être égaux."
        }
      ],
      "workedExample": {
        "title": "Une fonction non dérivable en 1",
        "statement": "Soit $f$ définie par $f(x) = \\frac{1}{x-2}$ pour $x \\in ]-\\infty ; 0[ \\cup ]0 ; 1]$ et $f(x) = \\frac{-1}{x}$ pour $x \\in [1 ; 2[ \\cup ]2 ; +\\infty[$. Étudie la dérivabilité de $f$ à gauche et à droite en $1$ et interprète graphiquement.",
        "methodSteps": [
          "On a $f(1) = -1$. À gauche : $\\lim_{x \\to 1^-} \\frac{f(x) - f(1)}{x - 1} = \\lim_{x \\to 1^-} \\frac{1}{x-2} = -1$ : $f$ est dérivable à gauche en $1$ et $f_g'(1) = -1$.",
          "À droite : $\\lim_{x \\to 1^+} \\frac{f(x) - f(1)}{x - 1} = \\lim_{x \\to 1^+} \\frac{1}{x} = 1$ : $f$ est dérivable à droite en $1$ et $f_d'(1) = 1$.",
          "Comme $f_g'(1) \\neq f_d'(1)$, $f$ n'est pas dérivable en $1$."
        ],
        "conclusion": "La courbe admet au point d'abscisse $1$ une demi-tangente à gauche de coefficient directeur $-1$ et une demi-tangente à droite de coefficient directeur $1$ : c'est un point anguleux."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Le nombre dérivé à gauche",
          "stepTheme": "Le nombre dérivé à gauche",
          "stepBadge": "Le nombre dérivé à gauche",
          "paragraphText": "• $f$ est dérivable à gauche en $x_0$ si $\\lim_{x \\to x_0^-} \\frac{f(x) - f(x_0)}{x - x_0}$ existe et est finie : c'est $f_g'(x_0)$.\nLa demi-droite passant par $M(x_0 ; f(x_0))$ et de coefficient directeur $f_g'(x_0)$ est la demi-tangente à gauche.\nOn ne regarde que ce qui se passe à gauche de $x_0$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p01_q1",
            "type": "mcq",
            "prompt": "Pour $f(x) = |x - 3|$, que vaut le nombre dérivé à gauche $f_g'(3)$ ?",
            "options": ["$-1$","$1$","$0$","Il n'existe pas"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "$1$, c'est le nombre dérivé à droite. À gauche de $3$, $x - 3$ est négatif : que devient alors $|x - 3|$ ?",
              "$f(3) = 0$, mais on cherche la limite du taux $\\frac{f(x) - f(3)}{x - 3}$ à gauche de $3$. Écris d'abord $|x - 3|$ sans les barres, pour $x < 3$.",
              "C'est $f'(3)$ qui n'existe pas. D'un seul côté, le taux d'accroissement a bien une limite : écris $|x - 3|$ sans les barres, pour $x < 3$."
            ],
            "explanation": "À gauche de $3$, $f(x) = 3 - x$ : le taux d'accroissement vaut $\\frac{(3 - x) - 0}{x - 3} = -1$. Sa limite quand $x$ tend vers $3^-$ est finie et vaut $-1$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "Le nombre dérivé à droite",
          "stepTheme": "Le nombre dérivé à droite",
          "stepBadge": "Le nombre dérivé à droite",
          "paragraphText": "• $f$ est dérivable à droite en $x_0$ si $\\lim_{x \\to x_0^+} \\frac{f(x) - f(x_0)}{x - x_0}$ existe et est finie : c'est $f_d'(x_0)$.\nLa demi-droite de coefficient directeur $f_d'(x_0)$ est la demi-tangente à droite.\nOn ne regarde que ce qui se passe à droite de $x_0$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p01_q2",
            "type": "mcq",
            "prompt": "Une fonction $f$ vérifie $f_g'(1) = -1$ et $f_d'(1) = 1$. Que peut-on dire de la dérivabilité de $f$ en $1$ ?",
            "options": [
              "$f$ est dérivable en $1$ et $f'(1) = 0$",
              "$f$ est dérivable en $1$ et $f'(1) = -1$",
              "$f$ n'est pas dérivable en $1$ car $f_g'(1) \\neq f_d'(1)$",
              "$f$ n'est pas continue en $1$"
            ],
            "correctAnswerIndex": 2,
            "wrongHints": [
              "On ne fait pas la moyenne des deux nombres. Quelle condition doivent remplir $f_g'(1)$ et $f_d'(1)$ pour que $f$ soit dérivable en $1$ ?",
              "$-1$ est seulement le nombre dérivé à gauche. Regarde aussi celui de droite : que faut-il pour que $f'(1)$ existe ?",
              null,
              "Un nombre dérivé fini de chaque côté montre au contraire que $f$ est continue en $1$. Compare plutôt $f_g'(1)$ et $f_d'(1)$."
            ],
            "explanation": "Pour être dérivable en $1$, il faut $f_g'(1) = f_d'(1)$. Ici $-1 \\neq 1$ : $f$ n'est pas dérivable en $1$ (point anguleux)."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "Une fonction dérivable en 0",
          "stepTheme": "Une fonction dérivable en 0",
          "stepBadge": "Une fonction dérivable en 0",
          "paragraphText": "• Soit $f(x) = x^2$ pour $x < 0$ et $f(x) = x^3$ pour $x \\geq 0$.\nÀ gauche : $\\lim_{x \\to 0^-} \\frac{x^2 - 0}{x - 0} = \\lim_{x \\to 0^-} x = 0$, donc $f_g'(0) = 0$.\nÀ droite : $\\lim_{x \\to 0^+} \\frac{x^3 - 0}{x - 0} = \\lim_{x \\to 0^+} x^2 = 0$, donc $f_d'(0) = 0$.\nComme $f_g'(0) = f_d'(0)$, $f$ est dérivable en $0$ et $f'(0) = 0$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p01_q3",
            "type": "fill_words",
            "prompt": "Pour $f(x) = x^2 + 3x$ si $x < 0$ et $f(x) = 3x - x^3$ si $x \\geq 0$, le nombre dérivé $f'(0)$ vaut ___.",
            "options": [
              "$3$",
              "$0$",
              "$2$",
              "$6$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "$x^2$ et $x^3$ ont bien un nombre dérivé nul en $0$. Mais n'oublie pas le terme $3x$, présent dans chaque morceau.",
              "$2$ est le coefficient de $2x$, la dérivée de $x^2$. Dérive aussi le terme $3x$, puis calcule au point demandé.",
              "On n'ajoute pas le nombre dérivé à gauche et celui à droite. Calcule chacun, puis compare-les."
            ],
            "explanation": "À gauche, le taux vaut $\\frac{x^2 + 3x}{x} = x + 3$, qui tend vers $3$ ; à droite, il vaut $\\frac{3x - x^3}{x} = 3 - x^2$, qui tend aussi vers $3$. Donc $f'(0) = 3$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "La demi-tangente verticale",
          "stepTheme": "La demi-tangente verticale",
          "stepBadge": "La demi-tangente verticale",
          "paragraphText": "• Si le taux d'accroissement admet une limite infinie à gauche ou à droite en $x_0$, la courbe admet une demi-tangente verticale au point $(x_0 ; f(x_0))$.\nExemple : $f(x) = \\sqrt{x} - x$ sur $\\mathbb{R}^+$ : $\\lim_{x \\to 0^+} \\frac{f(x) - f(0)}{x - 0} = \\lim_{x \\to 0^+} (\\frac{1}{\\sqrt{x}} - 1) = +\\infty$.\nDonc $f$ n'est pas dérivable à droite en $0$ et sa courbe admet une demi-tangente verticale au point d'abscisse $0$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p01_q4",
            "type": "mcq",
            "prompt": "Pour $f(x) = 3x - 2\\sqrt{x}$, que vaut $\\lim_{x \\to 0^+} \\frac{f(x) - f(0)}{x - 0}$ et qu'en déduit-on graphiquement ?",
            "options": [
              "$0$ : demi-tangente horizontale",
              "$3$ : demi-tangente de coefficient directeur $3$",
              "$-\\infty$ : demi-tangente verticale",
              "$+\\infty$ : demi-tangente verticale"
            ],
            "correctAnswerIndex": 2,
            "wrongHints": [
              "Le taux vaut $\\frac{3x - 2\\sqrt{x}}{x} = 3 - \\frac{2}{\\sqrt{x}}$. Que devient $\\frac{2}{\\sqrt{x}}$ quand $x$ se rapproche de $0$ ?",
              "$3$ vient du terme $3x$. Dans le taux, il reste aussi $-\\frac{2\\sqrt{x}}{x}$ : simplifie-le, puis regarde ce qu'il devient près de $0$.",
              null,
              "Oui, la demi-tangente est verticale. Regarde le signe : quand $x > 0$ est très petit, $3 - \\frac{2}{\\sqrt{x}}$ est-il positif ou négatif ?"
            ],
            "explanation": "Le taux vaut $3 - \\frac{2}{\\sqrt{x}}$ et tend vers $-\\infty$ : $f$ n'est pas dérivable à droite en $0$ et la courbe admet une demi-tangente verticale au point d'abscisse $0$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "Dérivabilité sur un intervalle",
          "stepTheme": "Dérivabilité sur un intervalle",
          "stepBadge": "Dérivabilité sur un intervalle",
          "paragraphText": "• $f$ est dérivable sur un intervalle ouvert $K$ si elle est dérivable en tout point de $K$.\n$f$ est dérivable sur $[a ; b]$ si elle est dérivable sur $]a ; b[$, dérivable à droite en $a$ et dérivable à gauche en $b$.\nExemples à connaître : $x \\mapsto \\sqrt{x}$ est dérivable sur $]0 ; +\\infty[$ (mais pas en $0$) ; toute fonction polynôme est dérivable sur $\\mathbb{R}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p01_q5",
            "type": "fill_words",
            "prompt": "La fonction $x \\mapsto \\sqrt{x - 2}$ est dérivable sur ___.",
            "options": [
              "$]2 ; +\\infty[$",
              "$[2 ; +\\infty[$",
              "$\\mathbb{R}$",
              "$]0 ; +\\infty[$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "C'est l'ensemble de définition. Et en $2$ ? Le taux vaut $\\frac{\\sqrt{x - 2}}{x - 2} = \\frac{1}{\\sqrt{x - 2}}$ : que devient-il quand $x$ se rapproche de $2$ ?",
              "$\\sqrt{x - 2}$ existe-t-elle pour $x = 0$ ? Cherche d'abord l'ensemble de définition, puis vérifie ce qui se passe à sa borne.",
              "Ce serait vrai pour $\\sqrt{x}$. Ici, c'est $x - 2$ qui est sous la racine : pour quels $x$ est-il strictement positif ?"
            ],
            "explanation": "Il faut $x - 2 > 0$. En $2$, le taux $\\frac{\\sqrt{x - 2}}{x - 2} = \\frac{1}{\\sqrt{x - 2}}$ tend vers $+\\infty$ : pas de nombre dérivé."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Une fonction dérivable en -1",
          "stepTheme": "Une fonction dérivable en -1",
          "stepBadge": "Une fonction dérivable en -1",
          "paragraphText": "• Soit $f$ continue sur $\\mathbb{R}$, définie par $f(x) = 1 - x^2$ pour $x < -1$ et $f(x) = \\frac{2x+2}{x+2}$ pour $x \\geq -1$.\nÀ gauche : $\\lim_{x \\to -1^-} \\frac{f(x) - f(-1)}{x + 1} = \\lim_{x \\to -1^-} (1 - x) = 2$, donc $f_g'(-1) = 2$.\nÀ droite : $\\lim_{x \\to -1^+} \\frac{f(x) - f(-1)}{x + 1} = \\lim_{x \\to -1^+} \\frac{2}{x+2} = 2$, donc $f_d'(-1) = 2$.\nComme $f_g'(-1) = f_d'(-1)$, $f$ est dérivable en $-1$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p01_q6",
            "type": "true_false",
            "prompt": "Si une fonction $f$ vérifie $f_g'(4) = -3$ et $f_d'(4) = -3$, alors $f$ est dérivable en $4$ et $f'(4) = -3$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : les nombres dérivés à gauche et à droite en $4$ existent et sont égaux."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la dérivabilité à gauche et à droite",
          "stepTheme": "Retenir : relier la dérivabilité à gauche et à droite",
          "stepBadge": "Retenir : relier la dérivabilité à gauche et à droite",
          "paragraphText": "Une fonction est dérivable en un point si les deux côtés sont d'accord.\nAvant de continuer, vérifie que tu sais relier chaque situation à sa conclusion, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p01_relier",
            "type": "match",
            "prompt": "Dérivabilité à gauche et à droite en $x_0$ : relie chaque situation à sa conclusion.",
            "pairs": [
              {
                "left": "$f_g'(x_0) = f_d'(x_0)$",
                "right": "$f$ dérivable en $x_0$"
              },
              {
                "left": "Taux de limite infinie",
                "right": "Demi-tangente verticale"
              },
              {
                "left": "$f_g'(x_0) \\neq f_d'(x_0)$",
                "right": "Non dérivable : point anguleux"
              },
              {
                "left": "$x^2$ si $x < 0$, $x^3$ si $x \\geq 0$, en $0$",
                "right": "Dérivable, nombre dérivé $0$"
              }
            ],
            "explanation": "$f$ est dérivable en $x_0$ si elle l'est à gauche et à droite avec le même nombre dérivé ; sinon la courbe a un point anguleux. Une limite infinie du taux donne une demi-tangente verticale. Pour $x^2$ puis $x^3$, les deux nombres dérivés en $0$ valent $0$ : $f$ est dérivable en $0$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p01_q1",
          "type": "mcq",
          "prompt": "Pour $f(x) = |x - 3|$, que vaut le nombre dérivé à gauche $f_g'(3)$ ?",
          "options": ["$-1$","$1$","$0$","Il n'existe pas"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "$1$, c'est le nombre dérivé à droite. À gauche de $3$, $x - 3$ est négatif : que devient alors $|x - 3|$ ?",
            "$f(3) = 0$, mais on cherche la limite du taux $\\frac{f(x) - f(3)}{x - 3}$ à gauche de $3$. Écris d'abord $|x - 3|$ sans les barres, pour $x < 3$.",
            "C'est $f'(3)$ qui n'existe pas. D'un seul côté, le taux d'accroissement a bien une limite : écris $|x - 3|$ sans les barres, pour $x < 3$."
          ],
          "explanation": "À gauche de $3$, $f(x) = 3 - x$ : le taux d'accroissement vaut $\\frac{(3 - x) - 0}{x - 3} = -1$. Sa limite quand $x$ tend vers $3^-$ est finie et vaut $-1$."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p01_q2",
          "type": "mcq",
          "prompt": "Une fonction $f$ vérifie $f_g'(1) = -1$ et $f_d'(1) = 1$. Que peut-on dire de la dérivabilité de $f$ en $1$ ?",
          "options": [
            "$f$ est dérivable en $1$ et $f'(1) = 0$",
            "$f$ est dérivable en $1$ et $f'(1) = -1$",
            "$f$ n'est pas dérivable en $1$ car $f_g'(1) \\neq f_d'(1)$",
            "$f$ n'est pas continue en $1$"
          ],
          "correctAnswerIndex": 2,
          "wrongHints": [
            "On ne fait pas la moyenne des deux nombres. Quelle condition doivent remplir $f_g'(1)$ et $f_d'(1)$ pour que $f$ soit dérivable en $1$ ?",
            "$-1$ est seulement le nombre dérivé à gauche. Regarde aussi celui de droite : que faut-il pour que $f'(1)$ existe ?",
            null,
            "Un nombre dérivé fini de chaque côté montre au contraire que $f$ est continue en $1$. Compare plutôt $f_g'(1)$ et $f_d'(1)$."
          ],
          "explanation": "Pour être dérivable en $1$, il faut $f_g'(1) = f_d'(1)$. Ici $-1 \\neq 1$ : $f$ n'est pas dérivable en $1$ (point anguleux)."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p01_q3",
          "type": "fill_words",
          "prompt": "Pour $f(x) = x^2 + 3x$ si $x < 0$ et $f(x) = 3x - x^3$ si $x \\geq 0$, le nombre dérivé $f'(0)$ vaut ___.",
          "options": [
            "$3$",
            "$0$",
            "$2$",
            "$6$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "$x^2$ et $x^3$ ont bien un nombre dérivé nul en $0$. Mais n'oublie pas le terme $3x$, présent dans chaque morceau.",
            "$2$ est le coefficient de $2x$, la dérivée de $x^2$. Dérive aussi le terme $3x$, puis calcule au point demandé.",
            "On n'ajoute pas le nombre dérivé à gauche et celui à droite. Calcule chacun, puis compare-les."
          ],
          "explanation": "À gauche, le taux vaut $\\frac{x^2 + 3x}{x} = x + 3$, qui tend vers $3$ ; à droite, il vaut $\\frac{3x - x^3}{x} = 3 - x^2$, qui tend aussi vers $3$. Donc $f'(0) = 3$."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p01_q4",
          "type": "mcq",
          "prompt": "Pour $f(x) = 3x - 2\\sqrt{x}$, que vaut $\\lim_{x \\to 0^+} \\frac{f(x) - f(0)}{x - 0}$ et qu'en déduit-on graphiquement ?",
          "options": [
            "$0$ : demi-tangente horizontale",
            "$3$ : demi-tangente de coefficient directeur $3$",
            "$-\\infty$ : demi-tangente verticale",
            "$+\\infty$ : demi-tangente verticale"
          ],
          "correctAnswerIndex": 2,
          "wrongHints": [
            "Le taux vaut $\\frac{3x - 2\\sqrt{x}}{x} = 3 - \\frac{2}{\\sqrt{x}}$. Que devient $\\frac{2}{\\sqrt{x}}$ quand $x$ se rapproche de $0$ ?",
            "$3$ vient du terme $3x$. Dans le taux, il reste aussi $-\\frac{2\\sqrt{x}}{x}$ : simplifie-le, puis regarde ce qu'il devient près de $0$.",
            null,
            "Oui, la demi-tangente est verticale. Regarde le signe : quand $x > 0$ est très petit, $3 - \\frac{2}{\\sqrt{x}}$ est-il positif ou négatif ?"
          ],
          "explanation": "Le taux vaut $3 - \\frac{2}{\\sqrt{x}}$ et tend vers $-\\infty$ : $f$ n'est pas dérivable à droite en $0$ et la courbe admet une demi-tangente verticale au point d'abscisse $0$."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p01_q5",
          "type": "fill_words",
          "prompt": "La fonction $x \\mapsto \\sqrt{x - 2}$ est dérivable sur ___.",
          "options": [
            "$]2 ; +\\infty[$",
            "$[2 ; +\\infty[$",
            "$\\mathbb{R}$",
            "$]0 ; +\\infty[$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "C'est l'ensemble de définition. Et en $2$ ? Le taux vaut $\\frac{\\sqrt{x - 2}}{x - 2} = \\frac{1}{\\sqrt{x - 2}}$ : que devient-il quand $x$ se rapproche de $2$ ?",
            "$\\sqrt{x - 2}$ existe-t-elle pour $x = 0$ ? Cherche d'abord l'ensemble de définition, puis vérifie ce qui se passe à sa borne.",
            "Ce serait vrai pour $\\sqrt{x}$. Ici, c'est $x - 2$ qui est sous la racine : pour quels $x$ est-il strictement positif ?"
          ],
          "explanation": "Il faut $x - 2 > 0$. En $2$, le taux $\\frac{\\sqrt{x - 2}}{x - 2} = \\frac{1}{\\sqrt{x - 2}}$ tend vers $+\\infty$ : pas de nombre dérivé."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p01_q6",
          "type": "true_false",
          "prompt": "Si une fonction $f$ vérifie $f_g'(4) = -3$ et $f_d'(4) = -3$, alors $f$ est dérivable en $4$ et $f'(4) = -3$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : les nombres dérivés à gauche et à droite en $4$ existent et sont égaux."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p01_relier",
          "type": "match",
          "prompt": "Dérivabilité à gauche et à droite en $x_0$ : relie chaque situation à sa conclusion.",
          "pairs": [
            {
              "left": "$f_g'(x_0) = f_d'(x_0)$",
              "right": "$f$ dérivable en $x_0$"
            },
            {
              "left": "Taux de limite infinie",
              "right": "Demi-tangente verticale"
            },
            {
              "left": "$f_g'(x_0) \\neq f_d'(x_0)$",
              "right": "Non dérivable : point anguleux"
            },
            {
              "left": "$x^2$ si $x < 0$, $x^3$ si $x \\geq 0$, en $0$",
              "right": "Dérivable, nombre dérivé $0$"
            }
          ],
          "explanation": "$f$ est dérivable en $x_0$ si elle l'est à gauche et à droite avec le même nombre dérivé ; sinon la courbe a un point anguleux. Une limite infinie du taux donne une demi-tangente verticale. Pour $x^2$ puis $x^3$, les deux nombres dérivés en $0$ valent $0$ : $f$ est dérivable en $0$."
        }
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l03_derivabilite_p02",
      "order": 2,
      "title": "Dérivée d'une fonction composée",
      "summary": "La dérivée d'une composée est le produit des dérivées : on dérive l'extérieure en l'intérieure, puis on multiplie par la dérivée de l'intérieure.",
      "conceptExplanation": "Soit $K$ un intervalle ouvert, $f$ et $g$ deux fonctions telles que $f \\circ g$ est définie sur $K$, et $x_0 \\in K$.\nSi $g$ est dérivable en $x_0$ et $f$ dérivable en $g(x_0)$, alors $f \\circ g$ est dérivable en $x_0$ et $(f \\circ g)'(x_0) = g'(x_0) \\times f'(g(x_0))$.\nConséquences (pour $u$ dérivable sur un intervalle $K$) :\n• $(u^n)' = n u' u^{n-1}$ (avec $n \\in \\mathbb{Q}^*$) ;\n• $(\\sqrt{u})' = \\frac{u'}{2\\sqrt{u}}$ (avec $u > 0$ sur $K$) ;\n• $(\\cos u)' = -u' \\sin u$ ;\n• $(\\sin u)' = u' \\cos u$ ;\n• $(\\tan u)' = u' \\times (1 + \\tan^2 u)$ ou $\\frac{u'}{\\cos^2 u}$ (avec $\\cos u \\neq 0$ sur $K$).",
      "keyRule": "Dérivée d'une composée : on multiplie la dérivée de l'extérieure (évaluée en l'intérieure) par la dérivée de l'intérieure.",
      "formulas": [
        {
          "name": "Dérivée d'une composée",
          "formula": "(f \\circ g)'(x_0) = g'(x_0) \\times f'(g(x_0))",
          "note": "g dérivable en x0 et f dérivable en g(x0)."
        },
        {
          "name": "Dérivées usuelles composées",
          "formula": "(u^n)' = n u' u^{n-1},\\ (\\sqrt{u})' = \\frac{u'}{2\\sqrt{u}},\\ (\\cos u)' = -u' \\sin u,\\ (\\sin u)' = u' \\cos u",
          "note": "u est une fonction dérivable ; pour racine u, il faut u > 0."
        }
      ],
      "workedExample": {
        "title": "Calculer $(f \\circ g)'(3)$",
        "statement": "Soient $f(x) = \\frac{3-x}{x-2}$ et $g(x) = x - \\frac{1}{x} + 2$. Démontre que $f \\circ g$ est dérivable en $3$ et calcule $(f \\circ g)'(3)$.",
        "methodSteps": [
          "$g$ est dérivable en $3$ et $g(3) = 3 - \\frac{1}{3} + 2 = \\frac{14}{3} \\neq 2$, donc $f$ est dérivable en $g(3)$ : $f \\circ g$ est dérivable en $3$.",
          "Pour $x \\neq 0$, $g'(x) = 1 + \\frac{1}{x^2}$ donc $g'(3) = \\frac{10}{9}$.",
          "Pour $x \\neq 2$, $f'(x) = \\frac{-1}{(x-2)^2}$ donc $f'(\\frac{14}{3}) = \\frac{-9}{64}$.",
          "Donc $(f \\circ g)'(3) = g'(3) \\times f'(g(3)) = \\frac{10}{9} \\times \\frac{-9}{64} = \\frac{-5}{32}$."
        ],
        "conclusion": "$(f \\circ g)'(3) = -\\frac{5}{32}$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La formule de dérivation",
          "stepTheme": "La formule de dérivation",
          "stepBadge": "La formule de dérivation",
          "paragraphText": "• Si $g$ est dérivable en $x_0$ et $f$ dérivable en $g(x_0)$, alors $(f \\circ g)'(x_0) = g'(x_0) \\times f'(g(x_0))$.\nOn dérive l'extérieure $f$ en la valeur $g(x_0)$, puis on multiplie par la dérivée de l'intérieure $g$ en $x_0$.\nL'ordre compte : on n'oublie jamais le facteur $g'(x_0)$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p02_q1",
            "type": "mcq",
            "prompt": "Soit $g(x) = x^2 + 1$ et $f(u) = \\sqrt{u}$. Que vaut $(f \\circ g)'(2)$ ?",
            "options": ["$\\frac{2}{\\sqrt{5}}$","$\\frac{1}{2\\sqrt{5}}$","$\\sqrt{2}$","$4$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Tu as calculé $f'(g(2))$. Il manque un facteur : pour dériver $f \\circ g$, on multiplie aussi par $g'(2)$.",
              "Utilise $(f \\circ g)'(2) = g'(2) \\times f'(g(2))$. Commence par calculer $g(2)$ et $g'(2)$.",
              "$4$, c'est $g'(2)$ seulement. Il faut encore multiplier par $f'(g(2))$, avec $f'(u) = \\frac{1}{2\\sqrt{u}}$."
            ],
            "explanation": "$(f \\circ g)'(2) = g'(2) \\times f'(g(2))$ avec $g'(2) = 4$, $g(2) = 5$ et $f'(5) = \\frac{1}{2\\sqrt{5}}$ : $4 \\times \\frac{1}{2\\sqrt{5}} = \\frac{2}{\\sqrt{5}}$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Les puissances et la racine",
          "stepTheme": "Les puissances et la racine",
          "stepBadge": "Les puissances et la racine",
          "paragraphText": "• $(u^n)' = n u' u^{n-1}$ et $(\\sqrt{u})' = \\frac{u'}{2\\sqrt{u}}$ (avec $u > 0$).\nExemple : pour $f(x) = (x^2 - 3x + 1)^5$, on a $f'(x) = 5(2x - 3)(x^2 - 3x + 1)^4$.\nExemple : pour $f(x) = \\sqrt{x^2 + 3x + 5}$, on a $f'(x) = \\frac{2x+3}{2\\sqrt{x^2+3x+5}}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p02_q2",
            "type": "true_false",
            "prompt": "La dérivée de $f(x) = (x^2 + 4x)^3$ est $f'(x) = 3(x^2 + 4x)^2$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : il manque la dérivée de l'intérieur, $2x + 4$ ; $f'(x) = 3(2x + 4)(x^2 + 4x)^2$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Les fonctions trigonométriques composées",
          "stepTheme": "Les fonctions trigonométriques composées",
          "stepBadge": "Les fonctions trigonométriques composées",
          "paragraphText": "• $(\\cos u)' = -u' \\sin u$ et $(\\sin u)' = u' \\cos u$ ; $(\\tan u)' = u'(1 + \\tan^2 u)$.\nExemple : pour $f(x) = \\cos(x^2)$, on a $f'(x) = -2x \\sin(x^2)$.\nExemple : pour $f(x) = \\sin(\\sin x)$, on a $f'(x) = \\cos x \\times \\cos(\\sin x)$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p02_q3",
            "type": "fill_words",
            "prompt": "La dérivée de $f(x) = \\sin(3x^2)$ est $f'(x)$ = ___.",
            "options": ["$6x \\cos(3x^2)$","$\\cos(3x^2)$","$-6x \\cos(3x^2)$","$6x \\sin(3x^2)$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Tu as bien dérivé le sinus. Il manque la dérivée de l'intérieur : $(\\sin u)' = u' \\cos u$, avec $u = 3x^2$.",
              "$u'$ est bien calculé, mais revois le signe : laquelle apporte un signe moins, la dérivée de $\\sin$ ou celle de $\\cos$ ?",
              "Le facteur $6x$ est juste. Mais quelle est la dérivée de $\\sin$ : est-ce encore $\\sin$ ?"
            ],
            "explanation": "$(\\sin u)' = u' \\cos u$ avec $u = 3x^2$ et $u' = 6x$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "La fonction $(4x-1)\\sqrt{4x-1}$",
          "stepTheme": "La fonction $(4x-1)\\sqrt{4x-1}$",
          "stepBadge": "La fonction $(4x-1)\\sqrt{4x-1}$",
          "paragraphText": "• Soit $f(x) = (4x-1)\\sqrt{4x-1}$ sur $[\\frac{1}{4} ; +\\infty[$.\n$f$ est dérivable en $\\frac{1}{4}$ et $f'(\\frac{1}{4}) = 0$.\nPour $x > \\frac{1}{4}$, $f'(x) = 6\\sqrt{4x-1}$ : on peut le voir en écrivant $f(x) = (4x-1)^{\\frac{3}{2}}$, donc $f'(x) = \\frac{3}{2} \\times 4 \\times (4x-1)^{\\frac{1}{2}} = 6\\sqrt{4x-1}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p02_q4",
            "type": "mcq",
            "prompt": "Pour $f(x) = (2x+5)\\sqrt{2x+5}$ et $x > -\\frac{5}{2}$, que vaut $f'(x)$ ?",
            "options": ["$2\\sqrt{2x+5}$","$3\\sqrt{2x+5}$","$\\frac{3}{2}\\sqrt{2x+5}$","$6\\sqrt{2x+5}$"],
            "correctAnswerIndex": 1,
            "wrongHints": [
              "$2$ est la dérivée de $2x + 5$. Écris $f(x) = (2x+5)^{\\frac{3}{2}}$ : quand on dérive, l'exposant $\\frac{3}{2}$ compte aussi.",
              null,
              "L'exposant $\\frac{3}{2}$ est bien descendu devant. Il manque la dérivée de l'intérieur, $2x + 5$.",
              "Refais le calcul du coefficient : c'est l'exposant $\\frac{3}{2}$ multiplié par la dérivée de $2x + 5$."
            ],
            "explanation": "$f(x) = (2x+5)^{\\frac{3}{2}}$ donc $f'(x) = \\frac{3}{2} \\times 2 \\times (2x+5)^{\\frac{1}{2}} = 3\\sqrt{2x+5}$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "La fonction $\\frac{x}{\\sqrt{x^2+1}}$",
          "stepTheme": "La fonction $\\frac{x}{\\sqrt{x^2+1}}$",
          "stepBadge": "La fonction $\\frac{x}{\\sqrt{x^2+1}}$",
          "paragraphText": "• Pour $f(x) = \\frac{x}{\\sqrt{x^2+1}}$, on dérive un quotient dont le dénominateur est une composée.\nOn obtient $f'(x) = \\frac{1}{(x^2+1)\\sqrt{x^2+1}}$.\nLe numérateur se simplifie : $(x^2+1) - x^2 = 1$, d'où ce résultat simple.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p02_q5",
            "type": "mcq",
            "prompt": "Que vaut la dérivée de $f(x) = \\frac{x}{\\sqrt{x^2+4}}$ ?",
            "options": [
              "$\\frac{1}{\\sqrt{x^2+4}}$",
              "$\\frac{4}{(x^2+4)\\sqrt{x^2+4}}$",
              "$\\frac{1}{(x^2+4)\\sqrt{x^2+4}}$",
              "$\\frac{1}{x^2+4}$"
            ],
            "correctAnswerIndex": 1,
            "wrongHints": [
              "Tu as dérivé seulement le haut. C'est un quotient : utilise $\\left(\\frac{u}{v}\\right)' = \\frac{u' \\times v - u \\times v'}{v^2}$, avec $v = \\sqrt{x^2+4}$.",
              null,
              "Le dénominateur est juste. Refais le numérateur $u' \\times v - u \\times v'$ avec $u = x$ et $v = \\sqrt{x^2+4}$, puis réduis au même dénominateur.",
              "$v^2$ vaut bien $x^2 + 4$. Mais le numérateur $u' \\times v - u \\times v'$ contient encore une racine : calcule-le avec $u = x$ et $v = \\sqrt{x^2+4}$."
            ],
            "explanation": "En dérivant le quotient et en réduisant au même dénominateur, le numérateur devient $(x^2+4) - x^2 = 4$ : $f'(x) = \\frac{4}{(x^2+4)\\sqrt{x^2+4}}$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Ne pas oublier le facteur intérieur",
          "stepTheme": "Ne pas oublier le facteur intérieur",
          "stepBadge": "Ne pas oublier le facteur intérieur",
          "paragraphText": "• Piège classique : dériver l'extérieure sans multiplier par la dérivée de l'intérieure.\nPour $f(x) = \\sin(\\sin x)$, la bonne dérivée est $f'(x) = \\cos x \\times \\cos(\\sin x)$ : le facteur $\\cos x$ est la dérivée de l'intérieure $\\sin x$.\nPour $f(x) = \\sqrt{x^2+3x+5}$, le facteur $2x+3$ au numérateur est la dérivée de l'intérieure.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p02_q6",
            "type": "fill_words",
            "prompt": "La dérivée de $f(x) = \\sin(\\cos x)$ est $f'(x)$ = ___.",
            "options": [
              "$-\\sin x \\times \\cos(\\cos x)$",
              "$\\cos(\\cos x)$",
              "$\\sin x \\times \\cos(\\cos x)$",
              "$-\\sin x$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Il manque un facteur. Dans $(\\sin u)' = u' \\cos u$, on a ici $u = \\cos x$ : que vaut $u'$ ?",
              "Le facteur $\\cos(\\cos x)$ est juste. Revois $u'$ : quelle est la dérivée de $\\cos x$ ? Attention au signe.",
              "C'est la dérivée de l'intérieur. Il manque la dérivée du sinus de l'extérieur, calculée en $\\cos x$."
            ],
            "explanation": "$(\\sin u)' = u' \\cos u$ avec $u = \\cos x$ et $u' = -\\sin x$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les dérivées composées",
          "stepTheme": "Retenir : relier les dérivées composées",
          "stepBadge": "Retenir : relier les dérivées composées",
          "paragraphText": "On dérive l'extérieur, puis on multiplie par la dérivée de l'intérieur.\nAvant de continuer, vérifie que tu sais relier chaque fonction à sa dérivée, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p02_relier",
            "type": "match",
            "prompt": "Dérivée d'une fonction composée : relie chaque fonction à sa dérivée.",
            "pairs": [
              {
                "left": "$(\\sqrt{u})'$",
                "right": "$\\frac{u'}{2\\sqrt{u}}$"
              },
              {
                "left": "$(u^n)'$",
                "right": "$nu'u^{n-1}$"
              },
              {
                "left": "$(\\cos(x^2))'$",
                "right": "$-2x\\sin(x^2)$"
              },
              {
                "left": "$(\\sin(\\sin x))'$",
                "right": "$\\cos x \\times \\cos(\\sin x)$"
              }
            ],
            "explanation": "$(f \\circ g)' = g' \\times f' \\circ g$ : on n'oublie jamais le facteur intérieur. $(\\sqrt{u})' = \\frac{u'}{2\\sqrt{u}}$ et $(u^n)' = nu'u^{n-1}$. $(\\cos(x^2))' = -2x\\sin(x^2)$ et $(\\sin(\\sin x))' = \\cos x \\times \\cos(\\sin x)$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p02_q1",
          "type": "mcq",
          "prompt": "Soit $g(x) = x^2 + 1$ et $f(u) = \\sqrt{u}$. Que vaut $(f \\circ g)'(2)$ ?",
          "options": ["$\\frac{2}{\\sqrt{5}}$","$\\frac{1}{2\\sqrt{5}}$","$\\sqrt{2}$","$4$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Tu as calculé $f'(g(2))$. Il manque un facteur : pour dériver $f \\circ g$, on multiplie aussi par $g'(2)$.",
            "Utilise $(f \\circ g)'(2) = g'(2) \\times f'(g(2))$. Commence par calculer $g(2)$ et $g'(2)$.",
            "$4$, c'est $g'(2)$ seulement. Il faut encore multiplier par $f'(g(2))$, avec $f'(u) = \\frac{1}{2\\sqrt{u}}$."
          ],
          "explanation": "$(f \\circ g)'(2) = g'(2) \\times f'(g(2))$ avec $g'(2) = 4$, $g(2) = 5$ et $f'(5) = \\frac{1}{2\\sqrt{5}}$ : $4 \\times \\frac{1}{2\\sqrt{5}} = \\frac{2}{\\sqrt{5}}$."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p02_q2",
          "type": "true_false",
          "prompt": "La dérivée de $f(x) = (x^2 + 4x)^3$ est $f'(x) = 3(x^2 + 4x)^2$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Faux : il manque la dérivée de l'intérieur, $2x + 4$ ; $f'(x) = 3(2x + 4)(x^2 + 4x)^2$."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p02_q3",
          "type": "fill_words",
          "prompt": "La dérivée de $f(x) = \\sin(3x^2)$ est $f'(x)$ = ___.",
          "options": ["$6x \\cos(3x^2)$","$\\cos(3x^2)$","$-6x \\cos(3x^2)$","$6x \\sin(3x^2)$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Tu as bien dérivé le sinus. Il manque la dérivée de l'intérieur : $(\\sin u)' = u' \\cos u$, avec $u = 3x^2$.",
            "$u'$ est bien calculé, mais revois le signe : laquelle apporte un signe moins, la dérivée de $\\sin$ ou celle de $\\cos$ ?",
            "Le facteur $6x$ est juste. Mais quelle est la dérivée de $\\sin$ : est-ce encore $\\sin$ ?"
          ],
          "explanation": "$(\\sin u)' = u' \\cos u$ avec $u = 3x^2$ et $u' = 6x$."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p02_q4",
          "type": "mcq",
          "prompt": "Pour $f(x) = (2x+5)\\sqrt{2x+5}$ et $x > -\\frac{5}{2}$, que vaut $f'(x)$ ?",
          "options": ["$2\\sqrt{2x+5}$","$3\\sqrt{2x+5}$","$\\frac{3}{2}\\sqrt{2x+5}$","$6\\sqrt{2x+5}$"],
          "correctAnswerIndex": 1,
          "wrongHints": [
            "$2$ est la dérivée de $2x + 5$. Écris $f(x) = (2x+5)^{\\frac{3}{2}}$ : quand on dérive, l'exposant $\\frac{3}{2}$ compte aussi.",
            null,
            "L'exposant $\\frac{3}{2}$ est bien descendu devant. Il manque la dérivée de l'intérieur, $2x + 5$.",
            "Refais le calcul du coefficient : c'est l'exposant $\\frac{3}{2}$ multiplié par la dérivée de $2x + 5$."
          ],
          "explanation": "$f(x) = (2x+5)^{\\frac{3}{2}}$ donc $f'(x) = \\frac{3}{2} \\times 2 \\times (2x+5)^{\\frac{1}{2}} = 3\\sqrt{2x+5}$."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p02_q5",
          "type": "mcq",
          "prompt": "Que vaut la dérivée de $f(x) = \\frac{x}{\\sqrt{x^2+4}}$ ?",
          "options": [
            "$\\frac{1}{\\sqrt{x^2+4}}$",
            "$\\frac{4}{(x^2+4)\\sqrt{x^2+4}}$",
            "$\\frac{1}{(x^2+4)\\sqrt{x^2+4}}$",
            "$\\frac{1}{x^2+4}$"
          ],
          "correctAnswerIndex": 1,
          "wrongHints": [
            "Tu as dérivé seulement le haut. C'est un quotient : utilise $\\left(\\frac{u}{v}\\right)' = \\frac{u' \\times v - u \\times v'}{v^2}$, avec $v = \\sqrt{x^2+4}$.",
            null,
            "Le dénominateur est juste. Refais le numérateur $u' \\times v - u \\times v'$ avec $u = x$ et $v = \\sqrt{x^2+4}$, puis réduis au même dénominateur.",
            "$v^2$ vaut bien $x^2 + 4$. Mais le numérateur $u' \\times v - u \\times v'$ contient encore une racine : calcule-le avec $u = x$ et $v = \\sqrt{x^2+4}$."
          ],
          "explanation": "En dérivant le quotient et en réduisant au même dénominateur, le numérateur devient $(x^2+4) - x^2 = 4$ : $f'(x) = \\frac{4}{(x^2+4)\\sqrt{x^2+4}}$."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p02_q6",
          "type": "fill_words",
          "prompt": "La dérivée de $f(x) = \\sin(\\cos x)$ est $f'(x)$ = ___.",
          "options": [
            "$-\\sin x \\times \\cos(\\cos x)$",
            "$\\cos(\\cos x)$",
            "$\\sin x \\times \\cos(\\cos x)$",
            "$-\\sin x$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Il manque un facteur. Dans $(\\sin u)' = u' \\cos u$, on a ici $u = \\cos x$ : que vaut $u'$ ?",
            "Le facteur $\\cos(\\cos x)$ est juste. Revois $u'$ : quelle est la dérivée de $\\cos x$ ? Attention au signe.",
            "C'est la dérivée de l'intérieur. Il manque la dérivée du sinus de l'extérieur, calculée en $\\cos x$."
          ],
          "explanation": "$(\\sin u)' = u' \\cos u$ avec $u = \\cos x$ et $u' = -\\sin x$."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p02_relier",
          "type": "match",
          "prompt": "Dérivée d'une fonction composée : relie chaque fonction à sa dérivée.",
          "pairs": [
            {
              "left": "$(\\sqrt{u})'$",
              "right": "$\\frac{u'}{2\\sqrt{u}}$"
            },
            {
              "left": "$(u^n)'$",
              "right": "$nu'u^{n-1}$"
            },
            {
              "left": "$(\\cos(x^2))'$",
              "right": "$-2x\\sin(x^2)$"
            },
            {
              "left": "$(\\sin(\\sin x))'$",
              "right": "$\\cos x \\times \\cos(\\sin x)$"
            }
          ],
          "explanation": "$(f \\circ g)' = g' \\times f' \\circ g$ : on n'oublie jamais le facteur intérieur. $(\\sqrt{u})' = \\frac{u'}{2\\sqrt{u}}$ et $(u^n)' = nu'u^{n-1}$. $(\\cos(x^2))' = -2x\\sin(x^2)$ et $(\\sin(\\sin x))' = \\cos x \\times \\cos(\\sin x)$."
        }
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l03_derivabilite_p03",
      "order": 3,
      "title": "Dérivabilité de la bijection réciproque et dérivées successives",
      "summary": "La dérivée de la réciproque est l'inverse de la dérivée ; on peut dériver plusieurs fois de suite.",
      "conceptExplanation": "Soit $K$ un intervalle, $f$ une fonction dérivable et strictement monotone sur $K$, $x_0 \\in K$ et $y_0 = f(x_0)$.\nSi $f'(x_0) \\neq 0$, alors la bijection réciproque $f^{-1}$ de $f$ est dérivable en $y_0$ et $(f^{-1})'(y_0) = \\frac{1}{f'(f^{-1}(y_0))} = \\frac{1}{f'(x_0)}$.\nPoint méthode : pour calculer le nombre dérivé de $f^{-1}$ en $y_0$, on détermine $x_0$ tel que $f(x_0) = y_0$ ; on calcule $f'(x_0)$ et on vérifie que $f'(x_0) \\neq 0$ ; on conclut que $f^{-1}$ est dérivable en $y_0$ ; on calcule enfin $(f^{-1})'(y_0) = \\frac{1}{f'(x_0)}$.\nDérivées successives : si $f$ est dérivable sur $K$, sa dérivée $f'$ est la dérivée première de $f$ ; si $f'$ est dérivable sur $K$, sa dérivée $f''$ est la dérivée seconde ; de proche en proche, la dérivée d'ordre $n$ se note $f^{(n)}$.",
      "keyRule": "Dérivée de la réciproque : on inverse la dérivée. Pour la calculer, on cherche d'abord l'antécédent.",
      "formulas": [
        {
          "name": "Dérivée de la bijection réciproque",
          "formula": "(f^{-1})'(y_0) = \\frac{1}{f'(x_0)} \\quad \\text{avec } y_0 = f(x_0),\\ f'(x_0) \\neq 0",
          "note": "f doit être dérivable et strictement monotone."
        }
      ],
      "workedExample": {
        "title": "La dérivée de la réciproque de $x^2 - x$",
        "statement": "Soit $f(x) = x^2 - x$. On admet que $f$ réalise une bijection de $]-\\infty ; \\frac{1}{2}]$ sur $[-\\frac{1}{4} ; +\\infty[$. Soit $g$ la restriction de $f$ à $]-\\infty ; \\frac{1}{2}]$. Démontre que $g^{-1}$ est dérivable en $2$ et calcule $(g^{-1})'(2)$.",
        "methodSteps": [
          "On résout $g(x) = 2$ pour $x \\in ]-\\infty ; \\frac{1}{2}]$ : on trouve $x = -1$, donc $g(-1) = 2$.",
          "$g'(x) = 2x - 1$, donc $g'(-1) = -3 \\neq 0$ : $g^{-1}$ est dérivable en $2$.",
          "On conclut : $(g^{-1})'(2) = \\frac{1}{g'(-1)} = \\frac{1}{-3} = -\\frac{1}{3}$."
        ],
        "conclusion": "$(g^{-1})'(2) = -\\frac{1}{3}$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La formule de la réciproque",
          "stepTheme": "La formule de la réciproque",
          "stepBadge": "La formule de la réciproque",
          "paragraphText": "• Si $f$ est dérivable et strictement monotone sur $K$, $x_0 \\in K$, $y_0 = f(x_0)$ et $f'(x_0) \\neq 0$, alors $f^{-1}$ est dérivable en $y_0$ et $(f^{-1})'(y_0) = \\frac{1}{f'(x_0)}$.\nLa dérivée de la réciproque est l'inverse de la dérivée de la fonction : c'est la symétrie par rapport à $y = x$ qui inverse les pentes.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p03_q1",
            "type": "fill_words",
            "prompt": "Si $f(x_0) = y_0$ et $f'(x_0) = 4$, alors $(f^{-1})'(y_0)$ vaut ___.",
            "options": ["$\\frac{1}{4}$","$4$","$-4$","$0$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "$4$, c'est $f'(x_0)$, la dérivée de $f$. Quelle formule relie $(f^{-1})'(y_0)$ à $f'(x_0)$ ?",
              "Tu as pris l'opposé de $f'(x_0)$. La réciproque ne change pas le signe : quelle formule relie $(f^{-1})'(y_0)$ à $f'(x_0)$ ?",
              "Une fraction dont le haut vaut $1$ n'est jamais nulle. Quelle formule relie $(f^{-1})'(y_0)$ à $f'(x_0)$ ?"
            ],
            "explanation": "$(f^{-1})'(y_0) = \\frac{1}{f'(x_0)} = \\frac{1}{4}$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "methode",
          "stepTitle": "La méthode en quatre étapes",
          "stepTheme": "La méthode en quatre étapes",
          "stepBadge": "La méthode en quatre étapes",
          "paragraphText": "• Pour calculer $(f^{-1})'(y_0)$ : on détermine $x_0$ tel que $f(x_0) = y_0$ ; on calcule $f'(x_0)$ et on vérifie qu'il est non nul ; on conclut que $f^{-1}$ est dérivable en $y_0$ ; on calcule $(f^{-1})'(y_0) = \\frac{1}{f'(x_0)}$.\nExemple : pour $g(x) = x^2 - x$, $g(-1) = 2$ et $g'(-1) = -3$, donc $(g^{-1})'(2) = \\frac{1}{-3} = -\\frac{1}{3}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p03_q2",
            "type": "mcq",
            "prompt": "Pour $g(x) = x^2 - 4x$ sur $]-\\infty ; 2]$, on a $g(-1) = 5$ et $g'(-1) = -6$. Que vaut $(g^{-1})'(5)$ ?",
            "options": [
              "$-6$",
              "$-\\frac{1}{6}$",
              "$\\frac{1}{6}$",
              "$6$"
            ],
            "correctAnswerIndex": 1,
            "wrongHints": [
              "$-6$, c'est $g'(-1)$, la dérivée de $g$. Que faut-il faire de ce nombre pour obtenir la dérivée de $g^{-1}$ ?",
              null,
              "Tu as bien pris l'inverse. Regarde le signe de $g'(-1) = -6$ : l'inverse d'un nombre négatif est-il positif ?",
              "Tu as pris l'opposé de $g'(-1) = -6$. La formule de la réciproque n'utilise pas l'opposé, mais une autre opération : laquelle ?"
            ],
            "explanation": "$(g^{-1})'(5) = \\frac{1}{g'(-1)} = \\frac{1}{-6} = -\\frac{1}{6}$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "La dérivée de Arctan",
          "stepTheme": "La dérivée de Arctan",
          "stepBadge": "La dérivée de Arctan",
          "paragraphText": "• Soit $f(x) = \\tan x$ sur $]-\\frac{\\pi}{2} ; \\frac{\\pi}{2}[$ et $\\varphi$ sa bijection réciproque (la fonction Arctan).\nComme $f'(x) = 1 + \\tan^2 x = 1 + f(x)^2$, on a $\\varphi'(x) = \\frac{1}{1 + x^2}$ pour tout $x \\in \\mathbb{R}$.\nDe plus, pour $x > 0$, $\\varphi(x) + \\varphi(\\frac{1}{x}) = \\frac{\\pi}{2}$ et pour $x < 0$, $\\varphi(x) + \\varphi(\\frac{1}{x}) = -\\frac{\\pi}{2}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p03_q3",
            "type": "mcq",
            "prompt": "Soit $\\varphi$ la réciproque de $\\tan$ sur $]-\\frac{\\pi}{2} ; \\frac{\\pi}{2}[$. Que vaut $\\varphi'(2)$ ?",
            "options": ["$\\frac{1}{5}$","$5$","$\\frac{1}{3}$","$-\\frac{1}{3}$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "$5 = 1 + 2^2$ : c'est la dérivée de $\\tan$ au bon endroit. Que faut-il faire de ce nombre pour la réciproque ?",
              "Attention au carré : la dérivée de $\\tan$ est $1 + \\tan^2$, et ici $\\tan(\\varphi(2)) = 2$.",
              "$\\varphi'(x) = \\frac{1}{1 + \\tan^2(\\varphi(x))}$ : un carré plus $1$ ne peut pas être négatif. Que vaut $\\tan(\\varphi(2))$ ?"
            ],
            "explanation": "$\\varphi'(x) = \\frac{1}{1 + \\tan^2(\\varphi(x))} = \\frac{1}{1 + x^2}$, donc $\\varphi'(2) = \\frac{1}{1 + 4} = \\frac{1}{5}$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "definition",
          "stepTitle": "Les dérivées successives",
          "stepTheme": "Les dérivées successives",
          "stepBadge": "Les dérivées successives",
          "paragraphText": "• Si $f$ est dérivable, sa dérivée $f'$ est la dérivée première. Si $f'$ est dérivable, sa dérivée $f''$ est la dérivée seconde. De proche en proche, la dérivée d'ordre $n$ se note $f^{(n)}$.\nExemple : pour $f(x) = x^3 - 2x^2 + 3$ : $f'(x) = 3x^2 - 4x$, $f''(x) = 6x - 4$, $f^{(3)}(x) = 6$, $f^{(4)}(x) = 0$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p03_q4",
            "type": "fill_words",
            "prompt": "Pour $f(x) = 2x^3 - 5x^2 + x$, la dérivée seconde $f''(x)$ vaut ___.",
            "options": [
              "$12x - 10$",
              "$6x^2 - 10x + 1$",
              "$12$",
              "$0$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "C'est la dérivée première, $f'(x)$. Pour avoir $f''(x)$, dérive encore une fois.",
              "Une dérivation de trop : $12$, c'est la dérivée troisième. Arrête-toi à la deuxième.",
              "Trop de dérivations. Dérive $2x^3 - 5x^2 + x$ une première fois, puis une seconde fois, et arrête-toi là."
            ],
            "explanation": "$f'(x) = 6x^2 - 10x + 1$, puis $f''(x) = 12x - 10$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Les dérivées successives du cosinus",
          "stepTheme": "Les dérivées successives du cosinus",
          "stepBadge": "Les dérivées successives du cosinus",
          "paragraphText": "• Pour tout entier naturel $n$ et tout $x \\in \\mathbb{R}$ : $\\cos^{(n)}(x) = \\cos(x + n\\frac{\\pi}{2})$.\nOn le démontre par récurrence : $\\cos^{(0)}(x) = \\cos x$ ; si $\\cos^{(k)}(x) = \\cos(x + k\\frac{\\pi}{2})$, alors $\\cos^{(k+1)}(x) = -\\sin(x + k\\frac{\\pi}{2}) = \\cos(x + k\\frac{\\pi}{2} + \\frac{\\pi}{2}) = \\cos(x + (k+1)\\frac{\\pi}{2})$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p03_q5",
            "type": "true_false",
            "prompt": "La dérivée seconde de $x \\mapsto \\cos x$ est $x \\mapsto -\\cos x$.",
            "options": ["Vrai","Faux"],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : $(\\cos x)' = -\\sin x$, puis $(-\\sin x)' = -\\cos x$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "La condition $f'(x_0) \\neq 0$",
          "stepTheme": "La condition $f'(x_0) \\neq 0$",
          "stepBadge": "La condition $f'(x_0) \\neq 0$",
          "paragraphText": "• La formule $(f^{-1})'(y_0) = \\frac{1}{f'(x_0)}$ exige $f'(x_0) \\neq 0$ : on ne divise pas par zéro.\nSi $f'(x_0) = 0$, la réciproque n'est pas dérivable en $y_0$ (sa courbe a une tangente verticale).\nExemple : pour $f(x) = \\sqrt{\\frac{1-x}{1+x}}$, on a $f(0) = 1$ et $f'(0) = -1 \\neq 0$, donc $f^{-1}$ est dérivable en $1$ et $(f^{-1})'(1) = \\frac{1}{-1} = -1$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p03_q6",
            "type": "mcq",
            "prompt": "Une bijection dérivable $f$ vérifie $f(2) = 5$ et $f'(2) = 4$. Que vaut $(f^{-1})'(5)$ ?",
            "options": ["$4$","$\\frac{1}{4}$","$\\frac{1}{5}$","$f^{-1}$ n'est pas dérivable en $5$"],
            "correctAnswerIndex": 1,
            "wrongHints": [
              "$4$, c'est $f'(2)$, la dérivée de $f$. Que faut-il faire de ce nombre pour obtenir la dérivée de $f^{-1}$ ?",
              null,
              "L'idée de l'inverse est bonne, mais $5$ est une valeur de $f$, pas de $f'$. Que vaut $f'$ au point qui a pour image $5$ ?",
              "$f^{-1}$ n'est pas dérivable quand $f'$ s'annule au point correspondant. Ici, quel point a pour image $5$, et $f'$ y est-elle nulle ?"
            ],
            "explanation": "$f'(2) \\neq 0$, donc $(f^{-1})'(5) = \\frac{1}{f'(2)} = \\frac{1}{4}$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier réciproque et dérivées successives",
          "stepTheme": "Retenir : relier réciproque et dérivées successives",
          "stepBadge": "Retenir : relier réciproque et dérivées successives",
          "paragraphText": "La dérivée de la réciproque s'obtient en inversant une dérivée.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p03_relier",
            "type": "match",
            "prompt": "Bijection réciproque et dérivées successives : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$(f^{-1})'(y_0)$",
                "right": "$\\frac{1}{f'(x_0)}$ avec $y_0 = f(x_0)$"
              },
              {
                "left": "Dérivée de Arctan",
                "right": "$x \\mapsto \\frac{1}{1 + x^2}$"
              },
              {
                "left": "$\\cos^{(n)}(x)$",
                "right": "$\\cos\\left(x + n\\frac{\\pi}{2}\\right)$"
              },
              {
                "left": "$f'(x_0) = 0$",
                "right": "$f^{-1}$ non dérivable en $y_0$"
              }
            ],
            "explanation": "$(f^{-1})'(y_0) = \\frac{1}{f'(x_0)}$ : on cherche d'abord l'antécédent $x_0$ de $y_0$, et il faut $f'(x_0) \\neq 0$. Pour $\\tan$, on obtient $\\text{Arctan}'(x) = \\frac{1}{1 + x^2}$. Chaque dérivation du cosinus ajoute $\\frac{\\pi}{2}$ : $\\cos^{(n)}(x) = \\cos\\left(x + n\\frac{\\pi}{2}\\right)$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p03_q1",
          "type": "fill_words",
          "prompt": "Si $f(x_0) = y_0$ et $f'(x_0) = 4$, alors $(f^{-1})'(y_0)$ vaut ___.",
          "options": ["$\\frac{1}{4}$","$4$","$-4$","$0$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "$4$, c'est $f'(x_0)$, la dérivée de $f$. Quelle formule relie $(f^{-1})'(y_0)$ à $f'(x_0)$ ?",
            "Tu as pris l'opposé de $f'(x_0)$. La réciproque ne change pas le signe : quelle formule relie $(f^{-1})'(y_0)$ à $f'(x_0)$ ?",
            "Une fraction dont le haut vaut $1$ n'est jamais nulle. Quelle formule relie $(f^{-1})'(y_0)$ à $f'(x_0)$ ?"
          ],
          "explanation": "$(f^{-1})'(y_0) = \\frac{1}{f'(x_0)} = \\frac{1}{4}$."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p03_q2",
          "type": "mcq",
          "prompt": "Pour $g(x) = x^2 - 4x$ sur $]-\\infty ; 2]$, on a $g(-1) = 5$ et $g'(-1) = -6$. Que vaut $(g^{-1})'(5)$ ?",
          "options": [
            "$-6$",
            "$-\\frac{1}{6}$",
            "$\\frac{1}{6}$",
            "$6$"
          ],
          "correctAnswerIndex": 1,
          "wrongHints": [
            "$-6$, c'est $g'(-1)$, la dérivée de $g$. Que faut-il faire de ce nombre pour obtenir la dérivée de $g^{-1}$ ?",
            null,
            "Tu as bien pris l'inverse. Regarde le signe de $g'(-1) = -6$ : l'inverse d'un nombre négatif est-il positif ?",
            "Tu as pris l'opposé de $g'(-1) = -6$. La formule de la réciproque n'utilise pas l'opposé, mais une autre opération : laquelle ?"
          ],
          "explanation": "$(g^{-1})'(5) = \\frac{1}{g'(-1)} = \\frac{1}{-6} = -\\frac{1}{6}$."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p03_q3",
          "type": "mcq",
          "prompt": "Soit $\\varphi$ la réciproque de $\\tan$ sur $]-\\frac{\\pi}{2} ; \\frac{\\pi}{2}[$. Que vaut $\\varphi'(2)$ ?",
          "options": ["$\\frac{1}{5}$","$5$","$\\frac{1}{3}$","$-\\frac{1}{3}$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "$5 = 1 + 2^2$ : c'est la dérivée de $\\tan$ au bon endroit. Que faut-il faire de ce nombre pour la réciproque ?",
            "Attention au carré : la dérivée de $\\tan$ est $1 + \\tan^2$, et ici $\\tan(\\varphi(2)) = 2$.",
            "$\\varphi'(x) = \\frac{1}{1 + \\tan^2(\\varphi(x))}$ : un carré plus $1$ ne peut pas être négatif. Que vaut $\\tan(\\varphi(2))$ ?"
          ],
          "explanation": "$\\varphi'(x) = \\frac{1}{1 + \\tan^2(\\varphi(x))} = \\frac{1}{1 + x^2}$, donc $\\varphi'(2) = \\frac{1}{1 + 4} = \\frac{1}{5}$."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p03_q4",
          "type": "fill_words",
          "prompt": "Pour $f(x) = 2x^3 - 5x^2 + x$, la dérivée seconde $f''(x)$ vaut ___.",
          "options": [
            "$12x - 10$",
            "$6x^2 - 10x + 1$",
            "$12$",
            "$0$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "C'est la dérivée première, $f'(x)$. Pour avoir $f''(x)$, dérive encore une fois.",
            "Une dérivation de trop : $12$, c'est la dérivée troisième. Arrête-toi à la deuxième.",
            "Trop de dérivations. Dérive $2x^3 - 5x^2 + x$ une première fois, puis une seconde fois, et arrête-toi là."
          ],
          "explanation": "$f'(x) = 6x^2 - 10x + 1$, puis $f''(x) = 12x - 10$."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p03_q5",
          "type": "true_false",
          "prompt": "La dérivée seconde de $x \\mapsto \\cos x$ est $x \\mapsto -\\cos x$.",
          "options": ["Vrai","Faux"],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : $(\\cos x)' = -\\sin x$, puis $(-\\sin x)' = -\\cos x$."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p03_q6",
          "type": "mcq",
          "prompt": "Une bijection dérivable $f$ vérifie $f(2) = 5$ et $f'(2) = 4$. Que vaut $(f^{-1})'(5)$ ?",
          "options": ["$4$","$\\frac{1}{4}$","$\\frac{1}{5}$","$f^{-1}$ n'est pas dérivable en $5$"],
          "correctAnswerIndex": 1,
          "wrongHints": [
            "$4$, c'est $f'(2)$, la dérivée de $f$. Que faut-il faire de ce nombre pour obtenir la dérivée de $f^{-1}$ ?",
            null,
            "L'idée de l'inverse est bonne, mais $5$ est une valeur de $f$, pas de $f'$. Que vaut $f'$ au point qui a pour image $5$ ?",
            "$f^{-1}$ n'est pas dérivable quand $f'$ s'annule au point correspondant. Ici, quel point a pour image $5$, et $f'$ y est-elle nulle ?"
          ],
          "explanation": "$f'(2) \\neq 0$, donc $(f^{-1})'(5) = \\frac{1}{f'(2)} = \\frac{1}{4}$."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p03_relier",
          "type": "match",
          "prompt": "Bijection réciproque et dérivées successives : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$(f^{-1})'(y_0)$",
              "right": "$\\frac{1}{f'(x_0)}$ avec $y_0 = f(x_0)$"
            },
            {
              "left": "Dérivée de Arctan",
              "right": "$x \\mapsto \\frac{1}{1 + x^2}$"
            },
            {
              "left": "$\\cos^{(n)}(x)$",
              "right": "$\\cos\\left(x + n\\frac{\\pi}{2}\\right)$"
            },
            {
              "left": "$f'(x_0) = 0$",
              "right": "$f^{-1}$ non dérivable en $y_0$"
            }
          ],
          "explanation": "$(f^{-1})'(y_0) = \\frac{1}{f'(x_0)}$ : on cherche d'abord l'antécédent $x_0$ de $y_0$, et il faut $f'(x_0) \\neq 0$. Pour $\\tan$, on obtient $\\text{Arctan}'(x) = \\frac{1}{1 + x^2}$. Chaque dérivation du cosinus ajoute $\\frac{\\pi}{2}$ : $\\cos^{(n)}(x) = \\cos\\left(x + n\\frac{\\pi}{2}\\right)$."
        }
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l03_derivabilite_p04",
      "order": 4,
      "title": "Inégalités des accroissements finis",
      "summary": "Quand la dérivée est encadrée, l'accroissement de la fonction est encadré de la même façon.",
      "conceptExplanation": "Propriété 1 : soit $a$ et $b$ deux nombres réels tels que $a < b$ et $f$ une fonction dérivable sur $[a ; b]$.\nS'il existe deux nombres réels $m$ et $M$ tels que, pour tout $x \\in [a ; b]$, $m \\leq f'(x) \\leq M$, alors $m(b-a) \\leq f(b) - f(a) \\leq M(b-a)$.\nPropriété 2 : soit $f$ une fonction dérivable sur un intervalle $I$. S'il existe un nombre réel $M$ tel que, pour tout $x \\in I$, $|f'(x)| \\leq M$, alors pour tous nombres réels $a$ et $b$ de $I$, on a $|f(b) - f(a)| \\leq M|b-a|$.\nL'idée : la dérivée est la vitesse ; si la vitesse est bornée, le déplacement est borné par la vitesse maximale multipliée par le temps.",
      "keyRule": "Dérivée encadrée entre m et M : l'accroissement est encadré entre m(b−a) et M(b−a).",
      "formulas": [
        {
          "name": "Inégalité des accroissements finis",
          "formula": "m \\leq f'(x) \\leq M \\text{ sur } [a ; b] \\Rightarrow m(b-a) \\leq f(b) - f(a) \\leq M(b-a)",
          "note": "f doit être dérivable sur [a ; b]."
        },
        {
          "name": "Inégalité des accroissements finis (valeur absolue)",
          "formula": "|f'(x)| \\leq M \\text{ sur } I \\Rightarrow |f(b) - f(a)| \\leq M|b-a|",
          "note": "Pour tous a et b de I."
        }
      ],
      "workedExample": {
        "title": "Encadrer $\\sqrt{19} - \\sqrt{17}$",
        "statement": "Justifie que $\\frac{1}{\\sqrt{19}} \\leq \\sqrt{19} - \\sqrt{17} \\leq \\frac{1}{\\sqrt{17}}$.",
        "methodSteps": [
          "On pose $f(x) = \\sqrt{x}$, dérivable sur $[17 ; 19]$, avec $f'(x) = \\frac{1}{2\\sqrt{x}}$.",
          "Pour $x \\in [17 ; 19]$, $\\sqrt{17} \\leq \\sqrt{x} \\leq \\sqrt{19}$, donc $\\frac{1}{2\\sqrt{19}} \\leq f'(x) \\leq \\frac{1}{2\\sqrt{17}}$.",
          "Par l'inégalité des accroissements finis : $\\frac{1}{2\\sqrt{19}} \\times 2 \\leq f(19) - f(17) \\leq \\frac{1}{2\\sqrt{17}} \\times 2$.",
          "Donc $\\frac{1}{\\sqrt{19}} \\leq \\sqrt{19} - \\sqrt{17} \\leq \\frac{1}{\\sqrt{17}}$."
        ],
        "conclusion": "L'encadrement est démontré grâce à l'inégalité des accroissements finis."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La première inégalité",
          "stepTheme": "La première inégalité",
          "stepBadge": "La première inégalité",
          "paragraphText": "• Si $m \\leq f'(x) \\leq M$ sur $[a ; b]$, alors $m(b-a) \\leq f(b) - f(a) \\leq M(b-a)$.\nOn multiplie l'encadrement de la dérivée par la longueur de l'intervalle $b - a$ (positive).\nC'est l'inégalité des accroissements finis : elle encadre l'accroissement de $f$ par les bornes de sa dérivée.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p04_q1",
            "type": "fill_words",
            "prompt": "Sur $[a ; b]$, on a $2 \\leq f'(x) \\leq 5$ et $b - a = 3$. On en déduit ___.",
            "options": ["$6 \\leq f(b) - f(a) \\leq 15$","$2 \\leq f(b) - f(a) \\leq 5$","$3 \\leq f(b) - f(a) \\leq 8$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "C'est l'encadrement de $f'(x)$. Pour $f(b) - f(a)$, il faut aussi tenir compte de la longueur $b - a = 3$.",
              "Dans l'inégalité des accroissements finis, la longueur $b - a = 3$ ne s'ajoute pas. Quelle opération fait-on avec elle ?"
            ],
            "explanation": "$2(b - a) \\leq f(b) - f(a) \\leq 5(b - a)$ avec $b - a = 3$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "Encadrer $\\sqrt{19} - \\sqrt{17}$",
          "stepTheme": "Encadrer $\\sqrt{19} - \\sqrt{17}$",
          "stepBadge": "Encadrer $\\sqrt{19} - \\sqrt{17}$",
          "paragraphText": "• Pour $f(x) = \\sqrt{x}$ sur $[17 ; 19]$, on a $f'(x) = \\frac{1}{2\\sqrt{x}}$ et $\\frac{1}{2\\sqrt{19}} \\leq f'(x) \\leq \\frac{1}{2\\sqrt{17}}$.\nL'inégalité des accroissements finis donne $\\frac{1}{2\\sqrt{19}} \\times 2 \\leq \\sqrt{19} - \\sqrt{17} \\leq \\frac{1}{2\\sqrt{17}} \\times 2$.\nDonc $\\frac{1}{\\sqrt{19}} \\leq \\sqrt{19} - \\sqrt{17} \\leq \\frac{1}{\\sqrt{17}}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p04_q2",
            "type": "mcq",
            "prompt": "En appliquant l'inégalité des accroissements finis à $f(x) = \\sqrt{x}$ sur $[29 ; 33]$, quel encadrement de $\\sqrt{33} - \\sqrt{29}$ obtient-on ?",
            "options": [
              "$\\frac{2}{\\sqrt{33}} \\leq \\sqrt{33} - \\sqrt{29} \\leq \\frac{2}{\\sqrt{29}}$",
              "$\\frac{2}{\\sqrt{29}} \\leq \\sqrt{33} - \\sqrt{29} \\leq \\frac{2}{\\sqrt{33}}$",
              "$\\frac{1}{\\sqrt{33}} \\leq \\sqrt{33} - \\sqrt{29} \\leq \\frac{1}{\\sqrt{29}}$",
              "$1 \\leq \\sqrt{33} - \\sqrt{29} \\leq 2$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Ce sont les bons nombres, mais dans quel ordre ? Compare $\\sqrt{29}$ et $\\sqrt{33}$, puis leurs inverses.",
              "L'ordre est bon. Vérifie la longueur de l'intervalle $[29 ; 33]$ : par quel nombre faut-il multiplier $\\frac{1}{2\\sqrt{33}}$ et $\\frac{1}{2\\sqrt{29}}$ ?",
              "$\\sqrt{29}$ et $\\sqrt{33}$ sont tous les deux entre $5$ et $6$ : leur différence est plus petite que $1$. Encadre $f'(x) = \\frac{1}{2\\sqrt{x}}$ sur $[29 ; 33]$."
            ],
            "explanation": "Sur $[29 ; 33]$, $\\frac{1}{2\\sqrt{33}} \\leq f'(x) \\leq \\frac{1}{2\\sqrt{29}}$. On multiplie par la longueur $33 - 29 = 4$ : $\\frac{2}{\\sqrt{33}} \\leq \\sqrt{33} - \\sqrt{29} \\leq \\frac{2}{\\sqrt{29}}$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "La seconde inégalité",
          "stepTheme": "La seconde inégalité",
          "stepBadge": "La seconde inégalité",
          "paragraphText": "• Si $|f'(x)| \\leq M$ sur un intervalle $I$, alors $|f(b) - f(a)| \\leq M|b-a|$ pour tous $a$ et $b$ de $I$.\nC'est la version « valeur absolue » : elle borne l'écart entre deux images par $M$ fois l'écart entre les antécédents.\nOn l'utilise pour montrer qu'une fonction est lipschitzienne ou pour majorer une différence.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p04_q3",
            "type": "fill_words",
            "prompt": "Si $|f'(x)| \\leq 2$ sur $\\mathbb{R}$, alors $|f(5) - f(2)|$ est inférieur ou égal à ___.",
            "options": ["$6$","$2$","$10$","$3$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "$2$ majore la dérivée. Il faut encore tenir compte de la distance entre $2$ et $5$.",
              "As-tu multiplié par $5$ ? C'est l'écart entre les deux points, $2$ et $5$, qui compte.",
              "$3$, c'est l'écart entre $2$ et $5$. Que faut-il en faire avec la majoration de $|f'(x)|$ ?"
            ],
            "explanation": "$|f(5) - f(2)| \\leq 2 \\times |5 - 2| = 6$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Le cosinus est 1-lipschitzien",
          "stepTheme": "Le cosinus est 1-lipschitzien",
          "stepBadge": "Le cosinus est 1-lipschitzien",
          "paragraphText": "• Pour $f(t) = \\cos t$, on a $f'(t) = -\\sin t$ et $|f'(t)| \\leq 1$ pour tout $t$.\nPar l'inégalité des accroissements finis, pour tous $x$ et $y$ : $|\\cos x - \\cos y| \\leq 1 \\times |x - y|$.\nDonc $|\\cos x - \\cos y| \\leq |x - y|$ : le cosinus ne varie jamais plus vite que la variable.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p04_q4",
            "type": "mcq",
            "prompt": "En appliquant l'inégalité des accroissements finis à $f(t) = \\sin(3t)$, quelle majoration obtient-on pour $|\\sin(3x) - \\sin(3y)|$ ?",
            "options": [
              "$|\\sin(3x) - \\sin(3y)| \\leq |x - y|$",
              "$|\\sin(3x) - \\sin(3y)| \\leq 3|x - y|$",
              "$|\\sin(3x) - \\sin(3y)| \\leq 3|x + y|$",
              "$|\\sin(3x) - \\sin(3y)| \\leq 1$"
            ],
            "correctAnswerIndex": 1,
            "wrongHints": [
              "Ce serait vrai pour $\\sin t$. Quelle est la dérivée de $\\sin(3t)$, et quel nombre majore sa valeur absolue ?",
              null,
              "Le coefficient est juste. L'inégalité utilise la distance entre $x$ et $y$ : s'écrit-elle avec une somme ou avec une différence ?",
              "Avec $x = \\frac{\\pi}{6}$ et $y = -\\frac{\\pi}{6}$, cet écart vaut $2$ : il dépasse $1$. Il faut majorer la dérivée de $\\sin(3t)$, puis utiliser la distance entre $x$ et $y$."
            ],
            "explanation": "$f'(t) = 3\\cos(3t)$, donc $|f'(t)| \\leq 3$ pour tout $t$. On en déduit $|\\sin(3x) - \\sin(3y)| \\leq 3|x - y|$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "methode",
          "stepTitle": "Encadrer une valeur avec l'IAF",
          "stepTheme": "Encadrer une valeur avec l'IAF",
          "stepBadge": "Encadrer une valeur avec l'IAF",
          "paragraphText": "• Exercice du cours : $k$ est dérivable sur $[a ; b]$ et $|k'(x)| < 0{,}2$ pour tout $x \\in [a ; b]$.\nPar l'inégalité des accroissements finis, $|k(b) - k(a)| < 0{,}2(b-a)$.\nDonc $k(b) \\in ]k(a) - 0{,}2(b-a) ; k(a) + 0{,}2(b-a)[$ : la valeur $k(b)$ est encadrée autour de $k(a)$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p04_q5",
            "type": "mcq",
            "prompt": "$k$ est dérivable sur $[1 ; 5]$, $|k'(x)| < 0{,}5$ pour tout $x$ de $[1 ; 5]$ et $k(1) = 3$. Dans quel intervalle se trouve $k(5)$ ?",
            "options": ["$]1 ; 5[$","$]2{,}5 ; 3{,}5[$","$]3 ; 5[$","$]-1 ; 7[$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Tu as ajouté et retiré $0{,}5$. Il faut d'abord multiplier $0{,}5$ par la longueur de l'intervalle $[1 ; 5]$.",
              "On connaît $|k'(x)|$, pas le signe de $k'(x)$ : $k$ peut monter, mais elle peut aussi descendre.",
              "Trop large : tu as pris un écart de $4$ autour de $3$. Recalcule $0{,}5 \\times (5 - 1)$."
            ],
            "explanation": "Inégalité des accroissements finis : $|k(5) - k(1)| < 0{,}5 \\times (5 - 1) = 2$, donc $3 - 2 < k(5) < 3 + 2$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "L'IAF ne donne pas la valeur exacte",
          "stepTheme": "L'IAF ne donne pas la valeur exacte",
          "stepBadge": "L'IAF ne donne pas la valeur exacte",
          "paragraphText": "• L'inégalité des accroissements finis donne un encadrement, pas une valeur exacte : elle borne l'accroissement, elle ne le calcule pas.\nPour $\\sqrt{19} - \\sqrt{17}$, on obtient un encadrement $\\frac{1}{\\sqrt{19}} \\leq \\sqrt{19} - \\sqrt{17} \\leq \\frac{1}{\\sqrt{17}}$, soit environ $0{,}23 \\leq \\sqrt{19} - \\sqrt{17} \\leq 0{,}24$.\nPiège : ne pas confondre l'encadrement de l'accroissement avec l'accroissement lui-même.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p04_q6",
            "type": "true_false",
            "prompt": "L'inégalité des accroissements finis donne la valeur exacte de $f(b) - f(a)$.",
            "options": ["Vrai","Faux"],
            "correctAnswerIndex": 1,
            "explanation": "Faux : elle donne seulement un encadrement (ou une majoration) de $f(b) - f(a)$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les accroissements finis",
          "stepTheme": "Retenir : relier les accroissements finis",
          "stepBadge": "Retenir : relier les accroissements finis",
          "paragraphText": "Encadrer la dérivée permet d'encadrer l'accroissement.\nAvant de continuer, vérifie que tu sais relier chaque hypothèse à sa conséquence, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p04_relier",
            "type": "match",
            "prompt": "Inégalités des accroissements finis : relie chaque hypothèse à sa conséquence.",
            "pairs": [
              {
                "left": "$m \\leq f' \\leq M$ sur $[a ; b]$",
                "right": "$m(b-a) \\leq f(b) - f(a) \\leq M(b-a)$"
              },
              {
                "left": "$|f'| \\leq M$ sur $I$",
                "right": "$|f(b) - f(a)| \\leq M|b - a|$"
              },
              {
                "left": "$|\\cos a - \\cos b|$",
                "right": "Au plus $|a - b|$"
              },
              {
                "left": "$\\sqrt{19} - \\sqrt{17}$",
                "right": "Entre $\\frac{1}{\\sqrt{19}}$ et $\\frac{1}{\\sqrt{17}}$"
              }
            ],
            "explanation": "On multiplie l'encadrement de la dérivée par $b - a$. Comme $|\\cos'| = |\\sin| \\leq 1$, on a $|\\cos a - \\cos b| \\leq |a - b|$. Pour $\\sqrt{x}$ sur $[17 ; 19]$, $f'(x) = \\frac{1}{2\\sqrt{x}}$ et $b - a = 2$ : $\\frac{1}{\\sqrt{19}} \\leq \\sqrt{19} - \\sqrt{17} \\leq \\frac{1}{\\sqrt{17}}$. L'IAF donne un encadrement, pas la valeur exacte."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p04_q1",
          "type": "fill_words",
          "prompt": "Sur $[a ; b]$, on a $2 \\leq f'(x) \\leq 5$ et $b - a = 3$. On en déduit ___.",
          "options": ["$6 \\leq f(b) - f(a) \\leq 15$","$2 \\leq f(b) - f(a) \\leq 5$","$3 \\leq f(b) - f(a) \\leq 8$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "C'est l'encadrement de $f'(x)$. Pour $f(b) - f(a)$, il faut aussi tenir compte de la longueur $b - a = 3$.",
            "Dans l'inégalité des accroissements finis, la longueur $b - a = 3$ ne s'ajoute pas. Quelle opération fait-on avec elle ?"
          ],
          "explanation": "$2(b - a) \\leq f(b) - f(a) \\leq 5(b - a)$ avec $b - a = 3$."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p04_q2",
          "type": "mcq",
          "prompt": "En appliquant l'inégalité des accroissements finis à $f(x) = \\sqrt{x}$ sur $[29 ; 33]$, quel encadrement de $\\sqrt{33} - \\sqrt{29}$ obtient-on ?",
          "options": [
            "$\\frac{2}{\\sqrt{33}} \\leq \\sqrt{33} - \\sqrt{29} \\leq \\frac{2}{\\sqrt{29}}$",
            "$\\frac{2}{\\sqrt{29}} \\leq \\sqrt{33} - \\sqrt{29} \\leq \\frac{2}{\\sqrt{33}}$",
            "$\\frac{1}{\\sqrt{33}} \\leq \\sqrt{33} - \\sqrt{29} \\leq \\frac{1}{\\sqrt{29}}$",
            "$1 \\leq \\sqrt{33} - \\sqrt{29} \\leq 2$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Ce sont les bons nombres, mais dans quel ordre ? Compare $\\sqrt{29}$ et $\\sqrt{33}$, puis leurs inverses.",
            "L'ordre est bon. Vérifie la longueur de l'intervalle $[29 ; 33]$ : par quel nombre faut-il multiplier $\\frac{1}{2\\sqrt{33}}$ et $\\frac{1}{2\\sqrt{29}}$ ?",
            "$\\sqrt{29}$ et $\\sqrt{33}$ sont tous les deux entre $5$ et $6$ : leur différence est plus petite que $1$. Encadre $f'(x) = \\frac{1}{2\\sqrt{x}}$ sur $[29 ; 33]$."
          ],
          "explanation": "Sur $[29 ; 33]$, $\\frac{1}{2\\sqrt{33}} \\leq f'(x) \\leq \\frac{1}{2\\sqrt{29}}$. On multiplie par la longueur $33 - 29 = 4$ : $\\frac{2}{\\sqrt{33}} \\leq \\sqrt{33} - \\sqrt{29} \\leq \\frac{2}{\\sqrt{29}}$."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p04_q3",
          "type": "fill_words",
          "prompt": "Si $|f'(x)| \\leq 2$ sur $\\mathbb{R}$, alors $|f(5) - f(2)|$ est inférieur ou égal à ___.",
          "options": ["$6$","$2$","$10$","$3$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "$2$ majore la dérivée. Il faut encore tenir compte de la distance entre $2$ et $5$.",
            "As-tu multiplié par $5$ ? C'est l'écart entre les deux points, $2$ et $5$, qui compte.",
            "$3$, c'est l'écart entre $2$ et $5$. Que faut-il en faire avec la majoration de $|f'(x)|$ ?"
          ],
          "explanation": "$|f(5) - f(2)| \\leq 2 \\times |5 - 2| = 6$."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p04_q4",
          "type": "mcq",
          "prompt": "En appliquant l'inégalité des accroissements finis à $f(t) = \\sin(3t)$, quelle majoration obtient-on pour $|\\sin(3x) - \\sin(3y)|$ ?",
          "options": [
            "$|\\sin(3x) - \\sin(3y)| \\leq |x - y|$",
            "$|\\sin(3x) - \\sin(3y)| \\leq 3|x - y|$",
            "$|\\sin(3x) - \\sin(3y)| \\leq 3|x + y|$",
            "$|\\sin(3x) - \\sin(3y)| \\leq 1$"
          ],
          "correctAnswerIndex": 1,
          "wrongHints": [
            "Ce serait vrai pour $\\sin t$. Quelle est la dérivée de $\\sin(3t)$, et quel nombre majore sa valeur absolue ?",
            null,
            "Le coefficient est juste. L'inégalité utilise la distance entre $x$ et $y$ : s'écrit-elle avec une somme ou avec une différence ?",
            "Avec $x = \\frac{\\pi}{6}$ et $y = -\\frac{\\pi}{6}$, cet écart vaut $2$ : il dépasse $1$. Il faut majorer la dérivée de $\\sin(3t)$, puis utiliser la distance entre $x$ et $y$."
          ],
          "explanation": "$f'(t) = 3\\cos(3t)$, donc $|f'(t)| \\leq 3$ pour tout $t$. On en déduit $|\\sin(3x) - \\sin(3y)| \\leq 3|x - y|$."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p04_q5",
          "type": "mcq",
          "prompt": "$k$ est dérivable sur $[1 ; 5]$, $|k'(x)| < 0{,}5$ pour tout $x$ de $[1 ; 5]$ et $k(1) = 3$. Dans quel intervalle se trouve $k(5)$ ?",
          "options": ["$]1 ; 5[$","$]2{,}5 ; 3{,}5[$","$]3 ; 5[$","$]-1 ; 7[$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Tu as ajouté et retiré $0{,}5$. Il faut d'abord multiplier $0{,}5$ par la longueur de l'intervalle $[1 ; 5]$.",
            "On connaît $|k'(x)|$, pas le signe de $k'(x)$ : $k$ peut monter, mais elle peut aussi descendre.",
            "Trop large : tu as pris un écart de $4$ autour de $3$. Recalcule $0{,}5 \\times (5 - 1)$."
          ],
          "explanation": "Inégalité des accroissements finis : $|k(5) - k(1)| < 0{,}5 \\times (5 - 1) = 2$, donc $3 - 2 < k(5) < 3 + 2$."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p04_q6",
          "type": "true_false",
          "prompt": "L'inégalité des accroissements finis donne la valeur exacte de $f(b) - f(a)$.",
          "options": ["Vrai","Faux"],
          "correctAnswerIndex": 1,
          "explanation": "Faux : elle donne seulement un encadrement (ou une majoration) de $f(b) - f(a)$."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p04_relier",
          "type": "match",
          "prompt": "Inégalités des accroissements finis : relie chaque hypothèse à sa conséquence.",
          "pairs": [
            {
              "left": "$m \\leq f' \\leq M$ sur $[a ; b]$",
              "right": "$m(b-a) \\leq f(b) - f(a) \\leq M(b-a)$"
            },
            {
              "left": "$|f'| \\leq M$ sur $I$",
              "right": "$|f(b) - f(a)| \\leq M|b - a|$"
            },
            {
              "left": "$|\\cos a - \\cos b|$",
              "right": "Au plus $|a - b|$"
            },
            {
              "left": "$\\sqrt{19} - \\sqrt{17}$",
              "right": "Entre $\\frac{1}{\\sqrt{19}}$ et $\\frac{1}{\\sqrt{17}}$"
            }
          ],
          "explanation": "On multiplie l'encadrement de la dérivée par $b - a$. Comme $|\\cos'| = |\\sin| \\leq 1$, on a $|\\cos a - \\cos b| \\leq |a - b|$. Pour $\\sqrt{x}$ sur $[17 ; 19]$, $f'(x) = \\frac{1}{2\\sqrt{x}}$ et $b - a = 2$ : $\\frac{1}{\\sqrt{19}} \\leq \\sqrt{19} - \\sqrt{17} \\leq \\frac{1}{\\sqrt{17}}$. L'IAF donne un encadrement, pas la valeur exacte."
        }
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l03_derivabilite_p05",
      "order": 5,
      "title": "Étude de fonctions : variations et asymptotes",
      "summary": "Étudier une fonction, c'est déterminer son domaine, ses limites, sa dérivée, ses variations et ses asymptotes.",
      "conceptExplanation": "Une étude de fonction suit en général ces étapes : déterminer l'ensemble de définition ; étudier la continuité et la dérivabilité (notamment aux points de raccord) ; calculer les limites aux bornes du domaine et en déduire les asymptotes ; calculer la dérivée, étudier son signe et dresser le tableau de variation ; étudier les branches paraboliques et la position par rapport aux asymptotes ; tracer la courbe.\nExemple 1 : $f(x) = x^2 + x$ pour $x < 0$ et $f(x) = \\sqrt{x} - x$ pour $x \\geq 0$. $f$ est continue en $0$ ; $f_g'(0) = 1$ mais $f$ n'est pas dérivable à droite en $0$ (demi-tangente verticale). $\\lim_{x \\to -\\infty} f(x) = +\\infty$ et $\\lim_{x \\to -\\infty} \\frac{f(x)}{x} = -\\infty$ : branche parabolique de direction $(OJ)$ en $-\\infty$. $f$ est strictement croissante sur $[-\\frac{1}{2} ; 0]$ et sur $[0 ; \\frac{1}{4}]$, strictement décroissante sur $]-\\infty ; -\\frac{1}{2}]$ et sur $[\\frac{1}{4} ; +\\infty[$.\nExemple 2 : $h(x) = x + \\sqrt{|x^2 - 1|}$. $h$ admet des demi-tangentes verticales aux points d'abscisses $-1$ et $1$ ; $\\lim_{x \\to -\\infty} h(x) = 0$ (la droite $(OI)$ est asymptote en $-\\infty$) ; $\\lim_{x \\to +\\infty} h(x) = +\\infty$ et $\\lim_{x \\to +\\infty} (h(x) - 2x) = 0$ (la droite $y = 2x$ est asymptote en $+\\infty$) ; $(C)$ est au-dessous de $(D)$ sur $]\\frac{\\sqrt{2}}{2} ; +\\infty[$ ; $h$ est strictement décroissante sur $]-\\infty ; -1[$, strictement croissante sur $]1 ; +\\infty[$, croissante sur $[-1 ; \\frac{\\sqrt{2}}{2}]$ et décroissante sur $[\\frac{\\sqrt{2}}{2} ; 1]$.\nExemple 3 : $f(x) = \\tan(\\frac{\\pi}{2}x)$. $D_f = \\mathbb{R} \\setminus \\{1 + 2k, k \\in \\mathbb{Z}\\}$ ; $f$ est périodique de période $2$ et impaire ; la droite $x = 1$ est asymptote ; $f'(x) = \\frac{\\pi}{2}(1 + \\tan^2(\\frac{\\pi}{2}x)) > 0$ donc $f$ est strictement croissante sur $[0 ; 1[$.",
      "keyRule": "Étude de fonction : domaine, limites, dérivée, signe, tableau de variation, asymptotes, tracé.",
      "formulas": [],
      "workedExample": {
        "title": "Les variations de $f(x) = x^2 + x$ puis $\\sqrt{x} - x$",
        "statement": "Soit $f$ définie par $f(x) = x^2 + x$ si $x < 0$ et $f(x) = \\sqrt{x} - x$ si $x \\geq 0$. Étudie les variations de $f$ sur $]-\\infty ; 0[$ et sur $]0 ; +\\infty[$.",
        "methodSteps": [
          "Pour $x < 0$, $f'(x) = 2x + 1$ : $f'(x) = 0$ pour $x = -\\frac{1}{2}$, $f'(x) > 0$ sur $]-\\frac{1}{2} ; 0[$ et $f'(x) < 0$ sur $]-\\infty ; -\\frac{1}{2}[$.",
          "Donc $f$ est strictement croissante sur $[-\\frac{1}{2} ; 0]$ et strictement décroissante sur $]-\\infty ; -\\frac{1}{2}]$.",
          "Pour $x > 0$, $f'(x) = \\frac{1}{2\\sqrt{x}} - 1 = \\frac{1 - 2\\sqrt{x}}{2\\sqrt{x}}$ : $f'(x) = 0$ pour $x = \\frac{1}{4}$, $f'(x) > 0$ sur $]0 ; \\frac{1}{4}[$ et $f'(x) < 0$ sur $]\\frac{1}{4} ; +\\infty[$.",
          "Donc $f$ est strictement croissante sur $[0 ; \\frac{1}{4}]$ et strictement décroissante sur $[\\frac{1}{4} ; +\\infty[$."
        ],
        "conclusion": "Le tableau de variation de $f$ a deux maximums locaux : $f(-\\frac{1}{2}) = -\\frac{1}{4}$ et $f(\\frac{1}{4}) = \\frac{1}{4}$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "methode",
          "stepTitle": "Les étapes d'une étude de fonction",
          "stepTheme": "Les étapes d'une étude de fonction",
          "stepBadge": "Les étapes d'une étude de fonction",
          "paragraphText": "• Une étude de fonction suit ces étapes : ensemble de définition ; continuité et dérivabilité ; limites aux bornes et asymptotes ; dérivée et son signe ; tableau de variation ; branches paraboliques et position par rapport aux asymptotes ; tracé.\nOn ne saute pas d'étape : chaque étape sert la suivante (la dérivée sert les variations, les limites servent les asymptotes).",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p05_q1",
            "type": "fill_words",
            "prompt": "On sait que $f'(x) < 0$ pour tout $x$ de $]1 ; 4[$. Sur cet intervalle, la fonction $f$ est ___.",
            "options": [
              "strictement décroissante",
              "strictement croissante",
              "constante"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "C'est le cas quand $f'$ est strictement positive. Ici, quel est le signe de $f'(x)$ ?",
              "C'est le cas quand $f'$ est nulle sur tout l'intervalle. Ici, quel est le signe de $f'(x)$ ?"
            ],
            "explanation": "Le signe de la dérivée donne les variations : $f' < 0$ sur $]1 ; 4[$, donc $f$ est strictement décroissante sur $]1 ; 4[$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "La fonction $h(x) = x + \\sqrt{|x^2-1|}$ : les asymptotes",
          "stepTheme": "La fonction $h(x) = x + \\sqrt{|x^2-1|}$ : les asymptotes",
          "stepBadge": "La fonction $h(x) = x + \\sqrt{|x^2-1|}$ : les asymptotes",
          "paragraphText": "• Pour $h(x) = x + \\sqrt{|x^2-1|}$ : $\\lim_{x \\to -\\infty} h(x) = 0$, donc la droite $(OI)$ (l'axe des abscisses) est asymptote à $(C)$ en $-\\infty$.\n$\\lim_{x \\to +\\infty} h(x) = +\\infty$ et $\\lim_{x \\to +\\infty} (h(x) - 2x) = 0$, donc la droite $(D)$ d'équation $y = 2x$ est asymptote à $(C)$ en $+\\infty$.\nDe plus, $(C)$ est au-dessous de $(D)$ sur $]\\frac{\\sqrt{2}}{2} ; +\\infty[$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p05_q2",
            "type": "fill_words",
            "prompt": "Pour $h(x) = 3x + \\sqrt{x^2 + 1}$, la droite asymptote à la courbe en $+\\infty$ a pour équation ___.",
            "options": ["$y = 4x$","$y = 3x$","$y = 2x$","$y = x$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Le terme $\\sqrt{x^2 + 1}$ ne disparaît pas. Quand $x$ est très grand, de quelle expression simple est-il proche ?",
              "$2x$, ce serait du côté de $-\\infty$, où $\\sqrt{x^2 + 1}$ est proche de $-x$. Et du côté de $+\\infty$ ?",
              "$x$, c'est ce que donne $\\sqrt{x^2 + 1}$ toute seule en $+\\infty$. N'oublie pas le terme $3x$."
            ],
            "explanation": "Pour $x > 0$ grand, $\\sqrt{x^2 + 1} - x = \\frac{1}{\\sqrt{x^2+1} + x} \\to 0$, donc $h(x) - 4x \\to 0$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "Les demi-tangentes verticales de $h$",
          "stepTheme": "Les demi-tangentes verticales de $h$",
          "stepBadge": "Les demi-tangentes verticales de $h$",
          "paragraphText": "• Pour $h(x) = x + \\sqrt{|x^2-1|}$, les taux d'accroissement en $-1$ (à gauche) et en $1$ (à droite) tendent vers l'infini.\nDonc $(C)$ admet des demi-tangentes verticales aux points d'abscisses $-1$ et $1$.\nC'est le signe de la racine carrée qui s'annule en ces points : la pente devient infinie.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p05_q3",
            "type": "true_false",
            "prompt": "Pour $h(x) = x + \\sqrt{|x^2 - 4|}$, la courbe admet des demi-tangentes verticales aux points d'abscisses $-2$ et $2$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : $x^2 - 4$ s'annule en $-2$ et en $2$, et le taux d'accroissement de $h$ y tend vers l'infini."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "La fonction $\\tan(\\frac{\\pi}{2}x)$",
          "stepTheme": "La fonction $\\tan(\\frac{\\pi}{2}x)$",
          "stepBadge": "La fonction $\\tan(\\frac{\\pi}{2}x)$",
          "paragraphText": "• Soit $f(x) = \\tan(\\frac{\\pi}{2}x)$. Son ensemble de définition est $D_f = \\mathbb{R} \\setminus \\{1 + 2k, k \\in \\mathbb{Z}\\}$.\n$f$ est périodique de période $2$ et impaire ; la droite d'équation $x = 1$ est asymptote à $(C)$.\n$f'(x) = \\frac{\\pi}{2}(1 + \\tan^2(\\frac{\\pi}{2}x)) > 0$ : $f$ est strictement croissante sur $[0 ; 1[$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p05_q4",
            "type": "mcq",
            "prompt": "Pour $f(x) = \\tan(3x)$, que vaut $f'(x)$ ?",
            "options": ["$3(1 + \\tan^2(3x))$","$1 + \\tan^2(3x)$","$3\\tan(3x)$","$3$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "C'est la dérivée de $\\tan$, prise en $3x$. Il manque la dérivée de l'intérieur, $3x$.",
              "Le facteur $3$ est juste. Mais la dérivée de $\\tan$ n'est pas $\\tan$ : quelle est sa formule ?",
              "$3$ est la dérivée de l'intérieur, $3x$. Il faut encore la multiplier par la dérivée de $\\tan$, prise en $3x$."
            ],
            "explanation": "Avec $(\\tan u)' = u'(1 + \\tan^2 u)$ et $u = 3x$, $u' = 3$ : $f'(x) = 3(1 + \\tan^2(3x))$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "La bijection $k$ et sa réciproque",
          "stepTheme": "La bijection $k$ et sa réciproque",
          "stepBadge": "La bijection $k$ et sa réciproque",
          "paragraphText": "• Soit $k$ la restriction de $h$ à $]-\\infty ; -1]$. $h$ est continue et strictement décroissante sur $]-\\infty ; -1]$, donc $k$ réalise une bijection de $]-\\infty ; -1]$ sur $[-1 ; 0[$.\nOn a $k(-\\sqrt{2}) = 1 - \\sqrt{2}$ et $k'(-\\sqrt{2}) = 1 - \\sqrt{2} \\neq 0$.\nDonc $k^{-1}$ est dérivable en $1 - \\sqrt{2}$ et $(k^{-1})'(1 - \\sqrt{2}) = \\frac{1}{1 - \\sqrt{2}} = -1 - \\sqrt{2}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p05_q5",
            "type": "mcq",
            "prompt": "Une bijection dérivable $k$ vérifie $k(\\sqrt{3}) = 1$ et $k'(\\sqrt{3}) = \\sqrt{3} - 2$. Que vaut $(k^{-1})'(1)$ ?",
            "options": [
              "$\\sqrt{3} - 2$",
              "$-2 - \\sqrt{3}$",
              "$2 + \\sqrt{3}$",
              "$\\frac{1}{\\sqrt{3}}$"
            ],
            "correctAnswerIndex": 1,
            "wrongHints": [
              "$\\sqrt{3} - 2$, c'est $k'(\\sqrt{3})$, la dérivée de $k$. Que faut-il faire de ce nombre pour obtenir la dérivée de $k^{-1}$ ?",
              null,
              "Tu y es presque : vérifie le signe. $k'(\\sqrt{3}) = \\sqrt{3} - 2$ est négatif ; et son inverse ?",
              "Calcule l'inverse de $k'(\\sqrt{3}) = \\sqrt{3} - 2$. Pour enlever la racine du bas, multiplie en haut et en bas par $\\sqrt{3} + 2$."
            ],
            "explanation": "$(k^{-1})'(1) = \\frac{1}{k'(\\sqrt{3})} = \\frac{1}{\\sqrt{3} - 2} = \\frac{\\sqrt{3} + 2}{3 - 4} = -2 - \\sqrt{3}$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Continuité n'est pas dérivabilité",
          "stepTheme": "Continuité n'est pas dérivabilité",
          "stepBadge": "Continuité n'est pas dérivabilité",
          "paragraphText": "• Une fonction peut être continue en un point sans y être dérivable : c'est le cas de $f(x) = x^2 + x$ ($x < 0$) et $\\sqrt{x} - x$ ($x \\geq 0$) en $0$.\n$f$ est continue en $0$ (les deux limites valent $0 = f(0)$), mais $f_g'(0) = 1$ et $f$ n'est pas dérivable à droite en $0$ (demi-tangente verticale).\nPiège : ne jamais conclure « dérivable » à partir de la seule continuité.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p05_q6",
            "type": "mcq",
            "prompt": "La fonction $f$ définie par $f(x) = x^2 - 2x$ si $x < 0$ et $f(x) = x^3$ si $x \\geq 0$ est continue en $0$. Est-elle dérivable en $0$ ?",
            "options": [
              "Oui, car elle est continue",
              "Non, car $f_g'(0) = -2$ et $f_d'(0) = 0$",
              "Oui, avec $f'(0) = 0$",
              "Non, car elle n'est pas continue"
            ],
            "correctAnswerIndex": 1,
            "wrongHints": [
              "Une fonction continue peut ne pas être dérivable, comme $|x|$ en $0$. Calcule le taux d'accroissement de chaque côté de $0$.",
              null,
              "$0$ est bien le nombre dérivé à droite. À gauche, le taux vaut $\\frac{x^2 - 2x}{x} = x - 2$ : vers quoi tend-il en $0$ ?",
              "L'énoncé dit que $f$ est continue en $0$. Regarde plutôt le taux d'accroissement de chaque côté de $0$."
            ],
            "explanation": "À gauche, le taux vaut $x - 2$ et tend vers $-2$ ; à droite, il vaut $x^2$ et tend vers $0$. Comme $-2 \\neq 0$, $f$ est continue en $0$ sans y être dérivable."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier l'étude de fonctions",
          "stepTheme": "Retenir : relier l'étude de fonctions",
          "stepBadge": "Retenir : relier l'étude de fonctions",
          "paragraphText": "Une étude de fonction fait apparaître asymptotes et demi-tangentes.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p05_relier",
            "type": "match",
            "prompt": "Étude de $h(x) = x + \\sqrt{|x^2 - 1|}$ et de $\\tan\\left(\\frac{\\pi}{2}x\\right)$ : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$h$ en $-\\infty$",
                "right": "Limite $0$ : asymptote $(OI)$"
              },
              {
                "left": "$h$ en $-1$ et en $1$",
                "right": "Demi-tangentes verticales"
              },
              {
                "left": "Domaine de $\\tan\\left(\\frac{\\pi}{2}x\\right)$",
                "right": "$\\mathbb{R} \\setminus \\{1 + 2k, k \\in \\mathbb{Z}\\}$"
              },
              {
                "left": "Fonction continue en un point",
                "right": "Pas forcément dérivable"
              }
            ],
            "explanation": "$\\lim_{x \\to -\\infty} h(x) = 0$ : l'axe $(OI)$ est asymptote. En $-1$ et $1$, le taux d'accroissement de $h$ tend vers l'infini : demi-tangentes verticales. $\\tan\\left(\\frac{\\pi}{2}x\\right)$ n'existe pas quand $\\frac{\\pi}{2}x = \\frac{\\pi}{2} + k\\pi$, soit $x = 1 + 2k$. Une fonction continue n'est pas forcément dérivable."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p05_q1",
          "type": "fill_words",
          "prompt": "On sait que $f'(x) < 0$ pour tout $x$ de $]1 ; 4[$. Sur cet intervalle, la fonction $f$ est ___.",
          "options": [
            "strictement décroissante",
            "strictement croissante",
            "constante"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "C'est le cas quand $f'$ est strictement positive. Ici, quel est le signe de $f'(x)$ ?",
            "C'est le cas quand $f'$ est nulle sur tout l'intervalle. Ici, quel est le signe de $f'(x)$ ?"
          ],
          "explanation": "Le signe de la dérivée donne les variations : $f' < 0$ sur $]1 ; 4[$, donc $f$ est strictement décroissante sur $]1 ; 4[$."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p05_q2",
          "type": "fill_words",
          "prompt": "Pour $h(x) = 3x + \\sqrt{x^2 + 1}$, la droite asymptote à la courbe en $+\\infty$ a pour équation ___.",
          "options": ["$y = 4x$","$y = 3x$","$y = 2x$","$y = x$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Le terme $\\sqrt{x^2 + 1}$ ne disparaît pas. Quand $x$ est très grand, de quelle expression simple est-il proche ?",
            "$2x$, ce serait du côté de $-\\infty$, où $\\sqrt{x^2 + 1}$ est proche de $-x$. Et du côté de $+\\infty$ ?",
            "$x$, c'est ce que donne $\\sqrt{x^2 + 1}$ toute seule en $+\\infty$. N'oublie pas le terme $3x$."
          ],
          "explanation": "Pour $x > 0$ grand, $\\sqrt{x^2 + 1} - x = \\frac{1}{\\sqrt{x^2+1} + x} \\to 0$, donc $h(x) - 4x \\to 0$."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p05_q3",
          "type": "true_false",
          "prompt": "Pour $h(x) = x + \\sqrt{|x^2 - 4|}$, la courbe admet des demi-tangentes verticales aux points d'abscisses $-2$ et $2$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : $x^2 - 4$ s'annule en $-2$ et en $2$, et le taux d'accroissement de $h$ y tend vers l'infini."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p05_q4",
          "type": "mcq",
          "prompt": "Pour $f(x) = \\tan(3x)$, que vaut $f'(x)$ ?",
          "options": ["$3(1 + \\tan^2(3x))$","$1 + \\tan^2(3x)$","$3\\tan(3x)$","$3$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "C'est la dérivée de $\\tan$, prise en $3x$. Il manque la dérivée de l'intérieur, $3x$.",
            "Le facteur $3$ est juste. Mais la dérivée de $\\tan$ n'est pas $\\tan$ : quelle est sa formule ?",
            "$3$ est la dérivée de l'intérieur, $3x$. Il faut encore la multiplier par la dérivée de $\\tan$, prise en $3x$."
          ],
          "explanation": "Avec $(\\tan u)' = u'(1 + \\tan^2 u)$ et $u = 3x$, $u' = 3$ : $f'(x) = 3(1 + \\tan^2(3x))$."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p05_q5",
          "type": "mcq",
          "prompt": "Une bijection dérivable $k$ vérifie $k(\\sqrt{3}) = 1$ et $k'(\\sqrt{3}) = \\sqrt{3} - 2$. Que vaut $(k^{-1})'(1)$ ?",
          "options": [
            "$\\sqrt{3} - 2$",
            "$-2 - \\sqrt{3}$",
            "$2 + \\sqrt{3}$",
            "$\\frac{1}{\\sqrt{3}}$"
          ],
          "correctAnswerIndex": 1,
          "wrongHints": [
            "$\\sqrt{3} - 2$, c'est $k'(\\sqrt{3})$, la dérivée de $k$. Que faut-il faire de ce nombre pour obtenir la dérivée de $k^{-1}$ ?",
            null,
            "Tu y es presque : vérifie le signe. $k'(\\sqrt{3}) = \\sqrt{3} - 2$ est négatif ; et son inverse ?",
            "Calcule l'inverse de $k'(\\sqrt{3}) = \\sqrt{3} - 2$. Pour enlever la racine du bas, multiplie en haut et en bas par $\\sqrt{3} + 2$."
          ],
          "explanation": "$(k^{-1})'(1) = \\frac{1}{k'(\\sqrt{3})} = \\frac{1}{\\sqrt{3} - 2} = \\frac{\\sqrt{3} + 2}{3 - 4} = -2 - \\sqrt{3}$."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p05_q6",
          "type": "mcq",
          "prompt": "La fonction $f$ définie par $f(x) = x^2 - 2x$ si $x < 0$ et $f(x) = x^3$ si $x \\geq 0$ est continue en $0$. Est-elle dérivable en $0$ ?",
          "options": [
            "Oui, car elle est continue",
            "Non, car $f_g'(0) = -2$ et $f_d'(0) = 0$",
            "Oui, avec $f'(0) = 0$",
            "Non, car elle n'est pas continue"
          ],
          "correctAnswerIndex": 1,
          "wrongHints": [
            "Une fonction continue peut ne pas être dérivable, comme $|x|$ en $0$. Calcule le taux d'accroissement de chaque côté de $0$.",
            null,
            "$0$ est bien le nombre dérivé à droite. À gauche, le taux vaut $\\frac{x^2 - 2x}{x} = x - 2$ : vers quoi tend-il en $0$ ?",
            "L'énoncé dit que $f$ est continue en $0$. Regarde plutôt le taux d'accroissement de chaque côté de $0$."
          ],
          "explanation": "À gauche, le taux vaut $x - 2$ et tend vers $-2$ ; à droite, il vaut $x^2$ et tend vers $0$. Comme $-2 \\neq 0$, $f$ est continue en $0$ sans y être dérivable."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p05_relier",
          "type": "match",
          "prompt": "Étude de $h(x) = x + \\sqrt{|x^2 - 1|}$ et de $\\tan\\left(\\frac{\\pi}{2}x\\right)$ : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$h$ en $-\\infty$",
              "right": "Limite $0$ : asymptote $(OI)$"
            },
            {
              "left": "$h$ en $-1$ et en $1$",
              "right": "Demi-tangentes verticales"
            },
            {
              "left": "Domaine de $\\tan\\left(\\frac{\\pi}{2}x\\right)$",
              "right": "$\\mathbb{R} \\setminus \\{1 + 2k, k \\in \\mathbb{Z}\\}$"
            },
            {
              "left": "Fonction continue en un point",
              "right": "Pas forcément dérivable"
            }
          ],
          "explanation": "$\\lim_{x \\to -\\infty} h(x) = 0$ : l'axe $(OI)$ est asymptote. En $-1$ et $1$, le taux d'accroissement de $h$ tend vers l'infini : demi-tangentes verticales. $\\tan\\left(\\frac{\\pi}{2}x\\right)$ n'existe pas quand $\\frac{\\pi}{2}x = \\frac{\\pi}{2} + k\\pi$, soit $x = 1 + 2k$. Une fonction continue n'est pas forcément dérivable."
        }
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l03_derivabilite_p06",
      "order": 6,
      "title": "Optimisation : le bénéfice maximal de l'usine",
      "summary": "Pour trouver un maximum, on étudie le signe de la dérivée ; le maximum est atteint là où la dérivée s'annule en changeant de signe.",
      "conceptExplanation": "Situation : une usine produit entre $1000$ et $5000$ sachets de poudre de cacao par jour. Le bénéfice journalier (en millions de francs CFA) pour $x$ milliers de sachets est modélisé sur $[1 ; 5]$ par $B(x) = -\\frac{1}{3}x^3 + 9x + 2$.\nMéthode : on étudie les variations de $B$ en étudiant le signe de sa dérivée $B'(x) = -x^2 + 9 = -(x-3)(x+3)$.\nPour $x \\in [1 ; 5]$, $x + 3 > 0$ donc $B'(x)$ a le signe de $-(x-3)$ : $B'(x) \\geq 0$ pour $x \\in [1 ; 3]$ et $B'(x) \\leq 0$ pour $x \\in [3 ; 5]$.\nDonc $B$ est croissante sur $[1 ; 3]$ et décroissante sur $[3 ; 5]$ : $B$ atteint son maximum en $3$, et ce maximum est $B(3) = -9 + 27 + 2 = 20$.\nConclusion : le nombre de sachets à produire pour obtenir le bénéfice maximal est $3000$, et le bénéfice est alors d'environ $20$ millions de francs CFA.\nAutre exemple d'optimisation par l'étude de fonction : $f(x) = \\sqrt{\\frac{1-x}{1+x}}$ est définie sur $]-1 ; 1]$, strictement décroissante, non dérivable en $1$ (demi-tangente verticale), avec $\\lim_{x \\to -1^+} f(x) = +\\infty$ (asymptote $x = -1$) ; elle réalise une bijection de $]-1 ; 1]$ sur $[0 ; +\\infty[$.",
      "keyRule": "Pour maximiser : dériver, étudier le signe, repérer où la dérivée s'annule en changeant de signe de + vers −.",
      "formulas": [],
      "workedExample": {
        "title": "Le bénéfice maximal de l'usine de cacao",
        "statement": "Le bénéfice journalier (en millions de FCFA) pour $x$ milliers de sachets est $B(x) = -\\frac{1}{3}x^3 + 9x + 2$ sur $[1 ; 5]$. Combien de sachets produire pour un bénéfice maximal, et quel est ce bénéfice ?",
        "methodSteps": [
          "On calcule $B'(x) = -x^2 + 9 = -(x-3)(x+3)$.",
          "Sur $[1 ; 5]$, $B'(x) \\geq 0$ pour $x \\in [1 ; 3]$ et $B'(x) \\leq 0$ pour $x \\in [3 ; 5]$.",
          "Donc $B$ est croissante sur $[1 ; 3]$ puis décroissante sur $[3 ; 5]$ : le maximum est atteint en $x = 3$.",
          "Ce maximum vaut $B(3) = -\\frac{27}{3} + 27 + 2 = 20$."
        ],
        "conclusion": "Il faut produire $3000$ sachets par jour : le bénéfice maximal est de $20$ millions de francs CFA."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La dérivée de $B$",
          "stepTheme": "La dérivée de $B$",
          "stepBadge": "La dérivée de $B$",
          "paragraphText": "• Pour $B(x) = -\\frac{1}{3}x^3 + 9x + 2$, on a $B'(x) = -x^2 + 9$.\nOn factorise : $B'(x) = -(x-3)(x+3)$.\nLa dérivée s'annule en $x = 3$ (et en $x = -3$, hors de l'intervalle $[1 ; 5]$).",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p06_q1",
            "type": "fill_words",
            "prompt": "Pour $C(x) = -\\frac{2}{3}x^3 + 8x + 1$, la dérivée $C'(x)$ vaut ___.",
            "options": [
              "$-2x^2 + 8$",
              "$-2x^2 - 8$",
              "$-2x^3 + 8$",
              "$-\\frac{2}{3}x^2 + 8$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "$-2x^2$ est juste. Et la dérivée de $8x$ : est-elle positive ou négative ?",
              "$8$ est juste. Pour $-\\frac{2}{3}x^3$, l'exposant $3$ descend devant et la puissance baisse de $1$.",
              "La puissance a bien baissé de $1$. Mais l'exposant $3$ doit aussi descendre devant : que vaut $-\\frac{2}{3} \\times 3$ ?"
            ],
            "explanation": "$\\left(-\\frac{2}{3}x^3\\right)' = -2x^2$, $(8x)' = 8$ et $(1)' = 0$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "methode",
          "stepTitle": "Le signe de la dérivée",
          "stepTheme": "Le signe de la dérivée",
          "stepBadge": "Le signe de la dérivée",
          "paragraphText": "• Sur $[1 ; 5]$, $x + 3 > 0$ donc $B'(x) = -(x-3)(x+3)$ a le signe de $-(x-3)$.\n$B'(x) \\geq 0$ quand $x \\leq 3$ et $B'(x) \\leq 0$ quand $x \\geq 3$.\nDonc $B$ est croissante sur $[1 ; 3]$ et décroissante sur $[3 ; 5]$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p06_q2",
            "type": "mcq",
            "prompt": "Une fonction $C$ a pour dérivée $C'(x) = (x-2)(x+5)$ sur $[0 ; 6]$. Quel est le signe de $C'(x)$ pour $x \\in [0 ; 2]$ ?",
            "options": [
              "Positif ou nul",
              "Négatif ou nul",
              "Toujours nul",
              "On ne peut pas savoir"
            ],
            "correctAnswerIndex": 1,
            "wrongHints": [
              "$x + 5$ est bien positif. Et $x - 2$, quel est son signe quand $x$ est entre $0$ et $2$ ?",
              null,
              "Sur $[0 ; 2]$, $C'(x)$ est nul seulement en $x = 2$. Essaie avec $x = 1$ : que trouves-tu ?",
              "On peut le savoir : cherche le signe de $x - 2$ sur $[0 ; 2]$, puis celui de $x + 5$."
            ],
            "explanation": "Pour $x \\in [0 ; 2]$, $x - 2 \\leq 0$ et $x + 5 > 0$ : $C'(x) \\leq 0$, donc $C$ est décroissante sur $[0 ; 2]$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "Le maximum et sa valeur",
          "stepTheme": "Le maximum et sa valeur",
          "stepBadge": "Le maximum et sa valeur",
          "paragraphText": "• $B$ est croissante sur $[1 ; 3]$ puis décroissante sur $[3 ; 5]$ : elle atteint son maximum en $x = 3$.\nCe maximum vaut $B(3) = -\\frac{27}{3} + 27 + 2 = -9 + 27 + 2 = 20$.\nLe bénéfice maximal est donc de $20$ millions de francs CFA, pour $3000$ sachets produits.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p06_q3",
            "type": "mcq",
            "prompt": "Une savonnerie produit $x$ milliers de savons par jour, avec $1 \\leq x \\leq 3$. Son bénéfice, en millions de francs CFA, est $C(x) = -x^3 + 12x + 3$. Combien de savons faut-il produire par jour pour un bénéfice maximal, et quel est ce bénéfice ?",
            "options": [
              "$1000$ savons et $14$ millions",
              "$2000$ savons et $19$ millions",
              "$3000$ savons et $12$ millions",
              "$2000$ savons et $16$ millions"
            ],
            "correctAnswerIndex": 1,
            "wrongHints": [
              "En $x = 1$, $C'(1) = 9$ est positif : le bénéfice augmente encore. Pour quelle valeur de $x$ la dérivée $C'(x) = -3x^2 + 12$ s'annule-t-elle ?",
              null,
              "En $x = 3$, $C'(3) = -15$ est négatif : le bénéfice baisse déjà. Pour quelle valeur de $x$ la dérivée $C'(x) = -3x^2 + 12$ s'annule-t-elle ?",
              "Le nombre de savons est juste. Recalcule le bénéfice en $x = 2$, sans oublier le $+ 3$ à la fin."
            ],
            "explanation": "$C'(x) = -3x^2 + 12$ s'annule en $x = 2$ : $C$ est croissante sur $[1 ; 2]$, puis décroissante sur $[2 ; 3]$. Le maximum est $C(2) = -8 + 24 + 3 = 19$ millions de francs CFA, pour $2000$ savons."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "La fonction $\\sqrt{\\frac{1-x}{1+x}}$",
          "stepTheme": "La fonction $\\sqrt{\\frac{1-x}{1+x}}$",
          "stepBadge": "La fonction $\\sqrt{\\frac{1-x}{1+x}}$",
          "paragraphText": "• Soit $f(x) = \\sqrt{\\frac{1-x}{1+x}}$. Son ensemble de définition est $D_f = ]-1 ; 1]$.\n$f$ n'est pas dérivable en $1$ : le taux d'accroissement y tend vers $-\\infty$, donc $(C)$ admet une demi-tangente verticale au point d'abscisse $1$.\n$\\lim_{x \\to -1^+} f(x) = +\\infty$ : la droite d'équation $x = -1$ est asymptote à $(C)$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p06_q4",
            "type": "fill_words",
            "prompt": "L'ensemble de définition de $f(x) = \\sqrt{\\frac{2 - x}{x + 3}}$ est ___.",
            "options": ["$]-3 ; 2]$","$[-3 ; 2]$","$]-3 ; 2[$","$\\mathbb{R} \\setminus \\{-3\\}$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Vérifie les bornes. Remplace $x$ par $-3$ dans la fraction : que vaut le bas ?",
              "Vérifie les bornes. Remplace $x$ par $2$ : la racine carrée existe-t-elle ?",
              "Tu as bien pensé au dénominateur. Mais il y a aussi une racine carrée : quel doit être le signe de la fraction ?"
            ],
            "explanation": "Il faut $x \\neq -3$ et $\\frac{2 - x}{x + 3} \\geq 0$ : le quotient est positif ou nul pour $-3 < x \\leq 2$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "Variations et bijection de $f$",
          "stepTheme": "Variations et bijection de $f$",
          "stepBadge": "Variations et bijection de $f$",
          "paragraphText": "• Pour $x \\in ]-1 ; 1[$, $f'(x) = \\frac{-1}{(1+x)^2 \\sqrt{\\frac{1-x}{1+x}}} < 0$ : $f$ est strictement décroissante sur $]-1 ; 1[$.\n$f$ est continue et strictement décroissante sur $]-1 ; 1]$, donc elle réalise une bijection de $]-1 ; 1]$ sur $[0 ; +\\infty[$.\nComme $f(0) = 1$ et $f'(0) = -1 \\neq 0$, $f^{-1}$ est dérivable en $1$ et $(f^{-1})'(1) = -1$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p06_q5",
            "type": "mcq",
            "prompt": "La fonction $g(x) = 1 + \\sqrt{\\frac{2-x}{x+3}}$ est continue et strictement décroissante sur $]-3 ; 2]$, avec $\\lim_{x \\to -3^+} g(x) = +\\infty$. Sur quel intervalle réalise-t-elle une bijection de $]-3 ; 2]$ ?",
            "options": ["Sur $[0 ; +\\infty[$","Sur $[1 ; +\\infty[$","Sur $]-3 ; 2]$","Sur $\\mathbb{R}$"],
            "correctAnswerIndex": 1,
            "wrongHints": [
              "$0$, c'est la valeur de la racine en $x = 2$. N'oublie pas le $1$ ajouté dans $g(x)$.",
              null,
              "$]-3 ; 2]$ est l'intervalle de départ. On cherche les valeurs prises par $g(x)$ : calcule $g(2)$ et sers-toi de la limite en $-3$.",
              "Une racine carrée n'est jamais négative, donc $g(x)$ ne prend pas toutes les valeurs. Quelle est la plus petite ?"
            ],
            "explanation": "$g(2) = 1 + 0 = 1$ et $\\lim_{x \\to -3^+} g(x) = +\\infty$ : $g(]-3 ; 2]) = [1 ; +\\infty[$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Maximum local ou maximum global ?",
          "stepTheme": "Maximum local ou maximum global ?",
          "stepBadge": "Maximum local ou maximum global ?",
          "paragraphText": "• Pour l'usine, le maximum est atteint en $x = 3$, à l'intérieur de l'intervalle $[1 ; 5]$ : c'est le maximum global de $B$ sur $[1 ; 5]$.\nMais un maximum local (dérivée qui s'annule en changeant de signe) n'est pas toujours le maximum global : il faut aussi comparer les valeurs aux bornes de l'intervalle.\nIci $B(1) = -\\frac{1}{3} + 9 + 2 = \\frac{32}{3} \\approx 10{,}67$ et $B(5) = -\\frac{125}{3} + 45 + 2 = \\frac{16}{3} \\approx 5{,}33$ : les deux sont inférieures à $B(3) = 20$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p06_q6",
            "type": "true_false",
            "prompt": "$f$ est croissante sur $[0 ; 2]$, décroissante sur $[2 ; 4]$, puis croissante sur $[4 ; 6]$, avec $f(0) = 1$, $f(2) = 7$, $f(4) = 3$ et $f(6) = 9$. Son maximum sur $[0 ; 6]$ est atteint en $x = 2$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : en $x = 2$, $f$ a seulement un maximum local, $7$. En comparant avec les bornes, le maximum sur $[0 ; 6]$ est $f(6) = 9$, atteint en $x = 6$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier l'optimisation",
          "stepTheme": "Retenir : relier l'optimisation",
          "stepBadge": "Retenir : relier l'optimisation",
          "paragraphText": "Pour trouver un maximum, on étudie le signe de la dérivée.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p06_relier",
            "type": "match",
            "prompt": "Bénéfice $B(x) = -\\frac{1}{3}x^3 + 9x + 2$ sur $[1 ; 5]$, et $f(x) = \\sqrt{\\frac{1 - x}{1 + x}}$ : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$B'(x)$ factorisée",
                "right": "$-(x - 3)(x + 3)$"
              },
              {
                "left": "Signe de $B'$ sur $[3 ; 5]$",
                "right": "Négatif : $B$ décroît"
              },
              {
                "left": "Maximum de $B$",
                "right": "$B(3) = 20$"
              },
              {
                "left": "Domaine de $f$",
                "right": "$]-1 ; 1]$"
              }
            ],
            "explanation": "$B'(x) = -x^2 + 9 = -(x - 3)(x + 3)$ : positive sur $[1 ; 3]$, négative sur $[3 ; 5]$. Le maximum est atteint en $3$ : $B(3) = -9 + 27 + 2 = 20$. Pour $f$, il faut $\\frac{1 - x}{1 + x} \\geq 0$ et $x \\neq -1$ : $D_f = ]-1 ; 1]$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p06_q1",
          "type": "fill_words",
          "prompt": "Pour $C(x) = -\\frac{2}{3}x^3 + 8x + 1$, la dérivée $C'(x)$ vaut ___.",
          "options": [
            "$-2x^2 + 8$",
            "$-2x^2 - 8$",
            "$-2x^3 + 8$",
            "$-\\frac{2}{3}x^2 + 8$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "$-2x^2$ est juste. Et la dérivée de $8x$ : est-elle positive ou négative ?",
            "$8$ est juste. Pour $-\\frac{2}{3}x^3$, l'exposant $3$ descend devant et la puissance baisse de $1$.",
            "La puissance a bien baissé de $1$. Mais l'exposant $3$ doit aussi descendre devant : que vaut $-\\frac{2}{3} \\times 3$ ?"
          ],
          "explanation": "$\\left(-\\frac{2}{3}x^3\\right)' = -2x^2$, $(8x)' = 8$ et $(1)' = 0$."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p06_q2",
          "type": "mcq",
          "prompt": "Une fonction $C$ a pour dérivée $C'(x) = (x-2)(x+5)$ sur $[0 ; 6]$. Quel est le signe de $C'(x)$ pour $x \\in [0 ; 2]$ ?",
          "options": [
            "Positif ou nul",
            "Négatif ou nul",
            "Toujours nul",
            "On ne peut pas savoir"
          ],
          "correctAnswerIndex": 1,
          "wrongHints": [
            "$x + 5$ est bien positif. Et $x - 2$, quel est son signe quand $x$ est entre $0$ et $2$ ?",
            null,
            "Sur $[0 ; 2]$, $C'(x)$ est nul seulement en $x = 2$. Essaie avec $x = 1$ : que trouves-tu ?",
            "On peut le savoir : cherche le signe de $x - 2$ sur $[0 ; 2]$, puis celui de $x + 5$."
          ],
          "explanation": "Pour $x \\in [0 ; 2]$, $x - 2 \\leq 0$ et $x + 5 > 0$ : $C'(x) \\leq 0$, donc $C$ est décroissante sur $[0 ; 2]$."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p06_q3",
          "type": "mcq",
          "prompt": "Une savonnerie produit $x$ milliers de savons par jour, avec $1 \\leq x \\leq 3$. Son bénéfice, en millions de francs CFA, est $C(x) = -x^3 + 12x + 3$. Combien de savons faut-il produire par jour pour un bénéfice maximal, et quel est ce bénéfice ?",
          "options": [
            "$1000$ savons et $14$ millions",
            "$2000$ savons et $19$ millions",
            "$3000$ savons et $12$ millions",
            "$2000$ savons et $16$ millions"
          ],
          "correctAnswerIndex": 1,
          "wrongHints": [
            "En $x = 1$, $C'(1) = 9$ est positif : le bénéfice augmente encore. Pour quelle valeur de $x$ la dérivée $C'(x) = -3x^2 + 12$ s'annule-t-elle ?",
            null,
            "En $x = 3$, $C'(3) = -15$ est négatif : le bénéfice baisse déjà. Pour quelle valeur de $x$ la dérivée $C'(x) = -3x^2 + 12$ s'annule-t-elle ?",
            "Le nombre de savons est juste. Recalcule le bénéfice en $x = 2$, sans oublier le $+ 3$ à la fin."
          ],
          "explanation": "$C'(x) = -3x^2 + 12$ s'annule en $x = 2$ : $C$ est croissante sur $[1 ; 2]$, puis décroissante sur $[2 ; 3]$. Le maximum est $C(2) = -8 + 24 + 3 = 19$ millions de francs CFA, pour $2000$ savons."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p06_q4",
          "type": "fill_words",
          "prompt": "L'ensemble de définition de $f(x) = \\sqrt{\\frac{2 - x}{x + 3}}$ est ___.",
          "options": ["$]-3 ; 2]$","$[-3 ; 2]$","$]-3 ; 2[$","$\\mathbb{R} \\setminus \\{-3\\}$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Vérifie les bornes. Remplace $x$ par $-3$ dans la fraction : que vaut le bas ?",
            "Vérifie les bornes. Remplace $x$ par $2$ : la racine carrée existe-t-elle ?",
            "Tu as bien pensé au dénominateur. Mais il y a aussi une racine carrée : quel doit être le signe de la fraction ?"
          ],
          "explanation": "Il faut $x \\neq -3$ et $\\frac{2 - x}{x + 3} \\geq 0$ : le quotient est positif ou nul pour $-3 < x \\leq 2$."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p06_q5",
          "type": "mcq",
          "prompt": "La fonction $g(x) = 1 + \\sqrt{\\frac{2-x}{x+3}}$ est continue et strictement décroissante sur $]-3 ; 2]$, avec $\\lim_{x \\to -3^+} g(x) = +\\infty$. Sur quel intervalle réalise-t-elle une bijection de $]-3 ; 2]$ ?",
          "options": ["Sur $[0 ; +\\infty[$","Sur $[1 ; +\\infty[$","Sur $]-3 ; 2]$","Sur $\\mathbb{R}$"],
          "correctAnswerIndex": 1,
          "wrongHints": [
            "$0$, c'est la valeur de la racine en $x = 2$. N'oublie pas le $1$ ajouté dans $g(x)$.",
            null,
            "$]-3 ; 2]$ est l'intervalle de départ. On cherche les valeurs prises par $g(x)$ : calcule $g(2)$ et sers-toi de la limite en $-3$.",
            "Une racine carrée n'est jamais négative, donc $g(x)$ ne prend pas toutes les valeurs. Quelle est la plus petite ?"
          ],
          "explanation": "$g(2) = 1 + 0 = 1$ et $\\lim_{x \\to -3^+} g(x) = +\\infty$ : $g(]-3 ; 2]) = [1 ; +\\infty[$."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p06_q6",
          "type": "true_false",
          "prompt": "$f$ est croissante sur $[0 ; 2]$, décroissante sur $[2 ; 4]$, puis croissante sur $[4 ; 6]$, avec $f(0) = 1$, $f(2) = 7$, $f(4) = 3$ et $f(6) = 9$. Son maximum sur $[0 ; 6]$ est atteint en $x = 2$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Faux : en $x = 2$, $f$ a seulement un maximum local, $7$. En comparant avec les bornes, le maximum sur $[0 ; 6]$ est $f(6) = 9$, atteint en $x = 6$."
        },
        {
          "id": "terminale_c_maths_numerique_l03_derivabilite_p06_relier",
          "type": "match",
          "prompt": "Bénéfice $B(x) = -\\frac{1}{3}x^3 + 9x + 2$ sur $[1 ; 5]$, et $f(x) = \\sqrt{\\frac{1 - x}{1 + x}}$ : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$B'(x)$ factorisée",
              "right": "$-(x - 3)(x + 3)$"
            },
            {
              "left": "Signe de $B'$ sur $[3 ; 5]$",
              "right": "Négatif : $B$ décroît"
            },
            {
              "left": "Maximum de $B$",
              "right": "$B(3) = 20$"
            },
            {
              "left": "Domaine de $f$",
              "right": "$]-1 ; 1]$"
            }
          ],
          "explanation": "$B'(x) = -x^2 + 9 = -(x - 3)(x + 3)$ : positive sur $[1 ; 3]$, négative sur $[3 ; 5]$. Le maximum est atteint en $3$ : $B(3) = -9 + 27 + 2 = 20$. Pour $f$, il faut $\\frac{1 - x}{1 + x} \\geq 0$ et $x \\neq -1$ : $D_f = ]-1 ; 1]$."
        }
      ]
    }
  ]
};
