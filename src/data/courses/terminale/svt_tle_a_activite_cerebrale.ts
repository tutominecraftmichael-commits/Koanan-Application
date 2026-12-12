import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Leçon 2 : L'activité cérébrale chez l'Homme » (format v2 : mini-leçons de 5 à 8 étapes).
// Source : https://lyc.ecole-ci.org/course/view.php?id=1763
export const SVT_TLE_A_L02_ACTIVITE_CEREBRALE: CurriculumChapter = {
  "id": "terminale_a1_svt_l02_activite_cerebrale",
  "subjectId": "svt",
  "gradeLevel": "terminale_a1",
  "alsoForGrades": [
    "terminale_a2"
  ],
  "order": 2,
  "title": "Leçon 2 : L'activité cérébrale chez l'Homme",
  "summary": "Le cerveau influence le comportement de l'Homme grâce à ses aires cérébrales réparties en quatre lobes, et selon des mécanismes précis pour la motricité volontaire et pour la mémoire.",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=1763",
  "points": [
    {
      "id": "terminale_a1_svt_l02_activite_cerebrale_p01",
      "order": 1,
      "title": "Les lobes et les aires motrices",
      "summary": "Localiser les quatre lobes et les aires motrices en avant du sillon de Rolando.",
      "conceptExplanation": "Les aires cérébrales sont réparties dans quatre lobes : le lobe frontal, le lobe pariétal, le lobe occipital et le lobe temporal.\nLes principales aires motrices sont situées en avant du sillon de Rolando. L'aire motrice (ou aire de projection motrice), localisée dans le lobe frontal, intervient dans la commande des mouvements intentionnels. L'aire psychomotrice (ou aire prémotrice), également dans le lobe frontal, comporte les centres des mouvements de l'écriture et du langage parlé et assure la coordination des mouvements.\nQuelques manifestations de l'activité cérébrale sont : le langage, la mémoire, l'affectivité, le niveau de vigilance, la sensibilité, le désir, la conscience et la motricité volontaire.",
      "keyRule": "Aires motrices en avant du sillon de Rolando, dans le lobe frontal : aire motrice pour les mouvements intentionnels, aire psychomotrice pour la coordination, l'écriture et le langage parlé.",
      "formulas": [],
      "workedExample": {
        "title": "Associer lobes et aires",
        "statement": "Associe chaque lobe à ses aires : frontal, occipital, pariétal, temporal ; aires proposées : visuelle, sensibilité générale, motrice, psychomotrice, langage parlé.",
        "methodSteps": [
          "Le lobe frontal porte l'aire motrice et l'aire psychomotrice.",
          "Le lobe occipital porte l'aire visuelle.",
          "Le lobe pariétal porte l'aire de la sensibilité générale.",
          "Le lobe temporal est associé à l'aire du langage parlé."
        ],
        "conclusion": "Frontal : aires motrice et psychomotrice ; occipital : aire visuelle ; pariétal : sensibilité générale ; temporal : langage parlé."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Les quatre lobes du cerveau",
          "stepTheme": "Les quatre lobes du cerveau",
          "stepBadge": "Les quatre lobes du cerveau",
          "paragraphText": "• Lobes cérébraux : les aires cérébrales sont réparties dans quatre lobes, frontal, pariétal, occipital et temporal.\nChaque lobe regroupe des aires aux fonctions particulières.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p01_q1",
            "type": "true_false",
            "prompt": "Les aires du cortex cérébral sont réparties dans quatre lobes.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : les lobes frontal, pariétal, temporal et occipital."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "L'aire motrice",
          "stepTheme": "L'aire motrice",
          "stepBadge": "L'aire motrice",
          "paragraphText": "• Aire motrice (aire de projection motrice) : aire localisée dans le lobe frontal, en avant du sillon de Rolando.\nElle intervient dans la commande des mouvements intentionnels.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p01_q2",
            "type": "fill_words",
            "prompt": "L’aire motrice commande les mouvements ___.",
            "options": [
              "intentionnels",
              "réflexes",
              "digestifs"
            ],
            "correctAnswerIndex": 0,
            "explanation": "L’aire motrice commande les mouvements voulus ; l’aire psychomotrice les coordonne."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "L'aire psychomotrice",
          "stepTheme": "L'aire psychomotrice",
          "stepBadge": "L'aire psychomotrice",
          "paragraphText": "L'aire psychomotrice, ou aire prémotrice, est localisée dans le lobe frontal.\nElle comporte les centres des mouvements de l'écriture et du langage parlé et assure la coordination des mouvements.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p01_q3",
            "type": "mcq",
            "prompt": "L'aire psychomotrice assure notamment :",
            "options": [
              "La vision des objets",
              "La coordination des mouvements",
              "La sensibilité générale",
              "L'olfaction"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La leçon lui attribue la coordination des mouvements, avec les centres de l'écriture et du langage parlé."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Le repère du sillon de Rolando",
          "stepTheme": "Le repère du sillon de Rolando",
          "stepBadge": "Le repère du sillon de Rolando",
          "paragraphText": "Les principales aires motrices sont situées en avant du sillon de Rolando.\nLes aires de la sensibilité sont, elles, situées en arrière de ce sillon : c'est le grand partage du cortex.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p01_q4",
            "type": "fill_words",
            "prompt": "Les aires motrices sont situées en ___ du sillon de Rolando.",
            "options": [
              "avant",
              "arrière",
              "bas"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Les aires motrices sont dans le lobe frontal, en avant du sillon de Rolando ; les aires de la sensibilité générale sont en arrière."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Chaque aire a sa fonction",
          "stepTheme": "Chaque aire a sa fonction",
          "stepBadge": "Chaque aire a sa fonction",
          "paragraphText": "Piège : deux affirmations fréquentes sont fausses.\nLe langage chez l'Homme n'est pas contrôlé par les aires auditives, et chaque aire cérébrale ne commande pas n'importe quelle fonction : les aires sont spécialisées.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p01_q5",
            "type": "mcq",
            "prompt": "L'affirmation « le langage est contrôlé par les aires auditives » est :",
            "options": [
              "Vrai",
              "Vrai seulement chez l'enfant",
              "Sans réponse possible",
              "Faux"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Le langage dépend d'aires spécialisées du langage, pas des aires auditives : l'affirmation est fausse. En revanche, la mémoire est bien une manifestation de l'activité cérébrale."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "La mémoire, manifestation cérébrale",
          "stepTheme": "La mémoire, manifestation cérébrale",
          "stepBadge": "La mémoire, manifestation cérébrale",
          "paragraphText": "La mémoire fait partie des manifestations de l'activité cérébrale citées par la leçon.\nElle y figure aux côtés du langage, de l'affectivité, du niveau de vigilance, de la sensibilité, du désir, de la conscience et de la motricité volontaire.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p01_q6",
            "type": "mcq",
            "prompt": "Laquelle de ces propositions est une manifestation de l'activité cérébrale selon la leçon ?",
            "options": [
              "La digestion",
              "La mémoire",
              "La croissance des os",
              "La filtration du sang"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La mémoire est citée dans la liste des manifestations de l'activité cérébrale."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les aires motrices",
          "stepTheme": "Retenir : relier les aires motrices",
          "stepBadge": "Retenir : relier les aires motrices",
          "paragraphText": "Le cerveau est divisé en lobes, chacun avec ses aires.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p01_relier",
            "type": "match",
            "prompt": "Les lobes et les aires motrices du cerveau : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Nombre de lobes cérébraux",
                "right": "Quatre"
              },
              {
                "left": "Aire motrice",
                "right": "Mouvements intentionnels"
              },
              {
                "left": "Aire psychomotrice",
                "right": "Coordination, écriture, langage parlé"
              },
              {
                "left": "Aires motrices",
                "right": "En avant du sillon de Rolando"
              }
            ],
            "explanation": "Le cerveau compte quatre lobes : frontal, pariétal, occipital et temporal. Les aires motrices sont dans le lobe frontal, en avant du sillon de Rolando : l'aire motrice commande les mouvements intentionnels, l'aire psychomotrice coordonne les mouvements, l'écriture et le langage parlé."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p01_q1",
          "type": "true_false",
          "prompt": "Les aires du cortex cérébral sont réparties dans quatre lobes.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : les lobes frontal, pariétal, temporal et occipital."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p01_q2",
          "type": "fill_words",
          "prompt": "L’aire motrice commande les mouvements ___.",
          "options": [
            "intentionnels",
            "réflexes",
            "digestifs"
          ],
          "correctAnswerIndex": 0,
          "explanation": "L’aire motrice commande les mouvements voulus ; l’aire psychomotrice les coordonne."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p01_q3",
          "type": "mcq",
          "prompt": "L'aire psychomotrice assure notamment :",
          "options": [
            "La vision des objets",
            "La coordination des mouvements",
            "La sensibilité générale",
            "L'olfaction"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La leçon lui attribue la coordination des mouvements, avec les centres de l'écriture et du langage parlé."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p01_q4",
          "type": "fill_words",
          "prompt": "Les aires motrices sont situées en ___ du sillon de Rolando.",
          "options": [
            "avant",
            "arrière",
            "bas"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Les aires motrices sont dans le lobe frontal, en avant du sillon de Rolando ; les aires de la sensibilité générale sont en arrière."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p01_q5",
          "type": "mcq",
          "prompt": "L'affirmation « le langage est contrôlé par les aires auditives » est :",
          "options": [
            "Vrai",
            "Vrai seulement chez l'enfant",
            "Sans réponse possible",
            "Faux"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Le langage dépend d'aires spécialisées du langage, pas des aires auditives : l'affirmation est fausse. En revanche, la mémoire est bien une manifestation de l'activité cérébrale."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p01_q6",
          "type": "mcq",
          "prompt": "Laquelle de ces propositions est une manifestation de l'activité cérébrale selon la leçon ?",
          "options": [
            "La digestion",
            "La mémoire",
            "La croissance des os",
            "La filtration du sang"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La mémoire est citée dans la liste des manifestations de l'activité cérébrale."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p01_relier",
          "type": "match",
          "prompt": "Les lobes et les aires motrices du cerveau : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Nombre de lobes cérébraux",
              "right": "Quatre"
            },
            {
              "left": "Aire motrice",
              "right": "Mouvements intentionnels"
            },
            {
              "left": "Aire psychomotrice",
              "right": "Coordination, écriture, langage parlé"
            },
            {
              "left": "Aires motrices",
              "right": "En avant du sillon de Rolando"
            }
          ],
          "explanation": "Le cerveau compte quatre lobes : frontal, pariétal, occipital et temporal. Les aires motrices sont dans le lobe frontal, en avant du sillon de Rolando : l'aire motrice commande les mouvements intentionnels, l'aire psychomotrice coordonne les mouvements, l'écriture et le langage parlé."
        }
      ]
    },
    {
      "id": "terminale_a1_svt_l02_activite_cerebrale_p02",
      "order": 2,
      "title": "Les aires de la sensibilité",
      "summary": "Localiser les aires sensorielles en arrière du sillon de Rolando et leurs rôles.",
      "conceptExplanation": "Les aires de la sensibilité sont situées en arrière du sillon de Rolando : l'aire de la sensibilité générale, l'aire psycho-sensorielle et l'aire de compréhension des mots écrits et parlés.\nLes aires visuelle et psycho-visuelle, localisées dans le lobe occipital, sont en relation avec l'œil : elles permettent de voir, de reconnaître les objets et de lire et comprendre des textes écrits dans sa langue.\nLes aires auditive et psycho-auditive, localisées dans le lobe temporal, sont en relation avec l'oreille interne : elles permettent l'audition et la compréhension des mots entendus.\nLa leçon cite aussi l'aire olfactive et l'aire gustative.",
      "keyRule": "En arrière du sillon de Rolando : occipital pour voir et reconnaître, temporal pour entendre et comprendre, plus sensibilité générale et compréhension des mots.",
      "formulas": [],
      "workedExample": {
        "title": "Un camarade victime d'une commotion cérébrale",
        "statement": "Après un choc à la tête, un élève voit des éclairs lumineux, ne reconnaît plus les membres de sa famille et ne peut plus articuler un mot entendu. Quelles aires sont impliquées ?",
        "methodSteps": [
          "Ne plus reconnaître les visages et voir des éclairs renvoient à l'aire psycho-visuelle, qui permet de reconnaître les objets et les personnes.",
          "Entendre un mot sans pouvoir l'articuler, sans paralysie de la langue, renvoie à l'aire d'articulation du langage verbal.",
          "Deux aires sont donc impliquées : l'aire d'articulation du langage verbal et l'aire psycho-visuelle."
        ],
        "conclusion": "Il voit des éclairs mais ne reconnaît plus ses proches et n'articule plus : lésions de l'aire psycho-visuelle et de l'aire d'articulation du langage verbal."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Les aires visuelle et psycho-visuelle",
          "stepTheme": "Les aires visuelle et psycho-visuelle",
          "stepBadge": "Les aires visuelle et psycho-visuelle",
          "paragraphText": "• Aires visuelle et psycho-visuelle : aires du lobe occipital, en relation avec l'œil.\nElles permettent de voir, de reconnaître les objets et de lire et comprendre des textes écrits dans sa langue.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p02_q1",
            "type": "true_false",
            "prompt": "Les aires visuelle et psycho-visuelle se trouvent dans le lobe frontal.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : elles se trouvent dans le lobe occipital, à l’arrière du cerveau."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "Les aires auditive et psycho-auditive",
          "stepTheme": "Les aires auditive et psycho-auditive",
          "stepBadge": "Les aires auditive et psycho-auditive",
          "paragraphText": "• Aires auditive et psycho-auditive : aires du lobe temporal, en relation avec l'oreille interne.\nElles permettent l'audition et la compréhension des mots entendus.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p02_q2",
            "type": "fill_words",
            "prompt": "Les aires auditive et psycho-auditive, qui permettent d’entendre et de comprendre les mots, sont dans le lobe ___.",
            "options": [
              "temporal",
              "occipital",
              "frontal"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Le lobe temporal, sur le côté du cerveau, abrite les aires de l’audition."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Voir et reconnaître sont deux rôles liés",
          "stepTheme": "Voir et reconnaître sont deux rôles liés",
          "stepBadge": "Voir et reconnaître sont deux rôles liés",
          "paragraphText": "L'aire visuelle permet de voir, tandis que l'aire psycho-visuelle permet de reconnaître ce qui est vu.\nC'est pourquoi une lésion psycho-visuelle peut laisser la vue tout en empêchant la reconnaissance des personnes, par exemple après une commotion cérébrale.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p02_q3",
            "type": "fill_words",
            "prompt": "Reconnaître les membres de sa famille parmi des visiteurs relève surtout de l’aire psycho-___.",
            "options": [
              "visuelle",
              "motrice",
              "auditive"
            ],
            "correctAnswerIndex": 0,
            "explanation": "L’aire visuelle reçoit l’image ; l’aire psycho-visuelle l’interprète et permet de reconnaître les visages."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "methode",
          "stepTitle": "Classer les aires du cortex",
          "stepTheme": "Classer les aires du cortex",
          "stepBadge": "Classer les aires du cortex",
          "paragraphText": "Méthode : repérer d'abord le sillon de Rolando, puis classer les aires.\nAires motrices : aire motrice, aire motrice des muscles de la langue, aire d'articulation du langage verbal ; aires de la sensibilité : aires visuelle, psycho-visuelle, auditive et psycho-auditive.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p02_q4",
            "type": "mcq",
            "prompt": "Sur une vue du cortex cérébral, l'aire motrice des muscles de la langue est classée parmi :",
            "options": [
              "Les aires de la sensibilité",
              "Les aires motrices",
              "Les aires visuelles",
              "Les lobes"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Elle commande des muscles : elle se range avec l'aire motrice et l'aire d'articulation du langage verbal, parmi les aires motrices."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Localisations fausses à repérer",
          "stepTheme": "Localisations fausses à repérer",
          "stepBadge": "Localisations fausses à repérer",
          "paragraphText": "Piège : plusieurs localisations courantes sont fausses.\nL'aire auditive n'est pas dans le lobe frontal, l'aire motrice n'est pas dans le lobe temporal et la sensibilité générale n'est pas en avant du sillon de Rolando.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p02_q5",
            "type": "mcq",
            "prompt": "L'affirmation « l'aire psychomotrice est localisée dans le lobe frontal » est :",
            "options": [
              "Faux",
              "Vrai",
              "Vrai seulement à droite",
              "Non traité dans la leçon"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L'aire psychomotrice est bien dans le lobe frontal, en avant de l'aire motrice : l'affirmation est vraie."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Lire et comprendre un texte",
          "stepTheme": "Lire et comprendre un texte",
          "stepBadge": "Lire et comprendre un texte",
          "paragraphText": "Lire et comprendre des textes écrits dans sa langue fait intervenir les aires du lobe occipital.\nLa leçon rattache cette capacité aux aires visuelle et psycho-visuelle, en relation avec l'œil.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p02_q6",
            "type": "mcq",
            "prompt": "Lire et comprendre un texte écrit dépend notamment des aires :",
            "options": [
              "Olfactive et gustative",
              "Auditive et psycho-auditive",
              "Visuelle et psycho-visuelle",
              "Motrice des muscles de la langue"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La leçon attribue voir, reconnaître les objets et lire aux aires visuelle et psycho-visuelle."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les aires de la sensibilité",
          "stepTheme": "Retenir : relier les aires de la sensibilité",
          "stepBadge": "Retenir : relier les aires de la sensibilité",
          "paragraphText": "Les aires de la sensibilité sont en arrière du sillon de Rolando.\nAvant de continuer, vérifie que tu sais relier chaque aire à son lobe ou à son rôle, de tête.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p02_relier",
            "type": "match",
            "prompt": "Les aires de la sensibilité : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Aires visuelle et psycho-visuelle",
                "right": "Lobe occipital"
              },
              {
                "left": "Aires auditive et psycho-auditive",
                "right": "Lobe temporal"
              },
              {
                "left": "Aire visuelle",
                "right": "Permet de voir"
              },
              {
                "left": "Aire psycho-visuelle",
                "right": "Permet de reconnaître ce qui est vu"
              }
            ],
            "explanation": "Les aires visuelle et psycho-visuelle sont dans le lobe occipital : la première permet de voir, la seconde de reconnaître ce qui est vu. Les aires auditive et psycho-auditive, dans le lobe temporal, permettent d'entendre et de comprendre."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p02_q1",
          "type": "true_false",
          "prompt": "Les aires visuelle et psycho-visuelle se trouvent dans le lobe frontal.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Faux : elles se trouvent dans le lobe occipital, à l’arrière du cerveau."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p02_q2",
          "type": "fill_words",
          "prompt": "Les aires auditive et psycho-auditive, qui permettent d’entendre et de comprendre les mots, sont dans le lobe ___.",
          "options": [
            "temporal",
            "occipital",
            "frontal"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Le lobe temporal, sur le côté du cerveau, abrite les aires de l’audition."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p02_q3",
          "type": "fill_words",
          "prompt": "Reconnaître les membres de sa famille parmi des visiteurs relève surtout de l’aire psycho-___.",
          "options": [
            "visuelle",
            "motrice",
            "auditive"
          ],
          "correctAnswerIndex": 0,
          "explanation": "L’aire visuelle reçoit l’image ; l’aire psycho-visuelle l’interprète et permet de reconnaître les visages."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p02_q4",
          "type": "mcq",
          "prompt": "Sur une vue du cortex cérébral, l'aire motrice des muscles de la langue est classée parmi :",
          "options": [
            "Les aires de la sensibilité",
            "Les aires motrices",
            "Les aires visuelles",
            "Les lobes"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Elle commande des muscles : elle se range avec l'aire motrice et l'aire d'articulation du langage verbal, parmi les aires motrices."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p02_q5",
          "type": "mcq",
          "prompt": "L'affirmation « l'aire psychomotrice est localisée dans le lobe frontal » est :",
          "options": [
            "Faux",
            "Vrai",
            "Vrai seulement à droite",
            "Non traité dans la leçon"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L'aire psychomotrice est bien dans le lobe frontal, en avant de l'aire motrice : l'affirmation est vraie."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p02_q6",
          "type": "mcq",
          "prompt": "Lire et comprendre un texte écrit dépend notamment des aires :",
          "options": [
            "Olfactive et gustative",
            "Auditive et psycho-auditive",
            "Visuelle et psycho-visuelle",
            "Motrice des muscles de la langue"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La leçon attribue voir, reconnaître les objets et lire aux aires visuelle et psycho-visuelle."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p02_relier",
          "type": "match",
          "prompt": "Les aires de la sensibilité : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Aires visuelle et psycho-visuelle",
              "right": "Lobe occipital"
            },
            {
              "left": "Aires auditive et psycho-auditive",
              "right": "Lobe temporal"
            },
            {
              "left": "Aire visuelle",
              "right": "Permet de voir"
            },
            {
              "left": "Aire psycho-visuelle",
              "right": "Permet de reconnaître ce qui est vu"
            }
          ],
          "explanation": "Les aires visuelle et psycho-visuelle sont dans le lobe occipital : la première permet de voir, la seconde de reconnaître ce qui est vu. Les aires auditive et psycho-auditive, dans le lobe temporal, permettent d'entendre et de comprendre."
        }
      ]
    },
    {
      "id": "terminale_a1_svt_l02_activite_cerebrale_p03",
      "order": 3,
      "title": "La motricité volontaire : la phase préparatoire",
      "summary": "Décrire la phase préparatoire de la saisie d'un objet et les structures qu'elle met en jeu.",
      "conceptExplanation": "Tout mouvement implique la contraction de muscles commandés par les motoneurones des nerfs rachidiens et des nerfs crâniens. Quand un sujet saisit un objet placé devant lui, il accomplit un mouvement qui succède à une intention, celle de saisir : c'est un mouvement volontaire.\nLe mécanisme de la motricité volontaire se déroule en plusieurs phases : la phase préparatoire, la phase de programmation et la phase d'exécution.\nAu cours de la phase préparatoire, le sujet localise l'objet à prendre dans l'espace à partir d'informations sensorielles, généralement visuelles. Cette phase met en jeu le cortex cérébral (aires corticales), certaines zones sous-corticales (hypothalamus, système limbique) et cérébelleuses.\nL'hypothalamus reçoit les informations sur l'état interne de l'organisme et peut déclencher des comportements défensifs, alimentaires ou reproducteurs. Le système limbique met en relation les informations reçues avec la mémoire (apprentissage individuel) et l'affectivité et commande les émotions. Les informations recueillies sont ensuite envoyées aux aires d'association du cortex cérébral, où l'on enregistre un potentiel de préparation (ou de disponibilité) 0,8 s avant le mouvement.\nDes lésions du cortex préfrontal entraînent une diminution de l'initiative motrice, de l'attention et de l'imagination.",
      "keyRule": "Phase préparatoire : localiser l'objet grâce aux informations sensorielles, avec cortex, hypothalamus, système limbique et cervelet, jusqu'au potentiel de préparation 0,8 s avant le mouvement.",
      "formulas": [],
      "workedExample": {
        "title": "La saisie d'un objet (texte de la leçon)",
        "statement": "Un sujet saisit un objet placé devant lui. Pourquoi ce mouvement est-il volontaire et par quoi commence-t-il ?",
        "methodSteps": [
          "Le mouvement succède à une intention, celle de saisir : la volonté du sujet intervient.",
          "Il commence par une phase préparatoire : le sujet localise l'objet dans l'espace à partir d'informations sensorielles, généralement visuelles.",
          "Les informations sont traitées par le cortex, les zones sous-corticales et cérébelleuses, puis envoyées aux aires d'association."
        ],
        "conclusion": "La saisie est un mouvement volontaire dont la première phase est la localisation sensorielle de l'objet."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Un mouvement volontaire",
          "stepTheme": "Un mouvement volontaire",
          "stepBadge": "Un mouvement volontaire",
          "paragraphText": "• Mouvement volontaire : mouvement qui succède à une intention, comme saisir un objet placé devant soi.\nLe sujet prend la décision de saisir : sa volonté intervient, ce qui distingue ce mouvement d'un simple réflexe.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p03_q1",
            "type": "fill_words",
            "prompt": "Un mouvement volontaire succède toujours à une ___.",
            "options": [
              "intention",
              "chute",
              "infection"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Le sujet décide d’abord d’agir : c’est ce qui distingue le mouvement volontaire du réflexe."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Les muscles commandés par les motoneurones",
          "stepTheme": "Les muscles commandés par les motoneurones",
          "stepBadge": "Les muscles commandés par les motoneurones",
          "paragraphText": "Tout mouvement implique la contraction de muscles commandés par les motoneurones.\nCes motoneurones appartiennent aux nerfs rachidiens et aux nerfs crâniens.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p03_q2",
            "type": "mcq",
            "prompt": "Les muscles d'un mouvement sont commandés par les motoneurones des :",
            "options": [
              "Nerfs rachidiens et nerfs crâniens",
              "Nerfs olfactifs uniquement",
              "Vaisseaux sanguins",
              "Noyaux gris uniquement"
            ],
            "correctAnswerIndex": 0,
            "explanation": "C'est la première phrase du texte sur la motricité volontaire."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Le potentiel de préparation",
          "stepTheme": "Le potentiel de préparation",
          "stepBadge": "Le potentiel de préparation",
          "paragraphText": "À la surface des aires d'association du cortex cérébral, on enregistre une activité électrique appelée potentiel de préparation, ou de disponibilité.\nElle apparaît 0,8 s avant le mouvement, pendant la phase préparatoire.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p03_q3",
            "type": "true_false",
            "prompt": "Le potentiel de préparation est enregistré environ 0,8 seconde avant le mouvement volontaire.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : le cerveau prépare le mouvement avant même qu’il commence."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "methode",
          "stepTitle": "Localiser l'objet à prendre",
          "stepTheme": "Localiser l'objet à prendre",
          "stepBadge": "Localiser l'objet à prendre",
          "paragraphText": "Méthode de la phase préparatoire : localiser l'objet dans l'espace à partir d'informations sensorielles.\nSi la localisation est visuelle, le premier traitement se fait au niveau du cortex visuel primaire, puis du cortex visuel secondaire, avant les aires d'association.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p03_q4",
            "type": "mcq",
            "prompt": "Pendant la phase préparatoire, le sujet :",
            "options": [
              "Exécute déjà la prise de l'objet",
              "Programme la force du mouvement",
              "Localise l'objet à prendre dans l'espace à partir d'informations sensorielles",
              "Oublie l'objet"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Dans la phase préparatoire, le sujet localise l'objet grâce aux informations sensorielles, avant de programmer le geste."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Les lésions du cortex préfrontal",
          "stepTheme": "Les lésions du cortex préfrontal",
          "stepBadge": "Les lésions du cortex préfrontal",
          "paragraphText": "Piège : attribuer au cortex préfrontal la seule exécution musculaire.\nSes lésions entraînent une diminution de l'initiative motrice, de l'attention et de l'imagination : il intervient donc en amont du mouvement.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p03_q5",
            "type": "fill_words",
            "prompt": "Des lésions du cortex ___ diminuent l’initiative motrice, l’attention et l’imagination.",
            "options": [
              "préfrontal",
              "occipital",
              "auditif"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Le cortex préfrontal intervient dans la décision d’agir : lésé, il réduit l’initiative motrice."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Hypothalamus et comportements de base",
          "stepTheme": "Hypothalamus et comportements de base",
          "stepBadge": "Hypothalamus et comportements de base",
          "paragraphText": "L'hypothalamus reçoit les informations sur l'état interne de l'organisme.\nIl peut déclencher des comportements défensifs, alimentaires ou reproducteurs, en lien avec la préparation de l'action.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p03_q6",
            "type": "mcq",
            "prompt": "L'hypothalamus peut déclencher des comportements :",
            "options": [
              "Uniquement visuels",
              "Défensifs, alimentaires ou reproducteurs",
              "Uniquement langagiers",
              "Sans rapport avec l'état interne"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La leçon cite ces trois types de comportements pour l'hypothalamus."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la phase préparatoire",
          "stepTheme": "Retenir : relier la phase préparatoire",
          "stepBadge": "Retenir : relier la phase préparatoire",
          "paragraphText": "Avant de bouger, le cerveau prépare le mouvement.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p03_relier",
            "type": "match",
            "prompt": "Motricité volontaire, phase préparatoire : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Mouvement volontaire",
                "right": "Succède à une intention"
              },
              {
                "left": "Potentiel de préparation",
                "right": "0,8 s avant le mouvement"
              },
              {
                "left": "Motoneurones",
                "right": "Commandent la contraction des muscles"
              },
              {
                "left": "Hypothalamus",
                "right": "Informé de l'état interne du corps"
              }
            ],
            "explanation": "Un mouvement volontaire succède à une intention. Pendant la préparation, on localise l'objet grâce aux sens, et un potentiel de préparation apparaît sur le cortex 0,8 s avant le mouvement. L'hypothalamus renseigne sur l'état interne du corps. Les muscles sont ensuite commandés par les motoneurones."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p03_q1",
          "type": "fill_words",
          "prompt": "Un mouvement volontaire succède toujours à une ___.",
          "options": [
            "intention",
            "chute",
            "infection"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Le sujet décide d’abord d’agir : c’est ce qui distingue le mouvement volontaire du réflexe."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p03_q2",
          "type": "mcq",
          "prompt": "Les muscles d'un mouvement sont commandés par les motoneurones des :",
          "options": [
            "Nerfs rachidiens et nerfs crâniens",
            "Nerfs olfactifs uniquement",
            "Vaisseaux sanguins",
            "Noyaux gris uniquement"
          ],
          "correctAnswerIndex": 0,
          "explanation": "C'est la première phrase du texte sur la motricité volontaire."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p03_q3",
          "type": "true_false",
          "prompt": "Le potentiel de préparation est enregistré environ 0,8 seconde avant le mouvement volontaire.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : le cerveau prépare le mouvement avant même qu’il commence."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p03_q4",
          "type": "mcq",
          "prompt": "Pendant la phase préparatoire, le sujet :",
          "options": [
            "Exécute déjà la prise de l'objet",
            "Programme la force du mouvement",
            "Localise l'objet à prendre dans l'espace à partir d'informations sensorielles",
            "Oublie l'objet"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Dans la phase préparatoire, le sujet localise l'objet grâce aux informations sensorielles, avant de programmer le geste."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p03_q5",
          "type": "fill_words",
          "prompt": "Des lésions du cortex ___ diminuent l’initiative motrice, l’attention et l’imagination.",
          "options": [
            "préfrontal",
            "occipital",
            "auditif"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Le cortex préfrontal intervient dans la décision d’agir : lésé, il réduit l’initiative motrice."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p03_q6",
          "type": "mcq",
          "prompt": "L'hypothalamus peut déclencher des comportements :",
          "options": [
            "Uniquement visuels",
            "Défensifs, alimentaires ou reproducteurs",
            "Uniquement langagiers",
            "Sans rapport avec l'état interne"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La leçon cite ces trois types de comportements pour l'hypothalamus."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p03_relier",
          "type": "match",
          "prompt": "Motricité volontaire, phase préparatoire : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Mouvement volontaire",
              "right": "Succède à une intention"
            },
            {
              "left": "Potentiel de préparation",
              "right": "0,8 s avant le mouvement"
            },
            {
              "left": "Motoneurones",
              "right": "Commandent la contraction des muscles"
            },
            {
              "left": "Hypothalamus",
              "right": "Informé de l'état interne du corps"
            }
          ],
          "explanation": "Un mouvement volontaire succède à une intention. Pendant la préparation, on localise l'objet grâce aux sens, et un potentiel de préparation apparaît sur le cortex 0,8 s avant le mouvement. L'hypothalamus renseigne sur l'état interne du corps. Les muscles sont ensuite commandés par les motoneurones."
        }
      ]
    },
    {
      "id": "terminale_a1_svt_l02_activite_cerebrale_p04",
      "order": 4,
      "title": "Programmation et exécution du mouvement",
      "summary": "Décrire la programmation des paramètres du mouvement puis son exécution jusqu'au muscle.",
      "conceptExplanation": "Avant de lancer l'exécution, le système nerveux central programme l'ensemble des paramètres du mouvement en fonction des informations sensorielles reçues et des acquis : la latéralisation, c'est-à-dire le bras à utiliser, la distance à laquelle il faut étendre le bras, la direction du mouvement et la force qui devra être exercée pour prendre l'objet.\nCette phase est assurée par l'aire motrice supplémentaire, qui établit les programmes des actes moteurs plus ou moins complexes, souvent bilatéraux ; le cortex prémoteur, qui intervient dans la préparation posturale du mouvement guidée par les informations sensorielles ; et le cortex pariétal postérieur, qui traite l'information sensorielle liée à la représentation de l'espace.\nAvant l'exécution, il s'opère une prise de décision dont le mécanisme est encore mal connu. Après programmation au niveau des centres corticaux, un message est adressé au niveau médullaire, qui le répercute, par voie motrice, sur les effecteurs qui s'exécutent : c'est la phase d'exécution, qui aboutit au comportement moteur, la prise de l'objet.\nLa motricité volontaire se fait donc selon un mécanisme en trois étapes : préparation, programmation, exécution.",
      "keyRule": "Programmer avant d'exécuter : latéralisation, distance, direction et force sont réglés par les aires motrice supplémentaire, prémotrice et pariétale postérieure, puis le message part vers la moelle et les muscles.",
      "formulas": [],
      "workedExample": {
        "title": "Ordonner les trois phases de la motricité volontaire",
        "statement": "Associe chaque phase à sa description : préparation, programmation, exécution ; descriptions : localisation de l'objet, déplacement du message de l'aire d'association vers noyau gris et cervelet, déplacement du message du cortex moteur vers l'effecteur.",
        "methodSteps": [
          "La phase de préparation correspond à la localisation de l'objet à prendre dans l'espace à partir d'informations sensorielles.",
          "La phase de programmation correspond au déplacement du message depuis l'aire d'association jusqu'au noyau gris et au cervelet.",
          "La phase d'exécution correspond au déplacement du message depuis le cortex moteur jusqu'à l'effecteur."
        ],
        "conclusion": "Préparation : localisation de l'objet ; programmation : message de l'aire d'association vers noyau gris et cervelet ; exécution : message du cortex moteur vers l'effecteur."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La latéralisation",
          "stepTheme": "La latéralisation",
          "stepBadge": "La latéralisation",
          "paragraphText": "• Latéralisation : choix du bras à utiliser pour exécuter le mouvement.\nC'est l'un des paramètres programmés avant l'exécution, avec la distance, la direction et la force.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p04_q1",
            "type": "fill_words",
            "prompt": "Le choix du bras à utiliser pour faire un mouvement s’appelle la ___.",
            "options": [
              "latéralisation",
              "myélinisation",
              "digestion"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La latéralisation est l’un des paramètres programmés du mouvement, avec la force à exercer."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Les paramètres programmés",
          "stepTheme": "Les paramètres programmés",
          "stepBadge": "Les paramètres programmés",
          "paragraphText": "Les paramètres programmés sont la latéralisation, la distance d'extension du bras, la direction du mouvement et la force à exercer.\nIls sont fixés en fonction des informations sensorielles reçues et des acquis.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p04_q2",
            "type": "mcq",
            "prompt": "Lequel de ces éléments est un paramètre programmé du mouvement ?",
            "options": [
              "La couleur de l'objet",
              "La force qui devra être exercée pour prendre l'objet",
              "L'heure de la journée",
              "Le nom de l'objet"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La force à exercer figure dans la liste des paramètres de la phase de programmation."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "L'aire motrice supplémentaire",
          "stepTheme": "L'aire motrice supplémentaire",
          "stepBadge": "L'aire motrice supplémentaire",
          "paragraphText": "L'aire motrice supplémentaire établit les programmes des actes moteurs plus ou moins complexes.\nCes actes sont souvent bilatéraux, c'est-à-dire qu'ils engagent les deux côtés du corps.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p04_q3",
            "type": "mcq",
            "prompt": "L'aire motrice supplémentaire :",
            "options": [
              "Traite la représentation de l'espace",
              "Assure la préparation posturale uniquement",
              "Établit les programmes des actes moteurs complexes, souvent bilatéraux",
              "Commande directement les muscles"
            ],
            "correctAnswerIndex": 2,
            "explanation": "C'est son rôle dans la phase de programmation décrite par la leçon."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "methode",
          "stepTitle": "Le trajet jusqu'à l'effecteur",
          "stepTheme": "Le trajet jusqu'à l'effecteur",
          "stepBadge": "Le trajet jusqu'à l'effecteur",
          "paragraphText": "Méthode : après la programmation corticale, suivre le message.\nIl est adressé au niveau médullaire, qui le répercute par voie motrice sur les effecteurs, c'est-à-dire les muscles qui exécutent le mouvement.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p04_q4",
            "type": "mcq",
            "prompt": "Pendant l'exécution, le message programmé est adressé :",
            "options": [
              "Directement aux yeux",
              "Au niveau médullaire, qui le répercute par voie motrice sur les effecteurs",
              "Uniquement au système limbique",
              "À l'hypothalamus seul"
            ],
            "correctAnswerIndex": 1,
            "explanation": "C'est le trajet décrit pour la phase d'exécution, jusqu'au comportement moteur : la prise de l'objet."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "La programmation n'est pas la dernière phase",
          "stepTheme": "La programmation n'est pas la dernière phase",
          "stepBadge": "La programmation n'est pas la dernière phase",
          "paragraphText": "Piège : affirmer que la phase de programmation est la dernière phase est faux.\nL'ordre est préparation, programmation, puis exécution.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p04_q5",
            "type": "true_false",
            "prompt": "La programmation est la dernière phase de la motricité volontaire.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : la dernière phase est l’exécution ; l’ordre est préparation, programmation, exécution."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Le cortex pariétal postérieur et l'espace",
          "stepTheme": "Le cortex pariétal postérieur et l'espace",
          "stepBadge": "Le cortex pariétal postérieur et l'espace",
          "paragraphText": "Le cortex pariétal postérieur traite l'information sensorielle liée à la représentation de l'espace.\nIl aide ainsi à régler la distance et la direction du geste vers l'objet localisé.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p04_q6",
            "type": "fill_words",
            "prompt": "Pendant la programmation, la représentation de l’espace est traitée par le cortex ___ postérieur.",
            "options": [
              "pariétal",
              "frontal",
              "occipital"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Le cortex pariétal postérieur situe l’objet et le corps dans l’espace."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier programmation et exécution",
          "stepTheme": "Retenir : relier programmation et exécution",
          "stepBadge": "Retenir : relier programmation et exécution",
          "paragraphText": "Le mouvement est programmé avant d'être exécuté.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p04_relier",
            "type": "match",
            "prompt": "Programmation et exécution du mouvement : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Latéralisation",
                "right": "Choix du bras à utiliser"
              },
              {
                "left": "Aire motrice supplémentaire",
                "right": "Programme les actes moteurs"
              },
              {
                "left": "Cortex pariétal postérieur",
                "right": "Représentation de l'espace"
              },
              {
                "left": "Ordre des phases",
                "right": "Préparation, programmation, exécution"
              }
            ],
            "explanation": "Avant l'exécution, on programme la latéralisation (choix du bras), la distance, la direction et la force. L'aire motrice supplémentaire établit les programmes moteurs ; le cortex pariétal postérieur traite la représentation de l'espace. L'ordre est : préparation, programmation, exécution."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p04_q1",
          "type": "fill_words",
          "prompt": "Le choix du bras à utiliser pour faire un mouvement s’appelle la ___.",
          "options": [
            "latéralisation",
            "myélinisation",
            "digestion"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La latéralisation est l’un des paramètres programmés du mouvement, avec la force à exercer."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p04_q2",
          "type": "mcq",
          "prompt": "Lequel de ces éléments est un paramètre programmé du mouvement ?",
          "options": [
            "La couleur de l'objet",
            "La force qui devra être exercée pour prendre l'objet",
            "L'heure de la journée",
            "Le nom de l'objet"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La force à exercer figure dans la liste des paramètres de la phase de programmation."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p04_q3",
          "type": "mcq",
          "prompt": "L'aire motrice supplémentaire :",
          "options": [
            "Traite la représentation de l'espace",
            "Assure la préparation posturale uniquement",
            "Établit les programmes des actes moteurs complexes, souvent bilatéraux",
            "Commande directement les muscles"
          ],
          "correctAnswerIndex": 2,
          "explanation": "C'est son rôle dans la phase de programmation décrite par la leçon."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p04_q4",
          "type": "mcq",
          "prompt": "Pendant l'exécution, le message programmé est adressé :",
          "options": [
            "Directement aux yeux",
            "Au niveau médullaire, qui le répercute par voie motrice sur les effecteurs",
            "Uniquement au système limbique",
            "À l'hypothalamus seul"
          ],
          "correctAnswerIndex": 1,
          "explanation": "C'est le trajet décrit pour la phase d'exécution, jusqu'au comportement moteur : la prise de l'objet."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p04_q5",
          "type": "true_false",
          "prompt": "La programmation est la dernière phase de la motricité volontaire.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Faux : la dernière phase est l’exécution ; l’ordre est préparation, programmation, exécution."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p04_q6",
          "type": "fill_words",
          "prompt": "Pendant la programmation, la représentation de l’espace est traitée par le cortex ___ postérieur.",
          "options": [
            "pariétal",
            "frontal",
            "occipital"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Le cortex pariétal postérieur situe l’objet et le corps dans l’espace."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p04_relier",
          "type": "match",
          "prompt": "Programmation et exécution du mouvement : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Latéralisation",
              "right": "Choix du bras à utiliser"
            },
            {
              "left": "Aire motrice supplémentaire",
              "right": "Programme les actes moteurs"
            },
            {
              "left": "Cortex pariétal postérieur",
              "right": "Représentation de l'espace"
            },
            {
              "left": "Ordre des phases",
              "right": "Préparation, programmation, exécution"
            }
          ],
          "explanation": "Avant l'exécution, on programme la latéralisation (choix du bras), la distance, la direction et la force. L'aire motrice supplémentaire établit les programmes moteurs ; le cortex pariétal postérieur traite la représentation de l'espace. L'ordre est : préparation, programmation, exécution."
        }
      ]
    },
    {
      "id": "terminale_a1_svt_l02_activite_cerebrale_p05",
      "order": 5,
      "title": "Les types de mémoire et le cas du patient H. M.",
      "summary": "Distinguer mémoire explicite et implicite, court terme et long terme, à partir du cas H. M.",
      "conceptExplanation": "Pour soulager une personne épileptique (H. M.) de sa maladie, un chirurgien procède à une ablation partielle des régions temporales gauche et droite, qui contiennent une structure sous-corticale, l'hippocampe. La lésion de l'hippocampe et des régions avoisinantes soulagea l'épilepsie, mais provoqua une perte immédiate et dévastatrice de la mémoire explicite.\nH. M. garda des capacités intellectuelles et une mémoire à court terme normales. Il conserva ses souvenirs les plus anciens, mais perdit ceux des années qui avaient précédé l'opération. Après l'opération, il perdit toute capacité de former de nouveaux souvenirs.\nEn revanche, sa mémoire implicite, nécessaire pour apprendre comment réaliser certaines tâches, est relativement préservée : en dessinant les contours d'une étoile en se regardant dans un miroir, ses performances sont normales et s'améliorent chaque jour, mais d'un jour à l'autre, il oublie qu'il a déjà pratiqué cette tâche.\nLa mémoire est multiforme : la mémoire explicite, constituée de nos souvenirs autobiographiques, et la mémoire implicite. Elle présente deux aspects : la mémoire à court terme, qui permet de suivre une conversation, et la mémoire à long terme, qui emmagasine les souvenirs, parfois pour la vie. L'hippocampe du système limbique et le cortex sont impliqués dans la mémoire.",
      "keyRule": "Le cas H. M. prouve que l'hippocampe est indispensable pour former de nouveaux souvenirs explicites, alors que la mémoire implicite et la mémoire à court terme peuvent être préservées.",
      "formulas": [],
      "workedExample": {
        "title": "Analyser le cas H. M. (observations cliniques de la leçon)",
        "statement": "Après l'ablation partielle des régions temporales contenant l'hippocampe, qu'observe-t-on chez H. M. ?",
        "methodSteps": [
          "L'épilepsie est soulagée, mais la mémoire explicite subit une perte immédiate et dévastatrice.",
          "La mémoire à court terme et les capacités intellectuelles restent normales ; les souvenirs les plus anciens sont conservés.",
          "Les souvenirs des années précédant l'opération sont perdus et aucun nouveau souvenir ne peut se former.",
          "La mémoire implicite est relativement préservée : la tâche de l'étoile dans le miroir s'améliore chaque jour, sans souvenir conscient de l'avoir pratiquée."
        ],
        "conclusion": "L'hippocampe est indispensable à la formation de nouveaux souvenirs explicites."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La mémoire explicite",
          "stepTheme": "La mémoire explicite",
          "stepBadge": "La mémoire explicite",
          "paragraphText": "• Mémoire explicite : mémoire constituée de nos souvenirs autobiographiques.\nC'est elle qui est dévastée chez H. M. après la lésion de l'hippocampe.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p05_q1",
            "type": "fill_words",
            "prompt": "Nos souvenirs autobiographiques forment la mémoire ___.",
            "options": [
              "explicite",
              "implicite",
              "musculaire"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La mémoire explicite garde les souvenirs qu’on peut raconter ; la mémoire implicite garde les savoir-faire."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "La mémoire implicite",
          "stepTheme": "La mémoire implicite",
          "stepBadge": "La mémoire implicite",
          "paragraphText": "• Mémoire implicite : mémoire nécessaire pour apprendre comment réaliser certaines tâches.\nChez H. M., elle est relativement préservée malgré la lésion de l'hippocampe.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p05_q2",
            "type": "mcq",
            "prompt": "La mémoire implicite sert à :",
            "options": [
              "Se souvenir des visages",
              "Raconter son autobiographie",
              "Apprendre comment réaliser certaines tâches",
              "Suivre une conversation"
            ],
            "correctAnswerIndex": 2,
            "explanation": "C'est la définition donnée dans l'interprétation des observations cliniques."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Court terme et long terme",
          "stepTheme": "Court terme et long terme",
          "stepBadge": "Court terme et long terme",
          "paragraphText": "La mémoire à court terme permet par exemple de suivre une conversation en gardant à l'esprit les mots qui viennent d'être prononcés.\nLa mémoire à long terme emmagasine les souvenirs, parfois pour la vie.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p05_q3",
            "type": "mcq",
            "prompt": "La mémoire à long terme :",
            "options": [
              "Ne dure que quelques secondes",
              "Emmagasine les souvenirs, parfois pour la vie",
              "Est abolie chez H. M. pour tous les souvenirs",
              "Ne sert qu'aux gestes"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La leçon oppose court terme (conversation) et long terme (souvenirs gardés parfois pour la vie)."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Les structures de la mémoire",
          "stepTheme": "Les structures de la mémoire",
          "stepBadge": "Les structures de la mémoire",
          "paragraphText": "Certaines structures, tels que l'hippocampe du système limbique et le cortex, sont impliquées dans la mémoire.\nLa lésion de l'hippocampe chez H. M. illustre ce rôle de façon spectaculaire.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p05_q4",
            "type": "fill_words",
            "prompt": "La mémoire fait intervenir le cortex et l’___ du système limbique.",
            "options": [
              "hippocampe",
              "œsophage",
              "estomac"
            ],
            "correctAnswerIndex": 0,
            "explanation": "L’hippocampe, dans le système limbique, joue un rôle clé dans la formation des nouveaux souvenirs."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "H. M. n'a pas tout oublié",
          "stepTheme": "H. M. n'a pas tout oublié",
          "stepBadge": "H. M. n'a pas tout oublié",
          "paragraphText": "Piège : croire que H. M. a perdu toute sa mémoire.\nIl garde une mémoire à court terme normale, ses souvenirs les plus anciens et une mémoire implicite relativement préservée ; il perd les souvenirs récents d'avant l'opération et la capacité d'en former de nouveaux.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p05_q5",
            "type": "mcq",
            "prompt": "Après son opération, H. M. :",
            "options": [
              "A perdu tous ses souvenirs, même les plus anciens",
              "Garde ses souvenirs les plus anciens mais ne peut plus en former de nouveaux",
              "Ne peut plus apprendre aucune tâche",
              "A perdu ses capacités intellectuelles"
            ],
            "correctAnswerIndex": 1,
            "explanation": "C'est le tableau clinique exact rapporté par la leçon."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "L'étoile dessinée dans le miroir",
          "stepTheme": "L'étoile dessinée dans le miroir",
          "stepBadge": "L'étoile dessinée dans le miroir",
          "paragraphText": "Pour tester H. M., on lui demande de dessiner les contours d'une étoile sans croiser les lignes, en regardant la figure et ses mains dans un miroir.\nSes performances sont normales et s'améliorent chaque jour, preuve d'une mémoire implicite préservée, même s'il oublie avoir déjà pratiqué la tâche.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p05_q6",
            "type": "true_false",
            "prompt": "Le patient H. M., qui ne peut plus former de nouveaux souvenirs, progresse pourtant chaque jour à une tâche de dessin : sa mémoire implicite est donc relativement préservée.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : il ne se souvient pas d’avoir fait l’exercice, mais son savoir-faire s’améliore."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les types de mémoire",
          "stepTheme": "Retenir : relier les types de mémoire",
          "stepBadge": "Retenir : relier les types de mémoire",
          "paragraphText": "Le cas du patient H. M. a révélé plusieurs types de mémoire.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p05_relier",
            "type": "match",
            "prompt": "Types de mémoire et cas du patient H. M. : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Mémoire explicite",
                "right": "Souvenirs autobiographiques"
              },
              {
                "left": "Mémoire implicite",
                "right": "Savoir réaliser des tâches"
              },
              {
                "left": "Mémoire à court terme",
                "right": "Suivre une conversation"
              },
              {
                "left": "Hippocampe",
                "right": "Former de nouveaux souvenirs explicites"
              }
            ],
            "explanation": "La mémoire explicite garde nos souvenirs autobiographiques, la mémoire implicite nos savoir-faire. La mémoire à court terme permet de suivre une conversation. Après la lésion de l'hippocampe, H. M. ne forme plus de nouveaux souvenirs explicites, mais garde sa mémoire implicite et à court terme."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p05_q1",
          "type": "fill_words",
          "prompt": "Nos souvenirs autobiographiques forment la mémoire ___.",
          "options": [
            "explicite",
            "implicite",
            "musculaire"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La mémoire explicite garde les souvenirs qu’on peut raconter ; la mémoire implicite garde les savoir-faire."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p05_q2",
          "type": "mcq",
          "prompt": "La mémoire implicite sert à :",
          "options": [
            "Se souvenir des visages",
            "Raconter son autobiographie",
            "Apprendre comment réaliser certaines tâches",
            "Suivre une conversation"
          ],
          "correctAnswerIndex": 2,
          "explanation": "C'est la définition donnée dans l'interprétation des observations cliniques."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p05_q3",
          "type": "mcq",
          "prompt": "La mémoire à long terme :",
          "options": [
            "Ne dure que quelques secondes",
            "Emmagasine les souvenirs, parfois pour la vie",
            "Est abolie chez H. M. pour tous les souvenirs",
            "Ne sert qu'aux gestes"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La leçon oppose court terme (conversation) et long terme (souvenirs gardés parfois pour la vie)."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p05_q4",
          "type": "fill_words",
          "prompt": "La mémoire fait intervenir le cortex et l’___ du système limbique.",
          "options": [
            "hippocampe",
            "œsophage",
            "estomac"
          ],
          "correctAnswerIndex": 0,
          "explanation": "L’hippocampe, dans le système limbique, joue un rôle clé dans la formation des nouveaux souvenirs."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p05_q5",
          "type": "mcq",
          "prompt": "Après son opération, H. M. :",
          "options": [
            "A perdu tous ses souvenirs, même les plus anciens",
            "Garde ses souvenirs les plus anciens mais ne peut plus en former de nouveaux",
            "Ne peut plus apprendre aucune tâche",
            "A perdu ses capacités intellectuelles"
          ],
          "correctAnswerIndex": 1,
          "explanation": "C'est le tableau clinique exact rapporté par la leçon."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p05_q6",
          "type": "true_false",
          "prompt": "Le patient H. M., qui ne peut plus former de nouveaux souvenirs, progresse pourtant chaque jour à une tâche de dessin : sa mémoire implicite est donc relativement préservée.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : il ne se souvient pas d’avoir fait l’exercice, mais son savoir-faire s’améliore."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p05_relier",
          "type": "match",
          "prompt": "Types de mémoire et cas du patient H. M. : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Mémoire explicite",
              "right": "Souvenirs autobiographiques"
            },
            {
              "left": "Mémoire implicite",
              "right": "Savoir réaliser des tâches"
            },
            {
              "left": "Mémoire à court terme",
              "right": "Suivre une conversation"
            },
            {
              "left": "Hippocampe",
              "right": "Former de nouveaux souvenirs explicites"
            }
          ],
          "explanation": "La mémoire explicite garde nos souvenirs autobiographiques, la mémoire implicite nos savoir-faire. La mémoire à court terme permet de suivre une conversation. Après la lésion de l'hippocampe, H. M. ne forme plus de nouveaux souvenirs explicites, mais garde sa mémoire implicite et à court terme."
        }
      ]
    },
    {
      "id": "terminale_a1_svt_l02_activite_cerebrale_p06",
      "order": 6,
      "title": "Le mécanisme mnésique en trois phases",
      "summary": "Décrire l'acquisition, la consolidation et le stockage, puis la restitution du souvenir.",
      "conceptExplanation": "Le mécanisme mnésique comporte trois phases : l'acquisition, la consolidation et le stockage, et la restitution du souvenir.\nLors de l'acquisition, l'information parvient aux structures neuronales spécifiques de l'encéphale sous forme de message nerveux. Dans le cas de la mémoire à court terme, cette information persiste dans les circuits neuroniques fermés, ou circuits réverbérants, capables de réinjections itératives (répétitives) d'une même information. Ces informations rejouées sans cesse produiraient des modifications qui pourraient constituer la mémoire à long terme.\nAprès leur acquisition, les informations enregistrées peuvent disparaître ou être consolidées dans la mémoire à long terme. Cette consolidation exige la mise en place de nouveaux circuits neuroniques. La base biochimique de la mémoire repose sur le codage de plusieurs molécules, notamment des protéines spécifiques qui servent à modifier la structure et les propriétés du neurone.\nLors de la restitution, ou phase de remémoration, le message solliciteur orienté vers les structures de stockage déclencherait la décomposition de la protéine spécifique, qui elle-même libèrerait un médiateur chimique du réseau neuronal concerné.\nLa diminution ou la perte de mémoire est l'amnésie. La mémoire est la faculté de stocker des informations en vue d'une utilisation future.",
      "keyRule": "Trois phases à retenir dans l'ordre : acquisition dans les circuits réverbérants, consolidation avec nouveaux circuits et protéines spécifiques, restitution du souvenir ; l'amnésie est la perte de mémoire.",
      "formulas": [],
      "workedExample": {
        "title": "Se rappeler une chanson qu'on vient d'écouter",
        "statement": "Explique le phénomène qui permet de se rappeler une chanson qu'on vient d'écouter.",
        "methodSteps": [
          "Le phénomène en jeu est l'acquisition, première phase du mécanisme mnésique.",
          "L'information parvient aux structures neuronales spécifiques de l'encéphale sous forme de message nerveux.",
          "Elle persiste dans les circuits neuroniques fermés, ou circuits réverbérants, capables de réinjections itératives d'une même information."
        ],
        "conclusion": "C'est l'acquisition : l'information persiste dans les circuits réverbérants de neurones."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La mémoire et l'amnésie",
          "stepTheme": "La mémoire et l'amnésie",
          "stepBadge": "La mémoire et l'amnésie",
          "paragraphText": "• Mémoire : faculté de stocker des informations en vue d'une utilisation future.\n• Amnésie : diminution ou perte de mémoire. Les deux termes n'ont donc pas la même signification.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p06_q1",
            "type": "mcq",
            "prompt": "L'amnésie est :",
            "options": [
              "Un synonyme de la mémoire",
              "La diminution ou la perte de mémoire",
              "Une phase du mécanisme mnésique",
              "Un type de circuit neuronique"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L'amnésie est la diminution ou la perte de mémoire ; ce n'est pas un synonyme de mémoire."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "L'acquisition et les circuits réverbérants",
          "stepTheme": "L'acquisition et les circuits réverbérants",
          "stepBadge": "L'acquisition et les circuits réverbérants",
          "paragraphText": "Lors de l'acquisition, l'information persiste, pour la mémoire à court terme, dans des circuits neuroniques fermés.\nCes circuits réverbérants sont capables de réinjections itératives, c'est-à-dire répétitives, d'une même information.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p06_q2",
            "type": "fill_words",
            "prompt": "Pendant l’acquisition, l’information persiste dans des circuits neuroniques fermés, dits ___.",
            "options": [
              "réverbérants",
              "réflexes",
              "sanguins"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Dans les circuits réverbérants, l’influx tourne en boucle : c’est la mémoire à court terme."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "La consolidation exige de nouveaux circuits",
          "stepTheme": "La consolidation exige de nouveaux circuits",
          "stepBadge": "La consolidation exige de nouveaux circuits",
          "paragraphText": "La consolidation des informations dans la mémoire à long terme exige la mise en place de nouveaux circuits neuroniques.\nSans consolidation, les informations enregistrées peuvent disparaître.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p06_q3",
            "type": "true_false",
            "prompt": "La consolidation en mémoire à long terme se fait sans aucun changement dans les neurones.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : elle exige la mise en place de nouveaux circuits neuroniques, grâce à des protéines spécifiques."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "methode",
          "stepTitle": "La base biochimique de la mémoire",
          "stepTheme": "La base biochimique de la mémoire",
          "stepBadge": "La base biochimique de la mémoire",
          "paragraphText": "Méthode : retenir le support moléculaire de la mémoire.\nLe codage repose sur plusieurs molécules, notamment des protéines spécifiques qui modifient la structure et les propriétés du neurone.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p06_q4",
            "type": "mcq",
            "prompt": "La base biochimique de la mémoire repose notamment sur :",
            "options": [
              "Des protéines spécifiques qui modifient la structure et les propriétés du neurone",
              "Le glucose sanguin uniquement",
              "Les hormones surrénaliennes",
              "La myéline des nerfs rachidiens"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Ce sont les protéines spécifiques citées dans la phase de consolidation et stockage."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "La restitution est bien la dernière phase",
          "stepTheme": "La restitution est bien la dernière phase",
          "stepBadge": "La restitution est bien la dernière phase",
          "paragraphText": "Piège inverse : « la restitution est la dernière phase du mécanisme mnésique » est vrai.\nEn revanche, « l'amnésie et la mnésie ont la même signification » est faux.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p06_q5",
            "type": "mcq",
            "prompt": "L'affirmation « la restitution est la dernière phase du mécanisme mnésique » est :",
            "options": [
              "Faux",
              "Impossible à juger",
              "Vrai seulement pour H. M.",
              "Vrai"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Acquisition, consolidation et stockage, puis restitution : la restitution est bien la dernière phase."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "La restitution du souvenir",
          "stepTheme": "La restitution du souvenir",
          "stepBadge": "La restitution du souvenir",
          "paragraphText": "Lors de la restitution, un message solliciteur est orienté vers les structures de stockage.\nIl déclencherait la décomposition de la protéine spécifique, qui libèrerait un médiateur chimique du réseau neuronal concerné : le souvenir revient.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p06_q6",
            "type": "fill_words",
            "prompt": "La restitution du souvenir est aussi appelée phase de ___.",
            "options": [
              "remémoration",
              "programmation",
              "consolidation"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Le mécanisme mnésique : acquisition, consolidation, puis restitution (remémoration)."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les phases de la mémorisation",
          "stepTheme": "Retenir : relier les phases de la mémorisation",
          "stepBadge": "Retenir : relier les phases de la mémorisation",
          "paragraphText": "Mémoriser se fait en trois phases.\nAvant de continuer, vérifie que tu sais relier chaque mot à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_a1_svt_l02_activite_cerebrale_p06_relier",
            "type": "match",
            "prompt": "Le mécanisme mnésique : relie chaque mot à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Acquisition",
                "right": "Circuits neuroniques réverbérants"
              },
              {
                "left": "Consolidation",
                "right": "Nouveaux circuits et protéines"
              },
              {
                "left": "Restitution",
                "right": "Retour du souvenir"
              },
              {
                "left": "Amnésie",
                "right": "Perte de mémoire"
              }
            ],
            "explanation": "Lors de l'acquisition, l'information circule dans des circuits fermés réverbérants. La consolidation dans la mémoire à long terme exige de nouveaux circuits et des protéines spécifiques. La restitution, dernière phase, fait revenir le souvenir. L'amnésie est la diminution ou la perte de mémoire."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p06_q1",
          "type": "mcq",
          "prompt": "L'amnésie est :",
          "options": [
            "Un synonyme de la mémoire",
            "La diminution ou la perte de mémoire",
            "Une phase du mécanisme mnésique",
            "Un type de circuit neuronique"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L'amnésie est la diminution ou la perte de mémoire ; ce n'est pas un synonyme de mémoire."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p06_q2",
          "type": "fill_words",
          "prompt": "Pendant l’acquisition, l’information persiste dans des circuits neuroniques fermés, dits ___.",
          "options": [
            "réverbérants",
            "réflexes",
            "sanguins"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Dans les circuits réverbérants, l’influx tourne en boucle : c’est la mémoire à court terme."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p06_q3",
          "type": "true_false",
          "prompt": "La consolidation en mémoire à long terme se fait sans aucun changement dans les neurones.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Faux : elle exige la mise en place de nouveaux circuits neuroniques, grâce à des protéines spécifiques."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p06_q4",
          "type": "mcq",
          "prompt": "La base biochimique de la mémoire repose notamment sur :",
          "options": [
            "Des protéines spécifiques qui modifient la structure et les propriétés du neurone",
            "Le glucose sanguin uniquement",
            "Les hormones surrénaliennes",
            "La myéline des nerfs rachidiens"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Ce sont les protéines spécifiques citées dans la phase de consolidation et stockage."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p06_q5",
          "type": "mcq",
          "prompt": "L'affirmation « la restitution est la dernière phase du mécanisme mnésique » est :",
          "options": [
            "Faux",
            "Impossible à juger",
            "Vrai seulement pour H. M.",
            "Vrai"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Acquisition, consolidation et stockage, puis restitution : la restitution est bien la dernière phase."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p06_q6",
          "type": "fill_words",
          "prompt": "La restitution du souvenir est aussi appelée phase de ___.",
          "options": [
            "remémoration",
            "programmation",
            "consolidation"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Le mécanisme mnésique : acquisition, consolidation, puis restitution (remémoration)."
        },
        {
          "id": "terminale_a1_svt_l02_activite_cerebrale_p06_relier",
          "type": "match",
          "prompt": "Le mécanisme mnésique : relie chaque mot à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Acquisition",
              "right": "Circuits neuroniques réverbérants"
            },
            {
              "left": "Consolidation",
              "right": "Nouveaux circuits et protéines"
            },
            {
              "left": "Restitution",
              "right": "Retour du souvenir"
            },
            {
              "left": "Amnésie",
              "right": "Perte de mémoire"
            }
          ],
          "explanation": "Lors de l'acquisition, l'information circule dans des circuits fermés réverbérants. La consolidation dans la mémoire à long terme exige de nouveaux circuits et des protéines spécifiques. La restitution, dernière phase, fait revenir le souvenir. L'amnésie est la diminution ou la perte de mémoire."
        }
      ]
    }
  ]
};
