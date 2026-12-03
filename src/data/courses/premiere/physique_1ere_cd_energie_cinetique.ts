import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Énergie cinétique » (format v2 : mini-leçons de 5 à 8 étapes).
// Source : ecole-ci.org — « Énergie cinétique » (document PDF officiel, Physique-Chimie 1ère CD, lot P08)
export const PHYSIQUE_1ERE_CD_L07_ENERGIE_CINETIQUE: CurriculumChapter = {
  "id": "premiere_c_physique_l07_energie_cinetique",
  "subjectId": "physique_chimie",
  "gradeLevel": "premiere_c",
  "alsoForGrades": [
    "premiere_d"
  ],
  "order": 7,
  "title": "Leçon 7 : Énergie cinétique",
  "summary": "L’énergie cinétique d’un solide dépend de sa masse et de sa vitesse en translation, ou de son moment d’inertie et de sa vitesse angulaire en rotation. Le théorème de l’énergie cinétique relie la variation de cette énergie à la somme algébrique des travaux des forces extérieures.",
  "contentVersion": 2,
  "source": "ecole-ci.org — « Énergie cinétique » (document PDF officiel, Physique-Chimie 1ère CD, lot P08)",
  "points": [
    {
      "id": "premiere_c_physique_l07_energie_cinetique_p01",
      "order": 1,
      "title": "Définition et expression en translation",
      "summary": "Un solide en translation possède, du fait de sa vitesse, une énergie cinétique égale à un demi du produit de sa masse par le carré de sa vitesse.",
      "conceptExplanation": "L’énergie cinétique d’un solide est l’énergie qu’il possède du fait de sa vitesse : c’est l’explication des dégâts importants causés par un véhicule roulant à vive allure lors d’un choc.\nPour un point matériel M, de masse m, animé dans un repère donné de la vitesse de norme v, l’énergie cinétique s’écrit $E_c = \\frac{1}{2} m v^2$.\nUnités : la masse m s’exprime en kilogrammes (kg), la vitesse v en mètres par seconde (m/s) et l’énergie cinétique en joules (J).",
      "keyRule": "En translation, $E_c = \\frac{1}{2} m v^2$ : toujours convertir la masse en kilogrammes avant de calculer.",
      "formulas": [
        {
          "name": "Énergie cinétique de translation",
          "formula": "E_c = \\frac{1}{2} m v^2",
          "note": "m en kg, v en m/s, $E_c$ en joules (J)."
        }
      ],
      "workedExample": {
        "title": "La bille de 250 g à 2 m/s",
        "statement": "Une bille de masse m = 250 g se déplace sur une route rectiligne à la vitesse V = 2 m/s. Donne l’expression de son énergie cinétique, puis calcule sa valeur.",
        "methodSteps": [
          "Expression : $E_c = \\frac{1}{2} m V^2$.",
          "Conversion : m = 250 g = $0{,}25$ kg.",
          "Application numérique : $E_c = \\frac{1}{2} \\times 0{,}25 \\times 2^2$, soit $E_c = 0{,}5$ J."
        ],
        "conclusion": "Avec m = $0{,}25$ kg : $E_c = \\frac{1}{2} m V^2 = \\frac{1}{2} \\times 0{,}25 \\times 2^2 = 0{,}5$ J."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "L’énergie du fait de la vitesse",
          "stepTheme": "L’énergie du fait de la vitesse",
          "stepBadge": "L’énergie du fait de la vitesse",
          "paragraphText": "• Énergie cinétique : énergie qu’un solide possède du fait de sa vitesse.\nUn véhicule qui percute violemment un obstacle cause d’autant plus de dégâts que son énergie cinétique au moment du choc est grande.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p01_q1",
            "type": "mcq",
            "prompt": "L’énergie cinétique d’un solide est l’énergie qu’il possède :",
            "options": [
              "Du fait de sa position par rapport à la Terre",
              "Du fait de sa vitesse",
              "Du fait de sa température",
              "Du fait de sa charge électrique"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L’énergie cinétique est liée au mouvement, donc à la vitesse ; l’énergie liée à la position par rapport à la Terre est l’énergie potentielle de pesanteur."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "L’expression $E_c = \\frac{1}{2} m v^2$",
          "stepTheme": "L’expression $E_c = \\frac{1}{2} m v^2$",
          "stepBadge": "L’expression $E_c = \\frac{1}{2} m v^2$",
          "paragraphText": "Pour un point matériel M de masse m animé de la vitesse de norme v, l’énergie cinétique vaut $E_c = \\frac{1}{2} m v^2$.\nLa vitesse y intervient au carré : elle joue un rôle plus fort que la masse, qui intervient à la puissance un.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p01_q2",
            "type": "mcq",
            "prompt": "L’énergie cinétique d’un point matériel de masse m et de vitesse v s’écrit :",
            "options": [
              "$E_c = m v$",
              "$E_c = \\frac{1}{2} m v$",
              "$E_c = \\frac{1}{2} m v^2$",
              "$E_c = m v^2$"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La formule exacte est $E_c = \\frac{1}{2} m v^2$ : le facteur un demi et le carré de la vitesse sont indispensables."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Les unités du calcul",
          "stepTheme": "Les unités du calcul",
          "stepBadge": "Les unités du calcul",
          "paragraphText": "Les unités à utiliser dans l’expression de l’énergie cinétique sont celles du système international.\n• La masse m s’exprime en kilogrammes (kg).\n• La vitesse v s’exprime en mètres par seconde (m/s).\n• L’énergie cinétique $E_c$ s’exprime alors en joules (J).",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p01_q3",
            "type": "mcq",
            "prompt": "Dans l’expression de l’énergie cinétique, l’énergie obtenue est en joules si la masse est en :",
            "options": [
              "Grammes et la vitesse en km/h",
              "Kilogrammes et la vitesse en m/s",
              "Kilogrammes et la vitesse en km/h",
              "Tonnes et la vitesse en m/s"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Il faut m en kg et v en m/s pour obtenir $E_c$ en joules : 1 J = 1 kg·m²/s²."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "La bille de 250 g à 2 m/s",
          "stepTheme": "La bille de 250 g à 2 m/s",
          "stepBadge": "La bille de 250 g à 2 m/s",
          "paragraphText": "Exemple : une bille de masse m = 250 g se déplace sur une route rectiligne à la vitesse V = 2 m/s.\nAprès conversion de la masse en kilogrammes (0,25 kg), le calcul donne une énergie cinétique de $0{,}5$ J.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p01_q4",
            "type": "mcq",
            "prompt": "L’énergie cinétique de la bille de masse 250 g se déplaçant à 2 m/s vaut :",
            "options": [
              "$0{,}25$ J",
              "$1$ J",
              "$2$ J",
              "$0{,}5$ J"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Avec m = $0{,}25$ kg : $E_c = \\frac{1}{2} \\times 0{,}25 \\times 2^2 = 0{,}5$ J."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Piège : la vitesse intervient au carré",
          "stepTheme": "Piège : la vitesse intervient au carré",
          "stepBadge": "Piège : la vitesse intervient au carré",
          "paragraphText": "Parce que la vitesse est au carré dans l’expression, doubler la vitesse ne double pas l’énergie cinétique.\nElle la multiplie par quatre, ce qui explique la gravité des chocs à vive allure sur la route.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p01_q5",
            "type": "mcq",
            "prompt": "Si la vitesse d’un solide double, son énergie cinétique est multipliée par :",
            "options": [
              "2",
              "4",
              "8",
              "Elle ne change pas"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La vitesse intervient au carré : $2^2 = 4$, donc $E_c$ est multipliée par 4."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "Convertir la masse avant de calculer",
          "stepTheme": "Convertir la masse avant de calculer",
          "stepBadge": "Convertir la masse avant de calculer",
          "paragraphText": "La méthode commence par la conversion de la masse dans l’unité du système international.\nUne masse de 250 g devient $0{,}25$ kg : sans cette conversion, le résultat serait mille fois trop grand.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p01_q6",
            "type": "mcq",
            "prompt": "Avant d’appliquer la formule à une bille de masse 250 g qui roule à 2 m/s, sa masse doit être convertie en :",
            "options": [
              "$0{,}25$ kg",
              "$2{,}5$ kg",
              "$25$ kg",
              "$0{,}025$ kg"
            ],
            "correctAnswerIndex": 0,
            "explanation": "1 kg = 1 000 g, donc 250 g = 250 / 1 000 = $0{,}25$ kg."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier l'énergie cinétique de translation",
          "stepTheme": "Retenir : relier l'énergie cinétique de translation",
          "stepBadge": "Retenir : relier l'énergie cinétique de translation",
          "paragraphText": "L'énergie cinétique vient de la vitesse, et la vitesse compte au carré.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p01_relier",
            "type": "match",
            "prompt": "Énergie cinétique de translation (exemple : bille de 250 g à 2 m/s) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Énergie cinétique",
                "right": "Énergie due à la vitesse"
              },
              {
                "left": "$E_c$ en translation",
                "right": "$\\frac{1}{2} m v^2$"
              },
              {
                "left": "$E_c$ de la bille",
                "right": "0,5 J"
              },
              {
                "left": "Vitesse doublée",
                "right": "Énergie cinétique multipliée par 4"
              }
            ],
            "explanation": "L'énergie cinétique est due à la vitesse : $E_c = \\frac{1}{2} m v^2$, avec m en kg et v en m/s. Bille : 250 g = 0,25 kg, donc $E_c = \\frac{1}{2} \\times 0{,}25 \\times 2^2 = 0{,}5$ J. La vitesse étant au carré, la doubler multiplie l'énergie cinétique par 4."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p01_q1",
          "type": "mcq",
          "prompt": "L’énergie cinétique d’un solide est l’énergie qu’il possède :",
          "options": [
            "Du fait de sa position par rapport à la Terre",
            "Du fait de sa vitesse",
            "Du fait de sa température",
            "Du fait de sa charge électrique"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L’énergie cinétique est liée au mouvement, donc à la vitesse ; l’énergie liée à la position par rapport à la Terre est l’énergie potentielle de pesanteur."
        },
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p01_q2",
          "type": "mcq",
          "prompt": "L’énergie cinétique d’un point matériel de masse m et de vitesse v s’écrit :",
          "options": [
            "$E_c = m v$",
            "$E_c = \\frac{1}{2} m v$",
            "$E_c = \\frac{1}{2} m v^2$",
            "$E_c = m v^2$"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La formule exacte est $E_c = \\frac{1}{2} m v^2$ : le facteur un demi et le carré de la vitesse sont indispensables."
        },
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p01_q3",
          "type": "mcq",
          "prompt": "Dans l’expression de l’énergie cinétique, l’énergie obtenue est en joules si la masse est en :",
          "options": [
            "Grammes et la vitesse en km/h",
            "Kilogrammes et la vitesse en m/s",
            "Kilogrammes et la vitesse en km/h",
            "Tonnes et la vitesse en m/s"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Il faut m en kg et v en m/s pour obtenir $E_c$ en joules : 1 J = 1 kg·m²/s²."
        },
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p01_q4",
          "type": "mcq",
          "prompt": "L’énergie cinétique de la bille de masse 250 g se déplaçant à 2 m/s vaut :",
          "options": [
            "$0{,}25$ J",
            "$1$ J",
            "$2$ J",
            "$0{,}5$ J"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Avec m = $0{,}25$ kg : $E_c = \\frac{1}{2} \\times 0{,}25 \\times 2^2 = 0{,}5$ J."
        },
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p01_q5",
          "type": "mcq",
          "prompt": "Si la vitesse d’un solide double, son énergie cinétique est multipliée par :",
          "options": [
            "2",
            "4",
            "8",
            "Elle ne change pas"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La vitesse intervient au carré : $2^2 = 4$, donc $E_c$ est multipliée par 4."
        },
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p01_q6",
          "type": "mcq",
          "prompt": "Avant d’appliquer la formule à une bille de masse 250 g qui roule à 2 m/s, sa masse doit être convertie en :",
          "options": [
            "$0{,}25$ kg",
            "$2{,}5$ kg",
            "$25$ kg",
            "$0{,}025$ kg"
          ],
          "correctAnswerIndex": 0,
          "explanation": "1 kg = 1 000 g, donc 250 g = 250 / 1 000 = $0{,}25$ kg."
        },
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p01_relier",
          "type": "match",
          "prompt": "Énergie cinétique de translation (exemple : bille de 250 g à 2 m/s) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Énergie cinétique",
              "right": "Énergie due à la vitesse"
            },
            {
              "left": "$E_c$ en translation",
              "right": "$\\frac{1}{2} m v^2$"
            },
            {
              "left": "$E_c$ de la bille",
              "right": "0,5 J"
            },
            {
              "left": "Vitesse doublée",
              "right": "Énergie cinétique multipliée par 4"
            }
          ],
          "explanation": "L'énergie cinétique est due à la vitesse : $E_c = \\frac{1}{2} m v^2$, avec m en kg et v en m/s. Bille : 250 g = 0,25 kg, donc $E_c = \\frac{1}{2} \\times 0{,}25 \\times 2^2 = 0{,}5$ J. La vitesse étant au carré, la doubler multiplie l'énergie cinétique par 4."
        }
      ]
    },
    {
      "id": "premiere_c_physique_l07_energie_cinetique_p02",
      "order": 2,
      "title": "Énergie cinétique d’un ensemble de points matériels",
      "summary": "L’énergie cinétique d’un ensemble de points matériels est la somme des énergies cinétiques de chacun de ses points à l’instant considéré.",
      "conceptExplanation": "Soit un ensemble de points matériels $M_1$, $M_2$, …, $M_i$, …, $M_n$, de masses respectives $m_1$, $m_2$, …, $m_i$, …, $m_n$ et dont les vitesses, à l’instant considéré, valent $v_1$, $v_2$, …, $v_i$, …, $v_n$.\nPour le point $M_i$, l’énergie cinétique vaut $E_{ci} = \\frac{1}{2} m_i v_i^2$.\nL’énergie cinétique, à l’instant considéré, de l’ensemble des points est la somme des énergies cinétiques de chacun d’eux : $E_c = \\sum E_{ci} = \\sum \\frac{1}{2} m_i v_i^2$.",
      "keyRule": "Pour un ensemble de points, on additionne les énergies cinétiques de chaque point, calculées à leurs vitesses propres.",
      "formulas": [
        {
          "name": "Énergie cinétique d’un point de l’ensemble",
          "formula": "E_{ci} = \\frac{1}{2} m_i v_i^2",
          "note": "Chaque point a sa masse et sa vitesse propres."
        },
        {
          "name": "Énergie cinétique de l’ensemble",
          "formula": "E_c = \\sum E_{ci} = \\sum \\frac{1}{2} m_i v_i^2",
          "note": "Somme prise à l’instant considéré."
        }
      ],
      "workedExample": {
        "title": "Deux points matériels en mouvement",
        "statement": "Un ensemble est formé de deux points : le premier a une masse de 2 kg et une vitesse de 3 m/s, le second une masse de 1 kg et une vitesse de 2 m/s. Calcule l’énergie cinétique de l’ensemble.",
        "methodSteps": [
          "Premier point : $E_{c1} = \\frac{1}{2} \\times 2 \\times 3^2 = 9$ J.",
          "Second point : $E_{c2} = \\frac{1}{2} \\times 1 \\times 2^2 = 2$ J.",
          "Ensemble : $E_c = E_{c1} + E_{c2} = 11$ J."
        ],
        "conclusion": "On additionne les énergies cinétiques individuelles : l’énergie de l’ensemble vaut 11 J."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Un ensemble de points matériels",
          "stepTheme": "Un ensemble de points matériels",
          "stepBadge": "Un ensemble de points matériels",
          "paragraphText": "• Ensemble de points matériels : système formé de points $M_1$, $M_2$, …, $M_n$, chacun ayant sa propre masse et sa propre vitesse à l’instant considéré.\nUn solide peut être décrit comme un tel ensemble, ce qui servira pour la rotation.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p02_q1",
            "type": "mcq",
            "prompt": "Dans un ensemble de points matériels, chaque point est caractérisé à l’instant considéré par :",
            "options": [
              "La même masse et la même vitesse que les autres",
              "Sa masse propre et sa vitesse propre",
              "Uniquement sa position",
              "Uniquement sa masse"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Chaque point $M_i$ a sa propre masse $m_i$ et sa propre vitesse $v_i$ à l’instant considéré : rien n’oblige les points à être identiques."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "L’énergie d’un point de l’ensemble",
          "stepTheme": "L’énergie d’un point de l’ensemble",
          "stepBadge": "L’énergie d’un point de l’ensemble",
          "paragraphText": "Chaque point de l’ensemble possède sa propre énergie cinétique, calculée avec sa masse et sa vitesse.\nPour le point $M_i$, elle vaut $E_{ci} = \\frac{1}{2} m_i v_i^2$.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p02_q2",
            "type": "mcq",
            "prompt": "L’énergie cinétique du point $M_i$ d’un ensemble de points matériels vaut :",
            "options": [
              "$E_{ci} = m_i v_i$",
              "$E_{ci} = \\frac{1}{2} m_i v_i$",
              "$E_{ci} = \\frac{1}{2} M v_i^2$ où M est la masse totale",
              "$E_{ci} = \\frac{1}{2} m_i v_i^2$"
            ],
            "correctAnswerIndex": 3,
            "explanation": "On applique l’expression de translation au point $M_i$, avec sa masse propre $m_i$ et sa vitesse propre $v_i$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "La somme des énergies cinétiques",
          "stepTheme": "La somme des énergies cinétiques",
          "stepBadge": "La somme des énergies cinétiques",
          "paragraphText": "L’énergie cinétique de l’ensemble, à l’instant considéré, est la somme des énergies cinétiques de chacun de ses points.\nOn écrit $E_c = \\sum E_{ci} = \\sum \\frac{1}{2} m_i v_i^2$.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p02_q3",
            "type": "mcq",
            "prompt": "L’énergie cinétique d’un ensemble de points matériels est égale :",
            "options": [
              "À la somme des énergies cinétiques de chacun de ses points",
              "À l’énergie cinétique du point le plus rapide",
              "Au produit des énergies cinétiques de ses points",
              "À la moyenne des vitesses de ses points"
            ],
            "correctAnswerIndex": 0,
            "explanation": "On additionne les énergies de tous les points : $E_c = \\sum E_{ci} = \\sum \\frac{1}{2} m_i v_i^2$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Un point de 2 kg à 3 m/s",
          "stepTheme": "Un point de 2 kg à 3 m/s",
          "stepBadge": "Un point de 2 kg à 3 m/s",
          "paragraphText": "Appliquons l’expression à un point matériel de masse 2 kg animé d’une vitesse de 3 m/s.\nSon énergie cinétique vaut $\\frac{1}{2} \\times 2 \\times 3^2$, soit 9 J, qui entrerait ensuite dans la somme de l’ensemble.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p02_q4",
            "type": "mcq",
            "prompt": "L’énergie cinétique d’un point matériel de masse 2 kg et de vitesse 3 m/s vaut :",
            "options": [
              "3 J",
              "6 J",
              "9 J",
              "18 J"
            ],
            "correctAnswerIndex": 2,
            "explanation": "$E_c = \\frac{1}{2} \\times 2 \\times 3^2 = 9$ J."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Piège : ne pas confondre ensemble et point unique",
          "stepTheme": "Piège : ne pas confondre ensemble et point unique",
          "stepBadge": "Piège : ne pas confondre ensemble et point unique",
          "paragraphText": "Pour un ensemble de points animés de vitesses différentes, il est faux de calculer l’énergie avec la masse totale et une seule vitesse.\nChaque point contribue avec sa propre vitesse : c’est pour cela que la formule est une somme.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p02_q5",
            "type": "mcq",
            "prompt": "Pour un ensemble de points de vitesses différentes, le calcul correct de l’énergie cinétique consiste à :",
            "options": [
              "Prendre la masse totale et la plus grande vitesse",
              "Prendre la masse totale et la vitesse moyenne",
              "Calculer l’énergie de chaque point puis les additionner",
              "Prendre uniquement le point le plus lourd"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La formule est une somme sur tous les points : chaque terme $\\frac{1}{2} m_i v_i^2$ utilise la masse et la vitesse du point concerné."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "À un instant donné",
          "stepTheme": "À un instant donné",
          "stepBadge": "À un instant donné",
          "paragraphText": "Attention : les vitesses des points sont celles « à l’instant considéré ».\nLa méthode consiste donc à relever toutes les vitesses au même instant, à calculer chaque énergie, puis à les additionner.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p02_q6",
            "type": "mcq",
            "prompt": "Les vitesses utilisées dans la somme des énergies cinétiques sont celles des points :",
            "options": [
              "À des instants différents, au choix",
              "Au même instant, dit instant considéré",
              "À l’instant initial uniquement",
              "À l’instant final uniquement"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L’énergie cinétique de l’ensemble est celle d’un instant précis : toutes les vitesses doivent être prises au même instant."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier l'ensemble de points",
          "stepTheme": "Retenir : relier l'ensemble de points",
          "stepBadge": "Retenir : relier l'ensemble de points",
          "paragraphText": "Pour un ensemble, on additionne point par point.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p02_relier",
            "type": "match",
            "prompt": "Énergie cinétique d'un ensemble de points matériels (exemple : un point de 2 kg à 3 m/s) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$E_c$ d'un point $M_i$",
                "right": "$\\frac{1}{2} m_i v_i^2$"
              },
              {
                "left": "$E_c$ de l'ensemble",
                "right": "$\\sum \\frac{1}{2} m_i v_i^2$"
              },
              {
                "left": "$E_c$ du point de 2 kg à 3 m/s",
                "right": "9 J"
              },
              {
                "left": "Les vitesses à utiliser",
                "right": "Celles à l'instant considéré"
              }
            ],
            "explanation": "Chaque point a son énergie $\\frac{1}{2} m_i v_i^2$ ; l'énergie de l'ensemble est leur somme. Exemple : $\\frac{1}{2} \\times 2 \\times 3^2 = 9$ J. Erreur à éviter : utiliser la masse totale avec une seule vitesse quand les points vont à des vitesses différentes."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p02_q1",
          "type": "mcq",
          "prompt": "Dans un ensemble de points matériels, chaque point est caractérisé à l’instant considéré par :",
          "options": [
            "La même masse et la même vitesse que les autres",
            "Sa masse propre et sa vitesse propre",
            "Uniquement sa position",
            "Uniquement sa masse"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Chaque point $M_i$ a sa propre masse $m_i$ et sa propre vitesse $v_i$ à l’instant considéré : rien n’oblige les points à être identiques."
        },
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p02_q2",
          "type": "mcq",
          "prompt": "L’énergie cinétique du point $M_i$ d’un ensemble de points matériels vaut :",
          "options": [
            "$E_{ci} = m_i v_i$",
            "$E_{ci} = \\frac{1}{2} m_i v_i$",
            "$E_{ci} = \\frac{1}{2} M v_i^2$ où M est la masse totale",
            "$E_{ci} = \\frac{1}{2} m_i v_i^2$"
          ],
          "correctAnswerIndex": 3,
          "explanation": "On applique l’expression de translation au point $M_i$, avec sa masse propre $m_i$ et sa vitesse propre $v_i$."
        },
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p02_q3",
          "type": "mcq",
          "prompt": "L’énergie cinétique d’un ensemble de points matériels est égale :",
          "options": [
            "À la somme des énergies cinétiques de chacun de ses points",
            "À l’énergie cinétique du point le plus rapide",
            "Au produit des énergies cinétiques de ses points",
            "À la moyenne des vitesses de ses points"
          ],
          "correctAnswerIndex": 0,
          "explanation": "On additionne les énergies de tous les points : $E_c = \\sum E_{ci} = \\sum \\frac{1}{2} m_i v_i^2$."
        },
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p02_q4",
          "type": "mcq",
          "prompt": "L’énergie cinétique d’un point matériel de masse 2 kg et de vitesse 3 m/s vaut :",
          "options": [
            "3 J",
            "6 J",
            "9 J",
            "18 J"
          ],
          "correctAnswerIndex": 2,
          "explanation": "$E_c = \\frac{1}{2} \\times 2 \\times 3^2 = 9$ J."
        },
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p02_q5",
          "type": "mcq",
          "prompt": "Pour un ensemble de points de vitesses différentes, le calcul correct de l’énergie cinétique consiste à :",
          "options": [
            "Prendre la masse totale et la plus grande vitesse",
            "Prendre la masse totale et la vitesse moyenne",
            "Calculer l’énergie de chaque point puis les additionner",
            "Prendre uniquement le point le plus lourd"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La formule est une somme sur tous les points : chaque terme $\\frac{1}{2} m_i v_i^2$ utilise la masse et la vitesse du point concerné."
        },
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p02_q6",
          "type": "mcq",
          "prompt": "Les vitesses utilisées dans la somme des énergies cinétiques sont celles des points :",
          "options": [
            "À des instants différents, au choix",
            "Au même instant, dit instant considéré",
            "À l’instant initial uniquement",
            "À l’instant final uniquement"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L’énergie cinétique de l’ensemble est celle d’un instant précis : toutes les vitesses doivent être prises au même instant."
        },
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p02_relier",
          "type": "match",
          "prompt": "Énergie cinétique d'un ensemble de points matériels (exemple : un point de 2 kg à 3 m/s) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$E_c$ d'un point $M_i$",
              "right": "$\\frac{1}{2} m_i v_i^2$"
            },
            {
              "left": "$E_c$ de l'ensemble",
              "right": "$\\sum \\frac{1}{2} m_i v_i^2$"
            },
            {
              "left": "$E_c$ du point de 2 kg à 3 m/s",
              "right": "9 J"
            },
            {
              "left": "Les vitesses à utiliser",
              "right": "Celles à l'instant considéré"
            }
          ],
          "explanation": "Chaque point a son énergie $\\frac{1}{2} m_i v_i^2$ ; l'énergie de l'ensemble est leur somme. Exemple : $\\frac{1}{2} \\times 2 \\times 3^2 = 9$ J. Erreur à éviter : utiliser la masse totale avec une seule vitesse quand les points vont à des vitesses différentes."
        }
      ]
    },
    {
      "id": "premiere_c_physique_l07_energie_cinetique_p03",
      "order": 3,
      "title": "Énergie cinétique de rotation et moment d’inertie",
      "summary": "Pour un solide en rotation autour d’un axe fixe, l’énergie cinétique vaut un demi du produit du moment d’inertie par le carré de la vitesse angulaire (partie surtout étudiée en 1ère C).",
      "conceptExplanation": "Le solide S est en rotation autour de l’axe fixe $\\Delta$ et on le considère comme un ensemble de points matériels : le point $M_i$, de masse $m_i$, se déplace sur un cercle de rayon $r_i$ et sa vitesse vaut $v_i = r_i \\omega$, car tous les points du solide ont la même vitesse angulaire $\\omega$.\nOn pose $J_\\Delta = \\sum m_i r_i^2$ : c’est le moment d’inertie du solide par rapport à l’axe $\\Delta$, une grandeur caractéristique du solide qui dépend de la répartition des masses autour de l’axe.\nL’énergie cinétique de rotation s’écrit alors $E_c = \\frac{1}{2} J_\\Delta \\omega^2$, avec $E_c$ en joules, $\\omega$ en radians par seconde (rad/s) et $J_\\Delta$ en kilogrammes mètres carrés (kg·m²).",
      "keyRule": "En rotation autour d’un axe fixe : $E_c = \\frac{1}{2} J_\\Delta \\omega^2$, avec $J_\\Delta = \\sum m_i r_i^2$.",
      "formulas": [
        {
          "name": "Moment d’inertie",
          "formula": "J_\\Delta = \\sum m_i r_i^2",
          "note": "Il dépend de la répartition des masses autour de l’axe $\\Delta$."
        },
        {
          "name": "Énergie cinétique de rotation",
          "formula": "E_c = \\frac{1}{2} J_\\Delta \\omega^2",
          "note": "$\\omega$ en rad/s, $J_\\Delta$ en kg·m², $E_c$ en joules."
        },
        {
          "name": "Vitesse d’un point du solide",
          "formula": "v_i = r_i \\omega",
          "note": "Tous les points ont la même vitesse angulaire $\\omega$."
        },
        {
          "name": "Moment d’inertie d’un disque homogène",
          "formula": "J_\\Delta = \\frac{1}{2} M R^2",
          "note": "M masse du disque, R son rayon ; anneau : $J_\\Delta = M R^2$ ; boule : $J_\\Delta = \\frac{2}{5} M R^2$."
        }
      ],
      "workedExample": {
        "title": "Un solide en rotation à 0,5 rad/s",
        "statement": "Un solide animé d’un mouvement de rotation autour d’un axe fixe a une vitesse angulaire de $0{,}5$ rad/s. Son moment d’inertie par rapport à l’axe de rotation est $J_\\Delta = 6 \\times 10^{-1}$ kg·m². Calcule son énergie cinétique.",
        "methodSteps": [
          "Expression : $E_c = \\frac{1}{2} J_\\Delta \\omega^2$.",
          "Application numérique : $E_c = \\frac{1}{2} \\times 6 \\times 10^{-1} \\times (0{,}5)^2$.",
          "Résultat : $E_c = 7{,}5 \\times 10^{-2}$ J."
        ],
        "conclusion": "$E_c = \\frac{1}{2} J_\\Delta \\omega^2 = \\frac{1}{2} \\times 0{,}6 \\times (0{,}5)^2 = 7{,}5 \\times 10^{-2}$ J."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Le moment d’inertie",
          "stepTheme": "Le moment d’inertie",
          "stepBadge": "Le moment d’inertie",
          "paragraphText": "• Moment d’inertie : grandeur caractéristique d’un solide en rotation, notée $J_\\Delta = \\sum m_i r_i^2$ pour l’axe $\\Delta$.\nElle dépend de la répartition des masses qui constituent le solide autour de l’axe de rotation.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p03_q1",
            "type": "mcq",
            "prompt": "Le moment d’inertie d’un solide par rapport à un axe dépend :",
            "options": [
              "De sa vitesse angulaire uniquement",
              "De la répartition des masses du solide autour de l’axe",
              "De la durée de rotation",
              "De la température du solide"
            ],
            "correctAnswerIndex": 1,
            "explanation": "$J_\\Delta = \\sum m_i r_i^2$ ne contient que les masses et leurs distances à l’axe : c’est une grandeur caractéristique du solide, liée à la répartition de ses masses autour de $\\Delta$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Tous les points ont la même vitesse angulaire",
          "stepTheme": "Tous les points ont la même vitesse angulaire",
          "stepBadge": "Tous les points ont la même vitesse angulaire",
          "paragraphText": "Dans un solide en rotation, tous les points ont la même vitesse angulaire $\\omega$ à l’instant considéré.\nEn revanche, leurs vitesses linéaires diffèrent selon leur distance à l’axe : $v_i = r_i \\omega$.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p03_q2",
            "type": "mcq",
            "prompt": "Pour les points d’un solide en rotation autour d’un axe fixe, la grandeur commune à l’instant considéré est :",
            "options": [
              "La vitesse linéaire",
              "Le rayon des trajectoires",
              "La vitesse angulaire $\\omega$",
              "La masse"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le solide tourne d’un seul bloc : $\\omega$ a la même valeur pour chaque point matériel, alors que $v_i = r_i \\omega$ dépend de $r_i$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "L’expression en rotation",
          "stepTheme": "L’expression en rotation",
          "stepBadge": "L’expression en rotation",
          "paragraphText": "En sommant les énergies cinétiques de tous les points, on obtient l’énergie cinétique de rotation.\nElle s’écrit $E_c = \\frac{1}{2} J_\\Delta \\omega^2$, où $J_\\Delta$ regroupe toute la géométrie des masses.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p03_q3",
            "type": "mcq",
            "prompt": "L’énergie cinétique d’un solide en rotation autour d’un axe fixe vaut :",
            "options": [
              "$E_c = \\frac{1}{2} J_\\Delta \\omega^2$",
              "$E_c = J_\\Delta \\omega$",
              "$E_c = \\frac{1}{2} m \\omega^2$",
              "$E_c = \\frac{1}{2} J_\\Delta v^2$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "En sommant $\\frac{1}{2} m_i (r_i \\omega)^2$ sur tous les points, on obtient $\\frac{1}{2} (\\sum m_i r_i^2) \\omega^2 = \\frac{1}{2} J_\\Delta \\omega^2$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Un calcul d’énergie cinétique de rotation",
          "stepTheme": "Un calcul d’énergie cinétique de rotation",
          "stepBadge": "Un calcul d’énergie cinétique de rotation",
          "paragraphText": "Exemple : un solide tourne autour d’un axe fixe à la vitesse angulaire $0{,}5$ rad/s ; son moment d’inertie est $6 \\times 10^{-1}$ kg·m².\nLe calcul $\\frac{1}{2} \\times 0{,}6 \\times (0{,}5)^2$ donne une énergie cinétique de $7{,}5 \\times 10^{-2}$ J.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p03_q4",
            "type": "mcq",
            "prompt": "Pour $J_\\Delta = 6 \\times 10^{-1}$ kg·m² et $\\omega = 0{,}5$ rad/s, l’énergie cinétique de rotation vaut :",
            "options": [
              "$0{,}15$ J",
              "$7{,}5 \\times 10^{-2}$ J",
              "$0{,}3$ J",
              "$1{,}5 \\times 10^{-2}$ J"
            ],
            "correctAnswerIndex": 1,
            "explanation": "$E_c = \\frac{1}{2} \\times 0{,}6 \\times (0{,}5)^2 = 0{,}3 \\times 0{,}25 = 7{,}5 \\times 10^{-2}$ J."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Piège : deux solides de même masse, deux moments différents",
          "stepTheme": "Piège : deux solides de même masse, deux moments différents",
          "stepBadge": "Piège : deux solides de même masse, deux moments différents",
          "paragraphText": "Le moment d’inertie ne dépend pas seulement de la masse totale : un anneau et un disque de même masse et de même rayon n’ont pas le même moment d’inertie.\nOn a $J_\\Delta = M R^2$ pour l’anneau et $J_\\Delta = \\frac{1}{2} M R^2$ pour le disque, car leurs masses ne sont pas réparties de la même façon.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p03_q5",
            "type": "mcq",
            "prompt": "Le moment d’inertie d’un disque homogène de masse M et de rayon R, par rapport à son axe, vaut :",
            "options": [
              "$M R^2$",
              "$\\frac{2}{5} M R^2$",
              "$\\frac{1}{2} M R^2$",
              "$\\frac{1}{12} M R^2$"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Pour un disque homogène, $J_\\Delta = \\frac{1}{2} M R^2$ : une partie de sa masse est proche de l’axe. $M R^2$ est la valeur de l’anneau (toute la masse à la distance R) et $\\frac{2}{5} M R^2$ celle de la boule."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepTitle": "Les unités en rotation",
          "stepTheme": "Les unités en rotation",
          "stepBadge": "Les unités en rotation",
          "paragraphText": "Voici les unités de l’expression de rotation.\n• L’énergie cinétique $E_c$ s’exprime en joules (J).\n• La vitesse angulaire $\\omega$ s’exprime en radians par seconde (rad/s).\n• Le moment d’inertie $J_\\Delta$ s’exprime en kilogrammes mètres carrés (kg·m²).",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p03_q6",
            "type": "mcq",
            "prompt": "L’unité du moment d’inertie $J_\\Delta$ est :",
            "options": [
              "Le kilogramme (kg)",
              "Le kilogramme mètre carré (kg·m²)",
              "Le joule (J)",
              "Le radian par seconde (rad/s)"
            ],
            "correctAnswerIndex": 1,
            "explanation": "$J_\\Delta = \\sum m_i r_i^2$ est une masse multipliée par une distance au carré : il s’exprime en kg·m²."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier l'énergie de rotation",
          "stepTheme": "Retenir : relier l'énergie de rotation",
          "stepBadge": "Retenir : relier l'énergie de rotation",
          "paragraphText": "En rotation, tous les points tournent à la même vitesse angulaire.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p03_relier",
            "type": "match",
            "prompt": "Énergie cinétique de rotation autour d'un axe fixe : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Moment d'inertie $J_\\Delta$",
                "right": "$\\sum m_i r_i^2$"
              },
              {
                "left": "$E_c$ de rotation",
                "right": "$\\frac{1}{2} J_\\Delta \\omega^2$"
              },
              {
                "left": "Vitesse d'un point à la distance $r_i$",
                "right": "$v_i = r_i \\omega$"
              },
              {
                "left": "$J_\\Delta$ d'un disque homogène",
                "right": "$\\frac{1}{2} M R^2$"
              }
            ],
            "explanation": "Le moment d'inertie $J_\\Delta = \\sum m_i r_i^2$ dépend de la répartition de la masse : un anneau et un disque de même masse n'ont pas le même. Tous les points ont la même vitesse angulaire $\\omega$, mais $v_i = r_i \\omega$. $E_c = \\frac{1}{2} J_\\Delta \\omega^2$ ; pour un disque, $J_\\Delta = \\frac{1}{2} M R^2$."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p03_q1",
          "type": "mcq",
          "prompt": "Le moment d’inertie d’un solide par rapport à un axe dépend :",
          "options": [
            "De sa vitesse angulaire uniquement",
            "De la répartition des masses du solide autour de l’axe",
            "De la durée de rotation",
            "De la température du solide"
          ],
          "correctAnswerIndex": 1,
          "explanation": "$J_\\Delta = \\sum m_i r_i^2$ ne contient que les masses et leurs distances à l’axe : c’est une grandeur caractéristique du solide, liée à la répartition de ses masses autour de $\\Delta$."
        },
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p03_q2",
          "type": "mcq",
          "prompt": "Pour les points d’un solide en rotation autour d’un axe fixe, la grandeur commune à l’instant considéré est :",
          "options": [
            "La vitesse linéaire",
            "Le rayon des trajectoires",
            "La vitesse angulaire $\\omega$",
            "La masse"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le solide tourne d’un seul bloc : $\\omega$ a la même valeur pour chaque point matériel, alors que $v_i = r_i \\omega$ dépend de $r_i$."
        },
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p03_q3",
          "type": "mcq",
          "prompt": "L’énergie cinétique d’un solide en rotation autour d’un axe fixe vaut :",
          "options": [
            "$E_c = \\frac{1}{2} J_\\Delta \\omega^2$",
            "$E_c = J_\\Delta \\omega$",
            "$E_c = \\frac{1}{2} m \\omega^2$",
            "$E_c = \\frac{1}{2} J_\\Delta v^2$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "En sommant $\\frac{1}{2} m_i (r_i \\omega)^2$ sur tous les points, on obtient $\\frac{1}{2} (\\sum m_i r_i^2) \\omega^2 = \\frac{1}{2} J_\\Delta \\omega^2$."
        },
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p03_q4",
          "type": "mcq",
          "prompt": "Pour $J_\\Delta = 6 \\times 10^{-1}$ kg·m² et $\\omega = 0{,}5$ rad/s, l’énergie cinétique de rotation vaut :",
          "options": [
            "$0{,}15$ J",
            "$7{,}5 \\times 10^{-2}$ J",
            "$0{,}3$ J",
            "$1{,}5 \\times 10^{-2}$ J"
          ],
          "correctAnswerIndex": 1,
          "explanation": "$E_c = \\frac{1}{2} \\times 0{,}6 \\times (0{,}5)^2 = 0{,}3 \\times 0{,}25 = 7{,}5 \\times 10^{-2}$ J."
        },
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p03_q5",
          "type": "mcq",
          "prompt": "Le moment d’inertie d’un disque homogène de masse M et de rayon R, par rapport à son axe, vaut :",
          "options": [
            "$M R^2$",
            "$\\frac{2}{5} M R^2$",
            "$\\frac{1}{2} M R^2$",
            "$\\frac{1}{12} M R^2$"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Pour un disque homogène, $J_\\Delta = \\frac{1}{2} M R^2$ : une partie de sa masse est proche de l’axe. $M R^2$ est la valeur de l’anneau (toute la masse à la distance R) et $\\frac{2}{5} M R^2$ celle de la boule."
        },
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p03_q6",
          "type": "mcq",
          "prompt": "L’unité du moment d’inertie $J_\\Delta$ est :",
          "options": [
            "Le kilogramme (kg)",
            "Le kilogramme mètre carré (kg·m²)",
            "Le joule (J)",
            "Le radian par seconde (rad/s)"
          ],
          "correctAnswerIndex": 1,
          "explanation": "$J_\\Delta = \\sum m_i r_i^2$ est une masse multipliée par une distance au carré : il s’exprime en kg·m²."
        },
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p03_relier",
          "type": "match",
          "prompt": "Énergie cinétique de rotation autour d'un axe fixe : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Moment d'inertie $J_\\Delta$",
              "right": "$\\sum m_i r_i^2$"
            },
            {
              "left": "$E_c$ de rotation",
              "right": "$\\frac{1}{2} J_\\Delta \\omega^2$"
            },
            {
              "left": "Vitesse d'un point à la distance $r_i$",
              "right": "$v_i = r_i \\omega$"
            },
            {
              "left": "$J_\\Delta$ d'un disque homogène",
              "right": "$\\frac{1}{2} M R^2$"
            }
          ],
          "explanation": "Le moment d'inertie $J_\\Delta = \\sum m_i r_i^2$ dépend de la répartition de la masse : un anneau et un disque de même masse n'ont pas le même. Tous les points ont la même vitesse angulaire $\\omega$, mais $v_i = r_i \\omega$. $E_c = \\frac{1}{2} J_\\Delta \\omega^2$ ; pour un disque, $J_\\Delta = \\frac{1}{2} M R^2$."
        }
      ]
    },
    {
      "id": "premiere_c_physique_l07_energie_cinetique_p04",
      "order": 4,
      "title": "Le théorème de l’énergie cinétique",
      "summary": "Dans un référentiel galiléen, la variation de l’énergie cinétique d’un solide entre deux instants égale la somme algébrique des travaux des forces extérieures entre ces instants.",
      "conceptExplanation": "Le théorème de l’énergie cinétique s’énonce ainsi : dans un référentiel galiléen, la variation de l’énergie cinétique d’un solide, entre deux instants $t_1$ et $t_2$, est égale à la somme algébrique des travaux des forces extérieures qui s’exercent sur le solide entre ces deux instants.\nOn écrit $\\Delta E_c = \\sum W_{1-2}(\\vec{F})$.\nAvant d’appliquer le théorème, la méthode impose trois précisions : le système étudié, les différentes forces qui s’exercent sur le système, et les deux instants entre lesquels on applique le théorème.",
      "keyRule": "$\\Delta E_c = \\sum W_{1-2}(\\vec{F})$ : avant tout calcul, préciser le système, les forces extérieures et les deux instants.",
      "formulas": [
        {
          "name": "Théorème de l’énergie cinétique",
          "formula": "\\Delta E_c = \\sum W_{1-2}(\\vec{F})",
          "note": "Valable dans un référentiel galiléen ; travaux algébriques des forces extérieures."
        }
      ],
      "workedExample": {
        "title": "Reconstituer l’énoncé du théorème",
        "statement": "Remets dans l’ordre ces groupes de mots pour retrouver l’énoncé du théorème de l’énergie cinétique : « est égale à la somme algébrique » ; « Dans un référentiel galiléen, » ; « des travaux de toutes les forces extérieures appliquées entre ces deux instants » ; « la variation de l’énergie cinétique d’un solide entre deux instants ».",
        "methodSteps": [
          "On commence par le sujet : « La variation de l’énergie cinétique d’un solide ».",
          "On ajoute le cadre : « entre deux instants ».",
          "On termine par : « est égale à la somme algébrique des travaux de toutes les forces extérieures appliquées entre ces deux instants »."
        ],
        "conclusion": "La phrase reconstituée est : « Dans un référentiel galiléen, la variation de l’énergie cinétique d’un solide entre deux instants est égale à la somme algébrique des travaux de toutes les forces extérieures appliquées entre ces deux instants. »"
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "L’énoncé du théorème",
          "stepTheme": "L’énoncé du théorème",
          "stepBadge": "L’énoncé du théorème",
          "paragraphText": "• Théorème de l’énergie cinétique : dans un référentiel galiléen, la variation de l’énergie cinétique d’un solide entre deux instants est égale à la somme algébrique des travaux des forces extérieures entre ces deux instants.\nIl relie donc une variation d’énergie à des travaux de forces.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p04_q1",
            "type": "mcq",
            "prompt": "D’après le théorème de l’énergie cinétique, la variation de l’énergie cinétique d’un solide entre deux instants est égale :",
            "options": [
              "À la somme algébrique des travaux des forces extérieures entre ces instants",
              "À la somme des forces extérieures",
              "Au travail de la seule force de frottement",
              "À la variation de son énergie potentielle"
            ],
            "correctAnswerIndex": 0,
            "explanation": "C’est l’énoncé du théorème : ΔEc = somme algébrique des travaux des forces extérieures entre les deux instants."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Un référentiel galiléen",
          "stepTheme": "Un référentiel galiléen",
          "stepBadge": "Un référentiel galiléen",
          "paragraphText": "Le théorème est énoncé dans un référentiel galiléen : c’est une condition d’application à ne pas oublier.\nSans ce cadre, la relation entre variation d’énergie cinétique et travaux des forces extérieures n’est pas garantie.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p04_q2",
            "type": "mcq",
            "prompt": "Le théorème de l’énergie cinétique s’applique dans :",
            "options": [
              "N’importe quel référentiel",
              "Un référentiel lié au solide",
              "Un référentiel galiléen",
              "Uniquement un référentiel en rotation"
            ],
            "correctAnswerIndex": 2,
            "explanation": "L’énoncé du théorème commence par « Dans un référentiel galiléen » : c’est sa condition de validité."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "methode",
          "stepTitle": "La méthode d’étude en trois précisions",
          "stepTheme": "La méthode d’étude en trois précisions",
          "stepBadge": "La méthode d’étude en trois précisions",
          "paragraphText": "Avant d’appliquer le théorème, on fait trois précisions.\n• Préciser le système.\n• Préciser les différentes forces qui s’exercent sur le système.\n• Préciser les deux instants entre lesquels on applique le théorème.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p04_q3",
            "type": "mcq",
            "prompt": "Avant d’appliquer le théorème de l’énergie cinétique, il faut préciser :",
            "options": [
              "Uniquement la vitesse finale",
              "Le système, les forces qui s’exercent sur lui et les deux instants",
              "Uniquement la masse du solide",
              "La couleur du solide et sa forme"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Ce sont les trois étapes de la méthode : sans système, sans liste des forces et sans les deux instants, on ne sait pas quels travaux additionner."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Des travaux algébriques",
          "stepTheme": "Des travaux algébriques",
          "stepBadge": "Des travaux algébriques",
          "paragraphText": "La somme du théorème est algébrique : chaque travail compte avec son signe.\nUn travail moteur, comme celui du poids pendant une descente, est positif ; un travail résistant, comme celui des frottements, est négatif.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p04_q4",
            "type": "mcq",
            "prompt": "Dans le théorème de l’énergie cinétique, les travaux des forces extérieures sont additionnés :",
            "options": [
              "En valeur absolue",
              "Algébriquement, chacun avec son signe",
              "En ne gardant que les travaux positifs",
              "En ne gardant que le plus grand"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L’énoncé parle de « somme algébrique » : un travail résistant, négatif, diminue la somme."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Piège : oublier une force extérieure",
          "stepTheme": "Piège : oublier une force extérieure",
          "stepBadge": "Piège : oublier une force extérieure",
          "paragraphText": "Le théorème fait intervenir toutes les forces extérieures, y compris les frottements quand ils existent.\nOublier le travail des frottements fausse la variation d’énergie cinétique : une bille qui glisse dans une cuvette arrive au fond moins vite que la vitesse prévue sans frottements.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p04_q5",
            "type": "mcq",
            "prompt": "Dans la somme des travaux du théorème, on doit inclure :",
            "options": [
              "Seulement le poids",
              "Seulement les forces motrices",
              "Toutes les forces extérieures, frottements compris s’ils existent",
              "Seulement la réaction de la piste"
            ],
            "correctAnswerIndex": 2,
            "explanation": "L’énoncé vise « toutes les forces extérieures appliquées » entre les deux instants."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "La phrase de l’énoncé à reconstituer",
          "stepTheme": "La phrase de l’énoncé à reconstituer",
          "stepBadge": "La phrase de l’énoncé à reconstituer",
          "paragraphText": "Exercice type : on donne l’énoncé du théorème découpé en groupes de mots mélangés, et il faut le reconstituer.\nLe groupe « somme algébrique » se place juste avant « des travaux de toutes les forces extérieures appliquées ».",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p04_q6",
            "type": "mcq",
            "prompt": "Dans l’énoncé du théorème de l’énergie cinétique, la variation de l’énergie cinétique d’un solide entre deux instants est égale à la somme algébrique :",
            "options": [
              "Des travaux de toutes les forces extérieures appliquées entre ces deux instants",
              "Des vitesses du solide",
              "Des masses du solide",
              "Des énergies potentielles du solide"
            ],
            "correctAnswerIndex": 0,
            "explanation": "L’énoncé complet se termine par « … la somme algébrique des travaux de toutes les forces extérieures appliquées entre ces deux instants »."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier le théorème de l'énergie cinétique",
          "stepTheme": "Retenir : relier le théorème de l'énergie cinétique",
          "stepBadge": "Retenir : relier le théorème de l'énergie cinétique",
          "paragraphText": "Le théorème relie la variation de vitesse aux travaux des forces.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p04_relier",
            "type": "match",
            "prompt": "Le théorème de l'énergie cinétique : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$\\Delta E_c$",
                "right": "$\\sum W_{1-2}(\\vec{F})$"
              },
              {
                "left": "Cadre d'application",
                "right": "Un référentiel galiléen"
              },
              {
                "left": "Forces à prendre en compte",
                "right": "Toutes les forces extérieures"
              },
              {
                "left": "Travail des frottements",
                "right": "Compté avec son signe négatif"
              }
            ],
            "explanation": "Dans un référentiel galiléen, la variation d'énergie cinétique entre deux instants est égale à la somme des travaux de toutes les forces extérieures. La somme est algébrique : un travail résistant, comme celui des frottements, compte avec son signe négatif. Avant de calculer : système, forces, deux instants."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p04_q1",
          "type": "mcq",
          "prompt": "D’après le théorème de l’énergie cinétique, la variation de l’énergie cinétique d’un solide entre deux instants est égale :",
          "options": [
            "À la somme algébrique des travaux des forces extérieures entre ces instants",
            "À la somme des forces extérieures",
            "Au travail de la seule force de frottement",
            "À la variation de son énergie potentielle"
          ],
          "correctAnswerIndex": 0,
          "explanation": "C’est l’énoncé du théorème : ΔEc = somme algébrique des travaux des forces extérieures entre les deux instants."
        },
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p04_q2",
          "type": "mcq",
          "prompt": "Le théorème de l’énergie cinétique s’applique dans :",
          "options": [
            "N’importe quel référentiel",
            "Un référentiel lié au solide",
            "Un référentiel galiléen",
            "Uniquement un référentiel en rotation"
          ],
          "correctAnswerIndex": 2,
          "explanation": "L’énoncé du théorème commence par « Dans un référentiel galiléen » : c’est sa condition de validité."
        },
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p04_q3",
          "type": "mcq",
          "prompt": "Avant d’appliquer le théorème de l’énergie cinétique, il faut préciser :",
          "options": [
            "Uniquement la vitesse finale",
            "Le système, les forces qui s’exercent sur lui et les deux instants",
            "Uniquement la masse du solide",
            "La couleur du solide et sa forme"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Ce sont les trois étapes de la méthode : sans système, sans liste des forces et sans les deux instants, on ne sait pas quels travaux additionner."
        },
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p04_q4",
          "type": "mcq",
          "prompt": "Dans le théorème de l’énergie cinétique, les travaux des forces extérieures sont additionnés :",
          "options": [
            "En valeur absolue",
            "Algébriquement, chacun avec son signe",
            "En ne gardant que les travaux positifs",
            "En ne gardant que le plus grand"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L’énoncé parle de « somme algébrique » : un travail résistant, négatif, diminue la somme."
        },
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p04_q5",
          "type": "mcq",
          "prompt": "Dans la somme des travaux du théorème, on doit inclure :",
          "options": [
            "Seulement le poids",
            "Seulement les forces motrices",
            "Toutes les forces extérieures, frottements compris s’ils existent",
            "Seulement la réaction de la piste"
          ],
          "correctAnswerIndex": 2,
          "explanation": "L’énoncé vise « toutes les forces extérieures appliquées » entre les deux instants."
        },
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p04_q6",
          "type": "mcq",
          "prompt": "Dans l’énoncé du théorème de l’énergie cinétique, la variation de l’énergie cinétique d’un solide entre deux instants est égale à la somme algébrique :",
          "options": [
            "Des travaux de toutes les forces extérieures appliquées entre ces deux instants",
            "Des vitesses du solide",
            "Des masses du solide",
            "Des énergies potentielles du solide"
          ],
          "correctAnswerIndex": 0,
          "explanation": "L’énoncé complet se termine par « … la somme algébrique des travaux de toutes les forces extérieures appliquées entre ces deux instants »."
        },
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p04_relier",
          "type": "match",
          "prompt": "Le théorème de l'énergie cinétique : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$\\Delta E_c$",
              "right": "$\\sum W_{1-2}(\\vec{F})$"
            },
            {
              "left": "Cadre d'application",
              "right": "Un référentiel galiléen"
            },
            {
              "left": "Forces à prendre en compte",
              "right": "Toutes les forces extérieures"
            },
            {
              "left": "Travail des frottements",
              "right": "Compté avec son signe négatif"
            }
          ],
          "explanation": "Dans un référentiel galiléen, la variation d'énergie cinétique entre deux instants est égale à la somme des travaux de toutes les forces extérieures. La somme est algébrique : un travail résistant, comme celui des frottements, compte avec son signe négatif. Avant de calculer : système, forces, deux instants."
        }
      ]
    },
    {
      "id": "premiere_c_physique_l07_energie_cinetique_p05",
      "order": 5,
      "title": "Applications du théorème de l’énergie cinétique",
      "summary": "Le théorème permet de déterminer une vitesse sur une piste inclinée, puis l’intensité des frottements sur la partie horizontale, ou de détecter des frottements dans une cuvette.",
      "conceptExplanation": "Exemple : un objet de masse m = 85 kg descend une piste ABC sans vitesse initiale : le plan incliné AB mesure 20 m avec un angle de 30°, et la partie horizontale BC mesure 30 m (g = 10 N/kg).\nSur AB, sans frottements, le théorème donne la vitesse en B à partir du travail du poids, le travail de la réaction étant nul car elle est perpendiculaire au déplacement.\nSur BC, l’objet s’arrête en C : le théorème fait alors apparaître le travail résistant des frottements, dont on déduit leur intensité.\nAutre exemple : une bille lâchée sur le bord d’une cuvette demi-sphérique ; si sa vitesse réelle au fond est inférieure à la vitesse calculée sans frottements, c’est la preuve qu’il existe des forces de frottement.",
      "keyRule": "Théorème appliqué trajet par trajet : le travail de la réaction normale est nul, celui des frottements est résistant et négatif.",
      "formulas": [
        {
          "name": "Vitesse en bas de la piste inclinée",
          "formula": "v_B = \\sqrt{2 g \\times AB \\times \\sin\\alpha}",
          "note": "Départ sans vitesse initiale, descente sans frottements."
        },
        {
          "name": "Intensité des frottements sur BC",
          "formula": "f = \\frac{m v_B^2}{2 \\times BC}",
          "note": "L’objet s’arrête en C : la variation d’énergie cinétique compense le travail des frottements."
        }
      ],
      "workedExample": {
        "title": "La piste ABC : descente puis arrêt",
        "statement": "Un objet de masse m = 85 kg descend une piste ABC sans vitesse initiale avant de s’arrêter en C. Données : angle de 30°, AB = 20 m, BC = 30 m, g = 10 N/kg. Détermine la vitesse en B, puis la valeur des forces de frottement sur BC.",
        "methodSteps": [
          "Sur AB, le théorème donne $\\frac{1}{2} m v_B^2 = m g \\times AB \\times \\sin\\alpha$.",
          "Vitesse en B : $v_B = \\sqrt{2 \\times 10 \\times 20 \\times 0{,}5} = 14{,}14$ m/s.",
          "Sur BC : $-\\frac{1}{2} m v_B^2 = -f \\times BC$, donc f se calcule avec m, $v_B$ et BC.",
          "Application numérique : f = $283{,}33$ N."
        ],
        "conclusion": "Sur AB : $\\frac{1}{2} m v_B^2 = m g \\times AB \\times \\sin 30°$, d’où $v_B = \\sqrt{200} \\approx 14{,}14$ m/s. Sur BC : $0 - \\frac{1}{2} m v_B^2 = -f \\times BC$, d’où f = 85 × 200 / (2 × 30) ≈ 283,33 N."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Le cadre d’une application",
          "stepTheme": "Le cadre d’une application",
          "stepBadge": "Le cadre d’une application",
          "paragraphText": "• Application du théorème : étude d’un trajet précis, entre deux positions bien choisies, avec l’inventaire complet des forces sur ce trajet.\nDans l’activité, la piste est découpée en deux trajets distincts, AB incliné puis BC horizontal, car les forces n’y sont pas les mêmes.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p05_q1",
            "type": "mcq",
            "prompt": "Dans l’activité de la piste ABC, le théorème est appliqué séparément sur AB puis sur BC car :",
            "options": [
              "La masse change entre les deux parties",
              "Les forces en jeu ne sont pas les mêmes sur les deux trajets",
              "La pesanteur change",
              "Le théorème ne vaut que sur 20 m"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Sur AB on cherche la vitesse avec le travail du poids ; sur BC interviennent en plus les frottements qui arrêtent l’objet."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "La vitesse en B : 14,14 m/s",
          "stepTheme": "La vitesse en B : 14,14 m/s",
          "stepBadge": "La vitesse en B : 14,14 m/s",
          "paragraphText": "Sur la descente AB de 20 m inclinée à 30°, le travail de la réaction est nul et celui du poids vaut $m g \\times AB \\times \\sin\\alpha$.\nLe théorème donne $\\frac{1}{2} m v_B^2 = m g \\times AB \\times \\sin\\alpha$, d’où $v_B = 14{,}14$ m/s.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p05_q2",
            "type": "mcq",
            "prompt": "Un objet de masse 85 kg part sans vitesse initiale du haut A d’une piste inclinée de 30° et glisse sans frottements sur AB = 20 m (g = 10 N/kg). Sa vitesse au point B vaut :",
            "options": [
              "$10$ m/s",
              "$14{,}14$ m/s",
              "$20$ m/s",
              "$28{,}28$ m/s"
            ],
            "correctAnswerIndex": 1,
            "explanation": "$v_B = \\sqrt{2 \\times 10 \\times 20 \\times \\sin 30°} = \\sqrt{200} \\approx 14{,}14$ m/s."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Les frottements sur BC : 283,33 N",
          "stepTheme": "Les frottements sur BC : 283,33 N",
          "stepBadge": "Les frottements sur BC : 283,33 N",
          "paragraphText": "Sur la partie horizontale BC de 30 m, le poids et la réaction ont des travaux nuls et l’objet s’arrête en C.\nToute l’énergie cinétique acquise en B est absorbée par le travail des frottements, ce qui donne f = $283{,}33$ N.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p05_q3",
            "type": "mcq",
            "prompt": "L’objet de 85 kg arrive en B à $v_B = 14{,}14$ m/s ($v_B^2 = 200$), puis parcourt la partie horizontale BC = 30 m et s’arrête en C. La valeur des forces de frottement sur BC vaut :",
            "options": [
              "$85$ N",
              "$141{,}66$ N",
              "$283{,}33$ N",
              "$850$ N"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Sur BC : $0 - \\frac{1}{2} m v_B^2 = -f \\times BC$, d’où $f = \\frac{m v_B^2}{2 \\times BC} = \\frac{85 \\times 200}{2 \\times 30} \\approx 283{,}33$ N."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Piège : une vitesse réelle plus faible révèle des frottements",
          "stepTheme": "Piège : une vitesse réelle plus faible révèle des frottements",
          "stepBadge": "Piège : une vitesse réelle plus faible révèle des frottements",
          "paragraphText": "Exemple : une bille de 100 g est lâchée sans vitesse du bord d’une cuvette demi-sphérique de rayon $0{,}5$ m (g = 10 N/kg). Sans frottements, elle devrait atteindre le fond à $\\sqrt{2gR} = 3{,}16$ m/s.\nElle n’y arrive qu’à 2,5 m/s : on conclut que la bille est bien soumise à des forces de frottement.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p05_q4",
            "type": "mcq",
            "prompt": "Une bille lâchée du bord d’une cuvette de rayon 0,5 m devrait arriver au fond à 3,16 m/s sans frottements. Si sa vitesse réelle au fond n’est que de 2,5 m/s, on conclut que :",
            "options": [
              "Le théorème est faux",
              "La masse a diminué",
              "La pesanteur a changé",
              "La bille est soumise à des forces de frottement"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Sans frottements, seul le poids travaille et la bille atteindrait 3,16 m/s. Une vitesse plus faible signifie qu’un travail négatif supplémentaire s’exerce : celui des forces de frottement."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Le travail des frottements dans la cuvette",
          "stepTheme": "Le travail des frottements dans la cuvette",
          "stepBadge": "Le travail des frottements dans la cuvette",
          "paragraphText": "En réappliquant le théorème entre le bord et le fond de la cuvette avec la vitesse réelle, on trouve le travail des frottements : $W_f = \\frac{1}{2} m v^2 - m g R$.\nCe travail est négatif, égal à $-0{,}19$ J, et l’intensité des frottements vaut alors $0{,}24$ N le long du quart de cercle.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p05_q5",
            "type": "mcq",
            "prompt": "Une bille de masse m = 100 g, lâchée sans vitesse du bord d’une cuvette demi-sphérique de rayon R = 0,5 m, arrive au fond à v = 2,5 m/s (g = 10 N/kg). Le travail total des forces de frottement vaut :",
            "options": [
              "$-0{,}19$ J",
              "$0{,}19$ J",
              "$-0{,}5$ J",
              "$0{,}31$ J"
            ],
            "correctAnswerIndex": 0,
            "explanation": "$W_f = \\frac{1}{2} m v^2 - m g R = \\frac{1}{2} \\times 0{,}1 \\times 2{,}5^2 - 0{,}1 \\times 10 \\times 0{,}5 = 0{,}3125 - 0{,}5 = -0{,}1875$ J, soit environ $-0{,}19$ J."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "La démarche complète d’une application",
          "stepTheme": "La démarche complète d’une application",
          "stepBadge": "La démarche complète d’une application",
          "paragraphText": "Toute application du théorème suit la même démarche ordonnée.\n• Préciser le système.\n• Faire l’inventaire des forces.\n• Écrire le théorème entre les deux positions.\n• Isoler l’inconnue et faire l’application numérique.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p05_q6",
            "type": "mcq",
            "prompt": "Dans la démarche d’application du théorème de l’énergie cinétique, la première étape est de :",
            "options": [
              "Faire l’application numérique",
              "Préciser le système étudié",
              "Calculer la vitesse finale",
              "Négliger les frottements"
            ],
            "correctAnswerIndex": 1,
            "explanation": "On commence toujours par « Système : … », puis l’inventaire des forces : sans système défini, on ne sait pas quelles forces sont extérieures."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les applications du théorème",
          "stepTheme": "Retenir : relier les applications du théorème",
          "stepBadge": "Retenir : relier les applications du théorème",
          "paragraphText": "On applique le théorème trajet par trajet.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_c_physique_l07_energie_cinetique_p05_relier",
            "type": "match",
            "prompt": "Applications du théorème de l'énergie cinétique (descente AB = 20 m inclinée à 30°, départ sans vitesse, puis arrêt sur BC = 30 m horizontal) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Vitesse en B",
                "right": "$\\sqrt{2 g \\times AB \\times \\sin\\alpha}$ ≈ 14,14 m/s"
              },
              {
                "left": "Travail de la réaction normale",
                "right": "Nul"
              },
              {
                "left": "Frottements sur BC",
                "right": "$f = \\frac{m v_B^2}{2 \\times BC}$"
              },
              {
                "left": "Vitesse réelle plus faible que prévu",
                "right": "Révèle des frottements"
              }
            ],
            "explanation": "Sur AB, seul le poids travaille : $v_B = \\sqrt{2 \\times 10 \\times 20 \\times 0{,}5} = \\sqrt{200} \\approx 14{,}14$ m/s. Sur BC, l'énergie cinétique est dissipée par les frottements : $f = \\frac{m v_B^2}{2 \\times BC}$ (283,33 N dans l'exemple du cours). Une vitesse mesurée plus faible que prévu révèle des frottements."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p05_q1",
          "type": "mcq",
          "prompt": "Dans l’activité de la piste ABC, le théorème est appliqué séparément sur AB puis sur BC car :",
          "options": [
            "La masse change entre les deux parties",
            "Les forces en jeu ne sont pas les mêmes sur les deux trajets",
            "La pesanteur change",
            "Le théorème ne vaut que sur 20 m"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Sur AB on cherche la vitesse avec le travail du poids ; sur BC interviennent en plus les frottements qui arrêtent l’objet."
        },
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p05_q2",
          "type": "mcq",
          "prompt": "Un objet de masse 85 kg part sans vitesse initiale du haut A d’une piste inclinée de 30° et glisse sans frottements sur AB = 20 m (g = 10 N/kg). Sa vitesse au point B vaut :",
          "options": [
            "$10$ m/s",
            "$14{,}14$ m/s",
            "$20$ m/s",
            "$28{,}28$ m/s"
          ],
          "correctAnswerIndex": 1,
          "explanation": "$v_B = \\sqrt{2 \\times 10 \\times 20 \\times \\sin 30°} = \\sqrt{200} \\approx 14{,}14$ m/s."
        },
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p05_q3",
          "type": "mcq",
          "prompt": "L’objet de 85 kg arrive en B à $v_B = 14{,}14$ m/s ($v_B^2 = 200$), puis parcourt la partie horizontale BC = 30 m et s’arrête en C. La valeur des forces de frottement sur BC vaut :",
          "options": [
            "$85$ N",
            "$141{,}66$ N",
            "$283{,}33$ N",
            "$850$ N"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Sur BC : $0 - \\frac{1}{2} m v_B^2 = -f \\times BC$, d’où $f = \\frac{m v_B^2}{2 \\times BC} = \\frac{85 \\times 200}{2 \\times 30} \\approx 283{,}33$ N."
        },
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p05_q4",
          "type": "mcq",
          "prompt": "Une bille lâchée du bord d’une cuvette de rayon 0,5 m devrait arriver au fond à 3,16 m/s sans frottements. Si sa vitesse réelle au fond n’est que de 2,5 m/s, on conclut que :",
          "options": [
            "Le théorème est faux",
            "La masse a diminué",
            "La pesanteur a changé",
            "La bille est soumise à des forces de frottement"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Sans frottements, seul le poids travaille et la bille atteindrait 3,16 m/s. Une vitesse plus faible signifie qu’un travail négatif supplémentaire s’exerce : celui des forces de frottement."
        },
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p05_q5",
          "type": "mcq",
          "prompt": "Une bille de masse m = 100 g, lâchée sans vitesse du bord d’une cuvette demi-sphérique de rayon R = 0,5 m, arrive au fond à v = 2,5 m/s (g = 10 N/kg). Le travail total des forces de frottement vaut :",
          "options": [
            "$-0{,}19$ J",
            "$0{,}19$ J",
            "$-0{,}5$ J",
            "$0{,}31$ J"
          ],
          "correctAnswerIndex": 0,
          "explanation": "$W_f = \\frac{1}{2} m v^2 - m g R = \\frac{1}{2} \\times 0{,}1 \\times 2{,}5^2 - 0{,}1 \\times 10 \\times 0{,}5 = 0{,}3125 - 0{,}5 = -0{,}1875$ J, soit environ $-0{,}19$ J."
        },
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p05_q6",
          "type": "mcq",
          "prompt": "Dans la démarche d’application du théorème de l’énergie cinétique, la première étape est de :",
          "options": [
            "Faire l’application numérique",
            "Préciser le système étudié",
            "Calculer la vitesse finale",
            "Négliger les frottements"
          ],
          "correctAnswerIndex": 1,
          "explanation": "On commence toujours par « Système : … », puis l’inventaire des forces : sans système défini, on ne sait pas quelles forces sont extérieures."
        },
        {
          "id": "premiere_c_physique_l07_energie_cinetique_p05_relier",
          "type": "match",
          "prompt": "Applications du théorème de l'énergie cinétique (descente AB = 20 m inclinée à 30°, départ sans vitesse, puis arrêt sur BC = 30 m horizontal) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Vitesse en B",
              "right": "$\\sqrt{2 g \\times AB \\times \\sin\\alpha}$ ≈ 14,14 m/s"
            },
            {
              "left": "Travail de la réaction normale",
              "right": "Nul"
            },
            {
              "left": "Frottements sur BC",
              "right": "$f = \\frac{m v_B^2}{2 \\times BC}$"
            },
            {
              "left": "Vitesse réelle plus faible que prévu",
              "right": "Révèle des frottements"
            }
          ],
          "explanation": "Sur AB, seul le poids travaille : $v_B = \\sqrt{2 \\times 10 \\times 20 \\times 0{,}5} = \\sqrt{200} \\approx 14{,}14$ m/s. Sur BC, l'énergie cinétique est dissipée par les frottements : $f = \\frac{m v_B^2}{2 \\times BC}$ (283,33 N dans l'exemple du cours). Une vitesse mesurée plus faible que prévu révèle des frottements."
        }
      ]
    }
  ]
};
