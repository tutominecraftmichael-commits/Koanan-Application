import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Leçon 03 : Dérivabilité et étude de fonctions » (format v2 : mini-leçons de 5 à 8 étapes).
// Source : https://lyc.ecole-ci.org/course/view.php?id=2846
// Même modèle que les suites (2026-12-29) : une idée par fiche, l'exemple avant la règle ; « Essaie d'abord » (tryFirst) ;
// « Ton erreur » après la réponse sur les calculs (wrongWhy) ; même question avec d'autres nombres quand elle revient (variant) ;
// résumé en 3 lignes (notebook). Les questions ne sont écrites que dans structuredSteps (exercises est rempli au chargement).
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
      "summary": "Regarder la pente à gauche, puis à droite d'un point, et dire si la fonction est dérivable.",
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
          "stepBadge": "La pente juste à gauche",
          "stepTheme": "La pente juste à gauche",
          "stepTitle": "La pente juste à gauche",
          "paragraphText": "Prenons $f(x) = 2|x - 1|$ au point d'abscisse $1$.\nÀ gauche de $1$, $x - 1$ est négatif, donc $f(x) = 2(1 - x)$. Le taux vaut $\\frac{2(1 - x) - 0}{x - 1} = -2$.\nIl reste $-2$ quand $x$ se rapproche de $1$ par la gauche. On écrit $f_g'(1) = -2$ : c'est le nombre dérivé à gauche.",
          "tryFirst": {
            "prompt": "Pour $f(x) = 2|x - 1|$, on a $f(0) = 2$, $f(0{,}5) = 1$ et $f(1) = 0$. Juste avant $x = 1$, que fait la courbe ?",
            "options": [
              "Elle descend",
              "Elle monte",
              "Elle est plate"
            ],
            "correctAnswerIndex": 0,
            "reveal": "Les valeurs passent de $2$ à $1$, puis à $0$ : la courbe descend. Sa pente à gauche de $1$ est négative, et on peut la calculer."
          },
          "formula": {
            "name": "Nombre dérivé à gauche",
            "formula": "f_g'(x_0) = \\lim_{x \\to x_0^-} \\frac{f(x) - f(x_0)}{x - x_0}",
            "note": "La limite doit être finie. C'est la pente de la demi-tangente à gauche."
          },
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p01_q1",
            "type": "mcq",
            "prompt": "Pour $f(x) = |x - 3|$, que vaut le nombre dérivé à gauche $f_g'(3)$ ?",
            "options": [
              "$-1$",
              "$1$",
              "$0$",
              "Il n'existe pas"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "$1$, c'est le nombre dérivé à droite. À gauche de $3$, $x - 3$ est négatif : que devient alors $|x - 3|$ ?",
              "$f(3) = 0$, mais on cherche la limite du taux $\\frac{f(x) - f(3)}{x - 3}$ à gauche de $3$. Écris d'abord $|x - 3|$ sans les barres, pour $x < 3$.",
              "C'est $f'(3)$ qui n'existe pas. D'un seul côté, le taux d'accroissement a bien une limite : écris $|x - 3|$ sans les barres, pour $x < 3$."
            ],
            "explanation": "À gauche de $3$, $f(x) = 3 - x$ : le taux d'accroissement vaut $\\frac{(3 - x) - 0}{x - 3} = -1$. Sa limite quand $x$ tend vers $3^-$ est finie et vaut $-1$.",
            "wrongWhy": [
              null,
              "C'est le nombre dérivé à droite. À gauche de $3$, $|x - 3| = 3 - x$ : la pente est $-1$.",
              "$0$, c'est $f(3)$, la valeur de la fonction. Le nombre dérivé est la limite du taux, et ici il vaut $-1$.",
              "C'est $f'(3)$ qui n'existe pas. D'un seul côté, à gauche, la limite existe : elle vaut $-1$."
            ],
            "variant": {
              "prompt": "Pour $f(x) = 4|x + 2|$, que vaut le nombre dérivé à gauche $f_g'(-2)$ ?",
              "options": [
                "$-4$",
                "$4$",
                "$0$",
                "Il n'existe pas"
              ],
              "correctAnswerIndex": 0,
              "explanation": "À gauche de $-2$, $f(x) = -4(x + 2)$ : le taux vaut $\\frac{-4(x + 2) - 0}{x + 2} = -4$. Sa limite est $-4$.",
              "wrongWhy": [
                null,
                "C'est le nombre dérivé à droite. À gauche de $-2$, $|x + 2| = -(x + 2)$ : la pente est $-4$.",
                "$0$, c'est $f(-2)$, la valeur de la fonction. Le nombre dérivé est la limite du taux, et ici il vaut $-4$.",
                "C'est $f'(-2)$ qui n'existe pas. D'un seul côté, à gauche, la limite existe : elle vaut $-4$."
              ]
            }
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepBadge": "La pente juste à droite",
          "stepTheme": "La pente juste à droite",
          "stepTitle": "La pente juste à droite",
          "paragraphText": "Toujours $f(x) = 2|x - 1|$, mais à droite de $1$ : $f(x) = 2(x - 1)$.\nLe taux vaut $\\frac{2(x - 1) - 0}{x - 1} = 2$. On écrit $f_d'(1) = 2$ : c'est le nombre dérivé à droite.\nÀ gauche on avait $-2$, à droite on a $2$. La courbe fait un angle : c'est un point anguleux, et $f$ n'est pas dérivable en $1$.",
          "keyRule": "$f$ est dérivable en $x_0$ si $f_g'(x_0)$ et $f_d'(x_0)$ existent et sont égaux.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p01_q2",
            "type": "mcq",
            "prompt": "Une fonction $f$ vérifie $f_g'(1) = -1$ et $f_d'(1) = 1$. Que peut-on dire de la dérivabilité de $f$ en $1$ ?",
            "options": [
              "$f$ est dérivable en $1$ et $f'(1) = 0$",
              "$f$ est dérivable en $1$ et $f'(1) = -1$",
              "$f$ n'est pas dérivable en $1$ car $f_g'(1) \\neq f_d'(1)$",
              "$f$ n'est pas continue en $1$"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Pour être dérivable en $1$, il faut $f_g'(1) = f_d'(1)$. Ici $-1 \\neq 1$ : $f$ n'est pas dérivable en $1$ (point anguleux).",
            "variant": {
              "prompt": "Une fonction $f$ vérifie $f_g'(2) = 5$ et $f_d'(2) = 0$. Que peut-on dire de la dérivabilité de $f$ en $2$ ?",
              "options": [
                "$f$ n'est pas dérivable en $2$ car $f_g'(2) \\neq f_d'(2)$",
                "$f$ est dérivable en $2$ et $f'(2) = 5$",
                "$f$ est dérivable en $2$ et $f'(2) = 0$",
                "$f$ n'est pas continue en $2$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "Pour être dérivable en $2$, il faut le même nombre des deux côtés. Ici $5 \\neq 0$ : $f$ n'est pas dérivable en $2$ (point anguleux)."
            }
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepBadge": "Quand les deux côtés sont égaux",
          "stepTheme": "Quand les deux côtés sont égaux",
          "stepTitle": "Quand les deux côtés sont égaux",
          "paragraphText": "Soit $f(x) = x^2$ si $x < 0$ et $f(x) = x^3$ si $x \\geq 0$. On calcule le taux de chaque côté de $0$.\nÀ gauche : $\\frac{x^2}{x} = x$, qui tend vers $0$. À droite : $\\frac{x^3}{x} = x^2$, qui tend aussi vers $0$.\nLes deux côtés donnent le même nombre : $f$ est dérivable en $0$ et $f'(0) = 0$.",
          "keyRule": "Pour une fonction en deux morceaux, on calcule un taux par morceau, puis on compare les deux limites.",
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
            "explanation": "À gauche, le taux vaut $\\frac{x^2 + 3x}{x} = x + 3$, qui tend vers $3$ ; à droite, il vaut $\\frac{3x - x^3}{x} = 3 - x^2$, qui tend aussi vers $3$. Donc $f'(0) = 3$.",
            "wrongWhy": [
              null,
              "$0$, c'est $f(0)$. Le nombre dérivé vient du taux $\\frac{f(x)}{x}$, qui tend vers $3$ des deux côtés.",
              "Le terme $x^2$ donne $\\frac{x^2}{x} = x$, qui tend vers $0$, pas vers $2$. Il reste le $3$ de $3x$.",
              "Tu as ajouté le $3$ de gauche et le $3$ de droite. On ne les ajoute pas : leur valeur commune, $3$, est le nombre dérivé."
            ],
            "variant": {
              "prompt": "Pour $f(x) = 5x - x^2$ si $x < 0$ et $f(x) = 5x + x^3$ si $x \\geq 0$, le nombre dérivé $f'(0)$ vaut ___.",
              "options": [
                "$5$",
                "$0$",
                "$-1$",
                "$10$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "À gauche, le taux vaut $\\frac{5x - x^2}{x} = 5 - x$, qui tend vers $5$ ; à droite, il vaut $5 + x^2$, qui tend aussi vers $5$. Donc $f'(0) = 5$.",
              "wrongWhy": [
                null,
                "$0$, c'est $f(0)$. Le nombre dérivé vient du taux $\\frac{f(x)}{x}$, qui tend vers $5$ des deux côtés.",
                "Le terme $-x^2$ donne $\\frac{-x^2}{x} = -x$, qui tend vers $0$, pas vers $-1$. Il reste le $5$ de $5x$.",
                "Tu as ajouté le $5$ de gauche et le $5$ de droite. On ne les ajoute pas : leur valeur commune, $5$, est le nombre dérivé."
              ]
            }
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepBadge": "Quand la pente devient infinie",
          "stepTheme": "Quand la pente devient infinie",
          "stepTitle": "Quand la pente devient infinie",
          "paragraphText": "Soit $f(x) = \\sqrt{x}$ en $0$. Le taux vaut $\\frac{\\sqrt{x}}{x} = \\frac{1}{\\sqrt{x}}$.\nPour $x = 0{,}01$, il vaut $10$. Pour $x = 0{,}0001$, il vaut $100$. Il tend vers $+\\infty$.\nL'infini n'est pas un nombre : $f$ n'est pas dérivable en $0$. La courbe part à la verticale.",
          "tryFirst": {
            "prompt": "Sur la courbe de $\\sqrt{x}$, la pente entre $0$ et $x$ vaut $\\frac{1}{\\sqrt{x}}$. Que devient-elle quand $x$ se rapproche de $0$ ?",
            "options": [
              "Elle devient immense",
              "Elle devient nulle",
              "Elle se rapproche de $1$"
            ],
            "correctAnswerIndex": 0,
            "reveal": "On divise $1$ par un nombre de plus en plus petit. Pour $x = 0{,}01$, la pente vaut déjà $10$ : la courbe part presque à la verticale."
          },
          "keyRule": "Taux de limite infinie : pas de nombre dérivé, mais une demi-tangente verticale.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p01_q4",
            "type": "mcq",
            "prompt": "Pour $f(x) = 3x - 2\\sqrt{x}$, que vaut $\\lim_{x \\to 0^+} \\frac{f(x) - f(0)}{x - 0}$ et qu'en déduit-on graphiquement ?",
            "options": [
              "$0$ : demi-tangente horizontale",
              "$3$ : demi-tangente de coefficient directeur $3$",
              "$-\\infty$ : demi-tangente verticale",
              "$+\\infty$ : demi-tangente verticale"
            ],
            "correctAnswerIndex": 2,
            "wrongHints": [
              "Le taux vaut $\\frac{3x - 2\\sqrt{x}}{x} = 3 - \\frac{2}{\\sqrt{x}}$. Que devient $\\frac{2}{\\sqrt{x}}$ quand $x$ se rapproche de $0$ ?",
              "$3$ vient du terme $3x$. Dans le taux, il reste aussi $-\\frac{2\\sqrt{x}}{x}$ : simplifie-le, puis regarde ce qu'il devient près de $0$.",
              null,
              "Oui, la demi-tangente est verticale. Regarde le signe : quand $x > 0$ est très petit, $3 - \\frac{2}{\\sqrt{x}}$ est-il positif ou négatif ?"
            ],
            "explanation": "Le taux vaut $3 - \\frac{2}{\\sqrt{x}}$ et tend vers $-\\infty$ : $f$ n'est pas dérivable à droite en $0$ et la courbe admet une demi-tangente verticale au point d'abscisse $0$.",
            "wrongWhy": [
              "Tu as regardé seulement le haut, qui tend vers $0$. Mais on divise par $x$ : le taux est $3 - \\frac{2}{\\sqrt{x}}$, et il tend vers $-\\infty$.",
              "$3$ vient seulement de $3x$. Il reste $-\\frac{2}{\\sqrt{x}}$, qui tend vers $-\\infty$.",
              null,
              "La demi-tangente est bien verticale, mais le signe est faux : $-\\frac{2}{\\sqrt{x}}$ est négatif et devient immense."
            ],
            "variant": {
              "prompt": "Pour $f(x) = 5\\sqrt{x} - x$, que vaut $\\lim_{x \\to 0^+} \\frac{f(x) - f(0)}{x - 0}$ et qu'en déduit-on graphiquement ?",
              "options": [
                "$+\\infty$ : demi-tangente verticale",
                "$-\\infty$ : demi-tangente verticale",
                "$0$ : demi-tangente horizontale",
                "$-1$ : demi-tangente de coefficient directeur $-1$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "Le taux vaut $\\frac{5}{\\sqrt{x}} - 1$ et tend vers $+\\infty$ : $f$ n'est pas dérivable à droite en $0$ et la courbe admet une demi-tangente verticale.",
              "wrongWhy": [
                null,
                "La demi-tangente est bien verticale, mais le signe est faux : $\\frac{5}{\\sqrt{x}}$ est positif et devient immense.",
                "Tu as regardé seulement le haut, qui tend vers $0$. Mais on divise par $x$ : le taux est $\\frac{5}{\\sqrt{x}} - 1$, et il tend vers $+\\infty$.",
                "$-1$ vient seulement de $-x$. Il reste $\\frac{5}{\\sqrt{x}}$, qui tend vers $+\\infty$."
              ]
            }
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepBadge": "Dérivable sur tout un intervalle",
          "stepTheme": "Dérivable sur tout un intervalle",
          "stepTitle": "Dérivable sur tout un intervalle",
          "paragraphText": "$\\sqrt{x}$ existe sur $[0 ; +\\infty[$, mais elle n'est pas dérivable en $0$ : son taux y tend vers $+\\infty$.\nElle est donc dérivable sur $]0 ; +\\infty[$ : on enlève le $0$.\nLes polynômes, comme $x^2 - 3x$, sont dérivables partout, sur $\\mathbb{R}$.",
          "keyRule": "Dérivable sur $]a ; b[$ : dérivable en chaque point. Pour $[a ; b]$, on ajoute : dérivable à droite en $a$ et à gauche en $b$.",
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
            "explanation": "Il faut $x - 2 > 0$. En $2$, le taux $\\frac{\\sqrt{x - 2}}{x - 2} = \\frac{1}{\\sqrt{x - 2}}$ tend vers $+\\infty$ : pas de nombre dérivé.",
            "wrongWhy": [
              null,
              "En $2$, la fonction existe, mais elle n'est pas dérivable : son taux y tend vers $+\\infty$. On enlève le $2$.",
              "Sous la racine, $x - 2$ ne doit pas être négatif. Pour $x = 0$, la fonction n'existe même pas.",
              "C'est l'intervalle de $\\sqrt{x}$. Ici, c'est $x - 2$ qui doit être positif, donc $x > 2$."
            ],
            "variant": {
              "prompt": "La fonction $x \\mapsto \\sqrt{x + 4}$ est dérivable sur ___.",
              "options": [
                "$]-4 ; +\\infty[$",
                "$[-4 ; +\\infty[$",
                "$\\mathbb{R}$",
                "$]4 ; +\\infty[$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "Il faut $x + 4 > 0$, donc $x > -4$. En $-4$, le taux tend vers $+\\infty$ : pas de nombre dérivé.",
              "wrongWhy": [
                null,
                "En $-4$, la fonction existe, mais elle n'est pas dérivable : son taux y tend vers $+\\infty$. On enlève le $-4$.",
                "Sous la racine, $x + 4$ ne doit pas être négatif. Pour $x = -5$, la fonction n'existe même pas.",
                "Erreur de signe : $x + 4 > 0$ donne $x > -4$, et non $x > 4$."
              ]
            }
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepBadge": "Simplifier avant de passer à la limite",
          "stepTheme": "Simplifier avant de passer à la limite",
          "stepTitle": "Simplifier avant de passer à la limite",
          "paragraphText": "Soit $f(x) = 1 - x^2$ si $x < -1$ et $f(x) = \\frac{2x + 2}{x + 2}$ si $x \\geq -1$. On a $f(-1) = 0$.\nÀ gauche : $\\frac{1 - x^2}{x + 1} = \\frac{(1 - x)(1 + x)}{x + 1} = 1 - x$, qui tend vers $2$.\nÀ droite : $\\frac{2(x + 1)}{(x + 2)(x + 1)} = \\frac{2}{x + 2}$, qui tend vers $2$.\nMême nombre des deux côtés : $f$ est dérivable en $-1$ et $f'(-1) = 2$.",
          "keyRule": "On simplifie d'abord par $x - x_0$. Ensuite seulement, on remplace $x$ par $x_0$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p01_q6",
            "type": "true_false",
            "prompt": "Si une fonction $f$ vérifie $f_g'(4) = -3$ et $f_d'(4) = -3$, alors $f$ est dérivable en $4$ et $f'(4) = -3$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : les nombres dérivés à gauche et à droite en $4$ existent et sont égaux.",
            "variant": {
              "prompt": "Si une fonction $f$ vérifie $f_g'(2) = 4$ et $f_d'(2) = -4$, alors $f$ est dérivable en $2$.",
              "options": [
                "Vrai",
                "Faux"
              ],
              "correctAnswerIndex": 1,
              "explanation": "Faux : $4$ et $-4$ sont différents. La courbe monte avant $2$, puis descend après : il y a un angle."
            }
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepBadge": "Retenir : à gauche, à droite",
          "stepTheme": "Retenir : à gauche, à droite",
          "stepTitle": "Retenir : à gauche, à droite",
          "paragraphText": "Une fonction est dérivable en un point si les deux côtés donnent la même pente.\nRelie chaque situation à sa conclusion, de tête.",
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
      "exercises": [],
      "notebook": [
        "Nombre dérivé en $x_0$ : limite finie de $\\frac{f(x) - f(x_0)}{x - x_0}$ quand $x \\to x_0$.",
        "Dérivable en $x_0$ : même nombre des deux côtés, $f_g'(x_0) = f_d'(x_0)$.",
        "Nombres différents : point anguleux. Limite infinie : demi-tangente verticale."
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l03_derivabilite_p02",
      "order": 2,
      "title": "Dérivée d'une fonction composée",
      "summary": "Dériver une fonction cachée dans une autre : on dérive l'extérieur, puis on multiplie par la dérivée de l'intérieur.",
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
          "stepBadge": "Une fonction dans une autre",
          "stepTheme": "Une fonction dans une autre",
          "stepTitle": "Une fonction dans une autre",
          "paragraphText": "Dans $f(x) = (3x)^2$, l'intérieur est $3x$ et l'extérieur est le carré.\nOn dérive l'extérieur : $2 \\times 3x = 6x$. Puis on multiplie par la dérivée de l'intérieur, $3$.\nOn trouve $18x$. C'est bien la dérivée de $9x^2$, l'autre écriture de $f$.",
          "tryFirst": {
            "prompt": "$f(x) = (3x)^2$, c'est aussi $9x^2$. Quelle est sa dérivée ?",
            "options": [
              "$18x$",
              "$6x$"
            ],
            "correctAnswerIndex": 0,
            "reveal": "$(9x^2)' = 18x$. Si on dérive seulement le carré, on trouve $2 \\times 3x = 6x$ : il manque un facteur $3$. Ce $3$, c'est la dérivée de $3x$."
          },
          "formula": {
            "name": "Dérivée d'une composée",
            "formula": "(f \\circ g)'(x_0) = g'(x_0) \\times f'(g(x_0))",
            "note": "$g$ est l'intérieur, $f$ est l'extérieur. On dérive $f$ au point $g(x_0)$, pas au point $x_0$."
          },
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p02_q1",
            "type": "mcq",
            "prompt": "Soit $g(x) = x^2 + 1$ et $f(u) = \\sqrt{u}$. Que vaut $(f \\circ g)'(2)$ ?",
            "options": [
              "$\\frac{2}{\\sqrt{5}}$",
              "$\\frac{1}{2\\sqrt{5}}$",
              "$\\sqrt{2}$",
              "$4$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$(f \\circ g)'(2) = g'(2) \\times f'(g(2))$ avec $g'(2) = 4$, $g(2) = 5$ et $f'(5) = \\frac{1}{2\\sqrt{5}}$ : $4 \\times \\frac{1}{2\\sqrt{5}} = \\frac{2}{\\sqrt{5}}$.",
            "wrongWhy": [
              null,
              "Il manque le facteur $g'(2) = 4$ : la dérivée de l'intérieur.",
              "Tu as dérivé $\\sqrt{u}$ au point $2$. Il faut la dériver au point $g(2) = 5$.",
              "$4$, c'est seulement $g'(2)$. Il faut encore multiplier par $f'(5) = \\frac{1}{2\\sqrt{5}}$."
            ],
            "variant": {
              "prompt": "Soit $g(x) = x^2 + 3$ et $f(u) = \\sqrt{u}$. Que vaut $(f \\circ g)'(1)$ ?",
              "options": [
                "$\\frac{1}{2}$",
                "$\\frac{1}{4}$",
                "$1$",
                "$2$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$g'(1) = 2$, $g(1) = 4$ et $f'(4) = \\frac{1}{2\\sqrt{4}} = \\frac{1}{4}$ : $(f \\circ g)'(1) = 2 \\times \\frac{1}{4} = \\frac{1}{2}$.",
              "wrongWhy": [
                null,
                "Il manque le facteur $g'(1) = 2$ : la dérivée de l'intérieur.",
                "Tu as dérivé $\\sqrt{u}$ au point $1$. Il faut la dériver au point $g(1) = 4$.",
                "$2$, c'est seulement $g'(1)$. Il faut encore multiplier par $f'(4) = \\frac{1}{4}$."
              ]
            }
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepBadge": "Une puissance",
          "stepTheme": "Une puissance",
          "stepTitle": "Une puissance",
          "paragraphText": "Dérivons $f(x) = (x^2 - 3x + 1)^5$. L'intérieur est $u = x^2 - 3x + 1$, et $u' = 2x - 3$.\nLa puissance donne $5u^4$. On multiplie par $u'$.\n$f'(x) = 5(2x - 3)(x^2 - 3x + 1)^4$.",
          "formula": {
            "name": "Dérivée d'une puissance",
            "formula": "(u^n)' = n u' u^{n-1}"
          },
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p02_q2",
            "type": "true_false",
            "prompt": "La dérivée de $f(x) = (x^2 + 4x)^3$ est $f'(x) = 3(x^2 + 4x)^2$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : il manque la dérivée de l'intérieur, $2x + 4$ ; $f'(x) = 3(2x + 4)(x^2 + 4x)^2$.",
            "variant": {
              "prompt": "La dérivée de $f(x) = (x^2 + 1)^4$ est $f'(x) = 8x(x^2 + 1)^3$.",
              "options": [
                "Vrai",
                "Faux"
              ],
              "correctAnswerIndex": 0,
              "explanation": "Vrai : $u = x^2 + 1$ et $u' = 2x$, donc $f'(x) = 4 \\times 2x \\times (x^2 + 1)^3 = 8x(x^2 + 1)^3$."
            }
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepBadge": "Une racine",
          "stepTheme": "Une racine",
          "stepTitle": "Une racine",
          "paragraphText": "Dérivons $f(x) = \\sqrt{x^2 + 3x + 5}$. L'intérieur est $u = x^2 + 3x + 5$, et $u' = 2x + 3$.\nOn met $u'$ en haut, et deux fois la racine en bas.\n$f'(x) = \\frac{2x + 3}{2\\sqrt{x^2 + 3x + 5}}$.",
          "formula": {
            "name": "Dérivée d'une racine",
            "formula": "(\\sqrt{u})' = \\frac{u'}{2\\sqrt{u}}",
            "note": "Il faut $u > 0$."
          },
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p02_q7",
            "type": "mcq",
            "prompt": "Quelle est la dérivée de $f(x) = \\sqrt{x^2 + 6x + 10}$ ?",
            "options": [
              "$\\frac{x + 3}{\\sqrt{x^2 + 6x + 10}}$",
              "$\\frac{1}{2\\sqrt{x^2 + 6x + 10}}$",
              "$\\frac{2x + 6}{\\sqrt{x^2 + 6x + 10}}$",
              "$\\sqrt{2x + 6}$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$u = x^2 + 6x + 10$ et $u' = 2x + 6$ : $f'(x) = \\frac{2x + 6}{2\\sqrt{x^2 + 6x + 10}}$. On simplifie par $2$ : $\\frac{x + 3}{\\sqrt{x^2 + 6x + 10}}$.",
            "wrongWhy": [
              null,
              "Il manque la dérivée de l'intérieur en haut : $u' = 2x + 6$, et non $1$.",
              "Tu as oublié le $2$ du bas : on divise par $2\\sqrt{u}$. Ensuite, $\\frac{2x + 6}{2} = x + 3$.",
              "Tu as dérivé seulement sous la racine. La racine aussi se dérive : elle donne $\\frac{u'}{2\\sqrt{u}}$."
            ],
            "variant": {
              "prompt": "Quelle est la dérivée de $f(x) = \\sqrt{x^2 - 4x + 7}$ ?",
              "options": [
                "$\\frac{x - 2}{\\sqrt{x^2 - 4x + 7}}$",
                "$\\frac{1}{2\\sqrt{x^2 - 4x + 7}}$",
                "$\\frac{2x - 4}{\\sqrt{x^2 - 4x + 7}}$",
                "$\\sqrt{2x - 4}$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$u = x^2 - 4x + 7$ et $u' = 2x - 4$ : $f'(x) = \\frac{2x - 4}{2\\sqrt{x^2 - 4x + 7}} = \\frac{x - 2}{\\sqrt{x^2 - 4x + 7}}$.",
              "wrongWhy": [
                null,
                "Il manque la dérivée de l'intérieur en haut : $u' = 2x - 4$, et non $1$.",
                "Tu as oublié le $2$ du bas : on divise par $2\\sqrt{u}$. Ensuite, $\\frac{2x - 4}{2} = x - 2$.",
                "Tu as dérivé seulement sous la racine. La racine aussi se dérive : elle donne $\\frac{u'}{2\\sqrt{u}}$."
              ]
            }
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepBadge": "Un sinus ou un cosinus",
          "stepTheme": "Un sinus ou un cosinus",
          "stepTitle": "Un sinus ou un cosinus",
          "paragraphText": "Dérivons $f(x) = \\cos(x^2)$. L'intérieur est $x^2$, et sa dérivée est $2x$.\nLe cosinus se transforme en $-\\sin$. On garde $x^2$ à l'intérieur.\n$f'(x) = -2x\\sin(x^2)$.",
          "formula": {
            "name": "Cosinus et sinus",
            "formula": "(\\cos u)' = -u' \\sin u",
            "note": "Pour le sinus, pas de signe moins : $(\\sin u)' = u' \\cos u$. Pour la tangente : $(\\tan u)' = u'(1 + \\tan^2 u)$."
          },
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p02_q3",
            "type": "fill_words",
            "prompt": "La dérivée de $f(x) = \\sin(3x^2)$ est $f'(x)$ = ___.",
            "options": [
              "$6x \\cos(3x^2)$",
              "$\\cos(3x^2)$",
              "$-6x \\cos(3x^2)$",
              "$6x \\sin(3x^2)$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$(\\sin u)' = u' \\cos u$ avec $u = 3x^2$ et $u' = 6x$.",
            "wrongWhy": [
              null,
              "Il manque la dérivée de l'intérieur : $(3x^2)' = 6x$.",
              "Le signe moins, c'est pour le cosinus : $(\\cos u)' = -u' \\sin u$. Pour le sinus, il n'y en a pas.",
              "Le sinus se transforme en cosinus : $(\\sin u)' = u' \\cos u$."
            ],
            "variant": {
              "prompt": "La dérivée de $f(x) = \\cos(5x^2)$ est $f'(x)$ = ___.",
              "options": [
                "$-10x \\sin(5x^2)$",
                "$-\\sin(5x^2)$",
                "$10x \\sin(5x^2)$",
                "$-10x \\cos(5x^2)$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$(\\cos u)' = -u' \\sin u$ avec $u = 5x^2$ et $u' = 10x$.",
              "wrongWhy": [
                null,
                "Il manque la dérivée de l'intérieur : $(5x^2)' = 10x$.",
                "Il manque le signe moins : $(\\cos u)' = -u' \\sin u$.",
                "Le cosinus se transforme en sinus : $(\\cos u)' = -u' \\sin u$."
              ]
            }
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepBadge": "Un sinus dans un sinus",
          "stepTheme": "Un sinus dans un sinus",
          "stepTitle": "Un sinus dans un sinus",
          "paragraphText": "Dans $f(x) = \\sin(\\sin x)$, l'intérieur est $\\sin x$. Sa dérivée est $\\cos x$.\nL'extérieur donne $\\cos(\\sin x)$ : on ne touche pas à l'intérieur.\nOn multiplie : $f'(x) = \\cos x \\times \\cos(\\sin x)$.",
          "keyRule": "L'intérieur reste intact, et sa dérivée vient devant, en facteur.",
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
              "Il manque un facteur. Dans $(\\sin u)' = u' \\cos u$, on a ici $u = \\cos x$ : que vaut $u'$ ?",
              "Le facteur $\\cos(\\cos x)$ est juste. Revois $u'$ : quelle est la dérivée de $\\cos x$ ? Attention au signe.",
              "C'est la dérivée de l'intérieur. Il manque la dérivée du sinus de l'extérieur, calculée en $\\cos x$."
            ],
            "explanation": "$(\\sin u)' = u' \\cos u$ avec $u = \\cos x$ et $u' = -\\sin x$.",
            "wrongWhy": [
              null,
              "Il manque la dérivée de l'intérieur : $(\\cos x)' = -\\sin x$.",
              "Erreur de signe : la dérivée de $\\cos x$ est $-\\sin x$.",
              "C'est seulement la dérivée de l'intérieur. Il faut encore multiplier par $\\cos(\\cos x)$."
            ],
            "variant": {
              "prompt": "La dérivée de $f(x) = \\cos(\\sin x)$ est $f'(x)$ = ___.",
              "options": [
                "$-\\cos x \\times \\sin(\\sin x)$",
                "$-\\sin(\\sin x)$",
                "$\\cos x \\times \\sin(\\sin x)$",
                "$\\cos x$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$(\\cos u)' = -u' \\sin u$ avec $u = \\sin x$ et $u' = \\cos x$.",
              "wrongWhy": [
                null,
                "Il manque la dérivée de l'intérieur : $(\\sin x)' = \\cos x$.",
                "Il manque le signe moins : la dérivée de $\\cos u$ est $-u' \\sin u$.",
                "C'est seulement la dérivée de l'intérieur. Il faut encore multiplier par $-\\sin(\\sin x)$."
              ]
            }
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepBadge": "Une expression fois sa racine",
          "stepTheme": "Une expression fois sa racine",
          "stepTitle": "Une expression fois sa racine",
          "paragraphText": "Soit $f(x) = (4x - 1)\\sqrt{4x - 1}$ : une expression multipliée par sa propre racine.\nPour $u > 0$, $u\\sqrt{u} = u^{\\frac{3}{2}}$. Donc $f(x) = (4x - 1)^{\\frac{3}{2}}$.\nOn dérive comme une puissance : $f'(x) = \\frac{3}{2} \\times 4 \\times (4x - 1)^{\\frac{1}{2}} = 6\\sqrt{4x - 1}$.",
          "keyRule": "$u\\sqrt{u} = u^{\\frac{3}{2}}$ : la règle de la puissance marche aussi avec un exposant en fraction.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p02_q4",
            "type": "mcq",
            "prompt": "Pour $f(x) = (2x+5)\\sqrt{2x+5}$ et $x > -\\frac{5}{2}$, que vaut $f'(x)$ ?",
            "options": [
              "$2\\sqrt{2x+5}$",
              "$3\\sqrt{2x+5}$",
              "$\\frac{3}{2}\\sqrt{2x+5}$",
              "$6\\sqrt{2x+5}$"
            ],
            "correctAnswerIndex": 1,
            "explanation": "$f(x) = (2x+5)^{\\frac{3}{2}}$ donc $f'(x) = \\frac{3}{2} \\times 2 \\times (2x+5)^{\\frac{1}{2}} = 3\\sqrt{2x+5}$.",
            "wrongWhy": [
              "$2$ est seulement la dérivée de $2x + 5$. Il faut aussi l'exposant $\\frac{3}{2}$ devant : $\\frac{3}{2} \\times 2 = 3$.",
              null,
              "Il manque la dérivée de l'intérieur : $(2x + 5)' = 2$, donc $\\frac{3}{2} \\times 2 = 3$.",
              "Tu as pris $3$ au lieu de $\\frac{3}{2}$ : l'exposant est $\\frac{3}{2}$, donc $\\frac{3}{2} \\times 2 = 3$."
            ],
            "variant": {
              "prompt": "Pour $f(x) = (6x + 1)\\sqrt{6x + 1}$ et $x > -\\frac{1}{6}$, que vaut $f'(x)$ ?",
              "options": [
                "$9\\sqrt{6x + 1}$",
                "$6\\sqrt{6x + 1}$",
                "$\\frac{3}{2}\\sqrt{6x + 1}$",
                "$18\\sqrt{6x + 1}$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$f(x) = (6x + 1)^{\\frac{3}{2}}$ donc $f'(x) = \\frac{3}{2} \\times 6 \\times (6x + 1)^{\\frac{1}{2}} = 9\\sqrt{6x + 1}$.",
              "wrongWhy": [
                null,
                "$6$ est seulement la dérivée de $6x + 1$. Il faut aussi l'exposant $\\frac{3}{2}$ devant : $\\frac{3}{2} \\times 6 = 9$.",
                "Il manque la dérivée de l'intérieur : $(6x + 1)' = 6$, donc $\\frac{3}{2} \\times 6 = 9$.",
                "Tu as pris $3$ au lieu de $\\frac{3}{2}$ : l'exposant est $\\frac{3}{2}$, donc $\\frac{3}{2} \\times 6 = 9$."
              ]
            }
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "exemple",
          "stepBadge": "Un quotient avec une racine",
          "stepTheme": "Un quotient avec une racine",
          "stepTitle": "Un quotient avec une racine",
          "paragraphText": "Soit $f(x) = \\frac{x}{\\sqrt{x^2 + 1}}$. En haut, $u = x$ et $u' = 1$. En bas, $v = \\sqrt{x^2 + 1}$ et $v' = \\frac{x}{\\sqrt{x^2 + 1}}$.\n$u'v - uv' = \\sqrt{x^2 + 1} - \\frac{x^2}{\\sqrt{x^2 + 1}} = \\frac{(x^2 + 1) - x^2}{\\sqrt{x^2 + 1}} = \\frac{1}{\\sqrt{x^2 + 1}}$.\nOn divise par $v^2 = x^2 + 1$ : $f'(x) = \\frac{1}{(x^2 + 1)\\sqrt{x^2 + 1}}$.",
          "formula": {
            "name": "Dérivée d'un quotient",
            "formula": "\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}"
          },
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p02_q5",
            "type": "mcq",
            "prompt": "Que vaut la dérivée de $f(x) = \\frac{x}{\\sqrt{x^2+4}}$ ?",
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
            "explanation": "En dérivant le quotient et en réduisant au même dénominateur, le numérateur devient $(x^2+4) - x^2 = 4$ : $f'(x) = \\frac{4}{(x^2+4)\\sqrt{x^2+4}}$.",
            "wrongWhy": [
              "Tu as dérivé seulement le haut. C'est un quotient : on calcule $\\frac{u'v - uv'}{v^2}$.",
              null,
              "Le bas est juste. Mais en haut, $(x^2 + 4) - x^2 = 4$, et non $1$.",
              "Tu as gardé seulement $v^2$ en bas et $1$ en haut. Le calcul de $u'v - uv'$ donne $\\frac{4}{\\sqrt{x^2 + 4}}$."
            ],
            "variant": {
              "prompt": "Que vaut la dérivée de $f(x) = \\frac{x}{\\sqrt{x^2 + 9}}$ ?",
              "options": [
                "$\\frac{9}{(x^2 + 9)\\sqrt{x^2 + 9}}$",
                "$\\frac{1}{\\sqrt{x^2 + 9}}$",
                "$\\frac{1}{(x^2 + 9)\\sqrt{x^2 + 9}}$",
                "$\\frac{1}{x^2 + 9}$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$u'v - uv' = \\frac{(x^2 + 9) - x^2}{\\sqrt{x^2 + 9}} = \\frac{9}{\\sqrt{x^2 + 9}}$. On divise par $v^2 = x^2 + 9$ : $f'(x) = \\frac{9}{(x^2 + 9)\\sqrt{x^2 + 9}}$.",
              "wrongWhy": [
                null,
                "Tu as dérivé seulement le haut. C'est un quotient : on calcule $\\frac{u'v - uv'}{v^2}$.",
                "Le bas est juste. Mais en haut, $(x^2 + 9) - x^2 = 9$, et non $1$.",
                "Tu as gardé seulement $v^2$ en bas et $1$ en haut. Le calcul de $u'v - uv'$ donne $\\frac{9}{\\sqrt{x^2 + 9}}$."
              ]
            }
          }
        },
        {
          "stepNumber": 8,
          "stepKind": "methode",
          "stepBadge": "Retenir : les dérivées composées",
          "stepTheme": "Retenir : les dérivées composées",
          "stepTitle": "Retenir : les dérivées composées",
          "paragraphText": "On dérive l'extérieur, puis on multiplie par la dérivée de l'intérieur.\nRelie chaque fonction à sa dérivée, de tête.",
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
      "exercises": [],
      "notebook": [
        "Composée : dérivée de l'extérieur × dérivée de l'intérieur ($u'$).",
        "$(u^n)' = n u' u^{n-1}$ et $(\\sqrt{u})' = \\frac{u'}{2\\sqrt{u}}$ avec $u > 0$.",
        "$(\\sin u)' = u' \\cos u$ et $(\\cos u)' = -u' \\sin u$."
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l03_derivabilite_p03",
      "order": 3,
      "title": "Dérivabilité de la bijection réciproque et dérivées successives",
      "summary": "Dériver une réciproque sans connaître sa formule, puis dériver une fonction plusieurs fois de suite.",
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
          "stepBadge": "La réciproque inverse la pente",
          "stepTheme": "La réciproque inverse la pente",
          "stepTitle": "La réciproque inverse la pente",
          "paragraphText": "Soit $f(x) = x^2$ pour $x > 0$. Sa réciproque est la racine carrée.\n$f(3) = 9$ et $f'(3) = 6$ : la pente de $f$ en $3$ est $6$.\nPour la racine, en $9$, la pente est $\\frac{1}{2\\sqrt{9}} = \\frac{1}{6}$. C'est l'inverse.",
          "tryFirst": {
            "prompt": "Une droite a pour pente $2$ : quand $x$ avance de $1$, $y$ monte de $2$. On échange $x$ et $y$. Quelle est la nouvelle pente ?",
            "options": [
              "$\\frac{1}{2}$",
              "$2$",
              "$-2$"
            ],
            "correctAnswerIndex": 0,
            "reveal": "Maintenant, il faut avancer de $2$ pour monter de $1$ : la pente est $\\frac{1}{2}$. Échanger $x$ et $y$, c'est justement passer à la réciproque."
          },
          "formula": {
            "name": "Dérivée de la réciproque",
            "formula": "(f^{-1})'(y_0) = \\frac{1}{f'(x_0)}",
            "note": "Avec $y_0 = f(x_0)$ et $f'(x_0) \\neq 0$. $f$ est dérivable et strictement monotone."
          },
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p03_q1",
            "type": "fill_words",
            "prompt": "Si $f(x_0) = y_0$ et $f'(x_0) = 4$, alors $(f^{-1})'(y_0)$ vaut ___.",
            "options": [
              "$\\frac{1}{4}$",
              "$4$",
              "$-4$",
              "$0$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$(f^{-1})'(y_0) = \\frac{1}{f'(x_0)} = \\frac{1}{4}$.",
            "wrongWhy": [
              null,
              "$4$, c'est la pente de $f$. Pour la réciproque, on prend l'inverse : $\\frac{1}{4}$.",
              "Tu as pris l'opposé de $4$. Il faut son inverse : $\\frac{1}{4}$.",
              "L'inverse d'un nombre n'est jamais $0$. L'inverse de $4$ est $\\frac{1}{4}$."
            ],
            "variant": {
              "prompt": "Si $f(x_0) = y_0$ et $f'(x_0) = -5$, alors $(f^{-1})'(y_0)$ vaut ___.",
              "options": [
                "$-\\frac{1}{5}$",
                "$-5$",
                "$5$",
                "$\\frac{1}{5}$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$(f^{-1})'(y_0) = \\frac{1}{f'(x_0)} = \\frac{1}{-5} = -\\frac{1}{5}$.",
              "wrongWhy": [
                null,
                "$-5$, c'est la pente de $f$. Pour la réciproque, on prend l'inverse : $-\\frac{1}{5}$.",
                "Tu as pris l'opposé de $-5$. Il faut son inverse : $-\\frac{1}{5}$.",
                "Tu as bien pris l'inverse, mais perdu le signe : l'inverse d'un nombre négatif est négatif."
              ]
            }
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "methode",
          "stepBadge": "Chercher d'abord l'antécédent",
          "stepTheme": "Chercher d'abord l'antécédent",
          "stepTitle": "Chercher d'abord l'antécédent",
          "paragraphText": "Soit $g(x) = x^2 - x$ sur $]-\\infty ; \\frac{1}{2}]$. On cherche $(g^{-1})'(2)$.\nQuel $x$ donne $2$ ? On résout $x^2 - x = 2$ : dans l'intervalle, c'est $x = -1$.\nOn dérive : $g'(x) = 2x - 1$, donc $g'(-1) = -3$.\nOn inverse : $(g^{-1})'(2) = -\\frac{1}{3}$.",
          "keyRule": "On dérive au point $x_0$, l'antécédent. Jamais au point $y_0$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p03_q7",
            "type": "mcq",
            "prompt": "Soit $g(x) = x^2 + 2x$ sur $[-1 ; +\\infty[$. Que vaut $(g^{-1})'(8)$ ?",
            "options": [
              "$\\frac{1}{6}$",
              "$\\frac{1}{18}$",
              "$6$",
              "$\\frac{1}{8}$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$g(2) = 4 + 4 = 8$ : l'antécédent de $8$ est $2$. $g'(x) = 2x + 2$, donc $g'(2) = 6$ et $(g^{-1})'(8) = \\frac{1}{6}$.",
            "wrongHints": [
              null,
              "Tu as calculé $g'(8)$. Mais ici, $8$ est une image : quel nombre $x$ de $[-1 ; +\\infty[$ donne $g(x) = 8$ ?",
              "Tu as trouvé la pente de $g$ au bon endroit. Que faut-il faire de ce nombre pour la réciproque ?",
              "Tu as pris l'inverse de $8$, qui est une image. C'est une dérivée qu'il faut inverser : celle de $g$, mais en quel point ?"
            ],
            "wrongWhy": [
              null,
              "Tu as dérivé au point $8$ : $2 \\times 8 + 2 = 18$. Il faut dériver à l'antécédent de $8$, qui est $2$.",
              "$6$, c'est $g'(2)$, la pente de $g$. Il reste à l'inverser : $\\frac{1}{6}$.",
              "Tu as inversé $8$. C'est la dérivée $g'(2) = 6$ qu'on inverse."
            ],
            "variant": {
              "prompt": "Soit $g(x) = x^2 - 2x$ sur $[1 ; +\\infty[$. Que vaut $(g^{-1})'(15)$ ?",
              "options": [
                "$\\frac{1}{8}$",
                "$\\frac{1}{28}$",
                "$8$",
                "$\\frac{1}{15}$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$g(5) = 25 - 10 = 15$ : l'antécédent de $15$ est $5$. $g'(x) = 2x - 2$, donc $g'(5) = 8$ et $(g^{-1})'(15) = \\frac{1}{8}$.",
              "wrongWhy": [
                null,
                "Tu as dérivé au point $15$ : $2 \\times 15 - 2 = 28$. Il faut dériver à l'antécédent de $15$, qui est $5$.",
                "$8$, c'est $g'(5)$, la pente de $g$. Il reste à l'inverser : $\\frac{1}{8}$.",
                "Tu as inversé $15$. C'est la dérivée $g'(5) = 8$ qu'on inverse."
              ]
            }
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "piege",
          "stepBadge": "Quand la pente est nulle",
          "stepTheme": "Quand la pente est nulle",
          "stepTitle": "Quand la pente est nulle",
          "paragraphText": "Soit $f(x) = x^3$. En $0$, sa dérivée est nulle : la tangente est horizontale.\nOn échange $x$ et $y$ : l'horizontale devient verticale. La réciproque n'a pas de nombre dérivé en $0$.\nLe calcul le dit aussi : $\\frac{1}{0}$ n'existe pas.",
          "keyRule": "Avant d'inverser, on vérifie que $f'(x_0) \\neq 0$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p03_q8",
            "type": "true_false",
            "prompt": "Une bijection dérivable $f$ vérifie $f(2) = 5$ et $f'(2) = 0$. Alors $f^{-1}$ est dérivable en $5$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : $5$ est l'image de $2$, où la pente de $f$ est nulle. On ne peut pas diviser par $0$ : $f^{-1}$ n'est pas dérivable en $5$.",
            "variant": {
              "prompt": "Une bijection dérivable $f$ vérifie $f(1) = 7$ et $f'(1) = 2$. Alors $(f^{-1})'(7) = \\frac{1}{2}$.",
              "options": [
                "Vrai",
                "Faux"
              ],
              "correctAnswerIndex": 0,
              "explanation": "Vrai : $7$ est l'image de $1$, et $f'(1) = 2$ n'est pas nul. On inverse la pente : $(f^{-1})'(7) = \\frac{1}{2}$."
            }
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepBadge": "La dérivée de Arctan",
          "stepTheme": "La dérivée de Arctan",
          "stepTitle": "La dérivée de Arctan",
          "paragraphText": "$\\text{Arctan}$ est la réciproque de $\\tan$ sur $]-\\frac{\\pi}{2} ; \\frac{\\pi}{2}[$.\nLa dérivée de $\\tan$ est $1 + \\tan^2$. On l'inverse, à l'antécédent.\nSi $y = \\text{Arctan}(x)$, alors $\\tan y = x$. La dérivée vaut $\\frac{1}{1 + \\tan^2 y} = \\frac{1}{1 + x^2}$.",
          "formula": {
            "name": "Dérivée de Arctan",
            "formula": "\\text{Arctan}'(x) = \\frac{1}{1 + x^2}",
            "note": "Vraie pour tout nombre réel $x$."
          },
          "konanTip": "À connaître aussi : si $x > 0$, $\\text{Arctan}(x) + \\text{Arctan}\\left(\\frac{1}{x}\\right) = \\frac{\\pi}{2}$. Si $x < 0$, on trouve $-\\frac{\\pi}{2}$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p03_q3",
            "type": "mcq",
            "prompt": "Soit $\\varphi$ la réciproque de $\\tan$ sur $]-\\frac{\\pi}{2} ; \\frac{\\pi}{2}[$. Que vaut $\\varphi'(2)$ ?",
            "options": [
              "$\\frac{1}{5}$",
              "$5$",
              "$\\frac{1}{3}$",
              "$-\\frac{1}{3}$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "$5 = 1 + 2^2$ : c'est la dérivée de $\\tan$ au bon endroit. Que faut-il faire de ce nombre pour la réciproque ?",
              "Attention au carré : la dérivée de $\\tan$ est $1 + \\tan^2$, et ici $\\tan(\\varphi(2)) = 2$.",
              "$\\varphi'(x) = \\frac{1}{1 + \\tan^2(\\varphi(x))}$ : un carré plus $1$ ne peut pas être négatif. Que vaut $\\tan(\\varphi(2))$ ?"
            ],
            "explanation": "$\\varphi'(x) = \\frac{1}{1 + \\tan^2(\\varphi(x))} = \\frac{1}{1 + x^2}$, donc $\\varphi'(2) = \\frac{1}{1 + 4} = \\frac{1}{5}$.",
            "wrongWhy": [
              null,
              "$5$, c'est $1 + 2^2$. Il reste à l'inverser : $\\frac{1}{5}$.",
              "Tu as oublié le carré : en bas, on a $1 + 2^2 = 5$, et non $1 + 2 = 3$.",
              "Le signe est un plus : en bas, on a $1 + 2^2 = 5$, et non $1 - 2^2 = -3$."
            ],
            "variant": {
              "prompt": "Soit $\\varphi$ la réciproque de $\\tan$ sur $]-\\frac{\\pi}{2} ; \\frac{\\pi}{2}[$. Que vaut $\\varphi'(3)$ ?",
              "options": [
                "$\\frac{1}{10}$",
                "$10$",
                "$\\frac{1}{4}$",
                "$-\\frac{1}{8}$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$\\varphi'(x) = \\frac{1}{1 + x^2}$, donc $\\varphi'(3) = \\frac{1}{1 + 9} = \\frac{1}{10}$.",
              "wrongWhy": [
                null,
                "$10$, c'est $1 + 3^2$. Il reste à l'inverser : $\\frac{1}{10}$.",
                "Tu as oublié le carré : en bas, on a $1 + 3^2 = 10$, et non $1 + 3 = 4$.",
                "Le signe est un plus : en bas, on a $1 + 3^2 = 10$, et non $1 - 3^2 = -8$."
              ]
            }
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "definition",
          "stepBadge": "Dériver plusieurs fois",
          "stepTheme": "Dériver plusieurs fois",
          "stepTitle": "Dériver plusieurs fois",
          "paragraphText": "Soit $f(x) = x^3 - 2x^2 + 3$. On dérive : $f'(x) = 3x^2 - 4x$.\nOn dérive encore : $f''(x) = 6x - 4$. C'est la dérivée seconde.\nEt encore : $f^{(3)}(x) = 6$, puis $f^{(4)}(x) = 0$.",
          "keyRule": "$f^{(n)}$ veut dire : on a dérivé $n$ fois. Ce n'est pas une puissance.",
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
            "explanation": "$f'(x) = 6x^2 - 10x + 1$, puis $f''(x) = 12x - 10$.",
            "wrongWhy": [
              null,
              "C'est $f'(x)$, la dérivée première. Il faut dériver encore une fois.",
              "Tu as dérivé une fois de trop : $12$, c'est la dérivée troisième.",
              "Tu as dérivé quatre fois. La dérivée seconde s'arrête après deux fois : $12x - 10$."
            ],
            "variant": {
              "prompt": "Pour $f(x) = x^3 + 4x^2 - 7x$, la dérivée seconde $f''(x)$ vaut ___.",
              "options": [
                "$6x + 8$",
                "$3x^2 + 8x - 7$",
                "$6$",
                "$0$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$f'(x) = 3x^2 + 8x - 7$, puis $f''(x) = 6x + 8$.",
              "wrongWhy": [
                null,
                "C'est $f'(x)$, la dérivée première. Il faut dériver encore une fois.",
                "Tu as dérivé une fois de trop : $6$, c'est la dérivée troisième.",
                "Tu as dérivé quatre fois. La dérivée seconde s'arrête après deux fois : $6x + 8$."
              ]
            }
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepBadge": "Le cosinus tourne en rond",
          "stepTheme": "Le cosinus tourne en rond",
          "stepTitle": "Le cosinus tourne en rond",
          "paragraphText": "On dérive $\\cos x$ plusieurs fois : on trouve $-\\sin x$, puis $-\\cos x$, puis $\\sin x$, puis de nouveau $\\cos x$.\nToutes les $4$ dérivations, on revient au départ.\nChaque dérivation ajoute $\\frac{\\pi}{2}$ : par exemple, $-\\sin x = \\cos\\left(x + \\frac{\\pi}{2}\\right)$.",
          "tryFirst": {
            "prompt": "On dérive $\\cos x$, puis on dérive encore, et encore… Au bout de combien de fois retrouve-t-on $\\cos x$ ?",
            "options": [
              "$4$ fois",
              "$2$ fois",
              "Jamais"
            ],
            "correctAnswerIndex": 0,
            "reveal": "$\\cos x$ donne $-\\sin x$, puis $-\\cos x$, puis $\\sin x$, puis $\\cos x$. Au bout de $4$ fois, on est revenu au départ."
          },
          "formula": {
            "name": "Dérivée d'ordre n du cosinus",
            "formula": "\\cos^{(n)}(x) = \\cos\\left(x + n\\frac{\\pi}{2}\\right)",
            "note": "On la démontre par récurrence sur $n$."
          },
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p03_q9",
            "type": "mcq",
            "prompt": "On dérive $10$ fois la fonction $x \\mapsto \\cos x$. Qu'obtient-on ?",
            "options": [
              "$-\\cos x$",
              "$\\cos x$",
              "$-\\sin x$",
              "$\\sin x$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "On revient à $\\cos x$ toutes les $4$ dérivations, donc après $8$. Il en reste $2$ : $-\\sin x$, puis $-\\cos x$.",
            "wrongWhy": [
              null,
              "On retrouve $\\cos x$ après $8$ dérivations, pas après $10$. Il en reste $2$ à faire.",
              "C'est le résultat après $9$ dérivations. Il en manque une.",
              "C'est le résultat après $11$ dérivations : une de trop."
            ],
            "variant": {
              "prompt": "On dérive $7$ fois la fonction $x \\mapsto \\cos x$. Qu'obtient-on ?",
              "options": [
                "$\\sin x$",
                "$-\\cos x$",
                "$\\cos x$",
                "$-\\sin x$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "Après $4$ dérivations, on retrouve $\\cos x$. Il en reste $3$ : $-\\sin x$, puis $-\\cos x$, puis $\\sin x$.",
              "wrongWhy": [
                null,
                "C'est le résultat après $6$ dérivations. Il en manque une.",
                "C'est le résultat après $8$ dérivations : une de trop.",
                "C'est le résultat après $5$ dérivations. Il en manque deux."
              ]
            }
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepBadge": "Retenir : réciproque et dérivées successives",
          "stepTheme": "Retenir : réciproque et dérivées successives",
          "stepTitle": "Retenir : réciproque et dérivées successives",
          "paragraphText": "Pour la réciproque, on inverse une dérivée, prise à l'antécédent.\nRelie chaque élément à ce qui lui correspond, de tête.",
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
      "exercises": [],
      "notebook": [
        "Réciproque : $(f^{-1})'(y_0) = \\frac{1}{f'(x_0)}$ avec $f(x_0) = y_0$ et $f'(x_0) \\neq 0$.",
        "On cherche d'abord $x_0$, l'antécédent de $y_0$. Exemple : $\\text{Arctan}'(x) = \\frac{1}{1 + x^2}$.",
        "Dérivée seconde $f''$ : on dérive deux fois. $\\cos^{(n)}(x) = \\cos\\left(x + n\\frac{\\pi}{2}\\right)$."
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l03_derivabilite_p04",
      "order": 4,
      "title": "Inégalités des accroissements finis",
      "summary": "Encadrer une différence entre deux images sans la calculer, grâce à un encadrement de la dérivée.",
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
          "stepBadge": "Une vitesse entre deux bornes",
          "stepTheme": "Une vitesse entre deux bornes",
          "stepTitle": "Une vitesse entre deux bornes",
          "paragraphText": "Un taxi roule $2$ heures, toujours entre $50$ et $80$ km/h. Il parcourt entre $2 \\times 50 = 100$ km et $2 \\times 80 = 160$ km.\nLa dérivée, c'est la vitesse d'une fonction. Si on l'encadre, on encadre aussi ce que la fonction a gagné.\nIl suffit de multiplier les deux bornes par la durée.",
          "tryFirst": {
            "prompt": "Un taxi roule pendant $2$ heures, toujours entre $50$ et $80$ km/h. Quelle distance a-t-il parcourue ?",
            "options": [
              "Entre $100$ et $160$ km",
              "Entre $50$ et $80$ km",
              "Exactement $130$ km"
            ],
            "correctAnswerIndex": 0,
            "reveal": "Au plus lent : $2 \\times 50 = 100$ km. Au plus rapide : $2 \\times 80 = 160$ km. On ne connaît pas la distance exacte, mais on peut l'encadrer."
          },
          "formula": {
            "name": "Inégalité des accroissements finis",
            "formula": "m \\leq f'(x) \\leq M \\Rightarrow m(b - a) \\leq f(b) - f(a) \\leq M(b - a)",
            "note": "$f$ est dérivable sur $[a ; b]$, avec $a < b$."
          },
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p04_q1",
            "type": "fill_words",
            "prompt": "Sur $[a ; b]$, on a $2 \\leq f'(x) \\leq 5$ et $b - a = 3$. On en déduit ___.",
            "options": [
              "$6 \\leq f(b) - f(a) \\leq 15$",
              "$2 \\leq f(b) - f(a) \\leq 5$",
              "$5 \\leq f(b) - f(a) \\leq 8$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$2(b - a) \\leq f(b) - f(a) \\leq 5(b - a)$ avec $b - a = 3$.",
            "wrongWhy": [
              null,
              "Tu as gardé les bornes de $f'$. Il faut les multiplier par la longueur $b - a = 3$.",
              "Tu as ajouté $3$ aux bornes. Il faut multiplier : $2 \\times 3 = 6$ et $5 \\times 3 = 15$."
            ],
            "variant": {
              "prompt": "Sur $[a ; b]$, on a $-1 \\leq f'(x) \\leq 4$ et $b - a = 2$. On en déduit ___.",
              "options": [
                "$-2 \\leq f(b) - f(a) \\leq 8$",
                "$-1 \\leq f(b) - f(a) \\leq 4$",
                "$1 \\leq f(b) - f(a) \\leq 6$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$-1(b - a) \\leq f(b) - f(a) \\leq 4(b - a)$ avec $b - a = 2$.",
              "wrongWhy": [
                null,
                "Tu as gardé les bornes de $f'$. Il faut les multiplier par la longueur $b - a = 2$.",
                "Tu as ajouté $2$ aux bornes. Il faut multiplier : $-1 \\times 2 = -2$ et $4 \\times 2 = 8$."
              ]
            }
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepBadge": "Encadrer $\\sqrt{19} - \\sqrt{17}$",
          "stepTheme": "Encadrer $\\sqrt{19} - \\sqrt{17}$",
          "stepTitle": "Encadrer $\\sqrt{19} - \\sqrt{17}$",
          "paragraphText": "Avec $f(x) = \\sqrt{x}$ sur $[17 ; 19]$, la différence $\\sqrt{19} - \\sqrt{17}$ est $f(19) - f(17)$.\n$f'(x) = \\frac{1}{2\\sqrt{x}}$. Plus $x$ est grand, plus $f'(x)$ est petit : $\\frac{1}{2\\sqrt{19}} \\leq f'(x) \\leq \\frac{1}{2\\sqrt{17}}$.\nLa longueur est $19 - 17 = 2$. On multiplie : $\\frac{1}{\\sqrt{19}} \\leq \\sqrt{19} - \\sqrt{17} \\leq \\frac{1}{\\sqrt{17}}$.",
          "keyRule": "Trois gestes : choisir $f$, encadrer $f'$, multiplier par la longueur de l'intervalle.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p04_q2",
            "type": "mcq",
            "prompt": "En appliquant l'inégalité des accroissements finis à $f(x) = \\sqrt{x}$ sur $[29 ; 33]$, quel encadrement de $\\sqrt{33} - \\sqrt{29}$ obtient-on ?",
            "options": [
              "$\\frac{2}{\\sqrt{33}} \\leq \\sqrt{33} - \\sqrt{29} \\leq \\frac{2}{\\sqrt{29}}$",
              "$\\frac{2}{\\sqrt{29}} \\leq \\sqrt{33} - \\sqrt{29} \\leq \\frac{2}{\\sqrt{33}}$",
              "$\\frac{1}{\\sqrt{33}} \\leq \\sqrt{33} - \\sqrt{29} \\leq \\frac{1}{\\sqrt{29}}$",
              "$1 \\leq \\sqrt{33} - \\sqrt{29} \\leq 2$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Ce sont les bons nombres, mais dans quel ordre ? Compare $\\sqrt{29}$ et $\\sqrt{33}$, puis leurs inverses.",
              "L'ordre est bon. Vérifie la longueur de l'intervalle $[29 ; 33]$ : par quel nombre faut-il multiplier $\\frac{1}{2\\sqrt{33}}$ et $\\frac{1}{2\\sqrt{29}}$ ?",
              "$\\sqrt{29}$ et $\\sqrt{33}$ sont tous les deux entre $5$ et $6$ : leur différence est plus petite que $1$. Encadre $f'(x) = \\frac{1}{2\\sqrt{x}}$ sur $[29 ; 33]$."
            ],
            "explanation": "Sur $[29 ; 33]$, $\\frac{1}{2\\sqrt{33}} \\leq f'(x) \\leq \\frac{1}{2\\sqrt{29}}$. On multiplie par la longueur $33 - 29 = 4$ : $\\frac{2}{\\sqrt{33}} \\leq \\sqrt{33} - \\sqrt{29} \\leq \\frac{2}{\\sqrt{29}}$.",
            "wrongWhy": [
              null,
              "Les bornes sont à l'envers : $\\sqrt{33}$ est plus grand que $\\sqrt{29}$, donc $\\frac{2}{\\sqrt{33}}$ est le plus petit des deux.",
              "La longueur de $[29 ; 33]$ est $4$, pas $2$ : $\\frac{1}{2\\sqrt{33}} \\times 4 = \\frac{2}{\\sqrt{33}}$.",
              "$\\sqrt{29}$ et $\\sqrt{33}$ sont tous les deux entre $5$ et $6$ : leur différence est plus petite que $1$."
            ],
            "variant": {
              "prompt": "En appliquant l'inégalité des accroissements finis à $f(x) = \\sqrt{x}$ sur $[20 ; 26]$, quel encadrement de $\\sqrt{26} - \\sqrt{20}$ obtient-on ?",
              "options": [
                "$\\frac{3}{\\sqrt{26}} \\leq \\sqrt{26} - \\sqrt{20} \\leq \\frac{3}{\\sqrt{20}}$",
                "$\\frac{3}{\\sqrt{20}} \\leq \\sqrt{26} - \\sqrt{20} \\leq \\frac{3}{\\sqrt{26}}$",
                "$\\frac{1}{\\sqrt{26}} \\leq \\sqrt{26} - \\sqrt{20} \\leq \\frac{1}{\\sqrt{20}}$",
                "$1 \\leq \\sqrt{26} - \\sqrt{20} \\leq 2$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "Sur $[20 ; 26]$, $\\frac{1}{2\\sqrt{26}} \\leq f'(x) \\leq \\frac{1}{2\\sqrt{20}}$. On multiplie par la longueur $26 - 20 = 6$ : $\\frac{3}{\\sqrt{26}} \\leq \\sqrt{26} - \\sqrt{20} \\leq \\frac{3}{\\sqrt{20}}$.",
              "wrongWhy": [
                null,
                "Les bornes sont à l'envers : $\\sqrt{26}$ est plus grand que $\\sqrt{20}$, donc $\\frac{3}{\\sqrt{26}}$ est le plus petit des deux.",
                "La longueur de $[20 ; 26]$ est $6$, pas $2$ : $\\frac{1}{2\\sqrt{26}} \\times 6 = \\frac{3}{\\sqrt{26}}$.",
                "$\\sqrt{26} \\approx 5{,}1$ et $\\sqrt{20} \\approx 4{,}5$ : leur différence est plus petite que $1$."
              ]
            }
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepBadge": "La version avec valeur absolue",
          "stepTheme": "La version avec valeur absolue",
          "stepTitle": "La version avec valeur absolue",
          "paragraphText": "Si une vitesse ne dépasse jamais $4$ m/s, dans un sens ou dans l'autre, alors en $3$ secondes on se déplace de $12$ m au plus.\nPour une fonction : si $|f'(x)| \\leq 4$, alors $|f(4) - f(1)| \\leq 4 \\times |4 - 1| = 12$.",
          "formula": {
            "name": "Avec la valeur absolue",
            "formula": "|f'(x)| \\leq M \\Rightarrow |f(b) - f(a)| \\leq M|b - a|",
            "note": "Vrai pour tous les nombres $a$ et $b$ de l'intervalle."
          },
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p04_q3",
            "type": "fill_words",
            "prompt": "Si $|f'(x)| \\leq 2$ sur $\\mathbb{R}$, alors $|f(5) - f(2)|$ est inférieur ou égal à ___.",
            "options": [
              "$6$",
              "$2$",
              "$10$",
              "$3$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$|f(5) - f(2)| \\leq 2 \\times |5 - 2| = 6$.",
            "wrongWhy": [
              null,
              "$2$ borne la dérivée. Il faut encore multiplier par la distance entre $2$ et $5$, qui est $3$.",
              "Tu as multiplié $2$ par $5$. C'est la distance entre $2$ et $5$ qui compte : $5 - 2 = 3$.",
              "$3$, c'est la distance entre $2$ et $5$. Il reste à multiplier par $2$."
            ],
            "variant": {
              "prompt": "Si $|f'(x)| \\leq 5$ sur $\\mathbb{R}$, alors $|f(7) - f(3)|$ est inférieur ou égal à ___.",
              "options": [
                "$20$",
                "$5$",
                "$35$",
                "$4$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$|f(7) - f(3)| \\leq 5 \\times |7 - 3| = 20$.",
              "wrongWhy": [
                null,
                "$5$ borne la dérivée. Il faut encore multiplier par la distance entre $3$ et $7$, qui est $4$.",
                "Tu as multiplié $5$ par $7$. C'est la distance entre $3$ et $7$ qui compte : $7 - 3 = 4$.",
                "$4$, c'est la distance entre $3$ et $7$. Il reste à multiplier par $5$."
              ]
            }
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepBadge": "Le cosinus ne va jamais trop vite",
          "stepTheme": "Le cosinus ne va jamais trop vite",
          "stepTitle": "Le cosinus ne va jamais trop vite",
          "paragraphText": "Soit $f(t) = \\cos t$. Sa dérivée est $-\\sin t$, toujours entre $-1$ et $1$ : $|f'(t)| \\leq 1$.\nDonc, pour tous $x$ et $y$ : $|\\cos x - \\cos y| \\leq |x - y|$.\nDeux cosinus ne sont jamais plus éloignés que les nombres de départ.",
          "keyRule": "$M$ est le plus grand nombre que $|f'|$ peut atteindre. On le cherche en premier.",
          "konanTip": "On dit aussi que le cosinus est $1$-lipschitzien : c'est le nom de cette propriété.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p04_q4",
            "type": "mcq",
            "prompt": "En appliquant l'inégalité des accroissements finis à $f(t) = \\sin(3t)$, quelle majoration obtient-on pour $|\\sin(3x) - \\sin(3y)|$ ?",
            "options": [
              "$|\\sin(3x) - \\sin(3y)| \\leq |x - y|$",
              "$|\\sin(3x) - \\sin(3y)| \\leq 3|x - y|$",
              "$|\\sin(3x) - \\sin(3y)| \\leq 3|x + y|$",
              "$|\\sin(3x) - \\sin(3y)| \\leq 1$"
            ],
            "correctAnswerIndex": 1,
            "explanation": "$f'(t) = 3\\cos(3t)$, donc $|f'(t)| \\leq 3$ pour tout $t$. On en déduit $|\\sin(3x) - \\sin(3y)| \\leq 3|x - y|$.",
            "wrongWhy": [
              "Il manque le $3$ : la dérivée de $\\sin(3t)$ est $3\\cos(3t)$, qui peut aller jusqu'à $3$.",
              null,
              "C'est la distance entre $x$ et $y$ qui compte : $|x - y|$, et non $|x + y|$.",
              "C'est faux : deux sinus peuvent être écartés de $2$, par exemple $1$ et $-1$."
            ],
            "variant": {
              "prompt": "En appliquant l'inégalité des accroissements finis à $f(t) = \\cos(5t)$, quelle majoration obtient-on pour $|\\cos(5x) - \\cos(5y)|$ ?",
              "options": [
                "$|\\cos(5x) - \\cos(5y)| \\leq 5|x - y|$",
                "$|\\cos(5x) - \\cos(5y)| \\leq |x - y|$",
                "$|\\cos(5x) - \\cos(5y)| \\leq 5|x + y|$",
                "$|\\cos(5x) - \\cos(5y)| \\leq 1$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$f'(t) = -5\\sin(5t)$, donc $|f'(t)| \\leq 5$ pour tout $t$. On en déduit $|\\cos(5x) - \\cos(5y)| \\leq 5|x - y|$.",
              "wrongWhy": [
                null,
                "Il manque le $5$ : la dérivée de $\\cos(5t)$ est $-5\\sin(5t)$, qui peut aller jusqu'à $5$.",
                "C'est la distance entre $x$ et $y$ qui compte : $|x - y|$, et non $|x + y|$.",
                "C'est faux : deux cosinus peuvent être écartés de $2$, par exemple $1$ et $-1$."
              ]
            }
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "methode",
          "stepBadge": "Encadrer une image",
          "stepTheme": "Encadrer une image",
          "stepTitle": "Encadrer une image",
          "paragraphText": "On sait que $|k'(x)| < 0{,}2$ sur $[0 ; 10]$, et que $k(0) = 7$. Où se trouve $k(10)$ ?\nL'écart est plus petit que $0{,}2 \\times 10 = 2$.\n$k(10)$ est donc à moins de $2$ de $7$ : entre $5$ et $9$.",
          "keyRule": "On part de la valeur connue. On retire, puis on ajoute $M(b - a)$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p04_q5",
            "type": "mcq",
            "prompt": "$k$ est dérivable sur $[1 ; 5]$, $|k'(x)| < 0{,}5$ pour tout $x$ de $[1 ; 5]$ et $k(1) = 3$. Dans quel intervalle se trouve $k(5)$ ?",
            "options": [
              "$]1 ; 5[$",
              "$]2{,}5 ; 3{,}5[$",
              "$]3 ; 5[$",
              "$]-1 ; 7[$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Tu as ajouté et retiré $0{,}5$. Il faut d'abord multiplier $0{,}5$ par la longueur de l'intervalle $[1 ; 5]$.",
              "On connaît $|k'(x)|$, pas le signe de $k'(x)$ : $k$ peut monter, mais elle peut aussi descendre.",
              "Trop large : tu as pris un écart de $4$ autour de $3$. Recalcule $0{,}5 \\times (5 - 1)$."
            ],
            "explanation": "Inégalité des accroissements finis : $|k(5) - k(1)| < 0{,}5 \\times (5 - 1) = 2$, donc $3 - 2 < k(5) < 3 + 2$.",
            "wrongWhy": [
              null,
              "Tu as ajouté et retiré $0{,}5$. L'écart possible est $0{,}5 \\times 4 = 2$.",
              "$k$ peut aussi descendre : on connaît $|k'(x)|$, pas son signe. Il faut aussi retirer $2$.",
              "Tu as pris un écart de $4$, la longueur de l'intervalle. Il faut la multiplier par $0{,}5$ : l'écart est $2$."
            ],
            "variant": {
              "prompt": "$k$ est dérivable sur $[2 ; 8]$, $|k'(x)| < 0{,}5$ pour tout $x$ de $[2 ; 8]$ et $k(2) = 10$. Dans quel intervalle se trouve $k(8)$ ?",
              "options": [
                "$]7 ; 13[$",
                "$]9{,}5 ; 10{,}5[$",
                "$]10 ; 13[$",
                "$]4 ; 16[$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "Inégalité des accroissements finis : $|k(8) - k(2)| < 0{,}5 \\times (8 - 2) = 3$, donc $10 - 3 < k(8) < 10 + 3$.",
              "wrongWhy": [
                null,
                "Tu as ajouté et retiré $0{,}5$. L'écart possible est $0{,}5 \\times 6 = 3$.",
                "$k$ peut aussi descendre : on connaît $|k'(x)|$, pas son signe. Il faut aussi retirer $3$.",
                "Tu as pris un écart de $6$, la longueur de l'intervalle. Il faut la multiplier par $0{,}5$ : l'écart est $3$."
              ]
            }
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepBadge": "Un encadrement, pas une valeur",
          "stepTheme": "Un encadrement, pas une valeur",
          "stepTitle": "Un encadrement, pas une valeur",
          "paragraphText": "Pour $\\sqrt{19} - \\sqrt{17}$, on trouve un nombre entre $0{,}229$ et $0{,}243$ environ.\nLa calculatrice donne environ $0{,}236$ : c'est bien entre les deux.\nL'inégalité ne dit pas où exactement. Elle donne deux bornes, et c'est tout.",
          "keyRule": "« Inférieur ou égal » ne veut pas dire « égal ».",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p04_q7",
            "type": "true_false",
            "prompt": "Si $|f'(x)| \\leq 3$ sur $\\mathbb{R}$, alors $f(4) - f(0) = 12$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : on sait seulement que $|f(4) - f(0)| \\leq 3 \\times 4 = 12$. La différence peut valoir $12$, mais aussi $5$, $0$ ou $-12$.",
            "variant": {
              "prompt": "Si $|f'(x)| \\leq 2$ sur $\\mathbb{R}$, alors $f(5) - f(0)$ ne peut pas dépasser $10$.",
              "options": [
                "Vrai",
                "Faux"
              ],
              "correctAnswerIndex": 0,
              "explanation": "Vrai : $|f(5) - f(0)| \\leq 2 \\times 5 = 10$. La différence reste entre $-10$ et $10$, sans qu'on connaisse sa valeur exacte."
            }
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepBadge": "Retenir : les accroissements finis",
          "stepTheme": "Retenir : les accroissements finis",
          "stepTitle": "Retenir : les accroissements finis",
          "paragraphText": "Encadrer la dérivée, c'est encadrer la différence entre deux images.\nRelie chaque hypothèse à sa conséquence, de tête.",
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
      "exercises": [],
      "notebook": [
        "Si $m \\leq f' \\leq M$ sur $[a ; b]$, alors $m(b - a) \\leq f(b) - f(a) \\leq M(b - a)$.",
        "Si $|f'| \\leq M$ sur $I$, alors $|f(b) - f(a)| \\leq M|b - a|$.",
        "Méthode : encadrer $f'$, puis multiplier par la longueur $b - a$. On n'a pas la valeur exacte."
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l03_derivabilite_p05",
      "order": 5,
      "title": "Étude de fonctions : variations et asymptotes",
      "summary": "Passer du signe de la dérivée aux variations, trouver les asymptotes et reconnaître une demi-tangente verticale.",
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
        "conclusion": "$f$ a un minimum local, $f(-\\frac{1}{2}) = -\\frac{1}{4}$, et un maximum local, $f(\\frac{1}{4}) = \\frac{1}{4}$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "methode",
          "stepBadge": "Le plan d'une étude",
          "stepTheme": "Le plan d'une étude",
          "stepTitle": "Le plan d'une étude",
          "paragraphText": "D'abord, où la fonction existe et ses limites. Ensuite, sa dérivée et le signe de cette dérivée. Enfin, le tableau, les asymptotes et le tracé.\nExemple : $f(x) = x^2 + x$ a pour dérivée $2x + 1$. Elle s'annule en $-\\frac{1}{2}$.\nAvant $-\\frac{1}{2}$, la dérivée est négative : $f$ descend. Après, elle est positive : $f$ monte.",
          "keyRule": "$f' > 0$ : $f$ monte. $f' < 0$ : $f$ descend.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p05_q7",
            "type": "mcq",
            "prompt": "Soit $f(x) = 6\\sqrt{x} - x$ pour $x > 0$. On trouve $f'(x) = \\frac{3 - \\sqrt{x}}{\\sqrt{x}}$. Sur quel intervalle $f$ est-elle croissante ?",
            "options": [
              "$]0 ; 9]$",
              "$[9 ; +\\infty[$",
              "$]0 ; 3]$",
              "$]0 ; +\\infty[$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$f'(x)$ a le signe de $3 - \\sqrt{x}$ : positif quand $\\sqrt{x} \\leq 3$, donc quand $x \\leq 9$. $f$ est croissante sur $]0 ; 9]$.",
            "wrongWhy": [
              null,
              "C'est là que $f$ descend. Essaie $x = 16$ : $f'(16) = \\frac{3 - 4}{4}$ est négatif.",
              "$3 - \\sqrt{x} = 0$ donne $\\sqrt{x} = 3$. Il reste à mettre au carré : $x = 9$.",
              "La dérivée change de signe. Pour $x = 16$, $f'(16) = \\frac{3 - 4}{4}$ est négatif."
            ],
            "variant": {
              "prompt": "Soit $f(x) = 4\\sqrt{x} - x$ pour $x > 0$. On trouve $f'(x) = \\frac{2 - \\sqrt{x}}{\\sqrt{x}}$. Sur quel intervalle $f$ est-elle décroissante ?",
              "options": [
                "$[4 ; +\\infty[$",
                "$]0 ; 4]$",
                "$[2 ; +\\infty[$",
                "$]0 ; +\\infty[$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$f'(x)$ a le signe de $2 - \\sqrt{x}$ : négatif quand $\\sqrt{x} \\geq 2$, donc quand $x \\geq 4$. $f$ est décroissante sur $[4 ; +\\infty[$.",
              "wrongWhy": [
                null,
                "C'est là que $f$ monte. Essaie $x = 1$ : $f'(1) = \\frac{2 - 1}{1}$ est positif.",
                "$2 - \\sqrt{x} = 0$ donne $\\sqrt{x} = 2$. Il reste à mettre au carré : $x = 4$.",
                "La dérivée change de signe. Pour $x = 1$, $f'(1) = \\frac{2 - 1}{1}$ est positif."
              ]
            }
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepBadge": "Une droite que la courbe finit par suivre",
          "stepTheme": "Une droite que la courbe finit par suivre",
          "stepTitle": "Une droite que la courbe finit par suivre",
          "paragraphText": "Soit $h(x) = x + \\sqrt{|x^2 - 1|}$. Quand $x$ est très grand, $\\sqrt{x^2 - 1}$ est presque égal à $x$.\nDonc $h(x)$ est presque égal à $2x$, et $h(x) - 2x$ tend vers $0$.\nLa droite d'équation $y = 2x$ est asymptote à la courbe en $+\\infty$.\nEn $-\\infty$, $h(x)$ tend vers $0$ : c'est l'axe des abscisses qui est asymptote.",
          "tryFirst": {
            "prompt": "Quand $x$ est très grand, par exemple $x = 100$, à quoi $\\sqrt{x^2 - 1}$ est-il presque égal ?",
            "options": [
              "À $x$",
              "À $x - 1$",
              "À $x^2$"
            ],
            "correctAnswerIndex": 0,
            "reveal": "Pour $x = 100$, $\\sqrt{9\\ 999} \\approx 99{,}995$. Le $-1$ ne compte presque plus : il reste $\\sqrt{x^2} = x$."
          },
          "keyRule": "$y = ax + b$ est asymptote en $+\\infty$ si $f(x) - (ax + b)$ tend vers $0$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p05_q2",
            "type": "fill_words",
            "prompt": "Pour $h(x) = 3x + \\sqrt{x^2 + 1}$, la droite asymptote à la courbe en $+\\infty$ a pour équation ___.",
            "options": [
              "$y = 4x$",
              "$y = 3x$",
              "$y = 2x$",
              "$y = x$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Le terme $\\sqrt{x^2 + 1}$ ne disparaît pas. Quand $x$ est très grand, de quelle expression simple est-il proche ?",
              "$2x$, ce serait du côté de $-\\infty$, où $\\sqrt{x^2 + 1}$ est proche de $-x$. Et du côté de $+\\infty$ ?",
              "$x$, c'est ce que donne $\\sqrt{x^2 + 1}$ toute seule en $+\\infty$. N'oublie pas le terme $3x$."
            ],
            "explanation": "Pour $x > 0$ grand, $\\sqrt{x^2 + 1} - x = \\frac{1}{\\sqrt{x^2+1} + x} \\to 0$, donc $h(x) - 4x \\to 0$.",
            "wrongWhy": [
              null,
              "Tu as oublié la racine : elle ne disparaît pas, elle est presque égale à $x$. On trouve $3x + x = 4x$.",
              "$2x$, c'est en $-\\infty$ : là, $\\sqrt{x^2 + 1}$ est presque égal à $-x$. En $+\\infty$, on trouve $3x + x = 4x$.",
              "$x$, c'est seulement la racine. Il faut lui ajouter $3x$."
            ],
            "variant": {
              "prompt": "Pour $h(x) = 5x + \\sqrt{x^2 + 3}$, la droite asymptote à la courbe en $+\\infty$ a pour équation ___.",
              "options": [
                "$y = 6x$",
                "$y = 5x$",
                "$y = 4x$",
                "$y = x$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "Pour $x > 0$ grand, $\\sqrt{x^2 + 3} - x = \\frac{3}{\\sqrt{x^2 + 3} + x} \\to 0$, donc $h(x) - 6x \\to 0$.",
              "wrongWhy": [
                null,
                "Tu as oublié la racine : elle ne disparaît pas, elle est presque égale à $x$. On trouve $5x + x = 6x$.",
                "$4x$, c'est en $-\\infty$ : là, $\\sqrt{x^2 + 3}$ est presque égal à $-x$. En $+\\infty$, on trouve $5x + x = 6x$.",
                "$x$, c'est seulement la racine. Il faut lui ajouter $5x$."
              ]
            }
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepBadge": "Quand la racine s'annule",
          "stepTheme": "Quand la racine s'annule",
          "stepTitle": "Quand la racine s'annule",
          "paragraphText": "Toujours $h(x) = x + \\sqrt{|x^2 - 1|}$. Sous la racine, $x^2 - 1$ s'annule en $-1$ et en $1$.\nPrès de $1$, le taux contient $\\frac{\\sqrt{|x^2 - 1|}}{x - 1}$, qui devient immense.\nLa courbe a donc des demi-tangentes verticales aux points d'abscisses $-1$ et $1$.",
          "keyRule": "On cherche où l'expression sous la racine s'annule, puis on y calcule la limite du taux.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p05_q3",
            "type": "true_false",
            "prompt": "Pour $h(x) = x + \\sqrt{|x^2 - 4|}$, la courbe admet des demi-tangentes verticales aux points d'abscisses $-2$ et $2$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : $x^2 - 4$ s'annule en $-2$ et en $2$, et le taux d'accroissement de $h$ y tend vers l'infini.",
            "variant": {
              "prompt": "Pour $h(x) = x + \\sqrt{x^2 + 4}$, la courbe admet une demi-tangente verticale au point d'abscisse $2$.",
              "options": [
                "Vrai",
                "Faux"
              ],
              "correctAnswerIndex": 1,
              "explanation": "Faux : $x^2 + 4$ ne s'annule jamais. $h$ est dérivable en tout point, donc sa courbe n'a aucune demi-tangente verticale."
            }
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepBadge": "Une tangente qui se répète",
          "stepTheme": "Une tangente qui se répète",
          "stepTitle": "Une tangente qui se répète",
          "paragraphText": "Soit $f(x) = \\tan\\left(\\frac{\\pi}{2}x\\right)$. Elle n'existe pas en $1$, en $3$, en $-1$… : tous les $2$.\nLes droites $x = 1$, $x = 3$, $x = -1$… sont des asymptotes verticales. La période est $2$.\n$f'(x) = \\frac{\\pi}{2}\\left(1 + \\tan^2\\left(\\frac{\\pi}{2}x\\right)\\right)$ est toujours positive : $f$ monte sur $[0 ; 1[$.",
          "formula": {
            "name": "Dérivée de la tangente",
            "formula": "(\\tan u)' = u'(1 + \\tan^2 u)"
          },
          "konanTip": "L'ensemble de définition s'écrit $\\mathbb{R} \\setminus \\{1 + 2k, k \\in \\mathbb{Z}\\}$ : tous les réels, sauf les nombres impairs.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p05_q4",
            "type": "mcq",
            "prompt": "Pour $f(x) = \\tan(3x)$, que vaut $f'(x)$ ?",
            "options": [
              "$3(1 + \\tan^2(3x))$",
              "$1 + \\tan^2(3x)$",
              "$3\\tan(3x)$",
              "$3$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Avec $(\\tan u)' = u'(1 + \\tan^2 u)$ et $u = 3x$, $u' = 3$ : $f'(x) = 3(1 + \\tan^2(3x))$.",
            "wrongWhy": [
              null,
              "Il manque la dérivée de l'intérieur : $(3x)' = 3$.",
              "Le $3$ est juste, mais la dérivée de $\\tan$ est $1 + \\tan^2$, et non $\\tan$.",
              "$3$ est seulement la dérivée de $3x$. Il faut encore multiplier par $1 + \\tan^2(3x)$."
            ],
            "variant": {
              "prompt": "Pour $f(x) = \\tan(5x)$, que vaut $f'(x)$ ?",
              "options": [
                "$5(1 + \\tan^2(5x))$",
                "$1 + \\tan^2(5x)$",
                "$5\\tan(5x)$",
                "$5$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "Avec $(\\tan u)' = u'(1 + \\tan^2 u)$ et $u = 5x$, $u' = 5$ : $f'(x) = 5(1 + \\tan^2(5x))$.",
              "wrongWhy": [
                null,
                "Il manque la dérivée de l'intérieur : $(5x)' = 5$.",
                "Le $5$ est juste, mais la dérivée de $\\tan$ est $1 + \\tan^2$, et non $\\tan$.",
                "$5$ est seulement la dérivée de $5x$. Il faut encore multiplier par $1 + \\tan^2(5x)$."
              ]
            }
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepBadge": "Des variations à la réciproque",
          "stepTheme": "Des variations à la réciproque",
          "stepTitle": "Des variations à la réciproque",
          "paragraphText": "$h(x) = x + \\sqrt{|x^2 - 1|}$ est continue et strictement décroissante sur $]-\\infty ; -1]$. Elle part de près de $0$ et arrive à $h(-1) = -1$.\nC'est donc une bijection de $]-\\infty ; -1]$ sur $[-1 ; 0[$. On l'appelle $k$.\nOn a $k(-\\sqrt{2}) = 1 - \\sqrt{2}$ et $k'(-\\sqrt{2}) = 1 - \\sqrt{2}$, qui n'est pas nul.\nOn inverse : $(k^{-1})'(1 - \\sqrt{2}) = \\frac{1}{1 - \\sqrt{2}} = -1 - \\sqrt{2}$.",
          "keyRule": "Continue et strictement monotone sur un intervalle : c'est une bijection de cet intervalle sur l'ensemble de ses images.",
          "konanTip": "Pour enlever une racine en bas, on multiplie en haut et en bas par la quantité conjuguée.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p05_q5",
            "type": "mcq",
            "prompt": "Une bijection dérivable $k$ vérifie $k(\\sqrt{3}) = 1$ et $k'(\\sqrt{3}) = \\sqrt{3} - 2$. Que vaut $(k^{-1})'(1)$ ?",
            "options": [
              "$\\sqrt{3} - 2$",
              "$-2 - \\sqrt{3}$",
              "$2 + \\sqrt{3}$",
              "$\\frac{1}{\\sqrt{3}}$"
            ],
            "correctAnswerIndex": 1,
            "wrongHints": [
              "$\\sqrt{3} - 2$, c'est $k'(\\sqrt{3})$, la dérivée de $k$. Que faut-il faire de ce nombre pour obtenir la dérivée de $k^{-1}$ ?",
              null,
              "Tu y es presque : vérifie le signe. $k'(\\sqrt{3}) = \\sqrt{3} - 2$ est négatif ; et son inverse ?",
              "Calcule l'inverse de $k'(\\sqrt{3}) = \\sqrt{3} - 2$. Pour enlever la racine du bas, multiplie en haut et en bas par $\\sqrt{3} + 2$."
            ],
            "explanation": "$(k^{-1})'(1) = \\frac{1}{k'(\\sqrt{3})} = \\frac{1}{\\sqrt{3} - 2} = \\frac{\\sqrt{3} + 2}{3 - 4} = -2 - \\sqrt{3}$.",
            "wrongWhy": [
              "C'est $k'(\\sqrt{3})$, la pente de $k$. Pour la réciproque, il reste à l'inverser.",
              null,
              "Erreur de signe : $\\sqrt{3} - 2$ est négatif, donc son inverse est négatif aussi.",
              "Tu as inversé $\\sqrt{3}$, qui est l'antécédent. C'est la dérivée $\\sqrt{3} - 2$ qu'on inverse."
            ],
            "variant": {
              "prompt": "Une bijection dérivable $k$ vérifie $k(\\sqrt{5}) = 3$ et $k'(\\sqrt{5}) = \\sqrt{5} + 2$. Que vaut $(k^{-1})'(3)$ ?",
              "options": [
                "$\\sqrt{5} - 2$",
                "$\\sqrt{5} + 2$",
                "$2 - \\sqrt{5}$",
                "$\\frac{1}{\\sqrt{5}}$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$(k^{-1})'(3) = \\frac{1}{k'(\\sqrt{5})} = \\frac{1}{\\sqrt{5} + 2} = \\frac{\\sqrt{5} - 2}{5 - 4} = \\sqrt{5} - 2$.",
              "wrongWhy": [
                null,
                "C'est $k'(\\sqrt{5})$, la pente de $k$. Pour la réciproque, il reste à l'inverser.",
                "Erreur de signe : $\\sqrt{5} + 2$ est positif, donc son inverse est positif aussi.",
                "Tu as inversé $\\sqrt{5}$, qui est l'antécédent. C'est la dérivée $\\sqrt{5} + 2$ qu'on inverse."
              ]
            }
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepBadge": "Continue ne veut pas dire dérivable",
          "stepTheme": "Continue ne veut pas dire dérivable",
          "stepTitle": "Continue ne veut pas dire dérivable",
          "paragraphText": "Soit $f(x) = x^2 + x$ si $x < 0$ et $f(x) = \\sqrt{x} - x$ si $x \\geq 0$.\nEn $0$, les deux morceaux se rejoignent à la valeur $0$ : $f$ est continue.\nÀ gauche, le taux $x + 1$ tend vers $1$. À droite, $\\frac{1}{\\sqrt{x}} - 1$ tend vers $+\\infty$ : $f$ n'est pas dérivable en $0$.",
          "tryFirst": {
            "prompt": "Une courbe se trace sans lever le crayon, mais elle fait un angle. À l'endroit de l'angle, que peut-on dire de la fonction ?",
            "options": [
              "Elle est continue, mais pas dérivable",
              "Elle est dérivable, mais pas continue",
              "Elle est continue et dérivable"
            ],
            "correctAnswerIndex": 0,
            "reveal": "On ne lève pas le crayon : elle est continue. Mais la pente change d'un coup : elle n'est pas dérivable à cet endroit."
          },
          "keyRule": "Dérivable entraîne continue. L'inverse est faux.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p05_q6",
            "type": "mcq",
            "prompt": "La fonction $f$ définie par $f(x) = x^2 - 2x$ si $x < 0$ et $f(x) = x^3$ si $x \\geq 0$ est continue en $0$. Est-elle dérivable en $0$ ?",
            "options": [
              "Oui, car elle est continue",
              "Non, car $f_g'(0) = -2$ et $f_d'(0) = 0$",
              "Oui, avec $f'(0) = 0$",
              "Non, car elle n'est pas continue"
            ],
            "correctAnswerIndex": 1,
            "explanation": "À gauche, le taux vaut $x - 2$ et tend vers $-2$ ; à droite, il vaut $x^2$ et tend vers $0$. Comme $-2 \\neq 0$, $f$ est continue en $0$ sans y être dérivable.",
            "wrongWhy": [
              "Être continue ne suffit pas : il faut la même pente des deux côtés. Ici, $-2$ à gauche et $0$ à droite.",
              null,
              "$0$, c'est seulement la pente à droite. À gauche, elle vaut $-2$.",
              "Les deux morceaux se rejoignent bien à la valeur $0$. Ce sont les pentes, $-2$ et $0$, qui sont différentes."
            ],
            "variant": {
              "prompt": "La fonction $f$ définie par $f(x) = x^2 + 5x$ si $x < 0$ et $f(x) = x^4$ si $x \\geq 0$ est continue en $0$. Est-elle dérivable en $0$ ?",
              "options": [
                "Non, car $f_g'(0) = 5$ et $f_d'(0) = 0$",
                "Oui, car elle est continue",
                "Oui, avec $f'(0) = 0$",
                "Non, car elle n'est pas continue"
              ],
              "correctAnswerIndex": 0,
              "explanation": "À gauche, le taux vaut $x + 5$ et tend vers $5$ ; à droite, il vaut $x^3$ et tend vers $0$. Comme $5 \\neq 0$, $f$ est continue en $0$ sans y être dérivable.",
              "wrongWhy": [
                null,
                "Être continue ne suffit pas : il faut la même pente des deux côtés. Ici, $5$ à gauche et $0$ à droite.",
                "$0$, c'est seulement la pente à droite. À gauche, elle vaut $5$.",
                "Les deux morceaux se rejoignent bien à la valeur $0$. Ce sont les pentes, $5$ et $0$, qui sont différentes."
              ]
            }
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepBadge": "Retenir : l'étude d'une fonction",
          "stepTheme": "Retenir : l'étude d'une fonction",
          "stepTitle": "Retenir : l'étude d'une fonction",
          "paragraphText": "Une étude fait apparaître les variations, les asymptotes et les demi-tangentes.\nRelie chaque élément à ce qui lui correspond, de tête.",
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
      "exercises": [],
      "notebook": [
        "Ordre : ensemble de définition, limites, dérivée et signe, tableau, asymptotes, tracé.",
        "$y = ax + b$ est asymptote en $+\\infty$ si $f(x) - (ax + b) \\to 0$.",
        "Dérivable entraîne continue. L'inverse est faux (point anguleux)."
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l03_derivabilite_p06",
      "order": 6,
      "title": "Optimisation : le bénéfice maximal de l'usine",
      "summary": "Trouver la production qui donne le plus grand bénéfice : dériver, étudier le signe, comparer les valeurs.",
      "conceptExplanation": "Situation : une usine produit entre $1000$ et $5000$ sachets de poudre de cacao par jour. Le bénéfice journalier (en millions de francs CFA) pour $x$ milliers de sachets est modélisé sur $[1 ; 5]$ par $B(x) = -\\frac{1}{3}x^3 + 9x + 2$.\nMéthode : on étudie les variations de $B$ en étudiant le signe de sa dérivée $B'(x) = -x^2 + 9 = -(x-3)(x+3)$.\nPour $x \\in [1 ; 5]$, $x + 3 > 0$ donc $B'(x)$ a le signe de $-(x-3)$ : $B'(x) \\geq 0$ pour $x \\in [1 ; 3]$ et $B'(x) \\leq 0$ pour $x \\in [3 ; 5]$.\nDonc $B$ est croissante sur $[1 ; 3]$ et décroissante sur $[3 ; 5]$ : $B$ atteint son maximum en $3$, et ce maximum est $B(3) = -9 + 27 + 2 = 20$.\nConclusion : le nombre de sachets à produire pour obtenir le bénéfice maximal est $3000$, et le bénéfice est alors d'environ $20$ millions de francs CFA.\nAutre exemple d'optimisation par l'étude de fonction : $f(x) = \\sqrt{\\frac{1-x}{1+x}}$ est définie sur $]-1 ; 1]$, strictement décroissante, non dérivable en $1$ (demi-tangente verticale), avec $\\lim_{x \\to -1^+} f(x) = +\\infty$ (asymptote $x = -1$) ; elle réalise une bijection de $]-1 ; 1]$ sur $[0 ; +\\infty[$.",
      "keyRule": "Pour maximiser : dériver, étudier le signe, repérer où la dérivée s'annule en changeant de signe de + vers −.",
      "formulas": [],
      "workedExample": {
        "title": "Le bénéfice maximal de l'usine de cacao",
        "statement": "Le bénéfice journalier (en millions de FCFA) pour $x$ milliers de sachets est $B(x) = -\\frac{1}{3}x^3 + 9x + 2$ sur $[1 ; 5]$. Combien de sachets produire pour un bénéfice maximal, et quel est ce bénéfice ?",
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
          "stepKind": "methode",
          "stepBadge": "Dériver le bénéfice",
          "stepTheme": "Dériver le bénéfice",
          "stepTitle": "Dériver le bénéfice",
          "paragraphText": "Une usine vend $x$ milliers de sachets de cacao par jour, avec $1 \\leq x \\leq 5$. Son bénéfice, en millions de FCFA, est $B(x) = -\\frac{1}{3}x^3 + 9x + 2$.\nOn dérive terme par terme : $B'(x) = -x^2 + 9$.\nOn factorise : $B'(x) = -(x - 3)(x + 3)$. Sur $[1 ; 5]$, elle s'annule en $x = 3$.",
          "tryFirst": {
            "prompt": "Une usine gagne plus quand elle produit plus, mais seulement jusqu'à un certain point. Tout en haut, quand le bénéfice est le plus grand, comment est la pente de la courbe ?",
            "options": [
              "Nulle : la courbe est plate",
              "Positive : elle monte",
              "Négative : elle descend"
            ],
            "correctAnswerIndex": 0,
            "reveal": "Si la courbe montait encore, on gagnerait plus en continuant. Au sommet, elle est plate : on cherche donc où la dérivée s'annule."
          },
          "keyRule": "Pour trouver un maximum, on cherche d'abord où la dérivée s'annule.",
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
            "explanation": "$\\left(-\\frac{2}{3}x^3\\right)' = -2x^2$, $(8x)' = 8$ et $(1)' = 0$.",
            "wrongWhy": [
              null,
              "Erreur de signe : la dérivée de $8x$ est $+8$.",
              "L'exposant baisse de $1$ : $x^3$ donne $3x^2$, et non $x^3$.",
              "Tu as oublié de multiplier par l'exposant $3$ : $-\\frac{2}{3} \\times 3 = -2$."
            ],
            "variant": {
              "prompt": "Pour $D(x) = -\\frac{4}{3}x^3 + 16x + 5$, la dérivée $D'(x)$ vaut ___.",
              "options": [
                "$-4x^2 + 16$",
                "$-4x^2 - 16$",
                "$-4x^3 + 16$",
                "$-\\frac{4}{3}x^2 + 16$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$\\left(-\\frac{4}{3}x^3\\right)' = -4x^2$, $(16x)' = 16$ et $(5)' = 0$.",
              "wrongWhy": [
                null,
                "Erreur de signe : la dérivée de $16x$ est $+16$.",
                "L'exposant baisse de $1$ : $x^3$ donne $3x^2$, et non $x^3$.",
                "Tu as oublié de multiplier par l'exposant $3$ : $-\\frac{4}{3} \\times 3 = -4$."
              ]
            }
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "methode",
          "stepBadge": "Le signe de la dérivée",
          "stepTheme": "Le signe de la dérivée",
          "stepTitle": "Le signe de la dérivée",
          "paragraphText": "On a $B'(x) = -(x - 3)(x + 3)$ sur $[1 ; 5]$. Ici, $x + 3$ est toujours positif.\nAvant $3$, $x - 3$ est négatif. Avec le signe moins devant, $B'(x)$ est positif : le bénéfice monte.\nAprès $3$, $x - 3$ est positif, donc $B'(x)$ est négatif : le bénéfice descend.",
          "keyRule": "Pour un produit, on cherche le signe de chaque facteur, puis on applique la règle des signes.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p06_q2",
            "type": "mcq",
            "prompt": "Une fonction $C$ a pour dérivée $C'(x) = (x-2)(x+5)$ sur $[0 ; 6]$. Quel est le signe de $C'(x)$ pour $x \\in [0 ; 2]$ ?",
            "options": [
              "Positif ou nul",
              "Négatif ou nul",
              "Toujours nul",
              "On ne peut pas savoir"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Pour $x \\in [0 ; 2]$, $x - 2 \\leq 0$ et $x + 5 > 0$ : $C'(x) \\leq 0$, donc $C$ est décroissante sur $[0 ; 2]$.",
            "wrongWhy": [
              "$x + 5$ est positif, mais $x - 2$ est négatif avant $2$. Le produit est donc négatif.",
              null,
              "La dérivée s'annule seulement en $x = 2$. Pour $x = 0$, elle vaut $-2 \\times 5 = -10$.",
              "On peut le savoir en regardant chaque facteur. Pour $x = 1$ : $-1 \\times 6 = -6$, négatif."
            ],
            "variant": {
              "prompt": "Une fonction $C$ a pour dérivée $C'(x) = (3 - x)(x + 2)$ sur $[0 ; 5]$. Quel est le signe de $C'(x)$ pour $x \\in [0 ; 3]$ ?",
              "options": [
                "Positif ou nul",
                "Négatif ou nul",
                "Toujours nul",
                "On ne peut pas savoir"
              ],
              "correctAnswerIndex": 0,
              "explanation": "Pour $x \\in [0 ; 3]$, $3 - x \\geq 0$ et $x + 2 > 0$ : $C'(x) \\geq 0$, donc $C$ est croissante sur $[0 ; 3]$.",
              "wrongWhy": [
                null,
                "Avant $3$, $3 - x$ est positif, et $x + 2$ aussi. Le produit est donc positif.",
                "La dérivée s'annule seulement en $x = 3$. Pour $x = 0$, elle vaut $3 \\times 2 = 6$.",
                "On peut le savoir en regardant chaque facteur. Pour $x = 1$ : $2 \\times 3 = 6$, positif."
              ]
            }
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepBadge": "Le maximum et sa valeur",
          "stepTheme": "Le maximum et sa valeur",
          "stepTitle": "Le maximum et sa valeur",
          "paragraphText": "Le bénéfice $B(x) = -\\frac{1}{3}x^3 + 9x + 2$ monte de $1$ à $3$, puis descend de $3$ à $5$. Le maximum est en $x = 3$.\nSa valeur : $B(3) = -9 + 27 + 2 = 20$.\n$x$ est en milliers de sachets : il faut en produire $3\\ 000$ par jour, pour un bénéfice de $20$ millions de FCFA.",
          "keyRule": "Deux réponses à donner : où est le maximum (la valeur de $x$), et combien il vaut.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p06_q3",
            "type": "mcq",
            "prompt": "Une savonnerie produit $x$ milliers de savons par jour, avec $1 \\leq x \\leq 3$. Son bénéfice, en millions de francs CFA, est $C(x) = -x^3 + 12x + 3$. Combien de savons faut-il produire par jour pour un bénéfice maximal, et quel est ce bénéfice ?",
            "options": [
              "$1000$ savons et $14$ millions",
              "$2000$ savons et $19$ millions",
              "$3000$ savons et $12$ millions",
              "$2000$ savons et $16$ millions"
            ],
            "correctAnswerIndex": 1,
            "wrongHints": [
              "En $x = 1$, $C'(1) = 9$ est positif : le bénéfice augmente encore. Pour quelle valeur de $x$ la dérivée $C'(x) = -3x^2 + 12$ s'annule-t-elle ?",
              null,
              "En $x = 3$, $C'(3) = -15$ est négatif : le bénéfice baisse déjà. Pour quelle valeur de $x$ la dérivée $C'(x) = -3x^2 + 12$ s'annule-t-elle ?",
              "Le nombre de savons est juste. Recalcule le bénéfice en $x = 2$, sans oublier le $+ 3$ à la fin."
            ],
            "explanation": "$C'(x) = -3x^2 + 12$ s'annule en $x = 2$ : $C$ est croissante sur $[1 ; 2]$, puis décroissante sur $[2 ; 3]$. Le maximum est $C(2) = -8 + 24 + 3 = 19$ millions de francs CFA, pour $2000$ savons.",
            "wrongWhy": [
              "En $x = 1$, la dérivée vaut $9$ : le bénéfice monte encore. Le sommet est en $x = 2$.",
              null,
              "En $x = 3$, la dérivée vaut $-15$ : le bénéfice descend déjà. Produire plus ne rapporte pas toujours plus.",
              "Le nombre de savons est juste, mais tu as oublié le $+ 3$ : $-8 + 24 + 3 = 19$."
            ],
            "variant": {
              "prompt": "Une boulangerie fabrique $x$ centaines de pains par jour, avec $1 \\leq x \\leq 5$. Son bénéfice, en milliers de francs CFA, est $D(x) = -x^3 + 27x + 4$. Combien de pains faut-il fabriquer par jour pour un bénéfice maximal, et quel est ce bénéfice ?",
              "options": [
                "$300$ pains et $58\\ 000$ F",
                "$100$ pains et $30\\ 000$ F",
                "$500$ pains et $14\\ 000$ F",
                "$300$ pains et $54\\ 000$ F"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$D'(x) = -3x^2 + 27$ s'annule en $x = 3$ : $D$ est croissante sur $[1 ; 3]$, puis décroissante sur $[3 ; 5]$. Le maximum est $D(3) = -27 + 81 + 4 = 58$, soit $58\\ 000$ F pour $300$ pains.",
              "wrongWhy": [
                null,
                "En $x = 1$, la dérivée vaut $24$ : le bénéfice monte encore. Le sommet est en $x = 3$.",
                "En $x = 5$, la dérivée vaut $-48$ : le bénéfice descend déjà. Produire plus ne rapporte pas toujours plus.",
                "Le nombre de pains est juste, mais tu as oublié le $+ 4$ : $-27 + 81 + 4 = 58$."
              ]
            }
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepBadge": "Où la fonction existe",
          "stepTheme": "Où la fonction existe",
          "stepTitle": "Où la fonction existe",
          "paragraphText": "Soit $f(x) = \\sqrt{\\frac{1 - x}{1 + x}}$. Il faut un bas différent de $0$, et une fraction positive ou nulle.\n$x = -1$ annule le bas : on l'enlève. $x = 1$ annule le haut : la racine de $0$ existe, on le garde.\nEntre $-1$ et $1$, la fraction est positive ; ailleurs, elle est négative. Donc $D_f = ]-1 ; 1]$.",
          "keyRule": "En bas d'une fraction : jamais $0$. Sous une racine : jamais négatif.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p06_q4",
            "type": "fill_words",
            "prompt": "L'ensemble de définition de $f(x) = \\sqrt{\\frac{2 - x}{x + 3}}$ est ___.",
            "options": [
              "$]-3 ; 2]$",
              "$[-3 ; 2]$",
              "$]-3 ; 2[$",
              "$\\mathbb{R} \\setminus \\{-3\\}$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Vérifie les bornes. Remplace $x$ par $-3$ dans la fraction : que vaut le bas ?",
              "Vérifie les bornes. Remplace $x$ par $2$ : la racine carrée existe-t-elle ?",
              "Tu as bien pensé au dénominateur. Mais il y a aussi une racine carrée : quel doit être le signe de la fraction ?"
            ],
            "explanation": "Il faut $x \\neq -3$ et $\\frac{2 - x}{x + 3} \\geq 0$ : le quotient est positif ou nul pour $-3 < x \\leq 2$.",
            "wrongWhy": [
              null,
              "En $x = -3$, on diviserait par $0$ : il faut enlever $-3$.",
              "En $x = 2$, la fraction vaut $0$, et $\\sqrt{0} = 0$ existe : on garde $2$.",
              "Il faut aussi une fraction positive ou nulle. Pour $x = 3$, elle vaut $-\\frac{1}{6}$ : la racine n'existe pas."
            ],
            "variant": {
              "prompt": "L'ensemble de définition de $f(x) = \\sqrt{\\frac{5 - x}{x + 1}}$ est ___.",
              "options": [
                "$]-1 ; 5]$",
                "$[-1 ; 5]$",
                "$]-1 ; 5[$",
                "$\\mathbb{R} \\setminus \\{-1\\}$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "Il faut $x \\neq -1$ et $\\frac{5 - x}{x + 1} \\geq 0$ : le quotient est positif ou nul pour $-1 < x \\leq 5$.",
              "wrongWhy": [
                null,
                "En $x = -1$, on diviserait par $0$ : il faut enlever $-1$.",
                "En $x = 5$, la fraction vaut $0$, et $\\sqrt{0} = 0$ existe : on garde $5$.",
                "Il faut aussi une fraction positive ou nulle. Pour $x = 6$, elle vaut $-\\frac{1}{7}$ : la racine n'existe pas."
              ]
            }
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepBadge": "Des variations à la bijection",
          "stepTheme": "Des variations à la bijection",
          "stepTitle": "Des variations à la bijection",
          "paragraphText": "$f(x) = \\sqrt{\\frac{1 - x}{1 + x}}$ est continue et strictement décroissante sur $]-1 ; 1]$.\nPrès de $-1$, elle tend vers $+\\infty$ : la droite $x = -1$ est asymptote. En $1$, elle vaut $0$.\nElle prend une seule fois chaque valeur de $[0 ; +\\infty[$ : c'est une bijection de $]-1 ; 1]$ sur $[0 ; +\\infty[$.",
          "keyRule": "Pour trouver l'intervalle des images, on regarde les deux bouts : une valeur ou une limite.",
          "konanTip": "En $1$, le taux de $f$ tend vers $-\\infty$ : la courbe finit par une demi-tangente verticale.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p06_q5",
            "type": "mcq",
            "prompt": "La fonction $g(x) = 1 + \\sqrt{\\frac{2-x}{x+3}}$ est continue et strictement décroissante sur $]-3 ; 2]$, avec $\\lim_{x \\to -3^+} g(x) = +\\infty$. Sur quel intervalle réalise-t-elle une bijection de $]-3 ; 2]$ ?",
            "options": [
              "Sur $[0 ; +\\infty[$",
              "Sur $[1 ; +\\infty[$",
              "Sur $]-3 ; 2]$",
              "Sur $\\mathbb{R}$"
            ],
            "correctAnswerIndex": 1,
            "explanation": "$g(2) = 1 + 0 = 1$ et $\\lim_{x \\to -3^+} g(x) = +\\infty$ : $g(]-3 ; 2]) = [1 ; +\\infty[$.",
            "wrongWhy": [
              "Tu as oublié le $1$ ajouté devant la racine : $g(2) = 1 + 0 = 1$.",
              null,
              "$]-3 ; 2]$ est l'intervalle de départ. On cherche celui des images.",
              "$g(x)$ ne descend jamais sous $1$, car une racine est positive ou nulle."
            ],
            "variant": {
              "prompt": "La fonction $g(x) = 4 + \\sqrt{\\frac{5 - x}{x + 1}}$ est continue et strictement décroissante sur $]-1 ; 5]$, avec $\\lim_{x \\to -1^+} g(x) = +\\infty$. Sur quel intervalle réalise-t-elle une bijection de $]-1 ; 5]$ ?",
              "options": [
                "Sur $[4 ; +\\infty[$",
                "Sur $[0 ; +\\infty[$",
                "Sur $]-1 ; 5]$",
                "Sur $\\mathbb{R}$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$g(5) = 4 + 0 = 4$ et $\\lim_{x \\to -1^+} g(x) = +\\infty$ : $g(]-1 ; 5]) = [4 ; +\\infty[$.",
              "wrongWhy": [
                null,
                "Tu as oublié le $4$ ajouté devant la racine : $g(5) = 4 + 0 = 4$.",
                "$]-1 ; 5]$ est l'intervalle de départ. On cherche celui des images.",
                "$g(x)$ ne descend jamais sous $4$, car une racine est positive ou nulle."
              ]
            }
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepBadge": "Le sommet n'est pas toujours le plus haut",
          "stepTheme": "Le sommet n'est pas toujours le plus haut",
          "stepTitle": "Le sommet n'est pas toujours le plus haut",
          "paragraphText": "Un maximum local est le sommet d'une colline. Il peut y avoir plus haut ailleurs, par exemple au bord.\nPour l'usine, on vérifie les deux bords de $[1 ; 5]$ : $B(1) \\approx 10{,}67$ et $B(5) \\approx 5{,}33$.\nLes deux sont plus petits que $B(3) = 20$ : le maximum est bien en $3$.",
          "tryFirst": {
            "prompt": "Tu es au sommet d'une colline. Es-tu forcément au point le plus haut de toute la région ?",
            "options": [
              "Non",
              "Oui"
            ],
            "correctAnswerIndex": 0,
            "reveal": "Il peut y avoir une colline plus haute un peu plus loin. Pour une fonction, c'est pareil : un maximum local n'est pas toujours le plus grand de tous."
          },
          "keyRule": "Sur $[a ; b]$, on compare les sommets avec les valeurs aux bornes.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l03_derivabilite_p06_q6",
            "type": "true_false",
            "prompt": "$f$ est croissante sur $[0 ; 2]$, décroissante sur $[2 ; 4]$, puis croissante sur $[4 ; 6]$, avec $f(0) = 1$, $f(2) = 7$, $f(4) = 3$ et $f(6) = 9$. Son maximum sur $[0 ; 6]$ est atteint en $x = 2$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : en $x = 2$, $f$ a seulement un maximum local, $7$. En comparant avec les bornes, le maximum sur $[0 ; 6]$ est $f(6) = 9$, atteint en $x = 6$.",
            "variant": {
              "prompt": "$f$ est décroissante sur $[0 ; 3]$, puis croissante sur $[3 ; 5]$, avec $f(0) = 4$, $f(3) = -2$ et $f(5) = 9$. Son maximum sur $[0 ; 5]$ est atteint en $x = 5$.",
              "options": [
                "Vrai",
                "Faux"
              ],
              "correctAnswerIndex": 0,
              "explanation": "Vrai : il n'y a pas de sommet à l'intérieur, donc le maximum est à un bord. $f(0) = 4$ et $f(5) = 9$ : le plus grand est $9$, atteint en $x = 5$."
            }
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepBadge": "Retenir : trouver un maximum",
          "stepTheme": "Retenir : trouver un maximum",
          "stepTitle": "Retenir : trouver un maximum",
          "paragraphText": "On suit le signe de la dérivée : là où elle passe de positif à négatif, il y a un sommet.\nRelie chaque élément à ce qui lui correspond, de tête.",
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
      "exercises": [],
      "notebook": [
        "Maximum : on dérive, on étudie le signe de la dérivée, on dresse le tableau.",
        "Dérivée qui passe de $+$ à $-$ : maximum local. De $-$ à $+$ : minimum local.",
        "Sur $[a ; b]$, on compare aussi avec les valeurs aux bornes $a$ et $b$."
      ]
    }
  ]
};
