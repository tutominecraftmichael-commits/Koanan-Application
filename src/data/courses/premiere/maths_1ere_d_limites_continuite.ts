import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Limites et continuité » (format v2 : mini-leçons de 5 à 8 étapes).
// Source : ecole-ci.org — « Limites et continuité » (document PDF officiel, Mathématiques 1ère D, lot P07)
export const MATHS_1ERE_D_L04_LIMITES_CONTINUITE: CurriculumChapter = {
  "id": "premiere_d_maths_numerique_l04_limites_continuite",
  "subjectId": "maths",
  "gradeLevel": "premiere_d",
  "alsoForGrades": [],
  "order": 4,
  "title": "Leçon 4 : Limites et continuité",
  "summary": "La leçon introduit la notion de limite d’une fonction en un point, définit la continuité en un point, présente les limites à gauche et à droite, puis les opérations sur les limites pour calculer des limites.",
  "contentVersion": 2,
  "source": "ecole-ci.org — « Limites et continuité » (document PDF officiel, Mathématiques 1ère D, lot P07)",
  "points": [
    {
      "id": "premiere_d_maths_numerique_l04_limites_continuite_p01",
      "order": 1,
      "title": "Notion de limite en un point",
      "summary": "Comprendre, à partir de la fonction carré, ce que signifie « $f(x)$ tend vers $4$ lorsque $x$ tend vers $2$ » et la notation de la limite.",
      "conceptExplanation": "Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = x^2$.\nOn constate par le calcul que lorsque l’on choisit « $x$ suffisamment proche de $2$ », on obtient « $f(x)$ suffisamment proche de $4$ ».\nOn dit alors que $f(x)$ tend vers $4$ lorsque $x$ tend vers $2$, ou bien que la limite, lorsque $x$ tend vers $2$, de $f(x)$ égale $4$. On dit aussi que $4$ est la limite de $f$ en $2$, et on note $\\lim_{x \\to 2} f(x) = 4$.\nRemarque de la leçon : on démontre et on admet que, lorsqu’une fonction admet une limite en $a$, cette limite est unique.",
      "keyRule": "Lis $\\lim_{x \\to a} f(x) = l$ ainsi : quand $x$ se rapproche de $a$, les valeurs $f(x)$ se rapprochent de $l$.",
      "formulas": [
        {
          "name": "Limite de la fonction carré en 2",
          "formula": "\\lim_{x \\to 2} x^2 = 4"
        }
      ],
      "workedExample": {
        "title": "La limite de $2x - 1$ en $5$",
        "statement": "Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = 2x - 1$. Parmi les affirmations $\\lim_{x \\to 5} f(x) = 8$, $\\lim_{x \\to 5} f(x) = 5$ et $\\lim_{x \\to 5} f(x) = 9$, laquelle est correcte ?",
        "methodSteps": [
          "On remplace $x$ par $5$ dans l’expression de $f$ : $2 \\times 5 - 1$.",
          "On obtient $10 - 1 = 9$.",
          "On compare aux affirmations proposées : $8$ est faux, $5$ est faux, $9$ est vrai."
        ],
        "conclusion": "$\\lim_{x \\to 5} f(x) = 9$ : c’est la troisième affirmation qui est correcte."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Tendre vers une limite",
          "stepTheme": "Tendre vers une limite",
          "stepBadge": "Tendre vers une limite",
          "paragraphText": "• Notion de limite : pour $f(x) = x^2$, lorsque l’on choisit $x$ suffisamment proche de $2$, on obtient $f(x)$ suffisamment proche de $4$.\nOn dit que $f(x)$ tend vers $4$ lorsque $x$ tend vers $2$.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p01_q1",
            "type": "mcq",
            "prompt": "Pour la fonction définie par $f(x) = x^2$, que vaut $\\lim_{x \\to 2} f(x)$ ?",
            "options": [
              "$2$",
              "$4$",
              "$8$",
              "$16$"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Quand $x$ est suffisamment proche de $2$, $x^2$ est suffisamment proche de $4$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "La notation de la limite",
          "stepTheme": "La notation de la limite",
          "stepBadge": "La notation de la limite",
          "paragraphText": "• Notation : la limite, lorsque $x$ tend vers $2$, de $f(x)$ égale $4$ s’écrit $\\lim_{x \\to 2} f(x) = 4$.\nOn dit aussi que $4$ est la limite de $f$ en $2$.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p01_q2",
            "type": "mcq",
            "prompt": "Que signifie l’écriture $\\lim_{x \\to 2} f(x) = 4$ pour $f(x) = x^2$ ?",
            "options": [
              "Que $f(2)$ n’existe pas",
              "Que $x$ vaut $4$",
              "Que $f(x)$ tend vers $4$ lorsque $x$ tend vers $2$",
              "Que $f(x)$ vaut $2$"
            ],
            "correctAnswerIndex": 2,
            "explanation": "C’est la lecture de la notation : $f(x)$ se rapproche de $4$ quand $x$ se rapproche de $2$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "methode",
          "stepTitle": "Vérifier une limite par le calcul",
          "stepTheme": "Vérifier une limite par le calcul",
          "stepBadge": "Vérifier une limite par le calcul",
          "paragraphText": "• Méthode : pour $f(x) = 2x - 1$, on calcule la valeur visée en remplaçant $x$ par $5$.\nOn obtient $2 \\times 5 - 1 = 9$, ce qui départage les affirmations proposées.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p01_q3",
            "type": "mcq",
            "prompt": "Pour $f(x) = 2x - 1$, que vaut $\\lim_{x \\to 5} f(x)$ ?",
            "options": [
              "$8$",
              "$5$",
              "$11$",
              "$9$"
            ],
            "correctAnswerIndex": 3,
            "explanation": "La fonction affine $2x - 1$ est continue : on remplace $x$ par $5$, $2 \\times 5 - 1 = 9$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Des valeurs plausibles mais fausses",
          "stepTheme": "Des valeurs plausibles mais fausses",
          "stepBadge": "Des valeurs plausibles mais fausses",
          "paragraphText": "• Piège : les valeurs $8$ et $5$ peuvent sembler plausibles pour la limite de $2x - 1$ en $5$, mais elles sont fausses.\nSeule la valeur $9$, obtenue par le calcul, est correcte.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p01_q4",
            "type": "mcq",
            "prompt": "L’affirmation $\\lim_{x \\to 5} (2x - 1) = 8$ est-elle correcte ?",
            "options": [
              "Non, la limite vaut $9$",
              "Oui, elle vaut $8$",
              "Non, la limite vaut $5$",
              "Non, la limite vaut $10$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "L’affirmation est fausse : $2 \\times 5 - 1 = 9$, et non $8$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "La fonction carré autour de 2",
          "stepTheme": "La fonction carré autour de 2",
          "stepBadge": "La fonction carré autour de 2",
          "paragraphText": "• Exemple de la leçon : plus $x$ est choisi proche de $2$, plus $x^2$ est proche de $4$.\nC’est ce comportement qui fonde la notion de limite en un point.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p01_q5",
            "type": "mcq",
            "prompt": "Si $x$ est très proche de $2$, alors $x^2$ est très proche de :",
            "options": [
              "$2$",
              "$6$",
              "$4$",
              "$8$"
            ],
            "correctAnswerIndex": 2,
            "explanation": "C’est le constat de départ de la leçon : $x$ proche de $2$ donne $x^2$ proche de $4$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepTitle": "L’unicité de la limite",
          "stepTheme": "L’unicité de la limite",
          "stepBadge": "L’unicité de la limite",
          "paragraphText": "• Remarque de la leçon : on démontre et on admet que, lorsqu’une fonction admet une limite en $a$, cette limite est unique.\nUne fonction ne peut donc pas tendre vers deux valeurs différentes au même point.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p01_q6",
            "type": "mcq",
            "prompt": "Une fonction peut-elle admettre deux limites différentes en un même point $a$ ?",
            "options": [
              "Oui, une à gauche et une à droite seulement",
              "Non, lorsqu’elle existe, la limite en $a$ est unique",
              "Oui, si elle est définie en $a$",
              "Oui, deux limites au maximum"
            ],
            "correctAnswerIndex": 1,
            "explanation": "C’est la remarque admise dans la leçon : la limite en un point, si elle existe, est unique."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier limites en un point et valeurs",
          "stepTheme": "Retenir : relier limites en un point et valeurs",
          "stepBadge": "Retenir : relier limites en un point et valeurs",
          "paragraphText": "Quand $x$ se rapproche de $a$, on regarde de quoi se rapprochent les valeurs $f(x)$.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p01_relier",
            "type": "match",
            "prompt": "Limites en un point des fonctions $x \\mapsto x^2$ et $x \\mapsto 2x - 1$ : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$\\lim_{x \\to 2} x^2$",
                "right": "$4$"
              },
              {
                "left": "$\\lim_{x \\to 5} (2x - 1)$",
                "right": "$9$"
              },
              {
                "left": "$8$ ou $5$ pour $2x - 1$ en $5$",
                "right": "Valeurs plausibles mais fausses"
              },
              {
                "left": "Limite d'une fonction en $a$, si elle existe",
                "right": "Unique"
              }
            ],
            "explanation": "Plus $x$ est proche de $2$, plus $x^2$ est proche de $4$. Pour $2x - 1$ en $5$ : $2 \\times 5 - 1 = 9$, pas $8$ ni $5$. Une fonction ne peut pas tendre vers deux valeurs différentes au même point."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p01_q1",
          "type": "mcq",
          "prompt": "Pour la fonction définie par $f(x) = x^2$, que vaut $\\lim_{x \\to 2} f(x)$ ?",
          "options": [
            "$2$",
            "$4$",
            "$8$",
            "$16$"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Quand $x$ est suffisamment proche de $2$, $x^2$ est suffisamment proche de $4$."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p01_q2",
          "type": "mcq",
          "prompt": "Que signifie l’écriture $\\lim_{x \\to 2} f(x) = 4$ pour $f(x) = x^2$ ?",
          "options": [
            "Que $f(2)$ n’existe pas",
            "Que $x$ vaut $4$",
            "Que $f(x)$ tend vers $4$ lorsque $x$ tend vers $2$",
            "Que $f(x)$ vaut $2$"
          ],
          "correctAnswerIndex": 2,
          "explanation": "C’est la lecture de la notation : $f(x)$ se rapproche de $4$ quand $x$ se rapproche de $2$."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p01_q3",
          "type": "mcq",
          "prompt": "Pour $f(x) = 2x - 1$, que vaut $\\lim_{x \\to 5} f(x)$ ?",
          "options": [
            "$8$",
            "$5$",
            "$11$",
            "$9$"
          ],
          "correctAnswerIndex": 3,
          "explanation": "La fonction affine $2x - 1$ est continue : on remplace $x$ par $5$, $2 \\times 5 - 1 = 9$."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p01_q4",
          "type": "mcq",
          "prompt": "L’affirmation $\\lim_{x \\to 5} (2x - 1) = 8$ est-elle correcte ?",
          "options": [
            "Non, la limite vaut $9$",
            "Oui, elle vaut $8$",
            "Non, la limite vaut $5$",
            "Non, la limite vaut $10$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "L’affirmation est fausse : $2 \\times 5 - 1 = 9$, et non $8$."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p01_q5",
          "type": "mcq",
          "prompt": "Si $x$ est très proche de $2$, alors $x^2$ est très proche de :",
          "options": [
            "$2$",
            "$6$",
            "$4$",
            "$8$"
          ],
          "correctAnswerIndex": 2,
          "explanation": "C’est le constat de départ de la leçon : $x$ proche de $2$ donne $x^2$ proche de $4$."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p01_q6",
          "type": "mcq",
          "prompt": "Une fonction peut-elle admettre deux limites différentes en un même point $a$ ?",
          "options": [
            "Oui, une à gauche et une à droite seulement",
            "Non, lorsqu’elle existe, la limite en $a$ est unique",
            "Oui, si elle est définie en $a$",
            "Oui, deux limites au maximum"
          ],
          "correctAnswerIndex": 1,
          "explanation": "C’est la remarque admise dans la leçon : la limite en un point, si elle existe, est unique."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p01_relier",
          "type": "match",
          "prompt": "Limites en un point des fonctions $x \\mapsto x^2$ et $x \\mapsto 2x - 1$ : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$\\lim_{x \\to 2} x^2$",
              "right": "$4$"
            },
            {
              "left": "$\\lim_{x \\to 5} (2x - 1)$",
              "right": "$9$"
            },
            {
              "left": "$8$ ou $5$ pour $2x - 1$ en $5$",
              "right": "Valeurs plausibles mais fausses"
            },
            {
              "left": "Limite d'une fonction en $a$, si elle existe",
              "right": "Unique"
            }
          ],
          "explanation": "Plus $x$ est proche de $2$, plus $x^2$ est proche de $4$. Pour $2x - 1$ en $5$ : $2 \\times 5 - 1 = 9$, pas $8$ ni $5$. Une fonction ne peut pas tendre vers deux valeurs différentes au même point."
        }
      ]
    },
    {
      "id": "premiere_d_maths_numerique_l04_limites_continuite_p02",
      "order": 2,
      "title": "Notion de continuité en un point",
      "summary": "Définir la continuité en un point $a$ par l’égalité entre la limite en $a$ et l’image $f(a)$.",
      "conceptExplanation": "Propriété : soit $f$ une fonction définie en $a$. Si $f$ admet une limite en $a$, alors $\\lim_{x \\to a} f(x) = f(a)$.\nDéfinition : soit $f$ une fonction et $a$ un élément de l’ensemble de définition de $f$. On dit que la fonction $f$ est continue en $a$ lorsque $f$ admet une limite en $a$, c’est-à-dire lorsque $\\lim_{x \\to a} f(x) = f(a)$.\nExemple : la fonction inverse $x \\mapsto \\frac{1}{x}$, définie sur $\\mathbb{R}^*$, est continue en $2$ car elle est définie en $2$ et sa limite en $2$ égale son image en $2$ ; elle n’est pas continue en $0$ car elle n’est pas définie en $0$.\nRemarque : pour qu’une fonction $f$ soit continue en $a$, il est nécessaire qu’elle soit définie en $a$. Sur un graphique, la courbe d’une fonction continue en $a$ passe par le point d’abscisse $a$ sans rupture en ce point.",
      "keyRule": "Continuité en $a$ égale : $f$ définie en $a$ et limite en $a$ égale à $f(a)$ ; sans image en $a$, pas de continuité.",
      "formulas": [
        {
          "name": "Continuité en a",
          "formula": "\\lim_{x \\to a} f(x) = f(a)",
          "note": "$f$ doit être définie en $a$."
        }
      ],
      "workedExample": {
        "title": "La continuité de $x^2 + 3$ en $2$",
        "statement": "La fonction $f$ de $\\mathbb{R}$ vers $\\mathbb{R}$ est définie par $f(x) = x^2 + 3$. Étudie la continuité de $f$ en $2$.",
        "methodSteps": [
          "La fonction $f$ est une fonction polynôme, définie sur $\\mathbb{R}$ : elle est en particulier définie en $2$.",
          "On calcule $\\lim_{x \\to 2} f(x) = 2^2 + 3 = 7$.",
          "On calcule $f(2) = 2^2 + 3 = 7$."
        ],
        "conclusion": "Comme $\\lim_{x \\to 2} f(x) = f(2)$, la fonction $f$ est continue en $2$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La définition de la continuité en a",
          "stepTheme": "La définition de la continuité en a",
          "stepBadge": "La définition de la continuité en a",
          "paragraphText": "• Définition : soit $a$ un élément de l’ensemble de définition de $f$ ; $f$ est continue en $a$ lorsque $f$ admet une limite en $a$.\nCela signifie que $\\lim_{x \\to a} f(x) = f(a)$.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p02_q1",
            "type": "mcq",
            "prompt": "$f$ est continue en $a$ signifie que :",
            "options": [
              "$f(a) = 0$",
              "$\\lim_{x \\to a} f(x) = f(a)$",
              "$f$ est définie partout",
              "$\\lim_{x \\to a} f(x)$ n’existe pas"
            ],
            "correctAnswerIndex": 1,
            "explanation": "C’est la définition de la leçon : la limite en $a$ égale l’image $f(a)$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "La propriété fondamentale",
          "stepTheme": "La propriété fondamentale",
          "stepBadge": "La propriété fondamentale",
          "paragraphText": "• Propriété : soit $f$ une fonction définie en $a$ ; si $f$ admet une limite en $a$, alors $\\lim_{x \\to a} f(x) = f(a)$.\nLa limite d’une fonction définie en $a$ ne peut donc être que son image en $a$.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p02_q2",
            "type": "mcq",
            "prompt": "Si $f$, définie en $a$, admet une limite en $a$, cette limite est nécessairement :",
            "options": [
              "Un nombre différent de $f(a)$",
              "Égale à $a$",
              "Égale à $f(a)$",
              "Égale à $0$"
            ],
            "correctAnswerIndex": 2,
            "explanation": "C’est la propriété énoncée au début de la partie sur la continuité."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "Continue en 2, pas continue en 0",
          "stepTheme": "Continue en 2, pas continue en 0",
          "stepBadge": "Continue en 2, pas continue en 0",
          "paragraphText": "• Exemple de la leçon : une fonction définie sur $\\mathbb{R}^*$ est continue en $2$ car elle est définie en $2$ et sa limite en $2$ égale $f(2)$.\nElle n’est pas continue en $0$ car elle n’est pas définie en $0$.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p02_q3",
            "type": "mcq",
            "prompt": "Une fonction $f$ est définie sur $\\mathbb{R}^*$ (tous les réels sauf $0$). Pourquoi $f$ n’est-elle pas continue en $0$ ?",
            "options": [
              "Parce que sa limite en $0$ vaut $2$",
              "Parce que $0$ est trop petit",
              "Parce que sa courbe est morcelée",
              "Parce qu’elle n’est pas définie en $0$"
            ],
            "correctAnswerIndex": 3,
            "explanation": "L’ensemble de définition est $\\mathbb{R}^*$ : $f(0)$ n’existe pas, donc pas de continuité en $0$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Être définie en a est nécessaire",
          "stepTheme": "Être définie en a est nécessaire",
          "stepBadge": "Être définie en a est nécessaire",
          "paragraphText": "• Exemple : pour la fonction inverse $x \\mapsto \\frac{1}{x}$, définie sur $\\mathbb{R}^*$, l’égalité $\\lim_{x \\to 0} f(x) = f(0)$ n’a pas de sens, car $f(0)$ n’existe pas, et la fonction n’admet pas de limite en $0$.\nEn revanche, elle admet une limite en $-2$, point de son ensemble de définition.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p02_q4",
            "type": "mcq",
            "prompt": "La fonction inverse $f : x \\mapsto \\frac{1}{x}$ est définie sur $\\mathbb{R}^*$. Admet-elle une limite en $0$ ?",
            "options": [
              "Non, elle n’admet pas de limite en $0$",
              "Oui, et cette limite vaut $f(0)$",
              "Oui, et cette limite vaut $0$",
              "Oui, car elle admet une limite en $-2$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$f$ n’est pas définie en $0$ et ses valeurs deviennent infiniment grandes près de $0$ : elle n’admet pas de limite (finie) en $0$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "methode",
          "stepTitle": "Lire la continuité sur un graphique",
          "stepTheme": "Lire la continuité sur un graphique",
          "stepBadge": "Lire la continuité sur un graphique",
          "paragraphText": "• Lecture graphique : la courbe d’une fonction continue en $a$ passe par le point d’abscisse $a$ sans rupture en ce point.\nSi la courbe fait un saut, ou si le point d’abscisse $a$ manque, la fonction n’est pas continue en $a$.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p02_q5",
            "type": "mcq",
            "prompt": "Sur un graphique, à quoi reconnaît-on qu’une fonction est continue en $a$ ?",
            "options": [
              "La courbe présente un saut au point d’abscisse $a$",
              "La courbe passe par le point d’abscisse $a$ sans rupture en ce point",
              "La courbe s’arrête juste avant le point d’abscisse $a$",
              "Il suffit que la courbe existe à gauche de $a$"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Une fonction continue en $a$ a une courbe qui passe par le point d’abscisse $a$ sans saut ni trou."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Une courbe morcelée en deux parties",
          "stepTheme": "Une courbe morcelée en deux parties",
          "stepBadge": "Une courbe morcelée en deux parties",
          "paragraphText": "• Exemple : la fonction définie par $f(x) = x^2$ si $x \\in ]-\\infty ; 1]$ et $f(x) = x + 2$ si $x \\in ]1 ; +\\infty[$ a une courbe morcelée en deux parties au point d’abscisse $1$.\nEn $1$, la première expression donne $f(1) = 1$ alors que la seconde donnerait $3$ : c’est cette particularité que la continuité permet d’expliquer.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p02_q6",
            "type": "mcq",
            "prompt": "La fonction $f$ est définie par $f(x) = x^2$ si $x \\leq 1$ et $f(x) = x + 2$ si $x > 1$. Que vaut $f(1)$ ?",
            "options": [
              "$3$",
              "$2$",
              "$1$",
              "$0$"
            ],
            "correctAnswerIndex": 2,
            "explanation": "En $1$, c’est la première expression qui s’applique : $f(1) = 1^2 = 1$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier continuité en un point et exemples",
          "stepTheme": "Retenir : relier continuité en un point et exemples",
          "stepBadge": "Retenir : relier continuité en un point et exemples",
          "paragraphText": "Pour être continue en $a$, une fonction doit d'abord y être définie.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p02_relier",
            "type": "match",
            "prompt": "Continuité d'une fonction $f$ en un point $a$, avec la fonction inverse et une fonction définie par morceaux : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$f$ continue en $a$",
                "right": "$\\lim_{x \\to a} f(x) = f(a)$"
              },
              {
                "left": "$x \\mapsto \\frac{1}{x}$ en $0$",
                "right": "Non définie en $0$, donc pas continue"
              },
              {
                "left": "Courbe sans rupture au point d'abscisse $a$",
                "right": "Lecture graphique de la continuité"
              },
              {
                "left": "$x^2$ si $x \\leq 1$, $x + 2$ si $x > 1$",
                "right": "$f(1) = 1$ mais $3$ juste à droite"
              }
            ],
            "explanation": "$f$ est continue en $a$ si elle y est définie et si sa limite en $a$ vaut $f(a)$. La fonction inverse n'a pas d'image en $0$. La fonction par morceaux vaut $1$ en $1$ alors que $x + 2$ donnerait $3$ : sa courbe est morcelée en $1$."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p02_q1",
          "type": "mcq",
          "prompt": "$f$ est continue en $a$ signifie que :",
          "options": [
            "$f(a) = 0$",
            "$\\lim_{x \\to a} f(x) = f(a)$",
            "$f$ est définie partout",
            "$\\lim_{x \\to a} f(x)$ n’existe pas"
          ],
          "correctAnswerIndex": 1,
          "explanation": "C’est la définition de la leçon : la limite en $a$ égale l’image $f(a)$."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p02_q2",
          "type": "mcq",
          "prompt": "Si $f$, définie en $a$, admet une limite en $a$, cette limite est nécessairement :",
          "options": [
            "Un nombre différent de $f(a)$",
            "Égale à $a$",
            "Égale à $f(a)$",
            "Égale à $0$"
          ],
          "correctAnswerIndex": 2,
          "explanation": "C’est la propriété énoncée au début de la partie sur la continuité."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p02_q3",
          "type": "mcq",
          "prompt": "Une fonction $f$ est définie sur $\\mathbb{R}^*$ (tous les réels sauf $0$). Pourquoi $f$ n’est-elle pas continue en $0$ ?",
          "options": [
            "Parce que sa limite en $0$ vaut $2$",
            "Parce que $0$ est trop petit",
            "Parce que sa courbe est morcelée",
            "Parce qu’elle n’est pas définie en $0$"
          ],
          "correctAnswerIndex": 3,
          "explanation": "L’ensemble de définition est $\\mathbb{R}^*$ : $f(0)$ n’existe pas, donc pas de continuité en $0$."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p02_q4",
          "type": "mcq",
          "prompt": "La fonction inverse $f : x \\mapsto \\frac{1}{x}$ est définie sur $\\mathbb{R}^*$. Admet-elle une limite en $0$ ?",
          "options": [
            "Non, elle n’admet pas de limite en $0$",
            "Oui, et cette limite vaut $f(0)$",
            "Oui, et cette limite vaut $0$",
            "Oui, car elle admet une limite en $-2$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$f$ n’est pas définie en $0$ et ses valeurs deviennent infiniment grandes près de $0$ : elle n’admet pas de limite (finie) en $0$."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p02_q5",
          "type": "mcq",
          "prompt": "Sur un graphique, à quoi reconnaît-on qu’une fonction est continue en $a$ ?",
          "options": [
            "La courbe présente un saut au point d’abscisse $a$",
            "La courbe passe par le point d’abscisse $a$ sans rupture en ce point",
            "La courbe s’arrête juste avant le point d’abscisse $a$",
            "Il suffit que la courbe existe à gauche de $a$"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Une fonction continue en $a$ a une courbe qui passe par le point d’abscisse $a$ sans saut ni trou."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p02_q6",
          "type": "mcq",
          "prompt": "La fonction $f$ est définie par $f(x) = x^2$ si $x \\leq 1$ et $f(x) = x + 2$ si $x > 1$. Que vaut $f(1)$ ?",
          "options": [
            "$3$",
            "$2$",
            "$1$",
            "$0$"
          ],
          "correctAnswerIndex": 2,
          "explanation": "En $1$, c’est la première expression qui s’applique : $f(1) = 1^2 = 1$."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p02_relier",
          "type": "match",
          "prompt": "Continuité d'une fonction $f$ en un point $a$, avec la fonction inverse et une fonction définie par morceaux : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$f$ continue en $a$",
              "right": "$\\lim_{x \\to a} f(x) = f(a)$"
            },
            {
              "left": "$x \\mapsto \\frac{1}{x}$ en $0$",
              "right": "Non définie en $0$, donc pas continue"
            },
            {
              "left": "Courbe sans rupture au point d'abscisse $a$",
              "right": "Lecture graphique de la continuité"
            },
            {
              "left": "$x^2$ si $x \\leq 1$, $x + 2$ si $x > 1$",
              "right": "$f(1) = 1$ mais $3$ juste à droite"
            }
          ],
          "explanation": "$f$ est continue en $a$ si elle y est définie et si sa limite en $a$ vaut $f(a)$. La fonction inverse n'a pas d'image en $0$. La fonction par morceaux vaut $1$ en $1$ alors que $x + 2$ donnerait $3$ : sa courbe est morcelée en $1$."
        }
      ]
    },
    {
      "id": "premiere_d_maths_numerique_l04_limites_continuite_p03",
      "order": 3,
      "title": "Continuité des fonctions élémentaires et opérations",
      "summary": "Utiliser la continuité des fonctions élémentaires et celle des sommes, produits, quotients et racines carrées de fonctions continues.",
      "conceptExplanation": "Propriété 1 : les fonctions élémentaires définies respectivement par $x \\mapsto c$ ($c \\in \\mathbb{R}$), $x \\mapsto x^n$ ($n \\in \\mathbb{N}^*$), $x \\mapsto \\frac{1}{x}$, $x \\mapsto \\sqrt{x}$, $x \\mapsto |x|$, $x \\mapsto \\cos x$ et $x \\mapsto \\sin x$ sont continues en tout élément $a$ de leurs ensembles de définition respectifs.\nPropriété 2 : $f$ et $g$ étant deux fonctions continues en $a$, les fonctions $f + g$, $fg$, $kf$ ($k \\in \\mathbb{R}$) et $|f|$ sont continues en $a$ ; si $g$ ne s’annule pas en $a$, alors les fonctions $\\frac{1}{g}$ et $\\frac{f}{g}$ sont continues en $a$ ; si $f$ est positive, alors la fonction $\\sqrt{f}$ est continue en $a$.\nRemarque : toute fonction qui est somme, produit ou quotient de fonctions élémentaires est continue en tout élément de son ensemble de définition.",
      "keyRule": "Une fonction élémentaire est continue en tout point de son ensemble de définition : sa limite en $a$ est donc simplement son image en $a$.",
      "formulas": [
        {
          "name": "Limite d’une racine carrée élémentaire",
          "formula": "\\lim_{x \\to 49} \\sqrt{x} = \\sqrt{49} = 7"
        },
        {
          "name": "Continuité d’un quotient",
          "formula": "\\frac{f}{g}",
          "note": "Continue en $a$ si $f$ et $g$ sont continues en $a$ et si $g(a) \\neq 0$."
        }
      ],
      "workedExample": {
        "title": "Les limites des fonctions élémentaires",
        "statement": "Complète les égalités suivantes : $\\lim_{x \\to 15} \\cos x$, $\\lim_{x \\to -3} x^2$, $\\lim_{x \\to 49} \\sqrt{x}$, $\\lim_{x \\to -1{,}8} |x|$ et $\\lim_{x \\to 3} \\frac{1}{x}$.",
        "methodSteps": [
          "Les fonctions élémentaires sont continues en tout élément de leur ensemble de définition : chaque limite est l’image du point.",
          "$\\lim_{x \\to 15} \\cos x = \\cos(15)$ et $\\lim_{x \\to -3} x^2 = (-3)^2 = 9$.",
          "$\\lim_{x \\to 49} \\sqrt{x} = \\sqrt{49} = 7$ et $\\lim_{x \\to -1{,}8} |x| = |-1{,}8| = 1{,}8$.",
          "$\\lim_{x \\to 3} \\frac{1}{x} = \\frac{1}{3}$."
        ],
        "conclusion": "Pour une fonction élémentaire, calculer la limite en $a$ revient à calculer l’image de $a$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Les fonctions élémentaires sont continues",
          "stepTheme": "Les fonctions élémentaires sont continues",
          "stepBadge": "Les fonctions élémentaires sont continues",
          "paragraphText": "• Propriété 1 : les fonctions $x \\mapsto c$, $x \\mapsto x^n$, $x \\mapsto \\frac{1}{x}$, $x \\mapsto \\sqrt{x}$, $x \\mapsto |x|$, $x \\mapsto \\cos x$ et $x \\mapsto \\sin x$ sont continues en tout élément de leurs ensembles de définition respectifs.\nC’est ce qui permet de calculer leurs limites par simple substitution.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p03_q1",
            "type": "mcq",
            "prompt": "Que vaut $\\lim_{x \\to 49} \\sqrt{x}$ ?",
            "options": [
              "$49$",
              "$7$",
              "$24{,}5$",
              "$98$"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La fonction racine carrée est élémentaire et continue en $49$ : $\\sqrt{49} = 7$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "Trois limites élémentaires",
          "stepTheme": "Trois limites élémentaires",
          "stepBadge": "Trois limites élémentaires",
          "paragraphText": "• Exemples : $\\lim_{x \\to -3} x^2 = 9$, $\\lim_{x \\to -1{,}8} |x| = 1{,}8$ et $\\lim_{x \\to 3} \\frac{1}{x} = \\frac{1}{3}$.\nChaque fois, la limite est l’image du point par la fonction élémentaire.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p03_q2",
            "type": "mcq",
            "prompt": "Que vaut $\\lim_{x \\to -3} x^2$ ?",
            "options": [
              "$-9$",
              "$-3$",
              "$9$",
              "$6$"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La fonction carré est continue en $-3$ : $(-3)^2 = 9$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Somme, produit et multiple de fonctions continues",
          "stepTheme": "Somme, produit et multiple de fonctions continues",
          "stepBadge": "Somme, produit et multiple de fonctions continues",
          "paragraphText": "• Propriété 2 : si $f$ et $g$ sont continues en $a$, alors $f + g$, $fg$, $kf$ (pour $k \\in \\mathbb{R}$) et $|f|$ sont continues en $a$.\nLa continuité se transmet donc aux opérations usuelles.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p03_q3",
            "type": "mcq",
            "prompt": "Si $f$ et $g$ sont continues en $a$, laquelle de ces fonctions est nécessairement continue en $a$ ?",
            "options": [
              "La fonction $f + g$",
              "Une fonction quelconque",
              "La fonction qui vaut $f(a)$ partout sauf en $a$",
              "Aucune autre fonction"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La propriété 2 cite la somme, le produit, les multiples $kf$ et la valeur absolue $|f|$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Quotient et racine carrée de fonctions continues",
          "stepTheme": "Quotient et racine carrée de fonctions continues",
          "stepBadge": "Quotient et racine carrée de fonctions continues",
          "paragraphText": "• Propriété 2 (suite) : si $g$ ne s’annule pas en $a$, alors $\\frac{1}{g}$ et $\\frac{f}{g}$ sont continues en $a$.\nSi $f$ est positive, alors $\\sqrt{f}$ est continue en $a$.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p03_q4",
            "type": "mcq",
            "prompt": "Quelle condition sur $g$ permet d’affirmer que $\\frac{f}{g}$ est continue en $a$ ?",
            "options": [
              "$g$ s’annule en $a$",
              "$g$ est négative en $a$",
              "$g$ est un polynôme",
              "$g$ ne s’annule pas en $a$"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Le quotient exige un dénominateur non nul au point : $g(a) \\neq 0$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "methode",
          "stepTitle": "Justifier que $f^2$, $f - g$ et $4f$ sont continues en $5$",
          "stepTheme": "Justifier que $f^2$, $f - g$ et $4f$ sont continues en $5$",
          "stepBadge": "Justifier que $f^2$, $f - g$ et $4f$ sont continues en $5$",
          "paragraphText": "• Exemple : $f$ et $g$ sont continues en $5$ ; $f^2$ est le produit $f \\times f$, donc continue en $5$.\n$-g$ est continue en $5$, donc $f - g = f + (-g)$ est continue en $5$, et $4f$ est continue en $5$ comme multiple de $f$.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p03_q5",
            "type": "mcq",
            "prompt": "Les fonctions $f$ et $g$ sont continues en $5$. Pourquoi $f^2$ est-elle continue en $5$ ?",
            "options": [
              "Parce que $5$ est impair",
              "Parce que $f^2$ est le produit de $f$ par $f$, deux fonctions continues en $5$",
              "Parce que toute fonction est continue en $5$",
              "Parce que $g$ est continue en $5$"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le produit de deux fonctions continues en un point est continu en ce point : $f^2 = f \\times f$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Le quotient exige un dénominateur non nul",
          "stepTheme": "Le quotient exige un dénominateur non nul",
          "stepBadge": "Le quotient exige un dénominateur non nul",
          "paragraphText": "• Piège : la propriété du quotient ne s’applique que si $g$ ne s’annule pas en $a$.\nSi $g(a) = 0$, le quotient n’est même pas défini en $a$ : on ne peut pas conclure à sa continuité en $a$.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p03_q6",
            "type": "mcq",
            "prompt": "Si $g$ est continue en $a$ avec $g(a) = 0$, peut-on affirmer que le quotient de $f$ par $g$ est continu en $a$ ?",
            "options": [
              "Oui, toujours",
              "Oui, si $f$ est continue en $a$",
              "Non, car le quotient n’est pas défini en $a$",
              "Oui, si $f(a) = 0$ aussi"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Sans la condition $g(a) \\neq 0$, la propriété 2 ne s’applique pas au quotient."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier fonctions élémentaires et limites par substitution",
          "stepTheme": "Retenir : relier fonctions élémentaires et limites par substitution",
          "stepBadge": "Retenir : relier fonctions élémentaires et limites par substitution",
          "paragraphText": "Une fonction élémentaire est continue sur son ensemble de définition : sa limite y est son image.\nAvant de continuer, vérifie que tu sais relier chaque limite à sa valeur, de tête.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p03_relier",
            "type": "match",
            "prompt": "Fonctions élémentaires continues sur leur ensemble de définition, et opérations sur des fonctions $f$ et $g$ continues en $a$ : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$\\lim_{x \\to 49} \\sqrt{x}$",
                "right": "$7$"
              },
              {
                "left": "$\\lim_{x \\to -1{,}8} |x|$",
                "right": "$1{,}8$"
              },
              {
                "left": "$\\lim_{x \\to 3} \\frac{1}{x}$",
                "right": "$\\frac{1}{3}$"
              },
              {
                "left": "$\\frac{f}{g}$ quand $g(a) = 0$",
                "right": "Pas de conclusion de continuité"
              }
            ],
            "explanation": "Par substitution : $\\sqrt{49} = 7$, $|-1{,}8| = 1{,}8$, $\\frac{1}{3}$. Sommes, produits, multiples et valeurs absolues de fonctions continues sont continus ; le quotient exige $g(a) \\neq 0$."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p03_q1",
          "type": "mcq",
          "prompt": "Que vaut $\\lim_{x \\to 49} \\sqrt{x}$ ?",
          "options": [
            "$49$",
            "$7$",
            "$24{,}5$",
            "$98$"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La fonction racine carrée est élémentaire et continue en $49$ : $\\sqrt{49} = 7$."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p03_q2",
          "type": "mcq",
          "prompt": "Que vaut $\\lim_{x \\to -3} x^2$ ?",
          "options": [
            "$-9$",
            "$-3$",
            "$9$",
            "$6$"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La fonction carré est continue en $-3$ : $(-3)^2 = 9$."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p03_q3",
          "type": "mcq",
          "prompt": "Si $f$ et $g$ sont continues en $a$, laquelle de ces fonctions est nécessairement continue en $a$ ?",
          "options": [
            "La fonction $f + g$",
            "Une fonction quelconque",
            "La fonction qui vaut $f(a)$ partout sauf en $a$",
            "Aucune autre fonction"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La propriété 2 cite la somme, le produit, les multiples $kf$ et la valeur absolue $|f|$."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p03_q4",
          "type": "mcq",
          "prompt": "Quelle condition sur $g$ permet d’affirmer que $\\frac{f}{g}$ est continue en $a$ ?",
          "options": [
            "$g$ s’annule en $a$",
            "$g$ est négative en $a$",
            "$g$ est un polynôme",
            "$g$ ne s’annule pas en $a$"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Le quotient exige un dénominateur non nul au point : $g(a) \\neq 0$."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p03_q5",
          "type": "mcq",
          "prompt": "Les fonctions $f$ et $g$ sont continues en $5$. Pourquoi $f^2$ est-elle continue en $5$ ?",
          "options": [
            "Parce que $5$ est impair",
            "Parce que $f^2$ est le produit de $f$ par $f$, deux fonctions continues en $5$",
            "Parce que toute fonction est continue en $5$",
            "Parce que $g$ est continue en $5$"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le produit de deux fonctions continues en un point est continu en ce point : $f^2 = f \\times f$."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p03_q6",
          "type": "mcq",
          "prompt": "Si $g$ est continue en $a$ avec $g(a) = 0$, peut-on affirmer que le quotient de $f$ par $g$ est continu en $a$ ?",
          "options": [
            "Oui, toujours",
            "Oui, si $f$ est continue en $a$",
            "Non, car le quotient n’est pas défini en $a$",
            "Oui, si $f(a) = 0$ aussi"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Sans la condition $g(a) \\neq 0$, la propriété 2 ne s’applique pas au quotient."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p03_relier",
          "type": "match",
          "prompt": "Fonctions élémentaires continues sur leur ensemble de définition, et opérations sur des fonctions $f$ et $g$ continues en $a$ : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$\\lim_{x \\to 49} \\sqrt{x}$",
              "right": "$7$"
            },
            {
              "left": "$\\lim_{x \\to -1{,}8} |x|$",
              "right": "$1{,}8$"
            },
            {
              "left": "$\\lim_{x \\to 3} \\frac{1}{x}$",
              "right": "$\\frac{1}{3}$"
            },
            {
              "left": "$\\frac{f}{g}$ quand $g(a) = 0$",
              "right": "Pas de conclusion de continuité"
            }
          ],
          "explanation": "Par substitution : $\\sqrt{49} = 7$, $|-1{,}8| = 1{,}8$, $\\frac{1}{3}$. Sommes, produits, multiples et valeurs absolues de fonctions continues sont continus ; le quotient exige $g(a) \\neq 0$."
        }
      ]
    },
    {
      "id": "premiere_d_maths_numerique_l04_limites_continuite_p04",
      "order": 4,
      "title": "Limites à gauche et à droite en un point",
      "summary": "Définir et noter les limites à gauche et à droite en $a$, et les calculer sur une fonction définie par morceaux.",
      "conceptExplanation": "Présentation : lorsqu’on choisit $x$ dans $]-\\infty ; a[$ et suffisamment proche de $a$, $f(x)$ est très proche d’un nombre $l$. On dit alors que $l$ est la limite de $f$ à gauche en $a$ et on note $\\lim_{x \\to a, x < a} f(x) = l$.\nLorsqu’on choisit $x$ dans $]a ; +\\infty[$ et suffisamment proche de $a$, $f(x)$ est très proche d’un nombre $l'$. On dit alors que $l'$ est la limite de $f$ à droite en $a$ et on note $\\lim_{x \\to a, x > a} f(x) = l'$.\nExemple : pour la fonction définie par $f(x) = x^2$ si $x \\in ]-\\infty ; 3]$ et $f(x) = 2x + 1$ si $x \\in ]3 ; +\\infty[$, la limite à gauche en $3$ vaut $9$ et la limite à droite en $3$ vaut $7$.",
      "keyRule": "À gauche, on approche $a$ avec des $x$ plus petits que $a$ ; à droite, avec des $x$ plus grands que $a$ : choisis l’expression valable du bon côté.",
      "formulas": [
        {
          "name": "Limite à gauche en a",
          "formula": "\\lim_{x \\to a, x < a} f(x) = l"
        },
        {
          "name": "Limite à droite en a",
          "formula": "\\lim_{x \\to a, x > a} f(x) = l'"
        }
      ],
      "workedExample": {
        "title": "Les limites latérales en $3$",
        "statement": "On considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = x^2$ si $x \\in ]-\\infty ; 3]$ et $f(x) = 2x + 1$ si $x \\in ]3 ; +\\infty[$. Détermine la limite de $f$ à gauche en $3$ et sa limite à droite en $3$.",
        "methodSteps": [
          "À gauche en $3$, on utilise l’expression $x^2$ : la limite vaut $3^2 = 9$.",
          "À droite en $3$, on utilise l’expression $2x + 1$ : la limite vaut $2 \\times 3 + 1 = 7$."
        ],
        "conclusion": "La limite à gauche en $3$ est $9$ et la limite à droite en $3$ est $7$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La limite à gauche en a",
          "stepTheme": "La limite à gauche en a",
          "stepBadge": "La limite à gauche en a",
          "paragraphText": "• Définition : lorsqu’on choisit $x$ dans $]-\\infty ; a[$ et suffisamment proche de $a$, $f(x)$ est très proche de $l$.\nOn dit que $l$ est la limite de $f$ à gauche en $a$.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p04_q1",
            "type": "mcq",
            "prompt": "Pour la limite à gauche en $a$, les valeurs de $x$ sont choisies :",
            "options": [
              "Dans $]a ; +\\infty[$",
              "Dans $]-\\infty ; a[$, donc plus petites que $a$",
              "Égales à $a$",
              "Très loin de $a$"
            ],
            "correctAnswerIndex": 1,
            "explanation": "À gauche signifie $x < a$ : on approche $a$ par des valeurs plus petites."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "La notation de la limite à droite",
          "stepTheme": "La notation de la limite à droite",
          "stepBadge": "La notation de la limite à droite",
          "paragraphText": "• Notation : la limite de $f$ à droite en $a$ se note avec la condition $x > a$ sous la limite.\nElle décrit le comportement de $f(x)$ quand $x$ approche $a$ par des valeurs plus grandes que $a$.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p04_q2",
            "type": "mcq",
            "prompt": "Comment se note la limite de $f$ à droite en $a$ ?",
            "options": [
              "$\\lim_{x \\to a, x < a} f(x)$",
              "$\\lim_{x \\to a} (f(x) + a)$",
              "$f(a)$",
              "$\\lim_{x \\to a, x > a} f(x)$"
            ],
            "correctAnswerIndex": 3,
            "explanation": "La condition $x > a$ indique qu’on approche $a$ par la droite."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "La limite à gauche en 3",
          "stepTheme": "La limite à gauche en 3",
          "stepBadge": "La limite à gauche en 3",
          "paragraphText": "• Exemple : à gauche en $3$, la fonction est donnée par $f(x) = x^2$.\nLa limite à gauche en $3$ vaut donc $3^2 = 9$.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p04_q3",
            "type": "mcq",
            "prompt": "La fonction $f$ est définie par $f(x) = x^2$ si $x \\leq 3$ et $f(x) = 2x + 1$ si $x > 3$. Que vaut sa limite à gauche en $3$ ?",
            "options": [
              "$9$",
              "$7$",
              "$3$",
              "$6$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Du côté gauche, on utilise $x^2$ : $3^2 = 9$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "La limite à droite en 3",
          "stepTheme": "La limite à droite en 3",
          "stepBadge": "La limite à droite en 3",
          "paragraphText": "• Exemple : à droite en $3$, la fonction est donnée par $f(x) = 2x + 1$.\nLa limite à droite en $3$ vaut donc $2 \\times 3 + 1 = 7$ : on écrit $\\lim_{x \\to 3, x > 3} f(x) = 7$.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p04_q4",
            "type": "mcq",
            "prompt": "La fonction $f$ est définie par $f(x) = x^2$ si $x \\leq 3$ et $f(x) = 2x + 1$ si $x > 3$. Que vaut sa limite à droite en $3$ ?",
            "options": [
              "$9$",
              "$3$",
              "$7$",
              "$5$"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Du côté droit, on utilise $2x + 1$ : $2 \\times 3 + 1 = 7$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Ne pas inverser les deux notations",
          "stepTheme": "Ne pas inverser les deux notations",
          "stepBadge": "Ne pas inverser les deux notations",
          "paragraphText": "• Piège : l’affirmation « la limite de $f$ à gauche en $3$ se note avec la condition $x > 3$ » est fausse.\nLe signe sous la limite indique le côté d’approche : $x < a$ pour la gauche, $x > a$ pour la droite.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p04_q5",
            "type": "mcq",
            "prompt": "L’affirmation « la limite à gauche en $3$ se note $\\lim_{x \\to 3, x > 3} f(x)$ » est :",
            "options": [
              "Vraie",
              "Vraie seulement à droite",
              "Vraie si $f$ est continue",
              "Fausse, la limite à gauche utilise la condition $x < 3$"
            ],
            "correctAnswerIndex": 3,
            "explanation": "La condition $x > 3$ correspond à la limite à droite ; à gauche, on écrit $x < 3$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "Choisir l’expression du bon côté",
          "stepTheme": "Choisir l’expression du bon côté",
          "stepBadge": "Choisir l’expression du bon côté",
          "paragraphText": "• Méthode : pour une fonction définie par morceaux, une limite latérale se calcule avec l’expression valable du côté considéré.\nEn $3$, l’expression $x^2$ sert à gauche et l’expression $2x + 1$ sert à droite.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p04_q6",
            "type": "mcq",
            "prompt": "La fonction $f$ est définie par $f(x) = x^2$ si $x \\leq 3$ et $f(x) = 2x + 1$ si $x > 3$. Pour calculer sa limite à droite en $3$, quelle expression utilise-t-on ?",
            "options": [
              "$x^2$",
              "$2x + 1$",
              "$x + 3$",
              "Aucune, la limite n’existe jamais"
            ],
            "correctAnswerIndex": 1,
            "explanation": "À droite de $3$, c’est-à-dire pour $x > 3$, la fonction est définie par $2x + 1$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier limites à gauche et à droite",
          "stepTheme": "Retenir : relier limites à gauche et à droite",
          "stepBadge": "Retenir : relier limites à gauche et à droite",
          "paragraphText": "À gauche, des $x$ plus petits que $a$ ; à droite, des $x$ plus grands : on prend l'expression du bon côté.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p04_relier",
            "type": "match",
            "prompt": "Fonction $f$ définie par $f(x) = x^2$ à gauche de $3$ et $f(x) = 2x + 1$ à droite de $3$ : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Limite à gauche en $a$",
                "right": "Condition $x < a$ sous la limite"
              },
              {
                "left": "Limite à droite en $a$",
                "right": "Condition $x > a$ sous la limite"
              },
              {
                "left": "Limite à gauche en $3$",
                "right": "$3^2 = 9$"
              },
              {
                "left": "Limite à droite en $3$",
                "right": "$2 \\times 3 + 1 = 7$"
              }
            ],
            "explanation": "Le signe sous la limite indique le côté d'approche. À gauche de $3$, on utilise $x^2$, d'où $9$ ; à droite, $2x + 1$, d'où $7$."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p04_q1",
          "type": "mcq",
          "prompt": "Pour la limite à gauche en $a$, les valeurs de $x$ sont choisies :",
          "options": [
            "Dans $]a ; +\\infty[$",
            "Dans $]-\\infty ; a[$, donc plus petites que $a$",
            "Égales à $a$",
            "Très loin de $a$"
          ],
          "correctAnswerIndex": 1,
          "explanation": "À gauche signifie $x < a$ : on approche $a$ par des valeurs plus petites."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p04_q2",
          "type": "mcq",
          "prompt": "Comment se note la limite de $f$ à droite en $a$ ?",
          "options": [
            "$\\lim_{x \\to a, x < a} f(x)$",
            "$\\lim_{x \\to a} (f(x) + a)$",
            "$f(a)$",
            "$\\lim_{x \\to a, x > a} f(x)$"
          ],
          "correctAnswerIndex": 3,
          "explanation": "La condition $x > a$ indique qu’on approche $a$ par la droite."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p04_q3",
          "type": "mcq",
          "prompt": "La fonction $f$ est définie par $f(x) = x^2$ si $x \\leq 3$ et $f(x) = 2x + 1$ si $x > 3$. Que vaut sa limite à gauche en $3$ ?",
          "options": [
            "$9$",
            "$7$",
            "$3$",
            "$6$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Du côté gauche, on utilise $x^2$ : $3^2 = 9$."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p04_q4",
          "type": "mcq",
          "prompt": "La fonction $f$ est définie par $f(x) = x^2$ si $x \\leq 3$ et $f(x) = 2x + 1$ si $x > 3$. Que vaut sa limite à droite en $3$ ?",
          "options": [
            "$9$",
            "$3$",
            "$7$",
            "$5$"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Du côté droit, on utilise $2x + 1$ : $2 \\times 3 + 1 = 7$."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p04_q5",
          "type": "mcq",
          "prompt": "L’affirmation « la limite à gauche en $3$ se note $\\lim_{x \\to 3, x > 3} f(x)$ » est :",
          "options": [
            "Vraie",
            "Vraie seulement à droite",
            "Vraie si $f$ est continue",
            "Fausse, la limite à gauche utilise la condition $x < 3$"
          ],
          "correctAnswerIndex": 3,
          "explanation": "La condition $x > 3$ correspond à la limite à droite ; à gauche, on écrit $x < 3$."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p04_q6",
          "type": "mcq",
          "prompt": "La fonction $f$ est définie par $f(x) = x^2$ si $x \\leq 3$ et $f(x) = 2x + 1$ si $x > 3$. Pour calculer sa limite à droite en $3$, quelle expression utilise-t-on ?",
          "options": [
            "$x^2$",
            "$2x + 1$",
            "$x + 3$",
            "Aucune, la limite n’existe jamais"
          ],
          "correctAnswerIndex": 1,
          "explanation": "À droite de $3$, c’est-à-dire pour $x > 3$, la fonction est définie par $2x + 1$."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p04_relier",
          "type": "match",
          "prompt": "Fonction $f$ définie par $f(x) = x^2$ à gauche de $3$ et $f(x) = 2x + 1$ à droite de $3$ : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Limite à gauche en $a$",
              "right": "Condition $x < a$ sous la limite"
            },
            {
              "left": "Limite à droite en $a$",
              "right": "Condition $x > a$ sous la limite"
            },
            {
              "left": "Limite à gauche en $3$",
              "right": "$3^2 = 9$"
            },
            {
              "left": "Limite à droite en $3$",
              "right": "$2 \\times 3 + 1 = 7$"
            }
          ],
          "explanation": "Le signe sous la limite indique le côté d'approche. À gauche de $3$, on utilise $x^2$, d'où $9$ ; à droite, $2x + 1$, d'où $7$."
        }
      ]
    },
    {
      "id": "premiere_d_maths_numerique_l04_limites_continuite_p05",
      "order": 5,
      "title": "Limite en un point, limites latérales et continuité",
      "summary": "Relier la limite en $a$ aux limites à gauche et à droite, selon que $f$ est définie ou non en $a$.",
      "conceptExplanation": "Propriétés : $a$ et $l$ sont des nombres réels et $f$ est une fonction définie sur un intervalle ouvert centré en $a$, sauf éventuellement en $a$.\nSi $f$ n’est pas définie en $a$ : $f$ admet une limite $l$ en $a$ si et seulement si $f$ admet en $a$ une limite à gauche et une limite à droite égales à $l$.\nSi $f$ est définie en $a$ : $f$ admet une limite en $a$ si et seulement si $f$ admet en $a$ une limite à gauche et une limite à droite égales à $f(a)$.\nRemarque : $f$ est continue en $a$ si et seulement si ses limites à gauche et à droite en $a$ sont égales à $f(a)$.\nExemple : en $1$, les limites latérales d’une fonction valent $7$ et $7$ mais $f(1) = 3$, donc $f$ n’admet pas de limite en $1$ ; en $4$, où $f$ n’est pas définie, les limites latérales valent $-2$ et $-2$, donc $f$ admet une limite en $4$.",
      "keyRule": "Compare toujours les deux limites latérales entre elles, puis à $f(a)$ quand $f$ est définie en $a$.",
      "formulas": [
        {
          "name": "Limite et limites latérales, cas défini en a",
          "formula": "\\lim_{x \\to a} f(x) = f(a) \\iff \\lim_{x \\to a, x < a} f(x) = \\lim_{x \\to a, x > a} f(x) = f(a)"
        }
      ],
      "workedExample": {
        "title": "Limite en $1$ et limite en $4$",
        "statement": "$f$ est une fonction définie sur $\\mathbb{R} \\setminus \\{4\\}$ telle que ses limites à gauche et à droite en $1$ valent $7$, ses limites à gauche et à droite en $4$ valent $-2$, et $f(1) = 3$. La fonction $f$ admet-elle une limite en $1$ ? En $4$ ?",
        "methodSteps": [
          "En $1$ : $f$ est définie et $f(1) = 3$, mais les limites latérales valent $7$, différentes de $f(1)$ : $f$ n’admet pas de limite en $1$.",
          "En $4$ : $f$ n’est pas définie, et les deux limites latérales sont égales à $-2$ : $f$ admet une limite en $4$, égale à $-2$."
        ],
        "conclusion": "En $1$ : $f$ est définie et $f(1) = 3 \\neq 7$, donc $f$ n’admet pas de limite en $1$. En $4$ : $f$ n’est pas définie et les deux limites latérales valent $-2$, donc $f$ admet une limite en $4$, égale à $-2$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Le cas où f n’est pas définie en a",
          "stepTheme": "Le cas où f n’est pas définie en a",
          "stepBadge": "Le cas où f n’est pas définie en a",
          "paragraphText": "• Propriété : si $f$ n’est pas définie en $a$, alors $f$ admet une limite $l$ en $a$ si et seulement si $f$ admet en $a$ une limite à gauche et une limite à droite égales à $l$.\nAucune comparaison avec $f(a)$ n’est possible dans ce cas.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p05_q1",
            "type": "mcq",
            "prompt": "Si $f$ n’est pas définie en $a$, $f$ admet une limite en $a$ si et seulement si :",
            "options": [
              "Sa limite à gauche en $a$ existe",
              "Ses limites à gauche et à droite en $a$ sont égales",
              "$f(a)$ vaut cette limite",
              "Sa limite à droite en $a$ vaut $0$"
            ],
            "correctAnswerIndex": 1,
            "explanation": "C’est la propriété du cas non défini : les deux limites latérales doivent être égales."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Le cas où f est définie en a",
          "stepTheme": "Le cas où f est définie en a",
          "stepBadge": "Le cas où f est définie en a",
          "paragraphText": "• Propriété : si $f$ est définie en $a$, alors $f$ admet une limite en $a$ si et seulement si $f$ admet en $a$ une limite à gauche et une limite à droite égales à $f(a)$.\nLes trois valeurs doivent coïncider.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p05_q2",
            "type": "mcq",
            "prompt": "Si $f$ est définie en $a$, pour que $f$ admette une limite en $a$, il faut que ses limites latérales soient égales à :",
            "options": [
              "$0$",
              "$a$",
              "$f(a)$",
              "N’importe quel même nombre"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Dans le cas défini en $a$, la valeur commune des limites latérales doit être $f(a)$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "Une limite en 4 sans image en 4",
          "stepTheme": "Une limite en 4 sans image en 4",
          "stepBadge": "Une limite en 4 sans image en 4",
          "paragraphText": "• Exemple : $f$ est définie sur $\\mathbb{R} \\setminus \\{4\\}$ et ses limites à gauche et à droite en $4$ valent toutes les deux $-2$.\n$f$ admet donc une limite en $4$, égale à $-2$.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p05_q3",
            "type": "mcq",
            "prompt": "Une fonction $f$, définie sur $\\mathbb{R} \\setminus \\{4\\}$, a une limite à gauche et une limite à droite en $4$ toutes deux égales à $-2$. Que vaut la limite de $f$ en $4$ ?",
            "options": [
              "$7$",
              "$3$",
              "$4$",
              "$-2$"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Les deux limites latérales valent $-2$ et $f$ n’est pas définie en $4$ : la limite en $4$ est $-2$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Des limites latérales égales ne suffisent pas toujours",
          "stepTheme": "Des limites latérales égales ne suffisent pas toujours",
          "stepBadge": "Des limites latérales égales ne suffisent pas toujours",
          "paragraphText": "• Piège : en $1$, les limites à gauche et à droite valent $7$ et $7$, mais $f(1) = 3$.\nComme $f$ est définie en $1$ et que $7 \\neq 3$, $f$ n’admet pas de limite en $1$.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p05_q4",
            "type": "mcq",
            "prompt": "Une fonction $f$ est définie en $1$ avec $f(1) = 3$ ; ses limites à gauche et à droite en $1$ valent toutes deux $7$. Pourquoi $f$ n’admet-elle pas de limite en $1$ ?",
            "options": [
              "Parce que les limites latérales valent $7$",
              "Parce que les limites latérales sont calculées en $4$",
              "Parce que $f(1) = 3$ est différent des limites latérales, qui valent $7$",
              "Parce que $1$ n’est pas dans l’ensemble de définition"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La valeur commune des limites latérales doit égale $f(a)$ quand $f$ est définie en $a$ : ici $7 \\neq f(1) = 3$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "La continuité lue sur les limites latérales",
          "stepTheme": "La continuité lue sur les limites latérales",
          "stepBadge": "La continuité lue sur les limites latérales",
          "paragraphText": "• Remarque de la leçon : $f$ est continue en $a$ si et seulement si ses limites à gauche et à droite en $a$ sont toutes les deux égales à $f(a)$.\nC’est le critère pratique pour étudier la continuité d’une fonction définie par morceaux.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p05_q5",
            "type": "mcq",
            "prompt": "$f$ est continue en $a$ si et seulement si :",
            "options": [
              "Sa limite à gauche en $a$ vaut $f(a)$ seulement",
              "Ses limites à gauche et à droite en $a$ valent toutes les deux $f(a)$",
              "$f(a) = 0$",
              "Sa limite à droite en $a$ existe"
            ],
            "correctAnswerIndex": 1,
            "explanation": "C’est la remarque qui suit les propriétés sur les limites latérales."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Deux limites latérales différentes en 1",
          "stepTheme": "Deux limites latérales différentes en 1",
          "stepBadge": "Deux limites latérales différentes en 1",
          "paragraphText": "• Exemple : pour la fonction définie par $f(x) = 3x - 1$ si $x < 1$ et par la fraction de numérateur $x - 1$ et de dénominateur $x + 1$ si $x \\geq 1$, la limite à gauche en $1$ vaut $2$ et la limite à droite en $1$ vaut $0$.\nComme $2 \\neq 0$, la fonction n’admet pas de limite en $1$.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p05_q6",
            "type": "mcq",
            "prompt": "La fonction $f$ est définie par $f(x) = 3x - 1$ si $x < 1$ et $f(x) = \\frac{x - 1}{x + 1}$ si $x \\geq 1$. Que vaut sa limite à gauche en $1$ ?",
            "options": [
              "$0$",
              "$1$",
              "$2$",
              "$3$"
            ],
            "correctAnswerIndex": 2,
            "explanation": "À gauche, on utilise $3x - 1$ : $3 \\times 1 - 1 = 2$, différent de la limite à droite qui vaut $0$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier limites latérales et existence d'une limite",
          "stepTheme": "Retenir : relier limites latérales et existence d'une limite",
          "stepBadge": "Retenir : relier limites latérales et existence d'une limite",
          "paragraphText": "On compare les deux limites latérales entre elles, puis à $f(a)$ si $f$ est définie en $a$.\nAvant de continuer, vérifie que tu sais relier chaque situation à sa conclusion, de tête.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p05_relier",
            "type": "match",
            "prompt": "Limites latérales d'une fonction $f$ en un point, avec ou sans image en ce point : relie chaque situation à sa conclusion.",
            "pairs": [
              {
                "left": "$f$ non définie en $4$, limites latérales $-2$",
                "right": "Limite $-2$ en $4$"
              },
              {
                "left": "Limites latérales $7$ et $7$, mais $f(1) = 3$",
                "right": "Pas de limite : $7 \\neq f(1)$"
              },
              {
                "left": "Limites latérales $2$ et $0$ en $1$",
                "right": "Pas de limite : $2 \\neq 0$"
              },
              {
                "left": "Continuité par les limites latérales",
                "right": "Les deux égales à $f(a)$"
              }
            ],
            "explanation": "Sans image en $a$, il suffit que les limites latérales soient égales. Avec une image, elles doivent aussi égaler $f(a)$ : ici $7 \\neq 3$. Pour $3x - 1$ à gauche de $1$ et $\\frac{x - 1}{x + 1}$ à droite : $2$ et $0$, pas de limite."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p05_q1",
          "type": "mcq",
          "prompt": "Si $f$ n’est pas définie en $a$, $f$ admet une limite en $a$ si et seulement si :",
          "options": [
            "Sa limite à gauche en $a$ existe",
            "Ses limites à gauche et à droite en $a$ sont égales",
            "$f(a)$ vaut cette limite",
            "Sa limite à droite en $a$ vaut $0$"
          ],
          "correctAnswerIndex": 1,
          "explanation": "C’est la propriété du cas non défini : les deux limites latérales doivent être égales."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p05_q2",
          "type": "mcq",
          "prompt": "Si $f$ est définie en $a$, pour que $f$ admette une limite en $a$, il faut que ses limites latérales soient égales à :",
          "options": [
            "$0$",
            "$a$",
            "$f(a)$",
            "N’importe quel même nombre"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Dans le cas défini en $a$, la valeur commune des limites latérales doit être $f(a)$."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p05_q3",
          "type": "mcq",
          "prompt": "Une fonction $f$, définie sur $\\mathbb{R} \\setminus \\{4\\}$, a une limite à gauche et une limite à droite en $4$ toutes deux égales à $-2$. Que vaut la limite de $f$ en $4$ ?",
          "options": [
            "$7$",
            "$3$",
            "$4$",
            "$-2$"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Les deux limites latérales valent $-2$ et $f$ n’est pas définie en $4$ : la limite en $4$ est $-2$."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p05_q4",
          "type": "mcq",
          "prompt": "Une fonction $f$ est définie en $1$ avec $f(1) = 3$ ; ses limites à gauche et à droite en $1$ valent toutes deux $7$. Pourquoi $f$ n’admet-elle pas de limite en $1$ ?",
          "options": [
            "Parce que les limites latérales valent $7$",
            "Parce que les limites latérales sont calculées en $4$",
            "Parce que $f(1) = 3$ est différent des limites latérales, qui valent $7$",
            "Parce que $1$ n’est pas dans l’ensemble de définition"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La valeur commune des limites latérales doit égale $f(a)$ quand $f$ est définie en $a$ : ici $7 \\neq f(1) = 3$."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p05_q5",
          "type": "mcq",
          "prompt": "$f$ est continue en $a$ si et seulement si :",
          "options": [
            "Sa limite à gauche en $a$ vaut $f(a)$ seulement",
            "Ses limites à gauche et à droite en $a$ valent toutes les deux $f(a)$",
            "$f(a) = 0$",
            "Sa limite à droite en $a$ existe"
          ],
          "correctAnswerIndex": 1,
          "explanation": "C’est la remarque qui suit les propriétés sur les limites latérales."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p05_q6",
          "type": "mcq",
          "prompt": "La fonction $f$ est définie par $f(x) = 3x - 1$ si $x < 1$ et $f(x) = \\frac{x - 1}{x + 1}$ si $x \\geq 1$. Que vaut sa limite à gauche en $1$ ?",
          "options": [
            "$0$",
            "$1$",
            "$2$",
            "$3$"
          ],
          "correctAnswerIndex": 2,
          "explanation": "À gauche, on utilise $3x - 1$ : $3 \\times 1 - 1 = 2$, différent de la limite à droite qui vaut $0$."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p05_relier",
          "type": "match",
          "prompt": "Limites latérales d'une fonction $f$ en un point, avec ou sans image en ce point : relie chaque situation à sa conclusion.",
          "pairs": [
            {
              "left": "$f$ non définie en $4$, limites latérales $-2$",
              "right": "Limite $-2$ en $4$"
            },
            {
              "left": "Limites latérales $7$ et $7$, mais $f(1) = 3$",
              "right": "Pas de limite : $7 \\neq f(1)$"
            },
            {
              "left": "Limites latérales $2$ et $0$ en $1$",
              "right": "Pas de limite : $2 \\neq 0$"
            },
            {
              "left": "Continuité par les limites latérales",
              "right": "Les deux égales à $f(a)$"
            }
          ],
          "explanation": "Sans image en $a$, il suffit que les limites latérales soient égales. Avec une image, elles doivent aussi égaler $f(a)$ : ici $7 \\neq 3$. Pour $3x - 1$ à gauche de $1$ et $\\frac{x - 1}{x + 1}$ à droite : $2$ et $0$, pas de limite."
        }
      ]
    },
    {
      "id": "premiere_d_maths_numerique_l04_limites_continuite_p06",
      "order": 6,
      "title": "Calcul de limites : opérations et simplifications",
      "summary": "Calculer des limites par les opérations sur les limites, par substitution dans une fonction continue et par factorisation.",
      "conceptExplanation": "Opérations sur les limites : $a$, $l$ et $l'$ désignent des nombres réels. Si $\\lim_{x \\to a} f(x) = l$ et $\\lim_{x \\to a} g(x) = l'$, alors la limite de la somme $f + g$ en $a$ est $l + l'$, la limite du produit $fg$ en $a$ est le produit $l \\times l'$, et, si $l' \\neq 0$, la limite du quotient de $f$ par $g$ en $a$ est le quotient de $l$ par $l'$.\nQuand l’expression est continue au point, on calcule la limite par substitution : par exemple, la limite en $-5$ de la fraction de numérateur $x^2 - 2x + 3$ et de dénominateur $x - 2$ vaut la fraction de numérateur $38$ et de dénominateur $-7$.\nQuand la substitution donne une forme indéterminée, on simplifie d’abord : factorisation pour les fractions rationnelles, quantité conjuguée pour les racines carrées.",
      "keyRule": "D’abord les opérations et la substitution ; si le calcul se bloque, factorise ou utilise la quantité conjuguée avant de passer à la limite.",
      "formulas": [
        {
          "name": "Limite d’une somme",
          "formula": "\\lim_{x \\to a} (f + g)(x) = l + l'"
        },
        {
          "name": "Limite d’un produit",
          "formula": "\\lim_{x \\to a} (f \\times g)(x) = l \\times l'"
        },
        {
          "name": "Limite d’un quotient",
          "formula": "\\lim_{x \\to a} \\frac{f(x)}{g(x)} = \\frac{l}{l'}",
          "note": "Si $l' \\neq 0$."
        }
      ],
      "workedExample": {
        "title": "Une limite avec une racine carrée",
        "statement": "Calcule la limite en $4$ de la fraction de numérateur $x - 4$ et de dénominateur $\\sqrt{x} - 2$.",
        "methodSteps": [
          "La substitution directe donne une forme indéterminée : on multiplie le numérateur et le dénominateur par la quantité conjuguée $\\sqrt{x} + 2$.",
          "Le dénominateur devient $(\\sqrt{x})^2 - 2^2 = x - 4$, qui se simplifie avec le numérateur.",
          "Il reste $\\sqrt{x} + 2$, dont la limite en $4$ est $\\sqrt{4} + 2 = 4$."
        ],
        "conclusion": "La limite cherchée vaut $4$."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La limite d’une somme",
          "stepTheme": "La limite d’une somme",
          "stepBadge": "La limite d’une somme",
          "paragraphText": "• Propriété : si $\\lim_{x \\to a} f(x) = l$ et $\\lim_{x \\to a} g(x) = l'$, alors la limite de $f + g$ en $a$ est $l + l'$.\nLa limite d’une somme est la somme des limites.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p06_q1",
            "type": "mcq",
            "prompt": "Si $\\lim_{x \\to 3} f(x) = -5$ et $\\lim_{x \\to 3} g(x) = 2$, que vaut $\\lim_{x \\to 3} (f + g)(x)$ ?",
            "options": [
              "$-3$",
              "$-7$",
              "$-10$",
              "$3$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "On additionne les limites : $-5 + 2 = -3$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "La limite d’un produit",
          "stepTheme": "La limite d’un produit",
          "stepBadge": "La limite d’un produit",
          "paragraphText": "• Propriété : sous les mêmes hypothèses, la limite du produit $fg$ en $a$ est le produit $l \\times l'$ des limites.\nLa limite d’un produit est le produit des limites.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p06_q2",
            "type": "mcq",
            "prompt": "Si $\\lim_{x \\to 3} f(x) = -5$ et $\\lim_{x \\to 3} g(x) = 2$, que vaut $\\lim_{x \\to 3} (f \\times g)(x)$ ?",
            "options": [
              "$-3$",
              "$-10$",
              "$10$",
              "$-7$"
            ],
            "correctAnswerIndex": 1,
            "explanation": "On multiplie les limites : $(-5) \\times 2 = -10$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "La limite d’un quotient",
          "stepTheme": "La limite d’un quotient",
          "stepBadge": "La limite d’un quotient",
          "paragraphText": "• Exemple : si $\\lim_{x \\to 3} f(x) = -5$ et $\\lim_{x \\to 3} g(x) = 2$, le quotient de $f$ par $g$ a pour limite en $3$ le quotient des limites, le dénominateur $2$ étant non nul.\nOn obtient la fraction de numérateur $-5$ et de dénominateur $2$.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p06_q3",
            "type": "mcq",
            "prompt": "Si $\\lim_{x \\to 3} f(x) = -5$ et $\\lim_{x \\to 3} g(x) = 2$, que vaut la limite en $3$ de $\\frac{f}{g}$ ?",
            "options": [
              "$-\\frac{5}{2}$",
              "$-\\frac{2}{5}$",
              "$\\frac{5}{2}$",
              "$-3$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "On divise les limites : le quotient de $-5$ par $2$ donne $-\\frac{5}{2}$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "methode",
          "stepTitle": "Substituer dans une expression continue",
          "stepTheme": "Substituer dans une expression continue",
          "stepBadge": "Substituer dans une expression continue",
          "paragraphText": "• Exemple : la fraction de numérateur $x^2 - 2x + 3$ et de dénominateur $x - 2$ est continue en $-5$, donc sa limite s’obtient par substitution.\nLe numérateur vaut $(-5)^2 - 2 \\times (-5) + 3 = 38$ et le dénominateur vaut $-5 - 2 = -7$.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p06_q4",
            "type": "mcq",
            "prompt": "Que vaut la limite en $-5$ de $\\frac{x^2 - 2x + 3}{x - 2}$ ?",
            "options": [
              "$\\frac{38}{7}$",
              "$-38$",
              "$-\\frac{38}{7}$",
              "$\\frac{7}{38}$"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Par substitution : $\\frac{38}{-7} = -\\frac{38}{7}$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Un quotient trigonométrique",
          "stepTheme": "Un quotient trigonométrique",
          "stepBadge": "Un quotient trigonométrique",
          "paragraphText": "• Exemple : en $-\\frac{\\pi}{6}$, le quotient du sinus par le cosinus se calcule par substitution, le cosinus ne s’annulant pas en ce point.\nLe sinus vaut $-\\frac{1}{2}$ et le cosinus vaut $\\frac{\\sqrt{3}}{2}$ en ce point.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p06_q5",
            "type": "mcq",
            "prompt": "Que vaut la limite en $-\\frac{\\pi}{6}$ du quotient de $\\sin x$ par $\\cos x$ ?",
            "options": [
              "$-\\frac{\\sqrt{3}}{3}$",
              "$\\frac{\\sqrt{3}}{3}$",
              "$-\\sqrt{3}$",
              "$-\\frac{1}{2}$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Le quotient de $-\\frac{1}{2}$ par $\\frac{\\sqrt{3}}{2}$ vaut $-\\frac{1}{\\sqrt{3}}$, soit $-\\frac{\\sqrt{3}}{3}$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Lever une indétermination par factorisation",
          "stepTheme": "Lever une indétermination par factorisation",
          "stepBadge": "Lever une indétermination par factorisation",
          "paragraphText": "• Exemple : la limite en $-2$ de la fraction de numérateur $x^2 - 4$ et de dénominateur $x + 2$ est indéterminée par substitution directe.\nOn factorise le numérateur en $(x - 2)(x + 2)$, on simplifie par $x + 2$, et il reste $x - 2$.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p06_q6",
            "type": "mcq",
            "prompt": "Que vaut la limite en $-2$ de $\\frac{x^2 - 4}{x + 2}$ ?",
            "options": [
              "$0$",
              "$4$",
              "$-2$",
              "$-4$"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Après simplification, $\\frac{x^2 - 4}{x + 2} = x - 2$, donc la limite vaut $(-2) - 2 = -4$."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier calculs de limites et résultats",
          "stepTheme": "Retenir : relier calculs de limites et résultats",
          "stepBadge": "Retenir : relier calculs de limites et résultats",
          "paragraphText": "D'abord la substitution ; si elle bloque, on factorise et on simplifie.\nAvant de continuer, vérifie que tu sais relier chaque limite à sa valeur, de tête.",
          "exercise": {
            "id": "premiere_d_maths_numerique_l04_limites_continuite_p06_relier",
            "type": "match",
            "prompt": "Calculs de limites par opérations, substitution et factorisation : relie chaque limite à sa valeur.",
            "pairs": [
              {
                "left": "$\\frac{f}{g}$ en $3$, avec $f \\to -5$ et $g \\to 2$",
                "right": "$-\\frac{5}{2}$"
              },
              {
                "left": "$\\frac{x^2 - 2x + 3}{x - 2}$ en $-5$",
                "right": "$-\\frac{38}{7}$"
              },
              {
                "left": "$\\frac{\\sin x}{\\cos x}$ en $-\\frac{\\pi}{6}$",
                "right": "$-\\frac{1}{\\sqrt{3}}$"
              },
              {
                "left": "$\\frac{x^2 - 4}{x + 2}$ en $-2$",
                "right": "$-4$"
              }
            ],
            "explanation": "Quotient des limites : $\\frac{-5}{2}$. Substitution : $\\frac{25 + 10 + 3}{-7} = -\\frac{38}{7}$ et $\\frac{-1/2}{\\sqrt{3}/2} = -\\frac{1}{\\sqrt{3}}$. En $-2$ : $\\frac{(x - 2)(x + 2)}{x + 2} = x - 2$, qui tend vers $-4$."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p06_q1",
          "type": "mcq",
          "prompt": "Si $\\lim_{x \\to 3} f(x) = -5$ et $\\lim_{x \\to 3} g(x) = 2$, que vaut $\\lim_{x \\to 3} (f + g)(x)$ ?",
          "options": [
            "$-3$",
            "$-7$",
            "$-10$",
            "$3$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "On additionne les limites : $-5 + 2 = -3$."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p06_q2",
          "type": "mcq",
          "prompt": "Si $\\lim_{x \\to 3} f(x) = -5$ et $\\lim_{x \\to 3} g(x) = 2$, que vaut $\\lim_{x \\to 3} (f \\times g)(x)$ ?",
          "options": [
            "$-3$",
            "$-10$",
            "$10$",
            "$-7$"
          ],
          "correctAnswerIndex": 1,
          "explanation": "On multiplie les limites : $(-5) \\times 2 = -10$."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p06_q3",
          "type": "mcq",
          "prompt": "Si $\\lim_{x \\to 3} f(x) = -5$ et $\\lim_{x \\to 3} g(x) = 2$, que vaut la limite en $3$ de $\\frac{f}{g}$ ?",
          "options": [
            "$-\\frac{5}{2}$",
            "$-\\frac{2}{5}$",
            "$\\frac{5}{2}$",
            "$-3$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "On divise les limites : le quotient de $-5$ par $2$ donne $-\\frac{5}{2}$."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p06_q4",
          "type": "mcq",
          "prompt": "Que vaut la limite en $-5$ de $\\frac{x^2 - 2x + 3}{x - 2}$ ?",
          "options": [
            "$\\frac{38}{7}$",
            "$-38$",
            "$-\\frac{38}{7}$",
            "$\\frac{7}{38}$"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Par substitution : $\\frac{38}{-7} = -\\frac{38}{7}$."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p06_q5",
          "type": "mcq",
          "prompt": "Que vaut la limite en $-\\frac{\\pi}{6}$ du quotient de $\\sin x$ par $\\cos x$ ?",
          "options": [
            "$-\\frac{\\sqrt{3}}{3}$",
            "$\\frac{\\sqrt{3}}{3}$",
            "$-\\sqrt{3}$",
            "$-\\frac{1}{2}$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Le quotient de $-\\frac{1}{2}$ par $\\frac{\\sqrt{3}}{2}$ vaut $-\\frac{1}{\\sqrt{3}}$, soit $-\\frac{\\sqrt{3}}{3}$."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p06_q6",
          "type": "mcq",
          "prompt": "Que vaut la limite en $-2$ de $\\frac{x^2 - 4}{x + 2}$ ?",
          "options": [
            "$0$",
            "$4$",
            "$-2$",
            "$-4$"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Après simplification, $\\frac{x^2 - 4}{x + 2} = x - 2$, donc la limite vaut $(-2) - 2 = -4$."
        },
        {
          "id": "premiere_d_maths_numerique_l04_limites_continuite_p06_relier",
          "type": "match",
          "prompt": "Calculs de limites par opérations, substitution et factorisation : relie chaque limite à sa valeur.",
          "pairs": [
            {
              "left": "$\\frac{f}{g}$ en $3$, avec $f \\to -5$ et $g \\to 2$",
              "right": "$-\\frac{5}{2}$"
            },
            {
              "left": "$\\frac{x^2 - 2x + 3}{x - 2}$ en $-5$",
              "right": "$-\\frac{38}{7}$"
            },
            {
              "left": "$\\frac{\\sin x}{\\cos x}$ en $-\\frac{\\pi}{6}$",
              "right": "$-\\frac{1}{\\sqrt{3}}$"
            },
            {
              "left": "$\\frac{x^2 - 4}{x + 2}$ en $-2$",
              "right": "$-4$"
            }
          ],
          "explanation": "Quotient des limites : $\\frac{-5}{2}$. Substitution : $\\frac{25 + 10 + 3}{-7} = -\\frac{38}{7}$ et $\\frac{-1/2}{\\sqrt{3}/2} = -\\frac{1}{\\sqrt{3}}$. En $-2$ : $\\frac{(x - 2)(x + 2)}{x + 2} = x - 2$, qui tend vers $-4$."
        }
      ]
    }
  ]
};
