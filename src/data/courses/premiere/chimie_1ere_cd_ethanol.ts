import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « L'éthanol » (format v2 : mini-leçons de 5 à 8 étapes).
// Source : ecole-ci.org — « L'éthanol » (document PDF officiel, Physique-Chimie 1ère CD, lot P08)
export const CHIMIE_1ERE_CD_L06_ETHANOL: CurriculumChapter = {
  "id": "premiere_c_chimie_l06_ethanol",
  "subjectId": "physique_chimie",
  "gradeLevel": "premiere_c",
  "alsoForGrades": [
    "premiere_d"
  ],
  "order": 6,
  "title": "Leçon 6 : L'éthanol",
  "summary": "On explique les deux procédés d'obtention de l'éthanol (fermentation des jus sucrés et hydratation de l'éthylène), puis on étudie sa combustion et son oxydation ménagée, qui donne successivement l'éthanal et l'acide éthanoïque.",
  "contentVersion": 2,
  "source": "ecole-ci.org — « L'éthanol » (document PDF officiel, Physique-Chimie 1ère CD, lot P08)",
  "points": [
    {
      "id": "premiere_c_chimie_l06_ethanol_p01",
      "order": 1,
      "title": "Obtention de l'éthanol",
      "summary": "Préparer l'éthanol par fermentation des jus sucrés ou par hydratation de l'éthylène.",
      "conceptExplanation": "L'éthanol s'obtient d'abord par fermentation des jus sucrés, tels que le vin ou la bière : le glucose contenu dans certains composés se transforme en éthanol sous l'action des enzymes, avec dégagement de dioxyde de carbone.\nIl s'obtient aussi par hydratation de l'éthylène : en présence d'acide sulfurique $\\mathrm{H_2SO_4}$ comme catalyseur, l'éthylène réagit avec l'eau pour donner l'éthanol $\\mathrm{CH_3-CH_2-OH}$.\nC'est l'éthanol qui est contenu, en dose importante, dans la boisson traditionnelle appelée « koutoukou », fabriquée à partir du vin de palme.",
      "keyRule": "Fermentation : glucose vers éthanol plus dioxyde de carbone ; hydratation : éthylène plus eau vers éthanol, avec l'acide sulfurique comme catalyseur.",
      "formulas": [
        {
          "name": "Fermentation du glucose",
          "formula": "\\mathrm{C_6H_{12}O_6 \\longrightarrow 2\\,C_2H_5OH + 2\\,CO_2}",
          "note": "Sous l'action des enzymes."
        },
        {
          "name": "Hydratation de l'éthylène",
          "formula": "\\mathrm{CH_2=CH_2 + H_2O \\longrightarrow CH_3-CH_2-OH}",
          "note": "Catalyseur : acide sulfurique."
        }
      ],
      "workedExample": {
        "title": "Identifier les composés d'une chaîne de réactions",
        "statement": "On donne la suite : A réagit avec le dihydrogène et donne l'éthylène ; l'éthylène réagit avec l'eau et donne B ; B réagit avec le dioxygène et donne C et de l'eau ; C donne ensuite D, l'acide éthanoïque. Identifie B et C.",
        "methodSteps": [
          "B est le produit de l'hydratation de l'éthylène : c'est donc l'éthanol, $\\mathrm{CH_3-CH_2-OH}$.",
          "C est le premier produit de l'oxydation de l'éthanol, avant l'acide éthanoïque : c'est l'éthanal.",
          "A, qui donne l'éthylène par hydrogénation, est l'acétylène (éthyne), $\\mathrm{CH \\equiv CH}$."
        ],
        "conclusion": "L'hydratation de l'éthylène donne l'alcool B, l'éthanol $\\mathrm{CH_3-CH_2-OH}$ ; son oxydation ménagée par le dioxygène donne C et de l'eau : C est l'éthanal $\\mathrm{CH_3-CHO}$, qui s'oxyde ensuite en acide éthanoïque D."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La fermentation des jus sucrés",
          "stepTheme": "La fermentation des jus sucrés",
          "stepBadge": "La fermentation des jus sucrés",
          "paragraphText": "• Fermentation : transformation du glucose contenu dans les jus sucrés en éthanol, sous l'action des enzymes.\nC'est ainsi que l'on obtient l'éthanol du vin, de la bière ou du vin de palme.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p01_q1",
            "type": "mcq",
            "prompt": "Lors de la fermentation des jus sucrés, le glucose se transforme en éthanol sous l'action :",
            "options": [
              "De l'acide sulfurique",
              "Des enzymes",
              "Du cuivre incandescent",
              "Du dioxygène de l'air"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Dans la fermentation, ce sont des enzymes (produites par les levures) qui transforment le glucose en éthanol. L'acide sulfurique est le catalyseur de l'hydratation de l'éthylène, et le cuivre celui de l'oxydation ménagée."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "L'équation de la fermentation",
          "stepTheme": "L'équation de la fermentation",
          "stepBadge": "L'équation de la fermentation",
          "paragraphText": "L'équation-bilan de la fermentation du glucose est : $\\mathrm{C_6H_{12}O_6 \\longrightarrow 2\\,C_2H_5OH + 2\\,CO_2}$.\nUne molécule de glucose donne donc deux molécules d'éthanol et deux molécules de dioxyde de carbone.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p01_q2",
            "type": "mcq",
            "prompt": "D'après l'équation de fermentation, une molécule de glucose $\\mathrm{C_6H_{12}O_6}$ donne :",
            "options": [
              "Une molécule d'éthanol et une molécule de dioxyde de carbone",
              "Deux molécules d'éthanol et deux molécules de dioxyde de carbone",
              "Deux molécules d'éthanol et une molécule d'eau",
              "Trois molécules d'éthanol et deux molécules de dioxyde de carbone"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Les coefficients de l'équation-bilan sont 2 devant l'éthanol et 2 devant le dioxyde de carbone : $\\mathrm{C_6H_{12}O_6 \\longrightarrow 2\\,C_2H_5OH + 2\\,CO_2}$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "L'hydratation de l'éthylène",
          "stepTheme": "L'hydratation de l'éthylène",
          "stepBadge": "L'hydratation de l'éthylène",
          "paragraphText": "• Hydratation de l'éthylène : réaction de l'éthylène avec l'eau, qui conduit à la formation de l'éthanol.\nL'éthylène $\\mathrm{CH_2=CH_2}$ devient ainsi $\\mathrm{CH_3-CH_2-OH}$.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p01_q3",
            "type": "mcq",
            "prompt": "L'hydratation de l'éthylène conduit à la formation :",
            "options": [
              "De l'éthanal",
              "De l'acide éthanoïque",
              "Du dioxyde de carbone",
              "De l'éthanol"
            ],
            "correctAnswerIndex": 3,
            "explanation": "L'addition d'eau sur l'éthylène donne l'éthanol : $\\mathrm{CH_2=CH_2 + H_2O \\longrightarrow CH_3-CH_2-OH}$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "methode",
          "stepTitle": "Le rôle de l'acide sulfurique",
          "stepTheme": "Le rôle de l'acide sulfurique",
          "stepBadge": "Le rôle de l'acide sulfurique",
          "paragraphText": "L'hydratation de l'éthylène se fait en présence d'acide sulfurique $\\mathrm{H_2SO_4}$, qui joue le rôle de catalyseur.\nLe catalyseur figure au-dessus de la flèche de l'équation-bilan : il n'est ni un réactif consommé, ni un produit formé.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p01_q4",
            "type": "mcq",
            "prompt": "Dans l'hydratation de l'éthylène, l'acide sulfurique joue le rôle :",
            "options": [
              "De catalyseur",
              "De réactif principal",
              "De produit de la réaction",
              "De solvant de l'éthanol"
            ],
            "correctAnswerIndex": 0,
            "explanation": "L'acide sulfurique accélère l'hydratation de l'éthylène sans être consommé : il est écrit au-dessus de la flèche, c'est un catalyseur."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Ne pas confondre les deux procédés",
          "stepTheme": "Ne pas confondre les deux procédés",
          "stepBadge": "Ne pas confondre les deux procédés",
          "paragraphText": "Piège : attribuer le dioxyde de carbone à l'hydratation.\nLe dioxyde de carbone n'apparaît que dans la fermentation du glucose ; l'hydratation de l'éthylène ne forme que de l'éthanol, sans autre produit.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p01_q5",
            "type": "mcq",
            "prompt": "Lequel de ces deux procédés produit aussi du dioxyde de carbone ?",
            "options": [
              "L'hydratation de l'éthylène",
              "Aucun des deux",
              "La fermentation des jus sucrés",
              "Les deux procédés"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Seule la fermentation dégage du dioxyde de carbone : $\\mathrm{C_6H_{12}O_6 \\longrightarrow 2\\,C_2H_5OH + 2\\,CO_2}$. L'hydratation ne donne que l'éthanol."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Le koutoukou, boisson au vin de palme",
          "stepTheme": "Le koutoukou, boisson au vin de palme",
          "stepBadge": "Le koutoukou, boisson au vin de palme",
          "paragraphText": "Exemple : des élèves visitent un chantier de fabrication du « koutoukou », boisson traditionnelle obtenue à partir du vin de palme.\nIls apprennent que cette boisson contient une dose importante d'éthanol, issu de la fermentation des jus sucrés.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p01_q6",
            "type": "mcq",
            "prompt": "L'éthanol contenu dans le koutoukou, fabriqué à partir du vin de palme, provient :",
            "options": [
              "De l'hydratation de l'éthylène",
              "De la combustion du vin de palme",
              "De l'oxydation par le cuivre",
              "De la fermentation des jus sucrés"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Le vin de palme est un jus sucré : son glucose est transformé en éthanol par fermentation, sous l'action des enzymes."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier l'obtention de l'éthanol",
          "stepTheme": "Retenir : relier l'obtention de l'éthanol",
          "stepBadge": "Retenir : relier l'obtention de l'éthanol",
          "paragraphText": "Deux procédés : l'un naturel, l'autre industriel.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p01_relier",
            "type": "match",
            "prompt": "Obtention de l'éthanol : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Fermentation du glucose",
                "right": "Éthanol et dioxyde de carbone"
              },
              {
                "left": "Hydratation de l'éthylène",
                "right": "Éthylène + eau donne éthanol"
              },
              {
                "left": "Catalyseur de l'hydratation",
                "right": "L'acide sulfurique"
              },
              {
                "left": "Agents de la fermentation",
                "right": "Les enzymes"
              }
            ],
            "explanation": "Fermentation : sous l'action des enzymes, $\\mathrm{C_6H_{12}O_6 \\to 2\\,C_2H_5OH + 2\\,CO_2}$ ; c'est ainsi qu'on fabrique les boissons alcoolisées. Hydratation : $\\mathrm{CH_2=CH_2 + H_2O \\to CH_3-CH_2-OH}$, catalysée par l'acide sulfurique. Seule la fermentation produit du dioxyde de carbone."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_chimie_l06_ethanol_p01_q1",
          "type": "mcq",
          "prompt": "Lors de la fermentation des jus sucrés, le glucose se transforme en éthanol sous l'action :",
          "options": [
            "De l'acide sulfurique",
            "Des enzymes",
            "Du cuivre incandescent",
            "Du dioxygène de l'air"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Dans la fermentation, ce sont des enzymes (produites par les levures) qui transforment le glucose en éthanol. L'acide sulfurique est le catalyseur de l'hydratation de l'éthylène, et le cuivre celui de l'oxydation ménagée."
        },
        {
          "id": "premiere_c_chimie_l06_ethanol_p01_q2",
          "type": "mcq",
          "prompt": "D'après l'équation de fermentation, une molécule de glucose $\\mathrm{C_6H_{12}O_6}$ donne :",
          "options": [
            "Une molécule d'éthanol et une molécule de dioxyde de carbone",
            "Deux molécules d'éthanol et deux molécules de dioxyde de carbone",
            "Deux molécules d'éthanol et une molécule d'eau",
            "Trois molécules d'éthanol et deux molécules de dioxyde de carbone"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Les coefficients de l'équation-bilan sont 2 devant l'éthanol et 2 devant le dioxyde de carbone : $\\mathrm{C_6H_{12}O_6 \\longrightarrow 2\\,C_2H_5OH + 2\\,CO_2}$."
        },
        {
          "id": "premiere_c_chimie_l06_ethanol_p01_q3",
          "type": "mcq",
          "prompt": "L'hydratation de l'éthylène conduit à la formation :",
          "options": [
            "De l'éthanal",
            "De l'acide éthanoïque",
            "Du dioxyde de carbone",
            "De l'éthanol"
          ],
          "correctAnswerIndex": 3,
          "explanation": "L'addition d'eau sur l'éthylène donne l'éthanol : $\\mathrm{CH_2=CH_2 + H_2O \\longrightarrow CH_3-CH_2-OH}$."
        },
        {
          "id": "premiere_c_chimie_l06_ethanol_p01_q4",
          "type": "mcq",
          "prompt": "Dans l'hydratation de l'éthylène, l'acide sulfurique joue le rôle :",
          "options": [
            "De catalyseur",
            "De réactif principal",
            "De produit de la réaction",
            "De solvant de l'éthanol"
          ],
          "correctAnswerIndex": 0,
          "explanation": "L'acide sulfurique accélère l'hydratation de l'éthylène sans être consommé : il est écrit au-dessus de la flèche, c'est un catalyseur."
        },
        {
          "id": "premiere_c_chimie_l06_ethanol_p01_q5",
          "type": "mcq",
          "prompt": "Lequel de ces deux procédés produit aussi du dioxyde de carbone ?",
          "options": [
            "L'hydratation de l'éthylène",
            "Aucun des deux",
            "La fermentation des jus sucrés",
            "Les deux procédés"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Seule la fermentation dégage du dioxyde de carbone : $\\mathrm{C_6H_{12}O_6 \\longrightarrow 2\\,C_2H_5OH + 2\\,CO_2}$. L'hydratation ne donne que l'éthanol."
        },
        {
          "id": "premiere_c_chimie_l06_ethanol_p01_q6",
          "type": "mcq",
          "prompt": "L'éthanol contenu dans le koutoukou, fabriqué à partir du vin de palme, provient :",
          "options": [
            "De l'hydratation de l'éthylène",
            "De la combustion du vin de palme",
            "De l'oxydation par le cuivre",
            "De la fermentation des jus sucrés"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Le vin de palme est un jus sucré : son glucose est transformé en éthanol par fermentation, sous l'action des enzymes."
        },
        {
          "id": "premiere_c_chimie_l06_ethanol_p01_relier",
          "type": "match",
          "prompt": "Obtention de l'éthanol : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Fermentation du glucose",
              "right": "Éthanol et dioxyde de carbone"
            },
            {
              "left": "Hydratation de l'éthylène",
              "right": "Éthylène + eau donne éthanol"
            },
            {
              "left": "Catalyseur de l'hydratation",
              "right": "L'acide sulfurique"
            },
            {
              "left": "Agents de la fermentation",
              "right": "Les enzymes"
            }
          ],
          "explanation": "Fermentation : sous l'action des enzymes, $\\mathrm{C_6H_{12}O_6 \\to 2\\,C_2H_5OH + 2\\,CO_2}$ ; c'est ainsi qu'on fabrique les boissons alcoolisées. Hydratation : $\\mathrm{CH_2=CH_2 + H_2O \\to CH_3-CH_2-OH}$, catalysée par l'acide sulfurique. Seule la fermentation produit du dioxyde de carbone."
        }
      ]
    },
    {
      "id": "premiere_c_chimie_l06_ethanol_p02",
      "order": 2,
      "title": "Combustion de l'éthanol dans l'air",
      "summary": "Écrire l'équation de combustion complète de l'éthanol et l'exploiter dans des calculs.",
      "conceptExplanation": "La combustion de l'éthanol dans le dioxygène de l'air donne de l'eau et du dioxyde de carbone.\nSon équation-bilan est : $\\mathrm{CH_3-CH_2-OH + 3\\,O_2 \\longrightarrow 2\\,CO_2 + 3\\,H_2O}$, que l'on écrit aussi avec la formule brute : $\\mathrm{C_2H_6O + 3\\,O_2 \\longrightarrow 2\\,CO_2 + 3\\,H_2O}$.\nGrâce au bilan molaire tiré de cette équation, on calcule le volume de dioxygène nécessaire et les masses des produits formés.",
      "keyRule": "Combustion complète de l'éthanol : 1 mol d'éthanol consomme 3 mol de dioxygène et produit 2 mol de dioxyde de carbone et 3 mol d'eau.",
      "formulas": [
        {
          "name": "Combustion de l'éthanol",
          "formula": "\\mathrm{C_2H_6O + 3\\,O_2 \\longrightarrow 2\\,CO_2 + 3\\,H_2O}",
          "note": "Produits : dioxyde de carbone et eau."
        }
      ],
      "workedExample": {
        "title": "Combustion complète de 4,5 g d'éthanol",
        "statement": "On réalise la combustion complète de $4{,}5$ g d'éthanol dans le dioxygène. Le volume molaire gazeux vaut $22{,}4$ L par mol et la masse molaire de l'éthanol vaut $46$ g par mol. Détermine le volume de dioxygène nécessaire et les masses des produits.",
        "methodSteps": [
          "La quantité d'éthanol vaut $n = \\frac{4{,}5}{46}$ mol, soit environ $0{,}098$ mol.",
          "Volume de dioxygène : il faut 3 mol de dioxygène par mole d'éthanol, donc $V = 3 \\times n \\times 22{,}4$, soit $6{,}57$ L.",
          "Masse de dioxyde de carbone : 2 mol par mole d'éthanol, soit $m = 2 \\times n \\times 44$, donc $8{,}61$ g.",
          "Masse d'eau : 3 mol par mole d'éthanol, soit $m = 3 \\times n \\times 18$, donc $5{,}28$ g."
        ],
        "conclusion": "L'équation est $\\mathrm{C_2H_6O + 3\\,O_2 \\longrightarrow 2\\,CO_2 + 3\\,H_2O}$ et $n = \\frac{4{,}5}{46} \\approx 0{,}098$ mol : il faut $3n \\times 22{,}4 \\approx 6{,}57$ L de dioxygène ; on obtient $2n \\times 44 \\approx 8{,}61$ g de dioxyde de carbone et $3n \\times 18 \\approx 5{,}28$ g d'eau."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La combustion complète",
          "stepTheme": "La combustion complète",
          "stepBadge": "La combustion complète",
          "paragraphText": "• Combustion complète : réaction d'un composé avec le dioxygène de l'air, qui donne du dioxyde de carbone et de l'eau.\nPour l'éthanol, les deux réactifs sont l'éthanol et le dioxygène.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p02_q1",
            "type": "mcq",
            "prompt": "Les produits de la combustion complète de l'éthanol sont :",
            "options": [
              "L'éthanal et l'eau",
              "Le dioxyde de carbone et l'eau",
              "Le monoxyde de carbone et l'eau",
              "Le carbone et le dihydrogène"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Avec assez de dioxygène, le carbone de l'éthanol devient du dioxyde de carbone et son hydrogène de l'eau : $\\mathrm{C_2H_6O + 3\\,O_2 \\longrightarrow 2\\,CO_2 + 3\\,H_2O}$. Le monoxyde de carbone correspondrait à une combustion incomplète."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "L'équation-bilan de combustion",
          "stepTheme": "L'équation-bilan de combustion",
          "stepBadge": "L'équation-bilan de combustion",
          "paragraphText": "L'équation-bilan équilibrée est : $\\mathrm{C_2H_6O + 3\\,O_2 \\longrightarrow 2\\,CO_2 + 3\\,H_2O}$.\nOn y compte bien 2 atomes de carbone, 6 atomes d'hydrogène et 7 atomes d'oxygène de chaque côté.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p02_q2",
            "type": "mcq",
            "prompt": "Dans l'équation de combustion de l'éthanol, le coefficient du dioxygène $\\mathrm{O_2}$ est :",
            "options": [
              "1",
              "2",
              "3",
              "5"
            ],
            "correctAnswerIndex": 2,
            "explanation": "L'équation équilibrée est $\\mathrm{C_2H_6O + 3\\,O_2 \\longrightarrow 2\\,CO_2 + 3\\,H_2O}$ : le coefficient du dioxygène est 3."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "methode",
          "stepTitle": "Exploiter le bilan molaire",
          "stepTheme": "Exploiter le bilan molaire",
          "stepBadge": "Exploiter le bilan molaire",
          "paragraphText": "Méthode : on lit les proportions dans l'équation-bilan, puis on relie les quantités de matière entre elles.\nPour l'éthanol, la quantité de dioxygène vaut 3 fois celle de l'éthanol, celle du dioxyde de carbone 2 fois, et celle de l'eau 3 fois.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p02_q3",
            "type": "mcq",
            "prompt": "Si on brûle $0{,}10$ mol d'éthanol, la quantité de dioxyde de carbone formée est :",
            "options": [
              "$0{,}10$ mol",
              "$0{,}30$ mol",
              "$0{,}20$ mol",
              "$0{,}05$ mol"
            ],
            "correctAnswerIndex": 2,
            "explanation": "D'après l'équation-bilan, 1 mol d'éthanol donne 2 mol de dioxyde de carbone : pour $0{,}10$ mol d'éthanol, on obtient $0{,}20$ mol de dioxyde de carbone."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "La chaîne carbonée est détruite",
          "stepTheme": "La chaîne carbonée est détruite",
          "stepBadge": "La chaîne carbonée est détruite",
          "paragraphText": "Contrairement à l'oxydation ménagée, la combustion complète détruit la chaîne carbonée de l'éthanol.\nC'est pour cela que ses produits sont des molécules minérales simples : le dioxyde de carbone et l'eau.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p02_q4",
            "type": "mcq",
            "prompt": "La combustion complète de l'éthanol permet de :",
            "options": [
              "Conserver sa chaîne carbonée",
              "Détruire sa chaîne carbonée",
              "Transformer sa chaîne carbonée en cycle",
              "Former un aldéhyde"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Les produits $\\mathrm{CO_2}$ et $\\mathrm{H_2O}$ ne contiennent plus de liaison carbone-carbone : la combustion détruit la chaîne, alors que l'oxydation ménagée la conserve."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Le monoxyde de carbone n'est pas le produit",
          "stepTheme": "Le monoxyde de carbone n'est pas le produit",
          "stepBadge": "Le monoxyde de carbone n'est pas le produit",
          "paragraphText": "Piège : dire que la combustion complète produit de l'eau et du monoxyde de carbone.\nC'est faux : en combustion complète, avec le dioxygène en quantité suffisante, le carbone donne du dioxyde de carbone $\\mathrm{CO_2}$.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p02_q5",
            "type": "mcq",
            "prompt": "Quelle affirmation sur la combustion complète de l'éthanol est correcte ?",
            "options": [
              "Elle produit de l'eau et du monoxyde de carbone",
              "Elle produit de l'eau et du dioxyde de carbone",
              "Elle produit de l'éthanal et de l'eau",
              "Elle conserve la chaîne carbonée"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La combustion complète donne de l'eau et du dioxyde de carbone. L'éthanal est le produit de l'oxydation ménagée, pas de la combustion."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Volume de dioxygène pour 4,5 g d'éthanol",
          "stepTheme": "Volume de dioxygène pour 4,5 g d'éthanol",
          "stepBadge": "Volume de dioxygène pour 4,5 g d'éthanol",
          "paragraphText": "Exemple : on brûle complètement $4{,}5$ g d'éthanol ($M = 46$ g par mol), soit environ $0{,}098$ mol, avec un volume molaire de $22{,}4$ L par mol.\nL'équation $\\mathrm{C_2H_6O + 3\\,O_2 \\longrightarrow 2\\,CO_2 + 3\\,H_2O}$ donne un volume de dioxygène nécessaire de $6{,}57$ L.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p02_q6",
            "type": "mcq",
            "prompt": "On brûle complètement $4{,}5$ g d'éthanol ($M = 46$ g par mol) selon $\\mathrm{C_2H_6O + 3\\,O_2 \\longrightarrow 2\\,CO_2 + 3\\,H_2O}$. Avec un volume molaire de $22{,}4$ L par mol, le volume de dioxygène nécessaire est :",
            "options": [
              "$2{,}19$ L",
              "$4{,}38$ L",
              "$13{,}14$ L",
              "$6{,}57$ L"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Il faut 3 mol de dioxygène par mole d'éthanol : $V = 3 \\times \\frac{4{,}5}{46} \\times 22{,}4$, soit $6{,}57$ L."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la combustion de l'éthanol",
          "stepTheme": "Retenir : relier la combustion de l'éthanol",
          "stepBadge": "Retenir : relier la combustion de l'éthanol",
          "paragraphText": "La combustion complète détruit la chaîne carbonée.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p02_relier",
            "type": "match",
            "prompt": "Combustion de l'éthanol (exemple : 4,5 g d'éthanol, M = 46 g/mol) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Dioxygène pour 1 mol d'éthanol",
                "right": "3 mol"
              },
              {
                "left": "Produits de la combustion complète",
                "right": "$\\mathrm{CO_2}$ et $\\mathrm{H_2O}$"
              },
              {
                "left": "Quantité d'éthanol brûlée",
                "right": "Environ 0,098 mol"
              },
              {
                "left": "Dioxygène consommé dans l'exemple",
                "right": "Environ 0,29 mol"
              }
            ],
            "explanation": "$\\mathrm{C_2H_6O + 3\\,O_2 \\to 2\\,CO_2 + 3\\,H_2O}$ : 1 mol d'éthanol consomme 3 mol de dioxygène. La combustion complète détruit la chaîne carbonée et ne produit pas de monoxyde de carbone. 4,5 g : $\\frac{4{,}5}{46} \\approx 0{,}098$ mol, donc $3 \\times 0{,}098 \\approx 0{,}29$ mol de dioxygène."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_chimie_l06_ethanol_p02_q1",
          "type": "mcq",
          "prompt": "Les produits de la combustion complète de l'éthanol sont :",
          "options": [
            "L'éthanal et l'eau",
            "Le dioxyde de carbone et l'eau",
            "Le monoxyde de carbone et l'eau",
            "Le carbone et le dihydrogène"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Avec assez de dioxygène, le carbone de l'éthanol devient du dioxyde de carbone et son hydrogène de l'eau : $\\mathrm{C_2H_6O + 3\\,O_2 \\longrightarrow 2\\,CO_2 + 3\\,H_2O}$. Le monoxyde de carbone correspondrait à une combustion incomplète."
        },
        {
          "id": "premiere_c_chimie_l06_ethanol_p02_q2",
          "type": "mcq",
          "prompt": "Dans l'équation de combustion de l'éthanol, le coefficient du dioxygène $\\mathrm{O_2}$ est :",
          "options": [
            "1",
            "2",
            "3",
            "5"
          ],
          "correctAnswerIndex": 2,
          "explanation": "L'équation équilibrée est $\\mathrm{C_2H_6O + 3\\,O_2 \\longrightarrow 2\\,CO_2 + 3\\,H_2O}$ : le coefficient du dioxygène est 3."
        },
        {
          "id": "premiere_c_chimie_l06_ethanol_p02_q3",
          "type": "mcq",
          "prompt": "Si on brûle $0{,}10$ mol d'éthanol, la quantité de dioxyde de carbone formée est :",
          "options": [
            "$0{,}10$ mol",
            "$0{,}30$ mol",
            "$0{,}20$ mol",
            "$0{,}05$ mol"
          ],
          "correctAnswerIndex": 2,
          "explanation": "D'après l'équation-bilan, 1 mol d'éthanol donne 2 mol de dioxyde de carbone : pour $0{,}10$ mol d'éthanol, on obtient $0{,}20$ mol de dioxyde de carbone."
        },
        {
          "id": "premiere_c_chimie_l06_ethanol_p02_q4",
          "type": "mcq",
          "prompt": "La combustion complète de l'éthanol permet de :",
          "options": [
            "Conserver sa chaîne carbonée",
            "Détruire sa chaîne carbonée",
            "Transformer sa chaîne carbonée en cycle",
            "Former un aldéhyde"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Les produits $\\mathrm{CO_2}$ et $\\mathrm{H_2O}$ ne contiennent plus de liaison carbone-carbone : la combustion détruit la chaîne, alors que l'oxydation ménagée la conserve."
        },
        {
          "id": "premiere_c_chimie_l06_ethanol_p02_q5",
          "type": "mcq",
          "prompt": "Quelle affirmation sur la combustion complète de l'éthanol est correcte ?",
          "options": [
            "Elle produit de l'eau et du monoxyde de carbone",
            "Elle produit de l'eau et du dioxyde de carbone",
            "Elle produit de l'éthanal et de l'eau",
            "Elle conserve la chaîne carbonée"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La combustion complète donne de l'eau et du dioxyde de carbone. L'éthanal est le produit de l'oxydation ménagée, pas de la combustion."
        },
        {
          "id": "premiere_c_chimie_l06_ethanol_p02_q6",
          "type": "mcq",
          "prompt": "On brûle complètement $4{,}5$ g d'éthanol ($M = 46$ g par mol) selon $\\mathrm{C_2H_6O + 3\\,O_2 \\longrightarrow 2\\,CO_2 + 3\\,H_2O}$. Avec un volume molaire de $22{,}4$ L par mol, le volume de dioxygène nécessaire est :",
          "options": [
            "$2{,}19$ L",
            "$4{,}38$ L",
            "$13{,}14$ L",
            "$6{,}57$ L"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Il faut 3 mol de dioxygène par mole d'éthanol : $V = 3 \\times \\frac{4{,}5}{46} \\times 22{,}4$, soit $6{,}57$ L."
        },
        {
          "id": "premiere_c_chimie_l06_ethanol_p02_relier",
          "type": "match",
          "prompt": "Combustion de l'éthanol (exemple : 4,5 g d'éthanol, M = 46 g/mol) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Dioxygène pour 1 mol d'éthanol",
              "right": "3 mol"
            },
            {
              "left": "Produits de la combustion complète",
              "right": "$\\mathrm{CO_2}$ et $\\mathrm{H_2O}$"
            },
            {
              "left": "Quantité d'éthanol brûlée",
              "right": "Environ 0,098 mol"
            },
            {
              "left": "Dioxygène consommé dans l'exemple",
              "right": "Environ 0,29 mol"
            }
          ],
          "explanation": "$\\mathrm{C_2H_6O + 3\\,O_2 \\to 2\\,CO_2 + 3\\,H_2O}$ : 1 mol d'éthanol consomme 3 mol de dioxygène. La combustion complète détruit la chaîne carbonée et ne produit pas de monoxyde de carbone. 4,5 g : $\\frac{4{,}5}{46} \\approx 0{,}098$ mol, donc $3 \\times 0{,}098 \\approx 0{,}29$ mol de dioxygène."
        }
      ]
    },
    {
      "id": "premiere_c_chimie_l06_ethanol_p03",
      "order": 3,
      "title": "Oxydation ménagée : la lampe sans flamme",
      "summary": "Identifier les produits successifs de l'oxydation ménagée de l'éthanol : l'éthanal puis l'acide éthanoïque.",
      "conceptExplanation": "Dans l'expérience de la lampe « sans flamme », l'éthanol gazeux réagit avec le dioxygène de l'air en présence d'un fil de cuivre porté à incandescence, qui sert de catalyseur.\nTrois observations guident l'interprétation : le cuivre reste incandescent, ce qui indique une réaction très exothermique ; le réactif de Schiff devient rose, ce qui révèle un aldéhyde, l'éthanal ; le papier pH devient rouge, ce qui révèle un composé acide, l'acide éthanoïque.\nL'éthanol s'oxyde donc d'abord en éthanal, puis l'éthanal s'oxyde en acide éthanoïque. Remarque : l'oxydation ménagée conserve la chaîne carbonée.",
      "keyRule": "Oxydation ménagée de l'éthanol : éthanal d'abord (réactif de Schiff rose), puis acide éthanoïque (papier pH rouge), avec conservation de la chaîne carbonée.",
      "formulas": [
        {
          "name": "Éthanol en éthanal",
          "formula": "\\mathrm{CH_3-CH_2-OH + \\frac{1}{2}\\,O_2 \\xrightarrow{Cu} CH_3-CHO + H_2O}",
          "note": "Première étape, en présence de cuivre."
        },
        {
          "name": "Éthanal en acide éthanoïque",
          "formula": "\\mathrm{CH_3-CHO + \\frac{1}{2}\\,O_2 \\xrightarrow{Cu} CH_3-COOH}",
          "note": "Deuxième étape de l'oxydation."
        }
      ],
      "workedExample": {
        "title": "Identifier les composés B et C",
        "statement": "L'oxydation d'un alcool A dans le dioxygène de l'air, en présence de cuivre incandescent, donne un composé B qui rosit le réactif de Schiff, puis un composé C qui colore en rouge un papier indicateur de pH. Identifie B et C.",
        "methodSteps": [
          "Le réactif de Schiff qui rosit caractérise un aldéhyde : B est donc un aldéhyde.",
          "Le papier pH qui rougit caractérise un acide : C est donc un acide carboxylique.",
          "A est l'éthanol, donc B est son aldéhyde à 2 carbones, l'éthanal $\\mathrm{CH_3-CHO}$, et C est l'acide éthanoïque $\\mathrm{CH_3-COOH}$."
        ],
        "conclusion": "B est l'éthanal et C est l'acide éthanoïque, les deux produits successifs de l'oxydation ménagée de l'éthanol."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "L'oxydation ménagée",
          "stepTheme": "L'oxydation ménagée",
          "stepBadge": "L'oxydation ménagée",
          "paragraphText": "• Oxydation ménagée : oxydation douce qui conserve la chaîne carbonée du composé.\nPour l'éthanol, elle se fait avec le dioxygène de l'air, en présence de cuivre incandescent comme catalyseur.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p03_q1",
            "type": "mcq",
            "prompt": "L'oxydation ménagée de l'éthanol se caractérise par :",
            "options": [
              "La destruction de la chaîne carbonée",
              "La conservation de la chaîne carbonée",
              "La formation de dioxyde de carbone et d'eau",
              "La transformation de la chaîne en cycle"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L'éthanol (2 carbones) donne l'éthanal puis l'acide éthanoïque, qui ont toujours 2 carbones : la chaîne carbonée est conservée, contrairement à la combustion."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Une réaction très exothermique",
          "stepTheme": "Une réaction très exothermique",
          "stepBadge": "Une réaction très exothermique",
          "paragraphText": "Dans l'expérience de la lampe « sans flamme », le fil de cuivre reste incandescent alors qu'on ne le chauffe plus.\nOn en déduit que la réaction est très exothermique : elle dégage assez de chaleur pour maintenir le cuivre incandescent.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p03_q2",
            "type": "mcq",
            "prompt": "Le fait que le fil de cuivre reste incandescent montre que l'oxydation de l'éthanol est :",
            "options": [
              "Endothermique",
              "Lente et limitée",
              "Très exothermique",
              "Athermique"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Personne ne chauffe plus le cuivre : s'il reste incandescent, c'est que la réaction elle-même dégage beaucoup de chaleur. Elle est donc très exothermique."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "Le réactif de Schiff révèle l'éthanal",
          "stepTheme": "Le réactif de Schiff révèle l'éthanal",
          "stepBadge": "Le réactif de Schiff révèle l'éthanal",
          "paragraphText": "• Test au réactif de Schiff : le papier imbibé de réactif de Schiff devient rose en présence d'un aldéhyde.\nIci, il révèle la formation de l'éthanal $\\mathrm{CH_3-CHO}$, premier produit de l'oxydation de l'éthanol.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p03_q3",
            "type": "mcq",
            "prompt": "La coloration rose du réactif de Schiff indique la formation :",
            "options": [
              "D'un acide carboxylique",
              "D'un alcool",
              "D'un aldéhyde, l'éthanal",
              "D'une cétone"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le réactif de Schiff rosit en présence d'un aldéhyde : il révèle ici l'éthanal $\\mathrm{CH_3-CHO}$, premier produit de l'oxydation de l'éthanol."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Le papier pH révèle l'acide éthanoïque",
          "stepTheme": "Le papier pH révèle l'acide éthanoïque",
          "stepBadge": "Le papier pH révèle l'acide éthanoïque",
          "paragraphText": "Le papier pH devient rouge : le milieu est acide, avec un pH inférieur à 7.\nCela indique la formation d'un composé acide, l'acide éthanoïque $\\mathrm{CH_3-COOH}$, produit de l'oxydation de l'éthanal.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p03_q4",
            "type": "mcq",
            "prompt": "La coloration rouge du papier pH indique la formation :",
            "options": [
              "De l'acide éthanoïque",
              "De l'éthanal",
              "De l'eau",
              "Du dioxyde de carbone"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Un papier pH rouge signale un composé acide (pH inférieur à 7) : ici l'acide éthanoïque, second produit de l'oxydation."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "L'ordre des deux produits",
          "stepTheme": "L'ordre des deux produits",
          "stepBadge": "L'ordre des deux produits",
          "paragraphText": "Piège : inverser l'ordre des produits de l'oxydation.\nL'éthanol donne d'abord l'éthanal, et c'est l'éthanal qui s'oxyde ensuite en acide éthanoïque, jamais l'inverse.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p03_q5",
            "type": "mcq",
            "prompt": "Dans l'oxydation ménagée de l'éthanol, l'ordre de formation des produits est :",
            "options": [
              "Acide éthanoïque, puis éthanal",
              "Éthanal, puis acide éthanoïque",
              "Acide éthanoïque directement, sans intermédiaire",
              "Éthanal et acide éthanoïque en même temps"
            ],
            "correctAnswerIndex": 1,
            "explanation": "D'abord $\\mathrm{CH_3-CH_2-OH + \\frac{1}{2}\\,O_2 \\longrightarrow CH_3-CHO + H_2O}$, puis $\\mathrm{CH_3-CHO + \\frac{1}{2}\\,O_2 \\longrightarrow CH_3-COOH}$ : l'éthanal est l'intermédiaire."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Retrouver le type d'oxydation",
          "stepTheme": "Retrouver le type d'oxydation",
          "stepBadge": "Retrouver le type d'oxydation",
          "paragraphText": "Exemple : l'oxydation d'un alcool par le dioxygène de l'air, en présence de cuivre, donne un composé de formule brute $\\mathrm{C_2H_4O_2}$.\nCe composé est l'acide éthanoïque $\\mathrm{CH_3-COOH}$, et l'alcool de départ est donc l'éthanol.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p03_q6",
            "type": "mcq",
            "prompt": "L'oxydation de l'éthanol par le dioxygène de l'air, en présence de cuivre, donne l'acide éthanoïque $\\mathrm{C_2H_4O_2}$. Ce type d'oxydation est :",
            "options": [
              "La combustion complète",
              "L'oxydation forte",
              "La déshydratation",
              "L'oxydation ménagée"
            ],
            "correctAnswerIndex": 3,
            "explanation": "L'éthanol et l'acide éthanoïque ont tous deux 2 atomes de carbone : la chaîne est conservée, c'est donc une oxydation ménagée."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier l'oxydation ménagée",
          "stepTheme": "Retenir : relier l'oxydation ménagée",
          "stepBadge": "Retenir : relier l'oxydation ménagée",
          "paragraphText": "L'oxydation ménagée garde la chaîne carbonée.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p03_relier",
            "type": "match",
            "prompt": "Oxydation ménagée de l'éthanol : la lampe sans flamme : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Premier produit de l'oxydation",
                "right": "L'éthanal"
              },
              {
                "left": "Second produit de l'oxydation",
                "right": "L'acide éthanoïque"
              },
              {
                "left": "Réactif de Schiff rose",
                "right": "Révèle l'éthanal"
              },
              {
                "left": "Fil de cuivre incandescent",
                "right": "Réaction très exothermique"
              }
            ],
            "explanation": "L'oxydation ménagée conserve la chaîne carbonée. Sur le cuivre, l'éthanol donne d'abord l'éthanal, révélé par le réactif de Schiff qui rosit, puis l'acide éthanoïque, qui rougit le papier pH. Le fil de cuivre reste incandescent sans être chauffé : la réaction est très exothermique."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_chimie_l06_ethanol_p03_q1",
          "type": "mcq",
          "prompt": "L'oxydation ménagée de l'éthanol se caractérise par :",
          "options": [
            "La destruction de la chaîne carbonée",
            "La conservation de la chaîne carbonée",
            "La formation de dioxyde de carbone et d'eau",
            "La transformation de la chaîne en cycle"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L'éthanol (2 carbones) donne l'éthanal puis l'acide éthanoïque, qui ont toujours 2 carbones : la chaîne carbonée est conservée, contrairement à la combustion."
        },
        {
          "id": "premiere_c_chimie_l06_ethanol_p03_q2",
          "type": "mcq",
          "prompt": "Le fait que le fil de cuivre reste incandescent montre que l'oxydation de l'éthanol est :",
          "options": [
            "Endothermique",
            "Lente et limitée",
            "Très exothermique",
            "Athermique"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Personne ne chauffe plus le cuivre : s'il reste incandescent, c'est que la réaction elle-même dégage beaucoup de chaleur. Elle est donc très exothermique."
        },
        {
          "id": "premiere_c_chimie_l06_ethanol_p03_q3",
          "type": "mcq",
          "prompt": "La coloration rose du réactif de Schiff indique la formation :",
          "options": [
            "D'un acide carboxylique",
            "D'un alcool",
            "D'un aldéhyde, l'éthanal",
            "D'une cétone"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le réactif de Schiff rosit en présence d'un aldéhyde : il révèle ici l'éthanal $\\mathrm{CH_3-CHO}$, premier produit de l'oxydation de l'éthanol."
        },
        {
          "id": "premiere_c_chimie_l06_ethanol_p03_q4",
          "type": "mcq",
          "prompt": "La coloration rouge du papier pH indique la formation :",
          "options": [
            "De l'acide éthanoïque",
            "De l'éthanal",
            "De l'eau",
            "Du dioxyde de carbone"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Un papier pH rouge signale un composé acide (pH inférieur à 7) : ici l'acide éthanoïque, second produit de l'oxydation."
        },
        {
          "id": "premiere_c_chimie_l06_ethanol_p03_q5",
          "type": "mcq",
          "prompt": "Dans l'oxydation ménagée de l'éthanol, l'ordre de formation des produits est :",
          "options": [
            "Acide éthanoïque, puis éthanal",
            "Éthanal, puis acide éthanoïque",
            "Acide éthanoïque directement, sans intermédiaire",
            "Éthanal et acide éthanoïque en même temps"
          ],
          "correctAnswerIndex": 1,
          "explanation": "D'abord $\\mathrm{CH_3-CH_2-OH + \\frac{1}{2}\\,O_2 \\longrightarrow CH_3-CHO + H_2O}$, puis $\\mathrm{CH_3-CHO + \\frac{1}{2}\\,O_2 \\longrightarrow CH_3-COOH}$ : l'éthanal est l'intermédiaire."
        },
        {
          "id": "premiere_c_chimie_l06_ethanol_p03_q6",
          "type": "mcq",
          "prompt": "L'oxydation de l'éthanol par le dioxygène de l'air, en présence de cuivre, donne l'acide éthanoïque $\\mathrm{C_2H_4O_2}$. Ce type d'oxydation est :",
          "options": [
            "La combustion complète",
            "L'oxydation forte",
            "La déshydratation",
            "L'oxydation ménagée"
          ],
          "correctAnswerIndex": 3,
          "explanation": "L'éthanol et l'acide éthanoïque ont tous deux 2 atomes de carbone : la chaîne est conservée, c'est donc une oxydation ménagée."
        },
        {
          "id": "premiere_c_chimie_l06_ethanol_p03_relier",
          "type": "match",
          "prompt": "Oxydation ménagée de l'éthanol : la lampe sans flamme : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Premier produit de l'oxydation",
              "right": "L'éthanal"
            },
            {
              "left": "Second produit de l'oxydation",
              "right": "L'acide éthanoïque"
            },
            {
              "left": "Réactif de Schiff rose",
              "right": "Révèle l'éthanal"
            },
            {
              "left": "Fil de cuivre incandescent",
              "right": "Réaction très exothermique"
            }
          ],
          "explanation": "L'oxydation ménagée conserve la chaîne carbonée. Sur le cuivre, l'éthanol donne d'abord l'éthanal, révélé par le réactif de Schiff qui rosit, puis l'acide éthanoïque, qui rougit le papier pH. Le fil de cuivre reste incandescent sans être chauffé : la réaction est très exothermique."
        }
      ]
    },
    {
      "id": "premiere_c_chimie_l06_ethanol_p04",
      "order": 4,
      "title": "Identifier un alcool à partir de sa masse molaire",
      "summary": "Déterminer la formule brute d'un alcool ou d'un acide à partir de sa masse molaire.",
      "conceptExplanation": "La formule brute générale d'un alcool à $n$ atomes de carbone est $\\mathrm{C_nH_{2n+2}O}$.\nSa masse molaire vaut donc $M = 14n + 18$ en grammes par mole, ce qui permet de retrouver $n$ quand on connaît $M$.\nLa même démarche sert pour les acides carboxyliques, de formule brute générale $\\mathrm{C_nH_{2n}O_2}$ et de masse molaire $M = 14n + 32$ : un acide de masse molaire 60 g par mol a $n = 2$.",
      "keyRule": "Pour un alcool, $M = 14n + 18$ : on isole $n$, on écrit la formule brute, puis la formule semi-développée et le nom.",
      "formulas": [
        {
          "name": "Formule brute générale d'un alcool",
          "formula": "\\mathrm{C_nH_{2n+2}O}",
          "note": "n est le nombre d'atomes de carbone."
        },
        {
          "name": "Masse molaire d'un alcool",
          "formula": "M = 14n + 18",
          "note": "M en grammes par mole."
        },
        {
          "name": "Masse molaire d'un acide carboxylique",
          "formula": "M = 14n + 32",
          "note": "Pour un acide de formule $\\mathrm{C_nH_{2n}O_2}$."
        }
      ],
      "workedExample": {
        "title": "L'alcool A de masse molaire 46 g par mol",
        "statement": "Un alcool A a une masse molaire $M_A = 46$ g par mol. Détermine sa formule brute, sa formule semi-développée et son nom, avec $M(C) = 12$, $M(H) = 1$ et $M(O) = 16$ g par mol.",
        "methodSteps": [
          "On écrit la masse molaire en fonction de n : $M_A = 14n + 18$.",
          "On isole n : $n = \\frac{46 - 18}{14}$, soit $n = 2$.",
          "La formule brute est donc $\\mathrm{C_2H_6O}$ et la formule semi-développée $\\mathrm{CH_3-CH_2-OH}$."
        ],
        "conclusion": "$14n + 18 = 46$ donne $n = 2$ : la formule brute est $\\mathrm{C_2H_6O}$, la formule semi-développée $\\mathrm{CH_3-CH_2-OH}$, c'est l'éthanol."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La formule brute générale d'un alcool",
          "stepTheme": "La formule brute générale d'un alcool",
          "stepBadge": "La formule brute générale d'un alcool",
          "paragraphText": "• Formule brute générale d'un alcool : $\\mathrm{C_nH_{2n+2}O}$, où n est le nombre d'atomes de carbone.\nC'est le point de départ pour identifier un alcool à partir de sa masse molaire.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p04_q1",
            "type": "mcq",
            "prompt": "La formule brute générale d'un alcool comportant n atomes de carbone est :",
            "options": [
              "$\\mathrm{C_nH_{2n}O}$",
              "$\\mathrm{C_nH_{2n+2}O}$",
              "$\\mathrm{C_nH_{2n}O_2}$",
              "$\\mathrm{C_nH_{2n+2}}$"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Un alcool ne contient qu'un seul atome d'oxygène, celui du groupe hydroxyle : sa formule brute générale est $\\mathrm{C_nH_{2n+2}O}$."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "methode",
          "stepTitle": "Passer de la masse molaire à n",
          "stepTheme": "Passer de la masse molaire à n",
          "stepBadge": "Passer de la masse molaire à n",
          "paragraphText": "Méthode : on calcule la masse molaire en fonction de n, soit $M = 12n + (2n+2) + 16$, donc $M = 14n + 18$.\nOn résout ensuite l'équation pour trouver n, qui doit être un nombre entier.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p04_q2",
            "type": "mcq",
            "prompt": "La masse molaire d'un alcool de formule $\\mathrm{C_nH_{2n+2}O}$ s'écrit, en grammes par mole :",
            "options": [
              "$M = 14n + 32$",
              "$M = 12n + 18$",
              "$M = 14n + 18$",
              "$M = 16n + 14$"
            ],
            "correctAnswerIndex": 2,
            "explanation": "On compte $12n$ pour le carbone, $2n+2$ pour l'hydrogène et $16$ pour l'oxygène : le total est $14n + 18$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "L'alcool de masse molaire 46 est l'éthanol",
          "stepTheme": "L'alcool de masse molaire 46 est l'éthanol",
          "stepBadge": "L'alcool de masse molaire 46 est l'éthanol",
          "paragraphText": "Pour $M = 46$ g par mole, on obtient $n = 2$.\nLa formule brute est $\\mathrm{C_2H_6O}$, la formule semi-développée $\\mathrm{CH_3-CH_2-OH}$ : c'est l'éthanol.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p04_q3",
            "type": "mcq",
            "prompt": "Un alcool a une masse molaire de $46$ g par mole. Son nombre d'atomes de carbone est :",
            "options": [
              "$n = 1$",
              "$n = 2$",
              "$n = 3$",
              "$n = 4$"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Avec $M = 14n + 18$, on obtient $n = \\frac{46 - 18}{14} = 2$ : il s'agit de l'éthanol, $\\mathrm{C_2H_6O}$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Le cas des acides carboxyliques",
          "stepTheme": "Le cas des acides carboxyliques",
          "stepBadge": "Le cas des acides carboxyliques",
          "paragraphText": "Un acide carboxylique a pour formule brute générale $\\mathrm{C_nH_{2n}O_2}$, donc une masse molaire $M = 14n + 32$.\nExemple : un acide C a une masse molaire de $60$ g par mole, ce qui donne $n = 2$.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p04_q4",
            "type": "mcq",
            "prompt": "Un acide carboxylique de formule générale $\\mathrm{C_nH_{2n}O_2}$ ($M = 14n + 32$) a une masse molaire de $60$ g par mole. Sa formule brute est :",
            "options": [
              "$\\mathrm{C_2H_4O_2}$",
              "$\\mathrm{C_3H_6O_2}$",
              "$\\mathrm{C_2H_6O}$",
              "$\\mathrm{CH_2O_2}$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Avec $M = 14n + 32 = 60$, on trouve $n = 2$, donc $\\mathrm{C_2H_4O_2}$ : c'est l'acide éthanoïque, $\\mathrm{CH_3-COOH}$."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Ne pas confondre alcool et aldéhyde",
          "stepTheme": "Ne pas confondre alcool et aldéhyde",
          "stepBadge": "Ne pas confondre alcool et aldéhyde",
          "paragraphText": "Piège : un aldéhyde a pour formule brute générale $\\mathrm{C_nH_{2n}O}$, avec deux hydrogènes de moins qu'un alcool.\nExemple : un corps A de formule $\\mathrm{C_nH_{2n}O}$ qui s'oxyde en acide éthanoïque est donc un aldéhyde : l'éthanal.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p04_q5",
            "type": "mcq",
            "prompt": "Un corps A de formule brute générale $\\mathrm{C_nH_{2n}O}$ s'oxyde en acide éthanoïque $\\mathrm{CH_3-COOH}$. Ce corps A est :",
            "options": [
              "Un alcool",
              "Une cétone",
              "Un ester",
              "Un aldéhyde, l'éthanal"
            ],
            "correctAnswerIndex": 3,
            "explanation": "La formule $\\mathrm{C_nH_{2n}O}$ est celle des aldéhydes ; comme A donne un acide à 2 carbones, $n = 2$ et A est l'éthanal, $\\mathrm{CH_3-CHO}$."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "De la formule brute au nom",
          "stepTheme": "De la formule brute au nom",
          "stepBadge": "De la formule brute au nom",
          "paragraphText": "Méthode complète : déterminer n, écrire la formule brute, puis la formule semi-développée, et enfin le nom.\nPour un alcool saturé à 2 carbones, la seule formule semi-développée possible est $\\mathrm{CH_3-CH_2-OH}$, l'éthanol.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p04_q6",
            "type": "mcq",
            "prompt": "La formule semi-développée correspondant à la formule brute $\\mathrm{C_2H_6O}$ d'un alcool est :",
            "options": [
              "$\\mathrm{CH_3-CHO}$",
              "$\\mathrm{CH_3-CH_2-OH}$",
              "$\\mathrm{CH_3-COOH}$",
              "$\\mathrm{CH_2=CH_2}$"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le groupe hydroxyle –OH doit apparaître : $\\mathrm{CH_3-CH_2-OH}$ est l'éthanol. Les autres propositions sont un aldéhyde, un acide et un alcène."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier masse molaire et formule",
          "stepTheme": "Retenir : relier masse molaire et formule",
          "stepBadge": "Retenir : relier masse molaire et formule",
          "paragraphText": "La masse molaire donne n, puis la formule.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p04_relier",
            "type": "match",
            "prompt": "Identifier un composé à partir de sa masse molaire : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Masse molaire d'un alcool",
                "right": "$M = 14n + 18$"
              },
              {
                "left": "Masse molaire d'un acide carboxylique",
                "right": "$M = 14n + 32$"
              },
              {
                "left": "Alcool de masse molaire 46 g/mol",
                "right": "L'éthanol"
              },
              {
                "left": "Formule brute d'un aldéhyde",
                "right": "$\\mathrm{C_nH_{2n}O}$"
              }
            ],
            "explanation": "Un alcool $\\mathrm{C_nH_{2n+2}O}$ a pour masse molaire $12n + (2n + 2) + 16 = 14n + 18$. Pour M = 46 : n = 2, $\\mathrm{C_2H_6O}$, l'éthanol. Un acide $\\mathrm{C_nH_{2n}O_2}$ : $M = 14n + 32$. Attention : un aldéhyde $\\mathrm{C_nH_{2n}O}$ a deux hydrogènes de moins qu'un alcool."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_chimie_l06_ethanol_p04_q1",
          "type": "mcq",
          "prompt": "La formule brute générale d'un alcool comportant n atomes de carbone est :",
          "options": [
            "$\\mathrm{C_nH_{2n}O}$",
            "$\\mathrm{C_nH_{2n+2}O}$",
            "$\\mathrm{C_nH_{2n}O_2}$",
            "$\\mathrm{C_nH_{2n+2}}$"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Un alcool ne contient qu'un seul atome d'oxygène, celui du groupe hydroxyle : sa formule brute générale est $\\mathrm{C_nH_{2n+2}O}$."
        },
        {
          "id": "premiere_c_chimie_l06_ethanol_p04_q2",
          "type": "mcq",
          "prompt": "La masse molaire d'un alcool de formule $\\mathrm{C_nH_{2n+2}O}$ s'écrit, en grammes par mole :",
          "options": [
            "$M = 14n + 32$",
            "$M = 12n + 18$",
            "$M = 14n + 18$",
            "$M = 16n + 14$"
          ],
          "correctAnswerIndex": 2,
          "explanation": "On compte $12n$ pour le carbone, $2n+2$ pour l'hydrogène et $16$ pour l'oxygène : le total est $14n + 18$."
        },
        {
          "id": "premiere_c_chimie_l06_ethanol_p04_q3",
          "type": "mcq",
          "prompt": "Un alcool a une masse molaire de $46$ g par mole. Son nombre d'atomes de carbone est :",
          "options": [
            "$n = 1$",
            "$n = 2$",
            "$n = 3$",
            "$n = 4$"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Avec $M = 14n + 18$, on obtient $n = \\frac{46 - 18}{14} = 2$ : il s'agit de l'éthanol, $\\mathrm{C_2H_6O}$."
        },
        {
          "id": "premiere_c_chimie_l06_ethanol_p04_q4",
          "type": "mcq",
          "prompt": "Un acide carboxylique de formule générale $\\mathrm{C_nH_{2n}O_2}$ ($M = 14n + 32$) a une masse molaire de $60$ g par mole. Sa formule brute est :",
          "options": [
            "$\\mathrm{C_2H_4O_2}$",
            "$\\mathrm{C_3H_6O_2}$",
            "$\\mathrm{C_2H_6O}$",
            "$\\mathrm{CH_2O_2}$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Avec $M = 14n + 32 = 60$, on trouve $n = 2$, donc $\\mathrm{C_2H_4O_2}$ : c'est l'acide éthanoïque, $\\mathrm{CH_3-COOH}$."
        },
        {
          "id": "premiere_c_chimie_l06_ethanol_p04_q5",
          "type": "mcq",
          "prompt": "Un corps A de formule brute générale $\\mathrm{C_nH_{2n}O}$ s'oxyde en acide éthanoïque $\\mathrm{CH_3-COOH}$. Ce corps A est :",
          "options": [
            "Un alcool",
            "Une cétone",
            "Un ester",
            "Un aldéhyde, l'éthanal"
          ],
          "correctAnswerIndex": 3,
          "explanation": "La formule $\\mathrm{C_nH_{2n}O}$ est celle des aldéhydes ; comme A donne un acide à 2 carbones, $n = 2$ et A est l'éthanal, $\\mathrm{CH_3-CHO}$."
        },
        {
          "id": "premiere_c_chimie_l06_ethanol_p04_q6",
          "type": "mcq",
          "prompt": "La formule semi-développée correspondant à la formule brute $\\mathrm{C_2H_6O}$ d'un alcool est :",
          "options": [
            "$\\mathrm{CH_3-CHO}$",
            "$\\mathrm{CH_3-CH_2-OH}$",
            "$\\mathrm{CH_3-COOH}$",
            "$\\mathrm{CH_2=CH_2}$"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le groupe hydroxyle –OH doit apparaître : $\\mathrm{CH_3-CH_2-OH}$ est l'éthanol. Les autres propositions sont un aldéhyde, un acide et un alcène."
        },
        {
          "id": "premiere_c_chimie_l06_ethanol_p04_relier",
          "type": "match",
          "prompt": "Identifier un composé à partir de sa masse molaire : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Masse molaire d'un alcool",
              "right": "$M = 14n + 18$"
            },
            {
              "left": "Masse molaire d'un acide carboxylique",
              "right": "$M = 14n + 32$"
            },
            {
              "left": "Alcool de masse molaire 46 g/mol",
              "right": "L'éthanol"
            },
            {
              "left": "Formule brute d'un aldéhyde",
              "right": "$\\mathrm{C_nH_{2n}O}$"
            }
          ],
          "explanation": "Un alcool $\\mathrm{C_nH_{2n+2}O}$ a pour masse molaire $12n + (2n + 2) + 16 = 14n + 18$. Pour M = 46 : n = 2, $\\mathrm{C_2H_6O}$, l'éthanol. Un acide $\\mathrm{C_nH_{2n}O_2}$ : $M = 14n + 32$. Attention : un aldéhyde $\\mathrm{C_nH_{2n}O}$ a deux hydrogènes de moins qu'un alcool."
        }
      ]
    },
    {
      "id": "premiere_c_chimie_l06_ethanol_p05",
      "order": 5,
      "title": "Dangers liés à la consommation d'alcool",
      "summary": "Connaître les risques de l'éthanol pour la santé et le rôle de l'alcootest.",
      "conceptExplanation": "L'éthanol contenu dans la plupart des boissons alcoolisées est dangereux à forte dose.\nUne consommation excessive peut entraîner des troubles de la mémoire et certaines maladies, telles que le diabète et la cirrhose du foie.\nÀ savoir aussi : l'éthanol est éliminé essentiellement par le foie (95 pour cent), un verre standard contient environ 10 grammes d'alcool pur, et les agents de surveillance de la circulation routière utilisent des tests appelés alcootests pour déceler l'excès d'éthanol chez certains conducteurs.",
      "keyRule": "L'éthanol est dangereux à forte dose : troubles de la mémoire, diabète et cirrhose du foie ; l'alcootest sert à déceler son excès chez les conducteurs.",
      "formulas": [],
      "workedExample": {
        "title": "L'effet d'un repas sur l'absorption",
        "statement": "Chez un sujet à jeun, la concentration d'éthanol dans le sang atteint son maximum environ 45 minutes après l'absorption d'alcool ; chez un sujet qui mange en même temps, ce maximum n'est atteint qu'au bout d'environ 90 minutes. Compare ces deux durées et conclus sur l'effet du repas.",
        "methodSteps": [
          "Après consommation, 70 à 80 pour cent de l'éthanol est absorbé au niveau du duodénum et du jéjunum.",
          "La nourriture ralentit la vidange gastrique et prolonge la présence de l'éthanol dans l'estomac.",
          "Le temps d'atteinte de la concentration maximale est alors doublé : 90 minutes en moyenne pendant un repas, contre 45 minutes à jeun."
        ],
        "conclusion": "Manger ralentit l'absorption de l'éthanol : le pic est atteint en 90 minutes au lieu de 45 minutes à jeun."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Un produit dangereux à forte dose",
          "stepTheme": "Un produit dangereux à forte dose",
          "stepBadge": "Un produit dangereux à forte dose",
          "paragraphText": "• Éthanol : alcool contenu dans la plupart des boissons alcoolisées, dangereux à forte dose.\nC'est un produit psychoactif, dont les effets dépendent surtout de l'alcoolémie.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p05_q1",
            "type": "mcq",
            "prompt": "L'éthanol des boissons alcoolisées est dangereux :",
            "options": [
              "Uniquement sous forme pure",
              "À forte dose",
              "Uniquement chez les conducteurs",
              "Seulement dans le koutoukou"
            ],
            "correctAnswerIndex": 1,
            "explanation": "C'est la quantité qui compte : l'éthanol des boissons alcoolisées devient dangereux à forte dose, pour tout le monde."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Les maladies liées à l'excès d'alcool",
          "stepTheme": "Les maladies liées à l'excès d'alcool",
          "stepBadge": "Les maladies liées à l'excès d'alcool",
          "paragraphText": "La consommation excessive d'alcool peut entraîner des troubles de la mémoire.\nElle peut aussi provoquer certaines maladies : le diabète et la cirrhose du foie.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p05_q2",
            "type": "mcq",
            "prompt": "Parmi les conséquences possibles d'une consommation excessive d'alcool, on trouve :",
            "options": [
              "La myopie et l'asthme",
              "Les troubles de la mémoire, le diabète et la cirrhose du foie",
              "Uniquement les accidents de la route",
              "L'amélioration des réflexes"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L'excès d'alcool abîme le cerveau (troubles de la mémoire) et le foie (cirrhose), et peut favoriser le diabète."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "L'alcootest",
          "stepTheme": "L'alcootest",
          "stepBadge": "L'alcootest",
          "paragraphText": "• Alcootest : test réalisé par les agents de surveillance de la circulation routière pour déceler l'excès d'éthanol dans l'organisme de certains conducteurs de véhicules.\nIl vise à limiter les accidents liés à l'alcool au volant.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p05_q3",
            "type": "mcq",
            "prompt": "L'alcootest permet aux agents de la circulation de :",
            "options": [
              "Mesurer la vitesse des véhicules",
              "Fabriquer de l'éthanol",
              "Déceler l'excès d'éthanol dans l'organisme des conducteurs",
              "Vérifier la qualité des boissons vendues"
            ],
            "correctAnswerIndex": 2,
            "explanation": "L'alcootest mesure l'alcool dans l'air expiré : il permet aux agents de déceler l'excès d'éthanol dans l'organisme d'un conducteur."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "L'élimination par le foie",
          "stepTheme": "L'élimination par le foie",
          "stepBadge": "L'élimination par le foie",
          "paragraphText": "L'alcool est éliminé essentiellement par le foie, à 95 pour cent.\nLes 5 pour cent restants sont éliminés par les reins, la peau, les poumons et la salive.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p05_q4",
            "type": "mcq",
            "prompt": "L'éthanol consommé est éliminé essentiellement :",
            "options": [
              "Par les poumons, à 95 pour cent",
              "Par les reins, à 95 pour cent",
              "Par la peau, à 95 pour cent",
              "Par le foie, à 95 pour cent"
            ],
            "correctAnswerIndex": 3,
            "explanation": "L'élimination est essentiellement hépatique : 95 pour cent par le foie, 5 pour cent par les reins, la peau, les poumons et la salive."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Le verre standard",
          "stepTheme": "Le verre standard",
          "stepBadge": "Le verre standard",
          "paragraphText": "Piège : croire qu'un verre de vin contient moins d'alcool pur qu'un verre d'alcool fort.\nUn verre standard contient approximativement 10 grammes d'alcool pur, quel que soit le type de boisson alcoolisée.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p05_q5",
            "type": "mcq",
            "prompt": "Un verre standard contient approximativement, quel que soit le type de boisson :",
            "options": [
              "10 grammes d'alcool pur",
              "1 gramme d'alcool pur",
              "50 grammes d'alcool pur",
              "100 grammes d'alcool pur"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Environ 10 grammes d'alcool pur par verre standard, pour le vin, la bière, les apéritifs ou les alcools forts."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "L'absorption après consommation",
          "stepTheme": "L'absorption après consommation",
          "stepBadge": "L'absorption après consommation",
          "paragraphText": "Après consommation, 70 à 80 pour cent de l'éthanol est absorbé au niveau du duodénum et du jéjunum.\nL'éthanol se distribue ensuite en quelques minutes vers les organes très vascularisés : le cerveau, les poumons et le foie.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p05_q6",
            "type": "mcq",
            "prompt": "L'éthanol franchit facilement la barrière placentaire. Chez une femme enceinte, cela signifie que :",
            "options": [
              "L'éthanol ne peut pas atteindre le fœtus",
              "Les concentrations chez le fœtus sont proches de celles de la mère",
              "Le fœtus élimine l'éthanol plus vite que la mère",
              "L'éthanol reste uniquement dans l'estomac"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Les concentrations d'éthanol dans le liquide amniotique et chez le fœtus sont proches des concentrations plasmatiques de la mère."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les dangers de l'alcool",
          "stepTheme": "Retenir : relier les dangers de l'alcool",
          "stepBadge": "Retenir : relier les dangers de l'alcool",
          "paragraphText": "À forte dose, l'éthanol est dangereux.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_c_chimie_l06_ethanol_p05_relier",
            "type": "match",
            "prompt": "Dangers liés à la consommation d'alcool : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Alcootest",
                "right": "Déceler l'excès d'éthanol chez un conducteur"
              },
              {
                "left": "Organe qui élimine 95 % de l'alcool",
                "right": "Le foie"
              },
              {
                "left": "Maladie du foie liée à l'alcool",
                "right": "La cirrhose"
              },
              {
                "left": "Lieu d'absorption de l'éthanol",
                "right": "Duodénum et jéjunum"
              }
            ],
            "explanation": "L'éthanol est un produit psychoactif, dangereux à forte dose : troubles de la mémoire, diabète, cirrhose du foie. Il est absorbé à 70-80 % au niveau du duodénum et du jéjunum, puis éliminé à 95 % par le foie. L'alcootest décèle l'excès d'alcool chez les conducteurs."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_chimie_l06_ethanol_p05_q1",
          "type": "mcq",
          "prompt": "L'éthanol des boissons alcoolisées est dangereux :",
          "options": [
            "Uniquement sous forme pure",
            "À forte dose",
            "Uniquement chez les conducteurs",
            "Seulement dans le koutoukou"
          ],
          "correctAnswerIndex": 1,
          "explanation": "C'est la quantité qui compte : l'éthanol des boissons alcoolisées devient dangereux à forte dose, pour tout le monde."
        },
        {
          "id": "premiere_c_chimie_l06_ethanol_p05_q2",
          "type": "mcq",
          "prompt": "Parmi les conséquences possibles d'une consommation excessive d'alcool, on trouve :",
          "options": [
            "La myopie et l'asthme",
            "Les troubles de la mémoire, le diabète et la cirrhose du foie",
            "Uniquement les accidents de la route",
            "L'amélioration des réflexes"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L'excès d'alcool abîme le cerveau (troubles de la mémoire) et le foie (cirrhose), et peut favoriser le diabète."
        },
        {
          "id": "premiere_c_chimie_l06_ethanol_p05_q3",
          "type": "mcq",
          "prompt": "L'alcootest permet aux agents de la circulation de :",
          "options": [
            "Mesurer la vitesse des véhicules",
            "Fabriquer de l'éthanol",
            "Déceler l'excès d'éthanol dans l'organisme des conducteurs",
            "Vérifier la qualité des boissons vendues"
          ],
          "correctAnswerIndex": 2,
          "explanation": "L'alcootest mesure l'alcool dans l'air expiré : il permet aux agents de déceler l'excès d'éthanol dans l'organisme d'un conducteur."
        },
        {
          "id": "premiere_c_chimie_l06_ethanol_p05_q4",
          "type": "mcq",
          "prompt": "L'éthanol consommé est éliminé essentiellement :",
          "options": [
            "Par les poumons, à 95 pour cent",
            "Par les reins, à 95 pour cent",
            "Par la peau, à 95 pour cent",
            "Par le foie, à 95 pour cent"
          ],
          "correctAnswerIndex": 3,
          "explanation": "L'élimination est essentiellement hépatique : 95 pour cent par le foie, 5 pour cent par les reins, la peau, les poumons et la salive."
        },
        {
          "id": "premiere_c_chimie_l06_ethanol_p05_q5",
          "type": "mcq",
          "prompt": "Un verre standard contient approximativement, quel que soit le type de boisson :",
          "options": [
            "10 grammes d'alcool pur",
            "1 gramme d'alcool pur",
            "50 grammes d'alcool pur",
            "100 grammes d'alcool pur"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Environ 10 grammes d'alcool pur par verre standard, pour le vin, la bière, les apéritifs ou les alcools forts."
        },
        {
          "id": "premiere_c_chimie_l06_ethanol_p05_q6",
          "type": "mcq",
          "prompt": "L'éthanol franchit facilement la barrière placentaire. Chez une femme enceinte, cela signifie que :",
          "options": [
            "L'éthanol ne peut pas atteindre le fœtus",
            "Les concentrations chez le fœtus sont proches de celles de la mère",
            "Le fœtus élimine l'éthanol plus vite que la mère",
            "L'éthanol reste uniquement dans l'estomac"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Les concentrations d'éthanol dans le liquide amniotique et chez le fœtus sont proches des concentrations plasmatiques de la mère."
        },
        {
          "id": "premiere_c_chimie_l06_ethanol_p05_relier",
          "type": "match",
          "prompt": "Dangers liés à la consommation d'alcool : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Alcootest",
              "right": "Déceler l'excès d'éthanol chez un conducteur"
            },
            {
              "left": "Organe qui élimine 95 % de l'alcool",
              "right": "Le foie"
            },
            {
              "left": "Maladie du foie liée à l'alcool",
              "right": "La cirrhose"
            },
            {
              "left": "Lieu d'absorption de l'éthanol",
              "right": "Duodénum et jéjunum"
            }
          ],
          "explanation": "L'éthanol est un produit psychoactif, dangereux à forte dose : troubles de la mémoire, diabète, cirrhose du foie. Il est absorbé à 70-80 % au niveau du duodénum et du jéjunum, puis éliminé à 95 % par le foie. L'alcootest décèle l'excès d'alcool chez les conducteurs."
        }
      ]
    }
  ]
};
