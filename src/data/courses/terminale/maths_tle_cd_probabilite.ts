import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Leçon 02 : Probabilité conditionnelle et variable aléatoire » (format v2 : mini-leçons de 5 à 8 étapes).
// Source : https://lyc.ecole-ci.org/course/view.php?id=2845
export const MATHS_TLE_CD_L02_PROBABILITE: CurriculumChapter = {
  "id": "terminale_c_maths_probabilites_l02_probabilite",
  "subjectId": "maths",
  "gradeLevel": "terminale_c",
  "alsoForGrades": [
    "terminale_d"
  ],
  "order": 2,
  "title": "Leçon 2 : Probabilité conditionnelle et variable aléatoire",
  "summary": "Probabilité conditionnelle, événements indépendants, formule des probabilités totales, variable aléatoire, espérance, variance, schéma de Bernoulli, loi binomiale et fonction de répartition.",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=2845",
  "points": [
    {
      "id": "terminale_c_maths_probabilites_l02_probabilite_p01",
      "order": 1,
      "title": "Probabilité conditionnelle",
      "summary": "La probabilité de A sachant B se calcule en divisant la probabilité de l'intersection par celle de B.",
      "conceptExplanation": "Soit $B$ un évènement d'un univers $\\Omega$ tel que $P(B) \\neq 0$.\nOn appelle probabilité conditionnelle sachant que $B$ est réalisé l'application $P_B$ qui à tout évènement $A$ de $\\Omega$ associe le nombre réel $\\frac{P(A \\cap B)}{P(B)}$.\nCe nombre se note $P_B(A)$ ou $P(A/B)$ et se lit « probabilité de $A$ sachant que $B$ est réalisé » ou « probabilité de $A$ sachant $B$ ».\nAinsi : $P(A/B) = P_B(A) = \\frac{P(A \\cap B)}{P(B)}$.\nConséquence de la définition : soit $A$ et $B$ deux évènements tels que $P(A) \\neq 0$ et $P(B) \\neq 0$. Alors $P(A \\cap B) = P(A) \\times P_A(B)$ et $P(A \\cap B) = P(B) \\times P_B(A)$.",
      "keyRule": "Probabilité conditionnelle : on divise par la probabilité de la condition. Intersection : on multiplie la condition par la conditionnelle.",
      "formulas": [
        {
          "name": "Probabilité conditionnelle",
          "formula": "P_B(A) = P(A/B) = \\frac{P(A \\cap B)}{P(B)} \\quad (P(B) \\neq 0)",
          "note": "On ne divise jamais par une probabilité nulle."
        },
        {
          "name": "Probabilité d'une intersection",
          "formula": "P(A \\cap B) = P(A) \\times P_A(B) = P(B) \\times P_B(A)",
          "note": "On choisit la factorisation la plus utile."
        }
      ],
      "workedExample": {
        "title": "Calculer $P_E(F)$ et $P_F(E)$",
        "statement": "$E$ et $F$ sont deux événements tels que $p(E) = \\frac{1}{2}$, $p(F) = \\frac{3}{4}$ et $p(E \\cap F) = \\frac{2}{5}$. Calcule $p_E(F)$ et $p_F(E)$.",
        "methodSteps": [
          "On applique la définition : $P_E(F) = \\frac{p(E \\cap F)}{p(E)}$.",
          "Donc $P_E(F) = \\frac{2/5}{1/2} = \\frac{4}{5}$.",
          "De même, $P_F(E) = \\frac{p(E \\cap F)}{p(F)} = \\frac{2/5}{3/4} = \\frac{8}{15}$."
        ],
        "conclusion": "$P_E(F) = \\frac{4}{5}$ et $P_F(E) = \\frac{8}{15}$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La définition",
          "stepTheme": "La définition",
          "stepBadge": "La définition",
          "paragraphText": "• Soit $B$ un évènement tel que $P(B) \\neq 0$. La probabilité de $A$ sachant $B$ est $P_B(A) = P(A/B) = \\frac{P(A \\cap B)}{P(B)}$.\n« Sachant $B$ » signifie qu'on se place dans l'univers restreint à $B$ : on ne garde que les cas où $B$ est réalisé.\nLa condition $P(B) \\neq 0$ est indispensable : on ne divise pas par zéro.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p01_q1",
            "type": "fill_words",
            "prompt": "Si $P(A \\cap B) = 0{,}2$ et $P(B) = 0{,}5$, alors $P_B(A)$ vaut ___.",
            "options": ["$0{,}4$","$0{,}1$","$0{,}2$","$0{,}7$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Tu as multiplié. Pour « sachant $B$ », on se place dans $B$ : quelle opération fait-on avec $P(B)$ ?",
              "$0{,}2$, c'est $P(A \\cap B)$. Il faut encore tenir compte de $P(B)$ : on se place dans $B$.",
              "Tu as ajouté les deux nombres. La formule de $P_B(A)$ est une fraction : qu'est-ce qu'on met en bas ?"
            ],
            "explanation": "$P_B(A) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0{,}2}{0{,}5} = 0{,}4$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "methode",
          "stepTitle": "Calculer une probabilité conditionnelle",
          "stepTheme": "Calculer une probabilité conditionnelle",
          "stepBadge": "Calculer une probabilité conditionnelle",
          "paragraphText": "• On divise la probabilité de l'intersection par la probabilité de la condition.\nExemple du cours : $p(E) = \\frac{1}{2}$, $p(F) = \\frac{3}{4}$, $p(E \\cap F) = \\frac{2}{5}$.\n$P_E(F) = \\frac{2/5}{1/2} = \\frac{4}{5}$ et $P_F(E) = \\frac{2/5}{3/4} = \\frac{8}{15}$.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p01_q2",
            "type": "mcq",
            "prompt": "Avec $p(E) = \\frac{2}{3}$, $p(F) = \\frac{1}{2}$ et $p(E \\cap F) = \\frac{1}{4}$, que vaut $P_E(F)$ ?",
            "options": ["$\\frac{1}{4}$","$\\frac{3}{8}$","$\\frac{1}{2}$","$\\frac{1}{6}$"],
            "correctAnswerIndex": 1,
            "wrongHints": [
              "$\\frac{1}{4}$, c'est $p(E \\cap F)$. Il faut encore la diviser par la probabilité de la condition.",
              null,
              "Tu as divisé par $p(F)$. Dans $P_E(F)$, quel événement est la condition ?",
              "Tu as multiplié $p(E \\cap F)$ par $p(E)$. Pour une probabilité conditionnelle, quelle opération faut-il faire ?"
            ],
            "explanation": "$P_E(F) = \\frac{p(E \\cap F)}{p(E)} = \\frac{1/4}{2/3} = \\frac{1}{4} \\times \\frac{3}{2} = \\frac{3}{8}$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "La probabilité d'une intersection",
          "stepTheme": "La probabilité d'une intersection",
          "stepBadge": "La probabilité d'une intersection",
          "paragraphText": "• Conséquence de la définition : $P(A \\cap B) = P(A) \\times P_A(B) = P(B) \\times P_B(A)$.\nCette formule permet de calculer une intersection quand on connaît une probabilité conditionnelle.\nExemple du cours : $p(F) = 0{,}75$ et $p_F(I) = 0{,}45$, donc $p(F \\cap I) = 0{,}45 \\times 0{,}75 = 0{,}3375$.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p01_q3",
            "type": "fill_words",
            "prompt": "Si $p(F) = 0{,}6$ et $p_F(I) = 0{,}35$, alors $p(F \\cap I)$ vaut ___.",
            "options": [
              "$0{,}21$",
              "$0{,}25$",
              "$0{,}95$",
              "$0{,}35$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Tu as fait une soustraction. Pour obtenir une intersection, on suit deux branches de l'arbre : quelle opération fait-on ?",
              "Tu as ajouté les deux nombres. L'intersection ne peut pas être plus probable que $F$ lui-même : quelle opération faut-il ?",
              "$0{,}35$, c'est la probabilité de $I$ sachant $F$. Il faut aussi que $F$ se réalise, avec la probabilité $0{,}6$."
            ],
            "explanation": "$p(F \\cap I) = p(F) \\times p_F(I) = 0{,}6 \\times 0{,}35 = 0{,}21$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Le sondage sur le barrage",
          "stepTheme": "Le sondage sur le barrage",
          "stepBadge": "Le sondage sur le barrage",
          "paragraphText": "• 65 % de la population est contre la construction d'un barrage ; parmi ces opposants, 70 % sont des écologistes. Parmi les non-opposés, 20 % sont des écologistes.\nSoit $C$ l'évènement « contre le barrage » et $E$ l'évènement « écologiste ».\n$P(C \\cap E) = P(C) \\times P_C(E) = 0{,}65 \\times 0{,}70 = 0{,}455$.\n$P(\\bar{C} \\cap E) = P(\\bar{C}) \\times P_{\\bar{C}}(E) = 0{,}35 \\times 0{,}20 = 0{,}07$.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p01_q4",
            "type": "mcq",
            "prompt": "Dans une boutique, 80 % des clients paient par téléphone et, parmi eux, 15 % demandent un reçu. Quelle est la probabilité qu'un client paie par téléphone ET demande un reçu ?",
            "options": [
              "$0{,}15$",
              "$0{,}65$",
              "$0{,}12$",
              "$0{,}95$"
            ],
            "correctAnswerIndex": 2,
            "wrongHints": [
              "$15$ %, c'est seulement parmi ceux qui paient par téléphone. Quelle part de tous les clients cela fait-il ?",
              "Tu as fait une soustraction. On cherche $15$ % de $80$ % : quelle opération faut-il ?",
              null,
              "Tu as ajouté les deux pourcentages. Or « $15$ % » porte sur les $80$ %, pas sur tous les clients."
            ],
            "explanation": "Soit $T$ « paie par téléphone » et $R$ « demande un reçu » : $P(T \\cap R) = P(T) \\times P_T(R) = 0{,}80 \\times 0{,}15 = 0{,}12$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Le restaurant de Mariam",
          "stepTheme": "Le restaurant de Mariam",
          "stepBadge": "Le restaurant de Mariam",
          "paragraphText": "• La probabilité d'une affluence de clients est de $0{,}6$. S'il y a affluence, la probabilité d'un bénéfice est de $0{,}7$ ; sinon, elle est de $0{,}4$.\nSoit $A$ « affluence » et $B$ « bénéfice » : $P(A \\cap B) = P(A) \\times P_A(B) = 0{,}6 \\times 0{,}7 = 0{,}42$.\nC'est la probabilité qu'un jour donné, il y ait affluence de clients et que Mariam réalise un bénéfice.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p01_q5",
            "type": "true_false",
            "prompt": "Un élève prend le bus avec la probabilité $0{,}8$. Quand il prend le bus, il est en retard avec la probabilité $0{,}25$. La probabilité qu'il prenne le bus et soit en retard vaut $0{,}2$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : $0{,}8 \\times 0{,}25 = 0{,}2$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Ne pas inverser la condition",
          "stepTheme": "Ne pas inverser la condition",
          "stepBadge": "Ne pas inverser la condition",
          "paragraphText": "• $P_A(B)$ et $P_B(A)$ sont en général différentes : la condition change tout.\nExemple du cours : $P_E(F) = \\frac{4}{5}$ alors que $P_F(E) = \\frac{8}{15}$.\nPiège classique : « la probabilité qu'il y ait eu affluence sachant qu'il y a eu un bénéfice » n'est pas $0{,}42$ mais $P_B(A) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0{,}42}{0{,}58} = \\frac{21}{29}$.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p01_q6",
            "type": "mcq",
            "prompt": "Un matin, le car d'Awa est en retard. On note $L$ « il pleut » et $R$ « le car est en retard », avec $P(L) = 0{,}3$, $P(R) = 0{,}29$ et $P(L \\cap R) = 0{,}15$. Quelle est la probabilité qu'il ait plu ce matin-là ?",
            "options": [
              "$0{,}15$",
              "$\\frac{15}{29}$",
              "$\\frac{1}{2}$",
              "$\\frac{29}{15}$"
            ],
            "correctAnswerIndex": 1,
            "wrongHints": [
              "$0{,}15$, c'est la probabilité d'avoir la pluie et le retard, avant de savoir quoi que ce soit. Ici, on sait déjà que le car est en retard.",
              null,
              "Tu as divisé par $P(L)$ : c'est la probabilité d'un retard sachant qu'il pleut. Ici, qu'est-ce que l'on sait déjà ?",
              "Une probabilité ne dépasse jamais $1$. Vérifie ce qui va en haut et ce qui va en bas de la fraction."
            ],
            "explanation": "C'est $P_R(L) = \\frac{P(L \\cap R)}{P(R)} = \\frac{0{,}15}{0{,}29} = \\frac{15}{29}$ : on divise par la probabilité de la condition, le retard."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la probabilité conditionnelle",
          "stepTheme": "Retenir : relier la probabilité conditionnelle",
          "stepBadge": "Retenir : relier la probabilité conditionnelle",
          "paragraphText": "Sachant B, on divise par la probabilité de B.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p01_relier",
            "type": "match",
            "prompt": "Probabilité conditionnelle ; sondage : $65\\%$ contre le barrage, dont $70\\%$ d'écologistes : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$P_B(A)$",
                "right": "$\\frac{P(A \\cap B)}{P(B)}$"
              },
              {
                "left": "$P(A \\cap B)$",
                "right": "$P(A) \\times P_A(B)$"
              },
              {
                "left": "Contre le barrage et écologiste",
                "right": "$0{,}65 \\times 0{,}7 = 0{,}455$"
              },
              {
                "left": "$P_A(B)$ et $P_B(A)$",
                "right": "En général différentes"
              }
            ],
            "explanation": "$P_B(A) = \\frac{P(A \\cap B)}{P(B)}$, d'où $P(A \\cap B) = P(A) \\times P_A(B)$. Pour le sondage : $P(C \\cap E) = 0{,}65 \\times 0{,}7 = 0{,}455$. Attention à ne pas inverser la condition : $P_A(B)$ et $P_B(A)$ sont en général différentes."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p01_q1",
          "type": "fill_words",
          "prompt": "Si $P(A \\cap B) = 0{,}2$ et $P(B) = 0{,}5$, alors $P_B(A)$ vaut ___.",
          "options": ["$0{,}4$","$0{,}1$","$0{,}2$","$0{,}7$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Tu as multiplié. Pour « sachant $B$ », on se place dans $B$ : quelle opération fait-on avec $P(B)$ ?",
            "$0{,}2$, c'est $P(A \\cap B)$. Il faut encore tenir compte de $P(B)$ : on se place dans $B$.",
            "Tu as ajouté les deux nombres. La formule de $P_B(A)$ est une fraction : qu'est-ce qu'on met en bas ?"
          ],
          "explanation": "$P_B(A) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0{,}2}{0{,}5} = 0{,}4$."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p01_q2",
          "type": "mcq",
          "prompt": "Avec $p(E) = \\frac{2}{3}$, $p(F) = \\frac{1}{2}$ et $p(E \\cap F) = \\frac{1}{4}$, que vaut $P_E(F)$ ?",
          "options": ["$\\frac{1}{4}$","$\\frac{3}{8}$","$\\frac{1}{2}$","$\\frac{1}{6}$"],
          "correctAnswerIndex": 1,
          "wrongHints": [
            "$\\frac{1}{4}$, c'est $p(E \\cap F)$. Il faut encore la diviser par la probabilité de la condition.",
            null,
            "Tu as divisé par $p(F)$. Dans $P_E(F)$, quel événement est la condition ?",
            "Tu as multiplié $p(E \\cap F)$ par $p(E)$. Pour une probabilité conditionnelle, quelle opération faut-il faire ?"
          ],
          "explanation": "$P_E(F) = \\frac{p(E \\cap F)}{p(E)} = \\frac{1/4}{2/3} = \\frac{1}{4} \\times \\frac{3}{2} = \\frac{3}{8}$."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p01_q3",
          "type": "fill_words",
          "prompt": "Si $p(F) = 0{,}6$ et $p_F(I) = 0{,}35$, alors $p(F \\cap I)$ vaut ___.",
          "options": [
            "$0{,}21$",
            "$0{,}25$",
            "$0{,}95$",
            "$0{,}35$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Tu as fait une soustraction. Pour obtenir une intersection, on suit deux branches de l'arbre : quelle opération fait-on ?",
            "Tu as ajouté les deux nombres. L'intersection ne peut pas être plus probable que $F$ lui-même : quelle opération faut-il ?",
            "$0{,}35$, c'est la probabilité de $I$ sachant $F$. Il faut aussi que $F$ se réalise, avec la probabilité $0{,}6$."
          ],
          "explanation": "$p(F \\cap I) = p(F) \\times p_F(I) = 0{,}6 \\times 0{,}35 = 0{,}21$."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p01_q4",
          "type": "mcq",
          "prompt": "Dans une boutique, 80 % des clients paient par téléphone et, parmi eux, 15 % demandent un reçu. Quelle est la probabilité qu'un client paie par téléphone ET demande un reçu ?",
          "options": [
            "$0{,}15$",
            "$0{,}65$",
            "$0{,}12$",
            "$0{,}95$"
          ],
          "correctAnswerIndex": 2,
          "wrongHints": [
            "$15$ %, c'est seulement parmi ceux qui paient par téléphone. Quelle part de tous les clients cela fait-il ?",
            "Tu as fait une soustraction. On cherche $15$ % de $80$ % : quelle opération faut-il ?",
            null,
            "Tu as ajouté les deux pourcentages. Or « $15$ % » porte sur les $80$ %, pas sur tous les clients."
          ],
          "explanation": "Soit $T$ « paie par téléphone » et $R$ « demande un reçu » : $P(T \\cap R) = P(T) \\times P_T(R) = 0{,}80 \\times 0{,}15 = 0{,}12$."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p01_q5",
          "type": "true_false",
          "prompt": "Un élève prend le bus avec la probabilité $0{,}8$. Quand il prend le bus, il est en retard avec la probabilité $0{,}25$. La probabilité qu'il prenne le bus et soit en retard vaut $0{,}2$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : $0{,}8 \\times 0{,}25 = 0{,}2$."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p01_q6",
          "type": "mcq",
          "prompt": "Un matin, le car d'Awa est en retard. On note $L$ « il pleut » et $R$ « le car est en retard », avec $P(L) = 0{,}3$, $P(R) = 0{,}29$ et $P(L \\cap R) = 0{,}15$. Quelle est la probabilité qu'il ait plu ce matin-là ?",
          "options": [
            "$0{,}15$",
            "$\\frac{15}{29}$",
            "$\\frac{1}{2}$",
            "$\\frac{29}{15}$"
          ],
          "correctAnswerIndex": 1,
          "wrongHints": [
            "$0{,}15$, c'est la probabilité d'avoir la pluie et le retard, avant de savoir quoi que ce soit. Ici, on sait déjà que le car est en retard.",
            null,
            "Tu as divisé par $P(L)$ : c'est la probabilité d'un retard sachant qu'il pleut. Ici, qu'est-ce que l'on sait déjà ?",
            "Une probabilité ne dépasse jamais $1$. Vérifie ce qui va en haut et ce qui va en bas de la fraction."
          ],
          "explanation": "C'est $P_R(L) = \\frac{P(L \\cap R)}{P(R)} = \\frac{0{,}15}{0{,}29} = \\frac{15}{29}$ : on divise par la probabilité de la condition, le retard."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p01_relier",
          "type": "match",
          "prompt": "Probabilité conditionnelle ; sondage : $65\\%$ contre le barrage, dont $70\\%$ d'écologistes : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$P_B(A)$",
              "right": "$\\frac{P(A \\cap B)}{P(B)}$"
            },
            {
              "left": "$P(A \\cap B)$",
              "right": "$P(A) \\times P_A(B)$"
            },
            {
              "left": "Contre le barrage et écologiste",
              "right": "$0{,}65 \\times 0{,}7 = 0{,}455$"
            },
            {
              "left": "$P_A(B)$ et $P_B(A)$",
              "right": "En général différentes"
            }
          ],
          "explanation": "$P_B(A) = \\frac{P(A \\cap B)}{P(B)}$, d'où $P(A \\cap B) = P(A) \\times P_A(B)$. Pour le sondage : $P(C \\cap E) = 0{,}65 \\times 0{,}7 = 0{,}455$. Attention à ne pas inverser la condition : $P_A(B)$ et $P_B(A)$ sont en général différentes."
        }
      ]
    },
    {
      "id": "terminale_c_maths_probabilites_l02_probabilite_p02",
      "order": 2,
      "title": "Événements indépendants",
      "summary": "Deux événements sont indépendants quand la réalisation de l'un n'influence pas l'autre : la probabilité de l'intersection est le produit des probabilités.",
      "conceptExplanation": "Deux évènements $A$ et $B$ d'un même univers sont indépendants lorsque $P(A \\cap B) = P(A) \\times P(B)$.\nConséquence : si $A$ et $B$ sont de probabilités non nulles, $A$ et $B$ sont indépendants si et seulement si $P_B(A) = P(A)$ ou $P_A(B) = P(B)$.\nInterprétation : les évènements $A$ et $B$ sont indépendants lorsque la réalisation de l'un n'influence pas la réalisation de l'autre.\nPropriétés : si $A$ et $B$ sont deux événements indépendants, alors $\\bar{A}$ et $B$ sont indépendants ; $A$ et $\\bar{B}$ sont indépendants ; $\\bar{A}$ et $\\bar{B}$ sont indépendants.\nRemarque : ne pas confondre évènements incompatibles et événements indépendants. Deux événements incompatibles de probabilités non nulles ne peuvent pas être indépendants.",
      "keyRule": "Indépendants : P(A ∩ B) = P(A) × P(B). Incompatibles : P(A ∩ B) = 0. Ce n'est pas la même chose.",
      "formulas": [
        {
          "name": "Indépendance",
          "formula": "A \\text{ et } B \\text{ indépendants } \\iff P(A \\cap B) = P(A) \\times P(B)",
          "note": "Équivaut à P_B(A) = P(A) quand les probabilités sont non nulles."
        }
      ],
      "workedExample": {
        "title": "Deux lancers d'une pièce équilibrée",
        "statement": "On lance une pièce de monnaie parfaitement équilibrée. Soit $A$ l'événement « obtenir Face au premier lancer » et $B$ l'événement « obtenir Face au second lancer ». Justifie que $A$ et $B$ sont deux évènements indépendants.",
        "methodSteps": [
          "L'univers est $\\Omega = \\{(P ; P), (P ; F), (F ; P), (F ; F)\\}$, de cardinal $4$.",
          "$A = \\{(F ; P), (F ; F)\\}$ donc $P(A) = \\frac{2}{4} = \\frac{1}{2}$ ; $B = \\{(P ; F), (F ; F)\\}$ donc $P(B) = \\frac{1}{2}$.",
          "$A \\cap B = \\{(F ; F)\\}$ donc $P(A \\cap B) = \\frac{1}{4}$.",
          "Or $P(A) \\times P(B) = \\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4} = P(A \\cap B)$."
        ],
        "conclusion": "$A$ et $B$ sont indépendants : le premier lancer n'influence pas le second."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La définition de l'indépendance",
          "stepTheme": "La définition de l'indépendance",
          "stepBadge": "La définition de l'indépendance",
          "paragraphText": "• Deux évènements $A$ et $B$ sont indépendants lorsque $P(A \\cap B) = P(A) \\times P(B)$.\nC'est la définition à connaître : on vérifie l'égalité entre la probabilité de l'intersection et le produit des probabilités.\nInterprétation : la réalisation de l'un n'influence pas la réalisation de l'autre.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p02_q1",
            "type": "mcq",
            "prompt": "On a $P(A) = 0{,}3$, $P(B) = 0{,}4$ et $P(A \\cap B) = 0{,}12$. Les événements $A$ et $B$ sont-ils indépendants ?",
            "options": [
              "Oui, car $0{,}3 \\times 0{,}4 = 0{,}12$",
              "Non, car $0{,}12 \\neq 0{,}7$",
              "Non, car $P(A \\cap B) \\neq 0$",
              "On ne peut pas savoir"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "$0{,}7$, c'est la somme $P(A) + P(B)$. Pour tester l'indépendance, utilise-t-on une somme ou un produit ?",
              "$P(A \\cap B) \\neq 0$ montre seulement que $A$ et $B$ peuvent se réaliser ensemble. Compare plutôt $P(A \\cap B)$ avec $P(A) \\times P(B)$.",
              "Les trois nombres suffisent : calcule $P(A) \\times P(B)$, puis compare avec $P(A \\cap B)$."
            ],
            "explanation": "$P(A) \\times P(B) = 0{,}3 \\times 0{,}4 = 0{,}12 = P(A \\cap B)$ : les événements sont indépendants."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Indépendance et probabilité conditionnelle",
          "stepTheme": "Indépendance et probabilité conditionnelle",
          "stepBadge": "Indépendance et probabilité conditionnelle",
          "paragraphText": "• Si $A$ et $B$ sont de probabilités non nulles, ils sont indépendants si et seulement si $P_B(A) = P(A)$ ou $P_A(B) = P(B)$.\nAutrement dit : savoir que $B$ est réalisé ne change pas la probabilité de $A$.\nC'est le test le plus rapide quand on connaît une probabilité conditionnelle.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p02_q2",
            "type": "fill_words",
            "prompt": "Si $P(A) = 0{,}5$ et $P_B(A) = 0{,}5$, les événements $A$ et $B$ sont ___.",
            "options": ["indépendants","incompatibles","contraires"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Si $A$ et $B$ ne pouvaient pas se réaliser ensemble, on aurait $P_B(A) = 0$. Ici, savoir que $B$ est réalisé change-t-il la probabilité de $A$ ?",
              "Si $B$ était le contraire de $A$, on aurait $P_B(A) = 0$. Ici, savoir que $B$ est réalisé change-t-il la probabilité de $A$ ?"
            ],
            "explanation": "$P_B(A) = P(A)$ : savoir que $B$ est réalisé ne change pas la probabilité de $A$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Les contraires restent indépendants",
          "stepTheme": "Les contraires restent indépendants",
          "stepBadge": "Les contraires restent indépendants",
          "paragraphText": "• Si $A$ et $B$ sont indépendants, alors $\\bar{A}$ et $B$ sont indépendants, $A$ et $\\bar{B}$ sont indépendants, et $\\bar{A}$ et $\\bar{B}$ sont indépendants.\nL'indépendance se conserve quand on prend le contraire d'un des deux événements (ou des deux).",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p02_q3",
            "type": "mcq",
            "prompt": "$A$ et $B$ sont indépendants, avec $P(A) = 0{,}3$ et $P(B) = 0{,}5$. Que vaut $P(\\bar{A} \\cap B)$ ?",
            "options": [
              "$0{,}15$",
              "$0{,}35$",
              "$0{,}7$",
              "$0{,}2$"
            ],
            "correctAnswerIndex": 1,
            "wrongHints": [
              "Tu as calculé $P(A \\cap B)$. Ici, c'est $\\bar{A}$ : combien vaut $P(\\bar{A})$ ?",
              null,
              "$0{,}7$, c'est $P(\\bar{A})$. Il faut aussi que $B$ se réalise.",
              "Tu as fait $P(B) - P(A)$. Calcule d'abord $P(\\bar{A})$, puis utilise l'indépendance de $\\bar{A}$ et $B$."
            ],
            "explanation": "$\\bar{A}$ et $B$ sont aussi indépendants : $P(\\bar{A} \\cap B) = P(\\bar{A}) \\times P(B) = 0{,}7 \\times 0{,}5 = 0{,}35$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Incompatibles n'est pas indépendants",
          "stepTheme": "Incompatibles n'est pas indépendants",
          "stepBadge": "Incompatibles n'est pas indépendants",
          "paragraphText": "• Ne pas confondre évènements incompatibles et événements indépendants.\nDeux événements incompatibles vérifient $P(A \\cap B) = 0$ : ils ne peuvent pas se réaliser ensemble.\nDeux événements incompatibles de probabilités non nulles ne peuvent pas être indépendants : l'indépendance demanderait $P(A \\cap B) = P(A) \\times P(B) > 0$.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p02_q4",
            "type": "true_false",
            "prompt": "$A$ et $B$ sont incompatibles, avec $P(A) = 0{,}2$ et $P(B) = 0{,}6$. Alors $A$ et $B$ sont indépendants.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : $P(A \\cap B) = 0$, alors que $P(A) \\times P(B) = 0{,}2 \\times 0{,}6 = 0{,}12$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Les deux lancers d'une pièce",
          "stepTheme": "Les deux lancers d'une pièce",
          "stepBadge": "Les deux lancers d'une pièce",
          "paragraphText": "• On lance une pièce équilibrée deux fois. $A$ : « Face au premier lancer », $B$ : « Face au second lancer ».\n$P(A) = \\frac{1}{2}$, $P(B) = \\frac{1}{2}$ et $P(A \\cap B) = P(\\{(F ; F)\\}) = \\frac{1}{4}$.\nComme $P(A) \\times P(B) = \\frac{1}{4} = P(A \\cap B)$, les deux événements sont indépendants.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p02_q5",
            "type": "fill_words",
            "prompt": "On lance deux fois un dé équilibré à six faces. La probabilité d'obtenir $6$ aux deux lancers est ___.",
            "options": [
              "$\\frac{1}{36}$",
              "$\\frac{1}{6}$",
              "$\\frac{1}{3}$",
              "$\\frac{1}{12}$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "$\\frac{1}{6}$, c'est pour un seul lancer. Les deux lancers sont indépendants : que fait-on avec les deux probabilités ?",
              "Tu as ajouté $\\frac{1}{6}$ et $\\frac{1}{6}$. Pour avoir $6$ au premier lancer ET au second, on n'ajoute pas.",
              "Tu as compté $12$ cas. Un dé donne $6$ résultats au premier lancer, et encore $6$ pour chacun d'eux au second : combien de couples en tout ?"
            ],
            "explanation": "Les lancers sont indépendants : $\\frac{1}{6} \\times \\frac{1}{6} = \\frac{1}{36}$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "Vérifier l'indépendance",
          "stepTheme": "Vérifier l'indépendance",
          "stepBadge": "Vérifier l'indépendance",
          "paragraphText": "• Pour justifier que deux événements sont indépendants, on calcule $P(A)$, $P(B)$ et $P(A \\cap B)$, puis on compare $P(A \\cap B)$ et $P(A) \\times P(B)$.\nS'ils sont égaux, les événements sont indépendants ; sinon, ils ne le sont pas.\nPour le dé cubique du cours, « obtenir 6 » a pour probabilité $\\frac{1}{6}$ et « ne pas obtenir 6 » a pour probabilité $\\frac{5}{6}$ : ce sont les deux issues d'une épreuve de Bernoulli.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p02_q6",
            "type": "mcq",
            "prompt": "On a $P(A) = 0{,}6$, $P(B) = 0{,}5$ et $P(A \\cap B) = 0{,}2$. Les événements $A$ et $B$ sont-ils indépendants ?",
            "options": [
              "Oui",
              "Non, car $0{,}6 \\times 0{,}5 = 0{,}3 \\neq 0{,}2$",
              "Non, car $P(A \\cap B) = 0$",
              "On ne peut pas savoir"
            ],
            "correctAnswerIndex": 1,
            "wrongHints": [
              "Vérifie par le calcul : que vaut $P(A) \\times P(B)$ ? Est-ce égal à $P(A \\cap B)$ ?",
              null,
              "L'énoncé donne $P(A \\cap B) = 0{,}2$, ce n'est pas $0$. Compare ce nombre avec $P(A) \\times P(B)$.",
              "Les trois nombres suffisent : calcule $P(A) \\times P(B)$, puis compare avec $P(A \\cap B)$."
            ],
            "explanation": "L'indépendance demanderait $P(A \\cap B) = P(A) \\times P(B) = 0{,}3$, or $P(A \\cap B) = 0{,}2$ : les événements ne sont pas indépendants."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier l'indépendance",
          "stepTheme": "Retenir : relier l'indépendance",
          "stepBadge": "Retenir : relier l'indépendance",
          "paragraphText": "Indépendants et incompatibles ne veulent pas dire la même chose.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p02_relier",
            "type": "match",
            "prompt": "Événements indépendants : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$A$ et $B$ indépendants",
                "right": "$P(A \\cap B) = P(A) \\times P(B)$"
              },
              {
                "left": "$A$ et $B$ incompatibles",
                "right": "$P(A \\cap B) = 0$"
              },
              {
                "left": "$A$, $B$ indépendants, $P(B) \\neq 0$",
                "right": "$P_B(A) = P(A)$"
              },
              {
                "left": "Face aux deux lancers d'une pièce",
                "right": "$\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}$"
              }
            ],
            "explanation": "Indépendants : $P(A \\cap B) = P(A) \\times P(B)$, ce qui équivaut à $P_B(A) = P(A)$ quand $P(B) \\neq 0$. Incompatibles : $P(A \\cap B) = 0$, ce qui est autre chose. Deux lancers d'une pièce sont indépendants : $\\frac{1}{4}$ pour deux fois Face."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p02_q1",
          "type": "mcq",
          "prompt": "On a $P(A) = 0{,}3$, $P(B) = 0{,}4$ et $P(A \\cap B) = 0{,}12$. Les événements $A$ et $B$ sont-ils indépendants ?",
          "options": [
            "Oui, car $0{,}3 \\times 0{,}4 = 0{,}12$",
            "Non, car $0{,}12 \\neq 0{,}7$",
            "Non, car $P(A \\cap B) \\neq 0$",
            "On ne peut pas savoir"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "$0{,}7$, c'est la somme $P(A) + P(B)$. Pour tester l'indépendance, utilise-t-on une somme ou un produit ?",
            "$P(A \\cap B) \\neq 0$ montre seulement que $A$ et $B$ peuvent se réaliser ensemble. Compare plutôt $P(A \\cap B)$ avec $P(A) \\times P(B)$.",
            "Les trois nombres suffisent : calcule $P(A) \\times P(B)$, puis compare avec $P(A \\cap B)$."
          ],
          "explanation": "$P(A) \\times P(B) = 0{,}3 \\times 0{,}4 = 0{,}12 = P(A \\cap B)$ : les événements sont indépendants."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p02_q2",
          "type": "fill_words",
          "prompt": "Si $P(A) = 0{,}5$ et $P_B(A) = 0{,}5$, les événements $A$ et $B$ sont ___.",
          "options": ["indépendants","incompatibles","contraires"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Si $A$ et $B$ ne pouvaient pas se réaliser ensemble, on aurait $P_B(A) = 0$. Ici, savoir que $B$ est réalisé change-t-il la probabilité de $A$ ?",
            "Si $B$ était le contraire de $A$, on aurait $P_B(A) = 0$. Ici, savoir que $B$ est réalisé change-t-il la probabilité de $A$ ?"
          ],
          "explanation": "$P_B(A) = P(A)$ : savoir que $B$ est réalisé ne change pas la probabilité de $A$."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p02_q3",
          "type": "mcq",
          "prompt": "$A$ et $B$ sont indépendants, avec $P(A) = 0{,}3$ et $P(B) = 0{,}5$. Que vaut $P(\\bar{A} \\cap B)$ ?",
          "options": [
            "$0{,}15$",
            "$0{,}35$",
            "$0{,}7$",
            "$0{,}2$"
          ],
          "correctAnswerIndex": 1,
          "wrongHints": [
            "Tu as calculé $P(A \\cap B)$. Ici, c'est $\\bar{A}$ : combien vaut $P(\\bar{A})$ ?",
            null,
            "$0{,}7$, c'est $P(\\bar{A})$. Il faut aussi que $B$ se réalise.",
            "Tu as fait $P(B) - P(A)$. Calcule d'abord $P(\\bar{A})$, puis utilise l'indépendance de $\\bar{A}$ et $B$."
          ],
          "explanation": "$\\bar{A}$ et $B$ sont aussi indépendants : $P(\\bar{A} \\cap B) = P(\\bar{A}) \\times P(B) = 0{,}7 \\times 0{,}5 = 0{,}35$."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p02_q4",
          "type": "true_false",
          "prompt": "$A$ et $B$ sont incompatibles, avec $P(A) = 0{,}2$ et $P(B) = 0{,}6$. Alors $A$ et $B$ sont indépendants.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Faux : $P(A \\cap B) = 0$, alors que $P(A) \\times P(B) = 0{,}2 \\times 0{,}6 = 0{,}12$."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p02_q5",
          "type": "fill_words",
          "prompt": "On lance deux fois un dé équilibré à six faces. La probabilité d'obtenir $6$ aux deux lancers est ___.",
          "options": [
            "$\\frac{1}{36}$",
            "$\\frac{1}{6}$",
            "$\\frac{1}{3}$",
            "$\\frac{1}{12}$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "$\\frac{1}{6}$, c'est pour un seul lancer. Les deux lancers sont indépendants : que fait-on avec les deux probabilités ?",
            "Tu as ajouté $\\frac{1}{6}$ et $\\frac{1}{6}$. Pour avoir $6$ au premier lancer ET au second, on n'ajoute pas.",
            "Tu as compté $12$ cas. Un dé donne $6$ résultats au premier lancer, et encore $6$ pour chacun d'eux au second : combien de couples en tout ?"
          ],
          "explanation": "Les lancers sont indépendants : $\\frac{1}{6} \\times \\frac{1}{6} = \\frac{1}{36}$."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p02_q6",
          "type": "mcq",
          "prompt": "On a $P(A) = 0{,}6$, $P(B) = 0{,}5$ et $P(A \\cap B) = 0{,}2$. Les événements $A$ et $B$ sont-ils indépendants ?",
          "options": [
            "Oui",
            "Non, car $0{,}6 \\times 0{,}5 = 0{,}3 \\neq 0{,}2$",
            "Non, car $P(A \\cap B) = 0$",
            "On ne peut pas savoir"
          ],
          "correctAnswerIndex": 1,
          "wrongHints": [
            "Vérifie par le calcul : que vaut $P(A) \\times P(B)$ ? Est-ce égal à $P(A \\cap B)$ ?",
            null,
            "L'énoncé donne $P(A \\cap B) = 0{,}2$, ce n'est pas $0$. Compare ce nombre avec $P(A) \\times P(B)$.",
            "Les trois nombres suffisent : calcule $P(A) \\times P(B)$, puis compare avec $P(A \\cap B)$."
          ],
          "explanation": "L'indépendance demanderait $P(A \\cap B) = P(A) \\times P(B) = 0{,}3$, or $P(A \\cap B) = 0{,}2$ : les événements ne sont pas indépendants."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p02_relier",
          "type": "match",
          "prompt": "Événements indépendants : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$A$ et $B$ indépendants",
              "right": "$P(A \\cap B) = P(A) \\times P(B)$"
            },
            {
              "left": "$A$ et $B$ incompatibles",
              "right": "$P(A \\cap B) = 0$"
            },
            {
              "left": "$A$, $B$ indépendants, $P(B) \\neq 0$",
              "right": "$P_B(A) = P(A)$"
            },
            {
              "left": "Face aux deux lancers d'une pièce",
              "right": "$\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}$"
            }
          ],
          "explanation": "Indépendants : $P(A \\cap B) = P(A) \\times P(B)$, ce qui équivaut à $P_B(A) = P(A)$ quand $P(B) \\neq 0$. Incompatibles : $P(A \\cap B) = 0$, ce qui est autre chose. Deux lancers d'une pièce sont indépendants : $\\frac{1}{4}$ pour deux fois Face."
        }
      ]
    },
    {
      "id": "terminale_c_maths_probabilites_l02_probabilite_p03",
      "order": 3,
      "title": "Partition et formule des probabilités totales",
      "summary": "Quand les cas se partagent en une partition, la probabilité totale est la somme des probabilités de chaque branche.",
      "conceptExplanation": "Soit $\\Omega$ un ensemble non vide et $B_1, B_2, \\dots, B_n$ des parties de $\\Omega$ avec $n \\geq 2$.\n$B_1, B_2, \\dots, B_n$ forment une partition de $\\Omega$ signifie que les $B_i$ sont deux à deux disjoints et que $B_1 \\cup B_2 \\cup \\dots \\cup B_n = \\Omega$.\nFormule des probabilités totales : si $B_1, \\dots, B_n$ forment une partition de $\\Omega$ et que chaque $P(B_i)$ est non nulle, alors pour tout évènement $A$ : $P(A) = P(A \\cap B_1) + \\dots + P(A \\cap B_n)$, et pour chaque $i$, $P(A \\cap B_i) = P_{B_i}(A) \\times P(B_i)$.\nUn arbre de probabilités (ou arbre pondéré) est un schéma qui résume une expérience aléatoire connaissant des probabilités conditionnelles : chaque branche porte une probabilité, et la probabilité d'un chemin est le produit des probabilités de ses branches.",
      "keyRule": "Pour calculer P(A), on somme sur tous les cas de la partition : P(A) = somme des P(A ∩ Bi).",
      "formulas": [
        {
          "name": "Formule des probabilités totales",
          "formula": "P(A) = \\sum_{i=1}^{n} P(A \\cap B_i) = \\sum_{i=1}^{n} P_{B_i}(A) \\times P(B_i)",
          "note": "Les Bi forment une partition de l'univers, de probabilités non nulles."
        }
      ],
      "workedExample": {
        "title": "La proportion d'élèves de terminale D",
        "statement": "Une enquête révèle que 25 % des élèves aiment jouer au damier sachant qu'ils sont en terminale C, et un tiers des élèves aiment jouer au damier sachant qu'ils sont en terminale D. 3 élèves sur 10 aiment jouer au damier. Quelle est la proportion d'élèves de terminale D ?",
        "methodSteps": [
          "On note $E$ « l'élève est en terminale D », $R$ « l'élève aime jouer au damier », et $x = P(E)$.",
          "On a $P_E(R) = \\frac{1}{3}$, $P_{\\bar{E}}(R) = \\frac{25}{100}$ et $P(R) = \\frac{3}{10}$.",
          "Par la formule des probabilités totales : $\\frac{3}{10} = \\frac{1}{3}x + \\frac{25}{100}(1-x)$.",
          "On résout : $\\frac{3}{10} = \\frac{x}{12} + \\frac{1}{4}$, donc $\\frac{x}{12} = \\frac{1}{20}$ et $x = \\frac{3}{5}$."
        ],
        "conclusion": "La proportion d'élèves de terminale D est de $\\frac{3}{5}$, soit $60$ %."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Une partition de l'univers",
          "stepTheme": "Une partition de l'univers",
          "stepBadge": "Une partition de l'univers",
          "paragraphText": "• Des parties $B_1, \\dots, B_n$ forment une partition de $\\Omega$ si elles sont deux à deux disjointes et si leur réunion est $\\Omega$ tout entier.\nExemple du cours : $A = \\{1 ; 2 ; 3 ; 4 ; 5 ; 6 ; 7 ; 8\\}$ et $B = \\{1 ; 2\\}$, $C = \\{3 ; 4 ; 5\\}$, $D = \\{6 ; 7\\}$, $E = \\{8\\}$ forment une partition de $A$.\nUne partition, c'est un découpage sans chevauchement et sans oubli.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p03_q1",
            "type": "true_false",
            "prompt": "On prend $\\Omega = \\{1 ; 2 ; 3 ; 4 ; 5 ; 6\\}$. Les parties $\\{1 ; 2 ; 3\\}$, $\\{4\\}$ et $\\{5 ; 6\\}$ forment une partition de $\\Omega$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : elles sont deux à deux disjointes et leur réunion est $\\Omega$ : chaque nombre de $1$ à $6$ est dans une seule partie."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "La formule des probabilités totales",
          "stepTheme": "La formule des probabilités totales",
          "stepBadge": "La formule des probabilités totales",
          "paragraphText": "• Si $B_1, \\dots, B_n$ forment une partition de $\\Omega$ (probabilités non nulles), alors pour tout évènement $A$ : $P(A) = P(A \\cap B_1) + \\dots + P(A \\cap B_n)$.\nEt chaque terme se calcule par $P(A \\cap B_i) = P_{B_i}(A) \\times P(B_i)$.\nOn somme sur tous les cas possibles : c'est la loi des « cas disjoints ».",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p03_q2",
            "type": "mcq",
            "prompt": "$B_1$ et $B_2$ forment une partition de $\\Omega$. On sait que $P(A) = 0{,}4$ et $P(A \\cap B_1) = 0{,}25$. Que vaut $P(A \\cap B_2)$ ?",
            "options": [
              "$0{,}65$",
              "$0{,}15$",
              "$0{,}1$",
              "$0{,}75$"
            ],
            "correctAnswerIndex": 1,
            "wrongHints": [
              "Tu as ajouté les deux nombres. Or $P(A)$ est déjà le total des deux morceaux de $A$.",
              null,
              "Tu as multiplié. Avec une partition, $P(A)$ est la somme de $P(A \\cap B_1)$ et de $P(A \\cap B_2)$ : que manque-t-il ?",
              "Tu as calculé $1 - 0{,}25$. Les deux morceaux de $A$ ne font pas $1$ ensemble : quel est leur total ?"
            ],
            "explanation": "La formule des probabilités totales donne $P(A) = P(A \\cap B_1) + P(A \\cap B_2)$, donc $P(A \\cap B_2) = 0{,}4 - 0{,}25 = 0{,}15$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "methode",
          "stepTitle": "L'arbre pondéré",
          "stepTheme": "L'arbre pondéré",
          "stepBadge": "L'arbre pondéré",
          "paragraphText": "• Un arbre de probabilités résume une expérience : chaque branche porte une probabilité conditionnelle, et la probabilité d'un chemin est le produit des probabilités de ses branches.\nExemple du cours : la marque A représente 64 % des ordinateurs vendus, la marque N 36 % ; 30 % des ordinateurs de la marque A sont soldés et 60 % de la marque N sont soldés.\nLa probabilité d'obtenir un ordinateur soldé est $P(S) = 0{,}64 \\times 0{,}30 + 0{,}36 \\times 0{,}60 = 0{,}192 + 0{,}216 = 0{,}408$.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p03_q3",
            "type": "fill_words",
            "prompt": "Dans une boutique, $70\\%$ des téléphones sont neufs ($10\\%$ d'entre eux sont soldés) et $30\\%$ sont d'occasion ($40\\%$ d'entre eux sont soldés). La probabilité qu'un téléphone pris au hasard soit soldé est ___.",
            "options": [
              "$0{,}19$",
              "$0{,}07$",
              "$0{,}12$",
              "$0{,}5$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Tu as compté les téléphones neufs et soldés. D'autres téléphones sont soldés : lesquels ?",
              "Tu as compté les téléphones d'occasion et soldés. D'autres téléphones sont soldés : lesquels ?",
              "Tu as ajouté $10\\%$ et $40\\%$. Mais ces pourcentages portent sur deux groupes différents : multiplie d'abord chacun par la part de son groupe."
            ],
            "explanation": "Probabilités totales : $0{,}7 \\times 0{,}1 + 0{,}3 \\times 0{,}4 = 0{,}07 + 0{,}12 = 0{,}19$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Le sondage sur le barrage (suite)",
          "stepTheme": "Le sondage sur le barrage (suite)",
          "stepBadge": "Le sondage sur le barrage (suite)",
          "paragraphText": "• On a $P(C \\cap E) = 0{,}455$ (contre le barrage et écologiste) et $P(\\bar{C} \\cap E) = 0{,}07$ (non opposé et écologiste).\nPar la formule des probabilités totales, $P(E) = P(C \\cap E) + P(\\bar{C} \\cap E) = 0{,}455 + 0{,}07 = 0{,}525$.\nLa probabilité qu'une personne interrogée soit écologiste est donc de $0{,}525$.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p03_q4",
            "type": "mcq",
            "prompt": "Dans un lycée, on choisit un élève au hasard. On note $F$ « c'est une fille » et $S$ « il fait du sport en club ». On sait que $P(F \\cap S) = 0{,}28$ et $P(\\bar{F} \\cap S) = 0{,}36$. Que vaut $P(S)$ ?",
            "options": [
              "$0{,}08$",
              "$0{,}28$",
              "$0{,}64$",
              "$0{,}36$"
            ],
            "correctAnswerIndex": 2,
            "wrongHints": [
              "Tu as fait une soustraction. Les sportifs sont soit des filles, soit des garçons : comment obtenir leur total ?",
              "$0{,}28$, ce sont seulement les filles qui font du sport en club. Qui d'autre en fait ?",
              null,
              "$0{,}36$, ce sont seulement les garçons qui font du sport en club. Qui d'autre en fait ?"
            ],
            "explanation": "$F$ et $\\bar{F}$ forment une partition : $P(S) = P(F \\cap S) + P(\\bar{F} \\cap S) = 0{,}28 + 0{,}36 = 0{,}64$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Le bénéfice de Mariam",
          "stepTheme": "Le bénéfice de Mariam",
          "stepBadge": "Le bénéfice de Mariam",
          "paragraphText": "• Affluence avec probabilité $0{,}6$ ; bénéfice avec probabilité $0{,}7$ s'il y a affluence, $0{,}4$ sinon.\n$P(B) = P(A \\cap B) + P(\\bar{A} \\cap B) = 0{,}6 \\times 0{,}7 + 0{,}4 \\times 0{,}4 = 0{,}42 + 0{,}16 = 0{,}58$.\nLa probabilité que Mariam réalise un bénéfice un jour donné est de $0{,}58$.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p03_q5",
            "type": "fill_words",
            "prompt": "Il pleut avec la probabilité $0{,}3$. Le car est en retard avec la probabilité $0{,}5$ s'il pleut, et $0{,}2$ sinon. La probabilité que le car soit en retard est ___.",
            "options": [
              "$0{,}29$",
              "$0{,}15$",
              "$0{,}14$",
              "$0{,}7$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Tu as compté les retards des jours de pluie. Le car peut aussi être en retard quand il ne pleut pas.",
              "Tu as compté les retards des jours sans pluie. Il manque ceux des jours de pluie.",
              "$0{,}7$, c'est la probabilité qu'il ne pleuve pas. Suis les deux branches de l'arbre qui mènent à un retard."
            ],
            "explanation": "$0{,}3 \\times 0{,}5 + 0{,}7 \\times 0{,}2 = 0{,}15 + 0{,}14 = 0{,}29$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "La situation complexe : retrouver la proportion",
          "stepTheme": "La situation complexe : retrouver la proportion",
          "stepBadge": "La situation complexe : retrouver la proportion",
          "paragraphText": "• 25 % des élèves de terminale C aiment le damier, un tiers de ceux de terminale D aussi, et 3 élèves sur 10 aiment le damier.\nEn posant $x = P(E)$ (l'élève est en terminale D), la formule des probabilités totales donne $\\frac{3}{10} = \\frac{1}{3}x + \\frac{25}{100}(1-x)$.\nOn trouve $x = \\frac{3}{5}$ : la proportion d'élèves de terminale D est de $60$ %.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p03_q6",
            "type": "mcq",
            "prompt": "Une enquête révèle que 40 % des élèves de terminale C aiment jouer au damier, ainsi qu'un quart des élèves de terminale D. Au total, 34 élèves sur 100 aiment jouer au damier. Quelle est la proportion d'élèves de terminale D ?",
            "options": ["$\\frac{1}{4}$","$\\frac{2}{5}$","$\\frac{3}{5}$","$\\frac{17}{50}$"],
            "correctAnswerIndex": 1,
            "wrongHints": [
              "$\\frac{1}{4}$, c'est la part des élèves de terminale D qui aiment le damier. On cherche la part de la terminale D parmi tous les élèves : appelle-la $x$.",
              null,
              "Ton calcul a l'air bon, mais as-tu pris la bonne classe ? Relis ce que représente ton $x$.",
              "$\\frac{17}{50}$, c'est $0{,}34$ : la part de tous les élèves qui aiment le damier. Écris $0{,}34 = \\frac{1}{4}x + 0{,}4(1 - x)$, puis cherche $x$."
            ],
            "explanation": "Avec $x$ la proportion d'élèves de terminale D : $0{,}34 = \\frac{1}{4}x + 0{,}4(1 - x) = 0{,}4 - 0{,}15x$, d'où $x = \\frac{0{,}06}{0{,}15} = \\frac{2}{5}$, soit $40$ %."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les probabilités totales",
          "stepTheme": "Retenir : relier les probabilités totales",
          "stepBadge": "Retenir : relier les probabilités totales",
          "paragraphText": "Pour calculer P(A), on additionne sur tous les cas d'une partition.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p03_relier",
            "type": "match",
            "prompt": "Partition et probabilités totales ; sondage et restaurant (affluence $0{,}6$, bénéfice $0{,}7$ ou $0{,}4$) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Partition de $\\Omega$",
                "right": "Parties disjointes de réunion $\\Omega$"
              },
              {
                "left": "$P(A)$ par les probabilités totales",
                "right": "$\\sum P_{B_i}(A) \\times P(B_i)$"
              },
              {
                "left": "Écologistes : $0{,}455 + 0{,}07$",
                "right": "$P(E) = 0{,}525$"
              },
              {
                "left": "Bénéfice : $0{,}6 \\times 0{,}7 + 0{,}4 \\times 0{,}4$",
                "right": "$P(B) = 0{,}58$"
              }
            ],
            "explanation": "Une partition découpe $\\Omega$ en parties disjointes qui le recouvrent. On somme alors les branches de l'arbre : $P(E) = 0{,}455 + 0{,}07 = 0{,}525$, et $P(B) = 0{,}42 + 0{,}16 = 0{,}58$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p03_q1",
          "type": "true_false",
          "prompt": "On prend $\\Omega = \\{1 ; 2 ; 3 ; 4 ; 5 ; 6\\}$. Les parties $\\{1 ; 2 ; 3\\}$, $\\{4\\}$ et $\\{5 ; 6\\}$ forment une partition de $\\Omega$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : elles sont deux à deux disjointes et leur réunion est $\\Omega$ : chaque nombre de $1$ à $6$ est dans une seule partie."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p03_q2",
          "type": "mcq",
          "prompt": "$B_1$ et $B_2$ forment une partition de $\\Omega$. On sait que $P(A) = 0{,}4$ et $P(A \\cap B_1) = 0{,}25$. Que vaut $P(A \\cap B_2)$ ?",
          "options": [
            "$0{,}65$",
            "$0{,}15$",
            "$0{,}1$",
            "$0{,}75$"
          ],
          "correctAnswerIndex": 1,
          "wrongHints": [
            "Tu as ajouté les deux nombres. Or $P(A)$ est déjà le total des deux morceaux de $A$.",
            null,
            "Tu as multiplié. Avec une partition, $P(A)$ est la somme de $P(A \\cap B_1)$ et de $P(A \\cap B_2)$ : que manque-t-il ?",
            "Tu as calculé $1 - 0{,}25$. Les deux morceaux de $A$ ne font pas $1$ ensemble : quel est leur total ?"
          ],
          "explanation": "La formule des probabilités totales donne $P(A) = P(A \\cap B_1) + P(A \\cap B_2)$, donc $P(A \\cap B_2) = 0{,}4 - 0{,}25 = 0{,}15$."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p03_q3",
          "type": "fill_words",
          "prompt": "Dans une boutique, $70\\%$ des téléphones sont neufs ($10\\%$ d'entre eux sont soldés) et $30\\%$ sont d'occasion ($40\\%$ d'entre eux sont soldés). La probabilité qu'un téléphone pris au hasard soit soldé est ___.",
          "options": [
            "$0{,}19$",
            "$0{,}07$",
            "$0{,}12$",
            "$0{,}5$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Tu as compté les téléphones neufs et soldés. D'autres téléphones sont soldés : lesquels ?",
            "Tu as compté les téléphones d'occasion et soldés. D'autres téléphones sont soldés : lesquels ?",
            "Tu as ajouté $10\\%$ et $40\\%$. Mais ces pourcentages portent sur deux groupes différents : multiplie d'abord chacun par la part de son groupe."
          ],
          "explanation": "Probabilités totales : $0{,}7 \\times 0{,}1 + 0{,}3 \\times 0{,}4 = 0{,}07 + 0{,}12 = 0{,}19$."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p03_q4",
          "type": "mcq",
          "prompt": "Dans un lycée, on choisit un élève au hasard. On note $F$ « c'est une fille » et $S$ « il fait du sport en club ». On sait que $P(F \\cap S) = 0{,}28$ et $P(\\bar{F} \\cap S) = 0{,}36$. Que vaut $P(S)$ ?",
          "options": [
            "$0{,}08$",
            "$0{,}28$",
            "$0{,}64$",
            "$0{,}36$"
          ],
          "correctAnswerIndex": 2,
          "wrongHints": [
            "Tu as fait une soustraction. Les sportifs sont soit des filles, soit des garçons : comment obtenir leur total ?",
            "$0{,}28$, ce sont seulement les filles qui font du sport en club. Qui d'autre en fait ?",
            null,
            "$0{,}36$, ce sont seulement les garçons qui font du sport en club. Qui d'autre en fait ?"
          ],
          "explanation": "$F$ et $\\bar{F}$ forment une partition : $P(S) = P(F \\cap S) + P(\\bar{F} \\cap S) = 0{,}28 + 0{,}36 = 0{,}64$."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p03_q5",
          "type": "fill_words",
          "prompt": "Il pleut avec la probabilité $0{,}3$. Le car est en retard avec la probabilité $0{,}5$ s'il pleut, et $0{,}2$ sinon. La probabilité que le car soit en retard est ___.",
          "options": [
            "$0{,}29$",
            "$0{,}15$",
            "$0{,}14$",
            "$0{,}7$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Tu as compté les retards des jours de pluie. Le car peut aussi être en retard quand il ne pleut pas.",
            "Tu as compté les retards des jours sans pluie. Il manque ceux des jours de pluie.",
            "$0{,}7$, c'est la probabilité qu'il ne pleuve pas. Suis les deux branches de l'arbre qui mènent à un retard."
          ],
          "explanation": "$0{,}3 \\times 0{,}5 + 0{,}7 \\times 0{,}2 = 0{,}15 + 0{,}14 = 0{,}29$."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p03_q6",
          "type": "mcq",
          "prompt": "Une enquête révèle que 40 % des élèves de terminale C aiment jouer au damier, ainsi qu'un quart des élèves de terminale D. Au total, 34 élèves sur 100 aiment jouer au damier. Quelle est la proportion d'élèves de terminale D ?",
          "options": ["$\\frac{1}{4}$","$\\frac{2}{5}$","$\\frac{3}{5}$","$\\frac{17}{50}$"],
          "correctAnswerIndex": 1,
          "wrongHints": [
            "$\\frac{1}{4}$, c'est la part des élèves de terminale D qui aiment le damier. On cherche la part de la terminale D parmi tous les élèves : appelle-la $x$.",
            null,
            "Ton calcul a l'air bon, mais as-tu pris la bonne classe ? Relis ce que représente ton $x$.",
            "$\\frac{17}{50}$, c'est $0{,}34$ : la part de tous les élèves qui aiment le damier. Écris $0{,}34 = \\frac{1}{4}x + 0{,}4(1 - x)$, puis cherche $x$."
          ],
          "explanation": "Avec $x$ la proportion d'élèves de terminale D : $0{,}34 = \\frac{1}{4}x + 0{,}4(1 - x) = 0{,}4 - 0{,}15x$, d'où $x = \\frac{0{,}06}{0{,}15} = \\frac{2}{5}$, soit $40$ %."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p03_relier",
          "type": "match",
          "prompt": "Partition et probabilités totales ; sondage et restaurant (affluence $0{,}6$, bénéfice $0{,}7$ ou $0{,}4$) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Partition de $\\Omega$",
              "right": "Parties disjointes de réunion $\\Omega$"
            },
            {
              "left": "$P(A)$ par les probabilités totales",
              "right": "$\\sum P_{B_i}(A) \\times P(B_i)$"
            },
            {
              "left": "Écologistes : $0{,}455 + 0{,}07$",
              "right": "$P(E) = 0{,}525$"
            },
            {
              "left": "Bénéfice : $0{,}6 \\times 0{,}7 + 0{,}4 \\times 0{,}4$",
              "right": "$P(B) = 0{,}58$"
            }
          ],
          "explanation": "Une partition découpe $\\Omega$ en parties disjointes qui le recouvrent. On somme alors les branches de l'arbre : $P(E) = 0{,}455 + 0{,}07 = 0{,}525$, et $P(B) = 0{,}42 + 0{,}16 = 0{,}58$."
        }
      ]
    },
    {
      "id": "terminale_c_maths_probabilites_l02_probabilite_p04",
      "order": 4,
      "title": "Variable aléatoire et loi de probabilité",
      "summary": "Une variable aléatoire associe un nombre à chaque issue ; sa loi donne la probabilité de chaque valeur, et la somme vaut 1.",
      "conceptExplanation": "On considère une expérience aléatoire d'univers $\\Omega$ fini.\n• On appelle variable aléatoire toute application $X$ de $\\Omega$ dans $\\mathbb{R}$.\n• Soit $X$ une variable aléatoire qui, à chaque éventualité $e_i$ de $\\Omega$, associe un nombre réel $x_i$. L'ensemble $\\{x_1 ; x_2 ; \\dots ; x_n\\}$ se note $X(\\Omega)$ et s'appelle l'ensemble des valeurs prises par $X$.\n• La loi de probabilité de $X$ est l'application qui, à toute valeur $x_i$ prise par $X$, associe $P(X = x_i)$.\nOn représente une loi de probabilité par un tableau : en première ligne les valeurs $x_i$ rangées dans l'ordre croissant, en seconde ligne les probabilités $p_i = P(X = x_i)$.\nRemarque : $p_1 + p_2 + \\dots + p_n = 1$ : la somme des probabilités d'une loi vaut toujours $1$.",
      "keyRule": "Une loi de probabilité est un tableau : valeurs en ordre croissant, probabilités en dessous, somme égale à 1.",
      "formulas": [
        {
          "name": "Loi de probabilité",
          "formula": "X(\\Omega) = \\{x_1 {;} \\dots {;} x_n\\},\\ P(X = x_i) = p_i,\\ p_1 + \\dots + p_n = 1",
          "note": "Les valeurs xi sont rangées dans l'ordre croissant."
        }
      ],
      "workedExample": {
        "title": "Tirer 3 boules d'une urne (2 blanches, 4 rouges)",
        "statement": "Une urne contient six boules indiscernables au toucher dont deux sont blanches et quatre sont rouges. On tire simultanément trois boules et on note $X$ le nombre de boules blanches tirées. Détermine les valeurs prises par $X$ et établis sa loi de probabilité.",
        "methodSteps": [
          "On peut tirer 0, 1 ou 2 boules blanches : $X(\\Omega) = \\{0 ; 1 ; 2\\}$.",
          "L'univers a $C_6^3 = 20$ tirages possibles.",
          "$P(X = 0) = \\frac{C_4^3}{20} = \\frac{4}{20} = \\frac{1}{5}$ (trois boules rouges).",
          "$P(X = 1) = \\frac{C_2^1 \\times C_4^2}{20} = \\frac{12}{20} = \\frac{3}{5}$ et $P(X = 2) = \\frac{C_2^2 \\times C_4^1}{20} = \\frac{4}{20} = \\frac{1}{5}$.",
          "Vérification : $\\frac{1}{5} + \\frac{3}{5} + \\frac{1}{5} = 1$."
        ],
        "conclusion": "La loi de $X$ est : $P(X = 0) = \\frac{1}{5}$, $P(X = 1) = \\frac{3}{5}$, $P(X = 2) = \\frac{1}{5}$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Qu'est-ce qu'une variable aléatoire ?",
          "stepTheme": "Qu'est-ce qu'une variable aléatoire ?",
          "stepBadge": "Qu'est-ce qu'une variable aléatoire ?",
          "paragraphText": "• Une variable aléatoire est une application $X$ de l'univers $\\Omega$ dans $\\mathbb{R}$ : à chaque issue, elle associe un nombre réel.\nL'ensemble des valeurs prises par $X$ se note $X(\\Omega)$.\nExemple : on tire 3 boules d'une urne (2 blanches, 4 rouges) et $X$ compte les boules blanches : $X(\\Omega) = \\{0 ; 1 ; 2\\}$.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p04_q1",
            "type": "fill_words",
            "prompt": "On tire $4$ boules d'une urne de $3$ blanches et $5$ rouges ; $X$ compte les rouges. Alors $X(\\Omega)$ = ___.",
            "options": ["$\\{1 ; 2 ; 3 ; 4\\}$","$\\{0 ; 1 ; 2 ; 3 ; 4\\}$","$\\{0 ; 1 ; 2 ; 3\\}$","$\\{1 ; 2 ; 3 ; 4 ; 5\\}$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "$X = 0$ voudrait dire que les $4$ boules tirées sont blanches. Combien y a-t-il de blanches dans l'urne ?",
              "Ce sont les valeurs possibles du nombre de blanches. Ici, $X$ compte les rouges.",
              "Peut-on avoir $5$ rouges en tirant $4$ boules ?"
            ],
            "explanation": "Il n'y a que $3$ blanches : parmi les $4$ boules tirées, il y a au moins $1$ rouge, et au plus $4$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "La loi de probabilité",
          "stepTheme": "La loi de probabilité",
          "stepBadge": "La loi de probabilité",
          "paragraphText": "• La loi de probabilité de $X$ associe à chaque valeur $x_i$ la probabilité $P(X = x_i)$.\nOn la présente en tableau : valeurs $x_i$ en ordre croissant en première ligne, probabilités $p_i$ en seconde ligne.\nLa somme des probabilités vaut toujours $1$ : c'est un contrôle indispensable.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p04_q2",
            "type": "mcq",
            "prompt": "$X$ prend les valeurs $0$, $1$ et $2$ avec les probabilités $0{,}2$ ; $0{,}5$ et $p$. Que vaut $p$ ?",
            "options": [
              "$0{,}7$",
              "$1$",
              "$0{,}3$",
              "$0{,}1$"
            ],
            "correctAnswerIndex": 2,
            "wrongHints": [
              "$0{,}7$, c'est la somme des deux premières probabilités. Quel total faut-il atteindre avec $p$ ?",
              "$1$, c'est le total des trois probabilités. Les deux premières en prennent déjà une partie.",
              null,
              "Tu as multiplié $0{,}2$ et $0{,}5$. Pense plutôt à la somme de toutes les probabilités de la loi."
            ],
            "explanation": "La somme des probabilités vaut $1$ : $0{,}2 + 0{,}5 + p = 1$, donc $p = 0{,}3$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "methode",
          "stepTitle": "Compter avec les combinaisons",
          "stepTheme": "Compter avec les combinaisons",
          "stepBadge": "Compter avec les combinaisons",
          "paragraphText": "• Pour un tirage simultané, on compte avec les combinaisons $C_n^k$.\nUrne 2 blanches / 4 rouges, tirage de 3 boules : $\\text{Card}(\\Omega) = C_6^3 = 20$.\n$P(X = 0) = \\frac{C_4^3}{20} = \\frac{1}{5}$ ; $P(X = 1) = \\frac{C_2^1 \\times C_4^2}{20} = \\frac{3}{5}$ ; $P(X = 2) = \\frac{C_2^2 \\times C_4^1}{20} = \\frac{1}{5}$.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p04_q3",
            "type": "mcq",
            "prompt": "Urne de 3 boules blanches et 5 rouges, tirage simultané de 3 boules. Que vaut $P(X = 1)$ où $X$ est le nombre de boules blanches ?",
            "options": ["$\\frac{15}{28}$","$\\frac{3}{8}$","$\\frac{5}{28}$","$\\frac{1}{56}$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "$\\frac{3}{8}$, c'est la probabilité de tirer une blanche quand on tire une seule boule. Ici on en tire $3$ : compte avec des combinaisons.",
              "Tu as compté les façons de choisir les $2$ rouges, $C_5^2 = 10$. Il faut aussi compter les façons de choisir la blanche.",
              "$\\frac{1}{56}$, c'est la probabilité de tirer les $3$ blanches. Ici $X = 1$ : une blanche, et combien de rouges ?"
            ],
            "explanation": "$P(X = 1) = \\frac{C_3^1 \\times C_5^2}{C_8^3} = \\frac{3 \\times 10}{56} = \\frac{30}{56} = \\frac{15}{28}$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Une urne de 3 boules blanches et 5 noires",
          "stepTheme": "Une urne de 3 boules blanches et 5 noires",
          "stepBadge": "Une urne de 3 boules blanches et 5 noires",
          "paragraphText": "• On tire simultanément 3 boules d'une urne (3 blanches, 5 noires). Une boule blanche rapporte $+1$ point, une noire fait perdre $1$ point. $X$ est le nombre de points marqués.\nLes tirages possibles sont BBB, BBN, BNN, NNN, soit $X \\in \\{3 ; 1 ; -1 ; -3\\}$.\n$P(X = -3) = \\frac{10}{56}$, $P(X = -1) = \\frac{15}{56}$, $P(X = 1) = \\frac{30}{56}$, $P(X = 3) = \\frac{1}{56}$ : la somme vaut bien $1$.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p04_q4",
            "type": "mcq",
            "prompt": "Urne de 2 boules blanches et 5 noires, tirage simultané de 3 boules. Une blanche rapporte $+2$, une noire $-1$. Quelles sont les valeurs prises par $X$ (points marqués) ?",
            "options": [
              "$\\{-3 ; 0 ; 3\\}$",
              "$\\{-3 ; 0 ; 3 ; 6\\}$",
              "$\\{0 ; 1 ; 2\\}$",
              "$\\{-1 ; 2\\}$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Pour marquer $6$ points, il faudrait $3$ boules blanches. Combien y en a-t-il dans l'urne ?",
              "Tu as compté les boules blanches. Ici, $X$ compte les points : chaque blanche rapporte $+2$ et chaque noire $-1$.",
              "$-1$ et $2$ sont les points d'une seule boule. On tire $3$ boules : ajoute leurs points pour chaque tirage possible."
            ],
            "explanation": "Il n'y a que $2$ blanches : BBN donne $2 + 2 - 1 = 3$, BNN donne $2 - 1 - 1 = 0$ et NNN donne $-3$. Donc $X(\\Omega) = \\{-3 ; 0 ; 3\\}$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Le disque : une sélection uniforme",
          "stepTheme": "Le disque : une sélection uniforme",
          "stepBadge": "Le disque : une sélection uniforme",
          "paragraphText": "• Exemple : un disque contient dix morceaux, de durées 200 s (×2), 240 s (×3), 260 s (×1) et 280 s (×4). Tous les morceaux ont la même probabilité d'être sélectionnés.\nDonc chaque morceau a pour probabilité $\\frac{1}{10}$ : $P(\\text{durée } 240 \\text{ s}) = \\frac{3}{10}$ et $P(\\text{durée } > 220 \\text{ s}) = \\frac{8}{10} = \\frac{4}{5}$.\nAttention : il ne faut pas calculer $\\frac{280}{2500}$, $\\frac{240}{2500}$… Ce serait supposer la probabilité proportionnelle à la durée, ce qui contredit l'énoncé : la sélection est uniforme.",
          "konanTip": "Ne pondère pas par la durée (280/2500…) : l'énoncé dit que tous les morceaux ont la même probabilité, donc 1/10 par morceau.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p04_q5",
            "type": "fill_words",
            "prompt": "Une playlist a douze morceaux : cinq de $180$ s, quatre de $210$ s et trois de $300$ s, tous choisis avec la même probabilité. La probabilité de tomber sur un morceau de plus de $200$ s est ___.",
            "options": ["$\\frac{7}{12}$","$\\frac{1}{12}$","$\\frac{4}{12}$","$\\frac{5}{12}$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "$\\frac{1}{12}$, c'est la probabilité d'un morceau précis. Combien de morceaux durent plus de $200$ s ?",
              "Tu as compté les morceaux de $210$ s. D'autres morceaux durent aussi plus de $200$ s.",
              "Tu as compté les morceaux de $180$ s : durent-ils plus de $200$ s ?"
            ],
            "explanation": "Les morceaux de $210$ s et de $300$ s conviennent : $4 + 3 = 7$ morceaux favorables sur $12$ équiprobables. On ne pondère pas par la durée."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Le temps d'écoute moyen",
          "stepTheme": "Le temps d'écoute moyen",
          "stepBadge": "Le temps d'écoute moyen",
          "paragraphText": "• Pour le disque, $X$ est le temps d'écoute du morceau sélectionné : $X$ prend les valeurs $200$, $240$, $260$, $280$ avec les probabilités $\\frac{2}{10}$, $\\frac{3}{10}$, $\\frac{1}{10}$, $\\frac{4}{10}$.\nL'espérance (voir point suivant) vaut $E(X) = 200 \\times \\frac{2}{10} + 240 \\times \\frac{3}{10} + 260 \\times \\frac{1}{10} + 280 \\times \\frac{4}{10} = 250$ secondes.\nLe temps d'écoute moyen d'un morceau sélectionné au hasard est donc de $250$ secondes.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p04_q6",
            "type": "true_false",
            "prompt": "Une playlist a cinq morceaux : deux de $180$ s et trois de $230$ s. On en choisit un au hasard. L'espérance du temps d'écoute vaut $205$ s.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : $205$ est la moyenne de $180$ et $230$, sans tenir compte du nombre de morceaux. $\\frac{2 \\times 180 + 3 \\times 230}{5} = \\frac{1050}{5} = 210$ s."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier variable aléatoire et loi",
          "stepTheme": "Retenir : relier variable aléatoire et loi",
          "stepBadge": "Retenir : relier variable aléatoire et loi",
          "paragraphText": "Une loi de probabilité se présente en tableau et sa somme vaut 1.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p04_relier",
            "type": "match",
            "prompt": "Variable aléatoire ; urne de 6 boules dont on tire 3, disque de 10 morceaux dont 4 de $280$ s : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Variable aléatoire",
                "right": "Application de $\\Omega$ dans $\\mathbb{R}$"
              },
              {
                "left": "Somme des $P(X = x_i)$",
                "right": "$1$"
              },
              {
                "left": "Tirages simultanés de 3 boules parmi 6",
                "right": "$C_6^3 = 20$"
              },
              {
                "left": "$P(X = 280)$ pour le disque",
                "right": "$\\frac{4}{10} = \\frac{2}{5}$"
              }
            ],
            "explanation": "Une variable aléatoire associe un nombre à chaque issue. Dans une loi, les probabilités se somment à $1$. Pour un tirage simultané, on compte avec les combinaisons : $C_6^3 = 20$. Les morceaux sont équiprobables : $4$ sur $10$ durent $280$ s."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p04_q1",
          "type": "fill_words",
          "prompt": "On tire $4$ boules d'une urne de $3$ blanches et $5$ rouges ; $X$ compte les rouges. Alors $X(\\Omega)$ = ___.",
          "options": ["$\\{1 ; 2 ; 3 ; 4\\}$","$\\{0 ; 1 ; 2 ; 3 ; 4\\}$","$\\{0 ; 1 ; 2 ; 3\\}$","$\\{1 ; 2 ; 3 ; 4 ; 5\\}$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "$X = 0$ voudrait dire que les $4$ boules tirées sont blanches. Combien y a-t-il de blanches dans l'urne ?",
            "Ce sont les valeurs possibles du nombre de blanches. Ici, $X$ compte les rouges.",
            "Peut-on avoir $5$ rouges en tirant $4$ boules ?"
          ],
          "explanation": "Il n'y a que $3$ blanches : parmi les $4$ boules tirées, il y a au moins $1$ rouge, et au plus $4$."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p04_q2",
          "type": "mcq",
          "prompt": "$X$ prend les valeurs $0$, $1$ et $2$ avec les probabilités $0{,}2$ ; $0{,}5$ et $p$. Que vaut $p$ ?",
          "options": [
            "$0{,}7$",
            "$1$",
            "$0{,}3$",
            "$0{,}1$"
          ],
          "correctAnswerIndex": 2,
          "wrongHints": [
            "$0{,}7$, c'est la somme des deux premières probabilités. Quel total faut-il atteindre avec $p$ ?",
            "$1$, c'est le total des trois probabilités. Les deux premières en prennent déjà une partie.",
            null,
            "Tu as multiplié $0{,}2$ et $0{,}5$. Pense plutôt à la somme de toutes les probabilités de la loi."
          ],
          "explanation": "La somme des probabilités vaut $1$ : $0{,}2 + 0{,}5 + p = 1$, donc $p = 0{,}3$."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p04_q3",
          "type": "mcq",
          "prompt": "Urne de 3 boules blanches et 5 rouges, tirage simultané de 3 boules. Que vaut $P(X = 1)$ où $X$ est le nombre de boules blanches ?",
          "options": ["$\\frac{15}{28}$","$\\frac{3}{8}$","$\\frac{5}{28}$","$\\frac{1}{56}$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "$\\frac{3}{8}$, c'est la probabilité de tirer une blanche quand on tire une seule boule. Ici on en tire $3$ : compte avec des combinaisons.",
            "Tu as compté les façons de choisir les $2$ rouges, $C_5^2 = 10$. Il faut aussi compter les façons de choisir la blanche.",
            "$\\frac{1}{56}$, c'est la probabilité de tirer les $3$ blanches. Ici $X = 1$ : une blanche, et combien de rouges ?"
          ],
          "explanation": "$P(X = 1) = \\frac{C_3^1 \\times C_5^2}{C_8^3} = \\frac{3 \\times 10}{56} = \\frac{30}{56} = \\frac{15}{28}$."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p04_q4",
          "type": "mcq",
          "prompt": "Urne de 2 boules blanches et 5 noires, tirage simultané de 3 boules. Une blanche rapporte $+2$, une noire $-1$. Quelles sont les valeurs prises par $X$ (points marqués) ?",
          "options": [
            "$\\{-3 ; 0 ; 3\\}$",
            "$\\{-3 ; 0 ; 3 ; 6\\}$",
            "$\\{0 ; 1 ; 2\\}$",
            "$\\{-1 ; 2\\}$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Pour marquer $6$ points, il faudrait $3$ boules blanches. Combien y en a-t-il dans l'urne ?",
            "Tu as compté les boules blanches. Ici, $X$ compte les points : chaque blanche rapporte $+2$ et chaque noire $-1$.",
            "$-1$ et $2$ sont les points d'une seule boule. On tire $3$ boules : ajoute leurs points pour chaque tirage possible."
          ],
          "explanation": "Il n'y a que $2$ blanches : BBN donne $2 + 2 - 1 = 3$, BNN donne $2 - 1 - 1 = 0$ et NNN donne $-3$. Donc $X(\\Omega) = \\{-3 ; 0 ; 3\\}$."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p04_q5",
          "type": "fill_words",
          "prompt": "Une playlist a douze morceaux : cinq de $180$ s, quatre de $210$ s et trois de $300$ s, tous choisis avec la même probabilité. La probabilité de tomber sur un morceau de plus de $200$ s est ___.",
          "options": ["$\\frac{7}{12}$","$\\frac{1}{12}$","$\\frac{4}{12}$","$\\frac{5}{12}$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "$\\frac{1}{12}$, c'est la probabilité d'un morceau précis. Combien de morceaux durent plus de $200$ s ?",
            "Tu as compté les morceaux de $210$ s. D'autres morceaux durent aussi plus de $200$ s.",
            "Tu as compté les morceaux de $180$ s : durent-ils plus de $200$ s ?"
          ],
          "explanation": "Les morceaux de $210$ s et de $300$ s conviennent : $4 + 3 = 7$ morceaux favorables sur $12$ équiprobables. On ne pondère pas par la durée."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p04_q6",
          "type": "true_false",
          "prompt": "Une playlist a cinq morceaux : deux de $180$ s et trois de $230$ s. On en choisit un au hasard. L'espérance du temps d'écoute vaut $205$ s.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Faux : $205$ est la moyenne de $180$ et $230$, sans tenir compte du nombre de morceaux. $\\frac{2 \\times 180 + 3 \\times 230}{5} = \\frac{1050}{5} = 210$ s."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p04_relier",
          "type": "match",
          "prompt": "Variable aléatoire ; urne de 6 boules dont on tire 3, disque de 10 morceaux dont 4 de $280$ s : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Variable aléatoire",
              "right": "Application de $\\Omega$ dans $\\mathbb{R}$"
            },
            {
              "left": "Somme des $P(X = x_i)$",
              "right": "$1$"
            },
            {
              "left": "Tirages simultanés de 3 boules parmi 6",
              "right": "$C_6^3 = 20$"
            },
            {
              "left": "$P(X = 280)$ pour le disque",
              "right": "$\\frac{4}{10} = \\frac{2}{5}$"
            }
          ],
          "explanation": "Une variable aléatoire associe un nombre à chaque issue. Dans une loi, les probabilités se somment à $1$. Pour un tirage simultané, on compte avec les combinaisons : $C_6^3 = 20$. Les morceaux sont équiprobables : $4$ sur $10$ durent $280$ s."
        }
      ]
    },
    {
      "id": "terminale_c_maths_probabilites_l02_probabilite_p05",
      "order": 5,
      "title": "Espérance, variance et écart type",
      "summary": "L'espérance est la valeur moyenne, la variance mesure la dispersion autour de cette moyenne, l'écart type est sa racine carrée.",
      "conceptExplanation": "Soit $X$ une variable aléatoire prenant $n$ valeurs $x_1 ; x_2 ; \\dots ; x_n$ avec les probabilités respectives $p_1 ; p_2 ; \\dots ; p_n$.\n• On appelle espérance mathématique ou moyenne de $X$ le nombre réel noté $E(X)$ tel que $E(X) = \\sum_{i=1}^{n} x_i p_i = x_1 p_1 + x_2 p_2 + \\dots + x_n p_n$.\n• On appelle variance de $X$ le nombre réel positif noté $V(X)$ tel que $V(X) = \\sum_{i=1}^{n} (x_i - E(X))^2 p_i$.\n• On appelle écart type de $X$ le nombre réel noté $\\sigma(X)$ tel que $\\sigma(X) = \\sqrt{V(X)}$.\nRemarque : la variance peut aussi se calculer par $V(X) = E(X^2) - [E(X)]^2$.\nInterprétation en termes de jeu : soit $E(X)$ l'espérance du gain algébrique (différence entre la somme perçue et la mise). $E(X)$ est le gain moyen d'un joueur. Si $E(X) > 0$, le jeu est avantageux pour le joueur ; si $E(X) < 0$, le jeu est désavantageux ; si $E(X) = 0$, le jeu est équitable.",
      "keyRule": "Espérance = moyenne pondérée. Variance = moyenne des carrés des écarts (ou E(X²) − E(X)²). Écart type = racine de la variance.",
      "formulas": [
        {
          "name": "Espérance mathématique",
          "formula": "E(X) = \\sum_{i=1}^{n} x_i p_i",
          "note": "C'est la valeur moyenne de X."
        },
        {
          "name": "Variance",
          "formula": "V(X) = \\sum_{i=1}^{n} (x_i - E(X))^2 p_i = E(X^2) - [E(X)]^2",
          "note": "La variance est toujours positive ou nulle."
        },
        {
          "name": "Écart type",
          "formula": "\\sigma(X) = \\sqrt{V(X)}",
          "note": "L'écart type a la même unité que X."
        }
      ],
      "workedExample": {
        "title": "Espérance et écart type d'un jeu de pile ou face",
        "statement": "Un joueur lance trois fois de suite une pièce équilibrée. Il gagne 600 F s'il obtient 3 fois « Face », 300 F s'il obtient exactement 2 fois « Face », 100 F s'il obtient exactement 1 fois « Face », et il perd 1000 F s'il n'obtient que des « Pile ». Soit $X$ le gain du joueur. Calcule $E(X)$ et dis si le jeu est favorable au joueur.",
        "methodSteps": [
          "La loi de $X$ est : $P(X = -1000) = \\frac{1}{8}$, $P(X = 100) = \\frac{3}{8}$, $P(X = 300) = \\frac{3}{8}$, $P(X = 600) = \\frac{1}{8}$.",
          "$E(X) = (-1000) \\times \\frac{1}{8} + 100 \\times \\frac{3}{8} + 300 \\times \\frac{3}{8} + 600 \\times \\frac{1}{8} = \\frac{800}{8} = 100$.",
          "$E(X) = 100 > 0$ : le jeu est favorable au joueur, qui gagne en moyenne $100$ F par partie."
        ],
        "conclusion": "Le gain moyen est de $100$ F : le jeu est avantageux pour le joueur."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "L'espérance mathématique",
          "stepTheme": "L'espérance mathématique",
          "stepBadge": "L'espérance mathématique",
          "paragraphText": "• L'espérance mathématique (ou moyenne) de $X$ est $E(X) = x_1 p_1 + x_2 p_2 + \\dots + x_n p_n$.\nC'est la valeur moyenne que prend $X$ si on répète l'expérience un grand nombre de fois.\nExemple du cours : pour la loi $-1000, 100, 300, 600$ avec les probabilités $\\frac{1}{8}, \\frac{3}{8}, \\frac{3}{8}, \\frac{1}{8}$, on a $E(X) = 100$.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p05_q1",
            "type": "fill_words",
            "prompt": "$X$ prend les valeurs $-500$, $200$ et $400$ avec les probabilités $\\frac{1}{4}$, $\\frac{1}{2}$ et $\\frac{1}{4}$. Alors $E(X)$ = ___.",
            "options": [
              "$75$",
              "$100$",
              "$200$",
              "$325$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Tu as ajouté les trois valeurs. Avant d'ajouter, multiplie chaque valeur par sa probabilité.",
              "$200$ est la valeur la plus probable, pas la moyenne. Multiplie chaque valeur par sa probabilité, puis ajoute.",
              "Attention au signe : $-500$ est une perte, elle fait baisser la moyenne."
            ],
            "explanation": "$E(X) = -500 \\times \\frac{1}{4} + 200 \\times \\frac{1}{2} + 400 \\times \\frac{1}{4} = -125 + 100 + 100 = 75$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "La variance et l'écart type",
          "stepTheme": "La variance et l'écart type",
          "stepBadge": "La variance et l'écart type",
          "paragraphText": "• La variance est $V(X) = \\sum (x_i - E(X))^2 p_i$, ou plus vite $V(X) = E(X^2) - [E(X)]^2$.\nL'écart type est $\\sigma(X) = \\sqrt{V(X)}$ : il mesure la dispersion des valeurs autour de la moyenne.\nPour la loi $-1000, 100, 300, 600$ (probabilités $\\frac{1}{8}, \\frac{3}{8}, \\frac{3}{8}, \\frac{1}{8}$) : $E(X^2) = 207500$, donc $V(X) = 207500 - 100^2 = 197500$ et $\\sigma(X) = \\sqrt{197500} \\approx 444{,}4$.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p05_q2",
            "type": "fill_words",
            "prompt": "Si $E(X) = 30$ et $E(X^2) = 1300$, alors la variance $V(X)$ vaut ___.",
            "options": ["$400$","$1300$","$900$","$20$"],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "$1300$, c'est $E(X^2)$. Pour la variance, il faut encore enlever un nombre : lequel ?",
              "$900$, c'est $30^2$, le carré de l'espérance. Dans la formule de $V(X)$, de quoi le soustrait-on ?",
              "$20$, c'est l'écart type. La variance, c'est avant de prendre la racine carrée."
            ],
            "explanation": "$V(X) = E(X^2) - E(X)^2 = 1300 - 30^2 = 1300 - 900 = 400$ (et l'écart type vaut $20$)."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Jeu favorable, défavorable ou équitable",
          "stepTheme": "Jeu favorable, défavorable ou équitable",
          "stepBadge": "Jeu favorable, défavorable ou équitable",
          "paragraphText": "• Quand $X$ est le gain algébrique d'un joueur, $E(X)$ est son gain moyen.\nSi $E(X) > 0$, le jeu est avantageux pour le joueur ; si $E(X) < 0$, il est désavantageux ; si $E(X) = 0$, le jeu est équitable.\nExemple : avec $E(X) = 100 > 0$, le jeu de pile ou face du cours est favorable au joueur.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p05_q3",
            "type": "true_false",
            "prompt": "Si le gain algébrique $X$ d'un joueur a pour espérance $E(X) = -50$, le jeu est désavantageux pour le joueur.",
            "options": ["Vrai","Faux"],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : en moyenne, le joueur perd $50$ par partie."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "methode",
          "stepTitle": "Rendre un jeu équitable",
          "stepTheme": "Rendre un jeu équitable",
          "stepBadge": "Rendre un jeu équitable",
          "paragraphText": "• Pour rendre un jeu équitable, on ajuste un gain (ou une mise) pour que $E(X) = 0$.\nExemple du cours : si le joueur paie $S$ francs quand il n'obtient que des « Pile », alors $E(X) = \\frac{1800 - S}{8}$.\nLe jeu est équitable quand $E(X) = 0$, soit $S = 1800$ : le joueur doit payer $1800$ F quand il n'obtient que des « Pile ».",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p05_q4",
            "type": "mcq",
            "prompt": "Dans un jeu, le joueur paie $S$ francs quand il perd, et on trouve $E(X) = \\frac{2400 - 3S}{6}$. Quelle valeur de $S$ rend le jeu équitable ?",
            "options": ["$2400$","$800$","$400$","$1200$"],
            "correctAnswerIndex": 1,
            "wrongHints": [
              "As-tu tenu compte du $3$ devant $S$ ? Le jeu est équitable quand $E(X) = 0$.",
              null,
              "Tu as divisé $2400$ par $6$. Mais une fraction est nulle quand son haut est nul : écris $2400 - 3S = 0$.",
              "Vérifie : avec $S = 1200$, est-ce que $2400 - 3S$ vaut $0$ ?"
            ],
            "explanation": "Le jeu est équitable quand $E(X) = 0$ : $2400 - 3S = 0$, donc $S = \\frac{2400}{3} = 800$ francs."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Gagner strictement moins de 300 francs",
          "stepTheme": "Gagner strictement moins de 300 francs",
          "stepBadge": "Gagner strictement moins de 300 francs",
          "paragraphText": "• Pour le jeu de pile ou face, la loi de $X$ est : $P(X = -1000) = \\frac{1}{8}$, $P(X = 100) = \\frac{3}{8}$, $P(X = 300) = \\frac{3}{8}$, $P(X = 600) = \\frac{1}{8}$.\n« Gagner strictement moins de 300 F » signifie $X = -1000$ ou $X = 100$.\nDonc $P(X < 300) = \\frac{1}{8} + \\frac{3}{8} = \\frac{1}{2}$.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p05_q5",
            "type": "mcq",
            "prompt": "Le gain $X$ d'un joueur, en francs, a pour loi : $-500$ avec la probabilité $0{,}2$ ; $0$ avec $0{,}3$ ; $200$ avec $0{,}4$ et $1000$ avec $0{,}1$. Quelle est la probabilité de gagner au moins 200 F ?",
            "options": [
              "$0{,}4$",
              "$0{,}1$",
              "$0{,}5$",
              "$0{,}9$"
            ],
            "correctAnswerIndex": 2,
            "wrongHints": [
              "$0{,}4$, c'est pour un gain d'exactement $200$ F. « Au moins » comprend aussi les gains plus grands.",
              "Tu as pris les gains strictement supérieurs à $200$ F. « Au moins $200$ F » comprend-il $200$ F ?",
              null,
              "Tu as compté les gains de $200$ F ou moins. « Au moins $200$ F » veut dire $200$ F ou plus."
            ],
            "explanation": "Gagner au moins $200$ F, c'est $X = 200$ ou $X = 1000$ : $0{,}4 + 0{,}1 = 0{,}5$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "L'espérance de l'urne 2 blanches / 4 rouges",
          "stepTheme": "L'espérance de l'urne 2 blanches / 4 rouges",
          "stepBadge": "L'espérance de l'urne 2 blanches / 4 rouges",
          "paragraphText": "• Pour l'urne (2 blanches, 4 rouges), $X$ = nombre de boules blanches parmi 3 tirées : $P(X = 0) = \\frac{1}{5}$, $P(X = 1) = \\frac{3}{5}$, $P(X = 2) = \\frac{1}{5}$.\n$E(X) = 0 \\times \\frac{1}{5} + 1 \\times \\frac{3}{5} + 2 \\times \\frac{1}{5} = 1$.\nEn moyenne, on tire une boule blanche par tirage de 3 boules.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p05_q6",
            "type": "mcq",
            "prompt": "Urne de 3 boules blanches et 2 rouges, tirage simultané de 2 boules. $X$ est le nombre de boules blanches tirées. Que vaut $E(X)$ ?",
            "options": [
              "$1$",
              "$\\frac{6}{5}$",
              "$\\frac{3}{5}$",
              "$2$"
            ],
            "correctAnswerIndex": 1,
            "wrongHints": [
              "$1$ est la moyenne de $0$, $1$ et $2$. Mais ces valeurs n'ont pas la même probabilité : calcule d'abord la loi de $X$, avec $C_5^2 = 10$ tirages.",
              null,
              "$\\frac{3}{5}$, c'est $P(X = 1)$. Dans $E(X)$, il faut aussi compter $X = 2$, multiplié par sa probabilité.",
              "$2$ est la plus grande valeur de $X$, pas la moyenne. Calcule $P(X = 1)$ et $P(X = 2)$, puis multiplie chaque valeur par sa probabilité."
            ],
            "explanation": "Sur $C_5^2 = 10$ tirages : $P(X = 0) = \\frac{1}{10}$, $P(X = 1) = \\frac{3 \\times 2}{10} = \\frac{6}{10}$, $P(X = 2) = \\frac{3}{10}$. $E(X) = \\frac{6}{10} + 2 \\times \\frac{3}{10} = \\frac{12}{10} = \\frac{6}{5}$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier espérance et variance",
          "stepTheme": "Retenir : relier espérance et variance",
          "stepBadge": "Retenir : relier espérance et variance",
          "paragraphText": "L'espérance est une moyenne pondérée ; elle juge un jeu.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p05_relier",
            "type": "match",
            "prompt": "Espérance, variance et écart type d'une variable $X$ (gain d'un joueur) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$E(X) > 0$",
                "right": "Jeu favorable au joueur"
              },
              {
                "left": "$E(X) = 0$",
                "right": "Jeu équitable"
              },
              {
                "left": "$V(X)$",
                "right": "$E(X^2) - [E(X)]^2$"
              },
              {
                "left": "$\\sigma(X)$",
                "right": "$\\sqrt{V(X)}$"
              }
            ],
            "explanation": "$E(X) = \\sum x_i p_i$ est le gain moyen : positif, le jeu est favorable ; nul, il est équitable ; négatif, défavorable. La variance se calcule vite avec $E(X^2) - [E(X)]^2$, et l'écart type est sa racine carrée."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p05_q1",
          "type": "fill_words",
          "prompt": "$X$ prend les valeurs $-500$, $200$ et $400$ avec les probabilités $\\frac{1}{4}$, $\\frac{1}{2}$ et $\\frac{1}{4}$. Alors $E(X)$ = ___.",
          "options": [
            "$75$",
            "$100$",
            "$200$",
            "$325$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Tu as ajouté les trois valeurs. Avant d'ajouter, multiplie chaque valeur par sa probabilité.",
            "$200$ est la valeur la plus probable, pas la moyenne. Multiplie chaque valeur par sa probabilité, puis ajoute.",
            "Attention au signe : $-500$ est une perte, elle fait baisser la moyenne."
          ],
          "explanation": "$E(X) = -500 \\times \\frac{1}{4} + 200 \\times \\frac{1}{2} + 400 \\times \\frac{1}{4} = -125 + 100 + 100 = 75$."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p05_q2",
          "type": "fill_words",
          "prompt": "Si $E(X) = 30$ et $E(X^2) = 1300$, alors la variance $V(X)$ vaut ___.",
          "options": ["$400$","$1300$","$900$","$20$"],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "$1300$, c'est $E(X^2)$. Pour la variance, il faut encore enlever un nombre : lequel ?",
            "$900$, c'est $30^2$, le carré de l'espérance. Dans la formule de $V(X)$, de quoi le soustrait-on ?",
            "$20$, c'est l'écart type. La variance, c'est avant de prendre la racine carrée."
          ],
          "explanation": "$V(X) = E(X^2) - E(X)^2 = 1300 - 30^2 = 1300 - 900 = 400$ (et l'écart type vaut $20$)."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p05_q3",
          "type": "true_false",
          "prompt": "Si le gain algébrique $X$ d'un joueur a pour espérance $E(X) = -50$, le jeu est désavantageux pour le joueur.",
          "options": ["Vrai","Faux"],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : en moyenne, le joueur perd $50$ par partie."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p05_q4",
          "type": "mcq",
          "prompt": "Dans un jeu, le joueur paie $S$ francs quand il perd, et on trouve $E(X) = \\frac{2400 - 3S}{6}$. Quelle valeur de $S$ rend le jeu équitable ?",
          "options": ["$2400$","$800$","$400$","$1200$"],
          "correctAnswerIndex": 1,
          "wrongHints": [
            "As-tu tenu compte du $3$ devant $S$ ? Le jeu est équitable quand $E(X) = 0$.",
            null,
            "Tu as divisé $2400$ par $6$. Mais une fraction est nulle quand son haut est nul : écris $2400 - 3S = 0$.",
            "Vérifie : avec $S = 1200$, est-ce que $2400 - 3S$ vaut $0$ ?"
          ],
          "explanation": "Le jeu est équitable quand $E(X) = 0$ : $2400 - 3S = 0$, donc $S = \\frac{2400}{3} = 800$ francs."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p05_q5",
          "type": "mcq",
          "prompt": "Le gain $X$ d'un joueur, en francs, a pour loi : $-500$ avec la probabilité $0{,}2$ ; $0$ avec $0{,}3$ ; $200$ avec $0{,}4$ et $1000$ avec $0{,}1$. Quelle est la probabilité de gagner au moins 200 F ?",
          "options": [
            "$0{,}4$",
            "$0{,}1$",
            "$0{,}5$",
            "$0{,}9$"
          ],
          "correctAnswerIndex": 2,
          "wrongHints": [
            "$0{,}4$, c'est pour un gain d'exactement $200$ F. « Au moins » comprend aussi les gains plus grands.",
            "Tu as pris les gains strictement supérieurs à $200$ F. « Au moins $200$ F » comprend-il $200$ F ?",
            null,
            "Tu as compté les gains de $200$ F ou moins. « Au moins $200$ F » veut dire $200$ F ou plus."
          ],
          "explanation": "Gagner au moins $200$ F, c'est $X = 200$ ou $X = 1000$ : $0{,}4 + 0{,}1 = 0{,}5$."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p05_q6",
          "type": "mcq",
          "prompt": "Urne de 3 boules blanches et 2 rouges, tirage simultané de 2 boules. $X$ est le nombre de boules blanches tirées. Que vaut $E(X)$ ?",
          "options": [
            "$1$",
            "$\\frac{6}{5}$",
            "$\\frac{3}{5}$",
            "$2$"
          ],
          "correctAnswerIndex": 1,
          "wrongHints": [
            "$1$ est la moyenne de $0$, $1$ et $2$. Mais ces valeurs n'ont pas la même probabilité : calcule d'abord la loi de $X$, avec $C_5^2 = 10$ tirages.",
            null,
            "$\\frac{3}{5}$, c'est $P(X = 1)$. Dans $E(X)$, il faut aussi compter $X = 2$, multiplié par sa probabilité.",
            "$2$ est la plus grande valeur de $X$, pas la moyenne. Calcule $P(X = 1)$ et $P(X = 2)$, puis multiplie chaque valeur par sa probabilité."
          ],
          "explanation": "Sur $C_5^2 = 10$ tirages : $P(X = 0) = \\frac{1}{10}$, $P(X = 1) = \\frac{3 \\times 2}{10} = \\frac{6}{10}$, $P(X = 2) = \\frac{3}{10}$. $E(X) = \\frac{6}{10} + 2 \\times \\frac{3}{10} = \\frac{12}{10} = \\frac{6}{5}$."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p05_relier",
          "type": "match",
          "prompt": "Espérance, variance et écart type d'une variable $X$ (gain d'un joueur) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$E(X) > 0$",
              "right": "Jeu favorable au joueur"
            },
            {
              "left": "$E(X) = 0$",
              "right": "Jeu équitable"
            },
            {
              "left": "$V(X)$",
              "right": "$E(X^2) - [E(X)]^2$"
            },
            {
              "left": "$\\sigma(X)$",
              "right": "$\\sqrt{V(X)}$"
            }
          ],
          "explanation": "$E(X) = \\sum x_i p_i$ est le gain moyen : positif, le jeu est favorable ; nul, il est équitable ; négatif, défavorable. La variance se calcule vite avec $E(X^2) - [E(X)]^2$, et l'écart type est sa racine carrée."
        }
      ]
    },
    {
      "id": "terminale_c_maths_probabilites_l02_probabilite_p06",
      "order": 6,
      "title": "Schéma de Bernoulli, loi binomiale et fonction de répartition",
      "summary": "Répéter n fois une épreuve à deux issues donne un schéma de Bernoulli ; le nombre de succès suit une loi binomiale ; la fonction de répartition cumule les probabilités.",
      "conceptExplanation": "Une épreuve de Bernoulli est une expérience aléatoire ne conduisant qu'à deux éventualités exclusives : l'une est appelée succès (notée $S$) et l'autre échec (notée $\\bar{S}$).\nUn schéma de Bernoulli est une expérience qui consiste à répéter $n$ fois de suite ($n \\geq 2$), de façon indépendante, une même épreuve de Bernoulli.\nLa probabilité $p$ du succès est appelée paramètre de l'épreuve de Bernoulli ; $p$ et $n$ sont les paramètres du schéma de Bernoulli. Si $p$ est la probabilité du succès, celle de l'échec est $1 - p$.\nPropriété : pour un schéma de Bernoulli à $n$ épreuves et $p$ la probabilité du succès, la probabilité d'obtenir exactement $k$ succès est $C_n^k p^k (1-p)^{n-k}$, où $0 \\leq k \\leq n$.\nLoi binomiale : soit un schéma de Bernoulli à $n$ épreuves identiques, $p$ la probabilité du succès et $X$ le nombre de succès au cours des $n$ épreuves. La loi de $X$ est $P(X = k) = C_n^k p^k (1-p)^{n-k}$ : c'est la loi binomiale de paramètres $n$ et $p$, notée $\\mathcal{B}(n ; p)$.\nPour $X$ suivant une loi binomiale de paramètres $n$ et $p$ : $E(X) = np$ et $V(X) = np(1-p)$.\nFonction de répartition : soit $X$ une variable aléatoire et $P$ une probabilité. La fonction de répartition de $X$ est l'application $F$ de $\\mathbb{R}$ dans $[0 ; 1]$ définie par $F(x) = P(X \\leq x)$. C'est une fonction en escalier, croissante.",
      "keyRule": "Loi binomiale : P(X = k) = C(n,k) p^k (1−p)^(n−k), E(X) = np, V(X) = np(1−p).",
      "formulas": [
        {
          "name": "Probabilité de k succès",
          "formula": "P(\\text{exactement } k \\text{ succès}) = C_n^k p^k (1-p)^{n-k}",
          "note": "n épreuves indépendantes, p probabilité de succès."
        },
        {
          "name": "Loi binomiale B(n ; p)",
          "formula": "P(X = k) = C_n^k p^k (1-p)^{n-k},\\ E(X) = np,\\ V(X) = np(1-p)",
          "note": "X est le nombre de succès au cours des n épreuves."
        },
        {
          "name": "Fonction de répartition",
          "formula": "F(x) = P(X \\leq x)",
          "note": "Fonction en escalier, croissante, de R dans [0 ; 1]."
        }
      ],
      "workedExample": {
        "title": "Le feu tricolore",
        "statement": "La probabilité pour que le feu A soit vert est de $\\frac{3}{4}$. Un automobiliste passe 5 fois à ce carrefour. Soit $X$ le nombre de fois où il rencontre le feu vert. Calcule la probabilité qu'il rencontre exactement 3 fois le feu vert, puis l'espérance et la variance de $X$.",
        "methodSteps": [
          "Chaque passage est une épreuve de Bernoulli de succès $p = \\frac{3}{4}$ ; les 5 passages sont indépendants : $X$ suit la loi binomiale $\\mathcal{B}(5 ; \\frac{3}{4})$.",
          "$P(X = 3) = C_5^3 (\\frac{3}{4})^3 (\\frac{1}{4})^2 = 10 \\times \\frac{27}{64} \\times \\frac{1}{16} = \\frac{270}{1024} \\approx 0{,}26$.",
          "$E(X) = np = 5 \\times \\frac{3}{4} = \\frac{15}{4}$ et $V(X) = np(1-p) = 5 \\times \\frac{3}{4} \\times \\frac{1}{4} = \\frac{15}{16}$.",
          "L'arrondi d'ordre zéro de $E(X)$ est $4$ : l'automobiliste rencontre en moyenne $4$ feux verts en passant $5$ fois au carrefour."
        ],
        "conclusion": "$P(X = 3) = \\frac{270}{1024} \\approx 0{,}26$, $E(X) = \\frac{15}{4}$, $V(X) = \\frac{15}{16}$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Épreuve et schéma de Bernoulli",
          "stepTheme": "Épreuve et schéma de Bernoulli",
          "stepBadge": "Épreuve et schéma de Bernoulli",
          "paragraphText": "• Une épreuve de Bernoulli ne conduit qu'à deux éventualités exclusives : le succès $S$ (probabilité $p$) et l'échec $\\bar{S}$ (probabilité $1-p$).\nUn schéma de Bernoulli consiste à répéter $n$ fois de suite ($n \\geq 2$), de façon indépendante, une même épreuve de Bernoulli.\nExemple : lancer un dé et s'intéresser à l'apparition du 6 est une épreuve de Bernoulli de probabilité de succès $\\frac{1}{6}$.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p06_q1",
            "type": "fill_words",
            "prompt": "On lance un dé cubique équilibré ; le succès est « obtenir $5$ ou $6$ ». La probabilité de succès est ___.",
            "options": [
              "$\\frac{1}{3}$",
              "$\\frac{1}{6}$",
              "$\\frac{1}{2}$",
              "$\\frac{2}{3}$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "$\\frac{1}{6}$, c'est pour une seule face. Combien de faces donnent un succès ici ?",
              "Il y a deux issues, succès ou échec, mais elles n'ont pas la même probabilité. Compte les faces favorables sur les six.",
              "$\\frac{2}{3}$, c'est la probabilité de l'échec : obtenir $1$, $2$, $3$ ou $4$."
            ],
            "explanation": "Deux faces favorables sur six : $\\frac{2}{6} = \\frac{1}{3}$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "La probabilité de k succès",
          "stepTheme": "La probabilité de k succès",
          "stepBadge": "La probabilité de k succès",
          "paragraphText": "• Pour un schéma de Bernoulli à $n$ épreuves et $p$ la probabilité du succès, la probabilité d'obtenir exactement $k$ succès est $C_n^k p^k (1-p)^{n-k}$.\nLe coefficient $C_n^k$ compte les façons de placer les $k$ succès parmi les $n$ épreuves ; $p^k (1-p)^{n-k}$ est la probabilité d'une suite donnée.\nExemple : lancer 5 fois un dé et obtenir exactement 4 fois le chiffre 2 : $C_5^4 (\\frac{1}{6})^4 (\\frac{5}{6}) = \\frac{25}{7776}$.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p06_q2",
            "type": "mcq",
            "prompt": "On lance 4 fois un dé équilibré. Quelle est la probabilité d'obtenir exactement 3 fois le chiffre 6 ?",
            "options": [
              "$\\frac{5}{1296}$",
              "$\\frac{20}{1296}$",
              "$\\frac{4}{216}$",
              "$\\frac{3}{4}$"
            ],
            "correctAnswerIndex": 1,
            "wrongHints": [
              "C'est la probabilité d'une seule suite, par exemple $6$, $6$, $6$, puis autre chose. À combien de places peut se trouver le lancer raté ?",
              null,
              "Tu as bien compté les places et les trois $6$. Il manque le quatrième lancer, qui ne donne pas $6$ : quelle est sa probabilité ?",
              "$\\frac{3}{4}$, c'est la part de $6$ voulue, pas une probabilité. Utilise $C_n^k p^k (1-p)^{n-k}$ avec $n = 4$, $k = 3$ et $p = \\frac{1}{6}$."
            ],
            "explanation": "$P = C_4^3 (\\frac{1}{6})^3 (\\frac{5}{6}) = 4 \\times \\frac{5}{6^4} = \\frac{20}{1296}$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "La loi binomiale",
          "stepTheme": "La loi binomiale",
          "stepBadge": "La loi binomiale",
          "paragraphText": "• Si $X$ est le nombre de succès au cours des $n$ épreuves d'un schéma de Bernoulli de paramètre $p$, alors $P(X = k) = C_n^k p^k (1-p)^{n-k}$ : $X$ suit la loi binomiale de paramètres $n$ et $p$, notée $\\mathcal{B}(n ; p)$.\nPour $X \\sim \\mathcal{B}(n ; p)$ : $E(X) = np$ et $V(X) = np(1-p)$.\nExemple : pour le feu tricolore, $X \\sim \\mathcal{B}(5 ; \\frac{3}{4})$, donc $E(X) = \\frac{15}{4}$ et $V(X) = \\frac{15}{16}$.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p06_q3",
            "type": "mcq",
            "prompt": "Soit $X$ suivant la loi binomiale $\\mathcal{B}(10 ; \\frac{2}{5})$. Que valent $E(X)$ et $V(X)$ ?",
            "options": [
              "$E(X) = 4$ et $V(X) = \\frac{12}{5}$",
              "$E(X) = \\frac{12}{5}$ et $V(X) = 4$",
              "$E(X) = 10$ et $V(X) = \\frac{2}{5}$",
              "$E(X) = 4$ et $V(X) = \\frac{8}{5}$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "Les deux nombres sont justes, mais pas à leur place. Calcule $np$ : est-ce $E(X)$ ou $V(X)$ ?",
              "$10$ et $\\frac{2}{5}$ sont les paramètres $n$ et $p$ de la loi. Utilise $E(X) = np$ et $V(X) = np(1-p)$.",
              "L'espérance est juste. Pour la variance, on multiplie par $1 - p$, pas par $p$."
            ],
            "explanation": "$E(X) = np = 10 \\times \\frac{2}{5} = 4$ et $V(X) = np(1-p) = 10 \\times \\frac{2}{5} \\times \\frac{3}{5} = \\frac{12}{5}$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Le feu tricolore : exactement 3 feux verts",
          "stepTheme": "Le feu tricolore : exactement 3 feux verts",
          "stepBadge": "Le feu tricolore : exactement 3 feux verts",
          "paragraphText": "• L'automobiliste passe 5 fois au carrefour, la probabilité d'un feu vert est $\\frac{3}{4}$ : $X \\sim \\mathcal{B}(5 ; \\frac{3}{4})$.\n$P(X = 3) = C_5^3 (\\frac{3}{4})^3 (\\frac{1}{4})^2 = 10 \\times \\frac{27}{64} \\times \\frac{1}{16} = \\frac{270}{1024} \\approx 0{,}26$.\nEn moyenne, il rencontre $E(X) = \\frac{15}{4} \\approx 4$ feux verts sur ses 5 passages.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p06_q4",
            "type": "true_false",
            "prompt": "On lance $4$ fois une pièce équilibrée. La probabilité d'obtenir exactement $2$ fois Face vaut $\\frac{1}{16}$.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : $\\frac{1}{16}$ est la probabilité d'une seule suite. Il manque le coefficient $\\binom{4}{2} = 6$ : $6 \\times \\left(\\frac{1}{2}\\right)^2 \\times \\left(\\frac{1}{2}\\right)^2 = \\frac{6}{16} = \\frac{3}{8}$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "definition",
          "stepTitle": "La fonction de répartition",
          "stepTheme": "La fonction de répartition",
          "stepBadge": "La fonction de répartition",
          "paragraphText": "• La fonction de répartition de $X$ est l'application $F$ de $\\mathbb{R}$ dans $[0 ; 1]$ définie par $F(x) = P(X \\leq x)$.\nC'est une fonction en escalier, croissante : elle cumule les probabilités des valeurs inférieures ou égales à $x$.\nExemple du cours (loi $-1000, 100, 300, 600$ avec $\\frac{1}{8}, \\frac{3}{8}, \\frac{3}{8}, \\frac{1}{8}$) : $F(x) = 0$ pour $x < -1000$ ; $F(x) = \\frac{1}{8}$ sur $[-1000 ; 100[$ ; $F(x) = \\frac{1}{2}$ sur $[100 ; 300[$ ; $F(x) = \\frac{7}{8}$ sur $[300 ; 600[$ ; $F(x) = 1$ pour $x \\geq 600$.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p06_q5",
            "type": "mcq",
            "prompt": "$X$ prend les valeurs $-2$, $0$, $3$ et $5$ avec les probabilités $0{,}1$ ; $0{,}4$ ; $0{,}3$ et $0{,}2$. Que vaut $F(4) = P(X \\leq 4)$ ?",
            "options": ["$0{,}5$","$0{,}8$","$0{,}3$","$1$"],
            "correctAnswerIndex": 1,
            "wrongHints": [
              "Tu as cumulé les probabilités de $-2$ et de $0$. Quelle autre valeur de $X$ est inférieure ou égale à $4$ ?",
              null,
              "$0{,}3$, c'est $P(X = 3)$ seulement. La fonction de répartition cumule toutes les valeurs inférieures ou égales à $4$.",
              "Tu as cumulé toutes les valeurs. $5$ est-il inférieur ou égal à $4$ ?"
            ],
            "explanation": "$F(4) = P(X = -2) + P(X = 0) + P(X = 3) = 0{,}1 + 0{,}4 + 0{,}3 = 0{,}8$ : on cumule les valeurs inférieures ou égales à $4$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Mariam : trois jours de bénéfice",
          "stepTheme": "Mariam : trois jours de bénéfice",
          "stepBadge": "Mariam : trois jours de bénéfice",
          "paragraphText": "• La probabilité d'un bénéfice un jour donné est $0{,}58$. Sur 3 jours successifs, le nombre $X$ de jours avec bénéfice suit la loi binomiale $\\mathcal{B}(3 ; 0{,}58)$.\n$P(X = 0) \\approx 0{,}074$, $P(X = 1) \\approx 0{,}307$, $P(X = 2) \\approx 0{,}424$, $P(X = 3) \\approx 0{,}195$ ; $E(X) = 3 \\times 0{,}58 = 1{,}74$.\nLa probabilité de réaliser au moins une fois un bénéfice pendant $n$ jours est $P_n = 1 - (0{,}42)^n$ ; il faut $n \\geq 11$ pour que $P_n \\geq 0{,}9999$.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p06_q6",
            "type": "fill_words",
            "prompt": "Un joueur de basket réussit chaque lancer avec la probabilité $0{,}35$, de façon indépendante. Sur $20$ lancers, l'espérance du nombre de lancers réussis est ___.",
            "options": [
              "$7$",
              "$0{,}35$",
              "$13$",
              "$20$"
            ],
            "correctAnswerIndex": 0,
            "wrongHints": [
              null,
              "$0{,}35$, c'est la probabilité de réussir un seul lancer. Il y en a $20$.",
              "$13$, c'est le nombre moyen de lancers ratés. On cherche les lancers réussis.",
              "$20$, c'est le nombre total de lancers. En moyenne, quelle part est réussie ?"
            ],
            "explanation": "Loi binomiale $\\mathcal{B}(20 ; 0{,}35)$ : $E = 20 \\times 0{,}35 = 7$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la loi binomiale",
          "stepTheme": "Retenir : relier la loi binomiale",
          "stepBadge": "Retenir : relier la loi binomiale",
          "paragraphText": "Le nombre de succès d'un schéma de Bernoulli suit une loi binomiale.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_maths_probabilites_l02_probabilite_p06_relier",
            "type": "match",
            "prompt": "Loi binomiale $\\mathcal{B}(n ; p)$ et fonction de répartition : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$P(X = k)$",
                "right": "$C_n^k p^k (1 - p)^{n-k}$"
              },
              {
                "left": "Espérance $E(X)$",
                "right": "$np$"
              },
              {
                "left": "Variance $V(X)$",
                "right": "$np(1 - p)$"
              },
              {
                "left": "Fonction de répartition $F(x)$",
                "right": "$P(X \\leq x)$"
              }
            ],
            "explanation": "Pour $n$ épreuves indépendantes de probabilité de succès $p$ : $P(X = k) = C_n^k p^k (1 - p)^{n-k}$, $E(X) = np$ et $V(X) = np(1 - p)$. La fonction de répartition est $F(x) = P(X \\leq x)$."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p06_q1",
          "type": "fill_words",
          "prompt": "On lance un dé cubique équilibré ; le succès est « obtenir $5$ ou $6$ ». La probabilité de succès est ___.",
          "options": [
            "$\\frac{1}{3}$",
            "$\\frac{1}{6}$",
            "$\\frac{1}{2}$",
            "$\\frac{2}{3}$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "$\\frac{1}{6}$, c'est pour une seule face. Combien de faces donnent un succès ici ?",
            "Il y a deux issues, succès ou échec, mais elles n'ont pas la même probabilité. Compte les faces favorables sur les six.",
            "$\\frac{2}{3}$, c'est la probabilité de l'échec : obtenir $1$, $2$, $3$ ou $4$."
          ],
          "explanation": "Deux faces favorables sur six : $\\frac{2}{6} = \\frac{1}{3}$."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p06_q2",
          "type": "mcq",
          "prompt": "On lance 4 fois un dé équilibré. Quelle est la probabilité d'obtenir exactement 3 fois le chiffre 6 ?",
          "options": [
            "$\\frac{5}{1296}$",
            "$\\frac{20}{1296}$",
            "$\\frac{4}{216}$",
            "$\\frac{3}{4}$"
          ],
          "correctAnswerIndex": 1,
          "wrongHints": [
            "C'est la probabilité d'une seule suite, par exemple $6$, $6$, $6$, puis autre chose. À combien de places peut se trouver le lancer raté ?",
            null,
            "Tu as bien compté les places et les trois $6$. Il manque le quatrième lancer, qui ne donne pas $6$ : quelle est sa probabilité ?",
            "$\\frac{3}{4}$, c'est la part de $6$ voulue, pas une probabilité. Utilise $C_n^k p^k (1-p)^{n-k}$ avec $n = 4$, $k = 3$ et $p = \\frac{1}{6}$."
          ],
          "explanation": "$P = C_4^3 (\\frac{1}{6})^3 (\\frac{5}{6}) = 4 \\times \\frac{5}{6^4} = \\frac{20}{1296}$."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p06_q3",
          "type": "mcq",
          "prompt": "Soit $X$ suivant la loi binomiale $\\mathcal{B}(10 ; \\frac{2}{5})$. Que valent $E(X)$ et $V(X)$ ?",
          "options": [
            "$E(X) = 4$ et $V(X) = \\frac{12}{5}$",
            "$E(X) = \\frac{12}{5}$ et $V(X) = 4$",
            "$E(X) = 10$ et $V(X) = \\frac{2}{5}$",
            "$E(X) = 4$ et $V(X) = \\frac{8}{5}$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "Les deux nombres sont justes, mais pas à leur place. Calcule $np$ : est-ce $E(X)$ ou $V(X)$ ?",
            "$10$ et $\\frac{2}{5}$ sont les paramètres $n$ et $p$ de la loi. Utilise $E(X) = np$ et $V(X) = np(1-p)$.",
            "L'espérance est juste. Pour la variance, on multiplie par $1 - p$, pas par $p$."
          ],
          "explanation": "$E(X) = np = 10 \\times \\frac{2}{5} = 4$ et $V(X) = np(1-p) = 10 \\times \\frac{2}{5} \\times \\frac{3}{5} = \\frac{12}{5}$."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p06_q4",
          "type": "true_false",
          "prompt": "On lance $4$ fois une pièce équilibrée. La probabilité d'obtenir exactement $2$ fois Face vaut $\\frac{1}{16}$.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Faux : $\\frac{1}{16}$ est la probabilité d'une seule suite. Il manque le coefficient $\\binom{4}{2} = 6$ : $6 \\times \\left(\\frac{1}{2}\\right)^2 \\times \\left(\\frac{1}{2}\\right)^2 = \\frac{6}{16} = \\frac{3}{8}$."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p06_q5",
          "type": "mcq",
          "prompt": "$X$ prend les valeurs $-2$, $0$, $3$ et $5$ avec les probabilités $0{,}1$ ; $0{,}4$ ; $0{,}3$ et $0{,}2$. Que vaut $F(4) = P(X \\leq 4)$ ?",
          "options": ["$0{,}5$","$0{,}8$","$0{,}3$","$1$"],
          "correctAnswerIndex": 1,
          "wrongHints": [
            "Tu as cumulé les probabilités de $-2$ et de $0$. Quelle autre valeur de $X$ est inférieure ou égale à $4$ ?",
            null,
            "$0{,}3$, c'est $P(X = 3)$ seulement. La fonction de répartition cumule toutes les valeurs inférieures ou égales à $4$.",
            "Tu as cumulé toutes les valeurs. $5$ est-il inférieur ou égal à $4$ ?"
          ],
          "explanation": "$F(4) = P(X = -2) + P(X = 0) + P(X = 3) = 0{,}1 + 0{,}4 + 0{,}3 = 0{,}8$ : on cumule les valeurs inférieures ou égales à $4$."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p06_q6",
          "type": "fill_words",
          "prompt": "Un joueur de basket réussit chaque lancer avec la probabilité $0{,}35$, de façon indépendante. Sur $20$ lancers, l'espérance du nombre de lancers réussis est ___.",
          "options": [
            "$7$",
            "$0{,}35$",
            "$13$",
            "$20$"
          ],
          "correctAnswerIndex": 0,
          "wrongHints": [
            null,
            "$0{,}35$, c'est la probabilité de réussir un seul lancer. Il y en a $20$.",
            "$13$, c'est le nombre moyen de lancers ratés. On cherche les lancers réussis.",
            "$20$, c'est le nombre total de lancers. En moyenne, quelle part est réussie ?"
          ],
          "explanation": "Loi binomiale $\\mathcal{B}(20 ; 0{,}35)$ : $E = 20 \\times 0{,}35 = 7$."
        },
        {
          "id": "terminale_c_maths_probabilites_l02_probabilite_p06_relier",
          "type": "match",
          "prompt": "Loi binomiale $\\mathcal{B}(n ; p)$ et fonction de répartition : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$P(X = k)$",
              "right": "$C_n^k p^k (1 - p)^{n-k}$"
            },
            {
              "left": "Espérance $E(X)$",
              "right": "$np$"
            },
            {
              "left": "Variance $V(X)$",
              "right": "$np(1 - p)$"
            },
            {
              "left": "Fonction de répartition $F(x)$",
              "right": "$P(X \\leq x)$"
            }
          ],
          "explanation": "Pour $n$ épreuves indépendantes de probabilité de succès $p$ : $P(X = k) = C_n^k p^k (1 - p)^{n-k}$, $E(X) = np$ et $V(X) = np(1 - p)$. La fonction de répartition est $F(x) = P(X \\leq x)$."
        }
      ]
    }
  ]
};
