import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Leçon 3 : Les amines » (format v2 : mini-leçons de 5 à 8 étapes).
// Source : https://lyc.ecole-ci.org/course/view.php?id=1314
export const CHIMIE_TLE_CD_L03_AMINES: CurriculumChapter = {
  "id": "terminale_c_chimie_l03_amines",
  "subjectId": "physique_chimie",
  "gradeLevel": "terminale_c",
  "alsoForGrades": [
    "terminale_d"
  ],
  "order": 3,
  "title": "Leçon 3 : Les amines",
  "summary": "On définit les amines à partir de l'ammoniac, on les classe en amines primaires, secondaires et tertiaires, on apprend à les nommer, puis on explique leurs deux propriétés : le caractère basique et le caractère nucléophile.",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=1314",
  "points": [
    {
      "id": "terminale_c_chimie_l03_amines_p01",
      "order": 1,
      "title": "Définition d'une amine",
      "summary": "Une amine dérive de l'ammoniac par remplacement d'hydrogènes par des groupements alkyles ou aryles.",
      "conceptExplanation": "Une amine résulte du remplacement d'un ou plusieurs atomes d'hydrogène dans la molécule d'ammoniac (NH₃) par un ou plusieurs groupements alkyles ou aryles.\nLes amines saturées ont pour formule brute générale $\\mathrm{C_nH_{2n+3}N}$, où n est le nombre d'atomes de carbone.\nExemples : CH₃–NH₂ et CH₃–NH–CH₃ sont des amines ; CH₃–CH₂–OH, un alcool, ne l'est pas.",
      "keyRule": "Une amine contient toujours un atome d'azote lié à des groupements alkyles (ou aryles) et à des hydrogènes : c'est un dérivé de l'ammoniac.",
      "formulas": [
        {
          "name": "Formule brute générale des amines saturées",
          "formula": "\\mathrm{C_nH_{2n+3}N}",
          "note": "n est le nombre d'atomes de carbone."
        }
      ],
      "workedExample": {
        "title": "Repérer les amines",
        "statement": "Parmi les formules CH₃–NH₂, CH₃–CH₃, CH₃–NH–CH₃, CH₃–CH₂–CH₃, CH₃–CH₂–OH et CH₃–CO–CH₃, lesquelles sont celles d'amines ?",
        "methodSteps": [
          "On cherche les formules qui contiennent un atome d'azote lié à des groupements alkyles : CH₃–NH₂ et CH₃–NH–CH₃.",
          "CH₃–CH₃ et CH₃–CH₂–CH₃ sont des alcanes, CH₃–CH₂–OH est un alcool et CH₃–CO–CH₃ une cétone."
        ],
        "conclusion": "Une amine contient un atome d'azote lié à des groupements carbonés : CH₃–NH₂ et CH₃–NH–CH₃ sont des amines ; les autres composés ne contiennent pas d'azote."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Une amine dérive de l'ammoniac",
          "stepTheme": "Une amine dérive de l'ammoniac",
          "stepBadge": "Une amine dérive de l'ammoniac",
          "paragraphText": "• Amine : composé obtenu en remplaçant un ou plusieurs atomes d'hydrogène de l'ammoniac NH₃ par un ou plusieurs groupements alkyles ou aryles.\nL'atome d'azote est l'atome caractéristique de la famille.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p01_q1",
            "type": "mcq",
            "prompt": "Une amine résulte du remplacement, dans la molécule d'ammoniac, d'un ou plusieurs atomes d'hydrogène par :",
            "options": [
              "Des groupements alkyles ou aryles",
              "Des atomes d'oxygène",
              "Des groupes hydroxyle",
              "Des atomes de chlore"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Une amine dérive de l'ammoniac NH₃ : un ou plusieurs H sont remplacés par des groupements alkyles ou aryles."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "La formule brute générale des amines saturées",
          "stepTheme": "La formule brute générale des amines saturées",
          "stepBadge": "La formule brute générale des amines saturées",
          "paragraphText": "Les amines saturées ont pour formule brute générale $\\mathrm{C_nH_{2n+3}N}$.\nPar exemple, l'amine saturée à 3 carbones a pour formule $\\mathrm{C_3H_9N}$.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p01_q2",
            "type": "mcq",
            "prompt": "Quelle est la formule brute générale d'une amine saturée comportant n atomes de carbone ?",
            "options": [
              "$\\mathrm{C_nH_{2n+2}O}$",
              "$\\mathrm{C_nH_{2n}O}$",
              "$\\mathrm{C_nH_{2n+3}N}$",
              "$\\mathrm{C_nH_{2n+1}N}$"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Une amine saturée à n carbones a pour formule brute CnH₂ₙ₊₃N."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "Deux amines simples",
          "stepTheme": "Deux amines simples",
          "stepBadge": "Deux amines simples",
          "paragraphText": "CH₃–NH₂ est l'amine la plus simple : un groupement méthyle a remplacé un hydrogène de l'ammoniac.\nCH₃–NH–CH₃ est une amine où deux hydrogènes ont été remplacés par deux méthyles.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p01_q3",
            "type": "mcq",
            "prompt": "Le composé CH₃–NH–CH₃ est :",
            "options": [
              "Un alcool",
              "Une amine",
              "Un alcane",
              "Une cétone"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Il contient un atome d'azote lié à deux groupements méthyle et dérive de l'ammoniac : c'est une amine."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Ne pas confondre amine et amide ou alcool",
          "stepTheme": "Ne pas confondre amine et amide ou alcool",
          "stepBadge": "Ne pas confondre amine et amide ou alcool",
          "paragraphText": "Piège : CH₃–CH₂–OH contient de l'oxygène et un –OH, c'est un alcool, pas une amine.\nSans atome d'azote dans la formule, il ne peut pas s'agir d'une amine.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p01_q4",
            "type": "mcq",
            "prompt": "Parmi les composés suivants, lequel n'est pas une amine ?",
            "options": [
              "CH₃–NH₂",
              "CH₃–NH–CH₃",
              "C₂H₅–NH₂",
              "CH₃–CH₂–OH"
            ],
            "correctAnswerIndex": 3,
            "explanation": "CH₃–CH₂–OH est l'éthanol, un alcool : il ne contient pas d'azote."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "L'azote, atome clé des amines",
          "stepTheme": "L'azote, atome clé des amines",
          "stepBadge": "L'azote, atome clé des amines",
          "paragraphText": "Les engrais sont essentiellement composés d'azote, de phosphore et de potassium.\nC'est la structure électronique de l'azote, avec son doublet non liant, qui confère aux amines leurs propriétés particulières.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p01_q5",
            "type": "mcq",
            "prompt": "Les propriétés particulières des amines viennent de la structure électronique de quel atome ?",
            "options": [
              "L'atome d'oxygène",
              "L'atome de carbone",
              "L'atome d'azote",
              "L'atome d'hydrogène"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le doublet non liant de l'atome d'azote explique les propriétés des amines."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "Vérifier une formule brute d'amine",
          "stepTheme": "Vérifier une formule brute d'amine",
          "stepBadge": "Vérifier une formule brute d'amine",
          "paragraphText": "Méthode : une formule proposée est celle d'une amine saturée si elle s'écrit $\\mathrm{C_nH_{2n+3}N}$.\nPour $\\mathrm{C_4H_{11}N}$, on vérifie : 2 × 4 + 3 = 11 hydrogènes, c'est cohérent.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p01_q6",
            "type": "mcq",
            "prompt": "Quelle formule peut être celle d'une amine saturée ?",
            "options": [
              "$\\mathrm{C_4H_{11}N}$",
              "$\\mathrm{C_4H_{10}N}$",
              "$\\mathrm{C_4H_9N}$",
              "$\\mathrm{C_4H_{12}N}$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Pour n = 4, la formule générale CnH₂ₙ₊₃N donne C₄H₁₁N (2 × 4 + 3 = 11 hydrogènes)."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les idées des amines",
          "stepTheme": "Retenir : relier les idées des amines",
          "stepBadge": "Retenir : relier les idées des amines",
          "paragraphText": "Les amines sont des dérivés de l'ammoniac.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p01_relier",
            "type": "match",
            "prompt": "Les amines : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Amine",
                "right": "NH₃ dont des H sont remplacés par des alkyles"
              },
              {
                "left": "Formule brute des amines saturées",
                "right": "CₙH₂ₙ₊₃N"
              },
              {
                "left": "Amine la plus simple",
                "right": "CH₃–NH₂"
              },
              {
                "left": "CH₃–CH₂–OH",
                "right": "Un alcool, pas une amine"
              }
            ],
            "explanation": "Une amine s'obtient en remplaçant un ou plusieurs H de l'ammoniac par des groupements alkyles ; une amine saturée a la formule CₙH₂ₙ₊₃N. La plus simple est la méthylamine CH₃–NH₂. Sans azote, ce n'est pas une amine : CH₃–CH₂–OH est un alcool."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_chimie_l03_amines_p01_q1",
          "type": "mcq",
          "prompt": "Une amine résulte du remplacement, dans la molécule d'ammoniac, d'un ou plusieurs atomes d'hydrogène par :",
          "options": [
            "Des groupements alkyles ou aryles",
            "Des atomes d'oxygène",
            "Des groupes hydroxyle",
            "Des atomes de chlore"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Une amine dérive de l'ammoniac NH₃ : un ou plusieurs H sont remplacés par des groupements alkyles ou aryles."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p01_q2",
          "type": "mcq",
          "prompt": "Quelle est la formule brute générale d'une amine saturée comportant n atomes de carbone ?",
          "options": [
            "$\\mathrm{C_nH_{2n+2}O}$",
            "$\\mathrm{C_nH_{2n}O}$",
            "$\\mathrm{C_nH_{2n+3}N}$",
            "$\\mathrm{C_nH_{2n+1}N}$"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Une amine saturée à n carbones a pour formule brute CnH₂ₙ₊₃N."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p01_q3",
          "type": "mcq",
          "prompt": "Le composé CH₃–NH–CH₃ est :",
          "options": [
            "Un alcool",
            "Une amine",
            "Un alcane",
            "Une cétone"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Il contient un atome d'azote lié à deux groupements méthyle et dérive de l'ammoniac : c'est une amine."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p01_q4",
          "type": "mcq",
          "prompt": "Parmi les composés suivants, lequel n'est pas une amine ?",
          "options": [
            "CH₃–NH₂",
            "CH₃–NH–CH₃",
            "C₂H₅–NH₂",
            "CH₃–CH₂–OH"
          ],
          "correctAnswerIndex": 3,
          "explanation": "CH₃–CH₂–OH est l'éthanol, un alcool : il ne contient pas d'azote."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p01_q5",
          "type": "mcq",
          "prompt": "Les propriétés particulières des amines viennent de la structure électronique de quel atome ?",
          "options": [
            "L'atome d'oxygène",
            "L'atome de carbone",
            "L'atome d'azote",
            "L'atome d'hydrogène"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le doublet non liant de l'atome d'azote explique les propriétés des amines."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p01_q6",
          "type": "mcq",
          "prompt": "Quelle formule peut être celle d'une amine saturée ?",
          "options": [
            "$\\mathrm{C_4H_{11}N}$",
            "$\\mathrm{C_4H_{10}N}$",
            "$\\mathrm{C_4H_9N}$",
            "$\\mathrm{C_4H_{12}N}$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Pour n = 4, la formule générale CnH₂ₙ₊₃N donne C₄H₁₁N (2 × 4 + 3 = 11 hydrogènes)."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p01_relier",
          "type": "match",
          "prompt": "Les amines : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Amine",
              "right": "NH₃ dont des H sont remplacés par des alkyles"
            },
            {
              "left": "Formule brute des amines saturées",
              "right": "CₙH₂ₙ₊₃N"
            },
            {
              "left": "Amine la plus simple",
              "right": "CH₃–NH₂"
            },
            {
              "left": "CH₃–CH₂–OH",
              "right": "Un alcool, pas une amine"
            }
          ],
          "explanation": "Une amine s'obtient en remplaçant un ou plusieurs H de l'ammoniac par des groupements alkyles ; une amine saturée a la formule CₙH₂ₙ₊₃N. La plus simple est la méthylamine CH₃–NH₂. Sans azote, ce n'est pas une amine : CH₃–CH₂–OH est un alcool."
        }
      ]
    },
    {
      "id": "terminale_c_chimie_l03_amines_p02",
      "order": 2,
      "title": "Les trois classes d'amine",
      "summary": "Primaire, secondaire ou tertiaire selon le nombre de groupements alkyles liés à l'azote.",
      "conceptExplanation": "Les amines se répartissent en trois classes, selon le nombre de groupements alkyles ou aryles liés à l'atome d'azote.\nUne amine primaire s'écrit R–NH₂ : un seul groupement est lié à l'azote, qui garde deux hydrogènes.\nUne amine secondaire s'écrit R₁–NH–R₂ : deux groupements et un hydrogène sur l'azote.\nUne amine tertiaire s'écrit R₁–N–R₂ avec un troisième groupement R₃ : l'azote ne porte plus d'hydrogène.",
      "keyRule": "On compte les groupements liés à l'azote : 1 → primaire, 2 → secondaire, 3 → tertiaire.",
      "formulas": [
        {
          "name": "Amine primaire",
          "formula": "\\mathrm{R-NH_2}",
          "note": "Un seul groupement alkyle lié à l'azote."
        },
        {
          "name": "Amine secondaire",
          "formula": "\\mathrm{R_1-NH-R_2}",
          "note": "Deux groupements alkyles liés à l'azote."
        },
        {
          "name": "Amine tertiaire",
          "formula": "\\mathrm{R_1R_2R_3N}",
          "note": "Trois groupements alkyles liés à l'azote."
        }
      ],
      "workedExample": {
        "title": "Classer des amines",
        "statement": "Indique la classe de : a) CH₃–NH–CH₃ ; b) CH₃–N(CH₃)–CH₂–CH₃ ; c) CH₃–NH–CH₂–CH₃ ; d) CH₃–NH₂.",
        "methodSteps": [
          "a) L'azote porte deux groupements méthyle : amine secondaire.",
          "b) L'azote porte trois groupements (deux méthyles et un éthyle) : amine tertiaire.",
          "c) L'azote porte un méthyle et un éthyle : amine secondaire.",
          "d) L'azote porte un seul groupement méthyle : amine primaire."
        ],
        "conclusion": "a) L'azote porte deux groupes carbonés : secondaire. b) Trois groupes : tertiaire. c) Deux groupes : secondaire. d) Un seul groupe : primaire."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Amine primaire",
          "stepTheme": "Amine primaire",
          "stepBadge": "Amine primaire",
          "paragraphText": "• Amine primaire : un seul groupement alkyle est lié à l'atome d'azote, qui porte encore deux atomes d'hydrogène.\nFormule générale : R–NH₂, comme CH₃–NH₂.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p02_q1",
            "type": "mcq",
            "prompt": "Une amine primaire est caractérisée par la formule générale :",
            "options": [
              "R–NH₂",
              "R₁–NH–R₂",
              "R₁R₂R₃N",
              "R–OH"
            ],
            "correctAnswerIndex": 0,
            "explanation": "L'amine primaire s'écrit R–NH₂ : un seul groupement lié à l'azote."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "Amine secondaire",
          "stepTheme": "Amine secondaire",
          "stepBadge": "Amine secondaire",
          "paragraphText": "• Amine secondaire : deux groupements alkyles sont liés à l'atome d'azote, qui porte encore un atome d'hydrogène.\nFormule générale : R₁–NH–R₂, comme CH₃–NH–CH₃.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p02_q2",
            "type": "mcq",
            "prompt": "CH₃–NH–CH₂–CH₃ est une amine :",
            "options": [
              "Primaire",
              "Secondaire",
              "Tertiaire",
              "Ce n'est pas une amine"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L'azote porte deux groupements (un méthyle et un éthyle) et un hydrogène : c'est une amine secondaire."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "Amine tertiaire",
          "stepTheme": "Amine tertiaire",
          "stepBadge": "Amine tertiaire",
          "paragraphText": "• Amine tertiaire : trois groupements alkyles sont liés à l'atome d'azote, qui ne porte plus aucun atome d'hydrogène.\nExemple de l'activité : CH₃–N(CH₃)–CH₂–CH₃.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p02_q3",
            "type": "mcq",
            "prompt": "Dans une amine tertiaire, l'atome d'azote est lié à :",
            "options": [
              "Un seul groupement alkyle",
              "Deux groupements alkyles et un hydrogène",
              "Trois groupements alkyles, sans hydrogène",
              "Un atome d'oxygène"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Trois groupements alkyles remplacent les trois hydrogènes de l'ammoniac : il n'en reste aucun sur l'azote."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "methode",
          "stepTitle": "Compter les groupements sur l'azote",
          "stepTheme": "Compter les groupements sur l'azote",
          "stepBadge": "Compter les groupements sur l'azote",
          "paragraphText": "Méthode : repérer l'atome d'azote, puis compter les groupements carbone qui lui sont directement liés.\nNe pas compter les hydrogènes : ce sont les groupements alkyles qui décident de la classe.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p02_q4",
            "type": "mcq",
            "prompt": "Pour déterminer la classe d'une amine, on compte :",
            "options": [
              "Les atomes d'hydrogène de la molécule",
              "Les atomes de carbone de la chaîne la plus longue",
              "Les groupements alkyles directement liés à l'atome d'azote",
              "Les atomes d'azote de la molécule"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La classe dépend du nombre de groupements alkyles (ou aryles) liés à l'azote : 1, 2 ou 3."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Une amine tertiaire peut avoir de courtes chaînes",
          "stepTheme": "Une amine tertiaire peut avoir de courtes chaînes",
          "stepBadge": "Une amine tertiaire peut avoir de courtes chaînes",
          "paragraphText": "Piège : « tertiaire » ne décrit pas la taille des chaînes mais le nombre de groupements sur l'azote.\nLa triméthylamine, N(CH₃)₃, est tertiaire avec seulement trois carbones au total.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p02_q5",
            "type": "mcq",
            "prompt": "Le composé N(CH₃)₃, dont l'azote porte trois groupements méthyle, est :",
            "options": [
              "Une amine primaire",
              "Une amine secondaire",
              "Un ammoniac non substitué",
              "Une amine tertiaire"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Trois groupements alkyles sur l'azote : c'est une amine tertiaire, même si les groupements sont courts."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Les classes des isomères de C₄H₁₁N",
          "stepTheme": "Les classes des isomères de C₄H₁₁N",
          "stepBadge": "Les classes des isomères de C₄H₁₁N",
          "paragraphText": "La formule C₄H₁₁N correspond à plusieurs amines isomères, que l'on peut classer.\nOn trouve quatre amines primaires, deux secondaires (dont la diéthylamine) et une tertiaire (la N,N-diméthyléthylamine).",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p02_q6",
            "type": "mcq",
            "prompt": "La diéthylamine (C₂H₅)₂NH, isomère de formule C₄H₁₁N, est une amine :",
            "options": [
              "Secondaire",
              "Primaire",
              "Tertiaire",
              "Quaternaire"
            ],
            "correctAnswerIndex": 0,
            "explanation": "L'azote de la diéthylamine porte deux groupements éthyle et un hydrogène : c'est une amine secondaire."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les classes d'amine",
          "stepTheme": "Retenir : relier les classes d'amine",
          "stepBadge": "Retenir : relier les classes d'amine",
          "paragraphText": "La classe d'une amine se lit sur son atome d'azote.\nAvant de continuer, vérifie que tu sais relier chaque cas à la bonne classe, de tête.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p02_relier",
            "type": "match",
            "prompt": "Classes d'amine : relie chaque cas à la classe correspondante.",
            "pairs": [
              {
                "left": "Azote lié à 1 groupement alkyle",
                "right": "Amine primaire"
              },
              {
                "left": "Azote lié à 2 groupements alkyles",
                "right": "Amine secondaire"
              },
              {
                "left": "Azote lié à 3 groupements alkyles",
                "right": "Amine tertiaire"
              },
              {
                "left": "N(CH₃)₃",
                "right": "Amine tertiaire malgré ses chaînes courtes"
              }
            ],
            "explanation": "On compte les groupements carbonés liés directement à l'azote : 1 → primaire (R–NH₂), 2 → secondaire (R₁–NH–R₂), 3 → tertiaire (R₁R₂R₃N). La longueur des chaînes ne compte pas : la triméthylamine N(CH₃)₃ est tertiaire."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_chimie_l03_amines_p02_q1",
          "type": "mcq",
          "prompt": "Une amine primaire est caractérisée par la formule générale :",
          "options": [
            "R–NH₂",
            "R₁–NH–R₂",
            "R₁R₂R₃N",
            "R–OH"
          ],
          "correctAnswerIndex": 0,
          "explanation": "L'amine primaire s'écrit R–NH₂ : un seul groupement lié à l'azote."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p02_q2",
          "type": "mcq",
          "prompt": "CH₃–NH–CH₂–CH₃ est une amine :",
          "options": [
            "Primaire",
            "Secondaire",
            "Tertiaire",
            "Ce n'est pas une amine"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L'azote porte deux groupements (un méthyle et un éthyle) et un hydrogène : c'est une amine secondaire."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p02_q3",
          "type": "mcq",
          "prompt": "Dans une amine tertiaire, l'atome d'azote est lié à :",
          "options": [
            "Un seul groupement alkyle",
            "Deux groupements alkyles et un hydrogène",
            "Trois groupements alkyles, sans hydrogène",
            "Un atome d'oxygène"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Trois groupements alkyles remplacent les trois hydrogènes de l'ammoniac : il n'en reste aucun sur l'azote."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p02_q4",
          "type": "mcq",
          "prompt": "Pour déterminer la classe d'une amine, on compte :",
          "options": [
            "Les atomes d'hydrogène de la molécule",
            "Les atomes de carbone de la chaîne la plus longue",
            "Les groupements alkyles directement liés à l'atome d'azote",
            "Les atomes d'azote de la molécule"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La classe dépend du nombre de groupements alkyles (ou aryles) liés à l'azote : 1, 2 ou 3."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p02_q5",
          "type": "mcq",
          "prompt": "Le composé N(CH₃)₃, dont l'azote porte trois groupements méthyle, est :",
          "options": [
            "Une amine primaire",
            "Une amine secondaire",
            "Un ammoniac non substitué",
            "Une amine tertiaire"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Trois groupements alkyles sur l'azote : c'est une amine tertiaire, même si les groupements sont courts."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p02_q6",
          "type": "mcq",
          "prompt": "La diéthylamine (C₂H₅)₂NH, isomère de formule C₄H₁₁N, est une amine :",
          "options": [
            "Secondaire",
            "Primaire",
            "Tertiaire",
            "Quaternaire"
          ],
          "correctAnswerIndex": 0,
          "explanation": "L'azote de la diéthylamine porte deux groupements éthyle et un hydrogène : c'est une amine secondaire."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p02_relier",
          "type": "match",
          "prompt": "Classes d'amine : relie chaque cas à la classe correspondante.",
          "pairs": [
            {
              "left": "Azote lié à 1 groupement alkyle",
              "right": "Amine primaire"
            },
            {
              "left": "Azote lié à 2 groupements alkyles",
              "right": "Amine secondaire"
            },
            {
              "left": "Azote lié à 3 groupements alkyles",
              "right": "Amine tertiaire"
            },
            {
              "left": "N(CH₃)₃",
              "right": "Amine tertiaire malgré ses chaînes courtes"
            }
          ],
          "explanation": "On compte les groupements carbonés liés directement à l'azote : 1 → primaire (R–NH₂), 2 → secondaire (R₁–NH–R₂), 3 → tertiaire (R₁R₂R₃N). La longueur des chaînes ne compte pas : la triméthylamine N(CH₃)₃ est tertiaire."
        }
      ]
    },
    {
      "id": "terminale_c_chimie_l03_amines_p03",
      "order": 3,
      "title": "Nomenclature des amines",
      "summary": "Deux méthodes : le suffixe « amine » sur l'alcane, ou le nom en alkylamine, avec les préfixes N- et N,N-.",
      "conceptExplanation": "Première méthode : on nomme les amines en remplaçant le « e » final de l'alcane dont elles proviennent par « amine », avec l'indice de position du groupe NH₂ ; l'atome de carbone lié à l'azote porte le numéro 1.\nSi l'amine est secondaire ou tertiaire, on énonce les autres groupes devant le nom, précédés de la lettre N ou des lettres N,N.\nDeuxième méthode : les amines primaires sont nommées en alkylamines (méthylamine pour CH₃–NH₂), et les autres groupes sont aussi précédés de N ou N,N pour les amines secondaires et tertiaires.",
      "keyRule": "La lettre N désigne les groupements portés par l'azote : N- pour un groupement en plus, N,N- pour deux.",
      "formulas": [],
      "workedExample": {
        "title": "Nommer C₂H₅–NH–CH₃ par les deux méthodes",
        "statement": "Donne les deux noms possibles de l'amine C₂H₅–NH–CH₃.",
        "methodSteps": [
          "L'amine est secondaire : l'azote porte un éthyle et un méthyle.",
          "Première méthode : l'alcane de base est l'éthane ; le groupe supplémentaire (méthyle) est énoncé avec N- : N-méthyléthanamine.",
          "Deuxième méthode : on énonce les deux groupements comme alkylamine : N-méthyléthylamine."
        ],
        "conclusion": "Première méthode, avec la chaîne la plus longue comme base : N-méthyléthanamine. Deuxième méthode, avec le suffixe -amine ajouté au nom des groupes : N-méthyléthylamine."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "methode",
          "stepTitle": "Première méthode : le suffixe « amine »",
          "stepTheme": "Première méthode : le suffixe « amine »",
          "stepBadge": "Première méthode : le suffixe « amine »",
          "paragraphText": "On remplace le « e » final du nom de l'alcane par « amine », avec l'indice de position du groupe –NH₂ si besoin.\nL'atome de carbone lié à l'azote porte le numéro 1 : CH₃–NH₂ est la méthanamine.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p03_q1",
            "type": "mcq",
            "prompt": "Par la première méthode, CH₃–NH₂ se nomme :",
            "options": [
              "La méthanamine",
              "La méthylamine uniquement",
              "L'éthanamine",
              "La méthanone"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Par la première méthode, on remplace le « e » final du méthane par « amine » : méthanamine (par la seconde : méthylamine)."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "methode",
          "stepTitle": "Deuxième méthode : les alkylamines",
          "stepTheme": "Deuxième méthode : les alkylamines",
          "stepBadge": "Deuxième méthode : les alkylamines",
          "paragraphText": "Les amines primaires peuvent être nommées en alkylamines : le groupe alkyle lié au groupe –NH₂ suivi de « amine ».\nExemple : CH₃–NH₂ est la méthylamine.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p03_q2",
            "type": "mcq",
            "prompt": "Par la deuxième méthode, CH₃–CH₂–CH₂–NH₂ se nomme :",
            "options": [
              "La propanamine seulement",
              "La propylamine",
              "La N-méthyléthylamine",
              "La triéthylamine"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le groupement lié à –NH₂ est un propyle : en alkylamine, c'est la propylamine (propan-1-amine par la première méthode)."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "Les préfixes N- et N,N-",
          "stepTheme": "Les préfixes N- et N,N-",
          "stepBadge": "Les préfixes N- et N,N-",
          "paragraphText": "Pour une amine secondaire, le groupement supplémentaire porté par l'azote est précédé de la lettre N.\nPour une amine tertiaire, les deux groupements supplémentaires sont précédés des lettres N,N.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p03_q3",
            "type": "mcq",
            "prompt": "Dans le nom d'une amine tertiaire, les groupements supplémentaires portés par l'azote sont précédés de :",
            "options": [
              "La lettre C",
              "Les lettres N,N",
              "L'indice 3",
              "Le mot « ter »"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Les groupes portés par l'azote autres que la chaîne de base sont précédés de N- (amine secondaire) ou N,N- (amine tertiaire)."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "La N,N-diméthyléthanamine",
          "stepTheme": "La N,N-diméthyléthanamine",
          "stepBadge": "La N,N-diméthyléthanamine",
          "paragraphText": "Le composé CH₃–N(CH₃)–CH₂–CH₃ porte sur son azote deux méthyles en plus de l'éthyle.\nIl se nomme N,N-diméthyléthanamine (première méthode) ou N,N-diméthyléthylamine (deuxième méthode).",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p03_q4",
            "type": "mcq",
            "prompt": "Le composé C₂H₅–N(CH₃)₂ se nomme, par la première méthode :",
            "options": [
              "La N-méthyléthanamine",
              "La triméthylamine",
              "La N,N-diméthyléthanamine",
              "La diéthylamine"
            ],
            "correctAnswerIndex": 2,
            "explanation": "L'azote porte un éthyle (chaîne de base) et deux méthyles énoncés avec N,N- : c'est la N,N-diméthyléthanamine."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Le carbone lié à l'azote porte le numéro 1",
          "stepTheme": "Le carbone lié à l'azote porte le numéro 1",
          "stepBadge": "Le carbone lié à l'azote porte le numéro 1",
          "paragraphText": "Piège : numéroter la chaîne d'une amine primaire à partir du mauvais bout.\nRègle : l'atome de carbone lié à l'atome d'azote porte le numéro 1 ; c'est ainsi que CH₃–CH(NH₂)–CH₃ est la propan-2-amine.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p03_q5",
            "type": "mcq",
            "prompt": "Dans le nom d'une amine primaire, le carbone qui porte le numéro 1 est :",
            "options": [
              "Le carbone le plus ramifié",
              "Le carbone lié à l'atome d'azote",
              "Le carbone du milieu de la chaîne",
              "Le carbone le plus éloigné de l'azote"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Règle de nomenclature : l'atome de carbone lié à l'atome d'azote porte le numéro 1."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Nommer une amine secondaire",
          "stepTheme": "Nommer une amine secondaire",
          "stepBadge": "Nommer une amine secondaire",
          "paragraphText": "Exemple : on cherche le nom de CH₃–NH–CH₂–C₂H₅.\nLa plus longue chaîne liée à l'azote (3 carbones) sert de base : c'est la N-méthylpropanamine.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p03_q6",
            "type": "mcq",
            "prompt": "Le composé CH₃–NH–CH₂–CH₂–CH₃ se nomme :",
            "options": [
              "La N-méthylpropanamine",
              "La propylamine",
              "La N,N-diméthyléthanamine",
              "La butanamine"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Chaîne principale propanamine, avec un méthyle sur l'azote énoncé par N- : N-méthylpropanamine."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les règles de nomenclature",
          "stepTheme": "Retenir : relier les règles de nomenclature",
          "stepBadge": "Retenir : relier les règles de nomenclature",
          "paragraphText": "Le nom d'une amine indique sur quels atomes sont fixés les groupements.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p03_relier",
            "type": "match",
            "prompt": "Nomenclature des amines : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Préfixe N-",
                "right": "Un groupement supplémentaire sur l'azote"
              },
              {
                "left": "Préfixe N,N-",
                "right": "Deux groupements supplémentaires sur l'azote"
              },
              {
                "left": "CH₃–N(CH₃)–CH₂–CH₃",
                "right": "N,N-diméthyléthanamine"
              },
              {
                "left": "Carbone lié à l'azote",
                "right": "Porte le numéro 1"
              }
            ],
            "explanation": "On part de la chaîne la plus longue liée à l'azote, dont le carbone lié à N porte le numéro 1. Les autres groupements portés par l'azote sont précédés de N- (un groupement) ou N,N- (deux) : CH₃–N(CH₃)–CH₂–CH₃ est la N,N-diméthyléthanamine."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_chimie_l03_amines_p03_q1",
          "type": "mcq",
          "prompt": "Par la première méthode, CH₃–NH₂ se nomme :",
          "options": [
            "La méthanamine",
            "La méthylamine uniquement",
            "L'éthanamine",
            "La méthanone"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Par la première méthode, on remplace le « e » final du méthane par « amine » : méthanamine (par la seconde : méthylamine)."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p03_q2",
          "type": "mcq",
          "prompt": "Par la deuxième méthode, CH₃–CH₂–CH₂–NH₂ se nomme :",
          "options": [
            "La propanamine seulement",
            "La propylamine",
            "La N-méthyléthylamine",
            "La triéthylamine"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le groupement lié à –NH₂ est un propyle : en alkylamine, c'est la propylamine (propan-1-amine par la première méthode)."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p03_q3",
          "type": "mcq",
          "prompt": "Dans le nom d'une amine tertiaire, les groupements supplémentaires portés par l'azote sont précédés de :",
          "options": [
            "La lettre C",
            "Les lettres N,N",
            "L'indice 3",
            "Le mot « ter »"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Les groupes portés par l'azote autres que la chaîne de base sont précédés de N- (amine secondaire) ou N,N- (amine tertiaire)."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p03_q4",
          "type": "mcq",
          "prompt": "Le composé C₂H₅–N(CH₃)₂ se nomme, par la première méthode :",
          "options": [
            "La N-méthyléthanamine",
            "La triméthylamine",
            "La N,N-diméthyléthanamine",
            "La diéthylamine"
          ],
          "correctAnswerIndex": 2,
          "explanation": "L'azote porte un éthyle (chaîne de base) et deux méthyles énoncés avec N,N- : c'est la N,N-diméthyléthanamine."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p03_q5",
          "type": "mcq",
          "prompt": "Dans le nom d'une amine primaire, le carbone qui porte le numéro 1 est :",
          "options": [
            "Le carbone le plus ramifié",
            "Le carbone lié à l'atome d'azote",
            "Le carbone du milieu de la chaîne",
            "Le carbone le plus éloigné de l'azote"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Règle de nomenclature : l'atome de carbone lié à l'atome d'azote porte le numéro 1."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p03_q6",
          "type": "mcq",
          "prompt": "Le composé CH₃–NH–CH₂–CH₂–CH₃ se nomme :",
          "options": [
            "La N-méthylpropanamine",
            "La propylamine",
            "La N,N-diméthyléthanamine",
            "La butanamine"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Chaîne principale propanamine, avec un méthyle sur l'azote énoncé par N- : N-méthylpropanamine."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p03_relier",
          "type": "match",
          "prompt": "Nomenclature des amines : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Préfixe N-",
              "right": "Un groupement supplémentaire sur l'azote"
            },
            {
              "left": "Préfixe N,N-",
              "right": "Deux groupements supplémentaires sur l'azote"
            },
            {
              "left": "CH₃–N(CH₃)–CH₂–CH₃",
              "right": "N,N-diméthyléthanamine"
            },
            {
              "left": "Carbone lié à l'azote",
              "right": "Porte le numéro 1"
            }
          ],
          "explanation": "On part de la chaîne la plus longue liée à l'azote, dont le carbone lié à N porte le numéro 1. Les autres groupements portés par l'azote sont précédés de N- (un groupement) ou N,N- (deux) : CH₃–N(CH₃)–CH₂–CH₃ est la N,N-diméthyléthanamine."
        }
      ]
    },
    {
      "id": "terminale_c_chimie_l03_amines_p04",
      "order": 4,
      "title": "Le caractère basique des amines",
      "summary": "Les amines sont des bases faibles grâce au doublet non liant de l'azote.",
      "conceptExplanation": "Les amines sont des bases faibles, du fait du doublet non liant porté par l'atome d'azote.\nCe doublet peut capter un proton de l'eau : l'amine réagit avec l'eau selon un équilibre, en donnant un ion alkylammonium et des ions hydroxyde.\nC'est ce caractère basique qu'on met en évidence par la réaction d'une amine avec l'eau.",
      "keyRule": "Doublet non liant de l'azote → l'amine capte un proton : c'est une base faible.",
      "formulas": [
        {
          "name": "Réaction d'une amine primaire avec l'eau",
          "formula": "\\mathrm{R-NH_2 + H_2O \\rightleftharpoons R-NH_3^+ + OH^-}",
          "note": "Équilibre : l'amine est une base faible."
        },
        {
          "name": "Réaction de la méthylamine avec l'eau",
          "formula": "\\mathrm{CH_3-NH_2 + H_2O \\rightleftharpoons CH_3-NH_3^+ + OH^-}",
          "note": "Équation de la réaction de la méthylamine avec l'eau."
        }
      ],
      "workedExample": {
        "title": "Équation de la méthylamine avec l'eau",
        "statement": "Écris l'équation-bilan de la réaction de la méthylamine avec l'eau.",
        "methodSteps": [
          "La méthylamine capte un proton de l'eau grâce au doublet non liant de son azote.",
          "Elle se transforme en ion méthylammonium CH₃–NH₃⁺.",
          "L'eau, qui a cédé un proton, devient un ion hydroxyde OH⁻ ; la réaction est un équilibre."
        ],
        "conclusion": "L'azote capte un proton de l'eau : CH₃–NH₂ + H₂O ⇌ CH₃–NH₃⁺ + OH⁻ (équilibre, car c'est une base faible)."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Le doublet non liant de l'azote",
          "stepTheme": "Le doublet non liant de l'azote",
          "stepBadge": "Le doublet non liant de l'azote",
          "paragraphText": "• Doublet non liant : paire d'électrons de l'atome d'azote qui n'est engagée dans aucune liaison.\nC'est lui qui explique à la fois le caractère basique et le caractère nucléophile des amines.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p04_q1",
            "type": "mcq",
            "prompt": "Le caractère basique des amines est dû :",
            "options": [
              "Au doublet non liant de l'atome d'azote",
              "À la présence d'un groupe carbonyle",
              "À la longueur de la chaîne carbonée",
              "À la présence de l'oxygène"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Les amines sont des bases faibles grâce au doublet non liant de l'atome d'azote, qui capte un proton."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Des bases faibles",
          "stepTheme": "Des bases faibles",
          "stepBadge": "Des bases faibles",
          "paragraphText": "Les amines sont des bases faibles : leur réaction avec l'eau est un équilibre, symbolisé par la double flèche ⇌.\nElles ne transforment donc qu'une partie des molécules d'eau en ions hydroxyde.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p04_q2",
            "type": "mcq",
            "prompt": "Les amines sont des bases :",
            "options": [
              "Fortes, comme la soude",
              "Faibles",
              "Inexistantes : elles sont neutres",
              "Elles sont acides"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Les amines sont des bases faibles : leur réaction avec l'eau est un équilibre (double flèche)."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "La réaction avec l'eau produit des ions hydroxyde",
          "stepTheme": "La réaction avec l'eau produit des ions hydroxyde",
          "stepBadge": "La réaction avec l'eau produit des ions hydroxyde",
          "paragraphText": "Quand une amine réagit avec l'eau, il se forme des ions hydroxyde OH⁻ : la solution devient basique.\nL'amine devient en même temps un ion alkylammonium, par exemple CH₃–NH₃⁺ pour la méthylamine.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p04_q3",
            "type": "mcq",
            "prompt": "La réaction d'une amine avec l'eau produit notamment :",
            "options": [
              "Des ions oxonium H₃O⁺",
              "Du dioxyde de carbone",
              "Des ions hydroxyde OH⁻",
              "Du dihydrogène"
            ],
            "correctAnswerIndex": 2,
            "explanation": "R–NH₂ + H₂O ⇌ R–NH₃⁺ + OH⁻ : la formation d'ions OH⁻ est la marque du caractère basique."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Basique ne veut pas dire base forte",
          "stepTheme": "Basique ne veut pas dire base forte",
          "stepBadge": "Basique ne veut pas dire base forte",
          "paragraphText": "Piège : écrire la réaction d'une amine avec l'eau avec une flèche simple, comme si elle était totale.\nOn utilise la double flèche d'équilibre : la réaction est limitée, les amines sont des bases faibles.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p04_q4",
            "type": "mcq",
            "prompt": "Dans l'équation de la réaction d'une amine avec l'eau, on utilise :",
            "options": [
              "Une flèche simple, car la réaction est totale",
              "Aucune flèche",
              "Une flèche de combustion",
              "Une double flèche, car c'est un équilibre"
            ],
            "correctAnswerIndex": 3,
            "explanation": "La double flèche traduit l'équilibre d'une base faible avec l'eau."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "La N-méthyléthylamine dans l'eau",
          "stepTheme": "La N-méthyléthylamine dans l'eau",
          "stepBadge": "La N-méthyléthylamine dans l'eau",
          "paragraphText": "Exemple : l'amine secondaire C₂H₅–NH–CH₃ réagit avec l'eau.\nOn écrit l'équilibre C₂H₅–NH–CH₃ + H₂O ⇌ C₂H₅–NH₂⁺–CH₃ + OH⁻ : la propriété mise en évidence est la propriété basique.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p04_q5",
            "type": "mcq",
            "prompt": "La réaction d'une amine avec l'eau met en évidence :",
            "options": [
              "Sa propriété basique",
              "Sa propriété nucléophile",
              "Son caractère réducteur",
              "Son caractère d'oxydant"
            ],
            "correctAnswerIndex": 0,
            "explanation": "L'action d'une amine sur l'eau produit des ions OH⁻ : elle révèle sa propriété basique."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "Écrire l'équation d'une amine avec l'eau",
          "stepTheme": "Écrire l'équation d'une amine avec l'eau",
          "stepBadge": "Écrire l'équation d'une amine avec l'eau",
          "paragraphText": "Méthode : ajouter H⁺ (le proton capté) sur l'azote de l'amine, et OH⁻ comme second produit, avec une double flèche.\nPour l'éthylamine : C₂H₅–NH₂ + H₂O ⇌ C₂H₅–NH₃⁺ + OH⁻.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p04_q6",
            "type": "mcq",
            "prompt": "Quand la méthylamine réagit avec l'eau, elle se transforme en :",
            "options": [
              "Ion méthylammonium CH₃–NH₃⁺",
              "Méthanol CH₃–OH",
              "Ion méthanoate",
              "Méthane CH₄"
            ],
            "correctAnswerIndex": 0,
            "explanation": "L'azote capte un proton : CH₃–NH₂ devient l'ion méthylammonium CH₃–NH₃⁺."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les idées du caractère basique",
          "stepTheme": "Retenir : relier les idées du caractère basique",
          "stepBadge": "Retenir : relier les idées du caractère basique",
          "paragraphText": "Les amines sont des bases, grâce à leur atome d'azote.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p04_relier",
            "type": "match",
            "prompt": "Caractère basique des amines : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Doublet non liant de l'azote",
                "right": "Capte un proton H⁺"
              },
              {
                "left": "Force de la base",
                "right": "Base faible"
              },
              {
                "left": "Ions formés dans l'eau",
                "right": "R–NH₃⁺ et OH⁻"
              },
              {
                "left": "Flèche de l'équation avec l'eau",
                "right": "Double flèche ⇌"
              }
            ],
            "explanation": "Grâce au doublet non liant de l'azote, l'amine capte un proton : R–NH₂ + H₂O ⇌ R–NH₃⁺ + OH⁻. La réaction est limitée : les amines sont des bases faibles, et l'on écrit une double flèche."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_chimie_l03_amines_p04_q1",
          "type": "mcq",
          "prompt": "Le caractère basique des amines est dû :",
          "options": [
            "Au doublet non liant de l'atome d'azote",
            "À la présence d'un groupe carbonyle",
            "À la longueur de la chaîne carbonée",
            "À la présence de l'oxygène"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Les amines sont des bases faibles grâce au doublet non liant de l'atome d'azote, qui capte un proton."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p04_q2",
          "type": "mcq",
          "prompt": "Les amines sont des bases :",
          "options": [
            "Fortes, comme la soude",
            "Faibles",
            "Inexistantes : elles sont neutres",
            "Elles sont acides"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Les amines sont des bases faibles : leur réaction avec l'eau est un équilibre (double flèche)."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p04_q3",
          "type": "mcq",
          "prompt": "La réaction d'une amine avec l'eau produit notamment :",
          "options": [
            "Des ions oxonium H₃O⁺",
            "Du dioxyde de carbone",
            "Des ions hydroxyde OH⁻",
            "Du dihydrogène"
          ],
          "correctAnswerIndex": 2,
          "explanation": "R–NH₂ + H₂O ⇌ R–NH₃⁺ + OH⁻ : la formation d'ions OH⁻ est la marque du caractère basique."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p04_q4",
          "type": "mcq",
          "prompt": "Dans l'équation de la réaction d'une amine avec l'eau, on utilise :",
          "options": [
            "Une flèche simple, car la réaction est totale",
            "Aucune flèche",
            "Une flèche de combustion",
            "Une double flèche, car c'est un équilibre"
          ],
          "correctAnswerIndex": 3,
          "explanation": "La double flèche traduit l'équilibre d'une base faible avec l'eau."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p04_q5",
          "type": "mcq",
          "prompt": "La réaction d'une amine avec l'eau met en évidence :",
          "options": [
            "Sa propriété basique",
            "Sa propriété nucléophile",
            "Son caractère réducteur",
            "Son caractère d'oxydant"
          ],
          "correctAnswerIndex": 0,
          "explanation": "L'action d'une amine sur l'eau produit des ions OH⁻ : elle révèle sa propriété basique."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p04_q6",
          "type": "mcq",
          "prompt": "Quand la méthylamine réagit avec l'eau, elle se transforme en :",
          "options": [
            "Ion méthylammonium CH₃–NH₃⁺",
            "Méthanol CH₃–OH",
            "Ion méthanoate",
            "Méthane CH₄"
          ],
          "correctAnswerIndex": 0,
          "explanation": "L'azote capte un proton : CH₃–NH₂ devient l'ion méthylammonium CH₃–NH₃⁺."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p04_relier",
          "type": "match",
          "prompt": "Caractère basique des amines : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Doublet non liant de l'azote",
              "right": "Capte un proton H⁺"
            },
            {
              "left": "Force de la base",
              "right": "Base faible"
            },
            {
              "left": "Ions formés dans l'eau",
              "right": "R–NH₃⁺ et OH⁻"
            },
            {
              "left": "Flèche de l'équation avec l'eau",
              "right": "Double flèche ⇌"
            }
          ],
          "explanation": "Grâce au doublet non liant de l'azote, l'amine capte un proton : R–NH₂ + H₂O ⇌ R–NH₃⁺ + OH⁻. La réaction est limitée : les amines sont des bases faibles, et l'on écrit une double flèche."
        }
      ]
    },
    {
      "id": "terminale_c_chimie_l03_amines_p05",
      "order": 5,
      "title": "Le caractère nucléophile : la réaction d'Hofmann",
      "summary": "L'alkylation des amines par les dérivés halogénés, jusqu'au sel d'ammonium quaternaire.",
      "conceptExplanation": "Le doublet non liant de l'azote confère aussi aux amines un caractère nucléophile.\nDans la réaction d'Hofmann (alkylation des amines), l'azote, centre nucléophile, attaque le carbone, centre électrophile, d'une molécule halogénée R–X (X = I, Br, Cl…).\nLes alkylations se succèdent : une amine primaire donne une amine secondaire, puis une amine tertiaire, puis un sel d'ammonium quaternaire.",
      "keyRule": "Hofmann : l'azote nucléophile attaque le carbone du dérivé halogéné ; chaque alkylation fait passer à la classe d'amine suivante.",
      "formulas": [
        {
          "name": "Alkylation de la méthylamine (1re étape)",
          "formula": "\\mathrm{CH_3-NH_2 + CH_3-Cl \\longrightarrow CH_3-NH-CH_3 + HCl}",
          "note": "La méthylamine donne la diméthylamine."
        },
        {
          "name": "Formation d'un ammonium quaternaire",
          "formula": "\\mathrm{(C_2H_5)_3N + C_2H_5-I \\longrightarrow [(C_2H_5)_4N]^+ + I^-}",
          "note": "La triéthylamine donne l'iodure de tétraéthylammonium."
        }
      ],
      "workedExample": {
        "title": "Alkylations successives de la méthylamine",
        "statement": "Écris les étapes de la réaction de la méthylamine avec le chlorométhane, en excès.",
        "methodSteps": [
          "Première alkylation : CH₃–NH₂ + CH₃–Cl → CH₃–NH–CH₃ + HCl ; on obtient la diméthylamine, amine secondaire.",
          "Deuxième alkylation : la diméthylamine réagit encore avec CH₃–Cl et donne la triméthylamine, amine tertiaire.",
          "Troisième alkylation : la triméthylamine donne un sel d'ammonium quaternaire, le chlorure de tétraméthylammonium."
        ],
        "conclusion": "Les alkylations s'enchaînent tant qu'il reste un dérivé halogéné : primaire → secondaire → tertiaire → ammonium quaternaire."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Un centre nucléophile",
          "stepTheme": "Un centre nucléophile",
          "stepBadge": "Un centre nucléophile",
          "paragraphText": "• Nucléophile : espèce qui peut donner son doublet d'électrons pour former une nouvelle liaison.\nGrâce à son doublet non liant, l'azote des amines est un centre nucléophile.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p05_q1",
            "type": "mcq",
            "prompt": "Le caractère nucléophile des amines vient :",
            "options": [
              "Du doublet non liant de l'atome d'azote",
              "De la présence d'un groupe carbonyle",
              "De la liaison C–H",
              "De l'atome d'halogène"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Le doublet non liant de l'azote peut attaquer un atome de carbone : c'est le caractère nucléophile."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "La réaction d'Hofmann",
          "stepTheme": "La réaction d'Hofmann",
          "stepBadge": "La réaction d'Hofmann",
          "paragraphText": "• Réaction d'Hofmann : alkylation d'une amine par un dérivé halogéné R–X, où X est un halogène (I, Br, Cl…).\nL'azote attaque le carbone de la molécule halogénée, qui est le centre électrophile.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p05_q2",
            "type": "mcq",
            "prompt": "La réaction d'Hofmann est :",
            "options": [
              "L'oxydation d'une amine",
              "L'alkylation d'une amine par un dérivé halogéné",
              "La combustion d'une amine",
              "L'hydratation d'une amine"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La réaction d'Hofmann est l'alkylation d'une amine par un dérivé halogéné R–X."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "L'attaque nucléophile pas à pas",
          "stepTheme": "L'attaque nucléophile pas à pas",
          "stepBadge": "L'attaque nucléophile pas à pas",
          "paragraphText": "Dans la réaction d'Hofmann, l'azote (centre nucléophile) attaque le carbone (centre électrophile) de la molécule halogénée.\nL'halogène part alors avec la liaison, sous forme d'ion halogénure ou d'acide halogéné.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p05_q3",
            "type": "mcq",
            "prompt": "Dans la réaction d'Hofmann, le centre nucléophile est :",
            "options": [
              "Le carbone du dérivé halogéné",
              "L'halogène",
              "L'atome d'azote de l'amine",
              "L'atome d'hydrogène"
            ],
            "correctAnswerIndex": 2,
            "explanation": "L'azote, centre nucléophile, attaque le carbone, centre électrophile, de la molécule halogénée."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "L'alkylation ne s'arrête pas tout seule",
          "stepTheme": "L'alkylation ne s'arrête pas tout seule",
          "stepBadge": "L'alkylation ne s'arrête pas tout seule",
          "paragraphText": "Piège : croire que la réaction de la méthylamine avec le chlorométhane donne uniquement la diméthylamine.\nEn réalité, la diméthylamine formée réagit encore, puis la triméthylamine aussi, jusqu'au sel d'ammonium quaternaire.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p05_q4",
            "type": "mcq",
            "prompt": "En présence d'un excès de chlorométhane, la méthylamine peut donner successivement :",
            "options": [
              "Uniquement la diméthylamine",
              "Du méthanol puis du méthanal",
              "Uniquement un alcool",
              "Une amine secondaire, puis tertiaire, puis un sel d'ammonium quaternaire"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Chaque produit reste une amine nucléophile tant qu'il porte le doublet : les alkylations se succèdent jusqu'à l'ammonium quaternaire."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "L'iodure de tétraéthylammonium",
          "stepTheme": "L'iodure de tétraéthylammonium",
          "stepBadge": "L'iodure de tétraéthylammonium",
          "paragraphText": "Exemple : la triéthylamine (C₆H₁₅N), amine tertiaire, réagit avec l'iodoéthane.\nOn obtient l'iodure de tétraéthylammonium, un sel d'ammonium quaternaire.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p05_q5",
            "type": "mcq",
            "prompt": "La réaction de la triéthylamine avec l'iodoéthane donne :",
            "options": [
              "L'iodure de tétraéthylammonium",
              "La diéthylamine",
              "Un alcool",
              "L'éthane"
            ],
            "correctAnswerIndex": 0,
            "explanation": "(C₂H₅)₃N + C₂H₅–I → [(C₂H₅)₄N]⁺ + I⁻ : on obtient l'iodure de tétraéthylammonium."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "Deux propriétés, une même cause",
          "stepTheme": "Deux propriétés, une même cause",
          "stepBadge": "Deux propriétés, une même cause",
          "paragraphText": "Méthode de synthèse : le doublet non liant de l'azote explique les deux propriétés des amines.\nAvec l'eau, il capte un proton (caractère basique) ; avec un dérivé halogéné, il attaque un carbone (caractère nucléophile).",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p05_q6",
            "type": "mcq",
            "prompt": "La réaction d'une amine avec l'iodoéthane met en évidence :",
            "options": [
              "Sa propriété basique",
              "Sa propriété nucléophile",
              "Son caractère acide",
              "Son pouvoir oxydant"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L'action d'un dérivé halogéné révèle le caractère nucléophile ; l'action de l'eau révèle le caractère basique."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les idées de la réaction d'Hofmann",
          "stepTheme": "Retenir : relier les idées de la réaction d'Hofmann",
          "stepBadge": "Retenir : relier les idées de la réaction d'Hofmann",
          "paragraphText": "L'azote des amines peut aussi attaquer un carbone : c'est la réaction d'Hofmann.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p05_relier",
            "type": "match",
            "prompt": "Caractère nucléophile des amines : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Nucléophile",
                "right": "Donne son doublet pour créer une liaison"
              },
              {
                "left": "Réaction d'Hofmann",
                "right": "Alkylation d'une amine par R–X"
              },
              {
                "left": "Amine primaire + CH₃Cl",
                "right": "Amine secondaire"
              },
              {
                "left": "Amine tertiaire + R–X",
                "right": "Ion ammonium quaternaire"
              }
            ],
            "explanation": "L'azote, grâce à son doublet non liant, est nucléophile : il attaque le carbone d'un dérivé halogéné R–X (réaction d'Hofmann). Chaque alkylation fait passer à la classe suivante : primaire → secondaire → tertiaire → ion ammonium quaternaire."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_chimie_l03_amines_p05_q1",
          "type": "mcq",
          "prompt": "Le caractère nucléophile des amines vient :",
          "options": [
            "Du doublet non liant de l'atome d'azote",
            "De la présence d'un groupe carbonyle",
            "De la liaison C–H",
            "De l'atome d'halogène"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Le doublet non liant de l'azote peut attaquer un atome de carbone : c'est le caractère nucléophile."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p05_q2",
          "type": "mcq",
          "prompt": "La réaction d'Hofmann est :",
          "options": [
            "L'oxydation d'une amine",
            "L'alkylation d'une amine par un dérivé halogéné",
            "La combustion d'une amine",
            "L'hydratation d'une amine"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La réaction d'Hofmann est l'alkylation d'une amine par un dérivé halogéné R–X."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p05_q3",
          "type": "mcq",
          "prompt": "Dans la réaction d'Hofmann, le centre nucléophile est :",
          "options": [
            "Le carbone du dérivé halogéné",
            "L'halogène",
            "L'atome d'azote de l'amine",
            "L'atome d'hydrogène"
          ],
          "correctAnswerIndex": 2,
          "explanation": "L'azote, centre nucléophile, attaque le carbone, centre électrophile, de la molécule halogénée."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p05_q4",
          "type": "mcq",
          "prompt": "En présence d'un excès de chlorométhane, la méthylamine peut donner successivement :",
          "options": [
            "Uniquement la diméthylamine",
            "Du méthanol puis du méthanal",
            "Uniquement un alcool",
            "Une amine secondaire, puis tertiaire, puis un sel d'ammonium quaternaire"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Chaque produit reste une amine nucléophile tant qu'il porte le doublet : les alkylations se succèdent jusqu'à l'ammonium quaternaire."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p05_q5",
          "type": "mcq",
          "prompt": "La réaction de la triéthylamine avec l'iodoéthane donne :",
          "options": [
            "L'iodure de tétraéthylammonium",
            "La diéthylamine",
            "Un alcool",
            "L'éthane"
          ],
          "correctAnswerIndex": 0,
          "explanation": "(C₂H₅)₃N + C₂H₅–I → [(C₂H₅)₄N]⁺ + I⁻ : on obtient l'iodure de tétraéthylammonium."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p05_q6",
          "type": "mcq",
          "prompt": "La réaction d'une amine avec l'iodoéthane met en évidence :",
          "options": [
            "Sa propriété basique",
            "Sa propriété nucléophile",
            "Son caractère acide",
            "Son pouvoir oxydant"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L'action d'un dérivé halogéné révèle le caractère nucléophile ; l'action de l'eau révèle le caractère basique."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p05_relier",
          "type": "match",
          "prompt": "Caractère nucléophile des amines : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Nucléophile",
              "right": "Donne son doublet pour créer une liaison"
            },
            {
              "left": "Réaction d'Hofmann",
              "right": "Alkylation d'une amine par R–X"
            },
            {
              "left": "Amine primaire + CH₃Cl",
              "right": "Amine secondaire"
            },
            {
              "left": "Amine tertiaire + R–X",
              "right": "Ion ammonium quaternaire"
            }
          ],
          "explanation": "L'azote, grâce à son doublet non liant, est nucléophile : il attaque le carbone d'un dérivé halogéné R–X (réaction d'Hofmann). Chaque alkylation fait passer à la classe suivante : primaire → secondaire → tertiaire → ion ammonium quaternaire."
        }
      ]
    },
    {
      "id": "terminale_c_chimie_l03_amines_p06",
      "order": 6,
      "title": "Identifier une amine inconnue",
      "summary": "Utiliser le pourcentage d'azote pour trouver la formule brute, puis trancher entre les isomères.",
      "conceptExplanation": "Pour une amine primaire saturée, on écrit la formule sous la forme $\\mathrm{C_xH_{2x+1}-NH_2}$, soit $\\mathrm{C_xH_{2x+3}N}$ : sa masse molaire vaut $M = 14x + 17$.\nLe pourcentage massique d'azote donne la masse molaire, car l'azote ne figure qu'une fois dans la molécule.\nOn en déduit x, puis on écrit les isomères possibles et on les distingue par des informations supplémentaires, comme la ramification de la chaîne.",
      "keyRule": "Pour une amine primaire saturée, $M = 14x + 17$ et le pourcentage d'azote vaut $14/M$ : il donne directement la masse molaire.",
      "formulas": [
        {
          "name": "Masse molaire d'une amine primaire saturée",
          "formula": "M = 14x + 17",
          "note": "M en g/mol, x = nombre d'atomes de carbone."
        }
      ],
      "workedExample": {
        "title": "Identifier une amine par son pourcentage d'azote",
        "statement": "Une amine primaire saturée B contient 23,7 % d'azote en masse, et sa chaîne carbonée est ramifiée. Identifie B.",
        "methodSteps": [
          "Le pourcentage d'azote donne la masse molaire : $M = 14 / 0{,}237 \\approx 59\\ \\mathrm{g/mol}$.",
          "On résout $14x + 17 = 59$, soit $x = 3$ : la formule brute est $\\mathrm{C_3H_9N}$.",
          "Les amines primaires possibles sont la propan-1-amine (chaîne linéaire) et la propan-2-amine (chaîne ramifiée).",
          "La chaîne de B est ramifiée : B est la propan-2-amine, CH₃–CH(NH₂)–CH₃."
        ],
        "conclusion": "M = 14/0,237 ≈ 59 g/mol, donc 14x + 17 = 59 et x = 3 : B est C₃H₉N. Amine primaire à chaîne ramifiée : CH₃–CH(NH₂)–CH₃, la propan-2-amine."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "methode",
          "stepTitle": "Du pourcentage d'azote à la masse molaire",
          "stepTheme": "Du pourcentage d'azote à la masse molaire",
          "stepBadge": "Du pourcentage d'azote à la masse molaire",
          "paragraphText": "La molécule ne contient qu'un seul atome d'azote, de masse 14 g/mol.\nSi l'azote représente 23,7 % de la masse, la masse molaire vaut M = 14/0,237 ≈ 59 g/mol.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p06_q1",
            "type": "mcq",
            "prompt": "Une amine contient 23,7 % d'azote en masse et un seul atome d'azote par molécule. Sa masse molaire vaut environ :",
            "options": [
              "$45\\ \\mathrm{g/mol}$",
              "$59\\ \\mathrm{g/mol}$",
              "$73\\ \\mathrm{g/mol}$",
              "$31\\ \\mathrm{g/mol}$"
            ],
            "correctAnswerIndex": 1,
            "explanation": "M = M(N)/%N = 14/0,237 ≈ 59 g/mol."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "methode",
          "stepTitle": "Trouver le nombre de carbones",
          "stepTheme": "Trouver le nombre de carbones",
          "stepBadge": "Trouver le nombre de carbones",
          "paragraphText": "Pour une amine primaire saturée, $M = 14x + 17$.\nAvec M = 59 g/mol, on obtient x = 3, donc la formule brute $\\mathrm{C_3H_9N}$.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p06_q2",
            "type": "mcq",
            "prompt": "Une amine primaire saturée a une masse molaire de $59\\ \\mathrm{g/mol}$. Sa formule brute est :",
            "options": [
              "$\\mathrm{C_2H_7N}$",
              "$\\mathrm{C_4H_{11}N}$",
              "$\\mathrm{C_3H_9N}$",
              "$\\mathrm{C_3H_7N}$"
            ],
            "correctAnswerIndex": 2,
            "explanation": "On résout $14x + 17 = 59$, soit x = 3 ; la formule $\\mathrm{C_xH_{2x+3}N}$ donne alors $\\mathrm{C_3H_9N}$."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "Écrire la formule générale d'une amine primaire",
          "stepTheme": "Écrire la formule générale d'une amine primaire",
          "stepBadge": "Écrire la formule générale d'une amine primaire",
          "paragraphText": "Une amine primaire saturée s'écrit $\\mathrm{C_xH_{2x+1}-NH_2}$.\nEn comptant tous les hydrogènes, sa formule brute est $\\mathrm{C_xH_{2x+3}N}$ : le nombre d'hydrogènes vaut y = 2x + 3.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p06_q3",
            "type": "mcq",
            "prompt": "Pour une amine primaire saturée $\\mathrm{C_xH_yN}$, le nombre y d'atomes d'hydrogène vaut :",
            "options": [
              "y = 2x + 1",
              "y = 2x + 3",
              "y = 2x",
              "y = 2x + 2"
            ],
            "correctAnswerIndex": 1,
            "explanation": "CxH₂ₓ₊₁–NH₂ contient 2x + 1 + 2 = 2x + 3 hydrogènes."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Les deux amines primaires en C₃",
          "stepTheme": "Les deux amines primaires en C₃",
          "stepBadge": "Les deux amines primaires en C₃",
          "paragraphText": "Pour $\\mathrm{C_3H_9N}$, les amines primaires possibles sont la propan-1-amine (ou propylamine), CH₃–CH₂–CH₂–NH₂, et la propan-2-amine, CH₃–CH(NH₂)–CH₃.\nLa première a une chaîne linéaire, la seconde une chaîne ramifiée.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p06_q4",
            "type": "mcq",
            "prompt": "Parmi les composés suivants, lequel est une amine primaire de formule $\\mathrm{C_3H_9N}$ à chaîne ramifiée ?",
            "options": [
              "La propan-1-amine",
              "La N-méthyléthylamine",
              "La triméthylamine",
              "La propan-2-amine"
            ],
            "correctAnswerIndex": 3,
            "explanation": "La propan-2-amine est primaire (–NH₂) et sa chaîne est ramifiée ; la N-méthyléthylamine est secondaire et la triméthylamine tertiaire."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Ramifiée ne veut pas dire secondaire",
          "stepTheme": "Ramifiée ne veut pas dire secondaire",
          "stepBadge": "Ramifiée ne veut pas dire secondaire",
          "paragraphText": "Piège : confondre la ramification de la chaîne carbonée avec la classe de l'amine.\nLa propan-2-amine a une chaîne ramifiée mais reste une amine primaire, car son azote ne porte qu'un seul groupement.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p06_q5",
            "type": "mcq",
            "prompt": "La propan-2-amine, CH₃–CH(NH₂)–CH₃, est une amine :",
            "options": [
              "Primaire",
              "Secondaire",
              "Tertiaire",
              "Ce n'est pas une amine"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Son azote ne porte qu'un seul groupement alkyle : c'est une amine primaire, malgré la chaîne ramifiée."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Identifier une amine secondaire par sa composition",
          "stepTheme": "Identifier une amine secondaire par sa composition",
          "stepBadge": "Identifier une amine secondaire par sa composition",
          "paragraphText": "Exemple : une amine secondaire contient 61,02 % de carbone et 15,25 % d'hydrogène.\nOn trouve la formule C₃H₉N (M = 59 g/mol) et, comme elle est secondaire, la N-méthyléthylamine, CH₃–CH₂–NH–CH₃.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p06_q6",
            "type": "mcq",
            "prompt": "Une amine secondaire a pour formule brute C₃H₉N. C'est :",
            "options": [
              "La propan-1-amine",
              "La N-méthyléthylamine",
              "La triméthylamine",
              "La propan-2-amine"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Parmi les isomères C₃H₉N, la seule amine secondaire est CH₃–CH₂–NH–CH₃, la N-méthyléthylamine."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les étapes de l'identification",
          "stepTheme": "Retenir : relier les étapes de l'identification",
          "stepBadge": "Retenir : relier les étapes de l'identification",
          "paragraphText": "Identifier une amine inconnue se fait à partir de sa composition.\nAvant de continuer, vérifie que tu sais ce que donne chaque indice, de tête.",
          "exercise": {
            "id": "terminale_c_chimie_l03_amines_p06_relier",
            "type": "match",
            "prompt": "Identification d'une amine primaire saturée : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Pourcentage d'azote",
                "right": "La masse molaire (un seul atome N)"
              },
              {
                "left": "M = 14x + 17",
                "right": "Le nombre x de carbones"
              },
              {
                "left": "C₃H₉N, amines primaires",
                "right": "Propan-1-amine et propan-2-amine"
              },
              {
                "left": "Propan-2-amine",
                "right": "Ramifiée mais primaire"
              }
            ],
            "explanation": "Avec un seul atome d'azote (14 g/mol), le pourcentage d'azote donne M ; pour une amine primaire saturée, M = 14x + 17 donne x. Pour C₃H₉N, les amines primaires sont la propan-1-amine et la propan-2-amine, qui est ramifiée mais reste primaire."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_chimie_l03_amines_p06_q1",
          "type": "mcq",
          "prompt": "Une amine contient 23,7 % d'azote en masse et un seul atome d'azote par molécule. Sa masse molaire vaut environ :",
          "options": [
            "$45\\ \\mathrm{g/mol}$",
            "$59\\ \\mathrm{g/mol}$",
            "$73\\ \\mathrm{g/mol}$",
            "$31\\ \\mathrm{g/mol}$"
          ],
          "correctAnswerIndex": 1,
          "explanation": "M = M(N)/%N = 14/0,237 ≈ 59 g/mol."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p06_q2",
          "type": "mcq",
          "prompt": "Une amine primaire saturée a une masse molaire de $59\\ \\mathrm{g/mol}$. Sa formule brute est :",
          "options": [
            "$\\mathrm{C_2H_7N}$",
            "$\\mathrm{C_4H_{11}N}$",
            "$\\mathrm{C_3H_9N}$",
            "$\\mathrm{C_3H_7N}$"
          ],
          "correctAnswerIndex": 2,
          "explanation": "On résout $14x + 17 = 59$, soit x = 3 ; la formule $\\mathrm{C_xH_{2x+3}N}$ donne alors $\\mathrm{C_3H_9N}$."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p06_q3",
          "type": "mcq",
          "prompt": "Pour une amine primaire saturée $\\mathrm{C_xH_yN}$, le nombre y d'atomes d'hydrogène vaut :",
          "options": [
            "y = 2x + 1",
            "y = 2x + 3",
            "y = 2x",
            "y = 2x + 2"
          ],
          "correctAnswerIndex": 1,
          "explanation": "CxH₂ₓ₊₁–NH₂ contient 2x + 1 + 2 = 2x + 3 hydrogènes."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p06_q4",
          "type": "mcq",
          "prompt": "Parmi les composés suivants, lequel est une amine primaire de formule $\\mathrm{C_3H_9N}$ à chaîne ramifiée ?",
          "options": [
            "La propan-1-amine",
            "La N-méthyléthylamine",
            "La triméthylamine",
            "La propan-2-amine"
          ],
          "correctAnswerIndex": 3,
          "explanation": "La propan-2-amine est primaire (–NH₂) et sa chaîne est ramifiée ; la N-méthyléthylamine est secondaire et la triméthylamine tertiaire."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p06_q5",
          "type": "mcq",
          "prompt": "La propan-2-amine, CH₃–CH(NH₂)–CH₃, est une amine :",
          "options": [
            "Primaire",
            "Secondaire",
            "Tertiaire",
            "Ce n'est pas une amine"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Son azote ne porte qu'un seul groupement alkyle : c'est une amine primaire, malgré la chaîne ramifiée."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p06_q6",
          "type": "mcq",
          "prompt": "Une amine secondaire a pour formule brute C₃H₉N. C'est :",
          "options": [
            "La propan-1-amine",
            "La N-méthyléthylamine",
            "La triméthylamine",
            "La propan-2-amine"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Parmi les isomères C₃H₉N, la seule amine secondaire est CH₃–CH₂–NH–CH₃, la N-méthyléthylamine."
        },
        {
          "id": "terminale_c_chimie_l03_amines_p06_relier",
          "type": "match",
          "prompt": "Identification d'une amine primaire saturée : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Pourcentage d'azote",
              "right": "La masse molaire (un seul atome N)"
            },
            {
              "left": "M = 14x + 17",
              "right": "Le nombre x de carbones"
            },
            {
              "left": "C₃H₉N, amines primaires",
              "right": "Propan-1-amine et propan-2-amine"
            },
            {
              "left": "Propan-2-amine",
              "right": "Ramifiée mais primaire"
            }
          ],
          "explanation": "Avec un seul atome d'azote (14 g/mol), le pourcentage d'azote donne M ; pour une amine primaire saturée, M = 14x + 17 donne x. Pour C₃H₉N, les amines primaires sont la propan-1-amine et la propan-2-amine, qui est ramifiée mais reste primaire."
        }
      ]
    }
  ]
};
