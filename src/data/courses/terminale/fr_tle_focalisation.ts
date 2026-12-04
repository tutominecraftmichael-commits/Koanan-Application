import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « La focalisation » (format v2 : mini-leçons de 5 à 8 étapes).
// Source : https://lyc.ecole-ci.org/course/view.php?id=524
export const FR_TLE_PL_L06_FOCALISATION: CurriculumChapter = {
  "id": "terminale_a1_francais_pl_l06_focalisation",
  "subjectId": "francais",
  "gradeLevel": "terminale_a1",
  "alsoForGrades": [
    "terminale_a2",
    "terminale_c",
    "terminale_d"
  ],
  "order": 6,
  "title": "Leçon 6 : La focalisation",
  "summary": "Au cours de l'étude d'une oeuvre intégrale romanesque, les élèves remarquent un changement constant dans la posture du narrateur et décident d'identifier et d'analyser les différents types de focalisation dans un texte narratif.",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=524",
  "points": [
    {
      "id": "terminale_a1_francais_pl_l06_focalisation_p01",
      "order": 1,
      "title": "La focalisation zéro ou point de vue omniscient",
      "summary": "Définir la focalisation et reconnaître le narrateur omniscient qui sait tout des personnages.",
      "conceptExplanation": "Un auteur peut décider de faire raconter au narrateur son histoire de trois façons différentes, sans qu'elles soient exclusives : il n'est pas rare d'en trouver plusieurs dans une narration. Ces trois points de vue, ou focalisations, sont le point de vue omniscient, le point de vue externe et le point de vue interne.\nDans le point de vue omniscient, ou focalisation zéro, le narrateur sait tout des personnages, des lieux et des temps de l'action. Il voit tout et sait tout ; il connaît les pensées de tous les personnages, leur passé, leur présent et leur avenir. Le narrateur omniscient intervient très fréquemment dans la narration pour donner au lecteur des indications sur l'action ou les personnages.\nL'incipit de Modeste Mignon de Balzac (1844) illustre ce point de vue : le notaire Latournelle monte du Havre à Ingouville avec sa famille et son clerc, et le narrateur explique le motif de sa précaution lorsqu'il vérifie que personne ne peut l'écouter.",
      "keyRule": "Focalisation zéro : le narrateur sait tout, voit tout, connaît pensées, passé, présent et avenir de tous les personnages, et intervient fréquemment.",
      "formulas": [],
      "workedExample": {
        "title": "Le notaire de Modeste Mignon",
        "statement": "Au début de Modeste Mignon de Balzac, le notaire Latournelle monte du Havre à Ingouville avec sa femme, son fils et son clerc ; arrivé au coude de la route, il vérifie que personne ne peut l'écouter et baisse la voix, « par excès de précaution », explique le narrateur. Pourquoi la focalisation est-elle zéro ?",
        "methodSteps": [
          "Le narrateur présente les quatre personnages et leur habitude : deux au moins faisaient ce chemin tous les soirs.",
          "Il sait pourquoi le notaire examine si personne ne peut l'écouter : il agit par excès de précaution.",
          "Il connaît donc les intentions et les habitudes des personnages, au-delà de ce qui se voit.",
          "Le narrateur est omniscient : c'est la focalisation zéro."
        ],
        "conclusion": "Le narrateur sait tout des personnages et de leurs motifs : focalisation zéro."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Trois focalisations possibles",
          "stepTheme": "Trois focalisations possibles",
          "stepBadge": "Trois focalisations possibles",
          "paragraphText": "• Focalisation : façon dont le narrateur raconte l'histoire, appelée aussi point de vue.\nOn en distingue trois : le point de vue omniscient ou focalisation zéro, le point de vue externe et le point de vue interne.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l06_focalisation_p01_q1",
            "type": "mcq",
            "prompt": "Les trois points de vue que peut adopter le narrateur sont :",
            "options": [
              "Omniscient, externe et interne",
              "Lyrique, tragique et comique",
              "Présent, passé et futur",
              "Direct, indirect et indirect libre"
            ],
            "correctAnswerIndex": 0,
            "explanation": "On distingue le point de vue omniscient (focalisation zéro), le point de vue externe et le point de vue interne."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "Le narrateur omniscient",
          "stepTheme": "Le narrateur omniscient",
          "stepBadge": "Le narrateur omniscient",
          "paragraphText": "• Narrateur omniscient : narrateur qui sait tout des personnages, des lieux et des temps de l'action.\nIl voit tout et sait tout ; il connaît les pensées de tous les personnages, leur passé, présent et avenir.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l06_focalisation_p01_q2",
            "type": "mcq",
            "prompt": "Le narrateur omniscient se reconnaît parce qu'il :",
            "options": [
              "Ne raconte que ce qu'il voit comme un témoin",
              "Ne connaît les pensées d'aucun personnage",
              "Sait tout et connaît les pensées, le passé, le présent et l'avenir des personnages",
              "Raconte uniquement à la première personne"
            ],
            "correctAnswerIndex": 2,
            "explanation": "En focalisation zéro, le narrateur voit tout et sait tout, y compris les pensées et l'avenir des personnages."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Les interventions du narrateur omniscient",
          "stepTheme": "Les interventions du narrateur omniscient",
          "stepBadge": "Les interventions du narrateur omniscient",
          "paragraphText": "Le narrateur omniscient intervient très fréquemment dans la narration.\nIl donne au lecteur des indications sur l'action ou sur les personnages, comme l'habitude qu'ont les Latournelle de prendre le chemin du Havre à Ingouville, dans Modeste Mignon de Balzac.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l06_focalisation_p01_q3",
            "type": "mcq",
            "prompt": "Le narrateur omniscient intervient dans la narration pour :",
            "options": [
              "Se taire complètement",
              "Donner au lecteur des indications sur l'action ou les personnages",
              "Laisser le lecteur sans aucune information",
              "Supprimer les descriptions"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le narrateur omniscient intervient souvent pour donner au lecteur des indications sur l'action ou les personnages."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Des focalisations non exclusives",
          "stepTheme": "Des focalisations non exclusives",
          "stepBadge": "Des focalisations non exclusives",
          "paragraphText": "Les trois façons de raconter ne sont pas exclusives.\nIl n'est pas rare d'en trouver plusieurs dans une même narration : un roman peut donc changer de focalisation d'un passage à l'autre.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l06_focalisation_p01_q4",
            "type": "mcq",
            "prompt": "Les trois focalisations sont :",
            "options": [
              "Strictement exclusives dans un même récit",
              "Réservées chacune à un genre différent",
              "Toujours à la première personne",
              "Non exclusives : plusieurs peuvent coexister dans une narration"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Les focalisations ne sont pas exclusives : on en trouve souvent plusieurs dans une même narration."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Omniscient ne veut pas dire personnage",
          "stepTheme": "Omniscient ne veut pas dire personnage",
          "stepBadge": "Omniscient ne veut pas dire personnage",
          "paragraphText": "Piège : le narrateur omniscient n'est pas forcément un personnage de l'histoire.\nDans Modeste Mignon, il ne participe pas à la promenade des Latournelle : il la raconte en sachant tout, y compris le motif de la précaution du notaire.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l06_focalisation_p01_q5",
            "type": "mcq",
            "prompt": "Au début de Modeste Mignon de Balzac, le notaire Latournelle, sa femme, son fils et leur clerc, le petit bossu Jean Butscha, montent à Ingouville ; le narrateur explique pourquoi le notaire baisse la voix. Ce narrateur omniscient :",
            "options": [
              "Est le petit bossu Jean Butscha",
              "Participe à la promenade comme personnage",
              "Raconte en sachant tout, sans être un des quatre personnages en marche",
              "Ignore pourquoi le notaire se tait"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Il connaît l'excès de précaution du notaire et l'habitude du chemin : il sait tout, de l'extérieur de la scène."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "L'excès de précaution du notaire",
          "stepTheme": "L'excès de précaution du notaire",
          "stepBadge": "L'excès de précaution du notaire",
          "paragraphText": "Exemple tiré de Modeste Mignon : arrivé au coude de la route, le notaire examine si personne ne peut l'écouter et prend le médium de sa voix par excès de précaution.\nSeul un narrateur qui connaît les intentions du personnage peut expliquer ainsi son geste.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l06_focalisation_p01_q6",
            "type": "mcq",
            "prompt": "L'explication par excès de précaution montre que le narrateur :",
            "options": [
              "Ne fait que décrire ce qu'il voit",
              "Connaît les intentions du personnage",
              "Partage le regard d'un seul personnage présent",
              "Supposent sans savoir"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Connaître le motif intérieur du geste relève du savoir total du narrateur omniscient."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la focalisation zéro",
          "stepTheme": "Retenir : relier la focalisation zéro",
          "stepBadge": "Retenir : relier la focalisation zéro",
          "paragraphText": "Le narrateur omniscient sait tout de ses personnages.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l06_focalisation_p01_relier",
            "type": "match",
            "prompt": "La focalisation zéro, ou point de vue omniscient : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Les trois focalisations",
                "right": "Zéro, externe, interne"
              },
              {
                "left": "Savoir du narrateur omniscient",
                "right": "Pensées, passé et avenir de tous"
              },
              {
                "left": "Ses interventions dans le récit",
                "right": "Très fréquentes"
              },
              {
                "left": "Le narrateur de « Modeste Mignon »",
                "right": "Ne participe pas à l'histoire"
              }
            ],
            "explanation": "On distingue la focalisation zéro, externe et interne, qui peuvent se succéder dans un même roman. En focalisation zéro, le narrateur connaît les pensées, le passé et l'avenir de tous, et intervient souvent. Il n'est pas forcément un personnage : dans « Modeste Mignon », il reste hors de l'histoire."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_a1_francais_pl_l06_focalisation_p01_q1",
          "type": "mcq",
          "prompt": "Les trois points de vue que peut adopter le narrateur sont :",
          "options": [
            "Omniscient, externe et interne",
            "Lyrique, tragique et comique",
            "Présent, passé et futur",
            "Direct, indirect et indirect libre"
          ],
          "correctAnswerIndex": 0,
          "explanation": "On distingue le point de vue omniscient (focalisation zéro), le point de vue externe et le point de vue interne."
        },
        {
          "id": "terminale_a1_francais_pl_l06_focalisation_p01_q2",
          "type": "mcq",
          "prompt": "Le narrateur omniscient se reconnaît parce qu'il :",
          "options": [
            "Ne raconte que ce qu'il voit comme un témoin",
            "Ne connaît les pensées d'aucun personnage",
            "Sait tout et connaît les pensées, le passé, le présent et l'avenir des personnages",
            "Raconte uniquement à la première personne"
          ],
          "correctAnswerIndex": 2,
          "explanation": "En focalisation zéro, le narrateur voit tout et sait tout, y compris les pensées et l'avenir des personnages."
        },
        {
          "id": "terminale_a1_francais_pl_l06_focalisation_p01_q3",
          "type": "mcq",
          "prompt": "Le narrateur omniscient intervient dans la narration pour :",
          "options": [
            "Se taire complètement",
            "Donner au lecteur des indications sur l'action ou les personnages",
            "Laisser le lecteur sans aucune information",
            "Supprimer les descriptions"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le narrateur omniscient intervient souvent pour donner au lecteur des indications sur l'action ou les personnages."
        },
        {
          "id": "terminale_a1_francais_pl_l06_focalisation_p01_q4",
          "type": "mcq",
          "prompt": "Les trois focalisations sont :",
          "options": [
            "Strictement exclusives dans un même récit",
            "Réservées chacune à un genre différent",
            "Toujours à la première personne",
            "Non exclusives : plusieurs peuvent coexister dans une narration"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Les focalisations ne sont pas exclusives : on en trouve souvent plusieurs dans une même narration."
        },
        {
          "id": "terminale_a1_francais_pl_l06_focalisation_p01_q5",
          "type": "mcq",
          "prompt": "Au début de Modeste Mignon de Balzac, le notaire Latournelle, sa femme, son fils et leur clerc, le petit bossu Jean Butscha, montent à Ingouville ; le narrateur explique pourquoi le notaire baisse la voix. Ce narrateur omniscient :",
          "options": [
            "Est le petit bossu Jean Butscha",
            "Participe à la promenade comme personnage",
            "Raconte en sachant tout, sans être un des quatre personnages en marche",
            "Ignore pourquoi le notaire se tait"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Il connaît l'excès de précaution du notaire et l'habitude du chemin : il sait tout, de l'extérieur de la scène."
        },
        {
          "id": "terminale_a1_francais_pl_l06_focalisation_p01_q6",
          "type": "mcq",
          "prompt": "L'explication par excès de précaution montre que le narrateur :",
          "options": [
            "Ne fait que décrire ce qu'il voit",
            "Connaît les intentions du personnage",
            "Partage le regard d'un seul personnage présent",
            "Supposent sans savoir"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Connaître le motif intérieur du geste relève du savoir total du narrateur omniscient."
        },
        {
          "id": "terminale_a1_francais_pl_l06_focalisation_p01_relier",
          "type": "match",
          "prompt": "La focalisation zéro, ou point de vue omniscient : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Les trois focalisations",
              "right": "Zéro, externe, interne"
            },
            {
              "left": "Savoir du narrateur omniscient",
              "right": "Pensées, passé et avenir de tous"
            },
            {
              "left": "Ses interventions dans le récit",
              "right": "Très fréquentes"
            },
            {
              "left": "Le narrateur de « Modeste Mignon »",
              "right": "Ne participe pas à l'histoire"
            }
          ],
          "explanation": "On distingue la focalisation zéro, externe et interne, qui peuvent se succéder dans un même roman. En focalisation zéro, le narrateur connaît les pensées, le passé et l'avenir de tous, et intervient souvent. Il n'est pas forcément un personnage : dans « Modeste Mignon », il reste hors de l'histoire."
        }
      ]
    },
    {
      "id": "terminale_a1_francais_pl_l06_focalisation_p02",
      "order": 2,
      "title": "Le point de vue externe",
      "summary": "Reconnaître le narrateur témoin qui ne raconte que ce qu'il voit, sans connaître les pensées.",
      "conceptExplanation": "Dans le point de vue externe, le narrateur n'est qu'un témoin de l'action : il ne peut donc raconter que ce qu'il voit, sans être capable de formuler autre chose que des suppositions sur le caractère des personnages, leur histoire passée, etc. Il ne s'implique pas non plus dans l'action et n'y prend aucune part.\nCette semi-ignorance transparaît dans les descriptions, qui sont sommaires et superficielles, puisque le narrateur ne connaît pas les pensées des personnages ni leur psychologie.\nL'ouverture de Bouvard et Pécuchet de Flaubert (1881) illustre ce point de vue : le boulevard Bourdon désert sous la chaleur, le canal Saint-Martin, puis deux hommes qui paraissent et s'asseyent sur le même banc ; le narrateur ne révèle leurs noms que par ce qui est écrit dans le chapeau de l'un et la casquette de l'autre, donc par ce qui se voit.",
      "keyRule": "Focalisation externe : le narrateur est un simple témoin ; il décrit ce qui se voit, sans pensées ni psychologie des personnages.",
      "formulas": [],
      "workedExample": {
        "title": "Bouvard et Pécuchet vus de l'extérieur",
        "statement": "Au début de Bouvard et Pécuchet de Flaubert, le narrateur décrit le boulevard Bourdon désert, puis deux hommes qui arrivent et s'asseyent sur le même banc ; on n'apprend leurs noms que parce qu'ils sont écrits dans le chapeau de l'un et la casquette de l'autre. Comment sait-on que la focalisation est externe ?",
        "methodSteps": [
          "Le narrateur décrit le décor visible : boulevard désert, canal Saint-Martin, barriques, façades éblouissantes.",
          "Deux hommes paraissent et leurs gestes sont racontés de l'extérieur : ils s'asseyent, retirent leurs coiffures pour s'essuyer le front.",
          "Aucune pensée des deux hommes n'est livrée au lecteur.",
          "Leurs noms, Bouvard et Pécuchet, ne sont connus que par les inscriptions visibles dans le chapeau et la casquette.",
          "Le narrateur est donc un témoin limité à ce qui se voit : focalisation externe."
        ],
        "conclusion": "Descriptions visibles et noms lus sur les coiffures : le narrateur externe ne sait que ce qu'un témoin peut voir."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Le narrateur témoin",
          "stepTheme": "Le narrateur témoin",
          "stepBadge": "Le narrateur témoin",
          "paragraphText": "• Point de vue externe : le narrateur n'est qu'un témoin de l'action.\nIl ne peut raconter que ce qu'il voit et ne s'implique pas dans l'action, où il ne prend aucune part.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l06_focalisation_p02_q1",
            "type": "mcq",
            "prompt": "Dans le point de vue externe, le narrateur :",
            "options": [
              "Sait tout des personnages",
              "N'est qu'un témoin qui raconte ce qu'il voit",
              "Raconte ce que ressent un personnage de l'intérieur",
              "Intervient pour expliquer les pensées de tous"
            ],
            "correctAnswerIndex": 1,
            "explanation": "En focalisation externe, le narrateur est un simple témoin : il raconte ce qu'il voit, sans prendre part à l'action."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Des suppositions seulement",
          "stepTheme": "Des suppositions seulement",
          "stepBadge": "Des suppositions seulement",
          "paragraphText": "Le narrateur externe ne peut formuler que des suppositions sur le caractère des personnages ou leur histoire passée.\nIl ne connaît ni leurs pensées ni leur psychologie.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l06_focalisation_p02_q2",
            "type": "mcq",
            "prompt": "Sur le caractère des personnages, le narrateur externe peut seulement :",
            "options": [
              "Tout affirmer avec certitude",
              "Connaître leur passé en détail",
              "Lire leurs pensées",
              "Formuler des suppositions"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Le narrateur externe ne connaît pas les pensées : il ne peut que faire des suppositions sur le caractère et le passé des personnages."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Des descriptions sommaires",
          "stepTheme": "Des descriptions sommaires",
          "stepBadge": "Des descriptions sommaires",
          "paragraphText": "La semi-ignorance du narrateur externe transparaît dans ses descriptions.\nElles sont sommaires et superficielles, puisque les pensées et la psychologie des personnages lui échappent.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l06_focalisation_p02_q3",
            "type": "mcq",
            "prompt": "Les descriptions en focalisation externe sont :",
            "options": [
              "Sommaires et superficielles",
              "Centrées sur les pensées intimes",
              "Toujours à la première personne",
              "Pleines d'indications sur l'avenir"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Le narrateur témoin ne connaît pas l'intérieur des personnages : ses descriptions sont sommaires et superficielles."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Externe ne veut pas dire omniscient",
          "stepTheme": "Externe ne veut pas dire omniscient",
          "stepBadge": "Externe ne veut pas dire omniscient",
          "paragraphText": "Piège : au début de Bouvard et Pécuchet, le narrateur décrit longuement le décor, ce qui peut faire croire qu'il sait tout.\nMais il ne livre aucune pensée de Bouvard ni de Pécuchet : leurs noms mêmes ne viennent que d'inscriptions visibles.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l06_focalisation_p02_q4",
            "type": "mcq",
            "prompt": "Au début de Bouvard et Pécuchet, Flaubert décrit longuement le boulevard, puis deux inconnus dont on lit les noms dans leurs coiffures. La focalisation reste externe car :",
            "options": [
              "Le narrateur connaît l'avenir des deux hommes",
              "Le narrateur ne révèle que ce qui se voit, jusqu'aux noms lus dans le chapeau et la casquette",
              "Le narrateur est l'un des deux hommes",
              "Le narrateur explique la psychologie des personnages"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Tout est vu de l'extérieur : gestes, décor et noms inscrits sur les coiffures, sans accès aux pensées."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Deux hommes paraissent",
          "stepTheme": "Deux hommes paraissent",
          "stepBadge": "Deux hommes paraissent",
          "paragraphText": "Exemple tiré de Bouvard et Pécuchet : « Deux hommes parurent », l'un venant de la Bastille, l'autre du Jardin des Plantes.\nLe narrateur les suit du regard, comme une caméra, jusqu'au banc où ils s'asseyent à la même minute.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l06_focalisation_p02_q5",
            "type": "mcq",
            "prompt": "Dans Bouvard et Pécuchet, Flaubert écrit : « Deux hommes parurent », l'un venant de la Bastille, l'autre du Jardin des Plantes, et ils s'asseyent sur le même banc. Cette arrivée est racontée :",
            "options": [
              "À travers les pensées de Bouvard",
              "À travers les souvenirs de Pécuchet",
              "De l'extérieur, comme le verrait un témoin de la scène",
              "Par un dialogue intérieur"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Paraître, venir, s'asseoir : seuls les déplacements visibles sont racontés, sans intériorité."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "Le test du témoin",
          "stepTheme": "Le test du témoin",
          "stepBadge": "Le test du témoin",
          "paragraphText": "Méthode : demande-toi si un témoin placé sur les lieux pourrait raconter exactement la même chose.\nSi oui, et si aucune pensée n'est connue, la focalisation est externe.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l06_focalisation_p02_q6",
            "type": "mcq",
            "prompt": "Le test qui confirme la focalisation externe est :",
            "options": [
              "Le narrateur connaît le passé de tous",
              "Un témoin présent sur les lieux pourrait raconter la même chose, sans aucune pensée connue",
              "Le texte est écrit à la troisième personne",
              "Le décor est décrit en détail"
            ],
            "correctAnswerIndex": 1,
            "explanation": "En focalisation externe, le savoir du narrateur se limite au visible : caractère et passé ne sont que supposés."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier le point de vue externe",
          "stepTheme": "Retenir : relier le point de vue externe",
          "stepBadge": "Retenir : relier le point de vue externe",
          "paragraphText": "Le narrateur externe ne raconte que ce qu'un témoin verrait.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l06_focalisation_p02_relier",
            "type": "match",
            "prompt": "Le point de vue externe : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Narrateur externe",
                "right": "Simple témoin de l'action"
              },
              {
                "left": "Caractère des personnages",
                "right": "Seulement des suppositions"
              },
              {
                "left": "Ses descriptions",
                "right": "Sommaires et superficielles"
              },
              {
                "left": "Test du témoin",
                "right": "Un témoin sur place dirait la même chose"
              }
            ],
            "explanation": "En focalisation externe, le narrateur ne voit que l'extérieur : il ne connaît ni les pensées ni le passé des personnages, et ne fait que des suppositions. Ses descriptions restent superficielles. Si un témoin sur place pouvait raconter la même chose, sans pensée rapportée, la focalisation est externe."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_a1_francais_pl_l06_focalisation_p02_q1",
          "type": "mcq",
          "prompt": "Dans le point de vue externe, le narrateur :",
          "options": [
            "Sait tout des personnages",
            "N'est qu'un témoin qui raconte ce qu'il voit",
            "Raconte ce que ressent un personnage de l'intérieur",
            "Intervient pour expliquer les pensées de tous"
          ],
          "correctAnswerIndex": 1,
          "explanation": "En focalisation externe, le narrateur est un simple témoin : il raconte ce qu'il voit, sans prendre part à l'action."
        },
        {
          "id": "terminale_a1_francais_pl_l06_focalisation_p02_q2",
          "type": "mcq",
          "prompt": "Sur le caractère des personnages, le narrateur externe peut seulement :",
          "options": [
            "Tout affirmer avec certitude",
            "Connaître leur passé en détail",
            "Lire leurs pensées",
            "Formuler des suppositions"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Le narrateur externe ne connaît pas les pensées : il ne peut que faire des suppositions sur le caractère et le passé des personnages."
        },
        {
          "id": "terminale_a1_francais_pl_l06_focalisation_p02_q3",
          "type": "mcq",
          "prompt": "Les descriptions en focalisation externe sont :",
          "options": [
            "Sommaires et superficielles",
            "Centrées sur les pensées intimes",
            "Toujours à la première personne",
            "Pleines d'indications sur l'avenir"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Le narrateur témoin ne connaît pas l'intérieur des personnages : ses descriptions sont sommaires et superficielles."
        },
        {
          "id": "terminale_a1_francais_pl_l06_focalisation_p02_q4",
          "type": "mcq",
          "prompt": "Au début de Bouvard et Pécuchet, Flaubert décrit longuement le boulevard, puis deux inconnus dont on lit les noms dans leurs coiffures. La focalisation reste externe car :",
          "options": [
            "Le narrateur connaît l'avenir des deux hommes",
            "Le narrateur ne révèle que ce qui se voit, jusqu'aux noms lus dans le chapeau et la casquette",
            "Le narrateur est l'un des deux hommes",
            "Le narrateur explique la psychologie des personnages"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Tout est vu de l'extérieur : gestes, décor et noms inscrits sur les coiffures, sans accès aux pensées."
        },
        {
          "id": "terminale_a1_francais_pl_l06_focalisation_p02_q5",
          "type": "mcq",
          "prompt": "Dans Bouvard et Pécuchet, Flaubert écrit : « Deux hommes parurent », l'un venant de la Bastille, l'autre du Jardin des Plantes, et ils s'asseyent sur le même banc. Cette arrivée est racontée :",
          "options": [
            "À travers les pensées de Bouvard",
            "À travers les souvenirs de Pécuchet",
            "De l'extérieur, comme le verrait un témoin de la scène",
            "Par un dialogue intérieur"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Paraître, venir, s'asseoir : seuls les déplacements visibles sont racontés, sans intériorité."
        },
        {
          "id": "terminale_a1_francais_pl_l06_focalisation_p02_q6",
          "type": "mcq",
          "prompt": "Le test qui confirme la focalisation externe est :",
          "options": [
            "Le narrateur connaît le passé de tous",
            "Un témoin présent sur les lieux pourrait raconter la même chose, sans aucune pensée connue",
            "Le texte est écrit à la troisième personne",
            "Le décor est décrit en détail"
          ],
          "correctAnswerIndex": 1,
          "explanation": "En focalisation externe, le savoir du narrateur se limite au visible : caractère et passé ne sont que supposés."
        },
        {
          "id": "terminale_a1_francais_pl_l06_focalisation_p02_relier",
          "type": "match",
          "prompt": "Le point de vue externe : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Narrateur externe",
              "right": "Simple témoin de l'action"
            },
            {
              "left": "Caractère des personnages",
              "right": "Seulement des suppositions"
            },
            {
              "left": "Ses descriptions",
              "right": "Sommaires et superficielles"
            },
            {
              "left": "Test du témoin",
              "right": "Un témoin sur place dirait la même chose"
            }
          ],
          "explanation": "En focalisation externe, le narrateur ne voit que l'extérieur : il ne connaît ni les pensées ni le passé des personnages, et ne fait que des suppositions. Ses descriptions restent superficielles. Si un témoin sur place pouvait raconter la même chose, sans pensée rapportée, la focalisation est externe."
        }
      ]
    },
    {
      "id": "terminale_a1_francais_pl_l06_focalisation_p03",
      "order": 3,
      "title": "Le point de vue interne",
      "summary": "Reconnaître le narrateur qui ne raconte que ce que voit et ressent un personnage.",
      "conceptExplanation": "Dans le point de vue interne, le narrateur ne raconte que ce que voit et ressent un personnage. Il est en mesure d'évoquer les sensations (visuelles, auditives, etc.), les réactions et les pensées du personnage, en utilisant des champs lexicaux révélateurs et en choisissant un lexique à connotation péjorative ou méliorative.\nCe point de vue est celui des narrations à la première personne (je) ou à la deuxième personne (tu), mais on le trouve aussi dans celles à la troisième personne (il).\nUn extrait de L'Education sentimentale de Flaubert (1869) illustre ce point de vue : Frédéric, en face, distinguait l'ombre des cils de la femme, entendait le médaillon sonner contre l'assiette et remarquait que les autres convives ne semblaient pas la remarquer ; tout est perçu à travers son regard et ses sensations.",
      "keyRule": "Focalisation interne : tout passe par le regard, les sensations et les pensées d'un seul personnage, en je, en tu ou en il.",
      "formulas": [],
      "workedExample": {
        "title": "Le regard de Frédéric",
        "statement": "Dans un repas de L'Education sentimentale de Flaubert, « Frédéric, en face, distinguait l'ombre de ses cils », entend son médaillon sonner contre l'assiette et remarque que les autres convives ne semblent pas la voir. Pourquoi la focalisation est-elle interne ?",
        "methodSteps": [
          "Le passage commence par la position de Frédéric : en face, il distinguait l'ombre de ses cils.",
          "Les détails retenus sont ceux qu'il perçoit : les lèvres dans le verre, la croûte cassée entre les doigts, le médaillon qui sonne contre l'assiette.",
          "Le narrateur note même ce que Frédéric remarque chez les autres : ils n'avaient pas l'air de la remarquer.",
          "Tout est donc filtré par la perception d'un seul personnage : focalisation interne."
        ],
        "conclusion": "Le lecteur ne voit et n'entend que ce que Frédéric voit et entend : point de vue interne."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Le point de vue interne",
          "stepTheme": "Le point de vue interne",
          "stepBadge": "Le point de vue interne",
          "paragraphText": "• Point de vue interne : le narrateur ne raconte que ce que voit et ressent un personnage.\nIl peut évoquer ses sensations, ses réactions et ses pensées.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l06_focalisation_p03_q1",
            "type": "mcq",
            "prompt": "Dans le point de vue interne, le narrateur raconte :",
            "options": [
              "Tout ce que savent tous les personnages",
              "Uniquement ce qui se voit de l'extérieur",
              "Ce que voit et ressent un personnage",
              "Les événements sans aucun personnage"
            ],
            "correctAnswerIndex": 2,
            "explanation": "En focalisation interne, le récit se limite à ce que voit et ressent un personnage."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Sensations et lexique connoté",
          "stepTheme": "Sensations et lexique connoté",
          "stepBadge": "Sensations et lexique connoté",
          "paragraphText": "Le narrateur interne évoque les sensations visuelles, auditives, etc., les réactions et les pensées du personnage.\nIl utilise pour cela des champs lexicaux révélateurs et un lexique à connotation péjorative ou méliorative.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l06_focalisation_p03_q2",
            "type": "mcq",
            "prompt": "Pour rendre le point de vue interne, le narrateur s'appuie notamment sur :",
            "options": [
              "Les sensations du personnage et un lexique à connotation péjorative ou méliorative",
              "Les dates de naissance de tous les personnages",
              "L'ignorance totale du personnage",
              "Les interventions sur l'avenir de l'action"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Sensations, réactions, pensées, champs lexicaux révélateurs et mots connotés traduisent le point de vue d'un personnage."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Je, tu ou il",
          "stepTheme": "Je, tu ou il",
          "stepBadge": "Je, tu ou il",
          "paragraphText": "Le point de vue interne est celui des narrations à la première personne (je) ou à la deuxième personne (tu).\nMais on le trouve aussi dans les narrations à la troisième personne (il), comme dans L'Education sentimentale, avec Frédéric.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l06_focalisation_p03_q3",
            "type": "mcq",
            "prompt": "Le point de vue interne se trouve :",
            "options": [
              "Uniquement dans les récits en je",
              "En je et en tu, mais aussi en il",
              "Uniquement dans les dialogues",
              "Jamais dans un roman à la troisième personne"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le point de vue interne existe en je et en tu, mais aussi en il."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Troisième personne ne veut pas dire omniscient",
          "stepTheme": "Troisième personne ne veut pas dire omniscient",
          "stepBadge": "Troisième personne ne veut pas dire omniscient",
          "paragraphText": "Piège : un extrait de L'Education sentimentale est à la troisième personne, avec le personnage nommé Frédéric.\nPourtant la focalisation est interne, car le lecteur ne perçoit la scène qu'à travers son regard et ses sensations, et non avec le savoir total d'un narrateur omniscient.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l06_focalisation_p03_q4",
            "type": "mcq",
            "prompt": "Dans un extrait de L'Education sentimentale, écrit à la troisième personne, on lit : « Frédéric, en face, distinguait l'ombre de ses cils ». Ce passage est en focalisation interne parce que :",
            "options": [
              "Le narrateur connaît l'avenir de tous les convives",
              "Le narrateur explique le passé de chaque convive",
              "Le narrateur intervient à chaque phrase",
              "Le lecteur ne perçoit la scène qu'à travers le regard et les sensations de Frédéric"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Un seul personnage filtre la perception, même à la troisième personne : c'est la focalisation interne."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Le médaillon qui sonne",
          "stepTheme": "Le médaillon qui sonne",
          "stepBadge": "Le médaillon qui sonne",
          "paragraphText": "Exemple tiré de L'Education sentimentale : le médaillon de lapis-lazuli, attaché par une chaînette d'or au poignet de la femme, sonnait de temps à autre contre l'assiette.\nCe détail sonore n'est retenu que parce que Frédéric l'entend : c'est une sensation auditive du personnage.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l06_focalisation_p03_q5",
            "type": "mcq",
            "prompt": "Dans L'Education sentimentale, Frédéric, assis en face d'elle, entend le médaillon de la femme sonner de temps à autre contre l'assiette. Ce détail relève :",
            "options": [
              "D'une sensation auditive perçue par Frédéric",
              "D'un savoir omniscient sur l'avenir",
              "D'une description sommaire de témoin",
              "D'une supposition sur le caractère"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Le son du médaillon est perçu par Frédéric : c'est une sensation auditive du personnage focal."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "Chercher le personnage filtre",
          "stepTheme": "Chercher le personnage filtre",
          "stepBadge": "Chercher le personnage filtre",
          "paragraphText": "Méthode : repère le personnage par les yeux duquel la scène est vue.\nSi les sensations, les réactions et les pensées sont les siennes seules, la focalisation est interne.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l06_focalisation_p03_q6",
            "type": "mcq",
            "prompt": "Pour identifier une focalisation interne, il faut repérer :",
            "options": [
              "Le personnage dont le regard et les sensations filtrent le récit",
              "Le nombre de personnages présents",
              "La longueur des descriptions",
              "La présence d'un dialogue"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Le point de vue interne se reconnaît au personnage unique qui voit, ressent et pense dans le passage."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier le point de vue interne",
          "stepTheme": "Retenir : relier le point de vue interne",
          "stepBadge": "Retenir : relier le point de vue interne",
          "paragraphText": "En focalisation interne, tout passe par un seul personnage.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l06_focalisation_p03_relier",
            "type": "match",
            "prompt": "Le point de vue interne : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Point de vue interne",
                "right": "Le regard d'un seul personnage"
              },
              {
                "left": "Personnes possibles du récit",
                "right": "« je », « tu » ou « il »"
              },
              {
                "left": "Frédéric dans « L'Éducation sentimentale »",
                "right": "Interne, malgré la troisième personne"
              },
              {
                "left": "Lexique du narrateur interne",
                "right": "Connoté, riche en sensations"
              }
            ],
            "explanation": "En focalisation interne, on voit et ressent avec un personnage : ses sensations, ses réactions, ses pensées, dans un lexique connoté. Le récit peut être en « je », en « tu » ou en « il » : l'extrait de « L'Éducation sentimentale » est à la troisième personne mais filtré par Frédéric."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_a1_francais_pl_l06_focalisation_p03_q1",
          "type": "mcq",
          "prompt": "Dans le point de vue interne, le narrateur raconte :",
          "options": [
            "Tout ce que savent tous les personnages",
            "Uniquement ce qui se voit de l'extérieur",
            "Ce que voit et ressent un personnage",
            "Les événements sans aucun personnage"
          ],
          "correctAnswerIndex": 2,
          "explanation": "En focalisation interne, le récit se limite à ce que voit et ressent un personnage."
        },
        {
          "id": "terminale_a1_francais_pl_l06_focalisation_p03_q2",
          "type": "mcq",
          "prompt": "Pour rendre le point de vue interne, le narrateur s'appuie notamment sur :",
          "options": [
            "Les sensations du personnage et un lexique à connotation péjorative ou méliorative",
            "Les dates de naissance de tous les personnages",
            "L'ignorance totale du personnage",
            "Les interventions sur l'avenir de l'action"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Sensations, réactions, pensées, champs lexicaux révélateurs et mots connotés traduisent le point de vue d'un personnage."
        },
        {
          "id": "terminale_a1_francais_pl_l06_focalisation_p03_q3",
          "type": "mcq",
          "prompt": "Le point de vue interne se trouve :",
          "options": [
            "Uniquement dans les récits en je",
            "En je et en tu, mais aussi en il",
            "Uniquement dans les dialogues",
            "Jamais dans un roman à la troisième personne"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le point de vue interne existe en je et en tu, mais aussi en il."
        },
        {
          "id": "terminale_a1_francais_pl_l06_focalisation_p03_q4",
          "type": "mcq",
          "prompt": "Dans un extrait de L'Education sentimentale, écrit à la troisième personne, on lit : « Frédéric, en face, distinguait l'ombre de ses cils ». Ce passage est en focalisation interne parce que :",
          "options": [
            "Le narrateur connaît l'avenir de tous les convives",
            "Le narrateur explique le passé de chaque convive",
            "Le narrateur intervient à chaque phrase",
            "Le lecteur ne perçoit la scène qu'à travers le regard et les sensations de Frédéric"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Un seul personnage filtre la perception, même à la troisième personne : c'est la focalisation interne."
        },
        {
          "id": "terminale_a1_francais_pl_l06_focalisation_p03_q5",
          "type": "mcq",
          "prompt": "Dans L'Education sentimentale, Frédéric, assis en face d'elle, entend le médaillon de la femme sonner de temps à autre contre l'assiette. Ce détail relève :",
          "options": [
            "D'une sensation auditive perçue par Frédéric",
            "D'un savoir omniscient sur l'avenir",
            "D'une description sommaire de témoin",
            "D'une supposition sur le caractère"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Le son du médaillon est perçu par Frédéric : c'est une sensation auditive du personnage focal."
        },
        {
          "id": "terminale_a1_francais_pl_l06_focalisation_p03_q6",
          "type": "mcq",
          "prompt": "Pour identifier une focalisation interne, il faut repérer :",
          "options": [
            "Le personnage dont le regard et les sensations filtrent le récit",
            "Le nombre de personnages présents",
            "La longueur des descriptions",
            "La présence d'un dialogue"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Le point de vue interne se reconnaît au personnage unique qui voit, ressent et pense dans le passage."
        },
        {
          "id": "terminale_a1_francais_pl_l06_focalisation_p03_relier",
          "type": "match",
          "prompt": "Le point de vue interne : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Point de vue interne",
              "right": "Le regard d'un seul personnage"
            },
            {
              "left": "Personnes possibles du récit",
              "right": "« je », « tu » ou « il »"
            },
            {
              "left": "Frédéric dans « L'Éducation sentimentale »",
              "right": "Interne, malgré la troisième personne"
            },
            {
              "left": "Lexique du narrateur interne",
              "right": "Connoté, riche en sensations"
            }
          ],
          "explanation": "En focalisation interne, on voit et ressent avec un personnage : ses sensations, ses réactions, ses pensées, dans un lexique connoté. Le récit peut être en « je », en « tu » ou en « il » : l'extrait de « L'Éducation sentimentale » est à la troisième personne mais filtré par Frédéric."
        }
      ]
    },
    {
      "id": "terminale_a1_francais_pl_l06_focalisation_p04",
      "order": 4,
      "title": "Comparer et identifier les focalisations en contexte",
      "summary": "Distinguer focalisation zéro, externe et interne dans trois extraits.",
      "conceptExplanation": "Voici trois extraits et la méthode complète. Extrait de Louis Lambert de Balzac : focalisation zéro, car le narrateur sait tout de Louis Lambert, sa date et son lieu de naissance et l'intention de son père de faire de lui son successeur. Extrait du Chef-d'oeuvre inconnu de Balzac : focalisation externe, car le narrateur décrit sans précision ce qu'il voit, un homme au vêtement mince qui se promène devant la porte d'une maison par une froide matinée de décembre. Extrait de La Chartreuse de Parme de Stendhal : focalisation interne, car le narrateur partage le regard de Fabrice, dont le regard plonge sur les jardins et la cour du château de son père, et dont les sentiments changent à l'idée de ce père arrivant aux bornes de la vie.\nComparer les trois focalisations revient donc à mesurer le savoir du narrateur : total en focalisation zéro, limité au visible en externe, limité à un personnage en interne.",
      "keyRule": "Question clé pour trancher : que sait le narrateur ? Tout : zéro ; seulement le visible : externe ; ce qu'un personnage perçoit : interne.",
      "formulas": [],
      "workedExample": {
        "title": "Fabrice et le château de son père",
        "statement": "Dans un extrait de La Chartreuse de Parme de Stendhal, Fabrice, en haut d'un clocher, « s'aperçut de sa grande hauteur » : son regard plonge sur les jardins et la cour du château de son père, et ses sentiments changent à l'idée de ce père arrivé aux bornes de la vie. Identifie la focalisation et justifie-la.",
        "methodSteps": [
          "Fabrice s'aperçoit de la grande hauteur où il se trouve : la perception part du personnage.",
          "Son regard plonge sur les jardins et sur la cour intérieure du château de son père.",
          "Le narrateur accède à ses sentiments : l'idée de ce père changeait tous ses sentiments.",
          "Le lecteur partage donc le regard et l'intériorité de Fabrice : c'est une focalisation interne."
        ],
        "conclusion": "Regard et sentiments de Fabrice partagés par le narrateur : focalisation interne."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "exemple",
          "stepTitle": "Louis Lambert, focalisation zéro",
          "stepTheme": "Louis Lambert, focalisation zéro",
          "stepBadge": "Louis Lambert, focalisation zéro",
          "paragraphText": "Un extrait de Louis Lambert de Balzac est en focalisation zéro.\nLe narrateur y sait tout du personnage : date et lieu de naissance, et l'intention de son père de faire de lui son successeur.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l06_focalisation_p04_q1",
            "type": "mcq",
            "prompt": "Un extrait de Louis Lambert de Balzac donne la date et le lieu de naissance du héros, ainsi que l'intention de son père de faire de lui son successeur. Il est en focalisation zéro parce que le narrateur :",
            "options": [
              "Décrit sans précision ce qu'il voit",
              "Partage le regard de Fabrice",
              "Sait tout de Louis Lambert, y compris l'intention de son père",
              "Ignore la naissance du personnage"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le narrateur sait tout de Louis Lambert : date et lieu de naissance, et projet de son père."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "Le Chef-d'oeuvre inconnu, focalisation externe",
          "stepTheme": "Le Chef-d'oeuvre inconnu, focalisation externe",
          "stepBadge": "Le Chef-d'oeuvre inconnu, focalisation externe",
          "paragraphText": "Un extrait du Chef-d'oeuvre inconnu de Balzac est en focalisation externe.\nLe narrateur y décrit sans précision ce qu'il voit : un homme au vêtement très mince se promenant devant la porte d'une maison.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l06_focalisation_p04_q2",
            "type": "mcq",
            "prompt": "Au début du Chef-d'oeuvre inconnu de Balzac, le narrateur montre, par une froide matinée de décembre, « un jeune homme dont le vêtement était de très mince apparence » qui se promène devant la porte d'une maison, sans dire qui il est. Ce passage est en focalisation externe parce que le narrateur :",
            "options": [
              "Connaît les pensées de l'homme",
              "Décrit sans précision ce qu'il voit",
              "Raconte à la place de l'homme",
              "Connaît l'avenir de l'homme"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Description extérieure et sans précision : c'est le regard d'un témoin limité au visible."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "Mesurer le savoir du narrateur",
          "stepTheme": "Mesurer le savoir du narrateur",
          "stepBadge": "Mesurer le savoir du narrateur",
          "paragraphText": "Les trois focalisations se distinguent par l'étendue du savoir du narrateur.\nTotal en focalisation zéro, limité au visible en externe, limité à la perception d'un personnage en interne.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l06_focalisation_p04_q3",
            "type": "mcq",
            "prompt": "Le critère qui distingue les trois focalisations est :",
            "options": [
              "La longueur du texte",
              "Le nombre de dialogues",
              "L'étendue du savoir du narrateur",
              "L'époque de publication"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Savoir total, savoir du témoin ou savoir d'un personnage : c'est l'étendue du savoir du narrateur qui distingue les focalisations."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Le même auteur, trois focalisations",
          "stepTheme": "Le même auteur, trois focalisations",
          "stepBadge": "Le même auteur, trois focalisations",
          "paragraphText": "Piège : Balzac a écrit Louis Lambert, en focalisation zéro, et Le Chef-d'oeuvre inconnu, en focalisation externe, ainsi que Modeste Mignon.\nLa focalisation ne dépend donc pas de l'auteur, mais du choix de narration dans chaque passage.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l06_focalisation_p04_q4",
            "type": "mcq",
            "prompt": "Balzac écrit Louis Lambert en focalisation zéro et Le Chef-d'oeuvre inconnu en focalisation externe. Cela montre que la focalisation dépend :",
            "options": [
              "Uniquement de l'auteur",
              "Du choix de narration dans le passage étudié",
              "Du siècle de publication",
              "Du titre du roman"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Balzac illustre à lui seul la focalisation zéro et la focalisation externe : c'est un choix de narration, passage par passage."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "methode",
          "stepTitle": "Justifier par un indice précis",
          "stepTheme": "Justifier par un indice précis",
          "stepBadge": "Justifier par un indice précis",
          "paragraphText": "Méthode : identifier la focalisation puis justifier par un indice du texte.\nNaissance et intention connues pour la zéro, description sans précision pour l'externe, regard partagé pour l'interne.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l06_focalisation_p04_q5",
            "type": "mcq",
            "prompt": "Une justification correcte de focalisation doit s'appuyer sur :",
            "options": [
              "Une impression générale sans indice",
              "Le nom de l'auteur seulement",
              "Un indice précis du texte, comme un savoir, une description ou un regard partagé",
              "La longueur du passage"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Chaque réponse se justifie par un élément précis du texte : un savoir, une description ou un regard partagé."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Le regard de Fabrice",
          "stepTheme": "Le regard de Fabrice",
          "stepBadge": "Le regard de Fabrice",
          "paragraphText": "Exemple tiré de La Chartreuse de Parme de Stendhal : Fabrice s'aperçut de sa grande hauteur et son regard plongeait sur les jardins.\nLa focalisation est interne : le narrateur partage le regard de Fabrice.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l06_focalisation_p04_q6",
            "type": "mcq",
            "prompt": "Dans La Chartreuse de Parme, Stendhal écrit que Fabrice « s'aperçut de sa grande hauteur » et que son regard « plongeait » sur les jardins du château de son père. Dans ce passage, le narrateur :",
            "options": [
              "Sait tout de tous les personnages",
              "Décrit sans précision ce qu'il voit",
              "Reste un simple témoin extérieur",
              "Partage le regard de Fabrice"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Le narrateur voit par les yeux de Fabrice : c'est une focalisation interne."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les focalisations en contexte",
          "stepTheme": "Retenir : relier les focalisations en contexte",
          "stepBadge": "Retenir : relier les focalisations en contexte",
          "paragraphText": "Pour trancher, on mesure ce que sait le narrateur.\nAvant de continuer, vérifie que tu sais relier chaque extrait à sa focalisation, de tête.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l06_focalisation_p04_relier",
            "type": "match",
            "prompt": "Comparer les focalisations : relie chaque extrait ou question à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Extrait de « Louis Lambert »",
                "right": "Focalisation zéro"
              },
              {
                "left": "Extrait du « Chef-d'œuvre inconnu »",
                "right": "Focalisation externe"
              },
              {
                "left": "Le regard plongeant de Fabrice",
                "right": "Focalisation interne"
              },
              {
                "left": "Question clé pour trancher",
                "right": "Que sait le narrateur ?"
              }
            ],
            "explanation": "Que sait le narrateur ? Tout : focalisation zéro, comme dans « Louis Lambert ». Seulement le visible : externe, comme dans « Le Chef-d'œuvre inconnu ». Ce que perçoit un personnage : interne, comme le regard de Fabrice dans « La Chartreuse de Parme ». Un même auteur peut employer les trois."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_a1_francais_pl_l06_focalisation_p04_q1",
          "type": "mcq",
          "prompt": "Un extrait de Louis Lambert de Balzac donne la date et le lieu de naissance du héros, ainsi que l'intention de son père de faire de lui son successeur. Il est en focalisation zéro parce que le narrateur :",
          "options": [
            "Décrit sans précision ce qu'il voit",
            "Partage le regard de Fabrice",
            "Sait tout de Louis Lambert, y compris l'intention de son père",
            "Ignore la naissance du personnage"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le narrateur sait tout de Louis Lambert : date et lieu de naissance, et projet de son père."
        },
        {
          "id": "terminale_a1_francais_pl_l06_focalisation_p04_q2",
          "type": "mcq",
          "prompt": "Au début du Chef-d'oeuvre inconnu de Balzac, le narrateur montre, par une froide matinée de décembre, « un jeune homme dont le vêtement était de très mince apparence » qui se promène devant la porte d'une maison, sans dire qui il est. Ce passage est en focalisation externe parce que le narrateur :",
          "options": [
            "Connaît les pensées de l'homme",
            "Décrit sans précision ce qu'il voit",
            "Raconte à la place de l'homme",
            "Connaît l'avenir de l'homme"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Description extérieure et sans précision : c'est le regard d'un témoin limité au visible."
        },
        {
          "id": "terminale_a1_francais_pl_l06_focalisation_p04_q3",
          "type": "mcq",
          "prompt": "Le critère qui distingue les trois focalisations est :",
          "options": [
            "La longueur du texte",
            "Le nombre de dialogues",
            "L'étendue du savoir du narrateur",
            "L'époque de publication"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Savoir total, savoir du témoin ou savoir d'un personnage : c'est l'étendue du savoir du narrateur qui distingue les focalisations."
        },
        {
          "id": "terminale_a1_francais_pl_l06_focalisation_p04_q4",
          "type": "mcq",
          "prompt": "Balzac écrit Louis Lambert en focalisation zéro et Le Chef-d'oeuvre inconnu en focalisation externe. Cela montre que la focalisation dépend :",
          "options": [
            "Uniquement de l'auteur",
            "Du choix de narration dans le passage étudié",
            "Du siècle de publication",
            "Du titre du roman"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Balzac illustre à lui seul la focalisation zéro et la focalisation externe : c'est un choix de narration, passage par passage."
        },
        {
          "id": "terminale_a1_francais_pl_l06_focalisation_p04_q5",
          "type": "mcq",
          "prompt": "Une justification correcte de focalisation doit s'appuyer sur :",
          "options": [
            "Une impression générale sans indice",
            "Le nom de l'auteur seulement",
            "Un indice précis du texte, comme un savoir, une description ou un regard partagé",
            "La longueur du passage"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Chaque réponse se justifie par un élément précis du texte : un savoir, une description ou un regard partagé."
        },
        {
          "id": "terminale_a1_francais_pl_l06_focalisation_p04_q6",
          "type": "mcq",
          "prompt": "Dans La Chartreuse de Parme, Stendhal écrit que Fabrice « s'aperçut de sa grande hauteur » et que son regard « plongeait » sur les jardins du château de son père. Dans ce passage, le narrateur :",
          "options": [
            "Sait tout de tous les personnages",
            "Décrit sans précision ce qu'il voit",
            "Reste un simple témoin extérieur",
            "Partage le regard de Fabrice"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Le narrateur voit par les yeux de Fabrice : c'est une focalisation interne."
        },
        {
          "id": "terminale_a1_francais_pl_l06_focalisation_p04_relier",
          "type": "match",
          "prompt": "Comparer les focalisations : relie chaque extrait ou question à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Extrait de « Louis Lambert »",
              "right": "Focalisation zéro"
            },
            {
              "left": "Extrait du « Chef-d'œuvre inconnu »",
              "right": "Focalisation externe"
            },
            {
              "left": "Le regard plongeant de Fabrice",
              "right": "Focalisation interne"
            },
            {
              "left": "Question clé pour trancher",
              "right": "Que sait le narrateur ?"
            }
          ],
          "explanation": "Que sait le narrateur ? Tout : focalisation zéro, comme dans « Louis Lambert ». Seulement le visible : externe, comme dans « Le Chef-d'œuvre inconnu ». Ce que perçoit un personnage : interne, comme le regard de Fabrice dans « La Chartreuse de Parme ». Un même auteur peut employer les trois."
        }
      ]
    }
  ]
};
