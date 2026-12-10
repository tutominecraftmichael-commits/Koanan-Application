import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « La conclusion du commentaire de texte philosophique » (format v2 : mini-leçons de 5 à 8 étapes).
// Source : https://lyc.ecole-ci.org/course/view.php?id=3722
export const PHILO_1ERE_L03_CONCLUSION_COMMENTAIRE: CurriculumChapter = {
  "id": "premiere_philo_methodologie_l03_conclusion_commentaire",
  "subjectId": "philosophie",
  "gradeLevel": "premiere_a1",
  "alsoForGrades": [
    "premiere_a2",
    "premiere_c",
    "premiere_d"
  ],
  "order": 3,
  "title": "Leçon 3 : La conclusion du commentaire de texte philosophique",
  "summary": "La leçon apprend à rédiger la conclusion du commentaire de texte philosophique : faire le bilan de la discussion, puis prendre une position personnelle sur l’intérêt du texte.",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=3722",
  "points": [
    {
      "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p01",
      "order": 1,
      "title": "Définir la conclusion du commentaire",
      "summary": "Comprendre que la conclusion est la dernière partie du devoir, consacrée à une prise de position.",
      "conceptExplanation": "La conclusion est la dernière partie du devoir. Elle consiste en une prise de position par rapport à l’intérêt du texte.\nCette prise de position doit être précédée du bilan du débat engagé au niveau de la critique externe.\nAprès avoir appris à rédiger l’introduction du commentaire de texte philosophique, on recherche les éléments constitutifs de la conclusion, la manière de les agencer et de la construire.\nDéfinition à retenir : la conclusion est l’étape finale du commentaire de texte qui fait le bilan du débat engagé et propose une solution personnelle à celui-ci.",
      "keyRule": "Dernière partie du devoir : bilan d’abord, prise de position ensuite, jamais l’inverse.",
      "formulas": [],
      "workedExample": {
        "title": "Choisir la bonne définition de la conclusion",
        "statement": "Parmi ces propositions — poser le problème et donner sa solution immédiate ; présenter le texte et sa structure ; définir les mots essentiels ; faire le bilan du débat engagé et proposer une solution personnelle — laquelle définit correctement la conclusion du commentaire de texte philosophique ?",
        "methodSteps": [
          "Écarter la proposition qui la présente comme la dernière étape de la méthode de lecture consistant seulement à prendre une position personnelle, sans bilan.",
          "Écarter la proposition qui en fait l’étape qui pose le problème du texte et en donne la solution : c’est confondre avec le travail sur la problématique.",
          "Retenir la proposition qui en fait l’étape finale du commentaire faisant le bilan du débat engagé et proposant une solution personnelle."
        ],
        "conclusion": "La conclusion fait le bilan du débat et propose une solution personnelle."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La dernière partie du devoir",
          "stepTheme": "La dernière partie du devoir",
          "stepBadge": "La dernière partie du devoir",
          "paragraphText": "• Conclusion du commentaire : dernière partie du devoir.\nElle consiste en une prise de position par rapport à l’intérêt du texte.",
          "exercise": {
            "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p01_q1",
            "type": "mcq",
            "prompt": "La conclusion du commentaire de texte philosophique est :",
            "options": [
              "La première partie du devoir",
              "La dernière partie du devoir",
              "L’explication littérale du texte",
              "La grille de lecture"
            ],
            "correctAnswerIndex": 1,
            "explanation": "C’est la définition d’ouverture de la leçon."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Une prise de position précédée d’un bilan",
          "stepTheme": "Une prise de position précédée d’un bilan",
          "stepBadge": "Une prise de position précédée d’un bilan",
          "paragraphText": "La prise de position par rapport à l’intérêt du texte doit être précédée du bilan du débat engagé au niveau de la critique externe.\nL’ordre est donc imposé : bilan, puis position personnelle.",
          "exercise": {
            "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p01_q2",
            "type": "mcq",
            "prompt": "La prise de position de la conclusion doit être précédée par :",
            "options": [
              "L’annonce du thème",
              "La définition des mots difficiles",
              "Le bilan du débat engagé au niveau de la critique externe",
              "La présentation de l’auteur"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le bilan du débat de la critique externe précède la prise de position."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "Bilan et solution personnelle",
          "stepTheme": "Bilan et solution personnelle",
          "stepBadge": "Bilan et solution personnelle",
          "paragraphText": "La conclusion est l’étape finale du commentaire de texte.\nElle fait le bilan du débat engagé et propose une solution personnelle à celui-ci.",
          "exercise": {
            "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p01_q3",
            "type": "mcq",
            "prompt": "Par définition, la conclusion du commentaire de texte philosophique :",
            "options": [
              "Pose le problème et donne sa solution immédiate",
              "Présente le texte et sa structure",
              "Définit les mots essentiels",
              "Fait le bilan du débat engagé et propose une solution personnelle"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Bilan du débat et solution personnelle : les deux volets de la définition retenue."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Prendre position sans bilan",
          "stepTheme": "Prendre position sans bilan",
          "stepBadge": "Prendre position sans bilan",
          "paragraphText": "Piège : donner directement son opinion sans faire d’abord le bilan du débat engagé dans la critique externe.\nLa leçon exige que la prise de position soit précédée de ce bilan.",
          "exercise": {
            "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p01_q4",
            "type": "mcq",
            "prompt": "Quelle rédaction de conclusion est fautive ?",
            "options": [
              "Une prise de position donnée sans aucun bilan préalable du débat",
              "Un bilan suivi d’une position personnelle",
              "Une conclusion placée à la fin du devoir",
              "Une conclusion portant sur l’intérêt du texte"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Sans bilan préalable, la conclusion ne respecte pas la construction de la leçon."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Ce que l’on cherche pour la conclusion",
          "stepTheme": "Ce que l’on cherche pour la conclusion",
          "stepBadge": "Ce que l’on cherche pour la conclusion",
          "paragraphText": "Exemple : des élèves de Première ont rédigé l’introduction de leur commentaire.\nIls recherchent maintenant les éléments constitutifs de la conclusion, la manière de les agencer et de la construire.",
          "exercise": {
            "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p01_q5",
            "type": "mcq",
            "prompt": "Des élèves qui ont déjà rédigé l’introduction de leur commentaire de texte philosophique préparent maintenant la conclusion. Ils recherchent :",
            "options": [
              "Les connecteurs logiques du texte",
              "Les éléments constitutifs de la conclusion, leur agencement et sa construction",
              "La problématisation d’un sujet",
              "Les mouvements d’un texte"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Éléments constitutifs, agencement et construction : comme pour l’introduction dans la leçon précédente."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la conclusion du commentaire",
          "stepTheme": "Retenir : relier la conclusion du commentaire",
          "stepBadge": "Retenir : relier la conclusion du commentaire",
          "paragraphText": "Le bilan vient toujours avant la prise de position.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p01_relier",
            "type": "match",
            "prompt": "Définir la conclusion du commentaire de texte philosophique : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Conclusion du commentaire",
                "right": "Dernière partie du devoir"
              },
              {
                "left": "Premier temps de la conclusion",
                "right": "Bilan du débat engagé"
              },
              {
                "left": "Second temps de la conclusion",
                "right": "Solution personnelle"
              },
              {
                "left": "Opinion donnée sans bilan",
                "right": "Conclusion mal construite"
              }
            ],
            "explanation": "La conclusion est la dernière partie du commentaire. Elle fait d'abord le bilan du débat engagé dans la critique externe, puis propose une prise de position personnelle sur l'intérêt du texte. Donner son opinion sans bilan est une erreur."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p01_q1",
          "type": "mcq",
          "prompt": "La conclusion du commentaire de texte philosophique est :",
          "options": [
            "La première partie du devoir",
            "La dernière partie du devoir",
            "L’explication littérale du texte",
            "La grille de lecture"
          ],
          "correctAnswerIndex": 1,
          "explanation": "C’est la définition d’ouverture de la leçon."
        },
        {
          "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p01_q2",
          "type": "mcq",
          "prompt": "La prise de position de la conclusion doit être précédée par :",
          "options": [
            "L’annonce du thème",
            "La définition des mots difficiles",
            "Le bilan du débat engagé au niveau de la critique externe",
            "La présentation de l’auteur"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le bilan du débat de la critique externe précède la prise de position."
        },
        {
          "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p01_q3",
          "type": "mcq",
          "prompt": "Par définition, la conclusion du commentaire de texte philosophique :",
          "options": [
            "Pose le problème et donne sa solution immédiate",
            "Présente le texte et sa structure",
            "Définit les mots essentiels",
            "Fait le bilan du débat engagé et propose une solution personnelle"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Bilan du débat et solution personnelle : les deux volets de la définition retenue."
        },
        {
          "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p01_q4",
          "type": "mcq",
          "prompt": "Quelle rédaction de conclusion est fautive ?",
          "options": [
            "Une prise de position donnée sans aucun bilan préalable du débat",
            "Un bilan suivi d’une position personnelle",
            "Une conclusion placée à la fin du devoir",
            "Une conclusion portant sur l’intérêt du texte"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Sans bilan préalable, la conclusion ne respecte pas la construction de la leçon."
        },
        {
          "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p01_q5",
          "type": "mcq",
          "prompt": "Des élèves qui ont déjà rédigé l’introduction de leur commentaire de texte philosophique préparent maintenant la conclusion. Ils recherchent :",
          "options": [
            "Les connecteurs logiques du texte",
            "Les éléments constitutifs de la conclusion, leur agencement et sa construction",
            "La problématisation d’un sujet",
            "Les mouvements d’un texte"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Éléments constitutifs, agencement et construction : comme pour l’introduction dans la leçon précédente."
        },
        {
          "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p01_relier",
          "type": "match",
          "prompt": "Définir la conclusion du commentaire de texte philosophique : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Conclusion du commentaire",
              "right": "Dernière partie du devoir"
            },
            {
              "left": "Premier temps de la conclusion",
              "right": "Bilan du débat engagé"
            },
            {
              "left": "Second temps de la conclusion",
              "right": "Solution personnelle"
            },
            {
              "left": "Opinion donnée sans bilan",
              "right": "Conclusion mal construite"
            }
          ],
          "explanation": "La conclusion est la dernière partie du commentaire. Elle fait d'abord le bilan du débat engagé dans la critique externe, puis propose une prise de position personnelle sur l'intérêt du texte. Donner son opinion sans bilan est une erreur."
        }
      ]
    },
    {
      "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p02",
      "order": 2,
      "title": "Les éléments constitutifs de la conclusion",
      "summary": "Connaître les deux éléments essentiels : bilan de la discussion et prise de position personnelle.",
      "conceptExplanation": "Les éléments essentiels de la conclusion sont : le bilan de la discussion et la prise de position personnelle.\nParmi les propositions « bilan de la discussion, position personnelle sur le débat », « thèse, bilan, enjeu », « rappel du thème et du problème, thèse, bilan » et « bilan, ouverture du débat », seule la première est vraie.\nLes trois autres sont fausses : elles ajoutent des éléments de l’introduction ou oublient la prise de position personnelle.",
      "keyRule": "Deux éléments essentiels seulement : bilan de la discussion et prise de position personnelle.",
      "formulas": [],
      "workedExample": {
        "title": "Repérer la bonne combinaison d’éléments",
        "statement": "Parmi ces quatre propositions — « thèse, bilan, enjeu » ; « bilan de la discussion, position personnelle sur le débat » ; « rappel du thème et du problème, thèse, bilan » ; « bilan, ouverture du débat » — laquelle donne les éléments permettant de rédiger la conclusion ?",
        "methodSteps": [
          "Thèse, bilan, enjeu : Faux.",
          "Bilan de la discussion, position personnelle sur le débat : Vrai.",
          "Rappel du thème et du problème, thèse, bilan : Faux.",
          "Bilan, ouverture du débat : Faux."
        ],
        "conclusion": "Une seule proposition est vraie : bilan de la discussion et position personnelle sur le débat."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Deux éléments essentiels",
          "stepTheme": "Deux éléments essentiels",
          "stepBadge": "Deux éléments essentiels",
          "paragraphText": "• Éléments essentiels de la conclusion : le bilan de la discussion et la prise de position personnelle.\nAucun autre élément n’est énuméré dans cette partie de la leçon.",
          "exercise": {
            "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p02_q1",
            "type": "mcq",
            "prompt": "Les éléments essentiels de la conclusion sont :",
            "options": [
              "Le bilan de la discussion et la prise de position personnelle",
              "Le thème, le problème et la thèse",
              "L’intention, l’enjeu et l’antithèse",
              "Les idées principales et secondaires"
            ],
            "correctAnswerIndex": 0,
            "explanation": "C’est l’énumération de la première partie de la leçon."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "La seule proposition vraie",
          "stepTheme": "La seule proposition vraie",
          "stepBadge": "La seule proposition vraie",
          "paragraphText": "La proposition « bilan de la discussion, position personnelle sur le débat » est vraie.\nC’est la seule vraie parmi les quatre combinaisons habituellement proposées.",
          "exercise": {
            "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p02_q2",
            "type": "mcq",
            "prompt": "Quelle proposition donne correctement les éléments essentiels de la conclusion ?",
            "options": [
              "Thèse, bilan, enjeu",
              "Bilan de la discussion, position personnelle sur le débat",
              "Rappel du thème et du problème, thèse, bilan",
              "Bilan, ouverture du débat"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Bilan de la discussion et position personnelle : la seule combinaison vraie."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "piege",
          "stepTitle": "Ajouter l’ouverture du débat",
          "stepTheme": "Ajouter l’ouverture du débat",
          "stepBadge": "Ajouter l’ouverture du débat",
          "paragraphText": "Piège : la proposition « bilan, ouverture du débat » est fausse.\nL’ouverture du débat ne remplace pas la prise de position personnelle parmi les éléments essentiels.",
          "exercise": {
            "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p02_q3",
            "type": "mcq",
            "prompt": "Les éléments essentiels de la conclusion sont le bilan et la prise de position personnelle. La proposition « bilan, ouverture du débat » est donc :",
            "options": [
              "Vrai",
              "Vrai uniquement pour Epictète",
              "Faux",
              "Sans réponse"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Il manque la prise de position personnelle : la proposition est fausse."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Mélanger avec l’introduction",
          "stepTheme": "Mélanger avec l’introduction",
          "stepBadge": "Mélanger avec l’introduction",
          "paragraphText": "Autre piège : « rappel du thème et du problème, thèse, bilan » est faux.\nLe rappel du thème, du problème et de la thèse relève du travail de présentation du texte, non des éléments essentiels de la conclusion.",
          "exercise": {
            "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p02_q4",
            "type": "mcq",
            "prompt": "La proposition « rappel du thème et du problème, thèse, bilan » est jugée :",
            "options": [
              "Vrai",
              "Partiellement vraie",
              "Vrai pour la conclusion seulement",
              "Faux"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Ce mélange reprend l’introduction et oublie la prise de position : il ne donne pas les éléments de la conclusion."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Thèse, bilan, enjeu : Faux",
          "stepTheme": "Thèse, bilan, enjeu : Faux",
          "stepBadge": "Thèse, bilan, enjeu : Faux",
          "paragraphText": "Exemple : la proposition « thèse, bilan, enjeu » est fausse.\nMalgré la présence du mot bilan, l’ajout de la thèse et de l’enjeu rend la proposition fausse.",
          "exercise": {
            "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p02_q5",
            "type": "mcq",
            "prompt": "Pourquoi « thèse, bilan, enjeu » est-elle jugée Faux ?",
            "options": [
              "Parce qu’elle contient le mot bilan",
              "Parce qu’elle ajoute la thèse et l’enjeu aux éléments essentiels, qui sont le bilan et la prise de position",
              "Parce qu’elle parle de la discussion",
              "Parce qu’elle est trop courte"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Les éléments essentiels sont le bilan de la discussion et la prise de position personnelle, non la thèse et l’enjeu."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les éléments de la conclusion",
          "stepTheme": "Retenir : relier les éléments de la conclusion",
          "stepBadge": "Retenir : relier les éléments de la conclusion",
          "paragraphText": "Deux éléments seulement, ni plus ni moins.\nAvant de continuer, vérifie que tu sais relier chaque proposition à son jugement, de tête.",
          "exercise": {
            "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p02_relier",
            "type": "match",
            "prompt": "Quels éléments composent la conclusion du commentaire ? Relie chaque proposition à son jugement.",
            "pairs": [
              {
                "left": "Bilan, position personnelle",
                "right": "Vrai : les deux éléments essentiels"
              },
              {
                "left": "Bilan, ouverture du débat",
                "right": "Faux : la position personnelle manque"
              },
              {
                "left": "Thème, problème, thèse, bilan",
                "right": "Faux : mélange avec l'introduction"
              },
              {
                "left": "Thèse, bilan, enjeu",
                "right": "Faux : éléments en trop"
              }
            ],
            "explanation": "La conclusion du commentaire comporte deux éléments essentiels : le bilan de la discussion et la prise de position personnelle. L'ouverture ne remplace pas la position ; le thème, le problème et la thèse appartiennent à l'introduction ; l'enjeu relève de la problématique."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p02_q1",
          "type": "mcq",
          "prompt": "Les éléments essentiels de la conclusion sont :",
          "options": [
            "Le bilan de la discussion et la prise de position personnelle",
            "Le thème, le problème et la thèse",
            "L’intention, l’enjeu et l’antithèse",
            "Les idées principales et secondaires"
          ],
          "correctAnswerIndex": 0,
          "explanation": "C’est l’énumération de la première partie de la leçon."
        },
        {
          "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p02_q2",
          "type": "mcq",
          "prompt": "Quelle proposition donne correctement les éléments essentiels de la conclusion ?",
          "options": [
            "Thèse, bilan, enjeu",
            "Bilan de la discussion, position personnelle sur le débat",
            "Rappel du thème et du problème, thèse, bilan",
            "Bilan, ouverture du débat"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Bilan de la discussion et position personnelle : la seule combinaison vraie."
        },
        {
          "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p02_q3",
          "type": "mcq",
          "prompt": "Les éléments essentiels de la conclusion sont le bilan et la prise de position personnelle. La proposition « bilan, ouverture du débat » est donc :",
          "options": [
            "Vrai",
            "Vrai uniquement pour Epictète",
            "Faux",
            "Sans réponse"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Il manque la prise de position personnelle : la proposition est fausse."
        },
        {
          "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p02_q4",
          "type": "mcq",
          "prompt": "La proposition « rappel du thème et du problème, thèse, bilan » est jugée :",
          "options": [
            "Vrai",
            "Partiellement vraie",
            "Vrai pour la conclusion seulement",
            "Faux"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Ce mélange reprend l’introduction et oublie la prise de position : il ne donne pas les éléments de la conclusion."
        },
        {
          "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p02_q5",
          "type": "mcq",
          "prompt": "Pourquoi « thèse, bilan, enjeu » est-elle jugée Faux ?",
          "options": [
            "Parce qu’elle contient le mot bilan",
            "Parce qu’elle ajoute la thèse et l’enjeu aux éléments essentiels, qui sont le bilan et la prise de position",
            "Parce qu’elle parle de la discussion",
            "Parce qu’elle est trop courte"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Les éléments essentiels sont le bilan de la discussion et la prise de position personnelle, non la thèse et l’enjeu."
        },
        {
          "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p02_relier",
          "type": "match",
          "prompt": "Quels éléments composent la conclusion du commentaire ? Relie chaque proposition à son jugement.",
          "pairs": [
            {
              "left": "Bilan, position personnelle",
              "right": "Vrai : les deux éléments essentiels"
            },
            {
              "left": "Bilan, ouverture du débat",
              "right": "Faux : la position personnelle manque"
            },
            {
              "left": "Thème, problème, thèse, bilan",
              "right": "Faux : mélange avec l'introduction"
            },
            {
              "left": "Thèse, bilan, enjeu",
              "right": "Faux : éléments en trop"
            }
          ],
          "explanation": "La conclusion du commentaire comporte deux éléments essentiels : le bilan de la discussion et la prise de position personnelle. L'ouverture ne remplace pas la position ; le thème, le problème et la thèse appartiennent à l'introduction ; l'enjeu relève de la problématique."
        }
      ]
    },
    {
      "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p03",
      "order": 3,
      "title": "Construire la conclusion",
      "summary": "Agencer bilan et prise de position, en ouvrant par une expression qui annonce la fin du travail.",
      "conceptExplanation": "La construction de la conclusion consiste à agencer de manière cohérente les éléments constitutifs que sont le bilan de la discussion et la prise de position personnelle.\nIl est conseillé de la commencer par des expressions telles que : en définitive, au terme de notre travail, en somme, pour indiquer au lecteur que nous sommes à la fin de notre travail.\nPar exemple, les conclusions rédigées sur un texte d’Epictète et sur un texte de Pascal commencent toutes deux par « En définitive ».",
      "keyRule": "Commence par « en définitive » ou une expression équivalente, puis enchaîne bilan et position personnelle.",
      "formulas": [],
      "workedExample": {
        "title": "Construire la conclusion d’un commentaire sur Pascal",
        "statement": "Pour un texte de Pascal sur la pensée, le bilan est : la pensée apparaît comme le seul trait distinctif de l’homme, mais certaines de ses lacunes ont conduit à la psychanalyse freudienne qui infirme cette position. La position personnelle est : l’homme se définit par la conscience mais il est déterminé par l’inconscient. Rédige la conclusion.",
        "methodSteps": [
          "Ouverture : commencer par « En définitive », expression qui annonce la fin du travail.",
          "Bilan de la réflexion : la pensée apparaît comme le seul trait distinctif de l’homme, mais certaines lacunes de celle-ci ont conduit à l’avènement de la psychanalyse freudienne qui infirme cette position.",
          "Position personnelle : même si la conscience définit l’homme, il est déterminé par l’inconscient, ce qui fait de lui un être pluridimensionnel."
        ],
        "conclusion": "La conclusion enchaîne l’expression d’ouverture (« En définitive »), le bilan et la position personnelle en un seul texte."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Un agencement cohérent",
          "stepTheme": "Un agencement cohérent",
          "stepBadge": "Un agencement cohérent",
          "paragraphText": "• Construction de la conclusion : agencer de manière cohérente le bilan de la discussion et la prise de position personnelle.\nC’est le même principe d’agencement cohérent que pour l’introduction.",
          "exercise": {
            "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p03_q1",
            "type": "mcq",
            "prompt": "Construire la conclusion consiste à :",
            "options": [
              "Agencer de manière cohérente le bilan de la discussion et la prise de position personnelle",
              "Rappeler le thème et la thèse du texte",
              "Présenter les mouvements du texte",
              "Définir les termes essentiels"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Agencement cohérent des deux éléments constitutifs : définition de la construction."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "methode",
          "stepTitle": "Les expressions d’ouverture conseillées",
          "stepTheme": "Les expressions d’ouverture conseillées",
          "stepBadge": "Les expressions d’ouverture conseillées",
          "paragraphText": "Méthode : il est conseillé de commencer la conclusion par des expressions telles que « en définitive », « au terme de notre travail », « en somme ».\nElles indiquent au lecteur que nous sommes à la fin de notre travail.",
          "exercise": {
            "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p03_q2",
            "type": "mcq",
            "prompt": "Il est conseillé de commencer la conclusion par une expression comme :",
            "options": [
              "Il était une fois",
              "En définitive",
              "D’abord",
              "Par exemple"
            ],
            "correctAnswerIndex": 1,
            "explanation": "En définitive, au terme de notre travail, en somme : les expressions conseillées par la leçon."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Signaler la fin du travail",
          "stepTheme": "Signaler la fin du travail",
          "stepBadge": "Signaler la fin du travail",
          "paragraphText": "Les expressions d’ouverture ont une fonction précise : indiquer au lecteur que nous sommes à la fin de notre travail.\nElles ne sont pas de simples ornements.",
          "exercise": {
            "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p03_q3",
            "type": "mcq",
            "prompt": "Les expressions comme « en somme » servent à :",
            "options": [
              "Poser le problème du texte",
              "Annoncer les mouvements du texte",
              "Indiquer au lecteur que nous sommes à la fin de notre travail",
              "Introduire un exemple"
            ],
            "correctAnswerIndex": 2,
            "explanation": "C’est la fonction indiquée par la leçon."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "« En définitive » chez Epictète et Pascal",
          "stepTheme": "« En définitive » chez Epictète et Pascal",
          "stepBadge": "« En définitive » chez Epictète et Pascal",
          "paragraphText": "Exemple : deux conclusions rédigées, l’une sur un texte d’Epictète, l’autre sur un texte de Pascal, commencent par « En définitive ».\nToutes deux appliquent le conseil : annoncer au lecteur la fin du travail.",
          "exercise": {
            "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p03_q4",
            "type": "mcq",
            "prompt": "Pour annoncer au lecteur la fin du travail, une conclusion de commentaire commence de préférence par :",
            "options": [
              "Premièrement",
              "Il est bon de redire",
              "À la question",
              "En définitive"
            ],
            "correctAnswerIndex": 3,
            "explanation": "« En définitive », comme « en somme » ou « au terme de notre travail », annonce la fin du devoir."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Commencer sans signaler la fin",
          "stepTheme": "Commencer sans signaler la fin",
          "stepBadge": "Commencer sans signaler la fin",
          "paragraphText": "Piège : enchaîner la conclusion au développement sans expression qui signale la fin du travail.\nLe lecteur doit percevoir que le devoir se termine : c’est le rôle des expressions conseillées.",
          "exercise": {
            "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p03_q5",
            "type": "mcq",
            "prompt": "Dans un commentaire de texte philosophique, quel début de conclusion est à éviter ?",
            "options": [
              "Commencer directement par un nouvel argument, sans expression annonçant la fin",
              "Commencer par « au terme de notre travail »",
              "Commencer par « en somme »",
              "Commencer par « en définitive »"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Sans expression de fin, le conseil de construction n’est pas appliqué."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la construction de la conclusion",
          "stepTheme": "Retenir : relier la construction de la conclusion",
          "stepBadge": "Retenir : relier la construction de la conclusion",
          "paragraphText": "Le lecteur doit sentir que le travail se termine.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p03_relier",
            "type": "match",
            "prompt": "Construire la conclusion du commentaire : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "« En définitive »",
                "right": "Expression d'ouverture de la conclusion"
              },
              {
                "left": "Rôle de cette expression",
                "right": "Signaler la fin du travail"
              },
              {
                "left": "Construction de la conclusion",
                "right": "Bilan puis position, agencés avec cohérence"
              },
              {
                "left": "Conclusion collée au développement",
                "right": "Le lecteur ne voit pas la fin"
              }
            ],
            "explanation": "On ouvre la conclusion par « en définitive », « au terme de notre travail » ou une expression équivalente, pour signaler la fin du devoir. On agence ensuite avec cohérence le bilan de la discussion et la prise de position personnelle."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p03_q1",
          "type": "mcq",
          "prompt": "Construire la conclusion consiste à :",
          "options": [
            "Agencer de manière cohérente le bilan de la discussion et la prise de position personnelle",
            "Rappeler le thème et la thèse du texte",
            "Présenter les mouvements du texte",
            "Définir les termes essentiels"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Agencement cohérent des deux éléments constitutifs : définition de la construction."
        },
        {
          "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p03_q2",
          "type": "mcq",
          "prompt": "Il est conseillé de commencer la conclusion par une expression comme :",
          "options": [
            "Il était une fois",
            "En définitive",
            "D’abord",
            "Par exemple"
          ],
          "correctAnswerIndex": 1,
          "explanation": "En définitive, au terme de notre travail, en somme : les expressions conseillées par la leçon."
        },
        {
          "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p03_q3",
          "type": "mcq",
          "prompt": "Les expressions comme « en somme » servent à :",
          "options": [
            "Poser le problème du texte",
            "Annoncer les mouvements du texte",
            "Indiquer au lecteur que nous sommes à la fin de notre travail",
            "Introduire un exemple"
          ],
          "correctAnswerIndex": 2,
          "explanation": "C’est la fonction indiquée par la leçon."
        },
        {
          "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p03_q4",
          "type": "mcq",
          "prompt": "Pour annoncer au lecteur la fin du travail, une conclusion de commentaire commence de préférence par :",
          "options": [
            "Premièrement",
            "Il est bon de redire",
            "À la question",
            "En définitive"
          ],
          "correctAnswerIndex": 3,
          "explanation": "« En définitive », comme « en somme » ou « au terme de notre travail », annonce la fin du devoir."
        },
        {
          "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p03_q5",
          "type": "mcq",
          "prompt": "Dans un commentaire de texte philosophique, quel début de conclusion est à éviter ?",
          "options": [
            "Commencer directement par un nouvel argument, sans expression annonçant la fin",
            "Commencer par « au terme de notre travail »",
            "Commencer par « en somme »",
            "Commencer par « en définitive »"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Sans expression de fin, le conseil de construction n’est pas appliqué."
        },
        {
          "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p03_relier",
          "type": "match",
          "prompt": "Construire la conclusion du commentaire : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "« En définitive »",
              "right": "Expression d'ouverture de la conclusion"
            },
            {
              "left": "Rôle de cette expression",
              "right": "Signaler la fin du travail"
            },
            {
              "left": "Construction de la conclusion",
              "right": "Bilan puis position, agencés avec cohérence"
            },
            {
              "left": "Conclusion collée au développement",
              "right": "Le lecteur ne voit pas la fin"
            }
          ],
          "explanation": "On ouvre la conclusion par « en définitive », « au terme de notre travail » ou une expression équivalente, pour signaler la fin du devoir. On agence ensuite avec cohérence le bilan de la discussion et la prise de position personnelle."
        }
      ]
    },
    {
      "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p04",
      "order": 4,
      "title": "Applications : conclusions d’Epictète et de Pascal",
      "summary": "Lire deux conclusions rédigées, sur Epictète et sur Pascal.",
      "conceptExplanation": "Conclusion d’un commentaire sur un texte d’Epictète consacré à la propreté du philosophe : en définitive, si pour Epictète et certains moralistes de l’Antiquité le philosophe et son disciple doivent observer la propreté et la décence en vue d’améliorer leur statut social, pour d’autres penseurs tels que les cyniques, la beauté corporelle est inessentielle pour le philosophe. Au demeurant, à notre sens, la propreté du corps va de pair avec celle de l’esprit.\nPour un texte de Pascal sur la pensée, on dégage d’abord les éléments : bilan de la réflexion, la pensée apparaît comme le seul trait distinctif de l’homme, mais certaines lacunes de celle-ci ont conduit à l’avènement de la psychanalyse freudienne qui infirme cette position ; position personnelle, l’homme se définit par la conscience, mais il est déterminé par l’inconscient, il est un être pluridimensionnel.\nLa conclusion rédigée sur Pascal retient que même si la conscience définit l’homme, il est déterminé par l’inconscient, ce qui fait de lui un être pluridimensionnel.",
      "keyRule": "Dans chaque conclusion, repère le bilan qui résume le débat, puis la phrase de position personnelle.",
      "formulas": [],
      "workedExample": {
        "title": "Relire une conclusion sur Epictète",
        "statement": "Voici une conclusion sur un texte d’Epictète : « En définitive, si pour Epictète et certains moralistes de l’Antiquité le philosophe doit observer la propreté et la décence pour améliorer son statut social, pour les cyniques la beauté corporelle est inessentielle. Au demeurant, à notre sens, la propreté du corps va de pair avec celle de l’esprit. » Distingue le bilan et la position personnelle.",
        "methodSteps": [
          "Bilan, premier versant : pour Epictète et certains moralistes de l’Antiquité, le philosophe et son disciple doivent observer la propreté et la décence en vue d’améliorer leur statut social.",
          "Bilan, second versant : pour d’autres penseurs tels que les cyniques, la beauté corporelle est inessentielle pour le philosophe.",
          "Position personnelle : au demeurant, à notre sens, la propreté du corps va de pair avec celle de l’esprit."
        ],
        "conclusion": "Le bilan oppose deux positions du débat, puis la position personnelle tranche en les reliant."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "exemple",
          "stepTitle": "Le bilan chez Epictète : deux versants",
          "stepTheme": "Le bilan chez Epictète : deux versants",
          "stepBadge": "Le bilan chez Epictète : deux versants",
          "paragraphText": "Bilan d’une conclusion sur un texte d’Epictète consacré à la propreté du philosophe.\n• Pour Epictète et certains moralistes de l’Antiquité : observer la propreté et la décence pour améliorer le statut social\n• Pour les cyniques : la beauté corporelle est inessentielle pour le philosophe",
          "exercise": {
            "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p04_q1",
            "type": "mcq",
            "prompt": "Dans le bilan d’un commentaire sur Epictète, qui prône la propreté et la décence du philosophe, les cyniques soutiennent que :",
            "options": [
              "La propreté améliore le statut social",
              "La beauté corporelle est inessentielle pour le philosophe",
              "La propreté du corps va de pair avec celle de l’esprit",
              "Le disciple doit être bien peigné"
            ],
            "correctAnswerIndex": 1,
            "explanation": "C’est le second versant du bilan, opposé à la position d’Epictète."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "La position personnelle chez Epictète",
          "stepTheme": "La position personnelle chez Epictète",
          "stepBadge": "La position personnelle chez Epictète",
          "paragraphText": "Position personnelle de la conclusion sur Epictète : « Au demeurant, à notre sens, la propreté du corps va de pair avec celle de l’esprit. »\nElle vient après le bilan des deux positions du débat.",
          "exercise": {
            "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p04_q2",
            "type": "mcq",
            "prompt": "Une conclusion sur Epictète oppose d’abord Epictète (propreté et décence du philosophe) aux cyniques (beauté corporelle inessentielle), puis ajoute « Au demeurant, à notre sens… ». La position personnelle qui suit est :",
            "options": [
              "Le philosophe doit négliger son apparence",
              "La beauté corporelle est inessentielle",
              "La propreté du corps va de pair avec celle de l’esprit",
              "Le philosophe doit améliorer son statut social"
            ],
            "correctAnswerIndex": 2,
            "explanation": "« À notre sens » signale la prise de position personnelle qui suit le bilan."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "Les éléments à dégager chez Pascal",
          "stepTheme": "Les éléments à dégager chez Pascal",
          "stepBadge": "Les éléments à dégager chez Pascal",
          "paragraphText": "Méthode : pour un texte de Pascal sur la pensée, il faut d’abord dégager les éléments destinés à la rédaction de la conclusion.\nOn retient le bilan de la réflexion et la position personnelle.",
          "exercise": {
            "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p04_q3",
            "type": "mcq",
            "prompt": "Avant de rédiger la conclusion d’un commentaire sur un texte de Pascal, on dégage :",
            "options": [
              "Le thème et la structure logique",
              "L’intention et l’enjeu",
              "Les connecteurs logiques",
              "Le bilan de la réflexion et la position personnelle"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Ce sont les deux éléments essentiels de toute conclusion."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Le bilan chez Pascal et la psychanalyse",
          "stepTheme": "Le bilan chez Pascal et la psychanalyse",
          "stepBadge": "Le bilan chez Pascal et la psychanalyse",
          "paragraphText": "Bilan d’une conclusion sur un texte de Pascal : la pensée apparaît comme le seul trait distinctif de l’homme.\nMais certaines lacunes de celle-ci ont conduit à l’avènement de la psychanalyse freudienne, qui infirme cette position.",
          "exercise": {
            "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p04_q4",
            "type": "mcq",
            "prompt": "Dans le bilan sur Pascal, la position de la pensée comme seul trait distinctif est infirmée par :",
            "options": [
              "L’avènement de la psychanalyse freudienne",
              "Les moralistes de l’Antiquité",
              "Les cyniques",
              "La définition de la conscience"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Les lacunes de la pensée consciente ont conduit à la psychanalyse freudienne, qui infirme cette position."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Un être pluridimensionnel",
          "stepTheme": "Un être pluridimensionnel",
          "stepBadge": "Un être pluridimensionnel",
          "paragraphText": "Position personnelle d’une conclusion sur Pascal : l’homme se définit par la conscience, mais il est déterminé par l’inconscient.\nConclusion rédigée : il est un être pluridimensionnel.",
          "exercise": {
            "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p04_q5",
            "type": "mcq",
            "prompt": "Après un bilan où la psychanalyse freudienne nuance l’idée de Pascal selon laquelle la pensée fait la grandeur de l’homme, la position personnelle conclut que l’homme est :",
            "options": [
              "Un roseau faible sans pensée",
              "Un être pluridimensionnel, défini par la conscience mais déterminé par l’inconscient",
              "Un être défini uniquement par son corps",
              "Un philosophe qui néglige sa tenue"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Conscience et inconscient réunis : l’homme est un être pluridimensionnel."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Confondre bilan et position chez Pascal",
          "stepTheme": "Confondre bilan et position chez Pascal",
          "stepBadge": "Confondre bilan et position chez Pascal",
          "paragraphText": "Piège : présenter la psychanalyse freudienne comme l’opinion personnelle du candidat.\nDans une conclusion sur Pascal, elle relève du bilan de la réflexion ; la position personnelle porte sur la conscience, l’inconscient et l’être pluridimensionnel.",
          "exercise": {
            "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p04_q6",
            "type": "mcq",
            "prompt": "Dans une conclusion sur un texte de Pascal, la mention de la psychanalyse freudienne, qui infirme l’idée de la pensée comme seul trait distinctif de l’homme, relève :",
            "options": [
              "De la position personnelle",
              "De l’ouverture de l’introduction",
              "Du bilan de la réflexion",
              "De la structure logique"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Elle fait partie du bilan, avant la position personnelle sur conscience et inconscient."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les conclusions sur Epictète et Pascal",
          "stepTheme": "Retenir : relier les conclusions sur Epictète et Pascal",
          "stepBadge": "Retenir : relier les conclusions sur Epictète et Pascal",
          "paragraphText": "Dans une conclusion, la psychanalyse relève du bilan, pas de l'opinion.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p04_relier",
            "type": "match",
            "prompt": "Conclusions de commentaires sur Epictète (la propreté du philosophe) et sur Pascal (la pensée) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Position sur Epictète",
                "right": "Propreté du corps et de l'âme vont ensemble"
              },
              {
                "left": "Pascal dans le bilan",
                "right": "La pensée, seul trait distinctif de l'homme"
              },
              {
                "left": "La psychanalyse freudienne",
                "right": "Élément du bilan, pas l'opinion du candidat"
              },
              {
                "left": "Position sur Pascal",
                "right": "L'homme est un être pluridimensionnel"
              }
            ],
            "explanation": "Sur Epictète, le bilan oppose deux versants, puis la position affirme que la propreté du corps va de pair avec celle de l'âme. Sur Pascal, le bilan présente la pensée comme le propre de l'homme, nuancée par la psychanalyse ; la position fait de l'homme un être pluridimensionnel, conscient mais aussi déterminé par l'inconscient."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p04_q1",
          "type": "mcq",
          "prompt": "Dans le bilan d’un commentaire sur Epictète, qui prône la propreté et la décence du philosophe, les cyniques soutiennent que :",
          "options": [
            "La propreté améliore le statut social",
            "La beauté corporelle est inessentielle pour le philosophe",
            "La propreté du corps va de pair avec celle de l’esprit",
            "Le disciple doit être bien peigné"
          ],
          "correctAnswerIndex": 1,
          "explanation": "C’est le second versant du bilan, opposé à la position d’Epictète."
        },
        {
          "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p04_q2",
          "type": "mcq",
          "prompt": "Une conclusion sur Epictète oppose d’abord Epictète (propreté et décence du philosophe) aux cyniques (beauté corporelle inessentielle), puis ajoute « Au demeurant, à notre sens… ». La position personnelle qui suit est :",
          "options": [
            "Le philosophe doit négliger son apparence",
            "La beauté corporelle est inessentielle",
            "La propreté du corps va de pair avec celle de l’esprit",
            "Le philosophe doit améliorer son statut social"
          ],
          "correctAnswerIndex": 2,
          "explanation": "« À notre sens » signale la prise de position personnelle qui suit le bilan."
        },
        {
          "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p04_q3",
          "type": "mcq",
          "prompt": "Avant de rédiger la conclusion d’un commentaire sur un texte de Pascal, on dégage :",
          "options": [
            "Le thème et la structure logique",
            "L’intention et l’enjeu",
            "Les connecteurs logiques",
            "Le bilan de la réflexion et la position personnelle"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Ce sont les deux éléments essentiels de toute conclusion."
        },
        {
          "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p04_q4",
          "type": "mcq",
          "prompt": "Dans le bilan sur Pascal, la position de la pensée comme seul trait distinctif est infirmée par :",
          "options": [
            "L’avènement de la psychanalyse freudienne",
            "Les moralistes de l’Antiquité",
            "Les cyniques",
            "La définition de la conscience"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Les lacunes de la pensée consciente ont conduit à la psychanalyse freudienne, qui infirme cette position."
        },
        {
          "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p04_q5",
          "type": "mcq",
          "prompt": "Après un bilan où la psychanalyse freudienne nuance l’idée de Pascal selon laquelle la pensée fait la grandeur de l’homme, la position personnelle conclut que l’homme est :",
          "options": [
            "Un roseau faible sans pensée",
            "Un être pluridimensionnel, défini par la conscience mais déterminé par l’inconscient",
            "Un être défini uniquement par son corps",
            "Un philosophe qui néglige sa tenue"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Conscience et inconscient réunis : l’homme est un être pluridimensionnel."
        },
        {
          "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p04_q6",
          "type": "mcq",
          "prompt": "Dans une conclusion sur un texte de Pascal, la mention de la psychanalyse freudienne, qui infirme l’idée de la pensée comme seul trait distinctif de l’homme, relève :",
          "options": [
            "De la position personnelle",
            "De l’ouverture de l’introduction",
            "Du bilan de la réflexion",
            "De la structure logique"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Elle fait partie du bilan, avant la position personnelle sur conscience et inconscient."
        },
        {
          "id": "premiere_philo_methodologie_l03_conclusion_commentaire_p04_relier",
          "type": "match",
          "prompt": "Conclusions de commentaires sur Epictète (la propreté du philosophe) et sur Pascal (la pensée) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Position sur Epictète",
              "right": "Propreté du corps et de l'âme vont ensemble"
            },
            {
              "left": "Pascal dans le bilan",
              "right": "La pensée, seul trait distinctif de l'homme"
            },
            {
              "left": "La psychanalyse freudienne",
              "right": "Élément du bilan, pas l'opinion du candidat"
            },
            {
              "left": "Position sur Pascal",
              "right": "L'homme est un être pluridimensionnel"
            }
          ],
          "explanation": "Sur Epictète, le bilan oppose deux versants, puis la position affirme que la propreté du corps va de pair avec celle de l'âme. Sur Pascal, le bilan présente la pensée comme le propre de l'homme, nuancée par la psychanalyse ; la position fait de l'homme un être pluridimensionnel, conscient mais aussi déterminé par l'inconscient."
        }
      ]
    }
  ]
};
