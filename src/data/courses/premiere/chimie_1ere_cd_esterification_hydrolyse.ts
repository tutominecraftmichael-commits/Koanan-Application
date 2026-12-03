import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Estérification et hydrolyse d'un ester » (format v2 : mini-leçons de 5 à 8 étapes).
// Source : ecole-ci.org — « Estérification et hydrolyse d'un ester » (document PDF officiel, Physique-Chimie 1ère CD, lot P08)
export const CHIMIE_1ERE_CD_L07_ESTERIFICATION_HYDROLYSE: CurriculumChapter = {
  "id": "premiere_c_chimie_l07_esterification_hydrolyse",
  "subjectId": "physique_chimie",
  "gradeLevel": "premiere_c",
  "alsoForGrades": [
    "premiere_d"
  ],
  "order": 7,
  "title": "Leçon 7 : Estérification et hydrolyse d'un ester",
  "summary": "On définit les réactions d'estérification et d'hydrolyse d'un ester, réactions lentes, limitées et athermiques, puis on explique la notion d'équilibre chimique et on apprend à calculer et à améliorer le rendement de ces réactions.",
  "contentVersion": 2,
  "source": "ecole-ci.org — « Estérification et hydrolyse d'un ester » (document PDF officiel, Physique-Chimie 1ère CD, lot P08)",
  "points": [
    {
      "id": "premiere_c_chimie_l07_esterification_hydrolyse_p01",
      "order": 1,
      "title": "La réaction d'estérification",
      "summary": "Définir l'estérification et écrire son équation-bilan, dans le cas général et pour l'éthanoate d'éthyle.",
      "conceptExplanation": "La réaction d'estérification est la réaction entre un acide carboxylique et un alcool ; elle conduit à la formation d'un ester et d'eau.\nDans le cas général : $\\mathrm{R-COOH + R'-OH \\rightleftharpoons R-COO-R' + H_2O}$.\nExemple : l'acide éthanoïque réagit avec l'éthanol pour donner l'éthanoate d'éthyle et de l'eau. Les esters, d'origine animale ou végétale, sont utilisés dans certains parfums et produits cosmétiques.",
      "keyRule": "Estérification : acide carboxylique plus alcool donne ester plus eau.",
      "formulas": [
        {
          "name": "Équation générale de l'estérification",
          "formula": "\\mathrm{R-COOH + R'-OH \\rightleftharpoons R-COO-R' + H_2O}",
          "note": "R et R' sont des groupements alkyles."
        },
        {
          "name": "Formation de l'éthanoate d'éthyle",
          "formula": "\\mathrm{CH_3COOH + C_2H_5OH \\rightleftharpoons CH_3COOC_2H_5 + H_2O}",
          "note": "Acide éthanoïque plus éthanol."
        }
      ],
      "workedExample": {
        "title": "Préparer l'éthanoate d'éthyle",
        "statement": "On souhaite préparer un ester, l'éthanoate d'éthyle. Nomme les réactifs nécessaires et écris l'équation-bilan de la réaction.",
        "methodSteps": [
          "Le nom de l'ester indique l'acide de départ : éthanoate renvoie à l'acide éthanoïque.",
          "La partie « d'éthyle » renvoie à l'alcool de départ : l'éthanol.",
          "On écrit alors : $\\mathrm{CH_3COOH + C_2H_5OH \\rightleftharpoons CH_3COOC_2H_5 + H_2O}$."
        ],
        "conclusion": "« Éthanoate » vient de l'acide éthanoïque et « d'éthyle » de l'éthanol : les réactifs sont l'acide éthanoïque et l'éthanol, et CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Définition de l'estérification",
          "stepTheme": "Définition de l'estérification",
          "stepBadge": "Définition de l'estérification",
          "paragraphText": "• Estérification : réaction entre un acide carboxylique et un alcool.\nElle conduit à la formation d'un ester et de l'eau.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p01_q1",
            "type": "mcq",
            "prompt": "La réaction d'estérification met en jeu :",
            "options": [
              "Un ester et de l'eau",
              "Un acide carboxylique et un alcool",
              "Deux alcools",
              "Un acide carboxylique et une cétone"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Par définition, l'estérification est la réaction entre un acide carboxylique et un alcool ; elle forme un ester et de l'eau. L'ester et l'eau sont les réactifs de l'hydrolyse."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Les produits de l'estérification",
          "stepTheme": "Les produits de l'estérification",
          "stepBadge": "Les produits de l'estérification",
          "paragraphText": "Les produits de l'estérification sont toujours un ester et de l'eau.\nLe groupement caractéristique de l'ester, s'écrit sous la forme $\\mathrm{R-COO-R'}$.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p01_q2",
            "type": "mcq",
            "prompt": "Les produits de la réaction d'estérification sont :",
            "options": [
              "Un ester et de l'eau",
              "Un acide et un alcool",
              "Du dioxyde de carbone et de l'eau",
              "Un aldéhyde et de l'eau"
            ],
            "correctAnswerIndex": 0,
            "explanation": "L'estérification d'un acide carboxylique par un alcool donne un ester et de l'eau. L'acide et l'alcool sont les produits de l'hydrolyse, la réaction inverse."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "methode",
          "stepTitle": "Écrire l'équation dans le cas général",
          "stepTheme": "Écrire l'équation dans le cas général",
          "stepBadge": "Écrire l'équation dans le cas général",
          "paragraphText": "Méthode : écrire l'acide sous la forme $\\mathrm{R-COOH}$ et l'alcool sous la forme $\\mathrm{R'-OH}$.\nL'ester formé s'écrit $\\mathrm{R-COO-R'}$ : le groupement R' de l'alcool se retrouve de l'autre côté de l'oxygène de la fonction ester.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p01_q3",
            "type": "mcq",
            "prompt": "Dans l'équation générale, l'ester formé à partir de $\\mathrm{R-COOH}$ et $\\mathrm{R'-OH}$ s'écrit :",
            "options": [
              "$\\mathrm{R-OH}$",
              "$\\mathrm{R'-COOH}$",
              "$\\mathrm{R-COO-R'}$",
              "$\\mathrm{R-CO-R'}$"
            ],
            "correctAnswerIndex": 2,
            "explanation": "L'ester conserve le groupement R de l'acide et le groupement R' de l'alcool, reliés par la fonction ester : $\\mathrm{R-COO-R'}$."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "L'exemple de l'éthanoate d'éthyle",
          "stepTheme": "L'exemple de l'éthanoate d'éthyle",
          "stepBadge": "L'exemple de l'éthanoate d'éthyle",
          "paragraphText": "Exemple : l'acide éthanoïque réagit avec l'éthanol.\nOn obtient l'éthanoate d'éthyle $\\mathrm{CH_3COOC_2H_5}$ et de l'eau.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p01_q4",
            "type": "mcq",
            "prompt": "La réaction entre l'acide éthanoïque et l'éthanol donne :",
            "options": [
              "Le méthanoate d'éthyle",
              "L'éthanoate de méthyle",
              "L'acide éthanoïque hydraté",
              "L'éthanoate d'éthyle"
            ],
            "correctAnswerIndex": 3,
            "explanation": "L'acide éthanoïque donne la partie « éthanoate » et l'éthanol la partie « éthyle » : on obtient l'éthanoate d'éthyle et de l'eau."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Ne pas confondre avec l'hydrolyse",
          "stepTheme": "Ne pas confondre avec l'hydrolyse",
          "stepBadge": "Ne pas confondre avec l'hydrolyse",
          "paragraphText": "Piège : un mélange d'ester et d'eau n'est pas une estérification.\nL'ester et l'eau sont les réactifs de l'hydrolyse, réaction inverse de l'estérification.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p01_q5",
            "type": "mcq",
            "prompt": "La réaction entre un ester et l'eau est :",
            "options": [
              "Une estérification",
              "Une combustion",
              "Une hydrolyse",
              "Une fermentation"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La réaction de l'eau sur un ester est l'hydrolyse d'un ester ; elle donne un alcool et un acide carboxylique."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "definition",
          "stepTitle": "Les esters dans les parfums",
          "stepTheme": "Les esters dans les parfums",
          "stepBadge": "Les esters dans les parfums",
          "paragraphText": "• Ester : composé souvent odorant, présent dans les produits cosmétiques et les parfums.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p01_q6",
            "type": "mcq",
            "prompt": "Les esters sont très utilisés en parfumerie parce qu'ils :",
            "options": [
              "Ont souvent une odeur agréable",
              "Sont tous incolores et inodores",
              "Réagissent vivement avec l'air",
              "Sont des acides forts"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Les esters carboxyliques ont souvent une odeur agréable : ils servent aux arômes synthétiques et à la parfumerie."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier l'estérification",
          "stepTheme": "Retenir : relier l'estérification",
          "stepBadge": "Retenir : relier l'estérification",
          "paragraphText": "Acide + alcool donne ester + eau.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p01_relier",
            "type": "match",
            "prompt": "La réaction d'estérification : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Réactifs de l'estérification",
                "right": "Acide carboxylique et alcool"
              },
              {
                "left": "Produits de l'estérification",
                "right": "Ester et eau"
              },
              {
                "left": "Acide éthanoïque + éthanol",
                "right": "Éthanoate d'éthyle"
              },
              {
                "left": "Ester + eau",
                "right": "Réactifs de l'hydrolyse"
              }
            ],
            "explanation": "L'estérification fait réagir un acide carboxylique et un alcool : $\\mathrm{R-COOH + R'-OH \\rightleftharpoons R-COO-R' + H_2O}$. Acide éthanoïque + éthanol donnent l'éthanoate d'éthyle et de l'eau. Un mélange ester + eau correspond à la réaction inverse, l'hydrolyse. Les esters sont souvent odorants."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p01_q1",
          "type": "mcq",
          "prompt": "La réaction d'estérification met en jeu :",
          "options": [
            "Un ester et de l'eau",
            "Un acide carboxylique et un alcool",
            "Deux alcools",
            "Un acide carboxylique et une cétone"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Par définition, l'estérification est la réaction entre un acide carboxylique et un alcool ; elle forme un ester et de l'eau. L'ester et l'eau sont les réactifs de l'hydrolyse."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p01_q2",
          "type": "mcq",
          "prompt": "Les produits de la réaction d'estérification sont :",
          "options": [
            "Un ester et de l'eau",
            "Un acide et un alcool",
            "Du dioxyde de carbone et de l'eau",
            "Un aldéhyde et de l'eau"
          ],
          "correctAnswerIndex": 0,
          "explanation": "L'estérification d'un acide carboxylique par un alcool donne un ester et de l'eau. L'acide et l'alcool sont les produits de l'hydrolyse, la réaction inverse."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p01_q3",
          "type": "mcq",
          "prompt": "Dans l'équation générale, l'ester formé à partir de $\\mathrm{R-COOH}$ et $\\mathrm{R'-OH}$ s'écrit :",
          "options": [
            "$\\mathrm{R-OH}$",
            "$\\mathrm{R'-COOH}$",
            "$\\mathrm{R-COO-R'}$",
            "$\\mathrm{R-CO-R'}$"
          ],
          "correctAnswerIndex": 2,
          "explanation": "L'ester conserve le groupement R de l'acide et le groupement R' de l'alcool, reliés par la fonction ester : $\\mathrm{R-COO-R'}$."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p01_q4",
          "type": "mcq",
          "prompt": "La réaction entre l'acide éthanoïque et l'éthanol donne :",
          "options": [
            "Le méthanoate d'éthyle",
            "L'éthanoate de méthyle",
            "L'acide éthanoïque hydraté",
            "L'éthanoate d'éthyle"
          ],
          "correctAnswerIndex": 3,
          "explanation": "L'acide éthanoïque donne la partie « éthanoate » et l'éthanol la partie « éthyle » : on obtient l'éthanoate d'éthyle et de l'eau."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p01_q5",
          "type": "mcq",
          "prompt": "La réaction entre un ester et l'eau est :",
          "options": [
            "Une estérification",
            "Une combustion",
            "Une hydrolyse",
            "Une fermentation"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La réaction de l'eau sur un ester est l'hydrolyse d'un ester ; elle donne un alcool et un acide carboxylique."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p01_q6",
          "type": "mcq",
          "prompt": "Les esters sont très utilisés en parfumerie parce qu'ils :",
          "options": [
            "Ont souvent une odeur agréable",
            "Sont tous incolores et inodores",
            "Réagissent vivement avec l'air",
            "Sont des acides forts"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Les esters carboxyliques ont souvent une odeur agréable : ils servent aux arômes synthétiques et à la parfumerie."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p01_relier",
          "type": "match",
          "prompt": "La réaction d'estérification : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Réactifs de l'estérification",
              "right": "Acide carboxylique et alcool"
            },
            {
              "left": "Produits de l'estérification",
              "right": "Ester et eau"
            },
            {
              "left": "Acide éthanoïque + éthanol",
              "right": "Éthanoate d'éthyle"
            },
            {
              "left": "Ester + eau",
              "right": "Réactifs de l'hydrolyse"
            }
          ],
          "explanation": "L'estérification fait réagir un acide carboxylique et un alcool : $\\mathrm{R-COOH + R'-OH \\rightleftharpoons R-COO-R' + H_2O}$. Acide éthanoïque + éthanol donnent l'éthanoate d'éthyle et de l'eau. Un mélange ester + eau correspond à la réaction inverse, l'hydrolyse. Les esters sont souvent odorants."
        }
      ]
    },
    {
      "id": "premiere_c_chimie_l07_esterification_hydrolyse_p02",
      "order": 2,
      "title": "Caractéristiques de l'estérification",
      "summary": "Montrer, à partir du suivi de la quantité d'ester formé, que l'estérification est lente, limitée et athermique.",
      "conceptExplanation": "On mélange de façon équimolaire l'acide éthanoïque (1 mol) et l'éthanol (1 mol), en présence d'acide sulfurique concentré, et on chauffe à 100 degrés. Par dosage acido-basique, on suit la quantité d'ester formé au cours du temps.\nLa quantité d'ester augmente lentement, puis reste constante à $0{,}67$ mol à partir d'environ 30 heures, alors qu'il reste $0{,}33$ mol d'acide et d'alcool.\nConclusion : la réaction d'estérification est une réaction lente, limitée et athermique, car elle ne consomme ni ne produit de la chaleur.",
      "keyRule": "Estérification : lente, limitée (arrêt à 0,67 mol d'ester pour un mélange équimolaire d'1 mol) et athermique.",
      "formulas": [
        {
          "name": "Limite du mélange équimolaire",
          "formula": "n_{ester} = 0{,}67\\ \\mathrm{mol}",
          "note": "Pour 1 mol d'acide et 1 mol d'alcool au départ."
        }
      ],
      "workedExample": {
        "title": "Lire le tableau de suivi de l'estérification",
        "statement": "On chauffe un mélange de 1 mol d'acide éthanoïque et 1 mol d'éthanol ; la quantité d'ester formé augmente pendant environ 30 heures, puis reste égale à 0,67 mol. Donne les quantités d'acide restant, d'alcool restant, d'ester formé et d'eau formée au bout de 70 heures.",
        "methodSteps": [
          "À 10 heures, la ligne du tableau donne : acide restant $0{,}5$ mol, alcool restant $0{,}5$ mol, ester formé $0{,}5$ mol et eau formée $0{,}5$ mol.",
          "À 70 heures, on lit : acide restant $0{,}33$ mol, alcool restant $0{,}33$ mol, ester formé $0{,}67$ mol et eau formée $0{,}67$ mol.",
          "Entre 30 heures et 80 heures, ces quantités ne changent plus : la réaction s'est arrêtée avant d'être totale."
        ],
        "conclusion": "Au bout de 70 h : 0,67 mol d'ester et 0,67 mol d'eau formés, 0,33 mol d'acide et 0,33 mol d'alcool restants. La réaction est lente, car elle dure des dizaines d'heures, et limitée, car elle s'arrête à 0,67 mol d'ester."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Une réaction athermique",
          "stepTheme": "Une réaction athermique",
          "stepBadge": "Une réaction athermique",
          "paragraphText": "• Réaction athermique : réaction qui ne consomme ni ne produit de la chaleur.\nC'est le cas de l'estérification.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p02_q1",
            "type": "mcq",
            "prompt": "L'estérification est dite athermique parce qu'elle :",
            "options": [
              "Dégage beaucoup de chaleur",
              "Absorbe beaucoup de chaleur",
              "Ne consomme ni ne produit de la chaleur",
              "Se fait uniquement à froid"
            ],
            "correctAnswerIndex": 2,
            "explanation": "L'estérification ne consomme ni ne produit de chaleur : elle est dite athermique."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Une réaction lente",
          "stepTheme": "Une réaction lente",
          "stepBadge": "Une réaction lente",
          "paragraphText": "Le tableau montre que la quantité d'ester formé n'atteint sa valeur limite qu'après environ 30 heures de chauffage.\nLa réaction d'estérification est donc une réaction lente.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p02_q2",
            "type": "mcq",
            "prompt": "Un mélange d'acide et d'alcool, chauffé, n'atteint sa limite qu'après environ 30 heures et s'arrête à 0,67 mol d'ester pour 1 mol de chaque réactif. La réaction d'estérification est donc :",
            "options": [
              "Rapide et totale",
              "Lente et limitée",
              "Rapide et limitée",
              "Lente et totale"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Elle met des dizaines d'heures à atteindre sa limite (lente) et s'arrête avant d'avoir consommé tous les réactifs (limitée)."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Une réaction limitée",
          "stepTheme": "Une réaction limitée",
          "stepBadge": "Une réaction limitée",
          "paragraphText": "• Réaction limitée : réaction qui s'arrête avant la disparition totale des réactifs.\nIci, il reste $0{,}33$ mol d'acide et $0{,}33$ mol d'alcool alors que la quantité d'ester ne dépasse pas $0{,}67$ mol.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p02_q3",
            "type": "mcq",
            "prompt": "Pour un mélange équimolaire d'1 mol d'acide et d'1 mol d'alcool, la quantité maximale d'ester formé est :",
            "options": [
              "$1$ mol",
              "$0{,}50$ mol",
              "$0{,}67$ mol",
              "$0{,}33$ mol"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le tableau montre un palier à $0{,}67$ mol d'ester formé, avec $0{,}33$ mol d'acide et d'alcool restants : la réaction est limitée."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "methode",
          "stepTitle": "Suivre la réaction par dosage",
          "stepTheme": "Suivre la réaction par dosage",
          "stepBadge": "Suivre la réaction par dosage",
          "paragraphText": "Méthode : à différentes dates, on détermine les quantités de matière par dosage acido-basique (de l'acide restant).\nOn trace ensuite la courbe de la quantité d'ester formé en fonction du temps et on y lit le palier correspondant à l'état final.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p02_q4",
            "type": "mcq",
            "prompt": "Pour suivre une estérification au cours du temps, les quantités de matière sont déterminées par :",
            "options": [
              "Une pesée de l'ester",
              "Un dosage acido-basique",
              "Une mesure de température",
              "Un alcootest"
            ],
            "correctAnswerIndex": 1,
            "explanation": "On dose l'acide restant par une base (dosage acido-basique), et on en déduit la quantité d'ester formé à chaque date."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Le palier ne signifie pas une réaction totale",
          "stepTheme": "Le palier ne signifie pas une réaction totale",
          "stepBadge": "Le palier ne signifie pas une réaction totale",
          "paragraphText": "Piège : croire que, la courbe devenant horizontale, tous les réactifs ont disparu.\nAu palier, il reste encore $0{,}33$ mol d'acide et $0{,}33$ mol d'alcool : la réaction est limitée, pas totale.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p02_q5",
            "type": "mcq",
            "prompt": "Lorsque la quantité d'ester formé devient constante à $0{,}67$ mol, la quantité d'acide restant vaut :",
            "options": [
              "$0$ mol",
              "$1$ mol",
              "$0{,}67$ mol",
              "$0{,}33$ mol"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Le tableau donne, au palier, $0{,}33$ mol d'acide restant et $0{,}33$ mol d'alcool restant, pour $0{,}67$ mol d'ester formé."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Les conditions de l'expérience",
          "stepTheme": "Les conditions de l'expérience",
          "stepBadge": "Les conditions de l'expérience",
          "paragraphText": "L'expérience est réalisée avec un mélange équimolaire d'acide éthanoïque et d'éthanol, en présence d'acide sulfurique concentré.\nLe mélange est chauffé à 100 degrés, et pourtant la réaction reste lente et limitée.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p02_q6",
            "type": "mcq",
            "prompt": "Dans l'expérience de suivi, le mélange d'acide éthanoïque et d'éthanol est chauffé à :",
            "options": [
              "100 degrés",
              "25 degrés",
              "200 degrés",
              "0 degré"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Le mélange est chauffé à 100 degrés, en présence d'acide sulfurique concentré, et la réaction reste lente."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les caractéristiques",
          "stepTheme": "Retenir : relier les caractéristiques",
          "stepBadge": "Retenir : relier les caractéristiques",
          "paragraphText": "Lente, limitée, athermique.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p02_relier",
            "type": "match",
            "prompt": "Caractéristiques de l'estérification (mélange équimolaire de 1 mol d'acide éthanoïque et 1 mol d'éthanol) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Réaction athermique",
                "right": "Ni chaleur consommée ni produite"
              },
              {
                "left": "Réaction lente",
                "right": "Limite atteinte après environ 30 h"
              },
              {
                "left": "Ester formé à la limite",
                "right": "0,67 mol"
              },
              {
                "left": "Acide restant à la limite",
                "right": "0,33 mol"
              }
            ],
            "explanation": "L'estérification est athermique (ni chaleur consommée ni produite), lente (environ 30 heures pour atteindre la limite) et limitée : avec 1 mol d'acide et 1 mol d'alcool, elle s'arrête à 0,67 mol d'ester, et il reste 0,33 mol d'acide. Le palier ne signifie pas que tout a réagi."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p02_q1",
          "type": "mcq",
          "prompt": "L'estérification est dite athermique parce qu'elle :",
          "options": [
            "Dégage beaucoup de chaleur",
            "Absorbe beaucoup de chaleur",
            "Ne consomme ni ne produit de la chaleur",
            "Se fait uniquement à froid"
          ],
          "correctAnswerIndex": 2,
          "explanation": "L'estérification ne consomme ni ne produit de chaleur : elle est dite athermique."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p02_q2",
          "type": "mcq",
          "prompt": "Un mélange d'acide et d'alcool, chauffé, n'atteint sa limite qu'après environ 30 heures et s'arrête à 0,67 mol d'ester pour 1 mol de chaque réactif. La réaction d'estérification est donc :",
          "options": [
            "Rapide et totale",
            "Lente et limitée",
            "Rapide et limitée",
            "Lente et totale"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Elle met des dizaines d'heures à atteindre sa limite (lente) et s'arrête avant d'avoir consommé tous les réactifs (limitée)."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p02_q3",
          "type": "mcq",
          "prompt": "Pour un mélange équimolaire d'1 mol d'acide et d'1 mol d'alcool, la quantité maximale d'ester formé est :",
          "options": [
            "$1$ mol",
            "$0{,}50$ mol",
            "$0{,}67$ mol",
            "$0{,}33$ mol"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le tableau montre un palier à $0{,}67$ mol d'ester formé, avec $0{,}33$ mol d'acide et d'alcool restants : la réaction est limitée."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p02_q4",
          "type": "mcq",
          "prompt": "Pour suivre une estérification au cours du temps, les quantités de matière sont déterminées par :",
          "options": [
            "Une pesée de l'ester",
            "Un dosage acido-basique",
            "Une mesure de température",
            "Un alcootest"
          ],
          "correctAnswerIndex": 1,
          "explanation": "On dose l'acide restant par une base (dosage acido-basique), et on en déduit la quantité d'ester formé à chaque date."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p02_q5",
          "type": "mcq",
          "prompt": "Lorsque la quantité d'ester formé devient constante à $0{,}67$ mol, la quantité d'acide restant vaut :",
          "options": [
            "$0$ mol",
            "$1$ mol",
            "$0{,}67$ mol",
            "$0{,}33$ mol"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Le tableau donne, au palier, $0{,}33$ mol d'acide restant et $0{,}33$ mol d'alcool restant, pour $0{,}67$ mol d'ester formé."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p02_q6",
          "type": "mcq",
          "prompt": "Dans l'expérience de suivi, le mélange d'acide éthanoïque et d'éthanol est chauffé à :",
          "options": [
            "100 degrés",
            "25 degrés",
            "200 degrés",
            "0 degré"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Le mélange est chauffé à 100 degrés, en présence d'acide sulfurique concentré, et la réaction reste lente."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p02_relier",
          "type": "match",
          "prompt": "Caractéristiques de l'estérification (mélange équimolaire de 1 mol d'acide éthanoïque et 1 mol d'éthanol) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Réaction athermique",
              "right": "Ni chaleur consommée ni produite"
            },
            {
              "left": "Réaction lente",
              "right": "Limite atteinte après environ 30 h"
            },
            {
              "left": "Ester formé à la limite",
              "right": "0,67 mol"
            },
            {
              "left": "Acide restant à la limite",
              "right": "0,33 mol"
            }
          ],
          "explanation": "L'estérification est athermique (ni chaleur consommée ni produite), lente (environ 30 heures pour atteindre la limite) et limitée : avec 1 mol d'acide et 1 mol d'alcool, elle s'arrête à 0,67 mol d'ester, et il reste 0,33 mol d'acide. Le palier ne signifie pas que tout a réagi."
        }
      ]
    },
    {
      "id": "premiere_c_chimie_l07_esterification_hydrolyse_p03",
      "order": 3,
      "title": "La réaction d'hydrolyse d'un ester",
      "summary": "Définir l'hydrolyse d'un ester, écrire son équation et donner ses caractéristiques.",
      "conceptExplanation": "La réaction d'hydrolyse d'un ester est la réaction de l'eau sur un ester ; on obtient un alcool et un acide carboxylique.\nDans le cas général : $\\mathrm{R-COO-R' + H_2O \\rightleftharpoons R-COOH + R'-OH}$. C'est la réaction inverse de l'estérification.\nPour un mélange équimolaire d'éthanoate d'éthyle et d'eau, le suivi montre que la quantité d'ester restante se stabilise à $0{,}67$ mol, avec $0{,}33$ mol d'acide et d'alcool formés. Conclusion : l'hydrolyse d'un ester est une réaction lente, réversible, limitée et athermique.",
      "keyRule": "Hydrolyse : ester plus eau donne acide carboxylique plus alcool ; réaction lente, réversible, limitée et athermique.",
      "formulas": [
        {
          "name": "Équation générale de l'hydrolyse",
          "formula": "\\mathrm{R-COO-R' + H_2O \\rightleftharpoons R-COOH + R'-OH}",
          "note": "Inverse de l'estérification."
        },
        {
          "name": "Hydrolyse de l'éthanoate d'éthyle",
          "formula": "\\mathrm{CH_3COOC_2H_5 + H_2O \\rightleftharpoons CH_3COOH + C_2H_5OH}",
          "note": "Produits : acide éthanoïque et éthanol."
        }
      ],
      "workedExample": {
        "title": "Hydrolyse du propanoate d'isopropyle",
        "statement": "Écris l'équation-bilan de la réaction entre le propanoate d'isopropyle et l'eau, et précise le nom de cette réaction.",
        "methodSteps": [
          "On reconnaît un ester qui réagit avec l'eau : c'est une hydrolyse d'ester.",
          "L'hydrolyse redonne l'acide dont vient le nom « propanoate » : l'acide propanoïque.",
          "Elle redonne aussi l'alcool correspondant à « isopropyle » : le propan-2-ol."
        ],
        "conclusion": "CH₃CH₂COOCH(CH₃)₂ + H₂O ⇌ CH₃CH₂COOH + (CH₃)₂CHOH. C'est l'hydrolyse de l'ester : elle redonne l'acide propanoïque et le propan-2-ol."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Définition de l'hydrolyse d'un ester",
          "stepTheme": "Définition de l'hydrolyse d'un ester",
          "stepBadge": "Définition de l'hydrolyse d'un ester",
          "paragraphText": "• Hydrolyse d'un ester : réaction de l'eau sur un ester.\nOn obtient un alcool et un acide carboxylique.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p03_q1",
            "type": "mcq",
            "prompt": "La réaction d'hydrolyse d'un ester est la réaction :",
            "options": [
              "D'un acide sur un alcool",
              "De l'eau sur un ester",
              "Du dioxygène sur un ester",
              "D'un ester sur un autre ester"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Par définition, l'hydrolyse d'un ester est la réaction de l'eau sur un ester ; elle donne un alcool et un acide carboxylique."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Les produits de l'hydrolyse",
          "stepTheme": "Les produits de l'hydrolyse",
          "stepBadge": "Les produits de l'hydrolyse",
          "paragraphText": "L'hydrolyse redonne exactement les deux composés qui avaient servi à préparer l'ester.\nAinsi, l'éthanoate d'éthyle et l'eau redonnent l'acide éthanoïque et l'éthanol.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p03_q2",
            "type": "mcq",
            "prompt": "L'hydrolyse de l'éthanoate d'éthyle donne :",
            "options": [
              "L'acide éthanoïque et l'éthanol",
              "L'acide méthanoïque et le méthanol",
              "L'éthanal et l'eau",
              "L'acide éthanoïque et le méthanol"
            ],
            "correctAnswerIndex": 0,
            "explanation": "L'hydrolyse redonne les deux composés de départ : l'éthanoate d'éthyle et l'eau donnent l'acide éthanoïque et l'éthanol."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Les caractéristiques de l'hydrolyse",
          "stepTheme": "Les caractéristiques de l'hydrolyse",
          "stepBadge": "Les caractéristiques de l'hydrolyse",
          "paragraphText": "Conclusion : la réaction d'hydrolyse d'un ester est lente, réversible, limitée et athermique.\nElle partage donc les caractéristiques de l'estérification, avec en plus le caractère réversible mis en avant.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p03_q3",
            "type": "mcq",
            "prompt": "L'hydrolyse d'un ester est une réaction :",
            "options": [
              "Rapide, totale et exothermique",
              "Lente, réversible, limitée et athermique",
              "Rapide, irréversible et limitée",
              "Lente, totale et endothermique"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Comme l'estérification, l'hydrolyse est lente, limitée et athermique ; elle est réversible, car elle est l'inverse de l'estérification."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "methode",
          "stepTitle": "Lire le tableau de suivi de l'hydrolyse",
          "stepTheme": "Lire le tableau de suivi de l'hydrolyse",
          "stepBadge": "Lire le tableau de suivi de l'hydrolyse",
          "paragraphText": "Méthode : on suit cette fois la quantité d'ester restante au cours du temps.\nPour 1 mol d'ester et 1 mol d'eau au départ, elle descend à $0{,}67$ mol et ne bouge plus à partir de 20 heures environ, avec $0{,}33$ mol d'acide formé.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p03_q4",
            "type": "mcq",
            "prompt": "Pour un mélange équimolaire d'ester et d'eau (1 mol chacun), la quantité d'ester restante à l'état final est :",
            "options": [
              "$0$ mol",
              "$0{,}33$ mol",
              "$1$ mol",
              "$0{,}67$ mol"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Le tableau de l'hydrolyse donne un palier à $0{,}67$ mol d'ester restante, avec $0{,}33$ mol d'acide et $0{,}33$ mol d'alcool formés."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Le même état final dans les deux sens",
          "stepTheme": "Le même état final dans les deux sens",
          "stepBadge": "Le même état final dans les deux sens",
          "paragraphText": "Piège : croire que l'hydrolyse va plus loin que l'estérification.\nEn juxtaposant les deux courbes, on constate qu'elles ont la même limite : on aboutit dans les deux cas au même état final, un équilibre chimique.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p03_q5",
            "type": "mcq",
            "prompt": "On juxtapose la courbe d'estérification (1 mol d'acide + 1 mol d'alcool) et la courbe d'hydrolyse (1 mol d'ester + 1 mol d'eau). On constate que :",
            "options": [
              "L'hydrolyse est totale, pas l'estérification",
              "Elles ont la même limite",
              "L'estérification est beaucoup plus rapide",
              "Les deux réactions sont irréversibles"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Les deux courbes ont la même limite : on aboutit au même état final, l'équilibre chimique."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Retrouver l'acide et l'alcool d'un ester",
          "stepTheme": "Retrouver l'acide et l'alcool d'un ester",
          "stepBadge": "Retrouver l'acide et l'alcool d'un ester",
          "paragraphText": "Exemple : l'ester de formule brute $\\mathrm{C_4H_8O_2}$ appelé éthanoate d'éthyle provient de l'acide éthanoïque et de l'éthanol.\nSon hydrolyse redonne donc ces deux composés.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p03_q6",
            "type": "mcq",
            "prompt": "L'éthanoate d'éthyle, de formule brute $\\mathrm{C_4H_8O_2}$, est préparé à partir :",
            "options": [
              "De l'acide éthanoïque et de l'éthanol",
              "De l'acide méthanoïque et du propan-1-ol",
              "De l'acide propanoïque et du méthanol",
              "De l'acide éthanoïque et du méthanol"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Le nom « éthanoate d'éthyle » désigne l'ester de l'acide éthanoïque (2 C) et de l'éthanol (2 C), soit 4 C au total."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier l'hydrolyse",
          "stepTheme": "Retenir : relier l'hydrolyse",
          "stepBadge": "Retenir : relier l'hydrolyse",
          "paragraphText": "L'hydrolyse défait l'ester.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p03_relier",
            "type": "match",
            "prompt": "La réaction d'hydrolyse d'un ester : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Produits de l'hydrolyse",
                "right": "Acide carboxylique et alcool"
              },
              {
                "left": "Caractéristiques de l'hydrolyse",
                "right": "Lente, réversible, limitée, athermique"
              },
              {
                "left": "Hydrolyse de l'éthanoate d'éthyle",
                "right": "Acide éthanoïque et éthanol"
              },
              {
                "left": "État final, hydrolyse ou estérification",
                "right": "Le même"
              }
            ],
            "explanation": "L'hydrolyse d'un ester par l'eau redonne l'acide carboxylique et l'alcool : $\\mathrm{R-COO-R' + H_2O \\rightleftharpoons R-COOH + R'-OH}$. Comme l'estérification, elle est lente, réversible, limitée et athermique. Les deux réactions conduisent au même état final."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p03_q1",
          "type": "mcq",
          "prompt": "La réaction d'hydrolyse d'un ester est la réaction :",
          "options": [
            "D'un acide sur un alcool",
            "De l'eau sur un ester",
            "Du dioxygène sur un ester",
            "D'un ester sur un autre ester"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Par définition, l'hydrolyse d'un ester est la réaction de l'eau sur un ester ; elle donne un alcool et un acide carboxylique."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p03_q2",
          "type": "mcq",
          "prompt": "L'hydrolyse de l'éthanoate d'éthyle donne :",
          "options": [
            "L'acide éthanoïque et l'éthanol",
            "L'acide méthanoïque et le méthanol",
            "L'éthanal et l'eau",
            "L'acide éthanoïque et le méthanol"
          ],
          "correctAnswerIndex": 0,
          "explanation": "L'hydrolyse redonne les deux composés de départ : l'éthanoate d'éthyle et l'eau donnent l'acide éthanoïque et l'éthanol."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p03_q3",
          "type": "mcq",
          "prompt": "L'hydrolyse d'un ester est une réaction :",
          "options": [
            "Rapide, totale et exothermique",
            "Lente, réversible, limitée et athermique",
            "Rapide, irréversible et limitée",
            "Lente, totale et endothermique"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Comme l'estérification, l'hydrolyse est lente, limitée et athermique ; elle est réversible, car elle est l'inverse de l'estérification."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p03_q4",
          "type": "mcq",
          "prompt": "Pour un mélange équimolaire d'ester et d'eau (1 mol chacun), la quantité d'ester restante à l'état final est :",
          "options": [
            "$0$ mol",
            "$0{,}33$ mol",
            "$1$ mol",
            "$0{,}67$ mol"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Le tableau de l'hydrolyse donne un palier à $0{,}67$ mol d'ester restante, avec $0{,}33$ mol d'acide et $0{,}33$ mol d'alcool formés."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p03_q5",
          "type": "mcq",
          "prompt": "On juxtapose la courbe d'estérification (1 mol d'acide + 1 mol d'alcool) et la courbe d'hydrolyse (1 mol d'ester + 1 mol d'eau). On constate que :",
          "options": [
            "L'hydrolyse est totale, pas l'estérification",
            "Elles ont la même limite",
            "L'estérification est beaucoup plus rapide",
            "Les deux réactions sont irréversibles"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Les deux courbes ont la même limite : on aboutit au même état final, l'équilibre chimique."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p03_q6",
          "type": "mcq",
          "prompt": "L'éthanoate d'éthyle, de formule brute $\\mathrm{C_4H_8O_2}$, est préparé à partir :",
          "options": [
            "De l'acide éthanoïque et de l'éthanol",
            "De l'acide méthanoïque et du propan-1-ol",
            "De l'acide propanoïque et du méthanol",
            "De l'acide éthanoïque et du méthanol"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Le nom « éthanoate d'éthyle » désigne l'ester de l'acide éthanoïque (2 C) et de l'éthanol (2 C), soit 4 C au total."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p03_relier",
          "type": "match",
          "prompt": "La réaction d'hydrolyse d'un ester : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Produits de l'hydrolyse",
              "right": "Acide carboxylique et alcool"
            },
            {
              "left": "Caractéristiques de l'hydrolyse",
              "right": "Lente, réversible, limitée, athermique"
            },
            {
              "left": "Hydrolyse de l'éthanoate d'éthyle",
              "right": "Acide éthanoïque et éthanol"
            },
            {
              "left": "État final, hydrolyse ou estérification",
              "right": "Le même"
            }
          ],
          "explanation": "L'hydrolyse d'un ester par l'eau redonne l'acide carboxylique et l'alcool : $\\mathrm{R-COO-R' + H_2O \\rightleftharpoons R-COOH + R'-OH}$. Comme l'estérification, elle est lente, réversible, limitée et athermique. Les deux réactions conduisent au même état final."
        }
      ]
    },
    {
      "id": "premiere_c_chimie_l07_esterification_hydrolyse_p04",
      "order": 4,
      "title": "La notion d'équilibre chimique",
      "summary": "Expliquer pourquoi l'estérification et l'hydrolyse sont deux réactions réversibles qui conduisent à un équilibre chimique.",
      "conceptExplanation": "Les réactions d'estérification et d'hydrolyse d'un ester sont deux réactions qui se déroulent simultanément : pendant que l'acide et l'alcool se transforment en ester et en eau, l'ester et l'eau formés se transforment en acide et en alcool. On dit que ces réactions sont réversibles.\nOn atteint un moment où les quantités de matière des réactifs et des produits n'évoluent plus dans le milieu réactionnel : on parle d'équilibre chimique.\nCet équilibre se traduit par une double flèche en sens inverse dans l'équation-bilan de la réaction.",
      "keyRule": "Équilibre chimique : les deux réactions opposées se déroulent simultanément et les quantités de matière restent constantes ; on l'écrit avec une double flèche.",
      "formulas": [
        {
          "name": "Équation à l'équilibre",
          "formula": "\\mathrm{R-COOH + R'-OH \\rightleftharpoons R-COO-R' + H_2O}",
          "note": "Le sens direct est l'estérification, le sens inverse l'hydrolyse."
        }
      ],
      "workedExample": {
        "title": "Le même équilibre atteint des deux côtés",
        "statement": "Compare l'état final obtenu en partant d'un mélange équimolaire d'acide éthanoïque et d'éthanol, puis en partant d'un mélange équimolaire d'éthanoate d'éthyle et d'eau.",
        "methodSteps": [
          "Côté estérification : l'état final contient $0{,}67$ mol d'ester et $0{,}33$ mol d'acide restant.",
          "Côté hydrolyse : l'état final contient $0{,}67$ mol d'ester restant et $0{,}33$ mol d'acide formé.",
          "Les deux mélanges aboutissent donc à la même composition : c'est le même équilibre chimique."
        ],
        "conclusion": "L'équilibre chimique est le même, qu'on l'atteigne par l'estérification ou par l'hydrolyse."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Des réactions réversibles",
          "stepTheme": "Des réactions réversibles",
          "stepBadge": "Des réactions réversibles",
          "paragraphText": "• Réactions réversibles : deux réactions opposées qui se déroulent simultanément dans le même milieu.\nIci, l'estérification et l'hydrolyse d'un ester sont réversibles l'une de l'autre.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p04_q1",
            "type": "mcq",
            "prompt": "On dit que l'estérification et l'hydrolyse sont réversibles parce qu'elles :",
            "options": [
              "Se déroulent simultanément, chacune dans un sens opposé",
              "Sont toutes les deux totales",
              "Nécessitent le même catalyseur",
              "Produisent de la chaleur"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Les deux réactions se déroulent en même temps : les produits de l'une sont les réactifs de l'autre."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "L'équilibre chimique",
          "stepTheme": "L'équilibre chimique",
          "stepBadge": "L'équilibre chimique",
          "paragraphText": "• Équilibre chimique : état atteint lorsque les quantités de matière des réactifs et des produits n'évoluent plus dans le milieu réactionnel.\nLes deux réactions opposées continuent, mais leurs effets se compensent.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p04_q2",
            "type": "mcq",
            "prompt": "On parle d'équilibre chimique lorsque :",
            "options": [
              "Tous les réactifs ont disparu",
              "Les quantités de matière des réactifs et des produits n'évoluent plus",
              "La température ne peut plus changer",
              "La réaction devient rapide"
            ],
            "correctAnswerIndex": 1,
            "explanation": "À l'équilibre chimique, les quantités de matière des réactifs et des produits restent constantes."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "La double flèche dans l'équation",
          "stepTheme": "La double flèche dans l'équation",
          "stepBadge": "La double flèche dans l'équation",
          "paragraphText": "L'équilibre chimique se traduit par la double flèche en sens inverse dans l'équation-bilan.\nOn peut écrire au-dessus de la flèche le mot « Estérification » et au-dessous le mot « Hydrolyse ».",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p04_q3",
            "type": "mcq",
            "prompt": "Dans l'équation-bilan à l'équilibre, la double flèche indique :",
            "options": [
              "Que la réaction est très rapide",
              "Que deux réactions opposées ont lieu en même temps",
              "Que les coefficients sont doublés",
              "Que la réaction dégage de la chaleur"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La double flèche ⇌ indique deux réactions opposées simultanées : estérification dans un sens, hydrolyse dans l'autre."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "methode",
          "stepTitle": "Reconnaître le sens d'une réaction",
          "stepTheme": "Reconnaître le sens d'une réaction",
          "stepBadge": "Reconnaître le sens d'une réaction",
          "paragraphText": "Méthode : regarder les réactifs de départ.\nAcide plus alcool, c'est une estérification ; ester plus eau, c'est une hydrolyse.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p04_q4",
            "type": "mcq",
            "prompt": "La réaction $\\mathrm{CH_3COOH + C_2H_5OH \\rightleftharpoons CH_3COOC_2H_5 + H_2O}$ lue de gauche à droite est :",
            "options": [
              "Une hydrolyse",
              "Une combustion",
              "Une estérification",
              "Une fermentation"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Lue de gauche à droite, l'acide éthanoïque et l'éthanol donnent un ester et de l'eau : c'est une estérification."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "L'équilibre n'est pas l'arrêt des réactions",
          "stepTheme": "L'équilibre n'est pas l'arrêt des réactions",
          "stepBadge": "L'équilibre n'est pas l'arrêt des réactions",
          "paragraphText": "Piège : croire qu'à l'équilibre, plus rien ne réagit.\nLes deux réactions se déroulent simultanément ; ce sont les quantités de matière qui n'évoluent plus, pas les réactions qui s'arrêtent.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p04_q5",
            "type": "mcq",
            "prompt": "À l'équilibre chimique, on peut affirmer que :",
            "options": [
              "Les deux réactions se sont complètement arrêtées",
              "Les quantités de matière restent constantes alors que les deux réactions se poursuivent",
              "Il ne reste que des produits",
              "Il ne reste que des réactifs"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Les réactions réversibles se déroulent simultanément ; à l'équilibre, ce sont leurs bilans qui se compensent, donc les quantités de matière n'évoluent plus."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Composition du mélange à l'équilibre",
          "stepTheme": "Composition du mélange à l'équilibre",
          "stepBadge": "Composition du mélange à l'équilibre",
          "paragraphText": "Pour le mélange équimolaire d'acide éthanoïque et d'éthanol, l'équilibre contient $0{,}67$ mol d'ester et $0{,}67$ mol d'eau formés.\nIl contient aussi $0{,}33$ mol d'acide et $0{,}33$ mol d'alcool restants.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p04_q6",
            "type": "mcq",
            "prompt": "À l'équilibre, pour 1 mol d'acide et 1 mol d'alcool au départ, la quantité d'eau formée est :",
            "options": [
              "$0{,}33$ mol",
              "$1$ mol",
              "$0$ mol",
              "$0{,}67$ mol"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Le tableau de suivi donne, au palier, autant d'eau formée que d'ester formé : $0{,}67$ mol."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier l'équilibre chimique",
          "stepTheme": "Retenir : relier l'équilibre chimique",
          "stepBadge": "Retenir : relier l'équilibre chimique",
          "paragraphText": "À l'équilibre, les deux réactions continuent.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p04_relier",
            "type": "match",
            "prompt": "La notion d'équilibre chimique : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Réactions réversibles",
                "right": "Deux réactions opposées simultanées"
              },
              {
                "left": "Équilibre chimique",
                "right": "Les quantités n'évoluent plus"
              },
              {
                "left": "Écriture de l'équilibre",
                "right": "Une double flèche"
              },
              {
                "left": "À l'équilibre, les réactions",
                "right": "Continuent dans les deux sens"
              }
            ],
            "explanation": "Estérification et hydrolyse sont deux réactions réversibles qui se déroulent en même temps. À l'équilibre chimique, les quantités de matière n'évoluent plus, mais les réactions ne s'arrêtent pas : elles se compensent. On l'écrit avec une double flèche $\\rightleftharpoons$."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p04_q1",
          "type": "mcq",
          "prompt": "On dit que l'estérification et l'hydrolyse sont réversibles parce qu'elles :",
          "options": [
            "Se déroulent simultanément, chacune dans un sens opposé",
            "Sont toutes les deux totales",
            "Nécessitent le même catalyseur",
            "Produisent de la chaleur"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Les deux réactions se déroulent en même temps : les produits de l'une sont les réactifs de l'autre."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p04_q2",
          "type": "mcq",
          "prompt": "On parle d'équilibre chimique lorsque :",
          "options": [
            "Tous les réactifs ont disparu",
            "Les quantités de matière des réactifs et des produits n'évoluent plus",
            "La température ne peut plus changer",
            "La réaction devient rapide"
          ],
          "correctAnswerIndex": 1,
          "explanation": "À l'équilibre chimique, les quantités de matière des réactifs et des produits restent constantes."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p04_q3",
          "type": "mcq",
          "prompt": "Dans l'équation-bilan à l'équilibre, la double flèche indique :",
          "options": [
            "Que la réaction est très rapide",
            "Que deux réactions opposées ont lieu en même temps",
            "Que les coefficients sont doublés",
            "Que la réaction dégage de la chaleur"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La double flèche ⇌ indique deux réactions opposées simultanées : estérification dans un sens, hydrolyse dans l'autre."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p04_q4",
          "type": "mcq",
          "prompt": "La réaction $\\mathrm{CH_3COOH + C_2H_5OH \\rightleftharpoons CH_3COOC_2H_5 + H_2O}$ lue de gauche à droite est :",
          "options": [
            "Une hydrolyse",
            "Une combustion",
            "Une estérification",
            "Une fermentation"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Lue de gauche à droite, l'acide éthanoïque et l'éthanol donnent un ester et de l'eau : c'est une estérification."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p04_q5",
          "type": "mcq",
          "prompt": "À l'équilibre chimique, on peut affirmer que :",
          "options": [
            "Les deux réactions se sont complètement arrêtées",
            "Les quantités de matière restent constantes alors que les deux réactions se poursuivent",
            "Il ne reste que des produits",
            "Il ne reste que des réactifs"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Les réactions réversibles se déroulent simultanément ; à l'équilibre, ce sont leurs bilans qui se compensent, donc les quantités de matière n'évoluent plus."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p04_q6",
          "type": "mcq",
          "prompt": "À l'équilibre, pour 1 mol d'acide et 1 mol d'alcool au départ, la quantité d'eau formée est :",
          "options": [
            "$0{,}33$ mol",
            "$1$ mol",
            "$0$ mol",
            "$0{,}67$ mol"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Le tableau de suivi donne, au palier, autant d'eau formée que d'ester formé : $0{,}67$ mol."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p04_relier",
          "type": "match",
          "prompt": "La notion d'équilibre chimique : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Réactions réversibles",
              "right": "Deux réactions opposées simultanées"
            },
            {
              "left": "Équilibre chimique",
              "right": "Les quantités n'évoluent plus"
            },
            {
              "left": "Écriture de l'équilibre",
              "right": "Une double flèche"
            },
            {
              "left": "À l'équilibre, les réactions",
              "right": "Continuent dans les deux sens"
            }
          ],
          "explanation": "Estérification et hydrolyse sont deux réactions réversibles qui se déroulent en même temps. À l'équilibre chimique, les quantités de matière n'évoluent plus, mais les réactions ne s'arrêtent pas : elles se compensent. On l'écrit avec une double flèche $\\rightleftharpoons$."
        }
      ]
    },
    {
      "id": "premiere_c_chimie_l07_esterification_hydrolyse_p05",
      "order": 5,
      "title": "Rendement de l'estérification et de l'hydrolyse",
      "summary": "Calculer le rendement d'une estérification ou d'une hydrolyse à partir des quantités de matière.",
      "conceptExplanation": "Pour un mélange équimolaire d'acide et d'alcool, le rendement de l'estérification est le quotient de la quantité de matière d'ester formé par la quantité de matière d'acide initial.\nPour un mélange équimolaire d'ester et d'eau, le rendement de l'hydrolyse est le quotient du nombre de moles d'acide formé par le nombre de moles d'ester initial.\nPour des mélanges équimolaires, le rendement de l'estérification vaut 67 pour cent et celui de l'hydrolyse 33 pour cent.",
      "keyRule": "Rendement : quantité de produit formé divisée par la quantité de réactif initial de référence (acide pour l'estérification, ester pour l'hydrolyse).",
      "formulas": [
        {
          "name": "Rendement de l'estérification",
          "formula": "\\rho = \\frac{n_E}{n_0(A)}",
          "note": "nE : ester formé ; n0(A) : acide initial."
        },
        {
          "name": "Rendement de l'hydrolyse",
          "formula": "\\rho = \\frac{n_A}{n_0(E)}",
          "note": "nA : acide formé ; n0(E) : ester initial."
        }
      ],
      "workedExample": {
        "title": "Rendement de la réaction acide éthanoïque et propan-1-ol",
        "statement": "On fait réagir l'acide éthanoïque et le propan-1-ol. Un mélange équimolaire d'1 mol de chaque réactif donne $0{,}67$ mol d'ester à l'équilibre chimique. Calcule le rendement de la réaction.",
        "methodSteps": [
          "On identifie la quantité d'ester formé : $n_E = 0{,}67$ mol.",
          "On identifie la quantité d'acide initial : $n_0(A) = 1$ mol.",
          "On applique le quotient : le rendement vaut $0{,}67$, soit 67 pour cent."
        ],
        "conclusion": "ρ = n(ester)/n₀(acide) = 0,67/1 = 0,67, soit un rendement de 67 pour cent."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Définition du rendement",
          "stepTheme": "Définition du rendement",
          "stepBadge": "Définition du rendement",
          "paragraphText": "• Rendement d'une réaction limitée : quotient de la quantité de produit effectivement formé par la quantité de réactif initial de référence.\nIl s'exprime souvent en pour cent, par exemple 67 pour cent pour une estérification équimolaire.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p05_q1",
            "type": "mcq",
            "prompt": "Le rendement de l'estérification est le quotient :",
            "options": [
              "De la quantité d'acide formé par la quantité d'ester initial",
              "De la quantité d'ester formé par la quantité d'acide initial",
              "De la quantité d'eau formée par la quantité d'alcool final",
              "De la quantité d'alcool restant par la quantité d'acide restant"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le rendement de l'estérification est la quantité d'ester formé divisée par la quantité d'acide initial."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "methode",
          "stepTitle": "Calculer un rendement d'estérification",
          "stepTheme": "Calculer un rendement d'estérification",
          "stepBadge": "Calculer un rendement d'estérification",
          "paragraphText": "Méthode : relever la quantité d'ester formé à l'équilibre, relever la quantité d'acide initial, puis faire le quotient.\nPour 0,67 mol d'ester formé à partir de 1 mol d'acide, on obtient $0{,}67$, soit 67 pour cent.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p05_q2",
            "type": "mcq",
            "prompt": "Un mélange équimolaire d'1 mol d'acide et d'1 mol d'alcool donne $0{,}67$ mol d'ester. Le rendement est :",
            "options": [
              "33 pour cent",
              "50 pour cent",
              "67 pour cent",
              "100 pour cent"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le quotient de $0{,}67$ mol d'ester formé par 1 mol d'acide initial vaut $0{,}67$, soit 67 pour cent."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Le rendement de l'hydrolyse équimolaire",
          "stepTheme": "Le rendement de l'hydrolyse équimolaire",
          "stepBadge": "Le rendement de l'hydrolyse équimolaire",
          "paragraphText": "Pour l'hydrolyse, le rendement se calcule avec l'acide formé et l'ester initial.\nPour un mélange équimolaire, 1 mol d'ester donne $0{,}33$ mol d'acide : le rendement de l'hydrolyse équimolaire est donc de 33 pour cent.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p05_q3",
            "type": "mcq",
            "prompt": "On mélange 1 mol d'ester et 1 mol d'eau ; à l'équilibre, il s'est formé 0,33 mol d'acide. Le rendement de l'hydrolyse vaut :",
            "options": [
              "67 pour cent",
              "33 pour cent",
              "50 pour cent",
              "0 pour cent"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La quantité d'acide formé est de $0{,}33$ mol pour 1 mol d'ester initial : le rendement vaut $0{,}33$, soit 33 pour cent."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Rendement à partir d'une masse d'ester",
          "stepTheme": "Rendement à partir d'une masse d'ester",
          "stepBadge": "Rendement à partir d'une masse d'ester",
          "paragraphText": "Exemple : on prépare le 2-méthylpropanoate d'éthyle à partir de $0{,}15$ mol d'acide et $0{,}15$ mol d'alcool.\nLa masse d'ester formée est de $11{,}6$ g ; avec une masse molaire de $116$ g par mole, cela fait $0{,}10$ mol d'ester.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p05_q4",
            "type": "mcq",
            "prompt": "On prépare un ester à partir de 0,15 mol d'acide et 0,15 mol d'alcool ; il se forme 0,10 mol d'ester. Le rendement de cette estérification est :",
            "options": [
              "33 pour cent",
              "50 pour cent",
              "100 pour cent",
              "67 pour cent"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Le quotient de $0{,}10$ mol par $0{,}15$ mol vaut environ $0{,}67$, soit 67 pour cent."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Le bon réactif au dénominateur",
          "stepTheme": "Le bon réactif au dénominateur",
          "stepBadge": "Le bon réactif au dénominateur",
          "paragraphText": "Piège : échanger les références des deux rendements.\nEstérification : dénominateur égal à l'acide initial ; hydrolyse : dénominateur égal à l'ester initial.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p05_q5",
            "type": "mcq",
            "prompt": "Pour le rendement de l'hydrolyse, la quantité placée au dénominateur est :",
            "options": [
              "La quantité d'ester initial",
              "La quantité d'acide formé",
              "La quantité d'eau formée",
              "La quantité d'alcool initial"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Le rendement de l'hydrolyse est le nombre de moles d'acide formé divisé par le nombre de moles d'ester initial."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "Passer d'une masse à une quantité de matière",
          "stepTheme": "Passer d'une masse à une quantité de matière",
          "stepBadge": "Passer d'une masse à une quantité de matière",
          "paragraphText": "Méthode : si l'on connaît la masse d'ester formé, on divise par sa masse molaire pour obtenir la quantité de matière.\nPar exemple, $11{,}6$ g divisés par $116$ g par mole donnent $0{,}10$ mol.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p05_q6",
            "type": "mcq",
            "prompt": "La masse molaire du 2-méthylpropanoate d'éthyle, de formule $\\mathrm{C_6H_{12}O_2}$, vaut :",
            "options": [
              "$100$ g par mole",
              "$116$ g par mole",
              "$88$ g par mole",
              "$130$ g par mole"
            ],
            "correctAnswerIndex": 1,
            "explanation": "On calcule $6 \\times 12 + 12 \\times 1 + 2 \\times 16$, soit $116$ g par mole."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les rendements",
          "stepTheme": "Retenir : relier les rendements",
          "stepBadge": "Retenir : relier les rendements",
          "paragraphText": "Le rendement compare au réactif de référence.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p05_relier",
            "type": "match",
            "prompt": "Rendement de l'estérification et de l'hydrolyse (mélanges équimolaires de 1 mol) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Rendement de l'estérification",
                "right": "$\\frac{n_E}{n_0(A)}$"
              },
              {
                "left": "Rendement de l'hydrolyse",
                "right": "$\\frac{n_A}{n_0(E)}$"
              },
              {
                "left": "Rendement de l'estérification équimolaire",
                "right": "67 %"
              },
              {
                "left": "Rendement de l'hydrolyse équimolaire",
                "right": "33 %"
              }
            ],
            "explanation": "Estérification : $\\rho = \\frac{n_E}{n_0(A)}$, avec l'acide initial au dénominateur : $\\frac{0{,}67}{1} = 67$ %. Hydrolyse : $\\rho = \\frac{n_A}{n_0(E)}$, avec l'ester initial : il se forme 0,33 mol d'acide, soit 33 %. Avec une masse, on divise d'abord par la masse molaire."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p05_q1",
          "type": "mcq",
          "prompt": "Le rendement de l'estérification est le quotient :",
          "options": [
            "De la quantité d'acide formé par la quantité d'ester initial",
            "De la quantité d'ester formé par la quantité d'acide initial",
            "De la quantité d'eau formée par la quantité d'alcool final",
            "De la quantité d'alcool restant par la quantité d'acide restant"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le rendement de l'estérification est la quantité d'ester formé divisée par la quantité d'acide initial."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p05_q2",
          "type": "mcq",
          "prompt": "Un mélange équimolaire d'1 mol d'acide et d'1 mol d'alcool donne $0{,}67$ mol d'ester. Le rendement est :",
          "options": [
            "33 pour cent",
            "50 pour cent",
            "67 pour cent",
            "100 pour cent"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le quotient de $0{,}67$ mol d'ester formé par 1 mol d'acide initial vaut $0{,}67$, soit 67 pour cent."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p05_q3",
          "type": "mcq",
          "prompt": "On mélange 1 mol d'ester et 1 mol d'eau ; à l'équilibre, il s'est formé 0,33 mol d'acide. Le rendement de l'hydrolyse vaut :",
          "options": [
            "67 pour cent",
            "33 pour cent",
            "50 pour cent",
            "0 pour cent"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La quantité d'acide formé est de $0{,}33$ mol pour 1 mol d'ester initial : le rendement vaut $0{,}33$, soit 33 pour cent."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p05_q4",
          "type": "mcq",
          "prompt": "On prépare un ester à partir de 0,15 mol d'acide et 0,15 mol d'alcool ; il se forme 0,10 mol d'ester. Le rendement de cette estérification est :",
          "options": [
            "33 pour cent",
            "50 pour cent",
            "100 pour cent",
            "67 pour cent"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Le quotient de $0{,}10$ mol par $0{,}15$ mol vaut environ $0{,}67$, soit 67 pour cent."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p05_q5",
          "type": "mcq",
          "prompt": "Pour le rendement de l'hydrolyse, la quantité placée au dénominateur est :",
          "options": [
            "La quantité d'ester initial",
            "La quantité d'acide formé",
            "La quantité d'eau formée",
            "La quantité d'alcool initial"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Le rendement de l'hydrolyse est le nombre de moles d'acide formé divisé par le nombre de moles d'ester initial."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p05_q6",
          "type": "mcq",
          "prompt": "La masse molaire du 2-méthylpropanoate d'éthyle, de formule $\\mathrm{C_6H_{12}O_2}$, vaut :",
          "options": [
            "$100$ g par mole",
            "$116$ g par mole",
            "$88$ g par mole",
            "$130$ g par mole"
          ],
          "correctAnswerIndex": 1,
          "explanation": "On calcule $6 \\times 12 + 12 \\times 1 + 2 \\times 16$, soit $116$ g par mole."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p05_relier",
          "type": "match",
          "prompt": "Rendement de l'estérification et de l'hydrolyse (mélanges équimolaires de 1 mol) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Rendement de l'estérification",
              "right": "$\\frac{n_E}{n_0(A)}$"
            },
            {
              "left": "Rendement de l'hydrolyse",
              "right": "$\\frac{n_A}{n_0(E)}$"
            },
            {
              "left": "Rendement de l'estérification équimolaire",
              "right": "67 %"
            },
            {
              "left": "Rendement de l'hydrolyse équimolaire",
              "right": "33 %"
            }
          ],
          "explanation": "Estérification : $\\rho = \\frac{n_E}{n_0(A)}$, avec l'acide initial au dénominateur : $\\frac{0{,}67}{1} = 67$ %. Hydrolyse : $\\rho = \\frac{n_A}{n_0(E)}$, avec l'ester initial : il se forme 0,33 mol d'acide, soit 33 %. Avec une masse, on divise d'abord par la masse molaire."
        }
      ]
    },
    {
      "id": "premiere_c_chimie_l07_esterification_hydrolyse_p06",
      "order": 6,
      "title": "Améliorer le rendement et préparer un ester",
      "summary": "Améliorer le rendement par un réactif en excès ou en empêchant la réaction inverse, et appliquer au calcul des masses formées.",
      "conceptExplanation": "Le rendement peut être amélioré par ajout d'un réactif en excès ou par empêchement de la réaction inverse.\nPour l'estérification, on peut par exemple enlever l'eau ou distiller l'ester au fur et à mesure qu'il se forme. Pour l'hydrolyse, un excès d'eau (5 mol d'eau pour 1 mol d'ester) fait passer le rendement de 33 pour cent à 70 pour cent.\nL'acide sulfurique, lui, est un catalyseur : il augmente la vitesse de la réaction, mais ne modifie pas le rendement.",
      "keyRule": "Pour améliorer le rendement : mettre un réactif en excès ou empêcher la réaction inverse (enlever l'eau, distiller l'ester).",
      "formulas": [
        {
          "name": "Masse d'ester formé",
          "formula": "m_E = \\rho \\times n_0(A) \\times M_E",
          "note": "Masse d'ester formé à partir du rendement et de la quantité d'acide initiale."
        }
      ],
      "workedExample": {
        "title": "L'ester à odeur de banane",
        "statement": "On prépare l'éthanoate de 3-méthylbutyle, à odeur de banane mûre, dans une ampoule contenant $0{,}15$ mol d'acide carboxylique et $0{,}45$ mol d'alcool, avec un rendement de 67 pour cent. La masse molaire de l'ester vaut $130$ g par mole. Détermine les masses d'ester et d'eau formées.",
        "methodSteps": [
          "La quantité d'ester formé vaut le rendement multiplié par la quantité d'acide initial : $0{,}67 \\times 0{,}15$ mol, soit environ $0{,}10$ mol.",
          "Masse d'ester : $0{,}67 \\times 0{,}15 \\times 130$, soit $13{,}1$ g.",
          "La quantité d'eau formée est la même que celle de l'ester, donc masse d'eau : $0{,}67 \\times 0{,}15 \\times 18$, soit $1{,}81$ g."
        ],
        "conclusion": "n(ester) = ρ × n₀(acide) = 0,67 × 0,15 ≈ 0,10 mol, donc m(ester) = 0,10 × 130 ≈ 13,1 g. Il se forme autant d'eau que d'ester : m(eau) = 0,10 × 18 ≈ 1,81 g."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Un réactif en excès",
          "stepTheme": "Un réactif en excès",
          "stepBadge": "Un réactif en excès",
          "paragraphText": "• Réactif en excès : réactif introduit en quantité supérieure à celle de l'autre réactif, pour déplacer l'équilibre.\nL'ajout d'un réactif en excès est le premier moyen d'améliorer le rendement.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p06_q1",
            "type": "mcq",
            "prompt": "Un premier moyen d'améliorer le rendement d'une estérification est :",
            "options": [
              "D'ajouter un réactif en excès",
              "De refroidir le mélange",
              "D'arrêter le chauffage plus tôt",
              "D'ajouter de l'eau au mélange d'estérification"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Mettre un réactif en excès déplace l'équilibre vers la formation de l'ester ; empêcher la réaction inverse est l'autre moyen."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "methode",
          "stepTitle": "Empêcher la réaction inverse",
          "stepTheme": "Empêcher la réaction inverse",
          "stepBadge": "Empêcher la réaction inverse",
          "paragraphText": "Méthode pour l'estérification : enlever l'eau formée, ou distiller l'ester au fur et à mesure qu'il se forme.\nEn retirant un produit, on empêche la réaction inverse, l'hydrolyse, de le reconsommer.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p06_q2",
            "type": "mcq",
            "prompt": "Pour améliorer le rendement d'une estérification, on peut par exemple :",
            "options": [
              "Ajouter de l'eau en continu",
              "Enlever l'eau ou distiller l'ester au fur et à mesure de sa formation",
              "Laisser le mélange refroidir à l'air libre",
              "Diluer l'acide avec de l'eau"
            ],
            "correctAnswerIndex": 1,
            "explanation": "En enlevant l'eau ou en distillant l'ester au fur et à mesure, on empêche l'hydrolyse de reconsommer l'ester."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "L'excès d'eau dans l'hydrolyse",
          "stepTheme": "L'excès d'eau dans l'hydrolyse",
          "stepBadge": "L'excès d'eau dans l'hydrolyse",
          "paragraphText": "Exemple : on mélange 5 mol d'eau et 1 mol de butanoate d'éthyle ; à l'équilibre, il y a $0{,}7$ mol d'acide présent.\nLe rendement de l'hydrolyse atteint alors 70 pour cent, contre 33 pour cent pour un mélange équimolaire.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p06_q3",
            "type": "mcq",
            "prompt": "On mélange 5 mol d'eau et 1 mol de butanoate d'éthyle ; à l'équilibre, il s'est formé 0,7 mol d'acide. Le rendement de l'hydrolyse vaut :",
            "options": [
              "33 pour cent",
              "50 pour cent",
              "70 pour cent",
              "100 pour cent"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La quantité d'acide formé est de $0{,}7$ mol pour 1 mol d'ester initial : le rendement vaut $0{,}70$, soit 70 pour cent."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "La formule du butanoate d'éthyle",
          "stepTheme": "La formule du butanoate d'éthyle",
          "stepBadge": "La formule du butanoate d'éthyle",
          "paragraphText": "Comment écrire la formule brute du butanoate d'éthyle ?\nOn trouve $\\mathrm{C_6H_{12}O_2}$ : 4 carbones pour la partie butanoate et 2 carbones pour la partie éthyle.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p06_q4",
            "type": "mcq",
            "prompt": "La formule brute du butanoate d'éthyle est :",
            "options": [
              "$\\mathrm{C_4H_8O_2}$",
              "$\\mathrm{C_6H_{12}O_2}$",
              "$\\mathrm{C_6H_{12}O}$",
              "$\\mathrm{C_5H_{10}O_2}$"
            ],
            "correctAnswerIndex": 1,
            "explanation": "CH₃CH₂CH₂COOC₂H₅ : 4 + 2 = 6 carbones, 12 hydrogènes et 2 oxygènes, soit C₆H₁₂O₂."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Le catalyseur n'améliore pas le rendement",
          "stepTheme": "Le catalyseur n'améliore pas le rendement",
          "stepBadge": "Le catalyseur n'améliore pas le rendement",
          "paragraphText": "Piège : présenter l'acide sulfurique comme le moyen d'améliorer le rendement.\nL'acide sulfurique est un catalyseur qui augmente la vitesse de la réaction ; les moyens d'améliorer le rendement sont l'excès de réactif et l'empêchement de la réaction inverse.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p06_q5",
            "type": "mcq",
            "prompt": "Le rôle de l'acide sulfurique dans la préparation d'un ester est :",
            "options": [
              "D'améliorer le rendement à 100 pour cent",
              "De fournir l'oxygène de l'ester",
              "D'être le réactif limitant",
              "D'être un catalyseur qui augmente la vitesse de la réaction"
            ],
            "correctAnswerIndex": 3,
            "explanation": "L'acide sulfurique est un catalyseur : il accélère la réaction sans changer sa limite."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Masse d'ester à odeur de banane",
          "stepTheme": "Masse d'ester à odeur de banane",
          "stepBadge": "Masse d'ester à odeur de banane",
          "paragraphText": "Exemple : l'éthanoate de 3-méthylbutyle, à odeur de banane, est utilisé pour aromatiser certains sirops.\nSa masse molaire vaut $130$ g par mole ; préparé à partir de 0,15 mol d'acide avec un rendement de 67 pour cent, la masse formée est de $13{,}1$ g.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p06_q6",
            "type": "mcq",
            "prompt": "On prépare 13,1 g d'un ester (M = 130 g/mol), soit environ 0,10 mol, par estérification. La masse d'eau formée en même temps vaut (M(H₂O) = 18 g/mol) :",
            "options": [
              "$1{,}81$ g",
              "$13{,}1$ g",
              "$0{,}18$ g",
              "$18$ g"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La quantité d'eau formée égale celle de l'ester, soit $0{,}67 \\times 0{,}15$ mol ; multipliée par $18$ g par mole, elle donne $1{,}81$ g."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier l'amélioration du rendement",
          "stepTheme": "Retenir : relier l'amélioration du rendement",
          "stepBadge": "Retenir : relier l'amélioration du rendement",
          "paragraphText": "Déplacer l'équilibre, pas accélérer la réaction.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_c_chimie_l07_esterification_hydrolyse_p06_relier",
            "type": "match",
            "prompt": "Améliorer le rendement (exemple : 5 mol d'eau et 1 mol de butanoate d'éthyle donnent 0,7 mol d'acide) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Réactif en excès",
                "right": "Améliore le rendement"
              },
              {
                "left": "Enlever l'eau formée",
                "right": "Empêche la réaction inverse"
              },
              {
                "left": "Acide sulfurique",
                "right": "Accélère, sans changer le rendement"
              },
              {
                "left": "Rendement de l'hydrolyse avec excès d'eau",
                "right": "70 %"
              }
            ],
            "explanation": "Pour améliorer le rendement : mettre un réactif en excès, ou empêcher la réaction inverse en enlevant l'eau ou en distillant l'ester. L'acide sulfurique est un catalyseur : il accélère sans changer le rendement. Avec 5 mol d'eau : $\\frac{0{,}7}{1} = 70$ % au lieu de 33 %. Le butanoate d'éthyle est $\\mathrm{C_6H_{12}O_2}$."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p06_q1",
          "type": "mcq",
          "prompt": "Un premier moyen d'améliorer le rendement d'une estérification est :",
          "options": [
            "D'ajouter un réactif en excès",
            "De refroidir le mélange",
            "D'arrêter le chauffage plus tôt",
            "D'ajouter de l'eau au mélange d'estérification"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Mettre un réactif en excès déplace l'équilibre vers la formation de l'ester ; empêcher la réaction inverse est l'autre moyen."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p06_q2",
          "type": "mcq",
          "prompt": "Pour améliorer le rendement d'une estérification, on peut par exemple :",
          "options": [
            "Ajouter de l'eau en continu",
            "Enlever l'eau ou distiller l'ester au fur et à mesure de sa formation",
            "Laisser le mélange refroidir à l'air libre",
            "Diluer l'acide avec de l'eau"
          ],
          "correctAnswerIndex": 1,
          "explanation": "En enlevant l'eau ou en distillant l'ester au fur et à mesure, on empêche l'hydrolyse de reconsommer l'ester."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p06_q3",
          "type": "mcq",
          "prompt": "On mélange 5 mol d'eau et 1 mol de butanoate d'éthyle ; à l'équilibre, il s'est formé 0,7 mol d'acide. Le rendement de l'hydrolyse vaut :",
          "options": [
            "33 pour cent",
            "50 pour cent",
            "70 pour cent",
            "100 pour cent"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La quantité d'acide formé est de $0{,}7$ mol pour 1 mol d'ester initial : le rendement vaut $0{,}70$, soit 70 pour cent."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p06_q4",
          "type": "mcq",
          "prompt": "La formule brute du butanoate d'éthyle est :",
          "options": [
            "$\\mathrm{C_4H_8O_2}$",
            "$\\mathrm{C_6H_{12}O_2}$",
            "$\\mathrm{C_6H_{12}O}$",
            "$\\mathrm{C_5H_{10}O_2}$"
          ],
          "correctAnswerIndex": 1,
          "explanation": "CH₃CH₂CH₂COOC₂H₅ : 4 + 2 = 6 carbones, 12 hydrogènes et 2 oxygènes, soit C₆H₁₂O₂."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p06_q5",
          "type": "mcq",
          "prompt": "Le rôle de l'acide sulfurique dans la préparation d'un ester est :",
          "options": [
            "D'améliorer le rendement à 100 pour cent",
            "De fournir l'oxygène de l'ester",
            "D'être le réactif limitant",
            "D'être un catalyseur qui augmente la vitesse de la réaction"
          ],
          "correctAnswerIndex": 3,
          "explanation": "L'acide sulfurique est un catalyseur : il accélère la réaction sans changer sa limite."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p06_q6",
          "type": "mcq",
          "prompt": "On prépare 13,1 g d'un ester (M = 130 g/mol), soit environ 0,10 mol, par estérification. La masse d'eau formée en même temps vaut (M(H₂O) = 18 g/mol) :",
          "options": [
            "$1{,}81$ g",
            "$13{,}1$ g",
            "$0{,}18$ g",
            "$18$ g"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La quantité d'eau formée égale celle de l'ester, soit $0{,}67 \\times 0{,}15$ mol ; multipliée par $18$ g par mole, elle donne $1{,}81$ g."
        },
        {
          "id": "premiere_c_chimie_l07_esterification_hydrolyse_p06_relier",
          "type": "match",
          "prompt": "Améliorer le rendement (exemple : 5 mol d'eau et 1 mol de butanoate d'éthyle donnent 0,7 mol d'acide) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Réactif en excès",
              "right": "Améliore le rendement"
            },
            {
              "left": "Enlever l'eau formée",
              "right": "Empêche la réaction inverse"
            },
            {
              "left": "Acide sulfurique",
              "right": "Accélère, sans changer le rendement"
            },
            {
              "left": "Rendement de l'hydrolyse avec excès d'eau",
              "right": "70 %"
            }
          ],
          "explanation": "Pour améliorer le rendement : mettre un réactif en excès, ou empêcher la réaction inverse en enlevant l'eau ou en distillant l'ester. L'acide sulfurique est un catalyseur : il accélère sans changer le rendement. Avec 5 mol d'eau : $\\frac{0{,}7}{1} = 70$ % au lieu de 33 %. Le butanoate d'éthyle est $\\mathrm{C_6H_{12}O_2}$."
        }
      ]
    }
  ]
};
