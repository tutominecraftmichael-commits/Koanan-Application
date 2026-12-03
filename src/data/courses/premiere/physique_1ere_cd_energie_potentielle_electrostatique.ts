import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Énergie potentielle électrostatique » (format v2 : mini-leçons de 5 à 8 étapes).
// Source : ecole-ci.org — « Énergie potentielle électrostatique » (document PDF officiel, Physique-Chimie 1ère CD, lot P08)
export const PHYSIQUE_1ERE_CD_L02_ENERGIE_POTENTIELLE_ELECTROSTATIQUE: CurriculumChapter = {
  "id": "premiere_c_physique_l02_energie_potentielle_electrostatique",
  "subjectId": "physique_chimie",
  "gradeLevel": "premiere_c",
  "alsoForGrades": [
    "premiere_d"
  ],
  "order": 2,
  "title": "Leçon 2 : Énergie potentielle électrostatique",
  "summary": "Dans un champ électrostatique uniforme, une particule chargée subit la force F = qE, dont le travail s'exprime aussi à l'aide de la différence de potentiel : W = q × UAB. La leçon définit alors l'énergie potentielle électrostatique Ep = qV, l'énergie mécanique de la particule et l'électronvolt.",
  "contentVersion": 2,
  "source": "ecole-ci.org — « Énergie potentielle électrostatique » (document PDF officiel, Physique-Chimie 1ère CD, lot P08)",
  "points": [
    {
      "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p01",
      "order": 1,
      "title": "Travail d'une force électrostatique dans un champ uniforme",
      "summary": "Une charge q dans un champ uniforme E subit F = qE ; le travail de cette force de A vers B vaut qE · AB.",
      "conceptExplanation": "Une particule de charge électrique q, placée dans un champ électrostatique $\\vec{E}$ uniforme, subit la force électrostatique $\\vec{F} = q\\vec{E}$.\nLorsque le point d'application de la force se déplace du point A au point B, le travail de la force est $W(\\vec{F}) = \\vec{F} \\cdot \\overrightarrow{AB} = q\\vec{E} \\cdot \\overrightarrow{AB}$.\nLes unités sont cohérentes : le travail en joules (J), la charge en coulombs (C), le champ en volts par mètre (V/m) et le déplacement en mètres (m).\nComme le poids, la force électrostatique est une force conservative : d'après les exercices de la leçon, son travail entre deux points ne dépend pas du chemin suivi.",
      "keyRule": "Force électrostatique : F = qE ; son travail de A vers B : W = qE · AB, indépendant du chemin suivi.",
      "formulas": [
        {
          "name": "Force électrostatique",
          "formula": "\\vec{F} = q \\times \\vec{E}",
          "note": "q en coulombs, E en V/m, F en newtons ; le sens de F dépend du signe de q."
        },
        {
          "name": "Travail de la force électrostatique",
          "formula": "W_{A \\to B}(\\vec{F}) = q \\, \\vec{E} \\cdot \\overrightarrow{AB}",
          "note": "Travail en joules pour le déplacement de A vers B."
        }
      ],
      "workedExample": {
        "title": "Les deux expressions à retenir",
        "statement": "Écris l'expression du travail de la force électrostatique dans un champ uniforme, puis complète la phrase : le travail de la force électrostatique appliquée à une particule chargée entre deux points est égal à la diminution de quoi ?",
        "methodSteps": [
          "Le travail s'écrit W = qE · AB, et aussi W = q(VA − VB) avec les potentiels des deux points.",
          "Phrase exacte à retenir : ce travail est égal à la diminution de l'énergie potentielle électrostatique.",
          "On rappelle aussi l'énergie potentielle au point M : Ep = q × VM."
        ],
        "conclusion": "Dans un champ uniforme, W(A→B) = q·E⃗·AB⃗. Le travail de la force électrostatique appliquée à une particule chargée entre deux points est égal à la diminution de son énergie potentielle électrostatique."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La force électrostatique F = qE",
          "stepTheme": "La force électrostatique F = qE",
          "stepBadge": "La force électrostatique F = qE",
          "paragraphText": "• Force électrostatique : force subie par une particule de charge q placée dans un champ électrostatique $\\vec{E}$.\nElle vaut $\\vec{F} = q\\vec{E}$ : si q est positive, $\\vec{F}$ a le même sens que $\\vec{E}$ ; si q est négative, elle est de sens opposé.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p01_q1",
            "type": "mcq",
            "prompt": "La force subie par une particule de charge q dans un champ électrostatique E s'écrit :",
            "options": [
              "$\\vec{F} = \\frac{\\vec{E}}{q}$",
              "$\\vec{F} = q \\times \\vec{E}$",
              "$\\vec{F} = \\frac{q}{\\vec{E}}$",
              "$\\vec{F} = q + \\vec{E}$"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La force électrostatique est le produit de la charge par le champ : F⃗ = q·E⃗."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Le travail : W = qE · AB",
          "stepTheme": "Le travail : W = qE · AB",
          "stepBadge": "Le travail : W = qE · AB",
          "paragraphText": "Lorsque la particule se déplace de A vers B, le travail de la force électrostatique est le produit scalaire $W = \\vec{F} \\cdot \\overrightarrow{AB}$.\nEn remplaçant $\\vec{F}$ par $q\\vec{E}$, on obtient $W = q\\vec{E} \\cdot \\overrightarrow{AB}$.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p01_q2",
            "type": "mcq",
            "prompt": "Le travail de la force électrostatique pour un déplacement de A vers B s'écrit :",
            "options": [
              "$W = q \\times \\vec{E} \\cdot \\overrightarrow{AB}$",
              "$W = \\frac{q}{E} \\times AB$",
              "$W = E \\times \\overrightarrow{AB}$ sans la charge",
              "$W = q + E + AB$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Le travail est le produit scalaire F⃗·AB⃗, et F⃗ = qE⃗ : W = qE⃗·AB⃗."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Les unités du travail électrostatique",
          "stepTheme": "Les unités du travail électrostatique",
          "stepBadge": "Les unités du travail électrostatique",
          "paragraphText": "Les unités de la formule : le travail en joules (J), la charge en coulombs (C), le champ en volts par mètre (V/m) et le déplacement en mètres (m).\nVérifier ces unités avant un calcul évite les erreurs de conversion.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p01_q3",
            "type": "mcq",
            "prompt": "Dans l'expression du travail de la force électrostatique, le champ E s'exprime en :",
            "options": [
              "Coulombs (C)",
              "Joules (J)",
              "Volts (V)",
              "Volts par mètre (V/m)"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Dans W = qE⃗·AB⃗ : W en J, q en C, E en V/m et AB en m."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Le travail ne dépend pas du chemin suivi",
          "stepTheme": "Le travail ne dépend pas du chemin suivi",
          "stepBadge": "Le travail ne dépend pas du chemin suivi",
          "paragraphText": "On peut se demander si le travail de la force électrostatique dépend des chemins suivis par une charge pour aller de A à B.\nLa réponse est non : comme pour le poids, seuls les points de départ et d'arrivée comptent.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p01_q4",
            "type": "mcq",
            "prompt": "Le travail de la force électrostatique entre deux points A et B dépend du chemin suivi :",
            "options": [
              "Vrai, il faut connaître la trajectoire",
              "Vrai, uniquement pour les charges négatives",
              "Faux, il ne dépend que des points A et B",
              "Faux, car ce travail est toujours nul"
            ],
            "correctAnswerIndex": 2,
            "explanation": "W = q·(VA − VB) ne dépend que des points A et B : la force électrostatique est conservative, le chemin suivi n'intervient pas."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "La force sur la charge d'un pendule électrostatique",
          "stepTheme": "La force sur la charge d'un pendule électrostatique",
          "stepBadge": "La force sur la charge d'un pendule électrostatique",
          "paragraphText": "Exemple : un pendule porte une charge q = 8·10⁻⁸ C, de masse 1 g, placée entre deux plaques où le champ vaut 10⁵ V/m.\nLa force électrostatique qui s'exerce sur la charge vaut donc $F_e = q \\times E$, à comparer au poids mg = 0,01 N.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p01_q5",
            "type": "mcq",
            "prompt": "Calcule la force électrostatique exercée sur une charge q = 8·10⁻⁸ C placée dans un champ uniforme E = 10⁵ V/m :",
            "options": [
              "$8 \\times 10^{-3}$ N",
              "$8 \\times 10^{-13}$ N",
              "$0{,}8$ N",
              "$8 \\times 10^{3}$ N"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Fe = q × E = 8·10⁻⁸ × 10⁵ = 8·10⁻³ N : c'est la force qui écarte le pendule de la verticale."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "Un travail nul : déplacement sur une équipotentielle",
          "stepTheme": "Un travail nul : déplacement sur une équipotentielle",
          "stepBadge": "Un travail nul : déplacement sur une équipotentielle",
          "paragraphText": "Le travail de la force électrostatique peut être nul : c'est le cas lorsqu'on déplace la charge sur une surface équipotentielle.\nLe déplacement est alors perpendiculaire au champ, et le produit scalaire est nul.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p01_q6",
            "type": "mcq",
            "prompt": "Le travail de la force électrostatique est nul lorsque la charge se déplace :",
            "options": [
              "Le long d'une ligne de champ",
              "Sur une surface équipotentielle",
              "Uniquement si la charge est nulle",
              "Jamais, quel que soit le déplacement"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Sur une surface équipotentielle, VA = VB donc W = q·(VA − VB) = 0 : le déplacement est perpendiculaire au champ."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier le travail électrostatique",
          "stepTheme": "Retenir : relier le travail électrostatique",
          "stepBadge": "Retenir : relier le travail électrostatique",
          "paragraphText": "Dans un champ uniforme, le travail ne dépend pas du chemin.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p01_relier",
            "type": "match",
            "prompt": "Travail d'une force électrostatique dans un champ uniforme (exemple : charge de $8 \\times 10^{-8}$ C dans un champ de $10^{5}$ V/m) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Force électrostatique",
                "right": "$\\vec{F} = q\\vec{E}$"
              },
              {
                "left": "Travail de A vers B",
                "right": "$q\\,\\vec{E} \\cdot \\overrightarrow{AB}$"
              },
              {
                "left": "Force sur la charge de l'exemple",
                "right": "$8 \\times 10^{-3}$ N"
              },
              {
                "left": "Déplacement sur une équipotentielle",
                "right": "Travail nul"
              }
            ],
            "explanation": "La force électrostatique vaut $\\vec{F} = q\\vec{E}$ ; son travail de A vers B est $q\\,\\vec{E} \\cdot \\overrightarrow{AB}$, indépendant du chemin suivi. Exemple : $F = 8 \\times 10^{-8} \\times 10^{5} = 8 \\times 10^{-3}$ N. Sur une équipotentielle, le déplacement est perpendiculaire au champ : travail nul."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p01_q1",
          "type": "mcq",
          "prompt": "La force subie par une particule de charge q dans un champ électrostatique E s'écrit :",
          "options": [
            "$\\vec{F} = \\frac{\\vec{E}}{q}$",
            "$\\vec{F} = q \\times \\vec{E}$",
            "$\\vec{F} = \\frac{q}{\\vec{E}}$",
            "$\\vec{F} = q + \\vec{E}$"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La force électrostatique est le produit de la charge par le champ : F⃗ = q·E⃗."
        },
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p01_q2",
          "type": "mcq",
          "prompt": "Le travail de la force électrostatique pour un déplacement de A vers B s'écrit :",
          "options": [
            "$W = q \\times \\vec{E} \\cdot \\overrightarrow{AB}$",
            "$W = \\frac{q}{E} \\times AB$",
            "$W = E \\times \\overrightarrow{AB}$ sans la charge",
            "$W = q + E + AB$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Le travail est le produit scalaire F⃗·AB⃗, et F⃗ = qE⃗ : W = qE⃗·AB⃗."
        },
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p01_q3",
          "type": "mcq",
          "prompt": "Dans l'expression du travail de la force électrostatique, le champ E s'exprime en :",
          "options": [
            "Coulombs (C)",
            "Joules (J)",
            "Volts (V)",
            "Volts par mètre (V/m)"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Dans W = qE⃗·AB⃗ : W en J, q en C, E en V/m et AB en m."
        },
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p01_q4",
          "type": "mcq",
          "prompt": "Le travail de la force électrostatique entre deux points A et B dépend du chemin suivi :",
          "options": [
            "Vrai, il faut connaître la trajectoire",
            "Vrai, uniquement pour les charges négatives",
            "Faux, il ne dépend que des points A et B",
            "Faux, car ce travail est toujours nul"
          ],
          "correctAnswerIndex": 2,
          "explanation": "W = q·(VA − VB) ne dépend que des points A et B : la force électrostatique est conservative, le chemin suivi n'intervient pas."
        },
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p01_q5",
          "type": "mcq",
          "prompt": "Calcule la force électrostatique exercée sur une charge q = 8·10⁻⁸ C placée dans un champ uniforme E = 10⁵ V/m :",
          "options": [
            "$8 \\times 10^{-3}$ N",
            "$8 \\times 10^{-13}$ N",
            "$0{,}8$ N",
            "$8 \\times 10^{3}$ N"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Fe = q × E = 8·10⁻⁸ × 10⁵ = 8·10⁻³ N : c'est la force qui écarte le pendule de la verticale."
        },
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p01_q6",
          "type": "mcq",
          "prompt": "Le travail de la force électrostatique est nul lorsque la charge se déplace :",
          "options": [
            "Le long d'une ligne de champ",
            "Sur une surface équipotentielle",
            "Uniquement si la charge est nulle",
            "Jamais, quel que soit le déplacement"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Sur une surface équipotentielle, VA = VB donc W = q·(VA − VB) = 0 : le déplacement est perpendiculaire au champ."
        },
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p01_relier",
          "type": "match",
          "prompt": "Travail d'une force électrostatique dans un champ uniforme (exemple : charge de $8 \\times 10^{-8}$ C dans un champ de $10^{5}$ V/m) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Force électrostatique",
              "right": "$\\vec{F} = q\\vec{E}$"
            },
            {
              "left": "Travail de A vers B",
              "right": "$q\\,\\vec{E} \\cdot \\overrightarrow{AB}$"
            },
            {
              "left": "Force sur la charge de l'exemple",
              "right": "$8 \\times 10^{-3}$ N"
            },
            {
              "left": "Déplacement sur une équipotentielle",
              "right": "Travail nul"
            }
          ],
          "explanation": "La force électrostatique vaut $\\vec{F} = q\\vec{E}$ ; son travail de A vers B est $q\\,\\vec{E} \\cdot \\overrightarrow{AB}$, indépendant du chemin suivi. Exemple : $F = 8 \\times 10^{-8} \\times 10^{5} = 8 \\times 10^{-3}$ N. Sur une équipotentielle, le déplacement est perpendiculaire au champ : travail nul."
        }
      ]
    },
    {
      "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p02",
      "order": 2,
      "title": "Différence de potentiel, sens du champ et équipotentiels",
      "summary": "La ddp entre A et B vaut UAB = VA − VB ; le champ E va dans le sens des potentiels décroissants et E = U divisé par d entre deux plaques.",
      "conceptExplanation": "Dans un champ électrostatique $\\vec{E}$ uniforme, la différence de potentiels (ddp, ou tension) entre deux points A et B est $U_{AB} = V_A - V_B$.\nLe champ $\\vec{E}$ est orienté dans le sens des potentiels décroissants.\nUn équipotentiel est l'ensemble des points qui ont le même potentiel électrostatique ; les équipotentiels sont des droites (des plans) perpendiculaires aux lignes de champ.\nEntre les plaques P et N d'un condensateur plan, distantes de d et soumises à la tension U = VP − VN, le champ vaut $E = \\frac{U}{d}$.",
      "keyRule": "UAB = VA − VB ; E pointe vers les potentiels décroissants ; entre deux plaques, E = U divisé par d.",
      "formulas": [
        {
          "name": "Différence de potentiel",
          "formula": "U_{AB} = V_A - V_B",
          "note": "La ddp (ou tension) entre A et B s'exprime en volts."
        },
        {
          "name": "Champ entre deux plaques",
          "formula": "E = \\frac{U}{d}",
          "note": "U : tension entre les plaques en volts ; d : distance entre les plaques en mètres ; E en V/m."
        }
      ],
      "workedExample": {
        "title": "Le champ et la tension dans un condensateur plan",
        "statement": "Un champ électrostatique uniforme règne entre les plaques positive P et négative N d'un condensateur plan, distantes de d = 5 cm, sous la tension U = 6 V. Calcule la valeur du champ, puis la ddp UAB entre les points A et B situés respectivement à 1 cm de P et à 2 cm de N.",
        "methodSteps": [
          "Le champ vaut E = U divisé par d, avec d = 0,05 m : E = 120 V/m.",
          "La distance entre les équipotentielles passant par A et par B vaut d' = 5 − 1 − 2 = 2 cm.",
          "La ddp cherchée vaut UAB = E × d' = 120 × 0,02 = 2,4 V."
        ],
        "conclusion": "E = U/d = 6 / 0,05 = 120 V/m. Les équipotentielles passant par A et B sont distantes de 5 − 1 − 2 = 2 cm, donc UAB = E × 0,02 = 2,4 V."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La différence de potentiel UAB = VA − VB",
          "stepTheme": "La différence de potentiel UAB = VA − VB",
          "stepBadge": "La différence de potentiel UAB = VA − VB",
          "paragraphText": "• Différence de potentiel (ddp ou tension) : entre deux points A et B d'un champ uniforme, elle est donnée par $U_{AB} = V_A - V_B$.\nElle s'exprime en volts (V), comme les potentiels VA et VB.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p02_q1",
            "type": "mcq",
            "prompt": "La différence de potentiel entre les points A et B est définie par :",
            "options": [
              "$U_{AB} = V_A - V_B$",
              "$U_{AB} = V_A + V_B$",
              "$U_{AB} = V_A \\times V_B$",
              "$U_{AB} = V_B - V_A$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Par définition, UAB = VA − VB (potentiel du premier point moins celui du second)."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "piege",
          "stepTitle": "Le champ va vers les potentiels décroissants",
          "stepTheme": "Le champ va vers les potentiels décroissants",
          "stepBadge": "Le champ va vers les potentiels décroissants",
          "paragraphText": "Piège fréquent : inverser ce sens et croire que le champ pointe vers les potentiels croissants.\nLe champ $\\vec{E}$ est dans le sens des potentiels décroissants.\nConnaître le sens de $\\vec{E}$ permet donc de comparer les potentiels de deux points : si $\\vec{E}$ va de B vers A, alors VB > VA.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p02_q2",
            "type": "mcq",
            "prompt": "Le vecteur champ électrostatique E est orienté :",
            "options": [
              "Dans le sens des potentiels croissants",
              "Perpendiculairement aux potentiels",
              "Dans le sens des potentiels décroissants",
              "Sans rapport avec les potentiels"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le champ électrostatique est orienté dans le sens des potentiels décroissants."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "Les équipotentiels",
          "stepTheme": "Les équipotentiels",
          "stepBadge": "Les équipotentiels",
          "paragraphText": "• Équipotentiel : ensemble des points qui ont le même potentiel électrostatique.\nDans un champ uniforme, les équipotentiels sont des droites (ou des plans) perpendiculaires aux lignes de champ : le champ $\\vec{E}$ est perpendiculaire aux surfaces équipotentielles.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p02_q3",
            "type": "mcq",
            "prompt": "Un équipotentiel est l'ensemble des points qui ont :",
            "options": [
              "La même charge électrique",
              "Le même potentiel électrostatique",
              "La même énergie cinétique",
              "La même vitesse"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Un équipotentiel regroupe tous les points de même potentiel électrostatique."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Le champ entre les plaques : E = U divisé par d",
          "stepTheme": "Le champ entre les plaques : E = U divisé par d",
          "stepBadge": "Le champ entre les plaques : E = U divisé par d",
          "paragraphText": "Pour les points P et N situés sur les plaques, la ddp VP − VN = U est la tension appliquée aux plaques.\nLe champ entre les plaques vaut alors $E = \\frac{V_P - V_N}{d} = \\frac{U}{d}$, ce qui donne aussi l'unité du champ : le volt par mètre.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p02_q4",
            "type": "mcq",
            "prompt": "Le champ électrostatique entre deux plaques distantes de d, soumises à la tension U, vaut :",
            "options": [
              "$E = U \\times d$",
              "$E = \\frac{d}{U}$",
              "$E = \\frac{U}{d}$",
              "$E = U + d$"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Entre les plaques, E = (VP − VN)/d = U/d, d'où l'unité du champ : le volt par mètre."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "methode",
          "stepTitle": "Un calcul de champ : E = 120 V/m",
          "stepTheme": "Un calcul de champ : E = 120 V/m",
          "stepBadge": "Un calcul de champ : E = 120 V/m",
          "paragraphText": "Exemple : des plaques distantes de d = 5 cm, soit 0,05 m, sont soumises à une tension U = 6 V.\nOn convertit la distance en mètres avant d'appliquer la formule du champ.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p02_q5",
            "type": "mcq",
            "prompt": "Calcule le champ entre deux plaques parallèles soumises à U = 6 V et distantes de d = 5 cm :",
            "options": [
              "1,2 V/m",
              "30 V/m",
              "0,3 V/m",
              "120 V/m"
            ],
            "correctAnswerIndex": 3,
            "explanation": "E = U/d = 6 / 0,05 = 120 V/m (d converti en mètres)."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "La ddp entre deux équipotentielles : UAB = 2,4 V",
          "stepTheme": "La ddp entre deux équipotentielles : UAB = 2,4 V",
          "stepBadge": "La ddp entre deux équipotentielles : UAB = 2,4 V",
          "paragraphText": "Exemple : dans un condensateur plan (d = 5 cm, E = 120 V/m), le point A est à 1 cm de la plaque P et le point B à 2 cm de la plaque N : les équipotentielles qui passent par A et B sont distantes de d' = 2 cm.\nOn calcule alors la ddp par $U_{AB} = E \\times d'$.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p02_q6",
            "type": "mcq",
            "prompt": "Dans un champ uniforme E = 120 V/m, les équipotentielles passant par A et B sont distantes de d' = 2 cm (A du côté de la plaque positive). La ddp UAB vaut :",
            "options": [
              "2,4 V",
              "6 V",
              "240 V",
              "1,2 V"
            ],
            "correctAnswerIndex": 0,
            "explanation": "UAB = E × d' = 120 × 0,02 = 2,4 V."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier potentiel et champ",
          "stepTheme": "Retenir : relier potentiel et champ",
          "stepBadge": "Retenir : relier potentiel et champ",
          "paragraphText": "Le champ descend les potentiels.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p02_relier",
            "type": "match",
            "prompt": "Différence de potentiel et champ entre deux plaques (exemple : d = 5 cm, U = 6 V ; A à 1 cm de P, B à 2 cm de N) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$U_{AB}$",
                "right": "$V_A - V_B$"
              },
              {
                "left": "Sens de $\\vec{E}$",
                "right": "Vers les potentiels décroissants"
              },
              {
                "left": "Champ entre les plaques",
                "right": "120 V/m"
              },
              {
                "left": "$U_{AB}$ dans l'exemple",
                "right": "2,4 V"
              }
            ],
            "explanation": "$U_{AB} = V_A - V_B$. Le champ pointe vers les potentiels décroissants ; les équipotentielles lui sont perpendiculaires. $E = \\frac{U}{d} = \\frac{6}{0{,}05} = 120$ V/m. A et B sont distants de $5 - 1 - 2 = 2$ cm le long du champ : $U_{AB} = 120 \\times 0{,}02 = 2{,}4$ V."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p02_q1",
          "type": "mcq",
          "prompt": "La différence de potentiel entre les points A et B est définie par :",
          "options": [
            "$U_{AB} = V_A - V_B$",
            "$U_{AB} = V_A + V_B$",
            "$U_{AB} = V_A \\times V_B$",
            "$U_{AB} = V_B - V_A$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Par définition, UAB = VA − VB (potentiel du premier point moins celui du second)."
        },
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p02_q2",
          "type": "mcq",
          "prompt": "Le vecteur champ électrostatique E est orienté :",
          "options": [
            "Dans le sens des potentiels croissants",
            "Perpendiculairement aux potentiels",
            "Dans le sens des potentiels décroissants",
            "Sans rapport avec les potentiels"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le champ électrostatique est orienté dans le sens des potentiels décroissants."
        },
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p02_q3",
          "type": "mcq",
          "prompt": "Un équipotentiel est l'ensemble des points qui ont :",
          "options": [
            "La même charge électrique",
            "Le même potentiel électrostatique",
            "La même énergie cinétique",
            "La même vitesse"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Un équipotentiel regroupe tous les points de même potentiel électrostatique."
        },
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p02_q4",
          "type": "mcq",
          "prompt": "Le champ électrostatique entre deux plaques distantes de d, soumises à la tension U, vaut :",
          "options": [
            "$E = U \\times d$",
            "$E = \\frac{d}{U}$",
            "$E = \\frac{U}{d}$",
            "$E = U + d$"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Entre les plaques, E = (VP − VN)/d = U/d, d'où l'unité du champ : le volt par mètre."
        },
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p02_q5",
          "type": "mcq",
          "prompt": "Calcule le champ entre deux plaques parallèles soumises à U = 6 V et distantes de d = 5 cm :",
          "options": [
            "1,2 V/m",
            "30 V/m",
            "0,3 V/m",
            "120 V/m"
          ],
          "correctAnswerIndex": 3,
          "explanation": "E = U/d = 6 / 0,05 = 120 V/m (d converti en mètres)."
        },
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p02_q6",
          "type": "mcq",
          "prompt": "Dans un champ uniforme E = 120 V/m, les équipotentielles passant par A et B sont distantes de d' = 2 cm (A du côté de la plaque positive). La ddp UAB vaut :",
          "options": [
            "2,4 V",
            "6 V",
            "240 V",
            "1,2 V"
          ],
          "correctAnswerIndex": 0,
          "explanation": "UAB = E × d' = 120 × 0,02 = 2,4 V."
        },
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p02_relier",
          "type": "match",
          "prompt": "Différence de potentiel et champ entre deux plaques (exemple : d = 5 cm, U = 6 V ; A à 1 cm de P, B à 2 cm de N) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$U_{AB}$",
              "right": "$V_A - V_B$"
            },
            {
              "left": "Sens de $\\vec{E}$",
              "right": "Vers les potentiels décroissants"
            },
            {
              "left": "Champ entre les plaques",
              "right": "120 V/m"
            },
            {
              "left": "$U_{AB}$ dans l'exemple",
              "right": "2,4 V"
            }
          ],
          "explanation": "$U_{AB} = V_A - V_B$. Le champ pointe vers les potentiels décroissants ; les équipotentielles lui sont perpendiculaires. $E = \\frac{U}{d} = \\frac{6}{0{,}05} = 120$ V/m. A et B sont distants de $5 - 1 - 2 = 2$ cm le long du champ : $U_{AB} = 120 \\times 0{,}02 = 2{,}4$ V."
        }
      ]
    },
    {
      "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p03",
      "order": 3,
      "title": "Énergie potentielle électrostatique et travail W = q × UAB",
      "summary": "Au point M de potentiel VM, une charge q possède l'énergie potentielle Ep = q × VM, et W = q × UAB entre A et B.",
      "conceptExplanation": "Le travail de la force électrostatique s'écrit aussi avec les potentiels : $W_{A \\to B} = q \\times (V_A - V_B) = q \\times U_{AB}$, avec le travail en joules, la charge en coulombs et la ddp en volts.\nUne particule de charge électrique q placée au point M, de potentiel électrostatique VM, possède une énergie potentielle électrostatique définie par $E_p(M) = q \\times V_M$.\nLe travail de la force électrostatique appliquée à une particule chargée entre deux points est égal à la diminution de son énergie potentielle électrostatique.\nCette énergie est indépendante du chemin suivi ; elle est égale au travail qu'il faut fournir pour amener la particule, de façon quasi-statique, de l'infini à sa position.",
      "keyRule": "Ep(M) = q × VM ; entre A et B, W = q × UAB = diminution de l'énergie potentielle.",
      "formulas": [
        {
          "name": "Travail et différence de potentiel",
          "formula": "W_{A \\to B} = q \\times (V_A - V_B) = q \\times U_{AB}",
          "note": "W en joules, q en coulombs, potentiels en volts."
        },
        {
          "name": "Énergie potentielle électrostatique",
          "formula": "E_p(M) = q \\times V_M",
          "note": "Énergie de la charge q placée au point M de potentiel VM."
        }
      ],
      "workedExample": {
        "title": "Le travail sur un électron",
        "statement": "Dans un condensateur plan, la ddp entre deux points A et B vaut UAB = 2,4 V. Calcule en joules et en électronvolts le travail de la force électrostatique subie par un électron qui se déplace du point B vers le point A.",
        "methodSteps": [
          "Pour un électron, la charge vaut q = −e ; le travail de B vers A s'écrit W = −e × UBA = e × UAB.",
          "Application numérique : W = 1,6·10⁻¹⁹ × 2,4 = 3,84·10⁻¹⁹ J.",
          "En électronvolts, ce travail vaut simplement 2,4 eV."
        ],
        "conclusion": "W(B→A) = q × UBA = (−e) × (−2,4) = 1,6·10⁻¹⁹ × 2,4 = 3,84·10⁻¹⁹ J, soit 2,4 eV."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "L'autre expression du travail : W = q × UAB",
          "stepTheme": "L'autre expression du travail : W = q × UAB",
          "stepBadge": "L'autre expression du travail : W = q × UAB",
          "paragraphText": "Autre expression du travail : $W_{A \\to B} = q \\times (V_A - V_B) = q \\times U_{AB}$.\nElle est souvent plus rapide que le produit scalaire, car elle n'utilise que la charge et la ddp entre les deux points.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p03_q1",
            "type": "mcq",
            "prompt": "L'autre expression du travail de la force électrostatique entre A et B est :",
            "options": [
              "$W = q \\times U_{AB}$",
              "$W = \\frac{U_{AB}}{q}$",
              "$W = q + U_{AB}$",
              "$W = U_{AB}$ uniquement"
            ],
            "correctAnswerIndex": 0,
            "explanation": "W = q × (VA − VB) = q × UAB : il suffit de connaître la charge et la ddp."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "L'énergie potentielle électrostatique Ep = q × V",
          "stepTheme": "L'énergie potentielle électrostatique Ep = q × V",
          "stepBadge": "L'énergie potentielle électrostatique Ep = q × V",
          "paragraphText": "• Énergie potentielle électrostatique : une particule de charge q placée au point M, de potentiel VM, possède l'énergie $E_p(M) = q \\times V_M$.\nElle s'exprime en joules, avec q en coulombs et VM en volts.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p03_q2",
            "type": "mcq",
            "prompt": "L'énergie potentielle électrostatique d'une charge q au point M s'écrit :",
            "options": [
              "$E_p = \\frac{q}{V_M}$",
              "$E_p = q \\times V_M$",
              "$E_p = V_M$ uniquement",
              "$E_p = q + V_M$"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Une charge q placée au point M de potentiel VM a pour énergie potentielle Ep = q × VM."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Le travail égale la diminution de l'énergie potentielle",
          "stepTheme": "Le travail égale la diminution de l'énergie potentielle",
          "stepBadge": "Le travail égale la diminution de l'énergie potentielle",
          "paragraphText": "Phrase à retenir : le travail de la force électrostatique appliquée à une particule chargée entre deux points est égal à la diminution de l'énergie potentielle électrostatique.\nSi l'énergie potentielle diminue, le travail est positif ; si elle augmente, il est négatif.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p03_q3",
            "type": "mcq",
            "prompt": "Le travail de la force électrostatique entre deux points est égal :",
            "options": [
              "À l'augmentation de l'énergie potentielle dans tous les cas",
              "À l'énergie cinétique finale",
              "À la diminution de l'énergie potentielle électrostatique",
              "À la somme des deux énergies potentielles"
            ],
            "correctAnswerIndex": 2,
            "explanation": "W(A→B) = q·VA − q·VB = Ep(A) − Ep(B) : c'est la diminution de l'énergie potentielle."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Le travail sur un électron : 3,84·10⁻¹⁹ J",
          "stepTheme": "Le travail sur un électron : 3,84·10⁻¹⁹ J",
          "stepBadge": "Le travail sur un électron : 3,84·10⁻¹⁹ J",
          "paragraphText": "Pour un électron allant de B vers A avec UAB = 2,4 V, on écrit $W = e \\times U_{AB}$ (car q·UBA = (−e)(−UAB)).\nLe calcul donne un travail positif : l'électron est attiré dans ce sens par la force électrostatique.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p03_q4",
            "type": "mcq",
            "prompt": "Un électron se déplace du point B vers le point A, avec UAB = 2,4 V (e = 1,6·10⁻¹⁹ C). Le travail de la force électrostatique vaut, en joules :",
            "options": [
              "$2{,}4$ J",
              "$1{,}6 \\times 10^{-19}$ J",
              "$6{,}7 \\times 10^{-19}$ J",
              "$3{,}84 \\times 10^{-19}$ J"
            ],
            "correctAnswerIndex": 3,
            "explanation": "W = e × UAB = 1,6·10⁻¹⁹ × 2,4 = 3,84·10⁻¹⁹ J."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Le même travail en électronvolts : 2,4 eV",
          "stepTheme": "Le même travail en électronvolts : 2,4 eV",
          "stepBadge": "Le même travail en électronvolts : 2,4 eV",
          "paragraphText": "On peut aussi donner le résultat en électronvolts : 2,4 eV.\nPour une charge élémentaire e qui traverse une ddp de 2,4 V, le travail en électronvolts est numériquement égal à la ddp en volts.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p03_q5",
            "type": "mcq",
            "prompt": "Un électron traverse une ddp de 2,4 V ; la force électrostatique effectue un travail moteur de 3,84·10⁻¹⁹ J. Ce travail, exprimé en électronvolts, vaut :",
            "options": [
              "2,4 eV",
              "3,84 eV",
              "1,6 eV",
              "240 eV"
            ],
            "correctAnswerIndex": 0,
            "explanation": "3,84·10⁻¹⁹ / 1,6·10⁻¹⁹ = 2,4 eV, car 1 eV = 1,6·10⁻¹⁹ J."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Le signe de la charge de l'électron",
          "stepTheme": "Le signe de la charge de l'électron",
          "stepBadge": "Le signe de la charge de l'électron",
          "paragraphText": "Piège : dans $E_p = q \\times V$ et dans $W = q \\times U_{AB}$, la charge d'un électron vaut q = −e = −1,6·10⁻¹⁹ C.\nOublier ce signe moins inverse le signe de l'énergie potentielle de l'électron : en un point de potentiel positif, l'énergie potentielle d'un électron est négative.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p03_q6",
            "type": "mcq",
            "prompt": "Dans la formule Ep = q × V appliquée à un électron, la charge q vaut :",
            "options": [
              "$+1{,}6 \\times 10^{-19}$ C",
              "$-1{,}6 \\times 10^{-19}$ C",
              "0 C",
              "1 C"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La charge de l'électron est négative : q = −e = −1,6·10⁻¹⁹ C. En un point de potentiel positif, son énergie potentielle est donc négative."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier énergie potentielle et travail",
          "stepTheme": "Retenir : relier énergie potentielle et travail",
          "stepBadge": "Retenir : relier énergie potentielle et travail",
          "paragraphText": "Le travail est égal à la diminution de l'énergie potentielle.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p03_relier",
            "type": "match",
            "prompt": "Énergie potentielle électrostatique (exemple : un électron va de B vers A avec $U_{AB} = 2{,}4$ V) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$W_{A \\to B}$",
                "right": "$q \\times U_{AB}$"
              },
              {
                "left": "$E_p(M)$",
                "right": "$q \\times V_M$"
              },
              {
                "left": "Travail sur l'électron, en joules",
                "right": "$3{,}84 \\times 10^{-19}$ J"
              },
              {
                "left": "Charge de l'électron",
                "right": "$-e = -1{,}6 \\times 10^{-19}$ C"
              }
            ],
            "explanation": "$W_{A \\to B} = q \\times U_{AB}$ et $E_p(M) = q \\times V_M$ : le travail est égal à la diminution de l'énergie potentielle. Pour l'électron de B vers A : $W = (-e)(U_{BA}) = e \\times U_{AB} = 1{,}6 \\times 10^{-19} \\times 2{,}4 = 3{,}84 \\times 10^{-19}$ J, soit 2,4 eV. Ne pas oublier le signe de q."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p03_q1",
          "type": "mcq",
          "prompt": "L'autre expression du travail de la force électrostatique entre A et B est :",
          "options": [
            "$W = q \\times U_{AB}$",
            "$W = \\frac{U_{AB}}{q}$",
            "$W = q + U_{AB}$",
            "$W = U_{AB}$ uniquement"
          ],
          "correctAnswerIndex": 0,
          "explanation": "W = q × (VA − VB) = q × UAB : il suffit de connaître la charge et la ddp."
        },
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p03_q2",
          "type": "mcq",
          "prompt": "L'énergie potentielle électrostatique d'une charge q au point M s'écrit :",
          "options": [
            "$E_p = \\frac{q}{V_M}$",
            "$E_p = q \\times V_M$",
            "$E_p = V_M$ uniquement",
            "$E_p = q + V_M$"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Une charge q placée au point M de potentiel VM a pour énergie potentielle Ep = q × VM."
        },
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p03_q3",
          "type": "mcq",
          "prompt": "Le travail de la force électrostatique entre deux points est égal :",
          "options": [
            "À l'augmentation de l'énergie potentielle dans tous les cas",
            "À l'énergie cinétique finale",
            "À la diminution de l'énergie potentielle électrostatique",
            "À la somme des deux énergies potentielles"
          ],
          "correctAnswerIndex": 2,
          "explanation": "W(A→B) = q·VA − q·VB = Ep(A) − Ep(B) : c'est la diminution de l'énergie potentielle."
        },
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p03_q4",
          "type": "mcq",
          "prompt": "Un électron se déplace du point B vers le point A, avec UAB = 2,4 V (e = 1,6·10⁻¹⁹ C). Le travail de la force électrostatique vaut, en joules :",
          "options": [
            "$2{,}4$ J",
            "$1{,}6 \\times 10^{-19}$ J",
            "$6{,}7 \\times 10^{-19}$ J",
            "$3{,}84 \\times 10^{-19}$ J"
          ],
          "correctAnswerIndex": 3,
          "explanation": "W = e × UAB = 1,6·10⁻¹⁹ × 2,4 = 3,84·10⁻¹⁹ J."
        },
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p03_q5",
          "type": "mcq",
          "prompt": "Un électron traverse une ddp de 2,4 V ; la force électrostatique effectue un travail moteur de 3,84·10⁻¹⁹ J. Ce travail, exprimé en électronvolts, vaut :",
          "options": [
            "2,4 eV",
            "3,84 eV",
            "1,6 eV",
            "240 eV"
          ],
          "correctAnswerIndex": 0,
          "explanation": "3,84·10⁻¹⁹ / 1,6·10⁻¹⁹ = 2,4 eV, car 1 eV = 1,6·10⁻¹⁹ J."
        },
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p03_q6",
          "type": "mcq",
          "prompt": "Dans la formule Ep = q × V appliquée à un électron, la charge q vaut :",
          "options": [
            "$+1{,}6 \\times 10^{-19}$ C",
            "$-1{,}6 \\times 10^{-19}$ C",
            "0 C",
            "1 C"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La charge de l'électron est négative : q = −e = −1,6·10⁻¹⁹ C. En un point de potentiel positif, son énergie potentielle est donc négative."
        },
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p03_relier",
          "type": "match",
          "prompt": "Énergie potentielle électrostatique (exemple : un électron va de B vers A avec $U_{AB} = 2{,}4$ V) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$W_{A \\to B}$",
              "right": "$q \\times U_{AB}$"
            },
            {
              "left": "$E_p(M)$",
              "right": "$q \\times V_M$"
            },
            {
              "left": "Travail sur l'électron, en joules",
              "right": "$3{,}84 \\times 10^{-19}$ J"
            },
            {
              "left": "Charge de l'électron",
              "right": "$-e = -1{,}6 \\times 10^{-19}$ C"
            }
          ],
          "explanation": "$W_{A \\to B} = q \\times U_{AB}$ et $E_p(M) = q \\times V_M$ : le travail est égal à la diminution de l'énergie potentielle. Pour l'électron de B vers A : $W = (-e)(U_{BA}) = e \\times U_{AB} = 1{,}6 \\times 10^{-19} \\times 2{,}4 = 3{,}84 \\times 10^{-19}$ J, soit 2,4 eV. Ne pas oublier le signe de q."
        }
      ]
    },
    {
      "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p04",
      "order": 4,
      "title": "Énergie mécanique et électronvolt",
      "summary": "L'énergie mécanique d'une particule chargée vaut Em = ½mv² + qV ; l'électronvolt vaut 1,6·10⁻¹⁹ J.",
      "conceptExplanation": "En tout point de l'espace où règne un champ électrostatique, l'énergie mécanique d'une particule de charge q, de masse m et de vitesse v, est la somme de son énergie cinétique et de son énergie potentielle électrostatique : $E_M = E_C + E_P = \\frac{1}{2}mv^2 + qV$.\nL'énergie s'exprime aussi en électronvolts : $1 \\text{ eV} = 1 \\times (1{,}6 \\times 10^{-19} \\text{ C}) \\times (1 \\text{ V}) = 1{,}6 \\times 10^{-19}$ J.\nExemple : dans le canon d'un oscilloscope, des électrons accélérés sous une tension de 1 600 V atteignent une énergie cinétique de 1,6 keV et une vitesse de 2,37·10⁷ m/s.",
      "keyRule": "Em = Ec + Ep = ½mv² + qV ; 1 eV = 1,6·10⁻¹⁹ J pour convertir les énergies des particules.",
      "formulas": [
        {
          "name": "Énergie mécanique d'une particule chargée",
          "formula": "E_M = \\frac{1}{2}mv^2 + qV",
          "note": "Somme de l'énergie cinétique et de l'énergie potentielle électrostatique."
        },
        {
          "name": "L'électronvolt",
          "formula": "1\\ \\text{eV} = 1{,}6 \\times 10^{-19}\\ \\text{J}",
          "note": "Énergie d'une charge élémentaire traversant une ddp de 1 V."
        }
      ],
      "workedExample": {
        "title": "Les électrons du canon d'un oscilloscope",
        "statement": "Les électrons sortent du canon à électrons avec une vitesse supposée nulle et sont accélérés par une tension U = 1 600 V entre la cathode et l'anode. Calcule leur vitesse et leur énergie cinétique à la sortie du canon.",
        "methodSteps": [
          "Le bilan des forces ne retient que la force électrostatique, le poids étant négligeable devant elle.",
          "Le théorème de l'énergie cinétique donne ½mvA² = e × U, d'où vA = 2,37·10⁷ m/s.",
          "L'énergie cinétique vaut EcA = e × U = 1 600 eV, soit 1,6 keV."
        ],
        "conclusion": "L'énergie cinétique gagnée vaut e × U = 1 600 eV = 1,6 keV = 2,56·10⁻¹⁶ J. Avec ½mv² = 2,56·10⁻¹⁶ J et m = 9,1·10⁻³¹ kg : vA = √(2 × 2,56·10⁻¹⁶ / 9,1·10⁻³¹) ≈ 2,37·10⁷ m/s."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "L'énergie mécanique : Em = Ec + Ep",
          "stepTheme": "L'énergie mécanique : Em = Ec + Ep",
          "stepBadge": "L'énergie mécanique : Em = Ec + Ep",
          "paragraphText": "• Énergie mécanique : en tout point de l'espace où règne le champ, c'est la somme de l'énergie cinétique et de l'énergie potentielle électrostatique de la particule.\nOn écrit $E_M = E_C + E_P$.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p04_q1",
            "type": "mcq",
            "prompt": "L'énergie mécanique d'une particule chargée dans un champ électrostatique est :",
            "options": [
              "La somme de son énergie cinétique et de son énergie potentielle électrostatique",
              "Son énergie cinétique uniquement",
              "Son énergie potentielle uniquement",
              "La différence entre le champ et la charge"
            ],
            "correctAnswerIndex": 0,
            "explanation": "L'énergie mécanique est la somme EM = EC + EP."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "L'expression Em = ½mv² + qV",
          "stepTheme": "L'expression Em = ½mv² + qV",
          "stepBadge": "L'expression Em = ½mv² + qV",
          "paragraphText": "En remplaçant chaque énergie par son expression, on obtient $E_M = \\frac{1}{2}mv^2 + qV$.\nLe premier terme est l'énergie cinétique de la particule de masse m et de vitesse v ; le second est son énergie potentielle électrostatique au point de potentiel V.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p04_q2",
            "type": "mcq",
            "prompt": "L'énergie mécanique d'une particule de charge q, de masse m et de vitesse v s'écrit :",
            "options": [
              "$E_M = \\frac{1}{2}mv^2 - qV$ dans tous les cas",
              "$E_M = mv^2 + qV$",
              "$E_M = \\frac{1}{2}mv^2 + qV$",
              "$E_M = qV$ uniquement"
            ],
            "correctAnswerIndex": 2,
            "explanation": "EM = EC + EP, avec EC = ½mv² et EP = qV : EM = ½mv² + qV."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "L'électronvolt, autre unité de l'énergie",
          "stepTheme": "L'électronvolt, autre unité de l'énergie",
          "stepBadge": "L'électronvolt, autre unité de l'énergie",
          "paragraphText": "• Électronvolt (eV) : autre unité de l'énergie, adaptée aux particules chargées.\nOn calcule : 1 eV = 1 × (1,6·10⁻¹⁹ C) × (1 V) = 1,6·10⁻¹⁹ J.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p04_q3",
            "type": "mcq",
            "prompt": "Un électronvolt vaut, en joules :",
            "options": [
              "$1{,}6 \\times 10^{-19}$ J",
              "$1{,}6$ J",
              "$10^{-19}$ J",
              "$3{,}84 \\times 10^{-19}$ J"
            ],
            "correctAnswerIndex": 0,
            "explanation": "1 eV est l'énergie d'une charge élémentaire traversant 1 V : 1,6·10⁻¹⁹ C × 1 V = 1,6·10⁻¹⁹ J."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "methode",
          "stepTitle": "Convertir des keV en joules",
          "stepTheme": "Convertir des keV en joules",
          "stepBadge": "Convertir des keV en joules",
          "paragraphText": "Méthode : multiplier la valeur en électronvolts par 1,6·10⁻¹⁹ pour obtenir les joules.\nPour l'énergie cinétique des électrons du canon, 1,6 keV = 1 600 eV, ce qui donne 2,56·10⁻¹⁶ J.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p04_q4",
            "type": "mcq",
            "prompt": "Des électrons sortent du canon d'un oscilloscope avec une énergie cinétique de 1,6 keV. Cette énergie vaut, en joules :",
            "options": [
              "$1{,}6 \\times 10^{-19}$ J",
              "$2{,}56 \\times 10^{-16}$ J",
              "$2{,}56 \\times 10^{-19}$ J",
              "$1{,}6 \\times 10^{-16}$ J"
            ],
            "correctAnswerIndex": 1,
            "explanation": "1,6 keV = 1 600 eV ; 1 600 × 1,6·10⁻¹⁹ = 2,56·10⁻¹⁶ J."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "La vitesse des électrons à la sortie du canon",
          "stepTheme": "La vitesse des électrons à la sortie du canon",
          "stepBadge": "La vitesse des électrons à la sortie du canon",
          "paragraphText": "Exemple : dans le canon d'un oscilloscope, les électrons partent sans vitesse et sont accélérés sous U = 1 600 V.\nÀ la sortie du canon, leur vitesse vaut vA = 2,37·10⁷ m/s, très grande devant les vitesses ordinaires : le poids de l'électron est négligeable devant la force électrostatique.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p04_q5",
            "type": "mcq",
            "prompt": "Des électrons (m = 9,1·10⁻³¹ kg, charge −1,6·10⁻¹⁹ C), partis sans vitesse, sont accélérés par une tension U = 1 600 V. Leur vitesse à la sortie du canon vaut :",
            "options": [
              "$2{,}37 \\times 10^{5}$ m/s",
              "$1{,}6 \\times 10^{7}$ m/s",
              "$2{,}37 \\times 10^{7}$ m/s",
              "$3{,}84 \\times 10^{7}$ m/s"
            ],
            "correctAnswerIndex": 2,
            "explanation": "½mv² = e × U donne v = √(2eU/m) = √(2 × 1,6·10⁻¹⁹ × 1 600 / 9,1·10⁻³¹) ≈ 2,37·10⁷ m/s."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Le champ n'est uniforme qu'entre plaques planes et parallèles",
          "stepTheme": "Le champ n'est uniforme qu'entre plaques planes et parallèles",
          "stepBadge": "Le champ n'est uniforme qu'entre plaques planes et parallèles",
          "paragraphText": "Faut-il croire que « le champ entre les armatures d'un condensateur est uniforme quelle que soit la forme de ses armatures » ?\nC'est faux : les armatures doivent être planes et parallèles pour que le champ soit uniforme.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p04_q6",
            "type": "mcq",
            "prompt": "Le champ électrostatique entre les armatures d'un condensateur est uniforme :",
            "options": [
              "Quelle que soit la forme des armatures",
              "Uniquement si la tension est nulle",
              "Uniquement pour les charges positives",
              "Seulement si les armatures sont planes et parallèles"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Le champ n'est uniforme qu'entre des armatures planes et parallèles."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier énergie mécanique et électronvolt",
          "stepTheme": "Retenir : relier énergie mécanique et électronvolt",
          "stepBadge": "Retenir : relier énergie mécanique et électronvolt",
          "paragraphText": "Pour les particules, on compte souvent l'énergie en électronvolts.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p04_relier",
            "type": "match",
            "prompt": "Énergie mécanique d'une particule chargée et électronvolt : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$E_M$ d'une particule chargée",
                "right": "$\\frac{1}{2}mv^2 + qV$"
              },
              {
                "left": "1 eV",
                "right": "$1{,}6 \\times 10^{-19}$ J"
              },
              {
                "left": "Passer des eV aux joules",
                "right": "Multiplier par $1{,}6 \\times 10^{-19}$"
              },
              {
                "left": "Champ uniforme dans un condensateur",
                "right": "Seulement avec des armatures planes et parallèles"
              }
            ],
            "explanation": "L'énergie mécanique d'une particule chargée vaut $E_M = \\frac{1}{2}mv^2 + qV$. L'électronvolt est l'énergie d'une charge élémentaire qui traverse 1 V : $1\\ \\text{eV} = 1{,}6 \\times 10^{-19}$ J. Pour convertir des eV en joules, on multiplie par $1{,}6 \\times 10^{-19}$. Le champ n'est uniforme qu'entre armatures planes et parallèles."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p04_q1",
          "type": "mcq",
          "prompt": "L'énergie mécanique d'une particule chargée dans un champ électrostatique est :",
          "options": [
            "La somme de son énergie cinétique et de son énergie potentielle électrostatique",
            "Son énergie cinétique uniquement",
            "Son énergie potentielle uniquement",
            "La différence entre le champ et la charge"
          ],
          "correctAnswerIndex": 0,
          "explanation": "L'énergie mécanique est la somme EM = EC + EP."
        },
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p04_q2",
          "type": "mcq",
          "prompt": "L'énergie mécanique d'une particule de charge q, de masse m et de vitesse v s'écrit :",
          "options": [
            "$E_M = \\frac{1}{2}mv^2 - qV$ dans tous les cas",
            "$E_M = mv^2 + qV$",
            "$E_M = \\frac{1}{2}mv^2 + qV$",
            "$E_M = qV$ uniquement"
          ],
          "correctAnswerIndex": 2,
          "explanation": "EM = EC + EP, avec EC = ½mv² et EP = qV : EM = ½mv² + qV."
        },
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p04_q3",
          "type": "mcq",
          "prompt": "Un électronvolt vaut, en joules :",
          "options": [
            "$1{,}6 \\times 10^{-19}$ J",
            "$1{,}6$ J",
            "$10^{-19}$ J",
            "$3{,}84 \\times 10^{-19}$ J"
          ],
          "correctAnswerIndex": 0,
          "explanation": "1 eV est l'énergie d'une charge élémentaire traversant 1 V : 1,6·10⁻¹⁹ C × 1 V = 1,6·10⁻¹⁹ J."
        },
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p04_q4",
          "type": "mcq",
          "prompt": "Des électrons sortent du canon d'un oscilloscope avec une énergie cinétique de 1,6 keV. Cette énergie vaut, en joules :",
          "options": [
            "$1{,}6 \\times 10^{-19}$ J",
            "$2{,}56 \\times 10^{-16}$ J",
            "$2{,}56 \\times 10^{-19}$ J",
            "$1{,}6 \\times 10^{-16}$ J"
          ],
          "correctAnswerIndex": 1,
          "explanation": "1,6 keV = 1 600 eV ; 1 600 × 1,6·10⁻¹⁹ = 2,56·10⁻¹⁶ J."
        },
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p04_q5",
          "type": "mcq",
          "prompt": "Des électrons (m = 9,1·10⁻³¹ kg, charge −1,6·10⁻¹⁹ C), partis sans vitesse, sont accélérés par une tension U = 1 600 V. Leur vitesse à la sortie du canon vaut :",
          "options": [
            "$2{,}37 \\times 10^{5}$ m/s",
            "$1{,}6 \\times 10^{7}$ m/s",
            "$2{,}37 \\times 10^{7}$ m/s",
            "$3{,}84 \\times 10^{7}$ m/s"
          ],
          "correctAnswerIndex": 2,
          "explanation": "½mv² = e × U donne v = √(2eU/m) = √(2 × 1,6·10⁻¹⁹ × 1 600 / 9,1·10⁻³¹) ≈ 2,37·10⁷ m/s."
        },
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p04_q6",
          "type": "mcq",
          "prompt": "Le champ électrostatique entre les armatures d'un condensateur est uniforme :",
          "options": [
            "Quelle que soit la forme des armatures",
            "Uniquement si la tension est nulle",
            "Uniquement pour les charges positives",
            "Seulement si les armatures sont planes et parallèles"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Le champ n'est uniforme qu'entre des armatures planes et parallèles."
        },
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p04_relier",
          "type": "match",
          "prompt": "Énergie mécanique d'une particule chargée et électronvolt : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$E_M$ d'une particule chargée",
              "right": "$\\frac{1}{2}mv^2 + qV$"
            },
            {
              "left": "1 eV",
              "right": "$1{,}6 \\times 10^{-19}$ J"
            },
            {
              "left": "Passer des eV aux joules",
              "right": "Multiplier par $1{,}6 \\times 10^{-19}$"
            },
            {
              "left": "Champ uniforme dans un condensateur",
              "right": "Seulement avec des armatures planes et parallèles"
            }
          ],
          "explanation": "L'énergie mécanique d'une particule chargée vaut $E_M = \\frac{1}{2}mv^2 + qV$. L'électronvolt est l'énergie d'une charge élémentaire qui traverse 1 V : $1\\ \\text{eV} = 1{,}6 \\times 10^{-19}$ J. Pour convertir des eV en joules, on multiplie par $1{,}6 \\times 10^{-19}$. Le champ n'est uniforme qu'entre armatures planes et parallèles."
        }
      ]
    },
    {
      "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p05",
      "order": 5,
      "title": "Application : le pendule électrostatique entre deux plaques",
      "summary": "À l'équilibre du pendule, tan α = qE divisé par mg : dans l'exemple étudié, on obtient α = 38,66° et une tension du fil de 0,013 N.",
      "conceptExplanation": "Exemple : une charge positive q = 8·10⁻⁸ C, de masse m = 1 g, est suspendue à un fil entre deux plaques parallèles distantes de d = 10 cm et soumises à une tension de valeur absolue |U| = 10⁴ V (g = 10 N/kg).\nLe champ $\\vec{E}$ étant orienté dans le sens des potentiels décroissants, de la plaque B vers la plaque A, on a VB > VA, donc UAB = VA − VB < 0.\nLa valeur du champ vaut $E = \\frac{|U|}{d} = 10^5$ V/m.\nÀ l'équilibre, la somme des forces (poids, tension du fil, force électrostatique) est nulle ; les projections donnent $\\tan\\alpha = \\frac{qE}{mg}$, soit α = 38,66°, et la tension du fil vaut $T = \\frac{mg}{\\cos\\alpha} = 0{,}013$ N.",
      "keyRule": "Pendule électrostatique à l'équilibre : tan α = qE/(mg) — comparer la force électrostatique au poids.",
      "formulas": [
        {
          "name": "Inclinaison du pendule électrostatique",
          "formula": "\\tan\\alpha = \\frac{qE}{mg}",
          "note": "À l'équilibre entre la force électrostatique, le poids et la tension du fil."
        },
        {
          "name": "Tension du fil à l'équilibre",
          "formula": "T = \\frac{mg}{\\cos\\alpha}",
          "note": "Projection de l'équilibre sur la verticale."
        }
      ],
      "workedExample": {
        "title": "L'énergie potentielle de l'électron dans l'oscilloscope",
        "statement": "Des électrons de 1,6 keV pénètrent entre les plaques de déviation d'un oscilloscope (tension 500 V, distance 2 cm) et en sortent au point S, tel que le déplacement dans le sens du champ vaut L = 0,6 cm ; l'origine des potentiels est au point d'entrée O. Calcule le potentiel VS, l'énergie potentielle de l'électron en S et son énergie cinétique de sortie.",
        "methodSteps": [
          "Le potentiel en S vaut VS = U × L divisé par d, soit 500 × 0,6 divisé par 2 : VS = 150 V.",
          "L'énergie potentielle de l'électron en S vaut Ep = −e × VS = −150 eV, soit −0,15 keV (et 0 J en O).",
          "L'énergie cinétique de sortie vaut EcS = EcA + e × VS = 1,6 keV + 0,15 keV = 1,75 keV."
        ],
        "conclusion": "E = 500 / 0,02 = 25 000 V/m ; l'électron remonte vers les potentiels croissants, donc VS = E × L = 25 000 × 0,006 = 150 V. Ep(S) = −e × VS = −150 eV = −0,15 keV. L'énergie mécanique se conserve : EcS = 1,6 + 0,15 = 1,75 keV."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "piege",
          "stepTitle": "Le signe de la ddp UAB",
          "stepTheme": "Le signe de la ddp UAB",
          "stepBadge": "Le signe de la ddp UAB",
          "paragraphText": "Piège : un énoncé donne souvent la valeur absolue de la tension, mais la ddp UAB possède un signe qu'il faut déterminer.\nLe champ $\\vec{E}$ est orienté dans le sens des potentiels décroissants : s'il va de la plaque B vers la plaque A, on en déduit VB > VA.\nDonc VA − VB < 0 et la différence de potentiel UAB est négative.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p05_q1",
            "type": "mcq",
            "prompt": "Une charge est placée entre deux plaques A et B ; le champ E⃗ est dirigé de la plaque B vers la plaque A. Le signe de la différence de potentiel UAB est :",
            "options": [
              "Positif, car VA > VB",
              "Négatif, car E va vers les potentiels décroissants et VB > VA",
              "Nul, car le pendule est à l'équilibre",
              "Impossible à déterminer"
            ],
            "correctAnswerIndex": 1,
            "explanation": "E étant dans le sens des potentiels décroissants, VB > VA, donc UAB = VA − VB < 0."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "methode",
          "stepTitle": "La valeur du champ : 10⁵ V/m",
          "stepTheme": "La valeur du champ : 10⁵ V/m",
          "stepBadge": "La valeur du champ : 10⁵ V/m",
          "paragraphText": "La valeur du champ se calcule par $E = \\frac{|U|}{d}$, avec |U| = 10⁴ V et d = 10 cm, soit 0,10 m.\nOn obtient un champ de 10⁵ V/m, dirigé de la plaque de plus haut potentiel vers celle de plus bas potentiel.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p05_q2",
            "type": "mcq",
            "prompt": "La valeur du champ entre deux plaques parallèles soumises à |U| = 10⁴ V et distantes de d = 10 cm vaut :",
            "options": [
              "$10^{3}$ V/m",
              "$10^{4}$ V/m",
              "$10^{6}$ V/m",
              "$10^{5}$ V/m"
            ],
            "correctAnswerIndex": 3,
            "explanation": "E = |U|/d = 10⁴ / 0,10 = 10⁵ V/m."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "La condition d'équilibre du pendule",
          "stepTheme": "La condition d'équilibre du pendule",
          "stepBadge": "La condition d'équilibre du pendule",
          "paragraphText": "• Équilibre d'un solide : état dans lequel la somme vectorielle des forces appliquées au solide est nulle.\nLe système est la charge q, soumise à trois forces : son poids, la tension du fil et la force électrostatique.\nÀ l'équilibre, leur somme vectorielle est nulle ; les projections donnent Fe = T sin α et P = T cos α.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p05_q3",
            "type": "mcq",
            "prompt": "À l'équilibre du pendule électrostatique, les forces appliquées à la charge vérifient :",
            "options": [
              "$\\vec{F_e} + \\vec{P} + \\vec{T} = \\vec{0}$",
              "La force électrostatique est nulle",
              "La tension du fil est nulle",
              "Le poids est nul"
            ],
            "correctAnswerIndex": 0,
            "explanation": "À l'équilibre, la somme vectorielle des trois forces (poids, tension du fil, force électrostatique) est le vecteur nul."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "methode",
          "stepTitle": "L'angle d'inclinaison : α = 38,66°",
          "stepTheme": "L'angle d'inclinaison : α = 38,66°",
          "stepBadge": "L'angle d'inclinaison : α = 38,66°",
          "paragraphText": "En divisant les deux projections, on obtient $\\tan\\alpha = \\frac{F_e}{P} = \\frac{qE}{mg}$.\nAvec qE = 8·10⁻³ N et mg = 0,01 N, le rapport vaut 0,8, ce qui donne l'angle de la solution.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p05_q4",
            "type": "mcq",
            "prompt": "Un pendule électrostatique (charge q = 8·10⁻⁸ C, masse 1 g, g = 10 N/kg) est en équilibre dans un champ horizontal E = 10⁵ V/m. L'angle que fait le fil avec la verticale vaut :",
            "options": [
              "5,71°",
              "38,66°",
              "60°",
              "90°"
            ],
            "correctAnswerIndex": 1,
            "explanation": "tan α = qE/(mg) = 8·10⁻³ / 0,01 = 0,8, donc α ≈ 38,66°."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "La tension du fil : 0,013 N",
          "stepTheme": "La tension du fil : 0,013 N",
          "stepBadge": "La tension du fil : 0,013 N",
          "paragraphText": "La projection sur la verticale donne P = T cos α, donc $T = \\frac{mg}{\\cos\\alpha}$.\nAvec mg = 0,01 N et α = 38,66°, on obtient T ≈ 0,013 N.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p05_q5",
            "type": "mcq",
            "prompt": "Un pendule électrostatique de masse 1 g (g = 10 N/kg) est en équilibre, son fil faisant un angle α = 38,66° avec la verticale. La tension du fil vaut :",
            "options": [
              "0,010 N",
              "0,008 N",
              "0,013 N",
              "0,100 N"
            ],
            "correctAnswerIndex": 2,
            "explanation": "T = mg divisé par cos α = 0,01 divisé par cos 38,66°, soit environ 0,013 N."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Une charge plus faible : un angle de 5,71°",
          "stepTheme": "Une charge plus faible : un angle de 5,71°",
          "stepBadge": "Une charge plus faible : un angle de 5,71°",
          "paragraphText": "Exemple : la charge est négative (q = −10⁻⁸ C) et le champ a la même valeur, 10⁵ V/m, pour une masse de 1 g.\nLe rapport entre la force électrostatique et le poids vaut alors 0,1 : l'inclinaison est beaucoup plus faible qu'avec une charge de 8·10⁻⁸ C.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p05_q6",
            "type": "mcq",
            "prompt": "Un pendule électrostatique de masse 1 g porte une charge q = −10⁻⁸ C et se trouve dans un champ horizontal E = 10⁵ V/m (g = 10 N/kg). L'angle d'équilibre du fil vaut :",
            "options": [
              "38,66°",
              "45°",
              "0,57°",
              "5,71°"
            ],
            "correctAnswerIndex": 3,
            "explanation": "tan α = |q|E/(mg) = 10⁻³ / 0,01 = 0,1, donc α ≈ 5,71°."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier le pendule entre deux plaques",
          "stepTheme": "Retenir : relier le pendule entre deux plaques",
          "stepBadge": "Retenir : relier le pendule entre deux plaques",
          "paragraphText": "On compare la force électrostatique au poids.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p05_relier",
            "type": "match",
            "prompt": "Le pendule électrostatique entre deux plaques ($|U| = 10^{4}$ V, d = 10 cm, masse 1 g, qE = $8 \\times 10^{-3}$ N, mg = 0,01 N) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Valeur du champ",
                "right": "$10^{5}$ V/m"
              },
              {
                "left": "$\\tan\\alpha$ à l'équilibre",
                "right": "$\\frac{qE}{mg}$"
              },
              {
                "left": "Angle d'inclinaison",
                "right": "Environ 38,66°"
              },
              {
                "left": "Tension du fil",
                "right": "$\\frac{mg}{\\cos\\alpha} \\approx 0{,}013$ N"
              }
            ],
            "explanation": "$E = \\frac{|U|}{d} = \\frac{10^{4}}{0{,}10} = 10^{5}$ V/m. À l'équilibre, la somme des forces est nulle : $\\tan\\alpha = \\frac{qE}{mg} = \\frac{8 \\times 10^{-3}}{0{,}01} = 0{,}8$, d'où $\\alpha \\approx 38{,}66°$. Tension : $T = \\frac{mg}{\\cos\\alpha} = \\frac{0{,}01}{0{,}781} \\approx 0{,}013$ N."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p05_q1",
          "type": "mcq",
          "prompt": "Une charge est placée entre deux plaques A et B ; le champ E⃗ est dirigé de la plaque B vers la plaque A. Le signe de la différence de potentiel UAB est :",
          "options": [
            "Positif, car VA > VB",
            "Négatif, car E va vers les potentiels décroissants et VB > VA",
            "Nul, car le pendule est à l'équilibre",
            "Impossible à déterminer"
          ],
          "correctAnswerIndex": 1,
          "explanation": "E étant dans le sens des potentiels décroissants, VB > VA, donc UAB = VA − VB < 0."
        },
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p05_q2",
          "type": "mcq",
          "prompt": "La valeur du champ entre deux plaques parallèles soumises à |U| = 10⁴ V et distantes de d = 10 cm vaut :",
          "options": [
            "$10^{3}$ V/m",
            "$10^{4}$ V/m",
            "$10^{6}$ V/m",
            "$10^{5}$ V/m"
          ],
          "correctAnswerIndex": 3,
          "explanation": "E = |U|/d = 10⁴ / 0,10 = 10⁵ V/m."
        },
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p05_q3",
          "type": "mcq",
          "prompt": "À l'équilibre du pendule électrostatique, les forces appliquées à la charge vérifient :",
          "options": [
            "$\\vec{F_e} + \\vec{P} + \\vec{T} = \\vec{0}$",
            "La force électrostatique est nulle",
            "La tension du fil est nulle",
            "Le poids est nul"
          ],
          "correctAnswerIndex": 0,
          "explanation": "À l'équilibre, la somme vectorielle des trois forces (poids, tension du fil, force électrostatique) est le vecteur nul."
        },
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p05_q4",
          "type": "mcq",
          "prompt": "Un pendule électrostatique (charge q = 8·10⁻⁸ C, masse 1 g, g = 10 N/kg) est en équilibre dans un champ horizontal E = 10⁵ V/m. L'angle que fait le fil avec la verticale vaut :",
          "options": [
            "5,71°",
            "38,66°",
            "60°",
            "90°"
          ],
          "correctAnswerIndex": 1,
          "explanation": "tan α = qE/(mg) = 8·10⁻³ / 0,01 = 0,8, donc α ≈ 38,66°."
        },
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p05_q5",
          "type": "mcq",
          "prompt": "Un pendule électrostatique de masse 1 g (g = 10 N/kg) est en équilibre, son fil faisant un angle α = 38,66° avec la verticale. La tension du fil vaut :",
          "options": [
            "0,010 N",
            "0,008 N",
            "0,013 N",
            "0,100 N"
          ],
          "correctAnswerIndex": 2,
          "explanation": "T = mg divisé par cos α = 0,01 divisé par cos 38,66°, soit environ 0,013 N."
        },
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p05_q6",
          "type": "mcq",
          "prompt": "Un pendule électrostatique de masse 1 g porte une charge q = −10⁻⁸ C et se trouve dans un champ horizontal E = 10⁵ V/m (g = 10 N/kg). L'angle d'équilibre du fil vaut :",
          "options": [
            "38,66°",
            "45°",
            "0,57°",
            "5,71°"
          ],
          "correctAnswerIndex": 3,
          "explanation": "tan α = |q|E/(mg) = 10⁻³ / 0,01 = 0,1, donc α ≈ 5,71°."
        },
        {
          "id": "premiere_c_physique_l02_energie_potentielle_electrostatique_p05_relier",
          "type": "match",
          "prompt": "Le pendule électrostatique entre deux plaques ($|U| = 10^{4}$ V, d = 10 cm, masse 1 g, qE = $8 \\times 10^{-3}$ N, mg = 0,01 N) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Valeur du champ",
              "right": "$10^{5}$ V/m"
            },
            {
              "left": "$\\tan\\alpha$ à l'équilibre",
              "right": "$\\frac{qE}{mg}$"
            },
            {
              "left": "Angle d'inclinaison",
              "right": "Environ 38,66°"
            },
            {
              "left": "Tension du fil",
              "right": "$\\frac{mg}{\\cos\\alpha} \\approx 0{,}013$ N"
            }
          ],
          "explanation": "$E = \\frac{|U|}{d} = \\frac{10^{4}}{0{,}10} = 10^{5}$ V/m. À l'équilibre, la somme des forces est nulle : $\\tan\\alpha = \\frac{qE}{mg} = \\frac{8 \\times 10^{-3}}{0{,}01} = 0{,}8$, d'où $\\alpha \\approx 38{,}66°$. Tension : $T = \\frac{mg}{\\cos\\alpha} = \\frac{0{,}01}{0{,}781} \\approx 0{,}013$ N."
        }
      ]
    }
  ]
};
