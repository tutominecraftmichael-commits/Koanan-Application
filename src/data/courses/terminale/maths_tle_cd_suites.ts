import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Leçon 09 : Suites numériques » (format v2 : mini-leçons de 5 à 8 étapes). Le PDF s'intitule en interne « Leçon 12 », décalage de numérotation ; order = 9 (numérotation du cours). Pas de livre 2025-2026 pour cette leçon.
// Source : https://lyc.ecole-ci.org/course/view.php?id=2852
export const MATHS_TLE_CD_L09_SUITES: CurriculumChapter = {
  "id": "terminale_c_maths_numerique_l09_suites",
  "subjectId": "maths",
  "gradeLevel": "terminale_c",
  "alsoForGrades": [
    "terminale_d"
  ],
  "order": 9,
  "title": "Leçon 9 : Suites numériques",
  "summary": "Suites arithmétiques et géométriques, raisonnement par récurrence, sens de variation, suites majorées et minorées, convergence, limites de référence et croissances comparées.",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=2852",
  "points": [
    {
      "id": "terminale_c_maths_numerique_l09_suites_p01",
      "order": 1,
      "title": "Suites arithmétiques et géométriques : rappels",
      "summary": "Définitions par récurrence, formules explicites et sommes des termes consécutifs des suites arithmétiques et géométriques.",
      "conceptExplanation": "Une suite arithmétique de raison $r$ et de premier terme $u_0 = a$ est définie par $u_{n+1} = u_n + r$ ; sa formule explicite est $u_n = nr + u_0$ et, pour tous $n$ et $p$, $u_n = (n - p)r + u_p$.\nUne suite géométrique de raison $q$ et de premier terme $v_0 = a$ est définie par $v_{n+1} = qv_n$ ; sa formule explicite est $v_n = v_p q^{n-p}$.\nSommes : $u_0 + u_1 + \\cdots + u_n = (n + 1)\\frac{u_0 + u_n}{2}$ et, si $q \\neq 1$, $v_0 + v_1 + \\cdots + v_n = v_0 \\times \\frac{1 - q^{n+1}}{1 - q}$.",
      "keyRule": "Arithmétique : u(n+1) = u(n) + r, u(n) = nr + u(0). Géométrique : v(n+1) = q·v(n), v(n) = v(p)·q^(n−p).",
      "formulas": [
        {
          "name": "Terme général d'une suite arithmétique",
          "formula": "u_n = nr + u_0",
          "note": "Suite arithmétique de raison r."
        },
        {
          "name": "Terme général d'une suite géométrique",
          "formula": "v_n = v_p q^{n-p}",
          "note": "Suite géométrique de raison q."
        },
        {
          "name": "Somme des termes d'une suite arithmétique",
          "formula": "u_0 + u_1 + \\cdots + u_n = (n + 1)\\frac{u_0 + u_n}{2}",
          "note": "De u_0 à u_n : n + 1 termes."
        },
        {
          "name": "Somme des termes d'une suite géométrique",
          "formula": "v_0 + v_1 + \\cdots + v_n = v_0 \\times \\frac{1 - q^{n+1}}{1 - q}",
          "note": "Pour q ≠ 1."
        }
      ],
      "workedExample": {
        "title": "La somme $u_0 + u_1 + \\cdots + u_{20}$",
        "statement": "La suite $(u_n)$ est arithmétique de raison $-3$ et $u_2 = 7$. Calcule la somme $u_0 + u_1 + \\cdots + u_{20}$.",
        "methodSteps": [
          "On a $u_n = (n - 2)r + u_2 = -3(n - 2) + 7$, soit $u_n = -3n + 13$ ; donc $u_0 = 13$ et $u_{20} = -47$.",
          "La somme vaut $(20 - 0 + 1)\\frac{u_0 + u_{20}}{2} = 21 \\times \\frac{13 - 47}{2} = 21 \\times (-17)$.",
          "Donc $u_0 + u_1 + \\cdots + u_{20} = -357$."
        ],
        "conclusion": "La somme $u_0 + u_1 + \\cdots + u_{20}$ vaut $-357$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La relation de récurrence d'une suite arithmétique",
          "stepTheme": "La relation de récurrence d'une suite arithmétique",
          "stepBadge": "La relation de récurrence d'une suite arithmétique",
          "paragraphText": "• Une suite arithmétique de raison $r$ vérifie $u_{n+1} = u_n + r$ pour tout entier $n$.\nExemple : si $(u_n)$ est arithmétique de raison $-3$, alors $u_{n+1} = u_n - 3$.\nLa raison s'ajoute à chaque terme pour obtenir le suivant.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p01_q1",
            "type": "mcq",
            "prompt": "Laquelle de ces suites est arithmétique ?",
            "options": [
              "$u_n = 5 - 2n$",
              "$u_n = 3 \\times 2^n$",
              "$u_n = 2n^2$",
              "$u_n = \\frac{1}{n+1}$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Pour $u_n = 5 - 2n$, $u_{n+1} - u_n = -2$ pour tout $n$ : on ajoute toujours le même nombre, la raison est $-2$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "La relation de récurrence d'une suite géométrique",
          "stepTheme": "La relation de récurrence d'une suite géométrique",
          "stepBadge": "La relation de récurrence d'une suite géométrique",
          "paragraphText": "• Une suite géométrique de raison $q$ vérifie $v_{n+1} = qv_n$ pour tout entier $n$.\nExemple : si $(v_n)$ est géométrique de raison $-3$, alors $v_{n+1} = -3v_n$.\nLa raison multiplie chaque terme pour obtenir le suivant.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p01_q2",
            "type": "true_false",
            "prompt": "La suite de terme général $v_n = 4 \\times 3^n$ est géométrique de raison $4$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : $v_{n+1} = 4 \\times 3^{n+1} = 3v_n$. La raison est $3$ ; $4$ est le premier terme $v_0$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "Le terme général d'une suite arithmétique",
          "stepTheme": "Le terme général d'une suite arithmétique",
          "stepBadge": "Le terme général d'une suite arithmétique",
          "paragraphText": "• Pour une suite arithmétique, $u_n = (n - p)r + u_p$ pour tous $n$ et $p$.\nExemple : $(u_n)$ arithmétique de raison $2$ et $u_3 = -5$ : $u_n = 2(n - 3) - 5$, soit $u_n = 2n - 11$.\nOn exprime $u_n$ en fonction de $n$ en partant d'un terme connu.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p01_q3",
            "type": "fill_words",
            "prompt": "$(u_n)$ est arithmétique de raison $-4$ avec $u_2 = 9$. Pour tout $n$, $u_n$ = ___.",
            "options": [
              "$-4n + 17$",
              "$-4n + 9$",
              "$-4n + 1$",
              "$4n + 17$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Vérifie avec $n = 2$ : on trouverait $1$, et non $9$. $9$ est le terme $u_2$, pas $u_0$.",
              "Attention au signe en développant $9 - 4(n - 2)$ : que donne $-4 \\times (-2)$ ?",
              "La raison est négative : la suite doit descendre quand $n$ augmente."
            ],
            "explanation": "$u_n = u_2 - 4(n - 2) = 9 - 4n + 8 = -4n + 17$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Le terme général d'une suite géométrique",
          "stepTheme": "Le terme général d'une suite géométrique",
          "stepBadge": "Le terme général d'une suite géométrique",
          "paragraphText": "• Pour une suite géométrique, $v_n = v_p q^{n-p}$ pour tous $n$ et $p$.\nExemple : $(v_n)$ géométrique de raison $-\\frac{3}{2}$ et $v_4 = 16$ : $v_n = 16 \\times \\left(-\\frac{3}{2}\\right)^{n-4}$.\nL'exposant compte le nombre de pas entre $p$ et $n$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p01_q4",
            "type": "mcq",
            "prompt": "La suite $(v_n)$ est géométrique de raison $2$ et $v_3 = 40$. Quelle est l'expression de $v_n$ en fonction de $n$ ?",
            "options": [
              "$v_n = 5 \\times 2^n$",
              "$v_n = 40 \\times 2^n$",
              "$v_n = 40 \\times 2^{n+3}$",
              "$v_n = 80^{n-3}$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$v_n = v_3 \\times 2^{n-3} = 40 \\times \\frac{2^n}{8} = 5 \\times 2^n$. Vérification : $5 \\times 2^3 = 40$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "La somme des termes d'une suite arithmétique",
          "stepTheme": "La somme des termes d'une suite arithmétique",
          "stepBadge": "La somme des termes d'une suite arithmétique",
          "paragraphText": "• $u_0 + u_1 + \\cdots + u_n = (n + 1)\\frac{u_0 + u_n}{2}$ : le nombre de termes multiplié par la moyenne des termes extrêmes.\nExemple : $(u_n)$ arithmétique de raison $-3$, $u_2 = 7$ : $u_n = -3n + 13$, donc $u_0 = 13$ et $u_{20} = -47$.\nLa somme $u_0 + \\cdots + u_{20}$ vaut $21 \\times \\frac{13 - 47}{2} = 21 \\times (-17) = -357$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p01_q5",
            "type": "mcq",
            "prompt": "La suite $(u_n)$ est arithmétique de raison $4$ et $u_1 = 7$. Que vaut la somme $u_0 + u_1 + \\cdots + u_{15}$ ?",
            "options": [
              "$528$",
              "$495$",
              "$592$",
              "$1056$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Compte bien les termes : de $u_0$ à $u_{15}$, y en a-t-il $15$ ou $16$ ?",
              "$7$ est le terme $u_1$. Combien vaut $u_0$, le premier terme de la somme ?",
              "Il manque la division par $2$ : on multiplie le nombre de termes par la moyenne des deux termes extrêmes."
            ],
            "explanation": "$u_n = 4n + 3$, donc $u_0 = 3$ et $u_{15} = 63$. Il y a $16$ termes : $16 \\times \\frac{3 + 63}{2} = 16 \\times 33 = 528$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "La situation complexe : le véhicule qui se déprécie",
          "stepTheme": "La situation complexe : le véhicule qui se déprécie",
          "stepBadge": "La situation complexe : le véhicule qui se déprécie",
          "paragraphText": "• Une entreprise achète un véhicule à $30\\ 000\\ 000$ F CFA ; il se déprécie de $20\\%$ par an.\nLe prix de revente après $n$ années est une suite géométrique : $u_{n+1} = u_n - 0{,}2u_n = 0{,}8u_n$, de premier terme $u_0 = 30\\ 000\\ 000$.\nAprès $5$ ans : $u_5 = 30\\ 000\\ 000 \\times 0{,}8^5 = 9\\ 830\\ 400$ F CFA. (Le prix d'un véhicule neuf augmente de $3\\%$ par an : $v_5 = 30\\ 000\\ 000 \\times 1{,}03^5 \\approx 34\\ 778\\ 222$ F CFA, soit une différence $v_5 - u_5 \\approx 24\\ 947\\ 822$ F CFA, inférieure à $25\\ 000\\ 000$ F CFA : l'employé peut acquérir le véhicule.)",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p01_q6",
            "type": "fill_words",
            "prompt": "Une machine achetée $12\\ 000\\ 000$ F CFA perd $25\\%$ de sa valeur chaque année. Après $3$ ans, elle vaut ___ F CFA.",
            "options": ["$5\\ 062\\ 500$","$3\\ 000\\ 000$","$6\\ 750\\ 000$","$4\\ 000\\ 000$"],
            "correctAnswerIndex": 0,
            "explanation": "Suite géométrique de raison $0{,}75$ : $12\\ 000\\ 000 \\times 0{,}75^3 = 12\\ 000\\ 000 \\times 0{,}421875 = 5\\ 062\\ 500$. Retirer $3$ fois $25\\%$ du prix de départ ($3\\ 000\\ 000$) serait faux."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier suites arithmétiques et géométriques",
          "stepTheme": "Retenir : relier suites arithmétiques et géométriques",
          "stepBadge": "Retenir : relier suites arithmétiques et géométriques",
          "paragraphText": "Ajouter r ou multiplier par q : deux familles de suites.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p01_relier",
            "type": "match",
            "prompt": "Suites arithmétiques (raison $r$) et géométriques (raison $q$) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$u_n$ arithmétique",
                "right": "$nr + u_0$"
              },
              {
                "left": "$v_n$ géométrique",
                "right": "$v_p q^{n-p}$"
              },
              {
                "left": "$u_0 + \\cdots + u_n$, arithmétique",
                "right": "$(n + 1)\\frac{u_0 + u_n}{2}$"
              },
              {
                "left": "Véhicule qui perd $20\\%$ par an",
                "right": "Prix multiplié par $0{,}8$ chaque année"
              }
            ],
            "explanation": "Arithmétique : $u_n = nr + u_0$ ; la somme vaut le nombre de termes fois la moyenne des extrêmes. Géométrique : $v_n = v_p q^{n-p}$. Perdre $20\\%$ revient à multiplier par $0{,}8$ : le prix est une suite géométrique de raison $0{,}8$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l09_suites_p01_q1",
          "type": "mcq",
          "prompt": "Laquelle de ces suites est arithmétique ?",
          "options": [
            "$u_n = 5 - 2n$",
            "$u_n = 3 \\times 2^n$",
            "$u_n = 2n^2$",
            "$u_n = \\frac{1}{n+1}$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Pour $u_n = 5 - 2n$, $u_{n+1} - u_n = -2$ pour tout $n$ : on ajoute toujours le même nombre, la raison est $-2$."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p01_q2",
          "type": "true_false",
          "prompt": "La suite de terme général $v_n = 4 \\times 3^n$ est géométrique de raison $4$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Faux : $v_{n+1} = 4 \\times 3^{n+1} = 3v_n$. La raison est $3$ ; $4$ est le premier terme $v_0$."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p01_q3",
          "type": "fill_words",
          "prompt": "$(u_n)$ est arithmétique de raison $-4$ avec $u_2 = 9$. Pour tout $n$, $u_n$ = ___.",
          "options": [
            "$-4n + 17$",
            "$-4n + 9$",
            "$-4n + 1$",
            "$4n + 17$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Vérifie avec $n = 2$ : on trouverait $1$, et non $9$. $9$ est le terme $u_2$, pas $u_0$.",
            "Attention au signe en développant $9 - 4(n - 2)$ : que donne $-4 \\times (-2)$ ?",
            "La raison est négative : la suite doit descendre quand $n$ augmente."
          ],
          "explanation": "$u_n = u_2 - 4(n - 2) = 9 - 4n + 8 = -4n + 17$."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p01_q4",
          "type": "mcq",
          "prompt": "La suite $(v_n)$ est géométrique de raison $2$ et $v_3 = 40$. Quelle est l'expression de $v_n$ en fonction de $n$ ?",
          "options": [
            "$v_n = 5 \\times 2^n$",
            "$v_n = 40 \\times 2^n$",
            "$v_n = 40 \\times 2^{n+3}$",
            "$v_n = 80^{n-3}$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$v_n = v_3 \\times 2^{n-3} = 40 \\times \\frac{2^n}{8} = 5 \\times 2^n$. Vérification : $5 \\times 2^3 = 40$."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p01_q5",
          "type": "mcq",
          "prompt": "La suite $(u_n)$ est arithmétique de raison $4$ et $u_1 = 7$. Que vaut la somme $u_0 + u_1 + \\cdots + u_{15}$ ?",
          "options": [
            "$528$",
            "$495$",
            "$592$",
            "$1056$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Compte bien les termes : de $u_0$ à $u_{15}$, y en a-t-il $15$ ou $16$ ?",
            "$7$ est le terme $u_1$. Combien vaut $u_0$, le premier terme de la somme ?",
            "Il manque la division par $2$ : on multiplie le nombre de termes par la moyenne des deux termes extrêmes."
          ],
          "explanation": "$u_n = 4n + 3$, donc $u_0 = 3$ et $u_{15} = 63$. Il y a $16$ termes : $16 \\times \\frac{3 + 63}{2} = 16 \\times 33 = 528$."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p01_q6",
          "type": "fill_words",
          "prompt": "Une machine achetée $12\\ 000\\ 000$ F CFA perd $25\\%$ de sa valeur chaque année. Après $3$ ans, elle vaut ___ F CFA.",
          "options": ["$5\\ 062\\ 500$","$3\\ 000\\ 000$","$6\\ 750\\ 000$","$4\\ 000\\ 000$"],
          "correctAnswerIndex": 0,
          "explanation": "Suite géométrique de raison $0{,}75$ : $12\\ 000\\ 000 \\times 0{,}75^3 = 12\\ 000\\ 000 \\times 0{,}421875 = 5\\ 062\\ 500$. Retirer $3$ fois $25\\%$ du prix de départ ($3\\ 000\\ 000$) serait faux."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p01_relier",
          "type": "match",
          "prompt": "Suites arithmétiques (raison $r$) et géométriques (raison $q$) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$u_n$ arithmétique",
              "right": "$nr + u_0$"
            },
            {
              "left": "$v_n$ géométrique",
              "right": "$v_p q^{n-p}$"
            },
            {
              "left": "$u_0 + \\cdots + u_n$, arithmétique",
              "right": "$(n + 1)\\frac{u_0 + u_n}{2}$"
            },
            {
              "left": "Véhicule qui perd $20\\%$ par an",
              "right": "Prix multiplié par $0{,}8$ chaque année"
            }
          ],
          "explanation": "Arithmétique : $u_n = nr + u_0$ ; la somme vaut le nombre de termes fois la moyenne des extrêmes. Géométrique : $v_n = v_p q^{n-p}$. Perdre $20\\%$ revient à multiplier par $0{,}8$ : le prix est une suite géométrique de raison $0{,}8$."
        }
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l09_suites_p02",
      "order": 2,
      "title": "Raisonnement par récurrence et sens de variation",
      "summary": "Les trois étapes du raisonnement par récurrence et les méthodes pour étudier le sens de variation d'une suite : signe de la différence, quotient et fonction associée.",
      "conceptExplanation": "Raisonnement par récurrence : pour démontrer qu'une proposition dépendant de $n$ est vraie pour tout $n \\geq n_0$, on procède en trois étapes : l'initialisation (on vérifie la proposition au rang $n_0$), l'hérédité (on suppose la proposition vraie au rang $k \\geq n_0$ et on démontre qu'elle est vraie au rang $k + 1$), la conclusion.\nSens de variation : la suite $(u_n)$ est croissante si $u_n \\leq u_{n+1}$ pour tout $n$, décroissante si $u_n \\geq u_{n+1}$ ; elle est monotone si elle est croissante ou décroissante.\nMéthodes : étudier le signe de $u_{n+1} - u_n$ ; si $u_n > 0$, comparer le quotient $\\frac{u_{n+1}}{u_n}$ à $1$ ; si $u_n = f(n)$, la suite a le même sens de variation que la fonction $f$.",
      "keyRule": "Récurrence : initialisation, hérédité, conclusion. Variation : signe de u(n+1)−u(n), ou quotient comparé à 1, ou variations de f si u(n)=f(n).",
      "formulas": [
        {
          "name": "Signe de la différence",
          "formula": "u_{n+1} - u_n \\geq 0 \\Rightarrow (u_n) \\text{ croissante}",
          "note": "Pour tout n de l'ensemble de définition."
        },
        {
          "name": "Comparaison du quotient à 1",
          "formula": "\\frac{u_{n+1}}{u_n} \\geq 1 \\Rightarrow (u_n) \\text{ croissante}",
          "note": "Si u_n > 0 pour tout n."
        },
        {
          "name": "Suite définie par une fonction",
          "formula": "u_n = f(n) \\Rightarrow (u_n) \\text{ a le même sens de variation que } f",
          "note": "On étudie les variations de f."
        }
      ],
      "workedExample": {
        "title": "La suite $w_n = n^2 + 3n$ est croissante",
        "statement": "Soit la suite $(w_n)$ définie sur $\\mathbb{N}$ par $w_n = n^2 + 3n$. Démontre que la suite $(w_n)$ est croissante.",
        "methodSteps": [
          "Pour tout entier naturel $n$, $w_{n+1} - w_n = (n + 1)^2 + 3(n + 1) - (n^2 + 3n)$.",
          "On obtient $w_{n+1} - w_n = 2n + 4$, donc $w_{n+1} - w_n > 0$ pour tout $n \\in \\mathbb{N}$.",
          "Par suite, la suite $(w_n)$ est croissante."
        ],
        "conclusion": "La suite $(w_n)$ définie par $w_n = n^2 + 3n$ est croissante."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "methode",
          "stepTitle": "Les trois étapes du raisonnement par récurrence",
          "stepTheme": "Les trois étapes du raisonnement par récurrence",
          "stepBadge": "Les trois étapes du raisonnement par récurrence",
          "paragraphText": "• Pour démontrer qu'une proposition dépendant de $n$ est vraie pour tout $n \\geq n_0$, on procède en trois étapes.\n1. Initialisation : on vérifie que la proposition est vraie au rang $n_0$.\n2. Hérédité : on suppose la proposition vraie au rang $k \\geq n_0$ et on démontre qu'elle est vraie au rang $k + 1$.\n3. Conclusion : la proposition est vraie pour tout $n \\geq n_0$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p02_q1",
            "type": "fill_words",
            "prompt": "On veut démontrer par récurrence que $2^n > n$ pour tout entier naturel $n$. À l'hérédité, on suppose $2^k > k$ et on doit démontrer ___.",
            "options": [
              "$2^{k+1} > k + 1$",
              "$2^k > k + 1$",
              "$2^{k+1} > k$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "On remplace $n$ par $k + 1$ partout dans la proposition : $2^{k+1} > k + 1$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "L'initialisation : démontrer que $u_n < 6$",
          "stepTheme": "L'initialisation : démontrer que $u_n < 6$",
          "stepBadge": "L'initialisation : démontrer que $u_n < 6$",
          "paragraphText": "• Soit la suite $(u_n)$ définie par $u_0 = -1$ et $u_{n+1} = \\frac{1}{2}u_n + 3$. On veut démontrer par récurrence que $u_n < 6$ pour tout $n$.\nL'initialisation consiste à vérifier la proposition au rang $0$ : $u_0 = -1$, et $-1 < 6$.\nLa proposition est donc vraie au rang $0$ ; l'hérédité se fait ensuite en supposant $u_k < 6$ pour démontrer $u_{k+1} < 6$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p02_q2",
            "type": "mcq",
            "prompt": "Soit $u_0 = 5$ et $u_{n+1} = \\frac{1}{3}u_n + 2$. Pour démontrer par récurrence que $u_n > 3$ pour tout $n$, que vérifie-t-on à l'initialisation ?",
            "options": [
              "$u_0 = 5$ et $5 > 3$",
              "$u_1 = \\frac{11}{3}$ et $\\frac{11}{3} > 3$",
              "$u_{k+1} > 3$",
              "$u_0 = 3$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "L'initialisation se fait au premier rang, ici $0$ : $u_0 = 5$ et $5 > 3$. Démontrer $u_{k+1} > 3$, c'est l'hérédité."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "La méthode algébrique : le signe de $u_{n+1} - u_n$",
          "stepTheme": "La méthode algébrique : le signe de $u_{n+1} - u_n$",
          "stepBadge": "La méthode algébrique : le signe de $u_{n+1} - u_n$",
          "paragraphText": "• Pour étudier le sens de variation, on étudie le signe de $u_{n+1} - u_n$ : s'il est positif, la suite est croissante ; s'il est négatif, elle est décroissante.\nExemple : $w_n = n^2 + 3n$ donne $w_{n+1} - w_n = 2n + 4 > 0$ pour tout $n$.\nDonc la suite $(w_n)$ est croissante.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p02_q3",
            "type": "fill_words",
            "prompt": "Pour $w_n = n^2 - 5n$, la différence $w_{n+1} - w_n$ vaut ___.",
            "options": ["$2n - 4$","$2n - 5$","$-4$","$2n + 4$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Développe $(n + 1)^2 = n^2 + 2n + 1$ : il y a aussi un $+1$ à ajouter.",
              "Le $n^2$ s'en va, mais pas tout : développe $(n + 1)^2 = n^2 + 2n + 1$.",
              "Vérifie le signe : $-5(n + 1) + 5n$ vaut-il $5$ ou $-5$ ?"
            ],
            "explanation": "$(n + 1)^2 - 5(n + 1) - n^2 + 5n = 2n + 1 - 5 = 2n - 4$ : strictement positive dès $n \\geq 3$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "La méthode du quotient",
          "stepTheme": "La méthode du quotient",
          "stepBadge": "La méthode du quotient",
          "paragraphText": "• Si $u_n > 0$ pour tout $n$, on compare le quotient $\\frac{u_{n+1}}{u_n}$ à $1$ : s'il est supérieur ou égal à $1$, la suite est croissante ; s'il est inférieur ou égal à $1$, elle est décroissante.\nExemple : $v_n = e^{-2n+1}$ donne $\\frac{v_{n+1}}{v_n} = e^{-2} < 1$.\nDonc la suite $(v_n)$ est décroissante.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p02_q4",
            "type": "true_false",
            "prompt": "La suite de terme général $v_n = \\frac{n}{3^n}$, définie pour $n \\geq 1$, est décroissante.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : $v_n > 0$ et $\\frac{v_{n+1}}{v_n} = \\frac{n+1}{3n}$. Pour $n \\geq 1$, $n + 1 \\leq 2n < 3n$ : le quotient est inférieur à $1$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "methode",
          "stepTitle": "La méthode de la fonction associée",
          "stepTheme": "La méthode de la fonction associée",
          "stepBadge": "La méthode de la fonction associée",
          "paragraphText": "• Si $u_n = f(n)$, alors la suite $(u_n)$ a le même sens de variation que la fonction $f$.\nExemple : $u_n = \\sqrt{\\ln n}$ pour $n \\geq 2$, avec $f(x) = \\sqrt{\\ln x}$ définie sur $[2 ; +\\infty[$.\nOn a $f'(x) = \\frac{1}{2x\\sqrt{\\ln x}} > 0$ sur $[2 ; +\\infty[$ : $f$ est croissante, donc la suite $(u_n)$ est croissante.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p02_q5",
            "type": "mcq",
            "prompt": "Soit $u_n = \\frac{n+4}{n+1}$ pour tout entier naturel $n$. Quel est le sens de variation de cette suite ?",
            "options": [
              "Croissante",
              "Décroissante",
              "Constante",
              "Ni croissante ni décroissante"
            ],
            "correctAnswerIndex": 1,
            "wrongHints": [
              "Calcule les premiers termes : $u_0 = 4$ et $u_1 = 2{,}5$. Dans quel sens va la suite ?",
              null,
              "Calcule $u_0 = 4$ et $u_1 = 2{,}5$ : sont-ils égaux ?",
              "Pose $f(x) = \\frac{x+4}{x+1}$ et calcule $f'(x)$ : son signe change-t-il pour $x \\geq 0$ ?"
            ],
            "explanation": "Avec $f(x) = \\frac{x+4}{x+1}$, $f'(x) = \\frac{(x+1) - (x+4)}{(x+1)^2} = -\\frac{3}{(x+1)^2} < 0$ : $f$ est décroissante, donc la suite aussi."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepTitle": "Les définitions : croissante, décroissante, monotone",
          "stepTheme": "Les définitions : croissante, décroissante, monotone",
          "stepBadge": "Les définitions : croissante, décroissante, monotone",
          "paragraphText": "• La suite $(u_n)$ est croissante si $u_n \\leq u_{n+1}$ pour tout $n$, décroissante si $u_n \\geq u_{n+1}$ pour tout $n$.\nElle est strictement croissante si $u_n < u_{n+1}$, strictement décroissante si $u_n > u_{n+1}$, constante si $u_n = u_{n+1}$.\nElle est monotone si elle est croissante ou décroissante.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p02_q6",
            "type": "mcq",
            "prompt": "Si $u_n > 0$ pour tout $n$ et $\\frac{u_{n+1}}{u_n} \\geq 1$ pour tout $n$, que peut-on dire de la suite $(u_n)$ ?",
            "options": [
              "Elle est croissante",
              "Elle est décroissante",
              "Elle est constante",
              "On ne peut rien conclure"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Si $u_n > 0$ et $\\frac{u_{n+1}}{u_n} \\geq 1$, alors $u_{n+1} \\geq u_n$ pour tout $n$ : la suite est croissante."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier récurrence et variations",
          "stepTheme": "Retenir : relier récurrence et variations",
          "stepBadge": "Retenir : relier récurrence et variations",
          "paragraphText": "La récurrence démontre ; trois méthodes donnent le sens de variation.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p02_relier",
            "type": "match",
            "prompt": "Raisonnement par récurrence et sens de variation d'une suite : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Première étape d'une récurrence",
                "right": "L'initialisation"
              },
              {
                "left": "Deuxième étape d'une récurrence",
                "right": "L'hérédité"
              },
              {
                "left": "$\\frac{u_{n+1}}{u_n} \\geq 1$ avec $u_n > 0$",
                "right": "Suite croissante"
              },
              {
                "left": "$u_n = f(n)$",
                "right": "Même sens de variation que $f$"
              }
            ],
            "explanation": "Une récurrence vérifie la propriété au premier rang (initialisation), montre qu'elle se transmet de $n$ à $n + 1$ (hérédité), puis conclut. Pour le sens de variation : signe de $u_{n+1} - u_n$, quotient comparé à $1$ si $u_n > 0$, ou sens de variation de $f$ si $u_n = f(n)$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l09_suites_p02_q1",
          "type": "fill_words",
          "prompt": "On veut démontrer par récurrence que $2^n > n$ pour tout entier naturel $n$. À l'hérédité, on suppose $2^k > k$ et on doit démontrer ___.",
          "options": [
            "$2^{k+1} > k + 1$",
            "$2^k > k + 1$",
            "$2^{k+1} > k$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "On remplace $n$ par $k + 1$ partout dans la proposition : $2^{k+1} > k + 1$."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p02_q2",
          "type": "mcq",
          "prompt": "Soit $u_0 = 5$ et $u_{n+1} = \\frac{1}{3}u_n + 2$. Pour démontrer par récurrence que $u_n > 3$ pour tout $n$, que vérifie-t-on à l'initialisation ?",
          "options": [
            "$u_0 = 5$ et $5 > 3$",
            "$u_1 = \\frac{11}{3}$ et $\\frac{11}{3} > 3$",
            "$u_{k+1} > 3$",
            "$u_0 = 3$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "L'initialisation se fait au premier rang, ici $0$ : $u_0 = 5$ et $5 > 3$. Démontrer $u_{k+1} > 3$, c'est l'hérédité."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p02_q3",
          "type": "fill_words",
          "prompt": "Pour $w_n = n^2 - 5n$, la différence $w_{n+1} - w_n$ vaut ___.",
          "options": ["$2n - 4$","$2n - 5$","$-4$","$2n + 4$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Développe $(n + 1)^2 = n^2 + 2n + 1$ : il y a aussi un $+1$ à ajouter.",
            "Le $n^2$ s'en va, mais pas tout : développe $(n + 1)^2 = n^2 + 2n + 1$.",
            "Vérifie le signe : $-5(n + 1) + 5n$ vaut-il $5$ ou $-5$ ?"
          ],
          "explanation": "$(n + 1)^2 - 5(n + 1) - n^2 + 5n = 2n + 1 - 5 = 2n - 4$ : strictement positive dès $n \\geq 3$."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p02_q4",
          "type": "true_false",
          "prompt": "La suite de terme général $v_n = \\frac{n}{3^n}$, définie pour $n \\geq 1$, est décroissante.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : $v_n > 0$ et $\\frac{v_{n+1}}{v_n} = \\frac{n+1}{3n}$. Pour $n \\geq 1$, $n + 1 \\leq 2n < 3n$ : le quotient est inférieur à $1$."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p02_q5",
          "type": "mcq",
          "prompt": "Soit $u_n = \\frac{n+4}{n+1}$ pour tout entier naturel $n$. Quel est le sens de variation de cette suite ?",
          "options": [
            "Croissante",
            "Décroissante",
            "Constante",
            "Ni croissante ni décroissante"
          ],
          "correctAnswerIndex": 1,
          "wrongHints": [
            "Calcule les premiers termes : $u_0 = 4$ et $u_1 = 2{,}5$. Dans quel sens va la suite ?",
            null,
            "Calcule $u_0 = 4$ et $u_1 = 2{,}5$ : sont-ils égaux ?",
            "Pose $f(x) = \\frac{x+4}{x+1}$ et calcule $f'(x)$ : son signe change-t-il pour $x \\geq 0$ ?"
          ],
          "explanation": "Avec $f(x) = \\frac{x+4}{x+1}$, $f'(x) = \\frac{(x+1) - (x+4)}{(x+1)^2} = -\\frac{3}{(x+1)^2} < 0$ : $f$ est décroissante, donc la suite aussi."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p02_q6",
          "type": "mcq",
          "prompt": "Si $u_n > 0$ pour tout $n$ et $\\frac{u_{n+1}}{u_n} \\geq 1$ pour tout $n$, que peut-on dire de la suite $(u_n)$ ?",
          "options": [
            "Elle est croissante",
            "Elle est décroissante",
            "Elle est constante",
            "On ne peut rien conclure"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Si $u_n > 0$ et $\\frac{u_{n+1}}{u_n} \\geq 1$, alors $u_{n+1} \\geq u_n$ pour tout $n$ : la suite est croissante."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p02_relier",
          "type": "match",
          "prompt": "Raisonnement par récurrence et sens de variation d'une suite : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Première étape d'une récurrence",
              "right": "L'initialisation"
            },
            {
              "left": "Deuxième étape d'une récurrence",
              "right": "L'hérédité"
            },
            {
              "left": "$\\frac{u_{n+1}}{u_n} \\geq 1$ avec $u_n > 0$",
              "right": "Suite croissante"
            },
            {
              "left": "$u_n = f(n)$",
              "right": "Même sens de variation que $f$"
            }
          ],
          "explanation": "Une récurrence vérifie la propriété au premier rang (initialisation), montre qu'elle se transmet de $n$ à $n + 1$ (hérédité), puis conclut. Pour le sens de variation : signe de $u_{n+1} - u_n$, quotient comparé à $1$ si $u_n > 0$, ou sens de variation de $f$ si $u_n = f(n)$."
        }
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l09_suites_p03",
      "order": 3,
      "title": "Suites majorées, minorées, bornées",
      "summary": "Définitions des suites majorées, minorées et bornées, avec les pièges classiques sur les quantificateurs « pour tout » et « il existe ».",
      "conceptExplanation": "La suite $(u_n)$ est majorée s'il existe un réel $M$ tel que $u_n \\leq M$ pour tout $n$ ; elle est minorée s'il existe un réel $m$ tel que $u_n \\geq m$ pour tout $n$ ; elle est bornée si elle est à la fois majorée et minorée.\nAttention : le « pour tout $n$ » est essentiel. Qu'un seul terme vérifie une inégalité ne suffit pas à minorer ou majorer la suite.\nOn peut utiliser un raisonnement par récurrence pour démontrer qu'une suite est minorée, majorée ou bornée.",
      "keyRule": "Majorée : u(n) ≤ M pour tout n. Minorée : u(n) ≥ m pour tout n. Bornée : les deux à la fois.",
      "formulas": [
        {
          "name": "Suite majorée",
          "formula": "\\exists M \\in \\mathbb{R}, \\forall n, u_n \\leq M",
          "note": "M est un majorant de la suite."
        },
        {
          "name": "Suite minorée",
          "formula": "\\exists m \\in \\mathbb{R}, \\forall n, u_n \\geq m",
          "note": "m est un minorant de la suite."
        },
        {
          "name": "Suite bornée",
          "formula": "\\exists M > 0, \\forall n, |u_n| \\leq M",
          "note": "Majorée et minorée à la fois."
        }
      ],
      "workedExample": {
        "title": "La suite $v_n = \\sqrt{4 - \\frac{2}{1+n^2}}$ est bornée",
        "statement": "On considère la suite $v$ définie sur $\\mathbb{N}$ par $v_n = \\sqrt{4 - \\frac{2}{1+n^2}}$. Démontre que la suite $v$ est minorée par $\\sqrt{2}$ et majorée par $2$.",
        "methodSteps": [
          "Pour tout $n$, $1 \\leq 1 + n^2$, donc $0 < \\frac{1}{1+n^2} \\leq 1$ et $0 < \\frac{2}{1+n^2} \\leq 2$.",
          "On en déduit $-2 \\leq -\\frac{2}{1+n^2} < 0$, puis $2 \\leq 4 - \\frac{2}{1+n^2} < 4$.",
          "En prenant la racine carrée : $\\sqrt{2} \\leq v_n < 2$ pour tout $n$ : la suite est bornée."
        ],
        "conclusion": "La suite $v$ est minorée par $\\sqrt{2}$ et majorée par $2$ : elle est bornée."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "piege",
          "stepTitle": "Si $u_n < -3$ pour tout $n$, la suite est-elle minorée par $-3$ ?",
          "stepTheme": "Si $u_n < -3$ pour tout $n$, la suite est-elle minorée par $-3$ ?",
          "stepBadge": "Si $u_n < -3$ pour tout $n$, la suite est-elle minorée par $-3$ ?",
          "paragraphText": "• Dire que $u_n < -3$ pour tout $n$, c'est dire que tous les termes sont en dessous de $-3$.\n$-3$ est donc un majorant de la suite, pas un minorant : la suite est majorée par $-3$.\nL'affirmation « la suite est minorée par $-3$ » est fausse.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p03_q1",
            "type": "fill_words",
            "prompt": "Si $u_n < 8$ pour tout entier naturel $n$, alors le nombre $10$ est ___ de la suite $(u_n)$.",
            "options": [
              "un majorant",
              "un minorant",
              "la limite"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$u_n < 8 < 10$ : tous les termes sont en dessous de $10$. Une suite majorée a une infinité de majorants."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "piege",
          "stepTitle": "Un seul terme suffit-il à minorer la suite ?",
          "stepTheme": "Un seul terme suffit-il à minorer la suite ?",
          "stepBadge": "Un seul terme suffit-il à minorer la suite ?",
          "paragraphText": "• Pour minorer une suite par $0$, il faut $u_n \\geq 0$ pour tout $n$.\nS'il existe seulement un entier $n$ tel que $u_n \\geq 0$, cela ne suffit pas : les autres termes peuvent être inférieurs à $0$.\nL'affirmation « s'il existe $n$ tel que $u_n \\geq 0$, alors la suite est minorée par $0$ » est fausse.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p03_q2",
            "type": "mcq",
            "prompt": "Soit $u_n = n^2 - 6n + 5$ pour tout entier naturel $n$. On a $u_0 = 5$. La suite est-elle minorée par $0$ ?",
            "options": [
              "Non, car $u_3 = -4$",
              "Oui, car $u_0 = 5$ est positif",
              "Oui, car $n^2$ est toujours positif",
              "Non, car elle tend vers $+\\infty$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$u_3 = 9 - 18 + 5 = -4 < 0$ : un seul terme négatif suffit pour que $0$ ne soit pas un minorant."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "piege",
          "stepTitle": "Si $u_n \\geq 2$ pour tout $n$, la suite est-elle majorée par $2$ ?",
          "stepTheme": "Si $u_n \\geq 2$ pour tout $n$, la suite est-elle majorée par $2$ ?",
          "stepBadge": "Si $u_n \\geq 2$ pour tout $n$, la suite est-elle majorée par $2$ ?",
          "paragraphText": "• Dire que $u_n \\geq 2$ pour tout $n$, c'est dire que tous les termes sont au-dessus de $2$.\n$2$ est donc un minorant de la suite, pas un majorant : la suite est minorée par $2$.\nL'affirmation « la suite est majorée par $2$ » est fausse.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p03_q3",
            "type": "true_false",
            "prompt": "La suite de terme général $u_n = 3 + n$, pour tout entier naturel $n$, est majorée par $3$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : $u_n \\geq 3$ pour tout $n$, donc $3$ est un minorant. La suite tend vers $+\\infty$ : elle n'a aucun majorant."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Si $|u_n| < 1$ pour tout $n$, la suite est bornée",
          "stepTheme": "Si $|u_n| < 1$ pour tout $n$, la suite est bornée",
          "stepBadge": "Si $|u_n| < 1$ pour tout $n$, la suite est bornée",
          "paragraphText": "• $|u_n| < 1$ pour tout $n$ signifie $-1 < u_n < 1$ pour tout $n$.\nLa suite est donc à la fois minorée par $-1$ et majorée par $1$ : elle est bornée.\nL'affirmation « si $|u_n| < 1$ pour tout $n$, alors la suite est bornée » est vraie.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p03_q4",
            "type": "fill_words",
            "prompt": "Pour tout entier naturel $n$, le nombre $u_n = 3 + 2\\cos n$ est compris entre ___.",
            "options": [
              "$1$ et $5$",
              "$-1$ et $1$",
              "$3$ et $5$",
              "$-2$ et $2$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$-1 \\leq \\cos n \\leq 1$, donc $-2 \\leq 2\\cos n \\leq 2$ et $1 \\leq u_n \\leq 5$ : la suite est bornée."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "La suite $u_n = \\frac{n + 3n^2}{1 + n^2}$ est minorée par $2$",
          "stepTheme": "La suite $u_n = \\frac{n + 3n^2}{1 + n^2}$ est minorée par $2$",
          "stepBadge": "La suite $u_n = \\frac{n + 3n^2}{1 + n^2}$ est minorée par $2$",
          "paragraphText": "• Soit $(u_n)$ définie sur $\\mathbb{N}^*$ par $u_n = \\frac{n + 3n^2}{1 + n^2}$.\nOn calcule $u_n - 2 = \\frac{n + 3n^2}{1 + n^2} - 2 = \\frac{n^2 + n - 2}{1 + n^2} = \\frac{(n - 1)(n + 2)}{1 + n^2}$.\nPour $n \\geq 1$, ce quotient est positif ou nul : $u_n \\geq 2$ pour tout $n \\in \\mathbb{N}^*$. La suite est minorée par $2$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p03_q5",
            "type": "mcq",
            "prompt": "Soit $u_n = \\frac{4n^2 + 1}{n^2 + 2}$ pour tout entier naturel $n$. Que peut-on dire de cette suite ?",
            "options": [
              "$u_n < 4$ pour tout $n$ : elle est majorée par $4$",
              "$u_n > 4$ pour tout $n$ : elle est minorée par $4$",
              "$u_n = 4$ pour tout $n$ : elle est constante",
              "Elle n'est pas majorée"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Calcule $u_0 = \\frac{1}{2}$ : est-il plus grand que $4$ ?",
              "Calcule $u_0 = \\frac{1}{2}$. Étudie ensuite le signe de $u_n - 4$.",
              "$4n^2$ devient grand, mais $n^2 + 2$ aussi. Calcule $u_n - 4$ et regarde son signe."
            ],
            "explanation": "$u_n - 4 = \\frac{4n^2 + 1 - 4n^2 - 8}{n^2 + 2} = -\\frac{7}{n^2 + 2} < 0$ : $u_n < 4$ pour tout $n$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "La suite $v_n = \\sqrt{4 - \\frac{2}{1+n^2}}$ est bornée",
          "stepTheme": "La suite $v_n = \\sqrt{4 - \\frac{2}{1+n^2}}$ est bornée",
          "stepBadge": "La suite $v_n = \\sqrt{4 - \\frac{2}{1+n^2}}$ est bornée",
          "paragraphText": "• Soit $v_n = \\sqrt{4 - \\frac{2}{1+n^2}}$ pour $n \\in \\mathbb{N}$.\nComme $1 \\leq 1 + n^2$, on a $0 < \\frac{2}{1+n^2} \\leq 2$, donc $2 \\leq 4 - \\frac{2}{1+n^2} < 4$.\nEn prenant la racine carrée : $\\sqrt{2} \\leq v_n < 2$ pour tout $n$. La suite est minorée par $\\sqrt{2}$ et majorée par $2$ : elle est bornée.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p03_q6",
            "type": "mcq",
            "prompt": "Soit $v_n = \\sqrt{9 - \\frac{5}{1+n^2}}$ pour tout entier naturel $n$. Que peut-on dire de cette suite ?",
            "options": [
              "Elle est minorée par $2$ et majorée par $3$",
              "Elle est minorée par $3$ et majorée par $2$",
              "Elle est majorée par $2$",
              "Elle est minorée par $4$ et majorée par $9$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Un minorant est toujours plus petit qu'un majorant.",
              "Calcule $v_1 = \\sqrt{9 - 2{,}5} \\approx 2{,}55$ : est-il plus petit que $2$ ?",
              "C'est vrai pour le nombre sous la racine. Il reste à prendre la racine carrée."
            ],
            "explanation": "$0 < \\frac{5}{1+n^2} \\leq 5$, donc $4 \\leq 9 - \\frac{5}{1+n^2} < 9$, puis $2 \\leq v_n < 3$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier majorée, minorée, bornée",
          "stepTheme": "Retenir : relier majorée, minorée, bornée",
          "stepBadge": "Retenir : relier majorée, minorée, bornée",
          "paragraphText": "Une inégalité vraie pour tout n donne un majorant ou un minorant.\nAvant de continuer, vérifie que tu sais relier chaque hypothèse à sa conclusion, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p03_relier",
            "type": "match",
            "prompt": "Suites majorées, minorées, bornées : relie chaque hypothèse à sa conclusion.",
            "pairs": [
              {
                "left": "$u_n < -3$ pour tout $n$",
                "right": "Majorée par $-3$"
              },
              {
                "left": "$u_n \\geq 2$ pour tout $n$",
                "right": "Minorée par $2$"
              },
              {
                "left": "$|u_n| < 1$ pour tout $n$",
                "right": "Bornée"
              },
              {
                "left": "Un seul terme $u_n \\geq 0$",
                "right": "Ne suffit pas pour minorer"
              }
            ],
            "explanation": "Si tous les termes sont sous $-3$, $-3$ est un majorant ; s'ils sont tous au-dessus de $2$, $2$ est un minorant. $|u_n| < 1$ donne $-1 < u_n < 1$ : la suite est bornée. Une inégalité doit être vraie pour tout $n$, pas pour un seul terme."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l09_suites_p03_q1",
          "type": "fill_words",
          "prompt": "Si $u_n < 8$ pour tout entier naturel $n$, alors le nombre $10$ est ___ de la suite $(u_n)$.",
          "options": [
            "un majorant",
            "un minorant",
            "la limite"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$u_n < 8 < 10$ : tous les termes sont en dessous de $10$. Une suite majorée a une infinité de majorants."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p03_q2",
          "type": "mcq",
          "prompt": "Soit $u_n = n^2 - 6n + 5$ pour tout entier naturel $n$. On a $u_0 = 5$. La suite est-elle minorée par $0$ ?",
          "options": [
            "Non, car $u_3 = -4$",
            "Oui, car $u_0 = 5$ est positif",
            "Oui, car $n^2$ est toujours positif",
            "Non, car elle tend vers $+\\infty$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$u_3 = 9 - 18 + 5 = -4 < 0$ : un seul terme négatif suffit pour que $0$ ne soit pas un minorant."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p03_q3",
          "type": "true_false",
          "prompt": "La suite de terme général $u_n = 3 + n$, pour tout entier naturel $n$, est majorée par $3$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Faux : $u_n \\geq 3$ pour tout $n$, donc $3$ est un minorant. La suite tend vers $+\\infty$ : elle n'a aucun majorant."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p03_q4",
          "type": "fill_words",
          "prompt": "Pour tout entier naturel $n$, le nombre $u_n = 3 + 2\\cos n$ est compris entre ___.",
          "options": [
            "$1$ et $5$",
            "$-1$ et $1$",
            "$3$ et $5$",
            "$-2$ et $2$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$-1 \\leq \\cos n \\leq 1$, donc $-2 \\leq 2\\cos n \\leq 2$ et $1 \\leq u_n \\leq 5$ : la suite est bornée."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p03_q5",
          "type": "mcq",
          "prompt": "Soit $u_n = \\frac{4n^2 + 1}{n^2 + 2}$ pour tout entier naturel $n$. Que peut-on dire de cette suite ?",
          "options": [
            "$u_n < 4$ pour tout $n$ : elle est majorée par $4$",
            "$u_n > 4$ pour tout $n$ : elle est minorée par $4$",
            "$u_n = 4$ pour tout $n$ : elle est constante",
            "Elle n'est pas majorée"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Calcule $u_0 = \\frac{1}{2}$ : est-il plus grand que $4$ ?",
            "Calcule $u_0 = \\frac{1}{2}$. Étudie ensuite le signe de $u_n - 4$.",
            "$4n^2$ devient grand, mais $n^2 + 2$ aussi. Calcule $u_n - 4$ et regarde son signe."
          ],
          "explanation": "$u_n - 4 = \\frac{4n^2 + 1 - 4n^2 - 8}{n^2 + 2} = -\\frac{7}{n^2 + 2} < 0$ : $u_n < 4$ pour tout $n$."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p03_q6",
          "type": "mcq",
          "prompt": "Soit $v_n = \\sqrt{9 - \\frac{5}{1+n^2}}$ pour tout entier naturel $n$. Que peut-on dire de cette suite ?",
          "options": [
            "Elle est minorée par $2$ et majorée par $3$",
            "Elle est minorée par $3$ et majorée par $2$",
            "Elle est majorée par $2$",
            "Elle est minorée par $4$ et majorée par $9$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Un minorant est toujours plus petit qu'un majorant.",
            "Calcule $v_1 = \\sqrt{9 - 2{,}5} \\approx 2{,}55$ : est-il plus petit que $2$ ?",
            "C'est vrai pour le nombre sous la racine. Il reste à prendre la racine carrée."
          ],
          "explanation": "$0 < \\frac{5}{1+n^2} \\leq 5$, donc $4 \\leq 9 - \\frac{5}{1+n^2} < 9$, puis $2 \\leq v_n < 3$."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p03_relier",
          "type": "match",
          "prompt": "Suites majorées, minorées, bornées : relie chaque hypothèse à sa conclusion.",
          "pairs": [
            {
              "left": "$u_n < -3$ pour tout $n$",
              "right": "Majorée par $-3$"
            },
            {
              "left": "$u_n \\geq 2$ pour tout $n$",
              "right": "Minorée par $2$"
            },
            {
              "left": "$|u_n| < 1$ pour tout $n$",
              "right": "Bornée"
            },
            {
              "left": "Un seul terme $u_n \\geq 0$",
              "right": "Ne suffit pas pour minorer"
            }
          ],
          "explanation": "Si tous les termes sont sous $-3$, $-3$ est un majorant ; s'ils sont tous au-dessus de $2$, $2$ est un minorant. $|u_n| < 1$ donne $-1 < u_n < 1$ : la suite est bornée. Une inégalité doit être vraie pour tout $n$, pas pour un seul terme."
        }
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l09_suites_p04",
      "order": 4,
      "title": "Convergence d'une suite numérique",
      "summary": "Définition d'une suite convergente, limites de référence des suites puissances et propriétés de convergence des suites monotones.",
      "conceptExplanation": "Une suite $(u_n)$ est convergente lorsqu'elle admet une limite finie ; une suite qui n'est pas convergente est dite divergente.\nSi une suite admet une limite, cette limite est unique. Si $u_n = f(n)$ et $\\lim_{x \\to +\\infty} f(x) = l$, alors $\\lim_{n \\to +\\infty} u_n = l$.\nLimites de référence : si $\\alpha > 0$, $\\lim_{n \\to +\\infty} n^\\alpha = +\\infty$ et $\\lim_{n \\to +\\infty} \\frac{1}{n^\\alpha} = 0$.\nSuites monotones : toute suite décroissante et minorée est convergente ; toute suite croissante et majorée est convergente ; toute suite décroissante et non minorée diverge vers $-\\infty$ ; toute suite croissante et non majorée diverge vers $+\\infty$.",
      "keyRule": "Convergente = limite finie. Croissante et majorée → convergente. Décroissante et minorée → convergente.",
      "formulas": [
        {
          "name": "Limite de référence des puissances",
          "formula": "\\lim_{n \\to +\\infty} n^\\alpha = +\\infty \\quad (\\alpha > 0)",
          "note": "Et lim 1/n^α = 0 pour α > 0."
        },
        {
          "name": "Suite croissante et majorée",
          "formula": "(u_n) \\text{ croissante et majorée} \\Rightarrow (u_n) \\text{ convergente}",
          "note": "La limite est inférieure ou égale à tout majorant."
        },
        {
          "name": "Suite décroissante et minorée",
          "formula": "(u_n) \\text{ décroissante et minorée} \\Rightarrow (u_n) \\text{ convergente}",
          "note": "La limite est supérieure ou égale à tout minorant."
        }
      ],
      "workedExample": {
        "title": "La limite de $u_n = \\frac{3n^2 - 2n + 1}{n^3}$",
        "statement": "Soit la suite $(u_n)$ définie sur $\\mathbb{N}^*$ par $u_n = \\frac{3n^2 - 2n + 1}{n^3}$. Calcule sa limite.",
        "methodSteps": [
          "On pose $f(x) = \\frac{3x^2 - 2x + 1}{x^3}$ définie sur $[1 ; +\\infty[$ : pour tout $n$, $u_n = f(n)$.",
          "On a $\\lim_{x \\to +\\infty} f(x) = \\lim_{x \\to +\\infty} \\frac{3x^2}{x^3} = \\lim_{x \\to +\\infty} \\frac{3}{x} = 0$.",
          "Donc $\\lim_{n \\to +\\infty} u_n = 0$."
        ],
        "conclusion": "La suite $(u_n)$ converge vers $0$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Une suite constante est convergente",
          "stepTheme": "Une suite constante est convergente",
          "stepBadge": "Une suite constante est convergente",
          "paragraphText": "• Une suite est convergente lorsqu'elle admet une limite finie.\nUne suite constante, de terme général $u_n = c$, admet pour limite $c$ : elle est convergente.\nÀ l'inverse, une suite qui n'admet pas de limite finie est divergente.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p04_q1",
            "type": "mcq",
            "prompt": "Soit $u_n = (-1)^{2n}$ pour tout entier naturel $n$. Que peut-on dire de cette suite ?",
            "options": [
              "Elle converge vers $1$",
              "Elle n'a pas de limite",
              "Elle converge vers $0$",
              "Elle converge vers $-1$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$2n$ est toujours pair, donc $u_n = 1$ pour tout $n$ : la suite est constante, elle converge vers $1$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "piege",
          "stepTitle": "Une suite arithmétique de raison positive est-elle convergente ?",
          "stepTheme": "Une suite arithmétique de raison positive est-elle convergente ?",
          "stepBadge": "Une suite arithmétique de raison positive est-elle convergente ?",
          "paragraphText": "• Une suite arithmétique de raison $r > 0$ vérifie $u_n = nr + u_0$ : elle tend vers $+\\infty$.\nElle n'admet donc pas de limite finie : elle est divergente.\nSeule une suite arithmétique de raison nulle (suite constante) est convergente.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p04_q2",
            "type": "true_false",
            "prompt": "Une suite arithmétique de raison $-0{,}01$ diverge vers $-\\infty$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : $u_n = u_0 - 0{,}01n$. Même si la raison est très petite, $-0{,}01n$ tend vers $-\\infty$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Une suite géométrique de raison $q \\in ]-1 ; 1[$ est convergente",
          "stepTheme": "Une suite géométrique de raison $q \\in ]-1 ; 1[$ est convergente",
          "stepBadge": "Une suite géométrique de raison $q \\in ]-1 ; 1[$ est convergente",
          "paragraphText": "• Si $-1 < q < 1$, alors $\\lim_{n \\to +\\infty} q^n = 0$.\nUne suite géométrique de raison $q \\in ]-1 ; 1[$ converge donc vers $0$.\nSi $q > 1$, elle diverge vers $+\\infty$ ; si $q \\leq -1$, elle n'a pas de limite.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p04_q3",
            "type": "fill_words",
            "prompt": "La suite de terme général $u_n = 7 + 5 \\times (0{,}3)^n$ converge vers ___.",
            "options": [
              "$7$",
              "$12$",
              "$0$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "C'est $u_0$, le premier terme. Vers quoi tend $(0{,}3)^n$ quand $n$ devient grand ?",
              "C'est $(0{,}3)^n$ qui tend vers $0$. Que reste-t-il dans $u_n$ ?"
            ],
            "explanation": "$-1 < 0{,}3 < 1$, donc $(0{,}3)^n \\to 0$ et $u_n \\to 7 + 5 \\times 0 = 7$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "La limite de $n^{-2}$",
          "stepTheme": "La limite de $n^{-2}$",
          "stepBadge": "La limite de $n^{-2}$",
          "paragraphText": "• Pour $\\alpha > 0$, $\\lim_{n \\to +\\infty} \\frac{1}{n^\\alpha} = 0$.\nIci $n^{-2} = \\frac{1}{n^2}$ avec $\\alpha = 2 > 0$.\nDonc $\\lim_{n \\to +\\infty} n^{-2} = 0$.",
          "konanTip": "Le PDF (p. 5) écrit « lim f(x) = 3 » puis « Donc : lim u_n = 0 » pour la limite de (3n²−2n+1)/n³ : la valeur retenue est 0, conforme au calcul.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p04_q4",
            "type": "fill_words",
            "prompt": "La limite de $\\frac{3}{n^2} - 5$ quand $n$ tend vers $+\\infty$ vaut ___.",
            "options": [
              "$-5$",
              "$-2$",
              "$0$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$\\frac{3}{n^2} \\to 0$, donc $\\frac{3}{n^2} - 5 \\to -5$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "La limite de $n^3$",
          "stepTheme": "La limite de $n^3$",
          "stepBadge": "La limite de $n^3$",
          "paragraphText": "• Pour $\\alpha > 0$, $\\lim_{n \\to +\\infty} n^\\alpha = +\\infty$.\nIci $n^3$ avec $\\alpha = 3 > 0$.\nDonc $\\lim_{n \\to +\\infty} n^3 = +\\infty$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p04_q5",
            "type": "mcq",
            "prompt": "Que vaut $\\lim_{n \\to +\\infty} (2 - n^3)$ ?",
            "options": [
              "$-\\infty$",
              "$+\\infty$",
              "$2$",
              "$0$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$n^3 \\to +\\infty$, donc $-n^3 \\to -\\infty$ et $2 - n^3 \\to -\\infty$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "La suite $u_n = 1 + \\frac{1}{2^2} + \\cdots + \\frac{1}{n^2}$ converge",
          "stepTheme": "La suite $u_n = 1 + \\frac{1}{2^2} + \\cdots + \\frac{1}{n^2}$ converge",
          "stepBadge": "La suite $u_n = 1 + \\frac{1}{2^2} + \\cdots + \\frac{1}{n^2}$ converge",
          "paragraphText": "• Soit $u_n = \\sum_{k=1}^{n} \\frac{1}{k^2} = 1 + \\frac{1}{2^2} + \\frac{1}{3^2} + \\cdots + \\frac{1}{n^2}$.\nOn a $u_{n+1} - u_n = \\frac{1}{(n+1)^2} > 0$ : la suite est strictement croissante.\nDe plus, pour $k \\geq 2$, $\\frac{1}{k^2} \\leq \\frac{1}{k-1} - \\frac{1}{k}$, donc $u_n \\leq 2 - \\frac{1}{n} < 2$ : la suite est majorée par $2$.\nCroissante et majorée, elle converge. (Euler a démontré que sa limite vaut $\\frac{\\pi^2}{6}$.)",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p04_q6",
            "type": "mcq",
            "prompt": "Soit $u_n = \\frac{1}{1 \\times 2} + \\frac{1}{2 \\times 3} + \\cdots + \\frac{1}{n(n+1)}$ pour $n \\geq 1$. Que peut-on dire de cette suite ? (Aide : $\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}$.)",
            "options": [
              "Elle converge vers $1$",
              "Elle diverge vers $+\\infty$",
              "Elle converge vers $0$",
              "Elle n'a pas de limite"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "On ajoute toujours des nombres positifs, mais de plus en plus petits. Écris la somme avec $\\frac{1}{k} - \\frac{1}{k+1}$ : beaucoup de termes s'annulent.",
              "C'est le dernier morceau ajouté qui tend vers $0$. Mais $u_1 = \\frac{1}{2}$ et la suite est croissante.",
              "Écris $u_3 = \\left(1 - \\frac{1}{2}\\right) + \\left(\\frac{1}{2} - \\frac{1}{3}\\right) + \\left(\\frac{1}{3} - \\frac{1}{4}\\right)$ : que reste-t-il ?"
            ],
            "explanation": "Les termes s'annulent deux à deux : $u_n = 1 - \\frac{1}{n+1}$, et $\\frac{1}{n+1} \\to 0$. La suite converge vers $1$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la convergence",
          "stepTheme": "Retenir : relier la convergence",
          "stepBadge": "Retenir : relier la convergence",
          "paragraphText": "Une suite converge si elle a une limite finie.\nAvant de continuer, vérifie que tu sais relier chaque suite à son comportement, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p04_relier",
            "type": "match",
            "prompt": "Convergence d'une suite numérique : relie chaque suite à son comportement.",
            "pairs": [
              {
                "left": "Suite constante $u_n = c$",
                "right": "Converge vers $c$"
              },
              {
                "left": "Arithmétique de raison $r > 0$",
                "right": "Tend vers $+\\infty$"
              },
              {
                "left": "Géométrique de raison $q \\in ]-1 ; 1[$",
                "right": "Converge vers $0$"
              },
              {
                "left": "Croissante et majorée",
                "right": "Convergente"
              }
            ],
            "explanation": "Une suite constante converge vers sa valeur. Une suite arithmétique de raison positive tend vers $+\\infty$ : elle diverge. Si $-1 < q < 1$, $q^n \\to 0$. Une suite croissante et majorée converge (de même, décroissante et minorée)."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l09_suites_p04_q1",
          "type": "mcq",
          "prompt": "Soit $u_n = (-1)^{2n}$ pour tout entier naturel $n$. Que peut-on dire de cette suite ?",
          "options": [
            "Elle converge vers $1$",
            "Elle n'a pas de limite",
            "Elle converge vers $0$",
            "Elle converge vers $-1$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$2n$ est toujours pair, donc $u_n = 1$ pour tout $n$ : la suite est constante, elle converge vers $1$."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p04_q2",
          "type": "true_false",
          "prompt": "Une suite arithmétique de raison $-0{,}01$ diverge vers $-\\infty$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : $u_n = u_0 - 0{,}01n$. Même si la raison est très petite, $-0{,}01n$ tend vers $-\\infty$."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p04_q3",
          "type": "fill_words",
          "prompt": "La suite de terme général $u_n = 7 + 5 \\times (0{,}3)^n$ converge vers ___.",
          "options": [
            "$7$",
            "$12$",
            "$0$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "C'est $u_0$, le premier terme. Vers quoi tend $(0{,}3)^n$ quand $n$ devient grand ?",
            "C'est $(0{,}3)^n$ qui tend vers $0$. Que reste-t-il dans $u_n$ ?"
          ],
          "explanation": "$-1 < 0{,}3 < 1$, donc $(0{,}3)^n \\to 0$ et $u_n \\to 7 + 5 \\times 0 = 7$."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p04_q4",
          "type": "fill_words",
          "prompt": "La limite de $\\frac{3}{n^2} - 5$ quand $n$ tend vers $+\\infty$ vaut ___.",
          "options": [
            "$-5$",
            "$-2$",
            "$0$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$\\frac{3}{n^2} \\to 0$, donc $\\frac{3}{n^2} - 5 \\to -5$."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p04_q5",
          "type": "mcq",
          "prompt": "Que vaut $\\lim_{n \\to +\\infty} (2 - n^3)$ ?",
          "options": [
            "$-\\infty$",
            "$+\\infty$",
            "$2$",
            "$0$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$n^3 \\to +\\infty$, donc $-n^3 \\to -\\infty$ et $2 - n^3 \\to -\\infty$."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p04_q6",
          "type": "mcq",
          "prompt": "Soit $u_n = \\frac{1}{1 \\times 2} + \\frac{1}{2 \\times 3} + \\cdots + \\frac{1}{n(n+1)}$ pour $n \\geq 1$. Que peut-on dire de cette suite ? (Aide : $\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}$.)",
          "options": [
            "Elle converge vers $1$",
            "Elle diverge vers $+\\infty$",
            "Elle converge vers $0$",
            "Elle n'a pas de limite"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "On ajoute toujours des nombres positifs, mais de plus en plus petits. Écris la somme avec $\\frac{1}{k} - \\frac{1}{k+1}$ : beaucoup de termes s'annulent.",
            "C'est le dernier morceau ajouté qui tend vers $0$. Mais $u_1 = \\frac{1}{2}$ et la suite est croissante.",
            "Écris $u_3 = \\left(1 - \\frac{1}{2}\\right) + \\left(\\frac{1}{2} - \\frac{1}{3}\\right) + \\left(\\frac{1}{3} - \\frac{1}{4}\\right)$ : que reste-t-il ?"
          ],
          "explanation": "Les termes s'annulent deux à deux : $u_n = 1 - \\frac{1}{n+1}$, et $\\frac{1}{n+1} \\to 0$. La suite converge vers $1$."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p04_relier",
          "type": "match",
          "prompt": "Convergence d'une suite numérique : relie chaque suite à son comportement.",
          "pairs": [
            {
              "left": "Suite constante $u_n = c$",
              "right": "Converge vers $c$"
            },
            {
              "left": "Arithmétique de raison $r > 0$",
              "right": "Tend vers $+\\infty$"
            },
            {
              "left": "Géométrique de raison $q \\in ]-1 ; 1[$",
              "right": "Converge vers $0$"
            },
            {
              "left": "Croissante et majorée",
              "right": "Convergente"
            }
          ],
          "explanation": "Une suite constante converge vers sa valeur. Une suite arithmétique de raison positive tend vers $+\\infty$ : elle diverge. Si $-1 < q < 1$, $q^n \\to 0$. Une suite croissante et majorée converge (de même, décroissante et minorée)."
        }
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l09_suites_p05",
      "order": 5,
      "title": "Limites de référence et croissances comparées",
      "summary": "Les limites des suites géométriques et puissances selon la raison ou l'exposant, et les croissances comparées de ln n, n^α et a^n.",
      "conceptExplanation": "Suites géométriques $(a^n)$ : si $-1 < a < 1$, $\\lim_{n \\to +\\infty} a^n = 0$ ; si $a = 1$, $\\lim_{n \\to +\\infty} a^n = 1$ ; si $a > 1$, $\\lim_{n \\to +\\infty} a^n = +\\infty$ ; si $a \\leq -1$, la suite $(a^n)$ n'a pas de limite.\nSuites puissances $(n^\\alpha)$ : si $\\alpha < 0$, $\\lim_{n \\to +\\infty} n^\\alpha = 0$ ; si $\\alpha = 0$, $\\lim_{n \\to +\\infty} n^\\alpha = 1$ ; si $\\alpha > 0$, $\\lim_{n \\to +\\infty} n^\\alpha = +\\infty$.\nSuite logarithme : $\\lim_{n \\to +\\infty} \\ln n = +\\infty$.\nCroissances comparées : si $\\alpha > 0$, $\\lim_{n \\to +\\infty} \\frac{\\ln n}{n^\\alpha} = 0$ ; si $a > 1$ et $\\alpha > 0$, $\\lim_{n \\to +\\infty} \\frac{n^\\alpha}{a^n} = 0$ ; si $0 < a < 1$ et $\\alpha < 0$, $\\lim_{n \\to +\\infty} \\frac{n^\\alpha}{a^n} = +\\infty$.",
      "keyRule": "a^n : |a|<1 → 0 ; a>1 → +∞ ; a≤−1 → pas de limite. n^α : α<0 → 0 ; α>0 → +∞. ln n << n^α << a^n.",
      "formulas": [
        {
          "name": "Limite d'une suite géométrique",
          "formula": "-1 < a < 1 \\Rightarrow \\lim_{n \\to +\\infty} a^n = 0",
          "note": "Si a > 1, la limite est +∞ ; si a ≤ −1, pas de limite."
        },
        {
          "name": "Croissance comparée logarithme et puissance",
          "formula": "\\alpha > 0 \\Rightarrow \\lim_{n \\to +\\infty} \\frac{\\ln n}{n^\\alpha} = 0",
          "note": "Le logarithme est négligeable devant toute puissance."
        },
        {
          "name": "Croissance comparée puissance et exponentielle",
          "formula": "a > 1, \\alpha > 0 \\Rightarrow \\lim_{n \\to +\\infty} \\frac{n^\\alpha}{a^n} = 0",
          "note": "La puissance est négligeable devant l'exponentielle."
        }
      ],
      "workedExample": {
        "title": "La limite de $u_n = \\frac{\\sqrt{n}}{\\ln n}$",
        "statement": "Calcule la limite de la suite $(u_n)$ définie par $u_n = \\frac{\\sqrt{n}}{\\ln n}$.",
        "methodSteps": [
          "On a $u_n = \\frac{\\sqrt{n}}{\\ln n} = \\frac{1}{\\frac{\\ln n}{\\sqrt{n}}}$.",
          "Or, par croissance comparée, $\\lim_{n \\to +\\infty} \\frac{\\ln n}{n^{1/2}} = 0$ (ici $\\alpha = \\frac{1}{2} > 0$).",
          "Donc $\\lim_{n \\to +\\infty} u_n = +\\infty$."
        ],
        "conclusion": "La suite $(u_n)$ définie par $u_n = \\frac{\\sqrt{n}}{\\ln n}$ diverge vers $+\\infty$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "exemple",
          "stepTitle": "La limite de $n^{-3}$",
          "stepTheme": "La limite de $n^{-3}$",
          "stepBadge": "La limite de $n^{-3}$",
          "paragraphText": "• Pour $\\alpha < 0$, $\\lim_{n \\to +\\infty} n^\\alpha = 0$.\nIci $n^{-3}$ avec $\\alpha = -3 < 0$.\nDonc $\\lim_{n \\to +\\infty} n^{-3} = 0$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p05_q1",
            "type": "mcq",
            "prompt": "Que vaut $\\lim_{n \\to +\\infty} n^2 \\times n^{-3}$ ?",
            "options": [
              "$0$",
              "$1$",
              "$+\\infty$",
              "Elle n'existe pas"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$n^2 \\times n^{-3} = n^{-1} = \\frac{1}{n}$, qui tend vers $0$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "La limite de $n^{2/3}$",
          "stepTheme": "La limite de $n^{2/3}$",
          "stepBadge": "La limite de $n^{2/3}$",
          "paragraphText": "• Pour $\\alpha > 0$, $\\lim_{n \\to +\\infty} n^\\alpha = +\\infty$.\nIci $n^{2/3}$ avec $\\alpha = \\frac{2}{3} > 0$.\nDonc $\\lim_{n \\to +\\infty} n^{2/3} = +\\infty$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p05_q2",
            "type": "mcq",
            "prompt": "Que vaut $\\lim_{n \\to +\\infty} \\frac{n^2}{n^{4/3}}$ ?",
            "options": [
              "$+\\infty$",
              "$0$",
              "$1$",
              "$\\frac{3}{2}$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$\\frac{n^2}{n^{4/3}} = n^{2 - 4/3} = n^{2/3}$, et $\\frac{2}{3} > 0$ : la limite est $+\\infty$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "La limite de $(-3)^n$",
          "stepTheme": "La limite de $(-3)^n$",
          "stepBadge": "La limite de $(-3)^n$",
          "paragraphText": "• Pour une suite géométrique de raison $a \\leq -1$, la suite $(a^n)$ n'a pas de limite.\nIci $a = -3 \\leq -1$ : les termes alternent entre des valeurs positives et négatives de plus en plus grandes en valeur absolue.\nDonc $\\lim_{n \\to +\\infty} (-3)^n$ n'existe pas.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p05_q3",
            "type": "mcq",
            "prompt": "Que vaut $\\lim_{n \\to +\\infty} \\frac{(-3)^n}{4^n}$ ?",
            "options": [
              "$0$",
              "Elle n'existe pas",
              "$+\\infty$",
              "$-\\frac{3}{4}$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "$(-3)^n$ seul n'a pas de limite, mais ici on divise par $4^n$. Écris le tout comme une seule puissance.",
              "Écris $\\frac{(-3)^n}{4^n} = \\left(-\\frac{3}{4}\\right)^n$ : la raison est-elle plus grande que $1$ ?",
              "C'est la raison de la suite géométrique, pas sa limite. Que devient $\\left(-\\frac{3}{4}\\right)^n$ quand $n$ grandit ?"
            ],
            "explanation": "$\\frac{(-3)^n}{4^n} = \\left(-\\frac{3}{4}\\right)^n$, et $-1 < -\\frac{3}{4} < 1$ : la limite est $0$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "La limite de $\\left(-\\frac{2}{e}\\right)^n$",
          "stepTheme": "La limite de $\\left(-\\frac{2}{e}\\right)^n$",
          "stepBadge": "La limite de $\\left(-\\frac{2}{e}\\right)^n$",
          "paragraphText": "• Pour une suite géométrique de raison $a$ avec $-1 < a < 1$, $\\lim_{n \\to +\\infty} a^n = 0$.\nIci $a = -\\frac{2}{e}$ et $\\left|-\\frac{2}{e}\\right| = \\frac{2}{e} \\approx 0{,}74 < 1$.\nDonc $\\lim_{n \\to +\\infty} \\left(-\\frac{2}{e}\\right)^n = 0$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p05_q4",
            "type": "fill_words",
            "prompt": "La limite de $3 + \\left(-\\frac{e}{4}\\right)^n$ quand $n$ tend vers $+\\infty$ vaut ___.",
            "options": [
              "$3$",
              "$4$",
              "$0$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$e \\approx 2{,}72 < 4$, donc $\\left|-\\frac{e}{4}\\right| < 1$ et $\\left(-\\frac{e}{4}\\right)^n \\to 0$ : il reste $3$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "Croissance comparée : $\\frac{\\ln n}{n^a}$ tend vers $0$",
          "stepTheme": "Croissance comparée : $\\frac{\\ln n}{n^a}$ tend vers $0$",
          "stepBadge": "Croissance comparée : $\\frac{\\ln n}{n^a}$ tend vers $0$",
          "paragraphText": "• Si $a > 0$, alors $\\lim_{n \\to +\\infty} \\frac{\\ln n}{n^a} = 0$ : le logarithme est négligeable devant toute puissance de $n$.\nDe même, si $a > 1$ et $\\alpha > 0$, alors $\\lim_{n \\to +\\infty} \\frac{n^\\alpha}{a^n} = 0$ : la puissance est négligeable devant l'exponentielle.\nEt si $0 < a < 1$ et $\\alpha < 0$, alors $\\lim_{n \\to +\\infty} \\frac{n^\\alpha}{a^n} = +\\infty$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p05_q5",
            "type": "true_false",
            "prompt": "On a $\\lim_{n \\to +\\infty} \\frac{n^5}{2^n} = +\\infty$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : par croissances comparées, $2^n$ l'emporte sur toute puissance de $n$. La limite est $0$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "La limite de $\\left(\\frac{7}{5}\\right)^n$",
          "stepTheme": "La limite de $\\left(\\frac{7}{5}\\right)^n$",
          "stepBadge": "La limite de $\\left(\\frac{7}{5}\\right)^n$",
          "paragraphText": "• Pour une suite géométrique de raison $a > 1$, $\\lim_{n \\to +\\infty} a^n = +\\infty$.\nIci $a = \\frac{7}{5} > 1$.\nDonc $\\lim_{n \\to +\\infty} \\left(\\frac{7}{5}\\right)^n = +\\infty$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p05_q6",
            "type": "fill_words",
            "prompt": "La limite de $\\frac{7^n}{5^{n+1}}$ quand $n$ tend vers $+\\infty$ vaut ___.",
            "options": [
              "$+\\infty$",
              "$0$",
              "$\\frac{1}{5}$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Écris $\\frac{7^n}{5^{n+1}} = \\frac{1}{5} \\times \\left(\\frac{7}{5}\\right)^n$ : la raison est-elle plus petite ou plus grande que $1$ ?",
              "$\\frac{1}{5}$ est bien en facteur. Mais que devient $\\left(\\frac{7}{5}\\right)^n$, qui le multiplie ?"
            ],
            "explanation": "$\\frac{7^n}{5^{n+1}} = \\frac{1}{5} \\times \\left(\\frac{7}{5}\\right)^n$, et $\\frac{7}{5} > 1$ : la limite est $+\\infty$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les limites de référence",
          "stepTheme": "Retenir : relier les limites de référence",
          "stepBadge": "Retenir : relier les limites de référence",
          "paragraphText": "La raison d'une suite géométrique décide de sa limite.\nAvant de continuer, vérifie que tu sais relier chaque suite à sa limite, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p05_relier",
            "type": "match",
            "prompt": "Limites de référence et croissances comparées : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$(-3)^n$",
                "right": "Pas de limite"
              },
              {
                "left": "$\\left(-\\frac{2}{e}\\right)^n$",
                "right": "Tend vers $0$"
              },
              {
                "left": "$\\left(\\frac{7}{5}\\right)^n$",
                "right": "Tend vers $+\\infty$"
              },
              {
                "left": "Classement des croissances",
                "right": "$\\ln n \\ll n^\\alpha \\ll a^n$ ($a > 1$)"
              }
            ],
            "explanation": "Pour $a^n$ : si $a \\leq -1$, pas de limite ($(-3)^n$ alterne) ; si $-1 < a < 1$, limite $0$ (car $\\frac{2}{e} < 1$) ; si $a > 1$, limite $+\\infty$. Le logarithme est négligeable devant les puissances, elles-mêmes négligeables devant $a^n$ pour $a > 1$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l09_suites_p05_q1",
          "type": "mcq",
          "prompt": "Que vaut $\\lim_{n \\to +\\infty} n^2 \\times n^{-3}$ ?",
          "options": [
            "$0$",
            "$1$",
            "$+\\infty$",
            "Elle n'existe pas"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$n^2 \\times n^{-3} = n^{-1} = \\frac{1}{n}$, qui tend vers $0$."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p05_q2",
          "type": "mcq",
          "prompt": "Que vaut $\\lim_{n \\to +\\infty} \\frac{n^2}{n^{4/3}}$ ?",
          "options": [
            "$+\\infty$",
            "$0$",
            "$1$",
            "$\\frac{3}{2}$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$\\frac{n^2}{n^{4/3}} = n^{2 - 4/3} = n^{2/3}$, et $\\frac{2}{3} > 0$ : la limite est $+\\infty$."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p05_q3",
          "type": "mcq",
          "prompt": "Que vaut $\\lim_{n \\to +\\infty} \\frac{(-3)^n}{4^n}$ ?",
          "options": [
            "$0$",
            "Elle n'existe pas",
            "$+\\infty$",
            "$-\\frac{3}{4}$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "$(-3)^n$ seul n'a pas de limite, mais ici on divise par $4^n$. Écris le tout comme une seule puissance.",
            "Écris $\\frac{(-3)^n}{4^n} = \\left(-\\frac{3}{4}\\right)^n$ : la raison est-elle plus grande que $1$ ?",
            "C'est la raison de la suite géométrique, pas sa limite. Que devient $\\left(-\\frac{3}{4}\\right)^n$ quand $n$ grandit ?"
          ],
          "explanation": "$\\frac{(-3)^n}{4^n} = \\left(-\\frac{3}{4}\\right)^n$, et $-1 < -\\frac{3}{4} < 1$ : la limite est $0$."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p05_q4",
          "type": "fill_words",
          "prompt": "La limite de $3 + \\left(-\\frac{e}{4}\\right)^n$ quand $n$ tend vers $+\\infty$ vaut ___.",
          "options": [
            "$3$",
            "$4$",
            "$0$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$e \\approx 2{,}72 < 4$, donc $\\left|-\\frac{e}{4}\\right| < 1$ et $\\left(-\\frac{e}{4}\\right)^n \\to 0$ : il reste $3$."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p05_q5",
          "type": "true_false",
          "prompt": "On a $\\lim_{n \\to +\\infty} \\frac{n^5}{2^n} = +\\infty$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Faux : par croissances comparées, $2^n$ l'emporte sur toute puissance de $n$. La limite est $0$."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p05_q6",
          "type": "fill_words",
          "prompt": "La limite de $\\frac{7^n}{5^{n+1}}$ quand $n$ tend vers $+\\infty$ vaut ___.",
          "options": [
            "$+\\infty$",
            "$0$",
            "$\\frac{1}{5}$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Écris $\\frac{7^n}{5^{n+1}} = \\frac{1}{5} \\times \\left(\\frac{7}{5}\\right)^n$ : la raison est-elle plus petite ou plus grande que $1$ ?",
            "$\\frac{1}{5}$ est bien en facteur. Mais que devient $\\left(\\frac{7}{5}\\right)^n$, qui le multiplie ?"
          ],
          "explanation": "$\\frac{7^n}{5^{n+1}} = \\frac{1}{5} \\times \\left(\\frac{7}{5}\\right)^n$, et $\\frac{7}{5} > 1$ : la limite est $+\\infty$."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p05_relier",
          "type": "match",
          "prompt": "Limites de référence et croissances comparées : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$(-3)^n$",
              "right": "Pas de limite"
            },
            {
              "left": "$\\left(-\\frac{2}{e}\\right)^n$",
              "right": "Tend vers $0$"
            },
            {
              "left": "$\\left(\\frac{7}{5}\\right)^n$",
              "right": "Tend vers $+\\infty$"
            },
            {
              "left": "Classement des croissances",
              "right": "$\\ln n \\ll n^\\alpha \\ll a^n$ ($a > 1$)"
            }
          ],
          "explanation": "Pour $a^n$ : si $a \\leq -1$, pas de limite ($(-3)^n$ alterne) ; si $-1 < a < 1$, limite $0$ (car $\\frac{2}{e} < 1$) ; si $a > 1$, limite $+\\infty$. Le logarithme est négligeable devant les puissances, elles-mêmes négligeables devant $a^n$ pour $a > 1$."
        }
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l09_suites_p06",
      "order": 6,
      "title": "Comparaison, suites récurrentes et situation complexe",
      "summary": "Théorèmes de comparaison et d'encadrement, limite d'une suite du type f(u_n), limite d'une suite récurrente et retour sur la situation du véhicule.",
      "conceptExplanation": "Comparaison : si $u_n \\leq v_n$ à partir d'un certain rang et si $(u_n)$ et $(v_n)$ convergent, alors $\\lim u_n \\leq \\lim v_n$.\nSi $u_n \\leq v_n$ à partir d'un certain rang et $\\lim v_n = -\\infty$, alors $\\lim u_n = -\\infty$ ; si $u_n \\geq v_n$ à partir d'un certain rang et $\\lim v_n = +\\infty$, alors $\\lim u_n = +\\infty$.\nEncadrement (gendarmes) : si $v_n \\leq u_n \\leq w_n$ à partir d'un certain rang et si $(v_n)$ et $(w_n)$ convergent vers $l$, alors $(u_n)$ converge vers $l$.\nSuite du type $v_n = f(u_n)$ : si $\\lim u_n = a$ et $\\lim_{x \\to a} f(x) = l$, alors $\\lim v_n = l$.\nSuite récurrente $u_{n+1} = f(u_n)$ avec $f$ continue sur $K$ : si $(u_n)$ converge, sa limite est une solution de l'équation $f(x) = x$ dans $K$.",
      "keyRule": "Comparaison et gendarmes ; v(n)=f(u(n)) : limite composée ; récurrente convergente : limite = point fixe de f.",
      "formulas": [
        {
          "name": "Théorème des gendarmes",
          "formula": "v_n \\leq u_n \\leq w_n, \\lim v_n = \\lim w_n = l \\Rightarrow \\lim u_n = l",
          "note": "À partir d'un certain rang."
        },
        {
          "name": "Limite d'une suite composée",
          "formula": "\\lim u_n = a, \\lim_{x \\to a} f(x) = l \\Rightarrow \\lim f(u_n) = l",
          "note": "Suite v_n = f(u_n)."
        },
        {
          "name": "Limite d'une suite récurrente",
          "formula": "u_{n+1} = f(u_n), f \\text{ continue}, (u_n) \\text{ convergente} \\Rightarrow \\lim u_n = x \\text{ avec } f(x) = x",
          "note": "La limite est un point fixe de f."
        }
      ],
      "workedExample": {
        "title": "La limite de $u_n = -n + \\cos n$",
        "statement": "Soit la suite $(u_n)$ définie sur $\\mathbb{N}$ par $u_n = -n + \\cos n$. Calcule sa limite.",
        "methodSteps": [
          "Comme $\\cos n \\leq 1$ pour tout $n$, on a $u_n \\leq -n + 1$ pour tout $n$.",
          "Or $\\lim_{n \\to +\\infty} (-n + 1) = -\\infty$.",
          "Par comparaison, $\\lim_{n \\to +\\infty} u_n = -\\infty$."
        ],
        "conclusion": "La suite $(u_n)$ définie par $u_n = -n + \\cos n$ diverge vers $-\\infty$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "exemple",
          "stepTitle": "La limite de $\\frac{\\ln(n+1)}{n}$",
          "stepTheme": "La limite de $\\frac{\\ln(n+1)}{n}$",
          "stepBadge": "La limite de $\\frac{\\ln(n+1)}{n}$",
          "paragraphText": "• On a $\\frac{\\ln(n+1)}{n} = \\frac{\\ln(n+1)}{n+1} \\times \\frac{n+1}{n}$.\nOr $\\lim_{n \\to +\\infty} \\frac{\\ln(n+1)}{n+1} = 0$ (croissance comparée) et $\\lim_{n \\to +\\infty} \\frac{n+1}{n} = 1$.\nDonc $\\lim_{n \\to +\\infty} \\frac{\\ln(n+1)}{n} = 0$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p06_q1",
            "type": "mcq",
            "prompt": "Que vaut $\\lim_{n \\to +\\infty} \\frac{2n - \\ln(n+1)}{n}$ ?",
            "options": [
              "$2$",
              "$0$",
              "$+\\infty$",
              "$1$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$\\frac{2n - \\ln(n+1)}{n} = 2 - \\frac{\\ln(n+1)}{n}$, et $\\frac{\\ln(n+1)}{n} \\to 0$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "La limite de $\\sqrt{n^2 + 1} - n$",
          "stepTheme": "La limite de $\\sqrt{n^2 + 1} - n$",
          "stepBadge": "La limite de $\\sqrt{n^2 + 1} - n$",
          "paragraphText": "• On multiplie par la quantité conjuguée : $\\sqrt{n^2 + 1} - n = \\frac{1}{\\sqrt{n^2 + 1} + n}$.\nOr $\\lim_{n \\to +\\infty} \\left(\\sqrt{n^2 + 1} + n\\right) = +\\infty$.\nDonc $\\lim_{n \\to +\\infty} \\left(\\sqrt{n^2 + 1} - n\\right) = 0$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p06_q2",
            "type": "fill_words",
            "prompt": "La limite de $\\sqrt{n^2 + 6n} - n$ quand $n$ tend vers $+\\infty$ vaut ___.",
            "options": [
              "$3$",
              "$0$",
              "$+\\infty$",
              "$6$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Deux quantités très grandes ne se compensent pas forcément. Multiplie par la quantité conjuguée : $\\frac{6n}{\\sqrt{n^2 + 6n} + n}$.",
              "Multiplie par la quantité conjuguée : $\\frac{6n}{\\sqrt{n^2 + 6n} + n}$, puis divise en haut et en bas par $n$.",
              "Le numérateur est bon. Mais au dénominateur, $\\sqrt{1 + \\frac{6}{n}} + 1$ tend vers quel nombre ?"
            ],
            "explanation": "$\\sqrt{n^2 + 6n} - n = \\frac{6n}{\\sqrt{n^2 + 6n} + n} = \\frac{6}{\\sqrt{1 + \\frac{6}{n}} + 1} \\to \\frac{6}{2} = 3$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "La limite de $-n + \\cos n$ par comparaison",
          "stepTheme": "La limite de $-n + \\cos n$ par comparaison",
          "stepBadge": "La limite de $-n + \\cos n$ par comparaison",
          "paragraphText": "• Comme $\\cos n \\leq 1$ pour tout $n$, on a $u_n = -n + \\cos n \\leq -n + 1$ pour tout $n$.\nOr $\\lim_{n \\to +\\infty} (-n + 1) = -\\infty$.\nPar le théorème de comparaison, $\\lim_{n \\to +\\infty} u_n = -\\infty$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p06_q3",
            "type": "true_false",
            "prompt": "Pour $u_n = 2n - 5\\sin n$, on a $\\lim_{n \\to +\\infty} u_n = +\\infty$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : $\\sin n \\leq 1$, donc $u_n \\geq 2n - 5$, et $2n - 5 \\to +\\infty$. Par comparaison, $u_n \\to +\\infty$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "La limite de $n^2 + (-1)^n$ par comparaison",
          "stepTheme": "La limite de $n^2 + (-1)^n$ par comparaison",
          "stepBadge": "La limite de $n^2 + (-1)^n$ par comparaison",
          "paragraphText": "• Comme $(-1)^n \\geq -1$ pour tout $n$, on a $v_n = n^2 + (-1)^n \\geq n^2 - 1$ pour tout $n$.\nOr $\\lim_{n \\to +\\infty} (n^2 - 1) = +\\infty$.\nPar le théorème de comparaison, $\\lim_{n \\to +\\infty} v_n = +\\infty$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p06_q4",
            "type": "mcq",
            "prompt": "Soit $v_n = 4(-1)^n - n^2$. Que vaut $\\lim_{n \\to +\\infty} v_n$ ?",
            "options": [
              "$-\\infty$",
              "$+\\infty$",
              "Elle n'existe pas",
              "$4$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$(-1)^n \\leq 1$, donc $v_n \\leq 4 - n^2$, et $4 - n^2 \\to -\\infty$. Par comparaison, $v_n \\to -\\infty$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "La limite de $n\\sin\\left(\\frac{1}{n}\\right)$",
          "stepTheme": "La limite de $n\\sin\\left(\\frac{1}{n}\\right)$",
          "stepBadge": "La limite de $n\\sin\\left(\\frac{1}{n}\\right)$",
          "paragraphText": "• On écrit $v_n = n\\sin\\left(\\frac{1}{n}\\right) = \\frac{\\sin\\left(\\frac{1}{n}\\right)}{\\frac{1}{n}} = f(u_n)$ avec $u_n = \\frac{1}{n}$ et $f(x) = \\frac{\\sin x}{x}$.\nOn a $\\lim_{n \\to +\\infty} u_n = 0$ et $\\lim_{x \\to 0} f(x) = 1$.\nDonc $\\lim_{n \\to +\\infty} v_n = 1$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p06_q5",
            "type": "fill_words",
            "prompt": "La limite de $n\\sin\\left(\\frac{3}{n}\\right)$ quand $n$ tend vers $+\\infty$ vaut ___.",
            "options": [
              "$3$",
              "$1$",
              "$0$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$n\\sin\\left(\\frac{3}{n}\\right) = 3 \\times \\frac{\\sin h}{h}$ avec $h = \\frac{3}{n} \\to 0$ : la limite est $3 \\times 1 = 3$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "La limite d'une suite récurrente convergente",
          "stepTheme": "La limite d'une suite récurrente convergente",
          "stepBadge": "La limite d'une suite récurrente convergente",
          "paragraphText": "• Soit $(u_n)$ définie par $u_0 = 0{,}8$ et $u_{n+1} = \\frac{1}{2}u_n\\left(1 + \\frac{1}{2}u_n\\right)$ ; on suppose qu'elle est décroissante et que $0 \\leq u_n \\leq 1$ pour tout $n$.\nDécroissante et minorée par $0$, elle converge. Sa limite est un point fixe de $f(x) = \\frac{1}{2}x\\left(1 + \\frac{1}{2}x\\right)$.\nOr $f(x) = x$ donne $x^2 - 2x = 0$, soit $x = 0$ ou $x = 2$ ; comme $2 \\notin [0 ; 1]$, la limite est $0$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p06_q6",
            "type": "mcq",
            "prompt": "La suite définie par $u_0 = 0$ et $u_{n+1} = \\sqrt{u_n + 6}$ est croissante et majorée par $3$. Quelle est sa limite ?",
            "options": [
              "$3$",
              "$-2$",
              "$6$",
              "$0$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "C'est bien une racine de $x^2 - x - 6 = 0$. Mais tous les termes de la suite sont positifs.",
              "La limite $x$ vérifie $\\sqrt{x + 6} = x$. Est-ce vrai pour $x = 6$ ?",
              "La suite est croissante et $u_1 = \\sqrt{6}$ : elle s'éloigne de $0$. Résous $\\sqrt{x + 6} = x$."
            ],
            "explanation": "Croissante et majorée, la suite converge. Sa limite vérifie $\\sqrt{x + 6} = x$, soit $x^2 - x - 6 = 0$ : $x = 3$ ou $x = -2$. Les termes sont positifs, donc la limite est $3$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier comparaison et limites",
          "stepTheme": "Retenir : relier comparaison et limites",
          "stepBadge": "Retenir : relier comparaison et limites",
          "paragraphText": "Comparer, composer ou utiliser la quantité conjuguée.\nAvant de continuer, vérifie que tu sais relier chaque suite à sa limite, de tête.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p06_relier",
            "type": "match",
            "prompt": "Théorèmes de comparaison et limites composées : relie chaque suite à sa limite.",
            "pairs": [
              {
                "left": "$-n + \\cos n$",
                "right": "$-\\infty$, car $\\leq -n + 1$"
              },
              {
                "left": "$n^2 + (-1)^n$",
                "right": "$+\\infty$, car $\\geq n^2 - 1$"
              },
              {
                "left": "$n\\sin\\left(\\frac{1}{n}\\right)$",
                "right": "$1$"
              },
              {
                "left": "$\\sqrt{n^2 + 1} - n$",
                "right": "$0$, par la quantité conjuguée"
              }
            ],
            "explanation": "Majorer par une suite qui tend vers $-\\infty$ donne $-\\infty$ ; minorer par une suite qui tend vers $+\\infty$ donne $+\\infty$. $n\\sin\\left(\\frac{1}{n}\\right) = \\frac{\\sin X}{X}$ avec $X = \\frac{1}{n} \\to 0$ : limite $1$. $\\sqrt{n^2 + 1} - n = \\frac{1}{\\sqrt{n^2 + 1} + n} \\to 0$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_numerique_l09_suites_p06_q1",
          "type": "mcq",
          "prompt": "Que vaut $\\lim_{n \\to +\\infty} \\frac{2n - \\ln(n+1)}{n}$ ?",
          "options": [
            "$2$",
            "$0$",
            "$+\\infty$",
            "$1$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$\\frac{2n - \\ln(n+1)}{n} = 2 - \\frac{\\ln(n+1)}{n}$, et $\\frac{\\ln(n+1)}{n} \\to 0$."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p06_q2",
          "type": "fill_words",
          "prompt": "La limite de $\\sqrt{n^2 + 6n} - n$ quand $n$ tend vers $+\\infty$ vaut ___.",
          "options": [
            "$3$",
            "$0$",
            "$+\\infty$",
            "$6$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Deux quantités très grandes ne se compensent pas forcément. Multiplie par la quantité conjuguée : $\\frac{6n}{\\sqrt{n^2 + 6n} + n}$.",
            "Multiplie par la quantité conjuguée : $\\frac{6n}{\\sqrt{n^2 + 6n} + n}$, puis divise en haut et en bas par $n$.",
            "Le numérateur est bon. Mais au dénominateur, $\\sqrt{1 + \\frac{6}{n}} + 1$ tend vers quel nombre ?"
          ],
          "explanation": "$\\sqrt{n^2 + 6n} - n = \\frac{6n}{\\sqrt{n^2 + 6n} + n} = \\frac{6}{\\sqrt{1 + \\frac{6}{n}} + 1} \\to \\frac{6}{2} = 3$."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p06_q3",
          "type": "true_false",
          "prompt": "Pour $u_n = 2n - 5\\sin n$, on a $\\lim_{n \\to +\\infty} u_n = +\\infty$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : $\\sin n \\leq 1$, donc $u_n \\geq 2n - 5$, et $2n - 5 \\to +\\infty$. Par comparaison, $u_n \\to +\\infty$."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p06_q4",
          "type": "mcq",
          "prompt": "Soit $v_n = 4(-1)^n - n^2$. Que vaut $\\lim_{n \\to +\\infty} v_n$ ?",
          "options": [
            "$-\\infty$",
            "$+\\infty$",
            "Elle n'existe pas",
            "$4$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$(-1)^n \\leq 1$, donc $v_n \\leq 4 - n^2$, et $4 - n^2 \\to -\\infty$. Par comparaison, $v_n \\to -\\infty$."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p06_q5",
          "type": "fill_words",
          "prompt": "La limite de $n\\sin\\left(\\frac{3}{n}\\right)$ quand $n$ tend vers $+\\infty$ vaut ___.",
          "options": [
            "$3$",
            "$1$",
            "$0$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$n\\sin\\left(\\frac{3}{n}\\right) = 3 \\times \\frac{\\sin h}{h}$ avec $h = \\frac{3}{n} \\to 0$ : la limite est $3 \\times 1 = 3$."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p06_q6",
          "type": "mcq",
          "prompt": "La suite définie par $u_0 = 0$ et $u_{n+1} = \\sqrt{u_n + 6}$ est croissante et majorée par $3$. Quelle est sa limite ?",
          "options": [
            "$3$",
            "$-2$",
            "$6$",
            "$0$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "C'est bien une racine de $x^2 - x - 6 = 0$. Mais tous les termes de la suite sont positifs.",
            "La limite $x$ vérifie $\\sqrt{x + 6} = x$. Est-ce vrai pour $x = 6$ ?",
            "La suite est croissante et $u_1 = \\sqrt{6}$ : elle s'éloigne de $0$. Résous $\\sqrt{x + 6} = x$."
          ],
          "explanation": "Croissante et majorée, la suite converge. Sa limite vérifie $\\sqrt{x + 6} = x$, soit $x^2 - x - 6 = 0$ : $x = 3$ ou $x = -2$. Les termes sont positifs, donc la limite est $3$."
        },
        {
          "id": "terminale_c_maths_numerique_l09_suites_p06_relier",
          "type": "match",
          "prompt": "Théorèmes de comparaison et limites composées : relie chaque suite à sa limite.",
          "pairs": [
            {
              "left": "$-n + \\cos n$",
              "right": "$-\\infty$, car $\\leq -n + 1$"
            },
            {
              "left": "$n^2 + (-1)^n$",
              "right": "$+\\infty$, car $\\geq n^2 - 1$"
            },
            {
              "left": "$n\\sin\\left(\\frac{1}{n}\\right)$",
              "right": "$1$"
            },
            {
              "left": "$\\sqrt{n^2 + 1} - n$",
              "right": "$0$, par la quantité conjuguée"
            }
          ],
          "explanation": "Majorer par une suite qui tend vers $-\\infty$ donne $-\\infty$ ; minorer par une suite qui tend vers $+\\infty$ donne $+\\infty$. $n\\sin\\left(\\frac{1}{n}\\right) = \\frac{\\sin X}{X}$ avec $X = \\frac{1}{n} \\to 0$ : limite $1$. $\\sqrt{n^2 + 1} - n = \\frac{1}{\\sqrt{n^2 + 1} + n} \\to 0$."
        }
      ]
    }
  ]
};
