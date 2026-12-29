import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Leçon 09 : Suites numériques » (format v2 : mini-leçons de 5 à 8 étapes). Le PDF s'intitule en interne « Leçon 12 », décalage de numérotation ; order = 9 (numérotation du cours). Pas de livre 2025-2026 pour cette leçon.
// Source : https://lyc.ecole-ci.org/course/view.php?id=2852
// Chapitre modèle (2026-12-29) : une idée par fiche, l'exemple avant la règle ; « Essaie d'abord » (tryFirst) ; « Ton erreur »
// après la réponse sur les calculs (wrongWhy) ; même question avec d'autres nombres quand elle revient (variant) ; résumé en
// 3 lignes à recopier (notebook). Les questions ne sont écrites qu'une fois, dans structuredSteps (exercises est rempli au chargement).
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
      "summary": "Reconnaître une suite arithmétique ou géométrique, calculer directement un terme, une somme, une hausse ou une baisse en pourcentage.",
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
          "stepBadge": "On ajoute toujours le même nombre",
          "stepTheme": "On ajoute toujours le même nombre",
          "stepTitle": "On ajoute toujours le même nombre",
          "paragraphText": "Regarde cette suite : $2$ ; $5$ ; $8$ ; $11$ ; $14$…\nPour passer d'un terme au suivant, on ajoute toujours $3$.\nC'est une suite arithmétique. Le nombre qu'on ajoute s'appelle la raison : ici, $r = 3$.",
          "formula": {
            "name": "Suite arithmétique",
            "formula": "u_{n+1} = u_n + r",
            "note": "$r$ est la raison. Si $r$ est négatif, la suite descend."
          },
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p01_q1",
            "type": "mcq",
            "prompt": "Laquelle de ces suites est arithmétique ?",
            "options": [
              "$u_n = 5 - 2n$",
              "$u_n = 3 \\times 2^n$",
              "$u_n = 2n^2$",
              "$u_n = \\frac{1}{n+1}$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Pour $u_n = 5 - 2n$, $u_{n+1} - u_n = -2$ pour tout $n$ : on ajoute toujours le même nombre, la raison est $-2$.",
            "variant": {
              "prompt": "Laquelle de ces suites est arithmétique ?",
              "options": [
                "$u_n = 3n - 7$",
                "$u_n = n^2 + 3$",
                "$u_n = 5^n$",
                "$u_n = \\frac{2}{n+1}$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "Pour $u_n = 3n - 7$, $u_{n+1} - u_n = 3$ pour tout $n$ : on ajoute toujours le même nombre, la raison est $3$."
            }
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepBadge": "On multiplie toujours par le même nombre",
          "stepTheme": "On multiplie toujours par le même nombre",
          "stepTitle": "On multiplie toujours par le même nombre",
          "paragraphText": "Regarde cette suite : $5$ ; $10$ ; $20$ ; $40$…\nPour passer d'un terme au suivant, on multiplie toujours par $2$.\nC'est une suite géométrique. Ce nombre s'appelle aussi la raison : ici, $q = 2$.",
          "formula": {
            "name": "Suite géométrique",
            "formula": "v_{n+1} = q \\times v_n",
            "note": "$q$ est la raison. Pour la trouver, on divise un terme par celui d'avant."
          },
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p01_q2",
            "type": "true_false",
            "prompt": "La suite de terme général $v_n = 4 \\times 3^n$ est géométrique de raison $4$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : $v_{n+1} = 4 \\times 3^{n+1} = 3v_n$. La raison est $3$ ; $4$ est le premier terme $v_0$.",
            "variant": {
              "prompt": "La suite de terme général $v_n = 7 \\times 4^n$ est géométrique de raison $4$.",
              "options": [
                "Vrai",
                "Faux"
              ],
              "correctAnswerIndex": 0,
              "explanation": "Vrai : $v_{n+1} = 7 \\times 4^{n+1} = 4v_n$. La raison est $4$ ; $7$ est le premier terme $v_0$."
            }
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "methode",
          "stepBadge": "Aller directement au terme voulu (arithmétique)",
          "stepTheme": "Aller directement au terme voulu (arithmétique)",
          "stepTitle": "Aller directement au terme voulu (arithmétique)",
          "paragraphText": "On connaît $u_3 = -5$ et la raison $2$. On cherche $u_n$.\nDe $u_3$ à $u_n$, il y a $n - 3$ pas. Chaque pas ajoute $2$.\nDonc $u_n = -5 + 2(n - 3)$. On développe : $u_n = 2n - 11$.",
          "tryFirst": {
            "prompt": "Une suite arithmétique commence à $u_0 = 5$, et on ajoute $2$ à chaque pas. Combien vaut $u_{10}$ ?",
            "options": [
              "$25$",
              "$15$",
              "$27$"
            ],
            "correctAnswerIndex": 0,
            "reveal": "On part de $5$ et on ajoute $10$ fois $2$ : $5 + 10 \\times 2 = 25$. La règle fait la même chose avec n'importe quel nombre de pas."
          },
          "formula": {
            "name": "Terme général d'une suite arithmétique",
            "formula": "u_n = u_p + (n - p)r",
            "note": "On part du terme connu $u_p$ et on compte les pas. Si on connaît $u_0$ : $u_n = u_0 + nr$."
          },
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
              "Attention au signe en développant $9 - 4(n - 2)$ : que donne $-4 \\times (-2)$ ?",
              "La raison est négative : la suite doit descendre quand $n$ augmente."
            ],
            "explanation": "$u_n = u_2 - 4(n - 2) = 9 - 4n + 8 = -4n + 17$.",
            "wrongWhy": [
              null,
              "Tu as pris $9$ pour $u_0$, mais $9$ est $u_2$. On compte les pas à partir de $2$ : $9 - 4(n - 2)$.",
              "Erreur de signe : $-4 \\times (-2) = +8$, et non $-8$. Donc $9 + 8 = 17$.",
              "Tu as perdu le signe de la raison : elle vaut $-4$, donc on écrit $-4n$."
            ],
            "variant": {
              "prompt": "$(u_n)$ est arithmétique de raison $3$ avec $u_4 = 10$. Pour tout $n$, $u_n$ = ___.",
              "options": [
                "$3n - 2$",
                "$3n + 10$",
                "$3n + 22$",
                "$-3n + 22$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$u_n = u_4 + 3(n - 4) = 10 + 3n - 12 = 3n - 2$.",
              "wrongWhy": [
                null,
                "Tu as pris $10$ pour $u_0$, mais $10$ est $u_4$. On compte les pas à partir de $4$ : $10 + 3(n - 4)$.",
                "Erreur de signe : $3 \\times (-4) = -12$, et non $+12$. Donc $10 - 12 = -2$.",
                "Tu as calculé avec la raison $-3$. Ici elle vaut $3$ : la suite monte."
              ]
            }
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "methode",
          "stepBadge": "Aller directement au terme voulu (géométrique)",
          "stepTheme": "Aller directement au terme voulu (géométrique)",
          "stepTitle": "Aller directement au terme voulu (géométrique)",
          "paragraphText": "On connaît $v_2 = 18$ et la raison $3$. On cherche $v_n$.\nDe $v_2$ à $v_n$, il y a $n - 2$ pas. Chaque pas multiplie par $3$.\nDonc $v_n = 18 \\times 3^{n-2}$. Comme $18 = 2 \\times 3^2$, on peut aussi écrire $v_n = 2 \\times 3^n$.",
          "formula": {
            "name": "Terme général d'une suite géométrique",
            "formula": "v_n = v_p \\times q^{n-p}",
            "note": "Si on connaît $v_0$ : $v_n = v_0 \\times q^n$."
          },
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p01_q4",
            "type": "mcq",
            "prompt": "La suite $(v_n)$ est géométrique de raison $2$ et $v_3 = 40$. Quelle est l'expression de $v_n$ en fonction de $n$ ?",
            "options": [
              "$v_n = 5 \\times 2^n$",
              "$v_n = 40 \\times 2^n$",
              "$v_n = 40 \\times 2^{n+3}$",
              "$v_n = 80^{n-3}$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$v_n = v_3 \\times 2^{n-3} = 40 \\times \\frac{2^n}{8} = 5 \\times 2^n$. Vérification : $5 \\times 2^3 = 40$.",
            "wrongWhy": [
              null,
              "Tu as pris $40$ pour $v_0$, mais $40$ est $v_3$. Avec ta formule, $v_3$ vaudrait $40 \\times 8 = 320$.",
              "L'exposant compte les pas de $3$ à $n$ : c'est $n - 3$, pas $n + 3$.",
              "Tu as multiplié $40$ par $2$ avant la puissance. La puissance ne porte que sur la raison $2$."
            ],
            "variant": {
              "prompt": "La suite $(v_n)$ est géométrique de raison $5$ et $v_2 = 75$. Quelle est l'expression de $v_n$ en fonction de $n$ ?",
              "options": [
                "$v_n = 3 \\times 5^n$",
                "$v_n = 75 \\times 5^n$",
                "$v_n = 75 \\times 5^{n+2}$",
                "$v_n = 375^{n-2}$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$v_n = v_2 \\times 5^{n-2} = 75 \\times \\frac{5^n}{25} = 3 \\times 5^n$. Vérification : $3 \\times 5^2 = 75$.",
              "wrongWhy": [
                null,
                "Tu as pris $75$ pour $v_0$, mais $75$ est $v_2$. Avec ta formule, $v_2$ vaudrait $75 \\times 25 = 1\\ 875$.",
                "L'exposant compte les pas de $2$ à $n$ : c'est $n - 2$, pas $n + 2$.",
                "Tu as multiplié $75$ par $5$ avant la puissance. La puissance ne porte que sur la raison $5$."
              ]
            }
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "methode",
          "stepBadge": "Additionner sans tout écrire",
          "stepTheme": "Additionner sans tout écrire",
          "stepTitle": "Additionner sans tout écrire",
          "paragraphText": "Calculons $3 + 5 + 7 + 9 + 11$.\nLa moyenne du premier et du dernier terme est $\\frac{3 + 11}{2} = 7$.\nIl y a $5$ termes : la somme vaut $5 \\times 7 = 35$. Additionne pour vérifier : tu trouves pareil.",
          "formula": {
            "name": "Somme de termes qui se suivent (suite arithmétique)",
            "formula": "S = N \\times \\frac{\\text{premier} + \\text{dernier}}{2}",
            "note": "$N$ est le nombre de termes. De $u_0$ à $u_n$, il y en a $n + 1$ : on compte aussi $u_0$."
          },
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p01_q5",
            "type": "mcq",
            "prompt": "La suite $(u_n)$ est arithmétique de raison $4$ et $u_1 = 7$. Que vaut la somme $u_0 + u_1 + \\cdots + u_{15}$ ?",
            "options": [
              "$528$",
              "$495$",
              "$592$",
              "$1056$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Compte bien les termes : de $u_0$ à $u_{15}$, y en a-t-il $15$ ou $16$ ?",
              "$7$ est le terme $u_1$. Combien vaut $u_0$, le premier terme de la somme ?",
              "Il manque la division par $2$ : on multiplie le nombre de termes par la moyenne des deux termes extrêmes."
            ],
            "explanation": "$u_n = 4n + 3$, donc $u_0 = 3$ et $u_{15} = 63$. Il y a $16$ termes : $16 \\times \\frac{3 + 63}{2} = 16 \\times 33 = 528$.",
            "wrongWhy": [
              null,
              "Tu as compté $15$ termes. De $u_0$ à $u_{15}$, il y en a $16$, car $u_0$ compte aussi.",
              "Tu as pris $7$ comme premier terme, mais $7$ est $u_1$. La somme commence à $u_0 = 7 - 4 = 3$.",
              "Tu as oublié de diviser par $2$ : on prend la moyenne du premier et du dernier terme."
            ],
            "variant": {
              "prompt": "La suite $(u_n)$ est arithmétique de raison $3$ et $u_1 = 5$. Que vaut la somme $u_0 + u_1 + \\cdots + u_9$ ?",
              "options": [
                "$155$",
                "$139{,}5$",
                "$185$",
                "$310$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$u_n = 3n + 2$, donc $u_0 = 2$ et $u_9 = 29$. Il y a $10$ termes : $10 \\times \\frac{2 + 29}{2} = 10 \\times 15{,}5 = 155$.",
              "wrongWhy": [
                null,
                "Tu as compté $9$ termes. De $u_0$ à $u_9$, il y en a $10$, car $u_0$ compte aussi.",
                "Tu as pris $5$ comme premier terme, mais $5$ est $u_1$. La somme commence à $u_0 = 5 - 3 = 2$.",
                "Tu as oublié de diviser par $2$ : on prend la moyenne du premier et du dernier terme."
              ]
            }
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepBadge": "Une valeur qui perd 20 % par an",
          "stepTheme": "Une valeur qui perd 20 % par an",
          "stepTitle": "Une valeur qui perd 20 % par an",
          "paragraphText": "Un véhicule acheté $30\\ 000\\ 000$ F perd $20\\%$ de sa valeur chaque année. Il en garde donc $80\\%$.\nChaque année, on multiplie par $0{,}8$ : c'est une suite géométrique de raison $0{,}8$.\nAprès $5$ ans, il vaut $30\\ 000\\ 000 \\times 0{,}8^5 = 9\\ 830\\ 400$ F.",
          "tryFirst": {
            "prompt": "Une voiture achetée $30\\ 000\\ 000$ F perd $20\\%$ de sa valeur chaque année. Combien vaut-elle après $2$ ans ?",
            "options": [
              "$19\\ 200\\ 000$ F",
              "$18\\ 000\\ 000$ F"
            ],
            "correctAnswerIndex": 0,
            "reveal": "La 1re année, elle descend à $24\\ 000\\ 000$ F. La 2e année, elle perd $20\\%$ de $24\\ 000\\ 000$ : il reste $19\\ 200\\ 000$ F. On ne retire pas deux fois la même somme."
          },
          "keyRule": "Perdre $20\\%$, c'est multiplier par $0{,}8$, car $1 - 0{,}2 = 0{,}8$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p01_q6",
            "type": "fill_words",
            "prompt": "Une machine achetée $12\\ 000\\ 000$ F CFA perd $25\\%$ de sa valeur chaque année. Après $3$ ans, elle vaut ___ F CFA.",
            "options": [
              "$5\\ 062\\ 500$",
              "$3\\ 000\\ 000$",
              "$6\\ 750\\ 000$",
              "$4\\ 000\\ 000$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Suite géométrique de raison $0{,}75$ : $12\\ 000\\ 000 \\times 0{,}75^3 = 12\\ 000\\ 000 \\times 0{,}421875 = 5\\ 062\\ 500$.",
            "wrongWhy": [
              null,
              "Tu as retiré $3$ fois $25\\%$ du prix de départ. Or chaque année, elle perd $25\\%$ de ce qu'elle vaut à ce moment-là.",
              "C'est sa valeur après $2$ ans. Il manque une multiplication par $0{,}75$.",
              "Tu as divisé le prix par $3$. Il faut multiplier $3$ fois par $0{,}75$."
            ],
            "variant": {
              "prompt": "Un ordinateur acheté $1\\ 000\\ 000$ F CFA perd $10\\%$ de sa valeur chaque année. Après $3$ ans, il vaut ___ F CFA.",
              "options": [
                "$729\\ 000$",
                "$700\\ 000$",
                "$810\\ 000$",
                "$900\\ 000$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "Suite géométrique de raison $0{,}9$ : $1\\ 000\\ 000 \\times 0{,}9^3 = 1\\ 000\\ 000 \\times 0{,}729 = 729\\ 000$.",
              "wrongWhy": [
                null,
                "Tu as retiré $3$ fois $10\\%$ du prix de départ. Or chaque année, il perd $10\\%$ de ce qu'il vaut à ce moment-là.",
                "C'est sa valeur après $2$ ans. Il manque une multiplication par $0{,}9$.",
                "C'est sa valeur après $1$ an seulement. Il faut multiplier $3$ fois par $0{,}9$."
              ]
            }
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "exemple",
          "stepBadge": "Une valeur qui augmente de 3 % par an",
          "stepTheme": "Une valeur qui augmente de 3 % par an",
          "stepTitle": "Une valeur qui augmente de 3 % par an",
          "paragraphText": "Un véhicule neuf coûte $30\\ 000\\ 000$ F, et son prix augmente de $3\\%$ par an.\nIl passe de $100\\%$ à $103\\%$ : chaque année, on multiplie par $1{,}03$.\nAprès $5$ ans, il coûte $30\\ 000\\ 000 \\times 1{,}03^5 \\approx 34\\ 778\\ 222$ F.",
          "keyRule": "Augmenter de $3\\%$, c'est multiplier par $1{,}03$, car $1 + 0{,}03 = 1{,}03$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p01_q7",
            "type": "mcq",
            "prompt": "Un loyer de $50\\ 000$ F CFA augmente de $10\\%$ chaque année. Combien vaut-il après $2$ ans ?",
            "options": [
              "$60\\ 500$ F",
              "$60\\ 000$ F",
              "$55\\ 000$ F",
              "$100\\ 000$ F"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Suite géométrique de raison $1{,}1$ : $50\\ 000 \\times 1{,}1^2 = 50\\ 000 \\times 1{,}21 = 60\\ 500$ F.",
            "wrongWhy": [
              null,
              "Tu as ajouté $2$ fois $10\\%$ du loyer de départ. La 2e année, les $10\\%$ se calculent sur $55\\ 000$ F.",
              "C'est le loyer après $1$ an. Il manque encore une multiplication par $1{,}1$.",
              "Tu as multiplié par $2$. Le nombre d'années est un exposant : $50\\ 000 \\times 1{,}1^2$."
            ],
            "variant": {
              "prompt": "Un salaire de $200\\ 000$ F CFA augmente de $5\\%$ chaque année. Combien vaut-il après $2$ ans ?",
              "options": [
                "$220\\ 500$ F",
                "$220\\ 000$ F",
                "$210\\ 000$ F",
                "$400\\ 000$ F"
              ],
              "correctAnswerIndex": 0,
              "explanation": "Suite géométrique de raison $1{,}05$ : $200\\ 000 \\times 1{,}05^2 = 200\\ 000 \\times 1{,}1025 = 220\\ 500$ F.",
              "wrongWhy": [
                null,
                "Tu as ajouté $2$ fois $5\\%$ du salaire de départ. La 2e année, les $5\\%$ se calculent sur $210\\ 000$ F.",
                "C'est le salaire après $1$ an. Il manque encore une multiplication par $1{,}05$.",
                "Tu as multiplié par $2$. Le nombre d'années est un exposant : $200\\ 000 \\times 1{,}05^2$."
              ]
            }
          }
        },
        {
          "stepNumber": 8,
          "stepKind": "methode",
          "stepBadge": "Retenir : arithmétique ou géométrique ?",
          "stepTheme": "Retenir : arithmétique ou géométrique ?",
          "stepTitle": "Retenir : arithmétique ou géométrique ?",
          "paragraphText": "Ajouter $r$ à chaque pas, ou multiplier par $q$ à chaque pas : tout part de là.\nRelie chaque élément à ce qui lui correspond, de tête.",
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
      "exercises": [],
      "notebook": [
        "Suite arithmétique : on ajoute $r$. Terme : $u_n = u_p + (n - p)r$.",
        "Suite géométrique : on multiplie par $q$. Terme : $v_n = v_p \\times q^{n-p}$. Baisse de $20\\%$ : $q = 0{,}8$.",
        "Somme arithmétique : nombre de termes × moyenne du premier et du dernier."
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l09_suites_p02",
      "order": 2,
      "title": "Raisonnement par récurrence et sens de variation",
      "summary": "Démontrer par récurrence (initialisation, hérédité), puis trouver le sens de variation d'une suite : différence, quotient ou fonction associée.",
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
          "stepBadge": "La récurrence : l'idée des dominos",
          "stepTheme": "La récurrence : l'idée des dominos",
          "stepTitle": "La récurrence : l'idée des dominos",
          "paragraphText": "Une récurrence sert à démontrer qu'une propriété est vraie pour tous les entiers $n$.\n- Initialisation : on vérifie la propriété au premier rang. Le premier domino tombe.\n- Hérédité : on la suppose vraie au rang $k$, et on la démontre au rang $k + 1$. Chaque domino fait tomber le suivant.\n- Conclusion : elle est vraie pour tous les rangs.",
          "tryFirst": {
            "prompt": "Une longue file de dominos est debout. Qu'est-ce qui garantit que tous vont tomber ?",
            "options": [
              "Le premier tombe, et chaque domino fait tomber le suivant",
              "Le premier tombe",
              "Chaque domino fait tomber le suivant"
            ],
            "correctAnswerIndex": 0,
            "reveal": "Il faut les deux : un départ, et un passage de l'un au suivant. Démontrer par récurrence, c'est exactement ça."
          },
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
            "explanation": "On remplace $n$ par $k + 1$ partout dans la proposition : $2^{k+1} > k + 1$.",
            "variant": {
              "prompt": "On veut démontrer par récurrence que $3^n \\geq 2n + 1$ pour tout entier naturel $n$. À l'hérédité, on suppose $3^k \\geq 2k + 1$ et on doit démontrer ___.",
              "options": [
                "$3^{k+1} \\geq 2k + 3$",
                "$3^k \\geq 2k + 3$",
                "$3^{k+1} \\geq 2k + 1$",
                "$3^{k+1} \\geq 2k + 2$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "On remplace $n$ par $k + 1$ partout : $2(k + 1) + 1 = 2k + 3$, donc on doit démontrer $3^{k+1} \\geq 2k + 3$."
            }
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepBadge": "L'initialisation : vérifier le premier rang",
          "stepTheme": "L'initialisation : vérifier le premier rang",
          "stepTitle": "L'initialisation : vérifier le premier rang",
          "paragraphText": "Soit $u_0 = -1$ et $u_{n+1} = \\frac{1}{2}u_n + 3$. On veut démontrer que $u_n < 6$ pour tout $n$.\nLe premier rang est $0$ : $u_0 = -1$, et $-1 < 6$. C'est vrai au départ.\nCe n'est pas encore une preuve pour tous les rangs : il reste l'hérédité.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p02_q2",
            "type": "mcq",
            "prompt": "Soit $u_0 = 5$ et $u_{n+1} = \\frac{1}{3}u_n + 2$. Pour démontrer par récurrence que $u_n > 3$ pour tout $n$, que vérifie-t-on à l'initialisation ?",
            "options": [
              "$u_0 = 5$ et $5 > 3$",
              "$u_1 = \\frac{11}{3}$ et $\\frac{11}{3} > 3$",
              "$u_{k+1} > 3$",
              "$u_0 = 3$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "L'initialisation se fait au premier rang, ici $0$ : $u_0 = 5$ et $5 > 3$. Démontrer $u_{k+1} > 3$, c'est l'hérédité.",
            "variant": {
              "prompt": "Soit $u_0 = 1$ et $u_{n+1} = \\frac{1}{2}u_n + 2$. Pour démontrer par récurrence que $u_n < 4$ pour tout $n$, que vérifie-t-on à l'initialisation ?",
              "options": [
                "$u_0 = 1$ et $1 < 4$",
                "$u_1 = \\frac{5}{2}$ et $\\frac{5}{2} < 4$",
                "$u_{k+1} < 4$",
                "$u_0 = 4$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "L'initialisation se fait au premier rang, ici $0$ : $u_0 = 1$ et $1 < 4$. Démontrer $u_{k+1} < 4$, c'est l'hérédité."
            }
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepBadge": "L'hérédité : passer du rang $k$ au rang $k + 1$",
          "stepTheme": "L'hérédité : passer du rang $k$ au rang $k + 1$",
          "stepTitle": "L'hérédité : passer du rang $k$ au rang $k + 1$",
          "paragraphText": "On garde $u_{n+1} = \\frac{1}{2}u_n + 3$, et on suppose $u_k < 6$.\nOn refait le calcul qui fabrique $u_{k+1}$ : on multiplie par $\\frac{1}{2}$, donc $\\frac{1}{2}u_k < 3$. On ajoute $3$, donc $\\frac{1}{2}u_k + 3 < 6$.\nOn a trouvé $u_{k+1} < 6$ : la propriété passe au rang suivant.",
          "keyRule": "À l'hérédité, on part de ce qu'on suppose sur $u_k$, puis on applique la formule de la suite, étape par étape.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p02_q7",
            "type": "mcq",
            "prompt": "Soit $u_0 = 2$ et $u_{n+1} = \\frac{1}{4}u_n + 3$. À l'hérédité, on suppose $u_k < 4$. Quelle inégalité obtient-on pour $u_{k+1}$ en refaisant ce calcul ?",
            "options": [
              "$u_{k+1} < 4$",
              "$u_{k+1} < 1$",
              "$u_{k+1} < 3$",
              "$u_{k+1} > 4$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$u_k < 4$ donne $\\frac{1}{4}u_k < 1$, puis $\\frac{1}{4}u_k + 3 < 4$ : on obtient $u_{k+1} < 4$, la propriété passe au rang suivant.",
            "wrongWhy": [
              null,
              "Il manque la fin du calcul : après $\\frac{1}{4}u_k < 1$, on ajoute encore $3$ des deux côtés.",
              "Tu as oublié $\\frac{1}{4} \\times 4 = 1$ : à droite, on obtient $1 + 3 = 4$, pas $3$.",
              "Multiplier par $\\frac{1}{4}$, qui est positif, puis ajouter $3$ ne change pas le sens de l'inégalité."
            ],
            "variant": {
              "prompt": "Soit $u_0 = 3$ et $u_{n+1} = \\frac{1}{2}u_n + 5$. À l'hérédité, on suppose $u_k < 10$. Quelle inégalité obtient-on pour $u_{k+1}$ en refaisant ce calcul ?",
              "options": [
                "$u_{k+1} < 10$",
                "$u_{k+1} < 5$",
                "$u_{k+1} < 15$",
                "$u_{k+1} > 10$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$u_k < 10$ donne $\\frac{1}{2}u_k < 5$, puis $\\frac{1}{2}u_k + 5 < 10$ : on obtient $u_{k+1} < 10$.",
              "wrongWhy": [
                null,
                "Il manque la fin du calcul : après $\\frac{1}{2}u_k < 5$, on ajoute encore $5$ des deux côtés.",
                "Tu as ajouté $5$ à $10$ sans multiplier d'abord $10$ par $\\frac{1}{2}$ : à droite, on obtient $5 + 5 = 10$.",
                "Multiplier par $\\frac{1}{2}$, qui est positif, puis ajouter $5$ ne change pas le sens de l'inégalité."
              ]
            }
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "definition",
          "stepBadge": "Croissante, décroissante, monotone",
          "stepTheme": "Croissante, décroissante, monotone",
          "stepTitle": "Croissante, décroissante, monotone",
          "paragraphText": "$1$ ; $4$ ; $9$ ; $16$… : chaque terme est plus grand que le précédent. La suite est croissante.\n$10$ ; $7$ ; $4$ ; $1$… : chaque terme est plus petit que le précédent. La suite est décroissante.\nMonotone veut dire : toujours croissante, ou toujours décroissante. Elle ne change jamais de sens.",
          "keyRule": "Croissante : $u_{n+1} \\geq u_n$ pour tout $n$. Décroissante : $u_{n+1} \\leq u_n$ pour tout $n$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p02_q8",
            "type": "mcq",
            "prompt": "Les premiers termes d'une suite $(u_n)$ sont $u_0 = 1$, $u_1 = 3$ et $u_2 = 2$. Que peut-on dire de cette suite ?",
            "options": [
              "Elle n'est pas monotone",
              "Elle est croissante",
              "Elle est décroissante",
              "On ne peut rien dire avec trois termes"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Elle monte de $1$ à $3$, puis descend de $3$ à $2$ : elle change de sens, donc elle n'est pas monotone. Trois termes suffisent pour le voir.",
            "variant": {
              "prompt": "Les premiers termes d'une suite $(u_n)$ sont $u_0 = 5$, $u_1 = 2$ et $u_2 = 4$. Que peut-on dire de cette suite ?",
              "options": [
                "Elle n'est pas monotone",
                "Elle est décroissante",
                "Elle est croissante",
                "On ne peut rien dire avec trois termes"
              ],
              "correctAnswerIndex": 0,
              "explanation": "Elle descend de $5$ à $2$, puis monte de $2$ à $4$ : elle change de sens, donc elle n'est pas monotone."
            }
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "methode",
          "stepBadge": "Le signe de $u_{n+1} - u_n$",
          "stepTheme": "Le signe de $u_{n+1} - u_n$",
          "stepTitle": "Le signe de $u_{n+1} - u_n$",
          "paragraphText": "Soit $w_n = n^2 + 3n$. On soustrait deux termes qui se suivent.\n$w_{n+1} - w_n = (n + 1)^2 + 3(n + 1) - n^2 - 3n = 2n + 4$.\n$2n + 4 > 0$ pour tout $n$ : la suite monte toujours, elle est croissante.",
          "tryFirst": {
            "prompt": "On sait seulement que $u_{n+1} - u_n = 2n + 4$ pour tout entier naturel $n$. Dans quel sens va la suite $(u_n)$ ?",
            "options": [
              "Elle monte",
              "Elle descend",
              "Impossible à dire sans $u_0$"
            ],
            "correctAnswerIndex": 0,
            "reveal": "$2n + 4$ est toujours positif : chaque terme dépasse le précédent, donc la suite monte. Pas besoin de $u_0$ : le signe de la différence suffit."
          },
          "keyRule": "On étudie le signe de $u_{n+1} - u_n$ : positif, la suite est croissante ; négatif, elle est décroissante.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p02_q3",
            "type": "fill_words",
            "prompt": "Pour $w_n = n^2 - 5n$, la différence $w_{n+1} - w_n$ vaut ___.",
            "options": [
              "$2n - 4$",
              "$2n - 5$",
              "$-4$",
              "$2n + 4$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Développe $(n + 1)^2 = n^2 + 2n + 1$ : il y a aussi un $+1$ à ajouter.",
              "Le $n^2$ s'en va, mais pas tout : développe $(n + 1)^2 = n^2 + 2n + 1$.",
              "Vérifie le signe : $-5(n + 1) + 5n$ vaut-il $5$ ou $-5$ ?"
            ],
            "explanation": "$(n + 1)^2 - 5(n + 1) - n^2 + 5n = 2n + 1 - 5 = 2n - 4$ : strictement positive dès $n \\geq 3$.",
            "wrongWhy": [
              null,
              "Tu as oublié le $+1$ de $(n + 1)^2 = n^2 + 2n + 1$ : il reste $1 - 5 = -4$, pas $-5$.",
              "Tu as oublié le $2n$ de $(n + 1)^2 = n^2 + 2n + 1$ : seul $n^2$ s'en va.",
              "Erreur de signe à la fin : $1 - 5 = -4$, et non $+4$."
            ],
            "variant": {
              "prompt": "Pour $w_n = n^2 - 3n$, la différence $w_{n+1} - w_n$ vaut ___.",
              "options": [
                "$2n - 2$",
                "$2n - 3$",
                "$-2$",
                "$2n + 2$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$(n + 1)^2 - 3(n + 1) - n^2 + 3n = 2n + 1 - 3 = 2n - 2$ : positive ou nulle dès $n \\geq 1$.",
              "wrongWhy": [
                null,
                "Tu as oublié le $+1$ de $(n + 1)^2 = n^2 + 2n + 1$ : il reste $1 - 3 = -2$, pas $-3$.",
                "Tu as oublié le $2n$ de $(n + 1)^2 = n^2 + 2n + 1$ : seul $n^2$ s'en va.",
                "Erreur de signe à la fin : $1 - 3 = -2$, et non $+2$."
              ]
            }
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepBadge": "La méthode du quotient",
          "stepTheme": "La méthode du quotient",
          "stepTitle": "La méthode du quotient",
          "paragraphText": "Soit $v_n = 3 \\times 2^n$. Tous les termes sont positifs : on peut diviser deux termes qui se suivent.\n$\\frac{v_{n+1}}{v_n} = \\frac{3 \\times 2^{n+1}}{3 \\times 2^n} = 2$, et $2 > 1$.\nChaque terme est plus grand que le précédent : la suite est croissante.",
          "keyRule": "Si $u_n > 0$, on compare $\\frac{u_{n+1}}{u_n}$ à $1$ : plus grand, la suite est croissante ; plus petit, elle est décroissante.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p02_q4",
            "type": "true_false",
            "prompt": "La suite de terme général $v_n = \\frac{n}{3^n}$, définie pour $n \\geq 1$, est décroissante.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : $v_n > 0$ et $\\frac{v_{n+1}}{v_n} = \\frac{n+1}{3n}$. Pour $n \\geq 1$, $n + 1 \\leq 2n < 3n$ : le quotient est inférieur à $1$.",
            "variant": {
              "prompt": "La suite de terme général $v_n = \\frac{2^n}{n}$, définie pour $n \\geq 2$, est décroissante.",
              "options": [
                "Vrai",
                "Faux"
              ],
              "correctAnswerIndex": 1,
              "explanation": "Faux : $v_n > 0$ et $\\frac{v_{n+1}}{v_n} = \\frac{2n}{n+1}$. Pour $n \\geq 2$, $2n > n + 1$ : le quotient dépasse $1$, la suite est croissante."
            }
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepBadge": "La méthode de la fonction associée",
          "stepTheme": "La méthode de la fonction associée",
          "stepTitle": "La méthode de la fonction associée",
          "paragraphText": "Soit $u_n = \\sqrt{n + 1}$. C'est $f(n)$, avec $f(x) = \\sqrt{x + 1}$.\n$f$ est croissante sur $[0 ; +\\infty[$, donc la suite est croissante elle aussi.",
          "keyRule": "Si $u_n = f(n)$ et si $f$ est croissante (ou décroissante), la suite va dans le même sens que $f$.",
          "konanTip": "Attention, ça ne marche pas avec $u_{n+1} = f(u_n)$ : là, $n$ n'est pas dans la fonction.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p02_q5",
            "type": "mcq",
            "prompt": "Soit $u_n = \\frac{n+4}{n+1}$ pour tout entier naturel $n$. Quel est le sens de variation de cette suite ?",
            "options": [
              "Croissante",
              "Décroissante",
              "Constante",
              "Ni croissante ni décroissante"
            ],
            "correctAnswerIndex": 1,
            "wrongHints": [
              "Calcule les premiers termes : $u_0 = 4$ et $u_1 = 2{,}5$. Dans quel sens va la suite ?",
              null,
              "Calcule $u_0 = 4$ et $u_1 = 2{,}5$ : sont-ils égaux ?",
              "Pose $f(x) = \\frac{x+4}{x+1}$ et calcule $f'(x)$ : son signe change-t-il pour $x \\geq 0$ ?"
            ],
            "explanation": "Avec $f(x) = \\frac{x+4}{x+1}$, $f'(x) = \\frac{(x+1) - (x+4)}{(x+1)^2} = -\\frac{3}{(x+1)^2} < 0$ : $f$ est décroissante, donc la suite aussi.",
            "wrongWhy": [
              "Le numérateur $n + 4$ monte, mais le dénominateur aussi. Les termes le montrent : $u_0 = 4$, puis $u_1 = 2{,}5$. La suite descend.",
              null,
              "On ne peut pas simplifier par $n$ à cause du $+4$ et du $+1$ : $u_0 = 4$ et $u_1 = 2{,}5$ sont différents.",
              "$f'(x) = -\\frac{3}{(x+1)^2}$ est toujours négatif : la suite ne change jamais de sens."
            ],
            "variant": {
              "prompt": "Soit $u_n = \\frac{n+1}{n+3}$ pour tout entier naturel $n$. Quel est le sens de variation de cette suite ?",
              "options": [
                "Croissante",
                "Décroissante",
                "Constante",
                "Ni croissante ni décroissante"
              ],
              "correctAnswerIndex": 0,
              "explanation": "Avec $f(x) = \\frac{x+1}{x+3}$, $f'(x) = \\frac{(x+3) - (x+1)}{(x+3)^2} = \\frac{2}{(x+3)^2} > 0$ : $f$ est croissante, donc la suite aussi.",
              "wrongWhy": [
                null,
                "On divise par $n + 3$, qui monte, mais le numérateur monte aussi. Les termes le montrent : $u_0 = \\frac{1}{3}$, puis $u_1 = \\frac{1}{2}$.",
                "On ne peut pas simplifier par $n$ à cause du $+1$ et du $+3$ : $u_0 = \\frac{1}{3}$ et $u_1 = \\frac{1}{2}$ sont différents.",
                "$f'(x) = \\frac{2}{(x+3)^2}$ est toujours positif : la suite ne change jamais de sens."
              ]
            }
          }
        },
        {
          "stepNumber": 8,
          "stepKind": "methode",
          "stepBadge": "Retenir : récurrence et variations",
          "stepTheme": "Retenir : récurrence et variations",
          "stepTitle": "Retenir : récurrence et variations",
          "paragraphText": "La récurrence démontre ; trois méthodes donnent le sens de variation.\nRelie chaque élément à ce qui lui correspond, de tête.",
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
      "exercises": [],
      "notebook": [
        "Récurrence : initialisation (premier rang), hérédité (de $k$ à $k + 1$), conclusion.",
        "Sens de variation : signe de $u_{n+1} - u_n$. Positif, la suite monte ; négatif, elle descend.",
        "Si $u_n > 0$, on compare $\\frac{u_{n+1}}{u_n}$ à $1$. Si $u_n = f(n)$, même sens que $f$."
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l09_suites_p03",
      "order": 3,
      "title": "Suites majorées, minorées, bornées",
      "summary": "Comprendre ce que veut dire majorée, minorée et bornée, puis le démontrer : signe de la différence ou encadrement pas à pas.",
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
          "stepKind": "definition",
          "stepBadge": "Majorée : la suite a un plafond",
          "stepTheme": "Majorée : la suite a un plafond",
          "stepTitle": "Majorée : la suite a un plafond",
          "paragraphText": "Tous les termes de $u_n = 5 - \\frac{1}{n+1}$ sont sous $5$.\nOn dit que la suite est majorée par $5$, et que $5$ est un majorant.\n$6$ et $100$ sont aussi des majorants : ils sont encore plus haut.",
          "tryFirst": {
            "prompt": "Soit $u_n = 5 - \\frac{1}{n+1}$ : les premiers termes sont $4$ ; $4{,}5$ ; $4{,}67$ ; $4{,}75$… La suite peut-elle dépasser $5$ ?",
            "options": [
              "Non, jamais",
              "Oui, si $n$ est assez grand"
            ],
            "correctAnswerIndex": 0,
            "reveal": "On retire toujours quelque chose à $5$, même très peu. Tous les termes restent dessous : $5$ est comme un plafond."
          },
          "keyRule": "Majorée par $M$ : $u_n \\leq M$ pour tous les $n$.",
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
            "explanation": "$u_n < 8 < 10$ : tous les termes sont en dessous de $10$. Une suite majorée a une infinité de majorants.",
            "variant": {
              "prompt": "Si $u_n > -2$ pour tout entier naturel $n$, alors le nombre $-5$ est ___ de la suite $(u_n)$.",
              "options": [
                "un minorant",
                "un majorant",
                "la limite"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$-5 < -2 < u_n$ : tous les termes sont au-dessus de $-5$. Une suite minorée a une infinité de minorants."
            }
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepBadge": "Minorée : la suite a un plancher",
          "stepTheme": "Minorée : la suite a un plancher",
          "stepTitle": "Minorée : la suite a un plancher",
          "paragraphText": "Regarde $u_n = n^2 + 2$ : $2$ ; $3$ ; $6$ ; $11$…\nAucun terme ne passe sous $2$. La suite est minorée par $2$, et $2$ est un minorant.\nMais elle monte sans fin : elle n'a aucun majorant.",
          "keyRule": "Minorée par $m$ : $u_n \\geq m$ pour tous les $n$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p03_q3",
            "type": "true_false",
            "prompt": "La suite de terme général $u_n = 3 + n$, pour tout entier naturel $n$, est majorée par $3$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : $u_n \\geq 3$ pour tout $n$, donc $3$ est un minorant. La suite tend vers $+\\infty$ : elle n'a aucun majorant.",
            "variant": {
              "prompt": "La suite de terme général $u_n = 7 - n$, pour tout entier naturel $n$, est majorée par $7$.",
              "options": [
                "Vrai",
                "Faux"
              ],
              "correctAnswerIndex": 0,
              "explanation": "Vrai : on retire $n$, qui est positif ou nul, donc $u_n \\leq 7$ pour tout $n$. $7$ est un majorant."
            }
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "piege",
          "stepBadge": "Un seul terme ne suffit jamais",
          "stepTheme": "Un seul terme ne suffit jamais",
          "stepTitle": "Un seul terme ne suffit jamais",
          "paragraphText": "Soit $u_n = n - 4$. On a $u_9 = 5$, qui est positif.\nLa suite est-elle minorée par $0$ ? Non : $u_0 = -4$ est en dessous.\n« Pour tous les $n$ » veut dire : sans aucune exception.",
          "keyRule": "Pour dire « minorée », il faut une preuve pour tous les termes. Pour dire « pas minorée », un seul terme trop bas suffit.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p03_q2",
            "type": "mcq",
            "prompt": "Soit $u_n = n^2 - 6n + 5$ pour tout entier naturel $n$. On a $u_0 = 5$. La suite est-elle minorée par $0$ ?",
            "options": [
              "Non, car $u_3 = -4$",
              "Oui, car $u_0 = 5$ est positif",
              "Oui, car $n^2$ est toujours positif",
              "Non, car elle tend vers $+\\infty$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$u_3 = 9 - 18 + 5 = -4 < 0$ : un seul terme négatif suffit pour que $0$ ne soit pas un minorant.",
            "wrongWhy": [
              null,
              "Un seul terme positif ne suffit pas : il faut qu'ils le soient tous, et $u_3 = -4$.",
              "$n^2$ est positif, mais on lui retire $6n$ : pour $n = 3$, il reste $9 - 18 + 5 = -4$.",
              "Une suite qui tend vers $+\\infty$ peut très bien être minorée par $0$. Ce qui décide ici, c'est le terme négatif $u_3 = -4$."
            ],
            "variant": {
              "prompt": "Soit $u_n = n^2 - 4n + 3$ pour tout entier naturel $n$. On a $u_0 = 3$. La suite est-elle minorée par $0$ ?",
              "options": [
                "Non, car $u_2 = -1$",
                "Oui, car $u_0 = 3$ est positif",
                "Oui, car $n^2$ est toujours positif",
                "Non, car elle tend vers $+\\infty$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$u_2 = 4 - 8 + 3 = -1 < 0$ : un seul terme négatif suffit pour que $0$ ne soit pas un minorant.",
              "wrongWhy": [
                null,
                "Un seul terme positif ne suffit pas : il faut qu'ils le soient tous, et $u_2 = -1$.",
                "$n^2$ est positif, mais on lui retire $4n$ : pour $n = 2$, il reste $4 - 8 + 3 = -1$.",
                "Une suite qui tend vers $+\\infty$ peut très bien être minorée par $0$. Ce qui décide ici, c'est le terme négatif $u_2 = -1$."
              ]
            }
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "definition",
          "stepBadge": "Bornée : un plafond et un plancher",
          "stepTheme": "Bornée : un plafond et un plancher",
          "stepTitle": "Bornée : un plafond et un plancher",
          "paragraphText": "On sait que $\\cos n$ reste toujours entre $-1$ et $1$.\nLa suite $u_n = \\cos n$ a donc un plancher, $-1$, et un plafond, $1$ : elle est bornée.\nÉcrire $|u_n| \\leq 1$ dit la même chose en une seule fois : $-1 \\leq u_n \\leq 1$.",
          "keyRule": "Bornée = majorée et minorée à la fois.",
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
            "explanation": "$-1 \\leq \\cos n \\leq 1$, donc $-2 \\leq 2\\cos n \\leq 2$ et $1 \\leq u_n \\leq 5$ : la suite est bornée.",
            "wrongWhy": [
              null,
              "C'est l'encadrement de $\\cos n$ tout seul. Il faut encore multiplier par $2$, puis ajouter $3$.",
              "$2\\cos n$ ne commence pas à $0$ : $\\cos n$ descend jusqu'à $-1$. Le plus petit côté est donc $3 - 2 = 1$.",
              "C'est l'encadrement de $2\\cos n$. Il reste à ajouter $3$ des deux côtés."
            ],
            "variant": {
              "prompt": "Pour tout entier naturel $n$, le nombre $u_n = 4 + 3\\sin n$ est compris entre ___.",
              "options": [
                "$1$ et $7$",
                "$-1$ et $1$",
                "$4$ et $7$",
                "$-3$ et $3$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$-1 \\leq \\sin n \\leq 1$, donc $-3 \\leq 3\\sin n \\leq 3$ et $1 \\leq u_n \\leq 7$ : la suite est bornée.",
              "wrongWhy": [
                null,
                "C'est l'encadrement de $\\sin n$ tout seul. Il faut encore multiplier par $3$, puis ajouter $4$.",
                "$3\\sin n$ ne commence pas à $0$ : $\\sin n$ descend jusqu'à $-1$. Le plus petit côté est donc $4 - 3 = 1$.",
                "C'est l'encadrement de $3\\sin n$. Il reste à ajouter $4$ des deux côtés."
              ]
            }
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "methode",
          "stepBadge": "Démontrer un majorant : le signe de $u_n - M$",
          "stepTheme": "Démontrer un majorant : le signe de $u_n - M$",
          "stepTitle": "Démontrer un majorant : le signe de $u_n - M$",
          "paragraphText": "Soit $u_n = \\frac{2n}{n+1}$. Est-elle majorée par $2$ ?\n$u_n - 2 = \\frac{2n - 2(n + 1)}{n+1} = -\\frac{2}{n+1}$.\nC'est négatif pour tout $n$ : $u_n < 2$. La réponse est oui.",
          "keyRule": "Pour montrer $u_n \\leq M$, on calcule $u_n - M$ et on montre qu'il est négatif. Pour un minorant, on montre qu'il est positif.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p03_q5",
            "type": "mcq",
            "prompt": "Soit $u_n = \\frac{4n^2 + 1}{n^2 + 2}$ pour tout entier naturel $n$. Que peut-on dire de cette suite ?",
            "options": [
              "$u_n < 4$ pour tout $n$ : elle est majorée par $4$",
              "$u_n > 4$ pour tout $n$ : elle est minorée par $4$",
              "$u_n = 4$ pour tout $n$ : elle est constante",
              "Elle n'est pas majorée"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Calcule $u_0 = \\frac{1}{2}$ : est-il plus grand que $4$ ?",
              "Calcule $u_0 = \\frac{1}{2}$. Étudie ensuite le signe de $u_n - 4$.",
              "$4n^2$ devient grand, mais $n^2 + 2$ aussi. Calcule $u_n - 4$ et regarde son signe."
            ],
            "explanation": "$u_n - 4 = \\frac{4n^2 + 1 - 4n^2 - 8}{n^2 + 2} = -\\frac{7}{n^2 + 2} < 0$ : $u_n < 4$ pour tout $n$.",
            "wrongWhy": [
              null,
              "Signe inversé : $u_n - 4 = -\\frac{7}{n^2 + 2}$ est négatif, donc $u_n$ est sous $4$.",
              "Les termes s'approchent de $4$ sans jamais l'atteindre : par exemple, $u_0 = \\frac{1}{2}$.",
              "Le numérateur grandit, mais le dénominateur aussi : le quotient reste sous $4$."
            ],
            "variant": {
              "prompt": "Soit $u_n = \\frac{3n + 1}{n + 1}$ pour tout entier naturel $n$. Que peut-on dire de cette suite ?",
              "options": [
                "$u_n < 3$ pour tout $n$ : elle est majorée par $3$",
                "$u_n > 3$ pour tout $n$ : elle est minorée par $3$",
                "$u_n = 3$ pour tout $n$ : elle est constante",
                "Elle n'est pas majorée"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$u_n - 3 = \\frac{3n + 1 - 3n - 3}{n + 1} = -\\frac{2}{n + 1} < 0$ : $u_n < 3$ pour tout $n$.",
              "wrongWhy": [
                null,
                "Signe inversé : $u_n - 3 = -\\frac{2}{n + 1}$ est négatif, donc $u_n$ est sous $3$.",
                "Les termes s'approchent de $3$ sans jamais l'atteindre : par exemple, $u_0 = 1$.",
                "Le numérateur grandit, mais le dénominateur aussi : le quotient reste sous $3$."
              ]
            }
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepBadge": "Encadrer pas à pas",
          "stepTheme": "Encadrer pas à pas",
          "stepTitle": "Encadrer pas à pas",
          "paragraphText": "Soit $v_n = \\sqrt{4 - \\frac{2}{1+n^2}}$. On part du plus petit morceau.\n$1 + n^2 \\geq 1$, donc $0 < \\frac{2}{1+n^2} \\leq 2$.\nOn change les signes et on ajoute $4$ : $2 \\leq 4 - \\frac{2}{1+n^2} < 4$.\nOn prend la racine : $\\sqrt{2} \\leq v_n < 2$. La suite est bornée.",
          "keyRule": "On encadre le morceau du milieu, puis on refait les opérations une par une.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p03_q6",
            "type": "mcq",
            "prompt": "Soit $v_n = \\sqrt{9 - \\frac{5}{1+n^2}}$ pour tout entier naturel $n$. Que peut-on dire de cette suite ?",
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
              "Calcule $v_1 = \\sqrt{9 - 2{,}5} \\approx 2{,}55$ : est-il plus petit que $2$ ?",
              "C'est vrai pour le nombre sous la racine. Il reste à prendre la racine carrée."
            ],
            "explanation": "$0 < \\frac{5}{1+n^2} \\leq 5$, donc $4 \\leq 9 - \\frac{5}{1+n^2} < 9$, puis $2 \\leq v_n < 3$.",
            "wrongWhy": [
              null,
              "Tu as inversé les deux bouts : $2$ est le plus petit, donc c'est lui le minorant.",
              "$2$ est la plus petite valeur, atteinte pour $n = 0$. Tous les autres termes sont au-dessus.",
              "Tu as encadré ce qui est sous la racine. Il reste à prendre la racine : $\\sqrt{4} = 2$ et $\\sqrt{9} = 3$."
            ],
            "variant": {
              "prompt": "Soit $v_n = \\sqrt{16 - \\frac{7}{1+n^2}}$ pour tout entier naturel $n$. Que peut-on dire de cette suite ?",
              "options": [
                "Elle est minorée par $3$ et majorée par $4$",
                "Elle est minorée par $4$ et majorée par $3$",
                "Elle est majorée par $3$",
                "Elle est minorée par $9$ et majorée par $16$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$0 < \\frac{7}{1+n^2} \\leq 7$, donc $9 \\leq 16 - \\frac{7}{1+n^2} < 16$, puis $3 \\leq v_n < 4$.",
              "wrongWhy": [
                null,
                "Tu as inversé les deux bouts : $3$ est le plus petit, donc c'est lui le minorant.",
                "$3$ est la plus petite valeur, atteinte pour $n = 0$. Tous les autres termes sont au-dessus.",
                "Tu as encadré ce qui est sous la racine. Il reste à prendre la racine : $\\sqrt{9} = 3$ et $\\sqrt{16} = 4$."
              ]
            }
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepBadge": "Retenir : majorée, minorée, bornée",
          "stepTheme": "Retenir : majorée, minorée, bornée",
          "stepTitle": "Retenir : majorée, minorée, bornée",
          "paragraphText": "Une inégalité vraie pour tous les $n$ donne un majorant ou un minorant.\nRelie chaque hypothèse à sa conclusion, de tête.",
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
      "exercises": [],
      "notebook": [
        "Majorée par $M$ : $u_n \\leq M$ pour tous les $n$ (un plafond).",
        "Minorée par $m$ : $u_n \\geq m$ pour tous les $n$ (un plancher). Bornée : les deux.",
        "Un seul terme ne prouve rien. Méthode : étudier le signe de $u_n - M$."
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l09_suites_p04",
      "order": 4,
      "title": "Convergence d'une suite numérique",
      "summary": "Savoir si une suite converge et vers quel nombre : suites arithmétiques, géométriques, puissances, et suites croissantes et majorées.",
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
          "stepBadge": "Converger, c'est s'approcher d'un nombre",
          "stepTheme": "Converger, c'est s'approcher d'un nombre",
          "stepTitle": "Converger, c'est s'approcher d'un nombre",
          "paragraphText": "$u_n = 2 + \\frac{1}{n}$ s'approche de $2$ autant qu'on veut : elle converge vers $2$.\n$v_n = n^2$ grandit sans s'arrêter : elle diverge.\n$w_n = (-1)^n$ saute de $1$ à $-1$ sans se fixer : elle diverge aussi.",
          "tryFirst": {
            "prompt": "Soit $u_n = 2 + \\frac{1}{n}$ : $u_1 = 3$, $u_{10} = 2{,}1$ et $u_{100} = 2{,}01$. De quel nombre la suite s'approche-t-elle ?",
            "options": [
              "$2$",
              "$0$",
              "$3$"
            ],
            "correctAnswerIndex": 0,
            "reveal": "$\\frac{1}{n}$ devient aussi petit qu'on veut : à la fin, il ne reste que $2$. On dit que la suite converge vers $2$."
          },
          "keyRule": "Convergente : elle a une limite, et cette limite est un nombre fini. Sinon, elle est divergente.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p04_q1",
            "type": "mcq",
            "prompt": "Soit $u_n = (-1)^{2n}$ pour tout entier naturel $n$. Que peut-on dire de cette suite ?",
            "options": [
              "Elle converge vers $1$",
              "Elle n'a pas de limite",
              "Elle converge vers $0$",
              "Elle converge vers $-1$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$2n$ est toujours pair, donc $u_n = 1$ pour tout $n$ : la suite est constante, elle converge vers $1$.",
            "wrongWhy": [
              null,
              "C'est vrai pour $(-1)^n$, qui saute de $1$ à $-1$. Ici l'exposant $2n$ est toujours pair : tous les termes valent $1$.",
              "$-1$ à une puissance donne $1$ ou $-1$, jamais $0$ : les termes ne s'approchent pas de $0$.",
              "On trouve $-1$ avec un exposant impair. Or $2n$ est toujours pair : tous les termes valent $1$."
            ],
            "variant": {
              "prompt": "Soit $u_n = 5 + (-1)^{2n+1}$ pour tout entier naturel $n$. Que peut-on dire de cette suite ?",
              "options": [
                "Elle converge vers $4$",
                "Elle n'a pas de limite",
                "Elle converge vers $6$",
                "Elle converge vers $5$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$2n + 1$ est toujours impair, donc $u_n = 5 - 1 = 4$ pour tout $n$ : la suite est constante, elle converge vers $4$.",
              "wrongWhy": [
                null,
                "C'est vrai pour $(-1)^n$, qui saute de $1$ à $-1$. Ici l'exposant $2n + 1$ est toujours impair : tous les termes sont égaux.",
                "$2n + 1$ est toujours impair, donc $(-1)^{2n+1} = -1$ : on retire $1$ au lieu de l'ajouter.",
                "$(-1)^{2n+1}$ ne tend pas vers $0$ : il vaut toujours $-1$. On obtient $5 - 1 = 4$."
              ]
            }
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "piege",
          "stepBadge": "Une suite arithmétique converge-t-elle ?",
          "stepTheme": "Une suite arithmétique converge-t-elle ?",
          "stepTitle": "Une suite arithmétique converge-t-elle ?",
          "paragraphText": "Avec la raison $2$ : $1$ ; $3$ ; $5$ ; $7$… Elle monte sans fin, vers $+\\infty$.\nMême avec une raison minuscule, comme $0{,}1$, on finit par dépasser n'importe quel nombre.",
          "keyRule": "Une suite arithmétique ne converge que si sa raison est $0$ : tous ses termes sont alors égaux.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p04_q2",
            "type": "true_false",
            "prompt": "Une suite arithmétique de raison $-0{,}01$ diverge vers $-\\infty$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : $u_n = u_0 - 0{,}01n$. Même si la raison est très petite, $-0{,}01n$ tend vers $-\\infty$.",
            "variant": {
              "prompt": "Une suite arithmétique de raison $0{,}001$ est convergente, car sa raison est presque nulle.",
              "options": [
                "Vrai",
                "Faux"
              ],
              "correctAnswerIndex": 1,
              "explanation": "Faux : $u_n = u_0 + 0{,}001n$. Même si la raison est très petite, $0{,}001n$ tend vers $+\\infty$ : la suite diverge."
            }
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepBadge": "Une suite géométrique qui rapetisse",
          "stepTheme": "Une suite géométrique qui rapetisse",
          "stepTitle": "Une suite géométrique qui rapetisse",
          "paragraphText": "$8$ ; $4$ ; $2$ ; $1$ ; $0{,}5$… : on multiplie par $0{,}5$, et les termes s'approchent de $0$.\nAvec la raison $-0{,}5$ : $8$ ; $-4$ ; $2$ ; $-1$… Les signes changent, mais les termes s'approchent quand même de $0$.",
          "formula": {
            "name": "Raison entre −1 et 1",
            "formula": "-1 < q < 1 \\Rightarrow \\lim_{n \\to +\\infty} q^n = 0",
            "note": "Si $q > 1$, $q^n$ tend vers $+\\infty$. Si $q \\leq -1$, il n'y a pas de limite."
          },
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
              "C'est $u_0$, le premier terme. Vers quoi tend $(0{,}3)^n$ quand $n$ devient grand ?",
              "C'est $(0{,}3)^n$ qui tend vers $0$. Que reste-t-il dans $u_n$ ?"
            ],
            "explanation": "$-1 < 0{,}3 < 1$, donc $(0{,}3)^n \\to 0$ et $u_n \\to 7 + 5 \\times 0 = 7$.",
            "wrongWhy": [
              null,
              "$12$, c'est $u_0$. Quand $n$ grandit, $(0{,}3)^n$ tend vers $0$, donc $5 \\times (0{,}3)^n$ disparaît.",
              "C'est $5 \\times (0{,}3)^n$ qui tend vers $0$. Le $7$, lui, reste."
            ],
            "variant": {
              "prompt": "La suite de terme général $u_n = 4 - 3 \\times (0{,}6)^n$ converge vers ___.",
              "options": [
                "$4$",
                "$1$",
                "$0$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$-1 < 0{,}6 < 1$, donc $(0{,}6)^n \\to 0$ et $u_n \\to 4 - 3 \\times 0 = 4$.",
              "wrongWhy": [
                null,
                "$1$, c'est $u_0$. Quand $n$ grandit, $(0{,}6)^n$ tend vers $0$, donc $3 \\times (0{,}6)^n$ disparaît.",
                "C'est $3 \\times (0{,}6)^n$ qui tend vers $0$. Le $4$, lui, reste."
              ]
            }
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepBadge": "La limite de $\\frac{1}{n^2}$",
          "stepTheme": "La limite de $\\frac{1}{n^2}$",
          "stepTitle": "La limite de $\\frac{1}{n^2}$",
          "paragraphText": "Pour $n = 10$, $\\frac{1}{n^2} = 0{,}01$. Pour $n = 100$, $\\frac{1}{n^2} = 0{,}0001$.\nPlus $n$ grandit, plus on divise par un grand nombre : la limite est $0$.\nOn écrit aussi $n^{-2}$ à la place de $\\frac{1}{n^2}$.",
          "formula": {
            "name": "Puissance de n au dénominateur",
            "formula": "\\alpha > 0 \\Rightarrow \\lim_{n \\to +\\infty} \\frac{1}{n^\\alpha} = 0"
          },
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
            "explanation": "$\\frac{3}{n^2} \\to 0$, donc $\\frac{3}{n^2} - 5 \\to -5$.",
            "wrongWhy": [
              null,
              "Tu as remplacé $\\frac{3}{n^2}$ par $3$. Quand $n$ devient très grand, ce morceau tend vers $0$.",
              "Seul $\\frac{3}{n^2}$ tend vers $0$. Le $-5$ ne bouge pas."
            ],
            "variant": {
              "prompt": "La limite de $8 + \\frac{4}{n^3}$ quand $n$ tend vers $+\\infty$ vaut ___.",
              "options": [
                "$8$",
                "$12$",
                "$0$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$\\frac{4}{n^3} \\to 0$, donc $8 + \\frac{4}{n^3} \\to 8$.",
              "wrongWhy": [
                null,
                "Tu as remplacé $\\frac{4}{n^3}$ par $4$. Quand $n$ devient très grand, ce morceau tend vers $0$.",
                "Seul $\\frac{4}{n^3}$ tend vers $0$. Le $8$ ne bouge pas."
              ]
            }
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepBadge": "La limite de $n^3$",
          "stepTheme": "La limite de $n^3$",
          "stepTitle": "La limite de $n^3$",
          "paragraphText": "$10^3 = 1\\ 000$ et $100^3 = 1\\ 000\\ 000$ : $n^3$ finit par dépasser n'importe quel nombre.\nOn dit que sa limite est $+\\infty$. La suite diverge.",
          "formula": {
            "name": "Puissance de n",
            "formula": "\\alpha > 0 \\Rightarrow \\lim_{n \\to +\\infty} n^\\alpha = +\\infty"
          },
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p04_q5",
            "type": "mcq",
            "prompt": "Que vaut $\\lim_{n \\to +\\infty} (2 - n^3)$ ?",
            "options": [
              "$-\\infty$",
              "$+\\infty$",
              "$2$",
              "$0$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$n^3 \\to +\\infty$, donc $-n^3 \\to -\\infty$ et $2 - n^3 \\to -\\infty$.",
            "wrongWhy": [
              null,
              "Tu as oublié le signe moins devant $n^3$ : $-n^3$ descend vers $-\\infty$.",
              "$n^3$ ne disparaît pas : il devient immense. C'est le $2$ qui ne compte plus à côté.",
              "Rien ne vient compenser $-n^3$ : le $2$ est bien trop petit."
            ],
            "variant": {
              "prompt": "Que vaut $\\lim_{n \\to +\\infty} (5 - 2n^2)$ ?",
              "options": [
                "$-\\infty$",
                "$+\\infty$",
                "$5$",
                "$3$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$n^2 \\to +\\infty$, donc $-2n^2 \\to -\\infty$ et $5 - 2n^2 \\to -\\infty$.",
              "wrongWhy": [
                null,
                "Tu as oublié le signe moins devant $2n^2$ : $-2n^2$ descend vers $-\\infty$.",
                "$2n^2$ ne disparaît pas : il devient immense. C'est le $5$ qui ne compte plus à côté.",
                "$3$, c'est la valeur pour $n = 1$. Quand $n$ grandit, $-2n^2$ descend sans fin."
              ]
            }
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepBadge": "Croissante et majorée : elle converge",
          "stepTheme": "Croissante et majorée : elle converge",
          "stepTitle": "Croissante et majorée : elle converge",
          "paragraphText": "Tu avances toujours, sans jamais reculer, mais un mur te barre la route. Tu t'approches forcément d'un point : le mur, ou un point avant lui.\nExemple : $u_n = 1 + \\frac{1}{2^2} + \\frac{1}{3^2} + \\cdots + \\frac{1}{n^2}$ monte toujours, et on démontre qu'elle reste sous $2$. Donc elle a une limite finie.",
          "keyRule": "Croissante et majorée : elle converge. Décroissante et minorée : elle converge.",
          "konanTip": "Cette règle dit qu'une limite existe, pas combien elle vaut. Dans l'exemple, $2$ est un majorant, pas la limite.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p04_q6",
            "type": "mcq",
            "prompt": "Soit $u_n = \\frac{1}{1 \\times 2} + \\frac{1}{2 \\times 3} + \\cdots + \\frac{1}{n(n+1)}$ pour $n \\geq 1$. Que peut-on dire de cette suite ? (Aide : $\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}$.)",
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
              "Écris $u_3 = \\left(1 - \\frac{1}{2}\\right) + \\left(\\frac{1}{2} - \\frac{1}{3}\\right) + \\left(\\frac{1}{3} - \\frac{1}{4}\\right)$ : que reste-t-il ?"
            ],
            "explanation": "Les termes s'annulent deux à deux : $u_n = 1 - \\frac{1}{n+1}$, et $\\frac{1}{n+1} \\to 0$. La suite converge vers $1$.",
            "wrongWhy": [
              null,
              "Ajouter sans arrêt ne mène pas toujours à l'infini : les morceaux deviennent minuscules et la somme reste sous $1$.",
              "C'est le dernier morceau ajouté qui tend vers $0$, pas la somme : $u_1 = \\frac{1}{2}$, et elle monte.",
              "La suite est croissante et majorée par $1$ : elle a forcément une limite."
            ],
            "variant": {
              "prompt": "Soit $u_n = 1 + \\frac{1}{2} + \\frac{1}{4} + \\cdots + \\frac{1}{2^n}$ pour tout entier naturel $n$. Que peut-on dire de cette suite ? (Aide : $u_n = 2 - \\frac{1}{2^n}$.)",
              "options": [
                "Elle converge vers $2$",
                "Elle diverge vers $+\\infty$",
                "Elle converge vers $0$",
                "Elle n'a pas de limite"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$\\frac{1}{2^n} \\to 0$, donc $u_n = 2 - \\frac{1}{2^n}$ converge vers $2$.",
              "wrongWhy": [
                null,
                "Ajouter sans arrêt ne mène pas toujours à l'infini : les morceaux deviennent minuscules et la somme reste sous $2$.",
                "C'est le dernier morceau ajouté qui tend vers $0$, pas la somme : $u_0 = 1$, et elle monte.",
                "La suite est croissante et majorée par $2$ : elle a forcément une limite."
              ]
            }
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepBadge": "Retenir : converge ou diverge ?",
          "stepTheme": "Retenir : converge ou diverge ?",
          "stepTitle": "Retenir : converge ou diverge ?",
          "paragraphText": "Une suite converge si elle a une limite finie.\nRelie chaque suite à son comportement, de tête.",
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
      "exercises": [],
      "notebook": [
        "Convergente : elle a une limite, et cette limite est un nombre fini. Sinon, elle diverge.",
        "Avec $\\alpha > 0$ : $\\frac{1}{n^\\alpha} \\to 0$ et $n^\\alpha \\to +\\infty$. Si $-1 < q < 1$ : $q^n \\to 0$.",
        "Croissante et majorée : elle converge. Décroissante et minorée : elle converge."
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l09_suites_p05",
      "order": 5,
      "title": "Limites de référence et croissances comparées",
      "summary": "Trouver la limite des puissances de n et des suites géométriques, puis comparer les vitesses de ln n, des puissances et des exponentielles.",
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
          "stepBadge": "Un exposant négatif : $n^{-3}$",
          "stepTheme": "Un exposant négatif : $n^{-3}$",
          "stepTitle": "Un exposant négatif : $n^{-3}$",
          "paragraphText": "Un exposant négatif veut dire « un sur » : $n^{-3} = \\frac{1}{n^3}$.\nPour $n = 10$, on trouve $0{,}001$. Pour $n = 100$, on trouve $0{,}000001$. La limite est $0$.",
          "formula": {
            "name": "Exposant négatif",
            "formula": "\\alpha < 0 \\Rightarrow \\lim_{n \\to +\\infty} n^\\alpha = 0"
          },
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p05_q1",
            "type": "mcq",
            "prompt": "Que vaut $\\lim_{n \\to +\\infty} n^2 \\times n^{-3}$ ?",
            "options": [
              "$0$",
              "$1$",
              "$+\\infty$",
              "Elle n'existe pas"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$n^2 \\times n^{-3} = n^{-1} = \\frac{1}{n}$, qui tend vers $0$.",
            "wrongWhy": [
              null,
              "Les puissances ne s'annulent pas : on ajoute les exposants, $2 + (-3) = -1$. Il reste $\\frac{1}{n}$.",
              "$n^2$ grandit, mais $n^{-3}$ rapetisse plus vite : il reste $n^{-1} = \\frac{1}{n}$.",
              "On peut simplifier : $n^2 \\times n^{-3} = \\frac{1}{n}$, qui a bien une limite."
            ],
            "variant": {
              "prompt": "Que vaut $\\lim_{n \\to +\\infty} n^3 \\times n^{-5}$ ?",
              "options": [
                "$0$",
                "$1$",
                "$+\\infty$",
                "Elle n'existe pas"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$n^3 \\times n^{-5} = n^{-2} = \\frac{1}{n^2}$, qui tend vers $0$.",
              "wrongWhy": [
                null,
                "Les puissances ne s'annulent pas : on ajoute les exposants, $3 + (-5) = -2$. Il reste $\\frac{1}{n^2}$.",
                "$n^3$ grandit, mais $n^{-5}$ rapetisse plus vite : il reste $n^{-2} = \\frac{1}{n^2}$.",
                "On peut simplifier : $n^3 \\times n^{-5} = \\frac{1}{n^2}$, qui a bien une limite."
              ]
            }
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepBadge": "Un exposant en fraction : $n^{2/3}$",
          "stepTheme": "Un exposant en fraction : $n^{2/3}$",
          "stepTitle": "Un exposant en fraction : $n^{2/3}$",
          "paragraphText": "$n^{2/3}$, c'est la racine cubique de $n$, mise au carré.\nPour $n = 1\\ 000$ : $10^2 = 100$. Pour $n = 1\\ 000\\ 000$ : $100^2 = 10\\ 000$.\nÇa grandit plus lentement que $n$, mais sans s'arrêter : la limite est $+\\infty$.",
          "formula": {
            "name": "Exposant positif",
            "formula": "\\alpha > 0 \\Rightarrow \\lim_{n \\to +\\infty} n^\\alpha = +\\infty"
          },
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p05_q2",
            "type": "mcq",
            "prompt": "Que vaut $\\lim_{n \\to +\\infty} \\frac{n^2}{n^{4/3}}$ ?",
            "options": [
              "$+\\infty$",
              "$0$",
              "$1$",
              "$\\frac{3}{2}$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$\\frac{n^2}{n^{4/3}} = n^{2 - 4/3} = n^{2/3}$, et $\\frac{2}{3} > 0$ : la limite est $+\\infty$.",
            "wrongWhy": [
              null,
              "Tu as soustrait les exposants dans le mauvais sens : $2 - \\frac{4}{3} = \\frac{2}{3}$, qui est positif.",
              "Les deux puissances ne se compensent pas : $2$ est plus grand que $\\frac{4}{3}$, donc $n^2$ l'emporte.",
              "Tu as divisé les exposants. Pour un quotient de puissances, on les soustrait : $2 - \\frac{4}{3}$."
            ],
            "variant": {
              "prompt": "Que vaut $\\lim_{n \\to +\\infty} \\frac{n^3}{n^{5/2}}$ ?",
              "options": [
                "$+\\infty$",
                "$0$",
                "$1$",
                "$\\frac{6}{5}$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$\\frac{n^3}{n^{5/2}} = n^{3 - 5/2} = n^{1/2} = \\sqrt{n}$ : la limite est $+\\infty$.",
              "wrongWhy": [
                null,
                "Tu as soustrait les exposants dans le mauvais sens : $3 - \\frac{5}{2} = \\frac{1}{2}$, qui est positif.",
                "Les deux puissances ne se compensent pas : $3$ est plus grand que $\\frac{5}{2}$, donc $n^3$ l'emporte.",
                "Tu as divisé les exposants. Pour un quotient de puissances, on les soustrait : $3 - \\frac{5}{2}$."
              ]
            }
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "piege",
          "stepBadge": "$(-2)^n$ : les termes sautent",
          "stepTheme": "$(-2)^n$ : les termes sautent",
          "stepTitle": "$(-2)^n$ : les termes sautent",
          "paragraphText": "$(-2)^n$ donne $1$ ; $-2$ ; $4$ ; $-8$ ; $16$…\nLes termes sautent du positif au négatif, de plus en plus loin. Ils ne s'approchent d'aucun nombre.",
          "keyRule": "Si $a \\leq -1$, la suite $(a^n)$ n'a pas de limite.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p05_q3",
            "type": "mcq",
            "prompt": "Que vaut $\\lim_{n \\to +\\infty} \\frac{(-3)^n}{4^n}$ ?",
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
              "Écris $\\frac{(-3)^n}{4^n} = \\left(-\\frac{3}{4}\\right)^n$ : la raison est-elle plus grande que $1$ ?",
              "C'est la raison de la suite géométrique, pas sa limite. Que devient $\\left(-\\frac{3}{4}\\right)^n$ quand $n$ grandit ?"
            ],
            "explanation": "$\\frac{(-3)^n}{4^n} = \\left(-\\frac{3}{4}\\right)^n$, et $-1 < -\\frac{3}{4} < 1$ : la limite est $0$.",
            "wrongWhy": [
              null,
              "C'est vrai pour $(-3)^n$ tout seul. Mais ici on obtient $\\left(-\\frac{3}{4}\\right)^n$, qui tend vers $0$.",
              "La raison $-\\frac{3}{4}$ est entre $-1$ et $1$ : les termes rapetissent, ils ne grandissent pas.",
              "$-\\frac{3}{4}$ est la raison, pas la limite. Ses puissances s'approchent de $0$."
            ],
            "variant": {
              "prompt": "Que vaut $\\lim_{n \\to +\\infty} \\frac{(-5)^n}{3^n}$ ?",
              "options": [
                "Elle n'existe pas",
                "$0$",
                "$+\\infty$",
                "$-\\frac{5}{3}$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$\\frac{(-5)^n}{3^n} = \\left(-\\frac{5}{3}\\right)^n$, et $-\\frac{5}{3} \\leq -1$ : les termes sautent de plus en plus loin, il n'y a pas de limite.",
              "wrongWhy": [
                null,
                "Ce serait vrai avec une raison entre $-1$ et $1$. Ici $-\\frac{5}{3} \\approx -1{,}67$ : les termes grandissent en taille.",
                "Les termes grandissent en taille, mais leur signe change à chaque pas : ils ne vont pas tous vers $+\\infty$.",
                "$-\\frac{5}{3}$ est la raison, pas la limite. Ses puissances sautent de plus en plus loin."
              ]
            }
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepBadge": "$a^n$ avec $a$ entre $-1$ et $1$",
          "stepTheme": "$a^n$ avec $a$ entre $-1$ et $1$",
          "stepTitle": "$a^n$ avec $a$ entre $-1$ et $1$",
          "paragraphText": "Pour $(a^n)$, on regarde la taille de la raison, sans son signe.\nExemple : $a = -\\frac{2}{e}$. Comme $e \\approx 2{,}72$, on a $\\frac{2}{e} \\approx 0{,}74$ : c'est plus petit que $1$.\nDonc $\\left(-\\frac{2}{e}\\right)^n$ tend vers $0$.",
          "tryFirst": {
            "prompt": "On multiplie par $-0{,}5$ à chaque pas : $1$ ; $-0{,}5$ ; $0{,}25$ ; $-0{,}125$… Vers quoi vont les termes ?",
            "options": [
              "Vers $0$",
              "Vers $-0{,}5$",
              "Vers rien : le signe change tout le temps"
            ],
            "correctAnswerIndex": 0,
            "reveal": "Le signe change, mais la taille est divisée par $2$ à chaque pas : tout se resserre autour de $0$."
          },
          "formula": {
            "name": "Raison entre −1 et 1",
            "formula": "-1 < a < 1 \\Rightarrow \\lim_{n \\to +\\infty} a^n = 0"
          },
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
            "explanation": "$e \\approx 2{,}72 < 4$, donc $\\left|-\\frac{e}{4}\\right| < 1$ et $\\left(-\\frac{e}{4}\\right)^n \\to 0$ : il reste $3$.",
            "wrongWhy": [
              null,
              "Tu as remplacé la puissance par $1$ : c'est sa valeur pour $n = 0$. Ensuite, elle tend vers $0$.",
              "C'est la puissance qui tend vers $0$. Le $3$, lui, reste."
            ],
            "variant": {
              "prompt": "La limite de $5 - \\left(\\frac{\\pi}{4}\\right)^n$ quand $n$ tend vers $+\\infty$ vaut ___.",
              "options": [
                "$5$",
                "$4$",
                "$0$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$\\pi \\approx 3{,}14 < 4$, donc $0 < \\frac{\\pi}{4} < 1$ et $\\left(\\frac{\\pi}{4}\\right)^n \\to 0$ : il reste $5$.",
              "wrongWhy": [
                null,
                "Tu as remplacé la puissance par $1$ : c'est sa valeur pour $n = 0$. Ensuite, elle tend vers $0$.",
                "C'est la puissance qui tend vers $0$. Le $5$, lui, reste."
              ]
            }
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepBadge": "$a^n$ avec $a$ plus grand que $1$",
          "stepTheme": "$a^n$ avec $a$ plus grand que $1$",
          "stepTitle": "$a^n$ avec $a$ plus grand que $1$",
          "paragraphText": "$1{,}5^n$ vaut environ $58$ pour $n = 10$, et déjà $3\\ 325$ pour $n = 20$.\nMultiplier sans arrêt par un nombre plus grand que $1$, même de peu, mène à $+\\infty$.",
          "formula": {
            "name": "Raison plus grande que 1",
            "formula": "a > 1 \\Rightarrow \\lim_{n \\to +\\infty} a^n = +\\infty"
          },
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
              "Écris $\\frac{7^n}{5^{n+1}} = \\frac{1}{5} \\times \\left(\\frac{7}{5}\\right)^n$ : la raison est-elle plus petite ou plus grande que $1$ ?",
              "$\\frac{1}{5}$ est bien en facteur. Mais que devient $\\left(\\frac{7}{5}\\right)^n$, qui le multiplie ?"
            ],
            "explanation": "$\\frac{7^n}{5^{n+1}} = \\frac{1}{5} \\times \\left(\\frac{7}{5}\\right)^n$, et $\\frac{7}{5} > 1$ : la limite est $+\\infty$.",
            "wrongWhy": [
              null,
              "$5^{n+1}$ ne l'emporte pas : la raison $\\frac{7}{5} = 1{,}4$ est plus grande que $1$, donc $\\left(\\frac{7}{5}\\right)^n$ grandit sans fin.",
              "$\\frac{1}{5}$ est bien en facteur, mais il multiplie $\\left(\\frac{7}{5}\\right)^n$, qui tend vers $+\\infty$."
            ],
            "variant": {
              "prompt": "La limite de $\\frac{3^n}{4^{n+1}}$ quand $n$ tend vers $+\\infty$ vaut ___.",
              "options": [
                "$0$",
                "$+\\infty$",
                "$\\frac{1}{4}$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$\\frac{3^n}{4^{n+1}} = \\frac{1}{4} \\times \\left(\\frac{3}{4}\\right)^n$, et $-1 < \\frac{3}{4} < 1$ : la limite est $0$.",
              "wrongWhy": [
                null,
                "$3^n$ ne l'emporte pas : la raison $\\frac{3}{4}$ est plus petite que $1$, donc $\\left(\\frac{3}{4}\\right)^n$ tend vers $0$.",
                "$\\frac{1}{4}$ est bien en facteur, mais il multiplie $\\left(\\frac{3}{4}\\right)^n$, qui tend vers $0$."
              ]
            }
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepBadge": "Qui grandit le plus vite ?",
          "stepTheme": "Qui grandit le plus vite ?",
          "stepTitle": "Qui grandit le plus vite ?",
          "paragraphText": "Pour $n = 100$ : $\\ln n \\approx 4{,}6$ ; $n^2 = 10\\ 000$ ; et $2^n$ a $31$ chiffres.\nLe logarithme est le plus lent, les puissances de n sont au milieu, l'exponentielle est la plus rapide.\nDans un quotient, si le plus rapide est en bas, la limite est $0$.",
          "tryFirst": {
            "prompt": "Entre $100^3$ et $2^{100}$, lequel est le plus grand ?",
            "options": [
              "$2^{100}$",
              "$100^3$",
              "Ils sont à peu près égaux"
            ],
            "correctAnswerIndex": 0,
            "reveal": "$100^3$ vaut un million : $7$ chiffres. $2^{100}$ a $31$ chiffres ! $2^n$ finit toujours par dépasser $n^3$."
          },
          "formula": {
            "name": "Croissances comparées",
            "formula": "\\lim_{n \\to +\\infty} \\frac{\\ln n}{n^\\alpha} = 0 ; \\lim_{n \\to +\\infty} \\frac{n^\\alpha}{a^n} = 0",
            "note": "Avec $\\alpha > 0$ et $a > 1$."
          },
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p05_q5",
            "type": "true_false",
            "prompt": "On a $\\lim_{n \\to +\\infty} \\frac{n^5}{2^n} = +\\infty$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : par croissances comparées, $2^n$ l'emporte sur toute puissance de $n$. La limite est $0$.",
            "variant": {
              "prompt": "On a $\\lim_{n \\to +\\infty} \\frac{\\ln n}{\\sqrt{n}} = 0$.",
              "options": [
                "Vrai",
                "Faux"
              ],
              "correctAnswerIndex": 0,
              "explanation": "Vrai : $\\sqrt{n} = n^{1/2}$ est une puissance de $n$, plus rapide que $\\ln n$. Le plus rapide est en bas : la limite est $0$."
            }
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepBadge": "Retenir : les limites de référence",
          "stepTheme": "Retenir : les limites de référence",
          "stepTitle": "Retenir : les limites de référence",
          "paragraphText": "La raison d'une suite géométrique décide de sa limite.\nRelie chaque suite à sa limite, de tête.",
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
      "exercises": [],
      "notebook": [
        "$n^\\alpha$ : tend vers $0$ si $\\alpha < 0$, vers $+\\infty$ si $\\alpha > 0$.",
        "$a^n$ : tend vers $0$ si $-1 < a < 1$, vers $+\\infty$ si $a > 1$ ; pas de limite si $a \\leq -1$.",
        "Du plus lent au plus rapide : $\\ln n$, puis $n^\\alpha$ ($\\alpha > 0$), puis $a^n$ ($a > 1$)."
      ]
    },
    {
      "id": "terminale_c_maths_numerique_l09_suites_p06",
      "order": 6,
      "title": "Comparaison, gendarmes et suites récurrentes",
      "summary": "Trouver une limite difficile : faire apparaître une limite connue, quantité conjuguée, comparaison, gendarmes, et suites définies par récurrence.",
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
          "stepKind": "methode",
          "stepBadge": "Faire apparaître une limite connue",
          "stepTheme": "Faire apparaître une limite connue",
          "stepTitle": "Faire apparaître une limite connue",
          "paragraphText": "On cherche la limite de $\\frac{\\ln(n+1)}{n}$. On connaît déjà celle de $\\frac{\\ln x}{x}$ : c'est $0$.\nOn fait apparaître $n + 1$ en bas : $\\frac{\\ln(n+1)}{n} = \\frac{\\ln(n+1)}{n+1} \\times \\frac{n+1}{n}$.\nLe premier morceau tend vers $0$, le second vers $1$. La limite est $0 \\times 1 = 0$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p06_q1",
            "type": "mcq",
            "prompt": "Que vaut $\\lim_{n \\to +\\infty} \\frac{2n - \\ln(n+1)}{n}$ ?",
            "options": [
              "$2$",
              "$0$",
              "$+\\infty$",
              "$1$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$\\frac{2n - \\ln(n+1)}{n} = 2 - \\frac{\\ln(n+1)}{n}$, et $\\frac{\\ln(n+1)}{n} \\to 0$.",
            "wrongWhy": [
              null,
              "Tu as gardé seulement le logarithme. $\\frac{2n}{n}$ vaut $2$, et il reste.",
              "$2n$ grandit, mais on divise par $n$ : $\\frac{2n}{n} = 2$.",
              "En haut, c'est $2n$ et non $n$ : $\\frac{2n}{n} = 2$."
            ],
            "variant": {
              "prompt": "Que vaut $\\lim_{n \\to +\\infty} \\frac{4n + \\ln(n+1)}{n}$ ?",
              "options": [
                "$4$",
                "$0$",
                "$+\\infty$",
                "$5$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$\\frac{4n + \\ln(n+1)}{n} = 4 + \\frac{\\ln(n+1)}{n}$, et $\\frac{\\ln(n+1)}{n} \\to 0$.",
              "wrongWhy": [
                null,
                "Tu as gardé seulement le logarithme. $\\frac{4n}{n}$ vaut $4$, et il reste.",
                "$4n$ grandit, mais on divise par $n$ : $\\frac{4n}{n} = 4$.",
                "Tu as compté $1$ pour $\\frac{\\ln(n+1)}{n}$, mais ce morceau tend vers $0$."
              ]
            }
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "methode",
          "stepBadge": "La quantité conjuguée",
          "stepTheme": "La quantité conjuguée",
          "stepTitle": "La quantité conjuguée",
          "paragraphText": "Soit $u_n = \\sqrt{n^2 + 1} - n$ : un très grand nombre moins un très grand nombre. On ne peut pas répondre tout de suite.\nOn multiplie en haut et en bas par $\\sqrt{n^2 + 1} + n$. La racine disparaît en haut : $u_n = \\frac{1}{\\sqrt{n^2 + 1} + n}$.\nLe bas tend vers $+\\infty$, donc $u_n$ tend vers $0$. Pour $n = 100$, $u_n \\approx 0{,}005$.",
          "keyRule": "Une racine moins un grand nombre : on multiplie par la quantité conjuguée (la même expression avec un $+$).",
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
              "Le numérateur est bon. Mais au dénominateur, $\\sqrt{1 + \\frac{6}{n}} + 1$ tend vers quel nombre ?"
            ],
            "explanation": "$\\sqrt{n^2 + 6n} - n = \\frac{6n}{\\sqrt{n^2 + 6n} + n} = \\frac{6}{\\sqrt{1 + \\frac{6}{n}} + 1} \\to \\frac{6}{2} = 3$.",
            "wrongWhy": [
              null,
              "Les deux grands nombres ne s'annulent pas. Essaie $n = 100$ : tu trouves environ $2{,}96$, pas $0$.",
              "Les deux termes grandissent presque à la même vitesse : leur écart ne grandit pas sans fin. Pour $n = 100$, il vaut environ $2{,}96$.",
              "Tu as oublié le bas de la fraction : il tend vers $1 + 1 = 2$, et $\\frac{6}{2} = 3$."
            ],
            "variant": {
              "prompt": "La limite de $\\sqrt{n^2 + 4n} - n$ quand $n$ tend vers $+\\infty$ vaut ___.",
              "options": [
                "$2$",
                "$0$",
                "$+\\infty$",
                "$4$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$\\sqrt{n^2 + 4n} - n = \\frac{4n}{\\sqrt{n^2 + 4n} + n} = \\frac{4}{\\sqrt{1 + \\frac{4}{n}} + 1} \\to \\frac{4}{2} = 2$.",
              "wrongWhy": [
                null,
                "Les deux grands nombres ne s'annulent pas. Essaie $n = 100$ : tu trouves environ $1{,}98$, pas $0$.",
                "Les deux termes grandissent presque à la même vitesse : leur écart ne grandit pas sans fin. Pour $n = 100$, il vaut environ $1{,}98$.",
                "Tu as oublié le bas de la fraction : il tend vers $1 + 1 = 2$, et $\\frac{4}{2} = 2$."
              ]
            }
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "methode",
          "stepBadge": "Comparer pour aller vers $-\\infty$",
          "stepTheme": "Comparer pour aller vers $-\\infty$",
          "stepTitle": "Comparer pour aller vers $-\\infty$",
          "paragraphText": "Soit $u_n = -n + \\cos n$. Comme $\\cos n \\leq 1$, on a $u_n \\leq -n + 1$.\n$-n + 1$ tend vers $-\\infty$, et $u_n$ est encore en dessous.\nDonc $u_n$ tend aussi vers $-\\infty$.",
          "tryFirst": {
            "prompt": "$\\cos n$ reste toujours entre $-1$ et $1$. Que fait $-n + \\cos n$ quand $n$ devient très grand ?",
            "options": [
              "Il descend vers $-\\infty$",
              "Il n'a pas de limite, car $\\cos n$ varie sans arrêt",
              "Il s'approche de $0$"
            ],
            "correctAnswerIndex": 0,
            "reveal": "$\\cos n$ ne déplace le résultat que de $1$ au plus. $-n$, lui, descend sans fin et emporte tout."
          },
          "keyRule": "Si $u_n \\leq v_n$ et si $v_n \\to -\\infty$, alors $u_n \\to -\\infty$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p06_q4",
            "type": "mcq",
            "prompt": "Soit $v_n = 4(-1)^n - n^2$. Que vaut $\\lim_{n \\to +\\infty} v_n$ ?",
            "options": [
              "$-\\infty$",
              "$+\\infty$",
              "Elle n'existe pas",
              "$4$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$(-1)^n \\leq 1$, donc $v_n \\leq 4 - n^2$, et $4 - n^2 \\to -\\infty$. Par comparaison, $v_n \\to -\\infty$.",
            "wrongWhy": [
              null,
              "Regarde le signe devant $n^2$ : c'est $-n^2$, qui descend vers $-\\infty$.",
              "$(-1)^n$ saute, mais il ne vaut que $1$ ou $-1$. $-n^2$ l'emporte très vite.",
              "$n^2$ ne disparaît pas : il devient immense. C'est le $4$ qui ne compte plus à côté."
            ],
            "variant": {
              "prompt": "Soit $v_n = 5(-1)^n - 2n$. Que vaut $\\lim_{n \\to +\\infty} v_n$ ?",
              "options": [
                "$-\\infty$",
                "$+\\infty$",
                "Elle n'existe pas",
                "$5$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$(-1)^n \\leq 1$, donc $v_n \\leq 5 - 2n$, et $5 - 2n \\to -\\infty$. Par comparaison, $v_n \\to -\\infty$.",
              "wrongWhy": [
                null,
                "Regarde le signe devant $2n$ : c'est $-2n$, qui descend vers $-\\infty$.",
                "$(-1)^n$ saute, mais il ne vaut que $1$ ou $-1$. $-2n$ l'emporte très vite.",
                "$2n$ ne disparaît pas : il devient immense. C'est le $5$ qui ne compte plus à côté."
              ]
            }
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "methode",
          "stepBadge": "Comparer pour aller vers $+\\infty$",
          "stepTheme": "Comparer pour aller vers $+\\infty$",
          "stepTitle": "Comparer pour aller vers $+\\infty$",
          "paragraphText": "Soit $v_n = n^2 + (-1)^n$. Comme $(-1)^n \\geq -1$, on a $v_n \\geq n^2 - 1$.\n$n^2 - 1$ tend vers $+\\infty$, et $v_n$ est encore au-dessus.\nDonc $v_n$ tend aussi vers $+\\infty$.",
          "keyRule": "Si $u_n \\geq v_n$ et si $v_n \\to +\\infty$, alors $u_n \\to +\\infty$.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p06_q3",
            "type": "true_false",
            "prompt": "Pour $u_n = 2n - 5\\sin n$, on a $\\lim_{n \\to +\\infty} u_n = +\\infty$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : $\\sin n \\leq 1$, donc $u_n \\geq 2n - 5$, et $2n - 5 \\to +\\infty$. Par comparaison, $u_n \\to +\\infty$.",
            "variant": {
              "prompt": "Pour $u_n = 3\\cos n - n$, on a $\\lim_{n \\to +\\infty} u_n = +\\infty$.",
              "options": [
                "Vrai",
                "Faux"
              ],
              "correctAnswerIndex": 1,
              "explanation": "Faux : $\\cos n \\leq 1$, donc $u_n \\leq 3 - n$, et $3 - n \\to -\\infty$. Par comparaison, $u_n \\to -\\infty$."
            }
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepBadge": "Les gendarmes",
          "stepTheme": "Les gendarmes",
          "stepTitle": "Les gendarmes",
          "paragraphText": "Soit $u_n = \\frac{\\cos n}{n}$ pour $n \\geq 1$. Comme $-1 \\leq \\cos n \\leq 1$, on a $-\\frac{1}{n} \\leq u_n \\leq \\frac{1}{n}$.\nLes deux bords tendent vers $0$. $u_n$ est coincé entre eux, comme entre deux gendarmes.\nDonc $u_n$ tend vers $0$.",
          "formula": {
            "name": "Les gendarmes",
            "formula": "v_n \\leq u_n \\leq w_n ; \\lim v_n = \\lim w_n = \\ell \\Rightarrow \\lim u_n = \\ell",
            "note": "Il suffit que l'encadrement soit vrai à partir d'un certain rang."
          },
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p06_q7",
            "type": "mcq",
            "prompt": "Que vaut $\\lim_{n \\to +\\infty} \\frac{3n + \\sin n}{n}$ ?",
            "options": [
              "$3$",
              "$0$",
              "Elle n'existe pas",
              "$+\\infty$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$\\frac{3n + \\sin n}{n} = 3 + \\frac{\\sin n}{n}$. Comme $-\\frac{1}{n} \\leq \\frac{\\sin n}{n} \\leq \\frac{1}{n}$, ce morceau tend vers $0$ : la limite est $3$.",
            "wrongWhy": [
              null,
              "C'est $\\frac{\\sin n}{n}$ qui tend vers $0$. $\\frac{3n}{n} = 3$, lui, reste.",
              "$\\sin n$ varie sans arrêt, mais divisé par $n$ il est écrasé entre $-\\frac{1}{n}$ et $\\frac{1}{n}$.",
              "$3n$ grandit, mais on divise par $n$ : $\\frac{3n}{n} = 3$."
            ],
            "variant": {
              "prompt": "Que vaut $\\lim_{n \\to +\\infty} \\frac{5n - \\cos n}{n}$ ?",
              "options": [
                "$5$",
                "$0$",
                "Elle n'existe pas",
                "$+\\infty$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$\\frac{5n - \\cos n}{n} = 5 - \\frac{\\cos n}{n}$. Comme $-\\frac{1}{n} \\leq \\frac{\\cos n}{n} \\leq \\frac{1}{n}$, ce morceau tend vers $0$ : la limite est $5$.",
              "wrongWhy": [
                null,
                "C'est $\\frac{\\cos n}{n}$ qui tend vers $0$. $\\frac{5n}{n} = 5$, lui, reste.",
                "$\\cos n$ varie sans arrêt, mais divisé par $n$ il est écrasé entre $-\\frac{1}{n}$ et $\\frac{1}{n}$.",
                "$5n$ grandit, mais on divise par $n$ : $\\frac{5n}{n} = 5$."
              ]
            }
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepBadge": "La limite de $n\\sin\\left(\\frac{1}{n}\\right)$",
          "stepTheme": "La limite de $n\\sin\\left(\\frac{1}{n}\\right)$",
          "stepTitle": "La limite de $n\\sin\\left(\\frac{1}{n}\\right)$",
          "paragraphText": "On pose $x = \\frac{1}{n}$. Quand $n$ devient très grand, $x$ tend vers $0$.\nAlors $n\\sin\\left(\\frac{1}{n}\\right) = \\frac{\\sin x}{x}$, et on sait que $\\frac{\\sin x}{x}$ tend vers $1$ quand $x$ tend vers $0$.\nLa limite est donc $1$. Pour $n = 100$, on trouve environ $0{,}99998$.",
          "keyRule": "Si $u_n \\to a$ et si $f(x) \\to \\ell$ quand $x \\to a$, alors $f(u_n) \\to \\ell$.",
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
            "explanation": "$n\\sin\\left(\\frac{3}{n}\\right) = 3 \\times \\frac{\\sin h}{h}$ avec $h = \\frac{3}{n} \\to 0$ : la limite est $3 \\times 1 = 3$.",
            "wrongWhy": [
              null,
              "$1$ est la limite de $n\\sin\\left(\\frac{1}{n}\\right)$. Ici $x = \\frac{3}{n}$, donc $n = \\frac{3}{x}$ : le résultat est multiplié par $3$.",
              "Le sinus tend vers $0$, mais on le multiplie par $n$, qui devient immense : les deux se compensent."
            ],
            "variant": {
              "prompt": "La limite de $n\\sin\\left(\\frac{5}{n}\\right)$ quand $n$ tend vers $+\\infty$ vaut ___.",
              "options": [
                "$5$",
                "$1$",
                "$0$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "$n\\sin\\left(\\frac{5}{n}\\right) = 5 \\times \\frac{\\sin h}{h}$ avec $h = \\frac{5}{n} \\to 0$ : la limite est $5 \\times 1 = 5$.",
              "wrongWhy": [
                null,
                "$1$ est la limite de $n\\sin\\left(\\frac{1}{n}\\right)$. Ici $x = \\frac{5}{n}$, donc $n = \\frac{5}{x}$ : le résultat est multiplié par $5$.",
                "Le sinus tend vers $0$, mais on le multiplie par $n$, qui devient immense : les deux se compensent."
              ]
            }
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepBadge": "La limite d'une suite définie par récurrence",
          "stepTheme": "La limite d'une suite définie par récurrence",
          "stepTitle": "La limite d'une suite définie par récurrence",
          "paragraphText": "Soit une suite telle que $u_{n+1} = \\frac{1}{2}u_n + 3$. On sait qu'elle converge vers un nombre $x$.\nQuand $n$ est très grand, $u_n$ et $u_{n+1}$ sont tous les deux presque égaux à $x$. Donc $x = \\frac{1}{2}x + 3$.\nOn résout : $\\frac{1}{2}x = 3$, soit $x = 6$. La limite est $6$.",
          "keyRule": "Si $u_{n+1} = f(u_n)$ converge et si $f$ est continue, la limite vérifie $f(x) = x$.",
          "konanTip": "Il faut d'abord savoir que la suite converge, par exemple parce qu'elle est croissante et majorée.",
          "exercise": {
            "id": "terminale_c_maths_numerique_l09_suites_p06_q6",
            "type": "mcq",
            "prompt": "La suite définie par $u_0 = 0$ et $u_{n+1} = \\sqrt{u_n + 6}$ est croissante et majorée par $3$. Quelle est sa limite ?",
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
              "La limite $x$ vérifie $\\sqrt{x + 6} = x$. Est-ce vrai pour $x = 6$ ?",
              "La suite est croissante et $u_1 = \\sqrt{6}$ : elle s'éloigne de $0$. Résous $\\sqrt{x + 6} = x$."
            ],
            "explanation": "Croissante et majorée, la suite converge. Sa limite vérifie $\\sqrt{x + 6} = x$, soit $x^2 - x - 6 = 0$ : $x = 3$ ou $x = -2$. Les termes sont positifs, donc la limite est $3$.",
            "wrongWhy": [
              null,
              "C'est l'autre solution de $x^2 - x - 6 = 0$. Mais une racine carrée n'est jamais négative : tous les termes sont positifs.",
              "$6$ est le nombre ajouté sous la racine, pas la limite : $\\sqrt{6 + 6} \\approx 3{,}46$, et non $6$.",
              "$0$ est le premier terme. Ensuite $u_1 = \\sqrt{6}$, et la suite monte."
            ],
            "variant": {
              "prompt": "La suite définie par $u_0 = 0$ et $u_{n+1} = \\sqrt{2u_n + 8}$ est croissante et majorée par $4$. Quelle est sa limite ?",
              "options": [
                "$4$",
                "$-2$",
                "$8$",
                "$0$"
              ],
              "correctAnswerIndex": 0,
              "explanation": "Croissante et majorée, la suite converge. Sa limite vérifie $\\sqrt{2x + 8} = x$, soit $x^2 - 2x - 8 = 0$ : $x = 4$ ou $x = -2$. Les termes sont positifs, donc la limite est $4$.",
              "wrongWhy": [
                null,
                "C'est l'autre solution de $x^2 - 2x - 8 = 0$. Mais une racine carrée n'est jamais négative : tous les termes sont positifs.",
                "$8$ est le nombre ajouté sous la racine, pas la limite : $\\sqrt{16 + 8} \\approx 4{,}9$, et non $8$.",
                "$0$ est le premier terme. Ensuite $u_1 = \\sqrt{8}$, et la suite monte."
              ]
            }
          }
        },
        {
          "stepNumber": 8,
          "stepKind": "methode",
          "stepBadge": "Retenir : trouver une limite difficile",
          "stepTheme": "Retenir : trouver une limite difficile",
          "stepTitle": "Retenir : trouver une limite difficile",
          "paragraphText": "Comparer, encadrer, changer de variable ou utiliser la quantité conjuguée.\nRelie chaque suite à sa limite, de tête.",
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
      "exercises": [],
      "notebook": [
        "Comparaison : si $u_n \\leq v_n$ et $v_n \\to -\\infty$, alors $u_n \\to -\\infty$. Pareil vers $+\\infty$ avec $\\geq$.",
        "Gendarmes : si $v_n \\leq u_n \\leq w_n$ et si les deux bords ont la même limite, $u_n$ aussi.",
        "Si $u_{n+1} = f(u_n)$ converge ($f$ continue), sa limite vérifie $f(x) = x$."
      ]
    }
  ]
};
