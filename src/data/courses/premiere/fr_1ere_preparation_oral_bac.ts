import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Préparation à l’épreuve orale de français au baccalauréat » (format v2 : mini-leçons de 5 à 8 étapes).
// Source : https://lyc.ecole-ci.org/course/view.php?id=1887
export const FR_1ERE_SF_L10_PREPARATION_ORAL_BAC: CurriculumChapter = {
  "id": "premiere_a1_francais_sf_l10_preparation_oral_bac",
  "subjectId": "francais",
  "gradeLevel": "premiere_a1",
  "alsoForGrades": [
    "premiere_a2",
    "premiere_c",
    "premiere_d"
  ],
  "order": 10,
  "title": "Leçon 10 : Préparation à l’épreuve orale de français au baccalauréat",
  "summary": "Pour ne pas faire piètre figure à l’oral, les élèves apprennent, à partir de textes d’œuvres intégrales ou de groupements de textes au programme, à situer un texte, formuler l’hypothèse générale, déterminer les axes de lecture et les entrées pertinentes, puis justifier leurs choix.",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=1887",
  "points": [
    {
      "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p01",
      "order": 1,
      "title": "Présentation de l’épreuve orale",
      "summary": "Un exposé oral sur l’œuvre intégrale et le groupement de textes, qui évalue la communication orale et la lecture méthodique.",
      "conceptExplanation": "L’épreuve orale de français au baccalauréat est une évaluation en rapport avec l’étude de l’œuvre intégrale et le groupement de textes. C’est un exposé oral qui vise, d’une part, à évaluer l’aptitude du candidat à communiquer à l’oral et, d’autre part, à vérifier son niveau de maîtrise de la lecture méthodique.\nElle vise à vérifier l’appropriation des habiletés suivantes : situer le texte ; lire de façon expressive le texte ; formuler une hypothèse de lecture ; vérifier l’hypothèse formulée ; faire le bilan de la vérification ; s’exprimer aisément dans un langage correct ; répondre de façon argumentée aux questions posées par l’examinateur.\nDeux extraits de théâtre servent d’exemples : « Le procès », extrait du Mariage de Figaro de Beaumarchais, et « La révolte », extrait de L’Île des esclaves de Marivaux.",
      "keyRule": "L’oral évalue deux choses : communiquer à l’oral et maîtriser la lecture méthodique.",
      "formulas": [],
      "workedExample": {
        "title": "Les habiletés vérifiées le jour de l’oral",
        "statement": "Un candidat sait réciter son cours mais ne sait ni situer le texte ni formuler d’hypothèse. Est-il prêt pour l’épreuve, selon la leçon ?",
        "methodSteps": [
          "L’épreuve vérifie d’abord la capacité à situer le texte : habileté manquante.",
          "Elle vérifie ensuite la formulation et la vérification d’une hypothèse de lecture : habileté manquante aussi.",
          "Elle vérifie enfin l’expression aisée en langage correct et les réponses argumentées à l’examinateur."
        ],
        "conclusion": "Connaître le cours ne suffit pas : les habiletés de lecture méthodique sont au cœur de l’épreuve."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Une épreuve d’œuvre et de groupement",
          "stepTheme": "Une épreuve d’œuvre et de groupement",
          "stepBadge": "Une épreuve d’œuvre et de groupement",
          "paragraphText": "• Épreuve orale : évaluation en rapport avec l’étude de l’œuvre intégrale et le groupement de textes.\nElle prend la forme d’un exposé oral du candidat.",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p01_q1",
            "type": "mcq",
            "prompt": "L’épreuve orale de français porte sur :",
            "options": [
              "Un exercice écrit de grammaire",
              "L’étude de l’œuvre intégrale et le groupement de textes, sous forme d’exposé oral",
              "Une dictée collective",
              "Un résumé de texte écrit"
            ],
            "correctAnswerIndex": 1,
            "explanation": "C’est la présentation officielle de l’épreuve dans la leçon."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Communiquer et lire méthodiquement",
          "stepTheme": "Communiquer et lire méthodiquement",
          "stepBadge": "Communiquer et lire méthodiquement",
          "paragraphText": "Propriété : l’exposé vise deux objectifs à la fois.\n• Évaluer l’aptitude à communiquer à l’oral\n• Vérifier le niveau de maîtrise de la lecture méthodique",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p01_q2",
            "type": "fill_words",
            "prompt": "L’exposé oral de français vérifie notamment la maîtrise de la lecture ___.",
            "options": [
              "méthodique",
              "rapide",
              "silencieuse"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Communication orale et lecture méthodique : les deux visées de l’épreuve."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Les habiletés à approprier",
          "stepTheme": "Les habiletés à approprier",
          "stepBadge": "Les habiletés à approprier",
          "paragraphText": "Propriété : la leçon liste les habiletés vérifiées.\n• Situer le texte et le lire de façon expressive\n• Formuler une hypothèse, la vérifier, faire le bilan\n• S’exprimer aisément en langage correct et répondre de façon argumentée",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p01_q3",
            "type": "mcq",
            "prompt": "À l’épreuve orale de français du baccalauréat, laquelle de ces habiletés est évaluée ?",
            "options": [
              "Dessiner le portrait de l’auteur",
              "Formuler une hypothèse de lecture et la vérifier",
              "Traduire le texte en anglais",
              "Apprendre le texte par cœur"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Formuler puis vérifier l’hypothèse de lecture fait partie des habiletés officielles."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Réduire l’oral à une récitation",
          "stepTheme": "Réduire l’oral à une récitation",
          "stepBadge": "Réduire l’oral à une récitation",
          "paragraphText": "Piège : préparer l’oral comme une simple récitation du cours.\nL’examinateur attend une lecture méthodique du texte tiré et des réponses argumentées, pas un texte appris par cœur.",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p01_q4",
            "type": "true_false",
            "prompt": "Préparer l’oral de français comme une récitation apprise par cœur est insuffisant.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : l’épreuve demande une lecture méthodique : situer le texte, formuler une hypothèse, la vérifier, faire un bilan."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Deux extraits pour s’entraîner",
          "stepTheme": "Deux extraits pour s’entraîner",
          "stepBadge": "Deux extraits pour s’entraîner",
          "paragraphText": "Exemple : deux extraits de théâtre servent à s’entraîner.\n• « Le procès », Beaumarchais, Le Mariage de Figaro, acte III, scène 15, 1784\n• « La révolte », Marivaux, L’Île des esclaves, acte I, scène 1, 1725",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p01_q5",
            "type": "fill_words",
            "prompt": "« Le procès » est un extrait du Mariage de Figaro de ___, pièce de 1784.",
            "options": [
              "Beaumarchais",
              "Marivaux",
              "Molière"
            ],
            "correctAnswerIndex": 0,
            "explanation": "« Le procès » est un extrait du Mariage de Figaro de Beaumarchais ; « La révolte » est tiré de L’Île des esclaves de Marivaux."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier l'épreuve orale",
          "stepTheme": "Retenir : relier l'épreuve orale",
          "stepBadge": "Retenir : relier l'épreuve orale",
          "paragraphText": "L'oral n'est pas une récitation du cours.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p01_relier",
            "type": "match",
            "prompt": "Présentation de l'épreuve orale de français : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Support de l'épreuve orale",
                "right": "Œuvre intégrale et groupement de textes"
              },
              {
                "left": "Objectifs de l'exposé",
                "right": "Communiquer et lire méthodiquement"
              },
              {
                "left": "« Le procès »",
                "right": "Extrait du Mariage de Figaro"
              },
              {
                "left": "Récitation du cours",
                "right": "Ce que l'examinateur n'attend pas"
              }
            ],
            "explanation": "L'épreuve orale porte sur l'œuvre intégrale et le groupement de textes étudiés. Elle évalue l'aptitude à communiquer à l'oral et la maîtrise de la lecture méthodique : situer, lire, formuler une hypothèse, la vérifier. On s'entraîne par exemple sur « Le procès » de Beaumarchais."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p01_q1",
          "type": "mcq",
          "prompt": "L’épreuve orale de français porte sur :",
          "options": [
            "Un exercice écrit de grammaire",
            "L’étude de l’œuvre intégrale et le groupement de textes, sous forme d’exposé oral",
            "Une dictée collective",
            "Un résumé de texte écrit"
          ],
          "correctAnswerIndex": 1,
          "explanation": "C’est la présentation officielle de l’épreuve dans la leçon."
        },
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p01_q2",
          "type": "fill_words",
          "prompt": "L’exposé oral de français vérifie notamment la maîtrise de la lecture ___.",
          "options": [
            "méthodique",
            "rapide",
            "silencieuse"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Communication orale et lecture méthodique : les deux visées de l’épreuve."
        },
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p01_q3",
          "type": "mcq",
          "prompt": "À l’épreuve orale de français du baccalauréat, laquelle de ces habiletés est évaluée ?",
          "options": [
            "Dessiner le portrait de l’auteur",
            "Formuler une hypothèse de lecture et la vérifier",
            "Traduire le texte en anglais",
            "Apprendre le texte par cœur"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Formuler puis vérifier l’hypothèse de lecture fait partie des habiletés officielles."
        },
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p01_q4",
          "type": "true_false",
          "prompt": "Préparer l’oral de français comme une récitation apprise par cœur est insuffisant.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : l’épreuve demande une lecture méthodique : situer le texte, formuler une hypothèse, la vérifier, faire un bilan."
        },
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p01_q5",
          "type": "fill_words",
          "prompt": "« Le procès » est un extrait du Mariage de Figaro de ___, pièce de 1784.",
          "options": [
            "Beaumarchais",
            "Marivaux",
            "Molière"
          ],
          "correctAnswerIndex": 0,
          "explanation": "« Le procès » est un extrait du Mariage de Figaro de Beaumarchais ; « La révolte » est tiré de L’Île des esclaves de Marivaux."
        },
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p01_relier",
          "type": "match",
          "prompt": "Présentation de l'épreuve orale de français : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Support de l'épreuve orale",
              "right": "Œuvre intégrale et groupement de textes"
            },
            {
              "left": "Objectifs de l'exposé",
              "right": "Communiquer et lire méthodiquement"
            },
            {
              "left": "« Le procès »",
              "right": "Extrait du Mariage de Figaro"
            },
            {
              "left": "Récitation du cours",
              "right": "Ce que l'examinateur n'attend pas"
            }
          ],
          "explanation": "L'épreuve orale porte sur l'œuvre intégrale et le groupement de textes étudiés. Elle évalue l'aptitude à communiquer à l'oral et la maîtrise de la lecture méthodique : situer, lire, formuler une hypothèse, la vérifier. On s'entraîne par exemple sur « Le procès » de Beaumarchais."
        }
      ]
    },
    {
      "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p02",
      "order": 2,
      "title": "Les dispositions organisationnelles et la préparation",
      "summary": "Convocation, liste des textes, tenue, puis quinze minutes de préparation avant un exposé de quinze minutes.",
      "conceptExplanation": "Avant l’épreuve, le candidat doit remplir plusieurs conditions : retirer sa convocation et s’assurer que toutes les informations qui y figurent sont correctes — nom et prénoms correctement reportés, langues mentionnées conformes ; retirer la liste des textes étudiés en classe, signée par le professeur de français et par le chef d’établissement — les candidats libres retirent cette liste à la DRENA où ils ont été inscrits ; se rendre dans son centre pour prendre connaissance de la programmation.\nLe jour de l’épreuve, la tenue officielle de l’école est exigée pour les candidats officiels, et une tenue décente pour les candidats libres. Une fois dans la salle, le candidat présente sa convocation, sa pièce d’identité et la liste des textes étudiés, puis émarge.\nL’épreuve proprement dite commence par un temps de préparation : le candidat a droit à quinze minutes de préparation après le choix du texte, parmi ceux étudiés en classe. L’exposé dure ensuite quinze minutes.",
      "keyRule": "Avant l’oral : convocation vérifiée, liste des textes signée, pièce d’identité ; puis 15 minutes de préparation et 15 minutes d’exposé.",
      "formulas": [],
      "workedExample": {
        "title": "Vérifier sa convocation",
        "statement": "Un candidat découvre que son prénom est mal reporté sur sa convocation. Que doit-il faire, selon la leçon ?",
        "methodSteps": [
          "La leçon demande de retirer sa convocation et de s’assurer que toutes les informations sont correctes.",
          "Nom, prénoms et langues mentionnées doivent être vérifiés.",
          "Une erreur repérée doit être signalée pour correction avant l’épreuve, et non découverte dans la salle."
        ],
        "conclusion": "La vérification de la convocation fait partie des dispositions à remplir avant l’épreuve."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La liste des textes étudiés",
          "stepTheme": "La liste des textes étudiés",
          "stepBadge": "La liste des textes étudiés",
          "paragraphText": "• Liste des textes : document des textes étudiés en classe, signé par le professeur de français et par le chef d’établissement.\nLes candidats libres la retirent à la DRENA où ils ont été inscrits.",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p02_q1",
            "type": "fill_words",
            "prompt": "La liste des textes étudiés est signée par le professeur de français et par le chef d’___.",
            "options": [
              "établissement",
              "orchestre",
              "équipe"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Cette double signature, du professeur de français et du chef d’établissement, est exigée le jour de l’épreuve."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Les pièces à présenter dans la salle",
          "stepTheme": "Les pièces à présenter dans la salle",
          "stepBadge": "Les pièces à présenter dans la salle",
          "paragraphText": "Propriété : une fois dans la salle, le candidat présente trois éléments puis émarge.\n• Sa convocation\n• Sa pièce d’identité\n• La liste des textes étudiés",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p02_q2",
            "type": "mcq",
            "prompt": "Dans la salle, avant d’émarger, le candidat présente :",
            "options": [
              "Son bulletin de notes uniquement",
              "Sa convocation, sa pièce d’identité et la liste des textes étudiés",
              "Son cahier de cours complet",
              "Une autorisation parentale"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Ce sont les trois pièces énumérées par la leçon."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "La tenue le jour de l’épreuve",
          "stepTheme": "La tenue le jour de l’épreuve",
          "stepBadge": "La tenue le jour de l’épreuve",
          "paragraphText": "Propriété : la tenue officielle de l’école est exigée pour les candidats officiels.\nQuant aux candidats libres, ils sont priés de porter une tenue décente.",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p02_q3",
            "type": "true_false",
            "prompt": "Pour un candidat officiel, n’importe quelle tenue propre suffit le jour de l’épreuve orale.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : le candidat officiel porte la tenue officielle de son école."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Négliger la programmation du centre",
          "stepTheme": "Négliger la programmation du centre",
          "stepBadge": "Négliger la programmation du centre",
          "paragraphText": "Piège : attendre le jour même pour découvrir son centre et son heure de passage.\nLa leçon demande de se rendre dans son centre pour prendre connaissance de la programmation établie par le secrétariat du centre d’examen.",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p02_q4",
            "type": "mcq",
            "prompt": "Avant l’épreuve, le candidat doit se rendre dans son centre pour :",
            "options": [
              "Passer l’oral en avance",
              "Prendre connaissance de la programmation établie par le secrétariat",
              "Choisir son examinateur",
              "Retirer son diplôme"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La connaissance préalable de la programmation fait partie des dispositions organisationnelles."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Quinze minutes, puis quinze minutes",
          "stepTheme": "Quinze minutes, puis quinze minutes",
          "stepBadge": "Quinze minutes, puis quinze minutes",
          "paragraphText": "Exemple de déroulement : après le choix du texte parmi ceux étudiés en classe, le candidat dispose de quinze minutes de préparation.\nSon exposé dure ensuite quinze minutes.",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p02_q5",
            "type": "fill_words",
            "prompt": "Après le choix du texte, le candidat dispose de ___ minutes de préparation.",
            "options": [
              "quinze",
              "cinq",
              "trente"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Quinze minutes de préparation, puis quinze minutes d’exposé : les deux durées de la leçon."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier l'organisation de l'oral",
          "stepTheme": "Retenir : relier l'organisation de l'oral",
          "stepBadge": "Retenir : relier l'organisation de l'oral",
          "paragraphText": "L'organisation se prépare avant le jour de l'épreuve.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p02_relier",
            "type": "match",
            "prompt": "Les dispositions pratiques de l'oral de français : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Liste des textes",
                "right": "Signée par le professeur et le chef d'établissement"
              },
              {
                "left": "À présenter dans la salle",
                "right": "Convocation, pièce d'identité, liste"
              },
              {
                "left": "Temps de préparation",
                "right": "Quinze minutes"
              },
              {
                "left": "Candidats officiels",
                "right": "Tenue de l'école exigée"
              }
            ],
            "explanation": "La liste des textes étudiés est signée par le professeur et le chef d'établissement. Dans la salle, on présente sa convocation, sa pièce d'identité et la liste, puis on émarge. Après le choix du texte, on a quinze minutes de préparation puis quinze minutes d'exposé. On repère son centre à l'avance."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p02_q1",
          "type": "fill_words",
          "prompt": "La liste des textes étudiés est signée par le professeur de français et par le chef d’___.",
          "options": [
            "établissement",
            "orchestre",
            "équipe"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Cette double signature, du professeur de français et du chef d’établissement, est exigée le jour de l’épreuve."
        },
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p02_q2",
          "type": "mcq",
          "prompt": "Dans la salle, avant d’émarger, le candidat présente :",
          "options": [
            "Son bulletin de notes uniquement",
            "Sa convocation, sa pièce d’identité et la liste des textes étudiés",
            "Son cahier de cours complet",
            "Une autorisation parentale"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Ce sont les trois pièces énumérées par la leçon."
        },
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p02_q3",
          "type": "true_false",
          "prompt": "Pour un candidat officiel, n’importe quelle tenue propre suffit le jour de l’épreuve orale.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Faux : le candidat officiel porte la tenue officielle de son école."
        },
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p02_q4",
          "type": "mcq",
          "prompt": "Avant l’épreuve, le candidat doit se rendre dans son centre pour :",
          "options": [
            "Passer l’oral en avance",
            "Prendre connaissance de la programmation établie par le secrétariat",
            "Choisir son examinateur",
            "Retirer son diplôme"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La connaissance préalable de la programmation fait partie des dispositions organisationnelles."
        },
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p02_q5",
          "type": "fill_words",
          "prompt": "Après le choix du texte, le candidat dispose de ___ minutes de préparation.",
          "options": [
            "quinze",
            "cinq",
            "trente"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Quinze minutes de préparation, puis quinze minutes d’exposé : les deux durées de la leçon."
        },
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p02_relier",
          "type": "match",
          "prompt": "Les dispositions pratiques de l'oral de français : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Liste des textes",
              "right": "Signée par le professeur et le chef d'établissement"
            },
            {
              "left": "À présenter dans la salle",
              "right": "Convocation, pièce d'identité, liste"
            },
            {
              "left": "Temps de préparation",
              "right": "Quinze minutes"
            },
            {
              "left": "Candidats officiels",
              "right": "Tenue de l'école exigée"
            }
          ],
          "explanation": "La liste des textes étudiés est signée par le professeur et le chef d'établissement. Dans la salle, on présente sa convocation, sa pièce d'identité et la liste, puis on émarge. Après le choix du texte, on a quinze minutes de préparation puis quinze minutes d'exposé. On repère son centre à l'avance."
        }
      ]
    },
    {
      "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p03",
      "order": 3,
      "title": "L’exposé articulé : situer le texte et le lire",
      "summary": "Articuler les étapes par des transitions, puis situer le texte à partir du paratexte et lire de façon expressive.",
      "conceptExplanation": "L’exposé dure quinze minutes et doit montrer la maîtrise des différentes étapes de la lecture méthodique. Ces étapes doivent être articulées logiquement pendant la présentation, c’est-à-dire établir des transitions entre les différentes parties. Il faut éviter une présentation décousue et mécanique du genre : situation, lecture, hypothèse générale, énumérées sans lien.\nLa situation du texte comporte : la présentation du passage à partir du paratexte, l’évocation des faits importants qui précèdent et qui facilitent la compréhension du passage, et le rappel de l’axe d’étude.\nVient ensuite la lecture : elle doit être expressive et bien articulée.",
      "keyRule": "Un bon exposé relie ses étapes par des transitions ; la situation donne paratexte, faits antérieurs et axe d’étude.",
      "formulas": [],
      "workedExample": {
        "title": "Situer « Le procès » de Beaumarchais",
        "statement": "Situation modèle de la leçon pour « Le procès » : quels éléments doit-elle contenir ?",
        "methodSteps": [
          "Présentation par le paratexte : « Le procès », extrait du Mariage de Figaro, acte III, scène 15, de Beaumarchais ; troisième texte d’un groupement de quatre textes.",
          "Axe d’étude rappelé : les rapports entre maître et valets dans le théâtre français des XVIIe et XVIIIe siècles.",
          "Faits qui précèdent : Figaro, valet du comte Almaviva, a emprunté de l’argent à Marceline et lui a promis le mariage ; l’affaire est portée devant la justice et un procès s’ouvre."
        ],
        "conclusion": "Paratexte, axe d’étude et faits antérieurs : la situation modèle contient les trois éléments."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Articuler les étapes de l’exposé",
          "stepTheme": "Articuler les étapes de l’exposé",
          "stepBadge": "Articuler les étapes de l’exposé",
          "paragraphText": "• Articulation de l’exposé : relier logiquement les étapes de la lecture méthodique par des transitions.\nLa leçon déconseille la présentation décousue et mécanique qui énumère les étapes sans lien.",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p03_q1",
            "type": "fill_words",
            "prompt": "Pendant l’exposé, les étapes de la lecture méthodique sont reliées par des ___.",
            "options": [
              "transitions",
              "silences",
              "titres"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Des transitions explicites relient situation, lecture, hypothèse et vérification."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "La situation du texte",
          "stepTheme": "La situation du texte",
          "stepBadge": "La situation du texte",
          "paragraphText": "• Situation : première étape de la lecture méthodique dans l’exposé.\nElle présente le passage à partir du paratexte, évoque les faits importants qui précèdent et rappelle l’axe d’étude.",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p03_q2",
            "type": "mcq",
            "prompt": "La situation du texte doit comporter :",
            "options": [
              "La biographie complète de l’auteur",
              "La présentation du passage par le paratexte, les faits importants qui précèdent et le rappel de l’axe d’étude",
              "Le bilan de la vérification",
              "Les questions de l’examinateur"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Ce sont les trois contenus de la situation selon la leçon."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "L’axe d’étude du groupement",
          "stepTheme": "L’axe d’étude du groupement",
          "stepBadge": "L’axe d’étude du groupement",
          "paragraphText": "Propriété : la situation rappelle l’axe d’étude du groupement auquel appartient le texte.\nPour « Le procès » : les rapports entre maître et valets dans le théâtre français des XVIIe et XVIIIe siècles.",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p03_q3",
            "type": "true_false",
            "prompt": "L’axe d’étude du groupement de « Le procès » porte sur les rapports entre maîtres et valets dans le théâtre français des XVIIe et XVIIIe siècles.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : c’est l’axe qui relie les textes du groupement (Marivaux, Beaumarchais…)."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Une présentation décousue et mécanique",
          "stepTheme": "Une présentation décousue et mécanique",
          "stepBadge": "Une présentation décousue et mécanique",
          "paragraphText": "Piège signalé par la leçon : enchaîner « situation, lecture, hypothèse générale » comme une liste apprise.\nL’examinateur attend un exposé construit, où chaque étape est annoncée et reliée à la précédente.",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p03_q4",
            "type": "mcq",
            "prompt": "Quel défaut d’exposé la leçon demande-t-elle d’éviter ?",
            "options": [
              "Parler trop lentement",
              "La présentation décousue et mécanique, sans transitions",
              "Citer le texte pendant l’analyse",
              "Situer le texte avant de le lire"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La leçon oppose explicitement l’articulation logique à la présentation mécanique."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Une lecture expressive et articulée",
          "stepTheme": "Une lecture expressive et articulée",
          "stepBadge": "Une lecture expressive et articulée",
          "paragraphText": "Exemple d’étape : après la situation vient la lecture du texte.\nLa leçon la définit en deux exigences : une lecture expressive et une bonne articulation.",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p03_q5",
            "type": "fill_words",
            "prompt": "À l’oral, la lecture du texte doit être expressive et bien ___.",
            "options": [
              "articulée",
              "rapide",
              "chuchotée"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Expressive et bien articulée : les deux qualités exigées pour la lecture."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier l'exposé articulé",
          "stepTheme": "Retenir : relier l'exposé articulé",
          "stepBadge": "Retenir : relier l'exposé articulé",
          "paragraphText": "Des transitions relient les étapes de l'exposé.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p03_relier",
            "type": "match",
            "prompt": "Situer et lire le texte à l'oral : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Situation du texte",
                "right": "Paratexte, faits antérieurs, axe d'étude"
              },
              {
                "left": "Lecture du texte",
                "right": "Expressive et articulée"
              },
              {
                "left": "Transitions",
                "right": "Relient les étapes de l'exposé"
              },
              {
                "left": "Étapes récitées comme une liste",
                "right": "Présentation décousue"
              }
            ],
            "explanation": "La situation présente le texte à partir du paratexte, rappelle les faits antérieurs et l'axe d'étude du groupement. Vient ensuite une lecture expressive et articulée. Des transitions relient logiquement les étapes, pour éviter une présentation mécanique."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p03_q1",
          "type": "fill_words",
          "prompt": "Pendant l’exposé, les étapes de la lecture méthodique sont reliées par des ___.",
          "options": [
            "transitions",
            "silences",
            "titres"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Des transitions explicites relient situation, lecture, hypothèse et vérification."
        },
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p03_q2",
          "type": "mcq",
          "prompt": "La situation du texte doit comporter :",
          "options": [
            "La biographie complète de l’auteur",
            "La présentation du passage par le paratexte, les faits importants qui précèdent et le rappel de l’axe d’étude",
            "Le bilan de la vérification",
            "Les questions de l’examinateur"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Ce sont les trois contenus de la situation selon la leçon."
        },
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p03_q3",
          "type": "true_false",
          "prompt": "L’axe d’étude du groupement de « Le procès » porte sur les rapports entre maîtres et valets dans le théâtre français des XVIIe et XVIIIe siècles.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : c’est l’axe qui relie les textes du groupement (Marivaux, Beaumarchais…)."
        },
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p03_q4",
          "type": "mcq",
          "prompt": "Quel défaut d’exposé la leçon demande-t-elle d’éviter ?",
          "options": [
            "Parler trop lentement",
            "La présentation décousue et mécanique, sans transitions",
            "Citer le texte pendant l’analyse",
            "Situer le texte avant de le lire"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La leçon oppose explicitement l’articulation logique à la présentation mécanique."
        },
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p03_q5",
          "type": "fill_words",
          "prompt": "À l’oral, la lecture du texte doit être expressive et bien ___.",
          "options": [
            "articulée",
            "rapide",
            "chuchotée"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Expressive et bien articulée : les deux qualités exigées pour la lecture."
        },
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p03_relier",
          "type": "match",
          "prompt": "Situer et lire le texte à l'oral : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Situation du texte",
              "right": "Paratexte, faits antérieurs, axe d'étude"
            },
            {
              "left": "Lecture du texte",
              "right": "Expressive et articulée"
            },
            {
              "left": "Transitions",
              "right": "Relient les étapes de l'exposé"
            },
            {
              "left": "Étapes récitées comme une liste",
              "right": "Présentation décousue"
            }
          ],
          "explanation": "La situation présente le texte à partir du paratexte, rappelle les faits antérieurs et l'axe d'étude du groupement. Vient ensuite une lecture expressive et articulée. Des transitions relient logiquement les étapes, pour éviter une présentation mécanique."
        }
      ]
    },
    {
      "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p04",
      "order": 4,
      "title": "Formuler l’hypothèse générale",
      "summary": "Construire l’hypothèse à partir de la typologie du texte, de sa tonalité et de sa thématique.",
      "conceptExplanation": "L’hypothèse générale doit être formulée à partir de trois éléments : la typologie du texte — récit, poème, portrait, dialogue… ; la tonalité — l’impression générale qui se dégage du texte : comique, lyrique, épique, réaliste… ; et la thématique — le sujet abordé.\nExemple de la leçon pour « Le procès » : typologie, un dialogue ; tonalité, ironique (comique) ; thématique, une parodie de procès. Hypothèse formulée : « Dialogue ironique (comique) portant sur une parodie de procès ».\nLa leçon donne aussi, dans l’enchaînement modèle de l’exposé, l’exemple d’hypothèse : « sonnet lyrique évoquant la dédramatisation de la mort » — on y retrouve la forme du texte, sa tonalité et son thème.",
      "keyRule": "Hypothèse générale égale typologie plus tonalité plus thématique, en une seule phrase.",
      "formulas": [],
      "workedExample": {
        "title": "Formuler l’hypothèse de « Le procès »",
        "statement": "Pour « Le procès », la leçon relève : dialogue, tonalité ironique, parodie de procès. Formule l’hypothèse générale.",
        "methodSteps": [
          "Typologie : c’est un dialogue de théâtre.",
          "Tonalité : ironique, donc comique.",
          "Thématique : une parodie de procès. Assemblage : dialogue ironique (comique) portant sur une parodie de procès."
        ],
        "conclusion": "L’hypothèse modèle de la leçon assemble exactement les trois éléments relevés."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Les trois éléments de l’hypothèse",
          "stepTheme": "Les trois éléments de l’hypothèse",
          "stepBadge": "Les trois éléments de l’hypothèse",
          "paragraphText": "• Hypothèse générale : phrase construite à partir de la typologie du texte, de sa tonalité et de sa thématique.\nElle sera ensuite découpée en axes de lecture pour être vérifiée.",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p04_q1",
            "type": "fill_words",
            "prompt": "L’hypothèse générale se formule à partir de la typologie, de la ___ et de la thématique du texte.",
            "options": [
              "tonalité",
              "longueur",
              "date"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Typologie, tonalité, thématique : les trois composantes de la leçon."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "La tonalité, impression générale",
          "stepTheme": "La tonalité, impression générale",
          "stepBadge": "La tonalité, impression générale",
          "paragraphText": "Propriété : la tonalité est l’impression générale qui se dégage du texte.\nExemples donnés : comique, lyrique, épique, réaliste ; pour « Le procès », ironique, donc comique.",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p04_q2",
            "type": "fill_words",
            "prompt": "La tonalité est l’impression ___ qui se dégage du texte.",
            "options": [
              "générale",
              "secondaire",
              "cachée"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Comique, lyrique, épique, réaliste : des impressions générales, donc des tonalités."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "methode",
          "stepTitle": "Assembler l’hypothèse en une phrase",
          "stepTheme": "Assembler l’hypothèse en une phrase",
          "stepBadge": "Assembler l’hypothèse en une phrase",
          "paragraphText": "Méthode : nommer le type de texte, qualifier sa tonalité, puis annoncer son thème avec « portant sur ».\nModèle : « Dialogue ironique (comique) portant sur une parodie de procès ».",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p04_q3",
            "type": "mcq",
            "prompt": "L’hypothèse générale d’un texte nomme son type, qualifie sa tonalité puis annonce son thème avec « portant sur ». Pour la scène « Le procès » du Mariage de Figaro (un dialogue ironique sur une parodie de procès), quelle phrase suit ce modèle ?",
            "options": [
              "Ce texte parle d’un procès intéressant",
              "Dialogue ironique (comique) portant sur une parodie de procès",
              "Beaumarchais a écrit une pièce célèbre",
              "Il y a un valet et un comte dans cette scène"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Seule cette phrase assemble typologie, tonalité et thématique."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Une hypothèse sans tonalité ni type",
          "stepTheme": "Une hypothèse sans tonalité ni type",
          "stepBadge": "Une hypothèse sans tonalité ni type",
          "paragraphText": "Piège : formuler une hypothèse qui ne donne que le thème, par exemple « ce texte parle d’un procès ».\nSans la typologie et la tonalité, l’hypothèse ne peut pas être découpée en axes de lecture fidèles.",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p04_q4",
            "type": "true_false",
            "prompt": "Une hypothèse générale réduite au seul thème du texte est suffisante.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : il lui manque la typologie et la tonalité, comme dans « Dialogue ironique portant sur une parodie de procès »."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Sonnet lyrique et mort dédramatisée",
          "stepTheme": "Sonnet lyrique et mort dédramatisée",
          "stepBadge": "Sonnet lyrique et mort dédramatisée",
          "paragraphText": "Exemple donné dans l’enchaînement modèle : « sonnet lyrique évoquant la dédramatisation de la mort ».\n« Sonnet » donne la typologie, « lyrique » la tonalité, « dédramatisation de la mort » la thématique.",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p04_q5",
            "type": "mcq",
            "prompt": "Dans cet exemple d’hypothèse, la tonalité est exprimée par le mot :",
            "options": [
              "Sonnet",
              "Lyrique",
              "Mort",
              "Évoquant"
            ],
            "correctAnswerIndex": 1,
            "explanation": "« Lyrique » qualifie l’impression générale du sonnet : c’est la tonalité."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier l'hypothèse générale",
          "stepTheme": "Retenir : relier l'hypothèse générale",
          "stepBadge": "Retenir : relier l'hypothèse générale",
          "paragraphText": "L'hypothèse générale tient en une seule phrase.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p04_relier",
            "type": "match",
            "prompt": "« Sonnet lyrique évoquant la dédramatisation de la mort » : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "« Sonnet »",
                "right": "La typologie"
              },
              {
                "left": "« lyrique »",
                "right": "La tonalité"
              },
              {
                "left": "« la dédramatisation de la mort »",
                "right": "La thématique"
              },
              {
                "left": "« Ce texte parle d'un procès »",
                "right": "Hypothèse incomplète"
              }
            ],
            "explanation": "L'hypothèse générale réunit en une phrase la typologie (sonnet, dialogue…), la tonalité (lyrique, comique, épique…) et la thématique. Une phrase qui ne donne que le thème, comme « ce texte parle d'un procès », est incomplète."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p04_q1",
          "type": "fill_words",
          "prompt": "L’hypothèse générale se formule à partir de la typologie, de la ___ et de la thématique du texte.",
          "options": [
            "tonalité",
            "longueur",
            "date"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Typologie, tonalité, thématique : les trois composantes de la leçon."
        },
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p04_q2",
          "type": "fill_words",
          "prompt": "La tonalité est l’impression ___ qui se dégage du texte.",
          "options": [
            "générale",
            "secondaire",
            "cachée"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Comique, lyrique, épique, réaliste : des impressions générales, donc des tonalités."
        },
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p04_q3",
          "type": "mcq",
          "prompt": "L’hypothèse générale d’un texte nomme son type, qualifie sa tonalité puis annonce son thème avec « portant sur ». Pour la scène « Le procès » du Mariage de Figaro (un dialogue ironique sur une parodie de procès), quelle phrase suit ce modèle ?",
          "options": [
            "Ce texte parle d’un procès intéressant",
            "Dialogue ironique (comique) portant sur une parodie de procès",
            "Beaumarchais a écrit une pièce célèbre",
            "Il y a un valet et un comte dans cette scène"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Seule cette phrase assemble typologie, tonalité et thématique."
        },
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p04_q4",
          "type": "true_false",
          "prompt": "Une hypothèse générale réduite au seul thème du texte est suffisante.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Faux : il lui manque la typologie et la tonalité, comme dans « Dialogue ironique portant sur une parodie de procès »."
        },
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p04_q5",
          "type": "mcq",
          "prompt": "Dans cet exemple d’hypothèse, la tonalité est exprimée par le mot :",
          "options": [
            "Sonnet",
            "Lyrique",
            "Mort",
            "Évoquant"
          ],
          "correctAnswerIndex": 1,
          "explanation": "« Lyrique » qualifie l’impression générale du sonnet : c’est la tonalité."
        },
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p04_relier",
          "type": "match",
          "prompt": "« Sonnet lyrique évoquant la dédramatisation de la mort » : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "« Sonnet »",
              "right": "La typologie"
            },
            {
              "left": "« lyrique »",
              "right": "La tonalité"
            },
            {
              "left": "« la dédramatisation de la mort »",
              "right": "La thématique"
            },
            {
              "left": "« Ce texte parle d'un procès »",
              "right": "Hypothèse incomplète"
            }
          ],
          "explanation": "L'hypothèse générale réunit en une phrase la typologie (sonnet, dialogue…), la tonalité (lyrique, comique, épique…) et la thématique. Une phrase qui ne donne que le thème, comme « ce texte parle d'un procès », est incomplète."
        }
      ]
    },
    {
      "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p05",
      "order": 5,
      "title": "Vérifier l’hypothèse : axes, tableau et bilan",
      "summary": "Découper l’hypothèse en axes de lecture, les vérifier dans un tableau entrées-relevés-analyses-interprétations, puis dresser le bilan.",
      "conceptExplanation": "La vérification de l’hypothèse générale commence par la formulation des axes de lecture, découpés dans l’hypothèse. Pour « Le procès » : axe de lecture 1, dialogue ironique portant sur un procès ; axe de lecture 2, une parodie de procès.\nChaque axe est ensuite vérifié dans un tableau à quatre colonnes : les entrées — les éléments du texte que l’on interroge, par exemple les didascalies, la tonalité, les types de phrase, la synthèse des répliques ; les relevés — ce que l’on prélève dans le texte ; l’analyse — l’identification du procédé ; l’interprétation — l’effet de sens dégagé. Pour l’axe 1, les didascalies et les mots entrecoupés, onomatopées et comique de situation fondent l’interprétation d’une scène bouffonne qui tranche avec le sérieux du sujet, d’où l’ironie ; pour l’axe 2, les questions du comte juge montrent sa méconnaissance du dossier, et Figaro, par son habileté, rallie l’avocat adverse et se révèle plus intelligent que ses maîtres.\nLa vérification se termine par le bilan : le résultat de l’étude, ce qu’elle a permis de mettre en évidence, confronté avec l’axe d’étude. Exemple : à travers la confrontation entre le valet et ses maîtres, c’est une satire du système judiciaire du XVIIIe siècle qui est faite, dirigé par des nobles complaisants, incompétents et grotesques.",
      "keyRule": "Axe par axe : entrée, relevé, analyse, interprétation ; puis un bilan confronté à l’axe d’étude.",
      "formulas": [],
      "workedExample": {
        "title": "Vérifier l’axe 2 de « Le procès »",
        "statement": "Axe 2 : une parodie de procès. À partir des relevés du texte, montre comment l’axe est vérifié.",
        "methodSteps": [
          "Entrée : les types de phrase — les nombreuses phrases interrogatives du comte juge.",
          "Analyse : elles témoignent de sa méconnaissance du dossier et de son incompétence à résoudre le problème.",
          "Entrée suivante : la synthèse des répliques — la divergence puis la convergence entre Bartholo et Figaro sur « ET » et « OU ».",
          "Interprétation : Figaro, par son habileté, rallie l’avocat de la partie adverse et se révèle plus intelligent que ses maîtres : le procès tourne à la parodie."
        ],
        "conclusion": "Relevés analysés et interprétés confirment l’axe : le procès est une parodie."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Les axes de lecture",
          "stepTheme": "Les axes de lecture",
          "stepBadge": "Les axes de lecture",
          "paragraphText": "• Axes de lecture : découpage de l’hypothèse générale en directions d’étude.\nPour « Le procès » : axe 1, dialogue ironique portant sur un procès ; axe 2, une parodie de procès.",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p05_q1",
            "type": "fill_words",
            "prompt": "Les axes de lecture s’obtiennent en découpant l’___ générale.",
            "options": [
              "hypothèse",
              "introduction",
              "œuvre"
            ],
            "correctAnswerIndex": 0,
            "explanation": "L’hypothèse se scinde en axes : c’est l’enchaînement modèle de l’exposé."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Les quatre colonnes du tableau",
          "stepTheme": "Les quatre colonnes du tableau",
          "stepBadge": "Les quatre colonnes du tableau",
          "paragraphText": "Propriété : le tableau de vérification comporte quatre colonnes.\n• Entrées\n• Relevés\n• Analyse\n• Interprétation",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p05_q2",
            "type": "mcq",
            "prompt": "L’ordre des colonnes du tableau de vérification est :",
            "options": [
              "Interprétation, relevé, entrée, analyse",
              "Entrées, relevés, analyse, interprétation",
              "Analyse, interprétation, entrées, relevés",
              "Relevés, entrées, interprétation, analyse"
            ],
            "correctAnswerIndex": 1,
            "explanation": "On interroge une entrée, on relève, on analyse le procédé, puis on interprète."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "methode",
          "stepTitle": "Passer du relevé à l’interprétation",
          "stepTheme": "Passer du relevé à l’interprétation",
          "stepBadge": "Passer du relevé à l’interprétation",
          "paragraphText": "Méthode : un relevé ne suffit pas ; il faut nommer le procédé dans l’analyse, puis dégager l’effet de sens dans l’interprétation.\nExemple : les mots entrecoupés et les onomatopées des répliques sont analysés comme comique de mots, puis interprétés comme une scène bouffonne qui tranche avec le sérieux du sujet.",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p05_q3",
            "type": "true_false",
            "prompt": "Dans le tableau d’analyse d’un texte, l’interprétation dégage l’effet de sens du relevé analysé.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : on relève, on analyse le procédé, puis on interprète son effet de sens."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Sauter le bilan de la vérification",
          "stepTheme": "Sauter le bilan de la vérification",
          "stepBadge": "Sauter le bilan de la vérification",
          "paragraphText": "Piège : terminer l’exposé après le dernier axe, sans bilan.\nLe bilan est une habileté vérifiée par l’épreuve : il donne le résultat de l’étude et le confronte avec l’axe d’étude.",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p05_q4",
            "type": "fill_words",
            "prompt": "Le bilan de la vérification donne le ___ de l’étude, confronté à l’axe d’étude.",
            "options": [
              "résultat",
              "titre",
              "plan"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Bilan égale résultat de l’étude confronté à l’axe d’étude : définition de la leçon."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Le bilan : satire de la justice",
          "stepTheme": "Le bilan : satire de la justice",
          "stepBadge": "Le bilan : satire de la justice",
          "paragraphText": "Exemple de bilan de la leçon : à travers la confrontation entre le valet et ses maîtres, c’est une satire du système judiciaire du XVIIIe siècle qui est faite.\nCe système était dirigé par des nobles complaisants, incompétents et grotesques, et le valet a montré, par son intelligence, le ridicule de cette cour de justice.",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p05_q5",
            "type": "mcq",
            "prompt": "Dans « Le procès », extrait du Mariage de Figaro de Beaumarchais, le valet Figaro, par son intelligence, ridiculise la cour de justice dirigée par des nobles. Quel bilan peut-on dégager de cette étude ?",
            "options": [
              "Un éloge de la justice du XVIIIe siècle",
              "Une satire du système judiciaire du XVIIIe siècle, dirigé par des nobles incompétents et grotesques",
              "Une étude de la langue de Beaumarchais",
              "Un résumé de tout le Mariage de Figaro"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La confrontation entre le valet et ses maîtres fait la satire du système judiciaire du XVIIIe siècle, dirigé par des nobles complaisants, incompétents et grotesques."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la vérification de l'hypothèse",
          "stepTheme": "Retenir : relier la vérification de l'hypothèse",
          "stepBadge": "Retenir : relier la vérification de l'hypothèse",
          "paragraphText": "Un relevé ne suffit pas : il faut analyser puis interpréter.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p05_relier",
            "type": "match",
            "prompt": "Vérifier l'hypothèse à l'oral : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Axes de lecture",
                "right": "Découpage de l'hypothèse générale"
              },
              {
                "left": "Colonne « Analyse »",
                "right": "Nomme le procédé"
              },
              {
                "left": "Colonne « Interprétation »",
                "right": "Dégage l'effet de sens"
              },
              {
                "left": "Bilan de « Le procès »",
                "right": "Satire de la justice"
              }
            ],
            "explanation": "L'hypothèse se découpe en axes de lecture, vérifiés dans un tableau à quatre colonnes : entrées, relevés, analyse (le procédé), interprétation (l'effet de sens). Un bilan conclut et se confronte à l'axe d'étude : pour « Le procès », une satire du système judiciaire."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p05_q1",
          "type": "fill_words",
          "prompt": "Les axes de lecture s’obtiennent en découpant l’___ générale.",
          "options": [
            "hypothèse",
            "introduction",
            "œuvre"
          ],
          "correctAnswerIndex": 0,
          "explanation": "L’hypothèse se scinde en axes : c’est l’enchaînement modèle de l’exposé."
        },
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p05_q2",
          "type": "mcq",
          "prompt": "L’ordre des colonnes du tableau de vérification est :",
          "options": [
            "Interprétation, relevé, entrée, analyse",
            "Entrées, relevés, analyse, interprétation",
            "Analyse, interprétation, entrées, relevés",
            "Relevés, entrées, interprétation, analyse"
          ],
          "correctAnswerIndex": 1,
          "explanation": "On interroge une entrée, on relève, on analyse le procédé, puis on interprète."
        },
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p05_q3",
          "type": "true_false",
          "prompt": "Dans le tableau d’analyse d’un texte, l’interprétation dégage l’effet de sens du relevé analysé.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : on relève, on analyse le procédé, puis on interprète son effet de sens."
        },
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p05_q4",
          "type": "fill_words",
          "prompt": "Le bilan de la vérification donne le ___ de l’étude, confronté à l’axe d’étude.",
          "options": [
            "résultat",
            "titre",
            "plan"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Bilan égale résultat de l’étude confronté à l’axe d’étude : définition de la leçon."
        },
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p05_q5",
          "type": "mcq",
          "prompt": "Dans « Le procès », extrait du Mariage de Figaro de Beaumarchais, le valet Figaro, par son intelligence, ridiculise la cour de justice dirigée par des nobles. Quel bilan peut-on dégager de cette étude ?",
          "options": [
            "Un éloge de la justice du XVIIIe siècle",
            "Une satire du système judiciaire du XVIIIe siècle, dirigé par des nobles incompétents et grotesques",
            "Une étude de la langue de Beaumarchais",
            "Un résumé de tout le Mariage de Figaro"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La confrontation entre le valet et ses maîtres fait la satire du système judiciaire du XVIIIe siècle, dirigé par des nobles complaisants, incompétents et grotesques."
        },
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p05_relier",
          "type": "match",
          "prompt": "Vérifier l'hypothèse à l'oral : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Axes de lecture",
              "right": "Découpage de l'hypothèse générale"
            },
            {
              "left": "Colonne « Analyse »",
              "right": "Nomme le procédé"
            },
            {
              "left": "Colonne « Interprétation »",
              "right": "Dégage l'effet de sens"
            },
            {
              "left": "Bilan de « Le procès »",
              "right": "Satire de la justice"
            }
          ],
          "explanation": "L'hypothèse se découpe en axes de lecture, vérifiés dans un tableau à quatre colonnes : entrées, relevés, analyse (le procédé), interprétation (l'effet de sens). Un bilan conclut et se confronte à l'axe d'étude : pour « Le procès », une satire du système judiciaire."
        }
      ]
    },
    {
      "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p06",
      "order": 6,
      "title": "L’entretien avec l’examinateur",
      "summary": "Répondre de façon argumentée aux questions sur l’œuvre, la démarche et les procédés, dans une atmosphère de courtoisie.",
      "conceptExplanation": "Après l’exposé, le professeur examinateur pose des questions aussi bien sur la connaissance de l’œuvre intégrale ou du groupement de textes que sur la démarche de la lecture méthodique et des procédés d’écriture mis en œuvre.\nRépondre de façon argumentée aux questions posées par l’examinateur fait partie des habiletés que l’épreuve vise à vérifier, au même titre que s’exprimer aisément dans un langage correct.\nLa leçon ajoute une condition de forme : tout cela doit se dérouler dans une atmosphère de courtoisie, de respect de l’examinateur et avec une articulation bien distincte.",
      "keyRule": "Entretien égale réponses argumentées, langage correct, courtoisie et articulation distincte.",
      "formulas": [],
      "workedExample": {
        "title": "Répondre à une question sur les procédés",
        "statement": "L’examinateur demande pourquoi les répliques entrecoupées de la scène créent un effet comique. Comment répondre selon la démarche de la leçon ?",
        "methodSteps": [
          "Revenir au relevé : les mots entrecoupés et les onomatopées des personnages au tribunal.",
          "Nommer le procédé : comique de mots, relevé dans le tableau de vérification de l’axe 1.",
          "Interpréter : cette scène bouffonne tranche avec le sérieux du sujet traité, d’où l’ironie.",
          "Répondre de façon argumentée, en langage correct et avec une articulation distincte."
        ],
        "conclusion": "Une bonne réponse d’entretien réutilise la démarche : relevé, procédé, interprétation."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Le contenu des questions d’entretien",
          "stepTheme": "Le contenu des questions d’entretien",
          "stepBadge": "Le contenu des questions d’entretien",
          "paragraphText": "• Entretien : phase qui suit l’exposé, faite des questions du professeur examinateur.\nElles portent sur la connaissance de l’œuvre intégrale ou du groupement de textes, sur la démarche de la lecture méthodique et sur les procédés d’écriture mis en œuvre.",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p06_q1",
            "type": "true_false",
            "prompt": "À l’oral de français, les questions de l’entretien peuvent porter sur la vie privée du candidat.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : elles portent sur l’œuvre intégrale ou le groupement, la démarche de lecture méthodique et les procédés d’écriture."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Répondre de façon argumentée",
          "stepTheme": "Répondre de façon argumentée",
          "stepBadge": "Répondre de façon argumentée",
          "paragraphText": "Propriété : répondre de façon argumentée aux questions de l’examinateur est une des habiletés vérifiées par l’épreuve.\nUne réponse argumentée s’appuie sur le texte et sur la démarche suivie pendant l’exposé.",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p06_q2",
            "type": "fill_words",
            "prompt": "Pendant l’entretien, le candidat répond aux questions de façon ___.",
            "options": [
              "argumentée",
              "évasive",
              "hésitante"
            ],
            "correctAnswerIndex": 0,
            "explanation": "L’argumentation des réponses fait partie des habiletés officielles de l’épreuve."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Courtoisie et articulation distincte",
          "stepTheme": "Courtoisie et articulation distincte",
          "stepBadge": "Courtoisie et articulation distincte",
          "paragraphText": "Propriété de forme : l’ensemble de l’épreuve doit se dérouler dans une atmosphère de courtoisie et de respect de l’examinateur.\nLa leçon exige aussi une articulation bien distincte.",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p06_q3",
            "type": "mcq",
            "prompt": "La leçon recommande, pour le déroulement de l’épreuve :",
            "options": [
              "De parler le plus bas possible",
              "Une atmosphère de courtoisie, le respect de l’examinateur et une articulation bien distincte",
              "De contester toutes les questions",
              "D’éviter de regarder l’examinateur"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Courtoisie, respect et articulation distincte : la note finale de la leçon."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Croire l’épreuve finie après l’exposé",
          "stepTheme": "Croire l’épreuve finie après l’exposé",
          "stepBadge": "Croire l’épreuve finie après l’exposé",
          "paragraphText": "Piège : relâcher son effort dès l’exposé terminé.\nL’entretien fait partie de l’épreuve : les questions sur l’œuvre et les procédés peuvent confirmer ou fragiliser l’impression laissée par l’exposé.",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p06_q4",
            "type": "fill_words",
            "prompt": "Après l’exposé, l’épreuve se poursuit par un ___ avec l’examinateur.",
            "options": [
              "entretien",
              "devoir écrit",
              "second exposé"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Après l’exposé vient l’entretien : l’examinateur pose des questions sur le texte, l’œuvre et la démarche de lecture."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "S’exprimer aisément, en langage correct",
          "stepTheme": "S’exprimer aisément, en langage correct",
          "stepBadge": "S’exprimer aisément, en langage correct",
          "paragraphText": "Exemple d’habileté vérifiée pendant tout l’oral : s’exprimer aisément dans un langage correct.\nElle vaut pour l’exposé comme pour les réponses de l’entretien.",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p06_q5",
            "type": "mcq",
            "prompt": "L’habileté de communication vérifiée par l’épreuve est de :",
            "options": [
              "S’exprimer aisément dans un langage correct",
              "Parler sans jamais s’arrêter",
              "Employer le plus de mots rares possible",
              "Réciter sans regarder l’examinateur"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Aisance et correction de la langue : l’habileté telle que la liste la leçon."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier l'entretien avec l'examinateur",
          "stepTheme": "Retenir : relier l'entretien avec l'examinateur",
          "stepBadge": "Retenir : relier l'entretien avec l'examinateur",
          "paragraphText": "L'épreuve continue après l'exposé.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p06_relier",
            "type": "match",
            "prompt": "L'entretien de l'oral de français : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Entretien",
                "right": "Questions de l'examinateur après l'exposé"
              },
              {
                "left": "Réponse attendue",
                "right": "Argumentée"
              },
              {
                "left": "Attitude",
                "right": "Courtoisie et respect"
              },
              {
                "left": "Langage",
                "right": "Correct et aisé, articulé"
              }
            ],
            "explanation": "Après l'exposé, l'examinateur pose des questions sur l'œuvre et les textes : l'épreuve n'est pas finie. On répond de façon argumentée, dans un langage correct, avec courtoisie et une articulation distincte."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p06_q1",
          "type": "true_false",
          "prompt": "À l’oral de français, les questions de l’entretien peuvent porter sur la vie privée du candidat.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Faux : elles portent sur l’œuvre intégrale ou le groupement, la démarche de lecture méthodique et les procédés d’écriture."
        },
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p06_q2",
          "type": "fill_words",
          "prompt": "Pendant l’entretien, le candidat répond aux questions de façon ___.",
          "options": [
            "argumentée",
            "évasive",
            "hésitante"
          ],
          "correctAnswerIndex": 0,
          "explanation": "L’argumentation des réponses fait partie des habiletés officielles de l’épreuve."
        },
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p06_q3",
          "type": "mcq",
          "prompt": "La leçon recommande, pour le déroulement de l’épreuve :",
          "options": [
            "De parler le plus bas possible",
            "Une atmosphère de courtoisie, le respect de l’examinateur et une articulation bien distincte",
            "De contester toutes les questions",
            "D’éviter de regarder l’examinateur"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Courtoisie, respect et articulation distincte : la note finale de la leçon."
        },
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p06_q4",
          "type": "fill_words",
          "prompt": "Après l’exposé, l’épreuve se poursuit par un ___ avec l’examinateur.",
          "options": [
            "entretien",
            "devoir écrit",
            "second exposé"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Après l’exposé vient l’entretien : l’examinateur pose des questions sur le texte, l’œuvre et la démarche de lecture."
        },
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p06_q5",
          "type": "mcq",
          "prompt": "L’habileté de communication vérifiée par l’épreuve est de :",
          "options": [
            "S’exprimer aisément dans un langage correct",
            "Parler sans jamais s’arrêter",
            "Employer le plus de mots rares possible",
            "Réciter sans regarder l’examinateur"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Aisance et correction de la langue : l’habileté telle que la liste la leçon."
        },
        {
          "id": "premiere_a1_francais_sf_l10_preparation_oral_bac_p06_relier",
          "type": "match",
          "prompt": "L'entretien de l'oral de français : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Entretien",
              "right": "Questions de l'examinateur après l'exposé"
            },
            {
              "left": "Réponse attendue",
              "right": "Argumentée"
            },
            {
              "left": "Attitude",
              "right": "Courtoisie et respect"
            },
            {
              "left": "Langage",
              "right": "Correct et aisé, articulé"
            }
          ],
          "explanation": "Après l'exposé, l'examinateur pose des questions sur l'œuvre et les textes : l'épreuve n'est pas finie. On répond de façon argumentée, dans un langage correct, avec courtoisie et une articulation distincte."
        }
      ]
    }
  ]
};
