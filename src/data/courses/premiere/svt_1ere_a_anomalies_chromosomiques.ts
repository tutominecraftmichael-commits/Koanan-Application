import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Leçon 3 : Les anomalies chromosomiques » (format v2 : mini-leçons de 5 à 8 étapes).
// Source : https://lyc.ecole-ci.org/course/view.php?id=897
export const SVT_1ERE_A_L03_ANOMALIES_CHROMOSOMIQUES: CurriculumChapter = {
  "id": "premiere_a1_svt_l03_anomalies_chromosomiques",
  "subjectId": "svt",
  "gradeLevel": "premiere_a1",
  "alsoForGrades": [
    "premiere_a2"
  ],
  "order": 3,
  "title": "Leçon 3 : Les anomalies chromosomiques",
  "summary": "Trois chromosomes 21 au lieu de deux provoquent le syndrome de Down : les anomalies chromosomiques, de nombre ou de structure, naissent d'accidents de la méiose et se transmettent à l'œuf lors de la fécondation.",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=897",
  "points": [
    {
      "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p01",
      "order": 1,
      "title": "Le caryotype normal : 46 chromosomes, autosomes et gonosomes",
      "summary": "Définir le caryotype, distinguer les 22 paires d'autosomes de la paire de gonosomes et écrire les formules chromosomiques de l'homme et de la femme.",
      "conceptExplanation": "Le caryotype est l'ensemble des chromosomes d'un individu disposés sur une surface plane par paire et par ordre décroissant.\nOn compte au total 46 chromosomes chez l'Homme, présents par paire. La comparaison des caryotypes montre que 22 paires sont identiques dans les deux sexes : ce sont les autosomes. La différence réside au niveau de la 23e paire, qui différencie le sexe : XY chez l'homme et XX chez la femme ; ce sont les chromosomes sexuels, gonosomes ou hétérochromosomes.\nLa formule chromosomique chez l'homme est donc 44 autosomes + XY et chez la femme 44 autosomes + XX.\nTout changement dans ces nombres (augmentation ou baisse) ou dans la structure (perte d'un fragment de chromosome) engendre une maladie plus ou moins grave chez le sujet.",
      "keyRule": "46 chromosomes = 44 autosomes + 2 gonosomes : XX chez la femme, XY chez l'homme.",
      "formulas": [],
      "workedExample": {
        "title": "Répondre vrai ou faux sur le caryotype et les anomalies",
        "statement": "Juge chacune de ces 5 affirmations : 1) le caryotype est l'ensemble des chromosomes représentés sur une surface ; 2) le mongolisme est dû à 3 chromosomes 21 ; 3) le syndrome de Turner serait dû à l'absence d'un chromosome Y ; 4) les gonosomes seraient les chromosomes identiques dans les deux sexes ; 5) la formule d'un homme sain serait 44 + XYY.",
        "methodSteps": [
          "Vrai pour la définition du caryotype et pour les 3 chromosomes 21 du mongolisme.",
          "Faux pour Turner (c'est la présence d'un seul X, XO), faux pour les gonosomes (ce sont les chromosomes sexuels, différents chez l'homme), faux pour 44 + XYY."
        ],
        "conclusion": "Réponses : 1 vrai, 2 vrai, 3 faux (Turner = un seul chromosome X, XO), 4 faux (les gonosomes sont les chromosomes sexuels, différents selon le sexe : XX ou XY), 5 faux (un homme sain est 44 + XY)."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Le caryotype",
          "stepTheme": "Le caryotype",
          "stepBadge": "Le caryotype",
          "paragraphText": "• Caryotype : ensemble des chromosomes d'un individu disposés sur une surface plane par paire et par ordre décroissant.\nLe caryotype d'un homme sain et celui d'une femme saine montrent chacun 22 paires d'autosomes identiques et une paire de chromosomes sexuels : XX chez la femme, XY chez l'homme.",
          "exercise": {
            "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p01_q1",
            "type": "mcq",
            "prompt": "Le caryotype est :",
            "options": [
              "L'ensemble des gènes d'un individu",
              "Uniquement la 23e paire de chromosomes",
              "L'ensemble des chromosomes d'un individu disposés par paire et par ordre décroissant",
              "Le nombre de gamètes produits"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le caryotype range tous les chromosomes d'une cellule par paires, de la plus grande à la plus petite : ce n'est ni une liste de gènes ni une seule paire."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "46 chromosomes en 23 paires",
          "stepTheme": "46 chromosomes en 23 paires",
          "stepBadge": "46 chromosomes en 23 paires",
          "paragraphText": "On compte au total 46 chromosomes chez l'Homme, présents par paire.\nCela fait 23 paires : 22 paires d'autosomes et 1 paire de chromosomes sexuels.",
          "exercise": {
            "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p01_q2",
            "type": "mcq",
            "prompt": "Le caryotype humain normal contient :",
            "options": [
              "46 chromosomes, soit 23 paires",
              "23 chromosomes au total",
              "44 chromosomes au total",
              "47 chromosomes"
            ],
            "correctAnswerIndex": 0,
            "explanation": "46 chromosomes groupés par deux donnent 46 ÷ 2 = 23 paires (22 paires d'autosomes + la paire sexuelle)."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "Les autosomes",
          "stepTheme": "Les autosomes",
          "stepBadge": "Les autosomes",
          "paragraphText": "Les 22 paires identiques dans les deux sexes sont appelées les autosomes.\nCe sont les chromosomes non sexuels, au nombre de 44.",
          "exercise": {
            "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p01_q3",
            "type": "mcq",
            "prompt": "Les autosomes sont :",
            "options": [
              "La 23e paire qui différencie le sexe",
              "Uniquement les chromosomes 21",
              "Les chromosomes des gamètes uniquement",
              "Les 22 paires identiques dans les deux sexes"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Explication de la partie I."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "definition",
          "stepTitle": "Les gonosomes ou hétérochromosomes",
          "stepTheme": "Les gonosomes ou hétérochromosomes",
          "stepBadge": "Les gonosomes ou hétérochromosomes",
          "paragraphText": "La 23e paire permet de différencier le sexe.\nElle est appelée paire de chromosomes sexuels, de gonosomes ou d'hétérochromosomes : XY chez l'homme, XX chez la femme.",
          "exercise": {
            "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p01_q4",
            "type": "mcq",
            "prompt": "La 23e paire de chromosomes est appelée :",
            "options": [
              "Autosomes",
              "Gonosomes ou hétérochromosomes",
              "Bivalent",
              "Chromatides"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Explication de la partie I."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "Les formules chromosomiques normales",
          "stepTheme": "Les formules chromosomiques normales",
          "stepBadge": "Les formules chromosomiques normales",
          "paragraphText": "La formule chromosomique chez l'homme est 44 autosomes + XY.\nChez la femme, elle est 44 autosomes + XX.",
          "exercise": {
            "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p01_q5",
            "type": "mcq",
            "prompt": "La formule chromosomique d'une femme saine est :",
            "options": [
              "44 autosomes + XY",
              "44 autosomes + XX",
              "45 autosomes + X",
              "44 autosomes + XYY"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Explication de la partie I de la leçon."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Un homme sain n'est pas XYY",
          "stepTheme": "Un homme sain n'est pas XYY",
          "stepBadge": "Un homme sain n'est pas XYY",
          "paragraphText": "Piège classique : proposer 44 + XYY comme formule d'un homme sain est faux.\nUn homme sain a la formule 44 + XY. La garniture 44 ; XYY, avec un chromosome Y en trop, est une anomalie surnommée « chromosomes du crime ».",
          "exercise": {
            "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p01_q6",
            "type": "mcq",
            "prompt": "La garniture 44 + XYY correspond à :",
            "options": [
              "Un homme sain",
              "Une femme saine",
              "Un gamète normal",
              "Une anomalie chromosomique (2 chromosomes Y)"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Un homme sain possède un seul chromosome Y (44 + XY). Avec deux chromosomes Y (44 + XYY), il y a un chromosome en trop : c'est une anomalie chromosomique."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier le caryotype humain normal",
          "stepTheme": "Retenir : relier le caryotype humain normal",
          "stepBadge": "Retenir : relier le caryotype humain normal",
          "paragraphText": "Une seule paire de chromosomes distingue l'homme de la femme.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p01_relier",
            "type": "match",
            "prompt": "Le caryotype humain normal : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Autosomes",
                "right": "22 paires identiques dans les deux sexes"
              },
              {
                "left": "Gonosomes",
                "right": "La 23e paire, qui détermine le sexe"
              },
              {
                "left": "Formule d'un homme sain",
                "right": "44 autosomes + XY"
              },
              {
                "left": "Formule d'une femme saine",
                "right": "44 autosomes + XX"
              }
            ],
            "explanation": "L'être humain a 46 chromosomes, soit 23 paires : 22 paires d'autosomes, identiques dans les deux sexes, et une paire de gonosomes (chromosomes sexuels). La formule est 44 + XY chez l'homme et 44 + XX chez la femme ; 44 + XYY n'est pas une formule normale."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p01_q1",
          "type": "mcq",
          "prompt": "Le caryotype est :",
          "options": [
            "L'ensemble des gènes d'un individu",
            "Uniquement la 23e paire de chromosomes",
            "L'ensemble des chromosomes d'un individu disposés par paire et par ordre décroissant",
            "Le nombre de gamètes produits"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le caryotype range tous les chromosomes d'une cellule par paires, de la plus grande à la plus petite : ce n'est ni une liste de gènes ni une seule paire."
        },
        {
          "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p01_q2",
          "type": "mcq",
          "prompt": "Le caryotype humain normal contient :",
          "options": [
            "46 chromosomes, soit 23 paires",
            "23 chromosomes au total",
            "44 chromosomes au total",
            "47 chromosomes"
          ],
          "correctAnswerIndex": 0,
          "explanation": "46 chromosomes groupés par deux donnent 46 ÷ 2 = 23 paires (22 paires d'autosomes + la paire sexuelle)."
        },
        {
          "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p01_q3",
          "type": "mcq",
          "prompt": "Les autosomes sont :",
          "options": [
            "La 23e paire qui différencie le sexe",
            "Uniquement les chromosomes 21",
            "Les chromosomes des gamètes uniquement",
            "Les 22 paires identiques dans les deux sexes"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Explication de la partie I."
        },
        {
          "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p01_q4",
          "type": "mcq",
          "prompt": "La 23e paire de chromosomes est appelée :",
          "options": [
            "Autosomes",
            "Gonosomes ou hétérochromosomes",
            "Bivalent",
            "Chromatides"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Explication de la partie I."
        },
        {
          "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p01_q5",
          "type": "mcq",
          "prompt": "La formule chromosomique d'une femme saine est :",
          "options": [
            "44 autosomes + XY",
            "44 autosomes + XX",
            "45 autosomes + X",
            "44 autosomes + XYY"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Explication de la partie I de la leçon."
        },
        {
          "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p01_q6",
          "type": "mcq",
          "prompt": "La garniture 44 + XYY correspond à :",
          "options": [
            "Un homme sain",
            "Une femme saine",
            "Un gamète normal",
            "Une anomalie chromosomique (2 chromosomes Y)"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Un homme sain possède un seul chromosome Y (44 + XY). Avec deux chromosomes Y (44 + XYY), il y a un chromosome en trop : c'est une anomalie chromosomique."
        },
        {
          "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p01_relier",
          "type": "match",
          "prompt": "Le caryotype humain normal : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Autosomes",
              "right": "22 paires identiques dans les deux sexes"
            },
            {
              "left": "Gonosomes",
              "right": "La 23e paire, qui détermine le sexe"
            },
            {
              "left": "Formule d'un homme sain",
              "right": "44 autosomes + XY"
            },
            {
              "left": "Formule d'une femme saine",
              "right": "44 autosomes + XX"
            }
          ],
          "explanation": "L'être humain a 46 chromosomes, soit 23 paires : 22 paires d'autosomes, identiques dans les deux sexes, et une paire de gonosomes (chromosomes sexuels). La formule est 44 + XY chez l'homme et 44 + XX chez la femme ; 44 + XYY n'est pas une formule normale."
        }
      ]
    },
    {
      "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p02",
      "order": 2,
      "title": "Le tableau des maladies liées aux anomalies chromosomiques",
      "summary": "Associer chaque anomalie à sa garniture chromosomique et à sa maladie : Down, Turner, XYY et cri du chat, sans oublier Klinefelter.",
      "conceptExplanation": "On relie chaque anomalie à la garniture chromosomique et au nom de la maladie.\nTrois chromosomes 21 donnent une garniture de 47 chromosomes dont 3 chromosomes 21 : c'est le syndrome de Down, ou mongolisme. Un seul chromosome X donne la garniture notée 44 ; XO : c'est le syndrome de Turner. Deux chromosomes Y donnent la garniture 44 ; XYY, surnommée « chromosomes du crime ». La délétion du bras court du chromosome 5 donne 46 chromosomes dont le chromosome 5 amputé : c'est la maladie du cri du chat.\nIl faut y ajouter le syndrome de Klinefelter, dû à la présence de trois chromosomes sexuels XXY chez un individu.\nCes anomalies portent sur le nombre des chromosomes ou sur leur structure, comme la perte d'un fragment.",
      "keyRule": "Down = 47 dont 3 chromosomes 21 ; Turner = un seul X (XO) ; cri du chat = chromosome 5 amputé ; Klinefelter = XXY.",
      "formulas": [],
      "workedExample": {
        "title": "Relever les définitions exactes de trois syndromes",
        "statement": "Pour Turner, la trisomie 21 et Klinefelter, choisis la définition exacte parmi trois propositions.",
        "methodSteps": [
          "Turner : présence d'un seul chromosome sexuel X dans le caryotype (proposition A).",
          "Trisomie 21 : présence de trois chromosomes 21 chez un individu (proposition B).",
          "Klinefelter : présence de trois chromosomes sexuels XXY chez un individu (proposition A)."
        ],
        "conclusion": "Réponses : 1-A, 2-B, 3-A. Turner = un seul chromosome sexuel X (XO) ; trisomie 21 = 47 chromosomes dont 3 chromosomes 21 ; Klinefelter = trois chromosomes sexuels XXY."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Le syndrome de Down ou mongolisme",
          "stepTheme": "Le syndrome de Down ou mongolisme",
          "stepBadge": "Le syndrome de Down ou mongolisme",
          "paragraphText": "Le mongolisme ou syndrome de Down peut être révélé avant la naissance par amniocentèse et caryotype du fœtus.\nElle se caractérise par la présence de trois chromosomes de la paire 21 au lieu de deux.",
          "exercise": {
            "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p02_q1",
            "type": "mcq",
            "prompt": "Le syndrome de Down est dû à :",
            "options": [
              "La présence de trois chromosomes 21",
              "La perte du chromosome 5",
              "Un seul chromosome X",
              "Deux chromosomes Y"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Le caryotype d'une personne atteinte montre trois chromosomes 21 au lieu de deux : on parle de trisomie 21."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "La garniture du syndrome de Down",
          "stepTheme": "La garniture du syndrome de Down",
          "stepBadge": "La garniture du syndrome de Down",
          "paragraphText": "L'individu atteint du syndrome de Down possède 47 chromosomes au total.\nParmi eux, 3 chromosomes 21 : la formule est donc 47 chromosomes dont 3 chromosomes 21.",
          "exercise": {
            "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p02_q2",
            "type": "mcq",
            "prompt": "La garniture chromosomique du syndrome de Down est :",
            "options": [
              "46 chromosomes normaux",
              "44 chromosomes + XO",
              "47 chromosomes dont 3 chromosomes 21",
              "46 chromosomes dont le 5 amputé"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le syndrome de Down (trisomie 21) vient d'un chromosome 21 en trop : 46 + 1 = 47 chromosomes, dont 3 chromosomes 21."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "Le syndrome de Turner",
          "stepTheme": "Le syndrome de Turner",
          "stepBadge": "Le syndrome de Turner",
          "paragraphText": "Le syndrome de Turner correspond à la présence d'un seul chromosome X dans le caryotype.\nSa garniture chromosomique s'écrit 44 ; XO (45 chromosomes).",
          "exercise": {
            "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p02_q3",
            "type": "mcq",
            "prompt": "Le syndrome de Turner est dû à :",
            "options": [
              "Trois chromosomes 21",
              "Trois chromosomes sexuels XXY",
              "La délétion du chromosome 5",
              "La présence d'un seul chromosome sexuel X (XO)"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Dans le syndrome de Turner, il manque un chromosome sexuel : il ne reste qu'un seul X, d'où la garniture 44 ; XO (45 chromosomes)."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "definition",
          "stepTitle": "La maladie du cri du chat",
          "stepTheme": "La maladie du cri du chat",
          "stepBadge": "La maladie du cri du chat",
          "paragraphText": "La maladie du cri du chat résulte d'une délétion, c'est-à-dire la perte d'un fragment de chromosome.\nIl s'agit ici de la délétion du bras court du chromosome 5, qui reste présent mais amputé, pour un total de 46 chromosomes.",
          "exercise": {
            "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p02_q4",
            "type": "mcq",
            "prompt": "La maladie du cri du chat est due à :",
            "options": [
              "Un chromosome 21 supplémentaire",
              "La délétion du bras court du chromosome 5",
              "Un seul chromosome X",
              "Deux chromosomes Y"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Tableau de la partie I."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "Le syndrome de Klinefelter",
          "stepTheme": "Le syndrome de Klinefelter",
          "stepBadge": "Le syndrome de Klinefelter",
          "paragraphText": "Le syndrome de Klinefelter est une anomalie des chromosomes sexuels.\nIl est dû à la présence de trois chromosomes sexuels XXY chez un individu.",
          "exercise": {
            "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p02_q5",
            "type": "mcq",
            "prompt": "Le syndrome de Klinefelter est dû à :",
            "options": [
              "Un seul chromosome Y",
              "Un seul chromosome X",
              "La présence de trois chromosomes sexuels XXY",
              "La perte d'un chromosome 21"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Dans le syndrome de Klinefelter, il y a un chromosome X en plus de la paire XY : la garniture est 44 + XXY, soit 47 chromosomes."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Anomalie de nombre ou anomalie de structure",
          "stepTheme": "Anomalie de nombre ou anomalie de structure",
          "stepBadge": "Anomalie de nombre ou anomalie de structure",
          "paragraphText": "Piège : toutes les anomalies ne changent pas le nombre total de chromosomes.\nLa délétion du chromosome 5 laisse 46 chromosomes : c'est une anomalie de structure, alors que Down (47) et Turner sont des anomalies de nombre.",
          "exercise": {
            "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p02_q6",
            "type": "mcq",
            "prompt": "La délétion du bras court du chromosome 5 est une anomalie :",
            "options": [
              "De structure, le total restant de 46 chromosomes amputés",
              "De nombre, avec 47 chromosomes",
              "Sans aucun effet",
              "Des seuls gamètes mâles"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Tableau de la partie I : 46 dont le chromosome 5 amputé."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les maladies chromosomiques",
          "stepTheme": "Retenir : relier les maladies chromosomiques",
          "stepBadge": "Retenir : relier les maladies chromosomiques",
          "paragraphText": "Certaines anomalies changent le nombre de chromosomes, d'autres non.\nAvant de continuer, vérifie que tu sais relier chaque maladie à son anomalie, de tête.",
          "exercise": {
            "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p02_relier",
            "type": "match",
            "prompt": "Les maladies liées aux anomalies chromosomiques : relie chaque maladie à son anomalie.",
            "pairs": [
              {
                "left": "Syndrome de Down",
                "right": "Trois chromosomes 21, 47 au total"
              },
              {
                "left": "Syndrome de Turner",
                "right": "Un seul chromosome X : 44 + XO"
              },
              {
                "left": "Maladie du cri du chat",
                "right": "Délétion sur le chromosome 5"
              },
              {
                "left": "Syndrome de Klinefelter",
                "right": "Trois chromosomes sexuels XXY"
              }
            ],
            "explanation": "Le syndrome de Down (mongolisme) compte 47 chromosomes dont trois 21. Le syndrome de Turner n'a qu'un X (44 + XO) et Klinefelter a trois chromosomes sexuels (44 + XXY) : ce sont des anomalies de nombre. La maladie du cri du chat est une délétion du chromosome 5 : 46 chromosomes, mais une anomalie de structure."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p02_q1",
          "type": "mcq",
          "prompt": "Le syndrome de Down est dû à :",
          "options": [
            "La présence de trois chromosomes 21",
            "La perte du chromosome 5",
            "Un seul chromosome X",
            "Deux chromosomes Y"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Le caryotype d'une personne atteinte montre trois chromosomes 21 au lieu de deux : on parle de trisomie 21."
        },
        {
          "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p02_q2",
          "type": "mcq",
          "prompt": "La garniture chromosomique du syndrome de Down est :",
          "options": [
            "46 chromosomes normaux",
            "44 chromosomes + XO",
            "47 chromosomes dont 3 chromosomes 21",
            "46 chromosomes dont le 5 amputé"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le syndrome de Down (trisomie 21) vient d'un chromosome 21 en trop : 46 + 1 = 47 chromosomes, dont 3 chromosomes 21."
        },
        {
          "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p02_q3",
          "type": "mcq",
          "prompt": "Le syndrome de Turner est dû à :",
          "options": [
            "Trois chromosomes 21",
            "Trois chromosomes sexuels XXY",
            "La délétion du chromosome 5",
            "La présence d'un seul chromosome sexuel X (XO)"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Dans le syndrome de Turner, il manque un chromosome sexuel : il ne reste qu'un seul X, d'où la garniture 44 ; XO (45 chromosomes)."
        },
        {
          "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p02_q4",
          "type": "mcq",
          "prompt": "La maladie du cri du chat est due à :",
          "options": [
            "Un chromosome 21 supplémentaire",
            "La délétion du bras court du chromosome 5",
            "Un seul chromosome X",
            "Deux chromosomes Y"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Tableau de la partie I."
        },
        {
          "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p02_q5",
          "type": "mcq",
          "prompt": "Le syndrome de Klinefelter est dû à :",
          "options": [
            "Un seul chromosome Y",
            "Un seul chromosome X",
            "La présence de trois chromosomes sexuels XXY",
            "La perte d'un chromosome 21"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Dans le syndrome de Klinefelter, il y a un chromosome X en plus de la paire XY : la garniture est 44 + XXY, soit 47 chromosomes."
        },
        {
          "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p02_q6",
          "type": "mcq",
          "prompt": "La délétion du bras court du chromosome 5 est une anomalie :",
          "options": [
            "De structure, le total restant de 46 chromosomes amputés",
            "De nombre, avec 47 chromosomes",
            "Sans aucun effet",
            "Des seuls gamètes mâles"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Tableau de la partie I : 46 dont le chromosome 5 amputé."
        },
        {
          "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p02_relier",
          "type": "match",
          "prompt": "Les maladies liées aux anomalies chromosomiques : relie chaque maladie à son anomalie.",
          "pairs": [
            {
              "left": "Syndrome de Down",
              "right": "Trois chromosomes 21, 47 au total"
            },
            {
              "left": "Syndrome de Turner",
              "right": "Un seul chromosome X : 44 + XO"
            },
            {
              "left": "Maladie du cri du chat",
              "right": "Délétion sur le chromosome 5"
            },
            {
              "left": "Syndrome de Klinefelter",
              "right": "Trois chromosomes sexuels XXY"
            }
          ],
          "explanation": "Le syndrome de Down (mongolisme) compte 47 chromosomes dont trois 21. Le syndrome de Turner n'a qu'un X (44 + XO) et Klinefelter a trois chromosomes sexuels (44 + XXY) : ce sont des anomalies de nombre. La maladie du cri du chat est une délétion du chromosome 5 : 46 chromosomes, mais une anomalie de structure."
        }
      ]
    },
    {
      "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p03",
      "order": 3,
      "title": "L'origine méiotique : non-disjonction et cassures",
      "summary": "Expliquer comment la méiose produit des gamètes anormaux, par migration entière d'un bivalent ou par cassure et perte de fragments.",
      "conceptExplanation": "Au cours de la méiose, les étapes se suivent dans cet ordre : Métaphase I, Anaphase I, Télophase I, Télophase II.\nIl arrive qu'un bivalent (ensemble formé par une paire de chromosomes homologues) migre entièrement vers un pôle cellulaire à l'Anaphase au lieu de se séparer. À la Télophase I et II, les cellules résultantes contiennent alors un nombre de chromosomes différent du nombre haploïde de l'espèce.\nÀ la Métaphase, les chromatides d'un bivalent peuvent former des chiasmas (zones de contact entre chromatides non sœurs, siège possible d'un brassage intrachromosomique). Au cours de l'Anaphase, la séparation des bivalents peut s'accompagner de cassure et perte de certains fragments de chromatides, amputant les chromosomes de certains de leurs composants (gènes).\nLes cellules résultantes sont des gamètes anormaux. La méiose est la division qui, à partir d'une cellule diploïde, permet d'obtenir des cellules haploïdes appelées gamètes.",
      "keyRule": "Un bivalent qui migre en entier ou une chromatide qui se casse pendant la méiose donne des gamètes anormaux, en nombre ou en structure.",
      "formulas": [],
      "workedExample": {
        "title": "Expliquer l'apparition d'un enfant mongolien",
        "statement": "Explique comment la méiose puis la fécondation peuvent donner un œuf trisomique 21.",
        "methodSteps": [
          "Au cours de la méiose, la paire de chromosomes 21 migre entièrement vers un pôle, donnant des gamètes anormaux à 24 et 22 chromosomes.",
          "À la fécondation, la rencontre d'un ovule à 24 chromosomes et d'un spermatozoïde à 23 chromosomes donne un œuf fécondé trisomique 21."
        ],
        "conclusion": "Pendant la méiose de la mère, les deux chromosomes 21 d'un bivalent migrent ensemble vers le même pôle : on obtient un ovule à 24 chromosomes (deux chromosomes 21). Fécondé par un spermatozoïde normal à 23 chromosomes, il donne un œuf à 47 chromosomes avec trois chromosomes 21 : un œuf trisomique 21."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Un bivalent",
          "stepTheme": "Un bivalent",
          "stepBadge": "Un bivalent",
          "paragraphText": "• Bivalent : ensemble formé par une paire de chromosomes homologues pendant la méiose.\nÀ la Métaphase de la méiose, on voit un bivalent dont les chromatides se croisent et forment des chiasmas.",
          "exercise": {
            "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p03_q1",
            "type": "mcq",
            "prompt": "Un bivalent est :",
            "options": [
              "L'ensemble formé par une paire de chromosomes homologues",
              "Un seul chromosome dédoublé",
              "Un gamète anormal",
              "Une paire de gamètes"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La méiose se déroule dans l'ordre Métaphase I, Anaphase I, Télophase I, Télophase II. Jusqu'à l'Anaphase I, les deux chromosomes homologues d'une même paire restent associés : cet ensemble est appelé bivalent."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "La migration entière du bivalent",
          "stepTheme": "La migration entière du bivalent",
          "stepBadge": "La migration entière du bivalent",
          "paragraphText": "À l'Anaphase, un bivalent peut migrer entièrement vers un pôle cellulaire au lieu de se séparer.\nLes cellules résultantes contiennent alors un nombre de chromosomes différent du nombre haploïde de l'espèce.",
          "exercise": {
            "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p03_q2",
            "type": "mcq",
            "prompt": "Quand un bivalent migre entièrement vers un pôle à l'Anaphase, les gamètes obtenus ont :",
            "options": [
              "Toujours le nombre haploïde normal",
              "Toujours 46 chromosomes",
              "Un nombre de chromosomes différent du nombre haploïde",
              "Aucun chromosome"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La méiose se déroule dans l'ordre Métaphase I, Anaphase I, Télophase I, Télophase II. Jusqu'à l'Anaphase I, les deux chromosomes homologues d'une même paire restent associés : cet ensemble est appelé bivalent."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "Les chiasmas",
          "stepTheme": "Les chiasmas",
          "stepBadge": "Les chiasmas",
          "paragraphText": "Les chiasmas sont des zones de contact entre chromatides non sœurs.\nIls sont le siège possible d'un brassage intrachromosomique et apparaissent à la Métaphase, quand les chromosomes homologues d'un bivalent se croisent.",
          "exercise": {
            "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p03_q3",
            "type": "mcq",
            "prompt": "Les chiasmas sont :",
            "options": [
              "Des fragments perdus de chromosomes",
              "Des zones de contact entre chromatides non sœurs, siège possible d'un brassage intrachromosomique",
              "Des gamètes anormaux",
              "Les pôles de la cellule"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Un chiasma est l'endroit où deux chromatides non sœurs d'un bivalent se touchent et se croisent ; des fragments peuvent y être échangés, d'où un brassage intrachromosomique."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Cassure et perte de fragments",
          "stepTheme": "Cassure et perte de fragments",
          "stepBadge": "Cassure et perte de fragments",
          "paragraphText": "Au cours de l'Anaphase, la séparation des bivalents peut s'accompagner de cassure et de perte de fragments de chromatides.\nLes chromosomes sont ainsi amputés de certains de leurs composants, les gènes, et les cellules résultantes sont des gamètes anormaux.",
          "exercise": {
            "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p03_q4",
            "type": "mcq",
            "prompt": "La cassure de chromatides pendant la méiose produit :",
            "options": [
              "Des chromosomes plus complets",
              "Uniquement des gamètes normaux",
              "Des cellules diploïdes supplémentaires",
              "Des chromosomes amputés de certains gènes et des gamètes anormaux"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Un chiasma est l'endroit où deux chromatides non sœurs d'un bivalent se touchent et se croisent ; des fragments peuvent y être échangés, d'où un brassage intrachromosomique."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "methode",
          "stepTitle": "De la cellule diploïde aux gamètes haploïdes",
          "stepTheme": "De la cellule diploïde aux gamètes haploïdes",
          "stepBadge": "De la cellule diploïde aux gamètes haploïdes",
          "paragraphText": "La méiose est la division cellulaire qui, à partir d'une cellule diploïde, permet d'obtenir des cellules haploïdes appelées gamètes.\nC'est pendant cette division que surviennent les accidents de ségrégation à l'origine des anomalies.",
          "exercise": {
            "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p03_q5",
            "type": "mcq",
            "prompt": "La méiose permet d'obtenir, à partir d'une cellule diploïde :",
            "options": [
              "Des cellules diploïdes identiques",
              "Uniquement des cellules à 47 chromosomes",
              "Des cellules haploïdes appelées gamètes",
              "Des œufs fécondés"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La méiose réduit de moitié le nombre de chromosomes : une cellule diploïde (2n = 46) donne des cellules haploïdes (n = 23), les gamètes."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "L'ordre des étapes de la méiose",
          "stepTheme": "L'ordre des étapes de la méiose",
          "stepBadge": "L'ordre des étapes de la méiose",
          "paragraphText": "Les étapes de la méiose se suivent dans un ordre précis.\nCet ordre est : Métaphase I, Anaphase I, Télophase I, Télophase II.",
          "exercise": {
            "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p03_q6",
            "type": "mcq",
            "prompt": "Parmi ces étapes de la méiose (Métaphase I, Anaphase I, Télophase I, Télophase II), l'ordre correct est :",
            "options": [
              "Métaphase I, Anaphase I, Télophase I, Télophase II",
              "Anaphase I, Métaphase I, Télophase II",
              "Télophase I, Métaphase I, Anaphase I",
              "Métaphase II d'abord, puis Métaphase I"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La méiose se déroule dans l'ordre Métaphase I, Anaphase I, Télophase I, Télophase II. Jusqu'à l'Anaphase I, les deux chromosomes homologues d'une même paire restent associés : cet ensemble est appelé bivalent."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier l'origine méiotique des anomalies",
          "stepTheme": "Retenir : relier l'origine méiotique des anomalies",
          "stepBadge": "Retenir : relier l'origine méiotique des anomalies",
          "paragraphText": "Une erreur pendant la méiose donne des gamètes anormaux.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p03_relier",
            "type": "match",
            "prompt": "Non-disjonction et cassures pendant la méiose : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Bivalent",
                "right": "Paire d'homologues associés pendant la méiose"
              },
              {
                "left": "Bivalent qui migre en entier",
                "right": "Gamètes avec un chromosome en trop ou en moins"
              },
              {
                "left": "Chiasma",
                "right": "Contact entre chromatides non sœurs"
              },
              {
                "left": "Cassure de chromatide",
                "right": "Gamètes à anomalie de structure"
              }
            ],
            "explanation": "Pendant la méiose, les homologues s'associent en bivalents ; les chiasmas sont leurs zones de contact. Si un bivalent migre en entier vers un pôle à l'anaphase, les gamètes ont un chromosome en trop ou en moins (anomalie de nombre). Si une chromatide se casse et perd un fragment, l'anomalie est de structure."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p03_q1",
          "type": "mcq",
          "prompt": "Un bivalent est :",
          "options": [
            "L'ensemble formé par une paire de chromosomes homologues",
            "Un seul chromosome dédoublé",
            "Un gamète anormal",
            "Une paire de gamètes"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La méiose se déroule dans l'ordre Métaphase I, Anaphase I, Télophase I, Télophase II. Jusqu'à l'Anaphase I, les deux chromosomes homologues d'une même paire restent associés : cet ensemble est appelé bivalent."
        },
        {
          "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p03_q2",
          "type": "mcq",
          "prompt": "Quand un bivalent migre entièrement vers un pôle à l'Anaphase, les gamètes obtenus ont :",
          "options": [
            "Toujours le nombre haploïde normal",
            "Toujours 46 chromosomes",
            "Un nombre de chromosomes différent du nombre haploïde",
            "Aucun chromosome"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La méiose se déroule dans l'ordre Métaphase I, Anaphase I, Télophase I, Télophase II. Jusqu'à l'Anaphase I, les deux chromosomes homologues d'une même paire restent associés : cet ensemble est appelé bivalent."
        },
        {
          "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p03_q3",
          "type": "mcq",
          "prompt": "Les chiasmas sont :",
          "options": [
            "Des fragments perdus de chromosomes",
            "Des zones de contact entre chromatides non sœurs, siège possible d'un brassage intrachromosomique",
            "Des gamètes anormaux",
            "Les pôles de la cellule"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Un chiasma est l'endroit où deux chromatides non sœurs d'un bivalent se touchent et se croisent ; des fragments peuvent y être échangés, d'où un brassage intrachromosomique."
        },
        {
          "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p03_q4",
          "type": "mcq",
          "prompt": "La cassure de chromatides pendant la méiose produit :",
          "options": [
            "Des chromosomes plus complets",
            "Uniquement des gamètes normaux",
            "Des cellules diploïdes supplémentaires",
            "Des chromosomes amputés de certains gènes et des gamètes anormaux"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Un chiasma est l'endroit où deux chromatides non sœurs d'un bivalent se touchent et se croisent ; des fragments peuvent y être échangés, d'où un brassage intrachromosomique."
        },
        {
          "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p03_q5",
          "type": "mcq",
          "prompt": "La méiose permet d'obtenir, à partir d'une cellule diploïde :",
          "options": [
            "Des cellules diploïdes identiques",
            "Uniquement des cellules à 47 chromosomes",
            "Des cellules haploïdes appelées gamètes",
            "Des œufs fécondés"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La méiose réduit de moitié le nombre de chromosomes : une cellule diploïde (2n = 46) donne des cellules haploïdes (n = 23), les gamètes."
        },
        {
          "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p03_q6",
          "type": "mcq",
          "prompt": "Parmi ces étapes de la méiose (Métaphase I, Anaphase I, Télophase I, Télophase II), l'ordre correct est :",
          "options": [
            "Métaphase I, Anaphase I, Télophase I, Télophase II",
            "Anaphase I, Métaphase I, Télophase II",
            "Télophase I, Métaphase I, Anaphase I",
            "Métaphase II d'abord, puis Métaphase I"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La méiose se déroule dans l'ordre Métaphase I, Anaphase I, Télophase I, Télophase II. Jusqu'à l'Anaphase I, les deux chromosomes homologues d'une même paire restent associés : cet ensemble est appelé bivalent."
        },
        {
          "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p03_relier",
          "type": "match",
          "prompt": "Non-disjonction et cassures pendant la méiose : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Bivalent",
              "right": "Paire d'homologues associés pendant la méiose"
            },
            {
              "left": "Bivalent qui migre en entier",
              "right": "Gamètes avec un chromosome en trop ou en moins"
            },
            {
              "left": "Chiasma",
              "right": "Contact entre chromatides non sœurs"
            },
            {
              "left": "Cassure de chromatide",
              "right": "Gamètes à anomalie de structure"
            }
          ],
          "explanation": "Pendant la méiose, les homologues s'associent en bivalents ; les chiasmas sont leurs zones de contact. Si un bivalent migre en entier vers un pôle à l'anaphase, les gamètes ont un chromosome en trop ou en moins (anomalie de nombre). Si une chromatide se casse et perd un fragment, l'anomalie est de structure."
        }
      ]
    },
    {
      "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p04",
      "order": 4,
      "title": "La fécondation avec un gamète anormal et le rôle de l'âge de la mère",
      "summary": "Montrer que dès qu'un gamète anormal participe à la fécondation, le sujet résultant est malade, et que le risque de mongolisme augmente avec l'âge de la mère.",
      "conceptExplanation": "La reproduction est la conséquence d'une rencontre entre les gamètes.\nSi un spermatozoïde normal et un ovule normal fusionnent, le sujet est sain. Si un spermatozoïde anormal fusionne avec un ovule normal, le sujet est malade ; si un spermatozoïde normal fusionne avec un ovule anormal, le sujet est malade ; si les deux gamètes sont anormaux, le sujet est malade.\nCertaines anomalies sont incompatibles avec la vie et l'œuf résultant est avorté de manière spontanée.\nPour la trisomie 21, la méiose produit des gamètes à 24 et 22 chromosomes ; la rencontre d'un ovule à 24 chromosomes et d'un spermatozoïde à 23 chromosomes donne un œuf trisomique 21. Les statistiques montrent que le pourcentage de naissances de mongoliens augmente au fur et à mesure que l'âge de la mère augmente : une mère de 48 ans a donc un risque élevé.",
      "keyRule": "Un seul gamète anormal suffit pour un enfant malade ; pour le mongolisme, le risque croît avec l'âge de la mère, sans aucun ensorcellement.",
      "formulas": [],
      "workedExample": {
        "title": "Conclure sur une accusation de sorcellerie",
        "statement": "Une tante accuse sa coépouse d'avoir ensorcelé son fils mongolien, dont la mère a 48 ans. On sait que le pourcentage de naissances de mongoliens augmente avec l'âge de la mère. Conclus.",
        "methodSteps": [
          "Le pourcentage de naissances de mongoliens augmente avec l'âge de la mère : il atteint la valeur du tableau correspondant à 48 ans, bien supérieure à celle des mères jeunes.",
          "L'enfant souffre d'une anomalie chromosomique, le syndrome de Down, dont la survenue est favorisée par l'âge de la mère."
        ],
        "conclusion": "Conclusion : l'enfant n'a pas été ensorcelé. Sa trisomie 21 vient d'un gamète anormal (souvent l'ovule, à 24 chromosomes) produit lors de la méiose, et ce risque est élevé chez une mère de 48 ans."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "Un gamète anormal suffit",
          "stepTheme": "Un gamète anormal suffit",
          "stepBadge": "Un gamète anormal suffit",
          "paragraphText": "Dès qu'un gamète anormal participe à la fécondation, le sujet résultant est malade.\nCela vaut pour un spermatozoïde anormal avec un ovule normal, comme pour un ovule anormal avec un spermatozoïde normal.",
          "exercise": {
            "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p04_q1",
            "type": "mcq",
            "prompt": "Si un ovule anormal fusionne avec un spermatozoïde normal, le sujet résultant est :",
            "options": [
              "Toujours sain",
              "Sain une fois sur deux selon la leçon",
              "Avorté dans tous les cas",
              "Malade"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Explication de la partie II."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Deux gamètes normaux, un sujet sain",
          "stepTheme": "Deux gamètes normaux, un sujet sain",
          "stepBadge": "Deux gamètes normaux, un sujet sain",
          "paragraphText": "Le seul cas donnant un sujet sain est la fusion de deux gamètes normaux.\nToutes les autres combinaisons comportant au moins un gamète anormal donnent un sujet malade.",
          "exercise": {
            "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p04_q2",
            "type": "mcq",
            "prompt": "Un sujet sain résulte de la fusion :",
            "options": [
              "De deux gamètes anormaux",
              "D'un spermatozoïde et d'un ovule normaux",
              "D'un gamète anormal et d'un gamète normal",
              "De deux ovules"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Explication de la partie II."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "piege",
          "stepTitle": "Certaines anomalies sont incompatibles avec la vie",
          "stepTheme": "Certaines anomalies sont incompatibles avec la vie",
          "stepBadge": "Certaines anomalies sont incompatibles avec la vie",
          "paragraphText": "Toutes les anomalies ne donnent pas un enfant viable.\nLa leçon précise que certaines anomalies sont incompatibles avec la vie et que l'œuf résultant est avorté de manière spontanée.",
          "exercise": {
            "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p04_q3",
            "type": "mcq",
            "prompt": "Pour certaines anomalies incompatibles avec la vie, l'œuf résultant :",
            "options": [
              "Donne toujours un enfant viable",
              "Est avorté de manière spontanée",
              "Devient un gamète anormal",
              "Se corrige à la naissance"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Fin de l'explication de la partie II."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "methode",
          "stepTitle": "Le calcul de l'œuf trisomique 21",
          "stepTheme": "Le calcul de l'œuf trisomique 21",
          "stepBadge": "Le calcul de l'œuf trisomique 21",
          "paragraphText": "La non-disjonction de la paire 21 donne des gamètes anormaux à 24 et 22 chromosomes.\nLa rencontre d'un ovule à 24 chromosomes et d'un spermatozoïde normal à 23 chromosomes donne un œuf à 47 chromosomes, trisomique 21.",
          "exercise": {
            "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p04_q4",
            "type": "mcq",
            "prompt": "Un œuf trisomique 21 résulte de la rencontre :",
            "options": [
              "D'un ovule à 23 et d'un spermatozoïde à 23 chromosomes",
              "De deux gamètes à 22 chromosomes",
              "D'un ovule à 22 et d'un spermatozoïde à 22 chromosomes",
              "D'un ovule à 24 chromosomes et d'un spermatozoïde à 23 chromosomes"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Pendant la méiose de la mère, les deux chromosomes 21 d'un bivalent migrent ensemble vers le même pôle : on obtient un ovule à 24 chromosomes (deux chromosomes 21). Fécondé par un spermatozoïde normal à 23 chromosomes, il donne un œuf à 47 chromosomes avec trois chromosomes 21 : un œuf trisomique 21."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Le risque augmente avec l'âge de la mère",
          "stepTheme": "Le risque augmente avec l'âge de la mère",
          "stepBadge": "Le risque augmente avec l'âge de la mère",
          "paragraphText": "Les statistiques de naissances donnent le pourcentage d'enfants mongoliens selon l'âge de la mère.\nCe pourcentage est faible chez les jeunes mères et augmente au fur et à mesure que l'âge de la mère augmente.",
          "exercise": {
            "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p04_q5",
            "type": "mcq",
            "prompt": "Quand l'âge de la mère augmente, le pourcentage de naissances d'enfants mongoliens :",
            "options": [
              "Augmente au fur et à mesure que l'âge de la mère augmente",
              "Diminue quand l'âge de la mère augmente",
              "Reste constant à tout âge",
              "Est nul après 40 ans"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Plus la mère est âgée, plus le risque d'accident lors de la méiose de ses ovocytes est grand : le pourcentage de naissances de mongoliens augmente donc avec l'âge de la mère."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "La formule d'un enfant né d'un gamète à deux chromosomes 21",
          "stepTheme": "La formule d'un enfant né d'un gamète à deux chromosomes 21",
          "stepBadge": "La formule d'un enfant né d'un gamète à deux chromosomes 21",
          "paragraphText": "Exemple : un gamète A possède 2 chromosomes 21 (au lieu d'un seul) et un chromosome X ; un gamète B est normal et porte un chromosome Y.\nLeur union donne un œuf avec trois autosomes 21, soit la formule 45 autosomes + XY (47 chromosomes).",
          "exercise": {
            "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p04_q6",
            "type": "mcq",
            "prompt": "Un gamète A porte 23 autosomes (dont 2 chromosomes 21) et un chromosome X ; un gamète B normal porte 22 autosomes et un chromosome Y. La formule de la cellule-œuf issue de ces deux gamètes est :",
            "options": [
              "44 autosomes + XX",
              "44 autosomes + XY",
              "45 autosomes + XY",
              "46 autosomes + XY"
            ],
            "correctAnswerIndex": 2,
            "explanation": "23 autosomes + 22 autosomes = 45 autosomes, et X + Y = XY : l'œuf a la formule 45 autosomes + XY, avec trois chromosomes 21 (trisomie 21)."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier gamètes anormaux et enfant",
          "stepTheme": "Retenir : relier gamètes anormaux et enfant",
          "stepBadge": "Retenir : relier gamètes anormaux et enfant",
          "paragraphText": "Un seul gamète anormal suffit pour que l'enfant soit atteint.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p04_relier",
            "type": "match",
            "prompt": "Un ovule à 24 chromosomes (deux 21) rencontre un spermatozoïde normal à 23 chromosomes portant Y. Relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Ovule à 24 + spermatozoïde à 23",
                "right": "Œuf à 47 chromosomes"
              },
              {
                "left": "Formule de l'enfant",
                "right": "45 autosomes + XY"
              },
              {
                "left": "Deux gamètes normaux",
                "right": "Seul cas d'un enfant sain"
              },
              {
                "left": "Âge de la mère qui augmente",
                "right": "Risque de mongolisme plus élevé"
              }
            ],
            "explanation": "24 + 23 = 47 chromosomes : avec trois chromosomes 21, il y a 45 autosomes, et le chromosome Y donne la formule 45 + XY, un garçon trisomique 21. Il suffit d'un gamète anormal ; seule l'union de deux gamètes normaux donne un enfant sain. Le risque de mongolisme croît avec l'âge de la mère, sans aucun ensorcellement."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p04_q1",
          "type": "mcq",
          "prompt": "Si un ovule anormal fusionne avec un spermatozoïde normal, le sujet résultant est :",
          "options": [
            "Toujours sain",
            "Sain une fois sur deux selon la leçon",
            "Avorté dans tous les cas",
            "Malade"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Explication de la partie II."
        },
        {
          "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p04_q2",
          "type": "mcq",
          "prompt": "Un sujet sain résulte de la fusion :",
          "options": [
            "De deux gamètes anormaux",
            "D'un spermatozoïde et d'un ovule normaux",
            "D'un gamète anormal et d'un gamète normal",
            "De deux ovules"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Explication de la partie II."
        },
        {
          "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p04_q3",
          "type": "mcq",
          "prompt": "Pour certaines anomalies incompatibles avec la vie, l'œuf résultant :",
          "options": [
            "Donne toujours un enfant viable",
            "Est avorté de manière spontanée",
            "Devient un gamète anormal",
            "Se corrige à la naissance"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Fin de l'explication de la partie II."
        },
        {
          "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p04_q4",
          "type": "mcq",
          "prompt": "Un œuf trisomique 21 résulte de la rencontre :",
          "options": [
            "D'un ovule à 23 et d'un spermatozoïde à 23 chromosomes",
            "De deux gamètes à 22 chromosomes",
            "D'un ovule à 22 et d'un spermatozoïde à 22 chromosomes",
            "D'un ovule à 24 chromosomes et d'un spermatozoïde à 23 chromosomes"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Pendant la méiose de la mère, les deux chromosomes 21 d'un bivalent migrent ensemble vers le même pôle : on obtient un ovule à 24 chromosomes (deux chromosomes 21). Fécondé par un spermatozoïde normal à 23 chromosomes, il donne un œuf à 47 chromosomes avec trois chromosomes 21 : un œuf trisomique 21."
        },
        {
          "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p04_q5",
          "type": "mcq",
          "prompt": "Quand l'âge de la mère augmente, le pourcentage de naissances d'enfants mongoliens :",
          "options": [
            "Augmente au fur et à mesure que l'âge de la mère augmente",
            "Diminue quand l'âge de la mère augmente",
            "Reste constant à tout âge",
            "Est nul après 40 ans"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Plus la mère est âgée, plus le risque d'accident lors de la méiose de ses ovocytes est grand : le pourcentage de naissances de mongoliens augmente donc avec l'âge de la mère."
        },
        {
          "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p04_q6",
          "type": "mcq",
          "prompt": "Un gamète A porte 23 autosomes (dont 2 chromosomes 21) et un chromosome X ; un gamète B normal porte 22 autosomes et un chromosome Y. La formule de la cellule-œuf issue de ces deux gamètes est :",
          "options": [
            "44 autosomes + XX",
            "44 autosomes + XY",
            "45 autosomes + XY",
            "46 autosomes + XY"
          ],
          "correctAnswerIndex": 2,
          "explanation": "23 autosomes + 22 autosomes = 45 autosomes, et X + Y = XY : l'œuf a la formule 45 autosomes + XY, avec trois chromosomes 21 (trisomie 21)."
        },
        {
          "id": "premiere_a1_svt_l03_anomalies_chromosomiques_p04_relier",
          "type": "match",
          "prompt": "Un ovule à 24 chromosomes (deux 21) rencontre un spermatozoïde normal à 23 chromosomes portant Y. Relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Ovule à 24 + spermatozoïde à 23",
              "right": "Œuf à 47 chromosomes"
            },
            {
              "left": "Formule de l'enfant",
              "right": "45 autosomes + XY"
            },
            {
              "left": "Deux gamètes normaux",
              "right": "Seul cas d'un enfant sain"
            },
            {
              "left": "Âge de la mère qui augmente",
              "right": "Risque de mongolisme plus élevé"
            }
          ],
          "explanation": "24 + 23 = 47 chromosomes : avec trois chromosomes 21, il y a 45 autosomes, et le chromosome Y donne la formule 45 + XY, un garçon trisomique 21. Il suffit d'un gamète anormal ; seule l'union de deux gamètes normaux donne un enfant sain. Le risque de mongolisme croît avec l'âge de la mère, sans aucun ensorcellement."
        }
      ]
    }
  ]
};
