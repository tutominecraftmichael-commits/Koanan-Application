import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Le résumé de texte argumentatif » (format v2 : mini-leçons de 5 à 8 étapes).
// Source : https://lyc.ecole-ci.org/course/view.php?id=3761
export const FR_TLE_EE_L03_RESUME_TEXTE: CurriculumChapter = {
  "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif",
  "subjectId": "francais",
  "gradeLevel": "terminale_a1",
  "alsoForGrades": [
    "terminale_a2",
    "terminale_c",
    "terminale_d"
  ],
  "order": 3,
  "title": "Leçon 3 : Le résumé de texte argumentatif",
  "summary": "À la bibliothèque, les élèves de terminale découvrent une série de textes argumentatifs et décident d'en retenir l'essentiel : répondre aux questions de compréhension, repérer les idées essentielles et leur enchaînement, puis résumer le texte au quart de son volume.",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=3761",
  "points": [
    {
      "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p01",
      "order": 1,
      "title": "Répondre aux questions de compréhension",
      "summary": "Identifier le thème, reformuler la thèse et déterminer la visée argumentative d'un texte.",
      "conceptExplanation": "Avant de résumer un texte argumentatif, on apprend à répondre aux consignes de compréhension. Trois questions structurent ce travail.\n• Le thème : le sujet général dont parle le texte. Pour un texte d'IMANI Ghana sur l'immigration africaine vers l'Occident (revue « Contrepoints » du 12 février 2014), le thème est l'immigration clandestine ; pour un texte de Clément WINSAVI (Fraternité Matin du 9 octobre 2013), c'est la dépigmentation.\n• La thèse : le point de vue que l'auteur défend et qu'il faut reformuler. Chez IMANI Ghana, la réduction de la pauvreté est présentée comme le meilleur moyen de lutter efficacement contre l'immigration clandestine.\n• La visée argumentative : ce que l'auteur cherche à obtenir. IMANI Ghana interpelle les gouvernants pour qu'ils mettent en place les conditions de maintien de la jeunesse par la création d'emplois. Clément WINSAVI veut convaincre les femmes et les hommes de conserver leur teint naturel.",
      "keyRule": "Trois réponses avant tout résumé : le thème (de quoi parle le texte), la thèse (ce que l'auteur défend) et la visée (ce qu'il veut obtenir).",
      "formulas": [],
      "workedExample": {
        "title": "Répondre aux questions sur le texte d'IMANI Ghana",
        "statement": "Un texte d'IMANI Ghana traite de l'immigration africaine vers l'Occident : l'auteur montre que les jeunes Africains risquent leur vie pour fuir la pauvreté et demande aux gouvernants de créer des emplois. Réponds aux trois questions de compréhension : thème, thèse reformulée, visée argumentative.",
        "methodSteps": [
          "Thème du texte : l'immigration, et plus précisément l'immigration clandestine.",
          "Thèse reformulée : la réduction de la pauvreté est le meilleur moyen pour lutter efficacement contre l'immigration clandestine.",
          "Visée argumentative : l'auteur interpelle les gouvernants à mettre en place les conditions de maintien de la jeunesse par la création d'emplois."
        ],
        "conclusion": "Thème, thèse et visée sont identifiés : la compréhension du texte est assurée avant le travail de résumé."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Le thème du texte",
          "stepTheme": "Le thème du texte",
          "stepBadge": "Le thème du texte",
          "paragraphText": "• Thème : sujet général dont parle un texte, exprimé en quelques mots.\nDans le texte d'IMANI Ghana sur les migrants africains, le thème est l'immigration clandestine ; dans le texte de Clément WINSAVI sur les produits éclaircissants, le thème est la dépigmentation.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p01_q1",
            "type": "mcq",
            "prompt": "Un texte d'IMANI Ghana décrit des jeunes Africains qui risquent leur vie en traversant l'Atlantique pour gagner l'Europe. Quel est son thème ?",
            "options": [
              "La dépigmentation",
              "L'immigration clandestine",
              "La beauté naturelle",
              "Le développement industriel de l'Europe"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le texte parle des migrants qui partent sans autorisation : son thème est l'immigration clandestine. La dépigmentation est le thème d'un autre texte."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "La thèse de l'auteur",
          "stepTheme": "La thèse de l'auteur",
          "stepBadge": "La thèse de l'auteur",
          "paragraphText": "• Thèse : point de vue que l'auteur défend dans son texte et que la consigne demande de reformuler.\nPour le texte d'IMANI Ghana, la thèse est : « Réduire la pauvreté en Afrique est le moyen le plus efficace pour lutter contre l'immigration clandestine ».",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p01_q2",
            "type": "mcq",
            "prompt": "IMANI Ghana défend l'idée que réduire la pauvreté en Afrique est le moyen le plus efficace de lutter contre l'immigration clandestine. Quelle reformulation correspond à cette thèse ?",
            "options": [
              "Les migrants doivent être renvoyés chez eux",
              "Les Occidentaux doivent fermer leurs frontières",
              "La réduction de la pauvreté est le meilleur moyen pour lutter efficacement contre l'immigration clandestine",
              "L'Afrique doit importer davantage de produits industriels"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La thèse est le point de vue défendu : réduire la pauvreté en Afrique est le moyen le plus efficace contre l'immigration clandestine."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "La visée argumentative",
          "stepTheme": "La visée argumentative",
          "stepBadge": "La visée argumentative",
          "paragraphText": "• Visée argumentative : effet que l'auteur cherche à produire sur son lecteur ou sur les personnes qu'il interpelle.\nDans le texte d'IMANI Ghana, l'auteur interpelle les gouvernants à mettre en place les conditions de maintien de la jeunesse par la création d'emplois.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p01_q3",
            "type": "mcq",
            "prompt": "IMANI Ghana s'adresse aux gouvernants africains et leur demande de créer des emplois pour que les jeunes restent au pays. Quelle est sa visée argumentative ?",
            "options": [
              "Divertir les lecteurs par un récit de voyage",
              "Interpeller les gouvernants à créer les conditions de maintien de la jeunesse par la création d'emplois",
              "Décrire les paysages de l'océan Atlantique",
              "Encourager les jeunes à émigrer"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L'auteur cherche à agir sur les gouvernants : qu'ils retiennent la jeunesse en créant des emplois."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "methode",
          "stepTitle": "Les trois questions dans l'ordre",
          "stepTheme": "Les trois questions dans l'ordre",
          "stepBadge": "Les trois questions dans l'ordre",
          "paragraphText": "Méthode : répondre aux consignes de compréhension dans l'ordre posé par le sujet.\n• Question 1 : quel est le thème du texte ?\n• Question 2 : reformulez la thèse de l'auteur.\n• Question 3 : quelle est la visée argumentative de l'auteur ?",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p01_q4",
            "type": "mcq",
            "prompt": "Quelle est la deuxième question de compréhension du sujet ?",
            "options": [
              "Quelle est la visée argumentative de l'auteur ?",
              "Quel est le thème de ce texte ?",
              "Reformulez la thèse de l'auteur",
              "Résumez le texte au quart de son volume"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le sujet pose d'abord le thème, puis demande de reformuler la thèse, puis la visée argumentative. Le résumé vient ensuite, dans une autre partie du sujet."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Ne pas confondre thème et thèse",
          "stepTheme": "Ne pas confondre thème et thèse",
          "stepBadge": "Ne pas confondre thème et thèse",
          "paragraphText": "Piège : répondre à la question du thème par une phrase entière, ou à la question de la thèse par un seul mot.\nLe thème est un sujet général en quelques mots (l'immigration clandestine) ; la thèse est une affirmation complète que l'auteur défend.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p01_q5",
            "type": "mcq",
            "prompt": "« L'immigration clandestine », pris seul, correspond à :",
            "options": [
              "La thèse de l'auteur",
              "La visée argumentative",
              "La conclusion du résumé",
              "Le thème du texte"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Un sujet général en quelques mots, c'est le thème. La thèse serait la phrase complète défendue par l'auteur sur ce thème."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Le texte sur la dépigmentation",
          "stepTheme": "Le texte sur la dépigmentation",
          "stepBadge": "Le texte sur la dépigmentation",
          "paragraphText": "Dans le texte de Clément WINSAVI, le thème est la dépigmentation et la thèse est que les utilisateurs des produits pour la dépigmentation exposent leur vie et doivent prendre conscience de cela.\nLa structure du texte se dégage ainsi : paragraphes 1 et 2, la généralisation de la dépigmentation ; paragraphes 3, 4 et 5, les effets néfastes de la dépigmentation.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p01_q6",
            "type": "mcq",
            "prompt": "Clément WINSAVI décrit les dangers des produits éclaircissants et affirme que leurs utilisateurs exposent leur vie. Quelle est la visée argumentative de son texte ?",
            "options": [
              "Convaincre les femmes et les hommes de conserver leur teint naturel",
              "Promouvoir les produits éclaircissants",
              "Présenter les métiers de la cosmétique",
              "Décrire les régions d'Afrique"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Clément WINSAVI a écrit ce texte pour convaincre les femmes et les hommes de conserver leur teint naturel."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les questions de compréhension",
          "stepTheme": "Retenir : relier les questions de compréhension",
          "stepBadge": "Retenir : relier les questions de compréhension",
          "paragraphText": "Avant tout résumé, trois questions : thème, thèse, visée.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p01_relier",
            "type": "match",
            "prompt": "Questions de compréhension du résumé de texte : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Thème",
                "right": "De quoi parle le texte"
              },
              {
                "left": "Thèse",
                "right": "Ce que l'auteur défend"
              },
              {
                "left": "Visée argumentative",
                "right": "L'effet que l'auteur veut produire"
              },
              {
                "left": "Thème du texte de Clément Winsavi",
                "right": "La dépigmentation"
              }
            ],
            "explanation": "Le thème dit de quoi parle le texte, en quelques mots ; la thèse est le point de vue défendu, en une phrase ; la visée est l'effet recherché sur le lecteur. Pour le texte de Clément Winsavi, le thème est la dépigmentation."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p01_q1",
          "type": "mcq",
          "prompt": "Un texte d'IMANI Ghana décrit des jeunes Africains qui risquent leur vie en traversant l'Atlantique pour gagner l'Europe. Quel est son thème ?",
          "options": [
            "La dépigmentation",
            "L'immigration clandestine",
            "La beauté naturelle",
            "Le développement industriel de l'Europe"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le texte parle des migrants qui partent sans autorisation : son thème est l'immigration clandestine. La dépigmentation est le thème d'un autre texte."
        },
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p01_q2",
          "type": "mcq",
          "prompt": "IMANI Ghana défend l'idée que réduire la pauvreté en Afrique est le moyen le plus efficace de lutter contre l'immigration clandestine. Quelle reformulation correspond à cette thèse ?",
          "options": [
            "Les migrants doivent être renvoyés chez eux",
            "Les Occidentaux doivent fermer leurs frontières",
            "La réduction de la pauvreté est le meilleur moyen pour lutter efficacement contre l'immigration clandestine",
            "L'Afrique doit importer davantage de produits industriels"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La thèse est le point de vue défendu : réduire la pauvreté en Afrique est le moyen le plus efficace contre l'immigration clandestine."
        },
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p01_q3",
          "type": "mcq",
          "prompt": "IMANI Ghana s'adresse aux gouvernants africains et leur demande de créer des emplois pour que les jeunes restent au pays. Quelle est sa visée argumentative ?",
          "options": [
            "Divertir les lecteurs par un récit de voyage",
            "Interpeller les gouvernants à créer les conditions de maintien de la jeunesse par la création d'emplois",
            "Décrire les paysages de l'océan Atlantique",
            "Encourager les jeunes à émigrer"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L'auteur cherche à agir sur les gouvernants : qu'ils retiennent la jeunesse en créant des emplois."
        },
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p01_q4",
          "type": "mcq",
          "prompt": "Quelle est la deuxième question de compréhension du sujet ?",
          "options": [
            "Quelle est la visée argumentative de l'auteur ?",
            "Quel est le thème de ce texte ?",
            "Reformulez la thèse de l'auteur",
            "Résumez le texte au quart de son volume"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le sujet pose d'abord le thème, puis demande de reformuler la thèse, puis la visée argumentative. Le résumé vient ensuite, dans une autre partie du sujet."
        },
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p01_q5",
          "type": "mcq",
          "prompt": "« L'immigration clandestine », pris seul, correspond à :",
          "options": [
            "La thèse de l'auteur",
            "La visée argumentative",
            "La conclusion du résumé",
            "Le thème du texte"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Un sujet général en quelques mots, c'est le thème. La thèse serait la phrase complète défendue par l'auteur sur ce thème."
        },
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p01_q6",
          "type": "mcq",
          "prompt": "Clément WINSAVI décrit les dangers des produits éclaircissants et affirme que leurs utilisateurs exposent leur vie. Quelle est la visée argumentative de son texte ?",
          "options": [
            "Convaincre les femmes et les hommes de conserver leur teint naturel",
            "Promouvoir les produits éclaircissants",
            "Présenter les métiers de la cosmétique",
            "Décrire les régions d'Afrique"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Clément WINSAVI a écrit ce texte pour convaincre les femmes et les hommes de conserver leur teint naturel."
        },
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p01_relier",
          "type": "match",
          "prompt": "Questions de compréhension du résumé de texte : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Thème",
              "right": "De quoi parle le texte"
            },
            {
              "left": "Thèse",
              "right": "Ce que l'auteur défend"
            },
            {
              "left": "Visée argumentative",
              "right": "L'effet que l'auteur veut produire"
            },
            {
              "left": "Thème du texte de Clément Winsavi",
              "right": "La dépigmentation"
            }
          ],
          "explanation": "Le thème dit de quoi parle le texte, en quelques mots ; la thèse est le point de vue défendu, en une phrase ; la visée est l'effet recherché sur le lecteur. Pour le texte de Clément Winsavi, le thème est la dépigmentation."
        }
      ]
    },
    {
      "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p02",
      "order": 2,
      "title": "Identifier la situation d'argumentation et la stratégie argumentative",
      "summary": "Repérer thème, thèse et visée, puis analyser les indices d'énonciation, les connecteurs et la structure du texte.",
      "conceptExplanation": "On apprend ensuite à identifier la situation d'argumentation d'un texte : son thème, la thèse de l'auteur et sa visée argumentative.\n• La stratégie argumentative : c'est l'ensemble des procédés d'écriture utilisé par l'auteur pour soutenir son point de vue ou réfuter un point de vue. Elle inclut son mode de raisonnement. Dans le texte d'IMANI Ghana, elle s'observe au niveau des indices d'énonciation, des indices de temps, des connecteurs logiques et des modalisateurs.\n• Les indices d'énonciation : les pronoms personnels (« ils » renvoie aux migrants ; « on » et « nous » sont des pronoms inclusifs traduisant tout le monde, y compris l'auteur ; « elle » renvoie à l'Afrique) et les adjectifs possessifs comme « leur ». Les indices temporels sont le passé composé, le présent de l'indicatif et le futur antérieur.\n• La structure du texte : c'est l'articulation ou l'organisation du texte ; elle permet de repérer les séquences argumentatives. Pour la dégager, on peut se laisser guider par les paragraphes, les connecteurs logiques ou les indices d'énonciation. Le texte d'IMANI Ghana compte trois parties : l'immigration clandestine et ses conséquences, les causes de l'immigration clandestine, puis les propositions de solutions.",
      "keyRule": "La stratégie argumentative se repère dans les indices d'énonciation, les indices de temps, les connecteurs logiques et la structure du texte.",
      "formulas": [],
      "workedExample": {
        "title": "Analyser la situation d'argumentation d'un texte",
        "statement": "Un texte d'IMANI Ghana sur l'immigration clandestine présente le phénomène et ses conséquences, en analyse les causes (la pauvreté) puis propose des solutions (créer des emplois). Identifie sa situation d'argumentation, puis cite des indices de la stratégie argumentative à observer.",
        "methodSteps": [
          "Situation d'argumentation : thème, l'immigration clandestine ; thèse, « Réduire la pauvreté en Afrique est le moyen le plus efficace pour lutter contre l'immigration clandestine » ; visée, convaincre les gouvernants de créer les conditions de maintien de la jeunesse par la création d'emplois.",
          "Indices d'énonciation : « ils » désigne les migrants, « on » et « nous » incluent tout le monde et l'auteur, « elle » désigne l'Afrique.",
          "Connecteurs : « mais » et « or » marquent l'opposition, « aussi » et « de plus » l'addition, « parce que » la cause, « donc » la conséquence.",
          "Structure en trois parties : l'immigration clandestine et ses conséquences, ses causes, puis les propositions de solutions."
        ],
        "conclusion": "Thème, thèse, visée, indices et structure décrivent ensemble la stratégie argumentative de l'auteur."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La situation d'argumentation",
          "stepTheme": "La situation d'argumentation",
          "stepBadge": "La situation d'argumentation",
          "paragraphText": "• Situation d'argumentation : ensemble formé par le thème du texte, la thèse de l'auteur et sa visée argumentative.\nL'identifier est la première partie du travail, avant l'étude de la stratégie argumentative.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p02_q1",
            "type": "mcq",
            "prompt": "Identifier la situation d'argumentation d'un texte, c'est relever :",
            "options": [
              "Son nombre de mots et sa date de publication",
              "Son thème, la thèse de l'auteur et sa visée argumentative",
              "Uniquement ses exemples",
              "Ses paragraphes sans les lire"
            ],
            "correctAnswerIndex": 1,
            "explanation": "On commence par la compréhension du texte : thème, thèse et visée argumentative."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "La stratégie argumentative",
          "stepTheme": "La stratégie argumentative",
          "stepBadge": "La stratégie argumentative",
          "paragraphText": "• Stratégie argumentative : ensemble des procédés d'écriture utilisé par l'auteur pour soutenir son point de vue ou réfuter un point de vue.\nElle inclut le mode de raisonnement de l'auteur et s'observe notamment dans les indices d'énonciation, les connecteurs logiques et les modalisateurs.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p02_q2",
            "type": "mcq",
            "prompt": "La stratégie argumentative d'un auteur, c'est :",
            "options": [
              "Le résumé de son texte",
              "Le titre de son texte",
              "L'ensemble des procédés d'écriture utilisés pour soutenir son point de vue ou réfuter un point de vue",
              "La liste de ses exemples uniquement"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La stratégie argumentative regroupe les procédés d'écriture qui servent à défendre ou à réfuter un point de vue."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Les indices d'énonciation",
          "stepTheme": "Les indices d'énonciation",
          "stepBadge": "Les indices d'énonciation",
          "paragraphText": "• Indices d'énonciation : marques de la présence des personnes dans le texte, pronoms personnels et adjectifs possessifs.\nDans le texte d'IMANI Ghana sur l'immigration : « ils » renvoie aux migrants ; « on » et « nous » sont inclusifs et traduisent tout le monde, y compris l'auteur ; « elle » renvoie à l'Afrique ; « leur » est un adjectif possessif.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p02_q3",
            "type": "mcq",
            "prompt": "Dans un texte sur l'immigration clandestine, l'auteur écrit à propos des jeunes Africains qui traversent l'Atlantique : « ils se lancent dans la traversée ». À qui renvoie le pronom « ils » ?",
            "options": [
              "Aux gouvernants européens",
              "Aux migrants",
              "Aux industriels occidentaux",
              "Aux syndicats"
            ],
            "correctAnswerIndex": 1,
            "explanation": "« Ils » désigne les personnes dont parle le texte : les migrants. « Elle » renvoie à l'Afrique."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "methode",
          "stepTitle": "Dégager la structure du texte",
          "stepTheme": "Dégager la structure du texte",
          "stepBadge": "Dégager la structure du texte",
          "paragraphText": "• Structure du texte : articulation ou organisation du texte, qui permet de repérer les séquences argumentatives.\nMéthode : pour dégager la structure, on peut se laisser guider par les paragraphes, les connecteurs logiques ou les indices d'énonciation.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p02_q4",
            "type": "mcq",
            "prompt": "Pour dégager la structure d'un texte, la leçon conseille de se laisser guider par :",
            "options": [
              "La longueur des phrases uniquement",
              "Les paragraphes, les connecteurs logiques ou les indices d'énonciation",
              "La couverture du livre",
              "Le nombre de pages"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Les paragraphes, les connecteurs logiques et les indices d'énonciation sont les trois repères pour dégager la structure d'un texte."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Opposition ou addition : ne pas confondre les connecteurs",
          "stepTheme": "Opposition ou addition : ne pas confondre les connecteurs",
          "stepBadge": "Opposition ou addition : ne pas confondre les connecteurs",
          "paragraphText": "Piège : attribuer la même valeur à tous les connecteurs logiques.\nPar exemple : « mais » et « or » expriment l'opposition, une rupture d'une logique ; « aussi » et « de plus » expriment l'addition ; « parce que » la cause ; « donc » la conséquence ; « si même » marque une concession.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p02_q5",
            "type": "mcq",
            "prompt": "Quelle valeur exprime le connecteur « or » dans un texte argumentatif ?",
            "options": [
              "L'addition",
              "La cause",
              "La conséquence",
              "L'opposition"
            ],
            "correctAnswerIndex": 3,
            "explanation": "« Mais » et « or » sont rangés dans la leçon parmi les connecteurs d'opposition. L'addition est marquée par « aussi » et « de plus »."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Le champ lexical de l'immigration",
          "stepTheme": "Le champ lexical de l'immigration",
          "stepBadge": "Le champ lexical de l'immigration",
          "paragraphText": "Le champ lexical propre au thème se relève dans le texte même.\nDans le texte d'IMANI Ghana sur l'immigration : les immigrants, gagner les Canaries, les clandestins, se lance, la traversée, barque de pêche, ce voyage, leur destination, préférer l'exode, afflux d'immigrés, vers l'Occident.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p02_q6",
            "type": "mcq",
            "prompt": "Lequel de ces mots appartient au champ lexical de l'immigration ?",
            "options": [
              "La traversée",
              "La dépigmentation",
              "Le teint clair",
              "Les boutons incolores"
            ],
            "correctAnswerIndex": 0,
            "explanation": "« La traversée » évoque le voyage des migrants ; les autres mots relèvent de la dépigmentation."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier situation et stratégie",
          "stepTheme": "Retenir : relier situation et stratégie",
          "stepBadge": "Retenir : relier situation et stratégie",
          "paragraphText": "La stratégie argumentative se lit dans les indices du texte.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p02_relier",
            "type": "match",
            "prompt": "Situation d'argumentation et stratégie argumentative : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Situation d'argumentation",
                "right": "Thème, thèse et visée"
              },
              {
                "left": "Stratégie argumentative",
                "right": "Procédés pour défendre un point de vue"
              },
              {
                "left": "Indices d'énonciation",
                "right": "Pronoms personnels et possessifs"
              },
              {
                "left": "« mais », « or »",
                "right": "Opposition"
              }
            ],
            "explanation": "La situation d'argumentation réunit thème, thèse et visée. La stratégie argumentative regroupe les procédés de l'auteur : indices d'énonciation (pronoms, possessifs), indices de temps, connecteurs, structure. Tous les connecteurs n'ont pas la même valeur : « mais » et « or » opposent."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p02_q1",
          "type": "mcq",
          "prompt": "Identifier la situation d'argumentation d'un texte, c'est relever :",
          "options": [
            "Son nombre de mots et sa date de publication",
            "Son thème, la thèse de l'auteur et sa visée argumentative",
            "Uniquement ses exemples",
            "Ses paragraphes sans les lire"
          ],
          "correctAnswerIndex": 1,
          "explanation": "On commence par la compréhension du texte : thème, thèse et visée argumentative."
        },
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p02_q2",
          "type": "mcq",
          "prompt": "La stratégie argumentative d'un auteur, c'est :",
          "options": [
            "Le résumé de son texte",
            "Le titre de son texte",
            "L'ensemble des procédés d'écriture utilisés pour soutenir son point de vue ou réfuter un point de vue",
            "La liste de ses exemples uniquement"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La stratégie argumentative regroupe les procédés d'écriture qui servent à défendre ou à réfuter un point de vue."
        },
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p02_q3",
          "type": "mcq",
          "prompt": "Dans un texte sur l'immigration clandestine, l'auteur écrit à propos des jeunes Africains qui traversent l'Atlantique : « ils se lancent dans la traversée ». À qui renvoie le pronom « ils » ?",
          "options": [
            "Aux gouvernants européens",
            "Aux migrants",
            "Aux industriels occidentaux",
            "Aux syndicats"
          ],
          "correctAnswerIndex": 1,
          "explanation": "« Ils » désigne les personnes dont parle le texte : les migrants. « Elle » renvoie à l'Afrique."
        },
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p02_q4",
          "type": "mcq",
          "prompt": "Pour dégager la structure d'un texte, la leçon conseille de se laisser guider par :",
          "options": [
            "La longueur des phrases uniquement",
            "Les paragraphes, les connecteurs logiques ou les indices d'énonciation",
            "La couverture du livre",
            "Le nombre de pages"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Les paragraphes, les connecteurs logiques et les indices d'énonciation sont les trois repères pour dégager la structure d'un texte."
        },
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p02_q5",
          "type": "mcq",
          "prompt": "Quelle valeur exprime le connecteur « or » dans un texte argumentatif ?",
          "options": [
            "L'addition",
            "La cause",
            "La conséquence",
            "L'opposition"
          ],
          "correctAnswerIndex": 3,
          "explanation": "« Mais » et « or » sont rangés dans la leçon parmi les connecteurs d'opposition. L'addition est marquée par « aussi » et « de plus »."
        },
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p02_q6",
          "type": "mcq",
          "prompt": "Lequel de ces mots appartient au champ lexical de l'immigration ?",
          "options": [
            "La traversée",
            "La dépigmentation",
            "Le teint clair",
            "Les boutons incolores"
          ],
          "correctAnswerIndex": 0,
          "explanation": "« La traversée » évoque le voyage des migrants ; les autres mots relèvent de la dépigmentation."
        },
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p02_relier",
          "type": "match",
          "prompt": "Situation d'argumentation et stratégie argumentative : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Situation d'argumentation",
              "right": "Thème, thèse et visée"
            },
            {
              "left": "Stratégie argumentative",
              "right": "Procédés pour défendre un point de vue"
            },
            {
              "left": "Indices d'énonciation",
              "right": "Pronoms personnels et possessifs"
            },
            {
              "left": "« mais », « or »",
              "right": "Opposition"
            }
          ],
          "explanation": "La situation d'argumentation réunit thème, thèse et visée. La stratégie argumentative regroupe les procédés de l'auteur : indices d'énonciation (pronoms, possessifs), indices de temps, connecteurs, structure. Tous les connecteurs n'ont pas la même valeur : « mais » et « or » opposent."
        }
      ]
    },
    {
      "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p03",
      "order": 3,
      "title": "Sélectionner les idées essentielles et leur enchaînement logique",
      "summary": "Supprimer l'accessoire dans chaque séquence, conserver les idées essentielles et les relier par des connecteurs.",
      "conceptExplanation": "La sélection des idées essentielles consiste à supprimer les arguments illustratifs et à conserver les idées essentielles de chaque séquence argumentative.\n• À supprimer : les exemples illustratifs, les digressions, les commentaires, les parenthèses, les insistances et les répétitions, les citations et les expansions.\n• À conserver : les idées essentielles du texte. Pour le texte d'IMANI Ghana, on en retient treize, depuis « dans les dernières années, l'océan Atlantique est devenu le cimetière de milliers d'émigrants » jusqu'à la thèse « réduire la pauvreté en Afrique est le moyen le plus efficace pour lutter contre l'immigration clandestine » et l'appel aux États africains à cesser d'agir comme dans les années de prospérité.\n• L'enchaînement logique : les idées essentielles retenues sont ensuite reliées par des connecteurs appropriés, par exemple « mais », « néanmoins » ou « cependant » pour l'opposition, « de plus » ou « en outre » pour l'addition, « par conséquent » pour la conclusion.",
      "keyRule": "Sélectionner, c'est supprimer exemples, digressions, commentaires, parenthèses, répétitions, citations et expansions, puis relier les idées essentielles par des connecteurs logiques.",
      "formulas": [],
      "workedExample": {
        "title": "Sélectionner les idées essentielles d'un texte sur la dépigmentation",
        "statement": "Un texte de Clément WINSAVI montre d'abord que la dépigmentation est devenue un phénomène de société en Afrique (paragraphes 1 et 2), puis en décrit les effets néfastes (paragraphes 3 à 5). Explique comment sélectionner ses idées essentielles, paragraphe par paragraphe.",
        "methodSteps": [
          "Paragraphe 1 : la dépigmentation artificielle est devenue un véritable phénomène de société ; en Afrique, le teint clair est considéré comme un critère de beauté et le signe d'une certaine aisance sociale ; le phénomène reste difficile à extirper du subconscient.",
          "Paragraphe 2 : telles les femmes, des hommes se dépigmentent la peau ; la dépigmentation se généralise et se pratique par les femmes en majorité, mais aussi par les hommes qui ignorent ses conséquences.",
          "Paragraphes 3 et 4 : la dépigmentation n'est pas sans conséquences ; l'esthétique recherchée est dégradée, et d'autres complications compromettent la vie des pratiquants.",
          "Paragraphe 5 : les utilisateurs des produits pour la dépigmentation exposent leur vie et doivent prendre conscience de cela ; les femmes doivent accepter leur peau naturelle."
        ],
        "conclusion": "Chaque paragraphe livre ses idées essentielles, débarrassées des exemples et des détails illustratifs."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Sélectionner les idées essentielles",
          "stepTheme": "Sélectionner les idées essentielles",
          "stepBadge": "Sélectionner les idées essentielles",
          "paragraphText": "• Sélection des idées essentielles : opération qui consiste à supprimer les arguments illustratifs et à conserver les idées essentielles de chaque séquence argumentative.\nC'est l'étape qui prépare la reformulation puis la rédaction du résumé.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p03_q1",
            "type": "mcq",
            "prompt": "Sélectionner les idées essentielles d'un texte consiste à :",
            "options": [
              "Tout recopier sans rien enlever",
              "Supprimer les arguments illustratifs et conserver les idées essentielles",
              "Ne garder que les exemples",
              "Réécrire le texte avec ses propres idées"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Sélectionner, c'est supprimer les arguments illustratifs et ne garder que les idées essentielles."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Ce qu'il faut supprimer",
          "stepTheme": "Ce qu'il faut supprimer",
          "stepBadge": "Ce qu'il faut supprimer",
          "paragraphText": "Voici ce qu'il faut supprimer dans chaque séquence argumentative.\n• Les exemples illustratifs\n• Les digressions\n• Les commentaires\n• Les parenthèses\n• Les insistances et les répétitions\n• Les citations\n• Les expansions",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p03_q2",
            "type": "mcq",
            "prompt": "Parmi les éléments suivants, lequel doit être supprimé lors de la sélection ?",
            "options": [
              "Une idée essentielle du texte",
              "La thèse de l'auteur",
              "Un exemple illustratif",
              "L'enchaînement logique des idées"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Les exemples illustratifs font partie des éléments à supprimer, avec les digressions, commentaires, parenthèses, répétitions, citations et expansions."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Ce que l'on conserve : l'idée essentielle",
          "stepTheme": "Ce que l'on conserve : l'idée essentielle",
          "stepBadge": "Ce que l'on conserve : l'idée essentielle",
          "paragraphText": "Une idée essentielle porte le raisonnement de l'auteur, sans détail illustratif.\nExemple dans le texte d'IMANI Ghana sur l'immigration : « les difficultés qu'ils rencontrent dans leurs pays poussent des milliers de jeunes Africains à préférer l'exode, même clandestin ».",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p03_q3",
            "type": "mcq",
            "prompt": "Dans un texte sur l'immigration clandestine, laquelle de ces phrases est une idée essentielle (et non un détail illustratif) ?",
            "options": [
              "Les clandestins sont entassés à 40 ou 50 sur des barques de pêche",
              "Une panne de moteur ou une trop grosse vague seront souvent mortelles",
              "Ils gagnent leur argent dans l'économie souterraine à Nouakchott",
              "Les difficultés rencontrées dans leurs pays poussent des milliers de jeunes Africains à préférer l'exode, même clandestin"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Cette phrase porte le raisonnement (la cause de l'exode) ; les autres sont des détails illustratifs à supprimer."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "methode",
          "stepTitle": "Relier les idées par l'enchaînement logique",
          "stepTheme": "Relier les idées par l'enchaînement logique",
          "stepBadge": "Relier les idées par l'enchaînement logique",
          "paragraphText": "Après la sélection, chaque idée essentielle est reliée à la suivante par un connecteur logique approprié.\nDans la leçon : avant l'idée de la thèse, on place « par conséquent » ; l'addition se marque par « de plus » ou « en outre » ; l'opposition par « toutefois » ou « cependant ».",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p03_q4",
            "type": "mcq",
            "prompt": "Dans l'enchaînement logique des idées essentielles d'un texte sur l'immigration, quel connecteur introduit la thèse, présentée comme la conclusion du raisonnement ?",
            "options": [
              "Depuis",
              "Par conséquent",
              "De plus",
              "Même si"
            ],
            "correctAnswerIndex": 1,
            "explanation": "« Par conséquent » introduit une conclusion : il convient pour amener la thèse, « réduire la pauvreté en Afrique est le moyen le plus efficace pour lutter contre l'immigration clandestine »."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Tout garder fait échouer le résumé",
          "stepTheme": "Tout garder fait échouer le résumé",
          "stepBadge": "Tout garder fait échouer le résumé",
          "paragraphText": "Piège : conserver les exemples, les citations et les répétitions au moment de la sélection.\nLe résumé doit tenir au quart du volume du texte : garder l'accessoire rend la longueur impossible à respecter et noie les idées essentielles.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p03_q5",
            "type": "mcq",
            "prompt": "Que se passe-t-il si l'on conserve les exemples illustratifs et les citations dans sa sélection ?",
            "options": [
              "Le résumé devient plus fidèle",
              "Le résumé respecte mieux le quart du volume",
              "Le résumé gonfle et les idées essentielles sont noyées",
              "Le résumé devient plus personnel"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La sélection sert précisément à éliminer l'accessoire pour ne garder que les idées essentielles, en vue d'un résumé au quart du volume."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Une idée essentielle sur la dépigmentation",
          "stepTheme": "Une idée essentielle sur la dépigmentation",
          "stepBadge": "Une idée essentielle sur la dépigmentation",
          "paragraphText": "Dans un texte de Clément WINSAVI sur la dépigmentation, le paragraphe 3 livre une seule idée essentielle.\n« La dépigmentation n'est donc pas sans conséquences diverses. Au premier rang, l'esthétique qu'elle escomptait est dégradée. »",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p03_q6",
            "type": "mcq",
            "prompt": "Le paragraphe 3 d'un texte sur la dépigmentation dit : « La dépigmentation n'est donc pas sans conséquences diverses. Au premier rang, l'esthétique qu'elle escomptait est dégradée. » Quelle idée essentielle faut-il retenir ?",
            "options": [
              "La dépigmentation est un critère de beauté en Afrique",
              "Les hommes se dépigmentent par plaisir",
              "La dépigmentation a des conséquences et l'esthétique recherchée est dégradée",
              "Les femmes doivent accepter leur peau naturelle"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le paragraphe affirme que la dépigmentation a des conséquences et que la beauté recherchée se dégrade : c'est l'idée essentielle."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la sélection des idées",
          "stepTheme": "Retenir : relier la sélection des idées",
          "stepBadge": "Retenir : relier la sélection des idées",
          "paragraphText": "Résumer, c'est d'abord trier.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p03_relier",
            "type": "match",
            "prompt": "Sélectionner les idées essentielles et leur enchaînement : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Ce qu'on supprime",
                "right": "Exemples, digressions, répétitions"
              },
              {
                "left": "Ce qu'on conserve",
                "right": "Les idées essentielles"
              },
              {
                "left": "Entre deux idées essentielles",
                "right": "Un connecteur logique"
              },
              {
                "left": "Longueur du résumé",
                "right": "Le quart du texte"
              }
            ],
            "explanation": "On supprime exemples, digressions, commentaires, parenthèses, répétitions, citations et expansions ; on garde les idées qui portent le raisonnement. On les relie par des connecteurs logiques. Tout garder fait échouer le résumé, qui doit tenir au quart du texte."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p03_q1",
          "type": "mcq",
          "prompt": "Sélectionner les idées essentielles d'un texte consiste à :",
          "options": [
            "Tout recopier sans rien enlever",
            "Supprimer les arguments illustratifs et conserver les idées essentielles",
            "Ne garder que les exemples",
            "Réécrire le texte avec ses propres idées"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Sélectionner, c'est supprimer les arguments illustratifs et ne garder que les idées essentielles."
        },
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p03_q2",
          "type": "mcq",
          "prompt": "Parmi les éléments suivants, lequel doit être supprimé lors de la sélection ?",
          "options": [
            "Une idée essentielle du texte",
            "La thèse de l'auteur",
            "Un exemple illustratif",
            "L'enchaînement logique des idées"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Les exemples illustratifs font partie des éléments à supprimer, avec les digressions, commentaires, parenthèses, répétitions, citations et expansions."
        },
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p03_q3",
          "type": "mcq",
          "prompt": "Dans un texte sur l'immigration clandestine, laquelle de ces phrases est une idée essentielle (et non un détail illustratif) ?",
          "options": [
            "Les clandestins sont entassés à 40 ou 50 sur des barques de pêche",
            "Une panne de moteur ou une trop grosse vague seront souvent mortelles",
            "Ils gagnent leur argent dans l'économie souterraine à Nouakchott",
            "Les difficultés rencontrées dans leurs pays poussent des milliers de jeunes Africains à préférer l'exode, même clandestin"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Cette phrase porte le raisonnement (la cause de l'exode) ; les autres sont des détails illustratifs à supprimer."
        },
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p03_q4",
          "type": "mcq",
          "prompt": "Dans l'enchaînement logique des idées essentielles d'un texte sur l'immigration, quel connecteur introduit la thèse, présentée comme la conclusion du raisonnement ?",
          "options": [
            "Depuis",
            "Par conséquent",
            "De plus",
            "Même si"
          ],
          "correctAnswerIndex": 1,
          "explanation": "« Par conséquent » introduit une conclusion : il convient pour amener la thèse, « réduire la pauvreté en Afrique est le moyen le plus efficace pour lutter contre l'immigration clandestine »."
        },
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p03_q5",
          "type": "mcq",
          "prompt": "Que se passe-t-il si l'on conserve les exemples illustratifs et les citations dans sa sélection ?",
          "options": [
            "Le résumé devient plus fidèle",
            "Le résumé respecte mieux le quart du volume",
            "Le résumé gonfle et les idées essentielles sont noyées",
            "Le résumé devient plus personnel"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La sélection sert précisément à éliminer l'accessoire pour ne garder que les idées essentielles, en vue d'un résumé au quart du volume."
        },
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p03_q6",
          "type": "mcq",
          "prompt": "Le paragraphe 3 d'un texte sur la dépigmentation dit : « La dépigmentation n'est donc pas sans conséquences diverses. Au premier rang, l'esthétique qu'elle escomptait est dégradée. » Quelle idée essentielle faut-il retenir ?",
          "options": [
            "La dépigmentation est un critère de beauté en Afrique",
            "Les hommes se dépigmentent par plaisir",
            "La dépigmentation a des conséquences et l'esthétique recherchée est dégradée",
            "Les femmes doivent accepter leur peau naturelle"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le paragraphe affirme que la dépigmentation a des conséquences et que la beauté recherchée se dégrade : c'est l'idée essentielle."
        },
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p03_relier",
          "type": "match",
          "prompt": "Sélectionner les idées essentielles et leur enchaînement : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Ce qu'on supprime",
              "right": "Exemples, digressions, répétitions"
            },
            {
              "left": "Ce qu'on conserve",
              "right": "Les idées essentielles"
            },
            {
              "left": "Entre deux idées essentielles",
              "right": "Un connecteur logique"
            },
            {
              "left": "Longueur du résumé",
              "right": "Le quart du texte"
            }
          ],
          "explanation": "On supprime exemples, digressions, commentaires, parenthèses, répétitions, citations et expansions ; on garde les idées qui portent le raisonnement. On les relie par des connecteurs logiques. Tout garder fait échouer le résumé, qui doit tenir au quart du texte."
        }
      ]
    },
    {
      "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p04",
      "order": 4,
      "title": "Reformuler les idées essentielles",
      "summary": "Reprendre les idées essentielles dans une expression personnelle, sans en altérer le sens.",
      "conceptExplanation": "Reformuler les idées essentielles d'un texte revient à les reprendre dans une expression personnelle sans en altérer le sens.\n• On peut utiliser des mots synonymes.\n• On peut utiliser des mots englobants ou génériques pour les énumérations.\n• On peut transformer des phrases complexes en phrases simples.\n• On peut transformer des phrases interrogatives directes en phrases interrogatives indirectes.\nAinsi, les deux premières idées essentielles du texte d'IMANI Ghana deviennent : « depuis quelque temps, de nombreux Africains conscients des risques et au péril de leur vie préfèrent émigrer en Europe pour fuir les problèmes rencontrés chez eux ». Et pour le texte de Clément WINSAVI, le paragraphe 1 devient : « En Afrique, la dépigmentation est un symbole de beauté et de réussite sociale » et « le phénomène est ancré dans la conscience collective féminine ».",
      "keyRule": "Reformuler, c'est dire la même chose avec ses propres mots : synonymes, mots englobants, phrases simplifiées, sans jamais altérer le sens.",
      "formulas": [],
      "workedExample": {
        "title": "Reformuler deux idées essentielles",
        "statement": "Les idées sélectionnées disent que l'océan Atlantique est devenu le cimetière de milliers d'émigrants et que les difficultés rencontrées dans leurs pays poussent des milliers de jeunes Africains à préférer l'exode, même clandestin. Reformule-les.",
        "methodSteps": [
          "On garde le sens des deux idées : des Africains émigrent au péril de leur vie pour fuir leurs difficultés.",
          "On remplace les expressions du texte par des synonymes : émigrer en Europe, fuir les problèmes rencontrés chez eux.",
          "On fusionne les deux idées en une seule phrase personnelle.",
          "Résultat de la leçon : « depuis quelque temps, de nombreux Africains conscients des risques et au péril de leur vie préfèrent émigrer en Europe pour fuir les problèmes rencontrés chez eux »."
        ],
        "conclusion": "La reformulation conserve exactement le sens des idées essentielles, dans une expression personnelle."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Reformuler une idée essentielle",
          "stepTheme": "Reformuler une idée essentielle",
          "stepBadge": "Reformuler une idée essentielle",
          "paragraphText": "• Reformuler : reprendre une idée essentielle dans une expression personnelle sans en altérer le sens.\nC'est l'étape qui se situe entre la sélection des idées et la rédaction du résumé.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p04_q1",
            "type": "mcq",
            "prompt": "Reformuler une idée essentielle, c'est :",
            "options": [
              "La recopier mot pour mot",
              "La reprendre dans une expression personnelle sans en altérer le sens",
              "La remplacer par son opinion personnelle",
              "La raccourcir en supprimant son sens"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Reformuler, c'est reprendre l'idée avec ses propres mots, sans en changer le sens."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Utiliser des mots synonymes",
          "stepTheme": "Utiliser des mots synonymes",
          "stepBadge": "Utiliser des mots synonymes",
          "paragraphText": "Premier procédé : remplacer les mots du texte par des mots synonymes.\nExemple : « préférer l'exode » devient « préfèrent émigrer en Europe », et les difficultés du pays deviennent « les problèmes rencontrés chez eux ».",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p04_q2",
            "type": "mcq",
            "prompt": "Quel procédé utilise la reformulation « préfèrent émigrer » pour remplacer « préférer l'exode » ?",
            "options": [
              "La citation",
              "La répétition",
              "Les mots synonymes",
              "La suppression de l'idée"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Émigrer est un synonyme d'exode dans ce contexte : la leçon range ce procédé parmi les mots synonymes."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Utiliser des mots englobants",
          "stepTheme": "Utiliser des mots englobants",
          "stepBadge": "Utiliser des mots englobants",
          "paragraphText": "Deuxième procédé : utiliser des mots englobants ou génériques pour les énumérations.\nAu lieu d'énumérer longuement, la reformulation regroupe : les droits humains, la démocratie, le syndicalisme et la protection de l'environnement deviennent la création d'un climat favorable sur les plans politique, social et économique.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p04_q3",
            "type": "mcq",
            "prompt": "À quoi servent les mots englobants ou génériques dans une reformulation ?",
            "options": [
              "À citer le texte exactement",
              "À remplacer les énumérations par un terme qui les regroupe",
              "À allonger le texte",
              "À changer le sens des idées"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Un mot englobant remplace toute une énumération par un terme générique qui la résume."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "methode",
          "stepTitle": "Transformer les phrases",
          "stepTheme": "Transformer les phrases",
          "stepBadge": "Transformer les phrases",
          "paragraphText": "Deux transformations de phrases sont possibles.\n• Transformer des phrases complexes en phrases simples.\n• Transformer des phrases interrogatives directes en phrases interrogatives indirectes.\nAinsi, la question « si même le risque de mort ne dissuade pas les clandestins, comment agir ? » devient, une fois reformulée, l'idée qu'il faut envisager des solutions au phénomène de l'immigration clandestine.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p04_q4",
            "type": "mcq",
            "prompt": "Quelle transformation peut-on appliquer aux phrases interrogatives directes quand on reformule ?",
            "options": [
              "Les supprimer",
              "Les garder telles quelles entre guillemets",
              "Les transformer en phrases interrogatives indirectes",
              "Les mettre en style télégraphique"
            ],
            "correctAnswerIndex": 2,
            "explanation": "On transforme les interrogatives directes en interrogatives indirectes ; on peut aussi simplifier les phrases complexes."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Reformuler n'est ni recopier ni déformer",
          "stepTheme": "Reformuler n'est ni recopier ni déformer",
          "stepBadge": "Reformuler n'est ni recopier ni déformer",
          "paragraphText": "Piège double : recopier les phrases du texte, ce n'est pas reformuler ; changer le sens d'une idée, ce n'est plus être fidèle.\nLa reformulation exige une expression personnelle et un sens strictement conservé.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p04_q5",
            "type": "mcq",
            "prompt": "Un élève recopie exactement une phrase du texte dans son résumé. Que faut-il en dire ?",
            "options": [
              "C'est une bonne reformulation",
              "Ce n'est pas une reformulation : il faut une expression personnelle sans altérer le sens",
              "C'est interdit seulement pour la première phrase",
              "C'est la méthode des mots englobants"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Reformuler suppose ses propres mots. Recopier le texte ne remplit pas la consigne d'expression personnelle."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Reformuler un paragraphe sur la dépigmentation",
          "stepTheme": "Reformuler un paragraphe sur la dépigmentation",
          "stepBadge": "Reformuler un paragraphe sur la dépigmentation",
          "paragraphText": "Exemple : le paragraphe 1 d'un texte de Clément WINSAVI sur la dépigmentation se reformule en deux phrases.\n« En Afrique, la dépigmentation est un symbole de beauté et de réussite sociale. »\n« Le phénomène est ancré dans la conscience collective féminine. »",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p04_q6",
            "type": "mcq",
            "prompt": "Un paragraphe affirme qu'en Afrique, le teint clair est considéré comme un critère de beauté et le signe d'une certaine aisance sociale. Quelle phrase en est une bonne reformulation ?",
            "options": [
              "Le teint clair est considéré comme un critère de beauté et le signe d'une certaine aisance sociale",
              "En Afrique, la dépigmentation est un symbole de beauté et de réussite sociale",
              "La dépigmentation artificielle est devenue un véritable phénomène de société",
              "Des femmes analphabètes à celles lettrées, toutes semblent ne pas pouvoir résister"
            ],
            "correctAnswerIndex": 1,
            "explanation": "« Symbole de beauté et de réussite sociale » reprend, avec d'autres mots, le critère de beauté et l'aisance sociale ; la première proposition recopie le texte."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la reformulation",
          "stepTheme": "Retenir : relier la reformulation",
          "stepBadge": "Retenir : relier la reformulation",
          "paragraphText": "Reformuler, c'est dire la même chose autrement.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p04_relier",
            "type": "match",
            "prompt": "Reformuler les idées essentielles : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Reformuler",
                "right": "Ses propres mots, le même sens"
              },
              {
                "left": "« préférer l'exode »",
                "right": "« préfèrent émigrer »"
              },
              {
                "left": "Une longue énumération",
                "right": "Un mot englobant"
              },
              {
                "left": "Recopier les phrases du texte",
                "right": "Ce n'est pas reformuler"
              }
            ],
            "explanation": "On reformule avec ses propres mots sans altérer le sens : synonymes (« préférer l'exode » devient « préfèrent émigrer »), mots englobants pour les énumérations, phrases simplifiées. Recopier n'est pas reformuler, et changer le sens n'est plus être fidèle."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p04_q1",
          "type": "mcq",
          "prompt": "Reformuler une idée essentielle, c'est :",
          "options": [
            "La recopier mot pour mot",
            "La reprendre dans une expression personnelle sans en altérer le sens",
            "La remplacer par son opinion personnelle",
            "La raccourcir en supprimant son sens"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Reformuler, c'est reprendre l'idée avec ses propres mots, sans en changer le sens."
        },
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p04_q2",
          "type": "mcq",
          "prompt": "Quel procédé utilise la reformulation « préfèrent émigrer » pour remplacer « préférer l'exode » ?",
          "options": [
            "La citation",
            "La répétition",
            "Les mots synonymes",
            "La suppression de l'idée"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Émigrer est un synonyme d'exode dans ce contexte : la leçon range ce procédé parmi les mots synonymes."
        },
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p04_q3",
          "type": "mcq",
          "prompt": "À quoi servent les mots englobants ou génériques dans une reformulation ?",
          "options": [
            "À citer le texte exactement",
            "À remplacer les énumérations par un terme qui les regroupe",
            "À allonger le texte",
            "À changer le sens des idées"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Un mot englobant remplace toute une énumération par un terme générique qui la résume."
        },
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p04_q4",
          "type": "mcq",
          "prompt": "Quelle transformation peut-on appliquer aux phrases interrogatives directes quand on reformule ?",
          "options": [
            "Les supprimer",
            "Les garder telles quelles entre guillemets",
            "Les transformer en phrases interrogatives indirectes",
            "Les mettre en style télégraphique"
          ],
          "correctAnswerIndex": 2,
          "explanation": "On transforme les interrogatives directes en interrogatives indirectes ; on peut aussi simplifier les phrases complexes."
        },
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p04_q5",
          "type": "mcq",
          "prompt": "Un élève recopie exactement une phrase du texte dans son résumé. Que faut-il en dire ?",
          "options": [
            "C'est une bonne reformulation",
            "Ce n'est pas une reformulation : il faut une expression personnelle sans altérer le sens",
            "C'est interdit seulement pour la première phrase",
            "C'est la méthode des mots englobants"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Reformuler suppose ses propres mots. Recopier le texte ne remplit pas la consigne d'expression personnelle."
        },
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p04_q6",
          "type": "mcq",
          "prompt": "Un paragraphe affirme qu'en Afrique, le teint clair est considéré comme un critère de beauté et le signe d'une certaine aisance sociale. Quelle phrase en est une bonne reformulation ?",
          "options": [
            "Le teint clair est considéré comme un critère de beauté et le signe d'une certaine aisance sociale",
            "En Afrique, la dépigmentation est un symbole de beauté et de réussite sociale",
            "La dépigmentation artificielle est devenue un véritable phénomène de société",
            "Des femmes analphabètes à celles lettrées, toutes semblent ne pas pouvoir résister"
          ],
          "correctAnswerIndex": 1,
          "explanation": "« Symbole de beauté et de réussite sociale » reprend, avec d'autres mots, le critère de beauté et l'aisance sociale ; la première proposition recopie le texte."
        },
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p04_relier",
          "type": "match",
          "prompt": "Reformuler les idées essentielles : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Reformuler",
              "right": "Ses propres mots, le même sens"
            },
            {
              "left": "« préférer l'exode »",
              "right": "« préfèrent émigrer »"
            },
            {
              "left": "Une longue énumération",
              "right": "Un mot englobant"
            },
            {
              "left": "Recopier les phrases du texte",
              "right": "Ce n'est pas reformuler"
            }
          ],
          "explanation": "On reformule avec ses propres mots sans altérer le sens : synonymes (« préférer l'exode » devient « préfèrent émigrer »), mots englobants pour les énumérations, phrases simplifiées. Recopier n'est pas reformuler, et changer le sens n'est plus être fidèle."
        }
      ]
    },
    {
      "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p05",
      "order": 5,
      "title": "Rédiger le résumé au quart de sa longueur",
      "summary": "Calculer le nombre de mots attendu, appliquer la marge de tolérance et respecter les contraintes du résumé.",
      "conceptExplanation": "Vient enfin la rédaction. Avant de rédiger, il faut calculer le nombre de mots que le texte final doit comporter.\n• Par exemple, un texte de 801 mots se réduit au quart en 200 mots.\n• La marge de tolérance est de plus ou moins 10 pour cent, soit 20 mots en moins ou en plus : la production doit être comprise entre 180 et 220 mots. Un modèle rédigé en classe compte 194 mots.\n• Les contraintes de l'exercice : respecter l'ordre des idées du texte ; rédiger dans une expression personnelle ; éviter le style télégraphique ; respecter le système énonciatif, c'est-à-dire utiliser les indices de personne du texte et respecter le système verbal ; se conformer à la consigne du nombre de mots à respecter ; présenter sa production en un bloc, c'est-à-dire sans faire des paragraphes.",
      "keyRule": "Avant d'écrire : calculer le quart du texte, appliquer la marge de plus ou moins 10 pour cent, puis rédiger en un seul bloc, dans l'ordre des idées et en expression personnelle.",
      "formulas": [],
      "workedExample": {
        "title": "Rédiger le résumé d'un texte de 801 mots",
        "statement": "Un texte argumentatif compte 801 mots. Calcule la longueur attendue pour sa réduction au quart, puis indique les règles de rédaction à respecter.",
        "methodSteps": [
          "Calcul : le quart de 801 mots donne 200 mots.",
          "Marge de tolérance de plus ou moins 10 pour cent : 20 mots en moins ou en plus, donc un résumé compris entre 180 et 220 mots.",
          "Rédaction : les idées essentielles reformulées sont enchaînées dans l'ordre du texte, reliées par des connecteurs comme « toutefois » et « par conséquent », en expression personnelle.",
          "Présentation : le résumé est écrit en un seul bloc, sans paragraphes ; il compte 194 mots, donc dans la fourchette autorisée."
        ],
        "conclusion": "Le quart de 801 mots fait environ 200 mots, avec une marge de 180 à 220 mots. On rédige dans l'ordre des idées, en expression personnelle, sans style télégraphique et en un seul bloc."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "methode",
          "stepTitle": "Calculer le nombre de mots attendu",
          "stepTheme": "Calculer le nombre de mots attendu",
          "stepBadge": "Calculer le nombre de mots attendu",
          "paragraphText": "Première opération : avant de rédiger, calculer le nombre de mots que la production doit comporter.\nPour un texte de 801 mots, la réduction au quart revient à 200 mots.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p05_q1",
            "type": "mcq",
            "prompt": "Un texte argumentatif compte 801 mots. Combien de mots sa réduction au quart doit-elle comporter ?",
            "options": [
              "100 mots",
              "200 mots",
              "400 mots",
              "801 mots"
            ],
            "correctAnswerIndex": 1,
            "explanation": "801 divisé par 4 ≈ 200 mots."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "La marge de tolérance",
          "stepTheme": "La marge de tolérance",
          "stepBadge": "La marge de tolérance",
          "paragraphText": "La marge de tolérance est de plus ou moins 10 pour cent.\nPour une production de 200 mots, cela fait 20 mots en moins ou en plus : elle doit être comprise entre 180 et 220 mots.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p05_q2",
            "type": "mcq",
            "prompt": "La réduction au quart d'un texte doit compter 200 mots, avec une marge de tolérance de plus ou moins 10 pour cent. Entre quels nombres de mots doit-elle être comprise ?",
            "options": [
              "Entre 200 et 220 mots",
              "Entre 100 et 200 mots",
              "Entre 190 et 210 mots",
              "Entre 180 et 220 mots"
            ],
            "correctAnswerIndex": 3,
            "explanation": "200 mots moins 20 et plus 20 : la fourchette va de 180 à 220 mots."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Respecter l'ordre des idées et le système énonciatif",
          "stepTheme": "Respecter l'ordre des idées et le système énonciatif",
          "stepBadge": "Respecter l'ordre des idées et le système énonciatif",
          "paragraphText": "Deux contraintes du résumé portent sur la fidélité au texte.\n• Respecter l'ordre des idées du texte.\n• Respecter le système énonciatif : utiliser les indices de personne du texte et respecter le système verbal.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p05_q3",
            "type": "mcq",
            "prompt": "Que signifie respecter le système énonciatif dans un résumé ?",
            "options": [
              "Écrire à la première personne même si le texte est à la troisième",
              "Utiliser les indices de personne du texte et respecter le système verbal",
              "Changer tous les temps du texte au passé",
              "Supprimer tous les pronoms"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Respecter le système énonciatif, c'est garder les indices de personne du texte et son système de temps."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Le style télégraphique est à éviter",
          "stepTheme": "Le style télégraphique est à éviter",
          "stepBadge": "Le style télégraphique est à éviter",
          "paragraphText": "Parmi les contraintes du résumé, il faut éviter le style télégraphique.\nOn rédige en phrases complètes et liées, dans une expression personnelle, et non en notes abrégées.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p05_q4",
            "type": "mcq",
            "prompt": "Que faut-il éviter dans la rédaction du résumé ?",
            "options": [
              "Les phrases complètes",
              "Les connecteurs logiques",
              "Le style télégraphique",
              "L'expression personnelle"
            ],
            "correctAnswerIndex": 2,
            "explanation": "On écrit des phrases complètes et liées : le style télégraphique (notes abrégées) est à éviter."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "methode",
          "stepTitle": "Présenter sa production en un bloc",
          "stepTheme": "Présenter sa production en un bloc",
          "stepBadge": "Présenter sa production en un bloc",
          "paragraphText": "Dernière contrainte de présentation : présenter sa production en un bloc, c'est-à-dire sans faire des paragraphes.\nUn seul bloc de texte, du début à la fin.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p05_q5",
            "type": "mcq",
            "prompt": "Comment le résumé doit-il être présenté ?",
            "options": [
              "En plusieurs paragraphes numérotés",
              "En un bloc, sans faire des paragraphes",
              "En liste de phrases numérotées",
              "En tableau de deux colonnes"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La consigne est explicite : la production se présente en un seul bloc, sans paragraphes."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Un modèle de 194 mots",
          "stepTheme": "Un modèle de 194 mots",
          "stepBadge": "Un modèle de 194 mots",
          "paragraphText": "Un modèle rédigé en classe pour un texte de 801 mots sur l'immigration commence ainsi : « Depuis plusieurs années, de nombreux jeunes africains conscients des risques et au péril de leur vie, préfèrent émigrer en Europe pour fuir les problèmes rencontrés chez eux ».\nIl compte 194 mots : il est donc conforme à la fourchette de 180 à 220 mots.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p05_q6",
            "type": "mcq",
            "prompt": "La réduction au quart d'un texte de 801 mots doit compter entre 180 et 220 mots. Une production de 194 mots est-elle conforme à la consigne ?",
            "options": [
              "Non, car il dépasse 220 mots",
              "Non, car il est en dessous de 180 mots",
              "Oui, car 194 est compris entre 180 et 220 mots",
              "Oui, car tout nombre de mots est accepté"
            ],
            "correctAnswerIndex": 2,
            "explanation": "194 se situe entre 180 et 220 : la longueur respecte le quart avec sa marge de tolérance."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la rédaction du résumé",
          "stepTheme": "Retenir : relier la rédaction du résumé",
          "stepBadge": "Retenir : relier la rédaction du résumé",
          "paragraphText": "Le résumé obéit à des contraintes précises de longueur et de présentation.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p05_relier",
            "type": "match",
            "prompt": "Rédiger le résumé au quart de sa longueur : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Texte de 801 mots",
                "right": "Résumé d'environ 200 mots"
              },
              {
                "left": "Marge de tolérance",
                "right": "Plus ou moins 10 %"
              },
              {
                "left": "Présentation",
                "right": "Un seul bloc, sans paragraphes"
              },
              {
                "left": "Style télégraphique",
                "right": "À éviter"
              }
            ],
            "explanation": "Le résumé fait le quart du texte : 801 mots donnent environ 200 mots, avec une marge de plus ou moins 10 %, soit 20 mots. On respecte l'ordre des idées et le système énonciatif, on écrit des phrases complètes et l'on présente le tout en un seul bloc."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p05_q1",
          "type": "mcq",
          "prompt": "Un texte argumentatif compte 801 mots. Combien de mots sa réduction au quart doit-elle comporter ?",
          "options": [
            "100 mots",
            "200 mots",
            "400 mots",
            "801 mots"
          ],
          "correctAnswerIndex": 1,
          "explanation": "801 divisé par 4 ≈ 200 mots."
        },
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p05_q2",
          "type": "mcq",
          "prompt": "La réduction au quart d'un texte doit compter 200 mots, avec une marge de tolérance de plus ou moins 10 pour cent. Entre quels nombres de mots doit-elle être comprise ?",
          "options": [
            "Entre 200 et 220 mots",
            "Entre 100 et 200 mots",
            "Entre 190 et 210 mots",
            "Entre 180 et 220 mots"
          ],
          "correctAnswerIndex": 3,
          "explanation": "200 mots moins 20 et plus 20 : la fourchette va de 180 à 220 mots."
        },
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p05_q3",
          "type": "mcq",
          "prompt": "Que signifie respecter le système énonciatif dans un résumé ?",
          "options": [
            "Écrire à la première personne même si le texte est à la troisième",
            "Utiliser les indices de personne du texte et respecter le système verbal",
            "Changer tous les temps du texte au passé",
            "Supprimer tous les pronoms"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Respecter le système énonciatif, c'est garder les indices de personne du texte et son système de temps."
        },
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p05_q4",
          "type": "mcq",
          "prompt": "Que faut-il éviter dans la rédaction du résumé ?",
          "options": [
            "Les phrases complètes",
            "Les connecteurs logiques",
            "Le style télégraphique",
            "L'expression personnelle"
          ],
          "correctAnswerIndex": 2,
          "explanation": "On écrit des phrases complètes et liées : le style télégraphique (notes abrégées) est à éviter."
        },
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p05_q5",
          "type": "mcq",
          "prompt": "Comment le résumé doit-il être présenté ?",
          "options": [
            "En plusieurs paragraphes numérotés",
            "En un bloc, sans faire des paragraphes",
            "En liste de phrases numérotées",
            "En tableau de deux colonnes"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La consigne est explicite : la production se présente en un seul bloc, sans paragraphes."
        },
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p05_q6",
          "type": "mcq",
          "prompt": "La réduction au quart d'un texte de 801 mots doit compter entre 180 et 220 mots. Une production de 194 mots est-elle conforme à la consigne ?",
          "options": [
            "Non, car il dépasse 220 mots",
            "Non, car il est en dessous de 180 mots",
            "Oui, car 194 est compris entre 180 et 220 mots",
            "Oui, car tout nombre de mots est accepté"
          ],
          "correctAnswerIndex": 2,
          "explanation": "194 se situe entre 180 et 220 : la longueur respecte le quart avec sa marge de tolérance."
        },
        {
          "id": "terminale_a1_francais_ee_l03_resume_texte_argumentatif_p05_relier",
          "type": "match",
          "prompt": "Rédiger le résumé au quart de sa longueur : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Texte de 801 mots",
              "right": "Résumé d'environ 200 mots"
            },
            {
              "left": "Marge de tolérance",
              "right": "Plus ou moins 10 %"
            },
            {
              "left": "Présentation",
              "right": "Un seul bloc, sans paragraphes"
            },
            {
              "left": "Style télégraphique",
              "right": "À éviter"
            }
          ],
          "explanation": "Le résumé fait le quart du texte : 801 mots donnent environ 200 mots, avec une marge de plus ou moins 10 %, soit 20 mots. On respecte l'ordre des idées et le système énonciatif, on écrit des phrases complètes et l'on présente le tout en un seul bloc."
        }
      ]
    }
  ]
};
